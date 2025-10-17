import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar } from "lucide-react";
import Link from "next/link";

export default async function HistoryPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  // Fetch user's files from database
  const files = await prisma.file.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // MinIO configuration
  const MINIO_ENDPOINT = process.env.MINIO_ENDPOINT || "localhost:9000";
  const MINIO_USE_SSL = process.env.MINIO_USE_SSL === "true";
  const protocol = MINIO_USE_SSL ? "https" : "http";

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Document History</h1>
        <p className="text-muted-foreground">
          View and download all your generated TICFE refund documents
        </p>
      </div>

      {files.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="mb-4 h-16 w-16 text-muted-foreground" />
            <h3 className="mb-2 text-xl font-semibold">No documents yet</h3>
            <p className="mb-4 text-muted-foreground">
              Generate your first TICFE refund document to see it here
            </p>
            <Link href="/calculator">
              <Button>Go to Calculator</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {files.map((file) => {
            // Extract bucket and object name from path (format: "bucket/object.pdf")
            const [bucket, ...objectParts] = file.path.split("/");
            const objectName = objectParts.join("/");
            const downloadUrl = `${protocol}://${MINIO_ENDPOINT}/${bucket}/${objectName}`;

            return (
              <Card
                key={file.id}
                className="transition-shadow hover:shadow-lg"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <FileText className="h-8 w-8 text-blue-600" />
                    <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">
                      PDF
                    </span>
                  </div>
                  <CardTitle className="mt-4 line-clamp-1">
                    {objectName}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {new Date(file.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href={downloadUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      className="w-full gap-2"
                      variant="outline"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </a>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
