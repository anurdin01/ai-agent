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

export function PromptsView() {
  const [prompts, setPrompts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    label: "",
    slug: "",
    icon: "",
    prompt: "",
    params: "",
    categoryId: "",
  });

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      fetchWithAuth("/api/prompts/admin/all"),
      fetchWithAuth("/api/categories")
    ])
    .then(([p, c]) => {
      setPrompts(p);
      setCategories(c);
      if (c.length > 0 && !formData.categoryId) {
        setFormData(prev => ({ ...prev, categoryId: c[0].id }));
      }
    })
    .catch(console.error)
    .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    let parsedParams = null;
    if (formData.params) {
      try {
        parsedParams = JSON.parse(formData.params);
      } catch (err) {
        alert("Invalid JSON in params field");
        setSaving(false);
        return;
      }
    }

    try {
      await fetchWithAuth("/api/prompts", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          params: parsedParams
        }),
      });
      setFormData({ name: "", label: "", slug: "", icon: "", prompt: "", params: "", categoryId: categories[0]?.id || "" });
      fetchData();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete prompt?")) return;
    try {
      await fetchWithAuth(`/api/prompts/${id}`, { method: "DELETE" });
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex flex-col animate-fade-in">
      <div className="p-6 border-b border-border/50 bg-muted/10">
        <TypographySmall className="mb-3 block font-semibold">Create New Prompt</TypographySmall>
        <form onSubmit={handleCreate} className="flex flex-col gap-4">

        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-[200px]">
            <TypographySmall className="mb-1 block">Name</TypographySmall>
            <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required placeholder="Internal name" />
          </div>
          <div className="flex-1 min-w-[200px]">
            <TypographySmall className="mb-1 block">Label</TypographySmall>
            <Input value={formData.label} onChange={e => setFormData({...formData, label: e.target.value})} required placeholder="Display label" />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-[200px]">
            <TypographySmall className="mb-1 block">Slug</TypographySmall>
            <Input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} required placeholder="e.g. realistic-portrait" />
          </div>
          <div className="w-[100px]">
            <TypographySmall className="mb-1 block">Icon</TypographySmall>
            <Input value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} placeholder="emoji" />
          </div>
          <div className="flex-1 min-w-[200px]">
            <TypographySmall className="mb-1 block">Category</TypographySmall>
            <select 
              value={formData.categoryId} 
              onChange={e => setFormData({...formData, categoryId: e.target.value})}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              required
            >
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
        <div>
          <TypographySmall className="mb-1 block">Prompt Template (use {'{placeholder}'} for params)</TypographySmall>
          <textarea 
            className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            value={formData.prompt}
            onChange={e => setFormData({...formData, prompt: e.target.value})}
            required
            placeholder="A photo of a {subject}..."
          />
        </div>
        <div>
          <TypographySmall className="mb-1 block">Params Schema (JSON array)</TypographySmall>
          <textarea 
            className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm font-mono placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            value={formData.params}
            onChange={e => setFormData({...formData, params: e.target.value})}
            placeholder='[{"id":"subject","label":"Subject","type":"text"}]'
          />
        </div>
        <Button type="submit" disabled={saving} className="self-end mt-2">
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4 mr-1" />}
          Add Prompt
        </Button>
        </form>
      </div>

      {loading ? (
        <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-muted-foreground" /></div>
      ) : prompts.length === 0 ? (
        <div className="p-8 text-center text-muted-foreground">No prompts found.</div>
      ) : (
        <div className="flex flex-col">
          <div className="grid grid-cols-[1fr_2fr_1fr_auto] px-6 py-3 text-sm font-medium text-muted-foreground border-b border-border/50 gap-4">
            <span>Name</span>
            <span>Template</span>
            <span>Category</span>
            <span className="text-right">Actions</span>
          </div>
          
          {prompts.map(p => {
            const cat = categories.find(c => c.id === p.categoryId);
            return (
              <div key={p.id} className="grid grid-cols-[1fr_2fr_1fr_auto] items-center px-6 py-4 border-b border-border/50 hover:bg-muted/30 transition-colors last:border-0 gap-4">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-md bg-muted flex items-center justify-center text-lg border border-border/50">{p.icon || "✨"}</div>
                  <TypographyLarge className="text-sm font-medium">{p.name}</TypographyLarge>
                </div>
                
                <div className="min-w-0">
                  <TypographySmall className="text-muted-foreground line-clamp-1" title={p.prompt}>{p.prompt}</TypographySmall>
                </div>
                
                <div>
                  <span className="text-xs bg-muted px-2 py-0.5 rounded-md text-muted-foreground border border-border">
                    {cat?.name || "Unknown"}
                  </span>
                </div>

                <div className="flex justify-end">
                  <Button variant="ghost" size="icon-sm" onClick={() => handleDelete(p.id)} className="text-destructive h-8 w-8 hover:bg-destructive/10">
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
