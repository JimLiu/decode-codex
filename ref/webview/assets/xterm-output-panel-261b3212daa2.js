import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as t,
  cfn as n,
  dE as r,
  eln as i,
  jEt as a,
  pE as o,
  sfn as s,
  vYt as c,
  yZt as l,
} from "./app-shared-122c56612a72.js";
import {
  Hft as u,
  Uft as d,
  Vft as ee,
  e1t as f,
  n1t as te,
  t1t as ne,
} from "./app-initial-69cd8dbddec5.js";
import { l as p, t as m } from "./theme-font-family-483011cfdef9.js";
import { n as re, t as h } from "./theme-font-face-loader-3c3ae53e2c00.js";
import {
  a as g,
  c as _,
  d as v,
  i as y,
  l as b,
  n as x,
  o as S,
  r as C,
  s as w,
  u as T,
} from "./xterm-display-helpers-7a5eb92e7007.js";
import {
  i as ie,
  n as ae,
  o as E,
  r as D,
  s as O,
} from "./xterm-window-zoom-ba964acdd8b5.js";
import "./terminal-panel-c0ca9a862516.js";
function k(e) {
  let t = (0, A.c)(38),
    { output: n, onRenderedOutputReady: r, hostId: i } = e,
    s = o(),
    c = ne(),
    d = te(c),
    f = a(l.lightChromeTheme),
    p = a(l.darkChromeTheme),
    h = a(l.codeFontSize),
    g,
    _,
    v;
  t[0] !== p || t[1] !== f || t[2] !== d
    ? ((g = d === `light` ? u(f, `light`) : u(p, `dark`)),
      (_ =
        g.fonts.codeFace != null && m(g.fonts.code, g.fonts.codeFace)
          ? g.fonts.codeFace
          : void 0),
      (v = C(g.fonts)),
      (t[0] = p),
      (t[1] = f),
      (t[2] = d),
      (t[3] = g),
      (t[4] = _),
      (t[5] = v))
    : ((g = t[3]), (_ = t[4]), (v = t[5]));
  let T = v,
    E = (0, P.useRef)(null),
    D = (0, P.useRef)(null),
    O = (0, P.useRef)(null),
    k = (0, P.useRef)(null),
    I = (0, P.useRef)(``),
    L = (0, P.useRef)(s),
    R;
  t[6] === r
    ? (R = t[7])
    : ((R = (e) => {
        if (r == null) return;
        let t = e,
          n = () => (Array.isArray(t) ? t : w(t));
        return (
          r(n),
          () => {
            t = n();
          }
        );
      }),
      (t[6] = r),
      (t[7] = R));
  let z = (0, P.useEffectEvent)(R),
    B,
    V;
  (t[8] === s
    ? ((B = t[9]), (V = t[10]))
    : ((B = () => {
        L.current = s;
      }),
      (V = [s]),
      (t[8] = s),
      (t[9] = B),
      (t[10] = V)),
    (0, P.useLayoutEffect)(B, V));
  let H, U;
  (t[11] !== g || t[12] !== d
    ? ((H = () => {
        let e = E.current;
        e != null && ee(e, g, d);
      }),
      (U = [g, d]),
      (t[11] = g),
      (t[12] = d),
      (t[13] = H),
      (t[14] = U))
    : ((H = t[13]), (U = t[14])),
    (0, P.useLayoutEffect)(H, U));
  let W;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = () => {
        let e = O.current,
          t = E.current;
        e != null &&
          t != null &&
          ((e.options.theme = b(t)), e.rows > 0 && e.refresh(0, e.rows - 1));
      }),
      (t[15] = W))
    : (W = t[15]);
  let G;
  (t[16] !== g || t[17] !== d
    ? ((G = [g, d]), (t[16] = g), (t[17] = d), (t[18] = G))
    : (G = t[18]),
    (0, P.useEffect)(W, G));
  let K, q;
  (t[19] !== T || t[20] !== h || t[21] !== _
    ? ((q = () => {
        let e = O.current;
        if (e == null) return;
        let t = !1,
          n = null;
        return (
          (async () => {
            (_ != null && (await re(_)),
              await x(T, h),
              !t &&
                ((e.options.fontFamily = T),
                (e.options.fontSize = h),
                (n = requestAnimationFrame(() => {
                  k.current?.fit();
                }))));
          })(),
          () => {
            ((t = !0), n != null && cancelAnimationFrame(n));
          }
        );
      }),
      (K = [T, h, _]),
      (t[19] = T),
      (t[20] = h),
      (t[21] = _),
      (t[22] = K),
      (t[23] = q))
    : ((K = t[22]), (q = t[23])),
    (0, P.useEffect)(q, K));
  let J;
  t[24] !== T || t[25] !== h || t[26] !== i || t[27] !== z
    ? ((J = () => {
        let e = D.current,
          t = E.current;
        if (e == null || t == null) return;
        let n = !1,
          r = null,
          a = (e, t) => {
            ie(e, t, i ?? void 0);
          },
          o = new N.Terminal({
            allowProposedApi: !0,
            allowTransparency: !0,
            cursorStyle: `bar`,
            disableStdin: !0,
            fontSize: h,
            fontFamily: T,
            letterSpacing: 0,
            lineHeight: 1.2,
            linkHandler: { activate: a },
            theme: b(t),
          }),
          s = new j.FitAddon(),
          c = () => {
            r ??= requestAnimationFrame(() => {
              ((r = null), o.scrollToBottom());
            });
          };
        ((O.current = o),
          (k.current = s),
          o.loadAddon(s),
          o.loadAddon(new M.WebLinksAddon(a)),
          o.open(e));
        let l = ae(o, () => L.current);
        (s.fit(), I.current.length > 0 && (o.write(y(I.current)), c()));
        let u = new ResizeObserver(() => {
          n || s.fit();
        });
        u.observe(e);
        let d = z(o);
        return () => {
          (d?.(),
            (n = !0),
            r != null && (cancelAnimationFrame(r), (r = null)),
            u.disconnect(),
            (k.current = null),
            (O.current = null),
            l(),
            o.dispose());
        };
      }),
      (t[24] = T),
      (t[25] = h),
      (t[26] = i),
      (t[27] = z),
      (t[28] = J))
    : (J = t[28]);
  let Y;
  (t[29] !== T || t[30] !== h || t[31] !== i
    ? ((Y = [T, h, i]), (t[29] = T), (t[30] = h), (t[31] = i), (t[32] = Y))
    : (Y = t[32]),
    (0, P.useEffect)(J, Y));
  let X, Z;
  (t[33] === n
    ? ((X = t[34]), (Z = t[35]))
    : ((X = () => {
        let e = O.current;
        if (e == null) {
          I.current = n;
          return;
        }
        let t = I.current,
          r = S(e);
        if (n.startsWith(t)) {
          let r = n.slice(t.length);
          r.length > 0 && e.write(y(r));
        } else (e.reset(), n.length > 0 && e.write(y(n)));
        if (((I.current = n), !r)) return;
        let i = requestAnimationFrame(() => {
          e.scrollToBottom();
        });
        return () => {
          cancelAnimationFrame(i);
        };
      }),
      (Z = [n]),
      (t[33] = n),
      (t[34] = X),
      (t[35] = Z)),
    (0, P.useEffect)(X, Z));
  let Q;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Q = {
        backgroundColor: `var(--color-codex-terminal-background)`,
        color: `var(--color-codex-terminal-foreground)`,
      }),
      (t[36] = Q))
    : (Q = t[36]);
  let $;
  return (
    t[37] === Symbol.for(`react.memo_cache_sentinel`)
      ? (($ = (0, F.jsx)(`div`, {
          "data-codex-xterm": !0,
          ref: E,
          className: `relative flex h-full w-full flex-col`,
          style: Q,
          children: (0, F.jsx)(`div`, {
            className: `flex-1 overflow-hidden py-3 ps-3 tracking-normal`,
            children: (0, F.jsx)(`div`, {
              className: `h-full w-full overflow-hidden`,
              ref: D,
            }),
          }),
        })),
        (t[37] = $))
      : ($ = t[37]),
    $
  );
}
var A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((A = s()),
      (j = O()),
      (M = E()),
      (N = v()),
      c(),
      (P = n()),
      h(),
      p(),
      r(),
      t(),
      d(),
      f(),
      D(),
      T(),
      _(),
      g(),
      (F = i()));
  }))();
}
I();
export { k as XtermOutputPanel };
//# sourceMappingURL=xterm-output-panel-261b3212daa2.js.map
