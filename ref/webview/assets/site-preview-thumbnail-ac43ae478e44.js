import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Iut as t,
  L7t as n,
  Put as r,
  _7t as i,
  eln as a,
  f7t as o,
  hdt as s,
  idt as c,
  sfn as l,
  wdt as u,
} from "./app-shared-122c56612a72.js";
import {
  Fj as d,
  Ij as f,
  JO as p,
  YO as m,
  iKt as h,
  rKt as g,
} from "./app-initial-69cd8dbddec5.js";
function _(e) {
  let t = (0, v.c)(16),
    { resource: n, icon: a, title: o } = e,
    s = i(b, n.projectId);
  if (s == null) return null;
  let c, l, u, f;
  if (t[0] !== a || t[1] !== n || t[2] !== s.liveUrl || t[3] !== o) {
    let e = r(n, s.liveUrl);
    ((c = d),
      (l = a),
      (u = o),
      (f = p(e.url)),
      (t[0] = a),
      (t[1] = n),
      (t[2] = s.liveUrl),
      (t[3] = o),
      (t[4] = c),
      (t[5] = l),
      (t[6] = u),
      (t[7] = f));
  } else ((c = t[4]), (l = t[5]), (u = t[6]), (f = t[7]));
  let m;
  t[8] === s.screenshot
    ? (m = t[9])
    : ((m = [{ kind: `image`, src: s.screenshot, fit: `cover` }]),
      (t[8] = s.screenshot),
      (t[9] = m));
  let h;
  return (
    t[10] !== c || t[11] !== l || t[12] !== u || t[13] !== f || t[14] !== m
      ? ((h = (0, y.jsx)(c, { icon: l, title: u, subtitle: f, sections: m })),
        (t[10] = c),
        (t[11] = l),
        (t[12] = u),
        (t[13] = f),
        (t[14] = m),
        (t[15] = h))
      : (h = t[15]),
    h
  );
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = l()),
      o(),
      f(),
      h(),
      t(),
      u(),
      m(),
      (y = a()),
      (b = n(g, (e, { scope: t }) => {
        let n = t.query.getData(s, e),
          r =
            n?.screenshot_url == null
              ? void 0
              : t.queryClient.getQueryData([...c, n.screenshot_url]);
        return r == null
          ? null
          : { screenshot: r, liveUrl: n?.current_live_url };
      })));
  }))();
}
x();
export { _ as SitePreviewThumbnail };
//# sourceMappingURL=site-preview-thumbnail-ac43ae478e44.js.map
