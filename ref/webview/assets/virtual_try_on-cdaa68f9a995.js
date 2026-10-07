import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((t = (function (e) {
      return (
        (e.VIRTUAL_TRY_ON_ENTRY_SURFACE_UNSPECIFIED = `VIRTUAL_TRY_ON_ENTRY_SURFACE_UNSPECIFIED`),
        (e.VIRTUAL_TRY_ON_ENTRY_SURFACE_PRODUCT_DETAIL = `VIRTUAL_TRY_ON_ENTRY_SURFACE_PRODUCT_DETAIL`),
        (e.VIRTUAL_TRY_ON_ENTRY_SURFACE_SETTINGS_PERSONALIZATION = `VIRTUAL_TRY_ON_ENTRY_SURFACE_SETTINGS_PERSONALIZATION`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (n = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_LIKENESS_TYPE_UNSPECIFIED = `VIRTUAL_TRY_ON_LIKENESS_TYPE_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_LIKENESS_TYPE_FACE = `VIRTUAL_TRY_ON_LIKENESS_TYPE_FACE`),
          (e.VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY = `VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (r = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_UNSPECIFIED = `VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_CAMERA = `VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_CAMERA`),
          (e.VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_PHOTO_LIBRARY = `VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_PHOTO_LIBRARY`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (i = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_UNSPECIFIED = `VIRTUAL_TRY_ON_UPLOAD_OUTCOME_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_SUCCESS = `VIRTUAL_TRY_ON_UPLOAD_OUTCOME_SUCCESS`),
          (e.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_FAILURE = `VIRTUAL_TRY_ON_UPLOAD_OUTCOME_FAILURE`),
          (e.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_CANCELLED = `VIRTUAL_TRY_ON_UPLOAD_OUTCOME_CANCELLED`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (a = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNSPECIFIED = `VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_FAILURE_CATEGORY_NETWORK = `VIRTUAL_TRY_ON_FAILURE_CATEGORY_NETWORK`),
          (e.VIRTUAL_TRY_ON_FAILURE_CATEGORY_SERVER = `VIRTUAL_TRY_ON_FAILURE_CATEGORY_SERVER`),
          (e.VIRTUAL_TRY_ON_FAILURE_CATEGORY_CLIENT = `VIRTUAL_TRY_ON_FAILURE_CATEGORY_CLIENT`),
          (e.VIRTUAL_TRY_ON_FAILURE_CATEGORY_PERMISSION_DENIED = `VIRTUAL_TRY_ON_FAILURE_CATEGORY_PERMISSION_DENIED`),
          (e.VIRTUAL_TRY_ON_FAILURE_CATEGORY_ASSET_LOADING = `VIRTUAL_TRY_ON_FAILURE_CATEGORY_ASSET_LOADING`),
          (e.VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNKNOWN = `VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNKNOWN`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (o = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_UNSPECIFIED = `VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_GENERATION_STARTED = `VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_GENERATION_STARTED`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_DISMISSED = `VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_DISMISSED`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_AVAILABILITY_LOST = `VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_AVAILABILITY_LOST`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_SETUP_COMPLETED = `VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_SETUP_COMPLETED`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_ERROR = `VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_ERROR`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (s = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_UNSPECIFIED = `VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_WELCOME = `VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_WELCOME`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_FACE_SELECTION = `VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_FACE_SELECTION`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_BODY_SELECTION = `VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_BODY_SELECTION`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_UPLOAD = `VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_UPLOAD`),
          (e.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_READY = `VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_READY`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (c = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UNSPECIFIED = `VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_ADD = `VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_ADD`),
          (e.VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UPDATE = `VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UPDATE`),
          (e.VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_REMOVE = `VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_REMOVE`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (l = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_REMOVAL_OUTCOME_UNSPECIFIED = `VIRTUAL_TRY_ON_REMOVAL_OUTCOME_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_REMOVAL_OUTCOME_SUCCESS = `VIRTUAL_TRY_ON_REMOVAL_OUTCOME_SUCCESS`),
          (e.VIRTUAL_TRY_ON_REMOVAL_OUTCOME_FAILURE = `VIRTUAL_TRY_ON_REMOVAL_OUTCOME_FAILURE`),
          (e.VIRTUAL_TRY_ON_REMOVAL_OUTCOME_CANCELLED = `VIRTUAL_TRY_ON_REMOVAL_OUTCOME_CANCELLED`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (u = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_GENERATION_OUTCOME_UNSPECIFIED = `VIRTUAL_TRY_ON_GENERATION_OUTCOME_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_GENERATION_OUTCOME_SUCCESS = `VIRTUAL_TRY_ON_GENERATION_OUTCOME_SUCCESS`),
          (e.VIRTUAL_TRY_ON_GENERATION_OUTCOME_FAILURE = `VIRTUAL_TRY_ON_GENERATION_OUTCOME_FAILURE`),
          (e.VIRTUAL_TRY_ON_GENERATION_OUTCOME_CANCELLED = `VIRTUAL_TRY_ON_GENERATION_OUTCOME_CANCELLED`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (d = (function (e) {
        return (
          (e.VIRTUAL_TRY_ON_RESULT_SURFACE_UNSPECIFIED = `VIRTUAL_TRY_ON_RESULT_SURFACE_UNSPECIFIED`),
          (e.VIRTUAL_TRY_ON_RESULT_SURFACE_PRODUCT_DETAIL = `VIRTUAL_TRY_ON_RESULT_SURFACE_PRODUCT_DETAIL`),
          (e.VIRTUAL_TRY_ON_RESULT_SURFACE_ROOT_CONVERSATION = `VIRTUAL_TRY_ON_RESULT_SURFACE_ROOT_CONVERSATION`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (f = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnEntryPointShown`,
      }),
      (p = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnEntryPointTapped`,
      }),
      (m = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnOnboardingStarted`,
      }),
      (h = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnLikenessSourceSelected`,
      }),
      (g = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnLikenessUploadCompleted`,
      }),
      (_ = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnSetupGenerateTapped`,
      }),
      (v = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnOnboardingClosed`,
      }),
      (y = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnLikenessSettingsViewed`,
      }),
      (b = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnLikenessSettingsActionTapped`,
      }),
      (x = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnLikenessRemoved`,
      }),
      (S = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnGenerationStarted`,
      }),
      (C = {
        $type: `protobuf_analytics_events.v1.VirtualTryOnGenerationCompleted`,
      }),
      (w = { $type: `protobuf_analytics_events.v1.VirtualTryOnResultViewed` }),
      (T = { $type: `protobuf_analytics_events.v1.VirtualTryOnResultOpened` }));
  }))();
}
export {
  w as C,
  E,
  d as S,
  i as T,
  v as _,
  C as a,
  l as b,
  x as c,
  y as d,
  r as f,
  o as g,
  g as h,
  a as i,
  c as l,
  n as m,
  p as n,
  u as o,
  h as p,
  t as r,
  S as s,
  f as t,
  b as u,
  s as v,
  _ as w,
  T as x,
  m as y,
};
//# sourceMappingURL=virtual_try_on-cdaa68f9a995.js.map
