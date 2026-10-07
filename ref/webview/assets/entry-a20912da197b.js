import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $_ as t,
  Bx as n,
  Gm as r,
  Hm as i,
  IJt as a,
  LE as o,
  ME as s,
  PE as c,
  QT as l,
  RE as u,
  RJt as d,
  Rx as f,
  Um as p,
  Wm as m,
  XT as h,
  ZT as g,
  Zcn as _,
  ay as v,
  cfn as y,
  eln as b,
  ev as x,
  gv as S,
  hv as C,
  nA as w,
  qKt as T,
  rA as E,
  sfn as D,
  vtt as O,
  z3 as k,
} from "./app-shared-122c56612a72.js";
import { r as A, t as j } from "./theme-font-face-loader-3c3ae53e2c00.js";
var M;
function N() {
  return (N = e(() => {
    (S(), (M = { browser: C }));
  }))();
}
function P(e) {
  let n = (0, F.c)(54),
    {
      title: i,
      chrome: c,
      alwaysOnTop: l,
      statusContent: u,
      onFocusSource: d,
      onSetAlwaysOnTop: f,
      onRestore: m,
      onAction: g,
    } = e,
    _;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { focus: !1, pin: !1, restore: !1 }), (n[0] = _))
    : (_ = n[0]);
  let [v, y] = (0, I.useState)(_),
    [b, x] = (0, I.useState)(null),
    S;
  n[1] !== l || n[2] !== g || n[3] !== d || n[4] !== m || n[5] !== f
    ? ((S = async (e) => {
        let t;
        ((t =
          e === `focus`
            ? `focus_source`
            : e === `restore`
              ? `restore`
              : l
                ? `unpin`
                : `pin`),
          g(t),
          y((t) => ({ ...t, [e]: !0 })),
          x(null));
        try {
          (await { focus: d, pin: () => f(!l), restore: m }[e]()) === !1 &&
            x(e);
        } catch {
          x(e);
        }
        y((t) => ({ ...t, [e]: !1 }));
      }),
      (n[1] = l),
      (n[2] = g),
      (n[3] = d),
      (n[4] = m),
      (n[5] = f),
      (n[6] = S))
    : (S = n[6]);
  let C = S,
    w;
  n[7] !== c.focusSourceFailedLabel ||
  n[8] !== c.pinFailedLabel ||
  n[9] !== c.restoreFailedLabel ||
  n[10] !== b
    ? ((w =
        b == null
          ? null
          : {
              focus: c.focusSourceFailedLabel,
              pin: c.pinFailedLabel,
              restore: c.restoreFailedLabel,
            }[b]),
      (n[7] = c.focusSourceFailedLabel),
      (n[8] = c.pinFailedLabel),
      (n[9] = c.restoreFailedLabel),
      (n[10] = b),
      (n[11] = w))
    : (w = n[11]);
  let T = w,
    E = l ? c.unpinLabel : c.pinLabel,
    D;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = a()), (n[12] = D))
    : (D = n[12]);
  let O = D === `win32`,
    A;
  n[13] !== l ||
  n[14] !== c.pinLabel ||
  n[15] !== v.pin ||
  n[16] !== C ||
  n[17] !== E
    ? ((A =
        l != null &&
        (0, L.jsx)(h, {
          side: `bottom`,
          tooltipContent: E,
          children: (0, L.jsx)(s, {
            "aria-label": c.pinLabel,
            "aria-pressed": l,
            color: l ? `ghostActive` : `ghost`,
            "data-state": l ? `open` : `closed`,
            size: `toolbar`,
            uniform: !0,
            disabled: v.pin,
            onClick: () => void C(`pin`),
            children: (0, L.jsx)(o, { className: `shrink-0`, asset: r }),
          }),
        })),
      (n[13] = l),
      (n[14] = c.pinLabel),
      (n[15] = v.pin),
      (n[16] = C),
      (n[17] = E),
      (n[18] = A))
    : (A = n[18]);
  let j;
  n[19] === C
    ? (j = n[20])
    : ((j = () => void C(`restore`)), (n[19] = C), (n[20] = j));
  let M;
  n[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, L.jsx)(o, { className: `shrink-0`, asset: p })), (n[21] = M))
    : (M = n[21]);
  let N;
  n[22] !== c.restoreLabel || n[23] !== v.restore || n[24] !== j
    ? ((N = (0, L.jsx)(s, {
        "aria-label": c.restoreLabel,
        color: `ghost`,
        size: `toolbar`,
        uniform: !0,
        disabled: v.restore,
        onClick: j,
        children: M,
      })),
      (n[22] = c.restoreLabel),
      (n[23] = v.restore),
      (n[24] = j),
      (n[25] = N))
    : (N = n[25]);
  let P;
  n[26] !== c.restoreLabel || n[27] !== N
    ? ((P = (0, L.jsx)(h, {
        side: `bottom`,
        tooltipContent: c.restoreLabel,
        children: N,
      })),
      (n[26] = c.restoreLabel),
      (n[27] = N),
      (n[28] = P))
    : (P = n[28]);
  let R;
  n[29] !== A || n[30] !== P
    ? ((R = (0, L.jsxs)(L.Fragment, { children: [A, P] })),
      (n[29] = A),
      (n[30] = P),
      (n[31] = R))
    : (R = n[31]);
  let z = R,
    B = O ? z : void 0,
    V;
  n[32] === T
    ? (V = n[33])
    : ((V =
        T != null &&
        (0, L.jsx)(`span`, {
          className: `truncate`,
          role: `status`,
          title: T,
          children: T,
        })),
      (n[32] = T),
      (n[33] = V));
  let H = v.focus || v.restore,
    U;
  n[34] === C
    ? (U = n[35])
    : ((U = () => void C(`focus`)), (n[34] = C), (n[35] = U));
  let W;
  n[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, L.jsx)(k, {})), (n[36] = W))
    : (W = n[36]);
  let G;
  n[37] === c.sourceTitle
    ? (G = n[38])
    : ((G = (0, L.jsx)(`span`, {
        className: `truncate`,
        children: c.sourceTitle,
      })),
      (n[37] = c.sourceTitle),
      (n[38] = G));
  let K;
  n[39] !== H || n[40] !== U || n[41] !== G
    ? ((K = (0, L.jsxs)(s, {
        className: `max-w-1/2`,
        color: `ghost`,
        size: `toolbar`,
        allowShrink: !0,
        disabled: H,
        onClick: U,
        children: [W, G],
      })),
      (n[39] = H),
      (n[40] = U),
      (n[41] = G),
      (n[42] = K))
    : (K = n[42]);
  let q;
  n[43] !== c.focusSourceLabel || n[44] !== K
    ? ((q = (0, L.jsx)(h, {
        side: `bottom`,
        tooltipContent: c.focusSourceLabel,
        children: K,
      })),
      (n[43] = c.focusSourceLabel),
      (n[44] = K),
      (n[45] = q))
    : (q = n[45]);
  let J = !O && z,
    Y;
  return (
    n[46] !== c.direction ||
    n[47] !== u ||
    n[48] !== B ||
    n[49] !== V ||
    n[50] !== q ||
    n[51] !== J ||
    n[52] !== i
      ? ((Y = (0, L.jsxs)(t, {
          title: i,
          direction: c.direction,
          leadingActions: B,
          children: [u, V, q, J],
        })),
        (n[46] = c.direction),
        (n[47] = u),
        (n[48] = B),
        (n[49] = V),
        (n[50] = q),
        (n[51] = J),
        (n[52] = i),
        (n[53] = Y))
      : (Y = n[53]),
    Y
  );
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = D()), m(), i(), (I = y()), x(), c(), u(), O(), l(), d(), (L = b()));
  }))();
}
async function z() {
  try {
    var e = T();
    let t = e.u(new DisposableStack()),
      r = t.use(w()),
      i = t.use(await r.services.detachedWindows);
    if (i == null) throw Error(`Detached window service is unavailable`);
    let a = await i.getContentKind();
    if (a == null) throw Error(`Detached window has no content kind`);
    await M[a].loadDetachedRenderer();
    let o = await i.getRequest(),
      s = document.getElementById(`root`);
    if (o == null || s == null) throw Error(`Detached window has no source`);
    if (o.content.kind !== a)
      throw Error(`Detached window renderer does not match its content`);
    ((document.documentElement.dataset.codexWindowType = `electron`),
      (s.className = `flex h-full flex-col overflow-hidden`));
    let c = document.createElement(`div`);
    c.className = `shrink-0`;
    let l = document.createElement(`div`);
    ((l.className = `relative min-h-0 min-w-0 flex-1 bg-surface`),
      s.replaceChildren(c, l));
    let u = (0, B.createRoot)(c);
    t.defer(() => u.unmount());
    let d = null,
      f = {
        title: o.title,
        chrome: o.chrome,
        toolbarState: o.toolbarState,
        alwaysOnTop: null,
      },
      p,
      m = () => {
        u.render(
          (0, V.jsx)(g, {
            children: (0, V.jsx)(P, {
              ...f,
              statusContent: p,
              onFocusSource: () => Promise.resolve(i.focusSource()),
              onSetAlwaysOnTop: (e) => Promise.resolve(i.setAlwaysOnTop(e)),
              onRestore: async () => (await i.restore()) !== `not-moved`,
              onAction: (e) => {
                i.recordTitleBarAction(e).catch(() => {});
              },
            }),
          }),
        );
      },
      h = (e) => {
        f = e;
        let { chrome: t } = e;
        if (
          ((document.documentElement.lang = t.locale),
          (document.documentElement.dir = t.direction),
          t.appearance != null)
        ) {
          let e = {
            ...Object.fromEntries(
              Object.keys(d?.variables ?? {}).map((e) => [e, void 0]),
            ),
            ...t.appearance.variables,
          };
          (v(document.documentElement, e),
            v(document.body, e),
            (document.documentElement.dataset.theme = t.appearance.variant),
            A([t.appearance.fonts]).catch(() => {}),
            (d = t.appearance));
        }
        m();
      };
    return (h(f), t.use(await _(o)), t.move());
    async function _(e) {
      return (await M[e.content.kind].loadDetachedRenderer())(
        e,
        r,
        l,
        n,
        h,
        (e) => {
          ((p = e), m());
        },
      );
    }
  } catch (t) {
    e.e = t;
  } finally {
    e.d();
  }
}
var B, V;
function H() {
  return (H = e(() => {
    ((B = _()), j(), l(), E(), N(), f(), R(), (V = b()));
  }))();
}
H();
export { z as initializeDetachedWindow };
//# sourceMappingURL=entry-a20912da197b.js.map
