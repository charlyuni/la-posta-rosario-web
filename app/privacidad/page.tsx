import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/queries";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = { title: "Política de privacidad" };

export default async function PrivacidadPage() {
  const c = await getSiteConfig();
  const responsable = c.razon_social ?? c.nombre_portal;
  return (
    <LegalPage titulo="Política de privacidad">
      <p>
        Esta política explica qué datos personales recolecta {c.nombre_portal} y para qué los usa, de acuerdo con la Ley 25.326 de
        Protección de los Datos Personales.
      </p>
      <h2>Responsable</h2>
      <p>
        {responsable}
        {c.email_contacto ? `, con contacto en ${c.email_contacto}` : ""}.
      </p>
      <h2>Qué datos recolectamos</h2>
      <ul>
        <li>Tu número de celular y, si lo das, tu nombre, cuando te suscribís a las noticias por WhatsApp.</li>
        <li>Tu email, cuando te suscribís al newsletter.</li>
        <li>
          Datos de navegación anónimos (páginas visitadas, dispositivo) a través de herramientas de medición como Meta Pixel, para
          saber qué notas se leen y medir nuestras campañas.
        </li>
      </ul>
      <h2>Para qué los usamos</h2>
      <p>
        Solo para enviarte las noticias que pediste y medir el alcance del sitio. No vendemos ni cedemos tus datos. Los mensajes de
        WhatsApp se envían a través de la plataforma oficial de WhatsApp Business (Meta), que procesa tu número para entregarlos.
      </p>
      <h2>Cómo darte de baja</h2>
      <p>
        Respondé <strong>BAJA</strong> a cualquier mensaje de WhatsApp y dejás de recibirlos al instante. Para el newsletter, usá el
        link al pie de cada email o escribinos.
      </p>
      <h2>Tus derechos</h2>
      <p>
        Podés pedir acceso, rectificación o eliminación de tus datos escribiendo a{" "}
        {c.email_contacto ? <a href={`mailto:${c.email_contacto}`}>{c.email_contacto}</a> : "nuestro email de contacto"}. La Agencia de
        Acceso a la Información Pública, órgano de control de la Ley 25.326, atiende las denuncias por incumplimiento de las normas de
        protección de datos personales.
      </p>
    </LegalPage>
  );
}
