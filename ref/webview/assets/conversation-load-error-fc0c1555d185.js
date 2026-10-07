import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { Mqt as s, jqt as c } from "./app-initial-69cd8dbddec5.js";
function l(e) {
  let r = (0, u.c)(6),
    { title: i, onRetry: a } = e,
    o;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, d.jsx)(n, {
        id: `chatgptConversations.retryHistory`,
        defaultMessage: `Retry`,
        description: `Button that retries loading conversation history after a failed request`,
      })),
      (r[0] = o))
    : (o = r[0]);
  let s;
  r[1] === a
    ? (s = r[2])
    : ((s = (0, d.jsx)(t, { color: `secondary`, onClick: a, children: o })),
      (r[1] = a),
      (r[2] = s));
  let l;
  return (
    r[3] !== s || r[4] !== i
      ? ((l = (0, d.jsx)(c, { title: i, actions: s })),
        (r[3] = s),
        (r[4] = i),
        (r[5] = l))
      : (l = r[5]),
    l
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = o()), r(), i(), s(), (d = a()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=conversation-load-error-fc0c1555d185.js.map
