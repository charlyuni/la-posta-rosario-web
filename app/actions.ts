"use server";

import { createClient } from "@/lib/supabase";

export async function subscribeNewsletter(
  _prevState: { ok?: boolean; error?: string } | undefined,
  formData: FormData
) {
  const email = String(formData.get("email") ?? "").trim();
  if (!email || !email.includes("@")) {
    return { error: "Ingresá un email válido." };
  }

  const supabase = createClient();
  const { error } = await supabase.from("subscribers").insert({ email });

  if (error) {
    if (error.code === "23505") return { ok: true }; // ya estaba suscripto
    return { error: "No se pudo guardar tu suscripción, probá de nuevo." };
  }

  return { ok: true };
}

const CONSENTIMIENTO_WHATSAPP =
  "Acepto recibir noticias de La Posta Rosario por WhatsApp. Puedo darme de baja cuando quiera escribiendo BAJA.";

export async function subscribeWhatsApp(
  _prevState: { ok?: boolean; error?: string } | undefined,
  formData: FormData
) {
  const telefono = String(formData.get("telefono") ?? "").trim();
  const nombre = String(formData.get("nombre") ?? "").trim();
  if (formData.get("acepto") !== "on") return { error: "Tenés que aceptar recibir mensajes para suscribirte." };

  const tel = normalizarTelefonoAR(telefono);
  if (!tel) return { error: "Revisá el número: código de área sin 0 y número sin 15. Ej: 341 1234567." };

  const supabase = createClient();
  const { error } = await supabase.rpc("suscribir_whatsapp", {
    p_telefono: tel,
    p_nombre: nombre,
    p_consentimiento: CONSENTIMIENTO_WHATSAPP,
    p_categorias: [],
  });
  if (error) {
    if (error.message.includes("alta_desactivada")) return { error: "Las altas están pausadas por el momento." };
    return { error: "No pudimos guardar tu número, probá de nuevo en un rato." };
  }
  return { ok: true };
}

/** Normaliza un celular argentino a 549 + área + número (formato de WhatsApp). */
function normalizarTelefonoAR(input: string): string | null {
  let d = input.replace(/[^0-9]/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("54")) {
    d = d.slice(2);
    if (d.startsWith("9")) d = d.slice(1);
  }
  if (d.startsWith("0")) d = d.slice(1);
  if (d.length === 12) {
    for (const len of [2, 3, 4]) {
      if (d.slice(len, len + 2) === "15") {
        d = d.slice(0, len) + d.slice(len + 2);
        break;
      }
    }
  }
  return d.length === 10 ? `549${d}` : null;
}
