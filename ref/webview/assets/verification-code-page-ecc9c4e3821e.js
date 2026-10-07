import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  H2 as t,
  Nin as n,
  Oin as r,
  Rin as i,
  U2 as a,
  eln as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import { r as c, t as l } from "./document-title-bf42f134362c.js";
function u(e) {
  let r = (0, d.c)(11),
    a = i(),
    o;
  r[0] === a
    ? (o = r[1])
    : ((o = a.formatMessage({
        id: `verificationCode.metaTitle`,
        defaultMessage: `Finish signing up for ChatGPT`,
        description: `Document title for the verification code page shown during sign-up flow.`,
      })),
      (r[0] = a),
      (r[1] = o));
  let s;
  r[2] === o
    ? (s = r[3])
    : ((s = (0, f.jsx)(l, { title: o })), (r[2] = o), (r[3] = s));
  let c;
  r[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, f.jsx)(`div`, {
        className: `flex justify-center pt-12`,
        children: (0, f.jsx)(t, { "aria-hidden": `true`, className: `size-6` }),
      })),
      (r[4] = c))
    : (c = r[4]);
  let u;
  r[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, f.jsx)(`h1`, {
        className: `text-2xl font-semibold md:hidden`,
        children: (0, f.jsx)(n, {
          id: `verificationCode.mobileTitle`,
          defaultMessage: `Use your app to finish signing up`,
          description: `Headline shown on mobile prompting users to finish sign-up in the ChatGPT app.`,
        }),
      })),
      (r[5] = u))
    : (u = r[5]);
  let p;
  r[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, f.jsx)(`p`, {
        className: `mt-4 max-w-md text-base text-secondary md:hidden`,
        children: (0, f.jsx)(n, {
          id: `verificationCode.mobileBody`,
          defaultMessage: `To continue signing up for ChatGPT, enter the code in the ChatGPT app you signed up with.`,
          description: `Body copy on mobile explaining user to enter the verification code in the ChatGPT app. The code to enter is in the email they received.`,
        }),
      })),
      (r[6] = p))
    : (p = r[6]);
  let m;
  r[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, f.jsx)(`h1`, {
        className: `hidden text-2xl font-semibold md:block`,
        children: (0, f.jsx)(n, {
          id: `verificationCode.desktopTitle`,
          defaultMessage: `Use the same device to finish signing up`,
          description: `Headline shown on desktop prompting users to complete sign-up on the device they started on.`,
        }),
      })),
      (r[7] = m))
    : (m = r[7]);
  let h;
  r[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, f.jsxs)(`main`, {
        className: `flex flex-1 flex-col items-center justify-center px-6 text-center`,
        children: [
          u,
          p,
          m,
          (0, f.jsx)(`p`, {
            className: `mt-4 hidden max-w-md text-base text-secondary md:block`,
            children: (0, f.jsx)(n, {
              id: `verificationCode.desktopBody`,
              defaultMessage: `To continue signing up for ChatGPT, click the button in the email or enter the code on the device you signed up with.`,
              description: `Body copy on desktop explaining how to complete sign-up using the device they started on. The code to enter is in the email they received.`,
            }),
          }),
        ],
      })),
      (r[8] = h))
    : (h = r[8]);
  let g;
  return (
    r[9] === s
      ? (g = r[10])
      : ((g = (0, f.jsxs)(`div`, {
          className: `flex min-h-screen flex-col items-center bg-surface text-default`,
          children: [s, c, h],
        })),
        (r[9] = s),
        (r[10] = g)),
    g
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = s()), r(), c(), a(), (f = o()));
  }))();
}
p();
export { u as BrowserVerificationCodePage };
//# sourceMappingURL=verification-code-page-ecc9c4e3821e.js.map
