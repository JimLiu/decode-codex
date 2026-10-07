import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Qcn as t,
  UT as n,
  WT as r,
  cdn as i,
  ldn as a,
  rFt as o,
  tFt as s,
} from "./app-shared-122c56612a72.js";
import { XHt as c, qHt as l } from "./app-initial-69cd8dbddec5.js";
var u, d, f, p;
function m() {
  return (m = e(() => {
    ((u = `_transition_dwu4g_1`),
      (d = `_forward_dwu4g_25`),
      (f = `_back_dwu4g_33`),
      (p = {
        transition: u,
        forward: d,
        "exit-left": `_exit-left_dwu4g_75`,
        "enter-left": `_enter-left_dwu4g_75`,
        back: f,
        "exit-right": `_exit-right_dwu4g_75`,
        "enter-right": `_enter-right_dwu4g_75`,
      }));
  }))();
}
function h(e, t, n) {
  (_?.transition.skipTransition(), _?.cleanup(), (_ = null));
  let i = e.get(c),
    o = e.get(s).pathname,
    l = document.querySelector(
      `[role="complementary"] [data-shopping-panel-content="${t === `forward` ? `browse` : `product`}"]`,
    );
  if (
    l == null ||
    i == null ||
    i.isFullWidth === !0 ||
    e.get(r) ||
    typeof document.startViewTransition != `function`
  ) {
    n();
    return;
  }
  let u = [],
    d,
    f = (e) => {
      let t = e.style.viewTransitionName;
      ((e.style.viewTransitionName = `shopping-panel`),
        u.push(() => {
          e.style.viewTransitionName = t;
        }));
    },
    m = () => {
      u.splice(0).forEach((e) => e());
    },
    h = () => {
      (d?.(),
        m(),
        document.documentElement.classList.remove(p.transition, p[t]));
    },
    v = !1,
    y = !1,
    b = () =>
      v ||
      y ||
      !l.isConnected ||
      e.get(c)?.id !== i.id ||
      e.get(s).pathname !== o
        ? !1
        : ((v = !0), (0, g.flushSync)(n), !0);
  (f(l), document.documentElement.classList.add(p.transition, p[t]));
  try {
    let n = !1,
      r = null,
      i,
      l = document.startViewTransition(() => {
        if (!y) {
          if ((m(), !b())) {
            n = !0;
            return;
          }
          ((r = document.querySelector(
            `[role="complementary"] [data-shopping-panel-content="${t === `forward` ? `product` : `browse`}"]`,
          )),
            r == null ? (n = !0) : f(r),
            (i = e.get(c)?.id));
        }
      }),
      u = {
        transition: l,
        cleanup: () => {
          ((y = !0), h());
        },
      };
    ((_ = u),
      l.ready.then(
        () => {
          if (_ === u) {
            if (n || !r?.isConnected) {
              l.skipTransition();
              return;
            }
            d = e.watch(({ get: e }) => {
              let t = e(c);
              (t?.id !== i || t?.isFullWidth || e(s).pathname !== o) &&
                l.skipTransition();
            });
          }
        },
        () => {},
      ),
      l.updateCallbackDone.catch((e) => {
        a.error(`Failed to navigate shopping panel`, {
          safe: {},
          sensitive: { error: e },
        });
      }));
    let p = () => {
      _ === u && (h(), (_ = null));
    };
    l.finished.then(p, p);
  } catch (e) {
    if ((h(), v)) throw e;
    b();
  }
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = t()), o(), n(), l(), i(), m(), (_ = null));
  }))();
}
export { h as n, v as t };
//# sourceMappingURL=panel-transition-44353133ec66.js.map
