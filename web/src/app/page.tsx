import Link from "next/link";
import { UploadForm } from "@/components/upload-form";
import { FileList } from "@/components/file-list";
import { auth } from "@/auth";
import { UserMenu } from "@/components/auth/user-menu";
import { getUserFiles } from "@/app/actions";

export default async function Home() {
  const session = await auth();
  const filesResult = await getUserFiles();

  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20">
      <div className="container mx-auto max-w-4xl">
        <div className="flex justify-end mb-4">
          {session?.user && <UserMenu user={session.user} />}
        </div>
        <main>
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-2">
              File Upload
            </h1>
            <p className="text-muted-foreground">
              Upload and manage your documents securely
            </p>
          </div>
          <div className="space-y-8">
            <UploadForm />
            {filesResult.success && <FileList files={filesResult.files} />}
          </div>
        </main>
      </div>
    </div>
  );
}
