import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
  zin as a,
} from "./app-shared-122c56612a72.js";
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((o = r()),
      t(),
      (s = i()),
      (c = `__learningBlockCurrencyLocale`),
      (l = (e) => {
        let t = e?.trim().replaceAll(`_`, `-`);
        if (t)
          try {
            return Intl.getCanonicalLocales(t)[0];
          } catch {
            return;
          }
      }),
      (u = (e) => e[c] ?? e.locale),
      (d = ({ children: e, locale: t }) => {
        "use forget";
        let r = n(),
          i = l(t),
          u = (0, o.useMemo)(
            () => (i == null ? r : Object.assign(Object.create(r), { [c]: i })),
            [i, r],
          );
        return (0, s.jsx)(a, { value: u, children: e });
      }));
  }))();
}
export { u as n, f as r, d as t };
//# sourceMappingURL=learning-block-currency-locale-provider-e8135f976320.js.map
