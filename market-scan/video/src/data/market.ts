// The Veedu: market scan. Single source of truth for every number on screen.
// Edit a value here and every scene, formula and caption that uses it updates.
// status: verified = official/press source; secondary = research doc or third-party, unconfirmed; estimate = author model input.

export type Status = 'verified' | 'secondary' | 'estimate';

export type Fact = {
  id: string;
  label: string;
  value: number;
  unit: string;
  source: string;
  sourceUrl?: string;
  asOf: string;
  status: Status;
  note?: string;
};

const KT25 = 'Kerala Tourism Statistics 2025';
const KT25_URL =
  'https://www.keralatourism.org/tourismstatistics/tourists_statistics_202520260507114657.pdf';

export const facts = {
  // ---- Demand (verified) ----
  domesticVisits: { id: 'domesticVisits', label: 'Domestic tourist visits, 2025', value: 25_058_366, unit: 'visits', source: KT25, sourceUrl: KT25_URL, asOf: '2025', status: 'verified' },
  domesticGrowth: { id: 'domesticGrowth', label: 'Domestic growth vs 2024', value: 12.6, unit: '%', source: KT25, sourceUrl: KT25_URL, asOf: '2025', status: 'verified' },
  domesticVs2019: { id: 'domesticVs2019', label: 'Domestic vs 2019', value: 36, unit: '%', source: KT25, sourceUrl: KT25_URL, asOf: '2025', status: 'verified' },
  foreignVisits: { id: 'foreignVisits', label: 'Foreign tourist visits, 2025', value: 821_999, unit: 'visits', source: KT25, sourceUrl: KT25_URL, asOf: '2025', status: 'verified' },
  foreignGrowth: { id: 'foreignGrowth', label: 'Foreign growth vs 2024', value: 11.3, unit: '%', source: KT25, sourceUrl: KT25_URL, asOf: '2025', status: 'verified' },
  foreignVs2019: { id: 'foreignVs2019', label: 'Foreign visits below 2019 (1.19M)', value: 31, unit: '%', source: KT25, sourceUrl: KT25_URL, asOf: '2025', status: 'verified' },
  totalVisits: { id: 'totalVisits', label: 'Total visits, 2025 (record)', value: 25_880_365, unit: 'visits', source: KT25, sourceUrl: KT25_URL, asOf: '2025', status: 'verified' },
  receipts: { id: 'receipts', label: 'Tourism receipts, 2025', value: 50_702, unit: '₹ Cr', source: 'Kerala Tourism data via Gulf News', asOf: '2025', status: 'verified' },
  receiptsGrowth: { id: 'receiptsGrowth', label: 'Receipts growth', value: 12.5, unit: '%', source: 'Kerala Tourism data via Gulf News', asOf: '2025', status: 'verified' },
  ekmDomestic: { id: 'ekmDomestic', label: 'Ernakulam domestic visits (#2)', value: 4_429_899, unit: 'visits', source: 'Kerala Tourism / Onmanorama, Feb 2026', sourceUrl: 'https://www.onmanorama.com/news/kerala/2026/02/16/kerala-tourism-2025-record-tourists.html', asOf: '2025', status: 'verified' },
  idukkiDomestic: { id: 'idukkiDomestic', label: 'Idukki domestic visits (#1)', value: 4_679_800, unit: 'visits', source: 'Kerala Tourism / Onmanorama, Feb 2026', asOf: '2025', status: 'verified' },
  // CHANGED: was UNVERIFIED (~276,000); now confirmed in the official 2025 statistics report.
  ekmForeign: { id: 'ekmForeign', label: 'Ernakulam foreign visits (#1)', value: 276_096, unit: 'visits', source: KT25, sourceUrl: KT25_URL, asOf: '2025', status: 'verified' },
  gccVisitors: { id: 'gccVisitors', label: 'GCC visitors, 2025', value: 136_000, unit: 'visits', source: 'Gulf News citing state data', asOf: '2025', status: 'verified' },
  gccGrowth: { id: 'gccGrowth', label: 'GCC growth', value: 26, unit: '%', source: 'Gulf News citing state data', asOf: '2025', status: 'verified' },

  // ---- Homestay rules (verified) ----
  homestayMaxRooms: { id: 'homestayMaxRooms', label: 'Max rooms', value: 6, unit: 'rooms', source: 'Kerala Tourism homestay guidelines', sourceUrl: 'https://www.keralatourism.org/cls/homestays/guidelines.php', asOf: '2026', status: 'verified' },
  homestayGrades: { id: 'homestayGrades', label: 'Homestay classification grades', value: 3, unit: 'grades (Silver, Gold, Diamond)', source: 'Kerala Tourism homestay guidelines', sourceUrl: 'https://www.keralatourism.org/cls/homestays/guidelines.php', asOf: '2026', status: 'verified' },
  ownerOnSite: { id: 'ownerOnSite', label: 'Owner must live on site', value: 1, unit: 'rule', source: 'Kerala Tourism homestay guidelines', sourceUrl: 'https://www.keralatourism.org/cls/homestays/guidelines.php', asOf: '2026', status: 'verified' },
  homestayMaxBeds: { id: 'homestayMaxBeds', label: 'Max beds', value: 12, unit: 'beds', source: 'Kerala Tourism homestay guidelines', asOf: '2026', status: 'verified' },
  homestayFee: { id: 'homestayFee', label: 'Online application fee', value: 3_750, unit: '₹', source: 'Kerala Tourism homestay guidelines', asOf: '2026', status: 'verified' },
  homestayValidity: { id: 'homestayValidity', label: 'Classification validity', value: 3, unit: 'years', source: 'Kerala Tourism homestay guidelines', asOf: '2026', status: 'verified' },

  // ---- Supply and platforms (secondary unless noted) ----
  airbnbListings: { id: 'airbnbListings', label: 'Airbnb active listings, Kerala', value: 9_547, unit: 'listings', source: 'secondary research', asOf: 'late 2026', status: 'secondary', note: 'Not confirmed; no statewide count found.' },
  // CHANGED (approved at checkpoint): 37% → 27% and ₹6,272 → ₹5,860 (AirROI "Kerala average", 12 months to Oct 2026).
  airbnbOccupancy: { id: 'airbnbOccupancy', label: 'Airbnb occupancy, Kerala avg', value: 27, unit: '%', source: 'AirROI, 12 mo to Oct 2026', sourceUrl: 'https://www.airroi.com/airbnb-data/india/kerala', asOf: 'Oct 2026', status: 'secondary', note: 'Was 37% in research doc. AirROI market average is 24.8–27%. AirDNA district pages: 23–34%.' },
  airbnbAdr: { id: 'airbnbAdr', label: 'Airbnb ADR, Kerala avg', value: 5_860, unit: '₹/night', source: 'AirROI, 12 mo to Oct 2026', sourceUrl: 'https://www.airroi.com/airbnb-data/india/kerala', asOf: 'Oct 2026', status: 'secondary', note: 'Was ₹6,272 in research doc.' },
  // CHANGED: ~1,735 → "1,200–1,600" (Booking.com's own Kerala homestay pages showed 1,204 and 1,578 on different dates).
  bookingHomestaysLow: { id: 'bookingHomestaysLow', label: 'Booking.com "homestays" in Kerala (low)', value: 1_200, unit: 'properties', source: 'Booking.com Kerala homestay page', asOf: 'Dec 2026', status: 'secondary', note: 'Count varies by date; includes hotel-like units.' },
  bookingHomestaysHigh: { id: 'bookingHomestaysHigh', label: 'Booking.com "homestays" in Kerala (high)', value: 1_600, unit: 'properties', source: 'Booking.com Kerala homestay page', asOf: 'Dec 2026', status: 'secondary' },
  oyoKochi: { id: 'oyoKochi', label: 'OYO Home homestays, Kochi', value: 250, unit: 'homes', source: 'OYO Kochi homestays page (company claim)', sourceUrl: 'https://www.oyorooms.com/homestays-in-kochi/', asOf: 'undated', status: 'secondary' },
  classifiedHomestays: { id: 'classifiedHomestays', label: 'Classified homestays, Kerala', value: 1_800, unit: 'homestays', source: 'secondary research', asOf: '2026', status: 'secondary', note: 'No official statewide total found.' },
  totalHomestays: { id: 'totalHomestays', label: 'Homestays operating, Kerala (unofficial)', value: 6_000, unit: 'homestays', source: 'Onmanorama, Dec 2025 (unofficial data)', asOf: 'Dec 2025', status: 'secondary' },
  hatsCommittees: { id: 'hatsCommittees', label: 'Kerala HATS destination committees', value: 50, unit: 'committees (50+)', source: 'secondary research', asOf: '2025', status: 'secondary', note: 'Doc says 53, a 2025 blog says 58. Shown as "50+".' },

  // ---- Commissions (approx.) ----
  airbnbFee: { id: 'airbnbFee', label: 'Airbnb host-only fee', value: 15.5, unit: '%', source: 'Airbnb host-fee guides (Hostfully, PriceLabs), 2026', asOf: '2026', status: 'secondary' },
  bookingFee: { id: 'bookingFee', label: 'Booking.com commission, India', value: 15, unit: '%', source: 'Booking.com partner guides', asOf: '2026', status: 'secondary', note: 'Doc said 15–18%; sources put India near 15%, varies by contract.' },
  mmtFee: { id: 'mmtFee', label: 'MMT commission', value: 15, unit: '%', source: 'secondary research', asOf: '2026', status: 'secondary' },

  // ---- Model inputs (estimate) ----
  roomsPerHomestay: { id: 'roomsPerHomestay', label: 'Rooms per homestay', value: 3, unit: 'rooms', source: 'Author assumption (rules allow 1–6)', asOf: '2026', status: 'estimate' },
  avgNightly: { id: 'avgNightly', label: 'Typical homestay price', value: 4_000, unit: '₹/night', source: 'Midpoint of ₹3,000–6,000 (secondary research)', asOf: '2026', status: 'estimate' },
  somHosts: { id: 'somHosts', label: 'Year-1 hosts', value: 50, unit: 'hosts', source: 'Author plan', asOf: '2026', status: 'estimate' },
  somBookingsPerMonth: { id: 'somBookingsPerMonth', label: 'Bookings per host per month', value: 10, unit: 'bookings', source: 'Author plan', asOf: '2026', status: 'estimate' },
  takeRate: { id: 'takeRate', label: 'The Veedu take rate', value: 15, unit: '%', source: 'Author plan (validate 10–15%)', asOf: '2026', status: 'estimate' },
} satisfies Record<string, Fact>;

