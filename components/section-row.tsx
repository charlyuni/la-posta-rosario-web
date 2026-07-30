import Link from "next/link";
import type { Article, Category } from "@/lib/types";
import ArticleCard from "./article-card";

export default function SectionRow({ categoria, articulos }: { categoria: Category; articulos: Article[] }) {
  return (
    <section aria-labelledby={`seccion-${categoria.slug}`}>
      <div className="mb-4 flex items-baseline justify-between border-b-2 pb-2" style={{ borderColor: categoria.color ?? "#1F6F68" }}>
        <h2 id={`seccion-${categoria.slug}`} className="font-display text-xl font-extrabold uppercase tracking-tight">
          {categoria.nombre}
        </h2>
        <Link href={`/${categoria.slug}`} className="focus-ring text-sm font-bold no-underline hover:underline">
          Ver más →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {articulos.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  );
}
