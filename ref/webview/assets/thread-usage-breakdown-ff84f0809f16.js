import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HB as t,
  Nin as n,
  Oin as r,
  QT as i,
  Rin as a,
  UB as o,
  XT as s,
  cfn as c,
  eln as l,
  sfn as u,
  win as d,
} from "./app-shared-122c56612a72.js";
import { GY as f, WY as p, oHt as m } from "./app-initial-69cd8dbddec5.js";
import {
  n as h,
  t as g,
} from "./model-and-reasoning-effort-translations-a7cd15d79855.js";
import { a as _, r as v } from "./visualization-theme-5e6eb0bf8790.js";
function y(e) {
  let t = (0, T.c)(30),
    { usage: r, title: i, showCostUsd: a } = e,
    o = a === void 0 || a,
    s;
  if (r.balanceUnit === `usd`) {
    let e;
    (t[0] === r.costUsd
      ? (e = t[1])
      : ((e =
          r.costUsd == null
            ? null
            : (0, D.jsx)(d, {
                value: r.costUsd,
                style: `currency`,
                currency: `USD`,
                maximumFractionDigits: Math.abs(r.costUsd) < 0.01 ? 6 : 2,
              })),
        (t[0] = r.costUsd),
        (t[1] = e)),
      (s = e));
  } else if (o && r.costUsd != null) {
    let e;
    t[2] === r.creditsUsed
      ? (e = t[3])
      : ((e = (0, D.jsx)(d, {
          value: r.creditsUsed,
          notation: `compact`,
          maximumFractionDigits: 1,
        })),
        (t[2] = r.creditsUsed),
        (t[3] = e));
    let i = r.costUsd < 0.01 ? 4 : 2,
      a;
    t[4] !== i || t[5] !== r.costUsd
      ? ((a = (0, D.jsx)(d, {
          value: r.costUsd,
          style: `currency`,
          currency: `USD`,
          maximumFractionDigits: i,
        })),
        (t[4] = i),
        (t[5] = r.costUsd),
        (t[6] = a))
      : (a = t[6]);
    let o;
    (t[7] !== e || t[8] !== a
      ? ((o = (0, D.jsx)(n, {
          id: `usageCenter.thread.breakdown.total`,
          defaultMessage: `{creditCount} credits · {cost}`,
          description: `Total estimated credits and dollar cost for the current chat`,
          values: { creditCount: e, cost: a },
        })),
        (t[7] = e),
        (t[8] = a),
        (t[9] = o))
      : (o = t[9]),
      (s = o));
  } else {
    let e;
    (t[10] === r.creditsUsed
      ? (e = t[11])
      : ((e = (0, D.jsx)(n, {
          id: `usageCenter.thread.breakdown.totalCreditsOnly`,
          defaultMessage: `{creditCount} credits`,
          description: `Total credits used by a task when dollar amounts are unavailable`,
          values: {
            creditCount: (0, D.jsx)(d, {
              value: r.creditsUsed,
              notation: `compact`,
              maximumFractionDigits: 1,
            }),
          },
        })),
        (t[10] = r.creditsUsed),
        (t[11] = e)),
      (s = e));
  }
  let c;
  t[12] === i
    ? (c = t[13])
    : ((c =
        i ??
        (0, D.jsx)(n, {
          id: `usageCenter.thread.breakdown.title`,
          defaultMessage: `Usage in this chat`,
          description: `Title for the current chat's detailed usage breakdown`,
        })),
      (t[12] = i),
      (t[13] = c));
  let l;
  t[14] === c
    ? (l = t[15])
    : ((l = (0, D.jsx)(`span`, {
        className: `min-w-0 truncate font-semibold text-default`,
        children: c,
      })),
      (t[14] = c),
      (t[15] = l));
  let u;
  t[16] === s
    ? (u = t[17])
    : ((u = (0, D.jsx)(`span`, {
        className: `shrink-0 text-secondary tabular-nums`,
        children: s,
      })),
      (t[16] = s),
      (t[17] = u));
  let f;
  t[18] !== l || t[19] !== u
    ? ((f = (0, D.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [l, u],
      })),
      (t[18] = l),
      (t[19] = u),
      (t[20] = f))
    : (f = t[20]);
  let p, m, h;
  t[21] === r
    ? ((p = t[22]), (m = t[23]), (h = t[24]))
    : ((p = (0, D.jsx)(b, { dimension: `model`, usage: r })),
      (m = (0, D.jsx)(b, { dimension: `reasoning_effort`, usage: r })),
      (h = (0, D.jsx)(b, { dimension: `speed`, usage: r })),
      (t[21] = r),
      (t[22] = p),
      (t[23] = m),
      (t[24] = h));
  let g;
  return (
    t[25] !== f || t[26] !== p || t[27] !== m || t[28] !== h
      ? ((g = (0, D.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col gap-3 px-3 py-2 text-xs leading-4 select-none`,
          children: [f, p, m, h],
        })),
        (t[25] = f),
        (t[26] = p),
        (t[27] = m),
        (t[28] = h),
        (t[29] = g))
      : (g = t[29]),
    g
  );
}
function b(e) {
  let t = (0, T.c)(39),
    { dimension: r, usage: i } = e,
    o = a(),
    c = (0, E.useId)(),
    l,
    u,
    d,
    f,
    h,
    g,
    _;
  if (
    t[0] !== r ||
    t[1] !== o ||
    t[2] !== c ||
    t[3] !== i.balanceUnit ||
    t[4] !== i.groups
  ) {
    let e = p(i.groups, r, i.balanceUnit),
      a = e.reduce(x, 0),
      y = a > 0 ? e : [],
      b;
    t[12] === a
      ? (b = t[13])
      : ((b = (e) => Math.round((e / a) * 100)), (t[12] = a), (t[13] = b));
    let C = b;
    ((d = `flex flex-col gap-1.5`), (f = c), (h = `group`));
    let T;
    t[14] === r
      ? (T = t[15])
      : ((T =
          r === `model`
            ? (0, D.jsx)(n, {
                id: `usageCenter.thread.breakdown.model`,
                defaultMessage: `Models`,
                description: `Label for model usage in the current chat breakdown`,
              })
            : r === `reasoning_effort`
              ? (0, D.jsx)(n, {
                  id: `usageCenter.thread.breakdown.reasoning`,
                  defaultMessage: `Reasoning`,
                  description: `Label for reasoning effort usage in the current chat breakdown`,
                })
              : (0, D.jsx)(n, {
                  id: `usageCenter.thread.breakdown.speed`,
                  defaultMessage: `Speed`,
                  description: `Label for response speed usage in the current chat breakdown`,
                })),
        (t[14] = r),
        (t[15] = T));
    let E;
    t[16] !== c || t[17] !== T
      ? ((E = (0, D.jsx)(`span`, {
          id: c,
          className: `text-secondary`,
          children: T,
        })),
        (t[16] = c),
        (t[17] = T),
        (t[18] = E))
      : (E = t[18]);
    let O =
      y.length === 0
        ? (0, D.jsx)(`span`, {
            className: `text-tertiary`,
            children: (0, D.jsx)(n, {
              id: `usageCenter.thread.breakdown.noData`,
              defaultMessage: `Not available`,
              description: `Shown when one current-chat usage breakdown category has no recorded data`,
            }),
          })
        : null;
    t[19] !== E || t[20] !== O
      ? ((g = (0, D.jsxs)(`div`, {
          className: `flex items-center justify-between gap-2`,
          children: [E, O],
        })),
        (t[19] = E),
        (t[20] = O),
        (t[21] = g))
      : (g = t[21]);
    let k;
    (t[22] !== r || t[23] !== C
      ? ((k = (e, t) => {
          let n = C(e.amountMicros);
          return (0, D.jsx)(
            s,
            {
              color: `inverse`,
              delayDuration: 0,
              tooltipContent: (0, D.jsx)(S, {
                dimension: r,
                entry: e,
                percentage: n,
              }),
              children: (0, D.jsx)(`button`, {
                className: `h-full min-w-1 basis-0 cursor-interaction`,
                "aria-hidden": !0,
                style: {
                  backgroundColor: v[t % v.length],
                  flexGrow: e.amountMicros,
                },
                tabIndex: -1,
                type: `button`,
              }),
            },
            e.value ?? `unknown`,
          );
        }),
        (t[22] = r),
        (t[23] = C),
        (t[24] = k))
      : (k = t[24]),
      (_ = (0, D.jsx)(`div`, {
        className: `flex h-2 overflow-hidden rounded-full bg-text/10`,
        children: y.map(k),
      })),
      (l = `flex flex-wrap gap-x-4 gap-y-1.5 text-secondary`));
    let A;
    (t[25] !== r || t[26] !== C || t[27] !== o
      ? ((A = (e, t) =>
          (0, D.jsx)(
            s,
            {
              color: `inverse`,
              delayDuration: 0,
              tooltipContent: (0, D.jsx)(S, {
                dimension: r,
                entry: e,
                percentage: C(e.amountMicros),
              }),
              children: (0, D.jsxs)(`button`, {
                className: `inline-flex cursor-interaction items-center gap-1.5 rounded-sm py-px focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
                "aria-label":
                  e.value == null
                    ? o.formatMessage(
                        {
                          id: `usageCenter.thread.breakdown.segment.unknownAriaLabel`,
                          defaultMessage: `Other: {percentage}% of usage`,
                          description: `Accessible label for an unknown segment of the thread usage breakdown chart`,
                        },
                        { percentage: C(e.amountMicros) },
                      )
                    : o.formatMessage(
                        {
                          id: `usageCenter.thread.breakdown.segment.localizedAriaLabel`,
                          defaultMessage: `{dimension, select, speed {{value, select, fast {Fast mode} ultrafast {Ultrafast} standard {Standard} other {{value}}}} reasoning_effort {{value, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Ultra} other {{value}}}} other {{value}}}: {percentage}% of usage`,
                          description: `Accessible label for one segment of the thread usage breakdown chart`,
                        },
                        {
                          dimension: r,
                          value: r === `model` ? m(e.value) : e.value,
                          percentage: C(e.amountMicros),
                        },
                      ),
                type: `button`,
                children: [
                  (0, D.jsx)(`span`, {
                    className: `size-2.5 shrink-0 rounded-full`,
                    style: { backgroundColor: v[t % v.length] },
                  }),
                  (0, D.jsx)(w, { dimension: r, value: e.value }),
                ],
              }),
            },
            e.value ?? `unknown`,
          )),
        (t[25] = r),
        (t[26] = C),
        (t[27] = o),
        (t[28] = A))
      : (A = t[28]),
      (u = y.map(A)),
      (t[0] = r),
      (t[1] = o),
      (t[2] = c),
      (t[3] = i.balanceUnit),
      (t[4] = i.groups),
      (t[5] = l),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _));
  } else
    ((l = t[5]),
      (u = t[6]),
      (d = t[7]),
      (f = t[8]),
      (h = t[9]),
      (g = t[10]),
      (_ = t[11]));
  let y;
  t[29] !== l || t[30] !== u
    ? ((y = (0, D.jsx)(`div`, { className: l, children: u })),
      (t[29] = l),
      (t[30] = u),
      (t[31] = y))
    : (y = t[31]);
  let b;
  return (
    t[32] !== d ||
    t[33] !== f ||
    t[34] !== h ||
    t[35] !== g ||
    t[36] !== _ ||
    t[37] !== y
      ? ((b = (0, D.jsxs)(`div`, {
          className: d,
          "aria-labelledby": f,
          role: h,
          children: [g, _, y],
        })),
        (t[32] = d),
        (t[33] = f),
        (t[34] = h),
        (t[35] = g),
        (t[36] = _),
        (t[37] = y),
        (t[38] = b))
      : (b = t[38]),
    b
  );
}
function x(e, t) {
  return e + t.amountMicros;
}
function S(e) {
  let t = (0, T.c)(18),
    { dimension: r, entry: i, percentage: a } = e,
    o;
  t[0] !== r || t[1] !== i.value || t[2] !== a
    ? ((o = (0, D.jsx)(`span`, {
        className: `font-medium`,
        children: (0, D.jsx)(C, {
          dimension: r,
          percentage: a,
          value: i.value,
        }),
      })),
      (t[0] = r),
      (t[1] = i.value),
      (t[2] = a),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] !== r || t[5] !== i.netNewInputTokens
    ? ((s =
        r === `model` && i.netNewInputTokens != null
          ? (0, D.jsx)(`span`, {
              children: (0, D.jsx)(n, {
                id: `usageCenter.thread.breakdown.tooltip.inputTokens`,
                defaultMessage: `Uncached input tokens: {count}`,
                description: `Uncached input token count for a model usage segment`,
                values: {
                  count: (0, D.jsx)(d, { value: i.netNewInputTokens }),
                },
              }),
            })
          : null),
      (t[4] = r),
      (t[5] = i.netNewInputTokens),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] !== r || t[8] !== i.cachedInputTokens
    ? ((c =
        r === `model` && i.cachedInputTokens != null
          ? (0, D.jsx)(`span`, {
              children: (0, D.jsx)(n, {
                id: `usageCenter.thread.breakdown.tooltip.cachedInputTokens`,
                defaultMessage: `Cached input tokens: {count}`,
                description: `Cached input token count for a model usage segment`,
                values: {
                  count: (0, D.jsx)(d, { value: i.cachedInputTokens }),
                },
              }),
            })
          : null),
      (t[7] = r),
      (t[8] = i.cachedInputTokens),
      (t[9] = c))
    : (c = t[9]);
  let l;
  t[10] !== r || t[11] !== i.outputTokens
    ? ((l =
        r === `model` && i.outputTokens != null
          ? (0, D.jsx)(`span`, {
              children: (0, D.jsx)(n, {
                id: `usageCenter.thread.breakdown.tooltip.outputTokens`,
                defaultMessage: `Output tokens: {count}`,
                description: `Output token count for a model usage segment`,
                values: { count: (0, D.jsx)(d, { value: i.outputTokens }) },
              }),
            })
          : null),
      (t[10] = r),
      (t[11] = i.outputTokens),
      (t[12] = l))
    : (l = t[12]);
  let u;
  return (
    t[13] !== o || t[14] !== s || t[15] !== c || t[16] !== l
      ? ((u = (0, D.jsxs)(`div`, {
          className: `flex flex-col gap-0.5 text-xs`,
          children: [o, s, c, l],
        })),
        (t[13] = o),
        (t[14] = s),
        (t[15] = c),
        (t[16] = l),
        (t[17] = u))
      : (u = t[17]),
    u
  );
}
function C(e) {
  let t = (0, T.c)(13),
    { dimension: r, percentage: i, value: a } = e;
  if (a == null) {
    let e;
    return (
      t[0] === i
        ? (e = t[1])
        : ((e = (0, D.jsx)(n, {
            id: `usageCenter.thread.breakdown.tooltip.otherPercentage`,
            defaultMessage: `Other: {percentage}%`,
            description: `Percentage attributed to an unknown current-chat usage dimension`,
            values: { percentage: i },
          })),
          (t[0] = i),
          (t[1] = e)),
      e
    );
  }
  if (r === `speed`) {
    let e;
    return (
      t[2] !== i || t[3] !== a
        ? ((e = (0, D.jsx)(n, {
            id: `usageCenter.thread.breakdown.tooltip.speedPercentage`,
            defaultMessage: `{speed, select, fast {Fast mode} ultrafast {Ultrafast} standard {Standard} other {{speed}}}: {percentage}%`,
            description: `Response speed and its percentage of the current chat's usage`,
            values: { percentage: i, speed: a },
          })),
          (t[2] = i),
          (t[3] = a),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (r === `reasoning_effort`) {
    let e;
    return (
      t[5] !== i || t[6] !== a
        ? ((e = (0, D.jsx)(n, {
            id: `usageCenter.thread.breakdown.tooltip.reasoningPercentage`,
            defaultMessage: `{effort, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Ultra} other {{effort}}}: {percentage}%`,
            description: `Reasoning effort and its percentage of the current chat's usage`,
            values: { effort: a, percentage: i },
          })),
          (t[5] = i),
          (t[6] = a),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let o;
  t[8] === a ? (o = t[9]) : ((o = m(a)), (t[8] = a), (t[9] = o));
  let s;
  return (
    t[10] !== i || t[11] !== o
      ? ((s = (0, D.jsx)(n, {
          id: `usageCenter.thread.breakdown.tooltip.modelPercentage`,
          defaultMessage: `{model}: {percentage}%`,
          description: `Model and its percentage of the current chat's usage`,
          values: { model: o, percentage: i },
        })),
        (t[10] = i),
        (t[11] = o),
        (t[12] = s))
      : (s = t[12]),
    s
  );
}
function w(e) {
  let t = (0, T.c)(12),
    { dimension: r, value: i } = e;
  if (i == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, D.jsx)(n, {
            id: `usageCenter.thread.breakdown.other`,
            defaultMessage: `Other`,
            description: `Fallback label for unknown current-chat usage dimensions`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r === `model`) {
    let e;
    t[1] === i ? (e = t[2]) : ((e = m(i)), (t[1] = i), (t[2] = e));
    let n;
    return (
      t[3] === e
        ? (n = t[4])
        : ((n = (0, D.jsx)(D.Fragment, { children: e })),
          (t[3] = e),
          (t[4] = n)),
      n
    );
  }
  if (r === `speed`)
    switch (i) {
      case `fast`: {
        let e;
        return (
          t[5] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, D.jsx)(n, {
                id: `usageCenter.thread.breakdown.fast`,
                defaultMessage: `Fast mode`,
                description: `Label for fast-mode speed in the current-chat usage breakdown`,
              })),
              (t[5] = e))
            : (e = t[5]),
          e
        );
      }
      case `ultrafast`: {
        let e;
        return (
          t[6] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, D.jsx)(n, {
                id: `usageCenter.thread.breakdown.ultrafast`,
                defaultMessage: `Ultrafast`,
                description: `Label for ultrafast speed in the current-chat usage breakdown`,
              })),
              (t[6] = e))
            : (e = t[6]),
          e
        );
      }
      case `standard`: {
        let e;
        return (
          t[7] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, D.jsx)(n, {
                id: `usageCenter.thread.breakdown.standard`,
                defaultMessage: `Standard`,
                description: `Label for standard speed in the current-chat usage breakdown`,
              })),
              (t[7] = e))
            : (e = t[7]),
          e
        );
      }
      default: {
        let e;
        return (
          t[8] === i
            ? (e = t[9])
            : ((e = (0, D.jsx)(D.Fragment, { children: i })),
              (t[8] = i),
              (t[9] = e)),
          e
        );
      }
    }
  let a;
  return (
    t[10] === i
      ? (a = t[11])
      : ((a = o(i)
          ? (0, D.jsx)(g, { effort: i })
          : (0, D.jsx)(D.Fragment, { children: i })),
        (t[10] = i),
        (t[11] = a)),
    a
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = u()), t(), (E = c()), r(), h(), i(), _(), f(), (D = l()));
  }))();
}
export { y as n, O as r, w as t };
//# sourceMappingURL=thread-usage-breakdown-ff84f0809f16.js.map
