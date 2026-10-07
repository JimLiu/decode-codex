import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { Jb as a, Yb as o } from "./app-primary-1a9a7a89414a.js";
import { n as s, t as c } from "./access-splash-8a9159ea2403.js";
function l(e) {
  let n = (0, u.c)(8),
    { modeToggle: r } = e,
    i;
  n[0] === r
    ? (i = n[1])
    : ((i =
        r == null
          ? null
          : (0, d.jsx)(d.Fragment, {
              children: (0, d.jsx)(a, { children: r }),
            })),
      (n[0] = r),
      (n[1] = i));
  let o, s, l;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, d.jsx)(t, {
        id: `composer.home.workModeAccessSplash.accessMessage`,
        defaultMessage: `You don’t have access to Work yet. Contact your admin to request access.`,
        description: `Status shown above the Work access splash when the user's workspace has not enabled Work, directing them to contact their admin`,
      })),
      (s = (0, d.jsx)(t, {
        id: `composer.home.workModeAccessSplash.description`,
        defaultMessage: `Research across your tools, create documents and presentations, and take action with ChatGPT`,
        description: `Description shown when a user selects Work mode but their workspace has not enabled Work`,
      })),
      (l = (0, d.jsx)(t, {
        id: `composer.home.workModeAccessSplash.learnMore`,
        defaultMessage: `Learn more about Work`,
        description: `Link below the Work access splash that opens an overview of Work`,
      })),
      (n[2] = o),
      (n[3] = s),
      (n[4] = l))
    : ((o = n[2]), (s = n[3]), (l = n[4]));
  let f;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, d.jsx)(c, {
        accessMessage: o,
        description: s,
        learnMoreLabel: l,
        learnMoreUrl: `https://openai.com/chatgpt-work/`,
        title: (0, d.jsx)(t, {
          id: `composer.home.workModeAccessSplash.title`,
          defaultMessage: `Turn complex tasks into finished work`,
          description: `Title shown when a user selects Work mode but their workspace has not enabled Work`,
        }),
      })),
      (n[5] = f))
    : (f = n[5]);
  let p;
  return (
    n[6] === i
      ? (p = n[7])
      : ((p = (0, d.jsxs)(d.Fragment, { children: [i, f] })),
        (n[6] = i),
        (n[7] = p)),
    p
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = i()), n(), o(), s(), (d = r()));
  }))();
}
f();
export { l as WorkModeAccessSplash };
//# sourceMappingURL=work-mode-access-splash-b269b1fab586.js.map
