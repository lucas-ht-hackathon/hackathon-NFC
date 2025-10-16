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
