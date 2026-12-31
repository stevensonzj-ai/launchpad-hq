-- Catalog watch 2026-12-31 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new rows. No new slugs. Do not run this from an agent against production.
--
-- Sources checked on 2026-12-31:
--   qwen: https://www.alibabacloud.com/help/en/model-studio/newly-released-models
--     (Qwen-Audio-4 series and Qwen-Image-3.5, released 2026-12-30),
--     https://www.qwencloud.com/models/qwen-audio-4-live,
--     https://www.qwencloud.com/models/qwen-audio-4-asr,
--     https://www.qwencloud.com/models/qwen-audio-4-tts,
--     https://help.aliyun.com/en/model-studio/qwen-image-3-5,
--     https://docs.qwencloud.com/developer-guides/getting-started/model-prices
--   kimi: https://www.kimi.ai/resources/kimi-k3-2-flash-pricing,
--     https://www.kimi.ai/news/open-model-for-science (2026-12-30)
--   openai-codex-cli: https://help.openai.com/en/articles/20001545-using-codex-cloud
--   luma-dream-machine-ray3: https://lumalabs.ai/news/introducing-luma-build
--     (Dec 21, 2026)
--
-- Left out: one catalog slug is intentionally not named. Qwen-Audio-3.1-Live
-- stays on the qwen row. No language count is stated for qwen-audio-4-tts.
-- Codex Cloud preview has no date.
--
-- The 2026-12-28 Kimi SQL is not assumed to be applied. Statement 2
-- replace()s the old "coming weeks" sentence only when that sentence is
-- present. Description appends use the Note (2026-12-31) marker named in
-- each WHERE clause. openai-codex-cli and luma-dream-machine-ray3
-- descriptions were null on the production read, so those statements use
-- the null-safe CASE/COALESCE append form.
--
-- Fields changed: description and "updatedAt" only.
-- Run the file in order. On the 2026-12-31 production values, statements
-- 1, 3, 4, and 5 update 1 row; statement 2 updates 1 row only if the
-- 2026-12-28 Kimi note is already present, otherwise 0. A second run
-- updates 0 rows.

-- Statement 1. qwen description: Qwen-Audio-4 series and Qwen-Image-3.5.
-- Qwen-Audio-3.1-Live stays on the row.
UPDATE platforms SET description = CASE
  WHEN COALESCE(description, $w$$w$) = $w$$w$ THEN $w$Note (2026-12-31): Alibaba Cloud's newly released models page (https://www.alibabacloud.com/help/en/model-studio/newly-released-models) lists the Qwen-Audio-4 series, released 2026-12-30. qwen-audio-4-live is a next-generation, natively full-duplex speech interaction model service, billed at $0.00065 per active second and $0.000325 per standby second (https://www.qwencloud.com/models/qwen-audio-4-live). qwen-audio-4-asr does speaker-diarized transcription at $0.00003 per second of audio; a qwen-audio-4-asr-streaming variant is also listed (https://www.qwencloud.com/models/qwen-audio-4-asr). qwen-audio-4-tts is $0.2 per 10,000 characters and is multilingual (https://www.qwencloud.com/models/qwen-audio-4-tts). Qwen-Image-3.5, released 2026-12-30, does image generation and editing, accepts up to 10 reference images in a single request, and can output four-channel RGBA (transparent) images. International price per image: $0.008 input, $0.012 output at 1K, and $0.024 output at 2K. Beijing/Global CNY: 0.05 input, 0.08 output at 1K, and 0.16 output at 2K (https://help.aliyun.com/en/model-studio/qwen-image-3-5 and https://docs.qwencloud.com/developer-guides/getting-started/model-prices). Qwen-Audio-3.1-Live stays on this row.$w$
  ELSE description || $w$ Note (2026-12-31): Alibaba Cloud's newly released models page (https://www.alibabacloud.com/help/en/model-studio/newly-released-models) lists the Qwen-Audio-4 series, released 2026-12-30. qwen-audio-4-live is a next-generation, natively full-duplex speech interaction model service, billed at $0.00065 per active second and $0.000325 per standby second (https://www.qwencloud.com/models/qwen-audio-4-live). qwen-audio-4-asr does speaker-diarized transcription at $0.00003 per second of audio; a qwen-audio-4-asr-streaming variant is also listed (https://www.qwencloud.com/models/qwen-audio-4-asr). qwen-audio-4-tts is $0.2 per 10,000 characters and is multilingual (https://www.qwencloud.com/models/qwen-audio-4-tts). Qwen-Image-3.5, released 2026-12-30, does image generation and editing, accepts up to 10 reference images in a single request, and can output four-channel RGBA (transparent) images. International price per image: $0.008 input, $0.012 output at 1K, and $0.024 output at 2K. Beijing/Global CNY: 0.05 input, 0.08 output at 1K, and 0.16 output at 2K (https://help.aliyun.com/en/model-studio/qwen-image-3-5 and https://docs.qwencloud.com/developer-guides/getting-started/model-prices). Qwen-Audio-3.1-Live stays on this row.$w$
