import Image from "next/image";
import { cn } from "@/lib/utils";

export const publishingPlatforms = [
  { id: "youtube", name: "YouTube", detail: "Shorts first, then full-length videos", stage: "pilot" },
  { id: "instagram", name: "Instagram", detail: "Reels first, then feed posts", stage: "pilot" },
  { id: "facebook", name: "Facebook", detail: "Reels for connected Facebook Pages", stage: "planned" },
  { id: "linkedin", name: "LinkedIn", detail: "Posts with tailored copy and media", stage: "planned" },
  { id: "x", name: "X", detail: "Posts and eligible video clips", stage: "planned" },
] as const;

type PlatformId = (typeof publishingPlatforms)[number]["id"];

export function PlatformMark({ platform, className }: { platform: PlatformId; className?: string }) {
  return (
    <Image
      src={`/platforms/${platform}.svg`}
      alt=""
      width={24}
      height={24}
      unoptimized
      className={cn("size-6 shrink-0 object-contain", className)}
    />
  );
}
