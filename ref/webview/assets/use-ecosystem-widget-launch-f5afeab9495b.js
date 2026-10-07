import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, sfn as n } from "./app-shared-122c56612a72.js";
function r(e) {
  let t = (0, i.c)(9),
    { launch: n, onError: r } = e,
    o = (0, a.useRef)(null),
    s,
    c;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = () => () => {
        o.current?.controller.abort();
      }),
      (c = []),
      (t[0] = s),
      (t[1] = c))
    : ((s = t[0]), (c = t[1])),
    (0, a.useEffect)(s, c));
  let [l, u] = (0, a.useState)(null),
    d;
  t[2] !== n || t[3] !== r
    ? ((d = async (e) => {
        if (o.current?.pending) return;
        o.current?.controller.abort();
        let t = { controller: new AbortController(), pending: !0 };
        o.current = t;
        let { signal: i } = t.controller,
          a;
        u({ kind: `loading` });
        try {
          let r = await n(e, i, (e) => {
            ((a = e), i.aborted || u({ kind: `loading`, tracking: a }));
          });
          ((t.pending = !1), i.aborted || u({ kind: `ready`, result: r }));
        } catch (e) {
          let n = e;
          ((t.pending = !1),
            i.aborted ||
              (r?.(n), i.aborted || u({ kind: `error`, tracking: a })));
        }
      }),
      (t[2] = n),
      (t[3] = r),
      (t[4] = d))
    : (d = t[4]);
  let f = d,
    p;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => {
        (o.current?.controller.abort(), (o.current = null), u(null));
      }),
      (t[5] = p))
    : (p = t[5]);
  let m;
  return (
    t[6] !== l || t[7] !== f
      ? ((m = { close: p, dialog: l, launch: f }),
        (t[6] = l),
        (t[7] = f),
        (t[8] = m))
      : (m = t[8]),
    m
  );
}
var i, a;
function o() {
  return (o = e(() => {
    ((i = n()), (a = t()));
  }))();
}
export { r as n, o as t };
//# sourceMappingURL=use-ecosystem-widget-launch-f5afeab9495b.js.map
