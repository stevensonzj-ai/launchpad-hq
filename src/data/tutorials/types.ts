import type { DisclosureMarker } from '../disclosures';

export type AccessTier = 'FREE' | 'PREMIUM';
export type TutorialArchetype = 'prompts' | 'recipes' | 'pick-and-setup';

export type CapabilityTriad = { bestAt: string[]; okayAt: string[]; avoid: string[] };
export type StarterAction = { title: string; whatItDoes?: string; whyHere: string; tweak?: string; prompt?: string };
export type SetupGuidance = { officialSource: string; body: string[]; vendorDocsUrl?: string };

export type SecurityBlock =
  | { kind: 'text'; text: string }
  | { kind: 'list'; label: string; items: string[] };

export type WhereNext = { label: string; categorySlug?: string; href?: string };

export type PlatformTutorialData = {
  slug: string;
  platformSlug: string;
  title: string;
  tagline: string;
  archetype: TutorialArchetype;
  lastReviewedAt: string;   // ISO date
  changelogUrl?: string;
  accessTier: AccessTier;
  howItWorks: string;
  whatItIs: string[];
  beforeYouStart: string[];
  /**
   * Optional numbered first-run steps ("Your first five minutes"): where to
   * go, how to sign in, where to type. Web-check them against the vendor's
   * own help page (`sourceUrl`) when written. Guide page only for now.
   */
  firstSteps?: { steps: string[]; sourceUrl?: string };
  gettingSetUpSafely?: SetupGuidance;
  security: SecurityBlock[];
  /**
   * Optional one-paragraph plain summary of the security section, shown near
   * the top of the platform overview with a link to this guide.
   */
  privacySummary?: string;
  /**
   * Optional one or two sentences on which plan a beginner should start with
   * and what would justify paying. Plan names only: never a price or a limit.
   * Shown under the plan cards on the platform overview.
   */
  planAdvice?: string;
  triad: CapabilityTriad;
  starterActions: StarterAction[];
  pitfalls: string[];
  whereToNext: WhereNext[];
  /**
   * Set when the platform has an affiliate link or gave us free access
   * (src/data/affiliates.ts). The guide page shows that disclosure in its
   * header; affiliates.test.ts fails if a covered platform is missing here.
   */
  disclosure?: DisclosureMarker;
};
