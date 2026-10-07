import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { Fs as a, Ps as o } from "./app-initial-69cd8dbddec5.js";
import { r as s, t as c } from "./state-e5e59305afd6.js";
function l(e) {
  let n = (0, u.c)(9),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ hostId: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] !== r || n[4] !== i.pullRequest
    ? ((a = { hostId: r, pullRequest: i.pullRequest }),
      (n[3] = r),
      (n[4] = i.pullRequest),
      (n[5] = a))
    : (a = n[5]);
  let c = t(s, a),
    l;
  return (
    n[6] !== c || n[7] !== i
      ? ((l = (0, d.jsx)(o, { ...i, data: c })),
        (n[6] = c),
        (n[7] = i),
        (n[8] = l))
      : (l = n[8]),
    l
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = i()), r(), a(), c(), (d = n()));
  }))();
}
f();
export { l as GitHubPullRequestPreviewContent };
//# sourceMappingURL=content-fba5425c725c.js.map
