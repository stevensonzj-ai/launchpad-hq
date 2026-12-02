import type { PlatformTutorialData } from "./types";
import { chatgptTutorial } from "./chatgpt-getting-started";
import { ollamaTutorial } from "./ollama-getting-started";
import { zapierTutorial } from "./zapier-getting-started";
import { midjourneyTutorial } from "./midjourney-getting-started";
// PR 5 batch, 2026-10-23
import { comfyuiTutorial } from "./comfyui-getting-started";
import { firefliesAiTutorial } from "./fireflies-ai-getting-started";
import { manusTutorial } from "./manus-getting-started";
import { stabilityAiTutorial } from "./stability-ai-getting-started";
// PR 6 batch, 2026-10-24
import { fathomTutorial } from "./fathom-getting-started";
import { clineTutorial } from "./cline-getting-started";
import { clayTutorial } from "./clay-getting-started";
import { openevidenceTutorial } from "./openevidence-getting-started";
import { readAiTutorial } from "./read-ai-getting-started";
// Manual batch 2, 2026-10-15
import { klingAiTutorial } from "./kling-ai-getting-started";
import { kreaTutorial } from "./krea-getting-started";
import { freepikAiTutorial } from "./freepik-ai-getting-started";
import { higgsfieldTutorial } from "./higgsfield-getting-started";
import { captionsTutorial } from "./captions-getting-started";
import { veedTutorial } from "./veed-getting-started";
import { napkinAiTutorial } from "./napkin-ai-getting-started";
import { speechifyTutorial } from "./speechify-getting-started";
import { deeplTutorial } from "./deepl-getting-started";
import { githubCopilotTutorial } from "./github-copilot-getting-started";
import { otterTutorial } from "./otter-getting-started";
import { sunoTutorial } from "./suno-getting-started";
import { runwayTutorial } from "./runway-getting-started";
import { elevenlabsTutorial } from "./elevenlabs-getting-started";
import { cursorTutorial } from "./cursor-getting-started";
import { openaiApiTutorial } from "./openai-api-getting-started";
import { lovableTutorial } from "./lovable-getting-started";
import { perplexityTutorial } from "./perplexity-getting-started";
import { geminiNotebookTutorial } from "./gemini-notebook-getting-started";
import { adobeFireflyTutorial } from "./adobe-firefly-getting-started";
import { canvaAiTutorial } from "./canva-ai-getting-started";
import { heygenTutorial } from "./heygen-getting-started";
import { copyAiTutorial } from "./copy-ai-getting-started";
import { notionAiTutorial } from "./notion-ai-getting-started";
import { claudeTutorial } from "./claude-getting-started";
import { geminiTutorial } from "./gemini-getting-started";
import { anthropicApiTutorial } from "./anthropic-api-getting-started";
import { huggingFaceTutorial } from "./hugging-face-getting-started";
import { lmStudioTutorial } from "./lm-studio-getting-started";
import { makeTutorial } from "./make-getting-started";
import { grammarlyTutorial } from "./grammarly-getting-started";
import { descriptTutorial } from "./descript-getting-started";
import { elicitTutorial } from "./elicit-getting-started";
import { acrobatAiTutorial } from "./acrobat-ai-getting-started";
import { grokTutorial } from "./grok-getting-started";
import { ideogramTutorial } from "./ideogram-getting-started";
import { n8nTutorial } from "./n8n-getting-started";
import { tldvTutorial } from "./tldv-getting-started";
import { janTutorial } from "./jan-getting-started";
import { microsoftCopilotTutorial } from "./microsoft-copilot-getting-started";
import { mistralVibeTutorial } from "./mistral-vibe-getting-started";
import { leonardoAiTutorial } from "./leonardo-ai-getting-started";
import { fluxTutorial } from "./flux-getting-started";
import { recraftTutorial } from "./recraft-getting-started";
import { googleVeo31Tutorial } from "./google-veo-3-1-getting-started";
import { synthesiaTutorial } from "./synthesia-getting-started";
import { pikaTutorial } from "./pika-getting-started";
import { udioTutorial } from "./udio-getting-started";
import { claudeCodeTutorial } from "./claude-code-getting-started";
import { openWebuiTutorial } from "./open-webui-getting-started";
import { groqTutorial } from "./groq-getting-started";
import { gumloopTutorial } from "./gumloop-getting-started";
import { slackAiTutorial } from "./slack-ai-getting-started";
import { windsurfTutorial } from "./windsurf-getting-started";
import { amazonBedrockTutorial } from "./amazon-bedrock-getting-started";
import { assemblyaiTutorial } from "./assemblyai-getting-started";
import { azureOpenaiServiceTutorial } from "./azure-openai-service-getting-started";
import { deepgramTutorial } from "./deepgram-getting-started";
import { fireworksAiTutorial } from "./fireworks-ai-getting-started";
import { geminiEnterpriseAgentPlatformTutorial } from "./gemini-enterprise-agent-platform-getting-started";
import { pineconeTutorial } from "./pinecone-getting-started";
import { replicateTutorial } from "./replicate-getting-started";
import { scaleAiTutorial } from "./scale-ai-getting-started";
import { togetherAiTutorial } from "./together-ai-getting-started";
import { aiderTutorial } from "./aider-getting-started";
import { amazonQDeveloperTutorial } from "./amazon-q-developer-getting-started";
import { boltNewTutorial } from "./bolt-new-getting-started";
import { geminiCliTutorial } from "./gemini-cli-getting-started";
import { googleAntigravityTutorial } from "./google-antigravity-getting-started";
import { kiroTutorial } from "./kiro-getting-started";
import { openaiCodexCliTutorial } from "./openai-codex-cli-getting-started";
import { replitAgentTutorial } from "./replit-agent-getting-started";
import { v0Tutorial } from "./v0-getting-started";
import { figmaAiTutorial } from "./figma-ai-getting-started";
import { hubspotAiTutorial } from "./hubspot-ai-getting-started";
import { mailchimpAiTutorial } from "./mailchimp-ai-getting-started";
import { salesforceAgentforceTutorial } from "./salesforce-agentforce-getting-started";
import { shopifySidekickTutorial } from "./shopify-sidekick-getting-started";
import { squarespaceAiTutorial } from "./squarespace-ai-getting-started";
import { wixAiTutorial } from "./wix-ai-getting-started";
import { wordpressAiJetpackAiTutorial } from "./wordpress-ai-jetpack-ai-getting-started";
import { zoomAiCompanionTutorial } from "./zoom-ai-companion-getting-started";
import { chatpdfTutorial } from "./chatpdf-getting-started";
import { docsumoTutorial } from "./docsumo-getting-started";
import { nanonetsTutorial } from "./nanonets-getting-started";
import { reductoTutorial } from "./reducto-getting-started";
import { unriddleTutorial } from "./unriddle-getting-started";
import { upstageSolarTutorial } from "./upstage-solar-getting-started";
import { wondersharePdfelementAiTutorial } from "./wondershare-pdfelement-ai-getting-started";
import { duolingoMaxTutorial } from "./duolingo-max-getting-started";
import { khanAcademyKhanmigoTutorial } from "./khan-academy-khanmigo-getting-started";
import { quizletQChatTutorial } from "./quizlet-q-chat-getting-started";
import { speakLanguageAiTutorial } from "./speak-language-ai-getting-started";
import { alphasenseTutorial } from "./alphasense-getting-started";
import { bloombergGptTerminalAiTutorial } from "./bloomberg-gpt-terminal-ai-getting-started";
import { canopyTaxTutorial } from "./canopy-tax-getting-started";
import { rampIntelligenceTutorial } from "./ramp-intelligence-getting-started";
import { restbAiTutorial } from "./restb-ai-getting-started";
import { zillowAiZestimateTutorial } from "./zillow-ai-zestimate-getting-started";
import { inworldAiTutorial } from "./inworld-ai-getting-started";
import { ludoAiTutorial } from "./ludo-ai-getting-started";
import { meshyTutorial } from "./meshy-getting-started";
import { opusClipTutorial } from "./opus-clip-getting-started";
import { klapTutorial } from "./klap-getting-started";
import { scenarioTutorial } from "./scenario-getting-started";
import { topazLabsTutorial } from "./topaz-labs-getting-started";
import { wonderDynamicsWonderStudioTutorial } from "./wonder-dynamics-wonder-studio-getting-started";
import { dragonMedicalOneTutorial } from "./dragon-medical-one-getting-started";
import { healtheeTutorial } from "./healthee-getting-started";
import { pathaiTutorial } from "./pathai-getting-started";
import { vizAiTutorial } from "./viz-ai-getting-started";
import { nanoBananaTutorial } from "./nano-banana-getting-started";
import { gptImage15DallESuccessorTutorial } from "./gpt-image-1-5-dall-e-successor-getting-started";
import { microsoftDesignerTutorial } from "./microsoft-designer-getting-started";
import { ai21LabsJambaTutorial } from "./ai21-labs-jamba-getting-started";
import { alephAlphaLuminousTutorial } from "./aleph-alpha-luminous-getting-started";
import { cohereTutorial } from "./cohere-getting-started";
import { sakanaAiTutorial } from "./sakana-ai-getting-started";
import { casetextCocounselTutorial } from "./casetext-cocounsel-getting-started";
import { clioManageTutorial } from "./clio-manage-getting-started";
import { harveyAiTutorial } from "./harvey-ai-getting-started";
import { kiraSystemsTutorial } from "./kira-systems-getting-started";
import { luminanceTutorial } from "./luminance-getting-started";
import { spellbookTutorial } from "./spellbook-getting-started";
import { gpt4allTutorial } from "./gpt4all-getting-started";
import { llamaCppTutorial } from "./llama-cpp-getting-started";
import { localaiTutorial } from "./localai-getting-started";
import { textgenTutorial } from "./textgen-getting-started";
import { vllmTutorial } from "./vllm-getting-started";
import { memTutorial } from "./mem-getting-started";
import { tactiqTutorial } from "./tactiq-getting-started";
import { aivaTutorial } from "./aiva-getting-started";
import { googleLyria3Tutorial } from "./google-lyria-3-getting-started";
import { mubertTutorial } from "./mubert-getting-started";
import { soundrawTutorial } from "./soundraw-getting-started";
import { connectedPapersTutorial } from "./connected-papers-getting-started";
import { consensusTutorial } from "./consensus-getting-started";
import { glaspTutorial } from "./glasp-getting-started";
import { juliusAiTutorial } from "./julius-ai-getting-started";
import { litmapsTutorial } from "./litmaps-getting-started";
import { paperpalTutorial } from "./paperpal-getting-started";
import { researchRabbitTutorial } from "./research-rabbit-getting-started";
import { scholarcyTutorial } from "./scholarcy-getting-started";
import { scispaceTutorial } from "./scispace-getting-started";
import { sciteTutorial } from "./scite-getting-started";
import { semanticScholarTutorial } from "./semantic-scholar-getting-started";
import { trinkaAiTutorial } from "./trinka-ai-getting-started";
import { gongTutorial } from "./gong-getting-started";
import { outreachTutorial } from "./outreach-getting-started";
import { photoroomTutorial } from "./photoroom-getting-started";
import { semrushAiTutorial } from "./semrush-ai-getting-started";
import { surferSeoTutorial } from "./surfer-seo-getting-started";
import { jasperTutorial } from "./jasper-getting-started";
import { writesonicChatsonicTutorial } from "./writesonic-chatsonic-getting-started";
import { invideoAiTutorial } from "./invideo-ai-getting-started";
import { lumaDreamMachineRay3Tutorial } from "./luma-dream-machine-ray3-getting-started";
import { pictoryAiTutorial } from "./pictory-ai-getting-started";
import { beatovenAiTutorial } from "./beatoven-ai-getting-started";
import { murfAiTutorial } from "./murf-ai-getting-started";
import { activepiecesTutorial } from "./activepieces-getting-started";
import { lindyAiTutorial } from "./lindy-ai-getting-started";
import { microsoftPowerAutomateTutorial } from "./microsoft-power-automate-getting-started";
import { pabblyConnectTutorial } from "./pabbly-connect-getting-started";
import { relevanceAiTutorial } from "./relevance-ai-getting-started";
import { trayAiTutorial } from "./tray-ai-getting-started";
import { workatoTutorial } from "./workato-getting-started";
// Manual batch 1, 2026-10-15
import { deepseekTutorial } from "./deepseek-getting-started";
import { metaAiTutorial } from "./meta-ai-getting-started";
import { gammaTutorial } from "./gamma-getting-started";
import { capcutTutorial } from "./capcut-getting-started";
import { perplexityCometTutorial } from "./perplexity-comet-getting-started";
import { poeTutorial } from "./poe-getting-started";
import { qwenTutorial } from "./qwen-getting-started";
import { kimiTutorial } from "./kimi-getting-started";
import { quillbotTutorial } from "./quillbot-getting-started";

