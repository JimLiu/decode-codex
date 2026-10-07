import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  L7t as n,
  Nin as r,
  Oin as i,
  _7t as a,
  eln as o,
  f7t as s,
  kQt as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import {
  Fj as u,
  Ij as d,
  KOn as f,
  UOn as p,
  iKt as m,
  qOn as h,
  rKt as g,
} from "./app-initial-69cd8dbddec5.js";
import {
  Qo as _,
  Xo as v,
  Yo as y,
  Zo as b,
} from "./app-primary-1a9a7a89414a.js";
function x(e) {
  let t = (0, S.c)(18),
    { icon: n, screenshot: i, title: a } = e,
    o;
  t[0] === i ? (o = t[1]) : ((o = p(i)), (t[0] = i), (t[1] = o));
  let s = o,
    c;
  t[2] === i ? (c = t[3]) : ((c = h(i)), (t[2] = i), (t[3] = c));
  let l = c,
    d;
  t[4] === i?.tool_summary
    ? (d = t[5])
    : ((d = i?.tool_summary?.slice(0, 600).trim()),
      (t[4] = i?.tool_summary),
      (t[5] = d));
  let f = d;
  if (!s && !l && !f) return null;
  let m;
  t[6] !== s || t[7] !== l
    ? ((m = l
        ? (0, C.jsx)(r, {
            id: `chatgptConversations.cloudBrowser.preview.sites`,
            defaultMessage: `Sites`,
            description: `Product name shown below a cloud-browser preview of an unpublished ChatGPT Sites website`,
          })
        : s),
      (t[6] = s),
      (t[7] = l),
      (t[8] = m))
    : (m = t[8]);
  let g;
  t[9] === f
    ? (g = t[10])
    : ((g = f ? { kind: `text`, content: f, lines: 3 } : null),
      (t[9] = f),
      (t[10] = g));
  let _;
  t[11] === g ? (_ = t[12]) : ((_ = [g]), (t[11] = g), (t[12] = _));
  let v;
  return (
    t[13] !== n || t[14] !== m || t[15] !== _ || t[16] !== a
      ? ((v = (0, C.jsx)(u, { icon: n, subtitle: m, title: a, sections: _ })),
        (t[13] = n),
        (t[14] = m),
        (t[15] = _),
        (t[16] = a),
        (t[17] = v))
      : (v = t[17]),
    v
  );
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = l()), i(), d(), f(), (C = o()));
  }))();
}
function T(e) {
  let t = (0, E.c)(7),
    { conversationId: n, targetTabId: r, tab: i } = e,
    o;
  t[0] !== n || t[1] !== r
    ? ((o = [n, r]), (t[0] = n), (t[1] = r), (t[2] = o))
    : (o = t[2]);
  let s = a(k, o),
    c;
  return (
    t[3] !== s || t[4] !== i.icon || t[5] !== i.title
      ? ((c = (0, O.jsx)(x, { icon: i.icon, screenshot: s, title: i.title })),
        (t[3] = s),
        (t[4] = i.icon),
        (t[5] = i.title),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
var E, D, O, k;
function A() {
  return (A = e(() => {
    ((E = l()),
      (D = t(c(), 1)),
      s(),
      m(),
      w(),
      _(),
      (O = o()),
      (k = n(g, ([e, t], { scope: n }) => {
        let r = n.get(v, e),
          i = n.get(y, e);
        return i.mode === `live` && t != null
          ? (0, D.default)(r, (e) => e.tab_id === t)
          : r[b(i, r)];
      })));
  }))();
}
A();
export { T as RegisteredCloudBrowserThumbnail };
//# sourceMappingURL=registered-4f826a4ed49d.js.map
