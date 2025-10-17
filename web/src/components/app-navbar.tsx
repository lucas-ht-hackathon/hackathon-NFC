"use client";

import {
  Navbar01,
  type Navbar01NavLink,
} from "@/components/ui/shadcn-io/navbar-01";
import { useSession, signIn, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { User, FileText, LogOut, History } from "lucide-react";
import Link from "next/link";

export function AppNavbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const navigationLinks: Navbar01NavLink[] = useMemo(() => {
    const links: Navbar01NavLink[] = [
      { href: "/", label: "Home", active: pathname === "/" },
      { href: "/guide-cerfa", label: "Guide", active: pathname === "/guide" },
      {
        href: "/calculator",
        label: "Calculator",
        active: pathname === "/calculator",
      },
    ];
    if (session) {
      links.push({
        href: "/me/ticfe",
        label: "TICFE",
        active: pathname === "/me/ticfe",
      });

      links.push({
        href: "/me/upload",
        label: "Uploads",
        active: pathname === "/me/upload",
      });

      links.push({
        href: "/me/documents",
        label: "Documents",
        active: pathname === "/me/documents",
      });
    }

    return links;
  }, [session, pathname]);

  return (
    <div className="relative">
      <Navbar01
        navigationLinks={navigationLinks}
        logoHref="/"
      />

      {/* User Menu Overlay - positioned absolutely over the Sign In button */}
      {session ? (
        <div className="absolute right-4 top-4 z-50">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline-block">
                  {session.user?.email || "Account"}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 p-2"
            >
              <div className="flex flex-col gap-1">
                <p className="px-2 py-1.5 text-sm font-semibold">My Account</p>
                <Link href="/me/documents">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2"
                    size="sm"
                  >
                    <FileText className="h-4 w-4" />
                    <span>My Documents</span>
                  </Button>
                </Link>
                <Link href="/me/history">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2"
                    size="sm"
                  >
                    <History className="h-4 w-4" />
                    <span>History</span>
                  </Button>
                </Link>
                <div className="my-1 h-px bg-border" />
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-2"
                  size="sm"
                  onClick={() => signOut()}
                >
                  <LogOut className="h-4 w-4" />
                  <span>Log out</span>
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : (
        <div className="absolute right-4 top-4 z-50">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signIn()}
          >
            Sign In
          </Button>
        </div>
      )}
    </div>
  );
}
