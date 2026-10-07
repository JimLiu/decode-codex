import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Din as n,
  Gvt as r,
  Hdn as i,
  I1t as a,
  KNt as o,
  Oin as s,
  Sdn as c,
  XH as l,
  YH as u,
  qG as d,
  sYt as f,
  udn as p,
  vYt as m,
} from "./app-shared-122c56612a72.js";
import { n as h, t as g } from "./work-area-messages-c3477ba70f83.js";
function _(e, t, n = !0) {
  let r = [
    e.formatMessage(x.introductionTitle),
    e.formatMessage(x.introductionDescription),
  ];
  return (
    n &&
      r.push(
        t == null
          ? e.formatMessage(x.neutralRoleQuestion)
          : e.formatMessage(x.roleQuestion, { role: t }),
      ),
    r.join(y)
  );
}
function v(e, t, n = !0) {
  let r = [];
  return (
    n && r.push(e.formatMessage(b[t])),
    r.push(
      e.formatMessage(x.followupDescription),
      e.formatMessage(x.followupPluginsIntro),
    ),
    r.join(y)
  );
}
var y, b, x;
function S() {
  return (S = e(() => {
    (s(),
      (y = `

`),
      (b = n({
        something_else: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.other`,
          defaultMessage: `Got it. I’ll tailor things as we go.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Other in the ChatGPT Work personalization onboarding conversation. It acknowledges the selection and appears before suggested plugins. Keep the tone concise and reassuring. No placeholders or markup.`,
        },
        engineering: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.engineering`,
          defaultMessage: `Engineering—got it. I can map an unfamiliar codebase, plan and build features, trace bugs across logs and tests, and run checks to verify behavior.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Engineering in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews engineering tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        data_science: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.data_science`,
          defaultMessage: `Data science—got it. I can turn raw datasets, notebooks, and business questions into cleaned analysis and clear charts.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Data Science in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews data-analysis tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        product_management: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.product_management`,
          defaultMessage: `Product—got it. I can turn user insights, data, and company goals into sharper roadmap plans, product specs, and leadership updates.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Product in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews product-management tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        design: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.design`,
          defaultMessage: `Design—got it. I can help you move from idea to interface: critique a screen, explore directions, turn a reference into working UI, or polish an existing product.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Design in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews design tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        marketing: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.marketing`,
          defaultMessage: `Marketing—got it. I can turn audience insights, positioning, and performance data into campaign briefs, channel-ready copy, and clear readouts.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Marketing in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews marketing tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        sales: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.sales`,
          defaultMessage: `Sales—got it. I can turn account context, customer call notes, and deal signals into sharper meeting prep, follow-ups, and next steps.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Sales in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews sales tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        finance: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.finance`,
          defaultMessage: `Finance—got it. I can build forecasts, analyze actuals and investment tradeoffs, and turn them into sharper plans, scenarios, and leadership updates.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Finance in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews finance tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        operations: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.operations`,
          defaultMessage: `Operations—got it. I can turn messy processes, trackers, cross-functional updates, and blockers into clearer operating plans, SOPs, dashboards, and recurring updates.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Operations in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews operations tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        people_hr: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.people_hr`,
          defaultMessage: `People and HR—got it. I can turn interview notes, onboarding goals, survey themes, and policy details into consistent processes, employee-ready comms, and manager guidance.`,
          description: `First complete paragraph streamed by the assistant after an end user selects People & HR in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews people-operations tasks ChatGPT Work can help with before suggested plugins appear. The ampersand appears only in the role option label. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        legal: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.legal`,
          defaultMessage: `Legal—got it. I can compare contracts and redlines, extract obligations and risks, and turn review notes into structured first-pass analysis that’s easy to verify.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Legal in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews legal-analysis tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        student: {
          id: `chatgpt.tpp.onboarding.personalize.followup.role_acknowledgement.student`,
          defaultMessage: `Student—got it. I can turn lectures, readings, notes, and deadlines into study plans, explanations, quizzes, and assignment drafts.`,
          description: `First complete paragraph streamed by the assistant after an end user selects Student in the ChatGPT Work personalization onboarding conversation. It acknowledges the role and previews study tasks ChatGPT Work can help with before suggested plugins appear. ChatGPT Work is the product name. No placeholders or markup.`,
        },
      })),
      (x = n({
        showSuggestedTasksPrompt: {
          id: `chatgpt.tpp.onboarding.personalize.tasks.prompt`,
          defaultMessage: `All set on plugins! Show me how ChatGPT Work can help based on my past chats.`,
          description: `Fixed text in a decorative user-message bubble after an Enterprise user clicks Continue or the plugin countdown finishes during ChatGPT Work setup. This interface-only message introduces suggested task cards and is not submitted to the model. ChatGPT Work is the product name. No placeholders or markup.`,
        },
        conversationLabel: {
          id: `chatgpt.tpp.onboarding.personalize.conversation.accessible_label`,
          defaultMessage: `ChatGPT Work onboarding conversation`,
          description: `Screen-reader label for the deterministic chat-like setup conversation shown after an end user selects Set up Work in the ChatGPT Work welcome screen. The region contains the setup command, streamed assistant introduction, and role-confirmation question. ChatGPT Work is the product name. No placeholders.`,
        },
        setupPrompt: {
          id: `chatgpt.tpp.onboarding.personalize.setup_prompt`,
          defaultMessage: `@setup my ChatGPT Work`,
          description: `Deterministic user-message bubble displayed at the start of the ChatGPT Work personalization onboarding conversation after the end user selects Set up Work. Preserve the leading @setup command and the complete ChatGPT Work product name, including the capitalization of Work. This is displayed text, not a prompt sent to a model. No placeholders.`,
        },
        introductionTitle: {
          id: `chatgpt.tpp.onboarding.personalize.introduction.title`,
          defaultMessage: `Let’s make ChatGPT Work yours.`,
          description: `First complete paragraph streamed as the assistant's deterministic reply in the ChatGPT Work personalization onboarding conversation. It welcomes the end user to setting up the ChatGPT Work product. Keep the brand name ChatGPT Work unchanged. No placeholders.`,
        },
        introductionDescription: {
          id: `chatgpt.tpp.onboarding.personalize.introduction.description`,
          defaultMessage: `I can help you connect the tools you use, learn how you like to work, and set up skills for the things you do most. It only takes a few minutes, and you can change anything later.`,
          description: `Second complete paragraph streamed as the assistant's deterministic reply in the ChatGPT Work personalization onboarding conversation. It reassures end users that connecting external tools, customizing how Work helps, and setting up skills takes only a few minutes and remains editable later. Skills means reusable AI capabilities, not a person's abilities. No placeholders.`,
        },
        roleQuestion: {
          id: `chatgpt.tpp.onboarding.personalize.introduction.role_question`,
          defaultMessage: `To confirm: Does {role} still describe your current role best?`,
          description: `Third complete paragraph streamed in the ChatGPT Work personalization onboarding conversation when the end user has already selected a role during workspace onboarding. It appears immediately before a numbered role-confirmation card and asks whether the existing role is still accurate. Placeholder {role} is the localized label of that selected role. No markup.`,
        },
        neutralRoleQuestion: {
          id: `chatgpt.tpp.onboarding.personalize.introduction.role_question.neutral`,
          defaultMessage: `To get started, which role best describes your work?`,
          description: `Third complete paragraph streamed in the ChatGPT Work personalization onboarding conversation when the end user has not saved a professional role. It appears immediately before a numbered role-selection card and asks a neutral question without assuming that the user works in design, engineering, product, or research. No placeholders or markup.`,
        },
        roleCardTitle: {
          id: `chatgpt.tpp.onboarding.personalize.role_card.title`,
          defaultMessage: `Confirm your role`,
          description: `Short heading on the rounded role-confirmation card displayed after the introductory assistant message finishes streaming in the ChatGPT Work personalization onboarding conversation. The card lets the end user choose a single role from numbered options, including Other. No placeholders.`,
        },
        selectRoleCardTitle: {
          id: `chatgpt.tpp.onboarding.personalize.role_card.title.select`,
          defaultMessage: `Select your role`,
          description: `Short heading on the job-role selection card in the ChatGPT Work personalization onboarding conversation. It appears when the end user has not selected a specific job role in ChatGPT workspace onboarding or previously chose Something else. It asks the user to choose one numbered role, including Other. No placeholders.`,
        },
        roleDesign: {
          id: `chatgpt.tpp.onboarding.personalize.role.option.design`,
          defaultMessage: `Design`,
          description: `First numbered job-role option on the role-confirmation card in the ChatGPT Work personalization onboarding conversation. Design means a design-related professional role. It is selected initially only when it matches the end user's existing saved occupation. Appears alongside Engineering, Product, Research, and Other. Short label. No placeholders.`,
        },
        roleEngineering: {
          id: `chatgpt.tpp.onboarding.personalize.role.option.engineering`,
          defaultMessage: `Engineering`,
          description: `Second numbered job-role option on the role-confirmation card in the ChatGPT Work personalization onboarding conversation. Engineering means a software or other engineering-related professional role. Appears alongside Design, Product, Research, and Other. Short label. No placeholders.`,
        },
        roleProduct: {
          id: `chatgpt.tpp.onboarding.personalize.role.option.product`,
          defaultMessage: `Product`,
          description: `Third numbered job-role option on the role-confirmation card in the ChatGPT Work personalization onboarding conversation. Product means product management or product development as a professional role. Appears alongside Design, Engineering, Research, and Other. Short label. No placeholders.`,
        },
        roleResearch: {
          id: `chatgpt.tpp.onboarding.personalize.role.option.research`,
          defaultMessage: `Research`,
          description: `Fourth numbered job-role option on the role-confirmation card in the ChatGPT Work personalization onboarding conversation. Research means a professional research role. Appears alongside Design, Engineering, Product, and Other. Short label. No placeholders.`,
        },
        otherRole: {
          id: `chatgpt.tpp.onboarding.personalize.role.option.other.label`,
          defaultMessage: `Other`,
          description: `Short label for the final numbered job-role option on the role-confirmation card in the ChatGPT Work personalization onboarding conversation. End users select Other when none of the preceding role options fit. Selecting it does not reveal a text field. No placeholders or markup.`,
        },
        sendRole: {
          id: `chatgpt.tpp.onboarding.personalize.role_card.send.button.label`,
          defaultMessage: `Send`,
          description: `Short primary-button label in the bottom-right corner of the role-confirmation card in the ChatGPT Work personalization onboarding conversation. Activating it confirms the selected job role and reveals the next deterministic assistant message. No placeholders.`,
        },
        followupDescription: {
          id: `chatgpt.tpp.onboarding.personalize.followup.description.generic`,
          defaultMessage: `Plugins connect your tools and add new capabilities, helping me turn your research, ideas, and projects into finished work.`,
          description: `Second complete paragraph streamed by the assistant after an end user selects or confirms a job role in the ChatGPT Work personalization onboarding conversation. It explains that plugins connect third-party tools and help complete work. No placeholders or markup.`,
        },
        followupPluginsIntro: {
          id: `chatgpt.tpp.onboarding.personalize.followup.plugins_intro`,
          defaultMessage: `Here are a few to get started:`,
          description: `Third short paragraph streamed by the assistant after role confirmation in the ChatGPT Work personalization onboarding conversation. It introduces the real list of suggested plugins immediately below. Keep it welcoming and concise. No placeholders.`,
        },
        nextStepsTitle: {
          id: `chatgpt.tpp.onboarding.personalize.next_steps.title`,
          defaultMessage: `Next, let’s personalize how Work helps you:`,
          description: `Short heading below the suggested-plugin list in the ChatGPT Work personalization onboarding conversation. It introduces two pill-shaped actions for setting up a daily briefing or teaching ChatGPT the end user's writing style. Work refers to the ChatGPT Work product mode. Keep the sentence concise enough to fit on one line when space permits. No placeholders or markup.`,
        },
        dailyBriefingAction: {
          id: `chatgpt.tpp.onboarding.personalize.next_steps.daily_briefing.button.label`,
          defaultMessage: `Send me a daily briefing`,
          description: `Label on the first pill-shaped action below the suggested-plugin list in the ChatGPT Work personalization onboarding conversation. Selecting it asks ChatGPT to create a scheduled daily briefing from connected apps and show the automation before enabling it. It appears above the sibling Learn my writing style action. Keep this imperative first-person request short enough for a compact pill. No placeholders or markup.`,
        },
        dailyBriefingPrompt: {
          id: `chatgpt.tpp.onboarding.personalize.next_steps.daily_briefing.prompt.user_request`,
          defaultMessage: `Create a daily automation that prepares a concise briefing focused on my connected apps like email, calendar, and Slack. Show me the automation before enabling it.`,
          description: `User-visible prompt submitted when an end user selects Send me a daily briefing in the ChatGPT Work personalization onboarding conversation. It asks ChatGPT to prepare a recurring daily briefing using connected tools such as email, calendar, and Slack, then show the proposed scheduled automation for approval before activating it. Slack is a product name and must remain unchanged. No markup or placeholders.`,
        },
        writingStyleAction: {
          id: `chatgpt.tpp.onboarding.personalize.next_steps.writing_style.button.label`,
          defaultMessage: `Learn my writing style`,
          description: `Label on the second pill-shaped action below the suggested-plugin list in the ChatGPT Work personalization onboarding conversation. Selecting it starts the writing-style task in chat, or opens the new writing-style setup modal when that experience is enabled. It appears below the sibling Send me a daily briefing action. Keep this imperative first-person request short enough for a compact pill. No placeholders or markup.`,
        },
      })));
  }))();
}
function C(e) {
  return Object.hasOwn(M, e);
}
function w(e) {
  return (
    e === `messaging` || e === `email` || e === `files` || e === `calendar`
  );
}
function T(e, t) {
  let n = t?.trim();
  if (n === "default") return `engineering`;
  if (n == null || n.length === 0) return `something_else`;
  if (C(n)) return n;
  if (
    n.localeCompare(`Product management`, e.locale, { sensitivity: `base` }) ===
    0
  )
    return `product_management`;
  if (
    e
      .formatMessage(x.roleResearch)
      .localeCompare(n, e.locale, { sensitivity: `base` }) === 0
  )
    return `data_science`;
  let r = Object.entries(h).find(
    ([, t]) =>
      e.formatMessage(t).localeCompare(n, e.locale, { sensitivity: `base` }) ===
      0,
  )?.[0];
  return r != null && C(r) ? r : `something_else`;
}
function E(e, t) {
  let n = T(e, t);
  return n === `something_else` ? null : e.formatMessage(h[n]);
}
function D({ intl: e, mxProvider: t, role: n, suggestions: r }) {
  let i = T(e, n),
    a = j[t ?? `google`],
    o = new Set(r.map(({ id: e }) => e));
  return N[i]
    .map((e) => k[e === `files` || e === `calendar` ? a[e] : e])
    .filter(({ id: e }) => !o.has(e))
    .slice(0, 3);
}
function O({ intl: e, role: t, mxProvider: n }) {
  let r = T(e, t),
    i = F[r],
    a = j[n ?? `google`];
  return M[r].map((t) => {
    let n = w(t) ? a[t] : t,
      r = k[n],
      o = { plugin: t, pluginName: r.name };
    return { ...r, description: e.formatMessage(i.description, o) };
  });
}
var k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (s(),
      g(),
      S(),
      (k = {
        slack: {
          id: `plugin_asdk_app_69a1d78e929881919bba0dbda1f6436d`,
          pluginName: `slack`,
          name: `Slack`,
        },
        teams: {
          id: `plugin_connector_1p_eba8b52fe53881918408d4b46b957644`,
          pluginName: `teams`,
          name: `Teams`,
        },
        gmail: {
          id: `plugin_connector_1p_95d39881713c8191931482a62d6edff9`,
          pluginName: `gmail`,
          name: `Gmail`,
        },
        outlook_email: {
          id: `plugin_connector_1p_6bcb5879c73c819196abc70016166099`,
          pluginName: `outlook-email`,
          name: `Outlook Email`,
        },
        superhuman: {
          id: `plugin_asdk_app_69a21e4058dc8191a6220fa911310d7b`,
          pluginName: `superhuman`,
          name: `Superhuman Mail`,
        },
        google_drive: {
          id: `plugin_connector_1p_ab21a553bfbc81919ea8fd1858e3ffa7`,
          pluginName: `google-drive`,
          name: `Google Drive`,
        },
        sharepoint: {
          id: `plugin_connector_1p_dca009ae2c848191ae14df3a47c5e7fd`,
          pluginName: `sharepoint`,
          name: `SharePoint`,
        },
        google_calendar: {
          id: `plugin_connector_1p_f8509de903288191b14a160c6c5d20b0`,
          pluginName: `google-calendar`,
          name: `Google Calendar`,
        },
        outlook_calendar: {
          id: `plugin_connector_1p_fd0f4f41caa88191a9456514bbffa06d`,
          pluginName: `outlook-calendar`,
          name: `Outlook Calendar`,
        },
        github: {
          id: `plugin_connector_1p_1a69035c238881919c4190932b2df699`,
          pluginName: `github`,
          name: `GitHub`,
        },
        linear: {
          id: `plugin_asdk_app_69a089a326dc8191b32a3f2553f5be2c`,
          pluginName: `linear`,
          name: `Linear`,
        },
        figma: {
          id: `plugin_connector_68df038e0ba48191908c8434991bbac2`,
          pluginName: `figma`,
          name: `Figma`,
        },
        canva: {
          id: `plugin_connector_68df33b1a2d081918778431a9cfca8ba`,
          pluginName: `canva`,
          name: `Canva`,
        },
        notion: {
          id: `plugin_asdk_app_69c18c28f1188191bf5b8445c4ab0a2e`,
          pluginName: `notion`,
          name: `Notion`,
        },
        asana: {
          id: `plugin_asdk_app_69616780bd208191b4fb44ba44f72b61`,
          pluginName: `asana`,
          name: `Asana`,
        },
        airtable: {
          id: `plugin_asdk_app_693ca6ce2db08191bb52d66743c65184`,
          pluginName: `airtable`,
          name: `Airtable`,
        },
        bigquery: {
          id: `plugin_connector_1p_b1cefad35a80819184ba7ed35d601d34`,
          pluginName: `bigquery`,
          name: `BigQuery`,
        },
        quickbooks: {
          id: `plugin_asdk_app_697aea3231288191b28a0061066e51bd`,
          pluginName: `intuit-quickbooks`,
          name: `Intuit QuickBooks`,
        },
        stripe: {
          id: `plugin_connector_690ab09fa43c8191bca40280e4563238`,
          pluginName: `stripe`,
          name: `Stripe`,
        },
        semrush: {
          id: `plugin_connector_691fa57b709c8191b61c48b1f78dce21`,
          pluginName: `semrush`,
          name: `Semrush`,
        },
        hubspot: {
          id: `plugin_asdk_app_697acb8e53d88191bf7a79e62012ae14`,
          pluginName: `hubspot`,
          name: `HubSpot`,
        },
        apollo: {
          id: `plugin_asdk_app_69bd664f2a908191a3a0a47eca8559d1`,
          pluginName: `apollo-io`,
          name: `Apollo.io`,
        },
        box: {
          id: `plugin_asdk_app_695bfc98071c8191bac7bc479aa27de7`,
          pluginName: `box`,
          name: `Box`,
        },
        midpage: {
          id: `plugin_asdk_app_699cc1a043688191a3ee44e6a2c2ebc1`,
          pluginName: `midpage`,
          name: `Midpage Legal Research`,
        },
        zotero: {
          id: `Plugin_a572ec6bf27481919ce6fa6e5651eb7b`,
          pluginName: `zotero`,
          name: `Zotero`,
        },
      }),
      (A = [
        k.gmail.id,
        k.google_calendar.id,
        k.slack.id,
        k.google_drive.id,
        k.github.id,
        k.outlook_email.id,
        k.outlook_calendar.id,
        k.teams.id,
        k.sharepoint.id,
      ]),
      (j = {
        google: {
          messaging: `slack`,
          email: `gmail`,
          files: `google_drive`,
          calendar: `google_calendar`,
        },
        microsoft: {
          messaging: `teams`,
          email: `outlook_email`,
          files: `sharepoint`,
          calendar: `outlook_calendar`,
        },
      }),
      (M = {
        engineering: [`messaging`, `github`, `linear`, `email`],
        product_management: [`linear`, `messaging`, `files`, `email`],
        design: [`figma`, `messaging`, `files`, `email`],
        data_science: [`github`, `email`, `files`, `messaging`],
        finance: [`messaging`, `email`, `files`, `calendar`],
        marketing: [`messaging`, `email`, `files`, `canva`],
        sales: [`email`, `calendar`, `files`, `messaging`],
        operations: [`messaging`, `calendar`, `files`, `email`],
        people_hr: [`messaging`, `calendar`, `files`, `email`],
        legal: [`messaging`, `calendar`, `files`, `email`],
        student: [`github`, `email`, `files`, `calendar`],
        something_else: [`messaging`, `email`, `files`, `calendar`],
      }),
      (N = {
        engineering: [`notion`, `files`, `calendar`],
        product_management: [`notion`, `calendar`, `asana`],
        design: [`notion`, `calendar`, `canva`],
        data_science: [`notion`, `calendar`, `bigquery`],
        finance: [`notion`, `quickbooks`, `stripe`],
        marketing: [`notion`, `calendar`, `semrush`],
        sales: [`notion`, `hubspot`, `apollo`],
        operations: [`notion`, `asana`, `airtable`],
        people_hr: [`notion`, `asana`, `airtable`],
        legal: [`notion`, `box`, `midpage`],
        student: [`notion`, `zotero`, `canva`],
        something_else: [`notion`, `asana`, `airtable`],
      }),
      (P = n({
        engineeringDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.engineering.description`,
          defaultMessage: `{plugin, select, messaging {Catch up on engineering threads} github {Review PRs, code, and CI checks} linear {Track bugs and implementation work} email {Monitor build alerts} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for an Engineering user. Placeholder {plugin} selects messaging, github, linear, or email. Each select branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        productManagementDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.product_management.description`,
          defaultMessage: `{plugin, select, linear {Track product work and blockers} messaging {Catch up on product discussions} files {Review PRDs, research, and launch plans} email {Summarize stakeholder requests from my inbox} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a Product Management user. Placeholder {plugin} selects linear, messaging, files, or email. Each branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        designDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.design.description`,
          defaultMessage: `{plugin, select, figma {Review designs and prototypes} messaging {Catch up on design feedback} files {Review specs, briefs, and research} email {Summarize stakeholder feedback} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a Design user. Placeholder {plugin} selects figma, messaging, files, or email. Each branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        dataScienceDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.data_science.description`,
          defaultMessage: `{plugin, select, github {Inspect notebooks, models, and pipelines} email {Summarize analysis requests} files {Review experiments and readouts} messaging {Catch up on metric questions} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a Data Science user. Placeholder {plugin} selects github, email, files, or messaging. Each branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        financeDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.finance.description`,
          defaultMessage: `{plugin, select, messaging {Catch up on finance planning threads} email {Summarize budget and approval asks} files {Review results, models, and plans} calendar {Prep for finance meetings} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a Finance user. Placeholder {plugin} selects messaging, email, files, or calendar. Each branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        marketingDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.marketing.description`,
          defaultMessage: `{plugin, select, messaging {Catch up on launch discussions in {pluginName}} email {Summarize campaign requests in email} files {Review briefs and messaging docs} canva {Create and refine launch assets} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a Marketing user. Placeholder {plugin} selects messaging, email, files, or canva; {pluginName} is the nonempty localized messaging product name, such as Slack or Teams. Short standalone label.`,
        },
        salesDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.sales.description`,
          defaultMessage: `{plugin, select, email {Reply to prospects and customers} calendar {Prep for customer meetings} files {Review account plans and decks} messaging {Catch up on deal discussions} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a Sales user. Placeholder {plugin} selects email, calendar, files, or messaging. Each branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        operationsDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.operations.description`,
          defaultMessage: `{plugin, select, messaging {Track decisions and blockers from messaging} calendar {Prep for upcoming operating reviews} files {Review project plans} email {Summarize stakeholder asks from email} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for an Operations or Legal user. Placeholder {plugin} selects messaging, calendar, files, or email. Each branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        peopleHrDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.people_hr.description`,
          defaultMessage: `{plugin, select, messaging {Get context from recent team discussions} calendar {Prep for upcoming operating reviews} files {Review results, research, and plans} email {Summarize stakeholder asks from email} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a People and Human Resources user. Placeholder {plugin} selects messaging, calendar, files, or email. Each branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        studentDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.student.description`,
          defaultMessage: `{plugin, select, github {Debug code and projects} email {Summarize updates for classes from email} files {Review notes, readings, and papers} calendar {Track due dates and study blocks} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a Student. Placeholder {plugin} selects github, email, files, or calendar. Each branch describes the corresponding role-specific integration. Short standalone label.`,
        },
        somethingElseDescription: {
          id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.something_else.description`,
          defaultMessage: `{plugin, select, messaging {Get context from recent team discussions} email {Summarize stakeholder asks from email} files {Review results, research, and plans} calendar {Prep for upcoming meetings} other {Connect your work tools}}`,
          description: `Supporting description under a suggested plugin on the ChatGPT Work personalization screen for a user who selected Something else or entered an unrecognized role. Placeholder {plugin} selects messaging, email, files, or calendar. Short standalone label.`,
        },
      })),
      (F = {
        engineering: { description: P.engineeringDescription },
        product_management: { description: P.productManagementDescription },
        design: { description: P.designDescription },
        data_science: { description: P.dataScienceDescription },
        finance: { description: P.financeDescription },
        marketing: { description: P.marketingDescription },
        sales: { description: P.salesDescription },
        operations: { description: P.operationsDescription },
        people_hr: { description: P.peopleHrDescription },
        legal: { description: P.operationsDescription },
        student: { description: P.studentDescription },
        something_else: { description: P.somethingElseDescription },
      }));
  }))();
}
function L(e) {
  let t = e.release.app_templates ?? [],
    n = [
      ...(e.release.app_ids ?? []),
      ...t.flatMap((e) =>
        (e.instances ?? []).filter((e) => e.scope === `USER`).map((e) => e.id),
      ),
    ];
  n.length === 0 && e.canonical_app_id != null && n.push(e.canonical_app_id);
  let r = new Map();
  for (let e of [
    ...n,
    ...t.flatMap((e) =>
      e.materialized_app_ids?.length ? e.materialized_app_ids : [e.template_id],
    ),
  ])
    r.set(d(e), e);
  return [...r.values()];
}
function R(e, t) {
  return e?.find((e) => d(e.id) === d(t));
}
function z(e) {
  return e == null
    ? null
    : e.disabled_reason === `plan_not_eligible`
      ? `plan_not_eligible`
      : e.disabled_reason != null && e.disabled_reason !== `disabled_by_admin`
        ? `unavailable`
        : e.status === `DISABLED_BY_ADMIN` ||
            e.disabled_reason === `disabled_by_admin`
          ? `disabled_by_admin`
          : !e.available || (!e.installed && !e.can_install)
            ? `unavailable`
            : null;
}
function B(e, t) {
  if (e.disabled_reason === `plan_not_eligible`) return `plan_not_eligible`;
  if (e.disabled_reason === `disabled_by_admin`) return `disabled_by_admin`;
  let n = L(e).map((e) => z(R(t, e))),
    r = n[0];
  return r != null && n.every((e) => e != null)
    ? n.every((e) => e === r)
      ? r
      : `unavailable`
    : e.disabled_reason != null || e.installation_policy === `NOT_AVAILABLE`
      ? `unavailable`
      : e.status === `DISABLED_BY_ADMIN`
        ? `disabled_by_admin`
        : null;
}
function V(e, t) {
  return e.every((e) => L(e).every((e) => R(t, e) != null));
}
function H(e, t, n, r) {
  return !t.has(e.id) || B(e, n) != null
    ? !1
    : L(e)
        .filter((e) => z(R(n, e)) == null)
        .every(
          (e) =>
            R(n, e)?.installed === !0 ||
            r?.some((t) => d(t.connector_id) === d(e)),
        );
}
function U({
  primary: e,
  fallback: t,
  apps: n,
  initiallyInstalledIds: r,
  preferUnconnected: i,
  hideInitiallyInstalled: a = i,
  complete: o,
}) {
  let s = e.filter(
      (e) => B(e, n) == null && (!a || (r != null && !r.has(e.id))),
    ),
    c = new Set(e.map(({ id: e }) => e)),
    l = t.filter(
      (e) =>
        !c.has(e.id) &&
        V([e], n) &&
        B(e, n) == null &&
        (!a || (r != null && !r.has(e.id))),
    ),
    u = new Map([...s, ...l].map((e) => [e.id, e]));
  return u.size === 0 && i && o
    ? e.filter((e) => r?.has(e.id) && B(e, n) == null).slice(0, 4)
    : [...u.values()].slice(0, 4);
}
function W(e, t, n) {
  if (!e?.length) return { primary: [...t], secondary: [...n] };
  let r = new Map([...n, ...t].map((e) => [e.id, e]));
  return {
    primary: e.slice(0, 7).map((e) => r.get(e) ?? { id: e }),
    secondary: [],
  };
}
function G(e, t, n) {
  if (e.workspace_id !== t) return [];
  let r = new Map();
  for (let t of e.connector_stats ?? []) {
    let e = t.unique_user_cnt_by_role?.[n] ?? 0;
    if (!Number.isSafeInteger(e) || e < 4) continue;
    let i = t.unique_user_cnt ?? 0,
      a = r.get(t.connector_id);
    (a == null || e > a.role || (e === a.role && i > a.workspace)) &&
      r.set(t.connector_id, { role: e, workspace: i });
  }
  return [...r]
    .sort(([e, t], [n, r]) => {
      let i = e < n ? -1 : Number(e > n);
      return r.role - t.role || r.workspace - t.workspace || i;
    })
    .map(([e]) => e);
}
function K(e, t, n) {
  if (e?.workspace_id !== t) return;
  let r = n.release.app_templates,
    i = r?.length ? (n.release.app_ids ?? []) : L(n),
    a = !r?.length && i.length === 1 ? i[0] : n.canonical_app_id;
  if (
    a == null ||
    !i.some((e) => d(e) === d(a)) ||
    (r?.length &&
      (n.is_template ||
        r.some((e) =>
          [
            e.template_id,
            ...(e.materialized_app_ids ?? []),
            ...(e.instances?.map((e) => e.id) ?? []),
          ].some((e) => d(e) === d(a)),
        )))
  )
    return;
  let o = (
    e.connector_stats?.find((e) => e.connector_id === a) ??
    e.connector_stats?.find((e) => d(e.connector_id) === d(a))
  )?.unique_user_cnt;
  return o != null && Number.isSafeInteger(o) && o >= 10 ? o : void 0;
}
function q(e, t) {
  let n = 0,
    r = !1;
  for (let i of e) {
    let e = L(i);
    if (e.length === 0) {
      n++;
      continue;
    }
    let a = e.map((e) => t?.find((t) => d(t.id) === d(e)));
    a.some(
      (e) =>
        e != null &&
        e.status !== `DISABLED_BY_ADMIN` &&
        e.disabled_reason !== `disabled_by_admin` &&
        (e.installed || e.available || e.can_install),
    )
      ? n++
      : a.some((e) => e == null) && (r = !0);
  }
  return r ? null : n;
}
function J() {
  return (J = e(() => {}))();
}
function Y(e, n) {
  return f({
    queryKey: [`plugins`, `enterprise-onboarding`, e, [...n]],
    staleTime: 3e5,
    retry: !1,
    enabled: n.length > 0,
    queryFn: async ({ signal: r }) => {
      let i = await Promise.all(
          Array.from({ length: Math.ceil(n.length / 50) }, (i, a) =>
            t.safePost(`/ps/plugins/batch`, {
              surface: `onboarding`,
              additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
              requestBody: { plugin_ids: n.slice(a * 50, (a + 1) * 50) },
              signal: r,
            }),
          ),
        ),
        a = new Map(
          i
            .flatMap(({ results: e }) => e)
            .map(({ requested_plugin_id: e, plugin: t }) => [
              e,
              {
                ...t,
                workspace_id: t.workspace_id ?? null,
                release: {
                  ...t.release,
                  interface: {
                    ...t.release.interface,
                    short_description:
                      t.release.interface.short_description ?? null,
                    category: t.release.interface.category ?? null,
                    capabilities: t.release.interface.capabilities ?? [],
                    logo_url: t.release.interface.logo_url ?? null,
                  },
                  skills: t.release.skills?.map((e) => ({
                    ...e,
                    interface:
                      e.interface == null
                        ? null
                        : {
                            ...e.interface,
                            display_name: e.interface.display_name ?? null,
                            short_description:
                              e.interface.short_description ?? null,
                            icon_small_url: e.interface.icon_small_url ?? null,
                            icon_large_url: e.interface.icon_large_url ?? null,
                          },
                  })),
                },
                dependencies: t.dependencies?.map((e) => ({
                  ...e,
                  navigation:
                    e.navigation == null
                      ? e.navigation
                      : {
                          ...e.navigation,
                          kind: e.navigation.kind ?? `plugin_detail`,
                        },
                })),
              },
            ]),
        );
      return n.flatMap((e) => a.get(e) ?? []);
    },
  });
}
function X(e) {
  return f({
    queryKey: [`tpp-onboarding`, `workspace-connector-stats`, e],
    staleTime: 3e5,
    retry: !1,
    queryFn: ({ signal: n }) =>
      t.safeGet(`/aip/workspace/connector-stats`, {
        additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
        signal: n,
      }),
  });
}
function ee(e, n, r) {
  return f({
    queryKey: [`tpp-onboarding`, `role-popular-plugins`, n, r],
    staleTime: 3e5,
    retry: !1,
    refetchOnWindowFocus: !1,
    queryFn: async ({ signal: i }) => {
      if (r == null) return [];
      let o = new AbortController(),
        s = AbortSignal.any([i, o.signal]),
        c,
        u = [],
        f = () => (s.aborted ? [] : [...new Set(u.filter((e) => e != null))]),
        p = async () => {
          let i = G(await e.queryClient.fetchQuery(X(n)), n.accountId, r).slice(
              0,
              Q,
            ),
            o = { accountId: n.accountId, hostId: a, roots: void 0 },
            c = e.query.getOptions(l, o),
            p = Y(n, A),
            m = [
              ...(Z(e.queryClient, p.queryKey, 6e5)
                ? (e.queryClient.getQueryData(p.queryKey) ?? [])
                : []
              ).map((e) => ({
                id: e.id,
                canonicalAppId: e.canonical_app_id,
                isTemplate: e.is_template,
                requiresLocalExecutor: e.release.requires_local_executor,
              })),
              ...(Z(e.queryClient, c.queryKey, 6e4)
                ? (e.query.getData(l, o) ?? [])
                : []
              ).flatMap(
                ({
                  plugin: e,
                  canonicalAppId: t,
                  isTemplate: n,
                  requiresLocalExecutor: r,
                }) =>
                  e.remotePluginId == null
                    ? []
                    : [
                        {
                          id: e.remotePluginId,
                          canonicalAppId: t,
                          isTemplate: n,
                          requiresLocalExecutor: r,
                        },
                      ],
              ),
            ];
          s.throwIfAborted();
          let h = i.map(async (e) => {
            let r = m.find(
              (t) =>
                d(t.id) === d(e) ||
                (t.canonicalAppId != null && d(t.canonicalAppId) === d(e)),
            );
            if (r != null) return r;
            try {
              let { plugin: r } = await t.safeGet(
                `/ps/plugins/canonical-app/{app_id}`,
                {
                  surface: `onboarding`,
                  additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
                  parameters: {
                    path: { app_id: e },
                    query: { includeDownloadUrls: !1 },
                  },
                  signal: s,
                },
              );
              return r == null
                ? null
                : {
                    id: r.id,
                    isTemplate: r.is_template,
                    requiresLocalExecutor: r.release.requires_local_executor,
                  };
            } catch {
              return (s.throwIfAborted(), null);
            }
          });
          return (
            await Promise.all(
              h.map(async (e, t) => {
                let n = await e;
                !s.aborted &&
                  n != null &&
                  !n.isTemplate &&
                  !n.requiresLocalExecutor &&
                  (u[t] = n.id);
              }),
            ),
            f()
          );
        };
      try {
        return await Promise.race([
          p(),
          new Promise((e) => {
            c = setTimeout(() => e(f()), 2500);
          }),
        ]);
      } catch {
        return [];
      } finally {
        (clearTimeout(c), o.abort());
      }
    },
  });
}
function Z(e, t, n) {
  let r = e.getQueryState(t);
  return (
    r?.status === `success` &&
    !r.isInvalidated &&
    Date.now() - r.dataUpdatedAt < n
  );
}
function te(e, n) {
  return f({
    queryKey: [`plugins`, `enterprise-onboarding-featured`, e, n],
    staleTime: 3e5,
    retry: !1,
    queryFn: async ({ signal: r, client: a }) => {
      let [o, s] = await Promise.all([
          t
            .safeGet(`/plugins/featured`, {
              parameters: { query: { platform: `work` } },
              signal: r,
            })
            .catch(() => (r.throwIfAborted(), [])),
          (async () => {
            let i = [],
              a;
            for (let o = 0; o < 20; o += 1) {
              let { plugins: o, pagination: s } = await t.safeGet(
                `/ps/plugin-categories/{category_slug}/plugins`,
                {
                  surface: `onboarding`,
                  additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                  parameters: {
                    path: { category_slug: `featured` },
                    query: {
                      limit: 50,
                      pageToken: a,
                      scope: `GLOBAL`,
                      surface: n ? `work_onboarding` : void 0,
                    },
                  },
                  signal: r,
                },
              );
              if ((i.push(...o.map(({ id: e }) => e)), !s.next_page_token))
                break;
              a = s.next_page_token;
            }
            return i;
          })(),
        ]),
        l = c(i().trim().catch(``))
          .catch([])
          .parse(o)
          .filter((e) => e.length > 0);
      return a.fetchQuery(Y(e, [...new Set([...l, ...s])]));
    },
  });
}
var Q;
function $() {
  return ($ = e(() => {
    (m(), p(), r(), u(), o(), I(), J(), (Q = 7));
  }))();
}
export {
  _ as C,
  v as S,
  x as T,
  T as _,
  X as a,
  O as b,
  J as c,
  B as d,
  L as f,
  A as g,
  k as h,
  ee as i,
  H as l,
  U as m,
  $ as n,
  q as o,
  W as p,
  Y as r,
  V as s,
  te as t,
  K as u,
  D as v,
  S as w,
  I as x,
  E as y,
};
//# sourceMappingURL=queries-8bb75661675a.js.map
