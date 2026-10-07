import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as ee,
  BD as te,
  Cst as t,
  Din as n,
  ED as r,
  Fy as i,
  LE as a,
  ME as o,
  Mst as s,
  Nin as c,
  Nst as l,
  Ny as ne,
  Oin as u,
  PE as d,
  QMt as f,
  RE as p,
  Rin as m,
  Sst as h,
  VD as re,
  _7t as g,
  cC as _,
  eln as v,
  f7t as y,
  ikt as ie,
  mkt as b,
  oC as x,
  pC as ae,
  sfn as S,
  y7t as oe,
} from "./app-shared-122c56612a72.js";
import { n as C, t as w } from "./team-avatar-fef5b0ac6318.js";
function T(e) {
  let t = (0, D.c)(69),
    {
      includePersonal: n,
      variant: r,
      open: i,
      onOpenChange: l,
      selection: u,
      onSelect: d,
    } = e,
    f = n === void 0 || n,
    p = r === void 0 ? `nested` : r,
    v = m(),
    y = oe(ie),
    b = g(ee, `881731870`),
    ae = g(te, y ?? ``),
    S;
  t[0] === b ? (S = t[1]) : ((S = { enabled: b }), (t[0] = b), (t[1] = S));
  let { data: C, error: T, refetch: E } = g(re, y ?? ``, S);
  if (y == null || !ae || !b) return null;
  let A = T == null ? C : void 0,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z,
    B;
  if (
    t[2] !== y ||
    t[3] !== f ||
    t[4] !== v ||
    t[5] !== l ||
    t[6] !== i ||
    t[7] !== u ||
    t[8] !== A
  ) {
    P = u?.accountId === y ? A?.find((e) => e.id === u.teamId) : void 0;
    let e = `unavailable`;
    if (
      (u ?? (e = f ? `personal` : `choose`),
      P != null && (e = `team`),
      (N = P?.name ?? (0, O.jsx)(c, { ...k.unavailable })),
      u == null)
    ) {
      let e;
      (t[19] === f
        ? (e = t[20])
        : ((e = f
            ? (0, O.jsx)(c, { ...k.me })
            : (0, O.jsx)(c, { ...k.chooseTeam })),
          (t[19] = f),
          (t[20] = e)),
        (N = e));
    }
    ((M = x),
      (L = `end`),
      (R = `menu`),
      (z = i),
      (B = l),
      (j = o),
      (F = `w-full text-start`),
      (I = v.formatMessage(
        {
          id: `settings.teams.automation.selectedAriaLabel`,
          defaultMessage: `Run as: {selection, select, personal {Me} team {{teamName}} choose {Choose team} other {Unavailable team}}`,
          description: `Accessible label identifying the current personal or team owner selected for a new cloud scheduled task`,
        },
        { selection: e, teamName: P?.name ?? `` },
      )),
      (t[2] = y),
      (t[3] = f),
      (t[4] = v),
      (t[5] = l),
      (t[6] = i),
      (t[7] = u),
      (t[8] = A),
      (t[9] = j),
      (t[10] = M),
      (t[11] = N),
      (t[12] = P),
      (t[13] = F),
      (t[14] = I),
      (t[15] = L),
      (t[16] = R),
      (t[17] = z),
      (t[18] = B));
  } else
    ((j = t[9]),
      (M = t[10]),
      (N = t[11]),
      (P = t[12]),
      (F = t[13]),
      (I = t[14]),
      (L = t[15]),
      (R = t[16]),
      (z = t[17]),
      (B = t[18]));
  let V;
  t[21] === N
    ? (V = t[22])
    : ((V = (0, O.jsx)(`span`, {
        className: `truncate text-start text-tertiary`,
        children: N,
      })),
      (t[21] = N),
      (t[22] = V));
  let H;
  t[23] === P
    ? (H = t[24])
    : ((H =
        P == null ? null : (0, O.jsx)(w, { avatar: P.avatar, size: `small` })),
      (t[23] = P),
      (t[24] = H));
  let U;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, O.jsx)(a, { className: `text-tertiary`, asset: h })),
      (t[25] = U))
    : (U = t[25]);
  let W;
  t[26] !== V || t[27] !== H
    ? ((W = (0, O.jsxs)(`span`, {
        className: `flex max-w-full min-w-0 items-center gap-1.5`,
        children: [V, H, U],
      })),
      (t[26] = V),
      (t[27] = H),
      (t[28] = W))
    : (W = t[28]);
  let G;
  t[29] === p
    ? (G = t[30])
    : ((G =
        p === `form`
          ? (0, O.jsx)(c, {
              id: `automations.configuration.team`,
              defaultMessage: `Team`,
              description: `Label for the team running the scheduled task`,
            })
          : (0, O.jsx)(c, {
              id: `settings.teams.automation.teamIdentityLabel`,
              defaultMessage: `Run as`,
              description: `Label for choosing whose identity runs a new cloud scheduled task: the current user or a workspace team`,
            })),
      (t[29] = p),
      (t[30] = G));
  let K;
  t[31] !== W || t[32] !== G
    ? ((K = (0, O.jsx)(ne, {
        className: `w-full select-none`,
        control: W,
        label: G,
        variant: `nested`,
      })),
      (t[31] = W),
      (t[32] = G),
      (t[33] = K))
    : (K = t[33]);
  let q;
  t[34] !== j || t[35] !== K || t[36] !== F || t[37] !== I
    ? ((q = (0, O.jsx)(j, {
        className: F,
        "aria-label": I,
        size: `inline`,
        color: `ghostActive`,
        children: K,
      })),
      (t[34] = j),
      (t[35] = K),
      (t[36] = F),
      (t[37] = I),
      (t[38] = q))
    : (q = t[38]);
  let J;
  t[39] !== f || t[40] !== d || t[41] !== u
    ? ((J = f
        ? (0, O.jsx)(_.Item, {
            rightIconAsset: u == null ? s : void 0,
            onSelect: () => d(null),
            children: (0, O.jsx)(c, { ...k.personal }),
          })
        : null),
      (t[39] = f),
      (t[40] = d),
      (t[41] = u),
      (t[42] = J))
    : (J = t[42]);
  let Y;
  t[43] !== y || t[44] !== d || t[45] !== P?.id || t[46] !== A
    ? ((Y = A?.map((e) =>
        (0, O.jsx)(
          _.Item,
          {
            leftIcon: (0, O.jsx)(w, { avatar: e.avatar, size: `small` }),
            rightIconAsset: P?.id === e.id ? s : void 0,
            onSelect: () => d({ accountId: y, teamId: e.id }),
            children: e.name,
          },
          e.id,
        ),
      )),
      (t[43] = y),
      (t[44] = d),
      (t[45] = P?.id),
      (t[46] = A),
      (t[47] = Y))
    : (Y = t[47]);
  let X;
  t[48] !== T || t[49] !== E
    ? ((X =
        T == null
          ? null
          : (0, O.jsx)(_.Item, {
              onSelect: () => void E(),
              children: (0, O.jsx)(c, {
                id: `settings.teams.automation.retry`,
                defaultMessage: `Unable to load teams—retry`,
                description: `Menu action that retries loading the teams available for a new cloud scheduled task`,
              }),
            })),
      (t[48] = T),
      (t[49] = E),
      (t[50] = X))
    : (X = t[50]);
  let Z;
  t[51] !== T || t[52] !== C
    ? ((Z =
        T == null && C == null
          ? (0, O.jsx)(_.Item, {
              disabled: !0,
              children: (0, O.jsx)(c, {
                id: `settings.teams.automation.loading`,
                defaultMessage: `Loading teams…`,
                description: `Menu status while loading teams for a new cloud scheduled task`,
              }),
            })
          : null),
      (t[51] = T),
      (t[52] = C),
      (t[53] = Z))
    : (Z = t[53]);
  let Q;
  t[54] !== T || t[55] !== C?.length
    ? ((Q =
        C?.length === 0 && T == null
          ? (0, O.jsx)(_.Item, {
              disabled: !0,
              children: (0, O.jsx)(c, {
                id: `settings.teams.automation.empty`,
                defaultMessage: `No teams available`,
                description: `Menu status when the current workspace has no teams available for a new cloud scheduled task`,
              }),
            })
          : null),
      (t[54] = T),
      (t[55] = C?.length),
      (t[56] = Q))
    : (Q = t[56]);
  let $;
  return (
    t[57] !== M ||
    t[58] !== q ||
    t[59] !== J ||
    t[60] !== Y ||
    t[61] !== X ||
    t[62] !== Z ||
    t[63] !== Q ||
    t[64] !== L ||
    t[65] !== R ||
    t[66] !== z ||
    t[67] !== B
      ? (($ = (0, O.jsxs)(M, {
          align: L,
          contentWidth: R,
          open: z,
          onOpenChange: B,
          triggerButton: q,
          children: [J, Y, X, Z, Q],
        })),
        (t[57] = M),
        (t[58] = q),
        (t[59] = J),
        (t[60] = Y),
        (t[61] = X),
        (t[62] = Z),
        (t[63] = Q),
        (t[64] = L),
        (t[65] = R),
        (t[66] = z),
        (t[67] = B),
        (t[68] = $))
      : ($ = t[68]),
    $
  );
}
function E(e) {
  let t = (0, D.c)(24),
    { teamId: n, variant: r } = e,
    i = r === void 0 ? `nested` : r,
    a = oe(ie),
    o = g(ee, `881731870`),
    s = g(te, a ?? ``),
    l = o && s,
    u;
  t[0] === l ? (u = t[1]) : ((u = { enabled: l }), (t[0] = l), (t[1] = u));
  let { data: d, error: f } = g(re, a ?? ``, u),
    p;
  t[2] !== a ||
  t[3] !== f ||
  t[4] !== s ||
  t[5] !== o ||
  t[6] !== n ||
  t[7] !== d
    ? ((p =
        a != null && o && s && f == null
          ? d?.find((e) => e.workspace_id === a && e.id === n)
          : void 0),
      (t[2] = a),
      (t[3] = f),
      (t[4] = s),
      (t[5] = o),
      (t[6] = n),
      (t[7] = d),
      (t[8] = p))
    : (p = t[8]);
  let m = p;
  if (m == null) return null;
  let h =
      i === `form`
        ? `flex min-w-0 items-center gap-1.5 text-tertiary`
        : `max-w-64 text-end text-base break-words text-default select-text`,
    _;
  t[9] !== m.name || t[10] !== i
    ? ((_ =
        i === `form`
          ? (0, O.jsx)(`span`, { className: `truncate`, children: m.name })
          : m.name),
      (t[9] = m.name),
      (t[10] = i),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  t[12] !== m.avatar || t[13] !== i
    ? ((v =
        i === `form`
          ? (0, O.jsx)(w, { avatar: m.avatar, size: `small` })
          : null),
      (t[12] = m.avatar),
      (t[13] = i),
      (t[14] = v))
    : (v = t[14]);
  let y;
  t[15] !== h || t[16] !== _ || t[17] !== v
    ? ((y = (0, O.jsxs)(`span`, { className: h, children: [_, v] })),
      (t[15] = h),
      (t[16] = _),
      (t[17] = v),
      (t[18] = y))
    : (y = t[18]);
  let b;
  t[19] === i
    ? (b = t[20])
    : ((b =
        i === `form`
          ? (0, O.jsx)(c, {
              id: `automations.configuration.team`,
              defaultMessage: `Team`,
              description: `Label for the team that owns a scheduled task`,
            })
          : (0, O.jsx)(c, {
              id: `settings.teams.automation.label`,
              defaultMessage: `Run as`,
              description: `Label identifying the team whose account runs this scheduled task`,
            })),
      (t[19] = i),
      (t[20] = b));
  let x;
  return (
    t[21] !== y || t[22] !== b
      ? ((x = (0, O.jsx)(ne, { control: y, label: b, variant: `nested` })),
        (t[21] = y),
        (t[22] = b),
        (t[23] = x))
      : (x = t[23]),
    x
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = S()),
      l(),
      t(),
      y(),
      u(),
      b(),
      d(),
      ae(),
      p(),
      i(),
      f(),
      C(),
      r(),
      (O = v()),
      (k = n({
        me: {
          id: `settings.teams.automation.me`,
          defaultMessage: `Me`,
          description: `Selected value for a cloud scheduled task that runs as the current user`,
        },
        personal: {
          id: `settings.teams.automation.personal`,
          defaultMessage: `Me`,
          description: `Option that creates a cloud scheduled task for the current user rather than a workspace team`,
        },
        unavailable: {
          id: `settings.teams.automation.unavailable`,
          defaultMessage: `Unavailable team`,
          description: `Selected value when a new cloud scheduled task's team is no longer available in the current workspace`,
        },
        chooseTeam: {
          id: `settings.teams.automation.chooseTeam`,
          defaultMessage: `Choose team`,
          description: `Placeholder before a team is selected for a scheduled task`,
        },
      })));
  }))();
}
export { T as n, A as r, E as t };
//# sourceMappingURL=automation-team-row-9114c97ee3c8.js.map
