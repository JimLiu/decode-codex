import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  H2 as t,
  Nin as n,
  Oin as r,
  U2 as i,
  eln as a,
  g6 as o,
  k5 as s,
  sfn as c,
  vtt as l,
  xT as u,
  yT as d,
} from "./app-shared-122c56612a72.js";
import { FO as f, PO as p } from "./app-initial-69cd8dbddec5.js";
function m(e) {
  let r = (0, h.c)(22),
    { browserAuth: i, status: a, loadRemote: c } = e,
    l = a === void 0 ? `pending` : a,
    u = c === void 0 || c,
    f;
  if (r[0] !== i.origin || r[1] !== u || r[2] !== l) {
    let e = new URL(i.origin),
      a = e.origin,
      c = d(e.hostname, { allowPrivateDomains: !0 }) ?? e.hostname,
      m = a.lastIndexOf(c),
      h;
    if (l === `pending`)
      h = (0, g.jsx)(n, {
        id: `chatgptConversations.cloudBrowser.auth.page.title`,
        defaultMessage: `Sign in to {site}`,
        description: `Heading on the standalone cloud-browser credential page opened from a sign-in request. It tells the end user which website they are signing in to. Placeholder {site} is the credential provider's domain, such as resy.com, without a leading www.; it is not a translated brand name. Keep the heading concise; it may wrap on mobile.`,
        values: { site: c },
      });
    else if (l === `accepted`)
      h = (0, g.jsx)(n, {
        id: `chatgptConversations.cloudBrowser.auth.page.signingIn`,
        defaultMessage: `Signing in to {site}`,
        description: `Confirmation heading on the standalone browser sign-in page after the user's credentials were submitted and their response was sent to the task. Sign-in is underway, not guaranteed complete. {site} is the website's domain, such as example.com. Keep this mobile heading concise.`,
        values: { site: c },
      });
    else {
      let e;
      (r[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, g.jsx)(n, {
            id: `chatgptConversations.cloudBrowser.auth.page.skipped`,
            defaultMessage: `Sign-in skipped`,
            description: `Confirmation heading on the standalone browser sign-in page after the user's skip or cancel response was sent to the task. No successful sign-in is implied. Short mobile heading.`,
          })),
          (r[4] = e))
        : (e = r[4]),
        (h = e));
    }
    let _;
    r[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((_ = (0, g.jsx)(`span`, {
          className: `flex size-14 shrink-0 items-center justify-center rounded-xl border border-default`,
          children: (0, g.jsx)(t, { className: `size-12` }),
        })),
        (r[5] = _))
      : (_ = r[5]);
    let v;
    r[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((v = (0, g.jsx)(`span`, {
          className: `size-1.5 rounded-full bg-border`,
        })),
        (r[6] = v))
      : (v = r[6]);
    let y;
    r[7] === l
      ? (y = r[8])
      : ((y =
          l === `pending`
            ? (0, g.jsx)(`span`, {
                className: `size-1.5 rounded-full bg-border`,
              })
            : (0, g.jsx)(o, { className: `text-success` })),
        (r[7] = l),
        (r[8] = y));
    let b;
    r[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((b = (0, g.jsx)(`span`, {
          className: `size-1.5 rounded-full bg-border`,
        })),
        (r[9] = b))
      : (b = r[9]);
    let x;
    r[10] === y
      ? (x = r[11])
      : ((x = (0, g.jsxs)(`span`, {
          className: `flex items-center gap-1`,
          children: [v, y, b],
        })),
        (r[10] = y),
        (r[11] = x));
    let S = (0, g.jsx)(`span`, {
        className: `flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-default`,
        children: (0, g.jsx)(p, {
          className: `size-12`,
          href: a,
          loadRemote: u,
        }),
      }),
      C;
    r[12] !== x || r[13] !== S
      ? ((C = (0, g.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `flex items-center gap-3`,
          children: [_, x, S],
        })),
        (r[12] = x),
        (r[13] = S),
        (r[14] = C))
      : (C = r[14]);
    let w;
    r[15] === h
      ? (w = r[16])
      : ((w = (0, g.jsx)(`h1`, {
          className: `w-full min-w-0 text-heading-app leading-tight font-normal break-words text-default select-none`,
          children: h,
        })),
        (r[15] = h),
        (r[16] = w));
    let T;
    r[17] === l
      ? (T = r[18])
      : ((T =
          l === `pending`
            ? null
            : (0, g.jsx)(`p`, {
                className: `text-sm text-secondary`,
                children: (0, g.jsx)(n, {
                  id: `chatgptConversations.cloudBrowser.auth.page.returnToConversation`,
                  defaultMessage: `You can return to your conversation`,
                  description: `Supporting text beneath the standalone browser sign-in confirmation. Tells the user to return manually to the originating conversation after their sign-in or skip response was sent. Does not claim website sign-in or task completion.`,
                }),
              })),
        (r[17] = l),
        (r[18] = T));
    let E;
    (r[19] !== w || r[20] !== T
      ? ((E = (0, g.jsxs)(`div`, {
          className: `flex w-full min-w-0 flex-col gap-2`,
          children: [w, T],
        })),
        (r[19] = w),
        (r[20] = T),
        (r[21] = E))
      : (E = r[21]),
      (f = (0, g.jsxs)(`div`, {
        className:
          l === `pending`
            ? `flex min-w-0 flex-col items-center gap-4 text-center`
            : `flex min-w-0 flex-col items-center gap-6 text-center`,
        children: [
          C,
          E,
          l === `pending`
            ? (0, g.jsxs)(`span`, {
                className: `flex min-w-0 items-center gap-1 text-sm text-secondary`,
                children: [
                  e.protocol === `https:` ? (0, g.jsx)(s, {}) : null,
                  (0, g.jsxs)(`span`, {
                    className: `min-w-0 break-all`,
                    dir: `ltr`,
                    children: [
                      a.slice(0, m),
                      (0, g.jsx)(`span`, {
                        className: `text-default`,
                        children: c,
                      }),
                      a.slice(m + c.length),
                    ],
                  }),
                ],
              })
            : null,
        ],
      })),
      (r[0] = i.origin),
      (r[1] = u),
      (r[2] = l),
      (r[3] = f));
  } else f = r[3];
  return f;
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = c()), r(), u(), f(), l(), i(), (g = a()));
  }))();
}
export { _ as n, m as t };
//# sourceMappingURL=browser-auth-header-da2fe16d3287.js.map
