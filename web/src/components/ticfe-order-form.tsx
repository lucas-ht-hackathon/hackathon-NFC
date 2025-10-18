"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, CheckCircle2, AlertCircle, FileText } from "lucide-react";
import { createTicfeDocument } from "@/app/actions";
import { useRouter } from "next/navigation";

interface TicfeOrderFormProps {
  userId: string;
  files: Array<{
    id: string;
    path: string;
    createdAt: Date;
  }>;
}

export function TicfeOrderForm({ userId, files }: TicfeOrderFormProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "processing" | "success" | "error";
    message?: string;
    generatedPath?: string;
  }>({ type: "idle" });
  const router = useRouter();

  const handleCreateTicfe = async () => {
    setIsProcessing(true);
    setStatus({
      type: "processing",
      message: "Traitement de vos documents...",
    });

    try {
      const result = await createTicfeDocument(userId);

      if (result.success) {
        setStatus({
          type: "success",
          message: "Document TICFE créé avec succès !",
          generatedPath: result.path,
        });

        // Refresh to show new document
        setTimeout(() => {
          router.push("/me/documents");
        }, 2000);
      } else {
        setStatus({
          type: "error",
          message: result.error || "Échec de la création du document TICFE",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Une erreur inattendue s'est produite. Veuillez réessayer.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Générer un document TICFE</CardTitle>
        <CardDescription>
          Ceci extraira les informations de vos documents téléversés et générera
          un formulaire de remboursement TICFE complété.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Process explanation */}
        <div className="rounded-lg bg-blue-50 p-4">
          <h4 className="mb-2 font-semibold text-blue-900">
            Comment ça fonctionne :
          </h4>
          <ol className="space-y-2 text-sm text-blue-800">
            <li className="flex gap-2">
              <span className="font-semibold">1.</span>
              <span>
                Nous analysons tous vos documents téléversés pour extraire les
                informations pertinentes
              </span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">2.</span>
              <span>
                Les données extraites sont automatiquement remplies dans le
                formulaire TICFE officiel
              </span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">3.</span>
              <span>
                Votre document TICFE complété est enregistré et prêt à être
                téléchargé
              </span>
            </li>
          </ol>
        </div>

        {/* Document count */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FileText className="h-4 w-4" />
          <span>
            {files.length} document{files.length !== 1 ? "s" : ""} sera
            {files.length !== 1 ? "ont" : ""} traité
            {files.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Status messages */}
        {status.type !== "idle" && (
          <Alert
            variant={
              status.type === "error"
                ? "destructive"
                : status.type === "success"
                  ? "default"
                  : "default"
            }
          >
            {status.type === "processing" && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
            {status.type === "success" && (
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            )}
            {status.type === "error" && <AlertCircle className="h-4 w-4" />}
            <AlertDescription>{status.message}</AlertDescription>
          </Alert>
        )}

        {/* Action button */}
        <Button
          onClick={handleCreateTicfe}
          disabled={isProcessing || status.type === "success"}
          className="w-full"
          size="lg"
        >
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Traitement...
            </>
          ) : status.type === "success" ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Document créé
            </>
          ) : (
            "Créer un document TICFE"
          )}
        </Button>

        {status.type === "success" && (
          <p className="text-center text-sm text-muted-foreground">
            Redirection vers vos documents...
          </p>
        )}
      </CardContent>
    </Card>
  );
}
