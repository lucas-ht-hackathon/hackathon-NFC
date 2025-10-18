import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getFileStream, getFileStat } from "@/lib/minio";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GENERATED_PREFIX_REGEX = /^generated\//;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ fileId: string }> },
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const { fileId } = await params;
    const { searchParams } = new URL(request.url);
    const isPreview = searchParams.get("preview") === "true";

    const file = await prisma.generatedFile.findUnique({
      where: { id: fileId },
    });

    if (!file || file.userId !== session.user.id) {
      return NextResponse.json(
        { error: "Fichier introuvable" },
        { status: 404 },
      );
    }

    const objectPath = file.path.replace(GENERATED_PREFIX_REGEX, "");

    // Get file from MinIO
    const stream = await getFileStream(objectPath, "generated");
    const stat = await getFileStat(objectPath, "generated");

    // Extract filename from path
    const pathParts = file.path.split("/");
    const fileName = pathParts[pathParts.length - 1];

    // Convert stream to web stream
    const readableStream = new ReadableStream({
      async start(controller) {
        stream.on("data", (chunk: Buffer) => {
          controller.enqueue(new Uint8Array(chunk));
        });
        stream.on("end", () => {
          controller.close();
        });
        stream.on("error", (error) => {
          controller.error(error);
        });
      },
    });

    return new NextResponse(readableStream, {
      headers: {
        "Content-Type": stat.metaData["content-type"] || "application/pdf",
        "Content-Disposition": `${isPreview ? "inline" : "attachment"}; filename="${fileName}"`,
        "Content-Length": stat.size.toString(),
      },
    });
  } catch (error) {
    console.error("Error downloading file:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Échec du téléchargement",
      },
      { status: 500 },
    );
  }
}
