export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://imperio-barber-studio-web.vercel.app").replace(/\/$/, "");

export const BUSINESS = {
  name: "IMPERIO Barber Studio",
  address: "Av. Micaela Bastidas 299, Comas, Lima, Perú",
  street: "Av. Micaela Bastidas 299",
  district: "Comas",
  phoneDisplay: "+51 931 142 914",
  phoneE164: "+51931142914",
  lat: -11.9323015,
  lng: -77.0496627,
  mapsUrl:
    "https://www.google.com/maps/place/IMPERIO+Barber+Studio/data=!4m7!3m6!1s0x9105d1319319839f:0xf3a6e88a14caa4bc!8m2!3d-11.9323015!4d-77.0496627!16s%2Fg%2F11p17xk65l!19sChIJn4MZkzHRBZERvKTKFIropvM?hl=es-419",
  facebookUrl: "https://facebook.com/IMPERIOBrbrstudio",
} as const;

export function waLink(message: string) {
  return `https://wa.me/51931142914?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general: waLink("Hola, IMPERIO Barber Studio. Quisiera más información sobre sus servicios de barbería."),
  cita: waLink("Hola, IMPERIO Barber Studio. Quisiera reservar una cita."),
  horario: waLink("Hola, IMPERIO Barber Studio. Quisiera consultar su horario de atención."),
  corte: waLink("Hola, IMPERIO Barber Studio. Quisiera consultar por un corte de cabello."),
  degradado: waLink("Hola, IMPERIO Barber Studio. Quisiera consultar por un degradado."),
  barba: waLink("Hola, IMPERIO Barber Studio. Quisiera consultar por el arreglo de barba."),
  navaja: waLink("Hola, IMPERIO Barber Studio. Quisiera consultar por el afeitado con navaja."),
  toalla: waLink("Hola, IMPERIO Barber Studio. Quisiera consultar por el servicio de toalla caliente."),
  ubicacion: waLink("Hola, IMPERIO Barber Studio. Quisiera saber cómo llegar a su local en Comas."),
} as const;

export const MAP_EMBED = `https://www.google.com/maps?q=${BUSINESS.lat},${BUSINESS.lng}&z=16&hl=es&output=embed`;
