import Link from "next/link";
import Image from "next/image";
import type { Category, SiteConfig } from "@/lib/types";

export default function Header({ config, categories }: { config: SiteConfig; categories: Category[] }) {
  const redes = config.redes_json ?? {};

  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-tinta/15 bg-papel">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="focus-ring flex items-center gap-2.5 no-underline">
            {config.logo_url ? (
              <Image src={config.logo_url} alt={config.nombre_portal} width={38} height={38} className="rounded-sm" />
            ) : null}
            <span className="font-display text-2xl font-black uppercase leading-none tracking-tight text-tinta">
              {config.nombre_portal}
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-tinta/50 sm:block">
              {new Date().toLocaleDateString("es-AR", { weekday: "short", day: "2-digit", month: "2-digit" })}
            </span>
            {redes.twitter && (
              <a
                href={`https://x.com/${redes.twitter.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label="X / Twitter"
                className="focus-ring text-tinta/60 hover:text-tinta"
              >
                𝕏
              </a>
            )}
            {redes.instagram && (
              <a
                href={`https://instagram.com/${redes.instagram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="focus-ring text-tinta/60 hover:text-tinta"
              >
                IG
              </a>
            )}
          </div>
        </div>
      </div>

      <nav aria-label="Secciones" className="bg-acento">
        <div className="mx-auto flex max-w-6xl items-center gap-x-6 overflow-x-auto px-4 py-2.5">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/${c.slug}`}
              className="focus-ring whitespace-nowrap text-sm font-extrabold uppercase tracking-wide text-white no-underline hover:underline hover:underline-offset-4"
            >
              {c.nombre}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
