export const SITE_CONFIG = {
  brand: 'Tuktukpedrolisbon',
  concept: 'Lisbon Premium Private Tours',
  owner: 'Pedro Azevedo Lemos',
  rnaat: 'RNAAT 67/2026',
  phone: '+351 917 218 342',
  phoneRaw: '351917218342',
  email: 'pedroazevedolemos@gmail.com',
  instagram: 'https://www.instagram.com/tuktukpedrolisbon/',
  instagramHandle: '@tuktukpedrolisbon',
  address: 'Rua do Comércio, 39, 1100-150 Lisboa',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+do+Com%C3%A9rcio+39+1100-150+Lisboa',
  mapsEmbed:
    'https://www.google.com/maps?q=Rua+do+Com%C3%A9rcio+39,+1100-150+Lisboa&output=embed',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Tuktukpedrolisbon',
  complaintsUrl: 'https://www.livroreclamacoes.pt/',
  rating: 5.0,
  reviewCount: 43,
  pricePerTukTuk: 150,
  maxPassengers: 6,
} as const;

export const SITE_IMAGES = {
  heroLisbon: '/src/assets/images/hero_lisbon_alfama_1796484172216.jpg',
  electricTuktuk: '/src/assets/images/electric_tuktuk_lisbon_1796484172776.jpg',
  alfamaStreet: '/src/assets/images/alfama_street_tram_1796484174267.jpg',
  miradouroGraca: '/src/assets/images/miradouro_graca_sunset_1796484173363.jpg',
  guidePedro: '/src/assets/images/tuktuk_guide_pedro_1796484174242.jpg',
  tuktukInterior: '/src/assets/images/tuktuk_interior_comfort_1796484174377.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
