import Image from "next/image";
import { cn } from "@/lib/utils";

const images = {
  before: { src: "/studio/frame-0.webp", alt: "The spare corner before the makeover" },
  reveal: { src: "/studio/frame-9.webp", alt: "The finished filming corner in warm light" },
  sound: { src: "/studio/frame-28.webp", alt: "Close-up of the microphone at the desk" },
};

export function StudioFrame({
  frame,
  sizes,
  className,
  eager = false,
  decorative = false,
}: {
  frame: keyof typeof images;
  sizes: string;
  className?: string;
  eager?: boolean;
  decorative?: boolean;
}) {
  const { src, alt } = images[frame];
  return (
    <div className={cn("relative isolate overflow-hidden bg-secondary", className)}>
      <Image src={src} alt={decorative ? "" : alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover" />
    </div>
  );
}
