import type { Accommodation } from "./types";
import { accommodationResultCopy } from "./accommodation-result-copy";
import { accommodationCanon } from "@/domain/booking/canon";
import type { AccommodationId } from "@/domain/booking/types";

function occupancyCopy(id: AccommodationId) {
  const stay = accommodationCanon[id];
  if (id === "pool-villa") return { standard: `${stay.standardOccupancy} adults`, maximum: `${stay.physicalMaximum} guests total; adults only` };
  if (id === "family-pool-villa") return { standard: `${stay.standardOccupancy} guests`, maximum: `${stay.physicalMaximum} guests total; maximum ${stay.maximumAdults} adults; up to ${stay.maximumChildren} children subject to bedding` };
  if (id === "dalisara-house") return { standard: `${stay.standardOccupancy} guests`, maximum: `${stay.physicalMaximum} guests total; maximum ${stay.maximumAdults} adults; up to ${stay.maximumChildren} children subject to bedding` };
  return { standard: `${stay.standardOccupancy} adults`, maximum: `${stay.physicalMaximum} guests total; maximum ${stay.maximumAdults} adults and ${stay.maximumChildren} child` };
}

export const accommodations: Accommodation[] = [
  {
    slug: "grove-pavilion",
    name: "Grove Pavilion",
    count: accommodationCanon["grove-pavilion"].inventory,
    size: 56,
    role: "The most private garden stay and Dalisara's entry accommodation.",
    summary: accommodationResultCopy["grove-pavilion"].summary,
    story: "The Grove Pavilion is not a lesser coastal room. Its value is the resort's calmest inward setting: a layered garden outlook, true sheltered outdoor living, and an arrival held in shade.",
    standardOccupancy: occupancyCopy("grove-pavilion").standard,
    maximumOccupancy: accommodationResultCopy["grove-pavilion"].maximumOccupancy,
    bedding: ["1 king bed", "Built-in daybed for 1 child", "Crib where permitted"],
    bath: ["Double vanity", "Enclosed rain shower", "Freestanding tub", "Separate WC"],
    outlook: "Layered grove and garden views",
    location: accommodationResultCopy["grove-pavilion"].location,
    outdoor: ["Covered terrace", "Daybed lounge", "Planted privacy"],
    amenities: ["Individual climate control", "Ceiling fan", "Filtered water", "Wi-Fi", "Blackout curtains"],
    accessibility: "One Grove Pavilion has a step-free entry, wider clearances, roll-in shower, grab bars, an accessible WC and basin layout, and an accessible terrace threshold.",
    rates: accommodationCanon["grove-pavilion"].rates,
    imageKey: "groveWalk",
  },
  {
    slug: "shore-pavilion",
    name: "Shore Pavilion",
    count: accommodationCanon["shore-pavilion"].inventory,
    size: 64,
    role: "Dalisara's primary coastal accommodation.",
    summary: accommodationResultCopy["shore-pavilion"].summary,
    story: "Large openings lead to a deep terrace, keeping coast, weather, and planting present without claiming ownership of the public shoreline. Views are sea-facing or coast-filtered depending on planting.",
    standardOccupancy: occupancyCopy("shore-pavilion").standard,
    maximumOccupancy: accommodationResultCopy["shore-pavilion"].maximumOccupancy,
    bedding: ["1 king bed", "Built-in daybed for 1 child", "Crib where permitted"],
    bath: ["Double vanity", "Walk-in rain shower", "Freestanding tub", "Private outdoor shower court"],
    outlook: "Sea-facing or coast-filtered",
    location: accommodationResultCopy["shore-pavilion"].location,
    outdoor: ["Deep covered terrace", "Outdoor lounge", "Short path toward the coastal access route"],
    amenities: ["Individual climate control", "Ceiling fan", "Filtered water", "Wi-Fi", "Blackout curtains"],
    rates: accommodationCanon["shore-pavilion"].rates,
    imageKey: "interior",
  },
  {
    slug: "pool-villa",
    name: "Pool Villa",
    count: accommodationCanon["pool-villa"].inventory,
    size: 86,
    role: "The highest-privacy one-bedroom category.",
    summary: accommodationResultCopy["pool-villa"].summary,
    story: "The bedroom and lounge open toward a shaded pool deck in the resort's quiet north-western garden. It is the only one-bedroom category with a private pool.",
    standardOccupancy: occupancyCopy("pool-villa").standard,
    maximumOccupancy: accommodationResultCopy["pool-villa"].maximumOccupancy,
    bedding: ["1 king bed", "No rollaway", "Children and infants are not accommodated"],
    bath: ["Double vanity", "Freestanding tub", "Walk-in rain shower", "Outdoor shower court"],
    outlook: "Filtered sea and coastal-garden views",
    location: accommodationResultCopy["pool-villa"].location,
    outdoor: ["Private plunge pool", "Covered lounge", "Sun deck"],
    amenities: ["Individual climate control", "Ceiling fan", "Filtered water", "Wi-Fi", "Expanded outdoor living"],
    rates: accommodationCanon["pool-villa"].rates,
    imageKey: "poolVilla",
  },
  {
    slug: "family-pool-villa",
    name: "Family Pool Villa",
    count: accommodationCanon["family-pool-villa"].inventory,
    size: 118,
    role: "The primary family and small-group accommodation.",
    summary: accommodationResultCopy["family-pool-villa"].summary,
    story: "Two bedrooms connect to a shared living and dining space that opens onto a shaded pool terrace. The Family Garden keeps restaurant and Main Pool access convenient without placing families at the social centre.",
    standardOccupancy: occupancyCopy("family-pool-villa").standard,
    maximumOccupancy: accommodationResultCopy["family-pool-villa"].maximumOccupancy,
    bedding: ["Primary bedroom: 1 king", "Second bedroom: 2 twins, joinable on request", "1 built-in child daybed", "Crib where permitted"],
    bath: ["Two en-suite bathrooms", "Walk-in showers", "Soaking tub in the primary bath"],
    outlook: "Private tropical garden with filtered coast or canopy views",
    location: accommodationResultCopy["family-pool-villa"].location,
    outdoor: ["Private family pool", "Shaded lounge", "Outdoor dining table", "Safety latches at pool-facing doors"],
    amenities: ["Shared living and dining", "Individual climate control", "Filtered water", "Wi-Fi", "Family equipment on request"],
    accessibility: "One Family Pool Villa has a step-free route, accessible primary bedroom and bath, wider circulation, and roll-in shower. Its private pool is not claimed as independently wheelchair accessible.",
    rates: accommodationCanon["family-pool-villa"].rates,
    imageKey: "familyPoolVilla",
  },
  {
    slug: "dalisara-house",
    name: "Dalisara House",
    count: accommodationCanon["dalisara-house"].inventory,
    size: 186,
    role: "The resort's flagship two-bedroom residence.",
    summary: accommodationResultCopy["dalisara-house"].summary,
    story: "Two Dalisara Houses sit as separated outer anchors rather than a private VIP compound. Each connects two bedroom suites to the resort's largest living and dining pavilion, pool, veranda, and garden.",
    standardOccupancy: occupancyCopy("dalisara-house").standard,
    maximumOccupancy: accommodationResultCopy["dalisara-house"].maximumOccupancy,
    bedding: ["Primary bedroom: 1 king", "Second bedroom: 1 king", "2 built-in child daybeds", "Crib where permitted"],
    bath: ["Two large en-suite bathrooms", "Walk-in rain showers and tubs", "Separate guest powder room"],
    outlook: "Broad coastal-garden and sea view",
    location: accommodationResultCopy["dalisara-house"].location,
    outdoor: ["Private pool", "Large covered veranda", "Outdoor dining", "Private garden"],
    amenities: ["Pantry and refreshment area", "Expanded minibar", "Long-stay storage", "Wi-Fi", "High-touch relaxed service"],
    rates: accommodationCanon["dalisara-house"].rates,
    imageKey: "dalisaraHouse",
  },
];

export function getAccommodation(slug: string) {
  return accommodations.find((accommodation) => accommodation.slug === slug);
}

export function formatPeso(value: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(value);
}
