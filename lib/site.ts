// ─────────────────────────────────────────────────────────────
// Central site configuration — NAP, contact, navigation, SEO
// Single source of truth for business identity (used across pages
// + JSON-LD schema). Keep consistent with Google Business Profile.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Shree Shyam Estate",
  legalName: "Shree Shyam Estate | Property Dealer | Real Estate Consultant Gurugram",
  tagline: "Your Trusted Partner for Real Estate Investments in Gurgaon",
  description:
    "Shree Shyam Estate is the trusted property dealer and real estate consultant for Gurugram, New Gurgaon, Dwarka Expressway & Delhi NCR. Explore luxury apartments, commercial spaces, SCO plots and high-growth investment opportunities with expert guidance.",
  url: "https://www.shreeshyamestate.in",
  phone: "+91 85278 17813",
  phoneRaw: "918527817813",
  whatsapp: "918527817813",
  email: "info@shreeshyamestate.in",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shree%20Shyam%20Estate&query_place_id=ChIJF7dKHwA9DTkRo-lhY9Xcyqg",
  mapsEmbed:
    "https://www.google.com/maps/embed/v1/place?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY&q=place_id:ChIJF7dKHwA9DTkRo-lhY9Xcyqg",
  // Approximate — verify against your Google Business Profile pin.
  geo: { lat: 28.3970, lng: 76.9698 },
  address: {
    street: "Office -4, of the leaf, opp. SS Group, near khatu shyam mandir",
    locality: "Sector 84, Gurugram",
    region: "Haryana",
    postalCode: "122012",
    country: "IN",
    full: "Office -4, of the leaf, opp. SS Group, near khatu shyam mandir, Sector 84, Gurugram, Haryana 122012, India",
  },
  hours: "Mon–Sun · 9:30 AM – 8:00 PM",
  founded: "2008",
  social: {
    instagram: "https://instagram.com/shreeshyamestate",
    facebook: "https://facebook.com/shreeshyamestate",
    youtube: "https://youtube.com/@shreeshyamestate",
    linkedin: "https://linkedin.com/company/shreeshyamestate",
  },
} as const;

export const SERVICE_AREAS = [
  "Dwarka Expressway",
  "New Gurgaon",
  "Sector 83",
  "Sector 84",
  "Sector 85",
  "Sector 88",
  "Sector 89",
  "Golf Course Extension Road",
  "Sohna Road",
  "SPR Road",
  "Delhi NCR",
] as const;

export const PROPERTY_INTERESTS = [
  "Luxury Apartments",
  "Residential Projects",
  "Commercial Property",
  "SCO Plots",
  "Retail Shops",
  "Office Spaces",
  "Builder Floors",
  "Pre-Launch Projects",
  "Investment Property",
] as const;

export const BUDGET_RANGES = [
  "Under Rs.1 Cr",
  "Rs.1 Cr – Rs.2 Cr",
  "Rs.2 Cr – Rs.3.5 Cr",
  "Rs.3.5 Cr – Rs.5 Cr",
  "Rs.5 Cr – Rs.10 Cr",
  "Rs.10 Cr+",
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Residential",
    href: "/residential",
  },
  {
    label: "Commercial",
    href: "/commercial",
  },
  { label: "Locations", href: "/locations" },
  { label: "Developers", href: "/developers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

// Pre-built WhatsApp deep links
export function waLink(message?: string) {
  const text = encodeURIComponent(
    message ??
      "Hi Shree Shyam Estate, I'd like to know more about investment opportunities in Gurgaon."
  );
  return `https://wa.me/${SITE.whatsapp}?text=${text}`;
}

export function telLink() {
  return `tel:+${SITE.phoneRaw}`;
}
