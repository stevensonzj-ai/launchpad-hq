import anthropicApiFacts from "./anthropic-api";
import mubertFacts from "./mubert";
import elevenLabsFacts from "./elevenlabs";
import deepgramFacts from "./deepgram";
import apolloIoFacts from "./apollo-io";
import briskTeachingFacts from "./brisk-teaching";
import capcutFacts from "./capcut";
import captionsFacts from "./captions";
import characterAiFacts from "./character-ai";
import chatgptFacts from "./chatgpt";
import clayFacts from "./clay";
import cleoFacts from "./cleo";
import comfyuiFacts from "./comfyui";
import deepseekFacts from "./deepseek";
import deeplFacts from "./deepl";
import doximityGptFacts from "./doximity-gpt";
import evenupFacts from "./evenup";
import fathomFacts from "./fathom";
import firecrawlFacts from "./firecrawl";
import firefliesAiFacts from "./fireflies-ai";
import freepikAiFacts from "./freepik-ai";
import gammaFacts from "./gamma";
import gensparkFacts from "./genspark";
import poeFacts from "./poe";
import granolaFacts from "./granola";
import grokFacts from "./grok";
import grokBotFacts from "./grok-bot";
import hedraFacts from "./hedra";
import higgsfieldFacts from "./higgsfield";
import invideoAiFacts from "./invideo-ai";
import jasperFacts from "./jasper";
import jenniAiFacts from "./jenni-ai";
import jetbrainsAiFacts from "./jetbrains-ai";
import kimiFacts from "./kimi";
import klingAiFacts from "./kling-ai";
import kreaFacts from "./krea";
import krispFacts from "./krisp";
import legoraFacts from "./legora";
import lindyAiFacts from "./lindy-ai";
import magicschoolFacts from "./magicschool";
import metaAiFacts from "./meta-ai";
import napkinAiFacts from "./napkin-ai";
import monarchFacts from "./monarch";
import openaiApiFacts from "./openai-api";
import openrouterFacts from "./openrouter";
import perplexityCometFacts from "./perplexity-comet";
import quillbotFacts from "./quillbot";
import qwenFacts from "./qwen";
import retellAiFacts from "./retell-ai";
import sarvamAiFacts from "./sarvam-ai";
import speechifyFacts from "./speechify";
import vapiFacts from "./vapi";
import veedFacts from "./veed";
import warpFacts from "./warp";
import wisprFlowFacts from "./wispr-flow";
import writesonicChatsonicFacts from "./writesonic-chatsonic";
import sora2Facts from "./sora-2";
import playHtFacts from "./play-ht";
import relayAppFacts from "./relay-app";
import kakaoBrainKarloFacts from "./kakao-brain-karlo";
import googleAntigravityFacts from "./google-antigravity";
import runwayForEducationFacts from "./runway-for-education";
import tabnineFacts from "./tabnine";
import windsurfFacts from "./windsurf";
import geminiNotebookFacts from "./gemini-notebook";
import surferSeoFacts from "./surfer-seo";
import wonderDynamicsWonderStudioFacts from "./wonder-dynamics-wonder-studio";
import unriddleFacts from "./unriddle";
import kiraSystemsFacts from "./kira-systems";
import casetextCocounselFacts from "./casetext-cocounsel";
import lexisPlusAiFacts from "./lexis-plus-ai";
import alephAlphaLuminousFacts from "./aleph-alpha-luminous";
// Guide prices pass, 2026-10-25.
import inworldAiFacts from "./inworld-ai";
import readAiFacts from "./read-ai";
import n8nFacts from "./n8n";
import mistralVibeFacts from "./mistral-vibe";
// Catalog batch 2026-10-26.
import claudeFacts from "./claude";
import claudeCodeFacts from "./claude-code";
import ideogramFacts from "./ideogram";
import minimaxFacts from "./minimax";
// Search relevance + career tools, 2026-10-26 (catalog audit 9).
import tealFacts from "./teal";
import kickresumeFacts from "./kickresume";
import reziFacts from "./rezi";
// Search relevance second-check pass, 2026-10-26: most-queried catalog_only tools.
import grammarlyFacts from "./grammarly";
import notionAiFacts from "./notion-ai";
import perplexityAiFacts from "./perplexity-ai";
import geminiFacts from "./gemini";
import microsoftCopilotFacts from "./microsoft-copilot";
import canvaAiMagicStudioFacts from "./canva-ai-magic-studio";
import recraftFacts from "./recraft";
// MCP phase 1b, 2026-10-26: RA fact check (catalog audit 10).
import otterAiFacts from "./otter-ai";
import midjourneyFacts from "./midjourney";
import githubCopilotFacts from "./github-copilot";
import zoomAiCompanionFacts from "./zoom-ai-companion";
import juliusAiFacts from "./julius-ai";
import elicitFacts from "./elicit";
import opusClipFacts from "./opus-clip";
import klapFacts from "./klap";
import sunoFacts from "./suno";
// Guide PR D, 2026-10-29: renames, the Clarifai hide and Scite.
import geminiEnterpriseAgentPlatformFacts from "./gemini-enterprise-agent-platform";
import nanoBananaFacts from "./nano-banana";
import textgenFacts from "./textgen";
import clarifaiFacts from "./clarifai";
import sciteFacts from "./scite";
// Catalog audit 16, 2026-10-29: Hermes Agent (new row).
import hermesAgentFacts from "./hermes-agent";
// 2026-12-21: Mem shutdown notice (Zach chose to retire the guide).
import memFacts from "./mem";
// Catalog audit 32, 2026-11-02: Pipecat (new row, next to Deepgram).
import pipecatFacts from "./pipecat";
// X-watch 2026-11-05: Tencent Hy4 and LongCat 2.5 (new rows).
import tencentHy4Facts from "./tencent-hy4";
import longcat25Facts from "./longcat-2-5";
// X-watch 2026-11-12: Muse Ember and Gemini Decisions API (new rows).
import museEmberFacts from "./muse-ember";
import geminiDecisionsApiFacts from "./gemini-decisions-api";
// MAGI-2 catalog row, 2026-11-26.
import magi2Facts from "./magi-2";
// Amazon Ergo catalog row, 2026-12-01.
import amazonErgoFacts from "./amazon-ergo";
import stepfunFacts from "./stepfun";
import zAiFacts from "./z-ai";
import fishAudioFacts from "./fish-audio";
// Stale facts batch 1, 2026-10-29 (catalog audit 17).
import ai21LabsJambaFacts from "./ai21-labs-jamba";
import connectedPapersFacts from "./connected-papers";
import consensusFacts from "./consensus";
import docsumoFacts from "./docsumo";
import figmaAiFacts from "./figma-ai";
import fireworksAiFacts from "./fireworks-ai";
import gptImage15DallESuccessorFacts from "./gpt-image-1-5-dall-e-successor";
import gpt4allFacts from "./gpt4all";
import groqFacts from "./groq";
import gumloopFacts from "./gumloop";
import hubspotAiFacts from "./hubspot-ai";
import huggingFaceFacts from "./hugging-face";
import janFacts from "./jan";
import litmapsFacts from "./litmaps";
import llamaCppFacts from "./llama-cpp";
import lmStudioFacts from "./lm-studio";
import localaiFacts from "./localai";
import ludoAiFacts from "./ludo-ai";
import mailchimpAiFacts from "./mailchimp-ai";
import meshyFacts from "./meshy";
import nanonetsFacts from "./nanonets";
import pabblyConnectFacts from "./pabbly-connect";
import paperpalFacts from "./paperpal";
import reductoFacts from "./reducto";
import relevanceAiFacts from "./relevance-ai";
import replicateFacts from "./replicate";
import researchRabbitFacts from "./research-rabbit";
import sakanaAiFacts from "./sakana-ai";
import salesforceAgentforceFacts from "./salesforce-agentforce";
import scenarioFacts from "./scenario";
import semanticScholarFacts from "./semantic-scholar";
import shopifySidekickFacts from "./shopify-sidekick";
import slackAiFacts from "./slack-ai";
import squarespaceAiFacts from "./squarespace-ai";
import trayAiFacts from "./tray-ai";
import trinkaAiFacts from "./trinka-ai";
import upstageSolarFacts from "./upstage-solar";
import vllmFacts from "./vllm";
import wixAiFacts from "./wix-ai";
import wordpressAiJetpackAiFacts from "./wordpress-ai-jetpack-ai";
import workatoFacts from "./workato";
import aiderFacts from "./aider";
import geminiCliFacts from "./gemini-cli";
import ollamaFacts from "./ollama";
import openaiCodexCliFacts from "./openai-codex-cli";
import leonardoAiFacts from "./leonardo-ai";
import microsoftDesignerFacts from "./microsoft-designer";
import microsoftPowerAutomateFacts from "./microsoft-power-automate";
import dragonMedicalOneFacts from "./dragon-medical-one";
import healtheeFacts from "./healthee";
import vizAiFacts from "./viz-ai";
// Stale facts batch 3, 2026-10-29 (catalog audit 19).
import pathaiFacts from "./pathai";
import alphasenseFacts from "./alphasense";
import bloombergGptTerminalAiFacts from "./bloomberg-gpt-terminal-ai";
import rampIntelligenceFacts from "./ramp-intelligence";
import canopyTaxFacts from "./canopy-tax";
import zillowAiZestimateFacts from "./zillow-ai-zestimate";
import restbAiFacts from "./restb-ai";
import scaleAiFacts from "./scale-ai";
import khanAcademyKhanmigoFacts from "./khan-academy-khanmigo";
import duolingoMaxFacts from "./duolingo-max";
import speakLanguageAiFacts from "./speak-language-ai";
import gongFacts from "./gong";
import outreachFacts from "./outreach";
import semrushAiFacts from "./semrush-ai";
import udioFacts from "./udio";
import aivaFacts from "./aiva";
import beatovenAiFacts from "./beatoven-ai";
import googleLyria3Facts from "./google-lyria-3";
import soundrawFacts from "./soundraw";
import murfAiFacts from "./murf-ai";
import glaspFacts from "./glasp";
// Research Analyst browser check of batch 3, 2026-10-29 (catalog audit 20).
import quizletQChatFacts from "./quizlet-q-chat";
// Catalog audit 19, 2026-10-29: Antigravity CLI (new row).
import antigravityCliFacts from "./antigravity-cli";
// Research Analyst browser check of batch 4, 2026-10-29 (catalog audit 21).
import clioManageFacts from "./clio-manage";
import scholarcyFacts from "./scholarcy";
import clineFacts from "./cline";
import harveyAiFacts from "./harvey-ai";
import luminanceFacts from "./luminance";
import scispaceFacts from "./scispace";
import spellbookFacts from "./spellbook";
import adobeFireflyFacts from "./adobe-firefly";
import topazLabsFacts from "./topaz-labs";
import cohereFacts from "./cohere";
import adobeAcrobatAiAssistantFacts from "./adobe-acrobat-ai-assistant";
import chatpdfFacts from "./chatpdf";
import wondersharePdfelementAiFacts from "./wondershare-pdfelement-ai";
import amazonBedrockFacts from "./amazon-bedrock";
import azureOpenaiServiceFacts from "./azure-openai-service";
import amazonQDeveloperFacts from "./amazon-q-developer";
import googleVeo31Facts from "./google-veo-3-1";
import openWebuiFacts from "./open-webui";
import naverHyperclovaXCueFacts from "./naver-hyperclova-x-cue";
import type { ToolFacts } from "./types";
import activepiecesFacts from "./activepieces";
import boltNewFacts from "./bolt-new";
import pineconeFacts from "./pinecone";
import replitAgentFacts from "./replit-agent";
import togetherAiFacts from "./together-ai";
import copyAiFacts from "./copy-ai";
import fluxFacts from "./flux";
import kiroFacts from "./kiro";
import lumaDreamMachineRay3Facts from "./luma-dream-machine-ray3";
import runwayFacts from "./runway";
import stabilityAiFacts from "./stability-ai";
import tactiqFacts from "./tactiq";
import cursorFacts from "./cursor";
import heygenFacts from "./heygen";
import pictoryAiFacts from "./pictory-ai";
import assemblyaiFacts from "./assemblyai";
import descriptFacts from "./descript";
import manusFacts from "./manus";
import pikaFacts from "./pika";
import synthesiaFacts from "./synthesia";
import tlDvFacts from "./tl-dv";
import v0Facts from "./v0";
import zapierFacts from "./zapier";

