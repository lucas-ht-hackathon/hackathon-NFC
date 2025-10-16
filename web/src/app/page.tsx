import { UploadForm } from "@/components/upload-form";

export default function Home() {
  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20">
      <main className="container mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            File Upload
          </h1>
          <p className="text-muted-foreground">Upload multiple files at once</p>
        </div>
        <UploadForm />
      </main>
    </div>
  );
}
