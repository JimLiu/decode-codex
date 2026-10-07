import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  FE as n,
  IE as r,
  Nin as i,
  Oin as a,
  Rin as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  let t = (0, u.c)(12),
    { ariaLabel: r, children: a, isLoading: s, variant: c } = e,
    l = s !== void 0 && s,
    m = c === void 0 ? `default` : c,
    h = o(),
    g = `relative min-h-56 overflow-hidden rounded-lg border border-default bg-surface select-none ${m === `transcript` ? `h-auto` : `aspect-[1200/630]`}`,
    _;
  t[0] !== r || t[1] !== h || t[2] !== m
    ? ((_ = r ?? h.formatMessage(p[m === `transcript` ? `default` : m])),
      (t[0] = r),
      (t[1] = h),
      (t[2] = m),
      (t[3] = _))
    : (_ = t[3]);
  let v;
  t[4] !== a || t[5] !== l || t[6] !== m
    ? ((v = l
        ? (0, d.jsxs)(`div`, {
            className: `flex h-full items-center justify-center gap-2 text-sm text-secondary`,
            children: [
              (0, d.jsx)(n, { className: `icon-sm` }),
              (0, d.jsx)(i, { ...p.loading }),
            ],
          })
        : (0, d.jsxs)(`div`, {
            "aria-hidden": !0,
            className: f[m],
            inert: !0,
            children: [
              a,
              m !== `transcript` &&
                (0, d.jsx)(`div`, {
                  className: `pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent ${m === `image` ? `h-24 from-media-scrim/70` : `h-16 from-surface`}`,
                }),
            ],
          })),
      (t[4] = a),
      (t[5] = l),
      (t[6] = m),
      (t[7] = v))
    : (v = t[7]);
  let y;
  return (
    t[8] !== g || t[9] !== _ || t[10] !== v
      ? ((y = (0, d.jsx)(`div`, {
          className: g,
          role: `img`,
          "aria-label": _,
          children: v,
        })),
        (t[8] = g),
        (t[9] = _),
        (t[10] = v),
        (t[11] = y))
      : (y = t[11]),
    y
  );
}
var u, d, f, p;
function m() {
  return (m = e(() => {
    ((u = c()),
      a(),
      r(),
      (d = s()),
      (f = {
        default: void 0,
        transcript: void 0,
        image: `size-full`,
        response: `p-5`,
      }),
      (p = t({
        default: {
          id: `shareDialog.thread.previewLabel`,
          defaultMessage: `Preview of the beginning of the shared chat`,
          description: `Accessible description of the non-interactive cropped transcript preview inside a ChatGPT or Codex thread sharing dialog. It shows only the beginning, not the whole shared chat.`,
        },
        image: {
          id: `shareDialog.image.previewLabel`,
          defaultMessage: `Preview of the shared image`,
          description: `Accessible description of the non-interactive generated-image preview inside a ChatGPT image sharing dialog.`,
        },
        loading: {
          id: `shareDialog.thread.previewLoading`,
          defaultMessage: `Loading preview…`,
          description: `Status in the thread sharing dialog while the beginning of the chat is being prepared for the transcript preview.`,
        },
        response: {
          id: `shareDialog.response.previewLabel`,
          defaultMessage: `Preview of the shared response`,
          description: `Accessible description of the non-interactive response preview inside a ChatGPT response sharing dialog.`,
        },
      })));
  }))();
}
export { m as n, l as t };
//# sourceMappingURL=thread-preview-cc2592482f88.js.map
