import type { ToolFacts } from "./types";

/**
 * flux: first fact file, source-verification batch (catalog audit 25),
 * 2026-10-30. Plans read on the vendor's own pricing page that day and
 * spot-checked against the page HTML. Re-read 2026-12-07 for FLUX 3.1 Image
 * list prices on the release notes. bfl.ai/pricing still shows the dated
 * launch rate.
 */
const LIST = "List price per image. Text-to-image and editing cost the same.";

export default {
  slug: "flux",
  lifecycle: "active",
  plans: {
    value: [
      { name: "FLUX 3.1 Image quality 1MP", price: "$0.030", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image quality 2MP", price: "$0.042", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image quality 4MP", price: "$0.060", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image quality 8MP", price: "$0.130", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image quality 12MP", price: "$0.203", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image quality 16MP", price: "$0.280", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image fast 1MP", price: "$0.015", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image fast 2MP", price: "$0.024", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image fast 4MP", price: "$0.040", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image fast 8MP", price: "$0.066", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image fast 12MP", price: "$0.089", period: "image", limits: LIST },
      { name: "FLUX 3.1 Image fast 16MP", price: "$0.110", period: "image", limits: LIST },
      { name: "Professional / Enterprise", price: "Custom", period: "", limits: "Through sales" },
    ],
    note: "List prices, not the launch discounts. Launch promotions apply automatically: 50% off 2026-12-03 to 2026-12-17, then 25% off 2026-12-17 to 2026-12-31 (https://docs.bfl.ai/release-notes and https://bfl.ai/pricing, as of 2026-12-07). FLUX 3 Image API calculator showed $0.048/image (768x768, 1 image) as of 2026-10-30. Open-weights licensing is priced separately, last recorded 2026-10-30 and not re-read on 2026-12-07. Professional / Enterprise through sales was not re-read on 2026-12-07.",
    sourceUrl: "https://docs.bfl.ai/release-notes",
    sourceKind: "announcement",
    checkedAt: "2026-12-07",
    gatheredBy: "cursor",
    verifiedBy: "cursor-recheck",
    verifiedAt: "2026-12-07",
    status: "verified",
    updatedAt: "2026-12-07",
  },
  changelog: [
    {
      date: "2026-12-07",
      field: "plans",
      summary:
        "FLUX 3.1 Image list prices replace the $0.048 calculator line: quality and fast at 1MP, 2MP, 4MP, 8MP, 12MP, and 16MP, with launch discounts of 50% off from 2026-12-03 to 2026-12-17 and 25% off from 2026-12-17 to 2026-12-31.",
    },
    { date: "2026-10-30", field: "plans", summary: "Source-verification batch (audit 25): plans read on https://bfl.ai/pricing and price facts added with source and date." },
  ],
} satisfies ToolFacts;
