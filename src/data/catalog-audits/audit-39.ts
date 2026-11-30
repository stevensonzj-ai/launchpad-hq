/**
 * Catalog audit #39 (2026-11-30): Nov 30 AI X-watch.
 * Facts below were re-read on the vendor page that day. X posts were leads only.
 * checkedAt is 2026-11-30 only on facts that page confirmed that day.
 *
 * Guarded SQL: scripts/sql/catalog-xwatch-20261130.sql. Not run from here.
 * The Manus Black Friday wording is a separate file,
 * scripts/sql/catalog-manus-bf-ended-20261130.sql, recorded with audit 38.
 * Updates only. No new platform slugs.
 */

export const CHECKED_AT = "2026-11-30";

export type Audit39Skip = {
  item: string;
  status: "confirmed-not-written" | "not-confirmed";
  reason: string;
  source: string;
};

/**
 * Confirmed on a vendor page but not written, or not confirmed on the page
 * the claim named. No new platform slugs.
 */
export const AUDIT_39_SKIPPED: Audit39Skip[] = [
  {
    item: "Seed Audio 1.5",
    status: "confirmed-not-written",
    reason:
      "ByteDance Seed's post dated 2026-11-30 introduces Seed Audio 1.5. There is no Dreamina, Seed, or ByteDance platform row. The CapCut row is a different product. This watch does not add a slug.",
    source: "https://seed.bytedance.com/en/blog/introducing-seed-audio-1-5-audio-creation-for-professional-production",
  },
  {
    item: "Nemotron-Labs-Image-30B-A3B",
    status: "confirmed-not-written",
    reason:
      "NVIDIA's Hugging Face model card publishes Nemotron-Labs-Image-30B-A3B. There is no NVIDIA platform row. This watch does not add a slug.",
    source: "https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B",
  },
  {
    item: "Liquid d1.3-ultra",
    status: "not-confirmed",
    reason:
      "Liquid's docs do not list d1.3-ultra. They list d1.2-ultra at $0.042 per million input tokens, with a 65,536-token input limit per question. There is no Liquid platform row. Not written.",
    source: "https://docs.liquid.ai/lfm/models/d1",
  },
  {
    item: "Genspark offer",
    status: "not-confirmed",
    reason:
      "The lead was an X post only. The vendor page was not checked on 2026-11-30, so the offer was not written.",
    source: "X post only; vendor page not checked on 2026-11-30",
  },
  {
    item: "GPT-6.2 Sol in regular ChatGPT",
    status: "not-confirmed",
    reason:
      "The vendor page says GPT-6.2 Astra and Sol launch in ChatGPT Work, Codex, and the API, and says: \"To use GPT-6.2 Astra or Sol in ChatGPT, open Work.\" That contradicts a claim that Sol is in regular Chat. Not written onto the ChatGPT row.",
    source: "https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol",
  },
];