// PR 4 batch, 2026-10-23
import { openrouterTutorial } from "./openrouter-getting-started";
import { granolaTutorial } from "./granola-getting-started";
import { wisprFlowTutorial } from "./wispr-flow-getting-started";
import { apolloIoTutorial } from "./apollo-io-getting-started";
import { magicschoolTutorial } from "./magicschool-getting-started";
// Catalog audit 16, 2026-10-29
import { hermesAgentTutorial } from "./hermes-agent-getting-started";
// Catalog audit 32, 2026-11-02
import { pipecatTutorial } from "./pipecat-getting-started";
import { antigravityCliTutorial } from "./antigravity-cli-getting-started";
// New guides, 2026-11-26
import { magi2Tutorial } from "./magi-2-getting-started";
import { minimaxTutorial } from "./minimax-getting-started";
// Amazon Ergo catalog row, 2026-12-01
import { amazonErgoTutorial } from "./amazon-ergo-getting-started";

const byPlatformSlug: Record<string, PlatformTutorialData> = {
  [openrouterTutorial.platformSlug]: openrouterTutorial,
  [granolaTutorial.platformSlug]: granolaTutorial,
  [wisprFlowTutorial.platformSlug]: wisprFlowTutorial,
  [apolloIoTutorial.platformSlug]: apolloIoTutorial,
  [magicschoolTutorial.platformSlug]: magicschoolTutorial,
  [klingAiTutorial.platformSlug]: klingAiTutorial,
  [kreaTutorial.platformSlug]: kreaTutorial,
  [freepikAiTutorial.platformSlug]: freepikAiTutorial,
  [higgsfieldTutorial.platformSlug]: higgsfieldTutorial,
  [captionsTutorial.platformSlug]: captionsTutorial,
  [veedTutorial.platformSlug]: veedTutorial,
  [napkinAiTutorial.platformSlug]: napkinAiTutorial,
  [speechifyTutorial.platformSlug]: speechifyTutorial,
  [deeplTutorial.platformSlug]: deeplTutorial,
  [amazonBedrockTutorial.platformSlug]: amazonBedrockTutorial,
  [assemblyaiTutorial.platformSlug]: assemblyaiTutorial,
  [azureOpenaiServiceTutorial.platformSlug]: azureOpenaiServiceTutorial,
  [deepgramTutorial.platformSlug]: deepgramTutorial,
  [fireworksAiTutorial.platformSlug]: fireworksAiTutorial,
  [geminiEnterpriseAgentPlatformTutorial.platformSlug]: geminiEnterpriseAgentPlatformTutorial,
  [pineconeTutorial.platformSlug]: pineconeTutorial,
  [replicateTutorial.platformSlug]: replicateTutorial,
  [scaleAiTutorial.platformSlug]: scaleAiTutorial,
  [togetherAiTutorial.platformSlug]: togetherAiTutorial,
  [aiderTutorial.platformSlug]: aiderTutorial,
  [amazonQDeveloperTutorial.platformSlug]: amazonQDeveloperTutorial,
  [boltNewTutorial.platformSlug]: boltNewTutorial,
  [geminiCliTutorial.platformSlug]: geminiCliTutorial,
  [googleAntigravityTutorial.platformSlug]: googleAntigravityTutorial,
  [kiroTutorial.platformSlug]: kiroTutorial,
  [openaiCodexCliTutorial.platformSlug]: openaiCodexCliTutorial,
  [replitAgentTutorial.platformSlug]: replitAgentTutorial,
  [microsoftCopilotTutorial.platformSlug]: microsoftCopilotTutorial,
  [mistralVibeTutorial.platformSlug]: mistralVibeTutorial,
  [leonardoAiTutorial.platformSlug]: leonardoAiTutorial,
  [fluxTutorial.platformSlug]: fluxTutorial,
  [recraftTutorial.platformSlug]: recraftTutorial,
  [googleVeo31Tutorial.platformSlug]: googleVeo31Tutorial,
  [synthesiaTutorial.platformSlug]: synthesiaTutorial,
  [pikaTutorial.platformSlug]: pikaTutorial,
  [udioTutorial.platformSlug]: udioTutorial,
  [claudeCodeTutorial.platformSlug]: claudeCodeTutorial,
  [openWebuiTutorial.platformSlug]: openWebuiTutorial,
  [groqTutorial.platformSlug]: groqTutorial,
  [gumloopTutorial.platformSlug]: gumloopTutorial,
  [slackAiTutorial.platformSlug]: slackAiTutorial,
  [windsurfTutorial.platformSlug]: windsurfTutorial,
  [grokTutorial.platformSlug]: grokTutorial,
  [ideogramTutorial.platformSlug]: ideogramTutorial,
  [n8nTutorial.platformSlug]: n8nTutorial,
  [tldvTutorial.platformSlug]: tldvTutorial,
  [janTutorial.platformSlug]: janTutorial,
  [chatgptTutorial.platformSlug]: chatgptTutorial,
  [ollamaTutorial.platformSlug]: ollamaTutorial,
  [zapierTutorial.platformSlug]: zapierTutorial,
  [midjourneyTutorial.platformSlug]: midjourneyTutorial,
  [githubCopilotTutorial.platformSlug]: githubCopilotTutorial,
  [otterTutorial.platformSlug]: otterTutorial,
  [sunoTutorial.platformSlug]: sunoTutorial,
  [runwayTutorial.platformSlug]: runwayTutorial,
  [elevenlabsTutorial.platformSlug]: elevenlabsTutorial,
  [cursorTutorial.platformSlug]: cursorTutorial,
  [openaiApiTutorial.platformSlug]: openaiApiTutorial,
  [lovableTutorial.platformSlug]: lovableTutorial,
  [perplexityTutorial.platformSlug]: perplexityTutorial,
  [geminiNotebookTutorial.platformSlug]: geminiNotebookTutorial,
  [adobeFireflyTutorial.platformSlug]: adobeFireflyTutorial,
  [canvaAiTutorial.platformSlug]: canvaAiTutorial,
  [heygenTutorial.platformSlug]: heygenTutorial,
  [copyAiTutorial.platformSlug]: copyAiTutorial,
  [notionAiTutorial.platformSlug]: notionAiTutorial,
  [claudeTutorial.platformSlug]: claudeTutorial,
  [geminiTutorial.platformSlug]: geminiTutorial,
  [anthropicApiTutorial.platformSlug]: anthropicApiTutorial,
  [huggingFaceTutorial.platformSlug]: huggingFaceTutorial,
  [lmStudioTutorial.platformSlug]: lmStudioTutorial,
  [makeTutorial.platformSlug]: makeTutorial,
  [grammarlyTutorial.platformSlug]: grammarlyTutorial,
  [descriptTutorial.platformSlug]: descriptTutorial,
  [elicitTutorial.platformSlug]: elicitTutorial,
  [acrobatAiTutorial.platformSlug]: acrobatAiTutorial,
  [v0Tutorial.platformSlug]: v0Tutorial,
  [figmaAiTutorial.platformSlug]: figmaAiTutorial,
  [hubspotAiTutorial.platformSlug]: hubspotAiTutorial,
  [mailchimpAiTutorial.platformSlug]: mailchimpAiTutorial,
  [salesforceAgentforceTutorial.platformSlug]: salesforceAgentforceTutorial,
  [shopifySidekickTutorial.platformSlug]: shopifySidekickTutorial,
  [squarespaceAiTutorial.platformSlug]: squarespaceAiTutorial,
  [wixAiTutorial.platformSlug]: wixAiTutorial,
  [wordpressAiJetpackAiTutorial.platformSlug]: wordpressAiJetpackAiTutorial,
  [zoomAiCompanionTutorial.platformSlug]: zoomAiCompanionTutorial,
  [chatpdfTutorial.platformSlug]: chatpdfTutorial,
  [docsumoTutorial.platformSlug]: docsumoTutorial,
  [nanonetsTutorial.platformSlug]: nanonetsTutorial,
  [reductoTutorial.platformSlug]: reductoTutorial,
  [unriddleTutorial.platformSlug]: unriddleTutorial,
  [upstageSolarTutorial.platformSlug]: upstageSolarTutorial,
  [wondersharePdfelementAiTutorial.platformSlug]: wondersharePdfelementAiTutorial,
  [duolingoMaxTutorial.platformSlug]: duolingoMaxTutorial,
  [khanAcademyKhanmigoTutorial.platformSlug]: khanAcademyKhanmigoTutorial,
  [quizletQChatTutorial.platformSlug]: quizletQChatTutorial,
  [speakLanguageAiTutorial.platformSlug]: speakLanguageAiTutorial,
  [alphasenseTutorial.platformSlug]: alphasenseTutorial,
  [bloombergGptTerminalAiTutorial.platformSlug]: bloombergGptTerminalAiTutorial,
  [canopyTaxTutorial.platformSlug]: canopyTaxTutorial,
  [rampIntelligenceTutorial.platformSlug]: rampIntelligenceTutorial,
  [restbAiTutorial.platformSlug]: restbAiTutorial,
  [zillowAiZestimateTutorial.platformSlug]: zillowAiZestimateTutorial,
  [inworldAiTutorial.platformSlug]: inworldAiTutorial,
  [ludoAiTutorial.platformSlug]: ludoAiTutorial,
  [meshyTutorial.platformSlug]: meshyTutorial,
  [opusClipTutorial.platformSlug]: opusClipTutorial,
  [klapTutorial.platformSlug]: klapTutorial,
  [scenarioTutorial.platformSlug]: scenarioTutorial,
  [topazLabsTutorial.platformSlug]: topazLabsTutorial,
  [wonderDynamicsWonderStudioTutorial.platformSlug]: wonderDynamicsWonderStudioTutorial,
  [dragonMedicalOneTutorial.platformSlug]: dragonMedicalOneTutorial,
  [healtheeTutorial.platformSlug]: healtheeTutorial,
  [pathaiTutorial.platformSlug]: pathaiTutorial,
  [vizAiTutorial.platformSlug]: vizAiTutorial,
  [nanoBananaTutorial.platformSlug]: nanoBananaTutorial,
  [gptImage15DallESuccessorTutorial.platformSlug]: gptImage15DallESuccessorTutorial,
  [microsoftDesignerTutorial.platformSlug]: microsoftDesignerTutorial,
  [ai21LabsJambaTutorial.platformSlug]: ai21LabsJambaTutorial,
  [alephAlphaLuminousTutorial.platformSlug]: alephAlphaLuminousTutorial,
  [cohereTutorial.platformSlug]: cohereTutorial,
  [sakanaAiTutorial.platformSlug]: sakanaAiTutorial,
  [casetextCocounselTutorial.platformSlug]: casetextCocounselTutorial,
  [clioManageTutorial.platformSlug]: clioManageTutorial,
  [harveyAiTutorial.platformSlug]: harveyAiTutorial,
  [kiraSystemsTutorial.platformSlug]: kiraSystemsTutorial,
  [luminanceTutorial.platformSlug]: luminanceTutorial,
  [spellbookTutorial.platformSlug]: spellbookTutorial,
  [gpt4allTutorial.platformSlug]: gpt4allTutorial,
  [llamaCppTutorial.platformSlug]: llamaCppTutorial,
  [localaiTutorial.platformSlug]: localaiTutorial,
  [textgenTutorial.platformSlug]: textgenTutorial,
  [vllmTutorial.platformSlug]: vllmTutorial,
  [memTutorial.platformSlug]: memTutorial,
  [tactiqTutorial.platformSlug]: tactiqTutorial,
  [aivaTutorial.platformSlug]: aivaTutorial,
  [googleLyria3Tutorial.platformSlug]: googleLyria3Tutorial,
  [mubertTutorial.platformSlug]: mubertTutorial,
  [soundrawTutorial.platformSlug]: soundrawTutorial,
  [connectedPapersTutorial.platformSlug]: connectedPapersTutorial,
  [consensusTutorial.platformSlug]: consensusTutorial,
  [glaspTutorial.platformSlug]: glaspTutorial,
  [juliusAiTutorial.platformSlug]: juliusAiTutorial,
  [litmapsTutorial.platformSlug]: litmapsTutorial,
  [paperpalTutorial.platformSlug]: paperpalTutorial,
  [researchRabbitTutorial.platformSlug]: researchRabbitTutorial,
  [scholarcyTutorial.platformSlug]: scholarcyTutorial,
  [scispaceTutorial.platformSlug]: scispaceTutorial,
  [sciteTutorial.platformSlug]: sciteTutorial,
  [semanticScholarTutorial.platformSlug]: semanticScholarTutorial,
  [trinkaAiTutorial.platformSlug]: trinkaAiTutorial,
  [gongTutorial.platformSlug]: gongTutorial,
  [outreachTutorial.platformSlug]: outreachTutorial,
  [photoroomTutorial.platformSlug]: photoroomTutorial,
  [semrushAiTutorial.platformSlug]: semrushAiTutorial,
  [surferSeoTutorial.platformSlug]: surferSeoTutorial,
  [jasperTutorial.platformSlug]: jasperTutorial,
  [writesonicChatsonicTutorial.platformSlug]: writesonicChatsonicTutorial,
  [invideoAiTutorial.platformSlug]: invideoAiTutorial,
  [lumaDreamMachineRay3Tutorial.platformSlug]: lumaDreamMachineRay3Tutorial,
  [pictoryAiTutorial.platformSlug]: pictoryAiTutorial,
  [beatovenAiTutorial.platformSlug]: beatovenAiTutorial,
  [murfAiTutorial.platformSlug]: murfAiTutorial,
  [activepiecesTutorial.platformSlug]: activepiecesTutorial,
  [lindyAiTutorial.platformSlug]: lindyAiTutorial,
  [microsoftPowerAutomateTutorial.platformSlug]: microsoftPowerAutomateTutorial,
  [pabblyConnectTutorial.platformSlug]: pabblyConnectTutorial,
  [relevanceAiTutorial.platformSlug]: relevanceAiTutorial,
  [trayAiTutorial.platformSlug]: trayAiTutorial,
  [workatoTutorial.platformSlug]: workatoTutorial,
  [deepseekTutorial.platformSlug]: deepseekTutorial,
  [metaAiTutorial.platformSlug]: metaAiTutorial,
  [gammaTutorial.platformSlug]: gammaTutorial,
  [capcutTutorial.platformSlug]: capcutTutorial,
  [perplexityCometTutorial.platformSlug]: perplexityCometTutorial,
  [poeTutorial.platformSlug]: poeTutorial,
  [qwenTutorial.platformSlug]: qwenTutorial,
  [kimiTutorial.platformSlug]: kimiTutorial,
  [quillbotTutorial.platformSlug]: quillbotTutorial,
  // PR 5 batch, 2026-10-23
  [comfyuiTutorial.platformSlug]: comfyuiTutorial,
  [firefliesAiTutorial.platformSlug]: firefliesAiTutorial,
  [manusTutorial.platformSlug]: manusTutorial,
  [stabilityAiTutorial.platformSlug]: stabilityAiTutorial,
  // PR 6 batch, 2026-10-24
  [fathomTutorial.platformSlug]: fathomTutorial,
  [clineTutorial.platformSlug]: clineTutorial,
  [clayTutorial.platformSlug]: clayTutorial,
  [openevidenceTutorial.platformSlug]: openevidenceTutorial,
  [readAiTutorial.platformSlug]: readAiTutorial,
  // Catalog audit 16, 2026-10-29
  [hermesAgentTutorial.platformSlug]: hermesAgentTutorial,
  // Catalog audit 32, 2026-11-02
  [pipecatTutorial.platformSlug]: pipecatTutorial,
  [antigravityCliTutorial.platformSlug]: antigravityCliTutorial,
  [magi2Tutorial.platformSlug]: magi2Tutorial,
  [minimaxTutorial.platformSlug]: minimaxTutorial,
  [amazonErgoTutorial.platformSlug]: amazonErgoTutorial,
};

export function getStaticTutorialForPlatform(platformSlug: string): PlatformTutorialData | undefined {
  return byPlatformSlug[platformSlug];
}

export function listRegisteredTutorials(): PlatformTutorialData[] {
  return Object.values(byPlatformSlug);
}

/** The tutorial's own indexable page. 404s when no tutorial or Platform row exists. */
export function tutorialGuidePath(platformSlug: string): string {
  return `/platform/${platformSlug}/guide`;
}

export type {
  AccessTier,
  TutorialArchetype,
  CapabilityTriad,
  StarterAction,
  SetupGuidance,
  PlatformTutorialData,
} from "./types";
