import { ScrollArea } from "@/components/ui/scroll-area";
export default function AdminSubLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="bg-muted/20 flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-hidden px-6 py-7 sm:px-8 sm:py-7">
        <ScrollArea className="mx-auto flex h-full w-full flex-col px-1">
          <div className="pb-12">
            {children}
          </div>
        </ScrollArea>
      </div>
    </main>
  );
}
