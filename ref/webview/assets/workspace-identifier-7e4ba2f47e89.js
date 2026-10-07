import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HMt as t,
  Hz as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Uz as o,
  VMt as s,
  _7t as c,
  eln as l,
  f7t as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
function f(e, t, n, r) {
  let i = r.filter((e) => e.name === n && e.id !== t).map((e) => e.id);
  if (i.length === 0 || !s(e, `3946177020`).get(`show_creation_date`, !1))
    return;
  let a = Math.min(6, t.length);
  for (; a < t.length && i.some((e) => e.slice(-a) === t.slice(-a)); ) a += 1;
  return t.slice(-a);
}
function p() {
  return (p = e(() => {
    t();
  }))();
}
function m(e) {
  let t = (0, h.c)(13),
    { workspaceId: i, shortId: o, accountId: s, sameNameWorkspaceIds: l } = e,
    u = a(),
    { data: d, isError: f } = c(n, s),
    p;
  t[0] !== s || t[1] !== d?.accounts || t[2] !== u || t[3] !== f
    ? ((p = function (e) {
        let t = s == null || f ? void 0 : d?.accounts[e]?.account,
          n = t?.created_time == null ? NaN : Date.parse(t.created_time);
        return Number.isFinite(n)
          ? u.formatDate(n, { year: `numeric`, month: `short`, day: `numeric` })
          : void 0;
      }),
      (t[0] = s),
      (t[1] = d?.accounts),
      (t[2] = u),
      (t[3] = f),
      (t[4] = p))
    : (p = t[4]);
  let m = p,
    _;
  t[5] !== m || t[6] !== i
    ? ((_ = m(i)), (t[5] = m), (t[6] = i), (t[7] = _))
    : (_ = t[7]);
  let v = _,
    y = !v || l.some((e) => e !== i && m(e) === v),
    b = v ? `date` : `none`,
    x = v ?? ``,
    S = y ? `yes` : `no`,
    C;
  return (
    t[8] !== o || t[9] !== b || t[10] !== x || t[11] !== S
      ? ((C = (0, g.jsx)(r, {
          id: `workspaceSwitcher.creationDateIdentifier`,
          defaultMessage: `{details, select, date {Created {date}{showId, select, yes { · ID {id}} other {}}} other {ID {id}}}`,
          description: `Short secondary label in the account menu and workspace picker, helping users distinguish workspaces with the same name. details is date when a creation date is available, otherwise none. date is a localized creation calendar date including the year. showId is yes when the date is missing or matches another workspace, otherwise no. id is a distinguishing workspace ID suffix, not a name.`,
          values: { details: b, date: x, showId: S, id: o },
        })),
        (t[8] = o),
        (t[9] = b),
        (t[10] = x),
        (t[11] = S),
        (t[12] = C))
      : (C = t[12]),
    C
  );
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = d()), u(), i(), o(), (g = l()));
  }))();
}
export { p as i, _ as n, f as r, m as t };
//# sourceMappingURL=workspace-identifier-7e4ba2f47e89.js.map
