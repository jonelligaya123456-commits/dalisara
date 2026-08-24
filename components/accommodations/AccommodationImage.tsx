import Image from "next/image";
import { mediaAssets } from "@/content/media";
import styles from "./AccommodationFamily.module.css";

type AccommodationImageProps = {
  asset: keyof typeof mediaAssets;
  className: string;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
};

export function AccommodationImage({
  asset,
  className,
  sizes,
  priority = false,
  decorative = false,
}: AccommodationImageProps) {
  const media = mediaAssets[asset];

  return (
    <figure
      className={`${styles.image} ${className}`}
      data-accommodation-media
      data-media-id={media.id}
    >
      <Image
        src={media.src}
        alt={decorative ? "" : media.alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        quality={priority ? 65 : 60}
      />
    </figure>
  );
}
