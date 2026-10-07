import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  Y5t as i,
  eln as a,
  i7t as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import { Uz as c, Wz as l } from "./app-initial-69cd8dbddec5.js";
function u(e) {
  let n = (0, d.c)(10),
    { selectedTab: i } = e,
    a = r(),
    s = o(),
    l;
  n[0] === a
    ? (l = n[1])
    : ((l = a.formatMessage({
        id: `settings.worktrees.tabs`,
        defaultMessage: `Worktrees settings`,
        description: `Accessible label for worktree settings tabs`,
      })),
      (n[0] = a),
      (n[1] = l));
  let u;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = {
        key: `general`,
        name: (0, f.jsx)(t, {
          id: `settings.worktrees.general`,
          defaultMessage: `General`,
          description: `Tab showing worktree management and cleanup settings`,
        }),
      }),
      (n[2] = u))
    : (u = n[2]);
  let p;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = [
        u,
        {
          key: `environments`,
          name: (0, f.jsx)(t, {
            id: `settings.worktrees.environments`,
            defaultMessage: `Environments`,
            description: `Tab showing local environment setup for worktrees`,
          }),
        },
      ]),
      (n[3] = p))
    : (p = n[3]);
  let m;
  n[4] === s
    ? (m = n[5])
    : ((m = (e) =>
        void s(
          e === `general`
            ? `/settings/worktrees`
            : `/settings/worktrees?tab=environments`,
        )),
      (n[4] = s),
      (n[5] = m));
  let h;
  return (
    n[6] !== i || n[7] !== l || n[8] !== m
      ? ((h = (0, f.jsx)(c, {
          ariaLabel: l,
          selectedKey: i,
          tabs: p,
          variant: `toolbar`,
          onSelect: m,
        })),
        (n[6] = i),
        (n[7] = l),
        (n[8] = m),
        (n[9] = h))
      : (h = n[9]),
    h
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = s()), n(), i(), l(), (f = a()));
  }))();
}
export { p as n, u as t };
//# sourceMappingURL=settings-tabs-4f2f329f86b3.js.map
