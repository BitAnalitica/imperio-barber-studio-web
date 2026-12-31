import type { Metadata } from "next";
import Link from "next/link";
import { CREDITS } from "@/lib/credits";
import { Crest } from "@/components/header";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description: "Créditos y fuentes de las fotografías de stock usadas en el sitio de demostración de IMPERIO Barber Studio.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

export default function CreditosPage() {
  return (
    <>
      <header className="border-b border-oro/30 bg-negro text-crema">
        <div className="mx-auto flex h-[4.5rem] max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex min-h-11 items-center gap-3">
            <Crest className="h-10 w-10 text-oro" />
            <span className="font-display text-xl font-semibold tracking-[0.18em]">IMPERIO</span>
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center border border-oro/50 px-4 text-xs font-semibold uppercase tracking-[0.14em] hover:border-oro hover:text-oro">
            Volver al inicio
          </Link>
        </div>
      </header>
      <main id="contenido" className="flex-1 bg-crema">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 md:py-20">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.34em] text-cuero">Créditos</p>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Créditos de fotos</h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Todas las fotografías provienen de Pexels y se usan bajo la{" "}
            <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cuero underline underline-offset-4">
              Licencia de Pexels
            </a>
            . Son referenciales y no muestran necesariamente el local ni al equipo de IMPERIO Barber Studio.
          </p>
          <ul className="mt-10 divide-y divide-cuero/15 border border-cuero/15 bg-blanco">
            {CREDITS.map((c) => (
              <li key={c.url} className="flex flex-col gap-1 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <p className="font-display text-xl font-semibold">{c.title}</p>
                  <p className="text-sm text-muted">
                    Foto de <span className="font-semibold text-negro">{c.photographer}</span> en Pexels · {c.usage}
                  </p>
                </div>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-bold text-cuero underline underline-offset-4"
                >
                  Ver en Pexels<span className="sr-only">: {c.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <footer className="bg-negro text-crema">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 px-5 py-6 text-sm text-crema/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            Diseñado por{" "}
            <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-crema underline decoration-oro/60 underline-offset-4">
              Bitanalitica.com
            </a>
          </p>
          <p>Sitio de demostración</p>
        </div>
      </footer>
    </>
  );
}
