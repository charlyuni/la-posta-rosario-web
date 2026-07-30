import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/types";

function formatoCorto(fecha: string): string {
  return new Date(fecha).toLocaleString("es-AR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ArticleCard({ article, destacada = false }: { article: Article; destacada?: boolean }) {
  const href = `/${article.categories?.slug ?? "nota"}/${article.slug}`;
  const tagColor = article.categories?.color ?? "#1F6F68";

  return (
    <article className="group flex flex-col gap-1.5">
      <Link href={href} className="focus-ring block no-underline">
        {article.imagen_portada && (
          <Image
            src={article.imagen_portada}
            alt={article.alt_imagen ?? ""}
            width={destacada ? 900 : 380}
            height={destacada ? 500 : 214}
            className="mb-2.5 aspect-video w-full object-cover transition-opacity group-hover:opacity-90"
            priority={destacada}
          />
        )}
        <span className="tag" style={{ backgroundColor: tagColor }}>
          {article.categories?.nombre}
        </span>
        <h2
          className={`balance mt-1.5 font-display font-black leading-[1.08] tracking-tight text-tinta group-hover:underline ${
            destacada ? "text-2xl sm:text-3xl lg:text-[2.6rem]" : "clamp-3 text-base"
          }`}
        >
          {article.titulo}
        </h2>
        {article.bajada && destacada && (
          <p className="clamp-2 mt-2 max-w-prose text-base text-tinta/75 sm:text-lg">{article.bajada}</p>
        )}
        <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-wide text-tinta/50">
          Por {article.autor}
          {" · "}
          {formatoCorto(article.publicado_en)}
          {article.barrio && ` · ${article.barrio}`}
        </p>
      </Link>
    </article>
  );
}
