import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  KO as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Rin as c,
  Y5t as l,
  ZD as u,
  ZO as d,
  _7t as ee,
  _D as f,
  cD as p,
  cO as m,
  cfn as h,
  eD as te,
  eln as g,
  f7t as _,
  gD as ne,
  iD as re,
  iO as ie,
  n7t as v,
  sfn as y,
  tD as b,
  tO as x,
  y7t as S,
} from "./app-shared-122c56612a72.js";
import { lgn as C, ugn as w } from "./app-initial-69cd8dbddec5.js";
import {
  a as T,
  i as E,
  n as D,
  o as O,
  r as k,
  t as A,
} from "./display-86dae47b352c.js";
import { i as j, r as M } from "./actions-944596fe4b00.js";
function N(e) {
  let n = (0, P.c)(38),
    {
      automationId: o,
      source: s,
      initiallyOpenEditor: l,
      navigationSource: d,
    } = e,
    f = l !== void 0 && l,
    p = d === void 0 ? `conversation` : d,
    m = c(),
    { key: h } = v(),
    [g, _] = (0, F.useState)(f ? h : null);
  g != null && g !== h && _(null);
  let y = S(te),
    C = s === `local`,
    E;
  n[0] === C ? (E = n[1]) : ((E = { enabled: C }), (n[0] = C), (n[1] = E));
  let { data: D, isLoading: O, refetch: j } = S(w, E),
    N;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = { enabled: !1 }), (n[2] = N))
    : (N = n[2]);
  let { data: L } = S(re, N),
    R =
      L?.accountId === y
        ? L?.items.find((e) => {
            let { automation: t } = e;
            return t.id === o;
          })
        : void 0,
    z = s === `cloud` && R == null,
    B;
  n[3] === z ? (B = n[4]) : ((B = { enabled: z }), (n[3] = z), (n[4] = B));
  let { data: ae, isLoading: oe, refetch: V } = ee(b, o, B),
    H,
    U = ``,
    W = null,
    G = !1;
  if (s === `local`) {
    let e = D?.items.find((e) => e.id === o);
    e != null &&
      ((H = { source: s, automation: e }),
      (U = e.name),
      (G = !0),
      (W = r({
        rrule: e.rrule,
        nextRunAt: e.nextRunAt,
        intl: m,
        fallbackMessage: m.formatMessage({
          id: `settings.automations.rruleSummaryFallback`,
          defaultMessage: `Custom schedule`,
          description: `Fallback label when RRULE summary cannot be generated`,
        }),
      })));
  } else {
    let e = R ?? ae;
    e != null &&
      ((H = { source: s, item: e }),
      (U = u(e)),
      (G = x(e.automation).canManage && ie(e.automation) !== `completed`));
  }
  let K = g === h && G && H != null,
    q = s === `local` ? O : oe,
    J;
  if (H != null) {
    if (H.source === `cloud`) {
      let { scheduleLabel: e } = A(
          {
            type: `chatgpt-automation`,
            id: H.item.automation.id,
            title: U,
            schedule: H.item.automation.schedule,
            displaySchedule: H.item.automation.display_schedule ?? null,
            isEnabled: H.item.automation.is_enabled,
          },
          H.item,
          m,
        ),
        t;
      (n[5] === h ? (t = n[6]) : ((t = () => _(h)), (n[5] = h), (n[6] = t)),
        (J = (0, I.jsx)(T, {
          title: U,
          subtitle: e,
          ariaLabel: U,
          canOpen: G,
          onOpen: t,
          actions:
            x(H.item.automation).canManage &&
            (H.item.teamId != null || H.item.automation.team_id != null)
              ? (0, I.jsx)(k, { item: H.item, onEdit: () => _(h) })
              : null,
        })));
    } else {
      let e = H.automation.status === `ACTIVE`,
        t;
      n[7] !== m || n[8] !== e || n[9] !== W
        ? ((t = e ? W : m.formatMessage(ne.paused)),
          (n[7] = m),
          (n[8] = e),
          (n[9] = W),
          (n[10] = t))
        : (t = n[10]);
      let r = t,
        i;
      n[11] === h ? (i = n[12]) : ((i = () => _(h)), (n[11] = h), (n[12] = i));
      let a;
      (n[13] !== G || n[14] !== U || n[15] !== r || n[16] !== i
        ? ((a = (0, I.jsx)(T, {
            title: U,
            subtitle: r,
            ariaLabel: U,
            canOpen: G,
            onOpen: i,
          })),
          (n[13] = G),
          (n[14] = U),
          (n[15] = r),
          (n[16] = i),
          (n[17] = a))
        : (a = n[17]),
        (J = a));
    }
  }
  let Y;
  n[18] !== q || n[19] !== H
    ? ((Y =
        H == null && q
          ? (0, I.jsx)(`div`, {
              className: `flex justify-center p-4`,
              children: (0, I.jsx)(t, {}),
            })
          : null),
      (n[18] = q),
      (n[19] = H),
      (n[20] = Y))
    : (Y = n[20]);
  let X;
  n[21] !== q || n[22] !== V || n[23] !== j || n[24] !== s || n[25] !== H
    ? ((X =
        H == null && !q
          ? (0, I.jsxs)(`div`, {
              className: `flex flex-col gap-2 p-4 text-sm text-secondary`,
              children: [
                (0, I.jsx)(a, {
                  id: `scheduled.summary.unavailable`,
                  defaultMessage: `Task details could not be loaded`,
                  description: `Message when the selected task's setup is unavailable`,
                }),
                (0, I.jsx)(i, {
                  color: `ghost`,
                  size: `toolbar`,
                  onClick: () => {
                    s === `local` ? j() : V();
                  },
                  children: (0, I.jsx)(a, {
                    id: `inbox.automations.cloud.loadError.retry`,
                    defaultMessage: `Try again`,
                    description: `Button to retry loading cloud scheduled tasks`,
                  }),
                }),
              ],
            })
          : null),
      (n[21] = q),
      (n[22] = V),
      (n[23] = j),
      (n[24] = s),
      (n[25] = H),
      (n[26] = X))
    : (X = n[26]);
  let Z;
  n[27] !== X || n[28] !== Y || n[29] !== J
    ? ((Z = (0, I.jsx)(`div`, {
        className: `w-full min-w-0`,
        children: (0, I.jsxs)(I.Fragment, { children: [J, Y, X] }),
      })),
      (n[27] = X),
      (n[28] = Y),
      (n[29] = J),
      (n[30] = Z))
    : (Z = n[30]);
  let Q;
  n[31] !== K || n[32] !== p || n[33] !== H
    ? ((Q =
        K && H != null
          ? (0, I.jsx)(M, {
              task: H,
              navigationSource: p,
              onClose: () => _(null),
            })
          : null),
      (n[31] = K),
      (n[32] = p),
      (n[33] = H),
      (n[34] = Q))
    : (Q = n[34]);
  let $;
  return (
    n[35] !== Z || n[36] !== Q
      ? (($ = (0, I.jsxs)(I.Fragment, { children: [Z, Q] })),
        (n[35] = Z),
        (n[36] = Q),
        (n[37] = $))
      : ($ = n[37]),
    $
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = y()),
      _(),
      (F = h()),
      o(),
      l(),
      C(),
      O(),
      d(),
      f(),
      m(),
      p(),
      D(),
      s(),
      n(),
      j(),
      E(),
      (I = g()));
  }))();
}
export { L as n, N as t };
//# sourceMappingURL=task-summary-8590231545b7.js.map
