import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t,
  n,
  r,
  i,
  a,
  o,
  s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D;
function O() {
  return (O = e(() => {
    ((t = (function (e) {
      return (
        (e.CHATGPT_TPP_WORK_MODE_NUX_ACTION_UNSPECIFIED = `CHATGPT_TPP_WORK_MODE_NUX_ACTION_UNSPECIFIED`),
        (e.CHATGPT_TPP_WORK_MODE_NUX_ACTION_SHOWN = `CHATGPT_TPP_WORK_MODE_NUX_ACTION_SHOWN`),
        (e.CHATGPT_TPP_WORK_MODE_NUX_ACTION_TRY_IT_CLICKED = `CHATGPT_TPP_WORK_MODE_NUX_ACTION_TRY_IT_CLICKED`),
        (e.CHATGPT_TPP_WORK_MODE_NUX_ACTION_LEARN_MORE_CLICKED = `CHATGPT_TPP_WORK_MODE_NUX_ACTION_LEARN_MORE_CLICKED`),
        (e.CHATGPT_TPP_WORK_MODE_NUX_ACTION_CLOSE_CLICKED = `CHATGPT_TPP_WORK_MODE_NUX_ACTION_CLOSE_CLICKED`),
        (e.CHATGPT_TPP_WORK_MODE_NUX_ACTION_DISMISS_REQUESTED = `CHATGPT_TPP_WORK_MODE_NUX_ACTION_DISMISS_REQUESTED`),
        (e.CHATGPT_TPP_WORK_MODE_NUX_ACTION_WORK_DEFAULT_CONTINUE_CLICKED = `CHATGPT_TPP_WORK_MODE_NUX_ACTION_WORK_DEFAULT_CONTINUE_CLICKED`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (n = (function (e) {
        return (
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_BROWSER_ENTRY_POINT_UNSPECIFIED = `CHATGPT_TPP_ONBOARDING_PLUGIN_BROWSER_ENTRY_POINT_UNSPECIFIED`),
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_BROWSER_ENTRY_POINT_BROWSE_ALL = `CHATGPT_TPP_ONBOARDING_PLUGIN_BROWSER_ENTRY_POINT_BROWSE_ALL`),
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_BROWSER_ENTRY_POINT_SEE_MORE = `CHATGPT_TPP_ONBOARDING_PLUGIN_BROWSER_ENTRY_POINT_SEE_MORE`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (r = (function (e) {
        return (
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_SELECTION_SURFACE_UNSPECIFIED = `CHATGPT_TPP_ONBOARDING_PLUGIN_SELECTION_SURFACE_UNSPECIFIED`),
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_SELECTION_SURFACE_RECOMMENDATION_CARD = `CHATGPT_TPP_ONBOARDING_PLUGIN_SELECTION_SURFACE_RECOMMENDATION_CARD`),
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_SELECTION_SURFACE_BROWSER = `CHATGPT_TPP_ONBOARDING_PLUGIN_SELECTION_SURFACE_BROWSER`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (i = (function (e) {
        return (
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_INSTALL_OUTCOME_UNSPECIFIED = `CHATGPT_TPP_ONBOARDING_PLUGIN_INSTALL_OUTCOME_UNSPECIFIED`),
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_INSTALL_OUTCOME_SUCCESS = `CHATGPT_TPP_ONBOARDING_PLUGIN_INSTALL_OUTCOME_SUCCESS`),
          (e.CHATGPT_TPP_ONBOARDING_PLUGIN_INSTALL_OUTCOME_FAILED = `CHATGPT_TPP_ONBOARDING_PLUGIN_INSTALL_OUTCOME_FAILED`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (a = (function (e) {
        return (
          (e.CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_UNSPECIFIED = `CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_UNSPECIFIED`),
          (e.CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_SHOWN = `CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_SHOWN`),
          (e.CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_ALLOW_ALL_CLICKED = `CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_ALLOW_ALL_CLICKED`),
          (e.CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_CONFIRMATION_SHOWN = `CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_CONFIRMATION_SHOWN`),
          (e.CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_CONFIRMATION_ALLOWED = `CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_CONFIRMATION_ALLOWED`),
          (e.CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_CONFIRMATION_DISMISSED = `CHATGPT_TPP_BROWSER_AUTO_REVIEW_ELICITATION_ACTION_CONFIRMATION_DISMISSED`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (o = {
        $type: `protobuf_analytics_events.v1.ChatgptTppChatToWorkHandoffClicked`,
      }),
      (s = {
        $type: `protobuf_analytics_events.v1.ChatgptTppMcpSourceCitationClicked`,
      }),
      (c = { $type: `protobuf_analytics_events.v1.ChatgptTppWorkModeNux` }),
      (l = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingEntryPointImpression`,
      }),
      (u = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingEntryPointClicked`,
      }),
      (d = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingEntryPointDismissed`,
      }),
      (f = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingWelcomeShown`,
      }),
      (p = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingPresentationShown`,
      }),
      (m = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingFlowLifecycle`,
      }),
      (h = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingPermission`,
      }),
      (g = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingSuggestionImpression`,
      }),
      (_ = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingSuggestionClicked`,
      }),
      (v = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingTaskSubmitted`,
      }),
      (y = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingTaskConversationLinked`,
      }),
      (b = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingRoleSelectorShown`,
      }),
      (x = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingRoleConfirmed`,
      }),
      (S = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingPluginsShown`,
      }),
      (C = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingCompleted`,
      }),
      (w = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingPluginBrowserOpened`,
      }),
      (T = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingPluginSelected`,
      }),
      (E = {
        $type: `protobuf_analytics_events.v1.ChatgptTppOnboardingPluginInstallCompleted`,
      }),
      (D = {
        $type: `protobuf_analytics_events.v1.ChatgptTppBrowserAutoReviewElicitation`,
      }));
  }))();
}
export {
  y as C,
  t as D,
  c as E,
  O,
  g as S,
  f as T,
  S as _,
  C as a,
  b,
  l as c,
  n as d,
  w as f,
  r as g,
  T as h,
  s as i,
  m as l,
  i as m,
  a as n,
  u as o,
  E as p,
  o as r,
  d as s,
  D as t,
  h as u,
  p as v,
  v as w,
  _ as x,
  x as y,
};
//# sourceMappingURL=chatgpt_tpp-f471c7c8ab7d.js.map
