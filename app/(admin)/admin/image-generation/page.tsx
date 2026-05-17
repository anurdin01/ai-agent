"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TypographyH2,
  TypographyMuted,
} from "@/components/ui/typography";
import { MessageSquareText, FolderTree } from "lucide-react";
import { PromptsView } from "@/components/admin/prompts-view";
import { CategoriesView } from "@/components/admin/categories-view";

export default function ImageGenerationPage() {
  return (
    <section className="rise scroll-mt-5 animate-fade-in flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
           {/* Add user-specific tabs or actions here if needed */}
        </div>
      </div>
      
      <Card className="border-border shadow-sm">
        <div className="px-6 py-5 border-b border-border/50">
          <TypographyH2 className="m-0 text-xl font-bold tracking-tight">Image Generation</TypographyH2>
          <TypographyMuted className="m-0 mt-1">Manage AI prompt templates and categories.</TypographyMuted>
        </div>
        <CardContent className="p-0">
          <Tabs defaultValue="prompts" className="w-full">
            <div className="px-6 py-4 border-b border-border/50">
              <TabsList className="grid w-full grid-cols-2 max-w-[450px] h-12">
                <TabsTrigger value="prompts" className="text-base flex items-center gap-2 data-[state=active]:shadow-sm">
                  <MessageSquareText className="size-4" />
                  Prompts
                </TabsTrigger>
                <TabsTrigger value="categories" className="text-base flex items-center gap-2 data-[state=active]:shadow-sm">
                  <FolderTree className="size-4" />
                  Categories
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="prompts" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <PromptsView />
            </TabsContent>
            
            <TabsContent value="categories" className="m-0 focus-visible:outline-none focus-visible:ring-0">
              <CategoriesView />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}
