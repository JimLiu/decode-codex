import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Con as t,
  Hcn as n,
  Son as r,
  Ucn as i,
  bon as a,
  cfn as o,
  eln as s,
  gon as c,
  von as l,
  yon as u,
} from "./app-shared-122c56612a72.js";
import { L as d, _ as f, i as p, n as m } from "./PopcornIcons-fca0954ea5ae.js";
import { Ft as h, Pt as g } from "./artifact-source-bootstrap-3954430b35dc.js";
import { c as _, i as v, u as y } from "./freeze-panes-22e6cbb61979.js";
function b({
  open: e,
  query: t,
  summary: r,
  focusToken: i,
  onQueryChange: a,
  onNavigatePrevious: o,
  onNavigateNext: s,
  onClose: c,
}) {
  let l = (0, x.useRef)(null);
  if (
    ((0, x.useEffect)(() => {
      e && (l.current?.focus(), l.current?.select());
    }, [i, e]),
    !e)
  )
    return null;
  let u = r.length > 0 && r !== `No results`;
  return (0, S.jsxs)(`div`, {
    "data-testid": `popcorn-find-bar`,
    className: `border-token-border-light bg-token-bg-primary pointer-events-auto absolute end-3 top-3 z-40 flex h-10 items-center gap-2 rounded-xl border px-2 shadow-lg`,
    children: [
      (0, S.jsx)(`div`, {
        className: `border-token-border-light bg-token-bg-primary flex h-8 items-center rounded-lg border`,
        children: (0, S.jsx)(`input`, {
          ref: l,
          value: t,
          onChange: (e) => a(e.target.value),
          onKeyDown: (e) => {
            if ((e.stopPropagation(), e.key === `Enter`)) {
              if ((e.preventDefault(), e.shiftKey)) {
                o();
                return;
              }
              s();
              return;
            }
            e.key === `Escape` && (e.preventDefault(), c());
          },
          placeholder: `Find`,
          "aria-label": `Find`,
          className: `text-token-text-primary placeholder:text-token-text-tertiary h-8 w-[220px] rounded-lg border-0 bg-transparent px-2 text-sm outline-none`,
        }),
      }),
      (0, S.jsx)(`div`, {
        className: n(
          `min-w-[64px] text-right text-xs`,
          u ? `text-token-text-secondary` : `text-token-text-tertiary`,
        ),
        children: r,
      }),
      (0, S.jsx)(`button`, {
        type: `button`,
        "aria-label": `Previous search result`,
        className: `text-token-text-primary hover:bg-token-bg-secondary inline-flex size-8 items-center justify-center rounded-md disabled:cursor-default disabled:opacity-40`,
        disabled: !u,
        onClick: o,
        children: (0, S.jsx)(p, { className: `size-3.5` }),
      }),
      (0, S.jsx)(`button`, {
        type: `button`,
        "aria-label": `Next search result`,
        className: `text-token-text-primary hover:bg-token-bg-secondary inline-flex size-8 items-center justify-center rounded-md disabled:cursor-default disabled:opacity-40`,
        disabled: !u,
        onClick: s,
        children: (0, S.jsx)(m, { className: `size-3.5` }),
      }),
      (0, S.jsx)(`button`, {
        type: `button`,
        "aria-label": `Close find`,
        className: `text-token-text-primary hover:bg-token-bg-secondary inline-flex size-8 items-center justify-center rounded-md`,
        onClick: c,
        children: (0, S.jsx)(f, { className: `size-4` }),
      }),
    ],
  });
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = o()), i(), d(), (S = s()));
  }))();
}
function w(e, t, n = 12) {
  for (let r = e.length - 1; r >= 0; --r) {
    let i = e[r];
    if (i) {
      if (T(i.kind)) {
        if (
          i.x === void 0 ||
          i.y === void 0 ||
          i.width === void 0 ||
          i.height === void 0
        )
          continue;
        let e = i.x + i.width / 2,
          r = i.y + i.height / 2,
          a = Math.max(i.width, i.height) / 2 + Math.max(0, n);
        if (t.x >= e - a && t.x <= e + a && t.y >= r - a && t.y <= r + a)
          return i;
        continue;
      }
      if (E(i.kind)) {
        if (
          i.x !== void 0 &&
          i.y !== void 0 &&
          i.width !== void 0 &&
          i.height !== void 0 &&
          t.x >= i.x &&
          t.x <= i.x + i.width &&
          t.y >= i.y &&
          t.y <= i.y + i.height
        )
          return i;
        continue;
      }
      if (i.kind === `pie` && i.cx != null && i.cy != null) {
        let e = t.x - i.cx,
          n = t.y - i.cy,
          r = Math.hypot(e, n);
        if (r < (i.rInner ?? 0) || r > (i.rOuter ?? 0)) continue;
        let a = Math.atan2(n, e);
        a < 0 && (a += Math.PI * 2);
        let o = i.startAngle ?? 0,
          s = i.endAngle ?? 0;
        if (
          (o < 0 && (o += Math.PI * 2),
          s < 0 && (s += Math.PI * 2),
          o <= s ? a >= o && a <= s : a >= o || a <= s)
        )
          return i;
      }
    }
  }
  return null;
}
function T(e) {
  return e === `scatter-point` || e === `bubble-point` || e === `line-point`;
}
function E(e) {
  return (
    e === `bar-vertical` ||
    e === `bar-horizontal` ||
    e === `line-point` ||
    e === `area-point` ||
    e === `legend`
  );
}
function D(e, t, n) {
  let r = h(e, t, n);
  return { screenX: r.x, screenY: r.y };
}
function O() {
  return (O = e(() => {}))();
}
function k(e) {
  return e?.trim() || void 0;
}
function A({
  canvasRef: e,
  viewportRef: i,
  chartTargetsRef: o,
  getCamera: s,
  selectedFloatingElement: l,
  suppressHover: d = !1,
  freezePanes: f,
  columnWidths: p,
  rowHeights: m,
  minPointHitRadius: h = 12,
  subscribeToPointerEvents: v,
  subscribeToCameraChanges: b,
  screenToWorld: x,
  worldToScreen: S,
}) {
  let [C, T] = (0, j.useState)(null),
    {
      x: E,
      y: O,
      strategy: A,
      refs: I,
      update: L,
    } = r({
      placement: `top`,
      middleware: [u(6), c(), a({ padding: 8 })],
      whileElementsMounted: t,
      strategy: `fixed`,
    }),
    R = (0, j.useRef)(null),
    z = (0, j.useRef)(!1),
    B = (0, j.useCallback)(
      (t) => {
        if (t == null && !z.current) return;
        let n = t ?? ``,
          r = e.current;
        r && (r.style.cursor = n);
        let a = i.current;
        (a && (a.style.cursor = n), (z.current = t != null));
      },
      [e, i],
    ),
    V = (0, j.useCallback)(() => {
      (T(null), B(null));
    }, [B]),
    H =
      d ||
      l?.interactionState === `dragging` ||
      l?.interactionState === `resizing` ||
      l?.interactionState === `rotating`,
    U = (0, j.useCallback)(
      (e, t) =>
        x
          ? x({ x: e, y: t })
          : _({
              camera: s(),
              screenX: e,
              screenY: t,
              freezePanes: f ?? F,
              columnWidths: p ?? [],
              rowHeights: m ?? [],
            }),
      [p, f, s, m, x],
    ),
    W = (0, j.useCallback)(
      (e, t) =>
        S
          ? S({ x: e, y: t })
          : y({
              camera: s(),
              worldX: e,
              worldY: t,
              freezePanes: f ?? F,
              columnWidths: p ?? [],
              rowHeights: m ?? [],
            }),
      [p, f, s, m, S],
    ),
    G = (0, j.useCallback)(
      (e, t) => {
        if (H) {
          V();
          return;
        }
        let n = s(),
          r = h / Math.max(n.k, 1e-4),
          i = w(o.current, { x: e, y: t }, r);
        (T(i), B(i ? `pointer` : null));
      },
      [o, s, H, h, V, B],
    );
  if (
    ((0, j.useEffect)(() => {
      H && V();
    }, [H, V]),
    (0, j.useEffect)(() => {
      if (!C || C.kind === `legend` || !e.current) return;
      let t = e.current,
        n = W(C.anchorX, C.anchorY),
        r = g(t, n.x, n.y),
        i = { getBoundingClientRect: () => new DOMRect(r.x, r.y, 0, 0) };
      ((R.current = i), I.setReference(i), L?.());
    }, [e, C, I, W, L]),
    (0, j.useEffect)(() => {
      if (v)
        return v((e) => {
          if (e.type === `pointerLeave`) {
            V();
            return;
          }
          if (e.type === `pointerDown`) {
            V();
            return;
          }
          if (e.type === `pointerUp` && e.pointerType !== `mouse`) {
            V();
            return;
          }
          e.type === `pointerMove` && G(e.world.x, e.world.y);
        });
    }, [V, v, G]),
    (0, j.useEffect)(() => {
      if (v) return;
      let t = e.current;
      if (!t) return;
      let n = (e) => {
          let n = D(t, e.clientX, e.clientY),
            r = U(n.screenX, n.screenY);
          G(r.x, r.y);
        },
        r = () => V(),
        i = () => V();
      return (
        t.addEventListener(`mousemove`, n),
        t.addEventListener(`mouseleave`, r),
        t.addEventListener(`mousedown`, i),
        () => {
          (t.removeEventListener(`mousemove`, n),
            t.removeEventListener(`mouseleave`, r),
            t.removeEventListener(`mousedown`, i),
            V());
        }
      );
    }, [e, V, v, G, U]),
    (0, j.useEffect)(() => {
      if (b)
        return b(() => {
          V();
        });
    }, [V, b]),
    !C || C.kind === `legend`)
  )
    return null;
  let K = k(C.category) ?? k(C.seriesName) ?? ``;
  return (0, M.jsx)(`div`, {
    ref: I.setFloating,
    style: { position: A, left: E ?? 0, top: O ?? 0, zIndex: 1e3 },
    className: `pointer-events-none font-sans`,
    "data-testid": `popcorn-chart-hover-tooltip`,
    children: (0, M.jsxs)(`div`, {
      className: n(
        `bg-token-main-surface-primary text-token-text-primary relative rounded-lg border px-2 py-1.5`,
        N,
      ),
      style: { borderColor: P },
      children: [
        (0, M.jsx)(`div`, {
          className: `flex w-full flex-col px-1 py-0.5 text-xs leading-tight`,
          children: (0, M.jsx)(`div`, {
            className: `me-6 w-full min-w-[88px]`,
            children: K,
          }),
        }),
        (0, M.jsx)(`div`, {
          className: `mt-0.5 flex flex-col border-t border-solid pt-2`,
          style: { borderTopColor: P },
          children: (0, M.jsxs)(`div`, {
            className: `flex flex-row items-stretch px-1 py-0 text-xs leading-tight`,
            children: [
              (0, M.jsxs)(`div`, {
                className: `flex items-center`,
                children: [
                  (0, M.jsx)(`div`, {
                    className: `me-1.5 h-2 w-2 rounded-[2px]`,
                    style: { backgroundColor: C.color ?? `transparent` },
                  }),
                  (0, M.jsx)(`div`, {
                    className: `me-6 min-w-[88px]`,
                    children: C.seriesName ?? ``,
                  }),
                ],
              }),
              (0, M.jsx)(`div`, {
                className: `grow text-end`,
                children: C.value,
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
var j, M, N, P, F;
function I() {
  return (I = e(() => {
    (l(),
      i(),
      (j = o()),
      v(),
      O(),
      (M = s()),
      (N = `shadow-[0_5px_8px_3px_rgba(0,0,0,0.025),_0_0.5px_1px_0px_rgba(0,0,0,0.045)]`),
      (P = `rgba(13, 13, 13, 0.08)`),
      (F = { rowCount: 0, columnCount: 0 }));
  }))();
}
export { b as a, O as i, I as n, C as o, D as r, A as t };
//# sourceMappingURL=PopcornChartHoverTooltip-6d56a8aa8daf.js.map
