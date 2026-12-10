import type { Metadata } from "next";
import "./globals.css";
import { getSiteConfig, getCategories } from "@/lib/queries";
import SkipLink from "@/components/skip-link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MetaPixel from "@/components/meta-pixel";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: { default: config.nombre_portal, template: `%s — ${config.nombre_portal}` },
    description: config.tagline,
    icons: config.favicon_url ? [{ url: config.favicon_url }] : undefined,
    openGraph: {
      siteName: config.nombre_portal,
      locale: "es_AR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: config.redes_json?.twitter,
    },
    // Verificación de dominio de Meta (se carga desde el panel → Conexión Meta)
    other: config.meta_verificacion_dominio ? { "facebook-domain-verification": config.meta_verificacion_dominio } : undefined,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [config, categories] = await Promise.all([getSiteConfig(), getCategories()]);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: config.nombre_portal,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    logo: config.logo_url ?? undefined,
    email: config.email_contacto ?? undefined,
    sameAs: [
      config.redes_json?.twitter && `https://x.com/${config.redes_json.twitter.replace("@", "")}`,
      config.redes_json?.instagram && `https://instagram.com/${config.redes_json.instagram.replace("@", "")}`,
      config.redes_json?.facebook,
    ].filter(Boolean),
  };

  return (
    <html lang="es-AR">
      <body className="min-h-screen font-sans antialiased">
        <style
          // Paleta 100% editable desde el panel de administración (site_config).
          dangerouslySetInnerHTML={{
            __html: `:root{--color-tinta:${config.color_tinta};--color-papel:${config.color_papel};--color-acento:${config.color_acento};--color-acento2:${config.color_acento2};--color-urgente:${config.color_urgente};}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SkipLink />
        <Header config={config} categories={categories} />
        <main id="contenido" className="mx-auto max-w-5xl px-3 py-5 sm:px-4 sm:py-8">
          {children}
        </main>
        <Footer config={config} />
        {config.meta_pixel_id && <MetaPixel pixelId={config.meta_pixel_id} />}
      </body>
    </html>
  );
}
