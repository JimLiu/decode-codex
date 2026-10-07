import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  KTt as n,
  UTt as r,
  XH as i,
  YH as a,
  ZH as o,
  cfn as s,
  eln as c,
  ept as l,
  f7t as u,
  m7t as d,
  sfn as f,
} from "./app-shared-122c56612a72.js";
import {
  Fj as p,
  Ij as m,
  iKt as h,
  rKt as g,
} from "./app-initial-69cd8dbddec5.js";
function _(e) {
  let t = (0, v.c)(17),
    { content: r, icon: a, title: s } = e,
    c = d(g),
    u;
  t[0] !== r || t[1] !== c
    ? ((u = () => {
        let { view: e } = r,
          t = `tool` in e ? e.tool.description?.trim() : void 0;
        if (e.pluginId == null) return t;
        let a = o(e.hostId),
          s = a ? c.get(l) : null;
        if (a && s == null) return t;
        let u = a ? void 0 : c.query.getData(n, { hostId: e.hostId })?.roots;
        return (
          c.query
            .getData(i, { accountId: s, hostId: e.hostId, roots: u })
            ?.find((t) => {
              let { plugin: n } = t;
              return n.id === e.pluginId || n.remotePluginId === e.pluginId;
            })
            ?.description?.trim() || t
        );
      }),
      (t[0] = r),
      (t[1] = c),
      (t[2] = u))
    : (u = t[2]);
  let [f] = (0, y.useState)(u),
    m = r.type === `file-viewer` ? r.path : null,
    h;
  t[3] !== f || t[4] !== s
    ? ((h = f === s.trim() ? null : f?.slice(0, 1e3)),
      (t[3] = f),
      (t[4] = s),
      (t[5] = h))
    : (h = t[5]);
  let _ = h;
  if (!m && !_) return null;
  let x;
  t[6] === m
    ? (x = t[7])
    : ((x = !!m && { kind: `text`, variant: `caption`, content: m, lines: 2 }),
      (t[6] = m),
      (t[7] = x));
  let S;
  t[8] === _
    ? (S = t[9])
    : ((S = !!_ && { kind: `text`, content: _, lines: 6 }),
      (t[8] = _),
      (t[9] = S));
  let C;
  t[10] !== x || t[11] !== S
    ? ((C = [x, S]), (t[10] = x), (t[11] = S), (t[12] = C))
    : (C = t[12]);
  let w;
  return (
    t[13] !== a || t[14] !== C || t[15] !== s
      ? ((w = (0, b.jsx)(p, {
          icon: a,
          title: s,
          subtitle: null,
          sections: C,
        })),
        (t[13] = a),
        (t[14] = C),
        (t[15] = s),
        (t[16] = w))
      : (w = t[16]),
    w
  );
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = f()), u(), (y = s()), m(), h(), t(), a(), r(), (b = c()));
  }))();
}
x();
export { _ as McpExtensionTabThumbnail };
//# sourceMappingURL=thumbnail-e5915c2a0e96.js.map
