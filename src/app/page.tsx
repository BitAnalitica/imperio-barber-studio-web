import Image from "next/image";
import { Header, Crest } from "@/components/header";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Parallax, Reveal } from "@/components/motion";
import { ArrowIcon, ClockIcon, FacebookIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { BUSINESS, MAP_EMBED, SITE_URL, WA } from "@/lib/site";

const SERVICES = [
  {
    id: "cortes",
    n: "I",
    title: "Cortes",
    text: "Cortes de cabello a tu medida, del clásico al más actual. Cuéntanos cómo te gusta llevarlo y coordinamos tu cita por WhatsApp.",
    image: "/images/corte-tijeras.webp",
    alt: "Barbero cortando con tijera y peine el cabello de un cliente",
    wa: WA.corte,
    cta: "Consultar por cortes",
  },
  {
    id: "degradados",
    n: "II",
    title: "Degradados",
    text: "Degradados prolijos con transiciones limpias y contornos definidos. Escríbenos y te orientamos sobre el estilo que buscas.",
    image: "/images/degradado.webp",
    alt: "Detalle de un degradado realizado con peine y tijera en la nuca",
    wa: WA.degradado,
    cta: "Consultar por degradados",
  },
  {
    id: "barba",
    n: "III",
    title: "Barba",
    text: "Perfilado y arreglo de barba para mantenerla cuidada y con forma. Consulta disponibilidad directamente por WhatsApp.",
    image: "/images/barba.webp",
    alt: "Barbero perfilando la barba de un cliente con tijera",
    wa: WA.barba,
    cta: "Consultar por barba",
  },
  {
    id: "navaja",
    n: "IV",
    title: "Afeitado con navaja",
    text: "Afeitado clásico con navaja, un ritual de barbería para un acabado preciso. Pregúntanos por WhatsApp y te damos los detalles.",
    image: "/images/afeitado-navaja.webp",
    alt: "Barbero afeitando la barba de un cliente con navaja",
    wa: WA.navaja,
    cta: "Consultar por afeitado",
  },
  {
    id: "toalla",
    n: "V",
    title: "Toalla caliente",
    text: "El momento de la toalla caliente: una pausa para relajarte antes o después del afeitado. Escríbenos para saber más.",
    image: "/images/toalla-caliente.webp",
    alt: "Cliente recostado en el sillón de barbería con una toalla sobre el rostro",
    wa: WA.toalla,
    cta: "Consultar por toalla caliente",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: BUSINESS.name,
  url: SITE_URL,
  telephone: BUSINESS.phoneE164,
  image: `${SITE_URL}/images/barberia-clasica.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.district,
    addressRegion: "Lima",
    addressCountry: "PE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.lat,
    longitude: BUSINESS.lng,
  },
  hasMap: BUSINESS.mapsUrl,
  sameAs: [BUSINESS.facebookUrl],
};

function Ornament({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className="linea-oro h-px w-12" />
      <span className="h-2 w-2 rotate-45 border border-oro" />
      <span className="linea-oro h-px w-12" />
    </span>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="contenido" className="flex-1">
        {/* HERO */}
        <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-negro text-crema">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(212,165,55,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(212,165,55,0.6) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-cuero/40 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-28 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10 md:pb-24 md:pt-36 lg:gap-16">
            <div className="relative z-10">
              <p className="flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.34em] text-oro">
                <span className="h-px w-10 bg-oro" aria-hidden="true" />
                Barbería · Comas, Lima
              </p>
              <h1 id="hero-title" className="mt-6 font-display text-[2.9rem] font-semibold leading-[1.02] tracking-[0.02em] sm:text-6xl lg:text-[4.6rem]">
                Tu estilo,
                <br />
                <span className="text-oro">con porte</span>
                <br />
                imperial
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-crema/85 sm:text-lg">
                En <strong className="font-semibold text-crema">IMPERIO Barber Studio</strong> te esperamos en Comas para
                cortes, degradados, arreglo de barba, afeitado con navaja y toalla caliente. Escríbenos por WhatsApp y
                coordinamos tu cita.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={WA.cita}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2.5 whitespace-nowrap bg-oro px-7 text-sm font-bold uppercase tracking-[0.14em] text-negro shadow-[0_14px_40px_-14px_rgba(212,165,55,0.8)] transition-colors hover:bg-crema"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Reservar por WhatsApp
                </a>
                <a
                  href="#servicios"
                  className="inline-flex min-h-13 items-center justify-center gap-2 whitespace-nowrap border border-oro/60 px-7 text-sm font-semibold uppercase tracking-[0.14em] text-crema transition-colors hover:border-oro hover:text-oro"
                >
                  Ver servicios
                  <ArrowIcon />
                </a>
              </div>
              <div className="mt-10 grid gap-4 border-t border-oro/25 pt-6 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-oro" />
                  <p className="text-crema/85">
                    <span className="sr-only">Dirección: </span>
                    {BUSINESS.address}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-oro" />
                  <p className="text-crema/85">
                    Horario:{" "}
                    <a href={WA.horario} target="_blank" rel="noopener noreferrer" className="underline decoration-oro/70 underline-offset-4 hover:text-oro">
                      consúltanos por WhatsApp
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Framed hero imagery */}
            <div className="relative mx-auto w-full max-w-[21rem] md:max-w-none">
              <div aria-hidden="true" className="absolute -inset-3 translate-x-3 translate-y-3 border border-oro/50 md:-inset-4 md:translate-x-5 md:translate-y-5" />
              <div className="esquinas marco relative aspect-[3/4] overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
                <Image
                  src="/images/barberia-clasica.webp"
                  alt="Interior de una barbería clásica con sillones de cuero, madera y piso ajedrezado"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 767px) 84vw, (max-width: 1200px) 42vw, 480px"
                  className="object-cover object-[50%_42%]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-negro/55 via-transparent to-negro/10" />
              </div>
              <div className="absolute -bottom-7 -left-3 w-[40%] -rotate-3 border-[6px] border-crema bg-crema shadow-2xl sm:-left-8 md:-left-12 md:w-[44%]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/corte-tijeras.webp"
                    alt="Detalle de un corte de cabello con tijera"
                    fill
                    sizes="(max-width: 767px) 36vw, 210px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -right-2 top-6 flex items-center gap-2 border border-oro/60 bg-negro/85 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.24em] text-oro backdrop-blur-sm sm:-right-5">
                <Crest className="h-5 w-5" />
                Comas · Lima
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="h-2 cuero border-t border-oro/40" />
        </section>

        {/* SERVICES */}
        <section id="servicios" aria-labelledby="servicios-title" className="relative bg-crema py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.34em] text-cuero">Servicios</p>
              <h2 id="servicios-title" className="mt-3 font-display text-[2.3rem] font-semibold leading-[1.08] sm:text-5xl">
                El ritual de la <span className="text-cuero">barbería clásica</span>
              </h2>
              <Ornament className="mt-5" />
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Elige el servicio que te interesa y escríbenos. Te respondemos por WhatsApp para coordinar tu visita.
              </p>
            </Reveal>

            <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
              {SERVICES.map((s, i) => (
                <li key={s.id} className={`lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                  <Reveal delay={(i % 3) * 0.08} variant="mask" className="h-full">
                    <article className="group relative flex h-full flex-col border border-cuero/20 bg-blanco shadow-[0_24px_60px_-40px_rgba(17,17,17,0.6)]">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={s.image}
                          alt={s.alt}
                          fill
                          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 360px"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-negro/40 to-transparent" />
                      </div>
                      <div className="relative flex flex-1 flex-col px-5 pb-6 pt-8 sm:px-6">
                        <span className="absolute -top-6 left-5 grid h-12 w-12 place-items-center border border-oro bg-negro font-display text-lg text-oro sm:left-6">
                          {s.n}
                        </span>
                        <h3 className="font-display text-[1.55rem] font-semibold leading-tight tracking-[0.03em]">{s.title}</h3>
                        <span aria-hidden="true" className="mt-3 block h-px w-10 bg-oro" />
                        <p className="mt-3 flex-1 text-[0.96rem] leading-relaxed text-muted">{s.text}</p>
                        <a
                          href={s.wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex min-h-12 items-center justify-between gap-3 border border-cuero/40 max-sm:pr-16 bg-crema px-4 text-xs font-bold uppercase tracking-[0.1em] text-negro transition-colors hover:border-oro hover:bg-oro"
                        >
                          <span className="inline-flex items-center gap-2">
                            <WhatsAppIcon className="h-5 w-5 text-cuero" />
                            {s.cta}
                          </span>
                          <ArrowIcon />
                          <span className="sr-only"> por WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ESTUDIO */}
        <section id="estudio" aria-labelledby="estudio-title" className="relative overflow-hidden bg-negro py-20 text-crema md:py-28">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.34em] text-oro">El estudio</p>
              <h2 id="estudio-title" className="mt-3 font-display text-[2.3rem] font-semibold leading-[1.08] sm:text-5xl">
                Un espacio para <span className="text-oro">cuidar tu imagen</span>
              </h2>
              <Ornament className="mt-5 justify-start" />
              <p className="mt-5 max-w-md text-base leading-relaxed text-crema/80 sm:text-lg">
                Date un tiempo para tu corte, tu barba o un afeitado clásico. Estamos en Av. Micaela Bastidas 299, Comas,
                y atendemos tus consultas por WhatsApp.
              </p>
              <ul className="mt-7 grid gap-3 text-sm text-crema/85 sm:grid-cols-2">
                {["Cortes y degradados", "Arreglo de barba", "Afeitado con navaja", "Toalla caliente"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-oro" />
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={WA.general}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-13 items-center gap-2.5 bg-oro px-7 text-sm font-bold uppercase tracking-[0.14em] text-negro transition-colors hover:bg-crema"
              >
                <WhatsAppIcon />
                Escríbenos por WhatsApp
              </a>
            </Reveal>

            <div className="relative grid grid-cols-5 gap-3 sm:gap-5">
              <Reveal variant="mask" className="col-span-3">
                <div className="marco esquinas relative aspect-[3/4.4] overflow-hidden">
                  <Parallax className="absolute inset-[-8%]" distance={26}>
                    <Image
                      src="/images/barberia-clasica.webp"
                      alt="Sillones de barbero tapizados en cuero frente a espejos con marco de madera"
                      fill
                      sizes="(max-width: 1023px) 56vw, 300px"
                      className="object-cover object-[50%_45%]"
                    />
                  </Parallax>
                </div>
              </Reveal>
              <div className="col-span-2 flex flex-col gap-3 pt-10 sm:gap-5 sm:pt-16">
                <Reveal variant="mask" delay={0.1}>
                  <div className="marco relative aspect-square overflow-hidden">
                    <Image
                      src="/images/afeitado-navaja.webp"
                      alt="Afeitado clásico con navaja"
                      fill
                      sizes="(max-width: 1023px) 38vw, 200px"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal variant="mask" delay={0.2}>
                  <div className="marco relative aspect-[4/5] overflow-hidden">
                    <Image
                      src="/images/toalla-caliente.webp"
                      alt="Cliente disfrutando de una toalla sobre el rostro en la barbería"
                      fill
                      sizes="(max-width: 1023px) 38vw, 200px"
                      className="object-cover object-[60%_50%]"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* UBICACION */}
        <section id="ubicacion" aria-labelledby="ubicacion-title" className="bg-crema py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <Reveal className="flex flex-col justify-center">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.34em] text-cuero">Ubicación</p>
              <h2 id="ubicacion-title" className="mt-3 font-display text-[2.3rem] font-semibold leading-[1.08] sm:text-5xl">
                Visítanos en <span className="text-cuero">Comas</span>
              </h2>
              <ul className="mt-8 space-y-5">
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-oro/60 bg-negro text-oro">
                    <PinIcon />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Dirección</p>
                    <p className="mt-1 text-lg">{BUSINESS.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-oro/60 bg-negro text-oro">
                    <PhoneIcon />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Teléfono / WhatsApp</p>
                    <a href={`tel:${BUSINESS.phoneE164}`} className="mt-1 inline-flex min-h-11 items-center text-lg underline decoration-oro underline-offset-4">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-oro/60 bg-negro text-oro">
                    <ClockIcon />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Horario</p>
                    <p className="mt-1 text-lg">
                      <a href={WA.horario} target="_blank" rel="noopener noreferrer" className="underline decoration-oro underline-offset-4">
                        consúltanos por WhatsApp
                      </a>
                    </p>
                  </div>
                </li>
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-negro px-6 text-xs font-bold uppercase tracking-[0.14em] text-oro transition-colors hover:bg-cuero hover:text-crema"
                >
                  <PinIcon className="h-4 w-4" />
                  Cómo llegar
                </a>
                <a
                  href={WA.ubicacion}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 border border-cuero/50 px-6 text-xs font-bold uppercase tracking-[0.14em] text-negro transition-colors hover:bg-oro"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Preguntar por WhatsApp
                </a>
              </div>
            </Reveal>
            <Reveal variant="mask" delay={0.1}>
              <div className="marco h-full min-h-[20rem] bg-negro p-2">
                <iframe
                  title="Mapa de ubicación de IMPERIO Barber Studio en Comas, Lima"
                  src={MAP_EMBED}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[19rem] w-full border-0"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" aria-labelledby="contacto-title" className="cuero relative overflow-hidden py-20 text-crema md:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-oro/40 md:inset-6" />
          <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
            <Crest className="h-14 w-14 text-oro" />
            <h2 id="contacto-title" className="mt-5 font-display text-[2.2rem] font-semibold leading-[1.1] sm:text-5xl">
              Reserva tu cita en IMPERIO
            </h2>
            <Ornament className="mt-5" />
            <p className="mt-5 max-w-xl text-base leading-relaxed text-crema/90 sm:text-lg">
              Escríbenos por WhatsApp al {BUSINESS.phoneDisplay} y coordinamos el día y la hora de tu visita.
            </p>
            <a
              href={WA.cita}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-13 items-center gap-2.5 bg-oro px-8 text-sm font-bold uppercase tracking-[0.14em] text-negro transition-colors hover:bg-crema"
            >
              <WhatsAppIcon />
              Reservar por WhatsApp
            </a>
          </Reveal>
        </section>
      </main>

      <footer className="bg-negro text-crema">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Crest className="h-11 w-11 text-oro" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold tracking-[0.18em]">IMPERIO</span>
                <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.34em] text-oro">Barber Studio</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-crema/75">Barbería en Comas, Lima.</p>
          </div>
          <div className="text-sm text-crema/85">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-oro">Contacto</p>
            <p className="mt-3">{BUSINESS.address}</p>
            <a href={`tel:${BUSINESS.phoneE164}`} className="mt-1 inline-flex min-h-11 items-center underline decoration-oro/60 underline-offset-4">
              {BUSINESS.phoneDisplay}
            </a>
            <p>Horario: consúltanos por WhatsApp</p>
          </div>
          <div className="text-sm text-crema/85">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-oro">Enlaces</p>
            <ul className="mt-2 flex flex-col">
              <li>
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-oro">
                  <PinIcon className="h-4 w-4" /> Google Maps
                </a>
              </li>
              <li>
                <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-oro">
                  <FacebookIcon className="h-4 w-4" /> Facebook
                </a>
              </li>
              <li>
                <a href="/creditos" className="inline-flex min-h-11 items-center hover:text-oro">
                  Créditos de fotos
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-oro/20">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-crema/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              Diseñado por{" "}
              <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-crema underline decoration-oro/60 underline-offset-4 hover:text-oro">
                Bitanalitica.com
              </a>
            </p>
            <p>Sitio de demostración</p>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
