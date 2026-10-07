import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  K4 as n,
  LE as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  RE as c,
  Rin as l,
  _E as u,
  blt as d,
  cC as f,
  cfn as p,
  cit as m,
  eln as h,
  ex as g,
  fit as _,
  gc as v,
  hE as y,
  hc as b,
  k4 as ee,
  lit as x,
  oC as te,
  ox as ne,
  pC as S,
  pit as C,
  q4 as re,
  sfn as w,
  vtt as T,
  xlt as E,
} from "./app-shared-122c56612a72.js";
import { Er as D, Tr as O } from "./app-initial-69cd8dbddec5.js";
import { n as k, t as A } from "./image-edit-toolbar-2aedf6299baf.js";
function j(e) {
  let t = (0, M.c)(19),
    {
      disabled: n,
      imageCount: i,
      isAnimated: o,
      onOpen: s,
      onShare: c,
      onShareAll: l,
      triggerButton: u,
    } = e,
    d = o !== void 0 && o,
    p;
  t[0] === s
    ? (p = t[1])
    : ((p = (e) => {
        e && s?.();
      }),
      (t[0] = s),
      (t[1] = p));
  let m;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, N.jsx)(r, { className: `text-gray-1000`, asset: C })),
      (t[2] = m))
    : (m = t[2]);
  let h;
  t[3] === d
    ? (h = t[4])
    : ((h = O({ isAnimated: d })), (t[3] = d), (t[4] = h));
  let g;
  t[5] === h.shareSelectionLabel
    ? (g = t[6])
    : ((g = (0, N.jsx)(a, { ...h.shareSelectionLabel })),
      (t[5] = h.shareSelectionLabel),
      (t[6] = g));
  let _;
  t[7] !== c || t[8] !== g
    ? ((_ = (0, N.jsx)(f.Item, { leftIcon: m, onSelect: c, children: g })),
      (t[7] = c),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] !== i || t[11] !== l
    ? ((v =
        l == null
          ? null
          : (0, N.jsx)(f.Item, {
              leftIcon: (0, N.jsx)(r, {
                className: `text-gray-1000`,
                asset: x,
              }),
              onSelect: l,
              children: (0, N.jsx)(a, {
                id: `imagePreview.shareSeries`,
                defaultMessage: `All {imageCount, plural, one {# image} other {# images}} in this series`,
                description: `Option in the generated-image Share dropdown that shares every completed image in the selected generation series. imageCount is the number of images included, always greater than one. Keep this menu label concise.`,
                values: { imageCount: i },
              }),
            })),
      (t[10] = i),
      (t[11] = l),
      (t[12] = v))
    : (v = t[12]);
  let y;
  return (
    t[13] !== n || t[14] !== p || t[15] !== _ || t[16] !== v || t[17] !== u
      ? ((y = (0, N.jsxs)(te, {
          align: `end`,
          disabled: n,
          triggerButton: u,
          onOpenChange: p,
          children: [_, v],
        })),
        (t[13] = n),
        (t[14] = p),
        (t[15] = _),
        (t[16] = v),
        (t[17] = u),
        (t[18] = y))
      : (y = t[18]),
    y
  );
}
var M, N;
function P() {
  return (P = e(() => {
    ((M = w()), _(), m(), o(), S(), c(), D(), (N = h()));
  }))();
}
function F(e) {
  let t = (0, I.c)(53),
    {
      downloadImageCount: o,
      floatingToolbarVariant: s,
      moreActions: c,
      isAnimated: u,
      isImageActionsDisabled: p,
      isUnifiedViewerEnabled: m,
      onDownload: h,
      onDownloadAll: _,
      onDownloadMenuOpen: v,
      onShare: x,
      onShareAll: S,
      onShareMenuOpen: C,
      saveAction: w,
      shareImageCount: T,
      showShareText: E,
    } = e,
    D = u !== void 0 && u,
    k = m !== void 0 && m,
    M = E !== void 0 && E,
    N = l(),
    [P, F] = (0, L.useState)(!1),
    z = `toolbar`;
  s != null && (z = s === `imageTools` ? `imageToolbar` : `composerSm`);
  let B;
  t[0] !== z ||
  t[1] !== s ||
  t[2] !== N ||
  t[3] !== p ||
  t[4] !== k ||
  t[5] !== x ||
  t[6] !== S ||
  t[7] !== M
    ? ((B = k
        ? (0, R.jsxs)(g, {
            "aria-label": N.formatMessage({
              id: `imageSidePanel.share`,
              defaultMessage: `Share`,
              description: `Label for the image viewer header button that opens sharing options for the currently displayed generated image.`,
            }),
            disabled: p,
            uniform: !M,
            onClick: S == null ? x : void 0,
            children: [
              (0, R.jsx)(y, { icon: { 16: n, 20: re } }),
              M
                ? (0, R.jsx)(a, {
                    id: `imageSidePanel.share`,
                    defaultMessage: `Share`,
                    description: `Label for the image viewer header button that opens sharing options for the currently displayed generated image.`,
                  })
                : null,
            ],
          })
        : (0, R.jsx)(i, {
            color: s == null ? `primary` : `ghostActive`,
            disabled: p,
            size: z,
            onClick: S == null ? x : void 0,
            children: (0, R.jsx)(a, {
              id: `imageSidePanel.share`,
              defaultMessage: `Share`,
              description: `Label for the image viewer header button that opens sharing options for the currently displayed generated image.`,
            }),
          })),
      (t[0] = z),
      (t[1] = s),
      (t[2] = N),
      (t[3] = p),
      (t[4] = k),
      (t[5] = x),
      (t[6] = S),
      (t[7] = M),
      (t[8] = B))
    : (B = t[8]);
  let V = B;
  if (x != null && S != null) {
    let e;
    (t[9] !== D ||
    t[10] !== p ||
    t[11] !== x ||
    t[12] !== S ||
    t[13] !== C ||
    t[14] !== V ||
    t[15] !== T
      ? ((e = (0, R.jsx)(j, {
          disabled: p,
          imageCount: T,
          isAnimated: D,
          onOpen: C,
          onShare: x,
          onShareAll: S,
          triggerButton: V,
        })),
        (t[9] = D),
        (t[10] = p),
        (t[11] = x),
        (t[12] = S),
        (t[13] = C),
        (t[14] = V),
        (t[15] = T),
        (t[16] = e))
      : (e = t[16]),
      (V = e));
  }
  if (s != null) {
    let e;
    (t[17] !== s || t[18] !== V
      ? ((e = (0, R.jsx)(A, { variant: s, children: V })),
        (t[17] = s),
        (t[18] = V),
        (t[19] = e))
      : (e = t[19]),
      (V = e));
  }
  let H;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = async (e) => {
        (F(!0),
          await e().finally(() => {
            F(!1);
          }));
      }),
      (t[20] = H))
    : (H = t[20]);
  let U = H,
    W;
  t[21] !== z ||
  t[22] !== o ||
  t[23] !== s ||
  t[24] !== N ||
  t[25] !== D ||
  t[26] !== P ||
  t[27] !== p ||
  t[28] !== k ||
  t[29] !== h ||
  t[30] !== _ ||
  t[31] !== v ||
  t[32] !== w
    ? ((W =
        _ != null && h != null
          ? (0, R.jsxs)(te, {
              align: `end`,
              disabled: p || P,
              onOpenChange: (e) => {
                e && v?.();
              },
              triggerButton: k
                ? (0, R.jsx)(g, {
                    "aria-label": N.formatMessage(
                      O({ isAnimated: D }).downloadLabel,
                    ),
                    disabled: p || P,
                    loading: P,
                    uniform: !0,
                    children: (0, R.jsx)(y, {
                      icon: { assets: { 16: b, 20: d } },
                    }),
                  })
                : (0, R.jsx)(i, {
                    "aria-label": N.formatMessage(
                      O({ isAnimated: D }).downloadLabel,
                    ),
                    color: s == null ? `ghost` : `ghostActive`,
                    disabled: p || P,
                    loading: P,
                    size: z,
                    uniform: !0,
                    children:
                      s === `compact`
                        ? (0, R.jsx)(r, { asset: b })
                        : (0, R.jsx)(ee, {}),
                  }),
              children: [
                (0, R.jsx)(f.Item, {
                  onSelect: () => void U(h),
                  children: (0, R.jsx)(a, {
                    ...O({ isAnimated: D }).downloadMenuLabel,
                  }),
                }),
                (0, R.jsx)(f.Item, {
                  onSelect: () => void U(_),
                  children: (0, R.jsx)(a, {
                    id: `imagePreview.downloadSeries`,
                    defaultMessage: `Download {count} images in this series`,
                    description: `Option in the generated-image Download dropdown that saves every completed image in the selected generation series. count is the number of images to download, always greater than one. Keep this menu label concise.`,
                    values: { count: o },
                  }),
                }),
              ],
            })
          : w),
      (t[21] = z),
      (t[22] = o),
      (t[23] = s),
      (t[24] = N),
      (t[25] = D),
      (t[26] = P),
      (t[27] = p),
      (t[28] = k),
      (t[29] = h),
      (t[30] = _),
      (t[31] = v),
      (t[32] = w),
      (t[33] = W))
    : (W = t[33]);
  let G = W;
  if (s != null && _ != null && h != null) {
    let e;
    (t[34] !== G || t[35] !== s
      ? ((e = (0, R.jsx)(A, { variant: s, children: G })),
        (t[34] = G),
        (t[35] = s),
        (t[36] = e))
      : (e = t[36]),
      (G = e));
  }
  let K = x == null ? null : V,
    q;
  t[37] !== G || t[38] !== K
    ? ((q = (0, R.jsxs)(R.Fragment, { children: [G, K] })),
      (t[37] = G),
      (t[38] = K),
      (t[39] = q))
    : (q = t[39]);
  let J = q,
    Y;
  t[40] !== s || t[41] !== c
    ? ((Y =
        c == null || s == null
          ? c
          : (0, R.jsx)(A, { variant: s, children: c })),
      (t[40] = s),
      (t[41] = c),
      (t[42] = Y))
    : (Y = t[42]);
  let X = Y,
    Z = x != null || G != null;
  if (!k || M) {
    let e;
    return (
      t[43] !== J || t[44] !== X
        ? ((e = (0, R.jsxs)(R.Fragment, { children: [J, X] })),
          (t[43] = J),
          (t[44] = X),
          (t[45] = e))
        : (e = t[45]),
      e
    );
  }
  let Q;
  t[46] !== Z || t[47] !== N || t[48] !== J
    ? ((Q = Z
        ? (0, R.jsx)(ne, {
            label: N.formatMessage({
              id: `imagePreview.headerActions`,
              defaultMessage: `Image actions`,
              description: `Accessible label for the image viewer's Share and Download actions group`,
            }),
            children: J,
          })
        : null),
      (t[46] = Z),
      (t[47] = N),
      (t[48] = J),
      (t[49] = Q))
    : (Q = t[49]);
  let $;
  return (
    t[50] !== Q || t[51] !== X
      ? (($ = (0, R.jsxs)(R.Fragment, { children: [Q, X] })),
        (t[50] = Q),
        (t[51] = X),
        (t[52] = $))
      : ($ = t[52]),
    $
  );
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = w()),
      v(),
      E(),
      (L = p()),
      o(),
      s(),
      S(),
      c(),
      T(),
      u(),
      D(),
      k(),
      t(),
      P(),
      (R = h()));
  }))();
}
export { P as i, z as n, j as r, F as t };
//# sourceMappingURL=header-actions-7301dc767b50.js.map
