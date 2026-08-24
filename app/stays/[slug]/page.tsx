import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { accommodations, getAccommodation } from "@/content/accommodations";
import { AccommodationFamily } from "@/components/accommodations/AccommodationFamily";
import { SiteShell } from "@/components/SiteShell";
import { ShorePavilion } from "@/components/shore/ShorePavilion";

type DetailPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return accommodations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const stay = getAccommodation(slug);
  return stay
    ? { title: stay.name, description: `${stay.name}: ${stay.summary} Fictional Dalisara accommodation concept.` }
    : { title: "Accommodation not found" };
}

export default async function AccommodationDetailPage({ params }: DetailPageProps) {
  const { slug } = await params;
  const stay = getAccommodation(slug);
  if (!stay) notFound();

  if (stay.slug === "shore-pavilion") {
    return <SiteShell active="/stays"><ShorePavilion shore={stay} /></SiteShell>;
  }

  return <SiteShell active="/stays"><AccommodationFamily stay={stay} /></SiteShell>;
}
