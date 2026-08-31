export const faqGroups = [
  {
    title: "Stay planning",
    items: [
      { question: "What time are check-in and check-out?", answer: "Check-in is at 3:00 PM and check-out is at 12:00 noon. Early check-in and late check-out are not guaranteed." },
      { question: "What is included in the nightly rate?", answer: "Every stay includes accommodation, daily breakfast at The Shore Kitchen, Wi-Fi, refillable drinking water, an arrival welcome drink, scheduled group yoga or mobility, standard kayaks or SUPs when conditions permit, Main Pool and fitness access, daily housekeeping, and evening turndown." },
      { question: "Are rates all-in?", answer: "Yes. Published accommodation rates are mandatory all-in nightly prices. The simulation does not append arbitrary VAT, service, resort, destination, or mandatory surcharges. Optional services and applicable child supplements remain separate." },
      { question: "Can one booking include several accommodations?", answer: "No. One simulated reservation covers exactly one accommodation. Parties requiring more than one accommodation are directed to the non-delivering Contact & Reservations route." },
    ],
  },
  {
    title: "Minimum stays and seasons",
    items: [
      { question: "What are the minimum stays?", answer: "Green Season check-ins require two nights; High Season check-ins require three nights; Festive Season check-ins require five nights. Any stay containing a Festive night requires at least five nights, regardless of check-in season." },
      { question: "How are cross-season stays priced?", answer: "Each stay night uses the season containing that calendar night. The check-out date is not a stay night. A stay moving from Green to High Season therefore combines the relevant nightly rates." },
      { question: "How long can an online stay be?", answer: "The simulated booking journey supports stays up to 14 nights. Longer stays are directed to the non-delivering Contact & Reservations path." },
    ],
  },
  {
    title: "Changes and cancellation",
    items: [
      { question: "What are the Flexible cancellation terms?", answer: "For Flexible and Stay Longer rates, the cancellation boundary is the resort-local check-in date minus 14 calendar days. Cancellation on or before that date receives a full fictional refund; cancellation after that date is non-refundable." },
      { question: "Can Advance Purchase stays change?", answer: "No. Advance Purchase gives a 15% accommodation-subtotal discount, is notionally prepaid in full, is non-refundable, and permits no date changes." },
      { question: "Is a payment taken?", answer: "No. All deposits, balances, refunds, and totals belong to a fictional business model inside a portfolio simulation. Card and payment information are not collected." },
    ],
  },
  {
    title: "Families, access, and conditions",
    items: [
      { question: "Are children welcome?", answer: "Children are accommodated in Grove Pavilions, Shore Pavilions, Family Pool Villas, and Dalisara Houses within their approved occupancy and bedding rules. Pool Villas are adults only." },
      { question: "Is the beach wheelchair accessible?", answer: "A firm boardwalk reaches the upper beach and a beach wheelchair is available with staff assistance. Soft sand and sea entry remain natural barriers; independent access across all sand or into the sea is not promised." },
      { question: "Are sea experiences guaranteed?", answer: "No. Marine and shore experiences depend on weather, safety, water conditions, and operator availability. Wildlife sightings are never guaranteed." },
      { question: "Are pets accepted?", answer: "Pets are not accepted as a standard service. Guests travelling with a trained service animal require advance coordination." },
    ],
  },
] as const;

