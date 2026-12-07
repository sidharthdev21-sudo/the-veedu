// Voiceover script: one entry per scene. This drives scene timing (when no audio
// exists), the burned-in captions, voiceover/script.md and the .srt export.
// Numbers spoken here must match src/data/market.ts.

export type Ring = "Macro" | "Industry" | "Market" | "Customer" | "Competitors" | "Internal" | "So what";

export type SceneScript = {
  n: number;
  key: string;
  title: string;
  minSec: number; // minimum duration from the brief
  ring?: Ring;
  vo: string;
};

export const SCRIPT: SceneScript[] = [
  {
    n: 1, key: "hook", title: "Hook", minSec: 8,
    vo: "Twenty-five point nine million visits to Kerala last year. A record. Yet verified homestays are hard to find.",
  },
  {
    n: 2, key: "meet", title: "Meet The Veedu", minSec: 12,
    vo: "Meet The Veedu. Veedu means home in Malayalam. It is a homestay platform made only for Kerala: verified, owner-hosted homes, with local experiences built in.",
  },
  {
    n: 3, key: "roadmap", title: "The scanning roadmap", minSec: 10,
    vo: "Can this idea win? To find out, we scan from the outside in, from the big forces down to ourselves.",
  },
  {
    n: 4, key: "pulse", title: "Market pulse", minSec: 20, ring: "Market",
    vo: "Start with demand. Kerala had twenty-five million domestic visits in 2025, up almost thirteen percent. Foreign visits grew eleven percent, but remain below 2019. Tourism earned over fifty thousand crore. And Ernakulam, home to Kochi, is the gateway: second for Indian visitors, first for foreign ones.",
  },
  {
    n: 5, key: "season", title: "Seasonality", minSec: 14, ring: "Market",
    vo: "Demand follows the calendar. Winter is peak season. Indian families travel in April and May. In the monsoon, Gulf families arrive to escape the heat, and Ayurveda season begins.",
  },
  {
    n: 6, key: "sizing", title: "TAM / SAM / SOM", minSec: 28, ring: "Market",
    vo: "How big is the prize? Two methods give roughly five hundred and fifty to seven hundred crore rupees a year in bookings. Ernakulam is about eighteen percent of that, around one hundred and fifteen crore. A realistic first year is fifty hosts with ten bookings a month: two point four crore in bookings, about thirty-six lakh in revenue. So we win one dense cluster first.",
  },
  {
    n: 7, key: "pestel", title: "PESTEL + ETOP", minSec: 40, ring: "Macro",
    vo: "First, the big picture. Politically, the state classifies homestays and promotes responsible tourism, but runs no booking engine. Economically, spending is rising, and platforms take about fifteen percent from hosts. Socially, almost all visitors are domestic, and they want to live like a local. Technology helps: UPI is everywhere, and discovery happens on Reels and Maps. The threats are floods and landslides, and the legal side: homestay rules, tax and data privacy. Overall, the environment leans towards opportunity.",
  },
  {
    n: 8, key: "porter", title: "Porter's Five Forces", minSec: 32, ring: "Industry",
    vo: "Next, the industry. Building a listing site is easy; earning trust is hard. Travellers compare prices in seconds and switch at no cost. Hotels, houseboats, relatives and direct WhatsApp bookings are all substitutes. And the rivals are giants, though none of them specialise in Kerala. The industry is only moderately attractive, so we pick a niche.",
  },
  {
    n: 9, key: "customers", title: "Customers", minSec: 28, ring: "Customer",
    vo: "Who are we serving? Interstate families who want a safe, authentic stay on a budget. Gulf families escaping the summer heat. International explorers who want to live like a local. Young experience-seekers hunting for something worth posting. And on the other side, hosts who want steady bookings without losing their peace of mind.",
  },
  {
    n: 10, key: "landscape", title: "Competitive landscape", minSec: 18, ring: "Competitors",
    vo: "Who else is in the game? Global and Indian travel sites, premium villa brands, the government directory, host associations and travel agents. But no Kerala-only platform dominates. The real competitor is fragmentation: Instagram, WhatsApp and generic sites.",
  },
  {
    n: 11, key: "matrix", title: "Competitor matrix", minSec: 26, ring: "Competitors",
    vo: "Airbnb has the most Kerala listings, but many are whole apartments, not homes with a host. Booking.com and MakeMyTrip feel like hotel sites. The government portal has the official list, but you cannot book. Instagram is free, but offers no protection. The Veedu starts small, with about twenty curated homes, each one checked in person.",
  },
  {
    n: 12, key: "features", title: "Feature benchmark", minSec: 16, ring: "Competitors",
    vo: "Line up the features, and a gap appears. Nobody combines verified owner-hosted homes, Kerala curation and real booking in one place.",
  },
  {
    n: 13, key: "positioning", title: "Positioning map", minSec: 18, ring: "Competitors",
    vo: "Map the players, and the top-right corner is empty: Kerala-specialised, authentic and bookable. That is where The Veedu sits.",
  },
  {
    n: 14, key: "canvas", title: "Strategy canvas + ERRC", minSec: 26, ring: "Competitors",
    vo: "The big platforms win on reach and ease. The Veedu deliberately gives up breadth and brand, and raises what they ignore: verified homes, Kerala curation, local experiences and real help for hosts. We eliminate hotel clutter, reduce commission, raise trust, and create a Kerala certified homestay badge.",
  },
  {
    n: 15, key: "swot", title: "SWOT", minSec: 20, ring: "Internal",
    vo: "Now, the mirror. Strengths: a Kochi-based founder, a live prototype and a Kerala-only focus. Weaknesses: no inventory, no reviews and no brand yet. Opportunities: record demand, and thousands of hosts with no online presence. Threats: big platforms copying us, guests booking hosts directly, and the weather.",
  },
  {
    n: 16, key: "tows", title: "TOWS", minSec: 16, ring: "Internal",
    vo: "Crossing them gives four moves: launch certified homestays in Ernakulam, build a trust layer, prove demand with a WhatsApp concierge, and list only compliant homes, avoiding the hills in the first monsoon.",
  },
  {
    n: 17, key: "beachhead", title: "Right to win + beachhead", minSec: 16, ring: "So what",
    vo: "Our beachhead is the Ernakulam cluster: Kochi, Fort Kochi, Cherai and the islands, all close to the airport. Every home on The Veedu is owner-hosted and checked in person.",
  },
  {
    n: 18, key: "kpi", title: "KPI tree + Go/No-Go", minSec: 20, ring: "So what",
    vo: "How will we know it is working? Revenue is bookings, times booking value, times our take. Go ahead with fifty hosts and two hundred bookings within three months. With fewer than twenty hosts or fifty bookings, we pivot to a booking engine for hosts.",
  },
  {
    n: 19, key: "risks", title: "Key risks", minSec: 14, ring: "So what",
    vo: "The risks, and our answers. Few hosts: partner with host associations and waive early commissions. Weak demand: target interstate and Gulf families. Quality: visit every home.",
  },
  {
    n: 20, key: "outro", title: "Outro", minSec: 7,
    vo: "The Veedu. Your home in Kerala. See the live prototype at the link.",
  },
  { n: 21, key: "sources", title: "Sources", minSec: 6, vo: "" },
];