// ---- Derived sizing (recomputed from inputs; ₹ Cr) ----
const CR = 1e7;
const f = facts;
export const sizing = (() => {
  const tamSupply =
    (f.totalHomestays.value * f.roomsPerHomestay.value * 365 * (f.airbnbOccupancy.value / 100) * f.avgNightly.value) / CR;
  const tamAirbnb =
    (f.airbnbListings.value * 365 * (f.airbnbOccupancy.value / 100) * f.airbnbAdr.value) / CR;
  const tamLow = Math.min(tamSupply, tamAirbnb);
  const tamHigh = Math.max(tamSupply, tamAirbnb);
  const tamMid = (tamLow + tamHigh) / 2;
  const samShare = (f.ekmDomestic.value + f.ekmForeign.value) / f.totalVisits.value;
  const sam = tamMid * samShare;
  const somGbv = (f.somHosts.value * f.somBookingsPerMonth.value * f.avgNightly.value * 12) / CR;
  const somRevenueLakh = (somGbv * CR * (f.takeRate.value / 100)) / 1e5;
  return { tamSupply, tamAirbnb, tamLow, tamHigh, tamMid, samShare, sam, somGbv, somShareOfSam: somGbv / sam, somRevenueLakh };
})();
// With these inputs: tamSupply ≈ 710, tamAirbnb ≈ 551, SAM share ≈ 18.2%, SAM ≈ 115, SOM ≈ 2.4 Cr (≈2.1% of SAM), revenue ≈ ₹36 L.
// With the research-doc inputs (37%, ₹6,272): 972 / 809, SAM ≈ 162.

