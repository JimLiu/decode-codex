import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  LE as n,
  ME as r,
  Oin as i,
  Ott as a,
  PE as o,
  RE as s,
  Rin as c,
  Ucn as l,
  cfn as u,
  eln as d,
  ktt as f,
  sfn as p,
} from "./app-shared-122c56612a72.js";
import { bGt as m, vGt as h } from "./app-initial-69cd8dbddec5.js";
import { Xc as g, Zc as _ } from "./app-primary-1a9a7a89414a.js";
import { n as v, t as y } from "./right-panel-composer-overlay-89ea93325c48.js";
import { n as b, t as x } from "./content-quick-chat-overlay-f9a7399e37ff.js";
import { r as S, t as C } from "./composer-replacement-8411798564f0.js";
function w(e) {
  let i = (0, D.c)(29),
    {
      assetName: a,
      bottomContent: o,
      children: s,
      composerPresentation: l,
      contentOwnsHeader: u,
      contentRef: d,
      endContent: p,
      headerVariant: m,
      onClose: h,
      reserveBottomContentSpace: _,
      titleEndContent: v,
    } = e,
    y = u !== void 0 && u,
    b = _ === void 0 || _,
    x = c(),
    S;
  i[0] === h ? (S = i[1]) : ((S = () => h()), (i[0] = h), (i[1] = S));
  let C = (0, O.useEffectEvent)(S),
    w;
  i[2] === C
    ? (w = i[3])
    : ((w = () => {
        let e,
          t = (t) => {
            t.key !== `Escape` ||
              t.isComposing ||
              (clearTimeout(e),
              (e = setTimeout(() => {
                ((e = void 0), t.defaultPrevented || C());
              }, 0)));
          };
        return (
          window.addEventListener(`keydown`, t, { capture: !0 }),
          () => {
            (window.removeEventListener(`keydown`, t, { capture: !0 }),
              clearTimeout(e));
          }
        );
      }),
      (i[2] = C),
      (i[3] = w));
  let T;
  (i[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = []), (i[4] = T))
    : (T = i[4]),
    (0, O.useEffect)(w, T));
  let E =
      l === `inline` &&
      `pt-[var(--right-panel-composer-overlay-top-reserve,0px)] pb-[var(--right-panel-composer-overlay-reserve,0px)]`,
    A;
  i[5] === E
    ? (A = i[6])
    : ((A = t(`relative flex h-full min-h-0 flex-col bg-surface`, E)),
      (i[5] = E),
      (i[6] = A));
  let j;
  i[7] !== a ||
  i[8] !== y ||
  i[9] !== p ||
  i[10] !== m ||
  i[11] !== x ||
  i[12] !== h ||
  i[13] !== v
    ? ((j = y
        ? null
        : (0, k.jsxs)(`div`, {
            className: t(
              `flex h-toolbar shrink-0 items-center justify-between gap-4 border-b border-subtle px-3`,
              m === `document` && `bg-surface-elevated-secondary`,
            ),
            children: [
              (0, k.jsxs)(`div`, {
                className: `flex min-w-0 items-center gap-2`,
                children: [
                  (0, k.jsx)(r, {
                    "aria-label": x.formatMessage({
                      id: `appgenPage.filePreview.close`,
                      defaultMessage: `Close preview`,
                      description: `Accessible label for closing a Library file preview`,
                    }),
                    color: `ghost`,
                    size: `toolbar`,
                    uniform: !0,
                    onClick: h,
                    children: (0, k.jsx)(n, { asset: f }),
                  }),
                  (0, k.jsx)(`div`, {
                    className: `truncate text-sm font-medium text-default`,
                    children: a,
                  }),
                  v,
                ],
              }),
              p,
            ],
          })),
      (i[7] = a),
      (i[8] = y),
      (i[9] = p),
      (i[10] = m),
      (i[11] = x),
      (i[12] = h),
      (i[13] = v),
      (i[14] = j))
    : (j = i[14]);
  let M =
      o == null || l == null || l === `inline` || !b
        ? `h-full`
        : `h-[calc(100%_-_var(--right-panel-composer-overlay-reserve,0px))]`,
    N;
  i[15] === M ? (N = i[16]) : ((N = t(`min-h-0`, M)), (i[15] = M), (i[16] = N));
  let P;
  i[17] !== s || i[18] !== d || i[19] !== N
    ? ((P = (0, k.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, k.jsx)(`div`, { ref: d, className: N, children: s }),
      })),
      (i[17] = s),
      (i[18] = d),
      (i[19] = N),
      (i[20] = P))
    : (P = i[20]);
  let F;
  i[21] !== o || i[22] !== P || i[23] !== A || i[24] !== j
    ? ((F = (0, k.jsxs)(`div`, { className: A, children: [j, P, o] })),
      (i[21] = o),
      (i[22] = P),
      (i[23] = A),
      (i[24] = j),
      (i[25] = F))
    : (F = i[25]);
  let I;
  return (
    i[26] !== h || i[27] !== F
      ? ((I = (0, k.jsx)(g, { value: h, children: F })),
        (i[26] = h),
        (i[27] = F),
        (i[28] = I))
      : (I = i[28]),
    I
  );
}
function T(e) {
  let t = (0, D.c)(5),
    { children: n, isHidden: r } = e,
    i = r !== void 0 && r,
    a = c(),
    o = (0, O.useContext)(h),
    s;
  return (
    t[0] !== n || t[1] !== a || t[2] !== i || t[3] !== o
      ? ((s = (0, k.jsx)(C, {
          children: (e) => {
            let t = i || !e;
            return o == null
              ? (0, k.jsx)(`div`, {
                  className: `shrink-0 p-3`,
                  hidden: t,
                  inert: t,
                  children: n(void 0),
                })
              : (0, k.jsx)(x, {
                  composerOnly: !0,
                  isHidden: t,
                  persistPresentation: !1,
                  reserveContent: !1,
                  showHeader: !0,
                  title: a.formatMessage({
                    id: `libraryFilePreview.newChat`,
                    defaultMessage: `New chat`,
                    description: `Title of the floating chat composer in a Library file preview`,
                  }),
                  children: n,
                });
          },
        })),
        (t[0] = n),
        (t[1] = a),
        (t[2] = i),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
function E(e) {
  let t = (0, D.c)(3),
    { children: n, presentation: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i =
          r === `inline`
            ? (0, k.jsx)(`div`, { className: `shrink-0 p-3`, children: n })
            : (0, k.jsx)(y, { children: n })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = p()),
      a(),
      l(),
      (O = u()),
      i(),
      m(),
      _(),
      o(),
      s(),
      b(),
      v(),
      S(),
      (k = d()));
  }))();
}
export { A as i, T as n, w as r, E as t };
//# sourceMappingURL=preview-layout-cb3bcc02ceb2.js.map
