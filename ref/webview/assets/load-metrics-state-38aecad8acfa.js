import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B7t as t,
  D$ as n,
  P$ as r,
  f7t as i,
} from "./app-shared-122c56612a72.js";
import {
  X9t as a,
  Z9t as o,
  nen as s,
  ten as c,
} from "./app-initial-69cd8dbddec5.js";
function l(e, t, n) {
  if (t != null)
    return e.watch(({ get: e }) => {
      let r = e(u, t),
        i = r.getLoad(e(r.activation$));
      i != null && n(i);
    });
}
var u;
function d() {
  return (d = e(() => {
    (i(),
      r(),
      a(),
      s(),
      (u = t(
        n,
        (e, { signal: t }) => {
          let n = t(null),
            r = null,
            i,
            a = 0,
            s = (e, t, a, s = `page`) => {
              e !== r &&
                (i?.finishPending(`cancelled`, `navigation_away`),
                (r = e),
                (i =
                  r != null && t
                    ? new c(
                        `panel`,
                        void 0,
                        void 0,
                        void 0,
                        s === `space` ? `open_space` : `open_page`,
                        a == null ? void 0 : o.takePanelAction(s, a),
                      )
                    : void 0),
                n.set(i?.id ?? null));
            };
          return {
            activation$: n,
            activate: s,
            getLoad: (e) => (i?.id === e ? i : void 0),
            observe: () => (
              a++,
              () => {
                (a--,
                  queueMicrotask(() => {
                    a === 0 && s(null, !1);
                  }));
              }
            ),
          };
        },
        { autoDispose: !0 },
      )));
  }))();
}
export { l as n, u as r, d as t };
//# sourceMappingURL=load-metrics-state-38aecad8acfa.js.map
