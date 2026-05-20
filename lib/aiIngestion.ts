import { prisma } from "./prisma";
import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client
const ai = new GoogleGenAI({});

// Web scraper helper (Remains the same)
async function scrapeUrlContent(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) SecondBrainBot/1.0",
      },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const html = await response.text();
    const cleanText = html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return cleanText.substring(0, 8000);
  } catch (err: any) {
    throw new Error(`Scraper failed: ${err.message}`);
  }
}

function isValidUrl(urlStr: string | undefined | null): boolean {
  if (!urlStr || urlStr.trim() === "") return false;
  try {
    new URL(urlStr);
    return true;
  } catch {
    return false;
  }
}

export async function runBackgroundAIProcessing(
  contentId: string,
  link?: string,
) {
  try {
    const item = await prisma.content.findUnique({ where: { id: contentId } });
    if (!item) return;

    let textToEmbed = "";

    // 1. Scraping Branch vs Plain Note Branch
    if (isValidUrl(link)) {
      try {
        const scrapedText = await scrapeUrlContent(link!);
        textToEmbed = scrapedText;

        // Standard text updates work fine via regular Prisma
        await prisma.content.update({
          where: { id: contentId },
          data: { scrapedContent: scrapedText },
        });
      } catch (scrapeError: any) {
        console.error(
          `[Postgres Worker] Scraping failed:`,
          scrapeError.message,
        );
        textToEmbed = `${item.title}. ${item.text || ""}`;
      }
    } else {
      textToEmbed = `${item.title}. ${item.text || ""}`;
    }

    // 2. Request Live Vectors from Gemini
    if (textToEmbed.trim().length > 0) {
      console.log(
        `[Postgres Worker] Requesting vector coordinates from Gemini...`,
      );

      const response = await ai.models.embedContent({
        model: "gemini-embedding-2",
        contents: textToEmbed,
        config: {
          outputDimensionality: 768, // Safeguards the 768 postgres limit
        },
      });

      if (response.embeddings?.[0]?.values) {
        const vectorArray = response.embeddings[0].values;

        const formattedVectorString = `[${vectorArray.join(",")}]`;

        console.log(
          `[Postgres Worker] Executing Raw SQL Vector injection for ID: ${contentId}`,
        );

        // With the column converted to a true vector type, we update it as a formatted string directly
        await prisma.$executeRaw`
  UPDATE "Content" 
  SET "embedding" = ${formattedVectorString}::vector
  WHERE "id" = ${contentId}
`;

        console.log(
          `[Postgres Worker] Success! Stored ${vectorArray.length} dimensions in Postgres.`,
        );
      }
    }
  } catch (error: any) {
    console.error(`[Postgres Worker Critical Error] Ingestion failed:`, error);
    await prisma.$executeRaw`
      UPDATE "Content" 
      SET "embedding" = NULL 
      WHERE "id" = ${contentId}
    `;
  }
}
