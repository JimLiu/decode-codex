const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./aeon-appearance-picker-95829c39c3df.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./aeon-appearance-picker-30868b213f86.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./editor-placeholder-b954a25ec981.js",
      "./appearance-picker-button-47dcb5f57f2c.js",
      "./card-carousel-scroll-33171fac1dbf.js",
      "./chooser-state-8d3432e18f7e.js",
      "./use-avatar-options-9bafc55f700c.js",
      "./editor-lazy-ac493c1b214e.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  B6 as n,
  D$ as r,
  Din as i,
  F$ as a,
  HMt as o,
  LE as s,
  Nin as c,
  Oin as l,
  P$ as u,
  QJt as d,
  Qun as f,
  RE as p,
  Rin as m,
  TE as h,
  WMt as g,
  ZJt as _,
  _7t as v,
  cfn as y,
  do as b,
  eln as x,
  f7t as S,
  fo as C,
  ikt as w,
  lkt as T,
  m7t as ee,
  mkt as E,
  sfn as D,
  vtt as O,
  wE as k,
  y7t as A,
} from "./app-shared-122c56612a72.js";
import {
  Fhn as j,
  Frt as te,
  Jbn as M,
  Prt as N,
  Ubn as P,
  Ybn as F,
  qbn as ne,
} from "./app-initial-69cd8dbddec5.js";
import { a as I, o as L } from "./contact-ready-1b6ba91cfc3b.js";
import { c as R, s as z } from "./section-b53c9d49ca08.js";
import { n as B, r as re } from "./api-91cb751e42de.js";
import { n as V, t as H } from "./slack-color-38617a100e8b.js";
import { n as U, t as W } from "./connection-bubble-50d8b1e5b037.js";
import { n as G, t as ie } from "./contact-setup-8c918e43f8ce.js";
import {
  a as ae,
  n as oe,
  r as se,
  t as ce,
} from "./desktop-connection-d5bdc05adb4e.js";
function le(e) {
  let t = (0, K.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ action: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  return (
    t[3] !== n || t[4] !== r
      ? ((i =
          n === `customization`
            ? (0, J.jsx)(ue, { ...r })
            : (0, J.jsx)(de, { ...r, action: n })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function ue(e) {
  let t = (0, K.c)(12),
    { conversationId: n, accountId: r } = e,
    i = A(w),
    o = A(T),
    l = A(a) || o == null || i !== r,
    [u, d] = (0, q.useState)(!1),
    f = (0, q.useRef)(null),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, J.jsx)(s, { asset: b })), (t[0] = p))
    : (p = t[0]);
  let m = l || u,
    h;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (e) => {
        ((f.current = e.currentTarget), d(!0));
      }),
      (t[1] = h))
    : (h = t[1]);
  let g;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, J.jsx)(c, {
        id: `orbit.setup.customize.productName.dot`,
        defaultMessage: `Customize your {productName}`,
        description: `Opens the dot's name and avatar customization dialog from a setup suggestion in the conversation. {productName} is the untranslated term for the user's agent.`,
        values: { productName: `dot` },
      })),
      (t[2] = g))
    : (g = t[2]);
  let _;
  t[3] === m
    ? (_ = t[4])
    : ((_ = (0, J.jsx)(W, {
        logoUrl: void 0,
        icon: p,
        busy: !1,
        connected: !1,
        disabled: m,
        onClick: h,
        children: g,
      })),
      (t[3] = m),
      (t[4] = _));
  let v;
  t[5] !== n || t[6] !== l || t[7] !== u
    ? ((v =
        u && !l
          ? (0, J.jsx)(Y, {
              conversationId: n,
              onClose: () => d(!1),
              onCloseAutoFocus: (e) => {
                (e.preventDefault(), f.current?.focus({ preventScroll: !0 }));
              },
            })
          : null),
      (t[5] = n),
      (t[6] = l),
      (t[7] = u),
      (t[8] = v))
    : (v = t[8]);
  let y;
  return (
    t[9] !== _ || t[10] !== v
      ? ((y = (0, J.jsxs)(J.Fragment, { children: [_, v] })),
        (t[9] = _),
        (t[10] = v),
        (t[11] = y))
      : (y = t[11]),
    y
  );
}
function de(e) {
  let t = (0, K.c)(45),
    { action: i, conversationId: o, accountId: s } = e,
    l = ee(r),
    u = m(),
    f = A(w),
    p = A(T),
    h = A(a),
    _ = v(z, o),
    y = g(`1329052020`),
    b = g(ce),
    x;
  t[0] !== i || t[1] !== _ || t[2] !== b || t[3] !== y
    ? ((x =
        i === `connect_computer`
          ? b && M() != null
          : _ && (i !== `add_to_teams` || y)),
      (t[0] = i),
      (t[1] = _),
      (t[2] = b),
      (t[3] = y),
      (t[4] = x))
    : (x = t[4]);
  let S = x,
    C = h || p == null || f !== s,
    [E, D] = (0, q.useState)(!1),
    O = (0, q.useRef)(null),
    k = (0, q.useRef)(!1),
    j;
  t[5] !== f ||
  t[6] !== i ||
  t[7] !== S ||
  t[8] !== o ||
  t[9] !== C ||
  t[10] !== l ||
  t[11] !== p
    ? ((j = {
        mutationFn: async () => {
          if (C || !S) return null;
          let e;
          if (i === `add_to_slack`) {
            let t = await l.queryClient.fetchQuery({
              ...te(f, p, o),
              staleTime: 0,
            });
            if (t.status === `unavailable`) return null;
            e =
              t.status === `connected` &&
              t.available &&
              t.parentReconnect == null;
          } else if (i === `add_to_teams`) {
            let t = await l.queryClient.fetchQuery({
              queryKey: [`teams-orbit`, f, p, o],
              queryFn: (e) => {
                let { signal: t } = e;
                return re.status(o, t);
              },
              staleTime: 0,
            });
            if (!t.workspace_enabled) return null;
            e =
              t.messaging_connection_available === !0 &&
              t.connections?.some(fe) === !0;
          } else {
            let t = await l.query.getOrFetch(ne),
              n = await l.query.getOrFetch(se, o);
            if (l.get(a) || l.get(w) !== f || l.get(T) !== p) return null;
            let r = n?.computers.find(
              (e) => e.kind === `user` && e.environment_id === t?.environmentId,
            );
            if (((e = t?.environmentId != null && r?.is_attached === !0), !e)) {
              if (
                t?.environmentId == null ||
                !t.ready ||
                r?.is_attached !== !1 ||
                !r.can_connect
              )
                return !1;
              (await ae(l, o, t.environmentId, !0), (e = !0));
            }
          }
          return l.get(w) !== f || l.get(T) !== p ? null : e;
        },
      }),
      (t[5] = f),
      (t[6] = i),
      (t[7] = S),
      (t[8] = o),
      (t[9] = C),
      (t[10] = l),
      (t[11] = p),
      (t[12] = j))
    : (j = t[12]);
  let N = d(j);
  if (!S || (N.isSuccess && N.data == null)) return null;
  let P = N.data === !0,
    F = X[i],
    I;
  t[13] === i
    ? (I = t[14])
    : ((I = i === `connect_computer` ? (0, J.jsx)(n, {}) : void 0),
      (t[13] = i),
      (t[14] = I));
  let L = C || N.isPending || P || E,
    R;
  t[15] !== i || t[16] !== N
    ? ((R = (e) => {
        k.current ||
          ((O.current = e.currentTarget),
          (k.current = !0),
          N.mutate(void 0, {
            onSuccess: (e) => {
              e === !1 && i !== `connect_computer` && D(!0);
            },
            onSettled: () => {
              k.current = !1;
            },
          }));
      }),
      (t[15] = i),
      (t[16] = N),
      (t[17] = R))
    : (R = t[17]);
  let B;
  t[18] !== i || t[19] !== P || t[20] !== u
    ? ((B = P
        ? (0, J.jsx)(c, {
            id: `restricted.aeon.pluginSuggestions.connected`,
            defaultMessage: `Connected with {pluginName}`,
            description: `A suggested plugin has completed installation and setup in dot messaging`,
            values: { pluginName: u.formatMessage(Z[i]) },
          })
        : (0, J.jsx)(c, { ...Q[i], values: { dot: `dot` } })),
      (t[18] = i),
      (t[19] = P),
      (t[20] = u),
      (t[21] = B))
    : (B = t[21]);
  let V;
  t[22] !== P ||
  t[23] !== N.isPending ||
  t[24] !== F ||
  t[25] !== I ||
  t[26] !== L ||
  t[27] !== R ||
  t[28] !== B
    ? ((V = (0, J.jsx)(W, {
        logoUrl: F,
        icon: I,
        busy: N.isPending,
        connected: P,
        disabled: L,
        onClick: R,
        children: B,
      })),
      (t[22] = P),
      (t[23] = N.isPending),
      (t[24] = F),
      (t[25] = I),
      (t[26] = L),
      (t[27] = R),
      (t[28] = B),
      (t[29] = V))
    : (V = t[29]);
  let H;
  t[30] !== i ||
  t[31] !== N.data ||
  t[32] !== N.isError ||
  t[33] !== N.isSuccess
    ? ((H =
        N.isError || (i === `connect_computer` && N.isSuccess && N.data === !1)
          ? (0, J.jsx)(`p`, {
              role: `status`,
              className: `text-sm text-secondary`,
              children: (0, J.jsx)(c, {
                id: `restricted.aeon.pluginSuggestions.failed`,
                defaultMessage: `Couldn’t finish setup. Try connecting again`,
                description: `A suggested plugin failed to install; the connection button retries`,
              }),
            })
          : null),
      (t[30] = i),
      (t[31] = N.data),
      (t[32] = N.isError),
      (t[33] = N.isSuccess),
      (t[34] = H))
    : (H = t[34]);
  let U;
  t[35] !== i || t[36] !== N || t[37] !== E || t[38] !== o || t[39] !== C
    ? ((U =
        E && !C && i !== `connect_computer`
          ? (0, J.jsx)(ie, {
              conversationId: o,
              initialMethod: i === `add_to_slack` ? `slack` : `teams`,
              onClose: () => {
                (D(!1), N.mutate());
              },
              onCloseAutoFocus: () => O.current?.focus({ preventScroll: !0 }),
            })
          : null),
      (t[35] = i),
      (t[36] = N),
      (t[37] = E),
      (t[38] = o),
      (t[39] = C),
      (t[40] = U))
    : (U = t[40]);
  let G;
  return (
    t[41] !== U || t[42] !== V || t[43] !== H
      ? ((G = (0, J.jsxs)(J.Fragment, { children: [V, H, U] })),
        (t[41] = U),
        (t[42] = V),
        (t[43] = H),
        (t[44] = G))
      : (G = t[44]),
    G
  );
}
function fe(e) {
  return e.available && e.team_id == null && e.personal_chat_connected;
}
var K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((K = D()),
      C(),
      _(),
      S(),
      (q = y()),
      l(),
      E(),
      P(),
      F(),
      p(),
      O(),
      k(),
      I(),
      H(),
      u(),
      o(),
      j(),
      R(),
      N(),
      B(),
      U(),
      G(),
      oe(),
      (J = x()),
      t(),
      (Y = h(
        async () =>
          (
            await f(
              async () => {
                let { AeonAppearancePicker: e } = await import(
                  `./aeon-appearance-picker-95829c39c3df.js`
                );
                return { AeonAppearancePicker: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
              import.meta.url,
            )
          ).AeonAppearancePicker,
      )),
      (X = { connect_computer: void 0, add_to_slack: V, add_to_teams: L }),
      (Z = i({
        connect_computer: {
          id: `restricted.aeon.setup.computerName`,
          defaultMessage: `your computer`,
          description: `The user's local desktop computer`,
        },
        add_to_slack: {
          id: `restricted.aeon.setup.slackName`,
          defaultMessage: `Slack`,
          description: `Slack messaging`,
        },
        add_to_teams: {
          id: `restricted.aeon.setup.teamsName`,
          defaultMessage: `Microsoft Teams`,
          description: `Microsoft Teams messaging`,
        },
      })),
      (Q = i({
        connect_computer: {
          id: `restricted.aeon.setup.computer`,
          defaultMessage: `Connect your computer`,
          description: `Grant this dot access to the local desktop computer`,
        },
        add_to_slack: {
          id: `restricted.aeon.setup.addDotToSlack.yourDot`,
          defaultMessage: `Add your {dot} to Slack`,
          description: `Action to set up the user’s agent in Slack. dot is a common noun for the agent; keep dot untranslated and translate the possessive naturally.`,
        },
        add_to_teams: {
          id: `restricted.aeon.setup.teams.yourDot`,
          defaultMessage: `Add your {dot} to Microsoft Teams`,
          description: `Action to set up the user’s agent in Microsoft Teams. dot is a common noun for the agent; keep dot untranslated and translate the possessive naturally.`,
        },
      })));
  }))();
}
$();
export { le as MessagingSetupSuggestion };
//# sourceMappingURL=setup-507adf00defa.js.map
