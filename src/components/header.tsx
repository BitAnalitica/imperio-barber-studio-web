"use client";

import { useEffect, useId, useRef, useState } from "react";
import { WA } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#estudio", label: "El estudio" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
];

export function Crest({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <path d="M24 3 42 10v13c0 11-7.6 18.6-18 22C13.6 41.6 6 34 6 23V10L24 3Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M24 7.5 38 13v10c0 8.6-5.8 14.8-14 17.8C15.8 37.8 10 31.6 10 23V13l14-5.5Z" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
      <path d="M17 30V19l4.2 4L24 16l2.8 7 4.2-4v11H17Z" fill="currentColor" />
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-oro/40 bg-negro/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex min-h-11 items-center gap-3 text-crema">
          <Crest className="h-10 w-10 text-oro" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.25rem] font-semibold tracking-[0.18em]">IMPERIO</span>
            <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.34em] text-oro">Barber Studio</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center px-4 text-xs font-semibold uppercase tracking-[0.18em] text-crema/90 transition-colors hover:text-oro"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA.cita}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex min-h-11 items-center gap-2 border border-oro bg-oro px-5 text-xs font-bold uppercase tracking-[0.14em] text-negro transition-colors hover:bg-crema hover:border-crema"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Reservar cita
          </a>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center border border-oro/60 text-crema md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-oro/30 bg-negro md:hidden">
        <nav aria-label="Menú móvil" className="mx-auto flex max-w-6xl flex-col px-5 pb-6 pt-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center border-b border-oro/20 font-display text-xl tracking-[0.12em] text-crema"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA.cita}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 bg-oro px-6 text-sm font-bold uppercase tracking-[0.14em] text-negro"
          >
            <WhatsAppIcon />
            Reservar cita por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
