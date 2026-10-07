import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Din as n,
  LE as r,
  ME as i,
  Nin as a,
  Oin as o,
  Ott as s,
  PE as c,
  QT as l,
  RE as u,
  Rin as d,
  V5t as f,
  XT as p,
  Y5t as m,
  cfn as h,
  eA as g,
  eln as _,
  hlt as v,
  ktt as y,
  mlt as b,
  ndn as x,
  sfn as S,
  tdn as C,
} from "./app-shared-122c56612a72.js";
import {
  CGt as w,
  FX as T,
  IX as E,
  wGt as D,
} from "./app-initial-69cd8dbddec5.js";
import { n as O, t as k } from "./use-command-hotkey-93eac5e896c5.js";
import {
  n as A,
  t as j,
} from "./use-hotkey-window-detail-layout-e44b296513ca.js";
import {
  n as M,
  t as N,
} from "./use-hotkey-window-dismiss-on-escape-38ad335c784b.js";
var P, F;
function I() {
  return (I = e(() => {
    (h(),
      (P = _()),
      (F = (e) =>
        (0, P.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, P.jsx)(`path`, {
            d: `M16.4182 13.5003C16.4182 13.0226 16.4177 12.7038 16.3977 12.4593C16.3784 12.2226 16.3439 12.1141 16.3088 12.0452C16.2128 11.8568 16.0597 11.7037 15.8713 11.6077C15.8025 11.5726 15.6939 11.5382 15.4573 11.5189C15.2127 11.4989 14.8939 11.4984 14.4163 11.4984H13.5002C13.0226 11.4984 12.7038 11.4989 12.4592 11.5189C12.2226 11.5382 12.114 11.5726 12.0452 11.6077C11.8568 11.7037 11.7037 11.8568 11.6077 12.0452C11.5726 12.1141 11.5381 12.2226 11.5188 12.4593C11.4988 12.7038 11.4983 13.0226 11.4983 13.5003V14.4163C11.4983 14.894 11.4988 15.2128 11.5188 15.4573C11.5381 15.694 11.5726 15.8025 11.6077 15.8714C11.7037 16.0598 11.8568 16.2129 12.0452 16.3089C12.114 16.344 12.2226 16.3784 12.4592 16.3978C12.7038 16.4177 13.0226 16.4183 13.5002 16.4183H14.4163C14.8939 16.4183 15.2127 16.4177 15.4573 16.3978C15.6939 16.3784 15.8025 16.344 15.8713 16.3089C16.0597 16.2129 16.2128 16.0598 16.3088 15.8714C16.3439 15.8025 16.3784 15.694 16.3977 15.4573C16.4177 15.2128 16.4182 14.894 16.4182 14.4163V13.5003ZM6.41821 10.0003V8.41632C6.41821 8.19406 6.41781 7.987 6.43188 7.81476C6.44661 7.63486 6.48034 7.43489 6.5813 7.23663L6.63892 7.13312C6.78288 6.89835 6.98984 6.70708 7.23657 6.58136C7.43483 6.4804 7.6348 6.44667 7.8147 6.43195C7.98693 6.41787 8.194 6.41827 8.41626 6.41827H10.0002C10.3674 6.41845 10.6653 6.71615 10.6653 7.08331C10.6653 7.45047 10.3674 7.74818 10.0002 7.74835H8.41626C8.17213 7.74835 8.02865 7.74852 7.9231 7.75714C7.87389 7.76117 7.84807 7.76629 7.83716 7.76886L7.79712 7.79718C7.78556 7.80873 7.77662 7.82267 7.7688 7.83722C7.76623 7.84813 7.76111 7.87395 7.75708 7.92316C7.74846 8.02871 7.74829 8.17219 7.74829 8.41632V10.0003C7.74812 10.3674 7.45041 10.6653 7.08325 10.6653C6.71609 10.6653 6.41839 10.3674 6.41821 10.0003ZM16.0012 6.66632C16.001 5.19279 14.8068 3.99835 13.3333 3.99835H8.66626C7.7221 3.99835 7.0539 3.99865 6.53149 4.04132C6.01679 4.08337 5.70247 4.16344 5.45532 4.28937C4.95324 4.54519 4.54513 4.9533 4.28931 5.45538C4.16338 5.70253 4.08331 6.01685 4.04126 6.53156C3.99858 7.05396 3.99829 7.72216 3.99829 8.66632V13.3333C3.99829 14.8069 5.19273 16.0011 6.66626 16.0013C7.03342 16.0013 7.33112 16.2992 7.3313 16.6663C7.3313 17.0336 7.03353 17.3314 6.66626 17.3314C4.45819 17.3312 2.66821 15.5414 2.66821 13.3333V8.66632C2.66821 7.74403 2.66793 7.01229 2.71606 6.42316C2.76482 5.8264 2.86655 5.31763 3.10376 4.85187C3.48709 4.09953 4.09947 3.48715 4.85181 3.10382C5.31757 2.86661 5.82634 2.76488 6.4231 2.71613C7.01223 2.66799 7.74397 2.66827 8.66626 2.66827H13.3333C15.5414 2.66827 17.3311 4.45825 17.3313 6.66632C17.3313 7.03359 17.0335 7.33136 16.6663 7.33136C16.2991 7.33118 16.0012 7.03348 16.0012 6.66632ZM17.7483 14.4163C17.7483 14.8721 17.7483 15.2545 17.7229 15.5657C17.6968 15.8845 17.6408 16.1875 17.4944 16.4749C17.2708 16.9136 16.9136 17.2709 16.4749 17.4944C16.1874 17.6408 15.8845 17.6969 15.5657 17.723C15.2544 17.7484 14.872 17.7484 14.4163 17.7484H13.5002C13.0445 17.7484 12.6621 17.7484 12.3508 17.723C12.032 17.6969 11.7291 17.6408 11.4417 17.4944C11.0029 17.2709 10.6457 16.9136 10.4221 16.4749C10.2757 16.1875 10.2197 15.8845 10.1936 15.5657C10.1682 15.2545 10.1682 14.8721 10.1682 14.4163V13.5003C10.1682 13.0446 10.1682 12.6622 10.1936 12.3509C10.2197 12.0321 10.2757 11.7292 10.4221 11.4417C10.6457 11.003 11.0029 10.6457 11.4417 10.4222C11.7291 10.2758 12.032 10.2197 12.3508 10.1937C12.6621 10.1682 13.0445 10.1683 13.5002 10.1683H14.4163C14.872 10.1683 15.2544 10.1682 15.5657 10.1937C15.8845 10.2197 16.1874 10.2758 16.4749 10.4222C16.9136 10.6457 17.2708 11.003 17.4944 11.4417C17.6408 11.7291 17.6968 12.0321 17.7229 12.3509C17.7483 12.6622 17.7483 13.0446 17.7483 13.5003V14.4163Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function L(e) {
  let t = (0, V.c)(21),
    {
      title: n,
      onDismiss: o,
      onBack: s,
      showDismissButton: c,
      reserveWindowControlsSafeArea: l,
      rightActions: u,
    } = e,
    f = c === void 0 || c,
    m = l !== void 0 && l,
    h = d(),
    g = D(),
    _ = m ? g.left : 0,
    v = m ? g.right : 0,
    x = _ + 12,
    S = v + 12,
    C = x + (f ? (s == null ? 52 : 84) : 0),
    w = S + 84,
    T;
  t[0] !== C || t[1] !== w
    ? ((T = { left: C, right: w }), (t[0] = C), (t[1] = w), (t[2] = T))
    : (T = t[2]);
  let E;
  t[3] !== T || t[4] !== n
    ? ((E = (0, H.jsx)(`div`, {
        className: `absolute inset-y-0 flex items-center justify-center text-base font-medium text-text/60 select-none`,
        style: T,
        children: n,
      })),
      (t[3] = T),
      (t[4] = n),
      (t[5] = E))
    : (E = t[5]);
  let O;
  t[6] !== h || t[7] !== x || t[8] !== s || t[9] !== o || t[10] !== f
    ? ((O = f
        ? (0, H.jsxs)(`div`, {
            className: `absolute flex items-center gap-0`,
            style: { left: x },
            children: [
              (0, H.jsx)(p, {
                tooltipContent: (0, H.jsx)(a, { ...U.dismiss }),
                delayOpen: !0,
                children: (0, H.jsx)(i, {
                  uniform: !0,
                  size: `toolbar`,
                  color: `ghost`,
                  "aria-label": h.formatMessage(U.dismiss),
                  onClick: o,
                  children: (0, H.jsx)(r, { "aria-hidden": !1, asset: y }),
                }),
              }),
              s == null
                ? null
                : (0, H.jsx)(p, {
                    tooltipContent: (0, H.jsx)(a, { ...U.back }),
                    delayOpen: !0,
                    children: (0, H.jsx)(i, {
                      uniform: !0,
                      size: `toolbar`,
                      color: `ghost`,
                      "aria-label": h.formatMessage(U.back),
                      onClick: s,
                      children: (0, H.jsx)(r, { "aria-hidden": !1, asset: b }),
                    }),
                  }),
            ],
          })
        : null),
      (t[6] = h),
      (t[7] = x),
      (t[8] = s),
      (t[9] = o),
      (t[10] = f),
      (t[11] = O))
    : (O = t[11]);
  let k;
  t[12] === S ? (k = t[13]) : ((k = { right: S }), (t[12] = S), (t[13] = k));
  let A;
  t[14] !== u || t[15] !== k
    ? ((A = (0, H.jsx)(`div`, {
        className: `absolute flex items-center gap-0`,
        style: k,
        children: u,
      })),
      (t[14] = u),
      (t[15] = k),
      (t[16] = A))
    : (A = t[16]);
  let j;
  return (
    t[17] !== E || t[18] !== O || t[19] !== A
      ? ((j = (0, H.jsxs)(`div`, {
          className: `relative flex h-toolbar-sm items-center justify-center px-3 draggable`,
          children: [E, O, A],
        })),
        (t[17] = E),
        (t[18] = O),
        (t[19] = A),
        (t[20] = j))
      : (j = t[20]),
    j
  );
}
function R(e) {
  let t = (0, V.c)(19),
    { title: n, mainWindowPath: r, canCollapseToHome: o, onBack: s } = e,
    c = o === void 0 || o,
    l = d(),
    u;
  t[0] !== c || t[1] !== l
    ? ((u = c
        ? (0, H.jsx)(p, {
            tooltipContent: (0, H.jsx)(a, { ...U.newThread }),
            delayOpen: !0,
            children: (0, H.jsx)(i, {
              uniform: !0,
              size: `toolbar`,
              color: `ghost`,
              "aria-label": l.formatMessage(U.newThread),
              onClick: z,
              children: (0, H.jsx)(T, { className: `icon-sm` }),
            }),
          })
        : null),
      (t[0] = c),
      (t[1] = l),
      (t[2] = u))
    : (u = t[2]);
  let f;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, H.jsx)(a, { ...U.openInMainWindow })), (t[3] = f))
    : (f = t[3]);
  let m;
  t[4] === l
    ? (m = t[5])
    : ((m = l.formatMessage(U.openInMainWindow)), (t[4] = l), (t[5] = m));
  let h;
  t[6] === r
    ? (h = t[7])
    : ((h = () => {
        x.dispatchMessage(`open-in-main-window`, { path: r });
      }),
      (t[6] = r),
      (t[7] = h));
  let g;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, H.jsx)(F, { className: `icon-sm` })), (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] !== m || t[10] !== h
    ? ((_ = (0, H.jsx)(p, {
        tooltipContent: f,
        delayOpen: !0,
        children: (0, H.jsx)(i, {
          uniform: !0,
          size: `toolbar`,
          color: `ghost`,
          "aria-label": m,
          onClick: h,
          children: g,
        }),
      })),
      (t[9] = m),
      (t[10] = h),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  t[12] !== u || t[13] !== _
    ? ((v = (0, H.jsxs)(H.Fragment, { children: [u, _] })),
      (t[12] = u),
      (t[13] = _),
      (t[14] = v))
    : (v = t[14]);
  let y;
  return (
    t[15] !== s || t[16] !== v || t[17] !== n
      ? ((y = (0, H.jsx)(L, {
          title: n,
          onDismiss: B,
          onBack: s,
          rightActions: v,
        })),
        (t[15] = s),
        (t[16] = v),
        (t[17] = n),
        (t[18] = y))
      : (y = t[18]),
    y
  );
}
function z() {
  t.hotkeyWindowHotkeys?.collapseToHome();
}
function B() {
  t.hotkeyWindowHotkeys?.dismiss();
}
var V, H, U;
function W() {
  return (W = e(() => {
    ((V = S()),
      v(),
      s(),
      o(),
      w(),
      c(),
      u(),
      l(),
      E(),
      I(),
      C(),
      g(),
      (H = _()),
      (U = n({
        back: {
          id: `hotkeyWindow.threadPage.back`,
          defaultMessage: `Back`,
          description: `Tooltip label for returning to the parent thread`,
        },
        dismiss: {
          id: `hotkeyWindow.dismiss`,
          defaultMessage: `Dismiss Popout Window`,
          description: `Tooltip label for dismissing the hotkey window`,
        },
        newThread: {
          id: `hotkeyWindow.threadPage.newButton`,
          defaultMessage: `Start New Chat`,
          description: `Tooltip label for the hotkey window header button that returns to hotkey window home`,
        },
        openInMainWindow: {
          id: `hotkeyWindow.threadPage.openInMainWindow`,
          defaultMessage: `Open in Main Window`,
          description: `Tooltip label for the hotkey window header button that opens the current page in the main app window`,
        },
      })));
  }))();
}
function G() {
  let e = (0, q.c)(7);
  M();
  let [t, n] = (0, J.useState)(null),
    r = t != null && t.canCollapseToHome !== !1,
    i;
  (e[0] === r
    ? (i = e[1])
    : ((i = { commandId: `newTask`, enabled: r, onKeyDown: K }),
      (e[0] = r),
      (e[1] = i)),
    O(i));
  let a;
  e[2] === t
    ? (a = e[3])
    : ((a =
        t == null
          ? null
          : (0, Y.jsx)(R, {
              title: t.title,
              mainWindowPath: t.mainWindowPath,
              canCollapseToHome: t.canCollapseToHome !== !1,
              onBack: t.onBack,
            })),
      (e[2] = t),
      (e[3] = a));
  let o;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Y.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, Y.jsx)(f, {}),
      })),
      (e[4] = o))
    : (o = e[4]);
  let s;
  return (
    e[5] === a
      ? (s = e[6])
      : ((s = (0, Y.jsx)(j.Provider, {
          value: n,
          children: (0, Y.jsxs)(`div`, {
            className: `flex h-full w-full flex-col overflow-hidden rounded-2xl border border-subtle bg-surface`,
            children: [a, o],
          }),
        })),
        (e[5] = a),
        (e[6] = s)),
    s
  );
}
function K(e) {
  (e.preventDefault(),
    e.stopPropagation(),
    t.hotkeyWindowHotkeys?.collapseToHome());
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = S()), (J = h()), m(), k(), g(), W(), A(), N(), (Y = _()));
  }))();
}
X();
export { G as HotkeyWindowDetailLayout };
//# sourceMappingURL=hotkey-window-detail-layout-4f2ab4150707.js.map
