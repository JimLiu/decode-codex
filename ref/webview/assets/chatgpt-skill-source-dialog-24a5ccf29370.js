import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  K9 as t,
  TE as n,
  eln as r,
  sfn as i,
  vtt as a,
  wE as o,
} from "./app-shared-122c56612a72.js";
import { DYt as s, EYt as c } from "./app-initial-69cd8dbddec5.js";
import { r as l, t as u } from "./plugin-skill-preview-25b58eb94492.js";
function d(e) {
  let n = (0, f.c)(10),
    { source: r, shouldBlockExternalEgress: i, onClose: a } = e;
  if (r.pluginId != null) {
    let e;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, p.jsx)(t, {})), (n[0] = e))
      : (e = n[0]);
    let o;
    return (
      n[1] !== a ||
      n[2] !== i ||
      n[3] !== r.label ||
      n[4] !== r.pluginId ||
      n[5] !== r.pluginName
        ? ((o = (0, p.jsx)(u, {
            skillName: r.label,
            title: r.label,
            description: r.pluginName,
            icon: e,
            pluginId: r.pluginId,
            shouldBlockExternalEgress: i,
            onClose: a,
          })),
          (n[1] = a),
          (n[2] = i),
          (n[3] = r.label),
          (n[4] = r.pluginId),
          (n[5] = r.pluginName),
          (n[6] = o))
        : (o = n[6]),
      o
    );
  }
  let o;
  return (
    n[7] !== a || n[8] !== r.skillId
      ? ((o =
          r.skillId == null
            ? null
            : (0, p.jsx)(m, { skillId: r.skillId, onClose: a })),
        (n[7] = a),
        (n[8] = r.skillId),
        (n[9] = o))
      : (o = n[9]),
    o
  );
}
var f, p, m;
function h() {
  return (h = e(() => {
    ((f = i()), c(), a(), o(), l(), (p = r()), (m = n(s)));
  }))();
}
h();
export { d as ChatGptSkillSourceDialog };
//# sourceMappingURL=chatgpt-skill-source-dialog-24a5ccf29370.js.map
