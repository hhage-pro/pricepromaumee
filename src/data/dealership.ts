/**
 * Single source of truth for Price Pro Maumee contact info, hours,
 * and sister-location data. Edit this file when phone numbers, hours,
 * or addresses change — every page reads from here.
 *
 * Sources scraped April 2026:
 *   https://www.pricepro.co (main site)
 *   Yelp, Cars.com, Kelley Blue Book listings for Maumee store
 *   https://www.priceproford.com (sister Ford store)
 */

export const dealership = {
  name: "Price Pro Maumee",
  tagline: "No-haggle pricing, every imperfection documented, a handshake you can trust.",
  address: {
    street: "1671 Toll Gate Dr",
    city: "Maumee",
    state: "OH",
    zip: "43537",
    full: "1671 Toll Gate Dr, Maumee, OH 43537",
    mapsUrl: "https://maps.google.com/?q=1671+Toll+Gate+Dr+Maumee+OH+43537",
  },
  sales: {
    phone: "(419) 794-5060",
    tel: "tel:+14197945060",
  },
  service: {
    phone: "(419) 794-5060",
    tel: "tel:+14197945060",
  },
  hours: {
    sales: [
      { days: "Mon–Fri", open: "10:00 AM", close: "8:00 PM" },
      { days: "Sat", open: "10:00 AM", close: "5:00 PM" },
      { days: "Sun", open: "Closed", close: "" },
    ],
    service: [
      { days: "Mon–Fri", open: "10:00 AM", close: "6:00 PM" },
      { days: "Sat", open: "By appointment", close: "" },
      { days: "Sun", open: "Closed", close: "" },
    ],
  },
  social: {
    facebook: "https://www.facebook.com/priceproauto/",
    instagram: "#",
  },
} as const;

/** Sister location — Price Pro Ford in Whitehouse (new + pre-owned Fords). */
export const sisterLocation = {
  name: "Price Pro Ford",
  description: "Our Ford store in Whitehouse — new Ford vehicles and certified pre-owned Fords with the same transparent approach.",
  address: {
    street: "9830 OH-64",
    city: "Whitehouse",
    state: "OH",
    zip: "43571",
    full: "9830 OH-64, Whitehouse, OH 43571",
    mapsUrl: "https://maps.google.com/?q=9830+OH-64+Whitehouse+OH+43571",
  },
  phone: "(419) 557-4240",
  tel: "tel:+14195574240",
  website: "https://www.priceproford.com",
  hours: [
    { days: "Mon–Thu", open: "9:00 AM", close: "7:00 PM" },
    { days: "Fri", open: "9:00 AM", close: "6:00 PM" },
    { days: "Sat", open: "9:00 AM", close: "5:00 PM" },
    { days: "Sun", open: "Closed", close: "" },
  ],
} as const;
