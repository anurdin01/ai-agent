"use client";

import { useState, useEffect } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { fetchWithAuth } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  TypographyLarge,
  TypographySmall,
} from "@/components/ui/typography";

export function CategoriesView() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", slug: "", icon: "" });
  const [saving, setSaving] = useState(false);

  const fetchCategories = () => {
    setLoading(true);
    fetchWithAuth("/api/categories")
      .then(setCategories)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetchWithAuth("/api/categories", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      setFormData({ name: "", slug: "", icon: "" });
      fetchCategories();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await fetchWithAuth(`/api/categories/${id}`, { method: "DELETE" });
      fetchCategories();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex flex-col animate-fade-in">
      <div className="p-6 border-b border-border/50 bg-muted/10">
        <TypographySmall className="mb-3 block font-semibold">Create New Category</TypographySmall>
        <form onSubmit={handleCreate} className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[150px]">
            <TypographySmall className="mb-1 block">Name</TypographySmall>
            <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required placeholder="e.g. Anime" />
          </div>
          <div className="flex-1 min-w-[150px]">
            <TypographySmall className="mb-1 block">Slug</TypographySmall>
            <Input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} required placeholder="e.g. anime" />
          </div>
          <div className="w-[100px]">
            <TypographySmall className="mb-1 block">Icon</TypographySmall>
            <Input value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} placeholder="emoji" />
          </div>
          <Button type="submit" disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4 mr-1" />}
            Add
          </Button>
        </form>
      </div>

      {loading ? (
        <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-muted-foreground" /></div>
      ) : (
        <div className="flex flex-col">
          <div className="grid grid-cols-[2fr_1fr_auto] px-6 py-3 text-sm font-medium text-muted-foreground border-b border-border/50">
            <span>Name</span>
            <span>Slug</span>
            <span className="text-right">Actions</span>
          </div>
          
          {categories.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">No categories found.</div>
          ) : (
            categories.map(c => (
              <div key={c.id} className="grid grid-cols-[2fr_1fr_auto] items-center px-6 py-4 border-b border-border/50 hover:bg-muted/30 transition-colors last:border-0">
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-md bg-muted flex items-center justify-center text-lg border border-border/50">{c.icon || "📁"}</div>
                  <TypographyLarge className="text-sm font-medium">{c.name}</TypographyLarge>
                </div>
                <TypographySmall className="text-muted-foreground font-mono text-[11px]">{c.slug}</TypographySmall>
                <div className="flex justify-end">
                  <Button variant="ghost" size="icon-sm" onClick={() => handleDelete(c.id)} className="text-destructive h-8 w-8 hover:bg-destructive/10">
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
