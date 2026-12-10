import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Portal público de solo lectura: usa la clave anónima, protegida por las
// políticas RLS del proyecto (solo puede leer site_config, categories y
// articles con estado = 'publicado').
export function createClient() {
  return createSupabaseClient(
    // Primero los nombres que crea la integración Supabase↔Vercel.
    (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL)!,
    (process.env.SUPABASE_PUBLISHABLE_KEY ??
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!,
    { auth: { persistSession: false } }
  );
}
