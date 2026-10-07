import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Cst as n,
  GJt as r,
  GS as i,
  HMt as a,
  Hk as o,
  KJt as s,
  KMt as c,
  KS as l,
  LE as u,
  ME as d,
  MS as f,
  Mst as p,
  NS as m,
  Nin as h,
  Nst as g,
  Oin as _,
  P7t as v,
  PE as y,
  RE as b,
  Rin as x,
  Rk as S,
  Sst as C,
  UPt as ee,
  US as te,
  Uk as w,
  WS as ne,
  X3t as T,
  YPt as re,
  YS as E,
  ZRt as ie,
  ZS as ae,
  _7t as oe,
  _E as D,
  _tt as se,
  aot as O,
  cC as k,
  cfn as A,
  eC as ce,
  eln as j,
  f7t as M,
  iot as le,
  jTt as N,
  kAt as P,
  m7t as ue,
  mE as F,
  nC as de,
  nzt as I,
  oC as fe,
  pC as L,
  rC as R,
  sfn as z,
  tC as B,
  vYt as V,
  vtt as H,
  y7t as U,
  yTt as pe,
  zk as me,
} from "./app-shared-122c56612a72.js";
import {
  QJ as he,
  ZJ as ge,
  _s as _e,
  azt as W,
  eyn as ve,
  rzt as ye,
  tyn as be,
  vs as G,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as xe,
  t as Se,
} from "./computer-use-native-app-metadata-5fab646f54ed.js";
import {
  _ as K,
  a as Ce,
  l as we,
  m as Te,
  n as Ee,
  s as De,
  t as Oe,
  v as q,
  y as ke,
} from "./chronicle-service-queries-75db50764a56.js";
import { n as Ae, t as je } from "./country-codes-1c845666fc28.js";
import { n as Me, t as Ne } from "./chronicle-settings-d16251f05467.js";
function J(e) {
  let t = (0, Pe.c)(6),
    { appearance: n, children: r, openTarget: i } = e,
    a =
      (n === void 0 ? `default` : n) === `secondary`
        ? `text-secondary! underline!`
        : `text-info`,
    o;
  t[0] === i
    ? (o = t[1])
    : ((o = (e) =>
        be({
          event: e,
          href: Ie,
          initiator: `open_in_browser_bridge`,
          openTarget: i,
        })),
      (t[0] = i),
      (t[1] = o));
  let s;
  return (
    t[2] !== r || t[3] !== a || t[4] !== o
      ? ((s = (0, Fe.jsx)(`a`, {
          className: a,
          href: Ie,
          onClick: o,
          children: r,
        })),
        (t[2] = r),
        (t[3] = a),
        (t[4] = o),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
var Pe, Fe, Ie;
function Le() {
  return (Le = e(() => {
    ((Pe = z()),
      ve(),
      (Fe = j()),
      (Ie = `https://learn.chatgpt.com/docs/customization/computer-history`));
  }))();
}
function Re(e) {
  let t = (0, Be.c)(57),
    { open: n, variant: r, isPending: a, onOpenChange: o, onTurnOn: s } = e,
    u = r === void 0 ? `default` : r,
    f = x(),
    { client: p, isLoading: m } = c(),
    g = p.getContext().user?.country?.trim().toUpperCase(),
    _ = u === `onboarding` && (m || !g || je.has(g)),
    v = u === `onboarding` ? `promotional` : `default`,
    y = u === `onboarding` ? `beacon` : `default`,
    b = u !== `onboarding`,
    S;
  t[0] !== a || t[1] !== o
    ? ((S = (e) => {
        a || o(e);
      }),
      (t[0] = a),
      (t[1] = o),
      (t[2] = S))
    : (S = t[2]);
  let C = u === `onboarding` ? `px-8 pt-16 pb-8` : void 0,
    ee = u === `onboarding` ? `chatgpt` : `default`,
    w = u === `onboarding` ? `viewport` : void 0,
    T;
  t[3] !== a || t[4] !== s
    ? ((T = (e) => {
        (e.preventDefault(), a || s());
      }),
      (t[3] = a),
      (t[4] = s),
      (t[5] = T))
    : (T = t[5]);
  let re;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, Y.jsx)(ce, {
        asChild: !0,
        children: (0, Y.jsx)(`h2`, {
          className: `sr-only`,
          children: (0, Y.jsx)(h, {
            id: `settings.chronicle.enableMemoriesAccessibleTitle`,
            defaultMessage: `Turn on Memories`,
            description: `Accessible title for the dialog that enables Memories before Computer history`,
          }),
        }),
      })),
      (t[6] = re))
    : (re = t[6]);
  let E = u === `onboarding` ? `text-center select-none` : void 0,
    ie = u === `onboarding` ? `secondary` : `tertiary`,
    oe = u === `onboarding` ? `mt-1 leading-5` : void 0,
    D;
  t[7] === u
    ? (D = t[8])
    : ((D =
        u === `onboarding`
          ? (0, Y.jsx)(`span`, {
              className: `heading-md font-medium`,
              children: (0, Y.jsx)(h, {
                id: `electron.onboarding.computerHistory.enableMemoriesTitle`,
                defaultMessage: `Turn on Memories to use Computer History`,
                description: `Title asking for separate Memories consent before enabling Computer History during onboarding`,
              }),
            })
          : (0, Y.jsx)(h, {
              id: `settings.chronicle.enableMemoriesTitle`,
              defaultMessage: `Turn on Memories to use Computer history?`,
              description: `Title for the dialog that enables Memories before Computer history`,
            })),
      (t[7] = u),
      (t[8] = D));
  let O;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Y.jsx)(h, {
        id: `settings.chronicle.enableMemoriesDescriptionWithLearnMore`,
        defaultMessage: `Computer history requires Memories so ChatGPT can remember your activity across tasks. Turning this on also lets ChatGPT generate memories from your chats and use them in future chats. <learnMore>Learn more</learnMore>`,
        description: `Explanation of the broader effect of enabling Memories for Computer history, followed by a learn-more link`,
        values: { learnMore: ze },
      })),
      (t[9] = O))
    : (O = t[9]);
  let k;
  t[10] !== E || t[11] !== ie || t[12] !== oe || t[13] !== D
    ? ((k = (0, Y.jsxs)(l, {
        children: [
          re,
          (0, Y.jsx)(i, {
            className: E,
            subtitleTone: ie,
            subtitleClassName: oe,
            title: D,
            subtitle: O,
          }),
        ],
      })),
      (t[10] = E),
      (t[11] = ie),
      (t[12] = oe),
      (t[13] = D),
      (t[14] = k))
    : (k = t[14]);
  let A = u === `onboarding` ? `mt-1` : void 0,
    j = u === `onboarding` ? `large` : `default`,
    M = u === `onboarding` ? `flex-1 justify-center` : void 0,
    le = u === `onboarding` ? `outline` : `ghost`,
    N = u === `onboarding` ? `beaconAction` : void 0,
    P;
  t[15] === o ? (P = t[16]) : ((P = () => o(!1)), (t[15] = o), (t[16] = P));
  let ue;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, Y.jsx)(h, {
        id: `settings.chronicle.enableMemoriesCancel`,
        defaultMessage: `Cancel`,
        description: `Cancel enabling Memories and Computer history`,
      })),
      (t[17] = ue))
    : (ue = t[17]);
  let F;
  t[18] !== a || t[19] !== M || t[20] !== le || t[21] !== N || t[22] !== P
    ? ((F = (0, Y.jsx)(d, {
        className: M,
        color: le,
        size: N,
        disabled: a,
        type: `button`,
        onClick: P,
        children: ue,
      })),
      (t[18] = a),
      (t[19] = M),
      (t[20] = le),
      (t[21] = N),
      (t[22] = P),
      (t[23] = F))
    : (F = t[23]);
  let de = u === `onboarding` ? `flex-1 justify-center` : void 0,
    I = _ ? `outline` : `primary`,
    fe = u === `onboarding` ? `beaconAction` : void 0,
    L;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Y.jsx)(h, {
        id: `settings.chronicle.enableMemoriesConfirm`,
        defaultMessage: `Turn on Memories`,
        description: `Confirm enabling Memories before Computer history`,
      })),
      (t[24] = L))
    : (L = t[24]);
  let R;
  t[25] !== a || t[26] !== de || t[27] !== I || t[28] !== fe
    ? ((R = (0, Y.jsx)(d, {
        className: de,
        color: I,
        size: fe,
        loading: a,
        type: `submit`,
        children: L,
      })),
      (t[25] = a),
      (t[26] = de),
      (t[27] = I),
      (t[28] = fe),
      (t[29] = R))
    : (R = t[29]);
  let z;
  t[30] !== F || t[31] !== R
    ? ((z = (0, Y.jsxs)(ne, { children: [F, R] })),
      (t[30] = F),
      (t[31] = R),
      (t[32] = z))
    : (z = t[32]);
  let B;
  t[33] !== A || t[34] !== j || t[35] !== z
    ? ((B = (0, Y.jsx)(l, { className: A, spacing: j, children: z })),
      (t[33] = A),
      (t[34] = j),
      (t[35] = z),
      (t[36] = B))
    : (B = t[36]);
  let V;
  t[37] !== k ||
  t[38] !== B ||
  t[39] !== C ||
  t[40] !== ee ||
  t[41] !== w ||
  t[42] !== T
    ? ((V = (0, Y.jsxs)(te, {
        as: `form`,
        className: C,
        variant: ee,
        size: w,
        onSubmit: T,
        children: [k, B],
      })),
      (t[37] = k),
      (t[38] = B),
      (t[39] = C),
      (t[40] = ee),
      (t[41] = w),
      (t[42] = T),
      (t[43] = V))
    : (V = t[43]);
  let H;
  t[44] !== f || t[45] !== a || t[46] !== o || t[47] !== u
    ? ((H =
        u === `onboarding` &&
        (0, Y.jsx)(d, {
          className: `absolute top-4 right-4`,
          color: `secondary`,
          size: `inputIcon`,
          radius: `full`,
          disabled: a,
          type: `button`,
          onClick: () => o(!1),
          "aria-label": f.formatMessage({
            id: `codex.dialog.closeButton`,
            defaultMessage: `Close dialog`,
            description: `Accessible label for the button that closes a dialog`,
          }),
          children: (0, Y.jsx)(se, {}),
        })),
      (t[44] = f),
      (t[45] = a),
      (t[46] = o),
      (t[47] = u),
      (t[48] = H))
    : (H = t[48]);
  let U;
  return (
    t[49] !== n ||
    t[50] !== v ||
    t[51] !== y ||
    t[52] !== V ||
    t[53] !== H ||
    t[54] !== b ||
    t[55] !== S
      ? ((U = (0, Y.jsxs)(ae, {
          open: n,
          variant: v,
          size: y,
          showDialogClose: b,
          onOpenChange: S,
          children: [V, H],
        })),
        (t[49] = n),
        (t[50] = v),
        (t[51] = y),
        (t[52] = V),
        (t[53] = H),
        (t[54] = b),
        (t[55] = S),
        (t[56] = U))
      : (U = t[56]),
    U
  );
}
function ze(e) {
  return (0, Y.jsx)(
    J,
    { openTarget: `external-browser`, children: Ve.Children.toArray(e) },
    `computer-history-enable-memories-learn-more`,
  );
}
var Be, Ve, Y;
function He() {
  return (He = e(() => {
    ((Be = z()),
      (Ve = A()),
      _(),
      y(),
      B(),
      E(),
      H(),
      a(),
      Ae(),
      Le(),
      (Y = j()));
  }))();
}
async function Ue(
  e,
  { hostId: t, setMemoryFeatureEnabled: n, writeMemoryConfig: r },
) {
  let { data: i } = e.get(N, t),
    { data: a } = e.get(S, t),
    s = a == null ? void 0 : o(a);
  if (i?.configReadSucceeded !== !0 || s == null)
    throw Error(`Memories prerequisites are unavailable`);
  let c = i.config,
    l = ye(c),
    u = s.enabled === !0,
    d = u && l.generateMemories && l.useMemories;
  if (
    !(await We({
      memoryFeatureEnabled: u,
      generateMemoriesEnabled: l.generateMemories,
      useMemoriesEnabled: l.useMemories,
      setMemoryFeatureEnabled: n,
      writeMemoryConfig: r,
    }))
  )
    return;
  let f = {
    chronicleResearchPreviewEnabled: T(c, Ne) === !0,
    chronicleResearchPreviewVisible: !1,
    isMemoryFeatureEnabled: u,
    memoryConfig: l,
  };
  ke({
    productLogger: e.get(I),
    previousEnabled: d,
    selectedEnabled: !0,
    settingName: `memories`,
    state: K(f, {
      isMemoryFeatureEnabled: !0,
      memoryConfigPatch: { generateMemories: !0, useMemories: !0 },
    }),
  });
}
async function We({
  memoryFeatureEnabled: e,
  generateMemoriesEnabled: t,
  useMemoriesEnabled: n,
  setMemoryFeatureEnabled: r,
  writeMemoryConfig: i,
}) {
  let a = [],
    o = [];
  (e || a.push(r()),
    t || o.push({ keyPath: `memories.generate_memories`, value: !0 }),
    n || o.push({ keyPath: `memories.use_memories`, value: !0 }),
    o.length > 0 && a.push(i(o)));
  let s = await Promise.all(a);
  if (s.some((e) => e.status === `okOverridden`))
    throw Error(`Memories settings are overridden`);
  return s.length > 0;
}
async function Ge({ enableMemories: e, getChronicleState: t }) {
  await e();
  let n = await t().catch(() => null);
  return n?.enabled === !0
    ? n.recorderState === `running` ||
      n.recorderState === `paused` ||
      n.activationState === `starting`
      ? `already_active`
      : `retry_required`
    : `enable_required`;
}
var Ke, qe, Je;
function Ye() {
  return (Ye = e(() => {
    (M(),
      V(),
      W(),
      w(),
      ie(),
      pe(),
      me(),
      s(),
      q(),
      Me(),
      (Ke = v(r, (e, { get: t }) => t(N, e).data?.configReadSucceeded === !0)),
      (qe = v(r, (e, { get: t }) => {
        let { data: n } = t(S, e);
        return n != null && o(n) != null;
      })),
      (Je = v(r, (e, { get: t }) => {
        let { data: n } = t(N, e),
          { data: r } = t(S, e),
          i = r == null ? void 0 : o(r),
          a = ye(n?.config);
        return (
          n?.configReadSucceeded === !0 &&
          i?.enabled === !0 &&
          a.generateMemories &&
          a.useMemories
        );
      })));
  }))();
}
function Xe(e) {
  if (e instanceof AggregateError) {
    for (let t of e.errors) {
      let e = Xe(t);
      if (e != null) return e;
    }
    return null;
  }
  if (!(e instanceof Error)) return null;
  let t = e.message.match(Ze)?.[1];
  if (t != null) return { code: t, source: `computer_use` };
  let n = e.message.match(Qe)?.[1];
  return n == null ? null : { code: n, source: `os_status` };
}
var Ze, Qe;
function $e() {
  return ($e = e(() => {
    ((Ze = /^Codex Computer Use Apple Event error (-?\d+):/),
      (Qe = /^AE.+ failed with (-?\d+)(?:\s|$)/));
  }))();
}
function et() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.enable`,
          defaultMessage: `Computer history`,
          description: `Label for the Computer history enable toggle`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function tt() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.enableDescriptionWithLearnMore`,
          defaultMessage: `Augment memories with your computer activity so ChatGPT can help with anything you’re working on. <learnMore>Learn more</learnMore>`,
          description: `Computer history enablement description followed by a learn-more link`,
          values: { learnMore: nt },
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function nt(e) {
  return (0, Z.jsx)(
    J,
    { children: mt.Children.toArray(e) },
    `computer-history-learn-more`,
  );
}
function rt() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.permissions.title`,
          defaultMessage: `Permissions`,
          description: `Computer history permissions title`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function it() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.permissions.description`,
          defaultMessage: `Choose which apps and websites to exclude or include in computer history`,
          description: `Computer history permissions description`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function at() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.history.title`,
          defaultMessage: `History`,
          description: `Computer history timeline title`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ot() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.off.title`,
          defaultMessage: `Let ChatGPT follow your work`,
          description: `Computer history off-state title`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function st() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.off.description`,
          defaultMessage: `ChatGPT can summarize your activity across the apps and websites you use without ever recording your screen or audio.`,
          description: `Computer history off-state explanation of activity summarization and recording privacy`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ct() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.off.benefits`,
          defaultMessage: `Ask about what you were working on, get help without explaining everything again, or discover opportunities to automate repeated tasks.`,
          description: `Computer history off-state explanation of its benefits`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function lt() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.off.privacyDisclaimerWithLearnMore`,
          defaultMessage: `When turned on, ChatGPT saves text summaries of your activity across allowed apps and websites, potentially including communications. Audio and private-mode web browsing are never included, and you can pause or clear your history and manage what’s included at any time. This feature increases token usage. <learnMore>Learn more</learnMore>`,
          description: `Privacy and token usage explanation below the Computer history onboarding card, followed by a learn-more link`,
          values: { learnMore: ut },
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ut(e) {
  return (0, Z.jsx)(
    J,
    { children: mt.Children.toArray(e) },
    `computer-history-onboarding-learn-more`,
  );
}
function dt() {
  let e = (0, X.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(h, {
          id: `settings.chronicle.permissions.privateBrowsingWithLearnMore`,
          defaultMessage: `Private-mode web browsing activity is never included in computer history. <learnMore>Learn more about privacy</learnMore>`,
          description: `Computer history private browsing behavior followed by a privacy learn-more link`,
          values: { learnMore: ft },
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ft(e) {
  return (0, Z.jsx)(
    J,
    { openTarget: `external-browser`, children: mt.Children.toArray(e) },
    `computer-history-privacy-learn-more`,
  );
}
function pt(e) {
  let t = (0, X.c)(4),
    { behavior: n, kind: r } = e;
  if (n === `observe`) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e =
            r === `apps`
              ? (0, Z.jsx)(h, {
                  id: `settings.chronicle.permissions.excludeApps`,
                  defaultMessage: `Exclude these apps`,
                  description: `Application exclusion policy label`,
                })
              : (0, Z.jsx)(h, {
                  id: `settings.chronicle.permissions.excludeWebsites`,
                  defaultMessage: `Exclude these websites`,
                  description: `Website exclusion policy label`,
                })),
          (t[0] = r),
          (t[1] = e)),
      e
    );
  }
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i =
          r === `apps`
            ? (0, Z.jsx)(h, {
                id: `settings.chronicle.permissions.includeApps`,
                defaultMessage: `Include only these apps`,
                description: `Application allowlist policy label`,
              })
            : (0, Z.jsx)(h, {
                id: `settings.chronicle.permissions.includeWebsites`,
                defaultMessage: `Include only these websites`,
                description: `Website allowlist policy label`,
              })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
var X, mt, Z;
function ht() {
  return (ht = e(() => {
    ((X = z()), (mt = A()), _(), Le(), (Z = j()));
  }))();
}
function gt(e) {
  let t = (0, Dt.c)(43),
    { initialApplicationMenuOpen: n, onOpenChange: i, onSaved: a, open: o } = e,
    s = n !== void 0 && n,
    c = ue(r),
    f = x(),
    [p, m] = (0, Q.useState)(s),
    g = o && p,
    _;
  t[0] === g ? (_ = t[1]) : ((_ = { enabled: g }), (t[0] = g), (t[1] = _));
  let { data: v, isError: y, isLoading: b } = U(Oe, _),
    [S, C] = (0, Q.useState)(null),
    [ee, w] = (0, Q.useState)(``),
    [T, E] = (0, Q.useState)(!1),
    [ie, D] = (0, Q.useState)(null),
    se;
  t[2] === i
    ? (se = t[3])
    : ((se = () => {
        (C(null), m(!1), D(null), w(``), E(!1), i(!1));
      }),
      (t[2] = i),
      (t[3] = se));
  let O = se,
    k;
  t[4] !== O || t[5] !== i
    ? ((k = (e) => {
        if (!e) {
          O();
          return;
        }
        i(!0);
      }),
      (t[4] = O),
      (t[5] = i),
      (t[6] = k))
    : (k = t[6]);
  let A = k,
    j;
  t[7] === o ? (j = t[8]) : ((j = { enabled: o }), (t[7] = o), (t[8] = j));
  let { data: M, error: N, isError: P, isLoading: F, refetch: de } = U(Ee, j),
    I;
  t[9] === N ? (I = t[10]) : ((I = Xe(N)?.code), (t[9] = N), (t[10] = I));
  let L = I,
    R = S ?? (M == null ? null : Te(M)),
    z = R?.applicationBundleIdentifiers ?? [],
    B;
  t[11] === o ? (B = t[12]) : ((B = { enabled: o }), (t[11] = o), (t[12] = B));
  let { data: V } = oe(De, z, B),
    H = U(we),
    pe = new Map([...(V ?? []), ...(v ?? [])].map(yt)),
    me =
      R == null
        ? []
        : R.applicationBundleIdentifiers.map(
            (e) =>
              pe.get(e) ?? {
                bundleIdentifier: e,
                displayName: e.split(`.`).at(-1) ?? e,
                iconDataURL: null,
                isWebBrowser: !1,
              },
          ),
    he = () => {
      if (R == null) return;
      let e = Et(ee);
      e != null &&
        (R.urlDomains.includes(e) ||
          C({ ...R, urlDomains: [...R.urlDomains, e] }),
        w(``),
        E(!1));
    },
    _e = ae,
    W;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = {
        "aria-describedby": void 0,
        onOpenAutoFocus: (e) => {
          e.currentTarget instanceof HTMLElement && D(e.currentTarget);
        },
      }),
      (t[13] = W))
    : (W = t[13]);
  let ve = te,
    ye = (e) => {
      (e.preventDefault(),
        R != null &&
          !H.isPending &&
          H.mutate(R, {
            onSuccess: () => {
              (O(), a?.());
            },
            onError: () => {
              c.get(re).danger(
                (0, $.jsx)(h, {
                  id: `settings.chronicle.permissions.saveErrorToast`,
                  defaultMessage: `Computer history permissions could not be saved`,
                  description: `Toast shown when saving Computer history permissions fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `settings.chronicle.permissions.saveErrorToast`,
                  },
                },
              );
            },
          }));
    },
    be = l,
    G;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, $.jsx)(ce, {
        asChild: !0,
        children: (0, $.jsx)(`h2`, {
          className: `sr-only`,
          children: (0, $.jsx)(h, {
            id: `settings.chronicle.permissions.dialogTitle`,
            defaultMessage: `Computer history permissions`,
            description: `Computer history permissions dialog title`,
          }),
        }),
      })),
      (t[14] = G))
    : (G = t[14]);
  let xe = P
      ? (0, $.jsxs)(`div`, {
          className: `flex min-h-[300px] flex-col items-center justify-center gap-3 text-center text-sm text-secondary`,
          children: [
            (0, $.jsx)(`div`, {
              className: `flex flex-col gap-1`,
              children: (0, $.jsx)(h, {
                id: `settings.chronicle.permissions.errorWithOptionalCodeAndRestartGuidance`,
                defaultMessage: `<line>Computer history permissions could not be loaded{hasCode, select, yes { (error {code})} other {}}.</line><line>If the issue persists, please restart ChatGPT.</line>`,
                description: `Computer history permissions error state with an optional technical error code, advising the user to restart ChatGPT if the issue persists`,
                values: {
                  code: L ?? ``,
                  hasCode: L == null ? `no` : `yes`,
                  line: vt,
                },
              }),
            }),
            (0, $.jsx)(d, {
              color: `outline`,
              onClick: () => void de(),
              children: (0, $.jsx)(h, {
                id: `settings.chronicle.permissions.retry`,
                defaultMessage: `Try again`,
                description: `Retry loading Computer history permissions`,
              }),
            }),
          ],
        })
      : R == null || F
        ? (0, $.jsx)(`div`, {
            className: `py-16 text-center text-sm text-secondary`,
            children: (0, $.jsx)(h, {
              id: `settings.chronicle.permissions.loading`,
              defaultMessage: `Loading permissions…`,
              description: `Computer history permissions loading state`,
            }),
          })
        : (0, $.jsxs)(`div`, {
            className: `grid min-h-0 grid-cols-2 gap-3 max-sm:grid-cols-1`,
            children: [
              (0, $.jsxs)(xt, {
                kind: `apps`,
                behavior: R.defaultApplicationBehavior,
                onBehaviorChange: (e) =>
                  C({ ...R, defaultApplicationBehavior: e }),
                children: [
                  (0, $.jsx)(fe, {
                    contentWidth: `menuWide`,
                    contentMaxHeight: `tall`,
                    open: p,
                    portalContainer: ie,
                    onContentFocus: _t,
                    onOpenChange: m,
                    triggerButton: (0, $.jsxs)(d, {
                      color: `ghostActive`,
                      size: `toolbar`,
                      className: `mx-1 mt-1 !h-10 w-[calc(100%-0.5rem)] !justify-start !gap-2.5 !border-0`,
                      children: [
                        (0, $.jsx)(`span`, {
                          className: `flex size-6 items-center justify-center text-secondary`,
                          children: (0, $.jsx)(ge, {
                            className: `!size-[18px]`,
                          }),
                        }),
                        (0, $.jsx)(h, {
                          id: `settings.chronicle.permissions.addApp`,
                          defaultMessage: `Add app`,
                          description: `Add application to Computer history permissions`,
                        }),
                      ],
                    }),
                    children: (0, $.jsx)(bt, {
                      applications: v ?? [],
                      isError: y,
                      isLoading: b,
                      selectedBundleIdentifiers: R.applicationBundleIdentifiers,
                      onSelect: (e) =>
                        C({
                          ...R,
                          applicationBundleIdentifiers: [
                            ...R.applicationBundleIdentifiers,
                            e.bundleIdentifier,
                          ],
                        }),
                    }),
                  }),
                  (0, $.jsx)(`div`, {
                    className: `flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-1 pb-1`,
                    children: me.map((e) =>
                      (0, $.jsx)(
                        wt,
                        {
                          application: e,
                          subtitle:
                            e.isWebBrowser &&
                            R.defaultApplicationBehavior === `do_not_observe`
                              ? Tt(R.defaultURLBehavior, R.urlDomains.length)
                              : null,
                          onRemove: () =>
                            C({
                              ...R,
                              applicationBundleIdentifiers:
                                R.applicationBundleIdentifiers.filter(
                                  (t) => t !== e.bundleIdentifier,
                                ),
                            }),
                        },
                        e.bundleIdentifier,
                      ),
                    ),
                  }),
                ],
              }),
              (0, $.jsxs)(xt, {
                kind: `websites`,
                behavior: R.defaultURLBehavior,
                onBehaviorChange: (e) => C({ ...R, defaultURLBehavior: e }),
                children: [
                  T
                    ? (0, $.jsxs)(`div`, {
                        className: `mx-1 mt-1 grid min-h-10 grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-2 rounded-lg py-[5px] ps-2 pe-1.5`,
                        children: [
                          (0, $.jsx)(`span`, {
                            className: `flex size-6 items-center justify-center rounded-lg bg-text/5 text-tertiary`,
                            children: (0, $.jsx)(u, {
                              "aria-hidden": !1,
                              asset: le,
                            }),
                          }),
                          (0, $.jsx)(`input`, {
                            autoFocus: !0,
                            className: `min-w-0 flex-1 bg-transparent text-[13px] leading-[17px] outline-none`,
                            value: ee,
                            onChange: (e) => w(e.currentTarget.value),
                            onKeyDown: (e) => {
                              if (e.key === `Escape`) {
                                (w(``), E(!1));
                                return;
                              }
                              e.key === `Enter` && (e.preventDefault(), he());
                            },
                            placeholder: f.formatMessage({
                              id: `settings.chronicle.permissions.domainPlaceholder`,
                              defaultMessage: `example.com`,
                              description: `Website domain input placeholder`,
                            }),
                            "aria-label": f.formatMessage({
                              id: `settings.chronicle.permissions.domainLabel`,
                              defaultMessage: `Website domain`,
                              description: `Website domain input accessible label`,
                            }),
                          }),
                          (0, $.jsx)(d, {
                            color: `secondary`,
                            size: `composerSm`,
                            radius: `large`,
                            type: `button`,
                            onClick: he,
                            children: (0, $.jsx)(h, {
                              id: `settings.chronicle.permissions.saveWebsite`,
                              defaultMessage: `Save`,
                              description: `Save a website in Computer history permissions`,
                            }),
                          }),
                        ],
                      })
                    : (0, $.jsxs)(d, {
                        color: `ghostActive`,
                        size: `toolbar`,
                        className: `mx-1 mt-1 !h-10 w-[calc(100%-0.5rem)] !justify-start !gap-2.5 !border-0`,
                        onClick: () => E(!0),
                        children: [
                          (0, $.jsx)(`span`, {
                            className: `flex size-6 items-center justify-center text-secondary`,
                            children: (0, $.jsx)(ge, {
                              className: `!size-[18px]`,
                            }),
                          }),
                          (0, $.jsx)(h, {
                            id: `settings.chronicle.permissions.addWebsite`,
                            defaultMessage: `Add website`,
                            description: `Add website to Computer history permissions`,
                          }),
                        ],
                      }),
                  (0, $.jsx)(`div`, {
                    className: `flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-1 pb-1`,
                    children: R.urlDomains.map((e) =>
                      (0, $.jsx)(
                        St,
                        {
                          icon: (0, $.jsx)(`span`, {
                            className: `flex size-6 shrink-0 items-center justify-center rounded-lg bg-text/5 text-secondary`,
                            children: (0, $.jsx)(u, {
                              className: `text-secondary`,
                              "aria-hidden": !1,
                              asset: le,
                            }),
                          }),
                          label: e,
                          onRemove: () =>
                            C({
                              ...R,
                              urlDomains: R.urlDomains.filter((t) => t !== e),
                            }),
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
    Se;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, $.jsx)(`p`, {
        className: `mt-3 text-xs leading-[17px] text-secondary`,
        children: (0, $.jsx)(dt, {}),
      })),
      (t[15] = Se))
    : (Se = t[15]);
  let K;
  t[16] !== be || t[17] !== G || t[18] !== xe
    ? ((K = (0, $.jsxs)(be, { children: [G, xe, Se] })),
      (t[16] = be),
      (t[17] = G),
      (t[18] = xe),
      (t[19] = K))
    : (K = t[19]);
  let Ce;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = (0, $.jsx)(h, {
        id: `settings.chronicle.permissions.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel Computer history permission changes`,
      })),
      (t[20] = Ce))
    : (Ce = t[20]);
  let q;
  t[21] === O
    ? (q = t[22])
    : ((q = (0, $.jsx)(d, {
        color: `ghost`,
        className: `enabled:hover:!text-default`,
        type: `button`,
        onClick: O,
        children: Ce,
      })),
      (t[21] = O),
      (t[22] = q));
  let ke = R == null,
    Ae;
  t[23] === a
    ? (Ae = t[24])
    : ((Ae =
        a == null
          ? (0, $.jsx)(h, {
              id: `settings.chronicle.permissions.done`,
              defaultMessage: `Done`,
              description: `Save Computer history permission changes`,
            })
          : (0, $.jsx)(h, {
              id: `settings.chronicle.permissions.continue`,
              defaultMessage: `Continue`,
              description: `Save initial Computer history permissions and continue turning on Computer history`,
            })),
      (t[23] = a),
      (t[24] = Ae));
  let je;
  t[25] !== H.isPending || t[26] !== ke || t[27] !== Ae
    ? ((je = (0, $.jsx)(d, {
        color: `primary`,
        loading: H.isPending,
        disabled: ke,
        type: `submit`,
        children: Ae,
      })),
      (t[25] = H.isPending),
      (t[26] = ke),
      (t[27] = Ae),
      (t[28] = je))
    : (je = t[28]);
  let Me;
  t[29] !== q || t[30] !== je
    ? ((Me = (0, $.jsx)(l, {
        children: (0, $.jsxs)(ne, { className: `gap-3`, children: [q, je] }),
      })),
      (t[29] = q),
      (t[30] = je),
      (t[31] = Me))
    : (Me = t[31]);
  let Ne;
  t[32] !== ve || t[33] !== ye || t[34] !== K || t[35] !== Me
    ? ((Ne = (0, $.jsxs)(ve, {
        as: `form`,
        className: `max-h-[calc(100dvh/var(--codex-window-zoom)-4rem)] min-h-0 overflow-y-auto !p-5`,
        onSubmit: ye,
        children: [K, Me],
      })),
      (t[32] = ve),
      (t[33] = ye),
      (t[34] = K),
      (t[35] = Me),
      (t[36] = Ne))
    : (Ne = t[36]);
  let J;
  return (
    t[37] !== _e || t[38] !== A || t[39] !== o || t[40] !== W || t[41] !== Ne
      ? ((J = (0, $.jsx)(_e, {
          open: o,
          onOpenChange: A,
          showDialogClose: !1,
          contentOverflow: `visible`,
          contentProps: W,
          size: `xwide`,
          children: Ne,
        })),
        (t[37] = _e),
        (t[38] = A),
        (t[39] = o),
        (t[40] = W),
        (t[41] = Ne),
        (t[42] = J))
      : (J = t[42]),
    J
  );
}
function _t(e) {
  e.target === e.currentTarget &&
    e.currentTarget.querySelector(`input`)?.focus({ preventScroll: !0 });
}
function vt(e) {
  return (0, $.jsx)(`div`, { children: e });
}
function yt(e) {
  return [e.bundleIdentifier, e];
}
function bt(e) {
  let t = (0, Dt.c)(21),
    {
      applications: n,
      isError: r,
      isLoading: i,
      onSelect: a,
      selectedBundleIdentifiers: o,
    } = e,
    s = x(),
    [c, l] = (0, Q.useState)(``),
    u;
  if (
    t[0] !== n ||
    t[1] !== s ||
    t[2] !== r ||
    t[3] !== i ||
    t[4] !== a ||
    t[5] !== c ||
    t[6] !== o
  ) {
    let e = c.trim().toLocaleLowerCase(),
      d;
    t[8] === o ? (d = t[9]) : ((d = new Set(o)), (t[8] = o), (t[9] = d));
    let f = d,
      p;
    t[10] === f
      ? (p = t[11])
      : ((p = (e) => !f.has(e.bundleIdentifier)), (t[10] = f), (t[11] = p));
    let m = (0, Ot.default)(n, `bundleIdentifier`).filter(p),
      g = m.filter(
        (t) =>
          e === `` ||
          t.displayName.toLocaleLowerCase().includes(e) ||
          t.bundleIdentifier.toLocaleLowerCase().includes(e),
      ),
      _;
    t[12] === s
      ? (_ = t[13])
      : ((_ = s.formatMessage({
          id: `settings.chronicle.permissions.searchAppsLabel`,
          defaultMessage: `Search apps`,
          description: `Accessible label for searching Computer history applications`,
        })),
        (t[12] = s),
        (t[13] = _));
    let v;
    t[14] === s
      ? (v = t[15])
      : ((v = s.formatMessage({
          id: `settings.chronicle.permissions.searchApps`,
          defaultMessage: `Search apps`,
          description: `Placeholder for searching Computer history applications`,
        })),
        (t[14] = s),
        (t[15] = v));
    let y;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = (e) => l(e.currentTarget.value)), (t[16] = y))
      : (y = t[16]);
    let b;
    (t[17] !== c || t[18] !== _ || t[19] !== v
      ? ((b = (0, $.jsx)(k.SearchInput, {
          autoFocus: !0,
          "aria-label": _,
          placeholder: v,
          value: c,
          onChange: y,
        })),
        (t[17] = c),
        (t[18] = _),
        (t[19] = v),
        (t[20] = b))
      : (b = t[20]),
      (u = (0, $.jsxs)($.Fragment, {
        children: [
          b,
          i
            ? (0, $.jsx)(k.Message, {
                children: (0, $.jsx)(h, {
                  id: `settings.chronicle.permissions.loadingApps`,
                  defaultMessage: `Loading apps…`,
                  description: `Shown while detected Computer history applications are loading`,
                }),
              })
            : r
              ? (0, $.jsx)(k.Message, {
                  children: (0, $.jsx)(h, {
                    id: `settings.chronicle.permissions.appsError`,
                    defaultMessage: `Detected apps could not be loaded`,
                    description: `Shown when detected Computer history applications cannot be loaded`,
                  }),
                })
              : g.length === 0
                ? (0, $.jsx)(k.Message, {
                    children:
                      m.length === 0
                        ? (0, $.jsx)(h, {
                            id: `settings.chronicle.permissions.allAppsAdded`,
                            defaultMessage: `All detected apps are added`,
                            description: `Shown when no more detected apps can be added`,
                          })
                        : (0, $.jsx)(h, {
                            id: `settings.chronicle.permissions.noAppsFound`,
                            defaultMessage: `No apps found`,
                            description: `Shown when no detected apps match the search`,
                          }),
                  })
                : g.map((e) =>
                    (0, $.jsx)(
                      k.Item,
                      {
                        onSelect: () => a(e),
                        children: (0, $.jsx)(Ct, { application: e }),
                      },
                      e.bundleIdentifier,
                    ),
                  ),
        ],
      })),
      (t[0] = n),
      (t[1] = s),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = c),
      (t[6] = o),
      (t[7] = u));
  } else u = t[7];
  return u;
}
function xt(e) {
  let t = (0, Dt.c)(31),
    { behavior: n, children: r, kind: i, onBehaviorChange: a } = e,
    o;
  t[0] !== n || t[1] !== i
    ? ((o = (0, $.jsx)(pt, { behavior: n, kind: i })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(F, {
        className: `text-tertiary`,
        "aria-hidden": !1,
        legacyIcon: f,
        asset16: C,
        legacyClassName: `icon-2xs`,
      })),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === o
    ? (c = t[5])
    : ((c = (0, $.jsxs)(d, {
        color: `ghostActive`,
        size: `compact`,
        className: `-ms-2 gap-[7px] self-start !border-0 !text-[14px] !leading-5 !font-medium tracking-normal`,
        children: [o, s],
      })),
      (t[4] = o),
      (t[5] = c));
  let l = n === `observe` ? p : void 0,
    u;
  t[6] === a ? (u = t[7]) : ((u = () => a(`observe`)), (t[6] = a), (t[7] = u));
  let m;
  t[8] === i
    ? (m = t[9])
    : ((m = (0, $.jsx)(pt, { behavior: `observe`, kind: i })),
      (t[8] = i),
      (t[9] = m));
  let h;
  t[10] !== l || t[11] !== u || t[12] !== m
    ? ((h = (0, $.jsx)(k.Item, {
        rightIconAsset: l,
        onSelect: u,
        children: m,
      })),
      (t[10] = l),
      (t[11] = u),
      (t[12] = m),
      (t[13] = h))
    : (h = t[13]);
  let g = n === `do_not_observe` ? p : void 0,
    _;
  t[14] === a
    ? (_ = t[15])
    : ((_ = () => a(`do_not_observe`)), (t[14] = a), (t[15] = _));
  let v;
  t[16] === i
    ? (v = t[17])
    : ((v = (0, $.jsx)(pt, { behavior: `do_not_observe`, kind: i })),
      (t[16] = i),
      (t[17] = v));
  let y;
  t[18] !== v || t[19] !== g || t[20] !== _
    ? ((y = (0, $.jsx)(k.Item, {
        rightIconAsset: g,
        onSelect: _,
        children: v,
      })),
      (t[18] = v),
      (t[19] = g),
      (t[20] = _),
      (t[21] = y))
    : (y = t[21]);
  let b;
  t[22] !== y || t[23] !== c || t[24] !== h
    ? ((b = (0, $.jsxs)(fe, {
        contentWidth: `menu`,
        triggerButton: c,
        children: [h, y],
      })),
      (t[22] = y),
      (t[23] = c),
      (t[24] = h),
      (t[25] = b))
    : (b = t[25]);
  let x;
  t[26] === r
    ? (x = t[27])
    : ((x = (0, $.jsx)(`div`, {
        className: `flex h-[250px] min-h-0 flex-col overflow-visible rounded-xl border border-default bg-text/[0.025]`,
        children: r,
      })),
      (t[26] = r),
      (t[27] = x));
  let S;
  return (
    t[28] !== b || t[29] !== x
      ? ((S = (0, $.jsxs)(`section`, {
          className: `flex min-h-0 flex-col gap-2`,
          children: [b, x],
        })),
        (t[28] = b),
        (t[29] = x),
        (t[30] = S))
      : (S = t[30]),
    S
  );
}
function St(e) {
  let t = (0, Dt.c)(17),
    { icon: n, label: r, onRemove: i, subtitle: a } = e,
    o = x(),
    s;
  t[0] === r
    ? (s = t[1])
    : ((s = (0, $.jsx)(`span`, { className: `truncate`, children: r })),
      (t[0] = r),
      (t[1] = s));
  let c;
  t[2] === a
    ? (c = t[3])
    : ((c =
        a == null
          ? null
          : (0, $.jsx)(`span`, {
              className: `truncate text-[11px] leading-[15px] text-secondary`,
              children: a,
            })),
      (t[2] = a),
      (t[3] = c));
  let l;
  t[4] !== s || t[5] !== c
    ? ((l = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-col`,
        children: [s, c],
      })),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === o
    ? (u = t[8])
    : ((u = o.formatMessage({
        id: `settings.chronicle.permissions.remove`,
        defaultMessage: `Remove`,
        description: `Remove a Computer history permission item`,
      })),
      (t[7] = o),
      (t[8] = u));
  let f;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(de, {})), (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] !== i || t[11] !== u
    ? ((p = (0, $.jsx)(d, {
        color: `ghost`,
        size: `iconSm`,
        uniform: !0,
        className: `!size-6 !rounded-lg !p-0 !text-secondary opacity-0 transition-opacity group-focus-within/permission:opacity-100 group-hover/permission:opacity-100 focus-visible:opacity-100 enabled:hover:!text-default [&>svg]:!size-3`,
        "aria-label": u,
        onClick: i,
        children: f,
      })),
      (t[10] = i),
      (t[11] = u),
      (t[12] = p))
    : (p = t[12]);
  let m;
  return (
    t[13] !== n || t[14] !== l || t[15] !== p
      ? ((m = (0, $.jsxs)(`div`, {
          className: `group/permission grid min-h-10 shrink-0 grid-cols-[24px_minmax(0,1fr)_24px] items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] leading-[17px] focus-within:bg-primary-ghost-hover hover:bg-primary-ghost-hover`,
          children: [n, l, p],
        })),
        (t[13] = n),
        (t[14] = l),
        (t[15] = p),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
function Ct(e) {
  let t = (0, Dt.c)(8),
    { application: n } = e,
    r;
  t[0] !== n.displayName || t[1] !== n.iconDataURL
    ? ((r =
        n.iconDataURL == null
          ? (0, $.jsx)(`span`, {
              className: `flex size-6 shrink-0 items-center justify-center rounded-lg bg-text/5 text-[10px]`,
              "aria-hidden": `true`,
              children: n.displayName.slice(0, 1),
            })
          : (0, $.jsx)(`img`, {
              className: `size-6 shrink-0 object-contain`,
              src: n.iconDataURL,
              alt: ``,
            })),
      (t[0] = n.displayName),
      (t[1] = n.iconDataURL),
      (t[2] = r))
    : (r = t[2]);
  let i;
  t[3] === n.displayName
    ? (i = t[4])
    : ((i = (0, $.jsx)(`span`, {
        className: `truncate`,
        children: n.displayName,
      })),
      (t[3] = n.displayName),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, $.jsxs)(`span`, {
          className: `flex min-w-0 items-center gap-2.5`,
          children: [r, i],
        })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function wt(e) {
  let t = (0, Dt.c)(13),
    { application: n, onRemove: r, subtitle: i } = e,
    a;
  t[0] === n.bundleIdentifier
    ? (a = t[1])
    : ((a = { kind: `appId`, appId: n.bundleIdentifier }),
      (t[0] = n.bundleIdentifier),
      (t[1] = a));
  let o = xe(a),
    s = n.iconDataURL == null ? (o?.appPath ?? null) : null,
    c;
  t[2] === s ? (c = t[3]) : ((c = { appPath: s }), (t[2] = s), (t[3] = c));
  let { iconSmall: l } = G(c),
    u = n.iconDataURL ?? l,
    d;
  t[4] !== n.displayName || t[5] !== u || t[6] !== o?.displayName
    ? ((d = u
        ? (0, $.jsx)(`img`, {
            className: `size-6 shrink-0 object-contain`,
            src: u,
            alt: ``,
          })
        : (0, $.jsx)(`span`, {
            className: `flex size-6 shrink-0 items-center justify-center rounded-lg bg-text/5 text-[10px]`,
            "aria-hidden": `true`,
            children: (o?.displayName ?? n.displayName).slice(0, 1),
          })),
      (t[4] = n.displayName),
      (t[5] = u),
      (t[6] = o?.displayName),
      (t[7] = d))
    : (d = t[7]);
  let f = o?.displayName ?? n.displayName,
    p;
  return (
    t[8] !== r || t[9] !== i || t[10] !== d || t[11] !== f
      ? ((p = (0, $.jsx)(St, { icon: d, label: f, subtitle: i, onRemove: r })),
        (t[8] = r),
        (t[9] = i),
        (t[10] = d),
        (t[11] = f),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
function Tt(e, t) {
  return e === `observe`
    ? t === 0
      ? (0, $.jsx)(h, {
          id: `settings.chronicle.permissions.allWebsites`,
          defaultMessage: `All websites`,
          description: `Browser permission subtitle when every website is included`,
        })
      : (0, $.jsx)(h, {
          id: `settings.chronicle.permissions.allButWebsites`,
          defaultMessage: `All but {count, plural, one {# website} other {# websites}}`,
          description: `Browser permission subtitle when some websites are excluded`,
          values: { count: t },
        })
    : t === 0
      ? (0, $.jsx)(h, {
          id: `settings.chronicle.permissions.noWebsites`,
          defaultMessage: `No websites`,
          description: `Browser permission subtitle when no websites are included`,
        })
      : (0, $.jsx)(h, {
          id: `settings.chronicle.permissions.onlyWebsites`,
          defaultMessage: `Only {count, plural, one {# website} other {# websites}}`,
          description: `Browser permission subtitle when only some websites are included`,
          values: { count: t },
        });
}
function Et(e) {
  let t = e.trim().toLowerCase();
  if (t === ``) return null;
  try {
    return new URL(t.includes(`://`) ? t : `https://${t}`).hostname;
  } catch {
    return null;
  }
}
var Dt, Ot, Q, $;
function kt() {
  return (kt = e(() => {
    ((Dt = z()),
      g(),
      n(),
      O(),
      (Ot = t(P(), 1)),
      M(),
      (Q = A()),
      _(),
      $e(),
      _e(),
      y(),
      B(),
      E(),
      L(),
      b(),
      D(),
      ee(),
      m(),
      he(),
      R(),
      Se(),
      s(),
      ht(),
      Ce(),
      ($ = j()));
  }))();
}
export {
  Le as S,
  Ye as _,
  ct as a,
  He as b,
  ot as c,
  at as d,
  ht as f,
  Ue as g,
  qe as h,
  et as i,
  it as l,
  Ke as m,
  kt as n,
  st as o,
  Je as p,
  tt as r,
  lt as s,
  gt as t,
  rt as u,
  Ge as v,
  J as x,
  Re as y,
};
//# sourceMappingURL=chronicle-permissions-dialog-fbb4fe8aa14d.js.map
