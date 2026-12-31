/* ===========================================================================
 * The treatment menu, from the salon's printed service menu (PDF, 53 pages).
 * Rates are left out on purpose: guests enquire on WhatsApp instead. Services sold by hair length, area or
 * finish are one entry, with those choices in `options`.
 * Some ids are linked from other pages (/book?treatment=…): keep them stable.
 * ========================================================================= */

export type Gender = "Women" | "Men";

export type Treatment = {
  id: string;
  gender: Gender;
  category: string;
  name: string;
  description: string;
  /** photograph from the printed menu, cropped square, named after the id */
  image: string;
  /** short fact on the card: "4 hair lengths", "11 areas", "30 min" */
  detail?: string;
  options?: string[];
  tags: string[];
};

type Entry = Omit<Treatment, "gender" | "category" | "image" | "tags"> & { tags?: string[] };

const group = (gender: Gender, category: string, entries: Entry[]): Treatment[] =>
  entries.map((e) => ({ tags: [], ...e, gender, category, image: `/images/services/${e.id}.webp` }));

const LENGTHS = ["Up to neck", "Up to shoulder", "Up to midback", "Up to waist"];
const LENGTHS_4 = { options: LENGTHS, detail: "4 hair lengths" };
const LENGTHS_3 = { options: LENGTHS.slice(1), detail: "3 hair lengths" };

