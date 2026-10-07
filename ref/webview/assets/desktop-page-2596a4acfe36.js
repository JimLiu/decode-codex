import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  Y5t as a,
  cfn as o,
  d7t as s,
  eln as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import { n as u, t as d } from "./page-layout-6151cc34cfc5.js";
function f() {
  let e = (0, m.c)(7),
    [r] = s(),
    [i, a] = (0, h.useState)(!1),
    [o, c] = (0, h.useState)(!1),
    l = (0, h.useRef)(!1),
    u;
  e[0] === r
    ? (u = e[1])
    : ((u = p(r, navigator.userAgent)), (e[0] = r), (e[1] = u));
  let f = u,
    _;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, g.jsx)(n, {
        id: `browser.auth.desktop.title`,
        defaultMessage: `Continue in the desktop app`,
        description: `Heading on the browser page that finishes authentication in the ChatGPT desktop app`,
      })),
      (e[2] = _))
    : (_ = e[2]);
  let v;
  return (
    e[3] !== o || e[4] !== f || e[5] !== i
      ? ((v = (0, g.jsx)(d, {
          title: _,
          children:
            f == null
              ? (0, g.jsx)(`p`, {
                  role: `alert`,
                  children: (0, g.jsx)(n, {
                    id: `browser.auth.desktop.invalid`,
                    defaultMessage: `This sign-in link is incomplete. Return to the desktop app and try again`,
                    description: `Error when a desktop authentication callback lacks its path, code, or state; instruct the user to restart in the app`,
                  }),
                })
              : (0, g.jsxs)(`div`, {
                  ref: () => {
                    l.current || ((l.current = !0), window.location.assign(f));
                    let e = window.setTimeout(() => a(!0), 3e3);
                    return () => window.clearTimeout(e);
                  },
                  className: `flex w-full flex-col gap-3`,
                  children: [
                    (0, g.jsx)(t, {
                      type: `button`,
                      color: `primary`,
                      size: `auth`,
                      onClick: () => window.location.assign(f),
                      children: (0, g.jsx)(n, {
                        id: `OpenInDesktopApp.launchButton`,
                        defaultMessage: `Launch ChatGPT desktop app`,
                        description: `Button on the browser authentication callback page that opens and authenticates the ChatGPT desktop app`,
                      }),
                    }),
                    i
                      ? (0, g.jsx)(t, {
                          type: `button`,
                          color: `outlineSurface`,
                          size: `auth`,
                          onClick: () => {
                            navigator.clipboard.writeText(f).then(
                              () => c(!1),
                              () => c(!0),
                            );
                          },
                          children: (0, g.jsx)(n, {
                            id: `OpenInDesktopApp.secondaryButton`,
                            defaultMessage: `Not launching? Click here instead`,
                            description: `Fallback button on the desktop authentication callback page; copies the desktop sign-in link to the clipboard`,
                          }),
                        })
                      : null,
                    o
                      ? (0, g.jsx)(`p`, {
                          role: `alert`,
                          className: `text-sm text-danger`,
                          children: (0, g.jsx)(n, {
                            id: `browser.auth.desktop.copyFailed`,
                            defaultMessage: `Couldn’t copy the link. Try launching the app again`,
                            description: `Inline error when the browser refuses to copy a desktop sign-in link`,
                          }),
                        })
                      : null,
                  ],
                }),
        })),
        (e[3] = o),
        (e[4] = f),
        (e[5] = i),
        (e[6] = v))
      : (v = e[6]),
    v
  );
}
function p(e, t) {
  let n = e.get(`path`),
    r = e.get(`code`),
    i = e.get(`state`);
  if (!n || !r || !i || /[\\?#]/.test(n)) return null;
  let a = /Macintosh|MacIntel|MacPPC|Mac68K/.test(t)
      ? `chatgpt-alt`
      : `chatgpt`,
    o = new URL(`${a}://oauth_complete${n.startsWith(`/`) ? n : `/${n}`}`);
  return (
    (o.search = new URLSearchParams({ code: r, state: i }).toString()),
    o.toString()
  );
}
var m, h, g;
function _() {
  return (_ = e(() => {
    ((m = l()), (h = o()), r(), a(), i(), u(), (g = c()));
  }))();
}
_();
export { f as BrowserOpenInDesktopPage };
//# sourceMappingURL=desktop-page-2596a4acfe36.js.map
