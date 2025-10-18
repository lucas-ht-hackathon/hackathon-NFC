"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { authenticate } from "@/app/auth/actions";
import { LogIn, Loader2 } from "lucide-react";

export function SignInForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setError(null);

    startTransition(async () => {
      const result = await authenticate(
        formData.get("email") as string,
        formData.get("password") as string,
      );

      if (result.error) {
        setError(result.error);
      } else {
        router.push("/");
        router.refresh();
      }
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Connexion</CardTitle>
        <CardDescription>
          Entrez vos identifiants pour accéder à votre compte
        </CardDescription>
      </CardHeader>
      <form action={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="demo1@example.com"
              required
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Mot de passe</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>
          {error && (
            <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md p-3">
              {error}
            </div>
          )}
          <div className="text-xs text-muted-foreground bg-muted/50 border rounded-md p-3">
            <p className="font-medium mb-1">Identifiants de démonstration :</p>
            <div className="space-y-2 mt-2">
              <div>
                <p className="font-medium">Utilisateur 1 :</p>
                <p>Email : demo1@example.com</p>
                <p>Mot de passe : demo123</p>
              </div>
              <div>
                <p className="font-medium">Utilisateur 2 :</p>
                <p>Email : demo2@example.com</p>
                <p>Mot de passe : demo456</p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="animate-spin" />
                Connexion...
              </>
            ) : (
              <>
                <LogIn />
                Se connecter
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
