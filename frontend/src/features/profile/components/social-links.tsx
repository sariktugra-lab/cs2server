import type { ComponentType, SVGProps } from "react";
import {
  DiscordIcon,
  InstagramIcon,
  SteamIcon,
  TwitchIcon,
  YoutubeIcon,
} from "@/components/common/brand-icons";
import { cn } from "@/lib/utils";
import type { SocialLinks as SocialLinksType, SocialPlatform } from "../types";

const META: Record<
  SocialPlatform,
  { icon: ComponentType<SVGProps<SVGSVGElement>>; label: string; hover: string }
> = {
  steam: { icon: SteamIcon, label: "Steam", hover: "hover:bg-[#1b2838] hover:text-white" },
  discord: { icon: DiscordIcon, label: "Discord", hover: "hover:bg-[#5865F2] hover:text-white" },
  instagram: { icon: InstagramIcon, label: "Instagram", hover: "hover:bg-[#E1306C] hover:text-white" },
  youtube: { icon: YoutubeIcon, label: "YouTube", hover: "hover:bg-[#FF0000] hover:text-white" },
  twitch: { icon: TwitchIcon, label: "Twitch", hover: "hover:bg-[#9146FF] hover:text-white" },
};

const ORDER: SocialPlatform[] = [
  "steam",
  "discord",
  "instagram",
  "youtube",
  "twitch",
];

export function SocialLinks({
  links,
  className,
}: {
  links: SocialLinksType;
  className?: string;
}) {
  const available = ORDER.filter((p) => links[p]);
  if (available.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {available.map((platform) => {
        const { icon: Icon, label, hover } = META[platform];
        return (
          <a
            key={platform}
            href={links[platform]}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className={cn(
              "grid size-9 place-items-center rounded-lg bg-background/60 text-muted-foreground ring-1 ring-border transition-colors",
              hover,
            )}
          >
            <Icon className="size-4.5" />
          </a>
        );
      })}
    </div>
  );
}
