// WhatsApp primero: es el canal de mayor viralidad orgánica en Argentina.
export default function ShareButtons({ url, titulo }: { url: string; titulo: string }) {
  const texto = encodeURIComponent(`${titulo} — ${url}`);

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Compartir esta nota">
      <a
        className="focus-ring rounded bg-[#25D366] px-3 py-2 text-sm font-semibold text-white no-underline"
        href={`https://wa.me/?text=${texto}`}
        target="_blank"
        rel="noreferrer"
      >
        Compartir por WhatsApp
      </a>
      <a
        className="focus-ring rounded bg-tinta px-3 py-2 text-sm font-semibold text-papel no-underline"
        href={`https://twitter.com/intent/tweet?text=${texto}`}
        target="_blank"
        rel="noreferrer"
      >
        Compartir en X
      </a>
    </div>
  );
}
