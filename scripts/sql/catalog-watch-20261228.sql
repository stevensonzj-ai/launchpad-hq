-- Catalog watch 2026-12-28 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new rows. No new slugs. Do not run this from an agent against production.
--
-- Sources checked live on 2026-12-28:
--   anthropic-api / claude: https://www.anthropic.com/news/claude-opus-5-6
--     (Dec 21, 2026), https://www.anthropic.com/claude/sonnet,
--     https://claude.com/changelog/design-3d-parts-in-claude,
--     https://platform.claude.com/docs/en/about-claude/pricing
--   mistral-vibe: https://mistral.ai/pricing, https://mistral.ai/news/mistral-5/
--     (Dec 17, 2026),
--     https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family
--   openai-api: https://openai.com/index/introducing-gpt-6-2-cyber/ (Dec 21, 2026),
--     https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/ci-diagnosis
--   kimi: https://www.kimi.ai/resources/kimi-k3-2-flash-pricing (updated 2026-12-22)
--   z-ai: https://huggingface.co/zai-org/GLM-5.4 (last modified 2026-12-23)
--   aleph-alpha-luminous / cohere:
--     https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination
--     (Dec 23, 2026)
--   hermes-agent: https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0
--     (Dec 23, 2026)
--   openrouter: https://openrouter.ai/docs/guides/overview/multimodal/3d-generation
--     https://openrouter.ai/inworld/inworld-tts-2-realtime:free
--     https://openrouter.ai/inworld/inworld-tts-2-flash-realtime:free
--   windsurf: https://docs.devin.ai/admin/billing/chatgpt
--
-- Left out: claims whose official pages did not confirm them on 2026-12-28,
-- including unverified promo end dates and unverified launch dates.
-- One catalog slug is intentionally not named.
--
-- Read-only check on 2026-12-28 matched the currentPricing strings guarded
-- below. Description appends use the markers named in each WHERE clause.
--
-- Fields changed: "currentPricing", description, and "updatedAt" only.
-- Run the file in order. On the 2026-12-28 production values, each statement
-- updates 1 row. A second run updates 0 rows.

-- Statement 1. anthropic-api currentPricing: add Opus 5.6 and Sonnet 5.6
-- beside the 5.5 rates. Expected rows: 1, then 0.
UPDATE platforms SET
  "currentPricing" = $w$API per 1M tokens (claude.com/pricing, as of 2026-12-28): Opus 5.6 $4 in / $20 out; Sonnet 5.6 $2 / $10; Opus 5.5 $4 in / $20 out; Sonnet 5.5 $2 / $10; Haiku 5.5 $0.50 / $2.50 (lower ≤100K-prompt rates also listed); Fable 5.2 $8 / $40; Mythos 5.2 $8 / $40 (Life Sciences and Cyber Verification Programs). Older-generation Opus/Sonnet/Haiku rates remain on the legacy table.$w$,
  "updatedAt" = now()
WHERE slug = $w$anthropic-api$w$
  AND "currentPricing" = $w$API per 1M tokens (claude.com/pricing, as of 2026-10-14): Opus 5.5 $4 in / $20 out; Sonnet 5.5 $2 / $10; Haiku 5.5 $0.50 / $2.50 (lower ≤100K-prompt rates also listed); Fable 5.2 $8 / $40; Mythos 5.2 $8 / $40 (Life Sciences and Cyber Verification Programs). Older-generation Opus/Sonnet/Haiku rates remain on the legacy table.$w$;

-- Statement 2. claude description: Opus 5.6, Sonnet 5.6, and 3D Builds.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): Anthropic's post dated December 21, 2026 (https://www.anthropic.com/news/claude-opus-5-6) says Claude Opus 5.6 and Claude Sonnet 5.6 launched at the same plan prices, and that Sonnet 5.6 is the new default model on the Free plan. Anthropic's changelog dated December 21, 2026 (https://claude.com/changelog/design-3d-parts-in-claude) says Claude 3D Builds is in beta on Pro, Max, and Ultra plans, on the web, desktop app, iOS, and Android.$w$,
  "updatedAt" = now()
WHERE slug = $w$claude$w$
  AND description NOT LIKE $w$%Opus 5.6%$w$;

-- Statement 3. mistral-vibe currentPricing: add Max $74.99/mo.
UPDATE platforms SET
  "currentPricing" = $w$Free $0; Pro $14.99/mo excluding taxes (verified students $5.99/mo for up to 12 months); Max $74.99/mo excluding taxes (5x Pro usage in Vibe); Team $24.99/user/mo excluding taxes; Enterprise custom (official, as of 2026-12-28)$w$,
  "updatedAt" = now()
WHERE slug = $w$mistral-vibe$w$
  AND "currentPricing" = $w$Free $0; Pro $14.99/mo excluding taxes (verified students $5.99/mo for up to 12 months); Team $24.99/user/mo excluding taxes; Enterprise custom (official, as of 2026-10-25)$w$;

-- Statement 4. mistral-vibe description: Mistral 5 Nano/Flash and Voxtral 3.1.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): Mistral's post dated December 17, 2026 (https://mistral.ai/news/mistral-5/) previews Mistral 5 Nano and Mistral 5 Flash under the Mistral Ecosystem Open-Weight 5 license, a modified MIT license, and says the previews are available to paid users in Mistral Vibe. Flash is $0.21 input, $0.025 cached input, and $0.60 output per 1M tokens; Nano is $0.105 input, $0.0125 cached input, and $0.30 output per 1M tokens. Mistral's release note dated December 21, 2026 (https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family) lists the Voxtral 3.1 audio family in Public Preview on the Mistral API and AI Studio: Mini Transcribe 3.1 $0.0035/min, Mini Transcribe Realtime 3.1 $0.008/min, Small Transcribe 3.1 $0.004/min, and Mini TTS 3.1 $13/M characters.$w$,
  "updatedAt" = now()