export const wordCount = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

// ---------------------------------------------------------------------------
// Reel cut (9:16, 60–90 s). Same numbers, shorter lines.
// ---------------------------------------------------------------------------
export const REEL_SCRIPT: SceneScript[] = [
  { n: 1, key: "r-hook", title: "Hook", minSec: 8,
    vo: "Twenty-five point nine million visits to Kerala last year. A record. Yet verified homestays are hard to find." },
  { n: 2, key: "r-pulse", title: "Market pulse", minSec: 12, ring: "Market",
    vo: "Demand is growing: twenty-five million domestic visits, and eight hundred thousand from abroad. Ernakulam, home to Kochi, is the gateway." },
  { n: 3, key: "r-sizing", title: "TAM / SAM / SOM", minSec: 14, ring: "Market",
    vo: "Kerala homestays are a five hundred and fifty to seven hundred crore market. Year one is small: two point four crore in bookings. So we win one cluster first." },
  { n: 4, key: "r-map", title: "Positioning map", minSec: 12, ring: "Competitors",
    vo: "Map the players, and one corner is empty: Kerala-only, authentic and bookable." },
  { n: 5, key: "r-canvas", title: "Strategy canvas", minSec: 12, ring: "Competitors",
    vo: "The Veedu gives up breadth to win on trust, Kerala curation, local experiences and real help for hosts." },
  { n: 6, key: "r-beach", title: "Beachhead", minSec: 11, ring: "So what",
    vo: "We start in Ernakulam: Kochi, Fort Kochi, Cherai and the islands. Every home is checked in person." },
  { n: 7, key: "r-cta", title: "CTA", minSec: 6, vo: "The Veedu. Your home in Kerala." },
];
