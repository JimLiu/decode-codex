import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ey as t,
  Fy as n,
  Nin as r,
  Ny as i,
  Oin as a,
  Ty as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import {
  GFn as l,
  XS as u,
  ZS as d,
  aO as f,
  qFn as p,
  sO as m,
} from "./app-initial-69cd8dbddec5.js";
function h(e) {
  let t = (0, _.c)(14),
    { children: n, kind: a, title: s } = e,
    c;
  t[0] === n
    ? (c = t[1])
    : ((c =
        n ??
        (0, v.jsx)(r, {
          id: `settings.teams.shared.loading`,
          defaultMessage: `Loading shared resources…`,
          description: `Accessible status while a section of a team's shared resources is loading`,
        })),
      (t[0] = n),
      (t[1] = c));
  let d;
  t[2] === c
    ? (d = t[3])
    : ((d = (0, v.jsx)(`span`, { className: `sr-only`, children: c })),
      (t[2] = c),
      (t[3] = d));
  let f;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = [`w-2/5`, `w-1/2`]), (t[4] = f))
    : (f = t[4]);
  let p;
  t[5] === a
    ? (p = t[6])
    : ((p = (0, v.jsx)(`div`, {
        "aria-hidden": !0,
        children: (0, v.jsx)(o, {
          children: f.map((e) =>
            (0, v.jsx)(
              i,
              {
                icon:
                  a === `tasks`
                    ? void 0
                    : (0, v.jsx)(`div`, {
                        className: `size-5 shrink-0`,
                        children: (0, v.jsx)(l, {
                          size: `fill`,
                          variant: `chatgpt-project`,
                        }),
                      }),
                label: (0, v.jsx)(l, {
                  className: e,
                  size: `md`,
                  variant: `chatgpt-project`,
                }),
                controlSizing: `content`,
                control:
                  a === `tasks`
                    ? null
                    : (0, v.jsx)(`div`, {
                        className: `hidden sm:block`,
                        children: (0, v.jsx)(l, {
                          className: `w-24`,
                          size: `sm`,
                          variant: `chatgpt-project`,
                        }),
                      }),
              },
              e,
            ),
          ),
        }),
      })),
      (t[5] = a),
      (t[6] = p));
  let m;
  t[7] !== d || t[8] !== p
    ? ((m = (0, v.jsxs)(`div`, {
        role: `status`,
        "aria-busy": `true`,
        children: [d, p],
      })),
      (t[7] = d),
      (t[8] = p),
      (t[9] = m))
    : (m = t[9]);
  let h = m,
    g;
  return (
    t[10] !== a || t[11] !== h || t[12] !== s
      ? ((g =
          s == null
            ? h
            : (0, v.jsxs)(u, {
                className: `select-none`,
                children: [
                  (0, v.jsx)(u.Header, {
                    title: s,
                    actions:
                      a === `tasks`
                        ? void 0
                        : (0, v.jsx)(`div`, {
                            className: `size-8`,
                            "aria-hidden": !0,
                          }),
                  }),
                  (0, v.jsx)(u.Content, { children: h }),
                ],
              })),
        (t[10] = a),
        (t[11] = h),
        (t[12] = s),
        (t[13] = g))
      : (g = t[13]),
    g
  );
}
function g(e) {
  let t = (0, _.c)(19),
    { tasksAvailable: n, spacesAvailable: i, resourceFilter: a } = e,
    o;
  t[0] !== a || t[1] !== i
    ? ((o =
        i && (a === `all` || a === `spaces`)
          ? (0, v.jsx)(h, {
              kind: `spaces`,
              title: (0, v.jsx)(r, {
                id: `teams.spaces.title`,
                defaultMessage: `Spaces`,
                description: `Heading for Spaces shared with a team. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              }),
            })
          : null),
      (t[0] = a),
      (t[1] = i),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === a
    ? (s = t[4])
    : ((s =
        a === `all` || a === `scheduled`
          ? (0, v.jsx)(h, {
              kind: `scheduled`,
              title: (0, v.jsx)(r, {
                id: `settings.teams.shared.automations.title`,
                defaultMessage: `Scheduled tasks`,
                description: `Heading for scheduled tasks shared with a team`,
              }),
            })
          : null),
      (t[3] = a),
      (t[4] = s));
  let c;
  t[5] === a
    ? (c = t[6])
    : ((c =
        a === `all` || a === `plugins`
          ? (0, v.jsx)(h, {
              kind: `plugins`,
              title: (0, v.jsx)(r, {
                id: `settings.teams.integrations.title`,
                defaultMessage: `Plugins`,
                description: `Heading for plugins installed or connected for team automations`,
              }),
            })
          : null),
      (t[5] = a),
      (t[6] = c));
  let l;
  t[7] !== a || t[8] !== n
    ? ((l = null), (t[7] = a), (t[8] = n), (t[9] = l))
    : (l = t[9]);
  let u;
  t[10] !== a || t[11] !== n
    ? ((u = null), (t[10] = a), (t[11] = n), (t[12] = u))
    : (u = t[12]);
  let d;
  return (
    t[13] !== o || t[14] !== s || t[15] !== c || t[16] !== l || t[17] !== u
      ? ((d = (0, v.jsxs)(f, {
          embedded: !0,
          fullWidth: !0,
          children: [o, s, c, l, u],
        })),
        (t[13] = o),
        (t[14] = s),
        (t[15] = c),
        (t[16] = l),
        (t[17] = u),
        (t[18] = d))
      : (d = t[18]),
    d
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = c()), a(), p(), m(), d(), n(), t(), (v = s()));
  }))();
}
export { g as n, y as r, h as t };
//# sourceMappingURL=loading-dded6881e7ad.js.map
