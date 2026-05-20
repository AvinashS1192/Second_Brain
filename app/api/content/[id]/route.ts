import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const contentId = (await params).id;

    const systemResponse = await prisma.content.deleteMany({
      where: {
        id: contentId,
        userId: userId,
      },
    });
    if (systemResponse.count === 0) {
      return NextResponse.json(
        { error: "Item not found or you do not have permission to delete it." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { message: "Memory deleted successfully." },
      { status: 200 },
    );
  } catch (error) {
    console.error("API DELETE ERROR:", error);
    return NextResponse.json(
      { error: "Failed to delete item" },
      { status: 500 },
    );
  }
}