export const TREATMENTS: Treatment[] = [
  /* ================= WOMEN ================= */
  ...group("Women", "Cut, Style & Care", [
    { id: "w-cut", name: "Haircut", description: "From a fringe refresh to a full restyle, find the cut and finish that feel like you.", detail: "5 options", options: ["Fringe", "Basic child cut (under 12)", "Stylist cut", "Senior stylist cut", "Makeover cut"], tags: ["Haircut"] },
    { id: "w-wash", name: "Wash & Plain Dry with Conditioning", description: "A wash, conditioning and a plain dry, by hair length.", detail: "4 options", options: ["Up to shoulder", "Premium wash", "Up to midback", "Up to waist"] },
    { id: "w-blowout", name: "Blow-dry", description: "A polished finish, styled straight, inward or outward.", ...LENGTHS_3, tags: ["Blow-dry"] },
    { id: "w-wash-blowdry", name: "Wash & Blow-dry with Conditioning", description: "Washed, conditioned and finished with a polished blow-dry. Ask about the hair wash upgrade.", ...LENGTHS_3, tags: ["Blow-dry"] },
    { id: "w-ironing", name: "Crimping or Ironing", description: "A new texture or a sleek, pressed finish.", ...LENGTHS_3 },
    { id: "w-tongs", name: "Tong Styling", description: "Hair styled into waves or curls with tongs." },
    { id: "w-oil-massage", name: "Oil Massage", description: "An unhurried scalp massage with the oil of your choice.", detail: "2 oils", options: ["Olive or coconut oil", "Moroccan oil"], tags: ["Massage"] },
    { id: "w-head-massage", name: "Head Massage with Shampoo", description: "A relaxing head massage, followed by a shampoo.", ...LENGTHS_3, tags: ["Massage"] },
  ]),
  ...group("Women", "Hair Spa & Scalp", [
    { id: "w-nourish-spa", name: "Instant Nourish Spa", description: "Shea butter and avocado oil leave hair soft and supple.", tags: ["Hair Spa"] },
    { id: "w-root-revival", name: "Root Revival Hair Spa", description: "Tailored vegan care for fine, colour-treated or chemically processed hair.", detail: "Vegan formula", tags: ["Hair Spa"] },
    { id: "w-protein-spa", name: "Protein Boost Spa", description: "Protein care for strands stressed by repeated heat or chemical services.", tags: ["Hair Spa"] },
    { id: "w-moroccanoil", name: "Moroccanoil Hair Ritual", description: "Deep conditioning for a smoother feel and a glossier finish.", tags: ["Hair Spa", "Moroccanoil"] },
    { id: "w-biotop-911", name: "Biotop 911 Quinoa Hair Ritual", description: "Quinoa protein care for fine or stressed hair.", tags: ["Biotop"] },
    { id: "w-biotop-700", name: "Biotop 700 Keratin & Kale Hair Ritual", description: "Keratin with kale for thick, coarse or processed strands.", tags: ["Biotop"] },
    { id: "w-davenus", name: "Davenus Spa", description: "A restorative hair ritual. Ask us whether it suits your hair.", tags: ["Hair Spa"] },
    { id: "w-scalp", name: "Biotop Scalp Purifying Ritual", description: "Salicylic acid and piroctone olamine address flakes and buildup and leave the scalp feeling more comfortable.", tags: ["Biotop"] },
  ]),
  ...group("Women", "Hair Colour", [
    { id: "w-roots", name: "Root Touch-up & Regrowth", description: "Refresh your roots, with an ammonia-free option for both touch-ups and regrowth.", detail: "4 options", options: ["Root touch-up, up to 2 inches", "Ammonia-free root touch-up, up to 2 inches", "Colour regrowth, up to 4 inches", "Ammonia-free colour regrowth, up to 4 inches"], tags: ["Ammonia-free"] },
    { id: "w-global", name: "Global Hair Colour", description: "A change of colour from root to tip.", ...LENGTHS_4 },
    { id: "w-global-natural", name: "Natural Global Hair Colour", description: "All-over natural colour, from root to tip.", ...LENGTHS_4 },
    { id: "w-balayage", name: "Balayage or Baby Waves Hair Colour", description: "Go softly sun-kissed, with colour that adds dimension.", ...LENGTHS_4, tags: ["Balayage & Highlights"] },
    { id: "w-highlights", name: "Full-head Highlights or Ombré", description: "Build contrast with highlights or make a bolder change with ombré.", ...LENGTHS_4, tags: ["Balayage & Highlights"] },
    { id: "w-foils", name: "Highlights per Foil", description: "Add a few bright accents, foil by foil.", ...LENGTHS_3, tags: ["Balayage & Highlights"] },
    { id: "w-prelighten", name: "Pre-lightening", description: "Lightening ahead of your new colour, by the foil or by hair length.", detail: "5 options", options: ["Per foil", ...LENGTHS] },
    { id: "w-moroccanoil-colour", name: "Moroccanoil Colour", description: "Refresh your roots, go all-over, or add dimension with bright, carefully placed ribbons of colour.", detail: "5 services", options: ["Per foil", "Root touch-up, up to 2 inches", "Global colour, shoulder to waist length", "Full-head highlights / balayage, shoulder to waist length", "Pre-lightening, shoulder to waist length"], tags: ["Moroccanoil", "Balayage & Highlights"] },
    { id: "w-bond", name: "Bond Refresh", description: "A bond-supporting add-in for colour, bleach and chemical treatments.", ...LENGTHS_4 },
  ]),
  ...group("Women", "Texture & Smoothing", [
    { id: "w-straight-shine", name: "Straight Shine Bond Therapy", description: "A sleek, straight finish with silk protein.", detail: "Fringe or 4 lengths", options: ["Fringe", ...LENGTHS] },
    { id: "w-protein-therapy", name: "Advanced Smoothing Protein Therapy", description: "A tailored smoothing ritual for heavily processed or very curly hair.", ...LENGTHS_4 },
    { id: "w-nanoplastia", name: "Nanoplastia NutriFibre Treatment", description: "Softens frizz and smooths the finish, tailored to your hair’s texture and condition.", ...LENGTHS_4 },
    { id: "w-hair-botox", name: "Brazilian Botox Treatment", description: "A hair-smoothing ritual that softens frizz, tailored to your hair’s texture and condition.", ...LENGTHS_4 },
  ]),
  ...group("Women", "Facials & Masques", [
    { id: "w-facial", name: "NextGen Signature Facial", description: "Lavender, chamomile, berries and kokum butter in a facial tailored to dry or oily skin.", detail: "Dry or oily skin", options: ["Dry skin", "Oily skin"], tags: ["Facial"] },
    { id: "w-berry-cleanup", name: "Berry Cleanup", description: "Raspberry antioxidants complement a deep cleanse for a fresh, plump finish.", tags: ["Clean-up"] },
    { id: "w-advanced-cleanup", name: "Advanced Cleanup", description: "A five-step fruit-enzyme clean-up to gently refine texture and refresh dull-looking skin.", tags: ["Clean-up"] },
    { id: "w-fruit-facial", name: "Watermelon Fruit Facial", description: "A refreshing facial with watermelon extracts to nourish and revive.", tags: ["Facial"] },
    { id: "w-multivitamin", name: "Multi-Vitamin Relaxing Facial", description: "A hydra-facial cleanse and vitamins A, C, E, F and B5 for a simple, hydrating reset.", tags: ["Facial"] },
    { id: "w-youth-infinity", name: "Youth Infinity Facial", description: "A seven-step ritual with macadamia oil, lotus, ashwagandha and neroli, focused on texture and radiance.", tags: ["Facial"] },
    { id: "w-jamaican", name: "Botanical Jamaican Hydrating Ritual", description: "A sorrel-infused facial for a fresh, hydrated finish.", tags: ["Facial"] },
    { id: "w-collagen", name: "Pro Collagen Rejuvenation Ritual", description: "An iris and soya fibre facial with de-tan and ozone care.", tags: ["Facial"] },
    { id: "w-brightening", name: "Brilliance Brightening Elixir Ritual", description: "A deep-cleansing botanical facial for dull or uneven-looking skin.", tags: ["Facial"] },
    { id: "w-derma", name: "Derma Radiance Ritual", description: "Kojic acid, lactic acid and saffron in a ritual for the appearance of dark spots and uneven tone.", tags: ["Facial"] },
    { id: "w-illuminating", name: "Illuminating 3+ Rituals", description: "A specialist facial with vitamin C to brighten the look of dull skin.", tags: ["Facial"] },
    { id: "w-repechage", name: "Repêchage Ultimate Sculpting Ritual", description: "A four-layer ritual that pairs seaweed with a thermal masque.", tags: ["Facial"] },
    { id: "w-hydra", name: "Hydra Facial", description: "A specialist facial carried out with a hydra-facial machine.", tags: ["Facial"] },
    { id: "w-glow-masque", name: "Ultimate Glow Masque", description: "Pink clay and hydrating alginate revive the look of dull skin.", tags: ["Masque"] },
    { id: "w-aqua-mask", name: "Aqua Rejuvenation Mask", description: "Marine extracts and white peony in a cooling mask for a softer, refreshed feel.", tags: ["Masque"] },
    { id: "w-seaweed-masque", name: "Seaweed Detox Purifying Masque", description: "A purifying masque made with a seaweed blend.", tags: ["Masque"] },
    { id: "w-goji-masque", name: "Seaweed & Goji Berry Masque", description: "A deeply moisturising masque with goji and quinoa.", tags: ["Masque"] },
    { id: "w-gold-masque", name: "Gold Collagen Masque", description: "A glow-focused masque with 24-karat gold flakes.", tags: ["Masque"] },
  ]),
  ...group("Women", "Threading, Bleach & De-tan", [
    { id: "w-threading", name: "Threading", description: "Brows and face, precisely shaped with thread.", detail: "6 areas", options: ["Eyebrow", "Upper lip / lower lip", "Forehead / chin", "Side", "Neck", "Jawline"] },
    { id: "w-bleach", name: "Bleach", description: "Soften the look of visible hair with a targeted bleach treatment.", detail: "11 areas", options: ["Underarms", "Feet", "Half arms", "Half front / back", "Face & neck", "Full arms", "Half legs", "Face / neck & blouseline", "Full legs", "Full front / back", "Full body"] },
    { id: "w-detan", name: "De-tan", description: "Refresh the look of sun-tanned skin with targeted care for the face or body.", detail: "11 areas", options: ["Underarms", "Feet", "Half arms", "Half legs", "Face & neck", "Face / neck & blouseline", "Half front / back", "Full arms", "Full front / back", "Full legs", "Full body"] },
  ]),
  ...group("Women", "Waxing", [
    { id: "w-wax-flavoured", name: "Flavoured Waxing", description: "Fragranced oil-based wax for a smooth, soft finish.", detail: "9 options", options: ["Half arms", "Half back / front", "Full arms", "Half legs", "Midriff", "Full front / back", "Full legs", "Full arms / full legs & underarms", "Full body"], tags: ["Waxing"] },
    { id: "w-wax-argan", name: "Argan Oil Waxing", description: "An argan oil treatment for a smooth, soft finish.", detail: "10 areas", options: ["Half arms", "Rica half front / back", "Blouseline", "Midriff", "Butt crack", "Full front / back", "Full arms", "Half legs", "Full legs", "Full body"], tags: ["Waxing"] },
    { id: "w-wax-peel", name: "Peel-off Waxing", description: "Avocado butter enriches this stripless wax for the face and other sensitive areas.", detail: "9 areas", options: ["Upper lip / lower lip", "Chin", "Eyebrow", "Forehead", "Neck", "Jawline", "Side", "Underarms", "Face"], tags: ["Waxing"] },
    { id: "w-wax-intimate", name: "Intimate Grooming", description: "Stripless peel-off wax, enriched with avocado butter for sensitive areas.", detail: "3 options", options: ["Peel-off bikini line waxing", "Peel-off Brazilian waxing", "Premium Brazilian waxing"], tags: ["Waxing"] },
  ]),
  ...group("Women", "Hands & Feet", [
    { id: "w-happy-hands", name: "Happy Hands Manicure", description: "Blissful Steps: lemon, tea tree and basil oils to refresh your hands.", tags: ["Manicure"] },
    { id: "w-happy-feet", name: "Happy Feet Pedicure", description: "Blissful Steps: lemon, tea tree and basil oils to refresh your feet.", tags: ["Pedicure"] },
    { id: "w-tropical-mani", name: "Tropical Pie Manicure", description: "A pineapple-infused ritual that leaves skin smooth to the touch.", tags: ["Manicure"] },
    { id: "w-tropical-pedi", name: "Tropical Pie Pedicure", description: "A pineapple-infused ritual that leaves skin smooth to the touch.", tags: ["Pedicure"] },
    { id: "w-detan-mani", name: "Detan Zest Manicure", description: "Tanaway Studio: exfoliants and rich butters polish and soften the skin.", tags: ["Manicure"] },
    { id: "w-detan-pedi", name: "Detan Zest Pedicure", description: "Tanaway Studio: exfoliants and rich butters polish and soften the skin.", tags: ["Pedicure"] },
    { id: "w-candy-mani", name: "Candy Blast Manicure", description: "Effervescent bath bombs, natural butters and essential oils make this hand ritual a treat.", tags: ["Manicure"] },
    { id: "w-candy-pedi", name: "Candy Blast Pedicure", description: "Effervescent bath bombs, natural butters and essential oils make this foot ritual a treat.", tags: ["Pedicure"] },
    { id: "w-alga-hand", name: "Alga Fresh Hand Ritual", description: "A floral cleanse and polish followed by a peptide masque, with aromatic lavender and petitgrain." },
    { id: "w-alga-foot", name: "Alga Fresh Foot Ritual", description: "A floral cleanse and polish followed by a peptide masque, with aromatic lavender and petitgrain." },
    { id: "w-reflexology", name: "Foot Reflexology", description: "Essential oils and reflexology help tired feet unwind.", detail: "30 min", tags: ["Massage"] },
    { id: "w-soft-heels", name: "Soft Heels Treatment", description: "Targeted softeners paired with rich creams, for softer heels." },
  ]),
  ...group("Women", "Nails & Extensions", [
    { id: "w-nails", name: "Gel Nail Paint", description: "Choose a clean single shade or make it your own with chrome, glitter or cat eye. Available per tip or as a full set.", detail: "8 finishes", options: ["Single shade", "Matte", "Glitter", "French", "Gradient glitter", "Chrome", "Ombre", "Cat eye"], tags: ["Gel Nails"] },
    { id: "w-classic-nails", name: "Classic Nails", description: "Freshly shaped and polished nails.", detail: "3 options", options: ["Nail cut + file", "Cut / file + nail polish", "Glitter polish"] },
    { id: "w-nail-art", name: "Nail Art", description: "Hand-painted details and accents.", detail: "10 styles", options: ["2D with brush", "2D advanced", "Marble", "3D", "Foil", "Glitter lines", "Small, medium or large stones", "Large nail accessories", "Mylar art", "Signature nail art"], tags: ["Nail Art"] },
    { id: "w-ext-hands", name: "Nail Extensions for Hands", description: "Sculpt the length and shape you love, with temporary or acrylic extensions.", detail: "5 options", options: ["Temporary extensions, per tip", "Temporary extensions + gel polish", "Acrylic extensions, per tip or full set", "Acrylic refills, per tip", "Signature nail art"], tags: ["Extensions"] },
    { id: "w-ext-feet", name: "Nail Extensions for Feet", description: "Temporary or acrylic extensions, for two toes or a full set.", detail: "2 types", options: ["Temporary extensions", "Acrylic extensions"], tags: ["Extensions"] },
    { id: "w-nail-removal", name: "Nail Removal", description: "Start fresh with professional removal, per tip or as a full set.", detail: "3 types", options: ["Gel polish", "Temporary extensions", "Acrylic"] },
  ]),
  ...group("Women", "Body Rituals", [
    { id: "w-back-massage", name: "Back Massage", description: "An essential-oil massage for tired muscles.", tags: ["Massage"] },
    { id: "w-body-massage", name: "Body Massage", description: "A soothing, full-body essential-oil massage for tired muscles.", tags: ["Massage"] },
    { id: "w-back-facial", name: "Back Facial", description: "A moisturising facial created specifically for the back." },
    { id: "w-body-glow", name: "Body Glow Ritual", description: "The Apothecary ritual, with products blended to suit your skin." },
    { id: "w-body-glow-premium", name: "Premium Body Glow Ritual", description: "A skin-polishing ritual that layers organic butters, oils and masques." },
    { id: "w-underarm", name: "Underarm Brightening Treatment", description: "A brightening treatment for the underarms." },
  ]),
  ...group("Women", "Makeup", [
    { id: "w-bridal", name: "Wedding & Reception Makeup", description: "Camera-ready bridal makeup designed around your features and the look you love.", detail: "2 finishes", options: ["HD makeup", "Ultimate airbrush"], tags: ["Bridal"] },
    { id: "w-engagement", name: "Engagement & Mehendi Makeup", description: "Camera-ready makeup for the celebrations before the big day.", detail: "2 finishes", options: ["HD makeup", "Ultimate airbrush"], tags: ["Bridal"] },
    { id: "w-party", name: "Wedding Party Makeup", description: "Makeup for family, friends and guests, from barely there to made to turn heads.", detail: "3 finishes", options: ["Liquid lustre", "HD makeup", "Ultimate airbrush"] },
    { id: "w-upstyle", name: "Occasion Upstyles", description: "Considered hairstyling for weddings and celebrations.", detail: "4 styles", options: ["Basic: open hair with braids", "Basic: bun / French bun", "Master upstyle", "Designer / avant-garde upstyle"] },
    { id: "w-saree", name: "Saree Draping", description: "The finishing touch for weddings and celebrations." },
    { id: "w-location", name: "On-location Makeup", description: "Our artists can come to you, outdoor or outstation, on weekdays and weekends.", detail: "2 options", options: ["Outdoor, weekday or weekend", "Outstation, weekday or weekend"], tags: ["Bridal"] },
  ]),

  /* ================= MEN ================= */
  ...group("Men", "Cuts & Grooming", [
    { id: "m-cut", name: "Haircut", description: "Keep it sharp with a precise, tailored cut.", detail: "2 options", options: ["Senior stylist", "Up to age 15"], tags: ["Haircut"] },
    { id: "m-beard", name: "Beard Trim", description: "Clean lines and a neat shape for your beard.", tags: ["Beard & Shave"] },
    { id: "m-shave", name: "Shave", description: "A shave in the chair, on its own or with your haircut.", tags: ["Beard & Shave"] },
    { id: "m-styling", name: "Hairstyling", description: "Hair styled and finished by our team." },
    { id: "m-wash", name: "Wash & Plain Dry with Conditioning", description: "A wash, conditioning and a plain dry.", detail: "2 options", options: ["Regular wash", "Premium wash"] },
    { id: "m-oil-massage", name: "Oil Massage", description: "A massage with oil, with a Moroccan oil option.", detail: "2 options", options: ["Oil massage", "Moroccan oil massage"], tags: ["Massage"] },
    { id: "m-head-massage", name: "Head Massage with Shampoo", description: "A relaxing head massage, followed by a shampoo.", tags: ["Massage"] },
    { id: "m-scalp-wash", name: "Oiled Scalp Wash", description: "A scalp wash to add when you arrive with oiled hair.", detail: "Add-on" },
    { id: "m-child-shave", name: "Child Hair Shave", description: "A full hair shave for children." },
  ]),
  ...group("Men", "Hair Colour", [
    { id: "m-colour", name: "Global Hair Colour", description: "Refresh your look with a subtle colour change. Includes the moustache.", detail: "2 options", options: ["Global hair colour", "Natural global hair colour"] },
    { id: "m-beard-colour", name: "Moustache & Beard Colour", description: "Colour for the moustache, the beard or both.", detail: "2 areas", options: ["Moustache", "Beard"], tags: ["Beard & Shave"] },
    { id: "m-highlights", name: "Full-head Highlights", description: "Highlights throughout. Includes the moustache." },
  ]),
  ...group("Men", "Hair Spa & Scalp", [
    { id: "m-nourish-spa", name: "Instant Nourish Spa", description: "Shea butter and avocado oil leave hair soft and supple.", tags: ["Hair Spa"] },
    { id: "m-root-revival", name: "Root Revival Hair Spa", description: "Tailored vegan care for fine, colour-treated or chemically processed hair.", detail: "Vegan formula", tags: ["Hair Spa"] },
    { id: "m-protein-spa", name: "Protein Boost Spa", description: "Protein care for strands stressed by repeated heat or chemical services.", tags: ["Hair Spa"] },
    { id: "m-moroccanoil", name: "Moroccanoil Hair Ritual", description: "Deep conditioning for a smoother feel and a glossier finish.", tags: ["Hair Spa"] },
    { id: "m-biotop-911", name: "Biotop 911 Quinoa Hair Ritual", description: "Quinoa protein care for fine, colour-treated or stressed hair.", tags: ["Biotop"] },
    { id: "m-biotop-700", name: "Biotop 700 Keratin & Kale Hair Ritual", description: "Moisture and manageability for thick, coarse or heavily processed hair.", tags: ["Biotop"] },
    { id: "m-scalp", name: "Biotop Scalp Purifying Ritual", description: "A targeted treatment for flakes and buildup.", tags: ["Biotop"] },
  ]),
  ...group("Men", "Texture & Smoothing", [
    { id: "m-nanoplastia", name: "Nanoplastia NutriFibre Treatment", description: "A smoothing treatment for frizz control." },
    { id: "m-hair-botox", name: "Brazilian Botox Treatment", description: "A hair-smoothing ritual that softens frizz." },
    { id: "m-straight-shine", name: "Straight Shine Bond Therapy", description: "A sleek, straight finish with silk protein." },
  ]),
  ...group("Men", "Skin", [
    { id: "m-threading", name: "Threading", description: "Targeted threading to keep your routine simple.", detail: "3 areas", options: ["Nose / cheeks", "Eyebrow", "Side"] },
    { id: "m-bleach", name: "Bleach", description: "Soften the look of visible hair with a targeted bleach treatment.", detail: "9 areas", options: ["Underarms", "Feet", "Half arms", "Half legs", "Face & neck", "Half front / back", "Full arms", "Full legs", "Full front / back"] },
    { id: "m-detan", name: "De-tan", description: "Refresh the look of sun-tanned skin on the face or body.", detail: "9 areas", options: ["Underarms", "Feet", "Half arms", "Half legs", "Half front / back", "Face & neck", "Full arms", "Full front / back", "Full legs"] },
  ]),
  ...group("Men", "Waxing", [
    { id: "m-wax-argan", name: "Argan Oil Waxing", description: "Argan oil wax for larger areas.", detail: "5 areas", options: ["Half arms", "Full arms", "Half legs", "Full front / back", "Full legs"], tags: ["Waxing"] },
    { id: "m-wax-peel", name: "Peel-off Waxing", description: "Stripless avocado-butter wax for detailed grooming.", detail: "8 areas", options: ["Nose", "Chin", "Side", "Jawline", "Neck", "Beard", "Underarms", "Face"], tags: ["Waxing"] },
  ]),
  ...group("Men", "Hands & Feet", [
    { id: "m-blissful-mani", name: "Blissful Steps Manicure", description: "A refreshing blend of lemon, tea tree and basil oils.", tags: ["Manicure"] },
    { id: "m-blissful-pedi", name: "Blissful Steps Pedicure", description: "A refreshing blend of lemon, tea tree and basil oils.", tags: ["Pedicure"] },
    { id: "m-tropical-mani", name: "Tropical Pie Manicure", description: "A softening, pineapple-scented treat for your hands.", tags: ["Manicure"] },
    { id: "m-tropical-pedi", name: "Tropical Pie Pedicure", description: "A softening, pineapple-scented treat for your feet.", tags: ["Pedicure"] },
    { id: "m-tanaway-mani", name: "Tanaway Studio Manicure", description: "Exfoliants and rich butters leave skin feeling smooth.", tags: ["Manicure"] },
    { id: "m-tanaway-pedi", name: "Tanaway Studio Pedicure", description: "Exfoliants and rich butters leave skin feeling smooth.", tags: ["Pedicure"] },
    { id: "m-soft-heels", name: "Soft Heels Treatment", description: "Rich creams and softeners address rough heels." },
    { id: "m-reflexology", name: "Foot Reflexology", description: "Essential oils paired with a focused foot massage.", detail: "30 min", tags: ["Massage"] },
  ]),
  ...group("Men", "Makeup", [
    { id: "m-groom", name: "Groom Makeup", description: "From a fresh, natural finish to camera-ready definition, find a look that feels like you on the day.", detail: "3 finishes", options: ["Liquid lustre", "HD makeup", "Ultimate airbrush"], tags: ["Groom"] },
  ]),
];

