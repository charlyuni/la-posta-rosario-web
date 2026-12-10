import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/queries";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = { title: "Quiénes somos" };

export default async function QuienesSomosPage() {
  const c = await getSiteConfig();
  const datos = [
    c.razon_social && ["Titular", c.razon_social],
    c.cuit && ["CUIT", c.cuit],
    c.director_responsable && ["Dirección periodística", c.director_responsable],
    c.registro_dnda && ["Registro DNDA", c.registro_dnda],
    c.direccion && ["Domicilio", c.direccion],
    c.email_contacto && ["Email", c.email_contacto],
    c.telefono_whatsapp && ["WhatsApp", c.telefono_whatsapp],
  ].filter(Boolean) as [string, string][];

  return (
    <LegalPage titulo="Quiénes somos">
      <p>
        <strong>{c.nombre_portal}</strong> es un medio digital de noticias de Rosario y la región. {c.tagline}.
      </p>
      <p>
        Publicamos información de interés público con criterio periodístico. Cuando una nota se elabora a partir de otra fuente, lo
        indicamos al pie con un link al original. Las correcciones se señalan en la misma nota.
      </p>
      {datos.length > 0 && (
        <>
          <h2>Datos del medio</h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            {datos.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-semibold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <h2>Contacto</h2>
      <p>
        Para enviar información, pedir una corrección o consultas comerciales
        {c.email_contacto ? (
          <>
            , escribinos a <a href={`mailto:${c.email_contacto}`}>{c.email_contacto}</a>
          </>
        ) : null}
        .
      </p>
    </LegalPage>
  );
}
