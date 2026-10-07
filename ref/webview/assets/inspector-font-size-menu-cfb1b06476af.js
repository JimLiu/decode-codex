import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Con as n,
  Fan as r,
  Fg as i,
  Hcn as a,
  Ian as o,
  Ig as s,
  LE as c,
  Lan as l,
  ME as u,
  Man as d,
  Mon as f,
  Mp as p,
  Nan as m,
  Nin as h,
  Non as g,
  Np as _,
  Oin as v,
  PE as y,
  Pan as b,
  Pp as x,
  Q3 as S,
  QT as C,
  Qcn as w,
  RE as T,
  Rin as E,
  Son as D,
  Tm as O,
  Ucn as k,
  XT as A,
  aS as j,
  bon as M,
  cC as ee,
  cfn as N,
  don as P,
  eln as F,
  fon as I,
  gC as L,
  gon as te,
  hon as R,
  jan as ne,
  jon as z,
  jp as B,
  lon as V,
  mC as re,
  mon as ie,
  o6 as ae,
  oC as oe,
  oS as se,
  pC as ce,
  pon as le,
  rS as ue,
  sfn as H,
  tS as de,
  uon as fe,
  von as pe,
  vtt as me,
  wm as he,
  xon as ge,
  yon as _e,
} from "./app-shared-122c56612a72.js";
import {
  EUn as ve,
  H8t as ye,
  J8t as be,
  K8t as xe,
  P8t as Se,
  Q8t as Ce,
  R8t as we,
  SUn as Te,
  U8t as Ee,
  V8t as De,
  X8t as Oe,
  Y8t as ke,
  Yln as Ae,
  Z8t as je,
  bUn as Me,
  qln as Ne,
  wKn as Pe,
  xUn as Fe,
  yKn as Ie,
  z8t as Le,
} from "./app-initial-69cd8dbddec5.js";
import {
  F as Re,
  L as ze,
  M as Be,
  N as Ve,
  O as He,
  R as Ue,
  a as We,
  f as Ge,
  g as Ke,
  h as qe,
  i as Je,
  k as Ye,
  s as Xe,
  t as Ze,
  u as Qe,
  z as $e,
} from "./PopcornIcons-fca0954ea5ae.js";
import {
  D as et,
  Ft as tt,
  Jt as nt,
  Kt as rt,
  Mt as it,
  Nt as at,
  O as ot,
  Pt as st,
  S as ct,
  _ as lt,
  jt as ut,
  v as dt,
} from "./artifact-source-bootstrap-3954430b35dc.js";
import {
  Cd as ft,
  Td as pt,
  ax as mt,
  bp as ht,
  dd as gt,
  id as _t,
  md as vt,
  pd as yt,
  sx as bt,
  tx as xt,
  xd as St,
  xp as Ct,
} from "./app-primary-1a9a7a89414a.js";
import { h as wt, v as Tt } from "./draw-drawing-selection-6b6e3e463823.js";
import {
  _ as Et,
  a as Dt,
  b as Ot,
  c as kt,
  d as At,
  i as jt,
  o as Mt,
  p as Nt,
  r as Pt,
  s as Ft,
  v as It,
  y as Lt,
} from "./artifact-comments-header-48e5c859fc4a.js";
import {
  a as Rt,
  i as zt,
  o as Bt,
} from "./artifact-annotation-batch-controls-97361ca4b4b6.js";
import { n as Vt, t as Ht } from "./dist-185f8c1cf5a9.js";
function Ut(e) {
  switch (e.type) {
    case `workbook-range`:
      return `${e.type}:${e.sheetName}:${e.rect.r1}:${e.rect.c1}:${e.rect.r2}:${e.rect.c2}`;
    case `workbook-floating-element`:
      return `${e.type}:${e.sheetName}:${e.elementId}`;
    case `presentation-element-selection`:
      return `${e.type}:${e.slideId}:${[...e.elementIds].sort().join(`,`)}`;
    case `presentation-region`:
      return `${e.type}:${e.slideId}:${e.frame.left}:${e.frame.top}:${e.frame.width}:${e.frame.height}`;
    default:
      return e;
  }
}
function Wt(e) {
  let t = new Map(),
    n = new Map();
  for (let r of e) {
    let e = Ut(r.target),
      i = n.get(e) ?? 0;
    (t.set(r.annotationId, i), n.set(e, i + 1));
  }
  return t;
}
function Gt() {
  return (Gt = e(() => {}))();
}
function Kt({
  icon: e,
  hideLabel: t,
  isActive: n,
  label: r,
  subLabel: i,
  iconClassName: o,
  labelClassName: s,
  subLabelId: c,
}) {
  return (0, U.jsxs)(U.Fragment, {
    children: [
      e
        ? (0, U.jsx)(e, {
            className: a(
              `size-4`,
              {
                "me-0.5": !t,
                "text-token-text-tertiary": !t && !n,
                "text-token-text-primary": t && !n,
                "text-info": n,
              },
              o,
            ),
          })
        : null,
      t
        ? null
        : (0, U.jsx)(`span`, {
            className: a(
              `truncate text-sm`,
              { "text-token-text-primary": !n, "text-info": n },
              s,
            ),
            children: r,
          }),
      i == null
        ? null
        : (0, U.jsxs)(U.Fragment, {
            children: [
              t ? null : ` `,
              (0, U.jsx)(`span`, { id: c, className: `contents`, children: i }),
            ],
          }),
    ],
  });
}
function qt({ children: e, ariaLabel: t, onKeyDown: n }) {
  return (0, U.jsx)(`div`, {
    role: `toolbar`,
    "aria-label": t,
    ref: (e) => {
      if (!e) return;
      let t = Zt(e);
      Qt(
        t,
        t.find((e) => e === document.activeElement) ??
          t.find((e) => e.tabIndex === 0),
      );
    },
    className: `relative m-0 flex h-9 w-fit min-w-0 shrink items-center overflow-hidden rounded-xl bg-surface-elevated-secondary/90 p-1 font-sans text-sm shadow-lg-stronger ring-1 ring-border-subtle backdrop-blur-sm select-none ring-inset`,
    onFocusCapture: (e) => {
      e.target instanceof HTMLButtonElement &&
        e.target.matches(en) &&
        Qt(Zt(e.currentTarget), e.target);
    },
    onKeyDown: (e) => {
      let t = e.key.toLowerCase();
      if (
        !e.defaultPrevented &&
        !e.altKey &&
        (t === `z` || t === `y`) &&
        (e.metaKey || e.ctrlKey)
      )
        return;
      if (e.defaultPrevented) {
        e.stopPropagation();
        return;
      }
      if (!(e.target instanceof HTMLElement)) return;
      if (!e.currentTarget.contains(e.target)) {
        e.stopPropagation();
        return;
      }
      if (
        e.target.closest(
          `input, textarea, [contenteditable]:not([contenteditable='false'])`,
        )
      ) {
        e.stopPropagation();
        return;
      }
      if ((n?.(e), e.defaultPrevented)) {
        e.stopPropagation();
        return;
      }
      if (e.isPropagationStopped()) return;
      let r = e.target.closest(en);
      if (!r || !e.currentTarget.contains(r)) return;
      let i = Zt(e.currentTarget),
        a = i.indexOf(r),
        o;
      if (e.key === `ArrowRight`) o = i[(a + 1) % i.length];
      else if (e.key === `ArrowLeft`) o = i[(a - 1 + i.length) % i.length];
      else if (e.key === `Home`) o = i[0];
      else if (e.key === `End`) o = i.at(-1);
      else if (e.key === `Escape`) return;
      else {
        e.stopPropagation();
        return;
      }
      (e.preventDefault(), e.stopPropagation(), Qt(i, o), o?.focus());
    },
    children: e,
  });
}
function Jt({
  actionId: e,
  label: t,
  subLabel: n,
  icon: r,
  isDisabled: i = !1,
  disabledReason: o,
  isActive: s,
  hideLabel: c = !1,
  onClick: l,
  onMouseDown: u,
  iconClassName: d,
  labelClassName: f,
}) {
  let p = (0, $t.useId)(),
    m = (0, U.jsx)(`button`, {
      type: `button`,
      tabIndex: -1,
      "data-toolbar-action": e,
      className: a(
        `flex h-full cursor-interaction items-center gap-2 rounded-md px-2 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:cursor-default disabled:opacity-40`,
        s
          ? `bg-text-info/10 enabled:hover:bg-text-info/15`
          : `enabled:hover:bg-primary-ghost-hover enabled:active:bg-primary-ghost-active`,
      ),
      onClick: l,
      onMouseDown: u,
      "aria-label": c ? t : void 0,
      "aria-describedby": !o && c && n != null ? p : void 0,
      disabled: i,
      title: o ?? (c ? t : void 0),
      "aria-description": o,
      "aria-pressed": s,
      "data-state": s ? `on` : void 0,
      children: (0, U.jsx)(Kt, {
        icon: r,
        hideLabel: c,
        label: t,
        subLabel: n,
        isActive: s,
        iconClassName: d,
        labelClassName: f,
        subLabelId: p,
      }),
    });
  return c
    ? (0, U.jsx)(Lt, {
        label: t,
        disabled: i,
        className: `inline-flex h-full`,
        children: m,
      })
    : m;
}
function Yt({
  actionId: e,
  label: t,
  hideLabel: n,
  isDisabled: i = !1,
  disabledReason: a,
  icon: s,
  subLabel: c,
  children: l,
  align: u = `end`,
  portalContainerElement: d,
}) {
  let f = (0, $t.useId)(),
    [p, h] = (0, $t.useState)(!1);
  (0, $t.useEffect)(() => {
    i && h(!1);
  }, [i]);
  let g = (0, U.jsx)(o, {
    asChild: !0,
    "aria-describedby": !a && n && c != null ? f : void 0,
    children: (0, U.jsx)(`button`, {
      type: `button`,
      tabIndex: -1,
      "data-toolbar-action": e,
      className: `flex h-full cursor-interaction items-center gap-2 rounded-md px-2 hover:bg-primary-ghost-hover focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset active:bg-primary-ghost-active data-[state=open]:bg-primary-ghost-hover`,
      "aria-label": n ? t : void 0,
      "aria-description": a,
      disabled: i,
      title: a ?? (n ? t : void 0),
      children: (0, U.jsx)(Kt, {
        icon: s,
        hideLabel: n,
        label: t,
        subLabel: c,
        subLabelId: f,
      }),
    }),
  });
  return (0, U.jsxs)(r, {
    open: p && !i,
    onOpenChange: (e) => h(e && !i),
    children: [
      n
        ? (0, U.jsx)(Lt, {
            label: t,
            disabled: p || i,
            className: `inline-flex h-full`,
            children: g,
          })
        : g,
      d
        ? (0, U.jsx)(b, {
            container: d,
            children: (0, U.jsx)(m, {
              "aria-label": t,
              align: u,
              sideOffset: 8,
              className: `pointer-events-auto z-50`,
              children: l,
            }),
          })
        : null,
    ],
  });
}
function Xt() {
  return (0, U.jsx)(`div`, {
    role: `separator`,
    "aria-orientation": `vertical`,
    className: `mx-1 h-3 w-px bg-token-border-default`,
  });
}
function Zt(e) {
  return Array.from(e.querySelectorAll(en));
}
function Qt(e, t = e[0]) {
  for (let n of e) n.tabIndex = n === t ? 0 : -1;
}
var $t, U, en;
function tn() {
  return (tn = e(() => {
    (l(),
      k(),
      ($t = N()),
      Ot(),
      (U = F()),
      (en = `button[data-toolbar-action]:not([disabled])`));
  }))();
}
function nn(e, t, n) {
  return e + (t - n) / 2;
}
function rn(e, t = `top-right`, n = 0) {
  let r = n * gn;
  return e.width === 0 && e.height === 0
    ? { left: e.left, top: e.top + r }
    : {
        left: t.endsWith(`-left`) ? e.left : e.left + e.width,
        top:
          Math.max(13, t.startsWith(`bottom-`) ? e.top + e.height : e.top) + r,
      };
}
function an(e, t) {
  let n = { ...e };
  for (let e of [...t].sort((e, t) => e.top - t.top))
    Math.abs(n.left - e.left) < 26 &&
      Math.abs(n.top - e.top) < 26 &&
      (n.top = e.top + 26);
  return n;
}
function on({
  position: e,
  icon: t,
  color: n,
  draft: r = !1,
  selected: i = !1,
  testId: o,
  title: s,
  onClick: c,
  onMouseEnter: l,
  onMouseLeave: u,
  onFocus: d,
  onBlur: f,
}) {
  let [p, m] = (0, pn.useState)(!1),
    h = c != null || l != null || u != null || d != null || f != null,
    g = a(
      `absolute z-30 flex items-center justify-center border-0 bg-transparent p-0`,
      h ? `pointer-events-auto cursor-pointer` : `pointer-events-none`,
    ),
    _ = {
      color: n ?? St,
      left: e.left,
      top: e.top,
      width: 26,
      height: 26,
      zIndex: i ? 31 : void 0,
      transform: `translate(-50%, -50%)`,
    },
    v = (0, W.jsxs)(`span`, {
      className: `pointer-events-none relative flex size-full origin-bottom-left items-center justify-center transition-transform duration-basic ease-enter-snappy motion-reduce:transition-none`,
      style: { scale: i || p ? gt : 1 },
      children: [
        (0, W.jsx)(ft, {
          appearance: `review`,
          className: `absolute inset-0 size-full`,
        }),
        t != null &&
          (0, W.jsx)(`span`, {
            "aria-hidden": `true`,
            className: `pointer-events-none relative z-10 flex size-4 items-center justify-center text-white`,
            children: t,
          }),
      ],
    });
  return h
    ? (0, W.jsx)(`button`, {
        type: `button`,
        "data-testid": o,
        "data-popcorn-annotation-marker": `true`,
        className: g,
        style: _,
        title: s,
        onClick: c,
        onMouseEnter: () => {
          (m(!0), l?.());
        },
        onMouseLeave: () => {
          (m(!1), u?.());
        },
        onFocus: d,
        onBlur: f,
        children: v,
      })
    : (0, W.jsx)(`div`, {
        "data-testid": o,
        className: g,
        style: _,
        title: s,
        children: v,
      });
}
function sn({
  bounds: e,
  containerElement: t,
  collisionBoundaryElement: r,
  label: i = `Ask ChatGPT`,
  assistantIcon: a,
  onClick: o,
  onShown: s,
  onCommentClick: c,
  placement: l = `bottom-right`,
  shortcutScopeElement: u,
  testId: d = `popcorn-ask-for-edit-button`,
}) {
  let f = (0, pn.useRef)(!1),
    p = (0, pn.useMemo)(
      () =>
        t
          ? {
              contextElement: t,
              getBoundingClientRect: () => {
                let n = st(t, e.left, e.top),
                  r = st(t, e.left + e.width, e.top + e.height);
                return new DOMRect(n.x, n.y, r.x - n.x, r.y - n.y);
              },
            }
          : null,
      [e.height, e.left, e.top, e.width, t],
    ),
    m = r ?? t,
    {
      refs: h,
      x: g,
      y: _,
      strategy: v,
      isPositioned: y,
    } = D({
      placement: cn(l),
      strategy: `absolute`,
      middleware: [
        _e(_n),
        ...(r ? [te({ padding: vn, boundary: r })] : []),
        M({
          padding: vn,
          ...(m ? { boundary: m } : {}),
          ...(r ? { crossAxis: !0 } : {}),
        }),
      ],
      whileElementsMounted: n,
    }),
    b = !t || (y && g != null && _ != null);
  (un({ onClick: o, shortcutScopeElement: u }),
    (0, pn.useEffect)(() => {
      b && !f.current && s != null && ((f.current = !0), s());
    }, [b, s]),
    (0, pn.useEffect)(() => {
      h.setReference(p);
    }, [h, p]));
  let x = dn(),
    S = (e) => {
      (e.preventDefault(), e.stopPropagation());
    },
    C = ln(e, l),
    w = t
      ? g != null && _ != null
        ? {
            fontFamily: hn,
            position: v,
            left: g,
            top: _,
            visibility: b ? void 0 : `hidden`,
          }
        : { ...C, visibility: `hidden` }
      : C,
    T = (0, W.jsxs)(W.Fragment, {
      children: [
        (0, W.jsx)(`span`, {
          className: `h-[18px]`,
          style: { fontFamily: hn },
          children: i,
        }),
        (0, W.jsx)(`span`, {
          "aria-hidden": `true`,
          className: `inline-flex h-[18px] items-center rounded-full bg-token-bg-secondary px-[6px] text-[12px] leading-[18px] font-[500] tracking-[-0.3px] text-token-text-secondary`,
          style: { fontFamily: hn },
          children: x,
        }),
      ],
    });
  return c == null
    ? (0, W.jsx)(`button`, {
        ref: h.setFloating,
        type: `button`,
        "aria-label": i,
        "data-popcorn-ask-for-edit": `true`,
        "data-popcorn-ask-for-edit-placement": l,
        "data-testid": d,
        className: `pointer-events-auto absolute z-40 inline-flex h-6 min-w-max cursor-interaction items-center gap-2 rounded-full border-0 bg-token-main-surface-primary py-[3px] ps-2 pe-[3px] text-[12px] leading-[18px] font-[400] tracking-[-0.3px] whitespace-nowrap text-token-text-primary shadow-[0_8px_18px_-6px_rgba(0,0,0,0.55)] ring-[1px] ring-token-border-light hover:bg-token-bg-secondary`,
        style: w,
        onMouseDown: S,
        onClick: (e) => {
          (S(e), o?.(`ask_codex_button`));
        },
        children: T,
      })
    : o == null
      ? (0, W.jsx)(`div`, {
          ref: h.setFloating,
          "data-testid": `${d}-toolbar`,
          className: `pointer-events-auto absolute z-40`,
          style: w,
          children: (0, W.jsx)(qt, {
            ariaLabel: `Selection actions`,
            children: (0, W.jsx)(Jt, {
              actionId: `add-comment`,
              label: `Add comment`,
              subLabel: (0, W.jsx)(mn, {
                "aria-hidden": `true`,
                className: `size-4 text-token-text-primary`,
              }),
              onMouseDown: S,
              onClick: (e) => {
                (S(e), c());
              },
            }),
          }),
        })
      : (0, W.jsxs)(`div`, {
          ref: h.setFloating,
          role: `toolbar`,
          "aria-label": `Selection actions`,
          "data-testid": `${d}-toolbar`,
          className: `pointer-events-auto absolute z-40 inline-flex h-6 min-w-max items-center gap-[3px] rounded-full border-0 bg-token-main-surface-primary py-[3px] ps-2 pe-[3px] text-[12px] leading-[18px] font-[400] tracking-[-0.3px] whitespace-nowrap text-token-text-primary shadow-[0_8px_18px_-6px_rgba(0,0,0,0.55)] ring-[1px] ring-token-border-light`,
          style: w,
          children: [
            (0, W.jsxs)(`button`, {
              type: `button`,
              "aria-label": i,
              "data-popcorn-ask-for-edit": `true`,
              "data-popcorn-ask-for-edit-placement": l,
              "data-testid": d,
              className: `inline-flex h-[18px] cursor-interaction items-center gap-2 border-0 bg-transparent p-0 text-inherit`,
              onMouseDown: S,
              onClick: (e) => {
                (S(e), o(`ask_codex_button`));
              },
              children: [
                a != null &&
                  (0, W.jsx)(`span`, {
                    "aria-hidden": `true`,
                    className: `inline-flex size-4 items-center`,
                    children: a,
                  }),
                T,
              ],
            }),
            (0, W.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `h-4 w-px bg-token-border-light`,
            }),
            (0, W.jsxs)(`button`, {
              type: `button`,
              "aria-label": `Add comment`,
              "data-testid": `${d}-comment`,
              className: `inline-flex h-[18px] shrink-0 cursor-interaction items-center justify-center gap-1 rounded-full border-0 bg-transparent p-0 text-inherit hover:bg-token-bg-tertiary`,
              onMouseDown: S,
              onClick: (e) => {
                (S(e), c());
              },
              children: [
                (0, W.jsx)(`span`, { children: `Add comment` }),
                (0, W.jsx)(mn, {
                  "aria-hidden": `true`,
                  className: `size-4 opacity-65`,
                }),
              ],
            }),
          ],
        });
}
function cn(e) {
  switch (e) {
    case `bottom-left`:
      return `bottom-start`;
    case `bottom-right`:
      return `bottom-end`;
    case `top-left`:
      return `top-start`;
    case `top-right`:
      return `top-end`;
  }
}
function ln(e, t) {
  switch (t) {
    case `bottom-left`:
      return { fontFamily: hn, left: e.left, top: e.top + e.height + _n };
    case `bottom-right`:
      return {
        fontFamily: hn,
        left: e.left + e.width,
        top: e.top + e.height + _n,
        transform: `translateX(-100%)`,
      };
    case `top-left`:
      return {
        fontFamily: hn,
        left: e.left,
        top: e.top - _n,
        transform: `translateY(-100%)`,
      };
    case `top-right`:
      return {
        fontFamily: hn,
        left: e.left + e.width,
        top: e.top - _n,
        transform: `translate(-100%, -100%)`,
      };
  }
}
function un({ enabled: e = !0, onClick: t, shortcutScopeElement: n }) {
  (0, pn.useEffect)(() => {
    let r = n?.ownerDocument.defaultView;
    if (!e || t == null || r == null || n == null) return;
    let i = (e) => {
      let i = e.target instanceof r.Node && n.contains(e.target),
        a = n.ownerDocument.activeElement,
        o = a instanceof r.Node && n.contains(a);
      e.defaultPrevented ||
        e.repeat ||
        (!e.metaKey && !e.ctrlKey) ||
        e.altKey ||
        e.shiftKey ||
        e.key.toLowerCase() !== `i` ||
        (!i && !o) ||
        (e.preventDefault(), e.stopPropagation(), t(`ask_codex_shortcut`));
    };
    return (
      r.addEventListener(`keydown`, i, !0),
      () => {
        r.removeEventListener(`keydown`, i, !0);
      }
    );
  }, [e, t, n]);
}
function dn() {
  return typeof navigator < `u` && /Win|Linux/.test(navigator.platform)
    ? `Ctrl I`
    : `⌘I`;
}
function fn({
  bounds: e,
  appearance: t,
  borderRadius: n,
  fillOnly: r,
  borderWidthPx: i,
  borderColor: o,
  fillColor: s,
  shadow: c,
  testId: l,
}) {
  return (0, W.jsx)(`div`, {
    "data-testid": l,
    className: a(`pointer-events-none absolute box-border`),
    style: {
      left: e.left,
      top: e.top,
      width: e.width,
      height: e.height,
      ...yt({
        appearance: t,
        fillOnly: r,
        borderWidthPx: i,
        borderColor: o,
        fillColor: s,
        shadow: c,
      }),
      ...(n == null ? void 0 : { borderRadius: n }),
    },
  });
}
var pn, W, mn, hn, gn, _n, vn;
function yn() {
  return (yn = e(() => {
    (pe(),
      O(),
      k(),
      (pn = N()),
      pt(),
      tn(),
      $e(),
      vt(),
      (W = F()),
      (mn = Ue(he)),
      (hn = `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro", "Segoe UI", sans-serif`),
      (gn = 20),
      (_n = 6),
      (vn = 12));
  }))();
}
function bn(e) {
  let [t] = e;
  return t
    ? e.length === 1
      ? `M ${t.x} ${t.y}`
      : e.reduce(
          (e, t, n) =>
            `${e}${n === 0 ? `` : ` `}${n === 0 ? `M` : `L`} ${t.x} ${t.y}`,
          ``,
        )
    : ``;
}
function xn(e) {
  let t = e[0];
  if (!t) return null;
  let n = t.x,
    r = t.x,
    i = t.y,
    a = t.y;
  for (let t of e.slice(1))
    ((n = Math.min(n, t.x)),
      (r = Math.max(r, t.x)),
      (i = Math.min(i, t.y)),
      (a = Math.max(a, t.y)));
  return { left: n, top: i, width: r - n, height: a - i };
}
function Sn(e) {
  return xn(e.flatMap((e) => e.points));
}
function Cn(e, { paddingPx: t = 24, minSizePx: n = 96 } = {}) {
  let r = e.width + t * 2,
    i = e.height + t * 2,
    a = Math.max(n, r),
    o = Math.max(n, i);
  return {
    left: e.left - (a - e.width) / 2,
    top: e.top - (o - e.height) / 2,
    width: a,
    height: o,
  };
}
function wn(e, t) {
  let n = Math.min(t.width, e.width),
    r = Math.min(t.height, e.height);
  return {
    left: Math.min(Math.max(0, e.left), Math.max(0, t.width - n)),
    top: Math.min(Math.max(0, e.top), Math.max(0, t.height - r)),
    width: n,
    height: r,
  };
}
function Tn({
  drawingId: e,
  screenshot: t,
  markerViewportPoint: n,
  viewportSize: r,
}) {
  return {
    localBrowserCommentMetadata: {
      kind: `region`,
      ...(n == null ? {} : { markerViewportPoint: { ...n } }),
      ...(r == null ? {} : { viewportSize: { ...r } }),
    },
    localBrowserScreenshot: { ...t, commentId: e },
  };
}
async function En({
  cropRect: e,
  viewportSize: t,
  baseCanvas: n,
  overlayCanvases: r = [],
  strokes: i,
  projectPoint: a,
  mimeType: o = `image/png`,
}) {
  if (
    typeof OffscreenCanvas > `u` ||
    typeof OffscreenCanvas.prototype.convertToBlob != `function`
  )
    throw Error(
      `Popcorn drawing screenshot export requires OffscreenCanvas support.`,
    );
  let s = n.width / Math.max(1, t.width),
    c = n.height / Math.max(1, t.height),
    l = Math.max(1, Math.round(e.width * s)),
    u = Math.max(1, Math.round(e.height * c)),
    d = new OffscreenCanvas(l, u),
    f = d.getContext(`2d`);
  if (!f) throw Error(`Failed to acquire OffscreenCanvas 2d context.`);
  ((f.imageSmoothingEnabled = !0),
    (f.imageSmoothingQuality = `high`),
    (f.fillStyle = `#ffffff`),
    f.fillRect(0, 0, l, u));
  let p = l / Math.max(1, e.width),
    m = u / Math.max(1, e.height);
  for (let i of [n, ...r])
    !i ||
      i.width <= 0 ||
      i.height <= 0 ||
      f.drawImage(
        i,
        e.left * (i.width / Math.max(1, t.width)),
        e.top * (i.height / Math.max(1, t.height)),
        e.width * (i.width / Math.max(1, t.width)),
        e.height * (i.height / Math.max(1, t.height)),
        0,
        0,
        l,
        u,
      );
  for (let t of i) {
    let n = t.points.map((e) => a(e)).filter((e) => e != null);
    if (n.length !== 0) {
      if (
        (f.save(),
        (f.strokeStyle = t.color),
        (f.fillStyle = t.color),
        (f.lineCap = `round`),
        (f.lineJoin = `round`),
        (f.lineWidth = t.strokeWidth * Math.max(p, m)),
        n.length === 1)
      ) {
        let [r] = n;
        if (!r) {
          f.restore();
          continue;
        }
        (f.beginPath(),
          f.arc(
            (r.x - e.left) * p,
            (r.y - e.top) * m,
            (t.strokeWidth * Math.max(p, m)) / 2,
            0,
            Math.PI * 2,
          ),
          f.fill(),
          f.restore());
        continue;
      }
      (f.beginPath(),
        n.forEach((t, n) => {
          let r = (t.x - e.left) * p,
            i = (t.y - e.top) * m;
          n === 0 ? f.moveTo(r, i) : f.lineTo(r, i);
        }),
        f.stroke(),
        f.restore());
    }
  }
  return {
    blob: await d.convertToBlob({ type: o }),
    width: l,
    height: u,
    mimeType: o,
  };
}
var Dn;
function On() {
  return (On = e(() => {
    Dn = `#111111`;
  }))();
}
function kn(e, t) {
  return e.points.map((e) => t(e)).filter((e) => e != null);
}
function An({ stroke: e, projectPoint: t }) {
  let n = kn(e, t);
  if (n.length === 0) return null;
  if (n.length === 1) {
    let [t] = n;
    return t
      ? (0, Nn.jsx)(`circle`, {
          cx: t.x,
          cy: t.y,
          r: e.strokeWidth / 2,
          fill: e.color,
        })
      : null;
  }
  return (0, Nn.jsx)(`path`, {
    d: bn(n),
    fill: `none`,
    stroke: e.color,
    strokeWidth: e.strokeWidth,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  });
}
function jn({ strokes: e, projectPoint: t, testId: n, clipBounds: r }) {
  let i = `popcorn-drawing-overlay-${(0, Mn.useId)().replace(/[:]/g, ``)}`;
  return e.length === 0
    ? null
    : (0, Nn.jsxs)(`svg`, {
        "data-testid": n,
        className: `pointer-events-none absolute inset-0 z-20 overflow-hidden`,
        width: `100%`,
        height: `100%`,
        children: [
          r
            ? (0, Nn.jsx)(`defs`, {
                children: (0, Nn.jsx)(`clipPath`, {
                  id: i,
                  children: (0, Nn.jsx)(`rect`, {
                    x: r.left,
                    y: r.top,
                    width: r.width,
                    height: r.height,
                  }),
                }),
              })
            : null,
          (0, Nn.jsx)(`g`, {
            clipPath: r ? `url(#${i})` : void 0,
            children: e.map((e, n) =>
              (0, Nn.jsx)(
                An,
                { stroke: e, projectPoint: t },
                `${n}-${e.points.length}`,
              ),
            ),
          }),
        ],
      });
}
var Mn, Nn;
function Pn() {
  return (Pn = e(() => {
    ((Mn = N()), On(), (Nn = F()));
  }))();
}
function Fn(e) {
  return ((In += 1), `${e}-${Date.now().toString(36)}-${In.toString(36)}`);
}
var In;
function Ln() {
  return (Ln = e(() => {
    In = 0;
  }))();
}
function Rn({
  active: e,
  disabled: t = !1,
  onClick: n,
  label: r,
  activeLabel: i = r,
  icon: o,
  testId: s,
}) {
  let c = (0, Hn.useRef)(null),
    [l, u] = (0, Hn.useState)(!1),
    [d, f] = (0, Hn.useState)(!1);
  (0, Hn.useEffect)(() => {
    if (e) return;
    (u(!1), f(!1));
    let t = c.current;
    typeof document < `u` &&
      t != null &&
      t === document.activeElement &&
      t.blur();
  }, [e]);
  let p = d && !l ? 15 : 10,
    m = `color-mix(in srgb, var(--color-token-bg-primary) ${100 - p}%, var(--color-token-charts-blue, #339cff) ${p}%)`,
    h = e && i != null ? i : r;
  return (0, Un.jsx)(`button`, {
    ref: c,
    type: `button`,
    "data-testid": s,
    "aria-label": h,
    "aria-pressed": e,
    disabled: t,
    className: a(
      `ease-basic inline-flex h-token-button-composer min-w-8 appearance-none items-center overflow-hidden rounded-lg border border-transparent text-base leading-[18px] outline-none transition-[max-width,padding-inline,background-color,background-size,border-color,color] duration-relaxed [will-change:max-width,background-size] motion-reduce:transition-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:shadow-none`,
      `disabled:cursor-not-allowed disabled:opacity-100`,
      e ? `max-w-40 justify-start px-2.5` : `max-w-8 justify-center px-0`,
      e
        ? `border-token-charts-blue/40`
        : `bg-transparent text-token-text-tertiary hover:bg-token-list-hover-background`,
    ),
    style: e
      ? {
          backgroundColor: m,
          color: `var(--color-text-tip, var(--color-token-text-link-foreground, #339cff))`,
        }
      : void 0,
    onClick: () => {
      (u(!e), n());
    },
    onPointerEnter: () => {
      f(!0);
    },
    onPointerLeave: () => {
      (f(!1), u(!1));
    },
    children: (0, Un.jsxs)(`span`, {
      className: a(
        `flex min-w-0 items-center`,
        e ? `justify-start` : `w-full justify-center`,
      ),
      children: [
        o({
          className: a(
            `icon-sm shrink-0 transition-transform duration-relaxed ease-basic motion-reduce:transition-none`,
            e ? `-translate-x-0.5` : `translate-x-0`,
          ),
        }),
        (0, Un.jsx)(`span`, {
          className: a(
            `ease-basic min-w-0 overflow-hidden whitespace-nowrap text-sm transition-[max-width,opacity,margin-inline-start] duration-relaxed motion-reduce:transition-none`,
            e ? `ms-1.5 max-w-32 opacity-100` : `ms-0 max-w-0 opacity-0`,
          ),
          children: h,
        }),
      ],
    }),
  });
}
function zn({
  active: e,
  disabled: t = !1,
  onClick: n,
  testId: r = `popcorn-annotation-button`,
}) {
  return (0, Un.jsx)(Rn, {
    active: e,
    activeLabel: `Annotating`,
    disabled: t,
    onClick: n,
    label: `Annotation`,
    icon: Ze,
    testId: r,
  });
}
function Bn({
  active: e,
  disabled: t = !1,
  onClick: n,
  testId: r = `popcorn-presentation-comments-button`,
}) {
  return (0, Un.jsx)(`button`, {
    type: `button`,
    "aria-label": `Comments`,
    "aria-expanded": e,
    "data-testid": r,
    disabled: t,
    onClick: n,
    className: `enabled:hover:bg-token-list-hover-background enabled:hover:text-token-text-primary text-token-text-tertiary inline-flex size-8 items-center justify-center rounded-md border border-transparent transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-token-focus-border disabled:cursor-not-allowed disabled:opacity-40`,
    children: (0, Un.jsx)(Ke, { className: `icon-sm` }),
  });
}
function Vn({
  active: e,
  disabled: t = !1,
  onClick: n,
  testId: r = `popcorn-drawing-button`,
}) {
  return (0, Un.jsx)(Rn, {
    active: e,
    disabled: t,
    onClick: n,
    label: `Drawing`,
    icon: Ye,
    testId: r,
  });
}
var Hn, Un;
function Wn() {
  return (Wn = e(() => {
    (k(), (Hn = N()), ze(), (Un = F()));
  }))();
}
function Gn({
  text: e,
  hasMultipleBlocks: t,
  measureElement: n,
  surfaceElement: r,
}) {
  let i = e.trim();
  if (i.length === 0) return !1;
  if (t) return !0;
  let a = Kn(r),
    o = qn(e, n);
  return a == null || o == null ? i.length >= Sr : o + Cr > a;
}
function Kn(e) {
  if (e == null) return null;
  let t = e.getBoundingClientRect();
  if (t.width === 0) return null;
  let n =
    e.querySelector(`[data-browser-comment-submit]`)?.getBoundingClientRect()
      .width ?? vr;
  return t.width - br - xr - n - yr;
}
function qn(e, t) {
  return t == null
    ? null
    : ((t.textContent = e), t.getBoundingClientRect().width);
}
function Jn(e) {
  return Math.max(1, e.split(/\r\n|\r|\n/).length);
}
function Yn(e) {
  if (e == null) return;
  let t = e.ownerDocument;
  (Xn(t), e.classList.remove(wr));
  let n = t.defaultView;
  if (n == null) {
    e.classList.add(wr);
    return;
  }
  let r = Dr.get(e);
  r != null && n.cancelAnimationFrame(r);
  let i = n.requestAnimationFrame(() => {
    (Dr.delete(e), e.classList.add(wr));
  });
  Dr.set(e, i);
}
function Xn(e) {
  if (e.getElementById(Tr) != null) return;
  let t = e.createElement(`style`);
  ((t.id = Tr), (t.textContent = Er), e.head.appendChild(t));
}
var G,
  Zn,
  K,
  Qn,
  $n,
  er,
  tr,
  nr,
  rr,
  ir,
  ar,
  or,
  sr,
  cr,
  lr,
  ur,
  dr,
  fr,
  pr,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  br,
  xr,
  Sr,
  Cr,
  wr,
  Tr,
  Er,
  Dr,
  Or;
