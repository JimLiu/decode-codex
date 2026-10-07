import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as o,
  QFt as s,
  ZFt as c,
  rIt as l,
} from "./app-initial-69cd8dbddec5.js";
function u(e) {
  let n = (0, d.c)(18),
    { dismissAnnouncement: i, imageUrl: a, onShown: o } = e,
    s = r(),
    u = l(),
    p;
  n[0] === o
    ? (p = n[1])
    : ((p = (e) => {
        e != null && o();
      }),
      (n[0] = o),
      (n[1] = p));
  let m;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, f.jsx)(t, {
        id: `codex.imageGen25Announcement.body`,
        defaultMessage: `Higher-quality results, faster generation, and smarter creative tools`,
        description: `Description of the improved image creation capabilities announced in Codex`,
      })),
      (n[2] = m))
    : (m = n[2]);
  let h;
  n[3] === p
    ? (h = n[4])
    : ((h = (0, f.jsx)(`p`, {
        ref: p,
        className: `max-w-xs text-base leading-normal tracking-normal text-codex-description`,
        children: m,
      })),
      (n[3] = p),
      (n[4] = h));
  let g;
  n[5] === a
    ? (g = n[6])
    : ((g = (0, f.jsx)(`img`, {
        className: `h-auto w-full object-contain`,
        src: a,
        alt: ``,
      })),
      (n[5] = a),
      (n[6] = g));
  let _;
  n[7] !== i || n[8] !== s || n[9] !== u
    ? ((_ = () => {
        (i(),
          u({
            prefillPrompt: s.formatMessage({
              id: `codex.imageGen25Announcement.promptPrefix`,
              defaultMessage: `Create an image of `,
              description: `Image creation prompt prefix inserted into the composer when the user clicks Try it. The user continues typing what to create.`,
            }),
          }));
      }),
      (n[7] = i),
      (n[8] = s),
      (n[9] = u),
      (n[10] = _))
    : (_ = n[10]);
  let v, y;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, f.jsx)(t, {
        id: `codex.imageGen25Announcement.primaryAction`,
        defaultMessage: `Try it`,
        description: `Primary action to start creating an image from the Codex ImageGen 2.5 announcement`,
      })),
      (y = (0, f.jsx)(t, {
        id: `codex.imageGen25Announcement.title`,
        defaultMessage: `Image creation got a major upgrade`,
        description: `Title announcing improved image creation capabilities in Codex`,
      })),
      (n[11] = v),
      (n[12] = y))
    : ((v = n[11]), (y = n[12]));
  let b;
  return (
    n[13] !== i || n[14] !== h || n[15] !== g || n[16] !== _
      ? ((b = (0, f.jsx)(c, {
          body: h,
          closeButtonClassName: `dark:text-default`,
          closeButtonTone: `dark`,
          initialFocus: `primary`,
          media: g,
          mediaClassName: `h-auto shrink-0 px-2 pt-14`,
          onDismiss: i,
          onPrimaryAction: _,
          primaryActionLabel: v,
          title: y,
        })),
        (n[13] = i),
        (n[14] = h),
        (n[15] = g),
        (n[16] = _),
        (n[17] = b))
      : (b = n[17]),
    b
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = a()), n(), o(), s(), (f = i()));
  }))();
}
p();
export { u as ImageGen25AnnouncementModal };
//# sourceMappingURL=imagegen-25-announcement-modal-596efa50544b.js.map
