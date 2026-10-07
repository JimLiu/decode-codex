import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t } from "./app-shared-122c56612a72.js";
var n, r;
function i() {
  return (i = e(() => {
    ((n = t()),
      (r = ({ disabled: e = !1, minWidth: t = 448 } = {}) => {
        let [r, i] = (0, n.useState)(null),
          [a, o] = (0, n.useState)(!1),
          s = (0, n.useCallback)((e) => {
            i(e);
          }, []);
        return (
          (0, n.useEffect)(() => {
            if (e || r == null) {
              o(!1);
              return;
            }
            let n = (e) => {
              e > 0 && o(e >= t);
            };
            if (
              (n(r.getBoundingClientRect().width), typeof ResizeObserver > `u`)
            )
              return;
            let i = new ResizeObserver(([e]) => {
              e && n(e.contentRect.width);
            });
            return (i.observe(r), () => i.disconnect());
          }, [e, t, r]),
          { isWideLayout: a, visualizationRef: s }
        );
      }));
  }))();
}
export { r as n, i as t };
//# sourceMappingURL=use-learning-block-wide-layout-e19667543b03.js.map
