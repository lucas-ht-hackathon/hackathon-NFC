"use server";

import { ensureBucketExists, uploadUserFile } from "@/lib/minio";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function uploadFiles(formData: FormData) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized - please sign in" };
    }

    const files = formData.getAll("files");

    if (!files || files.length === 0) {
      return { success: false, error: "No files provided" };
    }

    // Ensure bucket exists
    await ensureBucketExists();

    const uploadedFiles = [];

    for (const file of files) {
      if (file instanceof File) {
        // Generate unique filename to avoid collisions
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 15);
        const fileExtension = file.name.split(".").pop();
        const fileName = `${timestamp}-${randomString}.${fileExtension}`;

        // Upload to MinIO with user-specific path
        const { path, storedName } = await uploadUserFile(
          session.user.id,
          file,
          fileName
        );

        // Save file metadata to database
        await prisma.file.create({
          data: {
            userId: session.user.id,
            originalName: file.name,
            storedName,
            size: file.size,
            mimeType: file.type,
            path,
          },
        });

        uploadedFiles.push({
          name: file.name,
          size: file.size,
          type: file.type,
          storedName: fileName,
        });
      }
    }

    return {
      success: true,
      files: uploadedFiles,
      message: `Successfully uploaded ${uploadedFiles.length} file(s)`,
    };
  } catch (error) {
    console.error("Upload error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Upload failed",
    };
  }
}

export async function getUserFiles() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized" };
    }

    const files = await prisma.file.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    return { success: true, files };
  } catch (error) {
    console.error("Error fetching files:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch files",
    };
  }
}

export async function deleteFile(fileId: string) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized" };
    }

    const file = await prisma.file.findUnique({
      where: { id: fileId },
    });

    if (!file || file.userId !== session.user.id) {
      return { success: false, error: "File not found or unauthorized" };
    }

    // Delete from MinIO
    const { deleteUserFile } = await import("@/lib/minio");
    await deleteUserFile(session.user.id, file.storedName);

    // Delete from database
    await prisma.file.delete({
      where: { id: fileId },
    });

    return { success: true, message: "File deleted successfully" };
  } catch (error) {
    console.error("Error deleting file:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete file",
    };
  }
}
