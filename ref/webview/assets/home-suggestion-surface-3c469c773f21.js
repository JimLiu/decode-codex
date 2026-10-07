import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $x as t,
  BT as n,
  Dtn as r,
  Gx as i,
  Hcn as a,
  LE as o,
  ME as s,
  Oin as c,
  Otn as l,
  Ott as u,
  PE as d,
  QT as f,
  Qcn as p,
  RE as m,
  Rin as h,
  Stn as ee,
  Ucn as g,
  Ux as _,
  XT as te,
  cfn as v,
  eln as y,
  f7t as b,
  ktt as x,
  sfn as S,
  xtn as C,
  y7t as ne,
  zT as w,
} from "./app-shared-122c56612a72.js";
import {
  SLt as T,
  bLt as E,
  xLt as re,
  yLt as ie,
} from "./app-initial-69cd8dbddec5.js";
import { Db as D, Eb as ae } from "./app-primary-1a9a7a89414a.js";
import { n as O, t as oe } from "./suggestion-card-3aaeb44a2a2d.js";
import {
  i as k,
  n as A,
  r as se,
  t as ce,
} from "./home-suggestion-list-1430a2a96a06.js";
function j(e) {
  let t = (0, P.c)(9),
    { onClick: n } = e,
    r = h(),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r.formatMessage({
        id: `home.ambientSuggestions.dismiss`,
        defaultMessage: `Dismiss suggestions`,
        description: `Accessible label for dismissing home suggestions`,
      })),
      (t[0] = r),
      (t[1] = i));
  let a = i,
    c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, F.jsx)(o, { "aria-hidden": !1, asset: x })), (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] !== a || t[4] !== n
    ? ((l = (0, F.jsx)(s, {
        color: `ghostTertiary`,
        size: `icon`,
        uniform: !0,
        className: I,
        "aria-label": a,
        onClick: n,
        onMouseDown: M,
        children: c,
      })),
      (t[3] = a),
      (t[4] = n),
      (t[5] = l))
    : (l = t[5]);
  let u;
  return (
    t[6] !== a || t[7] !== l
      ? ((u = (0, F.jsx)(te, { tooltipContent: a, children: l })),
        (t[6] = a),
        (t[7] = l),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
function M(e) {
  return e.preventDefault();
}
function N(e) {
  let t = (0, P.c)(12),
    {
      actions: n,
      className: r,
      onDismiss: i,
      label: o,
      controlsClassName: s,
    } = e,
    c;
  t[0] === r
    ? (c = t[1])
    : ((c = a(
        `group/home-suggestions-header flex h-9 items-center justify-between px-1 text-base text-codex-description`,
        r,
      )),
      (t[0] = r),
      (t[1] = c));
  let l;
  t[2] === o
    ? (l = t[3])
    : ((l = (0, F.jsx)(`div`, { className: `min-w-0 truncate`, children: o })),
      (t[2] = o),
      (t[3] = l));
  let u;
  t[4] !== n || t[5] !== s || t[6] !== i
    ? ((u =
        n == null && i == null
          ? null
          : (0, F.jsxs)(`div`, {
              className: a(`flex shrink-0 items-center gap-1`, s),
              children: [n, i == null ? null : (0, F.jsx)(j, { onClick: i })],
            })),
      (t[4] = n),
      (t[5] = s),
      (t[6] = i),
      (t[7] = u))
    : (u = t[7]);
  let d;
  return (
    t[8] !== c || t[9] !== l || t[10] !== u
      ? ((d = (0, F.jsxs)(`div`, { className: c, children: [l, u] })),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = S()),
      u(),
      g(),
      c(),
      d(),
      m(),
      f(),
      (F = y()),
      (I = `size-6 transition-transform duration-basic ease-enter-snappy focus-visible:ring-2 focus-visible:ring-ring active:scale-95`));
  }))();
}
function R(e) {
  let o = (0, z.c)(49),
    {
      composerMode: c,
      disableAnimations: l,
      headline: u,
      hideSuggestions: d,
      items: f,
      layout: p,
      isRefreshing: m,
      showTemplateSelection: g,
      showCloseAction: _,
      onRefresh: v,
      onSuggestionGridColumnCountChange: y,
    } = e,
    b = l !== void 0 && l,
    x = d !== void 0 && d,
    S = p === void 0 ? `cards` : p,
    C = m !== void 0 && m,
    w = g !== void 0 && g,
    T = _ === void 0 || _,
    E = h(),
    D = ne(re),
    O = (0, B.useContext)(ae),
    k = n(),
    [A, j] = (0, B.useState)(!1),
    M =
      S === `list`
        ? O?.followUpSuggestionsPortalTarget
        : O?.initialSuggestionsPortalTarget,
    P;
  o[0] === y
    ? (P = o[1])
    : ((P = (e, n) => {
        if (y == null) return;
        let { width: r } = t(e),
          i = Number.parseFloat(
            getComputedStyle(document.documentElement).fontSize,
          ),
          a = Number.parseFloat(getComputedStyle(n).columnGap);
        y(Math.max(1, Math.floor((r + a) / (ue * i + a))));
      }),
      (o[0] = y),
      (o[1] = P));
  let F = i(P);
  if (w || x || A) return null;
  let I = null;
  if (v != null) {
    let e;
    o[2] === E
      ? (e = o[3])
      : ((e = E.formatMessage({
          id: `home.ambientSuggestions.refresh`,
          defaultMessage: `Refresh suggestions`,
          description: `Tooltip and accessible label for refreshing home suggestions`,
        })),
        (o[2] = E),
        (o[3] = e));
    let t = e,
      n = C && `animate-spin motion-reduce:animate-none`,
      r;
    o[4] === n ? (r = o[5]) : ((r = a(`icon-xs`, n)), (o[4] = n), (o[5] = r));
    let i;
    o[6] === r
      ? (i = o[7])
      : ((i = (0, H.jsx)(ie, { className: r })), (o[6] = r), (o[7] = i));
    let c;
    o[8] !== C || o[9] !== v || o[10] !== t || o[11] !== i
      ? ((c = (0, H.jsx)(s, {
          color: `ghostTertiary`,
          size: `icon`,
          uniform: !0,
          className: U,
          "aria-label": t,
          disabled: C,
          onClick: v,
          children: i,
        })),
        (o[8] = C),
        (o[9] = v),
        (o[10] = t),
        (o[11] = i),
        (o[12] = c))
      : (c = o[12]);
    let l;
    (o[13] !== D || o[14] !== t || o[15] !== c
      ? ((l = (0, H.jsx)(te, { disabled: D, tooltipContent: t, children: c })),
        (o[13] = D),
        (o[14] = t),
        (o[15] = c),
        (o[16] = l))
      : (l = o[16]),
      (I = l));
  }
  let L = S === `cards` && `mt-1 @container`,
    R;
  o[17] === L ? (R = o[18]) : ((R = a(`min-w-0`, L)), (o[17] = L), (o[18] = R));
  let W = R,
    G;
  o[19] !== c ||
  o[20] !== b ||
  o[21] !== D ||
  o[22] !== f ||
  o[23] !== S ||
  o[24] !== y ||
  o[25] !== F ||
  o[26] !== O?.followUpSuggestionsPlacement
    ? ((G =
        S === `list`
          ? (0, H.jsx)(ce, {
              composerMode: c,
              disableAnimations: b,
              disableWhileModelPickerOpen: !0,
              items: f,
              placement: O?.followUpSuggestionsPlacement,
            })
          : (0, H.jsx)(`div`, {
              ref: y == null ? void 0 : F,
              className: a(
                `grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-3`,
                `[@container_(max-width:42.249rem)]:[&>*:nth-child(n+4)]:hidden`,
                `[@container_(max-width:31.499rem)]:[&>*:nth-child(n+3)]:hidden`,
                `[@container_(max-width:20.749rem)]:[&>*:nth-child(n+2)]:hidden`,
              ),
              children: f.map((e, t) =>
                (0, H.jsx)(
                  se,
                  {
                    className: `h-full min-w-0`,
                    disableAnimations: b,
                    index: t,
                    variant: `card`,
                    children: (0, H.jsx)(oe, {
                      disabled: e.disabled,
                      icon: e.icon,
                      label: e.label,
                      tooltipContent: D ? void 0 : e.tooltipContent,
                      onClick: e.onClick,
                    }),
                  },
                  e.id,
                ),
              ),
            })),
      (o[19] = c),
      (o[20] = b),
      (o[21] = D),
      (o[22] = f),
      (o[23] = S),
      (o[24] = y),
      (o[25] = F),
      (o[26] = O?.followUpSuggestionsPlacement),
      (o[27] = G))
    : (G = o[27]);
  let K = G,
    q = D && `pointer-events-none`,
    J;
  o[28] === q
    ? (J = o[29])
    : ((J = a(
        `group/home-suggestions relative flex min-w-0 flex-col select-none`,
        q,
      )),
      (o[28] = q),
      (o[29] = J));
  let Y;
  o[30] === u
    ? (Y = o[31])
    : ((Y =
        u == null
          ? null
          : (0, H.jsx)(`p`, {
              className: `mb-1 px-1 text-sm text-codex-description`,
              children: u,
            })),
      (o[30] = u),
      (o[31] = Y));
  let X;
  o[32] !== b ||
  o[33] !== I ||
  o[34] !== f ||
  o[35] !== S ||
  o[36] !== k ||
  o[37] !== T ||
  o[38] !== W ||
  o[39] !== K
    ? ((X =
        f.length === 0
          ? null
          : (0, H.jsxs)(H.Fragment, {
              children: [
                T || I != null
                  ? (0, H.jsx)(N, {
                      className: `relative h-0 px-0`,
                      controlsClassName: `absolute top-1 right-1 z-10 opacity-0 transition-opacity group-hover/home-suggestions:opacity-100 group-focus-within/home-suggestions:opacity-100`,
                      onDismiss: T ? () => j(!0) : void 0,
                      label: null,
                      actions: I,
                    })
                  : null,
                b
                  ? (0, H.jsx)(`div`, { className: W, children: K })
                  : (0, H.jsx)(r, {
                      mode: `wait`,
                      children: (0, H.jsx)(
                        ee.div,
                        {
                          className: W,
                          exit: {
                            opacity: 0,
                            pointerEvents: `none`,
                            transform: k ? `translateY(0)` : `translateY(-6px)`,
                          },
                          transition: {
                            duration: 0.14,
                            ease: [0.23, 1, 0.32, 1],
                          },
                          children: K,
                        },
                        `${S}:${f.map(le).join(`:`)}`,
                      ),
                    }),
              ],
            })),
      (o[32] = b),
      (o[33] = I),
      (o[34] = f),
      (o[35] = S),
      (o[36] = k),
      (o[37] = T),
      (o[38] = W),
      (o[39] = K),
      (o[40] = X))
    : (X = o[40]);
  let Z;
  o[41] !== D || o[42] !== J || o[43] !== Y || o[44] !== X
    ? ((Z = (0, H.jsxs)(`section`, {
        className: J,
        inert: D,
        children: [Y, X],
      })),
      (o[41] = D),
      (o[42] = J),
      (o[43] = Y),
      (o[44] = X),
      (o[45] = Z))
    : (Z = o[45]);
  let Q = Z,
    $;
  return (
    o[46] !== Q || o[47] !== M
      ? (($ = M == null ? Q : (0, V.createPortal)(Q, M)),
        (o[46] = Q),
        (o[47] = M),
        (o[48] = $))
      : ($ = o[48]),
    $
  );
}
function le(e) {
  return e.id;
}
var z, B, V, H, U, ue;
function W() {
  return (W = e(() => {
    ((z = S()),
      g(),
      l(),
      C(),
      b(),
      (B = v()),
      (V = p()),
      c(),
      O(),
      T(),
      d(),
      f(),
      w(),
      E(),
      _(),
      A(),
      D(),
      k(),
      L(),
      (H = y()),
      (U = `size-6 transition-transform duration-basic ease-enter-snappy focus-visible:ring-2 focus-visible:ring-ring active:scale-95`),
      (ue = 10));
  }))();
}
export { L as i, W as n, N as r, R as t };
//# sourceMappingURL=home-suggestion-surface-3c469c773f21.js.map
