import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  _Yt as r,
  cfn as i,
  eln as a,
  gYt as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import { Fj as c, Ij as l } from "./app-initial-69cd8dbddec5.js";
import { n as u, t as d } from "./excerpt-ffd96fefba53.js";
function f(e) {
  let n = (0, p.c)(18),
    { hostId: i, icon: a, path: o, previewKind: s, readState: l, title: u } = e,
    f = r(),
    g;
  n[0] !== i || n[1] !== o || n[2] !== s || n[3] !== f || n[4] !== l
    ? ((g = () => {
        let e = l()?.thumbnail;
        if (e?.hostId === i && e.path === o && e.previewKind === s)
          return e.excerpt;
        let t = f.getQueryData([`chatgpt-text-document-preview`, i, o]);
        return t == null ? null : d(t, s);
      }),
      (n[0] = i),
      (n[1] = o),
      (n[2] = s),
      (n[3] = f),
      (n[4] = l),
      (n[5] = g))
    : (g = n[5]);
  let [_] = (0, m.useState)(g),
    v;
  if (s === `html`) {
    let e;
    (n[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, h.jsx)(t, {
          id: `chatgptTextDocumentPreview.thumbnail.html`,
          defaultMessage: `HTML`,
          description: `Document format shown beneath the filename in an HTML document tab preview`,
        })),
        (n[6] = e))
      : (e = n[6]),
      (v = e));
  } else if (s === `markdown`) {
    let e;
    (n[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, h.jsx)(t, {
          id: `chatgptTextDocumentPreview.thumbnail.markdown`,
          defaultMessage: `Markdown`,
          description: `Document format shown beneath the filename in a Markdown document tab preview`,
        })),
        (n[7] = e))
      : (e = n[7]),
      (v = e));
  } else {
    let e;
    (n[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, h.jsx)(t, {
          id: `chatgptTextDocumentPreview.thumbnail.plainText`,
          defaultMessage: `Plain text`,
          description: `Document format shown beneath the filename in a plain text document tab preview`,
        })),
        (n[8] = e))
      : (e = n[8]),
      (v = e));
  }
  let y;
  n[9] === _
    ? (y = n[10])
    : ((y = !!_ && { kind: `text`, content: _, lines: 8 }),
      (n[9] = _),
      (n[10] = y));
  let b;
  n[11] === y ? (b = n[12]) : ((b = [y]), (n[11] = y), (n[12] = b));
  let x;
  return (
    n[13] !== a || n[14] !== v || n[15] !== b || n[16] !== u
      ? ((x = (0, h.jsx)(c, { icon: a, title: u, subtitle: v, sections: b })),
        (n[13] = a),
        (n[14] = v),
        (n[15] = b),
        (n[16] = u),
        (n[17] = x))
      : (x = n[17]),
    x
  );
}
var p, m, h;
function g() {
  return (g = e(() => {
    ((p = s()), o(), (m = i()), n(), l(), u(), (h = a()));
  }))();
}
g();
export { f as ChatGptTextDocumentThumbnail };
//# sourceMappingURL=thumbnail-46b8f31ed656.js.map
