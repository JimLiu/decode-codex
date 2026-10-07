import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Hdn as n,
  Ndn as r,
  Nin as i,
  Oin as a,
  Rdn as o,
  Rin as s,
  Sdn as c,
  Ucn as l,
  cfn as u,
  eln as d,
  sfn as f,
  udn as p,
} from "./app-shared-122c56612a72.js";
import {
  Kwn as m,
  Ywn as h,
  mo as g,
  po as _,
} from "./app-initial-69cd8dbddec5.js";
import { a as v, r as y } from "./fallback-2805016279aa.js";
import { n as b, t as x } from "./card-846ea49c89d5.js";
function S(e) {
  let t = (0, F.c)(4),
    { reference: n } = e;
  switch (n.type) {
    case `sports_schedule`: {
      let e;
      return (
        t[0] === n
          ? (e = t[1])
          : ((e = (0, L.jsx)(C, { reference: n })), (t[0] = n), (t[1] = e)),
        e
      );
    }
    case `sports_standings`: {
      let e;
      return (
        t[2] === n
          ? (e = t[3])
          : ((e = (0, L.jsx)(T, { reference: n })), (t[2] = n), (t[3] = e)),
        e
      );
    }
    default:
      return null;
  }
}
function C(e) {
  let t = (0, F.c)(18),
    { reference: n } = e,
    r = s(),
    i,
    a,
    o,
    c,
    l;
  if (t[0] !== r || t[1] !== n) {
    l = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = Array.isArray(n.games) ? n.games : [];
      if (e.length === 0) {
        let e;
        (t[7] === n
          ? (e = t[8])
          : ((e = (0, L.jsx)(y, { reference: n })), (t[7] = n), (t[8] = e)),
          (l = e));
        break bb0;
      }
      ((i = x),
        t[9] === r
          ? (c = t[10])
          : ((c = r.formatMessage({
              id: `chatgpt.contentReferences.sportsSchedule.title`,
              defaultMessage: `Schedule`,
              description: `Title for a sports schedule content reference card`,
            })),
            (t[9] = r),
            (t[10] = c)),
        (a = `flex flex-col gap-2`),
        (o = e.slice(0, 5).map(w)));
    }
    ((t[0] = r),
      (t[1] = n),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = c),
      (t[6] = l));
  } else ((i = t[2]), (a = t[3]), (o = t[4]), (c = t[5]), (l = t[6]));
  if (l !== Symbol.for(`react.early_return_sentinel`)) return l;
  let u;
  t[11] !== a || t[12] !== o
    ? ((u = (0, L.jsx)(`div`, { className: a, children: o })),
      (t[11] = a),
      (t[12] = o),
      (t[13] = u))
    : (u = t[13]);
  let d;
  return (
    t[14] !== i || t[15] !== c || t[16] !== u
      ? ((d = (0, L.jsx)(i, { title: c, children: u })),
        (t[14] = i),
        (t[15] = c),
        (t[16] = u),
        (t[17] = d))
      : (d = t[17]),
    d
  );
}
function w(e, t) {
  return (0, L.jsxs)(
    `div`,
    {
      className: `rounded-md border border-subtle p-2`,
      children: [
        (0, L.jsx)(`div`, { className: `font-medium`, children: N(e) }),
        m(h(e)?.details) == null
          ? null
          : (0, L.jsx)(`div`, {
              className: `text-sm text-secondary`,
              children: m(h(e)?.details),
            }),
      ],
    },
    String(t),
  );
}
function T(e) {
  let t = (0, F.c)(6),
    { reference: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = U.safeParse(n)), (t[0] = n), (t[1] = r));
  let i = r;
  if (!i.success || i.data.conferences.length === 0) {
    let e;
    return (
      t[2] === n
        ? (e = t[3])
        : ((e = (0, L.jsx)(y, { reference: n })), (t[2] = n), (t[3] = e)),
      e
    );
  }
  let a;
  return (
    t[4] === i.data
      ? (a = t[5])
      : ((a = (0, L.jsx)(E, { standingsRef: i.data })),
        (t[4] = i.data),
        (t[5] = a)),
    a
  );
}
function E(e) {
  let n = (0, F.c)(15),
    { standingsRef: r } = e,
    [i, a] = (0, I.useState)(0),
    o = r.conferences[i] ?? r.conferences[0];
  if (o == null) return null;
  let s;
  n[0] === r.league
    ? (s = n[1])
    : ((s = r.league?.id != null && R.includes(r.league.id)),
      (n[0] = r.league),
      (n[1] = s));
  let c = s,
    l;
  n[2] !== i || n[3] !== r.conferences
    ? ((l =
        r.conferences.length > 1
          ? (0, L.jsx)(`div`, {
              className: `flex gap-4`,
              children: r.conferences.map((e, n) =>
                (0, L.jsx)(
                  `button`,
                  {
                    className: t(
                      i === n ? `text-default` : `text-tertiary`,
                      `cursor-interaction text-sm font-semibold`,
                    ),
                    type: `button`,
                    onClick: () => a(n),
                    children: e.name,
                  },
                  e.name ?? String(n),
                ),
              ),
            })
          : null),
      (n[2] = i),
      (n[3] = r.conferences),
      (n[4] = l))
    : (l = n[4]);
  let u;
  if (n[5] !== o.divisions || n[6] !== c) {
    let e;
    (n[8] === c
      ? (e = n[9])
      : ((e = (e, t) =>
          e.name == null
            ? (0, L.jsx)(D, { division: e, useAlias: c }, String(t))
            : (0, L.jsx)(
                `div`,
                {
                  className: `mt-3`,
                  children: (0, L.jsx)(D, {
                    division: e,
                    teamsColumnHeader: e.name,
                  }),
                },
                e.name,
              )),
        (n[8] = c),
        (n[9] = e)),
      (u = o.divisions.map(e)),
      (n[5] = o.divisions),
      (n[6] = c),
      (n[7] = u));
  } else u = n[7];
  let d;
  n[10] === u
    ? (d = n[11])
    : ((d = (0, L.jsx)(`div`, { className: `mt-3`, children: u })),
      (n[10] = u),
      (n[11] = d));
  let f;
  return (
    n[12] !== l || n[13] !== d
      ? ((f = (0, L.jsxs)(`div`, {
          "data-testid": `sports-standings-widget`,
          children: [l, d],
        })),
        (n[12] = l),
        (n[13] = d),
        (n[14] = f))
      : (f = n[14]),
    f
  );
}
function D(e) {
  let t = (0, F.c)(26),
    { division: n, teamsColumnHeader: r, useAlias: a } = e,
    o,
    s,
    c,
    l;
  if (t[0] !== n.headers || t[1] !== n.teams || t[2] !== r || t[3] !== a) {
    let e = n.headers.map(k);
    ((l = `not-prose overflow-x-auto`), (s = `w-full border-collapse text-sm`));
    let u;
    t[8] === r
      ? (u = t[9])
      : ((u =
          r ??
          (0, L.jsx)(i, {
            defaultMessage: `Team`,
            description: `Title for team`,
          })),
        (t[8] = r),
        (t[9] = u));
    let d;
    t[10] === u
      ? (d = t[11])
      : ((d = (0, L.jsx)(`th`, {
          className: `border-b border-default py-2 ps-0 pe-4 text-start text-sm font-normal text-default`,
          scope: `col`,
          children: u,
        })),
        (t[10] = u),
        (t[11] = d));
    let f;
    (t[12] === n.headers
      ? (f = t[13])
      : ((f = n.headers.map(O)), (t[12] = n.headers), (t[13] = f)),
      t[14] !== d || t[15] !== f
        ? ((c = (0, L.jsx)(`thead`, {
            children: (0, L.jsxs)(`tr`, { children: [d, f] }),
          })),
          (t[14] = d),
          (t[15] = f),
          (t[16] = c))
        : (c = t[16]),
      (o = n.teams.map((t, n) => {
        let { data: r, team: i } = t;
        return (0, L.jsxs)(
          `tr`,
          {
            children: [
              (0, L.jsx)(`td`, {
                className: `w-full border-0 py-0 ps-0 pe-4`,
                children: (0, L.jsxs)(`div`, {
                  className: `flex items-center`,
                  children: [
                    (0, L.jsx)(`div`, {
                      className: `me-2 w-4 whitespace-nowrap text-tertiary tabular-nums`,
                      children: n + 1,
                    }),
                    (0, L.jsxs)(`div`, {
                      className: `flex items-center justify-start gap-2`,
                      children: [
                        (0, L.jsx)(A, { team: i }),
                        (0, L.jsx)(j, { team: i, useAlias: !!a }),
                      ],
                    }),
                  ],
                }),
              }),
              e.map((e) =>
                (0, L.jsx)(
                  `td`,
                  {
                    className: `min-w-11 border-0 px-0 py-0 text-center whitespace-nowrap tabular-nums`,
                    children: (0, L.jsx)(M, {
                      data: r.find((t) => t.key === e),
                    }),
                  },
                  e,
                ),
              ),
            ],
          },
          i.name,
        );
      })),
      (t[0] = n.headers),
      (t[1] = n.teams),
      (t[2] = r),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l));
  } else ((o = t[4]), (s = t[5]), (c = t[6]), (l = t[7]));
  let u;
  t[17] === o
    ? (u = t[18])
    : ((u = (0, L.jsx)(`tbody`, { children: o })), (t[17] = o), (t[18] = u));
  let d;
  t[19] !== s || t[20] !== c || t[21] !== u
    ? ((d = (0, L.jsxs)(`table`, { className: s, children: [c, u] })),
      (t[19] = s),
      (t[20] = c),
      (t[21] = u),
      (t[22] = d))
    : (d = t[22]);
  let f;
  return (
    t[23] !== l || t[24] !== d
      ? ((f = (0, L.jsx)(`div`, { className: l, children: d })),
        (t[23] = l),
        (t[24] = d),
        (t[25] = f))
      : (f = t[25]),
    f
  );
}
function O(e) {
  return (0, L.jsx)(
    `th`,
    {
      className: `min-w-11 border-b border-default px-0 py-2 text-center text-sm font-normal text-secondary`,
      scope: `col`,
      children: (0, L.jsx)(M, { data: e }),
    },
    e.key,
  );
}
function k(e) {
  return e.key;
}
function A(e) {
  let t = (0, F.c)(4),
    { team: n } = e,
    r = g();
  if (n.logo == null || r?.shouldBlockExternalEgress === !0) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, L.jsx)(`span`, {
            "aria-hidden": `true`,
            className: `size-6 shrink-0 rounded-full bg-surface-secondary/85`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let i;
  return (
    t[1] !== n.logo || t[2] !== n.name
      ? ((i = (0, L.jsx)(`img`, {
          alt: n.name,
          className: `m-0 size-6 shrink-0 object-contain`,
          src: n.logo,
        })),
        (t[1] = n.logo),
        (t[2] = n.name),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
function j(e) {
  let t = (0, F.c)(9),
    { team: n, useAlias: r } = e;
  if (!r || n.alias == null) {
    let e;
    return (
      t[0] === n.name
        ? (e = t[1])
        : ((e = (0, L.jsx)(`span`, {
            className: `text-base whitespace-nowrap`,
            children: n.name,
          })),
          (t[0] = n.name),
          (t[1] = e)),
      e
    );
  }
  let i;
  t[2] === n.name
    ? (i = t[3])
    : ((i = (0, L.jsx)(`span`, {
        className: `hidden text-base whitespace-nowrap sm:inline`,
        children: n.name,
      })),
      (t[2] = n.name),
      (t[3] = i));
  let a;
  t[4] === n.alias
    ? (a = t[5])
    : ((a = (0, L.jsx)(`span`, {
        className: `text-base whitespace-nowrap sm:hidden`,
        children: n.alias,
      })),
      (t[4] = n.alias),
      (t[5] = a));
  let o;
  return (
    t[6] !== i || t[7] !== a
      ? ((o = (0, L.jsxs)(L.Fragment, { children: [i, a] })),
        (t[6] = i),
        (t[7] = a),
        (t[8] = o))
      : (o = t[8]),
    o
  );
}
function M(e) {
  let t = (0, F.c)(2),
    { data: n } = e;
  if (n == null) return null;
  let r = n.type === `text` ? n.text : n.alt,
    i;
  return (
    t[0] === r
      ? (i = t[1])
      : ((i = r == null ? null : (0, L.jsx)(L.Fragment, { children: r })),
        (t[0] = r),
        (t[1] = i)),
    i
  );
}
function N(e) {
  let t = h(e),
    n = P(h(t?.first_team_info)),
    r = P(h(t?.second_team_info));
  return n == null || r == null ? (m(t?.date) ?? ``) : `${n} / ${r}`;
}
function P(e) {
  let t = h(e?.team);
  return m(t?.name) ?? m(t?.alias);
}
var F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((F = f()),
      l(),
      (I = u()),
      a(),
      p(),
      _(),
      b(),
      v(),
      (L = d()),
      (R = [`ipl`]),
      (z = o({
        alt: n().trim().min(1).nullable().optional(),
        key: n().trim().min(1),
        text: n().trim().min(1).nullable().optional(),
        type: n().trim().min(1).nullable().optional(),
      }).loose()),
      (B = o({
        alias: n().trim().min(1).nullable().optional(),
        logo: n().trim().min(1).nullable().optional(),
        name: n().trim().min(1),
      }).loose()),
      (V = o({ data: c(z), team: B }).loose()),
      (H = o({
        headers: c(z),
        name: n().trim().min(1).nullable().optional(),
        teams: c(V),
      }).loose()),
      (U = o({
        conferences: c(
          o({
            divisions: c(H),
            name: n().trim().min(1).nullable().optional(),
          }).loose(),
        ),
        league: o({ id: n().trim().min(1).nullable().optional() })
          .loose()
          .optional(),
        type: r(`sports_standings`),
      }).loose()));
  }))();
}
W();
export { S as ChatGptSportsContentReference };
//# sourceMappingURL=sports-dd219bb5d6f5.js.map