/* ---------- How guests browse it: a few plain groups, then the menu's own categories ---------- */
export type MenuGroup = { label: string; image: string; categories: string[] };
const pic = (id: string) => `/images/services/${id}.webp`;
export const MENU_GROUPS: Record<Gender, MenuGroup[]> = {
  Women: [
    { label: "Hair", image: pic("w-balayage"), categories: ["Cut, Style & Care", "Hair Colour", "Hair Spa & Scalp", "Texture & Smoothing"] },
    { label: "Skin", image: pic("w-berry-cleanup"), categories: ["Facials & Masques", "Threading, Bleach & De-tan"] },
    { label: "Waxing", image: pic("w-wax-flavoured"), categories: ["Waxing"] },
    { label: "Hands & Nails", image: pic("w-nails"), categories: ["Hands & Feet", "Nails & Extensions"] },
    { label: "Body", image: pic("w-back-massage"), categories: ["Body Rituals"] },
    { label: "Makeup", image: pic("w-bridal"), categories: ["Makeup"] },
  ],
  Men: [
    { label: "Grooming", image: pic("m-shave"), categories: ["Cuts & Grooming"] },
    { label: "Hair", image: pic("m-styling"), categories: ["Hair Colour", "Hair Spa & Scalp", "Texture & Smoothing"] },
    { label: "Skin", image: pic("m-threading"), categories: ["Skin"] },
    { label: "Waxing", image: pic("m-wax-argan"), categories: ["Waxing"] },
    { label: "Hands & Feet", image: pic("m-blissful-mani"), categories: ["Hands & Feet"] },
    { label: "Makeup", image: pic("m-groom"), categories: ["Makeup"] },
  ],
};

/* ---------- Guide beside the menu ---------- */
export const HAIR_LENGTHS = [
  { title: "Up to neck", copy: "Hair ends at or above the neckline." },
  { title: "Up to shoulder", copy: "Hair falls to the shoulder line." },
  { title: "Up to midback", copy: "Hair falls below the shoulders to the middle of the back." },
  { title: "Up to waist", copy: "Hair reaches the waistline." },
];

/** visits in each series package */
export const SERIES = [6, 9, 12, 15];
