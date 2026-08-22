export const destinationFacts = [
  {
    kicker: "The horizon",
    title: "Long Beach opens west.",
    body: "TIEZA and the Department of Tourism describe Long Beach as an approximately 14.7-kilometre unbroken stretch of white-sand beach. Its length, broad outlook, and public coastal character give Dalisara its sense of distance and interval.",
  },
  {
    kicker: "The weather",
    title: "Conditions give the coast its rhythm.",
    body: "Rain, cloud, changing light, and variable sea conditions are part of the San Vicente context. Marine and shore activities change with weather, safety, and operating conditions.",
  },
  {
    kicker: "The journey",
    title: "Arrival takes time—and clear planning.",
    body: "Puerto Princesa remains the dependable planning gateway, followed by an overland journey shaped by traffic, road, and weather conditions. Current direct San Vicente air service must be checked before travel.",
  },
] as const;

export const transferOptions = [
  {
    title: "Puerto Princesa private transfer",
    price: "₱9,500 one way",
    detail: "For up to four guests in a pre-booked private air-conditioned vehicle.",
  },
  {
    title: "Larger private transfer",
    price: "₱13,500 one way",
    detail: "For five to eight guests travelling from Puerto Princesa.",
  },
  {
    title: "San Vicente pickup",
    price: "₱2,500 one way",
    detail: "Per vehicle when a guest reaches San Vicente Airport or an agreed Poblacion pickup point using currently available transport.",
  },
] as const;

export const accessStatus = {
  reviewed: "23 August 2026",
  gateway: "Puerto Princesa is the most reliable planning gateway for this concept.",
  road: "San Vicente LGU publishes approximate road journeys from Puerto Princesa of 2.5–4 hours, depending on transport and conditions.",
  air: "Cebu Pacific suspended Cebu–San Vicente flights effective 1 March 2026 until further notice. Direct San Vicente aviation is date-sensitive and must be verified before travel.",
} as const;