// Top foreign source markets, 2025 (share of foreign visits, %)
export const topForeign = [
  { label: "UK", value: 14.9 },
  { label: "USA", value: 13.1 },
  { label: "Oman", value: 7.9 },
  { label: "Germany", value: 6.0 },
  { label: "France", value: 5.7 },
];
export const topForeignSource = { source: KT25, status: "verified" as Status };

// Domestic share of visits (derived from verified figures)
export const domesticShare = (facts.domesticVisits.value / facts.totalVisits.value) * 100;

// ---- Formatting helpers ----
export const fmtInt = (n: number) => Math.round(n).toLocaleString("en-US");
export const fmtM = (n: number, d = 2) => `${(n / 1e6).toFixed(d)}M`;
export const fmtCr = (n: number) => `₹${fmtInt(n)} Cr`;
// Round sizing outputs sensibly: nearest 5 Cr below 1,000, nearest 10 above.
export const roundCr = (n: number) => (n >= 1000 ? Math.round(n / 10) * 10 : Math.round(n / 5) * 5);
export const pct = (n: number, d = 0) => `${n.toFixed(d)}%`;

// Source tag text for a fact
export const tagOf = (fact: Fact) =>
  fact.status === "secondary" && fact.source === "secondary research" ? "secondary research" : fact.source;
