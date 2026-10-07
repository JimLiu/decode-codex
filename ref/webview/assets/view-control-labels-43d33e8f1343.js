import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  D$ as n,
  HE as r,
  P$ as i,
  R7t as a,
  VE as o,
  f7t as s,
  zPt as c,
} from "./app-shared-122c56612a72.js";
import {
  Cin as l,
  DFn as u,
  EFn as d,
  Tin as f,
  _Ln as p,
  ban as m,
  cLn as h,
  gan as g,
  wFn as _,
} from "./app-initial-69cd8dbddec5.js";
var v, y, b;
function x() {
  return (x = e(() => {
    (s(),
      r(),
      p(),
      g(),
      c(),
      i(),
      _(),
      l(),
      (v = a(
        n,
        ({ get: e }) =>
          e(f) === `full` &&
          e(d) &&
          (e(m.tabs$).length > 0 ||
            (e(h) && e(o, { name: `browser.in-app` }).isCapable)),
      )),
      (y = a(n, ({ get: e }) => {
        let n = e(t),
          r = e(f),
          i = e(m.tabs$).length > 0;
        return e(u) && r === `split`
          ? e(b)
          : !i && r === `chat`
            ? n.formatMessage({
                id: `threadWorkspace.layout.newTab`,
                defaultMessage: `New tab`,
                description: `Creates a content tab beside Chat when there are no tabs`,
              })
            : e(v)
              ? n.formatMessage({
                  id: `threadWorkspace.layout.splitView`,
                  defaultMessage: `Enter split view`,
                  description: `Shows Chat beside the content tabs`,
                })
              : r === `chat`
                ? n.formatMessage({
                    id: `threadWorkspace.layout.showTabs`,
                    defaultMessage: `Show tabs`,
                    description: `Shows retained content tabs beside Chat in split view`,
                  })
                : n.formatMessage({
                    id: `threadWorkspace.layout.hideTabs`,
                    defaultMessage: `Hide tabs`,
                    description: `Hides the content tabs and leaves Chat visible`,
                  });
      })),
      (b = a(n, ({ get: e }) => {
        let n = e(t);
        return e(f) === `full`
          ? n.formatMessage({
              id: `threadWorkspace.layout.exitFullView`,
              defaultMessage: `Exit full view`,
              description: `Exits full view and shows Chat beside the content tabs when split view is available`,
            })
          : e(m.tabs$).length === 0
            ? n.formatMessage({
                id: `threadWorkspace.layout.newTabInFullView`,
                defaultMessage: `New tab in full view`,
                description: `Creates a content tab that fills the workspace`,
              })
            : n.formatMessage({
                id: `threadWorkspace.layout.enterFullView`,
                defaultMessage: `Enter full view`,
                description: `Expands the active content tab to fill the workspace`,
              });
      })));
  }))();
}
export { y as i, v as n, b as r, x as t };
//# sourceMappingURL=view-control-labels-43d33e8f1343.js.map
