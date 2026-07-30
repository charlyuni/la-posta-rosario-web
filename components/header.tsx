import Link from "next/link";
import Image from "next/image";
import type { Category, SiteConfig } from "@/lib/types";
import type { CSSProperties } from "react";

export default function Header({ config, categories }: { config: SiteConfig; categories: Category[] }) {
  return (
    <header className="sticky top-0 z-40 bg-papel/95 backdrop-blur">
      <div className="h-1 bg-urgente" />
      <div className="border-b border-tinta/15">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link href="/" className="focus-ring flex items-center gap-2.5 no-underline">
            {config.logo_url ? (
              <Image src={config.logo_url} alt={config.nombre_portal} width={36} height={36} className="rounded-sm" />
            ) : null}
            <span>
              <span className="block font-display text-xl font-extrabold uppercase leading-none tracking-tight">
                {config.nombre_portal}
              </span>
              <span className="hidden font-mono text-[0.65rem] uppercase tracking-widest text-tinta/50 sm:block">
                {config.tagline}
              </span>
            </span>
          </Link>
        </div>
      </div>
      <nav aria-label="Secciones" className="border-b border-tinta/15">
        <div className="mx-auto flex max-w-6xl gap-x-5 overflow-x-auto px-4 py-2 text-sm font-bold">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/${c.slug}`}
              style={{ "--c": c.color ?? "#1F6F68" } as CSSProperties}
              className="focus-ring whitespace-nowrap border-b-2 border-transparent pb-1.5 no-underline transition-colors hover:border-[var(--c)] hover:text-[var(--c)]"
            >
              {c.nombre}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
