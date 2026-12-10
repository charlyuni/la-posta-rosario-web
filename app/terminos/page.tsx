import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/queries";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = { title: "Términos de uso" };

export default async function TerminosPage() {
  const c = await getSiteConfig();
  return (
    <LegalPage titulo="Términos de uso">
      <p>Al usar {c.nombre_portal} aceptás estos términos.</p>
      <h2>Contenido</h2>
      <p>
        Las notas, fotos y videos publicados son propiedad de {c.razon_social ?? c.nombre_portal} o de sus autores. Podés compartir los
        links libremente; para reproducir el contenido completo, pedinos autorización y citá la fuente con un link a la nota original.
      </p>
      <h2>Publicidad</h2>
      <p>
        Algunas notas se promocionan en redes sociales. Los anuncios sobre temas sociales, electorales o políticos llevan el descargo
        “Pagado por” y quedan registrados en la Biblioteca de anuncios de Meta.
      </p>
      <h2>Correcciones</h2>
      <p>
        Si encontrás un error en una nota, escribinos{c.email_contacto ? ` a ${c.email_contacto}` : ""} y lo revisamos.
      </p>
    </LegalPage>
  );
}
