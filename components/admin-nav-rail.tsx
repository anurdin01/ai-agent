"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldAlert, LogOut, Users, Folder, MessageSquare, Brain, ArrowLeft, ImagePlus } from "lucide-react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ADMIN_ROUTES = [
  { id: "back", href: "/", label: "Main App", Icon: ArrowLeft },
  { id: "users", href: "/admin/users", label: "Users", Icon: Users },
  { id: "image-generation", href: "/admin/image-generation", label: "Image Gen", Icon: ImagePlus },
  { id: "models", href: "/admin/models", label: "AI Models", Icon: Brain },
];

export function AdminNavRail() {
  const pathname = usePathname();
  const router = useRouter();
  const user = auth.currentUser;

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  const getInitials = (name?: string | null, email?: string | null) => {
    if (name) return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    if (email) return email.substring(0, 2).toUpperCase();
    return 'U';
  };

  return (
    <nav
      className="bg-sidebar text-sidebar-foreground z-20 flex h-full min-h-0 w-20 shrink-0 flex-col items-center border-r border-border py-3.5"
      aria-label="Admin Navigation"
    >
      <div className="bg-destructive text-destructive-foreground mb-4 flex size-10 items-center justify-center rounded-lg">
        <ShieldAlert className="size-5" strokeWidth={2} />
      </div>
      <div className="mb-3.5 h-px w-7 bg-border" />
      <div className="flex w-full flex-col items-center gap-1">
        {ADMIN_ROUTES.map((route) => {
          const Icon = route.Icon;
          const active = pathname === route.href || pathname.startsWith(`${route.href}/`);
          const tileClass = cn(
            "relative flex h-14 w-16 flex-col items-center justify-center gap-1 rounded-lg border px-1 font-normal",
            active
              ? "border-primary/30 bg-card text-primary"
              : "text-muted-foreground hover:bg-background/80 hover:text-foreground border-transparent",
          );

          return (
            <Button
              key={route.href}
              type="button"
              variant="ghost"
              nativeButton={false}
              render={<Link href={route.href} title={route.label} />}
              className={tileClass}
            >
              {active && (
                <span className="bg-primary absolute top-3 bottom-3 -left-2.5 w-[3px] rounded-full" />
              )}
              <Icon className="size-[18px]" strokeWidth={active ? 2 : 1.6} />
              <span className="max-w-[4.5rem] text-center text-[9.5px] leading-none font-medium">
                {route.label}
              </span>
            </Button>
          );
        })}
      </div>
      <div className="mt-auto flex w-full flex-col items-center gap-2.5">
        <button
          onClick={handleLogout}
          title={`Logout ${user?.displayName || user?.email || ""}`}
          className="group relative flex size-9 items-center justify-center rounded-full border-2 border-card bg-gradient-to-br from-purple-500 to-blue-500 text-sm font-semibold text-white overflow-hidden transition-all hover:ring-2 hover:ring-primary/50"
        >
          {user?.photoURL ? (
            <img src={user.photoURL} alt="Avatar" referrerPolicy="no-referrer" className="h-full w-full object-cover group-hover:opacity-20 transition-opacity" />
          ) : (
            <span className="group-hover:opacity-20 transition-opacity">{getInitials(user?.displayName, user?.email)}</span>
          )}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
            <LogOut className="size-4 text-white" />
          </div>
        </button>
      </div>
    </nav>
  );
}
