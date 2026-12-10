export interface SiteConfig {
  nombre_portal: string;
  tagline: string;
  logo_url: string | null;
  favicon_url: string | null;
  color_tinta: string;
  color_papel: string;
  color_acento: string;
  color_acento2: string;
  color_urgente: string;
  email_contacto: string | null;
  telefono_whatsapp: string | null;
  direccion: string | null;
  redes_json: { twitter?: string; instagram?: string; facebook?: string };
  dominio: string | null;
  analytics_id: string | null;
  meta_verificacion_dominio?: string | null;
  meta_pixel_id?: string | null;
  whatsapp_alta_activa?: boolean;
  razon_social?: string | null;
  cuit?: string | null;
  director_responsable?: string | null;
  registro_dnda?: string | null;
}

export interface Category {
  id: string;
  nombre: string;
  slug: string;
  descripcion: string | null;
  color: string | null;
  orden: number;
}

export interface Article {
  id: string;
  titulo: string;
  slug: string;
  bajada: string | null;
  cuerpo_html: string;
  imagen_portada: string | null;
  alt_imagen: string | null;
  credito_imagen?: string | null;
  imagen_redes?: string | null;
  categoria_id: string | null;
  barrio: string | null;
  autor: string;
  fuente_original_url: string | null;
  fuente_nombre: string | null;
  mostrar_fuente?: boolean | null;
  generado_por_ia: boolean;
  meta_title: string | null;
  meta_description: string | null;
  publicado_en: string;
  actualizado_en: string;
  categories?: Pick<Category, "nombre" | "slug" | "color"> | null;
}
