import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Wxt as r,
  qxt as i,
} from "./app-shared-122c56612a72.js";
import { OMt as a, kMt as o } from "./app-initial-69cd8dbddec5.js";
function s(e) {
  if (!e.startsWith(`codex_composer_tip_`)) return null;
  let t = e.slice(a.length).replaceAll(`_`, `-`);
  return p.find(({ id: e }) => e === t) ?? null;
}
var c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      i(),
      o(),
      (c = t({
        tipBadge: {
          id: `composerTips.badge`,
          defaultMessage: `TIP`,
          description: `Short badge identifying an educational tip above the composer`,
        },
        documentsContent: {
          id: `composerTips.documents.content`,
          defaultMessage: `Turn your work into a document you can download and share.`,
          description: `Tip explaining that ChatGPT can create a shareable document`,
        },
        createDocument: {
          id: `composerTips.documents.action`,
          defaultMessage: `Create document`,
          description: `Button that prefills a request to create a document`,
        },
        documentsPrompt: {
          id: `composerTips.documents.prompt`,
          defaultMessage: `Turn this work into a document I can download and share.`,
          description: `Prompt inserted by the create document tip`,
        },
        spreadsheetsContent: {
          id: `composerTips.spreadsheets.content`,
          defaultMessage: `Create a spreadsheet to organize data, formulas, and next steps.`,
          description: `Tip explaining that ChatGPT can create a spreadsheet`,
        },
        createSpreadsheet: {
          id: `composerTips.spreadsheets.action`,
          defaultMessage: `Create spreadsheet`,
          description: `Button that prefills a request to create a spreadsheet`,
        },
        spreadsheetsPrompt: {
          id: `composerTips.spreadsheets.prompt`,
          defaultMessage: `Turn this work into a spreadsheet with organized data, formulas, and next steps.`,
          description: `Prompt inserted by the create spreadsheet tip`,
        },
        presentationsContent: {
          id: `composerTips.presentations.content`,
          defaultMessage: `Turn your notes or research into a presentation.`,
          description: `Tip explaining that ChatGPT can create a presentation`,
        },
        createPresentation: {
          id: `composerTips.presentations.action`,
          defaultMessage: `Create presentation`,
          description: `Button that prefills a request to create a presentation`,
        },
        presentationsPrompt: {
          id: `composerTips.presentations.prompt`,
          defaultMessage: `Turn these notes and research into a presentation.`,
          description: `Prompt inserted by the create presentation tip`,
        },
        webSearchContent: {
          id: `composerTips.webSearch.content`,
          defaultMessage: `Search the web to bring current information into your work.`,
          description: `Tip explaining that ChatGPT can search the web`,
        },
        searchWeb: {
          id: `composerTips.webSearch.action`,
          defaultMessage: `Search the web`,
          description: `Button that prefills a request to search the web`,
        },
        webSearchPrompt: {
          id: `composerTips.webSearch.prompt`,
          defaultMessage: `Search the web for current information relevant to this work.`,
          description: `Prompt inserted by the web search tip`,
        },
        skillsContent: {
          id: `composerTips.skills.content`,
          defaultMessage: `Try a specialized skill for writing, research, or spreadsheets.`,
          description: `Tip encouraging the user to explore skills`,
        },
        exploreSkills: {
          id: `composerTips.skills.action`,
          defaultMessage: `Explore skills`,
          description: `Button that opens the skills directory`,
        },
        steeringContent: {
          id: `composerTips.steering.content`,
          defaultMessage: `Tell ChatGPT what to change while it’s working.`,
          description: `Tip explaining that a user can steer work with a follow-up`,
        },
        addToMessage: {
          id: `composerTips.addToMessage.action`,
          defaultMessage: `Add to message`,
          description: `Button that adds suggested text to the composer`,
        },
        steeringPrompt: {
          id: `composerTips.steering.prompt`,
          defaultMessage: `Change the current approach by `,
          description: `Prompt starter inserted by the steering tip`,
        },
        planModeContent: {
          id: `composerTips.planMode.content`,
          defaultMessage: `Ask ChatGPT to make a plan before starting a complex task.`,
          description: `Tip encouraging the user to ask for a plan`,
        },
        createPlan: {
          id: `composerTips.planMode.action`,
          defaultMessage: `Create plan`,
          description: `Button that prefills a request to create a plan`,
        },
        planModePrompt: {
          id: `composerTips.planMode.prompt`,
          defaultMessage: `Create a plan for this task before making changes.`,
          description: `Prompt inserted by the plan tip`,
        },
        scheduledTasksContent: {
          id: `composerTips.scheduledTasks.content`,
          defaultMessage: `Create a scheduled task to handle recurring work automatically.`,
          description: `Tip explaining scheduled tasks`,
        },
        scheduleTask: {
          id: `composerTips.scheduleTask.action`,
          defaultMessage: `Schedule task`,
          description: `Button that opens the scheduled task creation flow`,
        },
        morningBriefingContent: {
          id: `composerTips.morningBriefing.content`,
          defaultMessage: `Get a morning briefing from your connected apps.`,
          description: `Tip suggesting a scheduled morning briefing`,
        },
        pluginsContent: {
          id: `composerTips.plugins.content`,
          defaultMessage: `Explore plugins to connect more of the tools you use.`,
          description: `Tip encouraging the user to explore plugins`,
        },
        explorePlugins: {
          id: `composerTips.plugins.action`,
          defaultMessage: `Explore plugins`,
          description: `Button that opens the plugin directory`,
        },
        workModeContent: {
          id: `composerTips.workMode.content`,
          defaultMessage: `Switch to Work for tasks that involve multiple steps or files.`,
          description: `Tip explaining when to use Work mode`,
        },
        tryWork: {
          id: `composerTips.workMode.action`,
          defaultMessage: `Try Work`,
          description: `Button that starts a new Work conversation`,
        },
        sitesContent: {
          id: `composerTips.sites.content`,
          defaultMessage: `Ask ChatGPT to create a website from your idea.`,
          description: `Tip explaining that ChatGPT can create a website`,
        },
        sitesPrompt: {
          id: `composerTips.sites.prompt`,
          defaultMessage: `Create a website from this idea: `,
          description: `Prompt starter inserted by the website tip`,
        },
        googleDriveContent: {
          id: `composerTips.googleDrive.content`,
          defaultMessage: `Connect Google Drive to find and work with your files.`,
          description: `Tip suggesting a Google Drive connection`,
        },
        connectDrive: {
          id: `composerTips.googleDrive.action`,
          defaultMessage: `Connect Drive`,
          description: `Button that opens Google Drive in the plugin directory`,
        },
        gmailContent: {
          id: `composerTips.gmail.content`,
          defaultMessage: `Connect Gmail to summarize emails and draft replies.`,
          description: `Tip suggesting a Gmail connection`,
        },
        connectGmail: {
          id: `composerTips.gmail.action`,
          defaultMessage: `Connect Gmail`,
          description: `Button that opens Gmail in the plugin directory`,
        },
        calendarContent: {
          id: `composerTips.calendar.content`,
          defaultMessage: `Connect your calendar to prepare for upcoming meetings.`,
          description: `Tip suggesting a calendar connection`,
        },
        connectCalendar: {
          id: `composerTips.calendar.action`,
          defaultMessage: `Connect Calendar`,
          description: `Button that opens Calendar in the plugin directory`,
        },
        voiceChatContent: {
          id: `composerTips.voiceChat.content`,
          defaultMessage: `Start a voice chat when it’s easier to talk things through.`,
          description: `Tip suggesting a voice chat`,
        },
        startVoice: {
          id: `composerTips.voiceChat.action`,
          defaultMessage: `Start voice`,
          description: `Button that starts a voice conversation`,
        },
        recurringWorkContent: {
          id: `composerTips.recurringWork.content`,
          defaultMessage: `Save time by turning a repeated request into a scheduled task.`,
          description: `Tip suggesting that repeated work can be scheduled`,
        },
        multipleThreadsContent: {
          id: `composerTips.multipleThreads.content`,
          defaultMessage: `ChatGPT can work on multiple tasks at once`,
          description: `Tip explaining that multiple chats can run in parallel`,
        },
        startNewChat: {
          id: `composerTips.multipleThreads.action`,
          defaultMessage: `Start new chat`,
          description: `Button that starts a new chat`,
        },
        notificationsContent: {
          id: `composerTips.notifications.content`,
          defaultMessage: `Get notified when a task finishes or needs you.`,
          description: `Tip explaining desktop notifications`,
        },
        enableNotifications: {
          id: `composerTips.notifications.action`,
          defaultMessage: `Enable notifications`,
          description: `Button that opens the operating system notification settings`,
        },
        computerUseContent: {
          id: `composerTips.computerUse.content`,
          defaultMessage: `Control apps on your computer using Computer Use.`,
          description: `Tip explaining Computer Use`,
        },
        setUp: {
          id: `composerTips.computerUse.action`,
          defaultMessage: `Set up`,
          description: `Button that opens Computer Use settings`,
        },
        browserUseContent: {
          id: `composerTips.browserUse.content`,
          defaultMessage: `Let ChatGPT navigate websites and take action in your browser.`,
          description: `Tip explaining browser use`,
        },
        installExtension: {
          id: `composerTips.browserUse.action`,
          defaultMessage: `Install extension`,
          description: `Button that opens browser extension setup`,
        },
      })),
      (l = () => !0),
      (u = (e, ...t) =>
        e.connectedAppNames != null &&
        t.every((t) => !e.connectedAppNames?.has(t))),
      (d = (e, ...t) =>
        e.connectedPluginNames != null &&
        t.every((t) => !e.connectedPluginNames?.has(t))),
      (f = (e, t) => e.availableSkillNames?.has(t) === !0),
      (p = [
        {
          id: `documents`,
          action: {
            type: `prefill-with-skill`,
            prompt: c.documentsPrompt,
            skillName: `documents`,
          },
          badgeLabel: c.tipBadge,
          content: c.documentsContent,
          actionLabel: c.createDocument,
          isEligible: (e) => f(e, `documents`),
        },
        {
          id: `spreadsheets`,
          action: {
            type: `prefill-with-skill`,
            prompt: c.spreadsheetsPrompt,
            skillName: `spreadsheets`,
          },
          badgeLabel: c.tipBadge,
          content: c.spreadsheetsContent,
          actionLabel: c.createSpreadsheet,
          isEligible: (e) => f(e, `spreadsheets`),
        },
        {
          id: `presentations`,
          action: {
            type: `prefill-with-skill`,
            prompt: c.presentationsPrompt,
            skillName: `presentations`,
          },
          badgeLabel: c.tipBadge,
          content: c.presentationsContent,
          actionLabel: c.createPresentation,
          isEligible: (e) => f(e, `presentations`),
        },
        {
          id: `web-search`,
          action: { type: `prefill`, prompt: c.webSearchPrompt },
          badgeLabel: c.tipBadge,
          content: c.webSearchContent,
          actionLabel: c.searchWeb,
          isEligible: l,
        },
        {
          id: `skills`,
          action: {
            type: `navigate`,
            path: `/skills`,
            state: { initialTab: `skills` },
          },
          badgeLabel: c.tipBadge,
          content: c.skillsContent,
          actionLabel: c.exploreSkills,
          isEligible: l,
        },
        {
          id: `steering`,
          action: { type: `prefill`, prompt: c.steeringPrompt },
          badgeLabel: c.tipBadge,
          content: c.steeringContent,
          actionLabel: c.addToMessage,
          isEligible: l,
        },
        {
          id: `plan-mode`,
          action: { type: `prefill`, prompt: c.planModePrompt },
          badgeLabel: c.tipBadge,
          content: c.planModeContent,
          actionLabel: c.createPlan,
          isEligible: l,
        },
        {
          id: `scheduled-tasks`,
          action: {
            type: `navigate`,
            path: `/automations?automationMode=create`,
          },
          badgeLabel: c.tipBadge,
          content: c.scheduledTasksContent,
          actionLabel: c.scheduleTask,
          isEligible: (e) => e.automationsAvailable && e.hasAutomations === !1,
        },
        {
          id: `morning-briefing`,
          action: {
            type: `navigate`,
            path: `/automations?automationMode=create`,
          },
          badgeLabel: c.tipBadge,
          content: c.morningBriefingContent,
          actionLabel: c.scheduleTask,
          isEligible: (e) => e.automationsAvailable,
        },
        {
          id: `plugins`,
          action: {
            type: `navigate`,
            path: `/skills`,
            state: { initialTab: `plugins` },
          },
          badgeLabel: c.tipBadge,
          content: c.pluginsContent,
          actionLabel: c.explorePlugins,
          isEligible: l,
        },
        {
          id: `work-mode`,
          action: { type: `switch-to-work` },
          badgeLabel: c.tipBadge,
          content: c.workModeContent,
          actionLabel: c.tryWork,
          isEligible: (e) => !e.isWorkMode,
        },
        {
          id: `sites`,
          action: {
            type: `prefill-with-plugin`,
            pluginId: r,
            prompt: c.sitesPrompt,
          },
          badgeLabel: c.tipBadge,
          content: c.sitesContent,
          actionLabel: c.addToMessage,
          isEligible: (e) => e.enabledPluginIds?.has(r) === !0,
        },
        {
          id: `google-drive`,
          action: {
            type: `navigate`,
            path: `/skills?search=Google%20Drive#plugins`,
          },
          badgeLabel: c.tipBadge,
          content: c.googleDriveContent,
          actionLabel: c.connectDrive,
          isEligible: (e) => u(e, `google-drive`),
        },
        {
          id: `gmail`,
          action: { type: `navigate`, path: `/skills?search=Gmail#plugins` },
          badgeLabel: c.tipBadge,
          content: c.gmailContent,
          actionLabel: c.connectGmail,
          isEligible: (e) => u(e, `gmail`),
        },
        {
          id: `calendar`,
          action: { type: `navigate`, path: `/skills?search=Calendar#plugins` },
          badgeLabel: c.tipBadge,
          content: c.calendarContent,
          actionLabel: c.connectCalendar,
          isEligible: (e) => u(e, `calendar`, `google-calendar`),
        },
        {
          id: `voice-chat`,
          action: { type: `start-voice` },
          badgeLabel: c.tipBadge,
          content: c.voiceChatContent,
          actionLabel: c.startVoice,
          isEligible: (e) => e.voiceAvailable,
        },
        {
          id: `recurring-work`,
          action: {
            type: `navigate`,
            path: `/automations?automationMode=create`,
          },
          badgeLabel: c.tipBadge,
          content: c.recurringWorkContent,
          actionLabel: c.scheduleTask,
          isEligible: (e) => e.automationsAvailable,
        },
        {
          id: `multiple-active-threads`,
          action: { type: `new-chat` },
          badgeLabel: c.tipBadge,
          content: c.multipleThreadsContent,
          actionLabel: c.startNewChat,
          isEligible: l,
        },
        {
          id: `notifications`,
          action: { type: `open-notification-settings` },
          badgeLabel: c.tipBadge,
          content: c.notificationsContent,
          actionLabel: c.enableNotifications,
          isEligible: (e) =>
            e.notificationOnboardingResolved &&
            e.notificationPermissionStatus === `disabled`,
        },
        {
          id: `computer-use`,
          action: { type: `navigate`, path: `/settings/computer-use` },
          badgeLabel: c.tipBadge,
          content: c.computerUseContent,
          actionLabel: c.setUp,
          isEligible: (e) => d(e, `computer-use`),
        },
        {
          id: `browser-use`,
          action: { type: `navigate`, path: `/settings/computer-use` },
          badgeLabel: c.tipBadge,
          content: c.browserUseContent,
          actionLabel: c.installExtension,
          isEligible: (e) => e.browserExtensionInstalled === !1,
        },
      ]));
  }))();
}
export { m as n, s as t };
//# sourceMappingURL=catalog-457688616ead.js.map