export const REGISTERED_TOOL_FACTS: Record<string, ToolFacts> = {
  [anthropicApiFacts.slug]: anthropicApiFacts,
  [mubertFacts.slug]: mubertFacts,
  [elevenLabsFacts.slug]: elevenLabsFacts,
  [deepgramFacts.slug]: deepgramFacts,
  [apolloIoFacts.slug]: apolloIoFacts,
  [briskTeachingFacts.slug]: briskTeachingFacts,
  [capcutFacts.slug]: capcutFacts,
  [captionsFacts.slug]: captionsFacts,
  [characterAiFacts.slug]: characterAiFacts,
  [chatgptFacts.slug]: chatgptFacts,
  [clayFacts.slug]: clayFacts,
  [cleoFacts.slug]: cleoFacts,
  [comfyuiFacts.slug]: comfyuiFacts,
  [deepseekFacts.slug]: deepseekFacts,
  [deeplFacts.slug]: deeplFacts,
  [doximityGptFacts.slug]: doximityGptFacts,
  [evenupFacts.slug]: evenupFacts,
  [fathomFacts.slug]: fathomFacts,
  [firecrawlFacts.slug]: firecrawlFacts,
  [firefliesAiFacts.slug]: firefliesAiFacts,
  [freepikAiFacts.slug]: freepikAiFacts,
  [gammaFacts.slug]: gammaFacts,
  [gensparkFacts.slug]: gensparkFacts,
  [poeFacts.slug]: poeFacts,
  [granolaFacts.slug]: granolaFacts,
  [grokFacts.slug]: grokFacts,
  [grokBotFacts.slug]: grokBotFacts,
  [hedraFacts.slug]: hedraFacts,
  [higgsfieldFacts.slug]: higgsfieldFacts,
  [invideoAiFacts.slug]: invideoAiFacts,
  [jasperFacts.slug]: jasperFacts,
  [jenniAiFacts.slug]: jenniAiFacts,
  [jetbrainsAiFacts.slug]: jetbrainsAiFacts,
  [kimiFacts.slug]: kimiFacts,
  [klingAiFacts.slug]: klingAiFacts,
  [kreaFacts.slug]: kreaFacts,
  [krispFacts.slug]: krispFacts,
  [legoraFacts.slug]: legoraFacts,
  [lindyAiFacts.slug]: lindyAiFacts,
  [magicschoolFacts.slug]: magicschoolFacts,
  [metaAiFacts.slug]: metaAiFacts,
  [napkinAiFacts.slug]: napkinAiFacts,
  [monarchFacts.slug]: monarchFacts,
  [openaiApiFacts.slug]: openaiApiFacts,
  [openrouterFacts.slug]: openrouterFacts,
  [perplexityCometFacts.slug]: perplexityCometFacts,
  [quillbotFacts.slug]: quillbotFacts,
  [qwenFacts.slug]: qwenFacts,
  [retellAiFacts.slug]: retellAiFacts,
  [sarvamAiFacts.slug]: sarvamAiFacts,
  [speechifyFacts.slug]: speechifyFacts,
  [vapiFacts.slug]: vapiFacts,
  [veedFacts.slug]: veedFacts,
  [warpFacts.slug]: warpFacts,
  [wisprFlowFacts.slug]: wisprFlowFacts,
  [writesonicChatsonicFacts.slug]: writesonicChatsonicFacts,
  // Catalog accuracy cleanup, 2026-10-20: status / rename / URL fixes.
  [sora2Facts.slug]: sora2Facts,
  [playHtFacts.slug]: playHtFacts,
  [relayAppFacts.slug]: relayAppFacts,
  [kakaoBrainKarloFacts.slug]: kakaoBrainKarloFacts,
  [googleAntigravityFacts.slug]: googleAntigravityFacts,
  [runwayForEducationFacts.slug]: runwayForEducationFacts,
  [tabnineFacts.slug]: tabnineFacts,
  [windsurfFacts.slug]: windsurfFacts,
  [geminiNotebookFacts.slug]: geminiNotebookFacts,
  [surferSeoFacts.slug]: surferSeoFacts,
  [wonderDynamicsWonderStudioFacts.slug]: wonderDynamicsWonderStudioFacts,
  [unriddleFacts.slug]: unriddleFacts,
  [kiraSystemsFacts.slug]: kiraSystemsFacts,
  [casetextCocounselFacts.slug]: casetextCocounselFacts,
  [lexisPlusAiFacts.slug]: lexisPlusAiFacts,
  [alephAlphaLuminousFacts.slug]: alephAlphaLuminousFacts,
  // Guide prices pass, 2026-10-25: catalog homes for prices guides cite, and the Le Chat -> Vibe rename.
  [inworldAiFacts.slug]: inworldAiFacts,
  [readAiFacts.slug]: readAiFacts,
  [n8nFacts.slug]: n8nFacts,
  [mistralVibeFacts.slug]: mistralVibeFacts,
  // Catalog batch 2026-10-26: Kimi K3.1 Pro, MiniMax M3.1 Flash, Ideogram Vector, Claude auto mode, Claude on Google Cloud.
  [claudeFacts.slug]: claudeFacts,
  [claudeCodeFacts.slug]: claudeCodeFacts,
  [ideogramFacts.slug]: ideogramFacts,
  [minimaxFacts.slug]: minimaxFacts,
  // Search relevance + career tools, 2026-10-26: new Career & Job Search rows (audit 9).
  [tealFacts.slug]: tealFacts,
  [kickresumeFacts.slug]: kickresumeFacts,
  [reziFacts.slug]: reziFacts,
  // Search relevance second-check pass, 2026-10-26 (gathered, unverified).
  [grammarlyFacts.slug]: grammarlyFacts,
  [notionAiFacts.slug]: notionAiFacts,
  [perplexityAiFacts.slug]: perplexityAiFacts,
  [geminiFacts.slug]: geminiFacts,
  [microsoftCopilotFacts.slug]: microsoftCopilotFacts,
  [canvaAiMagicStudioFacts.slug]: canvaAiMagicStudioFacts,
  [recraftFacts.slug]: recraftFacts,
  // MCP phase 1b, 2026-10-26: RA fact check (catalog audit 10).
  [otterAiFacts.slug]: otterAiFacts,
  [midjourneyFacts.slug]: midjourneyFacts,
  [githubCopilotFacts.slug]: githubCopilotFacts,
  [zoomAiCompanionFacts.slug]: zoomAiCompanionFacts,
  [juliusAiFacts.slug]: juliusAiFacts,
  [elicitFacts.slug]: elicitFacts,
  [opusClipFacts.slug]: opusClipFacts,
  [klapFacts.slug]: klapFacts,
  [sunoFacts.slug]: sunoFacts,
  // Guide PR D, 2026-10-29: renames, the Clarifai hide and Scite.
  [geminiEnterpriseAgentPlatformFacts.slug]: geminiEnterpriseAgentPlatformFacts,
  [nanoBananaFacts.slug]: nanoBananaFacts,
  [textgenFacts.slug]: textgenFacts,
  [clarifaiFacts.slug]: clarifaiFacts,
  [memFacts.slug]: memFacts,
  [sciteFacts.slug]: sciteFacts,
  // Catalog audit 16, 2026-10-29: Hermes Agent (new row, provisional pricing).
  [hermesAgentFacts.slug]: hermesAgentFacts,
  // Catalog audit 32, 2026-11-02: Pipecat (new row).
  [pipecatFacts.slug]: pipecatFacts,
  // X-watch 2026-11-05: Tencent Hy4 and LongCat 2.5 (new rows).
  [tencentHy4Facts.slug]: tencentHy4Facts,
  [longcat25Facts.slug]: longcat25Facts,
  // X-watch 2026-11-12: Muse Ember and Gemini Decisions API (new rows).
  [museEmberFacts.slug]: museEmberFacts,
  [geminiDecisionsApiFacts.slug]: geminiDecisionsApiFacts,
  [magi2Facts.slug]: magi2Facts,
  // Amazon Ergo catalog row, 2026-12-01.
  [amazonErgoFacts.slug]: amazonErgoFacts,
  // Catalog rows 2026-12-03: StepFun, Z.ai, Fish Audio.
  [stepfunFacts.slug]: stepfunFacts,
  [zAiFacts.slug]: zAiFacts,
  [fishAudioFacts.slug]: fishAudioFacts,
  // Stale facts batch 1, 2026-10-29 (catalog audit 17).
  [ai21LabsJambaFacts.slug]: ai21LabsJambaFacts,
  [connectedPapersFacts.slug]: connectedPapersFacts,
  [consensusFacts.slug]: consensusFacts,
  [docsumoFacts.slug]: docsumoFacts,
  [figmaAiFacts.slug]: figmaAiFacts,
  [fireworksAiFacts.slug]: fireworksAiFacts,
  [gptImage15DallESuccessorFacts.slug]: gptImage15DallESuccessorFacts,
  [gpt4allFacts.slug]: gpt4allFacts,
  [groqFacts.slug]: groqFacts,
  [gumloopFacts.slug]: gumloopFacts,
  [hubspotAiFacts.slug]: hubspotAiFacts,
  [huggingFaceFacts.slug]: huggingFaceFacts,
  [janFacts.slug]: janFacts,
  [litmapsFacts.slug]: litmapsFacts,
  [llamaCppFacts.slug]: llamaCppFacts,
  [lmStudioFacts.slug]: lmStudioFacts,
  [localaiFacts.slug]: localaiFacts,
  [ludoAiFacts.slug]: ludoAiFacts,
  [mailchimpAiFacts.slug]: mailchimpAiFacts,
  [meshyFacts.slug]: meshyFacts,
  [nanonetsFacts.slug]: nanonetsFacts,
  [pabblyConnectFacts.slug]: pabblyConnectFacts,
  [paperpalFacts.slug]: paperpalFacts,
  [reductoFacts.slug]: reductoFacts,
  [relevanceAiFacts.slug]: relevanceAiFacts,
  [replicateFacts.slug]: replicateFacts,
  [researchRabbitFacts.slug]: researchRabbitFacts,
  [sakanaAiFacts.slug]: sakanaAiFacts,
  [salesforceAgentforceFacts.slug]: salesforceAgentforceFacts,
  [scenarioFacts.slug]: scenarioFacts,
  [semanticScholarFacts.slug]: semanticScholarFacts,
  [shopifySidekickFacts.slug]: shopifySidekickFacts,
  [slackAiFacts.slug]: slackAiFacts,
  [squarespaceAiFacts.slug]: squarespaceAiFacts,
  [trayAiFacts.slug]: trayAiFacts,
  [trinkaAiFacts.slug]: trinkaAiFacts,
  [upstageSolarFacts.slug]: upstageSolarFacts,
  [vllmFacts.slug]: vllmFacts,
  [wixAiFacts.slug]: wixAiFacts,
  [wordpressAiJetpackAiFacts.slug]: wordpressAiJetpackAiFacts,
  [workatoFacts.slug]: workatoFacts,
  [aiderFacts.slug]: aiderFacts,
  [geminiCliFacts.slug]: geminiCliFacts,
  [ollamaFacts.slug]: ollamaFacts,
  [openaiCodexCliFacts.slug]: openaiCodexCliFacts,
  [leonardoAiFacts.slug]: leonardoAiFacts,
  [microsoftDesignerFacts.slug]: microsoftDesignerFacts,
  [microsoftPowerAutomateFacts.slug]: microsoftPowerAutomateFacts,
  [dragonMedicalOneFacts.slug]: dragonMedicalOneFacts,
  [healtheeFacts.slug]: healtheeFacts,
  [vizAiFacts.slug]: vizAiFacts,
  // Stale facts batch 3, 2026-10-29 (catalog audit 19).
  [pathaiFacts.slug]: pathaiFacts,
  [alphasenseFacts.slug]: alphasenseFacts,
  [bloombergGptTerminalAiFacts.slug]: bloombergGptTerminalAiFacts,
  [rampIntelligenceFacts.slug]: rampIntelligenceFacts,
  [canopyTaxFacts.slug]: canopyTaxFacts,
  [zillowAiZestimateFacts.slug]: zillowAiZestimateFacts,
  [restbAiFacts.slug]: restbAiFacts,
  [scaleAiFacts.slug]: scaleAiFacts,
  [khanAcademyKhanmigoFacts.slug]: khanAcademyKhanmigoFacts,
  [duolingoMaxFacts.slug]: duolingoMaxFacts,
  [speakLanguageAiFacts.slug]: speakLanguageAiFacts,
  [gongFacts.slug]: gongFacts,
  [outreachFacts.slug]: outreachFacts,
  [semrushAiFacts.slug]: semrushAiFacts,
  [udioFacts.slug]: udioFacts,
  [aivaFacts.slug]: aivaFacts,
  [beatovenAiFacts.slug]: beatovenAiFacts,
  [googleLyria3Facts.slug]: googleLyria3Facts,
  [soundrawFacts.slug]: soundrawFacts,
  [quizletQChatFacts.slug]: quizletQChatFacts,
  [murfAiFacts.slug]: murfAiFacts,
  [glaspFacts.slug]: glaspFacts,
  // Catalog audit 19, 2026-10-29: Antigravity CLI (new row).
  [antigravityCliFacts.slug]: antigravityCliFacts,
  // Catalog audit 21, 2026-10-29: Research Analyst browser check of batch 4.
  [clioManageFacts.slug]: clioManageFacts,
  [scholarcyFacts.slug]: scholarcyFacts,
  // Catalog audit 20, 2026-10-29: stale facts batch 4.
  [clineFacts.slug]: clineFacts,
  [harveyAiFacts.slug]: harveyAiFacts,
  [luminanceFacts.slug]: luminanceFacts,
  [scispaceFacts.slug]: scispaceFacts,
  [spellbookFacts.slug]: spellbookFacts,
  [adobeFireflyFacts.slug]: adobeFireflyFacts,
  [topazLabsFacts.slug]: topazLabsFacts,
  [cohereFacts.slug]: cohereFacts,
  [adobeAcrobatAiAssistantFacts.slug]: adobeAcrobatAiAssistantFacts,
  [chatpdfFacts.slug]: chatpdfFacts,
  [wondersharePdfelementAiFacts.slug]: wondersharePdfelementAiFacts,
  [amazonBedrockFacts.slug]: amazonBedrockFacts,
  [azureOpenaiServiceFacts.slug]: azureOpenaiServiceFacts,
  [amazonQDeveloperFacts.slug]: amazonQDeveloperFacts,
  [googleVeo31Facts.slug]: googleVeo31Facts,
  [openWebuiFacts.slug]: openWebuiFacts,
  [naverHyperclovaXCueFacts.slug]: naverHyperclovaXCueFacts,
  [activepiecesFacts.slug]: activepiecesFacts,
  [boltNewFacts.slug]: boltNewFacts,
  [pineconeFacts.slug]: pineconeFacts,
  [replitAgentFacts.slug]: replitAgentFacts,
  [togetherAiFacts.slug]: togetherAiFacts,
  [copyAiFacts.slug]: copyAiFacts,
  [fluxFacts.slug]: fluxFacts,
  [kiroFacts.slug]: kiroFacts,
  [lumaDreamMachineRay3Facts.slug]: lumaDreamMachineRay3Facts,
  [runwayFacts.slug]: runwayFacts,
  [stabilityAiFacts.slug]: stabilityAiFacts,
  [tactiqFacts.slug]: tactiqFacts,
  [cursorFacts.slug]: cursorFacts,
  [heygenFacts.slug]: heygenFacts,
  [pictoryAiFacts.slug]: pictoryAiFacts,
  [assemblyaiFacts.slug]: assemblyaiFacts,
  [descriptFacts.slug]: descriptFacts,
  [manusFacts.slug]: manusFacts,
  [pikaFacts.slug]: pikaFacts,
  [synthesiaFacts.slug]: synthesiaFacts,
  [tlDvFacts.slug]: tlDvFacts,
  [v0Facts.slug]: v0Facts,
  [zapierFacts.slug]: zapierFacts,
};

export function getToolFacts(slug: string): ToolFacts | undefined {
  return REGISTERED_TOOL_FACTS[slug];
}

export function listRegisteredToolFacts(): ToolFacts[] {
  return Object.values(REGISTERED_TOOL_FACTS);
}
