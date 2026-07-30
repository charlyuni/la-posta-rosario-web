import Link from "next/link";
import Image from "next/image";
import type { Category, SiteConfig } from "@/lib/types";

export default function Header({ config, categories }: { config: SiteConfig; categories: Category[] }) {
  const redes = config.redes_json ?? {};

  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-tinta/15 bg-papel">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
          <Link href="/" className="focus-ring flex min-w-0 items-center gap-2 no-underline sm:gap-2.5">
            {config.logo_url ? (
              <Image
                src={config.logo_url}
                alt={config.nombre_portal}
                width={32}
                height={32}
                className="shrink-0 rounded-sm sm:size-[38px]"
              />
            ) : null}
            <span className="truncate font-display text-base font-black uppercase leading-none tracking-tight text-tinta sm:text-2xl">
              {config.nombre_portal}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <span className="hidden font-mono text-xs text-tinta/50 md:block">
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
        <div className="mx-auto flex max-w-6xl items-center gap-x-4 overflow-x-auto px-3 py-2 sm:gap-x-6 sm:px-4 sm:py-2.5">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/${c.slug}`}
              className="focus-ring shrink-0 whitespace-nowrap text-xs font-extrabold uppercase tracking-wide text-white no-underline hover:underline hover:underline-offset-4 sm:text-sm"
            >
              {c.nombre}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
