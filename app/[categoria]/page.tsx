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
      <div className="mb-6 border-b-2 pb-3" style={{ borderColor: actual.color ?? "#1F6F68" }}>
        <h1 className="font-display text-3xl font-black uppercase tracking-tight">{actual.nombre}</h1>
        {actual.descripcion && <p className="mt-1 max-w-prose text-tinta/70">{actual.descripcion}</p>}
      </div>

      {articles.length === 0 ? (
        <p className="text-tinta/70">Todavía no hay notas en esta sección.</p>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
