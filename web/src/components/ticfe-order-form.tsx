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
    setStatus({ type: "processing", message: "Processing your documents..." });

    try {
      const result = await createTicfeDocument(userId);

      if (result.success) {
        setStatus({
          type: "success",
          message: "TICFE document created successfully!",
          generatedPath: result.path,
        });

        // Refresh to show new document
        setTimeout(() => {
          router.push("/me/documents");
        }, 2000);
      } else {
        setStatus({
          type: "error",
          message: result.error || "Failed to create TICFE document",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate TICFE Document</CardTitle>
        <CardDescription>
          This will extract information from your uploaded documents and
          generate a completed TICFE refund form.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Process explanation */}
        <div className="rounded-lg bg-blue-50 p-4">
          <h4 className="mb-2 font-semibold text-blue-900">How it works:</h4>
          <ol className="space-y-2 text-sm text-blue-800">
            <li className="flex gap-2">
              <span className="font-semibold">1.</span>
              <span>
                We analyze all your uploaded documents to extract relevant
                information
              </span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">2.</span>
              <span>
                The extracted data is automatically filled into the official
                TICFE form
              </span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">3.</span>
              <span>
                Your completed TICFE document is saved and ready for download
              </span>
            </li>
          </ol>
        </div>

        {/* Document count */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FileText className="h-4 w-4" />
          <span>
            {files.length} document{files.length !== 1 ? "s" : ""} will be
            processed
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
              Processing...
            </>
          ) : status.type === "success" ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Document Created
            </>
          ) : (
            "Create TICFE Document"
          )}
        </Button>

        {status.type === "success" && (
          <p className="text-center text-sm text-muted-foreground">
            Redirecting to your documents...
          </p>
        )}
      </CardContent>
    </Card>
  );
}
