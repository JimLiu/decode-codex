import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $1 as n,
  $Rt as r,
  $k as i,
  A9t as a,
  ADt as o,
  CRt as s,
  Cin as c,
  Cx as l,
  D$ as u,
  D9t as d,
  EJt as f,
  EOt as p,
  Ein as m,
  GC as h,
  GHt as g,
  GJt as ee,
  Gjt as _,
  HC as v,
  HMt as y,
  Hcn as b,
  KC as x,
  KJt as S,
  LE as C,
  ME as w,
  MKt as T,
  NDt as E,
  Nin as D,
  OS as O,
  Oin as k,
  P$ as A,
  PE as j,
  QHt as M,
  QT as N,
  RE as P,
  Rin as te,
  Rrt as F,
  Rtn as I,
  T9t as L,
  TRt as R,
  Tx as z,
  UJt as B,
  UMt as ne,
  UPt as V,
  Ucn as H,
  WC as U,
  WHt as W,
  WJt as G,
  WMt as re,
  Wjt as K,
  XT as q,
  YPt as ie,
  ZRt as ae,
  _7t as J,
  cGt as oe,
  cdn as se,
  cfn as ce,
  dEt as le,
  dS as ue,
  e0 as de,
  eA as fe,
  eln as Y,
  f7t as pe,
  fS as me,
  i0 as he,
  ikt as ge,
  kJt as _e,
  kS as ve,
  l$t as ye,
  ldn as be,
  lkt as xe,
  m7t as Se,
  mEt as Ce,
  mkt as we,
  nC as Te,
  oGt as Ee,
  qC as De,
  rC as Oe,
  s0 as ke,
  sfn as Ae,
  uGt as je,
  vtt as Me,
  wJt as Ne,
  wOt as Pe,
  wRt as Fe,
  wx as Ie,
  wzt as Le,
  y7t as Re,
  yEt as ze,
  z8 as Be,
  zrt as Ve,
  ztn as He,
} from "./app-shared-122c56612a72.js";
import {
  $ht as Ue,
  Aon as We,
  BG as Ge,
  Bln as Ke,
  Brt as qe,
  Don as Je,
  FIn as Ye,
  Fon as Xe,
  GLt as Ze,
  HG as Qe,
  IIn as $e,
  ILt as et,
  JC as tt,
  JG as nt,
  LLt as rt,
  Mln as it,
  OG as at,
  QC as ot,
  QG as st,
  Son as ct,
  Trt as lt,
  Tt as ut,
  WLt as dt,
  Won as ft,
  XC as pt,
  XG as mt,
  YC as ht,
  Yln as gt,
  ZC as _t,
  ZG as vt,
  _d as yt,
  bon as bt,
  bs as xt,
  dd as St,
  dm as Ct,
  eK as wt,
  egt as Tt,
  fd as Et,
  gd as Dt,
  kG as Ot,
  kon as kt,
  lm as At,
  nRt as jt,
  nYt as Mt,
  pd as Nt,
  qln as Pt,
  rRt as Ft,
  tYt as It,
  vd as Lt,
  wrt as Rt,
  wt as zt,
  xl as Bt,
  yl as Vt,
  ys as Ht,
  zG as Ut,
  zLt as Wt,
  zln as Gt,
  zrt as Kt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Gf as qt,
  Hf as Jt,
  Uf as Yt,
  Wf as Xt,
  am as Zt,
  om as Qt,
  zf as $t,
} from "./app-primary-1a9a7a89414a.js";
import { l as en, n as tn } from "./onboarding-analytics-efc98dd76c40.js";
import {
  n as nn,
  t as rn,
} from "./plan-implementation-request-0cd55f1ae7b1.js";
import {
  n as an,
  t as on,
} from "./mcp-server-elicitation-request-panel-7fcbf2788494.js";
import { t as sn } from "./permission-request-model-5651a96c7a72.js";
import { t as cn } from "./draft-network-policy-c859e6bcdd4d.js";
import { a as ln, n as un } from "./result-values-9b5b29c0f518.js";
import { i as dn } from "./editable-plan-tab-9b9e32ef08b4.js";
import { t as fn } from "./plan-side-panel-adbb91eb00b9.js";
import { n as pn, t as mn } from "./patch-diff-stats-54921ab828f8.js";
import { n as hn, t as gn } from "./diff-preview-tooltip-1adc36b17480.js";
import { n as _n, r as vn } from "./result-card-fce3490da346.js";
import { n as yn, t as bn } from "./hand-21e21200d248.js";
import { n as xn, t as Sn } from "./read-saved-plan-content-3599b0c12ebf.js";
function Cn(e) {
  let t = (0, En.c)(4),
    { conversationId: n } = e,
    r = Se(ee),
    i = J(wt, n),
    a;
  return (
    t[0] !== n || t[1] !== i || t[2] !== r
      ? ((a =
          i == null
            ? null
            : (0, Dn.jsx)(wn, {
                currentStep: i.currentStep,
                stepCount: i.stepCount,
                onExpand: () => r.set($e, n, null),
              })),
        (t[0] = n),
        (t[1] = i),
        (t[2] = r),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function wn(e) {
  let t = (0, En.c)(10),
    { currentStep: n, onExpand: r, stepCount: i } = e,
    a = i === void 0 ? 3 : i,
    o = ((n + 1) / a) * 100,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = (0, Dn.jsx)(O, { className: `text-chart-blue`, percent: o })),
      (t[0] = o),
      (t[1] = s));
  let c = n + 1,
    l = a - n,
    u;
  t[2] !== a || t[3] !== c || t[4] !== l
    ? ((u = (0, Dn.jsx)(`span`, {
        className: `truncate whitespace-nowrap tabular-nums`,
        children: (0, Dn.jsx)(D, {
          id: `restricted.environmentSetup.progressPill`,
          defaultMessage: `Step {current} / {total} · Needs attention <count>{remaining}</count>`,
          description: `Compact progress shown above the composer when environment setup questions are minimized`,
          values: { count: Tn, current: c, remaining: l, total: a },
        }),
      })),
      (t[2] = a),
      (t[3] = c),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let d;
  return (
    t[6] !== r || t[7] !== s || t[8] !== u
      ? ((d = (0, Dn.jsxs)(`button`, {
          type: `button`,
          className: `-my-1.5 inline-flex max-w-full min-w-0 cursor-interaction items-center gap-1.5 rounded-full py-1.5 text-size-chat text-secondary transition-transform select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-95`,
          onClick: r,
          children: [s, u],
        })),
        (t[6] = r),
        (t[7] = s),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function Tn(e) {
  return (0, Dn.jsx)(
    `span`,
    { className: `text-chart-blue`, children: e },
    `count`,
  );
}
var En, Dn;
function On() {
  return (On = e(() => {
    ((En = Ae()), pe(), k(), Ye(), ve(), S(), mt(), (Dn = Y()));
  }))();
}
function kn(e) {
  let t = (0, An.c)(15),
    { secrets: n, setSecrets: r } = e,
    i = te(),
    a;
  t[0] !== i || t[1] !== n || t[2] !== r
    ? ((a = n.map((e) =>
        (0, jn.jsxs)(
          `div`,
          {
            className: `flex items-center gap-2`,
            children: [
              (0, jn.jsx)(q, {
                tooltipContent: JSON.stringify(e.target, null, 2),
                children: (0, jn.jsx)(Pt, {
                  "aria-label": i.formatMessage({
                    id: `restricted.environmentSetup.input.secret.name`,
                    defaultMessage: `Secret key`,
                    description: `Accessible label for the key used to inject a cloud environment secret`,
                  }),
                  autoComplete: `off`,
                  maxLength: 128,
                  placeholder: i.formatMessage({
                    id: `restricted.environmentSetup.input.secret.name.placeholder`,
                    defaultMessage: `Key`,
                    description: `Placeholder for a cloud environment secret key`,
                  }),
                  readOnly: e.requested,
                  value: e.injectionTarget?.name ?? e.name,
                  onChange: (t) =>
                    r(
                      n.map((n) =>
                        n.id === e.id
                          ? {
                              ...n,
                              name: t.target.value,
                              personalSecret: void 0,
                              injectionTarget: n.injectionTarget && {
                                ...n.injectionTarget,
                                name: t.target.value,
                              },
                            }
                          : n,
                      ),
                    ),
                }),
              }),
              (0, jn.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `text-secondary`,
                children: (0, jn.jsx)(D, {
                  id: `environmentSetup.secret.separator`,
                  defaultMessage: `:`,
                  description: `Separator between an environment secret name and value`,
                }),
              }),
              (0, jn.jsx)(Pt, {
                "aria-label": i.formatMessage({
                  id: `restricted.environmentSetup.input.secret.value`,
                  defaultMessage: `Secret value`,
                  description: `Accessible label for a cloud environment secret value`,
                }),
                autoComplete: `new-password`,
                placeholder: i.formatMessage({
                  id: `restricted.environmentSetup.input.secret.value.placeholder`,
                  defaultMessage: `Value`,
                  description: `Placeholder for a cloud environment secret value`,
                }),
                type: `password`,
                value: e.value,
                onChange: (t) =>
                  r(
                    n.map((n) =>
                      n.id === e.id ? { ...n, value: t.target.value } : n,
                    ),
                  ),
              }),
              (0, jn.jsx)(w, {
                "aria-label": i.formatMessage({
                  id: `restricted.environmentSetup.input.secret.delete`,
                  defaultMessage: `Delete secret`,
                  description: `Accessible label for removing an environment secret`,
                }),
                color: `ghost`,
                size: `icon`,
                type: `button`,
                onClick: () => r(n.filter((t) => t.id !== e.id)),
                children: (0, jn.jsx)(C, { "aria-hidden": !1, asset: He }),
              }),
            ],
          },
          e.id,
        ),
      )),
      (t[0] = i),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a))
    : (a = t[3]);
  let o = n.length >= 20,
    s;
  t[4] !== n || t[5] !== r
    ? ((s = () =>
        r([...n, { id: (n.at(-1)?.id ?? -1) + 1, name: ``, value: `` }])),
      (t[4] = n),
      (t[5] = r),
      (t[6] = s))
    : (s = t[6]);
  let c, l;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, jn.jsx)(C, { "aria-hidden": !1, asset: Ve })),
      (l = (0, jn.jsx)(D, {
        id: `restricted.environmentSetup.input.secret.add`,
        defaultMessage: `Add secret`,
        description: `Button for adding another cloud environment secret`,
      })),
      (t[7] = c),
      (t[8] = l))
    : ((c = t[7]), (l = t[8]));
  let u;
  t[9] !== o || t[10] !== s
    ? ((u = (0, jn.jsx)(`div`, {
        children: (0, jn.jsxs)(w, {
          color: `secondary`,
          disabled: o,
          size: `toolbar`,
          type: `button`,
          onClick: s,
          children: [c, l],
        }),
      })),
      (t[9] = o),
      (t[10] = s),
      (t[11] = u))
    : (u = t[11]);
  let d;
  return (
    t[12] !== a || t[13] !== u
      ? ((d = (0, jn.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [a, u],
        })),
        (t[12] = a),
        (t[13] = u),
        (t[14] = d))
      : (d = t[14]),
    d
  );
}
var An, jn;
function Mn() {
  return (Mn = e(() => {
    ((An = Ae()), F(), I(), R(), k(), j(), P(), gt(), N(), (jn = Y()));
  }))();
}
function Nn(e) {
  let t = (0, Vn.c)(177),
    { conversationId: n, hostId: r, pendingRequest: i } = e,
    a = Se(ee),
    o = Se(u),
    c = te(),
    l = J(st, n),
    d = J(nt, n),
    f = J($e, n),
    p = i.environmentInput;
  if (p == null || f != null) return null;
  let m = i.item.requestId,
    h = d?.requestId === m ? d : null,
    g,
    _;
  if (
    t[0] !== h?.secrets ||
    t[1] !== l?.secretNames ||
    t[2] !== p.secrets ||
    t[3] !== d?.secrets
  ) {
    let e = p.secrets ?? [],
      n;
    (t[6] === l?.secretNames
      ? (n = t[7])
      : ((n = (e) => l?.secretNames.includes(e.name)),
        (t[6] = l?.secretNames),
        (t[7] = n)),
      (g = (d?.secrets ?? []).filter(n).map((t) => {
        let n = e.find((e) => {
          let { name: n } = e;
          return n === t.name;
        });
        return n == null ? t : { ...t, ...n, requested: !0 };
      })),
      (_ = h?.secrets ?? [
        ...g,
        ...e
          .filter((e) => {
            let { name: t } = e;
            return !g.some((e) => e.name === t);
          })
          .map((e, t) => ({
            ...e,
            id: (g.at(-1)?.id ?? -1) + t + 1,
            requested: !0,
            value: ``,
          })),
        ...(g.length === 0 && e.length === 0
          ? [{ id: 0, name: ``, value: `` }]
          : []),
      ]),
      (t[0] = h?.secrets),
      (t[1] = l?.secretNames),
      (t[2] = p.secrets),
      (t[3] = d?.secrets),
      (t[4] = g),
      (t[5] = _));
  } else ((g = t[4]), (_ = t[5]));
  let v = _,
    y,
    b,
    x,
    S,
    C,
    T,
    E,
    O;
  if (
    t[8] !== n ||
    t[9] !== h ||
    t[10] !== l?.access ||
    t[11] !== l?.name ||
    t[12] !== l?.networkDomains ||
    t[13] !== l?.networkEnabled ||
    t[14] !== l?.repositories ||
    t[15] !== l?.secretNames ||
    t[16] !== p.domains ||
    t[17] !== p.mode ||
    t[18] !== p.repositories ||
    t[19] !== d?.secretsEditMode ||
    t[20] !== m ||
    t[21] !== a ||
    t[22] !== v
  ) {
    T =
      h?.repositoryInput ??
      (p.repositories ?? l?.repositories ?? []).join(`, `);
    let e;
    (t[31] !== h?.networkInput ||
    t[32] !== l?.networkDomains ||
    t[33] !== p.domains
      ? ((e =
          h?.networkInput ??
          Array.from(
            new Set([...(l?.networkDomains ?? []), ...(p.domains ?? [])]),
          ).join(`, `)),
        (t[31] = h?.networkInput),
        (t[32] = l?.networkDomains),
        (t[33] = p.domains),
        (t[34] = e))
      : (e = t[34]),
      (C = e),
      (y = l?.access ?? `private`),
      (S = l?.name ?? ``));
    let r;
    (t[35] !== n ||
    t[36] !== h ||
    t[37] !== p.mode ||
    t[38] !== d?.secretsEditMode ||
    t[39] !== m ||
    t[40] !== a
      ? ((r = (e) => {
          a.set(wt, n, {
            ...h,
            currentStep: Hn[p.mode],
            stepCount: 3,
            requestId: m,
            ...e,
            secretsEditMode: d?.secretsEditMode ?? `merge`,
            secretsDraft: e.secrets == null ? h?.secretsDraft : void 0,
            secretsOwner:
              e.secrets == null
                ? h?.secretsOwner
                : { accountId: a.get(ge), userId: a.get(xe) },
          });
        }),
        (t[35] = n),
        (t[36] = h),
        (t[37] = p.mode),
        (t[38] = d?.secretsEditMode),
        (t[39] = m),
        (t[40] = a),
        (t[41] = r))
      : (r = t[41]),
      (E = r));
    let i;
    (t[42] === v
      ? (i = t[43])
      : ((i = v.flatMap(Rn)), (t[42] = v), (t[43] = i)),
      (b = i));
    let o;
    t[44] === v ? (o = t[45]) : ((o = v.some(Ln)), (t[44] = v), (t[45] = o));
    let c = o;
    if (((O = Pn), (x = !0), p.mode === `name`)) {
      let e;
      (t[46] === S
        ? (e = t[47])
        : ((e = Fe.shape.name.safeParse(S)), (t[46] = S), (t[47] = e)),
        (x = e.success));
    } else if (p.mode === `repositories`) {
      let e = O(T);
      x = e.length > 0 && s.shape.repositories.safeParse(e).success;
    } else if (p.mode === `secrets`) x = !c;
    else if (p.mode === `network`) {
      let e;
      (t[48] === C
        ? (e = t[49])
        : ((e = s.shape.domains.safeParse(O(C))), (t[48] = C), (t[49] = e)),
        (x = e.success));
    } else {
      let e;
      (t[50] !== y ||
      t[51] !== l?.networkDomains ||
      t[52] !== l?.networkEnabled ||
      t[53] !== l?.repositories ||
      t[54] !== l?.secretNames ||
      t[55] !== S
        ? ((e = Fe.safeParse({
            access: y,
            name: S,
            networkDomains: l?.networkDomains,
            networkEnabled: l?.networkEnabled,
            repositories: l?.repositories ?? [],
            secretNames: l?.secretNames ?? [],
          })),
          (t[50] = y),
          (t[51] = l?.networkDomains),
          (t[52] = l?.networkEnabled),
          (t[53] = l?.repositories),
          (t[54] = l?.secretNames),
          (t[55] = S),
          (t[56] = e))
        : (e = t[56]),
        (x = e.success));
    }
    ((t[8] = n),
      (t[9] = h),
      (t[10] = l?.access),
      (t[11] = l?.name),
      (t[12] = l?.networkDomains),
      (t[13] = l?.networkEnabled),
      (t[14] = l?.repositories),
      (t[15] = l?.secretNames),
      (t[16] = p.domains),
      (t[17] = p.mode),
      (t[18] = p.repositories),
      (t[19] = d?.secretsEditMode),
      (t[20] = m),
      (t[21] = a),
      (t[22] = v),
      (t[23] = y),
      (t[24] = b),
      (t[25] = x),
      (t[26] = S),
      (t[27] = C),
      (t[28] = T),
      (t[29] = E),
      (t[30] = O));
  } else
    ((y = t[23]),
      (b = t[24]),
      (x = t[25]),
      (S = t[26]),
      (C = t[27]),
      (T = t[28]),
      (E = t[29]),
      (O = t[30]));
  let k;
  t[57] !== y ||
  t[58] !== b ||
  t[59] !== x ||
  t[60] !== n ||
  t[61] !== l?.networkDomains ||
  t[62] !== l?.networkEnabled ||
  t[63] !== l?.repositories ||
  t[64] !== l?.secretNames ||
  t[65] !== r ||
  t[66] !== p.mode ||
  t[67] !== S ||
  t[68] !== C ||
  t[69] !== g ||
  t[70] !== T ||
  t[71] !== m ||
  t[72] !== a ||
  t[73] !== v ||
  t[74] !== E ||
  t[75] !== O
    ? ((k = (e) => {
        let t = e !== void 0 && e;
        if (!t && !x) return;
        let i;
        bb233: switch (p.mode) {
          case `repositories`:
            i = O(T);
            break bb233;
          case `name`:
            i = [S.trim()];
            break bb233;
          case `secrets`:
            i = t ? [] : b;
            break bb233;
          case `network`:
            i = t ? [] : O(C);
            break bb233;
          case `review`:
            i = [y];
        }
        if (p.mode === `repositories`)
          Qe(a, n, { phase: `collecting_input`, repositories: i });
        else if (p.mode === `name`)
          Qe(a, n, { name: i[0], phase: `collecting_input` });
        else if (p.mode === `secrets`)
          (E({ secrets: t ? g : v }),
            Qe(a, n, {
              phase: `collecting_input`,
              secretNames: Array.from(
                new Set([...(l?.secretNames ?? []), ...i]),
              ),
            }));
        else if (p.mode === `network`) {
          let e = Array.from(new Set([...(l?.networkDomains ?? []), ...i]));
          Qe(a, n, {
            networkDomains: e,
            networkEnabled: e.length > 0,
            phase: `collecting_input`,
          });
        } else
          Qe(a, n, {
            access: y,
            networkEnabled: l?.networkEnabled ?? !1,
            phase: `finalizing`,
          });
        B(a, r).replyWithUserInputResponse(n, m, {
          answers:
            p.mode === `review`
              ? {
                  review: { answers: i },
                  name: { answers: [S] },
                  repositories: { answers: l?.repositories ?? [] },
                  secrets: { answers: l?.secretNames ?? [] },
                  network: { answers: l?.networkDomains ?? [] },
                  networkEnabled: {
                    answers: [
                      l?.networkEnabled === !0 ? `enabled` : `disabled`,
                    ],
                  },
                }
              : { [p.mode]: { answers: i } },
        });
      }),
      (t[57] = y),
      (t[58] = b),
      (t[59] = x),
      (t[60] = n),
      (t[61] = l?.networkDomains),
      (t[62] = l?.networkEnabled),
      (t[63] = l?.repositories),
      (t[64] = l?.secretNames),
      (t[65] = r),
      (t[66] = p.mode),
      (t[67] = S),
      (t[68] = C),
      (t[69] = g),
      (t[70] = T),
      (t[71] = m),
      (t[72] = a),
      (t[73] = v),
      (t[74] = E),
      (t[75] = O),
      (t[76] = k))
    : (k = t[76]);
  let A = k,
    j,
    M;
  if (
    t[77] !== y ||
    t[78] !== n ||
    t[79] !== l ||
    t[80] !== p.mode ||
    t[81] !== c ||
    t[82] !== S ||
    t[83] !== C ||
    t[84] !== T ||
    t[85] !== a ||
    t[86] !== v ||
    t[87] !== E
  ) {
    bb0: switch (p.mode) {
      case `repositories`: {
        let e;
        (t[90] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(D, {
              id: `restricted.environmentSetup.mode.repositories`,
              defaultMessage: `Select repositories`,
              description: `Title for choosing repositories during environment setup`,
            })),
            (t[90] = e))
          : (e = t[90]),
          (j = e));
        let n;
        t[91] === c
          ? (n = t[92])
          : ((n = c.formatMessage({
              id: `restricted.environmentSetup.mode.repositories.input`,
              defaultMessage: `Repositories`,
              description: `Accessible label for the environment repository list`,
            })),
            (t[91] = c),
            (t[92] = n));
        let r;
        (t[93] === E
          ? (r = t[94])
          : ((r = (e) => E({ repositoryInput: e.target.value })),
            (t[93] = E),
            (t[94] = r)),
          (M = (0, X.jsx)(Pt, {
            autoFocus: !0,
            "aria-label": n,
            value: T,
            onChange: r,
          })));
        break bb0;
      }
      case `name`: {
        let e;
        (t[95] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(D, {
              id: `restricted.environmentSetup.mode.name`,
              defaultMessage: `Enter environment name`,
              description: `Title for naming an environment during environment setup`,
            })),
            (t[95] = e))
          : (e = t[95]),
          (j = e));
        let r;
        t[96] === c
          ? (r = t[97])
          : ((r = c.formatMessage({
              id: `restricted.environmentSetup.mode.name.placeholder`,
              defaultMessage: `New environment`,
              description: `Placeholder for an environment name`,
            })),
            (t[96] = c),
            (t[97] = r));
        let i;
        (t[98] !== n || t[99] !== a
          ? ((i = (e) =>
              Qe(a, n, { name: e.target.value, phase: `collecting_input` })),
            (t[98] = n),
            (t[99] = a),
            (t[100] = i))
          : (i = t[100]),
          (M = (0, X.jsx)(Pt, {
            autoFocus: !0,
            maxLength: 128,
            placeholder: r,
            value: S,
            onChange: i,
          })));
        break bb0;
      }
      case `secrets`: {
        let e;
        (t[101] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(D, {
              id: `restricted.environmentSetup.mode.secrets`,
              defaultMessage: `Add environment secrets`,
              description: `Title for adding requested secrets during environment setup`,
            })),
            (t[101] = e))
          : (e = t[101]),
          (j = e));
        let n;
        (t[102] === E
          ? (n = t[103])
          : ((n = (e) => E({ secrets: e })), (t[102] = E), (t[103] = n)),
          (M = (0, X.jsx)(kn, { secrets: v, setSecrets: n })));
        break bb0;
      }
      case `network`: {
        let e;
        (t[104] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(D, {
              id: `restricted.environmentSetup.mode.network`,
              defaultMessage: `Configure network access`,
              description: `Title for approving network destinations during environment setup`,
            })),
            (t[104] = e))
          : (e = t[104]),
          (j = e));
        let n;
        t[105] === c
          ? (n = t[106])
          : ((n = c.formatMessage({
              id: `restricted.environmentSetup.mode.network.input`,
              defaultMessage: `Allowed network domains`,
              description: `Accessible label for domains approved for environment network access`,
            })),
            (t[105] = c),
            (t[106] = n));
        let r;
        (t[107] === E
          ? (r = t[108])
          : ((r = (e) => E({ networkInput: e.target.value })),
            (t[107] = E),
            (t[108] = r)),
          (M = (0, X.jsx)(Pt, {
            autoFocus: !0,
            "aria-label": n,
            value: C,
            onChange: r,
          })));
        break bb0;
      }
      case `review`: {
        let e;
        (t[109] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(D, {
              id: `restricted.environmentSetup.mode.review`,
              defaultMessage: `Review and create environment`,
              description: `Title for reviewing an environment and choosing its access before creation`,
            })),
            (t[109] = e))
          : (e = t[109]),
          (j = e));
        let r;
        t[110] === l ? (r = t[111]) : ((r = cn(l)), (t[110] = l), (t[111] = r));
        let i;
        t[112] === l?.repositories
          ? (i = t[113])
          : ((i = l?.repositories ?? []),
            (t[112] = l?.repositories),
            (t[113] = i));
        let o;
        t[114] === l?.secretNames
          ? (o = t[115])
          : ((o = l?.secretNames ?? []),
            (t[114] = l?.secretNames),
            (t[115] = o));
        let s = l?.setupScript,
          c = l?.startSkill,
          u;
        t[116] !== y ||
        t[117] !== S ||
        t[118] !== r ||
        t[119] !== i ||
        t[120] !== o ||
        t[121] !== s ||
        t[122] !== c
          ? ((u = (0, X.jsx)(_n, {
              details: {
                access: y,
                name: S,
                networkPolicy: r,
                repositories: i,
                secretNames: o,
                setupScript: s,
                startSkill: c,
              },
            })),
            (t[116] = y),
            (t[117] = S),
            (t[118] = r),
            (t[119] = i),
            (t[120] = o),
            (t[121] = s),
            (t[122] = c),
            (t[123] = u))
          : (u = t[123]);
        let d;
        t[124] !== n || t[125] !== a
          ? ((d = (e) => Qe(a, n, { access: e, phase: `collecting_input` })),
            (t[124] = n),
            (t[125] = a),
            (t[126] = d))
          : (d = t[126]);
        let f;
        (t[127] !== y || t[128] !== d
          ? ((f = (0, X.jsx)(zn, { access: y, setAccess: d })),
            (t[127] = y),
            (t[128] = d),
            (t[129] = f))
          : (f = t[129]),
          (M = (0, X.jsxs)(X.Fragment, { children: [u, f] })));
      }
    }
    ((t[77] = y),
      (t[78] = n),
      (t[79] = l),
      (t[80] = p.mode),
      (t[81] = c),
      (t[82] = S),
      (t[83] = C),
      (t[84] = T),
      (t[85] = a),
      (t[86] = v),
      (t[87] = E),
      (t[88] = M),
      (t[89] = j));
  } else ((M = t[88]), (j = t[89]));
  let N = x,
    P;
  t[130] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = []), (t[130] = P))
    : (P = t[130]);
  let F;
  t[131] === j
    ? (F = t[132])
    : ((F = [{ question: j, options: P }]), (t[131] = j), (t[132] = F));
  let I;
  t[133] !== n ||
  t[134] !== C ||
  t[135] !== T ||
  t[136] !== a ||
  t[137] !== v ||
  t[138] !== E
    ? ((I = () => {
        (E({ networkInput: C, repositoryInput: T, secrets: v }),
          a.set($e, n, { Summary: Cn }));
      }),
      (t[133] = n),
      (t[134] = C),
      (t[135] = T),
      (t[136] = a),
      (t[137] = v),
      (t[138] = E),
      (t[139] = I))
    : (I = t[139]);
  let L;
  t[140] === A ? (L = t[141]) : ((L = () => A()), (t[140] = A), (t[141] = L));
  let R;
  t[142] !== M || t[143] !== p.reason
    ? ((R = () =>
        (0, X.jsxs)(X.Fragment, {
          children: [
            p.reason == null
              ? null
              : (0, X.jsx)(`p`, {
                  className: `text-size-chat-sm text-codex-description`,
                  children: p.reason,
                }),
            M,
          ],
        })),
      (t[142] = M),
      (t[143] = p.reason),
      (t[144] = R))
    : (R = t[144]);
  let z;
  t[145] === c
    ? (z = t[146])
    : ((z = c.formatMessage({
        id: `restricted.environmentSetup.input.openEditor`,
        defaultMessage: `Open environment panel`,
        description: `Accessible label for opening the full environment editor in the task side panel`,
      })),
      (t[145] = c),
      (t[146] = z));
  let ne;
  t[147] !== n || t[148] !== o
    ? ((ne = () => Ct(o, n)), (t[147] = n), (t[148] = o), (t[149] = ne))
    : (ne = t[149]);
  let V;
  t[150] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, X.jsx)(Be, {})), (t[150] = V))
    : (V = t[150]);
  let H;
  t[151] !== ne || t[152] !== z
    ? ((H = (0, X.jsx)(X.Fragment, {
        children: (0, X.jsx)(w, {
          "aria-label": z,
          color: `ghost`,
          size: `icon`,
          type: `button`,
          onClick: ne,
          children: V,
        }),
      })),
      (t[151] = ne),
      (t[152] = z),
      (t[153] = H))
    : (H = t[153]);
  let U;
  t[154] !== p.mode || t[155] !== A
    ? ((U =
        p.mode === `secrets` || p.mode === `network`
          ? (0, X.jsx)(w, {
              color: `outline`,
              size: `composer`,
              type: `button`,
              onClick: () => A(!0),
              children: (0, X.jsx)(D, {
                id: `restricted.environmentSetup.mode.skip`,
                defaultMessage: `Skip`,
                description: `Button for declining an optional environment configuration request`,
              }),
            })
          : null),
      (t[154] = p.mode),
      (t[155] = A),
      (t[156] = U))
    : (U = t[156]);
  let W = !x,
    G;
  t[157] === A ? (G = t[158]) : ((G = () => A()), (t[157] = A), (t[158] = G));
  let re;
  t[159] === p.mode
    ? (re = t[160])
    : ((re =
        p.mode === `review`
          ? (0, X.jsx)(D, {
              id: `restricted.environmentSetup.mode.create`,
              defaultMessage: `Create environment`,
              description: `Button for approving and creating the configured environment`,
            })
          : (0, X.jsx)(D, {
              id: `restricted.environmentSetup.mode.continue`,
              defaultMessage: `Continue`,
              description: `Button for approving an environment configuration step`,
            })),
      (t[159] = p.mode),
      (t[160] = re));
  let K;
  t[161] !== W || t[162] !== G || t[163] !== re
    ? ((K = (0, X.jsx)(w, {
        color: `primary`,
        disabled: W,
        size: `composer`,
        type: `button`,
        onClick: G,
        children: re,
      })),
      (t[161] = W),
      (t[162] = G),
      (t[163] = re),
      (t[164] = K))
    : (K = t[164]);
  let q;
  t[165] !== H || t[166] !== U || t[167] !== K
    ? ((q = (0, X.jsxs)(X.Fragment, { children: [H, U, K] })),
      (t[165] = H),
      (t[166] = U),
      (t[167] = K),
      (t[168] = q))
    : (q = t[168]);
  let ie;
  return (
    t[169] !== x ||
    t[170] !== m ||
    t[171] !== q ||
    t[172] !== F ||
    t[173] !== I ||
    t[174] !== L ||
    t[175] !== R
      ? ((ie = (0, X.jsx)(
          Zt,
          {
            productSurface: `work`,
            mentionContext: null,
            isImmediateResponse: !0,
            canAdvance: N,
            questionAndOptions: F,
            onMinimize: I,
            onSubmit: L,
            renderQuestionFields: R,
            customQuestionActions: q,
          },
          m,
        )),
        (t[169] = x),
        (t[170] = m),
        (t[171] = q),
        (t[172] = F),
        (t[173] = I),
        (t[174] = L),
        (t[175] = R),
        (t[176] = ie))
      : (ie = t[176]),
    ie
  );
}
function Pn(e) {
  return Array.from(new Set(e.split(/[,\n]/).map(In).filter(Fn)));
}
function Fn(e) {
  return e.length > 0;
}
function In(e) {
  return e.trim();
}
function Ln(e) {
  return (!!e.name.trim() || !!e.value.trim()) && !vt(e);
}
function Rn(e) {
  return vt(e) ? [e.name.trim()] : [];
}
function zn(e) {
  let t = (0, Vn.c)(15),
    { access: n, setAccess: r } = e,
    i = Re(E),
    a = n === `private`,
    o,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(D, {
        id: `restricted.environmentSetup.input.access.private.description`,
        defaultMessage: `Only I can access`,
        description: `Description of private environment access`,
      })),
      (s = (0, X.jsx)(D, {
        id: `restricted.environmentSetup.input.access.private`,
        defaultMessage: `Just me`,
        description: `Option for private environment access`,
      })),
      (t[0] = o),
      (t[1] = s))
    : ((o = t[0]), (s = t[1]));
  let c;
  t[2] === r ? (c = t[3]) : ((c = () => r(`private`)), (t[2] = r), (t[3] = c));
  let l;
  t[4] !== i || t[5] !== a || t[6] !== c
    ? ((l = (0, X.jsx)(Bn, {
        checked: a,
        index: 1,
        showNumber: i,
        description: o,
        label: s,
        onSelect: c,
      })),
      (t[4] = i),
      (t[5] = a),
      (t[6] = c),
      (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] !== n || t[9] !== i || t[10] !== r
    ? ((u =
        i &&
        (0, X.jsx)(Bn, {
          checked: n === `organization`,
          index: 2,
          showNumber: !0,
          description: (0, X.jsx)(un, { detail: !0 }),
          label: (0, X.jsx)(un, {}),
          onSelect: () => r(`organization`),
        })),
      (t[8] = n),
      (t[9] = i),
      (t[10] = r),
      (t[11] = u))
    : (u = t[11]);
  let d;
  return (
    t[12] !== l || t[13] !== u
      ? ((d = (0, X.jsxs)(`div`, {
          className: `flex flex-col gap-1`,
          children: [l, u],
        })),
        (t[12] = l),
        (t[13] = u),
        (t[14] = d))
      : (d = t[14]),
    d
  );
}
function Bn(e) {
  let t = (0, Vn.c)(16),
    {
      checked: n,
      description: r,
      index: i,
      label: a,
      showNumber: o,
      onSelect: s,
    } = e,
    c;
  t[0] !== n || t[1] !== i || t[2] !== o
    ? ((c = (0, X.jsx)(St, {
        selected: n,
        variant: `number`,
        index: i,
        showNumber: o,
        verticalAlignment: `start`,
      })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] === a
    ? (l = t[5])
    : ((l = (0, X.jsx)(`span`, { className: `text-default`, children: a })),
      (t[4] = a),
      (t[5] = l));
  let u;
  t[6] === r
    ? (u = t[7])
    : ((u = (0, X.jsx)(`span`, {
        className: `text-codex-description`,
        children: r,
      })),
      (t[6] = r),
      (t[7] = u));
  let d;
  t[8] !== l || t[9] !== u
    ? ((d = (0, X.jsxs)(`span`, {
        className: `flex min-w-0 flex-col`,
        children: [l, u],
      })),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d))
    : (d = t[10]);
  let f;
  return (
    t[11] !== n || t[12] !== s || t[13] !== c || t[14] !== d
      ? ((f = (0, X.jsxs)(Et, {
          "aria-checked": n,
          choiceRole: `radio`,
          onSelect: s,
          children: [c, d],
        })),
        (t[11] = n),
        (t[12] = s),
        (t[13] = c),
        (t[14] = d),
        (t[15] = f))
      : (f = t[15]),
    f
  );
}
var Vn, X, Hn;
function Un() {
  return (Un = e(() => {
    ((Vn = Ae()),
      pe(),
      R(),
      k(),
      G(),
      we(),
      o(),
      Nt(),
      Ye(),
      Qt(),
      j(),
      Me(),
      gt(),
      S(),
      A(),
      Ut(),
      mt(),
      On(),
      vn(),
      ln(),
      Mn(),
      At(),
      (X = Y()),
      (Hn = { repositories: 0, name: 0, secrets: 0, network: 1, review: 2 }));
  }))();
}
function Wn(e) {
  let t = (0, Kn.c)(8),
    { conversationId: n, hostId: r, pendingRequest: i } = e,
    a = Se(ee),
    o;
  t[0] !== n || t[1] !== r || t[2] !== i.requestId || t[3] !== a
    ? ((o = (e) => {
        B(a, r).replyWithOptionPickerResponse(n, i.requestId, e);
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i.requestId),
      (t[3] = a),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== i.params || t[6] !== o
      ? ((s = (0, Z.jsx)(Gn, { params: i.params, onReply: o })),
        (t[5] = i.params),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function Gn(e) {
  let t = (0, Kn.c)(81),
    { params: n, showFreeform: i, onReply: a } = e,
    o = i === void 0 || i,
    s = Se(ee),
    c = te(),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = []), (t[0] = l))
    : (l = t[0]);
  let [u, d] = (0, qn.useState)(l),
    [f, p] = (0, qn.useState)(``),
    m;
  t[1] === f ? (m = t[2]) : ((m = f.trim()), (t[1] = f), (t[2] = m));
  let h = m,
    g;
  t[3] === h
    ? (g = t[4])
    : ((g = h.length > 0 ? [h] : []), (t[3] = h), (t[4] = g));
  let _;
  t[5] !== u || t[6] !== g
    ? ((_ = [...u, ...g]), (t[5] = u), (t[6] = g), (t[7] = _))
    : (_ = t[7]);
  let v = _.length > 0,
    y;
  t[8] !== a || t[9] !== s
    ? ((y = () => {
        (r(s, oe, { kind: `user_input` }),
          a({ action: `dismiss`, selectedOptions: [], freeformAnswer: null }));
      }),
      (t[8] = a),
      (t[9] = s),
      (t[10] = y))
    : (y = t[10]);
  let x = y,
    S;
  t[11] !== a || t[12] !== s || t[13] !== u || t[14] !== h
    ? ((S = (e) => {
        (r(s, je, { kind: `user_input`, questionCount: 1 }),
          a({
            action: e,
            selectedOptions: u,
            freeformAnswer: h.length > 0 ? h : null,
          }));
      }),
      (t[11] = a),
      (t[12] = s),
      (t[13] = u),
      (t[14] = h),
      (t[15] = S))
    : (S = t[15]);
  let C = S,
    T;
  t[16] === C
    ? (T = t[17])
    : ((T = () => {
        C(`skip`);
      }),
      (t[16] = C),
      (t[17] = T));
  let E = T,
    O;
  t[18] !== v || t[19] !== C
    ? ((O = () => {
        v && C(`submit`);
      }),
      (t[18] = v),
      (t[19] = C),
      (t[20] = O))
    : (O = t[20]);
  let k = O,
    A;
  t[21] === k
    ? (A = t[22])
    : ((A = (e) => {
        (e.preventDefault(), k());
      }),
      (t[21] = k),
      (t[22] = A));
  let j = A,
    M;
  t[23] === x
    ? (M = t[24])
    : ((M = (e) => {
        e.key === `Escape` && (e.preventDefault(), x());
      }),
      (t[23] = x),
      (t[24] = M));
  let N = M,
    P;
  t[25] === n.allowMultiple
    ? (P = t[26])
    : ((P = (e) => {
        d((t) =>
          t.includes(e)
            ? t.filter((t) => t !== e)
            : n.allowMultiple
              ? [...t, e]
              : [e],
        );
      }),
      (t[25] = n.allowMultiple),
      (t[26] = P));
  let F = P,
    I;
  t[27] === n.question
    ? (I = t[28])
    : ((I = (0, Z.jsx)(`div`, {
        className: `text-sm font-medium`,
        children: n.question,
      })),
      (t[27] = n.question),
      (t[28] = I));
  let L;
  t[29] === c
    ? (L = t[30])
    : ((L = c.formatMessage({
        id: `optionPickerRequest.dismiss.ariaLabel`,
        defaultMessage: `Dismiss`,
        description: `Accessible label for dismissing an option picker request`,
      })),
      (t[29] = c),
      (t[30] = L));
  let R;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, Z.jsx)(Te, { className: `icon-2xs` })), (t[31] = R))
    : (R = t[31]);
  let z;
  t[32] !== x || t[33] !== L
    ? ((z = (0, Z.jsx)(w, {
        "aria-label": L,
        className: `shrink-0`,
        color: `ghost`,
        size: `icon`,
        onClick: x,
        children: R,
      })),
      (t[32] = x),
      (t[33] = L),
      (t[34] = z))
    : (z = t[34]);
  let B;
  t[35] !== I || t[36] !== z
    ? ((B = (0, Z.jsxs)(`div`, {
        className: `flex items-start justify-between ps-4 pe-3 pt-4 pb-3`,
        children: [I, z],
      })),
      (t[35] = I),
      (t[36] = z),
      (t[37] = B))
    : (B = t[37]);
  let ne;
  if (
    t[38] !== n.allowMultiple ||
    t[39] !== n.options ||
    t[40] !== u ||
    t[41] !== F
  ) {
    let e;
    (t[43] !== n.allowMultiple || t[44] !== u || t[45] !== F
      ? ((e = (e) => {
          let t = u.includes(e.label);
          return (0, Z.jsx)(
            `button`,
            {
              className: b(
                `border-default hover:bg-text/5 cursor-interaction rounded-full border px-3 py-1.5 text-sm leading-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
                t && `bg-text/10`,
              ),
              type: `button`,
              role: n.allowMultiple ? `checkbox` : `radio`,
              "aria-checked": t,
              onClick: () => F(e.label),
              children: e.label,
            },
            e.label,
          );
        }),
        (t[43] = n.allowMultiple),
        (t[44] = u),
        (t[45] = F),
        (t[46] = e))
      : (e = t[46]),
      (ne = n.options.map(e)),
      (t[38] = n.allowMultiple),
      (t[39] = n.options),
      (t[40] = u),
      (t[41] = F),
      (t[42] = ne));
  } else ne = t[42];
  let V;
  t[47] !== f || t[48] !== c || t[49] !== o || t[50] !== k
    ? ((V = o
        ? (0, Z.jsx)(Pt, {
            placeholder: c.formatMessage({
              id: `optionPickerRequest.freeformPlaceholder`,
              defaultMessage: `Something else`,
              description: `Placeholder for the option picker custom answer input`,
            }),
            value: f,
            onChange: (e) => p(e.currentTarget.value),
            onKeyDown: (e) => {
              e.key === `Enter` && (e.preventDefault(), k());
            },
          })
        : null),
      (t[47] = f),
      (t[48] = c),
      (t[49] = o),
      (t[50] = k),
      (t[51] = V))
    : (V = t[51]);
  let H;
  t[52] !== ne || t[53] !== V
    ? ((H = (0, Z.jsxs)(`div`, {
        className: `flex flex-wrap gap-2 px-3 pb-4`,
        children: [ne, V],
      })),
      (t[52] = ne),
      (t[53] = V),
      (t[54] = H))
    : (H = t[54]);
  let U;
  t[55] === n.skipLabel
    ? (U = t[56])
    : ((U =
        n.skipLabel ??
        (0, Z.jsx)(D, {
          id: `optionPickerRequest.skip`,
          defaultMessage: `Skip`,
          description: `Skip button label for an option picker request`,
        })),
      (t[55] = n.skipLabel),
      (t[56] = U));
  let W;
  t[57] === U
    ? (W = t[58])
    : ((W = (0, Z.jsx)(`span`, {
        className: `text-sm text-codex-description`,
        children: U,
      })),
      (t[57] = U),
      (t[58] = W));
  let G;
  t[59] !== E || t[60] !== W
    ? ((G = (0, Z.jsx)(w, { color: `ghost`, onClick: E, children: W })),
      (t[59] = E),
      (t[60] = W),
      (t[61] = G))
    : (G = t[61]);
  let re = !v,
    K;
  t[62] === n.submitLabel
    ? (K = t[63])
    : ((K =
        n.submitLabel ??
        (0, Z.jsx)(D, {
          id: `optionPickerRequest.submit`,
          defaultMessage: `Submit`,
          description: `Submit button label for an option picker request`,
        })),
      (t[62] = n.submitLabel),
      (t[63] = K));
  let q;
  t[64] === K
    ? (q = t[65])
    : ((q = (0, Z.jsx)(`span`, {
        className: `text-sm font-medium`,
        children: K,
      })),
      (t[64] = K),
      (t[65] = q));
  let ie;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, Z.jsx)(Lt, { variant: `primary`, children: `⏎` })),
      (t[66] = ie))
    : (ie = t[66]);
  let ae;
  t[67] !== re || t[68] !== q
    ? ((ae = (0, Z.jsxs)(w, {
        color: `primary`,
        disabled: re,
        size: `composer`,
        type: `submit`,
        children: [q, ie],
      })),
      (t[67] = re),
      (t[68] = q),
      (t[69] = ae))
    : (ae = t[69]);
  let J;
  t[70] !== G || t[71] !== ae
    ? ((J = (0, Z.jsxs)(`div`, {
        className: `flex justify-end gap-2 px-3 pb-3`,
        children: [G, ae],
      })),
      (t[70] = G),
      (t[71] = ae),
      (t[72] = J))
    : (J = t[72]);
  let se;
  t[73] !== j || t[74] !== B || t[75] !== H || t[76] !== J
    ? ((se = (0, Z.jsxs)(`form`, { onSubmit: j, children: [B, H, J] })),
      (t[73] = j),
      (t[74] = B),
      (t[75] = H),
      (t[76] = J),
      (t[77] = se))
    : (se = t[77]);
  let ce;
  return (
    t[78] !== N || t[79] !== se
      ? ((ce = (0, Z.jsx)(Dt, { onKeyDown: N, children: se })),
        (t[78] = N),
        (t[79] = se),
        (t[80] = ce))
      : (ce = t[80]),
    ce
  );
}
var Kn, qn, Z;
function Jn() {
  return (Jn = e(() => {
    ((Kn = Ae()),
      T(),
      H(),
      pe(),
      (qn = ce()),
      k(),
      G(),
      j(),
      gt(),
      Oe(),
      ae(),
      S(),
      yt(),
      (Z = Y()));
  }))();
}
function Yn(e) {
  let t = (0, Xn.c)(4),
    { item: n, showDiffDetails: r } = e,
    i = te(),
    a;
  return (
    t[0] !== i || t[1] !== n.changes || t[2] !== r
      ? ((a = (0, Qn.jsx)(`div`, {
          className: `px-4 py-2`,
          children: (0, Qn.jsx)(it, {
            children: (0, Qn.jsx)(`div`, {
              className: `flex max-h-[200px] flex-col overflow-y-auto`,
              children: Object.entries(n.changes).map((e) => {
                let [t, n] = e,
                  a = r ? he(t, n) : null,
                  o = a == null ? void 0 : Mt(a)[0],
                  s = mn(a, t),
                  c =
                    !r && n.type === `update` && n.move_path != null
                      ? i.formatMessage(
                          {
                            id: `patchApprovalRequest.fileMoveLabel`,
                            defaultMessage: `{sourcePath} → {targetPath}`,
                            description: `Label showing the source and target paths of a file move awaiting approval`,
                          },
                          { sourcePath: _e(t), targetPath: _e(n.move_path) },
                        )
                      : null,
                  { base: l, dir: u } = Zn.default.posix.parse(_e(t)),
                  d = (0, Qn.jsx)(Gt, {
                    padding: `compact`,
                    title:
                      c ??
                      (0, Qn.jsxs)(`span`, {
                        className: `flex min-w-0 items-center`,
                        children: [
                          u.length > 0
                            ? (0, Qn.jsxs)(`span`, {
                                className: `min-w-0 truncate text-codex-description`,
                                children: [u, Zn.default.posix.sep],
                              })
                            : null,
                          (0, Qn.jsx)(`span`, {
                            className: `max-w-full shrink-0 truncate`,
                            children: l,
                          }),
                        ],
                      }),
                    titleTooltip: c ?? t,
                    subtitle:
                      r && a == null
                        ? (0, Qn.jsx)(D, {
                            id: `codex.patch.change.previewTooLarge`,
                            defaultMessage: `Diff too large to preview`,
                            description: `Shown instead of a saved file-change preview when its contents exceed the preview size limit`,
                          })
                        : null,
                    trailing:
                      s == null
                        ? null
                        : (0, Qn.jsx)(Ue, {
                            linesAdded: s.added,
                            linesRemoved: s.deleted,
                          }),
                  });
                return o == null || s == null
                  ? (0, Qn.jsx)(
                      `span`,
                      { className: `contents`, children: d },
                      t,
                    )
                  : (0, Qn.jsx)(
                      gn,
                      {
                        diff: o,
                        displayPath: t,
                        linesAdded: s.added,
                        linesRemoved: s.deleted,
                        children: d,
                      },
                      t,
                    );
              }),
            }),
          }),
        })),
        (t[0] = i),
        (t[1] = n.changes),
        (t[2] = r),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
var Xn, Zn, Qn;
function $n() {
  return ($n = e(() => {
    ((Xn = Ae()),
      (Zn = t(ye(), 1)),
      k(),
      Ke(),
      Tt(),
      It(),
      ke(),
      hn(),
      pn(),
      f(),
      (Qn = Y()));
  }))();
}
var er;
function tr() {
  return (tr = e(() => {
    (S(),
      Ce(),
      _(),
      p(),
      (er = Pe(
        ee,
        `auto-deny-some-permissions`,
        ({ permissions: e, threadDetailLevel: t }) => ({
          enabled: e.fileSystem != null && t === `STEPS_PROSE`,
          staleTime: K.TEN_MINUTES,
        }),
      )));
  }))();
}
function nr(e) {
  let t = (0, ir.c)(4),
    { paths: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = n.map(rr)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, ar.jsx)(c, { type: `conjunction`, value: r })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function rr(e) {
  let t = Ne(e) || e,
    n = U(e),
    r = n === `file` && !t.includes(`.`) ? v.folder : v[n];
  return (0, ar.jsx)(
    q,
    {
      tooltipContent: e,
      children: (0, ar.jsx)(Vt, {
        icon: r,
        iconClassName: `text-tertiary`,
        children: t,
      }),
    },
    e,
  );
}
var ir, ar;
function or() {
  return (or = e(() => {
    ((ir = Ae()), k(), N(), h(), Bt(), f(), (ar = Y()));
  }))();
}
function sr(e) {
  let t = (0, fr.c)(71),
    { actor: n, conversationId: i, hostId: a, pendingRequest: o } = e,
    s = Se(ee),
    c;
  t[0] !== i || t[1] !== a
    ? ((c = { conversationId: i, hostId: a }),
      (t[0] = i),
      (t[1] = a),
      (t[2] = c))
    : (c = t[2]);
  let { agentMode: l } = Wt(c),
    u;
  t[3] !== i || t[4] !== a
    ? ((u = { conversationId: i, hostId: a }),
      (t[3] = i),
      (t[4] = a),
      (t[5] = u))
    : (u = t[5]);
  let d = Ze(rt(u)),
    { value: f } = ne($t),
    p = Xt({
      agentMode: l,
      isConfigDataPending: d.isConfigDataPending,
      isGuardianModeAvailable: d.isGuardianModeAvailable,
      showGuardianOption: d.showGuardianOption,
    }),
    m;
  t[6] === f ? (m = t[7]) : ((m = Jt(f)), (t[6] = f), (t[7] = m));
  let h = m,
    g = ze(),
    _ = re(`1378180112`),
    v = re(`1258561229`),
    y = (0, pr.useRef)(null),
    b = _ && o.permissions.fileSystem != null && g === `STEPS_PROSE`,
    x;
  t[8] !== a || t[9] !== o.permissions || t[10] !== g
    ? ((x = { hostId: a, permissions: o.permissions, threadDetailLevel: g }),
      (t[8] = a),
      (t[9] = o.permissions),
      (t[10] = g),
      (t[11] = x))
    : (x = t[11]);
  let S;
  t[12] === _ ? (S = t[13]) : ((S = { enabled: _ }), (t[12] = _), (t[13] = S));
  let C = J(er, x, S).data?.permissions,
    w = b && C == null,
    T,
    E,
    O;
  if (
    t[14] !== C ||
    t[15] !== w ||
    t[16] !== o.permissions ||
    t[17] !== o.reason ||
    t[18] !== b
  ) {
    E = b
      ? (C ?? null)
      : {
          network: o.permissions.network ?? void 0,
          fileSystem: o.permissions.fileSystem ?? void 0,
        };
    let e = {
      network: w ? null : (E?.network ?? null),
      fileSystem: w ? null : (E?.fileSystem ?? null),
    };
    ((T = w ? null : o.reason),
      (O = sn(e)),
      (t[14] = C),
      (t[15] = w),
      (t[16] = o.permissions),
      (t[17] = o.reason),
      (t[18] = b),
      (t[19] = T),
      (t[20] = E),
      (t[21] = O));
  } else ((T = t[19]), (E = t[20]), (O = t[21]));
  let k = O,
    A = E?.network != null && E.fileSystem == null,
    j = k.length > 0,
    M = !w && !j,
    N;
  (t[22] !== i || t[23] !== a || t[24] !== o.requestId || t[25] !== M
    ? ((N = {
        conversationId: i,
        hostId: a,
        requestId: o.requestId,
        sentPermissionResponseRequestIdRef: y,
        shouldAutoDenyPermissionRequest: M,
      }),
      (t[22] = i),
      (t[23] = a),
      (t[24] = o.requestId),
      (t[25] = M),
      (t[26] = N))
    : (N = t[26]),
    cr(N));
  let P = g !== le,
    te;
  t[27] !== h ||
  t[28] !== p ||
  t[29] !== i ||
  t[30] !== a ||
  t[31] !== o.requestId ||
  t[32] !== s
    ? ((te = (e, t, n) => {
        let r = n !== void 0 && n;
        y.current !== o.requestId &&
          ((y.current = o.requestId),
          qt(s, {
            conversationId: i,
            hostId: a,
            threshold: h,
            isEligible: r && p,
            sendApproval: () =>
              B(s, a).replyWithPermissionsRequestApprovalResponse(
                i,
                o.requestId,
                e,
              ),
          }).then(t, () => {
            y.current === o.requestId && (y.current = null);
          }));
      }),
      (t[27] = h),
      (t[28] = p),
      (t[29] = i),
      (t[30] = a),
      (t[31] = o.requestId),
      (t[32] = s),
      (t[33] = te))
    : (te = t[33]);
  let F = te,
    I;
  t[34] === F
    ? (I = t[35])
    : ((I = (e) => {
        F({ permissions: {}, scope: `turn` }, e);
      }),
      (t[34] = F),
      (t[35] = I));
  let L = I,
    R;
  t[36] !== L || t[37] !== s
    ? ((R = () => {
        L(() => {
          r(s, oe, { kind: `permission_request` });
        });
      }),
      (t[36] = L),
      (t[37] = s),
      (t[38] = R))
    : (R = t[38]);
  let z = R,
    V;
  t[39] === s
    ? (V = t[40])
    : ((V = () => {
        r(s, je, { kind: `permission_request`, questionCount: 1 });
      }),
      (t[39] = s),
      (t[40] = V));
  let H = V,
    U = v && g === `STEPS_PROSE` && E?.network?.enabled === !0,
    W;
  t[41] !== E || t[42] !== F || t[43] !== U
    ? ((W = (e, t) => {
        F({ permissions: E ?? {}, scope: e, strictAutoReview: U }, t, !0);
      }),
      (t[41] = E),
      (t[42] = F),
      (t[43] = U),
      (t[44] = W))
    : (W = t[44]);
  let G = W,
    K;
  t[45] !== G || t[46] !== H
    ? ((K = () => {
        G(`turn`, H);
      }),
      (t[45] = G),
      (t[46] = H),
      (t[47] = K))
    : (K = t[47]);
  let q = K,
    ie;
  t[48] !== G || t[49] !== H
    ? ((ie = () => {
        G(`session`, H);
      }),
      (t[48] = G),
      (t[49] = H),
      (t[50] = ie))
    : (ie = t[50]);
  let ae = ie;
  if (w || M) return null;
  let se;
  t[51] === n
    ? (se = t[52])
    : ((se =
        n != null && (0, pr.isValidElement)(n)
          ? (0, pr.cloneElement)(n, { key: `actor` })
          : n),
      (t[51] = n),
      (t[52] = se));
  let ce = se,
    ue;
  t[53] !== ce || t[54] !== k
    ? ((ue = (0, Q.jsx)(lr, { actor: ce, details: k })),
      (t[53] = ce),
      (t[54] = k),
      (t[55] = ue))
    : (ue = t[55]);
  let de = ue,
    fe;
  t[56] !== P || t[57] !== ae
    ? ((fe = P ? { onClick: ae } : void 0),
      (t[56] = P),
      (t[57] = ae),
      (t[58] = fe))
    : (fe = t[58]);
  let Y;
  t[59] !== q || t[60] !== z || t[61] !== fe
    ? ((Y = { scopedApproveAction: fe, onApprove: q, onDeny: z }),
      (t[59] = q),
      (t[60] = z),
      (t[61] = fe),
      (t[62] = Y))
    : (Y = t[62]);
  let pe;
  t[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, Q.jsx)(bn, {
        "aria-hidden": !0,
        className: `icon-sm text-secondary`,
      })),
      (t[63] = pe))
    : (pe = t[63]);
  let me;
  t[64] === A
    ? (me = t[65])
    : ((me = (0, Q.jsxs)(Q.Fragment, {
        children: [
          pe,
          A
            ? (0, Q.jsx)(`span`, {
                children: (0, Q.jsx)(D, {
                  id: `permissionRequest.internet.label`,
                  defaultMessage: `Internet access`,
                  description: `Identity label shown above an internet permission prompt`,
                }),
              })
            : (0, Q.jsx)(`span`, {
                children: (0, Q.jsx)(D, {
                  id: `permissionRequest.permissionsLabel`,
                  defaultMessage: `Permissions`,
                  description: `Identity label shown above a filesystem permission prompt`,
                }),
              }),
        ],
      })),
      (t[64] = A),
      (t[65] = me));
  let he;
  return (
    t[66] !== T || t[67] !== de || t[68] !== Y || t[69] !== me
      ? ((he = (0, Q.jsx)(zt, {
          actions: Y,
          headerContent: me,
          subtitle: T,
          title: de,
        })),
        (t[66] = T),
        (t[67] = de),
        (t[68] = Y),
        (t[69] = me),
        (t[70] = he))
      : (he = t[70]),
    he
  );
}
function cr(e) {
  let t = (0, fr.c)(7),
    {
      conversationId: n,
      hostId: i,
      requestId: a,
      sentPermissionResponseRequestIdRef: o,
      shouldAutoDenyPermissionRequest: s,
    } = e,
    c = Se(ee),
    l;
  (t[0] !== n ||
  t[1] !== i ||
  t[2] !== a ||
  t[3] !== c ||
  t[4] !== o ||
  t[5] !== s
    ? ((l = () => {
        s &&
          o.current !== a &&
          ((o.current = a),
          r(c, M, {}),
          B(c, i)
            .replyWithPermissionsRequestApprovalResponse(n, a, {
              permissions: {},
              scope: `turn`,
            })
            .catch(() => {
              o.current === a && (o.current = null);
            }));
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = c),
      (t[4] = o),
      (t[5] = s),
      (t[6] = l))
    : (l = t[6]),
    (0, pr.useEffect)(l));
}
function lr(e) {
  let t = (0, fr.c)(12),
    { actor: n, details: r } = e,
    i = r.length === 1 ? r[0] : void 0;
  if (i != null) {
    let e;
    return (
      t[0] !== n || t[1] !== i
        ? ((e = ur({ actor: n, detail: i })),
          (t[0] = n),
          (t[1] = i),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let a;
  t[3] === r ? (a = t[4]) : ((a = r.map(dr)), (t[3] = r), (t[4] = a));
  let o;
  t[5] === a
    ? (o = t[6])
    : ((o = (0, Q.jsx)(c, { type: `conjunction`, value: a })),
      (t[5] = a),
      (t[6] = o));
  let s = o;
  if (n != null) {
    let e;
    return (
      t[7] !== s || t[8] !== n
        ? ((e = (0, Q.jsx)(D, {
            id: `permissionRequest.title.actor.actions`,
            defaultMessage: `Allow {actor} to {actions}?`,
            description: `Title asking whether to grant permissions requested by a child agent`,
            values: { actor: n, actions: s },
          })),
          (t[7] = s),
          (t[8] = n),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let l;
  return (
    t[10] === s
      ? (l = t[11])
      : ((l = (0, Q.jsx)(D, {
          id: `permissionRequest.title`,
          defaultMessage: `Allow ChatGPT to {actions}?`,
          description: `Title asking whether to grant requested permissions`,
          values: { actions: s },
        })),
        (t[10] = s),
        (t[11] = l)),
    l
  );
}
function ur({ actor: e, detail: t }) {
  if (t.kind === `network`)
    return e == null
      ? (0, Q.jsx)(D, {
          id: `permissionRequest.title.network.chatgpt`,
          defaultMessage: `Allow ChatGPT to connect to the internet?`,
          description: `Title asking whether ChatGPT may connect to the internet`,
        })
      : (0, Q.jsx)(D, {
          id: `permissionRequest.title.network.actor`,
          defaultMessage: `Allow {actor} to connect to the internet?`,
          description: `Title asking whether a child agent may connect to the internet`,
          values: { actor: e },
        });
  let n = (0, Q.jsx)(nr, { paths: t.paths }, `paths`);
  switch (t.access) {
    case `read`:
      return e == null
        ? (0, Q.jsx)(D, {
            id: `permissionRequest.title.view.chatgpt`,
            defaultMessage: `Allow ChatGPT to view the contents of {paths}?`,
            description: `Title asking whether ChatGPT may view requested paths`,
            values: { paths: n },
          })
        : (0, Q.jsx)(D, {
            id: `permissionRequest.title.view.actor`,
            defaultMessage: `Allow {actor} to view the contents of {paths}?`,
            description: `Title asking whether a child agent may view requested paths`,
            values: { actor: e, paths: n },
          });
    case `write`:
      return e == null
        ? (0, Q.jsx)(D, {
            id: `permissionRequest.title.edit.chatgpt`,
            defaultMessage: `Allow ChatGPT to edit the contents of {paths}?`,
            description: `Title asking whether ChatGPT may edit requested paths`,
            values: { paths: n },
          })
        : (0, Q.jsx)(D, {
            id: `permissionRequest.title.edit.actor`,
            defaultMessage: `Allow {actor} to edit the contents of {paths}?`,
            description: `Title asking whether a child agent may edit requested paths`,
            values: { actor: e, paths: n },
          });
    case `readWrite`:
      return e == null
        ? (0, Q.jsx)(D, {
            id: `permissionRequest.title.viewAndEdit.chatgpt`,
            defaultMessage: `Allow ChatGPT to view and edit the contents of {paths}?`,
            description: `Title asking whether ChatGPT may view and edit requested paths`,
            values: { paths: n },
          })
        : (0, Q.jsx)(D, {
            id: `permissionRequest.title.viewAndEdit.actor`,
            defaultMessage: `Allow {actor} to view and edit the contents of {paths}?`,
            description: `Title asking whether a child agent may view and edit requested paths`,
            values: { actor: e, paths: n },
          });
  }
}
function dr(e) {
  let t = JSON.stringify(e);
  if (e.kind === `network`)
    return (0, Q.jsx)(
      D,
      {
        id: `permissionRequest.action.network`,
        defaultMessage: `connect to the internet`,
        description: `Standalone action describing permission to connect to the internet`,
      },
      t,
    );
  let n = (0, Q.jsx)(nr, { paths: e.paths }, `paths`);
  switch (e.access) {
    case `read`:
      return (0, Q.jsx)(
        D,
        {
          id: `permissionRequest.action.view`,
          defaultMessage: `view the contents of {paths}`,
          description: `Standalone action describing permission to view requested paths`,
          values: { paths: n },
        },
        t,
      );
    case `write`:
      return (0, Q.jsx)(
        D,
        {
          id: `permissionRequest.action.edit`,
          defaultMessage: `edit the contents of {paths}`,
          description: `Standalone action describing permission to edit requested paths`,
          values: { paths: n },
        },
        t,
      );
    case `readWrite`:
      return (0, Q.jsx)(
        D,
        {
          id: `permissionRequest.action.viewAndEdit`,
          defaultMessage: `view and edit the contents of {paths}`,
          description: `Standalone action describing permission to view and edit requested paths`,
          values: { paths: n },
        },
        t,
      );
  }
}
var fr, pr, Q;
function mr() {
  return (mr = e(() => {
    ((fr = Ae()),
      T(),
      pe(),
      (pr = ce()),
      k(),
      G(),
      tr(),
      yn(),
      ae(),
      S(),
      Ce(),
      y(),
      or(),
      Yt(),
      ut(),
      dt(),
      et(),
      (Q = Y()));
  }))();
}
async function hr(e, t, n, r, i) {
  let a = B(e, t),
    o = await a.getDynamicToolRequest(n, r);
  if (o == null) return !1;
  let s = gr(e, o, i);
  return s != null && a.replyWithDynamicToolResponse(n, r, s);
}
function gr(e, t, n) {
  let r = a.safeParse(t.arguments);
  if (t.tool !== `setup_codex_step` || !r.success || r.data.step !== n.step)
    return null;
  let { event: i, result: o } = _r(n);
  return (e != null && en(e, vr[i.phase], yr[i.action]), L(o));
}
function _r(e) {
  switch (e.step) {
    case `role`:
      return {
        event: {
          phase: `role_picker`,
          action: e.action === `submit` ? `completed` : e.action,
        },
        result: { action: e.action, selectedRoles: e.selectedRoles },
      };
    case `task`:
      return {
        event: {
          phase: `task_picker`,
          action: e.action === `submit` ? `completed` : e.action,
        },
        result: { action: e.action, answers: e.answers },
      };
  }
}
var vr, yr;
function br() {
  return (br = e(() => {
    (T(),
      d(),
      G(),
      tn(),
      (vr = {
        role_picker: g.CODEX_ONBOARDING_WIZARD_PHASE_ROLE_PICKER,
        task_picker: g.CODEX_ONBOARDING_WIZARD_PHASE_TASK_PICKER,
      }),
      (yr = {
        completed: W.CODEX_ONBOARDING_WIZARD_ACTION_COMPLETED,
        skip: W.CODEX_ONBOARDING_WIZARD_ACTION_SKIPPED,
        dismiss: W.CODEX_ONBOARDING_WIZARD_ACTION_DISMISSED,
      }));
  }))();
}
function xr(e, t) {
  let n = (0, Sr.c)(5),
    r = t === void 0 || t,
    i = Se(ee),
    a = (0, Cr.useRef)(null),
    o,
    s;
  (n[0] !== r || n[1] !== e || n[2] !== i
    ? ((o = () => {
        r &&
          a.current !== e &&
          ((a.current = e), en(i, e, W.CODEX_ONBOARDING_WIZARD_ACTION_VIEWED));
      }),
      (s = [r, e, i]),
      (n[0] = r),
      (n[1] = e),
      (n[2] = i),
      (n[3] = o),
      (n[4] = s))
    : ((o = n[3]), (s = n[4])),
    (0, Cr.useEffect)(o, s));
}
var Sr, Cr;
function wr() {
  return (wr = e(() => {
    ((Sr = Ae()), T(), pe(), (Cr = ce()), tn(), S());
  }))();
}
function Tr(e) {
  let t = (0, Dr.c)(20),
    { conversationId: n, hostId: r, pendingRequest: i } = e,
    a = Se(ee),
    o = te(),
    [s] = (0, Or.useState)(Je),
    c;
  t[0] === o
    ? (c = t[1])
    : ((c = (e) => ({ label: o.formatMessage(bt[e]), role: e })),
      (t[0] = o),
      (t[1] = c));
  let l = s.map(c);
  xr(g.CODEX_ONBOARDING_WIZARD_PHASE_ROLE_PICKER);
  let u = Gn,
    d;
  t[2] === o
    ? (d = t[3])
    : ((d = o.formatMessage({
        id: `setupCodexRolePicker.title`,
        defaultMessage: `What type of work do you do?`,
        description: `Title for the Codex setup role picker`,
      })),
      (t[2] = o),
      (t[3] = d));
  let f = l.map(Er),
    p;
  t[4] === o
    ? (p = t[5])
    : ((p = o.formatMessage({
        id: `setupCodexRolePicker.continue`,
        defaultMessage: `Continue`,
        description: `Continue button label for the Codex setup role picker`,
      })),
      (t[4] = o),
      (t[5] = p));
  let m;
  t[6] !== d || t[7] !== f || t[8] !== p
    ? ((m = {
        question: d,
        options: f,
        allowMultiple: !0,
        submitLabel: p,
        skipLabel: null,
      }),
      (t[6] = d),
      (t[7] = f),
      (t[8] = p),
      (t[9] = m))
    : (m = t[9]);
  let h;
  t[10] !== n ||
  t[11] !== r ||
  t[12] !== l ||
  t[13] !== i.requestId ||
  t[14] !== a
    ? ((h = (e) => {
        let t = e.selectedOptions.flatMap((e) =>
          l.flatMap((t) => {
            let { label: n, role: r } = t;
            return n === e ? [r] : [];
          }),
        );
        (e.action === `submit` && ct(a, t),
          hr(a, r, n, i.requestId, {
            step: `role`,
            action: e.action,
            selectedRoles: e.action === `submit` ? t : [],
          }));
      }),
      (t[10] = n),
      (t[11] = r),
      (t[12] = l),
      (t[13] = i.requestId),
      (t[14] = a),
      (t[15] = h))
    : (h = t[15]);
  let _;
  return (
    t[16] !== u || t[17] !== m || t[18] !== h
      ? ((_ = (0, kr.jsx)(u, { params: m, showFreeform: !1, onReply: h })),
        (t[16] = u),
        (t[17] = m),
        (t[18] = h),
        (t[19] = _))
      : (_ = t[19]),
    _
  );
}
function Er(e) {
  let { label: t } = e;
  return { label: t };
}
var Dr, Or, kr;
function Ar() {
  return (Ar = e(() => {
    ((Dr = Ae()),
      T(),
      pe(),
      (Or = ce()),
      k(),
      br(),
      kt(),
      S(),
      Jn(),
      wr(),
      (kr = Y()));
  }))();
}
function jr(e) {
  return e === "default" ? `engineering` : e in Ir ? e : `something_else`;
}
function Mr(e) {
  let t = e.length > 0 ? e : [`something_else`];
  return Array.from(new Set(t.map(jr)));
}
function Nr({ roles: e }) {
  return {
    role: jr(e[0] ?? `something_else`),
    suggestionPrompts: Pr({ roles: e, promptsByRole: Ir }),
  };
}
function Pr({ roles: e, promptsByRole: t, limit: n = Fr }) {
  let r = Mr(e).map((e) => t[e]),
    i = r.map(() => 0),
    a = [],
    o = new Set();
  for (let [e, t] of r.entries()) {
    let r = t[i[e]];
    if (((i[e] += 1), r && !o.has(r) && (o.add(r), a.push(r), a.length >= n)))
      return a;
  }
  for (; a.length < n; ) {
    let e = !1;
    for (let t = 0; t < r.length; t += 1) {
      let s = r[t][i[t]];
      if (
        ((i[t] += 1),
        s && !o.has(s) && (o.add(s), a.push(s), (e = !0), a.length >= n))
      )
        break;
    }
    if (!e) break;
  }
  return a;
}
var Fr, Ir;
function Lr() {
  return (Lr = e(() => {
    (k(),
      (Fr = 3),
      (Ir = {
        engineering: [
          {
            appIds: [`github`, `linear`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.engineering.debugIssue.title`,
              defaultMessage: `Debug an issue`,
              description: `Short home prompt title for engineering role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.engineering.debugIssue.prompt`,
              defaultMessage: `Use GitHub, Linear, or my uploaded logs/code to investigate a bug, PR, build failure, or issue I choose. If missing, ask what to inspect. Identify likely root cause, fix path, and tests.`,
              description: `Long home prompt for engineering issue debugging`,
            }),
          },
          {
            appIds: [`github`, `linear`, `file-word-document`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.engineering.planImplementation.title`,
              defaultMessage: `Plan implementation`,
              description: `Short home prompt title for engineering role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.engineering.planImplementation.prompt`,
              defaultMessage: `Use GitHub, Linear, or my uploaded spec to plan implementation for a feature or bug. If I have not named one, ask me which issue. Include likely files, edge cases, and test plan.`,
              description: `Long home prompt for engineering implementation planning`,
            }),
          },
          {
            appIds: [`github`, `file-word-document`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.engineering.reviewPr.title`,
              defaultMessage: `Review a PR`,
              description: `Short home prompt title for engineering role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.engineering.reviewPr.prompt`,
              defaultMessage: `Use GitHub or an uploaded diff to review a specific PR. If no PR is provided, ask which PR to review. Check correctness, risk, edge cases, missing tests, and alignment with the issue or spec.`,
              description: `Long home prompt for engineering PR review`,
            }),
          },
        ],
        product_management: [
          {
            appIds: [`file-word-document`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.product.reviewPrd.title`,
              defaultMessage: `Review a PRD`,
              description: `Short home prompt title for product management role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.product.reviewPrd.prompt`,
              defaultMessage: `If I uploaded or attached a PRD, use that first. Otherwise ask me which PRD, feature, or product area to review. Critique it for unclear requirements, missing metrics, risks, open questions, and next decisions.`,
              description: `Long home prompt for product PRD review`,
            }),
          },
          {
            appIds: [`linear`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.product.prepLaunch.title`,
              defaultMessage: `Prep a launch`,
              description: `Short home prompt title for product management role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.product.prepLaunch.prompt`,
              defaultMessage: `Use Linear or my uploaded context to prep a launch-readiness brief. If I have not named the launch, ask me which one. Summarize blockers, owners, risks, unresolved decisions, and next actions.`,
              description: `Long home prompt for product launch prep`,
            }),
          },
          {
            appIds: [`gmail`, `slack`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.product.summarizeStakeholderAsks.title`,
              defaultMessage: `Summarize stakeholder asks`,
              description: `Short home prompt title for product management role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.product.summarizeStakeholderAsks.prompt`,
              defaultMessage: `Use Gmail, Slack, or my uploaded notes to summarize stakeholder asks on a product topic I choose. If missing, ask for the topic. Group asks by theme and recommend what to do next.`,
              description: `Long home prompt for product stakeholder asks`,
            }),
          },
        ],
        finance: [
          {
            appIds: [`google-calendar`, `google-drive`, `gmail`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.finance.prepReview.title`,
              defaultMessage: `Prep a finance review`,
              description: `Short home prompt title for finance role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.finance.prepReview.prompt`,
              defaultMessage: `Use Google Calendar, Google Drive, Gmail, or my uploaded docs to prep for a finance review, budget, forecast, close item, or model I choose. If missing, ask which topic. Summarize key numbers, risks, decisions, and likely questions.`,
              description: `Long home prompt for finance review prep`,
            }),
          },
          {
            appIds: [`gmail`, `slack`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.finance.triageAsks.title`,
              defaultMessage: `Triage finance asks`,
              description: `Short home prompt title for finance role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.finance.triageAsks.prompt`,
              defaultMessage: `Use Gmail, Slack, or my uploaded notes to find finance asks for a topic I choose. Create a tracker with requester, ask, amount if mentioned, deadline, status, missing info, and next step.`,
              description: `Long home prompt for finance ask triage`,
            }),
          },
          {
            appIds: [`google-drive`, `file-spreadsheet`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.finance.reviewModel.title`,
              defaultMessage: `Review a model`,
              description: `Short home prompt title for finance role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.finance.reviewModel.prompt`,
              defaultMessage: `Use Google Drive or my uploaded spreadsheet/model to review a forecast, budget, close package, or results file. Summarize what changed, what looks off, follow-ups, and a leadership-ready narrative.`,
              description: `Long home prompt for finance model review`,
            }),
          },
        ],
        marketing: [
          {
            appIds: [`file-word-document`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.marketing.reviewBrief.title`,
              defaultMessage: `Review a campaign brief`,
              description: `Short home prompt title for marketing role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.marketing.reviewBrief.prompt`,
              defaultMessage: `If I uploaded or attached a campaign brief, use that first. Otherwise ask me which campaign, launch, audience, or message to review. Summarize positioning, gaps, risks, open questions, and next assets needed.`,
              description: `Long home prompt for marketing campaign brief review`,
            }),
          },
          {
            appIds: [`slack`, `gmail`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.marketing.feedbackDirection.title`,
              defaultMessage: `Turn feedback into direction`,
              description: `Short home prompt title for marketing role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.marketing.feedbackDirection.prompt`,
              defaultMessage: `Use Slack, Gmail, or my uploaded feedback to analyze campaign feedback for a topic I choose. Separate signal from noise, identify repeated concerns, and recommend messaging changes.`,
              description: `Long home prompt for marketing feedback synthesis`,
            }),
          },
          {
            appIds: [`google-drive`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.marketing.assetConcepts.title`,
              defaultMessage: `Draft asset concepts`,
              description: `Short home prompt title for marketing role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.marketing.assetConcepts.prompt`,
              defaultMessage: `Use Google Drive or my uploaded brief to create 3 asset concepts for a campaign or audience I choose. Include audience, message, visual direction, headline copy, and channel fit.`,
              description: `Long home prompt for marketing asset concepts`,
            }),
          },
        ],
        sales: [
          {
            appIds: [`google-calendar`, `gmail`, `google-drive`, `slack`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.sales.prepCustomerMeeting.title`,
              defaultMessage: `Prep a customer meeting`,
              description: `Short home prompt title for sales role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.sales.prepCustomerMeeting.prompt`,
              defaultMessage: `Use Google Calendar, Gmail, Google Drive, Slack, or my uploaded account notes to prep for a customer meeting I choose. If missing, ask which account. Give me context, buyer priorities, talk track, objections, risks, and next steps.`,
              description: `Long home prompt for sales meeting prep`,
            }),
          },
          {
            appIds: [`gmail`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.sales.draftFollowUp.title`,
              defaultMessage: `Draft a follow-up`,
              description: `Short home prompt title for sales role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.sales.draftFollowUp.prompt`,
              defaultMessage: `Use Gmail or my uploaded meeting notes to draft a follow-up for an account or prospect I choose. Summarize context, infer buyer priorities, identify missing info, and write the follow-up.`,
              description: `Long home prompt for sales follow-up drafting`,
            }),
          },
          {
            appIds: [`slack`, `gmail`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.sales.inspectDealRisk.title`,
              defaultMessage: `Inspect deal risk`,
              description: `Short home prompt title for sales role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.sales.inspectDealRisk.prompt`,
              defaultMessage: `Use Slack, Gmail, or my uploaded notes to inspect a deal, account, or territory I choose. Create a risk table with latest signal, risk, owner, next action, and suggested message.`,
              description: `Long home prompt for sales deal risk inspection`,
            }),
          },
        ],
        operations: [
          {
            appIds: [`google-calendar`, `google-drive`, `slack`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.strategy.prepOperatingReview.title`,
              defaultMessage: `Prep an operating review`,
              description: `Short home prompt title for strategy and operations role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.strategy.prepOperatingReview.prompt`,
              defaultMessage: `Use Google Calendar, Google Drive, Slack, or my uploaded docs to prep an operating review for an initiative I choose. If missing, ask which initiative. Summarize goals, blockers, owners, decisions needed, escalation points, and next steps.`,
              description: `Long home prompt for strategy and operations review prep`,
            }),
          },
          {
            appIds: [`google-drive`, `slack`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.strategy.mapDependencies.title`,
              defaultMessage: `Map dependencies`,
              description: `Short home prompt title for strategy and operations role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.strategy.mapDependencies.prompt`,
              defaultMessage: `Use Google Drive, Slack, or my uploaded project plan to map dependencies for a workstream I choose. Include owner, status, risk, dependency, decision needed, and recommended next action.`,
              description: `Long home prompt for strategy dependency mapping`,
            }),
          },
          {
            appIds: [`gmail`, `slack`, `google-calendar`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.strategy.prioritizeStakeholderAsks.title`,
              defaultMessage: `Prioritize stakeholder asks`,
              description: `Short home prompt title for strategy and operations role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.strategy.prioritizeStakeholderAsks.prompt`,
              defaultMessage: `Use Gmail, Slack, Google Calendar, or my uploaded notes to summarize stakeholder asks for an initiative I choose. Prioritize them by urgency, impact, and deadline, then suggest responses.`,
              description: `Long home prompt for strategy stakeholder ask prioritization`,
            }),
          },
        ],
        people_hr: [
          {
            appIds: [`google-calendar`, `google-drive`, `slack`, `gmail`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.prepOperatingReview.title`,
              defaultMessage: `Prep an operating review`,
              description: `Short home prompt title for people and HR role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.prepOperatingReview.prompt`,
              defaultMessage: `Use Google Calendar, Google Drive, Slack, Gmail, and my uploaded docs where available to prep an operating review for an initiative I choose. If missing, ask which initiative. Summarize goals, blockers, owners, decisions needed, escalation points, and next steps.`,
              description: `Long home prompt for people and HR operating review prep`,
            }),
          },
          {
            appIds: [`gmail`, `slack`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.triagePartnerAsks.title`,
              defaultMessage: `Triage cross-functional partner asks`,
              description: `Short home prompt title for people and HR role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.triagePartnerAsks.prompt`,
              defaultMessage: `Use Gmail, Slack, or Teams, or my uploaded notes to find cross-functional team or partner asks for a topic I choose. Create a tracker with requester, ask, amount if mentioned, deadline, status, missing info, and next step.`,
              description: `Long home prompt for people and HR partner ask triage`,
            }),
          },
          {
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.structureProblem.title`,
              defaultMessage: `Structure a messy business problem`,
              description: `Short home prompt title for people and HR role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.peopleHr.structureProblem.prompt`,
              defaultMessage: `Use problem structuring to turn an ambiguous business question I choose into a clear decision frame. Identify the core question, sub-questions, assumptions, evidence needed, stakeholders, and recommended workplan.`,
              description: `Long home prompt for people and HR problem structuring`,
            }),
          },
        ],
        legal: [
          {
            appIds: [`google-calendar`, `google-drive`, `slack`, `gmail`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.legal.prepOperatingReview.title`,
              defaultMessage: `Prep an operating review`,
              description: `Short home prompt title for legal role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.legal.prepOperatingReview.prompt`,
              defaultMessage: `Use Google Calendar, Google Drive, Slack, Gmail, and my uploaded docs where available to prep an operating review for an initiative I choose. If missing, ask which initiative. Summarize goals, blockers, owners, decisions needed, escalation points, and next steps.`,
              description: `Long home prompt for legal operating review prep`,
            }),
          },
          {
            appIds: [`google-drive`, `slack`, `gmail`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.legal.draftLeadershipMemo.title`,
              defaultMessage: `Draft a leadership memo`,
              description: `Short home prompt title for legal role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.legal.draftLeadershipMemo.prompt`,
              defaultMessage: `Use available docs, Slack context, Gmail, and uploaded notes to draft a crisp leadership memo on a topic I choose. Include the situation, decision needed, evidence, options, risks, and recommended next step.`,
              description: `Long home prompt for legal leadership memo drafting`,
            }),
          },
          {
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.legal.structureProblem.title`,
              defaultMessage: `Structure a messy business problem`,
              description: `Short home prompt title for legal role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.legal.structureProblem.prompt`,
              defaultMessage: `Use problem structuring to turn an ambiguous business question I choose into a clear decision frame. Identify the core question, sub-questions, assumptions, evidence needed, stakeholders, and recommended workplan.`,
              description: `Long home prompt for legal problem structuring`,
            }),
          },
        ],
        data_science: [
          {
            appIds: [`google-drive`, `slack`, `github`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.dataScience.investigateMetric.title`,
              defaultMessage: `Investigate a metric`,
              description: `Short home prompt title for data science role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.dataScience.investigateMetric.prompt`,
              defaultMessage: `Use Google Drive, Slack, GitHub, or my uploaded data/readout to investigate a metric, experiment, or dashboard I choose. If missing, ask which one. Summarize the business question, evidence, caveats, likely drivers, and next analysis.`,
              description: `Long home prompt for data science metric investigation`,
            }),
          },
          {
            appIds: [`github`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.dataScience.reviewNotebook.title`,
              defaultMessage: `Review a notebook`,
              description: `Short home prompt title for data science role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.dataScience.reviewNotebook.prompt`,
              defaultMessage: `Use GitHub or my uploaded notebook/code to review a notebook, model, pipeline, or data issue. Explain what changed, why it matters, what could break, and how to validate it.`,
              description: `Long home prompt for data science notebook review`,
            }),
          },
          {
            appIds: [`gmail`, `slack`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.dataScience.triageRequests.title`,
              defaultMessage: `Triage analysis requests`,
              description: `Short home prompt title for data science role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.dataScience.triageRequests.prompt`,
              defaultMessage: `Use Gmail, Slack, or my uploaded notes to triage data science requests for an area I choose. Rank them by business impact, urgency, data availability, ambiguity, and recommended priority.`,
              description: `Long home prompt for data science analysis request triage`,
            }),
          },
        ],
        design: [
          {
            appIds: [`figma`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.design.critiqueDesign.title`,
              defaultMessage: `Critique a design`,
              description: `Short home prompt title for design role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.design.critiqueDesign.prompt`,
              defaultMessage: `Use Figma or my uploaded screenshot/prototype to critique a design, flow, or screen I choose. Review hierarchy, interaction clarity, accessibility, edge cases, and product goal alignment, then suggest 5 improvements.`,
              description: `Long home prompt for design critique`,
            }),
          },
          {
            appIds: [`slack`, `gmail`, `figma`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.design.synthesizeFeedback.title`,
              defaultMessage: `Synthesize design feedback`,
              description: `Short home prompt title for design role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.design.synthesizeFeedback.prompt`,
              defaultMessage: `Use Slack, Gmail, Figma, or my uploaded feedback to synthesize feedback for a design project I choose. Group themes, identify contradictions, recommend what to accept or push back on, and draft an alignment reply.`,
              description: `Long home prompt for design feedback synthesis`,
            }),
          },
          {
            appIds: [`google-drive`, `figma`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.design.reviewSpec.title`,
              defaultMessage: `Review spec to design`,
              description: `Short home prompt title for design role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.design.reviewSpec.prompt`,
              defaultMessage: `Use Google Drive, Figma, or my uploaded spec/design to compare a product spec with the design. Identify mismatches, missing states, UX risks, and decisions needed before handoff.`,
              description: `Long home prompt for design spec review`,
            }),
          },
        ],
        student: [
          {
            appIds: [`google-calendar`, `gmail`, `google-drive`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.student.studyPlan.title`,
              defaultMessage: `Build a study plan`,
              description: `Short home prompt title for student role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.student.studyPlan.prompt`,
              defaultMessage: `Use Google Calendar, Gmail, Google Drive, or my uploaded syllabus/notes to build a study plan for a class, exam, assignment, or paper I choose. If missing, ask which one. Include deadlines, priorities, and daily next steps.`,
              description: `Long home prompt for student study planning`,
            }),
          },
          {
            appIds: [`github`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.student.debugAssignment.title`,
              defaultMessage: `Debug my assignment`,
              description: `Short home prompt title for student role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.student.debugAssignment.prompt`,
              defaultMessage: `Use GitHub or my uploaded code/course materials to help debug a coding assignment or project. Explain the issue in plain English, suggest a fix path, and list what to test.`,
              description: `Long home prompt for student assignment debugging`,
            }),
          },
          {
            appIds: [`gmail`, `google-drive`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.student.summarizeMaterials.title`,
              defaultMessage: `Summarize class materials`,
              description: `Short home prompt title for student role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.student.summarizeMaterials.prompt`,
              defaultMessage: `Use Gmail, Google Drive, or my uploaded lecture notes/readings to summarize a class topic I choose. Pull out key concepts, deadlines, assignments, and what I should study next.`,
              description: `Long home prompt for student material summary`,
            }),
          },
        ],
        something_else: [
          {
            appIds: [`slack`, `gmail`, `google-drive`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.other.summarizeUpdates.title`,
              defaultMessage: `Summarize updates`,
              description: `Short home prompt title for other role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.other.summarizeUpdates.prompt`,
              defaultMessage: `Summarize updates across Slack, Gmail, and docs, then draft a to-do list for me`,
              description: `Long home prompt for summarizing updates`,
            }),
          },
          {
            appIds: [`gmail`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.other.draftFollowUps.title`,
              defaultMessage: `Draft follow-ups`,
              description: `Short home prompt title for other role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.other.draftFollowUps.prompt`,
              defaultMessage: `Review recent unread Gmail messages and draft personalized follow-ups`,
              description: `Long home prompt for drafting follow-ups`,
            }),
          },
          {
            appIds: [`google-calendar`, `gmail`, `google-drive`, `slack`],
            titleMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.other.prepMeetings.title`,
              defaultMessage: `Prep for meetings`,
              description: `Short home prompt title for other role onboarding`,
            }),
            promptMessage: m({
              id: `electron.onboarding.welcomeV2.roleCopy.other.prepMeetings.prompt`,
              defaultMessage: `Prep me for today's meetings using Google Calendar, Gmail, Google Drive, and Slack: context, agenda items, and key decisions`,
              description: `Long home prompt for meeting prep`,
            }),
          },
        ],
      }));
  }))();
}
function Rr(e) {
  let t = (0, Br.c)(23),
    { conversationId: n, hostId: r, pendingRequest: i } = e,
    a = Se(ee),
    o = te(),
    { roles: s } = Re(ft) ?? We,
    c;
  t[0] !== n || t[1] !== r || t[2] !== i.requestId || t[3] !== a
    ? ((c = (e, t) => {
        let o = zr(t === void 0 ? [] : t);
        hr(a, r, n, i.requestId, {
          step: `task`,
          action: e,
          answers: o == null ? {} : { first_task: { answers: [o] } },
        });
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i.requestId),
      (t[3] = a),
      (t[4] = c))
    : (c = t[4]);
  let l = c;
  xr(g.CODEX_ONBOARDING_WIZARD_PHASE_TASK_PICKER);
  let u, d;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Vr.jsx)(D, {
        id: `setupCodexTaskPicker.title`,
        defaultMessage: `First task`,
        description: `Title for the Codex setup first-task picker`,
      })),
      (d = (0, Vr.jsx)(D, {
        id: `setupCodexTaskPicker.question`,
        defaultMessage: `What's something we can knock off your list today?`,
        description: `Question for choosing the first Codex setup task`,
      })),
      (t[5] = u),
      (t[6] = d))
    : ((u = t[5]), (d = t[6]));
  let f;
  if (t[7] !== o || t[8] !== s) {
    let e;
    (t[10] === o
      ? (e = t[11])
      : ((e = (e) => {
          let t = o.formatMessage(e.titleMessage);
          return {
            id: t,
            ariaLabel: t,
            value: (0, Vr.jsx)(D, { ...e.titleMessage }),
            description: (0, Vr.jsx)(D, { ...e.promptMessage }),
          };
        }),
        (t[10] = o),
        (t[11] = e)),
      (f = Nr({ roles: s }).suggestionPrompts.map(e)),
      (t[7] = o),
      (t[8] = s),
      (t[9] = f));
  } else f = t[9];
  let p;
  t[12] === f
    ? (p = t[13])
    : ((p = [{ question: d, isOther: !0, options: f }]),
      (t[12] = f),
      (t[13] = p));
  let m, h, _;
  t[14] === l
    ? ((m = t[15]), (h = t[16]), (_ = t[17]))
    : ((m = (e) => l(`submit`, e)),
      (h = () => l(`skip`)),
      (_ = () => l(`dismiss`)),
      (t[14] = l),
      (t[15] = m),
      (t[16] = h),
      (t[17] = _));
  let v;
  return (
    t[18] !== p || t[19] !== m || t[20] !== h || t[21] !== _
      ? ((v = (0, Vr.jsx)(Zt, {
          productSurface: `work`,
          mentionContext: null,
          header: u,
          questionAndOptions: p,
          onSubmit: m,
          onSkip: h,
          onEscapeDismiss: _,
        })),
        (t[18] = p),
        (t[19] = m),
        (t[20] = h),
        (t[21] = _),
        (t[22] = v))
      : (v = t[22]),
    v
  );
}
function zr(e) {
  let t = e.at(0);
  if (t == null) return null;
  if (t.selectedOptionId != null) return t.selectedOptionId;
  if (t.freeformText == null) return null;
  let n = t.freeformText.trim();
  return n.length === 0 ? null : n;
}
var Br, Vr;
function Hr() {
  return (Hr = e(() => {
    ((Br = Ae()),
      T(),
      pe(),
      k(),
      br(),
      Xe(),
      Lr(),
      S(),
      Qt(),
      wr(),
      (Vr = Y()));
  }))();
}
function Ur(e) {
  let t = (0, ni.c)(44),
    {
      approvalQuestionActor: n,
      conversationId: r,
      cwd: i,
      hostId: a,
      pendingRequest: o,
      onSubmitLocalFollowup: s,
    } = e,
    c = J(Ge, r);
  switch (o.type) {
    case `userInput`: {
      if (c && o.environmentInput != null) {
        let e;
        return (
          t[0] !== r || t[1] !== a || t[2] !== o
            ? ((e = (0, $.jsx)(Nn, {
                conversationId: r,
                hostId: a,
                pendingRequest: o,
              })),
              (t[0] = r),
              (t[1] = a),
              (t[2] = o),
              (t[3] = e))
            : (e = t[3]),
          e
        );
      }
      let e = o.isOnboardingDynamicInput === !0 ? null : i,
        n = o.isOnboardingDynamicInput === !0,
        s;
      return (
        t[4] !== r ||
        t[5] !== a ||
        t[6] !== o.isOnboardingDynamicInput ||
        t[7] !== o.item ||
        t[8] !== e ||
        t[9] !== n
          ? ((s = (0, $.jsx)(Gr, {
              conversationId: r,
              cwd: e,
              hostId: a,
              request: o.item,
              forceOtherOption: n,
              replyWithEmptyResponseOnDismiss: o.isOnboardingDynamicInput,
            })),
            (t[4] = r),
            (t[5] = a),
            (t[6] = o.isOnboardingDynamicInput),
            (t[7] = o.item),
            (t[8] = e),
            (t[9] = n),
            (t[10] = s))
          : (s = t[10]),
        s
      );
    }
    case `optionPicker`: {
      let e;
      return (
        t[11] !== r || t[12] !== a || t[13] !== o
          ? ((e = (0, $.jsx)(Wn, {
              conversationId: r,
              hostId: a,
              pendingRequest: o,
            })),
            (t[11] = r),
            (t[12] = a),
            (t[13] = o),
            (t[14] = e))
          : (e = t[14]),
        e
      );
    }
    case `setupCodexStep`:
      switch (o.step) {
        case `role`: {
          let e;
          t[15] === o
            ? (e = t[16])
            : ((e = { ...o, step: `role` }), (t[15] = o), (t[16] = e));
          let n;
          return (
            t[17] !== r || t[18] !== a || t[19] !== e
              ? ((n = (0, $.jsx)(Tr, {
                  conversationId: r,
                  hostId: a,
                  pendingRequest: e,
                })),
                (t[17] = r),
                (t[18] = a),
                (t[19] = e),
                (t[20] = n))
              : (n = t[20]),
            n
          );
        }
        case `task`: {
          let e;
          return (
            t[21] !== r || t[22] !== a || t[23] !== o
              ? ((e = (0, $.jsx)(Rr, {
                  conversationId: r,
                  hostId: a,
                  pendingRequest: o,
                })),
                (t[21] = r),
                (t[22] = a),
                (t[23] = o),
                (t[24] = e))
              : (e = t[24]),
            e
          );
        }
      }
    case `approval`: {
      let e;
      return (
        t[25] !== n || t[26] !== r || t[27] !== a || t[28] !== o.item
          ? ((e = (0, $.jsx)(qr, {
              actor: n,
              conversationId: r,
              hostId: a,
              item: o.item,
            })),
            (t[25] = n),
            (t[26] = r),
            (t[27] = a),
            (t[28] = o.item),
            (t[29] = e))
          : (e = t[29]),
        e
      );
    }
    case `mcpServerElicitation`: {
      let e;
      return (
        t[30] !== r || t[31] !== a || t[32] !== o
          ? ((e = (0, $.jsx)(on, {
              conversationId: r,
              hostId: a,
              pendingRequest: o,
            })),
            (t[30] = r),
            (t[31] = a),
            (t[32] = o),
            (t[33] = e))
          : (e = t[33]),
        e
      );
    }
    case `permissionRequest`: {
      let e;
      return (
        t[34] !== n || t[35] !== r || t[36] !== a || t[37] !== o.item
          ? ((e = (0, $.jsx)(sr, {
              actor: n,
              conversationId: r,
              hostId: a,
              pendingRequest: o.item,
            })),
            (t[34] = n),
            (t[35] = r),
            (t[36] = a),
            (t[37] = o.item),
            (t[38] = e))
          : (e = t[38]),
        e
      );
    }
    case `implementPlan`: {
      let e;
      return (
        t[39] !== r || t[40] !== a || t[41] !== s || t[42] !== o
          ? ((e = (0, $.jsx)(Wr, {
              conversationId: r,
              hostId: a,
              pendingRequest: o,
              onSubmitLocalFollowup: s,
            })),
            (t[39] = r),
            (t[40] = a),
            (t[41] = s),
            (t[42] = o),
            (t[43] = e))
          : (e = t[43]),
        e
      );
    }
  }
}
function Wr(e) {
  let t = (0, ni.c)(43),
    {
      conversationId: n,
      hostId: i,
      pendingRequest: a,
      onSubmitLocalFollowup: o,
    } = e,
    s = Se(ee),
    { getModeForSelection: c, setSelectedMode: l } = Ft(n),
    u = te(),
    d = (0, ri.useRef)(!1),
    f;
  t[0] !== n ||
  t[1] !== c ||
  t[2] !== i ||
  t[3] !== o ||
  t[4] !== a.turnId ||
  t[5] !== s ||
  t[6] !== l
    ? ((f = (e) => {
        (B(s, i).removePlanImplementationRequest(n, a.turnId),
          l(`default`),
          o(`${rn}\n${e}`, `plan_implementation`, c(`default`)));
      }),
      (t[0] = n),
      (t[1] = c),
      (t[2] = i),
      (t[3] = o),
      (t[4] = a.turnId),
      (t[5] = s),
      (t[6] = l),
      (t[7] = f))
    : (f = t[7]);
  let p = f,
    m;
  t[8] !== n ||
  t[9] !== i ||
  t[10] !== u ||
  t[11] !== a.planContent ||
  t[12] !== a.turnId ||
  t[13] !== s ||
  t[14] !== p
    ? ((m = () => {
        let e = s.get(dn, `${i}:${n}:${a.turnId}`);
        if (e == null) {
          p(a.planContent);
          return;
        }
        ((d.current = !0),
          xn({ hostId: i, path: e.path, save: e.save })
            .then(p)
            .catch((e) => {
              (be.warning(`Failed to implement edited plan`, {
                safe: { conversationId: n },
                sensitive: { error: e },
              }),
                s.get(ie).danger(
                  u.formatMessage({
                    id: `implementPlanRequest.editedPlanError`,
                    defaultMessage: `Could not use the edited plan — try again`,
                    description: `Error shown when saving or loading an edited plan before implementation fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `implementPlanRequest.editedPlanError`,
                    },
                  },
                ));
            })
            .finally(() => {
              d.current = !1;
            }));
      }),
      (t[8] = n),
      (t[9] = i),
      (t[10] = u),
      (t[11] = a.planContent),
      (t[12] = a.turnId),
      (t[13] = s),
      (t[14] = p),
      (t[15] = m))
    : (m = t[15]);
  let h = m,
    g;
  t[16] !== n ||
  t[17] !== i ||
  t[18] !== h ||
  t[19] !== o ||
  t[20] !== a.turnId ||
  t[21] !== s
    ? ((g = (e) => {
        let t = e[0],
          c = t?.freeformText?.trim(),
          l = t?.selectedOptionId === ii;
        if (!(l && d.current)) {
          if (
            (r(s, je, {
              kind: `implement_plan`,
              questionCount: 1,
              optionSelectionCount: +!!l,
              freeformResponseCount: +(!l && c != null && c.length > 0),
              collaborationMode: `plan`,
              choice: l
                ? Ee.CODEX_REQUEST_INPUT_CHOICE_IMPLEMENT_PLAN
                : c != null && c.length > 0
                  ? Ee.CODEX_REQUEST_INPUT_CHOICE_FREEFORM_FEEDBACK
                  : void 0,
            }),
            l)
          ) {
            h();
            return;
          }
          (B(s, i).removePlanImplementationRequest(n, a.turnId),
            c != null && c.length !== 0 && o(c, `plan_feedback`));
        }
      }),
      (t[16] = n),
      (t[17] = i),
      (t[18] = h),
      (t[19] = o),
      (t[20] = a.turnId),
      (t[21] = s),
      (t[22] = g))
    : (g = t[22]);
  let _ = g,
    v;
  t[23] !== n ||
  t[24] !== c ||
  t[25] !== i ||
  t[26] !== u ||
  t[27] !== a.turnId ||
  t[28] !== s
    ? ((v = () => {
        (r(s, oe, { kind: `implement_plan` }),
          B(s, i)
            .updateThreadSettingsForNextTurn(n, {
              collaborationMode: c(`default`),
            })
            .then(() => B(s, i).removePlanImplementationRequest(n, a.turnId))
            .catch((e) => {
              (be.error(`Failed to dismiss completed plan`, {
                safe: { conversationId: n },
                sensitive: { error: e },
              }),
                s.get(ie).danger(
                  u.formatMessage({
                    id: `implementPlanRequest.dismissError`,
                    defaultMessage: `Could not dismiss plan — try again`,
                    description: `Toast shown when dismissing a completed plan fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `implementPlanRequest.dismissError`,
                    },
                  },
                ));
            }));
      }),
      (t[23] = n),
      (t[24] = c),
      (t[25] = i),
      (t[26] = u),
      (t[27] = a.turnId),
      (t[28] = s),
      (t[29] = v))
    : (v = t[29]);
  let y = v,
    b;
  t[30] === u
    ? (b = t[31])
    : ((b = u.formatMessage({
        id: `implementPlanRequest.prompt`,
        defaultMessage: `Implement this plan?`,
        description: `Prompt shown when approving execution of a completed plan`,
      })),
      (t[30] = u),
      (t[31] = b));
  let x;
  t[32] === u
    ? (x = t[33])
    : ((x = u.formatMessage({
        id: `implementPlanRequest.option.implement`,
        defaultMessage: `Yes, implement this plan`,
        description: `Option label to implement the plan immediately`,
      })),
      (t[32] = u),
      (t[33] = x));
  let S;
  t[34] === x
    ? (S = t[35])
    : ((S = [{ id: ii, value: x }]), (t[34] = x), (t[35] = S));
  let C;
  t[36] !== b || t[37] !== S
    ? ((C = [{ question: b, isOther: !0, options: S }]),
      (t[36] = b),
      (t[37] = S),
      (t[38] = C))
    : (C = t[38]);
  let w;
  return (
    t[39] !== y || t[40] !== _ || t[41] !== C
      ? ((w = (0, $.jsx)(Zt, {
          productSurface: `work`,
          isImmediateResponse: !0,
          isPlanMode: !0,
          mentionContext: null,
          questionAndOptions: C,
          onSubmit: _,
          onEscapeDismiss: y,
        })),
        (t[39] = y),
        (t[40] = _),
        (t[41] = C),
        (t[42] = w))
      : (w = t[42]),
    w
  );
}
function Gr(e) {
  let t = (0, ni.c)(54),
    {
      conversationId: n,
      cwd: a,
      forceOtherOption: o,
      hostId: s,
      request: c,
      replyWithEmptyResponseOnDismiss: l,
    } = e,
    u = o !== void 0 && o,
    d = l !== void 0 && l,
    f = Se(ee),
    { activeMode: p } = Ft(n),
    m = p.mode === `plan`,
    h = te(),
    g = ht(s, n, c.requestId),
    _ = Re(_t).get(g),
    v;
  t[0] !== n || t[1] !== s
    ? ((v = { conversationId: n, hostId: s }),
      (t[0] = n),
      (t[1] = s),
      (t[2] = v))
    : (v = t[2]);
  let y = J(Ot, v),
    b = y?.requestId === c.requestId ? y : null,
    x = b?.resolutionState.status === `scheduled` ? b.resolutionState : null;
  if (c.questions.length === 0) return null;
  let S;
  if (t[3] !== u || t[4] !== c.questions) {
    let e;
    (t[6] === u
      ? (e = t[7])
      : ((e = (e) => ({
          question: e.question,
          isSecret: e.isSecret,
          isOther: u || e.isOther,
          options: e.options.map(Kr),
        })),
        (t[6] = u),
        (t[7] = e)),
      (S = c.questions.map(e)),
      (t[3] = u),
      (t[4] = c.questions),
      (t[5] = S));
  } else S = t[5];
  let C = S,
    w;
  t[8] !== p.mode ||
  t[9] !== n ||
  t[10] !== g ||
  t[11] !== s ||
  t[12] !== c.questions ||
  t[13] !== c.requestId ||
  t[14] !== f
    ? ((w = (e) => {
        tt(f, g, c.requestId);
        let {
          response: t,
          optionSelectionCount: i,
          freeformResponseCount: a,
        } = Zr(c.questions, e);
        (r(f, je, {
          kind: `user_input`,
          questionCount: c.questions.length,
          optionSelectionCount: i,
          freeformResponseCount: a,
          collaborationMode: p.mode,
        }),
          B(f, s).replyWithUserInputResponse(n, c.requestId, t));
      }),
      (t[8] = p.mode),
      (t[9] = n),
      (t[10] = g),
      (t[11] = s),
      (t[12] = c.questions),
      (t[13] = c.requestId),
      (t[14] = f),
      (t[15] = w))
    : (w = t[15]);
  let T = w,
    E;
  t[16] !== n ||
  t[17] !== g ||
  t[18] !== s ||
  t[19] !== h ||
  t[20] !== b ||
  t[21] !== d ||
  t[22] !== c.requestId ||
  t[23] !== f
    ? ((E = () => {
        if (
          (tt(f, g, c.requestId),
          r(f, oe, { kind: `user_input` }),
          d || b != null)
        ) {
          B(f, s).replyWithUserInputResponse(n, c.requestId, { answers: {} });
          return;
        }
        qe(f, { conversationId: n, hostId: s, initiatedBy: `user` }).catch(
          () => {
            f.get(ie).danger(h.formatMessage(lt.interruptThreadError), {
              errorAnalytics: {
                toastId: `pendingRequestItemPanel.handleEscapeDismiss.interruptThreadError`,
              },
            });
          },
        );
      }),
      (t[16] = n),
      (t[17] = g),
      (t[18] = s),
      (t[19] = h),
      (t[20] = b),
      (t[21] = d),
      (t[22] = c.requestId),
      (t[23] = f),
      (t[24] = E))
    : (E = t[24]);
  let D = E,
    O;
  t[25] === x
    ? (O = t[26])
    : ((O = x == null ? void 0 : { deadlineMs: x.deadlineMs }),
      (t[25] = x),
      (t[26] = O));
  let k;
  t[27] !== a || t[28] !== s
    ? ((k = a == null ? null : { hostId: s, cwd: a }),
      (t[27] = a),
      (t[28] = s),
      (t[29] = k))
    : (k = t[29]);
  let A;
  t[30] !== u || t[31] !== h
    ? ((A = u
        ? h.formatMessage({
            id: `pendingRequest.onboardingInput.otherPlaceholder`,
            defaultMessage: `Something else`,
            description: `Placeholder for the custom answer option in onboarding input`,
          })
        : void 0),
      (t[30] = u),
      (t[31] = h),
      (t[32] = A))
    : (A = t[32]);
  let j =
      _?.requestId === c.requestId && `answers` in _.draft ? _.draft : void 0,
    M;
  t[33] !== n || t[34] !== g || t[35] !== c.requestId || t[36] !== f
    ? ((M = (e) => {
        ot(f, g, { conversationId: n, draft: e, requestId: c.requestId });
      }),
      (t[33] = n),
      (t[34] = g),
      (t[35] = c.requestId),
      (t[36] = f),
      (t[37] = M))
    : (M = t[37]);
  let N;
  t[38] !== n || t[39] !== s || t[40] !== b || t[41] !== c.requestId
    ? ((N =
        b != null && b.resolutionState.status !== `snoozed`
          ? () => {
              i.requestUserInputAutoResolution.snooze({
                conversationId: n,
                hostId: s,
                requestId: c.requestId,
              });
            }
          : void 0),
      (t[38] = n),
      (t[39] = s),
      (t[40] = b),
      (t[41] = c.requestId),
      (t[42] = N))
    : (N = t[42]);
  let P;
  return (
    t[43] !== D ||
    t[44] !== T ||
    t[45] !== m ||
    t[46] !== C ||
    t[47] !== j ||
    t[48] !== M ||
    t[49] !== N ||
    t[50] !== O ||
    t[51] !== k ||
    t[52] !== A
      ? ((P = (0, $.jsx)(Zt, {
          productSurface: `work`,
          isImmediateResponse: !0,
          autoResolution: O,
          isPlanMode: m,
          mentionContext: k,
          otherPlaceholder: A,
          questionAndOptions: C,
          initialDraft: j,
          onDraftChange: M,
          onSubmit: T,
          onEscapeDismiss: D,
          onUserInteraction: N,
        })),
        (t[43] = D),
        (t[44] = T),
        (t[45] = m),
        (t[46] = C),
        (t[47] = j),
        (t[48] = M),
        (t[49] = N),
        (t[50] = O),
        (t[51] = k),
        (t[52] = A),
        (t[53] = P))
      : (P = t[53]),
    P
  );
}
function Kr(e) {
  return {
    id: e.label,
    value: e.label,
    description: e.description.trim().length > 0 ? e.description : null,
  };
}
function qr(e) {
  let t = (0, ni.c)(125),
    { actor: n, conversationId: i, hostId: a, item: o } = e,
    s = Se(ee),
    c = te(),
    l = ze() === le,
    u;
  t[0] !== i || t[1] !== a
    ? ((u = { conversationId: i, hostId: a }),
      (t[0] = i),
      (t[1] = a),
      (t[2] = u))
    : (u = t[2]);
  let { agentMode: d } = Wt(u),
    f;
  t[3] !== i || t[4] !== a
    ? ((f = { conversationId: i, hostId: a }),
      (t[3] = i),
      (t[4] = a),
      (t[5] = f))
    : (f = t[5]);
  let p = Ze(rt(f)),
    { value: m } = ne($t),
    h =
      n == null &&
      Xt({
        agentMode: d,
        isConfigDataPending: p.isConfigDataPending,
        isGuardianModeAvailable: p.isGuardianModeAvailable,
        showGuardianOption: p.showGuardianOption,
      }),
    g;
  t[6] === m ? (g = t[7]) : ((g = Jt(m)), (t[6] = m), (t[7] = g));
  let _ = g,
    v;
  t[8] === n
    ? (v = t[9])
    : ((v =
        n != null && (0, ri.isValidElement)(n)
          ? (0, ri.cloneElement)(n, { key: `actor` })
          : n),
      (t[8] = n),
      (t[9] = v));
  let y = v,
    b = o.approvalRequestId,
    S = (0, ri.useRef)(null),
    C;
  t[10] !== o.approvalReason || t[11] !== o.type
    ? ((C = (o.type === `exec` && o.approvalReason?.trim()) || null),
      (t[10] = o.approvalReason),
      (t[11] = o.type),
      (t[12] = C))
    : (C = t[12]);
  let w = C,
    T = o.type === `exec` ? (o.networkApprovalContext ?? null) : null,
    E = T != null,
    O =
      T != null && (T.protocol === `http` || T.protocol === `https`)
        ? `${T.protocol}://${T.host}`
        : null,
    k;
  t[13] !== T || t[14] !== O
    ? ((k =
        T == null
          ? null
          : O == null
            ? T.host
            : (0, $.jsx)(Ht, { href: O, children: O }, O)),
      (t[13] = T),
      (t[14] = O),
      (t[15] = k))
    : (k = t[15]);
  let A = k,
    j;
  t[16] !== o.proposedNetworkPolicyAmendments || t[17] !== o.type
    ? ((j =
        o.type === `exec`
          ? (o.proposedNetworkPolicyAmendments?.find(Jr) ?? null)
          : null),
      (t[16] = o.proposedNetworkPolicyAmendments),
      (t[17] = o.type),
      (t[18] = j))
    : (j = t[18]);
  let M = j,
    N,
    P,
    F;
  if (
    t[19] !== n ||
    t[20] !== y ||
    t[21] !== w ||
    t[22] !== c ||
    t[23] !== E ||
    t[24] !== o.changes ||
    t[25] !== o.proposedExecpolicyAmendment ||
    t[26] !== o.type ||
    t[27] !== A
  ) {
    F = o.type === `exec` ? Yr(o.proposedExecpolicyAmendment) : null;
    let e;
    t[31] !== o.changes || t[32] !== o.type
      ? ((e = o.type === `patch` ? Object.keys(o.changes).length : 0),
        (t[31] = o.changes),
        (t[32] = o.type),
        (t[33] = e))
      : (e = t[33]);
    let r = e,
      i;
    (t[34] !== n ||
    t[35] !== y ||
    t[36] !== w ||
    t[37] !== c ||
    t[38] !== E ||
    t[39] !== o.type ||
    t[40] !== A ||
    t[41] !== r
      ? ((i =
          o.type === `exec`
            ? E
              ? n == null
                ? (0, $.jsx)(D, {
                    id: `execApprovalRequest.network.prompt.chatgpt`,
                    defaultMessage: `Allow ChatGPT to connect to {destination}?`,
                    description: `Prompt shown when approving managed network access`,
                    values: { destination: A },
                  })
                : (0, $.jsx)(D, {
                    id: `execApprovalRequest.network.prompt.actor.destination`,
                    defaultMessage: `Allow {actor} to connect to {destination}?`,
                    description: `Prompt shown when approving managed network access for a child agent.`,
                    values: { actor: y, destination: A },
                  })
              : (w ??
                (n == null
                  ? c.formatMessage({
                      id: `execApprovalRequest.prompt`,
                      defaultMessage: `Allow ChatGPT to run this command?`,
                      description: `Prompt shown when approving a command execution`,
                    })
                  : (0, $.jsx)(D, {
                      id: `execApprovalRequest.prompt.actor`,
                      defaultMessage: `Do you want {actor} to run this command?`,
                      description: `Prompt shown when approving a command execution for a child agent.`,
                      values: { actor: y },
                    })))
            : n == null
              ? (0, $.jsx)(D, {
                  id: `patchApprovalRequest.prompt.chatgpt.files`,
                  defaultMessage: `Allow ChatGPT to edit {count, plural, one {the following file} other {the following files}}?`,
                  description: `Prompt shown when approving edits to one or more files`,
                  values: { count: r },
                })
              : (0, $.jsx)(D, {
                  id: `patchApprovalRequest.prompt.actor.files`,
                  defaultMessage: `Allow {actor} to edit {count, plural, one {the following file} other {the following files}}?`,
                  description: `Prompt shown when approving edits by a child agent to one or more files`,
                  values: { actor: y, count: r },
                })),
        (t[34] = n),
        (t[35] = y),
        (t[36] = w),
        (t[37] = c),
        (t[38] = E),
        (t[39] = o.type),
        (t[40] = A),
        (t[41] = r),
        (t[42] = i))
      : (i = t[42]),
      (N = i),
      (P = o.type === `exec` && F != null ? de(F) : null),
      (t[19] = n),
      (t[20] = y),
      (t[21] = w),
      (t[22] = c),
      (t[23] = E),
      (t[24] = o.changes),
      (t[25] = o.proposedExecpolicyAmendment),
      (t[26] = o.type),
      (t[27] = A),
      (t[28] = N),
      (t[29] = P),
      (t[30] = F));
  } else ((N = t[28]), (P = t[29]), (F = t[30]));
  let I = P,
    L;
  t[43] !== d || t[44] !== E || t[45] !== o.type || t[46] !== s
    ? ((L = (e) => {
        let { selectedOptionId: t, hasFeedback: n } = e;
        r(s, Le, {
          kind: ei({ itemType: o.type, isNetworkApproval: E }),
          agentMode: d,
          choice: ti(t),
          hasFeedback: n,
        });
      }),
      (t[43] = d),
      (t[44] = E),
      (t[45] = o.type),
      (t[46] = s),
      (t[47] = L))
    : (L = t[47]);
  let R = L,
    z;
  t[48] !== b ||
  t[49] !== _ ||
  t[50] !== h ||
  t[51] !== i ||
  t[52] !== a ||
  t[53] !== R ||
  t[54] !== s
    ? ((z = (e) => {
        let {
          hasFeedback: t,
          onSuccess: n,
          recordManualApproval: r,
          selectedOptionId: o,
          sendResponse: c,
        } = e;
        b != null &&
          S.current !== b &&
          ((S.current = b),
          qt(s, {
            conversationId: i,
            hostId: a,
            threshold: _,
            isEligible: r && h,
            sendApproval: () => c(b),
          }).then(
            () => {
              (R({ selectedOptionId: o, hasFeedback: t }), n());
            },
            () => {
              S.current === b && (S.current = null);
            },
          ));
      }),
      (t[48] = b),
      (t[49] = _),
      (t[50] = h),
      (t[51] = i),
      (t[52] = a),
      (t[53] = R),
      (t[54] = s),
      (t[55] = z))
    : (z = t[55]);
  let V = z,
    H;
  t[56] !== i || t[57] !== a || t[58] !== o.type || t[59] !== s || t[60] !== V
    ? ((H = (e) => {
        let { hasFeedback: t, onSuccess: n } = e;
        V({
          hasFeedback: t !== void 0 && t,
          onSuccess: n,
          recordManualApproval: !1,
          selectedOptionId: null,
          sendResponse: (e) =>
            o.type === `exec`
              ? B(s, a).replyWithCommandExecutionApprovalDecision(
                  i,
                  e,
                  `decline`,
                )
              : B(s, a).replyWithFileChangeApprovalDecision(i, e, `decline`),
        });
      }),
      (t[56] = i),
      (t[57] = a),
      (t[58] = o.type),
      (t[59] = s),
      (t[60] = V),
      (t[61] = H))
    : (H = t[61]);
  let U = H,
    W;
  t[62] !== U || t[63] !== s
    ? ((W = () => {
        U({
          onSuccess: () => {
            r(s, oe, { kind: `approval` });
          },
        });
      }),
      (t[62] = U),
      (t[63] = s),
      (t[64] = W))
    : (W = t[64]);
  let G = W,
    re;
  t[65] === s
    ? (re = t[66])
    : ((re = () => {
        r(s, je, { kind: `approval`, questionCount: 1 });
      }),
      (t[65] = s),
      (t[66] = re));
  let K = re,
    q;
  t[67] !== M ||
  t[68] !== i ||
  t[69] !== a ||
  t[70] !== o.type ||
  t[71] !== s ||
  t[72] !== V ||
  t[73] !== F
    ? ((q = (e) => {
        let { selectedOptionId: t, hasFeedback: n, onSuccess: r } = e;
        V({
          hasFeedback: n !== void 0 && n,
          onSuccess: r,
          recordManualApproval: !0,
          selectedOptionId: t,
          sendResponse: (e) =>
            o.type === `exec`
              ? B(s, a).replyWithCommandExecutionApprovalDecision(
                  i,
                  e,
                  Qr(t, F, M),
                )
              : B(s, a).replyWithFileChangeApprovalDecision(i, e, $r(t)),
        });
      }),
      (t[67] = M),
      (t[68] = i),
      (t[69] = a),
      (t[70] = o.type),
      (t[71] = s),
      (t[72] = V),
      (t[73] = F),
      (t[74] = q))
    : (q = t[74]);
  let ie = q,
    ae;
  t[75] !== ie || t[76] !== K
    ? ((ae = (e) => {
        ie({ selectedOptionId: e, onSuccess: K });
      }),
      (t[75] = ie),
      (t[76] = K),
      (t[77] = ae))
    : (ae = t[77]);
  let J = ae,
    se;
  t[78] === J
    ? (se = t[79])
    : ((se = () => {
        J(`accept`);
      }),
      (t[78] = J),
      (t[79] = se));
  let ce = se;
  if (b == null) return null;
  if (E) {
    let e;
    t[80] !== M || t[81] !== J
      ? ((e =
          M == null
            ? void 0
            : { onClick: () => J(`applyNetworkPolicyAmendment`) }),
        (t[80] = M),
        (t[81] = J),
        (t[82] = e))
      : (e = t[82]);
    let n;
    t[83] === J
      ? (n = t[84])
      : ((n = { onClick: () => J(`acceptForSession`) }),
        (t[83] = J),
        (t[84] = n));
    let r;
    t[85] !== ce || t[86] !== G || t[87] !== e || t[88] !== n
      ? ((r = {
          leadingAction: e,
          scopedApproveAction: n,
          onApprove: ce,
          onDeny: G,
        }),
        (t[85] = ce),
        (t[86] = G),
        (t[87] = e),
        (t[88] = n),
        (t[89] = r))
      : (r = t[89]);
    let i;
    t[90] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(bn, {
              "aria-hidden": !0,
              className: `icon-sm text-secondary`,
            }),
            (0, $.jsx)(`span`, {
              children: (0, $.jsx)(D, {
                id: `execApprovalRequest.networkLabel`,
                defaultMessage: `Internet access`,
                description: `Identity label shown above a network approval prompt`,
              }),
            }),
          ],
        })),
        (t[90] = i))
      : (i = t[90]);
    let a;
    t[91] === T.host
      ? (a = t[92])
      : ((a = (0, $.jsx)(D, {
          id: `execApprovalRequest.network.reason.compact`,
          defaultMessage: `{host} isn't on the current network allowlist`,
          description: `Reason shown below a managed network approval prompt`,
          values: { host: T.host },
        })),
        (t[91] = T.host),
        (t[92] = a));
    let o;
    return (
      t[93] !== N || t[94] !== r || t[95] !== a
        ? ((o = (0, $.jsx)(zt, {
            actions: r,
            headerContent: i,
            subtitle: a,
            title: N,
          })),
          (t[93] = N),
          (t[94] = r),
          (t[95] = a),
          (t[96] = o))
        : (o = t[96]),
      o
    );
  }
  let fe;
  if (o.type === `patch`) {
    let e, n;
    t[97] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(D, {
          id: `patchApprovalRequest.allowAllEdits.info`,
          defaultMessage: `Allow this and future file edits in this conversation without asking again`,
          description: `Tooltip explaining the conversation-wide file edit approval action`,
        })),
        (n = (0, $.jsx)(D, {
          id: `patchApprovalRequest.allowAllEdits`,
          defaultMessage: `Allow all edits`,
          description: `Button label for approving all file edits for the current conversation`,
        })),
        (t[97] = e),
        (t[98] = n))
      : ((e = t[97]), (n = t[98]));
    let r;
    (t[99] === J
      ? (r = t[100])
      : ((r = {
          infoTooltip: e,
          label: n,
          onClick: () => J(`acceptForSession`),
        }),
        (t[99] = J),
        (t[100] = r)),
      (fe = r));
  } else if (!l && I != null) {
    let e;
    t[101] === I
      ? (e = t[102])
      : ((e = (0, $.jsx)(D, {
          id: `execApprovalRequest.allowConversation.commandPrefixInfo`,
          defaultMessage: `Allow commands that start with {command} for this conversation`,
          description: `Tooltip explaining the command prefix covered by the conversation-scoped approval action`,
          values: { command: I },
        })),
        (t[101] = I),
        (t[102] = e));
    let n;
    t[103] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(D, {
          id: `execApprovalRequest.allowSimilarCommands`,
          defaultMessage: `Allow similar commands`,
          description: `Button label for approving similar commands for the current conversation`,
        })),
        (t[103] = n))
      : (n = t[103]);
    let r;
    t[104] === J
      ? (r = t[105])
      : ((r = () => J(`acceptWithExecpolicyAmendment`)),
        (t[104] = J),
        (t[105] = r));
    let i;
    (t[106] !== e || t[107] !== r
      ? ((i = { infoTooltip: e, label: n, onClick: r }),
        (t[106] = e),
        (t[107] = r),
        (t[108] = i))
      : (i = t[108]),
      (fe = i));
  }
  let Y;
  t[109] !== ce || t[110] !== G || t[111] !== fe
    ? ((Y = { scopedApproveAction: fe, onApprove: ce, onDeny: G }),
      (t[109] = ce),
      (t[110] = G),
      (t[111] = fe),
      (t[112] = Y))
    : (Y = t[112]);
  let pe;
  t[113] !== w || t[114] !== l || t[115] !== o
    ? ((pe =
        o.type === `patch`
          ? (0, $.jsx)(Yn, { item: o, showDiffDetails: !l })
          : l && w != null
            ? null
            : (0, $.jsx)(Xr, { item: o })),
      (t[113] = w),
      (t[114] = l),
      (t[115] = o),
      (t[116] = pe))
    : (pe = t[116]);
  let me;
  t[117] !== l || t[118] !== o.type
    ? ((me =
        o.type === `exec`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                l
                  ? (0, $.jsx)(bn, {
                      "aria-hidden": !0,
                      className: `icon-sm text-secondary`,
                    })
                  : (0, $.jsx)(x, {
                      "aria-hidden": !0,
                      className: `icon-sm text-secondary`,
                    }),
                (0, $.jsx)(`span`, {
                  children: l
                    ? (0, $.jsx)(D, {
                        id: `execApprovalRequest.permissionLabel`,
                        defaultMessage: `Ask permission`,
                        description: `Identity label shown above a command approval prompt when request details are hidden`,
                      })
                    : (0, $.jsx)(D, {
                        id: `execApprovalRequest.shellLabel`,
                        defaultMessage: `Terminal`,
                        description: `Terminal identity label shown above a command approval prompt`,
                      }),
                }),
              ],
            })
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(ue, {
                  "aria-hidden": !0,
                  className: `icon-sm text-secondary`,
                }),
                (0, $.jsx)(`span`, {
                  children: (0, $.jsx)(D, {
                    id: `patchApprovalRequest.fileEditsLabel`,
                    defaultMessage: `Edit files`,
                    description: `File edit identity label shown above a patch approval prompt`,
                  }),
                }),
              ],
            })),
      (t[117] = l),
      (t[118] = o.type),
      (t[119] = me))
    : (me = t[119]);
  let he;
  return (
    t[120] !== N || t[121] !== Y || t[122] !== pe || t[123] !== me
      ? ((he = (0, $.jsx)(zt, {
          actions: Y,
          body: pe,
          headerContent: me,
          title: N,
        })),
        (t[120] = N),
        (t[121] = Y),
        (t[122] = pe),
        (t[123] = me),
        (t[124] = he))
      : (he = t[124]),
    he
  );
}
function Jr(e) {
  return e.action === `allow`;
}
function Yr(e) {
  if (e == null) return null;
  let t = e.join(` `);
  return t.includes(`
`) || t.includes(`\r`)
    ? null
    : e;
}
function Xr(e) {
  let t = (0, ni.c)(15),
    { item: n } = e,
    r;
  t[0] === n.cmd
    ? (r = t[1])
    : ((r = n.cmd.join(` `)), (t[0] = n.cmd), (t[1] = r));
  let i = r,
    a;
  t[2] === i
    ? (a = t[3])
    : ((a = { text: i, collapsedLineCount: ai, fallbackFontSizePx: l }),
      (t[2] = i),
      (t[3] = a));
  let {
      setTextContentMeasurementRef: o,
      collapseState: s,
      handleToggleExpansion: c,
    } = z(a),
    u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = b(`block break-words whitespace-pre-wrap`)), (t[4] = u))
    : (u = t[4]);
  let d = s === `collapsed` ? oi : void 0,
    f;
  t[5] !== i || t[6] !== o || t[7] !== d
    ? ((f = (0, $.jsx)(`div`, {
        className: `min-h-0 overflow-y-auto px-2 pt-2 pb-2 font-mono font-medium`,
        children: (0, $.jsx)(`span`, {
          ref: o,
          className: u,
          style: d,
          children: i,
        }),
      })),
      (t[5] = i),
      (t[6] = o),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] !== s || t[10] !== c
    ? ((p =
        s === `uncollapsible`
          ? null
          : (0, $.jsx)(`div`, {
              className: `flex shrink-0 justify-end p-1`,
              children: (0, $.jsx)(w, {
                size: `default`,
                color: `ghost`,
                onClick: c,
                children:
                  s === `expanded`
                    ? (0, $.jsx)(D, {
                        id: `pendingRequest.approvalExec.collapse`,
                        defaultMessage: `Collapse`,
                        description: `Button label to collapse a long approval command preview`,
                      })
                    : (0, $.jsx)(D, {
                        id: `pendingRequest.approvalExec.expand`,
                        defaultMessage: `Expand`,
                        description: `Button label to expand a long approval command preview`,
                      }),
              }),
            })),
      (t[9] = s),
      (t[10] = c),
      (t[11] = p))
    : (p = t[11]);
  let m;
  return (
    t[12] !== f || t[13] !== p
      ? ((m = (0, $.jsx)(`div`, {
          className: `px-3`,
          children: (0, $.jsxs)(`div`, {
            className: `flex max-h-80 w-full flex-col overflow-hidden rounded-md bg-surface-tertiary text-size-code text-tertiary`,
            children: [f, p],
          }),
        })),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m))
      : (m = t[14]),
    m
  );
}
function Zr(e, t) {
  let n = {},
    r = 0,
    i = 0;
  for (let a = 0; a < e.length; a += 1) {
    let o = e[a],
      s = t[a],
      c = o.options.length > 0,
      l = s?.selectedOptionId ?? null,
      u = ``;
    (c
      ? l != null &&
        ((u = o.options.find((e) => e.label === l)?.label?.trim() ?? ``),
        u.length > 0 && (r += 1))
      : ((u = s?.freeformText?.trim() ?? ``), u.length > 0 && (i += 1)),
      u.length === 0 &&
        o.isOther &&
        ((u = s?.freeformText?.trim() ?? ``), u.length > 0 && (i += 1)),
      u.length !== 0 && (n[o.id] = { answers: [u] }));
  }
  return {
    response: { answers: n },
    optionSelectionCount: r,
    freeformResponseCount: i,
  };
}
function Qr(e, t, n) {
  switch (e) {
    case `accept`:
      return `accept`;
    case `acceptForSession`:
      return `acceptForSession`;
    case `acceptWithExecpolicyAmendment`:
      if (t == null) throw Error(`Missing exec policy amendment`);
      return { acceptWithExecpolicyAmendment: { execpolicy_amendment: t } };
    case `applyNetworkPolicyAmendment`:
      if (n == null) throw Error(`Missing network policy amendment`);
      return { applyNetworkPolicyAmendment: { network_policy_amendment: n } };
    case `decline`:
      return `decline`;
    default:
      throw Error(`Unknown exec approval decision: ${e}`);
  }
}
function $r(e) {
  switch (e) {
    case `accept`:
      return `accept`;
    case `acceptForSession`:
      return `acceptForSession`;
    case `decline`:
      return `decline`;
    default:
      throw Error(`Unknown file change approval decision: ${e}`);
  }
}
function ei({ itemType: e, isNetworkApproval: t }) {
  return e === `patch` ? `file_change` : t ? `network` : `exec`;
}
function ti(e) {
  switch (e) {
    case null:
      return `decline`;
    case `accept`:
      return `accept`;
    case `acceptForSession`:
      return `accept_for_session`;
    case `acceptWithExecpolicyAmendment`:
      return `accept_with_execpolicy_amendment`;
    case `applyNetworkPolicyAmendment`:
      return `apply_network_policy_amendment`;
    default:
      throw Error(`Unknown approval tracking choice: ${e}`);
  }
}
var ni, ri, $, ii, ai, oi;
function si() {
  return (si = e(() => {
    ((ni = Ae()),
      T(),
      H(),
      pe(),
      (ri = ce()),
      k(),
      G(),
      Kt(),
      at(),
      nn(),
      jt(),
      et(),
      j(),
      V(),
      Ie(),
      Ut(),
      Un(),
      yn(),
      me(),
      De(),
      fn(),
      n(),
      Rt(),
      xt(),
      ae(),
      fe(),
      S(),
      Ce(),
      y(),
      Sn(),
      se(),
      Yt(),
      ut(),
      an(),
      Jn(),
      $n(),
      mr(),
      dt(),
      pt(),
      Qt(),
      Ar(),
      Hr(),
      ($ = Y()),
      (ii = `implement-plan`),
      (ai = 3),
      (oi = {
        display: `-webkit-box`,
        maxHeight: `${ai}lh`,
        WebkitLineClamp: ai,
        WebkitBoxOrient: `vertical`,
        overflow: `hidden`,
      }));
  }))();
}
si();
export { Ur as PendingRequestItemPanel };
//# sourceMappingURL=pending-request-item-panel-2b831284879a.js.map
