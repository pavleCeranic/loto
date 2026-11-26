/**
 * Kontakt podaci za komponente sajta.
 * Same vrijednosti se mijenjaju u src/data/site.json (jedno mjesto za sve).
 *
 * ⚠️ E-mail je još PRIMJER — upiši pravi u site.json prije objave.
 */
import site from './site.json';

export const siteInfo = {
  phone: {
    display: site.contact.phoneDisplay,
    tel: site.contact.phoneTel
  },
  /** Broj na kojem rade Viber i WhatsApp (mora biti mobilni). */
  mobile: {
    display: site.contact.mobileDisplay,
    international: site.contact.mobileInternational
  },
  email: site.contact.email,

  address: {
    street: site.address.street,
    city: `${site.address.postalCode} ${site.address.city}`,
    country: 'Босна и Херцеговина'
  },

  hours: site.hours.map(({ days, time }) => ({ days, time })),

  social: site.social
};

/** Vodi direktno na Google Business profil firme. */
export const mapsSearchUrl = site.address.googleMapsUrl;

/** Mapa na sajtu: tačne koordinate sa Google profila, sa nazivom firme. */
export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  `Loto Namjestaj, ${site.address.streetLatin}, ${site.address.cityLatin}`
)}&ll=${site.address.lat},${site.address.lng}&z=16&output=embed`;
