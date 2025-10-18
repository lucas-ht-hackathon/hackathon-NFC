import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, AlertCircle } from "lucide-react";
import Link from "next/link";
import { TicfeOrderForm } from "@/components/ticfe-order-form";

export default async function TicfePage() {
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

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Créer un document TICFE</h1>
        <p className="text-muted-foreground">
          Générez un document de remboursement TICFE à partir de vos fichiers
          téléversés
        </p>
      </div>

      {files.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="mb-4 h-16 w-16 text-amber-500" />
            <h3 className="mb-2 text-xl font-semibold">
              Aucun document disponible
            </h3>
            <p className="mb-4 text-center text-muted-foreground">
              Vous devez d'abord téléverser des documents avant de créer un
              document TICFE.
              <br />
              Téléversez des factures, contrats ou autres documents pertinents.
            </p>
            <Link href="/me/upload">
              <Button>Aller au téléversement</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left side - File list */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4 font-semibold">Vos documents</h3>
                <div className="space-y-2">
                  {files.map((file) => {
                    const pathParts = file.path.split("/");
                    const fileName = pathParts[pathParts.length - 1];

                    return (
                      <div
                        key={file.id}
                        className="flex items-center gap-2 rounded-md border p-3"
                      >
                        <FileText className="h-4 w-4 text-blue-600" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">
                            {fileName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(file.createdAt).toLocaleDateString(
                              "fr-FR",
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right side - Order form */}
          <div className="lg:col-span-2">
            <TicfeOrderForm
              userId={session.user.id}
              files={files}
            />
          </div>
        </div>
      )}
    </div>
  );
}
