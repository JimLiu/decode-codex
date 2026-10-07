import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Hdn as n,
  Mdn as r,
  Pdn as i,
  Sdn as a,
  Tdn as o,
  udn as s,
} from "./app-shared-122c56612a72.js";
function c(e, t, n, r) {
  let i = d.parse(e);
  return {
    ...i,
    name: `tsrx`,
    repository: {
      ...i.repository,
      ...u.parse(t),
      ...u.parse(n),
      ...u.parse(r),
    },
    embeddedLangs: [`jsx`, `tsx`, `typescript`, `css`],
  };
}
var l, u, d;
function f() {
  return (f = e(() => {
    (s(),
      (l = r(() =>
        i({
          include: n().optional(),
          name: n().optional(),
          contentName: n().optional(),
          match: n().optional(),
          captures: t(n(), l).optional(),
          begin: n().optional(),
          beginCaptures: t(n(), l).optional(),
          end: n().optional(),
          endCaptures: t(n(), l).optional(),
          while: n().optional(),
          whileCaptures: t(n(), l).optional(),
          patterns: a(l).optional(),
          repository: t(n(), l).optional(),
          applyEndPatternLast: o().optional(),
        }),
      )),
      (u = t(n(), l)),
      (d = i({
        name: n(),
        scopeName: n(),
        patterns: a(l),
        repository: u,
        injections: u.optional(),
        injectionSelector: n().optional(),
        fileTypes: a(n()).optional(),
        firstLineMatch: n().optional(),
      })));
  }))();
}
f();
export { c as assembleTsrxGrammar };
//# sourceMappingURL=tsrx-grammar-schema-c23c1dce2cd4.js.map
