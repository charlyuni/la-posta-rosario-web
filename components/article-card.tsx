import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/types";

export default function ArticleCard({ article, destacada = false }: { article: Article; destacada?: boolean }) {
  const href = `/${article.categories?.slug ?? "nota"}/${article.slug}`;

  return (
    <article className="flex flex-col gap-2">
      <Link href={href} className="focus-ring block no-underline">
        {article.imagen_portada && (
          <Image
            src={article.imagen_portada}
            alt={article.alt_imagen ?? ""}
            width={destacada ? 800 : 400}
            height={destacada ? 450 : 225}
            className="mb-2 aspect-video w-full rounded object-cover"
            priority={destacada}
          />
        )}
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-acento2">
          {article.categories?.nombre}
          {article.barrio && <span className="text-tinta/50">· {article.barrio}</span>}
        </p>
        <h2 className={`balance font-serif font-bold ${destacada ? "text-3xl" : "text-lg"}`}>{article.titulo}</h2>
        {article.bajada && destacada && <p className="mt-1 max-w-prose text-tinta/80">{article.bajada}</p>}
      </Link>
    </article>
  );
}
