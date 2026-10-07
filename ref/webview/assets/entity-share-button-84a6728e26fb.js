import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  ME as n,
  PE as r,
  QT as i,
  VS as a,
  XT as o,
  cfn as s,
  eln as c,
  q4 as l,
  sfn as u,
  vtt as d,
} from "./app-shared-122c56612a72.js";
function f(e) {
  let r = (0, p.c)(17),
    {
      label: i,
      getUrl: a,
      onCopied: s,
      onCopyFailed: c,
      color: u,
      radius: d,
      size: f,
    } = e,
    g = u === void 0 ? `ghostActive` : u,
    _ = d === void 0 ? `default` : d,
    v = f === void 0 ? `entityHeader` : f,
    y = (0, m.useRef)(null),
    [b, x] = (0, m.useState)(!1),
    S,
    C;
  (r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = () => () => {
        y.current?.abort();
      }),
      (C = []),
      (r[0] = S),
      (r[1] = C))
    : ((S = r[0]), (C = r[1])),
    (0, m.useEffect)(S, C));
  let w;
  r[2] !== a || r[3] !== s || r[4] !== c
    ? ((w = (e) => {
        if (y.current != null) return;
        let n = new AbortController();
        ((y.current = n),
          x(!0),
          (async () => {
            try {
              let r = a(n.signal),
                i =
                  typeof r == `string`
                    ? r
                    : r.then((e) => (n.signal.throwIfAborted(), e)),
                o = await t(i, e);
              n.signal.aborted || (o ? s() : c?.());
            } catch {
              n.signal.aborted || c?.();
            }
          })().finally(() => {
            n.signal.aborted || ((y.current = null), x(!1));
          }));
      }),
      (r[2] = a),
      (r[3] = s),
      (r[4] = c),
      (r[5] = w))
    : (w = r[5]);
  let T;
  r[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, h.jsx)(l, {})), (r[6] = T))
    : (T = r[6]);
  let E;
  r[7] !== g ||
  r[8] !== b ||
  r[9] !== i ||
  r[10] !== _ ||
  r[11] !== v ||
  r[12] !== w
    ? ((E = (0, h.jsx)(n, {
        type: `button`,
        color: g,
        radius: _,
        size: v,
        "aria-label": i,
        "aria-busy": b,
        "aria-disabled": b,
        onClick: w,
        children: T,
      })),
      (r[7] = g),
      (r[8] = b),
      (r[9] = i),
      (r[10] = _),
      (r[11] = v),
      (r[12] = w),
      (r[13] = E))
    : (E = r[13]);
  let D;
  return (
    r[14] !== i || r[15] !== E
      ? ((D = (0, h.jsx)(o, { tooltipContent: i, children: E })),
        (r[14] = i),
        (r[15] = E),
        (r[16] = D))
      : (D = r[16]),
    D
  );
}
var p, m, h;
function g() {
  return (g = e(() => {
    ((p = u()), (m = s()), r(), d(), i(), a(), (h = c()));
  }))();
}
export { g as n, f as t };
//# sourceMappingURL=entity-share-button-84a6728e26fb.js.map
