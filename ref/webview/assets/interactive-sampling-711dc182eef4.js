import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
import { i as r, n as i, s as a } from "./build-graph-data-26a534f8bbfd.js";
var o;
function s() {
  return (s = e(() => {
    (n(),
      (o = t({
        xIntercept: {
          id: `learningBlock.graph.xInterceptTooltipLabel`,
          defaultMessage: `x-intercept`,
        },
        yIntercept: {
          id: `learningBlock.graph.yInterceptTooltipLabel`,
          defaultMessage: `y-intercept`,
        },
        intersection: {
          id: `learningBlock.graph.intersectionTooltipLabel`,
          defaultMessage: `intersection`,
        },
        minimum: {
          id: `learningBlock.graph.minimumTooltipLabel`,
          defaultMessage: `minimum`,
        },
        maximum: {
          id: `learningBlock.graph.maximumTooltipLabel`,
          defaultMessage: `maximum`,
        },
        undefinedPoint: {
          id: `learningBlock.graph.undefinedPointTooltipLabel`,
          defaultMessage: `undefined point`,
        },
        resetViewport: {
          id: `learningBlock.graph.resetViewportButtonLabel`,
          defaultMessage: `Reset viewport`,
        },
      })));
  }))();
}
var c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (c = 500),
      (l = 0.8),
      (u = 30),
      (d = (e) =>
        e === `interactive`
          ? {
              delta: 2,
              maxDepth: 13,
              smoothLevel: 7,
              jumpLevel: 3,
              nanLevel: 9,
              testLevel: 1,
              cuspThreshold: 0.5,
            }
          : {
              delta: 2,
              maxDepth: 17,
              smoothLevel: 8,
              jumpLevel: 2,
              nanLevel: 13,
              testLevel: 1,
              cuspThreshold: 0.5,
            }),
      (f = (e) =>
        Array.from(new Set(e.map((e) => Number(e.toFixed(10))))).sort(
          (e, t) => e - t,
        )),
      (p = ({
        viewport: e,
        canvasSize: t,
        rpn: n,
        constants: a,
        evaluateAt: o,
        forcedXs: s,
        quality: p = `settled`,
      }) => {
        let m = Math.max(1, t?.width ?? 1),
          h = Math.max(1, t?.height ?? m),
          g = d(p),
          _ = new Map(),
          v = Math.max(1e-6, e.xDomain[1] - e.xDomain[0]),
          y = Math.max(1e-6, e.yDomain[1] - e.yDomain[0]),
          b = (e) => {
            let t = Number(e.toFixed(12));
            if (_.has(t)) return _.get(t) ?? null;
            let r = o ? o(e) : i(n, e, a),
              s = Number.isFinite(r) ? r : null;
            return (_.set(t, s), s);
          },
          x = (t, n) => ({
            x: ((t - e.xDomain[0]) / v) * m,
            y: ((e.yDomain[1] - n) / y) * h,
          }),
          S = (e) => {
            let t = b(e);
            if (t == null)
              return { x: e, y: null, screenX: NaN, screenY: NaN, isReal: !1 };
            let n = x(e, t);
            return {
              x: e,
              y: t,
              screenX: n.x,
              screenY: n.y,
              isReal: Number.isFinite(n.x + n.y),
            };
          },
          C = (e) =>
            e.isReal &&
            (e.screenX < -500 ||
              e.screenY < -500 ||
              e.screenX > m + c ||
              e.screenY > h + c),
          w = (e, t) =>
            e.isReal &&
            t.isReal &&
            ((e.screenX < -500 && t.screenX < -500) ||
              (e.screenY < -500 && t.screenY < -500) ||
              (e.screenX > m + c && t.screenX > m + c) ||
              (e.screenY > h + c && t.screenY > h + c)),
          T = (e, t, n) => {
            let r = (e, t) =>
              !e.isReal || !t.isReal
                ? NaN
                : Math.hypot(t.screenX - e.screenX, t.screenY - e.screenY);
            if (!e.isReal || !n.isReal || !t.isReal)
              return { ab: r(e, n), ac: r(e, t), cb: r(t, n), cd: NaN };
            let i = (e.screenX + n.screenX) * 0.5,
              a = (e.screenY + n.screenY) * 0.5;
            return {
              ab: r(e, n),
              ac: r(e, t),
              cb: r(t, n),
              cd: Math.hypot(t.screenX - i, t.screenY - a),
            };
          },
          E = r(n, a, e.xDomain[0], e.xDomain[1]),
          D = (e) => E.knownPoleXs.some((t) => Math.abs(t - e) <= 1e-7),
          O = f(
            [e.xDomain[0], e.xDomain[1]].concat(
              E.periodicAnchorXs,
              E.explicitPoleXs,
              (s ?? []).filter((t) => t >= e.xDomain[0] && t <= e.xDomain[1]),
            ),
          ),
          k = [],
          A = null,
          j = Math.max(1e-9, v * 1e-9),
          M = () => {
            A != null && (k.push(null), (A = null));
          },
          N = (e) => {
            let t = e.isReal && e.y != null && !C(e),
              n = A != null;
            if (
              (n || t) &&
              !(
                t &&
                n &&
                Math.abs(A.screenX - e.screenX) < l &&
                Math.abs(A.screenY - e.screenY) < l
              )
            ) {
              if (!t) {
                M();
                return;
              }
              (k.push({ x: e.x, y: e.y }), (A = e));
            }
          },
          P = (e, t) => {
            let n = S(e),
              r = S(t);
            if (n.isReal || r.isReal) return !1;
            for (let n = 0; n < 20; n += 1) {
              let r = e + ((n + 0.5) * (t - e)) / 20;
              if (S(r).isReal) return !1;
            }
            return !0;
          },
          F = (e) => !S(e + j).isReal || !S(e - j).isReal,
          I = (e, t, n, r) => {
            if (r > g.testLevel) return !1;
            let i = !e.isReal,
              a = !n.isReal,
              o = !t.isReal;
            if (
              (i && !o && !F(e.x)) ||
              (a && !o && !F(n.x)) ||
              (o && (!i || !a) && !F(t.x))
            )
              return !1;
            let s, c;
            if (i && !o) ((s = e.x), (c = t.x));
            else if (a && !o) ((s = n.x), (c = t.x));
            else if (o && !a) ((s = t.x), (c = n.x));
            else if (o && !i) ((s = t.x), (c = e.x));
            else return !1;
            let l = S(c);
            if (!l.isReal) return !1;
            for (let e = 0; e < u; e += 1) {
              let e = (s + c) * 0.5,
                t = S(e);
              t.isReal ? ((c = e), (l = t)) : (s = e);
            }
            return (N(l), !0);
          },
          L = (e, t, n) => {
            if (n < g.nanLevel && (P(e.x, t.x) || w(e, t))) return;
            let r = S((e.x + t.x) * 0.5),
              i = T(e, r, t);
            if (I(e, r, t, n)) return;
            let a = 0,
              o = n < g.smoothLevel && Number.isFinite(i.cd) && i.cd < g.delta,
              s =
                (n <= g.jumpLevel &&
                  (!Number.isFinite(i.ab) ||
                    !Number.isFinite(i.ac) ||
                    !Number.isFinite(i.cb))) ||
                (n < g.jumpLevel &&
                  (i.cb > 0.99 * i.ab ||
                    i.ac > 0.99 * i.ab ||
                    i.ab === 1 / 0 ||
                    i.ac === 1 / 0 ||
                    i.cb === 1 / 0));
            if (
              (n < g.smoothLevel + 2 &&
                Number.isFinite(i.ab) &&
                i.ab < g.cuspThreshold * (i.ac + i.cb) &&
                ((a = 0), (o = !1)),
              --n,
              s)
            ) {
              M();
              return;
            }
            if (n <= a || o) {
              N(r);
              return;
            }
            (L(e, r, n), r.isReal && N(r), L(r, t, n));
          };
        for (let e = 0; e < O.length - 1; e += 1) {
          let t = S(O[e]),
            n = S(O[e + 1]);
          (N(t), L(t, n, g.maxDepth), N(n), (!n.isReal || D(O[e + 1])) && M());
        }
        let R = [],
          z = [];
        for (let e of k) {
          if (e == null) {
            (z.length > 1 && R.push(z), (z = []));
            continue;
          }
          z.push(e);
        }
        return (z.length > 1 && R.push(z), R);
      }),
      (m = ({
        viewport: e,
        canvasSize: t,
        rpn: n,
        constants: r,
        evaluateAt: i,
        forcedXs: a,
        quality: o = `settled`,
      }) =>
        p({
          viewport: e,
          canvasSize: t,
          rpn: n,
          constants: r,
          evaluateAt: i,
          forcedXs: a,
          quality: o,
        })));
  }))();
}
export { o as a, s as i, p as n, h as r, m as t };
//# sourceMappingURL=interactive-sampling-711dc182eef4.js.map