export const policyGroups = [
  {
    id: "stay-timing",
    number: "01",
    title: "Stay timing",
    summary: "Arrival, departure, and minimum-stay rules are checked before an accommodation can be selected.",
    terms: [
      { label: "Check-in", value: "3:00 PM" },
      { label: "Check-out", value: "12:00 noon" },
      { label: "Maximum online stay", value: "14 nights" },
      { label: "Reservation scope", value: "One accommodation" },
    ],
    details: [
      "Green Season check-ins require two nights; High Season check-ins require three nights; Festive Season check-ins require five nights.",
      "If any stay night falls within Festive Season, the reservation must be at least five nights, regardless of check-in season.",
      "Early check-in and late check-out are not guaranteed.",
      "Longer stays or parties requiring several accommodations are directed to the non-delivering Contact & Reservations path.",
    ],
  },
  {
    id: "rates",
    number: "02",
    title: "Rates and seasons",
    summary: "Published accommodation prices are mandatory all-in nightly rates in Philippine pesos.",
    terms: [
      { label: "Green Season", value: "1 Jun–31 Oct" },
      { label: "High Season", value: "1 Nov–19 Dec · 6 Jan–31 May" },
      { label: "Festive Season", value: "20 Dec–5 Jan" },
      { label: "Pricing method", value: "Each stay night" },
    ],
    details: [
      "Every stay night uses the rate for the season containing that calendar night; the check-out date is not a stay night.",
      "Mandatory fictional taxes and service charges are already included. No arbitrary VAT, service, resort, destination, or mandatory surcharge is added later.",
      "Optional services and applicable child supplements remain separate and are shown before simulated completion.",
      "Accommodation, breakfast, Wi-Fi, refillable drinking water, a welcome drink, scheduled group movement, standard non-motorised water equipment when conditions permit, Main Pool and fitness access, housekeeping, and turndown are included.",
    ],
  },
  {
    id: "rate-plans",
    number: "03",
    title: "Rate plans and payment model",
    summary: "Discounts apply only to the accommodation subtotal; every payment amount remains fictional.",
    terms: [
      { label: "Flexible", value: "No discount · 50% fictional deposit" },
      { label: "Advance Purchase", value: "15% accommodation discount · fictional prepayment" },
      { label: "Stay Longer", value: "10% accommodation discount · 5+ nights" },
    ],
    details: [
      "Rate-plan discounts do not stack and do not reduce child supplements or optional add-ons.",
      "Flexible and Stay Longer use a 50% fictional deposit with the remaining 50% due on the cancellation-boundary date.",
      "Advance Purchase is notionally prepaid in full, non-refundable, and permits no date changes.",
      "No card or payment information is requested or processed anywhere in this portfolio simulation.",
    ],
  },
  {
    id: "changes",
    number: "04",
    title: "Changes and cancellation",
    summary: "Flexible and Stay Longer use one date-only boundary: 14 calendar days before resort-local check-in.",
    terms: [
      { label: "Time basis", value: "Asia/Manila calendar date" },
      { label: "On or before boundary", value: "Full fictional refund" },
      { label: "After boundary", value: "Non-refundable" },
    ],
    details: [
      "Eligible date changes made on or before the boundary have no change fee, but new dates remain subject to availability, occupancy, minimum-stay rules, the Festive overlay, and recalculated seasonal pricing.",
      "A later change request is treated as cancellation of the original non-refundable stay followed by a new booking attempt.",
      "A no-show without a qualifying cancellation makes the final reservation total non-refundable.",
      "Early departure does not refund unused accommodation nights or already committed child supplements and booking add-ons.",
    ],
  },
  {
    id: "families",
    number: "05",
    title: "Families, occupancy, and bedding",
    summary: "Availability is shown only when the party fits the category's approved capacity and bedding.",
    terms: [
      { label: "Infant", value: "0–2" },
      { label: "Child", value: "3–12" },
      { label: "Adult", value: "13+" },
      { label: "Child supplement", value: "₱2,500 per chargeable child per night" },
    ],
    details: [
      "Grove Pavilions, Shore Pavilions, Family Pool Villas, and Dalisara Houses accommodate children within their category rules. Pool Villas are adults only.",
      "Infants count toward physical occupancy but do not incur the child supplement; a complimentary crib never increases a category's capacity.",
      "No rollaway or extra adult bed is offered. Only approved built-in child daybeds and permitted cribs support additional sleeping arrangements.",
      "Pets are not accepted as a standard service. Travel with a trained service animal requires advance coordination.",
    ],
  },
  {
    id: "transfers-conditions",
    number: "06",
    title: "Transfers and coastal conditions",
    summary: "Transfers are optional and sea-based plans remain conditional.",
    terms: [
      { label: "Puerto Princesa · up to 4", value: "₱9,500 one way" },
      { label: "Puerto Princesa · 5–8", value: "₱13,500 one way" },
      { label: "San Vicente pickup", value: "₱2,500 one way per vehicle" },
    ],
    details: [
      "Standard transfer vehicles are not automatically described as wheelchair accessible; an appropriate vehicle requires advance coordination.",
      "Marine and shore experiences depend on weather, safety, water conditions, and operator availability.",
      "Wildlife sightings are never guaranteed.",
      "If Dalisara notionally cancels an experience because of conditions, its fictional price is refunded or credited in full.",
    ],
  },
] as const;