END, "updatedAt" = now()
WHERE slug = $w$qwen$w$
  AND COALESCE(description, $w$$w$) NOT LIKE $w$%Note (2026-12-31)%$w$;

-- Statement 2. kimi description: correct the 2026-12-28 "coming weeks" API
-- sentence when that sentence is present. Does not depend on the 2026-12-28
-- file having been applied.
UPDATE platforms SET
  description = replace(
    description,
    $w$The page says API access is expected in the coming weeks at scheduled kimi-k3.2-flash rates of $0.30/M input, $1.20/M output, and $0.006/M cached input, with 5-minute cache writes at $0.30 and 1-hour writes at $0.60.$w$,
    $w$Kimi K3.2 Flash is now available through the Kimi API Platform as kimi-k3.2-flash: $0.30 input, $1.20 output, and $0.006 cached input per 1M tokens.$w$
  ),
  "updatedAt" = now()
WHERE slug = $w$kimi$w$
  AND description LIKE $w$%The page says API access is expected in the coming weeks at scheduled kimi-k3.2-flash rates of $0.30/M input, $1.20/M output, and $0.006/M cached input, with 5-minute cache writes at $0.30 and 1-hour writes at $0.60.%$w$;

-- Statement 3. kimi description: live K3.2 Flash API rates and Life Science Plugin.
UPDATE platforms SET description = CASE
  WHEN COALESCE(description, $w$$w$) = $w$$w$ THEN $w$Note (2026-12-31): Kimi K3.2 Flash is now available through the Kimi API Platform as kimi-k3.2-flash: $0.30 input, $1.20 output, and $0.006 cached input per 1M tokens (https://www.kimi.ai/resources/kimi-k3-2-flash-pricing). Kimi Life Science Plugin (2026-12-30) is an early-release plugin with 20 scientific skills and connectors to 10+ biomedical databases, available in Kimi Work and on Kimi.ai, and on Kimi Hosted Agents (KHA) with access via the Kimi API (https://www.kimi.ai/news/open-model-for-science).$w$
  ELSE description || $w$ Note (2026-12-31): Kimi K3.2 Flash is now available through the Kimi API Platform as kimi-k3.2-flash: $0.30 input, $1.20 output, and $0.006 cached input per 1M tokens (https://www.kimi.ai/resources/kimi-k3-2-flash-pricing). Kimi Life Science Plugin (2026-12-30) is an early-release plugin with 20 scientific skills and connectors to 10+ biomedical databases, available in Kimi Work and on Kimi.ai, and on Kimi Hosted Agents (KHA) with access via the Kimi API (https://www.kimi.ai/news/open-model-for-science).$w$
END, "updatedAt" = now()
WHERE slug = $w$kimi$w$
  AND COALESCE(description, $w$$w$) NOT LIKE $w$%Note (2026-12-31)%$w$;

-- Statement 4. openai-codex-cli description: Codex Cloud iPhone/iPad preview.
-- Production description was null, so the first run sets the note alone.
UPDATE platforms SET description = CASE
  WHEN COALESCE(description, $w$$w$) = $w$$w$ THEN $w$Note (2026-12-31): OpenAI's Codex Cloud help article (https://help.openai.com/en/articles/20001545-using-codex-cloud) says that with Codex Cloud access on ChatGPT Plus, Pro, or Business, you can preview an iPhone or iPad app in the browser without setting up Xcode. Building, signing, and installing the native app still needs a Mac with Xcode. Android and Apple Watch previews aren't supported.$w$
  ELSE description || $w$ Note (2026-12-31): OpenAI's Codex Cloud help article (https://help.openai.com/en/articles/20001545-using-codex-cloud) says that with Codex Cloud access on ChatGPT Plus, Pro, or Business, you can preview an iPhone or iPad app in the browser without setting up Xcode. Building, signing, and installing the native app still needs a Mac with Xcode. Android and Apple Watch previews aren't supported.$w$
END, "updatedAt" = now()
WHERE slug = $w$openai-codex-cli$w$
  AND COALESCE(description, $w$$w$) NOT LIKE $w$%Note (2026-12-31)%$w$;

-- Statement 5. luma-dream-machine-ray3 description: Luma Build.
-- Production description was null, so the first run sets the note alone.
UPDATE platforms SET description = CASE
  WHEN COALESCE(description, $w$$w$) = $w$$w$ THEN $w$Note (2026-12-31): Luma's post dated December 21, 2026 (https://lumalabs.ai/news/introducing-luma-build) says Luma launched Luma Build, an app store inside Luma where creatives find, remix, build and share their own tools. Early access started that day and widens in waves. It uses Luma credits and is in beta for enterprise workspaces.$w$
  ELSE description || $w$ Note (2026-12-31): Luma's post dated December 21, 2026 (https://lumalabs.ai/news/introducing-luma-build) says Luma launched Luma Build, an app store inside Luma where creatives find, remix, build and share their own tools. Early access started that day and widens in waves. It uses Luma credits and is in beta for enterprise workspaces.$w$
END, "updatedAt" = now()
WHERE slug = $w$luma-dream-machine-ray3$w$
  AND COALESCE(description, $w$$w$) NOT LIKE $w$%Note (2026-12-31)%$w$;
