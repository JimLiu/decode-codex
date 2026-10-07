import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  QT as s,
  Sin as c,
  Ucn as l,
  XT as u,
  _7t as d,
  cfn as f,
  eln as p,
  f7t as m,
  kAt as h,
  sfn as g,
} from "./app-shared-122c56612a72.js";
import {
  Fhn as _,
  G2t as v,
  H4 as y,
  V4 as b,
  q2t as x,
} from "./app-initial-69cd8dbddec5.js";
import { i as S, t as C } from "./state-27db385514c4.js";
import { r as w, t as T } from "./label-53a2ad14b6ed.js";
function E(e) {
  let t = (0, D.c)(15),
    {
      animate: n,
      fromIndex: r,
      toIndex: i,
      fromControl: a,
      toControl: o,
      activeEndpoint: s,
    } = e,
    c = (0, O.useRef)(null),
    [l, u] = (0, O.useState)(null),
    d,
    f;
  (t[0] !== r || t[1] !== i
    ? ((d = () => {
        let e = c.current?.parentElement;
        if (e == null) return;
        let t = e.querySelector(`[data-version-history-index="${r}"]`),
          n = e.querySelector(`[data-version-history-index="${i}"]`);
        if (t == null || n == null) return;
        let a = () => {
          let r = e.getBoundingClientRect(),
            i = t.getBoundingClientRect(),
            a = n.getBoundingClientRect(),
            o = e.offsetWidth > 0 ? r.width / e.offsetWidth : 1,
            s = {
              from: (i.top + i.height / 2 - r.top) / o,
              to: (a.top + a.height / 2 - r.top) / o,
            };
          u((e) => (e?.from === s.from && e.to === s.to ? e : s));
        };
        a();
        let o = new ResizeObserver(a);
        return (o.observe(e), o.observe(t), o.observe(n), () => o.disconnect());
      }),
      (f = [r, i]),
      (t[0] = r),
      (t[1] = i),
      (t[2] = d),
      (t[3] = f))
    : ((d = t[2]), (f = t[3])),
    (0, O.useLayoutEffect)(d, f));
  let p = `translateY(${l?.from ?? 0}px)`,
    m = `translateY(${l?.to ?? 0}px)`,
    h = r === i,
    g;
  t[4] !== s ||
  t[5] !== a ||
  t[6] !== p ||
  t[7] !== l ||
  t[8] !== h ||
  t[9] !== o ||
  t[10] !== m
    ? ((g =
        l == null
          ? null
          : (0, k.jsxs)(k.Fragment, {
              children: [
                (0, k.jsx)(`div`, {
                  "aria-hidden": !0,
                  className: `absolute top-0 left-1/2 h-px w-px origin-top -translate-x-1/2 bg-text-secondary opacity-50 transition-transform duration-basic ease-enter-snappy group-data-[animate=false]/timeline:transition-none motion-reduce:transition-none`,
                  style: {
                    transform: `translateY(${l.from}px) scaleY(${l.to - l.from})`,
                  },
                }),
                (0, k.jsx)(`div`, {
                  className: `absolute top-0 z-10 flex w-full justify-center transition-transform duration-basic ease-enter-snappy group-data-[animate=false]/timeline:transition-none motion-reduce:transition-none ${h && s !== `from` ? `invisible` : ``}`,
                  style: { transform: p },
                  children: (0, k.jsx)(`div`, {
                    className: `pointer-events-auto -translate-y-1/2`,
                    children: a,
                  }),
                }),
                (0, k.jsx)(`div`, {
                  className: `absolute top-0 z-10 flex w-full justify-center transition-transform duration-basic ease-enter-snappy group-data-[animate=false]/timeline:transition-none motion-reduce:transition-none ${h && s === `from` ? `invisible` : ``}`,
                  style: { transform: m },
                  children: (0, k.jsx)(`div`, {
                    className: `pointer-events-auto -translate-y-1/2`,
                    children: o,
                  }),
                }),
              ],
            })),
      (t[4] = s),
      (t[5] = a),
      (t[6] = p),
      (t[7] = l),
      (t[8] = h),
      (t[9] = o),
      (t[10] = m),
      (t[11] = g))
    : (g = t[11]);
  let _;
  return (
    t[12] !== n || t[13] !== g
      ? ((_ = (0, k.jsx)(`div`, {
          ref: c,
          className: `group/timeline pointer-events-none absolute inset-y-0 end-0 w-6`,
          "data-animate": n,
          children: g,
        })),
        (t[12] = n),
        (t[13] = g),
        (t[14] = _))
      : (_ = t[14]),
    _
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = g()), (O = f()), (k = p()));
  }))();
}
function j(e) {
  let t = (0, I.c)(31),
    {
      items: r,
      getDate: a,
      getKey: o,
      renderItem: s,
      label: l,
      current: u,
      comparison: d,
      continuation: f,
    } = e,
    p = x(),
    m,
    h;
  if (
    t[0] !== d ||
    t[1] !== f ||
    t[2] !== u ||
    t[3] !== a ||
    t[4] !== o ||
    t[5] !== r ||
    t[6] !== l ||
    t[7] !== p ||
    t[8] !== s
  ) {
    h = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = new Date(p);
      e.setDate(e.getDate() - 1);
      let g;
      if (t[11] !== a || t[12] !== r) {
        g = new Map();
        for (let e of r) {
          let t = new Date(a(e)),
            n = t.toDateString(),
            r = g.get(n);
          r == null ? g.set(n, { date: t, items: [e] }) : r.items.push(e);
        }
        ((t[11] = a), (t[12] = r), (t[13] = g));
      } else g = t[13];
      let _;
      t[14] === g
        ? (_ = t[15])
        : ((_ = Array.from(g)), (t[14] = g), (t[15] = _));
      let v = _,
        y = u != null,
        b = d != null,
        x;
      t[16] !== o || t[17] !== v || t[18] !== b || t[19] !== y
        ? ((x = b
            ? new Map(
                [
                  ...(y ? [null] : []),
                  ...v.flatMap((e) => {
                    let [, t] = e;
                    return t.items.map(o);
                  }),
                ].map(M),
              )
            : void 0),
          (t[16] = o),
          (t[17] = v),
          (t[18] = b),
          (t[19] = y),
          (t[20] = x))
        : (x = t[20]);
      let S = x,
        C = d?.renderNodeControl,
        w;
      t[21] !== o || t[22] !== y || t[23] !== r || t[24] !== C
        ? ((w =
            C == null
              ? void 0
              : new Map([
                  [null, y ? C(null) : void 0],
                  ...r.map((e) => [o(e), C(e)]),
                ])),
          (t[21] = o),
          (t[22] = y),
          (t[23] = r),
          (t[24] = C),
          (t[25] = w))
        : (w = t[25]);
      let T = w,
        D = d?.showChanges
          ? {
              fromIndex: d.fromKey === void 0 ? -1 : (S?.get(d.fromKey) ?? -1),
              toIndex: S?.get(d.toKey) ?? -1,
            }
          : void 0,
        O = d == null && `gap-3`,
        k;
      t[26] === O
        ? (k = t[27])
        : ((k = n(`group/version-history flex flex-col select-none`, O)),
          (t[26] = O),
          (t[27] = k));
      let A;
      t[28] !== d || t[29] !== f
        ? ((A =
            f == null
              ? null
              : (0, L.jsxs)(`li`, {
                  className: `flex min-w-0 flex-row-reverse gap-1`,
                  children: [
                    d == null ? null : (0, L.jsx)(F, {}),
                    (0, L.jsx)(`div`, {
                      className: `min-w-0 flex-1 pt-2`,
                      children: f,
                    }),
                  ],
                })),
          (t[28] = d),
          (t[29] = f),
          (t[30] = A))
        : (A = t[30]);
      let j = (0, L.jsxs)(`ol`, {
        "aria-label": l,
        className: k,
        "data-show-rail": d?.showChanges,
        children: [
          u == null
            ? null
            : (0, L.jsx)(P, {
                reserveGutter: d != null,
                index: 0,
                control:
                  D?.fromIndex === 0 || D?.toIndex === 0
                    ? void 0
                    : T?.get(null),
                children: u,
              }),
          v.map((t, n) => {
            let [r, a] = t,
              l = (0, L.jsx)(c, {
                value: a.date,
                month: `long`,
                day: `numeric`,
                year:
                  a.date.getFullYear() === p.getFullYear() ? void 0 : `numeric`,
              });
            r === p.toDateString()
              ? (l = (0, L.jsx)(i, {
                  id: `codex.versionHistory.today`,
                  defaultMessage: `Today`,
                  description: `Heading grouping document versions saved today`,
                }))
              : r === e.toDateString() &&
                (l = (0, L.jsx)(i, {
                  id: `codex.versionHistory.yesterday`,
                  defaultMessage: `Yesterday`,
                  description: `Heading grouping document versions saved yesterday`,
                }));
            let u = (0, L.jsx)(`h3`, {
              className: `text-sm font-medium text-secondary ${d == null ? `px-3 py-2` : `px-row-x py-1`}`,
              children: l,
            });
            return (0, L.jsxs)(
              `li`,
              {
                children: [
                  d == null
                    ? u
                    : (0, L.jsxs)(`div`, {
                        className: `flex min-w-0 flex-row-reverse gap-1`,
                        children: [
                          (0, L.jsx)(F, {}),
                          (0, L.jsx)(`div`, {
                            className: `min-w-0 flex-1 ${y || n > 0 ? `pt-2` : ``}`,
                            children: u,
                          }),
                        ],
                      }),
                  (0, L.jsx)(`ol`, {
                    children: a.items.map((e) => {
                      let t = S?.get(o(e)) ?? -1;
                      return (0, L.jsx)(
                        P,
                        {
                          reserveGutter: d != null,
                          index: t,
                          itemKey: o(e),
                          control:
                            D?.fromIndex === t || D?.toIndex === t
                              ? void 0
                              : T?.get(o(e)),
                          children: (0, L.jsx)(N, { item: e, renderItem: s }),
                        },
                        o(e),
                      );
                    }),
                  }),
                ],
              },
              r,
            );
          }),
          A,
        ],
      });
      if (d == null) {
        h = j;
        break bb0;
      }
      m = (0, L.jsxs)(`div`, {
        className: `relative -mx-[var(--padding-row-x)]`,
        children: [
          j,
          D != null && D.fromIndex >= 0 && D.toIndex >= 0
            ? (0, L.jsx)(E, {
                animate: d.animate ?? !0,
                fromIndex: D.fromIndex,
                toIndex: D.toIndex,
                activeEndpoint: d.activeEndpoint,
                fromControl: d.fromControl?.(D.fromIndex),
                toControl: d.toControl?.(D.toIndex),
              })
            : null,
        ],
      });
    }
    ((t[0] = d),
      (t[1] = f),
      (t[2] = u),
      (t[3] = a),
      (t[4] = o),
      (t[5] = r),
      (t[6] = l),
      (t[7] = p),
      (t[8] = s),
      (t[9] = m),
      (t[10] = h));
  } else ((m = t[9]), (h = t[10]));
  return h === Symbol.for(`react.early_return_sentinel`) ? m : h;
}
function M(e, t) {
  return [e, t];
}
function N(e) {
  let t = (0, I.c)(5),
    { item: n, renderItem: r } = e,
    i;
  t[0] !== n || t[1] !== r
    ? ((i = r(n)), (t[0] = n), (t[1] = r), (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] === i
      ? (a = t[4])
      : ((a = (0, L.jsx)(L.Fragment, { children: i })), (t[3] = i), (t[4] = a)),
    a
  );
}
function P(e) {
  let t = (0, I.c)(11),
    { reserveGutter: n, index: r, itemKey: i, children: a, control: o } = e;
  if (!n) {
    let e;
    return (
      t[0] === a
        ? (e = t[1])
        : ((e = (0, L.jsx)(`li`, { children: a })), (t[0] = a), (t[1] = e)),
      e
    );
  }
  let s;
  t[2] === o
    ? (s = t[3])
    : ((s = (0, L.jsx)(F, { control: o })), (t[2] = o), (t[3] = s));
  let c;
  t[4] === a
    ? (c = t[5])
    : ((c = (0, L.jsx)(`div`, { className: `min-w-0 flex-1`, children: a })),
      (t[4] = a),
      (t[5] = c));
  let l;
  return (
    t[6] !== r || t[7] !== i || t[8] !== s || t[9] !== c
      ? ((l = (0, L.jsx)(`li`, {
          children: (0, L.jsxs)(`div`, {
            className: `flex min-w-0 flex-row-reverse gap-1`,
            "data-version-history-index": r,
            "data-version-history-key": i,
            children: [s, c],
          }),
        })),
        (t[6] = r),
        (t[7] = i),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function F(e) {
  let t = (0, I.c)(4),
    { control: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r =
        n == null
          ? null
          : (0, L.jsx)(`span`, {
              className: `absolute inset-0 z-10 flex items-center justify-center`,
              children: n,
            })),
      (t[0] = n),
      (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, L.jsx)(`span`, {
          className: `relative flex w-6 shrink-0 items-center justify-center group-data-[show-rail=false]/version-history:hidden`,
          children: r,
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = g()), l(), a(), v(), A(), (L = p()));
  }))();
}
function z(e) {
  let t = (0, H.c)(41),
    { summary: n, names: a, current: o, compact: s } = e,
    c = o !== void 0 && o,
    l = s !== void 0 && s,
    [d, f] = (0, W.useState)(!1),
    p = n?.editor_summary_version === 1,
    m,
    h;
  if (t[0] !== l || t[1] !== d || t[2] !== p || t[3] !== a || t[4] !== n) {
    if (((m = p ? (0, U.default)(n.actor_summaries, B) : []), !p)) {
      let e;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(`span`, {
            children: (0, G.jsx)(i, {
              id: `codex.page.versions.editorsUnknown`,
              defaultMessage: `Editor details unavailable`,
              description: `Shown for older Page checkpoints or current history that does not have an editor summary; does not imply that nobody edited it`,
            }),
          })),
          (t[7] = e))
        : (e = t[7]),
        (h = e));
    } else if (m.length === 0) {
      let e;
      (t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(`span`, {
            children: (0, G.jsx)(i, {
              id: `codex.page.versions.editorsEmpty`,
              defaultMessage: `No recorded editors`,
              description: `Shown when a complete Page checkpoint interval summary contains no editors`,
            }),
          })),
          (t[8] = e))
        : (e = t[8]),
        (h = e));
    } else {
      let e;
      (t[9] === a
        ? (e = t[10])
        : ((e = (e) =>
            (0, G.jsx)(
              `span`,
              { children: (0, G.jsx)(V, { actor: e, names: a, compact: !1 }) },
              JSON.stringify([
                e.actor_type,
                e.account_user_id,
                e.actor_type === `agent` && e.agent_kind === `o`,
              ]),
            )),
          (t[9] = a),
          (t[10] = e)),
        (h = (l || d ? m : m.slice(0, K)).map(e)));
    }
    ((t[0] = l),
      (t[1] = d),
      (t[2] = p),
      (t[3] = a),
      (t[4] = n),
      (t[5] = m),
      (t[6] = h));
  } else ((m = t[5]), (h = t[6]));
  let g;
  t[11] === c
    ? (g = t[12])
    : ((g = c
        ? (0, G.jsx)(`span`, {
            children: (0, G.jsx)(i, {
              id: `codex.page.versions.currentEditors`,
              defaultMessage: `Recorded editors since last saved checkpoint`,
              description: `Heading for the server-recorded editors of the current Page since its last saved checkpoint; local unsaved changes may not yet be included`,
            }),
          })
        : null),
      (t[11] = c),
      (t[12] = g));
  let _ = g;
  if (l) {
    let e;
    t[13] !== h || t[14] !== _
      ? ((e = (0, G.jsxs)(`span`, {
          className: `flex flex-col items-start gap-1`,
          children: [_, h],
        })),
        (t[13] = h),
        (t[14] = _),
        (t[15] = e))
      : (e = t[15]);
    let n = e;
    if (m.length === 0) {
      let e;
      return (
        t[16] === n
          ? (e = t[17])
          : ((e = (0, G.jsx)(`span`, { className: `sr-only`, children: n })),
            (t[16] = n),
            (t[17] = e)),
        e
      );
    }
    let r;
    t[18] !== m[0] || t[19] !== a
      ? ((r =
          m[0] == null
            ? null
            : (0, G.jsx)(V, { actor: m[0], names: a, compact: !0 })),
        (t[18] = m[0]),
        (t[19] = a),
        (t[20] = r))
      : (r = t[20]);
    let o;
    t[21] === r
      ? (o = t[22])
      : ((o = (0, G.jsx)(`span`, {
          "aria-hidden": !0,
          className: `truncate`,
          children: r,
        })),
        (t[21] = r),
        (t[22] = o));
    let s;
    t[23] === m.length
      ? (s = t[24])
      : ((s =
          m.length > 1
            ? (0, G.jsx)(`span`, {
                "aria-hidden": !0,
                className: `shrink-0`,
                children: (0, G.jsx)(i, {
                  id: `codex.page.versions.additionalEditorsCompact`,
                  defaultMessage: `+{count}`,
                  description: `Compact count of additional distinct recorded Page editors after the first displayed contributor; the full contributor list is available in the tooltip and accessible description`,
                  values: { count: m.length - 1 },
                }),
              })
            : null),
        (t[23] = m.length),
        (t[24] = s));
    let c;
    t[25] === n
      ? (c = t[26])
      : ((c = (0, G.jsx)(`span`, { className: `sr-only`, children: n })),
        (t[25] = n),
        (t[26] = c));
    let l;
    t[27] !== o || t[28] !== s || t[29] !== c
      ? ((l = (0, G.jsxs)(`span`, {
          className: `pointer-events-auto inline-flex max-w-32 min-w-0 items-center gap-1 text-xs text-codex-description`,
          children: [o, s, c],
        })),
        (t[27] = o),
        (t[28] = s),
        (t[29] = c),
        (t[30] = l))
      : (l = t[30]);
    let d;
    return (
      t[31] !== n || t[32] !== l
        ? ((d = (0, G.jsx)(u, { tooltipContent: n, children: l })),
          (t[31] = n),
          (t[32] = l),
          (t[33] = d))
        : (d = t[33]),
      d
    );
  }
  let v;
  t[34] !== m.length || t[35] !== d
    ? ((v =
        m.length > K
          ? (0, G.jsx)(r, {
              className: `pointer-events-auto`,
              size: `compact`,
              color: `ghost`,
              onClick: () => f(!d),
              children: d
                ? (0, G.jsx)(i, {
                    id: `codex.page.versions.fewerEditors`,
                    defaultMessage: `Show fewer editors`,
                    description: `Collapse the list of editors in a Page checkpoint interval`,
                  })
                : (0, G.jsx)(i, {
                    id: `codex.page.versions.moreEditors`,
                    defaultMessage: `Show {count} more {count, plural, one {editor} other {editors}}`,
                    description: `Expand the remaining distinct editors of a Page checkpoint interval`,
                    values: { count: m.length - K },
                  }),
            })
          : null),
      (t[34] = m.length),
      (t[35] = d),
      (t[36] = v))
    : (v = t[36]);
  let y;
  return (
    t[37] !== h || t[38] !== _ || t[39] !== v
      ? ((y = (0, G.jsxs)(`span`, {
          className: `flex flex-col items-start gap-1 text-sm text-codex-description`,
          children: [_, h, v],
        })),
        (t[37] = h),
        (t[38] = _),
        (t[39] = v),
        (t[40] = y))
      : (y = t[40]),
    y
  );
}
function B(e) {
  return JSON.stringify([
    e.actor_type,
    e.account_user_id,
    e.actor_type === `agent` && e.agent_kind === `o`,
  ]);
}
function V(e) {
  let t = (0, H.c)(24),
    { actor: n, names: r, compact: a } = e,
    o = d(S, n.account_user_id ?? ``),
    s,
    c;
  if (
    t[0] !== n.account_user_id ||
    t[1] !== n.actor_type ||
    t[2] !== n.agent_kind ||
    t[3] !== o ||
    t[4] !== a ||
    t[5] !== r
  ) {
    c = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = n.account_user_id == null ? null : r.get(n.account_user_id);
      if (
        ((s = e?.trim() && e !== n.account_user_id ? e : o),
        n.actor_type === `agent` && n.agent_kind === `o`)
      ) {
        let e = s?.trim().split(/\s+/u)[0],
          n;
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, G.jsx)(`img`, {
              className: `block size-4 shrink-0 object-contain`,
              alt: ``,
              "aria-hidden": !0,
              draggable: !1,
              src: y,
            })),
            (t[8] = n))
          : (n = t[8]);
        let r = a
            ? (0, G.jsx)(T, { ownerName: s ?? void 0 })
            : (0, G.jsx)(i, {
                id: `codex.page.versions.editedByDot.productName`,
                defaultMessage: `Edited by {hasOwner, select, true {{name}’s {dot}} other {a {dot}}}`,
                description: `A dot, an always-on agent, edited this Page during the checkpoint interval. Use the responsible person's first name, never the agent's private nickname. dot is a common noun for the agent and must remain untranslated.`,
                values: { hasOwner: !!e, name: e, dot: `dot` },
              }),
          o;
        (t[9] === r
          ? (o = t[10])
          : ((o = (0, G.jsxs)(`span`, {
              className: `inline-flex max-w-full items-center gap-1`,
              children: [
                n,
                (0, G.jsx)(`span`, { className: `truncate`, children: r }),
              ],
            })),
            (t[9] = r),
            (t[10] = o)),
          (c = o));
        break bb0;
      }
    }
    ((t[0] = n.account_user_id),
      (t[1] = n.actor_type),
      (t[2] = n.agent_kind),
      (t[3] = o),
      (t[4] = a),
      (t[5] = r),
      (t[6] = s),
      (t[7] = c));
  } else ((s = t[6]), (c = t[7]));
  if (c !== Symbol.for(`react.early_return_sentinel`)) return c;
  if (a) {
    let e;
    t[11] !== n.actor_type || t[12] !== s
      ? ((e =
          n.actor_type === `user` && s != null
            ? s
            : (0, G.jsx)(i, {
                id: `codex.page.versions.actorCompact`,
                defaultMessage: `{type, select, agent {ChatGPT} system {System} user {Collaborator} other {Contributor}}`,
                description: `Compact identity for a Page editor; agent edits are attributed to ChatGPT separately from the people who authorized them, and system actors are never labeled with an associated account owner's name`,
                values: { type: n.actor_type },
              })),
        (t[11] = n.actor_type),
        (t[12] = s),
        (t[13] = e))
      : (e = t[13]);
    let r;
    return (
      t[14] === e
        ? (r = t[15])
        : ((r = (0, G.jsx)(G.Fragment, { children: e })),
          (t[14] = e),
          (t[15] = r)),
      r
    );
  }
  let l;
  if (n.actor_type === `user` && s != null) {
    let e;
    (t[16] === s
      ? (e = t[17])
      : ((e = (0, G.jsx)(i, {
          id: `codex.page.versions.editedByPerson`,
          defaultMessage: `Edited by {name}`,
          description: `A human who edited this Page during the checkpoint interval`,
          values: { name: s },
        })),
        (t[16] = s),
        (t[17] = e)),
      (l = e));
  } else if (n.actor_type === `agent` && s != null) {
    let e;
    (t[18] === s
      ? (e = t[19])
      : ((e = (0, G.jsx)(i, {
          id: `codex.page.versions.editedByAuthorizedAgent`,
          defaultMessage: `Edited by ChatGPT authorized by {name}`,
          description: `ChatGPT edited this Page during the checkpoint interval; the named person authorized the agent and is not necessarily a direct editor`,
          values: { name: s },
        })),
        (t[18] = s),
        (t[19] = e)),
      (l = e));
  } else {
    let e;
    (t[20] === n.actor_type
      ? (e = t[21])
      : ((e = (0, G.jsx)(i, {
          id: `codex.page.versions.editedByActor`,
          defaultMessage: `{type, select, agent {Edited by ChatGPT} system {Edited by System} user {Edited by a collaborator} other {Edited by another contributor}}`,
          description: `Editor of a Page checkpoint interval when no human name is available; system actors are never labeled with an associated account owner's name`,
          values: { type: n.actor_type },
        })),
        (t[20] = n.actor_type),
        (t[21] = e)),
      (l = e));
  }
  let u;
  return (
    t[22] === l
      ? (u = t[23])
      : ((u = (0, G.jsx)(G.Fragment, { children: l })),
        (t[22] = l),
        (t[23] = u)),
    u
  );
}
var H, U, W, G, K;
function q() {
  return (q = e(() => {
    ((H = g()),
      (U = t(h(), 1)),
      m(),
      (W = f()),
      a(),
      b(),
      o(),
      s(),
      _(),
      C(),
      w(),
      (G = p()),
      (K = 3));
  }))();
}
export { R as i, q as n, j as r, z as t };
//# sourceMappingURL=editors-46b61b2b81ac.js.map
