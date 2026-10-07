import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ZS as t,
  eC as n,
  eln as r,
  sfn as i,
  tC as a,
} from "./app-shared-122c56612a72.js";
import { Ma as o, Na as s } from "./app-initial-69cd8dbddec5.js";
import { n as c, t as l } from "./resource-preview-f4df925d91b5.js";
function u(e) {
  let t = (0, p.c)(15),
    { block: n, title: r } = e;
  if (n.type === `resource`) {
    let e;
    t[0] !== n.resource.uri || t[1] !== r
      ? ((e = { type: `resource_link`, uri: n.resource.uri, name: r }),
        (t[0] = n.resource.uri),
        (t[1] = r),
        (t[2] = e))
      : (e = t[2]);
    let i;
    t[3] === n.resource
      ? (i = t[4])
      : ((i = { contents: [n.resource] }), (t[3] = n.resource), (t[4] = i));
    let a;
    return (
      t[5] !== e || t[6] !== i
        ? ((a = (0, m.jsx)(l, { resource: e, result: i })),
          (t[5] = e),
          (t[6] = i),
          (t[7] = a))
        : (a = t[7]),
      a
    );
  }
  let i;
  t[8] !== n.description ||
  t[9] !== n.text ||
  t[10] !== n.type ||
  t[11] !== n.uri
    ? ((i =
        n.type === `text`
          ? n.text
          : [n.description, n.uri].filter(d).join(`

`)),
      (t[8] = n.description),
      (t[9] = n.text),
      (t[10] = n.type),
      (t[11] = n.uri),
      (t[12] = i))
    : (i = t[12]);
  let a;
  return (
    t[13] === i
      ? (a = t[14])
      : ((a = (0, m.jsx)(`div`, {
          className: `flex h-full flex-col gap-4 overflow-auto p-4`,
          children: (0, m.jsx)(`pre`, {
            className: `text-sm break-words whitespace-pre-wrap select-text`,
            children: i,
          }),
        })),
        (t[13] = i),
        (t[14] = a)),
    a
  );
}
function d(e) {
  return !!e;
}
function f(e) {
  let r = (0, p.c)(14),
    { block: i, title: a, onClose: s } = e;
  if (i.type === `image`) {
    let e = `data:${i.mimeType};base64,${i.data}`,
      t;
    return (
      r[0] !== s || r[1] !== e || r[2] !== a
        ? ((t = (0, m.jsx)(o, { alt: a, open: !0, src: e, onOpenChange: s })),
          (r[0] = s),
          (r[1] = e),
          (r[2] = a),
          (r[3] = t))
        : (t = r[3]),
      t
    );
  }
  let c;
  r[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { "aria-describedby": void 0 }), (r[4] = c))
    : (c = r[4]);
  let l;
  r[5] === a
    ? (l = r[6])
    : ((l = (0, m.jsx)(n, { className: `sr-only`, children: a })),
      (r[5] = a),
      (r[6] = l));
  let d;
  r[7] !== i || r[8] !== a
    ? ((d = (0, m.jsx)(u, { block: i, title: a })),
      (r[7] = i),
      (r[8] = a),
      (r[9] = d))
    : (d = r[9]);
  let f;
  return (
    r[10] !== s || r[11] !== l || r[12] !== d
      ? ((f = (0, m.jsxs)(t, {
          contentProps: c,
          open: !0,
          size: `xwideTall`,
          onOpenChange: s,
          children: [l, d],
        })),
        (r[10] = s),
        (r[11] = l),
        (r[12] = d),
        (r[13] = f))
      : (f = r[13]),
    f
  );
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = i()), a(), s(), c(), (m = r()));
  }))();
}
h();
export { u as McpAppContextPreview, f as McpAppContextPreviewDialog };
//# sourceMappingURL=mcp-app-context-preview-97941d288714.js.map
