export const diningVenues = [
  {
    name: "The Shore Kitchen",
    type: "Main restaurant",
    description: "Contemporary Filipino coastal cooking grounded in Filipino techniques, seafood, vegetables, rice, grilled foods, broths, and fresh and sour flavours.",
    hours: ["Breakfast 6:30 AM–10:30 AM", "Lunch 12:00 PM–3:00 PM", "Dinner 6:00 PM–10:00 PM"],
    note: "Breakfast is included in every stay. Vegetarian, vegan, common-allergen, and child-friendly requests are supported where practical; guests with medical dietary needs should discuss the exact requirements before dining.",
  },
  {
    name: "Canopy Bar",
    type: "Sunset bar and lounge",
    description: "Quietly social rather than nightlife-driven, with small plates, a compact evening menu, cocktails, zero-proof drinks, wine, beer, and coffee or tea.",
    hours: ["Daily 3:00 PM–11:00 PM"],
    note: "The room stays quietly social through late afternoon and after dinner, closing at 11:00 PM.",
  },
  {
    name: "Garden Table",
    type: "Private dining experience",
    description: "A set menu for two to eight guests, drawn from The Shore Kitchen's culinary language for celebrations and quiet dinners.",
    hours: ["Reservation required"],
    note: "The private set menu follows The Shore Kitchen's culinary language in a garden or coastal-edge setting.",
  },
  {
    name: "In-villa dining",
    type: "Reduced all-day menu",
    description: "A reliable menu for breakfast alternatives, quiet lunches, child-friendly evenings, and guests who prefer their accommodation.",
    hours: ["Daily 7:00 AM–10:00 PM"],
    note: "Service runs from 7:00 AM to 10:00 PM with a focused menu designed for reliable delivery.",
  },
] as const;

export const wellnessSpaces = [
  {
    name: "Wellness House",
    detail: "Four treatment rooms, a quiet relaxation lounge, sheltered garden court, and changing and shower facilities.",
  },
  {
    name: "Movement Pavilion",
    detail: "An open-sided, sheltered space for yoga, mobility, stretching, meditation, and small group movement sessions.",
  },
  {
    name: "Fitness room",
    detail: "A compact climate-controlled room with cardio equipment, free weights, a bench, mats, and mobility equipment.",
  },
] as const;

export const experiences = [
  { name: "First Light Paddle", duration: "60–90 minutes", kind: "Small-group", detail: "A guided kayak or stand-up paddle close to shore when conditions permit.", condition: "Reschedule, alternative experience credit, or fictional refund when conditions change." },
  { name: "Reef Morning", duration: "Half day", kind: "Shared or private", detail: "Guided snorkeling coordinated with an appropriately licensed operator at suitable sites.", condition: "Briefings protect the reef; suitable sites and wildlife sightings vary with conditions." },
  { name: "Island Day", duration: "Half or full day", kind: "Private", detail: "A private boat excursion with stops selected according to safe operating conditions.", condition: "Stops use suitable public destinations and change with sea and weather conditions." },
  { name: "Long Beach Cycle", duration: "Conditions-led", kind: "Guided or lightly guided", detail: "Slow land-based exploration using suitable public road, access, and coastal sections.", condition: "The route adapts to weather and the safe sections available that day." },
  { name: "Dalisara Kitchen Session", duration: "Small group", kind: "Hosted", detail: "A limited set of dishes or techniques connected to The Shore Kitchen's culinary language.", condition: "The session stays focused on the kitchen's own menu and techniques." },
  { name: "Shore Picnic", duration: "Flexible", kind: "Private", detail: "A prepared meal for couples or families at a suitable garden or upper-beach-edge setting.", condition: "Location changes with weather, tide, and operating conditions." },
] as const;
