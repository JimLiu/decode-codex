import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./page-layout-6151cc34cfc5.js";
function c(e) {
  let n = (0, l.c)(10),
    { children: i, presentation: a } = e,
    o = a === void 0 ? `form` : a,
    c = r();
  if (o === `existing`) {
    let e;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, u.jsx)(t, {
          id: `elicitation.page.title`,
          defaultMessage: `Continue your request`,
          description: `Heading on a focused page opened from a messaging channel to answer an existing agent request`,
        })),
        (n[0] = e))
      : (e = n[0]);
    let r;
    return (
      n[1] === i
        ? (r = n[2])
        : ((r = (0, u.jsx)(s, { title: e, showFooter: !1, children: i })),
          (n[1] = i),
          (n[2] = r)),
      r
    );
  }
  let d;
  n[3] === c
    ? (d = n[4])
    : ((d = c.formatMessage({
        id: `elicitation.page.title`,
        defaultMessage: `Continue your request`,
        description: `Heading on a focused page opened from a messaging channel to answer an existing agent request`,
      })),
      (n[3] = c),
      (n[4] = d));
  let f;
  n[5] === i
    ? (f = n[6])
    : ((f = (0, u.jsx)(`div`, {
        className: `flex w-full max-w-sm flex-1 flex-col gap-8`,
        children: i,
      })),
      (n[5] = i),
      (n[6] = f));
  let p;
  return (
    n[7] !== d || n[8] !== f
      ? ((p = (0, u.jsx)(`div`, {
          className: `flex h-dvh w-full flex-col overflow-y-auto bg-surface text-default`,
          children: (0, u.jsx)(`main`, {
            "aria-label": d,
            className: `flex w-full shrink-0 grow flex-col items-center px-8 py-10`,
            children: f,
          }),
        })),
        (n[7] = d),
        (n[8] = f),
        (n[9] = p))
      : (p = n[9]),
    p
  );
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = a()), n(), o(), (u = i()));
  }))();
}
export { d as n, c as t };
//# sourceMappingURL=page-layout-7737b945e937.js.map
