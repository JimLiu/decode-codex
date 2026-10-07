import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  H2 as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  U2 as a,
  Ucn as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { Uln as l, Vln as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let i = (0, f.c)(28),
    {
      title: a,
      description: o,
      children: s,
      presentation: c,
      showFooter: l,
    } = e,
    d = c === void 0 ? `page` : c,
    m = l === void 0 || l,
    h;
  i[0] === d
    ? (h = i[1])
    : ((h =
        d === `page`
          ? (0, p.jsx)(`header`, {
              className: `shrink-0 px-6 py-4 sm:px-8`,
              children: (0, p.jsx)(`span`, {
                className: `text-heading-lg font-semibold tracking-tight`,
                children: (0, p.jsx)(r, {
                  id: `browser.auth.brand`,
                  defaultMessage: `ChatGPT`,
                  description: `ChatGPT brand name in the top-left header of the browser login and logout pages; do not translate the product name`,
                }),
              }),
            })
          : null),
      (i[0] = d),
      (i[1] = h));
  let g = d === `focused` ? `max-w-80 gap-8` : `max-w-sm gap-5`,
    _;
  i[2] === g
    ? (_ = i[3])
    : ((_ = n(`flex w-full flex-col`, g)), (i[2] = g), (i[3] = _));
  let v = d === `dialog` ? `sr-only` : `flex flex-col gap-4 text-center`,
    y = d === `dialog` && `sr-only`,
    b = d === `focused` && `text-2xl font-semibold`,
    x = d === `page` && `text-3xl font-normal`,
    S;
  i[4] !== y || i[5] !== b || i[6] !== x
    ? ((S = n(y, b, x)), (i[4] = y), (i[5] = b), (i[6] = x), (i[7] = S))
    : (S = i[7]);
  let C;
  i[8] !== S || i[9] !== a
    ? ((C = (0, p.jsx)(`h1`, { className: S, children: a })),
      (i[8] = S),
      (i[9] = a),
      (i[10] = C))
    : (C = i[10]);
  let w;
  i[11] === o
    ? (w = i[12])
    : ((w =
        o == null
          ? null
          : (0, p.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: o,
            })),
      (i[11] = o),
      (i[12] = w));
  let T;
  i[13] !== C || i[14] !== w || i[15] !== v
    ? ((T = (0, p.jsxs)(`div`, { className: v, children: [C, w] })),
      (i[13] = C),
      (i[14] = w),
      (i[15] = v),
      (i[16] = T))
    : (T = i[16]);
  let E;
  i[17] !== s || i[18] !== T || i[19] !== _
    ? ((E = (0, p.jsx)(`main`, {
        className: `flex w-full shrink-0 grow flex-col items-center justify-center px-6 py-4`,
        children: (0, p.jsxs)(`div`, { className: _, children: [T, s] }),
      })),
      (i[17] = s),
      (i[18] = T),
      (i[19] = _),
      (i[20] = E))
    : (E = i[20]);
  let D;
  i[21] !== d || i[22] !== m
    ? ((D =
        m && d !== `focused`
          ? (0, p.jsxs)(`footer`, {
              className: `flex shrink-0 flex-col items-center gap-3 px-6 pt-10 pb-8`,
              children: [
                (0, p.jsx)(t, {
                  "aria-hidden": `true`,
                  className: `size-6 shrink-0`,
                }),
                (0, p.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-center gap-3 text-xs text-secondary`,
                  children: [
                    (0, p.jsx)(u, {
                      appearance: `secondary`,
                      href: `https://openai.com/policies/terms-of-use/`,
                      initiator: `open_in_browser_bridge`,
                      openTarget: d === `dialog` ? `external-browser` : void 0,
                      children: (0, p.jsx)(r, {
                        id: `browser.auth.termsOfUse`,
                        defaultMessage: `Terms of use`,
                        description: `Footer link to OpenAI's terms of use on the browser login and logout pages`,
                      }),
                    }),
                    (0, p.jsx)(`div`, {
                      "aria-hidden": `true`,
                      className: `h-3 w-px bg-border`,
                    }),
                    (0, p.jsx)(u, {
                      appearance: `secondary`,
                      href: `https://openai.com/policies/privacy-policy/`,
                      initiator: `open_in_browser_bridge`,
                      openTarget: d === `dialog` ? `external-browser` : void 0,
                      children: (0, p.jsx)(r, {
                        id: `browser.auth.privacyPolicy`,
                        defaultMessage: `Privacy policy`,
                        description: `Footer link to OpenAI's privacy policy on the browser login and logout pages`,
                      }),
                    }),
                  ],
                }),
              ],
            })
          : null),
      (i[21] = d),
      (i[22] = m),
      (i[23] = D))
    : (D = i[23]);
  let O;
  return (
    i[24] !== E || i[25] !== D || i[26] !== h
      ? ((O = (0, p.jsxs)(`div`, {
          className: `flex h-full w-full flex-col overflow-y-auto bg-surface text-default select-none`,
          children: [h, E, D],
        })),
        (i[24] = E),
        (i[25] = D),
        (i[26] = h),
        (i[27] = O))
      : (O = i[27]),
    O
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = c()), o(), i(), l(), a(), (p = s()));
  }))();
}
export { m as n, d as t };
//# sourceMappingURL=page-layout-6151cc34cfc5.js.map
