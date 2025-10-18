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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FileText, Download, Calendar, Trash2, Eye } from "lucide-react";
import { deleteFile } from "@/app/actions";
import { useRouter } from "next/navigation";

interface DocumentCardProps {
  file: {
    id: string;
    path: string;
    createdAt: Date;
  };
  objectName: string;
  isGenerated?: boolean;
}

export function DocumentCard({
  file,
  objectName,
  isGenerated = false,
}: DocumentCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const router = useRouter();

  const downloadUrl = isGenerated
    ? `/api/files/${file.id}/generated`
    : `/api/files/${file.id}/download`;
  const previewUrl = isGenerated
    ? `/api/files/${file.id}/generated?preview=true`
    : `/api/files/${file.id}/preview`;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const result = await deleteFile(file.id);

      if (result.success) {
        router.refresh();
      } else {
        setIsDeleting(false);
      }
    } catch {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="transition-shadow hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between">
          <FileText className="h-8 w-8 text-blue-600" />
          <div className="flex gap-2">
            <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">
              PDF
            </span>
            {isGenerated && (
              <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                TICFE
              </span>
            )}
          </div>
        </div>
        <CardTitle className="mt-4 line-clamp-1">{objectName}</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          {new Date(file.createdAt).toLocaleDateString("fr-FR", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Dialog
            open={isPreviewOpen}
            onOpenChange={setIsPreviewOpen}
          >
            <DialogTrigger asChild>
              <Button
                className="flex-1 gap-2"
                variant="default"
              >
                <Eye className="h-4 w-4" />
                Aperçu
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
              <DialogHeader>
                <DialogTitle>{objectName}</DialogTitle>
              </DialogHeader>
              <div className="flex-1 w-full overflow-hidden">
                <iframe
                  src={previewUrl}
                  className="w-full h-full border-0"
                  title={`Aperçu de ${objectName}`}
                />
              </div>
            </DialogContent>
          </Dialog>

          <a
            href={downloadUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button
              className="w-full gap-2"
              variant="outline"
            >
              <Download className="h-4 w-4" />
              Télécharger
            </Button>
          </a>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                size="icon"
                variant="destructive"
                disabled={isDeleting}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                <AlertDialogDescription>
                  Cette action est irréversible. Le document "{objectName}" sera
                  définitivement supprimé.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Annuler</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Supprimer
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}