WHERE slug = $w$mistral-vibe$w$
  AND description NOT LIKE $w$%Voxtral 3.1%$w$;

-- Statement 5. openai-api description: GPT-6.2 Cyber and Agents API prebuilt agents.
-- currentPricing is not changed.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): OpenAI's post dated December 21, 2026 (https://openai.com/index/introducing-gpt-6-2-cyber/) says GPT-6.2 Cyber is available to select Daybreak Red customers, including through Amazon Bedrock. The post does not list a public price. OpenAI's Agents API docs list prebuilt agents for CI diagnosis, code review, and security review (https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/ci-diagnosis).$w$,
  "updatedAt" = now()
WHERE slug = $w$openai-api$w$
  AND description NOT LIKE $w$%GPT-6.2 Cyber%$w$;

-- Statement 6. kimi currentPricing: annual and monthly membership prices.
UPDATE platforms SET
  "currentPricing" = $w$Free $0; Plus $15/mo billed annually or $19/mo billed monthly; Pro $31/mo billed annually or $39/mo billed monthly; Max $79/mo billed annually or $99/mo billed monthly; Ultra $159/mo billed annually or $199/mo billed monthly (official, as of 2026-12-28)$w$,
  "updatedAt" = now()
WHERE slug = $w$kimi$w$
  AND "currentPricing" = $w$Free $0; Plus $15/mo, Pro $31/mo, Max $79/mo, Ultra $159/mo, billed annually; monthly-billing prices not shown (official, as of 2026-10-26)$w$;

-- Statement 7. kimi description: K3.2 Flash.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): Kimi's K3.2 Flash pricing page, updated 2026-12-22 (https://www.kimi.ai/resources/kimi-k3-2-flash-pricing), says Kimi K3.2 Flash has a 1M-token context window and native image and video input, and is available on Kimi membership plans through Kimi Web, Kimi Work, Kimi Code, and Kimi App. The page says API access is expected in the coming weeks at scheduled kimi-k3.2-flash rates of $0.30/M input, $1.20/M output, and $0.006/M cached input, with 5-minute cache writes at $0.30 and 1-hour writes at $0.60.$w$,
  "updatedAt" = now()
WHERE slug = $w$kimi$w$
  AND description NOT LIKE $w$%K3.2 Flash%$w$;

-- Statement 8. z-ai description: GLM-5.4 License. API prices are not changed.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): Hugging Face lists GLM-5.4 weights at https://huggingface.co/zai-org/GLM-5.4, last modified December 23, 2026, under the GLM-5.4 License. The license grants MIT-style permission and requires a Model-as-a-Service business whose aggregate revenue exceeds 1 billion US dollars over any consecutive 12 months to pass Z.AI's security review before commercial use (https://huggingface.co/zai-org/GLM-5.4/raw/main/LICENSE).$w$,
  "updatedAt" = now()
WHERE slug = $w$z-ai$w$
  AND description NOT LIKE $w$%GLM-5.4 License%$w$;

-- Statement 9. aleph-alpha-luminous description: Dec 23 completion.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): Cohere's post dated December 23, 2026 (https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination) says Cohere's business combination with Aleph Alpha completed after all required regulatory approvals.$w$,
  "updatedAt" = now()
WHERE slug = $w$aleph-alpha-luminous$w$
  AND description NOT LIKE $w$%business combination%$w$;

-- Statement 10. cohere description: Dec 23 completion with Aleph Alpha.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): Cohere's post dated December 23, 2026 (https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination) says Cohere and Aleph Alpha completed their business combination after all required regulatory approvals.$w$,
  "updatedAt" = now()
WHERE slug = $w$cohere$w$
  AND description NOT LIKE $w$%Aleph Alpha%$w$;

-- Statement 11. hermes-agent description: v1.1.0.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): Nous Research's GitHub release notes (https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0) mark Hermes Agent v1.1.0, "The Marquee Release", released December 23, 2026, with directable video, the Hermes Plugin SDK beta, and multi-step computer use.$w$,
  "updatedAt" = now()
WHERE slug = $w$hermes-agent$w$
  AND description NOT LIKE $w$%v1.1.0%$w$;

-- Statement 12. openrouter description: 3D Generation API (alpha). No launch date.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): OpenRouter's docs (https://openrouter.ai/docs/guides/overview/multimodal/3d-generation) describe the 3D Generation API as alpha at https://openrouter.ai/api/alpha/3d, generating GLB assets asynchronously from text prompts or reference images.$w$,
  "updatedAt" = now()
WHERE slug = $w$openrouter$w$
  AND description NOT LIKE $w$%3D Generation%$w$;

-- Statement 13. windsurf description: Free with ChatGPT promotion.
UPDATE platforms SET
  description = description || $w$ Note (2026-12-28): Devin's billing docs (https://docs.devin.ai/admin/billing/chatgpt) describe a limited-time Free with ChatGPT promotion: eligible individual Free accounts can claim $200 in Devin Cloud credit on Standard Linux machines plus Devin Bots, with no card, redeemable by January 3, 2027. The credit lasts 30 days from redemption or until the $200 is used, and the account stays on the Free plan afterward.$w$,
  "updatedAt" = now()
WHERE slug = $w$windsurf$w$
  AND description NOT LIKE $w$%Free with ChatGPT%$w$;
