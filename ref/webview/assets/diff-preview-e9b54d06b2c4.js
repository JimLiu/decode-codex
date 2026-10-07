import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./file-diff-e453bdb9267b.js";
function a(e) {
  let t = (0, o.c)(8),
    { files: n, mount: r, wordWrap: a } = e,
    c;
  if (t[0] !== n || t[1] !== a) {
    let e;
    (t[3] === a
      ? (e = t[4])
      : ((e = (e, t) =>
          (0, s.jsxs)(
            `div`,
            {
              className: `flex min-w-0 flex-col gap-2`,
              children: [
                (0, s.jsx)(`div`, {
                  className: `truncate px-4 font-mono text-xs text-secondary`,
                  title: e.name,
                  children: e.name,
                }),
                (0, s.jsx)(i, {
                  diffStyle: `unified`,
                  fileDiff: e,
                  hunkSeparators: `simple`,
                  overflow: a ? `wrap` : `scroll`,
                }),
              ],
            },
            t,
          )),
        (t[3] = a),
        (t[4] = e)),
      (c = n.map(e)),
      (t[0] = n),
      (t[1] = a),
      (t[2] = c));
  } else c = t[2];
  let l;
  return (
    t[5] !== r || t[6] !== c
      ? ((l = (0, s.jsx)(`div`, {
          ref: r,
          className: `flex min-w-0 flex-col gap-4`,
          "data-page-code-block-preview": ``,
          children: c,
        })),
        (t[5] = r),
        (t[6] = c),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = n()), r(), (s = t()));
  }))();
}
c();
export { a as PageDiffPreview };
//# sourceMappingURL=diff-preview-e9b54d06b2c4.js.map
