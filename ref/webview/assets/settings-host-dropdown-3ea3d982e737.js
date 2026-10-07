import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dqt as t,
  KNt as n,
  ME as r,
  Mst as i,
  Nin as a,
  Nst as o,
  Oin as s,
  PE as c,
  QT as l,
  Rin as u,
  XT as d,
  cC as f,
  eln as p,
  m8 as m,
  oC as h,
  pC as g,
  sfn as _,
  vtt as v,
} from "./app-shared-122c56612a72.js";
import {
  FJ as y,
  GD as b,
  HD as x,
  IJ as S,
  hP as C,
  mP as w,
} from "./app-initial-69cd8dbddec5.js";
function T(e) {
  let n = (0, O.c)(34),
    {
      connectedRemoteConnections: o,
      disabled: s,
      includeLocalHost: c,
      onSelectHost: l,
      selectedHostId: d,
      align: p,
      contentWidth: g,
      localIcon: _,
      localLabel: v,
      showConnectedIndicator: b,
      triggerVariant: S,
    } = e,
    C = s !== void 0 && s,
    T = c === void 0 || c,
    A = _ === void 0 ? w : _,
    j = b !== void 0 && b,
    M = S === void 0 ? `selected-host` : S,
    N = u(),
    P;
  n[0] !== o || n[1] !== d
    ? ((P = o.find((e) => e.hostId === d) ?? null),
      (n[0] = o),
      (n[1] = d),
      (n[2] = P))
    : (P = n[2]);
  let F = P,
    I;
  n[3] !== N || n[4] !== v
    ? ((I =
        v ??
        N.formatMessage({
          id: `settings.hostDropdown.local`,
          defaultMessage: `Local`,
          description: `Label for the local host in settings connection dropdowns`,
        })),
      (n[3] = N),
      (n[4] = v),
      (n[5] = I))
    : (I = n[5]);
  let L = I,
    R = F?.displayName ?? L,
    z;
  n[6] !== T || n[7] !== L
    ? ((z = T ? [{ hostId: t, displayName: L }] : []),
      (n[6] = T),
      (n[7] = L),
      (n[8] = z))
    : (z = n[8]);
  let B;
  n[9] !== o || n[10] !== z
    ? ((B = [...z, ...o]), (n[9] = o), (n[10] = z), (n[11] = B))
    : (B = n[11]);
  let V = B,
    H;
  n[12] === N
    ? (H = n[13])
    : ((H = N.formatMessage({
        id: `settings.hostDropdown.filter`,
        defaultMessage: `Filter settings by host`,
        description: `Tooltip and accessible label for the settings host filter dropdown button`,
      })),
      (n[12] = N),
      (n[13] = H));
  let U = H,
    W;
  n[14] !== A ||
  n[15] !== C ||
  n[16] !== U ||
  n[17] !== R ||
  n[18] !== F ||
  n[19] !== j ||
  n[20] !== M
    ? ((W =
        M === `filter`
          ? (0, k.jsx)(E, {
              cloneCustomTrigger: !0,
              disabled: C,
              tooltipContent: U,
              children: (0, k.jsx)(r, {
                className: `sidebar-icon-button sidebar-hover-icon-button-tint`,
                "aria-label": U,
                color: `ghostMuted`,
                disabled: C,
                size: `compact`,
                uniform: !0,
                children: (0, k.jsx)(m, {}),
              }),
            })
          : (0, k.jsxs)(x, {
              disabled: C,
              chevronClassName: C ? `hidden` : void 0,
              children: [
                F == null
                  ? (0, k.jsx)(A, {
                      className: `icon-xs shrink-0 text-default`,
                    })
                  : (0, k.jsx)(y, {
                      className: `icon-xs shrink-0`,
                      hostId: F.hostId,
                    }),
                (0, k.jsx)(`span`, {
                  className: `truncate text-start text-default`,
                  children: R,
                }),
                F != null && j ? (0, k.jsx)(D, {}) : null,
              ],
            })),
      (n[14] = A),
      (n[15] = C),
      (n[16] = U),
      (n[17] = R),
      (n[18] = F),
      (n[19] = j),
      (n[20] = M),
      (n[21] = W))
    : (W = n[21]);
  let G = W;
  if (C) return G;
  let K = p ?? `end`,
    q = g ?? `menuWide`,
    J;
  n[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, k.jsx)(f.Title, {
        children: (0, k.jsx)(a, {
          id: `settings.hostDropdown.title`,
          defaultMessage: `Host`,
          description: `Title for the Host dropdown shown in settings pages`,
        }),
      })),
      (n[22] = J))
    : (J = n[22]);
  let Y;
  n[23] !== A || n[24] !== V || n[25] !== l || n[26] !== d || n[27] !== j
    ? ((Y = (0, k.jsx)(f.Section, {
        className: `max-h-40 overflow-y-auto`,
        children: V.map((e) =>
          (0, k.jsx)(
            f.Item,
            {
              rightIconAsset: e.hostId === d ? i : void 0,
              onSelect: () => {
                l(e.hostId);
              },
              children: (0, k.jsxs)(`span`, {
                className: `flex min-w-0 items-center gap-2`,
                children: [
                  e.hostId === `local`
                    ? (0, k.jsx)(A, { className: `icon-xs shrink-0` })
                    : (0, k.jsx)(y, {
                        className: `icon-xs shrink-0`,
                        hostId: e.hostId,
                      }),
                  (0, k.jsx)(`span`, {
                    className: `truncate`,
                    children: e.displayName,
                  }),
                  e.hostId !== `local` && j ? (0, k.jsx)(D, {}) : null,
                ],
              }),
            },
            e.hostId,
          ),
        ),
      })),
      (n[23] = A),
      (n[24] = V),
      (n[25] = l),
      (n[26] = d),
      (n[27] = j),
      (n[28] = Y))
    : (Y = n[28]);
  let X;
  return (
    n[29] !== K || n[30] !== q || n[31] !== Y || n[32] !== G
      ? ((X = (0, k.jsxs)(h, {
          align: K,
          contentWidth: q,
          triggerButton: G,
          children: [J, Y],
        })),
        (n[29] = K),
        (n[30] = q),
        (n[31] = Y),
        (n[32] = G),
        (n[33] = X))
      : (X = n[33]),
    X
  );
}
function E(e) {
  let t = (0, O.c)(3),
    n = e[`aria-expanded`] === !0,
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = (0, k.jsx)(d, { ...e, triggerPopupOpen: n })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function D() {
  let e = (0, O.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, k.jsx)(`span`, {
          "aria-hidden": !0,
          className: `block size-2 shrink-0 rounded-full bg-green-500`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var O, k;
function A() {
  return (A = e(() => {
    ((O = _()), o(), s(), c(), g(), v(), l(), C(), S(), n(), b(), (k = p()));
  }))();
}
export { A as n, T as t };
//# sourceMappingURL=settings-host-dropdown-3ea3d982e737.js.map
