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
