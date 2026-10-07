import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bvt as n,
  Ejt as r,
  Ey as i,
  Fy as a,
  GS as ee,
  Gvt as o,
  KS as s,
  LE as c,
  ME as l,
  NE as u,
  Nin as d,
  Ny as f,
  Oin as p,
  PE as m,
  Q3 as h,
  QJt as g,
  QT as _,
  RE as v,
  Rin as y,
  Ty as b,
  US as te,
  WS as ne,
  XT as x,
  Y5t as S,
  YS as re,
  ZJt as C,
  ZS as ie,
  _Yt as ae,
  a_t as w,
  cC as T,
  cfn as E,
  dYt as oe,
  eC as se,
  eln as D,
  f7t as O,
  gYt as k,
  i6 as A,
  i7t as ce,
  kjt as j,
  l_t as le,
  oC as M,
  o_t as ue,
  pC as N,
  qS as de,
  sfn as P,
  tC as F,
  uYt as I,
  vm as fe,
  vtt as L,
  y7t as pe,
  ym as R,
} from "./app-shared-122c56612a72.js";
import {
  AAn as me,
  Fhn as z,
  Jln as B,
  Ntt as he,
  X7 as ge,
  Yln as V,
  Z7 as _e,
  aO as ve,
  dO as ye,
  eyn as H,
  jAn as U,
  ktt as be,
  sO as W,
  tyn as G,
  uO as xe,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as K,
  i as Se,
  n as Ce,
  o as we,
  r as Te,
  t as Ee,
} from "./title-ea935127ee49.js";
function De(e) {
  let t = (0, Oe.c)(38),
    {
      action: n,
      options: r,
      disabled: i,
      fieldId: a,
      labelledBy: ee,
      describedBy: o,
      onChange: s,
      onEdit: c,
      onDelete: u,
    } = e,
    f;
  if (t[0] !== n || t[1] !== r) {
    let e;
    (t[3] === n
      ? (e = t[4])
      : ((e = (e) => e.value === n), (t[3] = n), (t[4] = e)),
      (f = r.find(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = f));
  } else f = t[2];
  let p = f,
    m = a == null ? `max-w-full` : `w-full justify-between`,
    g;
  t[5] === p?.title
    ? (g = t[6])
    : ((g =
        p?.title ??
        (0, q.jsx)(d, {
          id: `settings.userRules.selectAction`,
          defaultMessage: `Choose an action`,
          description: `Placeholder when a saved rule action is no longer in the available action catalog`,
        })),
      (t[5] = p?.title),
      (t[6] = g));
  let _;
  t[7] === g
    ? (_ = t[8])
    : ((_ = (0, q.jsx)(`span`, { className: `min-w-0 truncate`, children: g })),
      (t[7] = g),
      (t[8] = _));
  let v;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, q.jsx)(A, {})), (t[9] = v))
    : (v = t[9]);
  let y;
  t[10] !== o ||
  t[11] !== i ||
  t[12] !== a ||
  t[13] !== ee ||
  t[14] !== m ||
  t[15] !== _
    ? ((y = (0, q.jsxs)(l, {
        id: a,
        "aria-labelledby": ee,
        "aria-describedby": o,
        color: `outline`,
        size: `dialogAction`,
        disabled: i,
        className: m,
        children: [_, v],
      })),
      (t[10] = o),
      (t[11] = i),
      (t[12] = a),
      (t[13] = ee),
      (t[14] = m),
      (t[15] = _),
      (t[16] = y))
    : (y = t[16]);
  let b;
  if (t[17] !== n || t[18] !== s || t[19] !== r) {
    let e;
    (t[21] !== n || t[22] !== s
      ? ((e = (e) =>
          (0, q.jsx)(
            T.Item,
            {
              allowWrap: !0,
              subTextAllowWrap: !0,
              SubText: (0, q.jsx)(q.Fragment, { children: e.description }),
              rightIcon: e.value === n ? (0, q.jsx)(h, {}) : void 0,
              onSelect: () => s(e.value),
              children: e.title,
            },
            e.value,
          )),
        (t[21] = n),
        (t[22] = s),
        (t[23] = e))
      : (e = t[23]),
      (b = r.map(e)),
      (t[17] = n),
      (t[18] = s),
      (t[19] = r),
      (t[20] = b));
  } else b = t[20];
  let te;
  t[24] !== u || t[25] !== c
    ? ((te = c != null || u != null ? (0, q.jsx)(T.Separator, {}) : null),
      (t[24] = u),
      (t[25] = c),
      (t[26] = te))
    : (te = t[26]);
  let ne;
  t[27] === c
    ? (ne = t[28])
    : ((ne =
        c == null
          ? null
          : (0, q.jsx)(T.Item, {
              onSelect: c,
              children: (0, q.jsx)(d, {
                id: `settings.userRules.edit`,
                defaultMessage: `Edit rule`,
                description: `Edit a custom rule's text and action`,
              }),
            })),
      (t[27] = c),
      (t[28] = ne));
  let x;
  t[29] === u
    ? (x = t[30])
    : ((x =
        u == null
          ? null
          : (0, q.jsx)(T.Item, {
              tone: `destructive`,
              onSelect: u,
              children: (0, q.jsx)(d, {
                id: `settings.userRules.delete`,
                defaultMessage: `Delete rule`,
                description: `Open confirmation to delete one custom rule`,
              }),
            })),
      (t[29] = u),
      (t[30] = x));
  let S;
  return (
    t[31] !== i ||
    t[32] !== x ||
    t[33] !== y ||
    t[34] !== b ||
    t[35] !== te ||
    t[36] !== ne
      ? ((S = (0, q.jsxs)(M, {
          align: `end`,
          contentWidth: `panelWide`,
          size: `inset`,
          disabled: i,
          triggerButton: y,
          children: [b, te, ne, x],
        })),
        (t[31] = i),
        (t[32] = x),
        (t[33] = y),
        (t[34] = b),
        (t[35] = te),
        (t[36] = ne),
        (t[37] = S))
      : (S = t[37]),
    S
  );
}
var Oe, q;
function ke() {
  return (ke = e(() => {
    ((Oe = P()), p(), m(), N(), L(), (q = D()));
  }))();
}
function Ae() {
  let e = (0, je.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, J.jsx)(`p`, {
          className: `text-sm text-secondary select-none`,
          role: `status`,
          children: (0, J.jsx)(d, {
            id: `settings.userRules.readOnly`,
            defaultMessage: `Custom rules can't be edited right now.`,
            description: `Notice in Custom rules settings when editing is unavailable. Saved rules remain visible.`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var je, J;
function Me() {
  return (Me = e(() => {
    ((je = P()), p(), (J = D()));
  }))();
}
function Ne(e) {
  let t = (0, Pe.c)(93),
    {
      rule: n,
      options: r,
      busy: i,
      blocked: a,
      error: o,
      onClose: c,
      onSave: u,
    } = e,
    f = y(),
    p = pe(we),
    m = (0, Y.useId)(),
    h = (0, Y.useId)(),
    g = (0, Y.useId)(),
    _ = (0, Y.useId)(),
    [v, b] = (0, Y.useState)(n?.text ?? ``),
    [x, S] = (0, Y.useState)(n?.action ?? `always_ask`),
    re = v !== (n?.text ?? ``) || x !== (n?.action ?? `always_ask`);
  he(`personalization.user-rules`, re || i);
  let C, ae;
  t[0] === v
    ? ((C = t[1]), (ae = t[2]))
    : ((C = v.trim()),
      (ae = Array.from(C)),
      (t[0] = v),
      (t[1] = C),
      (t[2] = ae));
  let w = ae.length,
    T = w > Z && C !== n?.text,
    E;
  t[3] !== x ||
  t[4] !== a ||
  t[5] !== i ||
  t[6] !== C ||
  t[7] !== r ||
  t[8] !== n ||
  t[9] !== T
    ? ((E =
        !i &&
        !a &&
        C.length > 0 &&
        !T &&
        r.some((e) => e.value === x) &&
        (n == null || C !== n.text || x !== n.action)),
      (t[3] = x),
      (t[4] = a),
      (t[5] = i),
      (t[6] = C),
      (t[7] = r),
      (t[8] = n),
      (t[9] = T),
      (t[10] = E))
    : (E = t[10]);
  let oe = E,
    D;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = { "aria-describedby": void 0 }), (t[11] = D))
    : (D = t[11]);
  let O = !i,
    k;
  t[12] !== i || t[13] !== c
    ? ((k = (e) => {
        !e && !i && c();
      }),
      (t[12] = i),
      (t[13] = c),
      (t[14] = k))
    : (k = t[14]);
  let A;
  t[15] !== x || t[16] !== oe || t[17] !== C || t[18] !== u || t[19] !== n?.id
    ? ((A = (e) => {
        (e.preventDefault(), oe && u({ id: n?.id, text: C, action: x }));
      }),
      (t[15] = x),
      (t[16] = oe),
      (t[17] = C),
      (t[18] = u),
      (t[19] = n?.id),
      (t[20] = A))
    : (A = t[20]);
  let ce;
  t[21] === n
    ? (ce = t[22])
    : ((ce = (0, X.jsx)(ee, {
        title: (0, X.jsx)(se, {
          children:
            n == null
              ? (0, X.jsx)(d, {
                  id: `settings.userRules.addRule`,
                  defaultMessage: `Add rule`,
                  description: `Title and submit button for creating a custom rule`,
                })
              : (0, X.jsx)(d, {
                  id: `settings.userRules.edit`,
                  defaultMessage: `Edit rule`,
                  description: `Edit a custom rule's text and action`,
                }),
        }),
      })),
      (t[21] = n),
      (t[22] = ce));
  let j = p != null,
    le;
  t[23] !== p || t[24] !== j
    ? ((le = (0, X.jsx)(d, {
        id: `settings.userRules.whenWithAssistantName.productName`,
        defaultMessage: `When {hasAssistantName, select, true {{assistantName}} other {your {dot}}} wants to:`,
        description: `Label above the action text field in the custom rule dialog. assistantName is the user-chosen name of their primary dot; preserve its capitalization. When no name is available, dot is the untranslated term for the user's agent.`,
        values: { dot: `dot`, hasAssistantName: j, assistantName: p },
      })),
      (t[23] = p),
      (t[24] = j),
      (t[25] = le))
    : (le = t[25]);
  let M;
  t[26] !== le || t[27] !== m
    ? ((M = (0, X.jsx)(`label`, {
        className: `text-sm font-medium text-default select-none`,
        htmlFor: m,
        children: le,
      })),
      (t[26] = le),
      (t[27] = m),
      (t[28] = M))
    : (M = t[28]);
  let ue = T ? `${h} ${g}` : h,
    N = T || void 0,
    P;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => b(e.target.value)), (t[29] = P))
    : (P = t[29]);
  let F;
  t[30] === f
    ? (F = t[31])
    : ((F = f.formatMessage({
        id: `settings.userRules.example`,
        defaultMessage: `e.g. write an email for me`,
        description: `Example action in the custom rule text field`,
      })),
      (t[30] = f),
      (t[31] = F));
  let I;
  t[32] !== i ||
  t[33] !== ue ||
  t[34] !== N ||
  t[35] !== F ||
  t[36] !== v ||
  t[37] !== m
    ? ((I = (0, X.jsx)(B, {
        id: m,
        "aria-describedby": ue,
        "aria-invalid": N,
        autoFocus: !0,
        variant: `settings`,
        rows: 3,
        disabled: i,
        value: v,
        onChange: P,
        placeholder: F,
      })),
      (t[32] = i),
      (t[33] = ue),
      (t[34] = N),
      (t[35] = F),
      (t[36] = v),
      (t[37] = m),
      (t[38] = I))
    : (I = t[38]);
  let fe;
  t[39] === w
    ? (fe = t[40])
    : ((fe = (0, X.jsx)(d, {
        id: `settings.userRules.characterCount`,
        defaultMessage: `{count, number} / {limit, number}`,
        description: `Current character count followed by the maximum for a custom rule. Count excludes leading and trailing whitespace.`,
        values: { count: w, limit: Z },
      })),
      (t[39] = w),
      (t[40] = fe));
  let L;
  t[41] !== fe || t[42] !== h
    ? ((L = (0, X.jsx)(`p`, {
        id: h,
        className: `text-xs text-secondary select-none`,
        children: fe,
      })),
      (t[41] = fe),
      (t[42] = h),
      (t[43] = L))
    : (L = t[43]);
  let R;
  t[44] !== g || t[45] !== T
    ? ((R = T
        ? (0, X.jsx)(`p`, {
            id: g,
            className: `text-sm text-danger`,
            role: `alert`,
            children: (0, X.jsx)(d, {
              id: `settings.userRules.textTooLong`,
              defaultMessage: `This rule is too long. Shorten it to continue`,
              description: `Error below a custom rule's text field when newly entered text exceeds 400 characters. Ask the user to shorten it before saving.`,
            }),
          })
        : null),
      (t[44] = g),
      (t[45] = T),
      (t[46] = R))
    : (R = t[46]);
  let me;
  t[47] !== M || t[48] !== I || t[49] !== L || t[50] !== R
    ? ((me = (0, X.jsx)(s, {
        spacing: `large`,
        children: (0, X.jsxs)(de, { children: [M, I, L, R] }),
      })),
      (t[47] = M),
      (t[48] = I),
      (t[49] = L),
      (t[50] = R),
      (t[51] = me))
    : (me = t[51]);
  let z = p != null,
    ge;
  t[52] !== p || t[53] !== z
    ? ((ge = (0, X.jsx)(d, {
        id: `settings.userRules.shouldWithAssistantName.productName`,
        defaultMessage: `{hasAssistantName, select, true {{assistantName}} other {Your {dot}}} should:`,
        description: `Label above the menu for how the user's primary dot should handle an action in the custom rule dialog. assistantName is the dot's user-chosen name; preserve its capitalization. When no name is available, dot is the untranslated term for the user's agent.`,
        values: { dot: `dot`, hasAssistantName: z, assistantName: p },
      })),
      (t[52] = p),
      (t[53] = z),
      (t[54] = ge))
    : (ge = t[54]);
  let V;
  t[55] !== _ || t[56] !== ge
    ? ((V = (0, X.jsx)(`label`, {
        className: `text-sm font-medium text-default select-none`,
        htmlFor: _,
        children: ge,
      })),
      (t[55] = _),
      (t[56] = ge),
      (t[57] = V))
    : (V = t[57]);
  let _e;
  t[58] !== x || t[59] !== _ || t[60] !== i || t[61] !== r
    ? ((_e = (0, X.jsx)(De, {
        fieldId: _,
        options: r,
        action: x,
        disabled: i,
        onChange: S,
      })),
      (t[58] = x),
      (t[59] = _),
      (t[60] = i),
      (t[61] = r),
      (t[62] = _e))
    : (_e = t[62]);
  let ve;
  t[63] !== V || t[64] !== _e
    ? ((ve = (0, X.jsx)(s, {
        spacing: `large`,
        children: (0, X.jsxs)(de, { children: [V, _e] }),
      })),
      (t[63] = V),
      (t[64] = _e),
      (t[65] = ve))
    : (ve = t[65]);
  let ye;
  t[66] === o
    ? (ye = t[67])
    : ((ye = o == null ? null : (0, X.jsx)(s, { children: o })),
      (t[66] = o),
      (t[67] = ye));
  let H;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, X.jsx)(d, {
        id: `settings.userRules.cancel`,
        defaultMessage: `Cancel`,
        description: `Close the rule dialog without saving changes`,
      })),
      (t[68] = H))
    : (H = t[68]);
  let U;
  t[69] !== i || t[70] !== c
    ? ((U = (0, X.jsx)(l, {
        color: `outline`,
        size: `dialogAction`,
        disabled: i,
        onClick: c,
        children: H,
      })),
      (t[69] = i),
      (t[70] = c),
      (t[71] = U))
    : (U = t[71]);
  let be = !oe,
    W;
  t[72] === n
    ? (W = t[73])
    : ((W =
        n == null
          ? (0, X.jsx)(d, {
              id: `settings.userRules.addRule`,
              defaultMessage: `Add rule`,
              description: `Title and submit button for creating a custom rule`,
            })
          : (0, X.jsx)(d, {
              id: `settings.userRules.save`,
              defaultMessage: `Save`,
              description: `Save edits to one custom rule`,
            })),
      (t[72] = n),
      (t[73] = W));
  let G;
  t[74] !== i || t[75] !== be || t[76] !== W
    ? ((G = (0, X.jsx)(l, {
        type: `submit`,
        color: `primary`,
        size: `dialogAction`,
        loading: i,
        disabled: be,
        children: W,
      })),
      (t[74] = i),
      (t[75] = be),
      (t[76] = W),
      (t[77] = G))
    : (G = t[77]);
  let xe;
  t[78] !== U || t[79] !== G
    ? ((xe = (0, X.jsx)(s, {
        spacing: `large`,
        children: (0, X.jsxs)(ne, { children: [U, G] }),
      })),
      (t[78] = U),
      (t[79] = G),
      (t[80] = xe))
    : (xe = t[80]);
  let K;
  t[81] !== me ||
  t[82] !== ve ||
  t[83] !== ye ||
  t[84] !== xe ||
  t[85] !== A ||
  t[86] !== ce
    ? ((K = (0, X.jsxs)(te, {
        as: `form`,
        size: `viewport`,
        onSubmit: A,
        children: [ce, me, ve, ye, xe],
      })),
      (t[81] = me),
      (t[82] = ve),
      (t[83] = ye),
      (t[84] = xe),
      (t[85] = A),
      (t[86] = ce),
      (t[87] = K))
    : (K = t[87]);
  let Se;
  return (
    t[88] !== i || t[89] !== K || t[90] !== O || t[91] !== k
      ? ((Se = (0, X.jsx)(ie, {
          open: !0,
          variant: `chatgpt`,
          size: `large`,
          contentProps: D,
          showDialogClose: O,
          shouldIgnoreClickOutside: i,
          onOpenChange: k,
          children: K,
        })),
        (t[88] = i),
        (t[89] = K),
        (t[90] = O),
        (t[91] = k),
        (t[92] = Se))
      : (Se = t[92]),
    Se
  );
}
var Pe, Y, X, Z;
function Fe() {
  return (Fe = e(() => {
    ((Pe = P()),
      O(),
      (Y = E()),
      p(),
      m(),
      F(),
      re(),
      V(),
      be(),
      z(),
      ke(),
      K(),
      (X = D()),
      (Z = 400));
  }))();
}
function Ie(e) {
  let r = (0, ze.c)(133),
    { accountId: i, userId: a, onClose: o } = e,
    u = ce(),
    p = ae(),
    m = pe(le),
    h = pe(we),
    _ = pe(ue),
    v;
  r[0] !== i || r[1] !== h || r[2] !== m || r[3] !== a
    ? ((v = Se(i, a, m, h)),
      (r[0] = i),
      (r[1] = h),
      (r[2] = m),
      (r[3] = a),
      (r[4] = v))
    : (v = r[4]);
  let y = v,
    S = !_,
    re;
  r[5] !== y || r[6] !== S
    ? ((re = { ...y, enabled: S, staleTime: 0 }),
      (r[5] = y),
      (r[6] = S),
      (r[7] = re))
    : (re = r[7]);
  let {
      data: C,
      error: w,
      isFetchedAfterMount: T,
      isFetching: E,
      isPlaceholderData: D,
      refetch: O,
    } = oe(re),
    k = C == null || (E && !T),
    [A, M] = (0, Be.useState)(null),
    N;
  r[8] !== i || r[9] !== y || r[10] !== p || r[11] !== a
    ? ((N = async (e) => {
        await p.cancelQueries({ queryKey: y.queryKey });
        let t = {
          additionalHeaders: {
            "ChatGPT-Account-ID": i,
            "x-openai-use-sheep": `1`,
          },
          expectedIdentity: { accountId: i, userId: a },
          expectedErrorStatuses: [403, 404, 409, 422],
          retry: !1,
        };
        return e.kind === `delete`
          ? n.safeDelete(`/wham/user-rules`, {
              ...t,
              requestBody: {
                id: e.rule.id,
                expectedRevision: e.snapshot.revision,
              },
            })
          : e.kind === `edit`
            ? n.safePatch(`/wham/user-rules`, {
                ...t,
                requestBody: {
                  ...e.rule,
                  expectedRevision: e.snapshot.revision,
                },
              })
            : n.safePut(`/wham/user-rules`, {
                ...t,
                requestBody: {
                  rules: [...e.snapshot.rules, e.rule],
                  expectedRevision: e.snapshot.revision,
                },
              });
      }),
      (r[8] = i),
      (r[9] = y),
      (r[10] = p),
      (r[11] = a),
      (r[12] = N))
    : (N = r[12]);
  let de;
  r[13] !== y || r[14] !== p
    ? ((de = async (e) => {
        (await p.cancelQueries({ queryKey: y.queryKey }),
          p.setQueryData(y.queryKey, e),
          M(null));
      }),
      (r[13] = y),
      (r[14] = p),
      (r[15] = de))
    : (de = r[15]);
  let P;
  r[16] === O
    ? (P = r[17])
    : ((P = async (e) => {
        (e instanceof j && e.status === 422) || (await O());
      }),
      (r[16] = O),
      (r[17] = P));
  let F;
  r[18] !== N || r[19] !== de || r[20] !== P
    ? ((F = { retry: !1, mutationFn: N, onSuccess: de, onError: P }),
      (r[18] = N),
      (r[19] = de),
      (r[20] = P),
      (r[21] = F))
    : (F = r[21]);
  let { mutate: I, isPending: L, error: R, variables: z, reset: B } = g(F),
    he = R instanceof j && R.status === 422,
    V = R instanceof j && R.status === 403,
    _e = C?.canEdit === !0 && !V;
  A != null && (C?.canEdit === !1 || V) && M(null);
  let ye =
      R instanceof j &&
      R.status === 409 &&
      C != null &&
      z != null &&
      C.revision !== z.snapshot.revision,
    H = R != null && !he,
    U;
  r[22] !== C?.rules || r[23] !== A || r[24] !== R || r[25] !== z
    ? ((U =
        R != null && A == null && z?.kind === `edit`
          ? C?.rules.find((e) => e.id === z.rule.id)
          : void 0),
      (r[22] = C?.rules),
      (r[23] = A),
      (r[24] = R),
      (r[25] = z),
      (r[26] = U))
    : (U = r[26]);
  let be = U,
    W = !_e || L || E || D || _ || H || w != null,
    G = C != null && C.rules.length >= 32,
    K = C == null || W || C.validActions.length === 0,
    Ce;
  r[27] !== H || r[28] !== B
    ? ((Ce = () => {
        (M(null), H || B());
      }),
      (r[27] = H),
      (r[28] = B),
      (r[29] = Ce))
    : (Ce = r[29]);
  let Te = Ce,
    Oe;
  r[30] !== O || r[31] !== B
    ? ((Oe = async () => {
        (await O()).isError || (M(null), B());
      }),
      (r[30] = O),
      (r[31] = B),
      (r[32] = Oe))
    : (Oe = r[32]);
  let q = Oe,
    ke = `unconfirmed`;
  he ? (ke = `invalid`) : ye && (ke = `conflict`);
  let je;
  r[33] !== H ||
  r[34] !== A ||
  r[35] !== ke ||
  r[36] !== R ||
  r[37] !== E ||
  r[38] !== q
    ? ((je =
        R == null
          ? null
          : (0, Q.jsxs)(`div`, {
              className: `flex flex-col items-start gap-3`,
              children: [
                (0, Q.jsx)(`p`, {
                  className: `text-sm text-danger`,
                  role: `alert`,
                  children:
                    (R instanceof j && me(R)?.trim()) ||
                    (0, Q.jsx)(d, {
                      id: `settings.userRules.writeError`,
                      defaultMessage: `{reason, select, invalid {This rule could not be saved. Check that your rules are supported and keep their combined text short.} conflict {Your rules changed elsewhere. Reload the saved rules before making more changes.} other {This change could not be confirmed. Reload the saved rules before trying again.}}`,
                      description: `Actionable custom rules validation, conflict, and uncertain write errors; drafts remain visible until the user discards them`,
                      values: { reason: ke },
                    }),
                }),
                H
                  ? (0, Q.jsx)(l, {
                      disabled: E,
                      onClick: () => void q(),
                      color: `secondary`,
                      children:
                        A == null
                          ? (0, Q.jsx)(d, {
                              id: `settings.userRules.reload`,
                              defaultMessage: `Reload rules`,
                              description: `Reload the saved custom rules before making more changes`,
                            })
                          : (0, Q.jsx)(d, {
                              id: `settings.userRules.discardAndReload`,
                              defaultMessage: `Discard edits and reload`,
                              description: `Explicitly discard the rule draft and reload the saved rules after a conflict or uncertain write`,
                            }),
                    })
                  : null,
              ],
            })),
      (r[33] = H),
      (r[34] = A),
      (r[35] = ke),
      (r[36] = R),
      (r[37] = E),
      (r[38] = q),
      (r[39] = je))
    : (je = r[39]);
  let J = je,
    Me;
  r[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, Q.jsx)(d, {
        id: `settings.userRules.loading`,
        defaultMessage: `Loading rules…`,
        description: `Loading indicator while fetching custom rules`,
      })),
      (r[40] = Me))
    : (Me = r[40]);
  let Pe = Me,
    Y,
    X;
  r[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, Q.jsx)(c, { asset: fe, className: `rtl:rotate-180` })),
      (X = (0, Q.jsx)(d, {
        id: `settings.userRules.back`,
        defaultMessage: `Back`,
        description: `Return to Personalization settings`,
      })),
      (r[41] = Y),
      (r[42] = X))
    : ((Y = r[41]), (X = r[42]));
  let Z;
  r[43] !== L || r[44] !== o
    ? ((Z = (0, Q.jsxs)(l, {
        color: `ghostActive`,
        size: `toolbar`,
        onClick: o,
        disabled: L,
        children: [Y, X],
      })),
      (r[43] = L),
      (r[44] = o),
      (r[45] = Z))
    : (Z = r[45]);
  let Fe;
  r[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = (0, Q.jsx)(Ee, {})), (r[46] = Fe))
    : (Fe = r[46]);
  let Ie = h != null,
    Re;
  r[47] !== h || r[48] !== Ie
    ? ((Re = (0, Q.jsx)(d, {
        id: `settings.userRules.pageDescriptionWithAssistantName.productName`,
        defaultMessage: `{hasAssistantName, select, true {{assistantName}} other {Your {dot}}} knows when to take action, and when to ask for approval. Add custom rules for more control. {hasAssistantName, select, true {{assistantName}} other {Your {dot}}} will always try to follow these rules, but may make mistakes.`,
        description: `Introduction on the Custom rules settings page explaining approval rules and possible mistakes. assistantName is the user-chosen name of the user's primary dot; preserve its capitalization. When no name is available, dot is the untranslated term for the user's agent. Rules apply across the account.`,
        values: { dot: `dot`, hasAssistantName: Ie, assistantName: h },
      })),
      (r[47] = h),
      (r[48] = Ie),
      (r[49] = Re))
    : (Re = r[49]);
  let $;
  r[50] !== K || r[51] !== G
    ? (($ =
        G && !K
          ? (0, Q.jsx)(d, {
              id: `settings.userRules.addLimitTooltip`,
              defaultMessage: `You’ve reached the custom rule limit. Delete an existing rule before creating a new one.`,
              description: `Tooltip on the disabled Add button in custom rules settings when the user has reached the maximum number of saved rules. Explains how to make room for another rule.`,
            })
          : null),
      (r[50] = K),
      (r[51] = G),
      (r[52] = $))
    : ($ = r[52]);
  let Ve = G || void 0,
    He;
  r[53] !== K || r[54] !== G || r[55] !== C || r[56] !== B
    ? ((He = () => {
        C != null && !K && !G && (B(), M({ kind: `create`, snapshot: C }));
      }),
      (r[53] = K),
      (r[54] = G),
      (r[55] = C),
      (r[56] = B),
      (r[57] = He))
    : (He = r[57]);
  let Ue;
  r[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = (0, Q.jsx)(d, {
        id: `settings.userRules.add`,
        defaultMessage: `Add`,
        description: `Open the add custom rule dialog`,
      })),
      (r[58] = Ue))
    : (Ue = r[58]);
  let We;
  r[59] !== K || r[60] !== Ve || r[61] !== He
    ? ((We = (0, Q.jsx)(l, {
        color: `primary`,
        size: `cardAction`,
        disabled: K,
        "aria-disabled": Ve,
        onClick: He,
        children: Ue,
      })),
      (r[59] = K),
      (r[60] = Ve),
      (r[61] = He),
      (r[62] = We))
    : (We = r[62]);
  let Ge;
  r[63] !== $ || r[64] !== We
    ? ((Ge = (0, Q.jsx)(x, {
        cloneCustomTrigger: !0,
        tooltipContent: $,
        children: We,
      })),
      (r[63] = $),
      (r[64] = We),
      (r[65] = Ge))
    : (Ge = r[65]);
  let Ke;
  r[66] !== Re || r[67] !== Ge
    ? ((Ke = (0, Q.jsx)(xe, {
        title: Fe,
        variant: `settings`,
        subtitle: Re,
        actions: Ge,
      })),
      (r[66] = Re),
      (r[67] = Ge),
      (r[68] = Ke))
    : (Ke = r[68]);
  let qe;
  r[69] !== E || r[70] !== w || r[71] !== q
    ? ((qe =
        w == null
          ? null
          : (0, Q.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                (0, Q.jsx)(`p`, {
                  className: `text-sm text-danger`,
                  role: `alert`,
                  children:
                    (w instanceof j && me(w)?.trim()) ||
                    (0, Q.jsx)(d, {
                      id: `settings.userRules.loadError`,
                      defaultMessage: `Couldn’t load your rules`,
                      description: `Custom rules loading error; does not imply that the user has no rules`,
                    }),
                }),
                (0, Q.jsx)(l, {
                  color: `secondary`,
                  disabled: E,
                  onClick: () => void q(),
                  children: (0, Q.jsx)(d, {
                    id: `settings.userRules.retry`,
                    defaultMessage: `Try again`,
                    description: `Retry loading the account's custom rules`,
                  }),
                }),
              ],
            })),
      (r[69] = E),
      (r[70] = w),
      (r[71] = q),
      (r[72] = qe))
    : (qe = r[72]);
  let Je;
  r[73] !== C || r[74] !== w
    ? ((Je =
        C == null && w == null
          ? (0, Q.jsx)(b, {
              children: (0, Q.jsx)(ge, {
                density: `compact`,
                rowCount: 3,
                loadingLabel: Pe,
              }),
            })
          : null),
      (r[73] = C),
      (r[74] = w),
      (r[75] = Je))
    : (Je = r[75]);
  let Ye;
  r[76] !== C || r[77] !== w || r[78] !== k
    ? ((Ye =
        C != null && k && w == null
          ? (0, Q.jsx)(`span`, {
              className: `sr-only`,
              role: `status`,
              children: Pe,
            })
          : null),
      (r[76] = C),
      (r[77] = w),
      (r[78] = k),
      (r[79] = Ye))
    : (Ye = r[79]);
  let Xe = A == null && be == null ? J : null,
    Ze;
  r[80] !== C || r[81] !== k
    ? ((Ze = C != null && C.canEdit !== !0 && !k ? (0, Q.jsx)(Ae, {}) : null),
      (r[80] = C),
      (r[81] = k),
      (r[82] = Ze))
    : (Ze = r[82]);
  let Qe;
  r[83] !== C ||
  r[84] !== W ||
  r[85] !== J ||
  r[86] !== be?.id ||
  r[87] !== I ||
  r[88] !== B
    ? ((Qe =
        C != null && C.rules.length > 0
          ? (0, Q.jsx)(b, {
              children: C.rules.map((e) =>
                (0, Q.jsx)(
                  f,
                  {
                    className: `max-sm:flex-col max-sm:items-stretch`,
                    label: (0, Q.jsx)(`span`, {
                      className: `select-text`,
                      children: e.text,
                    }),
                    description: be?.id === e.id ? J : null,
                    controlSizing: `content`,
                    control: (t) =>
                      (0, Q.jsx)(De, {
                        labelledBy: t[`aria-labelledby`],
                        describedBy: t[`aria-describedby`],
                        options: C.validActions,
                        action: e.action,
                        disabled: W,
                        onChange: (t) => {
                          t !== e.action &&
                            !W &&
                            I({
                              kind: `edit`,
                              rule: { ...e, action: t },
                              snapshot: C,
                            });
                        },
                        onEdit: () => {
                          W || (B(), M({ kind: `edit`, rule: e, snapshot: C }));
                        },
                        onDelete: () => {
                          W ||
                            (B(), M({ kind: `delete`, rule: e, snapshot: C }));
                        },
                      }),
                  },
                  e.id,
                ),
              ),
            })
          : null),
      (r[83] = C),
      (r[84] = W),
      (r[85] = J),
      (r[86] = be?.id),
      (r[87] = I),
      (r[88] = B),
      (r[89] = Qe))
    : (Qe = r[89]);
  let $e;
  r[90] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = (0, Q.jsx)(f, {
        label: (0, Q.jsx)(d, {
          id: `settings.userRules.defaults.title`,
          defaultMessage: `Default rules`,
          description: `Label for Help Center guidance about the user's dot's default rules, separate from the user's editable custom rules. A dot is the user's always-on agent.`,
        }),
        controlSizing: `content`,
        control: Le,
      })),
      (r[90] = $e))
    : ($e = r[90]);
  let et;
  r[91] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (0, Q.jsx)(d, {
        id: `settings.userRules.plugins.title`,
        defaultMessage: `Plugin permissions`,
        description: `Label for the plugin permission settings entry on the custom rules page`,
      })),
      (r[91] = et))
    : (et = r[91]);
  let tt = h != null,
    nt;
  r[92] !== h || r[93] !== tt
    ? ((nt = (0, Q.jsx)(d, {
        id: `settings.userRules.plugins.descriptionWithAssistantName.productName`,
        defaultMessage: `{hasAssistantName, select, true {{assistantName}} other {Your {dot}}} respects the permissions you set for installed plugins`,
        description: `Description of plugin permissions on the Custom rules settings page. assistantName is the user-chosen name of the user's primary dot; preserve its capitalization. When no name is available, dot is the untranslated term for the user's agent. Plugin permissions are managed separately from custom rules.`,
        values: { dot: `dot`, hasAssistantName: tt, assistantName: h },
      })),
      (r[92] = h),
      (r[93] = tt),
      (r[94] = nt))
    : (nt = r[94]);
  let rt;
  r[95] === u
    ? (rt = r[96])
    : ((rt = () => void u(`/settings/plugins-settings`)),
      (r[95] = u),
      (r[96] = rt));
  let it;
  r[97] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((it = (0, Q.jsx)(d, {
        id: `settings.userRules.plugins.manage`,
        defaultMessage: `Open Plugins`,
        description: `Open Plugins settings from the custom rules page`,
      })),
      (r[97] = it))
    : (it = r[97]);
  let at;
  r[98] !== L || r[99] !== rt
    ? ((at = (0, Q.jsx)(l, {
        color: `secondary`,
        size: `dialog`,
        disabled: L,
        onClick: rt,
        children: it,
      })),
      (r[98] = L),
      (r[99] = rt),
      (r[100] = at))
    : (at = r[100]);
  let ot;
  r[101] !== nt || r[102] !== at
    ? ((ot = (0, Q.jsxs)(b, {
        className: `select-none`,
        children: [
          $e,
          (0, Q.jsx)(f, {
            label: et,
            description: nt,
            controlSizing: `content`,
            control: at,
          }),
        ],
      })),
      (r[101] = nt),
      (r[102] = at),
      (r[103] = ot))
    : (ot = r[103]);
  let st;
  r[104] !== Z ||
  r[105] !== Ke ||
  r[106] !== qe ||
  r[107] !== Je ||
  r[108] !== Ye ||
  r[109] !== Xe ||
  r[110] !== Ze ||
  r[111] !== Qe ||
  r[112] !== ot
    ? ((st = (0, Q.jsxs)(ve, {
        density: `compact`,
        backSlot: Z,
        children: [Ke, qe, Je, Ye, Xe, Ze, Qe, ot],
      })),
      (r[104] = Z),
      (r[105] = Ke),
      (r[106] = qe),
      (r[107] = Je),
      (r[108] = Ye),
      (r[109] = Xe),
      (r[110] = Ze),
      (r[111] = Qe),
      (r[112] = ot),
      (r[113] = st))
    : (st = r[113]);
  let ct;
  r[114] !== Te ||
  r[115] !== C?.validActions ||
  r[116] !== W ||
  r[117] !== A ||
  r[118] !== J ||
  r[119] !== L ||
  r[120] !== I
    ? ((ct =
        A != null && A.kind !== `delete`
          ? (0, Q.jsx)(Ne, {
              rule: A.kind === `edit` ? A.rule : null,
              options: C?.validActions ?? A.snapshot.validActions,
              busy: L,
              blocked: W,
              error: J,
              onClose: Te,
              onSave: (e) => {
                W ||
                  (A.kind === `edit`
                    ? I({
                        kind: `edit`,
                        rule: { ...A.rule, text: e.text, action: e.action },
                        snapshot: A.snapshot,
                      })
                    : I({ kind: `create`, rule: e, snapshot: A.snapshot }));
              },
            })
          : null),
      (r[114] = Te),
      (r[115] = C?.validActions),
      (r[116] = W),
      (r[117] = A),
      (r[118] = J),
      (r[119] = L),
      (r[120] = I),
      (r[121] = ct))
    : (ct = r[121]);
  let lt;
  r[122] !== Te ||
  r[123] !== W ||
  r[124] !== A ||
  r[125] !== J ||
  r[126] !== L ||
  r[127] !== I
    ? ((lt =
        A?.kind === `delete`
          ? (0, Q.jsx)(ie, {
              open: !0,
              variant: `chatgpt`,
              size: `compact`,
              showDialogClose: !L,
              shouldIgnoreClickOutside: L,
              onOpenChange: (e) => {
                !e && !L && Te();
              },
              children: (0, Q.jsxs)(te, {
                as: `form`,
                onSubmit: (e) => {
                  (e.preventDefault(), W || I(A));
                },
                children: [
                  (0, Q.jsx)(ee, {
                    title: (0, Q.jsx)(se, {
                      children: (0, Q.jsx)(d, {
                        id: `settings.userRules.deleteTitle`,
                        defaultMessage: `Delete rule?`,
                        description: `Confirmation title before deleting a custom rule`,
                      }),
                    }),
                    subtitle: (0, Q.jsx)(t, {
                      children: (0, Q.jsx)(d, {
                        id: `settings.userRules.deleteWarning`,
                        defaultMessage: `This can’t be undone`,
                        description: `Warning that deleting a rule is permanent`,
                      }),
                    }),
                    subtitleSize: `sm`,
                  }),
                  J == null ? null : (0, Q.jsx)(s, { children: J }),
                  (0, Q.jsx)(s, {
                    spacing: `large`,
                    children: (0, Q.jsxs)(ne, {
                      children: [
                        (0, Q.jsx)(l, {
                          color: `secondary`,
                          size: `dialogAction`,
                          disabled: L,
                          onClick: Te,
                          children: (0, Q.jsx)(d, {
                            id: `settings.userRules.cancel`,
                            defaultMessage: `Cancel`,
                            description: `Close the rule dialog without saving changes`,
                          }),
                        }),
                        (0, Q.jsx)(l, {
                          color: `danger`,
                          size: `dialogAction`,
                          loading: L,
                          disabled: W,
                          type: `submit`,
                          children: (0, Q.jsx)(d, {
                            id: `settings.userRules.delete`,
                            defaultMessage: `Delete rule`,
                            description: `Open confirmation to delete one custom rule`,
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            })
          : null),
      (r[122] = Te),
      (r[123] = W),
      (r[124] = A),
      (r[125] = J),
      (r[126] = L),
      (r[127] = I),
      (r[128] = lt))
    : (lt = r[128]);
  let ut;
  return (
    r[129] !== st || r[130] !== ct || r[131] !== lt
      ? ((ut = (0, Q.jsxs)(Q.Fragment, { children: [st, ct, lt] })),
        (r[129] = st),
        (r[130] = ct),
        (r[131] = lt),
        (r[132] = ut))
      : (ut = r[132]),
    ut
  );
}
function Le(e) {
  return (0, Q.jsx)(u, {
    ...e,
    color: `secondary`,
    size: `dialog`,
    href: $,
    target: `_blank`,
    rel: `noopener noreferrer`,
    onClick: Re,
    children: (0, Q.jsx)(d, {
      id: `settings.userRules.defaults.view`,
      defaultMessage: `Learn more`,
      description: `Opens Help Center guidance about default rules`,
    }),
  });
}
function Re(e) {
  G({ event: e, href: $, initiator: `external_link` });
}
var ze, Be, Q, $;
function Ve() {
  return (Ve = e(() => {
    ((ze = P()),
      R(),
      C(),
      I(),
      k(),
      O(),
      (Be = E()),
      p(),
      S(),
      U(),
      o(),
      m(),
      F(),
      re(),
      H(),
      v(),
      ye(),
      _e(),
      _(),
      W(),
      a(),
      i(),
      r(),
      z(),
      w(),
      ke(),
      K(),
      Me(),
      Fe(),
      Te(),
      Ce(),
      (Q = D()),
      ($ = `https://help.openai.com/articles/20001529`));
  }))();
}
Ve();
export { Ie as UserRulesPage };
//# sourceMappingURL=page-d89321e6e351.js.map
