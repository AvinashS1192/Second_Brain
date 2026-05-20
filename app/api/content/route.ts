import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { runBackgroundAIProcessing } from "@/lib/aiIngestion";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const contentItems = await prisma.content.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }, // Freshly added items show first
    });

    return NextResponse.json({ content: contentItems }, { status: 200 });
  } catch (error) {
    console.error("API GET ERROR:", error);
    return NextResponse.json(
      { error: "Failed to load content" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, link, type, text } = await req.json();

    if (!title || !type) {
      return NextResponse.json(
        { error: "Title and content type are required fields." },
        { status: 400 },
      );
    }

    const allowedTypes = [
      "twitter",
      "youtube",
      "document",
      "link",
      "text",
      "spotify",
    ];
    if (!allowedTypes.includes(type)) {
      return NextResponse.json(
        { error: `Invalid type. Must be one of: ${allowedTypes.join(", ")}` },
        { status: 400 },
      );
    }

    const userId = (session.user as any).id;

    const newEntry = await prisma.content.create({
      data: {
        title,
        link,
        type,
        text,
        userId,
      },
    });

    globalThis.setImmediate(() => {
      runBackgroundAIProcessing(newEntry.id, newEntry.link ?? undefined);
    });

    return NextResponse.json(
      { message: "Memory saved successfully!", item: newEntry },
      { status: 201 },
    );
  } catch (error) {
    console.error("API POST ERROR:", error);
    return NextResponse.json(
      { error: "Failed to save content" },
      { status: 500 },
    );
  }
}
