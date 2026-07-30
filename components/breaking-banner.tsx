import Link from "next/link";
import type { Article } from "@/lib/types";

export default function BreakingBanner({ article }: { article: Article }) {
  const href = `/${article.categories?.slug ?? "nota"}/${article.slug}`;

  return (
    <Link
      href={href}
      className="focus-ring flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-sm bg-urgente px-3 py-2 text-white no-underline sm:gap-x-3 sm:px-4 sm:py-2.5"
    >
      <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest sm:text-xs">Último momento</span>
      <span className="font-display text-sm font-bold sm:text-base">{article.titulo}</span>
    </Link>
  );
}
