import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  HMt as n,
  KNt as r,
  WMt as i,
  Y5t as a,
  eln as o,
  n7t as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { D3 as l, T3 as u } from "./app-initial-69cd8dbddec5.js";
import {
  n as d,
  t as f,
} from "./local-environments-settings-content-6297e7f6dc28.js";
function p() {
  let e = (0, m.c)(13),
    n = s(),
    { selectedHostId: r } = l(),
    a = i(`375130565`),
    o;
  if (
    e[0] !== a ||
    e[1] !== n.hash ||
    e[2] !== n.pathname ||
    e[3] !== n.search ||
    e[4] !== n.state ||
    e[5] !== r
  ) {
    o = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let i = new URLSearchParams(n.search);
      if (
        r === `local` &&
        a &&
        n.pathname === `/settings/local-environments` &&
        (n.search === `` || i.get(`view`) === `personal-vault`)
      ) {
        i.get(`view`) === `personal-vault` &&
          (i.delete(`view`), i.set(`tab`, `personal-vault`));
        let r = {
            pathname: `/settings/codex-cloud`,
            search: i.toString(),
            hash: n.hash,
          },
          a;
        (e[7] !== n.state || e[8] !== r
          ? ((a = (0, h.jsx)(t, { to: r, state: n.state, replace: !0 })),
            (e[7] = n.state),
            (e[8] = r),
            (e[9] = a))
          : (a = e[9]),
          (o = a));
        break bb0;
      }
    }
    ((e[0] = a),
      (e[1] = n.hash),
      (e[2] = n.pathname),
      (e[3] = n.search),
      (e[4] = n.state),
      (e[5] = r),
      (e[6] = o));
  } else o = e[6];
  if (o !== Symbol.for(`react.early_return_sentinel`)) return o;
  let c = `${r}:${n.key}`,
    u;
  return (
    e[10] !== r || e[11] !== c
      ? ((u = (0, h.jsx)(f, { settingsHostId: r }, c)),
        (e[10] = r),
        (e[11] = c),
        (e[12] = u))
      : (u = e[12]),
    u
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = c()), a(), u(), r(), n(), d(), (h = o()));
  }))();
}
g();
export { p as LocalEnvironmentsSettings };
//# sourceMappingURL=local-environments-settings-page-330310f72c91.js.map
