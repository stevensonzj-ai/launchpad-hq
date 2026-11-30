-- Catalog X-watch batch 2026-11-30 (Launchpad HQ)
-- Guarded SQL only. Platforms table. Idempotent. Update statements only.
-- No user tables. No new slugs.
-- UPDATE: qwen (Qwen-Audio-3.1-Live), krea (Krea Motion, Kling 4.0 4K HDR,
--          Claude Opus 4.5 removed from Agent), claude-code (Claude Ship),
--          zapier (MCP free period, both end dates).
-- claude-code.description and zapier.description were null on the 2026-11-30
-- read-only check, so the first run sets the description to the note alone.
-- SKIP as rows: Seed Audio 1.5 (no Dreamina/Seed/ByteDance row; CapCut row is
--               a different product), NVIDIA Nemotron-Labs-Image-30B-A3B (no
--               NVIDIA row), Liquid AI d1.3-ultra (no Liquid row; Liquid's docs
--               list d1.2-ultra at $0.042/M, not d1.3-ultra), Genspark offer and
--               GPT-6.2 Sol in regular ChatGPT (not confirmed on vendor pages).
-- Manus Black Friday is in its own file: catalog-manus-bf-ended-20261130.sql.
-- Decart out. Sources checked 2026-11-30 on vendor pages. Not run from here.

UPDATE platforms SET description = CASE
  WHEN COALESCE(description, $xw$$xw$) = $xw$$xw$ THEN $xw$Note (2026-11-30): Alibaba Cloud's Model Studio page for Qwen-Audio-3.1-Live (model id qwen-audio-3.1-live), last updated 2026-11-23, says it is a real-time, full-duplex voice model. Input and output are text and audio, and it supports function calling. In Client mode the application handles tasks; in Responses mode Model Studio calls a backend model you specify, and that backend model is billed separately on its own token usage. The voice session is billed per second, with a 3-second minimum per session: $0.000710 per second in Singapore and $0.000471 per second in China (Beijing). Up to 5 WebSocket connections can be open at once. The page does not state an end date for these rates. Recorded on this row, not as a new row.$xw$
  ELSE description || $xw$ Note (2026-11-30): Alibaba Cloud's Model Studio page for Qwen-Audio-3.1-Live (model id qwen-audio-3.1-live), last updated 2026-11-23, says it is a real-time, full-duplex voice model. Input and output are text and audio, and it supports function calling. In Client mode the application handles tasks; in Responses mode Model Studio calls a backend model you specify, and that backend model is billed separately on its own token usage. The voice session is billed per second, with a 3-second minimum per session: $0.000710 per second in Singapore and $0.000471 per second in China (Beijing). Up to 5 WebSocket connections can be open at once. The page does not state an end date for these rates. Recorded on this row, not as a new row.$xw$
END, "updatedAt" = now() WHERE slug = $xw$qwen$xw$ AND COALESCE(description, $xw$$xw$) NOT LIKE $xw$%Qwen-Audio-3.1-Live (model id qwen-audio-3.1-live), last updated 2026-11-23%$xw$;

UPDATE platforms SET description = CASE
  WHEN COALESCE(description, $xw$$xw$) = $xw$$xw$ THEN $xw$Note (2026-11-30): Krea's changelog entry dated 27 November 2026 says Krea Motion is live, with templates, a zoomable canvas, MP4 and keyframe exports, and Edit in Claude for templates, and that the Krea MCP server can run up to 5 Motion exports at once. The changelog does not say which plans can export Motion. The same entry says Kling 4.0 on Krea now outputs native 4K and 10-bit HDR video, and that Claude Opus 4.5 is removed from the Krea Agent.$xw$
  ELSE description || $xw$ Note (2026-11-30): Krea's changelog entry dated 27 November 2026 says Krea Motion is live, with templates, a zoomable canvas, MP4 and keyframe exports, and Edit in Claude for templates, and that the Krea MCP server can run up to 5 Motion exports at once. The changelog does not say which plans can export Motion. The same entry says Kling 4.0 on Krea now outputs native 4K and 10-bit HDR video, and that Claude Opus 4.5 is removed from the Krea Agent.$xw$
END, "updatedAt" = now() WHERE slug = $xw$krea$xw$ AND COALESCE(description, $xw$$xw$) NOT LIKE $xw$%Krea's changelog entry dated 27 November 2026 says Krea Motion is live%$xw$;

UPDATE platforms SET description = CASE
  WHEN COALESCE(description, $xw$$xw$) = $xw$$xw$ THEN $xw$Note (2026-11-30): Anthropic's Claude Code docs say Claude Ship is a set of agents for GitHub pull requests: Code Review, PR Steward, and Claude Approvals. The docs say Claude Ship is for organizations on Team and Enterprise plans. Code Review is generally available, and PR Steward and Claude Approvals are in public beta. Each agent is billed on token usage through the organization's usage credits, separately from the plan's included usage. The docs say the agents are not available to organizations with Zero Data Retention, the HIPAA configuration, or customer-managed encryption keys.$xw$
  ELSE description || $xw$ Note (2026-11-30): Anthropic's Claude Code docs say Claude Ship is a set of agents for GitHub pull requests: Code Review, PR Steward, and Claude Approvals. The docs say Claude Ship is for organizations on Team and Enterprise plans. Code Review is generally available, and PR Steward and Claude Approvals are in public beta. Each agent is billed on token usage through the organization's usage credits, separately from the plan's included usage. The docs say the agents are not available to organizations with Zero Data Retention, the HIPAA configuration, or customer-managed encryption keys.$xw$
END, "updatedAt" = now() WHERE slug = $xw$claude-code$xw$ AND COALESCE(description, $xw$$xw$) NOT LIKE $xw$%Claude Ship is a set of agents for GitHub pull requests%$xw$;

UPDATE platforms SET description = CASE
  WHEN COALESCE(description, $xw$$xw$) = $xw$$xw$ THEN $xw$Note (2026-11-30): Zapier's MCP usage and billing doc says Zapier MCP runs on the existing Zapier plan's task allowance, with no separate MCP billing. From 23 November 2026 at 12 pm ET until 5 January 2027 at 12 pm ET, successful MCP tool calls use 0 tasks. Failed tool calls do not use tasks. This free period is time-limited and ends 5 January 2027 at 12 pm ET; after that, successful tool calls count against the plan's task allowance again.$xw$
  ELSE description || $xw$ Note (2026-11-30): Zapier's MCP usage and billing doc says Zapier MCP runs on the existing Zapier plan's task allowance, with no separate MCP billing. From 23 November 2026 at 12 pm ET until 5 January 2027 at 12 pm ET, successful MCP tool calls use 0 tasks. Failed tool calls do not use tasks. This free period is time-limited and ends 5 January 2027 at 12 pm ET; after that, successful tool calls count against the plan's task allowance again.$xw$
END, "updatedAt" = now() WHERE slug = $xw$zapier$xw$ AND COALESCE(description, $xw$$xw$) NOT LIKE $xw$%until 5 January 2027 at 12 pm ET, successful MCP tool calls use 0 tasks%$xw$;
