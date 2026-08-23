import Image from "next/image";
import type { MediaAsset } from "@/content/types";

type ShoreFrameProps = {
  asset: MediaAsset;
  className: string;
  sizes: string;
  decorative?: boolean;
  priority?: boolean;
};

/**
 * A server-rendered image aperture for the isolated Shore prototype.
 * Route CSS owns each crop so repeated approved imagery behaves as spatial
 * framing rather than a generic gallery.
 */
export function ShoreFrame({
  asset,
  className,
  sizes,
  decorative = false,
  priority = false,
}: ShoreFrameProps) {
  return (
    <figure className={className} data-media-id={asset.id}>
      <Image
        src={asset.src}
        alt={decorative ? "" : asset.alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : "low"}
        quality={priority ? 75 : 60}
      />
    </figure>
  );
}
