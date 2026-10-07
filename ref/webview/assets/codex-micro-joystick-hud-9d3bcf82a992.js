import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CT as t,
  Din as n,
  Hcn as r,
  Nin as i,
  Oin as a,
  Rin as ee,
  Ucn as te,
  eln as o,
  f7t as s,
  sfn as c,
  wT as l,
  y7t as u,
} from "./app-shared-122c56612a72.js";
import {
  H5 as d,
  P5 as f,
  vbn as p,
  ybn as m,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as h,
  t as g,
} from "./codex-micro-joystick-feedback-ebd6e9b85dcc.js";
import { n as _, t as ne } from "./check-lg-ee2771c993b0.js";
import {
  n as v,
  t as re,
} from "./codex-micro-analog-action-title-84eccf0bd1a6.js";
function y() {
  let e = (0, x.c)(4),
    t = u(g),
    n = u(f),
    { skills: r } = m(),
    i;
  return (
    e[0] !== t || e[1] !== n || e[2] !== r
      ? ((i = (0, S.jsx)(b, {
          feedback: t,
          isMappingEditorOpen: n,
          skills: r,
        })),
        (e[0] = t),
        (e[1] = n),
        (e[2] = r),
        (e[3] = i))
      : (i = e[3]),
    i
  );
}
function b(e) {
  let n = (0, x.c)(72),
    { feedback: a, isMappingEditorOpen: te, skills: o } = e,
    s = ee(),
    c = a.visible && !te,
    l = a.event.angle * Math.PI * 2,
    u = Math.min(a.event.distance, 1) * 13,
    d = a.status === `game-gesture`,
    f = d
      ? (a.gameActivationProgress ?? 0)
      : Math.min(a.event.distance / 0.5, 1),
    p;
  n[0] !== a.action || n[1] !== s || n[2] !== d || n[3] !== o
    ? ((p = d
        ? (0, S.jsx)(i, { ...C.miniGameTitle })
        : a.action == null
          ? (0, S.jsx)(i, {
              id: `codexMicro.joystickFeedback.unassignedTitle`,
              defaultMessage: `Unassigned`,
              description: `Action title shown for an unassigned Codex Micro joystick direction`,
            })
          : re(a.action, o, s)),
      (n[0] = a.action),
      (n[1] = s),
      (n[2] = d),
      (n[3] = o),
      (n[4] = p))
    : (p = n[4]);
  let m = p,
    h = C[a.status];
  a.status === `tracking` && a.action == null && (h = C.unassignedTracking);
  let g = a.status === `triggered`,
    _ = a.status === `unavailable`,
    v = g || d,
    y = !c,
    b = c ? `translate-y-0 opacity-100` : `-translate-y-1 opacity-0`,
    w;
  n[5] === b
    ? (w = n[6])
    : ((w = r(
        `pointer-events-none absolute top-14 left-1/2 z-[55] w-[min(19rem,calc(100%_-_2rem))] -translate-x-1/2 transition-[opacity,transform] duration-basic ease-out motion-reduce:translate-y-0 motion-reduce:transition-opacity`,
        b,
      )),
      (n[5] = b),
      (n[6] = w));
  let oe = a.status,
    T = v && `border-text-info/35 shadow-[0_10px_30px_rgba(30,88,190,0.18)]`,
    se = _ && `border-text-warning/35`,
    ce = !v && !_ && `border-default`,
    E;
  n[7] !== T || n[8] !== se || n[9] !== ce
    ? ((E = r(
        `flex items-center gap-3 rounded-2xl border bg-surface-elevated-secondary p-2.5 shadow-xl transition-[border-color,box-shadow] duration-basic ease-out`,
        T,
        se,
        ce,
      )),
      (n[7] = T),
      (n[8] = se),
      (n[9] = ce),
      (n[10] = E))
    : (E = n[10]);
  let le = v
      ? `border-text-info/45 shadow-[inset_0_0_0_1px_rgba(141,181,255,0.12),0_0_14px_rgba(91,141,235,0.18)]`
      : `border-default`,
    D;
  n[11] === le
    ? (D = n[12])
    : ((D = r(
        `relative size-14 shrink-0 overflow-hidden rounded-full border shadow-inner transition-[border-color,box-shadow] duration-basic ease-out`,
        le,
      )),
      (n[11] = le),
      (n[12] = D));
  let O, k, A;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, S.jsx)(`div`, {
        className: `absolute inset-[1.15rem] rounded-full border border-border/70`,
      })),
      (k = (0, S.jsx)(`div`, {
        className: `absolute top-1/2 right-2 left-2 h-px -translate-y-1/2 bg-border/45`,
      })),
      (A = (0, S.jsx)(`div`, {
        className: `absolute top-2 bottom-2 left-1/2 w-px -translate-x-1/2 bg-border/45`,
      })),
      (n[13] = O),
      (n[14] = k),
      (n[15] = A))
    : ((O = n[13]), (k = n[14]), (A = n[15]));
  let j = v && `bg-text-info shadow-[0_0_9px_rgba(91,141,235,0.72)]`,
    M = _ && `bg-text-warning`,
    N = !v && !_ && `bg-primary-solid`,
    P;
  n[16] !== j || n[17] !== M || n[18] !== N
    ? ((P = r(
        `absolute inset-0 m-auto size-2.5 rounded-full shadow-sm transition-[background-color,box-shadow,transform] duration-75 ease-out motion-reduce:transition-none`,
        j,
        M,
        N,
      )),
      (n[16] = j),
      (n[17] = M),
      (n[18] = N),
      (n[19] = P))
    : (P = n[19]);
  let F = `translate(${Math.cos(l) * u}px, ${Math.sin(l) * u}px)`,
    I;
  n[20] === F
    ? (I = n[21])
    : ((I = { transform: F }), (n[20] = F), (n[21] = I));
  let L;
  n[22] !== P || n[23] !== I
    ? ((L = (0, S.jsx)(`div`, { className: P, style: I })),
      (n[22] = P),
      (n[23] = I),
      (n[24] = L))
    : (L = n[24]);
  let R;
  n[25] !== D || n[26] !== L
    ? ((R = (0, S.jsxs)(`div`, { className: D, children: [O, k, A, L] })),
      (n[25] = D),
      (n[26] = L),
      (n[27] = R))
    : (R = n[27]);
  let z;
  n[28] !== a.direction || n[29] !== d
    ? ((z = (0, S.jsx)(`div`, {
        className: `flex items-center gap-1.5 text-[11px] font-medium text-tertiary`,
        children: d
          ? (0, S.jsx)(i, { ...C.gameGesture })
          : (0, S.jsxs)(S.Fragment, {
              children: [
                (0, S.jsx)(t, {
                  className: r(`size-3 shrink-0`, ie[a.direction]),
                }),
                (0, S.jsx)(`span`, {
                  children: (0, S.jsx)(i, { ...C[a.direction] }),
                }),
              ],
            }),
      })),
      (n[28] = a.direction),
      (n[29] = d),
      (n[30] = z))
    : (z = n[30]);
  let B;
  n[31] === m
    ? (B = n[32])
    : ((B = (0, S.jsx)(`div`, {
        className: `line-clamp-2 text-sm leading-4 font-medium text-default`,
        children: m,
      })),
      (n[31] = m),
      (n[32] = B));
  let V = ae[a.status],
    H;
  n[33] === V
    ? (H = n[34])
    : ((H = r(`flex min-h-4 items-center gap-1.5 text-xs`, V)),
      (n[33] = V),
      (n[34] = H));
  let U;
  n[35] === g
    ? (U = n[36])
    : ((U = g
        ? (0, S.jsx)(ne, { className: `size-3 shrink-0` })
        : (0, S.jsx)(`span`, {
            className: `size-1.5 shrink-0 rounded-full bg-current opacity-70`,
          })),
      (n[35] = g),
      (n[36] = U));
  let W;
  n[37] !== s || n[38] !== d || n[39] !== f
    ? ((W = d ? { progress: s.formatNumber(f, { style: `percent` }) } : void 0),
      (n[37] = s),
      (n[38] = d),
      (n[39] = f),
      (n[40] = W))
    : (W = n[40]);
  let G;
  n[41] !== h || n[42] !== W
    ? ((G = (0, S.jsx)(i, { ...h, values: W })),
      (n[41] = h),
      (n[42] = W),
      (n[43] = G))
    : (G = n[43]);
  let K;
  n[44] !== H || n[45] !== U || n[46] !== G
    ? ((K = (0, S.jsxs)(`div`, {
        "aria-atomic": `true`,
        "aria-live": `polite`,
        className: H,
        children: [U, G],
      })),
      (n[44] = H),
      (n[45] = U),
      (n[46] = G),
      (n[47] = K))
    : (K = n[47]);
  let q = v && `bg-text-info`,
    ue = _ && `bg-text-warning`,
    de = !v && !_ && `bg-text-tertiary/55`,
    J;
  n[48] !== q || n[49] !== ue || n[50] !== de
    ? ((J = r(
        `h-full origin-left rounded-full transition-[background-color,transform] duration-75 ease-out motion-reduce:transition-none`,
        q,
        ue,
        de,
      )),
      (n[48] = q),
      (n[49] = ue),
      (n[50] = de),
      (n[51] = J))
    : (J = n[51]);
  let fe = `scaleX(${f})`,
    Y;
  n[52] === fe
    ? (Y = n[53])
    : ((Y = { transform: fe }), (n[52] = fe), (n[53] = Y));
  let X;
  n[54] !== J || n[55] !== Y
    ? ((X = (0, S.jsx)(`div`, {
        className: `h-0.5 overflow-hidden rounded-full`,
        children: (0, S.jsx)(`div`, { className: J, style: Y }),
      })),
      (n[54] = J),
      (n[55] = Y),
      (n[56] = X))
    : (X = n[56]);
  let Z;
  n[57] !== z || n[58] !== B || n[59] !== K || n[60] !== X
    ? ((Z = (0, S.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-1.5`,
        children: [z, B, K, X],
      })),
      (n[57] = z),
      (n[58] = B),
      (n[59] = K),
      (n[60] = X),
      (n[61] = Z))
    : (Z = n[61]);
  let Q;
  n[62] !== R || n[63] !== Z || n[64] !== E
    ? ((Q = (0, S.jsxs)(`div`, { className: E, children: [R, Z] })),
      (n[62] = R),
      (n[63] = Z),
      (n[64] = E),
      (n[65] = Q))
    : (Q = n[65]);
  let $;
  return (
    n[66] !== a.status ||
    n[67] !== y ||
    n[68] !== Q ||
    n[69] !== w ||
    n[70] !== c
      ? (($ = (0, S.jsx)(`div`, {
          "aria-hidden": y,
          className: w,
          "data-status": oe,
          "data-visible": c,
          children: Q,
        })),
        (n[66] = a.status),
        (n[67] = y),
        (n[68] = Q),
        (n[69] = w),
        (n[70] = c),
        (n[71] = $))
      : ($ = n[71]),
    $
  );
}
var x, S, ie, ae, C;
function w() {
  return (w = e(() => {
    ((x = c()),
      te(),
      s(),
      a(),
      d(),
      l(),
      _(),
      p(),
      v(),
      h(),
      (S = o()),
      (ie = {
        up: ``,
        right: `rotate-90`,
        down: `rotate-180`,
        left: `-rotate-90`,
      }),
      (ae = {
        "game-gesture": `text-info`,
        tracking: `text-secondary`,
        triggered: `text-info`,
        unassigned: `text-secondary`,
        unavailable: `text-warning`,
      }),
      (C = n({
        miniGameTitle: {
          id: `codexMicro.joystickFeedback.miniGameTitle`,
          defaultMessage: `Mini-game`,
          description: `Title shown while the Codex Micro mini-game activation gesture is in progress`,
        },
        gameGesture: {
          id: `codexMicro.joystickFeedback.gameGesture`,
          defaultMessage: `Secret game`,
          description: `Category label shown while the Codex Micro mini-game activation gesture is in progress`,
        },
        "game-gesture": {
          id: `codexMicro.joystickFeedback.gameGestureProgress`,
          defaultMessage: `Keep circling · {progress}`,
          description: `Progress shown while circling the Codex Micro joystick to activate a mini-game`,
        },
        up: {
          id: `codexMicro.joystickFeedback.up`,
          defaultMessage: `Up`,
          description: `Up direction in the Codex Micro joystick feedback HUD`,
        },
        right: {
          id: `codexMicro.joystickFeedback.right`,
          defaultMessage: `Right`,
          description: `Right direction in the Codex Micro joystick feedback HUD`,
        },
        down: {
          id: `codexMicro.joystickFeedback.down`,
          defaultMessage: `Down`,
          description: `Down direction in the Codex Micro joystick feedback HUD`,
        },
        left: {
          id: `codexMicro.joystickFeedback.left`,
          defaultMessage: `Left`,
          description: `Left direction in the Codex Micro joystick feedback HUD`,
        },
        tracking: {
          id: `codexMicro.joystickFeedback.tracking`,
          defaultMessage: `Move farther to trigger`,
          description: `Feedback shown while moving the Codex Micro joystick toward an assigned action`,
        },
        triggered: {
          id: `codexMicro.joystickFeedback.triggered`,
          defaultMessage: `Triggered`,
          description: `Feedback shown when a Codex Micro joystick action has been dispatched`,
        },
        unassigned: {
          id: `codexMicro.joystickFeedback.unassigned`,
          defaultMessage: `Direction reached`,
          description: `Feedback shown when the Codex Micro joystick reaches an unassigned direction`,
        },
        unavailable: {
          id: `codexMicro.joystickFeedback.unavailable`,
          defaultMessage: `Shortcut unavailable`,
          description: `Feedback shown when a Codex Micro joystick action cannot be dispatched`,
        },
        unassignedTracking: {
          id: `codexMicro.joystickFeedback.unassignedTracking`,
          defaultMessage: `No shortcut configured`,
          description: `Feedback shown while moving the Codex Micro joystick toward an unassigned direction`,
        },
      })));
  }))();
}
w();
export { y as CodexMicroJoystickHud };
//# sourceMappingURL=codex-micro-joystick-hud-9d3bcf82a992.js.map
