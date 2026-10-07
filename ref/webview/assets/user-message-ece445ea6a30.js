const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./hook-stats-dialog-94dc3543771e.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./hooks-settings-model-f200bbc1bcb6.js",
      "./hooks-settings-copy-8f7f0c0e45ad.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BC as n,
  BS as r,
  CEt as i,
  D$ as a,
  GJt as o,
  HE as s,
  Hcn as c,
  Hg as l,
  Hh as u,
  KJt as d,
  Kq as f,
  M$ as p,
  ME as m,
  Nin as h,
  Oin as g,
  Oun as ee,
  P$ as _,
  PE as te,
  QT as v,
  Qun as ne,
  Rin as re,
  Rq as ie,
  T0 as ae,
  TE as oe,
  Ucn as y,
  Uh as se,
  Uq as ce,
  VC as le,
  VE as ue,
  VS as de,
  Vg as b,
  XT as fe,
  YXt as pe,
  ZRt as me,
  ZS as x,
  _7t as he,
  aIt as S,
  cfn as C,
  dS as ge,
  eC as _e,
  eln as w,
  f7t as ve,
  fS as T,
  jEt as ye,
  k$ as E,
  kun as D,
  m7t as be,
  nzt as xe,
  sfn as O,
  tC as Se,
  vYt as k,
  w0 as Ce,
  wE as A,
  y7t as we,
} from "./app-shared-122c56612a72.js";
import {
  Cl as Te,
  Evt as j,
  F1t as M,
  J1t as Ee,
  L1t as De,
  N1t as N,
  P2t as Oe,
  Qc as ke,
  R1t as Ae,
  S1t as je,
  Sbt as Me,
  Tvt as Ne,
  Xl as Pe,
  Zl as Fe,
  ap as Ie,
  au as Le,
  b1t as Re,
  cl as ze,
  cu as Be,
  el as Ve,
  eu as He,
  fHt as Ue,
  ip as P,
  pHt as We,
  q1t as Ge,
  sl as Ke,
  su as F,
  tl as qe,
  tu as Je,
  wbt as Ye,
  x1t as Xe,
  y1t as Ze,
  z1t as Qe,
} from "./app-initial-69cd8dbddec5.js";
import {
  Md as $e,
  Sn as et,
  jd as tt,
  lm as nt,
  um as I,
  xn as L,
} from "./app-primary-1a9a7a89414a.js";
import { a as R, t as z } from "./timestamps-85bd12c0e1b2.js";
import {
  n as B,
  t as V,
} from "./collapsible-user-message-content-aa312a76b878.js";
import { n as rt, t as H } from "./user-formatted-text-419e2c3bae0c.js";
import {
  n as it,
  r as at,
} from "./plan-implementation-request-0cd55f1ae7b1.js";
import { n as ot, t as U } from "./hooks-7ed0bccbe96e.js";
function st({ intl: e, sentAtMs: t, now: n, weekdayFormat: r = `long` }) {
  let i = new Date(t),
    a = z(i, n),
    o = {
      hour: `numeric`,
      minute: `2-digit`,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };
  return a === 0
    ? e.formatDate(i, o)
    : a < 0 && a > -7
      ? e.formatDate(i, { ...o, weekday: r })
      : e.formatDate(i, { ...o, month: `short`, day: `numeric` });
}
function W() {
  return (W = e(() => {
    R();
  }))();
}
function ct(e) {
  let t = (0, G.c)(10),
    { className: n, sentAtMs: r, nowMs: i, weekdayFormat: a } = e,
    o = re();
  if (r == null) return null;
  let s;
  t[0] === n
    ? (s = t[1])
    : ((s = c(`text-xs text-tertiary`, n)), (t[0] = n), (t[1] = s));
  let l;
  t[2] !== o || t[3] !== i || t[4] !== r || t[5] !== a
    ? ((l = st({
        intl: o,
        sentAtMs: r,
        now: i == null ? new Date() : new Date(i),
        weekdayFormat: a,
      })),
      (t[2] = o),
      (t[3] = i),
      (t[4] = r),
      (t[5] = a),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] !== s || t[8] !== l
      ? ((u = (0, K.jsx)(`span`, { className: s, children: l })),
        (t[7] = s),
        (t[8] = l),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
var G, K;
function q() {
  return (q = e(() => {
    ((G = O()), y(), g(), W(), (K = w()));
  }))();
}
function lt(e) {
  let t = (0, dt.c)(18),
    { stats: n } = e,
    r = re(),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r.formatMessage({
        id: `assistantMessage.hookStats.dialogLabel`,
        defaultMessage: `Hook stats`,
        description: `Accessible label and tooltip for the button opening hook run statistics for this turn`,
      })),
      (t[0] = r),
      (t[1] = i));
  let a = i,
    o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { "aria-describedby": void 0 }), (t[2] = o))
    : (o = t[2]);
  let s = (n.blockedCount > 0 || n.errorCount > 0) && `text-warning`,
    l;
  t[3] === s
    ? (l = t[4])
    : ((l = c(`icon-xs pointer-events-none`, s)), (t[3] = s), (t[4] = l));
  let u;
  t[5] === l
    ? (u = t[6])
    : ((u = (0, J.jsx)(U, { className: l })), (t[5] = l), (t[6] = u));
  let d;
  t[7] !== a || t[8] !== u
    ? ((d = (0, J.jsx)(`button`, {
        className: `electron:[&>svg]:icon-sm flex cursor-interaction items-center justify-center rounded-full border border-transparent p-0.5 text-tertiary select-none no-drag hover:bg-primary-ghost-hover hover:text-default focus:outline-none focus-visible:bg-primary-ghost-hover focus-visible:text-default electron:rounded-md electron:p-1`,
        type: `button`,
        "aria-label": a,
        children: u,
      })),
      (t[7] = a),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] !== a || t[11] !== d
    ? ((f = (0, J.jsx)(fe, { tooltipContent: a, children: d })),
      (t[10] = a),
      (t[11] = d),
      (t[12] = f))
    : (f = t[12]);
  let p;
  t[13] === n
    ? (p = t[14])
    : ((p = (0, J.jsx)(Y, { stats: n })), (t[13] = n), (t[14] = p));
  let m;
  return (
    t[15] !== f || t[16] !== p
      ? ((m = (0, J.jsx)(x, {
          autoFocusCloseButton: !0,
          contentProps: o,
          size: `xwideTall`,
          triggerContent: f,
          children: p,
        })),
        (t[15] = f),
        (t[16] = p),
        (t[17] = m))
      : (m = t[17]),
    m
  );
}
function ut(e) {
  let t = (0, dt.c)(3),
    { failed: n } = e,
    r = n !== void 0 && n,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, J.jsx)(_e, {
        children: (0, J.jsx)(h, {
          id: `assistantMessage.hookStats.dialogTitle`,
          defaultMessage: `Hook stats`,
          description: `Title of the dialog showing hook runs for one completed turn`,
        }),
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  return (
    t[1] === r
      ? (a = t[2])
      : ((a = (0, J.jsxs)(J.Fragment, {
          children: [
            i,
            (0, J.jsx)(`p`, {
              className: `text-secondary`,
              children: r
                ? (0, J.jsx)(h, {
                    id: `assistantMessage.hookStats.loadFailed`,
                    defaultMessage: `Could not load hook stats`,
                    description: `Shown when the hook history dialog could not load its display component`,
                  })
                : (0, J.jsx)(h, {
                    id: `assistantMessage.hookStats.loading`,
                    defaultMessage: `Loading hook stats…`,
                    description: `Shown while the hook history dialog loads its display component`,
                  }),
            }),
          ],
        })),
        (t[1] = r),
        (t[2] = a)),
    a
  );
}
var dt, J, Y;
function ft() {
  return (ft = e(() => {
    ((dt = O()),
      y(),
      g(),
      Se(),
      A(),
      v(),
      ot(),
      (J = w()),
      t(),
      (Y = oe(
        async () =>
          (
            await ne(
              async () => {
                let { HookStatsDialogContent: e } = await import(
                  `./hook-stats-dialog-94dc3543771e.js`
                );
                return { HookStatsDialogContent: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5]),
              import.meta.url,
            )
          ).HookStatsDialogContent,
        {
          fallback: (0, J.jsx)(ut, {}),
          errorFallback: (0, J.jsx)(ut, { failed: !0 }),
        },
      )));
  }))();
}
function pt(e) {
  let t = (0, mt.c)(17),
    {
      ref: n,
      text: r,
      cwd: i,
      hostId: o,
      collapsedLineCount: s,
      directives: c,
      isAeonFormatted: l,
      renderMath: u,
    } = e,
    d = be(a),
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { name: `browser.in-app` }), (t[0] = f))
    : (f = t[0]);
  let m = he(ue, f).isCapable,
    h;
  t[1] !== m || t[2] !== d
    ? ((h = m ? (p(d.value) ?? void 0) : void 0),
      (t[1] = m),
      (t[2] = d),
      (t[3] = h))
    : (h = t[3]);
  let g = h,
    ee;
  t[4] !== i ||
  t[5] !== c ||
  t[6] !== g ||
  t[7] !== o ||
  t[8] !== n ||
  t[9] !== u ||
  t[10] !== r
    ? ((ee = (0, ht.jsx)(H, {
        ref: n,
        cwd: i,
        directives: c,
        externalLinkContextMenuConversationId: g,
        hostId: o,
        renderMath: u,
        text: r,
        variant: `user-message`,
      })),
      (t[4] = i),
      (t[5] = c),
      (t[6] = g),
      (t[7] = o),
      (t[8] = n),
      (t[9] = u),
      (t[10] = r),
      (t[11] = ee))
    : (ee = t[11]);
  let _;
  return (
    t[12] !== s || t[13] !== l || t[14] !== ee || t[15] !== r
      ? ((_ = (0, ht.jsx)(V, {
          collapsedLineCount: s,
          isAeonFormatted: l,
          text: r,
          children: ee,
        })),
        (t[12] = s),
        (t[13] = l),
        (t[14] = ee),
        (t[15] = r),
        (t[16] = _))
      : (_ = t[16]),
    _
  );
}
var mt, ht;
function gt() {
  return (gt = e(() => {
    ((mt = O()), ve(), s(), _(), rt(), B(), (ht = w()));
  }))();
}
function _t(e) {
  let t = (0, bt.c)(120),
    {
      allowEmptyMessage: n,
      cwd: r,
      enablePlainMessageRichTextEditing: i,
      hostId: a,
      initialAuthoredMarkdownLinkSourcesByOccurrence: s,
      initialMessage: c,
      initialLiteralMarkdownLinkSources: l,
      initialRenderFormat: d,
      onCancel: f,
      onDraftChange: p,
      onEditInputMount: g,
      onSubmit: ee,
    } = e,
    _ = n !== void 0 && n,
    te = i !== void 0 && i,
    v = s === void 0 ? null : s,
    ne = l === void 0 ? null : l,
    ie = be(o),
    ae = re(),
    oe = we(We),
    y = ye(pe.composerEnterBehavior),
    se = ye(pe.composerPlainTextMode),
    ce = (0, X.useRef)(null),
    le;
  t[0] !== te ||
  t[1] !== y ||
  t[2] !== v ||
  t[3] !== ne ||
  t[4] !== c ||
  t[5] !== d ||
  t[6] !== se
    ? ((le = () => {
        let e = Re(c),
          t = Ze(c),
          n = d === `markdown` || (te && !Xe(c)),
          r = n ? `literal` : `plain`;
        d === `markdown`
          ? (r = `prompt`)
          : (e || t) && (r = n ? `literal-prompt` : `prompt`);
        let i = n ? (ne ?? De(c)) : null,
          a = Te(c, {
            defaultTextKind: r,
            enterBehavior: y,
            enableRichText: n,
            enableSelectedTextLinks: !0,
            enableSlashCommands: !1,
            literalMarkdownLinkSources: i,
            plainTextMode: se,
            restoreMarkdownLinksAsTextLinks: !0,
            restorePathLinksAsFileMentions: e || !t,
          });
        return {
          authoredMarkdownLinkOccurrenceIds: new Set(
            (a.getLiteralMarkdownLinks() ?? []).flatMap((e, t) => {
              let { occurrenceId: n } = e;
              return n != null && (v == null ? d === `markdown` : v[t] != null)
                ? [n]
                : [];
            }),
          ),
          editor: a,
        };
      }),
      (t[0] = te),
      (t[1] = y),
      (t[2] = v),
      (t[3] = ne),
      (t[4] = c),
      (t[5] = d),
      (t[6] = se),
      (t[7] = le))
    : (le = t[7]);
  let [ue] = (0, X.useState)(le),
    { authoredMarkdownLinkOccurrenceIds: de, editor: b } = ue,
    fe;
  t[8] !== b.view.dom || t[9] !== g
    ? ((fe = () => g?.(b.view.dom)),
      (t[8] = b.view.dom),
      (t[9] = g),
      (t[10] = fe))
    : (fe = t[10]);
  let me = (0, X.useEffectEvent)(fe),
    x;
  t[11] === me ? (x = t[12]) : ((x = () => me()), (t[11] = me), (t[12] = x));
  let he;
  (t[13] === b ? (he = t[14]) : ((he = [b]), (t[13] = b), (t[14] = he)),
    (0, X.useLayoutEffect)(x, he));
  let S, C;
  (t[15] !== b || t[16] !== y
    ? ((S = () => {
        b.setEnterBehavior(y);
      }),
      (C = [b, y]),
      (t[15] = b),
      (t[16] = y),
      (t[17] = S),
      (t[18] = C))
    : ((S = t[17]), (C = t[18])),
    (0, X.useLayoutEffect)(S, C));
  let ge, _e;
  (t[19] !== b || t[20] !== se
    ? ((ge = () => {
        b.setPlainTextMode(se);
      }),
      (_e = [b, se]),
      (t[19] = b),
      (t[20] = se),
      (t[21] = ge),
      (t[22] = _e))
    : ((ge = t[21]), (_e = t[22])),
    (0, X.useEffect)(ge, _e));
  let w;
  (t[23] === b
    ? (w = t[24])
    : ((w = () => {
        b.view.isDestroyed || b.destroy();
      }),
      (t[23] = b),
      (t[24] = w)),
    Ke(w, b));
  let ve;
  bb0: {
    if (r == null) {
      ve = void 0;
      break bb0;
    }
    let e;
    (t[25] === r ? (e = t[26]) : ((e = [r]), (t[25] = r), (t[26] = e)),
      (ve = e));
  }
  let T = ve,
    E = Fe(b),
    D = Ve(b),
    xe = E.ui?.active ?? !1,
    O;
  t[27] === xe
    ? (O = t[28])
    : ((O = { anchorRef: ce, isActive: xe }), (t[27] = xe), (t[28] = O));
  let Se = I(O),
    k = D.ui?.active ?? !1,
    Ce;
  t[29] === k
    ? (Ce = t[30])
    : ((Ce = { anchorRef: ce, isActive: k }), (t[29] = k), (t[30] = Ce));
  let A = I(Ce),
    [j, M] = (0, X.useState)(!1),
    Ee = Ye(b, vt, `document`),
    N;
  t[31] !== de || t[32] !== b || t[33] !== p
    ? ((N = (e) => {
        e && p(yt(b, de, b.getPersistedText()));
      }),
      (t[31] = de),
      (t[32] = b),
      (t[33] = p),
      (t[34] = N))
    : (N = t[34]);
  let ke = (0, X.useEffectEvent)(N),
    Ae;
  t[35] === f
    ? (Ae = t[36])
    : ((Ae = () => {
        f();
      }),
      (t[35] = f),
      (t[36] = Ae));
  let je = (0, X.useEffectEvent)(Ae),
    Me;
  t[37] !== b.view || t[38] !== ke
    ? ((Me = () => Oe(b.view, ke)),
      (t[37] = b.view),
      (t[38] = ke),
      (t[39] = Me))
    : (Me = t[39]);
  let Ne;
  (t[40] === b ? (Ne = t[41]) : ((Ne = [b]), (t[40] = b), (t[41] = Ne)),
    (0, X.useEffect)(Me, Ne));
  let Pe;
  t[42] !== b.view || t[43] !== je
    ? ((Pe = () =>
        Ie(b.view, {
          Escape: (e) => !e.defaultPrevented && (e.preventDefault(), je(), !0),
        })),
      (t[42] = b.view),
      (t[43] = je),
      (t[44] = Pe))
    : (Pe = t[44]);
  let Ue;
  (t[45] === b ? (Ue = t[46]) : ((Ue = [b]), (t[45] = b), (t[46] = Ue)),
    (0, X.useEffect)(Pe, Ue));
  let P;
  t[47] !== _ ||
  t[48] !== de ||
  t[49] !== b ||
  t[50] !== j ||
  t[51] !== ee ||
  t[52] !== ie
    ? ((P = async () => {
        let e = vt(b);
        j ||
          ie.get(We) ||
          (!e && !_) ||
          (M(!0),
          await (async () => {
            let { message: t, renderFormat: n } = yt(b, de, b.getText());
            await ee(e ? t.trim() : ``, e ? n : void 0);
          })().finally(() => {
            M(!1);
          }));
      }),
      (t[47] = _),
      (t[48] = de),
      (t[49] = b),
      (t[50] = j),
      (t[51] = ee),
      (t[52] = ie),
      (t[53] = P))
    : (P = t[53]);
  let Ge = P,
    F;
  t[54] === Ge
    ? (F = t[55])
    : ((F = (e) => {
        (e.preventDefault(), Ge());
      }),
      (t[54] = Ge),
      (t[55] = F));
  let Je = E.ui?.active ?? !1,
    Qe = E.ui?.query ?? ``,
    $e = E.ui?.source ?? null,
    et;
  t[56] !== a ||
  t[57] !== E.addMention ||
  t[58] !== E.closeAutocomplete ||
  t[59] !== E.setSelectedMention ||
  t[60] !== T ||
  t[61] !== Qe ||
  t[62] !== $e
    ? ((et = (0, Z.jsx)(Be, {
        hostId: a,
        onAddContext: E.addMention,
        onRequestClose: E.closeAutocomplete,
        onUpdateSelectedMention: E.setSelectedMention,
        query: Qe,
        fileSearchRootPaths: T,
        skillRoots: T,
        source: $e,
      })),
      (t[56] = a),
      (t[57] = E.addMention),
      (t[58] = E.closeAutocomplete),
      (t[59] = E.setSelectedMention),
      (t[60] = T),
      (t[61] = Qe),
      (t[62] = $e),
      (t[63] = et))
    : (et = t[63]);
  let tt;
  t[64] !== Se || t[65] !== b || t[66] !== E.ui || t[67] !== Je || t[68] !== et
    ? ((tt = (0, Z.jsx)(u, {
        anchorRef: ce,
        composerController: b,
        isActive: Je,
        mentionUiState: E.ui,
        placement: Se,
        children: et,
      })),
      (t[64] = Se),
      (t[65] = b),
      (t[66] = E.ui),
      (t[67] = Je),
      (t[68] = et),
      (t[69] = tt))
    : (tt = t[69]);
  let nt = r ?? void 0,
    L;
  t[70] !== b ||
  t[71] !== a ||
  t[72] !== T ||
  t[73] !== D ||
  t[74] !== A ||
  t[75] !== nt
    ? ((L = (0, Z.jsx)(qe, {
        autocomplete: D,
        cwd: nt,
        roots: T,
        hostId: a,
        composerController: b,
        anchorRef: ce,
        placement: A,
      })),
      (t[70] = b),
      (t[71] = a),
      (t[72] = T),
      (t[73] = D),
      (t[74] = A),
      (t[75] = nt),
      (t[76] = L))
    : (L = t[76]);
  let R = E.ui?.active === !0,
    z;
  t[77] !== b || t[78] !== a || t[79] !== T || t[80] !== R
    ? ((z = (0, Z.jsx)(He, {
        composerController: b,
        hostId: a,
        roots: T,
        shouldLoadPlugins: R,
      })),
      (t[77] = b),
      (t[78] = a),
      (t[79] = T),
      (t[80] = R),
      (t[81] = z))
    : (z = t[81]);
  let B;
  t[82] === ae
    ? (B = t[83])
    : ((B = ae.formatMessage({
        id: `codex.userMessage.editTextareaAriaLabel`,
        defaultMessage: `Edit message`,
        description: `Aria label for the editor used to edit the previous user message`,
      })),
      (t[82] = ae),
      (t[83] = B));
  let V;
  t[84] === ae
    ? (V = t[85])
    : ((V = ae.formatMessage({
        id: `codex.userMessage.editPlaceholder`,
        defaultMessage: `Edit message`,
        description: `Placeholder shown in the editor used to edit a previous user message`,
      })),
      (t[84] = ae),
      (t[85] = V));
  let rt;
  t[86] !== E.handleMentionEvent || t[87] !== D.handleMentionEvent
    ? ((rt = (e) => {
        Le(e, {
          onAtMention: E.handleMentionEvent,
          onSkillMention: D.handleMentionEvent,
        });
      }),
      (t[86] = E.handleMentionEvent),
      (t[87] = D.handleMentionEvent),
      (t[88] = rt))
    : (rt = t[88]);
  let H;
  t[89] === Ge
    ? (H = t[90])
    : ((H = () => {
        Ge();
      }),
      (t[89] = Ge),
      (t[90] = H));
  let it;
  t[91] !== b || t[92] !== B || t[93] !== V || t[94] !== rt || t[95] !== H
    ? ((it = (0, Z.jsx)(ze, {
        ariaLabel: B,
        className: `font-content text-base`,
        composerController: b,
        placeholder: V,
        onSuggestionHandler: rt,
        onSubmit: H,
      })),
      (t[91] = b),
      (t[92] = B),
      (t[93] = V),
      (t[94] = rt),
      (t[95] = H),
      (t[96] = it))
    : (it = t[96]);
  let at;
  t[97] !== oe || t[98] !== it
    ? ((at = (0, Z.jsx)(`div`, {
        className: `mb-2 flex-grow overflow-y-auto px-3 pt-3`,
        inert: oe,
        children: it,
      })),
      (t[97] = oe),
      (t[98] = it),
      (t[99] = at))
    : (at = t[99]);
  let ot;
  t[100] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ot = (0, Z.jsx)(h, {
        id: `codex.userMessage.cancelEditMessage`,
        defaultMessage: `Cancel`,
        description: `Button label for canceling an edited user message`,
      })),
      (t[100] = ot))
    : (ot = t[100]);
  let U;
  t[101] !== j || t[102] !== f
    ? ((U = (0, Z.jsx)(m, {
        color: `outline`,
        size: `toolbar`,
        disabled: j,
        onClick: f,
        children: ot,
      })),
      (t[101] = j),
      (t[102] = f),
      (t[103] = U))
    : (U = t[103]);
  let st = oe || (!Ee && !_),
    W;
  t[104] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, Z.jsx)(h, {
        id: `codex.userMessage.sendEditedMessage`,
        defaultMessage: `Send`,
        description: `Button label for submitting an edited user message`,
      })),
      (t[104] = W))
    : (W = t[104]);
  let ct;
  t[105] !== j || t[106] !== st
    ? ((ct = (0, Z.jsx)(m, {
        color: `primary`,
        size: `toolbar`,
        loading: j,
        disabled: st,
        type: `submit`,
        children: W,
      })),
      (t[105] = j),
      (t[106] = st),
      (t[107] = ct))
    : (ct = t[107]);
  let G;
  t[108] !== U || t[109] !== ct
    ? ((G = (0, Z.jsxs)(`div`, {
        className: `flex justify-end gap-1.5 px-3 pb-3`,
        children: [U, ct],
      })),
      (t[108] = U),
      (t[109] = ct),
      (t[110] = G))
    : (G = t[110]);
  let K;
  t[111] !== tt || t[112] !== L || t[113] !== z || t[114] !== at || t[115] !== G
    ? ((K = (0, Z.jsxs)(`div`, {
        ref: ce,
        className: `relative z-10 flex min-h-0 flex-1 flex-col`,
        children: [tt, L, z, at, G],
      })),
      (t[111] = tt),
      (t[112] = L),
      (t[113] = z),
      (t[114] = at),
      (t[115] = G),
      (t[116] = K))
    : (K = t[116]);
  let q;
  return (
    t[117] !== F || t[118] !== K
      ? ((q = (0, Z.jsx)(`form`, {
          className: `relative flex w-full flex-col rounded-3xl bg-text/5 dark:bg-primary-soft`,
          onSubmit: F,
          children: K,
        })),
        (t[117] = F),
        (t[118] = K),
        (t[119] = q))
      : (q = t[119]),
    q
  );
}
function vt(e) {
  let t = !1;
  return (
    e.view.state.doc.descendants(
      (e) => (
        (t =
          t || (e.isText && e.textContent.trim().length > 0) || N(e) != null),
        !t
      ),
    ),
    t
  );
}
function yt(e, t, n) {
  let r = e.getLiteralMarkdownLinks();
  if (r == null)
    return {
      authoredMarkdownLinkSourcesByOccurrence: null,
      literalMarkdownLinkSources: null,
      message: f(e.getPlainText()),
      renderFormat: void 0,
    };
  let i = e.getPlainText({ preserveLinkMarkers: !0 }),
    a = S(i).some(({ path: e }) => e.startsWith(ie)),
    o = r.map(({ literalSource: e }) => e),
    s = r.map(({ literalSource: e, occurrenceId: n, serializedLink: r }) =>
      n != null && t.has(n) ? (e ?? r) : null,
    );
  for (; s.length > 0 && s.at(-1) == null; ) s.pop();
  let c =
    e.hasMarkdownFormatting({ includeLinks: !1 }) ||
    a ||
    s.some((e) => e != null)
      ? `markdown`
      : void 0;
  return {
    authoredMarkdownLinkSourcesByOccurrence: s,
    literalMarkdownLinkSources: o,
    message: c == null ? i : Qe(n, o),
    renderFormat: c,
  };
}
var bt, X, Z;
function xt() {
  return (xt = e(() => {
    ((bt = O()),
      ve(),
      k(),
      (X = C()),
      g(),
      Ue(),
      se(),
      F(),
      Je(),
      P(),
      M(),
      Ae(),
      ce(),
      je(),
      Me(),
      Pe(),
      nt(),
      ke(),
      d(),
      i(),
      te(),
      (Z = w()));
  }))();
}
var St, Ct, wt, Tt, Et, Dt, Ot, kt, At, Q;
function jt() {
  return (jt = e(() => {
    ((St = `_bubble_11evq_1`),
      (Ct = `_leadingBubble_11evq_7`),
      (wt = `_compactMessageReaction_11evq_11`),
      (Tt = `_compactMessageBubble_11evq_15`),
      (Et = `_compactMessageContainer_11evq_31`),
      (Dt = `_otherUserMessage_11evq_39`),
      (Ot = `_accentedBubble_11evq_44`),
      (kt = `_temporaryBubble_11evq_58`),
      (At = `_temporaryOutline_11evq_64`),
      (Q = {
        bubble: St,
        leadingBubble: Ct,
        compactMessageReaction: wt,
        compactMessageBubble: Tt,
        compactMessageContainer: Et,
        otherUserMessage: Dt,
        accentedBubble: Ot,
        temporaryBubble: kt,
        temporaryOutline: At,
      }));
  }))();
}
function Mt(e) {
  let t = (0, Pt.c)(170),
    {
      message: i,
      alignment: o,
      accentColor: s,
      senderAccountUserId: l,
      sentAtMs: u,
      collapsedLineCount: d,
      alwaysShowActions: f,
      compactActions: p,
      hideActions: g,
      messageStatus: _,
      messageStatusIcon: te,
      messageReaction: v,
      messageReactionPlacement: ne,
      hookStats: ie,
      referencesPriorConversation: ae,
      reviewMode: oe,
      pullRequestFixMode: y,
      autoResolveSync: se,
      allowEmptyEditMessage: ce,
      enablePlainMessageRichTextEditing: le,
      hasExternalAttachments: ue,
      isAeonFormatted: de,
      isTemporaryChat: pe,
      commentCount: me,
      additionalActions: x,
      messageHeader: S,
      messageContent: C,
      copyContentRef: _e,
      copyPlainTextFromSource: w,
      editMessageFormat: ve,
      initialEditMessage: T,
      onCopy: ye,
      onEditInputMount: D,
      onEditMessage: O,
      onCopySucceeded: Se,
      threadId: k,
      turnId: A,
      cwd: Te,
      hostId: j,
    } = e,
    M = o === void 0 ? `end` : o,
    Ee = f !== void 0 && f,
    De = p !== void 0 && p,
    N = g !== void 0 && g,
    Oe = ne === void 0 ? `corner` : ne,
    ke = ae !== void 0 && ae,
    Ae = oe !== void 0 && oe,
    je = y !== void 0 && y,
    Me = se !== void 0 && se,
    Pe = ce !== void 0 && ce,
    Fe = le !== void 0 && le,
    Ie = ue !== void 0 && ue,
    Le = pe !== void 0 && pe,
    Re = me === void 0 ? 0 : me,
    ze = w !== void 0 && w,
    Be = be(a),
    Ve = we(We),
    He;
  t[0] !== Be.value || t[1] !== k
    ? ((He = k ?? E(Be.value)), (t[0] = Be.value), (t[1] = k), (t[2] = He))
    : (He = t[2]);
  let Ue = he(de == null && $e, He),
    P = de ?? Ue,
    Ke = we(l == null ? null : Ne),
    F = Ke != null && l !== Ke.accountUserId && l !== Ke.email,
    qe = ee(i),
    Je = qe.trim(),
    Ye = at(qe),
    Xe = O != null && A != null && !Ye,
    [Ze, Qe] = (0, Ft.useState)(!1),
    tt = (0, Ft.useRef)(null),
    nt = (0, Ft.useRef)(!1),
    I = he(et, A),
    L = Xe && I != null,
    R = re(),
    z = we(xe),
    B = Ye
      ? R.formatMessage({
          id: `codex.userMessage.implementPlan`,
          defaultMessage: `Yes, implement this plan`,
          description: `Display text for the synthetic implement-plan follow-up prompt`,
        })
      : qe,
    V = B.trim().length > 0,
    rt = ke || Ae || je || Me || Ie || Re > 0,
    H = V || !rt,
    it = rt || _ != null || (!De && !N && !P),
    ot;
  t[3] !== _e ||
  t[4] !== ze ||
  t[5] !== Ye ||
  t[6] !== ye ||
  t[7] !== Se ||
  t[8] !== z ||
  t[9] !== Qe ||
  t[10] !== k ||
  t[11] !== Je ||
  t[12] !== A
    ? ((ot = (e) => {
        if (nt.current) return;
        ((nt.current = !0),
          ye?.(),
          k != null &&
            A != null &&
            z.submitCodexAnalyticsEvent?.({
              action: `copy`,
              eventKind: `action`,
              metadata: { surface: `user_message` },
              threadId: k,
              turnId: A,
            }));
        let t = (_e ?? tt).current?.cloneNode(!0);
        if (t instanceof HTMLElement)
          for (let e of t.querySelectorAll(`[inert][aria-hidden="true"]`))
            e.removeAttribute(`aria-hidden`);
        let n = t instanceof HTMLElement && !Ye ? Ge(t) : null,
          i = !ze && n != null ? n.plainText : Ce(Je);
        r(
          n == null
            ? i
            : {
                "text/plain": i,
                "text/html": ze
                  ? `<div style="white-space: pre-wrap">${n.htmlText}</div>`
                  : n.htmlText,
              },
        )
          .then((t) => {
            t && (Se?.(i, e), Qe(!0), setTimeout(() => Qe(!1), 1500));
          })
          .finally(() => {
            nt.current = !1;
          });
      }),
      (t[3] = _e),
      (t[4] = ze),
      (t[5] = Ye),
      (t[6] = ye),
      (t[7] = Se),
      (t[8] = z),
      (t[9] = Qe),
      (t[10] = k),
      (t[11] = Je),
      (t[12] = A),
      (t[13] = ot))
    : (ot = t[13]);
  let U = ot,
    st;
  t[14] !== Be || t[15] !== A
    ? ((st = (e) => {
        Be.set(et, A, e);
      }),
      (t[14] = Be),
      (t[15] = A),
      (t[16] = st))
    : (st = t[16]);
  let W = st,
    G;
  t[17] !== O || t[18] !== W
    ? ((G = async (e, t) => {
        if (O != null)
          try {
            (t == null ? await O(e) : await O(e, t), W(null));
          } catch {}
      }),
      (t[17] = O),
      (t[18] = W),
      (t[19] = G))
    : (G = t[19]);
  let K = G,
    q;
  t[20] !== I ||
  t[21] !== ve ||
  t[22] !== T ||
  t[23] !== z ||
  t[24] !== Be ||
  t[25] !== W ||
  t[26] !== k ||
  t[27] !== Je ||
  t[28] !== A
    ? ((q = () => {
        Be.get(We) ||
          (k != null &&
            A != null &&
            z.submitCodexAnalyticsEvent?.({
              action: `edit`,
              eventKind: `action`,
              metadata: { surface: `user_message` },
              threadId: k,
              turnId: A,
            }),
          I ??
            W({
              authoredMarkdownLinkSourcesByOccurrence: null,
              literalMarkdownLinkSources: null,
              message: T?.trim() ?? Je,
              renderFormat: ve,
            }));
      }),
      (t[20] = I),
      (t[21] = ve),
      (t[22] = T),
      (t[23] = z),
      (t[24] = Be),
      (t[25] = W),
      (t[26] = k),
      (t[27] = Je),
      (t[28] = A),
      (t[29] = q))
    : (q = t[29]);
  let ut = q,
    dt;
  t[30] !== d ||
  t[31] !== Te ||
  t[32] !== B ||
  t[33] !== V ||
  t[34] !== j ||
  t[35] !== P ||
  t[36] !== C
    ? ((dt = V
        ? ((typeof C == `function` ? C(P) : C) ??
          (0, $.jsx)(pt, {
            ref: tt,
            text: B,
            cwd: Te ?? null,
            hostId: j,
            collapsedLineCount: d,
            isAeonFormatted: P,
          }))
        : (0, $.jsx)(`div`, {
            className: `mb-px text-size-chat text-codex-description`,
            children: (0, $.jsx)(h, {
              id: `codex.userMessage.noContent`,
              defaultMessage: `(No content)`,
              description: `Text for when a user message has no content`,
            }),
          })),
      (t[30] = d),
      (t[31] = Te),
      (t[32] = B),
      (t[33] = V),
      (t[34] = j),
      (t[35] = P),
      (t[36] = C),
      (t[37] = dt))
    : (dt = t[37]);
  let J = dt,
    Y,
    ft;
  if (
    t[38] !== s ||
    t[39] !== M ||
    t[40] !== Pe ||
    t[41] !== Te ||
    t[42] !== I ||
    t[43] !== Fe ||
    t[44] !== U ||
    t[45] !== K ||
    t[46] !== V ||
    t[47] !== j ||
    t[48] !== R ||
    t[49] !== P ||
    t[50] !== L ||
    t[51] !== F ||
    t[52] !== Le ||
    t[53] !== D ||
    t[54] !== Ze ||
    t[55] !== W ||
    t[56] !== H ||
    t[57] !== J
  ) {
    let e = c(
        `bg-user-message text-user-message min-w-0 max-w-(--user-chat-width) overflow-hidden break-words px-(--thread-content-margin) [&_.contain-inline-size]:[contain:initial]`,
        Q.bubble,
        M === `start` && Q.leadingBubble,
        P && Q.compactMessageBubble,
        F && Q.otherUserMessage,
        s != null && Q.accentedBubble,
        P ? `py-2` : `py-2.5`,
        Le ? Q.temporaryBubble : `rounded-2xl`,
        !V && `leading-none`,
      ),
      r;
    t[60] === s
      ? (r = t[61])
      : ((r = { "--user-message-accent-color": s }), (t[60] = s), (t[61] = r));
    let i = r,
      a;
    t[62] !== R || t[63] !== Ze
      ? ((a = Ze
          ? R.formatMessage({
              id: `codex.userMessage.copiedAriaLabel`,
              defaultMessage: `Copied`,
              description: `Aria label for the copy button after the content has been copied`,
            })
          : R.formatMessage({
              id: `codex.userMessage.copyAriaLabel`,
              defaultMessage: `Copy message`,
              description: `Aria label for the button that copies the user's message`,
            })),
        (t[62] = R),
        (t[63] = Ze),
        (t[64] = a))
      : (a = t[64]);
    let o = a,
      l = Ze ? void 0 : U,
      u;
    t[65] === Ze
      ? (u = t[66])
      : ((u = Ze
          ? (0, $.jsx)(n, { className: `icon-xs` })
          : (0, $.jsx)(b, { className: `icon-xs` })),
        (t[65] = Ze),
        (t[66] = u));
    let d;
    t[67] !== o || t[68] !== l || t[69] !== u
      ? ((d = (0, $.jsx)(m, {
          className: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
          color: `ghost`,
          size: `icon`,
          "aria-label": o,
          onClick: l,
          children: u,
        })),
        (t[67] = o),
        (t[68] = l),
        (t[69] = u),
        (t[70] = d))
      : (d = t[70]);
    let f;
    (t[71] !== o || t[72] !== d
      ? ((f = (0, $.jsx)(fe, { tooltipContent: o, children: d })),
        (t[71] = o),
        (t[72] = d),
        (t[73] = f))
      : (f = t[73]),
      (Y = f),
      (ft = L
        ? (0, $.jsx)(`div`, {
            className: `w-full p-px`,
            children: (0, $.jsx)(_t, {
              allowEmptyMessage: Pe,
              cwd: Te ?? null,
              enablePlainMessageRichTextEditing: Fe,
              hostId: j,
              initialAuthoredMarkdownLinkSourcesByOccurrence:
                I.authoredMarkdownLinkSourcesByOccurrence,
              initialMessage: I.message.trim(),
              initialLiteralMarkdownLinkSources: I.literalMarkdownLinkSources,
              initialRenderFormat: I.renderFormat,
              onCancel: () => {
                W(null);
              },
              onDraftChange: W,
              onEditInputMount: D,
              onSubmit: K,
            }),
          })
        : H
          ? (0, $.jsxs)(`div`, {
              "data-user-message-bubble": !0,
              className: c(e, `relative text-start`),
              style: i,
              children: [
                Le
                  ? (0, $.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      className: c(
                        `pointer-events-none absolute inset-0 h-full w-full`,
                        Q.temporaryOutline,
                      ),
                      focusable: `false`,
                      children: (0, $.jsx)(`rect`, {
                        x: `0.5`,
                        y: `0.5`,
                        width: `calc(100% - 1px)`,
                        height: `calc(100% - 1px)`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeOpacity: `0.4`,
                        strokeWidth: `1`,
                        strokeDasharray: `8 8`,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                    })
                  : null,
                J,
              ],
            })
          : null),
      (t[38] = s),
      (t[39] = M),
      (t[40] = Pe),
      (t[41] = Te),
      (t[42] = I),
      (t[43] = Fe),
      (t[44] = U),
      (t[45] = K),
      (t[46] = V),
      (t[47] = j),
      (t[48] = R),
      (t[49] = P),
      (t[50] = L),
      (t[51] = F),
      (t[52] = Le),
      (t[53] = D),
      (t[54] = Ze),
      (t[55] = W),
      (t[56] = H),
      (t[57] = J),
      (t[58] = Y),
      (t[59] = ft));
  } else ((Y = t[58]), (ft = t[59]));
  let mt = ft,
    ht = !L && v != null,
    gt = F && Q.otherUserMessage,
    vt;
  t[74] === gt
    ? (vt = t[75])
    : ((vt = c(
        Q.compactMessageReaction,
        gt,
        `relative flex size-7 items-center justify-center rounded-full border-2 border-surface [&_button]:absolute [&_button]:-inset-0.5 [&_button]:size-auto [&_button]:cursor-default [&_button]:text-sm [&_button]:drop-shadow-none`,
      )),
      (t[74] = gt),
      (t[75] = vt));
  let yt;
  t[76] !== v || t[77] !== vt
    ? ((yt = (0, $.jsx)(`div`, { className: vt, children: v })),
      (t[76] = v),
      (t[77] = vt),
      (t[78] = yt))
    : (yt = t[78]);
  let bt = yt,
    X = mt;
  if (P) {
    let e = L
        ? `flex w-full flex-col items-end gap-1`
        : `grid max-w-full grid-cols-[auto_minmax(0,max-content)] items-center gap-x-2 gap-y-1`,
      n = x == null && `gap-x-0`,
      r = ht && S == null && `pt-5`,
      i;
    t[79] !== e || t[80] !== n || t[81] !== r
      ? ((i = c(e, n, r)), (t[79] = e), (t[80] = n), (t[81] = r), (t[82] = i))
      : (i = t[82]);
    let a;
    t[83] === S
      ? (a = t[84])
      : ((a =
          S == null
            ? null
            : (0, $.jsx)(`div`, {
                className: c(
                  `col-start-2 flex min-w-0 justify-end`,
                  Q.compactMessageContainer,
                ),
                children: S,
              })),
        (t[83] = S),
        (t[84] = a));
    let o;
    t[85] !== x || t[86] !== L
      ? ((o =
          !L && x != null
            ? (0, $.jsx)(`div`, { className: `col-start-1`, children: x })
            : null),
        (t[85] = x),
        (t[86] = L),
        (t[87] = o))
      : (o = t[87]);
    let s = L && `w-full`,
      l = !L && Q.compactMessageContainer,
      u = ht && S != null && `mt-5`,
      d;
    t[88] !== s || t[89] !== l || t[90] !== u
      ? ((d = c(`relative col-start-2 min-w-0 justify-self-end`, s, l, u)),
        (t[88] = s),
        (t[89] = l),
        (t[90] = u),
        (t[91] = d))
      : (d = t[91]);
    let f = ht ? bt : null,
      p;
    t[92] === f
      ? (p = t[93])
      : ((p = (0, $.jsx)(`div`, {
          className: `absolute -start-3.5 -top-5 z-10 translate-x-0.5 translate-y-0.5 rtl:-translate-x-0.5`,
          "aria-live": `polite`,
          "aria-atomic": !0,
          children: f,
        })),
        (t[92] = f),
        (t[93] = p));
    let m;
    t[94] !== mt || t[95] !== d || t[96] !== p
      ? ((m = (0, $.jsxs)(`div`, { className: d, children: [mt, p] })),
        (t[94] = mt),
        (t[95] = d),
        (t[96] = p),
        (t[97] = m))
      : (m = t[97]);
    let h;
    (t[98] !== i || t[99] !== a || t[100] !== o || t[101] !== m
      ? ((h = (0, $.jsxs)(`div`, { className: i, children: [a, o, m] })),
        (t[98] = i),
        (t[99] = a),
        (t[100] = o),
        (t[101] = m),
        (t[102] = h))
      : (h = t[102]),
      (X = h));
  } else if (v != null) {
    let e = Oe === `corner` && `mb-2`,
      n;
    t[103] === e
      ? (n = t[104])
      : ((n = c(`relative flex w-full justify-end`, e)),
        (t[103] = e),
        (t[104] = n));
    let r =
        Oe === `below`
          ? `absolute end-4 -bottom-5 z-1`
          : `absolute -end-0.5 -bottom-0.5 translate-x-1/4 translate-y-1/4 rtl:-translate-x-1/4`,
      i = ht ? v : null,
      a;
    t[105] !== r || t[106] !== i
      ? ((a = (0, $.jsx)(`div`, {
          className: r,
          "aria-live": `polite`,
          "aria-atomic": !0,
          children: i,
        })),
        (t[105] = r),
        (t[106] = i),
        (t[107] = a))
      : (a = t[107]);
    let o;
    (t[108] !== mt || t[109] !== n || t[110] !== a
      ? ((o = (0, $.jsxs)(`div`, { className: n, children: [mt, a] })),
        (t[108] = mt),
        (t[109] = n),
        (t[110] = a),
        (t[111] = o))
      : (o = t[111]),
      (X = o));
  }
  let Z;
  t[112] === R
    ? (Z = t[113])
    : ((Z = R.formatMessage({
        id: `codex.userMessage.editAriaLabel`,
        defaultMessage: `Edit message`,
        description: `Tooltip and accessible label for the button that edits the user's message`,
      })),
      (t[112] = R),
      (t[113] = Z));
  let xt = Z,
    St = M === `start` ? `items-start` : `items-end`,
    Ct;
  t[114] === St
    ? (Ct = t[115])
    : ((Ct = c(`group/user-message flex w-full flex-col gap-1`, St)),
      (t[114] = St),
      (t[115] = Ct));
  let wt = P ? null : S,
    Tt;
  t[116] !== M ||
  t[117] !== De ||
  t[118] !== Y ||
  t[119] !== V ||
  t[120] !== N ||
  t[121] !== P ||
  t[122] !== L ||
  t[123] !== X
    ? ((Tt =
        De && !N && V && !L && !P
          ? (0, $.jsxs)(`div`, {
              className: c(
                `flex w-full items-center gap-1`,
                M === `start` ? `flex-row-reverse justify-end` : `justify-end`,
              ),
              children: [
                (0, $.jsx)(`div`, {
                  className: `turn-action-controls opacity-0 group-focus-within/user-message:opacity-100 group-hover/user-message:opacity-100`,
                  children: Y,
                }),
                X,
              ],
            })
          : X),
      (t[116] = M),
      (t[117] = De),
      (t[118] = Y),
      (t[119] = V),
      (t[120] = N),
      (t[121] = P),
      (t[122] = L),
      (t[123] = X),
      (t[124] = Tt))
    : (Tt = t[124]);
  let Et = Oe === `below` && ht && `me-12`,
    Dt = !it && `hidden`,
    Ot;
  t[125] !== Et || t[126] !== Dt
    ? ((Ot = c(`flex flex-row-reverse items-center gap-1`, Et, Dt)),
      (t[125] = Et),
      (t[126] = Dt),
      (t[127] = Ot))
    : (Ot = t[127]);
  let kt;
  t[128] !== _ || t[129] !== te
    ? ((kt =
        _ == null
          ? null
          : (0, $.jsxs)(`div`, {
              className: `ms-1 me-1 flex items-center gap-2`,
              children: [te, (0, $.jsx)(Nt, { children: _ })],
            })),
      (t[128] = _),
      (t[129] = te),
      (t[130] = kt))
    : (kt = t[130]);
  let At;
  t[131] === ke
    ? (At = t[132])
    : ((At =
        ke &&
        (0, $.jsx)(Nt, {
          children: (0, $.jsx)(h, {
            id: `codex.userMessage.priorConversation`,
            defaultMessage: `References prior conversation`,
            description: `Text for the prior conversation button`,
          }),
        })),
      (t[131] = ke),
      (t[132] = At));
  let jt;
  t[133] === Ae
    ? (jt = t[134])
    : ((jt =
        Ae &&
        (0, $.jsx)(Nt, {
          children: (0, $.jsx)(h, {
            id: `codex.userMessage.reviewMode`,
            defaultMessage: `Review mode`,
            description: `Chip shown when a user asked for a code review`,
          }),
        })),
      (t[133] = Ae),
      (t[134] = jt));
  let Mt;
  t[135] === je
    ? (Mt = t[136])
    : ((Mt =
        je &&
        (0, $.jsx)(Nt, {
          children: (0, $.jsx)(h, {
            id: `codex.userMessage.pullRequestFixMode`,
            defaultMessage: `PR fix`,
            description: `Chip shown when the user started a pull request CI fix task`,
          }),
        })),
      (t[135] = je),
      (t[136] = Mt));
  let It;
  t[137] === Me
    ? (It = t[138])
    : ((It =
        Me &&
        (0, $.jsx)(Nt, {
          children: (0, $.jsx)(h, {
            id: `codex.userMessage.autoResolveSync`,
            defaultMessage: `Auto resolve conflicts`,
            description: `Chip shown when the user requested auto resolve for handoff conflicts`,
          }),
        })),
      (t[137] = Me),
      (t[138] = It));
  let Lt;
  t[139] === Re
    ? (Lt = t[140])
    : ((Lt =
        Re > 0 &&
        (0, $.jsx)(Nt, {
          children: (0, $.jsx)(h, {
            id: `codex.userMessage.commentCount`,
            defaultMessage: `{count, plural, one {# comment} other {# comments}}`,
            description: `Chip shown when the user included inline diff comments in the prompt`,
            values: { count: Re },
          }),
        })),
      (t[139] = Re),
      (t[140] = Lt));
  let Rt;
  t[141] !== x ||
  t[142] !== Ee ||
  t[143] !== Xe ||
  t[144] !== De ||
  t[145] !== Y ||
  t[146] !== xt ||
  t[147] !== ut ||
  t[148] !== V ||
  t[149] !== N ||
  t[150] !== ie ||
  t[151] !== P ||
  t[152] !== L ||
  t[153] !== Ve ||
  t[154] !== u
    ? ((Rt =
        (V || Xe) && !L && !De && !N && !P
          ? (0, $.jsxs)(`div`, {
              className: c(
                `me-1 ms-1 flex items-center gap-2`,
                Ee
                  ? void 0
                  : `opacity-0 group-focus-within/user-message:opacity-100 group-hover/user-message:opacity-100 [@media(hover:none)]:opacity-100`,
              ),
              children: [
                u == null
                  ? null
                  : (0, $.jsx)(`span`, {
                      className: `flex opacity-0 group-focus-within/user-message:opacity-100 group-hover/user-message:opacity-100`,
                      children: (0, $.jsx)(ct, { sentAtMs: u }),
                    }),
                (0, $.jsxs)(`div`, {
                  className: `flex turn-action-controls items-center gap-0.5 browser:gap-0`,
                  children: [
                    ie == null ? null : (0, $.jsx)(lt, { stats: ie }),
                    V ? Y : null,
                    x,
                    Xe && !Ve
                      ? (0, $.jsx)(fe, {
                          tooltipContent: xt,
                          children: (0, $.jsx)(m, {
                            className: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
                            color: `ghost`,
                            size: `icon`,
                            "aria-label": xt,
                            onClick: ut,
                            children: (0, $.jsx)(ge, { className: `icon-xs` }),
                          }),
                        })
                      : null,
                  ],
                }),
              ],
            })
          : null),
      (t[141] = x),
      (t[142] = Ee),
      (t[143] = Xe),
      (t[144] = De),
      (t[145] = Y),
      (t[146] = xt),
      (t[147] = ut),
      (t[148] = V),
      (t[149] = N),
      (t[150] = ie),
      (t[151] = P),
      (t[152] = L),
      (t[153] = Ve),
      (t[154] = u),
      (t[155] = Rt))
    : (Rt = t[155]);
  let zt;
  t[156] !== Ot ||
  t[157] !== kt ||
  t[158] !== At ||
  t[159] !== jt ||
  t[160] !== Mt ||
  t[161] !== It ||
  t[162] !== Lt ||
  t[163] !== Rt
    ? ((zt = (0, $.jsxs)(`div`, {
        className: Ot,
        children: [kt, At, jt, Mt, It, Lt, Rt],
      })),
      (t[156] = Ot),
      (t[157] = kt),
      (t[158] = At),
      (t[159] = jt),
      (t[160] = Mt),
      (t[161] = It),
      (t[162] = Lt),
      (t[163] = Rt),
      (t[164] = zt))
    : (zt = t[164]);
  let Bt;
  return (
    t[165] !== Ct || t[166] !== wt || t[167] !== Tt || t[168] !== zt
      ? ((Bt = (0, $.jsxs)(`div`, { className: Ct, children: [wt, Tt, zt] })),
        (t[165] = Ct),
        (t[166] = wt),
        (t[167] = Tt),
        (t[168] = zt),
        (t[169] = Bt))
      : (Bt = t[169]),
    Bt
  );
}
function Nt(e) {
  let t = (0, Pt.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = c(`text-codex-description text-xs`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, $.jsx)(`span`, { className: i, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
var Pt, Ft, $;
function It() {
  return (It = e(() => {
    ((Pt = O()),
      y(),
      ve(),
      D(),
      (Ft = C()),
      g(),
      Ue(),
      it(),
      tt(),
      ft(),
      Ee(),
      j(),
      me(),
      _(),
      de(),
      ae(),
      te(),
      v(),
      le(),
      l(),
      T(),
      gt(),
      q(),
      L(),
      xt(),
      jt(),
      ($ = w()));
  }))();
}
export {
  lt as a,
  q as c,
  gt as i,
  st as l,
  It as n,
  ft as o,
  pt as r,
  ct as s,
  Mt as t,
  W as u,
};
//# sourceMappingURL=user-message-ece445ea6a30.js.map
