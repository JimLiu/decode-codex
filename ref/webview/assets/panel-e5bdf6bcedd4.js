import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as n,
  Ey as r,
  FB as i,
  Fy as a,
  JXt as o,
  LB as s,
  Nin as c,
  Ny as l,
  Oin as u,
  Ty as d,
  cC as ee,
  eln as f,
  f7t as p,
  jB as te,
  kAt as m,
  oC as ne,
  pC as h,
  sfn as g,
  vYt as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
import {
  GD as y,
  GFn as re,
  Gdn as b,
  HD as ie,
  UD as x,
  Ubn as S,
  Udn as C,
  Wdn as w,
  XS as ae,
  ZS as T,
  aO as E,
  iO as D,
  kCn as oe,
  qFn as O,
  rO as k,
  sO as A,
} from "./app-initial-69cd8dbddec5.js";
import {
  Dh as j,
  Eh as M,
  Il as N,
  Ll as P,
  br as F,
  vr as I,
  yr as se,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as L,
  t as ce,
} from "./model-and-reasoning-effort-translations-a7cd15d79855.js";
var R, le;
function z() {
  return (z = e(() => {
    (u(),
      P(),
      (R = f()),
      (le = [
        { value: `on-request`, label: (0, R.jsx)(c, { ...N.onRequest }) },
        { value: `untrusted`, label: (0, R.jsx)(c, { ...N.untrusted }) },
        { value: `never`, label: (0, R.jsx)(c, { ...N.never }) },
      ]));
  }))();
}
function B(e) {
  let t = (0, V.c)(16),
    {
      label: n,
      description: r,
      value: i,
      options: a,
      disabled: o,
      isLoading: s,
      onChange: u,
    } = e,
    d = s !== void 0 && s,
    f;
  if (t[0] !== d || t[1] !== a || t[2] !== i) {
    if (d) {
      let e, n;
      (t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, H.jsx)(`span`, {
            className: `sr-only`,
            children: (0, H.jsx)(c, {
              id: `workPreferences.loadingLabel`,
              defaultMessage: `Loading…`,
              description: `Accessible status while the saved Work model or reasoning effort label is loading`,
            }),
          })),
          (n = (0, H.jsx)(re, {
            as: `span`,
            className: `block w-24`,
            size: `sm`,
          })),
          (t[4] = e),
          (t[5] = n))
        : ((e = t[4]), (n = t[5])),
        (f = (0, H.jsxs)(`span`, { role: `status`, children: [e, n] })));
    } else
      f =
        i == null
          ? (0, H.jsx)(ue, {})
          : (a.find((e) => e.value === i)?.label ??
            (0, H.jsx)(c, {
              id: `workPreferences.unavailableValue`,
              defaultMessage: `Unavailable`,
              description: `Label for a saved Work setting whose value is no longer among the available choices`,
            }));
    ((t[0] = d), (t[1] = a), (t[2] = i), (t[3] = f));
  } else f = t[3];
  let p;
  t[6] !== o || t[7] !== d || t[8] !== u || t[9] !== a || t[10] !== f
    ? ((p = (e) =>
        (0, H.jsxs)(ne, {
          align: `end`,
          disabled: o,
          triggerButton: (0, H.jsx)(ie, {
            ...e,
            "aria-busy": d || void 0,
            disabled: o,
            children: f,
          }),
          children: [
            (0, H.jsx)(ee.Item, {
              onSelect: () => u(null),
              children: (0, H.jsx)(ue, {}),
            }),
            a.map((e) =>
              (0, H.jsx)(
                ee.Item,
                { onSelect: () => u(e.value), children: e.label },
                String(e.value),
              ),
            ),
          ],
        })),
      (t[6] = o),
      (t[7] = d),
      (t[8] = u),
      (t[9] = a),
      (t[10] = f),
      (t[11] = p))
    : (p = t[11]);
  let te;
  return (
    t[12] !== r || t[13] !== n || t[14] !== p
      ? ((te = (0, H.jsx)(l, { label: n, description: r, control: p })),
        (t[12] = r),
        (t[13] = n),
        (t[14] = p),
        (t[15] = te))
      : (te = t[15]),
    te
  );
}
function ue() {
  let e = (0, V.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, H.jsx)(c, {
          id: `workPreferences.current`,
          defaultMessage: `Use default`,
          description: `Reset this saved Work preference to its default behavior`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = g()), u(), h(), O(), a(), y(), (H = f()));
  }))();
}
function W() {
  let e = (0, ge.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, q.jsx)(E, {
          title: (0, q.jsx)(x, { slug: `agent` }),
          children: (0, q.jsx)(G, {}),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function G() {
  let e = (0, ge.c)(14),
    { data: t, isPending: n, error: r, refetch: i } = v(b),
    { mutate: a, isPending: o, error: s } = v(w),
    c;
  e[0] === n
    ? (c = e[1])
    : ((c = n ? (0, q.jsx)(k, {}) : null), (e[0] = n), (e[1] = c));
  let l;
  e[2] !== r || e[3] !== i || e[4] !== s
    ? ((l =
        r != null || s != null
          ? (0, q.jsx)(M, {
              operation: s == null ? `load` : `save`,
              onReload: () => {
                i();
              },
            })
          : null),
      (e[2] = r),
      (e[3] = i),
      (e[4] = s),
      (e[5] = l))
    : (l = e[5]);
  let u;
  e[6] !== t || e[7] !== o || e[8] !== a
    ? ((u =
        t == null
          ? null
          : (0, q.jsx)(K, { settings: t.settings, disabled: o, onUpdate: a })),
      (e[6] = t),
      (e[7] = o),
      (e[8] = a),
      (e[9] = u))
    : (u = e[9]);
  let d;
  return (
    e[10] !== c || e[11] !== l || e[12] !== u
      ? ((d = (0, q.jsxs)(q.Fragment, { children: [c, l, u] })),
        (e[10] = c),
        (e[11] = l),
        (e[12] = u),
        (e[13] = d))
      : (d = e[13]),
    d
  );
}
function K(e) {
  let t = (0, ge.c)(121),
    { settings: n, disabled: r, onUpdate: i } = e,
    { data: a, isPending: s } = v(oe),
    u,
    f,
    p,
    m,
    h,
    g,
    _,
    y,
    b,
    x,
    S,
    C;
  if (t[0] !== r || t[1] !== s || t[2] !== a || t[3] !== i || t[4] !== n) {
    let e = (0, _e.default)(
        [
          ...(a?.options ?? []),
          ...(a?.versionOptions?.flatMap(he) ?? []),
          ...(a?.internalOptions ?? []),
        ],
        me,
      ),
      v = n?.enabledReasoningEfforts ?? o.enabledReasoningEfforts.default,
      w = a == null ? void 0 : se(a),
      T =
        a?.modelConfigBySlug?.[n?.model ?? a.defaultModelSlug]?.thinkingEfforts,
      E = n?.model ?? a?.defaultModelSlug;
    h = te(E, E == null ? void 0 : a?.serviceTiersByModelSlug?.[E]).flatMap(pe);
    let D;
    if (s)
      D = (0, q.jsx)(re, { as: `span`, className: `block w-24`, size: `sm` });
    else if (w == null)
      D = (0, q.jsx)(c, {
        id: `workPreferences.unavailableValue`,
        defaultMessage: `Unavailable`,
        description: `Label for a saved Work setting whose value is no longer among the available choices`,
      });
    else if (n?.enabledReasoningEfforts == null) D = (0, q.jsx)(ue, {});
    else {
      let e;
      t[17] === v
        ? (e = t[18])
        : ((e = (e) => v.includes(e)), (t[17] = v), (t[18] = e));
      let n = w.filter(e),
        r;
      (t[19] === n
        ? (r = t[20])
        : ((r = { count: n.length }), (t[19] = n), (t[20] = r)),
        (D = (0, q.jsx)(c, {
          id: `workPreferences.effortCount`,
          defaultMessage: `{count, plural, one {# selected} other {# selected}}`,
          description: `Number of reasoning effort levels enabled in Work model controls`,
          values: r,
        })));
    }
    ((m = ae), (p = ae.Content), (f = d));
    let oe;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((oe = (0, q.jsx)(c, {
          id: `workPreferences.model`,
          defaultMessage: `Model`,
          description: `Default model for new Work tasks`,
        })),
        (t[21] = oe))
      : (oe = t[21]);
    let O = n?.model,
      k = s && n?.model != null,
      A = e.map(fe),
      j = r || a == null,
      M;
    (t[22] === i
      ? (M = t[23])
      : ((M = (e) => i({ model: e, reasoningEffort: null })),
        (t[22] = i),
        (t[23] = M)),
      t[24] !== k || t[25] !== A || t[26] !== j || t[27] !== M || t[28] !== O
        ? ((y = (0, q.jsx)(B, {
            label: oe,
            value: O,
            isLoading: k,
            options: A,
            disabled: j,
            onChange: M,
          })),
          (t[24] = k),
          (t[25] = A),
          (t[26] = j),
          (t[27] = M),
          (t[28] = O),
          (t[29] = y))
        : (y = t[29]));
    let N;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((N = (0, q.jsx)(c, {
          id: `workPreferences.reasoning`,
          defaultMessage: `Default reasoning effort`,
          description: `Default thinking effort for new Work tasks with the selected model`,
        })),
        (t[30] = N))
      : (N = t[30]);
    let P = n?.reasoningEffort,
      F = s && n?.reasoningEffort != null,
      I;
    t[31] === T ? (I = t[32]) : ((I = T ?? []), (t[31] = T), (t[32] = I));
    let L;
    t[33] === I ? (L = t[34]) : ((L = I.map(de)), (t[33] = I), (t[34] = L));
    let R = r || T == null || T.length === 0,
      z;
    (t[35] === i
      ? (z = t[36])
      : ((z = (e) => i({ reasoningEffort: e })), (t[35] = i), (t[36] = z)),
      t[37] !== P || t[38] !== F || t[39] !== L || t[40] !== R || t[41] !== z
        ? ((b = (0, q.jsx)(B, {
            label: N,
            value: P,
            isLoading: F,
            options: L,
            disabled: R,
            onChange: z,
          })),
          (t[37] = P),
          (t[38] = F),
          (t[39] = L),
          (t[40] = R),
          (t[41] = z),
          (t[42] = b))
        : (b = t[42]));
    let V;
    (t[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((V = (0, q.jsx)(c, {
          id: `workPreferences.availableEfforts`,
          defaultMessage: `Efforts shown in model picker`,
          description: `Reasoning effort levels displayed in Work model controls`,
        })),
        (t[43] = V))
      : (V = t[43]),
      t[44] !== w ||
      t[45] !== r ||
      t[46] !== D ||
      t[47] !== v ||
      t[48] !== s ||
      t[49] !== i
        ? ((x = (0, q.jsx)(l, {
            label: V,
            control: (e) =>
              (0, q.jsxs)(ne, {
                align: `end`,
                disabled: r || w == null,
                triggerButton: (0, q.jsx)(ie, {
                  ...e,
                  "aria-busy": s || void 0,
                  disabled: r || w == null,
                  children: D,
                }),
                children: [
                  (0, q.jsx)(ee.Item, {
                    onSelect: () => i({ enabledReasoningEfforts: null }),
                    children: (0, q.jsx)(ue, {}),
                  }),
                  w?.map((e) =>
                    (0, q.jsx)(
                      ee.CheckboxItem,
                      {
                        checked: v.includes(e),
                        onCheckedChange: (t) =>
                          i({
                            enabledReasoningEfforts: t
                              ? [...v, e]
                              : v.filter((t) => t !== e),
                          }),
                        children: (0, q.jsx)(ce, { effort: e }),
                      },
                      e,
                    ),
                  ),
                ],
              }),
          })),
          (t[44] = w),
          (t[45] = r),
          (t[46] = D),
          (t[47] = v),
          (t[48] = s),
          (t[49] = i),
          (t[50] = x))
        : (x = t[50]));
    let H, U;
    t[51] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((H = (0, q.jsx)(c, {
          id: `workPreferences.localApprovalPolicy`,
          defaultMessage: `Local approval policy`,
          description: `Approval policy for Work tasks executing on the user's computer`,
        })),
        (U = (0, q.jsx)(c, {
          id: `workPreferences.localApprovalPolicyDescription`,
          defaultMessage: `Applies to native Work tasks. Classic Work currently forwards only on-request approvals`,
          description: `Distinguishes native Work approval support from the existing classic Work forwarding limitation`,
        })),
        (t[51] = H),
        (t[52] = U))
      : ((H = t[51]), (U = t[52]));
    let W = n?.approvalPolicy,
      G;
    (t[53] === i
      ? (G = t[54])
      : ((G = (e) => i({ approvalPolicy: e })), (t[53] = i), (t[54] = G)),
      t[55] !== r || t[56] !== W || t[57] !== G
        ? ((S = (0, q.jsx)(B, {
            label: H,
            description: U,
            value: W,
            options: le,
            disabled: r,
            onChange: G,
          })),
          (t[55] = r),
          (t[56] = W),
          (t[57] = G),
          (t[58] = S))
        : (S = t[58]));
    let K;
    (t[59] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((K = [`showUltraInModelPickerSlider`, `localBrowserUse`]), (t[59] = K))
      : (K = t[59]),
      t[60] !== r || t[61] !== i || t[62] !== n
        ? ((C = K.map((e) =>
            (0, q.jsx)(
              B,
              {
                label: (0, q.jsx)(c, { ...J[e] }),
                value: n?.[e],
                options: [
                  { value: !1, label: (0, q.jsx)(c, { ...J.off }) },
                  { value: !0, label: (0, q.jsx)(c, { ...J.on }) },
                ],
                disabled: r,
                onChange: (t) => i({ [e]: t }),
              },
              e,
            ),
          )),
          (t[60] = r),
          (t[61] = i),
          (t[62] = n),
          (t[63] = C))
        : (C = t[63]),
      (u = B),
      t[64] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, q.jsx)(c, {
            id: `workPreferences.speed`,
            defaultMessage: `Speed`,
            description: `Default execution speed for Work`,
          })),
          (t[64] = g))
        : (g = t[64]),
      (_ =
        a != null &&
        n?.serviceTier != null &&
        !h.some((e) => e.value === n.serviceTier)
          ? (0, q.jsx)(c, {
              id: `workPreferences.unavailableSpeed`,
              defaultMessage: `Your saved speed isn’t available for this model or account. Standard will be used`,
              description: `Explains that a saved Work speed is unavailable for the selected model or current account and new tasks will fall back to Standard speed`,
            })
          : void 0),
      (t[0] = r),
      (t[1] = s),
      (t[2] = a),
      (t[3] = i),
      (t[4] = n),
      (t[5] = u),
      (t[6] = f),
      (t[7] = p),
      (t[8] = m),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _),
      (t[12] = y),
      (t[13] = b),
      (t[14] = x),
      (t[15] = S),
      (t[16] = C));
  } else
    ((u = t[5]),
      (f = t[6]),
      (p = t[7]),
      (m = t[8]),
      (h = t[9]),
      (g = t[10]),
      (_ = t[11]),
      (y = t[12]),
      (b = t[13]),
      (x = t[14]),
      (S = t[15]),
      (C = t[16]));
  let w = n?.serviceTier,
    T = s && n?.serviceTier != null,
    E = r || a == null,
    D;
  t[65] === i
    ? (D = t[66])
    : ((D = (e) => i({ serviceTier: e })), (t[65] = i), (t[66] = D));
  let O;
  t[67] !== u ||
  t[68] !== h ||
  t[69] !== g ||
  t[70] !== E ||
  t[71] !== D ||
  t[72] !== _ ||
  t[73] !== w ||
  t[74] !== T
    ? ((O = (0, q.jsx)(u, {
        label: g,
        description: _,
        value: w,
        isLoading: T,
        options: h,
        disabled: E,
        onChange: D,
      })),
      (t[67] = u),
      (t[68] = h),
      (t[69] = g),
      (t[70] = E),
      (t[71] = D),
      (t[72] = _),
      (t[73] = w),
      (t[74] = T),
      (t[75] = O))
    : (O = t[75]);
  let k;
  t[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, q.jsx)(c, {
        id: `workPreferences.sandbox`,
        defaultMessage: `Local file access`,
        description: `Default filesystem sandbox for local tools in Work`,
      })),
      (t[76] = k))
    : (k = t[76]);
  let A = n?.sandboxMode,
    j;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = { value: `read-only`, label: (0, q.jsx)(c, { ...N.readOnly }) }),
      (t[77] = j))
    : (j = t[77]);
  let M;
  t[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = [
        j,
        {
          value: `workspace-write`,
          label: (0, q.jsx)(c, { ...N.workspaceWrite }),
        },
      ]),
      (t[78] = M))
    : (M = t[78]);
  let P;
  t[79] === i
    ? (P = t[80])
    : ((P = (e) => i({ sandboxMode: e })), (t[79] = i), (t[80] = P));
  let F;
  t[81] !== r || t[82] !== A || t[83] !== P
    ? ((F = (0, q.jsx)(B, {
        label: k,
        value: A,
        options: M,
        disabled: r,
        onChange: P,
      })),
      (t[81] = r),
      (t[82] = A),
      (t[83] = P),
      (t[84] = F))
    : (F = t[84]);
  let I;
  t[85] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, q.jsx)(c, {
        id: `workPreferences.network`,
        defaultMessage: `Local network access`,
        description: `Network access for sandboxed local tools in Work`,
      })),
      (t[85] = I))
    : (I = t[85]);
  let L = n?.networkAccess,
    R;
  t[86] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = { value: !1, label: (0, q.jsx)(c, { ...J.off }) }), (t[86] = R))
    : (R = t[86]);
  let z;
  t[87] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = [R, { value: !0, label: (0, q.jsx)(c, { ...J.on }) }]), (t[87] = z))
    : (z = t[87]);
  let V;
  t[88] === i
    ? (V = t[89])
    : ((V = (e) => i({ networkAccess: e })), (t[88] = i), (t[89] = V));
  let H;
  t[90] !== r || t[91] !== L || t[92] !== V
    ? ((H = (0, q.jsx)(B, {
        label: I,
        value: L,
        options: z,
        disabled: r,
        onChange: V,
      })),
      (t[90] = r),
      (t[91] = L),
      (t[92] = V),
      (t[93] = H))
    : (H = t[93]);
  let U;
  t[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, q.jsx)(c, {
        id: `workPreferences.search`,
        defaultMessage: `Local web search`,
        description: `Web search setting for the local Work executor`,
      })),
      (t[94] = U))
    : (U = t[94]);
  let W = n?.webSearch,
    G;
  t[95] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = { value: `disabled`, label: (0, q.jsx)(c, { ...J.off }) }),
      (t[95] = G))
    : (G = t[95]);
  let K;
  t[96] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = {
        value: `cached`,
        label: (0, q.jsx)(c, { ...N.webSearchCached }),
      }),
      (t[96] = K))
    : (K = t[96]);
  let Y;
  t[97] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = [
        G,
        K,
        { value: `live`, label: (0, q.jsx)(c, { ...N.webSearchLive }) },
      ]),
      (t[97] = Y))
    : (Y = t[97]);
  let X;
  t[98] === i
    ? (X = t[99])
    : ((X = (e) => i({ webSearch: e })), (t[98] = i), (t[99] = X));
  let Z;
  t[100] !== r || t[101] !== W || t[102] !== X
    ? ((Z = (0, q.jsx)(B, {
        label: U,
        value: W,
        options: Y,
        disabled: r,
        onChange: X,
      })),
      (t[100] = r),
      (t[101] = W),
      (t[102] = X),
      (t[103] = Z))
    : (Z = t[103]);
  let Q;
  t[104] !== f ||
  t[105] !== O ||
  t[106] !== F ||
  t[107] !== H ||
  t[108] !== y ||
  t[109] !== Z ||
  t[110] !== b ||
  t[111] !== x ||
  t[112] !== S ||
  t[113] !== C
    ? ((Q = (0, q.jsxs)(f, { children: [y, b, x, S, C, O, F, H, Z] })),
      (t[104] = f),
      (t[105] = O),
      (t[106] = F),
      (t[107] = H),
      (t[108] = y),
      (t[109] = Z),
      (t[110] = b),
      (t[111] = x),
      (t[112] = S),
      (t[113] = C),
      (t[114] = Q))
    : (Q = t[114]);
  let $;
  t[115] !== p || t[116] !== Q
    ? (($ = (0, q.jsx)(p, { children: Q })),
      (t[115] = p),
      (t[116] = Q),
      (t[117] = $))
    : ($ = t[117]);
  let ve;
  return (
    t[118] !== m || t[119] !== $
      ? ((ve = (0, q.jsx)(m, { children: $ })),
        (t[118] = m),
        (t[119] = $),
        (t[120] = ve))
      : (ve = t[120]),
    ve
  );
}
function de(e) {
  return {
    value: e.thinking_effort,
    label: (0, q.jsx)(ce, { effort: I[e.thinking_effort] }),
  };
}
function fe(e) {
  return {
    value: e.slug,
    label:
      (e.modelTitle === void 0 ? (e.selectedLabel ?? e.title) : e.modelTitle) ??
      (0, q.jsx)(c, {
        id: `workPreferences.unnamedModel`,
        defaultMessage: `Model`,
        description: `Label for an available Work model with no catalog display name, in Work preferences`,
      }),
  };
}
function pe(e) {
  let t = e.value == null ? `standard` : e.iconKind;
  return t == null
    ? []
    : [{ value: t, label: (0, q.jsx)(c, { ...s[`${t}Label`] }) }];
}
function me(e) {
  return e.slug;
}
function he(e) {
  return e.options;
}
var ge, _e, q, J;
function Y() {
  return (Y = e(() => {
    ((ge = g()),
      (_e = t(m(), 1)),
      p(),
      _(),
      u(),
      S(),
      F(),
      L(),
      h(),
      O(),
      A(),
      P(),
      T(),
      D(),
      a(),
      y(),
      r(),
      i(),
      z(),
      j(),
      U(),
      C(),
      (q = f()),
      (J = n({
        showUltraInModelPickerSlider: {
          id: `workPreferences.showUltra`,
          defaultMessage: `Ultra in model picker slider`,
          description: `Whether Work model sliders offer Ultra effort`,
        },
        localBrowserUse: {
          id: `workPreferences.localBrowser`,
          defaultMessage: `Local browser use`,
          description: `Browser access on the user's computer in Work`,
        },
        off: {
          id: `workPreferences.off`,
          defaultMessage: `Off`,
          description: `Disable this Work capability`,
        },
        on: {
          id: `workPreferences.on`,
          defaultMessage: `On`,
          description: `Enable this Work capability subject to existing restrictions`,
        },
      })));
  }))();
}
export { Y as i, G as n, W as r, K as t };
//# sourceMappingURL=panel-e5bdf6bcedd4.js.map
