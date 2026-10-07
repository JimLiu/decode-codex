import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  LE as n,
  Nin as r,
  Oin as i,
  RE as a,
  UT as o,
  Ucn as s,
  WT as c,
  _h as l,
  eln as u,
  f7t as d,
  gh as f,
  sfn as p,
  y7t as m,
} from "./app-shared-122c56612a72.js";
import { JY as h, YY as g } from "./app-initial-69cd8dbddec5.js";
function _(e) {
  let i = (0, v.c)(14),
    { stage: a } = e,
    o = m(c),
    s = !o && `motion-safe:animate-pulse`,
    l;
  i[0] === s
    ? (l = i[1])
    : ((l = t(`text-tertiary`, s)), (i[0] = s), (i[1] = l));
  let u;
  i[2] === l
    ? (u = i[3])
    : ((u = (0, y.jsx)(h.ItemLeading, {
        children: (0, y.jsx)(n, { asset: f, className: l }),
      })),
      (i[2] = l),
      (i[3] = u));
  let d = !o && `loading-shimmer-pure-text`,
    p;
  i[4] === d ? (p = i[5]) : ((p = t(d)), (i[4] = d), (i[5] = p));
  let g;
  i[6] === a
    ? (g = i[7])
    : ((g =
        a === `registering` || a === `completed`
          ? (0, y.jsx)(r, {
              id: `codex.localConversation.environmentSummary.attachingWorktree`,
              defaultMessage: `Attaching worktree…`,
              description: `Summary panel status while a newly created worktree is being attached to this task`,
            })
          : (0, y.jsx)(r, {
              id: `codex.localConversation.environmentSummary.creatingWorktree`,
              defaultMessage: `Creating worktree…`,
              description: `Summary panel status while a managed Git worktree is being created for this task`,
            })),
      (i[6] = a),
      (i[7] = g));
  let _;
  i[8] !== p || i[9] !== g
    ? ((_ = (0, y.jsx)(h.ItemLabel, {
        children: (0, y.jsx)(`span`, { className: p, children: g }),
      })),
      (i[8] = p),
      (i[9] = g),
      (i[10] = _))
    : (_ = i[10]);
  let b;
  return (
    i[11] !== u || i[12] !== _
      ? ((b = (0, y.jsxs)(h.Item, {
          className: `select-none`,
          role: `status`,
          children: [u, _],
        })),
        (i[11] = u),
        (i[12] = _),
        (i[13] = b))
      : (b = i[13]),
    b
  );
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = p()), l(), s(), d(), i(), a(), o(), g(), (y = u()));
  }))();
}
export { b as n, _ as t };
//# sourceMappingURL=worktree-creation-row-8b7215b782c4.js.map
