import Link from "next/link";
import type { Article } from "@/lib/types";

export default function BreakingBanner({ article }: { article: Article }) {
  const href = `/${article.categories?.slug ?? "nota"}/${article.slug}`;

  return (
    <Link
      href={href}
      className="focus-ring flex flex-wrap items-center gap-x-3 gap-y-1 rounded-sm bg-urgente px-4 py-2.5 text-white no-underline"
    >
      <span className="font-mono text-xs font-extrabold uppercase tracking-widest">Último momento</span>
      <span className="font-display font-bold">{article.titulo}</span>
    </Link>
  );
}
