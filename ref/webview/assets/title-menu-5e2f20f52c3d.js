import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as t,
  CEt as n,
  Ct as r,
  D7 as i,
  Din as a,
  E7 as o,
  Ev as s,
  HXt as c,
  Hcn as l,
  ME as u,
  Nin as d,
  Oin as f,
  P6 as p,
  PE as m,
  QT as h,
  Qt as g,
  Rin as _,
  S6 as v,
  UXt as y,
  Ucn as b,
  Uet as x,
  Wet as S,
  XT as ee,
  Zt as C,
  _E as w,
  aS as te,
  brt as T,
  cC as E,
  cfn as D,
  dm as O,
  eln as k,
  ex as A,
  f7t as j,
  fm as M,
  hE as N,
  jEt as P,
  n8 as ne,
  oS as F,
  pC as I,
  pm as L,
  pz as R,
  rS as re,
  rz as z,
  sfn as B,
  tS as ie,
  um as V,
  vrt as H,
  vtt as U,
  wt as W,
  x6 as ae,
  xrt as oe,
  y7t as G,
  yrt as se,
} from "./app-shared-122c56612a72.js";
import {
  H$t as ce,
  LXt as le,
  RXt as ue,
  Sq as de,
  Ult as fe,
  V$t as pe,
  Wlt as me,
  X$t as he,
  Y$t as ge,
  aut as _e,
  e1t as ve,
  f1t as ye,
  n1t as be,
  p1t as xe,
  t1t as Se,
  xq as Ce,
} from "./app-initial-69cd8dbddec5.js";
import { n as we, t as Te } from "./editor.module-7f2d4f30504f.js";
import {
  a as Ee,
  d as De,
  i as Oe,
  r as ke,
  t as Ae,
  u as je,
} from "./filename-menu-actions-cec29b35dcb4.js";
function Me(e) {
  let t = (0, Ne.c)(19),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ attachmentCount: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = _(),
    a = n != null && n > 0,
    o = r[`aria-expanded`] === !0 || r[`aria-expanded`] === `true`,
    s;
  t[3] !== n || t[4] !== a
    ? ((s = a
        ? (0, K.jsx)(d, {
            id: `codex.pages.automations.scheduleCount`,
            defaultMessage: `{count, plural, one {# schedule} other {# schedules}}`,
            description: `Tooltip showing how many automations are attached to a Page`,
            values: { count: n },
          })
        : (0, K.jsx)(d, {
            id: `codex.pages.automations.scheduleUpdates`,
            defaultMessage: `Schedule updates to this page`,
            description: `Tooltip for starting to schedule updates to a Page`,
          })),
      (t[3] = n),
      (t[4] = a),
      (t[5] = s))
    : (s = t[5]);
  let c;
  t[6] === i
    ? (c = t[7])
    : ((c = i.formatMessage({
        id: `codex.pages.automations.button`,
        defaultMessage: `Page automations`,
        description: `Open the automations attached to this Page or start setting one up`,
      })),
      (t[6] = i),
      (t[7] = c));
  let l = a ? `text-blue` : void 0,
    u;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { 16: ae, 20: v }), (t[8] = u))
    : (u = t[8]);
  let f;
  t[9] === l
    ? (f = t[10])
    : ((f = (0, K.jsx)(N, { className: l, icon: u })), (t[9] = l), (t[10] = f));
  let p;
  t[11] !== r || t[12] !== c || t[13] !== f
    ? ((p = (0, K.jsx)(A, { ...r, uniform: !0, "aria-label": c, children: f })),
      (t[11] = r),
      (t[12] = c),
      (t[13] = f),
      (t[14] = p))
    : (p = t[14]);
  let m;
  return (
    t[15] !== o || t[16] !== s || t[17] !== p
      ? ((m = (0, K.jsx)(ee, {
          side: `bottom`,
          triggerPopupOpen: o,
          tooltipContent: s,
          children: p,
        })),
        (t[15] = o),
        (t[16] = s),
        (t[17] = p),
        (t[18] = m))
      : (m = t[18]),
    m
  );
}
var Ne, K;
function Pe() {
  return (Pe = e(() => {
    ((Ne = B()), f(), U(), w(), h(), s(), (K = k()));
  }))();
}
var Fe;
function Ie() {
  return (Ie = e(() => {
    Fe = { kind: `icon`, value: `graduation-cap`, color: `blue` };
  }))();
}
function Le(e, t, n) {
  if (t === `"` || t === `'`) {
    let n = e.length === 0 || /[\s{[(<'"‘“]/.test(e.slice(-1));
    return {
      shortcut: t,
      glyph: (t === `"` ? `“”` : `‘’`)[+!n],
      from: e.length,
      continuation: !1,
    };
  }
  if (t.length !== 1 || !`.=>-`.includes(t)) return;
  let r =
      t === `>` &&
      ((n === `<-` && e.endsWith(`←`)) || (n === `<=` && e.endsWith(`≤`))),
    i = (r ? n : e.slice(-2)) + t,
    a = Be.find(([e]) => i.endsWith(e));
  return a == null
    ? void 0
    : {
        shortcut: a[0],
        glyph: a[1],
        from: e.length - (r ? 1 : a[0].length - 1),
        continuation: r,
      };
}
function Re(e, t, n, r) {
  if (
    ze(e, n) ||
    (e.includes(`](`) && e.lastIndexOf(`](`) > e.lastIndexOf(`)`))
  )
    return !0;
  if (t !== `"`) {
    let n = e + t;
    if (/https?:\/\/|www\./i.test(n)) {
      let e = /(?:^|[\s"“”])([^\s"“”]*)$/.exec(n)?.[1];
      if (e != null && /https?:\/\/|www\./i.test(e)) return !0;
    }
  }
  if (!e.includes("`")) return !1;
  let i = r?.parent.type.schema.marks.code,
    a = e;
  if (r != null && i != null) {
    let t = [],
      n = 0;
    (r.parent.nodesBetween(0, e.length, (r, a) => {
      if (i.isInSet(r.marks) == null) return;
      let o = Math.min(e.length, a + r.nodeSize);
      return (
        t.push(e.slice(n, a), e.slice(a, o).replace(/`/g, ` `)),
        (n = o),
        !1
      );
    }),
      n > 0 && (a = t.join(``) + e.slice(n)));
  }
  let o;
  for (let e of a.matchAll(/`+/g))
    o === e[0] ? (o = void 0) : o == null && !ze(a, e.index) && (o = e[0]);
  return o != null;
}
function ze(e, t) {
  let n = t;
  for (; n > 0 && e[n - 1] === `\\`; ) --n;
  return (t - n) % 2 == 1;
}
var Be;
function q() {
  return (q = e(() => {
    Be = [
      [`<->`, `↔`],
      [`<=>`, `⇔`],
      [`<-`, `←`],
      [`->`, `→`],
      [`=>`, `⇒`],
      [`<=`, `≤`],
      [`>=`, `≥`],
      [`!=`, `≠`],
      [`+/-`, `±`],
      [`--`, `—`],
      [`...`, `…`],
    ];
  }))();
}
function Ve(e) {
  let t = (0, Ue.c)(24),
    n = _(),
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = c()), (t[0] = r))
    : (r = t[0]);
  let i = P(r.smartPunctuationEnabled),
    a = (0, J.useRef)(void 0),
    o = (0, J.useRef)(!1),
    s;
  t[1] === n
    ? (s = t[2])
    : ((s = n.formatMessage({
        id: `codex.space.page.titleLabel`,
        defaultMessage: `Page title`,
        description: `Accessible label for the editable title input above a Page document in the Space`,
      })),
      (t[1] = n),
      (t[2] = s));
  let l;
  t[3] === n
    ? (l = t[4])
    : ((l = n.formatMessage(ce.untitled)), (t[3] = n), (t[4] = l));
  let u;
  t[5] === e.onPaste
    ? (u = t[6])
    : ((u = (t) => {
        ((a.current = void 0), He(t, e.onPaste, o));
      }),
      (t[5] = e.onPaste),
      (t[6] = u));
  let d, f;
  t[7] === e
    ? ((d = t[8]), (f = t[9]))
    : ((d = (t) => {
        e.onKeyDown?.(t);
        let n = t.currentTarget,
          r = a.current;
        t.key === `Backspace` &&
          !t.defaultPrevented &&
          !t.nativeEvent.isComposing &&
          !t.altKey &&
          !t.ctrlKey &&
          !t.metaKey &&
          !t.shiftKey &&
          !n.disabled &&
          !n.readOnly &&
          r != null &&
          n.value === r.value &&
          n.selectionStart === r.caret &&
          n.selectionEnd === r.caret &&
          n.ownerDocument.execCommand(`undo`) &&
          t.preventDefault();
      }),
      (f = (t) => {
        let n = t.currentTarget,
          r = a.current;
        (r != null &&
          (n.value !== r.value ||
            n.selectionStart !== r.caret ||
            n.selectionEnd !== r.caret) &&
          (a.current = void 0),
          e.onSelect?.(t));
      }),
      (t[7] = e),
      (t[8] = d),
      (t[9] = f));
  let p;
  t[10] !== e || t[11] !== i
    ? ((p = (t) => {
        e.onInput?.(t);
        let n = t.currentTarget,
          r = t.nativeEvent,
          s = a.current;
        if (r instanceof InputEvent && s != null) {
          if (
            r.inputType === `historyUndo` &&
            n.value ===
              s.value.slice(0, s.caret - 1) +
                s.shortcut +
                s.value.slice(s.caret)
          ) {
            n.setSelectionRange(n.selectionEnd, n.selectionEnd);
            return;
          }
          if (r.inputType === `historyRedo` && n.value === s.value) return;
        }
        if (
          ((a.current = void 0),
          o.current ||
            !i ||
            n.disabled ||
            n.readOnly ||
            !(r instanceof InputEvent) ||
            r.isComposing ||
            r.inputType !== `insertText` ||
            r.data?.length !== 1 ||
            !`"'.=>-`.includes(r.data) ||
            n.selectionStart !== n.selectionEnd)
        )
          return;
        let c = r.data,
          l = n.value,
          u = n.selectionStart,
          d = l.slice(0, u - c.length),
          f = Le(
            d,
            c,
            s?.caret === u - 1 && s.value === d + l.slice(u)
              ? s.shortcut
              : void 0,
          );
        f == null ||
          Re(d, c, f.from) ||
          queueMicrotask(() => {
            if (
              !(
                n.ownerDocument.activeElement !== n ||
                n.disabled ||
                n.readOnly ||
                n.value !== l ||
                n.selectionStart !== u ||
                n.selectionEnd !== u
              )
            ) {
              if ((n.setSelectionRange(f.from, u), f.continuation)) {
                if (
                  !n.ownerDocument.execCommand(`insertText`, !1, f.shortcut) ||
                  n.value !== l.slice(0, f.from) + f.shortcut + l.slice(u)
                )
                  return;
                n.setSelectionRange(f.from, f.from + f.shortcut.length);
              }
              n.ownerDocument.execCommand(`insertText`, !1, f.glyph) &&
                (a.current = {
                  value: n.value,
                  caret: n.selectionStart,
                  shortcut: f.shortcut,
                });
            }
          });
      }),
      (t[10] = e),
      (t[11] = i),
      (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] === e
    ? (m = t[14])
    : ((m = (t) => {
        ((a.current = void 0), e.onBlur?.(t));
      }),
      (t[13] = e),
      (t[14] = m));
  let h;
  return (
    t[15] !== e ||
    t[16] !== s ||
    t[17] !== l ||
    t[18] !== u ||
    t[19] !== d ||
    t[20] !== f ||
    t[21] !== p ||
    t[22] !== m
      ? ((h = (0, We.jsx)(`textarea`, {
          ...e,
          className: `${Te.PageTitle} relative block field-sizing-content w-full min-w-0 resize-none overflow-hidden border-none bg-transparent font-semibold break-words text-default outline-none`,
          "aria-label": s,
          "aria-multiline": !1,
          placeholder: l,
          rows: 1,
          onPaste: u,
          onKeyDown: d,
          onSelect: f,
          onInput: p,
          onBlur: m,
        })),
        (t[15] = e),
        (t[16] = s),
        (t[17] = l),
        (t[18] = u),
        (t[19] = d),
        (t[20] = f),
        (t[21] = p),
        (t[22] = m),
        (t[23] = h))
      : (h = t[23]),
    h
  );
}
function He(e, t, n) {
  n.current = !0;
  try {
    t?.(e);
  } finally {
    n.current = !1;
  }
}
var Ue, J, We;
function Ge() {
  return (Ge = e(() => {
    ((Ue = B()), y(), (J = D()), f(), pe(), n(), q(), we(), (We = k()));
  }))();
}
function Ke() {
  return (Ke = e(() => {}))();
}
function qe(e) {
  let t = (0, Je.c)(12),
    { children: n, emoji: r, findContextId: i } = e,
    a = G(me),
    o = G(fe),
    s;
  if (
    t[0] !== o?.id ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== a?.contextId ||
    t[4] !== a?.matches
  ) {
    let e =
      a?.contextId === i
        ? a?.matches.filter((e) => {
            let { location: t } = e;
            return (
              t.domain === `page` &&
              t.target === `title` &&
              t.from < r.length &&
              t.to > 0
            );
          })
        : void 0;
    ((s =
      e?.find((e) => {
        let { id: t } = e;
        return t === o?.id;
      }) ?? e?.[0]),
      (t[0] = o?.id),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a?.contextId),
      (t[4] = a?.matches),
      (t[5] = s));
  } else s = t[5];
  let c = s;
  if (c?.location.domain !== `page`) {
    let e;
    return (
      t[6] === n
        ? (e = t[7])
        : ((e = (0, Y.jsx)(Y.Fragment, { children: n })),
          (t[6] = n),
          (t[7] = e)),
      e
    );
  }
  let l = o?.id === c.id ? `` : void 0,
    u;
  return (
    t[8] !== n || t[9] !== c.location.from || t[10] !== l
      ? ((u = (0, Y.jsx)(`mark`, {
          className: `inline-flex rounded-2xs text-inherit`,
          "data-active": l,
          "data-page-find-match": !0,
          "data-page-find-title-match": c.location.from,
          children: n,
        })),
        (t[8] = n),
        (t[9] = c.location.from),
        (t[10] = l),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
var Je, Y;
function Ye() {
  return (Ye = e(() => {
    ((Je = B()), j(), _e(), (Y = k()));
  }))();
}
function Xe(e) {
  let t = (0, $e.c)(79),
    n = _(),
    [r, i] = (0, et.useState)(!1),
    a = Se(),
    o = be(a),
    { symbol: s, disabled: c, space: d, spaceTheme: f } = e,
    m = s != null && s.kind !== `none`,
    h = s?.kind === `icon` ? s.color : f,
    g;
  t[0] !== h || t[1] !== o
    ? ((g = ye(h, o)), (t[0] = h), (t[1] = o), (t[2] = g))
    : (g = t[2]);
  let v = g;
  c && r && i(!1);
  let y;
  t[3] === n
    ? (y = t[4])
    : ((y = n.formatMessage({
        id: `codex.space.page.symbol.change`,
        defaultMessage: `Change icon`,
        description: `Accessible label and tooltip for the shared Page and Space symbol picker beside the title`,
      })),
      (t[3] = n),
      (t[4] = y));
  let b = y,
    x;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, X.jsx)(ne, {})), (t[5] = x))
    : (x = t[5]);
  let S = x;
  if (s?.kind === `emoji`) {
    let e = d && `justify-center`,
      n;
    t[6] === e
      ? (n = t[7])
      : ((n = l(`flex size-full items-center`, e)), (t[6] = e), (t[7] = n));
    let r;
    t[8] === s.value
      ? (r = t[9])
      : ((r = (0, X.jsx)(Ce, { emoji: s.value, size: `large` })),
        (t[8] = s.value),
        (t[9] = r));
    let i;
    (t[10] !== n || t[11] !== r
      ? ((i = (0, X.jsx)(`span`, { className: n, children: r })),
        (t[10] = n),
        (t[11] = r),
        (t[12] = i))
      : (i = t[12]),
      (S = i));
  } else if (m) {
    let e = d && `justify-center`,
      n;
    t[13] === e
      ? (n = t[14])
      : ((n = l(`flex size-full items-center`, e)), (t[13] = e), (t[14] = n));
    let r = s?.kind === `icon` ? s.color : f,
      i;
    t[15] === d
      ? (i = t[16])
      : ((i = d ? (0, X.jsx)(p, {}) : (0, X.jsx)(ne, {})),
        (t[15] = d),
        (t[16] = i));
    let a = s?.kind === `icon` ? s.value : null,
      o;
    t[17] !== r || t[18] !== i || t[19] !== a
      ? ((o = (0, X.jsx)(ge, {
          className: `size-8`,
          color: r,
          defaultIcon: i,
          icon: a,
        })),
        (t[17] = r),
        (t[18] = i),
        (t[19] = a),
        (t[20] = o))
      : (o = t[20]);
    let c;
    (t[21] !== n || t[22] !== o
      ? ((c = (0, X.jsx)(`span`, { className: n, children: o })),
        (t[21] = n),
        (t[22] = o),
        (t[23] = c))
      : (c = t[23]),
      (S = c));
  }
  if (e.legacyEmoji != null) {
    let n;
    (t[24] !== S || t[25] !== e.findContextId || t[26] !== e.legacyEmoji
      ? ((n = (0, X.jsx)(qe, {
          emoji: e.legacyEmoji,
          findContextId: e.findContextId,
          children: S,
        })),
        (t[24] = S),
        (t[25] = e.findContextId),
        (t[26] = e.legacyEmoji),
        (t[27] = n))
      : (n = t[27]),
      (S = n));
  }
  let C = m ? `ghostMuted` : `ghost`;
  d && m && (C = v == null ? `secondary` : `tinted`);
  let w = m
      ? `self-start`
      : `absolute end-0 top-1/2 -translate-y-1/2 opacity-0 group-focus-within/page-title:opacity-100 group-hover/page-title:opacity-100 data-[state=open]:opacity-100 pointer-coarse:opacity-100`,
    T = m ? void 0 : `small`,
    E = m ? `iconLarge` : `compact`,
    D = !m,
    O;
  t[28] !== v || t[29] !== m || t[30] !== d
    ? ((O = d && m ? { color: v ?? void 0 } : void 0),
      (t[28] = v),
      (t[29] = m),
      (t[30] = d),
      (t[31] = O))
    : (O = t[31]);
  let k;
  t[32] !== C ||
  t[33] !== c ||
  t[34] !== S ||
  t[35] !== b ||
  t[36] !== w ||
  t[37] !== T ||
  t[38] !== E ||
  t[39] !== D ||
  t[40] !== O
    ? ((k = (0, X.jsx)(u, {
        className: w,
        "aria-label": b,
        color: C,
        disabled: c,
        onClick: Qe,
        radius: T,
        size: E,
        uniform: D,
        style: O,
        type: `button`,
        children: S,
      })),
      (t[32] = C),
      (t[33] = c),
      (t[34] = S),
      (t[35] = b),
      (t[36] = w),
      (t[37] = T),
      (t[38] = E),
      (t[39] = D),
      (t[40] = O),
      (t[41] = k))
    : (k = t[41]);
  let A = k;
  if (c) {
    if (!m) return null;
    let e;
    return (
      t[42] !== A || t[43] !== S || t[44] !== d
        ? ((e = d
            ? A
            : (0, X.jsx)(`span`, {
                className: `flex size-16 items-center justify-center border border-transparent`,
                children: S,
              })),
          (t[42] = A),
          (t[43] = S),
          (t[44] = d),
          (t[45] = e))
        : (e = t[45]),
      e
    );
  }
  let j;
  t[46] === m
    ? (j = t[47])
    : ((j = m
        ? `self-start`
        : l(Te.PageTitle, `absolute top-0 end-full pe-2 font-semibold`)),
      (t[46] = m),
      (t[47] = j));
  let M = m ? `flex` : `relative inline-block h-[1cap] align-baseline`,
    N;
  t[48] === A
    ? (N = t[49])
    : ((N = (0, X.jsx)(te, { asChild: !0, children: A })),
      (t[48] = A),
      (t[49] = N));
  let P;
  t[50] !== b || t[51] !== r || t[52] !== N
    ? ((P = (0, X.jsx)(ee, {
        tooltipContent: b,
        disableHoverOpen: r,
        children: N,
      })),
      (t[50] = b),
      (t[51] = r),
      (t[52] = N),
      (t[53] = P))
    : (P = t[53]);
  let F;
  t[54] !== M || t[55] !== P
    ? ((F = (0, X.jsx)(`span`, { className: M, children: P })),
      (t[54] = M),
      (t[55] = P),
      (t[56] = F))
    : (F = t[56]);
  let I;
  t[57] !== j || t[58] !== F
    ? ((I = (0, X.jsx)(`div`, { className: j, children: F })),
      (t[57] = j),
      (t[58] = F),
      (t[59] = I))
    : (I = t[59]);
  let L = d && m ? 6 : void 0,
    R;
  t[60] === e
    ? (R = t[61])
    : ((R =
        e.onClose == null
          ? void 0
          : (t) => {
              (t.preventDefault(), e.onClose?.());
            }),
      (t[60] = e),
      (t[61] = R));
  let z = s?.kind === `emoji` ? `emoji` : `icon`,
    B,
    V;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = () => i(!1)), (V = () => i(!1)), (t[62] = B), (t[63] = V))
    : ((B = t[62]), (V = t[63]));
  let H;
  t[64] !== c ||
  t[65] !== e.onChange ||
  t[66] !== s ||
  t[67] !== z ||
  t[68] !== f
    ? ((H = (0, X.jsx)(le, {
        disabled: c,
        value: s,
        defaultColor: f,
        defaultKind: z,
        onChange: e.onChange,
        onSelect: B,
        onClear: V,
      })),
      (t[64] = c),
      (t[65] = e.onChange),
      (t[66] = s),
      (t[67] = z),
      (t[68] = f),
      (t[69] = H))
    : (H = t[69]);
  let U;
  t[70] !== b || t[71] !== L || t[72] !== R || t[73] !== H
    ? ((U = (0, X.jsx)(re, {
        className: `z-50 outline-hidden`,
        "aria-label": b,
        align: `center`,
        sideOffset: L,
        onCloseAutoFocus: R,
        onClick: Ze,
        unstyled: !0,
        children: H,
      })),
      (t[70] = b),
      (t[71] = L),
      (t[72] = R),
      (t[73] = H),
      (t[74] = U))
    : (U = t[74]);
  let W;
  return (
    t[75] !== r || t[76] !== I || t[77] !== U
      ? ((W = (0, X.jsxs)(ie, {
          modal: !0,
          open: r,
          onOpenChange: i,
          children: [I, U],
        })),
        (t[75] = r),
        (t[76] = I),
        (t[77] = U),
        (t[78] = W))
      : (W = t[78]),
    W
  );
}
function Ze(e) {
  return e.stopPropagation();
}
function Qe(e) {
  return e.stopPropagation();
}
var $e, et, X;
function tt() {
  return (tt = e(() => {
    (($e = B()),
      b(),
      (et = D()),
      f(),
      m(),
      U(),
      F(),
      h(),
      xe(),
      he(),
      ue(),
      de(),
      ve(),
      Ye(),
      we(),
      (X = k()));
  }))();
}
function nt(e) {
  let t = (0, Z.c)(12),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ action: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = _(),
    a;
  t[3] !== n || t[4] !== i
    ? ((a = i.formatMessage(it[n])), (t[3] = n), (t[4] = i), (t[5] = a))
    : (a = t[5]);
  let o = rt[n],
    s;
  t[6] === o
    ? (s = t[7])
    : ((s = (0, Q.jsx)(N, { icon: o })), (t[6] = o), (t[7] = s));
  let c;
  return (
    t[8] !== r || t[9] !== a || t[10] !== s
      ? ((c = (0, Q.jsx)(Oe, {
          ...r,
          appearance: `viewer`,
          label: a,
          children: s,
        })),
        (t[8] = r),
        (t[9] = a),
        (t[10] = s),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
var Z, Q, rt, it;
function at() {
  return (at = e(() => {
    ((Z = B()),
      r(),
      C(),
      M(),
      V(),
      T(),
      H(),
      f(),
      U(),
      w(),
      Ee(),
      (Q = k()),
      (rt = {
        generate: { assets: { 16: W, 20: g } },
        image: { 16: o, 20: i },
        visualize: { assets: { 16: oe, 20: se } },
        insert: { assets: { 16: L, 20: O } },
      }),
      (it = a({
        generate: {
          id: `codex.space.page.header.generate`,
          defaultMessage: `Generate`,
          description: `Open a prompt to generate content in the Page`,
        },
        image: {
          id: `codex.space.page.header.image`,
          defaultMessage: `Image`,
          description: `Insert an image block into the Page`,
        },
        visualize: {
          id: `codex.space.page.header.visualize`,
          defaultMessage: `Visualize`,
          description: `Open a prompt to create a visualization in the Page`,
        },
        insert: {
          id: `codex.space.page.header.insert`,
          defaultMessage: `Insert`,
          description: `Label for the Page toolbar menu that inserts a block after the current block`,
        },
      })));
  }))();
}
function ot(e) {
  let n = (0, st.c)(1),
    { menu: r, files: i, triggerRef: a, ...o } = e,
    s = _(),
    c = G(R),
    l;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(N, { icon: { 16: x, 20: S } })), (n[0] = l))
    : (l = n[0]);
  let u = l;
  return c
    ? (0, $.jsx)(je, {
        ...o,
        menu: {
          open: r?.open,
          onOpenChange: r?.onOpenChange,
          onCloseAutoFocus: r?.onCloseAutoFocus,
          triggerRef: a,
          icon: u,
          actions: (0, $.jsxs)($.Fragment, {
            children: [
              r != null &&
                (0, $.jsx)($.Fragment, {
                  children: (0, $.jsx)(Ae, { menu: r, items: r.items }),
                }),
              i != null && (0, $.jsx)(E.Separator, {}),
              i,
            ],
          }),
        },
      })
    : (0, $.jsxs)(t, {
        title: o.title?.trim() || s.formatMessage(ce.untitled),
        icon: u,
        open: r?.open,
        onOpenChange: r?.onOpenChange,
        onCloseAutoFocus: r?.onCloseAutoFocus,
        triggerRef: a,
        children: [r?.children, i != null && (0, $.jsx)(E.Separator, {}), i],
      });
}
var st, $;
function ct() {
  return (ct = e(() => {
    ((st = B()),
      j(),
      f(),
      I(),
      U(),
      w(),
      z(),
      pe(),
      s(),
      De(),
      ke(),
      ($ = k()));
  }))();
}
export {
  Xe as a,
  Ve as c,
  q as d,
  Re as f,
  Pe as g,
  Me as h,
  at as i,
  Ge as l,
  Fe as m,
  ct as n,
  tt as o,
  Ie as p,
  nt as r,
  Ke as s,
  ot as t,
  Le as u,
};
//# sourceMappingURL=title-menu-5e2f20f52c3d.js.map
