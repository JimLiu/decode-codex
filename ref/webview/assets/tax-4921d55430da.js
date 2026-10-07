import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import { M9 as i } from "./app-initial-69cd8dbddec5.js";
var a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((a = i({
      headline: {
        id: `pricing.freeOutcome.headline`,
        defaultMessage: `See what AI can do`,
      },
      featureSimpleExplanations: {
        id: `pricing.freeOutcome.feature.simpleExplanations`,
        defaultMessage: `Get simple explanations`,
      },
      featureShortChats: {
        id: `pricing.freeOutcome.feature.shortChats`,
        defaultMessage: `Have short chats for common questions`,
      },
      featureTryImageGeneration: {
        id: `pricing.freeOutcome.feature.tryImageGeneration`,
        defaultMessage: `Try out image generation`,
      },
      featureLimitedMemory: {
        id: `pricing.freeOutcome.feature.limitedMemory`,
        defaultMessage: `Save limited memory and context`,
      },
      featureCoreModelNoVerb: {
        id: `pricing.freeOutcome.feature.coreModelNoVerb`,
        defaultMessage: `Core model`,
      },
      featureMessagesNoVerb: {
        id: `pricing.freeOutcome.feature.messagesNoVerb`,
        defaultMessage: `Limited messages and uploads`,
      },
      featureImagesNoVerb: {
        id: `pricing.freeOutcome.feature.imagesNoVerb`,
        defaultMessage: `Limited image creation`,
      },
      featureMemoryNoVerb: {
        id: `pricing.freeOutcome.feature.memoryNoVerb`,
        defaultMessage: `Limited memory`,
      },
    })),
      (o = i({
        headline: {
          id: `pricing.goOutcome.headline`,
          defaultMessage: `Do more with smarter AI`,
        },
        headlineUpdated: {
          id: `pricing.goOutcome.headlineUpdated`,
          defaultMessage: `Keep chatting with expanded access`,
        },
        featuresExploreInDepth: {
          id: `pricing.goOutcome.feature.exploreInDepth`,
          defaultMessage: `Explore topics in depth`,
        },
        featureLongerChatsUploads: {
          id: `pricing.goOutcome.feature.longerChatsUploads`,
          defaultMessage: `Chat longer and upload more content`,
        },
        featureMoreImagesForProjects: {
          id: `pricing.goOutcome.feature.moreImagesForProjects`,
          defaultMessage: `Make more images for your projects`,
        },
        featureMoreMemoryForSmarterReplies: {
          id: `pricing.goOutcome.feature.moreMemoryForSmarterReplies`,
          defaultMessage: `Get more memory for smarter replies`,
        },
        featurePlanningTasks: {
          id: `pricing.goOutcome.feature.planningTasks`,
          defaultMessage: `Get help with planning and tasks`,
        },
        featureProjectsTasksGPTs: {
          id: `pricing.goOutcome.feature.projectsTasksGpts`,
          defaultMessage: `Explore projects, tasks, and custom GPTs`,
        },
        featureMessagesNoVerb: {
          id: `pricing.goOutcome.feature.messagesNoVerb`,
          defaultMessage: `More messages and uploads`,
        },
        featureFileUploadsNoVerb: {
          id: `pricing.goOutcome.feature.fileUploadsNoVerb`,
          defaultMessage: `More file uploads`,
        },
        featureImagesNoVerb: {
          id: `pricing.goOutcome.feature.imagesNoVerb`,
          defaultMessage: `More image creation`,
        },
        featureMemoryNoVerb: {
          id: `pricing.goOutcome.feature.memoryNoVerb`,
          defaultMessage: `Longer memory`,
        },
        featureVoiceMode: {
          id: `pricing.goOutcome.feature.voiceMode`,
          defaultMessage: `Expanded voice mode`,
        },
      })),
      (s = i({
        headline: {
          id: `pricing.plusOutcome.headline`,
          defaultMessage: `Unlock the full experience`,
        },
        featureSolveComplexProblems: {
          id: `pricing.plusOutcome.feature.solveComplexProblems`,
          defaultMessage: `Solve complex problems`,
        },
        featureLongChats: {
          id: `pricing.plusOutcome.feature.longChats`,
          defaultMessage: `Have long chats over multiple sessions`,
        },
        featureFasterImages: {
          id: `pricing.plusOutcome.feature.fasterImages`,
          defaultMessage: `Create more images, faster`,
        },
        featureRememberGoals: {
          id: `pricing.plusOutcome.feature.rememberGoals`,
          defaultMessage: `Remember goals and past conversations`,
        },
        featureAgentModePlanning: {
          id: `pricing.plusOutcome.feature.agentModePlanning`,
          defaultMessage: `Plan travel and tasks with agent mode`,
        },
        featureOrganizeProjects: {
          id: `pricing.plusOutcome.feature.organizeProjects`,
          defaultMessage: `Organize projects and customize GPTs`,
        },
        featureCodexApps: {
          id: `pricing.plusOutcome.feature.codexApps`,
          defaultMessage: `Write code and build apps with Codex`,
        },
        featureAdvancedModelsNoVerb: {
          id: `pricing.plusOutcome.feature.advancedModelNoVerb`,
          defaultMessage: `Advanced models`,
        },
        featureImagesNoVerb: {
          id: `pricing.plusOutcome.feature.imagesNoVerb`,
          defaultMessage: `Advanced image creation with Thinking`,
        },
        featureMemoryNoVerb: {
          id: `pricing.plusOutcome.feature.memoryNoVerb`,
          defaultMessage: `Expanded memory across chats`,
        },
        featureDeepResearchAgentModeNoVerb: {
          id: `pricing.plusOutcome.feature.deepResearchAgentModeNoVerb`,
          defaultMessage: `Expanded deep research`,
        },
        featureProjectsTasksGptsNoVerb: {
          id: `pricing.plusOutcome.feature.projectsTasksGptsNoVerb`,
          defaultMessage: `Projects and custom GPTs`,
        },
        featureCustomGptsNoVerb: {
          id: `pricing.plusOutcome.feature.customGptsNoVerb`,
          defaultMessage: `Custom GPTs`,
        },
        featureCodexAppsNoVerb: {
          id: `pricing.plusOutcome.feature.codexAppsNoVerb`,
          defaultMessage: `Codex coding agent`,
        },
        featureFileStorageNoVerb: {
          id: `pricing.plusOutcome.feature.fileStorageNoVerb`,
          defaultMessage: `Even more file storage`,
        },
        featureVoiceModeNoVerb: {
          id: `pricing.plusOutcome.feature.voiceModeNoVerb`,
          defaultMessage: `Expanded voice mode`,
        },
        featureProjectsCapacityNoVerb: {
          id: `pricing.plusOutcome.feature.projectsCapacityNoVerb`,
          defaultMessage: `Even more projects capacity`,
        },
        featureDataAnalysisNoVerb: {
          id: `pricing.plusOutcome.feature.dataAnalysisNoVerb`,
          defaultMessage: `Expanded data analysis with interactive tables`,
        },
      })),
      (c = i({
        headline: {
          id: `pricing.proOutcome.headline`,
          defaultMessage: `Maximize your productivity`,
        },
        featureMasterAdvancedTasks: {
          id: `pricing.proOutcome.feature.masterAdvancedTasks`,
          defaultMessage: `Master advanced tasks and topics`,
        },
        featureUnlimitedMessages: {
          id: `pricing.proOutcome.feature.unlimitedMessages`,
          defaultMessage: `Tackle big projects with unlimited core chat`,
        },
        featureHighQualityImages: {
          id: `pricing.proOutcome.feature.highQualityImages`,
          defaultMessage: `Create high-quality images at any scale`,
        },
        featureMaximumMemory: {
          id: `pricing.proOutcome.feature.maximumMemory`,
          defaultMessage: `Keep full context with maximum memory`,
        },
        featureResearchAgents: {
          id: `pricing.proOutcome.feature.researchAgents`,
          defaultMessage: `Run research and plan tasks with agents`,
        },
        featureScaleProjects: {
          id: `pricing.proOutcome.feature.scaleProjects`,
          defaultMessage: `Scale your projects and automate workflows`,
        },
        featureCodexDeploy: {
          id: `pricing.proOutcome.feature.codexDeploy`,
          defaultMessage: `Deploy code faster with Codex`,
        },
        featureEarlyAccess: {
          id: `pricing.proOutcome.feature.earlyAccess`,
          defaultMessage: `Get early access to experimental features`,
        },
        featureResearchVariant: {
          id: `pricing.proOutcome.feature.researchVariant`,
          defaultMessage: `Frontier Pro model`,
        },
        featureResearchNoVerb: {
          id: `pricing.proOutcome.feature.researchNoVerb`,
          defaultMessage: `Frontier Pro model`,
        },
        featureUnlimitedMessagesNoVerb: {
          id: `pricing.proOutcome.feature.unlimitedMessagesNoVerb`,
          defaultMessage: `Unlimited core chat`,
        },
        featureHighQualityImagesNoVerb: {
          id: `pricing.proOutcome.feature.highQualityImagesNoVerb`,
          defaultMessage: `Unlimited and faster image creation`,
        },
        featureMaximumMemoryNoVerb: {
          id: `pricing.proOutcome.feature.maximumMemoryNoVerb`,
          defaultMessage: `Maximum memory and context`,
        },
        featureExpandedProjectsTasksGptsNoVerb: {
          id: `pricing.proOutcome.feature.expandedProjectsTasksGptsNoVerb`,
          defaultMessage: `Expanded projects, tasks, and custom GPTs`,
        },
        featureEarlyAccessNoVerb: {
          id: `pricing.proOutcome.feature.earlyAccessNoVerb`,
          defaultMessage: `Early access to experimental features`,
        },
        featureFileStorageNoVerb: {
          id: `pricing.proOutcome.feature.fileStorageNoVerb`,
          defaultMessage: `Maximum file storage`,
        },
        featureVoiceModeNoVerb: {
          id: `pricing.proOutcome.feature.voiceModeNoVerb`,
          defaultMessage: `Even more expanded voice mode`,
        },
        featureProjectsCapacityNoVerb: {
          id: `pricing.proOutcome.feature.projectsCapacityNoVerb`,
          defaultMessage: `Maximum projects capacity`,
        },
        featureDataAnalysisNoVerb: {
          id: `pricing.proOutcome.feature.dataAnalysisNoVerb`,
          defaultMessage: `Maximum access to advanced data analysis`,
        },
        featurePersonalFinanceToolsNoVerb: {
          id: `pricing.proOutcome.feature.personalFinanceToolsNoVerb`,
          defaultMessage: `Personal finance tools`,
        },
      })),
      (l = i({
        headline: {
          id: `pricing.teamOutcome.headline`,
          defaultMessage: `Get more work done with AI for teams`,
        },
        featureProfessionalAnalysis: {
          id: `pricing.teamOutcome.feature.professionalAnalysis`,
          defaultMessage: `Conduct professional analysis`,
        },
        featureUnlimitedMessages: {
          id: `pricing.teamOutcome.feature.unlimitedMessages`,
          defaultMessage: `Get unlimited core chat`,
        },
        featureProduceMedia: {
          id: `pricing.teamOutcome.feature.produceMedia`,
          defaultMessage: `Produce images, videos, slides, & more`,
        },
        featureSecureWorkspace: {
          id: `pricing.teamOutcome.feature.secureWorkspace`,
          defaultMessage: `Secure your space with SSO, MFA, & more`,
        },
        featureProtectPrivacy: {
          id: `pricing.teamOutcome.feature.protectPrivacy`,
          defaultMessage: `Protect privacy; data never used for training`,
        },
        featureShareProjects: {
          id: `pricing.teamOutcome.feature.shareProjects`,
          defaultMessage: `Share projects & custom GPTs`,
        },
        featureIntegrations: {
          id: `pricing.teamOutcome.feature.integrations`,
          defaultMessage: `Integrate with SharePoint & other tools`,
        },
        featureBillingManagement: {
          id: `pricing.teamOutcome.feature.billingManagement`,
          defaultMessage: `Simplify billing and user management`,
        },
        featureMeetingTranscription: {
          id: `pricing.teamOutcome.feature.meetingTranscription`,
          defaultMessage: `Capture meeting notes with transcription`,
        },
        featureDeployAgents: {
          id: `pricing.teamOutcome.feature.deployAgents`,
          defaultMessage: `Deploy agents to code and research`,
        },
      })),
      (u = i({
        headline: {
          id: `pricing.teamBusinessPricingVariant.headline`,
          defaultMessage: `A secure workspace with company context and tools for teams, built for growing companies`,
        },
        featureAccessAcrossApps: {
          id: `pricing.teamBusinessPricingVariant.feature.accessAcrossApps`,
          defaultMessage: `Access ChatGPT and Codex across desktop and mobile apps`,
        },
        featureAiForWorkflows: {
          id: `pricing.teamBusinessPricingVariant.feature.aiForWorkflows`,
          defaultMessage: `AI for chat, coding, analysis, and workflows`,
        },
        featureConnectedTools: {
          id: `pricing.teamBusinessPricingVariant.feature.connectedTools`,
          defaultMessage: `Connect tools like Microsoft 365, Google Drive, Slack, GitHub, Linear, Figma, and more`,
        },
        featureCompanyContextAgentPlugins: {
          id: `pricing.teamBusinessPricingVariant.feature.companyContextAgentPlugins`,
          defaultMessage: `Build on company knowledge and team context with custom team agent plugins`,
        },
        featureCentralizedBilling: {
          id: `pricing.teamBusinessPricingVariant.feature.centralizedBilling`,
          defaultMessage: `Centralized billing and administration`,
        },
        featureUsageControls: {
          id: `pricing.teamBusinessPricingVariant.feature.usageControls`,
          defaultMessage: `Usage analytics, budgeting, and spend controls`,
        },
        featureSecureWorkspace: {
          id: `pricing.teamBusinessPricingVariant.feature.secureWorkspace`,
          defaultMessage: `Secure workspace with SAML SSO and MFA`,
        },
        featureNoTrainingByDefault: {
          id: `pricing.teamBusinessPricingVariant.feature.noTrainingByDefault`,
          defaultMessage: `No training on your business data by default`,
        },
        pricingDisclaimerSeats: {
          id: `pricing.teamBusinessPricingVariant.pricingDisclaimerSeats`,
          defaultMessage: `For {minSeats}+ seats, billed annually`,
        },
      })),
      (d = i({
        featureHigherUsageLimits: {
          id: `pricingPlanConstants.pro.checkout.proliteGate.featureHigherUsageLimits.moreUsage`,
          defaultMessage: `More usage than Plus`,
        },
        featureHigherUsageLimitsProOnly: {
          id: `pricingPlanConstants.pro.checkout.proliteGate.featureHigherUsageLimitsProOnly.moreUsage`,
          defaultMessage: `More usage than Plus`,
        },
        featureResearchModel: {
          id: `pricingPlanConstants.pro.checkout.proliteGate.researchModel`,
          defaultMessage: `Frontier Pro model`,
        },
        featureExperimentalFeatures: {
          id: `pricingPlanConstants.pro.checkout.proliteGate.experimentalFeatures`,
          defaultMessage: `Early access to experimental features`,
        },
      })),
      (f = i({
        featureHigherUsageLimits: {
          id: `pricingPlanConstants.proLite.checkout.proliteGate.higherUsageLimits.moreUsage`,
          defaultMessage: `More usage than Plus`,
        },
        featureResearchModel: {
          id: `pricingPlanConstants.proLite.checkout.proliteGate.researchModel`,
          defaultMessage: `Frontier Pro model`,
        },
        featureExperimentalFeatures: {
          id: `pricingPlanConstants.proLite.checkout.proliteGate.experimentalFeatures`,
          defaultMessage: `Early access to experimental features`,
        },
      })),
      (p = i({
        featureWorkAgent: {
          id: `pricing.tpp.feature.workAgent`,
          defaultMessage: `Work agent for multi-step tasks`,
        },
        featureCodexAgentForCoding: {
          id: `pricing.tpp.feature.codexAgentForCoding`,
          defaultMessage: `Codex agent for coding`,
        },
        featureMaximumCodexAgent: {
          id: `pricing.tpp.feature.maximumCodexAgent`,
          defaultMessage: `Maximum access to Codex agent`,
        },
        featureMaximumWorkAgent: {
          id: `pricing.tpp.feature.maximumWorkAgent`,
          defaultMessage: `Maximum access to Work agent`,
        },
        featureExpandedCodexAndWorkUsage: {
          id: `pricing.tpp.feature.expandedCodexAndWorkUsage`,
          defaultMessage: `Expanded Codex and Work usage`,
        },
      })));
  }))();
}
var h, g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (m(),
      (h = (e) => [
        {
          label: a.featureSimpleExplanations,
          icon: e.sparkle,
          categories: [`advanced_intelligence`],
        },
        {
          label: a.featureShortChats,
          icon: e.chat,
          categories: [`usage_messages`],
        },
        {
          label: a.featureTryImageGeneration,
          icon: e.image,
          categories: [`images_video`],
        },
        {
          label: a.featureLimitedMemory,
          icon: e.brain,
          categories: [`memory`],
        },
      ]),
      (g = (e) => [
        {
          label: a.featureCoreModelNoVerb,
          icon: e.sparkle,
          categories: [`advanced_intelligence`],
        },
        {
          label: a.featureMessagesNoVerb,
          icon: e.chat,
          categories: [`usage_messages`],
        },
        {
          label: a.featureImagesNoVerb,
          icon: e.image,
          categories: [`images_video`],
        },
        { label: a.featureMemoryNoVerb, icon: e.brain, categories: [`memory`] },
      ]),
      (_ = (e) => [
        {
          label: o.featuresExploreInDepth,
          icon: e.sparklePlus,
          categories: [`advanced_intelligence`],
        },
        {
          label: o.featureLongerChatsUploads,
          icon: e.chats,
          categories: [`usage_messages`, `uploads_storage`],
        },
        {
          label: o.featureMoreImagesForProjects,
          icon: e.images,
          categories: [`images_video`, `projects_gpts`],
        },
        {
          label: o.featureMoreMemoryForSmarterReplies,
          icon: e.brainPlus,
          categories: [`memory`],
        },
        {
          label: o.featurePlanningTasks,
          icon: e.telescopePlus,
          categories: [`agents_research`],
        },
        {
          label: o.featureProjectsTasksGPTs,
          icon: e.allProductsCheck,
          categories: [`projects_gpts`],
        },
      ]),
      (v = (e) => [
        {
          label: a.featureCoreModelNoVerb,
          icon: e.sparkle,
          categories: [`advanced_intelligence`],
        },
        {
          label: o.featureMessagesNoVerb,
          icon: e.chats,
          categories: [`usage_messages`],
        },
        {
          label: o.featureImagesNoVerb,
          icon: e.images,
          categories: [`images_video`],
        },
        {
          label: o.featureMemoryNoVerb,
          icon: e.brainPlus,
          categories: [`memory`],
        },
        { label: o.featureVoiceMode, icon: e.voice, categories: [`voice`] },
      ]),
      (y = (e) => [
        {
          label: s.featureSolveComplexProblems,
          icon: e.sparklePlus,
          categories: [`advanced_intelligence`],
        },
        {
          label: s.featureLongChats,
          icon: e.chats,
          categories: [`usage_messages`],
        },
        {
          label: s.featureFasterImages,
          icon: e.images,
          categories: [`images_video`],
        },
        {
          label: s.featureRememberGoals,
          icon: e.brainPlus,
          categories: [`memory`],
        },
        {
          label: s.featureAgentModePlanning,
          icon: e.telescopePlus,
          categories: [`agents_research`],
        },
        {
          label: s.featureOrganizeProjects,
          icon: e.allProductsCheck,
          categories: [`projects_gpts`],
        },
        {
          label: s.featureCodexApps,
          icon: e.codex,
          categories: [`codex`, `apps_integrations`],
        },
      ]),
      (b = (e) => [
        {
          label: s.featureAdvancedModelsNoVerb,
          icon: e.sparklePlus,
          categories: [`advanced_intelligence`],
        },
        {
          label: s.featureImagesNoVerb,
          icon: e.images,
          categories: [`images_video`],
        },
        {
          label: s.featureMemoryNoVerb,
          icon: e.brainPlus,
          categories: [`memory`],
        },
        {
          label: p.featureWorkAgent,
          icon: e.briefcase,
          categories: [`agents_research`, `apps_integrations`],
        },
        {
          label: p.featureCodexAgentForCoding,
          icon: e.codex,
          categories: [`codex`],
        },
        {
          label: s.featureDeepResearchAgentModeNoVerb,
          icon: e.telescopePlus,
          categories: [`agents_research`],
        },
        {
          label: s.featureProjectsTasksGptsNoVerb,
          icon: e.allProductsCheck,
          categories: [`projects_gpts`],
        },
      ]),
      (x = (e) => [
        {
          label: c.featureMasterAdvancedTasks,
          icon: e.sparklePro,
          categories: [`advanced_intelligence`],
        },
        {
          label: c.featureUnlimitedMessages,
          icon: e.chatsPro,
          categories: [`usage_messages`],
        },
        {
          label: c.featureHighQualityImages,
          icon: e.imagesPro,
          categories: [`images_video`],
        },
        {
          label: c.featureMaximumMemory,
          icon: e.brainPro,
          categories: [`memory`],
        },
        {
          label: c.featureResearchAgents,
          icon: e.telescopePro,
          categories: [`agents_research`],
        },
        {
          label: c.featureScaleProjects,
          icon: e.allProductsPlus,
          categories: [`projects_gpts`],
        },
        {
          label: c.featureCodexDeploy,
          icon: e.codexSmile,
          categories: [`codex`],
        },
        {
          label: c.featureEarlyAccess,
          icon: e.flaskPro,
          categories: [`advanced_intelligence`],
        },
      ]),
      (S = (e) => [
        {
          label: d.featureHigherUsageLimits,
          icon: e.trending,
          categories: [`usage_messages`],
        },
        {
          label: c.featureResearchVariant,
          icon: e.sparklePro,
          categories: [`advanced_intelligence`],
        },
        {
          label: p.featureMaximumCodexAgent,
          icon: e.codexSmile,
          categories: [`codex`],
        },
        {
          label: p.featureMaximumWorkAgent,
          icon: e.connectors,
          categories: [`agents_research`],
        },
        {
          label: c.featureUnlimitedMessagesNoVerb,
          icon: e.chatsPro,
          categories: [`usage_messages`],
        },
        {
          label: c.featureHighQualityImagesNoVerb,
          icon: e.imagesPro,
          categories: [`images_video`],
        },
        {
          label: c.featureMaximumMemoryNoVerb,
          icon: e.brainPro,
          categories: [`memory`],
        },
        {
          label: c.featureEarlyAccessNoVerb,
          icon: e.flaskPro,
          categories: [`advanced_intelligence`],
        },
      ]),
      (C = (e) => [
        {
          label: l.featureProfessionalAnalysis,
          icon: e.upgradePlan,
          categories: [`advanced_intelligence`, `finance_analysis`],
        },
        {
          label: l.featureUnlimitedMessages,
          icon: e.loopShort,
          categories: [`usage_messages`],
        },
        {
          label: l.featureProduceMedia,
          icon: e.imagesPro,
          categories: [`images_video`],
        },
        {
          label: l.featureSecureWorkspace,
          icon: e.lockKeyHole,
          categories: [`workspace_admin`],
        },
        {
          label: l.featureProtectPrivacy,
          icon: e.identity,
          categories: [`workspace_admin`],
        },
        {
          label: l.featureShareProjects,
          icon: e.folderOpenThin,
          categories: [`projects_gpts`],
        },
        {
          label: l.featureIntegrations,
          icon: e.addSources,
          categories: [`apps_integrations`],
        },
        {
          label: l.featureBillingManagement,
          icon: e.invoice,
          categories: [`workspace_admin`],
        },
        {
          label: l.featureMeetingTranscription,
          icon: e.speechToTextThin,
          categories: [`voice`],
        },
        {
          label: l.featureDeployAgents,
          icon: e.agentThin,
          categories: [`agents_research`],
        },
      ]),
      (w = (e) => [
        {
          label: u.featureAccessAcrossApps,
          icon: e.globe,
          categories: [`apps_integrations`, `codex`],
        },
        {
          label: u.featureAiForWorkflows,
          icon: e.fileDocumentThin,
          categories: [`advanced_intelligence`, `finance_analysis`],
        },
        {
          label: p.featureWorkAgent,
          icon: e.briefcase,
          categories: [`agents_research`, `apps_integrations`],
        },
        {
          label: u.featureConnectedTools,
          icon: e.workWithApps,
          categories: [`apps_integrations`],
        },
        {
          label: u.featureCompanyContextAgentPlugins,
          icon: e.brainPro,
          categories: [`agents_research`, `apps_integrations`],
        },
        {
          label: u.featureCentralizedBilling,
          icon: e.invoice,
          categories: [`workspace_admin`],
        },
        {
          label: u.featureUsageControls,
          icon: e.currencyDollar,
          categories: [`workspace_admin`, `usage_messages`],
        },
        {
          label: u.featureSecureWorkspace,
          icon: e.lockShield,
          categories: [`workspace_admin`],
        },
        {
          label: u.featureNoTrainingByDefault,
          icon: e.userLock,
          categories: [`workspace_admin`],
        },
      ]));
  }))();
}
var E, ee, te, ne, re, ie, ae;
function oe() {
  return (oe = e(() => {
    ((E = i({
      assistant: {
        id: `pricing.proFamily.feature.assistant`,
        defaultMessage: `Dots, your always-on agents`,
      },
      upgrade: { id: `pricing.proTier.upgrade`, defaultMessage: `Upgrade` },
      paidPlusSummary: {
        id: `pricing.proTier.paidPlusSummary`,
        defaultMessage: `Go beyond conversations to have AI take actions alongside you in your favorite apps.`,
      },
      disclaimer: {
        id: `pricing.proTier.disclaimer`,
        defaultMessage: `Unlimited subject to abuse guardrails.{lineBreak}<link>Learn about limits and promos</link>`,
      },
      standard: {
        id: `pricing.proTier.numberedTier.pro100`,
        defaultMessage: `100`,
      },
      more: {
        id: `pricing.proTier.numberedTier.pro200`,
        defaultMessage: `200`,
      },
      max: { id: `pricing.proTier.numberedTier.pro500`, defaultMessage: `500` },
      standardHeadline: {
        id: `pricing.proTier.standardHeadline`,
        defaultMessage: `Standard usage`,
      },
      moreHeadline: {
        id: `pricing.proTier.moreHeadline`,
        defaultMessage: `More usage`,
      },
      from: { id: `pricing.proTier.from`, defaultMessage: `From` },
      upgradeToPro: {
        id: `pricing.proTier.upgradeToPro`,
        defaultMessage: `Upgrade to Pro`,
      },
      upgradeForMoreUsage: {
        id: `pricing.proTier.upgradeForMoreUsage`,
        defaultMessage: `Upgrade for more usage`,
      },
      frontierModels: {
        id: `pricing.proTier.frontierProModel`,
        defaultMessage: `Our most capable frontier Pro model`,
      },
      standardUsage: {
        id: `pricing.proTier.standardUsage`,
        defaultMessage: `More Work and Codex`,
      },
      summaryUsage: {
        id: `pricing.proTier.summaryUsage`,
        defaultMessage: `More Work and Codex usage`,
      },
      moreUsage: {
        id: `pricing.proTier.moreUsage`,
        defaultMessage: `Faster Work and Codex`,
      },
      maxUsage: {
        id: `pricing.proTier.maxUsage`,
        defaultMessage: `Fastest Work and Codex`,
      },
      memoryAndStorage: {
        id: `pricing.proTier.memoryAndStorage`,
        defaultMessage: `Maximum memory and 100 GB of storage`,
      },
      earlyAccess: {
        id: `pricing.proTier.earlyAccess`,
        defaultMessage: `Early access to new tools and models`,
      },
      usageTiers: {
        id: `pricing.proTier.usageTiers`,
        defaultMessage: `Available in 3 usage tiers`,
      },
    })),
      (ee = i({
        planChangeScheduled: {
          id: `pricing.planChangeScheduled`,
          defaultMessage: `Plan change scheduled`,
        },
        teamPlanCreate: {
          id: `pricingPlanConstants.teams.teamPlanCreate`,
          defaultMessage: `Add Business workspace`,
        },
        goToExistingWorkspace: {
          id: `teamColumn.goToExistingWorkspace`,
          defaultMessage: `Go to existing workspace`,
        },
        proModalTitle: {
          id: `AccountPaymentModal.proModalTitle`,
          defaultMessage: `Choose your plan`,
        },
        goDowngrade: {
          id: `pricingPlanConstants.go.callToActionDowngrade`,
          defaultMessage: `Switch to Go`,
        },
        plusDowngrade: {
          id: `pricingPlanConstants.plus.callToActionDowngrade`,
          defaultMessage: `Switch to Plus`,
        },
        billingHelp: {
          id: `AccountPaymentModel.billingHelp`,
          defaultMessage: `I need help with a billing issue`,
        },
        needMoreCapabilities: {
          id: `SdJWr7`,
          defaultMessage: `Need more capabilities for your business?`,
        },
        seeChatGptEnterprise: {
          id: `7C5fuF`,
          defaultMessage: `See<link>ChatGPT Enterprise</link>`,
        },
        seeAllPlans: {
          id: `AccountPaymentModal.seeAllPlans`,
          defaultMessage: `See all plans`,
        },
        plusFreeTrialModalTitle: {
          id: `AccountPaymentModal.plusFreeTrialModalTitle`,
          defaultMessage: `Try Plus free for 1 month`,
        },
        freePlanName: {
          id: `pricing.pageRedesign.free.planName`,
          defaultMessage: `Free`,
        },
        freeHeadline: {
          id: `pricing.pageRedesign.free.headline`,
          defaultMessage: `Try ChatGPT`,
        },
        freeSummary: {
          id: `pricing.pageRedesign.free.summary`,
          defaultMessage: `See how AI can help find answers, explore ideas, and get things done in life and work.`,
        },
        goPlanName: {
          id: `pricing.pageRedesign.go.planName`,
          defaultMessage: `ChatGPT Go`,
        },
        goHeadline: {
          id: `pricing.pageRedesign.go.headline`,
          defaultMessage: `Expanded access`,
        },
        goSummary: {
          id: `pricing.pageRedesign.go.summary`,
          defaultMessage: `Write, learn, create, and chat more with extended usage of core intelligence.`,
        },
        plusPlanName: {
          id: `pricing.pageRedesign.plus.planName`,
          defaultMessage: `ChatGPT Plus`,
        },
        plusHeadline: {
          id: `pricing.pageRedesign.plus.headline`,
          defaultMessage: `Your AI assistant`,
        },
        plusSummary: {
          id: `pricing.pageRedesign.plus.summary`,
          defaultMessage: `Unlock advanced intelligence that adapts to your preferences the more you use it.`,
        },
        plusBadge: {
          id: `pricing.pageRedesign.plus.badge`,
          defaultMessage: `RECOMMENDED`,
        },
        proPlanName: {
          id: `pricing.pageRedesign.pro.planName`,
          defaultMessage: `ChatGPT Pro`,
        },
        proHeadline: {
          id: `pricing.pageRedesign.pro.headline`,
          defaultMessage: `Maximum power`,
        },
        proSummary: {
          id: `pricing.pageRedesign.pro.summary`,
          defaultMessage: `For people who rely on our most powerful intelligence throughout the workday.`,
        },
        businessPlanName: {
          id: `pricing.pageRedesign.business.planName`,
          defaultMessage: `ChatGPT & Codex`,
        },
        standaloneBusinessPlanName: {
          id: `pricing.pageRedesign.business.standalonePlanName`,
          defaultMessage: `ChatGPT Business`,
        },
        businessHeadline: {
          id: `pricing.pageRedesign.business.headline`,
          defaultMessage: `Your AI Team`,
        },
        businessSummary: {
          id: `pricing.pageRedesign.business.summary`,
          defaultMessage: `Get more work done with AI for teams`,
        },
        businessBadge: {
          id: `pricing.pageRedesign.business.badge`,
          defaultMessage: `RECOMMENDED`,
        },
        usageBasedBusinessPlanName: {
          id: `pricing.pageRedesign.usageBasedBusiness.planName`,
          defaultMessage: `Business ChatGPT`,
        },
        usageBasedBusinessHeadline: {
          id: `pricing.pageRedesign.usageBasedBusiness.headline`,
          defaultMessage: `Maximum Power`,
        },
        usageBasedBusinessSummary: {
          id: `pricing.pageRedesign.usageBasedBusiness.summary`,
          defaultMessage: `For software development teams`,
        },
        usageBasedBusinessPricing: {
          id: `pricing.pageRedesign.usageBasedBusiness.pricing`,
          defaultMessage: `Usage Pricing`,
        },
      })),
      (te = i({
        freeSummary: {
          id: `pricing.pageRedesign.free.summary.everythingAndValueProps`,
          defaultMessage: `See how AI can help find answers, explore ideas, and get things done in life and work.`,
        },
        goHeadline: {
          id: `pricing.pageRedesign.go.headline.everythingAndValueProps`,
          defaultMessage: `Expanded access`,
        },
        goSummary: {
          id: `pricing.pageRedesign.go.summary.everythingAndValueProps`,
          defaultMessage: `Write, learn, create, and chat more with extended usage of core intelligence.`,
        },
        plusSummary: {
          id: `pricing.pageRedesign.plus.summary.everythingAndValueProps`,
          defaultMessage: `Unlock advanced intelligence that adapts to your preferences the more you use it.`,
        },
        proSummary: {
          id: `pricing.pageRedesign.pro.summary.everythingAndValueProps`,
          defaultMessage: `For people who rely on our most powerful intelligence throughout the workday.`,
        },
        startWithTheBasics: {
          id: `pricing.pageRedesign.free.sectionLabel.everythingAndValueProps`,
          defaultMessage: `Start with the basics:`,
        },
        freeLimitedChat: {
          id: `pricing.pageRedesign.free.limitedChat.everythingAndValueProps`,
          defaultMessage: `Unlimited everyday text chats`,
        },
        freeLimitedImages: {
          id: `pricing.pageRedesign.free.limitedImages.everythingAndValueProps`,
          defaultMessage: `Limited access to image creation`,
        },
        limitedMemoryAndStorage: {
          id: `pricing.pageRedesign.shared.limitedMemoryAndStorage.everythingAndValueProps`,
          defaultMessage: `Limited memory and storage`,
        },
        freeLimitedVoice: {
          id: `pricing.pageRedesign.free.limitedVoice.everythingAndValueProps`,
          defaultMessage: `Limited voice chats`,
        },
        adSupported: {
          id: `pricing.pageRedesign.shared.adSupported.everythingAndValueProps`,
          defaultMessage: `Ad supported`,
        },
        goExpandedChat: {
          id: `pricing.pageRedesign.go.expandedChat.everythingAndValueProps`,
          defaultMessage: `More messages with tools`,
        },
        goExpandedImages: {
          id: `pricing.pageRedesign.go.expandedImages.everythingAndValueProps`,
          defaultMessage: `More image creation`,
        },
        goExpandedVoice: {
          id: `pricing.pageRedesign.go.expandedVoice.everythingAndValueProps`,
          defaultMessage: `More voice chats`,
        },
        goIncreasedMemoryAndStorage: {
          id: `pricing.recommendation.go.increasedMemoryAndStorage`,
          defaultMessage: `More memory and storage`,
        },
        plusAdvancedIntelligence: {
          id: `pricing.pageRedesign.plus.advancedIntelligence.everythingAndValueProps`,
          defaultMessage: `Advanced intelligence for complex work`,
        },
        plusHigherQualityImages: {
          id: `pricing.pageRedesign.plus.higherQualityImages.everythingAndValueProps`,
          defaultMessage: `Higher quality image creation`,
        },
        plusWorkAgent: {
          id: `pricing.pageRedesign.plus.workAgent.everythingAndValueProps`,
          defaultMessage: `Work agent to act across apps and files`,
        },
        plusMemoryAndStorage: {
          id: `pricing.pageRedesign.plus.memoryAndStorage.everythingAndValueProps`,
          defaultMessage: `Expanded memory and 20 GB of storage`,
        },
        plusCodex: {
          id: `pricing.pageRedesign.plus.codex.everythingAndValueProps`,
          defaultMessage: `Codex to automate coding`,
        },
        plusConnections: {
          id: `pricing.pageRedesign.plus.connections.everythingAndValueProps`,
          defaultMessage: `Email and calendar connections`,
        },
        plusProjects: {
          id: `pricing.pageRedesign.plus.projects.everythingAndValueProps`,
          defaultMessage: `Larger projects to organize your work`,
        },
        plusFinanceAndAnalysis: {
          id: `pricing.pageRedesign.plus.financeAndAnalysis.everythingAndValueProps`,
          defaultMessage: `Tools for personal finance and data analysis`,
        },
        noAds: {
          id: `pricing.pageRedesign.shared.noAds.everythingAndValueProps`,
          defaultMessage: `No ads`,
        },
        proFrontierModel: {
          id: `pricing.pageRedesign.pro.frontierModel.everythingAndValueProps`,
          defaultMessage: `Our most capable frontier Pro model`,
        },
        proCodex: {
          id: `pricing.pageRedesign.pro.codex.everythingAndValueProps`,
          defaultMessage: `Faster, more powerful Work and Codex`,
        },
        proMemoryAndStorage: {
          id: `pricing.pageRedesign.pro.memoryAndStorage.everythingAndValueProps`,
          defaultMessage: `Maximum memory and 100 GB of storage`,
        },
        proPlusUsage: {
          id: `pricing.pageRedesign.pro.plusUsage.everythingAndValueProps.moreUsage`,
          defaultMessage: `More usage for longer work sessions`,
        },
        proEarlyAccess: {
          id: `pricing.pageRedesign.pro.earlyAccess.everythingAndValueProps`,
          defaultMessage: `Early access to new tools and models`,
        },
        businessHeadline: {
          id: `pricing.pageRedesign.business.headline.everythingAndValueProps`,
          defaultMessage: `For growing teams`,
        },
        businessSummary: {
          id: `pricing.pageRedesign.business.summary.everythingAndValueProps`,
          defaultMessage: `A secure workspace with company context.`,
        },
        businessAccessAcrossApps: {
          id: `pricing.pageRedesign.business.accessAcrossApps.everythingAndValueProps`,
          defaultMessage: `Expanded access to advanced models`,
        },
        workBusinessAdvancedModels: {
          id: `contextualPricingPage.work.businessFeature.advancedModels`,
          defaultMessage: `Expanded access to advanced models`,
        },
        businessAiForWorkflows: {
          id: `pricing.pageRedesign.business.aiForWorkflows.everythingAndValueProps`,
          defaultMessage: `AI for chat, coding, analysis, and workflows`,
        },
        businessWorkMode: {
          id: `pricing.pageRedesign.business.workMode.everythingAndValueProps`,
          defaultMessage: `Work mode for multi-step tasks`,
        },
        businessConnections: {
          id: `pricing.pageRedesign.business.connections.everythingAndValueProps`,
          defaultMessage: `Connect to Microsoft 365, Google Drive, Slack, GitHub, Linear, Figma, and more`,
        },
        businessCompanyKnowledge: {
          id: `pricing.pageRedesign.business.companyKnowledge.everythingAndValueProps`,
          defaultMessage: `Build on company knowledge and team context with custom team agent plugins`,
        },
        businessCentralizedBilling: {
          id: `pricing.pageRedesign.business.centralizedBilling.everythingAndValueProps`,
          defaultMessage: `Centralized billing and administration`,
        },
        businessUsageAnalytics: {
          id: `pricing.pageRedesign.business.usageAnalytics.everythingAndValueProps`,
          defaultMessage: `Usage analytics and spend controls`,
        },
        businessWorkspaceSecurity: {
          id: `pricing.pageRedesign.business.workspaceSecurity.everythingAndValueProps`,
          defaultMessage: `Secure workspace with SAML SSO and MFA`,
        },
        workBusinessWorkspaceSecurity: {
          id: `contextualPricingPage.work.businessFeature.workspaceSecurity`,
          defaultMessage: `Secure workspace with SAML, SSO, and MFA`,
        },
        businessNoTraining: {
          id: `pricing.pageRedesign.business.noTraining.everythingAndValueProps`,
          defaultMessage: `No training on your business data by default`,
        },
      })),
      (ne = i({
        freeSummary: {
          id: `pricing.pageRedesign.free.summary.newHeader`,
          defaultMessage: `See how AI can help find answers, explore ideas, and get things done in life and work.`,
        },
        businessSummary: {
          id: `pricing.pageRedesign.business.summary.newHeader`,
          defaultMessage: `A secure workspace with company context to help your team create, plan, and collaborate.`,
        },
      })),
      (re = i({
        plusWorkAgent: {
          id: `pricing.pageRedesign.plus.workAgent.newValueProps`,
          defaultMessage: `Work agent to act across apps and files`,
        },
        proCodex: {
          id: `pricing.pageRedesign.pro.codex.newValueProps`,
          defaultMessage: `Faster, more powerful Work and Codex`,
        },
        proLitePlusUsage: {
          id: `pricing.pageRedesign.proLite.plusUsage.newValueProps.moreUsage`,
          defaultMessage: `More usage for longer work sessions`,
        },
        proPlusUsage: {
          id: `pricing.pageRedesign.pro.plusUsage.newValueProps.moreUsage`,
          defaultMessage: `More usage for longer work sessions`,
        },
        businessWorkAgent: {
          id: `pricing.pageRedesign.business.workAgent.newValueProps`,
          defaultMessage: `Work agent to act across apps and files`,
        },
        businessWorkspaceSecurity: {
          id: `pricing.pageRedesign.business.workspaceSecurity.newValueProps`,
          defaultMessage: `Secure workspace with SAML, SSO, and MFA`,
        },
      })),
      (ie = i({
        addCredits: {
          id: `pricing.proLite.addCredits`,
          defaultMessage: `Add credits`,
        },
        title: {
          id: `AccountPaymentModal.proColumn.purchasePaused.genericTitle`,
          defaultMessage: `Temporarily unavailable`,
        },
        description: {
          id: `AccountPaymentModal.proColumn.purchasePaused.description`,
          defaultMessage: `New purchases are paused. Please check back later. Existing Pro subscriptions are unaffected.`,
        },
        button: {
          id: `AccountPaymentModal.proColumn.purchasePaused.button`,
          defaultMessage: `Unavailable`,
        },
        tooltip: {
          id: `checkout.planNotAvailable.newPurchasesPaused.proTier.tooltip`,
          defaultMessage: `This plan is temporarily unavailable`,
        },
      })),
      (ae = i({
        title: {
          id: `pricing.churnedPlusPricingVision.title`,
          defaultMessage: `See what’s new with ChatGPT Plus`,
        },
        subtitle: {
          id: `pricing.churnedPlusPricingVision.subtitle`,
          defaultMessage: `Plus now has enhanced Voice, Work mode to take actions in your favorite apps, and our latest advanced models.`,
        },
        rejoinPlus: {
          id: `pricing.churnedPlusPricingVision.rejoinPlus`,
          defaultMessage: `Rejoin Plus`,
        },
      })));
  }))();
}
function se(e) {
  let t = (0, ue.c)(16),
    {
      children: n,
      label: r,
      labelId: i,
      ariaLabelledBy: a,
      surface: o,
      clickable: s,
      compact: c,
      redesigned: l,
    } = e,
    u = s !== void 0 && s,
    d = c !== void 0 && c,
    f = l !== void 0 && l,
    p = f && `mb-0! gap-4!`,
    m = o === `checkout` && (d ? `mb-3 gap-2.5!` : `mb-3 gap-0!`),
    h = (o === `direct_purchase` || o === `team_interstitial`) && `gap-3!`,
    g;
  t[0] !== p || t[1] !== m || t[2] !== h
    ? ((g = [`mb-2 flex flex-col gap-5`, p, m, h].filter(Boolean)),
      (t[0] = p),
      (t[1] = m),
      (t[2] = h),
      (t[3] = g))
    : (g = t[3]);
  let _ = g.join(` `),
    v;
  t[4] !== u ||
  t[5] !== d ||
  t[6] !== r ||
  t[7] !== i ||
  t[8] !== f ||
  t[9] !== o
    ? ((v = r
        ? (0, D.jsx)(`li`, {
            className: u ? `relative cursor-pointer` : `relative`,
            children: (0, D.jsx)(`div`, {
              "data-testid": `pricing-column-advertised-feature-label-content`,
              className: [
                `flex min-h-5 items-center justify-start`,
                f && `min-h-6`,
                d || f ? `text-[15px] leading-5` : `text-l`,
                u ? `cursor-pointer` : `cursor-default`,
              ]
                .filter(Boolean)
                .join(` `),
              children: (0, D.jsx)(`span`, {
                id: i,
                className: [
                  `min-w-0`,
                  o === `checkout`
                    ? `text-[var(--checkout-text-primary,var(--text-primary))]`
                    : `text-(--text-primary)`,
                  d
                    ? `font-normal`
                    : f
                      ? `font-medium tracking-[-0.24px]`
                      : `font-semibold`,
                ].join(` `),
                children: r,
              }),
            }),
          })
        : null),
      (t[4] = u),
      (t[5] = d),
      (t[6] = r),
      (t[7] = i),
      (t[8] = f),
      (t[9] = o),
      (t[10] = v))
    : (v = t[10]);
  let y;
  return (
    t[11] !== a || t[12] !== n || t[13] !== _ || t[14] !== v
      ? ((y = (0, D.jsxs)(`ul`, {
          role: `list`,
          "aria-labelledby": a,
          className: _,
          children: [v, n],
        })),
        (t[11] = a),
        (t[12] = n),
        (t[13] = _),
        (t[14] = v),
        (t[15] = y))
      : (y = t[15]),
    y
  );
}
function ce(e) {
  let t = (0, ue.c)(20),
    {
      label: n,
      icon: r,
      surface: i,
      clickable: a,
      compact: o,
      redesigned: s,
    } = e,
    c = a !== void 0 && a,
    l = o !== void 0 && o,
    u = s !== void 0 && s,
    d = i === `checkout` && (l ? `py-0` : `py-2`),
    f = c && `cursor-pointer`,
    p;
  t[0] !== d || t[1] !== f
    ? ((p = [`relative`, d, f].filter(Boolean)),
      (t[0] = d),
      (t[1] = f),
      (t[2] = p))
    : (p = t[2]);
  let m = p.join(` `),
    h = l
      ? `gap-2.5`
      : u
        ? `min-h-6 items-center gap-3.5 text-[15px] leading-5 tracking-[-0.24px]`
        : `text-l gap-3.5`,
    g = c ? `cursor-pointer` : `cursor-default`,
    _ = (i === `checkout` || i === `direct_purchase`) && `items-center`,
    v;
  t[3] !== _ || t[4] !== h || t[5] !== g
    ? ((v = [`flex justify-start`, h, g, _].filter(Boolean)),
      (t[3] = _),
      (t[4] = h),
      (t[5] = g),
      (t[6] = v))
    : (v = t[6]);
  let y = v.join(` `),
    b =
      i === `checkout`
        ? `text-[var(--checkout-text-primary,var(--text-primary))]`
        : i !== `team_interstitial` && `text-(--text-primary)`,
    x = i === `checkout` && `text-[15px]!`,
    S;
  t[7] !== b || t[8] !== x
    ? ((S = [`min-w-0 font-normal`, b, x].filter(Boolean)),
      (t[7] = b),
      (t[8] = x),
      (t[9] = S))
    : (S = t[9]);
  let C = S.join(` `),
    w;
  t[10] !== n || t[11] !== C
    ? ((w = (0, D.jsx)(`div`, {
        className: `flex flex-1 items-start gap-2`,
        children: (0, D.jsx)(`span`, { className: C, children: n }),
      })),
      (t[10] = n),
      (t[11] = C),
      (t[12] = w))
    : (w = t[12]);
  let T;
  t[13] !== r || t[14] !== y || t[15] !== w
    ? ((T = (0, D.jsxs)(`div`, {
        "data-testid": `pricing-column-advertised-feature-item-content`,
        className: y,
        children: [r, w],
      })),
      (t[13] = r),
      (t[14] = y),
      (t[15] = w),
      (t[16] = T))
    : (T = t[16]);
  let E;
  return (
    t[17] !== T || t[18] !== m
      ? ((E = (0, D.jsx)(`li`, { className: m, children: T })),
        (t[17] = T),
        (t[18] = m),
        (t[19] = E))
      : (E = t[19]),
    E
  );
}
function le(e) {
  let t = (0, ue.c)(7),
    {
      icon: n,
      compact: r,
      surface: i,
      highlighted: a,
      redesigned: o,
      dark: s,
    } = e,
    c = r !== void 0 && r,
    l = a !== void 0 && a,
    u = o !== void 0 && o,
    d = s !== void 0 && s,
    f =
      l ||
      (i === `checkout` && !c) ||
      i === `direct_purchase` ||
      i === `team_interstitial`,
    p = `primary`;
  f &&
    (p = u ? `var(--icon-accent)` : d ? `var(--blue-100)` : `var(--blue-500)`);
  let m = c ? `h-4 w-4` : `h-5 w-5`,
    h = i === `team_interstitial` && `mt-1`,
    g;
  t[0] !== m || t[1] !== h
    ? ((g = [m, `shrink-0`, h].filter(Boolean)),
      (t[0] = m),
      (t[1] = h),
      (t[2] = g))
    : (g = t[2]);
  let _ = g.join(` `),
    v;
  return (
    t[3] !== n || t[4] !== p || t[5] !== _
      ? ((v = (0, D.jsx)(n, { className: _, "aria-hidden": `true`, color: p })),
        (t[3] = n),
        (t[4] = p),
        (t[5] = _),
        (t[6] = v))
      : (v = t[6]),
    v
  );
}
var ue, D;
function de() {
  return (de = e(() => {
    ((ue = r()), (D = n()));
  }))();
}
var fe, pe;
function me() {
  return (me = e(() => {
    ((fe = n()),
      (pe = (e) =>
        (0, fe.jsx)(`svg`, {
          width: `1em`,
          height: `1em`,
          viewBox: `0 0 24 24`,
          fill: `currentColor`,
          ...e,
          children: (0, fe.jsx)(`path`, {
            d: `M14.5 5C13.3954 5 12.5 5.89543 12.5 7C12.5 8.10457 13.3954 9 14.5 9C15.6046 9 16.5 8.10457 16.5 7C16.5 5.89543 15.6046 5 14.5 5ZM10.626 6C11.0701 4.27477 12.6362 3 14.5 3C16.3638 3 17.9299 4.27477 18.374 6H20C20.5523 6 21 6.44772 21 7C21 7.55228 20.5523 8 20 8H18.374C17.9299 9.72523 16.3638 11 14.5 11C12.6362 11 11.0701 9.72523 10.626 8H4C3.44772 8 3 7.55228 3 7C3 6.44772 3.44772 6 4 6H10.626ZM9.5 15C8.39543 15 7.5 15.8954 7.5 17C7.5 18.1046 8.39543 19 9.5 19C10.6046 19 11.5 18.1046 11.5 17C11.5 15.8954 10.6046 15 9.5 15ZM5.62602 16C6.07006 14.2748 7.63616 13 9.5 13C11.3638 13 12.9299 14.2748 13.374 16H20C20.5523 16 21 16.4477 21 17C21 17.5523 20.5523 18 20 18H13.374C12.9299 19.7252 11.3638 21 9.5 21C7.63616 21 6.07006 19.7252 5.62602 18H4C3.44772 18 3 17.5523 3 17C3 16.4477 3.44772 16 4 16H5.62602Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var he, ge;
function _e() {
  return (_e = e(() => {
    (t(),
      (he = n()),
      (ge = (e) =>
        (0, he.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, he.jsx)(`path`, {
            d: `M3.75008 5.62467C3.75008 4.58914 4.58955 3.74967 5.62508 3.74967C6.66062 3.74967 7.50008 4.58914 7.50008 5.62467C7.50008 6.66021 6.66062 7.49967 5.62508 7.49967C4.58955 7.49967 3.75008 6.66021 3.75008 5.62467ZM16.2501 14.3747C16.2501 15.4102 15.4106 16.2497 14.3751 16.2497C13.3395 16.2497 12.5001 15.4102 12.5001 14.3747C12.5001 13.3391 13.3395 12.4997 14.3751 12.4997C15.4106 12.4997 16.2501 13.3391 16.2501 14.3747ZM2.08342 5.62467C2.08342 7.58068 3.66907 9.16634 5.62508 9.16634C7.29345 9.16634 8.6921 8.01268 9.06746 6.45964C9.73647 6.46072 10.2401 6.46482 10.6267 6.48975C10.8649 6.50512 11.0321 6.52644 11.1492 6.55159C11.2089 6.56444 11.2458 6.57653 11.2664 6.58415L11.2851 6.59066C11.6136 6.80242 11.7505 7.21453 11.6147 7.58105L11.6041 7.59733C11.5922 7.61577 11.5702 7.64795 11.53 7.69417C11.4514 7.78457 11.3306 7.90184 11.1492 8.05713C10.7823 8.37111 10.2519 8.76952 9.50041 9.33317L8.51571 10.0762C8.22639 10.2985 7.97661 10.4973 7.76782 10.6759C7.37982 11.008 6.99045 11.3855 6.82218 11.8397L6.75545 12.0472C6.48783 13.0216 6.83567 14.0642 7.63436 14.6831L7.81258 14.8092C8.21969 15.0716 8.75721 15.1402 9.26685 15.173C9.7059 15.2013 10.2598 15.2045 10.9327 15.2056C11.3067 16.7606 12.7053 17.9163 14.3751 17.9163C16.3311 17.9163 17.9167 16.3307 17.9167 14.3747C17.9167 12.4187 16.3311 10.833 14.3751 10.833C12.7071 10.833 11.3092 11.9863 10.9335 13.5389C10.2641 13.5378 9.76021 13.5345 9.37345 13.5096C9.13522 13.4942 8.96808 13.4729 8.85099 13.4478C8.73167 13.4221 8.70283 13.4008 8.71509 13.4087L8.60116 13.32C8.39161 13.1265 8.29558 12.8379 8.34725 12.5575L8.3855 12.4183C8.38036 12.4322 8.38979 12.3976 8.47013 12.3052C8.54873 12.2148 8.66956 12.0975 8.85099 11.9422C9.03444 11.7852 9.25894 11.6071 9.53133 11.3978L10.4998 10.6662C11.2319 10.1171 11.8147 9.68082 12.2323 9.3234C12.5719 9.03281 12.9123 8.70755 13.1047 8.3265L13.178 8.15967C13.5852 7.0601 13.1732 5.82531 12.1876 5.1901L12.0289 5.10059C11.6464 4.91134 11.1792 4.85508 10.7333 4.82633C10.2944 4.79805 9.7408 4.79399 9.06828 4.79297C8.69409 3.23828 7.29462 2.08301 5.62508 2.08301C3.66907 2.08301 2.08342 3.66867 2.08342 5.62467Z`,
          }),
        })));
  }))();
}
var ve, ye;
function be() {
  return (be = e(() => {
    (t(),
      (ve = n()),
      (ye = (e) =>
        (0, ve.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, ve.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M10.998 2.08691C12.7601 2.08691 14.0029 3.31903 14.0029 5.08105H14.6748C16.5285 5.08105 17.9951 6.5477 17.9951 8.40137V13.7588C17.9951 15.6125 16.5285 17.0791 14.6748 17.0791H5.3252C3.47149 17.0791 2.00488 15.6125 2.00488 13.7588V8.40137C2.00493 6.5477 3.47152 5.08105 5.3252 5.08105H5.99707C5.99708 3.31903 7.23993 2.08691 9.00195 2.08691H10.998ZM3.3291 13.7588C3.3291 14.8792 4.20482 15.7549 5.3252 15.7549H14.6748C15.7952 15.7549 16.6709 14.8792 16.6709 13.7588V11.8711C16.2055 12.167 15.6319 12.333 14.9707 12.333H11.4971V13.3311C11.4971 13.7486 11.2427 13.9833 10.8252 13.9834H9.1748C8.75733 13.9833 8.5127 13.7486 8.5127 13.3311V12.333H5.15137C4.45059 12.3329 3.8301 12.1476 3.3291 11.8174V13.7588ZM5.3252 6.40527C4.20485 6.40527 3.32915 7.28104 3.3291 8.40137V9.18555C3.3291 10.2548 4.08218 11.0086 5.15137 11.0088H14.8379C15.9073 11.0088 16.6709 10.255 16.6709 9.18555V8.40137C16.6709 7.28104 15.7951 6.40527 14.6748 6.40527H5.3252ZM9.00195 3.41113C8.014 3.41113 7.3213 4.10329 7.32129 5.08105H12.6787C12.6787 4.10329 11.986 3.41113 10.998 3.41113H9.00195Z`,
          }),
        })));
  }))();
}
var xe, Se;
function Ce() {
  return (Ce = e(() => {
    (t(),
      (xe = n()),
      (Se = (e) =>
        (0, xe.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, xe.jsx)(`path`, {
            d: `M11.335 12.0829C11.3347 9.97236 9.44966 8.16498 7 8.16498C4.55034 8.16498 2.66527 9.97236 2.66504 12.0829C2.66504 12.8512 2.90887 13.5703 3.33691 14.1796C3.4302 14.3124 3.47218 14.4744 3.4541 14.6357C3.40535 15.0677 3.31415 15.4842 3.19922 15.8876C3.66136 15.8097 4.10651 15.6986 4.54297 15.5507L4.66699 15.5214C4.79159 15.5044 4.91938 15.5237 5.03516 15.5771C5.62294 15.848 6.2901 16.0019 7 16.0019C9.44981 16.0019 11.335 14.1937 11.335 12.0829ZM17.335 7.91302C17.3348 5.80241 15.4497 3.99506 13 3.99506C11.5595 3.99506 10.298 4.62919 9.51465 5.5849C9.28182 5.86885 8.86214 5.91044 8.57812 5.67767C8.29409 5.44487 8.25257 5.0252 8.48535 4.74115C9.52649 3.47088 11.1693 2.66498 13 2.66498C16.0729 2.66498 18.6648 4.96132 18.665 7.91302C18.665 8.87524 18.3824 9.77402 17.8984 10.5458C17.9867 11.1152 18.1604 11.6766 18.3848 12.2568C18.4665 12.468 18.4355 12.7068 18.3018 12.8896C18.1681 13.0722 17.9505 13.1738 17.7246 13.1601C16.8659 13.1075 16.0585 12.9616 15.2734 12.7177C15.1054 12.786 14.9347 12.8511 14.7588 12.9042C14.4073 13.0103 14.036 12.8113 13.9297 12.4599C13.8235 12.1084 14.0226 11.7371 14.374 11.6308C14.5782 11.5691 14.7758 11.4943 14.9648 11.4072L15.084 11.3652C15.2063 11.335 15.3361 11.3398 15.457 11.3808C15.8932 11.5286 16.338 11.6398 16.7998 11.7177C16.6849 11.3144 16.5946 10.8977 16.5459 10.4658C16.5278 10.3045 16.5698 10.1425 16.6631 10.0097C17.0911 9.40042 17.335 8.68125 17.335 7.91302ZM12.665 12.0829C12.665 15.0348 10.073 17.332 7 17.332C6.19184 17.332 5.42143 17.1731 4.72266 16.8886C4.04698 17.0982 3.35521 17.2365 2.62793 17.3036L2.27539 17.33C2.04946 17.3438 1.83192 17.2422 1.69824 17.0595C1.56452 16.8767 1.53354 16.638 1.61523 16.4267L1.79297 15.9374C1.93133 15.5278 2.03737 15.1237 2.10059 14.7158C1.61678 13.944 1.33496 13.045 1.33496 12.0829C1.33519 9.13127 3.92709 6.8349 7 6.8349C10.0729 6.8349 12.6648 9.13127 12.665 12.0829Z`,
          }),
        })));
  }))();
}
var O, we;
function Te() {
  return (Te = e(() => {
    (t(),
      (O = n()),
      (we = (e) =>
        (0, O.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, O.jsx)(`path`, {
              d: `M13.334 11.417C13.701 11.4172 13.9989 11.715 13.9991 12.082C13.9991 12.4491 13.7011 12.7468 13.334 12.7471H10.834C10.4667 12.7471 10.169 12.4493 10.169 12.082C10.1691 11.7149 10.4668 11.417 10.834 11.417H13.334Z`,
            }),
            (0, O.jsx)(`path`, {
              d: `M6.74222 7.34569C7.05709 7.15708 7.46546 7.25942 7.65433 7.57421L8.77542 9.44237C8.98061 9.78481 8.98081 10.2133 8.77542 10.5557L7.65433 12.4248C7.46553 12.7393 7.05697 12.8414 6.74222 12.6533C6.42734 12.4644 6.32486 12.0551 6.5137 11.7402L7.55765 9.99901L6.5137 8.2578C6.32498 7.94291 6.42739 7.53459 6.74222 7.34569Z`,
            }),
            (0, O.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M7.79788 1.78026C9.31113 1.37492 10.8493 1.79464 11.9385 2.75878C13.365 2.46738 14.9091 2.87391 16.0176 3.98241C17.1255 5.09072 17.5303 6.63371 17.2393 8.05956C18.2041 9.14893 18.6251 10.6875 18.2198 12.2012C17.8139 13.715 16.6793 14.837 15.2989 15.2978C14.8382 16.6783 13.7171 17.8128 12.2032 18.2187C10.6893 18.6244 9.15004 18.2033 8.06058 17.2383C6.63475 17.5294 5.09176 17.1246 3.98343 16.0166C2.87526 14.9084 2.46879 13.3647 2.7598 11.9385C1.79537 10.8489 1.37594 9.31012 1.78128 7.79686C2.18691 6.28323 3.31979 5.16038 4.70023 4.69921C5.1613 3.31879 6.28422 2.18595 7.79788 1.78026ZM11.1094 3.79979C10.3375 3.08594 9.23002 2.77333 8.14261 3.06444C7.05488 3.3559 6.25114 4.18036 5.93949 5.18456C5.82791 5.54387 5.54587 5.82695 5.18656 5.93846C4.18211 6.24995 3.35702 7.05347 3.06546 8.14159C2.77429 9.22936 3.08701 10.3376 3.80081 11.1094C4.05589 11.3856 4.15916 11.771 4.0762 12.1377C3.844 13.1631 4.1275 14.2798 4.92386 15.0762C5.72013 15.8721 6.83591 16.1552 7.86136 15.9228L8.00003 15.9004C8.32338 15.868 8.64895 15.9747 8.89066 16.1982C9.66269 16.9123 10.7707 17.225 11.8584 16.9336C12.9458 16.6421 13.749 15.8179 14.0606 14.8135L14.1094 14.6826C14.243 14.3859 14.4987 14.1571 14.8135 14.0596C15.8182 13.7481 16.644 12.9452 16.9356 11.8574C17.2269 10.7698 16.9131 9.66163 16.1993 8.88964C15.9438 8.61338 15.8408 8.22731 15.9239 7.86034C16.1562 6.83493 15.873 5.71912 15.0772 4.92284C14.2807 4.12638 13.1643 3.8428 12.1387 4.07518C11.7718 4.1584 11.3858 4.05506 11.1094 3.79979Z`,
            }),
          ],
        })));
  }))();
}
var k, Ee;
function De() {
  return (De = e(() => {
    (t(),
      (k = n()),
      (Ee = (e) =>
        (0, k.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, k.jsx)(`path`, {
              d: `M7.50004 2.5H12.5M7.50004 2.5V7.72992C7.50004 8.11981 7.36335 8.49737 7.11374 8.79689L4.04241 12.4825C3.58427 13.0323 3.33337 13.7252 3.33337 14.4409C3.33337 16.1304 4.70299 17.5 6.39249 17.5H13.6076C15.2971 17.5 16.6667 16.1304 16.6667 14.4409C16.6667 13.7252 16.4158 13.0323 15.9577 12.4825L12.8863 8.79689C12.6367 8.49737 12.5 8.11981 12.5 7.72992V2.5M7.50004 2.5H6.66671M12.5 2.5H13.3334`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, k.jsx)(`path`, {
              d: `M5.59998 10.774C9.59998 8.83904 9.99998 12.7089 13.6 10`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, k.jsx)(`circle`, {
              cx: 7.5,
              cy: 13.5,
              r: 1,
              fill: `currentColor`,
            }),
            (0, k.jsx)(`circle`, {
              cx: 9.7,
              cy: 14.7,
              r: 0.7,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var A, Oe;
function ke() {
  return (ke = e(() => {
    (t(),
      (A = n()),
      (Oe = (e) =>
        (0, A.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, A.jsx)(`path`, {
              d: `M9.99948 10.8096C12.5889 10.8096 14.7141 12.7964 14.934 15.3291C14.9658 15.695 14.6944 16.0171 14.3286 16.0488C13.9628 16.0805 13.6407 15.81 13.6089 15.4443C13.4481 13.5929 11.8929 12.1396 9.99948 12.1396C8.10608 12.1397 6.55088 13.593 6.3901 15.4443C6.35819 15.8101 6.03618 16.0806 5.67037 16.0488C5.30459 16.017 5.03413 15.6949 5.06588 15.3291C5.28583 12.7964 7.41012 10.8097 9.99948 10.8096Z`,
              fill: `currentColor`,
            }),
            (0, A.jsx)(`path`, {
              d: `M4.14596 11.0859C4.51229 11.0619 4.82973 11.3398 4.85397 11.7061C4.87796 12.0724 4.60011 12.3898 4.23385 12.4141C2.8038 12.5078 1.65423 13.6368 1.53073 15.0586C1.49895 15.4244 1.17682 15.6957 0.810999 15.6641C0.445153 15.6322 0.173762 15.3092 0.205531 14.9434C0.385789 12.8689 2.0594 11.2229 4.14596 11.0859Z`,
              fill: `currentColor`,
            }),
            (0, A.jsx)(`path`, {
              d: `M15.8471 11.0859C17.9335 11.223 19.6073 12.869 19.7876 14.9434C19.8193 15.3091 19.5478 15.6321 19.1821 15.6641C18.8163 15.6957 18.4942 15.4244 18.4624 15.0586C18.3389 13.637 17.1891 12.5079 15.7592 12.4141C15.393 12.3898 15.1151 12.0724 15.1391 11.7061C15.1634 11.3398 15.4808 11.0619 15.8471 11.0859Z`,
              fill: `currentColor`,
            }),
            (0, A.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M3.33834 5.50195C4.62564 5.50215 5.6692 6.54571 5.6694 7.83301C5.66913 9.12025 4.6256 10.1648 3.33834 10.165C2.05096 10.165 1.00658 9.12034 1.00631 7.83301C1.00651 6.54562 2.05092 5.502 3.33834 5.50195ZM3.33834 6.83203C2.78546 6.83208 2.33659 7.28016 2.33639 7.83301C2.33665 8.3858 2.7855 8.83491 3.33834 8.83496C3.89106 8.83476 4.33906 8.38571 4.33932 7.83301C4.33912 7.28025 3.8911 6.83223 3.33834 6.83203Z`,
              fill: `currentColor`,
            }),
            (0, A.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M16.6557 5.50195C17.943 5.50217 18.9876 6.54572 18.9878 7.83301C18.9875 9.12024 17.943 10.1648 16.6557 10.165C15.3685 10.1648 14.3249 9.12025 14.3247 7.83301C14.3249 6.54571 15.3684 5.50215 16.6557 5.50195ZM16.6557 6.83203C16.103 6.83223 15.6549 7.28025 15.6547 7.83301C15.655 8.38571 16.103 8.83476 16.6557 8.83496C17.2084 8.83474 17.6574 8.3857 17.6577 7.83301C17.6575 7.28026 17.2085 6.83225 16.6557 6.83203Z`,
              fill: `currentColor`,
            }),
            (0, A.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10.0005 4.21582C11.5886 4.21604 12.8764 5.50457 12.8764 7.09277C12.8762 8.68077 11.5885 9.96853 10.0005 9.96875C8.41228 9.96873 7.12474 8.68089 7.12448 7.09277C7.1245 5.50445 8.41212 4.21584 10.0005 4.21582ZM10.0005 5.54688C9.14666 5.5469 8.45457 6.23899 8.45455 7.09277C8.45482 7.94636 9.14681 8.63865 10.0005 8.63867C10.8539 8.63846 11.5461 7.94623 11.5464 7.09277C11.5463 6.23911 10.8541 5.54709 10.0005 5.54688Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var Ae, je;
function Me() {
  return (Me = e(() => {
    (t(),
      (Ae = n()),
      (je = (e) =>
        (0, Ae.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Ae.jsx)(`path`, {
              d: `M16.3206 1.36075C16.2973 1.15542 16.1237 1.00021 15.9171 1C15.7104 0.999789 15.5365 1.15464 15.5128 1.35993C15.365 2.64161 14.6416 3.36501 13.3599 3.51284C13.1546 3.53652 12.9998 3.71044 13 3.91708C13.0002 4.12373 13.1554 4.29733 13.3608 4.32059C14.6243 4.4637 15.3978 5.18014 15.5118 6.4628C15.5304 6.67271 15.7064 6.83357 15.9171 6.83333C16.1279 6.8331 16.3035 6.67184 16.3217 6.46189C16.4311 5.19736 17.1974 4.43112 18.4619 4.32166C18.6718 4.30348 18.8331 4.12787 18.8333 3.91712C18.8336 3.70638 18.6727 3.5304 18.4628 3.51176C17.1801 3.39782 16.4637 2.62425 16.3206 1.36075Z`,
              fill: `currentColor`,
            }),
            (0, Ae.jsx)(`path`, {
              d: `M9.50016 3C9.53056 7.05405 12.9459 10.4786 17 10.4999C12.9459 10.4999 9.53056 13.9459 9.50016 18C9.46975 13.9459 6.05405 10.4999 2 10.4999C6.05405 10.4999 9.46975 7.05405 9.50016 3Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinejoin: `round`,
            }),
          ],
        })));
  }))();
}
var Ne, Pe;
function Fe() {
  return (Fe = e(() => {
    (t(),
      (Ne = n()),
      (Pe = (e) =>
        (0, Ne.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Ne.jsx)(`path`, {
            d: `M9.99976 1.39209C10.236 1.39211 10.6012 1.53644 10.698 1.92725L10.7136 2.00928L10.7771 2.42041C11.1166 4.44344 11.8168 5.97474 12.8826 7.07568C14.0157 8.24617 15.6271 8.99718 17.8494 9.27881C18.3468 9.34196 18.4764 9.79282 18.4763 9.99951C18.4763 10.2062 18.3462 10.6567 17.8484 10.7192C15.6766 10.9918 14.0441 11.7325 12.8884 12.8882C11.7327 14.0439 10.992 15.6764 10.7195 17.8481C10.6569 18.346 10.2064 18.476 9.99976 18.4761C9.79306 18.4761 9.3422 18.3465 9.27905 17.8491C8.99743 15.6269 8.24641 14.0155 7.07593 12.8823C5.90159 11.7455 4.23767 11.0243 2.00952 10.7134C1.55696 10.6502 1.39236 10.2516 1.39233 9.99951C1.39245 9.74762 1.55683 9.34928 2.00854 9.28564L2.42847 9.22021C4.49316 8.87078 6.00398 8.16131 7.08276 7.08252C8.23341 5.93188 8.96443 4.28988 9.28589 2.0083L9.30151 1.92725C9.39842 1.53663 9.76352 1.3922 9.99976 1.39209ZM9.99878 4.77002C9.55062 6.05705 8.90363 7.14251 8.02319 8.02295C7.14276 8.90338 6.05729 9.55037 4.77026 9.99854C6.03393 10.4375 7.11641 11.0703 8.00073 11.9263C8.88745 12.7847 9.54859 13.843 9.99878 15.0981C10.4399 13.865 11.0859 12.8099 11.948 11.9478C12.8101 11.0856 13.8653 10.4396 15.0984 9.99854C13.8433 9.54835 12.7849 8.88721 11.9265 8.00049C11.0705 7.11616 10.4377 6.03369 9.99878 4.77002Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var Ie, Le;
function Re() {
  return (Re = e(() => {
    (t(),
      (Ie = n()),
      (Le = (e) =>
        (0, Ie.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Ie.jsx)(`path`, {
            d: `M17.4011 5.16846C17.8231 5.16893 18.1655 5.51108 18.1657 5.93311V10.8335C18.1657 11.2006 17.8678 11.4983 17.5007 11.4985C17.1334 11.4985 16.8357 11.2008 16.8357 10.8335V7.43799L11.0046 13.269C10.6798 13.5937 10.1526 13.5938 9.82786 13.269L7.08274 10.5229L2.97043 14.6372C2.71073 14.8968 2.28869 14.8969 2.02903 14.6372C1.76969 14.3775 1.76956 13.9554 2.02903 13.6958L6.49485 9.23096L6.55832 9.17334C6.86304 8.92503 7.30336 8.92511 7.60813 9.17334L7.67161 9.23096L10.4157 11.9761L15.8933 6.49854H12.5007C12.1334 6.49854 11.8357 6.20077 11.8357 5.8335C11.8357 5.46623 12.1334 5.16846 12.5007 5.16846H17.4011Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var j, ze;
function Be() {
  return (Be = e(() => {
    (t(),
      (j = n()),
      (ze = (e) =>
        (0, j.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, j.jsx)(`path`, {
              d: `M8.22266 2.66821C8.58981 2.66834 8.8877 2.96606 8.8877 3.33325V16.6663C8.8877 17.0334 8.58981 17.3312 8.22266 17.3313C7.85539 17.3313 7.55762 17.0335 7.55762 16.6663V3.33325C7.55762 2.96598 7.85539 2.66821 8.22266 2.66821Z`,
              fill: `currentColor`,
            }),
            (0, j.jsx)(`path`, {
              d: `M12.4443 4.83521C12.8116 4.83521 13.1094 5.13297 13.1094 5.50024V13.8333C13.1092 14.2004 12.8115 14.4983 12.4443 14.4983C12.0773 14.4982 11.7794 14.2003 11.7793 13.8333V5.50024C11.7793 5.13306 12.0772 4.83534 12.4443 4.83521Z`,
              fill: `currentColor`,
            }),
            (0, j.jsx)(`path`, {
              d: `M4 7.16821C4.36727 7.16821 4.66504 7.46598 4.66504 7.83325V12.1663C4.66504 12.5335 4.36727 12.8313 4 12.8313C3.63273 12.8313 3.33496 12.5335 3.33496 12.1663V7.83325C3.33496 7.46598 3.63273 7.16821 4 7.16821Z`,
              fill: `currentColor`,
            }),
            (0, j.jsx)(`path`, {
              d: `M16.667 7.66821C17.034 7.66848 17.332 7.96615 17.332 8.33325V11.6663C17.332 12.0334 17.034 12.331 16.667 12.3313C16.2997 12.3313 16.002 12.0335 16.002 11.6663V8.33325C16.002 7.96598 16.2997 7.66821 16.667 7.66821Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var M, Ve;
function He() {
  return (He = e(() => {
    (t(),
      (M = n()),
      (Ve = (e) =>
        (0, M.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, M.jsx)(`path`, {
              d: `M11.6667 10.6735L13.6148 10.1753`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
            }),
            (0, M.jsx)(`path`, {
              d: `M11.7234 4.65713L3.27068 8.33159C2.63317 8.60872 2.31555 9.32914 2.54094 9.98672L3.09374 11.5995C3.31914 12.257 4.01193 12.6311 4.68539 12.4589L7.78268 11.6668`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
            }),
            (0, M.jsx)(`path`, {
              d: `M15.4385 10.8336C14.6795 11.0941 13.8533 10.6893 13.5932 9.92938L11.8436 4.81902C11.5834 4.05914 11.9878 3.232 12.7468 2.97154L13.9247 2.56731C14.6837 2.30685 15.5098 2.7117 15.77 3.47157L17.5196 8.58194C17.7797 9.34181 17.3754 10.169 16.6164 10.4294L15.4385 10.8336Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
            }),
            (0, M.jsx)(`circle`, {
              cx: 9.87593,
              cy: 12.1175,
              r: 2.08333,
              transform: `rotate(-108.92 9.87593 12.1175)`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
            }),
            (0, M.jsx)(`path`, {
              d: `M9.16658 14.1667L6.6439 17.5`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
            }),
            (0, M.jsx)(`path`, {
              d: `M10.8334 14.1667L13.3669 17.5`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
            }),
          ],
        })));
  }))();
}
var N, Ue;
function We() {
  return (We = e(() => {
    (t(),
      (N = n()),
      (Ue = (e) =>
        (0, N.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, N.jsx)(`path`, {
              d: `M10 12.668C11.7333 12.668 13.331 13.1693 14.5117 14.0127C15.691 14.8551 16.4989 16.0791 16.499 17.5C16.4988 17.8669 16.2009 18.1647 15.834 18.165C15.4668 18.165 15.1691 17.8671 15.1689 17.5C15.1688 16.62 14.6699 15.7602 13.7383 15.0947C12.8078 14.4302 11.488 13.9981 10 13.998C8.51211 13.9981 7.19214 14.4303 6.26172 15.0947C5.33026 15.7602 4.83215 16.6201 4.83203 17.5C4.83186 17.867 4.53404 18.1649 4.16699 18.165C3.79983 18.165 3.50213 17.8671 3.50195 17.5C3.50207 16.0791 4.3099 14.8551 5.48926 14.0127C6.66991 13.1695 8.26685 12.668 10 12.668Z`,
              fill: `currentColor`,
            }),
            (0, N.jsx)(`path`, {
              d: `M7.91699 5C8.60724 5.00013 9.16699 5.55973 9.16699 6.25C9.16699 6.94027 8.60724 7.49987 7.91699 7.5C7.22664 7.5 6.66699 6.94036 6.66699 6.25C6.66699 5.55964 7.22664 5 7.91699 5Z`,
              fill: `currentColor`,
            }),
            (0, N.jsx)(`path`, {
              d: `M12.083 5C12.7734 5 13.333 5.55964 13.333 6.25C13.333 6.94036 12.7734 7.5 12.083 7.5C11.3928 7.49987 10.833 6.94027 10.833 6.25C10.833 5.55973 11.3928 5.00013 12.083 5Z`,
              fill: `currentColor`,
            }),
            (0, N.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10 1.00195C10.3673 1.00195 10.665 1.29972 10.665 1.66699V2.25195H13.1113C13.554 2.25195 13.9248 2.25137 14.2275 2.27539C14.5377 2.30004 14.8331 2.35361 15.1143 2.49219C15.5745 2.71921 15.9478 3.09243 16.1748 3.55273C16.3133 3.83385 16.367 4.12942 16.3916 4.43945C16.4156 4.74209 16.415 5.11318 16.415 5.55566C16.415 6.45208 16.4157 7.16418 16.3701 7.7373C16.324 8.31755 16.2274 8.81322 16.0029 9.26855C15.6137 10.0577 14.9746 10.6967 14.1855 11.0859C13.73 11.3105 13.2339 11.407 12.6533 11.4531C12.0802 11.4987 11.369 11.499 10.4727 11.499H9.52734C8.631 11.499 7.91978 11.4987 7.34668 11.4531C6.76612 11.407 6.26997 11.3105 5.81445 11.0859C5.02538 10.6967 4.38629 10.0577 3.99707 9.26855C3.77258 8.81322 3.67603 8.31755 3.62988 7.7373C3.58434 7.16418 3.58496 6.45208 3.58496 5.55566C3.58496 5.11318 3.5844 4.74209 3.6084 4.43945C3.63303 4.12942 3.6867 3.83385 3.8252 3.55273C4.05219 3.09243 4.42545 2.71921 4.88574 2.49219C5.16693 2.35361 5.46234 2.30004 5.77246 2.27539C6.07515 2.25137 6.44604 2.25195 6.88867 2.25195H9.33496V1.66699C9.33496 1.29972 9.63273 1.00195 10 1.00195ZM6.88867 3.58203C6.42452 3.58203 6.11484 3.58266 5.87695 3.60156C5.64679 3.61988 5.54082 3.65242 5.47363 3.68555C5.27602 3.78307 5.11605 3.94299 5.01855 4.14062C4.98547 4.20782 4.95287 4.31406 4.93457 4.54395C4.91569 4.78179 4.91504 5.09172 4.91504 5.55566C4.91504 6.47338 4.91567 7.1236 4.95605 7.63184C4.99587 8.13234 5.07138 8.43926 5.19043 8.68066C5.45025 9.20725 5.87667 9.63384 6.40332 9.89355C6.64477 10.0126 6.9515 10.0881 7.45215 10.1279C7.96034 10.1683 8.60976 10.1689 9.52734 10.1689H10.4727C11.3902 10.1689 12.0397 10.1683 12.5479 10.1279C13.0485 10.0881 13.3552 10.0126 13.5967 9.89355C14.1233 9.63384 14.5498 9.20725 14.8096 8.68066C14.9286 8.43926 15.0041 8.13234 15.0439 7.63184C15.0843 7.1236 15.085 6.47338 15.085 5.55566C15.085 5.09172 15.0843 4.78179 15.0654 4.54395C15.0471 4.31406 15.0145 4.20782 14.9814 4.14062C14.884 3.94299 14.724 3.78307 14.5264 3.68555C14.4592 3.65242 14.3532 3.61988 14.123 3.60156C13.8852 3.58266 13.5755 3.58203 13.1113 3.58203H6.88867Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var Ge, Ke;
function qe() {
  return (qe = e(() => {
    (t(),
      (Ge = n()),
      (Ke = (e) =>
        (0, Ge.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Ge.jsx)(`path`, {
              d: `M7.94556 14.0276C7.9455 12.9375 7.06204 12.054 5.97192 12.054C4.88191 12.0541 3.99835 12.9376 3.99829 14.0276C3.99829 15.1177 4.88188 16.0011 5.97192 16.0012C7.06207 16.0012 7.94556 15.1177 7.94556 14.0276ZM7.94556 5.97192C7.94544 4.88187 7.062 3.99829 5.97192 3.99829C4.88195 3.99841 3.99841 4.88195 3.99829 5.97192C3.99829 7.062 4.88187 7.94544 5.97192 7.94556C7.06207 7.94556 7.94556 7.06207 7.94556 5.97192ZM16.0012 5.97192C16.0011 4.88187 15.1177 3.99829 14.0276 3.99829C12.9376 3.99835 12.0541 4.88191 12.054 5.97192C12.054 7.06204 12.9375 7.9455 14.0276 7.94556C15.1177 7.94556 16.0012 7.06207 16.0012 5.97192ZM9.27563 14.0276C9.27563 15.8523 7.79661 17.3313 5.97192 17.3313C4.14734 17.3312 2.66821 15.8522 2.66821 14.0276C2.66827 12.203 4.14737 10.724 5.97192 10.7239C7.79657 10.7239 9.27558 12.203 9.27563 14.0276ZM9.27563 5.97192C9.27563 7.79661 7.79661 9.27563 5.97192 9.27563C4.14734 9.27552 2.66821 7.79654 2.66821 5.97192C2.66833 4.14741 4.14741 2.66833 5.97192 2.66821C7.79654 2.66821 9.27552 4.14734 9.27563 5.97192ZM17.3313 5.97192C17.3313 7.79661 15.8523 9.27563 14.0276 9.27563C12.203 9.27558 10.7239 7.79658 10.7239 5.97192C10.724 4.14737 12.203 2.66827 14.0276 2.66821C15.8522 2.66821 17.3312 4.14734 17.3313 5.97192Z`,
              fill: `currentColor`,
            }),
            (0, Ge.jsx)(`path`, {
              d: `M11.6001 14.5L13.1001 16.25L16.6001 11.5`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        })));
  }))();
}
var P, Je;
function Ye() {
  return (Ye = e(() => {
    (t(),
      (P = n()),
      (Je = (e) =>
        (0, P.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, P.jsx)(`path`, {
              d: `M7.94556 14.0276C7.9455 12.9375 7.06204 12.054 5.97192 12.054C4.88191 12.0541 3.99835 12.9376 3.99829 14.0276C3.99829 15.1177 4.88188 16.0011 5.97192 16.0012C7.06207 16.0012 7.94556 15.1177 7.94556 14.0276ZM7.94556 5.97192C7.94544 4.88187 7.062 3.99829 5.97192 3.99829C4.88195 3.99841 3.99841 4.88195 3.99829 5.97192C3.99829 7.062 4.88187 7.94544 5.97192 7.94556C7.06207 7.94556 7.94556 7.06207 7.94556 5.97192ZM16.0012 5.97192C16.0011 4.88187 15.1177 3.99829 14.0276 3.99829C12.9376 3.99835 12.0541 4.88191 12.054 5.97192C12.054 7.06204 12.9375 7.9455 14.0276 7.94556C15.1177 7.94556 16.0012 7.06207 16.0012 5.97192ZM9.27563 14.0276C9.27563 15.8523 7.79661 17.3313 5.97192 17.3313C4.14734 17.3312 2.66821 15.8522 2.66821 14.0276C2.66827 12.203 4.14737 10.724 5.97192 10.7239C7.79657 10.7239 9.27558 12.203 9.27563 14.0276ZM9.27563 5.97192C9.27563 7.79661 7.79661 9.27563 5.97192 9.27563C4.14734 9.27552 2.66821 7.79654 2.66821 5.97192C2.66833 4.14741 4.14741 2.66833 5.97192 2.66821C7.79654 2.66821 9.27552 4.14734 9.27563 5.97192ZM17.3313 5.97192C17.3313 7.79661 15.8523 9.27563 14.0276 9.27563C12.203 9.27558 10.7239 7.79658 10.7239 5.97192C10.724 4.14737 12.203 2.66827 14.0276 2.66821C15.8522 2.66821 17.3312 4.14734 17.3313 5.97192Z`,
              fill: `currentColor`,
            }),
            (0, P.jsx)(`path`, {
              d: `M8 12L12 8`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
            }),
            (0, P.jsx)(`path`, {
              d: `M11.6665 13.7501H14.3748M17.0832 13.7501H14.3748M14.3748 13.7501V11.0417M14.3748 13.7501V16.4584`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        })));
  }))();
}
var F, Xe;
function Ze() {
  return (Ze = e(() => {
    (t(),
      (F = n()),
      (Xe = (e) =>
        (0, F.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, F.jsx)(`path`, {
              d: `M7.18683 12.9448C7.64707 12.9448 8.02016 13.3179 8.02016 13.7782C8.02016 14.2384 7.64707 14.6115 7.18683 14.6115H5.10187C6.33264 15.8919 8.08902 16.6947 9.99933 16.6948C10.4596 16.6948 10.8327 17.0679 10.8327 17.5282C10.8327 17.9884 10.4596 18.3615 9.99933 18.3615C7.80936 18.3614 5.77936 17.515 4.27017 16.1276V17.5282C4.27017 17.9884 3.89707 18.3615 3.43683 18.3615C2.97677 18.3613 2.6035 17.9883 2.6035 17.5282V13.9865C2.6035 13.9483 2.606 13.9105 2.61001 13.8734C2.57345 13.5541 2.72361 13.2285 3.01935 13.0571C3.18054 12.9639 3.36026 12.9315 3.53205 12.9513C3.56922 12.9473 3.60693 12.9448 3.64517 12.9448H7.18683Z`,
              fill: `currentColor`,
            }),
            (0, F.jsx)(`path`, {
              d: `M15.8611 11.2342C16.1013 11.2346 16.3027 11.4147 16.3299 11.6533C16.8295 13.1726 17.3147 13.6574 18.8226 14.1558C19.0667 14.1776 19.2533 14.3827 19.2531 14.6278C19.2527 14.8729 19.0651 15.077 18.8209 15.0981C17.3144 15.5964 16.8298 16.0817 16.3315 17.5884C16.3102 17.8324 16.1061 18.0201 15.8611 18.0205C15.616 18.0208 15.4109 17.8334 15.3891 17.5892C14.8907 16.0813 14.4059 15.5969 12.8867 15.0973C12.648 15.0702 12.4671 14.868 12.4668 14.6278C12.4665 14.3874 12.6471 14.1849 12.8859 14.1574C14.4061 13.6577 14.8911 13.1727 15.3908 11.6525C15.4184 11.4138 15.6208 11.234 15.8611 11.2342Z`,
              fill: `currentColor`,
            }),
            (0, F.jsx)(`path`, {
              d: `M16.5732 1.69482C17.0335 1.69482 17.4066 2.06792 17.4066 2.52816V6.06982C17.4066 6.12388 17.4007 6.17668 17.3927 6.22852C17.4105 6.533 17.2614 6.83603 16.9793 6.99919C16.82 7.0913 16.6431 7.1233 16.4731 7.10498C16.4376 7.10865 16.4014 7.11149 16.3649 7.11149H12.8232C12.3631 7.11139 11.9899 6.73833 11.9899 6.27816C11.9899 5.81798 12.3631 5.44493 12.8232 5.44482H14.8968C13.6662 4.16453 11.9104 3.36156 10.0001 3.36149C6.60109 3.36149 3.79472 5.90627 3.38475 9.19401C3.32768 9.65058 2.91118 9.97441 2.45457 9.91748C1.998 9.86041 1.67416 9.44392 1.7311 8.9873C2.24392 4.87583 5.75 1.69482 10.0001 1.69482C12.195 1.69489 14.2296 2.54481 15.7399 3.93766V2.52816C15.7399 2.06798 16.1131 1.69493 16.5732 1.69482Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var Qe, $e;
function et() {
  return (et = e(() => {
    (t(),
      (Qe = n()),
      ($e = (e) =>
        (0, Qe.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Qe.jsx)(`path`, {
            d: `M3.57715 9.14006L4.04365 9.61398C4.17064 9.48898 4.24215 9.31824 4.24215 9.14006C4.24215 8.96187 4.17064 8.79114 4.04365 8.66614L3.57715 9.14006ZM5.15176 5.1067L5.2463 5.76495C5.57512 5.71772 5.81866 5.43507 5.81675 5.10288L5.15176 5.1067ZM5.15159 5.07797H4.48658L4.4866 5.08179L5.15159 5.07797ZM14.843 5.07797L15.508 5.08179V5.07797H14.843ZM14.8429 5.1067L14.1779 5.10288C14.176 5.43508 14.4195 5.71772 14.7483 5.76495L14.8429 5.1067ZM16.4175 9.14006L15.951 8.66614C15.824 8.79114 15.7525 8.96187 15.7525 9.14006C15.7525 9.31824 15.824 9.48898 15.951 9.61398L16.4175 9.14006ZM15.4402 14.6301L15.2037 14.0085C14.9894 14.0901 14.8322 14.2762 14.7878 14.5012L15.4402 14.6301ZM4.55443 14.6301L5.20682 14.5012C5.16237 14.2762 5.00519 14.0901 4.79089 14.0085L4.55443 14.6301ZM3.09513 8.71956C2.83286 8.97666 2.82866 9.39769 3.08576 9.65997C3.34287 9.92224 3.7639 9.92643 4.02617 9.66933L3.09513 8.71956ZM5.53312 9.05389C5.90039 9.05389 6.19812 8.75616 6.19812 8.38889C6.19812 8.02162 5.90039 7.72389 5.53312 7.72389V9.05389ZM17.915 12.0141C17.915 11.6468 17.6173 11.3491 17.25 11.3491C16.8827 11.3491 16.585 11.6468 16.585 12.0141H17.915ZM13.5092 13.9616C13.1774 13.804 12.7807 13.9451 12.6231 14.2768C12.4655 14.6085 12.6066 15.0052 12.9383 15.1629L13.5092 13.9616ZM15.4949 5.16667C15.4949 4.7994 15.1972 4.50167 14.8299 4.50167C14.4626 4.50167 14.1649 4.7994 14.1649 5.16667H15.4949ZM13.1847 6.74014C12.8551 6.90215 12.7192 7.30068 12.8813 7.63029C13.0433 7.9599 13.4418 8.09576 13.7714 7.93376L13.1847 6.74014ZM5.15159 5.07797L4.4866 5.08179L4.48677 5.11052L5.15176 5.1067L5.81675 5.10288L5.81658 5.07415L5.15159 5.07797ZM14.8429 5.1067L15.5078 5.11052L15.508 5.08179L14.843 5.07797L14.178 5.07415L14.1779 5.10288L14.8429 5.1067ZM9.9973 5.14295H9.3323V14.8441H9.9973H10.6623V5.14295H9.9973ZM4.55443 14.6301L3.90204 14.759C4.25458 16.5434 5.63923 17.7323 7.12511 17.8958C7.87456 17.9783 8.64869 17.7972 9.29719 17.2971C9.94516 16.7974 10.4185 16.0183 10.6466 14.9878L9.9973 14.8441L9.34802 14.7004C9.17348 15.4889 8.83979 15.9703 8.48503 16.2439C8.13082 16.517 7.70652 16.6218 7.27056 16.5738C6.38561 16.4764 5.45144 15.7394 5.20682 14.5012L4.55443 14.6301ZM9.9973 14.8441L9.34802 14.9878C9.57611 16.0183 10.0494 16.7974 10.6974 17.2971C11.3459 17.7972 12.12 17.9783 12.8695 17.8958C14.3554 17.7323 15.74 16.5434 16.0926 14.759L15.4402 14.6301L14.7878 14.5012C14.5432 15.7394 13.609 16.4764 12.7241 16.5738C12.2881 16.6218 11.8638 16.517 11.5096 16.2439C11.1548 15.9703 10.8211 15.4889 10.6466 14.7004L9.9973 14.8441ZM3.57715 9.14006L3.11064 8.66614C2.18346 9.57881 1.94764 11.0213 2.15573 12.2555C2.36341 13.4872 3.06063 14.7733 4.31796 15.2516L4.55443 14.6301L4.79089 14.0085C4.14357 13.7623 3.63207 13.0121 3.46722 12.0344C3.3028 11.0592 3.53066 10.1189 4.04365 9.61398L3.57715 9.14006ZM5.15176 5.1067L5.05722 4.44845C3.73212 4.63877 2.69942 5.3659 2.28198 6.39944C1.85534 7.45575 2.141 8.6595 3.11064 9.61398L3.57715 9.14006L4.04365 8.66614C3.39287 8.02554 3.32155 7.37696 3.51519 6.89753C3.71803 6.39533 4.28285 5.90332 5.2463 5.76495L5.15176 5.1067ZM16.4175 9.14006L16.884 9.61398C17.8536 8.6595 18.1393 7.45575 17.7126 6.39944C17.2952 5.3659 16.2625 4.63877 14.9374 4.44846L14.8429 5.1067L14.7483 5.76495C15.7118 5.90332 16.2766 6.39533 16.4794 6.89753C16.6731 7.37696 16.6017 8.02554 15.951 8.66614L16.4175 9.14006ZM15.4402 14.6301L15.6766 15.2516C16.934 14.7733 17.6312 13.4872 17.8389 12.2555C18.047 11.0213 17.8111 9.57881 16.884 8.66614L16.4175 9.14006L15.951 9.61398C16.464 10.1189 16.6918 11.0592 16.5274 12.0344C16.3625 13.0121 15.851 13.7623 15.2037 14.0085L15.4402 14.6301ZM14.843 5.07797H15.508C15.508 4.10693 15.1251 3.33444 14.5176 2.81595C13.9241 2.30945 13.1557 2.07735 12.4131 2.08519C11.6702 2.09304 10.9049 2.34143 10.3156 2.85907C9.71327 3.38814 9.3323 4.1672 9.3323 5.14295H9.9973H10.6623C10.6623 4.53827 10.8871 4.12733 11.1933 3.85831C11.5126 3.57787 11.9587 3.42007 12.4272 3.41512C12.896 3.41017 13.3391 3.55865 13.6542 3.82759C13.9552 4.08455 14.178 4.48236 14.178 5.07797H14.843ZM9.9973 5.14295H10.6623C10.6623 4.1672 10.2813 3.38814 9.67903 2.85907C9.08973 2.34143 8.32438 2.09304 7.58147 2.08519C6.83888 2.07735 6.07048 2.30945 5.47703 2.81595C4.86953 3.33444 4.48659 4.10693 4.48659 5.07797H5.15159H5.81659C5.81659 4.48236 6.03937 4.08455 6.34044 3.82759C6.65556 3.55865 7.09859 3.41017 7.56742 3.41512C8.03594 3.42007 8.48203 3.57787 8.80129 3.85831C9.10756 4.12733 9.3323 4.53827 9.3323 5.14295H9.9973ZM3.56065 9.19444L4.02617 9.66933C4.41526 9.28791 4.94623 9.05389 5.53312 9.05389V8.38889V7.72389C4.58414 7.72389 3.7227 8.10436 3.09513 8.71956L3.56065 9.19444ZM17.25 12.0141H16.585C16.585 13.2042 15.6207 14.1686 14.4316 14.1686V14.8336V15.4986C16.3557 15.4986 17.915 13.9383 17.915 12.0141H17.25ZM14.4316 14.8336V14.1686C14.1002 14.1686 13.788 14.0941 13.5092 13.9616L13.2237 14.5622L12.9383 15.1629C13.3917 15.3783 13.8985 15.4986 14.4316 15.4986V14.8336ZM14.8299 5.16667H14.1649C14.1649 5.85639 13.7666 6.45415 13.1847 6.74014L13.4781 7.33695L13.7714 7.93376C14.791 7.43261 15.4949 6.38243 15.4949 5.16667H14.8299Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var tt, nt;
function rt() {
  return (rt = e(() => {
    (t(),
      (tt = n()),
      (nt = (e) =>
        (0, tt.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, tt.jsx)(`path`, {
            d: `M3.57746 9.14006L4.04387 9.61406C4.17091 9.48906 4.24246 9.31829 4.24246 9.14006C4.24246 8.96183 4.17091 8.79106 4.04387 8.66605L3.57746 9.14006ZM5.15265 5.1067L5.24716 5.76495C5.576 5.71774 5.81955 5.43508 5.81764 5.10288L5.15265 5.1067ZM5.15249 5.07797H4.48747L4.4875 5.08179L5.15249 5.07797ZM14.8475 5.07797L15.5125 5.08179V5.07797H14.8475ZM14.8473 5.1067L14.1824 5.10288C14.1805 5.43509 14.424 5.71774 14.7528 5.76495L14.8473 5.1067ZM16.4225 9.14006L15.9561 8.66605C15.8291 8.79106 15.7575 8.96183 15.7575 9.14006C15.7575 9.31829 15.8291 9.48906 15.9561 9.61406L16.4225 9.14006ZM15.4449 14.6301L15.2085 14.0085C14.9942 14.09 14.837 14.2762 14.7925 14.5011L15.4449 14.6301ZM4.5551 14.6301L5.20748 14.5011C5.16302 14.2762 5.00581 14.09 4.79149 14.0085L4.5551 14.6301ZM3.08743 8.71947C2.82511 8.97653 2.82084 9.39756 3.07789 9.65988C3.33494 9.9222 3.75597 9.92647 4.01829 9.66941L3.08743 8.71947ZM5.52606 9.05389C5.89333 9.05389 6.19106 8.75616 6.19106 8.38889C6.19106 8.02162 5.89333 7.72389 5.52606 7.72389V9.05389ZM9.53457 10.3306C9.27225 10.5876 9.26798 11.0087 9.52503 11.271C9.78208 11.5333 10.2031 11.5376 10.4654 11.2805L9.53457 10.3306ZM11.9732 10.665C12.3405 10.665 12.6382 10.3673 12.6382 10C12.6382 9.63273 12.3405 9.335 11.9732 9.335V10.665ZM17.9123 12.0141C17.9123 11.6468 17.6146 11.3491 17.2473 11.3491C16.88 11.3491 16.5823 11.6468 16.5823 12.0141H17.9123ZM13.5049 13.9616C13.1731 13.804 12.7765 13.9451 12.6189 14.2769C12.4613 14.6086 12.6024 15.0053 12.9342 15.1629L13.5049 13.9616ZM7.86868 11.5445C7.53694 11.3869 7.14026 11.5281 6.98267 11.8598C6.82507 12.1915 6.96625 12.5882 7.29799 12.7458L7.86868 11.5445ZM10.2853 12.7458C10.6171 12.5882 10.7583 12.1915 10.6007 11.8598C10.4431 11.5281 10.0464 11.3869 9.71465 11.5445L10.2853 12.7458ZM8.10085 6.17688C7.76911 6.33448 7.62793 6.73116 7.78552 7.0629C7.94312 7.39464 8.3398 7.53581 8.67154 7.37822L8.10085 6.17688ZM9.59453 7.17123C9.96179 7.17123 10.2595 6.8735 10.2595 6.50623C10.2595 6.13896 9.96179 5.84123 9.59453 5.84123V7.17123ZM15.4994 5.16667C15.4994 4.7994 15.2017 4.50167 14.8344 4.50167C14.4671 4.50167 14.1694 4.7994 14.1694 5.16667H15.4994ZM13.1888 6.7401C12.8592 6.90206 12.7232 7.30057 12.8852 7.6302C13.0472 7.95983 13.4457 8.09576 13.7753 7.9338L13.1888 6.7401ZM5.15249 5.07797L4.4875 5.08179L4.48766 5.11052L5.15265 5.1067L5.81764 5.10288L5.81747 5.07414L5.15249 5.07797ZM14.8473 5.1067L15.5123 5.11052L15.5125 5.08179L14.8475 5.07797L14.1825 5.07415L14.1824 5.10288L14.8473 5.1067ZM10 5.14295H9.335V14.8441H10H10.665V5.14295H10ZM4.5551 14.6301L3.90272 14.759C4.25542 16.5436 5.64061 17.7324 7.12679 17.8958C7.8764 17.9783 8.6507 17.7972 9.29938 17.2972C9.94755 16.7975 10.4211 16.0184 10.6493 14.9879L10 14.8441L9.35073 14.7003C9.17613 15.4888 8.84234 15.9702 8.48741 16.2438C8.133 16.517 7.70844 16.6218 7.27219 16.5738C6.38665 16.4764 5.45217 15.7392 5.20748 14.5011L4.5551 14.6301ZM10 14.8441L9.35073 14.9879C9.57891 16.0184 10.0524 16.7975 10.7006 17.2972C11.3493 17.7972 12.1236 17.9783 12.8732 17.8958C14.3594 17.7324 15.7446 16.5436 16.0973 14.759L15.4449 14.6301L14.7925 14.5011C14.5478 15.7392 13.6134 16.4764 12.7278 16.5738C12.2916 16.6218 11.867 16.517 11.5126 16.2438C11.1577 15.9702 10.8239 15.4888 10.6493 14.7003L10 14.8441ZM3.57746 9.14006L3.11104 8.66605C2.18352 9.57872 1.94758 11.0213 2.15576 12.2555C2.36354 13.4874 3.06106 14.7733 4.31871 15.2516L4.5551 14.6301L4.79149 14.0085C4.14378 13.7622 3.63213 13.0119 3.46724 12.0343C3.30276 11.0592 3.53068 10.119 4.04387 9.61406L3.57746 9.14006ZM5.15265 5.1067L5.05814 4.44845C3.73273 4.63874 2.69968 5.36578 2.28207 6.39936C1.85523 7.45578 2.14106 8.65961 3.11104 9.61406L3.57746 9.14006L4.04387 8.66605C3.39282 8.02542 3.32155 7.37692 3.51521 6.89761C3.71811 6.39545 4.28317 5.90335 5.24716 5.76495L5.15265 5.1067ZM16.4225 9.14006L16.889 9.61406C17.8589 8.65961 18.1448 7.45578 17.7179 6.39936C17.3003 5.36578 16.2673 4.63874 14.9419 4.44845L14.8473 5.1067L14.7528 5.76495C15.7168 5.90335 16.2819 6.39545 16.4848 6.89761C16.6785 7.37692 16.6072 8.02542 15.9561 8.66605L16.4225 9.14006ZM15.4449 14.6301L15.6813 15.2516C16.9389 14.7733 17.6365 13.4874 17.8442 12.2556C18.0524 11.0213 17.8165 9.57872 16.889 8.66605L16.4225 9.14006L15.9561 9.61406C16.4693 10.119 16.6972 11.0592 16.5328 12.0343C16.3679 13.0119 15.8562 13.7622 15.2085 14.0085L15.4449 14.6301ZM14.8475 5.07797H15.5125C15.5125 4.10684 15.1294 3.33433 14.5217 2.81587C13.9281 2.30941 13.1595 2.07735 12.4167 2.08519C11.6737 2.09304 10.9081 2.34139 10.3186 2.85899C9.71615 3.38803 9.335 4.16711 9.335 5.14295H10H10.665C10.665 4.53836 10.8898 4.12744 11.1962 3.85839C11.5156 3.57791 11.962 3.42007 12.4308 3.41512C12.8999 3.41017 13.3432 3.55869 13.6585 3.82767C13.9597 4.08466 14.1825 4.48245 14.1825 5.07797H14.8475ZM10 5.14295H10.665C10.665 4.16711 10.2839 3.38803 9.68135 2.85899C9.09187 2.34138 8.32633 2.09304 7.58327 2.08519C6.84051 2.07735 6.07193 2.30941 5.4783 2.81587C4.87061 3.33433 4.48749 4.10684 4.48749 5.07797H5.15249H5.81749C5.81749 4.48245 6.0403 4.08466 6.34152 3.82767C6.6568 3.55869 7.1001 3.41016 7.56922 3.41512C8.03803 3.42007 8.48437 3.57791 8.8038 3.85839C9.11021 4.12744 9.335 4.53836 9.335 5.14295H10ZM3.55286 9.19444L4.01829 9.66941C4.40755 9.28797 4.93881 9.05389 5.52606 9.05389V8.38889V7.72389C4.57687 7.72389 3.71521 8.1043 3.08743 8.71947L3.55286 9.19444ZM10 10.8056L10.4654 11.2805C10.8547 10.8991 11.3859 10.665 11.9732 10.665V10V9.335C11.024 9.335 10.1624 9.71541 9.53457 10.3306L10 10.8056ZM17.2473 12.0141H16.5823C16.5823 13.204 15.6177 14.1686 14.4279 14.1686V14.8336V15.4986C16.3523 15.4986 17.9123 13.9385 17.9123 12.0141H17.2473ZM14.4279 14.8336V14.1686C14.0962 14.1686 13.7838 14.0941 13.5049 13.9616L13.2195 14.5622L12.9342 15.1629C13.3877 15.3783 13.8947 15.4986 14.4279 15.4986V14.8336ZM8.79167 12.4165V11.7515C8.46002 11.7515 8.14763 11.677 7.86868 11.5445L7.58333 12.1452L7.29799 12.7458C7.75149 12.9613 8.25847 13.0815 8.79167 13.0815V12.4165ZM10 12.1452L9.71465 11.5445C9.4357 11.677 9.12331 11.7515 8.79167 11.7515V12.4165V13.0815C9.32487 13.0815 9.83184 12.9613 10.2853 12.7458L10 12.1452ZM8.38619 6.77755L8.67154 7.37822C8.95049 7.24571 9.26288 7.17123 9.59453 7.17123V6.50623V5.84123C9.06133 5.84123 8.55435 5.96145 8.10085 6.17688L8.38619 6.77755ZM14.8344 5.16667H14.1694C14.1694 5.85626 13.771 6.45405 13.1888 6.7401L13.482 7.33695L13.7753 7.9338C14.7951 7.43272 15.4994 6.38256 15.4994 5.16667H14.8344Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var it, at;
function ot() {
  return (ot = e(() => {
    (t(),
      (it = n()),
      (at = (e) =>
        (0, it.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, it.jsx)(`path`, {
            d: `M12.5001 1.83516C13.2637 1.82709 14.0539 2.0663 14.6632 2.58613C15.1759 3.0237 15.5322 3.6379 15.6427 4.39766C17.9718 5.10127 18.8867 8.00818 17.5118 9.94356C18.7544 11.6935 18.1682 14.2799 16.1983 15.2658C15.728 16.9301 14.3615 18.0181 12.9112 18.1516C12.1493 18.2217 11.3676 18.0254 10.7139 17.5109C10.4436 17.2981 10.2054 17.0358 10.0001 16.7287C9.79473 17.0358 9.5566 17.2981 9.28621 17.5109C8.6326 18.0254 7.85086 18.2217 7.08894 18.1516C5.63857 18.0181 4.2711 16.9302 3.80086 15.2658C1.83163 14.2796 1.24588 11.6933 2.48836 9.94356C1.11362 8.00843 2.02801 5.10175 4.35652 4.39766C4.467 3.63784 4.82425 3.02373 5.33699 2.58613C5.94629 2.0663 6.73643 1.82709 7.50008 1.83516C8.26393 1.84329 9.05028 2.0988 9.65535 2.63008C9.78017 2.73968 9.89509 2.86033 10.0001 2.99043C10.1051 2.86033 10.22 2.73968 10.3448 2.63008C10.9499 2.0988 11.7362 1.84329 12.5001 1.83516ZM9.33504 4.97578C9.33504 4.34394 9.0995 3.91191 8.77742 3.6291C8.44235 3.33509 7.97492 3.17041 7.48543 3.16524C6.99552 3.16013 6.53116 3.31556 6.20027 3.59785C5.88354 3.86822 5.65048 4.28609 5.65047 4.9084C5.65065 5.26544 5.38613 5.54914 5.05672 5.59981C3.32607 5.86615 2.57689 8.05288 3.70613 9.3459C4.00494 9.68802 4.00365 10.2 3.70613 10.5412C2.72292 11.6686 3.1298 13.5385 4.51765 14.133C4.74725 14.2314 4.92632 14.4219 5.01082 14.6564L5.04109 14.759L5.10261 14.9865C5.44947 16.0959 6.35488 16.7486 7.21101 16.8273C7.66067 16.8687 8.09828 16.7539 8.46394 16.466C8.82109 16.1848 9.15245 15.7017 9.33504 14.9279V4.97578ZM10.6651 14.9279C10.8477 15.7017 11.1791 16.1848 11.5362 16.466C11.9019 16.7539 12.3395 16.8687 12.7891 16.8273C13.7023 16.7433 14.6713 16.0066 14.9591 14.759L14.9893 14.6564C15.0738 14.4219 15.2529 14.2314 15.4825 14.133C16.8704 13.5385 17.2772 11.6686 16.294 10.5412C15.9965 10.2 15.9952 9.68802 16.294 9.3459C17.4233 8.05289 16.6741 5.86615 14.9434 5.59981C14.6129 5.54896 14.3476 5.26332 14.3497 4.90449C14.3487 4.28434 14.1159 3.86765 13.7999 3.59785C13.469 3.31556 13.0046 3.16013 12.5147 3.16524C12.0252 3.17041 11.5578 3.33509 11.2227 3.6291C10.9409 3.8766 10.7252 4.2384 10.6759 4.74824L10.6651 4.97578V14.9279Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var st, ct;
function lt() {
  return (lt = e(() => {
    (t(),
      (st = n()),
      (ct = (e) =>
        (0, st.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, st.jsx)(`path`, {
            d: `M6.45801 14.9998C6.45801 14.4245 5.99164 13.9582 5.41634 13.9582C4.84104 13.9582 4.37467 14.4245 4.37467 14.9998C4.37467 15.5751 4.84104 16.0415 5.41634 16.0415C5.99164 16.0415 6.45801 15.5751 6.45801 14.9998ZM6.45801 4.99984C6.45801 4.42454 5.99164 3.95817 5.41634 3.95817C4.84104 3.95817 4.37467 4.42454 4.37467 4.99984C4.37467 5.57513 4.84104 6.0415 5.41634 6.0415C5.99164 6.0415 6.45801 5.57513 6.45801 4.99984ZM15.6247 4.99984C15.6247 4.42454 15.1583 3.95817 14.583 3.95817C14.0077 3.95817 13.5413 4.42454 13.5413 4.99984C13.5413 5.57513 14.0077 6.0415 14.583 6.0415C15.1583 6.0415 15.6247 5.57513 15.6247 4.99984ZM17.2913 4.99984C17.2913 6.20472 16.5042 7.22475 15.4163 7.57633V8.33317C15.4163 9.71388 14.2971 10.8332 12.9163 10.8332H7.08301C6.62277 10.8332 6.24967 11.2063 6.24967 11.6665V12.4225C7.33764 12.774 8.12467 13.7949 8.12467 14.9998C8.12467 16.4956 6.91211 17.7082 5.41634 17.7082C3.92057 17.7082 2.70801 16.4956 2.70801 14.9998C2.70801 13.7949 3.49504 12.774 4.58301 12.4225V7.57633C3.49516 7.22475 2.70801 6.20472 2.70801 4.99984C2.70801 3.50407 3.92057 2.2915 5.41634 2.2915C6.91211 2.2915 8.12467 3.50407 8.12467 4.99984C8.12467 6.20472 7.33752 7.22475 6.24967 7.57633V9.31136C6.51055 9.21905 6.79051 9.1665 7.08301 9.1665H12.9163C13.3766 9.1665 13.7497 8.79341 13.7497 8.33317V7.57633C12.6618 7.22475 11.8747 6.20472 11.8747 4.99984C11.8747 3.50407 13.0872 2.2915 14.583 2.2915C16.0788 2.2915 17.2913 3.50407 17.2913 4.99984Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var ut, dt;
function ft() {
  return (ft = e(() => {
    (t(),
      (ut = n()),
      (dt = (e) =>
        (0, ut.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, ut.jsx)(`path`, {
            d: `M16.835 9.99976C16.8348 6.49045 13.8111 3.58179 10 3.58179C6.18893 3.58179 3.16523 6.49045 3.16504 9.99976C3.16504 11.4142 3.73237 12.3499 4.44727 13.7654C4.53356 13.9365 4.55818 14.1327 4.5166 14.3201L4.19043 15.7888L5.78027 15.3777L5.9248 15.3533C6.02169 15.3458 6.11884 15.3557 6.21191 15.3816L6.34766 15.4324L6.80664 15.6443C7.86864 16.1162 8.86618 16.4187 10 16.4187C13.8112 16.4187 16.835 13.5092 16.835 9.99976ZM18.165 9.99976C18.165 14.3143 14.4731 17.7488 10 17.7488C8.47948 17.7488 7.19622 17.2958 5.94043 16.7087L3.73633 17.281C3.13492 17.4369 2.58124 16.9022 2.71582 16.2957L3.17871 14.2068C2.53737 12.9533 1.83496 11.7287 1.83496 9.99976C1.83515 5.68532 5.52703 2.25171 10 2.25171C14.473 2.25171 18.1649 5.68532 18.165 9.99976Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var I, pt;
function mt() {
  return (mt = e(() => {
    (t(),
      (I = n()),
      (pt = (e) =>
        (0, I.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, I.jsx)(`path`, {
              d: `M7.1507 17.4562C9.77341 17.4562 11.8995 15.5073 11.8995 13.1031C11.8995 10.699 9.77341 8.75 7.1507 8.75C4.52798 8.75 2.40186 10.699 2.40186 13.1031C2.40186 13.9703 2.67847 14.7782 3.15524 15.4569C3.07732 16.1474 2.87679 16.8053 2.62508 17.4562C3.4722 17.4043 4.25774 17.2529 5.0202 16.9946C5.66092 17.2899 6.38463 17.4562 7.1507 17.4562Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinejoin: `round`,
            }),
            (0, I.jsx)(`path`, {
              d: `M11 3.9139C10.2114 3.04968 9.02619 2.5 7.70093 2.5C5.32662 2.5 3.40186 4.26436 3.40186 6.44082C3.40186 6.70746 3.43074 6.96791 3.48581 7.21969`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, I.jsx)(`path`, {
              d: `M14.3371 14.4885C14.559 14.4215 14.7737 14.3398 14.9798 14.2448C15.7423 14.5032 16.5278 14.6546 17.3749 14.7065C17.1232 14.0555 16.9227 13.3977 16.8448 12.7071C17.3215 12.0285 17.5981 11.2205 17.5981 10.3533C17.5981 7.9492 15.472 6.00024 12.8493 6.00024C11.8686 6.00024 10.9574 6.27273 10.2008 6.7396`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        })));
  }))();
}
var ht, gt;
function _t() {
  return (_t = e(() => {
    (t(),
      (ht = n()),
      (gt = (e) =>
        (0, ht.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, ht.jsx)(`path`, {
            d: `M14.4451 5.03754C14.6517 4.73389 15.0653 4.65531 15.369 4.86176C15.6725 5.06829 15.7512 5.48193 15.5448 5.78558L9.4051 14.8159C9.11747 15.2388 8.51551 15.2949 8.15413 14.933L4.52913 11.3002C4.2698 11.0403 4.27035 10.6192 4.5301 10.3598C4.7901 10.1005 5.21115 10.1008 5.47053 10.3608L8.6551 13.5522L14.4451 5.03754Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var L, vt;
function yt() {
  return (yt = e(() => {
    (t(),
      (L = n()),
      (vt = (e) =>
        (0, L.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, L.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10 17.915C14.3713 17.915 17.915 14.3713 17.915 10C17.915 5.62867 14.3713 2.08496 10 2.08496C5.62867 2.08496 2.08496 5.62867 2.08496 10C2.08496 14.3713 5.62867 17.915 10 17.915ZM16.585 10C16.585 6.3632 13.6368 3.41504 10 3.41504C6.3632 3.41504 3.41504 6.3632 3.41504 10C3.41504 13.6368 6.3632 16.585 10 16.585C13.6368 16.585 16.585 13.6368 16.585 10Z`,
              fill: `currentColor`,
            }),
            (0, L.jsx)(`path`, {
              d: `M5.80005 9L7.30005 8L8.80005 9`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, L.jsx)(`path`, {
              d: `M11.2 9L12.7 8L14.2 9`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        })));
  }))();
}
var R, bt;
function xt() {
  return (xt = e(() => {
    (t(),
      (R = n()),
      (bt = (e) =>
        (0, R.jsxs)(`svg`, {
          width: 24,
          height: 24,
          viewBox: `0 0 24 24`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, R.jsx)(`path`, {
              d: `M12 7.75V6.75`,
              stroke: `currentColor`,
              strokeWidth: 1.596,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, R.jsx)(`path`, {
              d: `M12 16.25V17.25`,
              stroke: `currentColor`,
              strokeWidth: 1.596,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, R.jsx)(`path`, {
              d: `M9.5 15.0807C12 16.8044 14.5 15.8538 14.5 14.2826C14.5 11.5756 9.5 12.5263 9.5 9.81992C9.5 8.24806 12 7.29717 14 8.64047`,
              stroke: `currentColor`,
              strokeWidth: 1.596,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, R.jsx)(`path`, {
              d: `M11.9998 20.7001C16.8047 20.7001 20.6998 16.8049 20.6998 12C20.6998 7.19517 16.8047 3.30005 11.9998 3.30005C7.19493 3.30005 3.2998 7.19517 3.2998 12C3.2998 16.8049 7.19493 20.7001 11.9998 20.7001Z`,
              stroke: `currentColor`,
              strokeWidth: 1.596,
            }),
          ],
        })));
  }))();
}
var z, St;
function Ct() {
  return (Ct = e(() => {
    (t(),
      (z = n()),
      (St = (e) =>
        (0, z.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, z.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M6.4318 3.33333C6.89204 3.33333 7.26514 3.70643 7.26514 4.16667C7.26514 4.6269 6.89204 5 6.4318 5H4.16699C3.70676 5 3.33366 5.3731 3.33366 5.83333V12.9167C3.33366 13.3769 3.70675 13.75 4.16699 13.75H15.8337C16.2939 13.75 16.667 13.3769 16.667 12.9167V12.7067C16.667 12.2465 17.0401 11.8734 17.5003 11.8734C17.9606 11.8734 18.3337 12.2465 18.3337 12.7067V12.9167C18.3337 14.2974 17.2144 15.4167 15.8337 15.4167H13.7503V17.0833C13.7503 17.7737 13.1907 18.3333 12.5003 18.3333H7.50033C6.80997 18.3333 6.25033 17.7737 6.25033 17.0833V15.4167H4.16699C2.78628 15.4167 1.66699 14.2974 1.66699 12.9167V5.83333C1.66699 4.45262 2.78628 3.33333 4.16699 3.33333H6.4318ZM7.91699 16.6667H12.0837V15.4167H7.91699V16.6667Z`,
              fill: `currentColor`,
            }),
            (0, z.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M12.8999 1.25732C14.5772 1.25732 15.9513 2.55273 16.0778 4.19759C16.1729 4.22657 16.2688 4.2617 16.3634 4.3099C16.7554 4.50962 17.0744 4.82856 17.2741 5.22054C17.4119 5.4911 17.4595 5.76722 17.4808 6.02702C17.5012 6.27726 17.5011 6.58022 17.5011 6.9165V8.56689C17.5011 8.90318 17.5012 9.20613 17.4808 9.45638C17.4595 9.71619 17.4119 9.99229 17.2741 10.2629C17.0744 10.6548 16.7554 10.9738 16.3634 11.1735C16.0927 11.3114 15.8161 11.3598 15.5562 11.381C15.306 11.4014 15.0036 11.4006 14.6675 11.4006H11.1331C10.7969 11.4006 10.4939 11.4015 10.2437 11.381C9.98383 11.3598 9.70775 11.3113 9.43717 11.1735C9.04521 10.9738 8.72625 10.6548 8.52653 10.2629C8.38871 9.99226 8.34025 9.71621 8.31901 9.45638C8.29857 9.20614 8.29948 8.90317 8.29948 8.56689V6.9165C8.29948 6.58022 8.29856 6.27726 8.31901 6.02702C8.34026 5.76718 8.3887 5.49114 8.52653 5.22054C8.72625 4.82856 9.04521 4.50963 9.43717 4.3099C9.53153 4.26183 9.62724 4.22655 9.722 4.19759C9.8484 2.55282 11.2228 1.25753 12.8999 1.25732ZM11.1331 5.74951C10.7694 5.74951 10.5462 5.75055 10.3796 5.76416C10.3021 5.77049 10.2551 5.7778 10.2266 5.7845C10.2133 5.78764 10.2051 5.79103 10.2005 5.79264C10.1968 5.79396 10.194 5.79508 10.194 5.79508C10.1156 5.83503 10.0517 5.899 10.0117 5.97738C10.0117 5.97738 10.0106 5.98022 10.0093 5.98389C10.0077 5.98846 10.0043 5.99661 10.0011 6.00993C9.99443 6.03844 9.98713 6.08546 9.98079 6.16292C9.96718 6.32956 9.96615 6.55273 9.96615 6.9165V8.56689C9.96615 8.93067 9.96718 9.15384 9.98079 9.32047C9.98712 9.39791 9.99443 9.44495 10.0011 9.47347C10.0043 9.487 10.0077 9.4958 10.0093 9.50033C10.0107 9.50418 10.0117 9.50683 10.0117 9.50683C10.0517 9.58503 10.1158 9.64843 10.194 9.68831C10.194 9.68831 10.1968 9.69023 10.2005 9.69157C10.2051 9.69319 10.2135 9.69582 10.2266 9.69889C10.2551 9.7056 10.3021 9.71372 10.3796 9.72005C10.5462 9.73366 10.7694 9.73389 11.1331 9.73389H14.6675C15.0312 9.73389 15.2544 9.73366 15.4211 9.72005C15.4984 9.71372 15.5456 9.7056 15.5741 9.69889C15.5872 9.6958 15.5955 9.69319 15.6001 9.69157C15.6041 9.69015 15.6066 9.68831 15.6066 9.68831C15.6849 9.64842 15.7489 9.58508 15.7889 9.50683C15.7889 9.50683 15.7899 9.50436 15.7913 9.50033C15.7929 9.49582 15.7955 9.48701 15.7987 9.47347C15.8054 9.44496 15.8135 9.39805 15.8198 9.32047C15.8334 9.15384 15.8345 8.93068 15.8345 8.56689V6.9165C15.8345 6.55272 15.8334 6.32956 15.8198 6.16292C15.8135 6.08538 15.8054 6.03843 15.7987 6.00993C15.7955 5.99671 15.793 5.98845 15.7913 5.98389C15.7901 5.98032 15.7889 5.97738 15.7889 5.97738C15.749 5.899 15.685 5.83502 15.6066 5.79508C15.6066 5.79508 15.604 5.79403 15.6001 5.79264C15.5956 5.79102 15.5874 5.78765 15.5741 5.7845C15.5456 5.7778 15.4984 5.77049 15.4211 5.76416C15.2544 5.75055 15.0312 5.74951 14.6675 5.74951H11.1331ZM12.8999 2.92399C12.1849 2.92417 11.5863 3.41791 11.4237 4.08284H14.377C14.2141 3.41781 13.6151 2.92399 12.8999 2.92399Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var B, wt;
function Tt() {
  return (Tt = e(() => {
    (t(),
      (B = n()),
      (wt = (e) =>
        (0, B.jsx)(`svg`, {
          preserveAspectRatio: `none`,
          overflow: `visible`,
          style: { display: `block` },
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, B.jsx)(`g`, {
            children: (0, B.jsxs)(`g`, {
              id: `vector`,
              children: [
                (0, B.jsx)(`path`, {
                  fillRule: `evenodd`,
                  clipRule: `evenodd`,
                  d: `M10 5.56315C12.4504 5.56315 14.4368 7.5496 14.4368 10C14.4368 12.4504 12.4504 14.4368 10 14.4368C7.5496 14.4368 5.56315 12.4504 5.56315 10C5.56315 7.5496 7.5496 5.56315 10 5.56315ZM10 7.22982C8.47007 7.22982 7.22982 8.47007 7.22982 10C7.22982 11.5299 8.47007 12.7702 10 12.7702C11.5299 12.7702 12.7702 11.5299 12.7702 10C12.7702 8.47007 11.5299 7.22982 10 7.22982Z`,
                  fill: `#0D0D0D`,
                }),
                (0, B.jsx)(`path`, {
                  fillRule: `evenodd`,
                  clipRule: `evenodd`,
                  d: `M9.99837 1.15885C14.8812 1.15885 18.8395 5.11717 18.8395 10C18.8395 14.8828 14.8812 18.8411 9.99837 18.8411C5.11554 18.8411 1.15723 14.8828 1.15723 10C1.15723 5.11717 5.11554 1.15885 9.99837 1.15885ZM9.99837 2.82552C6.03602 2.82552 2.82389 6.03764 2.82389 10C2.82389 13.9624 6.03602 17.1745 9.99837 17.1745C13.9607 17.1745 17.1729 13.9624 17.1729 10C17.1729 6.03764 13.9607 2.82552 9.99837 2.82552Z`,
                  fill: `#0D0D0D`,
                }),
              ],
            }),
          }),
        })));
  }))();
}
function Et(e) {
  let t = (0, Dt.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = [`[&_path]:fill-current`, n].filter(Boolean)),
      (t[3] = n),
      (t[4] = i));
  let a = i.join(` `),
    o;
  return (
    t[5] !== r || t[6] !== a
      ? ((o = (0, Ot.jsx)(wt, { ...r, className: a })),
        (t[5] = r),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
var Dt, Ot;
function kt() {
  return (kt = e(() => {
    ((Dt = r()), Tt(), (Ot = n()));
  }))();
}
var At, jt;
function Mt() {
  return (Mt = e(() => {
    (t(),
      (At = n()),
      (jt = (e) =>
        (0, At.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, At.jsx)(`path`, {
            d: `M16.0013 7.33301C16.0013 6.62197 16.0014 6.12864 15.9701 5.74512C15.9394 5.36955 15.8826 5.15799 15.8021 5C15.6262 4.65472 15.3447 4.37417 14.9994 4.19824C14.8414 4.11779 14.6299 4.06096 14.2543 4.03027C13.8708 3.99896 13.3773 3.99805 12.6664 3.99805H7.33337C6.62234 3.99805 6.129 3.99894 5.74548 4.03027C5.36978 4.06098 5.15837 4.11773 5.00037 4.19824C4.65512 4.37416 4.37453 4.65476 4.19861 5C4.1181 5.15801 4.06134 5.36941 4.03064 5.74512C3.99931 6.12864 3.99841 6.62197 3.99841 7.33301V12.666C3.99841 13.3769 3.99933 13.8704 4.03064 14.2539C4.06133 14.6295 4.11815 14.841 4.19861 14.999C4.37454 15.3443 4.65509 15.6258 5.00037 15.8018C5.15836 15.8822 5.36992 15.939 5.74548 15.9697C6.129 16.0011 6.62234 16.001 7.33337 16.001H12.6664C13.3772 16.001 13.8708 16.001 14.2543 15.9697C14.6296 15.9391 14.8414 15.8821 14.9994 15.8018C15.3447 15.6258 15.6262 15.3443 15.8021 14.999C15.8825 14.8411 15.9394 14.6293 15.9701 14.2539C16.0014 13.8704 16.0013 13.3769 16.0013 12.666V7.33301ZM12.5004 12.668C12.8675 12.6681 13.1654 12.9658 13.1654 13.333C13.1654 13.7002 12.8675 13.9979 12.5004 13.998H6.66638C6.29926 13.9979 6.00134 13.7002 6.00134 13.333C6.00134 12.9658 6.29926 12.6681 6.66638 12.668H12.5004ZM10.8334 9.33496L10.9672 9.34863C11.2703 9.41059 11.4984 9.67859 11.4984 10C11.4983 10.3213 11.2702 10.5895 10.9672 10.6514L10.8334 10.665H6.66638C6.29937 10.6649 6.00152 10.367 6.00134 10C6.00134 9.63284 6.29926 9.33514 6.66638 9.33496H10.8334ZM9.16638 6.00098C9.53354 6.00098 9.83125 6.2989 9.83142 6.66602C9.83142 7.03329 9.53365 7.33106 9.16638 7.33106H6.66638C6.29926 7.33088 6.00134 7.03318 6.00134 6.66602C6.00152 6.299 6.29937 6.00115 6.66638 6.00098H9.16638ZM13.3334 6.00098C13.7005 6.00098 13.9982 6.2989 13.9984 6.66602C13.9984 7.03329 13.7006 7.33106 13.3334 7.33106H11.6664C11.2993 7.33088 11.0013 7.03318 11.0013 6.66602C11.0015 6.29901 11.2994 6.00115 11.6664 6.00098H13.3334ZM17.3314 12.666C17.3314 13.355 17.3321 13.9121 17.2953 14.3623C17.2579 14.8203 17.1787 15.2268 16.9867 15.6035C16.6833 16.1988 16.1992 16.6829 15.6039 16.9863C15.2271 17.1783 14.8207 17.2575 14.3627 17.2949C13.9125 17.3317 13.3554 17.3311 12.6664 17.3311H7.33337C6.64428 17.3311 6.08733 17.3317 5.63709 17.2949C5.17925 17.2575 4.7735 17.1782 4.39685 16.9863C3.80136 16.6829 3.31651 16.199 3.01306 15.6035C2.82109 15.2268 2.74189 14.8203 2.70447 14.3623C2.6677 13.9121 2.66834 13.355 2.66834 12.666V7.33301C2.66834 6.64392 2.66768 6.08696 2.70447 5.63672C2.74188 5.17893 2.82126 4.7731 3.01306 4.39649C3.3165 3.80095 3.80132 3.31614 4.39685 3.0127C4.77347 2.82089 5.17929 2.74151 5.63709 2.7041C6.08733 2.66732 6.64428 2.66797 7.33337 2.66797H12.6664C13.3554 2.66797 13.9125 2.66733 14.3627 2.7041C14.8207 2.74152 15.2271 2.82073 15.6039 3.0127C16.1994 3.31614 16.6833 3.80099 16.9867 4.39649C17.1785 4.77313 17.2579 5.17888 17.2953 5.63672C17.3321 6.08696 17.3314 6.64392 17.3314 7.33301V12.666Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var Nt, Pt;
function Ft() {
  return (Ft = e(() => {
    (t(),
      (Nt = n()),
      (Pt = (e) =>
        (0, Nt.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Nt.jsx)(`path`, {
              d: `M10.012 4.79674C10.4721 4.79674 10.8451 5.16995 10.8453 5.63007V5.94501C11.2867 6.05005 11.7286 6.23617 12.1457 6.5163C12.5277 6.77283 12.6299 7.29069 12.3736 7.67272C12.1171 8.05469 11.5992 8.15615 11.2172 7.89977C10.5939 7.48115 9.91478 7.43454 9.42032 7.58482C8.89235 7.7455 8.75888 8.03838 8.7587 8.19273C8.75877 8.43403 8.84158 8.57465 9.06062 8.73066C9.33666 8.9272 9.73518 9.07449 10.2878 9.26858C10.7784 9.44087 11.4237 9.66068 11.9301 10.0213C12.4932 10.4224 12.9318 11.0298 12.9319 11.9175C12.9318 13.0895 12.0011 13.8563 10.9836 14.0936C10.9381 14.1042 10.8917 14.1125 10.8453 14.1213V14.3947C10.8451 14.8548 10.4721 15.2281 10.012 15.2281C9.55181 15.2281 9.17877 14.8548 9.17862 14.3947V14.0594C8.60867 13.9201 8.02223 13.662 7.45255 13.2692C7.07366 13.008 6.97808 12.4893 7.23933 12.1104C7.5006 11.7319 8.01944 11.6363 8.39818 11.8972C9.27817 12.5039 10.0844 12.5915 10.6052 12.4701C11.1523 12.3424 11.2652 12.0568 11.2652 11.9175C11.2651 11.6759 11.1824 11.5349 10.9633 11.3788C10.6873 11.1822 10.2888 11.0349 9.73608 10.8408C9.24552 10.6686 8.60026 10.4495 8.09382 10.0889C7.5307 9.68793 7.09213 9.08046 7.09203 8.19273C7.0922 7.03529 8.00229 6.27439 8.93448 5.99059C9.01427 5.96631 9.09586 5.94568 9.17862 5.92711V5.63007C9.17876 5.16995 9.5518 4.79674 10.012 4.79674Z`,
              fill: `currentColor`,
            }),
            (0, Nt.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M7.75365 1.61803C9.29509 1.20505 10.8613 1.61788 11.9871 2.57913C13.4434 2.30891 15.007 2.73537 16.1358 3.86412C17.2643 4.99271 17.689 6.55543 17.4192 8.01126C18.3814 9.13722 18.7951 10.7041 18.3819 12.2463C17.9686 13.7885 16.8266 14.9376 15.4302 15.4315C14.9363 16.8274 13.7879 17.9691 12.2458 18.3824C10.7036 18.7956 9.13676 18.382 8.01081 17.4196C6.64972 17.6719 5.195 17.3178 4.0891 16.3478L3.86368 16.1363C2.7352 15.0077 2.30876 13.4445 2.57869 11.9883C1.61717 10.8622 1.20459 9.29549 1.61759 7.7541L1.70792 7.45787C2.18081 6.06518 3.26252 5.02933 4.56762 4.56725C5.06197 3.17165 6.21231 2.03113 7.75365 1.61803ZM10.9942 3.92434C10.2628 3.24796 9.21435 2.95194 8.18497 3.22773C7.15554 3.50367 6.39524 4.28413 6.10001 5.23538C5.97204 5.64787 5.64822 5.97169 5.23575 6.09964C4.28432 6.3947 3.50414 7.15561 3.2281 8.18541C2.95216 9.21526 3.24758 10.2642 3.9239 10.9955C4.21713 11.3125 4.33507 11.7551 4.23966 12.1763C4.01964 13.1477 4.28829 14.204 5.04206 14.9579C5.79578 15.7116 6.8519 15.9797 7.82364 15.7595C8.19232 15.6759 8.57712 15.7564 8.87996 15.9743L9.00447 16.076L9.14525 16.1981C9.86691 16.7872 10.8492 17.0313 11.8145 16.7727C12.8439 16.4967 13.6036 15.716 13.8987 14.7642C14.0266 14.3516 14.3504 14.0279 14.7629 13.8999C15.7149 13.6049 16.4962 12.8447 16.7722 11.815C17.048 10.7853 16.7521 9.73633 16.0756 9.00491C15.7823 8.68783 15.6635 8.24532 15.759 7.82408C15.9792 6.85236 15.7111 5.79626 14.9574 5.04251C14.2034 4.28853 13.1467 4.01976 12.175 4.2401C11.7538 4.33561 11.3113 4.21763 10.9942 3.92434Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var It, Lt;
function Rt() {
  return (Rt = e(() => {
    (t(),
      (It = n()),
      (Lt = (e) =>
        (0, It.jsx)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          ...e,
          children: (0, It.jsx)(`path`, {
            d: `M6.58115 2.87402C7.25408 2.91553 7.89428 3.18222 8.39755 3.63086C8.46995 3.69542 8.53954 3.76611 8.64072 3.86816C8.75256 3.98097 8.7906 4.01811 8.82724 4.05078C9.11901 4.31089 9.48984 4.46615 9.87998 4.49023C9.92894 4.49324 9.98274 4.49316 10.1417 4.49316H12.8595C13.4203 4.49316 13.8748 4.49247 14.2452 4.51953C14.6225 4.54711 14.959 4.60565 15.2794 4.74609C15.8873 5.01274 16.3902 5.47348 16.7091 6.05566C16.8772 6.36258 16.9649 6.69282 17.0255 7.06641C17.0548 7.24741 17.0796 7.4494 17.1026 7.6748H17.4737C18.7609 7.67494 19.6815 8.91966 19.3048 10.1504L17.6602 15.5166C17.36 16.4959 16.456 17.1649 15.4317 17.165H4.75107C4.14122 17.165 3.60039 16.9341 3.19248 16.5654C2.84894 16.3184 2.55886 16.0014 2.34482 15.6318C2.15425 15.3028 2.0579 14.9449 1.99423 14.5391C1.93181 14.141 1.89453 13.6483 1.84775 13.04L1.42978 7.60547C1.37718 6.92168 1.33366 6.37021 1.33603 5.92383C1.33845 5.47092 1.38644 5.06643 1.5499 4.68652C1.82244 4.05314 2.30451 3.53224 2.91513 3.21191C3.28137 3.01984 3.68154 2.94144 4.13291 2.9043C4.57761 2.86774 5.13015 2.86816 5.81552 2.86816H6.24228C6.38587 2.86816 6.48436 2.86807 6.58115 2.87402ZM5.92197 9.00488C5.66496 9.00492 5.43772 9.17322 5.3624 9.41895L3.79306 14.54C3.63471 15.0575 3.91533 15.5786 4.38095 15.7637C4.49011 15.794 4.62487 15.8187 4.8038 15.835H15.4317C15.8716 15.8348 16.2597 15.5475 16.3888 15.127L18.0333 9.76074C18.148 9.38497 17.8667 9.00502 17.4737 9.00488H5.92197ZM5.81552 4.13184C5.10901 4.13184 4.61732 4.13275 4.23642 4.16406C3.86206 4.19487 3.65387 4.25142 3.50205 4.33105C3.1482 4.51669 2.86908 4.81857 2.71103 5.18555C2.64327 5.34304 2.6017 5.555 2.5997 5.93066C2.59767 6.31297 2.63533 6.80393 2.68955 7.50879L3.06357 12.3789L4.09091 9.0293C4.33745 8.22474 5.08049 7.67485 5.92197 7.6748H15.8302C15.8135 7.52266 15.7979 7.38884 15.7784 7.26855C15.7293 6.96521 15.6717 6.79289 15.6007 6.66309C15.4158 6.32556 15.124 6.05791 14.7716 5.90332C14.6361 5.84401 14.4595 5.80267 14.1534 5.78027C13.8397 5.75735 13.4387 5.75684 12.8595 5.75684H10.1417C9.9978 5.75684 9.8988 5.75695 9.80185 5.75098C9.12896 5.70945 8.48967 5.44275 7.98642 4.99414C7.91391 4.92949 7.8446 4.85905 7.74326 4.75684C7.63153 4.64415 7.59329 4.60684 7.55673 4.57422C7.26503 4.3142 6.89402 4.1589 6.504 4.13477C6.45497 4.13175 6.40137 4.13184 6.24228 4.13184H5.81552Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var zt, Bt;
function Vt() {
  return (Vt = e(() => {
    (t(),
      (zt = n()),
      (Bt = (e) =>
        (0, zt.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, zt.jsx)(`path`, {
            d: `M10 2.125C14.3492 2.125 17.875 5.65076 17.875 10C17.875 14.3492 14.3492 17.875 10 17.875C5.65076 17.875 2.125 14.3492 2.125 10C2.125 5.65076 5.65076 2.125 10 2.125ZM7.88672 10.625C7.94334 12.3161 8.22547 13.8134 8.63965 14.9053C8.87263 15.5194 9.1351 15.9733 9.39453 16.2627C9.65437 16.5524 9.86039 16.625 10 16.625C10.1396 16.625 10.3456 16.5524 10.6055 16.2627C10.8649 15.9733 11.1274 15.5194 11.3604 14.9053C11.7745 13.8134 12.0567 12.3161 12.1133 10.625H7.88672ZM3.40527 10.625C3.65313 13.2734 5.45957 15.4667 7.89844 16.2822C7.7409 15.997 7.5977 15.6834 7.4707 15.3486C6.99415 14.0923 6.69362 12.439 6.63672 10.625H3.40527ZM13.3633 10.625C13.3064 12.439 13.0059 14.0923 12.5293 15.3486C12.4022 15.6836 12.2582 15.9969 12.1006 16.2822C14.5399 15.467 16.3468 13.2737 16.5947 10.625H13.3633ZM12.1006 3.7168C12.2584 4.00235 12.4021 4.31613 12.5293 4.65137C13.0059 5.90775 13.3064 7.56102 13.3633 9.375H16.5947C16.3468 6.72615 14.54 4.53199 12.1006 3.7168ZM10 3.375C9.86039 3.375 9.65437 3.44756 9.39453 3.7373C9.1351 4.02672 8.87263 4.48057 8.63965 5.09473C8.22547 6.18664 7.94334 7.68388 7.88672 9.375H12.1133C12.0567 7.68388 11.7745 6.18664 11.3604 5.09473C11.1274 4.48057 10.8649 4.02672 10.6055 3.7373C10.3456 3.44756 10.1396 3.375 10 3.375ZM7.89844 3.7168C5.45942 4.53222 3.65314 6.72647 3.40527 9.375H6.63672C6.69362 7.56102 6.99415 5.90775 7.4707 4.65137C7.59781 4.31629 7.74073 4.00224 7.89844 3.7168Z`,
          }),
        })));
  }))();
}
var V, Ht;
function Ut() {
  return (Ut = e(() => {
    (t(),
      (V = n()),
      (Ht = (e) =>
        (0, V.jsxs)(`svg`, {
          width: 21,
          height: 20,
          viewBox: `0 0 21 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, V.jsx)(`path`, {
              d: `M10.2441 10.7759C12.7597 10.8965 14.8838 12.8648 14.8838 15.0601C14.8838 15.4273 14.586 15.7251 14.2188 15.7251H5.78125C5.41399 15.7251 5.11623 15.4273 5.11621 15.0601C5.11621 12.7959 7.37906 10.77 10 10.77L10.2441 10.7759Z`,
            }),
            (0, V.jsx)(`path`, {
              d: `M0 14.436C0 11.5616 3.13043 10.5652 5.2998 11.4478C4.37179 12.4185 3.78619 13.6736 3.78613 15.0601L3.78809 15.1011H0.665039C0.298096 15.1011 0.000527744 14.8029 0 14.436Z`,
            }),
            (0, V.jsx)(`path`, {
              d: `M14.7988 11.5532C16.969 10.4969 20.3301 11.4561 20.3301 14.436C20.3295 14.8029 20.032 15.1011 19.665 15.1011H16.2119L16.2139 15.0601C16.2138 13.7223 15.6689 12.5079 14.7988 11.5532Z`,
            }),
            (0, V.jsx)(`path`, {
              d: `M3.4248 5.00146C4.85516 5.00146 6.01454 6.16098 6.01465 7.59131C6.01454 9.02164 4.85516 10.1812 3.4248 10.1812C1.99454 10.181 0.835068 9.02157 0.834961 7.59131C0.835066 6.16105 1.99454 5.00157 3.4248 5.00146Z`,
            }),
            (0, V.jsx)(`path`, {
              d: `M16.5703 5.00146C18.0006 5.00157 19.1601 6.16105 19.1602 7.59131C19.16 9.02157 18.0006 10.181 16.5703 10.1812C15.14 10.1812 13.9806 9.02164 13.9805 7.59131C13.9806 6.16098 15.14 5.00146 16.5703 5.00146Z`,
            }),
            (0, V.jsx)(`path`, {
              d: `M10 4.27002C11.6099 4.27002 12.915 5.57515 12.915 7.18506C12.915 8.79497 11.6099 10.1001 10 10.1001C8.39009 10.1001 7.08496 8.79497 7.08496 7.18506C7.08496 5.57515 8.39009 4.27002 10 4.27002Z`,
            }),
          ],
        })));
  }))();
}
var Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    (t(),
      (Wt = n()),
      (Gt = (e) =>
        (0, Wt.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Wt.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10.0002 5.16891C11.7481 5.16904 13.1653 6.58605 13.1653 8.33395C13.165 10.0816 11.748 11.4989 10.0002 11.499C8.25243 11.499 6.83547 10.0817 6.83521 8.33395C6.83521 6.58597 8.25226 5.16891 10.0002 5.16891ZM10.0002 6.49899C8.9868 6.49899 8.16528 7.32051 8.16528 8.33395C8.16555 9.34717 8.98696 10.1689 10.0002 10.1689C11.0134 10.1688 11.8349 9.34708 11.8352 8.33395C11.8352 7.32059 11.0136 6.49912 10.0002 6.49899Z`,
              fill: `currentColor`,
            }),
            (0, Wt.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M9.06763 1.41012C9.66316 1.14981 10.3403 1.14969 10.9358 1.41012L15.929 3.59469C16.7774 3.96598 17.3253 4.80429 17.3254 5.73043V10.4775C17.3254 12.7322 16.5319 14.4925 15.2581 15.8418C15.2206 15.8814 15.1811 15.9191 15.1428 15.958C15.1452 15.9631 15.1483 15.9685 15.1506 15.9736L15.1096 15.9922C13.8669 17.2428 12.2295 18.104 10.5081 18.7041L10.5022 18.706C10.1759 18.8165 9.82115 18.8116 9.49829 18.6914C7.78042 18.0964 6.14527 17.2409 4.90259 15.998L4.84888 15.9736C4.85198 15.9668 4.85551 15.9598 4.85864 15.9531C4.8223 15.9162 4.78491 15.8803 4.74927 15.8427C3.47102 14.4949 2.67411 12.7345 2.67407 10.4775V5.73141C2.67407 4.80491 3.22266 3.96592 4.07153 3.59469L9.06763 1.41012ZM10.0002 13.999C8.60121 13.999 7.3568 14.6621 6.56372 15.6923C7.51475 16.4297 8.67646 17.0005 9.94751 17.4394L9.96313 17.4453C9.99927 17.4586 10.0389 17.4586 10.0754 17.4463C11.3395 17.0052 12.4938 16.4334 13.4397 15.6972C12.6468 14.6645 11.4012 13.9991 10.0002 13.999ZM10.4026 2.62887C10.1468 2.51704 9.85567 2.517 9.59985 2.62887L4.60474 4.81344C4.24006 4.97291 4.00415 5.33339 4.00415 5.73141V10.4775C4.00418 12.3075 4.61246 13.7008 5.58618 14.7871C6.62417 13.497 8.21427 12.6689 10.0002 12.6689C11.7874 12.669 13.3776 13.4984 14.4153 14.79C15.3874 13.702 15.9953 12.3083 15.9954 10.4775V5.73043C15.9952 5.3327 15.7601 4.97294 15.3958 4.81344L10.4026 2.62887Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var qt, Jt;
function Yt() {
  return (Yt = e(() => {
    (t(),
      (qt = n()),
      (Jt = (e) =>
        (0, qt.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, qt.jsx)(`path`, {
            d: `M16.0012 7.33334C16.0012 6.62231 16.0013 6.12897 15.97 5.74545C15.9469 5.4635 15.9091 5.27399 15.8577 5.13022L15.802 5.00034C15.6481 4.69823 15.4137 4.4452 15.1262 4.26889L14.9993 4.19858C14.8413 4.11812 14.6297 4.0613 14.2542 4.03061C13.8707 3.99929 13.3771 3.99838 12.6663 3.99838H7.33325C6.62221 3.99838 6.12888 3.99928 5.74536 4.03061C5.46351 4.05364 5.27388 4.0905 5.13013 4.14194L5.00024 4.19858C4.69799 4.3526 4.44511 4.58672 4.2688 4.87436L4.19849 5.00034C4.11798 5.15834 4.06122 5.36975 4.03052 5.74545C3.99918 6.12897 3.99829 6.62231 3.99829 7.33334V11.7269L5.01782 10.7083L5.19458 10.5482C6.1104 9.80107 7.46195 9.85462 8.31567 10.7083L13.6038 15.9964C13.8548 15.9923 14.0675 15.9853 14.2542 15.9701C14.6295 15.9394 14.8413 15.8825 14.9993 15.8021L15.1262 15.7308C15.4136 15.5545 15.6481 15.3014 15.802 14.9994L15.8577 14.8695C15.9091 14.7257 15.9469 14.536 15.97 14.2542C16.0013 13.8708 16.0012 13.3772 16.0012 12.6664V7.33334ZM7.37525 11.6488C7.00846 11.282 6.42786 11.2594 6.03442 11.5804L5.95825 11.6488L4.0022 13.6048C4.00634 13.8555 4.0153 14.0678 4.03052 14.2542C4.0612 14.6298 4.11803 14.8414 4.19849 14.9994L4.2688 15.1263C4.44511 15.4137 4.69813 15.6482 5.00024 15.8021L5.13013 15.8578C5.2739 15.9092 5.46341 15.947 5.74536 15.9701C6.12888 16.0014 6.62222 16.0013 7.33325 16.0013H11.7268L7.37525 11.6488ZM13.0852 7.91635C13.085 7.3633 12.6363 6.91538 12.0833 6.91538C11.5302 6.91538 11.0815 7.3633 11.0813 7.91635C11.0813 8.46956 11.53 8.91831 12.0833 8.91831C12.6365 8.91831 13.0852 8.46956 13.0852 7.91635ZM14.4153 7.91635C14.4153 9.2041 13.371 10.2484 12.0833 10.2484C10.7955 10.2484 9.75122 9.2041 9.75122 7.91635C9.7514 6.62876 10.7956 5.5853 12.0833 5.5853C13.3709 5.5853 14.4151 6.62876 14.4153 7.91635ZM17.3313 12.6664C17.3313 13.3554 17.3319 13.9124 17.2952 14.3626C17.2624 14.7636 17.1974 15.1248 17.053 15.4613L16.9866 15.6039C16.7211 16.1248 16.3172 16.5605 15.8215 16.8646L15.6038 16.9867C15.227 17.1786 14.8206 17.2578 14.3625 17.2953C13.9123 17.332 13.3553 17.3314 12.6663 17.3314H7.33325C6.64416 17.3314 6.0872 17.332 5.63696 17.2953C5.23628 17.2625 4.87563 17.1973 4.53931 17.0531L4.39673 16.9867C3.87561 16.7211 3.43911 16.3174 3.13501 15.8216L3.01294 15.6039C2.82097 15.2271 2.74177 14.8206 2.70435 14.3626C2.66758 13.9124 2.66821 13.3553 2.66821 12.6664V7.33334C2.66821 6.64425 2.66756 6.0873 2.70435 5.63706C2.74176 5.17926 2.82113 4.77344 3.01294 4.39682L3.13501 4.17807C3.4391 3.68236 3.87569 3.27851 4.39673 3.01303L4.53931 2.94663C4.8756 2.80239 5.23632 2.73718 5.63696 2.70444C6.0872 2.66765 6.64416 2.66831 7.33325 2.66831H12.6663C13.3553 2.66831 13.9123 2.66767 14.3625 2.70444C14.8206 2.74186 15.227 2.82106 15.6038 3.01303L15.8215 3.1351C16.3174 3.4392 16.7211 3.8757 16.9866 4.39682L17.053 4.5394C17.1973 4.87572 17.2624 5.23637 17.2952 5.63706C17.332 6.0873 17.3313 6.64425 17.3313 7.33334V12.6664Z`,
          }),
        })));
  }))();
}
var H, Xt;
function Zt() {
  return (Zt = e(() => {
    (t(),
      (H = n()),
      (Xt = (e) =>
        (0, H.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, H.jsx)(`circle`, {
              cx: 8.9118,
              cy: 10.0221,
              r: 1.25,
              transform: `rotate(-8 8.9118 10.0221)`,
              fill: `currentColor`,
            }),
            (0, H.jsx)(`path`, {
              d: `M2.43164 15.0198L2.89345 14.5011C3.78107 13.504 4.22488 13.0055 4.76118 12.7863C5.23325 12.5934 5.75303 12.5495 6.25079 12.6604C6.81627 12.7864 7.33747 13.2034 8.37987 14.0373L11.6667 16.6667`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
            }),
            (0, H.jsx)(`path`, {
              d: `M1.8374 11.4701C1.66677 10.0804 1.58145 9.38553 1.78673 8.82153C1.9673 8.32542 2.30029 7.89921 2.73798 7.60398C3.23556 7.26836 3.93041 7.18304 5.32011 7.01241L8.13232 6.66711C9.52201 6.49648 10.2169 6.41116 10.7809 6.61644C11.277 6.79701 11.7032 7.13 11.9984 7.56769C12.334 8.06528 12.4193 8.76012 12.59 10.1498L12.9353 12.962C13.1059 14.3517 13.1912 15.0466 12.9859 15.6106C12.8054 16.1067 12.4724 16.5329 12.0347 16.8281C11.5371 17.1637 10.8423 17.2491 9.45257 17.4197L6.64036 17.765C5.25066 17.9356 4.55581 18.0209 3.99181 17.8157C3.49571 17.6351 3.0695 17.3021 2.77427 16.8644C2.43864 16.3668 2.35333 15.672 2.18269 14.2823L1.8374 11.4701Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
            }),
            (0, H.jsx)(`path`, {
              d: `M15.8334 13.4467C15.8809 13.4338 15.9272 13.4191 15.9726 13.4026C16.4688 13.222 16.895 12.889 17.1902 12.4513C17.5258 11.9537 17.6111 11.2589 17.7818 9.8692L17.8681 9.16614M7.69739 3.74992C7.76681 3.51566 7.85197 3.32374 7.96605 3.1546C8.26128 2.71691 8.68749 2.38392 9.1836 2.20335C9.59283 2.05441 10.071 2.05845 10.8334 2.13707`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
            }),
            (0, H.jsx)(`path`, {
              d: `M16.9155 0.87106C16.8915 0.659862 16.713 0.500218 16.5004 0.5C16.2879 0.499783 16.109 0.659062 16.0846 0.870211C15.9326 2.18851 15.1885 2.93258 13.8702 3.08464C13.6591 3.10899 13.4998 3.28788 13.5 3.50043C13.5002 3.71298 13.6599 3.89154 13.8711 3.91546C15.1707 4.06267 15.9663 4.79957 16.0835 6.11888C16.1027 6.33479 16.2837 6.50024 16.5005 6.5C16.7172 6.49976 16.8979 6.3339 16.9166 6.11794C17.0291 4.81729 17.8173 4.02915 19.1179 3.91656C19.3339 3.89787 19.4998 3.71723 19.5 3.50047C19.5002 3.28371 19.3348 3.1027 19.1189 3.08352C17.7996 2.96633 17.0627 2.17066 16.9155 0.87106Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var Qt, $t;
function en() {
  return (en = e(() => {
    (t(),
      (Qt = n()),
      ($t = (e) =>
        (0, Qt.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Qt.jsx)(`path`, {
              d: `M8.95794 8.50139C9.7853 8.50139 10.4567 9.17213 10.457 9.99944C10.457 10.8269 9.78545 11.4985 8.95794 11.4985C8.13064 11.4982 7.45989 10.8268 7.45989 9.99944C7.46013 9.17228 8.13079 8.50163 8.95794 8.50139Z`,
            }),
            (0, Qt.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M6.97356 3.95061C7.20937 2.2746 8.75937 1.10668 10.4355 1.34221L16.4101 2.18205C18.0862 2.4178 19.2541 3.9678 19.0185 5.64397L18.1786 11.6186C17.9429 13.2944 16.3936 14.4612 14.7177 14.226L13.7802 14.0942L13.8095 14.3002C14.0449 15.9762 12.878 17.5263 11.2021 17.7621L5.22747 18.601C3.55135 18.8366 2.00136 17.6696 1.76556 15.9936L0.925712 10.019C0.690149 8.34285 1.85809 6.79287 3.53411 6.55705L6.6679 6.11565L6.97356 3.95061ZM6.45696 13.478C5.86813 13.0342 5.02959 13.1518 4.58587 13.7406L3.07317 15.7475L3.08196 15.808C3.21543 16.7567 4.09325 17.4177 5.04192 17.2846L10.4911 16.518L6.45696 13.478ZM9.69427 7.03459L3.71966 7.87346C2.77088 8.0068 2.10994 8.88466 2.24309 9.83342L2.81145 13.8842L3.52434 12.9399C4.41016 11.7649 6.08147 11.53 7.25677 12.4155L11.9775 15.9731C12.3629 15.6006 12.5733 15.0574 12.4931 14.4858L11.6533 8.51115C11.5199 7.56242 10.643 6.90143 9.69427 7.03459ZM10.2509 2.65959C9.30204 2.52624 8.42434 3.1873 8.29095 4.13615L8.03899 5.92326L9.50872 5.71721C11.1849 5.48178 12.7351 6.65039 12.9706 8.32658L13.5878 12.724L14.9023 12.9096C15.851 13.0428 16.7278 12.3817 16.8613 11.433L17.7011 5.45842C17.8343 4.50974 17.1732 3.63192 16.2245 3.49846L10.2509 2.65959Z`,
            }),
          ],
        })));
  }))();
}
var U, tn;
function nn() {
  return (nn = e(() => {
    (t(),
      (U = n()),
      (tn = (e) =>
        (0, U.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, U.jsx)(`path`, {
              d: `M10.4166 9.75195C10.7839 9.75195 11.0817 10.0497 11.0817 10.417C11.0815 10.7841 10.7838 11.082 10.4166 11.082H7.91663C7.54945 11.082 7.25173 10.7841 7.25159 10.417C7.25159 10.0497 7.54936 9.75195 7.91663 9.75195H10.4166Z`,
              fill: `currentColor`,
            }),
            (0, U.jsx)(`path`, {
              d: `M12.0836 6.41895C12.4507 6.41912 12.7487 6.71682 12.7487 7.08398C12.7485 7.45102 12.4506 7.74885 12.0836 7.74902H7.91663C7.54945 7.74902 7.25173 7.45113 7.25159 7.08398C7.25159 6.71671 7.54936 6.41895 7.91663 6.41895H12.0836Z`,
              fill: `currentColor`,
            }),
            (0, U.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M13.4791 1.83496C15.3926 1.83509 16.9439 3.38631 16.944 5.2998V17.0029C16.9437 17.7079 16.1907 18.13 15.5992 17.8105L15.483 17.7373L12.9459 15.8506L10.5953 17.8652C10.274 18.1406 9.8095 18.1581 9.47034 17.917L9.40491 17.8652L7.05334 15.8506L4.52307 17.7363L4.40686 17.8105C3.81529 18.1307 3.06116 17.7074 3.06116 17.002V5.2998C3.06126 3.38629 4.61249 1.83507 6.526 1.83496H13.4791ZM6.526 3.16504C5.34703 3.16514 4.39134 4.12083 4.39124 5.2998V16.1758L6.526 14.5859C6.86894 14.3306 7.34292 14.3469 7.6676 14.625L9.99963 16.625L12.3326 14.625C12.6571 14.347 13.1303 14.331 13.4733 14.5859L15.6139 16.1777V5.2998C15.6138 4.12085 14.6581 3.16517 13.4791 3.16504H6.526Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var rn, an;
function on() {
  return (on = e(() => {
    (t(),
      (rn = n()),
      (an = (e) =>
        (0, rn.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, rn.jsx)(`path`, {
              d: `M10.0002 10.168C10.8273 10.1682 11.4989 10.839 11.4993 11.666C11.4993 12.2542 11.1587 12.7624 10.6653 13.0078V14.167C10.6651 14.534 10.3673 14.8319 10.0002 14.832C9.63308 14.832 9.33538 14.5341 9.33521 14.167V13.0078C8.84175 12.7625 8.5022 12.2544 8.5022 11.666C8.50257 10.8389 9.17312 10.1681 10.0002 10.168Z`,
              fill: `currentColor`,
            }),
            (0, rn.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10.0002 1.83496C12.6685 1.83514 14.8313 3.99865 14.8313 6.66699V6.8877C16.2542 7.15287 17.3313 8.40061 17.3313 9.90039V15.0996C17.3313 16.7923 15.9595 18.1649 14.2668 18.165H5.73364C4.04089 18.165 2.66821 16.7924 2.66821 15.0996V9.90039C2.66821 8.40085 3.74554 7.15313 5.16821 6.8877V6.66699C5.16821 3.99862 7.3319 1.83509 10.0002 1.83496ZM5.73364 8.16504C4.77543 8.16504 3.99829 8.94218 3.99829 9.90039V15.0996C3.99829 16.0578 4.77543 16.835 5.73364 16.835H14.2668C15.2249 16.8348 16.0012 16.0577 16.0012 15.0996V9.90039C16.0012 8.94226 15.2249 8.16518 14.2668 8.16504H5.73364ZM10.0002 3.16504C8.06644 3.16517 6.49829 4.73316 6.49829 6.66699V6.83496H13.5012V6.66699C13.5012 4.73318 11.934 3.16522 10.0002 3.16504Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var W, sn;
function cn() {
  return (cn = e(() => {
    (t(),
      (W = n()),
      (sn = (e) =>
        (0, W.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, W.jsx)(`path`, {
              d: `M10 1.875 15.5 4.25V9.375C15.5 13.25 13.1875 15.75 10 17.125C6.8125 15.75 4.5 13.25 4.5 9.375V4.25L10 1.875Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, W.jsx)(`path`, {
              d: `M7.75 9.125H12.25V12.625H7.75V9.125Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinejoin: `round`,
            }),
            (0, W.jsx)(`path`, {
              d: `M8.625 9.125V7.875C8.625 7.11561 9.24061 6.5 10 6.5C10.7594 6.5 11.375 7.11561 11.375 7.875V9.125`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        })));
  }))();
}
var ln, un;
function dn() {
  return (dn = e(() => {
    (t(),
      (ln = n()),
      (un = (e) =>
        (0, ln.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, ln.jsx)(`path`, {
            d: `M11.8875 7.17263C13.4489 5.6115 15.9804 5.6113 17.5418 7.17263C19.1031 8.73397 19.1029 11.2655 17.5418 12.8269C15.9803 14.3884 13.4489 14.3884 11.8875 12.8269L9.99978 10.9402L8.11306 12.8269C6.55161 14.3884 4.02021 14.3884 2.45876 12.8269C0.897643 11.2655 0.897426 8.73397 2.45876 7.17263C4.0201 5.61129 6.55159 5.61151 8.11306 7.17263L9.99978 9.05935L11.8875 7.17263ZM7.17263 8.11306C6.13056 7.07134 4.44113 7.07112 3.39919 8.11306C2.35725 9.155 2.35747 10.8444 3.39919 11.8865C4.44124 12.9285 6.13058 12.9285 7.17263 11.8865L9.05935 9.99978L7.17263 8.11306ZM16.6013 8.11306C15.5594 7.07113 13.87 7.07133 12.8279 8.11306L10.9402 9.99978L12.8279 11.8865C13.87 12.9285 15.5593 12.9285 16.6013 11.8865C17.6431 10.8444 17.6433 9.15501 16.6013 8.11306Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var fn, pn;
function mn() {
  return (mn = e(() => {
    (t(),
      (fn = n()),
      (pn = (e) =>
        (0, fn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, fn.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M14.8245 2.66623C16.5184 2.03342 18.3335 3.2798 18.3337 5.09298V14.0847C18.3334 15.8978 16.5183 17.1442 14.8245 16.5114L12.1496 15.5121C12.041 17.091 10.7233 18.3335 9.11816 18.3335C7.44213 18.3335 6.07786 16.9788 6.0778 15.3013V13.4987H4.26465C2.83293 13.4987 1.66716 12.3414 1.66699 10.9076V8.27007C1.6671 6.83615 2.8329 5.679 4.26465 5.67892H6.76139L14.8245 2.66623ZM7.74447 15.3013C7.74453 16.0525 8.35685 16.6668 9.11816 16.6669C9.87864 16.6669 10.4906 16.054 10.4919 15.3038V14.892L7.74447 13.8658V15.3013ZM16.667 5.09298C16.6668 4.45149 16.0209 3.99894 15.408 4.22791L7.74447 7.09005V12.0868L15.408 14.9498C16.0209 15.1787 16.6668 14.7261 16.667 14.0847V5.09298ZM4.26465 7.34559C3.74768 7.34567 3.33376 7.76232 3.33366 8.27007V10.9076C3.33383 11.4153 3.74773 11.832 4.26465 11.8321H6.0778V7.34559H4.26465Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    (t(),
      (hn = n()),
      (gn = (e) =>
        (0, hn.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, hn.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10.0002 5.83569C11.424 5.83569 12.5783 6.98996 12.5783 8.41382V8.8134C13.0328 9.11105 13.3335 9.62434 13.3335 10.2083V12.3176C13.3335 13.2381 12.5873 13.9843 11.6668 13.9843H8.3335C7.41305 13.9843 6.66687 13.2381 6.66683 12.3176V10.2083C6.66683 9.62434 6.96748 9.11105 7.42204 8.8134V8.41382C7.42204 6.98996 8.5763 5.83569 10.0002 5.83569ZM8.3335 12.3176H11.6668V10.2083H8.3335V12.3176ZM10.0002 7.50236C9.49678 7.50236 9.0887 7.91044 9.0887 8.41382V8.54159H10.9116V8.41382C10.9116 7.91044 10.5035 7.50236 10.0002 7.50236Z`,
              fill: `currentColor`,
            }),
            (0, hn.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M9 1.45907C9.63866 1.17985 10.365 1.1805 11.0036 1.45988L15.9963 3.64413C16.9062 4.04225 17.4944 4.94098 17.4945 5.93417V10.6811C17.4944 12.9795 16.6837 14.7806 15.381 16.1604C14.0969 17.5206 12.3682 18.4374 10.5633 19.0665L10.5568 19.0689C10.2 19.1898 9.81315 19.1855 9.45898 19.0584C9.45409 19.0567 9.44923 19.0552 9.44434 19.0535C9.44306 19.053 9.44154 19.0531 9.44027 19.0527C7.63791 18.4281 5.91153 17.5159 4.62744 16.162C3.32015 14.7836 2.50594 12.982 2.50586 10.6811V5.93417C2.50597 4.94096 3.09411 4.04216 4.00407 3.64413L9 1.45907ZM10.3354 2.98657C10.1226 2.89345 9.88021 2.89348 9.66732 2.98657L4.6722 5.17082C4.36891 5.30346 4.17264 5.60315 4.17253 5.93417V10.6811C4.17261 12.5465 4.81709 13.9403 5.83675 15.0154C6.87519 16.1102 8.33706 16.9085 10.0026 17.4836C10.0087 17.4857 10.0153 17.4871 10.0213 17.4893C11.6802 16.9103 13.1356 16.111 14.1693 15.0162C15.1856 13.9396 15.8277 12.5456 15.8278 10.6811V5.93417C15.8278 5.60312 15.6314 5.30352 15.3281 5.17082L10.3354 2.98657Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var vn, yn;
function bn() {
  return (bn = e(() => {
    (t(),
      (vn = n()),
      (yn = (e) =>
        (0, vn.jsx)(`svg`, {
          width: 24,
          height: 24,
          viewBox: `0 0 24 24`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, vn.jsx)(`path`, {
            d: `M13.4195 3.01782C13.3378 2.29622 12.7277 1.75077 12.0015 1.75003C11.2753 1.74929 10.664 2.29349 10.5808 3.01492C10.0613 7.51911 7.51908 10.0614 3.01489 10.5809C2.29346 10.6641 1.74926 11.2753 1.75 12.0015C1.75074 12.7277 2.29619 13.3378 3.01779 13.4195C7.45809 13.9225 10.1766 16.4402 10.577 20.9479C10.6426 21.6856 11.261 22.2509 12.0016 22.25C12.7422 22.2492 13.3594 21.6825 13.4233 20.9447C13.8079 16.5008 16.5007 13.808 20.9446 13.4233C21.6825 13.3594 22.2492 12.7422 22.25 12.0016C22.2508 11.261 21.6855 10.6426 20.9478 10.5771C16.4402 10.1767 13.9224 7.45813 13.4195 3.01782Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var G, xn;
function Sn() {
  return (Sn = e(() => {
    (t(),
      (G = n()),
      (xn = (e) =>
        (0, G.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, G.jsx)(`path`, {
              d: `M15.8206 1.36075C15.7973 1.15542 15.6237 1.00021 15.4171 1C15.2104 0.999789 15.0365 1.15464 15.0128 1.35993C14.865 2.64161 14.1416 3.36501 12.8599 3.51284C12.6546 3.53652 12.4998 3.71044 12.5 3.91708C12.5002 4.12373 12.6554 4.29733 12.8608 4.32059C14.1243 4.4637 14.8978 5.18014 15.0118 6.4628C15.0304 6.67271 15.2064 6.83357 15.4171 6.83333C15.6279 6.8331 15.8035 6.67184 15.8217 6.46189C15.9311 5.19736 16.6974 4.43112 17.9619 4.32166C18.1718 4.30348 18.3331 4.12787 18.3333 3.91712C18.3336 3.70638 18.1727 3.5304 17.9628 3.51176C16.6801 3.39782 15.9637 2.62425 15.8206 1.36075Z`,
              fill: `currentColor`,
            }),
            (0, G.jsx)(`path`, {
              d: `M13.8462 13.8092C13.8263 13.6332 13.6775 13.5002 13.5004 13.5C13.3232 13.4998 13.1742 13.6326 13.1539 13.8085C13.0272 14.9071 12.4071 15.5272 11.3085 15.6539C11.1326 15.6742 10.9998 15.8232 11 16.0004C11.0002 16.1775 11.1332 16.3263 11.3092 16.3462C12.3922 16.4689 13.0553 17.083 13.1529 18.1824C13.1689 18.3623 13.3198 18.5002 13.5004 18.5C13.681 18.4998 13.8316 18.3616 13.8471 18.1816C13.941 17.0977 14.5977 16.441 15.6816 16.3471C15.8616 16.3316 15.9998 16.181 16 16.0004C16.0002 15.8198 15.8623 15.6689 15.6824 15.6529C14.583 15.5553 13.9689 14.8922 13.8462 13.8092Z`,
              fill: `currentColor`,
            }),
            (0, G.jsx)(`path`, {
              d: `M7.50013 4C7.52445 7.24324 10.2568 9.98287 13.5 9.99994C10.2568 9.99994 7.52445 12.7568 7.50013 16C7.4758 12.7568 4.74324 9.99994 1.5 9.99994C4.74324 9.99994 7.4758 7.24324 7.50013 4Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinejoin: `round`,
            }),
          ],
        })));
  }))();
}
var K, Cn;
function wn() {
  return (wn = e(() => {
    (t(),
      (K = n()),
      (Cn = (e) =>
        (0, K.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, K.jsx)(`path`, {
              d: `M17.9189 9.33496C18.2861 9.33514 18.584 9.63284 18.584 10V11.2959C18.584 11.6631 18.2861 11.9608 17.9189 11.9609C17.5517 11.9609 17.2539 11.6632 17.2539 11.2959V10.665H15.25V16.002H15.835L15.9697 16.0156C16.2725 16.0778 16.5 16.3458 16.5 16.667C16.4998 16.9881 16.2725 17.2562 15.9697 17.3184L15.835 17.332H13.335C12.9679 17.3319 12.6701 17.034 12.6699 16.667C12.6699 16.2998 12.9678 16.0021 13.335 16.002H13.9199V10.665H11.917V11.2959C11.917 11.6632 11.6192 11.9609 11.252 11.9609C10.8847 11.9609 10.5869 11.6632 10.5869 11.2959V10C10.5869 9.63273 10.8847 9.33496 11.252 9.33496H17.9189Z`,
              fill: `currentColor`,
            }),
            (0, K.jsx)(`path`, {
              d: `M5.41895 2.66797C5.78596 2.66814 6.08381 2.96599 6.08398 3.33301V13.333C6.08398 13.7002 5.78606 13.9979 5.41895 13.998C5.05168 13.998 4.75391 13.7003 4.75391 13.333V3.33301C4.75408 2.96589 5.05178 2.66797 5.41895 2.66797Z`,
              fill: `currentColor`,
            }),
            (0, K.jsx)(`path`, {
              d: `M8.33496 5.16797C8.70212 5.16797 8.99983 5.46589 9 5.83301V10.833C9 11.2003 8.70223 11.498 8.33496 11.498C7.96784 11.4979 7.66992 11.2002 7.66992 10.833V5.83301C7.67009 5.46599 7.96795 5.16814 8.33496 5.16797Z`,
              fill: `currentColor`,
            }),
            (0, K.jsx)(`path`, {
              d: `M2.50195 6.83496C2.86912 6.83496 3.16682 7.13288 3.16699 7.5V9.16602C3.16699 9.53329 2.86922 9.83105 2.50195 9.83105C2.13468 9.83105 1.83691 9.53329 1.83691 9.16602V7.5C1.83709 7.13288 2.13479 6.83496 2.50195 6.83496Z`,
              fill: `currentColor`,
            }),
            (0, K.jsx)(`path`, {
              d: `M11.252 3.50098C11.619 3.50098 11.9166 3.79904 11.917 4.16602V7.08301C11.917 7.45028 11.6192 7.74805 11.252 7.74805C10.8847 7.74805 10.5869 7.45028 10.5869 7.08301V4.16602C10.5873 3.79904 10.8849 3.50098 11.252 3.50098Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var q, Tn;
function En() {
  return (En = e(() => {
    (t(),
      (q = n()),
      (Tn = (e) =>
        (0, q.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, q.jsx)(`path`, {
              d: `M12.9167 17.0833L10.8334 13.75`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, q.jsx)(`path`, {
              d: `M7.08337 17.0833L9.16671 13.75`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, q.jsx)(`path`, {
              d: `M3.84618 7.94752C3.04382 8.28108 2.63236 9.17511 2.90087 10.0015L3.21813 10.9779C3.49457 11.8287 4.39335 12.3095 5.25449 12.0673L7.86002 11.3345M12.0747 4.5267L10.0176 5.3819M11.9085 10.1958L13.7486 9.67825M15.5954 9.95196L16.3879 9.69444C17.0445 9.48111 17.4038 8.77592 17.1905 8.11935L15.6454 3.36407C15.4321 2.7075 14.7269 2.34819 14.0703 2.56152L13.2778 2.81903C12.4023 3.10347 11.9233 4.04373 12.2077 4.91915L13.4953 8.88189C13.7797 9.75731 14.72 10.2364 15.5954 9.95196Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, q.jsx)(`path`, {
              d: `M9.99996 13.7499C11.1506 13.7499 12.0833 12.8172 12.0833 11.6666C12.0833 10.516 11.1506 9.58325 9.99996 9.58325C8.84937 9.58325 7.91663 10.516 7.91663 11.6666C7.91663 12.8172 8.84937 13.7499 9.99996 13.7499Z`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, q.jsx)(`path`, {
              d: `M6.32059 1.86075C6.29733 1.65542 6.12373 1.50021 5.91708 1.5C5.71044 1.49979 5.53652 1.65464 5.51284 1.85993C5.36501 3.14161 4.64161 3.86501 3.35993 4.01284C3.15464 4.03652 2.99979 4.21044 3 4.41708C3.00021 4.62373 3.15542 4.79733 3.36075 4.82059C4.62425 4.9637 5.39782 5.68014 5.51176 6.9628C5.5304 7.17271 5.70638 7.33357 5.91712 7.33333C6.12787 7.3331 6.30348 7.17184 6.32166 6.96189C6.43112 5.69736 7.19736 4.93112 8.46189 4.82166C8.67184 4.80348 8.8331 4.62787 8.83333 4.41712C8.83357 4.20638 8.67271 4.0304 8.4628 4.01176C7.18014 3.89782 6.4637 3.12425 6.32059 1.86075Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var J, Dn;
function On() {
  return (On = e(() => {
    (t(),
      (J = n()),
      (Dn = (e) =>
        (0, J.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, J.jsx)(`path`, {
              d: `M6.25 17.5L8.75 12.5L11.25 17.5`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, J.jsx)(`path`, {
              d: `M5.11027 9.10043L2.44577 10.2867C1.81509 10.5675 1.53146 11.3064 1.81225 11.9371L2.1512 12.6984C2.43199 13.3291 3.17088 13.6127 3.80155 13.3319L6.46606 12.1456`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, J.jsx)(`path`, {
              d: `M9.71717 6.13571L6.29137 7.66097C5.45048 8.03536 5.0723 9.02055 5.44669 9.86144L6.12459 11.384C6.49898 12.2249 7.48416 12.6031 8.32506 12.2287L11.15 10.971`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, J.jsx)(`path`, {
              d: `M13.4223 10.8719V10.8719C12.4763 11.2931 11.3679 10.8676 10.9467 9.9216L9.84517 7.44741C9.37718 6.39629 9.8499 5.16481 10.901 4.69682L15.8494 2.49366L16.8563 4.75528`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, J.jsx)(`path`, {
              d: `M8.75 14.25C9.7165 14.25 10.5 13.4665 10.5 12.5C10.5 11.5335 9.7165 10.75 8.75 10.75C7.7835 10.75 7 11.5335 7 12.5C7 13.4665 7.7835 14.25 8.75 14.25Z`,
              fill: `#F5F5F5`,
              stroke: `currentColor`,
              strokeWidth: 1.33,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, J.jsx)(`path`, {
              d: `M4.25312 2.39704C4.23464 2.23386 4.09668 2.11052 3.93246 2.11035C3.76824 2.11018 3.63002 2.23325 3.61121 2.39639C3.49373 3.41494 2.91884 3.98982 1.90029 4.1073C1.73715 4.12612 1.61409 4.26433 1.61426 4.42855C1.61443 4.59277 1.73777 4.73074 1.90095 4.74922C2.90505 4.86295 3.5198 5.4323 3.61035 6.45163C3.62517 6.61845 3.76502 6.74628 3.93249 6.74609C4.09997 6.7459 4.23953 6.61776 4.25397 6.4509C4.34096 5.44599 4.9499 4.83706 5.95481 4.75007C6.12166 4.73562 6.24981 4.59606 6.25 4.42859C6.25019 4.26111 6.12235 4.12126 5.95553 4.10644C4.93621 4.01589 4.36686 3.40114 4.25312 2.39704Z`,
              fill: `currentColor`,
            }),
            (0, J.jsx)(`path`, {
              d: `M17.3473 6.94607C17.3267 6.7643 17.173 6.6269 16.9901 6.62671C16.8072 6.62652 16.6532 6.76361 16.6323 6.94534C16.5014 8.07997 15.861 8.72038 14.7263 8.85125C14.5446 8.87221 14.4075 9.02617 14.4077 9.20911C14.4079 9.39204 14.5453 9.54573 14.7271 9.56632C15.8456 9.69301 16.5304 10.3273 16.6313 11.4627C16.6478 11.6486 16.8036 11.791 16.9902 11.7908C17.1767 11.7906 17.3322 11.6478 17.3483 11.4619C17.4452 10.3425 18.1235 9.66417 19.2429 9.56726C19.4288 9.55118 19.5716 9.39571 19.5718 9.20915C19.572 9.02258 19.4296 8.86679 19.2438 8.85029C18.1083 8.74942 17.474 8.06461 17.3473 6.94607Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var Y, kn;
function An() {
  return (An = e(() => {
    (t(),
      (Y = n()),
      (kn = (e) =>
        (0, Y.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Y.jsx)(`path`, {
              d: `M8.44824 8.218C8.52492 7.98941 8.84816 7.98938 8.9248 8.218L9.28809 9.30784C9.46326 9.83337 9.87587 10.2459 10.4014 10.4211L11.4912 10.7844C11.7205 10.8608 11.7205 11.1855 11.4912 11.2619L10.4014 11.6252C9.87585 11.8005 9.46327 12.213 9.28809 12.7385L8.9248 13.8283C8.84823 14.0572 8.52485 14.0571 8.44824 13.8283L8.08496 12.7385C7.90979 12.213 7.49715 11.8005 6.97168 11.6252L5.88184 11.2619C5.65258 11.1855 5.65258 10.8608 5.88184 10.7844L6.97168 10.4211C7.49712 10.2458 7.9098 9.83334 8.08496 9.30784L8.44824 8.218Z`,
            }),
            (0, Y.jsx)(`path`, {
              d: `M12.0723 6.10765C12.12 5.96436 12.3224 5.96436 12.3701 6.10765L12.5977 6.78831C12.7071 7.11676 12.9645 7.37506 13.293 7.4846L13.9746 7.71116C14.1177 7.75902 14.1177 7.96218 13.9746 8.00999L13.293 8.23655C12.9646 8.3461 12.7071 8.60442 12.5977 8.93284L12.3701 9.6135C12.3223 9.75664 12.12 9.7567 12.0723 9.6135L11.8457 8.93284C11.7362 8.60433 11.4779 8.34605 11.1494 8.23655L10.4688 8.00999C10.3255 7.96223 10.3255 7.75892 10.4688 7.71116L11.1494 7.4846C11.4779 7.37509 11.7362 7.11682 11.8457 6.78831L12.0723 6.10765Z`,
            }),
            (0, Y.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M9.00098 1.81761C9.6757 1.48574 10.4759 1.50965 11.1328 1.88889L16.459 4.96409L16.5869 5.04319C17.2117 5.46158 17.5908 6.16653 17.5908 6.92503V13.0754C17.5907 13.8339 17.2118 14.5389 16.5869 14.9573L16.459 15.0364L11.1328 18.1116C10.476 18.4908 9.67566 18.5146 9.00098 18.1828L8.86816 18.1116L3.54102 15.0364C2.8407 14.6318 2.40926 13.8842 2.40918 13.0754V6.92503C2.40918 6.11617 2.84064 5.36866 3.54102 4.96409L8.86816 1.88889L9.00098 1.81761ZM10.4678 3.04026C10.2149 2.89427 9.91027 2.8762 9.64453 2.98557L9.5332 3.04026L4.20605 6.11546C3.91705 6.28242 3.73926 6.59125 3.73926 6.92503V13.0754C3.73934 13.4091 3.91711 13.7181 4.20605 13.885L9.5332 16.9602L9.64453 17.0149C9.91024 17.1242 10.215 17.1061 10.4678 16.9602L15.7939 13.885L15.8975 13.8157C16.125 13.6402 16.2607 13.3673 16.2607 13.0754V6.92503C16.2607 6.63315 16.1249 6.36025 15.8975 6.18479L15.7939 6.11546L10.4678 3.04026Z`,
            }),
          ],
        })));
  }))();
}
var X, jn;
function Mn() {
  return (Mn = e(() => {
    (t(),
      (X = n()),
      (jn = (e) =>
        (0, X.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, X.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M14.584 10.585C15.8715 10.5853 16.915 11.6294 16.915 12.917V13.6221C17.6446 13.8925 18.165 14.5934 18.165 15.417V17.083C18.165 18.1405 17.3075 18.9979 16.25 18.998H12.917C11.8594 18.998 11.002 18.1406 11.002 17.083V15.417C11.002 14.5934 11.5225 13.8925 12.252 13.6221V12.917C12.252 11.6292 13.2962 10.585 14.584 10.585ZM12.917 14.832C12.5939 14.832 12.332 15.0939 12.332 15.417V17.083C12.332 17.4061 12.5939 17.668 12.917 17.668H16.25C16.573 17.6678 16.835 17.406 16.835 17.083V15.417C16.835 15.094 16.573 14.8322 16.25 14.832H12.917ZM14.584 11.915C14.0308 11.915 13.582 12.3638 13.582 12.917V13.502H15.585V12.917C15.585 12.364 15.1369 11.9153 14.584 11.915Z`,
            }),
            (0, X.jsx)(`path`, {
              d: `M9.45117 11.3555C9.81738 11.3285 10.136 11.6035 10.1631 11.9697C10.19 12.3359 9.91499 12.6546 9.54883 12.6816C6.63647 12.8969 4.41528 15.1575 4.41504 17.833C4.41495 18.2002 4.11721 18.498 3.75 18.498C3.38279 18.498 3.08505 18.2002 3.08496 17.833C3.0852 14.3799 5.92798 11.6158 9.45117 11.3555Z`,
            }),
            (0, X.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10 1.83496C12.208 1.83509 13.9988 3.62502 13.999 5.83301C13.999 8.04114 12.2081 9.8319 10 9.83203C7.79193 9.83186 6.00196 8.04112 6.00195 5.83301C6.00213 3.62505 7.79204 1.83514 10 1.83496ZM10 3.16504C8.52658 3.16521 7.33221 4.35959 7.33203 5.83301C7.33203 7.30658 8.52647 8.50178 10 8.50195C11.4736 8.50182 12.6689 7.3066 12.6689 5.83301C12.6688 4.35956 11.4735 3.16517 10 3.16504Z`,
            }),
          ],
        })));
  }))();
}
var Nn, Pn;
function Fn() {
  return (Fn = e(() => {
    (t(),
      (Nn = n()),
      (Pn = (e) =>
        (0, Nn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Nn.jsx)(`path`, {
            d: `M6.66699 13.3745C7.83594 13.3745 9.04758 13.6847 9.99023 14.355C10.9564 15.042 11.6249 16.1044 11.625 17.4995C11.625 17.9366 11.2711 18.2913 10.834 18.2915C10.3968 18.2915 10.042 17.9367 10.042 17.4995C10.0419 16.673 9.66933 16.069 9.07324 15.645C8.45341 15.2043 7.5814 14.9585 6.66699 14.9585C5.75258 14.9585 4.88058 15.2042 4.26074 15.645C3.66465 16.069 3.29209 16.673 3.29199 17.4995C3.29199 17.9367 2.93723 18.2915 2.5 18.2915C2.06292 18.2913 1.70898 17.9366 1.70898 17.4995C1.70909 16.1044 2.37763 15.042 3.34375 14.355C4.2864 13.6847 5.49805 13.3745 6.66699 13.3745ZM15 1.7085C15.4371 1.7085 15.7918 2.06244 15.792 2.49951V12.4995C15.792 12.9367 15.4372 13.2915 15 13.2915C14.5629 13.2913 14.209 12.9366 14.209 12.4995V2.49951C14.2092 2.06254 14.563 1.70867 15 1.7085ZM6.66699 6.7085C8.25481 6.7085 9.54199 7.99568 9.54199 9.5835C9.54182 11.1712 8.2547 12.4585 6.66699 12.4585C5.07928 12.4585 3.79217 11.1712 3.79199 9.5835C3.79199 7.99568 5.07917 6.7085 6.66699 6.7085ZM12.084 4.2085C12.521 4.20867 12.8748 4.56254 12.875 4.99951V10.2085C12.8748 10.6455 12.521 10.9993 12.084 10.9995C11.6469 10.9995 11.2922 10.6456 11.292 10.2085V4.99951C11.2922 4.56244 11.6469 4.2085 12.084 4.2085ZM6.66699 8.2915C5.95362 8.2915 5.375 8.87013 5.375 9.5835C5.37518 10.2967 5.95373 10.8745 6.66699 10.8745C7.38025 10.8745 7.95881 10.2967 7.95898 9.5835C7.95898 8.87013 7.38036 8.2915 6.66699 8.2915ZM17.917 5.87451C18.3542 5.87451 18.709 6.22928 18.709 6.6665V8.3335C18.7088 8.77057 18.3541 9.12451 17.917 9.12451C17.4799 9.12451 17.1252 8.77057 17.125 8.3335V6.6665C17.125 6.22928 17.4798 5.87451 17.917 5.87451ZM9.16699 2.5415C9.60422 2.5415 9.95898 2.89627 9.95898 3.3335V4.5835C9.95881 5.02057 9.60411 5.37451 9.16699 5.37451C8.72988 5.37451 8.37518 5.02057 8.375 4.5835V3.3335C8.375 2.89627 8.72977 2.5415 9.16699 2.5415Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var Z, In;
function Ln() {
  return (Ln = e(() => {
    (t(),
      (Z = n()),
      (In = (e) =>
        (0, Z.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Z.jsx)(`path`, {
              d: `M6.6665 2.66846C7.03377 2.66846 7.33154 2.96623 7.33154 3.3335V16.6665C7.33154 17.0338 7.03377 17.3315 6.6665 17.3315C6.29935 17.3314 6.00146 17.0337 6.00146 16.6665V3.3335C6.00146 2.96631 6.29935 2.66859 6.6665 2.66846Z`,
              fill: `currentColor`,
            }),
            (0, Z.jsx)(`path`, {
              d: `M13.3335 4.33545C13.7008 4.33545 13.9985 4.63322 13.9985 5.00049V15.0005C13.9983 15.3675 13.7006 15.6655 13.3335 15.6655C12.9664 15.6655 12.6687 15.3675 12.6685 15.0005V5.00049C12.6685 4.63322 12.9662 4.33545 13.3335 4.33545Z`,
              fill: `currentColor`,
            }),
            (0, Z.jsx)(`path`, {
              d: `M10.0005 6.00146C10.3676 6.00166 10.6655 6.29936 10.6655 6.6665V13.3335C10.6654 13.7005 10.3675 13.9983 10.0005 13.9985C9.63333 13.9985 9.33563 13.7006 9.33545 13.3335V6.6665C9.33545 6.29923 9.63322 6.00146 10.0005 6.00146Z`,
              fill: `currentColor`,
            }),
            (0, Z.jsx)(`path`, {
              d: `M3.3335 7.6792C3.70077 7.6792 3.99854 7.97697 3.99854 8.34424V11.6567C3.99815 12.0237 3.70053 12.3218 3.3335 12.3218C2.96646 12.3218 2.66884 12.0237 2.66846 11.6567V8.34424C2.66846 7.97697 2.96623 7.6792 3.3335 7.6792Z`,
              fill: `currentColor`,
            }),
            (0, Z.jsx)(`path`, {
              d: `M16.6665 7.6792C17.0338 7.6792 17.3315 7.97697 17.3315 8.34424V11.6567C17.3312 12.0237 17.0335 12.3218 16.6665 12.3218C16.2996 12.3216 16.0018 12.0236 16.0015 11.6567V8.34424C16.0015 7.97705 16.2993 7.67933 16.6665 7.6792Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var Q, Rn;
function zn() {
  return (zn = e(() => {
    (t(),
      (Q = n()),
      (Rn = (e) =>
        (0, Q.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Q.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10.8828 9.61914L11.043 9.66309L17.5928 11.9746C18.5062 12.297 18.5682 13.565 17.6904 13.9746L15.1562 15.1562L13.9746 17.6904C13.5907 18.5132 12.4525 18.5107 12.0459 17.7549L11.9746 17.5928L9.66309 11.043C9.37948 10.2394 10.087 9.46369 10.8828 9.61914ZM13.0264 16.5771L13.9902 14.5127L14.0342 14.4287C14.1447 14.2377 14.3114 14.0842 14.5127 13.9902L16.5771 13.0264L11.0889 11.0889L13.0264 16.5771Z`,
            }),
            (0, Q.jsx)(`path`, {
              d: `M3.33301 12.668C3.70017 12.668 3.99787 12.9659 3.99805 13.333V14.166C3.99805 15.1794 4.81968 16.0008 5.83301 16.001H6.66602L6.80078 16.0146C7.10342 16.0768 7.33074 16.3451 7.33105 16.666C7.33105 16.9872 7.10357 17.2552 6.80078 17.3174L6.66602 17.3311H5.83301C4.08514 17.3309 2.66797 15.9139 2.66797 14.166V13.333C2.66815 12.966 2.96596 12.6681 3.33301 12.668Z`,
            }),
            (0, Q.jsx)(`path`, {
              d: `M6.80078 2.68164C7.10349 2.74379 7.3309 3.01195 7.33105 3.33301C7.33105 3.65422 7.1036 3.9222 6.80078 3.98438L6.66602 3.99805H5.83301C4.81979 3.99818 3.99823 4.8198 3.99805 5.83301V6.66602C3.99805 7.03329 3.70028 7.33105 3.33301 7.33105C2.96585 7.33092 2.66797 7.0332 2.66797 6.66602V5.83301C2.66815 4.08526 4.08525 2.6681 5.83301 2.66797H6.66602L6.80078 2.68164Z`,
            }),
            (0, Q.jsx)(`path`, {
              d: `M14.166 2.66797C15.9139 2.66797 17.3309 4.08518 17.3311 5.83301V6.66602C17.3311 7.03329 17.0333 7.33105 16.666 7.33105C16.299 7.33075 16.001 7.03309 16.001 6.66602V5.83301C16.0008 4.81972 15.1793 3.99805 14.166 3.99805H13.333C12.9659 3.99791 12.668 3.7002 12.668 3.33301C12.6681 2.96597 12.966 2.6681 13.333 2.66797H14.166Z`,
            }),
          ],
        })));
  }))();
}
var Bn, Vn, Hn;
function Un() {
  return (Un = e(() => {
    (me(),
      _e(),
      be(),
      Ce(),
      Te(),
      De(),
      ke(),
      Me(),
      Fe(),
      Re(),
      Be(),
      He(),
      We(),
      qe(),
      Ye(),
      Ze(),
      et(),
      rt(),
      ot(),
      lt(),
      ft(),
      mt(),
      _t(),
      yt(),
      xt(),
      Ct(),
      kt(),
      Mt(),
      Ft(),
      Rt(),
      Vt(),
      Ut(),
      Kt(),
      Yt(),
      Zt(),
      en(),
      nn(),
      on(),
      cn(),
      dn(),
      mn(),
      _n(),
      bn(),
      Sn(),
      wn(),
      En(),
      On(),
      An(),
      Mn(),
      Fn(),
      Ln(),
      zn(),
      (Bn = {
        sparkle: Pe,
        image: Jt,
        allProductsCheck: Ke,
        sparklePro: xn,
        chatsPro: pt,
        imagesPro: Xt,
        allProductsPlus: Je,
        codexSmile: vt,
        flaskPro: Ee,
        trending: Le,
        connectors: Je,
        upgradePlan: kn,
        loopShort: un,
        lockKeyHole: an,
        identity: Gt,
        folderOpenThin: Lt,
        addSources: ge,
        speechToTextThin: Cn,
        agentThin: Ue,
        dots: Et,
        fileDocumentThin: jt,
        lockShield: sn,
        userLock: jn,
        arrowsClockwiseRotateBadgeSparkle: Xe,
        brain: at,
        brainPlus: $e,
        brainPro: nt,
        branch: ct,
        briefcase: ye,
        chat: dt,
        chats: Se,
        checkmark: gt,
        codex: we,
        currencyDollar: bt,
        desktopBadge: St,
        fileDocument: jt,
        finance: Pt,
        globe: Bt,
        group: Oe,
        images: $t,
        invoice: tn,
        megaphoneSkinny: pn,
        shieldLockThin: gn,
        sparklePlus: je,
        telescopePlus: Tn,
        telescopePro: Dn,
        userVoice: Pn,
        voice: ze,
        workWithApps: Rn,
      }),
      (Vn = { ...Bn, voice: In }),
      (Hn = { ...Vn, telescopePro: Ve, sparklePlus: Xe, upgradePlan: pe }));
  }))();
}
function Wn({
  amount: e,
  taxPercent: t,
  inclusive: n,
  roundToPrecision: r = 2,
}) {
  let i = (t * e) / ((n ? t : 0) + 100),
    a = 10 ** r;
  return Math.round(i * a) / a;
}
function Gn({ name: e, rate: t, localizeKoreanTaxLabels: n, intl: r }) {
  if (n && [`ko`, `ko-kr`].includes(r.locale.toLowerCase())) {
    let n = {
      rate:
        t == null ? void 0 : r.formatNumber(t, { maximumFractionDigits: 1 }),
    };
    switch (e.trim().toLowerCase()) {
      case `vat`:
        return r.formatMessage(t == null ? $.krVatName : $.krVatLabel, n);
      case `sales tax`:
        return r.formatMessage(
          t == null ? $.krSalesTaxName : $.krSalesTaxLabel,
          n,
        );
    }
  }
  return t == null ? e : `${e} (${t.toFixed(1).replace(/\.?0+$/, ``)}%)`;
}
var $;
function Kn() {
  return (Kn = e(() => {
    $ = i({
      krVatName: {
        id: `chatgpt.checkout.kr_localization.tax.vat.name`,
        defaultMessage: `VAT`,
        description: `VAT tax name in the tax-inclusive price caption for an individual subscription checkout in the combined Korean tax-localization and minimized-address treatment. This short plain-text name has no percentage. Keep VAT distinct from sales tax. Korean reference for review: 부가세.`,
      },
      krSalesTaxName: {
        id: `chatgpt.checkout.kr_localization.tax.sales.name`,
        defaultMessage: `Sales tax`,
        description: `Sales tax name in the tax-inclusive price caption for an individual subscription checkout in the combined Korean tax-localization and minimized-address treatment. This short plain-text name has no percentage. Keep sales tax distinct from VAT. Korean reference for review: 판매세.`,
      },
      krVatLabel: {
        id: `chatgpt.checkout.kr_localization.tax.vat.label`,
        defaultMessage: `VAT ({rate}%)`,
        description: `VAT invoice row label shown to an individual subscription buyer in the combined Korean tax-localization and minimized-address treatment. {rate} is the locale-formatted actual VAT percentage, without the percent sign. Keep VAT distinct from sales tax. Short plain-text label. Korean reference for review: 부가세({rate}%).`,
      },
      krSalesTaxLabel: {
        id: `chatgpt.checkout.kr_localization.tax.sales.label`,
        defaultMessage: `Sales tax ({rate}%)`,
        description: `Sales tax invoice row label shown to an individual subscription buyer in the combined Korean tax-localization and minimized-address treatment. {rate} is the locale-formatted actual sales tax percentage, without the percent sign. Do not translate VAT as sales tax. Short plain-text label. Korean reference for review: 판매세({rate}%).`,
      },
    });
  }))();
}
export {
  re as $,
  je as A,
  ye as B,
  He as C,
  Re as D,
  Le as E,
  De as F,
  le as G,
  ge as H,
  we as I,
  ae as J,
  se as K,
  Te as L,
  Oe as M,
  ke as N,
  Pe as O,
  Ee as P,
  ne as Q,
  Se as R,
  Ve as S,
  Be as T,
  _e as U,
  be as V,
  ce as W,
  oe as X,
  te as Y,
  ee as Z,
  Ut as _,
  f as _t,
  Bn as a,
  h as at,
  at as b,
  u as bt,
  Tn as c,
  x as ct,
  bn as d,
  w as dt,
  ie as et,
  tn as f,
  T as ft,
  Ht as g,
  s as gt,
  en as h,
  m as ht,
  Un as i,
  C as it,
  Me as j,
  Fe as k,
  En as l,
  b as lt,
  $t as m,
  o as mt,
  Gn as n,
  g as nt,
  Hn as o,
  _ as ot,
  nn as p,
  a as pt,
  de as q,
  Kn as r,
  v as rt,
  Vn as s,
  y as st,
  Wn as t,
  E as tt,
  yn as u,
  S as ut,
  gt as v,
  d as vt,
  ze as w,
  ot as x,
  l as xt,
  _t as y,
  c as yt,
  Ce as z,
};
//# sourceMappingURL=tax-4921d55430da.js.map
