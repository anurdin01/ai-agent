"use client";

import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TypographySmall } from "@/components/ui/typography";

export function AdminHeader() {
  const pathname = usePathname();
  
  // Basic breadcrumb generation
  const paths = pathname.split('/').filter(Boolean);
  const currentPage = paths[paths.length - 1];
  const formattedPageName = currentPage ? currentPage.charAt(0).toUpperCase() + currentPage.slice(1) : "Dashboard";

  return (
    <header className="bg-card sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-border px-6 sm:px-8">
      <div className="flex items-center gap-2 text-sm">
        <TypographySmall className="text-muted-foreground font-normal">Dashboard</TypographySmall>
        <span className="text-muted-foreground/50">›</span>
        <TypographySmall className="text-muted-foreground font-normal">Admin</TypographySmall>
        <span className="text-muted-foreground/50">›</span>
        <TypographySmall className="font-semibold">{formattedPageName}</TypographySmall>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search..."
            className="h-9 w-[200px] lg:w-[300px] pl-8 bg-muted/50"
          />
        </div>
      </div>
    </header>
  );
}
