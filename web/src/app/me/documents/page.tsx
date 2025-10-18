import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import Link from "next/link";
import { DocumentCard } from "@/components/document-card";

export default async function HistoryPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  // Fetch user's uploaded files
  const uploadedFiles = await prisma.file.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Fetch user's generated TICFE files
  const generatedFiles = await prisma.generatedFile.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const hasFiles = uploadedFiles.length > 0 || generatedFiles.length > 0;

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Documents</h1>
        <p className="text-muted-foreground">
          Consultez et téléchargez tous vos documents
        </p>
      </div>

      {hasFiles ? (
        <div className="space-y-8">
          {/* Generated TICFE Documents */}
          {generatedFiles.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-semibold">
                Documents TICFE générés
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {generatedFiles.map((file) => {
                  const pathParts = file.path.split("/");
                  const objectName = pathParts[pathParts.length - 1];

                  return (
                    <DocumentCard
                      key={file.id}
                      file={file}
                      objectName={objectName}
                      isGenerated={true}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Uploaded Documents */}
          {uploadedFiles.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-semibold">
                Documents téléversés
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {uploadedFiles.map((file) => {
                  const pathParts = file.path.split("/");
                  const objectName = pathParts[pathParts.length - 1];

                  return (
                    <DocumentCard
                      key={file.id}
                      file={file}
                      objectName={objectName}
                      isGenerated={false}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="mb-4 h-16 w-16 text-muted-foreground" />
            <h3 className="mb-2 text-xl font-semibold">
              Aucun document pour le moment
            </h3>
            <p className="mb-4 text-muted-foreground">
              Téléversez votre premier document pour le voir ici
            </p>
            <Link href="/me/upload">
              <Button>Aller aux téléversements</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
