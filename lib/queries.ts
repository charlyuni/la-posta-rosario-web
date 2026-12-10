import { createClient } from "./supabase";
import type { Article, Category, SiteConfig } from "./types";

const ARTICLE_FIELDS =
  "id, titulo, slug, bajada, cuerpo_html, imagen_portada, alt_imagen, categoria_id, barrio, autor, fuente_original_url, fuente_nombre, generado_por_ia, meta_title, meta_description, publicado_en, actualizado_en, categories ( nombre, slug, color )";

export async function getSiteConfig(): Promise<SiteConfig> {
  const supabase = createClient();
  const { data, error } = await supabase.from("site_config").select("*").eq("id", 1).single();
  if (error) console.error("getSiteConfig:", error.code, error.message);

  return (
    data ?? {
      nombre_portal: "La Posta Rosario",
      tagline: "Las noticias de Rosario, sin vueltas",
      logo_url: null,
      favicon_url: null,
      color_tinta: "#15181A",
      color_papel: "#EEF1EC",
      color_acento: "#C9821E",
      color_acento2: "#1F6F68",
      color_urgente: "#B8371F",
      email_contacto: null,
      telefono_whatsapp: null,
      direccion: null,
      redes_json: {},
      dominio: null,
      analytics_id: null,
    }
  );
}

export async function getCategories(): Promise<Category[]> {
  const supabase = createClient();
  const { data, error } = await supabase.from("categories").select("*").order("orden");
  if (error) console.error("getCategories:", error.code, error.message);
  return data ?? [];
}

export async function getLatestArticles(limit = 20): Promise<Article[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_FIELDS)
    .eq("estado", "publicado")
    .order("publicado_en", { ascending: false })
    .limit(limit);
  if (error) console.error("getLatestArticles:", error.code, error.message);
  return (data as unknown as Article[]) ?? [];
}

export async function getArticlesByCategory(categoriaSlug: string, limit = 20): Promise<Article[]> {
  const supabase = createClient();
  const { data: categoria, error: categoriaError } = await supabase
    .from("categories")
    .select("id")
    .eq("slug", categoriaSlug)
    .maybeSingle();
  if (categoriaError) console.error("getArticlesByCategory (categoria):", categoriaError.code, categoriaError.message);
  if (!categoria) return [];

  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_FIELDS)
    .eq("estado", "publicado")
    .eq("categoria_id", categoria.id)
    .order("publicado_en", { ascending: false })
    .limit(limit);
  if (error) console.error("getArticlesByCategory:", error.code, error.message);
  return (data as unknown as Article[]) ?? [];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_FIELDS)
    .eq("estado", "publicado")
    .eq("slug", slug)
    .maybeSingle();
  if (error) console.error("getArticleBySlug:", error.code, error.message);
  if (!data) return null;
  const article = data as unknown as Article;
  // Crédito de la imagen y placa para redes (columnas de la migración 0005; si
  // todavía no se corrió, la nota se muestra igual sin ellas).
  const { data: extra } = await supabase
    .from("articles")
    .select("credito_imagen, imagen_redes")
    .eq("id", article.id)
    .maybeSingle();
  // Si la nota cita o no al medio de origen (migración 0006)
  const { data: fuente } = await supabase.from("articles").select("mostrar_fuente").eq("id", article.id).maybeSingle();
  return {
    ...article,
    credito_imagen: extra?.credito_imagen ?? null,
    imagen_redes: extra?.imagen_redes ?? null,
    mostrar_fuente: fuente?.mostrar_fuente ?? true,
  };
}

export async function getRelatedArticles(article: Article, limit = 4): Promise<Article[]> {
  if (!article.categoria_id) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("articles")
    .select(ARTICLE_FIELDS)
    .eq("estado", "publicado")
    .eq("categoria_id", article.categoria_id)
    .neq("id", article.id)
    .order("publicado_en", { ascending: false })
    .limit(limit);
  if (error) console.error("getRelatedArticles:", error.code, error.message);
  return (data as unknown as Article[]) ?? [];
}
