"use client";

import { useState } from "react";
import { useThemeBuilder } from "@/hooks/useThemeBuilder";

export function ThemeBuilder() {
  const { mode, customTheme, mounted, updateMode, updateCustomColor } = useThemeBuilder();
  const [isOpen, setIsOpen] = useState(false);

  if (!mounted) return <div className="w-10 h-10" />;

  const isCustom = mode === "custom";

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-card-bg border border-border shadow-sm transition-all hover:scale-105 hover:border-accent hover:shadow-md cursor-pointer"
        aria-label="Theme Builder"
      >
        <svg className="w-5 h-5 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 mt-2 w-[320px] bg-card-bg border border-border rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="p-4 border-b border-border bg-bg-secondary flex justify-between items-center">
            <h3 className="font-bold text-text-primary m-0 text-base">Theme Settings</h3>
            <button onClick={() => setIsOpen(false)} className="text-text-secondary hover:text-text-primary cursor-pointer bg-transparent border-none p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <div className="p-5">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider">Base Theme</label>
              <div className="flex bg-bg-secondary p-1 rounded-lg">
                {(["light", "dark", "custom"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => updateMode(m)}
                    className={`flex-1 py-2 px-3 rounded-md text-sm font-medium capitalize transition-all cursor-pointer ${mode === m ? 'bg-card-bg shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary bg-transparent border-none'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {isCustom && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <label className="block text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wider">Custom Colors</label>
                
                <ColorField label="Background" value={customTheme.bgPrimary} onChange={(v) => updateCustomColor("bgPrimary", v)} />
                <ColorField label="Card Background" value={customTheme.cardBg} onChange={(v) => updateCustomColor("cardBg", v)} />
                <ColorField label="Text Color" value={customTheme.textPrimary} onChange={(v) => updateCustomColor("textPrimary", v)} />
                <ColorField label="Accent Color" value={customTheme.accentColor} onChange={(v) => updateCustomColor("accentColor", v)} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ColorField({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-bg-primary hover:border-accent transition-colors">
      <span className="text-sm font-medium text-text-primary">{label}</span>
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono text-text-secondary uppercase">{value}</span>
        <input 
          type="color" 
          value={value} 
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-full border-none cursor-pointer p-0 bg-transparent overflow-hidden transition-transform duration-200 hover:scale-110 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-2 [&::-webkit-color-swatch]:border-border [&::-webkit-color-swatch]:rounded-full shadow-sm"
        />
      </div>
    </div>
  );
}
