import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $yt as t,
  D$ as n,
  Nin as r,
  Oin as i,
  P$ as a,
  Rin as o,
  Uyt as s,
  _7t as c,
  eln as l,
  f7t as u,
  m7t as d,
  sfn as f,
  vYt as p,
  vtt as m,
  x8t as h,
  y7t as g,
  z8 as _,
} from "./app-shared-122c56612a72.js";
import {
  BG as v,
  dm as y,
  lm as b,
  um as x,
  zG as S,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as C,
  t as w,
} from "./above-composer-fixed-content-surface-77e2b658813c.js";
import { n as T, t as E } from "./pending-onboarding-54e847de375f.js";
import {
  i as D,
  n as O,
  r as k,
  t as A,
} from "./publish-actions-7e79edf04c4f.js";
function j(e) {
  let i = (0, M.c)(38),
    { threadId: a } = e,
    s = d(n),
    l = o(),
    u = g(t),
    f = a != null && h(a),
    p = c(T, f ? a : null),
    m = c(v, u),
    b = g(x);
  if (a == null || (!m && p == null)) return null;
  let S;
  i[0] !== u || i[1] !== s || i[2] !== a
    ? ((S = () => {
        y(s, s.value.routeKind === `client-local-thread` ? a : (u ?? a));
      }),
      (i[0] = u),
      (i[1] = s),
      (i[2] = a),
      (i[3] = S))
    : (S = i[3]);
  let C = S,
    E;
  i[4] !== l || i[5] !== b || i[6] !== C
    ? ((E = b
        ? null
        : (0, N.jsxs)(`button`, {
            className: `flex min-w-0 cursor-interaction items-center gap-1 rounded-sm text-size-chat text-secondary select-none hover:text-default focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
            type: `button`,
            "aria-expanded": b,
            "aria-label": l.formatMessage({
              id: `environmentSetup.progress.openEnvironment`,
              defaultMessage: `Open environment panel`,
              description: `Accessible label for the action that opens the cloud environment configuration panel from the setup progress pill`,
            }),
            onClick: C,
            children: [
              (0, N.jsx)(_, {}),
              (0, N.jsx)(r, {
                id: `environmentSetup.progress.editEnvironment`,
                defaultMessage: `Edit environment`,
                description: `Open the environment configuration panel to review and edit settings`,
              }),
            ],
          })),
      (i[4] = l),
      (i[5] = b),
      (i[6] = C),
      (i[7] = E))
    : (E = i[7]);
  let O = E,
    k = O;
  if (b) {
    let e = u ?? void 0,
      t;
    (i[8] === e
      ? (t = i[9])
      : ((t = (0, N.jsx)(`div`, {
          "data-above-composer-portal": !0,
          "data-above-composer-conversation-id": e,
          "data-environment-setup-publication-content": !0,
          "data-environment-setup-action-content": !0,
          "data-environment-setup-content": !0,
          className: `flex max-w-full min-w-0 items-center gap-2 empty:hidden`,
        })),
        (i[8] = e),
        (i[9] = t)),
      (k = t));
  } else if (u != null && m) {
    let e;
    i[10] !== u || i[11] !== s
      ? ((e = () => void D(s, u)), (i[10] = u), (i[11] = s), (i[12] = e))
      : (e = i[12]);
    let t;
    i[13] !== O || i[14] !== C || i[15] !== e
      ? ((t = { editAction: O, onReview: C, onSaveAndPublish: e }),
        (i[13] = O),
        (i[14] = C),
        (i[15] = e),
        (i[16] = t))
      : (t = i[16]);
    let n;
    (i[17] !== u || i[18] !== t
      ? ((n = (0, N.jsx)(A, { conversationId: u, pill: t })),
        (i[17] = u),
        (i[18] = t),
        (i[19] = n))
      : (n = i[19]),
      (k = n));
  }
  let j;
  i[20] === l
    ? (j = i[21])
    : ((j = l.formatMessage({
        id: `environmentSetup.progress.actions`,
        defaultMessage: `Environment actions`,
        description: `Group of status and next actions for environment setup above the composer`,
      })),
      (i[20] = l),
      (i[21] = j));
  let P = u ?? void 0,
    F;
  i[22] === P
    ? (F = i[23])
    : ((F = (0, N.jsx)(`div`, {
        "data-above-composer-portal": !0,
        "data-above-composer-conversation-id": P,
        "data-environment-setup-progress-content": !0,
        "data-environment-setup-content": !0,
        className: `flex max-w-full min-w-0 items-center gap-2 empty:hidden`,
      })),
      (i[22] = P),
      (i[23] = F));
  let I;
  i[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, N.jsx)(`span`, {
        "aria-hidden": !0,
        className: `text-secondary group-not-has-[[data-environment-setup-action-content]:not(:empty)]/environment-actions:hidden group-not-has-[[data-environment-setup-progress-content]:not(:empty)]/environment-actions:hidden`,
        children: (0, N.jsx)(r, {
          id: `codex.ui.bulletSeparator`,
          defaultMessage: `·`,
          description: `Middle dot separator used between inline items`,
        }),
      })),
      (i[24] = I))
    : (I = i[24]);
  let L;
  i[25] !== k || i[26] !== b
    ? ((L = b
        ? k
        : (0, N.jsx)(`div`, {
            className: `contents`,
            "data-environment-setup-action-content": !0,
            "data-environment-setup-content": !0,
            children: k,
          })),
      (i[25] = k),
      (i[26] = b),
      (i[27] = L))
    : (L = i[27]);
  let R;
  i[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, N.jsx)(`span`, {
        "aria-hidden": !0,
        className: `text-secondary group-not-has-[[data-environment-setup-content]:not([data-environment-setup-review-content]):not(:empty)]/environment-actions:hidden group-not-has-[[data-environment-setup-review-content]:not(:empty)]/environment-actions:hidden`,
        children: (0, N.jsx)(r, {
          id: `codex.ui.bulletSeparator`,
          defaultMessage: `·`,
          description: `Middle dot separator used between inline items`,
        }),
      })),
      (i[28] = R))
    : (R = i[28]);
  let z = u ?? void 0,
    B;
  i[29] === z
    ? (B = i[30])
    : ((B = (0, N.jsx)(`div`, {
        "data-above-composer-portal": !0,
        "data-above-composer-conversation-id": z,
        "data-environment-setup-review-content": !0,
        "data-environment-setup-content": !0,
        className: `flex max-w-full min-w-0 items-center gap-2 empty:hidden`,
      })),
      (i[29] = z),
      (i[30] = B));
  let V;
  i[31] !== B || i[32] !== F || i[33] !== L
    ? ((V = (0, N.jsxs)(w, { animateSize: !1, children: [F, I, L, R, B] })),
      (i[31] = B),
      (i[32] = F),
      (i[33] = L),
      (i[34] = V))
    : (V = i[34]);
  let H;
  return (
    i[35] !== V || i[36] !== j
      ? ((H = (0, N.jsx)(`div`, {
          className: `group/environment-actions flex min-h-7 items-center justify-center gap-2 pb-2 not-has-[[data-environment-setup-content]:not(:empty)]:invisible has-[[data-environment-setup-review-open]]:hidden`,
          "data-in-progress-fixed-content": !0,
          role: `group`,
          "aria-label": j,
          children: V,
        })),
        (i[35] = V),
        (i[36] = j),
        (i[37] = H))
      : (H = i[37]),
    H
  );
}
var M, N;
function P() {
  return (P = e(() => {
    ((M = f()),
      u(),
      p(),
      i(),
      m(),
      C(),
      a(),
      s(),
      S(),
      E(),
      O(),
      k(),
      b(),
      (N = l()));
  }))();
}
P();
export { j as EnvironmentSetupProgressControl };
//# sourceMappingURL=progress-control-d799fa6d45ac.js.map
