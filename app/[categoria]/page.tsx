import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategories, getArticlesByCategory } from "@/lib/queries";
import ArticleCard from "@/components/article-card";

export const revalidate = 60;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const categories = await getCategories();
  const actual = categories.find((c) => c.slug === categoria);
  if (!actual) return {};
  return { title: actual.nombre, description: actual.descripcion ?? undefined };
}

export default async function CategoriaPage({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const categories = await getCategories();
  const actual = categories.find((c) => c.slug === categoria);
  if (!actual) notFound();

  const articles = await getArticlesByCategory(categoria, 24);

  return (
    <div>
      <h1 className="mb-1 font-serif text-3xl font-bold">{actual.nombre}</h1>
      {actual.descripcion && <p className="mb-6 max-w-prose text-tinta/70">{actual.descripcion}</p>}

      {articles.length === 0 ? (
        <p className="text-tinta/70">Todavía no hay notas en esta sección.</p>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
