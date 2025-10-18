import { UploadForm } from "@/components/upload-form";

export default function Home() {
  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20">
      <div className="container mx-auto max-w-4xl">
        <main>
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-2">
              Téléversement de fichiers
            </h1>
            <p className="text-muted-foreground">
              Téléversez et gérez vos documents en toute sécurité
            </p>
          </div>
          <div className="space-y-8">
            <UploadForm />
          </div>
        </main>
      </div>
    </div>
  );
}
