import { getLatestArticles } from "@/lib/queries";
import ArticleCard from "@/components/article-card";

export const revalidate = 60;

export default async function HomePage() {
  const articles = await getLatestArticles(13);
  const [destacada, ...resto] = articles;

  if (!destacada) {
    return <p className="text-tinta/70">Todavía no hay notas publicadas.</p>;
  }

  return (
    <div className="flex flex-col gap-10">
      <ArticleCard article={destacada} destacada />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {resto.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </div>
  );
}
