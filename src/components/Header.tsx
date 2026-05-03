import Link from "next/link";
import { ThemeBuilder } from "./ThemeBuilder";

export function Header() {
  return (
    <header className="bg-bg-primary/60 backdrop-blur-xl border-b border-border/40 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-10 py-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-text-primary tracking-tight">
          <span className="text-accent">Next</span>Estates
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center justify-center h-10 px-4 rounded-full bg-card-bg border border-border text-sm font-bold text-text-primary shadow-sm transition-all hover:border-accent hover:shadow-md"
          >
            Admin
          </Link>
          <ThemeBuilder />
        </div>
      </div>
    </header>
  );
}
