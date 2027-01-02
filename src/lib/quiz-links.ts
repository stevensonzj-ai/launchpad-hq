import { getStaticTutorialForPlatform, tutorialGuidePath } from "@/data/tutorials";
import { getWorkflowEntry, listWorkflowEntries } from "@/data/workflows";

/** First matching workflow template for a quiz goal. */
const GOAL_WORKFLOW_SLUG: Record<string, string> = {
  content_creation: "blog-post-generator",
  coding: "code-writing",
  research: "content-research",
  image_generation: "image-generation",
  video: "video-editing",
  audio: "voice-clone",
  automation: "meeting-intelligence",
  business: "customer-support",
  education: "content-research",
  data_analysis: "content-research",
};

export type QuizLink = { href: string; label: string };

export function matchingWorkflowForGoals(goals: string[]): QuizLink | null {
  for (const goal of goals) {
    const slug = GOAL_WORKFLOW_SLUG[goal];
    if (!slug) continue;
    const wf = getWorkflowEntry(slug);
    if (wf) return { href: `/workflows/${wf.slug}`, label: wf.shortTitle };
  }
  return null;
}

export function workflowFeaturingPlatform(platformSlug: string): QuizLink | null {
  const wf = listWorkflowEntries().find((entry) => entry.toolSlugs.includes(platformSlug));
  return wf ? { href: `/workflows/${wf.slug}`, label: wf.shortTitle } : null;
}

/** Tutorials have their own page at /platform/[slug]/guide. */
export function tutorialLinkForPlatform(platformSlug: string): QuizLink | null {
  const tutorial = getStaticTutorialForPlatform(platformSlug);
  if (!tutorial) return null;
  return {
    href: tutorialGuidePath(platformSlug),
    label: "Getting-started tutorial",
  };
}
