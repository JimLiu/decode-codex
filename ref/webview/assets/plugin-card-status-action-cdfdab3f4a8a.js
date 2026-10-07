import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Am as t,
  B8 as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Rin as s,
  U3 as c,
  Y5t as l,
  cC as u,
  eln as d,
  jm as f,
  oC as p,
  pC as m,
  q4 as h,
  rtt as g,
  sfn as _,
  t7t as v,
  vtt as y,
} from "./app-shared-122c56612a72.js";
import { ps as b } from "./app-initial-69cd8dbddec5.js";
function x(e) {
  let a = (0, T.c)(40),
    {
      alwaysShowMenu: o,
      menuVariant: l,
      children: d,
      isUninstallDisabled: f,
      isUninstalling: m,
      onManage: _,
      manageTo: y,
      onShare: x,
      onUninstall: O,
      onTryInChat: k,
      uninstallMenuLabel: A,
    } = e,
    j = o !== void 0 && o,
    M = l === void 0 ? `default` : l,
    N = s(),
    P = v(y ?? `/plugins`);
  if (m && !j) {
    let e;
    return (
      a[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, E.jsx)(r, {
            className: `disabled:opacity-100`,
            color: `ghost`,
            disabled: !0,
            size: `toolbar`,
            children: (0, E.jsx)(i, {
              id: `plugins.card.uninstalling`,
              defaultMessage: `Uninstalling`,
              description: `Plugin card action while uninstall is in progress`,
            }),
          })),
          (a[0] = e))
        : (e = a[0]),
      e
    );
  }
  let F = k != null || x != null || _ != null || d != null,
    I = O != null || f;
  if (!F && !I) {
    let e;
    return (
      a[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, E.jsx)(`span`, {
            "aria-hidden": !0,
            className: `h-7 w-7 shrink-0`,
          })),
          (a[1] = e))
        : (e = a[1]),
      e
    );
  }
  if (
    !j &&
    _ != null &&
    y == null &&
    k == null &&
    x == null &&
    d == null &&
    !I
  ) {
    let e;
    a[2] === _
      ? (e = a[3])
      : ((e = (e) => {
          (e.stopPropagation(), _());
        }),
        (a[2] = _),
        (a[3] = e));
    let t;
    a[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, E.jsx)(i, {
          id: `plugins.card.manage`,
          defaultMessage: `Manage`,
          description: `Menu item label for managing an installed plugin`,
        })),
        (a[4] = t))
      : (t = a[4]);
    let n;
    return (
      a[5] === e
        ? (n = a[6])
        : ((n = (0, E.jsx)(r, {
            color: `ghost`,
            size: `toolbar`,
            onClick: e,
            onKeyDown: w,
            children: t,
          })),
          (a[5] = e),
          (a[6] = n)),
      n
    );
  }
  let L = M === "default",
    R = D[M],
    z = M === `sidebar` ? `transparent` : `ghost`,
    B;
  a[7] === N
    ? (B = a[8])
    : ((B = N.formatMessage({
        id: `plugins.card.moreActions`,
        defaultMessage: `More actions`,
        description: `Aria label for the more actions menu in an installed plugin card`,
      })),
      (a[7] = N),
      (a[8] = B));
  let V;
  a[9] !== m || a[10] !== L || a[11] !== R || a[12] !== z || a[13] !== B
    ? ((V = (0, E.jsx)(t, {
        disabled: m,
        pill: L,
        size: R,
        variant: z,
        label: B,
      })),
      (a[9] = m),
      (a[10] = L),
      (a[11] = R),
      (a[12] = z),
      (a[13] = B),
      (a[14] = V))
    : (V = a[14]);
  let H;
  a[15] === k
    ? (H = a[16])
    : ((H =
        k == null
          ? null
          : (0, E.jsx)(u.Item, {
              leftIcon: (0, E.jsx)(c, {}),
              onSelect: k,
              children: (0, E.jsx)(i, {
                id: `plugins.card.tryInChat`,
                defaultMessage: `Try now`,
                description: `Menu item label for trying an installed plugin in task`,
              }),
            })),
      (a[15] = k),
      (a[16] = H));
  let U;
  a[17] === x
    ? (U = a[18])
    : ((U =
        x == null
          ? null
          : (0, E.jsx)(u.Item, {
              leftIcon: (0, E.jsx)(h, {}),
              onSelect: x,
              children: (0, E.jsx)(i, {
                id: `plugins.card.shareMenuItem`,
                defaultMessage: `Share`,
                description: `Menu item label for sharing a locally editable plugin`,
              }),
            })),
      (a[17] = x),
      (a[18] = U));
  let W;
  a[19] !== P || a[20] !== y || a[21] !== _
    ? ((W =
        _ == null
          ? null
          : (0, E.jsx)(u.Item, {
              leftIcon: (0, E.jsx)(n, {}),
              href: y == null ? void 0 : P,
              onClick: y == null ? void 0 : (e) => b(e, _),
              onSelect: y == null ? _ : void 0,
              children: (0, E.jsx)(i, {
                id: `plugins.card.manage`,
                defaultMessage: `Manage`,
                description: `Menu item label for managing an installed plugin`,
              }),
            })),
      (a[19] = P),
      (a[20] = y),
      (a[21] = _),
      (a[22] = W))
    : (W = a[22]);
  let G;
  a[23] !== F || a[24] !== I || a[25] !== M
    ? ((G = M !== `settings` && I && F ? (0, E.jsx)(u.Separator, {}) : null),
      (a[23] = F),
      (a[24] = I),
      (a[25] = M),
      (a[26] = G))
    : (G = a[26]);
  let K;
  a[27] !== I || a[28] !== f || a[29] !== O || a[30] !== A
    ? ((K = I
        ? (0, E.jsx)(u.Item, {
            leftIcon: (0, E.jsx)(g, {}),
            disabled: f,
            onSelect: O,
            tone: `danger`,
            children: A,
          })
        : null),
      (a[27] = I),
      (a[28] = f),
      (a[29] = O),
      (a[30] = A),
      (a[31] = K))
    : (K = a[31]);
  let q;
  return (
    a[32] !== d ||
    a[33] !== W ||
    a[34] !== G ||
    a[35] !== K ||
    a[36] !== V ||
    a[37] !== H ||
    a[38] !== U
      ? ((q = (0, E.jsx)(`div`, {
          className: `flex h-token-button-composer shrink-0 items-center justify-end gap-2`,
          role: `presentation`,
          onClick: C,
          onKeyDown: S,
          children: (0, E.jsxs)(p, {
            align: `end`,
            contentWidth: `icon`,
            triggerButton: V,
            children: [H, U, W, d, G, K],
          }),
        })),
        (a[32] = d),
        (a[33] = W),
        (a[34] = G),
        (a[35] = K),
        (a[36] = V),
        (a[37] = H),
        (a[38] = U),
        (a[39] = q))
      : (q = a[39]),
    q
  );
}
function S(e) {
  e.stopPropagation();
}
function C(e) {
  e.stopPropagation();
}
function w(e) {
  return e.stopPropagation();
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = _()),
      a(),
      l(),
      o(),
      m(),
      y(),
      f(),
      (E = d()),
      (D = { default: `toolbar`, settings: `md`, sidebar: `3xs` }));
  }))();
}
export { O as n, x as t };
//# sourceMappingURL=plugin-card-status-action-cdfdab3f4a8a.js.map
