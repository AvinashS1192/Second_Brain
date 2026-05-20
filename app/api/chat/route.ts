import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function POST(req: Request) {
  try {
    // 1. Core Security Check: Make sure the user is logged in
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { query } = await req.json();
    if (!query) {
      return NextResponse.json(
        { error: "Query text is required" },
        { status: 400 },
      );
    }

    const userId = (session.user as any).id;

    // 2. Convert the user's search question into a 768-dimension vector using Gemini

    const embeddingResponse = await ai.models.embedContent({
      model: "gemini-embedding-2",
      contents: query,
      config: {
        outputDimensionality: 768,
      },
    });

    const queryVector = embeddingResponse.embeddings?.[0]?.values;
    if (!queryVector) {
      return NextResponse.json(
        { error: "Failed to generate search vector coordinates" },
        { status: 500 },
      );
    }

    const formattedQueryVector = `[${queryVector.join(",")}]`;

    console.log(
      `[AI Chat API] Running pgvector Cosine Distance search for user: ${userId}`,
    );
    const matchedMemories: any[] = await prisma.$queryRaw`
  SELECT id, title, link, text, "scrapedContent",
         ("embedding"::vector <=> ${formattedQueryVector}::vector) as distance
  FROM "Content"
  WHERE "userId" = ${userId} 
    AND "embedding" IS NOT NULL
    AND ("embedding"::vector <=> ${formattedQueryVector}::vector) < 0.5 -- CUTOFF THRESHOLD
  ORDER BY distance ASC
  LIMIT 4
`;
    if (matchedMemories.length === 0) {
      return NextResponse.json({
        answer:
          "I checked your second brain, but I couldn't find any saved links or notes relevant to that topic yet.",
      });
    }

    // 4. Compile the matched cards into a clean context window for the AI to read
    const contextText = matchedMemories
      .map((m) => {
        // Slice scraped content to a max of 2000 characters so it doesn't overload free tier token rates
        const truncatedScraped = m.scrapedContent
          ? m.scrapedContent.substring(0, 2000)
          : "";
        return `Title: ${m.title}\nLink: ${m.link || "None"}\nYour Notes: ${m.text || ""}\nSource Material: ${truncatedScraped}\n---`;
      })
      .join("\n\n");

    const promptMessage = `
      You are the user's intelligent personal "Second Brain" AI assistant. 
      Your task is to answer the user's question using ONLY the verified source memories retrieved from their database below.
      
      Be concise, direct, and conversational. Group duplicate themes logically. Always explicitly reference specific titles or web links from the context so the user knows where your knowledge came from.

      Retrieved Source Memories:
      ${contextText}

      User Question:
      ${query}
    `;

    console.log(`[AI Chat API] Synthesizing final answer...`);
    let synthesizedAnswer = "";

    try {
      // First attempt: Primary high-speed engine
      const chatCompletion = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: promptMessage,
      });
      synthesizedAnswer = chatCompletion.text || "";
    } catch (apiError: any) {
      const errorStatus = apiError.status || apiError.error?.code;
      const errorMessage = String(apiError.message);

      // Handle Rate Limit Exhaustion (429) gracefully right away
      if (
        errorStatus === 429 ||
        errorMessage.includes("429") ||
        errorMessage.includes("Quota exceeded")
      ) {
        return NextResponse.json(
          {
            answer:
              "⚠️ Your Second Brain is thinking too fast! Google's Free Tier rate limit was temporarily reached because of the large size of your scraped notes. Please wait 30 seconds and try clicking 'Ask Brain' again.",
            matchedItems: matchedMemories.map((m) => ({ id: m.id })), // Still filter the cards even if text summary rate-limited!
          },
          { status: 200 },
        );
      }

      // Handle Server Overload (503) by shifting queues
      if (errorStatus === 503 || errorMessage.includes("503")) {
        console.warn(
          `[AI Chat API Warning] Gemini 2.5 Flash overloaded. Diverting to Pro queue...`,
        );
        try {
          const backupCompletion = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: promptMessage,
          });
          synthesizedAnswer = backupCompletion.text || "";
        } catch (proError: any) {
          if (
            proError.status === 429 ||
            String(proError.message).includes("429")
          ) {
            return NextResponse.json(
              {
                answer:
                  "⚠️ The backup AI engine is currently rate-limited by token size. Please wait a moment and try again.",
                matchedItems: matchedMemories.map((m) => ({ id: m.id })),
              },
              { status: 200 },
            );
          }
          throw proError;
        }
      } else {
        throw apiError;
      }
    }

    if (!synthesizedAnswer) {
      return NextResponse.json({
        answer:
          "I processed your memory matrices but couldn't formulate a summary response.",
      });
    }

    return NextResponse.json(
      {
        answer: synthesizedAnswer,
        matchedItems: matchedMemories.map((m) => ({ id: m.id })),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("CRITICAL POSTGRES CHAT ERROR:", error);
    return NextResponse.json(
      { error: "An internal database calculation error occurred." },
      { status: 500 },
    );
  }
}
