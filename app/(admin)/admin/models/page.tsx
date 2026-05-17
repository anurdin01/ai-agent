"use client";

import { useState, useEffect } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { fetchWithAuth } from "@/lib/api-client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  TypographyH2,
  TypographyLarge,
  TypographyMuted,
  TypographySmall,
} from "@/components/ui/typography";

export default function ModelsPage() {
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    model: "",
    apiKey: "",
    apiType: "gemini",
  });

  const fetchModels = () => {
    setLoading(true);
    fetchWithAuth("/api/ai-models")
      .then(setModels)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchModels();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetchWithAuth("/api/ai-models", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      setFormData({ name: "", model: "", apiKey: "", apiType: "gemini" });
      fetchModels();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete model?")) return;
    try {
      await fetchWithAuth(`/api/ai-models/${id}`, { method: "DELETE" });
      fetchModels();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelect = async (id: string) => {
    try {
      await fetchWithAuth(`/api/ai-models/select/${id}`, { method: "POST" });
      fetchModels();
    } catch (e) {
      console.error(e);
    }
  };

  const handleCheckAvailable = async (id: string) => {
    setCheckingId(id);
    try {
      const available = await fetchWithAuth(`/api/ai-models/${id}/available`);
      if (Array.isArray(available)) {
        alert(`Found ${available.length} available image models:\n\n${available.map((m: any) => m.name).join('\n')}`);
      } else {
        alert(JSON.stringify(available, null, 2));
      }
    } catch (e: any) {
      alert(`Error: ${e.message}`);
    } finally {
      setCheckingId(null);
    }
  };

  return (
    <section className="rise scroll-mt-5 animate-fade-in flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
           {/* Add user-specific tabs or actions here if needed */}
        </div>
      </div>
      
      <Card className="border-border shadow-sm">
        <div className="px-6 py-5 border-b border-border/50">
          <TypographyH2 className="m-0 text-xl font-bold tracking-tight">AI Models</TypographyH2>
          <TypographyMuted className="m-0 mt-1">Configure AI model access, providers, and API keys.</TypographyMuted>
        </div>
        <CardContent className="p-0">
          <div className="flex flex-col">
            <div className="p-6 border-b border-border/50 bg-muted/10">
              <TypographySmall className="mb-3 block font-semibold">Add AI Model Config</TypographySmall>
              <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-3">
                <div className="flex-1 min-w-[150px]">
                  <TypographySmall className="mb-1 block">Config Name</TypographySmall>
                  <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required placeholder="e.g. Gemini Premium" />
                </div>
                <div className="flex-1 min-w-[150px]">
                  <TypographySmall className="mb-1 block">Model ID</TypographySmall>
                  <Input value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} required placeholder="e.g. imagen-3.0-generate-002" />
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="w-[120px]">
                  <TypographySmall className="mb-1 block">API Type</TypographySmall>
                  <select 
                    value={formData.apiType} 
                    onChange={e => setFormData({...formData, apiType: e.target.value})}
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="gemini">Gemini</option>
                    <option value="openai">OpenAI</option>
                  </select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <TypographySmall className="mb-1 block">API Key</TypographySmall>
                  <Input type="password" value={formData.apiKey} onChange={e => setFormData({...formData, apiKey: e.target.value})} placeholder="AIzaSy..." />
                </div>
              </div>
              <Button type="submit" disabled={saving} className="self-end mt-2">
                {saving ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4 mr-1" />}
                Add Model
              </Button>
              </form>
            </div>

            {loading ? (
              <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-muted-foreground" /></div>
            ) : models.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">No AI models found.</div>
            ) : (
              <div className="grid gap-4 p-6 sm:grid-cols-2">
                {models.map(m => (
                  <div key={m.id} className={cn("flex flex-col gap-3 p-3 border rounded-lg", m.isSelected ? "border-primary bg-primary/5" : "bg-card")}>
                    <div className="flex items-start justify-between">
                      <div>
                        <TypographyLarge className="text-sm flex items-center gap-2">
                          {m.name}
                          {m.isSelected && <span className="text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded uppercase tracking-wider font-bold">Active</span>}
                        </TypographyLarge>
                        <TypographySmall className="text-muted-foreground font-mono mt-0.5 text-[11px]">{m.model}</TypographySmall>
                      </div>
                      <div className="flex items-center gap-1">
                        {!m.isSelected && (
                          <Button variant="ghost" size="sm" onClick={() => handleSelect(m.id)} className="h-7 text-xs">
                            Set Active
                          </Button>
                        )}
                        <Button variant="ghost" size="icon-sm" onClick={() => handleDelete(m.id)} className="text-destructive h-7 w-7">
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs px-2 py-0.5 bg-muted rounded border font-mono">{m.apiType}</span>
                      {m.apiType === "gemini" && (
                        <Button variant="outline" size="sm" onClick={() => handleCheckAvailable(m.id)} disabled={checkingId === m.id} className="h-6 text-[10px] px-2">
                          {checkingId === m.id ? <Loader2 className="size-3 animate-spin mr-1" /> : null}
                          Check Available
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
