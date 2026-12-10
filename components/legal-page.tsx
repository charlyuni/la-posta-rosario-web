export default function LegalPage({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto flex max-w-prose flex-col gap-4 [&_h2]:mt-4 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-black [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5">
      <h1 className="font-display text-3xl font-black uppercase tracking-tight">{titulo}</h1>
      {children}
    </article>
  );
}
