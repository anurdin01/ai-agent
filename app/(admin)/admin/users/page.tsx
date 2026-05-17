"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { fetchWithAuth } from "@/lib/api-client";
import { Card, CardContent } from "@/components/ui/card";
import {
  TypographyH2,
  TypographyLarge,
  TypographyMuted,
  TypographySmall,
} from "@/components/ui/typography";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWithAuth("/api/users")
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="rise scroll-mt-5 animate-fade-in flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
           {/* Add user-specific tabs or actions here if needed */}
        </div>
      </div>
      
      <Card className="border-border shadow-sm">
        <div className="px-6 py-5 border-b border-border/50">
          <TypographyH2 className="m-0 text-xl font-bold tracking-tight">Users</TypographyH2>
          <TypographyMuted className="m-0 mt-1">Manage your application users and their profiles.</TypographyMuted>
        </div>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="flex flex-col">
              <div className="grid grid-cols-[3fr_2fr_1fr] px-6 py-3 text-sm font-medium text-muted-foreground border-b border-border/50">
                <span>Name</span>
                <span className="hidden sm:block">Email</span>
                <span className="hidden sm:block text-right">Google ID</span>
              </div>
              
              {users.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">No users found.</div>
              ) : (
                users.map(u => (
                  <div key={u.id} className="grid grid-cols-[3fr_2fr_1fr] items-center px-6 py-4 border-b border-border/50 hover:bg-muted/30 transition-colors last:border-0">
                    <div className="flex items-center gap-3">
                      {u.avatar ? (
                        <img src={u.avatar} alt="Avatar" className="size-9 rounded-md border" />
                      ) : (
                        <div className="size-9 rounded-md bg-primary/10 flex items-center justify-center text-primary font-semibold border border-primary/20">
                          {u.fullname?.charAt(0) || "U"}
                        </div>
                      )}
                      <TypographyLarge className="text-sm truncate font-medium">{u.fullname}</TypographyLarge>
                    </div>
                    <TypographySmall className="text-muted-foreground truncate hidden sm:block font-normal">{u.email}</TypographySmall>
                    <TypographySmall className="text-muted-foreground font-mono text-[10px] hidden sm:block text-right">
                      {u.google_id}
                    </TypographySmall>
                  </div>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
