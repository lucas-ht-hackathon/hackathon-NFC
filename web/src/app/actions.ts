"use server";

import { minioClient, BUCKET_NAME, ensureBucketExists } from "@/lib/minio";

export async function uploadFiles(formData: FormData) {
  try {
    const files = formData.getAll("files");

    if (!files || files.length === 0) {
      return { success: false, error: "No files provided" };
    }

    // Ensure bucket exists
    await ensureBucketExists();

    const uploadedFiles = [];

    for (const file of files) {
      if (file instanceof File) {
        // Convert File to Buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Generate unique filename to avoid collisions
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 15);
        const fileExtension = file.name.split(".").pop();
        const fileName = `${timestamp}-${randomString}.${fileExtension}`;

        // Upload to MinIO
        await minioClient.putObject(
          BUCKET_NAME,
          fileName,
          buffer,
          buffer.length,
          {
            "Content-Type": file.type,
            "X-Original-Filename": file.name,
          },
        );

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
