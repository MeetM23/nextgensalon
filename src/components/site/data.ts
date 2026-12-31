/* ===========================================================================
 * Shared content for the inner pages (/about, /artists, /gallery, /visit, /book).
 * Everything here comes from the approved Home and Services copy. Plain module
 * (no "use client") so both server and client components can read it.
 * ========================================================================= */

export const PHONE_DISPLAY = "+91 8141 388 388";
export const PHONE_HREF = "tel:+918141388388";
export const WHATSAPP_HREF = "https://wa.me/918141388388";
export const whatsapp = (message: string) => `${WHATSAPP_HREF}?text=${encodeURIComponent(message)}`;

export const ADDRESS_LINES = [
  "No. 54, Spring Field, Judges Bunglow Road,",
  "Near Akash Tower, Bodakdev,",
  "Ahmedabad 380054",
];
const MAP_QUERY = encodeURIComponent("Spring Field, Judges Bunglow Road, Near Akash Tower, Bodakdev, Ahmedabad 380054");
export const DIRECTIONS_HREF = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;
export const MAP_EMBED_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`;

/* Studio hours, in minutes after midnight, Ahmedabad time */
export const OPENS_AT = 10 * 60;
export const CLOSES_AT = 20 * 60 + 30;

/* The Artists page is hidden for now. To bring it back: add { href: "/artists", label: "Artists" }
   here and remove the /artists redirect in next.config.ts. */
export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit" },
];

export type ArtistId = "ananya" | "rohan" | "meera";
export type Artist = {
  id: ArtistId;
  name: string;
  first: string;
  role: string;
  specialty: string;
  image: string;
  /** object-position that keeps the face in frame in portrait crops */
  position: string;
};

export const ARTISTS: Artist[] = [
  {
    id: "ananya",
    name: "Ananya Desai",
    first: "Ananya",
    role: "Founder & Creative Director",
    specialty: "Precision cuts & dimensional colour",
    image: "/images/artist-ananya.jpg",
    position: "50% 0%",
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    first: "Rohan",
    role: "Senior Style Director",
    specialty: "Men's grooming & texture",
    image: "/images/artist-rohan.jpg",
    position: "50% 50%",
  },
  {
    id: "meera",
    name: "Meera Kapoor",
    first: "Meera",
    role: "Bridal & Beauty Artist",
    specialty: "HD makeup & skin prep",
    image: "/images/artist-meera.jpg",
    position: "50% 50%",
  },
];
export const artistById = (id: ArtistId) => ARTISTS.find((a) => a.id === id)!;

/* ---------- Gallery ---------- */
export type CategoryId = "hair" | "colour" | "skin" | "bridal" | "nails" | "men" | "interiors";

export const CATEGORIES: Array<{ id: CategoryId; label: string; /** Belgiano sets apostrophes poorly, so headings can avoid them */ heading?: string; blurb: string; treatment?: string }> = [
  { id: "hair", label: "Hair Artistry", blurb: "From a fringe refresh to a full restyle, with blow-dries, hair spas and smoothing.", treatment: "w-cut" },
  { id: "colour", label: "Hair Colour & Styling", blurb: "Balayage, highlights, ombré and all-over colour, with bond-supporting care when your hair needs it.", treatment: "w-balayage" },
  { id: "skin", label: "Skin & Beauty", blurb: "Clean-ups, botanical facials and masques, chosen for the way your skin feels today.", treatment: "w-facial" },
  { id: "bridal", label: "Bridal & Occasion", blurb: "HD and airbrush makeup, upstyles and saree draping for weddings and celebrations.", treatment: "w-bridal" },
  { id: "nails", label: "Nails", blurb: "Gel colour, extensions and hand-painted art, from soft neutrals to bright chrome.", treatment: "w-nails" },
  { id: "men", label: "Men's Grooming", heading: "Grooming for Men", blurb: "Precise cuts, clean lines and restorative treatments, shaped around how you like to look and feel.", treatment: "m-cut" },
  { id: "interiors", label: "Salon Interiors", blurb: "Arched mirrors, warm light and room to breathe, in the heart of Bodakdev." },
];

export type Look = {
  id: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  categories: CategoryId[];
  /** desktop mosaic placement on the 12-column grid */
  tile: string;
  position?: string;
};

/* Order is the reading, tab and lightbox order */
export const LOOKS: Look[] = [
  { id: "pearl-bridal", title: "Pearl Bridal Glow", src: "/images/look-bridal.jpg", alt: "Bridal look with a low sculpted chignon, pearl earrings and a rose silk sari", width: 1080, height: 1440, categories: ["bridal"], tile: "lg:col-start-1 lg:col-span-5 lg:row-start-1 lg:row-span-7" },
  { id: "studio-floor", title: "The Studio Floor", src: "/images/proto-studio.jpg", alt: "Studio floor with arched mirrors, pale stone and wine velvet chairs", width: 1152, height: 864, categories: ["interiors"], tile: "lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:row-span-5" },
  { id: "evening-manicure", title: "Evening Manicure", src: "/images/v2-hero-nails.jpg", alt: "Hand with a soft nude manicure resting on wine velvet in low light", width: 1344, height: 756, categories: ["nails"], tile: "lg:col-start-6 lg:col-span-7 lg:row-start-6 lg:row-span-4", position: "85% 50%" },
  { id: "rested-skin", title: "Rested, Luminous Skin", src: "/images/photo-skin.jpg", alt: "Model with dewy, even skin and hair drawn back into a sleek bun", width: 1080, height: 1433, categories: ["skin"], tile: "lg:col-start-1 lg:col-span-5 lg:row-start-8 lg:row-span-7" },
  { id: "cashmere-waves", title: "Soft Cashmere Waves", src: "/images/look-hair.jpg", alt: "Model with long, dark, softly brushed waves over one shoulder", width: 1080, height: 1440, categories: ["hair", "colour"], tile: "lg:col-start-6 lg:col-span-4 lg:row-start-10 lg:row-span-5" },
  { id: "textured-crop", title: "Textured Crop & Beard", src: "/images/photo-men.jpg", alt: "Model with a textured crop and a neatly shaped beard", width: 1080, height: 1434, categories: ["men"], tile: "lg:col-start-10 lg:col-span-3 lg:row-start-10 lg:row-span-5" },
  { id: "bare-glow", title: "Bare Glow", src: "/images/look-bare-glow.jpg", alt: "Model with glowing bare skin, hands framing the face, above wine satin", width: 1344, height: 756, categories: ["skin"], tile: "lg:col-start-1 lg:col-span-8 lg:row-start-15 lg:row-span-5" },
  { id: "gloss-layers", title: "High-Gloss Long Layers", src: "/images/photo-hair.jpg", alt: "Model with long, high-shine layers in deep brown", width: 1080, height: 1433, categories: ["colour", "hair"], tile: "lg:col-start-9 lg:col-span-4 lg:row-start-15 lg:row-span-5" },
  { id: "marble-counter", title: "The Marble Counter", src: "/images/artist-ananya.jpg", alt: "Ananya Desai at the marble counter in the studio", width: 1080, height: 1440, categories: ["interiors"], tile: "lg:col-start-1 lg:col-span-4 lg:row-start-20 lg:row-span-6" },
  { id: "blush-gel", title: "Blush Gel Finish", src: "/images/proto-nails.jpg", alt: "Two hands with a blush gel manicure on ivory satin and wine velvet", width: 864, height: 1152, categories: ["nails"], tile: "lg:col-start-5 lg:col-span-3 lg:row-start-20 lg:row-span-6" },
  { id: "jhumka-bridal", title: "Blush & Gold Occasion", src: "/images/photo-bridal.jpg", alt: "Occasion makeup with a low bun, maang tikka and gold jhumkas", width: 1080, height: 1434, categories: ["bridal"], tile: "lg:col-start-8 lg:col-span-5 lg:row-start-20 lg:row-span-6", position: "50% 20%" },
  { id: "balayage-lengths", title: "Balayage on Long Layers", src: "/images/look-balayage.jpg", alt: "Model seen from behind with long, wavy hair and warm balayage lengths", width: 1024, height: 1024, categories: ["colour"], tile: "lg:col-start-1 lg:col-span-7 lg:row-start-26 lg:row-span-6", position: "50% 40%" },
  { id: "groom-portrait", title: "The Groom", src: "/images/look-groom.jpg", alt: "Groom in a wine sherwani with a cream shawl, short beard and styled hair", width: 768, height: 1024, categories: ["men", "bridal"], tile: "lg:col-start-8 lg:col-span-5 lg:row-start-26 lg:row-span-6", position: "50% 20%" },
];