function kr() {
  return (kr = e(() => {
    (pe(),
      k(),
      (G = N()),
      (Zn = w()),
      ze(),
      yn(),
      (K = F()),
      (Qn = 294),
      ($n = 336),
      (er = 320),
      (tr = 138),
      (nr = 12),
      (rr = 12),
      (ir = 4),
      (ar = 112),
      (or = 44),
      (sr = 24),
      (cr = 20),
      (lr = 72),
      (ur = a(
        `text-token-dropdown-foreground placeholder:text-token-description-foreground min-h-0 w-full resize-none border-0 bg-transparent p-0 font-sans leading-normal outline-none`,
        `appearance-none shadow-none [text-decoration:none]`,
        `focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 focus:border-transparent focus-visible:border-transparent`,
        `[outline:none] [box-shadow:none] [-webkit-appearance:none]`,
        `!min-h-0 max-h-full flex-1 overflow-y-auto text-[length:var(--codex-chat-font-size,13px)] leading-6`,
      )),
      (dr = {
        "--codex-chat-font-size": `13px`,
        fontSize: `var(--codex-chat-font-size, 13px)`,
      }),
      (fr = {
        "--codex-chat-font-size": `14px`,
        fontSize: `var(--codex-chat-font-size, 14px)`,
      }),
      (pr = `pointer-events-none absolute inset-x-0 top-0 flex flex-col overflow-visible bg-transparent`),
      (mr = `pointer-events-auto relative w-full overflow-hidden bg-token-dropdown-background transition-[height] duration-150 ease-out motion-reduce:transition-none [background-color:var(--color-token-dropdown-background,var(--color-token-main-surface-primary,white))]`),
      (hr = `absolute left-4 min-w-0 overflow-hidden transition-[width,top,bottom] duration-150 ease-out motion-reduce:transition-none`),
      (gr = `absolute right-3 bottom-2 left-2 flex origin-bottom-left items-center transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none`),
      (_r = `pointer-events-none absolute top-0 left-0 whitespace-pre text-[length:var(--codex-chat-font-size,13px)] leading-5 font-sans opacity-0`),
      (vr = 28),
      (yr = 8),
      (br = 16),
      (xr = 8),
      (Sr = 40),
      (Cr = 12),
      (wr = `browser-comment-popup-shake`),
      (Tr = `popcorn-annotation-editor-shake-style`),
      (Er = `
@keyframes browser-comment-popup-shake {
  0%,
  100% {
    transform: translateX(0) rotate(0deg);
  }
  12% {
    transform: translateX(6px) rotate(0.75deg);
  }
  26% {
    transform: translateX(-12px) rotate(-1.5deg);
  }
  40% {
    transform: translateX(16px) rotate(2deg);
  }
  54% {
    transform: translateX(-16px) rotate(-2deg);
  }
  68% {
    transform: translateX(12px) rotate(1.5deg);
  }
  82% {
    transform: translateX(-6px) rotate(-0.75deg);
  }
}

.browser-comment-popup-shake {
  animation: browser-comment-popup-shake 900ms linear both;
}

@media (prefers-reduced-motion: reduce) {
  .browser-comment-popup-shake {
    animation: none;
  }
}
`),
      (Dr = new WeakMap()),
      (Or = (0, G.forwardRef)(function (
        {
          anchorBounds: e,
          containerElement: t,
          collisionBoundaryElement: r = null,
          portalContainerElement: i = null,
          value: o,
          onChange: s,
          onCancel: c,
          onSubmit: l,
          mode: u = `create`,
          allowDirectSubmitOnEdit: d = !1,
          defaultCreateSubmitMode: f = `direct`,
          savedSubmitDisabled: p = !1,
          dictationControls: m,
          placeholder: h = `Describe a change or ask a question`,
          isComment: g = !1,
          commentComposer: _,
          nativeFileCommentLabel: v,
          onDelete: y,
          placement: b,
          onDictationBusyChange: x,
          testId: S = `popcorn-annotation-editor`,
        },
        C,
      ) {
        let w = (0, G.useRef)(null),
          T = (0, G.useRef)(null),
          E = (0, G.useRef)(null),
          O = (0, G.useRef)(null),
          [k, A] = (0, G.useState)(!1),
          [j, ee] = (0, G.useState)(!1),
          N = u === `edit`,
          P = !N && _ != null,
          F = !N && g,
          I = P || F,
          L = o.trim().length > 0,
          R = I && (L || F),
          ne = R ? cr : sr,
          z = I && e != null && (e.width > 0 || e.height > 0),
          B = f === `direct` ? `saved` : `direct`,
          V = j ? B : f,
          re = V === `direct`,
          ie = p && !N && !F,
          ae = !L || (ie && !re),
          oe = (...e) => {
            (ie && e[0] === `saved`) || l(...e);
          },
          se = r ?? i ?? t,
          ce = (0, G.useMemo)(() => (e ? rn(e, b) : null), [e, b]),
          le = b?.endsWith(`-left`) ?? !1,
          ue = (0, G.useMemo)(
            () =>
              !ce || !t
                ? null
                : z && e
                  ? {
                      contextElement: t,
                      getBoundingClientRect: () => {
                        let n = st(t, e.left, e.top),
                          r = st(t, e.left + e.width, e.top + e.height);
                        return new DOMRect(n.x, n.y, r.x - n.x, r.y - n.y);
                      },
                    }
                  : {
                      contextElement: t,
                      getBoundingClientRect: () => {
                        let e = st(t, ce.left, ce.top - or / 2),
                          n = st(t, ce.left, ce.top + or / 2);
                        return new DOMRect(e.x, e.y, 0, n.y - e.y);
                      },
                    },
            [e, t, ce, z],
          ),
          H = { fallbackPlacements: [`left-start`], placement: `right-start` };
        (le &&
          ((H.fallbackPlacements = [`right-start`]),
          (H.placement = `left-start`)),
          z &&
            ((H.fallbackPlacements = [`top-end`]),
            (H.placement = `bottom-end`)));
        let {
            refs: de,
            x: fe,
            y: pe,
            strategy: me,
            update: he,
          } = D({
            placement: H.placement,
            strategy: `absolute`,
            middleware: [
              _e(I ? rr : 20),
              te({
                fallbackPlacements: H.fallbackPlacements,
                padding: nr,
                ...(se ? { boundary: se } : {}),
              }),
              M({ padding: nr, ...(se ? { boundary: se } : {}) }),
              ge({
                padding: nr,
                ...(se ? { boundary: se } : {}),
                apply({ availableWidth: e, elements: t }) {
                  t.floating.style.maxWidth = `${Math.max(0, e)}px`;
                },
              }),
            ],
            whileElementsMounted: n,
          }),
          ve = F ? tr : ar,
          ye = k || R ? ve : or,
          be = { top: pe ?? void 0 };
        pe != null &&
          !z &&
          (be.top = b == null ? pe + (ve - ye) / 2 + ir : nn(pe, or, ye));
        let xe = (0, G.useCallback)(
          (e) => {
            if (((w.current = e), de.setFloating(e), typeof C == `function`)) {
              C(e);
              return;
            }
            C && (C.current = e);
          },
          [C, de],
        );
        if (
          ((0, G.useEffect)(() => {
            e && T.current?.focus();
          }, [e]),
          (0, G.useEffect)(() => {
            let e = P ? w.current : T.current;
            if (e == null) return;
            let t = (e) => {
              e.stopPropagation();
            };
            return (
              e.addEventListener(`wheel`, t, { passive: !0 }),
              () => {
                e.removeEventListener(`wheel`, t);
              }
            );
          }, [e, P]),
          (0, G.useLayoutEffect)(() => {
            let e = T.current;
            if (!e) return;
            let t = Jn(o),
              n =
                N ||
                Gn({
                  text: o,
                  hasMultipleBlocks: t > 1,
                  measureElement: O.current,
                  surfaceElement: E.current,
                });
            if (n !== k) {
              A(n);
              return;
            }
            if (n) {
              ((e.style.height = `0px`),
                (e.style.height = `${Math.min(Math.max(e.scrollHeight, t * ne), lr)}px`));
              return;
            }
            e.style.height = `${ne}px`;
          }, [N, k, ne, o]),
          (0, G.useEffect)(() => {
            de.setReference(ue);
          }, [de, ue]),
          (0, G.useEffect)(() => {
            if (I) return;
            let e = (e) => {
                ee(e.metaKey || e.ctrlKey);
              },
              t = () => {
                ee(!1);
              };
            return (
              window.addEventListener(`keydown`, e, !0),
              window.addEventListener(`keyup`, e, !0),
              window.addEventListener(`blur`, t),
              () => {
                (window.removeEventListener(`keydown`, e, !0),
                  window.removeEventListener(`keyup`, e, !0),
                  window.removeEventListener(`blur`, t));
              }
            );
          }, [I]),
          (0, G.useEffect)(() => {
            e && he?.();
          }, [e?.height, e?.left, e?.top, e?.width, o, k, he]),
          !e)
        )
          return null;
        if (P) {
          let e = (0, K.jsx)(`div`, {
            ref: xe,
            "data-testid": S,
            "data-popcorn-annotation-editor-placement": b,
            className: `pointer-events-auto z-40`,
            style: { position: me, left: fe ?? 0, top: pe ?? 0, width: $n },
            onMouseDown: (e) => e.stopPropagation(),
            children: _,
          });
          return i == null ? e : (0, Zn.createPortal)(e, i);
        }
        let Se = (e) => {
            let t = e?.isBusy ?? !1,
              n = e?.isDictating ?? !1,
              r = e?.dictationButton ?? null,
              i = e?.recordingOverlay ?? null,
              l = !I && !n && r != null && (k || !L),
              u = !I && !t && (k || L || r == null),
              p = (k && (N || r != null)) || R,
              m = p ? `top-2 bottom-11` : `top-2 bottom-2`,
              g = p ? br : 44;
            return (0, K.jsx)(`div`, {
              ref: xe,
              "data-testid": S,
              "data-popcorn-annotation-editor-placement": b,
              className: `pointer-events-auto z-40`,
              style: {
                position: me,
                left: fe ?? 0,
                top: be.top ?? 0,
                width: F ? er : I ? $n : Qn,
              },
              onMouseDown: (e) => {
                e.stopPropagation();
              },
              children: (0, K.jsx)(`form`, {
                className: a(
                  `pointer-events-none relative w-full overflow-visible bg-transparent text-token-foreground`,
                  F ? `h-[138px]` : `h-[112px]`,
                ),
                style: R ? fr : dr,
                onSubmit: (e) => {
                  (e.preventDefault(),
                    !t && L && oe(N ? `saved` : F ? `direct` : V, `button`));
                },
                children: (0, K.jsx)(`div`, {
                  className: pr,
                  style: { height: ve },
                  children: (0, K.jsxs)(`div`, {
                    ref: E,
                    "data-browser-comment-editor-surface": !0,
                    className: a(
                      mr,
                      F
                        ? `@container rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.15)] ring-1 ring-token-border-light backdrop-blur-[16px]`
                        : R
                          ? `@container rounded-[14px] shadow-md ring-1 ring-token-border-light backdrop-blur-[24px]`
                          : `rounded-[22px] shadow-md ring-1 ring-token-border-light`,
                    ),
                    style: {
                      height: ye,
                      backgroundColor: F
                        ? `color-mix(in srgb, var(--color-token-dropdown-background, var(--color-token-main-surface-primary, white)) 85%, transparent)`
                        : `var(--color-token-dropdown-background, var(--color-token-main-surface-primary, white))`,
                    },
                    children: [
                      F &&
                        v != null &&
                        (0, K.jsxs)(`div`, {
                          className: `absolute inset-x-2 top-2 flex h-[26px] items-center gap-2 rounded-md bg-artifact-powerpoint-surface px-2 py-1.5 text-xs leading-[14px] font-normal tracking-[-0.15px] text-artifact-powerpoint-foreground`,
                          "data-testid": `${S}-native-file-label`,
                          children: [
                            (0, K.jsx)(We, {
                              "aria-hidden": !0,
                              className: `size-3.5`,
                            }),
                            (0, K.jsx)(`span`, { children: v }),
                          ],
                        }),
                      (0, K.jsx)(`div`, {
                        className: a(
                          hr,
                          n && `invisible`,
                          F && v != null
                            ? `top-11 right-[14px] bottom-[43px] left-[14px]`
                            : R
                              ? `top-[13px] right-[14px] bottom-[43px] left-[14px]`
                              : b == null
                                ? p
                                  ? `top-2 bottom-11 w-[calc(100%-32px)]`
                                  : `top-2 bottom-2 w-[calc(100%-60px)]`
                                : m,
                        ),
                        style: b == null || R ? void 0 : { left: br, right: g },
                        children: (0, K.jsx)(`div`, {
                          className: a(
                            `h-full min-h-0 translate-y-0.5`,
                            I && `flex items-start gap-1`,
                          ),
                          children: (0, K.jsx)(`textarea`, {
                            ref: T,
                            inert: t,
                            value: o,
                            onChange: (e) => s(e.target.value),
                            onKeyDown: (e) => {
                              if (t) {
                                (e.preventDefault(), e.stopPropagation());
                                return;
                              }
                              if (e.key === `Escape`) {
                                (e.preventDefault(), e.stopPropagation(), c());
                                return;
                              }
                              if (
                                e.key === `Enter` &&
                                !e.altKey &&
                                !e.shiftKey &&
                                !e.nativeEvent.isComposing &&
                                L
                              ) {
                                if (
                                  (e.preventDefault(), e.stopPropagation(), N)
                                ) {
                                  oe(
                                    d && (e.metaKey || e.ctrlKey)
                                      ? `direct`
                                      : `saved`,
                                    `keyboard`,
                                  );
                                  return;
                                }
                                if (F) {
                                  oe(`direct`, `keyboard`);
                                  return;
                                }
                                if (e.metaKey || e.ctrlKey) {
                                  oe(B, `keyboard`);
                                  return;
                                }
                                oe(f, `keyboard`);
                              }
                            },
                            placeholder: h,
                            rows: 1,
                            className: a(
                              ur,
                              !k && `!overflow-hidden whitespace-nowrap`,
                            ),
                            style: {
                              fontSize: `var(--codex-chat-font-size, 13px)`,
                              lineHeight: `${ne}px`,
                              appearance: `none`,
                              WebkitAppearance: `none`,
                              outline: `none`,
                              boxShadow: `none`,
                              border: `0 none transparent`,
                              borderImage: `none`,
                              backgroundColor: `transparent`,
                              backgroundImage: `none`,
                            },
                          }),
                        }),
                      }),
                      (0, K.jsx)(`span`, {
                        ref: O,
                        "aria-hidden": `true`,
                        className: _r,
                        style: {
                          fontSize: `var(--codex-chat-font-size, 13px)`,
                          lineHeight: `${sr}px`,
                        },
                        children: o,
                      }),
                      N
                        ? (0, K.jsxs)(`div`, {
                            "aria-hidden": !k || n,
                            className: a(
                              gr,
                              `justify-between`,
                              k && !n
                                ? `scale-100 opacity-100`
                                : `pointer-events-none scale-95 opacity-0`,
                            ),
                            children: [
                              t
                                ? null
                                : (0, K.jsx)(`button`, {
                                    type: `button`,
                                    "aria-label": `Delete annotation`,
                                    className: `inline-flex h-8 w-8 items-center justify-center rounded-full text-token-text-secondary hover:bg-token-bg-tertiary hover:text-token-text-primary`,
                                    onClick: y,
                                    children: (0, K.jsx)(Re, {
                                      className: `size-4`,
                                    }),
                                  }),
                              (0, K.jsxs)(`div`, {
                                className: `flex items-center gap-1.5`,
                                children: [
                                  l ? r : null,
                                  t
                                    ? null
                                    : (0, K.jsxs)(K.Fragment, {
                                        children: [
                                          (0, K.jsx)(`button`, {
                                            type: `button`,
                                            tabIndex: k ? void 0 : -1,
                                            className: `inline-flex h-8 items-center rounded-full border border-token-border-light bg-token-main-surface-primary px-3 text-[length:var(--codex-chat-font-size,13px)] font-medium text-token-text-primary hover:bg-token-bg-tertiary`,
                                            style: {
                                              fontSize: `var(--codex-chat-font-size, 13px)`,
                                              lineHeight: `20px`,
                                            },
                                            onClick: c,
                                            children: `Cancel`,
                                          }),
                                          (0, K.jsx)(`button`, {
                                            type: `submit`,
                                            disabled: !L,
                                            className: a(
                                              `inline-flex h-8 items-center rounded-full px-3 text-[length:var(--codex-chat-font-size,13px)] font-medium transition-colors`,
                                              L
                                                ? `bg-token-text-primary text-token-main-surface-primary hover:opacity-90`
                                                : `bg-token-bg-tertiary text-token-text-tertiary cursor-not-allowed`,
                                            ),
                                            style: {
                                              fontSize: `var(--codex-chat-font-size, 13px)`,
                                              lineHeight: `20px`,
                                            },
                                            children: `Save`,
                                          }),
                                        ],
                                      }),
                                ],
                              }),
                            ],
                          })
                        : null,
                      !N &&
                        !I &&
                        (0, K.jsxs)(`div`, {
                          className: `absolute right-2 bottom-2 flex items-center gap-2`,
                          children: [
                            l ? r : null,
                            u
                              ? (0, K.jsx)(`button`, {
                                  "aria-label": `Comment`,
                                  "data-browser-comment-submit": !0,
                                  type: `button`,
                                  disabled: ae,
                                  className: a(
                                    `inline-flex size-7 items-center justify-center rounded-full transition-colors`,
                                    ae
                                      ? `bg-token-bg-tertiary text-token-text-tertiary cursor-not-allowed`
                                      : `bg-token-text-primary text-token-main-surface-primary hover:opacity-90`,
                                  ),
                                  onMouseDown: (e) => {
                                    e.preventDefault();
                                  },
                                  onClick: () => {
                                    L && oe(V, `button`);
                                  },
                                  children: re
                                    ? (0, K.jsx)(Je, { className: `size-4` })
                                    : (0, K.jsx)(Qe, { className: `size-4` }),
                                })
                              : null,
                          ],
                        }),
                      R &&
                        !t &&
                        (0, K.jsx)(`div`, {
                          className: `absolute inset-x-0 bottom-0 flex h-[43px] items-center justify-end gap-3 px-2 py-1.5`,
                          children: (0, K.jsxs)(`button`, {
                            type: `button`,
                            disabled: !L,
                            className: `inline-flex h-7 shrink-0 items-center gap-2 rounded-md bg-[var(--color-background-success-solid,#008635)] py-[3px] ps-2 pe-1.5 text-[13px] font-medium text-[color:var(--color-text-success-solid,white)] hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40`,
                            onClick: () => {
                              oe(`direct`, `button`);
                            },
                            children: [
                              `Send`,
                              (0, K.jsx)(`span`, {
                                "aria-hidden": `true`,
                                className: `text-white/75 [@container_(max-width:319px)]:hidden`,
                                children: `⏎`,
                              }),
                            ],
                          }),
                        }),
                      i,
                    ],
                  }),
                }),
              }),
            });
          },
          Ce = m,
          we =
            Ce == null
              ? Se(null)
              : (0, K.jsx)(Ce, {
                  value: o,
                  onChange: s,
                  onBusyChange: x,
                  onSubmit: (e) => {
                    oe(N ? `saved` : F ? `direct` : f, `dictation`, e);
                  },
                  tooltipPortalContainer: i,
                  children: Se,
                });
        return i ? (0, Zn.createPortal)(we, i) : we;
      })));
  }))();
}
function Ar(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function jr(e) {
  let t = Math.min(Ir, Math.max(1, e.boundary.width - 32)),
    n = Math.min(e.previewWidth && e.previewWidth > 0 ? e.previewWidth : t, t),
    r = e.boundary.left + Lr,
    i = e.boundary.top + Lr,
    a = e.boundary.top + e.boundary.height - Lr,
    o = Ar(
      e.markerPoint.left - n / 2,
      r,
      Math.max(r, e.boundary.left + e.boundary.width - n - Lr),
    ),
    s = e.markerPoint.top - 25 - Fr;
  if (s >= i && s + Fr <= a) return { left: o, top: s, maxWidth: t };
  let c = e.markerPoint.top + 25;
  return c >= i && c + Fr <= a
    ? { left: o, top: c, maxWidth: t }
    : { left: o, top: Ar(s, i, Math.max(i, a - Fr)), maxWidth: t };
}
function Mr({
  body: e,
  markerPosition: t,
  containerElement: r,
  collisionBoundaryElement: i = null,
  testId: a = `popcorn-annotation-preview`,
}) {
  let o = (0, Nr.useRef)(null),
    [s, c] = (0, Nr.useState)(null),
    [l, u] = (0, Nr.useState)(null);
  if (
    ((0, Nr.useLayoutEffect)(() => {
      let e = o.current;
      if (!e || !r || !i) return;
      let t = () => {
          let e = i.getBoundingClientRect(),
            t = tt(r, e.left, e.top),
            n = tt(r, e.right, e.bottom),
            a = { left: t.x, top: t.y, width: n.x - t.x, height: n.y - t.y };
          u((e) =>
            e?.left === a.left &&
            e.top === a.top &&
            e.width === a.width &&
            e.height === a.height
              ? e
              : a,
          );
        },
        a = n(r, e, t),
        s = typeof ResizeObserver > `u` ? null : new ResizeObserver(t);
      return (
        s?.observe(i),
        () => {
          (a(), s?.disconnect());
        }
      );
    }, [r, i]),
    (0, Nr.useLayoutEffect)(() => {
      let e = o.current;
      if (!e) return;
      let t = Math.ceil(e.getBoundingClientRect().width);
      c((e) => (e === t ? e : t));
    }, [e, t.left, t.top, l?.width]),
    !r)
  )
    return null;
  let d = jr({
    markerPoint: t,
    boundary:
      i != null && l != null
        ? l
        : { left: 0, top: 0, width: r.clientWidth, height: r.clientHeight },
    previewWidth: s ?? void 0,
  });
  return (0, Pr.jsx)(`div`, {
    ref: o,
    "data-testid": a,
    className: `pointer-events-none absolute z-40 flex select-none items-center overflow-hidden rounded-lg border px-2 py-1 text-sm shadow-lg`,
    style: {
      ...d,
      backgroundColor: Rr,
      borderColor: Br,
      color: zr,
      height: Fr,
      width: `fit-content`,
      backdropFilter: `blur(8px)`,
      WebkitBackdropFilter: `blur(8px)`,
    },
    children: (0, Pr.jsx)(`div`, {
      className: `min-w-0 overflow-hidden text-ellipsis whitespace-nowrap leading-5 text-inherit`,
      children: e.replace(/\s+/g, ` `).trim(),
    }),
  });
}
var Nr, Pr, Fr, Ir, Lr, Rr, zr, Br;
function Vr() {
  return (Vr = e(() => {
    (pe(),
      (Nr = N()),
      (Pr = F()),
      (Fr = 32),
      (Ir = 294),
      (Lr = 16),
      (Rr = `var(--color-token-dropdown-background, var(--color-token-main-surface-primary, white))`),
      (zr = `var(--color-token-foreground, var(--color-token-text-primary, rgb(38, 38, 38)))`),
      (Br = `var(--color-token-border-default, var(--color-token-border-light, rgba(13, 13, 13, 0.08)))`));
  }))();
}
function Hr(e, t) {
  return t != null && e.artifactKind !== t
    ? !1
    : e.artifactKind === `workbook`
      ? e.target.type === `workbook-range` ||
        e.target.type === `workbook-floating-element`
      : e.target.type === `presentation-element-selection` ||
        e.target.type === `presentation-region`;
}
function Ur(e, t) {
  let n = [];
  for (let r of e ?? [])
    Hr(r, t) &&
      n.push({
        annotationId: r.annotationId,
        artifactKind: r.artifactKind,
        body: r.body,
        label: r.label,
        target: r.target,
      });
  return n;
}
function Wr(e, t) {
  let n = t?.artifactKey,
    r = t?.artifactKind,
    i = t?.initialAnnotations,
    a = (0, Gr.useRef)(t?.canReplaceSource);
  a.current = t?.canReplaceSource;
  let o = t?.onFocusAnnotation,
    s = t?.onDismissAnnotation,
    c = t?.onDismissAllAnnotations,
    [l, u] = (0, Gr.useState)(n),
    [d, f] = (0, Gr.useState)(() => Ur(i, r)),
    p = (0, Gr.useRef)(null);
  l !== n && ((p.current = null), u(n), f(Ur(i, r)));
  let m = (0, Gr.useRef)(d);
  m.current = d;
  let h = (0, Gr.useCallback)(
      (e, t = !1) => {
        let n = m.current.find((t) => t.annotationId === e);
        return n == null || o == null || !o(n, t, m.current)
          ? !1
          : ((p.current = e), !0);
      },
      [o],
    ),
    g = (0, Gr.useCallback)(
      (e, t) => {
        let n = _t(t, p.current, e);
        return n != null && h(n, !0);
      },
      [h],
    ),
    _ = (0, Gr.useCallback)(
      (e) => {
        (p.current === e && (p.current = null),
          f((t) => t.filter((t) => t.annotationId !== e)),
          s?.(e));
      },
      [s],
    ),
    v = (0, Gr.useCallback)(() => {
      ((p.current = null), f([]), c?.());
    }, [c]),
    y = (0, Gr.useCallback)((e) => {
      f((t) => [...t, e]);
    }, []),
    b = (0, Gr.useCallback)((e, t) => {
      f((n) => n.map((n) => (n.annotationId === e ? { ...n, ...t } : n)));
    }, []);
  return (
    (0, Gr.useEffect)(() => {
      if (!e) return;
      let t = {
        canReplaceSource: () => a.current?.() ?? !1,
        focusAnnotation: h,
        navigateAnnotation: g,
        dismissAnnotation: _,
        dismissAllAnnotations: v,
      };
      return (
        (e.current = t),
        () => {
          e.current === t && (e.current = null);
        }
      );
    }, [v, _, h, g, e]),
    {
      annotations: d,
      addPendingAnnotation: y,
      updatePendingAnnotation: b,
      focusAnnotation: h,
      dismissAnnotation: _,
      dismissAllAnnotations: v,
    }
  );
}
var Gr;
function Kr() {
  return (Kr = e(() => {
    Gr = N();
  }))();
}
function qr(e) {
  let [t, n] = (0, Jr.useState)([]),
    r = (0, Jr.useCallback)((e) => {
      n((t) => t.filter((t) => t.drawingId !== e));
    }, []),
    i = (0, Jr.useCallback)(() => {
      n([]);
    }, []),
    a = (0, Jr.useCallback)((e) => {
      n((t) => [
        ...t,
        {
          drawingId: e.drawingId,
          artifactKind: e.artifactKind,
          label: e.label,
          target: e.target,
          strokes: e.strokes,
        },
      ]);
    }, []);
  return (
    (0, Jr.useEffect)(() => {
      if (!e) return;
      let t = { dismissDrawing: r, dismissAllDrawings: i };
      return (
        (e.current = t),
        () => {
          e.current === t && (e.current = null);
        }
      );
    }, [i, r, e]),
    {
      drawings: t,
      addPendingDrawing: a,
      dismissDrawing: r,
      dismissAllDrawings: i,
    }
  );
}
var Jr;
function Yr() {
  return (Yr = e(() => {
    Jr = N();
  }))();
}
function Xr(e, t, n) {
  let r = e.slice();
  return (r.splice(n < 0 ? r.length + n : n, 0, r.splice(t, 1)[0]), r);
}
function Zr(e, t) {
  return e.reduce((e, n, r) => {
    let i = t.get(n);
    return (i && (e[r] = i), e);
  }, Array(e.length));
}
function Qr(e) {
  return e !== null && e >= 0;
}
function $r(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function ei(e) {
  return typeof e == `boolean` ? { draggable: e, droppable: e } : e;
}
function ti(e, t, n) {
  let r = e[t],
    i = e[t - 1],
    a = e[t + 1];
  return !r || (!i && !a)
    ? 0
    : n < t
      ? i
        ? r.left - (i.left + i.width)
        : a.left - (r.left + r.width)
      : a
        ? a.left - (r.left + r.width)
        : r.left - (i.left + i.width);
}
function ni(e) {
  let { children: t, id: n, items: r, strategy: i = ci, disabled: a = !1 } = e,
    {
      active: o,
      dragOverlay: s,
      droppableRects: c,
      over: l,
      measureDroppableContainers: u,
    } = De(),
    d = Ce(li, n),
    f = s.rect !== null,
    p = (0, q.useMemo)(
      () => r.map((e) => (typeof e == `object` && `id` in e ? e.id : e)),
      [r],
    ),
    m = o != null,
    h = o ? p.indexOf(o.id) : -1,
    g = l ? p.indexOf(l.id) : -1,
    _ = (0, q.useRef)(p),
    v = !$r(p, _.current),
    y = (g !== -1 && h === -1) || v,
    b = ei(a);
  (je(() => {
    v && m && u(p);
  }, [v, p, m, u]),
    (0, q.useEffect)(() => {
      _.current = p;
    }, [p]));
  let x = (0, q.useMemo)(
    () => ({
      activeIndex: h,
      containerId: d,
      disabled: b,
      disableTransforms: y,
      items: p,
      overIndex: g,
      useDragOverlay: f,
      sortedRects: Zr(p, c),
      strategy: i,
    }),
    [h, d, b.draggable, b.droppable, y, p, g, c, f, i],
  );
  return q.createElement(ui.Provider, { value: x }, t);
}
function ri(e) {
  let { disabled: t, index: n, node: r, rect: i } = e,
    [a, o] = (0, q.useState)(null),
    s = (0, q.useRef)(n);
  return (
    je(() => {
      if (!t && n !== s.current && r.current) {
        let e = i.current;
        if (e) {
          let t = we(r.current, { ignoreTransform: !0 }),
            n = {
              x: e.left - t.left,
              y: e.top - t.top,
              scaleX: e.width / t.width,
              scaleY: e.height / t.height,
            };
          (n.x || n.y) && o(n);
        }
      }
      n !== s.current && (s.current = n);
    }, [t, n, r, i]),
    (0, q.useEffect)(() => {
      a && o(null);
    }, [a]),
    a
  );
}
function ii(e) {
  let {
      animateLayoutChanges: t = fi,
      attributes: n,
      disabled: r,
      data: i,
      getNewIndex: a = di,
      id: o,
      strategy: s,
      resizeObserverConfig: c,
      transition: l = pi,
    } = e,
    {
      items: u,
      containerId: d,
      activeIndex: f,
      disabled: p,
      disableTransforms: m,
      sortedRects: h,
      overIndex: g,
      useDragOverlay: _,
      strategy: v,
    } = (0, q.useContext)(ui),
    y = ai(r, p),
    b = u.indexOf(o),
    x = (0, q.useMemo)(
      () => ({ sortable: { containerId: d, index: b, items: u }, ...i }),
      [d, i, b, u],
    ),
    S = (0, q.useMemo)(() => u.slice(u.indexOf(o)), [u, o]),
    {
      rect: C,
      node: w,
      isOver: T,
      setNodeRef: E,
    } = Ee({
      id: o,
      data: x,
      disabled: y.droppable,
      resizeObserverConfig: { updateMeasurementsFor: S, ...c },
    }),
    {
      active: D,
      activatorEvent: O,
      activeNodeRect: k,
      attributes: A,
      setNodeRef: j,
      listeners: M,
      isDragging: ee,
      over: N,
      setActivatorNodeRef: P,
      transform: F,
    } = ye({
      id: o,
      data: x,
      attributes: { ...gi, ...n },
      disabled: y.draggable,
    }),
    I = Oe(E, j),
    L = !!D,
    te = L && !m && Qr(f) && Qr(g),
    R = !_ && ee,
    ne = te
      ? ((R && te ? F : null) ??
        (s ?? v)({
          rects: h,
          activeNodeRect: k,
          activeIndex: f,
          overIndex: g,
          index: b,
        }))
      : null,
    z =
      Qr(f) && Qr(g) ? a({ id: o, items: u, activeIndex: f, overIndex: g }) : b,
    B = D?.id,
    V = (0, q.useRef)({ activeId: B, items: u, newIndex: z, containerId: d }),
    re = u !== V.current.items,
    ie = t({
      active: D,
      containerId: d,
      isDragging: ee,
      isSorting: L,
      id: o,
      index: b,
      items: u,
      newIndex: V.current.newIndex,
      previousItems: V.current.items,
      previousContainerId: V.current.containerId,
      transition: l,
      wasDragging: V.current.activeId != null,
    }),
    ae = ri({ disabled: !ie, index: b, node: w, rect: C });
  return (
    (0, q.useEffect)(() => {
      (L && V.current.newIndex !== z && (V.current.newIndex = z),
        d !== V.current.containerId && (V.current.containerId = d),
        u !== V.current.items && (V.current.items = u));
    }, [L, z, d, u]),
    (0, q.useEffect)(() => {
      if (B === V.current.activeId) return;
      if (B != null && V.current.activeId == null) {
        V.current.activeId = B;
        return;
      }
      let e = setTimeout(() => {
        V.current.activeId = B;
      }, 50);
      return () => clearTimeout(e);
    }, [B]),
    {
      active: D,
      activeIndex: f,
      attributes: A,
      data: x,
      rect: C,
      index: b,
      newIndex: z,
      items: u,
      isOver: T,
      isSorting: L,
      isDragging: ee,
      listeners: M,
      node: w,
      overIndex: g,
      over: N,
      setNodeRef: I,
      setActivatorNodeRef: P,
      setDroppableNodeRef: E,
      setDraggableNodeRef: j,
      transform: ae ?? ne,
      transition: oe(),
    }
  );
  function oe() {
    if (ae || (re && V.current.newIndex === b)) return hi;
    if (!((R && !ke(O)) || !l) && (L || ie))
      return xe.Transition.toString({ ...l, property: mi });
  }
}
function ai(e, t) {
  return typeof e == `boolean`
    ? { draggable: e, droppable: !1 }
    : {
        draggable: e?.draggable ?? t.draggable,
        droppable: e?.droppable ?? t.droppable,
      };
}
var q, oi, si, ci, li, ui, di, fi, pi, mi, hi, gi;
function _i() {
  return (_i = e(() => {
    ((q = t(N())),
      Le(),
      be(),
      (oi = { scaleX: 1, scaleY: 1 }),
      (si = (e) => {
        let {
            rects: t,
            activeNodeRect: n,
            activeIndex: r,
            overIndex: i,
            index: a,
          } = e,
          o = t[r] ?? n;
        if (!o) return null;
        let s = ti(t, a, r);
        if (a === r) {
          let e = t[i];
          return e
            ? {
                x:
                  r < i
                    ? e.left + e.width - (o.left + o.width)
                    : e.left - o.left,
                y: 0,
                ...oi,
              }
            : null;
        }
        return a > r && a <= i
          ? { x: -o.width - s, y: 0, ...oi }
          : a < r && a >= i
            ? { x: o.width + s, y: 0, ...oi }
            : { x: 0, y: 0, ...oi };
      }),
      (ci = (e) => {
        let { rects: t, activeIndex: n, overIndex: r, index: i } = e,
          a = Xr(t, r, n),
          o = t[i],
          s = a[i];
        return !s || !o
          ? null
          : {
              x: s.left - o.left,
              y: s.top - o.top,
              scaleX: s.width / o.width,
              scaleY: s.height / o.height,
            };
      }),
      (li = `Sortable`),
      (ui = q.createContext({
        activeIndex: -1,
        containerId: li,
        disableTransforms: !1,
        items: [],
        overIndex: -1,
        useDragOverlay: !1,
        sortedRects: [],
        strategy: ci,
        disabled: { draggable: !1, droppable: !1 },
      })),
      (di = (e) => {
        let { id: t, items: n, activeIndex: r, overIndex: i } = e;
        return Xr(n, r, i).indexOf(t);
      }),
      (fi = (e) => {
        let {
          containerId: t,
          isSorting: n,
          wasDragging: r,
          index: i,
          items: a,
          newIndex: o,
          previousItems: s,
          previousContainerId: c,
          transition: l,
        } = e;
        return !l || !r || (s !== a && i === o)
          ? !1
          : n
            ? !0
            : o !== i && t === c;
      }),
      (pi = { duration: 200, easing: `ease` }),
      (mi = `transform`),
      (hi = xe.Transition.toString({
        property: mi,
        duration: 0,
        easing: `linear`,
      })),
      (gi = { roleDescription: `sortable` }),
      Se.Down,
      Se.Right,
      Se.Up,
      Se.Left);
  }))();
}
function vi({ kind: e, children: t, className: n }) {
  return (0, yi.jsx)(`div`, {
    className: a(
      `inline-flex items-center justify-center rounded-md p-1`,
      bi[e],
      n,
    ),
    style:
      e === `whiteboard`
        ? {
            backgroundColor: `color-mix(in srgb, var(--color-token-charts-blue, #339cff) 12%, transparent)`,
            color: `var(--color-token-text-link-foreground, #339cff)`,
          }
        : void 0,
    children: t,
  });
}
var yi, bi;
function xi() {
  return (xi = e(() => {
    (k(),
      (yi = F()),
      (bi = {
        workbook: `bg-[#04b84c] text-white`,
        presentation: `bg-orange-300 text-white`,
        document: `bg-token-bg-elevated-secondary border-token-border-light border text-token-text-primary`,
        whiteboard: `border-token-border-light border`,
      }));
  }))();
}
function Si({ trigger: e, actions: t, onCloseAutoFocus: n }) {
  return (0, Ci.jsxs)(I, {
    children: [
      (0, Ci.jsx)(ie, { asChild: !0, children: e }),
      (0, Ci.jsx)(P, {
        children: (0, Ci.jsx)(V, {
          className: `border-token-border-light bg-token-bg-primary z-50 min-w-[160px] rounded-xl border p-1 shadow-lg`,
          onCloseAutoFocus: n,
          children: t.map((e) => {
            if (e.kind === `separator`)
              return (0, Ci.jsx)(
                le,
                { className: `bg-token-border-light my-1 h-px` },
                e.id,
              );
            let t = e.icon;
            return (0, Ci.jsxs)(
              fe,
              {
                disabled: e.disabled,
                "data-testid": e.testId,
                onSelect: () => {
                  e.disabled || e.onSelect();
                },
                className: a(
                  `text-token-text-primary flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-token-bg-secondary`,
                  e.color === `danger` ? `text-red-600` : null,
                ),
                children: [
                  (0, Ci.jsx)(t, { className: `size-4` }),
                  (0, Ci.jsx)(`span`, { children: e.label }),
                ],
              },
              e.id,
            );
          }),
        }),
      }),
    ],
  });
}
var Ci;
function wi() {
  return (wi = e(() => {
    (R(), k(), (Ci = F()));
  }))();
}
function Ti(e, t) {
  let [n, r] = (0, Ei.useState)(() =>
    Object.fromEntries(e.map((e) => [e.id, e.defaultOpen ?? !1])),
  );
  return (
    (0, Ei.useEffect)(() => {
      r((t) => {
        let n = Object.fromEntries(
          e.map((e) => [e.id, t[e.id] ?? e.defaultOpen ?? !1]),
        );
        return Object.keys(t).length === e.length &&
          e.every((e) => t[e.id] === n[e.id])
          ? t
          : n;
      });
    }, [e]),
    (0, Ei.useMemo)(() => {
      let i = (t) => {
          let r = e.find((e) => e.id === t);
          return r?.open ?? n[t] ?? r?.defaultOpen ?? !1;
        },
        a = (n, i) => {
          let a = e.find((e) => e.id === n);
          (i && t?.(n),
            a?.open ?? r((e) => ({ ...e, [n]: i })),
            a?.onOpenChange?.(i));
        };
      return {
        isPanelAvailable: (t) => e.some((e) => e.id === t),
        isPanelOpen: i,
        openPanel: (e) => a(e, !0),
        closePanel: (e) => a(e, !1),
        togglePanel: (e) => a(e, !i(e)),
      };
    }, [t, n, e])
  );
}
var Ei;
function Di() {
  return (Di = e(() => {
    Ei = N();
  }))();
}
var Oi;
function ki() {
  return (ki = e(() => {
    Oi = class {
      #e = new Set();
      #t = !1;
      subscribe(e) {
        if (this.#t) throw Error(`Cannot subscribe to a disposed event bus.`);
        return (this.#e.add(e), () => this.#e.delete(e));
      }
      emit(e) {
        if (!this.#t)
          for (let t of [...this.#e])
            try {
              t(e);
            } catch (e) {
              console.error(`Popcorn event subscriber failed`, e);
            }
      }
      dispose() {
        ((this.#t = !0), this.#e.clear());
      }
    };
  }))();
}
function Ai(e) {
  let { controller: t, commentAuthor: n } = e,
    r = Mt();
  return (0, Ni.jsx)(Ft, {
    threads: e.threads,
    selectedThreadId: e.selectedThreadId,
    embedded: e.embedded,
    renderHeader: e.renderHeader,
    testId: `${e.testIdPrefix}-comments-sidebar`,
    labels: {
      sidebar: e.sidebarLabel,
      heading: `Comments`,
      close: `Close comments`,
      filter: `Filter comments`,
      open: `Open`,
      empty: `No comments yet`,
      emptyDescription: e.emptyDescription,
      filteredEmpty: `Adjust filters to see comments`,
      showOpen: `Show all open threads`,
      showResolved: `Show resolved threads`,
      resolved: `Resolved`,
      resolvedCount: ({ count: e, label: t }) =>
        (0, Ni.jsxs)(Ni.Fragment, { children: [t(`Resolved`), ` · `, e] }),
      deleteAll: `Delete all`,
    },
    onClose: e.onClose,
    onDeleteAll:
      n == null || e.canDeleteOthersComments === !1
        ? void 0
        : (e) => {
            for (let n of e) t.deleteCommentThread(n.threadId);
          },
    renderThread: (t) =>
      (0, Ni.jsx)(ji, { thread: t, sidebar: e, timestampNow: r }),
  });
}
function ji({ thread: e, sidebar: t, timestampNow: n }) {
  let {
      controller: r,
      commentAuthor: i,
      selectedThreadId: a,
      onSelectThread: o,
      onHoverThread: s,
    } = t,
    c = e.threadId === a,
    l = (0, Mi.useRef)(null);
  return (
    (0, Mi.useEffect)(() => {
      c &&
        l.current?.scrollIntoView?.({ behavior: `smooth`, block: `nearest` });
    }, [c]),
    (0, Ni.jsx)(`div`, {
      ref: l,
      "data-selected": c ? `true` : void 0,
      "data-testid": `${t.testIdPrefix}-comment-sidebar-thread-${e.threadId}`,
      children: (0, Ni.jsx)(Pt, {
        thread: e,
        icons: { assistant: t.assistantIcon },
        isSelected: c,
        isPending:
          e.status !== `resolved` &&
          t.pendingCommentThreadIds?.has(e.threadId) === !0,
        sourceLabel: t.getThreadSourceLabel(e),
        selectLabel: `Select comment thread for ${e.label}`,
        selectRepliesLabel: `Select replies for ${e.label}`,
        onSelect: o,
        onHover: s,
        timestampNow: n,
        viewerAuthor: i,
        canAssignToChatGpt: t.canAssignToChatGpt,
        canDeleteOthersComments: t.canDeleteOthersComments,
        onReply:
          i == null
            ? void 0
            : (n) => {
                let a = r.replyToCommentThread(e.threadId, n, i);
                return (a && t.onReplySubmitted?.(e, n), a);
              },
        onResolve:
          i == null ? void 0 : () => r.resolveCommentThread(e.threadId, i),
        onReopen: i == null ? void 0 : () => r.reopenCommentThread(e.threadId),
        onDelete: i == null ? void 0 : () => r.deleteCommentThread(e.threadId),
        onDeleteComment:
          i == null ? void 0 : (t) => r.deleteThreadComment(e.threadId, t),
        onToggleReaction:
          i == null
            ? void 0
            : (t, n) => r.toggleCommentReaction(e.threadId, t, n, i),
      }),
    })
  );
}
var Mi, Ni;
function Pi() {
  return (Pi = e(() => {
    ((Mi = N()), Dt(), kt(), jt(), (Ni = F()));
  }))();
}
function Fi({
  active: e = !0,
  focusOwnerRef: t,
  canStartTemporaryPan: n,
  onPan: r,
  onCancel: i,
}) {
  let a = (0, Ii.useRef)(null),
    o = (0, Ii.useRef)(null),
    [s, c] = (0, Ii.useState)(!1),
    [l, u] = (0, Ii.useState)(!1),
    d = (0, Ii.useRef)(!1),
    f = (0, Ii.useRef)(new Set()),
    p = (0, Ii.useRef)({ active: e, canStartTemporaryPan: n, onCancel: i });
  It(() => {
    p.current = { active: e, canStartTemporaryPan: n, onCancel: i };
  });
  let m = () => {
    let e = o.current?.pointerId;
    ((o.current = null),
      c(!1),
      e != null &&
        a.current?.hasPointerCapture(e) &&
        a.current.releasePointerCapture(e));
  };
  return (
    It(() => (e && a.current?.focus({ preventScroll: !0 }), m), [e]),
    (0, Ii.useEffect)(() => {
      let e = (e) =>
          e instanceof Node && (t?.current ?? a.current)?.contains(e),
        n = (t) =>
          e(t) &&
          !it(t) &&
          !(
            t instanceof Element &&
            t.closest(`button, a[href], [role='button'], [role='menuitem']`)
          ),
        r = () => {
          ((d.current = !1), u(!1), m());
        },
        i = (e) => {
          if (n(e.target) && !e.defaultPrevented) {
            if (e.key === `Escape` && (d.current || p.current.active)) {
              (e.preventDefault(), e.stopPropagation());
              let t = d.current;
              (r(), t || p.current.onCancel());
              return;
            }
            (e.code !== `Space` && e.key !== ` `) ||
              e.isComposing ||
              e.keyCode === 229 ||
              e.metaKey ||
              e.ctrlKey ||
              e.altKey ||
              e.shiftKey ||
              (d.current || p.current.active
                ? (e.preventDefault(), e.stopPropagation())
                : !e.repeat &&
                  f.current.size === 0 &&
                  p.current.canStartTemporaryPan?.() &&
                  (e.preventDefault(),
                  e.stopPropagation(),
                  (d.current = !0),
                  u(!0)));
          }
        },
        s = (e) => {
          (e.code === `Space` || e.key === ` `) && d.current && r();
        },
        c = (t) => {
          e(t.target) && f.current.add(t.pointerId);
        },
        l = (e) => {
          f.current.delete(e.pointerId);
        },
        h = (e) => {
          n(e.relatedTarget) || r();
        },
        g = () => {
          (f.current.clear(), r());
        };
      return (
        window.addEventListener(`keydown`, i, !0),
        window.addEventListener(`keyup`, s, !0),
        window.addEventListener(`pointerdown`, c, !0),
        window.addEventListener(`pointerup`, l, !0),
        window.addEventListener(`pointercancel`, l, !0),
        window.addEventListener(`focusout`, h),
        window.addEventListener(`blur`, g),
        () => {
          (window.removeEventListener(`keydown`, i, !0),
            window.removeEventListener(`keyup`, s, !0),
            window.removeEventListener(`pointerdown`, c, !0),
            window.removeEventListener(`pointerup`, l, !0),
            window.removeEventListener(`pointercancel`, l, !0),
            window.removeEventListener(`focusout`, h),
            window.removeEventListener(`blur`, g),
            f.current.clear());
          let e = o.current?.pointerId;
          ((o.current = null),
            e != null &&
              a.current?.hasPointerCapture(e) &&
              a.current.releasePointerCapture(e));
        }
      );
    }, [t]),
    !e && !l
      ? null
      : (0, Li.jsx)(`div`, {
          ref: a,
          tabIndex: -1,
          role: `presentation`,
          "data-testid": `popcorn-pan-tool`,
          className: `absolute inset-0 z-20 touch-none outline-none`,
          style: { cursor: s ? `grabbing` : `grab` },
          onPointerDown: (e) => {
            if (e.button !== 0 || !e.isPrimary) return;
            (e.preventDefault(),
              e.stopPropagation(),
              d.current || t?.current?.focus({ preventScroll: !0 }));
            let n = tt(e.currentTarget, e.clientX, e.clientY);
            ((o.current = { pointerId: e.pointerId, ...n }),
              c(!0),
              e.currentTarget.setPointerCapture(e.pointerId));
          },
          onPointerMove: (e) => {
            let t = o.current;
            if (!t || t.pointerId !== e.pointerId) return;
            (e.preventDefault(), e.stopPropagation());
            let n = tt(e.currentTarget, e.clientX, e.clientY);
            (r(n.x - t.x, n.y - t.y),
              (o.current = { pointerId: e.pointerId, ...n }));
          },
          onPointerUp: (e) => {
            o.current?.pointerId === e.pointerId &&
              (e.preventDefault(), e.stopPropagation(), m());
          },
          onPointerCancel: () => {
            (m(), (d.current = !1), u(!1));
          },
          onLostPointerCapture: () => {
            o.current && (m(), (d.current = !1), u(!1));
          },
        })
  );
}
var Ii, Li;
function Ri() {
  return (Ri = e(() => {
    ((Ii = N()), Et(), ut(), (Li = F()));
  }))();
}
function zi({
  position: e,
  variant: t,
  author: n,
  isUnreadAssistant: r = !1,
  children: i,
  onPointerDown: o,
  onClick: s,
  ...c
}) {
  return (0, J.jsx)(`button`, {
    ...c,
    type: `button`,
    "data-popcorn-annotation-marker": `true`,
    className: a(
      `pointer-events-auto absolute z-30 cursor-interaction gap-2 p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,
      t === `triangle`
        ? `size-4 -translate-x-full border-0 bg-transparent`
        : [
            `group/comment-marker flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-0 bg-transparent`,
            r ? `text-info-solid` : `text-default`,
          ],
    ),
    style: { left: e.left, top: e.top },
    onPointerDown: (e) => {
      (e.stopPropagation(), o?.(e));
    },
    onClick: (e) => {
      (e.stopPropagation(), s?.(e));
    },
    children:
      t === `triangle`
        ? (0, J.jsx)(`span`, {
            "aria-hidden": !0,
            className: a(
              `pointer-events-none absolute top-0 right-0 size-0 border-t-8 border-l-8 border-solid border-l-transparent`,
              r ? `border-t-blue` : `border-t-purple`,
            ),
          })
        : (0, J.jsx)(`span`, {
            className: `pointer-events-none size-full origin-bottom-left transition-transform duration-basic ease-enter-snappy group-hover/comment-marker:scale-[1.08] group-aria-expanded/comment-marker:scale-[1.08] motion-reduce:transition-none`,
            children: (0, J.jsx)(ft, {
              className: `size-full`,
              appearance: r ? `unread-avatar` : `avatar`,
              children:
                i ??
                (n == null
                  ? (0, J.jsx)(Ke, { "aria-hidden": !0, className: `size-4` })
                  : (0, J.jsx)(Hi, { author: n }, n.avatarUrl)),
            }),
          }),
  });
}
function Bi({
  threadId: e,
  position: t,
  variant: n,
  author: r,
  markerContent: i,
  markerLabel: a,
  markerTestId: o,
  isUnreadAssistant: s = !1,
  isSelected: c,
  hoveredThreadId: l,
  threadVisibleInSidebar: u,
  collisionBoundaryElement: d,
  portalContainerElement: f,
  onSelect: p,
  onHover: m,
  renderThread: h,
  renderPopover: g = Vi,
}) {
  let _ = (0, Ui.useRef)(null),
    [v, y] = (0, Ui.useState)(4),
    [b, x] = (0, Ui.useState)(null);
  (0, Ui.useEffect)(() => {
    if (b !== `leaving`) return;
    let t = setTimeout(() => {
      (x(null), (l === void 0 || l === e) && m?.(null));
    }, Wi);
    return () => clearTimeout(t);
  }, [b, l, m, e]);
  function S() {
    (x(`hovered`), m?.(e));
  }
  function C() {
    x((e) => (e == null ? null : `leaving`));
  }
  let w = c && !u,
    T = b != null || w;
  return g({
    alignOffset: n === `bubble` ? -8 : 0,
    sideOffset: v,
    open: T,
    onOpenChange: (t) => {
      t || (x(null), (l === void 0 || l === e) && m?.(null), w && p(null));
    },
    collisionBoundaryElement: d,
    portalContainerElement: f,
    onPointerEnter: S,
    onPointerLeave: C,
    onFocusOutside: (e) => {
      e.detail.originalEvent.target === _.current && e.preventDefault();
    },
    marker: (0, J.jsx)(zi, {
      ref: (e) => {
        if (((_.current = e), e != null)) {
          let t = parseFloat(getComputedStyle(e).columnGap) || 0;
          y(t + (n === `bubble` ? 4 : 1));
        }
      },
      position: t,
      variant: n,
      author: r,
      isUnreadAssistant: s,
      "aria-label": a,
      "aria-expanded": T,
      "data-testid": o,
      onPointerEnter: S,
      onPointerLeave: C,
      onFocus: S,
      onBlur: C,
      onClick: () => p(e),
      children: i,
    }),
    content: (0, J.jsx)(`div`, {
      className: `w-80 max-w-full`,
      children: h({ expanded: w }),
    }),
  });
}
function Vi({
  alignOffset: e,
  sideOffset: t,
  open: n,
  onOpenChange: i,
  marker: a,
  content: o,
  collisionBoundaryElement: s,
  portalContainerElement: c,
  onPointerEnter: l,
  onPointerLeave: u,
  onFocusOutside: d,
}) {
  return (0, J.jsxs)(r, {
    open: n,
    onOpenChange: i,
    children: [
      (0, J.jsx)(ne, { asChild: !0, children: a }),
      (0, J.jsx)(b, {
        container: c ?? void 0,
        children: (0, J.jsx)(m, {
          align: `start`,
          alignOffset: e,
          side: `right`,
          sideOffset: t,
          collisionPadding: 6,
          collisionBoundary: s,
          className: `z-50 flex w-fit origin-[var(--radix-popover-content-transform-origin)] flex-col overflow-y-auto rounded-2xl bg-surface-elevated-secondary text-default shadow-lg-stronger ring-1 ring-border outline-hidden`,
          style: {
            maxWidth: `min(var(--radix-popover-content-available-width), calc(100vw - 16px))`,
            maxHeight: `min(var(--radix-popover-content-available-height), calc(100vh - 16px))`,
          },
          onOpenAutoFocus: (e) => e.preventDefault(),
          onFocusOutside: d,
          onPointerEnter: l,
          onPointerLeave: u,
          children: o,
        }),
      }),
    ],
  });
}
function Hi({ author: e }) {
  let [t, n] = (0, Ui.useState)(!1);
  return e.avatarUrl != null && !t
    ? (0, J.jsx)(`img`, {
        alt: ``,
        draggable: !1,
        className: `size-5 shrink-0 rounded-full object-cover`,
        src: e.avatarUrl,
        onError: () => n(!0),
      })
    : (0, J.jsx)(`span`, {
        "aria-hidden": !0,
        className: `flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] leading-none font-normal select-none`,
        children: e.initials ?? At(e.displayName),
      });
}
var Ui, J, Wi;
function Gi() {
  return (Gi = e(() => {
    (l(), k(), (Ui = N()), ze(), pt(), (J = F()), (Wi = 100));
  }))();
}
function Ki({
  thread: e,
  label: t,
  sourceLabel: n,
  viewerAuthor: r,
  canAssignToChatGpt: i,
  canDeleteOthersComments: a,
  isEditing: o,
  canComment: s = o,
  assistantIcon: c,
  pendingCommentThreadIds: l,
  onReply: u,
  onResolve: d,
  onReopen: f,
  onDeleteThread: p,
  onToggleReaction: m,
  onDeleteComment: h,
  ...g
}) {
  let _ = s && (r != null || e.viewerAuthorId != null),
    v = e.comments.findLast((e) => !e.isDeleted)?.author;
  return (0, qi.jsx)(Bi, {
    ...g,
    threadId: e.threadId,
    author: v,
    markerContent: g.markerContent ?? (v != null && Nt(v) ? c : void 0),
    markerLabel: `Open comment thread for ${t}`,
    renderThread: ({ expanded: o }) =>
      (0, qi.jsx)(Pt, {
        thread: e,
        icons: { assistant: c },
        borderless: !0,
        preview: !o,
        isSelected: o,
        isPending: e.status !== `resolved` && l?.has(e.threadId) === !0,
        viewerAuthor: r,
        canAssignToChatGpt: i,
        canDeleteOthersComments: a,
        viewerAuthorId: e.viewerAuthorId ?? r?.id,
        sourceLabel: n,
        selectLabel: `Select comment thread for ${t}`,
        selectRepliesLabel: `Select replies for ${t}`,
        onSelect: g.onSelect,
        onReply: _ && u ? (t) => u(e.threadId, t) : void 0,
        onResolve: _ && d ? () => d(e.threadId) : void 0,
        onReopen: _ && f ? () => f(e.threadId) : void 0,
        onDelete: _ && p ? () => p(e.threadId) : void 0,
        onToggleReaction: _ && m ? (t, n) => m(e.threadId, t, n) : void 0,
        onDeleteComment: _ && h ? (t) => h(e.threadId, t) : void 0,
      }),
  });
}
var qi;
function Ji() {
  return (Ji = e(() => {
    (Gi(), jt(), (qi = F()));
  }))();
}
function Yi(e, t) {
  return (0, Xi.useCallback)(
    (n) => {
      let r = e.current;
      (r == null || r === n) && t?.(!1);
    },
    [e, t],
  );
}
var Xi;
function Zi() {
  return (Zi = e(() => {
    Xi = N();
  }))();
}
function Qi(e) {
  if ((!e.metaKey && !e.ctrlKey) || e.altKey) return !1;
  let t = e.key.toLowerCase();
  return t === `c` || t === `x` || t === `v`;
}
function $i(e, { includeSearch: t = !0, includeViewportActions: n = !1 } = {}) {
  if (!at(e, { allowShift: !0, requirePrimaryModifier: !0 })) return null;
  let r = e.key.toLowerCase();
  if (n) {
    if ((r === `=` && !e.shiftKey) || r === `+`) return `zoom-in`;
    if (r === `-` && !e.shiftKey) return `zoom-out`;
    if (r === `0` && !e.shiftKey) return `fit-to-viewport`;
  }
  if (e.shiftKey)
    return r === `v` ? `paste-without-formatting` : r === `z` ? `redo` : null;
  switch (r) {
    case `a`:
      return `select-all`;
    case `c`:
      return `copy`;
    case `f`:
      return t ? `search` : null;
    case `s`:
      return `save`;
    case `v`:
      return `paste`;
    case `x`:
      return `cut`;
    case `y`:
      return `redo`;
    case `z`:
      return `undo`;
    default:
      return null;
  }
}
function ea(e) {
  return (
    e === `copy` ||
    e === `cut` ||
    e === `paste` ||
    e === `paste-without-formatting`
  );
}
function ta(e) {
  let t = (0, na.useRef)(null),
    n = (0, na.useCallback)(
      (n, r) => {
        let i = $i(n, r);
        return i == null ? null : (ea(i) && (t.current = i), e?.(i), i);
      },
      [e],
    ),
    r = (0, na.useCallback)(
      (n) => {
        let r = t.current,
          i = r === n || (n === `paste` && r === `paste-without-formatting`);
        ((t.current = null), i || e?.(n));
      },
      [e],
    );
  return (
    (0, na.useEffect)(() => {
      let e = () => {
        t.current = null;
      };
      return (
        window.addEventListener(`keyup`, e, !0),
        window.addEventListener(`blur`, e),
        () => {
          (window.removeEventListener(`keyup`, e, !0),
            window.removeEventListener(`blur`, e));
        }
      );
    }, []),
    { reportClipboardInteraction: r, reportKeyboardShortcut: n }
  );
}
var na;
function ra() {
  return (ra = e(() => {
    ((na = N()), ut());
  }))();
}
var ia, aa;
function oa() {
  return (oa = e(() => {
    ((ia = N()), (aa = (0, ia.createContext)(void 0)));
  }))();
}
function sa(e, t, n) {
  let { hitRadius: r } = wt(n),
    i = Math.hypot(t.x - e.from.x, t.y - e.from.y),
    a = Math.hypot(t.x - e.to.x, t.y - e.to.y);
  return Math.min(i, a) > r ? null : i <= a ? `from` : `to`;
}
function ca(e, t, n) {
  let r = n.x - t.x,
    i = n.y - t.y,
    a = e.x - t.x,
    o = e.y - t.y,
    s = r * r + i * i;
  if (s <= 0) return Math.hypot(a, o);
  let c = Math.max(0, Math.min(1, (a * r + o * i) / s)),
    l = t.x + c * r,
    u = t.y + c * i;
  return Math.hypot(e.x - l, e.y - u);
}
function la() {
  return (la = e(() => {
    Tt();
  }))();
}
function ua({
  viewportRect: e,
  testId: t,
  kind: n = `text`,
  clickTextSize: r = { width: 1, height: 1 },
  onCommit: i,
  onCancel: a,
}) {
  let o = (0, da.useRef)(null),
    s = (0, da.useRef)(null),
    c = (0, da.useRef)(null),
    l = (0, da.useId)(),
    u = (0, da.useRef)(null),
    d = (0, da.useRef)(a);
  ((d.current = a),
    (0, da.useEffect)(() => {
      o.current?.focus({ preventScroll: !0 });
      let e = (e) => {
          e.key === `Escape` &&
            (e.preventDefault(),
            e.stopPropagation(),
            (u.current = null),
            s.current && (s.current.style.display = `none`),
            c.current && (c.current.style.display = `none`),
            d.current());
        },
        t = () => {
          ((u.current = null),
            s.current && (s.current.style.display = `none`),
            c.current && (c.current.style.display = `none`),
            d.current());
        };
      return (
        document.addEventListener(`keydown`, e, !0),
        window.addEventListener(`blur`, t),
        () => {
          (document.removeEventListener(`keydown`, e, !0),
            window.removeEventListener(`blur`, t));
        }
      );
    }, []));
  let f = (e) => tt(e.currentTarget, e.clientX, e.clientY),
    p = () => {
      ((u.current = null),
        c.current && (c.current.style.display = `none`),
        s.current && (s.current.style.display = `none`));
    },
    m = (e) => {
      let t = c.current;
      if (!t || u.current || e.pointerType === `touch`) return;
      let n = e.currentTarget.getBoundingClientRect(),
        r = f(e);
      t.style.display = `block`;
      let i = Math.max(
          8,
          Math.min(
            r.x + 16,
            (e.currentTarget.clientWidth || n.width) - t.offsetWidth - 8,
          ),
        ),
        a = Math.max(
          8,
          r.y + 16 + t.offsetHeight >
            (e.currentTarget.clientHeight || n.height) - 8
            ? r.y - t.offsetHeight - 16
            : r.y + 16,
        );
      Object.assign(t.style, { left: `${i}px`, top: `${a}px` });
    };
  return (0, fa.jsxs)(`div`, {
    ref: o,
    "data-testid": t,
    "aria-label":
      n === `image`
        ? `Click or drag to place an image. Escape cancels.`
        : `Click or drag to place text. Escape cancels.`,
    "aria-describedby": l,
    tabIndex: -1,
    className: `absolute inset-0 z-20 touch-none outline-none`,
    style: { cursor: `crosshair` },
    onPointerEnter: m,
    onPointerLeave: () => {
      c.current && (c.current.style.display = `none`);
    },
    onPointerDown: (e) => {
      e.button === 0 &&
        e.isPrimary &&
        (e.preventDefault(),
        e.stopPropagation(),
        c.current && (c.current.style.display = `none`),
        (u.current = {
          pointerId: e.pointerId,
          start: f(e),
          hasDragged: !1,
          clientStart: { x: e.clientX, y: e.clientY },
        }),
        e.currentTarget.setPointerCapture(e.pointerId));
    },
    onPointerMove: (e) => {
      let t = u.current,
        n = s.current;
      if (!t) {
        m(e);
        return;
      }
      if (t.pointerId !== e.pointerId || !n) return;
      let r = f(e);
      ((t.hasDragged ||=
        Math.hypot(e.clientX - t.clientStart.x, e.clientY - t.clientStart.y) >=
        pa),
        t.hasDragged &&
          Object.assign(n.style, {
            display: `block`,
            left: `${Math.min(t.start.x, r.x)}px`,
            top: `${Math.min(t.start.y, r.y)}px`,
            width: `${Math.abs(t.start.x - r.x)}px`,
            height: `${Math.abs(t.start.y - r.y)}px`,
          }));
    },
    onPointerUp: (t) => {
      let a = u.current;
      if (!a || a.pointerId !== t.pointerId) return;
      (t.preventDefault(), t.stopPropagation());
      let o = f(t),
        s =
          !a.hasDragged &&
          Math.hypot(t.clientX - a.clientStart.x, t.clientY - a.clientStart.y) <
            pa;
      (p(),
        t.currentTarget.hasPointerCapture(t.pointerId) &&
          t.currentTarget.releasePointerCapture(t.pointerId),
        i(
          {
            left:
              ((s ? a.start.x : Math.min(a.start.x, o.x)) - e.left) / e.scale,
            top: ((s ? a.start.y : Math.min(a.start.y, o.y)) - e.top) / e.scale,
            width: s
              ? n === `image`
                ? 400
                : r.width
              : Math.max(24, Math.abs(o.x - a.start.x) / e.scale),
            height: s
              ? n === `image`
                ? 300
                : r.height
              : Math.max(32, Math.abs(o.y - a.start.y) / e.scale),
          },
          s,
        ));
    },
    onPointerCancel: () => {
      (p(), a());
    },
    onLostPointerCapture: () => {
      u.current && (p(), a());
    },
    children: [
      (0, fa.jsx)(`div`, {
        ref: c,
        id: l,
        role: `tooltip`,
        className: `pointer-events-none absolute rounded-md bg-black px-2 py-1 text-sm leading-5 whitespace-nowrap text-white shadow-sm`,
        style: { display: `none` },
        children:
          n === `image`
            ? `Click or drag to place an image`
            : `Click or drag to place text`,
      }),
      (0, fa.jsx)(`div`, {
        ref: s,
        "data-testid": `${t}-preview`,
        className: `pointer-events-none absolute border`,
        style: {
          display: `none`,
          borderColor: `var(--color-text-info, #3b82f6)`,
          background:
            n === `image`
              ? `#f5f5f5`
              : `color-mix(in srgb, var(--color-text-info, #3b82f6) 5%, transparent)`,
        },
      }),
    ],
  });
}
var da, fa, pa;
function ma() {
  return (ma = e(() => {
    ((da = N()), (fa = F()), (pa = 4));
  }))();
}
function ha(e) {
  let t = ga.useRef(() => {});
  return (
    ba(() => {
      t.current = e;
    }),
    ga.useCallback(function () {
      var e = [...arguments];
      return t.current == null ? void 0 : t.current(...e);
    }, [])
  );
}
var ga, _a, va, ya, ba;
function xa() {
  return (xa = e(() => {
    ((ga = t(N(), 1)),
      (_a = N()),
      (va = typeof document < `u` ? _a.useLayoutEffect : function () {}),
      (ya = { ...ga }),
      (ba = ya.useInsertionEffect || ((e) => e())));
  }))();
}
function Sa() {
  let [e, t] = Y.useState(() => (Ba ? Ha() : void 0));
  return (
    va(() => {
      e ?? t(Ha());
    }, []),
    Y.useEffect(() => {
      Ba = !0;
    }, []),
    e
  );
}
function Ca() {
  let e = new Map();
  return {
    emit(t, n) {
      var r;
      (r = e.get(t)) == null || r.forEach((e) => e(n));
    },
    on(t, n) {
      (e.has(t) || e.set(t, new Set()), e.get(t).add(n));
    },
    off(t, n) {
      var r;
      (r = e.get(t)) == null || r.delete(n);
    },
  };
}
function wa(e) {
  e.current !== -1 && (clearTimeout(e.current), (e.current = -1));
}
function Ta(e, t) {
  if (!e || !t) return !1;
  let n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t)) return !0;
  if (n && g(n)) {
    let n = t;
    for (; n; ) {
      if (e === n) return !0;
      n = n.parentNode || n.host;
    }
  }
  return !1;
}
function Ea(e) {
  return `composedPath` in e ? e.composedPath()[0] : e.target;
}
function Da(e) {
  let { open: t = !1, onOpenChange: n, elements: r } = e,
    i = Ua(),
    a = Y.useRef({}),
    [o] = Y.useState(() => Ca()),
    s = Ka() != null,
    [c, l] = Y.useState(r.reference),
    u = ha((e, t, r) => {
      ((a.current.openEvent = e ? t : void 0),
        o.emit(`openchange`, { open: e, event: t, reason: r, nested: s }),
        n?.(e, t, r));
    }),
    d = Y.useMemo(() => ({ setPositionReference: l }), []),
    f = Y.useMemo(
      () => ({
        reference: c || r.reference || null,
        floating: r.floating || null,
        domReference: r.reference,
      }),
      [c, r.reference, r.floating],
    );
  return Y.useMemo(
    () => ({
      dataRef: a,
      open: t,
      onOpenChange: u,
      elements: f,
      events: o,
      floatingId: i,
      refs: d,
    }),
    [t, u, f, o, i, d],
  );
}
function Oa(e) {
  let { elements: t, ...n } = e === void 0 ? {} : e,
    { nodeId: r } = n,
    i = Da({
      ...n,
      elements: {
        reference: t?.reference ?? null,
        floating: t?.floating ?? null,
      },
    }),
    a = n.rootContext || i,
    o = a.elements,
    [s, c] = Y.useState(null),
    [l, u] = Y.useState(null),
    d = o?.domReference || s,
    p = Y.useRef(null),
    m = qa();
  va(() => {
    d && (p.current = d);
  }, [d]);
  let h = D({ ...n, elements: { ...o, ...(l && { reference: l }) } }),
    g = Y.useCallback(
      (e) => {
        let t = f(e)
          ? {
              getBoundingClientRect: () => e.getBoundingClientRect(),
              getClientRects: () => e.getClientRects(),
              contextElement: e,
            }
          : e;
        (u(t), h.refs.setReference(t));
      },
      [h.refs],
    ),
    _ = Y.useCallback(
      (e) => {
        ((f(e) || e === null) && ((p.current = e), c(e)),
          (f(h.refs.reference.current) ||
            h.refs.reference.current === null ||
            (e !== null && !f(e))) &&
            h.refs.setReference(e));
      },
      [h.refs],
    ),
    v = Y.useMemo(
      () => ({
        ...h.refs,
        setReference: _,
        setPositionReference: g,
        domReference: p,
      }),
      [h.refs, _, g],
    ),
    y = Y.useMemo(() => ({ ...h.elements, domReference: d }), [h.elements, d]),
    b = Y.useMemo(
      () => ({ ...h, ...a, refs: v, elements: y, nodeId: r }),
      [h, v, y, r, a],
    );
  return (
    va(() => {
      a.dataRef.current.floatingContext = b;
      let e = m?.nodesRef.current.find((e) => e.id === r);
      e && (e.context = b);
    }),
    Y.useMemo(() => ({ ...h, context: b, refs: v, elements: y }), [h, v, y, b])
  );
}
function ka(e, t, n) {
  return (
    n === void 0 && (n = !0),
    e
      .filter((e) => e.parentId === t && (!n || e.context?.open))
      .flatMap((t) => [t, ...ka(e, t.id, n)])
  );
}
function Aa(e, t) {
  let [n, r] = e,
    i = !1,
    a = t.length;
  for (let e = 0, o = a - 1; e < a; o = e++) {
    let [a, s] = t[e] || [0, 0],
      [c, l] = t[o] || [0, 0];
    s >= r != l >= r && n <= ((c - a) * (r - s)) / (l - s) + a && (i = !i);
  }
  return i;
}
function ja(e, t) {
  return (
    e[0] >= t.x &&
    e[0] <= t.x + t.width &&
    e[1] >= t.y &&
    e[1] <= t.y + t.height
  );
}
function Ma(e) {
  e === void 0 && (e = {});
  let {
      buffer: t = 0.5,
      blockPointerEvents: n = !1,
      requireIntent: r = !0,
    } = e,
    i = { current: -1 },
    a = !1,
    o = null,
    s = null,
    c = typeof performance < `u` ? performance.now() : 0;
  function l(e, t) {
    let n = performance.now(),
      r = n - c;
    if (o === null || s === null || r === 0)
      return ((o = e), (s = t), (c = n), null);
    let i = e - o,
      a = t - s,
      l = Math.sqrt(i * i + a * a) / r;
    return ((o = e), (s = t), (c = n), l);
  }
  let u = (e) => {
    let {
      x: n,
      y: o,
      placement: s,
      elements: c,
      onClose: u,
      nodeId: d,
      tree: p,
    } = e;
    return function (e) {
      function m() {
        (wa(i), u());
      }
      if (
        (wa(i),
        !c.domReference || !c.floating || s == null || n == null || o == null)
      )
        return;
      let { clientX: h, clientY: g } = e,
        _ = [h, g],
        v = Ea(e),
        y = e.type === `mouseleave`,
        b = Ta(c.floating, v),
        x = Ta(c.domReference, v),
        S = c.domReference.getBoundingClientRect(),
        C = c.floating.getBoundingClientRect(),
        w = s.split(`-`)[0],
        T = n > C.right - C.width / 2,
        E = o > C.bottom - C.height / 2,
        D = ja(_, S),
        O = C.width > S.width,
        k = C.height > S.height,
        A = (O ? S : C).left,
        j = (O ? S : C).right,
        M = (k ? S : C).top,
        ee = (k ? S : C).bottom;
      if (b && ((a = !0), !y)) return;
      if ((x && (a = !1), x && !y)) {
        a = !0;
        return;
      }
      if (
        (y && f(e.relatedTarget) && Ta(c.floating, e.relatedTarget)) ||
        (p && ka(p.nodesRef.current, d).length)
      )
        return;
      if (
        (w === `top` && o >= S.bottom - 1) ||
        (w === `bottom` && o <= S.top + 1) ||
        (w === `left` && n >= S.right - 1) ||
        (w === `right` && n <= S.left + 1)
      )
        return m();
      let N = [];
      switch (w) {
        case `top`:
          N = [
            [A, S.top + 1],
            [A, C.bottom - 1],
            [j, C.bottom - 1],
            [j, S.top + 1],
          ];
          break;
        case `bottom`:
          N = [
            [A, C.top + 1],
            [A, S.bottom - 1],
            [j, S.bottom - 1],
            [j, C.top + 1],
          ];
          break;
        case `left`:
          N = [
            [C.right - 1, ee],
            [C.right - 1, M],
            [S.left + 1, M],
            [S.left + 1, ee],
          ];
          break;
        case `right`:
          N = [
            [S.right - 1, ee],
            [S.right - 1, M],
            [C.left + 1, M],
            [C.left + 1, ee],
          ];
      }
      function P(e) {
        let [n, r] = e;
        switch (w) {
          case `top`:
            return [
              [O ? n + t / 2 : T ? n + t * 4 : n - t * 4, r + t + 1],
              [O ? n - t / 2 : T ? n + t * 4 : n - t * 4, r + t + 1],
              [C.left, T || O ? C.bottom - t : C.top],
              [C.right, T ? (O ? C.bottom - t : C.top) : C.bottom - t],
            ];
          case `bottom`:
            return [
              [O ? n + t / 2 : T ? n + t * 4 : n - t * 4, r - t],
              [O ? n - t / 2 : T ? n + t * 4 : n - t * 4, r - t],
              [C.left, T || O ? C.top + t : C.bottom],
              [C.right, T ? (O ? C.top + t : C.bottom) : C.top + t],
            ];
          case `left`: {
            let e = [n + t + 1, k ? r + t / 2 : E ? r + t * 4 : r - t * 4],
              i = [n + t + 1, k ? r - t / 2 : E ? r + t * 4 : r - t * 4];
            return [
              [E || k ? C.right - t : C.left, C.top],
              [E ? (k ? C.right - t : C.left) : C.right - t, C.bottom],
              e,
              i,
            ];
          }
          case `right`:
            return [
              [n - t, k ? r + t / 2 : E ? r + t * 4 : r - t * 4],
              [n - t, k ? r - t / 2 : E ? r + t * 4 : r - t * 4],
              [E || k ? C.left + t : C.right, C.top],
              [E ? (k ? C.left + t : C.right) : C.left + t, C.bottom],
            ];
        }
      }
      if (!Aa([h, g], N)) {
        if (a && !D) return m();
        if (!y && r) {
          let t = l(e.clientX, e.clientY);
          if (t !== null && t < 0.1) return m();
        }
        Aa([h, g], P([n, o]))
          ? !a && r && (i.current = window.setTimeout(m, 40))
          : m();
      }
    };
  };
  return ((u.__options = { blockPointerEvents: n }), u);
}
var Y, Na, Pa, Fa, Ia, La, Ra, za, Ba, Va, Ha, Ua, Wa, Ga, Ka, qa;
function Ja() {
  return (Ja = e(() => {
    ((Y = t(N(), 1)),
      xa(),
      F(),
      z(),
      w(),
      pe(),
      (Na = `ArrowLeft`),
      (Pa = `ArrowRight`),
      (Fa = `ArrowUp`),
      (Ia = `ArrowDown`),
      (La = [Na, Pa]),
      (Ra = [Fa, Ia]),
      [...La, ...Ra],
      (za = { ...Y }),
      (Ba = !1),
      (Va = 0),
      (Ha = () =>
        `floating-ui-` + Math.random().toString(36).slice(2, 6) + Va++),
      (Ua = za.useId || Sa),
      (Wa = Y.createContext(null)),
      (Ga = Y.createContext(null)),
      (Ka = () => Y.useContext(Wa)?.id || null),
      (qa = () => Y.useContext(Ga)));
  }))();
}
function Ya(e, t) {
  return (
    e.clientX >= t.left &&
    e.clientX <= t.right &&
    e.clientY >= t.top &&
    e.clientY <= t.bottom
  );
}
function Xa(e, t) {
  let n = (0, Za.useContext)(Qa)?.pointerGrace;
  return (
    (0, Za.useEffect)(() => {
      if (!n || !t || !e.open || !e.elements.floating) return;
      let r = e.elements.floating,
        i = t.ownerDocument,
        a = n.pointerRef.current;
      a && !Ya(a, t.getBoundingClientRect()) && (a = null);
      let o = null,
        s = !1,
        c = (e) => {
          s !== e && ((s = e), n.onTransitChange(e));
        },
        l = () => {
          ((o = null), c(!1));
        },
        u = () => {
          ((a = null), l());
        },
        d = (n) => {
          let i = t.getBoundingClientRect();
          if (i.width === 0 || i.height === 0) {
            u();
            return;
          }
          if (Ya(n, i)) {
            ((a = { clientX: n.clientX, clientY: n.clientY }), l());
            return;
          }
          if (n.target instanceof Node && r.contains(n.target)) {
            (o?.(n), c(!1));
            return;
          }
          if (a) {
            if (!o) {
              let n = r.getBoundingClientRect();
              o = Ma({ requireIntent: !1, buffer: 4 })({
                ...e,
                elements: { ...e.elements, domReference: t },
                placement: a.clientY > n.top + n.height / 2 ? `top` : `bottom`,
                x: a.clientX,
                y: a.clientY,
                onClose: u,
              });
            }
            (c(!0), o(n));
          }
        };
      return (
        i.addEventListener(`mousemove`, d),
        i.documentElement.addEventListener(`mouseleave`, u),
        i.addEventListener(`pointerdown`, u),
        i.defaultView?.addEventListener(`blur`, u),
        () => {
          (i.removeEventListener(`mousemove`, d),
            i.documentElement.removeEventListener(`mouseleave`, u),
            i.removeEventListener(`pointerdown`, u),
            i.defaultView?.removeEventListener(`blur`, u),
            u());
        }
      );
    }, [e, n, t]),
    n != null
  );
}
var Za, Qa;
function $a() {
  return ($a = e(() => {
    (Ja(), (Za = N()), (Qa = (0, Za.createContext)(null)));
  }))();
}
function eo({
  bounds: e,
  boundsSource: t,
  containerElement: r,
  collisionBoundaryElement: i,
  zoom: a = 1,
  isVisible: o,
  middleware: s,
  whileElementsMounted: c = n,
  rootRef: l,
  className: u,
  style: d,
  children: f,
}) {
  let p = o ? t : void 0,
    m = (0, no.useCallback)(
      () => (p ? p.getSnapshot() != null : e != null),
      [p, e],
    ),
    h = (0, no.useSyncExternalStore)(p?.subscribe ?? oo, m, m),
    g = e,
    _ = t ? 1 : a,
    v = (0, no.useContext)(Qa)?.portalContainerElement,
    y = i ?? v ?? r,
    [b, x] = (0, no.useState)(null),
    S = (0, no.useRef)({ bounds: g, zoom: _ });
  (0, no.useLayoutEffect)(() => {
    S.current = { bounds: g, zoom: _ };
  }, [g, _]);
  let C = (0, no.useMemo)(
      () =>
        r
          ? {
              contextElement: r,
              getBoundingClientRect: () => {
                let { bounds: e, zoom: n } = S.current,
                  i = t ? t.getSnapshot() : e;
                if (!i) return new DOMRect();
                let a = st(r, i.left * n, i.top * n),
                  o = st(r, (i.left + i.width) * n, (i.top + i.height) * n);
                return new DOMRect(a.x, a.y, o.x - a.x, o.y - a.y);
              },
            }
          : null,
      [t, r],
    ),
    {
      refs: w,
      floatingStyles: T,
      update: E,
      context: D,
    } = Oa({
      open: o,
      placement: `top`,
      strategy: `absolute`,
      middleware: s ?? [
        _e(ao),
        te({
          fallbackPlacements: [`bottom`],
          ...(y ? { boundary: y, padding: 12 } : {}),
        }),
        M({
          padding: y ? 12 : 8,
          ...(y ? { boundary: y, crossAxis: !0 } : {}),
        }),
      ],
      whileElementsMounted: c,
    }),
    O = Xa(D, b);
  if (
    ((0, no.useLayoutEffect)(() => {
      r && w.setPositionReference(C);
    }, [r, w, C]),
    (0, no.useLayoutEffect)(() => {
      o && !t && E();
    }, [g?.left, g?.top, g?.width, g?.height, t, o, E, _]),
    (0, no.useLayoutEffect)(() => {
      if (!o || !t || !r) return;
      let e = t.subscribe(E);
      return (E(), e);
    }, [t, r, o, E]),
    !h || !o)
  )
    return null;
  let k = (0, io.jsx)(`div`, {
    ref: l,
    className: `pointer-events-none absolute inset-0 z-30`,
    "data-popcorn-edit-toolbar-root": `true`,
    "data-popcorn-embedded-content": `true`,
    children: (0, io.jsx)(`div`, {
      ref: w.setFloating,
      className: `pointer-events-auto absolute${u ? ` ${u}` : ``}`,
      style: { ...d, ...T },
      "data-testid": `popcorn-edit-toolbar`,
      "data-popcorn-wheel-passthrough": ``,
      children: f,
    }),
  });
  return (0, io.jsxs)(`div`, {
    className: `pointer-events-none absolute inset-0 z-30`,
    children: [
      O &&
        (0, io.jsx)(to, { bounds: g, boundsSource: t, zoom: _, elementRef: x }),
      !r &&
        (0, io.jsx)(to, {
          bounds: g,
          boundsSource: t,
          zoom: _,
          elementRef: w.setReference,
          positionReference: !0,
          updatePosition: E,
        }),
      v ? (0, ro.createPortal)(k, v) : k,
    ],
  });
}
function to({
  bounds: e,
  boundsSource: t,
  zoom: n,
  elementRef: r,
  positionReference: i = !1,
  updatePosition: a,
}) {
  let o = (0, no.useSyncExternalStore)(
    t?.subscribe ?? oo,
    t?.getSnapshot ?? (() => e),
    t?.getSnapshot ?? (() => e),
  );
  return (
    (0, no.useLayoutEffect)(() => {
      a?.();
    }, [o, a, n]),
    o
      ? (0, io.jsx)(`div`, {
          ref: r,
          "aria-hidden": !0,
          className: `pointer-events-none absolute`,
          "data-testid": i
            ? `popcorn-edit-toolbar-anchor`
            : `popcorn-edit-toolbar-hover-anchor`,
          style: {
            left: (o.left + (i ? o.width / 2 : 0)) * n,
            top: i ? Math.max(8, o.top * n - ao) : o.top * n,
            width: i ? 1 : o.width * n,
            height: i ? 1 : o.height * n,
          },
        })
      : null
  );
}
var no, ro, io, ao, oo;
function so() {
  return (so = e(() => {
    (Ja(),
      (no = N()),
      (ro = w()),
      $a(),
      (io = F()),
      (ao = 12),
      (oo = () => () => {}));
  }))();
}
var co, lo, uo, fo;
function po() {
  return (po = e(() => {
    ((co = `_surface_67gbb_4`),
      (lo = `_row_67gbb_31`),
      (uo = `_separator_67gbb_63`),
      (fo = { surface: co, row: lo, separator: uo }));
  }))();
}
function mo({ fontSize: e, onChange: t, config: n }) {
  let r = dt(n ?? yo, t, (e, t) => Fe(e, t, { min: 1, max: xo })),
    i = String(e),
    [o, s] = (0, _o.useState)(i);
  (0, _o.useEffect)(() => s(i), [i]);
  let c = () => {
    let e = Number(o);
    o.trim() && Fe(n ?? yo, e, { min: 1, max: xo }) ? r(e) : s(i);
  };
  return (0, X.jsxs)(`div`, {
    className: `w-32 rounded-xl border border-token-border-default bg-token-main-surface-primary p-1 shadow-xl`,
    children: [
      n?.options?.allowCustom !== !1 &&
        (0, X.jsx)(`form`, {
          noValidate: !0,
          className: `mb-1`,
          onSubmit: (e) => {
            (e.preventDefault(), c());
          },
          children: (0, X.jsx)(`input`, {
            "aria-label": `Custom font size`,
            type: `number`,
            min: Math.max(1, n?.options?.min ?? 1),
            max: Math.min(xo, n?.options?.max ?? xo),
            step: `any`,
            value: o,
            className: a(
              `min-h-7 w-full rounded-lg border border-default bg-transparent px-2 py-1 text-sm text-default outline-none hover:border-primary-outline focus:border-ring focus:ring-1 focus:ring-ring`,
              `[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`,
            ),
            onChange: (e) => s(e.currentTarget.value),
            onBlur: () => s(i),
            onKeyDown: (e) => {
              e.key === `Escape` &&
                (s(i), e.preventDefault(), e.stopPropagation());
            },
          }),
        }),
      (n?.options?.presets ?? bo)
        .filter((e) => Fe(n ?? yo, e, { min: 1, max: xo }))
        .map((t) => {
          let n = t === e;
          return (0, X.jsx)(
            d,
            {
              asChild: !0,
              children: (0, X.jsx)(`button`, {
                type: `button`,
                "aria-pressed": n,
                onClick: () => r(t),
                className: a(
                  `flex h-7 w-full cursor-pointer items-center justify-between rounded-lg px-2 text-left text-sm`,
                  n ? `bg-info-soft text-info` : `hover:bg-primary-ghost-hover`,
                ),
                children: (0, X.jsx)(`span`, { children: t }),
              }),
            },
            t,
          );
        }),
    ],
  });
}
function ho({
  color: e,
  onChange: t,
  label: n = `Color`,
  allowNone: r = !1,
  config: i,
}) {
  let o = dt(i ?? yo, t, (e, t) =>
      Me(
        e,
        t,
        r,
        vo.map((e) => e.value),
      ),
    ),
    [s, c] = (0, _o.useState)(``),
    l = /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(s.trim());
  return (0, X.jsxs)(`div`, {
    className: fo.surface,
    style: { padding: 12, minWidth: 0 },
    children: [
      (0, X.jsx)(`p`, {
        className: `mb-2 text-xs font-medium text-token-text-secondary`,
        children: n,
      }),
      i?.options?.allowCustom === !0 &&
        (0, X.jsxs)(`form`, {
          className: `mb-3`,
          onSubmit: (e) => {
            (e.preventDefault(), e.stopPropagation(), l && o(s.trim()));
          },
          children: [
            (0, X.jsxs)(`label`, {
              className: `text-xs text-token-text-secondary`,
              children: [
                `Custom color`,
                (0, X.jsx)(`input`, {
                  "aria-label": `Custom color`,
                  placeholder: `#RRGGBB`,
                  value: s,
                  "aria-invalid": s !== `` && !l,
                  className: `mt-1 block w-36 rounded border border-token-border-default bg-token-main-surface-primary px-2 py-1 text-sm text-token-text-primary`,
                  onChange: (e) => c(e.currentTarget.value),
                }),
              ],
            }),
            (0, X.jsx)(`button`, {
              type: `submit`,
              disabled: !l,
              className: `mt-1 rounded px-2 py-1 text-xs hover:bg-primary-ghost-hover disabled:opacity-50`,
              children: `Apply color`,
            }),
          ],
        }),
      (0, X.jsxs)(`div`, {
        className: `grid grid-cols-4 gap-2`,
        children: [
          r && (!i || Me(i, null, !0))
            ? (0, X.jsx)(d, {
                asChild: !0,
                children: (0, X.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `No fill`,
                  "aria-pressed": e == null,
                  onClick: () => o(null),
                  className: a(
                    `flex size-7 cursor-pointer items-center justify-center rounded-lg border border-token-border-light bg-token-main-surface-primary text-token-text-secondary`,
                    e == null
                      ? `ring-2 ring-text-info`
                      : `hover:ring-2 hover:ring-token-border-light`,
                  ),
                  children: (0, X.jsx)(`span`, {
                    "aria-hidden": !0,
                    children: `×`,
                  }),
                }),
              })
            : null,
          (
            i?.options?.palette?.map((e) => ({
              value: e,
              label: vo.find((t) => go(t.value, e))?.label ?? e,
            })) ?? vo
          )
            .filter(
              (e) =>
                !i ||
                Me(
                  i,
                  e.value,
                  !1,
                  vo.map((e) => e.value),
                ),
            )
            .map((t) => {
              let n = e != null && go(e, t.value);
              return (0, X.jsx)(
                d,
                {
                  asChild: !0,
                  children: (0, X.jsx)(`button`, {
                    type: `button`,
                    "aria-label": t.label,
                    "aria-pressed": n,
                    onClick: () => o(t.value),
                    className: a(
                      `size-7 cursor-pointer rounded-lg border border-token-border-light`,
                      n
                        ? `ring-2 ring-text-info`
                        : `hover:ring-2 hover:ring-token-border-light`,
                    ),
                    style: { backgroundColor: t.value },
                  }),
                },
                t.value,
              );
            }),
        ],
      }),
    ],
  });
}
function go(e, t) {
  return e.toUpperCase() === t.toUpperCase();
}
var _o, X, vo, yo, bo, xo;
function So() {
  return (So = e(() => {
    (po(),
      lt(),
      ve(),
      l(),
      k(),
      (_o = N()),
      ct(),
      (X = F()),
      (vo = [
        { label: `White`, value: `#FFFFFF` },
        { label: `Black`, value: `#000000` },
        { label: `Gray`, value: `#64748B` },
        { label: `Red`, value: `#EF4444` },
        { label: `Orange`, value: `#F97316` },
        { label: `Yellow`, value: `#EAB308` },
        { label: `Green`, value: `#22C55E` },
        { label: `Blue`, value: `#3B82F6` },
        { label: `Purple`, value: `#A855F7` },
      ]),
      (yo = { state: `enabled` }),
      (bo = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 32, 48, 64]),
      (xo = 409.55));
  }))();
}
function Co({
  bounds: e,
  boundsSource: t,
  containerElement: n,
  collisionBoundaryElement: r,
  zoom: i = 1,
  isVisible: o,
  items: s,
  ariaLabel: c = `Editing tools`,
  overlayContent: l,
  overlayVisible: u = !1,
  overlayWidth: d,
  onKeyDown: f,
}) {
  let [p, m] = (0, Do.useState)(() => typeof window > `u`),
    [h, g] = (0, Do.useState)(null),
    _ = (0, Do.useCallback)((e) => {
      (e.preventDefault(), e.stopPropagation());
    }, []);
  return (
    (0, Do.useEffect)(() => {
      if (typeof window > `u`) {
        m(!0);
        return;
      }
      if (!o) {
        m(!1);
        return;
      }
      m(!0);
    }, [o]),
    (!e && !t) || !o || (s.length === 0 && !u)
      ? null
      : (0, Z.jsx)(eo, {
          bounds: e,
          boundsSource: t,
          containerElement: n,
          collisionBoundaryElement: r,
          zoom: i,
          isVisible: o,
          rootRef: g,
          children: (0, Z.jsx)(`div`, {
            className: a(
              `transition-all duration-150 ease-out`,
              p ? `translate-y-0 opacity-100` : `translate-y-2 opacity-0`,
            ),
            children: (0, Z.jsxs)(qt, {
              ariaLabel: c,
              onKeyDown: f,
              children: [
                (0, Z.jsx)(`div`, {
                  "aria-hidden": u,
                  inert: u,
                  style:
                    u && d != null
                      ? { width: `min(${d}px, calc(100vw - 32px))` }
                      : void 0,
                  className: a(
                    `flex h-full items-center transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none`,
                    u
                      ? `pointer-events-none scale-[0.98] opacity-0`
                      : `scale-100 opacity-100`,
                  ),
                  children: s.map((e) => {
                    switch (e.kind) {
                      case `button`:
                        return (0, Z.jsx)(
                          Jt,
                          {
                            actionId: e.id,
                            label: e.label,
                            icon: e.icon,
                            hideLabel: e.hideLabel,
                            isActive: e.isActive,
                            isDisabled: e.isDisabled,
                            disabledReason: e.disabledReason,
                            subLabel: e.subLabel,
                            iconClassName: e.iconClassName,
                            labelClassName: e.labelClassName,
                            onClick: (t) => {
                              (_(t), e.onClick?.());
                            },
                          },
                          e.id,
                        );
                      case `popover`:
                        return (0, Z.jsx)(
                          Yt,
                          {
                            actionId: e.id,
                            label: e.label,
                            icon: e.icon,
                            hideLabel: e.hideLabel,
                            isDisabled: e.isDisabled,
                            disabledReason: e.disabledReason,
                            subLabel: e.subLabel,
                            align: e.align,
                            portalContainerElement: h,
                            children: e.content,
                          },
                          e.id,
                        );
                      case `separator`:
                        return (0, Z.jsx)(Xt, {}, e.id);
                    }
                  }),
                }),
                (0, Z.jsx)(`div`, {
                  "aria-hidden": !u,
                  className: a(
                    `absolute inset-1 transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none`,
                    u
                      ? `pointer-events-auto scale-100 opacity-100`
                      : `pointer-events-none scale-[0.98] opacity-0`,
                  ),
                  children: l,
                }),
              ],
            }),
          }),
        })
  );
}
function wo({
  bounds: e,
  boundsSource: t,
  zoom: n,
  isVisible: r,
  selectionRangeAddress: i,
  runWorksheetEdit: a,
  formatting: o,
  manualEditUiEnabled: s = !1,
  isInspectorOpen: c = !1,
  selectionActions: l,
  selectionKey: u,
  shortcutScopeElement: f,
  onDismiss: p,
  onToggleInspector: m,
  onAskSelectionContext: h,
  onCommentSelection: g,
  config: _,
}) {
  let v = (0, Do.useContext)(Qa),
    [y, b] = (0, Do.useState)(``),
    [x, S] = (0, Do.useState)(!1),
    C = (0, Do.useRef)(null),
    w = (0, Do.useMemo)(
      () =>
        ko.flatMap((e) =>
          Ao.map((t) => {
            let n = et[e];
            return {
              key: `${e}-${t}`,
              label: `${e} shade ${t}`,
              hex: n?.[t] ?? `#000000`,
            };
          }),
        ),
      [],
    ),
    T = (0, Do.useCallback)(
      (e) => {
        i &&
          a &&
          (!_ ||
            Me(
              _.controls.fill,
              e,
              !1,
              w.map((e) => e.hex),
            )) &&
          a(`applyRangeFill`, { rangeAddress: i, hex: e });
      },
      [a, i, _, w],
    ),
    E = (0, Do.useCallback)(
      (e) => {
        i &&
          a &&
          (!_ ||
            Me(
              _.controls.textColor,
              e,
              !1,
              w.map((e) => e.hex),
            )) &&
          a(`applyRangeFontColor`, { rangeAddress: i, hex: e });
      },
      [a, i, _, w],
    ),
    D =
      s &&
      (_ == null ||
        (_.enabled && _.controls.askForChange.state === `enabled`)) &&
      r &&
      !x &&
      l != null,
    O = l?.onAskForEditShown;
  (0, Do.useEffect)(() => {
    D && u != null && C.current !== u && O != null && ((C.current = u), O());
  }, [D, O, u]);
  let k = (0, Do.useCallback)(
    (e) => {
      l &&
        (!_ || (_.enabled && _.controls.askForChange.state === `enabled`)) &&
        (l.startAskChat(e), l.opensAnnotationEditor || S(!0));
    },
    [l, _],
  );
  un({
    enabled: D,
    onClick: k,
    shortcutScopeElement: v?.portalContainerElement ?? f,
  });
  let A = () => {
      (b(``), S(!1), p?.());
    },
    j = (e, t) => {
      l &&
        y.trim() &&
        (!_ || (_.enabled && _.controls.askForChange.state === `enabled`)) &&
        (((t
          ? l.defaultSubmitMode !== `saved`
          : l.defaultSubmitMode === `saved`) &&
          l.savedSubmitDisabled) ||
          (l.submitAskChat(y, e, t), A()));
    };
  if (s) {
    let s = i != null && o != null,
      u = [
        ...(l
          ? [
              {
                kind: `button`,
                id: `ask-chat`,
                label: l?.askForEditLabel ?? `Ask for change`,
                subLabel: (0, Z.jsx)(`span`, {
                  className: `text-[11px] leading-none text-token-text-tertiary`,
                  children: dn(),
                }),
                onClick: () => k(`ask_codex_button`),
              },
              ...(s || m
                ? [{ kind: `separator`, id: `ask-chat-separator` }]
                : []),
            ]
          : []),
        ...(s
          ? [
              {
                kind: `button`,
                id: `bold`,
                label: `Bold`,
                icon: Xe,
                hideLabel: !0,
                isActive: o.bold,
                onClick: () => {
                  a?.(`toggleRangeBold`, { rangeAddress: i, value: !o.bold });
                },
              },
              {
                kind: `popover`,
                id: `text-color`,
                label: `Text color`,
                hideLabel: !0,
                subLabel: (0, Z.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `block size-4 rounded-full border border-token-border-light`,
                  style: { backgroundColor: o.fontColor },
                }),
                align: `center`,
                content: (0, Z.jsx)(ho, {
                  config: _?.controls.textColor,
                  color: o.fontColor,
                  label: `Text color`,
                  onChange: (e) => {
                    e != null && E(e);
                  },
                }),
              },
              {
                kind: `popover`,
                id: `text-size`,
                label: `Text size`,
                hideLabel: !0,
                subLabel: (0, Z.jsxs)(`span`, {
                  "aria-hidden": !0,
                  className: `inline-flex items-center gap-0.5`,
                  children: [
                    (0, Z.jsx)(`span`, {
                      className: `text-sm font-medium text-token-text-primary`,
                      children: o.fontSize,
                    }),
                    (0, Z.jsx)(Ge, {
                      className: `size-3 text-token-text-secondary`,
                    }),
                  ],
                }),
                align: `center`,
                content: (0, Z.jsx)(mo, {
                  config: _?.controls.fontSize,
                  fontSize: o.fontSize,
                  onChange: (e) => {
                    a?.(`applyRangeFontSize`, { rangeAddress: i, size: e });
                  },
                }),
              },
            ]
          : []),
        ...(m
          ? [
              ...(s
                ? [{ kind: `separator`, id: `style-picker-separator` }]
                : []),
              {
                kind: `button`,
                id: `style-picker`,
                label: `Open style picker`,
                icon: qe,
                hideLabel: !0,
                isActive: c,
                onClick: m,
              },
            ]
          : []),
        ...(g
          ? [
              { kind: `separator`, id: `comment-separator` },
              {
                kind: `button`,
                id: `comment`,
                label: `Comment`,
                icon: Ke,
                hideLabel: !0,
                onClick: g,
              },
            ]
          : []),
      ],
      d = x && (_ == null || _.controls.askForChange.state === `enabled`),
      p = d
        ? (0, Z.jsxs)(`form`, {
            className: `flex h-full w-full items-center gap-2 px-1`,
            onSubmit: (e) => {
              (e.preventDefault(), e.stopPropagation(), j(`button`, !1));
            },
            onKeyDown: (e) => {
              if (
                (e.stopPropagation(),
                e.key === `Enter` && !e.nativeEvent.isComposing)
              ) {
                (e.preventDefault(), j(`keyboard`, e.metaKey || e.ctrlKey));
                return;
              }
              if (e.key !== `Escape`) return;
              e.preventDefault();
              let t = e.currentTarget.closest(`[role='toolbar']`);
              ((0, Oo.flushSync)(() => S(!1)),
                t
                  ?.querySelector(`button[data-toolbar-action='ask-chat']`)
                  ?.focus());
            },
            children: [
              (0, Z.jsx)(`input`, {
                autoFocus: !0,
                "aria-label": `Ask for change about this selection`,
                className: `min-w-0 flex-1 bg-transparent text-sm text-token-text-primary outline-none placeholder:text-token-text-tertiary`,
                placeholder: `Ask for change about this selection`,
                value: y,
                onChange: (e) => b(e.currentTarget.value),
              }),
              (0, Z.jsx)(`button`, {
                type: `submit`,
                "aria-label": `Send to Chat`,
                disabled:
                  !y.trim() ||
                  (l?.defaultSubmitMode === `saved` && l.savedSubmitDisabled),
                className: `flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-token-text-primary text-token-bg-primary transition-transform duration-100 hover:opacity-80 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:active:scale-100`,
                children: (0, Z.jsx)(Je, { className: `size-4` }),
              }),
            ],
          })
        : null;
    return (0, Z.jsx)(Co, {
      ariaLabel: x ? `Ask for change` : `Selection actions`,
      bounds: e,
      boundsSource: t,
      zoom: n,
      isVisible: r && (_?.enabled ?? !0),
      items: To(u, _),
      overlayContent: p,
      overlayVisible: d,
      onKeyDown: (e) => {
        e.key === `Escape` &&
          (e.preventDefault(),
          e.stopPropagation(),
          A(),
          f?.focus({ preventScroll: !0 }));
      },
    });
  }
  return (0, Z.jsx)(Co, {
    bounds: e,
    boundsSource: t,
    zoom: n,
    isVisible: r && (_?.enabled ?? !0),
    items: To(
      [
        { kind: `button`, id: `text-style`, label: `Text styles`, icon: Ve },
        {
          kind: `button`,
          id: `bold`,
          label: `Bold`,
          icon: Xe,
          hideLabel: !0,
          onClick: () => {
            i && a && a(`toggleRangeBold`, { rangeAddress: i });
          },
        },
        {
          kind: `button`,
          id: `italic`,
          label: `Italic`,
          icon: He,
          hideLabel: !0,
          onClick: () => {
            i && a && a(`toggleRangeItalic`, { rangeAddress: i });
          },
        },
        { kind: `separator`, id: `text-separator` },
        {
          kind: `popover`,
          id: `fill-color`,
          label: `Fill color`,
          icon: Ye,
          hideLabel: !0,
          align: `center`,
          content: (0, Z.jsxs)(`div`, {
            "data-walnut-edit-popover": `true`,
            className: `rounded-lg border border-token-border-light bg-white p-3 shadow-xl`,
            children: [
              (0, Z.jsx)(`p`, {
                className: `mb-2 text-xs font-medium text-token-text-secondary`,
                children: `Background color`,
              }),
              (0, Z.jsx)(`div`, {
                className: `grid grid-cols-7 gap-1`,
                children: Eo(w, _?.controls.fill).map((e) =>
                  (0, Z.jsx)(
                    d,
                    {
                      asChild: !0,
                      children: (0, Z.jsx)(`button`, {
                        type: `button`,
                        disabled:
                          _ != null && _.controls.fill.state !== `enabled`,
                        className: `focus-visible:ring-token-focus h-5 w-5 rounded-[2px] border border-black/10 transition hover:scale-105 focus:outline-none focus-visible:ring-2`,
                        style: { backgroundColor: e.hex },
                        onClick: (t) => {
                          (t.preventDefault(), t.stopPropagation(), T(e.hex));
                        },
                        children: (0, Z.jsx)(`span`, {
                          className: `sr-only`,
                          children: e.label,
                        }),
                      }),
                    },
                    e.key,
                  ),
                ),
              }),
            ],
          }),
        },
        {
          kind: `popover`,
          id: `text-color`,
          label: `Text color`,
          icon: qe,
          hideLabel: !0,
          align: `center`,
          content: (0, Z.jsxs)(`div`, {
            "data-walnut-edit-popover": `true`,
            className: `rounded-lg border border-token-border-light bg-white p-3 shadow-xl`,
            children: [
              (0, Z.jsx)(`p`, {
                className: `mb-2 text-xs font-medium text-token-text-secondary`,
                children: `Text color`,
              }),
              (0, Z.jsx)(`div`, {
                className: `grid grid-cols-7 gap-1`,
                children: Eo(w, _?.controls.textColor).map((e) =>
                  (0, Z.jsx)(
                    d,
                    {
                      asChild: !0,
                      children: (0, Z.jsx)(`button`, {
                        type: `button`,
                        disabled:
                          _ != null && _.controls.textColor.state !== `enabled`,
                        className: `focus-visible:ring-token-focus h-5 w-5 rounded-[2px] border border-black/10 transition hover:scale-105 focus:outline-none focus-visible:ring-2`,
                        style: { backgroundColor: e.hex },
                        onClick: (t) => {
                          (t.preventDefault(), t.stopPropagation(), E(e.hex));
                        },
                        children: (0, Z.jsx)(`span`, {
                          className: `sr-only`,
                          children: e.label,
                        }),
                      }),
                    },
                    `text-${e.key}`,
                  ),
                ),
              }),
            ],
          }),
        },
        {
          kind: `button`,
          id: `borders`,
          label: `Borders`,
          icon: Be,
          hideLabel: !0,
          onClick: () => {
            i && a && a(`applyRangeBorders`, { rangeAddress: i });
          },
        },
        { kind: `separator`, id: `ask-separator` },
        {
          kind: `button`,
          id: `ask`,
          label: `Ask`,
          subLabel: (0, Z.jsx)(`span`, {
            className: `text-[11px] leading-none text-token-text-tertiary`,
            children: `⌘I`,
          }),
          onClick: () => {
            h?.();
          },
        },
      ],
      _,
    ),
  });
}
function To(e, t) {
  if (!t) return e;
  let n = {
      bold: t.controls.bold,
      italic: t.controls.italic,
      "text-color": t.controls.textColor,
      "text-size": t.controls.fontSize,
      "fill-color": t.controls.fill,
      "style-picker": t.controls.format,
      "ask-chat": t.controls.askForChange,
      ask: t.controls.askForChange,
      comment: t.controls.comment,
    },
    r = [];
  for (let t of e) {
    if (t.kind === `separator`) {
      r.length && r.at(-1)?.kind !== `separator` && r.push(t);
      continue;
    }
    let e = n[t.id];
    e &&
      e.state !== `hidden` &&
      r.push({
        ...t,
        isDisabled: t.isDisabled || e.state !== `enabled`,
        disabledReason: e.reason,
        ...(t.kind === `button`
          ? {
              onClick: () => {
                e.state === `enabled` && !t.isDisabled && t.onClick?.();
              },
            }
          : {}),
      });
  }
  return (r.at(-1)?.kind === `separator` && r.pop(), r);
}
function Eo(e, t) {
  return (
    t?.options?.palette?.map(
      (t) =>
        e.find((e) => e.hex.toLowerCase() === t.toLowerCase()) ?? {
          key: t,
          label: t,
          hex: t,
        },
    ) ?? e
  );
}
var Do, Oo, Z, ko, Ao;
function jo() {
  return (jo = e(() => {
    (ve(),
      l(),
      k(),
      (Do = N()),
      (Oo = w()),
      yn(),
      ot(),
      so(),
      tn(),
      ze(),
      So(),
      $a(),
      (Z = F()),
      (ko = [
        `DesaturatedWarm`,
        `Purple`,
        `Red`,
        `Orange`,
        `Yellow`,
        `Green`,
        `Cyan`,
        `Blue`,
      ]),
      (Ao = [700, 600, 500, 400, 300, 200, 100]));
  }))();
}
function Mo(e, t, n) {
  return t === void 0
    ? e
    : new Promise((r, i) => {
        let a = setTimeout(() => i(Error(n)), Math.max(0, t));
        e.then(
          (e) => {
            (clearTimeout(a), r(e));
          },
          (e) => {
            (clearTimeout(a), i(e));
          },
        );
      });
}
function No(e) {
  return (e ?? []).filter((e) => e.length > 0);
}
function Po(e, t) {
  let n = e.slice(t).filter((e) => e.length > 0);
  return n.length === 0 ? null : n.length === 1 ? (n[0] ?? null) : Pe(n);
}
function Fo(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
  return !0;
}
function Io(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) {
    let r = e[n],
      i = t[n];
    if (!r || !i || !Fo(r, i)) return !1;
  }
  return !0;
}
function Lo(e) {
  let t = No(e.externalCrdtUpdates);
  return (
    e.initialCrdtState &&
      e.initialCrdtState.length > 0 &&
      t.unshift(e.initialCrdtState),
    t.length === 0 ? e.initialCrdtState : t.length === 1 ? t[0] : Pe(t)
  );
}
function Ro(e) {
  let t = No(e.externalCrdtUpdates);
  return {
    initialCrdtState: Lo({
      initialCrdtState: e.initialCrdtState,
      externalCrdtUpdates: t,
    }),
    bootstrappedExternalCrdtUpdates: t,
  };
}
function zo(e) {
  let t = No(e.updates),
    n = e.bootstrapState.bootstrappedExternalCrdtUpdates;
  if (n.length === 0 || t.length < n.length) return t;
  for (let e = 0; e < n.length; e += 1) {
    let r = n[e],
      i = t[e];
    if (!r || !i || !Fo(r, i)) return t;
  }
  return t.slice(n.length);
}
function Bo(e, t) {
  return e instanceof Error && e.message.trim().length > 0
    ? e.message
    : `Failed to restore external ${t.toLowerCase()} edits.`;
}
function Vo({ initialCrdtState: e, externalCrdtUpdates: t }) {
  let n = (0, Wo.useRef)(null);
  n.current ??= Ro({ initialCrdtState: e, externalCrdtUpdates: t });
  let r = n.current;
  return {
    initialCrdtState: r.initialCrdtState,
    externalCrdtUpdates: zo({ bootstrapState: r, updates: t }),
  };
}
function Ho({
  artifactLabel: e,
  controller: t,
  crdtDrainAttemptTimeoutMs: n,
  crdtDrainMaxAttempts: r,
  externalCrdtUpdates: i,
  onCrdtDrain: a,
  onCrdtDrainAttemptFailed: o,
  onCrdtUpdate: s,
}) {
  let c = (0, Wo.useRef)(null),
    l = (0, Wo.useRef)(i ?? []),
    [u, d] = (0, Wo.useState)(s == null),
    [f, p] = (0, Wo.useState)(null),
    m = (0, Wo.useRef)(a),
    h = (0, Wo.useRef)(o),
    g = (0, Wo.useRef)(s),
    _ = s != null,
    v = i ?? [];
  Io(l.current, v) || (l.current = v);
  let y = l.current;
  return (
    (0, Wo.useEffect)(() => {
      ((m.current = a), (h.current = o), (g.current = s));
    }, [a, o, s]),
    (0, Wo.useEffect)(() => {
      if (!t || !_) {
        d(!0);
        return;
      }
      d(!1);
      let i = !0,
        a = null,
        o = !1,
        s = [],
        c = null,
        l = null,
        u = (e) => {
          g.current?.(e);
        },
        f = t.subscribeCrdtUpdates((e) => {
          if (a == null) {
            s.push(new Uint8Array(e));
            return;
          }
          if (!o) {
            (u(Pe([a, e])), (o = !0));
            return;
          }
          u(e);
        }),
        p = (e) => {
          ((a = new Uint8Array(e)),
            s.length > 0 && (u(Pe([a, ...s])), (o = !0), (s.length = 0)),
            i && d(!0));
        },
        v = () => {
          c = t
            .requestCrdtSnapshot()
            .then(p)
            .catch((e) => {
              !i || e instanceof rt || (l = setTimeout(v, qo));
            });
        };
      return (
        v(),
        () => {
          ((i = !1), l != null && clearTimeout(l));
          let o = 0,
            u = () => (
              (o += 1),
              Mo(
                (async () => {
                  let e = t.flushCrdtUpdates?.() ?? Promise.resolve();
                  (await Promise.all([e, c ?? Promise.resolve()]),
                    s.length > 0 &&
                      a == null &&
                      p(await t.requestCrdtSnapshot()),
                    f());
                })(),
                n,
                `${e} CRDT drain attempt timed out.`,
              ).catch((e) => {
                if ((h.current?.(), e instanceof rt)) {
                  f();
                  return;
                }
                if (r !== void 0 && o >= Math.max(1, r)) throw (f(), e);
                return new Promise((e) => {
                  setTimeout(e, qo);
                }).then(u);
              })
            ),
            d = u();
          (m.current?.(d), d.catch(() => void 0));
        }
      );
    }, [e, t, n, r, _]),
    (0, Wo.useEffect)(() => {
      if (!t) return;
      let n = !1,
        r = !1,
        i = [],
        a = [],
        o = async () => {
          if (!(n || r)) {
            r = !0;
            try {
              for (; !n; ) {
                let r = a,
                  o = 0;
                for (; o < i.length && o < r.length && Fo(i[o], r[o]); ) o += 1;
                let s = r.length - o;
                if (
                  (p(
                    s >= Ko
                      ? { kind: `restoring`, pendingUpdateCount: s }
                      : null,
                  ),
                  s === 0)
                ) {
                  i = r;
                  return;
                }
                try {
                  let e = Po(r, o);
                  e && (await t.applyCrdtUpdate(e));
                } catch (t) {
                  if (n) return;
                  if (!Io(r, a)) continue;
                  p({
                    kind: `failed`,
                    artifactLabel: e,
                    errorMessage: Bo(t, e),
                    pendingUpdateCount: s,
                  });
                  return;
                }
                if (n) return;
                i = r;
              }
            } finally {
              r = !1;
            }
          }
        },
        s = (e) => {
          ((a = e), o());
        };
      return (
        (c.current = s),
        () => {
          ((n = !0), c.current === s && (c.current = null));
        }
      );
    }, [e, t]),
    (0, Wo.useEffect)(() => {
      c.current?.(y);
    }, [e, t, y]),
    { crdtPublishingReady: u, restoreState: f }
  );
}
function Uo({ artifactLabel: e, restoreState: t }) {
  return t
    ? (0, Go.jsx)(`div`, {
        className: `absolute inset-0 z-10 flex items-end bg-token-bg-primary/35 p-3 backdrop-blur-[2px]`,
        children: (0, Go.jsx)(`div`, {
          className: a(
            `w-full rounded-xl border px-3 py-2 text-xs shadow-lg`,
            t.kind === `failed`
              ? `border-token-border-default bg-token-bg-primary text-token-editor-warning-foreground`
              : `border-token-border-default bg-token-bg-primary text-token-text-secondary`,
          ),
          role: t.kind === `failed` ? `alert` : `status`,
          children:
            t.kind === `failed`
              ? (0, Go.jsxs)(`div`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Go.jsxs)(`div`, {
                      className: `font-medium text-token-text-primary`,
                      children: [
                        `Could not restore `,
                        e.toLowerCase(),
                        ` edits`,
                      ],
                    }),
                    (0, Go.jsxs)(`div`, {
                      children: [
                        t.errorMessage,
                        ` Pending CRDT updates:`,
                        ` `,
                        t.pendingUpdateCount,
                        `.`,
                      ],
                    }),
                  ],
                })
              : (0, Go.jsxs)(`div`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Go.jsxs)(`div`, {
                      className: `font-medium text-token-text-primary`,
                      children: [`Restoring `, e.toLowerCase(), ` edits`],
                    }),
                    (0, Go.jsxs)(`div`, {
                      children: [
                        `Compacting and applying `,
                        t.pendingUpdateCount,
                        ` CRDT updates.`,
                      ],
                    }),
                  ],
                }),
        }),
      })
    : null;
}
var Wo, Go, Ko, qo;
function Jo() {
  return (Jo = e(() => {
    (k(), (Wo = N()), Ie(), nt(), (Go = F()), (Ko = 500), (qo = 250));
  }))();
}
function Yo(e) {
  return e === `codex` ? Xo : mt(e);
}
var Xo;
function Zo() {
  return (Zo = e(() => {
    (bt(),
      (Xo = {
        ...xt,
        "--color-token-main-surface-primary": `var(--color-surface)`,
        "--color-token-side-bar-background": `var(--color-surface)`,
        "--color-background-accent": `var(--color-background-info-soft)`,
        "--color-background-accent-hover": `var(--color-background-info-soft)`,
        "--color-background-accent-active": `var(--color-background-info-soft)`,
        "--interactive-bg-secondary-hover": `var(--color-background-primary-ghost-hover)`,
        "--interactive-bg-secondary-press": `var(--color-background-primary-ghost-active)`,
        "--color-token-bg-primary": `var(--color-surface)`,
        "--color-token-bg-secondary": `var(--color-surface-secondary)`,
        "--color-token-bg-tertiary": `var(--color-surface-tertiary)`,
        "--color-token-charts-blue": `var(--color-blue)`,
        "--color-token-interactive-bg-secondary-hover": `var(--interactive-bg-secondary-hover)`,
        "--color-token-interactive-bg-secondary-press": `var(--interactive-bg-secondary-press)`,
        "--color-token-interactive-bg-secondary-selected": `var(--color-background-primary-soft-active)`,
        "--color-token-interactive-bg-accent-muted-hover": `var(--color-background-info-soft)`,
        "--color-token-interactive-bg-accent-muted-press": `var(--color-background-info-soft)`,
        "--color-token-foreground": `var(--color-text)`,
        "--color-token-description-foreground": `var(--color-text-tertiary)`,
        "--color-token-interactive-label-secondary-default": `var(--color-token-text-primary)`,
        "--color-token-interactive-label-accent-default": `var(--color-token-text-link-foreground)`,
        "--color-token-focus-border": `var(--color-ring)`,
        "--color-token-list-hover-background": `var(--color-background-primary-ghost-hover)`,
        "--color-token-text-primary": `var(--color-text)`,
        "--color-token-text-secondary": `var(--color-text-secondary)`,
        "--color-token-text-tertiary": `var(--color-text-tertiary)`,
        "--color-token-border-default": `var(--color-border)`,
        "--color-token-border-light": `var(--color-border-subtle)`,
      }));
  }))();
}
function Qo(e) {
  let t = (0, es.c)(7),
    { reviewTools: n, children: r } = e,
    i = n?.batch,
    a = n?.annotation.handleRef,
    o;
  t[0] !== i || t[1] !== r || t[2] !== a?.current || t[3] !== n
    ? ((o = r(
        n == null
          ? void 0
          : {
              drawing: n.drawing,
              annotation: n.annotation,
              reviewBarUsesFullViewport: !0,
              reviewBar:
                i == null
                  ? void 0
                  : (e) => {
                      let {
                          annotationMode: t,
                          isAnnotationInteractionActive: n,
                          onExitAnnotationMode: r,
                          onAnnotationsSubmitted: o,
                        } = e,
                        { comments: s, hostId: c, onCancel: l, ...u } = i,
                        d = s.flatMap($o);
                      return (0, ts.jsx)(Rt, {
                        ...u,
                        annotationCount: s.length,
                        isAnnotating: t,
                        isAnnotationInteractionActive: n,
                        previewContent:
                          s.length === 0
                            ? void 0
                            : (0, ts.jsx)(ht, {
                                commentAttachments: s,
                                cwd: null,
                                hostId: c,
                              }),
                        onNavigate: (e) => a?.current?.navigateAnnotation(e, d),
                        onSend: () => u.onSend(o),
                        onCancel: () => {
                          if (r() !== !1 && l() !== !1)
                            for (let e of d) a?.current?.dismissAnnotation(e);
                        },
                      });
                    },
            },
      )),
      (t[0] = i),
      (t[1] = r),
      (t[2] = a?.current),
      (t[3] = n),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] === o
      ? (s = t[6])
      : ((s = (0, ts.jsx)(zt, { children: o })), (t[5] = o), (t[6] = s)),
    s
  );
}
function $o(e) {
  return e.localArtifactAnnotationContext?.annotationId ?? [];
}
var es, ts;
function ns() {
  return (ns = e(() => {
    ((es = H()), Ct(), Bt(), (ts = F()));
  }))();
}
function rs(e) {
  let t = (0, is.c)(3),
    n = e[`aria-pressed`] === !0 ? `accentSubtle` : `field`,
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = (0, as.jsx)(u, { ...e, color: n, size: `field` })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
var is, as;
function os() {
  return (os = e(() => {
    ((is = H()), y(), (as = F()));
  }))();
}
function ss(e) {
  let t = (0, cs.c)(9),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ title: r, ...n } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = r ?? n[`aria-label`],
    a = n[`aria-expanded`] === !0 || n[`aria-expanded`] === `true`,
    o;
  t[3] === n
    ? (o = t[4])
    : ((o = (0, ls.jsx)(u, { ...n })), (t[3] = n), (t[4] = o));
  let s;
  return (
    t[5] !== i || t[6] !== a || t[7] !== o
      ? ((s = (0, ls.jsx)(A, {
          tooltipContent: i,
          sideOffset: 8,
          triggerPopupOpen: a,
          children: o,
        })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s))
      : (s = t[8]),
    s
  );
}
var cs, ls;
function us() {
  return (us = e(() => {
    ((cs = H()), y(), C(), (ls = F()));
  }))();
}
var ds, fs;
function ps() {
  return (ps = e(() => {
    ((ds = `_picker_1ul8o_2`), (fs = { picker: ds }));
  }))();
}
function ms(e) {
  let t = (0, _s.c)(19),
    {
      label: n,
      color: r,
      onChange: i,
      palette: a,
      variant: o,
      disabled: s,
      disabledReason: c,
      allowCustom: l,
      side: u,
    } = e,
    d = o === void 0 ? `field` : o,
    f = l === void 0 || l,
    p;
  t[0] !== r || t[1] !== s || t[2] !== c || t[3] !== n || t[4] !== d
    ? ((p = (0, Q.jsx)(j, {
        asChild: !0,
        children:
          d === `toolbar`
            ? (0, Q.jsx)(ss, {
                color: `ghostActive`,
                size: `formatToolbarIcon`,
                "aria-label": n,
                "aria-description": s ? c : void 0,
                title: s ? c : void 0,
                disabled: s,
                children: (0, Q.jsx)(`span`, {
                  className: `size-4 shrink-0 rounded-full ring-1 ring-border-subtle ring-inset`,
                  style: { backgroundColor: r ?? void 0 },
                }),
              })
            : (0, Q.jsxs)(rs, {
                className: `w-full`,
                "aria-label": n,
                "aria-description": s ? c : void 0,
                title: s ? c : void 0,
                disabled: s,
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `size-3.25 shrink-0 rounded-full ring-1 ring-border-subtle ring-inset`,
                    style: { backgroundColor: r ?? void 0 },
                  }),
                  (0, Q.jsx)(`span`, {
                    className: `min-w-0 flex-1 truncate text-start font-normal`,
                    children:
                      d === `field` &&
                      (r?.toUpperCase() ??
                        (0, Q.jsx)(h, {
                          id: `presentationEditor.mixed`,
                          defaultMessage: `Mixed`,
                          description: `A formatting value differs across selected objects or table cells`,
                        })),
                  }),
                  (0, Q.jsx)(ae, {}),
                ],
              }),
      })),
      (t[0] = r),
      (t[1] = s),
      (t[2] = c),
      (t[3] = n),
      (t[4] = d),
      (t[5] = p))
    : (p = t[5]);
  let m = u === `bottom` ? `end` : `start`,
    g;
  t[6] !== f || t[7] !== r || t[8] !== n || t[9] !== i || t[10] !== a
    ? ((g = (0, Q.jsx)(hs, {
        color: r,
        label: n,
        palette: a,
        allowCustom: f,
        onChange: i,
      })),
      (t[6] = f),
      (t[7] = r),
      (t[8] = n),
      (t[9] = i),
      (t[10] = a),
      (t[11] = g))
    : (g = t[11]);
  let _;
  t[12] !== u || t[13] !== m || t[14] !== g
    ? ((_ = (0, Q.jsx)(ue, {
        "data-popcorn-edit-toolbar-root": `true`,
        side: u,
        align: m,
        size: `content`,
        variant: `menu`,
        disablePadding: !0,
        children: g,
      })),
      (t[12] = u),
      (t[13] = m),
      (t[14] = g),
      (t[15] = _))
    : (_ = t[15]);
  let v;
  return (
    t[16] !== p || t[17] !== _
      ? ((v = (0, Q.jsxs)(de, { children: [p, _] })),
        (t[16] = p),
        (t[17] = _),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
function hs(e) {
  let t = (0, _s.c)(27),
    { palette: n, color: r, label: i, onChange: a, allowCustom: o } = e,
    s = o === void 0 || o,
    l = E(),
    u = r ?? ``,
    d;
  t[0] !== r || t[1] !== u
    ? ((d = { baseColor: r, value: u }), (t[0] = r), (t[1] = u), (t[2] = d))
    : (d = t[2]);
  let [f, p] = (0, vs.useState)(d),
    m = f.baseColor === r ? f.value : (r ?? ``),
    g = m || `#000000`,
    [v, y] = (0, vs.useState)(!1),
    b = (0, vs.useRef)(null),
    x = (0, vs.useRef)(!1),
    S;
  t[3] !== r || t[4] !== a
    ? ((S = (e) => {
        let t = e.trim().replace(/^#/, ``);
        if (/^(?:[\da-f]{3}|[\da-f]{6})$/i.test(t)) {
          let e = `#${(t.length === 3 ? t.split(``).map(gs).join(``) : t).toUpperCase()}`;
          (p({ baseColor: r, value: e }), e !== r?.toUpperCase() && a(e));
        } else p({ baseColor: r, value: r ?? `` });
      }),
      (t[3] = r),
      (t[4] = a),
      (t[5] = S))
    : (S = t[5]);
  let C = S,
    w;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = () => () => b.current?.abort()), (t[6] = w))
    : (w = t[6]);
  let T;
  t[7] !== s ||
  t[8] !== r ||
  t[9] !== C ||
  t[10] !== l ||
  t[11] !== i ||
  t[12] !== a ||
  t[13] !== g ||
  t[14] !== m
    ? ((T =
        s &&
        (0, Q.jsxs)(Q.Fragment, {
          children: [
            (0, Q.jsxs)(`div`, {
              className: `relative`,
              children: [
                (0, Q.jsx)(`div`, {
                  role: `group`,
                  "aria-label": i,
                  onPointerDown: (e) => {
                    ((x.current = !1),
                      e.currentTarget.setPointerCapture(e.pointerId));
                  },
                  onPointerUp: () => C(g),
                  onPointerCancel: () => p({ baseColor: r, value: r ?? `` }),
                  onKeyDownCapture: () => {
                    x.current = !0;
                  },
                  children: (0, Q.jsx)(Ht, {
                    className: fs.picker,
                    color: g,
                    onChange: (e) => {
                      (p({ baseColor: r, value: e }),
                        x.current &&
                          e.toUpperCase() !== r?.toUpperCase() &&
                          a(e));
                    },
                  }),
                }),
                (0, Q.jsx)(rs, {
                  className: `absolute right-0 bottom-0 w-12.5 justify-center`,
                  disabled: typeof EyeDropper > `u`,
                  "aria-label": l.formatMessage({
                    id: `presentationEditor.pickScreenColor`,
                    defaultMessage: `Pick color from screen`,
                    description: `Start the screen eyedropper to select a color`,
                  }),
                  onClick: () => {
                    if (typeof EyeDropper > `u`) return;
                    let e = new AbortController();
                    ((b.current = e),
                      y(!1),
                      new EyeDropper()
                        .open({ signal: e.signal })
                        .then(
                          (e) => a(e.sRGBHex),
                          (e) => {
                            (e instanceof DOMException &&
                              e.name === `AbortError`) ||
                              y(!0);
                          },
                        )
                        .finally(() => {
                          b.current = null;
                        }));
                  },
                  children: (0, Q.jsx)(c, { asset: _ }),
                }),
              ],
            }),
            (0, Q.jsxs)(`label`, {
              className: `flex flex-col gap-1.5 text-xs text-secondary`,
              children: [
                (0, Q.jsx)(h, {
                  id: `presentationEditor.hex`,
                  defaultMessage: `HEX`,
                  description: `Hexadecimal color value label`,
                }),
                (0, Q.jsx)(`input`, {
                  className: `h-8 w-full min-w-0 rounded-md border border-default bg-transparent px-2 text-sm leading-4.5 text-default outline-none focus:border-ring`,
                  "aria-label": i,
                  value: m,
                  spellCheck: !1,
                  onChange: (e) =>
                    p({ baseColor: r, value: e.currentTarget.value }),
                  onBlur: () => C(m),
                  onKeyDown: (e) => {
                    (e.key === `Escape` && p({ baseColor: r, value: r ?? `` }),
                      e.key === `Enter` &&
                        (e.preventDefault(), e.currentTarget.blur()));
                  },
                }),
              ],
            }),
          ],
        })),
      (t[7] = s),
      (t[8] = r),
      (t[9] = C),
      (t[10] = l),
      (t[11] = i),
      (t[12] = a),
      (t[13] = g),
      (t[14] = m),
      (t[15] = T))
    : (T = t[15]);
  let D;
  t[16] !== s || t[17] !== l || t[18] !== a || t[19] !== n
    ? ((D =
        n != null &&
        n.length > 0 &&
        (0, Q.jsxs)(Q.Fragment, {
          children: [
            s &&
              (0, Q.jsx)(`div`, {
                className: `flex h-4 items-center`,
                children: (0, Q.jsx)(`div`, {
                  className: `h-px w-full bg-border-subtle`,
                }),
              }),
            (0, Q.jsx)(`div`, {
              className: `grid w-fit grid-cols-6 gap-2`,
              children: n.map((e, t) =>
                (0, Q.jsx)(
                  `button`,
                  {
                    className: `size-7 cursor-interaction rounded-sm border border-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,
                    style: { backgroundColor: e },
                    "aria-label": l.formatMessage(
                      {
                        id: `artifactEditor.presetColor`,
                        defaultMessage: `Preset color {color}`,
                        description: `Apply a color from the artifact editor palette`,
                      },
                      { color: e },
                    ),
                    onClick: () => a(e),
                  },
                  t,
                ),
              ),
            }),
          ],
        })),
      (t[16] = s),
      (t[17] = l),
      (t[18] = a),
      (t[19] = n),
      (t[20] = D))
    : (D = t[20]);
  let O;
  t[21] === v
    ? (O = t[22])
    : ((O =
        v &&
        (0, Q.jsx)(`p`, {
          role: `alert`,
          className: `text-base text-danger`,
          children: (0, Q.jsx)(h, {
            id: `presentationEditor.screenColorFailed`,
            defaultMessage: `Could not pick a screen color`,
            description: `The screen eyedropper failed to open or read a color`,
          }),
        })),
      (t[21] = v),
      (t[22] = O));
  let k;
  return (
    t[23] !== T || t[24] !== D || t[25] !== O
      ? ((k = (0, Q.jsxs)(`div`, {
          ref: w,
          className: `flex w-62 flex-col gap-3 p-2`,
          children: [T, D, O],
        })),
        (t[23] = T),
        (t[24] = D),
        (t[25] = O),
        (t[26] = k))
      : (k = t[26]),
    k
  );
}
function gs(e) {
  return e + e;
}
var _s, vs, Q;
function ys() {
  return (ys = e(() => {
    ((_s = H()),
      x(),
      (vs = N()),
      Vt(),
      v(),
      T(),
      me(),
      se(),
      os(),
      us(),
      ps(),
      (Q = F()));
  }))();
}
var bs, xs, Ss, Cs, ws;
function Ts() {
  return (Ts = e(() => {
    ((bs = `_pairedFields_tgupj_1`),
      (xs = `_column_tgupj_6`),
      (Ss = `_section_tgupj_14`),
      (Cs = `_sections_tgupj_19`),
      (ws = { pairedFields: bs, column: xs, section: Ss, sections: Cs }));
  }))();
}
function Es(e) {
  let t = (0, Ds.c)(17),
    {
      className: n,
      title: r,
      action: i,
      children: o,
      layout: s,
      collapsed: c,
    } = e,
    l = s === void 0 ? `column` : s,
    u = c !== void 0 && c,
    d = l === `column` && ws.column,
    f =
      l === `row`
        ? `grid grid-cols-2 items-center gap-2`
        : `flex flex-col gap-2`,
    p;
  t[0] !== n || t[1] !== d || t[2] !== f
    ? ((p = a(n, ws.section, `min-w-0`, d, f)),
      (t[0] = n),
      (t[1] = d),
      (t[2] = f),
      (t[3] = p))
    : (p = t[3]);
  let m;
  t[4] !== i || t[5] !== u || t[6] !== l || t[7] !== r
    ? ((m =
        r != null &&
        (0, Os.jsxs)(`h3`, {
          className: a(
            `relative flex min-h-8 min-w-0 items-center text-xs leading-4.5 font-medium text-default select-none`,
            l === `column` && !u && `mb-1`,
            i != null && `pe-10`,
          ),
          children: [
            r,
            i != null &&
              (0, Os.jsx)(`span`, {
                className: `absolute inset-y-0 end-0 flex items-center`,
                children: i,
              }),
          ],
        })),
      (t[4] = i),
      (t[5] = u),
      (t[6] = l),
      (t[7] = r),
      (t[8] = m))
    : (m = t[8]);
  let h;
  t[9] !== o || t[10] !== l
    ? ((h =
        l === `row`
          ? (0, Os.jsx)(`div`, { className: `min-w-0`, children: o })
          : o),
      (t[9] = o),
      (t[10] = l),
      (t[11] = h))
    : (h = t[11]);
  let g;
  return (
    t[12] !== u || t[13] !== p || t[14] !== m || t[15] !== h
      ? ((g = (0, Os.jsxs)(`section`, {
          className: p,
          "data-collapsed": u,
          children: [m, h],
        })),
        (t[12] = u),
        (t[13] = p),
        (t[14] = m),
        (t[15] = h),
        (t[16] = g))
      : (g = t[16]),
    g
  );
}
var Ds, Os;
function ks() {
  return (ks = e(() => {
    ((Ds = H()), k(), Ts(), (Os = F()));
  }))();
}
function As(e) {
  let t = (0, js.c)(10),
    { enabled: n, label: r, disabled: i, disabledReason: a, onClick: o } = e,
    l = i ? a : void 0,
    d = i ? a : void 0,
    f = n ? s : p,
    m;
  t[0] === f
    ? (m = t[1])
    : ((m = (0, Ms.jsx)(c, { asset: f })), (t[0] = f), (t[1] = m));
  let h;
  return (
    t[2] !== i ||
    t[3] !== n ||
    t[4] !== r ||
    t[5] !== o ||
    t[6] !== l ||
    t[7] !== d ||
    t[8] !== m
      ? ((h = (0, Ms.jsx)(u, {
          className: `me-px`,
          size: `iconCircle`,
          color: `ghostActive`,
          "aria-label": r,
          "aria-expanded": n,
          disabled: i,
          title: l,
          "aria-description": d,
          onClick: o,
          children: m,
        })),
        (t[2] = i),
        (t[3] = n),
        (t[4] = r),
        (t[5] = o),
        (t[6] = l),
        (t[7] = d),
        (t[8] = m),
        (t[9] = h))
      : (h = t[9]),
    h
  );
}
var js, Ms;
function Ns() {
  return (Ns = e(() => {
    ((js = H()), i(), B(), y(), T(), (Ms = F()));
  }))();
}
function Ps(e) {
  let t = (0, Is.c)(54),
    {
      label: n,
      value: r,
      onChange: i,
      presets: a,
      min: o,
      max: s,
      suffix: c,
      side: l,
      disabled: d,
      disabledReason: f,
    } = e,
    p = o === void 0 ? 0 : o,
    m = l === void 0 ? `bottom` : l,
    h = E(),
    g = (0, Ls.useRef)(null),
    _ = (0, Ls.useRef)(null),
    v = r == null ? `` : String(Math.round(r * 100) / 100),
    y;
  t[0] !== v || t[1] !== r
    ? ((y = { base: r, text: v }), (t[0] = v), (t[1] = r), (t[2] = y))
    : (y = t[2]);
  let [b, x] = (0, Ls.useState)(y);
  b.base !== r && x({ base: r, text: v });
  let C = b.base === r ? b.text : v,
    w = d ? f : void 0,
    T = d ? f : void 0,
    D;
  t[3] === r
    ? (D = t[4])
    : ((D = (e) => x({ base: r, text: e.currentTarget.value })),
      (t[3] = r),
      (t[4] = D));
  let O;
  t[5] === h
    ? (O = t[6])
    : ((O = h.formatMessage({
        id: `presentationEditor.mixed`,
        defaultMessage: `Mixed`,
        description: `A formatting value differs across selected objects or table cells`,
      })),
      (t[5] = h),
      (t[6] = O));
  let k;
  t[7] !== v || t[8] !== s || t[9] !== p || t[10] !== i || t[11] !== r
    ? ((k = (e) => {
        let t = e.currentTarget.valueAsNumber;
        Number.isFinite(t) &&
        t >= p &&
        (s == null || t <= s) &&
        e.currentTarget.value !== v &&
        t !== r
          ? i(t)
          : x({ base: r, text: v });
      }),
      (t[7] = v),
      (t[8] = s),
      (t[9] = p),
      (t[10] = i),
      (t[11] = r),
      (t[12] = k))
    : (k = t[12]);
  let A;
  t[13] !== v || t[14] !== r
    ? ((A = (e) => {
        e.nativeEvent.isComposing ||
          (e.key === `Escape` &&
            ((e.currentTarget.value = v), x({ base: r, text: v })),
          (e.key === `Enter` || e.key === `Escape`) &&
            (e.preventDefault(),
            e.stopPropagation(),
            e.currentTarget.blur(),
            _.current?.focus()));
      }),
      (t[13] = v),
      (t[14] = r),
      (t[15] = A))
    : (A = t[15]);
  let j;
  t[16] === c
    ? (j = t[17])
    : ((j =
        c == null
          ? void 0
          : (0, Rs.jsx)(`span`, {
              className: `shrink-0 text-secondary select-none`,
              children: c,
            })),
      (t[16] = c),
      (t[17] = j));
  let M = m === `left` ? `start` : `end`,
    N;
  t[18] === m
    ? (N = t[19])
    : ((N = (e, t) => {
        if (g.current == null) return { side: m };
        let n = g.current.getBoundingClientRect(),
          r = e.getBoundingClientRect();
        return m === `left`
          ? {
              side: m,
              align: `start`,
              sideOffset: (r.left - n.left) / t,
              alignOffset: (n.top - r.top) / t,
            }
          : {
              side: m,
              align: `end`,
              sideOffset: (n.bottom - r.bottom) / t,
              alignOffset: (r.right - n.right) / t,
            };
      }),
      (t[18] = m),
      (t[19] = N));
  let P;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Rs.jsx)(ae, {})), (t[20] = P))
    : (P = t[20]);
  let F;
  t[21] !== d || t[22] !== n
    ? ((F = (0, Rs.jsx)(u, {
        ref: _,
        color: `ghostActive`,
        size: `fieldControl`,
        "aria-label": n,
        disabled: d,
        children: P,
      })),
      (t[21] = d),
      (t[22] = n),
      (t[23] = F))
    : (F = t[23]);
  let I;
  if (t[24] !== h || t[25] !== i || t[26] !== a || t[27] !== r) {
    let e;
    (t[29] !== h || t[30] !== i || t[31] !== r
      ? ((e = (e) =>
          (0, Rs.jsx)(
            ee.Item,
            {
              rightIcon: r === e.value ? (0, Rs.jsx)(S, {}) : void 0,
              onSelect: () => i(e.value),
              children: e.label ?? h.formatNumber(e.value),
            },
            e.value,
          )),
        (t[29] = h),
        (t[30] = i),
        (t[31] = r),
        (t[32] = e))
      : (e = t[32]),
      (I = a.map(e)),
      (t[24] = h),
      (t[25] = i),
      (t[26] = a),
      (t[27] = r),
      (t[28] = I));
  } else I = t[28];
  let L;
  t[33] !== d ||
  t[34] !== m ||
  t[35] !== M ||
  t[36] !== N ||
  t[37] !== F ||
  t[38] !== I
    ? ((L = (0, Rs.jsx)(oe, {
        side: m,
        align: M,
        disabled: d,
        contentWidth: `menuBounded`,
        contentClassName: `pointer-events-auto`,
        contentRef: Fs,
        getPlacement: N,
        triggerButton: F,
        children: I,
      })),
      (t[33] = d),
      (t[34] = m),
      (t[35] = M),
      (t[36] = N),
      (t[37] = F),
      (t[38] = I),
      (t[39] = L))
    : (L = t[39]);
  let te;
  return (
    t[40] !== d ||
    t[41] !== n ||
    t[42] !== s ||
    t[43] !== p ||
    t[44] !== j ||
    t[45] !== L ||
    t[46] !== w ||
    t[47] !== T ||
    t[48] !== D ||
    t[49] !== O ||
    t[50] !== k ||
    t[51] !== A ||
    t[52] !== C
      ? ((te = (0, Rs.jsx)(`div`, {
          ref: g,
          className: `min-w-0`,
          children: (0, Rs.jsx)(Ne, {
            variant: `field`,
            type: `number`,
            "aria-label": n,
            "aria-description": w,
            title: T,
            disabled: d,
            min: p,
            max: s,
            step: `any`,
            value: C,
            onChange: D,
            placeholder: O,
            onBlur: k,
            onKeyDown: A,
            valueSuffix: j,
            trailingControl: L,
          }),
        })),
        (t[40] = d),
        (t[41] = n),
        (t[42] = s),
        (t[43] = p),
        (t[44] = j),
        (t[45] = L),
        (t[46] = w),
        (t[47] = T),
        (t[48] = D),
        (t[49] = O),
        (t[50] = k),
        (t[51] = A),
        (t[52] = C),
        (t[53] = te))
      : (te = t[53]),
    te
  );
}
function Fs(e) {
  return e?.setAttribute(`data-popcorn-edit-toolbar-root`, `true`);
}
var Is, Ls, Rs;
function zs() {
  return (zs = e(() => {
    ((Is = H()), (Ls = N()), v(), y(), ce(), me(), Ae(), (Rs = F()));
  }))();
}
function Bs(e) {
  let t = (0, Vs.c)(10),
    { label: n, checked: r, onChange: i, disabled: a, disabledReason: o } = e,
    s = a ? o : void 0,
    c = a ? o : void 0,
    l;
  t[0] !== r ||
  t[1] !== a ||
  t[2] !== n ||
  t[3] !== i ||
  t[4] !== s ||
  t[5] !== c
    ? ((l = (0, Hs.jsx)(re, {
        tone: `neutral`,
        size: `sm`,
        ariaLabel: n,
        "aria-description": s,
        title: c,
        checked: r,
        onChange: i,
        disabled: a,
      })),
      (t[0] = r),
      (t[1] = a),
      (t[2] = n),
      (t[3] = i),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] !== n || t[8] !== l
      ? ((u = (0, Hs.jsxs)(`label`, {
          className: `flex items-center justify-between text-xs text-secondary select-none`,
          children: [n, l],
        })),
        (t[7] = n),
        (t[8] = l),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
var Vs, Hs;
function Us() {
  return (Us = e(() => {
    ((Vs = H()), L(), (Hs = F()));
  }))();
}
var Ws, Gs;
function Ks() {
  return (Ks = e(() => {
    ((Ws = `_surface_krmcx_2`), (Gs = { surface: Ws }));
  }))();
}
function qs(e) {
  let t = (0, Qs.c)(81),
    {
      value: n,
      onChange: r,
      variant: i,
      scale: a,
      disabled: o,
      disabledReason: s,
      config: c,
    } = e,
    l = i === void 0 ? `toolbar` : i,
    u = a === void 0 ? `spreadsheet` : a,
    d;
  t[0] === c
    ? (d = t[1])
    : ((d = c === void 0 ? { state: `enabled` } : c), (t[0] = c), (t[1] = d));
  let f = d,
    p = E(),
    m;
  t[2] === f ? (m = t[3]) : ((m = Te(f)), (t[2] = f), (t[3] = m));
  let g = m,
    _;
  t[4] === g
    ? (_ = t[5])
    : ((_ = { key: g, open: !1 }), (t[4] = g), (t[5] = _));
  let [v, y] = (0, $s.useState)(_),
    b = v.key === g && v.open,
    x;
  t[6] === g
    ? (x = t[7])
    : ((x = (e) => y({ key: g, open: e })), (t[6] = g), (t[7] = x));
  let S = x,
    C;
  t[8] === o
    ? (C = t[9])
    : ((C = (e, t) => !o && Fe(e, t, { min: 1, max: 400 })),
      (t[8] = o),
      (t[9] = C));
  let w = dt(f, r, C),
    T = Math.max(1, f.options?.min ?? 1),
    D = Math.min(400, f.options?.max ?? 400),
    O = f.options?.allowCustom !== !1,
    k = f.reason ?? s,
    A;
  t[10] === p
    ? (A = t[11])
    : ((A = p.formatMessage({
        id: `artifactEditor.fontSize`,
        defaultMessage: `Font size`,
        description: `Open font size presets`,
      })),
      (t[10] = p),
      (t[11] = A));
  let j = A,
    M;
  t[12] === u
    ? (M = t[13])
    : ((M = u === `presentation` ? [72, 48, 36, 28, 20] : [40, 24, 18, 13, 11]),
      (t[12] = u),
      (t[13] = M));
  let N, P, F, I, L, te, R, ne, z, B, V, re, ie;
  if (
    t[14] !== O ||
    t[15] !== w ||
    t[16] !== f.options ||
    t[17] !== f.state ||
    t[18] !== o ||
    t[19] !== k ||
    t[20] !== p ||
    t[21] !== j ||
    t[22] !== D ||
    t[23] !== T ||
    t[24] !== b ||
    t[25] !== g ||
    t[26] !== S ||
    t[27] !== M ||
    t[28] !== n ||
    t[29] !== l
  ) {
    ie = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = M.map(Zs),
        r = O ? e : [];
      f.options?.presets &&
        (r = f.options.presets.map((t) => ({
          value: t,
          label:
            e.find((e) => e.value === t)?.label ??
            (0, $.jsx)($.Fragment, { children: p.formatNumber(t) }),
        })));
      let i;
      t[43] !== D || t[44] !== T
        ? ((i = (e) => e.value >= T && e.value <= D),
          (t[43] = D),
          (t[44] = T),
          (t[45] = i))
        : (i = t[45]);
      let a = r.filter(i),
        s = o || f.state !== `enabled` || (!O && a.length === 0);
      if (f.state === `hidden`) {
        ie = null;
        break bb0;
      }
      if (l === `field` && O) {
        ie = (0, $.jsx)(
          Ps,
          {
            disabled: s,
            disabledReason: k,
            label: j,
            value: n,
            onChange: w,
            min: T,
            max: D,
            presets: a,
          },
          g,
        );
        break bb0;
      }
      ((N = oe),
        (P = g),
        (F = `bottom`),
        (I = `start`),
        (L = b),
        (te = S),
        (R = s),
        (ne = Xs),
        (z = `${Gs.surface} pointer-events-auto min-w-50`),
        (B = `menuBounded`));
      let c = l === `field` ? `field` : `ghostActive`,
        u = l === `field` ? `field` : `formatToolbar`,
        d = s ? k : void 0,
        m = s ? k : void 0,
        _;
      t[46] === n
        ? (_ = t[47])
        : ((_ =
            n ??
            (0, $.jsx)(h, {
              id: `artifactEditor.mixed`,
              defaultMessage: `Mixed`,
              description: `A formatting value differs across selected cells or objects`,
            })),
          (t[46] = n),
          (t[47] = _));
      let v;
      (t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, $.jsx)(ae, {})), (t[48] = v))
        : (v = t[48]),
        t[49] !== s ||
        t[50] !== j ||
        t[51] !== c ||
        t[52] !== u ||
        t[53] !== d ||
        t[54] !== m ||
        t[55] !== _
          ? ((V = (0, $.jsxs)(ss, {
              className: Gs.surface,
              color: c,
              contentLayout: `dropdown`,
              size: u,
              "aria-label": j,
              disabled: s,
              "aria-description": d,
              title: m,
              children: [_, v],
            })),
            (t[49] = s),
            (t[50] = j),
            (t[51] = c),
            (t[52] = u),
            (t[53] = d),
            (t[54] = m),
            (t[55] = _),
            (t[56] = V))
          : (V = t[56]));
      let y;
      (t[57] === w
        ? (y = t[58])
        : ((y = (e) =>
            (0, $.jsx)(
              ee.Item,
              { onSelect: () => w(e.value), children: e.label },
              e.value,
            )),
          (t[57] = w),
          (t[58] = y)),
        (re = a.map(y)));
    }
    ((t[14] = O),
      (t[15] = w),
      (t[16] = f.options),
      (t[17] = f.state),
      (t[18] = o),
      (t[19] = k),
      (t[20] = p),
      (t[21] = j),
      (t[22] = D),
      (t[23] = T),
      (t[24] = b),
      (t[25] = g),
      (t[26] = S),
      (t[27] = M),
      (t[28] = n),
      (t[29] = l),
      (t[30] = N),
      (t[31] = P),
      (t[32] = F),
      (t[33] = I),
      (t[34] = L),
      (t[35] = te),
      (t[36] = R),
      (t[37] = ne),
      (t[38] = z),
      (t[39] = B),
      (t[40] = V),
      (t[41] = re),
      (t[42] = ie));
  } else
    ((N = t[30]),
      (P = t[31]),
      (F = t[32]),
      (I = t[33]),
      (L = t[34]),
      (te = t[35]),
      (R = t[36]),
      (ne = t[37]),
      (z = t[38]),
      (B = t[39]),
      (V = t[40]),
      (re = t[41]),
      (ie = t[42]));
  if (ie !== Symbol.for(`react.early_return_sentinel`)) return ie;
  let se;
  t[59] !== O ||
  t[60] !== w ||
  t[61] !== p ||
  t[62] !== D ||
  t[63] !== T ||
  t[64] !== S ||
  t[65] !== n
    ? ((se =
        O &&
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(ee.Separator, {}),
            (0, $.jsx)(ee.ItemSlot, {
              asChild: !0,
              onSelect: Ys,
              children: (0, $.jsx)(`div`, {
                className: `p-1`,
                onFocus: Js,
                onKeyDownCapture: (e) => {
                  if (e.key === `Escape`) {
                    let t = e.currentTarget.querySelector(`input`);
                    t && (t.value = t.defaultValue);
                    return;
                  }
                  (e.stopPropagation(),
                    e.key === `Enter` &&
                      !e.nativeEvent.isComposing &&
                      (e.preventDefault(),
                      e.currentTarget.querySelector(`input`)?.blur(),
                      S(!1)));
                },
                children: (0, $.jsx)(
                  Ne,
                  {
                    variant: `field`,
                    type: `number`,
                    min: T,
                    max: D,
                    step: `any`,
                    defaultValue: n ?? ``,
                    "aria-label": p.formatMessage({
                      id: `artifactEditor.customFontSize`,
                      defaultMessage: `Custom font size`,
                      description: `Enter a font size in the artifact font size menu`,
                    }),
                    placeholder: p.formatMessage({
                      id: `artifactEditor.mixed`,
                      defaultMessage: `Mixed`,
                      description: `A formatting value differs across selected cells or objects`,
                    }),
                    onBlur: (e) => {
                      if (
                        e.currentTarget.parentElement?.contains(e.relatedTarget)
                      )
                        return;
                      let t = e.currentTarget.valueAsNumber;
                      Number.isFinite(t) && t >= T && t <= D && t !== n
                        ? w(t)
                        : (e.currentTarget.value =
                            e.currentTarget.defaultValue);
                    },
                  },
                  n,
                ),
              }),
            }),
          ],
        })),
      (t[59] = O),
      (t[60] = w),
      (t[61] = p),
      (t[62] = D),
      (t[63] = T),
      (t[64] = S),
      (t[65] = n),
      (t[66] = se))
    : (se = t[66]);
  let ce;
  return (
    t[67] !== N ||
    t[68] !== P ||
    t[69] !== F ||
    t[70] !== I ||
    t[71] !== L ||
    t[72] !== te ||
    t[73] !== R ||
    t[74] !== ne ||
    t[75] !== z ||
    t[76] !== B ||
    t[77] !== V ||
    t[78] !== re ||
    t[79] !== se
      ? ((ce = (0, $.jsxs)(
          N,
          {
            side: F,
            align: I,
            open: L,
            onOpenChange: te,
            disabled: R,
            contentRef: ne,
            contentClassName: z,
            contentWidth: B,
            triggerButton: V,
            children: [re, se],
          },
          P,
        )),
        (t[67] = N),
        (t[68] = P),
        (t[69] = F),
        (t[70] = I),
        (t[71] = L),
        (t[72] = te),
        (t[73] = R),
        (t[74] = ne),
        (t[75] = z),
        (t[76] = B),
        (t[77] = V),
        (t[78] = re),
        (t[79] = se),
        (t[80] = ce))
      : (ce = t[80]),
    ce
  );
}
function Js(e) {
  e.target === e.currentTarget &&
    e.currentTarget.querySelector(`input`)?.focus();
}
function Ys(e) {
  return e.preventDefault();
}
function Xs(e) {
  return e?.setAttribute(`data-popcorn-edit-toolbar-root`, `true`);
}
function Zs(e, t) {
  return {
    value: e,
    label: (0, $.jsxs)(`span`, {
      className: `flex w-full items-center justify-between gap-6`,
      children: [
        (0, $.jsx)(h, {
          id: `artifactEditor.sizePresetLabel`,
          defaultMessage: `{index, select, 0 {Display} 1 {Header} 2 {Subheading} 3 {Body} other {Small}}`,
          values: { index: t },
          description: `Names of artifact font size presets`,
        }),
        (0, $.jsx)(`span`, { className: `text-secondary`, children: e }),
      ],
    }),
  };
}
var Qs, $s, $;
function ec() {
  return (ec = e(() => {
    ((Qs = H()),
      ve(),
      lt(),
      ($s = N()),
      v(),
      ce(),
      me(),
      Ae(),
      zs(),
      us(),
      Ks(),
      ($ = F()));
  }))();
}
export {
  $i as $,
  dn as $t,
  Co as A,
  Mr as At,
  eo as B,
  Ln as Bt,
  ns as C,
  _i as Ct,
  Jo as D,
  qr as Dt,
  Uo as E,
  Yr as Et,
  mo as F,
  zn as Ft,
  Oa as G,
  wn as Gt,
  Qa as H,
  Pn as Ht,
  So as I,
  Bn as It,
  ca as J,
  Cn as Jt,
  ua as K,
  Tn as Kt,
  go as L,
  Vn as Lt,
  jo as M,
  Or as Mt,
  vo as N,
  kr as Nt,
  Vo as O,
  Kr as Ot,
  ho as P,
  Yn as Pt,
  oa as Q,
  on as Qt,
  fo as R,
  Wn as Rt,
  Qo as S,
  si as St,
  Zo as T,
  ii as Tt,
  $a as U,
  Dn as Ut,
  so as V,
  jn as Vt,
  Ja as W,
  En as Wt,
  sa as X,
  sn as Xt,
  la as Y,
  On as Yt,
  aa as Z,
  fn as Zt,
  ys as _,
  Si as _t,
  Bs as a,
  Gt as an,
  Ki as at,
  rs as b,
  xi as bt,
  zs as c,
  Gi as ct,
  Es as d,
  Ai as dt,
  rn as en,
  ra as et,
  ks as f,
  Pi as ft,
  hs as g,
  Ti as gt,
  ms as h,
  Di as ht,
  Gs as i,
  Wt as in,
  Yi as it,
  wo as j,
  Vr as jt,
  Ho as k,
  Wr as kt,
  As as l,
  Fi as lt,
  ws as m,
  ki as mt,
  ec as n,
  an as nn,
  ta as nt,
  Us as o,
  Ji as ot,
  Ts as p,
  Oi as pt,
  ma as q,
  Sn as qt,
  Ks as r,
  un as rn,
  Zi as rt,
  Ps as s,
  zi as st,
  qs as t,
  yn as tn,
  Qi as tt,
  Ns as u,
  Ri as ut,
  ss as v,
  wi as vt,
  Yo as w,
  ci as wt,
  os as x,
  ni as xt,
  us as y,
  vi as yt,
  po as z,
  Fn as zt,
};
//# sourceMappingURL=inspector-font-size-menu-cfb1b06476af.js.map
