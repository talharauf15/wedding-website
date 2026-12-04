// Replace the marked copy and add local images in public/images before sharing.
export const wedding = {
  bride: "Rameen Anjum", groom: "Jhanzaib Ali", monogram: "R & J",
  brideParents: "Mr. & Mrs. Tahir Hussain", groomParents: "Mr. & Mrs. Anwar Baig",
  // The wedding day is the Baraat — keep in step with events[1].
  date: "16 January 2027", dateNumeric: "16 · 01 · 2027", weekday: "Saturday",
  city: "Faisalabad", target: "2027-01-16T11:30:00+05:00",
  story: "[A short introduction to the couple, how they met, and the journey that brought their families together.]",
  // The closing section adds the "#" and separates them with a gold diamond.
  hashtags: ["RameenFindsHerJhanzaib", "RamZaib"],
};
export const events = [
  { id: "mehndi", name: "Mehndi & Nikkah", day: "Thursday", date: "14 January 2027", short: "Thu 14 Jan", time: "5:00 PM", dress: "White eastern traditional with shawl or chadar", description: "The nikkah is performed, followed by an evening of colour, candlelight, and celebration with our loved ones.", photo: "Mehndi florals, marigold & candlelight", venue: "Bride's Home", address: "House # P91, Street # 5, Qasimabad, Jhang Road", mapQuery: "31.412519,73.066630", schedule: [["5:00 PM", "Guest Arrival", ""], ["5:30 PM", "Nikkah Ceremony", ""], ["6:30 PM", "Mehndi Celebration", ""], ["8:00 PM", "Dinner", ""], ["9:30 PM", "Closing", ""]] },
  { id: "baraat", name: "Baraat", day: "Saturday", date: "16 January 2027", short: "Sat 16 Jan", time: "11:30 AM – 4:00 PM", dress: "Eastern traditional with waistcoat", description: "The baraat arrives, and the day closes with lunch and rukhsati.", photo: "Baraat arrival, arched entrance, evening light", venue: "Defense Paradise Marquee & Marriage Hall", address: "Eden Villas, Risalewala Rd", mapQuery: "31.3800113,73.043715", schedule: [["11:30 AM", "Guest Arrival", ""], ["12:00 PM", "Baraat Arrival", ""], ["1:30 PM", "Lunch", ""], ["3:30 PM", "Rukhsati", ""]] },
  { id: "walima", name: "Walima", day: "Sunday", date: "17 January 2027", short: "Sun 17 Jan", time: "11:30 AM – 4:00 PM", dress: "Formal western suit", description: "Join our families for an afternoon of gratitude, warm wishes, and lunch.", photo: "Walima table setting, white roses", venue: "Al Fazal Royal Marquee", address: "Samundari Road", city: "Gojra", mapQuery: "31.13235351166824,72.73714112883572", schedule: [["11:30 AM", "Guest Arrival", ""], ["12:00 PM", "Couple Entrance", ""], ["1:00 PM", "Lunch", ""], ["4:00 PM", "Closing", ""]] },
];
// Our Story rail. A repeated year is printed once — see page.tsx.
export const milestones = [
  { year: "2022", title: "Our Families Met", note: "1 August 2022" },
  { year: "2022", title: "Engagement", note: "2 September 2022" },
  { year: "2027", title: "Forever Begins", note: `${wedding.date}, ${wedding.city}` },
];
// The bride's side. Add or remove people freely — both layouts reflow to any
// count. A group where nobody has `src` renders as a names-only list; give any
// of them a photo and the whole group becomes a portrait grid instead.
type PartyMember = { name: string; role?: string; alt?: string; src?: string; position?: string; zoom?: number };
export const brideParty: { label: string; people: PartyMember[] }[] = [
  {
    label: "Bridesmaids",
    people: [
      { name: "Anna" }, { name: "Leena" }, { name: "Noor" }, { name: "Illaf" },
      { name: "Aliha" }, { name: "Fiza" }, { name: "Fatima" }, { name: "Noor e Sehar" },
      { name: "Adan" }, { name: "Falak" }, { name: "Ilma" }, { name: "Afifa" },
      { name: "Shafaq" }, { name: "Ayesha" }, { name: "Areesha" }, { name: "Areeba" },
      { name: "Eshaal" }, { name: "Zunaira" }, { name: "Fariha" }, { name: "Maryam" },
    ],
  },
  {
    label: "Bride’s Men",
    people: [
      { name: "Mohyudin" }, { name: "Asad" }, { name: "Ahmed" }, { name: "Talha" },
      { name: "Haris" }, { name: "Basit" }, { name: "Dayan" }, { name: "Tayyab" },
      { name: "Sufyaan" }, { name: "Abdulrehman" }, { name: "Abu Herrera" }, { name: "Hassan" },
      { name: "Ibrahim" }, { name: "Hamza" }, { name: "Zaeem" }, { name: "Daood" },
      { name: "Abdullah" },
    ],
  },
];

// Scripture. Have the Arabic confirmed by your families / whoever leads the
// nikkah before sharing the site — DESIGN-SPEC §1 keeps this their choice.
// Arabic renders in Amiri, RTL, line-height 1.9+, letter-spacing exactly 0.
export const verses = {
  invitation: {
    arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    translation: "And among His signs is that He created for you mates from among yourselves, that you may find tranquillity in them; and He has placed between you affection and mercy.",
    source: "Surah Ar-Rum 30:21",
  },
};

// RSVP goes to WhatsApp. `whatsapp` is a full international number, digits only,
// no "+" and no spaces (e.g. 923001234567). While it is empty the section shows
// a marked placeholder instead of a broken link.
export const rsvp = {
  // Add as many contacts as you like; entries with an empty number are hidden.
  contacts: [{ label: "Bride’s Side", whatsapp: "923422362713" }, { label: "Groom’s Side", whatsapp: "" }],
  by: "[RSVP by date]",
  message: `Assalam-o-Alaikum! This is [your name]. I would love to confirm my attendance at the wedding of ${wedding.bride} and ${wedding.groom}, ${wedding.date}, In sha Allah.`,
};

export const navigation =[["hero", "Home"], ["invitation", "Invitation"], ["story", "Our Story"], ["events", "Events"], ["party", "Bride’s Side"], ["schedule", "Schedule"], ["venue", "Venue"], ["rsvp", "RSVP"]];
// `position` is optional object-position ("50% 70%" shows more of the lower
// image). These arch crops are tight, so it controls what actually survives.
export const photos: Record<string, { src: string; alt: string; position?: string; zoom?: number }> = {
  hero: { src: "", alt: "Couple, vertical crop, warm evening light" },
  // alt describes the actual photograph, not the shot brief it replaced.
  mehndi: { src: "/images/mehndi.jpg", alt: "Mehndi stage — marigold strings, pink and orange drapes, a neon Mehndi sign and dhol" },
  baraat: { src: "/images/barat_stage.jpg", alt: "Baraat stage in candlelight — chandeliers, crystal strands and red and white florals", position: "50% 62%" },
  walima: { src: "/images/walima_stage.jpg", alt: "Walima stage — white roses, hanging greenery and chandeliers above cream seating" },
  bride: { src: "", alt: "Bride with her family" }, groom: { src: "/images/groom_parent.jpg", alt: "Groom with his family" },
  venueMehndi: { src: "", alt: "Mehndi venue and courtyard" }, venueBaraat: { src: "", alt: "Baraat venue exterior at dusk" }, venueWalima: { src: "", alt: "Walima reception venue" },
  closing: { src: "", alt: "Faisalabad architecture in the evening light" },
};
