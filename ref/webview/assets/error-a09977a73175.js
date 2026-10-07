import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(7),
    { error: r } = e,
    i;
  if (r.status === 403) {
    let e;
    (n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, s.jsx)(t, {
          id: `restricted.environmentSetup.oic.accessError`,
          defaultMessage: `You do not have access to this operation, or outbound identity is unavailable for this workspace`,
          description: `Explains denied outbound identity operations, including unavailable connections and disabled workspace rollout`,
        })),
        (n[0] = e))
      : (e = n[0]),
      (i = e));
  } else if (r.status === 409) {
    let e;
    (n[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, s.jsx)(t, {
          id: `restricted.environmentSetup.oic.conflictError`,
          defaultMessage: `This connection changed while you were editing. Close and reopen it to load the current settings before saving`,
          description: `Recovery instructions when an outbound identity edit uses an old configuration version`,
        })),
        (n[1] = e))
      : (e = n[1]),
      (i = e));
  } else if (r.status === 400 || r.error === `invalid-request`) {
    let e;
    (n[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, s.jsx)(t, {
          id: `restricted.environmentSetup.oic.configurationError`,
          defaultMessage: `Check the provider fields, subject template, and custom claims. Claims must be a JSON object with string values and cannot replace reserved claims`,
          description: `Validation error for an outbound identity configuration`,
        })),
        (n[2] = e))
      : (e = n[2]),
      (i = e));
  } else if (r.error === `authentication` || r.status === 401) {
    let e;
    (n[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, s.jsx)(t, {
          id: `restricted.environmentSetup.oic.authenticationError`,
          defaultMessage: `Your signed-in account changed or is unavailable. Sign in to this workspace and try again`,
          description: `Authentication error when the account changes during outbound identity management`,
        })),
        (n[3] = e))
      : (e = n[3]),
      (i = e));
  } else {
    let e;
    (n[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, s.jsx)(t, {
          id: `restricted.environmentSetup.oic.requestError`,
          defaultMessage: `Outbound identity is unavailable. Reload the connections and check whether your change was saved before trying again`,
          description: `Recovery for an unavailable outbound identity request whose write outcome may be unknown`,
        })),
        (n[4] = e))
      : (e = n[4]),
      (i = e));
  }
  let a;
  return (
    n[5] === i
      ? (a = n[6])
      : ((a = (0, s.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger select-none`,
          children: i,
        })),
        (n[5] = i),
        (n[6] = a)),
    a
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = i()), n(), (s = r()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=error-a09977a73175.js.map
