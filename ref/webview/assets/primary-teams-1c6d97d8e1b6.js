import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ED as t,
  Nin as n,
  Oin as r,
  SD as i,
  _7t as a,
  eln as o,
  f7t as s,
  sfn as c,
  y7t as l,
} from "./app-shared-122c56612a72.js";
import { D5t as u, Jen as d } from "./app-initial-69cd8dbddec5.js";
import { n as f, t as p } from "./team-avatar-fef5b0ac6318.js";
import { n as m, t as h } from "./team-settings-link-dfee1de90861.js";
import { i as g, n as _ } from "./availability-92d422dc61d1.js";
function v(e) {
  let t = (0, b.c)(27),
    { spaceId: r } = e,
    o = l(d),
    s = a(g, o ?? ``),
    c;
  t[0] === s ? (c = t[1]) : ((c = { enabled: s }), (t[0] = s), (t[1] = c));
  let { data: u, isError: f } = a(i, o ?? ``, c),
    p,
    m,
    h,
    _,
    v,
    S,
    C,
    w;
  if (t[2] !== o || t[3] !== s || t[4] !== f || t[5] !== r || t[6] !== u) {
    w = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = u?.filter(
        (e) =>
          e.workspace_id === o &&
          e.team_space_status === `available` &&
          e.team_space_id === r,
      );
      if (!s || f || !e?.length) {
        w = null;
        break bb0;
      }
      ((C = `flex flex-wrap items-center gap-x-1 gap-y-2 pt-2 text-sm text-secondary select-none`),
        (p = n),
        (_ = `teams.spaces.primaryTeams`),
        (v = `Team Space for {teams}`),
        (S = `Shown under a Space title. teams contains links to the settings of teams that use this as their primary Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`),
        (m = `inline-flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2`),
        (h = e.map(y)));
    }
    ((t[2] = o),
      (t[3] = s),
      (t[4] = f),
      (t[5] = r),
      (t[6] = u),
      (t[7] = p),
      (t[8] = m),
      (t[9] = h),
      (t[10] = _),
      (t[11] = v),
      (t[12] = S),
      (t[13] = C),
      (t[14] = w));
  } else
    ((p = t[7]),
      (m = t[8]),
      (h = t[9]),
      (_ = t[10]),
      (v = t[11]),
      (S = t[12]),
      (C = t[13]),
      (w = t[14]));
  if (w !== Symbol.for(`react.early_return_sentinel`)) return w;
  let T;
  t[15] !== m || t[16] !== h
    ? ((T = { teams: (0, x.jsx)(`span`, { className: m, children: h }) }),
      (t[15] = m),
      (t[16] = h),
      (t[17] = T))
    : (T = t[17]);
  let E;
  t[18] !== p || t[19] !== _ || t[20] !== v || t[21] !== S || t[22] !== T
    ? ((E = (0, x.jsx)(p, {
        id: _,
        defaultMessage: v,
        description: S,
        values: T,
      })),
      (t[18] = p),
      (t[19] = _),
      (t[20] = v),
      (t[21] = S),
      (t[22] = T),
      (t[23] = E))
    : (E = t[23]);
  let D;
  return (
    t[24] !== E || t[25] !== C
      ? ((D = (0, x.jsx)(`div`, { className: C, children: E })),
        (t[24] = E),
        (t[25] = C),
        (t[26] = D))
      : (D = t[26]),
    D
  );
}
function y(e) {
  return (0, x.jsxs)(
    h,
    {
      teamId: e.id,
      children: [
        (0, x.jsx)(p, { avatar: e.avatar, size: `small` }),
        (0, x.jsx)(`span`, { className: `truncate`, children: e.name }),
      ],
    },
    e.id,
  );
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = c()), s(), r(), u(), f(), m(), t(), _(), (x = o()));
  }))();
}
export { S as n, v as t };
//# sourceMappingURL=primary-teams-1c6d97d8e1b6.js.map
