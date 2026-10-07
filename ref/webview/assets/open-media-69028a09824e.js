import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FKt as t,
  IKt as n,
  Oin as r,
  PKt as i,
  RKt as a,
  Rin as o,
  V0t as s,
  cfn as c,
  eln as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import { Ma as d, Na as f } from "./app-initial-69cd8dbddec5.js";
import { n as p, t as m } from "./player-3b715a8ad758.js";
function h(e) {
  return {
    currentTime: e.currentTime,
    paused: e.paused,
    muted: e.muted,
    volume: e.volume,
    playbackRate: e.playbackRate,
  };
}
function g(e, t) {
  ((e.muted = t.muted),
    (e.volume = t.volume),
    (e.playbackRate = t.playbackRate),
    (e.currentTime = t.currentTime),
    t.paused ? e.pause() : e.play().catch(() => {}));
}
function _(e) {
  let t = (0, v.c)(36),
    { media: n, onDismiss: r, allowFullscreen: i } = e,
    a = i === void 0 || i,
    s = o(),
    [c, l] = (0, y.useState)(!0),
    u = (0, y.useRef)(null),
    f = (0, y.useRef)(null),
    p,
    _;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => () => {
        u.current == null &&
          f.current != null &&
          ((u.current = { failed: !1, playback: h(f.current) }),
          f.current.pause());
      }),
      (_ = []),
      (t[0] = p),
      (t[1] = _))
    : ((p = t[0]), (_ = t[1])),
    (0, y.useLayoutEffect)(p, _));
  let x;
  t[2] === n.playback
    ? (x = t[3])
    : ((x = (e) => {
        let t = f.current == null ? n.playback : h(f.current);
        (f.current?.pause(), (u.current = { failed: e, playback: t }), l(!1));
      }),
      (t[2] = n.playback),
      (t[3] = x));
  let S = x,
    C;
  t[4] !== s || t[5] !== n.kind
    ? ((C =
        n.kind === `video`
          ? s.formatMessage({
              id: `chatgpt.videoLightbox.close`,
              defaultMessage: `Close video player`,
              description: `Accessible label of the button closing the video lightbox`,
            })
          : void 0),
      (t[4] = s),
      (t[5] = n.kind),
      (t[6] = C))
    : (C = t[6]);
  let w;
  t[7] !== s || t[8] !== n.kind
    ? ((w =
        n.kind === `video`
          ? s.formatMessage({
              id: `chatgpt.videoLightbox.dialogLabel`,
              defaultMessage: `Video player`,
              description: `Accessible label of the video lightbox dialog`,
            })
          : void 0),
      (t[7] = s),
      (t[8] = n.kind),
      (t[9] = w))
    : (w = t[9]);
  let T = n.kind === `image`,
    E = n.kind === `image`,
    D;
  t[10] === S ? (D = t[11]) : ((D = () => S(!0)), (t[10] = S), (t[11] = D));
  let O;
  t[12] !== n.playback || t[13] !== r
    ? ((O = (e) => {
        e.preventDefault();
        let t = u.current ?? {
          failed: !1,
          playback: f.current == null ? n.playback : h(f.current),
        };
        (f.current?.pause(), r(t));
      }),
      (t[12] = n.playback),
      (t[13] = r),
      (t[14] = O))
    : (O = t[14]);
  let k;
  t[15] === S
    ? (k = t[16])
    : ((k = (e) => {
        e || S(!1);
      }),
      (t[15] = S),
      (t[16] = k));
  let A;
  t[17] !== a ||
  t[18] !== S ||
  t[19] !== n.alt ||
  t[20] !== n.kind ||
  t[21] !== n.playback ||
  t[22] !== n.src
    ? ((A =
        n.kind === `video`
          ? (0, b.jsx)(m, {
              allowWide: !0,
              allowFullscreen: a,
              sizing: `container`,
              src: n.src,
              label: n.alt,
              onError: () => S(!0),
              onLoadedMetadata: (e) => {
                ((f.current = e), n.playback != null && g(e, n.playback));
              },
            })
          : void 0),
      (t[17] = a),
      (t[18] = S),
      (t[19] = n.alt),
      (t[20] = n.kind),
      (t[21] = n.playback),
      (t[22] = n.src),
      (t[23] = A))
    : (A = t[23]);
  let j;
  return (
    t[24] !== n.alt ||
    t[25] !== n.src ||
    t[26] !== c ||
    t[27] !== O ||
    t[28] !== k ||
    t[29] !== A ||
    t[30] !== C ||
    t[31] !== w ||
    t[32] !== T ||
    t[33] !== E ||
    t[34] !== D
      ? ((j = (0, b.jsx)(d, {
          open: c,
          src: n.src,
          alt: n.alt,
          caption: n.alt,
          closeAriaLabel: C,
          dialogAriaLabel: w,
          showDownload: T,
          showZoomControls: E,
          onImageError: D,
          onCloseAutoFocus: O,
          onOpenChange: k,
          previewContent: A,
        })),
        (t[24] = n.alt),
        (t[25] = n.src),
        (t[26] = c),
        (t[27] = O),
        (t[28] = k),
        (t[29] = A),
        (t[30] = C),
        (t[31] = w),
        (t[32] = T),
        (t[33] = E),
        (t[34] = D),
        (t[35] = j))
      : (j = t[35]),
    j
  );
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = u()), (y = c()), r(), f(), p(), (b = l()));
  }))();
}
async function S(e, n, r) {
  if ((r.throwIfAborted(), e.get(t)))
    return { failed: !1, playback: n.playback };
  let o = s(),
    c = () => o.resolve({ failed: !0 });
  function l() {
    let e = (0, C.c)(1),
      t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, w.jsx)(_, { media: n, onDismiss: o.resolve })), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  r.addEventListener(`abort`, c, { once: !0 });
  try {
    return (a(e, l), await o.promise);
  } finally {
    (r.removeEventListener(`abort`, c), i(e, l));
  }
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = u()), n(), x(), (w = l()));
  }))();
}
T();
export { S as openMediaPreview };
//# sourceMappingURL=open-media-69028a09824e.js.map
