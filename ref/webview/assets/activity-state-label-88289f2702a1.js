import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { JY as l, YY as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let t = (0, f.c)(4),
    { children: n, mode: r, variant: i } = e,
    a;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i
      ? ((a =
          r === `content`
            ? (0, p.jsx)(`span`, {
                className: `me-2 flex w-5 shrink-0 items-center justify-start`,
                children: n,
              })
            : (0, p.jsx)(l.ItemLeading, { variant: i, children: n })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = c()), u(), (p = s()));
  }))();
}
function h(e) {
  let n = (0, g.c)(16),
    i,
    a,
    o,
    s,
    c,
    u,
    f;
  n[0] === e
    ? ((i = n[1]),
      (a = n[2]),
      (o = n[3]),
      (s = n[4]),
      (c = n[5]),
      (u = n[6]),
      (f = n[7]))
    : (({
        children: i,
        icon: a,
        iconVariant: o,
        mode: s,
        loading: u,
        selectable: f,
        ...c
      } = e),
      (n[0] = e),
      (n[1] = i),
      (n[2] = a),
      (n[3] = o),
      (n[4] = s),
      (n[5] = c),
      (n[6] = u),
      (n[7] = f));
  let p = u !== void 0 && u,
    m = f !== void 0 && f,
    h;
  return (
    n[8] !== i ||
    n[9] !== a ||
    n[10] !== o ||
    n[11] !== p ||
    n[12] !== s ||
    n[13] !== c ||
    n[14] !== m
      ? ((h =
          s === `shortcut`
            ? (0, _.jsxs)(r, {
                ...c,
                className: `w-full gap-2`,
                allowShrink: !0,
                color: `secondary`,
                size: `recoveryAction`,
                radius: `large`,
                loading: p,
                children: [!p && a, i],
              })
            : (0, _.jsxs)(l.ItemButton, {
                ...c,
                className: `select-none`,
                children: [
                  (0, _.jsx)(d, { mode: s, variant: o, children: a }),
                  (0, _.jsx)(l.ItemLabel, {
                    className: m
                      ? `text-fade-truncate leading-5 select-text`
                      : `leading-5 select-none`,
                    truncate: !m,
                    children: i,
                  }),
                  p
                    ? (0, _.jsx)(l.ItemMeta, {
                        variant: `icon`,
                        children: (0, _.jsx)(t, {}),
                      })
                    : null,
                ],
              })),
        (n[8] = i),
        (n[9] = a),
        (n[10] = o),
        (n[11] = p),
        (n[12] = s),
        (n[13] = c),
        (n[14] = m),
        (n[15] = h))
      : (h = n[15]),
    h
  );
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = c()), o(), n(), m(), u(), (_ = s()));
  }))();
}
function y(e) {
  let t = (0, x.c)(5),
    { heading: n, state: r } = e;
  if (n != null) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, S.jsx)(S.Fragment, { children: n })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  if (r != null) {
    let e;
    return (
      t[2] === r
        ? (e = t[3])
        : ((e = (0, S.jsx)(b, { state: r })), (t[2] = r), (t[3] = e)),
      e
    );
  }
  let a;
  return (
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, S.jsx)(i, {
          id: `restricted.aeonMessaging.thinking`,
          defaultMessage: `Thinking…`,
          description: `Live status in the dot header before a progress description is available`,
        })),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function b(e) {
  let t = (0, x.c)(2),
    { state: n } = e,
    r = n;
  n === `Needs input` ? (r = `needsInput`) : n === `-` && (r = `unnamed`);
  let a;
  return (
    t[0] === r
      ? (a = t[1])
      : ((a = (0, S.jsx)(i, {
          id: `restricted.aeonMessaging.activityState`,
          defaultMessage: `{state, select, Working {Working} Searching {Searching} Creating {Creating} Payment {Payment} Thinking {Thinking} needsInput {Needs input} Ready {Ready} Paused {Paused} unnamed {-} Simplify {Simplify} Blame {Blame} other {}}`,
          description: `Short activity state beside the dot's public progress description in the room header and identity card. Keep select keys unchanged. Working means using a computer; Creating means making an artifact; Payment describes payment-related work, not permission; needsInput means waiting for a real user response; Ready means idle; Paused means paused by the user; Simplify means simplifying something; Blame means tracing responsibility. unnamed is an unnamed placeholder. Translate state labels only, not the separate public progress description.`,
          values: { state: r },
        })),
        (t[0] = r),
        (t[1] = a)),
    a
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = c()), a(), (S = s()));
  }))();
}
export { v as a, h as i, y as n, d as o, C as r, m as s, b as t };
//# sourceMappingURL=activity-state-label-88289f2702a1.js.map
