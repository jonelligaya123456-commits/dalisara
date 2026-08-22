export const brand = {
  name: "Dalisara",
  pronunciation: "da-lee-SAR-ah",
  category: "Upper-luxury independent coastal retreat",
  coreIdea: "The Slower Measure",
  line: "The coast, at a slower measure.",
  promise: "Space to settle into the coast.",
  location: "San Vicente / Long Beach context, Palawan",
  scale: "32 accommodations",
} as const;

export const navigation = [
  { href: "/stays", label: "Stays" },
  { href: "/dining", label: "Dining" },
  { href: "/wellness", label: "Wellness" },
  { href: "/experiences", label: "Experiences" },
  { href: "/destination", label: "Destination" },
  { href: "/about", label: "Our place" },
] as const;

export const utilityNavigation = [
  { href: "/getting-here", label: "Getting here" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/policies", label: "FAQ & policies" },
  { href: "/contact", label: "Contact & reservations" },
] as const;
