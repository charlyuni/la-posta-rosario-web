import Link from "next/link";
import Image from "next/image";
import type { Category, SiteConfig } from "@/lib/types";

export default function Header({ config, categories }: { config: SiteConfig; categories: Category[] }) {
  return (
    <header className="border-b-2 border-tinta">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="focus-ring flex items-center gap-3 no-underline">
          {config.logo_url ? (
            <Image src={config.logo_url} alt={config.nombre_portal} width={40} height={40} className="rounded" />
          ) : null}
          <span>
            <span className="block font-serif text-2xl font-bold leading-none">{config.nombre_portal}</span>
            <span className="block font-mono text-xs uppercase tracking-widest text-acento2">{config.tagline}</span>
          </span>
        </Link>

        <nav aria-label="Secciones" className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
          {categories.map((c) => (
            <Link key={c.id} href={`/${c.slug}`} className="focus-ring no-underline hover:underline">
              {c.nombre}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
