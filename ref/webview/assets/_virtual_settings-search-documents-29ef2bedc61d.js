import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = {
      account: [
        { defaultMessage: `Degree is required`, id: `cme.profile.degreeError` },
        { defaultMessage: `Degree`, id: `cme.profile.degreeLabel` },
        {
          defaultMessage: `Enter your degree (e.g. MD)`,
          id: `cme.profile.degreePlaceholder`,
        },
        {
          defaultMessage: `Used for CME credits and other clinician features. Confirm physician eligibility to claim CME credits.`,
          id: `cme.profile.description`,
        },
        {
          defaultMessage: `Physician eligibility confirmation is required`,
          id: `cme.profile.eligibilityError`,
        },
        {
          defaultMessage: `I am a physician eligible for CME credits`,
          id: `cme.profile.eligibilityLabel`,
        },
        {
          defaultMessage: `Unable to load medical credentials`,
          id: `cme.profile.loadFailed`,
        },
        {
          defaultMessage: `Loading medical credentials…`,
          id: `cme.profile.loading`,
        },
        { defaultMessage: `NPI must be 10 digits`, id: `cme.profile.npiError` },
        {
          defaultMessage: `National Provider Identifier (NPI)`,
          id: `cme.profile.npiLabel`,
        },
        {
          defaultMessage: `Enter your 10-digit NPI`,
          id: `cme.profile.npiPlaceholder`,
        },
        {
          defaultMessage: `Medical license number is required`,
          id: `cme.profile.numberError`,
        },
        {
          defaultMessage: `Medical license number`,
          id: `cme.profile.numberLabel`,
        },
        {
          defaultMessage: `Enter your medical license number`,
          id: `cme.profile.numberPlaceholder`,
        },
        { defaultMessage: `Try again`, id: `cme.profile.retry` },
        { defaultMessage: `Save`, id: `cme.profile.save` },
        {
          defaultMessage: `Medical credentials saved`,
          id: `cme.profile.saved`,
        },
        {
          defaultMessage: `Unable to save medical credentials. Please try again.`,
          id: `cme.profile.saveFailed`,
        },
        {
          defaultMessage: `Medical license state must be 2 letters`,
          id: `cme.profile.stateError`,
        },
        {
          defaultMessage: `Medical license state`,
          id: `cme.profile.stateLabel`,
        },
        {
          defaultMessage: `Enter a 2-letter state (e.g. DE)`,
          id: `cme.profile.statePlaceholder`,
        },
        { defaultMessage: `Medical credentials`, id: `cme.profile.title` },
        { defaultMessage: `Account`, id: `settings.chatGpt.account.account` },
        {
          defaultMessage: `GPT builder profile`,
          id: `settings.chatGpt.account.builderProfile`,
        },
        {
          defaultMessage: `Delete`,
          id: `settings.chatGpt.account.deletion.row.button`,
        },
        {
          defaultMessage: `Delete account`,
          id: `settings.chatGpt.account.deletion.row.label`,
        },
        { defaultMessage: `Email`, id: `settings.chatGpt.account.email` },
        { defaultMessage: `Name`, id: `settings.chatGpt.account.name` },
        { defaultMessage: `Save`, id: `settings.chatGpt.account.save` },
        { defaultMessage: `Status`, id: `settings.chatGpt.account.status` },
        {
          defaultMessage: `Could not update account settings`,
          id: `settings.chatGpt.account.updateError`,
        },
        { defaultMessage: `Username`, id: `settings.chatGpt.account.username` },
        { defaultMessage: `Add`, id: `settings.chatGpt.account.username.add` },
        {
          defaultMessage: `Retry`,
          id: `settings.chatGpt.account.username.retry`,
        },
        {
          defaultMessage: `@{username}`,
          id: `settings.chatGpt.account.usernameValue`,
        },
        { defaultMessage: `18 or older`, id: `settings.chatGpt.age.adult` },
        { defaultMessage: `Retry`, id: `settings.chatGpt.age.retry` },
        { defaultMessage: `Teen`, id: `settings.chatGpt.age.teen` },
        {
          defaultMessage: `Couldn’t load age`,
          id: `settings.chatGpt.age.unavailable`,
        },
        {
          defaultMessage: `Age verification`,
          id: `settings.chatGpt.age.verification`,
        },
        {
          defaultMessage: `To help keep ChatGPT appropriate for everyone, some settings require age verification. <learnMore>Learn more</learnMore>`,
          id: `settings.chatGpt.age.verificationExplanation`,
        },
        { defaultMessage: `Verify age`, id: `settings.chatGpt.age.verify` },
        { defaultMessage: `Add`, id: `settings.chatGpt.email.add` },
        { defaultMessage: `Add email`, id: `settings.chatGpt.email.addAction` },
        { defaultMessage: `Change`, id: `settings.chatGpt.email.change` },
        {
          defaultMessage: `Change email: {email}`,
          id: `settings.chatGpt.email.changeAction`,
        },
      ],
      "ads-controls": [
        { defaultMessage: `Retry`, id: `common.retry` },
        { defaultMessage: `Back`, id: `settings.ads.back` },
        { defaultMessage: `Change plan`, id: `settings.ads.changePlan` },
        {
          defaultMessage: `Change plan to go ad-free`,
          id: `settings.ads.changePlanLabel`,
        },
        { defaultMessage: `Delete`, id: `settings.ads.deleteDataConfirm` },
        {
          defaultMessage: `Delete your ad history associated with you. This won’t delete or change your chats.`,
          id: `settings.ads.deleteDataDescriptionHistory`,
        },
        {
          defaultMessage: `Clear all ads history and topics data. This won't affect your chats.`,
          id: `settings.ads.deleteDataDescriptionTopics`,
        },
        {
          defaultMessage: `Delete ads data`,
          id: `settings.ads.deleteDataLabel`,
        },
        {
          defaultMessage: `See the ads you’ve viewed or interacted with. You’re always in control — you can clear your history at any time.`,
          id: `settings.ads.historyDescription`,
        },
        { defaultMessage: `No ad history`, id: `settings.ads.historyEmpty` },
        {
          defaultMessage: `Ads you view in ChatGPT will appear here`,
          id: `settings.ads.historyEmptyDescription`,
        },
        { defaultMessage: `{brand} — {title}`, id: `settings.ads.historyItem` },
        { defaultMessage: `History`, id: `settings.ads.historyLink` },
        { defaultMessage: `Ads history`, id: `settings.ads.historyTitle` },
        {
          defaultMessage: `Couldn’t load ads controls. Please try again`,
          id: `settings.ads.loadError`,
        },
        { defaultMessage: `Loading ads controls…`, id: `settings.ads.loading` },
        { defaultMessage: `Ads are off`, id: `settings.ads.off` },
        {
          defaultMessage: `You’re using ChatGPT ad-free with reduced usage. Expand your access by upgrading your plan or turning on ads.`,
          id: `settings.ads.offDescription`,
        },
        { defaultMessage: `Opened`, id: `settings.ads.opened` },
        {
          defaultMessage: `Ads personalization`,
          id: `settings.ads.personalizationTitle`,
        },
        {
          defaultMessage: `Personalized ads currently aren’t available in your region. You’ll still see ads based on limited data like general location, context, and device type.`,
          id: `settings.ads.personalizationUnavailableDescription`,
        },
        { defaultMessage: `Personalize ads`, id: `settings.ads.personalize` },
        {
          defaultMessage: `Allow ChatGPT to use your past chats, activity, and preferences to select ads. Ads may still be based on your current chat.`,
          id: `settings.ads.personalizeDescription`,
        },
        { defaultMessage: `Ads controls`, id: `settings.ads.settings.title` },
        {
          defaultMessage: `ChatGPT may use these topics to choose ads that are more relevant to you.`,
          id: `settings.ads.topicsDescription`,
        },
        {
          defaultMessage: `ChatGPT may use topics to make ads more relevant. Topics may be based on your activity or feedback on ads.`,
          id: `settings.ads.topicsEmptyDescription`,
        },
        {
          defaultMessage: `No topics yet`,
          id: `settings.ads.topicsEmptyTitle`,
        },
        { defaultMessage: `Topics`, id: `settings.ads.topicsLinkLabel` },
        {
          defaultMessage: `Topics inspired by your activity`,
          id: `settings.ads.topicsListHeader`,
        },
        { defaultMessage: `Topics`, id: `settings.ads.topicsTitle` },
        { defaultMessage: `Turn on ads`, id: `settings.ads.turnOn` },
        {
          defaultMessage: `Couldn’t update ads controls. Please try again`,
          id: `settings.ads.updateError`,
        },
        { defaultMessage: `Viewed`, id: `settings.ads.viewed` },
      ],
      age: [
        { defaultMessage: `Account`, id: `settings.chatGpt.age.back` },
        { defaultMessage: `Retry`, id: `settings.chatGpt.age.retry` },
        {
          defaultMessage: `Your ChatGPT experience includes additional safeguards and features designed to support teens. <learnMore>Learn more</learnMore>`,
          id: `settings.chatGpt.age.teenExplanation`,
        },
        { defaultMessage: `17 or under`, id: `settings.chatGpt.age.teenRange` },
        {
          defaultMessage: `Couldn’t load age`,
          id: `settings.chatGpt.age.unavailable`,
        },
        {
          defaultMessage: `Because we don’t know your age, additional safeguards apply. Verify your age to get the right settings and features. <learnMore>Learn more</learnMore>`,
          id: `settings.chatGpt.age.unsureExplanation`,
        },
        { defaultMessage: `Verify age`, id: `settings.chatGpt.age.verify` },
      ],
      agent: [
        {
          defaultMessage: `Open config.toml`,
          id: `codex.profileDropdown.openConfigToml`,
        },
        {
          defaultMessage: `Open config.toml in WSL environment`,
          id: `codex.profileDropdown.openConfigToml.wsl`,
        },
        {
          defaultMessage: `High`,
          id: `composer.mode.local.reasoning.high.label`,
        },
        {
          defaultMessage: `Light`,
          id: `composer.mode.local.reasoning.low.label.v2`,
        },
        {
          defaultMessage: `Max`,
          id: `composer.mode.local.reasoning.max.label`,
        },
        {
          defaultMessage: `Medium`,
          id: `composer.mode.local.reasoning.medium.label`,
        },
        {
          defaultMessage: `Minimal`,
          id: `composer.mode.local.reasoning.minimal.label`,
        },
        {
          defaultMessage: `None`,
          id: `composer.mode.local.reasoning.none.label`,
        },
        {
          defaultMessage: `Persistent`,
          id: `composer.mode.local.reasoning.persistent.label`,
        },
        {
          defaultMessage: `Ultra`,
          id: `composer.mode.local.reasoning.ultra.label`,
        },
        {
          defaultMessage: `Extra High`,
          id: `composer.mode.local.reasoning.xhigh.label`,
        },
        {
          defaultMessage: `Setting up your workspace: {percent}%`,
          id: `localConversation.primaryRuntimeInstallStatus.downloading`,
        },
        {
          defaultMessage: `Preparing your workspace`,
          id: `localConversation.primaryRuntimeInstallStatus.extracting`,
        },
        {
          defaultMessage: `Finalizing your workspace`,
          id: `localConversation.primaryRuntimeInstallStatus.finalizing`,
        },
        {
          defaultMessage: `Can edit files, but only in this workspace`,
          id: `settings-search.literal.372e80c4f5c7`,
        },
        {
          defaultMessage: `Ask when escalation is requested`,
          id: `settings-search.literal.80921e2adfce`,
        },
        {
          defaultMessage: `Blocked actions fail instead of requesting approval`,
          id: `settings-search.literal.cd4f55315d59`,
        },
        {
          defaultMessage: `Can read files, but cannot edit them`,
          id: `settings-search.literal.ce7331ab9086`,
        },
        {
          defaultMessage: `Can edit files outside this workspace`,
          id: `settings-search.literal.d5824a9f45ef`,
        },
        {
          defaultMessage: `Agent defaults`,
          id: `settings.agent.agentDefaults.sectionTitle`,
        },
        {
          defaultMessage: `Choose when ChatGPT asks for approval`,
          id: `settings.agent.configuration.approval.definition`,
        },
        {
          defaultMessage: `Approval policy`,
          id: `settings.agent.configuration.approval.label`,
        },
        {
          defaultMessage: `Never ask for approval`,
          id: `settings.agent.configuration.approval.option.never`,
        },
        {
          defaultMessage: `On failure`,
          id: `settings.agent.configuration.approval.option.onFailure`,
        },
        {
          defaultMessage: `On request`,
          id: `settings.agent.configuration.approval.option.onRequest`,
        },
        {
          defaultMessage: `Untrusted`,
          id: `settings.agent.configuration.approval.option.untrusted`,
        },
        {
          defaultMessage: `Approval policy is restricted by this installation.`,
          id: `settings.agent.configuration.approval.restricted`,
        },
        {
          defaultMessage: `config.toml`,
          id: `settings.agent.configuration.configToml`,
        },
        {
          defaultMessage: `Edit your config to customize agent behavior`,
          id: `settings.agent.configuration.configToml.description`,
        },
        {
          defaultMessage: `Docs`,
          id: `settings.agent.configuration.configToml.docs`,
        },
        {
          defaultMessage: `Restart ChatGPT after editing to apply changes`,
          id: `settings.agent.configuration.configToml.restartNote`,
        },
        {
          defaultMessage: `This value is managed by admin policy.`,
          id: `settings.agent.configuration.control.managed`,
        },
        {
          defaultMessage: `This project uses an inline sandbox table. Edit config.toml directly to change network access`,
          id: `settings.agent.configuration.inlineSandboxWriteError`,
        },
        {
          defaultMessage: `Model default`,
          id: `settings.agent.configuration.modelDefault`,
        },
        {
          defaultMessage: `Choose how much detail ChatGPT includes in responses`,
          id: `settings.agent.configuration.modelVerbosity.definition`,
        },
        {
          defaultMessage: `Output detail`,
          id: `settings.agent.configuration.modelVerbosity.label`,
        },
        {
          defaultMessage: `High`,
          id: `settings.agent.configuration.modelVerbosity.option.high`,
        },
        {
          defaultMessage: `Include more detail in responses`,
          id: `settings.agent.configuration.modelVerbosity.option.high.description`,
        },
        {
          defaultMessage: `Low`,
          id: `settings.agent.configuration.modelVerbosity.option.low`,
        },
        {
          defaultMessage: `Keep responses concise`,
          id: `settings.agent.configuration.modelVerbosity.option.low.description`,
        },
        {
          defaultMessage: `Medium`,
          id: `settings.agent.configuration.modelVerbosity.option.medium`,
        },
        {
          defaultMessage: `Balance detail and brevity`,
          id: `settings.agent.configuration.modelVerbosity.option.medium.description`,
        },
        {
          defaultMessage: `Allow network access`,
          id: `settings.agent.configuration.network.ariaLabel`,
        },
        {
          defaultMessage: `Allow network access when the sandbox is set to workspace write`,
          id: `settings.agent.configuration.network.definition`,
        },
        {
          defaultMessage: `Allow network access`,
          id: `settings.agent.configuration.network.label`,
        },
        {
          defaultMessage: `File: {path}{location}`,
          id: `settings.agent.configuration.notice.fileContext`,
        },
        {
          defaultMessage: ` (line {line}, column {column})`,
          id: `settings.agent.configuration.notice.fileLocationSuffix`,
        },
        {
          defaultMessage: `Open file`,
          id: `settings.agent.configuration.notice.openFile`,
        },
        {
          defaultMessage: `Choose how ChatGPT summarizes its reasoning`,
          id: `settings.agent.configuration.reasoningSummary.definition`,
        },
        {
          defaultMessage: `Reasoning summary`,
          id: `settings.agent.configuration.reasoningSummary.label`,
        },
        {
          defaultMessage: `Auto`,
          id: `settings.agent.configuration.reasoningSummary.option.auto`,
        },
        {
          defaultMessage: `Let the model choose the summary detail`,
          id: `settings.agent.configuration.reasoningSummary.option.auto.description`,
        },
        {
          defaultMessage: `Concise`,
          id: `settings.agent.configuration.reasoningSummary.option.concise`,
        },
        {
          defaultMessage: `Show a brief reasoning summary`,
          id: `settings.agent.configuration.reasoningSummary.option.concise.description`,
        },
        {
          defaultMessage: `Detailed`,
          id: `settings.agent.configuration.reasoningSummary.option.detailed`,
        },
        {
          defaultMessage: `Show a more detailed reasoning summary`,
          id: `settings.agent.configuration.reasoningSummary.option.detailed.description`,
        },
        {
          defaultMessage: `None`,
          id: `settings.agent.configuration.reasoningSummary.option.none`,
        },
        {
          defaultMessage: `Don't show reasoning summaries`,
          id: `settings.agent.configuration.reasoningSummary.option.none.description`,
        },
        {
          defaultMessage: `Choose how much ChatGPT can do when running commands`,
          id: `settings.agent.configuration.sandbox.definition`,
        },
        {
          defaultMessage: `Sandbox settings`,
          id: `settings.agent.configuration.sandbox.label`,
        },
        {
          defaultMessage: `Full access`,
          id: `settings.agent.configuration.sandbox.option.fullAccess`,
        },
        {
          defaultMessage: `Read only`,
          id: `settings.agent.configuration.sandbox.option.readOnly`,
        },
        {
          defaultMessage: `Workspace write`,
          id: `settings.agent.configuration.sandbox.option.workspaceWrite`,
        },
        {
          defaultMessage: `Sandbox mode is restricted by this installation.`,
          id: `settings.agent.configuration.sandbox.restricted`,
        },
        {
          defaultMessage: `Global config`,
          id: `settings.agent.configuration.scope.globalGroup`,
        },
        {
          defaultMessage: `Loading…`,
          id: `settings.agent.configuration.scope.loading`,
        },
        {
          defaultMessage: `Admin config`,
          id: `settings.agent.configuration.scope.managed`,
        },
        {
          defaultMessage: `Managed by admin policy`,
          id: `settings.agent.configuration.scope.managedDescription`,
        },
        {
          defaultMessage: `Open config.toml`,
          id: `settings.agent.configuration.scope.open`,
        },
        {
          defaultMessage: `{repoName}`,
          id: `settings.agent.configuration.scope.project`,
        },
        {
          defaultMessage: `Project config`,
          id: `settings.agent.configuration.scope.projectGroup`,
        },
        {
          defaultMessage: `This config source cannot be edited here.`,
          id: `settings.agent.configuration.scope.readOnly`,
        },
        {
          defaultMessage: `Config scope unavailable.`,
          id: `settings.agent.configuration.scope.unavailable`,
        },
        {
          defaultMessage: `User config`,
          id: `settings.agent.configuration.scope.user`,
        },
        {
          defaultMessage: `Configure approval policy and sandbox settings <a>Learn more</a>`,
          id: `settings.agent.configuration.subtitle.summary`,
        },
        {
          defaultMessage: `Configure permissions, web access, and agent responses for new chats <a>Learn more</a>`,
          id: `settings.agent.configuration.subtitle.summary.electron`,
        },
        {
          defaultMessage: `Choose how ChatGPT accesses the web`,
          id: `settings.agent.configuration.webSearch.definition`,
        },
        {
          defaultMessage: `Web search`,
          id: `settings.agent.configuration.webSearch.label`,
        },
        {
          defaultMessage: `Cached`,
          id: `settings.agent.configuration.webSearch.option.cached`,
        },
        {
          defaultMessage: `Use OpenAI's maintained search index`,
          id: `settings.agent.configuration.webSearch.option.cached.description`,
        },
        {
          defaultMessage: `Disabled`,
          id: `settings.agent.configuration.webSearch.option.disabled`,
        },
        {
          defaultMessage: `Don't allow web search`,
          id: `settings.agent.configuration.webSearch.option.disabled.description`,
        },
        {
          defaultMessage: `Indexed`,
          id: `settings.agent.configuration.webSearch.option.indexed`,
        },
        {
          defaultMessage: `Allow indexed external web access`,
          id: `settings.agent.configuration.webSearch.option.indexed.description`,
        },
        {
          defaultMessage: `Live`,
          id: `settings.agent.configuration.webSearch.option.live`,
        },
        {
          defaultMessage: `Allow unrestricted, current web access`,
          id: `settings.agent.configuration.webSearch.option.live.description`,
        },
        {
          defaultMessage: `Web search is restricted by this installation`,
          id: `settings.agent.configuration.webSearch.restricted`,
        },
        {
          defaultMessage: `Couldn't update this setting. Check config.toml for errors and try again`,
          id: `settings.agent.configuration.writeError`,
        },
        {
          defaultMessage: `Custom config.toml settings`,
          id: `settings.agent.customConfig.sectionTitle`,
        },
        {
          defaultMessage: `Current version:`,
          id: `settings.agent.dependencies.bundleVersion.label`,
        },
        {
          defaultMessage: `Checking…`,
          id: `settings.agent.dependencies.bundleVersion.loading`,
        },
        {
          defaultMessage: `Not installed`,
          id: `settings.agent.dependencies.bundleVersion.notInstalled`,
        },
        {
          defaultMessage: `Run diagnostics or reinstall if tool calls fail`,
          id: `settings.agent.dependencies.bundleVersion.problemDescription`,
        },
        {
          defaultMessage: `Cancel download`,
          id: `settings.agent.dependencies.cancel.button`,
        },
        {
          defaultMessage: `Canceling Codex dependency download`,
          id: `settings.agent.dependencies.cancel.canceled`,
        },
        {
          defaultMessage: `Couldn’t cancel Codex dependency download`,
          id: `settings.agent.dependencies.cancel.failed`,
        },
        {
          defaultMessage: `No Codex dependency download is running`,
          id: `settings.agent.dependencies.cancel.noop`,
        },
        {
          defaultMessage: `Diagnose`,
          id: `settings.agent.dependencies.diagnose.button`,
        },
        {
          defaultMessage: `Checks the current bundle and records diagnostic logs`,
          id: `settings.agent.dependencies.diagnose.description`,
        },
        {
          defaultMessage: `Couldn’t diagnose Codex dependencies`,
          id: `settings.agent.dependencies.diagnose.failed`,
        },
        {
          defaultMessage: `Diagnose issues in Codex Workspace`,
          id: `settings.agent.dependencies.diagnose.label`,
        },
        {
          defaultMessage: `Codex dependencies look healthy`,
          id: `settings.agent.dependencies.diagnose.ok`,
        },
        {
          defaultMessage: `Codex dependencies may need repair. Send /feedback if this keeps happening`,
          id: `settings.agent.dependencies.diagnose.problem`,
        },
        {
          defaultMessage: `Enable Codex dependencies`,
          id: `settings.agent.dependencies.enabled.ariaLabel`,
        },
        {
          defaultMessage: `Allow ChatGPT to install and expose bundled Node.js and Python tools`,
          id: `settings.agent.dependencies.enabled.description`,
        },
        {
          defaultMessage: `Codex dependencies`,
          id: `settings.agent.dependencies.enabled.label`,
        },
        {
          defaultMessage: `Reinstall`,
          id: `settings.agent.dependencies.reset.button`,
        },
        {
          defaultMessage: `Codex dependency download canceled`,
          id: `settings.agent.dependencies.reset.canceled`,
        },
        {
          defaultMessage: `Downloads a fresh bundle, installs it, and reloads tools`,
          id: `settings.agent.dependencies.reset.description`,
        },
        {
          defaultMessage: `Couldn’t reinstall Codex dependencies`,
          id: `settings.agent.dependencies.reset.failed`,
        },
        {
          defaultMessage: `Codex dependencies were reinstalled`,
          id: `settings.agent.dependencies.reset.installed`,
        },
        {
          defaultMessage: `Reset and install Workspace`,
          id: `settings.agent.dependencies.reset.label`,
        },
        {
          defaultMessage: `Workspace Dependencies`,
          id: `settings.agent.dependencies.sectionTitle`,
        },
        {
          defaultMessage: `Choose which reasoning effort levels appear in model controls. Availability varies by model`,
          id: `settings.agent.modelFeatures.reasoningEfforts.description`,
        },
        {
          defaultMessage: `Available reasoning efforts`,
          id: `settings.agent.modelFeatures.reasoningEfforts.label`,
        },
        {
          defaultMessage: `{count, plural, one {# selected} other {# selected}}`,
          id: `settings.agent.modelFeatures.reasoningEfforts.selectedCount`,
        },
        {
          defaultMessage: `Model features`,
          id: `settings.agent.modelFeatures.title`,
        },
        { defaultMessage: `Admin`, id: `settings.configuration.admin` },
        { defaultMessage: `Codex`, id: `settings.configuration.codexDefaults` },
        {
          defaultMessage: `Choose how ChatGPT works on your tasks`,
          id: `settings.configuration.subtitle`,
        },
        { defaultMessage: `Work`, id: `settings.configuration.workDefaults` },
        {
          defaultMessage: `Experimental features (Beta)`,
          id: `settings.general.experimentalFeatures`,
        },
        {
          defaultMessage: `No beta experimental features available`,
          id: `settings.general.experimentalFeatures.empty`,
        },
        {
          defaultMessage: `Loading experimental features…`,
          id: `settings.general.experimentalFeatures.loading`,
        },
        {
          defaultMessage: `Allow Codex to ask questions outside Plan mode. Changes apply only to new threads`,
          id: `settings.general.experimentalFeatures.requestUserInput.description`,
        },
        {
          defaultMessage: `Request user input`,
          id: `settings.general.experimentalFeatures.requestUserInput.label`,
        },
        {
          defaultMessage: `Could not save Request user input. Try again`,
          id: `settings.general.experimentalFeatures.requestUserInput.saveError`,
        },
        {
          defaultMessage: `Restart {appName} to apply experimental feature changes`,
          id: `settings.general.experimentalFeatures.restartNote`,
        },
        {
          defaultMessage: `Toggle {featureName}`,
          id: `settings.general.experimentalFeatures.toggle`,
        },
        {
          defaultMessage: `Allow ChatGPT to use installed plugins`,
          id: `settings.general.plugins.description`,
        },
        { defaultMessage: `Plugins`, id: `settings.general.plugins.label` },
        {
          defaultMessage: `Restart {appName} to apply this change`,
          id: `settings.general.plugins.restartNotice`,
        },
        {
          defaultMessage: `Toggle plugins`,
          id: `settings.general.plugins.toggle`,
        },
      ],
      agreements: [
        { defaultMessage: `Agree`, id: `workspaceAgreements.agreeButton` },
        {
          defaultMessage: `Available for HIPAA-eligible workspaces.`,
          id: `workspaceAgreements.baaDescription`,
        },
        {
          defaultMessage: `For a list of HIPAA eligible products and functionality, refer to <helpCenterLink>this help center article</helpCenterLink>.`,
          id: `workspaceAgreements.baaHipaaEligibleFeaturesHelp`,
        },
        {
          defaultMessage: `You agreed to the <baaLink>Business Associate and Healthcare Addendum</baaLink>. You represent that you are a Covered Entity or Business Associate under HIPAA and have authority to enter into this agreement.`,
          id: `workspaceAgreements.baaSignedDisclaimer`,
        },
        {
          defaultMessage: `Business Associate Agreement (BAA)`,
          id: `workspaceAgreements.baaTitle`,
        },
        {
          defaultMessage: `By clicking Agree, you agree to the <baaLink>Business Associate and Healthcare Addendum</baaLink>. You represent that you are a Covered Entity or Business Associate under HIPAA and have authority to enter into this agreement.`,
          id: `workspaceAgreements.baaUnsignedDisclaimer`,
        },
        {
          defaultMessage: `Couldn't load agreements`,
          id: `workspaceAgreements.loadError`,
        },
        {
          defaultMessage: `Not available`,
          id: `workspaceAgreements.notAvailable`,
        },
        { defaultMessage: `Retry`, id: `workspaceAgreements.retry` },
        {
          defaultMessage: `Review the current Services Agreement.`,
          id: `workspaceAgreements.serviceAgreementDescription`,
        },
        {
          defaultMessage: `OpenAI Services Agreement`,
          id: `workspaceAgreements.serviceAgreementTitle`,
        },
        {
          defaultMessage: `Couldn't agree to the BAA. Please try again.`,
          id: `workspaceAgreements.signError`,
        },
        {
          defaultMessage: `BAA was agreed on`,
          id: `workspaceAgreements.timestampLabel`,
        },
        { defaultMessage: `View`, id: `workspaceAgreements.viewLink` },
      ],
      analytics: [
        {
          defaultMessage: `View your Codex and Work analytics in the Admin Console`,
          id: `codex.analytics.adminConsoleRedirect.body`,
        },
        {
          defaultMessage: `Open analytics`,
          id: `codex.analytics.adminConsoleRedirect.link.label`,
        },
        {
          defaultMessage: `Analytics has moved`,
          id: `codex.analytics.adminConsoleRedirect.title`,
        },
        { defaultMessage: `Chat`, id: `consumerAnalyticsPreview.chats.chat` },
        {
          defaultMessage: `Couldn't load chat usage`,
          id: `consumerAnalyticsPreview.chats.error`,
        },
        {
          defaultMessage: `Loading chat usage…`,
          id: `consumerAnalyticsPreview.chats.loading`,
        },
        { defaultMessage: `Retry`, id: `consumerAnalyticsPreview.chats.retry` },
        {
          defaultMessage: `{expanded, select, yes {Show less} other {Show more}}`,
          id: `consumerAnalyticsPreview.chats.toggleRows`,
        },
        {
          defaultMessage: `Usage history date range`,
          id: `consumerAnalyticsPreview.history.period`,
        },
        {
          defaultMessage: `<{threshold}`,
          id: `consumerAnalyticsPreview.limitHistory.belowPrecision`,
        },
        {
          defaultMessage: `Breakdown isn't available for this period`,
          id: `consumerAnalyticsPreview.limitHistory.breakdownUnavailable`,
        },
        {
          defaultMessage: `See what used each of your plan limits`,
          id: `consumerAnalyticsPreview.limitHistory.description`,
        },
        {
          defaultMessage: `No limit periods in this date range`,
          id: `consumerAnalyticsPreview.limitHistory.empty`,
        },
        {
          defaultMessage: `Couldn't load limit history`,
          id: `consumerAnalyticsPreview.limitHistory.error`,
        },
        {
          defaultMessage: `{limit, select, fiveHour {5-hour limits} other {Weekly limits}}`,
          id: `consumerAnalyticsPreview.limitHistory.limitHeading`,
        },
        {
          defaultMessage: `Loading limit history…`,
          id: `consumerAnalyticsPreview.limitHistory.loading`,
        },
        {
          defaultMessage: `No usage to show for this breakdown`,
          id: `consumerAnalyticsPreview.limitHistory.noContributions`,
        },
        {
          defaultMessage: `{limit, select, fiveHour {5-hour period} other {Weekly period}} from {start} to {end} UTC{current, select, yes {, current at last update} other {}}`,
          id: `consumerAnalyticsPreview.limitHistory.openPeriod`,
        },
        {
          defaultMessage: `Some periods aren't available yet`,
          id: `consumerAnalyticsPreview.limitHistory.partial`,
        },
        {
          defaultMessage: `Period`,
          id: `consumerAnalyticsPreview.limitHistory.period`,
        },
        {
          defaultMessage: `Retry`,
          id: `consumerAnalyticsPreview.limitHistory.retry`,
        },
        {
          defaultMessage: `Group plan usage history`,
          id: `consumerAnalyticsPreview.limitHistory.sharedGroup`,
        },
        {
          defaultMessage: `{limit, select, fiveHour {5-hour limits} other {Weekly limits}}`,
          id: `consumerAnalyticsPreview.limitHistory.tableName`,
        },
        {
          defaultMessage: `Plan usage history`,
          id: `consumerAnalyticsPreview.limitHistory.title`,
        },
        {
          defaultMessage: `{expanded, select, yes {Show less} other {Show more}}`,
          id: `consumerAnalyticsPreview.limitHistory.toggleRows`,
        },
        {
          defaultMessage: `Not available`,
          id: `consumerAnalyticsPreview.limitHistory.totalUnavailable`,
        },
        {
          defaultMessage: `Limit history isn't available yet`,
          id: `consumerAnalyticsPreview.limitHistory.unavailable`,
        },
        {
          defaultMessage: `% of limit used`,
          id: `consumerAnalyticsPreview.limitHistory.used`,
        },
        {
          defaultMessage: `{breakdown, select, feature {By feature} model {By model} surface {By surface} other {By turn start}}`,
          id: `consumerUsage.breakdown.label`,
        },
        {
          defaultMessage: `No recent chats on this device`,
          id: `consumerUsage.chats.empty`,
        },
        {
          defaultMessage: `{metric, select, five_hour_limit_percent {% of 5h limit} weekly_limit_percent {% of weekly limit} other {Credits used}}`,
          id: `consumerUsage.chats.metric`,
        },
        { defaultMessage: `Open chat`, id: `consumerUsage.chats.openInChat` },
        {
          defaultMessage: `Compare each chat’s plan and credit usage`,
          id: `consumerUsage.chats.recentDescription`,
        },
        { defaultMessage: `Top chats`, id: `consumerUsage.chats.title` },
        { defaultMessage: `-`, id: `consumerUsage.chats.unavailable` },
        { defaultMessage: `Untitled chat`, id: `consumerUsage.chats.untitled` },
        {
          defaultMessage: `Group usage history`,
          id: `consumerUsage.history.breakdown`,
        },
        {
          defaultMessage: `Compare total usage by day, including plan usage and credits.`,
          id: `consumerUsage.history.chartLabel`,
        },
        {
          defaultMessage: `See how plan usage and credits were consumed in Work, Codex, and other agentic tasks. Conversations in Chat are not included.`,
          id: `consumerUsage.history.description`,
        },
        {
          defaultMessage: `No usage recorded during this period`,
          id: `consumerUsage.history.emptyPeriod`,
        },
        {
          defaultMessage: `Next period`,
          id: `consumerUsage.history.nextPeriod`,
        },
        {
          defaultMessage: `Previous period`,
          id: `consumerUsage.history.previousPeriod`,
        },
        { defaultMessage: `Usage history`, id: `consumerUsage.history.title` },
        {
          defaultMessage: `Usage breakdown is unavailable for this period`,
          id: `consumerUsage.history.unavailableAttribution`,
        },
        {
          defaultMessage: `<{threshold}`,
          id: `consumerUsage.legend.belowPrecision`,
        },
        { defaultMessage: `-`, id: `consumerUsage.legend.unavailableShare` },
        {
          defaultMessage: `Amounts and period boundaries are approximate`,
          id: `consumerUsage.limitHistory.approximateAmounts`,
        },
        {
          defaultMessage: `Usage as of {asOf}`,
          id: `consumerUsage.limitHistory.bucketDataAsOf`,
        },
        {
          defaultMessage: `Calculations run daily. Usage for this period may be out of date.`,
          id: `consumerUsage.limitHistory.dailyCalculationNotice`,
        },
        {
          defaultMessage: `About plan usage history`,
          id: `consumerUsage.limitHistory.details`,
        },
        {
          defaultMessage: `Some usage is unavailable; this period may be incomplete`,
          id: `consumerUsage.limitHistory.incompleteAccounting`,
        },
        {
          defaultMessage: `Usage may be out of date`,
          id: `consumerUsage.limitHistory.staleUsage`,
        },
        {
          defaultMessage: `By turn start includes Tasks only; percentages use the full period limit`,
          id: `consumerUsage.limitHistory.tasksOnly`,
        },
        {
          defaultMessage: `{key, select,
        agent_created_thread {Agent-created tasks}
        agent_forked_thread {Agent-forked tasks}
        ambient_suggestion_safety {Suggestion safety checks}
        ambient_suggestion_task {Suggested tasks}
        ambient_suggestions {Proactive suggestions}
        automated_review {Automated code review}
        automation {Automations}
        avatar_quick_chat {Avatar chats}
        chatgpt_handoff {ChatGPT handoffs}
        code_review {Code review}
        codex_replay {Codex replay}
        codex_web_code_review {Cloud code review}
        codex_web_pr {Cloud coding}
        codex_web_qa {Cloud questions}
        codex_web_security_review {Cloud security review}
        commit_message {Commit messages}
        commit_pull_request_message {Commit and PR descriptions}
        computer_history {Computer history}
        conversation_digest {Conversation digests}
        conversational_onboarding {Onboarding}
        dictation_cleanup {Dictation cleanup}
        guardian_classifier {Auto review checks}
        guardian_review {Auto review}
        implement_todo {TODO implementation}
        inline_edit {Inline edits}
        local_environment_configuration {Environment configuration}
        mcp_app_follow_up {App follow-ups}
        mcp_extension_host {App integrations}
        memory_consolidation {Memory updates}
        onboarding_checklist {Onboarding checklist}
        pull_request_fix_automation {Automated PR fixes}
        pull_request_message {PR descriptions}
        realtime_voice {Realtime voice}
        security_remediation {Security remediation}
        security_scan {Security scans}
        subagent {Subagents}
        system {System}
        thread_description {Task descriptions}
        thread_summary {Task summaries}
        thread_title {Task titles}
        thread_title_reconsideration {Task title updates}
        title {Titles}
        title_generation {Title generation}
        user {Tasks}
        voice_chat {Voice chats}
        worktree_setup_auto_fix {Worktree setup repairs}
        vscode {VS Code}
        web {Web}
        work_web {Web (Work)}
        work_mobile {Mobile (Work)}
        desktop_app {Desktop app}
        work_desktop {Desktop (Work)}
        agent_identity {Workspace agents}
        unknown {Unknown}
      other {{fallback}}
    }`,
          id: `consumerUsage.series.sourceLabel`,
        },
        {
          defaultMessage: `{trigger, select,
        user {User messages}
        composer {User messages}
        composer_queue {Queued messages}
        composer_queue_run_now {Manually started queued messages}
        automation_cron_scheduled {Scheduled automations}
        automation_cron_run_now {Manually started automations}
        automation_heartbeat_scheduled {Scheduled follow-ups}
        automation_heartbeat_run_now {Manually started follow-ups}
        ambient_suggestion_task {Suggested tasks}
        environment_onboarding {Environment setup}
        pull_request_review_chat {PR review conversations}
        app_tool_create_thread {Agent-created tasks}
        app_tool_send_message {Agent follow-ups}
        app_update_resume {App update resumes}
        artifact_comment {Artifact comments}
        avatar_quick_chat {Avatar chats}
        avatar_follow_up {Avatar follow-ups}
        avatar_implement_plan {Avatar plan execution}
        capacity_retry_automatic {Automatic retries after capacity limits}
        capacity_retry_manual {Manual retries after capacity limits}
        chatgpt_handoff {ChatGPT handoffs}
        code_review {Code review}
        codex_replay {Codex replay}
        conversational_onboarding {Onboarding}
        conversational_onboarding_revert {Onboarding resets}
        edit_user_message {Edited messages}
        image_edit {Image edits}
        implement_todo {TODO implementation}
        local_environment_configuration {Environment configuration}
        mcp_app_follow_up {App follow-ups}
        notification_reply {Notification replies}
        onboarding_checklist {Onboarding checklist}
        plan_feedback {Plan feedback}
        plan_implementation {Plan implementation}
        plugin_suggestion_connected {Connected plugin suggestions}
        pull_request_fix_setup {PR fix setup}
        queued_side_chat {Queued side chats}
        resume_interrupted_task {Resumed tasks}
        safety_buffer_retry {Safety retries}
        send_user_message_async_question {Replies to agent questions}
        security_remediation {Security remediation}
        security_scan {Security scans}
        side_chat {Side chats}
        slides_outline {Slide outlines}
        thread_handoff {Task handoffs}
        visualization_follow_up {Visualization follow-ups}
        visualization_repair {Visualization repairs}
        visualization_sites_handoff {Site creation from visualizations}
        guardian_classifier {Auto review checks}
        guardian_review {Auto review}
        goal {Goal continuations}
        queue {Queued turns}
        retry {Retries}
        realtime {Realtime}
        persistent_mode {Persistent continuations}
        unknown {Unknown}
        other {}
      }`,
          id: `consumerUsage.series.turnTriggerLabel`,
        },
        {
          defaultMessage: `{unit, select, turns {Turns} lines {Lines of code} other {Usage}}`,
          id: `settings.usage.billing.activity.chartLabel`,
        },
        {
          defaultMessage: `No plugin calls or skills used during this period`,
          id: `settings.usage.billing.activity.empty`,
        },
        {
          defaultMessage: `Other`,
          id: `settings.usage.billing.activity.other`,
        },
        {
          defaultMessage: `Tool activity time range`,
          id: `settings.usage.billing.activity.periodLabel`,
        },
        {
          defaultMessage: `Plugin calls`,
          id: `settings.usage.billing.activity.personalPluginCalls`,
        },
        {
          defaultMessage: `Plugins called`,
          id: `settings.usage.billing.activity.plugins`,
        },
        {
          defaultMessage: `Skills used`,
          id: `settings.usage.billing.activity.skills`,
        },
        {
          defaultMessage: `See which plugins and skills were used over time`,
          id: `settings.usage.billing.activity.subtitle`,
        },
        {
          defaultMessage: `See which plugins and skills were used over time. Updated {date}`,
          id: `settings.usage.billing.activity.subtitle.updated`,
        },
        {
          defaultMessage: `Tool activity`,
          id: `settings.usage.billing.activity.title`,
        },
        {
          defaultMessage: `No usage recorded yet`,
          id: `settings.usage.billing.chart.empty`,
        },
        {
          defaultMessage: `Could not load usage data`,
          id: `settings.usage.billing.chart.error`,
        },
        {
          defaultMessage: `Double-click to isolate`,
          id: `settings.usage.billing.chart.legend.isolate`,
        },
        {
          defaultMessage: `Double-click to show all`,
          id: `settings.usage.billing.chart.legend.showAll`,
        },
        {
          defaultMessage: `{series} · {share} of total usage · {period} UTC`,
          id: `settings.usage.billing.chart.legend.totalUsagePeriodSummary`,
        },
        {
          defaultMessage: `Loading usage data…`,
          id: `settings.usage.billing.chart.loading`,
        },
        { defaultMessage: `Retry`, id: `settings.usage.billing.chart.retry` },
        {
          defaultMessage: `{series}: {share}`,
          id: `settings.usage.billing.chart.shareAnnouncement`,
        },
        {
          defaultMessage: `{series}: less than {threshold}`,
          id: `settings.usage.billing.chart.smallShareAnnouncement`,
        },
        {
          defaultMessage: `{value, number} calls`,
          id: `settings.usage.billing.chart.tooltip.calls`,
        },
        {
          defaultMessage: `{value, plural, one {# credit} other {# credits}}`,
          id: `settings.usage.billing.chart.tooltip.creditAmount`,
        },
        {
          defaultMessage: `{value, number} credits`,
          id: `settings.usage.billing.chart.tooltip.credits`,
        },
        {
          defaultMessage: `{value, number} credits`,
          id: `settings.usage.billing.chart.tooltip.creditValue`,
        },
        {
          defaultMessage: `{value, number} lines`,
          id: `settings.usage.billing.chart.tooltip.lines`,
        },
        {
          defaultMessage: `{value, plural, one {# message} other {# messages}}`,
          id: `settings.usage.billing.chart.tooltip.messages`,
        },
        {
          defaultMessage: `{value, number} tokens`,
          id: `settings.usage.billing.chart.tooltip.tokens`,
        },
        {
          defaultMessage: `Share of total usage`,
          id: `settings.usage.billing.chart.tooltip.totalUsageShare`,
        },
        {
          defaultMessage: `{value, number} turns`,
          id: `settings.usage.billing.chart.tooltip.turns`,
        },
        {
          defaultMessage: `{value, number} uses`,
          id: `settings.usage.billing.chart.tooltip.uses`,
        },
        {
          defaultMessage: `{unit, select, issues {{value, plural, one {# issue} other {# issues}}} reviews {{value, plural, one {# review} other {# reviews}}} reactions {{value, plural, one {# reaction} other {# reactions}}} other {{value, number}}}`,
          id: `settings.usage.billing.codeReview.tooltip.total`,
        },
        {
          defaultMessage: `Credits used`,
          id: `settings.usage.billing.credits.chartLabel`,
        },
        {
          defaultMessage: `Credits history time range`,
          id: `settings.usage.billing.credits.consumer.history.periodLabel`,
        },
        {
          defaultMessage: `Credits history`,
          id: `settings.usage.billing.credits.consumer.history.title`,
        },
        {
          defaultMessage: `No plan usage or credits consumed during this period`,
          id: `settings.usage.billing.credits.empty`,
        },
        {
          defaultMessage: `Group credit usage history`,
          id: `settings.usage.billing.credits.history.breakdownLabel`,
        },
        {
          defaultMessage: `By model`,
          id: `settings.usage.billing.credits.history.byModel`,
        },
        {
          defaultMessage: `By product`,
          id: `settings.usage.billing.credits.history.byProduct`,
        },
        {
          defaultMessage: `By reasoning`,
          id: `settings.usage.billing.credits.history.byReasoning`,
        },
        {
          defaultMessage: `By speed`,
          id: `settings.usage.billing.credits.history.bySpeed`,
        },
        {
          defaultMessage: `Credit usage history time range`,
          id: `settings.usage.billing.credits.history.periodLabel`,
        },
        {
          defaultMessage: `{effort, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Ultra} unspecified {Unspecified} unknown {Unknown} other {Other}}`,
          id: `settings.usage.billing.credits.history.reasoningSeries`,
        },
        {
          defaultMessage: `{speed, select, fast {Fast mode} ultrafast {Ultrafast} standard {Standard} unknown {Unknown} other {Other}}`,
          id: `settings.usage.billing.credits.history.speedSeries`,
        },
        {
          defaultMessage: `Track credits usage over time`,
          id: `settings.usage.billing.credits.history.subtitle`,
        },
        {
          defaultMessage: `Track credits usage over time. Updated {date}`,
          id: `settings.usage.billing.credits.history.subtitle.updated`,
        },
        {
          defaultMessage: `Credit usage history`,
          id: `settings.usage.billing.credits.history.title`,
        },
        {
          defaultMessage: `Credits spent`,
          id: `settings.usage.billing.credits.personalChartLabel`,
        },
        {
          defaultMessage: `Credits spent`,
          id: `settings.usage.billing.credits.personalTitle`,
        },
        {
          defaultMessage: `Credits used`,
          id: `settings.usage.billing.credits.title`,
        },
        {
          defaultMessage: `Credits usage history`,
          id: `settings.usage.billing.credits.workspace.history.title`,
        },
        {
          defaultMessage: `Est. {value}`,
          id: `settings.usage.billing.estimatedSpend`,
        },
        { defaultMessage: `Other`, id: `settings.usage.billing.history.other` },
        {
          defaultMessage: `{product, select, codex {Codex} work {Work} other {Other}}`,
          id: `settings.usage.billing.history.productSeries`,
        },
        {
          defaultMessage: `No lines of code during this period`,
          id: `settings.usage.billing.linesOfCode.empty`,
        },
        {
          defaultMessage: `Lines of code`,
          id: `settings.usage.billing.linesOfCode.series`,
        },
        {
          defaultMessage: `Lines of code`,
          id: `settings.usage.billing.linesOfCode.title`,
        },
        {
          defaultMessage: `Group messages by model or surface`,
          id: `settings.usage.billing.messages.breakdownLabel`,
        },
        {
          defaultMessage: `Messages`,
          id: `settings.usage.billing.messages.chartLabel`,
        },
        {
          defaultMessage: `No messages during this period`,
          id: `settings.usage.billing.messages.empty`,
        },
        {
          defaultMessage: `Messages time range`,
          id: `settings.usage.billing.messages.periodLabel`,
        },
        {
          defaultMessage: `Messages`,
          id: `settings.usage.billing.messages.sectionTitle`,
        },
        {
          defaultMessage: `Track the number of messages sent over time`,
          id: `settings.usage.billing.messages.subtitle`,
        },
        {
          defaultMessage: `Messages`,
          id: `settings.usage.billing.messages.title`,
        },
        { defaultMessage: `7d`, id: `settings.usage.billing.period.sevenDays` },
        {
          defaultMessage: `30d`,
          id: `settings.usage.billing.period.thirtyDays`,
        },
        {
          defaultMessage: `Group personal usage by product or model`,
          id: `settings.usage.billing.personalUsage.breakdownLabel`,
        },
        {
          defaultMessage: `Plan usage`,
          id: `settings.usage.billing.personalUsage.chartLabel`,
        },
        {
          defaultMessage: `Personal usage history time range`,
          id: `settings.usage.billing.personalUsage.history.periodLabel`,
        },
        {
          defaultMessage: `See how plan usage and credits were consumed in Work, Codex, and other agentic tasks. Conversations in Chat are not included.`,
          id: `settings.usage.billing.personalUsage.history.subtitle`,
        },
        {
          defaultMessage: `Usage history`,
          id: `settings.usage.billing.personalUsage.history.title`,
        },
        {
          defaultMessage: `Plan usage`,
          id: `settings.usage.billing.personalUsage.title`,
        },
        {
          defaultMessage: `Plugins called`,
          id: `settings.usage.billing.plugins.chartLabel`,
        },
        {
          defaultMessage: `Plugin calls`,
          id: `settings.usage.billing.plugins.personalChartLabel`,
        },
        {
          defaultMessage: `No turns or lines of code during this period`,
          id: `settings.usage.billing.productActivity.empty`,
        },
        {
          defaultMessage: `See how your activity varies across products and models`,
          id: `settings.usage.billing.productActivity.subtitle`,
        },
        {
          defaultMessage: `Product activity`,
          id: `settings.usage.billing.productActivity.title`,
        },
        {
          defaultMessage: `Skills used`,
          id: `settings.usage.billing.skills.chartLabel`,
        },
        {
          defaultMessage: `Spend in USD`,
          id: `settings.usage.billing.spend.chartLabel`,
        },
        {
          defaultMessage: `No spend recorded during this period`,
          id: `settings.usage.billing.spend.empty`,
        },
        {
          defaultMessage: `Group spend history`,
          id: `settings.usage.billing.spend.history.breakdownLabel`,
        },
        {
          defaultMessage: `Spend history time range`,
          id: `settings.usage.billing.spend.history.periodLabel`,
        },
        {
          defaultMessage: `Track spend in USD over time`,
          id: `settings.usage.billing.spend.history.subtitle`,
        },
        {
          defaultMessage: `Track spend in USD over time. Updated {date}`,
          id: `settings.usage.billing.spend.history.subtitle.updated`,
        },
        {
          defaultMessage: `Spend history`,
          id: `settings.usage.billing.spend.history.title`,
        },
        { defaultMessage: `Spend`, id: `settings.usage.billing.spend.title` },
        {
          defaultMessage: `Tokens by model`,
          id: `settings.usage.billing.tokens.business.history.title`,
        },
        {
          defaultMessage: `Cached input`,
          id: `settings.usage.billing.tokens.cachedInput`,
        },
        {
          defaultMessage: `Tokens used`,
          id: `settings.usage.billing.tokens.chartLabel`,
        },
        {
          defaultMessage: `No tokens used during this period`,
          id: `settings.usage.billing.tokens.empty`,
        },
        {
          defaultMessage: `All models`,
          id: `settings.usage.billing.tokens.history.allModels`,
        },
        {
          defaultMessage: `Filter token usage history by model`,
          id: `settings.usage.billing.tokens.history.modelFilterLabel`,
        },
        {
          defaultMessage: `Other`,
          id: `settings.usage.billing.tokens.history.otherModel`,
        },
        {
          defaultMessage: `Token usage history time range`,
          id: `settings.usage.billing.tokens.history.periodLabel`,
        },
        {
          defaultMessage: `Track token usage over time`,
          id: `settings.usage.billing.tokens.history.subtitle`,
        },
        {
          defaultMessage: `Track token usage over time. Updated {date}`,
          id: `settings.usage.billing.tokens.history.subtitle.updated`,
        },
        {
          defaultMessage: `Token usage history`,
          id: `settings.usage.billing.tokens.history.title`,
        },
        {
          defaultMessage: `Output`,
          id: `settings.usage.billing.tokens.output`,
        },
        {
          defaultMessage: `Total tokens`,
          id: `settings.usage.billing.tokens.personalChartLabel`,
        },
        {
          defaultMessage: `Total tokens`,
          id: `settings.usage.billing.tokens.personalTitle`,
        },
        {
          defaultMessage: `Tokens used`,
          id: `settings.usage.billing.tokens.title`,
        },
        {
          defaultMessage: `Uncached input`,
          id: `settings.usage.billing.tokens.uncachedInput`,
        },
        {
          defaultMessage: `{breakdown, select, model {By model} surface {By surface} other {By model}}`,
          id: `settings.usage.billing.turns.breakdown`,
        },
        {
          defaultMessage: `Group turns by model or surface`,
          id: `settings.usage.billing.turns.breakdownLabel`,
        },
        {
          defaultMessage: `No turns during this period`,
          id: `settings.usage.billing.turns.empty`,
        },
        {
          defaultMessage: `Turns and lines of code time range`,
          id: `settings.usage.billing.turns.periodLabel`,
        },
        {
          defaultMessage: `{surface, select, desktop {Desktop} cli {CLI} vscode {Extension} web {Codex Cloud} workWeb {Work Web} mobile {Mobile} codeReview {Code review} other {Other}}`,
          id: `settings.usage.billing.turns.surface`,
        },
        { defaultMessage: `Turns`, id: `settings.usage.billing.turns.title` },
        {
          defaultMessage: `Usage data is approximate and may be delayed by up to 6 hours`,
          id: `settings.usage.daily.subtitle`,
        },
        {
          defaultMessage: `Chat`,
          id: `settings.usage.topConsumingChats.chatColumn`,
        },
        {
          defaultMessage: `Credits used`,
          id: `settings.usage.topConsumingChats.creditsColumn`,
        },
        {
          defaultMessage: `No thread activity during this period`,
          id: `settings.usage.topConsumingChats.empty`,
        },
        {
          defaultMessage: `Could not load task usage`,
          id: `settings.usage.topConsumingChats.error`,
        },
        {
          defaultMessage: `Est. $ spent`,
          id: `settings.usage.topConsumingChats.estimatedSpendColumn`,
        },
        {
          defaultMessage: `Loading task usage…`,
          id: `settings.usage.topConsumingChats.loading`,
        },
        {
          defaultMessage: `Spent`,
          id: `settings.usage.topConsumingChats.nativeSpendColumn`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.usage.topConsumingChats.retry`,
        },
        {
          defaultMessage: `See less`,
          id: `settings.usage.topConsumingChats.seeLess`,
        },
        {
          defaultMessage: `See more`,
          id: `settings.usage.topConsumingChats.seeMore`,
        },
        {
          defaultMessage: `Work and Codex chats active in the last 30 days ranked by lifetime credits`,
          id: `settings.usage.topConsumingChats.subtitle`,
        },
        {
          defaultMessage: `Top chats`,
          id: `settings.usage.topConsumingChats.title`,
        },
        {
          defaultMessage: `Untitled task`,
          id: `settings.usage.topConsumingChats.untitled`,
        },
        {
          defaultMessage: `Work and Codex chats active in the last 30 days ranked by lifetime spend`,
          id: `settings.usage.topConsumingChats.usdSubtitle`,
        },
      ],
      appearance: [
        {
          defaultMessage: `Use the full page width, just for you`,
          id: `codex.space.page.settings.fullWidth.description`,
        },
        {
          defaultMessage: `Full width pages`,
          id: `codex.space.page.settings.fullWidth.label`,
        },
        {
          defaultMessage: `Unable to save view settings`,
          id: `codex.space.page.settings.fullWidth.saveError`,
        },
        { defaultMessage: `Codex`, id: `settings-search.literal.01bb61507800` },
        {
          defaultMessage: `Gruvbox`,
          id: `settings-search.literal.0ee244bb2795`,
        },
        { defaultMessage: `Xcode`, id: `settings-search.literal.136dac9a4522` },
        {
          defaultMessage: `Lobster`,
          id: `settings-search.literal.254f78829aed`,
        },
        {
          defaultMessage: `Dracula`,
          id: `settings-search.literal.2d0a2d086fa4`,
        },
        {
          defaultMessage: `Temple`,
          id: `settings-search.literal.3d8d7f01ae50`,
        },
        {
          defaultMessage: `Matrix`,
          id: `settings-search.literal.50afc7f96245`,
        },
        { defaultMessage: `One`, id: `settings-search.literal.5eece9bd058b` },
        {
          defaultMessage: `Notion`,
          id: `settings-search.literal.63770f191e67`,
        },
        {
          defaultMessage: `Everforest`,
          id: `settings-search.literal.69e829420ea0`,
        },
        {
          defaultMessage: `Oscurange`,
          id: `settings-search.literal.6ae3199d7ee9`,
        },
        {
          defaultMessage: `Vercel`,
          id: `settings-search.literal.6d9d22e9a60f`,
        },
        {
          defaultMessage: `Rose Pine`,
          id: `settings-search.literal.706bcc106648`,
        },
        {
          defaultMessage: `Monokai`,
          id: `settings-search.literal.755c7ae5674c`,
        },
        {
          defaultMessage: `GitHub`,
          id: `settings-search.literal.81ca4d4922cc`,
        },
        { defaultMessage: `Nord`, id: `settings-search.literal.8a537a356ef8` },
        { defaultMessage: `Ayu`, id: `settings-search.literal.910c3db112fa` },
        {
          defaultMessage: `Catppuccin`,
          id: `settings-search.literal.93a0e9c42f6c`,
        },
        {
          defaultMessage: `Absolutely`,
          id: `settings-search.literal.9aa32edff91d`,
        },
        {
          defaultMessage: `Solarized`,
          id: `settings-search.literal.ab1128608cb4`,
        },
        {
          defaultMessage: `Material`,
          id: `settings-search.literal.aded1c0cc3f2`,
        },
        {
          defaultMessage: `Night Owl`,
          id: `settings-search.literal.b09bfb4b8af9`,
        },
        {
          defaultMessage: `VS Code Plus`,
          id: `settings-search.literal.b22f1690f745`,
        },
        { defaultMessage: `Proof`, id: `settings-search.literal.b993d6990fcd` },
        {
          defaultMessage: `Raycast`,
          id: `settings-search.literal.c27d02cb1f6a`,
        },
        {
          defaultMessage: `Tokyo Night`,
          id: `settings-search.literal.c3c180ef27f3`,
        },
        {
          defaultMessage: `Sentry`,
          id: `settings-search.literal.e8ca8925746a`,
        },
        {
          defaultMessage: `Linear`,
          id: `settings-search.literal.ea5ec8799138`,
        },
        { defaultMessage: `OG`, id: `settings-search.literal.f34b9f94aa19` },
        { defaultMessage: `Advanced`, id: `settings.appearance.advanced` },
        {
          defaultMessage: `Black`,
          id: `settings.appearance.chatGptAccent.black`,
        },
        {
          defaultMessage: `Blue`,
          id: `settings.appearance.chatGptAccent.blue`,
        },
        {
          defaultMessage: `Custom`,
          id: `settings.appearance.chatGptAccent.custom`,
        },
        {
          defaultMessage: `Dark custom accent color`,
          id: `settings.appearance.chatGptAccent.darkCustom`,
        },
        {
          defaultMessage: `Default`,
          id: `settings.appearance.chatGptAccent.default`,
        },
        {
          defaultMessage: `Green`,
          id: `settings.appearance.chatGptAccent.green`,
        },
        {
          defaultMessage: `Light custom accent color`,
          id: `settings.appearance.chatGptAccent.lightCustom`,
        },
        {
          defaultMessage: `Orange`,
          id: `settings.appearance.chatGptAccent.orange`,
        },
        {
          defaultMessage: `Pink`,
          id: `settings.appearance.chatGptAccent.pink`,
        },
        {
          defaultMessage: `Purple`,
          id: `settings.appearance.chatGptAccent.purple`,
        },
        {
          defaultMessage: `Could not update accent color`,
          id: `settings.appearance.chatGptAccent.updateError`,
        },
        {
          defaultMessage: `White`,
          id: `settings.appearance.chatGptAccent.white`,
        },
        {
          defaultMessage: `Yellow`,
          id: `settings.appearance.chatGptAccent.yellow`,
        },
        {
          defaultMessage: `Same as UI font`,
          id: `settings.appearance.contentFont.sameAsUi`,
        },
        { defaultMessage: `Font`, id: `settings.appearance.fontFamily.short` },
        { defaultMessage: `Mode`, id: `settings.appearance.mode` },
        {
          defaultMessage: `Content font size`,
          id: `settings.appearance.pages.fontSize.ariaLabel`,
        },
        {
          defaultMessage: `Adjust the base size used for pages`,
          id: `settings.appearance.pages.fontSize.description`,
        },
        {
          defaultMessage: `Content font size`,
          id: `settings.appearance.pages.fontSize.label`,
        },
        {
          defaultMessage: `px`,
          id: `settings.appearance.pages.fontSize.units`,
        },
        {
          defaultMessage: `Automatically format quotes, dashes, ellipses, arrows, and math symbols as you type`,
          id: `settings.appearance.pages.smartPunctuation.description`,
        },
        {
          defaultMessage: `Smart punctuation`,
          id: `settings.appearance.pages.smartPunctuation.label`,
        },
        {
          defaultMessage: `Separate light and dark modes`,
          id: `settings.appearance.separateModes`,
        },
        {
          defaultMessage: `Choose a theme, colors, and font for each`,
          id: `settings.appearance.separateModes.description`,
        },
        {
          defaultMessage: `Adjust the base size used for ChatGPT`,
          id: `settings.appearance.uiFontSize.description`,
        },
        {
          defaultMessage: `UI font style`,
          id: `settings.appearance.uiFontStyle.short`,
        },
        {
          defaultMessage: `Visual style`,
          id: `settings.appearance.visualStyle`,
        },
        {
          defaultMessage: `{variant} accent color`,
          id: `settings.general.appearance.chromeTheme.accent`,
        },
        {
          defaultMessage: `Accent`,
          id: `settings.general.appearance.chromeTheme.accent.short`,
        },
        {
          defaultMessage: `{variant} code font`,
          id: `settings.general.appearance.chromeTheme.codeFontFamily`,
        },
        {
          defaultMessage: `Code font`,
          id: `settings.general.appearance.chromeTheme.codeFontFamily.short`,
        },
        {
          defaultMessage: `{variant} code font style`,
          id: `settings.general.appearance.chromeTheme.codeFontStyle`,
        },
        {
          defaultMessage: `{variant} content font`,
          id: `settings.general.appearance.chromeTheme.contentFontFamily`,
        },
        {
          defaultMessage: `Content font`,
          id: `settings.general.appearance.chromeTheme.contentFontFamily.short`,
        },
        {
          defaultMessage: `{variant} content font style`,
          id: `settings.general.appearance.chromeTheme.contentFontStyle`,
        },
        {
          defaultMessage: `{variant} contrast`,
          id: `settings.general.appearance.chromeTheme.contrast`,
        },
        {
          defaultMessage: `Contrast`,
          id: `settings.general.appearance.chromeTheme.contrast.short`,
        },
        {
          defaultMessage: `Use custom font value`,
          id: `settings.general.appearance.chromeTheme.customFontValue`,
        },
        {
          defaultMessage: `Copy {variant} theme`,
          id: `settings.general.appearance.chromeTheme.export.ariaLabel`,
        },
        {
          defaultMessage: `{variant} theme copied`,
          id: `settings.general.appearance.chromeTheme.export.success`,
        },
        {
          defaultMessage: `Import {variant} theme`,
          id: `settings.general.appearance.chromeTheme.import.ariaLabel`,
        },
        {
          defaultMessage: `{variant} theme share string`,
          id: `settings.general.appearance.chromeTheme.import.dialog.ariaLabel`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.general.appearance.chromeTheme.import.dialog.cancel`,
        },
        {
          defaultMessage: `Import theme`,
          id: `settings.general.appearance.chromeTheme.import.dialog.submit`,
        },
        {
          defaultMessage: `Import theme`,
          id: `settings.general.appearance.chromeTheme.import.dialog.title`,
        },
        {
          defaultMessage: `Couldn’t import {variant} theme`,
          id: `settings.general.appearance.chromeTheme.import.error`,
        },
        {
          defaultMessage: `{variant} theme imported`,
          id: `settings.general.appearance.chromeTheme.import.success`,
        },
        {
          defaultMessage: `{variant} ink color`,
          id: `settings.general.appearance.chromeTheme.ink`,
        },
        {
          defaultMessage: `Foreground`,
          id: `settings.general.appearance.chromeTheme.ink.short`,
        },
        {
          defaultMessage: `Regular`,
          id: `settings.general.appearance.chromeTheme.regularFontStyle`,
        },
        {
          defaultMessage: `{variant} background color`,
          id: `settings.general.appearance.chromeTheme.surface`,
        },
        {
          defaultMessage: `Background`,
          id: `settings.general.appearance.chromeTheme.surface.short`,
        },
        {
          defaultMessage: `System`,
          id: `settings.general.appearance.chromeTheme.systemFont`,
        },
        {
          defaultMessage: `{variant} translucent sidebar`,
          id: `settings.general.appearance.chromeTheme.translucentSidebar`,
        },
        {
          defaultMessage: `Translucent sidebar`,
          id: `settings.general.appearance.chromeTheme.translucentSidebar.short`,
        },
        {
          defaultMessage: `{variant} UI font`,
          id: `settings.general.appearance.chromeTheme.uiFontFamily`,
        },
        {
          defaultMessage: `UI font`,
          id: `settings.general.appearance.chromeTheme.uiFontFamily.short`,
        },
        {
          defaultMessage: `{variant} UI font style`,
          id: `settings.general.appearance.chromeTheme.uiFontStyle`,
        },
        {
          defaultMessage: `Code font size`,
          id: `settings.general.appearance.codeFontSize`,
        },
        {
          defaultMessage: `Code font size`,
          id: `settings.general.appearance.codeFontSize.row`,
        },
        {
          defaultMessage: `Adjust the base size used for code across chats and diffs`,
          id: `settings.general.appearance.codeFontSize.row.description`,
        },
        {
          defaultMessage: `px`,
          id: `settings.general.appearance.codeFontSize.units`,
        },
        {
          defaultMessage: `{variant} code theme`,
          id: `settings.general.appearance.codeTheme`,
        },
        {
          defaultMessage: `ChatGPT`,
          id: `settings.general.appearance.codeTheme.chatgpt`,
        },
        {
          defaultMessage: `Codex themes`,
          id: `settings.general.appearance.codeTheme.codexThemes`,
        },
        {
          defaultMessage: `Aa`,
          id: `settings.general.appearance.codeTheme.previewGlyph`,
        },
        {
          defaultMessage: `Dark theme`,
          id: `settings.general.appearance.darkChromeTheme`,
        },
        {
          defaultMessage: `Color`,
          id: `settings.general.appearance.diffMarkerStyle.color`,
        },
        {
          defaultMessage: `Color diff markers`,
          id: `settings.general.appearance.diffMarkerStyle.color.ariaLabel`,
        },
        {
          defaultMessage: `Show changes using colors or +/− markers`,
          id: `settings.general.appearance.diffMarkerStyle.description`,
        },
        {
          defaultMessage: `Diff markers`,
          id: `settings.general.appearance.diffMarkerStyle.label`,
        },
        {
          defaultMessage: `+/-`,
          id: `settings.general.appearance.diffMarkerStyle.symbols`,
        },
        {
          defaultMessage: `Plus / minus diff markers`,
          id: `settings.general.appearance.diffMarkerStyle.symbols.ariaLabel`,
        },
        {
          defaultMessage: `Use ChatGPT Dock icon`,
          id: `settings.general.appearance.dockIcon.chatGPT.ariaLabel`,
        },
        {
          defaultMessage: `Use Codex Dock icon`,
          id: `settings.general.appearance.dockIcon.codex.ariaLabel`,
        },
        {
          defaultMessage: `Dock icon`,
          id: `settings.general.appearance.dockIcon.label`,
        },
        {
          defaultMessage: `Choose the icon the app will use in the dock`,
          id: `settings.general.appearance.dockIcon.row.description`,
        },
        {
          defaultMessage: `Use Space Dock icon`,
          id: `settings.general.appearance.dockIcon.space.ariaLabel`,
        },
        {
          defaultMessage: `Use native macOS font anti-aliasing`,
          id: `settings.general.appearance.fontSmoothing.description`,
        },
        {
          defaultMessage: `Font smoothing`,
          id: `settings.general.appearance.fontSmoothing.label`,
        },
        {
          defaultMessage: `Light theme`,
          id: `settings.general.appearance.lightChromeTheme`,
        },
        {
          defaultMessage: `Reduce animations or match your system`,
          id: `settings.general.appearance.reducedMotion.description`,
        },
        {
          defaultMessage: `Reduce motion`,
          id: `settings.general.appearance.reducedMotion.label`,
        },
        {
          defaultMessage: `Off`,
          id: `settings.general.appearance.reducedMotion.off`,
        },
        {
          defaultMessage: `On`,
          id: `settings.general.appearance.reducedMotion.on`,
        },
        {
          defaultMessage: `System`,
          id: `settings.general.appearance.reducedMotion.system`,
        },
        {
          defaultMessage: `Sans font size`,
          id: `settings.general.appearance.sansFontSize`,
        },
        {
          defaultMessage: `UI font size`,
          id: `settings.general.appearance.sansFontSize.row`,
        },
        {
          defaultMessage: `px`,
          id: `settings.general.appearance.sansFontSize.units`,
        },
        { defaultMessage: `Theme`, id: `settings.general.appearance.theme` },
        {
          defaultMessage: `Dark`,
          id: `settings.general.appearance.theme.dark`,
        },
        {
          defaultMessage: `Light`,
          id: `settings.general.appearance.theme.light`,
        },
        {
          defaultMessage: `System`,
          id: `settings.general.appearance.theme.system`,
        },
        {
          defaultMessage: `Change the cursor to a pointer when hovering over interactive elements`,
          id: `settings.general.appearance.usePointerCursors.description`,
        },
        {
          defaultMessage: `Use pointer cursors`,
          id: `settings.general.appearance.usePointerCursors.label`,
        },
      ],
      appshots: [
        {
          defaultMessage: `Press both ⌘ keys simultaneously`,
          id: `settings.appshotHotkey.description.command`,
        },
        {
          defaultMessage: `Press both ⌥ keys simultaneously`,
          id: `settings.appshotHotkey.description.option`,
        },
        {
          defaultMessage: `Press both ⇧ keys simultaneously`,
          id: `settings.appshotHotkey.description.shift`,
        },
        {
          defaultMessage: `Press both Alt keys simultaneously`,
          id: `settings.appshotHotkey.description.windowsAlt`,
        },
        {
          defaultMessage: `Press both Shift keys simultaneously`,
          id: `settings.appshotHotkey.description.windowsShift`,
        },
        { defaultMessage: `Hotkey`, id: `settings.appshotHotkey.label` },
        { defaultMessage: `None`, id: `settings.appshotHotkey.none` },
        {
          defaultMessage: `Alt + Alt`,
          id: `settings.appshotHotkey.option.windowsAlt`,
        },
        {
          defaultMessage: `Shift + Shift`,
          id: `settings.appshotHotkey.option.windowsShift`,
        },
        {
          defaultMessage: `When Mini isn’t visible, Appshots follow Automatic routing`,
          id: `settings.appshots.alwaysSendToMini.description`,
        },
        {
          defaultMessage: `Use Mini when visible`,
          id: `settings.appshots.alwaysSendToMini.label`,
        },
        {
          defaultMessage: `Appshots walkthrough video`,
          id: `settings.appshots.demoVideo.label`,
        },
        {
          defaultMessage: `Automatic`,
          id: `settings.appshots.destination.automatic`,
        },
        {
          defaultMessage: `Uses the current chat if used recently, otherwise starts a new chat`,
          id: `settings.appshots.destination.automatic.description`,
        },
        {
          defaultMessage: `Uses the current chat if used recently, otherwise starts a new chat. In Mini, always starts a new chat`,
          id: `settings.appshots.destination.automatic.description.mini`,
        },
        {
          defaultMessage: `Choose where appshots go when you use the hotkey`,
          id: `settings.appshots.destination.description`,
        },
        {
          defaultMessage: `Appshot destination`,
          id: `settings.appshots.destination.label`,
        },
        {
          defaultMessage: `Current chat`,
          id: `settings.appshots.destination.lastChat`,
        },
        {
          defaultMessage: `Always use the current chat`,
          id: `settings.appshots.destination.lastChat.description`,
        },
        {
          defaultMessage: `New chat`,
          id: `settings.appshots.destination.newChat`,
        },
        {
          defaultMessage: `Always start a new chat`,
          id: `settings.appshots.destination.newChat.description`,
        },
        {
          defaultMessage: `Appshots include visual and text content, including text scrolled offscreen`,
          id: `settings.appshots.hero.description`,
        },
        {
          defaultMessage: `Take an appshot to show ChatGPT your frontmost window`,
          id: `settings.appshots.hero.title`,
        },
        {
          defaultMessage: `Play appshot sound effect`,
          id: `settings.appshots.soundEffect.ariaLabel`,
        },
        {
          defaultMessage: `Play sound effect`,
          id: `settings.appshots.soundEffect.label`,
        },
      ],
      billing: [
        {
          defaultMessage: `You've got {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}. Your discounted plan renews on {hasDate, select, true {{date}} other {Not available}}.`,
          id: `settings.consumerBilling.activeDiscount.numberedTiers`,
        },
        {
          defaultMessage: `Add new`,
          id: `settings.consumerBilling.addPaymentMethod`,
        },
        {
          defaultMessage: `{offer, select, keep_saving {Keep saving} other {View offer}}`,
          id: `settings.consumerBilling.annualOfferAction`,
        },
        {
          defaultMessage: `{offer, select, annual_offer {Save {amount}/year with annual billing} other {Annual billing saves you {amount}/year}}`,
          id: `settings.consumerBilling.annualSavings`,
        },
        {
          defaultMessage: `This card can’t be removed because it’s selected for auto-reload`,
          id: `settings.consumerBilling.autoReloadRemovalHelp`,
        },
        {
          defaultMessage: `Use another payment method if your default payment method fails`,
          id: `settings.consumerBilling.backupDescription`,
        },
        {
          defaultMessage: `Backup payment methods`,
          id: `settings.consumerBilling.backupMethods`,
        },
        {
          defaultMessage: `Unable to update backup payment methods setting. Please try again.`,
          id: `settings.consumerBilling.backupPaymentMethodsError`,
        },
        {
          defaultMessage: `Billing address`,
          id: `settings.consumerBilling.billingAddress`,
        },
        {
          defaultMessage: `Billing email`,
          id: `settings.consumerBilling.billingEmail`,
        },
        { defaultMessage: `Name`, id: `settings.consumerBilling.billingName` },
        {
          defaultMessage: `Billing schedule options`,
          id: `settings.consumerBilling.cadenceActionsLabel`,
        },
        {
          defaultMessage: `{period, select, yearly {Annual} other {Monthly}}`,
          id: `settings.consumerBilling.cadenceBadge`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.consumerBilling.cancelPlanButton`,
        },
        {
          defaultMessage: `If you cancel, you'll keep full access to your plan features until the end of your billing period`,
          id: `settings.consumerBilling.cancelPlanDescription`,
        },
        {
          defaultMessage: `Cancel plan`,
          id: `settings.consumerBilling.cancelPlanTitle`,
        },
        {
          defaultMessage: `Default`,
          id: `settings.consumerBilling.defaultCard`,
        },
        {
          defaultMessage: `You've got {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}. Your plan renews (at {price}/{period, select, yearly {year} other {month}}) on {hasDate, select, true {{date}} other {Not available}}.`,
          id: `settings.consumerBilling.discountEndingAtRenewal.numberedTiers`,
        },
        {
          defaultMessage: `Edit billing information`,
          id: `settings.consumerBilling.editBillingInformation`,
        },
        { defaultMessage: `Edit`, id: `settings.consumerBilling.editCard` },
        {
          defaultMessage: `Edit`,
          id: `settings.consumerBilling.editInformation`,
        },
        {
          defaultMessage: `Expired`,
          id: `settings.consumerBilling.expiredCard`,
        },
        {
          defaultMessage: `Intelligence for everyday tasks`,
          id: `settings.consumerBilling.freePlanSubtitle`,
        },
        {
          defaultMessage: `Your {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}} discount will apply in {numPeriods, plural, one {the next billing period} other {# billing periods}}`,
          id: `settings.consumerBilling.futureDiscount.numberedTiers`,
        },
        {
          defaultMessage: `Billing information`,
          id: `settings.consumerBilling.information`,
        },
        {
          defaultMessage: `Unable to load billing information. Please try again.`,
          id: `settings.consumerBilling.loadError`,
        },
        {
          defaultMessage: `Loading billing information`,
          id: `settings.consumerBilling.loadingBillingInformation`,
        },
        {
          defaultMessage: `Loading payment methods`,
          id: `settings.consumerBilling.loadingPaymentMethods`,
        },
        {
          defaultMessage: `Unable to load payment methods. Please try again.`,
          id: `settings.consumerBilling.loadPaymentMethodsError`,
        },
        {
          defaultMessage: `Manage auto-reload`,
          id: `settings.consumerBilling.manageAutoReload`,
        },
        {
          defaultMessage: `Manage billing schedule`,
          id: `settings.consumerBilling.manageCadence`,
        },
        {
          defaultMessage: `No payment methods available`,
          id: `settings.consumerBilling.noPaymentMethods`,
        },
        {
          defaultMessage: `Your paid plan will downgrade to ChatGPT free on {date}`,
          id: `settings.consumerBilling.paidPlanScheduledCancellation`,
        },
        {
          defaultMessage: `Open payment method actions`,
          id: `settings.consumerBilling.paymentActions`,
        },
        {
          defaultMessage: `This card is already saved`,
          id: `settings.consumerBilling.paymentMethodAlreadySaved`,
        },
        {
          defaultMessage: `Payment methods`,
          id: `settings.consumerBilling.paymentMethods`,
        },
        {
          defaultMessage: `There may be an issue with your payment. Check your billing details.`,
          id: `settings.consumerBilling.paymentStatusUnconfirmed`,
        },
        {
          defaultMessage: `{action, select, external_manage {Manage} renew {Renew plan} upgrade {{compare, select, true {Compare plans} other {Upgrade}}} change {{compare, select, true {Compare plans} other {Change plan}}} other {{compare, select, true {Compare plans} other {View plans}}}}`,
          id: `settings.consumerBilling.planAction.genericRenewal`,
        },
        {
          defaultMessage: `Your plan auto-renews on {hasDate, select, true {{date}} other {Not available}}`,
          id: `settings.consumerBilling.planAutoRenewal`,
        },
        {
          defaultMessage: `Your plan is canceled and won't renew. You'll continue to have access to ChatGPT {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}} until {date}`,
          id: `settings.consumerBilling.planCanceledWithAccess.numberedTiers`,
        },
        {
          defaultMessage: `Your plan will expire on {date}`,
          id: `settings.consumerBilling.planExpires`,
        },
        {
          defaultMessage: `ChatGPT {plan, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}`,
          id: `settings.consumerBilling.planName.numberedTiers`,
        },
        {
          defaultMessage: `Redeem gift card`,
          id: `settings.consumerBilling.redeem`,
        },
        { defaultMessage: `Remove`, id: `settings.consumerBilling.removeCard` },
        {
          defaultMessage: `Unable to remove payment method. Please try again.`,
          id: `settings.consumerBilling.removePaymentMethodError`,
        },
        { defaultMessage: `Retry`, id: `settings.consumerBilling.retry` },
        {
          defaultMessage: `Retry`,
          id: `settings.consumerBilling.retryRemovalProtection`,
        },
        { defaultMessage: `Save`, id: `settings.consumerBilling.save` },
        {
          defaultMessage: `Unable to save billing information. Please try again.`,
          id: `settings.consumerBilling.saveInformationError`,
        },
        {
          defaultMessage: `Changes to {period, select, yearly {annual} other {monthly}} billing on {date}`,
          id: `settings.consumerBilling.scheduledBillingCadence`,
        },
        {
          defaultMessage: `Your plan changes to {plan, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}} on {date}`,
          id: `settings.consumerBilling.scheduledPlanChange.numberedTiers`,
        },
        {
          defaultMessage: `Set as default`,
          id: `settings.consumerBilling.setDefault`,
        },
        {
          defaultMessage: `Unable to set default payment method. Please try again.`,
          id: `settings.consumerBilling.setDefaultPaymentMethodError`,
        },
        {
          defaultMessage: `Your free student plan continues until {date}`,
          id: `settings.consumerBilling.studentPlanEnd`,
        },
        { defaultMessage: `Tax ID`, id: `settings.consumerBilling.taxId` },
        {
          defaultMessage: `{type} · {value}`,
          id: `settings.consumerBilling.taxIdValue`,
        },
        {
          defaultMessage: `Actions`,
          id: `settings.consumerBilling.transactionActions`,
        },
        { defaultMessage: `Back`, id: `settingsModal.back` },
        { defaultMessage: `Draft`, id: `settingsModal.invoiceStatusDraft` },
        { defaultMessage: `Due`, id: `settingsModal.invoiceStatusDue` },
        { defaultMessage: `Paid`, id: `settingsModal.invoiceStatusPaid` },
        {
          defaultMessage: `Failed`,
          id: `settingsModal.invoiceStatusUncollectible`,
        },
        { defaultMessage: `Void`, id: `settingsModal.invoiceStatusVoid` },
        {
          defaultMessage: `Open invoice from {createdDate, date, long}`,
          id: `settingsModal.openInvoiceLinkAriaLabel`,
        },
        {
          defaultMessage: `Amount`,
          id: `settingsModal.transactionHistory.amountHeader`,
        },
        {
          defaultMessage: `Date`,
          id: `settingsModal.transactionHistory.dateHeader`,
        },
        {
          defaultMessage: `No transactions available`,
          id: `settingsModal.transactionHistory.empty`,
        },
        {
          defaultMessage: `Unable to load transactions. Please try again.`,
          id: `settingsModal.transactionHistory.loadError`,
        },
        {
          defaultMessage: `Loading transactions`,
          id: `settingsModal.transactionHistory.loading`,
        },
        {
          defaultMessage: `Next`,
          id: `settingsModal.transactionHistory.pagination.next`,
        },
        {
          defaultMessage: `Previous`,
          id: `settingsModal.transactionHistory.pagination.previous`,
        },
        {
          defaultMessage: `Seat change`,
          id: `settingsModal.transactionHistory.product.additionalBusinessSeats`,
        },
        {
          defaultMessage: `Business plan`,
          id: `settingsModal.transactionHistory.product.businessPlan`,
        },
        {
          defaultMessage: `ChatGPT Go`,
          id: `settingsModal.transactionHistory.product.chatGptGo`,
        },
        {
          defaultMessage: `ChatGPT Plus`,
          id: `settingsModal.transactionHistory.product.chatGptPlus`,
        },
        {
          defaultMessage: `ChatGPT {plan, select, prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}`,
          id: `settingsModal.transactionHistory.product.chatGptProNumberedTier`,
        },
        {
          defaultMessage: `Credits`,
          id: `settingsModal.transactionHistory.product.credits`,
        },
        {
          defaultMessage: `Credits auto-reload`,
          id: `settingsModal.transactionHistory.product.creditsAutoReload`,
        },
        {
          defaultMessage: `Gift card`,
          id: `settingsModal.transactionHistory.product.giftCard`,
        },
        {
          defaultMessage: `Gifted credits`,
          id: `settingsModal.transactionHistory.product.giftedCredits`,
        },
        {
          defaultMessage: `Invoice`,
          id: `settingsModal.transactionHistory.product.invoice`,
        },
        {
          defaultMessage: `Premium {quantityDelta}`,
          id: `settingsModal.transactionHistory.product.premiumSeatQuantityDelta`,
        },
        {
          defaultMessage: `Standard {quantityDelta}`,
          id: `settingsModal.transactionHistory.product.standardSeatQuantityDelta`,
        },
        {
          defaultMessage: `Adjustment`,
          id: `settingsModal.transactionHistory.product.walletAdjustment`,
        },
        {
          defaultMessage: `A change to your account balance, such as a refund, credit, or billing correction`,
          id: `settingsModal.transactionHistory.product.walletAdjustment.tooltip`,
        },
        {
          defaultMessage: `More information about this adjustment`,
          id: `settingsModal.transactionHistory.product.walletAdjustment.tooltipTrigger`,
        },
        {
          defaultMessage: `Credit`,
          id: `settingsModal.transactionHistory.status.credit`,
        },
        {
          defaultMessage: `Debit`,
          id: `settingsModal.transactionHistory.status.debit`,
        },
        {
          defaultMessage: `Status`,
          id: `settingsModal.transactionHistory.statusHeader`,
        },
        {
          defaultMessage: `Transaction history`,
          id: `settingsModal.transactionHistory.title`,
        },
        {
          defaultMessage: `Type`,
          id: `settingsModal.transactionHistory.typeHeader`,
        },
        {
          defaultMessage: `View all`,
          id: `settingsModal.transactionHistory.viewAll`,
        },
        {
          defaultMessage: `Your balance will be applied automatically to eligible payments, including ChatGPT subscriptions and credit purchases.`,
          id: `settingsModal.walletBalance.description.v2`,
        },
        {
          defaultMessage: `Balance includes redeemed OpenAI gift cards and other account credits, like billing adjustments. <helpCenterLink>Learn more</helpCenterLink>`,
          id: `settingsModal.walletBalance.fundingHelp`,
        },
        {
          defaultMessage: `Loading balance…`,
          id: `settingsModal.walletBalance.loading`,
        },
        {
          defaultMessage: `Balance`,
          id: `settingsModal.walletBalance.title.v2`,
        },
        {
          defaultMessage: `Not available`,
          id: `settingsModal.walletBalance.unavailable`,
        },
      ],
      "browser-use": [
        {
          defaultMessage: `Always ask`,
          id: `settings.browserUse.approval.alwaysAsk.label`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.browserUse.approval.neverAsk.label`,
        },
        {
          defaultMessage: `Unable to save approval setting`,
          id: `settings.browserUse.approval.saveError`,
        },
        {
          defaultMessage: `Autofill and passwords`,
          id: `settings.browserUse.autofillAndPasswords.title`,
        },
        {
          defaultMessage: `Always include`,
          id: `settings.browserUse.browser.annotationScreenshots.always.label`,
        },
        {
          defaultMessage: `Screenshots help ChatGPT better understand and address comments, but increase plan usage`,
          id: `settings.browserUse.browser.annotationScreenshots.description`,
        },
        {
          defaultMessage: `Annotation screenshots`,
          id: `settings.browserUse.browser.annotationScreenshots.label`,
        },
        {
          defaultMessage: `Only on drag selection`,
          id: `settings.browserUse.browser.annotationScreenshots.necessary.label`,
        },
        {
          defaultMessage: `Browsing data cleared`,
          id: `settings.browserUse.browser.browsingDataCleared`,
        },
        {
          defaultMessage: `Cached images and files`,
          id: `settings.browserUse.browser.cache.label`,
        },
        {
          defaultMessage: `Browser cache cleared`,
          id: `settings.browserUse.browser.cacheCleared`,
        },
        {
          defaultMessage: `Clear all browsing data`,
          id: `settings.browserUse.browser.clearBrowsingData`,
        },
        {
          defaultMessage: `Clear browsing history, site data, cache, and download history from the in-app browser`,
          id: `settings.browserUse.browser.clearBrowsingData.description`,
        },
        {
          defaultMessage: `Browsing data`,
          id: `settings.browserUse.browser.clearBrowsingData.label`,
        },
        {
          defaultMessage: `Unable to clear browsing data`,
          id: `settings.browserUse.browser.clearBrowsingDataError`,
        },
        {
          defaultMessage: `Delete cached images and files`,
          id: `settings.browserUse.browser.clearCache`,
        },
        {
          defaultMessage: `Unable to clear browser cache`,
          id: `settings.browserUse.browser.clearCacheError`,
        },
        {
          defaultMessage: `Delete cookies`,
          id: `settings.browserUse.browser.clearCookies`,
        },
        {
          defaultMessage: `Unable to clear browser cookies`,
          id: `settings.browserUse.browser.clearCookiesError`,
        },
        {
          defaultMessage: `Delete download history`,
          id: `settings.browserUse.browser.clearDownloads`,
        },
        {
          defaultMessage: `Unable to clear browser download history`,
          id: `settings.browserUse.browser.clearDownloadsError`,
        },
        {
          defaultMessage: `Delete browsing history`,
          id: `settings.browserUse.browser.clearHistory`,
        },
        {
          defaultMessage: `Unable to clear browser history`,
          id: `settings.browserUse.browser.clearHistoryError`,
        },
        {
          defaultMessage: `Delete site data`,
          id: `settings.browserUse.browser.clearSiteData`,
        },
        {
          defaultMessage: `Unable to clear browser site data`,
          id: `settings.browserUse.browser.clearSiteDataError`,
        },
        {
          defaultMessage: `Cookies`,
          id: `settings.browserUse.browser.cookies.label`,
        },
        {
          defaultMessage: `Browser cookies cleared`,
          id: `settings.browserUse.browser.cookiesCleared`,
        },
        {
          defaultMessage: `Download history`,
          id: `settings.browserUse.browser.downloads.label`,
        },
        {
          defaultMessage: `Browser download history cleared`,
          id: `settings.browserUse.browser.downloadsCleared`,
        },
        {
          defaultMessage: `Hide individual browsing data options`,
          id: `settings.browserUse.browser.hideClearOptions`,
        },
        {
          defaultMessage: `Browsing history`,
          id: `settings.browserUse.browser.history.label`,
        },
        {
          defaultMessage: `Browser history cleared`,
          id: `settings.browserUse.browser.historyCleared`,
        },
        {
          defaultMessage: `Clear browsing data`,
          id: `settings.browserUse.browser.openClearBrowsingData`,
        },
        {
          defaultMessage: `Show individual browsing data options`,
          id: `settings.browserUse.browser.showClearOptions`,
        },
        {
          defaultMessage: `Site data`,
          id: `settings.browserUse.browser.siteData.label`,
        },
        {
          defaultMessage: `Browser site data cleared`,
          id: `settings.browserUse.browser.siteDataCleared`,
        },
        {
          defaultMessage: `Browser`,
          id: `settings.browserUse.browserSettings.breadcrumb.browser`,
        },
        {
          defaultMessage: `Settings`,
          id: `settings.browserUse.browserSettings.breadcrumb.settings`,
        },
        {
          defaultMessage: `Site settings`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings`,
        },
        {
          defaultMessage: `Intrusive ads`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.ads`,
        },
        {
          defaultMessage: `Automatic downloads`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.automaticDownloads`,
        },
        {
          defaultMessage: `Background sync`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.backgroundSync`,
        },
        {
          defaultMessage: `Camera`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.camera`,
        },
        {
          defaultMessage: `Clipboard`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.clipboard`,
        },
        {
          defaultMessage: `Third-party cookies`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.cookies`,
        },
        {
          defaultMessage: `Embedded content`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.embeddedContent`,
        },
        {
          defaultMessage: `Protocol handlers`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.handlers`,
        },
        {
          defaultMessage: `Images`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.images`,
        },
        {
          defaultMessage: `JavaScript`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.javascript`,
        },
        {
          defaultMessage: `Location`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.location`,
        },
        {
          defaultMessage: `Microphone`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.microphone`,
        },
        {
          defaultMessage: `Notifications`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.notifications`,
        },
        {
          defaultMessage: `Pop-ups and redirects`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.popups`,
        },
        {
          defaultMessage: `Protected content IDs`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.protectedContent`,
        },
        {
          defaultMessage: `Sound`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.sound`,
        },
        {
          defaultMessage: `USB devices`,
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.usbDevices`,
        },
        {
          defaultMessage: `Manage`,
          id: `settings.browserUse.browserSettings.manage`,
        },
        {
          defaultMessage: `Back`,
          id: `settings.browserUse.browserSettings.navigation.back`,
        },
        {
          defaultMessage: `Forward`,
          id: `settings.browserUse.browserSettings.navigation.forward`,
        },
        {
          defaultMessage: `Unable to update browsing history`,
          id: `settings.browserUse.browsingHistory.actionError`,
        },
        {
          defaultMessage: `Actions for {title}`,
          id: `settings.browserUse.browsingHistory.actions`,
        },
        {
          defaultMessage: `Agent`,
          id: `settings.browserUse.browsingHistory.agentBadge`,
        },
        {
          defaultMessage: `All-time history`,
          id: `settings.browserUse.browsingHistory.allTime`,
        },
        {
          defaultMessage: `Browsing history`,
          id: `settings.browserUse.browsingHistory.breadcrumb.current`,
        },
        {
          defaultMessage: `Clear browsing data`,
          id: `settings.browserUse.browsingHistory.clearBrowsingData`,
        },
        {
          defaultMessage: `{source, select, all {No browsing history yet} agent {No agent visits} other {No other visits}}`,
          id: `settings.browserUse.browsingHistory.emptyBySource`,
        },
        {
          defaultMessage: `{source, select, all {Pages visited in the built-in browser will appear here} other {Choose a different visit source to see more history}}`,
          id: `settings.browserUse.browsingHistory.emptyBySource.description`,
        },
        {
          defaultMessage: `Unable to load browsing history`,
          id: `settings.browserUse.browsingHistory.loadError`,
        },
        {
          defaultMessage: `Loading browsing history`,
          id: `settings.browserUse.browsingHistory.loading`,
        },
        {
          defaultMessage: `No matching pages`,
          id: `settings.browserUse.browsingHistory.noResults`,
        },
        {
          defaultMessage: `Try searching for a different page or address`,
          id: `settings.browserUse.browsingHistory.noResults.description`,
        },
        {
          defaultMessage: `Open page`,
          id: `settings.browserUse.browsingHistory.open`,
        },
        {
          defaultMessage: `Open {title}`,
          id: `settings.browserUse.browsingHistory.openPage`,
        },
        {
          defaultMessage: `Unable to load more browsing history`,
          id: `settings.browserUse.browsingHistory.paginationError`,
        },
        {
          defaultMessage: `Unable to update browsing history: {error}`,
          id: `settings.browserUse.browsingHistory.policyError`,
        },
        {
          defaultMessage: `Remove from history`,
          id: `settings.browserUse.browsingHistory.remove`,
        },
        {
          defaultMessage: `Remove selected`,
          id: `settings.browserUse.browsingHistory.removeSelected`,
        },
        {
          defaultMessage: `Try again`,
          id: `settings.browserUse.browsingHistory.retry`,
        },
        {
          defaultMessage: `Search browsing history`,
          id: `settings.browserUse.browsingHistory.search`,
        },
        {
          defaultMessage: `Select {title}`,
          id: `settings.browserUse.browsingHistory.selectPage`,
        },
        {
          defaultMessage: `Agent`,
          id: `settings.browserUse.browsingHistory.source.agent`,
        },
        {
          defaultMessage: `All`,
          id: `settings.browserUse.browsingHistory.source.all`,
        },
        {
          defaultMessage: `Other`,
          id: `settings.browserUse.browsingHistory.source.other`,
        },
        {
          defaultMessage: `{source, select, all {Filter history} agent {Filter history: Agent} other {Filter history: Other}}`,
          id: `settings.browserUse.browsingHistory.sourceFilterWithValue`,
        },
        {
          defaultMessage: `Browsing history`,
          id: `settings.browserUse.browsingHistory.title`,
        },
        {
          defaultMessage: `Unable to clear browsing data`,
          id: `settings.browserUse.clearBrowsingData.error`,
        },
        {
          defaultMessage: `Unable to load browser settings`,
          id: `settings.browserUse.config.loadError`,
        },
        {
          defaultMessage: `Loading browser settings…`,
          id: `settings.browserUse.config.loading`,
        },
        {
          defaultMessage: `Contact info`,
          id: `settings.browserUse.contactInfo.breadcrumb`,
        },
        {
          defaultMessage: `Add, delete, and edit saved addresses, phone numbers, and email addresses`,
          id: `settings.browserUse.contactInfo.description`,
        },
        {
          defaultMessage: `Contact info`,
          id: `settings.browserUse.contactInfo.label`,
        },
        {
          defaultMessage: `Contact info settings`,
          id: `settings.browserUse.contactInfo.webviewLabel`,
        },
        {
          defaultMessage: `Let ChatGPT control the built-in browser`,
          id: `settings.browserUse.control.description`,
        },
        {
          defaultMessage: `Developer mode`,
          id: `settings.browserUse.developerMode.title`,
        },
        { defaultMessage: `Add`, id: `settings.browserUse.domains.add` },
        {
          defaultMessage: `Cancel`,
          id: `settings.browserUse.domains.addDialogCancel`,
        },
        {
          defaultMessage: `Add`,
          id: `settings.browserUse.domains.addDialogConfirm`,
        },
        {
          defaultMessage: `Unable to complete the download action`,
          id: `settings.browserUse.downloadHistory.actionError`,
        },
        {
          defaultMessage: `All-time history`,
          id: `settings.browserUse.downloadHistory.allTime`,
        },
        {
          defaultMessage: `Download history`,
          id: `settings.browserUse.downloadHistory.breadcrumb.current`,
        },
        {
          defaultMessage: `Cancel download`,
          id: `settings.browserUse.downloadHistory.cancel`,
        },
        {
          defaultMessage: `Clear all`,
          id: `settings.browserUse.downloadHistory.clearAll`,
        },
        {
          defaultMessage: `Unable to clear download history`,
          id: `settings.browserUse.downloadHistory.clearError`,
        },
        {
          defaultMessage: `Deleted`,
          id: `settings.browserUse.downloadHistory.deleted`,
        },
        {
          defaultMessage: `No downloads yet`,
          id: `settings.browserUse.downloadHistory.empty`,
        },
        {
          defaultMessage: `Files downloaded from the built-in browser will appear here`,
          id: `settings.browserUse.downloadHistory.empty.description`,
        },
        {
          defaultMessage: `Unable to load download history`,
          id: `settings.browserUse.downloadHistory.loadError`,
        },
        {
          defaultMessage: `Loading download history`,
          id: `settings.browserUse.downloadHistory.loading`,
        },
        {
          defaultMessage: `No matching downloads`,
          id: `settings.browserUse.downloadHistory.noResults`,
        },
        {
          defaultMessage: `Try searching for a different filename or address`,
          id: `settings.browserUse.downloadHistory.noResults.description`,
        },
        {
          defaultMessage: `Open {filename}`,
          id: `settings.browserUse.downloadHistory.open`,
        },
        {
          defaultMessage: `Unable to load more downloads`,
          id: `settings.browserUse.downloadHistory.paginationError`,
        },
        {
          defaultMessage: `Pause download`,
          id: `settings.browserUse.downloadHistory.pause`,
        },
        {
          defaultMessage: `Remove from download history`,
          id: `settings.browserUse.downloadHistory.remove`,
        },
        {
          defaultMessage: `Resume download`,
          id: `settings.browserUse.downloadHistory.resume`,
        },
        {
          defaultMessage: `Try again`,
          id: `settings.browserUse.downloadHistory.retry`,
        },
        {
          defaultMessage: `Search download history`,
          id: `settings.browserUse.downloadHistory.search`,
        },
        {
          defaultMessage: `Download history`,
          id: `settings.browserUse.downloadHistory.title`,
        },
        {
          defaultMessage: `View and manage files downloaded from the built-in browser`,
          id: `settings.browserUse.downloads.history.description`,
        },
        {
          defaultMessage: `Download history`,
          id: `settings.browserUse.downloads.history.label`,
        },
        {
          defaultMessage: `Manage`,
          id: `settings.browserUse.downloads.history.manage`,
        },
        {
          defaultMessage: `Manage download history`,
          id: `settings.browserUse.downloads.history.manageAriaLabel`,
        },
        {
          defaultMessage: `Change`,
          id: `settings.browserUse.downloads.location.change`,
        },
        {
          defaultMessage: `Unable to change the downloads folder`,
          id: `settings.browserUse.downloads.location.changeError`,
        },
        {
          defaultMessage: `Location`,
          id: `settings.browserUse.downloads.location.label`,
        },
        {
          defaultMessage: `Reset`,
          id: `settings.browserUse.downloads.location.reset`,
        },
        {
          defaultMessage: `System Downloads folder`,
          id: `settings.browserUse.downloads.location.system`,
        },
        {
          defaultMessage: `Show a save dialog for downloads you start in the built-in browser`,
          id: `settings.browserUse.downloads.prompt.description`,
        },
        {
          defaultMessage: `Ask where to save downloads`,
          id: `settings.browserUse.downloads.prompt.label`,
        },
        {
          defaultMessage: `Downloads`,
          id: `settings.browserUse.downloads.title`,
        },
        {
          defaultMessage: `Extensions`,
          id: `settings.browserUse.extensions.breadcrumb`,
        },
        {
          defaultMessage: `Install, remove, and configure browser extensions`,
          id: `settings.browserUse.extensions.description`,
        },
        {
          defaultMessage: `Extension manager`,
          id: `settings.browserUse.extensions.label`,
        },
        {
          defaultMessage: `Extensions`,
          id: `settings.browserUse.extensions.title`,
        },
        {
          defaultMessage: `Extensions settings`,
          id: `settings.browserUse.extensions.webviewLabel`,
        },
        {
          defaultMessage: `Toggle full CDP access`,
          id: `settings.browserUse.fullCdp.ariaLabel`,
        },
        {
          defaultMessage: `Your organization has disabled this setting.`,
          id: `settings.browserUse.fullCdp.blockedByPolicy`,
        },
        {
          defaultMessage: `Allow ChatGPT to use full Chrome DevTools Protocol (CDP) access in connected Browser Use sessions. Full CDP access lets ChatGPT inspect and control sensitive browser internals that may put your data at risk.`,
          id: `settings.browserUse.fullCdp.description`,
        },
        {
          defaultMessage: `Elevated risk`,
          id: `settings.browserUse.fullCdp.elevatedRisk.label`,
        },
        {
          defaultMessage: `Enable full CDP access`,
          id: `settings.browserUse.fullCdp.label`,
        },
        { defaultMessage: `General`, id: `settings.browserUse.general.title` },
        {
          defaultMessage: `View and manage pages visited in the built-in browser`,
          id: `settings.browserUse.history.description`,
        },
        {
          defaultMessage: `Browsing history`,
          id: `settings.browserUse.history.label`,
        },
        {
          defaultMessage: `Ask before accessing history`,
          id: `settings.browserUse.historyApproval.alwaysAsk.description`,
        },
        {
          defaultMessage: `Do not allow access to history`,
          id: `settings.browserUse.historyApproval.disabled.description`,
        },
        {
          defaultMessage: `Disable`,
          id: `settings.browserUse.historyApproval.disabled.label`,
        },
        {
          defaultMessage: `History`,
          id: `settings.browserUse.historyApproval.label`,
        },
        {
          defaultMessage: `History access is disabled by your organization`,
          id: `settings.browserUse.historyApproval.managedDescription`,
        },
        {
          defaultMessage: `Access history without asking`,
          id: `settings.browserUse.historyApproval.neverAsk.description`,
        },
        {
          defaultMessage: `Unable to save history setting`,
          id: `settings.browserUse.historyApproval.saveError`,
        },
        {
          defaultMessage: `Choose whether ChatGPT can access your built-in browser history`,
          id: `settings.browserUse.iabHistoryApproval.description`,
        },
        { defaultMessage: `Install`, id: `settings.browserUse.install.button` },
        {
          defaultMessage: `In-app browser plugin unavailable`,
          id: `settings.browserUse.install.empty`,
        },
        {
          defaultMessage: `Where local development sites open by default`,
          id: `settings.browserUse.localUrlOpenTarget.description`,
        },
        {
          defaultMessage: `Default browser`,
          id: `settings.browserUse.localUrlOpenTarget.externalBrowser.label`,
        },
        {
          defaultMessage: `ChatGPT`,
          id: `settings.browserUse.localUrlOpenTarget.inAppBrowser.chatGptLabel`,
        },
        {
          defaultMessage: `Codex`,
          id: `settings.browserUse.localUrlOpenTarget.inAppBrowser.label`,
        },
        {
          defaultMessage: `Local URL open destination`,
          id: `settings.browserUse.localUrlOpenTarget.label`,
        },
        {
          defaultMessage: `Managed by your enterprise admin`,
          id: `settings.browserUse.managed.explanation`,
        },
        {
          defaultMessage: `Password manager`,
          id: `settings.browserUse.passwordManager.breadcrumb`,
        },
        {
          defaultMessage: `Add, delete, and edit saved passwords`,
          id: `settings.browserUse.passwordManager.description`,
        },
        {
          defaultMessage: `Password manager`,
          id: `settings.browserUse.passwordManager.label`,
        },
        {
          defaultMessage: `Password manager settings`,
          id: `settings.browserUse.passwordManager.webviewLabel`,
        },
        {
          defaultMessage: `Permissions`,
          id: `settings.browserUse.permissions.title`,
        },
        {
          defaultMessage: `Agent permissions`,
          id: `settings.browserUse.policy.agentPermissions.title`,
        },
        {
          defaultMessage: `Browser permissions`,
          id: `settings.browserUse.policy.browserPermissions.title`,
        },
        {
          defaultMessage: `Manage your Browser Use preferences and site access.`,
          id: `settings.browserUse.policyAuthoring.subtitle`,
        },
        {
          defaultMessage: `https://example.com`,
          id: `settings.browserUse.policyDomains.addDialogPlaceholder`,
        },
        {
          defaultMessage: `Cookies`,
          id: `settings.browserUse.profileImport.cookies`,
        },
        {
          defaultMessage: `Extensions`,
          id: `settings.browserUse.profileImport.extensions`,
        },
        {
          defaultMessage: `Browsing history`,
          id: `settings.browserUse.profileImport.history`,
        },
        {
          defaultMessage: `Saved passwords`,
          id: `settings.browserUse.profileImport.passwords`,
        },
        {
          defaultMessage: `Import from your browser`,
          id: `settings.browserUse.profileImport.title`,
        },
        {
          defaultMessage: `Manage Codex pull request links in <settings>Code Review settings</settings>`,
          id: `settings.browserUse.reviewLinks.settingsLink`,
        },
        {
          defaultMessage: `Include the path, query, and fragment in the address bar`,
          id: `settings.browserUse.showFullUrl.description`,
        },
        {
          defaultMessage: `Show full URL`,
          id: `settings.browserUse.showFullUrl.label`,
        },
        {
          defaultMessage: `Browse`,
          id: `settings.browserUse.sitePermissions.addDialog.behaviorLabel`,
        },
        {
          defaultMessage: `Enter a valid origin, such as https://example.com or https://*.example.com`,
          id: `settings.browserUse.sitePermissions.addDialog.invalidOrigin`,
        },
        {
          defaultMessage: `These permissions match the defaults, so adding this site would not change anything`,
          id: `settings.browserUse.sitePermissions.addDialog.matchesDefaults`,
        },
        {
          defaultMessage: `More options`,
          id: `settings.browserUse.sitePermissions.addDialog.moreOptions`,
        },
        {
          defaultMessage: `Site`,
          id: `settings.browserUse.sitePermissions.addDialog.siteAriaLabel`,
        },
        {
          defaultMessage: `Site`,
          id: `settings.browserUse.sitePermissions.addDialog.siteLabel`,
        },
        {
          defaultMessage: `Choose what access ChatGPT has on a site`,
          id: `settings.browserUse.sitePermissions.addDialog.subtitle`,
        },
        {
          defaultMessage: `Add site permission`,
          id: `settings.browserUse.sitePermissions.addDialog.title`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.browserUse.sitePermissions.approvalValue.alwaysAllow`,
        },
        {
          defaultMessage: `Requires approval`,
          id: `settings.browserUse.sitePermissions.approvalValue.requiresApproval`,
        },
        {
          defaultMessage: `Debug / CDP`,
          id: `settings.browserUse.sitePermissions.cdpAccess`,
        },
        {
          defaultMessage: `Remove custom permissions for {origin}`,
          id: `settings.browserUse.sitePermissions.clearAriaLabel`,
        },
        {
          defaultMessage: `Only sites with custom permissions appear here`,
          id: `settings.browserUse.sitePermissions.customPermissionsFooter`,
        },
        {
          defaultMessage: `Allow`,
          id: `settings.browserUse.sitePermissions.defaultValue.allowed`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.browserUse.sitePermissions.defaultValue.alwaysAllowed`,
        },
        {
          defaultMessage: `Requires approval`,
          id: `settings.browserUse.sitePermissions.defaultValue.approvalRequired`,
        },
        {
          defaultMessage: `Block`,
          id: `settings.browserUse.sitePermissions.defaultValue.denied`,
        },
        {
          defaultMessage: `Download`,
          id: `settings.browserUse.sitePermissions.downloads`,
        },
        {
          defaultMessage: `Uses the default permission`,
          id: `settings.browserUse.sitePermissions.inheritedDescription`,
        },
        {
          defaultMessage: `Unable to load site permissions`,
          id: `settings.browserUse.sitePermissions.loadError`,
        },
        {
          defaultMessage: `Loading websites…`,
          id: `settings.browserUse.sitePermissions.loading`,
        },
        {
          defaultMessage: `Managed by your organization`,
          id: `settings.browserUse.sitePermissions.managedLegend`,
        },
        {
          defaultMessage: `Browsing`,
          id: `settings.browserUse.sitePermissions.matrix.browsingColumn`,
        },
        {
          defaultMessage: `Default`,
          id: `settings.browserUse.sitePermissions.matrix.defaultRow`,
        },
        {
          defaultMessage: `Downloads`,
          id: `settings.browserUse.sitePermissions.matrix.downloadsColumn`,
        },
        {
          defaultMessage: `—`,
          id: `settings.browserUse.sitePermissions.matrix.unavailableValue`,
        },
        {
          defaultMessage: `Uploads`,
          id: `settings.browserUse.sitePermissions.matrix.uploadsColumn`,
        },
        {
          defaultMessage: `Choose default permissions and add exceptions for specific sites`,
          id: `settings.browserUse.sitePermissions.matrixSubtitle`,
        },
        {
          defaultMessage: `Blocked by your network configuration`,
          id: `settings.browserUse.sitePermissions.networkBlocked`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.browserUse.sitePermissions.removeDialog.cancel`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.browserUse.sitePermissions.removeDialog.confirm`,
        },
        {
          defaultMessage: `This resets this site's custom permissions to their defaults`,
          id: `settings.browserUse.sitePermissions.removeDialog.subtitle`,
        },
        {
          defaultMessage: `Remove custom permissions for {origin}?`,
          id: `settings.browserUse.sitePermissions.removeDialog.title`,
        },
        {
          defaultMessage: `Change the default from Always allow before requiring approval for individual sites`,
          id: `settings.browserUse.sitePermissions.requiresApprovalUnavailable`,
        },
        {
          defaultMessage: `Unable to save site permissions`,
          id: `settings.browserUse.sitePermissions.saveError`,
        },
        {
          defaultMessage: `Upload`,
          id: `settings.browserUse.sitePermissions.uploads`,
        },
        {
          defaultMessage: `Allow`,
          id: `settings.browserUse.sitePermissions.value.allowed`,
        },
        {
          defaultMessage: `Block`,
          id: `settings.browserUse.sitePermissions.value.denied`,
        },
        {
          defaultMessage: `Use default`,
          id: `settings.browserUse.sitePermissions.value.useDefault`,
        },
        {
          defaultMessage: `Browse`,
          id: `settings.browserUse.sitePermissions.websiteAccess`,
        },
        {
          defaultMessage: `Site settings`,
          id: `settings.browserUse.siteSettings.breadcrumb`,
        },
        {
          defaultMessage: `Control camera and microphone permissions in the built-in browser`,
          id: `settings.browserUse.siteSettings.description`,
        },
        {
          defaultMessage: `Site settings`,
          id: `settings.browserUse.siteSettings.label`,
        },
        {
          defaultMessage: `Site settings`,
          id: `settings.browserUse.siteSettings.webviewLabel`,
        },
        {
          defaultMessage: `Toggle WebMCP`,
          id: `settings.browserUse.webMcp.ariaLabel`,
        },
        {
          defaultMessage: `Allow ChatGPT to discover and call site tools exposed by websites, including WebMCP`,
          id: `settings.browserUse.webMcp.description`,
        },
        {
          defaultMessage: `Enable site tools`,
          id: `settings.browserUse.webMcp.label`,
        },
        {
          defaultMessage: `Site tools aren't available for this account`,
          id: `settings.browserUse.webMcp.unavailableDescription`,
        },
        {
          defaultMessage: `Permissions`,
          id: `settings.computerUse.chrome.permissions.title`,
        },
        {
          defaultMessage: `Browser permissions`,
          id: `settings.computerUse.chrome.policy.browserPermissions.title`,
        },
        {
          defaultMessage: `Default browser`,
          id: `settings.general.openLinkInTargetPreference.externalBrowser.label`,
        },
        {
          defaultMessage: `ChatGPT`,
          id: `settings.general.openLinkInTargetPreference.inAppBrowser.chatGptLabel`,
        },
        {
          defaultMessage: `Codex`,
          id: `settings.general.openLinkInTargetPreference.inAppBrowser.label`,
        },
        {
          defaultMessage: `Web URL and link open destination`,
          id: `settings.general.openLinkInTargetPreference.label`,
        },
      ],
      chronicle: [
        { defaultMessage: `Computer history`, id: `settings.chronicle.enable` },
        {
          defaultMessage: `Augment memories with your computer activity so ChatGPT can help with anything you’re working on. <learnMore>Learn more</learnMore>`,
          id: `settings.chronicle.enableDescriptionWithLearnMore`,
        },
        { defaultMessage: `History`, id: `settings.chronicle.history.title` },
        {
          defaultMessage: `Ask about what you were working on, get help without explaining everything again, or discover opportunities to automate repeated tasks.`,
          id: `settings.chronicle.off.benefits`,
        },
        {
          defaultMessage: `ChatGPT can summarize your activity across the apps and websites you use without ever recording your screen or audio.`,
          id: `settings.chronicle.off.description`,
        },
        {
          defaultMessage: `When turned on, ChatGPT saves text summaries of your activity across allowed apps and websites, potentially including communications. Audio and private-mode web browsing are never included, and you can pause or clear your history and manage what’s included at any time. This feature increases token usage. <learnMore>Learn more</learnMore>`,
          id: `settings.chronicle.off.privacyDisclaimerWithLearnMore`,
        },
        {
          defaultMessage: `Let ChatGPT follow your work`,
          id: `settings.chronicle.off.title`,
        },
        {
          defaultMessage: `Choose which apps and websites to exclude or include in computer history`,
          id: `settings.chronicle.permissions.description`,
        },
        {
          defaultMessage: `Exclude these apps`,
          id: `settings.chronicle.permissions.excludeApps`,
        },
        {
          defaultMessage: `Exclude these websites`,
          id: `settings.chronicle.permissions.excludeWebsites`,
        },
        {
          defaultMessage: `Include only these apps`,
          id: `settings.chronicle.permissions.includeApps`,
        },
        {
          defaultMessage: `Include only these websites`,
          id: `settings.chronicle.permissions.includeWebsites`,
        },
        {
          defaultMessage: `Private-mode web browsing activity is never included in computer history. <learnMore>Learn more about privacy</learnMore>`,
          id: `settings.chronicle.permissions.privateBrowsingWithLearnMore`,
        },
        {
          defaultMessage: `Permissions`,
          id: `settings.chronicle.permissions.title`,
        },
        {
          defaultMessage: `Show indicator in menu bar`,
          id: `settings.chronicle.showIndicatorInMenuBar`,
        },
        {
          defaultMessage: `Computer history indicator visibility could not be updated`,
          id: `settings.chronicle.showIndicatorInMenuBarError`,
        },
      ],
      "cloud-computer": [
        {
          defaultMessage: `ChatGPT Work website approvals`,
          id: `restricted.cloudComputer.approvals`,
        },
        {
          defaultMessage: `Choose whether ChatGPT Work asks before opening websites. Applies only to ChatGPT Work.`,
          id: `restricted.cloudComputer.approvals.description`,
        },
        {
          defaultMessage: `ChatGPT Work cookies`,
          id: `restricted.cloudComputer.cookies`,
        },
        {
          defaultMessage: `Manage cookies used by ChatGPT Work`,
          id: `restricted.cloudComputer.cookies.description`,
        },
        {
          defaultMessage: `Manage cloud browsing settings and saved website cookies`,
          id: `restricted.cloudComputer.description`,
        },
        {
          defaultMessage: `General`,
          id: `restricted.cloudComputer.general.title`,
        },
        {
          defaultMessage: `Cloud computer`,
          id: `restricted.cloudComputer.title`,
        },
        {
          defaultMessage: `Add website`,
          id: `settings.chatGpt.cloudBrowser.addSite`,
        },
        {
          defaultMessage: `Let ChatGPT open websites without asking`,
          id: `settings.chatGpt.cloudBrowser.always_allow.description`,
        },
        {
          defaultMessage: `Ask before ChatGPT opens a website`,
          id: `settings.chatGpt.cloudBrowser.always_ask.description`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.chatGpt.cloudBrowser.alwaysAllow`,
        },
        {
          defaultMessage: `Always ask`,
          id: `settings.chatGpt.cloudBrowser.alwaysAsk`,
        },
        {
          defaultMessage: `Automatically approve or deny actions based on their risk`,
          id: `settings.chatGpt.cloudBrowser.auto_approve.description`,
        },
        {
          defaultMessage: `Auto approve`,
          id: `settings.chatGpt.cloudBrowser.autoApprove`,
        },
        {
          defaultMessage: `Cookies`,
          id: `settings.chatGpt.cloudBrowser.cookies`,
        },
        {
          defaultMessage: `Clear all`,
          id: `settings.chatGpt.cloudBrowser.cookies.clearAll`,
        },
        {
          defaultMessage: `Remove cookies saved by the cloud browser`,
          id: `settings.chatGpt.cloudBrowser.cookies.clearDescription`,
        },
        {
          defaultMessage: `Delete cookies for {hostname} only`,
          id: `settings.chatGpt.cloudBrowser.cookies.deleteHost`,
        },
        {
          defaultMessage: `Delete cookies for {site}`,
          id: `settings.chatGpt.cloudBrowser.cookies.deleteSite`,
        },
        {
          defaultMessage: `No cookies saved`,
          id: `settings.chatGpt.cloudBrowser.cookies.empty`,
        },
        {
          defaultMessage: `Hosts for {site}`,
          id: `settings.chatGpt.cloudBrowser.cookies.toggleHosts`,
        },
        {
          defaultMessage: `{count, plural, one {# cookie} other {# cookies}}`,
          id: `settings.chatGpt.cloudBrowser.cookiesCount`,
        },
        {
          defaultMessage: `We couldn’t confirm your connection. Connect again to retry`,
          id: `settings.chatGpt.cloudBrowser.credentials.callbackUnconfirmed`,
        },
        {
          defaultMessage: `Choose a password manager`,
          id: `settings.chatGpt.cloudBrowser.credentials.choose`,
        },
        {
          defaultMessage: `Connect Password Manager`,
          id: `settings.chatGpt.cloudBrowser.credentials.connect`,
        },
        {
          defaultMessage: `Connect your password manager to Cloud Vault`,
          id: `settings.chatGpt.cloudBrowser.credentials.connectDescription`,
        },
        {
          defaultMessage: `Connected`,
          id: `settings.chatGpt.cloudBrowser.credentials.connected`,
        },
        {
          defaultMessage: `We couldn’t start the connection. Try again`,
          id: `settings.chatGpt.cloudBrowser.credentials.connectError`,
        },
        {
          defaultMessage: `Connecting… Complete authorization in your browser`,
          id: `settings.chatGpt.cloudBrowser.credentials.connecting`,
        },
        {
          defaultMessage: `Disconnect`,
          id: `settings.chatGpt.cloudBrowser.credentials.disconnect`,
        },
        {
          defaultMessage: `Remove this connection from Cloud Vault`,
          id: `settings.chatGpt.cloudBrowser.credentials.disconnectDescription`,
        },
        {
          defaultMessage: `Not connected`,
          id: `settings.chatGpt.cloudBrowser.credentials.disconnected`,
        },
        {
          defaultMessage: `We couldn’t confirm your connection. Refresh to try again`,
          id: `settings.chatGpt.cloudBrowser.credentials.error`,
        },
        {
          defaultMessage: `Checking connection…`,
          id: `settings.chatGpt.cloudBrowser.credentials.loading`,
        },
        {
          defaultMessage: `Allow popups to connect 1Password, then try again`,
          id: `settings.chatGpt.cloudBrowser.credentials.popupBlocked`,
        },
        {
          defaultMessage: `1Password`,
          id: `settings.chatGpt.cloudBrowser.credentials.provider`,
        },
        {
          defaultMessage: `Connection needs attention. Connect again to retry`,
          id: `settings.chatGpt.cloudBrowser.credentials.reconnect`,
        },
        {
          defaultMessage: `Refresh`,
          id: `settings.chatGpt.cloudBrowser.credentials.refresh`,
        },
        {
          defaultMessage: `Credential Manager`,
          id: `settings.chatGpt.cloudBrowser.credentials.title`,
        },
        {
          defaultMessage: `Switch back to the workspace where you started connecting 1Password`,
          id: `settings.chatGpt.cloudBrowser.credentials.workspaceMismatch`,
        },
        {
          defaultMessage: `Delete passkey`,
          id: `settings.chatGpt.cloudBrowser.passkeys.delete`,
        },
        {
          defaultMessage: `Delete passkey for {account} on {website}`,
          id: `settings.chatGpt.cloudBrowser.passkeys.deleteLabel`,
        },
        {
          defaultMessage: `No passkeys saved`,
          id: `settings.chatGpt.cloudBrowser.passkeys.empty`,
        },
        {
          defaultMessage: `Passkeys`,
          id: `settings.chatGpt.cloudBrowser.passkeys.title`,
        },
        {
          defaultMessage: `Elevated risk for your data`,
          id: `settings.chatGpt.cloudBrowser.site.allowWarning`,
        },
        {
          defaultMessage: `Website permissions`,
          id: `settings.chatGpt.cloudBrowser.sitePermissions`,
        },
        {
          defaultMessage: `Add sites to override the default permission`,
          id: `settings.chatGpt.cloudBrowser.sitePermissions.description`,
        },
        { defaultMessage: `Sites`, id: `settings.chatGpt.cloudBrowser.sites` },
        {
          defaultMessage: `Always allow`,
          id: `settings.chatGpt.cloudComputer.site.allow`,
        },
        {
          defaultMessage: `Always block`,
          id: `settings.chatGpt.cloudComputer.site.block`,
        },
        {
          defaultMessage: `Remove permission for {site}`,
          id: `settings.chatGpt.cloudComputer.site.remove.label`,
        },
      ],
      "cloud-environments": [
        {
          defaultMessage: `Create environment`,
          id: `settings.cloudEnvironments.create.action`,
        },
        {
          defaultMessage: `Unable to create cloud environment`,
          id: `settings.cloudEnvironments.create.error`,
        },
        {
          defaultMessage: `Created cloud environment`,
          id: `settings.cloudEnvironments.create.success`,
        },
        {
          defaultMessage: `Create cloud environment`,
          id: `settings.cloudEnvironments.create.title`,
        },
        {
          defaultMessage: `Unable to delete cloud environment`,
          id: `settings.cloudEnvironments.delete.error`,
        },
        {
          defaultMessage: `Deleted cloud environment`,
          id: `settings.cloudEnvironments.delete.success`,
        },
        {
          defaultMessage: `Environment actions`,
          id: `settings.cloudEnvironments.details.actions`,
        },
        {
          defaultMessage: `Configuration`,
          id: `settings.cloudEnvironments.details.configuration`,
        },
        {
          defaultMessage: `Configured`,
          id: `settings.cloudEnvironments.details.configured`,
        },
        {
          defaultMessage: `Created`,
          id: `settings.cloudEnvironments.details.created`,
        },
        {
          defaultMessage: `Created by`,
          id: `settings.cloudEnvironments.details.creator`,
        },
        {
          defaultMessage: `Delete environment`,
          id: `settings.cloudEnvironments.details.delete`,
        },
        {
          defaultMessage: `Edit environment`,
          id: `settings.cloudEnvironments.details.edit`,
        },
        {
          defaultMessage: `Edit`,
          id: `settings.cloudEnvironments.details.editAction`,
        },
        {
          defaultMessage: `Environment variables`,
          id: `settings.cloudEnvironments.details.environmentVariables`,
        },
        {
          defaultMessage: `Unable to load this cloud environment`,
          id: `settings.cloudEnvironments.details.error`,
        },
        {
          defaultMessage: `Loading environment…`,
          id: `settings.cloudEnvironments.details.loading`,
        },
        {
          defaultMessage: `Machine`,
          id: `settings.cloudEnvironments.details.machine`,
        },
        {
          defaultMessage: `Maintenance script`,
          id: `settings.cloudEnvironments.details.maintenance`,
        },
        {
          defaultMessage: `Network access`,
          id: `settings.cloudEnvironments.details.network`,
        },
        {
          defaultMessage: `Repository`,
          id: `settings.cloudEnvironments.details.repository`,
        },
        {
          defaultMessage: `Reset cache`,
          id: `settings.cloudEnvironments.details.resetCache`,
        },
        {
          defaultMessage: `Secrets`,
          id: `settings.cloudEnvironments.details.secrets`,
        },
        {
          defaultMessage: `Setup script`,
          id: `settings.cloudEnvironments.details.setup`,
        },
        {
          defaultMessage: `Sharing`,
          id: `settings.cloudEnvironments.details.sharing`,
        },
        {
          defaultMessage: `Cloud environment`,
          id: `settings.cloudEnvironments.details.title`,
        },
        {
          defaultMessage: `Loading environment…`,
          id: `settings.cloudEnvironments.edit.loading`,
        },
        {
          defaultMessage: `Edit cloud environment`,
          id: `settings.cloudEnvironments.edit.title`,
        },
        {
          defaultMessage: `Add secret`,
          id: `settings.cloudEnvironments.editor.addSecret`,
        },
        {
          defaultMessage: `Add variable`,
          id: `settings.cloudEnvironments.editor.addVariable`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.cloudEnvironments.editor.cancel`,
        },
        {
          defaultMessage: `Create environment`,
          id: `settings.cloudEnvironments.editor.create`,
        },
        {
          defaultMessage: `Description`,
          id: `settings.cloudEnvironments.editor.description`,
        },
        {
          defaultMessage: `Environment description`,
          id: `settings.cloudEnvironments.editor.description.aria`,
        },
        {
          defaultMessage: `Explain to members of your organization what this environment is for`,
          id: `settings.cloudEnvironments.editor.description.help`,
        },
        {
          defaultMessage: `1-2 sentence description`,
          id: `settings.cloudEnvironments.editor.description.placeholder`,
        },
        {
          defaultMessage: `Environment variables`,
          id: `settings.cloudEnvironments.editor.environmentVariables`,
        },
        {
          defaultMessage: `Container image`,
          id: `settings.cloudEnvironments.editor.machine`,
        },
        {
          defaultMessage: `Unable to load container images`,
          id: `settings.cloudEnvironments.editor.machine.error`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.cloudEnvironments.editor.machine.retry`,
        },
        {
          defaultMessage: `Select a container image`,
          id: `settings.cloudEnvironments.editor.machine.select`,
        },
        {
          defaultMessage: `Universal`,
          id: `settings.cloudEnvironments.editor.machine.universal`,
        },
        {
          defaultMessage: `Maintenance script`,
          id: `settings.cloudEnvironments.editor.maintenance`,
        },
        {
          defaultMessage: `Maintenance script`,
          id: `settings.cloudEnvironments.editor.maintenance.aria`,
        },
        {
          defaultMessage: `Runs before every task when using a cached container`,
          id: `settings.cloudEnvironments.editor.maintenance.description`,
        },
        {
          defaultMessage: `Name`,
          id: `settings.cloudEnvironments.editor.name`,
        },
        {
          defaultMessage: `Environment name`,
          id: `settings.cloudEnvironments.editor.name.aria`,
        },
        {
          defaultMessage: `Agent internet access`,
          id: `settings.cloudEnvironments.editor.network`,
        },
        {
          defaultMessage: `Allowed domains`,
          id: `settings.cloudEnvironments.editor.network.allowedDomains`,
        },
        {
          defaultMessage: `Allowed domains`,
          id: `settings.cloudEnvironments.editor.network.allowedDomains.aria`,
        },
        {
          defaultMessage: `Agent internet access`,
          id: `settings.cloudEnvironments.editor.network.aria`,
        },
        {
          defaultMessage: `Access`,
          id: `settings.cloudEnvironments.editor.network.mode`,
        },
        {
          defaultMessage: `Controls internet access after setup completes`,
          id: `settings.cloudEnvironments.editor.network.mode.description`,
        },
        {
          defaultMessage: `Preinstalled packages`,
          id: `settings.cloudEnvironments.editor.packages`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.cloudEnvironments.editor.removeSecret`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.cloudEnvironments.editor.removeVariable`,
        },
        {
          defaultMessage: `Repository`,
          id: `settings.cloudEnvironments.editor.repository`,
        },
        {
          defaultMessage: `Repository`,
          id: `settings.cloudEnvironments.editor.repository.aria`,
        },
        {
          defaultMessage: `Container Caching`,
          id: `settings.cloudEnvironments.editor.runtime.cache`,
        },
        {
          defaultMessage: `Container Caching`,
          id: `settings.cloudEnvironments.editor.runtime.cache.aria`,
        },
        {
          defaultMessage: `Save changes`,
          id: `settings.cloudEnvironments.editor.save`,
        },
        {
          defaultMessage: `Secret domain`,
          id: `settings.cloudEnvironments.editor.secret.domain`,
        },
        {
          defaultMessage: `Optional domain`,
          id: `settings.cloudEnvironments.editor.secret.domainPlaceholder`,
        },
        {
          defaultMessage: `Leave unchanged to keep`,
          id: `settings.cloudEnvironments.editor.secret.keepPlaceholder`,
        },
        {
          defaultMessage: `Secret key`,
          id: `settings.cloudEnvironments.editor.secret.name`,
        },
        {
          defaultMessage: `Secret value`,
          id: `settings.cloudEnvironments.editor.secret.value`,
        },
        {
          defaultMessage: `Secrets`,
          id: `settings.cloudEnvironments.editor.secrets`,
        },
        {
          defaultMessage: `Secret keys and values are required, and key and domain combinations must be unique. Renaming a global secret requires a new value`,
          id: `settings.cloudEnvironments.editor.secrets.invalid`,
        },
        {
          defaultMessage: `Setup script`,
          id: `settings.cloudEnvironments.editor.setup.aria`,
        },
        {
          defaultMessage: `Automatic`,
          id: `settings.cloudEnvironments.editor.setup.automatic`,
        },
        {
          defaultMessage: `Runs the install commands like npm install for common package managers`,
          id: `settings.cloudEnvironments.editor.setup.automatic.description`,
        },
        {
          defaultMessage: `Speed up container start by caching state after running the setup script. Maintenance scripts are run before every task.`,
          id: `settings.cloudEnvironments.editor.setup.cache.description`,
        },
        {
          defaultMessage: `Manual`,
          id: `settings.cloudEnvironments.editor.setup.manual`,
        },
        {
          defaultMessage: `Run your own setup script after the repository is cloned`,
          id: `settings.cloudEnvironments.editor.setup.manual.description`,
        },
        {
          defaultMessage: `Setup script`,
          id: `settings.cloudEnvironments.editor.setup.mode`,
        },
        {
          defaultMessage: `Setup script mode`,
          id: `settings.cloudEnvironments.editor.setup.mode.aria`,
        },
        {
          defaultMessage: `Network access is available during setup, even when agent internet access is off`,
          id: `settings.cloudEnvironments.editor.setup.network`,
        },
        {
          defaultMessage: `Code execution`,
          id: `settings.cloudEnvironments.editor.setup.title`,
        },
        {
          defaultMessage: `Sharing`,
          id: `settings.cloudEnvironments.editor.sharing`,
        },
        {
          defaultMessage: `Add additional editors`,
          id: `settings.cloudEnvironments.editor.sharing.editors`,
        },
        {
          defaultMessage: `Additional editors`,
          id: `settings.cloudEnvironments.editor.sharing.editors.aria`,
        },
        {
          defaultMessage: `user@example.com`,
          id: `settings.cloudEnvironments.editor.sharing.editors.placeholder`,
        },
        {
          defaultMessage: `Visibility`,
          id: `settings.cloudEnvironments.editor.sharing.visibility`,
        },
        {
          defaultMessage: `Environment visibility`,
          id: `settings.cloudEnvironments.editor.sharing.visibility.aria`,
        },
        {
          defaultMessage: `Shared with workspace`,
          id: `settings.cloudEnvironments.editor.sharing.workspace`,
        },
        {
          defaultMessage: `Variable name`,
          id: `settings.cloudEnvironments.editor.variable.name`,
        },
        {
          defaultMessage: `Variable value`,
          id: `settings.cloudEnvironments.editor.variable.value`,
        },
        {
          defaultMessage: `Variables and secrets`,
          id: `settings.cloudEnvironments.editor.variables`,
        },
        {
          defaultMessage: `Variable names and values are required, and names must be unique`,
          id: `settings.cloudEnvironments.editor.variables.invalid`,
        },
        {
          defaultMessage: `Workspace directory`,
          id: `settings.cloudEnvironments.editor.workspaceDirectory`,
        },
        {
          defaultMessage: `Workspace directory`,
          id: `settings.cloudEnvironments.editor.workspaceDirectory.aria`,
        },
        {
          defaultMessage: `Directory where the repository is cloned; change this only when setup requires an absolute path`,
          id: `settings.cloudEnvironments.editor.workspaceDirectory.description`,
        },
        {
          defaultMessage: `The repository will be cloned to {directory}. <edit>Edit workspace directory</edit>.`,
          id: `settings.cloudEnvironments.editor.workspaceDirectory.summary`,
        },
        {
          defaultMessage: `Environment actions`,
          id: `settings.cloudEnvironments.list.actions`,
        },
        {
          defaultMessage: `Edit environment`,
          id: `settings.cloudEnvironments.list.edit`,
        },
        {
          defaultMessage: `No cloud environments yet`,
          id: `settings.cloudEnvironments.list.empty`,
        },
        {
          defaultMessage: `Unable to load cloud environments`,
          id: `settings.cloudEnvironments.list.error`,
        },
        {
          defaultMessage: `Loading cloud environments…`,
          id: `settings.cloudEnvironments.list.loading`,
        },
        {
          defaultMessage: `No repository configured`,
          id: `settings.cloudEnvironments.list.noRepository`,
        },
        {
          defaultMessage: `No matching cloud environments`,
          id: `settings.cloudEnvironments.list.noResults`,
        },
        {
          defaultMessage: `Open {environmentName}`,
          id: `settings.cloudEnvironments.list.open`,
        },
        {
          defaultMessage: `Searching cloud environments…`,
          id: `settings.cloudEnvironments.list.searching`,
        },
        {
          defaultMessage: `Checking existing environment names…`,
          id: `settings.cloudEnvironments.name.checking`,
        },
        {
          defaultMessage: `An environment with this name already exists`,
          id: `settings.cloudEnvironments.name.duplicate`,
        },
        {
          defaultMessage: `Enter an environment name`,
          id: `settings.cloudEnvironments.name.required`,
        },
        {
          defaultMessage: `Couldn’t check existing names. Retry`,
          id: `settings.cloudEnvironments.name.retry`,
        },
        {
          defaultMessage: `Use 64 characters or fewer`,
          id: `settings.cloudEnvironments.name.tooLong`,
        },
        {
          defaultMessage: `Custom`,
          id: `settings.cloudEnvironments.network.custom`,
        },
        {
          defaultMessage: `Domain details`,
          id: `settings.cloudEnvironments.network.domainDetails`,
        },
        {
          defaultMessage: `Separate domains with commas`,
          id: `settings.cloudEnvironments.network.domains.help`,
        },
        {
          defaultMessage: `Enter at least one allowed domain, or choose a different domain preset`,
          id: `settings.cloudEnvironments.network.domains.required`,
        },
        {
          defaultMessage: `Read-only HTTP methods`,
          id: `settings.cloudEnvironments.network.methods`,
        },
        {
          defaultMessage: `Read-only HTTP methods`,
          id: `settings.cloudEnvironments.network.methods.aria`,
        },
        {
          defaultMessage: `Allow only GET, HEAD, and OPTIONS`,
          id: `settings.cloudEnvironments.network.methods.description`,
        },
        { defaultMessage: `Off`, id: `settings.cloudEnvironments.network.off` },
        {
          defaultMessage: `Internet access will be disabled after setup. Codex will only be able to use dependencies installed by the setup script.`,
          id: `settings.cloudEnvironments.network.off.description`,
        },
        { defaultMessage: `On`, id: `settings.cloudEnvironments.network.on` },
        {
          defaultMessage: `Your workspace doesn’t allow internet access after setup`,
          id: `settings.cloudEnvironments.network.policy.blocked`,
        },
        {
          defaultMessage: `Couldn’t check your workspace network policy`,
          id: `settings.cloudEnvironments.network.policy.error`,
        },
        {
          defaultMessage: `Checking workspace network policy…`,
          id: `settings.cloudEnvironments.network.policy.loading`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.cloudEnvironments.network.policy.retry`,
        },
        {
          defaultMessage: `Domain access`,
          id: `settings.cloudEnvironments.network.preset`,
        },
        {
          defaultMessage: `All domains`,
          id: `settings.cloudEnvironments.network.preset.all`,
        },
        {
          defaultMessage: `Domain access`,
          id: `settings.cloudEnvironments.network.preset.aria`,
        },
        {
          defaultMessage: `Common dependencies`,
          id: `settings.cloudEnvironments.network.preset.dependencies`,
        },
        {
          defaultMessage: `Custom domains`,
          id: `settings.cloudEnvironments.network.preset.none`,
        },
        {
          defaultMessage: `These include prompt injection, exfiltration of code or secrets, inclusion of malware or vulnerabilities, or use of content with license restrictions. <docs>See the docs</docs> for an example exfiltration attack.{br}{br}To mitigate risks, only allow necessary domains and methods, and always review Codex's outputs and work log.`,
          id: `settings.cloudEnvironments.network.risks.description`,
        },
        {
          defaultMessage: `Enabling internet access exposes your environment to security risks`,
          id: `settings.cloudEnvironments.network.risks.title`,
        },
        {
          defaultMessage: `Unable to load more cloud environments`,
          id: `settings.cloudEnvironments.pagination.error`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.cloudEnvironments.pagination.retryButton`,
        },
        {
          defaultMessage: `Unable to reset cloud environment cache`,
          id: `settings.cloudEnvironments.resetCache.error`,
        },
        {
          defaultMessage: `Reset cloud environment cache`,
          id: `settings.cloudEnvironments.resetCache.success`,
        },
        { defaultMessage: `Retry`, id: `settings.cloudEnvironments.retry` },
        {
          defaultMessage: `Search cloud environments`,
          id: `settings.cloudEnvironments.search.label`,
        },
        {
          defaultMessage: `Search environments`,
          id: `settings.cloudEnvironments.search.placeholder`,
        },
        {
          defaultMessage: `Search`,
          id: `settings.cloudEnvironments.search.toolbarPlaceholder`,
        },
        {
          defaultMessage: `Domain-scoped secrets`,
          id: `settings.cloudEnvironments.secrets.domainScoped`,
        },
        {
          defaultMessage: `Domain-scoped secrets`,
          id: `settings.cloudEnvironments.secrets.domainScoped.aria`,
        },
        {
          defaultMessage: `Limit each secret to requests to a specific domain`,
          id: `settings.cloudEnvironments.secrets.domainScoped.description`,
        },
        {
          defaultMessage: `During tasks, secrets are sent only to their configured domain. Secrets without a domain are available only to setup scripts.`,
          id: `settings.cloudEnvironments.secrets.domainScoped.enabled`,
        },
        {
          defaultMessage: `Paste .env content into a secret key to add multiple secrets`,
          id: `settings.cloudEnvironments.secrets.paste`,
        },
        {
          defaultMessage: `Add one email per line. Users will be able to edit or delete this environment, or add and remove editors. The environment creator, and ChatGPT Workspace Admins, always have edit access.`,
          id: `settings.cloudEnvironments.sharing.editors.description`,
        },
        {
          defaultMessage: `Share this environment with your workspace to add editors`,
          id: `settings.cloudEnvironments.sharing.editors.private`,
        },
        {
          defaultMessage: `Enter a valid email address for each editor`,
          id: `settings.cloudEnvironments.sharing.invalidEmail`,
        },
        {
          defaultMessage: `Only me`,
          id: `settings.cloudEnvironments.sharing.onlyMe`,
        },
        {
          defaultMessage: `Workspace members can launch tasks with this environment. Only you, ChatGPT Workspace Admins, and any additional editors can make changes.`,
          id: `settings.cloudEnvironments.sharing.permissions`,
        },
        {
          defaultMessage: `Private`,
          id: `settings.cloudEnvironments.sharing.private`,
        },
        {
          defaultMessage: `Visible only to you`,
          id: `settings.cloudEnvironments.sharing.private.description`,
        },
        {
          defaultMessage: `Public`,
          id: `settings.cloudEnvironments.sharing.public`,
        },
        {
          defaultMessage: `Workspace`,
          id: `settings.cloudEnvironments.sharing.workspace`,
        },
        {
          defaultMessage: `Visible to people in your workspace`,
          id: `settings.cloudEnvironments.sharing.workspace.description`,
        },
        {
          defaultMessage: `Unable to update cloud environment. Reload and try again`,
          id: `settings.cloudEnvironments.update.error`,
        },
        {
          defaultMessage: `Updated cloud environment`,
          id: `settings.cloudEnvironments.update.success`,
        },
        {
          defaultMessage: `Paste .env content into a variable name to add multiple values`,
          id: `settings.cloudEnvironments.variables.paste`,
        },
        {
          defaultMessage: `Enter an absolute directory such as /workspace, not the root directory`,
          id: `settings.cloudEnvironments.workspaceDirectory.invalid`,
        },
        {
          defaultMessage: `Environments`,
          id: `settings.legacyCodexCloud.environments`,
        },
        {
          defaultMessage: `Learn about the new Cloud Environment experience`,
          id: `settings.legacyCodexCloud.learnAboutCloud`,
        },
        {
          defaultMessage: `You can continue to create and manage legacy environments for Code Review and integrations such as Linear and GitHub. Your workspace's existing cloud access settings apply to both legacy and new Cloud Environments.`,
          id: `settings.legacyCodexCloud.legacyAvailability`,
        },
        {
          defaultMessage: `Legacy Cloud environments can be migrated to the new Cloud environments using the migration button.`,
          id: `settings.legacyCodexCloud.migrationNotice`,
        },
        {
          defaultMessage: `A new Codex Cloud experience is here`,
          id: `settings.legacyCodexCloud.noticeTitle`,
        },
        {
          defaultMessage: `Preferences`,
          id: `settings.legacyCodexCloud.preferences`,
        },
        {
          defaultMessage: `Legacy Codex Cloud settings`,
          id: `settings.legacyCodexCloud.tabs`,
        },
      ],
      "cloud-settings": [
        {
          defaultMessage: `Available placeholders`,
          id: `settings.general.cloudPreferences.branchFormat.availableTags`,
        },
        {
          defaultMessage: `Branch format has unmatched brackets`,
          id: `settings.general.cloudPreferences.branchFormat.error.bracketMismatch`,
        },
        {
          defaultMessage: `Branch format contains invalid characters`,
          id: `settings.general.cloudPreferences.branchFormat.error.invalidCharacters`,
        },
        {
          defaultMessage: `Branch format contains an unavailable placeholder`,
          id: `settings.general.cloudPreferences.branchFormat.error.invalidPattern`,
        },
        {
          defaultMessage: `Branch format cannot start with '/'`,
          id: `settings.general.cloudPreferences.branchFormat.error.leadingSlash`,
        },
        {
          defaultMessage: `Branch format must contain at least one placeholder`,
          id: `settings.general.cloudPreferences.branchFormat.error.missingPattern`,
        },
        {
          defaultMessage: `Generated branch name exceeds the allowed length`,
          id: `settings.general.cloudPreferences.branchFormat.error.tooLong`,
        },
        {
          defaultMessage: `Branch format pattern`,
          id: `settings.general.cloudPreferences.branchFormat.input.ariaLabel`,
        },
        {
          defaultMessage: `codex/{pattern}`,
          id: `settings.general.cloudPreferences.branchFormat.input.placeholder`,
        },
        {
          defaultMessage: `Example: {branchName}`,
          id: `settings.general.cloudPreferences.branchFormat.preview`,
        },
        {
          defaultMessage: `Save`,
          id: `settings.general.cloudPreferences.branchFormat.save`,
        },
        {
          defaultMessage: `Saved branch format`,
          id: `settings.general.cloudPreferences.branchFormat.save.success`,
        },
        {
          defaultMessage: `Branch format`,
          id: `settings.general.cloudPreferences.branchFormat.title`,
        },
        {
          defaultMessage: `Diff view`,
          id: `settings.general.cloudPreferences.diffView.ariaLabel`,
        },
        {
          defaultMessage: `Choose how changes are shown in cloud chats`,
          id: `settings.general.cloudPreferences.diffView.description`,
        },
        {
          defaultMessage: `Diff view`,
          id: `settings.general.cloudPreferences.diffView.label`,
        },
        {
          defaultMessage: `Saved diff view`,
          id: `settings.general.cloudPreferences.diffView.save.success`,
        },
        {
          defaultMessage: `Split`,
          id: `settings.general.cloudPreferences.diffView.split`,
        },
        {
          defaultMessage: `Unified`,
          id: `settings.general.cloudPreferences.diffView.unified`,
        },
        {
          defaultMessage: `Loading cloud preferences…`,
          id: `settings.general.cloudPreferences.loading`,
        },
        {
          defaultMessage: `Unable to save cloud preference`,
          id: `settings.general.cloudPreferences.save.error`,
        },
      ],
      "code-review": [
        {
          defaultMessage: `Connect GitLab (beta)`,
          id: `codeReview.settings.connectGitlab`,
        },
        {
          defaultMessage: `GitLab account`,
          id: `codeReview.settings.gitlabAccount`,
        },
        {
          defaultMessage: `Unable to load app preferences`,
          id: `codeReview.settings.loadError`,
        },
        {
          defaultMessage: `Loading app preferences…`,
          id: `codeReview.settings.loading`,
        },
        {
          defaultMessage: `Review provider`,
          id: `codeReview.settings.provider`,
        },
        { defaultMessage: `GitHub`, id: `codeReview.settings.provider.github` },
        {
          defaultMessage: `GitLab (beta)`,
          id: `codeReview.settings.provider.gitlab`,
        },
        { defaultMessage: `Retry`, id: `codeReview.settings.retry` },
        {
          defaultMessage: `Unable to save app preferences. Try again.`,
          id: `codeReview.settings.saveError`,
        },
        {
          defaultMessage: `Unable to load review access. Try again in a moment.`,
          id: `settings.codeReview.access.error`,
        },
        { defaultMessage: `Review agent`, id: `settings.codeReview.cloudTab` },
        {
          defaultMessage: `Unable to load code review settings`,
          id: `settings.codeReview.error`,
        },
        {
          defaultMessage: `Loading code review settings…`,
          id: `settings.codeReview.loading`,
        },
        {
          defaultMessage: `Automatically review pull requests in repositories with code review enabled`,
          id: `settings.codeReview.personal.autoReview.description`,
        },
        {
          defaultMessage: `Automatic review`,
          id: `settings.codeReview.personal.autoReview.label`,
        },
        {
          defaultMessage: `Allow credits to be consumed for reviews after rate limits`,
          id: `settings.codeReview.personal.credits.description`,
        },
        {
          defaultMessage: `Use credits for reviews`,
          id: `settings.codeReview.personal.credits.label`,
        },
        {
          defaultMessage: `Keep looking for findings until ChatGPT stops finding new issues`,
          id: `settings.codeReview.personal.exhaustive.description`,
        },
        {
          defaultMessage: `Exhaustive code review`,
          id: `settings.codeReview.personal.exhaustive.label`,
        },
        {
          defaultMessage: `Personal preferences`,
          id: `settings.codeReview.personal.title`,
        },
        {
          defaultMessage: `Choose when ChatGPT should review your pull requests`,
          id: `settings.codeReview.personal.trigger.description`,
        },
        {
          defaultMessage: `Review trigger`,
          id: `settings.codeReview.personal.trigger.label`,
        },
        { defaultMessage: `Preferences`, id: `settings.codeReview.privateTab` },
        {
          defaultMessage: `{provider} connection`,
          id: `settings.codeReview.repositories.connection.v2`,
        },
        {
          defaultMessage: `Connect a {provider} account to configure repository reviews`,
          id: `settings.codeReview.repositories.connections.empty.v2`,
        },
        {
          defaultMessage: `Unable to load {provider} connections`,
          id: `settings.codeReview.repositories.connections.error.v2`,
        },
        {
          defaultMessage: `Loading {provider} connections…`,
          id: `settings.codeReview.repositories.connections.loading.v2`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.codeReview.repositories.connections.retry`,
        },
        {
          defaultMessage: `Choose a repository to configure its automatic reviews`,
          id: `settings.codeReview.repositories.description`,
        },
        {
          defaultMessage: `No repositories found`,
          id: `settings.codeReview.repositories.empty`,
        },
        {
          defaultMessage: `Unable to load repositories`,
          id: `settings.codeReview.repositories.error`,
        },
        {
          defaultMessage: `Loading repositories…`,
          id: `settings.codeReview.repositories.loading`,
        },
        { defaultMessage: `Next`, id: `settings.codeReview.repositories.next` },
        {
          defaultMessage: `Previous`,
          id: `settings.codeReview.repositories.previous`,
        },
        {
          defaultMessage: `Git provider`,
          id: `settings.codeReview.repositories.provider`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.codeReview.repositories.retry`,
        },
        {
          defaultMessage: `Search repositories`,
          id: `settings.codeReview.repositories.search.label`,
        },
        {
          defaultMessage: `Search repositories`,
          id: `settings.codeReview.repositories.search.placeholder`,
        },
        {
          defaultMessage: `Search by repository name to narrow these results`,
          id: `settings.codeReview.repositories.searchLimit`,
        },
        {
          defaultMessage: `Automatic code review: {policy, select, off {Off} all {All PRs} team {Team PRs} other {Follow personal preferences}}`,
          id: `settings.codeReview.repositories.status`,
        },
        {
          defaultMessage: `Repositories`,
          id: `settings.codeReview.repositories.title`,
        },
        {
          defaultMessage: `Add path override`,
          id: `settings.codeReview.repository.addPath`,
        },
        {
          defaultMessage: `Allow {account} to fund automatic reviews for this repository? Review preferences will stay the same.`,
          id: `settings.codeReview.repository.allowFunding`,
        },
        {
          defaultMessage: `Allow funding`,
          id: `settings.codeReview.repository.allowFundingAction`,
        },
        {
          defaultMessage: `{security, select, true {Auto security review} other {Automatic review}}`,
          id: `settings.codeReview.repository.automatic`,
        },
        {
          defaultMessage: `Minimum auto review reporting severity`,
          id: `settings.codeReview.repository.autoSeverity`,
        },
        {
          defaultMessage: `Choose the lowest severity Codex should report for automated reviews`,
          id: `settings.codeReview.repository.autoSeverity.description`,
        },
        {
          defaultMessage: `Code review`,
          id: `settings.codeReview.repository.back`,
        },
        {
          defaultMessage: `Blocking severity`,
          id: `settings.codeReview.repository.blockingSeverity`,
        },
        {
          defaultMessage: `Choose the lowest finding severity that should fail the Security Review GitHub check`,
          id: `settings.codeReview.repository.blockingSeverity.description`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.codeReview.repository.cancelPathEdit`,
        },
        {
          defaultMessage: `Review code`,
          id: `settings.codeReview.repository.codeTitle`,
        },
        {
          defaultMessage: `Trigger`,
          id: `settings.codeReview.repository.codeTrigger`,
        },
        {
          defaultMessage: `{kind, select, load {Unable to load repository settings} funding {Workspace funding was removed. Reviews for all PRs require it to be reconnected.} 403 {You do not have permission to change these repository settings} 409 {Repository settings changed. Review the current settings and try again.} other {Unable to save repository settings. Try again.}}`,
          id: `settings.codeReview.repository.error`,
        },
        {
          defaultMessage: `Exhaustive review`,
          id: `settings.codeReview.repository.exhaustive`,
        },
        {
          defaultMessage: `{value, select, personal {Follow personal preferences} on {On} other {Off}}`,
          id: `settings.codeReview.repository.exhaustive.option`,
        },
        {
          defaultMessage: `Workspace funding was removed from this repository. Reconnect funding to run automatic reviews.`,
          id: `settings.codeReview.repository.funding`,
        },
        {
          defaultMessage: `Add review guidelines to AGENTS.md in this repository`,
          id: `settings.codeReview.repository.instructions.description`,
        },
        {
          defaultMessage: `AGENTS.md`,
          id: `settings.codeReview.repository.instructions.fileName`,
        },
        {
          defaultMessage: `Open file`,
          id: `settings.codeReview.repository.instructions.open`,
        },
        {
          defaultMessage: `Review instructions`,
          id: `settings.codeReview.repository.instructions.title`,
        },
        {
          defaultMessage: `Loading repository settings…`,
          id: `settings.codeReview.repository.loading`,
        },
        {
          defaultMessage: `You can still request a review with @codex`,
          id: `settings.codeReview.repository.manualReviewNotice`,
        },
        {
          defaultMessage: `Minimum manual review reporting severity`,
          id: `settings.codeReview.repository.manualSeverity`,
        },
        {
          defaultMessage: `Choose the lowest severity Codex should report for reviews requested with @codex`,
          id: `settings.codeReview.repository.manualSeverity.description`,
        },
        {
          defaultMessage: `Only GitHub repository admins can change merge protection and blocking severity`,
          id: `settings.codeReview.repository.mergeAdmin`,
        },
        {
          defaultMessage: `Merge protection`,
          id: `settings.codeReview.repository.mergeProtection`,
        },
        {
          defaultMessage: `Publish a GitHub check that fails when Security Review reports a finding at or above the blocking severity. To block merges, also require this check in GitHub.`,
          id: `settings.codeReview.repository.mergeProtection.description`,
        },
        {
          defaultMessage: `Choose a blocking severity at least as high as the automatic reporting severity to enable merge protection`,
          id: `settings.codeReview.repository.mergeProtection.reportingRequired`,
        },
        {
          defaultMessage: `Repository path prefix`,
          id: `settings.codeReview.repository.newPath`,
        },
        {
          defaultMessage: `src/`,
          id: `settings.codeReview.repository.newPath.placeholder`,
        },
        {
          defaultMessage: `{field, select, auto_severity_threshold {Automatic} other {Manual}}`,
          id: `settings.codeReview.repository.pathRule.label`,
        },
        {
          defaultMessage: `{field, select, auto_severity_threshold {Automatic} other {Manual}} review severity for {path}`,
          id: `settings.codeReview.repository.pathRule.severity`,
        },
        {
          defaultMessage: `Path-based reporting severity override`,
          id: `settings.codeReview.repository.pathRules`,
        },
        {
          defaultMessage: `Override reporting severity for specific repository paths`,
          id: `settings.codeReview.repository.pathRules.description`,
        },
        {
          defaultMessage: `You need repository admin or push access to change these settings`,
          id: `settings.codeReview.repository.permissions`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.codeReview.repository.removePath`,
        },
        {
          defaultMessage: `{kind, select, load {Retry} other {Refresh}}`,
          id: `settings.codeReview.repository.retryAction`,
        },
        {
          defaultMessage: `{adding, select, true {Add} other {Save}}`,
          id: `settings.codeReview.repository.savePathEdit`,
        },
        {
          defaultMessage: `Review`,
          id: `settings.codeReview.repository.scope`,
        },
        {
          defaultMessage: `{scope, select, everyone {All PRs} team {Team PRs} other {Follow personal preferences}}`,
          id: `settings.codeReview.repository.scope.option`,
        },
        {
          defaultMessage: `Review security vulnerabilities`,
          id: `settings.codeReview.repository.securityTitle`,
        },
        {
          defaultMessage: `Trigger`,
          id: `settings.codeReview.repository.securityTrigger`,
        },
        {
          defaultMessage: `{value, select, critical {Critical} high {High} medium {Medium} low {Low} inherit {Use repository setting} other {Unknown}}`,
          id: `settings.codeReview.repository.severity.option.v2`,
        },
        {
          defaultMessage: `Manage how Codex reviews this repository`,
          id: `settings.codeReview.repository.subtitle`,
        },
        {
          defaultMessage: `Path to threat model file in this repository`,
          id: `settings.codeReview.repository.threatPath`,
        },
        {
          defaultMessage: `File path is relative to the repository root. If not specified, Codex generates a threat model for every review.`,
          id: `settings.codeReview.repository.threatPath.description`,
        },
        {
          defaultMessage: `docs/threat-model.md`,
          id: `settings.codeReview.repository.threatPath.placeholder`,
        },
        {
          defaultMessage: `Threat model source`,
          id: `settings.codeReview.repository.threatSource`,
        },
        {
          defaultMessage: `{value, select, codex_security {Codex Security} other {Repository file}}`,
          id: `settings.codeReview.repository.threatSource.option`,
        },
        {
          defaultMessage: `{value, select, personal {Follow personal preferences} pr_open {On PR open} every_push {On every push} smart_detect {Smart detect (Experimental)} code_review {Whenever code review runs} other {Unknown}}`,
          id: `settings.codeReview.repository.trigger.option`,
        },
        { defaultMessage: `Retry`, id: `settings.codeReview.retry` },
        {
          defaultMessage: `Unable to save code review settings`,
          id: `settings.codeReview.save.error`,
        },
        {
          defaultMessage: `Automatically review your pull requests in enabled repositories for security`,
          id: `settings.codeReview.security.autoReview.description`,
        },
        {
          defaultMessage: `Automatic security review`,
          id: `settings.codeReview.security.autoReview.label`,
        },
        {
          defaultMessage: `Choose the lowest severity reported for automated reviews`,
          id: `settings.codeReview.security.autoSeverity.description`,
        },
        {
          defaultMessage: `Minimum automatic review reporting severity`,
          id: `settings.codeReview.security.autoSeverity.label`,
        },
        {
          defaultMessage: `Security reviews use this account's shared Codex allowance. Turn this on to use credits after that allowance runs out. This also applies to 'Review Everyone' security reviews you've enabled. <link>View usage</link>.`,
          id: `settings.codeReview.security.credits.description`,
        },
        {
          defaultMessage: `Use credits for security reviews`,
          id: `settings.codeReview.security.credits.label`,
        },
        {
          defaultMessage: `Choose the lowest severity reported for reviews requested with @codex`,
          id: `settings.codeReview.security.manualSeverity.description`,
        },
        {
          defaultMessage: `Minimum manual review reporting severity`,
          id: `settings.codeReview.security.manualSeverity.label`,
        },
        {
          defaultMessage: `Control how Codex reviews your pull requests for security by default`,
          id: `settings.codeReview.security.subtitle`,
        },
        {
          defaultMessage: `Personal security review preferences`,
          id: `settings.codeReview.security.title`,
        },
        {
          defaultMessage: `Choose when Codex should review your pull requests for security`,
          id: `settings.codeReview.security.trigger.description`,
        },
        {
          defaultMessage: `Security review trigger`,
          id: `settings.codeReview.security.trigger.label`,
        },
        {
          defaultMessage: `{policy, select, pr_open {Review when a pull request is opened.} every_push {Review again whenever new commits are pushed after the initial review.} smart_detect {Codex decides whether to review again based on changes since the last completed security review. Experimental and may change.} code_review {Review whenever Codex runs a code review.} other {}}`,
          id: `settings.codeReview.security.trigger.option.description`,
        },
        {
          defaultMessage: `App preferences`,
          id: `settings.codeReviewPlugin.appPreferences`,
        },
        {
          defaultMessage: `App preferences`,
          id: `settings.codeReviewPlugin.appPreferences.title`,
        },
        {
          defaultMessage: `Code Review Tab`,
          id: `settings.codeReviewPlugin.githubLinks.codeReviewTab`,
        },
        {
          defaultMessage: `Open review links in`,
          id: `settings.codeReviewPlugin.githubLinks.label`,
        },
        {
          defaultMessage: `Unable to load GitHub repository settings`,
          id: `settings.codeReviewPlugin.githubRepositoryAccess.error`,
        },
        {
          defaultMessage: `Repository access`,
          id: `settings.codeReviewPlugin.githubRepositoryAccess.label`,
        },
        {
          defaultMessage: `Manage on GitHub`,
          id: `settings.codeReviewPlugin.githubRepositoryAccess.manage`,
        },
        {
          defaultMessage: `Try again`,
          id: `settings.codeReviewPlugin.githubRepositoryAccess.retry`,
        },
        {
          defaultMessage: `Choose {hostname} or a connected instance`,
          id: `settings.codeReviewPlugin.instance.description`,
        },
        {
          defaultMessage: `{provider} instance`,
          id: `settings.codeReviewPlugin.instance.label`,
        },
        {
          defaultMessage: `Unable to load connected {provider} instances`,
          id: `settings.codeReviewPlugin.instance.loadError`,
        },
        {
          defaultMessage: `{hostname} — {name}`,
          id: `settings.codeReviewPlugin.instance.option`,
        },
        {
          defaultMessage: `Unable to save {provider} instance`,
          id: `settings.codeReviewPlugin.instance.saveError`,
        },
        {
          defaultMessage: `Selected connection unavailable`,
          id: `settings.codeReviewPlugin.instance.unavailable`,
        },
        {
          defaultMessage: `Added to reviews you start in Code Review, across all repositories`,
          id: `settings.codeReviewPlugin.localInstructions.description`,
        },
        {
          defaultMessage: `For example: I care most about the data model. Tell me where we might be overcomplicating things.`,
          id: `settings.codeReviewPlugin.localInstructions.placeholder`,
        },
        {
          defaultMessage: `Review instructions`,
          id: `settings.codeReviewPlugin.localInstructions.title`,
        },
        {
          defaultMessage: `Follow Browser Settings`,
          id: `settings.codeReviewPlugin.reviewLinks.followBrowserSettings`,
        },
      ],
      "codex-cloud": [
        {
          defaultMessage: `Environments`,
          id: `cloudEnvironments.columns.environment`,
        },
        { defaultMessage: `Sharing`, id: `cloudEnvironments.columns.sharing` },
        {
          defaultMessage: `Delete environment`,
          id: `cloudEnvironments.delete.action`,
        },
        {
          defaultMessage: `Couldn’t start editing environment`,
          id: `cloudEnvironments.edit.failed`,
        },
        {
          defaultMessage: `Creating draft…`,
          id: `cloudEnvironments.edit.opening`,
        },
        {
          defaultMessage: `Couldn’t confirm whether the editing task was created. Check your task list`,
          id: `cloudEnvironments.edit.unconfirmed`,
        },
        {
          defaultMessage: `+{count, plural, one {# more repo} other {# more repos}}`,
          id: `cloudEnvironments.repositories.moreRepos`,
        },
        {
          defaultMessage: `Shared by you`,
          id: `cloudEnvironments.sharing.byYou`,
        },
        { defaultMessage: `Private`, id: `cloudEnvironments.sharing.private` },
        { defaultMessage: `Shared`, id: `cloudEnvironments.sharing.shared` },
        {
          defaultMessage: `Shared with you`,
          id: `cloudEnvironments.sharing.withYou`,
        },
        {
          defaultMessage: `Save changes`,
          id: `cloudEnvironmentSettings.saveChanges`,
        },
        { defaultMessage: `Add`, id: `personalVault.addEntry` },
        {
          defaultMessage: `All environment configurations`,
          id: `personalVault.allTargets`,
        },
        { defaultMessage: `Delete`, id: `personalVault.delete` },
        {
          defaultMessage: `Save your own environment variables and network secrets for cloud environments in this workspace`,
          id: `personalVault.description`,
        },
        { defaultMessage: `Edit`, id: `personalVault.edit` },
        { defaultMessage: `No entries yet`, id: `personalVault.emptyEntries` },
        {
          defaultMessage: `Added to personal vault`,
          id: `personalVault.entryAdded`,
        },
        { defaultMessage: `All types`, id: `personalVault.filterAll` },
        { defaultMessage: `Vault entry type`, id: `personalVault.filters` },
        {
          defaultMessage: `Environment Variables`,
          id: `personalVault.filterVariables`,
        },
        { defaultMessage: `Import`, id: `personalVault.importAction` },
        {
          defaultMessage: `Recreate this legacy secret to choose its key and environments`,
          id: `personalVault.legacy`,
        },
        {
          defaultMessage: `Couldn’t load all personal vault entries`,
          id: `personalVault.loadError`,
        },
        {
          defaultMessage: `Loading personal vault…`,
          id: `personalVault.loading`,
        },
        { defaultMessage: `Load more`, id: `personalVault.loadMoreEntries` },
        {
          defaultMessage: `Couldn’t load personal vault. Reload the app to try again.`,
          id: `personalVault.moduleLoadError`,
        },
        {
          defaultMessage: `+{count, plural, one {# more environment} other {# more environments}}`,
          id: `personalVault.moreEnvironments`,
        },
        {
          defaultMessage: `Network secrets`,
          id: `personalVault.networkSecrets`,
        },
        {
          defaultMessage: `No matching entries`,
          id: `personalVault.noMatches`,
        },
        { defaultMessage: `Retry`, id: `personalVault.retry` },
        { defaultMessage: `Search personal vault`, id: `personalVault.search` },
        { defaultMessage: `Search`, id: `personalVault.searchPlaceholder` },
        {
          defaultMessage: `Sign in to manage your personal vault`,
          id: `personalVault.signIn`,
        },
        {
          defaultMessage: `Loading environment…`,
          id: `personalVault.targetLoading`,
        },
        {
          defaultMessage: `Unavailable environment`,
          id: `personalVault.targetUnavailable`,
        },
        { defaultMessage: `Personal vault`, id: `personalVault.title` },
        {
          defaultMessage: `No saved environments`,
          id: `restricted.cloudV2.savedConfigs.empty`,
        },
        {
          defaultMessage: `Couldn’t load saved environments`,
          id: `restricted.cloudV2.savedConfigs.error`,
        },
        {
          defaultMessage: `Loading saved environments…`,
          id: `restricted.cloudV2.savedConfigs.loading`,
        },
        {
          defaultMessage: `Retry`,
          id: `restricted.cloudV2.savedConfigs.retry`,
        },
        {
          defaultMessage: `Sign in to load saved environments`,
          id: `restricted.cloudV2.savedConfigs.signIn`,
        },
        {
          defaultMessage: `Name`,
          id: `restricted.environmentSetup.configuration.name`,
        },
        {
          defaultMessage: `Edit environment name`,
          id: `restricted.environmentSetup.configuration.name.edit`,
        },
        {
          defaultMessage: `Environment configuration`,
          id: `restricted.environmentSetup.sidePanel.form`,
        },
        {
          defaultMessage: `Couldn’t load environment`,
          id: `restricted.environmentSetup.sidePanel.loadError`,
        },
        {
          defaultMessage: `Loading environment…`,
          id: `restricted.environmentSetup.sidePanel.loading`,
        },
        {
          defaultMessage: `Retry`,
          id: `restricted.environmentSetup.sidePanel.retry`,
        },
        {
          defaultMessage: `Saving…`,
          id: `restricted.environmentSetup.sidePanel.saving`,
        },
        {
          defaultMessage: `Create environment`,
          id: `settings.codexCloud.create`,
        },
        {
          defaultMessage: `Set up cloud environments with the repositories, tools, and settings Codex needs to work on your projects`,
          id: `settings.codexCloud.description`,
        },
        {
          defaultMessage: `Environments`,
          id: `settings.codexCloud.environments`,
        },
        {
          defaultMessage: `Codex Cloud settings`,
          id: `settings.codexCloud.tabs`,
        },
        {
          defaultMessage: `Actions for {environmentName}`,
          id: `settings.localEnvironments.catalog.actions.label`,
        },
        {
          defaultMessage: `Edit`,
          id: `settings.localEnvironments.catalog.continueSetup`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.localEnvironments.catalog.editor.cancel`,
        },
        {
          defaultMessage: `No matching environments`,
          id: `settings.localEnvironments.catalog.empty`,
        },
        {
          defaultMessage: `Loading repository…`,
          id: `settings.localEnvironments.catalog.repository.loading`,
        },
        {
          defaultMessage: `Unknown repository`,
          id: `settings.localEnvironments.catalog.repository.unknown`,
        },
        {
          defaultMessage: `Continue setup`,
          id: `settings.localEnvironments.catalog.resumeSetup`,
        },
        {
          defaultMessage: `Search environments`,
          id: `settings.localEnvironments.catalog.search.label`,
        },
        {
          defaultMessage: `Search`,
          id: `settings.localEnvironments.catalog.search.placeholder`,
        },
        {
          defaultMessage: `Unpublished`,
          id: `settings.localEnvironments.catalog.unpublished`,
        },
        {
          defaultMessage: `Publish to make available`,
          id: `settings.localEnvironments.catalog.unpublished.description`,
        },
        {
          defaultMessage: `View`,
          id: `settings.localEnvironments.catalog.view`,
        },
      ],
      "codex-micro": [
        {
          defaultMessage: `Approve request`,
          id: `codex.command.approval.approve`,
        },
        {
          defaultMessage: `Decline request`,
          id: `codex.command.approval.decline`,
        },
        { defaultMessage: `Archive chat`, id: `codex.command.archiveThread` },
        {
          defaultMessage: `Send annotations`,
          id: `codex.command.artifact.sendAnnotations`,
        },
        {
          defaultMessage: `Artifacts: Arrow`,
          id: `codex.command.artifacts.arrowTool`,
        },
        {
          defaultMessage: `Artifacts: Circle`,
          id: `codex.command.artifacts.circleTool`,
        },
        {
          defaultMessage: `Artifacts: Pan`,
          id: `codex.command.artifacts.handTool`,
        },
        {
          defaultMessage: `Artifacts: Line`,
          id: `codex.command.artifacts.lineTool`,
        },
        {
          defaultMessage: `Artifacts: Note`,
          id: `codex.command.artifacts.noteTool`,
        },
        {
          defaultMessage: `Artifacts: Rectangle`,
          id: `codex.command.artifacts.rectangleTool`,
        },
        {
          defaultMessage: `Artifacts: Select`,
          id: `codex.command.artifacts.selectTool`,
        },
        {
          defaultMessage: `Artifacts: Text`,
          id: `codex.command.artifacts.textTool`,
        },
        {
          defaultMessage: `Canvas: Ask ChatGPT`,
          id: `codex.command.canvas.prompt`,
        },
        {
          defaultMessage: `Clear all unreads`,
          id: `codex.command.clearAllUnreads`,
        },
        {
          defaultMessage: `Close other tabs`,
          id: `codex.command.closeOtherTabs`,
        },
        {
          defaultMessage: `Codex Micro setup`,
          id: `codex.command.codexMicroSettings`,
        },
        {
          defaultMessage: `Attach files and folders`,
          id: `codex.command.composer.addFiles`,
        },
        {
          defaultMessage: `Add photos`,
          id: `codex.command.composer.addPhotos`,
        },
        {
          defaultMessage: `Capture appshot`,
          id: `codex.command.composer.captureAppshot`,
        },
        { defaultMessage: `Clear prompt`, id: `codex.command.composer.clear` },
        {
          defaultMessage: `Cycle host`,
          id: `codex.command.composer.cycleHost`,
        },
        {
          defaultMessage: `Cycle reasoning effort`,
          id: `codex.command.composer.cycleReasoningEffort`,
        },
        {
          defaultMessage: `Decrease reasoning effort`,
          id: `codex.command.composer.decreaseReasoningEffort`,
        },
        {
          defaultMessage: `Increase reasoning effort`,
          id: `codex.command.composer.increaseReasoningEffort`,
        },
        {
          defaultMessage: `Select effort`,
          id: `codex.command.composer.openModelPicker`,
        },
        {
          defaultMessage: `Open project picker`,
          id: `codex.command.composer.openProjectPicker`,
        },
        {
          defaultMessage: `Open recent models`,
          id: `codex.command.composer.openRecentModels`,
        },
        { defaultMessage: `Queue prompt`, id: `codex.command.composer.queue` },
        {
          defaultMessage: `Toggle voice chat`,
          id: `codex.command.composer.startVoiceMode`,
        },
        { defaultMessage: `Steer prompt`, id: `codex.command.composer.steer` },
        { defaultMessage: `Send message`, id: `codex.command.composer.submit` },
        {
          defaultMessage: `Send message in background`,
          id: `codex.command.composer.submitInBackground`,
        },
        {
          defaultMessage: `Cycle speed`,
          id: `codex.command.composer.toggleFastMode`,
        },
        {
          defaultMessage: `Toggle plan mode`,
          id: `codex.command.composer.togglePlanMode`,
        },
        {
          defaultMessage: `Toggle Cloud/Local`,
          id: `codex.command.composer.toggleWorkRunLocation`,
        },
        {
          defaultMessage: `Toggle Local/Worktree`,
          id: `codex.command.composer.toggleWorktreeMode`,
        },
        {
          defaultMessage: `Copy as Markdown`,
          id: `codex.command.copyConversationMarkdown`,
        },
        {
          defaultMessage: `Copy last code block`,
          id: `codex.command.copyLastCodeBlock`,
        },
        { defaultMessage: `Copy Page link`, id: `codex.command.copyPageLink` },
        { defaultMessage: `Delete chat`, id: `codex.command.deleteChat` },
        {
          defaultMessage: `Environment action 1`,
          id: `codex.command.environmentAction1`,
        },
        {
          defaultMessage: `Environment action 2`,
          id: `codex.command.environmentAction2`,
        },
        {
          defaultMessage: `Environment action 3`,
          id: `codex.command.environmentAction3`,
        },
        {
          defaultMessage: `Environment action 4`,
          id: `codex.command.environmentAction4`,
        },
        {
          defaultMessage: `Environment action 5`,
          id: `codex.command.environmentAction5`,
        },
        {
          defaultMessage: `Environment action 6`,
          id: `codex.command.environmentAction6`,
        },
        {
          defaultMessage: `Environment action 7`,
          id: `codex.command.environmentAction7`,
        },
        {
          defaultMessage: `Environment action 8`,
          id: `codex.command.environmentAction8`,
        },
        {
          defaultMessage: `Environment action 9`,
          id: `codex.command.environmentAction9`,
        },
        { defaultMessage: `Feedback`, id: `codex.command.feedback` },
        {
          defaultMessage: `Go to definition`,
          id: `codex.command.file.goToDefinition`,
        },
        {
          defaultMessage: `Go back in file navigation`,
          id: `codex.command.file.navigateBack`,
        },
        {
          defaultMessage: `Go forward in file navigation`,
          id: `codex.command.file.navigateForward`,
        },
        { defaultMessage: `Find`, id: `codex.command.findInThread` },
        {
          defaultMessage: `Focus browser address bar`,
          id: `codex.command.focusBrowserAddressBar`,
        },
        {
          defaultMessage: `Focus main chat`,
          id: `codex.command.focusMainChat`,
        },
        {
          defaultMessage: `Focus side chat`,
          id: `codex.command.focusSideChat`,
        },
        { defaultMessage: `Focus tab 1`, id: `codex.command.focusTab1` },
        { defaultMessage: `Focus tab 2`, id: `codex.command.focusTab2` },
        { defaultMessage: `Focus tab 3`, id: `codex.command.focusTab3` },
        { defaultMessage: `Focus tab 4`, id: `codex.command.focusTab4` },
        { defaultMessage: `Focus tab 5`, id: `codex.command.focusTab5` },
        { defaultMessage: `Focus tab 6`, id: `codex.command.focusTab6` },
        { defaultMessage: `Focus tab 7`, id: `codex.command.focusTab7` },
        { defaultMessage: `Focus tab 8`, id: `codex.command.focusTab8` },
        { defaultMessage: `Focus tab 9`, id: `codex.command.focusTab9` },
        {
          defaultMessage: `Force reload skills`,
          id: `codex.command.forceReloadSkills`,
        },
        { defaultMessage: `Fork chat`, id: `codex.command.forkThread` },
        { defaultMessage: `Commit or push`, id: `codex.command.git.commit` },
        {
          defaultMessage: `Create branch`,
          id: `codex.command.git.createBranch`,
        },
        {
          defaultMessage: `Create draft PR`,
          id: `codex.command.git.createDraftPullRequest`,
        },
        {
          defaultMessage: `Create PR`,
          id: `codex.command.git.createPullRequest`,
        },
        {
          defaultMessage: `Merge PR`,
          id: `codex.command.git.mergePullRequest`,
        },
        {
          defaultMessage: `Open PR on GitHub`,
          id: `codex.command.git.openPullRequest`,
        },
        {
          defaultMessage: `Toggle Git blame`,
          id: `codex.command.git.toggleBlame`,
        },
        {
          defaultMessage: `Dictation shortcut`,
          id: `codex.command.globalDictationHold`,
        },
        {
          defaultMessage: `Single-tap dictation`,
          id: `codex.command.globalDictationSingleTap`,
        },
        { defaultMessage: `Go to line`, id: `codex.command.goToLine` },
        {
          defaultMessage: `Popout Window hotkey`,
          id: `codex.command.hotkeyWindow`,
        },
        {
          defaultMessage: `Keyboard shortcuts`,
          id: `codex.command.keyboardShortcuts`,
        },
        { defaultMessage: `Log out`, id: `codex.command.logOut` },
        {
          defaultMessage: `Manage scheduled tasks`,
          id: `codex.command.manageTasks`,
        },
        {
          defaultMessage: `Mark as unread`,
          id: `codex.command.markThreadUnread`,
        },
        { defaultMessage: `MCP`, id: `codex.command.mcpSettings` },
        {
          defaultMessage: `Meetings: Take notes`,
          id: `codex.command.meetings.takeNotes`,
        },
        { defaultMessage: `Back`, id: `codex.command.navigateBack` },
        {
          defaultMessage: `Browser back`,
          id: `codex.command.navigateBrowserBack`,
        },
        {
          defaultMessage: `Browser forward`,
          id: `codex.command.navigateBrowserForward`,
        },
        { defaultMessage: `Forward`, id: `codex.command.navigateForward` },
        {
          defaultMessage: `New standalone chat`,
          id: `codex.command.newProjectlessTask`,
        },
        { defaultMessage: `New chat`, id: `codex.command.newThread` },
        {
          defaultMessage: `Next recently viewed chat`,
          id: `codex.command.nextRecentThread`,
        },
        { defaultMessage: `Next tab`, id: `codex.command.nextTab` },
        { defaultMessage: `Next chat`, id: `codex.command.nextThread` },
        {
          defaultMessage: `Next chat needing attention`,
          id: `codex.command.nextThreadNeedingAttention`,
        },
        {
          defaultMessage: `Open browser tab`,
          id: `codex.command.openBrowserTab`,
        },
        {
          defaultMessage: `Open control window`,
          id: `codex.command.openControlWindow`,
        },
        { defaultMessage: `Open folder`, id: `codex.command.openFolder` },
        {
          defaultMessage: `Open Changes tab`,
          id: `codex.command.openReviewTab`,
        },
        { defaultMessage: `Open side chat`, id: `codex.command.openSideChat` },
        { defaultMessage: `Go to skills`, id: `codex.command.openSkills` },
        {
          defaultMessage: `Open in new window`,
          id: `codex.command.openThreadInNewWindow`,
        },
        {
          defaultMessage: `Bulleted list`,
          id: `codex.command.page.formatBulletedList`,
        },
        {
          defaultMessage: `Checklist`,
          id: `codex.command.page.formatChecklist`,
        },
        {
          defaultMessage: `Numbered list`,
          id: `codex.command.page.formatNumberedList`,
        },
        {
          defaultMessage: `Previous recently viewed chat`,
          id: `codex.command.previousRecentThread`,
        },
        { defaultMessage: `Previous tab`, id: `codex.command.previousTab` },
        { defaultMessage: `Previous chat`, id: `codex.command.previousThread` },
        { defaultMessage: `Quick chat`, id: `codex.command.quickChat` },
        {
          defaultMessage: `Voice Chat hotkey`,
          id: `codex.command.realtimeVoice`,
        },
        {
          defaultMessage: `End Voice Chat`,
          id: `codex.command.realtimeVoice.endCall`,
        },
        {
          defaultMessage: `Toggle Voice Chat microphone`,
          id: `codex.command.realtimeVoice.toggleMicrophoneMute`,
        },
        {
          defaultMessage: `Toggle Voice Chat audio`,
          id: `codex.command.realtimeVoice.toggleOutputMute`,
        },
        {
          defaultMessage: `Go to recent chat 1`,
          id: `codex.command.recentThread1`,
        },
        {
          defaultMessage: `Go to recent chat 2`,
          id: `codex.command.recentThread2`,
        },
        {
          defaultMessage: `Go to recent chat 3`,
          id: `codex.command.recentThread3`,
        },
        {
          defaultMessage: `Go to recent chat 4`,
          id: `codex.command.recentThread4`,
        },
        {
          defaultMessage: `Go to recent chat 5`,
          id: `codex.command.recentThread5`,
        },
        {
          defaultMessage: `Go to recent chat 6`,
          id: `codex.command.recentThread6`,
        },
        {
          defaultMessage: `Redo last action`,
          id: `codex.command.redoAppAction`,
        },
        {
          defaultMessage: `Reopen closed tab`,
          id: `codex.command.reopenClosedTab`,
        },
        { defaultMessage: `Switch chat…`, id: `codex.command.searchChats` },
        { defaultMessage: `Settings`, id: `codex.command.settings` },
        {
          defaultMessage: `Show keyboard shortcuts`,
          id: `codex.command.showKeyboardShortcuts`,
        },
        { defaultMessage: `Show Mini`, id: `codex.command.showMiniOverlay` },
        {
          defaultMessage: `Full view`,
          id: `codex.command.showWorkspaceTabView`,
        },
        {
          defaultMessage: `Cycle workspace layout`,
          id: `codex.command.stepWorkspaceLayout`,
        },
        { defaultMessage: `Switch to Chat`, id: `codex.command.switchToChat` },
        {
          defaultMessage: `Switch to Codex`,
          id: `codex.command.switchToCodex`,
        },
        { defaultMessage: `Switch to Work`, id: `codex.command.switchToWork` },
        {
          defaultMessage: `New Temporary Chat`,
          id: `codex.command.temporaryChat`,
        },
        { defaultMessage: `Go to chat 1`, id: `codex.command.thread1` },
        { defaultMessage: `Go to chat 2`, id: `codex.command.thread2` },
        { defaultMessage: `Go to chat 3`, id: `codex.command.thread3` },
        { defaultMessage: `Go to chat 4`, id: `codex.command.thread4` },
        { defaultMessage: `Go to chat 5`, id: `codex.command.thread5` },
        { defaultMessage: `Go to chat 6`, id: `codex.command.thread6` },
        { defaultMessage: `Go to chat 7`, id: `codex.command.thread7` },
        { defaultMessage: `Go to chat 8`, id: `codex.command.thread8` },
        { defaultMessage: `Go to chat 9`, id: `codex.command.thread9` },
        {
          defaultMessage: `Toggle bottom panel`,
          id: `codex.command.toggleBottomPanel`,
        },
        {
          defaultMessage: `Toggle debug panel`,
          id: `codex.command.toggleDebugModal`,
        },
        {
          defaultMessage: `Toggle maximize side panel`,
          id: `codex.command.toggleMaximizeSidePanel`,
        },
        {
          defaultMessage: `Toggle pinned summary`,
          id: `codex.command.togglePinnedSummary`,
        },
        {
          defaultMessage: `Toggle activity view`,
          id: `codex.command.togglePriorityFilter`,
        },
        {
          defaultMessage: `Toggle Changes panel`,
          id: `codex.command.toggleReviewPanel`,
        },
        {
          defaultMessage: `Toggle Changes`,
          id: `codex.command.toggleReviewTab`,
        },
        { defaultMessage: `Toggle sidebar`, id: `codex.command.toggleSidebar` },
        { defaultMessage: `Open terminal`, id: `codex.command.toggleTerminal` },
        { defaultMessage: `Toggle pin`, id: `codex.command.toggleThreadPin` },
        {
          defaultMessage: `Switch between Chat and tabs`,
          id: `codex.command.toggleWorkspaceTabs`,
        },
        {
          defaultMessage: `Undo last action`,
          id: `codex.command.undoAppAction`,
        },
        {
          defaultMessage: `Approve the active request`,
          id: `codex.commandDescription.approval.approve`,
        },
        {
          defaultMessage: `Decline the active request`,
          id: `codex.commandDescription.approval.decline`,
        },
        {
          defaultMessage: `Archive the current chat`,
          id: `codex.commandDescription.archiveThread`,
        },
        {
          defaultMessage: `Send pending annotations in the focused artifact`,
          id: `codex.commandDescription.artifact.sendAnnotations`,
        },
        {
          defaultMessage: `Add arrows to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.arrowTool`,
        },
        {
          defaultMessage: `Add circles and ovals to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.circleTool`,
        },
        {
          defaultMessage: `Pan the artifact viewport`,
          id: `codex.commandDescription.artifacts.handTool`,
        },
        {
          defaultMessage: `Add lines to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.lineTool`,
        },
        {
          defaultMessage: `Place sticky notes on the Canvas`,
          id: `codex.commandDescription.artifacts.noteTool`,
        },
        {
          defaultMessage: `Add rectangles to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.rectangleTool`,
        },
        {
          defaultMessage: `Select and move artifact elements`,
          id: `codex.commandDescription.artifacts.selectTool`,
        },
        {
          defaultMessage: `Add text to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.textTool`,
        },
        {
          defaultMessage: `Open a Canvas prompt at the pointer`,
          id: `codex.commandDescription.canvas.prompt`,
        },
        {
          defaultMessage: `Mark all chats and scheduled task updates as read`,
          id: `codex.commandDescription.clearAllUnreads`,
        },
        {
          defaultMessage: `Close all tabs except the active tab`,
          id: `codex.commandDescription.closeOtherTabs`,
        },
        {
          defaultMessage: `Close the active tab`,
          id: `codex.commandDescription.closeTab`,
        },
        {
          defaultMessage: `Close the active window`,
          id: `codex.commandDescription.closeWindow`,
        },
        {
          defaultMessage: `Open Codex Micro setup`,
          id: `codex.commandDescription.codexMicroSettings`,
        },
        {
          defaultMessage: `Attach files and folders to the active composer`,
          id: `codex.commandDescription.composer.addFiles`,
        },
        {
          defaultMessage: `Add photos to the active composer`,
          id: `codex.commandDescription.composer.addPhotos`,
        },
        {
          defaultMessage: `Capture an appshot for the active composer`,
          id: `codex.commandDescription.composer.captureAppshot`,
        },
        {
          defaultMessage: `Clear the current composer prompt`,
          id: `codex.commandDescription.composer.clear`,
        },
        {
          defaultMessage: `Cycle the new task between this computer and available remote machines`,
          id: `codex.commandDescription.composer.cycleHost`,
        },
        {
          defaultMessage: `Cycle through composer reasoning effort options`,
          id: `codex.commandDescription.composer.cycleReasoningEffort`,
        },
        {
          defaultMessage: `Decrease the current composer reasoning effort`,
          id: `codex.commandDescription.composer.decreaseReasoningEffort`,
        },
        {
          defaultMessage: `Increase the current composer reasoning effort`,
          id: `codex.commandDescription.composer.increaseReasoningEffort`,
        },
        {
          defaultMessage: `Open the composer controls for model effort`,
          id: `codex.commandDescription.composer.openModelPicker`,
        },
        {
          defaultMessage: `Open the composer project picker`,
          id: `codex.commandDescription.composer.openProjectPicker`,
        },
        {
          defaultMessage: `Open recently used model, effort, and speed combinations`,
          id: `codex.commandDescription.composer.openRecentModels`,
        },
        {
          defaultMessage: `Submit the current composer prompt as a queued message`,
          id: `codex.commandDescription.composer.queue`,
        },
        {
          defaultMessage: `Start or stop voice chat`,
          id: `codex.commandDescription.composer.startVoiceMode`,
        },
        {
          defaultMessage: `Submit the current composer prompt as a steering message`,
          id: `codex.commandDescription.composer.steer`,
        },
        {
          defaultMessage: `Send the current composer message`,
          id: `codex.commandDescription.composer.submit`,
        },
        {
          defaultMessage: `Send the current composer message without opening its chat`,
          id: `codex.commandDescription.composer.submitInBackground`,
        },
        {
          defaultMessage: `Cycle through available speeds: Standard, Fast, and Ultrafast`,
          id: `codex.commandDescription.composer.toggleFastMode`,
        },
        {
          defaultMessage: `Turn plan mode on or off in the current composer`,
          id: `codex.commandDescription.composer.togglePlanMode`,
        },
        {
          defaultMessage: `Switch ChatGPT Work between cloud and local execution`,
          id: `codex.commandDescription.composer.toggleWorkRunLocation`,
        },
        {
          defaultMessage: `Switch the current composer between local and a new worktree`,
          id: `codex.commandDescription.composer.toggleWorktreeMode`,
        },
        {
          defaultMessage: `Copy the current chat as Markdown`,
          id: `codex.commandDescription.copyConversationMarkdown`,
        },
        {
          defaultMessage: `Copy the current chat path`,
          id: `codex.commandDescription.copyConversationPath`,
        },
        {
          defaultMessage: `Copy a deeplink to the current chat`,
          id: `codex.commandDescription.copyDeeplink`,
        },
        {
          defaultMessage: `Copy the last assistant code block in the current chat`,
          id: `codex.commandDescription.copyLastCodeBlock`,
        },
        {
          defaultMessage: `Copy the current Page's link to the clipboard`,
          id: `codex.commandDescription.copyPageLink`,
        },
        {
          defaultMessage: `Copy the current chat working directory`,
          id: `codex.commandDescription.copyWorkingDirectory`,
        },
        {
          defaultMessage: `Confirm deletion of the current chat`,
          id: `codex.commandDescription.deleteChat`,
        },
        {
          defaultMessage: `Run the environment action in this shortcut slot`,
          id: `codex.commandDescription.environmentActionSlot`,
        },
        {
          defaultMessage: `Send product feedback to the ChatGPT team`,
          id: `codex.commandDescription.feedback`,
        },
        {
          defaultMessage: `Open the definition of the selected file symbol`,
          id: `codex.commandDescription.file.goToDefinition`,
        },
        {
          defaultMessage: `Return to the previous file location`,
          id: `codex.commandDescription.file.navigateBack`,
        },
        {
          defaultMessage: `Return to the next file location`,
          id: `codex.commandDescription.file.navigateForward`,
        },
        {
          defaultMessage: `Search the current chat`,
          id: `codex.commandDescription.findInThread`,
        },
        {
          defaultMessage: `Focus the in-app browser address bar`,
          id: `codex.commandDescription.focusBrowserAddressBar`,
        },
        {
          defaultMessage: `Move keyboard focus to the main chat composer`,
          id: `codex.commandDescription.focusMainChat`,
        },
        {
          defaultMessage: `Move keyboard focus to an open side chat composer`,
          id: `codex.commandDescription.focusSideChat`,
        },
        {
          defaultMessage: `Focus the tab at this position in the task tab strip`,
          id: `codex.commandDescription.focusTab`,
        },
        {
          defaultMessage: `Refresh the skill catalog for the current context`,
          id: `codex.commandDescription.forceReloadSkills`,
        },
        {
          defaultMessage: `Fork the current chat`,
          id: `codex.commandDescription.forkThread`,
        },
        {
          defaultMessage: `Open commit or push options`,
          id: `codex.commandDescription.git.commit`,
        },
        {
          defaultMessage: `Open branch creation options`,
          id: `codex.commandDescription.git.createBranch`,
        },
        {
          defaultMessage: `Open draft pull request creation options`,
          id: `codex.commandDescription.git.createDraftPullRequest`,
        },
        {
          defaultMessage: `Open pull request creation options`,
          id: `codex.commandDescription.git.createPullRequest`,
        },
        {
          defaultMessage: `Open pull request merge options`,
          id: `codex.commandDescription.git.mergePullRequest`,
        },
        {
          defaultMessage: `Open the pull request linked to the current chat`,
          id: `codex.commandDescription.git.openPullRequest`,
        },
        {
          defaultMessage: `Show or hide author and commit details for the active editor line`,
          id: `codex.commandDescription.git.toggleBlame`,
        },
        {
          defaultMessage: `Hold to dictate, release to finish. Double-tap for hands-free, tap to finish.`,
          id: `codex.commandDescription.globalDictationHold`,
        },
        {
          defaultMessage: `Press once to start, again to finish`,
          id: `codex.commandDescription.globalDictationSingleTap`,
        },
        {
          defaultMessage: `Go to a line in the current file`,
          id: `codex.commandDescription.goToLine`,
        },
        {
          defaultMessage: `Force reload the active browser page`,
          id: `codex.commandDescription.hardReloadBrowserPage`,
        },
        {
          defaultMessage: `Show or hide Popout Window from anywhere on desktop`,
          id: `codex.commandDescription.hotkeyWindow`,
        },
        {
          defaultMessage: `Customize keyboard shortcuts`,
          id: `codex.commandDescription.keyboardShortcuts`,
        },
        {
          defaultMessage: `Sign out of {appName}`,
          id: `codex.commandDescription.logOut`,
        },
        {
          defaultMessage: `Create or manage scheduled tasks from the current page`,
          id: `codex.commandDescription.manageTasks`,
        },
        {
          defaultMessage: `Mark the current chat as unread`,
          id: `codex.commandDescription.markThreadUnread`,
        },
        {
          defaultMessage: `Configure MCP servers`,
          id: `codex.commandDescription.mcpSettings`,
        },
        {
          defaultMessage: `Start taking notes with Meetings on this device`,
          id: `codex.commandDescription.meetings.takeNotes`,
        },
        {
          defaultMessage: `Go back in navigation history`,
          id: `codex.commandDescription.navigateBack`,
        },
        {
          defaultMessage: `Go back in browser history`,
          id: `codex.commandDescription.navigateBrowserBack`,
        },
        {
          defaultMessage: `Go forward in browser history`,
          id: `codex.commandDescription.navigateBrowserForward`,
        },
        {
          defaultMessage: `Go forward in navigation history`,
          id: `codex.commandDescription.navigateForward`,
        },
        {
          defaultMessage: `Start a new chat outside of any project`,
          id: `codex.commandDescription.newProjectlessTask`,
        },
        {
          defaultMessage: `Start a new chat`,
          id: `codex.commandDescription.newThread`,
        },
        {
          defaultMessage: `Open a new window`,
          id: `codex.commandDescription.newWindow`,
        },
        {
          defaultMessage: `Cycle to the next recently viewed chat`,
          id: `codex.commandDescription.nextRecentThread`,
        },
        {
          defaultMessage: `Switch to the next tab`,
          id: `codex.commandDescription.nextTab`,
        },
        {
          defaultMessage: `Switch to the next chat`,
          id: `codex.commandDescription.nextThread`,
        },
        {
          defaultMessage: `Switch to the next chat awaiting input or with unread activity`,
          id: `codex.commandDescription.nextThreadNeedingAttention`,
        },
        {
          defaultMessage: `Open a new browser tab`,
          id: `codex.commandDescription.openBrowserTab`,
        },
        {
          defaultMessage: `Open the command menu`,
          id: `codex.commandDescription.openCommandMenu`,
        },
        {
          defaultMessage: `Open the voice chat control window`,
          id: `codex.commandDescription.openControlWindow`,
        },
        {
          defaultMessage: `Add a local project to {appName}`,
          id: `codex.commandDescription.openFolder`,
        },
        {
          defaultMessage: `Open the Changes tab`,
          id: `codex.commandDescription.openReviewTab`,
        },
        {
          defaultMessage: `Open the current chat in a side chat`,
          id: `codex.commandDescription.openSideChat`,
        },
        {
          defaultMessage: `Browse installed and recommended skills`,
          id: `codex.commandDescription.openSkills`,
        },
        {
          defaultMessage: `Open the current chat in a new window`,
          id: `codex.commandDescription.openThreadInNewWindow`,
        },
        {
          defaultMessage: `Format the selected Page text as a bulleted list`,
          id: `codex.commandDescription.page.formatBulletedList`,
        },
        {
          defaultMessage: `Toggle checklist formatting for the selected Page text`,
          id: `codex.commandDescription.page.formatChecklist`,
        },
        {
          defaultMessage: `Format the selected Page text as a numbered list`,
          id: `codex.commandDescription.page.formatNumberedList`,
        },
        {
          defaultMessage: `Cycle to the previous recently viewed chat`,
          id: `codex.commandDescription.previousRecentThread`,
        },
        {
          defaultMessage: `Switch to the previous tab`,
          id: `codex.commandDescription.previousTab`,
        },
        {
          defaultMessage: `Switch to the previous chat`,
          id: `codex.commandDescription.previousThread`,
        },
        {
          defaultMessage: `Start a lightweight chat in the quick composer`,
          id: `codex.commandDescription.quickChat`,
        },
        {
          defaultMessage: `Start a Voice Chat from anywhere on desktop`,
          id: `codex.commandDescription.realtimeVoice`,
        },
        {
          defaultMessage: `End the active Voice Chat`,
          id: `codex.commandDescription.realtimeVoice.endCall`,
        },
        {
          defaultMessage: `Mute or unmute your microphone during a Voice Chat`,
          id: `codex.commandDescription.realtimeVoice.toggleMicrophoneMute`,
        },
        {
          defaultMessage: `Mute or unmute Voice Chat audio`,
          id: `codex.commandDescription.realtimeVoice.toggleOutputMute`,
        },
        {
          defaultMessage: `Open the recently updated chat in this shortcut slot`,
          id: `codex.commandDescription.recentThreadSlot`,
        },
        {
          defaultMessage: `Redo the most recently undone app action`,
          id: `codex.commandDescription.redoAppAction`,
        },
        {
          defaultMessage: `Reload the active browser page`,
          id: `codex.commandDescription.reloadBrowserPage`,
        },
        {
          defaultMessage: `Rename the current chat`,
          id: `codex.commandDescription.renameThread`,
        },
        {
          defaultMessage: `Reopen the most recently closed tab`,
          id: `codex.commandDescription.reopenClosedTab`,
        },
        {
          defaultMessage: `Search and switch to a chat`,
          id: `codex.commandDescription.searchChats`,
        },
        {
          defaultMessage: `Search files`,
          id: `codex.commandDescription.searchFiles`,
        },
        {
          defaultMessage: `Open {appName} settings`,
          id: `codex.commandDescription.settings`,
        },
        {
          defaultMessage: `Show the shortcuts available right now`,
          id: `codex.commandDescription.showKeyboardShortcuts`,
        },
        {
          defaultMessage: `Show Mini from anywhere`,
          id: `codex.commandDescription.showMiniOverlay`,
        },
        {
          defaultMessage: `Enter or exit full view`,
          id: `codex.commandDescription.showWorkspaceTabView`,
        },
        {
          defaultMessage: `Step from full view to split view, hide tabs, or show tabs beside Chat`,
          id: `codex.commandDescription.stepWorkspaceLayout`,
        },
        {
          defaultMessage: `Switch to Chat`,
          id: `codex.commandDescription.switchToChat`,
        },
        {
          defaultMessage: `Switch to Codex`,
          id: `codex.commandDescription.switchToCodex`,
        },
        {
          defaultMessage: `Switch to Work`,
          id: `codex.commandDescription.switchToWork`,
        },
        {
          defaultMessage: `Start a chat that won't appear in history`,
          id: `codex.commandDescription.temporaryChat`,
        },
        {
          defaultMessage: `Open the visible chat in this shortcut slot`,
          id: `codex.commandDescription.threadSlot`,
        },
        {
          defaultMessage: `Show or hide the bottom panel`,
          id: `codex.commandDescription.toggleBottomPanel`,
        },
        {
          defaultMessage: `Show or hide the internal debug panel`,
          id: `codex.commandDescription.toggleDebugModal`,
        },
        {
          defaultMessage: `Show or hide a page's navigation, or the code viewer's file tree`,
          id: `codex.commandDescription.toggleFileTreePanel`,
        },
        {
          defaultMessage: `Expand or restore the side panel`,
          id: `codex.commandDescription.toggleMaximizeSidePanel`,
        },
        {
          defaultMessage: `Show or hide the pinned summary`,
          id: `codex.commandDescription.togglePinnedSummary`,
        },
        {
          defaultMessage: `Turn the sidebar activity view on or off`,
          id: `codex.commandDescription.togglePriorityFilter`,
        },
        {
          defaultMessage: `Show or hide Changes for the current chat`,
          id: `codex.commandDescription.toggleReviewPanel`,
        },
        {
          defaultMessage: `Show or hide Changes for the current Git-backed chat`,
          id: `codex.commandDescription.toggleReviewTab`,
        },
        {
          defaultMessage: `Show or hide the sidebar`,
          id: `codex.commandDescription.toggleSidebar`,
        },
        {
          defaultMessage: `Open the terminal panel`,
          id: `codex.commandDescription.toggleTerminal`,
        },
        {
          defaultMessage: `Pin or unpin the current chat`,
          id: `codex.commandDescription.toggleThreadPin`,
        },
        {
          defaultMessage: `Start or stop trace recording`,
          id: `codex.commandDescription.toggleTraceRecording`,
        },
        {
          defaultMessage: `Switch between Chat and tabs in full view, or show or hide tabs in split view`,
          id: `codex.commandDescription.toggleWorkspaceTabs`,
        },
        {
          defaultMessage: `Undo the most recent app action`,
          id: `codex.commandDescription.undoAppAction`,
        },
        {
          defaultMessage: `Archive chat`,
          id: `codex.commandMenuTitle.archiveThread`,
        },
        { defaultMessage: `Close Tab`, id: `codex.commandMenuTitle.closeTab` },
        { defaultMessage: `Close`, id: `codex.commandMenuTitle.closeWindow` },
        {
          defaultMessage: `Copy conversation path`,
          id: `codex.commandMenuTitle.copyConversationPath`,
        },
        {
          defaultMessage: `Copy deeplink`,
          id: `codex.commandMenuTitle.copyDeeplink`,
        },
        {
          defaultMessage: `Copy working directory`,
          id: `codex.commandMenuTitle.copyWorkingDirectory`,
        },
        { defaultMessage: `Find`, id: `codex.commandMenuTitle.findInThread` },
        {
          defaultMessage: `Focus Browser Address Bar`,
          id: `codex.commandMenuTitle.focusBrowserAddressBar`,
        },
        {
          defaultMessage: `Force Reload Browser Page`,
          id: `codex.commandMenuTitle.hardReloadBrowserPage`,
        },
        { defaultMessage: `Log Out`, id: `codex.commandMenuTitle.logOut` },
        { defaultMessage: `Back`, id: `codex.commandMenuTitle.navigateBack` },
        {
          defaultMessage: `Forward`,
          id: `codex.commandMenuTitle.navigateForward`,
        },
        {
          defaultMessage: `New standalone chat`,
          id: `codex.commandMenuTitle.newProjectlessTask`,
        },
        { defaultMessage: `New Chat`, id: `codex.commandMenuTitle.newThread` },
        {
          defaultMessage: `New Window`,
          id: `codex.commandMenuTitle.newWindow`,
        },
        {
          defaultMessage: `Next Chat`,
          id: `codex.commandMenuTitle.nextThread`,
        },
        {
          defaultMessage: `Open Browser Tab`,
          id: `codex.commandMenuTitle.openBrowserTab`,
        },
        {
          defaultMessage: `Open command menu`,
          id: `codex.commandMenuTitle.openCommandMenu`,
        },
        {
          defaultMessage: `Open Folder…`,
          id: `codex.commandMenuTitle.openFolder`,
        },
        {
          defaultMessage: `Open in New Window`,
          id: `codex.commandMenuTitle.openThreadInNewWindow`,
        },
        {
          defaultMessage: `Previous Chat`,
          id: `codex.commandMenuTitle.previousThread`,
        },
        {
          defaultMessage: `Reload Browser Page`,
          id: `codex.commandMenuTitle.reloadBrowserPage`,
        },
        {
          defaultMessage: `Rename chat`,
          id: `codex.commandMenuTitle.renameThread`,
        },
        {
          defaultMessage: `Search Chats…`,
          id: `codex.commandMenuTitle.searchChats`,
        },
        {
          defaultMessage: `Search Files…`,
          id: `codex.commandMenuTitle.searchFiles`,
        },
        { defaultMessage: `Settings…`, id: `codex.commandMenuTitle.settings` },
        {
          defaultMessage: `Keyboard Shortcuts`,
          id: `codex.commandMenuTitle.showKeyboardShortcuts`,
        },
        {
          defaultMessage: `Go to Chat 1`,
          id: `codex.commandMenuTitle.thread1`,
        },
        {
          defaultMessage: `Go to Chat 2`,
          id: `codex.commandMenuTitle.thread2`,
        },
        {
          defaultMessage: `Go to Chat 3`,
          id: `codex.commandMenuTitle.thread3`,
        },
        {
          defaultMessage: `Go to Chat 4`,
          id: `codex.commandMenuTitle.thread4`,
        },
        {
          defaultMessage: `Go to Chat 5`,
          id: `codex.commandMenuTitle.thread5`,
        },
        {
          defaultMessage: `Go to Chat 6`,
          id: `codex.commandMenuTitle.thread6`,
        },
        {
          defaultMessage: `Go to Chat 7`,
          id: `codex.commandMenuTitle.thread7`,
        },
        {
          defaultMessage: `Go to Chat 8`,
          id: `codex.commandMenuTitle.thread8`,
        },
        {
          defaultMessage: `Go to Chat 9`,
          id: `codex.commandMenuTitle.thread9`,
        },
        {
          defaultMessage: `Toggle Bottom Panel`,
          id: `codex.commandMenuTitle.toggleBottomPanel`,
        },
        {
          defaultMessage: `Toggle Pinned Summary`,
          id: `codex.commandMenuTitle.togglePinnedSummary`,
        },
        {
          defaultMessage: `Toggle Changes Panel`,
          id: `codex.commandMenuTitle.toggleReviewPanel`,
        },
        {
          defaultMessage: `Toggle Sidebar`,
          id: `codex.commandMenuTitle.toggleSidebar`,
        },
        {
          defaultMessage: `Open Terminal`,
          id: `codex.commandMenuTitle.toggleTerminal`,
        },
        {
          defaultMessage: `Pin/unpin chat`,
          id: `codex.commandMenuTitle.toggleThreadPin`,
        },
        {
          defaultMessage: `Start Trace Recording`,
          id: `codex.commandMenuTitle.toggleTraceRecording`,
        },
        {
          defaultMessage: `Creator Micro`,
          id: `codexMicro.deviceName.creatorMicro`,
        },
        { defaultMessage: `None`, id: `settings.codexMicro.actionPicker.none` },
        {
          defaultMessage: `{keycapId} keycap`,
          id: `settings.codexMicro.agentKeyPreview.keycap`,
        },
        {
          defaultMessage: `Custom assignments`,
          id: `settings.codexMicro.agentKeys.customChats`,
        },
        {
          defaultMessage: `Choose a chat, shortcut, keycap, or skill for each key`,
          id: `settings.codexMicro.agentKeys.customChatsDescription`,
        },
        {
          defaultMessage: `Choose what the six agent keys follow or trigger`,
          id: `settings.codexMicro.agentKeys.description`,
        },
        {
          defaultMessage: `Agent keys`,
          id: `settings.codexMicro.agentKeys.label`,
        },
        {
          defaultMessage: `Pinned chats`,
          id: `settings.codexMicro.agentKeys.pinnedChats`,
        },
        {
          defaultMessage: `First six chats in Pinned`,
          id: `settings.codexMicro.agentKeys.pinnedChatsDescription`,
        },
        {
          defaultMessage: `Priority chats`,
          id: `settings.codexMicro.agentKeys.priorityChats`,
        },
        {
          defaultMessage: `Waiting, unread, and active chats first`,
          id: `settings.codexMicro.agentKeys.priorityChatsDescription`,
        },
        {
          defaultMessage: `Most recent chats`,
          id: `settings.codexMicro.agentKeys.recentChats`,
        },
        {
          defaultMessage: `First six recently updated chats, pinned or unpinned`,
          id: `settings.codexMicro.agentKeys.recentChatsDescription`,
        },
        {
          defaultMessage: `Open the assigned task and focus the Codex window with a single tap instead of a double tap`,
          id: `settings.codexMicro.agentKeys.singleTap.description`,
        },
        {
          defaultMessage: `Focus Codex with a single tap`,
          id: `settings.codexMicro.agentKeys.singleTap.label`,
        },
        {
          defaultMessage: `Clear assignment`,
          id: `settings.codexMicro.analog.clearAssignment`,
        },
        {
          defaultMessage: `App`,
          id: `settings.codexMicro.analog.commands.app`,
        },
        {
          defaultMessage: `Settings`,
          id: `settings.codexMicro.analog.commands.configure`,
        },
        {
          defaultMessage: `Navigation`,
          id: `settings.codexMicro.analog.commands.navigation`,
        },
        {
          defaultMessage: `Panels`,
          id: `settings.codexMicro.analog.commands.panels`,
        },
        {
          defaultMessage: `Skill actions`,
          id: `settings.codexMicro.analog.commands.skills`,
        },
        {
          defaultMessage: `Chat`,
          id: `settings.codexMicro.analog.commands.thread`,
        },
        {
          defaultMessage: `Workspace`,
          id: `settings.codexMicro.analog.commands.workspace`,
        },
        {
          defaultMessage: `Current assignment`,
          id: `settings.codexMicro.analog.currentAssignment`,
        },
        {
          defaultMessage: `No matching actions or skills`,
          id: `settings.codexMicro.analog.noResults`,
        },
        {
          defaultMessage: `Search actions and skills`,
          id: `settings.codexMicro.analog.search.placeholder`,
        },
        { defaultMessage: `Skills`, id: `settings.codexMicro.analog.skills` },
        { defaultMessage: `Battery`, id: `settings.codexMicro.battery` },
        {
          defaultMessage: `Connected`,
          id: `settings.codexMicro.connection.connected`,
        },
        {
          defaultMessage: `Connection failed`,
          id: `settings.codexMicro.connection.connectionFailed`,
        },
        {
          defaultMessage: `Codex found your {deviceName} but couldn't connect. Codex is reconnecting automatically. If the problem continues, reconnect it and check whether a keyboard remapper or security tool is blocking access.`,
          id: `settings.codexMicro.connection.connectionFailedDescriptionByDevice`,
        },
        {
          defaultMessage: `Connected with limited functionality`,
          id: `settings.codexMicro.connection.controlUnavailable`,
        },
        {
          defaultMessage: `{deviceName} input remains available, but lighting and battery updates are temporarily unavailable`,
          id: `settings.codexMicro.connection.controlUnavailableDescriptionByDevice`,
        },
        {
          defaultMessage: `Detected`,
          id: `settings.codexMicro.connection.detected`,
        },
        {
          defaultMessage: `Discovery failed`,
          id: `settings.codexMicro.connection.discoveryFailed`,
        },
        {
          defaultMessage: `Codex couldn't check for your {deviceName}. Codex will try again automatically. If the problem continues, reconnect the device or restart Codex.`,
          id: `settings.codexMicro.connection.discoveryFailedDescriptionByDevice`,
        },
        {
          defaultMessage: `Connection`,
          id: `settings.codexMicro.connection.label`,
        },
        {
          defaultMessage: `Not detected`,
          id: `settings.codexMicro.connection.notDetected`,
        },
        {
          defaultMessage: `Connection problem`,
          id: `settings.codexMicro.connection.problem`,
        },
        {
          defaultMessage: `Codex couldn't communicate with your {deviceName}. Codex is reconnecting automatically. If the problem continues, reconnect it and try again.`,
          id: `settings.codexMicro.connection.problemDescriptionByDevice`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.codexMicro.connection.remove`,
        },
        {
          defaultMessage: `Connection interrupted`,
          id: `settings.codexMicro.connection.transportUnavailable`,
        },
        {
          defaultMessage: `Codex lost communication with your {deviceName} and is reconnecting automatically. If your computer still shows the device and the problem continues, a keyboard remapper or security tool may be blocking access. Check that tool's device rules, reconnect {deviceName}, or contact IT if it is managed.`,
          id: `settings.codexMicro.connection.transportUnavailableDescriptionByDevice`,
        },
        {
          defaultMessage: `Add text to the active prompt without sending it`,
          id: `settings.codexMicro.editor.action.insertText.description`,
        },
        {
          defaultMessage: `Assigned action`,
          id: `settings.codexMicro.editor.action.label`,
        },
        { defaultMessage: `Cancel`, id: `settings.codexMicro.editor.cancel` },
        {
          defaultMessage: `Stored in your local Codex settings`,
          id: `settings.codexMicro.editor.composerText.description`,
        },
        {
          defaultMessage: `Text to insert`,
          id: `settings.codexMicro.editor.composerText.label`,
        },
        {
          defaultMessage: `Enter text`,
          id: `settings.codexMicro.editor.composerText.placeholder`,
        },
        {
          defaultMessage: `Choose`,
          id: `settings.codexMicro.editor.customShortcut.choose`,
        },
        {
          defaultMessage: `Keycap default: {action}`,
          id: `settings.codexMicro.editor.customShortcut.defaultAction`,
        },
        {
          defaultMessage: `Unassigned`,
          id: `settings.codexMicro.editor.customShortcut.none`,
        },
        {
          defaultMessage: `Unassigned`,
          id: `settings.codexMicro.editor.customShortcut.unassigned`,
        },
        {
          defaultMessage: `Use keycap default`,
          id: `settings.codexMicro.editor.customShortcut.useDefault`,
        },
        {
          defaultMessage: `No matching keycaps`,
          id: `settings.codexMicro.editor.noKeycaps`,
        },
        { defaultMessage: `Save`, id: `settings.codexMicro.editor.save` },
        {
          defaultMessage: `Search keycaps`,
          id: `settings.codexMicro.editor.searchLabel`,
        },
        {
          defaultMessage: `Search keycaps`,
          id: `settings.codexMicro.editor.searchPlaceholder`,
        },
        {
          defaultMessage: `Choose what appears on {slotId}`,
          id: `settings.codexMicro.editor.subtitle`,
        },
        {
          defaultMessage: `Edit keycap`,
          id: `settings.codexMicro.editor.title`,
        },
        {
          defaultMessage: `{input, select, left {Assign left turn} right {Assign right turn} click {Assign click} longPress {Assign long press} other {Assign knob gesture}}`,
          id: `settings.codexMicro.encoder.assign`,
        },
        {
          defaultMessage: `Choose what each knob gesture triggers`,
          id: `settings.codexMicro.encoder.description`,
        },
        { defaultMessage: `Done`, id: `settings.codexMicro.encoder.done` },
        {
          defaultMessage: `{input, select, left {Turn left} right {Turn right} click {Click} longPress {Press and hold} other {Knob gesture}}`,
          id: `settings.codexMicro.encoder.gesture`,
        },
        {
          defaultMessage: `Knob gesture mappings`,
          id: `settings.codexMicro.encoder.inputGroup.label`,
        },
        {
          defaultMessage: `{input, select, left {Turn left} right {Turn right} click {Click} longPress {Press and hold} other {Knob gesture}}: {action}`,
          id: `settings.codexMicro.encoder.mapping`,
        },
        { defaultMessage: `None`, id: `settings.codexMicro.encoder.none` },
        {
          defaultMessage: `Search knob actions and skills`,
          id: `settings.codexMicro.encoder.search.label`,
        },
        { defaultMessage: `Knob`, id: `settings.codexMicro.encoder.title` },
        {
          defaultMessage: `Not granted`,
          id: `settings.codexMicro.inputMonitoring.denied`,
        },
        {
          defaultMessage: `Required for {deviceName} key presses on macOS`,
          id: `settings.codexMicro.inputMonitoring.descriptionByDevice`,
        },
        {
          defaultMessage: `Granted`,
          id: `settings.codexMicro.inputMonitoring.granted`,
        },
        {
          defaultMessage: `Input Monitoring`,
          id: `settings.codexMicro.inputMonitoring.label`,
        },
        {
          defaultMessage: `Open System Settings`,
          id: `settings.codexMicro.inputMonitoring.openSettings`,
        },
        {
          defaultMessage: `Unavailable`,
          id: `settings.codexMicro.inputMonitoring.unavailable`,
        },
        {
          defaultMessage: `Configure {deviceName} knob actions`,
          id: `settings.codexMicro.keyboardLayout.knob.configureByDevice`,
        },
        {
          defaultMessage: `{deviceName} knob`,
          id: `settings.codexMicro.keyboardLayout.knobByDevice`,
        },
        {
          defaultMessage: `Click`,
          id: `settings.codexMicro.keyboardLayout.knobTooltip.click`,
        },
        {
          defaultMessage: `Press and hold`,
          id: `settings.codexMicro.keyboardLayout.knobTooltip.pressAndHold`,
        },
        {
          defaultMessage: `Open {deviceName} settings`,
          id: `settings.codexMicro.keyboardLayout.knobTooltip.pressAndHoldActionByDevice`,
        },
        {
          defaultMessage: `Knob controls`,
          id: `settings.codexMicro.keyboardLayout.knobTooltip.title`,
        },
        {
          defaultMessage: `Turn left`,
          id: `settings.codexMicro.keyboardLayout.knobTooltip.turnLeft`,
        },
        {
          defaultMessage: `Turn right`,
          id: `settings.codexMicro.keyboardLayout.knobTooltip.turnRight`,
        },
        {
          defaultMessage: `Reset layout`,
          id: `settings.codexMicro.keyboardLayout.reset`,
        },
        {
          defaultMessage: `Layout`,
          id: `settings.codexMicro.keyboardLayout.title`,
        },
        {
          defaultMessage: `Add photos`,
          id: `settings.codexMicro.keycaps.addPhotos`,
        },
        {
          defaultMessage: `Approve`,
          id: `settings.codexMicro.keycaps.approve`,
        },
        {
          defaultMessage: `Open plugins`,
          id: `settings.codexMicro.keycaps.apps`,
        },
        {
          defaultMessage: `Attach files and folders`,
          id: `settings.codexMicro.keycaps.attachFiles`,
        },
        {
          defaultMessage: `Open Scheduled`,
          id: `settings.codexMicro.keycaps.automations`,
        },
        {
          defaultMessage: `Create branch`,
          id: `settings.codexMicro.keycaps.branch`,
        },
        {
          defaultMessage: `Open feedback`,
          id: `settings.codexMicro.keycaps.bug`,
        },
        {
          defaultMessage: `Send message`,
          id: `settings.codexMicro.keycaps.codex`,
        },
        {
          defaultMessage: `Available when a composer is active`,
          id: `settings.codexMicro.keycaps.composerText.description`,
        },
        {
          defaultMessage: `Assign any shortcut`,
          id: `settings.codexMicro.keycaps.custom`,
        },
        {
          defaultMessage: `Choose a shortcut to assign`,
          id: `settings.codexMicro.keycaps.custom.description`,
        },
        {
          defaultMessage: `Insert text`,
          id: `settings.codexMicro.keycaps.customComposerText`,
        },
        {
          defaultMessage: `Adds custom text to the active prompt without sending it`,
          id: `settings.codexMicro.keycaps.customComposerText.description`,
        },
        {
          defaultMessage: `Decrease reasoning effort`,
          id: `settings.codexMicro.keycaps.decreaseReasoningEffort`,
        },
        {
          defaultMessage: `Archive chat`,
          id: `settings.codexMicro.keycaps.delete`,
        },
        {
          defaultMessage: `Copy chat as Markdown`,
          id: `settings.codexMicro.keycaps.download`,
        },
        {
          defaultMessage: `Create draft PR`,
          id: `settings.codexMicro.keycaps.draftPullRequest`,
        },
        {
          defaultMessage: `Opens in your preferred browser`,
          id: `settings.codexMicro.keycaps.externalUrl.description`,
        },
        {
          defaultMessage: `Cycle speed`,
          id: `settings.codexMicro.keycaps.fast`,
        },
        {
          defaultMessage: `Open folder`,
          id: `settings.codexMicro.keycaps.folder`,
        },
        {
          defaultMessage: `Commit or push`,
          id: `settings.codexMicro.keycaps.git`,
        },
        {
          defaultMessage: `Increase reasoning effort`,
          id: `settings.codexMicro.keycaps.increaseReasoningEffort`,
        },
        {
          defaultMessage: `Merge PR`,
          id: `settings.codexMicro.keycaps.mergePullRequest`,
        },
        {
          defaultMessage: `Open browser tab`,
          id: `settings.codexMicro.keycaps.navigation`,
        },
        { defaultMessage: `New chat`, id: `settings.codexMicro.keycaps.new` },
        {
          defaultMessage: `Open OpenAI docs`,
          id: `settings.codexMicro.keycaps.oai`,
        },
        {
          defaultMessage: `Pin or unpin chat`,
          id: `settings.codexMicro.keycaps.pinThread`,
        },
        {
          defaultMessage: `Create PR`,
          id: `settings.codexMicro.keycaps.pullRequest`,
        },
        { defaultMessage: `Reject`, id: `settings.codexMicro.keycaps.reject` },
        {
          defaultMessage: `Toggle Changes`,
          id: `settings.codexMicro.keycaps.review`,
        },
        {
          defaultMessage: `Run primary action`,
          id: `settings.codexMicro.keycaps.runAction`,
        },
        {
          defaultMessage: `Open Settings`,
          id: `settings.codexMicro.keycaps.settings`,
        },
        {
          defaultMessage: `Open side chat`,
          id: `settings.codexMicro.keycaps.sideChat`,
        },
        {
          defaultMessage: `Fork chat`,
          id: `settings.codexMicro.keycaps.split`,
        },
        {
          defaultMessage: `Toggle terminal`,
          id: `settings.codexMicro.keycaps.terminal`,
        },
        {
          defaultMessage: `Write :yeet: in the composer`,
          id: `settings.codexMicro.keycaps.yeet`,
        },
        {
          defaultMessage: `Write :yolo: in the composer`,
          id: `settings.codexMicro.keycaps.yolo`,
        },
        {
          defaultMessage: `Composer navigation`,
          id: `settings.codexMicro.knob.composerNavigation`,
        },
        {
          defaultMessage: `Open or select the highlighted control`,
          id: `settings.codexMicro.knob.composerNavigationClick`,
        },
        {
          defaultMessage: `Move through composer controls and options`,
          id: `settings.codexMicro.knob.composerNavigationDescription`,
        },
        {
          defaultMessage: `Move to the next control or option`,
          id: `settings.codexMicro.knob.composerNavigationTurnLeft`,
        },
        {
          defaultMessage: `Move to the previous control or option`,
          id: `settings.codexMicro.knob.composerNavigationTurnRight`,
        },
        {
          defaultMessage: `Conversation scrolling`,
          id: `settings.codexMicro.knob.conversationScroll`,
        },
        {
          defaultMessage: `Jump to the latest message`,
          id: `settings.codexMicro.knob.conversationScrollClick`,
        },
        {
          defaultMessage: `Scroll through the active conversation`,
          id: `settings.codexMicro.knob.conversationScrollDescription`,
        },
        {
          defaultMessage: `Scroll down the conversation`,
          id: `settings.codexMicro.knob.conversationScrollTurnLeft`,
        },
        {
          defaultMessage: `Scroll up the conversation`,
          id: `settings.codexMicro.knob.conversationScrollTurnRight`,
        },
        {
          defaultMessage: `Custom assignments`,
          id: `settings.codexMicro.knob.custom`,
        },
        {
          defaultMessage: `Choose an action for each turn, click, and long press`,
          id: `settings.codexMicro.knob.customDescription`,
        },
        {
          defaultMessage: `Choose what turning the knob controls`,
          id: `settings.codexMicro.knob.description`,
        },
        { defaultMessage: `Knob`, id: `settings.codexMicro.knob.label` },
        {
          defaultMessage: `Reasoning only`,
          id: `settings.codexMicro.knob.reasoning`,
        },
        {
          defaultMessage: `Open the slider or advanced options`,
          id: `settings.codexMicro.knob.reasoningClick`,
        },
        {
          defaultMessage: `Open and adjust reasoning effort`,
          id: `settings.codexMicro.knob.reasoningDescription`,
        },
        {
          defaultMessage: `Increase reasoning effort`,
          id: `settings.codexMicro.knob.reasoningTurnLeft`,
        },
        {
          defaultMessage: `Decrease reasoning effort`,
          id: `settings.codexMicro.knob.reasoningTurnRight`,
        },
        {
          defaultMessage: `Turns lighting off after inactivity and back on when you use {deviceName} or an agent key changes color or state`,
          id: `settings.codexMicro.lightingAutoOff.descriptionByDevice`,
        },
        {
          defaultMessage: `Auto-dim`,
          id: `settings.codexMicro.lightingAutoOff.label`,
        },
        {
          defaultMessage: `Off`,
          id: `settings.codexMicro.lightingAutoOff.off`,
        },
        {
          defaultMessage: `1 hour`,
          id: `settings.codexMicro.lightingAutoOff.oneHour`,
        },
        {
          defaultMessage: `1 minute`,
          id: `settings.codexMicro.lightingAutoOff.oneMinute`,
        },
        {
          defaultMessage: `10 minutes`,
          id: `settings.codexMicro.lightingAutoOff.tenMinutes`,
        },
        {
          defaultMessage: `30 minutes`,
          id: `settings.codexMicro.lightingAutoOff.thirtyMinutes`,
        },
        {
          defaultMessage: `30 seconds`,
          id: `settings.codexMicro.lightingAutoOff.thirtySeconds`,
        },
        {
          defaultMessage: `3 minutes`,
          id: `settings.codexMicro.lightingAutoOff.threeMinutes`,
        },
        {
          defaultMessage: `Adjusts the brightness of all {deviceName} lighting`,
          id: `settings.codexMicro.lightingBrightness.descriptionByDevice`,
        },
        {
          defaultMessage: `Brightness`,
          id: `settings.codexMicro.lightingBrightness.label`,
        },
        {
          defaultMessage: `Choose how the microphone key works`,
          id: `settings.codexMicro.microphoneKey.description`,
        },
        {
          defaultMessage: `Microphone key`,
          id: `settings.codexMicro.microphoneKey.label`,
        },
        {
          defaultMessage: `Push to talk`,
          id: `settings.codexMicro.microphoneKey.pushToTalk`,
        },
        {
          defaultMessage: `Hold to dictate or double-tap to keep recording`,
          id: `settings.codexMicro.microphoneKey.pushToTalkDescription`,
        },
        {
          defaultMessage: `Map the two switches beneath the wide key separately`,
          id: `settings.codexMicro.microphoneKey.split.description`,
        },
        {
          defaultMessage: `Use separate microphone keys`,
          id: `settings.codexMicro.microphoneKey.split.label`,
        },
        {
          defaultMessage: `Start a Voice Chat`,
          id: `settings.codexMicro.microphoneKey.startVoiceChat`,
        },
        {
          defaultMessage: `Voice Chat`,
          id: `settings.codexMicro.microphoneKey.voiceChat`,
        },
        {
          defaultMessage: `Tap to start a Voice Chat or toggle your microphone, then hold to end`,
          id: `settings.codexMicro.microphoneKey.voiceChatDescription`,
        },
        { defaultMessage: `Options`, id: `settings.codexMicro.options` },
      ],
      "computer-use": [
        {
          defaultMessage: `Browser extension installed`,
          id: `plugins.browserExtension.installed`,
        },
        {
          defaultMessage: `Use the browser extension for additional control`,
          id: `plugins.browserExtension.loading`,
        },
        {
          defaultMessage: `Browser extension not installed`,
          id: `plugins.browserExtension.notInstalled`,
        },
        {
          defaultMessage: `Always ask`,
          id: `settings.browserUse.approval.alwaysAsk.label`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.browserUse.approval.neverAsk.label`,
        },
        {
          defaultMessage: `Unable to save approval setting`,
          id: `settings.browserUse.approval.saveError`,
        },
        {
          defaultMessage: `Unable to load browser settings`,
          id: `settings.browserUse.config.loadError`,
        },
        {
          defaultMessage: `Loading browser settings…`,
          id: `settings.browserUse.config.loading`,
        },
        {
          defaultMessage: `Developer mode`,
          id: `settings.browserUse.developerMode.title`,
        },
        { defaultMessage: `Add`, id: `settings.browserUse.domains.add` },
        {
          defaultMessage: `Cancel`,
          id: `settings.browserUse.domains.addDialogCancel`,
        },
        {
          defaultMessage: `Add`,
          id: `settings.browserUse.domains.addDialogConfirm`,
        },
        {
          defaultMessage: `Toggle full CDP access`,
          id: `settings.browserUse.fullCdp.ariaLabel`,
        },
        {
          defaultMessage: `Your organization has disabled this setting.`,
          id: `settings.browserUse.fullCdp.blockedByPolicy`,
        },
        {
          defaultMessage: `Allow ChatGPT to use full Chrome DevTools Protocol (CDP) access in connected Browser Use sessions. Full CDP access lets ChatGPT inspect and control sensitive browser internals that may put your data at risk.`,
          id: `settings.browserUse.fullCdp.description`,
        },
        {
          defaultMessage: `Elevated risk`,
          id: `settings.browserUse.fullCdp.elevatedRisk.label`,
        },
        {
          defaultMessage: `Enable full CDP access`,
          id: `settings.browserUse.fullCdp.label`,
        },
        {
          defaultMessage: `Ask before accessing history`,
          id: `settings.browserUse.historyApproval.alwaysAsk.description`,
        },
        {
          defaultMessage: `Choose if ChatGPT asks for approval before accessing your browser's history`,
          id: `settings.browserUse.historyApproval.description`,
        },
        {
          defaultMessage: `Do not allow access to history`,
          id: `settings.browserUse.historyApproval.disabled.description`,
        },
        {
          defaultMessage: `Disable`,
          id: `settings.browserUse.historyApproval.disabled.label`,
        },
        {
          defaultMessage: `History`,
          id: `settings.browserUse.historyApproval.label`,
        },
        {
          defaultMessage: `History access is disabled by your organization`,
          id: `settings.browserUse.historyApproval.managedDescription`,
        },
        {
          defaultMessage: `Access history without asking`,
          id: `settings.browserUse.historyApproval.neverAsk.description`,
        },
        {
          defaultMessage: `Unable to save history setting`,
          id: `settings.browserUse.historyApproval.saveError`,
        },
        {
          defaultMessage: `Managed by your enterprise admin`,
          id: `settings.browserUse.managed.explanation`,
        },
        {
          defaultMessage: `Permissions`,
          id: `settings.browserUse.permissions.title`,
        },
        {
          defaultMessage: `Agent permissions`,
          id: `settings.browserUse.policy.agentPermissions.title`,
        },
        {
          defaultMessage: `Browser permissions`,
          id: `settings.browserUse.policy.browserPermissions.title`,
        },
        {
          defaultMessage: `https://example.com`,
          id: `settings.browserUse.policyDomains.addDialogPlaceholder`,
        },
        {
          defaultMessage: `Browse`,
          id: `settings.browserUse.sitePermissions.addDialog.behaviorLabel`,
        },
        {
          defaultMessage: `Enter a valid origin, such as https://example.com or https://*.example.com`,
          id: `settings.browserUse.sitePermissions.addDialog.invalidOrigin`,
        },
        {
          defaultMessage: `These permissions match the defaults, so adding this site would not change anything`,
          id: `settings.browserUse.sitePermissions.addDialog.matchesDefaults`,
        },
        {
          defaultMessage: `More options`,
          id: `settings.browserUse.sitePermissions.addDialog.moreOptions`,
        },
        {
          defaultMessage: `Site`,
          id: `settings.browserUse.sitePermissions.addDialog.siteAriaLabel`,
        },
        {
          defaultMessage: `Site`,
          id: `settings.browserUse.sitePermissions.addDialog.siteLabel`,
        },
        {
          defaultMessage: `Choose what access ChatGPT has on a site`,
          id: `settings.browserUse.sitePermissions.addDialog.subtitle`,
        },
        {
          defaultMessage: `Add site permission`,
          id: `settings.browserUse.sitePermissions.addDialog.title`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.browserUse.sitePermissions.approvalValue.alwaysAllow`,
        },
        {
          defaultMessage: `Requires approval`,
          id: `settings.browserUse.sitePermissions.approvalValue.requiresApproval`,
        },
        {
          defaultMessage: `Debug / CDP`,
          id: `settings.browserUse.sitePermissions.cdpAccess`,
        },
        {
          defaultMessage: `Remove custom permissions for {origin}`,
          id: `settings.browserUse.sitePermissions.clearAriaLabel`,
        },
        {
          defaultMessage: `Only sites with custom permissions appear here`,
          id: `settings.browserUse.sitePermissions.customPermissionsFooter`,
        },
        {
          defaultMessage: `Allow`,
          id: `settings.browserUse.sitePermissions.defaultValue.allowed`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.browserUse.sitePermissions.defaultValue.alwaysAllowed`,
        },
        {
          defaultMessage: `Requires approval`,
          id: `settings.browserUse.sitePermissions.defaultValue.approvalRequired`,
        },
        {
          defaultMessage: `Block`,
          id: `settings.browserUse.sitePermissions.defaultValue.denied`,
        },
        {
          defaultMessage: `Download`,
          id: `settings.browserUse.sitePermissions.downloads`,
        },
        {
          defaultMessage: `Uses the default permission`,
          id: `settings.browserUse.sitePermissions.inheritedDescription`,
        },
        {
          defaultMessage: `Unable to load site permissions`,
          id: `settings.browserUse.sitePermissions.loadError`,
        },
        {
          defaultMessage: `Loading websites…`,
          id: `settings.browserUse.sitePermissions.loading`,
        },
        {
          defaultMessage: `Managed by your organization`,
          id: `settings.browserUse.sitePermissions.managedLegend`,
        },
        {
          defaultMessage: `Browsing`,
          id: `settings.browserUse.sitePermissions.matrix.browsingColumn`,
        },
        {
          defaultMessage: `Default`,
          id: `settings.browserUse.sitePermissions.matrix.defaultRow`,
        },
        {
          defaultMessage: `Downloads`,
          id: `settings.browserUse.sitePermissions.matrix.downloadsColumn`,
        },
        {
          defaultMessage: `—`,
          id: `settings.browserUse.sitePermissions.matrix.unavailableValue`,
        },
        {
          defaultMessage: `Uploads`,
          id: `settings.browserUse.sitePermissions.matrix.uploadsColumn`,
        },
        {
          defaultMessage: `Choose default permissions and add exceptions for specific sites`,
          id: `settings.browserUse.sitePermissions.matrixSubtitle`,
        },
        {
          defaultMessage: `Blocked by your network configuration`,
          id: `settings.browserUse.sitePermissions.networkBlocked`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.browserUse.sitePermissions.removeDialog.cancel`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.browserUse.sitePermissions.removeDialog.confirm`,
        },
        {
          defaultMessage: `This resets this site's custom permissions to their defaults`,
          id: `settings.browserUse.sitePermissions.removeDialog.subtitle`,
        },
        {
          defaultMessage: `Remove custom permissions for {origin}?`,
          id: `settings.browserUse.sitePermissions.removeDialog.title`,
        },
        {
          defaultMessage: `Change the default from Always allow before requiring approval for individual sites`,
          id: `settings.browserUse.sitePermissions.requiresApprovalUnavailable`,
        },
        {
          defaultMessage: `Unable to save site permissions`,
          id: `settings.browserUse.sitePermissions.saveError`,
        },
        {
          defaultMessage: `Upload`,
          id: `settings.browserUse.sitePermissions.uploads`,
        },
        {
          defaultMessage: `Allow`,
          id: `settings.browserUse.sitePermissions.value.allowed`,
        },
        {
          defaultMessage: `Block`,
          id: `settings.browserUse.sitePermissions.value.denied`,
        },
        {
          defaultMessage: `Use default`,
          id: `settings.browserUse.sitePermissions.value.useDefault`,
        },
        {
          defaultMessage: `Browse`,
          id: `settings.browserUse.sitePermissions.websiteAccess`,
        },
        {
          defaultMessage: `Toggle WebMCP`,
          id: `settings.browserUse.webMcp.ariaLabel`,
        },
        {
          defaultMessage: `Allow ChatGPT to discover and call site tools exposed by websites, including WebMCP`,
          id: `settings.browserUse.webMcp.description`,
        },
        {
          defaultMessage: `Enable site tools`,
          id: `settings.browserUse.webMcp.label`,
        },
        {
          defaultMessage: `Site tools aren't available for this account`,
          id: `settings.browserUse.webMcp.unavailableDescription`,
        },
        {
          defaultMessage: `None yet`,
          id: `settings.computerUse.allowedApps.emptyTitle`,
        },
        {
          defaultMessage: `Unable to load allowed apps.`,
          id: `settings.computerUse.allowedApps.loadError`,
        },
        {
          defaultMessage: `Loading allowed apps…`,
          id: `settings.computerUse.allowedApps.loading`,
        },
        {
          defaultMessage: `Remove {displayName}`,
          id: `settings.computerUse.allowedApps.removeAriaLabel`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.computerUse.allowedApps.removeDialogCancel`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.computerUse.allowedApps.removeDialogConfirm`,
        },
        {
          defaultMessage: `ChatGPT will ask to use “{displayName}” in the next computer use session.`,
          id: `settings.computerUse.allowedApps.removeDialogSubtitle`,
        },
        {
          defaultMessage: `Remove “{displayName}” from always allowed apps?`,
          id: `settings.computerUse.allowedApps.removeDialogTitle`,
        },
        {
          defaultMessage: `Allowed app removed`,
          id: `settings.computerUse.allowedApps.saved`,
        },
        {
          defaultMessage: `Unable to save allowed apps`,
          id: `settings.computerUse.allowedApps.saveError`,
        },
        {
          defaultMessage: `Always-allowed apps`,
          id: `settings.computerUse.allowedApps.title`,
        },
        {
          defaultMessage: `Let ChatGPT control apps on your computer`,
          id: `settings.computerUse.anyApp.description`,
        },
        { defaultMessage: `Any App`, id: `settings.computerUse.anyApp.title` },
        {
          defaultMessage: `Enable Locked use`,
          id: `settings.computerUse.backgroundAuth.ariaLabel`,
        },
        {
          defaultMessage: `Let ChatGPT use your Mac when it's locked. <a>Learn more</a>`,
          id: `settings.computerUse.backgroundAuth.description`,
        },
        {
          defaultMessage: `Locked use disabled`,
          id: `settings.computerUse.backgroundAuth.disabled`,
        },
        {
          defaultMessage: `Locked use enabled`,
          id: `settings.computerUse.backgroundAuth.enabled`,
        },
        {
          defaultMessage: `Locked use`,
          id: `settings.computerUse.backgroundAuth.label`,
        },
        {
          defaultMessage: `Unable to update Locked use`,
          id: `settings.computerUse.backgroundAuth.saveError`,
        },
        {
          defaultMessage: `Computer use`,
          id: `settings.computerUse.breadcrumb.computerUse`,
        },
        {
          defaultMessage: `Use a browser extension for added control`,
          id: `settings.computerUse.browser.description`,
        },
        {
          defaultMessage: `Hide @{browserName} in the composer`,
          id: `settings.computerUse.browser.disableTooltip`,
        },
        {
          defaultMessage: `Show @{browserName} in the composer`,
          id: `settings.computerUse.browser.enableTooltip`,
        },
        {
          defaultMessage: `Install`,
          id: `settings.computerUse.browser.installExtension`,
        },
        {
          defaultMessage: `Install the {pluginName} plugin to enable browser control`,
          id: `settings.computerUse.browser.installPluginDescription`,
        },
        {
          defaultMessage: `Loading browser settings…`,
          id: `settings.computerUse.browser.loading`,
        },
        { defaultMessage: `Manage`, id: `settings.computerUse.browser.manage` },
        {
          defaultMessage: `Unable to open browser extension settings`,
          id: `settings.computerUse.browser.openExtensionSettingsError`,
        },
        {
          defaultMessage: `Unable to open browser extension page`,
          id: `settings.computerUse.browser.openExtensionStoreError`,
        },
        {
          defaultMessage: `Reinstall extension`,
          id: `settings.computerUse.browser.reinstallExtension`,
        },
        {
          defaultMessage: `Remove extension`,
          id: `settings.computerUse.browser.removeExtension`,
        },
        {
          defaultMessage: `Toggle the @{browserName} browser reference`,
          id: `settings.computerUse.browser.toggleAria`,
        },
        {
          defaultMessage: `Installed`,
          id: `settings.computerUse.chrome.installed`,
        },
        {
          defaultMessage: `Not installed`,
          id: `settings.computerUse.chrome.notInstalled`,
        },
        {
          defaultMessage: `Permissions`,
          id: `settings.computerUse.chrome.permissions.title`,
        },
        {
          defaultMessage: `Google Chrome`,
          id: `settings.computerUse.chrome.pluginTitle`,
        },
        {
          defaultMessage: `Browser permissions`,
          id: `settings.computerUse.chrome.policy.browserPermissions.title`,
        },
        {
          defaultMessage: `Microsoft Edge`,
          id: `settings.computerUse.edge.pluginTitle`,
        },
        {
          defaultMessage: `Install`,
          id: `settings.computerUse.install.button`,
        },
        {
          defaultMessage: `Computer Use plugins unavailable`,
          id: `settings.computerUse.install.empty`,
        },
        { defaultMessage: `Control`, id: `settings.computerUse.install.title` },
        { defaultMessage: `Manage`, id: `settings.computerUse.manage` },
        {
          defaultMessage: `None yet`,
          id: `settings.computerUse.messages.allowedChats.empty`,
        },
        {
          defaultMessage: `Unable to load allowed chats`,
          id: `settings.computerUse.messages.allowedChats.loadError`,
        },
        {
          defaultMessage: `Loading allowed chats…`,
          id: `settings.computerUse.messages.allowedChats.loading`,
        },
        {
          defaultMessage: `Remove {displayName}`,
          id: `settings.computerUse.messages.allowedChats.removeAriaLabel`,
        },
        {
          defaultMessage: `Unable to remove send permission`,
          id: `settings.computerUse.messages.allowedChats.removeError`,
        },
        {
          defaultMessage: `Per-chat approvals`,
          id: `settings.computerUse.messages.allowedChats.savedApprovals`,
        },
        {
          defaultMessage: `Let ChatGPT read and send messages`,
          id: `settings.computerUse.messages.description`,
        },
        {
          defaultMessage: `Loading Messages settings…`,
          id: `settings.computerUse.messages.loading`,
        },
        {
          defaultMessage: `Messages`,
          id: `settings.computerUse.messages.pluginTitle`,
        },
        {
          defaultMessage: `Add`,
          id: `settings.computerUse.messages.readAccess.add`,
        },
        {
          defaultMessage: `Allow all chats`,
          id: `settings.computerUse.messages.readAccess.allowAll`,
        },
        {
          defaultMessage: `Saved choices, including Never allow, don't apply`,
          id: `settings.computerUse.messages.readAccess.allowAllDescription`,
        },
        {
          defaultMessage: `Allow by default`,
          id: `settings.computerUse.messages.readAccess.allowUnconfigured`,
        },
        {
          defaultMessage: `Allow reading chats without a saved choice`,
          id: `settings.computerUse.messages.readAccess.allowUnconfiguredDescription`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.computerUse.messages.readAccess.alwaysAllow`,
        },
        {
          defaultMessage: `Never allow`,
          id: `settings.computerUse.messages.readAccess.alwaysDeny`,
        },
        {
          defaultMessage: `Always ask`,
          id: `settings.computerUse.messages.readAccess.ask`,
        },
        {
          defaultMessage: `Ask by default`,
          id: `settings.computerUse.messages.readAccess.askPerChat`,
        },
        {
          defaultMessage: `Ask before reading chats without a saved choice`,
          id: `settings.computerUse.messages.readAccess.askPerChatDescription`,
        },
        {
          defaultMessage: `None yet`,
          id: `settings.computerUse.messages.readAccess.empty`,
        },
        {
          defaultMessage: `Unable to load read permissions`,
          id: `settings.computerUse.messages.readAccess.loadError`,
        },
        {
          defaultMessage: `Loading read permissions…`,
          id: `settings.computerUse.messages.readAccess.loading`,
        },
        {
          defaultMessage: `ChatGPT asks before reading chats without a saved choice to answer your requests`,
          id: `settings.computerUse.messages.readAccess.policyAskPerChatDescription`,
        },
        {
          defaultMessage: `ChatGPT can read chats without a saved choice to answer your requests`,
          id: `settings.computerUse.messages.readAccess.policyDescription`,
        },
        {
          defaultMessage: `Reading behavior`,
          id: `settings.computerUse.messages.readAccess.policyLabel`,
        },
        {
          defaultMessage: `ChatGPT can read all chats to answer your requests`,
          id: `settings.computerUse.messages.readAccess.policyOverridden`,
        },
        {
          defaultMessage: `Remove read permission for {displayName}`,
          id: `settings.computerUse.messages.readAccess.removeAriaLabel`,
        },
        {
          defaultMessage: `Unable to remove read permission`,
          id: `settings.computerUse.messages.readAccess.removeError`,
        },
        {
          defaultMessage: `Per-chat permissions`,
          id: `settings.computerUse.messages.readAccess.savedPermissions`,
        },
        {
          defaultMessage: `Unable to update read permission`,
          id: `settings.computerUse.messages.readAccess.saveError`,
        },
        {
          defaultMessage: `Read access`,
          id: `settings.computerUse.messages.readAccess.title`,
        },
        {
          defaultMessage: `Always allow sending to all chats`,
          id: `settings.computerUse.messages.sendAccess.allowAll`,
        },
        {
          defaultMessage: `When on, ChatGPT can send to any chat without asking you to approve the message or its recipients`,
          id: `settings.computerUse.messages.sendAccess.allowAllDescription`,
        },
        {
          defaultMessage: `Unable to update send permission`,
          id: `settings.computerUse.messages.sendAccess.saveError`,
        },
        {
          defaultMessage: `Send access`,
          id: `settings.computerUse.messages.sendAccess.title`,
        },
        {
          defaultMessage: `Toggle Microsoft Excel live control`,
          id: `settings.computerUse.microsoftExcel.appToggleAria`,
        },
        {
          defaultMessage: `Let ChatGPT use Microsoft Excel add-in for additional control`,
          id: `settings.computerUse.microsoftExcel.description`,
        },
        {
          defaultMessage: `Disable Microsoft Excel live control`,
          id: `settings.computerUse.microsoftExcel.disableToggleTooltip`,
        },
        {
          defaultMessage: `Enable Microsoft Excel live control`,
          id: `settings.computerUse.microsoftExcel.enableToggleTooltip`,
        },
        {
          defaultMessage: `Microsoft Excel`,
          id: `settings.computerUse.microsoftExcel.pluginTitle`,
        },
        {
          defaultMessage: `Toggle Microsoft PowerPoint live control`,
          id: `settings.computerUse.microsoftPowerPoint.appToggleAria`,
        },
        {
          defaultMessage: `Let ChatGPT use Microsoft PowerPoint add-in for additional control`,
          id: `settings.computerUse.microsoftPowerPoint.description`,
        },
        {
          defaultMessage: `Disable Microsoft PowerPoint live control`,
          id: `settings.computerUse.microsoftPowerPoint.disableToggleTooltip`,
        },
        {
          defaultMessage: `Enable Microsoft PowerPoint live control`,
          id: `settings.computerUse.microsoftPowerPoint.enableToggleTooltip`,
        },
        {
          defaultMessage: `Microsoft PowerPoint`,
          id: `settings.computerUse.microsoftPowerPoint.pluginTitle`,
        },
        {
          defaultMessage: `Toggle Microsoft Word live control`,
          id: `settings.computerUse.microsoftWord.appToggleAria`,
        },
        {
          defaultMessage: `Let ChatGPT use Microsoft Word add-in for additional control`,
          id: `settings.computerUse.microsoftWord.description`,
        },
        {
          defaultMessage: `Disable Microsoft Word live control`,
          id: `settings.computerUse.microsoftWord.disableToggleTooltip`,
        },
        {
          defaultMessage: `Enable Microsoft Word live control`,
          id: `settings.computerUse.microsoftWord.enableToggleTooltip`,
        },
        {
          defaultMessage: `Microsoft Word`,
          id: `settings.computerUse.microsoftWord.pluginTitle`,
        },
        {
          defaultMessage: `Set up extensions for more browsers`,
          id: `settings.computerUse.moreBrowsers.description`,
        },
        {
          defaultMessage: `More browsers`,
          id: `settings.computerUse.moreBrowsers.title`,
        },
        {
          defaultMessage: `Safari extension support is coming soon`,
          id: `settings.computerUse.safari.description`,
        },
        {
          defaultMessage: `Safari`,
          id: `settings.computerUse.safari.pluginTitle`,
        },
        {
          defaultMessage: `Play sounds for foreground and background clicks`,
          id: `settings.computerUse.sounds.foregroundAndBackgroundClicks`,
        },
        {
          defaultMessage: `Play sounds for foreground clicks`,
          id: `settings.computerUse.sounds.foregroundClicks`,
        },
        {
          defaultMessage: `Don’t play sounds`,
          id: `settings.computerUse.sounds.off`,
        },
        {
          defaultMessage: `Manage how ChatGPT uses other applications on your computer`,
          id: `settings.computerUse.subtitle`,
        },
      ],
      connections: [
        {
          defaultMessage: `Something went wrong connecting to the Codex CLI. Try restarting`,
          id: `appServer.error.genericRestartRequired`,
        },
        {
          defaultMessage: `You are currently logged out.`,
          id: `appServer.error.loginRequired`,
        },
        {
          defaultMessage: `Codex CLI is not installed on this remote machine`,
          id: `appServer.error.remoteCodexNotFound`,
        },
        {
          defaultMessage: `Restart now to update to {installedVersion}. Currently running {currentVersion}`,
          id: `appServer.error.restartAvailable`,
        },
        {
          defaultMessage: `Codex CLI on this environment is out of date. Update to {minVersion} or newer. Current version: {currentVersion}`,
          id: `appServer.error.unsupportedVersion`,
        },
        { defaultMessage: `Color`, id: `codex.remoteConnectionEditor.color` },
        {
          defaultMessage: `Color changes for {host} everywhere it appears`,
          id: `codex.remoteConnectionEditor.subtitle`,
        },
        {
          defaultMessage: `Edit connection`,
          id: `codex.remoteConnectionEditor.title`,
        },
        {
          defaultMessage: `Connection colors`,
          id: `codex.remoteHostColorPicker.colors`,
        },
        {
          defaultMessage: `Change connection color`,
          id: `codex.remoteHostColorPicker.pickerAriaLabel`,
        },
        {
          defaultMessage: `Connection color`,
          id: `codex.remoteHostColorPicker.title`,
        },
        {
          defaultMessage: `This lets authorized devices, such as your phone, connect to ChatGPT and control this computer remotely`,
          id: `codexMobile.setupDialog.allowHost.description`,
        },
        {
          defaultMessage: `Couldn’t enable remote control. Try again`,
          id: `codexMobile.setupDialog.allowHost.error`,
        },
        {
          defaultMessage: `Allow devices to control this computer?`,
          id: `codexMobile.setupDialog.allowHost.heading`,
        },
        {
          defaultMessage: `Allow`,
          id: `codexMobile.setupDialog.allowHost.primary`,
        },
        {
          defaultMessage: `Allow devices to control this computer?`,
          id: `codexMobile.setupDialog.allowHost.title`,
        },
        {
          defaultMessage: `Let ChatGPT navigate websites and fill out forms`,
          id: `codexMobile.setupDialog.connected.chromeExtension.description`,
        },
        {
          defaultMessage: `Set up Chrome extension`,
          id: `codexMobile.setupDialog.connected.chromeExtension.title`,
        },
        {
          defaultMessage: `Set up Chrome extension`,
          id: `codexMobile.setupDialog.connected.chromeExtension.toggle`,
        },
        {
          defaultMessage: `Let ChatGPT control apps on your Mac`,
          id: `codexMobile.setupDialog.connected.computerUse.description`,
        },
        {
          defaultMessage: `Let ChatGPT control apps on your PC`,
          id: `codexMobile.setupDialog.connected.computerUse.description.windows`,
        },
        {
          defaultMessage: `Enable computer use`,
          id: `codexMobile.setupDialog.connected.computerUse.title`,
        },
        {
          defaultMessage: `Enable computer use`,
          id: `codexMobile.setupDialog.connected.computerUse.toggle`,
        },
        {
          defaultMessage: `Make the most out of your new connection. You can change these later in Settings.`,
          id: `codexMobile.setupDialog.connected.description`,
        },
        {
          defaultMessage: `Done`,
          id: `codexMobile.setupDialog.connected.finish`,
        },
        {
          defaultMessage: `You’re connected`,
          id: `codexMobile.setupDialog.connected.heading`,
        },
        {
          defaultMessage: `Prevent sleep when this computer is plugged in and remote access is enabled`,
          id: `codexMobile.setupDialog.connected.keepAwake.description`,
        },
        {
          defaultMessage: `Keep this Mac awake`,
          id: `codexMobile.setupDialog.connected.keepAwake.title`,
        },
        {
          defaultMessage: `Keep this PC awake`,
          id: `codexMobile.setupDialog.connected.keepAwake.title.windows`,
        },
        {
          defaultMessage: `Keep this Mac awake`,
          id: `codexMobile.setupDialog.connected.keepAwake.toggle`,
        },
        {
          defaultMessage: `Keep this PC awake`,
          id: `codexMobile.setupDialog.connected.keepAwake.toggle.windows`,
        },
        {
          defaultMessage: `Control Mac apps from your phone. <a>Learn more</a>`,
          id: `codexMobile.setupDialog.connected.lockedComputerUse.description`,
        },
        {
          defaultMessage: `Use your Mac apps while locked`,
          id: `codexMobile.setupDialog.connected.lockedComputerUse.title`,
        },
        {
          defaultMessage: `Use your Mac apps while locked`,
          id: `codexMobile.setupDialog.connected.lockedComputerUse.toggle`,
        },
        {
          defaultMessage: `You’re connected`,
          id: `codexMobile.setupDialog.connected.title`,
        },
        {
          defaultMessage: `Continue chats from the ChatGPT desktop app on your phone or another device`,
          id: `codexMobile.setupDialog.initial.description`,
        },
        {
          defaultMessage: `Just send a message to start a task on your desktop`,
          id: `codexMobile.setupDialog.initial.feature.actions.description`,
        },
        {
          defaultMessage: `Start something new`,
          id: `codexMobile.setupDialog.initial.feature.actions.title`,
        },
        {
          defaultMessage: `Get notified when ChatGPT finishes a task or needs your attention`,
          id: `codexMobile.setupDialog.initial.feature.notifications.description`,
        },
        {
          defaultMessage: `Stay in the loop`,
          id: `codexMobile.setupDialog.initial.feature.notifications.title`,
        },
        {
          defaultMessage: `Continue any chat or project from the ChatGPT desktop app`,
          id: `codexMobile.setupDialog.initial.feature.threads.description`,
        },
        {
          defaultMessage: `Pick up where you left off`,
          id: `codexMobile.setupDialog.initial.feature.threads.title`,
        },
        {
          defaultMessage: `Connect your phone to this Mac`,
          id: `codexMobile.setupDialog.initial.heading`,
        },
        {
          defaultMessage: `Connect a device to this Mac`,
          id: `codexMobile.setupDialog.initial.heading.desktop`,
        },
        {
          defaultMessage: `Connect a device to this PC`,
          id: `codexMobile.setupDialog.initial.heading.windows`,
        },
        {
          defaultMessage: `Get started`,
          id: `codexMobile.setupDialog.initial.primary`,
        },
        { defaultMessage: `Later`, id: `codexMobile.setupDialog.initial.skip` },
        {
          defaultMessage: `Couldn’t check security requirements. Try again`,
          id: `codexMobile.setupDialog.initial.startSetupError`,
        },
        {
          defaultMessage: `Connect a device to this Mac`,
          id: `codexMobile.setupDialog.initial.title.desktop`,
        },
        {
          defaultMessage: `Connect a device to this PC`,
          id: `codexMobile.setupDialog.initial.title.windows`,
        },
        {
          defaultMessage: `To enable this feature, you’ll need to turn on Multi-Factor Authentication for your ChatGPT account`,
          id: `codexMobile.setupDialog.mfaRequired.description`,
        },
        {
          defaultMessage: `Turn on Multi-Factor Authentication`,
          id: `codexMobile.setupDialog.mfaRequired.heading`,
        },
        {
          defaultMessage: `Continue on chatgpt.com`,
          id: `codexMobile.setupDialog.mfaRequired.primary`,
        },
        {
          defaultMessage: `Turn on Multi-Factor Authentication`,
          id: `codexMobile.setupDialog.mfaRequired.title`,
        },
        {
          defaultMessage: `Click <strong>Set up</strong> in the <strong>Control other devices</strong> tab`,
          id: `codexMobile.setupDialog.waiting.computer.step.allow`,
        },
        {
          defaultMessage: `Open the <strong>ChatGPT desktop app</strong> on the computer you want to authorize`,
          id: `codexMobile.setupDialog.waiting.computer.step.openDesktopApp`,
        },
        {
          defaultMessage: `Go to <strong>Connections</strong> tab in settings`,
          id: `codexMobile.setupDialog.waiting.computer.step.settingsConnections`,
        },
        {
          defaultMessage: `Device type`,
          id: `codexMobile.setupDialog.waiting.deviceType`,
        },
        {
          defaultMessage: `Computer`,
          id: `codexMobile.setupDialog.waiting.deviceType.computer`,
        },
        {
          defaultMessage: `Phone`,
          id: `codexMobile.setupDialog.waiting.deviceType.phone`,
        },
        {
          defaultMessage: `Approve on your device to control this Mac remotely`,
          id: `codexMobile.setupDialog.waiting.heading.mac`,
        },
        {
          defaultMessage: `Approve on your device to control this computer remotely`,
          id: `codexMobile.setupDialog.waiting.heading.pc`,
        },
        {
          defaultMessage: `Approve on your device`,
          id: `codexMobile.setupDialog.waiting.title`,
        },
        {
          defaultMessage: `Manage connections`,
          id: `codexMobile.setupPage.connected.manageConnections`,
        },
        {
          defaultMessage: `Connect your phone to this PC`,
          id: `codexMobile.setupPage.initial.heading.windows`,
        },
        {
          defaultMessage: `ChatGPT can access your desktop—including files, apps, and your browser—to complete tasks you send from your phone. This can introduce security risks. Only connect devices that you own and trust.`,
          id: `codexMobile.setupPage.initial.securityNotice`,
        },
        {
          defaultMessage: `Scan QR code to set up a new phone or manage existing connections`,
          id: `codexMobile.setupPage.ready.description`,
        },
        {
          defaultMessage: `Phone type`,
          id: `codexMobile.setupPage.ready.phoneDeepLink.deviceType`,
        },
        {
          defaultMessage: `Remote`,
          id: `codexMobile.setupPage.ready.remoteHeading`,
        },
        {
          defaultMessage: `Set up Remote`,
          id: `codexMobile.setupPage.remoteTitle`,
        },
        {
          defaultMessage: `Click <strong>Add</strong> in the <strong>Settings > Connections > Control other devices</strong> tab on your other computer and enter this code`,
          id: `codexMobile.setupPage.waiting.computerPairingCode.caption`,
        },
        {
          defaultMessage: `Close fullscreen QR code`,
          id: `codexMobile.setupPage.waiting.pairing.closeFullscreenQrCode`,
        },
        {
          defaultMessage: `Copy pairing code`,
          id: `codexMobile.setupPage.waiting.pairing.copy`,
        },
        {
          defaultMessage: `Pairing QR code`,
          id: `codexMobile.setupPage.waiting.pairing.fullscreenQrCodeTitle`,
        },
        {
          defaultMessage: `Loading pairing code`,
          id: `codexMobile.setupPage.waiting.pairing.loading`,
        },
        {
          defaultMessage: `Refresh pairing code`,
          id: `codexMobile.setupPage.waiting.pairing.refresh`,
        },
        {
          defaultMessage: `Show QR code fullscreen`,
          id: `codexMobile.setupPage.waiting.pairing.showQrCodeFullscreen`,
        },
        {
          defaultMessage: `Pairing code unavailable`,
          id: `codexMobile.setupPage.waiting.pairing.unavailable`,
        },
        {
          defaultMessage: `Pairing code unavailable: {error}`,
          id: `codexMobile.setupPage.waiting.pairing.unavailableWithError`,
        },
        {
          defaultMessage: `Animate QR code`,
          id: `codexMobile.setupPage.waiting.phoneDeepLink.animateQrCode`,
        },
        {
          defaultMessage: `Scan to continue setup in ChatGPT`,
          id: `codexMobile.setupPage.waiting.phoneDeepLink.caption`,
        },
        {
          defaultMessage: `Android`,
          id: `codexMobile.setupPage.waiting.phoneDeepLink.deviceType.android`,
        },
        {
          defaultMessage: `iPhone`,
          id: `codexMobile.setupPage.waiting.phoneDeepLink.deviceType.ios`,
        },
        {
          defaultMessage: `QR code to continue setup in ChatGPT`,
          id: `codexMobile.setupPage.waiting.phoneDeepLink.qrCode`,
        },
        {
          defaultMessage: `Please upgrade to the latest version of the ChatGPT app to pair`,
          id: `codexMobile.setupPage.waiting.upgradeMessage`,
        },
        {
          defaultMessage: `Continue`,
          id: `electron.onboarding.login.apikey.continue`,
        },
        {
          defaultMessage: `OpenAI API key`,
          id: `electron.onboarding.login.apikey.label`,
        },
        {
          defaultMessage: `Enter API key`,
          id: `electron.onboarding.login.apikey.open`,
        },
        {
          defaultMessage: `sk-…`,
          id: `electron.onboarding.login.apikey.placeholder`,
        },
        {
          defaultMessage: `Cancel sign-in`,
          id: `electron.onboarding.login.chatgpt.cancel`,
        },
        {
          defaultMessage: `Continue with ChatGPT`,
          id: `electron.onboarding.login.chatgpt.continue`,
        },
        {
          defaultMessage: `Manage browser remote control environments`,
          id: `remoteConnections.page.browserSubheading`,
        },
        {
          defaultMessage: `You don’t have access to browser remote control in this workspace`,
          id: `settings.remoteConnections.accessOtherDevices.accessRequired`,
        },
        {
          defaultMessage: `Devices you can control from this Mac`,
          id: `settings.remoteConnections.accessOtherDevices.devices.title`,
        },
        {
          defaultMessage: `Devices you can control from this PC`,
          id: `settings.remoteConnections.accessOtherDevices.devices.title.windows`,
        },
        {
          defaultMessage: `No devices added yet`,
          id: `settings.remoteConnections.accessOtherDevices.empty`,
        },
        {
          defaultMessage: `Devices you can control from this Mac`,
          id: `settings.remoteConnections.accessOtherDevices.header.title`,
        },
        {
          defaultMessage: `Devices you can control from this PC`,
          id: `settings.remoteConnections.accessOtherDevices.header.title.windows`,
        },
        {
          defaultMessage: `Loading devices…`,
          id: `settings.remoteConnections.accessOtherDevices.loading`,
        },
        {
          defaultMessage: `Set up`,
          id: `settings.remoteConnections.accessOtherDevices.setup.action`,
        },
        {
          defaultMessage: `Access and control other devices from this computer`,
          id: `settings.remoteConnections.accessOtherDevices.setup.description`,
        },
        {
          defaultMessage: `Browser remote control isn’t available right now`,
          id: `settings.remoteConnections.accessOtherDevices.unavailable`,
        },
        {
          defaultMessage: `Sign in to ChatGPT, then refresh to add a device`,
          id: `settings.remoteConnections.add.disabled.authRequired`,
        },
        {
          defaultMessage: `Refresh connections before adding a device`,
          id: `settings.remoteConnections.add.disabled.refreshRequired`,
        },
        {
          defaultMessage: `Wait for the current connection update to finish`,
          id: `settings.remoteConnections.add.disabled.updating`,
        },
        { defaultMessage: `Add`, id: `settings.remoteConnections.add.short` },
        {
          defaultMessage: `Add remote project for {connectionName}`,
          id: `settings.remoteConnections.addRemoteProject`,
        },
        {
          defaultMessage: `Add a remote project`,
          id: `settings.remoteConnections.addRemoteProject.tooltip`,
        },
        { defaultMessage: `Back`, id: `settings.remoteConnections.auth.back` },
        {
          defaultMessage: `Close`,
          id: `settings.remoteConnections.auth.close`,
        },
        {
          defaultMessage: `Close`,
          id: `settings.remoteConnections.auth.closeIcon`,
        },
        {
          defaultMessage: `Authenticate the Codex CLI on this remote machine to continue`,
          id: `settings.remoteConnections.auth.description`,
        },
        {
          defaultMessage: `Sign-in failed: {message}`,
          id: `settings.remoteConnections.auth.error`,
        },
        {
          defaultMessage: `Login required`,
          id: `settings.remoteConnections.auth.title`,
        },
        {
          defaultMessage: `Authorize on chatgpt.com`,
          id: `settings.remoteConnections.authorizationDialog.authorize`,
        },
        {
          defaultMessage: `Authorize this Mac to control other devices signed in to your ChatGPT account`,
          id: `settings.remoteConnections.authorizationDialog.description`,
        },
        {
          defaultMessage: `Authorize this PC to control other devices signed in to your ChatGPT account`,
          id: `settings.remoteConnections.authorizationDialog.description.windows`,
        },
        {
          defaultMessage: `Control other devices from this Mac`,
          id: `settings.remoteConnections.authorizationDialog.heading`,
        },
        {
          defaultMessage: `Control other devices from this PC`,
          id: `settings.remoteConnections.authorizationDialog.heading.windows`,
        },
        {
          defaultMessage: `Control other devices from this Mac`,
          id: `settings.remoteConnections.authorizationDialog.title`,
        },
        {
          defaultMessage: `Control other devices from this PC`,
          id: `settings.remoteConnections.authorizationDialog.title.windows`,
        },
        {
          defaultMessage: `Failed to update connection`,
          id: `settings.remoteConnections.connectToggle.error`,
        },
        {
          defaultMessage: `Delete`,
          id: `settings.remoteConnections.deleteConnection`,
        },
        {
          defaultMessage: `Alias`,
          id: `settings.remoteConnections.details.alias`,
        },
        {
          defaultMessage: `Allow connections`,
          id: `settings.remoteConnections.details.allowConnections`,
        },
        {
          defaultMessage: `Allow`,
          id: `settings.remoteConnections.details.allowSignedInDevicesDialog.allow`,
        },
        {
          defaultMessage: `iPhone Pro and Samsung Galaxy devices connected to ChatGPT on a computer`,
          id: `settings.remoteConnections.details.allowSignedInDevicesDialog.artworkAlt`,
        },
        {
          defaultMessage: `This will allow authorized devices like your phone to discover and control ChatGPT on this connection`,
          id: `settings.remoteConnections.details.allowSignedInDevicesDialog.description`,
        },
        {
          defaultMessage: `Allow devices to control this connection?`,
          id: `settings.remoteConnections.details.allowSignedInDevicesDialog.title`,
        },
        {
          defaultMessage: `Available from signed-in devices`,
          id: `settings.remoteConnections.details.availableFromSignedInDevices`,
        },
        {
          defaultMessage: `Connect`,
          id: `settings.remoteConnections.details.availableFromSignedInDevicesConnect`,
        },
        {
          defaultMessage: `Allow ChatGPT apps signed into your account to use this device`,
          id: `settings.remoteConnections.details.availableFromSignedInDevicesDescription`,
        },
        {
          defaultMessage: `Couldn’t update signed-in device availability`,
          id: `settings.remoteConnections.details.availableFromSignedInDevicesUpdateError`,
        },
        {
          defaultMessage: `Control from phone or other device`,
          id: `settings.remoteConnections.details.controlFromPhoneOrOtherDevice`,
        },
        {
          defaultMessage: `Copied to clipboard`,
          id: `settings.remoteConnections.details.copySuccess`,
        },
        {
          defaultMessage: `Host`,
          id: `settings.remoteConnections.details.host`,
        },
        {
          defaultMessage: `Identity`,
          id: `settings.remoteConnections.details.identity`,
        },
        {
          defaultMessage: `Port`,
          id: `settings.remoteConnections.details.port`,
        },
        {
          defaultMessage: `Could not load devices for pairing`,
          id: `settings.remoteConnections.details.sshRemoteControlPairing.deviceListError`,
        },
        {
          defaultMessage: `Approve on your device to use this connection remotely`,
          id: `settings.remoteConnections.details.sshRemoteControlPairing.heading`,
        },
        {
          defaultMessage: `Version`,
          id: `settings.remoteConnections.details.version`,
        },
        {
          defaultMessage: `Distro`,
          id: `settings.remoteConnections.details.wslDistro`,
        },
        {
          defaultMessage: `Details`,
          id: `settings.remoteConnections.detailsMenu`,
        },
        {
          defaultMessage: `No device connections found. Add a new connection to get started`,
          id: `settings.remoteConnections.deviceConnections.empty`,
        },
        {
          defaultMessage: `Please update ChatGPT on the remote device to the latest version`,
          id: `settings.remoteConnections.deviceConnections.remoteCodexUpdateRequiredSubtitle`,
        },
        {
          defaultMessage: `Requires authorization · Offline`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceAuthorizationRequiredOfflineSubtitle`,
        },
        {
          defaultMessage: `Requires authorization`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceAuthorizationRequiredSubtitle`,
        },
        {
          defaultMessage: `Confirming connection`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceConfirmingConnectionSubtitle`,
        },
        {
          defaultMessage: `Connecting`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceConnectingSubtitle`,
        },
        {
          defaultMessage: `Connection failed`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceConnectionFailedSubtitle`,
        },
        {
          defaultMessage: `Disconnected`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceDisconnectedSubtitle`,
        },
        {
          defaultMessage: `Initializing secure connection`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceInitializingSubtitle`,
        },
        {
          defaultMessage: `Offline`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceOfflineSubtitle`,
        },
        {
          defaultMessage: `Connected`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceOnlineSubtitle`,
        },
        {
          defaultMessage: `Signed in device`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceSubtitle`,
        },
        {
          defaultMessage: `Waiting for device`,
          id: `settings.remoteConnections.deviceConnections.signedInDeviceWaitingForDeviceSubtitle`,
        },
        {
          defaultMessage: `SSH`,
          id: `settings.remoteConnections.deviceConnections.sshSubtitle`,
        },
        {
          defaultMessage: `WSL`,
          id: `settings.remoteConnections.deviceConnections.wslSubtitle`,
        },
        {
          defaultMessage: `Add SSH connection`,
          id: `settings.remoteConnections.dialog.addTitle`,
        },
        {
          defaultMessage: `Save`,
          id: `settings.remoteConnections.dialog.apply`,
        },
        {
          defaultMessage: `SSH authentication method`,
          id: `settings.remoteConnections.dialog.authMode.ariaLabel`,
        },
        {
          defaultMessage: `Identity`,
          id: `settings.remoteConnections.dialog.authMode.identity`,
        },
        {
          defaultMessage: `No Auth`,
          id: `settings.remoteConnections.dialog.authMode.none`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.remoteConnections.dialog.cancel`,
        },
        {
          defaultMessage: `Close`,
          id: `settings.remoteConnections.dialog.close`,
        },
        {
          defaultMessage: `Edit connection`,
          id: `settings.remoteConnections.dialog.editTitle`,
        },
        {
          defaultMessage: `Alias`,
          id: `settings.remoteConnections.dialog.field.alias`,
        },
        {
          defaultMessage: `Display name`,
          id: `settings.remoteConnections.dialog.field.displayName`,
        },
        {
          defaultMessage: `A connection with this display name already exists`,
          id: `settings.remoteConnections.dialog.field.displayName.duplicateError`,
        },
        {
          defaultMessage: `Display name is required`,
          id: `settings.remoteConnections.dialog.field.displayName.error`,
        },
        {
          defaultMessage: `Identity file path`,
          id: `settings.remoteConnections.dialog.field.identity`,
        },
        {
          defaultMessage: `Identity file path is required`,
          id: `settings.remoteConnections.dialog.field.identity.error`,
        },
        {
          defaultMessage: `(optional)`,
          id: `settings.remoteConnections.dialog.field.optional`,
        },
        {
          defaultMessage: `Hostname`,
          id: `settings.remoteConnections.dialog.field.sshHost`,
        },
        {
          defaultMessage: `Hostname is required`,
          id: `settings.remoteConnections.dialog.field.sshHost.error`,
        },
        {
          defaultMessage: `host.com or user@host.com`,
          id: `settings.remoteConnections.dialog.field.sshHost.placeholder`,
        },
        {
          defaultMessage: `SSH port`,
          id: `settings.remoteConnections.dialog.field.sshPort`,
        },
        {
          defaultMessage: `SSH port must be an integer`,
          id: `settings.remoteConnections.dialog.field.sshPort.intError`,
        },
        {
          defaultMessage: `SSH port must be between 1 and 65535`,
          id: `settings.remoteConnections.dialog.field.sshPort.rangeError`,
        },
        {
          defaultMessage: `Add manually`,
          id: `settings.remoteConnections.discoveryDialog.addManually`,
        },
        {
          defaultMessage: `No SSH connections found`,
          id: `settings.remoteConnections.discoveryDialog.empty`,
        },
        {
          defaultMessage: `Refresh`,
          id: `settings.remoteConnections.discoveryDialog.refresh`,
        },
        {
          defaultMessage: `Add`,
          id: `settings.remoteConnections.discoveryDialog.save`,
        },
        {
          defaultMessage: `Add SSH Connection`,
          id: `settings.remoteConnections.discoveryDialog.title`,
        },
        {
          defaultMessage: `Select {connectionName}`,
          id: `settings.remoteConnections.discoveryDialog.toggleSelection`,
        },
        {
          defaultMessage: `Edit connection`,
          id: `settings.remoteConnections.editConnection`,
        },
        {
          defaultMessage: `SSH connection failed`,
          id: `settings.remoteConnections.genericSshError`,
        },
        {
          defaultMessage: `Error details`,
          id: `settings.remoteConnections.genericSshError.details`,
        },
        {
          defaultMessage: `WSL connection failed`,
          id: `settings.remoteConnections.genericWslError`,
        },
        {
          defaultMessage: `Error details`,
          id: `settings.remoteConnections.genericWslError.details`,
        },
        {
          defaultMessage: `Failed to install Codex CLI`,
          id: `settings.remoteConnections.installCodex.error`,
        },
        {
          defaultMessage: `Prevent sleep when computer is plugged in and remote access is enabled`,
          id: `settings.remoteConnections.localHost.keepLive.description`,
        },
        {
          defaultMessage: `Keep this Mac awake`,
          id: `settings.remoteConnections.localHost.keepLive.label`,
        },
        {
          defaultMessage: `Keep this PC awake`,
          id: `settings.remoteConnections.localHost.keepLive.label.windows`,
        },
        {
          defaultMessage: `Other settings`,
          id: `settings.remoteConnections.localHost.otherSettings.title`,
        },
        {
          defaultMessage: `Authorized devices on your ChatGPT account can discover and control this device`,
          id: `settings.remoteConnections.localHost.remoteControl.description`,
        },
        {
          defaultMessage: `Allow this device to be discovered and controlled`,
          id: `settings.remoteConnections.localHost.remoteControl.label`,
        },
        {
          defaultMessage: `Allow connections`,
          id: `settings.remoteConnections.localHost.remoteControl.label.oneToOnePairing`,
        },
        {
          defaultMessage: `Couldn’t update remote control availability`,
          id: `settings.remoteConnections.localHost.remoteControlUpdateError`,
        },
        { defaultMessage: `Logout`, id: `settings.remoteConnections.logout` },
        {
          defaultMessage: `Failed to log out of connection`,
          id: `settings.remoteConnections.logout.error`,
        },
        {
          defaultMessage: `Manage devices for {connectionName}`,
          id: `settings.remoteConnections.manageRemoteControlDevices`,
        },
        {
          defaultMessage: `Failed to add device`,
          id: `settings.remoteConnections.manualPairingDialog.error`,
        },
        { defaultMessage: `Refresh`, id: `settings.remoteConnections.refresh` },
        {
          defaultMessage: `Failed to refresh remote connections`,
          id: `settings.remoteConnections.refresh.error`,
        },
        {
          defaultMessage: `Refreshed remote connections`,
          id: `settings.remoteConnections.refresh.success`,
        },
        {
          defaultMessage: `Couldn’t start device pairing`,
          id: `settings.remoteConnections.remoteControlAddDeviceError`,
        },
        {
          defaultMessage: `Authorized device`,
          id: `settings.remoteConnections.remoteControlClients.authorized`,
        },
        {
          defaultMessage: `Devices that can control this Mac`,
          id: `settings.remoteConnections.remoteControlClients.devices.title`,
        },
        {
          defaultMessage: `Devices that can control this connection`,
          id: `settings.remoteConnections.remoteControlClients.devices.title.ssh`,
        },
        {
          defaultMessage: `Devices that can control this PC`,
          id: `settings.remoteConnections.remoteControlClients.devices.title.windows`,
        },
        {
          defaultMessage: `Add device to control this Mac remotely`,
          id: `settings.remoteConnections.remoteControlClients.empty`,
        },
        {
          defaultMessage: `Add a device to control this connection remotely`,
          id: `settings.remoteConnections.remoteControlClients.empty.ssh`,
        },
        {
          defaultMessage: `Add device to control this PC remotely`,
          id: `settings.remoteConnections.remoteControlClients.empty.windows`,
        },
        {
          defaultMessage: `Last connected {date}`,
          id: `settings.remoteConnections.remoteControlClients.lastSeen`,
        },
        {
          defaultMessage: `Sign in to ChatGPT again, then retry`,
          id: `settings.remoteConnections.remoteControlClients.loadError.authRequired`,
        },
        {
          defaultMessage: `Retry to load devices that can control this computer`,
          id: `settings.remoteConnections.remoteControlClients.loadError.generic`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.remoteConnections.remoteControlClients.loadError.retry`,
        },
        {
          defaultMessage: `Couldn’t load device list`,
          id: `settings.remoteConnections.remoteControlClients.loadError.title`,
        },
        {
          defaultMessage: `Loading device list`,
          id: `settings.remoteConnections.remoteControlClients.loading`,
        },
        {
          defaultMessage: `Revoke access`,
          id: `settings.remoteConnections.remoteControlClients.revoke`,
        },
        {
          defaultMessage: `Failed to revoke device access`,
          id: `settings.remoteConnections.remoteControlClients.revoke.error`,
        },
        {
          defaultMessage: `Revoked device access`,
          id: `settings.remoteConnections.remoteControlClients.revoke.success`,
        },
        {
          defaultMessage: `Set up`,
          id: `settings.remoteConnections.remoteControlClients.setup.action`,
        },
        {
          defaultMessage: `Control this Mac from your phone or other device`,
          id: `settings.remoteConnections.remoteControlClients.setup.description`,
        },
        {
          defaultMessage: `Control this PC from your phone or other device`,
          id: `settings.remoteConnections.remoteControlClients.setup.description.windows`,
        },
        {
          defaultMessage: `No signed-in devices available`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.empty`,
        },
        {
          defaultMessage: `Last used {date}`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.lastUsed`,
        },
        {
          defaultMessage: `Don’t see your device here?`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.missingDevice`,
        },
        {
          defaultMessage: `Offline`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.offline`,
        },
        {
          defaultMessage: `Online`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.online`,
        },
        {
          defaultMessage: `Refresh`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.refresh`,
        },
        {
          defaultMessage: `Add`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.save`,
        },
        {
          defaultMessage: `Add device`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.title`,
        },
        {
          defaultMessage: `Select {connectionName}`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.toggleSelection`,
        },
        {
          defaultMessage: `Click “{setupLabel}” to make your device discoverable`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.clickSetup`,
        },
        {
          defaultMessage: `Or turn on {settingLabel} if the device is already set up`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.enableHost`,
        },
        {
          defaultMessage: `Go to the ChatGPT app on your device`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.openApp`,
        },
        {
          defaultMessage: `Open Connections tab`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.openConnections`,
        },
        {
          defaultMessage: `Allow this Mac to be discovered and controlled`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.settingLabel`,
        },
        {
          defaultMessage: `Allow this PC to be discovered and controlled`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.settingLabel.windows`,
        },
        {
          defaultMessage: `Set up`,
          id: `settings.remoteConnections.remoteControlDiscoveryDialog.tooltip.setupLabel`,
        },
        {
          defaultMessage: `Connect to the SSH host to finish adding this project`,
          id: `settings.remoteConnections.remoteProjectPath.connectFirst`,
        },
        {
          defaultMessage: `Remote project folder must be an absolute path`,
          id: `settings.remoteConnections.remoteProjectPath.invalid`,
        },
        {
          defaultMessage: `Restart connection`,
          id: `settings.remoteConnections.restartConnection`,
        },
        {
          defaultMessage: `Update details`,
          id: `settings.remoteConnections.restartNotice.details`,
        },
        {
          defaultMessage: `<restart>Restart</restart> to update your CLI version`,
          id: `settings.remoteConnections.restartNotice.message`,
        },
        {
          defaultMessage: `Update available: {installedVersion}. Currently running {currentVersion}`,
          id: `settings.remoteConnections.restartNotice.tooltip`,
        },
        {
          defaultMessage: `Failed to save remote connections`,
          id: `settings.remoteConnections.save.error`,
        },
        {
          defaultMessage: `Saved remote connections`,
          id: `settings.remoteConnections.save.success`,
        },
        {
          defaultMessage: `Settings`,
          id: `settings.remoteConnections.settingsMenu`,
        },
        {
          defaultMessage: `Connect to a remote device through SSH connection`,
          id: `settings.remoteConnections.ssh.empty`,
        },
        {
          defaultMessage: `SSH connections from this Mac`,
          id: `settings.remoteConnections.ssh.header.title`,
        },
        {
          defaultMessage: `SSH connections from this PC`,
          id: `settings.remoteConnections.ssh.header.title.windows`,
        },
        {
          defaultMessage: `Loading SSH connections…`,
          id: `settings.remoteConnections.ssh.loading`,
        },
        {
          defaultMessage: `{connectionName} actions`,
          id: `settings.remoteConnections.table.actions.ariaLabel`,
        },
        {
          defaultMessage: `Connect {connectionName}`,
          id: `settings.remoteConnections.table.autoConnect.ariaLabel`,
        },
        {
          defaultMessage: `Connect {connectionName} remotely`,
          id: `settings.remoteConnections.table.sshRemoteControlPairing.ariaLabel`,
        },
        {
          defaultMessage: `Control from your phone or other device`,
          id: `settings.remoteConnections.table.sshRemoteControlPairing.tooltip`,
        },
        {
          defaultMessage: `Control other devices`,
          id: `settings.remoteConnections.tabs.accessOtherDevices`,
        },
        {
          defaultMessage: `Connections view`,
          id: `settings.remoteConnections.tabs.ariaLabel`,
        },
        {
          defaultMessage: `Control this Mac`,
          id: `settings.remoteConnections.tabs.controlThisMac`,
        },
        {
          defaultMessage: `Control this PC`,
          id: `settings.remoteConnections.tabs.controlThisMac.windows`,
        },
        { defaultMessage: `SSH`, id: `settings.remoteConnections.tabs.ssh` },
        { defaultMessage: `WSL`, id: `settings.remoteConnections.tabs.wsl` },
        {
          defaultMessage: `Update your CLI version`,
          id: `settings.remoteConnections.updateRequiredInline`,
        },
        {
          defaultMessage: `Update details`,
          id: `settings.remoteConnections.updateRequiredInline.details`,
        },
        {
          defaultMessage: `Minimum required: {minRequiredVersion}. Currently installed: {currentVersion}`,
          id: `settings.remoteConnections.updateRequiredInline.tooltip`,
        },
        {
          defaultMessage: `Open your WSL distro and update the Codex CLI to {minRequiredVersion} or newer. Currently installed: {currentVersion}`,
          id: `settings.remoteConnections.updateRequiredInline.wslTooltip`,
        },
        {
          defaultMessage: `WSL connections`,
          id: `settings.remoteConnections.wsl.header.title`,
        },
        {
          defaultMessage: `Loading WSL connections…`,
          id: `settings.remoteConnections.wsl.loading`,
        },
        {
          defaultMessage: `Remote control authorized`,
          id: `settings.remoteControlConnections.authorize.success`,
        },
        {
          defaultMessage: `Sign in to ChatGPT, then refresh to load remote control environments`,
          id: `settings.remoteControlConnections.authRequired`,
        },
        {
          defaultMessage: `busy`,
          id: `settings.remoteControlConnections.availability.busy`,
        },
        {
          defaultMessage: `Connecting`,
          id: `settings.remoteControlConnections.availability.connecting`,
        },
        {
          defaultMessage: `Connection failed`,
          id: `settings.remoteControlConnections.availability.connectionFailed`,
        },
        {
          defaultMessage: `offline`,
          id: `settings.remoteControlConnections.availability.offline`,
        },
        {
          defaultMessage: `online`,
          id: `settings.remoteControlConnections.availability.online`,
        },
        {
          defaultMessage: `Please update ChatGPT on the remote device to the latest version`,
          id: `settings.remoteControlConnections.availability.remoteCodexUpdateRequired`,
        },
        {
          defaultMessage: `This device is offline. Refresh to check again`,
          id: `settings.remoteControlConnections.connect.offlineTooltip`,
        },
        {
          defaultMessage: `Failed to delete remote control environment`,
          id: `settings.remoteControlConnections.delete.error`,
        },
        {
          defaultMessage: `Only offline environments can be deleted`,
          id: `settings.remoteControlConnections.delete.offlineOnly`,
        },
        {
          defaultMessage: `Deleted remote control environment`,
          id: `settings.remoteControlConnections.delete.success`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.remoteControlConnections.deleteDialog.cancel`,
        },
        {
          defaultMessage: `Delete`,
          id: `settings.remoteControlConnections.deleteDialog.confirm`,
        },
        {
          defaultMessage: `This removes the environment and its remote control tasks from ChatGPT. This cannot be undone.`,
          id: `settings.remoteControlConnections.deleteDialog.subtitle`,
        },
        {
          defaultMessage: `Delete {connectionName}?`,
          id: `settings.remoteControlConnections.deleteDialog.title`,
        },
        {
          defaultMessage: `Host`,
          id: `settings.remoteControlConnections.details.host`,
        },
        {
          defaultMessage: `Last seen`,
          id: `settings.remoteControlConnections.details.lastSeen`,
        },
        {
          defaultMessage: `OS / arch`,
          id: `settings.remoteControlConnections.details.platform`,
        },
        {
          defaultMessage: `Version`,
          id: `settings.remoteControlConnections.details.version`,
        },
        {
          defaultMessage: `Rename`,
          id: `settings.remoteControlConnections.rename`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.remoteControlConnections.rename.cancel`,
        },
        {
          defaultMessage: `Failed to rename remote control environment`,
          id: `settings.remoteControlConnections.rename.error`,
        },
        {
          defaultMessage: `Display name`,
          id: `settings.remoteControlConnections.rename.inputLabel`,
        },
        {
          defaultMessage: `Save`,
          id: `settings.remoteControlConnections.rename.save`,
        },
        {
          defaultMessage: `Renamed remote control environment`,
          id: `settings.remoteControlConnections.rename.success`,
        },
        {
          defaultMessage: `Connect {connectionName}`,
          id: `settings.remoteControlConnections.table.connect.ariaLabel`,
        },
        {
          defaultMessage: `Version details`,
          id: `settings.remoteControlConnections.updateRequired.versionDetails`,
        },
        {
          defaultMessage: `Current app-server version: {currentVersion}. Minimum required app-server version: {minRequiredVersion}`,
          id: `settings.remoteControlConnections.updateRequired.versionTooltip`,
        },
        {
          defaultMessage: `Reconnecting…`,
          id: `sidebarElectron.connectionStatus.reconnecting`,
        },
        {
          defaultMessage: `Connected`,
          id: `threadPage.remoteConnectionStatusBadge.connected`,
        },
        {
          defaultMessage: `Connecting`,
          id: `threadPage.remoteConnectionStatusBadge.connecting`,
        },
        {
          defaultMessage: `Disconnected`,
          id: `threadPage.remoteConnectionStatusBadge.disconnected`,
        },
        {
          defaultMessage: `Error`,
          id: `threadPage.remoteConnectionStatusBadge.error`,
        },
        {
          defaultMessage: `See Settings to connect`,
          id: `threadPage.remoteConnectionStatusBadge.goToSettings`,
        },
        {
          defaultMessage: `Install Codex CLI`,
          id: `threadPage.remoteConnectionStatusBadge.installCodex`,
        },
        {
          defaultMessage: `Installing…`,
          id: `threadPage.remoteConnectionStatusBadge.installingCodex`,
        },
        {
          defaultMessage: `Sign in to Codex`,
          id: `threadPage.remoteConnectionStatusBadge.login`,
        },
        {
          defaultMessage: `Reconnect`,
          id: `threadPage.remoteConnectionStatusBadge.reconnect`,
        },
        {
          defaultMessage: `Codex CLI not installed`,
          id: `threadPage.remoteConnectionStatusBadge.remoteCodexNotFound`,
        },
        {
          defaultMessage: `Restarting`,
          id: `threadPage.remoteConnectionStatusBadge.restarting`,
        },
        {
          defaultMessage: `Restart now`,
          id: `threadPage.remoteConnectionStatusBadge.restartNow`,
        },
        {
          defaultMessage: `Restarting will stop the running Codex CLI process and any ongoing tasks on this remote host`,
          id: `threadPage.remoteConnectionStatusBadge.restartNowTooltip`,
        },
        {
          defaultMessage: `Restart required`,
          id: `threadPage.remoteConnectionStatusBadge.restartRequired`,
        },
        {
          defaultMessage: `Login required`,
          id: `threadPage.remoteConnectionStatusBadge.unauthed`,
        },
        {
          defaultMessage: `Update Codex CLI`,
          id: `threadPage.remoteConnectionStatusBadge.updateCodex`,
        },
        {
          defaultMessage: `Update required`,
          id: `threadPage.remoteConnectionStatusBadge.updateRequired`,
        },
        {
          defaultMessage: `Codex CLI in WSL is out of date. Open your WSL distro and update the Codex CLI to {minRequiredVersion} or newer. Current version: {currentVersion}`,
          id: `threadPage.remoteConnectionStatusBadge.updateWslCodexMessage`,
        },
        {
          defaultMessage: `Updating…`,
          id: `threadPage.remoteConnectionStatusBadge.updatingCodex`,
        },
      ],
      "consumer-view": [
        {
          defaultMessage: `<{threshold}`,
          id: `consumerAnalyticsPreview.limitHistory.belowPrecision`,
        },
        {
          defaultMessage: `Breakdown isn't available for this period`,
          id: `consumerAnalyticsPreview.limitHistory.breakdownUnavailable`,
        },
        {
          defaultMessage: `See what used each of your plan limits`,
          id: `consumerAnalyticsPreview.limitHistory.description`,
        },
        {
          defaultMessage: `No limit periods in this date range`,
          id: `consumerAnalyticsPreview.limitHistory.empty`,
        },
        {
          defaultMessage: `Couldn't load limit history`,
          id: `consumerAnalyticsPreview.limitHistory.error`,
        },
        {
          defaultMessage: `{limit, select, fiveHour {5-hour limits} other {Weekly limits}}`,
          id: `consumerAnalyticsPreview.limitHistory.limitHeading`,
        },
        {
          defaultMessage: `Loading limit history…`,
          id: `consumerAnalyticsPreview.limitHistory.loading`,
        },
        {
          defaultMessage: `No usage to show for this breakdown`,
          id: `consumerAnalyticsPreview.limitHistory.noContributions`,
        },
        {
          defaultMessage: `{limit, select, fiveHour {5-hour period} other {Weekly period}} from {start} to {end} UTC{current, select, yes {, current at last update} other {}}`,
          id: `consumerAnalyticsPreview.limitHistory.openPeriod`,
        },
        {
          defaultMessage: `Some periods aren't available yet`,
          id: `consumerAnalyticsPreview.limitHistory.partial`,
        },
        {
          defaultMessage: `Period`,
          id: `consumerAnalyticsPreview.limitHistory.period`,
        },
        {
          defaultMessage: `Retry`,
          id: `consumerAnalyticsPreview.limitHistory.retry`,
        },
        {
          defaultMessage: `Group plan usage history`,
          id: `consumerAnalyticsPreview.limitHistory.sharedGroup`,
        },
        {
          defaultMessage: `{limit, select, fiveHour {5-hour limits} other {Weekly limits}}`,
          id: `consumerAnalyticsPreview.limitHistory.tableName`,
        },
        {
          defaultMessage: `Plan usage history`,
          id: `consumerAnalyticsPreview.limitHistory.title`,
        },
        {
          defaultMessage: `{expanded, select, yes {Show less} other {Show more}}`,
          id: `consumerAnalyticsPreview.limitHistory.toggleRows`,
        },
        {
          defaultMessage: `Not available`,
          id: `consumerAnalyticsPreview.limitHistory.totalUnavailable`,
        },
        {
          defaultMessage: `Limit history isn't available yet`,
          id: `consumerAnalyticsPreview.limitHistory.unavailable`,
        },
        {
          defaultMessage: `% of limit used`,
          id: `consumerAnalyticsPreview.limitHistory.used`,
        },
        {
          defaultMessage: `{breakdown, select, feature {By feature} model {By model} surface {By surface} other {By turn start}}`,
          id: `consumerUsage.breakdown.label`,
        },
        {
          defaultMessage: `Amounts and period boundaries are approximate`,
          id: `consumerUsage.limitHistory.approximateAmounts`,
        },
        {
          defaultMessage: `Usage as of {asOf}`,
          id: `consumerUsage.limitHistory.bucketDataAsOf`,
        },
        {
          defaultMessage: `Calculations run daily. Usage for this period may be out of date.`,
          id: `consumerUsage.limitHistory.dailyCalculationNotice`,
        },
        {
          defaultMessage: `About plan usage history`,
          id: `consumerUsage.limitHistory.details`,
        },
        {
          defaultMessage: `Some usage is unavailable; this period may be incomplete`,
          id: `consumerUsage.limitHistory.incompleteAccounting`,
        },
        {
          defaultMessage: `Usage may be out of date`,
          id: `consumerUsage.limitHistory.staleUsage`,
        },
        {
          defaultMessage: `By turn start includes Tasks only; percentages use the full period limit`,
          id: `consumerUsage.limitHistory.tasksOnly`,
        },
        {
          defaultMessage: `{key, select,
        agent_created_thread {Agent-created tasks}
        agent_forked_thread {Agent-forked tasks}
        ambient_suggestion_safety {Suggestion safety checks}
        ambient_suggestion_task {Suggested tasks}
        ambient_suggestions {Proactive suggestions}
        automated_review {Automated code review}
        automation {Automations}
        avatar_quick_chat {Avatar chats}
        chatgpt_handoff {ChatGPT handoffs}
        code_review {Code review}
        codex_replay {Codex replay}
        codex_web_code_review {Cloud code review}
        codex_web_pr {Cloud coding}
        codex_web_qa {Cloud questions}
        codex_web_security_review {Cloud security review}
        commit_message {Commit messages}
        commit_pull_request_message {Commit and PR descriptions}
        computer_history {Computer history}
        conversation_digest {Conversation digests}
        conversational_onboarding {Onboarding}
        dictation_cleanup {Dictation cleanup}
        guardian_classifier {Auto review checks}
        guardian_review {Auto review}
        implement_todo {TODO implementation}
        inline_edit {Inline edits}
        local_environment_configuration {Environment configuration}
        mcp_app_follow_up {App follow-ups}
        mcp_extension_host {App integrations}
        memory_consolidation {Memory updates}
        onboarding_checklist {Onboarding checklist}
        pull_request_fix_automation {Automated PR fixes}
        pull_request_message {PR descriptions}
        realtime_voice {Realtime voice}
        security_remediation {Security remediation}
        security_scan {Security scans}
        subagent {Subagents}
        system {System}
        thread_description {Task descriptions}
        thread_summary {Task summaries}
        thread_title {Task titles}
        thread_title_reconsideration {Task title updates}
        title {Titles}
        title_generation {Title generation}
        user {Tasks}
        voice_chat {Voice chats}
        worktree_setup_auto_fix {Worktree setup repairs}
        vscode {VS Code}
        web {Web}
        work_web {Web (Work)}
        work_mobile {Mobile (Work)}
        desktop_app {Desktop app}
        work_desktop {Desktop (Work)}
        agent_identity {Workspace agents}
        unknown {Unknown}
      other {{fallback}}
    }`,
          id: `consumerUsage.series.sourceLabel`,
        },
        {
          defaultMessage: `{trigger, select,
        user {User messages}
        composer {User messages}
        composer_queue {Queued messages}
        composer_queue_run_now {Manually started queued messages}
        automation_cron_scheduled {Scheduled automations}
        automation_cron_run_now {Manually started automations}
        automation_heartbeat_scheduled {Scheduled follow-ups}
        automation_heartbeat_run_now {Manually started follow-ups}
        ambient_suggestion_task {Suggested tasks}
        environment_onboarding {Environment setup}
        pull_request_review_chat {PR review conversations}
        app_tool_create_thread {Agent-created tasks}
        app_tool_send_message {Agent follow-ups}
        app_update_resume {App update resumes}
        artifact_comment {Artifact comments}
        avatar_quick_chat {Avatar chats}
        avatar_follow_up {Avatar follow-ups}
        avatar_implement_plan {Avatar plan execution}
        capacity_retry_automatic {Automatic retries after capacity limits}
        capacity_retry_manual {Manual retries after capacity limits}
        chatgpt_handoff {ChatGPT handoffs}
        code_review {Code review}
        codex_replay {Codex replay}
        conversational_onboarding {Onboarding}
        conversational_onboarding_revert {Onboarding resets}
        edit_user_message {Edited messages}
        image_edit {Image edits}
        implement_todo {TODO implementation}
        local_environment_configuration {Environment configuration}
        mcp_app_follow_up {App follow-ups}
        notification_reply {Notification replies}
        onboarding_checklist {Onboarding checklist}
        plan_feedback {Plan feedback}
        plan_implementation {Plan implementation}
        plugin_suggestion_connected {Connected plugin suggestions}
        pull_request_fix_setup {PR fix setup}
        queued_side_chat {Queued side chats}
        resume_interrupted_task {Resumed tasks}
        safety_buffer_retry {Safety retries}
        send_user_message_async_question {Replies to agent questions}
        security_remediation {Security remediation}
        security_scan {Security scans}
        side_chat {Side chats}
        slides_outline {Slide outlines}
        thread_handoff {Task handoffs}
        visualization_follow_up {Visualization follow-ups}
        visualization_repair {Visualization repairs}
        visualization_sites_handoff {Site creation from visualizations}
        guardian_classifier {Auto review checks}
        guardian_review {Auto review}
        goal {Goal continuations}
        queue {Queued turns}
        retry {Retries}
        realtime {Realtime}
        persistent_mode {Persistent continuations}
        unknown {Unknown}
        other {}
      }`,
          id: `consumerUsage.series.turnTriggerLabel`,
        },
        {
          defaultMessage: `Restricted view used solely for OpenAI internal testing. Shows your real usage in this workspace.`,
          id: `settings.usage.enterprise.consumerOverride.subtitle`,
        },
        {
          defaultMessage: `Chat`,
          id: `settings.usage.topConsumingChats.chatColumn`,
        },
        {
          defaultMessage: `Credits used`,
          id: `settings.usage.topConsumingChats.creditsColumn`,
        },
        {
          defaultMessage: `No thread activity during this period`,
          id: `settings.usage.topConsumingChats.empty`,
        },
        {
          defaultMessage: `Could not load task usage`,
          id: `settings.usage.topConsumingChats.error`,
        },
        {
          defaultMessage: `Est. $ spent`,
          id: `settings.usage.topConsumingChats.estimatedSpendColumn`,
        },
        {
          defaultMessage: `Loading task usage…`,
          id: `settings.usage.topConsumingChats.loading`,
        },
        {
          defaultMessage: `Spent`,
          id: `settings.usage.topConsumingChats.nativeSpendColumn`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.usage.topConsumingChats.retry`,
        },
        {
          defaultMessage: `See less`,
          id: `settings.usage.topConsumingChats.seeLess`,
        },
        {
          defaultMessage: `See more`,
          id: `settings.usage.topConsumingChats.seeMore`,
        },
        {
          defaultMessage: `Work and Codex chats active in the last 30 days ranked by lifetime credits`,
          id: `settings.usage.topConsumingChats.subtitle`,
        },
        {
          defaultMessage: `Top chats`,
          id: `settings.usage.topConsumingChats.title`,
        },
        {
          defaultMessage: `Untitled task`,
          id: `settings.usage.topConsumingChats.untitled`,
        },
        {
          defaultMessage: `Work and Codex chats active in the last 30 days ranked by lifetime spend`,
          id: `settings.usage.topConsumingChats.usdSubtitle`,
        },
      ],
      "data-controls": [
        {
          defaultMessage: `Turn on`,
          id: `chatgptConversations.preciseLocation.turnOn`,
        },
        { defaultMessage: `Cancel`, id: `common.cancel` },
        { defaultMessage: `Retry`, id: `common.retry` },
        { defaultMessage: `Ads controls`, id: `settings.ads.settings.title` },
        {
          defaultMessage: `Archive all`,
          id: `settings.chatGpt.dataControls.archive`,
        },
        {
          defaultMessage: `Archive all chats`,
          id: `settings.chatGpt.dataControls.archiveAll`,
        },
        {
          defaultMessage: `You can manage archived chats from Data controls.`,
          id: `settings.chatGpt.dataControls.archiveConfirmDescription`,
        },
        {
          defaultMessage: `Archive all chats?`,
          id: `settings.chatGpt.dataControls.archiveConfirmTitle`,
        },
        {
          defaultMessage: `Archived chats`,
          id: `settings.chatGpt.dataControls.archivedChats`,
        },
        { defaultMessage: `Back`, id: `settings.chatGpt.dataControls.back` },
        {
          defaultMessage: `Delete all`,
          id: `settings.chatGpt.dataControls.delete`,
        },
        {
          defaultMessage: `Delete all chats`,
          id: `settings.chatGpt.dataControls.deleteAll`,
        },
        {
          defaultMessage: `This action cannot be undone.`,
          id: `settings.chatGpt.dataControls.deleteConfirmDescription`,
        },
        {
          defaultMessage: `Delete all chats?`,
          id: `settings.chatGpt.dataControls.deleteConfirmTitle`,
        },
        {
          defaultMessage: `Export ChatGPT account data`,
          id: `settings.chatGpt.dataControls.export.ariaLabel`,
        },
        {
          defaultMessage: `Export`,
          id: `settings.chatGpt.dataControls.export.button`,
        },
        {
          defaultMessage: `Export data`,
          id: `settings.chatGpt.dataControls.export.label`,
        },
        {
          defaultMessage: `Location`,
          id: `settings.chatGpt.dataControls.location`,
        },
        {
          defaultMessage: `Allow ChatGPT to use your device's precise location when providing information. <link>Learn more</link>`,
          id: `settings.chatGpt.dataControls.location.granted`,
        },
        {
          defaultMessage: `Off`,
          id: `settings.chatGpt.dataControls.location.off`,
        },
        {
          defaultMessage: `On`,
          id: `settings.chatGpt.dataControls.location.on`,
        },
        {
          defaultMessage: `When enabled, your location helps ChatGPT provide more relevant information, like local recommendations, news, and weather. <link>Learn more</link>`,
          id: `settings.chatGpt.dataControls.location.promptOrDenied`,
        },
        {
          defaultMessage: `Restricted by parental controls. ChatGPT won't use your device's location. <link>Learn more</link>`,
          id: `settings.chatGpt.dataControls.location.restricted`,
        },
        {
          defaultMessage: `{reason} <link>Learn more</link>`,
          id: `settings.chatGpt.dataControls.location.restrictedReason`,
        },
        {
          defaultMessage: `Turn off`,
          id: `settings.chatGpt.dataControls.location.turnOff`,
        },
        {
          defaultMessage: `Manage`,
          id: `settings.chatGpt.dataControls.manage`,
        },
        {
          defaultMessage: `Manage shared links`,
          id: `settings.chatGpt.dataControls.manageSharedLinks`,
        },
        {
          defaultMessage: `Merge personal data`,
          id: `settings.chatGpt.dataControls.mergePersonalData`,
        },
        {
          defaultMessage: `Merge`,
          id: `settings.chatGpt.dataControls.mergePersonalData.button`,
        },
        {
          defaultMessage: `Work network access`,
          id: `settings.chatGpt.dataControls.networkAccess`,
        },
        {
          defaultMessage: `Allow Work network access`,
          id: `settings.chatGpt.dataControls.networkAccess.ariaLabel`,
        },
        {
          defaultMessage: `Shared links`,
          id: `settings.chatGpt.dataControls.sharedLinks`,
        },
        {
          defaultMessage: `Improve the model for everyone`,
          id: `settings.chatGpt.dataControls.training`,
        },
        {
          defaultMessage: `Allow chats to improve the model`,
          id: `settings.chatGpt.dataControls.training.ariaLabel`,
        },
        {
          defaultMessage: `Control whether your chats are used for model training`,
          id: `settings.chatGpt.dataControls.training.description`,
        },
        {
          defaultMessage: `Couldn’t load model improvement settings`,
          id: `settings.chatGpt.dataControls.training.loadError`,
        },
        {
          defaultMessage: `Could not update data controls`,
          id: `settings.chatGpt.dataControls.updateError`,
        },
        {
          defaultMessage: `Open marketing privacy settings`,
          id: `settings.chatGpt.marketingPrivacy.open.ariaLabel`,
        },
        {
          defaultMessage: `Marketing privacy`,
          id: `settings.chatGpt.marketingPrivacy.title`,
        },
        {
          defaultMessage: `Could not load or save Work network access. Reload and try again`,
          id: `settings.chatGpt.networkAccess.error`,
        },
        {
          defaultMessage: `Reload`,
          id: `settings.chatGpt.networkAccess.reload`,
        },
        {
          defaultMessage: `Actions`,
          id: `settings.chatGpt.sharedLinks.actions`,
        },
        {
          defaultMessage: `Date shared`,
          id: `settings.chatGpt.sharedLinks.dateShared`,
        },
        {
          defaultMessage: `Delete shared link`,
          id: `settings.chatGpt.sharedLinks.delete`,
        },
        {
          defaultMessage: `Delete all shared links`,
          id: `settings.chatGpt.sharedLinks.deleteAll`,
        },
        {
          defaultMessage: `Delete all`,
          id: `settings.chatGpt.sharedLinks.deleteAllConfirm`,
        },
        {
          defaultMessage: `People with these links will no longer be able to view the shared content. Your original content will not be deleted.`,
          id: `settings.chatGpt.sharedLinks.deleteAllConfirmDescription`,
        },
        {
          defaultMessage: `Delete all shared links?`,
          id: `settings.chatGpt.sharedLinks.deleteAllConfirmTitle`,
        },
        {
          defaultMessage: `Could not delete shared links`,
          id: `settings.chatGpt.sharedLinks.deleteAllError`,
        },
        {
          defaultMessage: `Could not delete shared link`,
          id: `settings.chatGpt.sharedLinks.deleteError`,
        },
        {
          defaultMessage: `Anyone with a shared link can view the shared image, message, chat, or scheduled task. Deleting a shared link stops others from viewing that shared content. It does not delete your original content. <link>Learn more</link>`,
          id: `settings.chatGpt.sharedLinks.description`,
        },
        {
          defaultMessage: `You have no shared links`,
          id: `settings.chatGpt.sharedLinks.empty`,
        },
        {
          defaultMessage: `Shared link`,
          id: `settings.chatGpt.sharedLinks.fallbackName`,
        },
        {
          defaultMessage: `Could not load shared links`,
          id: `settings.chatGpt.sharedLinks.loadError`,
        },
        {
          defaultMessage: `Loading shared links…`,
          id: `settings.chatGpt.sharedLinks.loading`,
        },
        { defaultMessage: `Name`, id: `settings.chatGpt.sharedLinks.name` },
        {
          defaultMessage: `Shared links`,
          id: `settings.chatGpt.sharedLinks.title`,
        },
        { defaultMessage: `Type`, id: `settings.chatGpt.sharedLinks.type` },
        {
          defaultMessage: `Canvas`,
          id: `settings.chatGpt.sharedLinks.type.canvas`,
        },
        {
          defaultMessage: `Chat`,
          id: `settings.chatGpt.sharedLinks.type.chat`,
        },
        {
          defaultMessage: `Image`,
          id: `settings.chatGpt.sharedLinks.type.image`,
        },
        {
          defaultMessage: `Post`,
          id: `settings.chatGpt.sharedLinks.type.post`,
        },
        {
          defaultMessage: `Scheduled task`,
          id: `settings.chatGpt.sharedLinks.type.task`,
        },
        {
          defaultMessage: `{date}, {time}`,
          id: `settings.dataControls.archivedChats.dateTime`,
        },
        {
          defaultMessage: `{date}, {time} • {environment}`,
          id: `settings.dataControls.archivedChats.dateTimeWithEnvironment`,
        },
        {
          defaultMessage: `{date}, {time} • {repo}`,
          id: `settings.dataControls.archivedChats.dateTimeWithRepo`,
        },
        {
          defaultMessage: `Delete`,
          id: `settings.dataControls.archivedChats.delete`,
        },
        {
          defaultMessage: `Delete all`,
          id: `settings.dataControls.archivedChats.deleteAll`,
        },
        {
          defaultMessage: `Failed to delete archived chats`,
          id: `settings.dataControls.archivedChats.deleteAllError`,
        },
        {
          defaultMessage: `Deleted {count, plural, one {# archived chat} other {# archived chats}}`,
          id: `settings.dataControls.archivedChats.deleteAllSuccess`,
        },
        {
          defaultMessage: `Delete archived chat`,
          id: `settings.dataControls.archivedChats.deleteAriaLabel`,
        },
        {
          defaultMessage: `Failed to delete archived chat`,
          id: `settings.dataControls.archivedChats.deleteError`,
        },
        {
          defaultMessage: `Delete all in project`,
          id: `settings.dataControls.archivedChats.deleteProjectChats`,
        },
        {
          defaultMessage: `Deleted archived chat`,
          id: `settings.dataControls.archivedChats.deleteSuccessPlain`,
        },
        {
          defaultMessage: `This host doesn’t support deleting chats. Update the Codex CLI on the host and try again.`,
          id: `settings.dataControls.archivedChats.deleteUnsupported`,
        },
        {
          defaultMessage: `Delete archived chat {title}`,
          id: `settings.dataControls.archivedChats.deleteWithTitle`,
        },
        {
          defaultMessage: `Deleting archived chat`,
          id: `settings.dataControls.archivedChats.deleting`,
        },
        {
          defaultMessage: `Deleting archived chats`,
          id: `settings.dataControls.archivedChats.deletingAll`,
        },
        {
          defaultMessage: `No archived chats`,
          id: `settings.dataControls.archivedChats.empty`,
        },
        {
          defaultMessage: `Could not load archived chats`,
          id: `settings.dataControls.archivedChats.error`,
        },
        {
          defaultMessage: `All chats`,
          id: `settings.dataControls.archivedChats.filter.all`,
        },
        {
          defaultMessage: `Filter archived chats`,
          id: `settings.dataControls.archivedChats.filter.ariaLabel`,
        },
        {
          defaultMessage: `Cloud`,
          id: `settings.dataControls.archivedChats.filter.cloud`,
        },
        {
          defaultMessage: `Local`,
          id: `settings.dataControls.archivedChats.filter.local`,
        },
        {
          defaultMessage: `Sort by`,
          id: `settings.dataControls.archivedChats.filter.section.sort`,
        },
        {
          defaultMessage: `Type`,
          id: `settings.dataControls.archivedChats.filter.section.type`,
        },
        {
          defaultMessage: `Group archived chats`,
          id: `settings.dataControls.archivedChats.group.ariaLabel`,
        },
        {
          defaultMessage: `None`,
          id: `settings.dataControls.archivedChats.group.none`,
        },
        {
          defaultMessage: `Project`,
          id: `settings.dataControls.archivedChats.group.project`,
        },
        {
          defaultMessage: `{count, plural, one {# chat} other {# chats}}`,
          id: `settings.dataControls.archivedChats.groupCount`,
        },
        {
          defaultMessage: `Loading archived chats…`,
          id: `settings.dataControls.archivedChats.loading`,
        },
        {
          defaultMessage: `No matching archived chats`,
          id: `settings.dataControls.archivedChats.noMatches`,
        },
        {
          defaultMessage: `No project`,
          id: `settings.dataControls.archivedChats.noProject`,
        },
        {
          defaultMessage: `Unarchived chat, but failed to open it`,
          id: `settings.dataControls.archivedChats.openError`,
        },
        {
          defaultMessage: `Project actions`,
          id: `settings.dataControls.archivedChats.projectActions`,
        },
        {
          defaultMessage: `All projects`,
          id: `settings.dataControls.archivedChats.projectFilter.allProjects`,
        },
        {
          defaultMessage: `Filter archived chats by project`,
          id: `settings.dataControls.archivedChats.projectFilter.ariaLabel`,
        },
        {
          defaultMessage: `Scheduled tasks`,
          id: `settings.dataControls.archivedChats.projectFilter.automations`,
        },
        {
          defaultMessage: `Chats`,
          id: `settings.dataControls.archivedChats.projectFilter.chats`,
        },
        {
          defaultMessage: `Search archived chats`,
          id: `settings.dataControls.archivedChats.search.placeholder`,
        },
        {
          defaultMessage: `Alphabetical`,
          id: `settings.dataControls.archivedChats.sort.alphabetical`,
        },
        {
          defaultMessage: `Created`,
          id: `settings.dataControls.archivedChats.sort.created`,
        },
        {
          defaultMessage: `Updated`,
          id: `settings.dataControls.archivedChats.sort.updated`,
        },
        {
          defaultMessage: `Unarchive`,
          id: `settings.dataControls.archivedChats.unarchive`,
        },
        {
          defaultMessage: `Failed to unarchive chat`,
          id: `settings.dataControls.archivedChats.unarchiveError`,
        },
        {
          defaultMessage: `Unarchived chat`,
          id: `settings.dataControls.archivedChats.unarchiveSuccessPlain`,
        },
        {
          defaultMessage: `Unarchiving chat`,
          id: `settings.dataControls.archivedChats.unarchiving`,
        },
        {
          defaultMessage: `Untitled chat`,
          id: `settings.dataControls.archivedChats.untitled`,
        },
        {
          defaultMessage: `View`,
          id: `settings.dataControls.archivedChats.viewNow`,
        },
        {
          defaultMessage: `Manage apps that can automatically fill your contact information`,
          id: `settings.informationSharing.apps.description.autofill`,
        },
        {
          defaultMessage: `Apps with access`,
          id: `settings.informationSharing.appsHeading`,
        },
        { defaultMessage: `Back`, id: `settings.informationSharing.back` },
        {
          defaultMessage: `Contact information`,
          id: `settings.informationSharing.grant.information.label`,
        },
        {
          defaultMessage: `We couldn't load your information sharing settings`,
          id: `settings.informationSharing.loadError`,
        },
        {
          defaultMessage: `Loading your information sharing settings…`,
          id: `settings.informationSharing.loading`,
        },
        {
          defaultMessage: `No apps are currently allowed to receive this information`,
          id: `settings.informationSharing.noApps`,
        },
        { defaultMessage: `Revoke`, id: `settings.informationSharing.revoke` },
        {
          defaultMessage: `We couldn't revoke access. Try again.`,
          id: `settings.informationSharing.revokeFailed`,
        },
        {
          defaultMessage: `Revoke contact information access for {providerName}`,
          id: `settings.informationSharing.revokeProviderAriaLabel`,
        },
        {
          defaultMessage: `Information shared with apps`,
          id: `settings.informationSharing.rowTitle`,
        },
        {
          defaultMessage: `Information shared with apps`,
          id: `settings.informationSharing.title`,
        },
      ],
      debug: [
        {
          defaultMessage: `Enable Chrome debug pages`,
          id: `settings.debug.chromePages.label`,
        },
        {
          defaultMessage: `Allow Browser Use to open trusted chrome:// diagnostics such as version and histograms. chrome-untrusted:// stays blocked.`,
          id: `settings.debug.chromePages.subtitle`,
        },
        {
          defaultMessage: `Chrome debug pages`,
          id: `settings.debug.chromePages.title`,
        },
        {
          defaultMessage: `Toggle Chrome debug pages`,
          id: `settings.debug.chromePages.toggle`,
        },
        {
          defaultMessage: `GPU Tearing Debug`,
          id: `settings.general.gpuTearingDebug`,
        },
        {
          defaultMessage: `Forces backdrop filters off across the web UI to reduce layered blur composition`,
          id: `settings.general.gpuTearingDebug.disableBackdropBlur.description`,
        },
        {
          defaultMessage: `Disable backdrop blur`,
          id: `settings.general.gpuTearingDebug.disableBackdropBlur.label`,
        },
        {
          defaultMessage: `Turns off CSS animations and transitions to isolate compositor animation work`,
          id: `settings.general.gpuTearingDebug.disableCssMotion.description`,
        },
        {
          defaultMessage: `Disable CSS motion`,
          id: `settings.general.gpuTearingDebug.disableCssMotion.label`,
        },
        {
          defaultMessage: `Removes scroll-edge fade masks entirely to isolate mask compositing as a tearing trigger`,
          id: `settings.general.gpuTearingDebug.disableScrollFadeMask.description`,
        },
        {
          defaultMessage: `Disable scroll fade mask`,
          id: `settings.general.gpuTearingDebug.disableScrollFadeMask.label`,
        },
        {
          defaultMessage: `Keeps static fade masks but removes the scroll-linked animation timeline`,
          id: `settings.general.gpuTearingDebug.disableScrollFadeMaskAnimation.description`,
        },
        {
          defaultMessage: `Disable scroll fade animation`,
          id: `settings.general.gpuTearingDebug.disableScrollFadeMaskAnimation.label`,
        },
        {
          defaultMessage: `Uses standard round corners instead of CSS superellipses to isolate squircle rendering cost`,
          id: `settings.general.gpuTearingDebug.disableSquircles.description`,
        },
        {
          defaultMessage: `Disable squircles`,
          id: `settings.general.gpuTearingDebug.disableSquircles.label`,
        },
        {
          defaultMessage: `Paints the renderer root and body with opaque backgrounds to isolate transparent-window composition`,
          id: `settings.general.gpuTearingDebug.forceOpaqueRendererBackground.description`,
        },
        {
          defaultMessage: `Force opaque web background`,
          id: `settings.general.gpuTearingDebug.forceOpaqueRendererBackground.label`,
        },
        {
          defaultMessage: `Temporary compositor isolation toggles. Changes apply immediately and are only active while the debug gate is enabled.`,
          id: `settings.general.gpuTearingDebug.subtitle`,
        },
        {
          defaultMessage: `Toggle {settingName}`,
          id: `settings.general.gpuTearingDebug.toggle`,
        },
      ],
      environments: [
        {
          defaultMessage: `Opens in your browser during Alpha`,
          id: `settings.section.external`,
        },
      ],
      extension: [
        {
          defaultMessage: `Unable to save approval setting`,
          id: `settings.browserUse.approval.saveError`,
        },
        { defaultMessage: `Add`, id: `settings.browserUse.domains.add` },
        {
          defaultMessage: `Cancel`,
          id: `settings.browserUse.domains.addDialogCancel`,
        },
        {
          defaultMessage: `Add`,
          id: `settings.browserUse.domains.addDialogConfirm`,
        },
        {
          defaultMessage: `Agent permissions`,
          id: `settings.browserUse.policy.agentPermissions.title`,
        },
        {
          defaultMessage: `https://example.com`,
          id: `settings.browserUse.policyDomains.addDialogPlaceholder`,
        },
        {
          defaultMessage: `Browse`,
          id: `settings.browserUse.sitePermissions.addDialog.behaviorLabel`,
        },
        {
          defaultMessage: `Enter a valid origin, such as https://example.com or https://*.example.com`,
          id: `settings.browserUse.sitePermissions.addDialog.invalidOrigin`,
        },
        {
          defaultMessage: `These permissions match the defaults, so adding this site would not change anything`,
          id: `settings.browserUse.sitePermissions.addDialog.matchesDefaults`,
        },
        {
          defaultMessage: `More options`,
          id: `settings.browserUse.sitePermissions.addDialog.moreOptions`,
        },
        {
          defaultMessage: `Site`,
          id: `settings.browserUse.sitePermissions.addDialog.siteAriaLabel`,
        },
        {
          defaultMessage: `Site`,
          id: `settings.browserUse.sitePermissions.addDialog.siteLabel`,
        },
        {
          defaultMessage: `Choose what access ChatGPT has on a site`,
          id: `settings.browserUse.sitePermissions.addDialog.subtitle`,
        },
        {
          defaultMessage: `Add site permission`,
          id: `settings.browserUse.sitePermissions.addDialog.title`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.browserUse.sitePermissions.approvalValue.alwaysAllow`,
        },
        {
          defaultMessage: `Requires approval`,
          id: `settings.browserUse.sitePermissions.approvalValue.requiresApproval`,
        },
        {
          defaultMessage: `Debug / CDP`,
          id: `settings.browserUse.sitePermissions.cdpAccess`,
        },
        {
          defaultMessage: `Remove custom permissions for {origin}`,
          id: `settings.browserUse.sitePermissions.clearAriaLabel`,
        },
        {
          defaultMessage: `Only sites with custom permissions appear here`,
          id: `settings.browserUse.sitePermissions.customPermissionsFooter`,
        },
        {
          defaultMessage: `Allow`,
          id: `settings.browserUse.sitePermissions.defaultValue.allowed`,
        },
        {
          defaultMessage: `Always allow`,
          id: `settings.browserUse.sitePermissions.defaultValue.alwaysAllowed`,
        },
        {
          defaultMessage: `Requires approval`,
          id: `settings.browserUse.sitePermissions.defaultValue.approvalRequired`,
        },
        {
          defaultMessage: `Block`,
          id: `settings.browserUse.sitePermissions.defaultValue.denied`,
        },
        {
          defaultMessage: `Download`,
          id: `settings.browserUse.sitePermissions.downloads`,
        },
        {
          defaultMessage: `Uses the default permission`,
          id: `settings.browserUse.sitePermissions.inheritedDescription`,
        },
        {
          defaultMessage: `Unable to load site permissions`,
          id: `settings.browserUse.sitePermissions.loadError`,
        },
        {
          defaultMessage: `Loading websites…`,
          id: `settings.browserUse.sitePermissions.loading`,
        },
        {
          defaultMessage: `Managed by your organization`,
          id: `settings.browserUse.sitePermissions.managedLegend`,
        },
        {
          defaultMessage: `Browsing`,
          id: `settings.browserUse.sitePermissions.matrix.browsingColumn`,
        },
        {
          defaultMessage: `Default`,
          id: `settings.browserUse.sitePermissions.matrix.defaultRow`,
        },
        {
          defaultMessage: `Downloads`,
          id: `settings.browserUse.sitePermissions.matrix.downloadsColumn`,
        },
        {
          defaultMessage: `—`,
          id: `settings.browserUse.sitePermissions.matrix.unavailableValue`,
        },
        {
          defaultMessage: `Uploads`,
          id: `settings.browserUse.sitePermissions.matrix.uploadsColumn`,
        },
        {
          defaultMessage: `Choose default permissions and add exceptions for specific sites`,
          id: `settings.browserUse.sitePermissions.matrixSubtitle`,
        },
        {
          defaultMessage: `Blocked by your network configuration`,
          id: `settings.browserUse.sitePermissions.networkBlocked`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.browserUse.sitePermissions.removeDialog.cancel`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.browserUse.sitePermissions.removeDialog.confirm`,
        },
        {
          defaultMessage: `This resets this site's custom permissions to their defaults`,
          id: `settings.browserUse.sitePermissions.removeDialog.subtitle`,
        },
        {
          defaultMessage: `Remove custom permissions for {origin}?`,
          id: `settings.browserUse.sitePermissions.removeDialog.title`,
        },
        {
          defaultMessage: `Change the default from Always allow before requiring approval for individual sites`,
          id: `settings.browserUse.sitePermissions.requiresApprovalUnavailable`,
        },
        {
          defaultMessage: `Unable to save site permissions`,
          id: `settings.browserUse.sitePermissions.saveError`,
        },
        {
          defaultMessage: `Upload`,
          id: `settings.browserUse.sitePermissions.uploads`,
        },
        {
          defaultMessage: `Allow`,
          id: `settings.browserUse.sitePermissions.value.allowed`,
        },
        {
          defaultMessage: `Block`,
          id: `settings.browserUse.sitePermissions.value.denied`,
        },
        {
          defaultMessage: `Use default`,
          id: `settings.browserUse.sitePermissions.value.useDefault`,
        },
        {
          defaultMessage: `Browse`,
          id: `settings.browserUse.sitePermissions.websiteAccess`,
        },
        {
          defaultMessage: `Always ask`,
          id: `settings.chromeExtension.alwaysAsk`,
        },
        {
          defaultMessage: `Auto-approve`,
          id: `settings.chromeExtension.autoApprove`,
        },
        {
          defaultMessage: `Your browser settings changed elsewhere. Review the latest settings and try your change again.`,
          id: `settings.chromeExtension.conflict`,
        },
        {
          defaultMessage: `Manage per-site permissions, site tools, history, and CDP access for your browser`,
          id: `settings.chromeExtension.description`,
        },
        {
          defaultMessage: `Elevated risk`,
          id: `settings.chromeExtension.elevatedRisk`,
        },
        {
          defaultMessage: `Enable full CDP access`,
          id: `settings.chromeExtension.fullCdp`,
        },
        {
          defaultMessage: `Allow ChatGPT to use full Chrome DevTools Protocol (CDP) access in browser extension sessions. Full CDP access lets ChatGPT inspect and control sensitive browser internals that may put your data at risk.`,
          id: `settings.chromeExtension.fullCdp.description`,
        },
        { defaultMessage: `History`, id: `settings.chromeExtension.history` },
        {
          defaultMessage: `Allow ChatGPT to access your browsing history to answer questions or complete tasks`,
          id: `settings.chromeExtension.history.description`,
        },
        {
          defaultMessage: `Could not load browser extension settings`,
          id: `settings.chromeExtension.loadError`,
        },
        {
          defaultMessage: `Never allow`,
          id: `settings.chromeExtension.neverAllow`,
        },
        { defaultMessage: `Retry`, id: `settings.chromeExtension.retry` },
        {
          defaultMessage: `Could not save your change. Check your settings and try again.`,
          id: `settings.chromeExtension.saveError`,
        },
        {
          defaultMessage: `Enable site tools`,
          id: `settings.chromeExtension.siteTools`,
        },
        {
          defaultMessage: `Allow ChatGPT to use tools provided by websites, including WebMCP. <learnMore>Learn more</learnMore>`,
          id: `settings.chromeExtension.siteTools.description`,
        },
      ],
      "file-type-handlers": [
        { defaultMessage: `Built-in`, id: `settings.fileTypeHandlers.default` },
        {
          defaultMessage: `No installed plugins support file types`,
          id: `settings.fileTypeHandlers.empty`,
        },
        {
          defaultMessage: `Select which plugins should open specific types of files`,
          id: `settings.fileTypeHandlers.subtitle`,
        },
      ],
      "general-settings": [
        {
          defaultMessage: `Open config.toml`,
          id: `codex.profileDropdown.openConfigToml`,
        },
        {
          defaultMessage: `Open config.toml in WSL environment`,
          id: `codex.profileDropdown.openConfigToml.wsl`,
        },
        {
          defaultMessage: `Couldn’t update model settings. Check your config.toml.{br}{br}{message}`,
          id: `composer.modelSettings.errorConfigValidation`,
        },
        {
          defaultMessage: `Couldn’t update model settings`,
          id: `composer.modelSettings.errorGeneric`,
        },
        {
          defaultMessage: `Show alerts when your dot sends you a message`,
          id: `notifications.dot.description`,
        },
        {
          defaultMessage: `Enable dot notifications`,
          id: `notifications.dot.label`,
        },
        {
          defaultMessage: `Show alerts when notification permissions are required`,
          id: `notifications.permissions.description`,
        },
        {
          defaultMessage: `Enable permission notifications`,
          id: `notifications.permissions.label`,
        },
        {
          defaultMessage: `Show alerts when input is needed to continue`,
          id: `notifications.questions.description`,
        },
        {
          defaultMessage: `Enable question notifications`,
          id: `notifications.questions.label`,
        },
        { defaultMessage: `Basso`, id: `notifications.sound.basso` },
        {
          defaultMessage: `Choose custom sound…`,
          id: `notifications.sound.choose`,
        },
        {
          defaultMessage: `Choose notification sound`,
          id: `notifications.sound.chooseTitle`,
        },
        { defaultMessage: `Classic`, id: `notifications.sound.classic` },
        { defaultMessage: `Default`, id: `notifications.sound.default` },
        {
          defaultMessage: `Sound for task completion, permission requests, and questions`,
          id: `notifications.sound.description`,
        },
        { defaultMessage: `Glass`, id: `notifications.sound.glass` },
        {
          defaultMessage: `Notification sound`,
          id: `notifications.sound.label`,
        },
        { defaultMessage: `None`, id: `notifications.sound.none` },
        { defaultMessage: `Ping`, id: `notifications.sound.ping` },
        { defaultMessage: `Pop`, id: `notifications.sound.pop` },
        { defaultMessage: `Purr`, id: `notifications.sound.purr` },
        { defaultMessage: `Tink`, id: `notifications.sound.tink` },
        {
          defaultMessage: `Notifications are off`,
          id: `notifications.systemSettings.disabled`,
        },
        {
          defaultMessage: `Turn on notifications in System Settings to use the options below`,
          id: `notifications.systemSettings.enableDescription`,
        },
        {
          defaultMessage: `Open System Settings`,
          id: `notifications.systemSettings.open`,
        },
        {
          defaultMessage: `Couldn't open System Settings`,
          id: `notifications.systemSettings.openError`,
        },
        { defaultMessage: `Always`, id: `notifications.turnMode.always` },
        {
          defaultMessage: `Set when ChatGPT alerts you that it's finished`,
          id: `notifications.turnMode.description`,
        },
        {
          defaultMessage: `Turn completion notifications`,
          id: `notifications.turnMode.label`,
        },
        { defaultMessage: `Never`, id: `notifications.turnMode.off` },
        {
          defaultMessage: `Only when unfocused`,
          id: `notifications.turnMode.unfocused`,
        },
        {
          defaultMessage: `1.5x speed, increased usage`,
          id: `serviceTier.fast.description`,
        },
        {
          defaultMessage: `2x speed, increased usage`,
          id: `serviceTier.fast.description.2x`,
        },
        { defaultMessage: `Fast`, id: `serviceTier.fast.label` },
        {
          defaultMessage: `Default speed`,
          id: `serviceTier.standard.description`,
        },
        { defaultMessage: `Standard`, id: `serviceTier.standard.label` },
        {
          defaultMessage: `The fastest available responses for latency-sensitive work`,
          id: `serviceTier.ultrafast.description`,
        },
        { defaultMessage: `Ultrafast`, id: `serviceTier.ultrafast.label` },
        {
          defaultMessage: `Suggested prompts`,
          id: `settings.agent.ambientSuggestions.groupTitle`,
        },
        {
          defaultMessage: `Suggest what to do next by searching project files and connected apps`,
          id: `settings.agent.ambientSuggestions.rowLabel`,
        },
        {
          defaultMessage: `Enable ambient suggestions`,
          id: `settings.agent.ambientSuggestions.toggleLabel`,
        },
        {
          defaultMessage: `By default, ChatGPT can read and edit files in its workspace. It can ask for additional access when needed`,
          id: `settings.agent.permissionsMode.default.description`,
        },
        {
          defaultMessage: `Default permissions`,
          id: `settings.agent.permissionsMode.default.title`,
        },
        {
          defaultMessage: `Default permissions are always shown`,
          id: `settings.agent.permissionsMode.default.toggle`,
        },
        {
          defaultMessage: `Turning this on adds Full Access to the permissions menu. It does not turn Full Access on. <a>Learn more</a>`,
          id: `settings.agent.permissionsMode.fullAccess.confirm.availabilityDescription`,
        },
        {
          defaultMessage: `When selected, ChatGPT can access the internet and read and edit files without asking for approval — including potentially destructive commands`,
          id: `settings.agent.permissionsMode.fullAccess.confirm.body`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.agent.permissionsMode.fullAccess.confirm.cancel`,
        },
        {
          defaultMessage: `Confirm`,
          id: `settings.agent.permissionsMode.fullAccess.confirm.confirm`,
        },
        {
          defaultMessage: `Make Full Access available?`,
          id: `settings.agent.permissionsMode.fullAccess.confirm.title`,
        },
        {
          defaultMessage: `When ChatGPT runs with full access, it can edit any file on your computer and run commands with network, without your approval. This significantly increases the risk of data loss, leaks, or unexpected behavior. <a>Learn more</a> about elevated risks.`,
          id: `settings.agent.permissionsMode.fullAccess.description`,
        },
        {
          defaultMessage: `Full access`,
          id: `settings.agent.permissionsMode.fullAccess.title`,
        },
        {
          defaultMessage: `Show Full access in the composer`,
          id: `settings.agent.permissionsMode.fullAccess.toggle`,
        },
        {
          defaultMessage: `Permissions`,
          id: `settings.agent.permissionsMode.groupTitle`,
        },
        {
          defaultMessage: `Choose how quickly ChatGPT runs across chats, subagents, and compaction`,
          id: `settings.agent.speed.description`,
        },
        {
          defaultMessage: `faster speed, increased usage`,
          id: `settings.agent.speed.fast.description`,
        },
        { defaultMessage: `Speed`, id: `settings.agent.speed.label` },
        {
          defaultMessage: `Choose where the agent runs on Windows`,
          id: `settings.agentEnvironment.description`,
        },
        {
          defaultMessage: `Agent environment`,
          id: `settings.agentEnvironment.label`,
        },
        {
          defaultMessage: `The legacy WSL agent environment is deprecated. <connectionsLink>Open WSL connections</connectionsLink> to continue`,
          id: `settings.agentEnvironment.legacyWsl.deprecation.connectionNotReady`,
        },
        {
          defaultMessage: `The legacy WSL agent environment is deprecated. Use a project from your WSL connection instead, or <addProject>add a new one</addProject>`,
          id: `settings.agentEnvironment.legacyWsl.deprecation.withConnection`,
        },
        {
          defaultMessage: `The legacy WSL agent environment is deprecated. Install WSL and the Codex CLI inside your WSL distribution, then restart ChatGPT to use remote WSL connections`,
          id: `settings.agentEnvironment.legacyWsl.deprecation.withoutConnection`,
        },
        {
          defaultMessage: `Restart {appName} to apply this change. The agent is still running in {currentEnvironment}.`,
          id: `settings.agentEnvironment.restartNotice`,
        },
        {
          defaultMessage: `Windows native`,
          id: `settings.agentEnvironment.windowsNative`,
        },
        {
          defaultMessage: `Run the agent directly in Windows`,
          id: `settings.agentEnvironment.windowsNative.description`,
        },
        {
          defaultMessage: `Windows Subsystem for Linux`,
          id: `settings.agentEnvironment.wsl`,
        },
        {
          defaultMessage: `Run the agent inside WSL`,
          id: `settings.agentEnvironment.wsl.description`,
        },
        {
          defaultMessage: `Codex CLI can't run in {distributionName} because /usr/bin/bash is missing`,
          id: `settings.agentEnvironment.wslBashError`,
        },
        {
          defaultMessage: `this WSL distribution`,
          id: `settings.agentEnvironment.wslBashError.unknownDistribution`,
        },
        {
          defaultMessage: `Enable Dictation`,
          id: `settings.chatGpt.dictation`,
        },
        {
          defaultMessage: `Enable Dictation`,
          id: `settings.chatGpt.dictation.ariaLabel`,
        },
        {
          defaultMessage: `Use dictation in the chat composer.`,
          id: `settings.chatGpt.dictation.description`,
        },
        {
          defaultMessage: `Higher intelligence`,
          id: `settings.chatGpt.higherIntelligence`,
        },
        {
          defaultMessage: `Enable higher intelligence`,
          id: `settings.chatGpt.higherIntelligence.ariaLabel`,
        },
        {
          defaultMessage: `ChatGPT can automatically use a higher intelligence setting when you ask a complex question.`,
          id: `settings.chatGpt.higherIntelligence.description`,
        },
        {
          defaultMessage: `Could not update this setting`,
          id: `settings.chatGpt.updateError`,
        },
        {
          defaultMessage: `Show the bottom panel control in the app header`,
          id: `settings.general.bottomPanel.description`,
        },
        {
          defaultMessage: `Bottom panel`,
          id: `settings.general.bottomPanel.label`,
        },
        {
          defaultMessage: `Composer`,
          id: `settings.general.composer.groupTitle`,
        },
        {
          defaultMessage: `Keep code, Markdown, and links as literal text while writing messages`,
          id: `settings.general.composer.plainTextMode.description`,
        },
        {
          defaultMessage: `Plain text composer`,
          id: `settings.general.composer.plainTextMode.label`,
        },
        {
          defaultMessage: `Always`,
          id: `settings.general.confirmBeforeClose.always`,
        },
        {
          defaultMessage: `Choose when to warn before closing a window. Alt+F4 and the close button warn only with Always`,
          id: `settings.general.confirmBeforeClose.description`,
        },
        {
          defaultMessage: `Could not save window close preference`,
          id: `settings.general.confirmBeforeClose.error`,
        },
        {
          defaultMessage: `Close shortcut only`,
          id: `settings.general.confirmBeforeClose.keyboardOnly`,
        },
        {
          defaultMessage: `Confirm before closing a window`,
          id: `settings.general.confirmBeforeClose.label`,
        },
        {
          defaultMessage: `Never`,
          id: `settings.general.confirmBeforeClose.never`,
        },
        {
          defaultMessage: `Warn when a tab-close shortcut would close the window`,
          id: `settings.general.confirmBeforeClose.shortcutDescription`,
        },
        {
          defaultMessage: `Show context window usage in the composer`,
          id: `settings.general.contextUsageIndicator.ariaLabel`,
        },
        {
          defaultMessage: `Show context window usage`,
          id: `settings.general.contextUsageIndicator.label`,
        },
        {
          defaultMessage: `For approved security work, enable Daybreak in the model menu for more permissive cyber capabilities`,
          id: `settings.general.daybreakAccess.blue.howToUse`,
        },
        {
          defaultMessage: `Daybreak Blue`,
          id: `settings.general.daybreakAccess.blue.label`,
        },
        {
          defaultMessage: `Expanded cyber capabilities for approved security work`,
          id: `settings.general.daybreakAccess.blue.summary`,
        },
        {
          defaultMessage: `Daybreak Access`,
          id: `settings.general.daybreakAccess.groupTitle`,
        },
        {
          defaultMessage: `How to use Daybreak`,
          id: `settings.general.daybreakAccess.howToUse.label`,
        },
        {
          defaultMessage: `For approved security work, enable Daybreak in the model menu for more permissive cyber capabilities on general-purpose models, as well as access to specialized cyber models`,
          id: `settings.general.daybreakAccess.red.howToUse`,
        },
        {
          defaultMessage: `Daybreak Red`,
          id: `settings.general.daybreakAccess.red.label`,
        },
        {
          defaultMessage: `Expanded cyber capabilities and specialized models for approved security work`,
          id: `settings.general.daybreakAccess.red.summary`,
        },
        {
          defaultMessage: `Bottom`,
          id: `settings.general.defaultTerminalLocation.bottom`,
        },
        {
          defaultMessage: `Choose where the terminal shortcut and environment actions open terminal tabs`,
          id: `settings.general.defaultTerminalLocation.description`,
        },
        {
          defaultMessage: `Default terminal location`,
          id: `settings.general.defaultTerminalLocation.label`,
        },
        {
          defaultMessage: `Right`,
          id: `settings.general.defaultTerminalLocation.right`,
        },
        {
          defaultMessage: `Start new tasks with Chat and content in a single tab strip`,
          id: `settings.general.defaultWorkspaceFullView.description`,
        },
        {
          defaultMessage: `Full view by default`,
          id: `settings.general.defaultWorkspaceFullView.label`,
        },
        {
          defaultMessage: `Enable desktop app beta features`,
          id: `settings.general.desktopAppBeta.ariaLabel`,
        },
        {
          defaultMessage: `Try new desktop features and receive early app updates`,
          id: `settings.general.desktopAppBeta.description`,
        },
        {
          defaultMessage: `Desktop app beta features`,
          id: `settings.general.desktopAppBeta.label`,
        },
        {
          defaultMessage: `Controlled by your administrator`,
          id: `settings.general.desktopAppBeta.managedTooltip`,
        },
        {
          defaultMessage: `Show educational tips`,
          id: `settings.general.educationalTips.label`,
        },
        {
          defaultMessage: `{modifierSymbol} + Enter always`,
          id: `settings.general.enterBehavior.cmdAlways`,
        },
        {
          defaultMessage: `{modifierSymbol} + Enter for multiline prompts`,
          id: `settings.general.enterBehavior.cmdIfMultiline`,
        },
        {
          defaultMessage: `Choose when Enter sends a prompt or inserts a new line`,
          id: `settings.general.enterBehavior.description.v2`,
        },
        { defaultMessage: `Enter`, id: `settings.general.enterBehavior.enter` },
        {
          defaultMessage: `Send shortcut`,
          id: `settings.general.enterBehavior.rowLabel`,
        },
        {
          defaultMessage: `Popout Window hotkey capture`,
          id: `settings.general.experimentalFeatures.hotkeyWindowHotkey.captureAriaLabel`,
        },
        {
          defaultMessage: `Set a global shortcut for Popout Window. Leave unset to keep it off.`,
          id: `settings.general.experimentalFeatures.hotkeyWindowHotkey.description`,
        },
        {
          defaultMessage: `Failed to update Popout Window hotkey.`,
          id: `settings.general.experimentalFeatures.hotkeyWindowHotkey.errorGeneric`,
        },
        {
          defaultMessage: `Popout Window hotkey`,
          id: `settings.general.experimentalFeatures.hotkeyWindowHotkey.label`,
        },
        {
          defaultMessage: `Off`,
          id: `settings.general.experimentalFeatures.hotkeyWindowHotkey.off`,
        },
        {
          defaultMessage: `Queue follow-ups while {appName} runs or steer the current run. Press {invertFollowUpShortcutLabel} to do the opposite for one message`,
          id: `settings.general.followUpQueueMode.description`,
        },
        {
          defaultMessage: `Steer`,
          id: `settings.general.followUpQueueMode.interrupt`,
        },
        {
          defaultMessage: `Follow-up behavior`,
          id: `settings.general.followUpQueueMode.label`,
        },
        {
          defaultMessage: `Queue`,
          id: `settings.general.followUpQueueMode.queue`,
        },
        { defaultMessage: `General`, id: `settings.general.groupTitle` },
        {
          defaultMessage: `Your organization has turned off in-app updates`,
          id: `settings.general.inAppUpdates.description.managed`,
        },
        {
          defaultMessage: `In-app updates`,
          id: `settings.general.inAppUpdates.label`,
        },
        {
          defaultMessage: `Managed`,
          id: `settings.general.inAppUpdates.status.managed`,
        },
        {
          defaultMessage: `Show {appName} in the menu bar`,
          id: `settings.general.macMenuBar.ariaLabel`,
        },
        {
          defaultMessage: `Keep {appName} in the macOS menu bar when the main window is closed`,
          id: `settings.general.macMenuBar.description`,
        },
        {
          defaultMessage: `Show in menu bar`,
          id: `settings.general.macMenuBar.label`,
        },
        {
          defaultMessage: `Notifications`,
          id: `settings.general.notifications`,
        },
        {
          defaultMessage: `Allow ChatGPT to use installed plugins`,
          id: `settings.general.plugins.description`,
        },
        { defaultMessage: `Plugins`, id: `settings.general.plugins.label` },
        {
          defaultMessage: `Restart {appName} to apply this change`,
          id: `settings.general.plugins.restartNotice`,
        },
        {
          defaultMessage: `Toggle plugins`,
          id: `settings.general.plugins.toggle`,
        },
        {
          defaultMessage: `Popout Window`,
          id: `settings.general.popoutWindow`,
        },
        {
          defaultMessage: `Default Popout Window to standalone chat`,
          id: `settings.general.popoutWindow.projectlessDefault.ariaLabel`,
        },
        {
          defaultMessage: `Start new chats outside of any project`,
          id: `settings.general.popoutWindow.projectlessDefault.description`,
        },
        {
          defaultMessage: `Default to standalone chat`,
          id: `settings.general.popoutWindow.projectlessDefault.label`,
        },
        {
          defaultMessage: `Keep your computer awake while {appName} is running a task`,
          id: `settings.general.power.preventSleepWhileRunning.description`,
        },
        {
          defaultMessage: `Prevent sleep while running`,
          id: `settings.general.power.preventSleepWhileRunning.label`,
        },
        {
          defaultMessage: `Change`,
          id: `settings.general.projectlessChatFolder.change`,
        },
        {
          defaultMessage: `Unable to change the projectless task folder`,
          id: `settings.general.projectlessChatFolder.changeError`,
        },
        {
          defaultMessage: `The location where tasks started outside of projects store their data by default.`,
          id: `settings.general.projectlessChatFolder.description`,
        },
        {
          defaultMessage: `Projectless task folder`,
          id: `settings.general.projectlessChatFolder.label`,
        },
        {
          defaultMessage: `Loading folder…`,
          id: `settings.general.projectlessChatFolder.loading`,
        },
        {
          defaultMessage: `Reset`,
          id: `settings.general.projectlessChatFolder.reset`,
        },
        {
          defaultMessage: `Unable to reset the projectless task folder`,
          id: `settings.general.projectlessChatFolder.resetError`,
        },
        {
          defaultMessage: `Save disk space by compressing older local chat history. Restart {appName} to apply changes.`,
          id: `settings.general.rolloutCompression.description`,
        },
        {
          defaultMessage: `Compress local chat history`,
          id: `settings.general.rolloutCompression.label`,
        },
        {
          defaultMessage: `Couldn’t save the compression setting. Try again.`,
          id: `settings.general.rolloutCompression.saveError`,
        },
        {
          defaultMessage: `Where files and folders open by default`,
          id: `settings.ide.defaultOpenTarget.description`,
        },
        {
          defaultMessage: `Default file open destination`,
          id: `settings.ide.defaultOpenTarget.label`,
        },
        {
          defaultMessage: `No targets found`,
          id: `settings.ide.defaultOpenTarget.placeholder`,
        },
        { defaultMessage: `Auto detect`, id: `settings.ide.language.auto` },
        {
          defaultMessage: `Auto detect`,
          id: `settings.ide.language.autoOption`,
        },
        {
          defaultMessage: `Language for the app UI`,
          id: `settings.ide.language.description`,
        },
        { defaultMessage: `Language`, id: `settings.ide.language.label` },
        {
          defaultMessage: `Search languages`,
          id: `settings.ide.language.search`,
        },
        {
          defaultMessage: `Choose which shell opens in the integrated terminal.`,
          id: `settings.openIn.integratedTerminalShell.description`,
        },
        {
          defaultMessage: `Integrated terminal shell`,
          id: `settings.openIn.integratedTerminalShell.label`,
        },
        {
          defaultMessage: `No shells available`,
          id: `settings.openIn.integratedTerminalShell.unavailable`,
        },
        {
          defaultMessage: `Third-party notices for bundled dependencies`,
          id: `settings.openSourceLicenses.rowDescription`,
        },
        {
          defaultMessage: `Open source licenses`,
          id: `settings.openSourceLicenses.rowLabel`,
        },
        { defaultMessage: `View`, id: `settings.openSourceLicenses.view` },
        {
          defaultMessage: `Animate conversation rails with system audio. Audio is processed on your device, never saved or uploaded.`,
          id: `settings.toys.audioVisualizer.description`,
        },
        {
          defaultMessage: `Audio visualizer`,
          id: `settings.toys.audioVisualizer.label`,
        },
        {
          defaultMessage: `Open Settings`,
          id: `settings.toys.audioVisualizer.openPermissions`,
        },
        {
          defaultMessage: `Allow system audio recording in System Settings to use the visualizer`,
          id: `settings.toys.audioVisualizer.permissionDenied`,
        },
        {
          defaultMessage: `Unable to save audio visualizer setting`,
          id: `settings.toys.audioVisualizer.saveError`,
        },
        {
          defaultMessage: `Couldn’t start the visualizer`,
          id: `settings.toys.audioVisualizer.startError`,
        },
        {
          defaultMessage: `Let Codex fire confetti in the app when you ask!`,
          id: `settings.toys.confetti.description`,
        },
        {
          defaultMessage: `Confetti cannon`,
          id: `settings.toys.confetti.label`,
        },
        {
          defaultMessage: `Unable to save confetti setting`,
          id: `settings.toys.confetti.saveError`,
        },
        { defaultMessage: `Toys`, id: `settings.toys.groupTitle` },
      ],
      "git-settings": [
        {
          defaultMessage: `Start /review in the current chat when possible or launch a separate review chat`,
          id: `settings.general.reviewDelivery.description`,
        },
        {
          defaultMessage: `Detached`,
          id: `settings.general.reviewDelivery.detached`,
        },
        {
          defaultMessage: `Inline`,
          id: `settings.general.reviewDelivery.inline`,
        },
        {
          defaultMessage: `Review delivery`,
          id: `settings.general.reviewDelivery.label`,
        },
        {
          defaultMessage: `Branch prefix`,
          id: `settings.git.branchPrefix.ariaLabel`,
        },
        {
          defaultMessage: `Prefix used when ChatGPT creates new branches`,
          id: `settings.git.branchPrefix.description`,
        },
        {
          defaultMessage: `Branch prefix`,
          id: `settings.git.branchPrefix.label`,
        },
        {
          defaultMessage: `codex/`,
          id: `settings.git.branchPrefix.placeholder`,
        },
        {
          defaultMessage: `Failed to save branch prefix`,
          id: `settings.git.branchPrefix.save.error`,
        },
        {
          defaultMessage: `Saved branch prefix`,
          id: `settings.git.branchPrefix.save.success`,
        },
        {
          defaultMessage: `Commit instructions`,
          id: `settings.git.commitInstructions.ariaLabel`,
        },
        {
          defaultMessage: `Added to commit message generation prompts`,
          id: `settings.git.commitInstructions.description`,
        },
        {
          defaultMessage: `Commit instructions`,
          id: `settings.git.commitInstructions.label`,
        },
        {
          defaultMessage: `Add commit message guidance…`,
          id: `settings.git.commitInstructions.placeholder`,
        },
        {
          defaultMessage: `Create draft pull requests`,
          id: `settings.git.createDraftPullRequest.ariaLabel`,
        },
        {
          defaultMessage: `Use draft pull requests by default when creating PRs from ChatGPT`,
          id: `settings.git.createDraftPullRequest.description`,
        },
        {
          defaultMessage: `Create draft pull requests`,
          id: `settings.git.createDraftPullRequest.label`,
        },
        {
          defaultMessage: `Create draft pull requests disabled`,
          id: `settings.git.createDraftPullRequest.save.disabled`,
        },
        {
          defaultMessage: `Create draft pull requests enabled`,
          id: `settings.git.createDraftPullRequest.save.enabled`,
        },
        {
          defaultMessage: `Failed to save draft pull request setting`,
          id: `settings.git.createDraftPullRequest.save.error`,
        },
        {
          defaultMessage: `Always force push`,
          id: `settings.git.forcePush.ariaLabel`,
        },
        {
          defaultMessage: `Use --force-with-lease when pushing from ChatGPT`,
          id: `settings.git.forcePush.description`,
        },
        {
          defaultMessage: `Always force push`,
          id: `settings.git.forcePush.label`,
        },
        {
          defaultMessage: `Always force push disabled`,
          id: `settings.git.forcePush.save.disabled`,
        },
        {
          defaultMessage: `Always force push enabled`,
          id: `settings.git.forcePush.save.enabled`,
        },
        {
          defaultMessage: `Failed to save force push setting`,
          id: `settings.git.forcePush.save.error`,
        },
        {
          defaultMessage: `Pull request instructions`,
          id: `settings.git.prInstructions.ariaLabel`,
        },
        {
          defaultMessage: `Added to PR title/description generation prompts`,
          id: `settings.git.prInstructions.description`,
        },
        {
          defaultMessage: `Pull request instructions`,
          id: `settings.git.prInstructions.label`,
        },
        {
          defaultMessage: `Add pull request guidance…`,
          id: `settings.git.prInstructions.placeholder`,
        },
        {
          defaultMessage: `Pull request merge method`,
          id: `settings.git.pullRequestMergeMethod.ariaLabel`,
        },
        {
          defaultMessage: `Choose how ChatGPT merges pull requests`,
          id: `settings.git.pullRequestMergeMethod.description`,
        },
        {
          defaultMessage: `Pull request merge method`,
          id: `settings.git.pullRequestMergeMethod.label`,
        },
        {
          defaultMessage: `Merge`,
          id: `settings.git.pullRequestMergeMethod.merge`,
        },
        {
          defaultMessage: `Failed to save pull request merge method`,
          id: `settings.git.pullRequestMergeMethod.save.error`,
        },
        {
          defaultMessage: `Saved pull request merge method`,
          id: `settings.git.pullRequestMergeMethod.save.success`,
        },
        {
          defaultMessage: `Squash`,
          id: `settings.git.pullRequestMergeMethod.squash`,
        },
        {
          defaultMessage: `Auto-merge when ready`,
          id: `settings.git.pullRequestWatch.autoMerge.ariaLabel`,
        },
        {
          defaultMessage: `Continue watching until the pull request is merged`,
          id: `settings.git.pullRequestWatch.autoMerge.description`,
        },
        {
          defaultMessage: `Automatic PR merging disabled`,
          id: `settings.git.pullRequestWatch.autoMerge.disabled`,
        },
        {
          defaultMessage: `Automatic PR merging enabled`,
          id: `settings.git.pullRequestWatch.autoMerge.enabled`,
        },
        {
          defaultMessage: `Failed to save automatic PR merging`,
          id: `settings.git.pullRequestWatch.autoMerge.error`,
        },
        {
          defaultMessage: `Auto-merge when ready`,
          id: `settings.git.pullRequestWatch.autoMerge.label`,
        },
        {
          defaultMessage: `Pull request watch instructions`,
          id: `settings.git.pullRequestWatch.instructions.ariaLabel`,
        },
        {
          defaultMessage: `For example: Comment /merge after checks pass and approve unrelated Chromatic changes…`,
          id: `settings.git.pullRequestWatch.instructions.placeholder`,
        },
        {
          defaultMessage: `Watch and fix pull requests`,
          id: `settings.git.pullRequestWatch.title`,
        },
        {
          defaultMessage: `Failed to update active pull request watchers`,
          id: `settings.git.pullRequestWatch.updateActive.error`,
        },
        {
          defaultMessage: `Disable Git-based diffs`,
          id: `settings.git.reviewMode.ariaLabel`,
        },
        {
          defaultMessage: `Only show "Last Turn" in the Changes panel and disable Unstaged/Staged/Branch to avoid git operations`,
          id: `settings.git.reviewMode.description`,
        },
        {
          defaultMessage: `Disable Git-based diffs`,
          id: `settings.git.reviewMode.label`,
        },
      ],
      "hooks-settings": [
        {
          defaultMessage: `Configured hooks will appear here`,
          id: `settings.hooks.emptyHooks.description`,
        },
        {
          defaultMessage: `No hooks found`,
          id: `settings.hooks.emptyHooks.label`,
        },
        { defaultMessage: `Agent`, id: `settings.hooks.event.agentHandler` },
        {
          defaultMessage: `Hook changed since last trusted`,
          id: `settings.hooks.event.changedReviewReason`,
        },
        { defaultMessage: `Command`, id: `settings.hooks.event.command` },
        {
          defaultMessage: `Disabled until hook is trusted`,
          id: `settings.hooks.event.disabledUntilTrustedTooltip`,
        },
        {
          defaultMessage: `Hook {index}`,
          id: `settings.hooks.event.fallbackHookTitle`,
        },
        { defaultMessage: `Handler`, id: `settings.hooks.event.handler` },
        { defaultMessage: `Hook type`, id: `settings.hooks.event.hookType` },
        { defaultMessage: `Interrupt`, id: `settings.hooks.event.interrupt` },
        {
          defaultMessage: `When a turn is interrupted`,
          id: `settings.hooks.event.interrupt.description`,
        },
        {
          defaultMessage: `Managed hooks are always on`,
          id: `settings.hooks.event.managedTooltip`,
        },
        { defaultMessage: `Matcher`, id: `settings.hooks.event.matcher` },
        {
          defaultMessage: `{index} - {statusMessage}`,
          id: `settings.hooks.event.numberedHookTitle`,
        },
        {
          defaultMessage: `Open config file`,
          id: `settings.hooks.event.openConfigFile`,
        },
        {
          defaultMessage: `PermissionRequest`,
          id: `settings.hooks.event.permissionRequest`,
        },
        {
          defaultMessage: `When permission is requested`,
          id: `settings.hooks.event.permissionRequest.description`,
        },
        {
          defaultMessage: `PostCompact`,
          id: `settings.hooks.event.postCompact`,
        },
        {
          defaultMessage: `After ChatGPT compacts the conversation`,
          id: `settings.hooks.event.postCompact.description`,
        },
        {
          defaultMessage: `PostToolUse`,
          id: `settings.hooks.event.postToolUse`,
        },
        {
          defaultMessage: `After a tool executes`,
          id: `settings.hooks.event.postToolUse.description`,
        },
        { defaultMessage: `PreCompact`, id: `settings.hooks.event.preCompact` },
        {
          defaultMessage: `Before ChatGPT compacts the conversation`,
          id: `settings.hooks.event.preCompact.description`,
        },
        { defaultMessage: `PreToolUse`, id: `settings.hooks.event.preToolUse` },
        {
          defaultMessage: `Before a tool executes`,
          id: `settings.hooks.event.preToolUse.description`,
        },
        { defaultMessage: `Prompt`, id: `settings.hooks.event.promptHandler` },
        { defaultMessage: `MCP server`, id: `settings.hooks.event.server` },
        { defaultMessage: `SessionEnd`, id: `settings.hooks.event.sessionEnd` },
        {
          defaultMessage: `When a session ends`,
          id: `settings.hooks.event.sessionEnd.description`,
        },
        {
          defaultMessage: `SessionStart`,
          id: `settings.hooks.event.sessionStart`,
        },
        {
          defaultMessage: `When a new session starts`,
          id: `settings.hooks.event.sessionStart.description`,
        },
        { defaultMessage: `Source`, id: `settings.hooks.event.source` },
        { defaultMessage: `Stop`, id: `settings.hooks.event.stop` },
        {
          defaultMessage: `Right before ChatGPT ends its turn`,
          id: `settings.hooks.event.stop.description`,
        },
        {
          defaultMessage: `SubagentStart`,
          id: `settings.hooks.event.subagentStart`,
        },
        {
          defaultMessage: `When a subagent starts`,
          id: `settings.hooks.event.subagentStart.description`,
        },
        {
          defaultMessage: `SubagentStop`,
          id: `settings.hooks.event.subagentStop`,
        },
        {
          defaultMessage: `When a subagent stops`,
          id: `settings.hooks.event.subagentStop.description`,
        },
        { defaultMessage: `Timeout`, id: `settings.hooks.event.timeout` },
        { defaultMessage: `Tool`, id: `settings.hooks.event.tool` },
        { defaultMessage: `Trust`, id: `settings.hooks.event.trust` },
        {
          defaultMessage: `New hook`,
          id: `settings.hooks.event.untrustedReviewReason`,
        },
        {
          defaultMessage: `UserPromptSubmit`,
          id: `settings.hooks.event.userPromptSubmit`,
        },
        {
          defaultMessage: `When the user submits a prompt`,
          id: `settings.hooks.event.userPromptSubmit.description`,
        },
        {
          defaultMessage: `{path}: {message}`,
          id: `settings.hooks.issues.error`,
        },
        {
          defaultMessage: `{count, plural, one {# issue loading hooks for this source} other {# issues loading hooks for this source}}`,
          id: `settings.hooks.issues.summary`,
        },
        {
          defaultMessage: `Could not load hooks`,
          id: `settings.hooks.loadError.label`,
        },
        {
          defaultMessage: `Loading hooks…`,
          id: `settings.hooks.loading.label`,
        },
        { defaultMessage: `Reload hooks`, id: `settings.hooks.refresh` },
        {
          defaultMessage: `Refreshed hooks`,
          id: `settings.hooks.refresh.success`,
        },
        {
          defaultMessage: `Hooks run outside of the sandbox and may be unsafe`,
          id: `settings.hooks.review.summary`,
        },
        {
          defaultMessage: `Admin config`,
          id: `settings.hooks.source.adminConfig`,
        },
        {
          defaultMessage: `From Config`,
          id: `settings.hooks.source.globalConfig`,
        },
        {
          defaultMessage: `{count, plural, one {# hook} other {# hooks}}`,
          id: `settings.hooks.source.hookCount`,
        },
        {
          defaultMessage: `Other sources`,
          id: `settings.hooks.source.otherSources`,
        },
        { defaultMessage: `Plugin`, id: `settings.hooks.source.plugin` },
        { defaultMessage: `From Plugins`, id: `settings.hooks.source.plugins` },
        {
          defaultMessage: `Project config`,
          id: `settings.hooks.source.projectConfig`,
        },
        {
          defaultMessage: `From Projects`,
          id: `settings.hooks.source.projects`,
        },
        {
          defaultMessage: `Session flags`,
          id: `settings.hooks.source.sessionFlags`,
        },
        {
          defaultMessage: `All projects`,
          id: `settings.hooks.source.sharedProjects`,
        },
        {
          defaultMessage: `Unknown source`,
          id: `settings.hooks.source.unknown`,
        },
        {
          defaultMessage: `Unknown plugin`,
          id: `settings.hooks.source.unknownPlugin`,
        },
        {
          defaultMessage: `User config`,
          id: `settings.hooks.source.userConfig`,
        },
        {
          defaultMessage: `Manage lifecycle hooks from config and enabled plugins. <a>Learn more</a>`,
          id: `settings.hooks.subtitle`,
        },
        {
          defaultMessage: `{issueCount}{separator}{needsReview}`,
          id: `settings.hooks.summary.attentionCounts`,
        },
        {
          defaultMessage: `{issueCount, plural, one {# issue} other {# issues}}`,
          id: `settings.hooks.summary.issueCounts`,
        },
        {
          defaultMessage: `{needsReview, plural, one {# needs review} other {# need review}}`,
          id: `settings.hooks.summary.reviewCounts`,
        },
        {
          defaultMessage: `Could not trust hooks`,
          id: `settings.hooks.trust.error`,
        },
        {
          defaultMessage: `Another config layer overrides these hook settings and must be changed before approval can take effect`,
          id: `settings.hooks.trust.overridden`,
        },
        { defaultMessage: `Trust all`, id: `settings.hooks.trustAll` },
      ],
      import: [
        {
          defaultMessage: `Import from other AI apps`,
          id: `codex.command.importExternalAgent`,
        },
        {
          defaultMessage: `Import from other AI apps`,
          id: `codex.commandDescription.importExternalAgent`,
        },
      ],
      "keyboard-shortcuts": [
        {
          defaultMessage: `Approve request`,
          id: `codex.command.approval.approve`,
        },
        {
          defaultMessage: `Decline request`,
          id: `codex.command.approval.decline`,
        },
        { defaultMessage: `Archive chat`, id: `codex.command.archiveThread` },
        {
          defaultMessage: `Send annotations`,
          id: `codex.command.artifact.sendAnnotations`,
        },
        {
          defaultMessage: `Artifacts: Arrow`,
          id: `codex.command.artifacts.arrowTool`,
        },
        {
          defaultMessage: `Artifacts: Circle`,
          id: `codex.command.artifacts.circleTool`,
        },
        {
          defaultMessage: `Artifacts: Pan`,
          id: `codex.command.artifacts.handTool`,
        },
        {
          defaultMessage: `Artifacts: Line`,
          id: `codex.command.artifacts.lineTool`,
        },
        {
          defaultMessage: `Artifacts: Note`,
          id: `codex.command.artifacts.noteTool`,
        },
        {
          defaultMessage: `Artifacts: Rectangle`,
          id: `codex.command.artifacts.rectangleTool`,
        },
        {
          defaultMessage: `Artifacts: Select`,
          id: `codex.command.artifacts.selectTool`,
        },
        {
          defaultMessage: `Artifacts: Text`,
          id: `codex.command.artifacts.textTool`,
        },
        {
          defaultMessage: `Canvas: Ask ChatGPT`,
          id: `codex.command.canvas.prompt`,
        },
        {
          defaultMessage: `Clear all unreads`,
          id: `codex.command.clearAllUnreads`,
        },
        {
          defaultMessage: `Close other tabs`,
          id: `codex.command.closeOtherTabs`,
        },
        {
          defaultMessage: `Codex Micro setup`,
          id: `codex.command.codexMicroSettings`,
        },
        {
          defaultMessage: `Attach files and folders`,
          id: `codex.command.composer.addFiles`,
        },
        {
          defaultMessage: `Add photos`,
          id: `codex.command.composer.addPhotos`,
        },
        { defaultMessage: `Clear prompt`, id: `codex.command.composer.clear` },
        {
          defaultMessage: `Cycle host`,
          id: `codex.command.composer.cycleHost`,
        },
        {
          defaultMessage: `Cycle reasoning effort`,
          id: `codex.command.composer.cycleReasoningEffort`,
        },
        {
          defaultMessage: `Decrease reasoning effort`,
          id: `codex.command.composer.decreaseReasoningEffort`,
        },
        {
          defaultMessage: `Increase reasoning effort`,
          id: `codex.command.composer.increaseReasoningEffort`,
        },
        {
          defaultMessage: `Select effort`,
          id: `codex.command.composer.openModelPicker`,
        },
        {
          defaultMessage: `Open project picker`,
          id: `codex.command.composer.openProjectPicker`,
        },
        {
          defaultMessage: `Open recent models`,
          id: `codex.command.composer.openRecentModels`,
        },
        { defaultMessage: `Queue prompt`, id: `codex.command.composer.queue` },
        {
          defaultMessage: `Toggle voice chat`,
          id: `codex.command.composer.startVoiceMode`,
        },
        { defaultMessage: `Steer prompt`, id: `codex.command.composer.steer` },
        { defaultMessage: `Send message`, id: `codex.command.composer.submit` },
        {
          defaultMessage: `Send message in background`,
          id: `codex.command.composer.submitInBackground`,
        },
        {
          defaultMessage: `Cycle speed`,
          id: `codex.command.composer.toggleFastMode`,
        },
        {
          defaultMessage: `Toggle plan mode`,
          id: `codex.command.composer.togglePlanMode`,
        },
        {
          defaultMessage: `Toggle Cloud/Local`,
          id: `codex.command.composer.toggleWorkRunLocation`,
        },
        {
          defaultMessage: `Toggle Local/Worktree`,
          id: `codex.command.composer.toggleWorktreeMode`,
        },
        {
          defaultMessage: `Copy as Markdown`,
          id: `codex.command.copyConversationMarkdown`,
        },
        {
          defaultMessage: `Copy last code block`,
          id: `codex.command.copyLastCodeBlock`,
        },
        { defaultMessage: `Copy Page link`, id: `codex.command.copyPageLink` },
        { defaultMessage: `Delete chat`, id: `codex.command.deleteChat` },
        {
          defaultMessage: `Environment action 1`,
          id: `codex.command.environmentAction1`,
        },
        {
          defaultMessage: `Environment action 2`,
          id: `codex.command.environmentAction2`,
        },
        {
          defaultMessage: `Environment action 3`,
          id: `codex.command.environmentAction3`,
        },
        {
          defaultMessage: `Environment action 4`,
          id: `codex.command.environmentAction4`,
        },
        {
          defaultMessage: `Environment action 5`,
          id: `codex.command.environmentAction5`,
        },
        {
          defaultMessage: `Environment action 6`,
          id: `codex.command.environmentAction6`,
        },
        {
          defaultMessage: `Environment action 7`,
          id: `codex.command.environmentAction7`,
        },
        {
          defaultMessage: `Environment action 8`,
          id: `codex.command.environmentAction8`,
        },
        {
          defaultMessage: `Environment action 9`,
          id: `codex.command.environmentAction9`,
        },
        { defaultMessage: `Feedback`, id: `codex.command.feedback` },
        {
          defaultMessage: `Go to definition`,
          id: `codex.command.file.goToDefinition`,
        },
        {
          defaultMessage: `Go back in file navigation`,
          id: `codex.command.file.navigateBack`,
        },
        {
          defaultMessage: `Go forward in file navigation`,
          id: `codex.command.file.navigateForward`,
        },
        { defaultMessage: `Find`, id: `codex.command.findInThread` },
        {
          defaultMessage: `Focus browser address bar`,
          id: `codex.command.focusBrowserAddressBar`,
        },
        {
          defaultMessage: `Focus main chat`,
          id: `codex.command.focusMainChat`,
        },
        {
          defaultMessage: `Focus content controls`,
          id: `codex.command.focusPageBlockControls`,
        },
        {
          defaultMessage: `Focus side chat`,
          id: `codex.command.focusSideChat`,
        },
        { defaultMessage: `Focus tab 1`, id: `codex.command.focusTab1` },
        { defaultMessage: `Focus tab 2`, id: `codex.command.focusTab2` },
        { defaultMessage: `Focus tab 3`, id: `codex.command.focusTab3` },
        { defaultMessage: `Focus tab 4`, id: `codex.command.focusTab4` },
        { defaultMessage: `Focus tab 5`, id: `codex.command.focusTab5` },
        { defaultMessage: `Focus tab 6`, id: `codex.command.focusTab6` },
        { defaultMessage: `Focus tab 7`, id: `codex.command.focusTab7` },
        { defaultMessage: `Focus tab 8`, id: `codex.command.focusTab8` },
        { defaultMessage: `Focus tab 9`, id: `codex.command.focusTab9` },
        {
          defaultMessage: `Force reload skills`,
          id: `codex.command.forceReloadSkills`,
        },
        { defaultMessage: `Fork chat`, id: `codex.command.forkThread` },
        { defaultMessage: `Commit or push`, id: `codex.command.git.commit` },
        {
          defaultMessage: `Create branch`,
          id: `codex.command.git.createBranch`,
        },
        {
          defaultMessage: `Create draft PR`,
          id: `codex.command.git.createDraftPullRequest`,
        },
        {
          defaultMessage: `Create PR`,
          id: `codex.command.git.createPullRequest`,
        },
        {
          defaultMessage: `Merge PR`,
          id: `codex.command.git.mergePullRequest`,
        },
        {
          defaultMessage: `Open PR on GitHub`,
          id: `codex.command.git.openPullRequest`,
        },
        {
          defaultMessage: `Toggle Git blame`,
          id: `codex.command.git.toggleBlame`,
        },
        {
          defaultMessage: `Dictation shortcut`,
          id: `codex.command.globalDictationHold`,
        },
        {
          defaultMessage: `Single-tap dictation`,
          id: `codex.command.globalDictationSingleTap`,
        },
        { defaultMessage: `Go to line`, id: `codex.command.goToLine` },
        {
          defaultMessage: `Popout Window hotkey`,
          id: `codex.command.hotkeyWindow`,
        },
        {
          defaultMessage: `Keyboard shortcuts`,
          id: `codex.command.keyboardShortcuts`,
        },
        { defaultMessage: `Log out`, id: `codex.command.logOut` },
        {
          defaultMessage: `Manage scheduled tasks`,
          id: `codex.command.manageTasks`,
        },
        {
          defaultMessage: `Mark as unread`,
          id: `codex.command.markThreadUnread`,
        },
        { defaultMessage: `MCP`, id: `codex.command.mcpSettings` },
        {
          defaultMessage: `Meetings: Take notes`,
          id: `codex.command.meetings.takeNotes`,
        },
        { defaultMessage: `Back`, id: `codex.command.navigateBack` },
        {
          defaultMessage: `Browser back`,
          id: `codex.command.navigateBrowserBack`,
        },
        {
          defaultMessage: `Browser forward`,
          id: `codex.command.navigateBrowserForward`,
        },
        { defaultMessage: `Forward`, id: `codex.command.navigateForward` },
        {
          defaultMessage: `New standalone chat`,
          id: `codex.command.newProjectlessTask`,
        },
        { defaultMessage: `New chat`, id: `codex.command.newThread` },
        {
          defaultMessage: `Next recently viewed chat`,
          id: `codex.command.nextRecentThread`,
        },
        { defaultMessage: `Next tab`, id: `codex.command.nextTab` },
        { defaultMessage: `Next chat`, id: `codex.command.nextThread` },
        {
          defaultMessage: `Next chat needing attention`,
          id: `codex.command.nextThreadNeedingAttention`,
        },
        {
          defaultMessage: `Open browser tab`,
          id: `codex.command.openBrowserTab`,
        },
        {
          defaultMessage: `Open control window`,
          id: `codex.command.openControlWindow`,
        },
        { defaultMessage: `Open folder`, id: `codex.command.openFolder` },
        {
          defaultMessage: `Open Changes tab`,
          id: `codex.command.openReviewTab`,
        },
        { defaultMessage: `Open side chat`, id: `codex.command.openSideChat` },
        { defaultMessage: `Go to skills`, id: `codex.command.openSkills` },
        {
          defaultMessage: `Open in new window`,
          id: `codex.command.openThreadInNewWindow`,
        },
        {
          defaultMessage: `Bulleted list`,
          id: `codex.command.page.formatBulletedList`,
        },
        {
          defaultMessage: `Checklist`,
          id: `codex.command.page.formatChecklist`,
        },
        {
          defaultMessage: `Numbered list`,
          id: `codex.command.page.formatNumberedList`,
        },
        {
          defaultMessage: `Previous recently viewed chat`,
          id: `codex.command.previousRecentThread`,
        },
        { defaultMessage: `Previous tab`, id: `codex.command.previousTab` },
        { defaultMessage: `Previous chat`, id: `codex.command.previousThread` },
        { defaultMessage: `Quick chat`, id: `codex.command.quickChat` },
        {
          defaultMessage: `Voice Chat hotkey`,
          id: `codex.command.realtimeVoice`,
        },
        {
          defaultMessage: `End Voice Chat`,
          id: `codex.command.realtimeVoice.endCall`,
        },
        {
          defaultMessage: `Toggle Voice Chat microphone`,
          id: `codex.command.realtimeVoice.toggleMicrophoneMute`,
        },
        {
          defaultMessage: `Toggle Voice Chat audio`,
          id: `codex.command.realtimeVoice.toggleOutputMute`,
        },
        {
          defaultMessage: `Go to recent chat 1`,
          id: `codex.command.recentThread1`,
        },
        {
          defaultMessage: `Go to recent chat 2`,
          id: `codex.command.recentThread2`,
        },
        {
          defaultMessage: `Go to recent chat 3`,
          id: `codex.command.recentThread3`,
        },
        {
          defaultMessage: `Go to recent chat 4`,
          id: `codex.command.recentThread4`,
        },
        {
          defaultMessage: `Go to recent chat 5`,
          id: `codex.command.recentThread5`,
        },
        {
          defaultMessage: `Go to recent chat 6`,
          id: `codex.command.recentThread6`,
        },
        {
          defaultMessage: `Redo last action`,
          id: `codex.command.redoAppAction`,
        },
        {
          defaultMessage: `Reopen closed tab`,
          id: `codex.command.reopenClosedTab`,
        },
        { defaultMessage: `Switch chat…`, id: `codex.command.searchChats` },
        { defaultMessage: `Settings`, id: `codex.command.settings` },
        {
          defaultMessage: `Show keyboard shortcuts`,
          id: `codex.command.showKeyboardShortcuts`,
        },
        { defaultMessage: `Show Mini`, id: `codex.command.showMiniOverlay` },
        {
          defaultMessage: `Full view`,
          id: `codex.command.showWorkspaceTabView`,
        },
        {
          defaultMessage: `Cycle workspace layout`,
          id: `codex.command.stepWorkspaceLayout`,
        },
        { defaultMessage: `Switch to Chat`, id: `codex.command.switchToChat` },
        {
          defaultMessage: `Switch to Codex`,
          id: `codex.command.switchToCodex`,
        },
        { defaultMessage: `Switch to Work`, id: `codex.command.switchToWork` },
        {
          defaultMessage: `New Temporary Chat`,
          id: `codex.command.temporaryChat`,
        },
        { defaultMessage: `Go to chat 1`, id: `codex.command.thread1` },
        { defaultMessage: `Go to chat 2`, id: `codex.command.thread2` },
        { defaultMessage: `Go to chat 3`, id: `codex.command.thread3` },
        { defaultMessage: `Go to chat 4`, id: `codex.command.thread4` },
        { defaultMessage: `Go to chat 5`, id: `codex.command.thread5` },
        { defaultMessage: `Go to chat 6`, id: `codex.command.thread6` },
        { defaultMessage: `Go to chat 7`, id: `codex.command.thread7` },
        { defaultMessage: `Go to chat 8`, id: `codex.command.thread8` },
        { defaultMessage: `Go to chat 9`, id: `codex.command.thread9` },
        {
          defaultMessage: `Toggle bottom panel`,
          id: `codex.command.toggleBottomPanel`,
        },
        {
          defaultMessage: `Toggle debug panel`,
          id: `codex.command.toggleDebugModal`,
        },
        {
          defaultMessage: `Toggle maximize side panel`,
          id: `codex.command.toggleMaximizeSidePanel`,
        },
        {
          defaultMessage: `Toggle pinned summary`,
          id: `codex.command.togglePinnedSummary`,
        },
        {
          defaultMessage: `Toggle activity view`,
          id: `codex.command.togglePriorityFilter`,
        },
        {
          defaultMessage: `Toggle Changes panel`,
          id: `codex.command.toggleReviewPanel`,
        },
        {
          defaultMessage: `Toggle Changes`,
          id: `codex.command.toggleReviewTab`,
        },
        { defaultMessage: `Toggle sidebar`, id: `codex.command.toggleSidebar` },
        { defaultMessage: `Open terminal`, id: `codex.command.toggleTerminal` },
        { defaultMessage: `Toggle pin`, id: `codex.command.toggleThreadPin` },
        {
          defaultMessage: `Switch between Chat and tabs`,
          id: `codex.command.toggleWorkspaceTabs`,
        },
        {
          defaultMessage: `Undo last action`,
          id: `codex.command.undoAppAction`,
        },
        {
          defaultMessage: `Approve the active request`,
          id: `codex.commandDescription.approval.approve`,
        },
        {
          defaultMessage: `Decline the active request`,
          id: `codex.commandDescription.approval.decline`,
        },
        {
          defaultMessage: `Archive the current chat`,
          id: `codex.commandDescription.archiveThread`,
        },
        {
          defaultMessage: `Send pending annotations in the focused artifact`,
          id: `codex.commandDescription.artifact.sendAnnotations`,
        },
        {
          defaultMessage: `Add arrows to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.arrowTool`,
        },
        {
          defaultMessage: `Add circles and ovals to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.circleTool`,
        },
        {
          defaultMessage: `Pan the artifact viewport`,
          id: `codex.commandDescription.artifacts.handTool`,
        },
        {
          defaultMessage: `Add lines to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.lineTool`,
        },
        {
          defaultMessage: `Place sticky notes on the Canvas`,
          id: `codex.commandDescription.artifacts.noteTool`,
        },
        {
          defaultMessage: `Add rectangles to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.rectangleTool`,
        },
        {
          defaultMessage: `Select and move artifact elements`,
          id: `codex.commandDescription.artifacts.selectTool`,
        },
        {
          defaultMessage: `Add text to Canvas, Slides, or Sheets`,
          id: `codex.commandDescription.artifacts.textTool`,
        },
        {
          defaultMessage: `Open a Canvas prompt at the pointer`,
          id: `codex.commandDescription.canvas.prompt`,
        },
        {
          defaultMessage: `Mark all chats and scheduled task updates as read`,
          id: `codex.commandDescription.clearAllUnreads`,
        },
        {
          defaultMessage: `Close all tabs except the active tab`,
          id: `codex.commandDescription.closeOtherTabs`,
        },
        {
          defaultMessage: `Close the active tab`,
          id: `codex.commandDescription.closeTab`,
        },
        {
          defaultMessage: `Close the active window`,
          id: `codex.commandDescription.closeWindow`,
        },
        {
          defaultMessage: `Open Codex Micro setup`,
          id: `codex.commandDescription.codexMicroSettings`,
        },
        {
          defaultMessage: `Attach files and folders to the active composer`,
          id: `codex.commandDescription.composer.addFiles`,
        },
        {
          defaultMessage: `Add photos to the active composer`,
          id: `codex.commandDescription.composer.addPhotos`,
        },
        {
          defaultMessage: `Clear the current composer prompt`,
          id: `codex.commandDescription.composer.clear`,
        },
        {
          defaultMessage: `Cycle the new task between this computer and available remote machines`,
          id: `codex.commandDescription.composer.cycleHost`,
        },
        {
          defaultMessage: `Cycle through composer reasoning effort options`,
          id: `codex.commandDescription.composer.cycleReasoningEffort`,
        },
        {
          defaultMessage: `Decrease the current composer reasoning effort`,
          id: `codex.commandDescription.composer.decreaseReasoningEffort`,
        },
        {
          defaultMessage: `Increase the current composer reasoning effort`,
          id: `codex.commandDescription.composer.increaseReasoningEffort`,
        },
        {
          defaultMessage: `Open the composer controls for model effort`,
          id: `codex.commandDescription.composer.openModelPicker`,
        },
        {
          defaultMessage: `Open the composer project picker`,
          id: `codex.commandDescription.composer.openProjectPicker`,
        },
        {
          defaultMessage: `Open recently used model, effort, and speed combinations`,
          id: `codex.commandDescription.composer.openRecentModels`,
        },
        {
          defaultMessage: `Submit the current composer prompt as a queued message`,
          id: `codex.commandDescription.composer.queue`,
        },
        {
          defaultMessage: `Start or stop voice chat`,
          id: `codex.commandDescription.composer.startVoiceMode`,
        },
        {
          defaultMessage: `Submit the current composer prompt as a steering message`,
          id: `codex.commandDescription.composer.steer`,
        },
        {
          defaultMessage: `Send the current composer message`,
          id: `codex.commandDescription.composer.submit`,
        },
        {
          defaultMessage: `Send the current composer message without opening its chat`,
          id: `codex.commandDescription.composer.submitInBackground`,
        },
        {
          defaultMessage: `Cycle through available speeds: Standard, Fast, and Ultrafast`,
          id: `codex.commandDescription.composer.toggleFastMode`,
        },
        {
          defaultMessage: `Turn plan mode on or off in the current composer`,
          id: `codex.commandDescription.composer.togglePlanMode`,
        },
        {
          defaultMessage: `Switch ChatGPT Work between cloud and local execution`,
          id: `codex.commandDescription.composer.toggleWorkRunLocation`,
        },
        {
          defaultMessage: `Switch the current composer between local and a new worktree`,
          id: `codex.commandDescription.composer.toggleWorktreeMode`,
        },
        {
          defaultMessage: `Copy the current chat as Markdown`,
          id: `codex.commandDescription.copyConversationMarkdown`,
        },
        {
          defaultMessage: `Copy the current chat path`,
          id: `codex.commandDescription.copyConversationPath`,
        },
        {
          defaultMessage: `Copy a deeplink to the current chat`,
          id: `codex.commandDescription.copyDeeplink`,
        },
        {
          defaultMessage: `Copy the last assistant code block in the current chat`,
          id: `codex.commandDescription.copyLastCodeBlock`,
        },
        {
          defaultMessage: `Copy the current Page's link to the clipboard`,
          id: `codex.commandDescription.copyPageLink`,
        },
        {
          defaultMessage: `Copy the current chat working directory`,
          id: `codex.commandDescription.copyWorkingDirectory`,
        },
        {
          defaultMessage: `Confirm deletion of the current chat`,
          id: `codex.commandDescription.deleteChat`,
        },
        {
          defaultMessage: `Run the environment action in this shortcut slot`,
          id: `codex.commandDescription.environmentActionSlot`,
        },
        {
          defaultMessage: `Send product feedback to the ChatGPT team`,
          id: `codex.commandDescription.feedback`,
        },
        {
          defaultMessage: `Open the definition of the selected file symbol`,
          id: `codex.commandDescription.file.goToDefinition`,
        },
        {
          defaultMessage: `Return to the previous file location`,
          id: `codex.commandDescription.file.navigateBack`,
        },
        {
          defaultMessage: `Return to the next file location`,
          id: `codex.commandDescription.file.navigateForward`,
        },
        {
          defaultMessage: `Search the current chat`,
          id: `codex.commandDescription.findInThread`,
        },
        {
          defaultMessage: `Focus the in-app browser address bar`,
          id: `codex.commandDescription.focusBrowserAddressBar`,
        },
        {
          defaultMessage: `Move keyboard focus to the main chat composer`,
          id: `codex.commandDescription.focusMainChat`,
        },
        {
          defaultMessage: `Move keyboard focus from the Page editor to the current content's controls`,
          id: `codex.commandDescription.focusPageBlockControls`,
        },
        {
          defaultMessage: `Move keyboard focus to an open side chat composer`,
          id: `codex.commandDescription.focusSideChat`,
        },
        {
          defaultMessage: `Focus the tab at this position in the task tab strip`,
          id: `codex.commandDescription.focusTab`,
        },
        {
          defaultMessage: `Refresh the skill catalog for the current context`,
          id: `codex.commandDescription.forceReloadSkills`,
        },
        {
          defaultMessage: `Fork the current chat`,
          id: `codex.commandDescription.forkThread`,
        },
        {
          defaultMessage: `Open commit or push options`,
          id: `codex.commandDescription.git.commit`,
        },
        {
          defaultMessage: `Open branch creation options`,
          id: `codex.commandDescription.git.createBranch`,
        },
        {
          defaultMessage: `Open draft pull request creation options`,
          id: `codex.commandDescription.git.createDraftPullRequest`,
        },
        {
          defaultMessage: `Open pull request creation options`,
          id: `codex.commandDescription.git.createPullRequest`,
        },
        {
          defaultMessage: `Open pull request merge options`,
          id: `codex.commandDescription.git.mergePullRequest`,
        },
        {
          defaultMessage: `Open the pull request linked to the current chat`,
          id: `codex.commandDescription.git.openPullRequest`,
        },
        {
          defaultMessage: `Show or hide author and commit details for the active editor line`,
          id: `codex.commandDescription.git.toggleBlame`,
        },
        {
          defaultMessage: `Hold to dictate, release to finish. Double-tap for hands-free, tap to finish.`,
          id: `codex.commandDescription.globalDictationHold`,
        },
        {
          defaultMessage: `Press once to start, again to finish`,
          id: `codex.commandDescription.globalDictationSingleTap`,
        },
        {
          defaultMessage: `Go to a line in the current file`,
          id: `codex.commandDescription.goToLine`,
        },
        {
          defaultMessage: `Force reload the active browser page`,
          id: `codex.commandDescription.hardReloadBrowserPage`,
        },
        {
          defaultMessage: `Show or hide Popout Window from anywhere on desktop`,
          id: `codex.commandDescription.hotkeyWindow`,
        },
        {
          defaultMessage: `Customize keyboard shortcuts`,
          id: `codex.commandDescription.keyboardShortcuts`,
        },
        {
          defaultMessage: `Sign out of {appName}`,
          id: `codex.commandDescription.logOut`,
        },
        {
          defaultMessage: `Create or manage scheduled tasks from the current page`,
          id: `codex.commandDescription.manageTasks`,
        },
        {
          defaultMessage: `Mark the current chat as unread`,
          id: `codex.commandDescription.markThreadUnread`,
        },
        {
          defaultMessage: `Configure MCP servers`,
          id: `codex.commandDescription.mcpSettings`,
        },
        {
          defaultMessage: `Start taking notes with Meetings on this device`,
          id: `codex.commandDescription.meetings.takeNotes`,
        },
        {
          defaultMessage: `Go back in navigation history`,
          id: `codex.commandDescription.navigateBack`,
        },
        {
          defaultMessage: `Go back in browser history`,
          id: `codex.commandDescription.navigateBrowserBack`,
        },
        {
          defaultMessage: `Go forward in browser history`,
          id: `codex.commandDescription.navigateBrowserForward`,
        },
        {
          defaultMessage: `Go forward in navigation history`,
          id: `codex.commandDescription.navigateForward`,
        },
        {
          defaultMessage: `Start a new chat outside of any project`,
          id: `codex.commandDescription.newProjectlessTask`,
        },
        {
          defaultMessage: `Start a new chat`,
          id: `codex.commandDescription.newThread`,
        },
        {
          defaultMessage: `Open a new window`,
          id: `codex.commandDescription.newWindow`,
        },
        {
          defaultMessage: `Cycle to the next recently viewed chat`,
          id: `codex.commandDescription.nextRecentThread`,
        },
        {
          defaultMessage: `Switch to the next tab`,
          id: `codex.commandDescription.nextTab`,
        },
        {
          defaultMessage: `Switch to the next chat`,
          id: `codex.commandDescription.nextThread`,
        },
        {
          defaultMessage: `Switch to the next chat awaiting input or with unread activity`,
          id: `codex.commandDescription.nextThreadNeedingAttention`,
        },
        {
          defaultMessage: `Open a new browser tab`,
          id: `codex.commandDescription.openBrowserTab`,
        },
        {
          defaultMessage: `Open the command menu`,
          id: `codex.commandDescription.openCommandMenu`,
        },
        {
          defaultMessage: `Open the voice chat control window`,
          id: `codex.commandDescription.openControlWindow`,
        },
        {
          defaultMessage: `Add a local project to {appName}`,
          id: `codex.commandDescription.openFolder`,
        },
        {
          defaultMessage: `Open the Changes tab`,
          id: `codex.commandDescription.openReviewTab`,
        },
        {
          defaultMessage: `Open the current chat in a side chat`,
          id: `codex.commandDescription.openSideChat`,
        },
        {
          defaultMessage: `Browse installed and recommended skills`,
          id: `codex.commandDescription.openSkills`,
        },
        {
          defaultMessage: `Open the current chat in a new window`,
          id: `codex.commandDescription.openThreadInNewWindow`,
        },
        {
          defaultMessage: `Format the selected Page text as a bulleted list`,
          id: `codex.commandDescription.page.formatBulletedList`,
        },
        {
          defaultMessage: `Toggle checklist formatting for the selected Page text`,
          id: `codex.commandDescription.page.formatChecklist`,
        },
        {
          defaultMessage: `Format the selected Page text as a numbered list`,
          id: `codex.commandDescription.page.formatNumberedList`,
        },
        {
          defaultMessage: `Cycle to the previous recently viewed chat`,
          id: `codex.commandDescription.previousRecentThread`,
        },
        {
          defaultMessage: `Switch to the previous tab`,
          id: `codex.commandDescription.previousTab`,
        },
        {
          defaultMessage: `Switch to the previous chat`,
          id: `codex.commandDescription.previousThread`,
        },
        {
          defaultMessage: `Start a lightweight chat in the quick composer`,
          id: `codex.commandDescription.quickChat`,
        },
        {
          defaultMessage: `Start a Voice Chat from anywhere on desktop`,
          id: `codex.commandDescription.realtimeVoice`,
        },
        {
          defaultMessage: `End the active Voice Chat`,
          id: `codex.commandDescription.realtimeVoice.endCall`,
        },
        {
          defaultMessage: `Mute or unmute your microphone during a Voice Chat`,
          id: `codex.commandDescription.realtimeVoice.toggleMicrophoneMute`,
        },
        {
          defaultMessage: `Mute or unmute Voice Chat audio`,
          id: `codex.commandDescription.realtimeVoice.toggleOutputMute`,
        },
        {
          defaultMessage: `Open the recently updated chat in this shortcut slot`,
          id: `codex.commandDescription.recentThreadSlot`,
        },
        {
          defaultMessage: `Redo the most recently undone app action`,
          id: `codex.commandDescription.redoAppAction`,
        },
        {
          defaultMessage: `Reload the active browser page`,
          id: `codex.commandDescription.reloadBrowserPage`,
        },
        {
          defaultMessage: `Rename the current chat`,
          id: `codex.commandDescription.renameThread`,
        },
        {
          defaultMessage: `Reopen the most recently closed tab`,
          id: `codex.commandDescription.reopenClosedTab`,
        },
        {
          defaultMessage: `Search and switch to a chat`,
          id: `codex.commandDescription.searchChats`,
        },
        {
          defaultMessage: `Search files`,
          id: `codex.commandDescription.searchFiles`,
        },
        {
          defaultMessage: `Open {appName} settings`,
          id: `codex.commandDescription.settings`,
        },
        {
          defaultMessage: `Show the shortcuts available right now`,
          id: `codex.commandDescription.showKeyboardShortcuts`,
        },
        {
          defaultMessage: `Show Mini from anywhere`,
          id: `codex.commandDescription.showMiniOverlay`,
        },
        {
          defaultMessage: `Enter or exit full view`,
          id: `codex.commandDescription.showWorkspaceTabView`,
        },
        {
          defaultMessage: `Step from full view to split view, hide tabs, or show tabs beside Chat`,
          id: `codex.commandDescription.stepWorkspaceLayout`,
        },
        {
          defaultMessage: `Switch to Chat`,
          id: `codex.commandDescription.switchToChat`,
        },
        {
          defaultMessage: `Switch to Codex`,
          id: `codex.commandDescription.switchToCodex`,
        },
        {
          defaultMessage: `Switch to Work`,
          id: `codex.commandDescription.switchToWork`,
        },
        {
          defaultMessage: `Start a chat that won't appear in history`,
          id: `codex.commandDescription.temporaryChat`,
        },
        {
          defaultMessage: `Open the visible chat in this shortcut slot`,
          id: `codex.commandDescription.threadSlot`,
        },
        {
          defaultMessage: `Show or hide the bottom panel`,
          id: `codex.commandDescription.toggleBottomPanel`,
        },
        {
          defaultMessage: `Show or hide the internal debug panel`,
          id: `codex.commandDescription.toggleDebugModal`,
        },
        {
          defaultMessage: `Show or hide a page's navigation, or the code viewer's file tree`,
          id: `codex.commandDescription.toggleFileTreePanel`,
        },
        {
          defaultMessage: `Expand or restore the side panel`,
          id: `codex.commandDescription.toggleMaximizeSidePanel`,
        },
        {
          defaultMessage: `Show or hide the pinned summary`,
          id: `codex.commandDescription.togglePinnedSummary`,
        },
        {
          defaultMessage: `Turn the sidebar activity view on or off`,
          id: `codex.commandDescription.togglePriorityFilter`,
        },
        {
          defaultMessage: `Show or hide Changes for the current chat`,
          id: `codex.commandDescription.toggleReviewPanel`,
        },
        {
          defaultMessage: `Show or hide Changes for the current Git-backed chat`,
          id: `codex.commandDescription.toggleReviewTab`,
        },
        {
          defaultMessage: `Show or hide the sidebar`,
          id: `codex.commandDescription.toggleSidebar`,
        },
        {
          defaultMessage: `Open the terminal panel`,
          id: `codex.commandDescription.toggleTerminal`,
        },
        {
          defaultMessage: `Pin or unpin the current chat`,
          id: `codex.commandDescription.toggleThreadPin`,
        },
        {
          defaultMessage: `Start or stop trace recording`,
          id: `codex.commandDescription.toggleTraceRecording`,
        },
        {
          defaultMessage: `Switch between Chat and tabs in full view, or show or hide tabs in split view`,
          id: `codex.commandDescription.toggleWorkspaceTabs`,
        },
        {
          defaultMessage: `Undo the most recent app action`,
          id: `codex.commandDescription.undoAppAction`,
        },
        {
          defaultMessage: `Archive chat`,
          id: `codex.commandMenuTitle.archiveThread`,
        },
        { defaultMessage: `Close Tab`, id: `codex.commandMenuTitle.closeTab` },
        { defaultMessage: `Close`, id: `codex.commandMenuTitle.closeWindow` },
        {
          defaultMessage: `Copy conversation path`,
          id: `codex.commandMenuTitle.copyConversationPath`,
        },
        {
          defaultMessage: `Copy deeplink`,
          id: `codex.commandMenuTitle.copyDeeplink`,
        },
        {
          defaultMessage: `Copy working directory`,
          id: `codex.commandMenuTitle.copyWorkingDirectory`,
        },
        { defaultMessage: `Find`, id: `codex.commandMenuTitle.findInThread` },
        {
          defaultMessage: `Focus Browser Address Bar`,
          id: `codex.commandMenuTitle.focusBrowserAddressBar`,
        },
        {
          defaultMessage: `Force Reload Browser Page`,
          id: `codex.commandMenuTitle.hardReloadBrowserPage`,
        },
        { defaultMessage: `Log Out`, id: `codex.commandMenuTitle.logOut` },
        { defaultMessage: `Back`, id: `codex.commandMenuTitle.navigateBack` },
        {
          defaultMessage: `Forward`,
          id: `codex.commandMenuTitle.navigateForward`,
        },
        {
          defaultMessage: `New standalone chat`,
          id: `codex.commandMenuTitle.newProjectlessTask`,
        },
        { defaultMessage: `New Chat`, id: `codex.commandMenuTitle.newThread` },
        {
          defaultMessage: `New Window`,
          id: `codex.commandMenuTitle.newWindow`,
        },
        {
          defaultMessage: `Next Chat`,
          id: `codex.commandMenuTitle.nextThread`,
        },
        {
          defaultMessage: `Open Browser Tab`,
          id: `codex.commandMenuTitle.openBrowserTab`,
        },
        {
          defaultMessage: `Open command menu`,
          id: `codex.commandMenuTitle.openCommandMenu`,
        },
        {
          defaultMessage: `Open Folder…`,
          id: `codex.commandMenuTitle.openFolder`,
        },
        {
          defaultMessage: `Open in New Window`,
          id: `codex.commandMenuTitle.openThreadInNewWindow`,
        },
        {
          defaultMessage: `Previous Chat`,
          id: `codex.commandMenuTitle.previousThread`,
        },
        {
          defaultMessage: `Reload Browser Page`,
          id: `codex.commandMenuTitle.reloadBrowserPage`,
        },
        {
          defaultMessage: `Rename chat`,
          id: `codex.commandMenuTitle.renameThread`,
        },
        {
          defaultMessage: `Search Chats…`,
          id: `codex.commandMenuTitle.searchChats`,
        },
        {
          defaultMessage: `Search Files…`,
          id: `codex.commandMenuTitle.searchFiles`,
        },
        { defaultMessage: `Settings…`, id: `codex.commandMenuTitle.settings` },
        {
          defaultMessage: `Keyboard Shortcuts`,
          id: `codex.commandMenuTitle.showKeyboardShortcuts`,
        },
        {
          defaultMessage: `Go to Chat 1`,
          id: `codex.commandMenuTitle.thread1`,
        },
        {
          defaultMessage: `Go to Chat 2`,
          id: `codex.commandMenuTitle.thread2`,
        },
        {
          defaultMessage: `Go to Chat 3`,
          id: `codex.commandMenuTitle.thread3`,
        },
        {
          defaultMessage: `Go to Chat 4`,
          id: `codex.commandMenuTitle.thread4`,
        },
        {
          defaultMessage: `Go to Chat 5`,
          id: `codex.commandMenuTitle.thread5`,
        },
        {
          defaultMessage: `Go to Chat 6`,
          id: `codex.commandMenuTitle.thread6`,
        },
        {
          defaultMessage: `Go to Chat 7`,
          id: `codex.commandMenuTitle.thread7`,
        },
        {
          defaultMessage: `Go to Chat 8`,
          id: `codex.commandMenuTitle.thread8`,
        },
        {
          defaultMessage: `Go to Chat 9`,
          id: `codex.commandMenuTitle.thread9`,
        },
        {
          defaultMessage: `Toggle Bottom Panel`,
          id: `codex.commandMenuTitle.toggleBottomPanel`,
        },
        {
          defaultMessage: `Toggle Pinned Summary`,
          id: `codex.commandMenuTitle.togglePinnedSummary`,
        },
        {
          defaultMessage: `Toggle Changes Panel`,
          id: `codex.commandMenuTitle.toggleReviewPanel`,
        },
        {
          defaultMessage: `Toggle Sidebar`,
          id: `codex.commandMenuTitle.toggleSidebar`,
        },
        {
          defaultMessage: `Open Terminal`,
          id: `codex.commandMenuTitle.toggleTerminal`,
        },
        {
          defaultMessage: `Pin/unpin chat`,
          id: `codex.commandMenuTitle.toggleThreadPin`,
        },
        {
          defaultMessage: `Start Trace Recording`,
          id: `codex.commandMenuTitle.toggleTraceRecording`,
        },
        {
          defaultMessage: `No active shortcuts`,
          id: `keyboardShortcutsDialog.empty`,
        },
        {
          defaultMessage: `Loading shortcuts…`,
          id: `keyboardShortcutsDialog.loading`,
        },
        {
          defaultMessage: `No matching shortcuts`,
          id: `keyboardShortcutsDialog.noMatches`,
        },
        { defaultMessage: `App`, id: `keyboardShortcutsDialog.section.app` },
        {
          defaultMessage: `Configure`,
          id: `keyboardShortcutsDialog.section.configure`,
        },
        {
          defaultMessage: `General`,
          id: `keyboardShortcutsDialog.section.general`,
        },
        {
          defaultMessage: `Navigation`,
          id: `keyboardShortcutsDialog.section.navigation`,
        },
        {
          defaultMessage: `Panels`,
          id: `keyboardShortcutsDialog.section.panels`,
        },
        {
          defaultMessage: `Skills`,
          id: `keyboardShortcutsDialog.section.skills`,
        },
        {
          defaultMessage: `Chat`,
          id: `keyboardShortcutsDialog.section.thread`,
        },
        {
          defaultMessage: `Project`,
          id: `keyboardShortcutsDialog.section.workspace`,
        },
        {
          defaultMessage: `Keyboard shortcuts`,
          id: `keyboardShortcutsDialog.title`,
        },
        {
          defaultMessage: `Shortcut capture for {commandTitle}`,
          id: `settings.keyboardShortcuts.captureAriaLabel`,
        },
        {
          defaultMessage: `Change key sequence for {shortcut}`,
          id: `settings.keyboardShortcuts.changeSequence`,
        },
        {
          defaultMessage: `Already used by {shortcut}`,
          id: `settings.keyboardShortcuts.conflict`,
        },
        {
          defaultMessage: `Advanced`,
          id: `settings.keyboardShortcuts.dictation.advanced`,
        },
        {
          defaultMessage: `Works in any app. Press Esc to cancel a recording.`,
          id: `settings.keyboardShortcuts.dictation.hint`,
        },
        {
          defaultMessage: `Off`,
          id: `settings.keyboardShortcuts.dictation.off`,
        },
        {
          defaultMessage: `To change a shortcut, select the key combination, and then type the new keys`,
          id: `settings.keyboardShortcuts.editKeyInstructions`,
        },
        {
          defaultMessage: `Press the new key sequence`,
          id: `settings.keyboardShortcuts.editorLabel`,
        },
        {
          defaultMessage: `Press key sequence`,
          id: `settings.keyboardShortcuts.editorPlaceholder`,
        },
        {
          defaultMessage: `{platform, select, macOS {⌥+Click} other {Alt+Click}}`,
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.alt`,
        },
        {
          defaultMessage: `Hold the assigned keys while clicking a web link to open it in your default system browser`,
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.description`,
        },
        {
          defaultMessage: `{platform, select, macOS {⌘+Click} other {Ctrl+Click}}`,
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.primary`,
        },
        {
          defaultMessage: `{platform, select, macOS {⇧⌘+Click} other {Ctrl+Shift+Click}}`,
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.primaryShift`,
        },
        {
          defaultMessage: `Open web link in default browser`,
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.title`,
        },
        {
          defaultMessage: `Unassigned`,
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.unassigned`,
        },
        {
          defaultMessage: `{command, select, find {Find} findNext {Find Next} other {Find Previous}}`,
          id: `settings.keyboardShortcuts.fixedFindCommand`,
        },
        {
          defaultMessage: `Keystroke search capture`,
          id: `settings.keyboardShortcuts.keystrokeSearch.ariaLabel`,
        },
        {
          defaultMessage: `Press shortcut to search`,
          id: `settings.keyboardShortcuts.keystrokeSearch.placeholder`,
        },
        {
          defaultMessage: `Loading shortcuts…`,
          id: `settings.keyboardShortcuts.loading`,
        },
        {
          defaultMessage: `No matching shortcuts`,
          id: `settings.keyboardShortcuts.noMatches`,
        },
        { defaultMessage: `none`, id: `settings.keyboardShortcuts.none` },
        {
          defaultMessage: `Use {primary}1–9 to switch chats and {secondary}1–9 to switch tabs`,
          id: `settings.keyboardShortcuts.numberTarget.chatsPrimary`,
        },
        {
          defaultMessage: `Some number shortcuts are already assigned to other actions`,
          id: `settings.keyboardShortcuts.numberTarget.conflict`,
        },
        {
          defaultMessage: `Could not save shortcut preference`,
          id: `settings.keyboardShortcuts.numberTarget.error`,
        },
        {
          defaultMessage: `{primary}1-9 for Chats`,
          id: `settings.keyboardShortcuts.numberTarget.sidebarWithShortcut`,
        },
        {
          defaultMessage: `Use {primary}1–9 to switch tabs and {secondary}1–9 to switch chats`,
          id: `settings.keyboardShortcuts.numberTarget.tabsPrimary`,
        },
        {
          defaultMessage: `{primary}1-9 for Tabs`,
          id: `settings.keyboardShortcuts.numberTarget.tabsWithShortcut`,
        },
        {
          defaultMessage: `Number shortcuts`,
          id: `settings.keyboardShortcuts.numberTarget.title`,
        },
        {
          defaultMessage: `Reset all to defaults`,
          id: `settings.keyboardShortcuts.resetAll`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.keyboardShortcuts.resetAllConfirm.cancel`,
        },
        {
          defaultMessage: `Reset all`,
          id: `settings.keyboardShortcuts.resetAllConfirm.confirm`,
        },
        {
          defaultMessage: `This will discard all custom shortcuts and restore the defaults`,
          id: `settings.keyboardShortcuts.resetAllConfirm.description`,
        },
        {
          defaultMessage: `Reset all keyboard shortcuts?`,
          id: `settings.keyboardShortcuts.resetAllConfirm.title`,
        },
        {
          defaultMessage: `Failed to reset keyboard shortcuts`,
          id: `settings.keyboardShortcuts.resetAllError`,
        },
        {
          defaultMessage: `Restore defaults`,
          id: `settings.keyboardShortcuts.restoreDefaults`,
        },
        {
          defaultMessage: `Search keyboard shortcuts`,
          id: `settings.keyboardShortcuts.search.ariaLabel`,
        },
        {
          defaultMessage: `Search shortcuts`,
          id: `settings.keyboardShortcuts.search.placeholder`,
        },
        {
          defaultMessage: `Search by keystrokes`,
          id: `settings.keyboardShortcuts.searchByKeystrokes.ariaLabel`,
        },
        {
          defaultMessage: `Search by keystrokes`,
          id: `settings.keyboardShortcuts.searchByKeystrokes.tooltip`,
        },
        { defaultMessage: `App`, id: `settings.keyboardShortcuts.section.app` },
        {
          defaultMessage: `Composer`,
          id: `settings.keyboardShortcuts.section.composer`,
        },
        {
          defaultMessage: `Chat`,
          id: `settings.keyboardShortcuts.section.thread`,
        },
        {
          defaultMessage: `{shortcut} applies bold, except at the start of the composer where it toggles the sidebar`,
          id: `settings.keyboardShortcuts.sidebarBoldHintWithShortcut`,
        },
        {
          defaultMessage: `Failed to update shortcut`,
          id: `settings.keyboardShortcuts.updateError`,
        },
      ],
      "local-environments": [
        { defaultMessage: `Disable word wrap`, id: `codeSnippet.wrap.disable` },
        { defaultMessage: `Enable word wrap`, id: `codeSnippet.wrap.enable` },
        {
          defaultMessage: `Image generated by the assistant`,
          id: `codex.codeSnippet.svgImageAlt`,
        },
        { defaultMessage: `Copy code`, id: `copyButton.copyCode` },
        { defaultMessage: `Manage`, id: `environmentSetup.variables.manage` },
        {
          defaultMessage: `Manage environment variables`,
          id: `environmentSetup.variables.manageLabel`,
        },
        {
          defaultMessage: `Cancel`,
          id: `projectSetup.createLocalProject.cancel`,
        },
        {
          defaultMessage: `Project name saved; local folder changes were canceled`,
          id: `projectSetup.editLocalProject.nameSavedFoldersCanceled`,
        },
        {
          defaultMessage: `Remove local project`,
          id: `projectSetup.editLocalProject.remove.button.label`,
        },
        {
          defaultMessage: `Failed to save project`,
          id: `projectSetup.editLocalProject.saveError`,
        },
        { defaultMessage: `Save`, id: `projectSetup.editLocalProject.submit` },
        {
          defaultMessage: `Edit project`,
          id: `projectSetup.editLocalProject.title`,
        },
        {
          defaultMessage: `Edit {name}`,
          id: `restricted.environmentSetup.variables.edit`,
        },
        {
          defaultMessage: `No environment variables added`,
          id: `restricted.environmentSetup.variables.empty`,
        },
        {
          defaultMessage: `Missing`,
          id: `restricted.environmentSetup.variables.missing`,
        },
        {
          defaultMessage: `User-provided`,
          id: `restricted.environmentSetup.variables.source.userProvided`,
        },
        {
          defaultMessage: `Environment variables`,
          id: `restricted.environmentSetup.variables.title`,
        },
        {
          defaultMessage: `Unavailable`,
          id: `restricted.environmentSetup.variables.unavailable`,
        },
        {
          defaultMessage: `Add action`,
          id: `settings.localEnvironments.actions.add`,
        },
        {
          defaultMessage: `Add an action to run commands from the local toolbar`,
          id: `settings.localEnvironments.actions.empty`,
        },
        {
          defaultMessage: `Debug`,
          id: `settings.localEnvironments.actions.icon.debug`,
        },
        {
          defaultMessage: `Run`,
          id: `settings.localEnvironments.actions.icon.run`,
        },
        {
          defaultMessage: `Test`,
          id: `settings.localEnvironments.actions.icon.test`,
        },
        {
          defaultMessage: `Tool`,
          id: `settings.localEnvironments.actions.icon.tool`,
        },
        {
          defaultMessage: `Action script`,
          id: `settings.localEnvironments.actions.item.command`,
        },
        {
          defaultMessage: `Name`,
          id: `settings.localEnvironments.actions.item.name`,
        },
        {
          defaultMessage: `Platforms`,
          id: `settings.localEnvironments.actions.item.platforms`,
        },
        {
          defaultMessage: `All platforms`,
          id: `settings.localEnvironments.actions.item.platforms.all`,
        },
        {
          defaultMessage: `Linux`,
          id: `settings.localEnvironments.actions.item.platforms.linux`,
        },
        {
          defaultMessage: `macOS`,
          id: `settings.localEnvironments.actions.item.platforms.macos`,
        },
        {
          defaultMessage: `Windows`,
          id: `settings.localEnvironments.actions.item.platforms.windows`,
        },
        {
          defaultMessage: `Actions`,
          id: `settings.localEnvironments.actions.title`,
        },
        {
          defaultMessage: `Runs at the project root on worktree creation`,
          id: `settings.localEnvironments.editor.setup.description`,
        },
        {
          defaultMessage: `For example: npm install`,
          id: `settings.localEnvironments.editor.simpleSetup.placeholder`,
        },
        {
          defaultMessage: `Hide full command for {actionName}`,
          id: `settings.localEnvironments.environment.action.hideCommand`,
        },
        {
          defaultMessage: `Show full command for {actionName}`,
          id: `settings.localEnvironments.environment.action.showCommand`,
        },
        {
          defaultMessage: `These actions can run any command and will be displayed in the header`,
          id: `settings.localEnvironments.environment.actions.description`,
        },
        {
          defaultMessage: `Actions`,
          id: `settings.localEnvironments.environment.actionsLabel`,
        },
        {
          defaultMessage: `Runs at the project root before worktree cleanup`,
          id: `settings.localEnvironments.environment.cleanup.description`,
        },
        {
          defaultMessage: `Cleanup script`,
          id: `settings.localEnvironments.environment.cleanup.input`,
        },
        {
          defaultMessage: `Cleanup script platform`,
          id: `settings.localEnvironments.environment.cleanup.platformSelector`,
        },
        {
          defaultMessage: `Cleanup script`,
          id: `settings.localEnvironments.environment.cleanup.title`,
        },
        {
          defaultMessage: `Create local environment`,
          id: `settings.localEnvironments.environment.create`,
        },
        {
          defaultMessage: `local`,
          id: `settings.localEnvironments.environment.defaultName`,
        },
        {
          defaultMessage: `Edit`,
          id: `settings.localEnvironments.environment.editAction`,
        },
        {
          defaultMessage: `No local environment is configured for this project yet`,
          id: `settings.localEnvironments.environment.empty`,
        },
        {
          defaultMessage: `Name`,
          id: `settings.localEnvironments.environment.name`,
        },
        {
          defaultMessage: `No script configured for this platform`,
          id: `settings.localEnvironments.environment.platformScript.empty`,
        },
        {
          defaultMessage: `No platform override. Using the default script`,
          id: `settings.localEnvironments.environment.platformUsesDefault`,
        },
        {
          defaultMessage: `Default`,
          id: `settings.localEnvironments.environment.script.default`,
        },
        {
          defaultMessage: `No script configured`,
          id: `settings.localEnvironments.environment.script.empty`,
        },
        {
          defaultMessage: `Setup script`,
          id: `settings.localEnvironments.environment.setup`,
        },
        {
          defaultMessage: `This script runs on worktree creation`,
          id: `settings.localEnvironments.environment.setup.description`,
        },
        {
          defaultMessage: `Variables`,
          id: `settings.localEnvironments.environment.setup.envVars.button`,
        },
        {
          defaultMessage: `Source workspace path`,
          id: `settings.localEnvironments.environment.setup.envVars.sourcePath.description`,
        },
        {
          defaultMessage: `Setup script environment variables`,
          id: `settings.localEnvironments.environment.setup.envVars.title`,
        },
        {
          defaultMessage: `New worktree path`,
          id: `settings.localEnvironments.environment.setup.envVars.worktreePath.description`,
        },
        {
          defaultMessage: `Setup script platform`,
          id: `settings.localEnvironments.environment.setup.platformSelector`,
        },
        {
          defaultMessage: `Add project`,
          id: `settings.localEnvironments.workspace.add`,
        },
        {
          defaultMessage: `Add environment to {projectName}`,
          id: `settings.localEnvironments.workspaceSelect.addLabel`,
        },
        {
          defaultMessage: `Local environments tell ChatGPT how to set up worktrees for a project. <learnMore>Learn more</learnMore>`,
          id: `settings.localEnvironments.workspaceSelect.descriptionWithLink`,
        },
        {
          defaultMessage: `No projects yet. Add one to configure local environments.`,
          id: `settings.localEnvironments.workspaceSelect.empty`,
        },
        {
          defaultMessage: `Could not load projects`,
          id: `settings.localEnvironments.workspaceSelect.error`,
        },
        {
          defaultMessage: `Environment needs attention`,
          id: `settings.localEnvironments.workspaceSelect.errorLabel`,
        },
        {
          defaultMessage: `Inherited environments ({count})`,
          id: `settings.localEnvironments.workspaceSelect.inherited`,
        },
        {
          defaultMessage: `Hide inherited environments`,
          id: `settings.localEnvironments.workspaceSelect.inherited.hide`,
        },
        {
          defaultMessage: `Show inherited environments`,
          id: `settings.localEnvironments.workspaceSelect.inherited.show`,
        },
        {
          defaultMessage: `From {sourceFolderName} · {fileName}`,
          id: `settings.localEnvironments.workspaceSelect.inheritedSource`,
        },
        {
          defaultMessage: `Available projects`,
          id: `settings.localEnvironments.workspaceSelect.listLabel`,
        },
        {
          defaultMessage: `Loading projects…`,
          id: `settings.localEnvironments.workspaceSelect.loading`,
        },
        {
          defaultMessage: `Loading environment`,
          id: `settings.localEnvironments.workspaceSelect.loadingLabel`,
        },
        {
          defaultMessage: `Open {projectName}`,
          id: `settings.localEnvironments.workspaceSelect.openProject`,
        },
        {
          defaultMessage: `Select a project`,
          id: `settings.localEnvironments.workspaceSelect.title`,
        },
        {
          defaultMessage: `View {environmentName}`,
          id: `settings.localEnvironments.workspaceSelect.viewAction`,
        },
        {
          defaultMessage: `View {environmentName} from {sourceFolderName}`,
          id: `settings.localEnvironments.workspaceSelect.viewInheritedAction`,
        },
        {
          defaultMessage: `Cancel`,
          id: `sidebarElectron.removeProject.cancel`,
        },
        {
          defaultMessage: `Remove project`,
          id: `sidebarElectron.removeProject.dialog.confirm.local`,
        },
        {
          defaultMessage: `Remove project`,
          id: `sidebarElectron.removeProject.dialog.confirm.remote`,
        },
        {
          defaultMessage: `This only removes the project from the app. Files on your computer and existing chats won't be deleted.`,
          id: `sidebarElectron.removeProject.dialog.description.local`,
        },
        {
          defaultMessage: `This only removes the project from the app. Its files and existing chats won't be deleted.`,
          id: `sidebarElectron.removeProject.dialog.description.remote`,
        },
        {
          defaultMessage: `Remove {projectLabel}?`,
          id: `sidebarElectron.removeProject.dialog.title`,
        },
        {
          defaultMessage: `Failed to remove {projectLabel}`,
          id: `sidebarElectron.removeProject.error`,
        },
        {
          defaultMessage: `Removing…`,
          id: `sidebarElectron.removeProject.removing`,
        },
      ],
      "mcp-settings": [
        { defaultMessage: `Key`, id: `settings.editRow.headerPlaceholder` },
        { defaultMessage: `Remove entry`, id: `settings.editRow.removeEntry` },
        { defaultMessage: `Value`, id: `settings.editRow.valuePlaceholder` },
        { defaultMessage: `Add server`, id: `settings.mcp.addServer` },
        {
          defaultMessage: `Clear all app data`,
          id: `settings.mcp.apps.clearData`,
        },
        {
          defaultMessage: `Unable to clear MCP app data`,
          id: `settings.mcp.apps.clearData.error`,
        },
        {
          defaultMessage: `MCP app data cleared`,
          id: `settings.mcp.apps.clearData.success`,
        },
        {
          defaultMessage: `Clear site data and cache from all MCP apps`,
          id: `settings.mcp.apps.data.description`,
        },
        { defaultMessage: `App data`, id: `settings.mcp.apps.data.label` },
        { defaultMessage: `MCP Apps`, id: `settings.mcp.apps.title` },
        {
          defaultMessage: `Add argument`,
          id: `settings.mcp.detail.addArgument`,
        },
        {
          defaultMessage: `Add environment variable`,
          id: `settings.mcp.detail.addEnvVar`,
        },
        {
          defaultMessage: `Add variable`,
          id: `settings.mcp.detail.addEnvVarPassthrough`,
        },
        { defaultMessage: `Arguments`, id: `settings.mcp.detail.args` },
        { defaultMessage: `Back`, id: `settings.mcp.detail.back` },
        {
          defaultMessage: `Command to launch`,
          id: `settings.mcp.detail.command`,
        },
        { defaultMessage: `Working directory`, id: `settings.mcp.detail.cwd` },
        {
          defaultMessage: `Open MCP documentation`,
          id: `settings.mcp.detail.docs`,
        },
        { defaultMessage: `Docs`, id: `settings.mcp.detail.docs.link` },
        {
          defaultMessage: `Environment variable passthrough`,
          id: `settings.mcp.detail.envVarPassthrough`,
        },
        {
          defaultMessage: `Environment variables`,
          id: `settings.mcp.detail.envVars`,
        },
        {
          defaultMessage: `Add variable`,
          id: `settings.mcp.detail.http.addEnvHeader`,
        },
        {
          defaultMessage: `Add header`,
          id: `settings.mcp.detail.http.addHeader`,
        },
        {
          defaultMessage: `Bearer token env var`,
          id: `settings.mcp.detail.http.bearerToken`,
        },
        {
          defaultMessage: `Headers from environment variables`,
          id: `settings.mcp.detail.http.envHeaders`,
        },
        { defaultMessage: `Headers`, id: `settings.mcp.detail.http.headers` },
        { defaultMessage: `URL`, id: `settings.mcp.detail.http.url` },
        { defaultMessage: `Name`, id: `settings.mcp.detail.name` },
        { defaultMessage: `Save`, id: `settings.mcp.detail.save` },
        {
          defaultMessage: `Could not save MCP server`,
          id: `settings.mcp.detail.saveError`,
        },
        {
          defaultMessage: `If you would like to switch MCP server type, please uninstall first.`,
          id: `settings.mcp.detail.switchTransportNotice`,
        },
        {
          defaultMessage: `Update {name} MCP`,
          id: `settings.mcp.detail.titleExisting`,
        },
        {
          defaultMessage: `Connect to a custom MCP`,
          id: `settings.mcp.detail.titleNew`,
        },
        {
          defaultMessage: `MCP server type`,
          id: `settings.mcp.detail.transport.ariaLabel`,
        },
        {
          defaultMessage: `Streamable HTTP`,
          id: `settings.mcp.detail.transport.http`,
        },
        { defaultMessage: `Type`, id: `settings.mcp.detail.transport.label` },
        { defaultMessage: `STDIO`, id: `settings.mcp.detail.transport.stdio` },
        { defaultMessage: `Uninstall`, id: `settings.mcp.detail.uninstall` },
        {
          defaultMessage: `Could not uninstall MCP server`,
          id: `settings.mcp.detail.uninstallError`,
        },
        {
          defaultMessage: `No MCP servers connected`,
          id: `settings.mcp.empty`,
        },
        { defaultMessage: `From plugins`, id: `settings.mcp.fromPlugins` },
        { defaultMessage: `Servers`, id: `settings.mcp.myServers` },
        {
          defaultMessage: `MCP server settings are unavailable`,
          id: `settings.mcp.noWritableConfig`,
        },
        { defaultMessage: `Restart`, id: `settings.mcp.restartApp` },
        {
          defaultMessage: `Restart extension`,
          id: `settings.mcp.restartExtension`,
        },
        {
          defaultMessage: `Starting…`,
          id: `settings.mcp.server.authenticationStarting`,
        },
        {
          defaultMessage: `Automatic`,
          id: `settings.mcp.server.clientRegistration.auto`,
        },
        {
          defaultMessage: `Auto`,
          id: `settings.mcp.server.clientRegistration.autoShort`,
        },
        {
          defaultMessage: `Client ID metadata document (CIMD)`,
          id: `settings.mcp.server.clientRegistration.cimd`,
        },
        {
          defaultMessage: `CIMD`,
          id: `settings.mcp.server.clientRegistration.cimdShort`,
        },
        {
          defaultMessage: `Dynamic client registration (DCR)`,
          id: `settings.mcp.server.clientRegistration.dcr`,
        },
        {
          defaultMessage: `DCR`,
          id: `settings.mcp.server.clientRegistration.dcrShort`,
        },
        {
          defaultMessage: `OAuth client registration: {strategy, select, auto {Automatic} cimd {CIMD} dcr {DCR} other {Automatic}}`,
          id: `settings.mcp.server.clientRegistration.label`,
        },
        { defaultMessage: `Enable`, id: `settings.mcp.server.enable` },
        { defaultMessage: `Authenticate`, id: `settings.mcp.server.login` },
        { defaultMessage: `Settings`, id: `settings.mcp.server.settings` },
        {
          defaultMessage: `Connect external tools and data sources`,
          id: `settings.section.mcp-settings.subtitle`,
        },
        {
          defaultMessage: `No MCP servers found`,
          id: `skills.appsPage.empty.mcps`,
        },
      ],
      notifications: [
        {
          defaultMessage: `ChatGPT`,
          id: `settings.notifications.chatGptGroupTitle`,
        },
      ],
      "parental-controls": [
        { defaultMessage: `Cancel`, id: `amphora.members.cancelButton` },
        { defaultMessage: `[missing]`, id: `amphora.members.missingMember` },
        {
          defaultMessage: `Invitation sent`,
          id: `amphora.members.status.invitationSent`,
        },
        {
          defaultMessage: `Your parent or guardian can adjust these settings to help guide how you use ChatGPT and Sora.`,
          id: `amphora.memberSettings.childInformationalBanner`,
        },
        {
          defaultMessage: `You can link one parent at a time`,
          id: `amphora.relationship.helpCenterParagraph2`,
        },
        {
          defaultMessage: `Safety notifications`,
          id: `amphora.settings.safetyNotifications`,
        },
        {
          defaultMessage: `Manage notifications`,
          id: `amphora.settings.safetyNotificationsButton`,
        },
        {
          defaultMessage: `We care about your teen's safety. If we detect certain serious safety concerns, we will notify you—though no system is perfect. You can choose how you'd like to be contacted.`,
          id: `amphora.settings.safetyNotificationsDescription`,
        },
        {
          defaultMessage: `Ends the next day`,
          id: `chatgpt.parental_controls.quiet_hours.block.overnight.help_text`,
        },
        {
          defaultMessage: `Saving…`,
          id: `chatgpt.parental_controls.quiet_hours.button.saving`,
        },
        {
          defaultMessage: `Couldn't update this schedule. Try again.`,
          id: `chatgpt.parental_controls.quiet_hours.error.save`,
        },
        {
          defaultMessage: `Managed by your parent`,
          id: `chatgpt.parental_controls.quiet_hours.status.managed_by_parent`,
        },
        {
          defaultMessage: `Unsupported schedule`,
          id: `chatgpt.parental_controls.quiet_hours.status.unsupported`,
        },
        {
          defaultMessage: `This schedule can't be edited here. Your existing settings have been preserved.`,
          id: `chatgpt.parental_controls.quiet_hours.unsupported.help_text`,
        },
        {
          defaultMessage: `Schedule block {number}`,
          id: `chatgpt.recurring_schedule.block.accessibility.label`,
        },
        {
          defaultMessage: `Add a new block`,
          id: `chatgpt.recurring_schedule.block.button.add`,
        },
        {
          defaultMessage: `Delete block`,
          id: `chatgpt.recurring_schedule.block.button.delete`,
        },
        {
          defaultMessage: `Days`,
          id: `chatgpt.recurring_schedule.block.days.label`,
        },
        {
          defaultMessage: `End time`,
          id: `chatgpt.recurring_schedule.block.end_time.label`,
        },
        {
          defaultMessage: `Start time`,
          id: `chatgpt.recurring_schedule.block.start_time.label`,
        },
        {
          defaultMessage: `Every day`,
          id: `chatgpt.recurring_schedule.days.every_day`,
        },
        {
          defaultMessage: `Week days`,
          id: `chatgpt.recurring_schedule.days.week_days`,
        },
        {
          defaultMessage: `Scheduled`,
          id: `chatgpt.recurring_schedule.status.scheduled`,
        },
        {
          defaultMessage: `Done`,
          id: `settings.chatGpt.parentalControls.done`,
        },
        {
          defaultMessage: `This family member is no longer available`,
          id: `settings.chatGpt.parentalControls.memberUnavailable`,
        },
        {
          defaultMessage: `Not scheduled`,
          id: `settings.chatGpt.parentalControls.notScheduled`,
        },
        {
          defaultMessage: `Parental controls are available in your personal ChatGPT account`,
          id: `settings.chatGpt.parentalControls.personalAccountRequired`,
        },
        {
          defaultMessage: `Save`,
          id: `settings.chatGpt.parentalControls.save`,
        },
        { defaultMessage: `Add child`, id: `settingsModal.addChildCTA` },
        {
          defaultMessage: `Add family member`,
          id: `settingsModal.addFamilyMemberCTA`,
        },
        {
          defaultMessage: `Family member`,
          id: `settingsModal.amphoraMemberFallback`,
        },
        {
          defaultMessage: `Family members`,
          id: `settingsModal.amphoraMembersTitle`,
        },
        {
          defaultMessage: `Parents and teens can link accounts, giving parents tools to adjust certain features, set limits, and add safeguards that work for their family. <link>Learn more</link>`,
          id: `settingsModal.inviteAmphoraMembersParagraph3`,
        },
        { defaultMessage: `Invite`, id: `settingsModal.inviteButton` },
        {
          defaultMessage: `You have a pending family invite`,
          id: `settingsModal.pendingAmphoraInvite`,
        },
      ],
      passwords: [
        {
          defaultMessage: `Saved passwords ({count})`,
          id: `restricted.passwords.count`,
        },
        {
          defaultMessage: `Passwords you’ve saved for websites. Each use requires your confirmation.`,
          id: `restricted.passwords.description`,
        },
        {
          defaultMessage: `No saved passwords`,
          id: `restricted.passwords.empty`,
        },
        {
          defaultMessage: `We couldn’t confirm the latest saved passwords. Refresh to check.`,
          id: `restricted.passwords.error`,
        },
        {
          defaultMessage: `Loading saved passwords…`,
          id: `restricted.passwords.loading`,
        },
        { defaultMessage: `Load more`, id: `restricted.passwords.more` },
        {
          defaultMessage: `No matching passwords`,
          id: `restricted.passwords.noMatches`,
        },
        { defaultMessage: `Refresh`, id: `restricted.passwords.refresh` },
        {
          defaultMessage: `Remove password for {site}, {account}`,
          id: `restricted.passwords.remove`,
        },
        { defaultMessage: `Saved passwords`, id: `restricted.passwords.saved` },
        {
          defaultMessage: `Search passwords`,
          id: `restricted.passwords.search`,
        },
        {
          defaultMessage: `Load more passwords to search the rest`,
          id: `restricted.passwords.searchMore`,
        },
        { defaultMessage: `Passwords`, id: `restricted.passwords.title` },
      ],
      personalization: [
        {
          defaultMessage: `Choose a clear, full-body photo of yourself. ChatGPT will use it when you virtually try on clothing and accessories`,
          id: `chatgpt.settings.personalization.virtual_try_on.full_body_photo.modal.description`,
        },
        {
          defaultMessage: `Used to show how clothing and accessories look on you`,
          id: `chatgpt.settings.personalization.virtual_try_on.full_body_photo.row.description`,
        },
        {
          defaultMessage: `Full-body reference photo`,
          id: `chatgpt.settings.personalization.virtual_try_on.full_body_photo.row.label`,
        },
        {
          defaultMessage: `Reference photos`,
          id: `chatgpt.settings.personalization.virtual_try_on.reference_photos.section.title`,
        },
        {
          defaultMessage: `View preview`,
          id: `markdownFileEditor.mode.viewPreview`,
        },
        {
          defaultMessage: `View source`,
          id: `markdownFileEditor.mode.viewSource`,
        },
        {
          defaultMessage: `Additional ChatGPT settings`,
          id: `settings.chatGpt.personalization.additionalSettings`,
        },
        {
          defaultMessage: `Code`,
          id: `settings.chatGpt.personalization.advanced.code`,
        },
        {
          defaultMessage: `Let ChatGPT execute code using Code Interpreter`,
          id: `settings.chatGpt.personalization.advanced.code.description`,
        },
        {
          defaultMessage: `Connector search`,
          id: `settings.chatGpt.personalization.advanced.connectors`,
        },
        {
          defaultMessage: `Connector search`,
          id: `settings.chatGpt.personalization.advanced.connectors.ariaLabel`,
        },
        {
          defaultMessage: `Let ChatGPT automatically search connected sources for answers`,
          id: `settings.chatGpt.personalization.advanced.connectors.description`,
        },
        {
          defaultMessage: `Library search`,
          id: `settings.chatGpt.personalization.advanced.library`,
        },
        {
          defaultMessage: `Library search`,
          id: `settings.chatGpt.personalization.advanced.library.ariaLabel`,
        },
        {
          defaultMessage: `Space search`,
          id: `settings.chatGpt.personalization.advanced.library.ariaLabel.space`,
        },
        {
          defaultMessage: `Allow ChatGPT to automatically search Library files for answers`,
          id: `settings.chatGpt.personalization.advanced.library.description`,
        },
        {
          defaultMessage: `Allow ChatGPT to automatically search Space files for answers`,
          id: `settings.chatGpt.personalization.advanced.library.description.space`,
        },
        {
          defaultMessage: `Space search`,
          id: `settings.chatGpt.personalization.advanced.library.space`,
        },
        {
          defaultMessage: `ChatGPT Voice`,
          id: `settings.chatGpt.personalization.advanced.voice`,
        },
        {
          defaultMessage: `ChatGPT Voice`,
          id: `settings.chatGpt.personalization.advanced.voice.aria`,
        },
        {
          defaultMessage: `Enable Voice in ChatGPT`,
          id: `settings.chatGpt.personalization.advanced.voice.description`,
        },
        {
          defaultMessage: `Web search`,
          id: `settings.chatGpt.personalization.advanced.web`,
        },
        {
          defaultMessage: `Let ChatGPT automatically search the web for answers`,
          id: `settings.chatGpt.personalization.advanced.web.description`,
        },
        {
          defaultMessage: `Base style and tone`,
          id: `settings.chatGpt.personalization.baseStyle`,
        },
        {
          defaultMessage: `Set the style and tone of how ChatGPT responds to you. This doesn’t impact ChatGPT’s capabilities.`,
          id: `settings.chatGpt.personalization.baseStyle.description`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.chatGpt.personalization.cancel`,
        },
        {
          defaultMessage: `ChatGPT characteristics`,
          id: `settings.chatGpt.personalization.characteristics`,
        },
        {
          defaultMessage: `ChatGPT instructions`,
          id: `settings.chatGpt.personalization.customInstructions`,
        },
        {
          defaultMessage: `Additional behavior, style, and tone preferences`,
          id: `settings.chatGpt.personalization.customInstructions.placeholder`,
        },
        {
          defaultMessage: `Default`,
          id: `settings.chatGpt.personalization.defaultStyle`,
        },
        {
          defaultMessage: `ChatGPT custom instructions`,
          id: `settings.chatGpt.personalization.editorTitle`,
        },
        {
          defaultMessage: `Fast answers`,
          id: `settings.chatGpt.personalization.fastAnswers`,
        },
        {
          defaultMessage: `Enable fast answers`,
          id: `settings.chatGpt.personalization.fastAnswers.ariaLabel`,
        },
        {
          defaultMessage: `ChatGPT can sometimes use its general knowledge to give fast, in-depth answers. These aren’t personalized and don’t use your memory.`,
          id: `settings.chatGpt.personalization.fastAnswers.description`,
        },
        {
          defaultMessage: `Advanced`,
          id: `settings.chatGpt.personalization.imageGeneration.advanced`,
        },
        {
          defaultMessage: `Image generation`,
          id: `settings.chatGpt.personalization.imageGeneration.aria`,
        },
        {
          defaultMessage: `Enable image generation on ChatGPT`,
          id: `settings.chatGpt.personalization.imageGeneration.description`,
        },
        {
          defaultMessage: `Couldn’t save this setting. Try again`,
          id: `settings.chatGpt.personalization.imageGeneration.error`,
        },
        {
          defaultMessage: `Image generation`,
          id: `settings.chatGpt.personalization.imageGeneration.label`,
        },
        {
          defaultMessage: `Give ChatGPT extra instructions and context for all chats. <learn>Learn more</learn>`,
          id: `settings.chatGpt.personalization.instructions.description`,
        },
        {
          defaultMessage: `Custom instructions are off`,
          id: `settings.chatGpt.personalization.instructions.disabled`,
        },
        {
          defaultMessage: `Enable your saved instructions and personal details to use them in chats`,
          id: `settings.chatGpt.personalization.instructions.disabled.description`,
        },
        {
          defaultMessage: `Enable custom instructions`,
          id: `settings.chatGpt.personalization.instructions.enable`,
        },
        {
          defaultMessage: `ChatGPT custom instructions updated`,
          id: `settings.chatGpt.personalization.instructionsSaved`,
        },
        {
          defaultMessage: `Keep this field under {limit, number} characters`,
          id: `settings.chatGpt.personalization.lengthError`,
        },
        {
          defaultMessage: `Couldn’t load personalization. Retry`,
          id: `settings.chatGpt.personalization.load.retry`,
        },
        {
          defaultMessage: `Upgrade`,
          id: `settings.chatGpt.personalization.memories.upgrade`,
        },
        {
          defaultMessage: `Couldn’t verify memory availability for this account`,
          id: `settings.chatGpt.personalization.memory.accountUnavailable.description`,
        },
        {
          defaultMessage: `{full, select, true {New memories can’t be saved, so responses may feel less personalized.} other {Responses may feel less personalized soon.}} Manage existing memories to free up space`,
          id: `settings.chatGpt.personalization.memory.capacityManage`,
        },
        {
          defaultMessage: `{full, select, true {New memories can’t be saved, so responses may feel less personalized.} other {Responses may feel less personalized soon.}} For more memory, <upgrade>upgrade to Plus</upgrade>`,
          id: `settings.chatGpt.personalization.memory.capacityUpgrade`,
        },
        {
          defaultMessage: `Configure how ChatGPT manages memory. <learn>Learn more</learn>`,
          id: `settings.chatGpt.personalization.memory.description`,
        },
        {
          defaultMessage: `ChatGPT memory`,
          id: `settings.chatGpt.personalization.memory.desktop`,
        },
        {
          defaultMessage: `Enable memory`,
          id: `settings.chatGpt.personalization.memory.enabled`,
        },
        {
          defaultMessage: `Enable ChatGPT memory`,
          id: `settings.chatGpt.personalization.memory.enabled.ariaLabel`,
        },
        {
          defaultMessage: `Let ChatGPT personalize your experience based on your chats, files, and connected apps. Memory may include sensitive info you provide. <learn>Learn more</learn>`,
          id: `settings.chatGpt.personalization.memory.enabled.description.eu.learnMore`,
        },
        {
          defaultMessage: `Let ChatGPT personalize your experience based on your chats, files, and connected apps. <learn>Learn more</learn>`,
          id: `settings.chatGpt.personalization.memory.enabled.description.learnMore`,
        },
        {
          defaultMessage: `Reference chat history`,
          id: `settings.chatGpt.personalization.memory.history.enabled`,
        },
        {
          defaultMessage: `Let ChatGPT reference all previous conversations when responding`,
          id: `settings.chatGpt.personalization.memory.history.enabled.all.description`,
        },
        {
          defaultMessage: `Reference chat history`,
          id: `settings.chatGpt.personalization.memory.history.enabled.ariaLabel`,
        },
        {
          defaultMessage: `Let ChatGPT reference recent conversations when responding`,
          id: `settings.chatGpt.personalization.memory.history.enabled.recent.description`,
        },
        {
          defaultMessage: `Manage`,
          id: `settings.chatGpt.personalization.memory.manage`,
        },
        {
          defaultMessage: `Reference saved memories`,
          id: `settings.chatGpt.personalization.memory.saved.enabled`,
        },
        {
          defaultMessage: `Reference saved memories`,
          id: `settings.chatGpt.personalization.memory.saved.enabled.ariaLabel`,
        },
        {
          defaultMessage: `Let ChatGPT save and use memories when responding`,
          id: `settings.chatGpt.personalization.memory.saved.enabled.description`,
        },
        {
          defaultMessage: `Saved memories`,
          id: `settings.chatGpt.personalization.memory.saved.manage`,
        },
        {
          defaultMessage: `View and manage details ChatGPT remembers about you`,
          id: `settings.chatGpt.personalization.memory.saved.manage.description`,
        },
        {
          defaultMessage: `Manage saved memories`,
          id: `settings.chatGpt.personalization.memory.saved.manageButton`,
        },
        {
          defaultMessage: `ChatGPT may use Memory to personalize queries to search providers, such as Bing. <learn>Learn more</learn>`,
          id: `settings.chatGpt.personalization.memory.search.explanation`,
        },
        {
          defaultMessage: `Memory summary`,
          id: `settings.chatGpt.personalization.memory.summary`,
        },
        {
          defaultMessage: `View an overview of what ChatGPT has learned about you. Use <customInstructions>custom instructions</customInstructions> for information you’d like it to always keep in mind. You can still manage your old <memories>saved memories</memories>.`,
          id: `settings.chatGpt.personalization.memory.summary.description.instructionsAndMemories`,
        },
        {
          defaultMessage: `Memory controls unavailable`,
          id: `settings.chatGpt.personalization.memory.unavailable`,
        },
        {
          defaultMessage: `Couldn’t load your memory settings. Try again`,
          id: `settings.chatGpt.personalization.memory.unavailable.description`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.chatGpt.personalization.memory.unavailable.retry`,
        },
        {
          defaultMessage: `Memory is disabled for this workspace`,
          id: `settings.chatGpt.personalization.memory.workspaceDisabled`,
        },
        {
          defaultMessage: `These instructions may violate our content policies. Please revise them and try again`,
          id: `settings.chatGpt.personalization.moderationError`,
        },
        {
          defaultMessage: `More about you`,
          id: `settings.chatGpt.personalization.moreAboutYou.label`,
        },
        {
          defaultMessage: `Interests, values, or preferences to keep in mind`,
          id: `settings.chatGpt.personalization.moreAboutYou.placeholder`,
        },
        {
          defaultMessage: `Nickname`,
          id: `settings.chatGpt.personalization.nickname`,
        },
        {
          defaultMessage: `What should ChatGPT call you?`,
          id: `settings.chatGpt.personalization.nickname.placeholder`,
        },
        {
          defaultMessage: `Occupation`,
          id: `settings.chatGpt.personalization.occupation`,
        },
        {
          defaultMessage: `What do you do?`,
          id: `settings.chatGpt.personalization.occupation.placeholder`,
        },
        {
          defaultMessage: `Couldn’t update this preference. Please try again`,
          id: `settings.chatGpt.personalization.preference.error`,
        },
        {
          defaultMessage: `Reference record history`,
          id: `settings.chatGpt.personalization.recordMode.reference`,
        },
        {
          defaultMessage: `Reference record history`,
          id: `settings.chatGpt.personalization.recordMode.reference.ariaLabel`,
        },
        {
          defaultMessage: `Let ChatGPT reference all previous recording transcripts and notes when responding. <learn>Learn more</learn>`,
          id: `settings.chatGpt.personalization.recordMode.reference.description`,
        },
        {
          defaultMessage: `Rich responses`,
          id: `settings.chatGpt.personalization.richResponses`,
        },
        {
          defaultMessage: `Use custom layouts and interactive elements in responses`,
          id: `settings.chatGpt.personalization.richResponses.description`,
        },
        {
          defaultMessage: `Couldn't update rich responses. Please try again.`,
          id: `settings.chatGpt.personalization.richResponses.error`,
        },
        {
          defaultMessage: `Clear role`,
          id: `settings.chatGpt.personalization.role.clear`,
        },
        {
          defaultMessage: `Academic Administrator`,
          id: `settings.chatGpt.personalization.role.education.administrator`,
        },
        {
          defaultMessage: `Faculty / Educator`,
          id: `settings.chatGpt.personalization.role.education.faculty`,
        },
        {
          defaultMessage: `Other`,
          id: `settings.chatGpt.personalization.role.education.other`,
        },
        {
          defaultMessage: `Researcher`,
          id: `settings.chatGpt.personalization.role.education.researcher`,
        },
        {
          defaultMessage: `Campus Staff`,
          id: `settings.chatGpt.personalization.role.education.staff`,
        },
        {
          defaultMessage: `Student`,
          id: `settings.chatGpt.personalization.role.education.student`,
        },
        {
          defaultMessage: `IT/Technology Leader`,
          id: `settings.chatGpt.personalization.role.education.technology`,
        },
        {
          defaultMessage: `Administrator / District Leader`,
          id: `settings.chatGpt.personalization.role.k12.administrator`,
        },
        {
          defaultMessage: `Others`,
          id: `settings.chatGpt.personalization.role.k12.others`,
        },
        {
          defaultMessage: `Teacher`,
          id: `settings.chatGpt.personalization.role.k12.teacher`,
        },
        {
          defaultMessage: `IT / Technical Staff`,
          id: `settings.chatGpt.personalization.role.k12.technology`,
        },
        {
          defaultMessage: `Role`,
          id: `settings.chatGpt.personalization.role.label`,
        },
        {
          defaultMessage: `Couldn't load your role`,
          id: `settings.chatGpt.personalization.role.load_error`,
        },
        {
          defaultMessage: `Loading…`,
          id: `settings.chatGpt.personalization.role.loading`,
        },
        {
          defaultMessage: `Select role`,
          id: `settings.chatGpt.personalization.role.placeholder`,
        },
        {
          defaultMessage: `Try again`,
          id: `settings.chatGpt.personalization.role.retry`,
        },
        {
          defaultMessage: `Couldn't save your role. Please try again`,
          id: `settings.chatGpt.personalization.role.save_error`,
        },
        { defaultMessage: `Save`, id: `settings.chatGpt.personalization.save` },
        {
          defaultMessage: `Personalization updated`,
          id: `settings.chatGpt.personalization.saved`,
        },
        {
          defaultMessage: `Could not update personalization`,
          id: `settings.chatGpt.personalization.saveError`,
        },
        {
          defaultMessage: `Suggested prompts`,
          id: `settings.chatGpt.personalization.suggestedPrompts`,
        },
        {
          defaultMessage: `Enable suggested prompts`,
          id: `settings.chatGpt.personalization.suggestedPrompts.ariaLabel`,
        },
        {
          defaultMessage: `ChatGPT can generate suggestions based on searching connected plugins`,
          id: `settings.chatGpt.personalization.suggestedPrompts.description`,
        },
        { defaultMessage: `Add`, id: `settings.chatGpt.referencePhotos.add` },
        {
          defaultMessage: `Cancel`,
          id: `settings.chatGpt.referencePhotos.cancel`,
        },
        {
          defaultMessage: `Change photo`,
          id: `settings.chatGpt.referencePhotos.change`,
        },
        {
          defaultMessage: `Reference photo`,
          id: `settings.chatGpt.referencePhotos.face`,
        },
        {
          defaultMessage: `This is the photo that ChatGPT refers to when you create an image of yourself`,
          id: `settings.chatGpt.referencePhotos.face.description`,
        },
        {
          defaultMessage: `Choose a clear, front-facing photo of yourself. We'll use it to create images of you when you ask for them`,
          id: `settings.chatGpt.referencePhotos.face.guidance`,
        },
        {
          defaultMessage: `Your reference photo`,
          id: `settings.chatGpt.referencePhotos.face.title`,
        },
        {
          defaultMessage: `Couldn't load your reference photos`,
          id: `settings.chatGpt.referencePhotos.loadError`,
        },
        {
          defaultMessage: `Your reference photo`,
          id: `settings.chatGpt.referencePhotos.preview`,
        },
        {
          defaultMessage: `Remove photo`,
          id: `settings.chatGpt.referencePhotos.remove`,
        },
        {
          defaultMessage: `ChatGPT won't use this photo to create images of you unless you add a new one`,
          id: `settings.chatGpt.referencePhotos.removeDescription`,
        },
        {
          defaultMessage: `Couldn't remove your reference photo. Please try again`,
          id: `settings.chatGpt.referencePhotos.removeError`,
        },
        {
          defaultMessage: `Remove reference photo?`,
          id: `settings.chatGpt.referencePhotos.removeTitle`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.chatGpt.referencePhotos.retry`,
        },
        {
          defaultMessage: `Retry preview`,
          id: `settings.chatGpt.referencePhotos.retryPreview`,
        },
        {
          defaultMessage: `Couldn't upload your reference photo. Please try again`,
          id: `settings.chatGpt.referencePhotos.uploadError`,
        },
        {
          defaultMessage: `Could not update this setting`,
          id: `settings.chatGpt.updateError`,
        },
        {
          defaultMessage: `Allow memories from tool-assisted chats`,
          id: `settings.memory.allowMemoryGenerationFromToolAssistedTasksAriaLabel.host`,
        },
        {
          defaultMessage: `Generate memories from chats that used MCP tools or web search`,
          id: `settings.memory.allowMemoryGenerationFromToolAssistedTasksDescription`,
        },
        {
          defaultMessage: `Allow memories from tool-assisted chats`,
          id: `settings.memory.allowMemoryGenerationFromToolAssistedTasksLabel.host`,
        },
        {
          defaultMessage: `Enable Codex memories`,
          id: `settings.memory.enableMemoriesAriaLabel.host`,
        },
        {
          defaultMessage: `Create memories from chats on {hostName} and use them to personalize future chats on {hostName}`,
          id: `settings.memory.enableMemoriesDescription.host`,
        },
        {
          defaultMessage: `Enable Codex memories`,
          id: `settings.memory.enableMemoriesLabel.host`,
        },
        {
          defaultMessage: `Unable to load Codex memory settings`,
          id: `settings.memory.loadError`,
        },
        { defaultMessage: `Cancel`, id: `settings.memory.resetDialogCancel` },
        { defaultMessage: `Delete`, id: `settings.memory.resetDialogConfirm` },
        {
          defaultMessage: `This deletes all Codex memories for {hostName}`,
          id: `settings.memory.resetDialogSubtitle.host`,
        },
        {
          defaultMessage: `Delete all Codex memories?`,
          id: `settings.memory.resetDialogTitle.host`,
        },
        {
          defaultMessage: `Unable to delete Codex memories`,
          id: `settings.memory.resetError.host`,
        },
        { defaultMessage: `Delete`, id: `settings.memory.resetMemoriesButton` },
        {
          defaultMessage: `Delete all Codex memories for {hostName}`,
          id: `settings.memory.resetMemoriesDescription.host`,
        },
        {
          defaultMessage: `Delete Codex memories`,
          id: `settings.memory.resetMemoriesLabel.host`,
        },
        {
          defaultMessage: `Codex memories deleted`,
          id: `settings.memory.resetSuccess.host`,
        },
        { defaultMessage: `Retry`, id: `settings.memory.retry` },
        {
          defaultMessage: `Codex memory isn't available on this computer`,
          id: `settings.memory.unavailable`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.personalization.aboutYou.cancel`,
        },
        {
          defaultMessage: `Turn on customization in ChatGPT to edit About you`,
          id: `settings.personalization.aboutYou.disabled`,
        },
        {
          defaultMessage: `Unable to load About you`,
          id: `settings.personalization.aboutYou.loadError`,
        },
        {
          defaultMessage: `Loading About you…`,
          id: `settings.personalization.aboutYou.loading`,
        },
        {
          defaultMessage: `This content may violate our usage policies. Please try different wording.`,
          id: `settings.personalization.aboutYou.moderated`,
        },
        {
          defaultMessage: `More about you`,
          id: `settings.personalization.aboutYou.more`,
        },
        {
          defaultMessage: `Interests, values, or preferences to keep in mind`,
          id: `settings.personalization.aboutYou.morePlaceholder`,
        },
        {
          defaultMessage: `Nickname`,
          id: `settings.personalization.aboutYou.nickname`,
        },
        {
          defaultMessage: `What should ChatGPT call you?`,
          id: `settings.personalization.aboutYou.nicknamePlaceholder`,
        },
        {
          defaultMessage: `Occupation`,
          id: `settings.personalization.aboutYou.occupation`,
        },
        {
          defaultMessage: `What do you do?`,
          id: `settings.personalization.aboutYou.occupationPlaceholder`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.personalization.aboutYou.retry`,
        },
        {
          defaultMessage: `Save`,
          id: `settings.personalization.aboutYou.save`,
        },
        {
          defaultMessage: `About you updated`,
          id: `settings.personalization.aboutYou.saved`,
        },
        {
          defaultMessage: `Unable to save About you`,
          id: `settings.personalization.aboutYou.saveError`,
        },
        {
          defaultMessage: `Save About you`,
          id: `settings.personalization.aboutYou.saveLabel`,
        },
        {
          defaultMessage: `About you`,
          id: `settings.personalization.aboutYou.title`,
        },
        {
          defaultMessage: `Please use {limit, number} characters or fewer`,
          id: `settings.personalization.aboutYou.tooLong`,
        },
        {
          defaultMessage: `Edit the AGENTS.md file on the selected machine. Repository instructions may also apply. <a>Learn more</a>`,
          id: `settings.personalization.agents.fileDescription`,
        },
        {
          defaultMessage: `AGENTS.md`,
          id: `settings.personalization.agents.fileTitle`,
        },
        {
          defaultMessage: `These instructions are overridden by AGENTS.override.md`,
          id: `settings.personalization.agents.overrideNotice`,
        },
        {
          defaultMessage: `Add your custom instructions…`,
          id: `settings.personalization.agents.placeholder`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.personalization.agents.retry`,
        },
        { defaultMessage: `Save`, id: `settings.personalization.agents.save` },
        {
          defaultMessage: `Codex instructions`,
          id: `settings.personalization.agents.title`,
        },
        {
          defaultMessage: `Custom instructions`,
          id: `settings.personalization.instructions.accountTitle`,
        },
        {
          defaultMessage: `ChatGPT`,
          id: `settings.personalization.instructions.chatgpt`,
        },
        {
          defaultMessage: `Unable to load instructions`,
          id: `settings.personalization.instructions.loadError`,
        },
        {
          defaultMessage: `Loading instructions…`,
          id: `settings.personalization.instructions.loading`,
        },
        {
          defaultMessage: `Edit AGENTS.md`,
          id: `settings.personalization.instructions.openAgentsMd`,
        },
        {
          defaultMessage: `Edit ChatGPT custom instructions`,
          id: `settings.personalization.instructions.openChatgpt`,
        },
        {
          defaultMessage: `Edit Codex custom instructions`,
          id: `settings.personalization.instructions.openCodex`,
        },
        {
          defaultMessage: `Unable to save instructions`,
          id: `settings.personalization.instructions.save.error`,
        },
        {
          defaultMessage: `Instructions updated`,
          id: `settings.personalization.instructions.save.success`,
        },
        {
          defaultMessage: `Instructions for Codex synced across desktop and web`,
          id: `settings.personalization.instructions.syncedDescription`,
        },
        {
          defaultMessage: `Custom instructions`,
          id: `settings.personalization.instructions.title`,
        },
        {
          defaultMessage: `Loading personalization settings…`,
          id: `settings.personalization.loading`,
        },
        {
          defaultMessage: `Configure how Codex manages memory for {hostName}. <a>Learn more</a>`,
          id: `settings.personalization.memory.subtitle.host`,
        },
        {
          defaultMessage: `Codex memory`,
          id: `settings.personalization.memory.title`,
        },
        {
          defaultMessage: `Couldn’t check custom rules availability`,
          id: `settings.userRules.accountLoadError`,
        },
        { defaultMessage: `Add`, id: `settings.userRules.add` },
        {
          defaultMessage: `You’ve reached the custom rule limit. Delete an existing rule before creating a new one.`,
          id: `settings.userRules.addLimitTooltip`,
        },
        { defaultMessage: `Back`, id: `settings.userRules.back` },
        { defaultMessage: `Cancel`, id: `settings.userRules.cancel` },
        {
          defaultMessage: `Default rules`,
          id: `settings.userRules.defaults.title`,
        },
        {
          defaultMessage: `Learn more`,
          id: `settings.userRules.defaults.view`,
        },
        { defaultMessage: `Delete rule`, id: `settings.userRules.delete` },
        {
          defaultMessage: `Delete rule?`,
          id: `settings.userRules.deleteTitle`,
        },
        {
          defaultMessage: `This can’t be undone`,
          id: `settings.userRules.deleteWarning`,
        },
        {
          defaultMessage: `Choose which actions {hasAssistantName, select, true {{assistantName}} other {your {dot}}} can take without asking, and which require approval`,
          id: `settings.userRules.descriptionWithAssistantName.productName`,
        },
        {
          defaultMessage: `Discard edits and reload`,
          id: `settings.userRules.discardAndReload`,
        },
        {
          defaultMessage: `Couldn’t load your rules`,
          id: `settings.userRules.loadError`,
        },
        { defaultMessage: `Loading rules…`, id: `settings.userRules.loading` },
        {
          defaultMessage: `{hasAssistantName, select, true {{assistantName}} other {Your {dot}}} knows when to take action, and when to ask for approval. Add custom rules for more control. {hasAssistantName, select, true {{assistantName}} other {Your {dot}}} will always try to follow these rules, but may make mistakes.`,
          id: `settings.userRules.pageDescriptionWithAssistantName.productName`,
        },
        { defaultMessage: `Permissions`, id: `settings.userRules.permissions` },
        {
          defaultMessage: `{hasAssistantName, select, true {{assistantName}} other {Your {dot}}} respects the permissions you set for installed plugins`,
          id: `settings.userRules.plugins.descriptionWithAssistantName.productName`,
        },
        {
          defaultMessage: `Open Plugins`,
          id: `settings.userRules.plugins.manage`,
        },
        {
          defaultMessage: `Plugin permissions`,
          id: `settings.userRules.plugins.title`,
        },
        { defaultMessage: `Reload rules`, id: `settings.userRules.reload` },
        { defaultMessage: `Try again`, id: `settings.userRules.retry` },
        { defaultMessage: `Custom rules`, id: `settings.userRules.title` },
        {
          defaultMessage: `Custom rules aren’t available for this account`,
          id: `settings.userRules.unavailable`,
        },
        {
          defaultMessage: `{reason, select, invalid {This rule could not be saved. Check that your rules are supported and keep their combined text short.} conflict {Your rules changed elsewhere. Reload the saved rules before making more changes.} other {This change could not be confirmed. Reload the saved rules before trying again.}}`,
          id: `settings.userRules.writeError`,
        },
        {
          defaultMessage: `Let ChatGPT use your chats, Library files, and connected apps to write in your style`,
          id: `writingStyle.settings.description`,
        },
        {
          defaultMessage: `Writing style couldn't be updated. Try again.`,
          id: `writingStyle.settings.error`,
        },
        {
          defaultMessage: `Reference my writing style`,
          id: `writingStyle.settings.label`,
        },
        { defaultMessage: `Retry`, id: `writingStyle.settings.retry` },
        {
          defaultMessage: `Retry updating writing style`,
          id: `writingStyle.settings.retryLabel`,
        },
        {
          defaultMessage: `Checking writing style setting…`,
          id: `writingStyle.settings.saving`,
        },
        { defaultMessage: `Writing`, id: `writingStyle.settings.section` },
      ],
      pets: [
        {
          defaultMessage: `Hot path energy for fast iteration.`,
          id: `settings-search.literal.1c0fd3296fdd`,
        },
        { defaultMessage: `Hoots`, id: `settings-search.literal.2639a1c1f469` },
        { defaultMessage: `Rocky`, id: `settings-search.literal.2f9b6afff1f8` },
        {
          defaultMessage: `A steady rock when the diff gets large.`,
          id: `settings-search.literal.42cbbc10da9b`,
        },
        {
          defaultMessage: `The original Codex companion.`,
          id: `settings-search.literal.576e635ed643`,
        },
        {
          defaultMessage: `A sharp-eyed owl for polished work in a blink.`,
          id: `settings-search.literal.579849e386f0`,
        },
        {
          defaultMessage: `A calm companion for focused workspace days`,
          id: `settings-search.literal.5b506148e43b`,
        },
        {
          defaultMessage: `Quiet signal from the void.`,
          id: `settings-search.literal.69448b42bfc1`,
        },
        { defaultMessage: `BSOD`, id: `settings-search.literal.97a86c553bce` },
        { defaultMessage: `Seedy`, id: `settings-search.literal.a5d1bdb658dd` },
        {
          defaultMessage: `A tiny blue-screen gremlin.`,
          id: `settings-search.literal.b171c26c88eb`,
        },
        {
          defaultMessage: `Null Signal`,
          id: `settings-search.literal.b5fd5a9791d5`,
        },
        { defaultMessage: `Dewey`, id: `settings-search.literal.bb83dd4fa49c` },
        {
          defaultMessage: `Stacky`,
          id: `settings-search.literal.c13362946b08`,
        },
        {
          defaultMessage: `Fireball`,
          id: `settings-search.literal.c428f73a5985`,
        },
        { defaultMessage: `Codex`, id: `settings-search.literal.ea8d04bfa77c` },
        {
          defaultMessage: `A balanced stack for deep work.`,
          id: `settings-search.literal.f2e6ddd6f781`,
        },
        {
          defaultMessage: `Small green shoots for new ideas.`,
          id: `settings-search.literal.f47e0ce888a8`,
        },
        {
          defaultMessage: `Couldn’t complete this action. Please try again`,
          id: `settings.chatGpt.personalization.pet.actionFailed`,
        },
        {
          defaultMessage: `Actions for {petName}`,
          id: `settings.chatGpt.personalization.pet.actions`,
        },
        {
          defaultMessage: `Copy share link`,
          id: `settings.chatGpt.personalization.pet.copy`,
        },
        {
          defaultMessage: `Create a pet with ChatGPT`,
          id: `settings.chatGpt.personalization.pet.create`,
        },
        {
          defaultMessage: `Describe what you want, and ChatGPT will make it for you`,
          id: `settings.chatGpt.personalization.pet.create.description`,
        },
        {
          defaultMessage: `Delete`,
          id: `settings.chatGpt.personalization.pet.delete`,
        },
        {
          defaultMessage: `Download sprite sheet`,
          id: `settings.chatGpt.personalization.pet.download`,
        },
        {
          defaultMessage: `Edit in ChatGPT`,
          id: `settings.chatGpt.personalization.pet.edit.chatgpt`,
        },
        {
          defaultMessage: `Edit manually`,
          id: `settings.chatGpt.personalization.pet.edit.manually`,
        },
        {
          defaultMessage: `Help me modify my pet {petName}.`,
          id: `settings.chatGpt.personalization.pet.edit.prompt`,
        },
        {
          defaultMessage: `Couldn’t load your custom pets`,
          id: `settings.chatGpt.personalization.pet.loadError`,
        },
        {
          defaultMessage: `Loading custom pets…`,
          id: `settings.chatGpt.personalization.pet.loading`,
        },
        {
          defaultMessage: `Do not show pet`,
          id: `settings.chatGpt.personalization.pet.none`,
        },
        {
          defaultMessage: `Pet options`,
          id: `settings.chatGpt.personalization.pet.options`,
        },
        {
          defaultMessage: `Choose your pet`,
          id: `settings.chatGpt.personalization.pet.pickerTitle`,
        },
        {
          defaultMessage: `Refresh`,
          id: `settings.chatGpt.personalization.pet.refresh`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.chatGpt.personalization.pet.retry`,
        },
        {
          defaultMessage: `A steady rock for when the inbox gets out of control`,
          id: `settings.chatGpt.personalization.pet.rocky.description`,
        },
        {
          defaultMessage: `Couldn’t select your pet. Please try again`,
          id: `settings.chatGpt.personalization.pet.selection.error`,
        },
        {
          defaultMessage: `Share`,
          id: `settings.chatGpt.personalization.pet.share`,
        },
        {
          defaultMessage: `This pet’s artwork is unavailable`,
          id: `settings.chatGpt.personalization.pet.unavailable`,
        },
        {
          defaultMessage: `Unshare`,
          id: `settings.chatGpt.personalization.pet.unshare`,
        },
        {
          defaultMessage: `Upload pet`,
          id: `settings.chatGpt.personalization.pet.upload`,
        },
        {
          defaultMessage: `Pets give you quick access to ChatGPT`,
          id: `settings.mini.descriptionWithoutShortcut`,
        },
        {
          defaultMessage: `Pets give you quick access to ChatGPT. Show and focus your pet by pressing {shortcut}`,
          id: `settings.mini.descriptionWithShortcut`,
        },
        { defaultMessage: `Hide mini`, id: `settings.mini.hide` },
        {
          defaultMessage: `The lightweight codex companion`,
          id: `settings.mini.pets.barOnly.description`,
        },
        {
          defaultMessage: `Create pet`,
          id: `settings.mini.pets.create.accessibleLabel`,
        },
        { defaultMessage: `Create pet`, id: `settings.mini.pets.create.title` },
        { defaultMessage: `None`, id: `settings.mini.pets.none.title` },
        { defaultMessage: `My pets`, id: `settings.mini.pets.title` },
        { defaultMessage: `Show mini`, id: `settings.mini.show` },
        {
          defaultMessage: `Select`,
          id: `settings.personalization.avatars.select`,
        },
        {
          defaultMessage: `Selected`,
          id: `settings.personalization.avatars.selected`,
        },
        {
          defaultMessage: `Tuck Away Mini`,
          id: `settings.personalization.mini.tuckAway`,
        },
        {
          defaultMessage: `Wake Mini`,
          id: `settings.personalization.mini.wake`,
        },
        { defaultMessage: `Appearance`, id: `settings.pets.appearance.title` },
        {
          defaultMessage: `Create your own pet`,
          id: `settings.pets.custom.create.label`,
        },
        { defaultMessage: `Create`, id: `settings.pets.custom.create.title` },
        {
          defaultMessage: `Open folder`,
          id: `settings.pets.custom.openFolder`,
        },
        {
          defaultMessage: `Unable to open pet folder`,
          id: `settings.pets.custom.openFolderError`,
        },
        { defaultMessage: `Custom pets`, id: `settings.pets.custom.title` },
        { defaultMessage: `Update`, id: `settings.pets.custom.update` },
        {
          defaultMessage: `Update {petName}`,
          id: `settings.pets.custom.update.accessibleLabel`,
        },
        {
          defaultMessage: `Unable to load custom pets`,
          id: `settings.pets.loadCustomError`,
        },
        {
          defaultMessage: `Loading custom pets…`,
          id: `settings.pets.loadingCustom`,
        },
        {
          defaultMessage: `Mini manages threads and surfaces what needs attention`,
          id: `settings.pets.pickPet.miniDescription`,
        },
        { defaultMessage: `Pick a pet`, id: `settings.pets.pickPet.title` },
        { defaultMessage: `Customize`, id: `settings.pets.preview.customize` },
        {
          defaultMessage: `Customize pet`,
          id: `settings.pets.preview.customize.title`,
        },
        { defaultMessage: `Refresh`, id: `settings.pets.refresh` },
        { defaultMessage: `Pet size`, id: `settings.pets.size` },
        {
          defaultMessage: `Adjust the size of your pet`,
          id: `settings.pets.size.description`,
        },
        { defaultMessage: `Reset`, id: `settings.pets.size.reset` },
        { defaultMessage: `Visibility`, id: `settings.pets.visibility` },
        {
          defaultMessage: `Always visible`,
          id: `settings.pets.visibility.alwaysVisible`,
        },
        {
          defaultMessage: `Keep your Mini on your desktop`,
          id: `settings.pets.visibility.alwaysVisible.description`,
        },
        {
          defaultMessage: `Choose whether your Mini stays on your desktop or appears on demand`,
          id: `settings.pets.visibility.description`,
        },
        {
          defaultMessage: `On demand`,
          id: `settings.pets.visibility.onDemand`,
        },
        {
          defaultMessage: `Show from the menu. Hide when you click away.`,
          id: `settings.pets.visibility.onDemand.descriptionWithoutShortcut`,
        },
        {
          defaultMessage: `Show with {shortcut}. Hide when you click away.`,
          id: `settings.pets.visibility.onDemand.descriptionWithShortcut`,
        },
      ],
      "plugins-settings": [
        { defaultMessage: `Close`, id: `common.close` },
        { defaultMessage: `Plugin actions`, id: `plugins.card.actionsMenu` },
        { defaultMessage: `Install`, id: `plugins.card.connect` },
        {
          defaultMessage: `Copy link`,
          id: `plugins.card.copyShareLinkMenuItem`,
        },
        { defaultMessage: `You`, id: `plugins.card.creator.you` },
        {
          defaultMessage: `Disabled by admin`,
          id: `plugins.card.disabledByAdmin`,
        },
        {
          defaultMessage: `Access is turned off by your admin`,
          id: `plugins.card.disabledInstallTooltip`,
        },
        {
          defaultMessage: `Plugin disabled`,
          id: `plugins.card.disabledStatus`,
        },
        { defaultMessage: `Disable`, id: `plugins.card.disableMenuItem` },
        {
          defaultMessage: `Disable plugin`,
          id: `plugins.card.disableToggleTooltip`,
        },
        { defaultMessage: `Edit`, id: `plugins.card.editMenuItem` },
        { defaultMessage: `Enable`, id: `plugins.card.enableButton` },
        { defaultMessage: `Plugin enabled`, id: `plugins.card.enabledStatus` },
        {
          defaultMessage: `Enable plugin`,
          id: `plugins.card.enableToggleTooltip`,
        },
        { defaultMessage: `Installing`, id: `plugins.card.installing` },
        { defaultMessage: `Install plugin`, id: `plugins.card.installTooltip` },
        { defaultMessage: `Loading`, id: `plugins.card.loading` },
        { defaultMessage: `More actions`, id: `plugins.card.moreActions` },
        { defaultMessage: `Shared by {name}`, id: `plugins.card.sharedBy` },
        { defaultMessage: `Share`, id: `plugins.card.shareMenuItem` },
        {
          defaultMessage: `Toggle plugin enabled state`,
          id: `plugins.card.toggleAria`,
        },
        { defaultMessage: `Try now`, id: `plugins.card.tryItNowMenuItem` },
        {
          defaultMessage: `Unavailable in this context`,
          id: `plugins.card.unavailableInCurrentContext`,
        },
        { defaultMessage: `Uninstall`, id: `plugins.card.uninstallMenuItem` },
        {
          defaultMessage: `You do not have permission to add plugins. Contact your admin to enable Plugin Creator or plugin uploads`,
          id: `plugins.create.addDisabledByAdmin`,
        },
        {
          defaultMessage: `You don’t have permission to use plugins. Contact your workspace admin.`,
          id: `plugins.create.addDisabledByWorkspaceUsePermission`,
        },
        {
          defaultMessage: `You do not have permission to create a plugin via conversation. Contact your admin to enable Plugin Creator`,
          id: `plugins.create.creatorDisabledByAdmin`,
        },
        { defaultMessage: `Create MCP App`, id: `plugins.create.mcpApp` },
        {
          defaultMessage: `Upload plugin archive`,
          id: `plugins.create.uploadArchiveAction`,
        },
        {
          defaultMessage: `Account`,
          id: `plugins.detail.accounts.accountIdentityFallback`,
        },
        {
          defaultMessage: `Actions for {accountName}`,
          id: `plugins.detail.accounts.actions`,
        },
        {
          defaultMessage: `{appName} account`,
          id: `plugins.detail.accounts.appAccountIdentityFallback`,
        },
        { defaultMessage: `Cancel`, id: `plugins.detail.accounts.cancel` },
        {
          defaultMessage: `Connect another account`,
          id: `plugins.detail.accounts.connectAnother`,
        },
        {
          defaultMessage: `Disconnect`,
          id: `plugins.detail.accounts.disconnect`,
        },
        {
          defaultMessage: `Couldn't disconnect account`,
          id: `plugins.detail.accounts.disconnectError`,
        },
        {
          defaultMessage: `Account disconnected`,
          id: `plugins.detail.accounts.disconnectSuccess`,
        },
        {
          defaultMessage: `{userName}'s account`,
          id: `plugins.detail.accounts.holderAccountIdentityFallback`,
        },
        {
          defaultMessage: `Loading connected accounts…`,
          id: `plugins.detail.accounts.loading`,
        },
        {
          defaultMessage: `Couldn't load connected accounts`,
          id: `plugins.detail.accounts.loadingError`,
        },
        { defaultMessage: `Nickname`, id: `plugins.detail.accounts.nickname` },
        {
          defaultMessage: `Add a nickname`,
          id: `plugins.detail.accounts.nicknamePlaceholder`,
        },
        {
          defaultMessage: `Enter an account nickname`,
          id: `plugins.detail.accounts.nicknameRequired`,
        },
        {
          defaultMessage: `Nickname must be 64 characters or fewer`,
          id: `plugins.detail.accounts.nicknameTooLong`,
        },
        {
          defaultMessage: `{connectorName} (no account linked)`,
          id: `plugins.detail.accounts.noAccountIdentity`,
        },
        {
          defaultMessage: `{userName}'s {appName} account`,
          id: `plugins.detail.accounts.personalizedAccountIdentityFallback`,
        },
        {
          defaultMessage: `Reconnect`,
          id: `plugins.detail.accounts.reconnect`,
        },
        {
          defaultMessage: `Reconnect {accountName}`,
          id: `plugins.detail.accounts.reconnectAccount`,
        },
        {
          defaultMessage: `Reconnect your existing account first`,
          id: `plugins.detail.accounts.reconnectFirst`,
        },
        {
          defaultMessage: `To add another account, first reconnect {accountName}`,
          id: `plugins.detail.accounts.reconnectFirstDescription`,
        },
        {
          defaultMessage: `Authentication update required`,
          id: `plugins.detail.accounts.reconnectRequired`,
        },
        {
          defaultMessage: `Account updated, but couldn't refresh accounts`,
          id: `plugins.detail.accounts.refreshError`,
        },
        {
          defaultMessage: `Rename account`,
          id: `plugins.detail.accounts.rename`,
        },
        { defaultMessage: `Try again`, id: `plugins.detail.accounts.retry` },
        { defaultMessage: `Save`, id: `plugins.detail.accounts.save` },
        {
          defaultMessage: `Couldn't rename account`,
          id: `plugins.detail.accounts.saveError`,
        },
        {
          defaultMessage: `Account renamed`,
          id: `plugins.detail.accounts.saveSuccess`,
        },
        {
          defaultMessage: `Select {accountName}`,
          id: `plugins.detail.accounts.selectAccount`,
        },
        {
          defaultMessage: `Government`,
          id: `plugins.detail.accounts.suggestion.government`,
        },
        {
          defaultMessage: `Personal`,
          id: `plugins.detail.accounts.suggestion.personal`,
        },
        {
          defaultMessage: `School`,
          id: `plugins.detail.accounts.suggestion.school`,
        },
        {
          defaultMessage: `Work`,
          id: `plugins.detail.accounts.suggestion.work`,
        },
        {
          defaultMessage: `Connected accounts`,
          id: `plugins.detail.accounts.title`,
        },
        {
          defaultMessage: `Reconnect required`,
          id: `plugins.detail.app.reauthRequired`,
        },
        {
          defaultMessage: `This app is unavailable`,
          id: `plugins.detail.app.unavailable`,
        },
        {
          defaultMessage: `App disconnected`,
          id: `plugins.detail.appDisconnected`,
        },
        {
          defaultMessage: `Couldn't disconnect app`,
          id: `plugins.detail.appDisconnectError`,
        },
        {
          defaultMessage: `App disconnected, but couldn't refresh apps`,
          id: `plugins.detail.appDisconnectRefreshError`,
        },
        {
          defaultMessage: `Couldn't copy share link`,
          id: `plugins.detail.copyShareLinkError`,
        },
        {
          defaultMessage: `{pluginName} | ChatGPT Plugins`,
          id: `plugins.detail.documentTitle`,
        },
        {
          defaultMessage: `ChatGPT Plugins`,
          id: `plugins.detail.documentTitleLoading`,
        },
        {
          defaultMessage: `The Plugin Creator plugin is disabled by your workspace admin`,
          id: `plugins.detail.editDisabledByAdmin`,
        },
        {
          defaultMessage: `Couldn’t set up Plugin Creator. Try again`,
          id: `plugins.detail.editSetupFailed`,
        },
        {
          defaultMessage: `{pluginCreator} Edit {plugin} to`,
          id: `plugins.detail.editWithCreatorPrompt`,
        },
        {
          defaultMessage: `Failed to load plugin`,
          id: `plugins.detail.errorTitle`,
        },
        {
          defaultMessage: `Manage in settings`,
          id: `plugins.detail.hooks.settings`,
        },
        {
          defaultMessage: `Plugins from imported marketplaces can't be shared`,
          id: `plugins.detail.importedExternalMarketplaceShareTooltip`,
        },
        {
          defaultMessage: `This app isn’t enabled for your workspace. Contact your admin to enable it`,
          id: `plugins.detail.includes.appAdminDisabledExplanation`,
        },
        {
          defaultMessage: `Other`,
          id: `plugins.detail.includes.apps.otherCategory`,
        },
        { defaultMessage: `Apps`, id: `plugins.detail.includes.apps.title` },
        {
          defaultMessage: `App setup`,
          id: `plugins.detail.includes.appSetup.title`,
        },
        {
          defaultMessage: `This app isn’t available`,
          id: `plugins.detail.includes.appUnavailableExplanation`,
        },
        {
          defaultMessage: `Disabled by admin`,
          id: `plugins.detail.includes.disabledByAdminBadge`,
        },
        {
          defaultMessage: `Run deterministic scripts during the task lifecycle`,
          id: `plugins.detail.includes.hooks.description`,
        },
        {
          defaultMessage: `{count, plural, one {# hook needs review before it can run} other {# hooks need review before they can run}}`,
          id: `plugins.detail.includes.hooks.needsReview`,
        },
        {
          defaultMessage: `Review`,
          id: `plugins.detail.includes.hooks.review`,
        },
        { defaultMessage: `Hooks`, id: `plugins.detail.includes.hooks.title` },
        {
          defaultMessage: `Trust all`,
          id: `plugins.detail.includes.hooks.trustAll`,
        },
        {
          defaultMessage: `Loading plugin details…`,
          id: `plugins.detail.includes.loading`,
        },
        {
          defaultMessage: `MCP servers`,
          id: `plugins.detail.includes.mcpServers.title`,
        },
        {
          defaultMessage: `This app can’t be used while the plugin is disabled`,
          id: `plugins.detail.includes.pluginDisabledExplanation`,
        },
        {
          defaultMessage: `{hasNames, select, true {See {itemNames}{remainingCount, plural, =0 {} other {, and # more}}} other {Show {count, number} more}}`,
          id: `plugins.detail.includes.showMore`,
        },
        {
          defaultMessage: `Skills`,
          id: `plugins.detail.includes.skills.title`,
        },
        { defaultMessage: `Information`, id: `plugins.detail.information` },
        {
          defaultMessage: `Capabilities`,
          id: `plugins.detail.information.capabilities`,
        },
        {
          defaultMessage: `Show less`,
          id: `plugins.detail.information.capabilities.showLess`,
        },
        {
          defaultMessage: `Show more`,
          id: `plugins.detail.information.capabilities.showMore`,
        },
        {
          defaultMessage: `Category`,
          id: `plugins.detail.information.category`,
        },
        {
          defaultMessage: `Developer`,
          id: `plugins.detail.information.developer`,
        },
        {
          defaultMessage: `Privacy Policy`,
          id: `plugins.detail.information.privacyPolicy`,
        },
        {
          defaultMessage: `Terms of Service`,
          id: `plugins.detail.information.termsOfService`,
        },
        {
          defaultMessage: `Unavailable`,
          id: `plugins.detail.information.unavailable`,
        },
        { defaultMessage: `Version`, id: `plugins.detail.information.version` },
        { defaultMessage: `Website`, id: `plugins.detail.information.website` },
        {
          defaultMessage: `Note on Google apps: This plugin may contain one or more Google apps, as listed above. Any data synced from these apps may be used to provide you with relevant and personalized information. We do not train generalized models on this data or derivations of it, except those submitted in feedback or included in ChatGPT’s response. You can delete your conversations, which will also delete any app data used in those conversations. <learnMoreLink>Learn more</learnMoreLink>`,
          id: `plugins.detail.legalNotice.googleApps`,
        },
        {
          defaultMessage: `This plugin may contain one or more apps, as listed above. When connected to an app, ChatGPT may share relevant chats and memories with the app to help provide context for your requests. An app’s use of this data is subject to their terms and privacy policy, which can be found on the app’s page. If you have <memoryLink>Memory</memoryLink> enabled, data from the app may be used to proactively provide helpful information or suggestions. ChatGPT always respects your training data preferences, including for data from connected apps. Use of apps may come with <elevatedRiskLink>elevated risk</elevatedRiskLink>. You can manage your preferences or disconnect from apps anytime in your settings. <learnMoreLink>Learn more</learnMoreLink>`,
          id: `plugins.detail.legalNotice.multipleApps`,
        },
        {
          defaultMessage: `When connected to {pluginName}, ChatGPT may share relevant chats and memories with this app to help provide context for your requests. {pluginName}’s use of this data is subject to their <termsLink>terms</termsLink> and <privacyPolicyLink>privacy policy</privacyPolicyLink>. If you have <memoryLink>Memory</memoryLink> enabled, data from the app may be used to proactively provide helpful information or suggestions. ChatGPT always respects your training data preferences, including for data from connected apps. Use of apps may come with <elevatedRiskLink>elevated risk</elevatedRiskLink>. You can manage your preferences or disconnect from apps anytime in your settings. <learnMoreLink>Learn more</learnMoreLink>`,
          id: `plugins.detail.legalNotice.singleApp`,
        },
        {
          defaultMessage: `Couldn't load plugin sharing`,
          id: `plugins.detail.loadSharingError`,
        },
        {
          defaultMessage: `Disable MCP server`,
          id: `plugins.detail.mcp.disable`,
        },
        {
          defaultMessage: `Enable MCP server`,
          id: `plugins.detail.mcp.enable`,
        },
        {
          defaultMessage: `Open MCP settings`,
          id: `plugins.detail.mcp.settings`,
        },
        {
          defaultMessage: `Set up in MCP settings`,
          id: `plugins.detail.mcp.setup`,
        },
        {
          defaultMessage: `Toggle MCP server enabled state`,
          id: `plugins.detail.mcp.toggleAria`,
        },
        { defaultMessage: `Plugin not found`, id: `plugins.detail.missing` },
        {
          defaultMessage: `This plugin could not be loaded from its marketplace entry.`,
          id: `plugins.detail.missingDescription`,
        },
        {
          defaultMessage: `This plugin is not available in your current plugin marketplaces`,
          id: `plugins.detail.missingFromCurrentMarketplaces`,
        },
        { defaultMessage: `Plugin`, id: `plugins.detail.pageTitleFallback` },
        { defaultMessage: `Scheduled`, id: `plugins.detail.scheduledTasks` },
        {
          defaultMessage: `Custom schedule`,
          id: `plugins.detail.scheduledTasks.customSchedule`,
        },
        { defaultMessage: `Plugin sections`, id: `plugins.detail.sectionsNav` },
        { defaultMessage: `Open settings`, id: `plugins.detail.settings.open` },
        { defaultMessage: `Settings`, id: `plugins.detail.settings.title` },
        { defaultMessage: `Setup`, id: `plugins.detail.setup` },
        {
          defaultMessage: `Open`,
          id: `plugins.detail.setup.openBrowserExtension`,
        },
        { defaultMessage: `Share`, id: `plugins.detail.share` },
        {
          defaultMessage: `Only plugins you created can be shared`,
          id: `plugins.detail.shareCreatedPluginsOnlyTooltip`,
        },
        {
          defaultMessage: `Only those invited`,
          id: `plugins.detail.shareInvitedTooltip`,
        },
        { defaultMessage: `Copy link`, id: `plugins.detail.shareLink` },
        {
          defaultMessage: `Sharing can only be edited when you have a local copy`,
          id: `plugins.detail.shareLocalCopyRequiredTooltip`,
        },
        {
          defaultMessage: `Not shared`,
          id: `plugins.detail.shareNotSharedTooltip`,
        },
        { defaultMessage: `Shared`, id: `plugins.detail.shareSharedTooltip` },
        {
          defaultMessage: `Anyone at workspace with the link`,
          id: `plugins.detail.shareWorkspaceTooltip`,
        },
        {
          defaultMessage: `This skill can’t be viewed because the plugin is disabled by your workspace admin`,
          id: `plugins.detail.skills.disabledByAdmin`,
        },
        {
          defaultMessage: `This skill can’t be viewed because the plugin is unavailable`,
          id: `plugins.detail.skills.pluginUnavailable`,
        },
        {
          defaultMessage: `Workspace admin setup`,
          id: `plugins.detail.template.adminSetup`,
        },
        {
          defaultMessage: `Open configured app`,
          id: `plugins.detail.template.openConfiguredApp`,
        },
        {
          defaultMessage: `Unavailable`,
          id: `plugins.detail.template.unavailable`,
        },
        {
          defaultMessage: `Couldn't update shared version`,
          id: `plugins.detail.updateSharedVersionError`,
        },
        {
          defaultMessage: `Shared version updated`,
          id: `plugins.detail.updateSharedVersionSuccess`,
        },
        {
          defaultMessage: `Couldn't update plugin sharing`,
          id: `plugins.detail.updateSharingError`,
        },
        {
          defaultMessage: `Not available on your plan`,
          id: `plugins.disabledReason.planNotEligible`,
        },
        {
          defaultMessage: `Required app unavailable`,
          id: `plugins.disabledReason.requiredAppUnavailable`,
        },
        { defaultMessage: `Unavailable`, id: `plugins.disabledReason.unknown` },
        {
          defaultMessage: `App unavailable`,
          id: `plugins.install.connectorUnavailable`,
        },
        {
          defaultMessage: `Disabled by admin`,
          id: `plugins.install.disabledByAdmin`,
        },
        {
          defaultMessage: `Installed by admin`,
          id: `plugins.installedByDefault.actionLabel`,
        },
        {
          defaultMessage: `Couldn't copy share link`,
          id: `plugins.manage.copyShareLinkError`,
        },
        {
          defaultMessage: `Couldn't load plugin sharing`,
          id: `plugins.manage.loadSharingError`,
        },
        {
          defaultMessage: `Couldn't update shared version`,
          id: `plugins.manage.updateSharedVersionError`,
        },
        {
          defaultMessage: `Shared version updated`,
          id: `plugins.manage.updateSharedVersionSuccess`,
        },
        {
          defaultMessage: `Couldn't update plugin sharing`,
          id: `plugins.manage.updateSharingError`,
        },
        {
          defaultMessage: `Failed to load plugins`,
          id: `plugins.page.loadError.title`,
        },
        { defaultMessage: `Loading plugins…`, id: `plugins.page.loading` },
        { defaultMessage: `Skill`, id: `plugins.skillDetails.skill.heading` },
        {
          defaultMessage: `Add MCP server`,
          id: `settings.mcp.addServerFromPluginsMenu`,
        },
        {
          defaultMessage: `Browse directory`,
          id: `settings.section.plugins-settings.browseDirectory`,
        },
        {
          defaultMessage: `Manage plugins, skills, and MCPs`,
          id: `settings.section.plugins-settings.subtitle`,
        },
        { defaultMessage: `Page actions`, id: `skills.appsPage.actionsMenu` },
        { defaultMessage: `Add`, id: `skills.appsPage.add` },
        {
          defaultMessage: `Add a marketplace`,
          id: `skills.appsPage.addMarketplace`,
        },
        {
          defaultMessage: `Cancel`,
          id: `skills.appsPage.addMarketplace.cancel`,
        },
        {
          defaultMessage: `Failed to add marketplace`,
          id: `skills.appsPage.addMarketplace.failed`,
        },
        {
          defaultMessage: `Add plugin marketplace`,
          id: `skills.appsPage.addMarketplace.header`,
        },
        {
          defaultMessage: `Git ref`,
          id: `skills.appsPage.addMarketplace.refLabel`,
        },
        {
          defaultMessage: `main`,
          id: `skills.appsPage.addMarketplace.refPlaceholder`,
        },
        {
          defaultMessage: `Source`,
          id: `skills.appsPage.addMarketplace.sourceLabel`,
        },
        {
          defaultMessage: `openai/plugins or git@github.com:org/repo.git`,
          id: `skills.appsPage.addMarketplace.sourcePlaceholder`,
        },
        {
          defaultMessage: `Enter a marketplace source`,
          id: `skills.appsPage.addMarketplace.sourceRequired`,
        },
        {
          defaultMessage: `Sparse paths`,
          id: `skills.appsPage.addMarketplace.sparsePathsLabel`,
        },
        {
          defaultMessage: `plugins/codex`,
          id: `skills.appsPage.addMarketplace.sparsePathsPlaceholder`,
        },
        {
          defaultMessage: `Add marketplace`,
          id: `skills.appsPage.addMarketplace.submit`,
        },
        {
          defaultMessage: `Add from a GitHub repo, Git URL, or local folder. <link>Learn more</link>`,
          id: `skills.appsPage.addMarketplace.subtitle`,
        },
        {
          defaultMessage: `Add plugin marketplace`,
          id: `skills.appsPage.addMarketplace.title`,
        },
        { defaultMessage: `Connect`, id: `skills.appsPage.apps.connect` },
        { defaultMessage: `Connected`, id: `skills.appsPage.apps.connected` },
        {
          defaultMessage: `Connected to {email}`,
          id: `skills.appsPage.apps.connectedTo`,
        },
        {
          defaultMessage: `Continue connecting app`,
          id: `skills.appsPage.apps.connecting`,
        },
        {
          defaultMessage: `App disabled`,
          id: `skills.appsPage.apps.disabledStatus`,
        },
        {
          defaultMessage: `Disable app`,
          id: `skills.appsPage.apps.disableToggle`,
        },
        { defaultMessage: `Disconnect`, id: `skills.appsPage.apps.disconnect` },
        {
          defaultMessage: `Disconnecting…`,
          id: `skills.appsPage.apps.disconnecting`,
        },
        {
          defaultMessage: `App enabled`,
          id: `skills.appsPage.apps.enabledStatus`,
        },
        {
          defaultMessage: `Enable app`,
          id: `skills.appsPage.apps.enableToggle`,
        },
        {
          defaultMessage: `Enable app`,
          id: `skills.appsPage.apps.enableToggleTooltip`,
        },
        {
          defaultMessage: `Loading project settings…`,
          id: `skills.appsPage.apps.loadingProjectSettings`,
        },
        {
          defaultMessage: `No description`,
          id: `skills.appsPage.apps.noDescription`,
        },
        { defaultMessage: `Reconnect`, id: `skills.appsPage.apps.reconnect` },
        {
          defaultMessage: `Retry loading connection options`,
          id: `skills.appsPage.apps.retryConnectionOptions`,
        },
        {
          defaultMessage: `This app is disabled`,
          id: `skills.appsPage.apps.unattributedDisablement`,
        },
        { defaultMessage: `Manage`, id: `skills.appsPage.breadcrumb.manage` },
        { defaultMessage: `Plugins`, id: `skills.appsPage.breadcrumb.root` },
        {
          defaultMessage: `{count, plural, one {# more connected plugin} other {# more connected plugins}}`,
          id: `skills.appsPage.connectedPlugins.overflowAriaLabel`,
        },
        {
          defaultMessage: `{count} more`,
          id: `skills.appsPage.connectedPlugins.overflowLabel`,
        },
        { defaultMessage: `Create plugin`, id: `skills.appsPage.createPlugin` },
        { defaultMessage: `Create skill`, id: `skills.appsPage.createSkill` },
        {
          defaultMessage: `No installed apps`,
          id: `skills.appsPage.empty.installedApps`,
        },
        {
          defaultMessage: `No marketplaces found`,
          id: `skills.appsPage.empty.marketplace`,
        },
        {
          defaultMessage: `No plugins found`,
          id: `skills.appsPage.empty.plugins`,
        },
        {
          defaultMessage: `ChatGPT`,
          id: `skills.appsPage.hostDropdown.chatgpt`,
        },
        { defaultMessage: `Local`, id: `skills.appsPage.hostDropdown.local` },
        { defaultMessage: `Host`, id: `skills.appsPage.hostDropdown.title` },
        { defaultMessage: `Manage`, id: `skills.appsPage.managePlugins` },
        { defaultMessage: `Apps`, id: `skills.appsPage.manageTab.apps` },
        {
          defaultMessage: `Marketplace`,
          id: `skills.appsPage.manageTab.marketplace`,
        },
        { defaultMessage: `MCPs`, id: `skills.appsPage.manageTab.mcps` },
        { defaultMessage: `Plugins`, id: `skills.appsPage.manageTab.plugins` },
        { defaultMessage: `Skills`, id: `skills.appsPage.manageTab.skills` },
        {
          defaultMessage: `Manage extensions`,
          id: `skills.appsPage.manageTabs.ariaLabel`,
        },
        {
          defaultMessage: `Retry`,
          id: `skills.appsPage.marketplace.loadError.retry`,
        },
        {
          defaultMessage: `Unable to load marketplaces`,
          id: `skills.appsPage.marketplace.loadError.title`,
        },
        {
          defaultMessage: `Loading marketplaces…`,
          id: `skills.appsPage.marketplace.loading`,
        },
        {
          defaultMessage: `{count, plural, one {# more marketplace could not be loaded} other {# more marketplaces could not be loaded}}`,
          id: `skills.appsPage.marketplace.partialLoadError.more`,
        },
        {
          defaultMessage: `Retry`,
          id: `skills.appsPage.marketplace.partialLoadError.retry`,
        },
        {
          defaultMessage: `Some marketplaces could not be loaded`,
          id: `skills.appsPage.marketplace.partialLoadError.title`,
        },
        {
          defaultMessage: `{count, plural, one {# plugin} other {# plugins}}`,
          id: `skills.appsPage.marketplace.pluginCount`,
        },
        {
          defaultMessage: `Remove marketplace`,
          id: `skills.appsPage.marketplace.remove`,
        },
        {
          defaultMessage: `Remove marketplace`,
          id: `skills.appsPage.marketplace.remove.ariaLabel`,
        },
        {
          defaultMessage: `Built-in marketplaces cannot be removed`,
          id: `skills.appsPage.marketplace.remove.builtInDisabled`,
        },
        {
          defaultMessage: `Only configured marketplaces can be removed`,
          id: `skills.appsPage.marketplace.remove.configuredDisabled`,
        },
        {
          defaultMessage: `Upgrade marketplace`,
          id: `skills.appsPage.marketplace.upgrade`,
        },
        {
          defaultMessage: `Upgrade marketplace`,
          id: `skills.appsPage.marketplace.upgrade.ariaLabel`,
        },
        {
          defaultMessage: `Built-in marketplaces update automatically`,
          id: `skills.appsPage.marketplace.upgrade.builtInDisabled`,
        },
        {
          defaultMessage: `Upgrade`,
          id: `skills.appsPage.marketplace.upgrade.button`,
        },
        {
          defaultMessage: `Only Git marketplaces can be upgraded`,
          id: `skills.appsPage.marketplace.upgrade.localDisabled`,
        },
        {
          defaultMessage: `Upgrade`,
          id: `skills.appsPage.marketplace.upgradeAll`,
        },
        {
          defaultMessage: `Upgrade all marketplaces`,
          id: `skills.appsPage.marketplace.upgradeAll.tooltip`,
        },
        {
          defaultMessage: `Choose another host to browse and manage plugins`,
          id: `skills.appsPage.pluginsUnsupportedHost.description`,
        },
        {
          defaultMessage: `Plugins are not available for this host`,
          id: `skills.appsPage.pluginsUnsupportedHost.title`,
        },
        { defaultMessage: `Record a skill`, id: `skills.appsPage.recordSkill` },
        { defaultMessage: `Search apps`, id: `skills.appsPage.search.apps` },
        {
          defaultMessage: `Search apps`,
          id: `skills.appsPage.search.apps.label`,
        },
        {
          defaultMessage: `Search marketplaces`,
          id: `skills.appsPage.search.marketplace`,
        },
        {
          defaultMessage: `Search marketplaces`,
          id: `skills.appsPage.search.marketplace.label`,
        },
        {
          defaultMessage: `Search MCP servers`,
          id: `skills.appsPage.search.mcps`,
        },
        {
          defaultMessage: `Search MCP servers`,
          id: `skills.appsPage.search.mcps.label`,
        },
        {
          defaultMessage: `Search plugins`,
          id: `skills.appsPage.search.plugins`,
        },
        {
          defaultMessage: `Search plugins`,
          id: `skills.appsPage.search.plugins.label`,
        },
        {
          defaultMessage: `Search skills`,
          id: `skills.appsPage.search.skills`,
        },
        {
          defaultMessage: `Search skills`,
          id: `skills.appsPage.search.skills.label`,
        },
        {
          defaultMessage: `Installed`,
          id: `skills.appsPage.section.connected`,
        },
        {
          defaultMessage: `Recommended`,
          id: `skills.appsPage.section.discover`,
        },
        {
          defaultMessage: `My Apps`,
          id: `skills.appsPage.section.installedApps`,
        },
        {
          defaultMessage: `My MCPs`,
          id: `skills.appsPage.section.installedMcps`,
        },
        {
          defaultMessage: `My Skills`,
          id: `skills.appsPage.section.installedSkills`,
        },
        {
          defaultMessage: `Marketplaces`,
          id: `skills.appsPage.section.marketplaces`,
        },
        {
          defaultMessage: `Recommended`,
          id: `skills.appsPage.section.recommendedSkills`,
        },
        {
          defaultMessage: `Disable app`,
          id: `skills.appsPage.toolsDialog.disableApp`,
        },
        {
          defaultMessage: `Disabled`,
          id: `skills.appsPage.toolsDialog.disabledBadge`,
        },
        {
          defaultMessage: `No tools available for this app.`,
          id: `skills.appsPage.toolsDialog.empty`,
        },
        {
          defaultMessage: `Enable app`,
          id: `skills.appsPage.toolsDialog.enableApp`,
        },
        {
          defaultMessage: `Unable to load tools for this app.`,
          id: `skills.appsPage.toolsDialog.error`,
        },
        { defaultMessage: `Events`, id: `skills.appsPage.toolsDialog.events` },
        {
          defaultMessage: `Loading tools…`,
          id: `skills.appsPage.toolsDialog.loading`,
        },
        {
          defaultMessage: `Loading project settings…`,
          id: `skills.appsPage.toolsDialog.loadingProjectSettings`,
        },
        {
          defaultMessage: `Tools for this app`,
          id: `skills.appsPage.toolsDialog.subtitle`,
        },
        {
          defaultMessage: `Tools and events for this app`,
          id: `skills.appsPage.toolsDialog.subtitleWithEvents`,
        },
        {
          defaultMessage: `The {appName} app contains {totalActions} tools ({actionTypes})`,
          id: `skills.appsPage.toolsDialog.summary`,
        },
        {
          defaultMessage: `Try now`,
          id: `skills.appsPage.toolsDialog.tryInChat`,
        },
        {
          defaultMessage: `Enable and connect this app to try it now`,
          id: `skills.appsPage.toolsDialog.tryInChatDisabled`,
        },
        {
          defaultMessage: `This app is disabled`,
          id: `skills.appsPage.toolsDialog.unattributedDisablement`,
        },
        { defaultMessage: `Skill actions`, id: `skills.card.actionsMenu` },
        {
          defaultMessage: `Copied SKILL.md`,
          id: `skills.card.copiedSkillMarkdown`,
        },
        {
          defaultMessage: `Copy Markdown`,
          id: `skills.card.copySkillMarkdown`,
        },
        { defaultMessage: `Details`, id: `skills.card.details` },
        { defaultMessage: `Disabled`, id: `skills.card.disabledBadge` },
        { defaultMessage: `Skill disabled`, id: `skills.card.disabledStatus` },
        { defaultMessage: `Disable`, id: `skills.card.disableMenuItem` },
        { defaultMessage: `Disable skill`, id: `skills.card.disableSkill` },
        {
          defaultMessage: `{skillName} skill disabled`,
          id: `skills.card.disableSuccess`,
        },
        { defaultMessage: `Enable`, id: `skills.card.enableButton` },
        { defaultMessage: `Skill enabled`, id: `skills.card.enabledStatus` },
        { defaultMessage: `Enable skill`, id: `skills.card.enableSkill` },
        {
          defaultMessage: `{skillName} skill enabled`,
          id: `skills.card.enableSuccess`,
        },
        { defaultMessage: `More actions`, id: `skills.card.moreActions` },
        { defaultMessage: `Open`, id: `skills.card.open` },
        {
          defaultMessage: `Failed to uninstall skill`,
          id: `skills.card.removeFailed`,
        },
        {
          defaultMessage: `{skillName} skill uninstalled`,
          id: `skills.card.removeSuccess`,
        },
        {
          defaultMessage: `Reveal in File Explorer`,
          id: `skills.card.revealInFileExplorer`,
        },
        {
          defaultMessage: `Reveal in File Manager`,
          id: `skills.card.revealInFileManager`,
        },
        {
          defaultMessage: `Reveal in Finder`,
          id: `skills.card.revealInFinder`,
        },
        {
          defaultMessage: `Failed to update skill`,
          id: `skills.card.toggleEnabledError`,
        },
        { defaultMessage: `Try now`, id: `skills.card.try` },
        { defaultMessage: `Uninstall`, id: `skills.card.uninstall` },
        { defaultMessage: `Uninstall`, id: `skills.card.uninstallMenuItem` },
        { defaultMessage: `Uninstall skill`, id: `skills.card.uninstallSkill` },
        {
          defaultMessage: `Failed to refresh skills and apps`,
          id: `skills.page.refreshFailed`,
        },
        { defaultMessage: `Refresh`, id: `skills.page.refreshSkills` },
        {
          defaultMessage: `Refresh to use new skill(s)`,
          id: `skills.page.refreshSkillsToUseNew`,
        },
        { defaultMessage: `Admin`, id: `skills.scope.admin` },
        {
          defaultMessage: `Admin installed`,
          id: `skills.scope.adminInstalled`,
        },
        { defaultMessage: `System`, id: `skills.scope.builtIn` },
        { defaultMessage: `Personal`, id: `skills.scope.personal` },
        { defaultMessage: `Repo`, id: `skills.scope.repo` },
        { defaultMessage: `System`, id: `skills.scope.system` },
        { defaultMessage: `Team`, id: `skills.scope.team` },
        { defaultMessage: `User`, id: `skills.scope.user` },
      ],
      profile: [
        {
          defaultMessage: `Longest task`,
          id: `chatgpt.profile.v2.stats.longest_task.label`,
        },
        { defaultMessage: `Invite`, id: `codex.profile.invite` },
        {
          defaultMessage: `Invite a coworker`,
          id: `codex.profile.inviteCoworker`,
        },
        { defaultMessage: `Invite a friend`, id: `codex.profile.inviteFriend` },
        {
          defaultMessage: `High`,
          id: `composer.mode.local.reasoning.high.label`,
        },
        {
          defaultMessage: `Light`,
          id: `composer.mode.local.reasoning.low.label.v2`,
        },
        {
          defaultMessage: `Max`,
          id: `composer.mode.local.reasoning.max.label`,
        },
        {
          defaultMessage: `Medium`,
          id: `composer.mode.local.reasoning.medium.label`,
        },
        {
          defaultMessage: `Minimal`,
          id: `composer.mode.local.reasoning.minimal.label`,
        },
        {
          defaultMessage: `None`,
          id: `composer.mode.local.reasoning.none.label`,
        },
        {
          defaultMessage: `Persistent`,
          id: `composer.mode.local.reasoning.persistent.label`,
        },
        {
          defaultMessage: `Ultra`,
          id: `composer.mode.local.reasoning.ultra.label`,
        },
        {
          defaultMessage: `Extra High`,
          id: `composer.mode.local.reasoning.xhigh.label`,
        },
        { defaultMessage: `Codex activity`, id: `profile.activity.ariaLabel` },
        {
          defaultMessage: `Fast Mode`,
          id: `profile.activity.features.fastMode`,
        },
        {
          defaultMessage: `How often you use /fast mode`,
          id: `profile.activity.features.fastModeTooltip`,
        },
        {
          defaultMessage: `Most used reasoning`,
          id: `profile.activity.features.mostUsedReasoning`,
        },
        { defaultMessage: `None`, id: `profile.activity.features.none` },
        { defaultMessage: `Not used`, id: `profile.activity.features.notUsed` },
        {
          defaultMessage: `Your most used reasoning effort`,
          id: `profile.activity.features.reasoningEffortTooltip`,
        },
        {
          defaultMessage: `Skills explored`,
          id: `profile.activity.features.skillsExplored`,
        },
        {
          defaultMessage: `The number of unique skills you've used`,
          id: `profile.activity.features.skillsExploredTooltip`,
        },
        {
          defaultMessage: `Total skills used`,
          id: `profile.activity.features.totalSkillsUsed`,
        },
        {
          defaultMessage: `Total times Codex used a skill`,
          id: `profile.activity.features.totalSkillsUsedTooltip`,
        },
        {
          defaultMessage: `Total chats`,
          id: `profile.activity.features.totalThreads`,
        },
        {
          defaultMessage: `Total unique conversations with Codex`,
          id: `profile.activity.features.totalThreadsTooltip`,
        },
        {
          defaultMessage: `Activity insights`,
          id: `profile.activity.insights.title`,
        },
        { defaultMessage: `Browse`, id: `profile.activity.plugins.browse` },
        {
          defaultMessage: `No plugins used yet ·`,
          id: `profile.activity.plugins.empty`,
        },
        {
          defaultMessage: `{runs, plural, one {# run} other {# runs}}`,
          id: `profile.activity.plugins.runs`,
        },
        {
          defaultMessage: `Most used plugins`,
          id: `profile.activity.plugins.title`,
        },
        {
          defaultMessage: `Plugin activity unavailable`,
          id: `profile.activity.plugins.unavailable`,
        },
        {
          defaultMessage: `Activity insights unavailable`,
          id: `profile.activity.unavailable`,
        },
        {
          defaultMessage: `{count, number}/{limit, number} characters`,
          id: `profile.bioCharacterCount`,
        },
        { defaultMessage: `Bio`, id: `profile.bioInputLabel` },
        {
          defaultMessage: `Unable to update display name`,
          id: `profile.displayNameUpdateError`,
        },
        {
          defaultMessage: `A little about you`,
          id: `profile.edit.bioPlaceholder`,
        },
        { defaultMessage: `Choose pet`, id: `profile.edit.choosePet` },
        {
          defaultMessage: `Display options`,
          id: `profile.edit.displayOptions`,
        },
        { defaultMessage: `Loading pets…`, id: `profile.edit.loadingPets` },
        { defaultMessage: `Pet`, id: `profile.edit.pet` },
        { defaultMessage: `Photo`, id: `profile.edit.photo` },
        {
          defaultMessage: `Couldn't load pets. Try again`,
          id: `profile.edit.retryPets`,
        },
        {
          defaultMessage: `Blossom photo shape`,
          id: `profile.edit.shape.blossom`,
        },
        {
          defaultMessage: `Circle photo shape`,
          id: `profile.edit.shape.circle`,
        },
        { defaultMessage: `Oval photo shape`, id: `profile.edit.shape.oval` },
        {
          defaultMessage: `Scalloped photo shape`,
          id: `profile.edit.shape.scalloped`,
        },
        {
          defaultMessage: `Rounded square photo shape`,
          id: `profile.edit.shape.square`,
        },
        {
          defaultMessage: `Choose which sections are visible to others`,
          id: `profile.edit.sharedDisplayOptions.description`,
        },
        {
          defaultMessage: `Choose which sections are visible to others when you share your profile`,
          id: `profile.edit.sharedDisplayOptions.privateDescription`,
        },
        {
          defaultMessage: `What others see`,
          id: `profile.edit.sharedDisplayOptions.title`,
        },
        {
          defaultMessage: `Show activity graph`,
          id: `profile.edit.showActivityGraph`,
        },
        { defaultMessage: `Show insights`, id: `profile.edit.showInsights` },
        { defaultMessage: `Show your pet`, id: `profile.edit.showPet` },
        {
          defaultMessage: `Show top plugins`,
          id: `profile.edit.showTopPlugins`,
        },
        {
          defaultMessage: `Show usage statistics`,
          id: `profile.edit.showUsageStatistics`,
        },
        {
          defaultMessage: `Profile sticker placement`,
          id: `profile.edit.stickerCanvas`,
        },
        { defaultMessage: `Stickers`, id: `profile.edit.stickers` },
        {
          defaultMessage: `Internal only`,
          id: `profile.edit.stickers.internalOnly`,
        },
        { defaultMessage: `Upload photo`, id: `profile.edit.uploadPhoto` },
        { defaultMessage: `Edit`, id: `profile.editProfile` },
        { defaultMessage: `Cancel`, id: `profile.editProfileCancel` },
        {
          defaultMessage: `Update your profile picture and display name`,
          id: `profile.editProfileDescriptionWithoutUsername`,
        },
        { defaultMessage: `Edit profile`, id: `profile.editProfileLabel` },
        { defaultMessage: `Save`, id: `profile.editProfileSave` },
        { defaultMessage: `Edit profile`, id: `profile.editProfileTitle` },
        {
          defaultMessage: `We’re having trouble loading your profile. Please try again later.`,
          id: `profile.fetchError`,
        },
        {
          defaultMessage: `[Employee only] Error: {details}`,
          id: `profile.fetchErrorDetail`,
        },
        { defaultMessage: `Profile`, id: `profile.header` },
        { defaultMessage: `ChatGPT user`, id: `profile.nameFallback` },
        { defaultMessage: `Display name`, id: `profile.nameInputLabel` },
        {
          defaultMessage: `Profile not found or private`,
          id: `profile.notFound`,
        },
        {
          defaultMessage: `{displayName} (@{username}) | ChatGPT`,
          id: `profile.page.documentTitle`,
        },
        {
          defaultMessage: `This Personal profile couldn’t be loaded`,
          id: `profile.personalFetchError`,
        },
        { defaultMessage: `Cancel`, id: `profile.photoCrop.cancel` },
        {
          defaultMessage: `Drag the image to reposition it, and adjust zoom with the slider`,
          id: `profile.photoCrop.description`,
        },
        {
          defaultMessage: `Unable to process the profile picture`,
          id: `profile.photoCrop.error`,
        },
        { defaultMessage: `Save`, id: `profile.photoCrop.save` },
        { defaultMessage: `Adjust your image`, id: `profile.photoCrop.title` },
        { defaultMessage: `Zoom in`, id: `profile.photoCrop.zoomIn` },
        {
          defaultMessage: `Zoom profile picture`,
          id: `profile.photoCrop.zoomLabel`,
        },
        { defaultMessage: `Zoom out`, id: `profile.photoCrop.zoomOut` },
        {
          defaultMessage: `Change profile picture`,
          id: `profile.photoInputLabel`,
        },
        {
          defaultMessage: `Unable to update profile picture`,
          id: `profile.photoUpdateError`,
        },
        { defaultMessage: `Preview`, id: `profile.preview` },
        { defaultMessage: `Exit preview`, id: `profile.preview.exit` },
        {
          defaultMessage: `Previewing as a public visitor`,
          id: `profile.preview.publicViewer`,
        },
        {
          defaultMessage: `Viewing as a workspace member`,
          id: `profile.preview.workspaceViewer`,
        },
        { defaultMessage: `Private`, id: `profile.private` },
        { defaultMessage: `Only visible to you`, id: `profile.privateTooltip` },
        { defaultMessage: `Retry`, id: `profile.retry` },
        { defaultMessage: `Copied image`, id: `profile.shareCard.copySuccess` },
        {
          defaultMessage: `Could not create profile card`,
          id: `profile.shareCard.createError`,
        },
        {
          defaultMessage: `Check out my Codex activity`,
          id: `profile.shareCard.draftText`,
        },
        {
          defaultMessage: `Close share preview`,
          id: `profile.shareCard.preview.close`,
        },
        {
          defaultMessage: `Copy image`,
          id: `profile.shareCard.preview.copyImage`,
        },
        {
          defaultMessage: `Preview your profile share card before sharing or saving it`,
          id: `profile.shareCard.preview.description`,
        },
        {
          defaultMessage: `Dismiss share instructions`,
          id: `profile.shareCard.preview.dismissShareInstructions`,
        },
        {
          defaultMessage: `Share your activity`,
          id: `profile.shareCard.preview.heading`,
        },
        {
          defaultMessage: `Hide pet`,
          id: `profile.shareCard.preview.hidePetLabel`,
        },
        {
          defaultMessage: `Profile share card preview`,
          id: `profile.shareCard.preview.imageAlt`,
        },
        {
          defaultMessage: `LinkedIn`,
          id: `profile.shareCard.preview.linkedin`,
        },
        {
          defaultMessage: `Creating image…`,
          id: `profile.shareCard.preview.loading`,
        },
        {
          defaultMessage: `Creating profile share card`,
          id: `profile.shareCard.preview.loadingLabel`,
        },
        {
          defaultMessage: `Next custom pet`,
          id: `profile.shareCard.preview.nextPet`,
        },
        {
          defaultMessage: `Open {platformName} composer`,
          id: `profile.shareCard.preview.openSocialComposer`,
        },
        {
          defaultMessage: `Paste image into the post`,
          id: `profile.shareCard.preview.pasteImage`,
        },
        { defaultMessage: `Hidden`, id: `profile.shareCard.preview.petHidden` },
        {
          defaultMessage: `{petPosition} / {petCount}`,
          id: `profile.shareCard.preview.petPosition`,
        },
        {
          defaultMessage: `Custom pet`,
          id: `profile.shareCard.preview.petSwitcher`,
        },
        {
          defaultMessage: `Previous custom pet`,
          id: `profile.shareCard.preview.previousPet`,
        },
        { defaultMessage: `Reddit`, id: `profile.shareCard.preview.reddit` },
        {
          defaultMessage: `Save profile card`,
          id: `profile.shareCard.preview.save`,
        },
        { defaultMessage: `Save`, id: `profile.shareCard.preview.saveLabel` },
        {
          defaultMessage: `Share to LinkedIn`,
          id: `profile.shareCard.preview.shareLinkedIn`,
        },
        {
          defaultMessage: `Share to Reddit`,
          id: `profile.shareCard.preview.shareReddit`,
        },
        {
          defaultMessage: `Share to X`,
          id: `profile.shareCard.preview.shareX`,
        },
        {
          defaultMessage: `Show pet`,
          id: `profile.shareCard.preview.showPetLabel`,
        },
        {
          defaultMessage: `Share to {platformName}`,
          id: `profile.shareCard.preview.socialInstructionsTitle`,
        },
        {
          defaultMessage: `Share profile card`,
          id: `profile.shareCard.preview.title`,
        },
        { defaultMessage: `X`, id: `profile.shareCard.preview.x` },
        { defaultMessage: `Image saved`, id: `profile.shareCard.saveSuccess` },
        { defaultMessage: `Share`, id: `profile.shareCard.share` },
        {
          defaultMessage: `Share profile card`,
          id: `profile.shareCard.shareLabel`,
        },
        {
          defaultMessage: `current streak`,
          id: `profile.shareCard.stats.currentStreak`,
        },
        {
          defaultMessage: `lifetime tokens`,
          id: `profile.shareCard.stats.lifetimeTokens`,
        },
        {
          defaultMessage: `longest streak`,
          id: `profile.shareCard.stats.longestStreak`,
        },
        { defaultMessage: `peak day`, id: `profile.shareCard.stats.peakDay` },
        { defaultMessage: `Current streak`, id: `profile.stats.currentStreak` },
        {
          defaultMessage: `{days, plural, one {# day} other {# days}}`,
          id: `profile.stats.dayStreakValue`,
        },
        {
          defaultMessage: `Lifetime tokens`,
          id: `profile.stats.lifetimeTokens`,
        },
        { defaultMessage: `Longest streak`, id: `profile.stats.longestStreak` },
        { defaultMessage: `Peak tokens`, id: `profile.stats.peakTokens` },
        {
          defaultMessage: `Profile stats unavailable`,
          id: `profile.stats.unavailable`,
        },
        {
          defaultMessage: `{action, select, add {Add sticker} other {Move sticker}}`,
          id: `profile.sticker.fallback.label`,
        },
        { defaultMessage: `Cumulative`, id: `profile.tokenUsage.cumulative` },
        { defaultMessage: `Daily`, id: `profile.tokenUsage.daily` },
        { defaultMessage: `Token activity`, id: `profile.tokenUsage.title` },
        {
          defaultMessage: `Token usage unavailable`,
          id: `profile.tokenUsage.unavailable`,
        },
        { defaultMessage: `Weekly`, id: `profile.tokenUsage.weekly` },
        {
          defaultMessage: `Unable to update profile`,
          id: `profile.updateError`,
        },
        { defaultMessage: `@`, id: `profile.username.prefix` },
        {
          defaultMessage: `Unable to update username`,
          id: `profile.usernameUpdateError`,
        },
        { defaultMessage: `@{username}`, id: `profile.usernameValue` },
        {
          defaultMessage: `{percent, number, percent} of runs`,
          id: `profile.v2.fastMode.value`,
        },
        { defaultMessage: `Insights`, id: `profile.v2.insights.title` },
        { defaultMessage: `Top plugins`, id: `profile.v2.plugins.title` },
        {
          defaultMessage: `Switch to your personal account to edit your personal profile`,
          id: `profile.view.personalReadOnly`,
        },
        {
          defaultMessage: `This profile couldn’t be loaded`,
          id: `profile.viewFetchError`,
        },
        { defaultMessage: `Personal`, id: `profile.viewPersonal` },
        { defaultMessage: `Profile page`, id: `profile.viewScope` },
        { defaultMessage: `View profile`, id: `profile.viewScope.heading` },
        { defaultMessage: `Workspace`, id: `profile.viewWorkspace` },
        {
          defaultMessage: `Hot path energy for fast iteration.`,
          id: `settings-search.literal.1c0fd3296fdd`,
        },
        { defaultMessage: `Hoots`, id: `settings-search.literal.2639a1c1f469` },
        { defaultMessage: `Rocky`, id: `settings-search.literal.2f9b6afff1f8` },
        {
          defaultMessage: `A steady rock when the diff gets large.`,
          id: `settings-search.literal.42cbbc10da9b`,
        },
        {
          defaultMessage: `The original Codex companion.`,
          id: `settings-search.literal.576e635ed643`,
        },
        {
          defaultMessage: `A sharp-eyed owl for polished work in a blink.`,
          id: `settings-search.literal.579849e386f0`,
        },
        {
          defaultMessage: `A calm companion for focused workspace days`,
          id: `settings-search.literal.5b506148e43b`,
        },
        {
          defaultMessage: `Quiet signal from the void.`,
          id: `settings-search.literal.69448b42bfc1`,
        },
        { defaultMessage: `BSOD`, id: `settings-search.literal.97a86c553bce` },
        { defaultMessage: `Seedy`, id: `settings-search.literal.a5d1bdb658dd` },
        {
          defaultMessage: `A tiny blue-screen gremlin.`,
          id: `settings-search.literal.b171c26c88eb`,
        },
        {
          defaultMessage: `Null Signal`,
          id: `settings-search.literal.b5fd5a9791d5`,
        },
        { defaultMessage: `Dewey`, id: `settings-search.literal.bb83dd4fa49c` },
        {
          defaultMessage: `Stacky`,
          id: `settings-search.literal.c13362946b08`,
        },
        {
          defaultMessage: `Fireball`,
          id: `settings-search.literal.c428f73a5985`,
        },
        { defaultMessage: `Codex`, id: `settings-search.literal.ea8d04bfa77c` },
        {
          defaultMessage: `A balanced stack for deep work.`,
          id: `settings-search.literal.f2e6ddd6f781`,
        },
        {
          defaultMessage: `Small green shoots for new ideas.`,
          id: `settings-search.literal.f47e0ce888a8`,
        },
      ],
      safety: [
        { defaultMessage: `Cancel`, id: `common.cancel` },
        { defaultMessage: `Retry`, id: `common.retry` },
        { defaultMessage: `Save`, id: `common.save` },
        { defaultMessage: `Back`, id: `settings.chatGpt.quietHours.back` },
        {
          defaultMessage: `Leave at least five minutes outside quiet hours each day`,
          id: `settings.chatGpt.quietHours.breakRequired`,
        },
        {
          defaultMessage: `You can’t change this schedule right now. Close the editor to review the current setting.`,
          id: `settings.chatGpt.quietHours.denied`,
        },
        {
          defaultMessage: `Select at least one day per block and different start and end times`,
          id: `settings.chatGpt.quietHours.invalidSchedule`,
        },
        {
          defaultMessage: `This setting is managed by your parent`,
          id: `settings.chatGpt.quietHours.managedByParent`,
        },
        {
          defaultMessage: `Couldn’t confirm the updated schedule. Try again.`,
          id: `settings.chatGpt.quietHours.saveError`,
        },
        {
          defaultMessage: `Schedule hours when ChatGPT can’t be used`,
          id: `settings.chatGpt.quietHours.scheduleDescription`,
        },
        {
          defaultMessage: `This schedule can’t be edited here. Your existing settings have been preserved.`,
          id: `settings.chatGpt.quietHours.unsupported`,
        },
        { defaultMessage: `Back`, id: `settings.chatGpt.timeManagement.back` },
        {
          defaultMessage: `Time management isn’t available for this account`,
          id: `settings.chatGpt.timeManagement.ineligible`,
        },
        {
          defaultMessage: `Managed by your parent`,
          id: `settings.chatGpt.timeManagement.managedByParent`,
        },
        {
          defaultMessage: `Schedule hours when ChatGPT can’t be used`,
          id: `settings.chatGpt.timeManagement.quietHours.description`,
        },
        {
          defaultMessage: `Quiet hours`,
          id: `settings.chatGpt.timeManagement.quietHours.title`,
        },
        {
          defaultMessage: `Couldn’t load schedule settings`,
          id: `settings.chatGpt.timeManagement.schedule.loadError`,
        },
        {
          defaultMessage: `Loading schedule settings…`,
          id: `settings.chatGpt.timeManagement.schedule.loading`,
        },
        {
          defaultMessage: `{enabled, select, true {Scheduled} other {Not scheduled}}`,
          id: `settings.chatGpt.timeManagement.scheduleStatus`,
        },
        {
          defaultMessage: `This schedule can’t be edited here. Your existing settings have been preserved.`,
          id: `settings.chatGpt.timeManagement.scheduleUnsupported`,
        },
        {
          defaultMessage: `Have ChatGPT ask questions and give hints before answering questions. <link>Learn more</link>`,
          id: `settings.chatGpt.timeManagement.studyHours.studyModeDescription`,
        },
        {
          defaultMessage: `Study hours`,
          id: `settings.chatGpt.timeManagement.studyHours.title`,
        },
        {
          defaultMessage: `Managed by your parent`,
          id: `settings.chatGpt.timeManagement.studyManagedByParent`,
        },
        {
          defaultMessage: `{enabled, select, true {Scheduled} other {Not scheduled}}`,
          id: `settings.chatGpt.timeManagement.studyScheduleStatus`,
        },
        {
          defaultMessage: `Unsupported schedule`,
          id: `settings.chatGpt.timeManagement.studyUnsupportedStatus`,
        },
        {
          defaultMessage: `Unsupported schedule`,
          id: `settings.chatGpt.timeManagement.unsupportedStatus`,
        },
        {
          defaultMessage: `Add a new block`,
          id: `settings.recurringSchedule.add`,
        },
        {
          defaultMessage: `Schedule block {number}`,
          id: `settings.recurringSchedule.block`,
        },
        {
          defaultMessage: `Use no more than twelve blocks`,
          id: `settings.recurringSchedule.blockLimit`,
        },
        { defaultMessage: `Days`, id: `settings.recurringSchedule.days` },
        { defaultMessage: `Done`, id: `settings.recurringSchedule.days.done` },
        {
          defaultMessage: `Every day`,
          id: `settings.recurringSchedule.days.everyDay`,
        },
        {
          defaultMessage: `Week days`,
          id: `settings.recurringSchedule.days.weekDays`,
        },
        {
          defaultMessage: `Scheduled`,
          id: `settings.recurringSchedule.enabled`,
        },
        { defaultMessage: `End time`, id: `settings.recurringSchedule.end` },
        {
          defaultMessage: `Ends the following day. Selected days are the days it starts.`,
          id: `settings.recurringSchedule.overnight`,
        },
        {
          defaultMessage: `Delete block`,
          id: `settings.recurringSchedule.remove`,
        },
        {
          defaultMessage: `Start time`,
          id: `settings.recurringSchedule.start`,
        },
      ],
      security: [
        {
          defaultMessage: `Review login activity and changes to your security settings.`,
          id: `chatgpt.settings.security.history.description`,
        },
        {
          defaultMessage: `Security history`,
          id: `chatgpt.settings.security.history.title`,
        },
        {
          defaultMessage: `Couldn’t complete this action. Please try again`,
          id: `settings.chatGpt.security.actionFailed`,
        },
        {
          defaultMessage: `Active sessions`,
          id: `settings.chatGpt.security.activeSessions`,
        },
        {
          defaultMessage: `Helps keep your account safe by requiring stronger sign-in methods. <manage>Manage</manage>`,
          id: `settings.chatGpt.security.advancedProtection.banner.description`,
        },
        {
          defaultMessage: `Advanced account security enabled`,
          id: `settings.chatGpt.security.advancedProtection.banner.enabled`,
        },
        {
          defaultMessage: `Use stronger sign-in protections and additional safeguards to help prevent unauthorized access to your account`,
          id: `settings.chatGpt.security.advancedProtection.description`,
        },
        {
          defaultMessage: `Advanced account security helps keep your account safe by requiring stronger sign-in methods like passkeys or hardware security keys`,
          id: `settings.chatGpt.security.advancedProtection.detailDescription`,
        },
        {
          defaultMessage: `Disable`,
          id: `settings.chatGpt.security.advancedProtection.disable.button`,
        },
        {
          defaultMessage: `Disabling advanced account security will restore standard sign-in and account recovery methods, remove recovery keys, and stop requiring your passkeys or security keys at sign-in`,
          id: `settings.chatGpt.security.advancedProtection.disable.confirmation.description`,
        },
        {
          defaultMessage: `Disable advanced account security?`,
          id: `settings.chatGpt.security.advancedProtection.disable.confirmation.title`,
        },
        {
          defaultMessage: `This removes additional protections. Once disabled, you'll use standard sign-in and account recovery methods.`,
          id: `settings.chatGpt.security.advancedProtection.disable.description`,
        },
        {
          defaultMessage: `Disable advanced account security`,
          id: `settings.chatGpt.security.advancedProtection.disable.title`,
        },
        {
          defaultMessage: `Advanced account security is enabled`,
          id: `settings.chatGpt.security.advancedProtection.enabled`,
        },
        {
          defaultMessage: `Enabled`,
          id: `settings.chatGpt.security.advancedProtection.enabledBadge`,
        },
        {
          defaultMessage: `Enroll`,
          id: `settings.chatGpt.security.advancedProtection.enroll`,
        },
        {
          defaultMessage: `Disable email account recovery`,
          id: `settings.chatGpt.security.advancedProtection.included.disableEmailRecovery`,
        },
        {
          defaultMessage: `Disable email and SMS sign-in codes`,
          id: `settings.chatGpt.security.advancedProtection.included.disableEmailSmsCodes`,
        },
        {
          defaultMessage: `Disable model training`,
          id: `settings.chatGpt.security.advancedProtection.included.disableModelTraining`,
        },
        {
          defaultMessage: `Disable password sign-in`,
          id: `settings.chatGpt.security.advancedProtection.included.disablePasswordSignIn`,
        },
        {
          defaultMessage: `Enable email alerts for login attempts`,
          id: `settings.chatGpt.security.advancedProtection.included.enableEmailLoginAlerts`,
        },
        {
          defaultMessage: `Enable shorter active sessions`,
          id: `settings.chatGpt.security.advancedProtection.included.enableShorterSessions`,
        },
        {
          defaultMessage: `The following protections are included with advanced account security:`,
          id: `settings.chatGpt.security.advancedProtection.includedDescription`,
        },
        {
          defaultMessage: `Manage`,
          id: `settings.chatGpt.security.advancedProtection.manageNative`,
        },
        {
          defaultMessage: `Advanced account security isn’t enabled`,
          id: `settings.chatGpt.security.advancedProtection.notEnrolled`,
        },
        {
          defaultMessage: `Recovery keys help you regain access to your account if you lose your sign-in methods. Keep them stored somewhere safe. If you lose your recovery keys or think someone else has them, you can replace them here. Replacing them will invalidate the old keys.`,
          id: `settings.chatGpt.security.advancedProtection.recoveryKeys.description`,
        },
        {
          defaultMessage: `Replace recovery keys`,
          id: `settings.chatGpt.security.advancedProtection.recoveryKeys.replace`,
        },
        {
          defaultMessage: `Recovery keys`,
          id: `settings.chatGpt.security.advancedProtection.recoveryKeys.title`,
        },
        {
          defaultMessage: `Advanced account security`,
          id: `settings.chatGpt.security.advancedProtection.title`,
        },
        {
          defaultMessage: `Advanced security`,
          id: `settings.chatGpt.security.advancedSecurity`,
        },
        {
          defaultMessage: `When enabled, custom apps without a declared CSP get the same restricted default CSP they would in production instead of unrestricted network access. <link>Learn more</link>`,
          id: `settings.chatGpt.security.apps.enforceCsp.description`,
        },
        {
          defaultMessage: `Enforce CSP for custom apps`,
          id: `settings.chatGpt.security.apps.enforceCsp.title`,
        },
        {
          defaultMessage: `App security`,
          id: `settings.chatGpt.security.apps.title`,
        },
        {
          defaultMessage: `Authenticator app`,
          id: `settings.chatGpt.security.authenticator`,
        },
        { defaultMessage: `Back`, id: `settings.chatGpt.security.back` },
        { defaultMessage: `Cancel`, id: `settings.chatGpt.security.cancel` },
        {
          defaultMessage: `Check your eligibility for Daybreak access`,
          id: `settings.chatGpt.security.cyber.description`,
        },
        {
          defaultMessage: `Daybreak`,
          id: `settings.chatGpt.security.cyber.title`,
        },
        {
          defaultMessage: `Use device codes to sign in to Codex in remote or headless environments, or to ChatGPT in Excel, PowerPoint, and Word through your browser. Exercise caution, as device codes can be phished. Never share a device code.`,
          id: `settings.chatGpt.security.deviceCode.codexAndOffice.description`,
        },
        {
          defaultMessage: `Enable device code sign-in for Codex, Excel, PowerPoint, and Word`,
          id: `settings.chatGpt.security.deviceCode.codexAndOffice.label`,
        },
        {
          defaultMessage: `Ads <count>{total, number}</count>`,
          id: `settings.chatGpt.security.linkedApps.adsWithCount`,
        },
        {
          defaultMessage: `All <count>{total, number}</count>`,
          id: `settings.chatGpt.security.linkedApps.allWithCount`,
        },
        {
          defaultMessage: `Get personalized ChatGPT responses and Plus benefits when using Siri and Writing Tools`,
          id: `settings.chatGpt.security.linkedApps.appleDescription`,
        },
        {
          defaultMessage: `Allow Codex CLI to use models from the API`,
          id: `settings.chatGpt.security.linkedApps.codexDescription`,
        },
        {
          defaultMessage: `Connected on {timestamp, date, long}`,
          id: `settings.chatGpt.security.linkedApps.connectedOn`,
        },
        {
          defaultMessage: `Disconnect`,
          id: `settings.chatGpt.security.linkedApps.connection.disconnect`,
        },
        {
          defaultMessage: `This removes your login connection to {name}`,
          id: `settings.chatGpt.security.linkedApps.connection.disconnectDescription`,
        },
        {
          defaultMessage: `Disconnect {name}`,
          id: `settings.chatGpt.security.linkedApps.connection.disconnectLabel`,
        },
        {
          defaultMessage: `Manage login connection`,
          id: `settings.chatGpt.security.linkedApps.connection.title`,
        },
        {
          defaultMessage: `{name} will lose access to this workspace. Connections in your other workspaces will stay active.`,
          id: `settings.chatGpt.security.linkedApps.connection.workspaceDescription.v2`,
        },
        {
          defaultMessage: `Disconnect {name} from this workspace`,
          id: `settings.chatGpt.security.linkedApps.connection.workspaceDisconnectLabel`,
        },
        {
          defaultMessage: `Review other apps and sites you’ve signed in to with ChatGPT, and manage what they can access`,
          id: `settings.chatGpt.security.linkedApps.description`,
        },
        {
          defaultMessage: `Details`,
          id: `settings.chatGpt.security.linkedApps.details`,
        },
        {
          defaultMessage: `Disconnect`,
          id: `settings.chatGpt.security.linkedApps.disconnect`,
        },
        {
          defaultMessage: `Disconnect {name}?`,
          id: `settings.chatGpt.security.linkedApps.disconnectTitle`,
        },
        {
          defaultMessage: `You haven’t used ChatGPT to sign into any websites or apps yet. Once you do, they’ll show up here.`,
          id: `settings.chatGpt.security.linkedApps.empty`,
        },
        {
          defaultMessage: `ChatGPT in KakaoTalk`,
          id: `settings.chatGpt.security.linkedApps.kakaoDescription`,
        },
        {
          defaultMessage: `Linked on {timestamp, date, medium} at {timestamp, time, short}`,
          id: `settings.chatGpt.security.linkedApps.linkedAt`,
        },
        {
          defaultMessage: `No apps, sites, or ads found`,
          id: `settings.chatGpt.security.linkedApps.noMatches`,
        },
        {
          defaultMessage: `No permissions granted`,
          id: `settings.chatGpt.security.linkedApps.noPermissions`,
        },
        {
          defaultMessage: `Permissions`,
          id: `settings.chatGpt.security.linkedApps.permissions`,
        },
        {
          defaultMessage: `Manage usage`,
          id: `settings.chatGpt.security.linkedApps.plan.manageUsage`,
        },
        {
          defaultMessage: `Disconnecting ends {name}’s access through ChatGPT. It may still keep information you’ve already shared, such as your name or email.`,
          id: `settings.chatGpt.security.linkedApps.removeSignInConnectionDescription.v2`,
        },
        {
          defaultMessage: `Search apps, sites, and ads`,
          id: `settings.chatGpt.security.linkedApps.search`,
        },
        {
          defaultMessage: `Search`,
          id: `settings.chatGpt.security.linkedApps.searchPlaceholder`,
        },
        {
          defaultMessage: `Shared with {name}`,
          id: `settings.chatGpt.security.linkedApps.sharedWith`,
        },
        {
          defaultMessage: `Signed in with ChatGPT`,
          id: `settings.chatGpt.security.linkedApps.signedIn`,
        },
        {
          defaultMessage: `Sign in with ChatGPT`,
          id: `settings.chatGpt.security.linkedApps.signInWithChatGpt.title`,
        },
        {
          defaultMessage: `Sites <count>{total, number}</count>`,
          id: `settings.chatGpt.security.linkedApps.sitesWithCount`,
        },
        {
          defaultMessage: `Connected apps, sites, and ads`,
          id: `settings.chatGpt.security.linkedApps.tabs`,
        },
        {
          defaultMessage: `Apps <count>{total, number}</count>`,
          id: `settings.chatGpt.security.linkedApps.thirdPartyWithCount`,
        },
        {
          defaultMessage: `ChatGPT in Viber`,
          id: `settings.chatGpt.security.linkedApps.viberDescription`,
        },
        {
          defaultMessage: `Website`,
          id: `settings.chatGpt.security.linkedApps.website`,
        },
        {
          defaultMessage: `Couldn’t load security settings. Please try again`,
          id: `settings.chatGpt.security.loadError`,
        },
        {
          defaultMessage: `Loading security settings…`,
          id: `settings.chatGpt.security.loading`,
        },
        {
          defaultMessage: `Login connections`,
          id: `settings.chatGpt.security.loginConnections.title`,
        },
        {
          defaultMessage: `Passkeys and security keys`,
          id: `settings.chatGpt.security.loginMethods.passkeys.title`,
        },
        {
          defaultMessage: `How you log in`,
          id: `settings.chatGpt.security.loginMethods.title`,
        },
        {
          defaultMessage: `Add another method to prevent lockouts`,
          id: `settings.chatGpt.security.mfa.addAnother`,
        },
        {
          defaultMessage: `Use one-time codes from an authenticator app`,
          id: `settings.chatGpt.security.mfa.authenticatorDescription`,
        },
        {
          defaultMessage: `6-digit code`,
          id: `settings.chatGpt.security.mfa.code`,
        },
        {
          defaultMessage: `We couldn’t verify the code. Try again`,
          id: `settings.chatGpt.security.mfa.codeVerifyError`,
        },
        {
          defaultMessage: `Copy code`,
          id: `settings.chatGpt.security.mfa.copyCode`,
        },
        {
          defaultMessage: `This setting is disabled because you have Advanced Account Security enabled. <manageLink>Manage Advanced Account Security</manageLink>`,
          id: `settings.chatGpt.security.mfa.disabledByAdvancedProtection`,
        },
        {
          defaultMessage: `Change phone number`,
          id: `settings.chatGpt.security.mfa.editPhone`,
        },
        {
          defaultMessage: `Enable`,
          id: `settings.chatGpt.security.mfa.enable`,
        },
        {
          defaultMessage: `Phone number`,
          id: `settings.chatGpt.security.mfa.phoneLabel`,
        },
        {
          defaultMessage: `This phone number is already in use. Try a different number`,
          id: `settings.chatGpt.security.mfa.phoneNumberInUse`,
        },
        {
          defaultMessage: `We couldn’t send a code to this phone number. Try a different number`,
          id: `settings.chatGpt.security.mfa.phoneNumberNotAllowed`,
        },
        {
          defaultMessage: `Phone number`,
          id: `settings.chatGpt.security.mfa.phonePlaceholder.national`,
        },
        {
          defaultMessage: `Push notifications`,
          id: `settings.chatGpt.security.mfa.push`,
        },
        {
          defaultMessage: `Approve log-ins with a push sent to your trusted device`,
          id: `settings.chatGpt.security.mfa.pushDescription`,
        },
        {
          defaultMessage: `No active trusted devices — we’ll email you a code instead`,
          id: `settings.chatGpt.security.mfa.pushNoTrustedDevices`,
        },
        {
          defaultMessage: `Enable push notifications`,
          id: `settings.chatGpt.security.mfa.pushTitle`,
        },
        {
          defaultMessage: `QR code for authenticator app setup`,
          id: `settings.chatGpt.security.mfa.qrLabel`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.chatGpt.security.mfa.remove`,
        },
        {
          defaultMessage: `You won’t be able to use this method to sign in to your account anymore`,
          id: `settings.chatGpt.security.mfa.removeDescription`,
        },
        {
          defaultMessage: `Remove authentication method?`,
          id: `settings.chatGpt.security.mfa.removeTitle`,
        },
        {
          defaultMessage: `Resend code`,
          id: `settings.chatGpt.security.mfa.resend`,
        },
        {
          defaultMessage: `We resent a code to your phone`,
          id: `settings.chatGpt.security.mfa.resent`,
        },
        {
          defaultMessage: `Scan the QR code using your authenticator app, then enter the 6-digit code from the app`,
          id: `settings.chatGpt.security.mfa.scanInstructions`,
        },
        {
          defaultMessage: `Send code`,
          id: `settings.chatGpt.security.mfa.sendCode`,
        },
        {
          defaultMessage: `Show QR code`,
          id: `settings.chatGpt.security.mfa.showQr`,
        },
        {
          defaultMessage: `Can’t scan? Enter the code manually`,
          id: `settings.chatGpt.security.mfa.showSecret`,
        },
        {
          defaultMessage: `Text message`,
          id: `settings.chatGpt.security.mfa.sms`,
        },
        {
          defaultMessage: `Enter the code`,
          id: `settings.chatGpt.security.mfa.smsCodeTitle`,
        },
        {
          defaultMessage: `Get 6-digit verification codes by SMS or WhatsApp based on your country code`,
          id: `settings.chatGpt.security.mfa.smsDescription`,
        },
        {
          defaultMessage: `Get 6-digit verification codes by {channel, select, whatsapp {WhatsApp} other {text}}`,
          id: `settings.chatGpt.security.mfa.smsEnabledDescription`,
        },
        {
          defaultMessage: `We couldn’t send a code. Try again`,
          id: `settings.chatGpt.security.mfa.smsSendError`,
        },
        {
          defaultMessage: `You’ve sent too many requests. Wait before trying again`,
          id: `settings.chatGpt.security.mfa.smsSendThrottled`,
        },
        {
          defaultMessage: `Enter the 6-digit code we just sent to {phoneNumber}`,
          id: `settings.chatGpt.security.mfa.smsSent`,
        },
        {
          defaultMessage: `Add your phone number`,
          id: `settings.chatGpt.security.mfa.smsTitle`,
        },
        {
          defaultMessage: `We couldn’t verify that code. Check the code and try again`,
          id: `settings.chatGpt.security.mfa.smsVerifyRejected`,
        },
        {
          defaultMessage: `Multi-factor authentication (MFA)`,
          id: `settings.chatGpt.security.mfa.title`,
        },
        {
          defaultMessage: `Connect your authenticator app`,
          id: `settings.chatGpt.security.mfa.totpTitle`,
        },
        {
          defaultMessage: `Text message verification isn’t available for this country code`,
          id: `settings.chatGpt.security.mfa.unsupportedRegion`,
        },
        {
          defaultMessage: `Verify`,
          id: `settings.chatGpt.security.mfa.verify`,
        },
        {
          defaultMessage: `Couldn’t complete setup. Check your details and try again`,
          id: `settings.chatGpt.security.mfa.verifyError`,
        },
        {
          defaultMessage: `You’ve tried too many times. Wait before trying again`,
          id: `settings.chatGpt.security.mfa.verifyThrottled`,
        },
        {
          defaultMessage: `Actions for {name}`,
          id: `settings.chatGpt.security.passkeys.actions`,
        },
        { defaultMessage: `Add`, id: `settings.chatGpt.security.passkeys.add` },
        {
          defaultMessage: `Add`,
          id: `settings.chatGpt.security.passkeys.addAction`,
        },
        {
          defaultMessage: `Add a passkey or security key`,
          id: `settings.chatGpt.security.passkeys.addButton`,
        },
        {
          defaultMessage: `Added: {timestamp, date, long}`,
          id: `settings.chatGpt.security.passkeys.added`,
        },
        {
          defaultMessage: `Delete`,
          id: `settings.chatGpt.security.passkeys.delete`,
        },
        {
          defaultMessage: `Delete {name}?`,
          id: `settings.chatGpt.security.passkeys.deleteNamedTitle`,
        },
        {
          defaultMessage: `Delete passkey?`,
          id: `settings.chatGpt.security.passkeys.deleteTitle`,
        },
        {
          defaultMessage: `Use a phishing-resistant alternative to passwords`,
          id: `settings.chatGpt.security.passkeys.description`,
        },
        {
          defaultMessage: `Passkey`,
          id: `settings.chatGpt.security.passkeys.fallback`,
        },
        {
          defaultMessage: `Hardware security keys offer the strongest protection`,
          id: `settings.chatGpt.security.passkeys.hardwareDescription`,
        },
        {
          defaultMessage: `See all the active security keys and passkeys`,
          id: `settings.chatGpt.security.passkeys.listDescription`,
        },
        {
          defaultMessage: `Passkeys & security keys`,
          id: `settings.chatGpt.security.passkeys.listTitle`,
        },
        {
          defaultMessage: `Name`,
          id: `settings.chatGpt.security.passkeys.name`,
        },
        {
          defaultMessage: `Order a YubiKey`,
          id: `settings.chatGpt.security.passkeys.order`,
        },
        {
          defaultMessage: `Advanced Account Security requires at least two security keys or passkeys. Add another before removing this one.`,
          id: `settings.chatGpt.security.passkeys.removeBlockedByAasMinimum`,
        },
        {
          defaultMessage: `Advanced Account Security requires at least one security key or passkey that works across devices. Add another before removing this one.`,
          id: `settings.chatGpt.security.passkeys.removeBlockedByAasNonDeviceBound`,
        },
        {
          defaultMessage: `Rename`,
          id: `settings.chatGpt.security.passkeys.rename`,
        },
        {
          defaultMessage: `Failed to save passkey name`,
          id: `settings.chatGpt.security.passkeys.renameError`,
        },
        {
          defaultMessage: `Rename security key`,
          id: `settings.chatGpt.security.passkeys.renameTitle`,
        },
        {
          defaultMessage: `Save`,
          id: `settings.chatGpt.security.passkeys.save`,
        },
        {
          defaultMessage: `Your browser doesn’t support passkeys`,
          id: `settings.chatGpt.security.passkeys.unsupported`,
        },
        {
          defaultMessage: `Get a YubiKey bundle`,
          id: `settings.chatGpt.security.passkeys.yubikey`,
        },
        { defaultMessage: `Add`, id: `settings.chatGpt.security.password.add` },
        {
          defaultMessage: `Password sign-in is disabled while Advanced account security is enabled`,
          id: `settings.chatGpt.security.password.advancedProtectionDescription`,
        },
        {
          defaultMessage: `Change`,
          id: `settings.chatGpt.security.password.change`,
        },
        {
          defaultMessage: `Manage the password you use to log in`,
          id: `settings.chatGpt.security.password.description`,
        },
        {
          defaultMessage: `Disabled`,
          id: `settings.chatGpt.security.password.disabled`,
        },
        {
          defaultMessage: `Password`,
          id: `settings.chatGpt.security.password.title`,
        },
        { defaultMessage: `Retry`, id: `settings.chatGpt.security.retry` },
        {
          defaultMessage: `Sessions`,
          id: `settings.chatGpt.security.sessions`,
        },
        {
          defaultMessage: `Log out of all devices`,
          id: `settings.chatGpt.security.sessions.allConfirm`,
        },
        {
          defaultMessage: `This will log you out of your account on all devices, including this one. You’ll need to log in again on any device you want to use.`,
          id: `settings.chatGpt.security.sessions.allDescription`,
        },
        {
          defaultMessage: `Log out of all devices?`,
          id: `settings.chatGpt.security.sessions.allTitle`,
        },
        {
          defaultMessage: `Current session`,
          id: `settings.chatGpt.security.sessions.current`,
        },
        {
          defaultMessage: `View all devices that have accessed your account. You can review active sessions, remove trusted devices, or use Log out all to end all sessions.`,
          id: `settings.chatGpt.security.sessions.description`,
        },
        {
          defaultMessage: `Review devices with active sessions. Trusted devices can receive security notifications, such as sign-in approvals.`,
          id: `settings.chatGpt.security.sessions.devicesDescription`,
        },
        {
          defaultMessage: `Review active sessions and devices remembered for future sign-ins. Trusted devices can receive security notifications, such as sign-in approvals. Signed-out devices can’t receive these until you sign in again.`,
          id: `settings.chatGpt.security.sessions.devicesDescriptionWithSignedOut`,
        },
        {
          defaultMessage: `No active sessions`,
          id: `settings.chatGpt.security.sessions.empty`,
        },
        {
          defaultMessage: `Got it`,
          id: `settings.chatGpt.security.sessions.gotIt`,
        },
        {
          defaultMessage: `Info`,
          id: `settings.chatGpt.security.sessions.info`,
        },
        {
          defaultMessage: `Last seen {timestamp, date, medium} at {timestamp, time, short}`,
          id: `settings.chatGpt.security.sessions.lastSeen`,
        },
        {
          defaultMessage: `{timestamp, date, medium} at {timestamp, time, short}`,
          id: `settings.chatGpt.security.sessions.loginTime`,
        },
        {
          defaultMessage: `Log out`,
          id: `settings.chatGpt.security.sessions.logOut`,
        },
        {
          defaultMessage: `Log out all`,
          id: `settings.chatGpt.security.sessions.logOutAll`,
        },
        {
          defaultMessage: `Log out of all active sessions across all devices, including this session. This may take up to 30 minutes.`,
          id: `settings.chatGpt.security.sessions.logOutAllDescription`,
        },
        {
          defaultMessage: `Log out everywhere and remove all devices from your account, including those already signed out. This may take up to 30 minutes.`,
          id: `settings.chatGpt.security.sessions.logOutAllDescriptionWithSignedOut`,
        },
        {
          defaultMessage: `Log out of all sessions`,
          id: `settings.chatGpt.security.sessions.logOutAllLabel`,
        },
        {
          defaultMessage: `This will immediately log out from your account. You’ll need to log in again to access your account on that device.`,
          id: `settings.chatGpt.security.sessions.logoutDescription`,
        },
        {
          defaultMessage: `Log out?`,
          id: `settings.chatGpt.security.sessions.logoutTitle`,
        },
        {
          defaultMessage: `Remove`,
          id: `settings.chatGpt.security.sessions.remove`,
        },
        {
          defaultMessage: `Signed out`,
          id: `settings.chatGpt.security.sessions.signedOut`,
        },
        {
          defaultMessage: `This device is already signed out. Removing trust means you’ll need to verify it’s you the next time you sign in on it.`,
          id: `settings.chatGpt.security.sessions.signedOutDescription`,
        },
        {
          defaultMessage: `Remove trust from this device?`,
          id: `settings.chatGpt.security.sessions.signedOutTitle`,
        },
        {
          defaultMessage: `Trusted device`,
          id: `settings.chatGpt.security.sessions.trusted`,
        },
        {
          defaultMessage: `This will log out the device and remove it from your trusted devices. The device will no longer receive push notifications or be used to unlock your account.`,
          id: `settings.chatGpt.security.sessions.trustedDescription`,
        },
        {
          defaultMessage: `Log out and remove trusted device?`,
          id: `settings.chatGpt.security.sessions.trustedTitle`,
        },
        {
          defaultMessage: `Session status unavailable`,
          id: `settings.chatGpt.security.sessions.unavailable`,
        },
        {
          defaultMessage: `To remove this device, go back and select “Log out all”`,
          id: `settings.chatGpt.security.sessions.unavailableDescription`,
        },
        {
          defaultMessage: `Can’t log out`,
          id: `settings.chatGpt.security.sessions.unavailableTitle`,
        },
        {
          defaultMessage: `Unknown device`,
          id: `settings.chatGpt.security.sessions.unknownDevice`,
        },
        {
          defaultMessage: `Could not update security settings`,
          id: `settings.chatGpt.security.updateError`,
        },
        {
          defaultMessage: `Change`,
          id: `settingsModal.accountPin.changePin.button`,
        },
        {
          defaultMessage: `Change PIN`,
          id: `settingsModal.accountPin.changePin.label`,
        },
        {
          defaultMessage: `Create a PIN`,
          id: `settingsModal.accountPin.createPin.button`,
        },
        {
          defaultMessage: `Create a PIN to lock selected chats and hide them from your sidebar and search. Once locked, new messages in that chat won’t be used to personalize regular chats.`,
          id: `settingsModal.accountPin.createPin.description.new_messages`,
        },
        {
          defaultMessage: `Create account PIN`,
          id: `settingsModal.accountPin.createPin.label`,
        },
        {
          defaultMessage: `Reset`,
          id: `settingsModal.accountPin.resetPin.button`,
        },
        {
          defaultMessage: `Resetting your PIN deletes all locked chats protected by your current PIN`,
          id: `settingsModal.accountPin.resetPin.description`,
        },
        {
          defaultMessage: `Reset PIN`,
          id: `settingsModal.accountPin.resetPin.label`,
        },
        {
          defaultMessage: `Control how you access your locked chats`,
          id: `settingsModal.accountPin.rowDescription.access`,
        },
        { defaultMessage: `Account PIN`, id: `settingsModal.accountPin.title` },
        { defaultMessage: `Lockdown mode`, id: `settingsModal.lockdownMode` },
        {
          defaultMessage: `Helps protect sensitive data from prompt-injection attacks by limiting features that can connect to the web or external services. <link>Learn more</link>`,
          id: `settingsModal.lockdownModeDescription`,
        },
      ],
      storage: [
        {
          defaultMessage: `Your storage is almost full. <upgrade>Upgrade for more</upgrade>`,
          id: `settings.chatGpt.storage.almostFullWithUpgrade`,
        },
        {
          defaultMessage: `Couldn't load storage usage`,
          id: `settings.chatGpt.storage.error`,
        },
        { defaultMessage: `Files`, id: `settings.chatGpt.storage.files` },
        {
          defaultMessage: `{size} • {count, plural, one {# file} other {# files}}`,
          id: `settings.chatGpt.storage.filesDetail`,
        },
        {
          defaultMessage: `Your storage is full. <upgrade>Upgrade for more</upgrade>`,
          id: `settings.chatGpt.storage.fullWithUpgrade`,
        },
        { defaultMessage: `Images`, id: `settings.chatGpt.storage.images` },
        {
          defaultMessage: `{size} • {count, plural, one {# image} other {# images}}`,
          id: `settings.chatGpt.storage.imagesDetail`,
        },
        {
          defaultMessage: `Manage your storage to free up space`,
          id: `settings.chatGpt.storage.manageDescription.storage`,
        },
        {
          defaultMessage: `Manage storage`,
          id: `settings.chatGpt.storage.manageStorage`,
        },
        {
          defaultMessage: `Delete files to free up storage space`,
          id: `settings.chatGpt.storage.manageStorageToast`,
        },
        { defaultMessage: `Retry`, id: `settings.chatGpt.storage.retry` },
        {
          defaultMessage: `{used} of {allowed} used`,
          id: `settings.chatGpt.storage.usageSummary`,
        },
      ],
      teams: [
        {
          defaultMessage: `{hasActor, select, true {{actor} created automation “<automation>{automationTitle}</automation>”} other {Someone created automation “<automation>{automationTitle}</automation>”}}`,
          id: `settings.teams.activity.automationCreatedLink`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} deleted automation “{automationTitle}”} other {Someone deleted automation “{automationTitle}”}}`,
          id: `settings.teams.activity.automationDeleted`,
        },
        {
          defaultMessage: `{field, select, title {Title} prompt {Prompt} schedule {Schedule} default_timezone {Time zone} is_enabled {Enabled} timing_mode {Timing mode} executor {Execution environment} thread_mode {Thread mode} model {Model} reasoning_effort {Reasoning effort} notification_policy {Notification policy} notifications_enabled {Notifications enabled} email_enabled {Email enabled} target_thread_id {Target thread} safe_urls {URLs} other {Setting}}: “{oldValue}” → “{newValue}”`,
          id: `settings.teams.activity.automationFieldChange`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} updated automation “<automation>{automationTitle}</automation>”} other {Automation “<automation>{automationTitle}</automation>” updated}}`,
          id: `settings.teams.activity.automationUpdatedWithActor`,
        },
        {
          defaultMessage: `Avatar: “{oldValue}” → “{newValue}”`,
          id: `settings.teams.activity.avatarChange`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} created the team} other {Someone created the team}}`,
          id: `settings.teams.activity.created`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} deleted the team} other {Someone deleted the team}}`,
          id: `settings.teams.activity.deleted`,
        },
        {
          defaultMessage: `Description: “{oldValue}” → “{newValue}”`,
          id: `settings.teams.activity.descriptionChange`,
        },
        {
          defaultMessage: `No activity yet`,
          id: `settings.teams.activity.empty`,
        },
        {
          defaultMessage: `Loading activity…`,
          id: `settings.teams.activity.loading`,
        },
        {
          defaultMessage: `{isSelfJoin, select, true {{actor} joined the team} other {{hasActor, select, true {{actor} added {member}} other {{member} was added to the team}}}}`,
          id: `settings.teams.activity.memberAddedOrJoined`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} removed {member}} other {{member} was removed from the team}}`,
          id: `settings.teams.activity.memberRemoved`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} added {member}{additionalCount, plural, =0 {} one { and # other} other { and # others}}} other {{additionalCount, plural, =0 {{member} was added to the team} one {{member} and # other were added to the team} other {{member} and # others were added to the team}}}}`,
          id: `settings.teams.activity.membersAdded`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} updated membership for {member}} other {Membership was updated for {member}}}`,
          id: `settings.teams.activity.memberUpdated`,
        },
        {
          defaultMessage: `Name: “{oldValue}” → “{newValue}”`,
          id: `settings.teams.activity.nameChange`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} removed connection “{connectionName}” for {appName} from the team} other {Connection “{connectionName}” for {appName} was removed from the team}}`,
          id: `settings.teams.activity.namedTeamConnectionRemoved`,
        },
        {
          defaultMessage: `No matching activity in the loaded history`,
          id: `settings.teams.activity.noMatches`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} transferred team ownership to {member}} other {Team ownership was transferred to {member}}}`,
          id: `settings.teams.activity.ownershipTransferred`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} installed plugin “{pluginName}”} other {Someone installed plugin “{pluginName}”}}`,
          id: `settings.teams.activity.pluginInstalled`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} uninstalled plugin “{pluginName}”} other {Someone uninstalled plugin “{pluginName}”}}`,
          id: `settings.teams.activity.pluginUninstalled`,
        },
        {
          defaultMessage: `Prompt: <prompt>{oldValue}</prompt> → <prompt>{newValue}</prompt>`,
          id: `settings.teams.activity.promptChangeWithPreviews`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} added a team connection for {appName}} other {Someone added a team connection for {appName}}}`,
          id: `settings.teams.activity.teamConnectionAdded`,
        },
        { defaultMessage: `Today`, id: `settings.teams.activity.today` },
        {
          defaultMessage: `Team activity is unavailable`,
          id: `settings.teams.activity.unavailable`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} updated the team} other {Someone updated the team}}`,
          id: `settings.teams.activity.updated`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} enabled a workspace connection for {appName}} other {Someone enabled a workspace connection for {appName}}}`,
          id: `settings.teams.activity.workspaceAppConnectionEnabled`,
        },
        {
          defaultMessage: `{hasActor, select, true {{actor} removed workspace connection “{connectionName}” for {appName} from the team} other {Workspace connection “{connectionName}” for {appName} was removed from the team}}`,
          id: `settings.teams.activity.workspaceConnectionRemovedFromTeam`,
        },
        {
          defaultMessage: `Yesterday, {date, date, ::MMM d}`,
          id: `settings.teams.activity.yesterday`,
        },
        {
          defaultMessage: `The selected team is unavailable for this task`,
          id: `settings.teams.automation.unavailableForCreate`,
        },
        {
          defaultMessage: `Checking permissions…`,
          id: `settings.teams.create.checkingPermissions`,
        },
        {
          defaultMessage: `The ability to create teams has been disabled by your admin`,
          id: `settings.teams.create.permissionDenied`,
        },
        {
          defaultMessage: `Unable to check your permission to create teams`,
          id: `settings.teams.create.permissionsUnavailable`,
        },
        {
          defaultMessage: `Unable to delete this team`,
          id: `settings.teams.delete.error`,
        },
        {
          defaultMessage: `You don't have permission to delete this team`,
          id: `settings.teams.delete.forbidden`,
        },
        {
          defaultMessage: `Unable to save this team`,
          id: `settings.teams.edit.error`,
        },
        {
          defaultMessage: `You don't have permission to save this team`,
          id: `settings.teams.edit.forbidden`,
        },
        {
          defaultMessage: `This team name already exists`,
          id: `settings.teams.edit.nameConflict`,
        },
        {
          defaultMessage: `More ways to add members`,
          id: `settings.teams.header.addOptions`,
        },
        { defaultMessage: `Invite`, id: `settings.teams.header.invite` },
        {
          defaultMessage: `Member actions`,
          id: `settings.teams.members.actions`,
        },
        { defaultMessage: `Add members`, id: `settings.teams.members.add` },
        {
          defaultMessage: `This person is already a team member`,
          id: `settings.teams.members.alreadyMember`,
        },
        {
          defaultMessage: `You can add up to 100 members at once`,
          id: `settings.teams.members.batchLimit`,
        },
        {
          defaultMessage: `{count, plural, one {# member} other {# members}}`,
          id: `settings.teams.members.count`,
        },
        {
          defaultMessage: `No members yet`,
          id: `settings.teams.members.empty`,
        },
        {
          defaultMessage: `Check the member details`,
          id: `settings.teams.members.invalidMember`,
        },
        { defaultMessage: `Leave team`, id: `settings.teams.members.leave` },
        {
          defaultMessage: `You’ll lose access granted by this team. Access through other memberships is unchanged.`,
          id: `settings.teams.members.leaveDescription`,
        },
        {
          defaultMessage: `You’re the last member of this team. You can delete the team instead.`,
          id: `settings.teams.members.leaveLastDescription`,
        },
        {
          defaultMessage: `Leave team?`,
          id: `settings.teams.members.leaveTitle`,
        },
        {
          defaultMessage: `Unable to load members`,
          id: `settings.teams.members.loadError`,
        },
        {
          defaultMessage: `Loading members…`,
          id: `settings.teams.members.loading`,
        },
        {
          defaultMessage: `The team or person could not be found`,
          id: `settings.teams.members.memberNotFound`,
        },
        {
          defaultMessage: `Unable to update team membership`,
          id: `settings.teams.members.mutationError`,
        },
        {
          defaultMessage: `No matching members`,
          id: `settings.teams.members.noResults`,
        },
        { defaultMessage: `Owner`, id: `settings.teams.members.owner` },
        {
          defaultMessage: `Owners can’t leave while other members remain`,
          id: `settings.teams.members.ownerLeaveForbidden`,
        },
        {
          defaultMessage: `The team owner can’t be removed`,
          id: `settings.teams.members.ownerRemoveForbidden`,
        },
        {
          defaultMessage: `You don't have permission to make this membership change`,
          id: `settings.teams.members.permissionError`,
        },
        {
          defaultMessage: `Person`,
          id: `settings.teams.members.principal.user`,
        },
        {
          defaultMessage: `Unable to refresh team members. Close and reopen this dialog to try again`,
          id: `settings.teams.members.refreshError`,
        },
        {
          defaultMessage: `Remove member`,
          id: `settings.teams.members.remove`,
        },
        {
          defaultMessage: `Access granted through other memberships is unchanged`,
          id: `settings.teams.members.removeDescription`,
        },
        {
          defaultMessage: `{name} is the last member of this team. You can delete the team instead.`,
          id: `settings.teams.members.removeLastDescription`,
        },
        {
          defaultMessage: `Remove {name}?`,
          id: `settings.teams.members.removeTitle`,
        },
        {
          defaultMessage: `Searching the workspace directory…`,
          id: `settings.teams.members.searchingDirectory`,
        },
        {
          defaultMessage: `Name or email`,
          id: `settings.teams.members.searchTarget`,
        },
        { defaultMessage: `Members`, id: `settings.teams.members.title` },
        {
          defaultMessage: `Transfer ownership`,
          id: `settings.teams.members.transferOwnership`,
        },
        {
          defaultMessage: `Couldn’t transfer ownership. Please try again.`,
          id: `settings.teams.members.transferOwnership.error`,
        },
        {
          defaultMessage: `View {count, plural, one {# member} other {# members}}`,
          id: `settings.teams.members.viewCount`,
        },
        { defaultMessage: `Home`, id: `settings.teams.nav.home` },
        { defaultMessage: `Show more`, id: `settings.teams.nav.showMore` },
        { defaultMessage: `Create team`, id: `settings.teams.page.create` },
        { defaultMessage: `Delete team`, id: `settings.teams.page.delete` },
        {
          defaultMessage: `Manage the teams you belong to in this workspace`,
          id: `settings.teams.page.description`,
        },
        { defaultMessage: `Edit team`, id: `settings.teams.page.edit` },
        {
          defaultMessage: `Bring people together to share chats, spaces, and scheduled tasks`,
          id: `settings.teams.page.emptyDescription`,
        },
        {
          defaultMessage: `No teams yet`,
          id: `settings.teams.page.emptyTitle`,
        },
        {
          defaultMessage: `Unable to load teams`,
          id: `settings.teams.page.error`,
        },
        { defaultMessage: `Loading…`, id: `settings.teams.page.loading` },
        { defaultMessage: `Retry`, id: `settings.teams.page.retry` },
        {
          defaultMessage: `Teams are unavailable`,
          id: `settings.teams.page.unavailable`,
        },
        {
          defaultMessage: `You can view members here. Activity and shared resources are available to team members.`,
          id: `settings.teams.preview.accessDescription`,
        },
        {
          defaultMessage: `Need help with a team automation? Contact a team member.`,
          id: `settings.teams.preview.contactMember`,
        },
        {
          defaultMessage: `You’re not a member of this team`,
          id: `settings.teams.preview.notMember`,
        },
        { defaultMessage: `Search team`, id: `settings.teams.searchLabel` },
        { defaultMessage: `Search`, id: `settings.teams.searchPlaceholder` },
        {
          defaultMessage: `Add scheduled task`,
          id: `settings.teams.shared.automations.add`,
        },
        {
          defaultMessage: `No shared scheduled tasks yet`,
          id: `settings.teams.shared.automations.empty`,
        },
        {
          defaultMessage: `Shared scheduled tasks could not be loaded`,
          id: `settings.teams.shared.automations.loadError`,
        },
        {
          defaultMessage: `Loading scheduled tasks…`,
          id: `settings.teams.shared.automations.loading`,
        },
        {
          defaultMessage: `Loading scheduled tasks…`,
          id: `settings.teams.shared.automations.loadingMore`,
        },
        {
          defaultMessage: `No matching scheduled tasks`,
          id: `settings.teams.shared.automations.noMatches`,
        },
        {
          defaultMessage: `Show less`,
          id: `settings.teams.shared.automations.showLess`,
        },
        {
          defaultMessage: `Show more`,
          id: `settings.teams.shared.automations.showMore`,
        },
        {
          defaultMessage: `Scheduled tasks`,
          id: `settings.teams.shared.automations.title`,
        },
        {
          defaultMessage: `Search shared resources`,
          id: `settings.teams.shared.search`,
        },
        { defaultMessage: `Activity`, id: `settings.teams.tabs.activity` },
        { defaultMessage: `Team sections`, id: `settings.teams.tabs.label` },
        { defaultMessage: `Members`, id: `settings.teams.tabs.settings` },
        { defaultMessage: `Shared`, id: `settings.teams.tabs.shared` },
        { defaultMessage: `Teams`, id: `settings.teams.title` },
        { defaultMessage: `Actions for {space}`, id: `teams.spaces.actions` },
        { defaultMessage: `Add Spaces`, id: `teams.spaces.add` },
        { defaultMessage: `Team Space`, id: `teams.spaces.badge` },
        { defaultMessage: `Clear selection`, id: `teams.spaces.clear` },
        { defaultMessage: `No shared Spaces yet`, id: `teams.spaces.empty` },
        {
          defaultMessage: `Your team’s tasks use this space’s agent instructions.`,
          id: `teams.spaces.instructions.set`,
        },
        {
          defaultMessage: `Couldn’t load shared Spaces`,
          id: `teams.spaces.load.error`,
        },
        { defaultMessage: `Loading Spaces…`, id: `teams.spaces.loading` },
        { defaultMessage: `Load more`, id: `teams.spaces.more` },
        {
          defaultMessage: `No matching shared Spaces`,
          id: `teams.spaces.noMatches`,
        },
        { defaultMessage: `Retry`, id: `teams.spaces.retry` },
        {
          defaultMessage: `Couldn’t load the Team Space`,
          id: `teams.spaces.selected.error`,
        },
        { defaultMessage: `Set as Team Space`, id: `teams.spaces.set.confirm` },
        {
          defaultMessage: `Space sharing is disabled in this workspace`,
          id: `teams.spaces.sharingDisabled`,
        },
        { defaultMessage: `Spaces`, id: `teams.spaces.title` },
        {
          defaultMessage: `Team Space unavailable`,
          id: `teams.spaces.unavailable`,
        },
        {
          defaultMessage: `Unset as Team Space`,
          id: `teams.spaces.unset.action`,
        },
      ],
      "trusted-contact": [
        {
          defaultMessage: `Phone number`,
          id: `phoneNumberInput.phoneNumberLabel`,
        },
        {
          defaultMessage: `Couldn't load trusted contact. Please try again.`,
          id: `settings.chatGpt.trustedContact.loadError`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.chatGpt.trustedContact.retry`,
        },
        {
          defaultMessage: `Active`,
          id: `settingsModal.trustedContacts.activeStatus`,
        },
        {
          defaultMessage: `Send invitation`,
          id: `settingsModal.trustedContacts.addContactButton`,
        },
        {
          defaultMessage: `Add contact`,
          id: `settingsModal.trustedContacts.addTrustedContact`,
        },
        {
          defaultMessage: `Cancel invitation`,
          id: `settingsModal.trustedContacts.cancelInvitation`,
        },
        {
          defaultMessage: `I confirm this person and I are 18 or older. If this person agrees to be my trusted contact, I understand and agree that OpenAI may notify them in the future if I discuss suicide with ChatGPT in a way that indicates a serious safety concern, and I agree to my data being used for this purpose. I understand this system can make mistakes and that this feature is not an emergency service or a substitute for professional care.`,
          id: `settingsModal.trustedContacts.consentTextAdultPermissionRequired.v3`,
        },
        {
          defaultMessage: `I confirm this person and I are 19 or older. If this person agrees to be my trusted contact, I understand and agree that OpenAI may notify them in the future if I discuss suicide with ChatGPT in a way that indicates a serious safety concern, and I agree to my data being used for this purpose. I understand this system can make mistakes and that this feature is not an emergency service or a substitute for professional care.`,
          id: `settingsModal.trustedContacts.consentTextAdultPermissionRequiredKorea.v1`,
        },
        {
          defaultMessage: `Close`,
          id: `settingsModal.trustedContacts.infoModal.closeButton`,
        },
        {
          defaultMessage: `Add a contact`,
          id: `settingsModal.trustedContacts.infoModal.continueButton.v2`,
        },
        {
          defaultMessage: `When things feel heavy, it can be hard to reach out for help. Having a <bold>trusted contact</bold> can make it easier to get support from someone who knows you well.`,
          id: `settingsModal.trustedContacts.infoModal.introBodyPrimary.v2`,
        },
        {
          defaultMessage: `In the future, if you discuss suicide with ChatGPT in a way that indicates a serious safety concern, we may automatically notify your trusted contact so they can check in with you.`,
          id: `settingsModal.trustedContacts.infoModal.introBodySecondary.v2`,
        },
        {
          defaultMessage: `Learn more`,
          id: `settingsModal.trustedContacts.infoModal.learnMoreLinkLabel`,
        },
        {
          defaultMessage: `Adding a trusted contact`,
          id: `settingsModal.trustedContacts.infoModal.title.v2`,
        },
        {
          defaultMessage: `You’ll invite someone to be your trusted contact. They can choose whether to participate.`,
          id: `settingsModal.trustedContacts.infoModal.whatToExpectBulletOne.v2`,
        },
        {
          defaultMessage: `Your trusted contact’s role is to check in, listen, and help you find additional support if needed. They aren’t expected to handle emergencies or be your only source of support.`,
          id: `settingsModal.trustedContacts.infoModal.whatToExpectBulletThree.v2`,
        },
        {
          defaultMessage: `In the future, if it seems you may need support, we’ll let them know. We’ll only share the general reason — that suicide came up in a potentially concerning way — and encourage them to check in with you. We won’t share your chat details or transcripts.`,
          id: `settingsModal.trustedContacts.infoModal.whatToExpectBulletTwo.v2`,
        },
        {
          defaultMessage: `What to expect`,
          id: `settingsModal.trustedContacts.infoModal.whatToExpectHeading`,
        },
        {
          defaultMessage: `You can invite a friend, family member, or another trusted adult (18+) to be your trusted contact.`,
          id: `settingsModal.trustedContacts.infoModal.whoToInviteBulletOne.v2`,
        },
        {
          defaultMessage: `You can invite a friend, family member, or another trusted adult (19+) to be your trusted contact.`,
          id: `settingsModal.trustedContacts.infoModal.whoToInviteBulletOneKorea.v1`,
        },
        {
          defaultMessage: `You can change or remove your trusted contact anytime from your ChatGPT settings.`,
          id: `settingsModal.trustedContacts.infoModal.whoToInviteBulletThree.v2`,
        },
        {
          defaultMessage: `Choose someone who you feel comfortable being honest with and trust to respond with care.`,
          id: `settingsModal.trustedContacts.infoModal.whoToInviteBulletTwo.v2`,
        },
        {
          defaultMessage: `Who to invite`,
          id: `settingsModal.trustedContacts.infoModal.whoToInviteHeading`,
        },
        {
          defaultMessage: `Please enter a valid email address.`,
          id: `settingsModal.trustedContacts.invalidEmailError`,
        },
        {
          defaultMessage: `Invitation resent.`,
          id: `settingsModal.trustedContacts.invitationResentSuccess`,
        },
        {
          defaultMessage: `Choose a friend, family member, or another trusted adult who is readily available to offer support. We’ll invite them to be your trusted contact, and they can choose whether to participate. <learnMoreLink>Learn more</learnMoreLink>`,
          id: `settingsModal.trustedContacts.inviteModalDescription.v2`,
        },
        {
          defaultMessage: `Invite a trusted contact`,
          id: `settingsModal.trustedContacts.inviteModalTitle`,
        },
        {
          defaultMessage: `Your trusted contact`,
          id: `settingsModal.trustedContacts.inviteSuccessModal.contactReferenceFallback`,
        },
        {
          defaultMessage: `{contactName} ({contactMethod})`,
          id: `settingsModal.trustedContacts.inviteSuccessModal.contactReferenceWithMethod`,
        },
        {
          defaultMessage: `You can update or remove your trusted contact anytime from your <settingsLink>settings</settingsLink>.`,
          id: `settingsModal.trustedContacts.inviteSuccessModal.description`,
        },
        {
          defaultMessage: `Hi there, {paragraphBreak}I’ve been thinking about ways to make sure I have support when I’m going through a tough time. Sometimes it’s hard for me to reach out in those moments. {paragraphBreak}There’s a feature in ChatGPT where I can add a trusted contact — someone who would get a heads-up if I might need support. I thought of you, and wanted to check how you’d feel about that.{paragraphBreak}You may have seen an invitation from ChatGPT about this already, but I wanted to reach out directly, too. If you’re open to it, maybe we could find a time to talk?`,
          id: `settingsModal.trustedContacts.inviteSuccessModal.personalNoteEmailBody`,
        },
        {
          defaultMessage: `Could we find time to chat?`,
          id: `settingsModal.trustedContacts.inviteSuccessModal.personalNoteEmailSubject`,
        },
        {
          defaultMessage: `Send a personal note`,
          id: `settingsModal.trustedContacts.inviteSuccessModal.sendPersonalNote`,
        },
        {
          defaultMessage: `Invitation sent`,
          id: `settingsModal.trustedContacts.inviteSuccessModal.title`,
        },
        {
          defaultMessage: `Loading trusted contact...`,
          id: `settingsModal.trustedContacts.loading`,
        },
        {
          defaultMessage: `Email`,
          id: `settingsModal.trustedContacts.modalEmailLabel`,
        },
        {
          defaultMessage: `contact@example.com`,
          id: `settingsModal.trustedContacts.modalEmailPlaceholder`,
        },
        {
          defaultMessage: `Name`,
          id: `settingsModal.trustedContacts.modalNameLabel`,
        },
        {
          defaultMessage: `Enter your trusted contact's full name`,
          id: `settingsModal.trustedContacts.modalNamePlaceholder`,
        },
        {
          defaultMessage: `Phone`,
          id: `settingsModal.trustedContacts.modalPhoneLabel`,
        },
        {
          defaultMessage: `Pending`,
          id: `settingsModal.trustedContacts.pendingStatus`,
        },
        {
          defaultMessage: `Go back`,
          id: `settingsModal.trustedContacts.removeConfirmation.cancelButton`,
        },
        {
          defaultMessage: `Remove contact`,
          id: `settingsModal.trustedContacts.removeConfirmation.confirmButton`,
        },
        {
          defaultMessage: `You’re about to remove {name} as your trusted contact.`,
          id: `settingsModal.trustedContacts.removeConfirmation.description`,
        },
        {
          defaultMessage: `Are you sure?`,
          id: `settingsModal.trustedContacts.removeConfirmation.title`,
        },
        {
          defaultMessage: `Unable to remove trusted contact. Please try again.`,
          id: `settingsModal.trustedContacts.removedError`,
        },
        {
          defaultMessage: `Trusted contact removed`,
          id: `settingsModal.trustedContacts.removedSuccess`,
        },
        {
          defaultMessage: `Remove contact`,
          id: `settingsModal.trustedContacts.removeTrustedContact`,
        },
        {
          defaultMessage: `Resend invitation`,
          id: `settingsModal.trustedContacts.resendInvitation`,
        },
        {
          defaultMessage: `Unable to save trusted contact. Please try again.`,
          id: `settingsModal.trustedContacts.savedError`,
        },
        {
          defaultMessage: `Having a trusted contact can make it easier to get support from someone who knows you well.`,
          id: `settingsModal.trustedContacts.sectionDescriptionPrimary.v2`,
        },
        {
          defaultMessage: `In the future, if you discuss suicide with ChatGPT in a way that indicates a serious safety concern, we may automatically notify your trusted contact so they can check in with you. They must be 18+ to participate. <learnMoreLink>Learn more</learnMoreLink>`,
          id: `settingsModal.trustedContacts.sectionDescriptionSecondary.v2`,
        },
        {
          defaultMessage: `In the future, if you discuss suicide with ChatGPT in a way that indicates a serious safety concern, we may automatically notify your trusted contact so they can check in with you. You and they must be 19+ to participate. <learnMoreLink>Learn more</learnMoreLink>`,
          id: `settingsModal.trustedContacts.sectionDescriptionSecondaryKorea.v1`,
        },
        {
          defaultMessage: `Trusted contact`,
          id: `settingsModal.trustedContacts.trustedContactFallbackName`,
        },
        {
          defaultMessage: `Add someone else`,
          id: `settingsModal.trustedContacts.unavailableModal.addSomeoneElse`,
        },
        {
          defaultMessage: `This person`,
          id: `settingsModal.trustedContacts.unavailableModal.contactReferenceFallback`,
        },
        {
          defaultMessage: `{contactName} ({contactMethod})`,
          id: `settingsModal.trustedContacts.unavailableModal.contactReferenceWithMethod`,
        },
        {
          defaultMessage: `This can happen for different reasons — for example, they may not be eligible. <helpCenterLink>Learn more</helpCenterLink>`,
          id: `settingsModal.trustedContacts.unavailableModal.description.v2`,
        },
        {
          defaultMessage: `Couldn’t add trusted contact`,
          id: `settingsModal.trustedContacts.unavailableModal.title`,
        },
      ],
      usage: [
        {
          defaultMessage: `Couldn’t reset usage. Please try again`,
          id: `codex.rateLimitResetModal.error`,
        },
        { defaultMessage: `Retry`, id: `common.retry` },
        {
          defaultMessage: `{years, plural, one {annual limit} other {{years} year limit}}`,
          id: `composer.mode.rateLimit.annualDynamicSentence`,
        },
        {
          defaultMessage: `{years, plural, one {Annual} other {{years} Years}}`,
          id: `composer.mode.rateLimit.annualDynamicTitle`,
        },
        { defaultMessage: `{days}d`, id: `composer.mode.rateLimit.day` },
        {
          defaultMessage: `Usage remaining`,
          id: `composer.mode.rateLimit.heading`,
        },
        { defaultMessage: `{hours}h`, id: `composer.mode.rateLimit.hour` },
        { defaultMessage: `{minutes}m`, id: `composer.mode.rateLimit.minute` },
        {
          defaultMessage: `{months, plural, one {monthly limit} other {{months} month limit}}`,
          id: `composer.mode.rateLimit.monthlyDynamicSentence`,
        },
        {
          defaultMessage: `{months, plural, one {Monthly} other {{months} Months}}`,
          id: `composer.mode.rateLimit.monthlyDynamicTitle`,
        },
        {
          defaultMessage: `{weeks, plural, one {weekly limit} other {{weeks} week limit}}`,
          id: `composer.mode.rateLimit.weeklyDynamicSentence`,
        },
        {
          defaultMessage: `{weeks, plural, one {Weekly} other {{weeks} Weeks}}`,
          id: `composer.mode.rateLimit.weeklyDynamicTitle`,
        },
        { defaultMessage: `Upgrade your plan`, id: `pricing.comparison.title` },
        {
          defaultMessage: `Enabling auto-reload will charge your card every time you drop below your minimum balance. You can disable it in settings at any time.`,
          id: `settings.usage.autoTopUp.dialog.chargeDescription`,
        },
        {
          defaultMessage: `Your card will be automatically charged`,
          id: `settings.usage.autoTopUp.dialog.chargeTitle`,
        },
        {
          defaultMessage: `OpenAI will charge your payment method automatically when you reach your minimum balance.`,
          id: `settings.usage.autoTopUp.dialog.description`,
        },
        {
          defaultMessage: `Automatically purchase credits when you’re running low`,
          id: `settings.usage.autoTopUp.dialog.discountDescription`,
        },
        {
          defaultMessage: `Manage auto-reload`,
          id: `settings.usage.autoTopUp.dialog.manageTitle`,
        },
        {
          defaultMessage: `Auto-reload`,
          id: `settings.usage.autoTopUp.dialog.setupTitle`,
        },
        {
          defaultMessage: `Auto-reload credits`,
          id: `settings.usage.autoTopUp.dialog.title`,
        },
        {
          defaultMessage: `Failed to disable auto reload`,
          id: `settings.usage.autoTopUp.disable.error`,
        },
        {
          defaultMessage: `Disabled auto reload`,
          id: `settings.usage.autoTopUp.disable.success`,
        },
        {
          defaultMessage: `Failed to enable auto reload`,
          id: `settings.usage.autoTopUp.enable.error`,
        },
        {
          defaultMessage: `Enabled auto reload`,
          id: `settings.usage.autoTopUp.enable.success`,
        },
        {
          defaultMessage: `Enabling auto reload will trigger a one-time purchase of {creditCount, number} credit to reach your target balance. Estimated cost: <strong>{amount}</strong>.`,
          id: `settings.usage.autoTopUp.immediateTopUpNotice.enable`,
        },
        {
          defaultMessage: `Updating your settings will trigger a one-time purchase of {creditCount, number} credit with an estimated cost of <strong>{amount}</strong>.`,
          id: `settings.usage.autoTopUp.immediateTopUpNotice.update`,
        },
        {
          defaultMessage: `<managePayment>Update your payment method</managePayment> or <purchaseCredit>purchase credit directly</purchaseCredit>`,
          id: `settings.usage.autoTopUp.initialPaymentDeclined.actions`,
        },
        {
          defaultMessage: `Unable to open payment settings right now. Please try again.`,
          id: `settings.usage.autoTopUp.managePayment.error`,
        },
        {
          defaultMessage: `Auto-reload monthly limit`,
          id: `settings.usage.autoTopUp.monthlyLimit.ariaLabel`,
        },
        {
          defaultMessage: `Monthly reload limit (optional)`,
          id: `settings.usage.autoTopUp.monthlyLimit.discount.label`,
        },
        {
          defaultMessage: `Limit the total number of credits purchased through auto-reload each month. Leave blank for no limit.`,
          id: `settings.usage.autoTopUp.monthlyLimit.helper`,
        },
        {
          defaultMessage: `Maximum monthly spend (optional)`,
          id: `settings.usage.autoTopUp.monthlyLimit.label`,
        },
        {
          defaultMessage: `No limit`,
          id: `settings.usage.autoTopUp.monthlyLimit.placeholder`,
        },
        {
          defaultMessage: `Could not load credit pricing. Try again to continue.`,
          id: `settings.usage.autoTopUp.pricing.error`,
        },
        {
          defaultMessage: `Failed to save auto reload settings`,
          id: `settings.usage.autoTopUp.save.error`,
        },
        {
          defaultMessage: `Auto-reload target balance`,
          id: `settings.usage.autoTopUp.target.ariaLabel`,
        },
        {
          defaultMessage: `Minimum {creditCount, number} credit will be purchased, equivalent to <strong>{amount}</strong>`,
          id: `settings.usage.autoTopUp.target.equivalent`,
        },
        {
          defaultMessage: `Loading price`,
          id: `settings.usage.autoTopUp.target.equivalent.loading`,
        },
        {
          defaultMessage: `Target balance must be at most {maximumCredits, number} credits`,
          id: `settings.usage.autoTopUp.target.error.maximum`,
        },
        {
          defaultMessage: `Set the target balance to at least 125 credits above the minimum balance.`,
          id: `settings.usage.autoTopUp.target.error.minimumDifference`,
        },
        {
          defaultMessage: `Enter a target balance.`,
          id: `settings.usage.autoTopUp.target.error.missing`,
        },
        {
          defaultMessage: `Target balance must be a whole number.`,
          id: `settings.usage.autoTopUp.target.error.wholeNumber`,
        },
        {
          defaultMessage: `Bring my balance back to this amount if I hit my minimum`,
          id: `settings.usage.autoTopUp.target.helper`,
        },
        {
          defaultMessage: `Target balance`,
          id: `settings.usage.autoTopUp.target.label`,
        },
        {
          defaultMessage: `Auto-reload minimum balance`,
          id: `settings.usage.autoTopUp.threshold.ariaLabel`,
        },
        {
          defaultMessage: `Set the minimum balance to at least 125 credits.`,
          id: `settings.usage.autoTopUp.threshold.error.minimum`,
        },
        {
          defaultMessage: `Enter a minimum balance (at least 125 credits).`,
          id: `settings.usage.autoTopUp.threshold.error.missing`,
        },
        {
          defaultMessage: `Minimum balance must be a whole number.`,
          id: `settings.usage.autoTopUp.threshold.error.wholeNumber`,
        },
        {
          defaultMessage: `Automatically purchase credits when my balance drops below this amount`,
          id: `settings.usage.autoTopUp.threshold.helper`,
        },
        {
          defaultMessage: `Minimum balance`,
          id: `settings.usage.autoTopUp.threshold.label`,
        },
        {
          defaultMessage: `Failed to update auto reload`,
          id: `settings.usage.autoTopUp.update.error`,
        },
        {
          defaultMessage: `Updated auto reload settings`,
          id: `settings.usage.autoTopUp.update.success`,
        },
        {
          defaultMessage: `Could not load automatic reload settings`,
          id: `settings.usage.autoTopUp.workspace.loadError`,
        },
        {
          defaultMessage: `Updated daily. Bars carry the last observed balance forward between samples and estimate full allowance at resets. Balances and reset times are approximate.`,
          id: `settings.usage.balanceHistory.carriedBalanceHelp`,
        },
        {
          defaultMessage: `How your activity draws down your allowance`,
          id: `settings.usage.balanceHistory.description`,
        },
        {
          defaultMessage: `Balance history isn’t available yet`,
          id: `settings.usage.balanceHistory.empty`,
        },
        {
          defaultMessage: `History through {time}`,
          id: `settings.usage.balanceHistory.historyThroughCaption`,
        },
        { defaultMessage: `Now`, id: `settings.usage.balanceHistory.now` },
        {
          defaultMessage: `Recent usage isn’t available yet`,
          id: `settings.usage.balanceHistory.pendingAggregation`,
        },
        { defaultMessage: `Reset`, id: `settings.usage.balanceHistory.reset` },
        {
          defaultMessage: `Recent plan usage`,
          id: `settings.usage.balanceHistory.title`,
        },
        {
          defaultMessage: `View usage history`,
          id: `settings.usage.balanceHistory.viewHistory`,
        },
        {
          defaultMessage: `Plan limit window`,
          id: `settings.usage.balanceHistory.window`,
        },
        {
          defaultMessage: `{minutes, select, 300 {5-hour} other {Weekly}}`,
          id: `settings.usage.balanceHistory.windowLabel`,
        },
        {
          defaultMessage: `No banked reset activity in the past 30 days`,
          id: `settings.usage.bankedResetHistory.empty`,
        },
        {
          defaultMessage: `Couldn’t load banked reset history`,
          id: `settings.usage.bankedResetHistory.error`,
        },
        {
          defaultMessage: `Loading banked reset history…`,
          id: `settings.usage.bankedResetHistory.loading`,
        },
        {
          defaultMessage: `Show more`,
          id: `settings.usage.bankedResetHistory.more`,
        },
        {
          defaultMessage: `Past 30 days`,
          id: `settings.usage.bankedResetHistory.period`,
        },
        {
          defaultMessage: `Reset received`,
          id: `settings.usage.bankedResetHistory.received`,
        },
        {
          defaultMessage: `Reset used`,
          id: `settings.usage.bankedResetHistory.redeemed`,
        },
        {
          defaultMessage: `{balance, plural, one {# workspace credit} other {# workspace credits}}`,
          id: `settings.usage.businessCredits.balance.count`,
        },
        {
          defaultMessage: `Workspace credit balance unavailable`,
          id: `settings.usage.businessCredits.balanceUnknown`,
        },
        {
          defaultMessage: `Shared workspace credits let you keep using Work and Codex beyond included usage.`,
          id: `settings.usage.businessCredits.description`,
        },
        {
          defaultMessage: `Increase monthly limit`,
          id: `settings.usage.businessCredits.increaseLimit`,
        },
        {
          defaultMessage: `Loading workspace credits…`,
          id: `settings.usage.businessCredits.loading`,
        },
        {
          defaultMessage: `Monthly credit limits are set by your workspace owner.`,
          id: `settings.usage.businessCredits.member.description`,
        },
        {
          defaultMessage: `Shared workspace credits let you keep using Work and Codex beyond included usage. Monthly credit limits are set by your workspace owner.`,
          id: `settings.usage.businessCredits.member.unavailableDescription`,
        },
        {
          defaultMessage: `{remaining, number} of {limit, number} monthly credits left`,
          id: `settings.usage.businessCredits.monthlyRemaining`,
        },
        {
          defaultMessage: `Couldn’t load usage request settings`,
          id: `settings.usage.businessCredits.requestPolicy.error`,
        },
        {
          defaultMessage: `Loading usage request settings…`,
          id: `settings.usage.businessCredits.requestPolicy.loading`,
        },
        {
          defaultMessage: `Request more usage`,
          id: `settings.usage.businessCredits.requestUsage`,
        },
        {
          defaultMessage: `Workspace credits are unavailable`,
          id: `settings.usage.businessCredits.unavailable`,
        },
        {
          defaultMessage: `Your subscription is managed through your Apple account. You'll need to <cancel>cancel via iOS</cancel>`,
          id: `settings.usage.cancelPlan.appleDescription`,
        },
        {
          defaultMessage: `Your subscription is managed through your Google Play account. You'll need to <cancel>cancel via Android</cancel>`,
          id: `settings.usage.cancelPlan.googlePlayDescription`,
        },
        {
          defaultMessage: `Add more`,
          id: `settings.usage.credit.balance.addBusinessCredits`,
        },
        {
          defaultMessage: `Add more`,
          id: `settings.usage.credit.balance.addMore`,
        },
        {
          defaultMessage: `Automatic reload`,
          id: `settings.usage.credit.balance.automaticReload`,
        },
        {
          defaultMessage: `Toggle automatic reload`,
          id: `settings.usage.credit.balance.automaticReload.ariaLabel`,
        },
        {
          defaultMessage: `Automatic reload`,
          id: `settings.usage.credit.balance.autoReloadLabel`,
        },
        {
          defaultMessage: `Current balance`,
          id: `settings.usage.credit.balance.current`,
        },
        {
          defaultMessage: `Buy credits or turn on automatic reload to continue using Work and Codex when you reach usage limits. <link>Learn more</link>`,
          id: `settings.usage.credit.balance.description`,
        },
        {
          defaultMessage: `Up to {discountPercent, number}% off`,
          id: `settings.usage.credit.balance.discountOffer`,
        },
        {
          defaultMessage: `Gift credits`,
          id: `settings.usage.credit.balance.giftCredits`,
        },
        {
          defaultMessage: `Buy credits for someone else`,
          id: `settings.usage.credit.balance.giftCredits.description`,
        },
        {
          defaultMessage: `Manage auto-reload`,
          id: `settings.usage.credit.balance.manageAutoReload`,
        },
        {
          defaultMessage: `Buy credits to continue using Work and Codex when you reach usage limits`,
          id: `settings.usage.credit.balance.purchase.description`,
        },
        {
          defaultMessage: `Your remaining credits`,
          id: `settings.usage.credit.balance.readOnly.description`,
        },
        {
          defaultMessage: `Set up auto-reload`,
          id: `settings.usage.credit.balance.setupAutoReload`,
        },
        {
          defaultMessage: `Credits`,
          id: `settings.usage.credit.balance.title`,
        },
        {
          defaultMessage: `Allow other apps to use credits after reaching your usage limit`,
          id: `settings.usage.credit.chatpass.ariaLabel`,
        },
        {
          defaultMessage: `Applies to apps you’ve allowed to use your ChatGPT plan.`,
          id: `settings.usage.credit.chatpass.description`,
        },
        {
          defaultMessage: `Allow other apps to use credits after reaching your usage limit`,
          id: `settings.usage.credit.chatpass.title`,
        },
        {
          defaultMessage: `{credits, plural, one {# credit remaining} other {# credits remaining}}`,
          id: `settings.usage.credit.remaining.count`,
        },
        {
          defaultMessage: `Credit remaining unavailable`,
          id: `settings.usage.credit.remaining.unavailable`,
        },
        {
          defaultMessage: `Unlimited credit`,
          id: `settings.usage.credit.remaining.unlimited`,
        },
        {
          defaultMessage: `No credit usage recorded yet`,
          id: `settings.usage.creditHistory.empty`,
        },
        {
          defaultMessage: `Could not load credit usage history`,
          id: `settings.usage.creditHistory.error`,
        },
        { defaultMessage: `Next`, id: `settings.usage.creditHistory.next` },
        {
          defaultMessage: `Previous`,
          id: `settings.usage.creditHistory.previous`,
        },
        {
          defaultMessage: `{from}-{to} of {total} usage events`,
          id: `settings.usage.creditHistory.range`,
        },
        {
          defaultMessage: `Credit usage history`,
          id: `settings.usage.creditHistory.title`,
        },
        {
          defaultMessage: `Credits power Codex. Valid for 12 months. <link>View rate card</link>`,
          id: `settings.usage.creditReload.addCredits.description`,
        },
        {
          defaultMessage: `Credits power Codex. Valid for 12 months. View rate card`,
          id: `settings.usage.creditReload.addCredits.screenReaderDescription`,
        },
        {
          defaultMessage: `Add credits`,
          id: `settings.usage.creditReload.addCredits.title`,
        },
        {
          defaultMessage: `{creditQuantity, number} credits`,
          id: `settings.usage.creditReload.amount.credits`,
        },
        {
          defaultMessage: `{discountPercent, number}% off`,
          id: `settings.usage.creditReload.amount.discount`,
        },
        {
          defaultMessage: `Other`,
          id: `settings.usage.creditReload.amount.other`,
        },
        {
          defaultMessage: `Custom reload amount`,
          id: `settings.usage.creditReload.amount.other.ariaLabel`,
        },
        {
          defaultMessage: `—`,
          id: `settings.usage.creditReload.amount.pending`,
        },
        {
          defaultMessage: `Back`,
          id: `settings.usage.creditReload.autoReload.back`,
        },
        {
          defaultMessage: `Auto-reload`,
          id: `settings.usage.creditReload.autoReload.checkbox`,
        },
        {
          defaultMessage: `Automatically add credits when your balance runs low`,
          id: `settings.usage.creditReload.autoReload.checkboxDescription`,
        },
        {
          defaultMessage: `When my balance hits {thresholdAmount}, top up to {targetAmount}, up to {monthlyLimitAmount} per month`,
          id: `settings.usage.creditReload.autoReload.description`,
        },
        {
          defaultMessage: `When my balance hits {thresholdAmount}, top up to {targetAmount}, with no monthly maximum`,
          id: `settings.usage.creditReload.autoReload.description.noLimit`,
        },
        {
          defaultMessage: `If your balance falls below the minimum, Codex will automatically reload your credits`,
          id: `settings.usage.creditReload.autoReload.description.pending`,
        },
        {
          defaultMessage: `Failed to disable auto-reload`,
          id: `settings.usage.creditReload.autoReload.disable.error`,
        },
        {
          defaultMessage: `Disabled auto-reload`,
          id: `settings.usage.creditReload.autoReload.disable.success`,
        },
        {
          defaultMessage: `Minimum reload amount`,
          id: `settings.usage.creditReload.autoReload.discount.reloadAmount.label`,
        },
        {
          defaultMessage: `Enable auto-reload`,
          id: `settings.usage.creditReload.autoReload.enable`,
        },
        {
          defaultMessage: `Failed to enable auto-reload`,
          id: `settings.usage.creditReload.autoReload.enable.error`,
        },
        {
          defaultMessage: `Enabled auto-reload`,
          id: `settings.usage.creditReload.autoReload.enable.success`,
        },
        {
          defaultMessage: `Manage auto-reload`,
          id: `settings.usage.creditReload.autoReload.manage.title`,
        },
        {
          defaultMessage: `Automatically add credits when your balance runs low`,
          id: `settings.usage.creditReload.autoReload.modalDescription`,
        },
        {
          defaultMessage: `Automatically purchase credits when you’re running low`,
          id: `settings.usage.creditReload.autoReload.offer.description.v2`,
        },
        {
          defaultMessage: `Auto-reload`,
          id: `settings.usage.creditReload.autoReload.offer.title`,
        },
        {
          defaultMessage: `Save`,
          id: `settings.usage.creditReload.autoReload.save`,
        },
        {
          defaultMessage: `Set up auto-reload`,
          id: `settings.usage.creditReload.autoReload.setup.title`,
        },
        {
          defaultMessage: `Turn off`,
          id: `settings.usage.creditReload.autoReload.turnOff`,
        },
        {
          defaultMessage: `Turn auto-reload off`,
          id: `settings.usage.creditReload.autoReload.turnOffDiscounted`,
        },
        {
          defaultMessage: `Turn on auto-reload`,
          id: `settings.usage.creditReload.autoReload.turnOn`,
        },
        {
          defaultMessage: `Failed to update auto-reload`,
          id: `settings.usage.creditReload.autoReload.update.error`,
        },
        {
          defaultMessage: `Updated auto-reload settings`,
          id: `settings.usage.creditReload.autoReload.update.success`,
        },
        { defaultMessage: `Close`, id: `settings.usage.creditReload.close` },
        {
          defaultMessage: `Continue to checkout`,
          id: `settings.usage.creditReload.continueToCheckout`,
        },
        {
          defaultMessage: `Current balance: {balance}`,
          id: `settings.usage.creditReload.currentBalance`,
        },
        {
          defaultMessage: `Current balance unavailable`,
          id: `settings.usage.creditReload.currentBalance.unavailable`,
        },
        {
          defaultMessage: `Enter credits in increments of {quantityStep, number}`,
          id: `settings.usage.creditReload.error.increment`,
        },
        {
          defaultMessage: `Enter an amount that converts to a whole number of credits`,
          id: `settings.usage.creditReload.error.invalidCurrencyAmount`,
        },
        {
          defaultMessage: `Enter no more than {maximumQuantity, number} credits`,
          id: `settings.usage.creditReload.error.maximum`,
        },
        {
          defaultMessage: `Target balance must be at most {maximumAmount}.`,
          id: `settings.usage.creditReload.error.maximumCurrency`,
        },
        {
          defaultMessage: `Enter at least {minimumQuantity, number} credits`,
          id: `settings.usage.creditReload.error.minimum`,
        },
        {
          defaultMessage: `Set the minimum balance to at least {minimumAmount}.`,
          id: `settings.usage.creditReload.error.minimumCurrency`,
        },
        {
          defaultMessage: `Enter an amount`,
          id: `settings.usage.creditReload.error.missing`,
        },
        {
          defaultMessage: `Enter a minimum balance (at least {minimumAmount}).`,
          id: `settings.usage.creditReload.error.missingMinimumCurrency`,
        },
        {
          defaultMessage: `Set the monthly limit high enough to cover one reload`,
          id: `settings.usage.creditReload.error.monthlyLimit`,
        },
        {
          defaultMessage: `Set the target balance at least {minimumQuantity, number} credits above the minimum balance`,
          id: `settings.usage.creditReload.error.targetBalance`,
        },
        {
          defaultMessage: `Enter a whole number of credits`,
          id: `settings.usage.creditReload.error.wholeNumber`,
        },
        {
          defaultMessage: `The initial reload for an estimated {amount} failed. <managePayment>Update your payment method</managePayment>`,
          id: `settings.usage.creditReload.immediateTopUpFailure.amount`,
        },
        {
          defaultMessage: `The initial reload failed. <managePayment>Update your payment method</managePayment>`,
          id: `settings.usage.creditReload.immediateTopUpFailure.generic`,
        },
        {
          defaultMessage: `Cancel`,
          id: `settings.usage.creditReload.load.cancel`,
        },
        {
          defaultMessage: `Could not load credit settings`,
          id: `settings.usage.creditReload.load.error`,
        },
        {
          defaultMessage: `Loading credit settings…`,
          id: `settings.usage.creditReload.load.loading`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.usage.creditReload.load.retry`,
        },
        {
          defaultMessage: `Unable to open payment settings right now. Please try again`,
          id: `settings.usage.creditReload.managePayment.error`,
        },
        {
          defaultMessage: `Minimum balance`,
          id: `settings.usage.creditReload.minimumBalance`,
        },
        {
          defaultMessage: `Minimum balance`,
          id: `settings.usage.creditReload.minimumBalance.ariaLabel`,
        },
        {
          defaultMessage: `Minimum balance`,
          id: `settings.usage.creditReload.minimumBalance.discounted.ariaLabel.v2`,
        },
        {
          defaultMessage: `Automatically purchase credits when my balance drops below this amount`,
          id: `settings.usage.creditReload.minimumBalance.discounted.tooltip`,
        },
        {
          defaultMessage: `About minimum balance`,
          id: `settings.usage.creditReload.minimumBalance.discounted.tooltip.ariaLabel`,
        },
        {
          defaultMessage: `Minimum balance`,
          id: `settings.usage.creditReload.minimumBalance.discounted.v2`,
        },
        {
          defaultMessage: `Purchase credits so you can continue using Codex if your usage runs out. <link>View rate card</link>`,
          id: `settings.usage.creditReload.oneTimePurchase.description`,
        },
        {
          defaultMessage: `Purchase credits so you can continue using Codex if your usage runs out. View rate card`,
          id: `settings.usage.creditReload.oneTimePurchase.screenReaderDescription`,
        },
        {
          defaultMessage: `One time credit purchase`,
          id: `settings.usage.creditReload.oneTimePurchase.title`,
        },
        {
          defaultMessage: `Maximum monthly spend`,
          id: `settings.usage.creditReload.spendLimit`,
        },
        {
          defaultMessage: `Monthly reload spend limit`,
          id: `settings.usage.creditReload.spendLimit.ariaLabel`,
        },
        {
          defaultMessage: `Maximum monthly spend (optional)`,
          id: `settings.usage.creditReload.spendLimit.discounted.ariaLabel`,
        },
        {
          defaultMessage: `Maximum monthly spend must cover the minimum balance plus the reload amount`,
          id: `settings.usage.creditReload.spendLimit.discounted.error`,
        },
        {
          defaultMessage: `(Optional)`,
          id: `settings.usage.creditReload.spendLimit.optional`,
        },
        {
          defaultMessage: `(optional)`,
          id: `settings.usage.creditReload.spendLimit.optional.discounted`,
        },
        {
          defaultMessage: `No limit`,
          id: `settings.usage.creditReload.spendLimit.placeholder`,
        },
        {
          defaultMessage: `View rate card`,
          id: `settings.usage.creditReload.viewRateCard`,
        },
        {
          defaultMessage: `{value, number} {value, plural, one {credit} other {credits}}`,
          id: `settings.usage.credits.value`,
        },
        {
          defaultMessage: `No daily usage recorded yet`,
          id: `settings.usage.daily.empty`,
        },
        {
          defaultMessage: `Could not load daily usage`,
          id: `settings.usage.daily.error`,
        },
        {
          defaultMessage: `Usage data is approximate and may be delayed by up to 6 hours`,
          id: `settings.usage.daily.subtitle`,
        },
        { defaultMessage: `Daily usage`, id: `settings.usage.daily.title` },
        {
          defaultMessage: `Loading usage history…`,
          id: `settings.usage.history.loading`,
        },
        { defaultMessage: `Retry`, id: `settings.usage.history.retry` },
        {
          defaultMessage: `Add credits to keep going`,
          id: `settings.usage.limits.addCredits`,
        },
        {
          defaultMessage: `Buy an instant reset`,
          id: `settings.usage.limits.buyReset.button`,
        },
        {
          defaultMessage: `Reset your usage limits now`,
          id: `settings.usage.limits.buyReset.label`,
        },
        {
          defaultMessage: `This is not a banked reset. Buying an instant reset will reset your limits immediately.`,
          id: `settings.usage.limits.buyReset.tooltip`,
        },
        {
          defaultMessage: `How buying a reset works`,
          id: `settings.usage.limits.buyReset.tooltipLabel`,
        },
        {
          defaultMessage: `Request more usage`,
          id: `settings.usage.limits.customRequestIncrease`,
        },
        {
          defaultMessage: `Daily usage limit`,
          id: `settings.usage.limits.day.label`,
        },
        {
          defaultMessage: `5 hour usage limit`,
          id: `settings.usage.limits.fiveHour.label`,
        },
        {
          defaultMessage: `Usage limit`,
          id: `settings.usage.limits.genericWindow.label`,
        },
        {
          defaultMessage: `Monthly limit`,
          id: `settings.usage.limits.monthly.billingLabel`,
        },
        {
          defaultMessage: `Monthly credits used`,
          id: `settings.usage.limits.monthly.billingProgressAriaLabel`,
        },
        {
          defaultMessage: `{used} of {limit} credits used · Est. {usedCost} of {limitCost} used`,
          id: `settings.usage.limits.monthly.creditsAndEstimatedSpendUsed`,
        },
        {
          defaultMessage: `{used} of {limit} credits used`,
          id: `settings.usage.limits.monthly.creditsUsed`,
        },
        {
          defaultMessage: `Your usage this month`,
          id: `settings.usage.limits.monthly.currentUsage`,
        },
        {
          defaultMessage: `{credits, plural, one {# credit} other {# credits}}`,
          id: `settings.usage.limits.monthly.currentUsageCredits`,
        },
        {
          defaultMessage: `{credits, plural, one {# credit} other {# credits}} · Est. {cost}`,
          id: `settings.usage.limits.monthly.currentUsageCreditsAndEstimatedSpend`,
        },
        {
          defaultMessage: `Monthly usage limit`,
          id: `settings.usage.limits.monthly.label`,
        },
        {
          defaultMessage: `Your admin hasn’t set a usage limit`,
          id: `settings.usage.limits.monthly.none`,
        },
        {
          defaultMessage: `{remaining}% remaining`,
          id: `settings.usage.limits.monthly.progress.remaining`,
        },
        {
          defaultMessage: `Monthly usage remaining`,
          id: `settings.usage.limits.monthly.progress.remainingAriaLabel`,
        },
        {
          defaultMessage: `Monthly spend used`,
          id: `settings.usage.limits.monthly.usdProgressAriaLabel`,
        },
        {
          defaultMessage: `{used} of {limit} used`,
          id: `settings.usage.limits.monthly.usdUsed`,
        },
        {
          defaultMessage: `Shared across Codex, Work, Workspace Agents, and ChatGPT for Excel. Chat conversations are not included.`,
          id: `settings.usage.limits.plan.subtitle`,
        },
        {
          defaultMessage: `Plan limits`,
          id: `settings.usage.limits.plan.title`,
        },
        {
          defaultMessage: `Usage remaining`,
          id: `settings.usage.limits.progress.ariaLabel`,
        },
        {
          defaultMessage: `{remaining}% left`,
          id: `settings.usage.limits.progress.remaining`,
        },
        { defaultMessage: `Cancel`, id: `settings.usage.limits.requestCancel` },
        {
          defaultMessage: `Request more usage`,
          id: `settings.usage.limits.requestIncrease`,
        },
        {
          defaultMessage: `Justification`,
          id: `settings.usage.limits.requestJustificationLabel`,
        },
        {
          defaultMessage: `Tell your admin why you need more usage`,
          id: `settings.usage.limits.requestJustificationPlaceholder`,
        },
        {
          defaultMessage: `Enter a justification to submit your request`,
          id: `settings.usage.limits.requestMissingJustification`,
        },
        {
          defaultMessage: `Your request is pending admin review.`,
          id: `settings.usage.limits.requestPending`,
        },
        {
          defaultMessage: `Submit request`,
          id: `settings.usage.limits.requestSave`,
        },
        {
          defaultMessage: `Request submitted`,
          id: `settings.usage.limits.requestSaved`,
        },
        {
          defaultMessage: `Could not save your request. Please try again`,
          id: `settings.usage.limits.requestSaveError`,
        },
        {
          defaultMessage: `Update request`,
          id: `settings.usage.limits.requestUpdate`,
        },
        {
          defaultMessage: `Request updated`,
          id: `settings.usage.limits.requestUpdated`,
        },
        {
          defaultMessage: `GPT-5.3-Codex-Spark usage limits`,
          id: `settings.usage.limits.spark.title`,
        },
        {
          defaultMessage: `General usage limits`,
          id: `settings.usage.limits.title`,
        },
        {
          defaultMessage: `Update pending request`,
          id: `settings.usage.limits.updatePendingRequest`,
        },
        {
          defaultMessage: `Weekly usage limit`,
          id: `settings.usage.limits.week.label`,
        },
        {
          defaultMessage: `Resets {time}`,
          id: `settings.usage.limits.window.resetAt`,
        },
        {
          defaultMessage: `Could not load usage settings.`,
          id: `settings.usage.load.error`,
        },
        {
          defaultMessage: `Loading usage settings…`,
          id: `settings.usage.load.loading`,
        },
        { defaultMessage: `Retry`, id: `settings.usage.load.retry` },
        { defaultMessage: `Overview`, id: `settings.usage.overviewTab` },
        { defaultMessage: `Usage`, id: `settings.usage.pageTitle` },
        {
          defaultMessage: `5-hour limit`,
          id: `settings.usage.personalLimits.fiveHour`,
        },
        {
          defaultMessage: `Resets in {days}d {hours}h`,
          id: `settings.usage.personalLimits.resetsInDaysHours`,
        },
        {
          defaultMessage: `Resets in {hours}h {minutes}m`,
          id: `settings.usage.personalLimits.resetsInHoursMinutes`,
        },
        {
          defaultMessage: `Resets in {minutes}m`,
          id: `settings.usage.personalLimits.resetsInMinutes`,
        },
        {
          defaultMessage: `Resets now`,
          id: `settings.usage.personalLimits.resetsNow`,
        },
        {
          defaultMessage: `Shared across Codex, Work, Workspace Agents, and ChatGPT for Excel. Chat conversations are not included.`,
          id: `settings.usage.personalLimits.sharedDescription`,
        },
        {
          defaultMessage: `Plan limits`,
          id: `settings.usage.personalLimits.title`,
        },
        {
          defaultMessage: `Shared across Codex, Work, Workspace Agents, and ChatGPT for Excel. Chat conversations are not included. To increase usage, <upgrade>upgrade your plan</upgrade>`,
          id: `settings.usage.personalLimits.upgradeDescription`,
        },
        {
          defaultMessage: `Weekly limit`,
          id: `settings.usage.personalLimits.weekly`,
        },
        { defaultMessage: `ChatGPT Free`, id: `settings.usage.plan.free` },
        { defaultMessage: `ChatGPT Go`, id: `settings.usage.plan.go` },
        {
          defaultMessage: `Your subscription is managed through ChatGPT. Go to <cancel>Settings > Billing on Web</cancel> to manage or cancel your plan`,
          id: `settings.usage.plan.manageOnWebDescription`,
        },
        {
          defaultMessage: `{price} / month`,
          id: `settings.usage.plan.monthlyPrice`,
        },
        { defaultMessage: `ChatGPT Plus`, id: `settings.usage.plan.plus` },
        {
          defaultMessage: `ChatGPT {plan, select, prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}`,
          id: `settings.usage.plan.pro.numberedTiers`,
        },
        { defaultMessage: `Your plan`, id: `settings.usage.plan.title` },
        { defaultMessage: `View plans`, id: `settings.usage.plan.view` },
        {
          defaultMessage: `Successfully upgraded plan`,
          id: `settings.usage.pricingPlanPage.subscriptionUpdate.upgradeSucceeded`,
        },
        {
          defaultMessage: `Give codex the ability to use a reset when you explicitly request it during a conversation, and your current limit has 10% or less remaining. Resets are never used automatically.`,
          id: `settings.usage.resets.agentEnabled.description`,
        },
        {
          defaultMessage: `Couldn’t update usage reset setting`,
          id: `settings.usage.resets.agentEnabled.error`,
        },
        {
          defaultMessage: `Allow Codex to use resets`,
          id: `settings.usage.resets.agentEnabled.label`,
        },
        { defaultMessage: `Confirm`, id: `settings.usage.resets.confirmReset` },
        {
          defaultMessage: `Use a reset to restore your 5-hour limit, weekly limit, or both`,
          id: `settings.usage.resets.description`,
        },
        {
          defaultMessage: `No resets available`,
          id: `settings.usage.resets.empty`,
        },
        {
          defaultMessage: `Expires {date}`,
          id: `settings.usage.resets.expiresOnDate`,
        },
        {
          defaultMessage: `Expires {date}`,
          id: `settings.usage.resets.expiresWithTimeZone`,
        },
        {
          defaultMessage: `Usage reset`,
          id: `settings.usage.resets.fallbackTitle`,
        },
        {
          defaultMessage: `Couldn’t load usage limit resets`,
          id: `settings.usage.resets.loadError`,
        },
        {
          defaultMessage: `Loading usage limit resets…`,
          id: `settings.usage.resets.loading`,
        },
        { defaultMessage: `Retry`, id: `settings.usage.resets.retry` },
        {
          defaultMessage: `Usage limits reset`,
          id: `settings.usage.resets.success`,
        },
        {
          defaultMessage: `Available <count>{availableCount}</count>`,
          id: `settings.usage.resets.tabs.available.label`,
        },
        { defaultMessage: `History`, id: `settings.usage.resets.tabs.history` },
        {
          defaultMessage: `Usage limit resets`,
          id: `settings.usage.resets.tabs.label`,
        },
        {
          defaultMessage: `Usage limit resets`,
          id: `settings.usage.resets.title`,
        },
        { defaultMessage: `Use reset`, id: `settings.usage.resets.useReset` },
        {
          defaultMessage: `Back`,
          id: `settings.usage.subscriptionScheduleConflict.back`,
        },
        {
          defaultMessage: `Go to billing settings`,
          id: `settings.usage.subscriptionScheduleConflict.billingSettings`,
        },
        {
          defaultMessage: `Confirm plan changes`,
          id: `settings.usage.subscriptionScheduleConflict.title`,
        },
        {
          defaultMessage: `Cancel your upcoming subscription change to continue`,
          id: `settings.usage.subscriptionScheduleConflict.upgradeExplanation`,
        },
        {
          defaultMessage: `Couldn't load app limits`,
          id: `settings.usage.subscriptionSharing.apps.loadError`,
        },
        {
          defaultMessage: `Loading app limits…`,
          id: `settings.usage.subscriptionSharing.apps.loading`,
        },
        {
          defaultMessage: `Plan limit for {app}`,
          id: `settings.usage.subscriptionSharing.apps.planLimitLabel`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.usage.subscriptionSharing.apps.retry`,
        },
        {
          defaultMessage: `Allow {app} to use plan limits`,
          id: `settings.usage.subscriptionSharing.apps.usePlanLimitsLabel`,
        },
        {
          defaultMessage: `Couldn’t load credit preference`,
          id: `settings.usage.subscriptionSharing.credits.loadError`,
        },
        {
          defaultMessage: `Loading credit preference…`,
          id: `settings.usage.subscriptionSharing.credits.loading`,
        },
        {
          defaultMessage: `Set limits for each app’s use of your ChatGPT plan and credits.`,
          id: `settings.usage.subscriptionSharing.description`,
        },
        {
          defaultMessage: `App limits`,
          id: `settings.usage.subscriptionSharing.title`,
        },
        {
          defaultMessage: `Access tokens`,
          id: `settings.usage.surface.agentIdentity`,
        },
        { defaultMessage: `CLI`, id: `settings.usage.surface.cli` },
        {
          defaultMessage: `Desktop App`,
          id: `settings.usage.surface.desktopApp`,
        },
        { defaultMessage: `Exec`, id: `settings.usage.surface.exec` },
        { defaultMessage: `GitHub`, id: `settings.usage.surface.github` },
        {
          defaultMessage: `GitHub code review`,
          id: `settings.usage.surface.githubCodeReview`,
        },
        { defaultMessage: `JetBrains`, id: `settings.usage.surface.jetbrains` },
        { defaultMessage: `Linear`, id: `settings.usage.surface.linear` },
        { defaultMessage: `Mobile`, id: `settings.usage.surface.mobile` },
        { defaultMessage: `Other`, id: `settings.usage.surface.other` },
        { defaultMessage: `SDK`, id: `settings.usage.surface.sdk` },
        { defaultMessage: `Slack`, id: `settings.usage.surface.slack` },
        {
          defaultMessage: `Uncategorized`,
          id: `settings.usage.surface.unknown`,
        },
        { defaultMessage: `Extension`, id: `settings.usage.surface.vscode` },
        { defaultMessage: `Cloud`, id: `settings.usage.surface.web` },
        {
          defaultMessage: `Desktop (Work)`,
          id: `settings.usage.surface.workDesktop`,
        },
        { defaultMessage: `Mobile`, id: `settings.usage.surface.workMobile` },
        { defaultMessage: `Web`, id: `settings.usage.surface.workWeb` },
        { defaultMessage: `Usage sections`, id: `settings.usage.tabsLabel` },
        {
          defaultMessage: `We couldn’t confirm a usable card. Select an eligible card or add a different card. If loading failed, use Retry above.`,
          id: `wham.usageDashboard.autoTopOff.paymentMethodSelect.addNeedsReconciliation`,
        },
      ],
      "usage-code-review": [
        {
          defaultMessage: `{chart, select, issues {Issues found by Codex code review during the selected time period} reviews {Pull requests reviewed by Codex during the selected time period} priorities {Issues found by Codex code review grouped by priority during the selected time period} reactions {Reactions to Codex code review comments during the selected time period} sentiment {Share of code review reactions grouped by reaction type during the selected time period} other {Code review activity during the selected time period}}`,
          id: `settings.usage.billing.codeReview.chart.info`,
        },
        {
          defaultMessage: `{chart, select, issues {More information about issues found} reviews {More information about PRs reviewed} priorities {More information about issues by priority} reactions {More information about reactions} sentiment {More information about reaction sentiment} other {More information about code review}}`,
          id: `settings.usage.billing.codeReview.chart.infoLabel`,
        },
        {
          defaultMessage: `{chart, select, issues {Issues found} reviews {PRs reviewed} priorities {Issues by priority} reactions {Reactions} sentiment {Reaction sentiment} other {Code review}}`,
          id: `settings.usage.billing.codeReview.chart.title`,
        },
        {
          defaultMessage: `{chart, select, issues {Issues found} reviews {PRs reviewed} priorities {Issues by priority} reactions {Reactions} sentiment {Reaction sentiment} other {Code review}}`,
          id: `settings.usage.billing.codeReview.chartLabel`,
        },
        {
          defaultMessage: `Code review time range`,
          id: `settings.usage.billing.codeReview.periodLabel`,
        },
        {
          defaultMessage: `Other`,
          id: `settings.usage.billing.codeReview.priorityOther`,
        },
        {
          defaultMessage: `{percentage} positive`,
          id: `settings.usage.billing.codeReview.sentiment.summary`,
        },
        {
          defaultMessage: `{series, select, issues {Issues found} reviews {PRs reviewed} p0 {P0} p1 {P1} p2 {P2} plus1 {👍 reactions} minus1 {👎 reactions} other {Other reactions}}`,
          id: `settings.usage.billing.codeReview.series`,
        },
        {
          defaultMessage: `Code review`,
          id: `settings.usage.billing.codeReview.title`,
        },
      ],
      voice: [
        { defaultMessage: `Cove`, id: `settings-search.literal.0d115bff8b2b` },
        { defaultMessage: `Arbor`, id: `settings-search.literal.140b699556dd` },
        { defaultMessage: `Sol`, id: `settings-search.literal.1eff4fe9d792` },
        { defaultMessage: `Vale`, id: `settings-search.literal.2da81318942b` },
        {
          defaultMessage: `Breeze`,
          id: `settings-search.literal.4eb252aaaad9`,
        },
        { defaultMessage: `Maple`, id: `settings-search.literal.6aed83ffe52c` },
        { defaultMessage: `Ember`, id: `settings-search.literal.afbf995e0003` },
        {
          defaultMessage: `Spruce`,
          id: `settings-search.literal.d242e195607b`,
        },
        {
          defaultMessage: `Juniper`,
          id: `settings-search.literal.fde14f6749a9`,
        },
        {
          defaultMessage: `Choose the voice used for voice chat and read aloud`,
          id: `settings.chatGpt.voice.description`,
        },
        {
          defaultMessage: `Intelligence`,
          id: `settings.chatGpt.voice.intelligence`,
        },
        {
          defaultMessage: `High`,
          id: `settings.chatGpt.voice.intelligence.high`,
        },
        {
          defaultMessage: `Instant`,
          id: `settings.chatGpt.voice.intelligence.instant`,
        },
        {
          defaultMessage: `Medium`,
          id: `settings.chatGpt.voice.intelligence.medium`,
        },
        { defaultMessage: `Language`, id: `settings.chatGpt.voice.language` },
        { defaultMessage: `Model`, id: `settings.chatGpt.voice.model` },
        {
          defaultMessage: `Advanced`,
          id: `settings.chatGpt.voice.model.advanced`,
        },
        {
          defaultMessage: `Standard`,
          id: `settings.chatGpt.voice.model.standard`,
        },
        { defaultMessage: `Live`, id: `settings.chatGpt.voice.model.wingman` },
        {
          defaultMessage: `Could not update voice settings`,
          id: `settings.chatGpt.voice.updateError`,
        },
        { defaultMessage: `Voice`, id: `settings.chatGpt.voice.voice` },
        { defaultMessage: `Dictation`, id: `settings.general.dictation` },
        {
          defaultMessage: `Add entry`,
          id: `settings.general.dictationDictionary.addEntry`,
        },
        {
          defaultMessage: `Words or phrases dictation should recognize`,
          id: `settings.general.dictationDictionary.description`,
        },
        {
          defaultMessage: `Dictionary entry {index}`,
          id: `settings.general.dictationDictionary.entryLabel`,
        },
        {
          defaultMessage: `Dictation dictionary`,
          id: `settings.general.dictationDictionary.label`,
        },
        {
          defaultMessage: `Remove dictionary entry {index}`,
          id: `settings.general.dictationDictionary.removeEntry`,
        },
        {
          defaultMessage: `Recording actions`,
          id: `settings.general.globalDictationHistory.actions`,
        },
        {
          defaultMessage: `{status, select, recording {Recording in progress} cancelled {Recording cancelled} interrupted {Recording interrupted} other {Recording saved}}`,
          id: `settings.general.globalDictationHistory.audioOnly`,
        },
        {
          defaultMessage: `Copy dictation`,
          id: `settings.general.globalDictationHistory.copy`,
        },
        {
          defaultMessage: `Delete recording`,
          id: `settings.general.globalDictationHistory.delete`,
        },
        {
          defaultMessage: `Download recording`,
          id: `settings.general.globalDictationHistory.download`,
        },
        {
          defaultMessage: `Recent recordings`,
          id: `settings.general.globalDictationHistory.emptyTitle`,
        },
        {
          defaultMessage: `Your last {count} recordings are saved on this device`,
          id: `settings.general.globalDictationHistory.recoveryDescription`,
        },
        {
          defaultMessage: `Retry`,
          id: `settings.general.globalDictationHistory.retry`,
        },
        {
          defaultMessage: `Retry transcription`,
          id: `settings.general.globalDictationHistory.retryTranscription`,
        },
        {
          defaultMessage: `Dictation shortcut capture`,
          id: `settings.general.globalDictationHotkey.captureAriaLabel`,
        },
        {
          defaultMessage: `Hold to dictate, or double-tap for hands-free`,
          id: `settings.general.globalDictationHotkey.description`,
        },
        {
          defaultMessage: `Failed to update dictation shortcut`,
          id: `settings.general.globalDictationHotkey.errorGeneric`,
        },
        {
          defaultMessage: `Dictation shortcut`,
          id: `settings.general.globalDictationHotkey.label`,
        },
        {
          defaultMessage: `Off`,
          id: `settings.general.globalDictationHotkey.off`,
        },
        {
          defaultMessage: `Single-tap shortcut capture`,
          id: `settings.general.globalDictationToggleHotkey.captureAriaLabel`,
        },
        {
          defaultMessage: `Press once to start, and again to finish`,
          id: `settings.general.globalDictationToggleHotkey.description`,
        },
        {
          defaultMessage: `Failed to update single-tap dictation shortcut`,
          id: `settings.general.globalDictationToggleHotkey.errorGeneric`,
        },
        {
          defaultMessage: `Single-tap shortcut`,
          id: `settings.general.globalDictationToggleHotkey.label`,
        },
        {
          defaultMessage: `Used for voice chat and dictation`,
          id: `settings.general.microphoneInput.description`,
        },
        {
          defaultMessage: `No microphones found`,
          id: `settings.general.microphoneInput.empty`,
        },
        {
          defaultMessage: `Microphone {index}`,
          id: `settings.general.microphoneInput.fallbackDeviceLabel`,
        },
        {
          defaultMessage: `Microphone`,
          id: `settings.general.microphoneInput.label`,
        },
        {
          defaultMessage: `Unable to load microphones`,
          id: `settings.general.microphoneInput.loadError`,
        },
        {
          defaultMessage: `Loading microphones`,
          id: `settings.general.microphoneInput.loading`,
        },
        {
          defaultMessage: `Could not save microphone selection`,
          id: `settings.general.microphoneInput.saveError`,
        },
        {
          defaultMessage: `Selected microphone`,
          id: `settings.general.microphoneInput.selected`,
        },
        {
          defaultMessage: `System default`,
          id: `settings.general.microphoneInput.systemDefault`,
        },
        {
          defaultMessage: `Unavailable microphone`,
          id: `settings.general.microphoneInput.unavailable`,
        },
        {
          defaultMessage: `Microphone selection is not available on this device`,
          id: `settings.general.microphoneInput.unsupported`,
        },
        { defaultMessage: `Voice chat`, id: `settings.general.realtimeVoice` },
        {
          defaultMessage: `Unable to verify voice chat access`,
          id: `settings.general.realtimeVoice.accessError`,
        },
        {
          defaultMessage: `Checking voice chat access…`,
          id: `settings.general.realtimeVoice.accessLoading`,
        },
        {
          defaultMessage: `Unable to load voice settings`,
          id: `settings.general.realtimeVoice.loadError`,
        },
        {
          defaultMessage: `Loading…`,
          id: `settings.general.realtimeVoice.loading`,
        },
        { defaultMessage: `Retry`, id: `settings.general.realtimeVoice.retry` },
        {
          defaultMessage: `Your account or workspace does not have access to voice chat`,
          id: `settings.general.realtimeVoice.unavailable.description`,
        },
        {
          defaultMessage: `Voice chat unavailable`,
          id: `settings.general.realtimeVoice.unavailable.label`,
        },
        {
          defaultMessage: `Easygoing and versatile`,
          id: `settings.general.realtimeVoice.voice.arbor.description`,
        },
        {
          defaultMessage: `Animated and earnest`,
          id: `settings.general.realtimeVoice.voice.breeze.description`,
        },
        {
          defaultMessage: `Composed and direct`,
          id: `settings.general.realtimeVoice.voice.cove.description`,
        },
        {
          defaultMessage: `Choose the voice Codex uses for new voice chats`,
          id: `settings.general.realtimeVoice.voice.description`,
        },
        {
          defaultMessage: `Confident and optimistic`,
          id: `settings.general.realtimeVoice.voice.ember.description`,
        },
        {
          defaultMessage: `Open and upbeat`,
          id: `settings.general.realtimeVoice.voice.juniper.description`,
        },
        {
          defaultMessage: `Voice`,
          id: `settings.general.realtimeVoice.voice.label`,
        },
        {
          defaultMessage: `Cheerful and candid`,
          id: `settings.general.realtimeVoice.voice.maple.description`,
        },
        {
          defaultMessage: `Savvy and relaxed`,
          id: `settings.general.realtimeVoice.voice.sol.description`,
        },
        {
          defaultMessage: `Calm and affirming`,
          id: `settings.general.realtimeVoice.voice.spruce.description`,
        },
        {
          defaultMessage: `Bright and inquisitive`,
          id: `settings.general.realtimeVoice.voice.vale.description`,
        },
        {
          defaultMessage: `Voice chat hotkey capture`,
          id: `settings.general.realtimeVoiceHotkey.captureAriaLabel`,
        },
        {
          defaultMessage: `Start voice chat from anywhere on desktop`,
          id: `settings.general.realtimeVoiceHotkey.description`,
        },
        {
          defaultMessage: `Failed to update voice chat hotkey`,
          id: `settings.general.realtimeVoiceHotkey.errorGeneric`,
        },
        {
          defaultMessage: `Voice chat hotkey`,
          id: `settings.general.realtimeVoiceHotkey.label`,
        },
        {
          defaultMessage: `Off`,
          id: `settings.general.realtimeVoiceHotkey.off`,
        },
        {
          defaultMessage: `Enable screen context for voice chat`,
          id: `settings.general.realtimeVoiceScreenContext.ariaLabel`,
        },
        {
          defaultMessage: `Let Codex inspect the foreground app when you refer to what's on screen. macOS asks for access the first time Codex needs it`,
          id: `settings.general.realtimeVoiceScreenContext.description`,
        },
        {
          defaultMessage: `Screen context`,
          id: `settings.general.realtimeVoiceScreenContext.label`,
        },
        {
          defaultMessage: `Show all recordings`,
          id: `settings.voice.allRecordings`,
        },
        { defaultMessage: `Advanced`, id: `settings.voice.dictation.advanced` },
        {
          defaultMessage: `Choose a different shortcut for single-tap dictation`,
          id: `settings.voice.dictation.shortcutConflict`,
        },
        {
          defaultMessage: `Dictation is not available on this device`,
          id: `settings.voice.dictation.unsupported`,
        },
        {
          defaultMessage: `Play sounds when dictation starts and stops`,
          id: `settings.voice.dictationSounds.description`,
        },
        {
          defaultMessage: `Dictation sounds`,
          id: `settings.voice.dictationSounds.label`,
        },
        {
          defaultMessage: `Toggle dictation sounds`,
          id: `settings.voice.dictationSounds.toggleLabel`,
        },
        {
          defaultMessage: `Words or phrases dictation should recognize`,
          id: `settings.voice.dictionary.description`,
        },
        { defaultMessage: `Manage`, id: `settings.voice.dictionary.manage` },
        {
          defaultMessage: `Download audio`,
          id: `settings.voice.downloadRecovered`,
        },
        { defaultMessage: `General`, id: `settings.voice.general` },
        { defaultMessage: `Loading…`, id: `settings.voice.language.loading` },
        { defaultMessage: `Retry`, id: `settings.voice.language.retry` },
        {
          defaultMessage: `Could not update voice language`,
          id: `settings.voice.language.updateError`,
        },
        {
          defaultMessage: `Voice dictionary`,
          id: `speechSettings.content.customDictionary.page.title`,
        },
      ],
      "work-settings": [
        {
          defaultMessage: `Ask for approval`,
          id: `composer.permissionsDropdown.default.approvalOptionLabel`,
        },
        {
          defaultMessage: `Approve for me`,
          id: `composer.permissionsDropdown.guardianApproval.triggerLabel`,
        },
        {
          defaultMessage: `Change permissions`,
          id: `composer.permissionsDropdown.trigger.tooltip`,
        },
        {
          defaultMessage: `Work network access`,
          id: `settings.chatGpt.dataControls.networkAccess`,
        },
        {
          defaultMessage: `Allow Work network access`,
          id: `settings.chatGpt.dataControls.networkAccess.ariaLabel`,
        },
        {
          defaultMessage: `Could not load or save Work network access. Reload and try again`,
          id: `settings.chatGpt.networkAccess.error`,
        },
        {
          defaultMessage: `Reload`,
          id: `settings.chatGpt.networkAccess.reload`,
        },
        {
          defaultMessage: `Efforts shown in model picker`,
          id: `workPreferences.availableEfforts`,
        },
        {
          defaultMessage: `Follow your saved Work settings`,
          id: `workPreferences.composer.defaultsDescription`,
        },
        {
          defaultMessage: `Full access`,
          id: `workPreferences.composer.fullAccess`,
        },
        {
          defaultMessage: `Unavailable for this task's runtime or managed policy`,
          id: `workPreferences.composer.modeUnavailable`,
        },
        {
          defaultMessage: `Use Work settings`,
          id: `workPreferences.composer.useWorkSettings`,
        },
        { defaultMessage: `Use default`, id: `workPreferences.current` },
        {
          defaultMessage: `{count, plural, one {# selected} other {# selected}}`,
          id: `workPreferences.effortCount`,
        },
        { defaultMessage: `Loading…`, id: `workPreferences.loadingLabel` },
        {
          defaultMessage: `Local approval policy`,
          id: `workPreferences.localApprovalPolicy`,
        },
        {
          defaultMessage: `Applies to native Work tasks. Classic Work currently forwards only on-request approvals`,
          id: `workPreferences.localApprovalPolicyDescription`,
        },
        {
          defaultMessage: `Local browser use`,
          id: `workPreferences.localBrowser`,
        },
        { defaultMessage: `Model`, id: `workPreferences.model` },
        {
          defaultMessage: `Local network access`,
          id: `workPreferences.network`,
        },
        { defaultMessage: `Off`, id: `workPreferences.off` },
        { defaultMessage: `On`, id: `workPreferences.on` },
        {
          defaultMessage: `Default reasoning effort`,
          id: `workPreferences.reasoning`,
        },
        { defaultMessage: `Local file access`, id: `workPreferences.sandbox` },
        { defaultMessage: `Local web search`, id: `workPreferences.search` },
        {
          defaultMessage: `Ultra in model picker slider`,
          id: `workPreferences.showUltra`,
        },
        { defaultMessage: `Speed`, id: `workPreferences.speed` },
        {
          defaultMessage: `Your saved speed isn’t available for this model or account. Standard will be used`,
          id: `workPreferences.unavailableSpeed`,
        },
        {
          defaultMessage: `Unavailable`,
          id: `workPreferences.unavailableValue`,
        },
        { defaultMessage: `Model`, id: `workPreferences.unnamedModel` },
      ],
      worktrees: [
        {
          defaultMessage: `Worktree root`,
          id: `settings.git.worktreeRoot.ariaLabel`,
        },
        {
          defaultMessage: `Directory where ChatGPT creates managed worktrees. Leave blank to use the default location`,
          id: `settings.git.worktreeRoot.description`,
        },
        {
          defaultMessage: `Worktree root`,
          id: `settings.git.worktreeRoot.label`,
        },
        {
          defaultMessage: `Failed to save worktree root`,
          id: `settings.git.worktreeRoot.save.error`,
        },
        {
          defaultMessage: `Saved worktree root`,
          id: `settings.git.worktreeRoot.save.success`,
        },
        {
          defaultMessage: `Automatically delete old worktrees`,
          id: `settings.worktrees.autoCleanup.ariaLabel`,
        },
        {
          defaultMessage: `We highly recommend keeping automatic deletion on so old worktrees do not build up and use unnecessary disk space. If you prefer to manage old worktrees yourself, you can turn this off and ChatGPT will stop deleting them automatically.`,
          id: `settings.worktrees.autoCleanup.confirm.body`,
        },
        {
          defaultMessage: `Keep automatic deletion`,
          id: `settings.worktrees.autoCleanup.confirm.cancel`,
        },
        {
          defaultMessage: `Disable automatic deletion`,
          id: `settings.worktrees.autoCleanup.confirm.confirm`,
        },
        {
          defaultMessage: `Disable automatic worktree deletion?`,
          id: `settings.worktrees.autoCleanup.confirm.title`,
        },
        {
          defaultMessage: `Recommended for most users. Turn this off only if you want to manage old worktrees and disk usage yourself.`,
          id: `settings.worktrees.autoCleanup.description`,
        },
        {
          defaultMessage: `Automatically delete old worktrees`,
          id: `settings.worktrees.autoCleanup.label`,
        },
        {
          defaultMessage: `Automatic deletion disabled`,
          id: `settings.worktrees.autoCleanup.save.disabled`,
        },
        {
          defaultMessage: `Automatic deletion enabled`,
          id: `settings.worktrees.autoCleanup.save.enabled`,
        },
        {
          defaultMessage: `Failed to save automatic deletion setting`,
          id: `settings.worktrees.autoCleanup.save.error`,
        },
        {
          defaultMessage: `Untitled conversation`,
          id: `settings.worktrees.conversation.untitled`,
        },
        {
          defaultMessage: `Worktrees created by ChatGPT will appear here`,
          id: `settings.worktrees.empty.body`,
        },
        {
          defaultMessage: `No worktrees yet`,
          id: `settings.worktrees.empty.title`,
        },
        {
          defaultMessage: `Environments`,
          id: `settings.worktrees.environments`,
        },
        {
          defaultMessage: `Something went wrong while loading worktrees.`,
          id: `settings.worktrees.error.body`,
        },
        {
          defaultMessage: `Unable to load worktrees`,
          id: `settings.worktrees.error.title`,
        },
        { defaultMessage: `General`, id: `settings.worktrees.general` },
        {
          defaultMessage: `Auto-delete limit`,
          id: `settings.worktrees.keepCount.ariaLabel`,
        },
        {
          defaultMessage: `Number of managed worktrees to keep before older ones are pruned automatically. ChatGPT snapshots worktrees before deleting, so pruned worktrees should always be restorable.`,
          id: `settings.worktrees.keepCount.description`,
        },
        {
          defaultMessage: `Automatic deletion is disabled. ChatGPT will not prune old worktrees automatically. Re-enable it to use this saved limit again.`,
          id: `settings.worktrees.keepCount.description.disabled`,
        },
        {
          defaultMessage: `Auto-delete limit`,
          id: `settings.worktrees.keepCount.label`,
        },
        {
          defaultMessage: `Failed to save auto-delete limit`,
          id: `settings.worktrees.keepCount.save.error`,
        },
        {
          defaultMessage: `Saved auto-delete limit`,
          id: `settings.worktrees.keepCount.save.success`,
        },
        {
          defaultMessage: `Fetching worktree details…`,
          id: `settings.worktrees.loading.body`,
        },
        { defaultMessage: `Refresh`, id: `settings.worktrees.refresh` },
        {
          defaultMessage: `Loading repository metadata…`,
          id: `settings.worktrees.repository.loading`,
        },
        {
          defaultMessage: `Unknown repository`,
          id: `settings.worktrees.repository.unknown`,
        },
        {
          defaultMessage: `Conversations`,
          id: `settings.worktrees.row.conversations`,
        },
        {
          defaultMessage: `No conversations linked to this worktree.`,
          id: `settings.worktrees.row.conversations.empty`,
        },
        {
          defaultMessage: `Loading conversations…`,
          id: `settings.worktrees.row.conversations.loading`,
        },
        { defaultMessage: `Delete`, id: `settings.worktrees.row.delete` },
        {
          defaultMessage: `New chat in this worktree`,
          id: `settings.worktrees.row.newChat`,
        },
        {
          defaultMessage: `Starts a fresh chat using the same files and branch`,
          id: `settings.worktrees.row.newChatDescription`,
        },
        {
          defaultMessage: `Unpin the chats in this worktree before deleting it`,
          id: `settings.worktrees.row.pinned`,
        },
        { defaultMessage: `Worktree`, id: `settings.worktrees.row.title` },
        { defaultMessage: `Worktrees settings`, id: `settings.worktrees.tabs` },
        {
          defaultMessage: `Always fetch upstream before creating worktrees`,
          id: `settings.worktrees.upstreamRefresh.ariaLabel`,
        },
        {
          defaultMessage: `Codex normally picks up branch updates during regular Git activity. This also fetches before each new worktree.`,
          id: `settings.worktrees.upstreamRefresh.description`,
        },
        {
          defaultMessage: `Always fetch upstream before creating worktrees`,
          id: `settings.worktrees.upstreamRefresh.label`,
        },
        {
          defaultMessage: `Upstream refresh disabled`,
          id: `settings.worktrees.upstreamRefresh.save.disabled`,
        },
        {
          defaultMessage: `Upstream refresh enabled`,
          id: `settings.worktrees.upstreamRefresh.save.enabled`,
        },
        {
          defaultMessage: `Failed to save upstream refresh setting`,
          id: `settings.worktrees.upstreamRefresh.save.error`,
        },
      ],
    };
  }))();
}
n();
export { t as settingsSearchDocuments };
