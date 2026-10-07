import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $k as n,
  CE as r,
  Con as i,
  Dv as a,
  Ev as o,
  Fot as s,
  Fv as c,
  GS as l,
  Hcn as u,
  KS as d,
  LE as f,
  Lv as p,
  ME as m,
  Nin as h,
  Nv as g,
  Oin as _,
  Ov as v,
  PE as y,
  Pot as b,
  Pv as x,
  QT as S,
  RE as C,
  Rin as w,
  SE as T,
  US as E,
  Ucn as D,
  WS as O,
  XT as k,
  YS as A,
  ZS as j,
  cfn as M,
  eA as N,
  eC as P,
  eln as F,
  gtt as I,
  gu as L,
  hu as R,
  ntt as z,
  ox as ee,
  sfn as te,
  tC as ne,
  von as B,
  vtt as re,
} from "./app-shared-122c56612a72.js";
import { dP as ie, uP as ae } from "./app-initial-69cd8dbddec5.js";
import { Au as V, ju as oe } from "./app-primary-1a9a7a89414a.js";
import {
  a as se,
  t as ce,
} from "./PopcornManualEditHeaderControls-1f0616bc3159.js";
import { n as H, t as le } from "./annotation-mode-icon-775f8ddb5895.js";
function ue(e, t, { preserveTyping: n }) {
  if (
    e.isTrusted &&
    e.code === `Space` &&
    !(
      !t &&
      (e.isComposing ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        (n &&
          e
            .composedPath()
            .some(
              (e) =>
                oe(e) &&
                (e.isContentEditable ||
                  e.closest(
                    `input,textarea,select,[role='textbox'],[data-codex-composer],[data-codex-terminal]`,
                  ) != null),
            )))
    )
  )
    return (
      e.preventDefault(),
      e.stopImmediatePropagation(),
      e.type === `keydown`
    );
}
function de() {
  return (de = e(() => {
    V();
  }))();
}
var fe, U;
function pe() {
  return (pe = e(() => {
    ((fe = `_active_yuua6_2`), (U = { active: fe }));
  }))();
}
function me(e) {
  let t = (0, he.c)(51),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    d,
    f,
    p,
    h,
    g;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (d = t[9]),
      (f = t[10]),
      (p = t[11]),
      (h = t[12]),
      (g = t[13]))
    : (({
        active: n,
        activeHoverSuppressed: r,
        activeLabel: i,
        className: o,
        compact: g,
        direction: c,
        dir: s,
        disabled: l,
        label: d,
        onActiveHoverSuppressedChange: f,
        onClick: p,
        onPointerLeave: h,
        ...a
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p),
      (t[12] = h),
      (t[13] = g));
  let _ = g !== void 0 && g,
    [v, y] = (0, ge.useState)(!1),
    b = r ?? v,
    x = f ?? y,
    S = l ? `ghost` : `ghostActive`,
    C = n ? `default` : `large`,
    w = c ?? s,
    T = n ? i : d,
    E = n && b,
    D = _ ? `min-w-7 px-1` : `min-w-8 px-1.5`,
    O = n && U.active,
    k;
  t[14] !== o || t[15] !== D || t[16] !== O
    ? ((k = u(
        `ease-basic relative isolate max-w-40 justify-start overflow-hidden transition-[background-color,border-color,color] duration-relaxed motion-reduce:transition-none disabled:opacity-100`,
        D,
        O,
        o,
      )),
      (t[14] = o),
      (t[15] = D),
      (t[16] = O),
      (t[17] = k))
    : (k = t[17]);
  let A;
  t[18] !== n || t[19] !== p || t[20] !== x
    ? ((A = (e) => {
        (x(!n), p(e));
      }),
      (t[18] = n),
      (t[19] = p),
      (t[20] = x),
      (t[21] = A))
    : (A = t[21]);
  let j;
  t[22] !== h || t[23] !== x
    ? ((j = (e) => {
        (x(!1), h?.(e));
      }),
      (t[22] = h),
      (t[23] = x),
      (t[24] = j))
    : (j = t[24]);
  let M;
  t[25] === n
    ? (M = t[26])
    : ((M = (0, W.jsx)(le, { active: n, size: `secondary` })),
      (t[25] = n),
      (t[26] = M));
  let N = n
      ? `grid-cols-[1fr] opacity-100 duration-relaxed`
      : `grid-cols-[0fr] opacity-0 duration-basic`,
    P = _ && `@max-lg/browser-toolbar:hidden`,
    F;
  t[27] !== N || t[28] !== P
    ? ((F = u(
        `ease-basic grid min-w-0 max-w-32 transition-[grid-template-columns,opacity] motion-reduce:transition-none`,
        N,
        P,
      )),
      (t[27] = N),
      (t[28] = P),
      (t[29] = F))
    : (F = t[29]);
  let I;
  t[30] === i
    ? (I = t[31])
    : ((I = (0, W.jsx)(`span`, {
        className: `min-w-0 overflow-hidden`,
        children: (0, W.jsx)(`span`, {
          className: `ms-1 block truncate`,
          children: i,
        }),
      })),
      (t[30] = i),
      (t[31] = I));
  let L;
  t[32] !== F || t[33] !== I
    ? ((L = (0, W.jsx)(`span`, { className: F, children: I })),
      (t[32] = F),
      (t[33] = I),
      (t[34] = L))
    : (L = t[34]);
  let R;
  t[35] !== M || t[36] !== L
    ? ((R = (0, W.jsxs)(`span`, {
        className: `flex min-w-0 items-center`,
        children: [M, L],
      })),
      (t[35] = M),
      (t[36] = L),
      (t[37] = R))
    : (R = t[37]);
  let z;
  return (
    t[38] !== n ||
    t[39] !== a ||
    t[40] !== l ||
    t[41] !== A ||
    t[42] !== j ||
    t[43] !== R ||
    t[44] !== S ||
    t[45] !== C ||
    t[46] !== w ||
    t[47] !== T ||
    t[48] !== E ||
    t[49] !== k
      ? ((z = (0, W.jsx)(m, {
          ...a,
          color: S,
          radius: C,
          size: `toolbar`,
          dir: w,
          disabled: l,
          "aria-label": T,
          "aria-pressed": n,
          "data-hover-suppressed": E,
          className: k,
          onClick: A,
          onPointerLeave: j,
          children: R,
        })),
        (t[38] = n),
        (t[39] = a),
        (t[40] = l),
        (t[41] = A),
        (t[42] = j),
        (t[43] = R),
        (t[44] = S),
        (t[45] = C),
        (t[46] = w),
        (t[47] = T),
        (t[48] = E),
        (t[49] = k),
        (t[50] = z))
      : (z = t[50]),
    z
  );
}
var he, ge, W;
function G() {
  return (G = e(() => {
    ((he = te()), D(), (ge = M()), y(), H(), pe(), (W = F()));
  }))();
}
function _e(e, t, r) {
  let a = n?.browserHost;
  if (a == null) return () => {};
  let o = () => {
      let { x: t, y: n, width: r, height: i } = e.getBoundingClientRect();
      return { x: t, y: n, width: r, height: i };
    },
    s = !1,
    c = o(),
    l = a.registerAnnotationButton(t, c, (t) => {
      !s &&
        !e.disabled &&
        e.contains(document.elementFromPoint(t.x, t.y)) &&
        r();
    });
  Promise.resolve(l).catch(() => {});
  let u = () => {
      let e = o();
      (e.x !== c.x ||
        e.y !== c.y ||
        e.width !== c.width ||
        e.height !== c.height) &&
        ((c = e), Promise.resolve(l.updateBounds(c)).catch(() => {}));
    },
    d,
    f = () => {
      (d?.(), (d = i(e, null, u, { elementResize: !1 })));
    },
    p = (t) => {
      t.target instanceof Element && t.target.contains(e) && f();
    },
    m = new ResizeObserver(f);
  return (
    m.observe(e),
    document.addEventListener(`transitionend`, p, !0),
    document.addEventListener(`transitioncancel`, p, !0),
    () => {
      ((s = !0),
        m.disconnect(),
        document.removeEventListener(`transitionend`, p, !0),
        document.removeEventListener(`transitioncancel`, p, !0),
        d?.(),
        l[Symbol.dispose]());
    }
  );
}
function K() {
  return (K = e(() => {
    (B(), N());
  }))();
}
function ve(e) {
  let t = (0, be.c)(49),
    {
      floating: n,
      activeHoverSuppressed: r,
      direction: i,
      disabled: a,
      disabledTooltipContent: o,
      isCommentMode: s,
      onActiveHoverSuppressedChange: c,
      onDismissCoachmark: l,
      annotationTarget: u,
      onToggle: d,
      shortcutLabel: f,
      showCoachmark: p,
    } = e,
    m = n !== void 0 && n,
    g = w(),
    _ = (0, q.useRef)(null),
    v = u?.browserTabId,
    y = u?.conversationId,
    b;
  t[0] === d ? (b = t[1]) : ((b = () => d(!0)), (t[0] = d), (t[1] = b));
  let x = (0, q.useEffectEvent)(b),
    S;
  t[2] !== x || t[3] !== v || t[4] !== y || t[5] !== a || t[6] !== s
    ? ((S = () => {
        let e = _.current;
        if (!(e == null || v == null || y == null || a || s))
          return _e(e, { browserTabId: v, conversationId: y }, x);
      }),
      (t[2] = x),
      (t[3] = v),
      (t[4] = y),
      (t[5] = a),
      (t[6] = s),
      (t[7] = S))
    : (S = t[7]);
  let C;
  (t[8] !== v || t[9] !== y || t[10] !== a || t[11] !== m || t[12] !== s
    ? ((C = [v, y, a, m, s]),
      (t[8] = v),
      (t[9] = y),
      (t[10] = a),
      (t[11] = m),
      (t[12] = s),
      (t[13] = C))
    : (C = t[13]),
    (0, q.useLayoutEffect)(S, C));
  let T;
  t[14] === g
    ? (T = t[15])
    : ((T = g.formatMessage({
        id: `thread.browser.commentMode`,
        defaultMessage: `Annotate this page`,
        description: `Tooltip text for the browser annotate button`,
      })),
      (t[14] = g),
      (t[15] = T));
  let E = T,
    D;
  t[16] === g
    ? (D = t[17])
    : ((D = g.formatMessage({
        id: `thread.browser.commentModeActive`,
        defaultMessage: `Annotating`,
        description: `Label shown on the browser annotate button when active`,
      })),
      (t[16] = g),
      (t[17] = D));
  let O = D,
    A;
  t[18] === g
    ? (A = t[19])
    : ((A = g.formatMessage({
        id: `thread.browser.commentModeCoachmarkDismiss`,
        defaultMessage: `Dismiss`,
        description: `Accessible label for dismissing the browser annotate coachmark`,
      })),
      (t[18] = g),
      (t[19] = A));
  let j = A,
    M;
  t[20] !== r ||
  t[21] !== E ||
  t[22] !== O ||
  t[23] !== i ||
  t[24] !== a ||
  t[25] !== m ||
  t[26] !== g ||
  t[27] !== s ||
  t[28] !== c ||
  t[29] !== d
    ? ((M = m
        ? (0, J.jsx)(ee, {
            label: E,
            shrink: !0,
            children: (0, J.jsx)(ce, {
              ref: _,
              "aria-label": E,
              disabled: a,
              label: g.formatMessage({
                id: `thread.browser.commentModeLabel`,
                defaultMessage: `Annotate`,
                description: `Button label for toggling browser annotation mode, unchanged while selected`,
              }),
              pressed: s,
              responsiveLabel: !0,
              size: `default`,
              variant: `annotation`,
              onClick: () => d(!1),
              children: (0, J.jsx)(le, { active: s, size: `secondary` }),
            }),
          })
        : (0, J.jsx)(me, {
            ref: _,
            active: s,
            activeHoverSuppressed: r,
            activeLabel: O,
            compact: !0,
            direction: i,
            disabled: a,
            label: E,
            onActiveHoverSuppressedChange: c,
            onClick: () => d(!1),
          })),
      (t[20] = r),
      (t[21] = E),
      (t[22] = O),
      (t[23] = i),
      (t[24] = a),
      (t[25] = m),
      (t[26] = g),
      (t[27] = s),
      (t[28] = c),
      (t[29] = d),
      (t[30] = M))
    : (M = t[30]);
  let N = M;
  if (a && o != null) {
    let e;
    t[31] === N
      ? (e = t[32])
      : ((e = (0, J.jsx)(`span`, {
          className: `inline-flex min-w-0`,
          children: N,
        })),
        (t[31] = N),
        (t[32] = e));
    let n;
    return (
      t[33] !== o || t[34] !== e
        ? ((n = (0, J.jsx)(k, {
            side: `bottom`,
            tooltipContent: o,
            children: e,
          })),
          (t[33] = o),
          (t[34] = e),
          (t[35] = n))
        : (n = t[35]),
      n
    );
  }
  let P;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, J.jsx)(h, {
        id: `thread.browser.commentModeCoachmarkDescription`,
        defaultMessage: `Leave visual comments for ChatGPT with a single click or drag to select an area`,
        description: `Body copy shown in the browser annotate coachmark`,
      })),
      (t[36] = P))
    : (P = t[36]);
  let F = s ? null : f,
    I;
  t[37] === s
    ? (I = t[38])
    : ((I = s
        ? (0, J.jsx)(h, {
            id: `thread.browser.commentModeBrowseShortcutWithKeycap`,
            defaultMessage: `Click anywhere to annotate, or drag to select an area. Hold <key>Space</key> to temporarily use the webpage.`,
            description: `Tooltip explaining annotation gestures and holding the Space key to interact with the webpage. The key tag displays the translated Space key name as a keyboard badge.`,
            values: { key: ye },
          })
        : (0, J.jsx)(h, {
            id: `thread.browser.commentModeTooltip`,
            defaultMessage: `Point at items to ask about or change`,
            description: `Tooltip for entering browser annotation mode, where users point at items on the webpage to ask ChatGPT about them or request changes. The keyboard shortcut is displayed separately.`,
          })),
      (t[37] = s),
      (t[38] = I));
  let L = (i === `rtl`) === m ? `left` : `right`,
    R;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, J.jsx)(h, {
        id: `thread.browser.commentModeCoachmarkTitle`,
        defaultMessage: `Try Annotation Mode`,
        description: `Title shown in the browser annotate coachmark`,
      })),
      (t[39] = R))
    : (R = t[39]);
  let z;
  return (
    t[40] !== N ||
    t[41] !== a ||
    t[42] !== j ||
    t[43] !== l ||
    t[44] !== p ||
    t[45] !== F ||
    t[46] !== I ||
    t[47] !== L
      ? ((z = (0, J.jsx)(ae, {
          align: `start`,
          description: P,
          disabled: a,
          dismissLabel: j,
          fallbackShortcut: F,
          fallbackSide: `bottom`,
          fallbackTooltipContent: I,
          onDismiss: l,
          open: p,
          side: L,
          sideOffset: 12,
          title: R,
          children: N,
        })),
        (t[40] = N),
        (t[41] = a),
        (t[42] = j),
        (t[43] = l),
        (t[44] = p),
        (t[45] = F),
        (t[46] = I),
        (t[47] = L),
        (t[48] = z))
      : (z = t[48]),
    z
  );
}
function ye(e) {
  return (0, J.jsx)(T, { keysLabel: e, variant: `tooltipInline` });
}
var be, q, J;
function xe() {
  return (xe = e(() => {
    ((be = te()),
      se(),
      (q = M()),
      _(),
      G(),
      H(),
      r(),
      S(),
      ie(),
      o(),
      K(),
      (J = F()));
  }))();
}
var Y, Se;
function Ce() {
  return (Ce = e(() => {
    (M(),
      (Y = F()),
      (Se = (e) =>
        (0, Y.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Y.jsx)(`path`, {
              d: `M3.33301 12.668C3.70018 12.668 3.99788 12.9659 3.99805 13.333V14.166C3.99805 15.1794 4.81968 16.0008 5.83301 16.001H6.66602L6.80078 16.0146C7.10343 16.0768 7.33076 16.3451 7.33105 16.666C7.33105 16.9872 7.10357 17.2552 6.80078 17.3174L6.66602 17.3311H5.83301C4.08514 17.3309 2.66797 15.9139 2.66797 14.166V13.333C2.66813 12.966 2.96595 12.6681 3.33301 12.668Z`,
            }),
            (0, Y.jsx)(`path`, {
              d: `M16.666 12.668C17.0332 12.668 17.3309 12.9659 17.3311 13.333V14.166C17.3311 15.914 15.914 17.3311 14.166 17.3311H13.333C12.9659 17.3309 12.668 17.0332 12.668 16.666C12.6683 16.2991 12.9661 16.0011 13.333 16.001H14.166C15.1795 16.001 16.001 15.1795 16.001 14.166V13.333C16.0011 12.9661 16.2991 12.6683 16.666 12.668Z`,
            }),
            (0, Y.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10 6.83496C11.748 6.83496 13.165 8.25202 13.165 10C13.165 11.748 11.748 13.165 10 13.165C8.25202 13.165 6.83496 11.748 6.83496 10C6.83496 8.25202 8.25202 6.83496 10 6.83496ZM10 8.16504C8.98656 8.16504 8.16504 8.98656 8.16504 10C8.16504 11.0134 8.98656 11.835 10 11.835C11.0134 11.835 11.835 11.0134 11.835 10C11.835 8.98656 11.0134 8.16504 10 8.16504Z`,
            }),
            (0, Y.jsx)(`path`, {
              d: `M6.80078 2.68164C7.1035 2.74379 7.33091 3.01193 7.33105 3.33301C7.33105 3.65422 7.1036 3.9222 6.80078 3.98438L6.66602 3.99805H5.83301C4.81978 3.99818 3.99821 4.81979 3.99805 5.83301V6.66602C3.99805 7.03329 3.70028 7.33105 3.33301 7.33105C2.96585 7.33092 2.66797 7.0332 2.66797 6.66602V5.83301C2.66813 4.08525 4.08524 2.6681 5.83301 2.66797H6.66602L6.80078 2.68164Z`,
            }),
            (0, Y.jsx)(`path`, {
              d: `M14.166 2.66797C15.9139 2.66797 17.3309 4.08517 17.3311 5.83301V6.66602C17.3311 7.03329 17.0333 7.33105 16.666 7.33105C16.299 7.33075 16.001 7.03309 16.001 6.66602V5.83301C16.0008 4.81971 15.1794 3.99805 14.166 3.99805H13.333C12.9659 3.99791 12.668 3.7002 12.668 3.33301C12.6681 2.96596 12.966 2.6681 13.333 2.66797H14.166Z`,
            }),
          ],
        })));
  }))();
}
var we, Te, Ee, De, X;
function Oe() {
  return (Oe = e(() => {
    ((we = `_Icon_1v4ex_1`),
      (Te = `_screenshotIconCapture_1v4ex_78`),
      (Ee = `_Color_1v4ex_17`),
      (De = `_screenshotColorFlash_1v4ex_78`),
      (X = {
        Icon: we,
        screenshotIconCapture: Te,
        Color: Ee,
        screenshotColorFlash: De,
      }));
  }))();
}
function ke(e) {
  let t = (0, je.c)(30),
    {
      captureScreenshotLabel: n,
      disabled: r,
      hasBrowserPage: i,
      isCommentMode: a,
      prefersReducedMotion: o,
      reserveSpaceWhenHidden: s,
      onCapture: c,
    } = e,
    l = r !== void 0 && r,
    d = s !== void 0 && s,
    [f, p] = (0, Me.useState)(null),
    h = !i || a,
    g =
      !i &&
      (d
        ? `pointer-events-none max-w-8 overflow-hidden opacity-0`
        : `pointer-events-none max-w-0 scale-95 overflow-hidden opacity-0`),
    _ =
      i &&
      a &&
      `pointer-events-none max-w-0 translate-x-1 scale-90 overflow-hidden opacity-0`,
    v =
      i && !a && `max-w-8 translate-x-0 scale-100 overflow-visible opacity-100`,
    y;
  t[0] !== g || t[1] !== _ || t[2] !== v
    ? ((y = u(
        `ease-basic origin-right transition-[max-width,opacity,transform] duration-basic motion-reduce:transition-none`,
        g,
        _,
        v,
      )),
      (t[0] = g),
      (t[1] = _),
      (t[2] = v),
      (t[3] = y))
    : (y = t[3]);
  let b = a || l || !i,
    x = l || !i ? `ghost` : `ghostActive`,
    S = l || !i,
    C = a ? -1 : void 0,
    w;
  t[4] !== c || t[5] !== o
    ? ((w = () => {
        (c(), o || p(Ae));
      }),
      (t[4] = c),
      (t[5] = o),
      (t[6] = w))
    : (w = t[6]);
  let T = `screenshot-icon-${f ?? 0}`,
    E = f != null,
    D = f != null,
    O,
    A;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = () => {
        p(null);
      }),
      (A = (0, Z.jsx)(Se, { className: `icon-sm` })),
      (t[7] = O),
      (t[8] = A))
    : ((O = t[7]), (A = t[8]));
  let j;
  t[9] === D
    ? (j = t[10])
    : ((j = (0, Z.jsx)(`span`, {
        className: X.Color,
        "data-animating": D,
        onAnimationEnd: O,
        children: A,
      })),
      (t[9] = D),
      (t[10] = j));
  let M;
  t[11] !== T || t[12] !== E || t[13] !== j
    ? ((M = (0, Z.jsx)(
        `span`,
        { className: X.Icon, "data-animating": E, children: j },
        T,
      )),
      (t[11] = T),
      (t[12] = E),
      (t[13] = j),
      (t[14] = M))
    : (M = t[14]);
  let N;
  t[15] !== n ||
  t[16] !== S ||
  t[17] !== C ||
  t[18] !== w ||
  t[19] !== M ||
  t[20] !== x
    ? ((N = (0, Z.jsx)(m, {
        color: x,
        size: `toolbar`,
        uniform: !0,
        "data-browser-sidebar-skip-address-commit": `true`,
        disabled: S,
        "aria-label": n,
        title: n,
        tabIndex: C,
        onClick: w,
        children: M,
      })),
      (t[15] = n),
      (t[16] = S),
      (t[17] = C),
      (t[18] = w),
      (t[19] = M),
      (t[20] = x),
      (t[21] = N))
    : (N = t[21]);
  let P;
  t[22] !== n || t[23] !== N || t[24] !== b
    ? ((P = (0, Z.jsx)(k, { tooltipContent: n, disabled: b, children: N })),
      (t[22] = n),
      (t[23] = N),
      (t[24] = b),
      (t[25] = P))
    : (P = t[25]);
  let F;
  return (
    t[26] !== P || t[27] !== h || t[28] !== y
      ? ((F = (0, Z.jsx)(`div`, {
          "aria-hidden": h,
          className: y,
          children: P,
        })),
        (t[26] = P),
        (t[27] = h),
        (t[28] = y),
        (t[29] = F))
      : (F = t[29]),
    F
  );
}
function Ae(e) {
  return (e ?? 0) + 1;
}
var je, Me, Z;
function Ne() {
  return (Ne = e(() => {
    ((je = te()), D(), (Me = M()), y(), S(), Ce(), Oe(), (Z = F()));
  }))();
}
function Pe(e) {
  let n = (0, Fe.c)(22),
    { onClose: r, onCloseAutoFocus: i, onConfirm: a } = e,
    o;
  n[0] === r
    ? (o = n[1])
    : ((o = (e) => {
        e || r();
      }),
      (n[0] = r),
      (n[1] = o));
  let s;
  n[2] === i
    ? (s = n[3])
    : ((s = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), i());
        },
      }),
      (n[2] = i),
      (n[3] = s));
  let c;
  n[4] !== r || n[5] !== a
    ? ((c = (e) => {
        (e.preventDefault(), r(), a());
      }),
      (n[4] = r),
      (n[5] = a),
      (n[6] = c))
    : (c = n[6]);
  let u;
  n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsx)(P, {
        className: `contents`,
        children: (0, Q.jsx)(h, {
          id: `thread.browser.tweaks.cancelConfirmTitle`,
          defaultMessage: `Discard all pending annotations?`,
          description: `Title for the confirmation dialog shown before discarding pending in-app browser annotations`,
        }),
      })),
      (n[7] = u))
    : (u = n[7]);
  let f;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(d, {
        children: (0, Q.jsx)(l, {
          title: u,
          subtitle: (0, Q.jsx)(t, {
            className: `contents`,
            children: (0, Q.jsx)(h, {
              id: `thread.browser.tweaks.cancelConfirmSubtitle`,
              defaultMessage: `All edits will be removed from the page`,
              description: `Subtitle for the confirmation dialog shown before discarding pending in-app browser annotations`,
            }),
          }),
          titleSize: `base`,
          subtitleSize: `sm`,
        }),
      })),
      (n[8] = f))
    : (f = n[8]);
  let p;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(h, {
        id: `thread.browser.tweaks.cancelConfirmKeep`,
        defaultMessage: `Cancel`,
        description: `Cancel button for the confirmation dialog shown before discarding pending in-app browser annotations`,
      })),
      (n[9] = p))
    : (p = n[9]);
  let g;
  n[10] === r
    ? (g = n[11])
    : ((g = (0, Q.jsx)(m, { color: `secondary`, onClick: r, children: p })),
      (n[10] = r),
      (n[11] = g));
  let _;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsx)(m, {
        color: `danger`,
        type: `submit`,
        children: (0, Q.jsx)(h, {
          id: `thread.browser.tweaks.cancelConfirmClear`,
          defaultMessage: `Discard`,
          description: `Confirm button for the confirmation dialog shown before discarding pending in-app browser annotations`,
        }),
      })),
      (n[12] = _))
    : (_ = n[12]);
  let v;
  n[13] === g
    ? (v = n[14])
    : ((v = (0, Q.jsx)(d, {
        className: `pt-2`,
        children: (0, Q.jsxs)(O, { children: [g, _] }),
      })),
      (n[13] = g),
      (n[14] = v));
  let y;
  n[15] !== c || n[16] !== v
    ? ((y = (0, Q.jsxs)(E, {
        as: `form`,
        className: `py-4`,
        onSubmit: c,
        children: [f, v],
      })),
      (n[15] = c),
      (n[16] = v),
      (n[17] = y))
    : (y = n[17]);
  let b;
  return (
    n[18] !== o || n[19] !== y || n[20] !== s
      ? ((b = (0, Q.jsx)(j, {
          open: !0,
          onOpenChange: o,
          showDialogClose: !1,
          size: `compact`,
          contentProps: s,
          children: y,
        })),
        (n[18] = o),
        (n[19] = y),
        (n[20] = s),
        (n[21] = b))
      : (b = n[21]),
    b
  );
}
var Fe, Q;
function Ie() {
  return (Ie = e(() => {
    ((Fe = te()), _(), y(), ne(), A(), (Q = F()));
  }))();
}
var Le, Re;
function ze() {
  return (ze = e(() => {
    (M(),
      (Le = F()),
      (Re = (e) =>
        (0, Le.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Le.jsx)(`path`, {
            d: `M8.50195 17.5V16.498H6.5C5.81091 16.498 5.25395 16.4987 4.80371 16.4619C4.40303 16.4292 4.04237 16.364 3.70606 16.2197L3.56348 16.1533C3.04236 15.8878 2.60586 15.4841 2.30176 14.9883L2.17969 14.7705C1.98772 14.3937 1.90851 13.9873 1.87109 13.5293C1.83432 13.0791 1.83496 12.522 1.83496 11.833V8.16699C1.83496 7.478 1.83432 6.92091 1.87109 6.4707C1.90851 6.0127 1.98772 5.60625 2.17969 5.22949L2.30176 5.01172C2.60586 4.5159 3.04236 4.1122 3.56348 3.84668L3.70606 3.78027C4.04237 3.636 4.40303 3.57083 4.80371 3.53809C5.25395 3.5013 5.81091 3.50195 6.5 3.50195H8.50195V2.5C8.50195 2.13273 8.79972 1.83496 9.16699 1.83496C9.53411 1.83514 9.83203 2.13284 9.83203 2.5V17.5C9.83203 17.8672 9.53411 18.1649 9.16699 18.165C8.79972 18.165 8.50195 17.8673 8.50195 17.5ZM16.835 11.833V8.16699C16.835 7.4561 16.8341 6.96259 16.8027 6.5791C16.7797 6.29739 16.7428 6.1076 16.6914 5.96387L16.6348 5.83398C16.4808 5.53176 16.2466 5.27886 15.959 5.10254L15.833 5.03125C15.675 4.9508 15.4635 4.89397 15.0879 4.86328C14.7044 4.83195 14.211 4.83203 13.5 4.83203H12.5C12.1328 4.83203 11.8351 4.53411 11.835 4.16699C11.835 3.79972 12.1327 3.50195 12.5 3.50195H13.5C14.1891 3.50195 14.746 3.5013 15.1963 3.53809C15.6541 3.5755 16.0599 3.65483 16.4365 3.84668L16.6553 3.96875C17.1509 4.27282 17.5549 4.70856 17.8203 5.22949L17.8867 5.37207C18.0311 5.70855 18.0961 6.06979 18.1289 6.4707C18.1657 6.92091 18.165 7.478 18.165 8.16699V11.833C18.165 12.522 18.1657 13.0791 18.1289 13.5293C18.0961 13.9302 18.0311 14.2914 17.8867 14.6279L17.8203 14.7705C17.5549 15.2914 17.1509 15.7272 16.6553 16.0312L16.4365 16.1533C16.0599 16.3452 15.6541 16.4245 15.1963 16.4619C14.746 16.4987 14.1891 16.498 13.5 16.498H12.5C12.1327 16.498 11.835 16.2003 11.835 15.833C11.8351 15.4659 12.1328 15.168 12.5 15.168H13.5C14.211 15.168 14.7044 15.1681 15.0879 15.1367C15.4635 15.106 15.675 15.0492 15.833 14.9688L15.959 14.8975C16.2466 14.7211 16.4808 14.4682 16.6348 14.166L16.6914 14.0361C16.7428 13.8924 16.7797 13.7026 16.8027 13.4209C16.8341 13.0374 16.835 12.5439 16.835 11.833Z`,
          }),
        })));
  }))();
}
var Be, Ve;
function He() {
  return (He = e(() => {
    (M(),
      (Be = F()),
      (Ve = (e) =>
        (0, Be.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Be.jsx)(`path`, {
            d: `M8.50195 17.5V16.498H6.5C5.81091 16.498 5.25395 16.4987 4.80371 16.4619C4.40303 16.4292 4.04237 16.364 3.70606 16.2197L3.56348 16.1533C3.04236 15.8878 2.60586 15.4841 2.30176 14.9883L2.17969 14.7705C1.98772 14.3937 1.90851 13.9873 1.87109 13.5293C1.83432 13.0791 1.83496 12.522 1.83496 11.833V8.16699C1.83496 7.478 1.83432 6.92091 1.87109 6.4707C1.90851 6.0127 1.98772 5.60625 2.17969 5.22949L2.30176 5.01172C2.60586 4.5159 3.04236 4.1122 3.56348 3.84668L3.70606 3.78027C4.04237 3.636 4.40303 3.57083 4.80371 3.53809C5.25395 3.5013 5.81091 3.50195 6.5 3.50195H8.50195V2.5C8.50195 2.13273 8.79972 1.83496 9.16699 1.83496C9.53411 1.83514 9.83203 2.13284 9.83203 2.5V17.5C9.83203 17.8672 9.53411 18.1649 9.16699 18.165C8.79972 18.165 8.50195 17.8673 8.50195 17.5ZM16.835 11.833V8.16699C16.835 7.4561 16.8341 6.96259 16.8027 6.5791C16.7797 6.29739 16.7428 6.1076 16.6914 5.96387L16.6348 5.83398C16.4808 5.53176 16.2466 5.27886 15.959 5.10254L15.833 5.03125C15.675 4.9508 15.4635 4.89397 15.0879 4.86328C14.7044 4.83195 14.211 4.83203 13.5 4.83203H12.5C12.1328 4.83203 11.8351 4.53411 11.835 4.16699C11.835 3.79972 12.1327 3.50195 12.5 3.50195H13.5C14.1891 3.50195 14.746 3.5013 15.1963 3.53809C15.6541 3.5755 16.0599 3.65483 16.4365 3.84668L16.6553 3.96875C17.1509 4.27282 17.5549 4.70856 17.8203 5.22949L17.8867 5.37207C18.0311 5.70855 18.0961 6.06979 18.1289 6.4707C18.1657 6.92091 18.165 7.478 18.165 8.16699V11.833C18.165 12.522 18.1657 13.0791 18.1289 13.5293C18.0961 13.9302 18.0311 14.2914 17.8867 14.6279L17.8203 14.7705C17.5549 15.2914 17.1509 15.7272 16.6553 16.0312L16.4365 16.1533C16.0599 16.3452 15.6541 16.4245 15.1963 16.4619C14.746 16.4987 14.1891 16.498 13.5 16.498H12.5C12.1327 16.498 11.835 16.2003 11.835 15.833C11.8351 15.4659 12.1328 15.168 12.5 15.168H13.5C14.211 15.168 14.7044 15.1681 15.0879 15.1367C15.4635 15.106 15.675 15.0492 15.833 14.9688L15.959 14.8975C16.2466 14.7211 16.4808 14.4682 16.6348 14.166L16.6914 14.0361C16.7428 13.8924 16.7797 13.7026 16.8027 13.4209C16.8341 13.0374 16.835 12.5439 16.835 11.833ZM3.16504 11.833C3.16504 12.5439 3.16595 13.0374 3.19727 13.4209C3.22795 13.7965 3.28478 14.008 3.36524 14.166L3.43555 14.293C3.61186 14.5804 3.86488 14.8148 4.16699 14.9688L4.29688 15.0244C4.44065 15.0759 4.63016 15.1137 4.91211 15.1367C5.29563 15.1681 5.78896 15.168 6.5 15.168H8.50195V4.83203H6.5C5.78896 4.83203 5.29563 4.83195 4.91211 4.86328C4.63016 4.88632 4.44065 4.92413 4.29688 4.97559L4.16699 5.03125C3.86488 5.18518 3.61186 5.41959 3.43555 5.70703L3.36524 5.83398C3.28478 5.99198 3.22795 6.20352 3.19727 6.5791C3.16595 6.96259 3.16504 7.4561 3.16504 8.16699V11.833Z`,
          }),
        })));
  }))();
}
function Ue(e) {
  let t = (0, We.c)(153),
    {
      toolbarRef: n,
      floating: r,
      displayUrl: i,
      reducedMotion: o,
      hasPendingAnnotations: s,
      hasQueuedTweaks: c,
      isAddModifierPressed: l,
      isOriginalViewEnabled: d,
      isSuspended: p,
      isSubmitAvailable: g,
      markersVisible: _,
      onAddToComposer: v,
      onDiscard: y,
      onExit: x,
      onOriginalViewBlur: S,
      onOriginalViewKeyDown: C,
      onOriginalViewKeyUp: E,
      onOriginalViewPointerCancel: D,
      onOriginalViewPointerDown: O,
      onOriginalViewPointerUp: A,
      onSubmit: j,
      onToggleMarkers: M,
      pendingAnnotationCount: N,
      screenshotButton: P,
    } = e,
    F = p !== void 0 && p,
    [L, ee] = (0, Ge.useState)(!1),
    [te, ne] = (0, Ge.useState)(null),
    B = w(),
    re;
  t[0] !== B || t[1] !== _
    ? ((re = _
        ? B.formatMessage({
            id: `thread.browser.tweaks.hideMarkers`,
            defaultMessage: `Hide markers`,
            description: `Tooltip for hiding saved annotation markers on browser pages`,
          })
        : B.formatMessage({
            id: `thread.browser.tweaks.showMarkers`,
            defaultMessage: `Show markers`,
            description: `Tooltip for showing saved annotation markers on browser pages`,
          })),
      (t[0] = B),
      (t[1] = _),
      (t[2] = re))
    : (re = t[2]);
  let ie = re,
    ae;
  t[3] === B
    ? (ae = t[4])
    : ((ae = B.formatMessage({
        id: `thread.browser.tweaks.holdToViewOriginal`,
        defaultMessage: `Hold to view original`,
        description: `Tooltip and aria label for the button that shows the original page without tweaks applied while pressed`,
      })),
      (t[3] = B),
      (t[4] = ae));
  let V = ae,
    oe;
  t[5] === B
    ? (oe = t[6])
    : ((oe = B.formatMessage({
        id: `thread.browser.tweaks.discardAnnotations`,
        defaultMessage: `Discard annotations`,
        description: `Tooltip and aria label for discarding pending in-app browser annotations`,
      })),
      (t[5] = B),
      (t[6] = oe));
  let se = oe,
    ce;
  t[7] === B
    ? (ce = t[8])
    : ((ce = B.formatMessage({
        id: `thread.browser.tweaks.exitAnnotations`,
        defaultMessage: `Exit annotation mode`,
        description: `Tooltip and aria label for exiting annotation mode while keeping pending annotations queued`,
      })),
      (t[7] = B),
      (t[8] = ce));
  let H = ce,
    le = d ? Re : Ve,
    ue;
  t[9] !== B || t[10] !== N
    ? ((ue = N
        ? B.formatMessage(
            {
              id: `thread.browser.tweaks.sendPendingAnnotationCount`,
              defaultMessage: `Send {count, plural, one {# pending annotation} other {# pending annotations}}`,
              description: `Accessible label for the in-app browser annotation toolbar send button when annotations are pending`,
            },
            { count: N },
          )
        : void 0),
      (t[9] = B),
      (t[10] = N),
      (t[11] = ue))
    : (ue = t[11]);
  let de = ue,
    fe;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, $.jsx)(I, {})), (t[12] = fe))
    : (fe = t[12]);
  let U;
  t[13] !== H || t[14] !== x
    ? ((U = (0, $.jsx)(m, {
        "aria-label": H,
        color: `ghostActive`,
        size: `toolbar`,
        uniform: !0,
        onClick: x,
        children: fe,
      })),
      (t[13] = H),
      (t[14] = x),
      (t[15] = U))
    : (U = t[15]);
  let pe;
  t[16] !== H || t[17] !== U
    ? ((pe = (0, $.jsx)(k, { tooltipContent: H, children: U })),
      (t[16] = H),
      (t[17] = U),
      (t[18] = pe))
    : (pe = t[18]);
  let me = pe,
    he = s ? `ghostActive` : `ghost`,
    ge = !s,
    W;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsx)(z, {})), (t[19] = W))
    : (W = t[19]);
  let G;
  t[20] !== se || t[21] !== y || t[22] !== he || t[23] !== ge
    ? ((G = (0, $.jsx)(m, {
        "aria-label": se,
        color: he,
        size: `toolbar`,
        uniform: !0,
        disabled: ge,
        onClick: y,
        children: W,
      })),
      (t[20] = se),
      (t[21] = y),
      (t[22] = he),
      (t[23] = ge),
      (t[24] = G))
    : (G = t[24]);
  let _e;
  t[25] !== se || t[26] !== G
    ? ((_e = (0, $.jsx)(k, { tooltipContent: se, children: G })),
      (t[25] = se),
      (t[26] = G),
      (t[27] = _e))
    : (_e = t[27]);
  let K = _e,
    ve = _ === !1,
    ye = _ === !1 ? `tinted` : `ghostActive`,
    be = !s,
    q;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, $.jsx)(f, { asset: b })), (t[28] = q))
    : (q = t[28]);
  let J;
  t[29] !== ie || t[30] !== M || t[31] !== ve || t[32] !== ye || t[33] !== be
    ? ((J = (0, $.jsx)(m, {
        "aria-label": ie,
        "aria-pressed": ve,
        color: ye,
        size: `toolbar`,
        uniform: !0,
        disabled: be,
        onClick: M,
        children: q,
      })),
      (t[29] = ie),
      (t[30] = M),
      (t[31] = ve),
      (t[32] = ye),
      (t[33] = be),
      (t[34] = J))
    : (J = t[34]);
  let xe;
  t[35] !== ie || t[36] !== J
    ? ((xe = (0, $.jsx)(k, { tooltipContent: ie, children: J })),
      (t[35] = ie),
      (t[36] = J),
      (t[37] = xe))
    : (xe = t[37]);
  let Y = xe,
    Se = c ? `ghostActive` : `ghost`,
    Ce = !c,
    we = d && `scale-[0.8]`,
    Te;
  t[38] === we
    ? (Te = t[39])
    : ((Te = u(
        `inline-flex items-center justify-center transition-transform duration-basic motion-reduce:transition-none`,
        we,
      )),
      (t[38] = we),
      (t[39] = Te));
  let Ee;
  t[40] === le
    ? (Ee = t[41])
    : ((Ee = (0, $.jsx)(le, { className: `icon-sm` })),
      (t[40] = le),
      (t[41] = Ee));
  let De;
  t[42] !== Te || t[43] !== Ee
    ? ((De = (0, $.jsx)(`span`, { className: Te, children: Ee })),
      (t[42] = Te),
      (t[43] = Ee),
      (t[44] = De))
    : (De = t[44]);
  let X;
  t[45] !== V ||
  t[46] !== d ||
  t[47] !== S ||
  t[48] !== C ||
  t[49] !== E ||
  t[50] !== D ||
  t[51] !== O ||
  t[52] !== A ||
  t[53] !== Se ||
  t[54] !== Ce ||
  t[55] !== De
    ? ((X = (0, $.jsx)(m, {
        "aria-label": V,
        "aria-pressed": d,
        color: Se,
        size: `toolbar`,
        title: V,
        uniform: !0,
        disabled: Ce,
        onBlur: S,
        onKeyDown: C,
        onKeyUp: E,
        onPointerCancel: D,
        onPointerDown: O,
        onPointerUp: A,
        children: De,
      })),
      (t[45] = V),
      (t[46] = d),
      (t[47] = S),
      (t[48] = C),
      (t[49] = E),
      (t[50] = D),
      (t[51] = O),
      (t[52] = A),
      (t[53] = Se),
      (t[54] = Ce),
      (t[55] = De),
      (t[56] = X))
    : (X = t[56]);
  let Oe;
  t[57] !== V || t[58] !== X
    ? ((Oe = (0, $.jsx)(k, { tooltipContent: V, children: X })),
      (t[57] = V),
      (t[58] = X),
      (t[59] = Oe))
    : (Oe = t[59]);
  let ke = Oe,
    Ae = r ? `accent` : `primary`,
    je = r ? void 0 : qe,
    Me = !s || (!l && g === !1),
    Z;
  t[60] !== l || t[61] !== v || t[62] !== j
    ? ((Z = () => {
        if (l) {
          v();
          return;
        }
        let e = j();
        e != null &&
          (ee(!0),
          e.then(
            () => ee(!1),
            () => ee(!1),
          ));
      }),
      (t[60] = l),
      (t[61] = v),
      (t[62] = j),
      (t[63] = Z))
    : (Z = t[63]);
  let Ne;
  t[64] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = (0, $.jsx)(h, {
        id: `thread.browser.tweaks.send`,
        defaultMessage: `Send`,
        description: `Send button in the in-app browser tweaks toolbar`,
      })),
      (t[64] = Ne))
    : (Ne = t[64]);
  let Pe;
  t[65] !== r || t[66] !== N || t[67] !== de
    ? ((Pe =
        !r &&
        de &&
        (0, $.jsx)(`span`, {
          className: `ms-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-black/25 px-1 disambiguated-digits text-[10px] leading-4 font-semibold`,
          children: N,
        })),
      (t[65] = r),
      (t[66] = N),
      (t[67] = de),
      (t[68] = Pe))
    : (Pe = t[68]);
  let Fe;
  t[69] !== L ||
  t[70] !== de ||
  t[71] !== Ae ||
  t[72] !== je ||
  t[73] !== Me ||
  t[74] !== Z ||
  t[75] !== Pe
    ? ((Fe = (0, $.jsxs)(m, {
        "aria-label": de,
        color: Ae,
        className: je,
        size: `toolbar`,
        disabled: Me,
        loading: L,
        onClick: Z,
        children: [Ne, Pe],
      })),
      (t[69] = L),
      (t[70] = de),
      (t[71] = Ae),
      (t[72] = je),
      (t[73] = Me),
      (t[74] = Z),
      (t[75] = Pe),
      (t[76] = Fe))
    : (Fe = t[76]);
  let Q = Fe,
    Ie = !F,
    Le = r
      ? `col-start-1 row-start-1 justify-self-center text-default`
      : `text-chart-blue transition-opacity duration-basic no-drag motion-reduce:transition-none`,
    ze = r && !F && `invisible`,
    Be = F ? `opacity-100` : `pointer-events-none opacity-0`,
    He;
  t[77] !== Le || t[78] !== ze || t[79] !== Be
    ? ((He = u(`inline-flex shrink-0 cursor-default items-center`, Le, ze, Be)),
      (t[77] = Le),
      (t[78] = ze),
      (t[79] = Be),
      (t[80] = He))
    : (He = t[80]);
  let Ue = !F,
    Ye;
  t[81] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ye = (0, $.jsx)(h, {
        id: `thread.browser.tweaks.spaceHeldTooltip`,
        defaultMessage: `Annotating is temporarily paused to allow interacting with the webpage`,
        description: `Tooltip explaining the Space-held indicator in the annotation toolbar`,
      })),
      (t[81] = Ye))
    : (Ye = t[81]);
  let Xe;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (0, $.jsx)(T, {
        keysLabel: (0, $.jsxs)(`span`, {
          className: `flex items-center gap-1`,
          children: [
            (0, $.jsx)(f, { asset: R }),
            (0, $.jsx)(h, {
              id: `thread.browser.tweaks.spaceHeld`,
              defaultMessage: `Space`,
              description: `Label for the held Space key while temporarily browsing in annotation mode`,
            }),
          ],
        }),
      })),
      (t[82] = Xe))
    : (Xe = t[82]);
  let Ze;
  t[83] === Ue
    ? (Ze = t[84])
    : ((Ze = (0, $.jsx)(k, {
        delayOpen: !0,
        disabled: Ue,
        tooltipContent: Ye,
        children: Xe,
      })),
      (t[83] = Ue),
      (t[84] = Ze));
  let Qe;
  t[85] !== Ie || t[86] !== He || t[87] !== Ze
    ? ((Qe = (0, $.jsx)(`span`, {
        "aria-hidden": Ie,
        className: He,
        children: Ze,
      })),
      (t[85] = Ie),
      (t[86] = He),
      (t[87] = Ze),
      (t[88] = Qe))
    : (Qe = t[88]);
  let $e = Qe;
  if (!r) {
    let e = F ? `bg-surface-secondary` : Ke,
      r;
    t[89] === e
      ? (r = t[90])
      : ((r = u(
          `draggable grid h-full min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 text-default`,
          e,
        )),
        (t[89] = e),
        (t[90] = r));
    let a;
    t[91] !== K || t[92] !== me
      ? ((a = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-1.5 no-drag`,
          children: [me, K],
        })),
        (t[91] = K),
        (t[92] = me),
        (t[93] = a))
      : (a = t[93]);
    let o;
    t[94] !== i || t[95] !== d
      ? ((o =
          d &&
          (0, $.jsx)(h, {
            id: `thread.browser.tweaks.originalTitle`,
            defaultMessage: `Original • {url}`,
            description: `Centered title in the in-app browser tweaks toolbar while the original page preview is active`,
            values: { url: i },
          })),
        (t[94] = i),
        (t[95] = d),
        (t[96] = o))
      : (o = t[96]);
    let s;
    t[97] !== i || t[98] !== d || t[99] !== F
      ? ((s =
          !d &&
          (0, $.jsx)(h, {
            id: `thread.browser.tweaks.annotatingTitle`,
            defaultMessage: `<status>Annotating</status> • {url}`,
            description: `Centered title in the in-app browser tweaks toolbar, with the annotation status styled separately`,
            values: {
              url: i,
              status: (e) =>
                (0, $.jsx)(`span`, {
                  className: F ? `text-secondary` : void 0,
                  children: e,
                }),
            },
          })),
        (t[97] = i),
        (t[98] = d),
        (t[99] = F),
        (t[100] = s))
      : (s = t[100]);
    let c;
    t[101] !== o || t[102] !== s
      ? ((c = (0, $.jsxs)(`span`, {
          className: `min-w-0 truncate`,
          children: [o, s],
        })),
        (t[101] = o),
        (t[102] = s),
        (t[103] = c))
      : (c = t[103]);
    let l;
    t[104] !== $e || t[105] !== c
      ? ((l = (0, $.jsxs)(`div`, {
          className: `flex min-w-0 items-center justify-center gap-1.5 text-sm select-none`,
          children: [$e, c],
        })),
        (t[104] = $e),
        (t[105] = c),
        (t[106] = l))
      : (l = t[106]);
    let f;
    t[107] !== Y || t[108] !== ke || t[109] !== P || t[110] !== Q
      ? ((f = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-3 justify-self-end no-drag`,
          children: [P, Y, ke, Q],
        })),
        (t[107] = Y),
        (t[108] = ke),
        (t[109] = P),
        (t[110] = Q),
        (t[111] = f))
      : (f = t[111]);
    let p;
    return (
      t[112] !== r ||
      t[113] !== a ||
      t[114] !== l ||
      t[115] !== f ||
      t[116] !== n
        ? ((p = (0, $.jsxs)(`div`, {
            ref: n,
            className: r,
            children: [a, l, f],
          })),
          (t[112] = r),
          (t[113] = a),
          (t[114] = l),
          (t[115] = f),
          (t[116] = n),
          (t[117] = p))
        : (p = t[117]),
      p
    );
  }
  let et;
  t[118] === B
    ? (et = t[119])
    : ((et = B.formatMessage({
        id: `thread.browser.tweaks.toolbarLabel`,
        defaultMessage: `Browser annotations`,
        description: `Accessible label for the floating browser annotation toolbar`,
      })),
      (t[118] = B),
      (t[119] = et));
  let tt;
  t[120] === B
    ? (tt = t[121])
    : ((tt = B.formatMessage({
        id: `thread.browser.tweaks.moveToolbar`,
        defaultMessage: `Move toolbar`,
        description: `Accessible label for the browser annotation toolbar drag handle`,
      })),
      (t[120] = B),
      (t[121] = tt));
  let nt;
  t[122] === B
    ? (nt = t[123])
    : ((nt = B.formatMessage({
        id: `thread.browser.tweaks.moveToolbarDescription`,
        defaultMessage: `Drag or use arrow keys to move. Press Home to reset.`,
        description: `Keyboard and pointer instructions for moving the browser annotation toolbar`,
      })),
      (t[122] = B),
      (t[123] = nt));
  let rt = F && `invisible`,
    it;
  t[124] === rt
    ? (it = t[125])
    : ((it = u(`col-start-1 row-start-1 truncate`, rt)),
      (t[124] = rt),
      (t[125] = it));
  let at;
  t[126] === N
    ? (at = t[127])
    : ((at = N
        ? (0, $.jsx)(h, {
            id: `thread.browser.tweaks.annotatingCount`,
            defaultMessage: `Annotating · {count}`,
            description: `Status and number of pending annotations in the floating browser toolbar`,
            values: { count: N },
          })
        : (0, $.jsx)(h, {
            id: `thread.browser.tweaks.annotatingStatus`,
            defaultMessage: `Annotating`,
            description: `Status in the browser annotation toolbar while annotation mode is active`,
          })),
      (t[126] = N),
      (t[127] = at));
  let ot;
  t[128] !== F || t[129] !== it || t[130] !== at
    ? ((ot = (0, $.jsx)(`span`, {
        "aria-hidden": F,
        className: it,
        children: at,
      })),
      (t[128] = F),
      (t[129] = it),
      (t[130] = at),
      (t[131] = ot))
    : (ot = t[131]);
  let st;
  t[132] !== $e || t[133] !== ot
    ? ((st = (0, $.jsx)(`div`, {
        className: `flex shrink-0 items-center px-2 text-sm select-none`,
        children: (0, $.jsxs)(`span`, {
          className: `grid min-w-0 items-center`,
          children: [$e, ot],
        }),
      })),
      (t[132] = $e),
      (t[133] = ot),
      (t[134] = st))
    : (st = t[134]);
  let ct;
  t[135] !== K ||
  t[136] !== me ||
  t[137] !== Y ||
  t[138] !== ke ||
  t[139] !== P ||
  t[140] !== Q
    ? ((ct = (0, $.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-1.5`,
        children: [P, Y, ke, K, Q, me],
      })),
      (t[135] = K),
      (t[136] = me),
      (t[137] = Y),
      (t[138] = ke),
      (t[139] = P),
      (t[140] = Q),
      (t[141] = ct))
    : (ct = t[141]);
  let lt;
  t[142] !== st || t[143] !== ct
    ? ((lt = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1.5 no-drag`,
        children: [st, ct],
      })),
      (t[142] = st),
      (t[143] = ct),
      (t[144] = lt))
    : (lt = t[144]);
  let ut;
  return (
    t[145] !== te ||
    t[146] !== o ||
    t[147] !== et ||
    t[148] !== tt ||
    t[149] !== nt ||
    t[150] !== lt ||
    t[151] !== n
      ? ((ut = (0, $.jsx)(a, {
          ref: n,
          tabIndex: -1,
          focusOnDrag: !0,
          reducedMotion: o,
          obstacles: Je,
          variant: `annotation`,
          label: et,
          dragHandleLabel: tt,
          dragHandleDescription: nt,
          position: te,
          onPositionChange: ne,
          children: lt,
        })),
        (t[145] = te),
        (t[146] = o),
        (t[147] = et),
        (t[148] = tt),
        (t[149] = nt),
        (t[150] = lt),
        (t[151] = n),
        (t[152] = ut))
      : (ut = t[152]),
    ut
  );
}
var We, Ge, $, Ke, qe, Je;
function Ye() {
  return (Ye = e(() => {
    ((We = te()),
      L(),
      s(),
      D(),
      (Ge = M()),
      _(),
      y(),
      C(),
      re(),
      r(),
      S(),
      ze(),
      He(),
      c(),
      v(),
      ($ = F()),
      (Ke = `bg-[color-mix(in_srgb,var(--color-surface)_82%,var(--color-chart-blue)_18%)]`),
      (qe = `!border-transparent !bg-chart-blue !text-white enabled:hover:!bg-chart-blue/90 data-[state=open]:!bg-chart-blue/90`),
      (Je = { getRects: g, getSnapshot: x, subscribe: p }));
  }))();
}
export {
  ke as a,
  xe as c,
  Ie as i,
  ue as l,
  Ye as n,
  Ne as o,
  Pe as r,
  ve as s,
  Ue as t,
  de as u,
};
//# sourceMappingURL=tweaks-toolbar-view-2b7c2a6f0640.js.map
