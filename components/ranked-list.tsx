import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/types";

export default function RankedList({ titulo, articulos }: { titulo: string; articulos: Article[] }) {
  return (
    <div>
      <div className="mb-3 border-t-4 border-acento pt-2">
        <h2 className="font-display text-lg font-black uppercase tracking-tight text-tinta">{titulo}</h2>
      </div>
      <ol className="flex flex-col divide-y divide-tinta/10">
        {articulos.map((a, i) => {
          const href = `/${a.categories?.slug ?? "nota"}/${a.slug}`;
          return (
            <li key={a.id} className="flex items-start gap-2 py-2.5 first:pt-0 sm:gap-3 sm:py-3">
              <span className="font-display text-xl font-black leading-none text-acento sm:text-2xl">{i + 1}</span>
              <Link href={href} className="focus-ring group flex flex-1 items-start gap-2.5 no-underline sm:gap-3">
                {a.imagen_portada && (
                  <Image
                    src={a.imagen_portada}
                    alt={a.alt_imagen ?? ""}
                    width={72}
                    height={72}
                    className="aspect-square w-16 shrink-0 object-cover"
                  />
                )}
                <span>
                  <span
                    className="tag mb-1 inline-flex"
                    style={{ backgroundColor: a.categories?.color ?? "#1F6F68" }}
                  >
                    {a.categories?.nombre}
                  </span>
                  <span className="clamp-2 block font-display text-sm font-extrabold leading-tight text-tinta group-hover:underline">
                    {a.titulo}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
