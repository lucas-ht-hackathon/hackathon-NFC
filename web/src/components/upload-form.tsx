"use client";

import { useState, useRef, useId } from "react";
import { uploadFiles } from "@/app/actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { Upload, FileIcon, X, CheckCircle2, AlertCircle } from "lucide-react";

type UploadStatus = "idle" | "uploading" | "success" | "error";

interface SelectedFile {
  file: File;
  id: string;
}

export function UploadForm() {
  const fileInputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [message, setMessage] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map((file) => ({
        file,
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
      }));
      setSelectedFiles((prev) => [...prev, ...newFiles]);
      setUploadStatus("idle");
      setMessage("");

      // Reset the input so the same file can be selected again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const removeFile = (id: string) => {
    setSelectedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedFiles.length === 0) {
      setMessage("Veuillez sélectionner au moins un fichier à téléverser");
      setUploadStatus("error");
      return;
    }

    setUploadStatus("uploading");
    setUploadProgress(0);

    try {
      const formData = new FormData();
      selectedFiles.forEach((selectedFile) => {
        formData.append("files", selectedFile.file);
      });

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const result = await uploadFiles(formData);

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (result.success) {
        setUploadStatus("success");
        setMessage(result.message || "Fichiers téléversés avec succès !");
      } else {
        setUploadStatus("error");
        setMessage(
          result.error || "Échec du téléversement. Veuillez réessayer.",
        );
      }
    } catch (error) {
      setUploadStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Échec du téléversement. Veuillez réessayer.",
      );
      setUploadProgress(0);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Octets";
    const k = 1024;
    const sizes = ["Octets", "Ko", "Mo", "Go"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${Math.round((bytes / Math.pow(k, i)) * 100) / 100} ${sizes[i]}`;
  };

  const totalSize = selectedFiles.reduce((acc, { file }) => acc + file.size, 0);

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5" />
          Téléverser des fichiers
        </CardTitle>
        <CardDescription>
          Sélectionnez plusieurs fichiers à téléverser en une fois
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* File Upload */}
          <div className="space-y-2">
            <Label htmlFor={fileInputId}>Sélectionner des fichiers</Label>
            <Input
              ref={fileInputRef}
              id={fileInputId}
              type="file"
              multiple
              onChange={handleFileChange}
              disabled={uploadStatus === "uploading"}
              className="cursor-pointer"
            />
          </div>

          {/* Selected Files List */}
          {selectedFiles.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">
                  Fichiers sélectionnés ({selectedFiles.length})
                </Label>
                <span className="text-xs text-muted-foreground">
                  Total : {formatFileSize(totalSize)}
                </span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto border rounded-md p-3">
                {selectedFiles.map(({ file, id }) => (
                  <div
                    key={id}
                    className="flex items-center gap-2 p-2 bg-muted rounded-md hover:bg-muted/80 transition-colors"
                  >
                    <FileIcon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                    {uploadStatus !== "uploading" && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(id)}
                        className="flex-shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload Progress */}
          {uploadStatus === "uploading" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Téléversement en cours...
                </span>
                <span className="font-medium">{uploadProgress}%</span>
              </div>
              <Progress
                value={uploadProgress}
                className="h-2"
              />
            </div>
          )}

          {/* Success Alert */}
          {uploadStatus === "success" && message && (
            <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
              <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
              <AlertDescription className="text-green-800 dark:text-green-200">
                {message}
              </AlertDescription>
            </Alert>
          )}

          {/* Error Alert */}
          {uploadStatus === "error" && message && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={
                uploadStatus === "uploading" || selectedFiles.length === 0
              }
              className="flex-1"
            >
              {uploadStatus === "uploading" ? (
                <>
                  <Spinner className="mr-2" />
                  Téléversement...
                </>
              ) : (
                <>
                  <Upload className="mr-2 w-4 h-4" />
                  Téléverser{" "}
                  {selectedFiles.length > 0
                    ? `${selectedFiles.length} fichier${selectedFiles.length > 1 ? "s" : ""}`
                    : ""}
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSelectedFiles([]);
                setUploadStatus("idle");
                setUploadProgress(0);
                setMessage("");
              }}
              disabled={uploadStatus === "uploading"}
            >
              Effacer
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
