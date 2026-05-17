"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchWithAuth } from "@/lib/api-client";
import { Loader2 } from "lucide-react";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {

    // Check admin status
    let isMounted = true;
    fetchWithAuth("/api/users/me")
      .then((data) => {
        if (!isMounted) return;
        if (data && data.is_admin) {
          setIsAdmin(true);
        } else {
          router.replace("/");
        }
      })
      .catch((err) => {
        console.error("Admin check failed:", err);
        if (isMounted) {
          router.replace("/");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [router]);

  if (isAdmin === null) {
    return (
      <div className="flex h-svh w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return <>{children}</>;
}
