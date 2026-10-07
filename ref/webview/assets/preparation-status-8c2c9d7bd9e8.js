import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Ucn as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { Dg as s, Eg as c } from "./app-primary-1a9a7a89414a.js";
function l(e) {
  let t = (0, u.c)(3),
    { stage: r } = e;
  switch (r) {
    case `creating`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(n, {
              id: `restricted.environmentSetup.onboarding.creatingTask`,
              defaultMessage: `Creating setup task`,
              description: `Loading status while creating the configuration and setup task for a new cloud environment`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `connecting`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(n, {
              id: `restricted.environmentSetup.onboarding.connectingTask`,
              defaultMessage: `Connecting to setup task`,
              description: `Loading status while connecting to the newly created cloud environment setup task`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `starting`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, d.jsx)(n, {
              id: `restricted.environmentSetup.onboarding.startingThread`,
              defaultMessage: `Preparing your environment`,
              description: `Loading status while preparing and starting the first assistant turn for a new cloud environment, before assistant output arrives`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = o()), r(), (d = a()));
  }))();
}
function p(e) {
  let r = (0, m.c)(11),
    { children: i, isVisible: a } = e,
    o = a === void 0 || a,
    s = !o && `invisible`,
    l;
  r[0] === s
    ? (l = r[1])
    : ((l = t(`flex flex-col gap-1 select-none`, s)), (r[0] = s), (r[1] = l));
  let u = !o,
    d;
  r[2] === i
    ? (d = r[3])
    : ((d = (0, h.jsx)(c, { status: `running`, children: i })),
      (r[2] = i),
      (r[3] = d));
  let f;
  r[4] === o
    ? (f = r[5])
    : ((f =
        o &&
        (0, h.jsx)(`p`, {
          className: `ps-7 text-sm text-secondary`,
          children: (0, h.jsx)(n, {
            id: `restricted.environmentSetup.onboarding.preparationDescription`,
            defaultMessage: `Setup includes downloading your repository. Large repositories can take longer.`,
            description: `Explains why preparing a cloud environment can take time before the setup assistant responds`,
          }),
        })),
      (r[4] = o),
      (r[5] = f));
  let p;
  return (
    r[6] !== l || r[7] !== u || r[8] !== d || r[9] !== f
      ? ((p = (0, h.jsxs)(`div`, {
          className: l,
          "aria-hidden": u,
          children: [d, f],
        })),
        (r[6] = l),
        (r[7] = u),
        (r[8] = d),
        (r[9] = f),
        (r[10] = p))
      : (p = r[10]),
    p
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = o()), i(), r(), s(), (h = a()));
  }))();
}
export { f as i, g as n, l as r, p as t };
//# sourceMappingURL=preparation-status-8c2c9d7bd9e8.js.map
