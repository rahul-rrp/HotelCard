"use client";

import Link from "next/link";
import { useState } from "react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/content";
import { Property, SiteContent } from "@/types";

type SaveState = "idle" | "saved";

type DraftProperty = Omit<Property, "price" | "beds" | "baths" | "sqft"> & {
  price: string;
  beds: string;
  baths: string;
  sqft: string;
};

type DraftSiteContent = Omit<SiteContent, "properties"> & {
  properties: DraftProperty[];
};

export function AdminPanel() {
  const { content, mounted, saveContent, resetContent } = useSiteContent();

  if (!mounted) {
    return <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-12 text-text-secondary">Loading admin panel...</div>;
  }

  return (
    <AdminEditor
      initialContent={content}
      saveContent={saveContent}
      resetContent={resetContent}
    />
  );
}

function AdminEditor({
  initialContent,
  saveContent,
  resetContent,
}: {
  initialContent: SiteContent;
  saveContent: (content: SiteContent) => void;
  resetContent: () => void;
}) {
  const [draft, setDraft] = useState<DraftSiteContent>(() => ({
    ...initialContent,
    properties: initialContent.properties.map((property) => ({
      ...property,
      price: property.price.toString(),
      beds: property.beds.toString(),
      baths: property.baths.toString(),
      sqft: property.sqft.toString(),
    })),
  }));
  const [saveState, setSaveState] = useState<SaveState>("idle");

  const updateContent = (key: "heroTitle" | "heroSubtitle", value: string) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setSaveState("idle");
  };

  const updateProperty = (id: string, key: keyof DraftProperty, value: string) => {
    setDraft((current) => ({
      ...current,
      properties: current.properties.map((property) => {
        if (property.id !== id) return property;

        return {
          ...property,
          [key]: value,
        };
      }),
    }));
    setSaveState("idle");
  };

  const handleSave = () => {
    const contentToSave: SiteContent = {
      ...draft,
      properties: draft.properties.map((property) => ({
        ...property,
        price: Number(property.price) || 0,
        beds: Number(property.beds) || 0,
        baths: Number(property.baths) || 0,
        sqft: Number(property.sqft) || 0,
      })),
    };
    saveContent(contentToSave);
    setSaveState("saved");
  };

  const handleReset = () => {
    const resetDraft: DraftSiteContent = {
      ...DEFAULT_SITE_CONTENT,
      properties: DEFAULT_SITE_CONTENT.properties.map((property) => ({
        ...property,
        price: property.price.toString(),
        beds: property.beds.toString(),
        baths: property.baths.toString(),
        sqft: property.sqft.toString(),
      })),
    };
    setDraft(resetDraft);
    resetContent();
    setSaveState("idle");
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 md:py-14">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-accent m-0 mb-2">Admin Panel</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-text-primary m-0">Manage Listing Content</h1>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center h-12 px-5 rounded-xl bg-bg-secondary border border-border text-sm font-bold text-text-primary hover:border-accent transition-colors"
        >
          View site
        </Link>
      </div>

      <section className="bg-card-bg border border-border/40 rounded-3xl p-5 md:p-6 mb-8">
        <h2 className="text-xl font-black text-text-primary m-0 mb-5">Homepage Copy</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <TextField label="Hero title" value={draft.heroTitle} onChange={(value) => updateContent("heroTitle", value)} />
          <TextField label="Hero subtitle" value={draft.heroSubtitle} onChange={(value) => updateContent("heroSubtitle", value)} />
        </div>
      </section>

      <section className="space-y-5">
        {draft.properties.map((property) => (
          <div key={property.id} className="bg-card-bg border border-border/40 rounded-3xl p-5 md:p-6">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-text-secondary m-0 mb-1">Property #{property.id}</p>
                <h2 className="text-2xl font-black text-text-primary m-0">{property.title}</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              <TextField label="Title" value={property.title} onChange={(value) => updateProperty(property.id, "title", value)} />
              <TextField label="Location" value={property.location} onChange={(value) => updateProperty(property.id, "location", value)} />
              <TextField label="Image path" value={property.image} onChange={(value) => updateProperty(property.id, "image", value)} />
              <NumberField label="Money" value={property.price} onChange={(value) => updateProperty(property.id, "price", value)} />
              <NumberField label="Beds" value={property.beds} onChange={(value) => updateProperty(property.id, "beds", value)} />
              <NumberField label="Baths" value={property.baths} onChange={(value) => updateProperty(property.id, "baths", value)} />
              <NumberField label="Sq. ft" value={property.sqft} onChange={(value) => updateProperty(property.id, "sqft", value)} />
              <div className="md:col-span-2 xl:col-span-4">
                <TextArea label="Description" value={property.description} onChange={(value) => updateProperty(property.id, "description", value)} />
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="sticky bottom-0 mt-8 -mx-6 lg:-mx-10 px-6 lg:px-10 py-4 bg-bg-primary/80 backdrop-blur-xl border-t border-border/50">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm font-bold text-text-secondary m-0">
            {saveState === "saved" ? "Saved. Homepage content and filters now use admin-managed data." : "Changes are local until saved."}
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="h-12 px-5 rounded-xl bg-bg-secondary border border-border text-sm font-bold text-text-primary hover:border-accent transition-colors"
            >
              Reset defaults
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="h-12 px-6 rounded-xl bg-accent border border-accent text-sm font-black text-white shadow-lg shadow-accent/20 hover:opacity-95 transition-opacity"
            >
              Save content
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-2">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full h-12 rounded-xl border border-border bg-bg-primary px-3 text-sm font-bold text-text-primary outline-none transition-colors focus:border-accent"
      />
    </label>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-2">{label}</span>
      <input
        type="number"
        min="0"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full h-12 rounded-xl border border-border bg-bg-primary px-3 text-sm font-bold text-text-primary outline-none transition-colors focus:border-accent"
      />
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-2">{label}</span>
      <textarea
        value={value}
        rows={4}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-border bg-bg-primary p-3 text-sm font-medium leading-relaxed text-text-primary outline-none transition-colors focus:border-accent resize-y"
      />
    </label>
  );
}
