"use client";

import { useFormState, useFormStatus } from "react-dom";
import { subscribeWhatsApp } from "@/app/actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="focus-ring shrink-0 rounded bg-[#1F8A4C] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
    >
      {pending ? "Enviando…" : "Quiero recibirlas"}
    </button>
  );
}

export default function WhatsAppSignup({ variante = "footer" }: { variante?: "footer" | "nota" }) {
  const [state, formAction] = useFormState(subscribeWhatsApp, undefined);
  const id = `wa-${variante}`;

  if (state?.ok) {
    return (
      <p role="status" className="rounded border border-[#1F8A4C]/30 bg-[#1F8A4C]/10 p-3 text-sm font-medium text-tinta">
        ¡Listo! Te vamos a mandar las noticias más importantes por WhatsApp. Para dejar de recibirlas, respondé BAJA.
      </p>
    );
  }

  return (
    <form
      action={formAction}
      className={variante === "nota" ? "flex flex-col gap-2 rounded border border-tinta/15 bg-white/60 p-4" : "flex max-w-xs flex-col gap-2"}
    >
      <p className="font-mono text-xs uppercase tracking-wide text-acento2">Las noticias de Rosario en tu WhatsApp</p>
      {variante === "nota" && <p className="text-sm text-tinta/80">Lo más importante del día, sin spam. Te das de baja cuando quieras.</p>}
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${id}-tel`} className="sr-only">
          Tu celular
        </label>
        <input
          id={`${id}-tel`}
          name="telefono"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required
          placeholder="341 1234567"
          className="focus-ring w-full rounded border border-tinta/25 bg-white px-3 py-2 text-sm"
        />
        {variante === "nota" && (
          <>
            <label htmlFor={`${id}-nombre`} className="sr-only">
              Tu nombre
            </label>
            <input
              id={`${id}-nombre`}
              name="nombre"
              autoComplete="given-name"
              placeholder="Tu nombre (opcional)"
              className="focus-ring w-full rounded border border-tinta/25 bg-white px-3 py-2 text-sm"
            />
          </>
        )}
        <SubmitButton />
      </div>
      <label className="flex items-start gap-2 text-xs text-tinta/70">
        <input type="checkbox" name="acepto" required className="mt-0.5" />
        <span>
          Acepto recibir noticias por WhatsApp y la <a href="/privacidad">política de privacidad</a>. Me doy de baja escribiendo BAJA.
        </span>
      </label>
      {state?.error ? (
        <p role="alert" className="text-sm text-urgente">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
