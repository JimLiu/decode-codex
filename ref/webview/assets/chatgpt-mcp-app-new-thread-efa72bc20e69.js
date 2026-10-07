import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as n,
  BDt as r,
  BPt as i,
  Hpt as a,
  cft as o,
  ckt as s,
  dDt as c,
  iFt as l,
  ikt as u,
  mkt as d,
  oft as f,
  pDt as p,
  rFt as m,
  vDt as h,
  zPt as g,
  zpt as _,
} from "./app-shared-122c56612a72.js";
import {
  Mdn as v,
  Nbn as y,
  Ndn as b,
  Odn as x,
  Ubn as S,
  avn as C,
  d_t as w,
  f_t as T,
  ign as E,
  kCn as D,
  rgn as O,
  svn as k,
} from "./app-initial-69cd8dbddec5.js";
import { ec as A, tc as j } from "./app-primary-1a9a7a89414a.js";
import { n as M, t as N } from "./new-thread-toast-f2a7d58c30af.js";
async function P(
  e,
  {
    context: t,
    conversationOrigin: n,
    sourceName: a,
    toolOrigin: o,
    signal: d,
    isCurrent: p,
    assertCurrent: m,
  },
) {
  let g = () =>
    p() &&
    !k({
      accountEnabled: e.get(f).data?.lockdownModeEnabled,
      lockdownDisabled: !1,
    }) &&
    (e.get(r) === h.Unrestricted || n === `tpp` || n === `flora`);
  if (
    (await Promise.all([
      e.query.getOrFetch(n === `tpp` ? D : y),
      e.query.getOrFetch(f),
    ]),
    m(),
    !g())
  )
    throw Error(`The composer is unavailable`);
  let b = e.get(u),
    x = e.get(s),
    S = () => e.get(u) === b && e.get(s) === x,
    C,
    T = !1,
    E = (0, F.default)((t) => {
      S() && M(e, a, () => S() && l(e, c(t)));
    });
  if (
    ((T = await j(e, {
      conversationId: _(),
      conversationOrigin: n,
      prompt: t.prompt,
      projectId: null,
      mcpAppModelContextAttachments: w(t, e.get(i)),
      isSubmissionCurrent: g,
      toolOrigin: o,
      signal: d,
      draft: { kind: `preserve` },
      requireDispatchAcceptance: !0,
      onServerThreadIdChange: (e) => {
        ((C = e), T && E(e));
      },
      selectedModel: e.get(v, n),
      submitErrorFallback: e.get(i).formatMessage(O.submitError),
    })),
    !T)
  )
    throw (m(), Error(`The new conversation could not submit the app message`));
  C != null && E(C);
}
var F;
function I() {
  return (I = e(() => {
    ((F = t(x(), 1)),
      m(),
      d(),
      n(),
      T(),
      N(),
      g(),
      A(),
      E(),
      S(),
      b(),
      a(),
      o(),
      C(),
      p());
  }))();
}
I();
export { P as createChatGptMcpAppThread };
//# sourceMappingURL=chatgpt-mcp-app-new-thread-efa72bc20e69.js.map
