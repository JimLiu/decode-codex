import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ZRt as n,
  cdn as r,
  ldn as i,
} from "./app-shared-122c56612a72.js";
import {
  AT as a,
  CT as o,
  DT as s,
  ET as c,
  LE as l,
  MT as u,
  NE as d,
  OT as f,
  ST as p,
  TT as m,
  jT as h,
  kT as g,
  wT as _,
  xT as v,
} from "./app-initial-69cd8dbddec5.js";
function y(e, n, r, i, a) {
  t(e, s, {
    stepType: V[i],
    entryPoint: j(n),
    flowId: r,
    dismissalReason: a == null ? void 0 : M(a),
  });
}
function b(e, n, r) {
  t(e, s, {
    stepType: f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_DIALOG_OPENED,
    entryPoint: j(n),
    flowId: r,
  });
}
function x(e, n, r) {
  t(e, s, {
    stepType:
      f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_WINDOWS_CHROME_ADMIN_APPROVAL_NOTICE_SHOWN,
    entryPoint: j(n),
    source: h.CODEX_BROWSER_PROFILE_IMPORT_SOURCE_CHROME,
    flowId: r,
    windowsChromeAdminApprovalNoticeRequired: !0,
    windowsChromeAdminApprovalNoticeAcknowledged: !1,
  });
}
function S(e, n, r) {
  t(e, s, {
    stepType:
      f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_WINDOWS_CHROME_ADMIN_APPROVAL_NOTICE_ACKNOWLEDGED,
    entryPoint: j(n),
    source: h.CODEX_BROWSER_PROFILE_IMPORT_SOURCE_CHROME,
    flowId: r,
    windowsChromeAdminApprovalNoticeRequired: !0,
    windowsChromeAdminApprovalNoticeAcknowledged: !0,
  });
}
function C(e, n, r, i) {
  t(e, s, {
    stepType:
      f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_ATTEMPT_STARTED,
    ...E(n, r, i),
  });
}
function w(e, n, r, a, o) {
  let c = D(r, o);
  t(e, s, {
    stepType:
      f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_ATTEMPT_FINISHED,
    ...E(n, r, a),
    ...c,
  });
  let l = A(n, r, a, c);
  o == null
    ? i.error(`Browser profile import request failed without a result`, {
        safe: l,
      })
    : z(c) &&
      i.warning(`Browser profile import returned failures`, { safe: l });
}
function T(e, n, r) {
  t(e, s, {
    stepType: f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_DIALOG_CLOSED,
    entryPoint: j(n),
    source: r.source == null ? void 0 : N(r.source),
    flowId: r.flowId,
    attemptIndex: r.attemptIndex,
    windowsChromeAdminApprovalNoticeRequired:
      r.windowsChromeAdminApprovalNoticeRequired,
    windowsChromeAdminApprovalNoticeAcknowledged:
      r.windowsChromeAdminApprovalNoticeAcknowledged,
    dialogExitState: r.exitState == null ? void 0 : P(r.exitState),
    dismissalReason: M(r.dismissalReason),
  });
}
function E(e, t, n) {
  return {
    entryPoint: j(e),
    source: N(t.source),
    cookiesRequested: t.importCookies !== !1,
    passwordsRequested: t.importPasswords !== !1,
    extensionsRequested: t.importExtensions === !0,
    flowId: n.flowId,
    attemptIndex: n.attemptIndex,
    windowsChromeAdminApprovalNoticeRequired:
      n.windowsChromeAdminApprovalNoticeRequired,
    windowsChromeAdminApprovalNoticeAcknowledged:
      n.windowsChromeAdminApprovalNoticeAcknowledged,
  };
}
function D(e, t) {
  return {
    requestOutcome:
      t == null
        ? a.CODEX_BROWSER_PROFILE_IMPORT_REQUEST_OUTCOME_FAILED_WITHOUT_RESULT
        : a.CODEX_BROWSER_PROFILE_IMPORT_REQUEST_OUTCOME_RETURNED_RESULT,
    ...(e.importCookies === !1 ? {} : O(t)),
    ...(e.importPasswords === !1 ? {} : k(t)),
    extensionOutcome: e.importExtensions === !0 ? R(t?.extensions) : void 0,
  };
}
function O(e) {
  return e == null
    ? { cookieOutcome: o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_FAILED }
    : {
        cookieOutcome: R(e.cookies),
        cookieStatus: F(e.cookies?.status),
        cookieItemResult: L(e.cookies),
      };
}
function k(e) {
  if (e == null)
    return {
      passwordOutcome: o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_FAILED,
    };
  let { passwords: t } = e;
  return {
    passwordOutcome: R(t, t?.profile, t?.account),
    passwordProfileStatus: I(t?.profile?.status),
    passwordAccountStatus: I(t?.account?.status),
  };
}
function A(e, t, n, r) {
  return {
    entryPoint: j(e),
    source: N(t.source),
    cookiesRequested: t.importCookies !== !1,
    passwordsRequested: t.importPasswords !== !1,
    extensionsRequested: t.importExtensions === !0,
    windowsChromeAdminApprovalNoticeRequired:
      n.windowsChromeAdminApprovalNoticeRequired,
    windowsChromeAdminApprovalNoticeAcknowledged:
      n.windowsChromeAdminApprovalNoticeAcknowledged,
    ...r,
  };
}
function j(e) {
  switch (e) {
    case `browser-settings-page`:
      return c.CODEX_BROWSER_PROFILE_IMPORT_ENTRY_POINT_BROWSER_SETTINGS_PAGE;
    case `in-app-browser-import-banner`:
      return c.CODEX_BROWSER_PROFILE_IMPORT_ENTRY_POINT_IN_APP_BROWSER_IMPORT_BANNER;
    case `in-app-browser-import-modal`:
      return c.CODEX_BROWSER_PROFILE_IMPORT_ENTRY_POINT_IN_APP_BROWSER_IMPORT_MODAL;
    case `in-app-browser-overflow-menu`:
      return c.CODEX_BROWSER_PROFILE_IMPORT_ENTRY_POINT_IN_APP_BROWSER_OVERFLOW_MENU;
  }
}
function M(e) {
  switch (e) {
    case `backdrop`:
      return m.CODEX_BROWSER_PROFILE_IMPORT_DISMISSAL_REASON_BACKDROP;
    case `secondary-button`:
      return m.CODEX_BROWSER_PROFILE_IMPORT_DISMISSAL_REASON_SECONDARY_BUTTON;
    case `close-button`:
      return m.CODEX_BROWSER_PROFILE_IMPORT_DISMISSAL_REASON_CLOSE_BUTTON;
    case `escape-key`:
      return m.CODEX_BROWSER_PROFILE_IMPORT_DISMISSAL_REASON_ESCAPE_KEY;
    case `programmatic`:
      return m.CODEX_BROWSER_PROFILE_IMPORT_DISMISSAL_REASON_PROGRAMMATIC;
    case `done-button`:
      return m.CODEX_BROWSER_PROFILE_IMPORT_DISMISSAL_REASON_DONE_BUTTON;
  }
}
function N(e) {
  switch (e) {
    case `atlas`:
      return h.CODEX_BROWSER_PROFILE_IMPORT_SOURCE_ATLAS;
    case `chrome`:
      return h.CODEX_BROWSER_PROFILE_IMPORT_SOURCE_CHROME;
  }
}
function P(e) {
  switch (e) {
    case `before-attempt`:
      return _.CODEX_BROWSER_PROFILE_IMPORT_DIALOG_EXIT_STATE_BEFORE_ATTEMPT;
    case `after-request-error`:
      return _.CODEX_BROWSER_PROFILE_IMPORT_DIALOG_EXIT_STATE_AFTER_REQUEST_ERROR;
    case `after-result`:
      return _.CODEX_BROWSER_PROFILE_IMPORT_DIALOG_EXIT_STATE_AFTER_RESULT;
  }
}
function F(e) {
  switch (e) {
    case void 0:
    case `missing`:
      return p.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_STATUS_MISSING;
    case `success`:
      return p.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_STATUS_SUCCESS;
    case `failed_to_copy`:
      return p.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_STATUS_FAILED_TO_COPY;
    case `failed_to_open`:
      return p.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_STATUS_FAILED_TO_OPEN;
    case `failed_to_read`:
      return p.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_STATUS_FAILED_TO_READ;
    default:
      return p.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_STATUS_UNKNOWN;
  }
}
function I(e) {
  switch (e) {
    case void 0:
    case `missing`:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_MISSING;
    case `success`:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_SUCCESS;
    case `partial`:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_PARTIAL_SUCCESS;
    case `failed_to_copy`:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_FAILED_TO_COPY;
    case `failed_to_initialize`:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_FAILED_TO_INITIALIZE;
    case `failed_to_read`:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_FAILED_TO_READ;
    case `failed_to_get_target_store`:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_FAILED_TO_GET_TARGET_STORE;
    case `failed_to_read_target_store`:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_FAILED_TO_READ_TARGET_STORE;
    default:
      return g.CODEX_BROWSER_PROFILE_IMPORT_PASSWORD_STATUS_UNKNOWN;
  }
}
function L(e) {
  let t = (e?.imported ?? 0) > 0,
    n = (e?.failed ?? 0) > 0;
  return t && n
    ? v.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_ITEM_RESULT_IMPORTED_AND_FAILED
    : t
      ? v.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_ITEM_RESULT_IMPORTED_ONLY
      : n
        ? v.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_ITEM_RESULT_FAILED_ONLY
        : v.CODEX_BROWSER_PROFILE_IMPORT_COOKIE_ITEM_RESULT_NO_IMPORTED_OR_FAILED_ITEMS;
}
function R(e, ...t) {
  if (e == null) return o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_FAILED;
  let n = [e, ...t].filter((e) => e != null),
    r = n.some(d),
    i = n.some(B);
  if (r)
    return i
      ? o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_PARTIAL_SUCCESS
      : o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_FAILED;
  let a = n.flatMap(({ imported: e }) => (e == null ? [] : [e]));
  return (a.length > 0 && a.every((e) => e === 0)) ||
    (!i && n.some(({ status: e }) => e === `missing`))
    ? o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_NO_NEW_DATA
    : i
      ? o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_SUCCESS
      : void 0;
}
function z(e) {
  return [e.cookieOutcome, e.passwordOutcome, e.extensionOutcome].some(
    (e) =>
      e === o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_FAILED ||
      e === o.CODEX_BROWSER_PROFILE_IMPORT_DATA_OUTCOME_PARTIAL_SUCCESS,
  );
}
function B(e) {
  return (
    (e.imported ?? 0) > 0 ||
    e.status === `success` ||
    e.status === `partial-success`
  );
}
var V;
function H() {
  return (H = e(() => {
    (u(),
      n(),
      r(),
      l(),
      (V = {
        shown: f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_NUX_SHOWN,
        dismissed:
          f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_NUX_DISMISSED,
        "continue-clicked":
          f.CODEX_BROWSER_PROFILE_IMPORT_LIFECYCLE_STEP_TYPE_NUX_CONTINUE_CLICKED,
      }));
  }))();
}
export { b as a, x as c, T as i, w as n, y as o, C as r, S as s, H as t };
//# sourceMappingURL=analytics-d4298c02567e.js.map
