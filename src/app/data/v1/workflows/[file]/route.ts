import { publicWorkflowForSlug } from "@/lib/public-data/content";
import { getWorkflowEntry } from "@/data/workflows";
import { feedJson, feedNotFound, withFeedErrors } from "@/lib/public-data/http";
import { loadFeed } from "@/lib/public-data/load";
import { jsonFileSlug } from "@/lib/public-data/serialize";
import { FEED_READ_ONLY } from "@/lib/public-data/read-only";

// DB-backed: tool prices come from the catalog rows.
export const dynamic = "force-dynamic";

export function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  return withFeedErrors(async () => {
    const { file } = await params;
    const slug = jsonFileSlug(file);
    if (!slug || !getWorkflowEntry(slug)) return feedNotFound();
    const feed = await loadFeed();
    const workflow = publicWorkflowForSlug(slug, feed.tools);
    return workflow ? feedJson(workflow) : feedNotFound();
  });
}

export const HEAD = GET;
export const { POST, PUT, PATCH, DELETE } = FEED_READ_ONLY;
