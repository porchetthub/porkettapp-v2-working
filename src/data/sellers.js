export const sellers = [
  {
    id: "porchetta-campli-001",
    name: "Porchetta Italica - Campli",
    type: "camioncino",
    category: "porchetta_tradizionale",
    address: "Piazza Vittorio Emanuele II, Campli (TE)",
    coordinates: { lat: 42.7275, lng: 13.6864 },
    province: "Teramo",
    comune: "Campli",
    phone: "+39 0861 123456",
    email: "porchetta.campli@example.it",
    website: "https://www.sagradellaporchetta.it",
    instagram: "@porchetta_campli",
    facebook: "Porchetta Campli Ufficiale",
    whatsapp: "+39 333 1234567",
    piva: "IT01234567890",
    rea: "TE-123456",
    cameraCommercio: "Registrata presso CCIAA Teramo",
    licenseType: "Commercio su area pubblica - Bando 2023",
    licenseNumber: "BANDO-AP-2023-045",
    licenseExpiry: "2025-12-31",
    hygieneCert: "HACCP - Regione Abruzzo",
    openingHours: {
      mon: "08:00-14:00",
      tue: "08:00-14:00",
      wed: "08:00-14:00",
      thu: "08:00-14:00",
      fri: "08:00-14:00",
      sat: "07:00-15:00",
      sun: "07:00-13:00"
    },
    specialties: ["Porchetta di Campli", "Arrosticini", "Pepperoncini sott'olio", "Pane casereccio"],
    priceRange: { min: 4.50, max: 12.00, currency: "EUR" },
    menu: [
      { id: "m1", name: "Panino con Porchetta", price: 4.50, description: "Pane casereccio, porchetta di maiale locale, crosta croccante", bestseller: true },
      { id: "m2", name: "Porchetta al Kg", price: 18.00, description: "Porchetta intera da asporto, cotta a legna", bestseller: true },
      { id: "m3", name: "Arrosticini (10 pz)", price: 8.00, description: "Carne ovina locale, cotta su brace", bestseller: false },
      { id: "m4", name: "Porchetta + Arrosticini", price: 11.00, description: "Combo speciale Abruzzo", bestseller: true },
      { id: "m5", name: "Porchetta Supremo", price: 12.00, description: "Porchetta, fegatini, crosta extra, pane caldo", bestseller: false },
      { id: "m6", name: "Porchetta per Eventi", price: 150.00, description: "Porchetta intera per feste (min 10 persone)", bestseller: false }
    ],
    upselling: [
      { id: "u1", name: "Vino Montepulciano d'Abruzzo", price: 8.00, description: "Bottiglia 0.75L - abbinamento perfetto", type: "drink" },
      { id: "u2", name: "Patatine fritte artigianali", price: 3.50, description: "Patate locali, olio EVO", type: "side" },
      { id: "u3", name: "Salsa piccante artigianale", price: 1.50, description: "Peperoncino locale", type: "sauce" },
      { id: "u4", name: "Dolce della casa", price: 3.00, description: "Torta di ricotta e visciole", type: "dessert" },
      { id: "u5", name: "Kit Porchetta a casa", price: 25.00, description: "Porchetta 500g + pane + salse", type: "kit" },
      { id: "u6", name: "Porchetta Party Pack", price: 45.00, description: "Porchetta 1kg + arrosticini 20pz + pane + salse", type: "kit" }
    ],
    reviews: [
      { id: "r1", user: "Marco R.", rating: 5, date: "2025-04-15", text: "La miglior porchetta d'Abruzzo! Crosta croccante e carne succosa.", source: "Google Maps", verified: true },
      { id: "r2", user: "Laura B.", rating: 5, date: "2025-04-10", text: "Sono venuta appositamente dalla Sagra. Da non perdere!", source: "TripAdvisor", verified: true },
      { id: "r3", user: "Giuseppe T.", rating: 4, date: "2025-03-28", text: "Ottima qualita, prezzi onesti. Consiglio il combo.", source: "Google Maps", verified: true },
      { id: "r4", user: "Anna M.", rating: 5, date: "2025-03-15", text: "Il camioncino e sempre pulito e ordinato. Bravi!", source: "Facebook", verified: false },
      { id: "r5", user: "Roberto C.", rating: 4, date: "2025-02-20", text: "Porchetta eccellente, un po' di coda il sabato.", source: "Yelp", verified: true }
    ],
    images: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800"
    ],
    badges: ["Top Rated", "Sagra della Porchetta", "Tradizione dal 1500"],
    isOpen: true,
    lastUpdated: "2025-04-20"
  }
];

export const publicTenders = [
  {
    id: "bando-2024-ch-001",
    title: "Concessione aree per esercizi commerciali itineranti",
    comune: "Chieti",
    province: "Chieti",
    publicationDate: "2024-05-10",
    expiryDate: "2024-07-10",
    status: "aperto",
    availableSpots: 3,
    assignedSpots: 1,
    requirements: [
      "Iscrizione REA",
      "Certificato HACCP",
      "Assicurazione RC",
      "Visura camerale"
    ],
    fees: {
      annualFee: 400,
      deposit: 800,
      currency: "EUR"
    },
    locations: [
      "Corso Marrucino",
      "Piazza Valignani",
      "Villa Comunale"
    ],
    documentUrl: "https://www.comune.chieti.it/bandi/2024/commercio-itinerante"
  }
];

export const categories = [
  { id: "all", name: "Tutti", icon: "🐷" },
  { id: "porchetta_tradizionale", name: "Tradizionale", icon: "🔥" },
  { id: "porchetta_moderna", name: "Gourmet", icon: "⭐" },
  { id: "porchetta_mare", name: "Mare", icon: "🌊" },
  { id: "porchetta_montagna", name: "Montagna", icon: "🏔️" }
];

export const provinces = [
  { id: "all", name: "Tutta la Regione" },
  { id: "L'Aquila", name: "L'Aquila" },
  { id: "Pescara", name: "Pescara" },
  { id: "Chieti", name: "Chieti" },
  { id: "Teramo", name: "Teramo" }
];

export const aggregateStats = {
  totalSellers: 1,
  totalReviews: 5,
  averageRating: 4.6,
  totalProvinces: 4,
  activeTenders: 1,
  totalMenuItems: 6,
  totalUpsellItems: 6
};
