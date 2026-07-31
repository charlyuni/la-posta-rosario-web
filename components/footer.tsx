import type { SiteConfig } from "@/lib/types";
import NewsletterForm from "./newsletter-form";
import SiteName from "./site-name";

export default function Footer({ config }: { config: SiteConfig }) {
  const redes = config.redes_json ?? {};

  return (
    <footer className="mt-10 border-t border-tinta/15 sm:mt-16">
      <div className="h-1 bg-urgente" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-3 py-8 sm:flex-row sm:justify-between sm:gap-8 sm:px-4 sm:py-10">
        <div>
          <SiteName
            nombre={config.nombre_portal}
            className="font-display text-xl font-extrabold uppercase tracking-tight"
          />
          <p className="mt-1 max-w-xs text-sm text-tinta/70">{config.tagline}</p>
          <ul className="mt-4 flex flex-col gap-1 text-sm">
            {config.email_contacto && (
              <li>
                <a href={`mailto:${config.email_contacto}`}>{config.email_contacto}</a>
              </li>
            )}
            {config.telefono_whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${config.telefono_whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp: {config.telefono_whatsapp}
                </a>
              </li>
            )}
            {config.direccion && <li className="text-tinta/70">{config.direccion}</li>}
          </ul>
          <ul className="mt-3 flex gap-3 text-sm font-semibold">
            {redes.twitter && (
              <li>
                <a href={`https://x.com/${redes.twitter.replace("@", "")}`} target="_blank" rel="noreferrer">
                  X / Twitter
                </a>
              </li>
            )}
            {redes.instagram && (
              <li>
                <a
                  href={`https://instagram.com/${redes.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>

        <NewsletterForm />
      </div>
    </footer>
  );
}
