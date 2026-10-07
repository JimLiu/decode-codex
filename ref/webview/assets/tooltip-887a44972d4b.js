const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./lottie_light-edbe5b17af6e.js",
      "./rolldown-runtime-2d059c5e81f4.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Dan as r,
  Ean as i,
  Hcn as a,
  Oan as o,
  QT as s,
  Qun as c,
  Tan as l,
  Ucn as u,
  XT as d,
  cfn as f,
  eln as p,
  kan as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
import { a as g, c as _, n as v, u as y } from "./helpers-ee511de65035.js";
import { n as b, t as x } from "./useStableCallback-882e2fbd4289.js";
import {
  C as S,
  D as C,
  E as w,
  I as T,
  N as E,
  P as D,
  V as O,
  _ as k,
  g as A,
  n as j,
  nt as M,
  p as N,
  rt as P,
  t as F,
  z as ee,
} from "./DatePicker-8cabde08f47b.js";
import {
  i as te,
  n as I,
  r as L,
  t as ne,
} from "./ChevronRight-9285a7eb380e.js";
import {
  c as re,
  h as R,
  i as ie,
  m as ae,
  n as oe,
  r as se,
  t as ce,
  u as le,
} from "./runtime-d6103eb57f8b.js";
import { d as ue, m as de } from "./frame-9a254b18dbb8.js";
import { n as fe, r as pe, t as me } from "./boundary-e24a7f3211de.js";
import {
  B as he,
  C as ge,
  Cn as _e,
  D as ve,
  E as ye,
  G as be,
  H as xe,
  Q as Se,
  Sn as Ce,
  Tn as we,
  U as Te,
  X as Ee,
  a as De,
  b as Oe,
  c as ke,
  f as Ae,
  i as je,
  j as Me,
  k as Ne,
  n as Pe,
  q as Fe,
  s as Ie,
  t as Le,
  u as Re,
  w as ze,
  wn as Be,
  x as Ve,
  z as He,
} from "./SegmentedControl-6dfe9a4ae20b.js";
import { n as Ue, r as We, t as Ge } from "./Icon-de66c84a1f6d.js";
var Ke, qe, Je;
function Ye() {
  return (Ye = e(() => {
    ((Ke = `_DilRenderer_1wj2n_1`),
      (qe = `_DilResponseRoot_1wj2n_117`),
      (Je = { DilRenderer: Ke, DilResponseRoot: qe }));
  }))();
}
var Xe, Ze, Qe;
function $e() {
  return ($e = e(() => {
    ((Xe = `_Reveal_byr8t_2`),
      (Ze = `_LegacyReveal_byr8t_109`),
      (Qe = {
        Reveal: Xe,
        LegacyReveal: Ze,
        "d-legacy-entrance-reveal": `_d-legacy-entrance-reveal_byr8t_511`,
        "d-word-enter": `_d-word-enter_byr8t_511`,
        "d-accent-settle": `_d-accent-settle_byr8t_511`,
        "d-quote-enter": `_d-quote-enter_byr8t_511`,
        "d-marker-enter": `_d-marker-enter_byr8t_511`,
        "d-fade-in": `_d-fade-in_byr8t_511`,
        "d-placeholder-exit": `_d-placeholder-exit_byr8t_511`,
        "d-chart-draw": `_d-chart-draw_byr8t_511`,
        "d-badge-enter": `_d-badge-enter_byr8t_511`,
        "d-link-decoration": `_d-link-decoration_byr8t_511`,
        "d-control-border": `_d-control-border_byr8t_511`,
        "d-primary-button-enter": `_d-primary-button-enter_byr8t_511`,
        "d-entrance-reveal": `_d-entrance-reveal_byr8t_511`,
        "d-badge-settle": `_d-badge-settle_byr8t_511`,
        "d-highlight-sweep": `_d-highlight-sweep_byr8t_511`,
      }));
  }))();
}
function et(e) {
  return e.textAlign === `center`
    ? 0.5
    : e.textAlign === `right`
      ? 1
      : e.textAlign === `left` ||
          (e.textAlign === `end`) == (e.direction === `rtl`)
        ? 0
        : 1;
}
function tt(e) {
  if (typeof e.animate != `function`) return () => {};
  let t = window.matchMedia(
      `(prefers-reduced-motion: reduce), (forced-colors: active)`,
    ),
    n = new Map(),
    r = new Set();
  function i() {
    for (let e of r)
      Array.from(n.values()).some(
        ({ table: t, motion: n }) => t.parentElement === e && n,
      ) || (e.removeAttribute(`data-d-streaming-table-motion`), r.delete(e));
  }
  function a(e, t, n, r) {
    let a = e.animate([{ translate: `${n}px 0` }, { translate: `0px 0` }], nt),
      o = { animation: a, from: n, offset: n };
    ((t.motion = o),
      r?.animation.startTime != null && (a.startTime = r.animation.startTime),
      (a.onfinish = () => {
        t.motion === o && ((t.motion = void 0), a.cancel(), i());
      }));
  }
  function o() {
    for (let [e, { motion: t }] of n)
      t && (t.offset = Number.parseFloat(getComputedStyle(e).translate) || 0);
    for (let { motion: e } of n.values())
      e?.animation.effect instanceof KeyframeEffect &&
        (e.animation.effect.target = null);
    let o = new Map();
    e.querySelectorAll(`[data-d-component="table"] > table`).forEach((e, t) => {
      let n = e.parentElement;
      if (!n || e.closest(`[data-dimension]`)) return;
      let r = e.getBoundingClientRect(),
        i = Number.parseFloat(getComputedStyle(e).width);
      if (!i || !r.width) return;
      let a = r.width / i,
        s = n.scrollWidth <= n.clientWidth + 1;
      Array.from(e.rows)
        .flatMap((e) => Array.from(e.cells))
        .flatMap((e) => Array.from(e.children))
        .forEach((n) => {
          if (!(n instanceof HTMLElement) || n.closest(`[data-dimension]`))
            return;
          let i = getComputedStyle(n);
          if (
            [`inline`, `contents`, `none`].includes(i.display) ||
            i.translate !== `none`
          )
            return;
          let c = n.getBoundingClientRect(),
            l = et(i),
            u = (c.left - r.left + c.width * l) / a;
          o.set(n, {
            table: e,
            fits: s,
            anchor: u,
            key: `${t}:${l}:${u.toFixed(2)}`,
          });
        });
    });
    for (let [e, { motion: t }] of n)
      t?.animation.effect instanceof KeyframeEffect &&
        (t.animation.effect.target = e);
    let s = new Map();
    for (let [e, r] of n) {
      let i = o.get(e);
      if (!i) {
        (r.motion?.animation.cancel(), n.delete(e));
        continue;
      }
      let { table: c, anchor: l, key: u } = i;
      if (t.matches || r.table !== c || Math.abs(r.anchor - l) >= 0.5) {
        let n = r.anchor + (r.motion?.offset ?? 0) - l;
        (r.motion?.animation.cancel(),
          (r.motion = void 0),
          !t.matches && r.table === c && Math.abs(n) >= 0.5 && a(e, r, n),
          (r.table = c),
          (r.anchor = l));
      }
      r.motion && s.set(u, r.motion);
    }
    for (let [e, { table: t, anchor: i, key: c, fits: l }] of o) {
      if (!n.has(e)) {
        let r = { table: t, anchor: i };
        n.set(e, r);
        let o = s.get(c);
        o && a(e, r, o.from, o);
      }
      let o = t.parentElement;
      l &&
        n.get(e)?.motion &&
        (o.setAttribute(`data-d-streaming-table-motion`, ``), r.add(o));
    }
    i();
  }
  let s = new MutationObserver(o);
  return (
    s.observe(e, {
      subtree: !0,
      childList: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: [`class`, `style`, `hidden`, `colspan`, `rowspan`],
    }),
    t.addEventListener(`change`, o),
    o(),
    (r = !0) => {
      if (
        (r && e.isConnected && o(),
        s.disconnect(),
        t.removeEventListener(`change`, o),
        !r || !e.isConnected)
      ) {
        for (let { motion: e } of n.values()) e?.animation.cancel();
        (n.clear(), i());
      }
    }
  );
}
var nt;
function rt() {
  return (rt = e(() => {
    nt = {
      duration: 320,
      easing: `cubic-bezier(0.2, 0, 0, 1)`,
      fill: `backwards`,
    };
  }))();
}
function it(e) {
  if (typeof e.animate != `function`) return () => {};
  let t = window.matchMedia(
      `(prefers-reduced-motion: reduce), (forced-colors: active)`,
    ),
    n = new Map();
  function r(e, t) {
    (t.animation?.cancel(),
      (t.animation = void 0),
      e.removeAttribute(`data-d-streaming-height`));
  }
  function i() {
    let i = new Map();
    for (let [e, t] of n)
      t.animation && i.set(e, parseFloat(getComputedStyle(e).height));
    for (let { animation: e } of n.values())
      e?.effect instanceof KeyframeEffect && (e.effect.target = null);
    let a = new Map();
    e.querySelectorAll(
      `:is([data-d-component="box"], [data-d-component="card"]):not([data-d-has-height], [data-d-scrollable="true"], [data-d-clip="true"])`,
    ).forEach((e) => {
      if (
        e.closest(`[data-dimension], [data-d-component="table"]`) ||
        e.querySelector(`[data-d-component="table"]`)
      )
        return;
      let t = getComputedStyle(e);
      t.display !== `flex` ||
        t.flexDirection !== `column` ||
        t.maxHeight !== `none` ||
        (t.backgroundColor === `rgba(0, 0, 0, 0)` &&
          !e.hasAttribute(`data-d-has-border`)) ||
        a.set(e, parseFloat(t.height));
    });
    for (let [e, { animation: t }] of n)
      t?.effect instanceof KeyframeEffect && (t.effect.target = e);
    for (let [e, o] of n) {
      let s = a.get(e);
      if (s === void 0 || t.matches) (r(e, o), n.delete(e));
      else if (Math.abs(s - o.height) > 0.5) {
        let t = i.get(e) ?? o.height;
        (r(e, o),
          (o.height = s),
          e.setAttribute(`data-d-streaming-height`, ``));
        let n = e.animate([{ height: `${t}px` }, { height: `${s}px` }], {
          duration: 320,
          easing: `cubic-bezier(0.2, 0, 0, 1)`,
          fill: `backwards`,
        });
        ((o.animation = n),
          (n.onfinish = () => {
            o.animation === n && r(e, o);
          }));
      }
    }
    for (let [e, t] of a) n.has(e) || n.set(e, { height: t });
  }
  let a = new MutationObserver(i);
  return (
    a.observe(e, {
      subtree: !0,
      childList: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: [`class`, `style`, `hidden`],
    }),
    t.addEventListener(`change`, i),
    i(),
    (o = !0) => {
      if (
        (o && e.isConnected && i(),
        a.disconnect(),
        t.removeEventListener(`change`, i),
        !o || !e.isConnected)
      ) {
        for (let [e, t] of n) r(e, t);
        n.clear();
      }
    }
  );
}
function at(e, t = 0) {
  let n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  for (let e = n.nextNode(); e; e = n.nextNode()) {
    let n = e.textContent?.length ?? 0;
    if (t < n) {
      let n = document.createRange();
      return (
        n.setStart(e, t),
        n.setEnd(e, t + 1),
        n.getBoundingClientRect().left
      );
    }
    t -= n;
  }
  return e.getBoundingClientRect().left;
}
function ot(e) {
  let t = [],
    n = new Set(),
    r = window.matchMedia(
      `(prefers-reduced-motion: reduce), (forced-colors: active)`,
    );
  function i() {
    let i = `[data-d-component="text"], [data-d-component="list"]`;
    t = Array.from(e.querySelectorAll(i))
      .filter((e) => !e.parentElement?.closest(i))
      .map((e, i) => {
        if (e.dataset.dComponent === `text`) {
          let t = /^(\d+[.)]|[-+*])\s+(.+)/su.exec(e.textContent ?? ``);
          return t
            ? {
                element: e,
                marker: t[1],
                text: t[2],
                left: at(e, t[0].length - t[2].length),
              }
            : void 0;
        }
        let a = t[i],
          o = e.firstElementChild,
          s = o?.textContent ?? ``;
        if (
          !a ||
          !o ||
          !s ||
          e.children.length < 2 ||
          e.dataset.dMarkerLayout !== `native` ||
          !(s.startsWith(a.text) || a.text.startsWith(s)) ||
          (e.tagName === `OL`
            ? Number.parseInt(a.marker, 10) !==
              Number(e.getAttribute(`start`) ?? 1)
            : !/^[-+*]$/u.test(a.marker))
        )
          return;
        let c = { ...a, element: e, text: s, left: void 0 };
        if (a.element !== e) {
          let t = document.createRange();
          if (
            (t.setStart(o, 0),
            o.querySelectorAll(`[data-d-stream-word]`).forEach((e) => {
              (t.setEndBefore(e),
                t.toString().length < a.text.length &&
                  e.removeAttribute(`data-d-stream-word`));
            }),
            a.animation && a.animation.effect instanceof KeyframeEffect)
          )
            a.animation.effect.target = e;
          else if (
            a.left != null &&
            !r.matches &&
            typeof e.animate == `function`
          ) {
            let t = e.getBoundingClientRect().width / e.offsetWidth || 1,
              r = (a.left - at(o)) / t,
              i = e.animate(
                [{ translate: `${r}px 0` }, { translate: `0px 0` }],
                { duration: 240, easing: `cubic-bezier(0.16, 1, 0.3, 1)` },
              );
            ((c.animation = i), n.add(i), (i.onfinish = () => n.delete(i)));
          }
        }
        return c;
      });
  }
  let a = new MutationObserver(i);
  return (
    a.observe(e, { subtree: !0, childList: !0, characterData: !0 }),
    i(),
    (t = !0) => {
      if ((t && e.isConnected && i(), a.disconnect(), !t || !e.isConnected))
        for (let e of n) e.cancel();
    }
  );
}
function st(e) {
  if (!(0, z.isValidElement)(e)) return null;
  let t = e.props.__dilHostElement;
  return (0, z.isValidElement)(t) ? t : e;
}
function ct() {
  let e = new Map(),
    t = new Map(),
    n = new Map(),
    r = (e) => {
      for (let t of n.get(e) ?? []) t();
    };
  return {
    begin(e) {
      let n = (t.get(e) ?? xt) + 1;
      return (t.set(e, n), r(e), { revision: n, sourceId: e });
    },
    complete({ revision: t, sourceId: i }) {
      !n.has(i) || t <= (e.get(i) ?? xt) || (e.set(i, t), r(i));
    },
    hasPendingEvent: (n) => (e.get(n) ?? xt) < (t.get(n) ?? xt),
    subscribe(r, i) {
      let a = n.get(r) ?? new Set();
      return (
        a.add(i),
        n.set(r, a),
        () => {
          (a.delete(i),
            a.size === 0 && (n.delete(r), e.delete(r), t.delete(r)));
        }
      );
    },
  };
}
function lt(e, t) {
  return (Object.defineProperty(e, vt, { value: t }), e);
}
function ut(e, t) {
  return (Object.defineProperty(e, yt, { value: t }), e);
}
function dt(e, ...t) {
  let n = e?.[yt];
  return n ? n(...t) : e?.(...t);
}
function ft(e, ...t) {
  if (e) return () => dt(e, ...t);
}
function pt() {
  let e = (0, z.useContext)(Ct),
    t = (0, z.useContext)(wt);
  return (0, z.useCallback)(
    (n, r) => {
      if (!e) return r?.();
      let i = !1,
        a,
        o = bt,
        s = r
          ? () => {
              if (i) {
                if (o !== bt) throw o;
                return a;
              }
              i = !0;
              try {
                return ((a = r()), a);
              } catch (e) {
                throw ((o = e), e);
              }
            }
          : void 0;
      try {
        e({
          ...(s ? { action: s } : {}),
          ...(t ? { scope: t } : {}),
          source: n,
        });
      } catch {
        if (o !== bt) throw o;
      }
      if (o !== bt) throw o;
      return i ? a : s?.();
    },
    [e, t],
  );
}
function mt() {
  let e = pt(),
    t = (0, z.useRef)(null);
  return {
    captureInteraction: (0, z.useCallback)(
      (n) => {
        ((t.current = n),
          setTimeout(() => {
            t.current === n && ((t.current = null), e(n));
          }, 0));
      },
      [e],
    ),
    runInteraction: (0, z.useCallback)(
      (n, r) => ((t.current = null), e(n, r)),
      [e],
    ),
  };
}
function ht(e) {
  return (
    e.target instanceof Element &&
    e.target.closest(`[data-disabled], [disabled], [aria-disabled="true"]`) !==
      null
  );
}
function gt(e, t) {
  if (!(e.target instanceof Element)) return;
  let n = (
    e.target.closest(`[value]`) ??
    e.target.closest(`label`)?.querySelector(`[value]`)
  )?.getAttribute(`value`);
  if (n) return n;
  let r = e.target.closest(`[aria-label]`)?.getAttribute(`aria-label`);
  return t?.find((e) => e.label === r)?.value;
}
function _t(e, t) {
  let n = (0, z.useContext)(St),
    r = (0, z.useCallback)((e) => n?.subscribe(t, e) ?? (() => void 0), [t, n]),
    i = (0, z.useCallback)(() => n?.hasPendingEvent(t) ?? !1, [t, n]);
  return {
    dispatch: (...r) => {
      let i = e?.[vt];
      if (!i || !n) {
        e?.(...r);
        return;
      }
      i(n.begin(t), ...r);
    },
    hasPendingEvent: (0, z.useSyncExternalStore)(r, i, i),
  };
}
var z, vt, yt, bt, xt, St, Ct, wt, B, Tt, Et, Dt;
function V() {
  return (V = e(() => {
    ((z = f()),
      (vt = Symbol(`dilEventHandler`)),
      (yt = Symbol(`dilEventCompletion`)),
      (bt = Symbol(`no DIL interaction action failure`)),
      (xt = 0),
      (St = (0, z.createContext)(null)),
      (Ct = (0, z.createContext)(void 0)),
      (wt = (0, z.createContext)(void 0)),
      (B = (0, z.createContext)(`light`)),
      (Tt = (0, z.createContext)(!1)),
      (Et = (0, z.createContext)(!1)),
      (Dt = (0, z.createContext)([])));
  }))();
}
function Ot(e, t) {
  let n = null;
  function r() {
    (n && clearTimeout(n),
      (n = window.setTimeout(() => {
        (e(), (n = null));
      }, t)));
  }
  return (
    (r.cancel = () => {
      n &&= (clearTimeout(n), null);
    }),
    r
  );
}
var kt, At, jt, Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    ((kt = f()),
      (At = Object.entries({
        xs: 380,
        sm: 576,
        md: 768,
        lg: 1024,
        xl: 1280,
        "2xl": 1536,
      })),
      (jt = (e) =>
        e == null ? [] : At.filter(([, t]) => e >= t).map(([e]) => e)),
      (Mt = (e, { fallbackToWindow: t = !0 } = {}) =>
        e
          ? e.getBoundingClientRect().width
          : !t || typeof window > `u`
            ? null
            : window.innerWidth),
      (Nt = (e, t = {}) => {
        let { fallbackToWindow: n = !0, syncInitialMeasurement: r = !1 } = t,
          [i, a] = (0, kt.useState)(() => jt(Mt(e, { fallbackToWindow: n })));
        return (
          (0, kt.useLayoutEffect)(() => {
            if (!r || !e) return;
            let t = jt(Mt(e, { fallbackToWindow: n }));
            a((e) =>
              e.length === t.length && e.every((e, n) => e === t[n]) ? e : t,
            );
          }, [e, n, r]),
          (0, kt.useEffect)(() => {
            if (!e || typeof ResizeObserver > `u`) return;
            let t = Ot(() => {
              let t = Mt(e, { fallbackToWindow: n }),
                r = jt(t);
              a((e) =>
                e.length === r.length && e.every((e, t) => e === r[t]) ? e : r,
              );
            }, 100);
            t();
            let r = new ResizeObserver(t);
            return (
              r.observe(e),
              () => {
                (r.disconnect(), t.cancel());
              }
            );
          }, [e, n]),
          i
        );
      }));
  }))();
}
function Ft({ speechSynthesis: e, dictation: t }) {
  return (0, It.useMemo)(() => ({ speechSynthesis: e, dictation: t }), [e, t]);
}
var It;
function Lt() {
  return (Lt = e(() => {
    It = f();
  }))();
}
function Rt({
  frameUrl: e,
  recoverSafeStartupPeers: t,
  recoverPreReadyFrame: n,
  diagnostics: r,
  onDiagnostics: i,
  onLifecycleEvent: a,
  ...o
}) {
  let s = (0, H.useRef)(i);
  s.current = i;
  let c = (0, H.useRef)(a);
  c.current = a;
  let l = (0, H.useMemo)(
    () => (i, a) =>
      new ie(i, {
        ...a,
        frameUrl: e,
        recoverSafeStartupPeers: t,
        recoverPreReadyFrame: n,
        diagnostics: r,
        onDiagnostics: (e, t) => s.current?.(e, t),
        onLifecycleEvent: (e) => c.current?.(e),
      }),
    [e, r, t, n],
  );
  return (0, tn.jsx)(zt, { ...o, runnerFactory: l });
}
function zt({ runnerFactory: e, onInteraction: t, ...n }) {
  let [r, i] = (0, H.useState)(null),
    [a, o] = (0, H.useState)(!1),
    s = (0, H.useRef)(null),
    c = n.enableFluidStreamingAnimations === !0,
    l = n.animateStreamingReveal === !0 && c;
  (0, H.useEffect)(() => {
    if (l) o(!0);
    else if (a) {
      let e = setTimeout(() => o(!1), an);
      return () => clearTimeout(e);
    }
  }, [l, a]);
  let u = c && (l || a);
  ((0, H.useEffect)(() => {
    if ((c || s.current?.(!1), r && u)) {
      let e = tt(r),
        t = it(r),
        n = ot(r),
        i = (r = !0) => {
          (e(r), t(r), n(r));
        };
      return ((s.current = i), () => i());
    }
  }, [r, u, c]),
    (0, H.useImperativeHandle)(n.rootRef, () => r, [r]));
  let d = (0, H.useRef)(null),
    f = (0, H.useRef)(null),
    p = (0, H.useCallback)((e) => {
      let t = e.nativeEvent,
        n = ue(t);
      if (!n) return;
      let r = f.current,
        i =
          r?.target === t.target ||
          (r?.target instanceof Node &&
            t.target instanceof Node &&
            (r.target.contains(t.target) || t.target.contains(r.target))),
        a = t.type === `click` && r && i,
        o = a ? r.interaction : { capability: n, claimed: !1 };
      if (a) (de(n), clearTimeout(r.timeout), (f.current = null));
      else if (t.type === `pointerup`) {
        r &&
          (clearTimeout(r.timeout),
          r.interaction.claimed || de(r.interaction.capability));
        let e = {
          interaction: o,
          target: t.target,
          timeout: setTimeout(() => {
            (f.current === e && (f.current = null),
              o.claimed || de(o.capability));
          }, 0),
        };
        f.current = e;
      }
      ((d.current = o),
        setTimeout(() => {
          (d.current === o && (d.current = null),
            !o.claimed && f.current?.interaction !== o && de(o.capability));
        }, 0));
    }, []),
    m = (0, H.useCallback)(() => {
      let e = d.current;
      if (e) return ((e.claimed = !0), e.capability);
    }, []),
    h = (0, H.useCallback)(
      (e) => {
        let n = d.current?.capability;
        t?.(n ? { ...e, capability: n } : e);
      },
      [t],
    );
  return (0, tn.jsx)(`div`, {
    ref: i,
    dir: `auto`,
    className: [
      Je.DilRenderer,
      Je.DilResponseRoot,
      c ? Qe.Reveal : Qe.LegacyReveal,
      n.className,
    ]
      .filter(Boolean)
      .join(` `),
    "data-d-direction": `col`,
    "data-d-streaming-reveal": n.animateStreamingReveal || u ? `` : void 0,
    onClickCapture: p,
    onKeyDownCapture: p,
    onPointerUpCapture: p,
    children: (0, tn.jsx)(Tt.Provider, {
      value: u,
      children:
        r &&
        (0, tn.jsx)(Bt, {
          ...n,
          getInteractionCapability: m,
          onInteraction: t ? h : void 0,
          runnerFactory: e,
          wrapper: r,
        }),
    }),
  });
}
function Bt({
  appData: e,
  constants: t,
  theme: n,
  cspNonce: r,
  dil: i,
  dilComponents: a,
  disableExternalMedia: o,
  components: s = {},
  globals: c,
  getInteractionCapability: l,
  onInteraction: u,
  onNodeError: d,
  onSnapshot: f,
  errorFallback: p,
  isMobile: m,
  runnerFactory: h,
  persistState: g,
  wrapper: _,
  ...v
}) {
  let y = Ft(v),
    b = Nt(_, { syncInitialMeasurement: !0 }),
    x = (0, H.useRef)({
      appData: e ?? nn,
      constants: t ?? rn,
      theme: n ?? `light`,
      activeBreakpoints: b,
      isMobile: m ?? !1,
    });
  x.current = {
    appData: e ?? nn,
    constants: t ?? rn,
    theme: n ?? `light`,
    activeBreakpoints: b,
    isMobile: m ?? !1,
  };
  let S = (0, H.useRef)(i);
  S.current = i;
  let C = (0, H.useRef)(g);
  C.current = g;
  let w = g != null,
    T = null;
  try {
    T = g?.getItem(`dil:state`) ?? null;
  } catch {
    T = null;
  }
  let E = (0, H.useMemo)(() => {
      if (T != null)
        try {
          return R(JSON.parse(T))?.state;
        } catch {
          return;
        }
    }, [T]),
    D = ae(g),
    O = (0, H.useRef)(null),
    k = (0, H.useMemo)(
      () =>
        w
          ? {
              getItem: (e) => C.current?.getItem(e) ?? null,
              setItem: (e, t) => {
                C.current?.setItem(e, t);
              },
            }
          : void 0,
      [w],
    ),
    [A, j] = (0, H.useState)(null),
    M = (0, H.useRef)(null);
  (0, H.useEffect)(() => {
    let e = S.current,
      t = {
        cspNonce: r,
        dilComponents: a,
        globals: c,
        hostExtensions: y,
        runner: h(e, {
          cspNonce: r,
          data: x.current,
          dilComponents: a,
          globals: c,
          ...y,
          persistState: k,
        }),
        runnerFactory: h,
      };
    return (
      (M.current = { runner: t.runner, compiledDil: e }),
      j(t),
      () => {
        t.runner.dispose();
      }
    );
  }, [r, a, c, y, h, k]);
  let N =
    A != null &&
    A.cspNonce === r &&
    A.dilComponents === a &&
    A.globals === c &&
    A.hostExtensions === y &&
    A.runnerFactory === h
      ? A.runner
      : null;
  return (
    (0, H.useEffect)(() => {
      if (!N) return;
      let r = {
        appData: e ?? nn,
        constants: t ?? rn,
        theme: n ?? `light`,
        activeBreakpoints: b,
        isMobile: m ?? !1,
      };
      M.current?.runner === N && M.current.compiledDil === i
        ? N.setData(r)
        : (N.setCompiledDil(i, r), (M.current = { runner: N, compiledDil: i }));
    }, [i, N, e, t, n, b, m]),
    (0, H.useEffect)(() => {
      w && N?.setStateSnapshot(E);
    }, [N, w, E]),
    (0, H.useEffect)(() => {
      if (!w || !N) return;
      let e = O.current,
        t = e?.runner === N ? e.snapshots : {};
      for (let e of new Set([...Object.keys(t), ...Object.keys(D)]))
        JSON.stringify(t[e]) !== JSON.stringify(D[e]) &&
          N.setStateSnapshot(D[e], e);
      O.current = { runner: N, snapshots: D };
    }, [N, w, D]),
    N == null
      ? null
      : (0, tn.jsx)(Vt, {
          activeBreakpoints: b,
          components: s,
          disableExternalMedia: o,
          errorFallback: p,
          getInteractionCapability: l,
          onInteraction: u,
          onNodeError: d,
          onSnapshot: f,
          runner: N,
          theme: n,
        })
  );
}
function Vt({
  activeBreakpoints: e,
  components: t,
  disableExternalMedia: n,
  errorFallback: r,
  getInteractionCapability: i,
  onInteraction: a,
  onNodeError: o,
  onSnapshot: s,
  runner: c,
  theme: l,
}) {
  let u = (0, H.useMemo)(ct, [c]),
    d = (0, H.useSyncExternalStore)(c.subscribe, c.getSnapshot, c.getSnapshot),
    f = c instanceof ie && c.diagnosticsEnabled ? c : void 0,
    p = (0, H.useRef)(0),
    m = f ? ++p.current : 0;
  if (
    (f?.recordDiagnostic(`react_snapshot`, `decision`, {
      snapshotVersion: d.version,
      renderPass: m,
      treePresent: d.tree != null,
      hasError: d.error != null,
    }),
    (0, H.useLayoutEffect)(() => {
      (f?.recordDiagnostic(`react_commit`, `resolved`, {
        snapshotVersion: d.version,
        renderPass: m,
      }),
        f?.publishDiagnostics());
    }, [f, m, d.version]),
    (0, H.useEffect)(() => {
      (f?.recordDiagnostic(`react_snapshot_effect`, `begin`, {
        snapshotVersion: d.version,
      }),
        f?.publishDiagnostics(),
        s?.(d));
    }, [f, s, d]),
    d.error && d.tree == null)
  )
    return (
      r ?? (0, tn.jsx)(`div`, { role: `alert`, children: d.error.message })
    );
  let h = d.tree == null || Array.isArray(d.tree) ? d.tree : [d.tree],
    g = f
      ? (e, t) => {
          (f.recordDiagnostic(`react_node_error`, `threw`, {
            snapshotVersion: d.version,
            renderPass: m,
            error: e,
          }),
            f.publishDiagnostics(),
            o?.(e, t));
        }
      : o,
    _;
  f?.recordDiagnostic(`react_materialize`, `begin`, {
    snapshotVersion: d.version,
    renderPass: m,
  });
  try {
    _ = Ht(h, {
      components: t,
      eventStore: u,
      getInteractionCapability: i,
      onNodeError: g,
      runner: c,
    });
  } catch (e) {
    throw (
      f?.recordDiagnostic(`react_materialize`, `threw`, {
        snapshotVersion: d.version,
        renderPass: m,
        error: e,
      }),
      f?.publishDiagnostics(),
      e
    );
  }
  return (
    f?.recordDiagnostic(`react_materialize`, `returned`, {
      snapshotVersion: d.version,
      renderPass: m,
    }),
    (0, tn.jsx)(B.Provider, {
      value: l ?? `light`,
      children: (0, tn.jsx)(Et.Provider, {
        value: n ?? !1,
        children: (0, tn.jsx)(St.Provider, {
          value: u,
          children: (0, tn.jsx)(Ct.Provider, {
            value: a,
            children: (0, tn.jsx)(Dt.Provider, { value: e, children: _ }),
          }),
        }),
      }),
    })
  );
}
function Ht(e, t) {
  return e == null || typeof e == `boolean`
    ? null
    : typeof e == `string` || typeof e == `number`
      ? e
      : Array.isArray(e)
        ? e.map((e, n) =>
            (0, tn.jsx)(H.Fragment, { children: Ht(e, t) }, Gt(e, n)),
          )
        : Ut(e, t);
}
function Ut(e, t) {
  let n = t.components[e.type],
    r = n
      ? (0, H.createElement)(
          n,
          Jt(e.props, t, e),
          ...(n.childHandling === `opaque` && e.children.length > 0
            ? [e.children]
            : e.children.map((e) => Ht(e, t))),
        )
      : (0, H.createElement)(Wt, { component: e.type });
  return (0, tn.jsx)(
    sn,
    {
      __dilHostElement: r,
      component: e.type,
      onError: t.onNodeError,
      resetKey: e,
      children: r,
    },
    e.key == null ? void 0 : Kt(e.key),
  );
}
function Wt({ component: e }) {
  throw Error(`Unknown DIL React component <${e}>`);
}
function Gt(e, t) {
  return typeof e == `object` && e && !Array.isArray(e) && e.key != null
    ? Kt(e.key)
    : qt(t);
}
function Kt(e) {
  return JSON.stringify([`dil-renderer`, `semantic`, typeof e, String(e)]);
}
function qt(e) {
  return JSON.stringify([`dil-renderer`, `fallback`, e]);
}
function Jt(e, t, n) {
  return Object.fromEntries(
    Object.entries(e)
      .filter(([e]) => !on.has(e))
      .map(([e, r]) => [e, Yt(r, t, n, e)]),
  );
}
function Yt(e, t, n, r) {
  if (re(e)) {
    let i = (i, a) => {
        let o = Zt(i),
          s =
            r === `onVisible` || r === `onLoad` || r === `onError`
              ? void 0
              : t.getInteractionCapability();
        return s
          ? t.runner.triggerWithInteraction(
              e,
              { capability: s, source: n },
              a,
              ...o,
            )
          : a
            ? t.runner.triggerWithError(e, ...o)
            : t.runner.trigger(e, ...o);
      },
      a = (...e) => i(e, !1);
    return ut(
      lt(a, (e, ...n) => {
        let r;
        try {
          r = a(...n);
        } catch (n) {
          throw (t.eventStore.complete(e), n);
        }
        return (
          Promise.resolve(r).then(
            () => t.eventStore.complete(e),
            () => t.eventStore.complete(e),
          ),
          r
        );
      }),
      (...e) => {
        let t = i(e, !0);
        return (Promise.resolve(t).catch(() => void 0), t);
      },
    );
  }
  return le(e)
    ? {
        __dilMessenger: e.__dilMessenger,
        channelId: e.channelId,
        commands: en(e.commands, t, e.command),
        onEvent: Yt(e.onEvent, t, n),
        registerTransport: (n) =>
          t.runner.registerDilMessengerTransport(e.channelId, n),
      }
    : Xt(e)
      ? Ut(e, t)
      : Array.isArray(e)
        ? e.map((e) => Yt(e, t, n))
        : typeof e == `object` && e
          ? Object.fromEntries(
              Object.entries(e).map(([e, r]) => [e, Yt(r, t, n)]),
            )
          : e;
}
function Xt(e) {
  return (
    typeof e == `object` &&
    !!e &&
    !Array.isArray(e) &&
    typeof e.type == `string` &&
    Array.isArray(e.children) &&
    e.props != null &&
    typeof e.props == `object` &&
    !Array.isArray(e.props)
  );
}
function Zt(e) {
  return e.length === 1 && Qt(e[0]) ? [] : e;
}
function Qt(e) {
  return $t(e)
    ? !0
    : typeof e == `object` && !!e && `nativeEvent` in e && $t(e.nativeEvent);
}
function $t(e) {
  return typeof Event < `u` && e instanceof Event;
}
function en(e, t, n) {
  return re(n)
    ? new Proxy(Object.create(null), {
        get(e, r) {
          if (typeof r == `string` && r !== `then`)
            return (e) => t.runner.triggerWithError(n, r, e);
        },
      })
    : Object.fromEntries(
        Object.entries(e).map(([e, n]) => [
          e,
          re(n) ? (e) => t.runner.triggerWithError(n, e) : Yt(n, t),
        ]),
      );
}
var H, tn, nn, rn, an, on, sn;
function cn() {
  return (cn = e(() => {
    (se(),
      (H = f()),
      Ye(),
      $e(),
      rt(),
      V(),
      Pt(),
      Lt(),
      (tn = p()),
      (nn = {}),
      (rn = {}),
      (an = 1120),
      (on = new Set([
        `as`,
        `class`,
        `className`,
        `dangerouslySetInnerHTML`,
        `style`,
      ])),
      (sn = class extends H.Component {
        state = { failed: !1 };
        static getDerivedStateFromError() {
          return { failed: !0 };
        }
        componentDidCatch(e) {
          try {
            this.props.onError?.(e, this.props.component);
          } catch {}
        }
        componentDidUpdate(e) {
          this.state.failed &&
            e.resetKey !== this.props.resetKey &&
            this.setState({ failed: !1 });
        }
        render() {
          return this.state.failed ? null : this.props.children;
        }
      }));
  }))();
}
function ln() {
  return (ln = e(() => {
    cn();
  }))();
}
function un(e) {
  return {
    dimension: e.dimension,
    enter: dn(e.enter),
    exit: dn(e.exit),
    forceCompositeLayer: e.forceCompositeLayer,
    hideOverflow: e.hideOverflow,
    initial: dn(e.initial),
    insertMethod: e.insertMethod,
    itemAnchor: e.itemAnchor,
    layoutEnter: e.layoutEnter,
    layoutExit: e.layoutExit,
    layoutMove: e.layoutMove,
    preventInitialTransition: e.preventInitialTransition,
  };
}
function dn(e) {
  if (!e) return;
  let { translateX: t, translateY: n, ...r } = e;
  return { ...r, x: t, y: n };
}
function fn(e) {
  let { children: t } = e;
  return (0, _n.jsx)(O, { ...un(e), children: t });
}
function pn(e) {
  let { children: t } = e;
  return (0, _n.jsx)(ee, { ...un(e), children: t });
}
function mn({ children: e }) {
  return e;
}
function hn(e) {
  let { children: t } = e,
    n = (0, gn.useMemo)(
      () =>
        typeof t == `string` || typeof t == `number`
          ? (0, _n.jsx)(gn.Fragment, { children: t }, `transition-child`)
          : (0, gn.isValidElement)(t)
            ? t.key == null
              ? (0, gn.cloneElement)(t, { key: `transition-child` })
              : t
            : gn.Children.toArray(t),
      [t],
    );
  return (0, _n.jsx)(O, { ...un(e), children: n });
}
var gn, _n;
function vn() {
  return (vn = e(() => {
    (T(), (gn = f()), (_n = p()));
  }))();
}
var yn, bn;
function xn() {
  return (xn = e(() => {
    ((yn = `_Badge_147vh_1`), (bn = { Badge: yn }));
  }))();
}
function U(e) {
  if (e != null)
    return typeof e == `number` ? `calc(var(--spacing, 0.25rem) * ${e})` : e;
}
function Sn(e) {
  if (e == null) return;
  let t = String(e).split(/[:/]/).map(Number),
    [n, r = 1] = t;
  if (
    !(
      t.length > 2 ||
      !Number.isFinite(n) ||
      !Number.isFinite(r) ||
      n <= 0 ||
      r <= 0
    )
  )
    return { width: n, height: r };
}
function Cn(e) {
  if (e == null) return;
  let t = Sn(e);
  if (t) return `${t.width} / ${t.height}`;
  if (typeof e != `number`) return e.trim() || void 0;
}
function wn(e) {
  return Bn.has(e);
}
function Tn(e) {
  if (e != null)
    return typeof e == `number`
      ? { borderRadius: e }
      : typeof e == `string`
        ? { borderRadius: En(e) }
        : {
            borderEndEndRadius: En(e.bottomRight),
            borderEndStartRadius: En(e.bottomLeft),
            borderStartEndRadius: En(e.topRight),
            borderStartStartRadius: En(e.topLeft),
          };
}
function En(e) {
  if (e != null)
    return typeof e == `number`
      ? e
      : e === `none`
        ? `0`
        : e === `100%`
          ? `100%`
          : e === `full`
            ? `9999px`
            : wn(e)
              ? `var(--radius-${e})`
              : e;
}
function Dn(e) {
  return qn.has(e);
}
function On(e) {
  if (e === `white` || e === `black`) return !0;
  let t = e.indexOf(`-`);
  if (t === -1) return !1;
  let n = e.slice(0, t),
    r = e.slice(t + 1);
  return n === `alpha`
    ? Qn.has(r)
    : n === `gray`
      ? Yn.has(r)
      : Jn.has(n) && (Xn.has(r) || Zn.has(r));
}
function kn(e, t) {
  return Dn(e) ? `var(--${$n[t][e]})` : On(e) ? `var(--${e})` : void 0;
}
function An(e, t) {
  let n = e.lastIndexOf(`-`);
  if (n === -1) return;
  let r = e.slice(0, n);
  if (Jn.has(r))
    switch (e.slice(n + 1)) {
      case `soft`:
        return `var(--${r}-${t === `light` ? `100` : `800`})`;
      case `subtle`:
        return `var(--${r}-${t === `light` ? `50` : `900`})`;
      default:
        return;
    }
}
function jn(e, t) {
  return typeof t == `string` ? t : t?.[e];
}
function Mn(e, t = `light`) {
  let n = e;
  if (n)
    switch (n) {
      case `surface`:
        return `var(--color-surface)`;
      case `surface-inverted`:
        return `var(--color-text-prose)`;
      case `info`:
        return `var(--color-background-info-surface)`;
      case `warning`:
        return `var(--color-background-warning-surface)`;
      case `caution`:
        return `var(--color-background-caution-surface)`;
      case `success`:
        return `var(--color-background-success-surface)`;
      case `danger`:
        return `var(--color-background-danger-surface)`;
      case `discovery`:
        return `var(--color-background-discovery-surface)`;
      case `info-solid`:
      case `warning-solid`:
      case `caution-solid`:
      case `success-solid`:
      case `danger-solid`:
      case `discovery-solid`:
        return `var(--color-background-${n})`;
      case `surface-secondary`:
        return `var(--color-surface-secondary)`;
      case `surface-tertiary`:
        return `var(--color-surface-tertiary)`;
      case `surface-soft`:
        return `var(--color-background-primary-surface)`;
      case `surface-elevated`:
        return `var(--color-surface-elevated)`;
      case `surface-elevated-secondary`:
        return `var(--color-surface-elevated-secondary)`;
      case `border`:
        return `var(--color-border)`;
      case `border-subtle`:
        return `var(--color-border-subtle)`;
      case `border-strong`:
        return `var(--color-border-strong)`;
      default:
        return An(n, t) ?? kn(n, `background`) ?? n;
    }
}
function Nn(e, t) {
  return t == null || t === !1
    ? {}
    : t === !0
      ? { border: `1px solid var(--color-border)` }
      : typeof t == `string`
        ? { border: t }
        : typeof t == `number` || `size` in t
          ? { border: Pn(t, e) }
          : {
              borderBlock: Pn(t.y, e),
              borderBlockEnd: Pn(t.bottom, e),
              borderBlockStart: Pn(t.top, e),
              borderInline: Pn(t.x, e),
              borderInlineEnd: Pn(t.right, e),
              borderInlineStart: Pn(t.left, e),
            };
}
function Pn(e, t) {
  if (e != null)
    return typeof e == `number`
      ? e
        ? `${e}px solid ${Fn()}`
        : `0`
      : `${e.size}px ${e.style ?? `solid`} ${Fn(jn(t, e.color))}`;
}
function Fn(e) {
  let t = e;
  if (!t || t === "default") return `var(--color-border)`;
  switch (t) {
    case `subtle`:
      return `var(--color-border-subtle)`;
    case `strong`:
      return `var(--color-border-strong)`;
    case `info`:
      return `var(--color-border-info-surface)`;
    case `warning`:
      return `var(--color-border-warning-surface)`;
    case `caution`:
      return `var(--color-border-caution-surface)`;
    case `success`:
      return `var(--color-border-success-surface)`;
    case `danger`:
      return `var(--color-border-danger-surface)`;
    case `discovery`:
      return `var(--color-border-discovery-surface)`;
    default:
      return kn(t, `border`) ?? t;
  }
}
function In(e) {
  if (e == null) return;
  if (typeof e == `number` || typeof e == `string`) return Ln(U(e));
  let t = U(e.top ?? e.y),
    n = U(e.bottom ?? e.y),
    r = U(e.left ?? e.x),
    i = U(e.right ?? e.x),
    a = r != null || i != null;
  return {
    ..._({
      "w-box-gutter-block-end": n,
      "w-box-gutter-block-start": t,
      "w-box-gutter-inline-end": a ? (i ?? `0px`) : void 0,
      "w-box-gutter-inline-start": a ? (r ?? `0px`) : void 0,
    }),
    paddingBlockEnd: n,
    paddingBlockStart: t,
    paddingInlineEnd: i,
    paddingInlineStart: r,
  };
}
function Ln(e) {
  let t = e.includes(`(`) ? [e] : e.trim().split(/\s+/);
  if (t.length > 1) {
    let [e, n = e, r = e, i = n] = t;
    return In({ top: e, right: n, bottom: r, left: i });
  }
  return {
    ..._({
      "w-box-gutter-block-end": e,
      "w-box-gutter-block-start": e,
      "w-box-gutter-inline-end": e,
      "w-box-gutter-inline-start": e,
    }),
    paddingBlock: e,
    paddingInline: e,
  };
}
function Rn(e) {
  let t = e;
  if (t)
    switch (t) {
      case `default`:
      case `prose`:
        return `var(--color-text-prose)`;
      case `primary`:
        return `var(--color-text-primary)`;
      case `emphasis`:
        return `var(--color-text-emphasis)`;
      case `secondary`:
        return `var(--color-text-secondary)`;
      case `tertiary`:
        return `var(--color-text-tertiary)`;
      case `success`:
        return `var(--color-text-success)`;
      case `info`:
        return `var(--color-text-info)`;
      case `warning`:
        return `var(--color-text-warning)`;
      case `caution`:
        return `var(--color-text-caution)`;
      case `danger`:
        return `var(--color-text-danger)`;
      case `discovery`:
        return `var(--color-text-discovery)`;
      default:
        return kn(t, `foreground`) ?? t;
    }
}
function zn(e) {
  return Rn(e);
}
var Bn, Vn, Hn, Un, Wn, Gn, Kn, qn, Jn, Yn, Xn, Zn, Qn, $n;
function W() {
  return (W = e(() => {
    (g(),
      (Bn = new Set([
        `none`,
        `2xs`,
        `xs`,
        `sm`,
        `md`,
        `lg`,
        `xl`,
        `2xl`,
        `3xl`,
        `4xl`,
        `full`,
        `100%`,
      ])),
      (Vn = [`green`, `red`, `pink`, `orange`, `yellow`, `purple`, `blue`]),
      (Hn = [`gray`, ...Vn]),
      (Un = [
        `0`,
        `25`,
        `50`,
        `75`,
        `100`,
        `150`,
        `200`,
        `250`,
        `300`,
        `350`,
        `400`,
        `450`,
        `500`,
        `550`,
        `600`,
        `650`,
        `700`,
        `750`,
        `800`,
        `850`,
        `900`,
        `925`,
        `950`,
        `975`,
        `1000`,
      ]),
      (Wn = [
        `25`,
        `50`,
        `75`,
        `100`,
        `200`,
        `300`,
        `400`,
        `500`,
        `600`,
        `700`,
        `800`,
        `900`,
        `950`,
        `1000`,
      ]),
      (Gn = [`a25`, `a50`, `a75`, `a100`, `a200`, `a300`]),
      (Kn = [
        `base`,
        `0`,
        `01`,
        `02`,
        `04`,
        `05`,
        `06`,
        `08`,
        `10`,
        `12`,
        `15`,
        `16`,
        `20`,
        `25`,
        `30`,
        `35`,
        `40`,
        `50`,
        `60`,
        `70`,
      ]),
      (qn = new Set(Hn)),
      (Jn = new Set(Vn)),
      (Yn = new Set(Un)),
      (Xn = new Set(Wn)),
      (Zn = new Set(Gn)),
      (Qn = new Set(Kn)),
      ($n = {
        foreground: {
          blue: `blue-500`,
          gray: `gray-700`,
          green: `green-700`,
          orange: `orange-700`,
          pink: `pink-600`,
          purple: `purple-700`,
          red: `red-700`,
          yellow: `yellow-700`,
        },
        background: {
          blue: `blue-a50`,
          gray: `gray-100`,
          green: `green-a50`,
          orange: `orange-a50`,
          pink: `pink-a50`,
          purple: `purple-a50`,
          red: `red-a50`,
          yellow: `yellow-a50`,
        },
        border: {
          blue: `blue-a100`,
          gray: `gray-200`,
          green: `green-a100`,
          orange: `orange-a100`,
          pink: `pink-a100`,
          purple: `purple-a100`,
          red: `red-a100`,
          yellow: `yellow-a100`,
        },
      }));
  }))();
}
function er({
  children: e,
  color: t,
  label: n,
  maxWidth: r,
  onHover: i,
  padding: a,
  pill: o = !0,
  size: s,
  variant: c,
  weight: l = `medium`,
}) {
  let u = (0, nr.useContext)(B),
    d = tr(t),
    f = d == null ? t : void 0,
    p =
      typeof a == `number` ||
      typeof a == `string` ||
      a?.bottom != null ||
      a?.top != null ||
      a?.y != null,
    m = {
      className: bn.Badge,
      color: d,
      "data-d-component": `badge`,
      "data-d-hoverable": i ? `` : void 0,
      "data-d-weight": l,
      pill: o,
      size: s,
      style: {
        ...In(a),
        maxWidth: r,
        ...(f == null ? {} : { backgroundColor: Mn(jn(u, f), u) }),
        ...(p ? { height: `auto` } : {}),
      },
      variant: c,
      ...(i == null
        ? {}
        : { onMouseEnter: () => i(!0), onMouseLeave: () => i(!1) }),
    };
  return (0, rr.jsx)(Be, {
    className: m.className,
    color: m.color,
    "data-d-component": m[`data-d-component`],
    "data-d-hoverable": m[`data-d-hoverable`],
    "data-d-weight": m[`data-d-weight`],
    onMouseEnter: m.onMouseEnter,
    onMouseLeave: m.onMouseLeave,
    pill: m.pill,
    size: m.size,
    style: m.style,
    variant: m.variant,
    children: e ?? n ?? null,
  });
}
function tr(e) {
  switch (e) {
    case `secondary`:
      return `secondary`;
    case `success`:
      return `success`;
    case `danger`:
      return `danger`;
    case `warning`:
      return `warning`;
    case `info`:
      return `info`;
    case `discovery`:
      return `discovery`;
    default:
      return;
  }
}
var nr, rr;
function ir() {
  return (ir = e(() => {
    (we(), V(), (nr = f()), xn(), W(), (rr = p()));
  }))();
}
var ar, or;
function sr() {
  return (sr = e(() => {
    ((ar = `_Blockquote_15us7_1`), (or = { Blockquote: ar }));
  }))();
}
var cr, lr, ur, dr;
function fr() {
  return (fr = e(() => {
    ((cr = f()),
      V(),
      (lr = p()),
      (ur = ({ value: e }) => {
        "use forget";
        let t = (0, cr.useContext)(Tt),
          [n] = (0, cr.useState)(t);
        return n
          ? String(e)
              .split(/(\s+)/u)
              .map((e, t) =>
                !e || /^\s+$/u.test(e)
                  ? e
                  : (0, lr.jsx)(dr, { children: e }, t),
              )
          : e;
      }),
      (dr = ({ children: e }) => {
        "use forget";
        let t = (0, cr.useContext)(Tt),
          [n] = (0, cr.useState)(t);
        return (0, lr.jsx)(`span`, {
          "data-d-stream-word": n ? `` : void 0,
          children: e,
        });
      }));
  }))();
}
function pr(e) {
  return mr.Children.map(e, (e) =>
    typeof e == `string` || typeof e == `number`
      ? (0, hr.jsx)(ur, { value: e })
      : (0, mr.isValidElement)(e) && e.type === mr.Fragment
        ? (0, mr.cloneElement)(e, {}, pr(e.props.children))
        : e,
  );
}
var mr, hr;
function gr() {
  return (gr = e(() => {
    ((mr = f()), fr(), (hr = p()));
  }))();
}
function _r({ children: e }) {
  return (0, vr.jsx)(`blockquote`, {
    className: or.Blockquote,
    "data-d-component": `blockquote`,
    children: pr(e),
  });
}
var vr;
function yr() {
  return (yr = e(() => {
    (sr(), gr(), (vr = p()));
  }))();
}
var br, xr;
function Sr() {
  return (Sr = e(() => {
    ((br = `_Box_9vx83_1`), (xr = { Box: br }));
  }))();
}
var Cr, wr;
function Tr() {
  return (Tr = e(() => {
    ((Cr = f()), (wr = (0, Cr.createContext)(void 0)));
  }))();
}
var Er, Dr;
function Or() {
  return (Or = e(() => {
    ((Er = `_Caption_iyju4_1`), (Dr = { Caption: Er }));
  }))();
}
var kr, Ar;
function jr() {
  return (jr = e(() => {
    ((kr = `_TextBase_1o0qd_1`), (Ar = { TextBase: kr }));
  }))();
}
function Mr({
  as: e,
  children: t,
  className: n,
  color: r,
  "data-d-component": i,
  "data-d-highlight": o,
  "data-d-inline": s,
  fontStyle: c,
  htmlFor: l,
  id: u,
  maxLines: d,
  minLines: f,
  preserveWhitespace: p,
  size: m,
  style: h,
  strong: g,
  tabularNums: _,
  textAlign: v,
  textDecoration: y,
  truncate: b,
  weight: x,
  width: S,
}) {
  let C = (0, Nr.useContext)(B),
    w = e,
    T = f != null && Number.isFinite(f) && f > 0 ? f : void 0;
  return (0, Pr.jsx)(w, {
    className: a(Ar.TextBase, n),
    "data-d-component": i,
    "data-d-size": m,
    "data-d-default-strong": g ? `` : void 0,
    "data-d-weight": x,
    "data-d-font-style": c,
    "data-d-has-width": S == null ? void 0 : `true`,
    "data-d-highlight": o,
    "data-d-inline": s,
    "data-d-text-align": v,
    "data-d-text-decoration": y,
    "data-d-truncate": b ? `true` : void 0,
    "data-d-clamp-lines": d ? `true` : void 0,
    "data-d-min-lines": T ? `true` : void 0,
    "data-d-tabular-nums": _ ? `true` : void 0,
    "data-d-whitespace": p ? `preserve` : void 0,
    htmlFor: l,
    id: u,
    style: {
      ...h,
      color: zn(jn(C, r)) ?? h?.color,
      WebkitLineClamp: d ?? h?.WebkitLineClamp,
      minHeight: T ? `${T}lh` : h?.minHeight,
      width: S ?? h?.width,
    },
    children: i === `shimmer-text` ? t : pr(t),
  });
}
var Nr, Pr;
function Fr() {
  return (Fr = e(() => {
    (u(), V(), (Nr = f()), jr(), gr(), W(), (Pr = p()));
  }))();
}
var Ir, Lr;
function Rr() {
  return (Rr = e(() => {
    ((Ir = f()), (Lr = (0, Ir.createContext)(!1)));
  }))();
}
function zr({
  children: e,
  color: t,
  maxLines: n,
  size: r = `lg`,
  textAlign: i,
  truncate: a,
  weight: o = `normal`,
}) {
  return (0, Br.jsx)(Lr.Provider, {
    value: !0,
    children: (0, Br.jsx)(Mr, {
      as: `span`,
      className: Dr.Caption,
      color: t,
      "data-d-component": `caption`,
      maxLines: n,
      size: r,
      textAlign: i,
      truncate: a,
      weight: o,
      children: e,
    }),
  });
}
var Br;
function Vr() {
  return (Vr = e(() => {
    (Or(), Fr(), Rr(), (Br = p()));
  }))();
}
function Hr(e) {
  return (0, Ur.jsx)(G, {
    as: `div`,
    component: `col`,
    direction: `col`,
    layout: e,
  });
}
var Ur;
function Wr() {
  return (Wr = e(() => {
    (Za(), (Ur = p()));
  }))();
}
var Gr, Kr;
function qr() {
  return (qr = e(() => {
    ((Gr = `_DatePicker_1w0hr_1`), (Kr = { DatePicker: Gr }));
  }))();
}
var Jr;
function Yr() {
  return (Yr = e(() => {
    Jr = {
      button: { target: `button` },
      carousel: null,
      checkbox: { affordance: `option`, target: `checkbox` },
      "date-picker": { affordance: `option`, target: `date_picker` },
      form: null,
      input: { affordance: `value_input`, target: `input` },
      "popover-trigger": { target: `popover_trigger` },
      pressable: { target: `pressable` },
      "radio-group": { affordance: `option`, target: `radio_group` },
      "segmented-control": {
        affordance: `option`,
        target: `segmented_control`,
      },
      select: { affordance: `option`, target: `select` },
      slider: { affordance: `value_input`, target: `slider` },
      textarea: { affordance: `value_input`, target: `textarea` },
    };
  }))();
}
function Xr({
  align: e,
  block: t,
  clearable: n,
  defaultValue: r,
  disabled: i,
  max: a,
  min: o,
  onChange: s,
  pill: c = !0,
  placeholder: l,
  side: u,
  size: d = `xl`,
  value: f,
  variant: p,
}) {
  let m = pt(),
    h = (0, $r.useId)(),
    g = (0, $r.useContext)(wr),
    _ = (0, $r.useRef)(null),
    [v, y] = (0, $r.useState)(() => Zr(r ?? f)),
    b = f != null,
    x = f == null ? v : Zr(f);
  return (0, ei.jsx)(`span`, {
    className: Kr.DatePicker,
    "data-d-block": t ? `` : void 0,
    "data-d-component": `date-picker`,
    children: (0, ei.jsx)(j, {
      align: e,
      "aria-labelledby": g,
      block: t ?? !0,
      clearable: n,
      disabled: i,
      dropdownIconType: `chevronDown`,
      id: h,
      max: Zr(a) ?? void 0,
      min: Zr(o) ?? void 0,
      onChange: (e) => {
        let t = _.current;
        (e == null && t?.contains(t.ownerDocument.activeElement) && t.focus(),
          b || y(e));
        let n = Qr(e);
        m({ ...Jr[`date-picker`], value: n }, ft(s, n));
      },
      onTriggerClickCapture: () => m({ ...Jr[`date-picker`], value: f ?? r }),
      pill: c,
      placeholder: l,
      side: u,
      size: d,
      triggerDateFormat: `MM/dd/yy`,
      triggerRef: _,
      value: x,
      valueType: `date`,
      variant: p,
    }),
  });
}
function Zr(e) {
  if (!e) return null;
  let [t, n, r] = e.split(`-`).map(Number);
  if (!t || !n || !r) return null;
  let i = new Date(t, n - 1, r);
  return Number.isNaN(i.getTime()) ? null : i;
}
function Qr(e) {
  return e
    ? `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`
    : ``;
}
var $r, ei;
function ti() {
  return (ti = e(() => {
    (F(), V(), ($r = f()), qr(), Tr(), Yr(), (ei = p()));
  }))();
}
var ni, ri;
function ii() {
  return (ii = e(() => {
    ((ni = `_Text_mwc9x_1`), (ri = { Text: ni }));
  }))();
}
function ai({
  children: e,
  color: t,
  highlight: n,
  inline: r,
  italic: i,
  lineThrough: a,
  maxLines: o,
  minLines: s,
  preserveWhitespace: c,
  size: l,
  strong: u = !1,
  tabularNums: d,
  textAlign: f,
  truncate: p,
  underline: m,
  weight: h,
  width: g,
}) {
  let _ = (0, oi.useContext)(Lr),
    v = r ?? (_ || !!n),
    y = a
      ? `line-through`
      : m === `dotted`
        ? `underline-dotted`
        : m
          ? `underline`
          : void 0,
    b = n ? `mark` : v ? `span` : `p`;
  return (0, si.jsx)(Lr.Provider, {
    value: !0,
    children: (0, si.jsx)(Mr, {
      as: b,
      className: ri.Text,
      color: t,
      "data-d-component": `text`,
      "data-d-highlight": typeof n == `string` ? n : n ? `` : void 0,
      "data-d-inline": v ? `` : void 0,
      fontStyle: i ? `italic` : void 0,
      maxLines: o,
      minLines: s,
      preserveWhitespace: c,
      size: l,
      strong: u && h == null,
      tabularNums: d,
      textAlign: f,
      textDecoration: y,
      truncate: p,
      weight: h,
      width: g,
      children: e,
    }),
  });
}
var oi, si;
function ci() {
  return (ci = e(() => {
    (ii(), Fr(), Rr(), (oi = f()), (si = p()));
  }))();
}
function li({ children: e, weight: t }) {
  return (0, pi.jsx)(ai, { inline: !0, strong: !0, weight: t, children: e });
}
function ui({ children: e }) {
  return (0, pi.jsx)(ai, { inline: !0, italic: !0, children: e });
}
function di({ children: e }) {
  return (0, pi.jsx)(ai, { inline: !0, lineThrough: !0, children: e });
}
function fi({ children: e }) {
  return (0, pi.jsx)(ai, { inline: !0, underline: !0, children: e });
}
var pi;
function mi() {
  return (mi = e(() => {
    (ci(), (pi = p()));
  }))();
}
var hi, gi, _i;
function vi() {
  return (vi = e(() => {
    ((hi = `_Grid_1c5r4_1`),
      (gi = `_Item_1c5r4_8`),
      (_i = { Grid: hi, Item: gi }));
  }))();
}
function yi(e) {
  if (e != null)
    return typeof e == `number`
      ? `repeat(${Math.max(1, Math.floor(e))}, minmax(0, 1fr))`
      : typeof e == `string`
        ? e
        : e.map(xi).join(` `);
}
function bi(e) {
  if (e != null) return `span ${Math.max(1, Math.floor(e))}`;
}
function xi(e) {
  return typeof e == `number` ? `${e}fr` : e;
}
function Si({
  children: e,
  columnGap: t,
  columns: n = `md`,
  gap: r,
  minChildWidth: i,
  rowGap: a,
  rows: o,
}) {
  let s = (0, wi.useContext)(Dt),
    c = s.includes(`md`) ? `md` : s.includes(`sm`) ? `sm` : `base`,
    l = n === `sm` || n === `md` || n === `lg` ? Ei[n][c] : n;
  return (0, Ti.jsx)(`div`, {
    className: _i.Grid,
    "data-d-component": `grid`,
    style: {
      ...(r == null ? { rowGap: U(4), columnGap: U(3) } : { gap: U(r) }),
      ...(a == null ? {} : { rowGap: U(a) }),
      ...(t == null ? {} : { columnGap: U(t) }),
      gridTemplateColumns:
        i == null ? yi(l) : `repeat(auto-fit, minmax(min(${i}px, 100%), 1fr))`,
      gridTemplateRows: yi(o),
    },
    children: e,
  });
}
function Ci({ children: e, rowSpan: t, span: n, ...r }) {
  let i =
    (0, wi.isValidElement)(e) &&
    e.type !== wi.Fragment &&
    Object.values(r).every((e) => e === void 0);
  return (0, Ti.jsx)(G, {
    as: `div`,
    className: _i.Item,
    component: `grid-item`,
    layout: r,
    gap: i ? 0 : r.gap,
    variant: i ? `transparent` : void 0,
    style: _({
      "grid-item-column": bi(n) ?? `auto`,
      "grid-item-row": bi(t) ?? `auto`,
    }),
    children: e,
  });
}
var wi, Ti, Ei;
function Di() {
  return (Di = e(() => {
    (V(),
      g(),
      (wi = f()),
      vi(),
      Za(),
      W(),
      (Ti = p()),
      (Ei = {
        sm: { base: 2, sm: 3, md: 4 },
        md: { base: 2, sm: 3, md: 3 },
        lg: { base: 1, sm: 1, md: 2 },
      }));
  }))();
}
function Oi({ color: e, inline: t = !1, name: n, size: r }) {
  let i = (0, ki.useContext)(B),
    a = Fe(n),
    o = r ?? (t ? void 0 : `md`);
  return a
    ? (0, Ai.jsx)(Ee, {
        "data-d-component": `icon`,
        "data-d-inline": t ? `` : void 0,
        name: a,
        style: {
          color: zn(jn(i, e)),
          fontSize: o ? ji[o] : void 0,
          display: t ? `inline-block` : void 0,
          verticalAlign: t ? `text-bottom` : void 0,
        },
      })
    : null;
}
var ki, Ai, ji;
function Mi() {
  return (Mi = e(() => {
    (be(),
      V(),
      (ki = f()),
      W(),
      (Ai = p()),
      (ji = { xs: 12, sm: 14, md: 16, lg: 18, xl: 20, "2xl": 24, "3xl": 32 }));
  }))();
}
function Ni(e, t) {
  if (!e) return ``;
  let n = Pi(t),
    r = !0,
    i = ``,
    a = ``,
    o = 0,
    s = 0;
  for (let t = 0; t < n.length; t += 1) {
    let c = n[t];
    if (!c) continue;
    if (c.kind === `literal`) {
      for (let t of c.value)
        ((a += t), e[s] === t && ((s += 1), (o = a.length)));
      continue;
    }
    let l = n[t + 1],
      u =
        l?.kind === `literal` && l.protectsTokens ? e.indexOf(l.value, s) : -1,
      d = u === -1 ? e.length : u;
    for (let t of c.value) {
      let n;
      for (; s < d; ) {
        let r = e[s];
        if (((s += 1), r && Ii(t, r))) {
          n = r;
          break;
        }
      }
      if (!n) {
        r = !1;
        continue;
      }
      ((i += a + n), (a = ``), (o = 0));
    }
    u !== -1 && (s = u);
  }
  return i + (r ? a : a.slice(0, o));
}
function Pi(e) {
  let t = [],
    n = (e, n) => {
      let r = t.at(-1);
      if (r?.kind === `literal`) {
        ((r.value += e), (r.protectsTokens ||= n));
        return;
      }
      t.push({ kind: `literal`, protectsTokens: n, value: e });
    },
    r = (e) => {
      let n = t.at(-1);
      if (n?.kind === `tokens`) {
        n.value.push(e);
        return;
      }
      t.push({ kind: `tokens`, value: [e] });
    };
  for (let t = 0; t < e.length; t += 1) {
    let i = e[t] ?? ``;
    if (i === `\\` && t + 1 < e.length) {
      t += 1;
      let r = e[t] ?? ``;
      n(r, Fi(r));
    } else Fi(i) ? r(i) : n(i, !1);
  }
  return t;
}
function Fi(e) {
  return e === `9` || e === `a` || e === `*`;
}
function Ii(e, t) {
  let n = t.charCodeAt(0),
    r = n >= 48 && n <= 57,
    i = (n >= 65 && n <= 90) || (n >= 97 && n <= 122);
  return e === `9` ? r : e === `a` ? i : r || i;
}
var Li, Ri;
function zi() {
  return (zi = e(() => {
    ((Li = `_Plain_tkltl_1`), (Ri = { Plain: Li }));
  }))();
}
function Bi({
  autoSelect: e,
  defaultValue: t = ``,
  disabled: n,
  fontSize: r,
  inputType: i = `text`,
  invalid: a,
  mask: o,
  name: s,
  onChange: c,
  pill: l = !0,
  placeholder: u,
  required: d,
  size: f = `xl`,
  value: p,
  variant: m,
}) {
  let h = pt(),
    g = (0, Vi.useId)(),
    _ = (0, Vi.useContext)(wr),
    v = m === `plain`,
    [y, b] = (0, Vi.useState)(() => (o ? Ni(t, o) : t)),
    x = p != null,
    { dispatch: S, hasPendingEvent: C } = _t(c, g),
    w = o && p != null ? Ni(p, o) : p,
    T = x && !C ? w : y,
    E = o && i === `number` ? `text` : i;
  return (0, Hi.jsx)(Te, {
    "aria-invalid": a || void 0,
    "aria-labelledby": _,
    autoSelect: e,
    className: v ? Ri.Plain : void 0,
    "data-d-component": `input`,
    disabled: n,
    id: g,
    invalid: a,
    name: s,
    onClickCapture: (e) => {
      n || ht(e) || h(Jr.input);
    },
    onChange: (e) => {
      let t = e.currentTarget,
        n = t.value,
        r = t.selectionStart,
        i = t.selectionEnd,
        a = o ? Ni(n, o) : n;
      (o &&
        ((t.value = a),
        r != null &&
          i != null &&
          t.setSelectionRange(
            Ni(n.slice(0, r), o).length,
            Ni(n.slice(0, i), o).length,
            t.selectionDirection ?? void 0,
          )),
        b(a),
        S(a));
    },
    pill: l,
    placeholder: u,
    required: d,
    size: f,
    style:
      r === `fill`
        ? { fontSize: `calc(var(--input-size) * 0.75)`, lineHeight: 1 }
        : void 0,
    type: E,
    value: T,
    variant: v ? `outline` : m,
  });
}
var Vi, Hi;
function Ui() {
  return (Ui = e(() => {
    (xe(), (Vi = f()), V(), zi(), Tr(), Yr(), (Hi = p()));
  }))();
}
var Wi, Gi;
function Ki() {
  return (Ki = e(() => {
    ((Wi = `_Label_1iqj1_1`), (Gi = { Label: Wi }));
  }))();
}
function qi({
  children: e,
  color: t,
  htmlFor: n,
  size: r = `sm`,
  textAlign: i,
  truncate: a,
  weight: o = `medium`,
  width: s,
}) {
  let c = (0, Ji.useContext)(wr);
  return (0, Yi.jsx)(Lr.Provider, {
    value: !0,
    children: (0, Yi.jsx)(Mr, {
      as: `label`,
      className: Gi.Label,
      color: t,
      "data-d-component": `label`,
      htmlFor: n,
      id: n == null ? c : void 0,
      size: r,
      textAlign: i,
      truncate: a,
      weight: o,
      width: s,
      children: e,
    }),
  });
}
var Ji, Yi;
function Xi() {
  return (Xi = e(() => {
    ((Ji = f()), Ki(), Fr(), Tr(), Rr(), (Yi = p()));
  }))();
}
function Zi(e) {
  return (0, Qi.jsx)(G, {
    as: `div`,
    component: `row`,
    direction: `row`,
    layout: e,
  });
}
var Qi;
function $i() {
  return ($i = e(() => {
    (Za(), (Qi = p()));
  }))();
}
var ea, ta;
function na() {
  return (na = e(() => {
    ((ea = `_Select_iaoka_1`), (ta = { Select: ea }));
  }))();
}
function ra({
  align: e,
  ariaLabel: t,
  block: n,
  clearable: r,
  defaultValue: i = ``,
  disabled: a,
  name: o,
  onChange: s,
  options: c = [],
  pill: l = !0,
  placeholder: u,
  required: d,
  searchable: f,
  side: p,
  size: m = `xl`,
  value: h,
  variant: g,
}) {
  let _ = pt(),
    v = (0, ia.useId)(),
    y = (0, ia.useContext)(wr),
    [b, x] = (0, ia.useState)(i),
    S = h ?? b,
    C = n ?? g !== `ghost`;
  return (0, aa.jsx)(`span`, {
    className: ta.Select,
    "data-d-block": C ? `` : void 0,
    "data-d-component": `select`,
    children: (0, aa.jsx)(he, {
      align: e,
      "aria-label": t,
      "aria-labelledby": t == null ? y : void 0,
      block: C,
      clearable: r,
      disabled: a,
      dropdownIconType: `chevronDown`,
      id: v,
      name: o,
      onChange: (e) => {
        (h ?? x(e.value), _({ ...Jr.select, value: e.value }, ft(s, e.value)));
      },
      onTriggerClickCapture: () => _({ ...Jr.select, value: h ?? i }),
      options: c,
      pill: l,
      placeholder: u,
      required: d,
      searchable: f,
      side: p,
      size: m,
      value: S,
      variant: g,
    }),
  });
}
var ia, aa;
function oa() {
  return (oa = e(() => {
    (He(), V(), (ia = f()), na(), Tr(), Yr(), (aa = p()));
  }))();
}
var sa, ca, la, ua, da, fa, pa, ma, ha;
function ga() {
  return (ga = e(() => {
    ((sa = `_Slider_r3j0t_1`),
      (ca = `_Root_r3j0t_6`),
      (la = `_SliderContainer_r3j0t_19`),
      (ua = `_Track_r3j0t_28`),
      (da = `_Range_r3j0t_34`),
      (fa = `_StepMarkers_r3j0t_41`),
      (pa = `_StepMarker_r3j0t_41`),
      (ma = `_Thumb_r3j0t_58`),
      (ha = {
        Slider: sa,
        Root: ca,
        SliderContainer: la,
        Track: ua,
        Range: da,
        StepMarkers: fa,
        StepMarker: pa,
        Thumb: ma,
      }));
  }))();
}
function _a({
  defaultValue: e,
  disabled: t,
  marks: n,
  max: a,
  min: s,
  name: c,
  onChange: u,
  required: d,
  sliderStyle: f = `continuous`,
  step: p,
  value: m,
}) {
  let h = pt(),
    g = (0, Ca.useId)(),
    _ = (0, Ca.useContext)(wr),
    v = ba(s, Ta),
    y = xa(p, Da),
    b = Math.max(v + y, ba(a, Ea)),
    [x, S] = (0, Ca.useState)(() => ya(e ?? va(v, b), { max: b, min: v })),
    C = m != null,
    { dispatch: w, hasPendingEvent: T } = _t(u, g),
    E = ya(C && !T ? m : x, { max: b, min: v }),
    D = (0, Ca.useMemo)(
      () => Sa(n, { max: b, min: v })?.sort((e, t) => e.value - t.value),
      [n, b, v],
    ),
    O = (0, Ca.useRef)(null),
    k =
      Number.isFinite(v) &&
      Number.isFinite(b) &&
      Number.isFinite(y) &&
      y > 0 &&
      b >= v
        ? Math.max(0, Math.round((b - v) / y))
        : 0,
    A = Math.min(k + 1, Oa),
    j = f === `stepped` && k > 0 ? Array.from({ length: A }, (e, t) => t) : [],
    M = (e) => {
      let t = ya(e, { max: b, min: v });
      (S(t), w(t));
    };
  return (0, wa.jsx)(`div`, {
    className: ha.Slider,
    "data-d-component": `slider`,
    onClickCapture: (e) => {
      t || ht(e) || h(Jr.slider);
    },
    children: (0, wa.jsxs)(`div`, {
      className: ha.SliderContainer,
      children: [
        (0, wa.jsxs)(l, {
          className: ha.Root,
          "data-slider-style": f,
          disabled: t,
          max: b,
          min: v,
          name: c,
          onValueChange: (e) => {
            M(e[0]);
          },
          step: y,
          value: [E],
          children: [
            (0, wa.jsxs)(o, {
              className: ha.Track,
              children: [
                (0, wa.jsx)(i, { className: ha.Range }),
                j.length > 0 &&
                  (0, wa.jsx)(`div`, {
                    "aria-hidden": !0,
                    className: ha.StepMarkers,
                    "data-slider-rendered-marker-count": j.length,
                    children: j.map((e) =>
                      (0, wa.jsx)(
                        `span`,
                        {
                          className: ha.StepMarker,
                          "data-slider-step-marker": !0,
                        },
                        e,
                      ),
                    ),
                  }),
              ],
            }),
            (0, wa.jsx)(r, {
              "aria-label": _ ? void 0 : `Slider`,
              "aria-labelledby": _,
              "aria-required": d || void 0,
              className: ha.Thumb,
              ref: O,
            }),
          ],
        }),
        D &&
          D.length > 0 &&
          (0, wa.jsx)(Me, { marks: D, max: b, min: v, thumbRef: O }),
      ],
    }),
  });
}
function va(e, t) {
  return e + (t - e) / 2;
}
function ya(e, { max: t, min: n }) {
  return Math.min(t, Math.max(n, ba(e, va(n, t))));
}
function ba(e, t) {
  let n = Number(e);
  return Number.isFinite(n) ? n : t;
}
function xa(e, t) {
  let n = ba(e, t);
  return n > 0 ? n : t;
}
function Sa(e, { max: t, min: n }) {
  if (!e) return e;
  let r = new Set(),
    i = [];
  for (let a of e) {
    let e = Number(a.value);
    !Number.isFinite(e) ||
      e < n ||
      e > t ||
      r.has(e) ||
      (r.add(e), i.push({ ...a, value: e }));
  }
  return i;
}
var Ca, wa, Ta, Ea, Da, Oa;
function ka() {
  return (ka = e(() => {
    (m(),
      Ne(),
      V(),
      (Ca = f()),
      ga(),
      Tr(),
      Yr(),
      (wa = p()),
      (Ta = 0),
      (Ea = 100),
      (Da = 1),
      (Oa = 12));
  }))();
}
function Aa({
  autoResize: e,
  autoSelect: t,
  defaultValue: n = ``,
  disabled: r,
  invalid: i,
  maxRows: a,
  name: o,
  onChange: s,
  placeholder: c,
  required: l,
  rows: u,
  size: d = `xl`,
  value: f,
  variant: p,
}) {
  let m = pt(),
    h = (0, ja.useId)(),
    g = (0, ja.useContext)(wr),
    [_, v] = (0, ja.useState)(n),
    y = f != null,
    { dispatch: b, hasPendingEvent: x } = _t(s, h);
  return (0, Ma.jsx)(ve, {
    "aria-invalid": i || void 0,
    "aria-labelledby": g,
    autoResize: e,
    autoSelect: t,
    "data-d-component": `textarea`,
    disabled: r,
    id: h,
    invalid: i,
    maxRows: a,
    name: o,
    onClickCapture: (e) => {
      r || ht(e) || m(Jr.textarea);
    },
    onChange: (e) => {
      let t = e.target.value;
      (v(t), b(t));
    },
    placeholder: c,
    required: l,
    rows: u,
    size: d,
    value: y && !x ? f : _,
    variant: p,
  });
}
var ja, Ma;
function Na() {
  return (Na = e(() => {
    (ye(), (ja = f()), V(), Tr(), Yr(), (Ma = p()));
  }))();
}
var Pa, Fa;
function Ia() {
  return (Ia = e(() => {
    ((Pa = `_Title_ff77z_1`), (Fa = { Title: Pa }));
  }))();
}
function La({
  children: e,
  color: t,
  italic: n,
  maxLines: r,
  size: i = `md`,
  strong: a = !0,
  tabularNums: o,
  textAlign: s,
  truncate: c,
  weight: l,
  width: u,
}) {
  return (0, Ra.jsx)(Mr, {
    as: za[i] ?? `h3`,
    className: Fa.Title,
    color: t,
    "data-d-component": `title`,
    fontStyle: n ? `italic` : void 0,
    maxLines: r,
    size: i,
    tabularNums: o,
    textAlign: s,
    truncate: c,
    weight: l ?? (a ? `semibold` : `normal`),
    width: u,
    children: e,
  });
}
var Ra, za;
function Ba() {
  return (Ba = e(() => {
    (Ia(),
      Fr(),
      (Ra = p()),
      (za = {
        sm: `h4`,
        md: `h3`,
        lg: `h2`,
        xl: `h1`,
        "2xl": `h1`,
        "3xl": `h2`,
        "4xl": `h1`,
        "5xl": `h1`,
      }));
  }))();
}
function Va(e) {
  return (
    (typeof e != `string` && qa.has(e)) ||
    e === $a ||
    e === Hr ||
    e === Si ||
    e === Ci ||
    e === Zi ||
    e === zr ||
    e === ai ||
    e === La ||
    e === li ||
    e === ui ||
    e === di ||
    e === fi
  );
}
function Ha(e) {
  let t = [];
  return (
    Ka.Children.forEach(e, (e) => {
      let n = st(e);
      n?.type === Ka.Fragment
        ? t.push(...Ha(n.props.children))
        : n && t.push(n);
    }),
    t
  );
}
function Ua(e) {
  let t = 0,
    n = 0,
    r = !1,
    i = !1;
  for (let a of Ha(e))
    if (
      a.type === Bi ||
      a.type === Aa ||
      a.type === _a ||
      a.type === ra ||
      a.type === Xr
    )
      t += 1;
    else if (a.type === qi || Va(a.type)) {
      n += +(a.type === qi);
      let e = Ua(a.props.children);
      ((t += e.controls),
        (n += e.labels),
        (r ||= e.unknown),
        (i ||=
          e.invalidLabel ||
          (a.type === qi &&
            (a.props.htmlFor != null ||
              !Wa(a.props.children) ||
              e.controls > 0))));
    } else a.type !== Oi && (r = !0);
  return { controls: t, labels: n, unknown: r, invalidLabel: i };
}
function Wa(e) {
  let t = !1;
  return (
    Ka.Children.forEach(e, (e) => {
      if (typeof e == `string` || typeof e == `number`)
        t ||= String(e).trim().length > 0;
      else {
        let n = st(e);
        n && (t ||= Wa(n.props.children));
      }
    }),
    t
  );
}
function Ga(e) {
  let t = Ua(e);
  if (t.labels !== 0) {
    if (t.labels !== 1 || t.invalidLabel || t.unknown) return !1;
    if (t.controls !== 0) return t.controls === 1;
  }
}
var Ka, qa;
function Ja() {
  return (Ja = e(() => {
    (V(),
      (Ka = f()),
      no(),
      Vr(),
      Wr(),
      ti(),
      mi(),
      Di(),
      Mi(),
      Ui(),
      Xi(),
      $i(),
      oa(),
      ka(),
      ci(),
      Na(),
      Ba(),
      (qa = new WeakSet()));
  }))();
}
function G({
  as: e,
  aspectMode: t,
  boxRef: n,
  className: r,
  component: i,
  componentSize: o,
  hostProps: s,
  inline: c,
  layout: l,
  shadow: u,
  snapAlign: d,
  style: f,
  variant: p,
  ...m
}) {
  let {
      align: h,
      ariaHidden: g,
      ariaLabel: v,
      ariaLive: y,
      ariaAtomic: b,
      ariaDisabled: x,
      aspectRatio: S,
      background: C,
      border: w,
      children: T,
      clip: E,
      columnGap: D,
      disableAutoSpacing: O = !1,
      direction: k = `col`,
      flex: A,
      flush: j,
      gap: M,
      height: N,
      flexInRow: P,
      justify: F,
      maxHeight: ee,
      maxSize: te,
      maxWidth: I,
      minHeight: L,
      minSize: ne,
      minWidth: re,
      padding: R,
      radius: ie,
      role: ae,
      rowGap: oe,
      scrollable: se,
      size: ce,
      theme: le,
      width: ue,
      wrap: de,
    } = { ...l, ...m },
    fe = (0, Ya.useContext)(wr),
    pe = (0, Ya.useId)(),
    me =
      i === `box` || i === `row` || i === `col` || i === `grid-item`
        ? Ga(T)
        : !1,
    he = me === void 0 ? fe : me ? pe : void 0,
    ge = (0, Ya.useContext)(B),
    ve = le ?? ge,
    ye = Mn(jn(ve, C), ve),
    be = (0, Ya.useContext)(Xa) || O,
    xe = !be && M == null && oe == null && D == null,
    Se = N ?? ce,
    Ce = ue ?? ce,
    we = In(R),
    Te =
      we?.paddingInline != null ||
      we?.paddingInlineStart != null ||
      we?.paddingInlineEnd != null,
    Ee = Ce != null && re == null && ne == null,
    De = (k === `row` && Ce != null) || (k === `col` && Se != null),
    Oe =
      A ??
      (P
        ? `var(--w-box-flex-in-row, ${De ? `0 0 auto` : `0 1 auto`})`
        : void 0);
  return (0, Ya.createElement)(
    B.Provider,
    { value: ve },
    (0, Ya.createElement)(
      Xa.Provider,
      { value: be },
      (0, Ya.createElement)(
        e,
        {
          ref: n,
          className: a(xr.Box, r),
          "data-d-align": h,
          "data-d-aspect-mode": t,
          "data-d-auto-spacing": xe ? `` : void 0,
          "data-d-clip": E ? `true` : void 0,
          "data-d-component": i,
          "data-d-direction": k,
          "data-d-flush": j ? `` : void 0,
          "data-d-has-width": Ee ? `` : void 0,
          "data-d-has-border": w == null ? void 0 : ``,
          "data-d-flex-in-row": P && A == null ? `` : void 0,
          "data-d-has-height":
            Se != null || L != null || ne != null || S != null ? `` : void 0,
          "data-d-inline": c ? `` : void 0,
          "data-d-justify": F,
          "data-d-scrollable": se ? `true` : void 0,
          "data-d-scrollable-has-inline-padding": se && Te ? `` : void 0,
          "data-d-shadow": u ? `true` : void 0,
          "data-d-size": o,
          "data-d-snap-align": d,
          "data-d-variant": p,
          "data-d-wrap": de,
          "data-state": s?.[`data-state`],
          "data-theme": le,
          "aria-describedby": s?.[`aria-describedby`],
          "aria-disabled": x ?? (e === `span` ? s?.disabled : void 0),
          "aria-live": y,
          "aria-atomic": b,
          "aria-hidden": g,
          "aria-label": v,
          "aria-pressed": s?.[`aria-pressed`],
          disabled: e === `button` ? s?.disabled : void 0,
          inert: g || void 0,
          onBlur: s?.onBlur,
          onClick: s?.onClick,
          onClickCapture: s?.onClickCapture,
          onContextMenu: s?.onContextMenu,
          onFocus: s?.onFocus,
          onKeyDown: s?.onKeyDown,
          onKeyDownCapture: s?.onKeyDownCapture,
          onMouseEnter: s?.onMouseEnter,
          onMouseLeave: s?.onMouseLeave,
          onPointerDown: s?.onPointerDown,
          onPointerEnter: s?.onPointerEnter,
          onPointerLeave: s?.onPointerLeave,
          onPointerMove: s?.onPointerMove,
          onSubmit: s?.onSubmit,
          role: ae,
          style: {
            ..._({ "smoothing-background-color": ye }),
            ...Nn(ve, w),
            ...Tn(ie),
            ...we,
            aspectRatio: Cn(S),
            ..._e(ye),
            flex: Oe,
            ...(De && Oe == null ? { flexShrink: `0` } : {}),
            gap: U(M),
            ...(oe == null ? {} : { rowGap: U(oe) }),
            ...(D == null ? {} : { columnGap: U(D) }),
            height: Se,
            maxHeight: ee ?? te,
            maxWidth: I ?? te,
            minHeight: L ?? ne,
            minWidth: re ?? ne,
            width: Ce,
            ...f,
          },
          tabIndex: s?.tabIndex,
          type: e === `button` ? s?.type : void 0,
        },
        (0, Ya.createElement)(wr.Provider, { value: he }, T),
      ),
    ),
  );
}
var Ya, Xa;
function Za() {
  return (Za = e(() => {
    (g(),
      Ce(),
      V(),
      u(),
      (Ya = f()),
      Sr(),
      Tr(),
      Ja(),
      W(),
      (Xa = (0, Ya.createContext)(!1)));
  }))();
}
function Qa({ layout: e }) {
  let { onVisible: t, onVisibleWhen: n = !0, onVisibleKey: r, ...i } = e,
    a = (0, eo.useRef)(null),
    o = (0, eo.useRef)(null),
    s = b(t ?? (() => {})),
    c = t != null && n;
  return (
    (0, eo.useEffect)(() => {
      if (
        !c ||
        !a.current ||
        o.current === r ||
        typeof IntersectionObserver > `u`
      )
        return;
      let e = !0,
        t = !1,
        n = () => {
          e &&
            t &&
            document.visibilityState === `visible` &&
            o.current !== r &&
            ((o.current = r), i.disconnect(), s());
        },
        i = new IntersectionObserver(
          (e) => {
            ((t = e.some(
              (e) => e.isIntersecting && e.intersectionRatio >= 0.5,
            )),
              n());
          },
          { threshold: 0.5 },
        );
      return (
        i.observe(a.current),
        document.addEventListener(`visibilitychange`, n),
        () => {
          ((e = !1),
            i.disconnect(),
            document.removeEventListener(`visibilitychange`, n));
        }
      );
    }, [c, s, r]),
    (0, to.jsx)(G, { as: `div`, component: `box`, layout: i, boxRef: a })
  );
}
function $a(e) {
  return e.onVisible
    ? (0, to.jsx)(Qa, { layout: e })
    : (0, to.jsx)(G, { as: `div`, component: `box`, layout: e });
}
var eo, to;
function no() {
  return (no = e(() => {
    (x(), (eo = f()), Za(), (to = p()));
  }))();
}
function ro({ children: e, content: t }) {
  return (0, co.jsx)(k, { compact: !0, content: t, children: e });
}
function io({ children: e, component: t }) {
  return (0, co.jsx)(uo.Provider, { value: t, children: e });
}
function ao({ content: e, children: t }) {
  return (0, co.jsx)(lo.Provider, { value: e, children: t });
}
function oo({ children: e, content: t, disabled: n, theme: r }) {
  let i = (0, so.useContext)(lo),
    a = (0, so.useContext)(B),
    o = (0, so.useContext)(uo),
    s = t ?? (n ? void 0 : i);
  return (0, co.jsx)(lo.Provider, {
    value: void 0,
    children: s
      ? (0, co.jsx)(o, { content: s, theme: r ?? a, children: e })
      : e,
  });
}
var so, co, lo, uo;
function fo() {
  return (fo = e(() => {
    (A(),
      V(),
      (so = f()),
      (co = p()),
      (lo = (0, so.createContext)(void 0)),
      (uo = (0, so.createContext)(ro)));
  }))();
}
var po, mo;
function ho() {
  return (ho = e(() => {
    ((po = `_Button_sue2m_1`), (mo = { Button: po }));
  }))();
}
function go({
  block: e,
  children: t,
  color: n = `primary`,
  disabled: r,
  label: i,
  loading: a,
  onClick: o,
  pill: s = !0,
  size: c = `lg`,
  submit: l,
  uniform: u,
  variant: d = `solid`,
}) {
  let f = pt(),
    p = (0, _o.jsx)(S, {
      "aria-label": t == null ? void 0 : i,
      block: e,
      color: n,
      className: mo.Button,
      disabled: r,
      loading: a,
      onClick: (e) => {
        (e.stopPropagation(), f(Jr.button, ft(o)));
      },
      pill: s,
      size: c,
      type: l ? `submit` : `button`,
      uniform: u,
      variant: d,
      "data-d-component": `button`,
      "data-d-block": e ? `` : void 0,
      children: t ?? i,
    });
  return (0, _o.jsx)(oo, { disabled: r, children: p });
}
var _o;
function vo() {
  return (vo = e(() => {
    (N(), V(), fo(), Yr(), ho(), (_o = p()));
  }))();
}
var yo, bo;
function xo() {
  return (xo = e(() => {
    ((yo = `_Card_kg08x_1`), (bo = { Card: yo }));
  }))();
}
function So({
  background: e,
  children: t,
  disableAutoSpacing: n,
  gap: r,
  height: i,
  justify: a,
  onVisible: o,
  padding: s,
  shadow: c,
  size: l,
  theme: u,
  variant: d,
  width: f,
}) {
  let p = d === `soft` ? `soft` : `default`,
    m = Eo[p],
    [h, g] = (0, wo.useState)(null);
  return (
    Co(h, o),
    (0, To.jsx)(G, {
      as: `div`,
      background: e ?? m.background,
      border: !c && m.border,
      boxRef: o ? g : void 0,
      className: bo.Card,
      component: `card`,
      componentSize: l,
      disableAutoSpacing: n,
      direction: `col`,
      gap: r,
      height: i,
      justify: a,
      padding: s ?? m.padding,
      radius: m.radius,
      shadow: c,
      theme: u,
      variant: p,
      width: f,
      children: t,
    })
  );
}
function Co(e, t) {
  let n = b(t ?? (() => {})),
    r = (0, wo.useRef)(!1);
  (0, wo.useEffect)(() => {
    if (!e || !t || r.current || typeof IntersectionObserver > `u`) return;
    let i = !0,
      a = !1,
      o = () => {
        i &&
          a &&
          document.visibilityState === `visible` &&
          !r.current &&
          ((r.current = !0), s.disconnect(), n());
      },
      s = new IntersectionObserver(
        (e) => {
          ((a = e.some((e) => e.isIntersecting && e.intersectionRatio >= Do)),
            o());
        },
        { threshold: Do },
      );
    return (
      s.observe(e),
      document.addEventListener(`visibilitychange`, o),
      () => {
        ((i = !1),
          s.disconnect(),
          document.removeEventListener(`visibilitychange`, o));
      }
    );
  }, [n, t, e]);
}
var wo, To, Eo, Do;
function Oo() {
  return (Oo = e(() => {
    (x(),
      (wo = f()),
      Za(),
      xo(),
      (To = p()),
      (Eo = {
        default: {
          background: `surface-elevated`,
          border: { color: `default`, size: 1 },
          padding: 4,
          radius: `3xl`,
        },
        soft: {
          background: `surface-tertiary`,
          border: !1,
          padding: 3,
          radius: `xl`,
        },
      }),
      (Do = 0.5));
  }))();
}
var ko, Ao, jo, Mo, No, Po, Fo, Io;
function Lo() {
  return (Lo = e(() => {
    ((ko = `_Frame_oj95a_1`),
      (Ao = `_Carousel_oj95a_15`),
      (jo = `_Item_oj95a_52`),
      (Mo = `_MediaFrame_oj95a_70`),
      (No = `_ScrollControl_oj95a_90`),
      (Po = `_ScrollControlLeft_oj95a_111`),
      (Fo = `_ScrollControlRight_oj95a_116`),
      (Io = {
        Frame: ko,
        Carousel: Ao,
        Item: jo,
        MediaFrame: Mo,
        ScrollControl: No,
        ScrollControlLeft: Po,
        ScrollControlRight: Fo,
      }));
  }))();
}
function Ro({
  activeIndex: e,
  ariaLabel: t = `Carousel`,
  children: n,
  flush: r = !1,
  gap: i = 2,
  onChange: o,
  showArrows: s = !0,
  snap: c = `proximity`,
  snapAlign: l = `start`,
  visibleItems: u,
}) {
  let d = (0, K.useId)(),
    f = (0, K.useRef)(null),
    p = (0, K.useRef)(void 0),
    m = (0, K.useRef)(void 0),
    h = (0, K.useRef)(void 0),
    g = (0, K.useRef)(void 0),
    _ = (0, K.useRef)(!1),
    v = (0, K.useRef)(!1),
    y = Xo(e);
  v.current = y !== void 0;
  let b = e !== void 0 || o !== void 0,
    x = b ? `start` : l,
    C = Zo(u),
    [w, T] = (0, K.useState)(),
    [E, D] = (0, K.useState)(0),
    [O, k] = (0, K.useState)(`ltr`),
    [A, j] = (0, K.useState)({ previous: !1, next: !1 }),
    M = (0, K.useCallback)(() => {
      let e = f.current;
      if (e == null) return;
      let {
          textDirection: t,
          carouselRect: n,
          alignedInlineStart: r,
          items: i,
        } = qo(e),
        a = i.at(0),
        o = i.at(-1);
      if ((k(t), a == null || o == null)) {
        j({ previous: !1, next: !1 });
        return;
      }
      let s = Wo(a.getBoundingClientRect(), n, t),
        c = o.getBoundingClientRect(),
        l = Wo(c, n, t) + c.width;
      j({ previous: s < r - es, next: l > e.clientWidth + es });
    }, []),
    N = (0, K.useCallback)(() => {
      let e = f.current;
      e != null && T(Qo(e, C));
    }, [C]),
    P = (0, K.useCallback)(() => {
      let e = f.current;
      if (!b || e == null || m.current !== void 0) return;
      let { currentOffset: t, itemOffsets: n } = Jo(e);
      m.current = Yo(n, t);
    }, [b]),
    F = (0, K.useCallback)(() => {
      let e = f.current;
      if (e == null) return;
      let { currentOffset: t, itemOffsets: n } = Jo(e),
        r = Yo(n, t);
      if (r === void 0) return;
      let i = h.current;
      ((h.current = void 0),
        !(i !== void 0 && Math.abs(t - i) <= ns) &&
          r !== m.current &&
          ((m.current = r), r !== y && o?.(r)));
    }, [y, o]),
    ee = (0, K.useCallback)(() => {
      (p.current !== void 0 && window.clearTimeout(p.current),
        (p.current = window.setTimeout(() => {
          ((p.current = void 0), F());
        }, ts)));
    }, [F]);
  ((0, K.useEffect)(() => {
    let e = f.current;
    if (e == null) return;
    let t = () => {
        (N(), M(), P(), v.current && D((e) => e + 1));
      },
      n = typeof ResizeObserver > `u` ? null : new ResizeObserver(t),
      r = () => {
        Uo(e).forEach((e) => n?.observe(e));
      };
    (t(), e.addEventListener(`scroll`, M, { passive: !0 }), n?.observe(e), r());
    let i =
      typeof MutationObserver > `u`
        ? null
        : new MutationObserver(() => {
            (r(), t());
          });
    return (
      i?.observe(e, { childList: !0 }),
      () => {
        (e.removeEventListener(`scroll`, M), i?.disconnect(), n?.disconnect());
      }
    );
  }, [r, i, P, N, M]),
    (0, K.useEffect)(
      () => () => {
        p.current !== void 0 &&
          (window.clearTimeout(p.current), (p.current = void 0));
      },
      [],
    ),
    (0, K.useEffect)(() => {
      (N(), M());
    }, [n, N, M]),
    (0, K.useEffect)(() => {
      M();
    }, [w, M]));
  let te = (0, K.useCallback)(
    (e) => {
      let t = f.current;
      if (t == null || y === void 0) return;
      let {
          currentOffset: n,
          itemOffsets: r,
          items: i,
          maxScrollOffset: a,
        } = Jo(t),
        o = r[y],
        s = i[y];
      if (o === void 0 || s == null) {
        h.current = void 0;
        return;
      }
      let c = Math.min(o, a);
      if (((m.current = y), Math.abs(n - c) <= ns)) {
        let e = h.current;
        e !== void 0 && Math.abs(e - c) > ns && (h.current = void 0);
        return;
      }
      ((h.current = c),
        s.scrollIntoView({
          behavior: e && !$o() ? `smooth` : `instant`,
          block: `nearest`,
          inline: `start`,
        }));
    },
    [y],
  );
  ((0, K.useEffect)(() => {
    let e = _.current && g.current !== y;
    ((g.current = y), (_.current = !0), te(e));
  }, [y, E, te]),
    (0, K.useEffect)(() => {
      w !== void 0 && te(!1);
    }, [w, te]),
    (0, K.useEffect)(() => {
      let e = f.current?.closest(`[dir]`);
      if (e == null || typeof MutationObserver > `u`) return;
      let t = new MutationObserver(M);
      return (
        t.observe(e, { attributes: !0, attributeFilter: [`dir`] }),
        () => t.disconnect()
      );
    }, [M]));
  let I = (e) => {
      let t = f.current;
      if (t == null) return;
      let {
        textDirection: n,
        carouselRect: r,
        alignedInlineStart: i,
        items: a,
      } = qo(t);
      (e === `previous` ? a.slice().reverse() : a)
        .find((t) => {
          let a = Wo(t.getBoundingClientRect(), r, n);
          return e === `previous` ? a < i - es : a > i + es;
        })
        ?.scrollIntoView({
          behavior: $o() ? `auto` : `smooth`,
          block: `nearest`,
          inline: `start`,
        });
    },
    re = A.previous || A.next,
    R = a(
      Io.ScrollControl,
      O === `rtl` ? Io.ScrollControlRight : Io.ScrollControlLeft,
    ),
    ie = a(
      Io.ScrollControl,
      O === `rtl` ? Io.ScrollControlLeft : Io.ScrollControlRight,
    ),
    ae =
      O === `rtl`
        ? (0, q.jsx)(ne, { height: 16, width: 16 })
        : (0, q.jsx)(L, { height: 16, width: 16 }),
    oe =
      O === `rtl`
        ? (0, q.jsx)(L, { height: 16, width: 16 })
        : (0, q.jsx)(ne, { height: 16, width: 16 });
  return (0, q.jsxs)(`div`, {
    className: Io.Frame,
    children: [
      (0, q.jsx)(`div`, {
        "aria-label": t,
        className: Io.Carousel,
        "data-d-component": `carousel`,
        "data-d-flush": r ? `` : void 0,
        "data-d-snap": c,
        id: d,
        onScroll: b ? ee : void 0,
        ref: f,
        role: `list`,
        style: { gap: U(i) },
        tabIndex: re ? 0 : void 0,
        children: (0, q.jsx)(is.Provider, {
          value: { itemWidth: w, snapAlign: x },
          children: n,
        }),
      }),
      s && re
        ? (0, q.jsx)(`div`, {
            className: R,
            children: (0, q.jsx)(S, {
              "aria-controls": d,
              "aria-disabled": !A.previous,
              "aria-label": `Previous carousel items`,
              color: `secondary`,
              onClick: () => {
                A.previous && I(`previous`);
              },
              tabIndex: A.previous ? 0 : -1,
              pill: !0,
              size: `sm`,
              uniform: !0,
              variant: `outline`,
              children: ae,
            }),
          })
        : null,
      s && re
        ? (0, q.jsx)(`div`, {
            className: ie,
            children: (0, q.jsx)(S, {
              "aria-controls": d,
              "aria-disabled": !A.next,
              "aria-label": `Next carousel items`,
              color: `secondary`,
              onClick: () => {
                A.next && I(`next`);
              },
              tabIndex: A.next ? 0 : -1,
              pill: !0,
              size: `sm`,
              uniform: !0,
              variant: `outline`,
              children: oe,
            }),
          })
        : null,
    ],
  });
}
function zo({
  aspectRatio: e,
  background: t,
  border: n,
  children: r,
  gap: i,
  height: a,
  maxHeight: o,
  maxWidth: s,
  minHeight: c,
  minWidth: l,
  padding: u,
  radius: d,
  variant: f,
  width: p,
}) {
  return (0, q.jsx)(Vo, {
    aspectRatio: e,
    background: t,
    border: n,
    component: `carousel-item`,
    gap: i,
    height: a,
    maxHeight: o,
    maxWidth: s,
    minHeight: c,
    minWidth: l,
    padding: u,
    radius: d,
    variant: f,
    width: p,
    children: r,
  });
}
function Bo({
  aspectRatio: e,
  background: t,
  border: n,
  children: r,
  gap: i,
  height: a,
  maxHeight: o,
  maxWidth: s,
  media: c,
  minHeight: l,
  minWidth: u,
  padding: d,
  radius: f,
  size: p = `sm`,
  variant: m,
  width: h,
}) {
  let { itemWidth: g } = (0, K.useContext)(is),
    _ = h ?? (g == null && u == null ? `min-content` : void 0),
    v = g != null || _ != null || u != null,
    y = st(c),
    b = y != null && y.props.radius != null;
  return (0, q.jsxs)(Vo, {
    aspectRatio: e,
    background: t,
    border: n,
    component: `carousel-media-item`,
    gap: i,
    height: a,
    maxHeight: o,
    maxWidth: s,
    minHeight: l,
    minWidth: u,
    padding: d,
    radius: f,
    variant: m,
    width: _,
    children: [
      (0, q.jsx)(G, {
        align: `stretch`,
        as: `div`,
        className: Io.MediaFrame,
        clip: !0,
        direction: `row`,
        height: rs[p],
        radius: b ? void 0 : `3xl`,
        width: v ? `100%` : `fit-content`,
        children: c,
      }),
      (0, q.jsx)(G, {
        as: `div`,
        gap: i ?? 1,
        padding: { x: 1 },
        width: `100%`,
        children: r,
      }),
    ],
  });
}
function Vo({
  aspectRatio: e,
  background: t,
  border: n,
  children: r,
  component: i,
  gap: a,
  height: o,
  maxHeight: s,
  maxWidth: c,
  minHeight: l,
  minWidth: u,
  padding: d,
  radius: f,
  variant: p = `none`,
  width: m,
}) {
  let { itemWidth: h, snapAlign: g = `start` } = (0, K.useContext)(is),
    _ = p === `outline` || p === `elevated`,
    v =
      p === `soft`
        ? `surface-elevated-secondary`
        : p === `elevated`
          ? `surface`
          : void 0,
    y = _ ? { color: `default`, size: 1 } : void 0,
    b = m ?? h,
    x = u ?? b;
  return (0, q.jsx)(G, {
    aspectRatio: e,
    as: `div`,
    background: t ?? v,
    border: n ?? y,
    className: Io.Item,
    clip: p !== `none`,
    component: i,
    flex: `0 0 auto`,
    gap: a,
    height: o,
    maxHeight: s,
    maxWidth: c,
    minHeight: l,
    minWidth: x,
    padding: d ?? (p === `none` ? void 0 : 4),
    radius: f ?? (p === `none` ? void 0 : `3xl`),
    role: `listitem`,
    snapAlign: g,
    variant: p,
    width: b,
    children: r,
  });
}
function Ho(e) {
  return getComputedStyle(e).direction === `rtl` ? `rtl` : `ltr`;
}
function Uo(e) {
  return Array.from(e.children).filter((e) => e instanceof HTMLElement);
}
function Wo(e, t, n) {
  return n === `rtl` ? t.right - e.right : e.left - t.left;
}
function Go(e) {
  let t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
function Ko(e) {
  return Go(getComputedStyle(e).scrollPaddingInlineStart);
}
function qo(e) {
  return {
    textDirection: Ho(e),
    carouselRect: e.getBoundingClientRect(),
    alignedInlineStart: Ko(e),
    items: Uo(e),
  };
}
function Jo(e) {
  let t = qo(e),
    n = t.items.at(0);
  if (n == null)
    return { ...t, currentOffset: 0, itemOffsets: [], maxScrollOffset: 0 };
  let r = Wo(n.getBoundingClientRect(), t.carouselRect, t.textDirection),
    i = t.items.map((e) =>
      Math.abs(
        Wo(e.getBoundingClientRect(), t.carouselRect, t.textDirection) - r,
      ),
    );
  return {
    ...t,
    currentOffset: t.alignedInlineStart - r,
    itemOffsets: i,
    maxScrollOffset: Math.max(0, e.scrollWidth - e.clientWidth),
  };
}
function Yo(e, t) {
  let n,
    r = 1 / 0;
  return (
    e.forEach((e, i) => {
      let a = Math.abs(e - t);
      a < r && ((n = i), (r = a));
    }),
    n
  );
}
function Xo(e) {
  return typeof e == `number` && Number.isInteger(e) ? e : void 0;
}
function Zo(e) {
  if (!(e == null || !Number.isFinite(e) || e < 1)) return Math.floor(e);
}
function Qo(e, t) {
  if (t == null) return;
  let n = getComputedStyle(e),
    r = e.clientWidth - Go(n.paddingInlineStart) - Go(n.paddingInlineEnd),
    i = Go(n.columnGap),
    a = Number(n.getPropertyValue(`--carousel-continuation-cue-ratio`)),
    o = Uo(e).length > t && a > 0,
    s = o ? r * a : 0,
    c = (r - i * (o ? t : t - 1) - s) / t;
  return Math.max(0, Math.round(c * 1e3) / 1e3);
}
function $o() {
  return (
    typeof window < `u` &&
    window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches === !0
  );
}
var K, q, es, ts, ns, rs, is;
function as() {
  return (as = e(() => {
    (V(),
      N(),
      te(),
      I(),
      u(),
      (K = f()),
      Za(),
      Lo(),
      W(),
      (q = p()),
      (es = 1),
      (ts = 120),
      (ns = 1),
      (rs = { lg: `220px`, sm: `140px` }),
      (is = (0, K.createContext)({})));
  }))();
}
var os, ss, cs, ls;
function us() {
  return (us = e(() => {
    ((os = `_Round_d8sr0_1`),
      (ss = `_RoundLabel_d8sr0_14`),
      (cs = `_CheckedLabel_d8sr0_24`),
      (ls = { Round: os, RoundLabel: ss, CheckedLabel: cs }));
  }))();
}
function ds({
  checked: e,
  children: t,
  defaultChecked: n = !1,
  disabled: r,
  label: i,
  lineThrough: o = !0,
  name: s,
  onChange: c,
  required: l,
  shape: u = `round`,
  value: d = `on`,
}) {
  let f = pt(),
    [p, m] = (0, fs.useState)(n),
    h = e != null,
    g = h ? e : p,
    _ = t ?? i;
  return (0, ps.jsx)(ze, {
    checked: g,
    className: u === `round` ? ls.Round : void 0,
    "data-d-component": `checkbox`,
    disabled: r,
    label: _ == null ? void 0 : (0, ps.jsx)(`span`, { children: pr(_) }),
    labelClassName: a(
      u === `round` && ls.RoundLabel,
      g && o && ls.CheckedLabel,
    ),
    name: s,
    onCheckedChange: (e) => {
      (h || m(e),
        f({ ...Jr.checkbox, value: e ? `checked` : `unchecked` }, ft(c, e)));
    },
    required: l,
    value: d,
  });
}
var fs, ps;
function ms() {
  return (ms = e(() => {
    (ge(), V(), u(), (fs = f()), us(), gr(), Yr(), (ps = p()));
  }))();
}
var hs, gs, _s, vs;
function ys() {
  return (ys = e(() => {
    ((hs = `_Frame_1as10_1`),
      (gs = `_Overlay_1as10_6`),
      (_s = `_Particle_1as10_17`),
      (vs = { Frame: hs, Overlay: gs, Particle: _s }));
  }))();
}
function bs(e, t) {
  let n = Ts[e],
    r = (t - 160) / 1e3,
    i = r <= 1 ? r : 1 + (r - 1) * 0.6,
    a = Es[e],
    o = a && r >= a.start ? (r < a.end ? a.start : r - (a.end - a.start)) : r,
    s = o <= 1 ? o : 1 + (o - 1) / (1 + 4 * (o - 1)),
    c = 1.5 * (n.left - 106 + n.vx * s + n.ax * s * s),
    l =
      a && r >= a.start
        ? r < a.end
          ? a.top
          : a.top + a.gravity * (r - a.end) ** 2
        : -38 +
          1.25 * (n.top + n.vy * i + n.ay * i * i) +
          (i > 0.25 && i < 1 ? 42 * Math.sin((i - 0.25) * 4.18879) : 0),
    u = Math.abs(Math.cos(o * n.flip + n.phase)),
    d = r <= n.life - 0.55 ? 1 : r >= n.life ? 0 : (n.life - r) / 0.55;
  return {
    width: n.size,
    height: n.size,
    background: `var(--${n.color})`,
    left: `calc(50% + ${c}px)`,
    top: l,
    transform: `translate(-50%, -50%) rotate(${n.phase * 57.2958 + o * n.flip * 18}deg) ${e % 2 == 0 ? `scaleX` : `scaleY`}(${0.12 + 0.88 * u})`,
    opacity: (0.65 + 0.35 * u) * d,
  };
}
function xs() {
  let [e, t] = (0, Cs.useState)(0);
  return (
    (0, Cs.useEffect)(() => {
      let e = window.matchMedia(`(prefers-reduced-motion: reduce)`);
      if (e.matches) return;
      let n = Date.now(),
        r = window.setInterval(() => {
          let e = Date.now() - n;
          (t(e), e >= 5200 && window.clearInterval(r));
        }, 50),
        i = () => {
          e.matches && (window.clearInterval(r), t(5200));
        };
      return (
        e.addEventListener(`change`, i),
        () => {
          (window.clearInterval(r), e.removeEventListener(`change`, i));
        }
      );
    }, []),
    e < 160 || e >= 5200
      ? null
      : (0, ws.jsx)(`div`, {
          className: vs.Overlay,
          "aria-hidden": `true`,
          "data-celebration-confetti": `true`,
          children: Ts.map((t, n) =>
            (0, ws.jsx)(
              `span`,
              {
                className: vs.Particle,
                "data-celebration-piece": `true`,
                style: bs(n, e),
              },
              n,
            ),
          ),
        })
  );
}
function Ss({ trigger: e, children: t }) {
  return (0, ws.jsxs)(`div`, {
    className: vs.Frame,
    "data-d-component": `celebration`,
    children: [t, e != null && (0, ws.jsx)(xs, {}, e)],
  });
}
var Cs, ws, Ts, Es;
function Ds() {
  return (Ds = e(() => {
    ((Cs = f()),
      ys(),
      (ws = p()),
      (Ts = [
        {
          left: 83,
          top: 6.7,
          color: `blue-400`,
          size: 7,
          vx: -138.7,
          vy: -234.1,
          ax: 85.9,
          ay: 376.3,
          flip: 5.1,
          phase: 0,
          life: 3.9,
        },
        {
          left: 129.4,
          top: 7.2,
          color: `blue-400`,
          size: 8,
          vx: 78.3,
          vy: -363.2,
          ax: -60.4,
          ay: 431.9,
          flip: 7.4,
          phase: 0.71,
          life: 3.55,
        },
        {
          left: 123.6,
          top: 27.9,
          color: `blue-400`,
          size: 7,
          vx: -175.6,
          vy: -173,
          ax: 137.5,
          ay: 346.5,
          flip: 6.2,
          phase: 1.42,
          life: 3.65,
        },
        {
          left: 138,
          top: 38.7,
          color: `blue-400`,
          size: 6,
          vx: 80.9,
          vy: -183.2,
          ax: -38.7,
          ay: 347.2,
          flip: 8.5,
          phase: 2.13,
          life: 3.4,
        },
        {
          left: 103.3,
          top: 46.4,
          color: `blue-400`,
          size: 8,
          vx: 27,
          vy: -301.7,
          ax: -27.9,
          ay: 422.8,
          flip: 4.8,
          phase: 2.84,
          life: 3.75,
        },
        {
          left: 100.8,
          top: 52.6,
          color: `blue-400`,
          size: 7,
          vx: 141.9,
          vy: -302.1,
          ax: -100.4,
          ay: 349.2,
          flip: 7.8,
          phase: 3.55,
          life: 3.95,
        },
        {
          left: 78.1,
          top: 58.5,
          color: `blue-400`,
          size: 6,
          vx: 29.1,
          vy: -302.5,
          ax: -44.6,
          ay: 400.4,
          flip: 9.1,
          phase: 4.26,
          life: 3.35,
        },
        {
          left: 120.6,
          top: 60.3,
          color: `blue-400`,
          size: 8,
          vx: -70.8,
          vy: -286.8,
          ax: 57.6,
          ay: 412.7,
          flip: 5.5,
          phase: 4.97,
          life: 3.8,
        },
        {
          left: 92.5,
          top: 66.3,
          color: `blue-400`,
          size: 6,
          vx: -139.9,
          vy: -295,
          ax: 102,
          ay: 371.9,
          flip: 8.8,
          phase: 5.68,
          life: 3.6,
        },
        {
          left: 93.2,
          top: -4.3,
          color: `pink-400`,
          size: 6,
          vx: 79.3,
          vy: -246.3,
          ax: -38.9,
          ay: 393.3,
          flip: 6.6,
          phase: 0.11,
          life: 3.5,
        },
        {
          left: 110.1,
          top: 13.1,
          color: `pink-400`,
          size: 7,
          vx: -59.8,
          vy: -270.3,
          ax: 64.8,
          ay: 404.3,
          flip: 7.2,
          phase: 0.82,
          life: 3.7,
        },
        {
          left: 75.3,
          top: 14.5,
          color: `pink-400`,
          size: 6,
          vx: 143.3,
          vy: -228,
          ax: -110.8,
          ay: 377.5,
          flip: 8.1,
          phase: 1.53,
          life: 3.85,
        },
        {
          left: 88.5,
          top: 25.9,
          color: `pink-400`,
          size: 7,
          vx: 58.1,
          vy: -251.3,
          ax: -50,
          ay: 395.6,
          flip: 5.9,
          phase: 2.24,
          life: 3.45,
        },
        {
          left: 92.4,
          top: 48.9,
          color: `pink-400`,
          size: 8,
          vx: 150.1,
          vy: -330.9,
          ax: -91.5,
          ay: 406.9,
          flip: 9,
          phase: 2.95,
          life: 4,
        },
        {
          left: 93.2,
          top: 73.6,
          color: `pink-400`,
          size: 7,
          vx: 203.1,
          vy: -122.5,
          ax: -133.9,
          ay: 171.6,
          flip: 4.7,
          phase: 3.66,
          life: 3.65,
        },
        {
          left: 115.1,
          top: -13,
          color: `yellow-400`,
          size: 6,
          vx: -187.1,
          vy: -234.5,
          ax: 130.9,
          ay: 323.5,
          flip: 7.6,
          phase: 4.37,
          life: 3.75,
        },
        {
          left: 81.8,
          top: -9.8,
          color: `yellow-400`,
          size: 6,
          vx: -39.2,
          vy: -290.4,
          ax: -1.6,
          ay: 415.9,
          flip: 6,
          phase: 5.08,
          life: 3.55,
        },
        {
          left: 142.3,
          top: -7.4,
          color: `yellow-400`,
          size: 8,
          vx: 192.5,
          vy: -338,
          ax: -123.6,
          ay: 446.3,
          flip: 8.7,
          phase: 5.79,
          life: 3.85,
        },
        {
          left: 121.9,
          top: 7.2,
          color: `yellow-400`,
          size: 7,
          vx: 21.9,
          vy: -203.2,
          ax: -22.1,
          ay: 268.8,
          flip: 5.3,
          phase: 0.21,
          life: 3.95,
        },
        {
          left: 69.7,
          top: 26,
          color: `yellow-400`,
          size: 8,
          vx: -152.3,
          vy: -231.4,
          ax: 82.9,
          ay: 383.3,
          flip: 9.3,
          phase: 0.92,
          life: 3.4,
        },
        {
          left: 102.4,
          top: 34.1,
          color: `yellow-400`,
          size: 6,
          vx: -1.3,
          vy: -254.7,
          ax: -0.5,
          ay: 378.9,
          flip: 6.8,
          phase: 1.63,
          life: 3.65,
        },
        {
          left: 80.1,
          top: 47.2,
          color: `yellow-400`,
          size: 8,
          vx: -53.7,
          vy: -248.9,
          ax: 33.9,
          ay: 387.6,
          flip: 7,
          phase: 2.34,
          life: 3.9,
        },
        {
          left: 71.9,
          top: 54.1,
          color: `yellow-400`,
          size: 7,
          vx: -77.3,
          vy: -272.5,
          ax: 24.3,
          ay: 394.1,
          flip: 8.3,
          phase: 3.05,
          life: 3.5,
        },
        {
          left: 111.2,
          top: 66.2,
          color: `yellow-400`,
          size: 7,
          vx: -23.2,
          vy: -217.5,
          ax: 15.9,
          ay: 375.6,
          flip: 5.7,
          phase: 3.76,
          life: 4,
        },
      ]),
      (Es = {
        0: { start: 0.58, end: 2.45, top: -1, gravity: 260 },
        1: { start: 0.82, end: 2.65, top: -9, gravity: 245 },
        9: { start: 0.6, end: 2.8, top: -9, gravity: 240 },
        12: { start: 0.48, end: 2.55, top: -9, gravity: 250 },
        15: { start: 0.76, end: 2.95, top: -9, gravity: 235 },
        17: { start: 0.77, end: 3.1, top: -9, gravity: 230 },
      }));
  }))();
}
var Os, ks;
function As() {
  return (As = e(() => {
    ((Os = `_Code_y0lbb_1`), (ks = { Code: Os }));
  }))();
}
function js({ children: e = `` }) {
  return (0, Ms.jsx)(`code`, {
    className: ks.Code,
    "data-d-component": `code`,
    children:
      typeof e == `string` || typeof e == `number`
        ? (0, Ms.jsx)(ur, { value: e })
        : e,
  });
}
var Ms;
function Ns() {
  return (Ns = e(() => {
    (As(), fr(), (Ms = p()));
  }))();
}
var Ps, Fs;
function Is() {
  return (Is = e(() => {
    ((Ps = `_Divider_14fki_1`), (Fs = { Divider: Ps }));
  }))();
}
function Ls({ color: e = `default`, flush: t, size: n = 1, spacing: r }) {
  let i = (0, Rs.useContext)(B),
    a = r === 0 || !!r;
  return (0, zs.jsx)(`div`, {
    className: Fs.Divider,
    "data-d-component": `divider`,
    "data-d-flush": t ? `` : void 0,
    "data-d-custom-spacing": a ? `` : void 0,
    style: _({
      "divider-color": Fn(jn(i, e)),
      "divider-size": n,
      "divider-spacing": U(r),
    }),
  });
}
var Rs, zs;
function Bs() {
  return (Bs = e(() => {
    (g(), V(), (Rs = f()), Is(), W(), (zs = p()));
  }))();
}
var Vs, Hs, Us, Ws;
function Gs() {
  return (Gs = e(() => {
    ((Vs = `_FaviconBox_vmcdx_1`),
      (Hs = `_Image_vmcdx_13`),
      (Us = `_Frame_vmcdx_22`),
      (Ws = { FaviconBox: Vs, Image: Hs, Frame: Us }));
  }))();
}
function Ks({ alt: e, frame: t = !1, inline: n = !1, size: r, url: i }) {
  let a = (0, qs.useContext)(Et),
    o = v(i ?? ``, 32),
    s = r ?? (n ? `1em` : 12);
  return o
    ? (0, Js.jsxs)(G, {
        as: `div`,
        className: Ws.FaviconBox,
        component: `favicon`,
        height: s,
        inline: n,
        role: `presentation`,
        width: s,
        children: [
          a
            ? (0, Js.jsx)(Ue, {
                "aria-hidden": !e || void 0,
                "aria-label": e,
                className: Ws.Image,
                role: e ? `img` : void 0,
                style: { color: `var(--color-text-secondary)` },
              })
            : (0, Js.jsx)(Ve, {
                alt: e,
                className: Ws.Image,
                forceRenderAfterLoadFail: !0,
                src: o,
              }),
          t
            ? (0, Js.jsx)(`div`, { "aria-hidden": `true`, className: Ws.Frame })
            : null,
        ],
      })
    : null;
}
var qs, Js;
function Ys() {
  return (Ys = e(() => {
    (V(), g(), We(), Oe(), (qs = f()), Za(), Gs(), (Js = p()));
  }))();
}
var Xs, Zs, Qs;
function $s() {
  return ($s = e(() => {
    ((Xs = `_Flow_1gwj8_1`),
      (Zs = `_Item_1gwj8_16`),
      (Qs = { Flow: Xs, Item: Zs }));
  }))();
}
function ec({
  children: e,
  columns: t,
  gap: n = 4,
  layout: r = `pack`,
  rows: i,
}) {
  return (0, ic.jsx)(`div`, {
    className: Qs.Flow,
    "data-d-component": `flow`,
    "data-d-layout": r,
    style: {
      gap: U(n),
      gridTemplateColumns: yi(t),
      gridTemplateRows: yi(i),
      height: r === `fixed` ? `100%` : void 0,
      minHeight: r === `fixed` ? 0 : void 0,
    },
    children: e,
  });
}
function tc({
  aspectMode: e = `soft`,
  aspectRatio: t = `1 / 1`,
  children: n,
  rowSpan: r,
  span: i,
  ...a
}) {
  let o = Sn(t),
    s = i ?? nc(o);
  return (0, ic.jsx)(G, {
    as: `div`,
    aspectMode: e,
    aspectRatio: e === `fixed` ? t : void 0,
    className: Qs.Item,
    component: `flow-item`,
    layout: a,
    style: { gridColumn: bi(s), gridRow: bi(r), ...rc(o, e) },
    children: n,
  });
}
function nc(e) {
  if (!e) return;
  let t = Math.round(e.width / e.height);
  return Math.max(1, Math.min(3, t));
}
function rc(e, t) {
  if (t === `soft` && e)
    return {
      ..._({
        "flow-item-aspect-height": String(e.height),
        "flow-item-aspect-width": String(e.width),
      }),
      aspectRatio: Cn(`${e.width} / ${e.height}`),
    };
}
var ic;
function ac() {
  return (ac = e(() => {
    (g(), Za(), $s(), W(), (ic = p()));
  }))();
}
function oc({ onSubmit: e, ...t }) {
  return (0, sc.jsx)(G, {
    as: `form`,
    component: `form`,
    hostProps: {
      onSubmit(t) {
        (t.preventDefault(), t.stopPropagation(), e?.());
      },
    },
    layout: t,
  });
}
var sc;
function cc() {
  return (cc = e(() => {
    (Za(), (sc = p()));
  }))();
}
function lc(e) {
  let t = uc(e);
  return String.raw`
(() => {
  const PROTOCOL = "dil-html-view";
  const { channelId, token } = ${t};
  let messenger = null;
  const pendingRequests = Object.create(null);
  const queuedCommands = [];
  const queuedEvents = [];

  const randomId = () =>
    globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);

  const post = (message) => {
    globalThis.parent.postMessage(
      {
        __dilHtmlView: PROTOCOL,
        channelId,
        token,
        ...message,
      },
      "*",
    );
  };

  const isMessageForThisView = (event) => {
    const { data } = event;
    return Boolean(
      data &&
        data.__dilHtmlView === PROTOCOL &&
        data.channelId === channelId &&
        data.token === token,
    );
  };

  const requestCommand = (type, data) => {
    const id = randomId();

    return new Promise((resolve, reject) => {
      pendingRequests[id] = {
        reject,
        resolve,
      };

      post({
        data,
        id,
        kind: "command",
        type,
      });
    });
  };

  const respondToCommand = (id, result, error) => {
    post({
      error,
      id,
      kind: "response",
      result,
    });
  };

  const runCommand = (message) => {
    if (!messenger) {
      queuedCommands.push(message);
      return;
    }

    const handler = messenger._commands[message.type];
    if (typeof handler !== "function") {
      respondToCommand(message.id, undefined, {
        message: 'Unknown DILMessenger command "' + message.type + '"',
      });
      return;
    }

    Promise.resolve()
      .then(() => handler(message.data))
      .then(
        (result) => {
          respondToCommand(message.id, result, undefined);
        },
        (error) => {
          respondToCommand(message.id, undefined, {
            message: error && error.message ? String(error.message) : String(error),
          });
        },
      );
  };

  const emitEvent = (message) => {
    if (!messenger) {
      queuedEvents.push(message);
      return;
    }

    const handlers = messenger._eventHandlers[message.type] ?? [];
    handlers.slice().forEach((handler) => handler(message.data));
  };

  const handleResponse = (message) => {
    const pending = pendingRequests[message.id];
    if (!pending) {
      return;
    }

    delete pendingRequests[message.id];

    if (message.error) {
      pending.reject(new Error(message.error.message || "DIL command failed"));
      return;
    }

    pending.resolve(message.result);
  };

  const handleMessage = (event) => {
    if (!isMessageForThisView(event)) {
      return;
    }

    const { data: message } = event;
    switch (message.kind) {
      case "command":
        runCommand(message);
        return;
      case "event":
        emitEvent(message);
        return;
      case "response":
        handleResponse(message);
        return;
      default:
        return;
    }
  };

  const createCommandsProxy = () =>
    new Proxy(Object.create(null), {
      get(_target, property) {
        if (typeof property !== "string" || property === "then") {
          return undefined;
        }

        return (data) => requestCommand(property, data);
      },
    });

  class DILMessenger {
    constructor(options) {
      this._commands = options?.commands ?? {};
      this._eventHandlers = Object.create(null);
      this.commands = createCommandsProxy();
      messenger = this;

      while (queuedCommands.length > 0) {
        runCommand(queuedCommands.shift());
      }

      Promise.resolve().then(() => {
        while (queuedEvents.length > 0) {
          emitEvent(queuedEvents.shift());
        }
      });
    }

    emit(type, data) {
      post({
        data,
        kind: "event",
        type,
      });
    }

    on(type, handler) {
      const handlers = this._eventHandlers[type] ?? [];
      handlers.push(handler);
      this._eventHandlers[type] = handlers;

      return () => {
        const index = handlers.indexOf(handler);
        if (index !== -1) {
          handlers.splice(index, 1);
        }
      };
    }
  }

  globalThis.addEventListener("message", handleMessage);
  globalThis.DILMessenger = DILMessenger;
  post({ kind: "bridge-ready" });
})();
`;
}
function uc(e) {
  return JSON.stringify(e).replace(/</g, `\\u003c`);
}
var dc, fc, pc;
function mc() {
  return (mc = e(() => {
    ((dc = `_Root_12enh_1`),
      (fc = `_Frame_12enh_8`),
      (pc = { Root: dc, Frame: fc }));
  }))();
}
function hc({
  height: e = 360,
  html: t,
  messenger: n,
  title: r = `DIL HTML view`,
  width: i = `100%`,
  ...a
}) {
  let o = (0, xc.useRef)(null),
    s = (0, xc.useRef)(null),
    c = (0, xc.useRef)(null);
  c.current === null && (c.current = yc());
  let l = n?.channelId ?? `html-view`,
    u = c.current,
    [d, f] = (0, xc.useState)(void 0),
    [p, m] = (0, xc.useState)(void 0),
    h = vc({ channelId: l, html: t, token: u });
  return (
    (0, xc.useLayoutEffect)(() => {
      let e = o.current;
      if (!e) return;
      let t = { channelId: l, iframe: e, messenger: n, srcDoc: h, token: u },
        r = s.current;
      return (
        r?.matches(t) ? r.updateOptions(t) : ((r = new wc(t)), (s.current = r)),
        r.listen(),
        f((e) => (e === h ? e : h)),
        r.teardown
      );
    }, [l, n, h, u]),
    (0, Sc.jsx)(G, {
      as: `div`,
      className: pc.Root,
      component: `html-view`,
      height: e,
      layout: a,
      width: i,
      children: (0, Sc.jsx)(`iframe`, {
        ref: o,
        className: pc.Frame,
        "data-loaded": d && p === d ? `` : void 0,
        onLoad: () => m(d),
        sandbox: `allow-scripts`,
        srcDoc: d,
        title: r,
      }),
    })
  );
}
function gc(e, t) {
  if (!e.id) return;
  let n = t.get(e.id);
  if (n) {
    if ((t.delete(e.id), e.error)) {
      n.reject(Error(e.error.message ?? `DIL command failed`));
      return;
    }
    n.resolve(e.result);
  }
}
async function _c(e, t, n) {
  if (!e.id || typeof e.type != `string`) return;
  let r = t?.commands[e.type];
  if (!r) {
    n({
      error: { message: `Unknown DILMessenger command "${e.type}"` },
      id: e.id,
      kind: `response`,
    });
    return;
  }
  try {
    let t = await r(e.data);
    n({ id: e.id, kind: `response`, result: t });
  } catch (t) {
    n({
      error: { message: t instanceof Error ? t.message : String(t) },
      id: e.id,
      kind: `response`,
    });
  }
}
function vc({ channelId: e, html: t, token: n }) {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta http-equiv="Content-Security-Policy" content="${bc(Cc)}" />
    <script>
      ${lc({ channelId: e, token: n })}
    <\/script>
  </head>
  <body>
${t}
  </body>
</html>`;
}
function yc() {
  return (
    globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)
  );
}
function bc(e) {
  return e.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`).replace(/</g, `&lt;`);
}
var xc, Sc, Cc, wc;
function Tc() {
  return (Tc = e(() => {
    ((xc = f()),
      Za(),
      mc(),
      (Sc = p()),
      (Cc = [
        `default-src 'none'`,
        `base-uri 'none'`,
        `object-src 'none'`,
        `form-action 'none'`,
        `frame-src 'none'`,
        `script-src 'unsafe-inline' https://cdn.jsdelivr.net https://unpkg.com https://esm.sh https://cdn.skypack.dev https://cdnjs.cloudflare.com https://cdn.tailwindcss.com`,
        `style-src 'unsafe-inline' https://cdn.jsdelivr.net https://unpkg.com https://cdnjs.cloudflare.com https://fonts.googleapis.com`,
        `img-src data: blob: https:`,
        `font-src data: https://fonts.gstatic.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com`,
        `connect-src https://cdn.jsdelivr.net https://unpkg.com https://esm.sh https://cdn.skypack.dev https://cdnjs.cloudflare.com`,
        `media-src data: blob: https:`,
        `worker-src blob:`,
      ].join(`; `)),
      (wc = class {
        options;
        isChildReady = !1;
        isListening = !1;
        pendingRequests = new Map();
        queuedMessages = [];
        teardownTimer;
        unregisterTransport;
        constructor(e) {
          this.options = e;
        }
        matches(e) {
          return (
            this.options.channelId === e.channelId &&
            this.options.iframe === e.iframe &&
            this.options.srcDoc === e.srcDoc &&
            this.options.token === e.token
          );
        }
        updateOptions(e) {
          this.options = e;
        }
        listen() {
          ((this.teardownTimer &&= (clearTimeout(this.teardownTimer), void 0)),
            !this.isListening &&
              (window.addEventListener(`message`, this.handleMessage),
              (this.unregisterTransport =
                this.options.messenger?.registerTransport({
                  command: this.sendCommand,
                  event: this.emitEvent,
                })),
              (this.isListening = !0)));
        }
        teardown = () => {
          this.isListening &&
            (window.removeEventListener(`message`, this.handleMessage),
            this.unregisterTransport?.(),
            (this.unregisterTransport = void 0),
            (this.isListening = !1),
            (this.teardownTimer = setTimeout(() => {
              ((this.teardownTimer = void 0),
                (this.queuedMessages.length = 0),
                this.rejectPending(Error(`DIL html-view was unmounted`)));
            }, 0)));
        };
        sendToFrame = (e) =>
          this.isChildReady
            ? this.postToFrame(e)
            : (this.queuedMessages.push(e), !0);
        postToFrame(e) {
          let t = this.options.iframe.contentWindow;
          return t
            ? (t.postMessage(
                {
                  __dilHtmlView: `dil-html-view`,
                  channelId: this.options.channelId,
                  token: this.options.token,
                  ...e,
                },
                `*`,
              ),
              !0)
            : !1;
        }
        sendCommand = (e, t) => {
          let n = yc();
          return new Promise((r, i) => {
            (this.pendingRequests.set(n, { reject: i, resolve: r }),
              this.sendToFrame({ data: t, id: n, kind: `command`, type: e }) ||
                (this.pendingRequests.delete(n),
                i(Error(`DIL html-view is not ready`))));
          });
        };
        emitEvent = (e, t) => {
          this.sendToFrame({ data: t, kind: `event`, type: e });
        };
        handleMessage = (e) => {
          if (e.source !== this.options.iframe.contentWindow) return;
          let t = e.data;
          if (
            t.__dilHtmlView === `dil-html-view` &&
            t.channelId === this.options.channelId &&
            t.token === this.options.token
          )
            switch (t.kind) {
              case `response`:
                (this.markChildReady(), gc(t, this.pendingRequests));
                return;
              case `command`:
                (this.markChildReady(),
                  _c(t, this.options.messenger, this.sendToFrame));
                return;
              case `event`:
                (this.markChildReady(),
                  typeof t.type == `string` &&
                    this.options.messenger?.onEvent(t.type, t.data));
                return;
              case `bridge-ready`:
                this.markChildReady();
                return;
              case void 0:
                return;
              default:
                throw Error(
                  `Unknown DIL html-view message kind "${String(t.kind)}"`,
                );
            }
        };
        markChildReady() {
          this.isChildReady ||
            ((this.isChildReady = !0), this.flushQueuedMessages());
        }
        flushQueuedMessages() {
          for (; this.queuedMessages.length > 0; ) {
            let e = this.queuedMessages.shift();
            if (!e) return;
            if (!this.postToFrame(e)) {
              this.queuedMessages.unshift(e);
              return;
            }
          }
        }
        rejectPending(e) {
          for (let t of this.pendingRequests.values()) t.reject(e);
          this.pendingRequests.clear();
        }
      }));
  }))();
}
var Ec, Dc, Oc, kc, Ac, jc, Mc, Nc, Pc, Fc, J;
function Ic() {
  return (Ic = e(() => {
    ((Ec = `_Image_engaa_1`),
      (Dc = `_OverlayBox_engaa_15`),
      (Oc = `_LoadingFrame_engaa_19`),
      (kc = `_LoadingImage_engaa_26`),
      (Ac = `_LoadingSurface_engaa_32`),
      (jc = `_Crop_engaa_49`),
      (Mc = `_Fallback_engaa_53`),
      (Nc = `_Overlay_engaa_15`),
      (Pc = `_Frame_engaa_63`),
      (Fc = `_SecondaryAction_engaa_93`),
      (J = {
        Image: Ec,
        OverlayBox: Dc,
        LoadingFrame: Oc,
        LoadingImage: kc,
        LoadingSurface: Ac,
        Crop: jc,
        Fallback: Mc,
        "image-fallback-fade-in": `_image-fallback-fade-in_engaa_162`,
        Overlay: Nc,
        Frame: Pc,
        SecondaryAction: Fc,
      }));
  }))();
}
function Lc(e, t, n = `contain`) {
  if (!e) return;
  let r = e.aspect_ratio,
    i = e.placement,
    a = t ?? r;
  if (
    !Number.isFinite(r) ||
    r <= 0 ||
    !Number.isFinite(a) ||
    a <= 0 ||
    !i ||
    !Number.isFinite(i.left) ||
    !Number.isFinite(i.top) ||
    !Number.isFinite(i.width) ||
    i.width <= 0 ||
    !Number.isFinite(i.height) ||
    i.height <= 0
  )
    return;
  let o = n === `cover` ? Math.max : Math.min,
    s = 100 * o(1, r / a),
    c = 100 * o(1, a / r);
  return {
    viewport: { left: (100 - s) / 2, top: (100 - c) / 2, width: s, height: c },
    image: i,
  };
}
var Rc, zc, Bc, Vc, Hc;
function Uc() {
  return (Uc = e(() => {
    ((Rc = `_LoadingBlock_1ky5y_1`),
      (zc = `_WithContent_1ky5y_10`),
      (Bc = `_Background_1ky5y_14`),
      (Vc = `_ReducedMotion_1ky5y_30`),
      (Hc = {
        LoadingBlock: Rc,
        "loading-block-pulse": `_loading-block-pulse_1ky5y_52`,
        WithContent: zc,
        Background: Bc,
        ReducedMotion: Vc,
      }));
  }))();
}
function Wc({
  background: e = `surface-tertiary`,
  children: t,
  duration: n = 1500,
  label: r,
  reducedMotion: i = !1,
  ...o
}) {
  return (0, Gc.jsx)(G, {
    as: `div`,
    ariaLabel: r,
    className: a(
      Hc.LoadingBlock,
      t != null && Hc.WithContent,
      i && Hc.ReducedMotion,
    ),
    component: `loading-block`,
    layout: {
      ...o,
      background: t == null ? e : void 0,
      children:
        t == null
          ? t
          : (0, Gc.jsxs)(Gc.Fragment, {
              children: [
                (0, Gc.jsx)(G, {
                  as: `div`,
                  ariaHidden: !0,
                  className: Hc.Background,
                  layout: { background: e },
                }),
                t,
              ],
            }),
    },
    role: r ? `status` : void 0,
    style: _({ "loading-block-duration": y(n) }),
  });
}
var Gc;
function Kc() {
  return (Kc = e(() => {
    (g(), u(), Za(), Uc(), (Gc = p()));
  }))();
}
var qc, Jc, Yc;
function Xc() {
  return (Xc = e(() => {
    ((qc = `_Pressable_2jjkv_1`),
      (Jc = `_Ghost_2jjkv_23`),
      (Yc = { Pressable: qc, Ghost: Jc }));
  }))();
}
function Zc({
  ariaLabel: e,
  ariaPressed: t,
  capture: n = !1,
  disabled: r,
  gap: i,
  inline: o = !1,
  insetBorder: s = !1,
  variant: c,
  onClick: l,
  onHover: u,
  tooltip: d,
  ...f
}) {
  let p = pt();
  if ((0, Qc.useContext)(el)) {
    let e = (0, $c.jsx)(G, {
      as: `span`,
      component: `pressable`,
      gap: o ? (i ?? 0) : i,
      inline: o,
      layout: f,
      role: void 0,
      style: o ? { display: `inline` } : void 0,
    });
    return o ? (0, $c.jsx)(Lr.Provider, { value: !0, children: e }) : e;
  }
  let m = () => p(Jr.pressable, ft(l)),
    h = (e) => {
      (e.stopPropagation(), n && e.preventDefault(), !r && m());
    },
    g = (e) => {
      (e.key !== `Enter` && (e.key !== ` ` || f.role === `link`)) ||
        (e.target !== e.currentTarget && !n) ||
        (r && !n) ||
        (e.preventDefault(), e.stopPropagation(), r || m());
    },
    _ = n
      ? {
          ...f,
          children: (0, $c.jsx)(el.Provider, {
            value: !0,
            children: f.children,
          }),
        }
      : f,
    v = f.role === `link`,
    y = o || v,
    b = (0, $c.jsx)(y ? nl : tl, {
      ariaLabel: e,
      "aria-pressed": t,
      className: a(Yc.Pressable, c === `ghost` && Yc.Ghost),
      disabled: r,
      gap: o ? (i ?? 0) : i,
      inline: o,
      layout: _,
      onClick: n ? void 0 : h,
      onClickCapture: n ? h : void 0,
      onKeyDown: y && !n ? g : void 0,
      onKeyDownCapture: y && n ? g : void 0,
      onMouseEnter: r ? void 0 : () => u?.(!0),
      onMouseLeave: () => u?.(!1),
      style: {
        ...(o ? { display: `inline` } : {}),
        ...(s ? { boxShadow: `inset 0 0 0 1px currentColor` } : {}),
      },
      role: f.role ?? (o ? `button` : void 0),
      tabIndex: y && !r ? 0 : void 0,
      type: `button`,
    }),
    x = (0, $c.jsx)(oo, {
      content: d,
      disabled: r,
      theme: f.theme,
      children: b,
    });
  return o ? (0, $c.jsx)(Lr.Provider, { value: !0, children: x }) : x;
}
var Qc, $c, el, tl, nl;
function rl() {
  return (rl = e(() => {
    (V(),
      u(),
      (Qc = f()),
      fo(),
      Za(),
      Rr(),
      Xc(),
      Yr(),
      ($c = p()),
      (el = (0, Qc.createContext)(!1)),
      (tl = (0, Qc.forwardRef)(function ({ layout: e, ...t }, n) {
        return (0, $c.jsx)(G, {
          ariaLabel: t.ariaLabel,
          as: `button`,
          boxRef: n,
          className: t.className,
          component: `pressable`,
          gap: t.gap,
          hostProps: t,
          inline: t.inline,
          layout: e,
          style: t.style,
        });
      })),
      (nl = (0, Qc.forwardRef)(function ({ layout: e, ...t }, n) {
        return (0, $c.jsx)(G, {
          ariaLabel: t.ariaLabel,
          as: `span`,
          boxRef: n,
          className: t.className,
          component: `pressable`,
          gap: t.gap,
          hostProps: t,
          inline: t.inline,
          layout: e,
          role: t.role,
          style: t.style,
        });
      })));
  }))();
}
function il({
  alt: e,
  aspectRatio: t,
  background: n,
  bitmapBlendMode: r,
  children: i,
  containOutsideAspectRatio: a,
  contentCrop: o,
  contentCropFit: s,
  fallback: c,
  fit: l,
  frame: u,
  height: d,
  hideOnFailure: f = !1,
  maxHeight: p,
  maxWidth: m,
  minHeight: h,
  minWidth: g,
  onImageError: _,
  onImageLoad: v,
  imageRef: y,
  imageFrameRef: b,
  loadedOverlay: x,
  position: S,
  radius: C,
  secondaryAction: w,
  size: T,
  src: E,
  width: D,
}) {
  let O = (0, al.useContext)(Tt),
    k = (0, al.useContext)(B),
    [A] = (0, al.useState)(O),
    [j, M] = (0, al.useState)(null),
    [N, P] = (0, al.useState)(),
    F = (0, al.useRef)(void 0),
    ee = x != null,
    te = N?.src === E ? N?.aspectRatio : void 0,
    I = a && te !== void 0 && (te <= a.min || te >= a.max) ? `contain` : l,
    L = (0, al.useRef)(null),
    [ne, re] = (0, al.useState)(),
    R = Lc(o, ne, s),
    ie = R != null,
    ae = (0, al.useCallback)(
      (e) => {
        if (((L.current = e), typeof b == `function`)) return b(e);
        b && (b.current = e);
      },
      [b],
    );
  (0, al.useLayoutEffect)(() => {
    let e = L.current;
    if (!ie || !e) return;
    let t = () => {
      let t = e.getBoundingClientRect();
      t.width > 0 && t.height > 0 && re(t.width / t.height);
    };
    if ((t(), typeof ResizeObserver > `u`)) return;
    let n = new ResizeObserver(t);
    return (n.observe(e), () => n.disconnect());
  }, [ie, E, j]);
  let oe = d ?? T,
    se = D ?? T,
    ce = {
      ...Tn(C),
      aspectRatio: Cn(t) ?? (ie ? o?.aspect_ratio : void 0),
      height: oe,
      maxHeight: p,
      maxWidth: m,
      minHeight: h,
      minWidth: g,
      width: se,
    },
    le = { ...ce, ..._e(Mn(jn(k, n), k)), overflow: `hidden` };
  if (
    ((0, al.useEffect)(() => {
      M(null);
    }, [E]),
    (0, al.useEffect)(() => {
      (a || w || ee) && F.current?.src === E && P(F.current);
    }, [a, w, ee, E]),
    j === E && c != null)
  )
    return (0, ol.jsxs)(`div`, {
      ref: ae,
      className: `${J.Image} ${J.OverlayBox} ${J.Fallback}`,
      "data-d-component": `image`,
      "data-d-image-fallback": ``,
      "data-d-frame": u ? `` : void 0,
      style: le,
      children: [
        c,
        i == null
          ? null
          : (0, ol.jsx)(`div`, { className: J.Overlay, children: i }),
      ],
    });
  if (j === E && f) return null;
  let ue = E
    ? (0, ol.jsx)(
        Ve,
        {
          ref: y,
          alt: e,
          className: `${J.Image} ${J.LoadingImage}`,
          forceRenderAfterLoadFail: !f && c == null,
          onError: (e) => {
            (M(E), _?.(e));
          },
          onLoad: (e) => {
            M(null);
            let t = e.currentTarget;
            if (
              t.getAttribute(`src`) === E &&
              Number.isFinite(t.naturalWidth) &&
              Number.isFinite(t.naturalHeight) &&
              t.naturalWidth > 0 &&
              t.naturalHeight > 0
            ) {
              let e = { aspectRatio: t.naturalWidth / t.naturalHeight, src: E };
              ((F.current = e), (a || w || ee) && P(e));
            }
            v?.(e);
          },
          referrerPolicy: `no-referrer`,
          src: E,
          style: {
            ...ce,
            mixBlendMode: r,
            objectFit: I,
            objectPosition: S,
            ...(R
              ? {
                  position: `absolute`,
                  left: `${R.image.left}%`,
                  top: `${R.image.top}%`,
                  width: `${R.image.width}%`,
                  height: `${R.image.height}%`,
                  aspectRatio: void 0,
                  maxWidth: `none`,
                  maxHeight: `none`,
                  minWidth: 0,
                  minHeight: 0,
                  objectFit: `fill`,
                }
              : {}),
          },
        },
        E,
      )
    : null;
  return (0, ol.jsxs)(`div`, {
    ref: ae,
    className: `${J.Image} ${J.OverlayBox} ${J.LoadingFrame}`,
    "data-d-component": `image`,
    "data-d-stream-media": A ? `` : void 0,
    "data-d-frame": u ? `` : void 0,
    style: le,
    children: [
      R
        ? (0, ol.jsx)(`div`, {
            className: J.Crop,
            "data-d-image-crop": ``,
            style: {
              left: `${R.viewport.left}%`,
              top: `${R.viewport.top}%`,
              width: `${R.viewport.width}%`,
              height: `${R.viewport.height}%`,
            },
            children: ue,
          })
        : ue,
      (0, ol.jsx)(`div`, {
        className: J.LoadingSurface,
        "data-d-image-loading": ``,
        children: (0, ol.jsx)(Wc, {
          background: sl,
          duration: 1e3,
          height: `100%`,
          width: `100%`,
        }),
      }),
      i == null
        ? null
        : (0, ol.jsx)(`div`, { className: J.Overlay, children: i }),
      w && N?.src === E
        ? (0, ol.jsx)(`div`, {
            className: J.SecondaryAction,
            children: (0, ol.jsx)(Zc, {
              ariaLabel: w.label,
              onClick: w.onClick,
              children: w.icon
                ? (0, ol.jsx)(Oi, { inline: !0, name: w.icon, size: `sm` })
                : w.label,
            }),
          })
        : null,
      u
        ? (0, ol.jsx)(`div`, { "aria-hidden": `true`, className: J.Frame })
        : null,
      N?.src === E && j !== E && ee ? x : null,
    ],
  });
}
var al, ol, sl;
function cl() {
  return (cl = e(() => {
    (Oe(),
      Ce(),
      V(),
      (al = f()),
      Ic(),
      Mi(),
      Kc(),
      rl(),
      W(),
      (ol = p()),
      (sl = `light-dark(var(--dil-image-loading-light-bg, var(--theme-user-msg-bg, var(--color-background-info-surface))), var(--theme-user-msg-bg, var(--color-background-info-surface)))`));
  }))();
}
function ll(e) {
  let t = e.trim();
  if (!t) return null;
  if (!/^[a-z][a-z\d+.-]*:/i.test(t)) {
    if (t.startsWith(`//`) || !t.includes(`.`)) return null;
    t = `https://${t}`;
  }
  try {
    let e = new URL(t);
    if (e.protocol !== `http:` && e.protocol !== `https:`) return null;
  } catch {
    return null;
  }
  return t;
}
function ul({ children: e, href: t, title: n }) {
  let r = ll(t);
  if (!r) return (0, pl.jsx)(pl.Fragment, { children: e });
  let i = fl.Children.toArray(e).some(
      (e) => typeof e != `string` || e.trim().length > 0,
    )
      ? e
      : n?.trim() || new URL(r).hostname,
    { leadingChildren: a, trailingChild: o } = dl(i),
    s = a.some((e) => e !== ``),
    c = (0, pl.jsxs)(pl.Fragment, {
      children: [
        (0, pl.jsx)(ai, {
          inline: !0,
          underline: `dotted`,
          children: s ? o : i,
        }),
        `\xA0`,
        (0, pl.jsx)(Oi, { inline: !0, name: `arrow-up-right` }),
      ],
    });
  return (0, pl.jsx)(`a`, {
    "data-d-component": `link`,
    href: r,
    rel: `noopener noreferrer`,
    style: s ? void 0 : { overflowWrap: `normal`, whiteSpace: `nowrap` },
    target: `_blank`,
    title: n,
    children: s
      ? (0, pl.jsxs)(pl.Fragment, {
          children: [
            (0, pl.jsx)(ai, { inline: !0, underline: `dotted`, children: a }),
            (0, pl.jsx)(ai, { inline: !0, width: `max-content`, children: c }),
          ],
        })
      : c,
  });
}
function dl(e) {
  let t = fl.Children.toArray(e),
    n = t.at(-1);
  if (typeof n == `string`) {
    let e = /\S+\s*$/u.exec(n);
    if (e)
      return {
        leadingChildren: [...t.slice(0, -1), n.slice(0, e.index)],
        trailingChild: n.slice(e.index),
      };
  }
  return { leadingChildren: t.slice(0, -1), trailingChild: n };
}
var fl, pl;
function ml() {
  return (ml = e(() => {
    ((fl = f()), Mi(), ci(), (pl = p()));
  }))();
}
var hl, gl, _l, vl, yl, bl, xl, Sl;
function Cl() {
  return (Cl = e(() => {
    ((hl = `_List_1pe23_1`),
      (gl = `_Item_1pe23_24`),
      (_l = `_Marker_1pe23_73`),
      (vl = `_RichMarker_1pe23_198`),
      (yl = `_Content_1pe23_259`),
      (bl = `_Label_1pe23_311`),
      (xl = `_Description_1pe23_316`),
      (Sl = {
        List: hl,
        Item: gl,
        Marker: _l,
        RichMarker: vl,
        Content: yl,
        Label: bl,
        Description: xl,
      }));
  }))();
}
function wl({
  children: e,
  connector: t = `none`,
  gap: n,
  items: r,
  marker: i = `bullet`,
  maxMarkerSize: a,
  start: o,
}) {
  let s = r ?? [],
    c = Ol(a, Pl),
    l = { maxMarkerSize: c, reserveMarkerLane: c !== Pl },
    u = t === `none` && c === Pl && kl(i) ? i : null,
    d = i === `number` ? `ol` : `ul`,
    f = i === `number` && o != null && Number.isFinite(o) ? o : void 0,
    p = U(n ?? (c === Pl ? (t === `solid` && i === `bullet` ? 3 : 0) : 4));
  return (0, Nl.jsx)(Fl.Provider, {
    value: t,
    children: (0, Nl.jsx)(Il.Provider, {
      value: { inheritedMarker: i, nativeMarker: u },
      children: (0, Nl.jsx)(Rl.Provider, {
        value: l,
        children: (0, Nl.jsxs)(d, {
          className: Sl.List,
          "data-d-component": `list`,
          "data-d-connector": t === `solid` ? t : void 0,
          "data-d-marker": typeof i == `string` ? i : `rich`,
          "data-d-marker-layout": u == null ? `custom` : `native`,
          start: f,
          style: {
            "--d-list-row-gap": p.includes(`(`) ? p : p.split(/\s+/)[0],
            counterReset: f == null ? void 0 : `d-list-item ` + (f - 1),
            gap: p,
          },
          children: [
            s.map((e, t) =>
              (0, Nl.jsx)(
                Tl,
                {
                  disabled: typeof e == `string` ? void 0 : e.disabled,
                  label: typeof e == `string` ? e : e.label,
                  description: typeof e == `string` ? void 0 : e.description,
                  children: typeof e == `string` ? e : e.children,
                },
                t,
              ),
            ),
            Al(e).map((e, t) =>
              jl(e) ? e : (0, Nl.jsx)(Tl, { children: e }, t),
            ),
          ],
        }),
      }),
    }),
  });
}
function Tl({
  children: e,
  description: t,
  disabled: n,
  label: r,
  marker: i,
  markerSize: a,
}) {
  let o = (0, Ml.useContext)(Fl),
    s = (0, Ml.useContext)(Il),
    c = i ?? s.inheritedMarker ?? `none`,
    l = i == null && c === s.nativeMarker,
    u = (0, Ml.useContext)(Rl),
    d = Dl(Ol(a, u.maxMarkerSize), u.maxMarkerSize),
    f = typeof c != `string`,
    p = f ? `rich` : c;
  return (0, Nl.jsxs)(`li`, {
    className: Sl.Item,
    "data-d-component": `list-item`,
    "data-d-connector": o === `solid` ? o : void 0,
    "data-d-marker": o === `solid` ? p : void 0,
    "data-d-marker-layout": l ? `native` : `custom`,
    "data-d-rich-marker-size": f ? d : void 0,
    "data-d-rich-marker-lane":
      f && u.reserveMarkerLane ? u.maxMarkerSize : void 0,
    children: [
      l
        ? null
        : (0, Nl.jsx)(El, {
            marker: c,
            markerSize: d,
            maxMarkerSize: u.maxMarkerSize,
            reserveMarkerLane: u.reserveMarkerLane,
          }),
      (0, Nl.jsxs)(`div`, {
        className: Sl.Content,
        children: [
          (0, Nl.jsx)(`div`, {
            className: Sl.Label,
            "data-d-disabled": n ? `` : void 0,
            "data-d-list-item-content": ``,
            children: pr(e ?? r),
          }),
          t
            ? (0, Nl.jsx)(`div`, { className: Sl.Description, children: pr(t) })
            : null,
        ],
      }),
    ],
  });
}
function El({
  marker: e,
  markerSize: t,
  maxMarkerSize: n,
  reserveMarkerLane: r,
}) {
  return e === `none`
    ? null
    : typeof e == `string`
      ? (0, Nl.jsx)(`span`, {
          "aria-hidden": `true`,
          className: Sl.Marker,
          "data-d-marker": e,
        })
      : (0, Nl.jsx)(`span`, {
          "aria-hidden": `true`,
          inert: !0,
          className: Sl.Marker,
          "data-d-marker": `rich`,
          "data-d-max-marker-size": r ? n : void 0,
          children: (0, Nl.jsx)(`span`, {
            className: Sl.RichMarker,
            "data-d-marker-size": t,
            children: e,
          }),
        });
}
function Dl(e, t) {
  return Ll[Math.min(Ll.indexOf(e), Ll.indexOf(t))];
}
function Ol(e, t) {
  return Ll.find((t) => t === e) ?? t;
}
function kl(e) {
  return e === `bullet` || e === `number`;
}
function Al(e) {
  let t = [],
    n = (e) => {
      Ml.Children.forEach(e, (e) => {
        (0, Ml.isValidElement)(e) && e.type === Ml.Fragment
          ? n(e.props.children)
          : t.push(e);
      });
    };
  return (
    n(e),
    t.map((e, t) =>
      !(0, Ml.isValidElement)(e) || e.key != null
        ? e
        : (0, Ml.cloneElement)(e, { key: t }),
    )
  );
}
function jl(e) {
  return st(e)?.type === Tl;
}
var Ml, Nl, Pl, Fl, Il, Ll, Rl;
function zl() {
  return (zl = e(() => {
    ((Ml = f()),
      V(),
      Cl(),
      W(),
      gr(),
      (Nl = p()),
      (Pl = `md`),
      (Fl = (0, Ml.createContext)(`none`)),
      (Il = (0, Ml.createContext)({
        inheritedMarker: `none`,
        nativeMarker: null,
      })),
      (Ll = [`md`, `lg`, `xl`]),
      (Rl = (0, Ml.createContext)({
        maxMarkerSize: Pl,
        reserveMarkerLane: !1,
      })));
  }))();
}
var Bl, Vl;
function Hl() {
  return (Hl = e(() => {
    ((Bl = `_Loading_yokv2_1`), (Vl = { Loading: Bl }));
  }))();
}
function Ul({ label: e = `Loading`, size: t = `md` }) {
  return (0, Wl.jsx)(`div`, {
    "aria-label": e,
    className: Vl.Loading,
    "data-d-component": `loading`,
    role: `status`,
    children: (0, Wl.jsx)(C, { size: Gl[t] }),
  });
}
var Wl, Gl;
function Kl() {
  return (Kl = e(() => {
    (w(), Hl(), (Wl = p()), (Gl = { sm: 16, md: 20, lg: 24 }));
  }))();
}
var ql, Jl, Yl;
function Xl() {
  return (Xl = e(() => {
    ((ql = `_LoadingIndicator_3a2ma_1`),
      (Jl = `_rotate_3a2ma_14`),
      (Yl = { LoadingIndicator: ql, rotate: Jl }));
  }))();
}
function Zl({ color: e = `prose`, size: t = `md` }) {
  let n = (0, Ql.useContext)(B);
  return (0, $l.jsx)(Ee, {
    className: a(Yl.LoadingIndicator, {
      "text-xs": t === `xs`,
      "text-sm": t === `sm`,
      "text-base": t === `md`,
      "text-lg": t === `lg`,
      "text-xl": t === `xl`,
      "text-2xl": t === `2xl`,
      "text-3xl": t === `3xl`,
    }),
    "data-d-component": `loading-indicator`,
    name: `empty-circle`,
    style: { color: zn(jn(n, e)) },
  });
}
var Ql, $l;
function eu() {
  return (eu = e(() => {
    (be(), u(), V(), (Ql = f()), W(), Xl(), ($l = p()));
  }))();
}
function tu({
  advanceRate: e = 0,
  animationEndTime: t = 0,
  animationStartTime: n = 0,
  currentTime: r = 0,
  data: i,
  fit: a = `contain`,
  loop: o = !1,
  player: s,
}) {
  let c = (0, nu.useRef)(null),
    [l, u] = (0, nu.useState)();
  (0, nu.useEffect)(() => {
    let e = c.current;
    if (!e) return;
    let t = !0,
      n,
      r = (e) => {
        t &&
          (console.warn(`Failed to load Lottie animation`, e),
          (t = !1),
          n?.destroy(),
          u(void 0));
      };
    try {
      s.setIDPrefix(`dil-`);
      let a = {
        autoloadSegments: !1,
        autoplay: !1,
        container: e,
        loop: !1,
        renderer: `svg`,
        rendererSettings: {
          preserveAspectRatio: `xMidYMid meet`,
          runExpressions: !1,
        },
      };
      n = s.loadAnimation(a);
      let o = n;
      (o.addEventListener(`DOMLoaded`, () => {
        t && u(o);
      }),
        o.addEventListener(`data_failed`, r),
        o.addEventListener(`error`, r),
        o.setupAnimation(structuredClone(i)));
    } catch (e) {
      r(e);
    }
    return () => {
      t && ((t = !1), n?.destroy());
    };
  }, [i, s]);
  let d = l?.frameRate ?? 0,
    f = typeof i?.ip == `number` ? i.ip : 0,
    p = typeof i?.op == `number` && d > 0 ? Math.max(0, (i.op - f) / d) : 0,
    m = Math.max(0, Math.min(n, p)),
    h = Math.max(m, Math.min(t > 0 ? t : p, p)),
    g = h - m;
  ((0, nu.useEffect)(() => {
    l?.setLoop(o);
  }, [l, o]),
    (0, nu.useEffect)(() => {
      p > 0 && l?.setSegment(f + (g > 0 ? m * d : 0), f + (g > 0 ? h : p) * d);
    }, [l, p, h, d, f, m, g]),
    (0, nu.useEffect)(() => {
      if (!l || p <= 0) return;
      let e =
        g <= 0
          ? Math.max(0, Math.min(m * d, p * d - 1))
          : l.loop
            ? (((r % g) + g) % g) * d
            : Math.max(0, Math.min(r * d, g * d - 1));
      l.goToAndStop(e, !0);
    }, [l, r, p, d, m, g]),
    (0, nu.useEffect)(() => {
      l && (e === 0 || g * d <= 1 ? l.pause() : (l.setSpeed(e), l.play()));
    }, [e, l, r, d, o, m, g]),
    (0, nu.useEffect)(() => {
      let e = c.current?.querySelector(`svg`);
      e &&
        e.setAttribute(
          `preserveAspectRatio`,
          a === `fill`
            ? `none`
            : a === `cover`
              ? `xMidYMid slice`
              : `xMidYMid meet`,
        );
    }, [l, a]));
  let _ = typeof i?.w == `number` && i.w > 0 ? i.w : void 0,
    v = typeof i?.h == `number` && i.h > 0 ? i.h : void 0;
  return (0, ru.jsx)(`div`, {
    "aria-hidden": `true`,
    ref: c,
    style:
      a === `none` && _ != null && v != null
        ? {
            height: v,
            left: `50%`,
            position: `absolute`,
            top: `50%`,
            transform: `translate(-50%, -50%)`,
            width: _,
          }
        : { height: `100%`, width: `100%` },
  });
}
var nu, ru;
function iu() {
  return (iu = e(() => {
    ((nu = f()), (ru = p()));
  }))();
}
async function au(e, t) {
  if (typeof e != `string`) return e;
  let n = await fetch(e, {
    redirect: `error`,
    referrerPolicy: `no-referrer`,
    signal: t,
  });
  if (!n.ok) throw Error(`Animation request failed with ${n.status}`);
  return n.json();
}
function ou(e, t) {
  return typeof e != `string` &&
    !(`layers` in e && Array.isArray(e.layers)) &&
    `light` in e &&
    `dark` in e
    ? e[t]
    : e;
}
function su(e) {
  return /^data:application\/(?:json|[^;,]+\+json|octet-stream)(?:[;,]|$)/i.test(
    e,
  );
}
function cu(e) {
  return typeof e == `string` && e.length <= mu && fu.test(e);
}
function lu(e) {
  return typeof e == `string` && (/^data:/i.test(e) ? !su(e) : pu.test(e));
}
function uu(e, t) {
  if (!du(e) || !Array.isArray(e.layers))
    throw Error(`Invalid Lottie animation data`);
  if (
    e.segments != null &&
    (!Array.isArray(e.segments) || e.segments.length > 0)
  )
    throw Error(`External Lottie animation segments are not supported`);
  if (e.slots != null && (!du(e.slots) || Object.keys(e.slots).length > 0))
    throw Error(`Lottie asset slots are not supported`);
  if (e.assets != null && !Array.isArray(e.assets))
    throw Error(`Invalid Lottie assets`);
  let n =
      typeof t == `string` && !su(t)
        ? new URL(t, document.baseURI).href
        : document.baseURI,
    r = new Set(),
    i = e.assets?.map((e) => {
      if (!du(e)) throw Error(`Invalid Lottie asset`);
      if (
        Array.isArray(e.layers) &&
        e.p == null &&
        e.u == null &&
        e.sid == null
      )
        return e;
      if (
        typeof e.p != `string` ||
        (e.u != null && typeof e.u != `string`) ||
        e.sid != null
      )
        throw Error(`Invalid Lottie image source`);
      let t = e.e ? e.p : `${e.u ?? ``}${e.p}`,
        i = t;
      if (!cu(t)) {
        let e = new URL(t, n);
        if (e.protocol !== `https:` && e.protocol !== `http:`)
          throw Error(`Unsupported Lottie image URL protocol`);
        ((i = e.href), r.add(i));
      }
      return { ...e, e: 1, p: i, u: `` };
    });
  if (
    e.fonts != null &&
    (!du(e.fonts) ||
      (e.fonts.list != null && !Array.isArray(e.fonts.list)) ||
      !(e.fonts.list ?? []).every(
        (e) => du(e) && (e.fPath == null || e.fPath === ``),
      ))
  )
    throw Error(`External or invalid Lottie fonts are not supported`);
  return { data: i === void 0 ? e : { ...e, assets: i }, imageUrls: [...r] };
}
function du(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var fu, pu, mu;
function hu() {
  return (hu = e(() => {
    ((fu = /^data:image\/(?:avif|jpeg|png|webp);base64,/i),
      (pu =
        /^[^?#]*\.(?:apng|avif|bmp|gif|ico|jpe?g|png|svg|webp)(?:[?#].*)?$/i),
      (mu = 2097152));
  }))();
}
function gu({ sourceUrlGate: e, src: t, ...n }) {
  let r = ou(t, (0, yu.useContext)(B)),
    i = (0, bu.jsx)(_u, {
      advanceRate: n.advanceRate,
      alt: n.alt,
      animationEndTime: n.animationEndTime,
      animationStartTime: n.animationStartTime,
      aspectRatio: n.aspectRatio,
      assetUrlGate: n.assetUrlGate,
      currentTime: n.currentTime,
      fit: n.fit,
      height: n.height,
      loop: n.loop,
      maxHeight: n.maxHeight,
      maxWidth: n.maxWidth,
      minHeight: n.minHeight,
      minWidth: n.minWidth,
      radius: n.radius,
      source: r,
      width: n.width,
    });
  return e && typeof r == `string` && !/^data:/i.test(r)
    ? (0, bu.jsx)(e, { url: r, children: i })
    : i;
}
function _u({
  advanceRate: e,
  alt: n,
  animationEndTime: r,
  animationStartTime: i,
  aspectRatio: a,
  assetUrlGate: o,
  currentTime: s,
  fit: l = `contain`,
  height: u,
  loop: d,
  maxHeight: f,
  maxWidth: p,
  minHeight: m,
  minWidth: h,
  radius: g,
  source: _,
  width: v,
}) {
  let y = (0, yu.useContext)(Et),
    b = (0, yu.useMemo)(() => JSON.stringify(_), [_]),
    x = lu(_),
    S = typeof _ == `string` && (/^data:/i.test(_) ? !su(_) && !cu(_) : y),
    [C, w] = (0, yu.useState)(),
    T = !S && C?.serializedSource === b ? C : void 0;
  (0, yu.useEffect)(() => {
    if ((w(void 0), S || x)) return;
    let e = new AbortController();
    return (
      (async () => {
        let n = JSON.parse(b),
          [r, i] = await Promise.all([
            au(n, e.signal),
            c(
              () =>
                import(`./lottie_light-edbe5b17af6e.js`).then((e) =>
                  t(e.default, 1),
                ),
              __vite__mapDeps([0, 1]),
              import.meta.url,
            ),
          ]);
        e.signal.aborted ||
          w({ ...uu(r, n), player: i.default, serializedSource: b });
      })().catch((t) => {
        e.signal.aborted || console.warn(`Failed to load Lottie animation`, t);
      }),
      () => e.abort()
    );
  }, [S, x, b]);
  let E = vu(
      { width: v, height: u, aspectRatio: a },
      typeof _ == `string` ? T?.data : _,
    ),
    D;
  return (
    x && typeof _ == `string` && !S
      ? (D = (0, bu.jsx)(`img`, {
          alt: ``,
          "aria-hidden": `true`,
          referrerPolicy: `no-referrer`,
          src: _,
          style: { height: `100%`, objectFit: l, width: `100%` },
        }))
      : T &&
        !(y && T.imageUrls.length > 0) &&
        ((D = (0, bu.jsx)(tu, {
          advanceRate: e,
          animationEndTime: r,
          animationStartTime: i,
          currentTime: s,
          data: T.data,
          fit: l,
          loop: d,
          player: T.player,
        })),
        o &&
          T.imageUrls.length > 0 &&
          (D = (0, bu.jsx)(o, { urls: T.imageUrls, children: D }))),
    (0, bu.jsx)(`div`, {
      "aria-label": n,
      "data-d-component": `lottie`,
      role: n ? `img` : void 0,
      style: {
        ...Tn(g),
        ...E,
        maxHeight: f,
        maxWidth: p,
        minHeight: m,
        minWidth: h,
        overflow: `hidden`,
        position: `relative`,
      },
      children: D,
    })
  );
}
function vu({ width: e, height: t, aspectRatio: n }, r) {
  let i = { width: e, height: t, aspectRatio: Cn(n) };
  if (
    (e !== void 0 && t !== void 0) ||
    ((e !== void 0 || t !== void 0) && i.aspectRatio !== void 0)
  )
    return i;
  let a = r?.w,
    o = r?.h;
  return (
    typeof a != `number` ||
      !Number.isFinite(a) ||
      a <= 0 ||
      typeof o != `number` ||
      !Number.isFinite(o) ||
      o <= 0 ||
      (e !== void 0 || t !== void 0
        ? (i.aspectRatio = a / o)
        : ((i.width = a), i.aspectRatio === void 0 && (i.height = o))),
    i
  );
}
var yu, bu;
function xu() {
  return (xu = e(() => {
    (V(), (yu = f()), iu(), hu(), W(), (bu = p()), n());
  }))();
}
function Su({ children: e, streaming: t = !1 }) {
  return (0, Cu.jsx)(`div`, {
    "data-d-component": `markdown`,
    children: (0, Cu.jsx)(ke, {
      animateHeight: !0,
      includeMath: !0,
      streaming: t,
      children: e ?? ``,
    }),
  });
}
var Cu;
function wu() {
  return (wu = e(() => {
    (Ie(), (Cu = p()));
  }))();
}
var Tu;
function Eu() {
  return (Eu = e(() => {
    Tu = { Math: `_Math_vpo6j_1` };
  }))();
}
function Du({ block: e = !1, value: t }) {
  return (0, Ou.jsx)(Re, {
    block: e,
    className: Tu.Math,
    "data-d-block": e ? `` : void 0,
    "data-d-component": `math`,
    value: t,
  });
}
var Ou;
function ku() {
  return (ku = e(() => {
    (Ie(), Eu(), (Ou = p()));
  }))();
}
var Au, ju, Mu;
function Nu() {
  return (Nu = e(() => {
    ((Au = `_Trigger_r1w0a_1`),
      (ju = `_TriggerBlock_r1w0a_23`),
      (Mu = { Trigger: Au, TriggerBlock: ju }));
  }))();
}
function Pu({ children: e, hoverOpenDelay: t, open: n, showOnHover: r }) {
  return (0, Ru.jsx)(D, {
    hoverOpenDelay: t,
    open: n,
    showOnHover: r,
    children: e,
  });
}
function Fu({ block: e = !1, children: t, onClick: n, role: r = `button` }) {
  let i = pt(),
    o = (0, Lu.useContext)(Lr);
  return (0, Ru.jsx)(D.Trigger, {
    children: (0, Ru.jsx)(`div`, {
      className: a(Mu.Trigger, e && Mu.TriggerBlock),
      "data-d-component": `popover-trigger`,
      "data-d-inline": e ? void 0 : ``,
      "data-d-inline-text": !e && o ? `` : void 0,
      onClick: (e) => {
        (e.stopPropagation(), n && i(Jr[`popover-trigger`], ft(n)));
      },
      onKeyDown: (e) => {
        (e.key === `Enter` || e.key === ` `) &&
          (e.preventDefault(), e.stopPropagation(), e.currentTarget.click());
      },
      role: r,
      tabIndex: 0,
      children: t,
    }),
  });
}
function Iu({ align: e, children: t, side: n, sideOffset: r, width: i }) {
  return (0, Ru.jsx)(D.Content, {
    align: e,
    "data-d-component": `popover-content`,
    minWidth: `auto`,
    side: n,
    sideOffset: r,
    width: i,
    children: t,
  });
}
var Lu, Ru;
function zu() {
  return (zu = e(() => {
    (E(), V(), u(), (Lu = f()), Rr(), Nu(), Yr(), (Ru = p()));
  }))();
}
var Bu, Vu, Hu;
function Uu() {
  return (Uu = e(() => {
    ((Bu = `_PulseIndicator_hcfma_1`),
      (Vu = `_pulse_hcfma_47`),
      (Hu = { PulseIndicator: Bu, pulse: Vu }));
  }))();
}
function Wu({
  color: e,
  duration: t,
  endScale: n,
  pulseColor: r,
  size: i = 12,
  startOpacity: a,
}) {
  let o = (0, Gu.useContext)(B);
  return (0, Ku.jsx)(`span`, {
    className: Hu.PulseIndicator,
    "data-d-component": `pulse-indicator`,
    style: _({
      "pulse-color": zn(jn(o, e)),
      "pulse-duration": t ? `${t}ms` : void 0,
      "pulse-end-scale": n ? String(n) : void 0,
      "pulse-size": i,
      "pulse-start-opacity": a == null ? void 0 : String(a),
      "pulse-wave-color": zn(jn(o, r ?? e)),
    }),
  });
}
var Gu, Ku;
function qu() {
  return (qu = e(() => {
    (g(), V(), (Gu = f()), W(), Uu(), (Ku = p()));
  }))();
}
function Ju({ children: e, disabled: t, id: n, required: r, value: i }) {
  return (0, Yu.jsx)(De.Item, {
    "data-d-component": `radio`,
    disabled: t,
    id: n,
    required: r,
    value: i,
    children: e,
  });
}
var Yu;
function Xu() {
  return (Xu = e(() => {
    (je(), (Yu = p()));
  }))();
}
var Zu, Qu;
function $u() {
  return ($u = e(() => {
    ((Zu = `_RadioGroup_18e4u_1`), (Qu = { RadioGroup: Zu }));
  }))();
}
function ed(e) {
  let { captureInteraction: t, runInteraction: n } = mt(),
    {
      children: r,
      defaultValue: i,
      disabled: a,
      direction: o = `row`,
      label: s,
      name: c,
      onChange: l,
      options: u,
      required: d,
      value: f,
    } = e,
    p = i ?? (`defaultValue` in e ? void 0 : (u?.[0]?.value ?? ``)),
    m = td(o);
  return (0, nd.jsx)(De, {
    "aria-label": s ?? c ?? `Options`,
    className: Qu.RadioGroup,
    "data-d-component": `radio-group`,
    defaultValue: f == null ? p : void 0,
    disabled: a,
    direction: m,
    name: c,
    onChange: (e) => n({ ...Jr[`radio-group`], value: e }, ft(l, e)),
    onClickCapture: (e) => {
      a || ht(e) || t({ ...Jr[`radio-group`], value: gt(e, u) ?? f ?? i });
    },
    required: d,
    value: f,
    children:
      u?.map((e) =>
        (0, nd.jsx)(
          Ju,
          {
            disabled: e.disabled,
            value: e.value,
            children: e.description
              ? (0, nd.jsxs)(`span`, {
                  children: [
                    (0, nd.jsx)(`span`, { children: e.label }),
                    (0, nd.jsx)(zr, {
                      color: `secondary`,
                      size: `sm`,
                      children: e.description,
                    }),
                  ],
                })
              : e.label,
          },
          e.value,
        ),
      ) ?? r,
  });
}
function td(e) {
  return e === `vertical` || e === `col` ? `col` : `row`;
}
var nd;
function rd() {
  return (rd = e(() => {
    (je(), V(), Vr(), Xu(), $u(), Yr(), (nd = p()));
  }))();
}
var id, ad, od, sd, cd;
function ld() {
  return (ld = e(() => {
    ((id = `_Frame_1c3tw_1`),
      (ad = `_Layer_1c3tw_9`),
      (od = `_Loading_1c3tw_15`),
      (sd = `_Full_1c3tw_20`),
      (cd = { Frame: id, Layer: ad, Loading: od, Full: sd }));
  }))();
}
function ud({
  upgradeToFullRes: e = !1,
  sourceIdentity: t,
  sourcePending: n,
  ...r
}) {
  return e
    ? (0, bd.jsx)(fd, {
        alt: r.alt,
        aspectRatio: r.aspectRatio,
        background: r.background,
        bitmapBlendMode: r.bitmapBlendMode,
        containOutsideAspectRatio: r.containOutsideAspectRatio,
        contentCropFit: r.contentCropFit,
        fallback: r.fallback,
        fit: r.fit,
        frame: r.frame,
        height: r.height,
        hideOnFailure: r.hideOnFailure,
        maxHeight: r.maxHeight,
        maxWidth: r.maxWidth,
        minHeight: r.minHeight,
        minWidth: r.minWidth,
        onLoad: r.onLoad,
        onError: r.onError,
        onImageLoad: r.onImageLoad,
        onImageError: r.onImageError,
        onImageFallback: r.onImageFallback,
        imageFrameRef: r.imageFrameRef,
        loadedOverlay: r.loadedOverlay,
        position: r.position,
        radius: r.radius,
        searchImage: r.searchImage,
        secondaryAction: r.secondaryAction,
        width: r.width,
        sourceIdentity: t,
        sourcePending: n,
        children: r.children,
      })
    : (0, bd.jsx)(dd, {
        alt: r.alt,
        aspectRatio: r.aspectRatio,
        background: r.background,
        bitmapBlendMode: r.bitmapBlendMode,
        containOutsideAspectRatio: r.containOutsideAspectRatio,
        contentCropFit: r.contentCropFit,
        fallback: r.fallback,
        fit: r.fit,
        frame: r.frame,
        height: r.height,
        hideOnFailure: r.hideOnFailure,
        maxHeight: r.maxHeight,
        maxWidth: r.maxWidth,
        minHeight: r.minHeight,
        minWidth: r.minWidth,
        onLoad: r.onLoad,
        onError: r.onError,
        onImageLoad: r.onImageLoad,
        onImageError: r.onImageError,
        onImageFallback: r.onImageFallback,
        imageFrameRef: r.imageFrameRef,
        loadedOverlay: r.loadedOverlay,
        position: r.position,
        radius: r.radius,
        searchImage: r.searchImage,
        sourceIdentity: t,
        sourcePending: n,
        secondaryAction: r.secondaryAction,
        width: r.width,
        children: r.children,
      });
}
function dd({
  alt: e,
  aspectRatio: t,
  background: n,
  bitmapBlendMode: r,
  children: i,
  containOutsideAspectRatio: a,
  contentCropFit: o,
  fallback: s,
  fit: c = `cover`,
  frame: l,
  height: u,
  hideOnFailure: d,
  maxHeight: f,
  maxWidth: p,
  minHeight: m,
  minWidth: h,
  onLoad: g,
  onError: _,
  onImageLoad: v,
  onImageError: y,
  onImageFallback: x,
  imageFrameRef: S,
  loadedOverlay: C,
  position: w,
  radius: T,
  searchImage: E,
  sourcePending: D = !1,
  sourceIdentity: O,
  secondaryAction: k,
  width: A,
}) {
  let j = typeof E == `object` && !!E,
    M = j ? E : xd,
    N = M.content_url ?? ``,
    P = M.thumbnail_url ?? ``,
    F = N || P,
    ee = N && P && N !== P ? P : ``,
    [te, I] = (0, Y.useState)(),
    L = F === te && ee ? ee : F,
    ne = (0, Y.useRef)(null),
    re = (0, Y.useRef)(!0),
    R = (0, Y.useRef)(null),
    ie = (0, Y.useRef)(null),
    ae = O ?? JSON.stringify([F, ee]);
  ((0, Y.useLayoutEffect)(
    () => (
      (re.current = !0),
      () => {
        re.current = !1;
      }
    ),
    [],
  ),
    (0, Y.useLayoutEffect)(() => {
      ie.current !== ae && ((ie.current = ae), (R.current = null));
    }, [ae]));
  let oe = b((e) => {
    re.current &&
      R.current == null &&
      ((R.current = e), e === `loaded` ? g?.() : _?.());
  });
  ((0, Y.useEffect)(() => {
    j && !D && (!F || (te === F && !ee)) && oe(`error`);
  }, [te, ee, j, F, oe, ae, D]),
    (0, Y.useEffect)(() => {
      I(void 0);
    }, [F]));
  let se = (0, Y.useMemo)(() => md(t), [t]),
    [ce, le] = (0, Y.useState)(),
    [ue, de] = (0, Y.useState)(null);
  ((0, Y.useEffect)(() => {
    let e = ne.current;
    e?.getAttribute(`src`) === L &&
      e.complete &&
      e.naturalWidth > 0 &&
      oe(`loaded`);
  }, [L, oe, ae]),
    (0, Y.useLayoutEffect)(() => {
      if (c !== `cover` || se || !ue || ue.getAttribute(`src`) !== L) {
        le(void 0);
        return;
      }
      let e = () => {
        let e = gd(ue);
        le((t) => (t?.width === e?.width && t?.height === e?.height ? t : e));
      };
      if ((e(), typeof ResizeObserver > `u`)) return;
      let t = new ResizeObserver(e);
      return (
        t.observe(ue),
        () => {
          t.disconnect();
        }
      );
    }, [se, c, ue, L]));
  let fe = (0, Y.useCallback)(
      (e) => {
        if (re.current && e.currentTarget.getAttribute(`src`) === L) {
          if (L === F && (I(F), ee)) {
            x?.();
            return;
          }
          ((L !== F || !D) && oe(`error`), y?.(e));
        }
      },
      [ee, x, y, F, oe, D, L],
    ),
    pe = M.thumbnail_size ?? M.content_size,
    me =
      w ?? (c === `cover` ? hd(M.thumbnail_crop_info, pe, se ?? ce) : void 0);
  return (0, bd.jsx)(il, {
    alt: e ?? M.title ?? ``,
    aspectRatio: t,
    background: n,
    bitmapBlendMode: r,
    containOutsideAspectRatio: a,
    contentCropFit: o,
    contentCrop:
      (L === N ? M.content_presentation : M.thumbnail_presentation) ?? void 0,
    fallback: s,
    fit: c,
    frame: l,
    height: u,
    hideOnFailure: d,
    maxHeight: f,
    maxWidth: p,
    minHeight: m,
    minWidth: h,
    imageFrameRef: S,
    loadedOverlay: C,
    imageRef: ne,
    onImageError: fe,
    onImageLoad: (e) => {
      re.current &&
        e.currentTarget.getAttribute(`src`) === L &&
        (de(e.currentTarget), oe(`loaded`), v?.(e));
    },
    position: me,
    radius: T,
    src: L,
    secondaryAction: k,
    width: A,
    children: i,
  });
}
function fd({ sourceIdentity: e, children: t, imageFrameRef: n, ...r }) {
  let i = (0, Y.useContext)(Et),
    a = r.searchImage;
  return i
    ? null
    : (0, bd.jsxs)(`div`, {
        ref: n,
        className: `${J.Image} ${cd.Frame}`,
        "data-d-component": `image`,
        "data-d-frame": r.frame ? `` : void 0,
        style: {
          ...Tn(r.radius),
          aspectRatio: Cn(r.aspectRatio),
          width: r.width,
          height: r.height,
          minWidth: r.minWidth,
          minHeight: r.minHeight,
          maxWidth: r.maxWidth,
          maxHeight: r.maxHeight,
        },
        children: [
          (0, bd.jsx)(`div`, {
            className: cd.Loading,
            children: (0, bd.jsx)(Wc, { height: `100%`, width: `100%` }),
          }),
          (0, bd.jsx)(
            pd,
            {
              alt: r.alt,
              aspectRatio: r.aspectRatio,
              background: r.background,
              bitmapBlendMode: r.bitmapBlendMode,
              containOutsideAspectRatio: r.containOutsideAspectRatio,
              contentCropFit: r.contentCropFit,
              fallback: r.fallback,
              fit: r.fit,
              frame: r.frame,
              height: r.height,
              hideOnFailure: r.hideOnFailure,
              maxHeight: r.maxHeight,
              maxWidth: r.maxWidth,
              minHeight: r.minHeight,
              minWidth: r.minWidth,
              onLoad: r.onLoad,
              onError: r.onError,
              onImageLoad: r.onImageLoad,
              onImageError: r.onImageError,
              onImageFallback: r.onImageFallback,
              loadedOverlay: r.loadedOverlay,
              position: r.position,
              radius: r.radius,
              searchImage: r.searchImage,
              secondaryAction: r.secondaryAction,
              width: r.width,
              sourcePending: r.sourcePending,
            },
            e ?? JSON.stringify([a?.content_url, a?.thumbnail_url]),
          ),
          t == null
            ? null
            : (0, bd.jsx)(`div`, { className: J.Overlay, children: t }),
        ],
      });
}
function pd({
  searchImage: e,
  loadedOverlay: t,
  fallback: n,
  sourcePending: r,
  onLoad: i,
  onError: a,
  onImageLoad: o,
  onImageError: s,
  onImageFallback: c,
  ...l
}) {
  let u = typeof e == `object` && !!e,
    d = u ? e : void 0,
    f = d?.thumbnail_url || ``,
    p = d?.content_url || ``,
    m = f || p,
    [h, g] = (0, Y.useState)(),
    [_, v] = (0, Y.useState)(),
    y = h?.src === m ? h.state : `pending`,
    x = _?.src === p ? _.state : `pending`,
    S = (0, Y.useRef)(!0),
    C = (0, Y.useRef)(null),
    w = (0, Y.useRef)(!1),
    T = (0, Y.useRef)(void 0),
    E = !!(f && p && p !== f),
    D = u && (!m || y === `failed`) && !r && (!E || x === `failed`);
  (0, Y.useLayoutEffect)(
    () => (
      (S.current = !0),
      () => {
        S.current = !1;
      }
    ),
    [],
  );
  let O = b((e) => {
    S.current &&
      C.current == null &&
      ((C.current = e), e === `loaded` ? i?.() : a?.());
  });
  (0, Y.useEffect)(() => {
    D &&
      (O(`error`),
      T.current &&
        !w.current &&
        C.current !== `loaded` &&
        ((w.current = !0), s?.(T.current)));
  }, [D, s, O]);
  function k(e) {
    w.current || ((w.current = !0), o?.(e));
  }
  let A = {
    ...l,
    frame: !1,
    height: `100%`,
    width: `100%`,
    minHeight: 0,
    minWidth: 0,
    maxHeight: void 0,
    maxWidth: void 0,
    radius: `none`,
    hideOnFailure: !D || n != null || l.hideOnFailure,
  };
  return (0, bd.jsxs)(bd.Fragment, {
    children: [
      (0, bd.jsx)(`div`, {
        className: cd.Layer,
        "aria-hidden": x === `loaded` || D || void 0,
        "data-d-progressive-settled":
          y === `loaded` || x === `loaded` || D ? `` : void 0,
        style: { visibility: x === `loaded` ? `hidden` : void 0 },
        children: (0, bd.jsx)(
          dd,
          {
            alt: A.alt,
            aspectRatio: A.aspectRatio,
            background: A.background,
            bitmapBlendMode: A.bitmapBlendMode,
            containOutsideAspectRatio: A.containOutsideAspectRatio,
            contentCropFit: A.contentCropFit,
            fit: A.fit,
            frame: A.frame,
            height: A.height,
            hideOnFailure: A.hideOnFailure,
            maxHeight: A.maxHeight,
            maxWidth: A.maxWidth,
            minHeight: A.minHeight,
            minWidth: A.minWidth,
            position: A.position,
            radius: A.radius,
            secondaryAction: A.secondaryAction,
            width: A.width,
            searchImage: {
              ...d,
              content_url: m,
              content_presentation: f
                ? d?.thumbnail_presentation
                : d?.content_presentation,
              thumbnail_url: ``,
            },
            onLoad: () => {
              S.current && (g({ src: m, state: `loaded` }), O(`loaded`));
            },
            onError: () => {
              S.current && g({ src: m, state: `failed` });
            },
            onImageLoad: (e) => {
              S.current && k(e);
            },
            onImageError: (e) => {
              S.current &&
                ((T.current = { ...e, currentTarget: e.currentTarget }),
                (E || r) && c?.());
            },
          },
          m,
        ),
      }),
      E && y !== `pending`
        ? (0, bd.jsx)(`div`, {
            className: cd.Full,
            "data-d-progressive-full": ``,
            style: { opacity: +(x === `loaded`) },
            "aria-hidden": x !== `loaded` || void 0,
            children: (0, bd.jsx)(
              dd,
              {
                alt: A.alt,
                aspectRatio: A.aspectRatio,
                background: A.background,
                bitmapBlendMode: A.bitmapBlendMode,
                containOutsideAspectRatio: A.containOutsideAspectRatio,
                contentCropFit: A.contentCropFit,
                fit: A.fit,
                frame: A.frame,
                height: A.height,
                hideOnFailure: A.hideOnFailure,
                maxHeight: A.maxHeight,
                maxWidth: A.maxWidth,
                minHeight: A.minHeight,
                minWidth: A.minWidth,
                position: A.position,
                radius: A.radius,
                secondaryAction: A.secondaryAction,
                width: A.width,
                searchImage: { ...d, content_url: p, thumbnail_url: `` },
                onLoad: () => {
                  S.current && (v({ src: p, state: `loaded` }), O(`loaded`));
                },
                onError: () => {
                  S.current && v({ src: p, state: `failed` });
                },
                onImageLoad: (e) => {
                  S.current && k(e);
                },
                onImageError: (e) => {
                  S.current &&
                    (T.current = { ...e, currentTarget: e.currentTarget });
                },
              },
              p,
            ),
          })
        : null,
      D && n != null
        ? (0, bd.jsx)(`div`, { className: cd.Full, children: n })
        : null,
      t != null && (y === `loaded` || x === `loaded`) ? t : null,
    ],
  });
}
function md(e) {
  if (typeof e == `number`)
    return Number.isFinite(e) && e > 0 ? { height: 1, width: e } : void 0;
  if (typeof e != `string`) return;
  let t = e
    .trim()
    .match(/^([0-9]+(?:\.[0-9]+)?)\s*[:/]\s*([0-9]+(?:\.[0-9]+)?)$/);
  if (!t) return;
  let n = Number(t[1]),
    r = Number(t[2]);
  return _d(n) && _d(r) ? { height: r, width: n } : void 0;
}
function hd(e, t, n) {
  if (
    !e ||
    !t ||
    !n ||
    !_d(t.width) ||
    !_d(t.height) ||
    !_d(n.width) ||
    !_d(n.height) ||
    !Number.isFinite(e.center_x_percent) ||
    !Number.isFinite(e.center_y_percent)
  )
    return;
  let r = t.width / t.height,
    i = n.width / n.height;
  if (Math.abs(r - i) < 1e-6) return;
  let a = vd(e.center_x_percent),
    o = vd(e.center_y_percent),
    s = 50,
    c = 50;
  if (r > i) {
    let e = r - i;
    s = yd(((a * r - i / 2) / e) * 100, 0, 100);
  } else {
    let e = 1 / r,
      t = 1 / i,
      n = e - t;
    c = yd(((o * e - t / 2) / n) * 100, 0, 100);
  }
  return `${s.toFixed(1)}% ${c.toFixed(1)}%`;
}
function gd(e) {
  let t = e?.getBoundingClientRect();
  return t && _d(t.width) && _d(t.height)
    ? { height: t.height, width: t.width }
    : void 0;
}
function _d(e) {
  return Number.isFinite(e) && e > 0;
}
function vd(e) {
  return yd(e > 1 ? e / 100 : e, 0, 1);
}
function yd(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
var Y, bd, xd;
function Sd() {
  return (Sd = e(() => {
    (V(), x(), (Y = f()), cl(), Ic(), Kc(), W(), ld(), (bd = p()), (xd = {}));
  }))();
}
var Cd, wd;
function Td() {
  return (Td = e(() => {
    ((Cd = `_SegmentedControl_1wjhj_1`), (wd = { SegmentedControl: Cd }));
  }))();
}
function Ed({
  block: e,
  defaultValue: t,
  disabled: n,
  label: r,
  onChange: i,
  options: a,
  pill: o = !0,
  size: s = `lg`,
  value: c,
  variant: l = `ghost`,
}) {
  let { captureInteraction: u, runInteraction: d } = mt(),
    f = t ?? a[0]?.value ?? ``,
    [p, m] = (0, Dd.useState)(f),
    h = c != null,
    g = h ? c : p;
  return (0, Od.jsx)(`div`, {
    className: wd.SegmentedControl,
    "data-d-component": `segmented-control`,
    onClickCapture: (e) => {
      n ||
        ht(e) ||
        u({ ...Jr[`segmented-control`], value: gt(e, a) ?? c ?? t });
    },
    children: (0, Od.jsx)(Pe, {
      "aria-label": r ?? `Options`,
      block: e,
      disabled: n,
      onChange: (e) => {
        (h || m(e), d({ ...Jr[`segmented-control`], value: e }, ft(i, e)));
      },
      pill: o,
      size: s,
      value: g,
      variant: l,
      children: a.map((e) =>
        (0, Od.jsx)(
          Pe.Option,
          {
            "aria-label": e.label,
            disabled: e.disabled,
            value: e.value,
            children: e.label,
          },
          e.value,
        ),
      ),
    }),
  });
}
var Dd, Od;
function kd() {
  return (kd = e(() => {
    (Le(), V(), (Dd = f()), Td(), Yr(), (Od = p()));
  }))();
}
var Ad, jd, Md;
function Nd() {
  return (Nd = e(() => {
    ((Ad = `_Shimmer_1uhln_1`),
      (jd = `_shimmer_1uhln_74`),
      (Md = { Shimmer: Ad, shimmer: jd }));
  }))();
}
function Pd({
  children: e,
  color: t,
  italic: n,
  lineThrough: r,
  maxLines: i,
  minLines: a,
  size: o = `md`,
  tabularNums: s,
  textAlign: c,
  truncate: l,
  weight: u,
  width: d,
}) {
  return (0, Fd.jsx)(Mr, {
    as: `span`,
    className: Md.Shimmer,
    color: t,
    "data-d-component": `shimmer-text`,
    fontStyle: n ? `italic` : void 0,
    maxLines: i,
    minLines: a,
    size: o,
    tabularNums: s,
    textAlign: c,
    textDecoration: r ? `line-through` : void 0,
    truncate: l,
    weight: u,
    width: d,
    children: e,
  });
}
var Fd;
function Id() {
  return (Id = e(() => {
    (Nd(), Fr(), (Fd = p()));
  }))();
}
var Ld, Rd;
function zd() {
  return (zd = e(() => {
    ((Ld = `_Spacer_5117t_1`), (Rd = { Spacer: Ld }));
  }))();
}
function Bd({ minSize: e }) {
  return (0, Vd.jsx)(`div`, {
    className: Rd.Spacer,
    "data-d-component": `spacer`,
    style: _({ "w-spacer-min-size": e }),
  });
}
var Vd;
function Hd() {
  return (Hd = e(() => {
    (g(), zd(), (Vd = p()));
  }))();
}
function Ud(e, t = 0, n) {
  let r = document.implementation
      .createHTMLDocument(``)
      .createElementNS(Qd, `svg`),
    i = e.props;
  return (
    r.setAttribute(`font-family`, n?.fontFamily || `sans-serif`),
    r.setAttribute(`font-weight`, n?.fontWeight || `normal`),
    Yd(r, i, t, n?.color),
    Kd(r, i.children, t),
    new XMLSerializer().serializeToString(r)
  );
}
function Wd(e) {
  let t = e.props;
  if (
    t[`aria-hidden`] === !0 ||
    t[`aria-hidden`] === `true` ||
    t.role === `presentation` ||
    t.role === `none`
  )
    return ``;
  if (typeof t[`aria-label`] == `string`) return t[`aria-label`];
  let n = ``;
  return (
    qd(t.children, (e) => {
      n ||
        (Jd(e) && e.type === `title`
          ? (n = Gd(e.children))
          : (0, Zd.isValidElement)(e) &&
            e.type === `title` &&
            (n = Gd(e.props.children)));
    }),
    n
  );
}
function Gd(e) {
  let t = ``;
  return (
    qd(e, (e) => {
      typeof e == `string` || typeof e == `number`
        ? (t += String(e))
        : Jd(e)
          ? (t += Gd(e.children))
          : (0, Zd.isValidElement)(e) && (t += Gd(e.props.children));
    }),
    t
  );
}
function Kd(e, t, n) {
  qd(t, (t) => {
    if (typeof t == `string` || typeof t == `number`) {
      e.append(e.ownerDocument.createTextNode(String(t)));
      return;
    }
    let r, i, a;
    if (Jd(t)) ((r = t.type), (i = t.props), (a = t.children));
    else if ((0, Zd.isValidElement)(t) && typeof t.type == `string`)
      ((r = t.type), (i = t.props), (a = i.children));
    else return;
    let o = e.ownerDocument.createElementNS(Qd, r);
    (Yd(o, i, n), Kd(o, a, n), e.append(o));
  });
}
function qd(e, t) {
  if (Array.isArray(e)) {
    for (let n of e) qd(n, t);
    return;
  }
  if ((0, Zd.isValidElement)(e) && e.type === Zd.Fragment) {
    qd(e.props.children, t);
    return;
  }
  e != null && typeof e != `boolean` && t(e);
}
function Jd(e) {
  if (typeof e != `object` || !e || Array.isArray(e)) return !1;
  let t = e;
  return (
    typeof t.type == `string` &&
    t.props != null &&
    typeof t.props == `object` &&
    !Array.isArray(t.props) &&
    Array.isArray(t.children)
  );
}
function Yd(e, t, n, r) {
  for (let [i, a] of Object.entries(t)) {
    if (
      i === `children` ||
      i === `dangerouslySetInnerHTML` ||
      i === `ref` ||
      i.startsWith(`on`) ||
      a == null ||
      a === !1
    )
      continue;
    if (i === `style` && typeof a == `object`) {
      let t = Object.entries(a)
        .filter(([, e]) => typeof e == `number` || typeof e == `string`)
        .map(
          ([e, t]) =>
            `${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}:${e === `color` && r ? r : String(t)}`,
        );
      t.length && e.setAttribute(`style`, t.join(`;`));
      continue;
    }
    if (typeof a != `boolean` && typeof a != `number` && typeof a != `string`)
      continue;
    let t = tf[i] ?? i;
    if (t === `xlink:href`) {
      e.setAttributeNS($d, t, String(a));
      continue;
    }
    if (i === `begin` && ef.has(e.localName)) {
      e.setAttribute(t, Xd(a, n));
      continue;
    }
    e.setAttribute(t, String(a));
  }
  n > 0 &&
    ef.has(e.localName) &&
    !e.hasAttribute(`begin`) &&
    e.setAttribute(`begin`, `${-n}s`);
}
function Xd(e, t) {
  return String(e)
    .split(`;`)
    .map((e) => {
      let n = e.trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(ms|s)?$/);
      return n ? `${Number(n[1]) / (n[2] === `ms` ? 1e3 : 1) - t}s` : e;
    })
    .join(`;`);
}
var Zd, Qd, $d, ef, tf;
function nf() {
  return (nf = e(() => {
    ((Zd = f()),
      (Qd = `http://www.w3.org/2000/svg`),
      ($d = `http://www.w3.org/1999/xlink`),
      (ef = new Set([`animate`, `animateMotion`, `animateTransform`, `set`])),
      (tf = {
        alignmentBaseline: `alignment-baseline`,
        className: `class`,
        clipPath: `clip-path`,
        clipRule: `clip-rule`,
        colorInterpolation: `color-interpolation`,
        colorInterpolationFilters: `color-interpolation-filters`,
        dominantBaseline: `dominant-baseline`,
        fillOpacity: `fill-opacity`,
        fillRule: `fill-rule`,
        floodColor: `flood-color`,
        floodOpacity: `flood-opacity`,
        fontFamily: `font-family`,
        fontSize: `font-size`,
        fontStyle: `font-style`,
        fontWeight: `font-weight`,
        letterSpacing: `letter-spacing`,
        lightingColor: `lighting-color`,
        markerEnd: `marker-end`,
        markerMid: `marker-mid`,
        markerStart: `marker-start`,
        pointerEvents: `pointer-events`,
        stopColor: `stop-color`,
        stopOpacity: `stop-opacity`,
        strokeDasharray: `stroke-dasharray`,
        strokeDashoffset: `stroke-dashoffset`,
        strokeLinecap: `stroke-linecap`,
        strokeLinejoin: `stroke-linejoin`,
        strokeMiterlimit: `stroke-miterlimit`,
        strokeOpacity: `stroke-opacity`,
        strokeWidth: `stroke-width`,
        textAnchor: `text-anchor`,
        vectorEffect: `vector-effect`,
        wordSpacing: `word-spacing`,
        xlinkHref: `xlink:href`,
      }));
  }))();
}
function rf({ svg: e }) {
  let t = (0, cf.useRef)(null),
    n = (0, cf.useRef)(null),
    r = (0, cf.useRef)(!0),
    i = (0, cf.useRef)(null),
    a = (0, cf.useRef)(null),
    [o, s] = (0, cf.useState)(() => af(e));
  (0, cf.useEffect)(
    () => (
      (r.current = !0),
      () => {
        ((r.current = !1), (a.current = null), (i.current = null));
      }
    ),
    [],
  );
  let c = (0, cf.useCallback)(function e() {
    if (!r.current || i.current || !a.current) return;
    let o = a.current;
    a.current = null;
    let c = sf(
        Ud(
          o,
          t.current === null ? 0 : (performance.now() - t.current) / 1e3,
          n.current ? getComputedStyle(n.current) : void 0,
        ),
      ),
      l = new Image();
    ((i.current = l),
      (l.decoding = `async`),
      (l.src = c),
      (typeof l.decode == `function` ? l.decode() : Promise.resolve()).then(
        () => {
          r.current &&
            i.current === l &&
            ((i.current = null),
            (t.current ??= performance.now()),
            s(af(o, c)),
            e());
        },
        () => {
          i.current === l && ((i.current = null), e());
        },
      ));
  }, []);
  (0, cf.useEffect)(() => {
    ((a.current = e), c());
  }, [c, e]);
  let l = e.props,
    { source: u, aspectRatio: d, width: f, height: p, alt: m } = o,
    h = f == null || f === `auto`,
    g = p == null || p === `auto`;
  return (0, lf.jsx)(`img`, {
    ref: n,
    alt: m,
    "data-d-component": `svg`,
    decoding: `async`,
    src: u,
    style: {
      aspectRatio: d ? `auto ${d}` : void 0,
      color: l.style?.color,
      height: p,
      width: d && h && g ? `100%` : f,
    },
  });
}
function af(e, t) {
  let { viewBox: n, width: r, height: i } = e.props;
  return { source: t, width: r, height: i, aspectRatio: of(n), alt: Wd(e) };
}
function of(e) {
  if (typeof e != `string`) return;
  let t = e
    .replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, ``)
    .split(/[\t\n\r ]*,[\t\n\r ]*|[\t\n\r ]+/);
  if (t.length !== 4 || !t.every((e) => uf.test(e))) return;
  let n = t.map(Number),
    [, , r, i] = n;
  if (!(!n.every(Number.isFinite) || r <= 0 || i <= 0)) return `${r} / ${i}`;
}
function sf(e) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
}
var cf, lf, uf;
function df() {
  return (df = e(() => {
    ((cf = f()),
      nf(),
      (lf = p()),
      (uf = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/));
  }))();
}
function ff({
  children: e,
  color: t = `prose`,
  fill: n = `currentColor`,
  height: r,
  preserveAspectRatio: i,
  size: a,
  stroke: o,
  strokeLinecap: s,
  strokeLinejoin: c,
  strokeWidth: l,
  viewBox: u,
  width: d,
}) {
  let f = zn(jn((0, pf.useContext)(B), t));
  return (0, mf.jsx)(rf, {
    svg: (0, mf.jsx)(`svg`, {
      "data-d-component": `svg`,
      fill: n,
      height: r ?? a,
      preserveAspectRatio: i,
      stroke: o,
      strokeLinecap: s,
      strokeLinejoin: c,
      strokeWidth: l,
      style: { color: f },
      viewBox: u,
      width: d ?? a,
      xmlns: `http://www.w3.org/2000/svg`,
      children: e,
    }),
  });
}
var pf, mf;
function hf() {
  return (hf = e(() => {
    (V(), (pf = f()), W(), df(), (mf = p()), (ff.childHandling = `opaque`));
  }))();
}
var gf, _f, vf, yf, bf, xf, Sf;
function Cf() {
  return (Cf = e(() => {
    ((gf = `_TableFrame_1jx4x_1`),
      (_f = `_Table_1jx4x_1`),
      (vf = `_RowLabelCell_1jx4x_223`),
      (yf = `_RowLabelContent_1jx4x_227`),
      (bf = `_RowLabelText_1jx4x_235`),
      (xf = `_EmptyCell_1jx4x_242`),
      (Sf = {
        TableFrame: gf,
        Table: _f,
        RowLabelCell: vf,
        RowLabelContent: yf,
        RowLabelText: bf,
        EmptyCell: xf,
      }));
  }))();
}
function wf(e) {
  let t = Number(e ?? 1);
  return Number.isFinite(t) && t > 0 ? t : 1;
}
function Tf({
  columnSizing: e = `auto`,
  columns: t = [],
  children: n,
  dividers: r = !0,
  emptyLabel: i = `No rows`,
  rows: a = [],
  stickyHeader: o = !1,
}) {
  let s = a,
    c = Pf.Children.count(n) > 0;
  return (0, X.jsx)(`div`, {
    className: Sf.TableFrame,
    "data-d-column-sizing": e,
    "data-d-component": `table`,
    children: (0, X.jsx)(`table`, {
      className: Sf.Table,
      "data-d-column-sizing": e,
      "data-d-dividers": r ? `` : void 0,
      "data-d-sticky-header": o ? `` : void 0,
      style: { tableLayout: e === `equal` ? `fixed` : `auto` },
      children: c
        ? Mf(n)
        : (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(`thead`, {
                children: (0, X.jsx)(`tr`, {
                  children: t.map((e) =>
                    (0, X.jsx)(
                      `th`,
                      {
                        "data-d-align": e.align,
                        "data-d-component": `table-cell`,
                        "data-d-has-width": e.width == null ? void 0 : ``,
                        scope: `col`,
                        style: { width: e.width },
                        children: e.label,
                      },
                      e.key,
                    ),
                  ),
                }),
              }),
              (0, X.jsx)(`tbody`, {
                children:
                  s.length === 0
                    ? (0, X.jsx)(`tr`, {
                        children: (0, X.jsx)(`td`, {
                          className: Sf.EmptyCell,
                          colSpan: t.length || 1,
                          children: i,
                        }),
                      })
                    : s.map((e, n) =>
                        (0, X.jsx)(
                          `tr`,
                          {
                            children: t.map((t) => {
                              let n = Af(e[t.key]);
                              return (0, X.jsx)(
                                `td`,
                                {
                                  "data-d-align": t.align,
                                  "data-d-break-long-token": jf(n)
                                    ? ``
                                    : void 0,
                                  "data-d-component": `table-cell`,
                                  children: n,
                                },
                                t.key,
                              );
                            }),
                          },
                          n,
                        ),
                      ),
              }),
            ],
          }),
    }),
  });
}
function Ef({ children: e, header: t = !1, rowDivider: n }) {
  let r = (0, Pf.useContext)(B);
  return (0, X.jsx)(t ? `thead` : `tbody`, {
    "data-d-component": `table-section`,
    "data-d-row-divider": n == null ? void 0 : ``,
    style:
      n == null ? void 0 : _({ "table-section-row-divider": Nn(r, n).border }),
    children: e,
  });
}
function Df({ children: e, header: t = !1, label: n, labelColSpan: r }) {
  let i = (0, Pf.useContext)(Ff),
    a = t || i,
    o = (0, X.jsx)(Ff.Provider, {
      value: a,
      children: (0, X.jsx)(`tr`, {
        className: Sf.Row,
        "data-d-component": `table-row`,
        children: e,
      }),
    });
  if (!n) return o;
  let s = r ?? kf(e);
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(`tr`, {
        className: Sf.Row,
        "data-d-component": `table-row-label`,
        children: (0, X.jsx)(`td`, {
          className: Sf.RowLabelCell,
          colSpan: s,
          children: (0, X.jsx)(`div`, {
            className: Sf.RowLabelContent,
            children: (0, X.jsx)(`span`, {
              className: Sf.RowLabelText,
              children: n,
            }),
          }),
        }),
      }),
      o,
    ],
  });
}
function Of({
  align: e,
  children: t,
  colSpan: n,
  header: r = !1,
  padding: i,
  rowSpan: a,
  vAlign: o = `start`,
  width: s,
}) {
  let c = (0, Pf.useContext)(Ff),
    l = r || c,
    u = l ? `th` : `td`,
    d = !l && jf(t);
  return (0, X.jsx)(u, {
    "data-d-align": e,
    "data-d-break-long-token": d ? `` : void 0,
    "data-d-component": `table-cell`,
    "data-d-has-width": s == null ? void 0 : ``,
    "data-d-valign": o,
    colSpan: n,
    rowSpan: a,
    scope: l ? `col` : void 0,
    style: { ...In(i), width: s },
    children: t,
  });
}
function kf(e) {
  let t = 0;
  for (let n of Pf.Children.toArray(e)) {
    let e = st(n);
    (0, Pf.isValidElement)(e) && e.type === Of && (t += wf(e.props.colSpan));
  }
  return Math.max(t, 1);
}
function Af(e) {
  return e == null
    ? ``
    : typeof e == `boolean`
      ? e
        ? `Yes`
        : `No`
      : String(e);
}
function jf(e) {
  for (let t of Pf.Children.toArray(e))
    if (
      ((typeof t == `string` || typeof t == `number`) && If.test(String(t))) ||
      ((0, Pf.isValidElement)(t) && jf(t.props.children))
    )
      return !0;
  return !1;
}
function Mf(e) {
  let t = Pf.Children.toArray(e);
  if (t.some(Nf)) {
    let e = [],
      n = [],
      r = () => {
        n.length !== 0 &&
          (e.push(
            (0, X.jsx)(`tbody`, { children: n }, `loose-rows-${e.length}`),
          ),
          (n = []));
      };
    return (
      t.forEach((t) => {
        if (Nf(t)) {
          (r(), e.push(t));
          return;
        }
        n.push(t);
      }),
      r(),
      e
    );
  }
  return (0, X.jsx)(`tbody`, { children: e });
}
function Nf(e) {
  return st(e)?.type === Ef;
}
var Pf, X, Ff, If;
function Lf() {
  return (Lf = e(() => {
    (V(),
      g(),
      (Pf = f()),
      W(),
      Cf(),
      (X = p()),
      (Ff = (0, Pf.createContext)(!1)),
      (If = /\S{25,}/u));
  }))();
}
var Rf, zf, Bf, Vf, Hf, Uf, Wf, Gf, Kf, qf, Jf, Yf;
function Xf() {
  return (Xf = e(() => {
    ((Rf = `_YouTubeEmbed_k9xbh_1`),
      (zf = `_Iframe_k9xbh_6`),
      (Bf = `_EnhancedYouTubeEmbed_k9xbh_7`),
      (Vf = `_Player_k9xbh_8`),
      (Hf = `_Preview_k9xbh_10`),
      (Uf = `_Thumbnail_k9xbh_11`),
      (Wf = `_Loading_k9xbh_12`),
      (Gf = `_ProviderBadge_k9xbh_40`),
      (Kf = `_ProviderIcon_k9xbh_71`),
      (qf = `_Duration_k9xbh_79`),
      (Jf = `_DurationLoading_k9xbh_95`),
      (Yf = {
        YouTubeEmbed: Rf,
        Iframe: zf,
        EnhancedYouTubeEmbed: Bf,
        Player: Vf,
        Preview: Hf,
        Thumbnail: Uf,
        Loading: Wf,
        ProviderBadge: Gf,
        ProviderIcon: Kf,
        Duration: qf,
        DurationLoading: Jf,
        "duration-shimmer": `_duration-shimmer_k9xbh_133`,
      }));
  }))();
}
function Zf(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `Player` in e &&
    typeof e.Player == `function`
  );
}
function Qf(e) {
  let t = window;
  return Zf(t.YT)
    ? Promise.resolve(t.YT)
    : ep ||
        ((ep = new Promise((n, r) => {
          let i = document.querySelector(`script[src="${$f}"]`),
            a = i ?? document.createElement(`script`),
            o = t.onYouTubeIframeAPIReady,
            s = () => {
              (window.clearTimeout(u),
                a.removeEventListener(`error`, c),
                t.onYouTubeIframeAPIReady === l &&
                  (t.onYouTubeIframeAPIReady = o));
            },
            c = () => {
              (s(),
                i || a.remove(),
                r(Error(`YouTube IFrame Player API could not load`)));
            },
            l = () => {
              try {
                o?.();
              } finally {
                Zf(t.YT) && (s(), n(t.YT));
              }
            },
            u = window.setTimeout(c, 15e3);
          ((t.onYouTubeIframeAPIReady = l),
            a.addEventListener(`error`, c, { once: !0 }),
            i ||
              ((a.src = $f),
              (a.async = !0),
              e && (a.nonce = e),
              document.head.appendChild(a)));
        }).catch((e) => {
          throw ((ep = void 0), e);
        })),
        ep);
}
var $f, ep;
function tp() {
  return (tp = e(() => {
    $f = `https://www.youtube.com/iframe_api`;
  }))();
}
function np({
  aspectRatio: e = `16 / 9`,
  hoverToPlay: t = !1,
  maxWidth: n = `100%`,
  onHover: r,
  onPlayerError: i,
  scriptNonce: a,
  showDurationBadge: o = !1,
  showThumbnail: s = !1,
  title: c = `YouTube video player`,
  videoId: l,
  width: u = `100%`,
}) {
  let d = (0, ip.useContext)(Et),
    [f, p] = (0, ip.useState)(null);
  return typeof l != `string` || !/^[A-Za-z0-9_-]{11}$/.test(l)
    ? null
    : (0, Z.jsx)(`div`, {
        className: Yf.YouTubeEmbed,
        "data-d-component": `youtube`,
        style: { aspectRatio: e, maxWidth: n, width: u },
        children: d
          ? (0, Z.jsx)(`div`, {
              "aria-label": c,
              role: `img`,
              style: {
                alignItems: `center`,
                backgroundColor: `var(--color-surface-secondary)`,
                color: `var(--color-text-secondary)`,
                display: `flex`,
                height: `100%`,
                justifyContent: `center`,
                width: `100%`,
              },
              children: (0, Z.jsx)(`span`, {
                "aria-hidden": `true`,
                style: { fontSize: `2.5rem` },
                children: `▶`,
              }),
            })
          : s || o || t || r || i
            ? (0, Z.jsx)(
                rp,
                {
                  hoverToPlay: t,
                  onHover: r,
                  onPlayerError: i,
                  scriptNonce: a,
                  showDurationBadge: o,
                  showThumbnail: s,
                  title: c,
                  videoId: l,
                },
                `${l}:${s}:${o}:${t}`,
              )
            : (0, Z.jsx)(`iframe`, {
                className: Yf.Iframe,
                "data-loaded": f === l ? `` : void 0,
                onLoad: () => p(l),
                allow: `accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share`,
                allowFullScreen: !0,
                referrerPolicy: `strict-origin-when-cross-origin`,
                src: `https://www.youtube.com/embed/${l}`,
                title: c,
              }),
      });
}
function rp({
  hoverToPlay: e,
  onHover: t,
  onPlayerError: n,
  scriptNonce: r,
  showDurationBadge: i,
  showThumbnail: a,
  title: o,
  videoId: s,
}) {
  let [c, l] = (0, ip.useState)(
    () =>
      typeof window < `u` &&
      (!window.matchMedia(`(hover: hover) and (pointer: fine)`).matches ||
        (navigator.platform === `MacIntel` && navigator.maxTouchPoints > 1)),
  );
  (0, ip.useEffect)(() => {
    let e = window.matchMedia(`(hover: hover) and (pointer: fine)`),
      t = () => {
        l(
          !e.matches ||
            (navigator.platform === `MacIntel` && navigator.maxTouchPoints > 1),
        );
      };
    return (
      t(),
      e.addEventListener(`change`, t),
      () => e.removeEventListener(`change`, t)
    );
  }, []);
  let u = e && !c,
    d = a || e,
    f = (0, ip.useRef)(null),
    p = (0, ip.useRef)(null),
    m = (0, ip.useRef)(!1),
    [h, g] = (0, ip.useState)(!1),
    [_, v] = (0, ip.useState)(!0),
    [y, x] = (0, ip.useState)(null),
    [S, C] = (0, ip.useState)(`maxresdefault`),
    [w, T] = (0, ip.useState)(!1),
    E = b(() => n?.()),
    D = b((e) => {
      ((e.title = o),
        d && (e.tabIndex = -1),
        (e.referrerPolicy = `strict-origin-when-cross-origin`));
    }),
    O = b(() => {
      ((m.current = !1), p.current?.pauseVideo(), g(!1));
    });
  ((0, ip.useEffect)(() => {
    let e = f.current;
    if (!e) return;
    g(!1);
    let t = !1,
      n = !1,
      a,
      o,
      c,
      l = !1,
      d = () => {
        (window.clearInterval(o), window.clearTimeout(c));
      },
      h = (e) => {
        if (!i) return !0;
        let t = e.getDuration();
        return !Number.isFinite(t) || t <= 0 ? !1 : (x(Math.round(t)), d(), !0);
      },
      _ = document.createElement(`iframe`),
      y = new URLSearchParams({
        autoplay: `0`,
        controls: u ? `0` : `1`,
        enablejsapi: `1`,
        playsinline: `1`,
        origin: window.location.origin,
      });
    (u && y.set(`mute`, `1`),
      (_.src = `https://www.youtube.com/embed/${s}?${y}`),
      (_.allow = `accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share`),
      (_.allowFullscreen = !0),
      D(_),
      e.appendChild(_),
      Qf(r)
        .then((e) => {
          t ||
            (i &&
              (c = window.setTimeout(() => {
                ((l = !0), d(), v(!1));
              }, 1e4)),
            (a = new e.Player(_, {
              videoId: s,
              width: `100%`,
              height: `100%`,
              playerVars: {
                autoplay: 0,
                controls: +!u,
                playsinline: 1,
                origin: window.location.origin,
              },
              events: {
                onReady: ({ target: e }) => {
                  t ||
                    n ||
                    p.current ||
                    ((p.current = e),
                    u && e.mute(),
                    !h(e) &&
                      !l &&
                      (o = window.setInterval(() => {
                        h(e);
                      }, 250)),
                    u && m.current && e.playVideo());
                },
                onStateChange: ({ target: e, data: r }) => {
                  t ||
                    n ||
                    (h(e),
                    u &&
                      (r === 1 && !m.current && e.pauseVideo(),
                      g(r === 1 && m.current)));
                },
                onError: () => {
                  t || n || ((n = !0), d(), v(!1), u && O(), E());
                },
                onAutoplayBlocked: () => {
                  !t && u && O();
                },
              },
            })),
            D(a.getIframe()));
        })
        .catch(() => {
          t || (d(), v(!1));
        }));
    let b = () => {
      document.visibilityState === `hidden` && O();
    };
    return (
      u &&
        (document.addEventListener(`visibilitychange`, b),
        window.addEventListener(`blur`, O)),
      () => {
        ((t = !0),
          d(),
          document.removeEventListener(`visibilitychange`, b),
          window.removeEventListener(`blur`, O),
          (m.current = !1),
          (p.current = null),
          a?.destroy(),
          e.replaceChildren());
      }
    );
  }, [u, O, D, E, r, i, s]),
    (0, ip.useEffect)(() => {
      let e = f.current?.querySelector(`iframe`);
      e && (e.title = o);
    }, [o]));
  let k = (e) => {
      let t = e.currentTarget;
      if (
        e.type === `error` ||
        (t.naturalWidth === 120 && t.naturalHeight === 90)
      ) {
        if (S === `maxresdefault`) {
          C(`hqdefault`);
          return;
        }
        C(null);
      }
      T(!0);
    },
    A =
      y === null
        ? null
        : `${Math.floor(y / 60)}:${String(y % 60).padStart(2, `0`)}`;
  return (0, Z.jsxs)(`div`, {
    className: Yf.EnhancedYouTubeEmbed,
    "aria-label": d ? o : void 0,
    role: d ? `img` : void 0,
    "data-d-click-through": d ? `` : void 0,
    "data-d-compact": c ? `` : void 0,
    onClickCapture: u ? O : void 0,
    onPointerEnter:
      u || t
        ? (e) => {
            e.pointerType !== `touch` &&
              (t?.(),
              u &&
                ((m.current = !0), p.current?.mute(), p.current?.playVideo()));
          }
        : void 0,
    onPointerLeave: u ? O : void 0,
    children: [
      (0, Z.jsx)(`div`, {
        "aria-hidden": d || void 0,
        className: Yf.Player,
        ref: f,
      }),
      a &&
        (0, Z.jsxs)(`div`, {
          "aria-hidden": !0,
          className: Yf.Preview,
          hidden: h,
          children: [
            S &&
              (0, Z.jsx)(`img`, {
                alt: ``,
                className: Yf.Thumbnail,
                draggable: !1,
                onError: k,
                onLoad: k,
                referrerPolicy: `no-referrer`,
                src: `https://img.youtube.com/vi/${s}/${S}.jpg`,
              }),
            !c &&
              !w &&
              (0, Z.jsx)(`div`, {
                className: Yf.Loading,
                children: (0, Z.jsx)(Wc, {
                  width: `100%`,
                  height: `100%`,
                  duration: 1e3,
                }),
              }),
          ],
        }),
      i &&
        (0, Z.jsx)(`div`, {
          "aria-hidden": !0,
          className: Yf.ProviderBadge,
          hidden: h,
          children: (0, Z.jsxs)(er, {
            color: `secondary`,
            variant: `solid`,
            size: c ? `sm` : `lg`,
            children: [
              (0, Z.jsx)(Se, { className: Yf.ProviderIcon }),
              (0, Z.jsx)(`span`, {
                className: Yf.Duration,
                children: A
                  ? (0, Z.jsx)(`span`, { children: A })
                  : _
                    ? (0, Z.jsx)(`span`, { className: Yf.DurationLoading })
                    : null,
              }),
            ],
          }),
        }),
    ],
  });
}
var ip, Z;
function ap() {
  return (ap = e(() => {
    (V(), x(), Ge(), (ip = f()), ir(), Kc(), Xf(), tp(), (Z = p()));
  }))();
}
var op, sp;
function cp() {
  return (cp = e(() => {
    (vn(),
      ir(),
      yr(),
      no(),
      vo(),
      Vr(),
      Oo(),
      as(),
      ms(),
      Ds(),
      Ns(),
      Wr(),
      ti(),
      Bs(),
      mi(),
      Ys(),
      ac(),
      cc(),
      Di(),
      Tc(),
      Mi(),
      cl(),
      Ui(),
      Xi(),
      ml(),
      zl(),
      Kl(),
      Kc(),
      eu(),
      xu(),
      wu(),
      ku(),
      zu(),
      qu(),
      rl(),
      Xu(),
      rd(),
      $i(),
      Sd(),
      oa(),
      kd(),
      Id(),
      ka(),
      Hd(),
      hf(),
      Lf(),
      ci(),
      Na(),
      Ba(),
      fo(),
      ap(),
      Rr(),
      Ja(),
      (op = {
        animate: fn,
        "animate-group": pn,
        "animate-item": mn,
        badge: er,
        blockquote: _r,
        bold: li,
        box: $a,
        button: go,
        card: So,
        carousel: Ro,
        "carousel-item": zo,
        "carousel-media-item": Bo,
        caption: zr,
        checkbox: ds,
        code: js,
        col: Hr,
        "date-picker": Xr,
        divider: Ls,
        favicon: Ks,
        flow: ec,
        "flow-item": tc,
        form: oc,
        grid: Si,
        "grid-item": Ci,
        "html-view": hc,
        icon: Oi,
        image: il,
        input: Bi,
        label: qi,
        link: ul,
        list: wl,
        "list-item": Tl,
        loading: Ul,
        "loading-indicator": Zl,
        lottie: gu,
        italic: ui,
        markdown: Su,
        math: Du,
        popover: Pu,
        "popover-content": Iu,
        "popover-trigger": Fu,
        "pulse-indicator": Wu,
        pressable: Zc,
        radio: Ju,
        "radio-group": ed,
        row: Zi,
        "search-image": ud,
        select: ra,
        "segmented-control": Ed,
        "shimmer-text": Pd,
        slider: _a,
        spacer: Bd,
        strikethrough: di,
        svg: ff,
        table: Tf,
        "table-cell": Of,
        "table-row": Df,
        "table-section": Ef,
        text: ai,
        textarea: Aa,
        title: La,
        tooltip: ao,
        transition: hn,
        underline: fi,
      }),
      (sp = { ...op, celebration: Ss, "loading-block": Wc, youtube: np }));
  }))();
}
var Q, lp, up, dp, fp, pp, mp, hp, gp, _p, vp, yp, bp, xp, Sp;
function Cp() {
  return (Cp = e(() => {
    ((Q = f()),
      M(),
      (lp = 40),
      (up = 1.5),
      (dp = 112),
      (fp = 1.35),
      (pp = 8),
      (mp = 24),
      (hp = 0.72),
      (gp = 120),
      (_p = 0.05),
      (vp = 9),
      (yp = (e) =>
        Number.isFinite(e.timeStamp) && e.timeStamp > 0
          ? e.timeStamp
          : Date.now()),
      (bp = (e, t) => {
        if (t == null) return e[0];
        for (let n = 0; n < e.length; n += 1) {
          let r = e[n];
          if (r?.identifier === t) return r;
        }
      }),
      (xp = (e, t) => {
        if (!e) return null;
        let n = t.x - e.x,
          r = t.y - e.y,
          i = Math.abs(n);
        return i < lp || i < Math.abs(r) * up ? null : n < 0 ? 1 : -1;
      }),
      (Sp = ({
        captureAllDrags: e = !1,
        disabled: t,
        enabled: n,
        interactive: r = !1,
        onDragEnd: i,
        onDragMove: a,
        onDragStart: o,
        onSwipe: s,
        target: c = `control`,
        targetRef: l,
      }) => {
        let u = (0, Q.useRef)(null),
          d = (0, Q.useRef)(null),
          f = (0, Q.useRef)(null),
          p = (0, Q.useRef)(0),
          m = P(t),
          h = P(i),
          g = P(a),
          _ = P(o),
          v = P(s),
          y = (0, Q.useCallback)(() => Date.now() - p.current < 350, []),
          b = (0, Q.useCallback)(
            (e, t) => {
              let n = xp(e, t);
              n && (y() || ((p.current = Date.now()), v.current(n)));
            },
            [v, y],
          ),
          x = (0, Q.useCallback)(
            (e) => {
              let t = u.current;
              if (!t) return null;
              if (
                ((u.current = null),
                t.axis === `horizontal` && h.current?.(),
                t.source === `pointer` &&
                  t.captured &&
                  t.pointerId != null &&
                  e instanceof HTMLElement &&
                  typeof e.releasePointerCapture == `function`)
              )
                try {
                  (typeof e.hasPointerCapture != `function` ||
                    e.hasPointerCapture(t.pointerId)) &&
                    e.releasePointerCapture(t.pointerId);
                } catch {}
              return t;
            },
            [h],
          ),
          S = (0, Q.useCallback)(
            (t, n, r) => {
              let i = u.current;
              if (!i || i.axis === `vertical`) return;
              (i.samples.push({ point: t, time: n }),
                (i.samples = i.samples.filter((e) => n - e.time <= gp)));
              let a = t.x - i.start.x,
                o = t.y - i.start.y,
                s = Math.abs(a),
                c = Math.abs(o);
              if (i.axis === `pending`) {
                if (s < pp && c < pp) return;
                if (!e && s < c * fp) {
                  i.axis = `vertical`;
                  return;
                }
                if (
                  ((i.axis = `horizontal`),
                  _.current?.(),
                  i.source === `pointer` &&
                    i.pointerId != null &&
                    r instanceof HTMLElement &&
                    typeof r.setPointerCapture == `function`)
                )
                  try {
                    (r.setPointerCapture(i.pointerId), (i.captured = !0));
                  } catch {}
              }
              g.current?.({
                x: a,
                progress: Math.min(s / dp, 1),
                rotation: Math.max(-9, Math.min(vp, a * _p)),
                direction: a < 0 ? `left` : `right`,
              });
            },
            [e, g, _],
          ),
          C = (0, Q.useCallback)(
            (e, t, n) => {
              S(e, t, n);
              let r = u.current;
              if (!r) return;
              let i = e.x - r.start.x,
                a = Math.abs(i),
                o = r.samples[0],
                s = r.samples[r.samples.length - 1],
                c = o && s ? s.time - o.time : 0,
                l = c > 0 && o && s ? (s.point.x - o.point.x) / c : 0,
                d = l !== 0 && Math.sign(l) === Math.sign(i);
              if (
                !(
                  r.axis === `horizontal` &&
                  (a >= dp || (a >= mp && Math.abs(l) >= hp && d))
                ) ||
                y()
              ) {
                x(n);
                return;
              }
              p.current = Date.now();
              try {
                v.current(i < 0 ? 1 : -1);
              } finally {
                x(n);
              }
            },
            [v, x, S, y],
          ),
          w = (0, Q.useCallback)(
            (e) => {
              if (!(m.current || e.isPrimary === !1 || e.button > 0)) {
                if (r) {
                  if (u.current || y()) return;
                  let t = { x: e.clientX, y: e.clientY };
                  u.current = {
                    axis: `pending`,
                    captured: !1,
                    pointerId: e.pointerId,
                    samples: [{ point: t, time: yp(e) }],
                    source: `pointer`,
                    start: t,
                  };
                  return;
                }
                d.current = { x: e.clientX, y: e.clientY };
              }
            },
            [r, m, y],
          ),
          T = (0, Q.useCallback)(
            (e) => {
              let t = u.current;
              !m.current &&
                r &&
                t &&
                t.source === `pointer` &&
                t.pointerId === e.pointerId &&
                S({ x: e.clientX, y: e.clientY }, yp(e), e.currentTarget);
            },
            [r, m, S],
          ),
          E = (0, Q.useCallback)(
            (e) => {
              if (r) {
                let t = u.current;
                if (
                  !t ||
                  t.source !== `pointer` ||
                  t.pointerId !== e.pointerId ||
                  (e.type === `lostpointercapture` &&
                    e.target !== e.currentTarget)
                )
                  return;
                x(e.currentTarget);
                return;
              }
              d.current = null;
            },
            [r, x],
          ),
          D = (0, Q.useCallback)(
            (e) => {
              if (m.current) return;
              if (r) {
                let t = u.current;
                if (!t || t.source !== `pointer` || t.pointerId !== e.pointerId)
                  return;
                C({ x: e.clientX, y: e.clientY }, yp(e), e.currentTarget);
                return;
              }
              let t = d.current;
              ((d.current = null), b(t, { x: e.clientX, y: e.clientY }));
            },
            [C, b, r, m],
          ),
          O = (0, Q.useCallback)(
            (t, n) => {
              if (m.current) return;
              if (t.length !== 1) {
                r &&
                  (e || u.current?.source === `touch`) &&
                  x(n?.currentTarget);
                return;
              }
              let i = t[0];
              if (i) {
                if (r) {
                  if (u.current || y()) return;
                  let e = { x: i.clientX, y: i.clientY };
                  u.current = {
                    axis: `pending`,
                    captured: !1,
                    samples: [{ point: e, time: n ? yp(n) : Date.now() }],
                    source: `touch`,
                    start: e,
                    touchIdentifier: i.identifier,
                  };
                  return;
                }
                f.current = { x: i.clientX, y: i.clientY };
              }
            },
            [e, r, m, x, y],
          ),
          k = (0, Q.useCallback)(
            (e) => {
              let t = u.current;
              if (m.current || !r || !t || t.source !== `touch`) return;
              if (e.touches.length !== 1) {
                x(e.currentTarget);
                return;
              }
              let n = bp(e.touches, t.touchIdentifier);
              n &&
                (S({ x: n.clientX, y: n.clientY }, yp(e), e.currentTarget),
                u.current?.axis === `horizontal` &&
                  e.cancelable &&
                  e.preventDefault());
            },
            [r, m, x, S],
          ),
          A = (0, Q.useCallback)(
            (e) => {
              if (r) {
                u.current?.source === `touch` && x(e.currentTarget);
                return;
              }
              f.current = null;
            },
            [r, x],
          ),
          j = (0, Q.useCallback)(
            (e, t) => {
              if (m.current) return;
              if (r) {
                let n = u.current;
                if (!n || n.source !== `touch`) return;
                let r = bp(e, n.touchIdentifier);
                if (!r) return;
                C(
                  { x: r.clientX, y: r.clientY },
                  t ? yp(t) : Date.now(),
                  t?.currentTarget,
                );
                return;
              }
              let n = e[0];
              if (!n) return;
              let i = f.current;
              ((f.current = null), b(i, { x: n.clientX, y: n.clientY }));
            },
            [C, b, r, m],
          );
        return (
          (0, Q.useEffect)(() => {
            t && (x(l.current), (d.current = null), (f.current = null));
          }, [t, x, l]),
          (0, Q.useEffect)(() => {
            if (!n) return;
            let e = l.current,
              t = c === `next-sibling` ? e?.nextElementSibling : e;
            if (!(t instanceof HTMLElement)) return;
            let i = (e) => {
                O(e.touches, e);
              },
              a = (e) => {
                j(e.changedTouches, e);
              },
              o = (e) => {
                y() &&
                  (e.preventDefault(),
                  e.stopPropagation(),
                  e.stopImmediatePropagation());
              };
            return (
              t.addEventListener(`pointerdown`, w, { passive: !0 }),
              r &&
                (t.addEventListener(`pointermove`, T, { passive: !0 }),
                t.addEventListener(`lostpointercapture`, E, { passive: !0 }),
                window.addEventListener(`pointerup`, D, { passive: !0 }),
                window.addEventListener(`pointercancel`, E, { passive: !0 })),
              t.addEventListener(`pointercancel`, E, { passive: !0 }),
              t.addEventListener(`pointerup`, D, { passive: !0 }),
              t.addEventListener(`touchstart`, i, { passive: !0 }),
              r && t.addEventListener(`touchmove`, k, { passive: !1 }),
              t.addEventListener(`touchcancel`, A, { passive: !0 }),
              t.addEventListener(`touchend`, a, { passive: !0 }),
              t.addEventListener(`click`, o, !0),
              () => {
                (r &&
                  (x(t),
                  t.removeEventListener(`pointermove`, T),
                  t.removeEventListener(`lostpointercapture`, E),
                  window.removeEventListener(`pointerup`, D),
                  window.removeEventListener(`pointercancel`, E),
                  t.removeEventListener(`touchmove`, k)),
                  t.removeEventListener(`pointerdown`, w),
                  t.removeEventListener(`pointercancel`, E),
                  t.removeEventListener(`pointerup`, D),
                  t.removeEventListener(`touchstart`, i),
                  t.removeEventListener(`touchcancel`, A),
                  t.removeEventListener(`touchend`, a),
                  t.removeEventListener(`click`, o, !0));
              }
            );
          }, [n, E, D, T, w, A, j, k, O, r, x, c, l, y]),
          { wasRecentlyHandled: y }
        );
      }));
  }))();
}
var wp, Tp, Ep, Dp, Op, kp, Ap, jp, Mp, Np, Pp;
function Fp() {
  return (Fp = e(() => {
    ((wp = `_Stack_1y22o_1`),
      (Tp = `_Active_1y22o_17`),
      (Ep = `_Upcoming_1y22o_18`),
      (Dp = `_Outgoing_1y22o_19`),
      (Op = `_Flipper_1y22o_73`),
      (kp = `_Front_1y22o_83`),
      (Ap = `_Back_1y22o_84`),
      (jp = `_Hint_1y22o_103`),
      (Mp = `_Feedback_1y22o_112`),
      (Np = `_dismiss_1y22o_281`),
      (Pp = {
        Stack: wp,
        Active: Tp,
        Upcoming: Ep,
        Outgoing: Dp,
        Flipper: Op,
        Front: kp,
        Back: Ap,
        Hint: jp,
        Feedback: Mp,
        dismiss: Np,
        "card-rise": `_card-rise_1y22o_281`,
        "card-return": `_card-return_1y22o_281`,
        "card-return-opacity": `_card-return-opacity_1y22o_281`,
        "card-return-behind": `_card-return-behind_1y22o_281`,
        "shuffle-in": `_shuffle-in_1y22o_281`,
        "shuffle-out": `_shuffle-out_1y22o_281`,
      }));
  }))();
}
function Ip({
  activeKey: e,
  ariaLabel: t,
  backFace: n,
  children: r,
  disabled: i = !1,
  dismissDirection: a,
  flipped: o = !1,
  hint: s,
  isMobile: c = !1,
  onInteractionChange: l,
  onSwipeLeft: u,
  onSwipeRight: d,
  reducedMotion: f = !1,
  restoreDirection: p,
  shuffleKey: m,
  swipeLeftColor: h = `#ee7c37`,
  swipeRightColor: g = `#53b559`,
}) {
  let _ = $.Children.toArray(r),
    v = (0, $.useContext)(B),
    y = (0, $.useRef)(null),
    b = (0, $.useRef)(null),
    x = (0, $.useRef)(null),
    S = (0, $.useRef)(!1),
    C = (0, $.useRef)(0),
    w = (0, $.useRef)(null),
    T = (0, $.useRef)(m),
    E = (0, $.useRef)({ activeKey: e, flipped: o }),
    D = (0, $.useRef)(null),
    O = (0, $.useRef)(null),
    k = (0, $.useRef)({ drag: !1, motion: !1, flip: !1 }),
    [A, j] = (0, $.useState)(null),
    M = A?.kind === `outgoing` ? A : null,
    [N, F] = (0, $.useState)(!1),
    ee = P(l),
    te = pt(),
    I = (0, $.useCallback)(
      (e, t) => {
        if (k.current[e] === t) return;
        let n = Object.values(k.current).some(Boolean);
        ((k.current[e] = t), e === `flip` && F(t));
        let r = Object.values(k.current).some(Boolean);
        n !== r && b.current && ee.current?.(r);
      },
      [ee],
    ),
    L = (0, $.useCallback)(() => {
      ((x.current = null),
        b.current?.removeAttribute(`data-d-dragging`),
        b.current?.removeAttribute(`data-d-swipe-direction`),
        b.current?.style.removeProperty(`--swipe-progress`),
        y.current?.style.removeProperty(`transform`));
    }, []);
  ((0, $.useLayoutEffect)(() => {
    let t = w.current,
      r = T.current;
    if (
      ((T.current = m),
      (w.current = { key: e, front: _[0], backFace: n, flipped: o, hint: s }),
      !t || t.key === e)
    )
      return;
    D.current !== null && clearTimeout(D.current);
    let i = f || Bp(),
      c = m !== void 0 && r !== void 0 && m !== r && _.length > 1,
      l = c ? `shuffle` : a;
    if ((p || l) && !i) {
      let e = ((p ?? l) === `left` ? -1 : 1) * (zp(b.current) ? -1 : 1);
      (p
        ? j({ kind: `restoring`, exitSign: e })
        : l &&
          j({
            ...t,
            kind: `outgoing`,
            direction: l,
            exitSign: e,
            x: x.current?.x ?? 0,
            rotation: x.current?.rotation ?? 0,
            progress: x.current?.progress ?? 0,
          }),
        I(`motion`, !0),
        (D.current = setTimeout(
          () => {
            ((D.current = null), (S.current = !1), j(null), I(`motion`, !1));
          },
          c || p ? Up : Hp,
        )));
    } else (j(null), (S.current = !1), I(`motion`, !1));
    (I(`drag`, !1), L());
  }, [e, n, _, a, o, s, f, p, m, L, I]),
    (0, $.useLayoutEffect)(() => {
      let t = E.current;
      if (
        ((E.current = { activeKey: e, flipped: o }),
        t.activeKey !== e || t.flipped !== o || f)
      ) {
        if (
          (O.current !== null && clearTimeout(O.current),
          t.activeKey !== e || f || Bp())
        ) {
          I(`flip`, !1);
          return;
        }
        (I(`flip`, !0),
          (O.current = setTimeout(() => {
            ((O.current = null), I(`flip`, !1));
          }, 300)));
      }
    }, [e, o, f, I]),
    (0, $.useEffect)(
      () => () => {
        (D.current !== null && clearTimeout(D.current),
          O.current !== null && clearTimeout(O.current));
      },
      [],
    ),
    (0, $.useEffect)(() => {
      let e = y.current;
      if (!e || i) return;
      let t = (e) => {
        e.cancelable && x.current && e.preventDefault();
      };
      return (
        e.addEventListener(`touchmove`, t, { passive: !1 }),
        () => e.removeEventListener(`touchmove`, t)
      );
    }, [i]));
  let ne = {
      disabled: i || A !== null || N,
      enabled: !!(u || d),
      interactive: !0,
      targetRef: y,
      onDragStart: () => {
        S.current ||
          (b.current?.setAttribute(`data-d-dragging`, ``), I(`drag`, !0));
      },
      onDragMove: (e) => {
        if (S.current) return;
        x.current = e;
        let t = zp(b.current)
          ? e.direction === `left`
            ? `right`
            : `left`
          : e.direction;
        if (
          (b.current?.setAttribute(`data-d-swipe-direction`, t),
          b.current?.style.setProperty(`--swipe-progress`, String(e.progress)),
          y.current)
        ) {
          let t = f || Bp() ? 0 : e.rotation;
          y.current.style.transform = `translateX(${e.x}px) rotate(${t}deg)`;
        }
      },
      onDragEnd: () => {
        ((C.current = Date.now() + 350), !S.current && (L(), I(`drag`, !1)));
      },
      onSwipe: (e) => {
        if (S.current) return;
        let t = zp(b.current) ? e !== 1 : e === 1,
          n = t ? u : d;
        n &&
          ((S.current = !0),
          (D.current = setTimeout(() => {
            ((D.current = null), (S.current = !1), L(), I(`drag`, !1));
          }, Hp)),
          te({ target: `swipe_stack`, value: t ? `left` : `right` }, ft(n)));
      },
    },
    re = (e) => {
      e.detail === 0 ||
        Date.now() >= C.current ||
        (e.preventDefault(), e.stopPropagation());
    },
    R = { key: e, front: _[0], backFace: n, flipped: o, hint: s };
  return (0, Vp.jsxs)(`div`, {
    "aria-label": t,
    className: Pp.Stack,
    "data-d-component": `swipe-stack`,
    "data-d-disabled": i ? `` : void 0,
    "data-d-dismissing": M && M.direction !== `shuffle` ? `` : void 0,
    "data-d-mobile": c ? `` : void 0,
    "data-d-reduced-motion": f ? `` : void 0,
    "data-d-restoring": A?.kind === `restoring` ? `` : void 0,
    "data-d-shuffling": M?.direction === `shuffle` ? `` : void 0,
    onClickCapture: re,
    ref: b,
    role: t ? `group` : void 0,
    style: {
      "--swipe-left-color": Mn(jn(v, h), v),
      "--swipe-right-color": Mn(jn(v, g), v),
      "--swipe-release-progress": M?.progress ?? 0,
      "--swipe-exit-sign": A?.exitSign,
    },
    children: [
      (0, Vp.jsx)(Lp, { options: ne }, e),
      _.slice(1, 3).map((e, t) =>
        (0, Vp.jsx)(
          `div`,
          {
            "aria-hidden": !0,
            className: Pp.Upcoming,
            "data-d-stack-depth": t + 1,
            inert: !0,
            style: { "--stack-depth": t + 1 },
            children: e,
          },
          t,
        ),
      ),
      (0, Vp.jsxs)(`div`, {
        className: Pp.Active,
        inert: i || A !== null,
        ref: y,
        children: [
          (0, Vp.jsx)(Rp, { card: R }, e),
          (0, Vp.jsx)(`div`, { "aria-hidden": !0, className: Pp.Feedback }),
        ],
      }),
      M &&
        (0, Vp.jsxs)(
          `div`,
          {
            "aria-hidden": !0,
            className: Pp.Outgoing,
            "data-d-swipe-direction": M.direction,
            inert: !0,
            style: {
              "--swipe-from-x": `${M.x}px`,
              "--swipe-from-rotation": `${M.rotation}deg`,
            },
            children: [
              (0, Vp.jsx)(Rp, { card: M }),
              (0, Vp.jsx)(`div`, { className: Pp.Feedback }),
            ],
          },
          M.key,
        ),
    ],
  });
}
function Lp({ options: e }) {
  return (Sp(e), null);
}
function Rp({ card: e }) {
  return (0, Vp.jsxs)(`div`, {
    className: Pp.Flipper,
    "data-d-flipped": e.flipped ? `` : void 0,
    children: [
      (0, Vp.jsxs)(`div`, {
        "aria-hidden": e.flipped,
        className: Pp.Front,
        inert: e.flipped,
        children: [
          e.front,
          !e.flipped &&
            e.hint &&
            (0, Vp.jsx)(`div`, { className: Pp.Hint, children: e.hint }),
        ],
      }),
      e.backFace &&
        (0, Vp.jsxs)(`div`, {
          "aria-hidden": !e.flipped,
          className: Pp.Back,
          inert: !e.flipped,
          children: [
            e.backFace,
            e.flipped &&
              e.hint &&
              (0, Vp.jsx)(`div`, { className: Pp.Hint, children: e.hint }),
          ],
        }),
    ],
  });
}
function zp(e) {
  return e !== null && window.getComputedStyle(e).direction === `rtl`;
}
function Bp() {
  return (
    window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches === !0
  );
}
var $, Vp, Hp, Up;
function Wp() {
  return (Wp = e(() => {
    (V(), Cp(), M(), ($ = f()), Fp(), W(), (Vp = p()), (Hp = 240), (Up = 300));
  }))();
}
function Gp({
  children: e,
  includeMath: t = !1,
  fontSize: n,
  lineHeight: r,
  textAlign: i,
}) {
  let a = (0, Kp.jsx)(Ae, {
    breakNewLines: !0,
    includeMath: t,
    disallowedElements: [`a`, `img`],
    unwrapDisallowed: !0,
    skipHtml: !0,
    copyableCodeBlocks: !1,
    children: typeof e == `string` ? e : ``,
  });
  return n === void 0 && r === void 0 && i === void 0
    ? a
    : (0, Kp.jsx)(`div`, {
        style: {
          fontSize: n != null && Number.isFinite(n) && n > 0 ? n : void 0,
          lineHeight:
            r != null && Number.isFinite(r) && r > 0 ? `${r}px` : void 0,
          textAlign: i,
        },
        children: a,
      });
}
var Kp;
function qp() {
  return (qp = e(() => {
    (Ie(), (Kp = p()));
  }))();
}
function Jp(e) {
  let t = (0, Qp.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, em.jsx)(Zp, { children: (0, em.jsx)(Xr, { ...e }) })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Yp(e) {
  let t = (0, Qp.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, em.jsx)(Zp, { children: (0, em.jsx)(Iu, { ...e }) })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Xp(e) {
  let t = (0, Qp.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, em.jsx)(Zp, { children: (0, em.jsx)(ra, { ...e }) })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Zp(e) {
  let t = (0, Qp.c)(3),
    { children: n } = e,
    r = (0, $p.useContext)(B),
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, em.jsx)(fe, { theme: r, children: n })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var Qp, $p, em;
function tm() {
  return (tm = e(() => {
    ((Qp = h()), pe(), cp(), V(), ($p = f()), (em = p()));
  }))();
}
function nm(e) {
  let t = (0, rm.c)(5);
  if (typeof e.videoId != `string` || !/^[A-Za-z0-9_-]{11}$/.test(e.videoId))
    return null;
  let n = `https://www.youtube.com/watch?v=${e.videoId}`,
    r;
  return (
    t[2] !== e.title || t[3] !== n
      ? ((r = (0, im.jsx)(am, { href: n, children: e.title })),
        (t[2] = e.title),
        (t[3] = n),
        (t[4] = r))
      : (r = t[4]),
    r
  );
}
var rm, im, am;
function om() {
  return (om = e(() => {
    ((rm = h()), cp(), (im = p()), sp.youtube, (am = sp.link));
  }))();
}
var sm, cm, lm, um;
function dm() {
  return (dm = e(() => {
    (cp(),
      Wp(),
      qp(),
      tm(),
      om(),
      ({ "html-view": sm, markdown: cm, ...lm } = sp),
      (um = {
        ...lm,
        "date-picker": Jp,
        "popover-content": Yp,
        select: Xp,
        "swipe-stack": Ip,
        "text-only-markdown": Gp,
        youtube: nm,
      }));
  }))();
}
var fm, pm;
function mm() {
  return (mm = e(() => {
    ((fm = `_Renderer_1iy3o_1`), (pm = { Renderer: fm }));
  }))();
}
function hm(e) {
  let t = (0, gm.c)(23),
    n,
    r,
    i,
    a,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]))
    : (({
        className: n,
        errorFallback: i,
        components: r,
        theme: o,
        tooltipComponent: s,
        ...a
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s));
  let c = n == null ? pm.Renderer : `${pm.Renderer} ${n}`,
    l;
  t[7] === r ? (l = t[8]) : ((l = { ...um, ...r }), (t[7] = r), (t[8] = l));
  let u;
  t[9] === i
    ? (u = t[10])
    : ((u = i ?? (0, _m.jsx)(_m.Fragment, {})), (t[9] = i), (t[10] = u));
  let d;
  t[11] !== a || t[12] !== l || t[13] !== u || t[14] !== o
    ? ((d = (0, _m.jsx)(Rt, {
        ...a,
        components: l,
        errorFallback: u,
        frameUrl: oe,
        theme: o,
      })),
      (t[11] = a),
      (t[12] = l),
      (t[13] = u),
      (t[14] = o),
      (t[15] = d))
    : (d = t[15]);
  let f;
  t[16] !== d || t[17] !== s
    ? ((f = (0, _m.jsx)(io, { component: s, children: d })),
      (t[16] = d),
      (t[17] = s),
      (t[18] = f))
    : (f = t[18]);
  let p;
  return (
    t[19] !== c || t[20] !== f || t[21] !== o
      ? ((p = (0, _m.jsx)(me, { className: c, theme: o, children: f })),
        (t[19] = c),
        (t[20] = f),
        (t[21] = o),
        (t[22] = p))
      : (p = t[22]),
    p
  );
}
var gm, _m;
function vm() {
  return (vm = e(() => {
    ((gm = h()), pe(), ln(), cp(), dm(), ce(), mm(), (_m = p()));
  }))();
}
function ym(e) {
  let t = (0, bm.c)(6),
    { children: n, content: r, theme: i } = e,
    a;
  t[0] !== n || t[1] !== r
    ? ((a = (e) =>
        (0, xm.jsx)(d, {
          cloneCustomTrigger: !0,
          portalContainer: e,
          tooltipContent: r,
          children: n,
        })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] !== a || t[4] !== i
      ? ((o = (0, xm.jsx)(fe, { theme: i, children: a })),
        (t[3] = a),
        (t[4] = i),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
var bm, xm;
function Sm() {
  return (Sm = e(() => {
    ((bm = h()), pe(), s(), (xm = p()));
  }))();
}
export {
  dm as a,
  V as c,
  vm as i,
  pt as l,
  Sm as n,
  um as o,
  hm as r,
  Tt as s,
  ym as t,
};
//# sourceMappingURL=tooltip-887a44972d4b.js.map
