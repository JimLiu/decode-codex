import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  GJt as n,
  Hcn as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Qcn as l,
  Rin as u,
  Ucn as d,
  _7t as f,
  cfn as p,
  eln as m,
  f7t as h,
  ikt as g,
  lkt as _,
  m7t as v,
  mkt as y,
  sfn as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
import {
  $W as S,
  CW as C,
  Cd as w,
  EG as ee,
  FW as T,
  HG as E,
  HW as D,
  JG as O,
  JW as k,
  KFn as A,
  KG as j,
  KW as M,
  LG as N,
  LW as P,
  Ljt as F,
  OW as I,
  PW as L,
  RW as R,
  Rjt as z,
  Sd as B,
  UG as V,
  UW as H,
  VW as U,
  WG as W,
  WW as G,
  XG as K,
  YG as q,
  YW as te,
  Yln as ne,
  aG as re,
  aK as ie,
  eK as ae,
  jW as oe,
  kW as se,
  oG as ce,
  oK as le,
  qFn as ue,
  qG as de,
  qln as fe,
  rG as pe,
  sG as me,
  wW as he,
  zG as ge,
  zW as _e,
} from "./app-initial-69cd8dbddec5.js";
import {
  am as ve,
  dm as ye,
  fm as be,
  mm as xe,
  om as Se,
  pm as Ce,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as we,
  t as Te,
} from "./above-composer-fixed-content-surface-77e2b658813c.js";
import {
  a as Ee,
  c as De,
  d as Oe,
  f as ke,
  i as Ae,
  l as je,
  n as Me,
  o as Ne,
  r as Pe,
  s as Fe,
  t as Ie,
  u as Le,
} from "./configuration-fields-8b76fec93b14.js";
function Re(e) {
  let t = (0, Ve.c)(27),
    { draft: n, disabled: r, issues: i, onChange: a } = e,
    s = u(),
    [c, l] = (0, He.useState)(),
    d = n.networkEnabled ? (n.networkPreset ?? `package_managers`) : `disabled`,
    f;
  t[0] === s
    ? (f = t[1])
    : ((f = s.formatMessage(Fe.network)), (t[0] = s), (t[1] = f));
  let p = d === Y[0],
    m;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = Y.at(-1)), (t[2] = m))
    : (m = t[2]);
  let h = d === m,
    g;
  t[3] === s
    ? (g = t[4])
    : ((g = Y.map((e) => ({
        id: e,
        value: (0, J.jsx)(o, { ...Ue[e] }),
        ariaLabel: s.formatMessage(Ue[e]),
      }))),
      (t[3] = s),
      (t[4] = g));
  let _;
  t[5] !== n.networkPreset || t[6] !== a
    ? ((_ = (e) => {
        let t = Y.find((t) => t === e);
        t != null &&
          a({
            networkEnabled: t !== `disabled`,
            networkPreset: t === `disabled` ? n.networkPreset : t,
          });
      }),
      (t[5] = n.networkPreset),
      (t[6] = a),
      (t[7] = _))
    : (_ = t[7]);
  let v;
  t[8] !== c ||
  t[9] !== d ||
  t[10] !== p ||
  t[11] !== h ||
  t[12] !== g ||
  t[13] !== _
    ? ((v = (0, J.jsx)(ye, {
        advancingChoiceId: d,
        hasComposerAppearance: !0,
        hoveredChoiceId: c,
        isAtFirstOption: p,
        isAtLastOption: h,
        options: g,
        selectedOptionId: d,
        onHover: l,
        onSelect: _,
      })),
      (t[8] = c),
      (t[9] = d),
      (t[10] = p),
      (t[11] = h),
      (t[12] = g),
      (t[13] = _),
      (t[14] = v))
    : (v = t[14]);
  let y;
  t[15] !== r ||
  t[16] !== n.networkDomains ||
  t[17] !== n.networkEnabled ||
  t[18] !== n.networkPreset ||
  t[19] !== i ||
  t[20] !== a
    ? ((y =
        n.networkEnabled && n.networkPreset !== `all`
          ? (0, J.jsx)(`div`, {
              className: `px-2`,
              children: (0, J.jsx)(Oe, {
                disabled: r,
                domains: n.networkDomains ?? [],
                issues: i.filter(ze),
                onChange: (e) => a({ networkDomains: e }),
              }),
            })
          : null),
      (t[15] = r),
      (t[16] = n.networkDomains),
      (t[17] = n.networkEnabled),
      (t[18] = n.networkPreset),
      (t[19] = i),
      (t[20] = a),
      (t[21] = y))
    : (y = t[21]);
  let b;
  return (
    t[22] !== r || t[23] !== f || t[24] !== v || t[25] !== y
      ? ((b = (0, J.jsxs)(`fieldset`, {
          className: `flex min-w-0 flex-col gap-1`,
          "aria-label": f,
          disabled: r,
          onKeyDown: Be,
          children: [v, y],
        })),
        (t[22] = r),
        (t[23] = f),
        (t[24] = v),
        (t[25] = y),
        (t[26] = b))
      : (b = t[26]),
    b
  );
}
function ze(e) {
  let { field: t } = e;
  return t?.startsWith(`network-`);
}
function Be(e) {
  if (
    !(e.target instanceof HTMLButtonElement) ||
    e.target.getAttribute(`role`) !== `radio`
  )
    return;
  let t = Array.from(e.currentTarget.querySelectorAll(`[role="radio"]`)),
    n = t[Number(e.key) - 1];
  if (n != null) {
    (e.preventDefault(), e.stopPropagation(), n.focus(), n.click());
    return;
  }
  if (![`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`].includes(e.key))
    return;
  (e.preventDefault(), e.stopPropagation());
  let r = e.key === `ArrowUp` || e.key === `ArrowLeft` ? -1 : 1,
    i = t[(t.indexOf(e.target) + r + t.length) % t.length];
  (i?.focus(), i?.click());
}
var Ve, He, J, Y, Ue;
function We() {
  return (We = e(() => {
    ((Ve = b()),
      (He = p()),
      s(),
      be(),
      ke(),
      De(),
      (J = m()),
      (Y = [`all`, `disabled`, `package_managers`, `none`]),
      (Ue = t({
        all: {
          id: `environmentSetup.review.internet.all`,
          defaultMessage: `Allow`,
          description: `Onboarding option allowing unrestricted internet access`,
        },
        disabled: {
          id: `environmentSetup.review.internet.disabled`,
          defaultMessage: `Don’t allow`,
          description: `Onboarding option disabling internet access`,
        },
        package_managers: {
          id: `environmentSetup.review.internet.packageManagers`,
          defaultMessage: `Allow package managers and specified domains`,
          description: `Onboarding option allowing the package manager preset plus individually allowed domains`,
        },
        none: {
          id: `environmentSetup.review.internet.custom`,
          defaultMessage: `Allow specified domains only`,
          description: `Onboarding option restricting internet access to individually allowed domains`,
        },
      })));
  }))();
}
function Ge(e) {
  let t = (0, Ke.c)(8),
    { configuration: n, secrets: r, disabled: i, onChange: a } = e,
    o;
  t[0] !== n || t[1] !== i || t[2] !== a || t[3] !== r
    ? ((o = r.map((e) => {
        let t = j(e);
        return (0, qe.jsx)(
          je,
          {
            configuration: n,
            secret: e,
            secrets: r,
            disabled: i,
            readOnly: !(`environment_variable` in t),
            issues: H(
              e,
              r.some((t) => t.id !== e.id && t.name === e.name),
              !1,
            ),
            onChange: (e) => a(r.map((t) => (t.id === e.id ? e : t))),
            onDelete: () => a(r.filter((t) => t.id !== e.id)),
          },
          e.id,
        );
      })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = r),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== i || t[6] !== o
      ? ((s = (0, qe.jsx)(`fieldset`, {
          className: `flex min-w-0 flex-col gap-3`,
          disabled: i,
          children: o,
        })),
        (t[5] = i),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
var Ke, qe;
function Je() {
  return (Je = e(() => {
    ((Ke = b()), de(), U(), Le(), (qe = m()));
  }))();
}
function Ye(e) {
  let t = (0, Ze.c)(14),
    {
      configuration: n,
      variables: r,
      unavailableNames: i,
      disabled: a,
      onChange: s,
    } = e,
    c = (0, Qe.useId)(),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsx)(o, {
        id: `environmentSetup.review.variablesHelp`,
        defaultMessage: `Review suggested values and add any missing environment values; Personal values are optional`,
        description: `Guidance beneath Configure environment variables during Cloud onboarding review: environment-scoped variables need values unless already saved, while values supplied personally by each user are optional`,
      })),
      (t[0] = l))
    : (l = t[0]);
  let u;
  t[1] === c
    ? (u = t[2])
    : ((u = (0, X.jsx)(`p`, {
        id: c,
        className: `text-sm text-secondary select-none`,
        children: l,
      })),
      (t[1] = c),
      (t[2] = u));
  let d;
  t[3] !== n || t[4] !== a || t[5] !== s || t[6] !== i || t[7] !== r
    ? ((d = r.map((e, t) => {
        let o = ce(
          e.value,
          e.serverId != null && e.error == null,
          e.source === `user_provided`,
        );
        return (0, X.jsx)(
          Ee,
          {
            configuration: n,
            variable: e,
            disabled: a,
            keyError: re(e.name, [
              ...i,
              ...r.filter((e, n) => n !== t).map(Xe),
            ]),
            valueError: o === `missing-value` && e.serverId == null ? null : o,
            onChange: (n) =>
              s(
                r.map((e, r) => (r === t ? n : e)),
                n.name === e.name ? [] : [e.name],
              ),
            onDelete: () =>
              s(
                r.filter((e, n) => n !== t),
                [e.name],
              ),
          },
          t,
        );
      })),
      (t[3] = n),
      (t[4] = a),
      (t[5] = s),
      (t[6] = i),
      (t[7] = r),
      (t[8] = d))
    : (d = t[8]);
  let f;
  return (
    t[9] !== a || t[10] !== c || t[11] !== u || t[12] !== d
      ? ((f = (0, X.jsxs)(`fieldset`, {
          className: `flex min-w-0 flex-col gap-3`,
          "aria-describedby": c,
          disabled: a,
          children: [u, d],
        })),
        (t[9] = a),
        (t[10] = c),
        (t[11] = u),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function Xe(e) {
  let { name: t } = e;
  return t;
}
var Ze, Qe, X;
function $e() {
  return ($e = e(() => {
    ((Ze = b()), (Qe = p()), s(), Ne(), me(), (X = m()));
  }))();
}
function et(e) {
  let t = (0, it.c)(86),
    { conversationId: r, section: i, disabled: a } = e,
    o = v(n),
    s = u(),
    c = x(g),
    l = x(_),
    d = f(N, r),
    p = f(I, r),
    { data: m } = f(ee, r),
    h = f(O, r);
  if (p == null || m == null || d == null) return null;
  let y, b, S, C, w, T, k, A, j, M, P, F, R;
  if (
    t[0] !== c ||
    t[1] !== m ||
    t[2] !== d ||
    t[3] !== r ||
    t[4] !== a ||
    t[5] !== p ||
    t[6] !== s ||
    t[7] !== h ||
    t[8] !== o ||
    t[9] !== i ||
    t[10] !== l
  ) {
    w = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = q(m, h) ?? [],
        n;
      if (
        (t[24] !== c ||
        t[25] !== m.draft ||
        t[26] !== r ||
        t[27] !== h ||
        t[28] !== o ||
        t[29] !== l
          ? ((n = (e) => {
              (o.set(ae, r, {
                currentStep: 0,
                ...h,
                secrets: e,
                secretsEditMode: `replace`,
                secretsOwner: { accountId: c, userId: l },
                secretsDraft:
                  m.draft == null
                    ? void 0
                    : { id: m.draft.id, revision: m.draft.revision },
              }),
                E(o, r, { phase: `collecting_input`, secretNames: e.map(rt) }));
            }),
            (t[24] = c),
            (t[25] = m.draft),
            (t[26] = r),
            (t[27] = h),
            (t[28] = o),
            (t[29] = l),
            (t[30] = n))
          : (n = t[30]),
        (b = n),
        i === `secrets`)
      ) {
        w = (0, Z.jsx)(Ge, {
          configuration: d,
          secrets: e,
          disabled: a,
          onChange: b,
        });
        break bb0;
      }
      if (i === `variables`) {
        let n;
        t[31] !== m || t[32] !== h
          ? ((n = ie(m, h) ?? []), (t[31] = m), (t[32] = h), (t[33] = n))
          : (n = t[33]);
        let i;
        (t[34] !== c ||
        t[35] !== m.draft?.pending_runtime_requirements ||
        t[36] !== r ||
        t[37] !== h ||
        t[38] !== o ||
        t[39] !== l
          ? ((i = (e, t) => {
              (o.set(ae, r, {
                currentStep: 0,
                ...h,
                environmentVariables: e,
                removedEnvironmentVariableNames: [
                  ...(h?.removedEnvironmentVariableNames ?? []),
                  ...t.filter((e) =>
                    m.draft?.pending_runtime_requirements?.some((t) => {
                      let { delivery: n } = t;
                      return n.variable_name === e;
                    }),
                  ),
                ],
                environmentVariablesOwner: { accountId: c, userId: l },
              }),
                E(o, r, {
                  phase: `collecting_input`,
                  environmentVariableNames: e.map(tt),
                }));
            }),
            (t[34] = c),
            (t[35] = m.draft?.pending_runtime_requirements),
            (t[36] = r),
            (t[37] = h),
            (t[38] = o),
            (t[39] = l),
            (t[40] = i))
          : (i = t[40]),
          (w = (0, Z.jsx)(Ye, {
            configuration: d,
            variables: n,
            unavailableNames: e.flatMap(nt),
            disabled: a,
            onChange: i,
          })));
        break bb0;
      }
      if (i === `network`) {
        let n;
        (t[41] !== r || t[42] !== o
          ? ((n = (e) => E(o, r, { ...e, phase: `collecting_input` })),
            (t[41] = r),
            (t[42] = o),
            (t[43] = n))
          : (n = t[43]),
          (w = (0, Z.jsx)(Re, {
            draft: p,
            disabled: a,
            issues: D(p, e, !0, !1),
            onChange: n,
          })));
        break bb0;
      }
      if (i === `scripts`) {
        let e;
        t[44] !== m || t[45] !== d.reviewedDraft
          ? ((e = L(m, d.reviewedDraft)),
            (t[44] = m),
            (t[45] = d.reviewedDraft),
            (t[46] = e))
          : (e = t[46]);
        let n;
        t[47] !== r || t[48] !== o
          ? ((n = (e) => E(o, r, { ...e, phase: `collecting_input` })),
            (t[47] = r),
            (t[48] = o),
            (t[49] = n))
          : (n = t[49]);
        let i;
        (t[50] !== a || t[51] !== p || t[52] !== e || t[53] !== n
          ? ((i = (0, Z.jsx)(Pe, {
              baseline: e,
              draft: p,
              isReadOnly: a,
              showHeading: !1,
              onDraftChange: n,
            })),
            (t[50] = a),
            (t[51] = p),
            (t[52] = e),
            (t[53] = n),
            (t[54] = i))
          : (i = t[54]),
          (w = i));
        break bb0;
      }
      if (i === `name`) {
        let e;
        t[55] === s
          ? (e = t[56])
          : ((e = s.formatMessage(Fe.name)), (t[55] = s), (t[56] = e));
        let n = p.name ?? ``,
          i;
        t[57] !== r || t[58] !== o
          ? ((i = (e) =>
              E(o, r, { name: e.target.value, phase: `collecting_input` })),
            (t[57] = r),
            (t[58] = o),
            (t[59] = i))
          : (i = t[59]);
        let c;
        (t[60] !== a || t[61] !== e || t[62] !== n || t[63] !== i
          ? ((c = (0, Z.jsx)(fe, {
              "aria-label": e,
              disabled: a,
              value: n,
              onChange: i,
            })),
            (t[60] = a),
            (t[61] = e),
            (t[62] = n),
            (t[63] = i),
            (t[64] = c))
          : (c = t[64]),
          (w = c));
        break bb0;
      }
      ((R = `flex min-w-0 flex-col gap-3`),
        (C = a),
        (y = Ie),
        (S = d),
        (T = m),
        (k = i),
        (A = p),
        (j = a),
        (M = h),
        (P = e),
        (F = D(p, e, !0, !1)));
    }
    ((t[0] = c),
      (t[1] = m),
      (t[2] = d),
      (t[3] = r),
      (t[4] = a),
      (t[5] = p),
      (t[6] = s),
      (t[7] = h),
      (t[8] = o),
      (t[9] = i),
      (t[10] = l),
      (t[11] = y),
      (t[12] = b),
      (t[13] = S),
      (t[14] = C),
      (t[15] = w),
      (t[16] = T),
      (t[17] = k),
      (t[18] = A),
      (t[19] = j),
      (t[20] = M),
      (t[21] = P),
      (t[22] = F),
      (t[23] = R));
  } else
    ((y = t[11]),
      (b = t[12]),
      (S = t[13]),
      (C = t[14]),
      (w = t[15]),
      (T = t[16]),
      (k = t[17]),
      (A = t[18]),
      (j = t[19]),
      (M = t[20]),
      (P = t[21]),
      (F = t[22]),
      (R = t[23]));
  if (w !== Symbol.for(`react.early_return_sentinel`)) return w;
  let z = i === `connections`,
    B = m.draft ?? m,
    V;
  t[65] !== r || t[66] !== o
    ? ((V = (e) => E(o, r, { ...e, phase: `collecting_input` })),
      (t[65] = r),
      (t[66] = o),
      (t[67] = V))
    : (V = t[67]);
  let H;
  t[68] !== y ||
  t[69] !== b ||
  t[70] !== S ||
  t[71] !== z ||
  t[72] !== B.network_policy ||
  t[73] !== V ||
  t[74] !== T ||
  t[75] !== k ||
  t[76] !== A ||
  t[77] !== j ||
  t[78] !== M ||
  t[79] !== P ||
  t[80] !== F
    ? ((H = (0, Z.jsx)(y, {
        configuration: S,
        config: T,
        section: k,
        draft: A,
        isReadOnly: j,
        panelState: M,
        secrets: P,
        issues: F,
        revealConnections: z,
        serverNetworkPolicy: B.network_policy,
        onDraftChange: V,
        setSecrets: b,
      })),
      (t[68] = y),
      (t[69] = b),
      (t[70] = S),
      (t[71] = z),
      (t[72] = B.network_policy),
      (t[73] = V),
      (t[74] = T),
      (t[75] = k),
      (t[76] = A),
      (t[77] = j),
      (t[78] = M),
      (t[79] = P),
      (t[80] = F),
      (t[81] = H))
    : (H = t[81]);
  let U;
  return (
    t[82] !== C || t[83] !== H || t[84] !== R
      ? ((U = (0, Z.jsx)(`fieldset`, {
          className: R,
          disabled: C,
          children: H,
        })),
        (t[82] = C),
        (t[83] = H),
        (t[84] = R),
        (t[85] = U))
      : (U = t[85]),
    U
  );
}
function tt(e) {
  let { name: t } = e;
  return t;
}
function nt(e) {
  let t = j(e);
  return `environment_variable` in t ? [t.environment_variable] : [];
}
function rt(e) {
  let { name: t } = e;
  return t.trim();
}
var it, Z;
function at() {
  return (at = e(() => {
    ((it = b()),
      h(),
      s(),
      y(),
      ne(),
      i(),
      De(),
      T(),
      Me(),
      ge(),
      de(),
      le(),
      K(),
      oe(),
      U(),
      Ae(),
      _e(),
      We(),
      Je(),
      $e(),
      (Z = m()));
  }))();
}
function ot(e) {
  let t = (0, ct.c)(54),
    {
      conversationId: i,
      sections: a,
      disabled: s,
      isLoading: c,
      onClose: l,
    } = e,
    d = c !== void 0 && c,
    p = v(n),
    m = u(),
    { data: h } = f(ee, i),
    g = x(W),
    _ = f(M, i),
    y = f(se, i),
    [b] = (0, lt.useState)(a),
    S;
  t[0] !== b || t[1] !== _
    ? ((S = () =>
        Math.max(
          0,
          b.findIndex((e) => _.includes(e)),
        )),
      (t[0] = b),
      (t[1] = _),
      (t[2] = S))
    : (S = t[2]);
  let [C, w] = (0, lt.useState)(S),
    T = b[C],
    E;
  t[3] !== s || t[4] !== d || t[5] !== y || t[6] !== g || t[7] !== T
    ? ((E = !s && !d && !y.includes(T) && (T !== `connections` || g)),
      (t[3] = s),
      (t[4] = d),
      (t[5] = y),
      (t[6] = g),
      (t[7] = T),
      (t[8] = E))
    : (E = t[8]);
  let D = E,
    O;
  t[9] !== D ||
  t[10] !== h?.draft ||
  t[11] !== i ||
  t[12] !== C ||
  t[13] !== l ||
  t[14] !== p ||
  t[15] !== T ||
  t[16] !== b.length
    ? ((O = (e) => {
        (e || (D && te(p, i, T, h?.draft))) &&
          (C === b.length - 1 ? l() : w(C + 1));
      }),
      (t[9] = D),
      (t[10] = h?.draft),
      (t[11] = i),
      (t[12] = C),
      (t[13] = l),
      (t[14] = p),
      (t[15] = T),
      (t[16] = b.length),
      (t[17] = O))
    : (O = t[17]);
  let k = O,
    j;
  t[18] === b ? (j = t[19]) : ((j = b.map(st)), (t[18] = b), (t[19] = j));
  let N;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = []), (t[20] = N))
    : (N = t[20]);
  let P;
  t[21] === C
    ? (P = t[22])
    : ((P = { questionIndex: C, answers: N }), (t[21] = C), (t[22] = P));
  let F;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (e) => {
        let { questionIndex: t } = e;
        return w(t);
      }),
      (t[23] = F))
    : (F = t[23]);
  let I;
  t[24] === k ? (I = t[25]) : ((I = () => k(!1)), (t[24] = k), (t[25] = I));
  let L;
  t[26] !== i || t[27] !== s || t[28] !== d || t[29] !== g || t[30] !== T
    ? ((L = () =>
        d
          ? (0, Q.jsxs)(`div`, {
              className: `px-2`,
              role: `status`,
              children: [
                (0, Q.jsx)(`span`, {
                  className: `sr-only`,
                  children: (0, Q.jsx)(o, {
                    id: `environmentSetup.review.loading`,
                    defaultMessage: `Loading review`,
                    description: `Accessible status while the inline environment review loads the latest saved draft`,
                  }),
                }),
                (0, Q.jsx)(A, {}),
              ],
            })
          : (0, Q.jsx)(`div`, {
              className: r(
                `max-h-96 overflow-y-auto`,
                T === `network` ? `-m-0.5 p-0.5` : `px-2`,
              ),
              children:
                T === `connections` && !g
                  ? (0, Q.jsx)(o, {
                      id: `environmentSetup.review.connectionsUnavailable`,
                      defaultMessage: `Connection review is unavailable for this account. You can skip this section and return when outbound identity is available`,
                      description: `Explains why a saved connection change cannot be reviewed while outbound identity is disabled`,
                    })
                  : (0, Q.jsx)(et, {
                      conversationId: i,
                      section: T,
                      disabled: s,
                    }),
            })),
      (t[26] = i),
      (t[27] = s),
      (t[28] = d),
      (t[29] = g),
      (t[30] = T),
      (t[31] = L))
    : (L = t[31]);
  let R;
  t[32] === k
    ? (R = t[33])
    : ((R = (0, Q.jsx)(Ce, { action: `skip`, onClick: () => k(!0) })),
      (t[32] = k),
      (t[33] = R));
  let z = C === b.length - 1 ? `submit` : `next`,
    V;
  t[34] === m
    ? (V = t[35])
    : ((V = m.formatMessage({
        id: `environmentSetup.review.done`,
        defaultMessage: `Done`,
        description: `Finish reviewing environment changes without saving or publishing them`,
      })),
      (t[34] = m),
      (t[35] = V));
  let H = !D,
    U;
  t[36] === k ? (U = t[37]) : ((U = () => k(!1)), (t[36] = k), (t[37] = U));
  let G;
  t[38] !== z || t[39] !== V || t[40] !== H || t[41] !== U
    ? ((G = (0, Q.jsx)(Ce, {
        action: z,
        submitLabel: V,
        disabled: H,
        onClick: U,
      })),
      (t[38] = z),
      (t[39] = V),
      (t[40] = H),
      (t[41] = U),
      (t[42] = G))
    : (G = t[42]);
  let K;
  t[43] !== R || t[44] !== G
    ? ((K = (0, Q.jsxs)(Q.Fragment, { children: [R, G] })),
      (t[43] = R),
      (t[44] = G),
      (t[45] = K))
    : (K = t[45]);
  let q;
  return (
    t[46] !== C ||
    t[47] !== l ||
    t[48] !== L ||
    t[49] !== K ||
    t[50] !== j ||
    t[51] !== P ||
    t[52] !== I
      ? ((q = (0, Q.jsx)(B, {
          value: !1,
          children: (0, Q.jsx)(
            ve,
            {
              productSurface: `work`,
              isImmediateResponse: !0,
              autoFocus: !1,
              mentionContext: null,
              questionAndOptions: j,
              initialDraft: P,
              onDraftChange: F,
              onMinimize: l,
              onSubmit: I,
              renderQuestionFields: L,
              customQuestionActions: K,
            },
            C,
          ),
        })),
        (t[46] = C),
        (t[47] = l),
        (t[48] = L),
        (t[49] = K),
        (t[50] = j),
        (t[51] = P),
        (t[52] = I),
        (t[53] = q))
      : (q = t[53]),
    q
  );
}
function st(e) {
  return { question: (0, Q.jsx)(o, { ...ut[e] }), options: [] };
}
var ct, lt, Q, ut;
function dt() {
  return (dt = e(() => {
    ((ct = b()),
      d(),
      h(),
      (lt = p()),
      s(),
      w(),
      xe(),
      Se(),
      ue(),
      i(),
      V(),
      oe(),
      _e(),
      at(),
      k(),
      (Q = m()),
      (ut = t({
        network: {
          id: `environmentSetup.review.networkQuestion`,
          defaultMessage: `Allow Codex to access the internet?`,
          description: `Question above internet access choices in onboarding review`,
        },
        scripts: {
          id: `environmentSetup.review.scriptsTitle`,
          defaultMessage: `Configure setup instructions`,
          description: `Heading above installation commands and startup instructions in onboarding review`,
        },
        name: {
          id: `environmentSetup.review.nameQuestion`,
          defaultMessage: `What should this environment be called?`,
          description: `Question above the environment name input in onboarding review`,
        },
        repositories: {
          id: `environmentSetup.review.repositoriesTitle`,
          defaultMessage: `Choose repositories`,
          description: `Heading above repositories in onboarding review`,
        },
        secrets: {
          id: `environmentSetup.review.secretsTitle`,
          defaultMessage: `Configure secrets`,
          description: `Heading above network secret requirements in onboarding review`,
        },
        variables: {
          id: `environmentSetup.review.variablesTitle`,
          defaultMessage: `Configure environment variables`,
          description: `Heading above runtime variable inputs in onboarding review`,
        },
        privacy: {
          id: `environmentSetup.review.privacyQuestion`,
          defaultMessage: `Who can use this environment?`,
          description: `Question above environment sharing controls in onboarding review`,
        },
        tcpAccess: {
          id: `environmentSetup.review.tcpAccessTitle`,
          defaultMessage: `Review TCP access`,
          description: `Heading above read-only TCP destination grants in onboarding review`,
        },
        connections: {
          id: `environmentSetup.review.connectionsTitle`,
          defaultMessage: `Configure identity connections`,
          description: `Heading above outbound identity connections in onboarding review`,
        },
      })));
  }))();
}
function ft(e) {
  let t = (0, _t.c)(48),
    { conversationId: r } = e,
    i = v(n),
    { data: s, isFetching: c, error: l, refetch: u } = f(ee, r),
    { isPending: d } = f(R, r),
    p = f(P, r),
    m =
      p != null &&
      !(
        p instanceof Error &&
        p.message === `conflict` &&
        !(p instanceof S && (p.conflict === `base` || p.conflict === `locked`))
      ),
    { isPending: h } = f(C, r),
    g = f(M, r),
    [_, y] = (0, vt.useState)(!1),
    [b, x] = (0, vt.useState)(`ready`),
    w = (0, vt.useRef)(0),
    T,
    E;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => () => {
        w.current += 1;
      }),
      (E = []),
      (t[0] = T),
      (t[1] = E))
    : ((T = t[0]), (E = t[1])),
    (0, vt.useEffect)(T, E));
  let D = z(r, `[data-environment-setup-review-content]`),
    O = z(r, `[data-above-composer-fixed-content-portal]`),
    k = D ?? O;
  if (s?.draft == null || g.length === 0 || h) return null;
  let A;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = () => {
        ((w.current += 1), y(!1), x(`ready`));
      }),
      (t[2] = A))
    : (A = t[2]);
  let j = A,
    F;
  t[3] !== r || t[4] !== l || t[5] !== u || t[6] !== b || t[7] !== i
    ? ((F = async () => {
        let e = i.get(N, r),
          t = (w.current += 1);
        (y(!0), x(`pending`));
        let n =
          b === `error` || l != null
            ? !(await u()).isError
            : await i.query.getOrFetch(ee, r).then(gt, ht);
        if (t === w.current) {
          if (i.get(N, r) !== e) {
            j();
            return;
          }
          (n && G(i, r), x(n ? `ready` : `error`));
        }
      }),
      (t[3] = r),
      (t[4] = l),
      (t[5] = u),
      (t[6] = b),
      (t[7] = i),
      (t[8] = F))
    : (F = t[8]);
  let I = F,
    L = c || d,
    B;
  t[9] === I ? (B = t[10]) : ((B = () => void I()), (t[9] = I), (t[10] = B));
  let V;
  t[11] === g.length
    ? (V = t[12])
    : ((V = (0, $.jsx)(o, {
        id: `environmentSetup.review.needsAttentionSummaryCount`,
        defaultMessage: `<label>Needs attention</label> <pendingCount>{count, number}</pendingCount>`,
        description: `Entry to review pending agent-proposed environment configuration changes; label marks text that can truncate and pendingCount highlights the number of unresolved sections`,
        values: { count: g.length, label: mt, pendingCount: pt },
      })),
      (t[11] = g.length),
      (t[12] = V));
  let H;
  t[13] !== L || t[14] !== B || t[15] !== V
    ? ((H = (0, $.jsx)(`button`, {
        className: `flex min-w-0 cursor-interaction items-center gap-1 rounded-sm text-size-chat text-secondary select-none hover:text-default focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
        disabled: L,
        type: `button`,
        onClick: B,
        children: V,
      })),
      (t[13] = L),
      (t[14] = B),
      (t[15] = V),
      (t[16] = H))
    : (H = t[16]);
  let U = H,
    W;
  if (_) {
    let e;
    t[17] === D
      ? (e = t[18])
      : ((e =
          D == null
            ? null
            : (0, yt.createPortal)(
                (0, $.jsx)(`span`, {
                  hidden: !0,
                  "data-environment-setup-review-open": !0,
                }),
                D,
              )),
        (t[17] = D),
        (t[18] = e));
    let n = `${s.draft.id}:${s.draft.revision}`,
      i = b !== `ready` || d || l != null,
      a = b === `pending`,
      o;
    t[19] !== r || t[20] !== n || t[21] !== i || t[22] !== a || t[23] !== g
      ? ((o = (0, $.jsx)(
          ot,
          {
            conversationId: r,
            sections: g,
            disabled: i,
            isLoading: a,
            onClose: j,
          },
          n,
        )),
        (t[19] = r),
        (t[20] = n),
        (t[21] = i),
        (t[22] = a),
        (t[23] = g),
        (t[24] = o))
      : (o = t[24]);
    let c;
    (t[25] !== o || t[26] !== e
      ? ((c = (0, $.jsxs)($.Fragment, { children: [e, o] })),
        (t[25] = o),
        (t[26] = e),
        (t[27] = c))
      : (c = t[27]),
      (W = c));
  } else if (k != null) {
    let e;
    t[28] === D
      ? (e = t[29])
      : ((e =
          D == null
            ? (0, $.jsx)(`span`, {
                "aria-hidden": !0,
                className: `text-secondary`,
                children: (0, $.jsx)(o, {
                  id: `codex.ui.bulletSeparator`,
                  defaultMessage: `·`,
                  description: `Middle dot separator used between inline items`,
                }),
              })
            : null),
        (t[28] = D),
        (t[29] = e));
    let n;
    t[30] !== U || t[31] !== e
      ? ((n = (0, $.jsxs)($.Fragment, { children: [e, U] })),
        (t[30] = U),
        (t[31] = e),
        (t[32] = n))
      : (n = t[32]);
    let r;
    (t[33] !== k || t[34] !== n
      ? ((r = (0, yt.createPortal)(n, k)),
        (t[33] = k),
        (t[34] = n),
        (t[35] = r))
      : (r = t[35]),
      (W = r));
  } else {
    let e;
    (t[36] === U
      ? (e = t[37])
      : ((e = (0, $.jsx)(Te, { children: U })), (t[36] = U), (t[37] = e)),
      (W = e));
  }
  if (!_ && k != null && l == null && !m) return W;
  let K;
  t[38] !== l ||
  t[39] !== m ||
  t[40] !== c ||
  t[41] !== d ||
  t[42] !== I ||
  t[43] !== b
    ? ((K =
        b !== `pending` && (b === `error` || l != null || m)
          ? (0, $.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                (0, $.jsx)(`p`, {
                  className: `text-sm text-danger`,
                  role: `alert`,
                  children: (0, $.jsx)(o, {
                    id: `environmentSetup.review.retry`,
                    defaultMessage: `Couldn’t confirm the saved draft. Try again or open the environment editor`,
                    description: `Error shown when onboarding review cannot refresh or save the current server draft`,
                  }),
                }),
                b === `error` || l != null
                  ? (0, $.jsx)(a, {
                      color: `secondary`,
                      disabled: c || d,
                      size: `compact`,
                      onClick: () => void I(),
                      children: (0, $.jsx)(o, {
                        id: `environmentSetup.review.retryRefresh`,
                        defaultMessage: `Retry`,
                        description: `Button to retry reading the saved environment draft for inline onboarding review`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (t[38] = l),
      (t[39] = m),
      (t[40] = c),
      (t[41] = d),
      (t[42] = I),
      (t[43] = b),
      (t[44] = K))
    : (K = t[44]);
  let q;
  return (
    t[45] !== W || t[46] !== K
      ? ((q = (0, $.jsxs)(`div`, {
          className: `mb-2 flex min-w-0 flex-col gap-2`,
          children: [W, K],
        })),
        (t[45] = W),
        (t[46] = K),
        (t[47] = q))
      : (q = t[47]),
    q
  );
}
function pt(e) {
  return (0, $.jsx)(`span`, { className: `shrink-0 text-info`, children: e });
}
function mt(e) {
  return (0, $.jsx)(`span`, { className: `truncate-text`, children: e });
}
function ht() {
  return !1;
}
function gt() {
  return !0;
}
var _t, vt, yt, $;
function bt() {
  return (bt = e(() => {
    ((_t = b()),
      h(),
      (vt = p()),
      (yt = l()),
      s(),
      F(),
      c(),
      we(),
      i(),
      he(),
      ge(),
      pe(),
      _e(),
      dt(),
      k(),
      ($ = m()));
  }))();
}
bt();
export { ft as EnvironmentSetupReviewEntry };
//# sourceMappingURL=entry-c7bf5b8badc8.js.map
