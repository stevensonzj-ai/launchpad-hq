# 2026-12-14 cto: Stale fact recheck

**Decided:** The live date check in `src/data/facts/facts.test.ts` ("keeps the registered catalog clean against the real current date") flagged 123 fact entries on 2026-12-14. 12 of them are the rows the audit #35 pin keeps stale on purpose (`AUDIT_35_UNVERIFIED`), so they were left alone. The other 111 were each checked against their cited source, read live on 2026-12-14. 105 were bumped (104 after the spot-check below reverted napkin-ai.platforms); they carry `checkedAt` 2026-12-14 with `verifiedBy: "cto-recheck"`. 6 were not moved because their source could not be read or no longer supports them. The test and the pins were not touched.

**Changed:** Corrected where the source moved: `chatgpt.models` and `openai-api.models` (GPT-6.3 Astra is now the flagship), `comfyui.models`, `genspark.models` (Grok 4.7), `krea.models`, `retell-ai.models` (family counts, no version ranges), `sarvam-ai.models` (Saaras V4 is no longer named), `wispr-flow.platforms` (Notetaker now on iPhone), `quillbot.platforms` (Safari and Windows are no longer listed), `grok.company` (the footer now reads SpaceX Super Intelligence LLC), `grok-bot.verdict`, `grok-bot.platforms` and `grok-bot.apps` (download page is now https://x.ai/bot/download). Each correction has a 2026-12-14 changelog entry. Source links moved without a value change on `anthropic-api.plans` and `anthropic-api.apiPricing` (the official API pricing page replaces the launch post, which only covers Fable and Mythos), `cleo.platforms` (App Store listing) and `vapi.platforms` (quickstart docs). All other bumps are unchanged values that the page still shows. No prices changed and no time-limited offers were touched. Guide fields, MCP files and the /mcp route are untouched.

**Checks:** see the sections below (run again after the rebase onto main 1a85be6). No dev server, no `.env`, no database, nothing pushed.

**Open:** Not bumped, so they stay on the staleness report until resolved: `gamma.company` and `gamma.models` (gamma.app/pricing returns 403 to a plain fetch and times out in the page reader), `perplexity-comet.platforms` (perplexity.ai/comet times out and returns 403), `hedra.platforms` (the Hedra site is now an inference company and no longer names "Creative Studio"; Hedra stays out of this batch), `grok.platforms` (x.ai/grok does not mention "Grok on X"), `kimi.company` (kimi.com shows no footer text, and moving the source to moonshot.ai is blocked by the pin at `src/data/catalog-audits/audit-9.test.ts:211`). The model-list corrections for ChatGPT and OpenAI overlap the 2026-12-14 GPT-6.3 Astra catalog item, so the two PRs may conflict. Also seen but not changed: the Sarvam 105B price on /api-pricing is now an introductory price that does not match `sarvam-ai.apiPricing` (see the spot-check below).

## Spot-check on rebase (2026-12-14, CTO)

Before shipping, 12 of the 93 unchanged-value bumps (all 4 price entries plus 8 picked at random) and all 12 corrections (plus grok-bot.platforms, which changed source only) were opened live and compared with the value in the file.

| Entry | Source | Result | Quote or finding |
| --- | --- | --- | --- |
| anthropic-api.plans | platform.claude.com/docs/en/about-claude/pricing | PASS | Haiku 5.5 $0.10/$0.50 (>100K $0.50/$2.50); Sonnet 5.5 $2/$10; Opus 5.5 $4/$20; Fable 5.2 $8/$40; fast mode $16/$80 (Opus 5.5 $8/$40 = 2x) |
| anthropic-api.apiPricing | same | PASS | Same rates; Mythos 5.2 $8/$40, fast $16/$80 |
| gemini-decisions-api.freeTier | blog.google Decisions API post | PASS | "$0.10 per 1M input tokens and $0 for output tokens, with an API no-cost tier ... in Google AI Studio" |
| gemini-decisions-api.apiPricing | same | PASS | "$0.10 per 1M input tokens with zero output tokens billed"; shared input billed once per request |
| jetbrains-ai.company | jetbrains.com/air/ | PASS | "Copyright © 2000-2026 JetBrains s.r.o." |
| captions.platforms | captions.ai/download | PASS | "Captions is available for iOS and Android ... use Captions on web, sign up here" |
| napkin-ai.platforms | napkin.ai/pricing/ | FAIL, reverted | Pricing page names no platforms (home page only says mobile works for viewing and presentations). Date bump reverted to 2026-10-14; entry stays stale |
| cleo.platforms | apps.apple.com Cleo listing | PASS | App Store listing is iPhone (iOS 16.4+); Google Play listing com.meetcleo.cleo also live |
| deepseek.company | deepseek.com/en | PASS | "© 2026 DeepSeek"; footer carries 浙ICP备2023025841号 |
| deepl.platforms | deepl.com/en/pro | PASS | "DeepL for Chrome, Firefox, or Edge" |
| meta-ai.apps | ai.meta.com/meta-ai/assistant/ | PASS | "Available on iOS and Android, web, desktop"; both store links (id1558240027, com.facebook.stella) resolve to Meta AI |
| warp.platforms | warp.dev/download | PASS | "Available for macOS, Windows, and Linux"; macOS 10.14+, Windows 11/10 x64 and ARM64, Linux deb/rpm/Arch/AppImage |
| chatgpt.models | chatgpt.com/pricing | PASS | Models table: GPT-6.3 Astra, 6.2 Astra, 6.2 Sol, 6.1 Sol, 6.1 Terra, 6 Astra, 6 Sol, 6 Luna |
| openai-api.models | developers.openai.com/api/docs/models | PASS | Flagships: GPT-6.3 Astra, 6.2 Sol, 6.1 Terra, 6 Luna; page source carries ids gpt-6.3-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna |
| comfyui.models | comfy.org/cloud | PASS | All 8 names (Wan 3.0, FLUX 3.1, LTX 2.5, Qwen-Image 2.1, Nano Banana 2.1, Seedance 2.5 Flash, Kling Image 4.0, ChatGPT Images 2.6) are in the page HTML, not in the rendered text |
| genspark.models | genspark.ai | PASS | Menu lists GPT Image 2, Claude Sonnet 5, Grok 4.7, Seedance 2.5 (also Nano Banana, Seedream 5, not recorded; the list is partial by design) |
| grok.company | x.ai/grok | PASS | "© 2026 SpaceX Super Intelligence LLC" |
| grok-bot.verdict | x.ai/bot | PASS (partly) | Footer "© 2026 SpaceX Super Intelligence LLC"; the page does not say "separate product" in words, but it is a distinct product page with its own download page |
| grok-bot.platforms | x.ai/bot/download | PASS, note fixed | macOS (Apple Silicon, Intel), Windows "x64 installer", Linux deb/AppImage/rpm x64 and arm64, iOS (iPhone and iPad), Android. The note said Windows Arm64; the page shows only an x64 installer, so the note was fixed |
| grok-bot.apps | x.ai/bot/download | PASS | macOS .dmg download is on that page |
| krea.models | krea.ai/pricing | PASS | Nano Banana 3, Kling Image 4.0, Krea 3, ~200 Nano Banana 2.1 generations, ~16 Seedance 2.5 videos. "In-house" for Krea 3 is inferred from the name |
| quillbot.platforms | quillbot.com/premium | PASS | "Google Chrome extension, Microsoft Edge extension, macOS app, Word add-in, Android keyboard and app, iOS keyboard and app" |
| retell-ai.models | retellai.com/pricing | PASS, value extended | "OpenAI GPT 21 models ... Anthropic Claude 8 models ... Google Gemini 9 models". The page also lists Retell's own Tell-1 as the recommended LLM (retellai.com/tell-1), which the patch omitted. Added "Tell-1 (in-house, recommended LLM)" |
| sarvam-ai.models | sarvam.ai/api-pricing | PASS | Sarvam 105B, Bulbul V4 Flash and Bulbul V3 are named; Saaras V4 is not |
| wispr-flow.platforms | wisprflow.ai/pricing | PASS, note fixed | "Dictation Mac, Windows, iPhone, and Android. Notetaker Mac, Windows and iPhone. More platforms coming soon." The note said Android "is on the roadmap"; reworded to "more platforms coming soon" |

**Result:** 24 of 25 passed. Fixes: napkin-ai.platforms bump reverted (source does not name platforms); retell-ai.models gained Tell-1; notes fixed on grok-bot.platforms and wispr-flow.platforms.

**Sarvam 105B:** /api-pricing now shows "Sarvam 105B Introductory pricing ₹10.00 / ₹0.25 / ₹25.00 per 1M tokens (input / cached input / output)". The page gives no regular price and no end date, so `sarvam-ai.apiPricing` (₹15 / ₹5 / ₹60, checked 2026-11-14) was left as is and not bumped. It goes stale on 2026-12-15 and needs a follow-up edit to the introductory price.

## Rebase onto main 1a85be6

- `git am -3` applied with no textual conflicts. #225 touched `gemini.ts` and `deepseek.ts` (and `src/data/models/deepseek.ts`); the patch only bumps deepseek company and platforms dates, which #225 did not touch, so both sets of edits stand.
- #225's GPT-6.3 Astra changes are in DB descriptions (SQL) and its test; the patch's `chatgpt.models` and `openai-api.models` lists agree with it. No fact-file edit from #225 was dropped.
- No catalog-audit pin tests were edited. `kimi.company` stays unchanged (pin at `audit-9.test.ts` ~211), as do the 12 `AUDIT_35_UNVERIFIED` price rows.
- Not touched: first_steps, privacy_summary, plan_advice, /mcp, sponsors, affiliates.

## Results after rebase

`npm run typecheck` passes. `npm test` passes (1810 tests, 0 failures); the real-clock freshness test is no longer in it (#227). `npm run facts:staleness`:

| | Stale | of which price | Going stale within 7 days | of which price |
| --- | --- | --- | --- | --- |
| main 1a85be6 | 123 | 16 | 355 | 326 |
| after this patch | 19 | 12 | 355 | 326 |

The 19 left: 12 price rows pinned by audit #35 (deepl apiPricing, gamma freeTier and plans, hedra freeTier, higgsfield freeTier and plans, jetbrains-ai freeTier, perplexity-comet freeTier and plans, quillbot plans, qwen freeTier, wispr-flow freeTier), the 6 not verified (gamma company and models, perplexity-comet platforms, hedra platforms, grok platforms, kimi company) and napkin-ai platforms (reverted).
