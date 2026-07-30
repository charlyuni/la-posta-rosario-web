import { getLatestArticles, getCategories, getArticlesByCategory } from "@/lib/queries";
import ArticleCard from "@/components/article-card";
import SectionRow from "@/components/section-row";
import BreakingBanner from "@/components/breaking-banner";

export const revalidate = 60;

const TRES_HORAS_MS = 3 * 60 * 60 * 1000;

export default async function HomePage() {
  const [articles, categories] = await Promise.all([getLatestArticles(13), getCategories()]);
  const [destacada, ...resto] = articles;

  if (!destacada) {
    return <p className="text-tinta/70">Todavía no hay notas publicadas.</p>;
  }

  const esUltimoMomento = Date.now() - new Date(destacada.publicado_en).getTime() < TRES_HORAS_MS;
  const sidebar = resto.slice(0, 4);
  const grilla = resto.slice(4);

  const secciones = await Promise.all(
    categories.map(async (categoria) => ({
      categoria,
      articulos: await getArticlesByCategory(categoria.slug, 4),
    }))
  );

  return (
    <div className="flex flex-col gap-14">
      <div className="flex flex-col gap-6">
        {esUltimoMomento && <BreakingBanner article={destacada} />}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ArticleCard article={destacada} destacada />
          </div>

          {sidebar.length > 0 && (
            <div className="flex flex-col divide-y divide-tinta/10 border-t border-tinta/15 pt-4 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              {sidebar.map((a) => (
                <div key={a.id} className="py-3.5 first:pt-0">
                  <ArticleCard article={a} />
                </div>
              ))}
            </div>
          )}
        </div>

        {grilla.length > 0 && (
          <div className="grid grid-cols-1 gap-8 border-t border-tinta/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {grilla.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        )}
      </div>

      {secciones
        .filter((s) => s.articulos.length > 0)
        .map(({ categoria, articulos }) => (
          <SectionRow key={categoria.id} categoria={categoria} articulos={articulos} />
        ))}
    </div>
  );
}
