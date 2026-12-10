import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { getArticleBySlug, getRelatedArticles, getSiteConfig } from "@/lib/queries";
import ArticleCard from "@/components/article-card";
import ShareButtons from "@/components/share-buttons";
import WhatsAppSignup from "@/components/whatsapp-signup";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};

  const titulo = article.meta_title || article.titulo;
  // Para compartir se prefiere la placa con el titular
  const imagenSocial = article.imagen_redes || article.imagen_portada;
  const descripcion = article.meta_description || article.bajada || undefined;

  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: `/${article.categories?.slug ?? "nota"}/${article.slug}` },
    openGraph: {
      type: "article",
      title: titulo,
      description: descripcion,
      images: imagenSocial ? [{ url: imagenSocial }] : undefined,
      publishedTime: article.publicado_en,
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: imagenSocial ? [imagenSocial] : undefined,
    },
  };
}

export default async function ArticuloPage({
  params,
}: {
  params: Promise<{ categoria: string; slug: string }>;
}) {
  const { slug } = await params;
  const [article, config] = await Promise.all([getArticleBySlug(slug), getSiteConfig()]);
  if (!article) notFound();

  const relacionadas = await getRelatedArticles(article);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const url = `${siteUrl}/${article.categories?.slug ?? "nota"}/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.titulo,
    description: article.bajada ?? undefined,
    image: article.imagen_portada ? [article.imagen_portada] : undefined,
    datePublished: article.publicado_en,
    dateModified: article.actualizado_en,
    author: { "@type": "Organization", name: article.autor },
    publisher: {
      "@type": "Organization",
      name: config.nombre_portal,
      logo: config.logo_url ? { "@type": "ImageObject", url: config.logo_url } : undefined,
    },
    mainEntityOfPage: url,
  };

  return (
    <article className="flex flex-col gap-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="flex flex-col gap-3">
        <p className="flex items-center gap-2">
          <span className="tag" style={{ backgroundColor: article.categories?.color ?? "#1F6F68" }}>
            {article.categories?.nombre}
          </span>
          {article.barrio && <span className="font-mono text-xs text-tinta/50">{article.barrio}</span>}
        </p>
        <h1 className="balance font-display text-2xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
          {article.titulo}
        </h1>
        {article.bajada && <p className="max-w-prose text-base text-tinta/80 sm:text-lg">{article.bajada}</p>}
        <p className="font-mono text-xs text-tinta/50">
          Por {article.autor} · {new Date(article.publicado_en).toLocaleDateString("es-AR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
        <ShareButtons url={url} titulo={article.titulo} />
      </header>

      {article.imagen_portada && (
        <Image
          src={article.imagen_portada}
          alt={article.alt_imagen ?? ""}
          width={1000}
          height={563}
          priority
          className="aspect-video w-full rounded object-cover"
        />
      )}
      {article.imagen_portada && article.credito_imagen && (
        <p className="-mt-4 text-xs text-tinta/60">{article.credito_imagen}</p>
      )}

      <div
        className="prose-article max-w-prose [&_p]:my-4 [&_p]:leading-relaxed"
        dangerouslySetInnerHTML={{ __html: article.cuerpo_html }}
      />

      {article.fuente_nombre && article.mostrar_fuente !== false && (
        <p className="rounded border border-acento2/30 bg-acento2/5 p-3 text-sm">
          Esta nota fue elaborada a partir de información de <strong>{article.fuente_nombre}</strong>.
          {article.fuente_original_url && (
            <>
              {" "}
              <a href={article.fuente_original_url} target="_blank" rel="noreferrer">
                Ver fuente original
              </a>
              .
            </>
          )}
        </p>
      )}

      {config.whatsapp_alta_activa !== false && (
        <div className="max-w-prose">
          <WhatsAppSignup variante="nota" />
        </div>
      )}

      {relacionadas.length > 0 && (
        <section aria-labelledby="relacionadas-heading" className="mt-8">
          <h2 id="relacionadas-heading" className="mb-4 font-display text-lg font-black uppercase tracking-tight sm:text-xl">
            Te puede interesar
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6">
            {relacionadas.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
