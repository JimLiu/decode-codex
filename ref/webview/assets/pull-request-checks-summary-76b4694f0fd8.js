import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rh as i,
  Ucn as a,
  cfn as o,
  eln as s,
  l_ as c,
  sfn as l,
  u_ as u,
  zh as d,
} from "./app-shared-122c56612a72.js";
import {
  i6 as f,
  oP as p,
  r6 as m,
  sP as h,
} from "./app-initial-69cd8dbddec5.js";
var g, _;
function v() {
  return (v = e(() => {
    (o(),
      (g = s()),
      (_ = (e) =>
        (0, g.jsx)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 20,
          height: 20,
          fill: `currentColor`,
          viewBox: `0 0 20 20`,
          ...e,
          children: (0, g.jsx)(`path`, {
            d: `M10.012 1.669a8.343 8.343 0 0 1 8.343 8.343 8.343 8.343 0 0 1-8.343 8.343 8.343 8.343 0 0 1-8.343-8.343 8.343 8.343 0 0 1 8.343-8.343Zm0 1.668a6.675 6.675 0 1 0 0 13.35 6.675 6.675 0 0 0 0-13.35Zm0 1.669a5.007 5.007 0 1 1 0 10.012V5.006Z`,
          }),
        })));
  }))();
}
function y(e) {
  let n = (0, x.c)(24),
    { className: r, checks: i } = e,
    a = r === void 0 ? `icon-sm shrink-0` : r,
    o,
    s,
    c,
    l,
    u,
    d,
    f;
  if (n[0] !== i || n[1] !== a) {
    f = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = b(i),
        r;
      n[9] === a
        ? (r = n[10])
        : ((r = t(`text-codex-description`, a)), (n[9] = a), (n[10] = r));
      let m = r;
      if (e.length === 0) {
        let e;
        (n[11] === m
          ? (e = n[12])
          : ((e = (0, S.jsx)(p, { className: m })), (n[11] = m), (n[12] = e)),
          (f = e));
        break bb0;
      }
      let h = e.length > 1 ? T : 0;
      ((c = !0),
        (l = m),
        (u = `none`),
        (d = `0 0 18 18`),
        (o = `rotate(-90 9 9)`));
      let g;
      (n[13] === h
        ? (g = n[14])
        : ((g = (e) => {
            let t = w * e.ratio,
              n = `${Math.max(t - h, 0.001)} ${w}`,
              r = -(e.offset + h / 2);
            return (0, S.jsx)(
              `circle`,
              {
                cx: `9`,
                cy: `9`,
                r: C,
                stroke: e.color,
                strokeDasharray: n,
                strokeDashoffset: r,
                strokeLinecap: `butt`,
                strokeWidth: `1.7`,
              },
              e.key,
            );
          }),
          (n[13] = h),
          (n[14] = g)),
        (s = e.map(g)));
    }
    ((n[0] = i),
      (n[1] = a),
      (n[2] = o),
      (n[3] = s),
      (n[4] = c),
      (n[5] = l),
      (n[6] = u),
      (n[7] = d),
      (n[8] = f));
  } else
    ((o = n[2]),
      (s = n[3]),
      (c = n[4]),
      (l = n[5]),
      (u = n[6]),
      (d = n[7]),
      (f = n[8]));
  if (f !== Symbol.for(`react.early_return_sentinel`)) return f;
  let m;
  n[15] !== o || n[16] !== s
    ? ((m = (0, S.jsx)(`g`, { transform: o, children: s })),
      (n[15] = o),
      (n[16] = s),
      (n[17] = m))
    : (m = n[17]);
  let h;
  return (
    n[18] !== c || n[19] !== l || n[20] !== u || n[21] !== d || n[22] !== m
      ? ((h = (0, S.jsx)(`svg`, {
          "aria-hidden": c,
          className: l,
          fill: u,
          viewBox: d,
          children: m,
        })),
        (n[18] = c),
        (n[19] = l),
        (n[20] = u),
        (n[21] = d),
        (n[22] = m),
        (n[23] = h))
      : (h = n[23]),
    h
  );
}
function b(e) {
  let t = e.length;
  if (t === 0) return [];
  let n = {
      failing: e.filter((e) => e.status === `failing`).length,
      neutral: e.filter((e) => e.status === `neutral`).length,
      passing: e.filter((e) => e.status === `passing`).length,
      pending: e.filter((e) => e.status === `pending`).length,
      skipped: e.filter((e) => e.status === `skipped`).length,
      unknown: e.filter((e) => e.status === `unknown`).length,
    },
    r = 0;
  return [
    { color: `var(--color-chart-green)`, count: n.passing, key: `passing` },
    { color: `var(--color-chart-red)`, count: n.failing, key: `failing` },
    { color: `var(--color-chart-yellow)`, count: n.pending, key: `pending` },
    {
      color: `var(--color-codex-description)`,
      count: n.neutral + n.skipped + n.unknown,
      key: `skipped`,
    },
  ]
    .filter((e) => e.count > 0)
    .map((e) => {
      let n = e.count / t,
        i = r;
      return (
        (r += w * n),
        { color: e.color, key: e.key, offset: i, ratio: n }
      );
    });
}
var x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((x = l()),
      a(),
      h(),
      (S = s()),
      (C = 5.75),
      (w = 2 * Math.PI * C),
      (T = 1.5));
  }))();
}
function D({ checks: e, ciStatus: t }) {
  if (e.length === 0)
    switch (t) {
      case `failing`:
        return (0, k.jsx)(i, { className: `icon-sm shrink-0 text-chart-red` });
      case `none`:
        return (0, k.jsx)(m, { className: `icon-sm shrink-0` });
      case `passing`:
        return (0, k.jsx)(c, {
          className: `icon-sm shrink-0 text-chart-green`,
        });
      case `pending`:
        return (0, k.jsx)(_, {
          className: `icon-sm shrink-0 text-chart-yellow`,
        });
    }
  return t === `none`
    ? (0, k.jsx)(m, { className: `icon-sm shrink-0` })
    : (0, k.jsx)(y, { checks: e });
}
function O(e) {
  switch (e) {
    case `failing`:
      return (0, k.jsx)(n, {
        id: `localConversation.pullRequest.actions.checksFailing`,
        defaultMessage: `Checks failing`,
        description: `Status row shown when pull request checks are failing`,
      });
    case `none`:
      return (0, k.jsx)(n, {
        id: `localConversation.pullRequest.actions.noCiChecks`,
        defaultMessage: `No CI checks`,
        description: `Status row shown when the pull request currently has no CI checks`,
      });
    case `passing`:
      return (0, k.jsx)(n, {
        id: `localConversation.pullRequest.actions.checksSuccessful`,
        defaultMessage: `Checks successful`,
        description: `Status row shown when pull request checks are passing`,
      });
    case `pending`:
      return (0, k.jsx)(n, {
        id: `localConversation.pullRequest.actions.checksPending`,
        defaultMessage: `Checks pending`,
        description: `Status row shown when pull request checks are still pending`,
      });
  }
}
var k;
function A() {
  return (A = e(() => {
    (r(), u(), v(), f(), d(), E(), (k = s()));
  }))();
}
export { v as a, _ as i, O as n, A as r, D as t };
//# sourceMappingURL=pull-request-checks-summary-76b4694f0fd8.js.map
