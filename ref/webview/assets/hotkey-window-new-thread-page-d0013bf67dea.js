import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  H6t as n,
  Nin as r,
  Oin as i,
  eA as a,
  eln as o,
  f7t as s,
  sfn as c,
  vYt as l,
  y7t as u,
} from "./app-shared-122c56612a72.js";
import {
  Qrn as d,
  ein as f,
  oJt as p,
  sJt as m,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ac as h,
  Ef as g,
  Oc as _,
  d as v,
  f as y,
  m as b,
  p as x,
  wf as S,
} from "./app-primary-1a9a7a89414a.js";
import { n as C, t as w } from "./thread-scroll-layout-a27e9b1586cc.js";
import {
  n as T,
  r as E,
} from "./use-hotkey-window-detail-layout-e44b296513ca.js";
function D() {
  let e = (0, k.c)(7),
    t = u(f),
    n = O,
    i;
  (e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = {
        title: (0, A.jsx)(`span`, {
          className: `max-w-full truncate`,
          children: (0, A.jsx)(r, {
            id: `threadPage.newThread`,
            defaultMessage: `New chat`,
            description: `Header title for the home page`,
          }),
        }),
        mainWindowPath: `/`,
        canCollapseToHome: !1,
      }),
      (e[0] = i))
    : (i = e[0]),
    E(i));
  let a;
  e[1] === t
    ? (a = e[2])
    : ((a = (0, A.jsx)(S, {
        children: (0, A.jsx)(_, {
          selectedProject: t,
          showWorkspaceDropdownInUtilityBar: !1,
          onLocalConversationCreated: n,
        }),
      })),
      (e[1] = t),
      (e[2] = a));
  let o;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, A.jsx)(`div`, {
        "aria-hidden": `true`,
        children: (0, A.jsx)(x, { className: `h-12 w-12 text-text/20` }),
      })),
      (e[3] = o))
    : (o = e[3]);
  let s;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, A.jsx)(`div`, {
        className: `flex h-full items-center justify-center px-panel`,
        children: (0, A.jsxs)(`div`, {
          className: `flex flex-col items-center gap-3 text-center`,
          children: [
            o,
            (0, A.jsxs)(`div`, {
              className: `flex flex-col items-center gap-1`,
              children: [
                (0, A.jsx)(`div`, {
                  className: `heading-xl mt-2 font-normal text-default select-none`,
                  children: (0, A.jsx)(r, {
                    id: `home.hero.letsBuild`,
                    defaultMessage: `Let’s build`,
                    description: `Label above the workspace name on the electron home page`,
                  }),
                }),
                (0, A.jsx)(v, { variant: `hero` }),
              ],
            }),
          ],
        }),
      })),
      (e[4] = s))
    : (s = e[4]);
  let c;
  return (
    e[5] === a
      ? (c = e[6])
      : ((c = (0, A.jsx)(p, {
          className: `h-full [--padding-panel:calc(var(--padding-panel-base)/2)]`,
          children: (0, A.jsx)(w, { footer: a, children: s }),
        })),
        (e[5] = a),
        (e[6] = c)),
    c
  );
}
function O(e) {
  t.hotkeyWindowHotkeys?.open({ path: n(e) });
}
var k, A;
function j() {
  return (j = e(() => {
    ((k = c()),
      s(),
      l(),
      i(),
      h(),
      g(),
      y(),
      b(),
      a(),
      d(),
      m(),
      C(),
      T(),
      (A = o()));
  }))();
}
j();
export { D as HotkeyWindowNewThreadPage };
//# sourceMappingURL=hotkey-window-new-thread-page-d0013bf67dea.js.map
