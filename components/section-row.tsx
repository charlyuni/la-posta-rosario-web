import Link from "next/link";
import type { Article, Category } from "@/lib/types";
import ArticleCard from "./article-card";

export default function SectionRow({ categoria, articulos }: { categoria: Category; articulos: Article[] }) {
  return (
    <section aria-labelledby={`seccion-${categoria.slug}`}>
      <div className="mb-4 flex items-baseline justify-between border-b-2 pb-2" style={{ borderColor: categoria.color ?? "#1F6F68" }}>
        <h2 id={`seccion-${categoria.slug}`} className="font-display text-lg font-black uppercase tracking-tight sm:text-xl">
          {categoria.nombre}
        </h2>
        <Link href={`/${categoria.slug}`} className="focus-ring shrink-0 text-xs font-bold no-underline hover:underline sm:text-sm">
          Ver más →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4">
        {articulos.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  );
}
