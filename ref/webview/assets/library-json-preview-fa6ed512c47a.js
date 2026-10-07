import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  B as i,
  H as a,
  N as o,
  rt as s,
  yt as c,
} from "./dist-83074df72a1b.js";
import { n as l, t as u } from "./dist-38dcc2451bea.js";
import {
  n as d,
  t as f,
} from "./chatgpt-code-block-editor-theme-33d09d3241db.js";
function p(e) {
  let t = (0, h.c)(6),
    { content: n, fileName: r } = e,
    [i, a] = (0, g.useState)(null),
    s,
    c;
  (t[0] !== i || t[1] !== n || t[2] !== r
    ? ((s = () => {
        if (i == null) return;
        let e = new o({
          parent: i,
          doc: n,
          extensions: [
            v,
            o.contentAttributes.of({ "aria-label": r, tabindex: `0` }),
          ],
        });
        return () => e.destroy();
      }),
      (c = [i, n, r]),
      (t[0] = i),
      (t[1] = n),
      (t[2] = r),
      (t[3] = s),
      (t[4] = c))
    : ((s = t[3]), (c = t[4])),
    (0, g.useLayoutEffect)(s, c));
  let l;
  return (
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, _.jsx)(`div`, {
          ref: a,
          className: `h-full min-h-0 w-full overflow-auto bg-surface text-start text-sm`,
          dir: `ltr`,
          onPointerDown: m,
        })),
        (t[5] = l))
      : (l = t[5]),
    l
  );
}
function m(e) {
  return e.stopPropagation();
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    ((h = r()),
      u(),
      c(),
      i(),
      (g = t()),
      d(),
      (_ = n()),
      (v = [
        o.theme({
          ".cm-content": { lineHeight: `var(--text-sm--line-height)` },
          ".text-codex-syntax-string": {
            color: `light-dark(#2c6732, var(--color-codex-syntax-string))`,
          },
        }),
        f,
        l(),
        a(),
        s.readOnly.of(!0),
        o.editable.of(!1),
        o.lineWrapping,
      ]));
  }))();
}
y();
export { p as LibraryJsonPreview };
//# sourceMappingURL=library-json-preview-fa6ed512c47a.js.map
