import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { Ma as o, Na as s } from "./app-initial-69cd8dbddec5.js";
function c(e) {
  let t = (0, l.c)(40),
    { request: r, onClose: i, onCloseAutoFocus: a } = e,
    s = n(),
    [c, f] = (0, u.useState)(r.selectedIndex),
    p = r.videos[c];
  if (p == null) return null;
  let m;
  t[0] !== s || t[1] !== p.title
    ? ((m =
        p.title ??
        s.formatMessage({
          id: `chatgpt.videoLightbox.playerTitle`,
          defaultMessage: `YouTube video player`,
          description: `Accessible title of the embedded YouTube player in the video lightbox when the video has no title`,
        })),
      (t[0] = s),
      (t[1] = p.title),
      (t[2] = m))
    : (m = t[2]);
  let h = m,
    g = `https://www.youtube.com/embed/${p.videoId}?autoplay=1&playsinline=1&rel=0&fs=0`,
    _ = h;
  if (r.videos.length > 1) {
    let e;
    (t[3] !== s || t[4] !== r.videos.length || t[5] !== c || t[6] !== p.title
      ? ((e =
          p.title == null
            ? s.formatMessage(
                {
                  id: `chatgpt.videoLightbox.position`,
                  defaultMessage: `Video {current, number} of {total, number}`,
                  description: `Caption in the video lightbox when the selected video has no title; current is its one-based position and total is the number of videos`,
                },
                { current: c + 1, total: r.videos.length },
              )
            : s.formatMessage(
                {
                  id: `chatgpt.videoLightbox.titleAndPosition`,
                  defaultMessage: `{title} ({current, number} of {total, number})`,
                  description: `Caption in the video lightbox; title is the selected video's title, current is its one-based position, and total is the number of videos`,
                },
                { title: p.title, current: c + 1, total: r.videos.length },
              )),
        (t[3] = s),
        (t[4] = r.videos.length),
        (t[5] = c),
        (t[6] = p.title),
        (t[7] = e))
      : (e = t[7]),
      (_ = e));
  }
  let v = _,
    y;
  t[8] === s
    ? (y = t[9])
    : ((y = s.formatMessage({
        id: `chatgpt.videoLightbox.close`,
        defaultMessage: `Close video player`,
        description: `Accessible label of the button closing the video lightbox`,
      })),
      (t[8] = s),
      (t[9] = y));
  let b;
  t[10] === s
    ? (b = t[11])
    : ((b = s.formatMessage({
        id: `chatgpt.videoLightbox.dialogLabel`,
        defaultMessage: `Video player`,
        description: `Accessible label of the video lightbox dialog`,
      })),
      (t[10] = s),
      (t[11] = b));
  let x;
  t[12] === s
    ? (x = t[13])
    : ((x = s.formatMessage({
        id: `chatgpt.videoLightbox.nextVideo`,
        defaultMessage: `Next video`,
        description: `Accessible label of the next-video button in the video lightbox`,
      })),
      (t[12] = s),
      (t[13] = x));
  let S;
  t[14] !== r.videos.length || t[15] !== c
    ? ((S = c >= r.videos.length - 1 ? void 0 : () => f(c + 1)),
      (t[14] = r.videos.length),
      (t[15] = c),
      (t[16] = S))
    : (S = t[16]);
  let C;
  t[17] === i
    ? (C = t[18])
    : ((C = (e) => {
        e || i();
      }),
      (t[17] = i),
      (t[18] = C));
  let w;
  t[19] === c
    ? (w = t[20])
    : ((w = c === 0 ? void 0 : () => f(c - 1)), (t[19] = c), (t[20] = w));
  let T;
  t[21] !== g || t[22] !== h || t[23] !== p.videoId
    ? ((T = (0, d.jsx)(`div`, {
        className: `[container-type:size] pointer-events-none flex size-full items-center justify-center`,
        children: (0, d.jsx)(`div`, {
          className: `pointer-events-auto aspect-[9/16] w-[min(100cqw,56.25cqh)] overflow-hidden rounded-lg bg-surface`,
          children: (0, d.jsx)(
            `iframe`,
            {
              className: `size-full border-0`,
              allow: `accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share`,
              allowFullScreen: !0,
              referrerPolicy: `strict-origin-when-cross-origin`,
              src: g,
              title: h,
            },
            p.videoId,
          ),
        }),
      })),
      (t[21] = g),
      (t[22] = h),
      (t[23] = p.videoId),
      (t[24] = T))
    : (T = t[24]);
  let E;
  t[25] === s
    ? (E = t[26])
    : ((E = s.formatMessage({
        id: `chatgpt.videoLightbox.previousVideo`,
        defaultMessage: `Previous video`,
        description: `Accessible label of the previous-video button in the video lightbox`,
      })),
      (t[25] = s),
      (t[26] = E));
  let D;
  return (
    t[27] !== _ ||
    t[28] !== a ||
    t[29] !== g ||
    t[30] !== E ||
    t[31] !== y ||
    t[32] !== b ||
    t[33] !== x ||
    t[34] !== S ||
    t[35] !== C ||
    t[36] !== w ||
    t[37] !== T ||
    t[38] !== h
      ? ((D = (0, d.jsx)(o, {
          alt: h,
          caption: v,
          closeAriaLabel: y,
          dialogAriaLabel: b,
          nextAriaLabel: x,
          onCloseAutoFocus: a,
          onNextImage: S,
          onOpenChange: C,
          onPreviousImage: w,
          open: !0,
          previewContent: T,
          previousAriaLabel: E,
          showDownload: !1,
          showZoomControls: !1,
          src: g,
        })),
        (t[27] = _),
        (t[28] = a),
        (t[29] = g),
        (t[30] = E),
        (t[31] = y),
        (t[32] = b),
        (t[33] = x),
        (t[34] = S),
        (t[35] = C),
        (t[36] = w),
        (t[37] = T),
        (t[38] = h),
        (t[39] = D))
      : (D = t[39]),
    D
  );
}
var l, u, d;
function f() {
  return (f = e(() => {
    ((l = a()), (u = r()), t(), s(), (d = i()));
  }))();
}
f();
export { c as ChatGptVideoLightbox };
//# sourceMappingURL=chatgpt-video-lightbox-8bcd1be1dc59.js.map
