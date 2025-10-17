import * as Minio from "minio";

export const minioClient = new Minio.Client({
  endPoint: "minio",
  port: 9000,
  useSSL: false,
  accessKey: process.env.MINIO_ACCESS_KEY || "",
  secretKey: process.env.MINIO_SECRET_KEY || "",
});

export const BUCKET_NAME = "documents";

export async function ensureBucketExists() {
  try {
    const exists = await minioClient.bucketExists(BUCKET_NAME);
    if (!exists) {
      await minioClient.makeBucket(BUCKET_NAME);
      console.log(`Bucket ${BUCKET_NAME} created successfully`);
    }
  } catch (error) {
    console.error("Error ensuring bucket exists:", error);
    throw error;
  }
}

export function getUserFilePath(userId: string, fileName: string): string {
  return `users/${userId}/${fileName}`;
}

export async function uploadUserFile(
  userId: string,
  file: File,
  fileName: string,
): Promise<{ path: string; storedName: string }> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const path = getUserFilePath(userId, fileName);

  await minioClient.putObject(BUCKET_NAME, path, buffer, buffer.length, {
    "Content-Type": file.type,
    "X-Original-Filename": file.name,
    "X-User-Id": userId,
  });

  return { path, storedName: fileName };
}

export async function listUserFiles(userId: string): Promise<string[]> {
  const prefix = `users/${userId}/`;
  const files: string[] = [];

  return new Promise((resolve, reject) => {
    const stream = minioClient.listObjectsV2(BUCKET_NAME, prefix, true);

    stream.on("data", (obj) => {
      if (obj.name) {
        files.push(obj.name);
      }
    });

    stream.on("error", (err) => reject(err));
    stream.on("end", () => resolve(files));
  });
}

export async function deleteUserFile(
  userId: string,
  fileName: string,
  bucketName: string = BUCKET_NAME,
): Promise<void> {
  const path = getUserFilePath(userId, fileName);
  await minioClient.removeObject(bucketName, path);
}

export async function getFileStream(
  path: string,
  bucketName: string = BUCKET_NAME,
): Promise<NodeJS.ReadableStream> {
  return await minioClient.getObject(bucketName, path);
}

export async function getFileStat(
  path: string,
  bucketName: string = BUCKET_NAME,
) {
  return await minioClient.statObject(bucketName, path);
}
