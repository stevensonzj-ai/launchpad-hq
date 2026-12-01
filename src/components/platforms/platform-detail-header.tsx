import { ExternalLink } from "lucide-react";
import { OutboundLink } from "@/components/analytics/outbound-link";
import { FavoriteButton } from "@/components/platforms/favorite-button";
import { PlatformLogo } from "@/components/platforms/platform-logo";
import { AffiliateDisclosure } from "@/components/sponsors/affiliate-disclosure";
import type { AffiliateLink } from "@/data/affiliates";

export type PlatformOpenCta = {
  slug: string;
  name: string;
  officialHref?: string;
  affiliate?: AffiliateLink;
};

/** Affiliate href wins, same rule as the header button. */
export function platformCtaHref(cta: PlatformOpenCta): string | undefined {
  return cta.affiliate?.href ?? cta.officialHref;
}

/**
 * The header "Open {name}" control. The redesign strip uses this same
 * component so affiliate rel, analytics surface, and label cannot drift.
 */
export function PlatformOpenLink({
  slug,
  name,
  href,
  affiliate,
}: {
  slug: string;
  name: string;
  href: string;
  affiliate?: AffiliateLink;
}) {
  return (
    <OutboundLink
      href={href}
      platform={slug}
      surface="platform_cta"
      target="_blank"
      rel={affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"}
      className="lp-button"
    >
      Open {name} <ExternalLink className="h-4 w-4 shrink-0" />
    </OutboundLink>
  );
}

type PlatformDetailHeaderProps = {
  slug: string;
  name: string;
  company?: string | null;
  logoUrl?: string | null;
  officialHref?: string;
  /**
   * When set, the "Open" button uses the affiliate link (rel="sponsored")
   * and the disclosure renders under the header. Display only.
   */
  affiliate?: AffiliateLink;
  isFavorited: boolean;
  isSignedIn: boolean;
  /**
   * The overview page's <h1> is the platform name. The guide page passes
   * "p" so its <h1> can be the tutorial title instead.
   */
  nameAs?: "h1" | "p";
  /**
   * The redesign moves this button into the top strip and hides the header
   * copy. Defaults to showing it.
   */
  showOpenButton?: boolean;
};

export function PlatformDetailHeader({
  slug,
  name,
  company,
  logoUrl,
  officialHref,
  affiliate,
  isFavorited,
  isSignedIn,
  nameAs: NameTag = "h1",
  showOpenButton = true,
}: PlatformDetailHeaderProps) {
  const ctaHref = affiliate?.href ?? officialHref;
  return (
    <div className="mb-6">
      <div className="lp-stars relative isolate flex flex-col justify-between gap-5 py-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-4">
          <PlatformLogo slug={slug} name={name} logoUrl={logoUrl} large />
          <div className="min-w-0">
            <NameTag className="text-4xl font-bold tracking-tight text-amber-50 sm:text-5xl">{name}</NameTag>
            {company && <p className="mt-2 text-sm text-gray-300">by {company}</p>}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <FavoriteButton
            slug={slug}
            initialFavorited={isFavorited}
            isSignedIn={isSignedIn}
            variant="labeled"
          />
          {showOpenButton && ctaHref && (
            <PlatformOpenLink slug={slug} name={name} href={ctaHref} affiliate={affiliate} />
          )}
        </div>
      </div>
      {affiliate && <AffiliateDisclosure name={name} affiliate={affiliate} className="mt-1 sm:text-right" />}
    </div>
  );
}
