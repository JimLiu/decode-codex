import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Din as n,
  GS as r,
  Gvt as i,
  HMt as a,
  KS as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  QT as d,
  Rin as f,
  US as ee,
  WMt as p,
  WS as m,
  XT as h,
  YS as g,
  ZS as te,
  _Yt as _,
  a5 as v,
  aOt as y,
  cfn as b,
  ckt as x,
  eC as S,
  eln as C,
  f7t as w,
  gYt as T,
  iOt as E,
  ikt as D,
  mkt as O,
  sfn as k,
  tC as A,
  vtt as j,
  y7t as M,
} from "./app-shared-122c56612a72.js";
import {
  B0t as N,
  Jln as ne,
  V0t as P,
  Yln as F,
} from "./app-initial-69cd8dbddec5.js";
import { n as re, t as I } from "./radio-group-3acd6424cfd1.js";
var L;
function R() {
  return (R = e(() => {
    (l(),
      (L = n({
        questionLabel: {
          id: `navigation.survey.valueSurvey.questionLabel`,
          defaultMessage: `{index}. {question}`,
          description: `Question label shown above each answer group in the in-product Value Survey modal. Placeholder {index} is a 1-based integer question number, and placeholder {question} is the localized question text.`,
        },
        productivityImpactPrompt: {
          id: `navigation.survey.valueSurvey.questions.productivityImpact.prompt`,
          defaultMessage: `Which of the following best reflects how ChatGPT has impacted your productivity?`,
          description: `Question prompt shown in the in-product Value Survey modal after an enterprise end user opens the survey from a survey prompt. Audience is enterprise users reflecting on work outcomes; tone should stay neutral and analytical. This is a full-sentence prompt and may wrap across multiple lines.`,
        },
        productivityImpactOptionDecreased: {
          id: `navigation.survey.valueSurvey.questions.productivityImpact.options.decreased`,
          defaultMessage: `Decreased`,
          description: `Single-select radio option label for the productivity-impact question in the in-product Value Survey modal for enterprise end users. Keep wording very short because options are displayed in compact tiles.`,
        },
        productivityImpactOptionNoImpact: {
          id: `navigation.survey.valueSurvey.questions.productivityImpact.options.noImpact`,
          defaultMessage: `No impact`,
          description: `Single-select radio option label for the productivity-impact question in the in-product Value Survey modal for enterprise end users. Keep wording concise to fit compact option tiles.`,
        },
        productivityImpactOptionSlightIncrease: {
          id: `navigation.survey.valueSurvey.questions.productivityImpact.options.slightIncrease`,
          defaultMessage: `Slight increase`,
          description: `Single-select radio option label for the productivity-impact question in the in-product Value Survey modal for enterprise end users. Keep wording concise to fit compact option tiles.`,
        },
        productivityImpactOptionModeratelyIncreased: {
          id: `navigation.survey.valueSurvey.questions.productivityImpact.options.moderatelyIncreased`,
          defaultMessage: `Moderately increased`,
          description: `Single-select radio option label for the productivity-impact question in the in-product Value Survey modal for enterprise end users. Keep wording concise to fit compact option tiles.`,
        },
        productivityImpactOptionSignificantlyIncreased: {
          id: `navigation.survey.valueSurvey.questions.productivityImpact.options.significantlyIncreased`,
          defaultMessage: `Significantly increased`,
          description: `Single-select radio option label for the productivity-impact question in the in-product Value Survey modal for enterprise end users. Keep wording concise to fit compact option tiles.`,
        },
        hoursSavedPrompt: {
          id: `navigation.survey.valueSurvey.questions.hoursSaved.prompt`,
          defaultMessage: `On average, how many hours per week do you estimate ChatGPT helps you save on work-related tasks?`,
          description: `Question prompt shown in the in-product Value Survey modal asking enterprise end users to estimate weekly time savings from ChatGPT for work tasks. Tone should be neutral and self-reporting. This full-sentence prompt can wrap across lines and introduces the numeric options that follow.`,
        },
        hoursSavedOption0Hours: {
          id: `navigation.survey.valueSurvey.questions.hoursSaved.options.0Hours`,
          defaultMessage: `0 hours (No time saved)`,
          description: `Single-select radio option label for the hours-saved question in the in-product Value Survey modal. The parenthetical text clarifies that zero means no time savings; keep wording compact for the option tile.`,
        },
        hoursSavedOptionUpTo2: {
          id: `navigation.survey.valueSurvey.questions.hoursSaved.options.upTo2`,
          defaultMessage: `Up to 2 hours each week`,
          description: `Single-select radio option label for the hours-saved question in the in-product Value Survey modal for enterprise end users. Keep wording concise because it appears in a compact option tile.`,
        },
        hoursSavedOption2To5: {
          id: `navigation.survey.valueSurvey.questions.hoursSaved.options.2To5`,
          defaultMessage: `Between 2 and 5 hours each week`,
          description: `Single-select radio option label for the hours-saved question in the in-product Value Survey modal for enterprise end users. Keep wording concise because it appears in a compact option tile.`,
        },
        hoursSavedOption5To10: {
          id: `navigation.survey.valueSurvey.questions.hoursSaved.options.5To10`,
          defaultMessage: `Between 5 and 10 hours each week`,
          description: `Single-select radio option label for the hours-saved question in the in-product Value Survey modal for enterprise end users. Keep wording concise because it appears in a compact option tile.`,
        },
        hoursSavedOptionMoreThan10: {
          id: `navigation.survey.valueSurvey.questions.hoursSaved.options.moreThan10`,
          defaultMessage: `More than 10 hours each week`,
          description: `Single-select radio option label for the hours-saved question in the in-product Value Survey modal for enterprise end users. Keep wording concise because it appears in a compact option tile.`,
        },
        hoursSavedOptionDecreased: {
          id: `navigation.survey.valueSurvey.questions.hoursSaved.options.decreased`,
          defaultMessage: `Decreased`,
          description: `Single-select radio option label for the hours-saved question in the in-product Value Survey modal when respondents report reduced efficiency.`,
        },
        workQualityPrompt: {
          id: `navigation.survey.valueSurvey.questions.workQuality.prompt`,
          defaultMessage: `How strongly do you agree or disagree with the statement: "ChatGPT has improved the quality of my work"?`,
          description: `Question prompt shown in the in-product Value Survey modal asking enterprise end users to rate whether ChatGPT improved work quality.`,
        },
        workQualityOptionStronglyDisagree: {
          id: `navigation.survey.valueSurvey.questions.workQuality.options.stronglyDisagree`,
          defaultMessage: `Strongly disagree`,
          description: `Single-select radio option label in the work-quality agreement question of the in-product Value Survey modal.`,
        },
        workQualityOptionDisagree: {
          id: `navigation.survey.valueSurvey.questions.workQuality.options.disagree`,
          defaultMessage: `Disagree`,
          description: `Single-select radio option label in the work-quality agreement question of the in-product Value Survey modal.`,
        },
        workQualityOptionNeitherAgreeNorDisagree: {
          id: `navigation.survey.valueSurvey.questions.workQuality.options.neitherAgreeNorDisagree`,
          defaultMessage: `Neither agree nor disagree`,
          description: `Single-select radio option label in the work-quality agreement question of the in-product Value Survey modal.`,
        },
        workQualityOptionAgree: {
          id: `navigation.survey.valueSurvey.questions.workQuality.options.agree`,
          defaultMessage: `Agree`,
          description: `Single-select radio option label in the work-quality agreement question of the in-product Value Survey modal.`,
        },
        workQualityOptionStronglyAgree: {
          id: `navigation.survey.valueSurvey.questions.workQuality.options.stronglyAgree`,
          defaultMessage: `Strongly agree`,
          description: `Single-select radio option label in the work-quality agreement question of the in-product Value Survey modal.`,
        },
        workSatisfactionImpactPrompt: {
          id: `navigation.survey.valueSurvey.questions.workSatisfactionImpact.prompt`,
          defaultMessage: `How strongly do you agree or disagree with the statement: "ChatGPT has increased my satisfaction at work"?`,
          description: `Question prompt shown in the in-product Value Survey modal asking enterprise end users about work satisfaction impact.`,
        },
        workSatisfactionImpactOptionStronglyDisagree: {
          id: `navigation.survey.valueSurvey.questions.workSatisfactionImpact.options.stronglyDisagree`,
          defaultMessage: `Strongly disagree`,
          description: `Single-select radio option label in the work-satisfaction agreement question of the in-product Value Survey modal.`,
        },
        workSatisfactionImpactOptionDisagree: {
          id: `navigation.survey.valueSurvey.questions.workSatisfactionImpact.options.disagree`,
          defaultMessage: `Disagree`,
          description: `Single-select radio option label in the work-satisfaction agreement question of the in-product Value Survey modal.`,
        },
        workSatisfactionImpactOptionNeitherAgreeNorDisagree: {
          id: `navigation.survey.valueSurvey.questions.workSatisfactionImpact.options.neitherAgreeNorDisagree`,
          defaultMessage: `Neither agree nor disagree`,
          description: `Single-select radio option label in the work-satisfaction agreement question of the in-product Value Survey modal.`,
        },
        workSatisfactionImpactOptionAgree: {
          id: `navigation.survey.valueSurvey.questions.workSatisfactionImpact.options.agree`,
          defaultMessage: `Agree`,
          description: `Single-select radio option label in the work-satisfaction agreement question of the in-product Value Survey modal.`,
        },
        workSatisfactionImpactOptionStronglyAgree: {
          id: `navigation.survey.valueSurvey.questions.workSatisfactionImpact.options.stronglyAgree`,
          defaultMessage: `Strongly agree`,
          description: `Single-select radio option label in the work-satisfaction agreement question of the in-product Value Survey modal.`,
        },
        stakeholderServicePrompt: {
          id: `navigation.survey.valueSurvey.questions.stakeholderService.prompt`,
          defaultMessage: `How strongly do you agree or disagree with the statement: "ChatGPT has improved my ability to serve customers, partners, or stakeholders"?`,
          description: `Question prompt shown in the in-product Value Survey modal asking about stakeholder-serving impact.`,
        },
        stakeholderServiceOptionStronglyDisagree: {
          id: `navigation.survey.valueSurvey.questions.stakeholderService.options.stronglyDisagree`,
          defaultMessage: `Strongly disagree`,
          description: `Single-select radio option label in the stakeholder-service agreement question of the in-product Value Survey modal.`,
        },
        stakeholderServiceOptionDisagree: {
          id: `navigation.survey.valueSurvey.questions.stakeholderService.options.disagree`,
          defaultMessage: `Disagree`,
          description: `Single-select radio option label in the stakeholder-service agreement question of the in-product Value Survey modal.`,
        },
        stakeholderServiceOptionNeitherAgreeNorDisagree: {
          id: `navigation.survey.valueSurvey.questions.stakeholderService.options.neitherAgreeNorDisagree`,
          defaultMessage: `Neither agree nor disagree`,
          description: `Single-select radio option label in the stakeholder-service agreement question of the in-product Value Survey modal.`,
        },
        stakeholderServiceOptionAgree: {
          id: `navigation.survey.valueSurvey.questions.stakeholderService.options.agree`,
          defaultMessage: `Agree`,
          description: `Single-select radio option label in the stakeholder-service agreement question of the in-product Value Survey modal.`,
        },
        stakeholderServiceOptionStronglyAgree: {
          id: `navigation.survey.valueSurvey.questions.stakeholderService.options.stronglyAgree`,
          defaultMessage: `Strongly agree`,
          description: `Single-select radio option label in the stakeholder-service agreement question of the in-product Value Survey modal.`,
        },
        newTasksAbilityPrompt: {
          id: `navigation.survey.valueSurvey.questions.newTasksAbility.prompt`,
          defaultMessage: `How strongly do you agree or disagree with the statement: "ChatGPT has increased my ability to complete new tasks or activities"?`,
          description: `Question prompt shown in the in-product Value Survey modal asking enterprise end users to rate agreement with a statement about their ability to complete new tasks. This uses Likert-style agree/disagree framing and should remain neutral and professional. Full sentence can wrap across multiple lines.`,
        },
        eduProductivityImpactPrompt: {
          id: `navigation.survey.valueSurvey.questions.eduProductivityImpact.prompt`,
          defaultMessage: `Which of the following best reflects how ChatGPT Edu has impacted your productivity in your work or studies?`,
          description: `Question prompt shown in the in-product Value Survey modal for ChatGPT Edu workspaces asking end users to reflect on productivity across work or studies. Use consistent terminology for 'work or studies' and 'work or learning'; both refer to professional or academic activities and should be translated the same way across Edu strings.`,
        },
        eduHoursSavedPrompt: {
          id: `navigation.survey.valueSurvey.questions.eduHoursSaved.prompt`,
          defaultMessage: `On average, how many hours per week do you estimate ChatGPT Edu helps you save on your work or studies?`,
          description: `Question prompt shown in the in-product Value Survey modal for ChatGPT Edu workspaces asking end users to estimate weekly time savings across work or studies. Use consistent terminology for 'work or studies' and 'work or learning'; both refer to professional or academic activities and should be translated the same way across Edu strings.`,
        },
        eduWorkQualityPrompt: {
          id: `navigation.survey.valueSurvey.questions.eduWorkQuality.prompt`,
          defaultMessage: `How strongly do you agree or disagree with the statement: "ChatGPT Edu improves the quality of what I produce (for example: writing, analysis, studying, lesson materials, or administrative work)"?`,
          description: `Edu Likert prompt about the quality of the user's own outputs or tasks. Examples in parentheses are outputs or tasks in educational contexts, such as writing, analysis, study-related work, lesson materials, or administrative tasks. Here, 'studying' means study-related work or activity, not a research paper or study.`,
        },
        eduWorkSatisfactionImpactPrompt: {
          id: `navigation.survey.valueSurvey.questions.eduWorkSatisfactionImpact.prompt`,
          defaultMessage: `How strongly do you agree or disagree with the statement: "ChatGPT Edu has increased my satisfaction with my work or learning"?`,
          description: `Question prompt shown in the in-product Value Survey modal for ChatGPT Edu workspaces asking about satisfaction with work or learning. Use consistent terminology for 'work or studies' and 'work or learning'; both refer to professional or academic activities and should be translated the same way across Edu strings.`,
        },
        eduLearningConceptsImpactPrompt: {
          id: `navigation.survey.valueSurvey.questions.eduLearningConceptsImpact.prompt`,
          defaultMessage: `How strongly do you agree or disagree with the statement: "ChatGPT Edu helps me learn, teach, or apply new concepts and approaches that would otherwise be difficult for me"?`,
          description: `Edu survey Likert prompt in the modal. Audience includes educators and learners. 'Teach' means teach others, such as students or peers. 'Apply' means put into practice rather than apply for something.`,
        },
        eduCreativeThinkingImpactPrompt: {
          id: `navigation.survey.valueSurvey.questions.eduCreativeThinkingImpact.prompt`,
          defaultMessage: `How strongly do you agree or disagree with the statement: "ChatGPT Edu helps me generate new ideas and approaches, and solve problems in more creative ways"?`,
          description: `Question prompt shown in the in-product Value Survey modal for ChatGPT Edu workspaces asking about creativity and idea exploration.`,
        },
        newTasksAbilityOptionStronglyDisagree: {
          id: `navigation.survey.valueSurvey.questions.newTasksAbility.options.stronglyDisagree`,
          defaultMessage: `Strongly disagree`,
          description: `Single-select radio option label in the Likert-scale agreement question of the in-product Value Survey modal for enterprise end users. Keep wording short and standard for agreement scales.`,
        },
        newTasksAbilityOptionDisagree: {
          id: `navigation.survey.valueSurvey.questions.newTasksAbility.options.disagree`,
          defaultMessage: `Disagree`,
          description: `Single-select radio option label in the Likert-scale agreement question of the in-product Value Survey modal for enterprise end users. Keep wording short and standard for agreement scales.`,
        },
        newTasksAbilityOptionNeitherAgreeNorDisagree: {
          id: `navigation.survey.valueSurvey.questions.newTasksAbility.options.neitherAgreeNorDisagree`,
          defaultMessage: `Neither agree nor disagree`,
          description: `Single-select radio option label in the Likert-scale agreement question of the in-product Value Survey modal for enterprise end users. Keep wording short and standard for agreement scales.`,
        },
        newTasksAbilityOptionAgree: {
          id: `navigation.survey.valueSurvey.questions.newTasksAbility.options.agree`,
          defaultMessage: `Agree`,
          description: `Single-select radio option label in the Likert-scale agreement question of the in-product Value Survey modal for enterprise end users. Keep wording short and standard for agreement scales.`,
        },
        newTasksAbilityOptionStronglyAgree: {
          id: `navigation.survey.valueSurvey.questions.newTasksAbility.options.stronglyAgree`,
          defaultMessage: `Strongly agree`,
          description: `Single-select radio option label in the Likert-scale agreement question of the in-product Value Survey modal for enterprise end users. Keep wording short and standard for agreement scales.`,
        },
        openEndedFeedbackPrompt: {
          id: `navigation.survey.valueSurvey.questions.openEndedFeedback.prompt`,
          defaultMessage: `What do you wish ChatGPT could do or could do better?`,
          description: `Optional free-form final question in the enterprise value survey modal. Audience is enterprise and Edu workspace users sharing product feedback. Keep the wording natural and open-ended.`,
        },
        modalLabel: {
          id: `navigation.survey.valueSurvey.modalLabel`,
          defaultMessage: `Value Survey`,
          description: `Accessible aria-label announced by screen readers for the in-product Value Survey modal when it opens from a survey prompt. Audience is assistive-technology users; keep wording concise and descriptive.`,
        },
        close: {
          id: `navigation.survey.valueSurvey.close`,
          defaultMessage: `Close survey`,
          description: `Accessible aria-label for the close button in the in-product Value Survey modal. Announced to screen-reader users and triggered when they navigate to the top-right dismiss control; keep wording concise and action-oriented.`,
        },
        title: {
          id: `navigation.survey.valueSurvey.title`,
          defaultMessage: `We'd love your feedback`,
          description: `Visible heading at the top of the in-product Value Survey modal shown to enterprise end users after they click the survey prompt. This should be inviting and concise.`,
        },
        submitting: {
          id: `navigation.survey.valueSurvey.submitting`,
          defaultMessage: `Submitting…`,
          description: `Temporary button label in the in-product Value Survey modal while answers are being submitted. Audience is enterprise end users waiting for completion; tone should indicate in-progress state. Keep very short to fit inside the submit button.`,
        },
        submit: {
          id: `navigation.survey.valueSurvey.submit`,
          defaultMessage: `Submit feedback`,
          description: `Primary action button label in the in-product Value Survey modal that sends all selected answers.`,
        },
        dataUseSummary: {
          id: `navigation.survey.valueSurvey.dataUseSummary`,
          defaultMessage: `Your feedback may be shared with your organization's admins for AI adoption analysis. Your identity will be associated with your responses.`,
          description: `Short visible disclosure shown above the submit button in the Enterprise Value Survey modal. 'Admins' means organization administrators. 'Identity' means the respondent's account, such as their name or email address; responses are not anonymous. Keep concise.`,
        },
        dataUseDisclosureLabel: {
          id: `navigation.survey.valueSurvey.dataUseDisclosureLabel`,
          defaultMessage: `How my data will be used`,
          description: `ARIA label for an icon-only info button in the survey footer that opens the full data use disclosure. Not a question; use label-style text. 'My data' refers to the user's survey responses in this survey. Keep concise.`,
        },
        dataUseDisclosureBody: {
          id: `navigation.survey.valueSurvey.dataUseDisclosureBody`,
          defaultMessage: `Your organization's existing agreement with OpenAI applies to your feedback shared in this survey. Your organization's administrators may access both aggregated and individual survey responses, including your User ID. This data will be used to support analysis of AI adoption and to better understand the impact of AI tools within your organization.`,
          description: `Full data use disclosure shown in a tooltip or popover from the survey footer in the Enterprise Value Survey modal. 'Aggregated' means summary-level data across multiple users, not data for one individual. 'User ID' is a formal UI or technical field name; preserve capitalization and translate it using the standard UI term in the target language.`,
        },
        completionTitle: {
          id: `navigation.survey.valueSurvey.completionTitle`,
          defaultMessage: `You did it! 🎉`,
          description: `Title displayed after successfully submitting the enterprise value survey, with a warm appreciative tone.`,
        },
        completionMessage: {
          id: `navigation.survey.valueSurvey.completionMessage`,
          defaultMessage: `Thanks for sharing your feedback. Your input helps make ChatGPT more useful for your workspace.`,
          description: `Supportive message shown after enterprise value survey submission succeeds; should feel appreciative and positive.`,
        },
        completionClose: {
          id: `navigation.survey.valueSurvey.completionClose`,
          defaultMessage: `Done`,
          description: `Button label shown on the success screen after completing the value survey to let users close the modal.`,
        },
        error: {
          id: `navigation.survey.valueSurvey.error`,
          defaultMessage: `Something went wrong. Please try again.`,
          description: `Inline error message shown inside the in-product Value Survey modal when submitting answers fails due to a network or server issue. Audience is enterprise end users; tone should be clear and reassuring with a retry cue. This appears in a small error banner, so keep text concise.`,
        },
      })));
  }))();
}
function z(e) {
  return [
    {
      id: `strongly_agree`,
      label: e.formatMessage(L.workQualityOptionStronglyAgree),
    },
    { id: `agree`, label: e.formatMessage(L.workQualityOptionAgree) },
    {
      id: `neither_agree_nor_disagree`,
      label: e.formatMessage(L.workQualityOptionNeitherAgreeNorDisagree),
    },
    { id: `disagree`, label: e.formatMessage(L.workQualityOptionDisagree) },
    {
      id: `strongly_disagree`,
      label: e.formatMessage(L.workQualityOptionStronglyDisagree),
    },
  ];
}
function B({ id: e, prompt: t, options: n }) {
  return { kind: `single_select`, id: e, prompt: t, options: n };
}
function V(e) {
  return {
    kind: `free_text`,
    id: `open_ended_feedback`,
    prompt: e.formatMessage(L.openEndedFeedbackPrompt),
    maxLength: H,
  };
}
function ie(e, t = `default`, { includeOpenEndedFeedback: n = !0 } = {}) {
  if (t === `edu`) {
    let t = z(e),
      r = [
        B({
          id: `productivity_impact`,
          prompt: e.formatMessage(L.eduProductivityImpactPrompt),
          options: [
            {
              id: `significantly_increased`,
              label: e.formatMessage(
                L.productivityImpactOptionSignificantlyIncreased,
              ),
            },
            {
              id: `moderately_increased`,
              label: e.formatMessage(
                L.productivityImpactOptionModeratelyIncreased,
              ),
            },
            {
              id: `slight_increase`,
              label: e.formatMessage(L.productivityImpactOptionSlightIncrease),
            },
            {
              id: `no_impact`,
              label: e.formatMessage(L.productivityImpactOptionNoImpact),
            },
            {
              id: `decreased`,
              label: e.formatMessage(L.productivityImpactOptionDecreased),
            },
          ],
        }),
        B({
          id: `hours_saved`,
          prompt: e.formatMessage(L.eduHoursSavedPrompt),
          options: [
            {
              id: `more_than_10`,
              label: e.formatMessage(L.hoursSavedOptionMoreThan10),
            },
            { id: `5_to_10`, label: e.formatMessage(L.hoursSavedOption5To10) },
            { id: `2_to_5`, label: e.formatMessage(L.hoursSavedOption2To5) },
            { id: `up_to_2`, label: e.formatMessage(L.hoursSavedOptionUpTo2) },
            { id: `0_hours`, label: e.formatMessage(L.hoursSavedOption0Hours) },
            {
              id: `decreased`,
              label: e.formatMessage(L.hoursSavedOptionDecreased),
            },
          ],
        }),
        B({
          id: `work_quality_impact`,
          prompt: e.formatMessage(L.eduWorkQualityPrompt),
          options: t,
        }),
        B({
          id: `work_satisfaction_impact`,
          prompt: e.formatMessage(L.eduWorkSatisfactionImpactPrompt),
          options: t,
        }),
        B({
          id: `learn_teach_new_concepts_approaches`,
          prompt: e.formatMessage(L.eduLearningConceptsImpactPrompt),
          options: t,
        }),
        B({
          id: `creative_thinking_impact`,
          prompt: e.formatMessage(L.eduCreativeThinkingImpactPrompt),
          options: t,
        }),
      ];
    return (n && r.push(V(e)), r);
  }
  let r = [
    B({
      id: `productivity_impact`,
      prompt: e.formatMessage(L.productivityImpactPrompt),
      options: [
        {
          id: `significantly_increased`,
          label: e.formatMessage(
            L.productivityImpactOptionSignificantlyIncreased,
          ),
        },
        {
          id: `moderately_increased`,
          label: e.formatMessage(L.productivityImpactOptionModeratelyIncreased),
        },
        {
          id: `slight_increase`,
          label: e.formatMessage(L.productivityImpactOptionSlightIncrease),
        },
        {
          id: `no_impact`,
          label: e.formatMessage(L.productivityImpactOptionNoImpact),
        },
        {
          id: `decreased`,
          label: e.formatMessage(L.productivityImpactOptionDecreased),
        },
      ],
    }),
    B({
      id: `hours_saved`,
      prompt: e.formatMessage(L.hoursSavedPrompt),
      options: [
        {
          id: `more_than_10`,
          label: e.formatMessage(L.hoursSavedOptionMoreThan10),
        },
        { id: `5_to_10`, label: e.formatMessage(L.hoursSavedOption5To10) },
        { id: `2_to_5`, label: e.formatMessage(L.hoursSavedOption2To5) },
        { id: `up_to_2`, label: e.formatMessage(L.hoursSavedOptionUpTo2) },
        { id: `0_hours`, label: e.formatMessage(L.hoursSavedOption0Hours) },
        {
          id: `decreased`,
          label: e.formatMessage(L.hoursSavedOptionDecreased),
        },
      ],
    }),
    B({
      id: `work_quality_impact`,
      prompt: e.formatMessage(L.workQualityPrompt),
      options: [
        {
          id: `strongly_agree`,
          label: e.formatMessage(L.workQualityOptionStronglyAgree),
        },
        { id: `agree`, label: e.formatMessage(L.workQualityOptionAgree) },
        {
          id: `neither_agree_nor_disagree`,
          label: e.formatMessage(L.workQualityOptionNeitherAgreeNorDisagree),
        },
        { id: `disagree`, label: e.formatMessage(L.workQualityOptionDisagree) },
        {
          id: `strongly_disagree`,
          label: e.formatMessage(L.workQualityOptionStronglyDisagree),
        },
      ],
    }),
    B({
      id: `work_satisfaction_impact`,
      prompt: e.formatMessage(L.workSatisfactionImpactPrompt),
      options: [
        {
          id: `strongly_agree`,
          label: e.formatMessage(L.workSatisfactionImpactOptionStronglyAgree),
        },
        {
          id: `agree`,
          label: e.formatMessage(L.workSatisfactionImpactOptionAgree),
        },
        {
          id: `neither_agree_nor_disagree`,
          label: e.formatMessage(
            L.workSatisfactionImpactOptionNeitherAgreeNorDisagree,
          ),
        },
        {
          id: `disagree`,
          label: e.formatMessage(L.workSatisfactionImpactOptionDisagree),
        },
        {
          id: `strongly_disagree`,
          label: e.formatMessage(
            L.workSatisfactionImpactOptionStronglyDisagree,
          ),
        },
      ],
    }),
    B({
      id: `new_tasks_ability`,
      prompt: e.formatMessage(L.newTasksAbilityPrompt),
      options: [
        {
          id: `strongly_agree`,
          label: e.formatMessage(L.newTasksAbilityOptionStronglyAgree),
        },
        { id: `agree`, label: e.formatMessage(L.newTasksAbilityOptionAgree) },
        {
          id: `neither_agree_nor_disagree`,
          label: e.formatMessage(
            L.newTasksAbilityOptionNeitherAgreeNorDisagree,
          ),
        },
        {
          id: `disagree`,
          label: e.formatMessage(L.newTasksAbilityOptionDisagree),
        },
        {
          id: `strongly_disagree`,
          label: e.formatMessage(L.newTasksAbilityOptionStronglyDisagree),
        },
      ],
    }),
    B({
      id: `stakeholder_service_impact`,
      prompt: e.formatMessage(L.stakeholderServicePrompt),
      options: [
        {
          id: `strongly_agree`,
          label: e.formatMessage(L.stakeholderServiceOptionStronglyAgree),
        },
        {
          id: `agree`,
          label: e.formatMessage(L.stakeholderServiceOptionAgree),
        },
        {
          id: `neither_agree_nor_disagree`,
          label: e.formatMessage(
            L.stakeholderServiceOptionNeitherAgreeNorDisagree,
          ),
        },
        {
          id: `disagree`,
          label: e.formatMessage(L.stakeholderServiceOptionDisagree),
        },
        {
          id: `strongly_disagree`,
          label: e.formatMessage(L.stakeholderServiceOptionStronglyDisagree),
        },
      ],
    }),
  ];
  return (n && r.push(V(e)), r);
}
var H;
function U() {
  return (U = e(() => {
    (R(), (H = 2e3));
  }))();
}
async function ae({
  identity: e,
  signal: n,
  surveyId: r,
  surveyName: i,
  questions: a,
  answers: o,
}) {
  let s = [];
  for (let e of a) {
    let t = o[e.id],
      n =
        e.kind === `single_select`
          ? e.options.find(({ id: e }) => e === t)
          : void 0,
      a = e.kind === `free_text` ? t?.trim().slice(0, e.maxLength) : n?.label;
    a &&
      s.push({
        survey_id: r,
        survey_name: i,
        question_id: e.id,
        question_text: e.prompt,
        answer_id: n?.id ?? `free_text`,
        answer_text: a,
      });
  }
  if (s.length === 0) return !1;
  let c = { "ChatGPT-Account-ID": e.accountId };
  return (
    await t.safePost(`/enterprise_surveys/{survey_id}/complete`, {
      parameters: { path: { survey_id: r } },
      additionalHeaders: c,
      expectedIdentity: e,
      signal: n,
    }),
    n.throwIfAborted(),
    Promise.allSettled(
      s.map((n) =>
        t.safePost(`/unified_user_signals`, {
          additionalHeaders: c,
          expectedIdentity: e,
          requestBody: {
            signal_type: `enterprise_survey_submission`,
            product_surface: `CHAT`,
            signal_metadata: {},
            user_metadata: {},
            signal_detail: {
              common_metadata: { conversation_id: null },
              enterprise_survey_submission: n,
            },
          },
        }),
      ),
    ),
    !0
  );
}
function W() {
  return (W = e(() => {
    i();
  }))();
}
function G(e) {
  let t = (0, q.c)(40),
    n = M(D),
    i = M(x),
    { data: a, isPending: l, isError: u, refetch: d } = P(),
    f,
    p,
    h,
    g,
    _;
  if (
    t[0] !== n ||
    t[1] !== a ||
    t[2] !== u ||
    t[3] !== l ||
    t[4] !== e ||
    t[5] !== d ||
    t[6] !== i
  ) {
    _ = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let v = a?.accounts?.find((e) => e.id === a.account_ordering?.[0]);
      if (n !== e.accountId || i !== e.userId) {
        _ = null;
        break bb0;
      }
      if (v?.id !== e.accountId || v.structure !== `workspace`) {
        let n;
        t[12] === e
          ? (n = t[13])
          : ((n = (t) => {
              t || e.onClose();
            }),
            (t[12] = e),
            (t[13] = n));
        let i;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((i = (0, Y.jsx)(r, {
              title: (0, Y.jsx)(S, { children: (0, Y.jsx)(c, { ...L.title }) }),
            })),
            (t[14] = i))
          : (i = t[14]);
        let a = u ? `alert` : `status`,
          f;
        t[15] === l
          ? (f = t[16])
          : ((f = l
              ? (0, Y.jsx)(c, {
                  id: `enterpriseSurvey.loading`,
                  defaultMessage: `Loading survey…`,
                  description: `Survey workspace policy is loading`,
                })
              : (0, Y.jsx)(c, {
                  id: `enterpriseSurvey.unavailable`,
                  defaultMessage: `We couldn’t load this survey. Try again or close this dialog.`,
                  description: `The survey workspace or policy could not be loaded`,
                })),
            (t[15] = l),
            (t[16] = f));
        let p;
        t[17] !== a || t[18] !== f
          ? ((p = (0, Y.jsx)(o, {
              children: (0, Y.jsx)(`p`, { role: a, children: f }),
            })),
            (t[17] = a),
            (t[18] = f),
            (t[19] = p))
          : (p = t[19]);
        let h;
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((h = (0, Y.jsx)(c, {
              id: `enterpriseSurvey.close`,
              defaultMessage: `Close survey`,
              description: `Dismisses a survey that is loading or unavailable`,
            })),
            (t[20] = h))
          : (h = t[20]);
        let g;
        t[21] === e.onClose
          ? (g = t[22])
          : ((g = (0, Y.jsx)(s, { onClick: e.onClose, children: h })),
            (t[21] = e.onClose),
            (t[22] = g));
        let v;
        t[23] !== l || t[24] !== d
          ? ((v = l
              ? null
              : (0, Y.jsx)(s, {
                  onClick: () => void d(),
                  children: (0, Y.jsx)(c, {
                    id: `enterpriseSurvey.retry`,
                    defaultMessage: `Try again`,
                    description: `Retry loading the workspace policy for a survey`,
                  }),
                })),
            (t[23] = l),
            (t[24] = d),
            (t[25] = v))
          : (v = t[25]);
        let y;
        t[26] !== g || t[27] !== v
          ? ((y = (0, Y.jsx)(o, {
              children: (0, Y.jsxs)(m, { children: [g, v] }),
            })),
            (t[26] = g),
            (t[27] = v),
            (t[28] = y))
          : (y = t[28]);
        let b;
        t[29] !== y || t[30] !== p
          ? ((b = (0, Y.jsxs)(ee, { children: [i, p, y] })),
            (t[29] = y),
            (t[30] = p),
            (t[31] = b))
          : (b = t[31]);
        let x;
        (t[32] !== b || t[33] !== n
          ? ((x = (0, Y.jsx)(te, { open: !0, onOpenChange: n, children: b })),
            (t[32] = b),
            (t[33] = n),
            (t[34] = x))
          : (x = t[34]),
          (_ = x));
        break bb0;
      }
      ((f = K),
        (p = `${e.accountId}:${e.userId}:${e.surveyId}`),
        (h = e),
        (g = y(v.plan_type) ? `edu` : `default`));
    }
    ((t[0] = n),
      (t[1] = a),
      (t[2] = u),
      (t[3] = l),
      (t[4] = e),
      (t[5] = d),
      (t[6] = i),
      (t[7] = f),
      (t[8] = p),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _));
  } else ((f = t[7]), (p = t[8]), (h = t[9]), (g = t[10]), (_ = t[11]));
  if (_ !== Symbol.for(`react.early_return_sentinel`)) return _;
  let v;
  return (
    t[35] !== f || t[36] !== p || t[37] !== h || t[38] !== g
      ? ((v = (0, Y.jsx)(f, { ...h, variant: g }, p)),
        (t[35] = f),
        (t[36] = p),
        (t[37] = h),
        (t[38] = g),
        (t[39] = v))
      : (v = t[39]),
    v
  );
}
function K(e) {
  let t = (0, q.c)(26),
    {
      accountId: n,
      userId: i,
      surveyId: a,
      surveyName: l,
      onClose: u,
      onCompleted: d,
      variant: g,
    } = e,
    y = f(),
    b = _(),
    x = ie(y, g, { includeOpenEndedFeedback: !p(`2221440816`) }),
    C;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = {}), (t[0] = C))
    : (C = t[0]);
  let [w, T] = (0, J.useState)(C),
    [E, D] = (0, J.useState)(`idle`),
    O = (0, J.useRef)(null),
    k = (0, J.useRef)(!1),
    A,
    j;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = () => () => {
        O.current?.abort();
      }),
      (j = []),
      (t[1] = A),
      (t[2] = j))
    : ((A = t[1]), (j = t[2])),
    (0, J.useEffect)(A, j));
  let M;
  t[3] === w
    ? (M = t[4])
    : ((M = (e) => w[e.id]?.trim()), (t[3] = w), (t[4] = M));
  let N = x.some(M),
    P = E === `pending`,
    F;
  t[5] === u
    ? (F = t[6])
    : ((F = () => {
        k.current || u();
      }),
      (t[5] = u),
      (t[6] = F));
  let I = F,
    R = async () => {
      if (k.current) return;
      ((k.current = !0), O.current?.abort());
      let e = new AbortController();
      ((O.current = e), D(`pending`));
      try {
        let t = await ae({
          identity: { accountId: n, userId: i },
          signal: e.signal,
          surveyId: a,
          surveyName: l,
          questions: x,
          answers: w,
        });
        (D(t ? `completed` : `idle`),
          t && b.invalidateQueries({ queryKey: [`enterpriseSurvey`] }));
      } catch {
        e.signal.aborted || D(`error`);
      }
      k.current = !1;
    },
    z = te,
    B;
  t[7] === I
    ? (B = t[8])
    : ((B = (e) => {
        e || I();
      }),
      (t[7] = I),
      (t[8] = B));
  let V = !P,
    H;
  t[9] === y
    ? (H = t[10])
    : ((H = y.formatMessage(L.modalLabel)), (t[9] = y), (t[10] = H));
  let U;
  t[11] === H
    ? (U = t[12])
    : ((U = { "aria-label": H, "aria-labelledby": void 0 }),
      (t[11] = H),
      (t[12] = U));
  let W = ee,
    G = (e) => {
      (e.preventDefault(), R());
    },
    K = E === `completed` ? L.completionTitle : L.title,
    X;
  t[13] === K
    ? (X = t[14])
    : ((X = (0, Y.jsx)(r, {
        className: `shrink-0`,
        titleClassName: `pe-8`,
        title: (0, Y.jsx)(S, { children: (0, Y.jsx)(c, { ...K }) }),
      })),
      (t[13] = K),
      (t[14] = X));
  let Z =
      E === `completed`
        ? (0, Y.jsxs)(Y.Fragment, {
            children: [
              (0, Y.jsx)(o, {
                children: (0, Y.jsx)(`p`, {
                  children: (0, Y.jsx)(c, { ...L.completionMessage }),
                }),
              }),
              (0, Y.jsx)(o, {
                children: (0, Y.jsx)(m, {
                  children: (0, Y.jsx)(s, {
                    type: `button`,
                    color: `primary`,
                    onClick: () => {
                      (d?.(), u());
                    },
                    children: (0, Y.jsx)(c, { ...L.completionClose }),
                  }),
                }),
              }),
            ],
          })
        : (0, Y.jsxs)(Y.Fragment, {
            children: [
              (0, Y.jsx)(`div`, {
                className: `min-h-0 overflow-y-auto`,
                children: x.map((e, t) =>
                  (0, Y.jsx)(
                    o,
                    {
                      children: (0, Y.jsxs)(`fieldset`, {
                        className: `flex flex-col gap-3`,
                        disabled: P,
                        children: [
                          (0, Y.jsx)(`legend`, {
                            className: `pb-2 text-sm font-medium`,
                            children: (0, Y.jsx)(c, {
                              ...L.questionLabel,
                              values: { index: t + 1, question: e.prompt },
                            }),
                          }),
                          e.kind === `free_text`
                            ? (0, Y.jsx)(ne, {
                                "aria-label": e.prompt,
                                value: w[e.id] ?? ``,
                                maxLength: e.maxLength,
                                onChange: (t) =>
                                  T({ ...w, [e.id]: t.currentTarget.value }),
                              })
                            : (0, Y.jsx)(re, {
                                name: e.id,
                                value: w[e.id] ?? ``,
                                direction: `col`,
                                disabled: P,
                                "aria-label": e.prompt,
                                onChange: (t) => T({ ...w, [e.id]: t }),
                                children: e.options.map(oe),
                              }),
                        ],
                      }),
                    },
                    e.id,
                  ),
                ),
              }),
              (0, Y.jsx)(o, {
                className: `shrink-0`,
                children: (0, Y.jsxs)(`div`, {
                  className: `flex items-start gap-2 text-sm text-secondary`,
                  children: [
                    (0, Y.jsx)(`p`, {
                      children: (0, Y.jsx)(c, { ...L.dataUseSummary }),
                    }),
                    (0, Y.jsx)(h, {
                      tooltipContent: (0, Y.jsx)(c, {
                        ...L.dataUseDisclosureBody,
                      }),
                      interactive: !0,
                      color: `surface`,
                      side: `top`,
                      children: (0, Y.jsx)(s, {
                        type: `button`,
                        color: `ghostTertiary`,
                        size: `inline`,
                        "aria-label": y.formatMessage(L.dataUseDisclosureLabel),
                        children: (0, Y.jsx)(v, {}),
                      }),
                    }),
                  ],
                }),
              }),
              E === `error`
                ? (0, Y.jsx)(o, {
                    className: `shrink-0`,
                    children: (0, Y.jsx)(`p`, {
                      role: `alert`,
                      className: `text-sm text-danger`,
                      children: (0, Y.jsx)(c, { ...L.error }),
                    }),
                  })
                : null,
              (0, Y.jsx)(o, {
                className: `shrink-0`,
                children: (0, Y.jsx)(m, {
                  children: (0, Y.jsx)(s, {
                    type: `submit`,
                    color: `primary`,
                    disabled: !N || P,
                    children: (0, Y.jsx)(c, {
                      ...(P ? L.submitting : L.submit),
                    }),
                  }),
                }),
              }),
            ],
          }),
    Q;
  t[15] !== W || t[16] !== G || t[17] !== X || t[18] !== Z
    ? ((Q = (0, Y.jsxs)(W, {
        as: `form`,
        size: `scrollable`,
        onSubmit: G,
        children: [X, Z],
      })),
      (t[15] = W),
      (t[16] = G),
      (t[17] = X),
      (t[18] = Z),
      (t[19] = Q))
    : (Q = t[19]);
  let $;
  return (
    t[20] !== z || t[21] !== U || t[22] !== Q || t[23] !== B || t[24] !== V
      ? (($ = (0, Y.jsx)(z, {
          open: !0,
          onOpenChange: B,
          size: `wide`,
          showDialogClose: V,
          contentProps: U,
          children: Q,
        })),
        (t[20] = z),
        (t[21] = U),
        (t[22] = Q),
        (t[23] = B),
        (t[24] = V),
        (t[25] = $))
      : ($ = t[25]),
    $
  );
}
function oe(e) {
  return (0, Y.jsx)(re.Item, { value: e.id, children: e.label }, e.id);
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = k()),
      I(),
      T(),
      w(),
      (J = b()),
      l(),
      O(),
      N(),
      u(),
      A(),
      g(),
      j(),
      F(),
      d(),
      a(),
      E(),
      R(),
      U(),
      W(),
      (Y = C()));
  }))();
}
X();
export { G as EnterpriseSurveyDialog };
//# sourceMappingURL=dialog-9f00b178d315.js.map
