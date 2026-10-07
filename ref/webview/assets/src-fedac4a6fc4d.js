import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  Ivt as i,
  Zvt as a,
  cyt as o,
  dyt as s,
  fyt as c,
  iyt as l,
  lyt as u,
  myt as d,
  nyt as f,
  oyt as p,
  pyt as m,
  syt as h,
  uyt as g,
} from "./app-initial-69cd8dbddec5.js";
import "./dialog-a66e697bcfee.js";
var _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    ((_ = `_surface_1ac5p_1`),
      (v = `_identityHeading_1ac5p_5`),
      (y = `_cell_1ac5p_12`),
      (b = `_animatedCell_1ac5p_17`),
      (x = `_reveal_1ac5p_41`),
      (S = {
        surface: _,
        identityHeading: v,
        cell: y,
        animatedCell: b,
        reveal: x,
      }));
  }))();
}
function w(e) {
  let t = (0, I.c)(17),
    {
      account: n,
      avatar: r,
      displayName: i,
      layout: a,
      username: o,
      usernameTextSizeClassName: s,
    } = e,
    c = a === void 0 ? `default` : a,
    l = s === void 0 ? `text-base` : s,
    u = c === `inline-fields` ? `relative mb-2 flex` : `relative mb-4`,
    d;
  t[0] !== r || t[1] !== u
    ? ((d = (0, R.jsx)(`div`, { className: u, children: r })),
      (t[0] = r),
      (t[1] = u),
      (t[2] = d))
    : (d = t[2]);
  let f = `flex w-full items-center justify-center text-center text-token-text-primary ${c === `inline-fields` ? `${S.identityHeading} min-h-9` : `heading-lg h-8`}`,
    p;
  t[3] === i
    ? (p = t[4])
    : ((p = (0, R.jsx)(`span`, {
        className: `block max-w-full min-w-0 truncate px-2`,
        children: i,
      })),
      (t[3] = i),
      (t[4] = p));
  let m;
  t[5] !== f || t[6] !== p
    ? ((m = (0, R.jsx)(`div`, {
        className: `flex w-full justify-center`,
        children: (0, R.jsx)(`h1`, { className: f, children: p }),
      })),
      (t[5] = f),
      (t[6] = p),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== n || t[9] !== c || t[10] !== o || t[11] !== l
    ? ((h =
        o != null || n != null
          ? (0, R.jsx)(`div`, {
              className: `mt-1 flex min-h-7 items-center gap-1.5 font-normal text-token-text-tertiary ${c === `inline-fields` ? `leading-6` : `leading-5`} ${l}`,
              children:
                o == null
                  ? n
                  : (0, R.jsxs)(R.Fragment, {
                      children: [
                        (0, R.jsx)(`span`, {
                          className: `max-w-[240px] min-w-0 truncate`,
                          children: o,
                        }),
                        n == null
                          ? null
                          : (0, R.jsxs)(R.Fragment, {
                              children: [
                                (0, R.jsx)(`span`, {
                                  "aria-hidden": !0,
                                  className: `text-token-text-tertiary/50`,
                                  children: `·`,
                                }),
                                n,
                              ],
                            }),
                      ],
                    }),
            })
          : null),
      (t[8] = n),
      (t[9] = c),
      (t[10] = o),
      (t[11] = l),
      (t[12] = h))
    : (h = t[12]);
  let g;
  return (
    t[13] !== d || t[14] !== m || t[15] !== h
      ? ((g = (0, R.jsxs)(R.Fragment, { children: [d, m, h] })),
        (t[13] = d),
        (t[14] = m),
        (t[15] = h),
        (t[16] = g))
      : (g = t[16]),
    g
  );
}
function T(e) {
  let t = (0, I.c)(7),
    { children: n, secondaryStats: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, R.jsx)(`div`, {
        className: `flex min-w-0 flex-1 items-center @2xl:contents`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a =
        r == null
          ? null
          : (0, R.jsxs)(R.Fragment, {
              children: [
                (0, R.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `mx-3 h-px shrink-0 bg-token-border-default @2xl:hidden`,
                }),
                (0, R.jsx)(`div`, {
                  className: `hidden @2xl:contents`,
                  children: (0, R.jsx)(D, {}),
                }),
                (0, R.jsx)(`div`, {
                  className: `flex min-w-0 flex-1 items-center @2xl:contents`,
                  children: r,
                }),
              ],
            })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, R.jsx)(`section`, {
          className: `@container flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-token-border-default bg-transparent`,
          children: (0, R.jsxs)(`div`, {
            className: `flex w-full flex-col @2xl:flex-row`,
            children: [i, a],
          }),
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function E({
  label: e,
  value: t,
  textSizeClassName: n = `text-base`,
  wrapLabel: r = !1,
  renderValue: i = (e) => e,
}) {
  return (0, R.jsxs)(`div`, {
    className: `flex min-w-px flex-1 flex-col items-center justify-center overflow-hidden px-3 py-2.5 text-center font-normal ${n}`,
    children: [
      i(
        (0, R.jsx)(`div`, {
          className: `w-full truncate leading-5 text-token-text-primary`,
          children: t,
        }),
      ),
      (0, R.jsx)(`div`, {
        className: `w-full leading-5 text-token-text-secondary ${r ? `wrap-anywhere` : `truncate`}`,
        children: e,
      }),
    ],
  });
}
function D() {
  let e = (0, I.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, R.jsx)(`div`, {
          className: `my-3 w-px shrink-0 self-stretch rounded-sm bg-token-border-default`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function O(e) {
  let t = (0, I.c)(14),
    {
      children: n,
      controls: r,
      title: i,
      titleAction: a,
      titleTextSizeClassName: o,
    } = e,
    s = `font-medium text-token-text-primary ${o === void 0 ? `text-base leading-5` : o}`,
    c;
  t[0] !== s || t[1] !== i
    ? ((c = (0, R.jsx)(`h2`, { className: s, children: i })),
      (t[0] = s),
      (t[1] = i),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] !== c || t[4] !== a
    ? ((l = (0, R.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [c, a],
      })),
      (t[3] = c),
      (t[4] = a),
      (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === r
    ? (u = t[7])
    : ((u = (0, R.jsx)(`div`, {
        className: `flex items-center gap-3`,
        children: r,
      })),
      (t[6] = r),
      (t[7] = u));
  let d;
  t[8] !== l || t[9] !== u
    ? ((d = (0, R.jsxs)(`div`, {
        className: `flex items-center justify-between text-base leading-5`,
        children: [l, u],
      })),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d))
    : (d = t[10]);
  let f;
  return (
    t[11] !== n || t[12] !== d
      ? ((f = (0, R.jsxs)(`section`, {
          className: `group/profile-section flex flex-col gap-4`,
          children: [d, n],
        })),
        (t[11] = n),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function k(e) {
  let t = (0, I.c)(128),
    {
      emptyInvocations: n,
      formatNumber: r,
      formatPercent: i,
      formatFastModeUsage: a,
      formatRuns: o,
      insights: s,
      layout: c,
      loadingInvocations: l,
      messages: u,
      onInvocationClick: d,
      renderFeatureValue: f,
      renderInvocationIcon: p,
      renderInvocationTooltip: m,
      renderReasoningEffort: h,
      renderSection: g,
      secondaryTextClassName: _,
      showInsights: v,
      showPlugins: y,
      textSizeClassName: b,
    } = e,
    x = a === void 0 ? i : a,
    C = c === void 0 ? `columns` : c,
    w = _ === void 0 ? `text-token-text-secondary` : _,
    T = v === void 0 || v,
    E = y === void 0 || y,
    D = b === void 0 ? `text-base` : b,
    O;
  t[0] === g ? (O = t[1]) : ((O = g ?? A), (t[0] = g), (t[1] = O));
  let k = O,
    M,
    P,
    F,
    L,
    z,
    B,
    V,
    H;
  if (
    t[2] !== n ||
    t[3] !== x ||
    t[4] !== r ||
    t[5] !== i ||
    t[6] !== o ||
    t[7] !== s.fastModePercent ||
    t[8] !== s.invocations ||
    t[9] !== s.reasoningEffort ||
    t[10] !== s.reasoningEffortPercent ||
    t[11] !== s.skillsExplored ||
    t[12] !== s.totalSkillsUsed ||
    t[13] !== s.totalThreads ||
    t[14] !== C ||
    t[15] !== l ||
    t[16] !== u.ariaLabel ||
    t[17] !== u.fastModeLabel ||
    t[18] !== u.fastModeTooltip ||
    t[19] !== u.insightsTitle ||
    t[20] !== u.mostUsedReasoningLabel ||
    t[21] !== u.mostUsedReasoningTooltip ||
    t[22] !== u.none ||
    t[23] !== u.notUsed ||
    t[24] !== u.pluginsTitle ||
    t[25] !== u.skillsExploredLabel ||
    t[26] !== u.skillsExploredTooltip ||
    t[27] !== u.totalSkillsUsedLabel ||
    t[28] !== u.totalSkillsUsedTooltip ||
    t[29] !== u.totalThreadsLabel ||
    t[30] !== u.totalThreadsTooltip ||
    t[31] !== d ||
    t[32] !== f ||
    t[33] !== p ||
    t[34] !== m ||
    t[35] !== h ||
    t[36] !== g ||
    t[37] !== k ||
    t[38] !== w ||
    t[39] !== T ||
    t[40] !== E ||
    t[41] !== D
  ) {
    let e = s.invocations
        ?.filter(N)
        .filter((e) => C === `columns` || e.type === `plugin`)
        .slice(0, C === `stacked` ? 10 : void 0),
      a = s.fastModePercent,
      c = s.reasoningEffort,
      _ = s.reasoningEffortPercent,
      v = a != null && a !== 0,
      y = c != null && _ != null && _ !== 0,
      b = s.totalSkillsUsed != null && s.totalSkillsUsed !== 0,
      O = g == null ? `gap-10` : ``;
    ((F = u.ariaLabel),
      (L = !T && !(E && e != null)),
      (z = `grid grid-cols-1 ${C === `columns` ? `gap-8 sm:grid-cols-2 sm:gap-10` : O} ${D}`));
    let A = `font-medium text-token-text-primary ${C === `stacked` ? `text-base leading-6` : `leading-5 ${D}`}`,
      I;
    t[50] !== u.insightsTitle || t[51] !== A
      ? ((I = (0, R.jsx)(`h2`, { className: A, children: u.insightsTitle })),
        (t[50] = u.insightsTitle),
        (t[51] = A),
        (t[52] = I))
      : (I = t[52]);
    let U;
    t[53] !== a ||
    t[54] !== x ||
    t[55] !== v ||
    t[56] !== u.fastModeLabel ||
    t[57] !== u.fastModeTooltip ||
    t[58] !== u.notUsed ||
    t[59] !== f ||
    t[60] !== w ||
    t[61] !== D
      ? ((U =
          a === void 0
            ? null
            : (0, R.jsx)(j, {
                isEmpty: !v,
                label: u.fastModeLabel,
                secondaryTextClassName: w,
                textSizeClassName: D,
                value: f({
                  children: a != null && a !== 0 ? x(a) : u.notUsed,
                  tooltip: u.fastModeTooltip,
                }),
              })),
        (t[53] = a),
        (t[54] = x),
        (t[55] = v),
        (t[56] = u.fastModeLabel),
        (t[57] = u.fastModeTooltip),
        (t[58] = u.notUsed),
        (t[59] = f),
        (t[60] = w),
        (t[61] = D),
        (t[62] = U))
      : (U = t[62]);
    let W;
    t[63] !== i ||
    t[64] !== y ||
    t[65] !== u.mostUsedReasoningLabel ||
    t[66] !== u.mostUsedReasoningTooltip ||
    t[67] !== u.notUsed ||
    t[68] !== c ||
    t[69] !== _ ||
    t[70] !== f ||
    t[71] !== h ||
    t[72] !== w ||
    t[73] !== D
      ? ((W =
          c !== void 0 && _ !== void 0
            ? (0, R.jsx)(j, {
                isEmpty: !y,
                label: u.mostUsedReasoningLabel,
                secondaryTextClassName: w,
                textSizeClassName: D,
                value: f({
                  children: y
                    ? (0, R.jsxs)(R.Fragment, { children: [h(c), ` · `, i(_)] })
                    : u.notUsed,
                  tooltip: u.mostUsedReasoningTooltip,
                }),
              })
            : null),
        (t[63] = i),
        (t[64] = y),
        (t[65] = u.mostUsedReasoningLabel),
        (t[66] = u.mostUsedReasoningTooltip),
        (t[67] = u.notUsed),
        (t[68] = c),
        (t[69] = _),
        (t[70] = f),
        (t[71] = h),
        (t[72] = w),
        (t[73] = D),
        (t[74] = W))
      : (W = t[74]);
    let G;
    t[75] !== r ||
    t[76] !== s.skillsExplored ||
    t[77] !== u.none ||
    t[78] !== u.skillsExploredLabel ||
    t[79] !== u.skillsExploredTooltip ||
    t[80] !== f ||
    t[81] !== w ||
    t[82] !== D
      ? ((G =
          s.skillsExplored == null
            ? null
            : (0, R.jsx)(j, {
                isEmpty: s.skillsExplored === 0,
                label: u.skillsExploredLabel,
                secondaryTextClassName: w,
                textSizeClassName: D,
                value: f({
                  children:
                    s.skillsExplored === 0 ? u.none : r(s.skillsExplored),
                  tooltip: u.skillsExploredTooltip,
                }),
              })),
        (t[75] = r),
        (t[76] = s.skillsExplored),
        (t[77] = u.none),
        (t[78] = u.skillsExploredLabel),
        (t[79] = u.skillsExploredTooltip),
        (t[80] = f),
        (t[81] = w),
        (t[82] = D),
        (t[83] = G))
      : (G = t[83]);
    let ee;
    t[84] !== r ||
    t[85] !== b ||
    t[86] !== s.totalSkillsUsed ||
    t[87] !== u.none ||
    t[88] !== u.totalSkillsUsedLabel ||
    t[89] !== u.totalSkillsUsedTooltip ||
    t[90] !== f ||
    t[91] !== w ||
    t[92] !== D
      ? ((ee =
          s.totalSkillsUsed == null
            ? null
            : (0, R.jsx)(j, {
                isEmpty: !b,
                label: u.totalSkillsUsedLabel,
                secondaryTextClassName: w,
                textSizeClassName: D,
                value: f({
                  children: b ? r(s.totalSkillsUsed) : u.none,
                  tooltip: u.totalSkillsUsedTooltip,
                }),
              })),
        (t[84] = r),
        (t[85] = b),
        (t[86] = s.totalSkillsUsed),
        (t[87] = u.none),
        (t[88] = u.totalSkillsUsedLabel),
        (t[89] = u.totalSkillsUsedTooltip),
        (t[90] = f),
        (t[91] = w),
        (t[92] = D),
        (t[93] = ee))
      : (ee = t[93]);
    let te;
    t[94] !== r ||
    t[95] !== s.totalThreads ||
    t[96] !== C ||
    t[97] !== u.none ||
    t[98] !== u.totalThreadsLabel ||
    t[99] !== u.totalThreadsTooltip ||
    t[100] !== f ||
    t[101] !== w ||
    t[102] !== D
      ? ((te =
          C === `columns` && s.totalThreads != null
            ? (0, R.jsx)(j, {
                isEmpty: s.totalThreads === 0,
                label: u.totalThreadsLabel,
                secondaryTextClassName: w,
                textSizeClassName: D,
                value: f({
                  children: s.totalThreads === 0 ? u.none : r(s.totalThreads),
                  tooltip: u.totalThreadsTooltip,
                }),
              })
            : null),
        (t[94] = r),
        (t[95] = s.totalThreads),
        (t[96] = C),
        (t[97] = u.none),
        (t[98] = u.totalThreadsLabel),
        (t[99] = u.totalThreadsTooltip),
        (t[100] = f),
        (t[101] = w),
        (t[102] = D),
        (t[103] = te))
      : (te = t[103]);
    let ne;
    t[104] !== U ||
    t[105] !== W ||
    t[106] !== G ||
    t[107] !== ee ||
    t[108] !== te
      ? ((ne = (0, R.jsxs)(`dl`, {
          className: `flex flex-col gap-2`,
          children: [U, W, G, ee, te],
        })),
        (t[104] = U),
        (t[105] = W),
        (t[106] = G),
        (t[107] = ee),
        (t[108] = te),
        (t[109] = ne))
      : (ne = t[109]);
    let K;
    (t[110] !== I || t[111] !== ne
      ? ((K = (0, R.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-4`,
          children: [I, ne],
        })),
        (t[110] = I),
        (t[111] = ne),
        (t[112] = K))
      : (K = t[112]),
      t[113] !== k || t[114] !== T || t[115] !== K
        ? ((B = k({ visible: T, children: K })),
          (t[113] = k),
          (t[114] = T),
          (t[115] = K),
          (t[116] = B))
        : (B = t[116]),
      (P = k),
      (V = E && e != null),
      (H = C === `stacked` ? `order-first` : void 0),
      (M =
        e != null &&
        (0, R.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-4 ${C === `stacked` ? `order-first` : ``}`,
          children: [
            (0, R.jsx)(`h2`, {
              className: `font-medium text-token-text-primary ${C === `stacked` ? `text-base leading-6` : `leading-5 ${D}`}`,
              children: u.pluginsTitle,
            }),
            l ??
              (e.length === 0
                ? (0, R.jsx)(`div`, {
                    className: `flex flex-1 flex-col items-center justify-center gap-1 rounded-xl border border-token-border-light leading-5 text-token-text-tertiary ${C === `stacked` ? `px-4 py-6` : ``} ${D}`,
                    children: n,
                  })
                : (0, R.jsx)(`ul`, {
                    className:
                      C === `stacked`
                        ? `flex flex-wrap gap-x-4 gap-y-8 pb-6`
                        : `flex flex-col gap-2`,
                    children: e.map((e) => {
                      let t =
                        e.type === `plugin`
                          ? e.plugin_name?.trim()
                          : e.skill_name?.trim();
                      if (!t) return null;
                      let n = (e.type === `skill` && t.split(`:`).pop()) || t,
                        r = (0, R.jsx)(d ? `button` : `span`, {
                          type: d ? `button` : void 0,
                          onClick: d ? (t) => d(e, t.currentTarget) : void 0,
                          "aria-label": C === `stacked` ? n : void 0,
                          role: C === `stacked` && !d ? `img` : void 0,
                          tabIndex: C === `stacked` ? 0 : void 0,
                          className:
                            (C === `stacked`
                              ? `group/plugin flex size-14 shrink-0 outline-none`
                              : `flex size-6 shrink-0 items-center justify-center rounded-lg border border-token-border-light ${S.surface}`) +
                            (d ? ` cursor-interaction` : ``),
                          children: (0, R.jsx)(`span`, {
                            className:
                              C === `stacked`
                                ? `flex size-full items-center justify-center rounded-2xl border border-token-border-default ${S.surface} transition-transform duration-basic ease-out group-focus-visible/plugin:ring-2 group-focus-visible/plugin:ring-ring motion-safe:group-hover/plugin:-translate-y-1.5 motion-safe:group-focus-visible/plugin:-translate-y-1.5 motion-reduce:transition-none`
                                : `contents`,
                            children: p({ invocation: e, name: t }),
                          }),
                        });
                      return (0, R.jsxs)(
                        `li`,
                        {
                          className:
                            C === `stacked`
                              ? `flex items-start`
                              : `flex h-6 min-w-0 items-center justify-between gap-3`,
                          title: C === `stacked` && m == null ? n : void 0,
                          children: [
                            (0, R.jsxs)(`div`, {
                              className: `flex min-w-0 items-center gap-1.5`,
                              children: [
                                C === `stacked` && m != null
                                  ? m({ children: r, name: n })
                                  : r,
                                C === `columns`
                                  ? (0, R.jsxs)(`span`, {
                                      className: `min-w-0 truncate leading-5 text-token-text-primary ${D}`,
                                      children: [
                                        e.type === `plugin` ? `@` : `$`,
                                        n,
                                      ],
                                    })
                                  : null,
                              ],
                            }),
                            C === `columns`
                              ? (0, R.jsx)(`span`, {
                                  className: `shrink-0 leading-5 tabular-nums ${w} ${D}`,
                                  children: o(e.usage_count),
                                })
                              : null,
                          ],
                        },
                        `${e.type}:${e.plugin_id ?? e.plugin_name ?? ``}:${e.skill_id ?? e.skill_name ?? ``}`,
                      );
                    }),
                  })),
          ],
        })),
      (t[2] = n),
      (t[3] = x),
      (t[4] = r),
      (t[5] = i),
      (t[6] = o),
      (t[7] = s.fastModePercent),
      (t[8] = s.invocations),
      (t[9] = s.reasoningEffort),
      (t[10] = s.reasoningEffortPercent),
      (t[11] = s.skillsExplored),
      (t[12] = s.totalSkillsUsed),
      (t[13] = s.totalThreads),
      (t[14] = C),
      (t[15] = l),
      (t[16] = u.ariaLabel),
      (t[17] = u.fastModeLabel),
      (t[18] = u.fastModeTooltip),
      (t[19] = u.insightsTitle),
      (t[20] = u.mostUsedReasoningLabel),
      (t[21] = u.mostUsedReasoningTooltip),
      (t[22] = u.none),
      (t[23] = u.notUsed),
      (t[24] = u.pluginsTitle),
      (t[25] = u.skillsExploredLabel),
      (t[26] = u.skillsExploredTooltip),
      (t[27] = u.totalSkillsUsedLabel),
      (t[28] = u.totalSkillsUsedTooltip),
      (t[29] = u.totalThreadsLabel),
      (t[30] = u.totalThreadsTooltip),
      (t[31] = d),
      (t[32] = f),
      (t[33] = p),
      (t[34] = m),
      (t[35] = h),
      (t[36] = g),
      (t[37] = k),
      (t[38] = w),
      (t[39] = T),
      (t[40] = E),
      (t[41] = D),
      (t[42] = M),
      (t[43] = P),
      (t[44] = F),
      (t[45] = L),
      (t[46] = z),
      (t[47] = B),
      (t[48] = V),
      (t[49] = H));
  } else
    ((M = t[42]),
      (P = t[43]),
      (F = t[44]),
      (L = t[45]),
      (z = t[46]),
      (B = t[47]),
      (V = t[48]),
      (H = t[49]));
  let U;
  t[117] !== M || t[118] !== P || t[119] !== V || t[120] !== H
    ? ((U = P({ visible: V, className: H, children: M })),
      (t[117] = M),
      (t[118] = P),
      (t[119] = V),
      (t[120] = H),
      (t[121] = U))
    : (U = t[121]);
  let W;
  return (
    t[122] !== F || t[123] !== L || t[124] !== z || t[125] !== B || t[126] !== U
      ? ((W = (0, R.jsxs)(`section`, {
          "aria-label": F,
          "aria-hidden": L,
          className: z,
          children: [B, U],
        })),
        (t[122] = F),
        (t[123] = L),
        (t[124] = z),
        (t[125] = B),
        (t[126] = U),
        (t[127] = W))
      : (W = t[127]),
    W
  );
}
function A(e) {
  let { children: t, visible: n } = e;
  return n ? t : null;
}
function j(e) {
  let t = (0, I.c)(10),
    {
      isEmpty: n,
      label: r,
      secondaryTextClassName: i,
      textSizeClassName: a,
      value: o,
    } = e,
    s = `flex h-6 min-w-0 items-center justify-between gap-3 leading-5 ${a}`,
    c = `${i} min-w-0 truncate`,
    l;
  t[0] !== r || t[1] !== c
    ? ((l = (0, R.jsx)(`dt`, { className: c, children: r })),
      (t[0] = r),
      (t[1] = c),
      (t[2] = l))
    : (l = t[2]);
  let u = `shrink-0 tabular-nums ${n ? `text-token-text-tertiary` : `text-token-text-primary`}`,
    d;
  t[3] !== u || t[4] !== o
    ? ((d = (0, R.jsx)(`dd`, { className: u, children: o })),
      (t[3] = u),
      (t[4] = o),
      (t[5] = d))
    : (d = t[5]);
  let f;
  return (
    t[6] !== s || t[7] !== l || t[8] !== d
      ? ((f = (0, R.jsxs)(`div`, { className: s, children: [l, d] })),
        (t[6] = s),
        (t[7] = l),
        (t[8] = d),
        (t[9] = f))
      : (f = t[9]),
    f
  );
}
function M(e) {
  let t = (0, I.c)(2),
    { level: n, variant: r } = e,
    i = r === void 0 ? `default` : r,
    a = z[n];
  i === `barHovered`
    ? (a = `bg-[var(--color-chart-sequential-4)]`)
    : i === `emptyBarHovered` &&
      (a = `bg-[color-mix(in_srgb,var(--profile-usage-level-4)_14%,var(--profile-usage-level-0))]`);
  let o = `pointer-events-none size-full rounded-[4px] ${S.cell} ${a}`,
    s;
  return (
    t[0] === o
      ? (s = t[1])
      : ((s = (0, R.jsx)(`div`, { className: o })), (t[0] = o), (t[1] = s)),
    s
  );
}
function N(e) {
  return (
    e.usage_count != null &&
    (e.type === `plugin` ? !!e.plugin_name?.trim() : !!e.skill_name?.trim())
  );
}
function P(e) {
  let t = (0, I.c)(15),
    {
      dailyChats: n,
      dailyUsage: r,
      intl: i,
      metric: a,
      preAggregated: l,
      renderTooltip: d,
      todayIso: f,
      tooltipLayout: m,
      view: _,
    } = e,
    v = a === void 0 ? `tokens` : a,
    y = l !== void 0 && l,
    b = m === void 0 ? `inline` : m,
    x = {
      dailyUsage: r,
      todayIso: f,
      aggregation: y && _ === `cumulative` ? `last` : `sum`,
    },
    C = h({
      ...x,
      preAggregated: y,
      dailyChats: v === `activity` ? n : void 0,
      view: _,
    }),
    w;
  t[0] === f ? (w = t[1]) : ((w = o(f)), (t[0] = f), (t[1] = w));
  let T = w,
    E = _ === `daily` ? g : y || _ === `weekly` ? c : u,
    D = E(x),
    O = v === `activity` && n != null ? E({ ...x, dailyUsage: n }) : void 0,
    k = y && _ === `weekly` ? new Map(r.map(F)) : void 0,
    [A, j] = (0, L.useState)(null),
    N;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (e, t) => {
        j((n) => (t ? e : n === e ? null : n));
      }),
      (t[2] = N))
    : (N = t[2]);
  let P = N,
    z = (e, t, n) => {
      let r = {
          date: i.formatDate(new Date(`${k?.get(n) ?? n}T00:00:00.000Z`), {
            day: `numeric`,
            month: `short`,
            timeZone: `UTC`,
            year:
              _ !== `daily` || n.slice(0, 4) !== f.slice(0, 4)
                ? `numeric`
                : void 0,
          }),
          tokens: i.formatNumber(D[t] ?? 0, {
            notation: `compact`,
            maximumFractionDigits: 1,
          }),
        },
        a =
          b === `stacked`
            ? i.formatMessage(
                {
                  id: `chatgpt.profile.usage.tooltip.summary_multiline`,
                  defaultMessage: `{view, select, daily {{date}} weekly {Week of {date}} other {Through week of {date}}}{lineBreak}{metric, select, activity {{chats, plural, one {# chat} other {# chats}}{lineBreak}{tokens} tokens} chats {{chats, plural, one {# chat} other {# chats}}} other {{tokens} tokens}}`,
                  description: `Small popup describing a day or week in a ChatGPT profile's activity chart. Show the date or period first, then each count on its own line. For example, combined activity reads 'May 13', then '12 chats', then '4K tokens' on three separate lines. The lineBreak placeholder starts a new line; preserve it between the date and counts and between counts. The metric selector chooses what to show: activity includes both counts, chats includes only the chat count, and other includes only tokens. The UI calls individual messages sent by the user 'chats'; the chats placeholder supplies this count, not the number of entire conversations. Tokens are small pieces of text processed by the AI, not money or credits. The date and tokens placeholders are already formatted for the reader's language; for example, 4K means 4,000. Dates use UTC (the worldwide time reference), not the reader's local time zone. The view selector chooses the period: daily shows the date alone; weekly means the week starting on that date; other means the running total from the start of the chart through the selected week, including earlier weeks. The plural expression chooses the appropriate form of 'chat'; # inserts the number of chats. Preserve placeholders and selector names; translate the wording and use the plural forms appropriate for your language. Keep chats and tokens separate; never add them together.`,
                },
                {
                  ...r,
                  lineBreak: `
`,
                  chats: v === `chats` ? (D[t] ?? 0) : (O?.[t] ?? 0),
                  metric: v,
                  view: _,
                },
              )
            : v === `activity`
              ? i.formatMessage(
                  {
                    id: `chatgpt.profile.usage.tooltip.activity`,
                    defaultMessage: `{view, select, daily {{chats, plural, one {# chat} other {# chats}} · {tokens} tokens on {date}} weekly {{chats, plural, one {# chat} other {# chats}} · {tokens} tokens on week of {date}} other {{chats, plural, one {# chat} other {# chats}} · {tokens} tokens through week of {date}}}`,
                    description: `Tooltip for the unified profile activity chart, showing separate chat and token counts. chats is a nonnegative chat count, tokens is a localized compact token count, and date is a localized UTC date. view selects daily totals, weekly totals, or running totals from the start of the chart through that week.`,
                  },
                  { ...r, chats: O?.[t] ?? 0, view: _ },
                )
              : v === `chats`
                ? i.formatMessage(
                    {
                      id: `chatgpt.profile.usage.tooltip.chats`,
                      defaultMessage: `{view, select, daily {{count, plural, one {# chat} other {# chats}} on {date}} weekly {{count, plural, one {# chat} other {# chats}} on week of {date}} other {{count, plural, one {# chat} other {# chats}} through week of {date}}}`,
                      description: `Tooltip for the profile chat activity chart. count is the nonnegative number of chats, date is a localized UTC date, and view selects daily, weekly, or cumulative totals.`,
                    },
                    { count: D[t] ?? 0, date: r.date, view: _ },
                  )
                : _ === `daily`
                  ? i.formatMessage(
                      {
                        id: `chatgpt.profile.usage.tooltip.daily`,
                        defaultMessage: `{tokens} tokens on {date}`,
                        description: `Short tooltip and accessible label for a day in the user's profile Codex token-activity grid. Shown when hovering over a day, including days with no usage. {tokens} is a localized compact token count, possibly zero; {date} is the localized UTC calendar date, including the year for dates outside the current year.`,
                      },
                      r,
                    )
                  : _ === `weekly`
                    ? i.formatMessage(
                        {
                          id: `chatgpt.profile.usage.tooltip.weekly`,
                          defaultMessage: `{tokens} tokens on week of {date}`,
                          description: `Short tooltip and accessible label for a column in the user's profile weekly Codex token-activity chart. {tokens} is the localized compact token total for that week, possibly zero; {date} is the localized UTC date and year of the week's first day.`,
                        },
                        r,
                      )
                    : i.formatMessage(
                        {
                          id: `chatgpt.profile.usage.tooltip.cumulative`,
                          defaultMessage: `{tokens} tokens through week of {date}`,
                          description: `Short tooltip and accessible label for a column in the user's profile cumulative Codex token-activity chart. {tokens} is the localized compact running token total from the start of the chart through that week, possibly zero; {date} is the localized UTC date and year of the week's first day. This is a cumulative total, not the total for only that week.`,
                        },
                        r,
                      );
      return d({
        activity:
          v === `activity` && b === `stacked`
            ? { ...r, turns: O?.[t] ?? 0, view: _ }
            : void 0,
        children: e,
        label: a,
        open: A === `${_}:${t}`,
        onOpenChange: (e) => P(`${_}:${t}`, e),
      });
    },
    B;
  t[3] !== i || t[4] !== v
    ? ((B =
        v === `activity`
          ? i.formatMessage({
              id: `chatgpt.profile.usage.chart.activity.aria_label`,
              defaultMessage: `Activity`,
              description: `Accessible label for the unified profile chart showing chat and token activity. Daily and weekly views use the stronger of the independently scaled chat and token levels; cumulative accumulates unified weekly activity.`,
            })
          : v === `chats`
            ? i.formatMessage({
                id: `chatgpt.profile.usage.chart.chats.aria_label`,
                defaultMessage: `Chat activity`,
                description: `Accessible label for the profile chart showing daily, weekly, or cumulative chat counts.`,
              })
            : i.formatMessage({
                id: `chatgpt.profile.usage.chart.aria_label`,
                defaultMessage: `Codex token activity`,
                description: `Accessible label for the colored grid displaying the current user's daily, weekly, or cumulative Codex token activity on their profile page.`,
              })),
      (t[3] = i),
      (t[4] = v),
      (t[5] = B))
    : (B = t[5]);
  let U = `repeat(${T}, minmax(1px, 1fr))`,
    W;
  t[6] === U
    ? (W = t[7])
    : ((W = { gridTemplateColumns: U }), (t[6] = U), (t[7] = W));
  let G;
  if (t[8] !== i || t[9] !== f) {
    let e;
    (t[11] === i
      ? (e = t[12])
      : ((e = (e) =>
          (0, R.jsx)(
            `span`,
            {
              children: i.formatDate(new Date(e), {
                month: `short`,
                timeZone: `UTC`,
              }),
            },
            e,
          )),
        (t[11] = i),
        (t[12] = e)),
      (G = s(f).map(e)),
      (t[8] = i),
      (t[9] = f),
      (t[10] = G));
  } else G = t[10];
  let ee;
  return (
    t[13] === G
      ? (ee = t[14])
      : ((ee = (0, R.jsx)(`div`, {
          className: `flex items-center justify-between text-xs leading-4 text-token-text-tertiary`,
          children: G,
        })),
        (t[13] = G),
        (t[14] = ee)),
    (0, R.jsxs)(`div`, {
      className: `flex flex-col gap-2`,
      role: `img`,
      "aria-label": B,
      style: _ === `daily` ? V : H,
      children: [
        (0, R.jsxs)(`div`, {
          className: `relative`,
          children: [
            (0, R.jsx)(`div`, {
              className: `grid grid-flow-col grid-rows-[repeat(7,minmax(1px,1fr))] gap-[3px]`,
              style: W,
              children: C.map((e, t) => {
                let n = p(t, f);
                if (_ === `daily` && n > f) return null;
                let r = Math.floor(t / 7),
                  i = _ !== `daily`,
                  a = i && A === `${_}:${r}`,
                  o = `default`;
                i && e > 0
                  ? (o = a ? `barHovered` : `default`)
                  : a && (o = `emptyBarHovered`);
                let s = (0, R.jsx)(`div`, {
                  className: `aspect-square w-full`,
                  children: (0, R.jsx)(`div`, {
                    className: `size-full ${S.animatedCell}`,
                    style: { animationDelay: `${r * 8 + (t % 7) * 12}ms` },
                    children: (0, R.jsx)(M, { level: e, variant: o }),
                  }),
                });
                return (0, R.jsx)(
                  L.Fragment,
                  { children: _ === `daily` ? z(s, t, n) : s },
                  `${_}-${t}`,
                );
              }),
            }),
            _ === `daily`
              ? null
              : (0, R.jsx)(`div`, {
                  className: `pointer-events-none absolute inset-0 flex`,
                  children: D.map((e, t) =>
                    (0, R.jsx)(
                      L.Fragment,
                      {
                        children: z(
                          (0, R.jsx)(`div`, {
                            className: `pointer-events-auto h-full min-w-px flex-1`,
                          }),
                          t,
                          p(t * 7, f),
                        ),
                      },
                      `${_}:${t}`,
                    ),
                  ),
                }),
          ],
        }),
        ee,
      ],
    })
  );
}
function F(e) {
  return [m(e.date), e.date];
}
var I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    ((I = r()),
      (L = t()),
      d(),
      C(),
      (R = n()),
      (z = {
        0: `bg-[var(--profile-usage-level-0)]`,
        1: `bg-[var(--profile-usage-level-1)]`,
        2: `bg-[var(--profile-usage-level-2)]`,
        3: `bg-[var(--profile-usage-level-3)]`,
        4: `bg-[var(--profile-usage-level-4)]`,
      }),
      (B = `var(--color-token-border-light, var(--border-extra-light, var(--border-light)))`),
      (V = {
        "--profile-usage-level-0": `var(--color-chart-empty)`,
        "--profile-usage-level-1": `var(--color-chart-sequential-1)`,
        "--profile-usage-level-2": `var(--color-chart-sequential-2)`,
        "--profile-usage-level-3": `var(--color-chart-sequential-3)`,
        "--profile-usage-level-4": `var(--color-chart-sequential-4)`,
      }),
      (H = {
        "--profile-usage-level-0": B,
        "--profile-usage-level-4": `var(--color-chart-sequential-3)`,
      }));
  }))();
}
function W({
  activity: e,
  statsFallback: t,
  activityFallback: n,
  intl: r,
  isShowcaseLoading: a = !1,
  renderSection: o = ({ children: e, visible: t }) => (t ? e : null),
  renderStat: s = (e) => (0, q.jsx)(E, { ...e }),
  renderTooltip: c,
  showcase: l,
  showActivityGraph: u = !0,
  showUsageStatistics: d = !0,
  summary: f,
  todayIso: p,
}) {
  let [m, h] = (0, K.useState)(`daily`),
    g = e?.[m],
    _ = [
      {
        label: r.formatMessage({
          id: `profile.stats.lifetimeTokens`,
          defaultMessage: `Lifetime tokens`,
          description: `Label for lifetime token usage on the profile page`,
        }),
        value:
          f?.totalTextTokens == null
            ? `—`
            : r.formatNumber(f?.totalTextTokens, {
                notation: `compact`,
                maximumFractionDigits: 1,
              }),
      },
      {
        label: r.formatMessage({
          id: `chatgpt.profile.v2.stats.peak_tokens.label`,
          defaultMessage: `Peak tokens`,
          description: `Short profile statistic label for the highest number of tokens used in one day by a user of Codex or ChatGPT Work.`,
        }),
        value:
          f?.peakTokens == null
            ? `—`
            : r.formatNumber(f?.peakTokens, {
                notation: `compact`,
                maximumFractionDigits: 1,
              }),
      },
      ...(f?.longestTaskDurationMs == null
        ? []
        : [
            {
              label: r.formatMessage({
                id: `chatgpt.profile.v2.stats.longest_task.label`,
                defaultMessage: `Longest task`,
                description: `Short profile statistic label for the duration of the user's longest-running agent turn in Codex or ChatGPT Work.`,
              }),
              value: i(r, f.longestTaskDurationMs),
            },
          ]),
      {
        label: r.formatMessage({
          id: `profile.stats.longestStreak`,
          defaultMessage: `Longest streak`,
          description: `Label for longest usage streak on the profile page`,
        }),
        value:
          f?.longestStreakDays == null
            ? `—`
            : r.formatMessage(
                {
                  id: `chatgpt.profile.v2.stats.days.value`,
                  defaultMessage: `{days, plural, one {# day} other {# days}}`,
                  description: `Day count on the profile statistics row. The numeric placeholder days is a nonnegative integer.`,
                },
                { days: f?.longestStreakDays },
              ),
      },
      {
        label: r.formatMessage({
          id: `profile.stats.currentStreak`,
          defaultMessage: `Current streak`,
          description: `Label for current usage streak on the profile page`,
        }),
        value:
          f?.currentStreakDays == null
            ? `—`
            : r.formatMessage(
                {
                  id: `chatgpt.profile.v2.stats.days.value`,
                  defaultMessage: `{days, plural, one {# day} other {# days}}`,
                  description: `Day count on the profile statistics row. The numeric placeholder days is a nonnegative integer.`,
                },
                { days: f?.currentStreakDays },
              ),
      },
    ],
    v = _.length > 3 ? Math.ceil(_.length / 2) : _.length;
  return (0, q.jsxs)(q.Fragment, {
    children: [
      o({
        visible: d,
        children: (0, q.jsx)(T, {
          secondaryStats:
            f != null && _.length > v
              ? _.slice(v).map(({ label: e, value: t }, n) =>
                  (0, q.jsxs)(
                    K.Fragment,
                    {
                      children: [
                        n > 0 ? (0, q.jsx)(D, {}) : null,
                        s({ label: e, value: t, textSizeClassName: `text-sm` }),
                      ],
                    },
                    e,
                  ),
                )
              : null,
          children:
            f == null
              ? t
              : _.slice(0, v).map(({ label: e, value: t }, n) =>
                  (0, q.jsxs)(
                    K.Fragment,
                    {
                      children: [
                        n > 0 ? (0, q.jsx)(D, {}) : null,
                        s({ label: e, value: t, textSizeClassName: `text-sm` }),
                      ],
                    },
                    e,
                  ),
                ),
        }),
      }),
      o({ visible: !0, children: l }),
      o({
        visible: u && !a,
        children: (0, q.jsx)(O, {
          titleTextSizeClassName: `text-base leading-6`,
          title: r.formatMessage({
            id: `profile.tokenUsage.title`,
            defaultMessage: `Token activity`,
            description: `Heading above the token usage chart`,
          }),
          controls: [
            [
              `daily`,
              r.formatMessage({
                id: `chatgpt.profile.v2.activity.period.daily`,
                defaultMessage: `Daily`,
                description: `Profile activity chart button displaying individual days. Other options are Weekly and Cumulative.`,
              }),
            ],
            [
              `weekly`,
              r.formatMessage({
                id: `chatgpt.profile.v2.activity.period.weekly`,
                defaultMessage: `Weekly`,
                description: `Profile activity chart button displaying weekly totals. Other options are Daily and Cumulative.`,
              }),
            ],
            [
              `cumulative`,
              r.formatMessage({
                id: `chatgpt.profile.v2.activity.period.cumulative`,
                defaultMessage: `Cumulative`,
                description: `Profile token activity chart button displaying running token totals. Other options are Daily and Weekly.`,
              }),
            ],
          ].map(([e, t]) =>
            (0, q.jsx)(
              `button`,
              {
                type: `button`,
                "aria-pressed": m === e,
                className: `cursor-pointer rounded-sm text-sm select-none focus-visible:outline focus-visible:outline-2 ${m === e ? `text-token-text-primary` : `text-token-text-secondary`}`,
                onClick: () => h(e),
                children: t,
              },
              e,
            ),
          ),
          children:
            g == null
              ? n
              : (0, q.jsx)(P, {
                  preAggregated: !0,
                  dailyUsage: g.tokens,
                  intl: r,
                  renderTooltip: c,
                  todayIso: p,
                  tooltipLayout: `stacked`,
                  view: m,
                }),
        }),
      }),
    ],
  });
}
function G(e) {
  let t = (0, ne.c)(47),
    {
      intl: n,
      items: r,
      sitesFooter: i,
      skillsFooter: a,
      showSkills: o,
      empty: s,
      editAction: c,
      renderExpandButton: l,
    } = e,
    u = o === void 0 || o,
    [d, f] = (0, K.useState)(`all`),
    [p, m] = (0, K.useState)(!1),
    h = u ? d : `site`,
    g,
    _,
    v;
  if (
    t[0] !== h ||
    t[1] !== s ||
    t[2] !== p ||
    t[3] !== r ||
    t[4] !== i ||
    t[5] !== a
  ) {
    let e;
    (t[9] === h
      ? (e = t[10])
      : ((e = (e) => h === `all` || e.kind === h), (t[9] = h), (t[10] = e)),
      (v = r.filter(e)));
    let n;
    (t[11] !== h || t[12] !== i || t[13] !== a
      ? ((n =
          h === `site`
            ? i
            : h === `skill`
              ? a
              : i != null || a != null
                ? (0, q.jsxs)(q.Fragment, { children: [i, a] })
                : null),
        (t[11] = h),
        (t[12] = i),
        (t[13] = a),
        (t[14] = n))
      : (n = t[14]),
      (g = n),
      (_ =
        v.length > 0
          ? v.slice(0, p ? void 0 : 6).map(te)
          : g == null
            ? s
            : null),
      (t[0] = h),
      (t[1] = s),
      (t[2] = p),
      (t[3] = r),
      (t[4] = i),
      (t[5] = a),
      (t[6] = g),
      (t[7] = _),
      (t[8] = v));
  } else ((g = t[6]), (_ = t[7]), (v = t[8]));
  let y = _;
  if (r.length > 0 && v.length === 0 && g == null) {
    let e = h === `site` ? `status` : void 0,
      r;
    t[15] !== h || t[16] !== n
      ? ((r =
          h === `site`
            ? n.formatMessage({
                id: `profile.showcase.sites.empty`,
                defaultMessage: `No sites to showcase yet`,
                description: `Empty Sites filter when the profile only has pinned skills`,
              })
            : n.formatMessage({
                id: `chatgpt.profile.v2.showcase.skills.empty`,
                defaultMessage: `No skills to showcase yet`,
                description: `Empty-state text under the Skills filter on the user's profile Showcase. No published skills are available.`,
              })),
        (t[15] = h),
        (t[16] = n),
        (t[17] = r))
      : (r = t[17]);
    let i;
    (t[18] !== e || t[19] !== r
      ? ((i = (0, q.jsx)(`p`, {
          className: `col-span-full text-sm text-token-text-secondary`,
          role: e,
          children: r,
        })),
        (t[18] = e),
        (t[19] = r),
        (t[20] = i))
      : (i = t[20]),
      (y = i));
  }
  let b;
  t[21] === n
    ? (b = t[22])
    : ((b = n.formatMessage({
        id: `chatgpt.profile.v2.showcase.title`,
        defaultMessage: `Showcase`,
        description: `Heading above the signed-in user's featured creations on their profile.`,
      })),
      (t[21] = n),
      (t[22] = b));
  let x;
  t[23] !== c || t[24] !== n || t[25] !== u
    ? ((x =
        c != null &&
        (0, q.jsxs)(`span`, {
          className: `flex items-center gap-3 text-sm leading-5 text-token-text-tertiary opacity-0 group-focus-within/profile-section:opacity-100 group-hover/profile-section:opacity-100`,
          children: [
            c,
            u &&
              (0, q.jsx)(`span`, {
                "aria-hidden": !0,
                children: n.formatMessage({
                  id: `profile.showcase.edit.separator`,
                  defaultMessage: `·`,
                  description: `Decorative middle dot separating the inline Edit action from the Showcase filters on a profile.`,
                }),
              }),
          ],
        })),
      (t[23] = c),
      (t[24] = n),
      (t[25] = u),
      (t[26] = x))
    : (x = t[26]);
  let S;
  t[27] !== d || t[28] !== n || t[29] !== r.length || t[30] !== u
    ? ((S =
        u &&
        r.length > 0 &&
        (0, q.jsx)(q.Fragment, {
          children: [
            [
              `all`,
              n.formatMessage({
                id: `chatgpt.profile.v2.showcase.filter.all`,
                defaultMessage: `All`,
                description: `Profile Showcase filter showing both Sites and Skills. Short button label.`,
              }),
            ],
            [
              `site`,
              n.formatMessage({
                id: `chatgpt.profile.v2.showcase.filter.sites`,
                defaultMessage: `Sites`,
                description: `Profile Showcase filter showing websites created by the user. Sibling filters are All and Skills.`,
              }),
            ],
            [
              `skill`,
              n.formatMessage({
                id: `chatgpt.profile.v2.showcase.filter.skills`,
                defaultMessage: `Skills`,
                description: `Profile Showcase filter showing reusable agent skills created by the user. Sibling filters are All and Sites.`,
              }),
            ],
          ].map((e) => {
            let [t, n] = e;
            return (0, q.jsx)(
              `button`,
              {
                type: `button`,
                "aria-pressed": d === t,
                className: `cursor-pointer rounded-sm text-sm select-none focus-visible:outline focus-visible:outline-2 ${d === t ? `text-token-text-primary` : `text-token-text-secondary`}`,
                onClick: () => {
                  (f(t), m(!1));
                },
                children: n,
              },
              t,
            );
          }),
        })),
      (t[27] = d),
      (t[28] = n),
      (t[29] = r.length),
      (t[30] = u),
      (t[31] = S))
    : (S = t[31]);
  let C;
  t[32] !== x || t[33] !== S
    ? ((C = (0, q.jsxs)(q.Fragment, { children: [x, S] })),
      (t[32] = x),
      (t[33] = S),
      (t[34] = C))
    : (C = t[34]);
  let w;
  t[35] !== y || t[36] !== g
    ? ((w = (0, q.jsx)(`div`, {
        className: `@container`,
        children: (0, q.jsxs)(`div`, {
          className: `grid grid-cols-1 gap-4 @md:grid-cols-2 @2xl:grid-cols-3`,
          children: [y, g],
        }),
      })),
      (t[35] = y),
      (t[36] = g),
      (t[37] = w))
    : (w = t[37]);
  let T;
  t[38] !== p || t[39] !== l || t[40] !== v.length
    ? ((T =
        v.length > 6 &&
        (0, q.jsx)(`div`, {
          className: `flex justify-center`,
          children: l({ expanded: p, onClick: () => m(ee) }),
        })),
      (t[38] = p),
      (t[39] = l),
      (t[40] = v.length),
      (t[41] = T))
    : (T = t[41]);
  let E;
  return (
    t[42] !== b || t[43] !== C || t[44] !== w || t[45] !== T
      ? ((E = (0, q.jsxs)(O, {
          titleTextSizeClassName: `text-base leading-6`,
          title: b,
          controls: C,
          children: [w, T],
        })),
        (t[42] = b),
        (t[43] = C),
        (t[44] = w),
        (t[45] = T),
        (t[46] = E))
      : (E = t[46]),
    E
  );
}
function ee(e) {
  return !e;
}
function te(e) {
  return (0, q.jsx)(K.Fragment, { children: e.content }, e.id);
}
var ne, K, q;
function re() {
  return (re = e(() => {
    ((ne = r()), (K = t()), U(), (q = n()));
  }))();
}
var ie, ae, oe, se, ce;
function le() {
  return (le = e(() => {
    ((ie = `_page_1eppv_1`),
      (ae = `_content_1eppv_12`),
      (oe = `_bio_1eppv_24`),
      (se = `_showcaseEmptyState_1eppv_28`),
      (ce = { page: ie, content: ae, bio: oe, showcaseEmptyState: se }));
  }))();
}
function ue(e) {
  let t = (0, he.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, ge.jsx)(`div`, {
          className: ce.page,
          children: (0, ge.jsx)(`div`, { className: ce.content, children: n }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function de(e) {
  let t = (0, he.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, ge.jsx)(`div`, { className: `pt-10`, children: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function fe(e) {
  let t = (0, he.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, ge.jsx)(`span`, {
          className: `block text-start text-xs leading-4 font-normal whitespace-pre-line`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function pe(e) {
  let t = (0, he.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, ge.jsx)(`p`, {
          className: `${ce.bio} mt-6 w-full max-w-105 self-center text-center text-sm leading-5 wrap-anywhere whitespace-pre-wrap select-text`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function me(e) {
  let t = (0, he.c)(8),
    { artwork: n, children: r, editAction: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a =
        typeof n == `string`
          ? (0, ge.jsx)(`img`, {
              className: `h-24 w-32 object-contain`,
              alt: ``,
              src: n,
              draggable: !1,
            })
          : n),
      (t[0] = n),
      (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o = (0, ge.jsx)(`p`, {
        className: `text-sm`,
        role: `status`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = o));
  let s;
  return (
    t[4] !== i || t[5] !== a || t[6] !== o
      ? ((s = (0, ge.jsxs)(`div`, {
          className: `${ce.showcaseEmptyState} col-span-full flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-2xl px-6 py-10 text-center select-none`,
          children: [a, o, i],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
var he, ge;
function _e() {
  return (_e = e(() => {
    ((he = r()), le(), (ge = n()));
  }))();
}
var ve, ye, be, xe, Se, Ce, we, Te, Ee;
function De() {
  return (De = e(() => {
    ((ve = `_card_1pl6u_1`),
      (ye = `_site_1pl6u_19`),
      (be = `_skillHover_1pl6u_36`),
      (xe = `_skill_1pl6u_36`),
      (Se = `_preview_1pl6u_51`),
      (Ce = `_titleOverlay_1pl6u_52`),
      (we = `_titleBlur_1pl6u_58`),
      (Te = `_titleGradient_1pl6u_93`),
      (Ee = {
        card: ve,
        site: ye,
        skillHover: be,
        skill: xe,
        preview: Se,
        titleOverlay: Ce,
        titleBlur: we,
        titleGradient: Te,
      }));
  }))();
}
function Oe(e) {
  let t = (0, ke.c)(20),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({ ref: a, title: o, itemId: r, onClick: i, ...n } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s = `${Ee.card} ${n.kind === `site` ? Ee.site : Ee.skill}`,
    c;
  t[6] !== n.description ||
  t[7] !== n.icon ||
  t[8] !== n.kind ||
  t[9] !== n.preview ||
  t[10] !== o
    ? ((c =
        n.kind === `site`
          ? (0, Ae.jsxs)(Ae.Fragment, {
              children: [
                (0, Ae.jsx)(`div`, {
                  className: Ee.preview,
                  children: n.preview,
                }),
                (0, Ae.jsxs)(`div`, {
                  className: Ee.titleOverlay,
                  children: [
                    [0, 1, 2, 3].map((e) =>
                      (0, Ae.jsx)(
                        `div`,
                        {
                          "aria-hidden": !0,
                          className: Ee.titleBlur,
                          children: n.preview,
                        },
                        e,
                      ),
                    ),
                    (0, Ae.jsx)(`div`, {
                      className: Ee.titleGradient,
                      children: (0, Ae.jsx)(`div`, {
                        className: `truncate text-sm text-token-text-primary`,
                        children: o,
                      }),
                    }),
                  ],
                }),
              ],
            })
          : (0, Ae.jsxs)(Ae.Fragment, {
              children: [
                (0, Ae.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: Ee.skillHover,
                }),
                (0, Ae.jsxs)(`div`, {
                  className: `absolute inset-0 flex min-w-0 flex-col items-start gap-4 p-4`,
                  children: [
                    n.icon,
                    (0, Ae.jsxs)(`div`, {
                      className: `flex min-h-0 w-full flex-col gap-1.5 overflow-hidden`,
                      children: [
                        (0, Ae.jsx)(`div`, {
                          className: `shrink-0 truncate text-sm text-token-text-primary`,
                          children: o,
                        }),
                        (0, Ae.jsx)(`div`, {
                          className: `line-clamp-2 text-sm text-token-text-secondary`,
                          children: n.description,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })),
      (t[6] = n.description),
      (t[7] = n.icon),
      (t[8] = n.kind),
      (t[9] = n.preview),
      (t[10] = o),
      (t[11] = c))
    : (c = t[11]);
  let l;
  return (
    t[12] !== n.kind ||
    t[13] !== r ||
    t[14] !== i ||
    t[15] !== a ||
    t[16] !== s ||
    t[17] !== c ||
    t[18] !== o
      ? ((l = (0, Ae.jsx)(`button`, {
          ref: a,
          className: s,
          title: o,
          type: `button`,
          "data-showcase-card-kind": n.kind,
          "data-showcase-card-id": r,
          onClick: i,
          children: c,
        })),
        (t[12] = n.kind),
        (t[13] = r),
        (t[14] = i),
        (t[15] = a),
        (t[16] = s),
        (t[17] = c),
        (t[18] = o),
        (t[19] = l))
      : (l = t[19]),
    l
  );
}
var ke, Ae;
function je() {
  return (je = e(() => {
    ((ke = r()), De(), (Ae = n()));
  }))();
}
var Me, Ne;
function Pe() {
  return (Pe = e(() => {
    ((Me = `_preview_zjxgx_1`), (Ne = { preview: Me }));
  }))();
}
function Fe(e) {
  let t = (0, Ie.c)(11),
    {
      aspectRatio: n,
      screenshotSrc: r,
      thumbnail: i,
      variant: a,
      viewMode: o,
    } = e,
    s = n === void 0 ? `square` : n,
    c = a === void 0 ? `default` : a,
    l;
  t[0] === r
    ? (l = t[1])
    : ((l = { src: r, loaded: !1 }), (t[0] = r), (t[1] = l));
  let [u, d] = (0, Le.useState)(l);
  u.src !== r && d({ src: r, loaded: !1 });
  let f = !u.loaded && i,
    p;
  t[2] !== u.loaded || t[3] !== r
    ? ((p =
        r != null &&
        (0, Re.jsx)(
          `img`,
          {
            ref: (e) => {
              e?.complete &&
                e.naturalWidth > 0 &&
                !u.loaded &&
                d({ src: r, loaded: !0 });
            },
            alt: ``,
            loading: `lazy`,
            src: r,
            "data-loaded": u.loaded,
            onLoad: () => d({ src: r, loaded: !0 }),
            onError: () => d({ src: r, loaded: !1 }),
          },
          r,
        )),
      (t[2] = u.loaded),
      (t[3] = r),
      (t[4] = p))
    : (p = t[4]);
  let m;
  return (
    t[5] !== s || t[6] !== f || t[7] !== p || t[8] !== c || t[9] !== o
      ? ((m = (0, Re.jsxs)(`div`, {
          className: Ne.preview,
          "data-view": o,
          "data-aspect": s,
          "data-variant": c,
          children: [f, p],
        })),
        (t[5] = s),
        (t[6] = f),
        (t[7] = p),
        (t[8] = c),
        (t[9] = o),
        (t[10] = m))
      : (m = t[10]),
    m
  );
}
var Ie, Le, Re;
function ze() {
  return (ze = e(() => {
    ((Ie = r()), (Le = t()), Pe(), (Re = n()));
  }))();
}
var Be, Ve, He, Ue, We, Ge, Ke, qe;
function Je() {
  return (Je = e(() => {
    ((Be = `_content_7xbni_1`),
      (Ve = `_header_7xbni_13`),
      (He = `_title_7xbni_20`),
      (Ue = `_subtitle_7xbni_27`),
      (We = `_preview_7xbni_33`),
      (Ge = `_openButton_7xbni_47`),
      (Ke = `_actions_7xbni_53`),
      (qe = {
        content: Be,
        header: Ve,
        title: He,
        subtitle: Ue,
        preview: We,
        openButton: Ge,
        actions: Ke,
      }));
  }))();
}
function Ye(e) {
  let t = (0, Xe.c)(24),
    {
      title: n,
      subtitle: r,
      screenshotSrc: i,
      previewAlt: a,
      fallback: o,
      openButton: s,
      actions: c,
      status: l,
    } = e,
    [u, d] = (0, Ze.useState)(!1),
    f;
  t[0] === n
    ? (f = t[1])
    : ((f = (0, Qe.jsx)(`div`, { className: qe.title, children: n })),
      (t[0] = n),
      (t[1] = f));
  let p;
  t[2] === r
    ? (p = t[3])
    : ((p = (0, Qe.jsx)(`div`, { className: qe.subtitle, children: r })),
      (t[2] = r),
      (t[3] = p));
  let m;
  t[4] !== f || t[5] !== p
    ? ((m = (0, Qe.jsxs)(`header`, { className: qe.header, children: [f, p] })),
      (t[4] = f),
      (t[5] = p),
      (t[6] = m))
    : (m = t[6]);
  let h;
  t[7] !== o || t[8] !== u || t[9] !== a || t[10] !== i
    ? ((h =
        i != null && !u
          ? (0, Qe.jsx)(`img`, { alt: a, src: i, onError: () => d(!0) })
          : o),
      (t[7] = o),
      (t[8] = u),
      (t[9] = a),
      (t[10] = i),
      (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] === s
    ? (g = t[13])
    : ((g = s && (0, Qe.jsx)(`div`, { className: qe.openButton, children: s })),
      (t[12] = s),
      (t[13] = g));
  let _;
  t[14] !== h || t[15] !== g
    ? ((_ = (0, Qe.jsxs)(`div`, { className: qe.preview, children: [h, g] })),
      (t[14] = h),
      (t[15] = g),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  t[17] === c
    ? (v = t[18])
    : ((v = (0, Qe.jsx)(`footer`, { className: qe.actions, children: c })),
      (t[17] = c),
      (t[18] = v));
  let y;
  return (
    t[19] !== l || t[20] !== m || t[21] !== _ || t[22] !== v
      ? ((y = (0, Qe.jsxs)(`div`, {
          className: qe.content,
          children: [m, _, l, v],
        })),
        (t[19] = l),
        (t[20] = m),
        (t[21] = _),
        (t[22] = v),
        (t[23] = y))
      : (y = t[23]),
    y
  );
}
var Xe, Ze, Qe;
function $e() {
  return ($e = e(() => {
    ((Xe = r()), (Ze = t()), Je(), (Qe = n()));
  }))();
}
function et(e) {
  let t = (0, tt.c)(13),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ platform: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, nt.jsx)(`rect`, {
        width: `80`,
        height: `50`,
        fill: `var(--color-surface, var(--bg-primary))`,
      })),
      (t[3] = i))
    : (i = t[3]);
  let a;
  t[4] === n
    ? (a = t[5])
    : ((a =
        n === `mac`
          ? (0, nt.jsxs)(nt.Fragment, {
              children: [
                (0, nt.jsx)(`rect`, {
                  opacity: `0.7`,
                  x: `5`,
                  y: `5`,
                  width: `4`,
                  height: `4`,
                  rx: `2`,
                  fill: `#FF5F57`,
                }),
                (0, nt.jsx)(`rect`, {
                  opacity: `0.7`,
                  x: `11`,
                  y: `5`,
                  width: `4`,
                  height: `4`,
                  rx: `2`,
                  fill: `#FEBC2E`,
                }),
                (0, nt.jsx)(`rect`, {
                  opacity: `0.7`,
                  x: `17`,
                  y: `5`,
                  width: `4`,
                  height: `4`,
                  rx: `2`,
                  fill: `#28C840`,
                }),
              ],
            })
          : (0, nt.jsxs)(nt.Fragment, {
              children: [
                (0, nt.jsx)(`path`, {
                  d: `M57.5 7H60.5`,
                  stroke: `var(--color-border, var(--border-default))`,
                  strokeLinecap: `round`,
                }),
                (0, nt.jsx)(`rect`, {
                  x: `64`,
                  y: `7`,
                  width: `2`,
                  height: `2`,
                  rx: `0.5`,
                  fill: `var(--color-border, var(--border-default))`,
                }),
                (0, nt.jsx)(`path`, {
                  d: `M67.5 5C67.7761 5 68 5.22386 68 5.5V7.5C68 7.77614 67.7761 8 67.5 8H67V6H65V5.5C65 5.22386 65.2239 5 65.5 5H67.5Z`,
                  fill: `var(--color-border, var(--border-default))`,
                }),
                (0, nt.jsx)(`path`, {
                  d: `M74.1464 5.14645C74.3417 4.95118 74.6582 4.95118 74.8535 5.14645C75.0487 5.34171 75.0487 5.65822 74.8535 5.85348L73.707 6.99996L74.8535 8.14645C75.0487 8.34171 75.0487 8.65822 74.8535 8.85348C74.6582 9.04874 74.3417 9.04874 74.1464 8.85348L73 7.70699L71.8535 8.85348C71.6582 9.04874 71.3417 9.04874 71.1464 8.85348C70.9512 8.65822 70.9512 8.34171 71.1464 8.14645L72.2929 6.99996L71.1464 5.85348C70.9512 5.65822 70.9512 5.34171 71.1464 5.14645C71.3417 4.95118 71.6582 4.95118 71.8535 5.14645L73 6.29293L74.1464 5.14645Z`,
                  fill: `var(--color-border, var(--border-default))`,
                }),
              ],
            })),
      (t[4] = n),
      (t[5] = a));
  let o, s, c, l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, nt.jsx)(`path`, {
        d: `M46.6667 30.8485C46.6667 31.8526 45.8526 32.6667 44.8485 32.6667H41.8182C40.814 32.6667 40 31.8526 40 30.8485V26H44.8485C45.8526 26 46.6667 26.814 46.6667 27.8182V30.8485Z`,
        fill: `var(--color-text-info, light-dark(var(--blue-500), var(--blue-300)))`,
      })),
      (s = (0, nt.jsx)(`path`, {
        d: `M45.3333 19.3359C46.0697 19.3359 46.6667 19.9329 46.6667 20.6693V22.6693C46.6667 23.4057 46.0697 24.0026 45.3333 24.0026H43.3333C42.597 24.0026 42 23.4057 42 22.6693V20.6693C42 19.9329 42.597 19.3359 43.3333 19.3359H45.3333Z`,
        fill: `var(--color-text-info, light-dark(var(--blue-500), var(--blue-300)))`,
        fillOpacity: `0.78`,
      })),
      (c = (0, nt.jsx)(`path`, {
        d: `M36.6667 28C37.4031 28 38 28.597 38 29.3333V31.3333C38 32.0697 37.4031 32.6667 36.6667 32.6667H34.6667C33.9303 32.6667 33.3334 32.0697 33.3334 31.3333V29.3333C33.3334 28.597 33.9303 28 34.6667 28H36.6667Z`,
        fill: `var(--color-text-info, light-dark(var(--blue-500), var(--blue-300)))`,
        fillOpacity: `0.78`,
      })),
      (l = (0, nt.jsx)(`path`, {
        d: `M40 26.0026H35.1516C34.1474 26.0026 33.3334 25.1886 33.3334 24.1844V21.1541C33.3334 20.15 34.1474 19.3359 35.1516 19.3359H38.1819C39.186 19.3359 40 20.15 40 21.1541V26.0026Z`,
        fill: `var(--color-text-info, light-dark(var(--blue-500), var(--blue-300)))`,
      })),
      (t[6] = o),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l))
    : ((o = t[6]), (s = t[7]), (c = t[8]), (l = t[9]));
  let u;
  return (
    t[10] !== r || t[11] !== a
      ? ((u = (0, nt.jsxs)(`svg`, {
          width: `80`,
          height: `50`,
          viewBox: `0 0 80 50`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...r,
          children: [i, a, o, s, c, l],
        })),
        (t[10] = r),
        (t[11] = a),
        (t[12] = u))
      : (u = t[12]),
    u
  );
}
var tt, nt;
function rt() {
  return (rt = e(() => {
    ((tt = r()), (nt = n()));
  }))();
}
function it() {
  return (it = e(() => {
    (r(), t(), n());
  }))();
}
var at,
  ot,
  st,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  J;
function wt() {
  return (wt = e(() => {
    ((at = `_header_17ef4_1`),
      (ot = `_actions_17ef4_12`),
      (st = `_content_17ef4_18`),
      (ct = `_section_17ef4_28`),
      (lt = `_sectionTitle_17ef4_33`),
      (ut = `_sectionDescription_17ef4_44`),
      (dt = `_surface_17ef4_49`),
      (ft = `_photoShapes_17ef4_75`),
      (pt = `_photoShape_17ef4_75`),
      (mt = `_inlineInput_17ef4_111`),
      (ht = `_selectedIcon_17ef4_116`),
      (gt = `_option_17ef4_126`),
      (_t = `_options_17ef4_137`),
      (vt = `_quiet_17ef4_174`),
      (yt = `_bio_17ef4_191`),
      (bt = `_inlineField_17ef4_197`),
      (xt = `_inlineError_17ef4_205`),
      (St = `_inlineStatus_17ef4_213`),
      (Ct = `_inlineCount_17ef4_220`),
      (J = {
        header: at,
        actions: ot,
        content: st,
        section: ct,
        sectionTitle: lt,
        sectionDescription: ut,
        surface: dt,
        photoShapes: ft,
        photoShape: pt,
        inlineInput: mt,
        selectedIcon: ht,
        option: gt,
        options: _t,
        quiet: vt,
        bio: yt,
        inlineField: bt,
        inlineError: xt,
        inlineStatus: St,
        inlineCount: Ct,
      }));
  }))();
}
function Tt(e) {
  let t = (0, At.c)(10),
    { header: n, actions: r, children: i } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = (0, Mt.jsx)(`div`, {
        className: `${J.actions} no-drag`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = a));
  let o;
  t[2] !== n || t[3] !== a
    ? ((o = (0, Mt.jsxs)(`header`, {
        className: `${J.header} draggable`,
        children: [n, a],
      })),
      (t[2] = n),
      (t[3] = a),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] === i
    ? (s = t[6])
    : ((s = (0, Mt.jsx)(`div`, { className: J.content, children: i })),
      (t[5] = i),
      (t[6] = s));
  let c;
  return (
    t[7] !== o || t[8] !== s
      ? ((c = (0, Mt.jsxs)(Mt.Fragment, { children: [o, s] })),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function Et(e) {
  let t = (0, At.c)(10),
    { title: n, description: r, children: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = (0, Mt.jsx)(`h2`, { className: J.sectionTitle, children: n })),
      (t[0] = n),
      (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o =
        r != null &&
        (0, Mt.jsx)(`p`, { className: J.sectionDescription, children: r })),
      (t[2] = r),
      (t[3] = o));
  let s;
  t[4] === i
    ? (s = t[5])
    : ((s = (0, Mt.jsx)(`div`, { className: J.surface, children: i })),
      (t[4] = i),
      (t[5] = s));
  let c;
  return (
    t[6] !== a || t[7] !== o || t[8] !== s
      ? ((c = (0, Mt.jsxs)(`section`, {
          className: J.section,
          children: [a, o, s],
        })),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function Dt(e) {
  let t = (0, At.c)(7),
    {
      intl: n,
      disabled: r,
      selected: i,
      onChange: a,
      renderPhoto: o,
      selectedIcon: s,
    } = e,
    c;
  if (
    t[0] !== r ||
    t[1] !== n ||
    t[2] !== a ||
    t[3] !== o ||
    t[4] !== i ||
    t[5] !== s
  ) {
    let e = [
      {
        shape: `circle`,
        label: n.formatMessage({
          id: `profile.edit.shape.circle`,
          defaultMessage: `Circle photo shape`,
          description: `Accessible label for the circular profile photo shape`,
        }),
      },
      {
        shape: `blossom`,
        label: n.formatMessage({
          id: `profile.edit.shape.blossom`,
          defaultMessage: `Blossom photo shape`,
          description: `Accessible label for the flower-shaped profile photo`,
        }),
      },
      {
        shape: `square`,
        label: n.formatMessage({
          id: `profile.edit.shape.square`,
          defaultMessage: `Rounded square photo shape`,
          description: `Accessible label for the rounded square profile photo shape`,
        }),
      },
      {
        shape: `oval`,
        label: n.formatMessage({
          id: `profile.edit.shape.oval`,
          defaultMessage: `Oval photo shape`,
          description: `Accessible label for the oval profile photo shape`,
        }),
      },
      {
        shape: `scalloped`,
        label: n.formatMessage({
          id: `profile.edit.shape.scalloped`,
          defaultMessage: `Scalloped photo shape`,
          description: `Accessible label for the scalloped profile photo shape`,
        }),
      },
    ];
    ((c = (0, Mt.jsx)(`div`, {
      className: J.photoShapes,
      children: e.map((e) => {
        let { shape: t, label: n } = e;
        return (0, Mt.jsxs)(
          `button`,
          {
            type: `button`,
            className: `interactive-button ${J.photoShape}`,
            "aria-label": n,
            "aria-pressed": i === t,
            disabled: r,
            onClick: () => a(t),
            children: [
              o(t),
              i === t &&
                (0, Mt.jsx)(`span`, { className: J.selectedIcon, children: s }),
            ],
          },
          t,
        );
      }),
    })),
      (t[0] = r),
      (t[1] = n),
      (t[2] = a),
      (t[3] = o),
      (t[4] = i),
      (t[5] = s),
      (t[6] = c));
  } else c = t[6];
  return c;
}
function Ot(e) {
  let t = (0, At.c)(42),
    {
      intl: n,
      options: r,
      onChange: i,
      disabled: a,
      activityEnabled: o,
      isProfileShared: s,
      petPicker: c,
      renderToggle: l,
    } = e,
    u = (0, jt.useId)(),
    d;
  t[0] === n
    ? (d = t[1])
    : ((d = n.formatMessage({
        id: `profile.edit.showUsageStatistics`,
        defaultMessage: `Show usage statistics`,
        description: `Setting for displaying the summary statistics on the profile page`,
      })),
      (t[0] = n),
      (t[1] = d));
  let f;
  t[2] === d
    ? (f = t[3])
    : ((f = { key: `showUsageStatistics`, label: d }), (t[2] = d), (t[3] = f));
  let p;
  t[4] === n
    ? (p = t[5])
    : ((p = n.formatMessage({
        id: `profile.edit.showActivityGraph`,
        defaultMessage: `Show activity graph`,
        description: `Setting for displaying the activity graph on the profile page`,
      })),
      (t[4] = n),
      (t[5] = p));
  let m;
  t[6] === p
    ? (m = t[7])
    : ((m = { key: `showActivityGraph`, label: p }), (t[6] = p), (t[7] = m));
  let h;
  t[8] === n
    ? (h = t[9])
    : ((h = n.formatMessage({
        id: `profile.edit.showTopPlugins`,
        defaultMessage: `Show top plugins`,
        description: `Setting for displaying the most used plugins on the profile page`,
      })),
      (t[8] = n),
      (t[9] = h));
  let g;
  t[10] === h
    ? (g = t[11])
    : ((g = { key: `showTopPlugins`, label: h }), (t[10] = h), (t[11] = g));
  let _;
  t[12] === n
    ? (_ = t[13])
    : ((_ = n.formatMessage({
        id: `profile.edit.showInsights`,
        defaultMessage: `Show insights`,
        description: `Setting for displaying usage insights on the profile page`,
      })),
      (t[12] = n),
      (t[13] = _));
  let v;
  t[14] === _
    ? (v = t[15])
    : ((v = { key: `showInsights`, label: _ }), (t[14] = _), (t[15] = v));
  let y;
  t[16] !== f || t[17] !== m || t[18] !== g || t[19] !== v
    ? ((y = [f, m, g, v]),
      (t[16] = f),
      (t[17] = m),
      (t[18] = g),
      (t[19] = v),
      (t[20] = y))
    : (y = t[20]);
  let b = y,
    x;
  t[21] !== n || t[22] !== s
    ? ((x =
        s == null
          ? n.formatMessage({
              id: `profile.edit.displayOptions`,
              defaultMessage: `Display options`,
              description: `Heading for choosing which sections appear on the profile page`,
            })
          : n.formatMessage({
              id: `profile.edit.sharedDisplayOptions.title`,
              defaultMessage: `What others see`,
              description: `Heading in the profile editor for choosing which sections other people see on the shared profile. The owner can still see all available sections on their own profile. Applies to public personal profiles and profiles shared within a workspace.`,
            })),
      (t[21] = n),
      (t[22] = s),
      (t[23] = x))
    : (x = t[23]);
  let S;
  t[24] !== n || t[25] !== s
    ? ((S =
        s == null
          ? void 0
          : s
            ? n.formatMessage({
                id: `profile.edit.sharedDisplayOptions.description`,
                defaultMessage: `Choose which sections are visible to others`,
                description: `Help text below the What others see heading in the profile editor. These settings control the sections visible to other people viewing a public personal profile or a profile shared within a workspace; they do not hide sections from the owner.`,
              })
            : n.formatMessage({
                id: `profile.edit.sharedDisplayOptions.privateDescription`,
                defaultMessage: `Choose which sections are visible to others when you share your profile`,
                description: `Help text below the What others see heading for a private profile. The owner can configure these settings before making their personal profile public or sharing their workspace profile with workspace members. Changing these settings does not change profile visibility or hide sections from the owner.`,
              })),
      (t[24] = n),
      (t[25] = s),
      (t[26] = S))
    : (S = t[26]);
  let C;
  t[27] !== o ||
  t[28] !== a ||
  t[29] !== u ||
  t[30] !== i ||
  t[31] !== r ||
  t[32] !== l ||
  t[33] !== b
    ? ((C = b.map((e) => {
        let { key: t, label: n } = e;
        return (0, Mt.jsxs)(
          `div`,
          {
            className: J.option,
            children: [
              (0, Mt.jsx)(`label`, { htmlFor: `${u}-${t}`, children: n }),
              l({
                id: `${u}-${t}`,
                label: n,
                checked: r[t],
                disabled: a || (t === `showActivityGraph` && !o),
                onChange: (e) => i({ ...r, [t]: e }),
              }),
            ],
          },
          t,
        );
      })),
      (t[27] = o),
      (t[28] = a),
      (t[29] = u),
      (t[30] = i),
      (t[31] = r),
      (t[32] = l),
      (t[33] = b),
      (t[34] = C))
    : (C = t[34]);
  let w;
  t[35] !== c || t[36] !== C
    ? ((w = (0, Mt.jsxs)(`div`, { className: J.options, children: [c, C] })),
      (t[35] = c),
      (t[36] = C),
      (t[37] = w))
    : (w = t[37]);
  let T;
  return (
    t[38] !== x || t[39] !== S || t[40] !== w
      ? ((T = (0, Mt.jsx)(Et, { title: x, description: S, children: w })),
        (t[38] = x),
        (t[39] = S),
        (t[40] = w),
        (t[41] = T))
      : (T = t[41]),
    T
  );
}
function kt(e) {
  let t = (0, At.c)(13),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ quiet: r, ...n } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = r !== void 0 && r,
    a = `${J.inlineInput} ${i ? J.quiet : ``}`;
  if (n.multiline) {
    let e;
    if (t[3] !== n) {
      let { multiline: r, ...i } = n;
      ((e = i), (t[3] = n), (t[4] = e));
    } else e = t[4];
    let r = `${a} ${J.bio}`,
      i;
    return (
      t[5] !== e || t[6] !== r
        ? ((i = (0, Mt.jsx)(`textarea`, { ...e, rows: 1, className: r })),
          (t[5] = e),
          (t[6] = r),
          (t[7] = i))
        : (i = t[7]),
      i
    );
  }
  let o;
  if (t[8] !== n) {
    let { multiline: e, ...r } = n;
    ((o = r), (t[8] = n), (t[9] = o));
  } else o = t[9];
  let s;
  return (
    t[10] !== a || t[11] !== o
      ? ((s = (0, Mt.jsx)(`input`, { ...o, className: a })),
        (t[10] = a),
        (t[11] = o),
        (t[12] = s))
      : (s = t[12]),
    s
  );
}
var At, jt, Mt;
function Nt() {
  return (Nt = e(() => {
    ((At = r()), (jt = t()), wt(), (Mt = n()));
  }))();
}
var Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  Y;
function on() {
  return (on = e(() => {
    ((Pt = `_dialog_1vq9u_1`),
      (Ft = `_selection_1vq9u_11`),
      (It = `_header_1vq9u_17`),
      (Lt = `_title_1vq9u_22`),
      (Rt = `_description_1vq9u_29`),
      (zt = `_search_1vq9u_34`),
      (Bt = `_filters_1vq9u_70`),
      (Vt = `_list_1vq9u_82`),
      (Ht = `_row_1vq9u_92`),
      (Ut = `_rowAction_1vq9u_126`),
      (Wt = `_rowContent_1vq9u_135`),
      (Gt = `_preview_1vq9u_142`),
      (Kt = `_details_1vq9u_149`),
      (qt = `_itemTitle_1vq9u_157`),
      (Jt = `_subtitle_1vq9u_171`),
      (Yt = `_audience_1vq9u_184`),
      (Xt = `_controls_1vq9u_189`),
      (Zt = `_checkbox_1vq9u_197`),
      (Qt = `_drag_1vq9u_244`),
      ($t = `_empty_1vq9u_255`),
      (en = `_loading_1vq9u_259`),
      (tn = `_actions_1vq9u_266`),
      (nn = `_action_1vq9u_266`),
      (rn = `_sharingList_1vq9u_314`),
      (an = `_sharingDetails_1vq9u_327`),
      (Y = {
        dialog: Pt,
        selection: Ft,
        header: It,
        title: Lt,
        description: Rt,
        search: zt,
        filters: Bt,
        list: Vt,
        row: Ht,
        rowAction: Ut,
        rowContent: Wt,
        preview: Gt,
        details: Kt,
        itemTitle: qt,
        subtitle: Jt,
        audience: Yt,
        controls: Xt,
        checkbox: Zt,
        drag: Qt,
        empty: $t,
        loading: en,
        actions: tn,
        action: nn,
        sharingList: rn,
        sharingDetails: an,
      }));
  }))();
}
function sn(e) {
  let t = (0, _n.c)(3),
    { code: n, FormattedMessage: r } = e,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i =
          n === `profile_pin_sharing_failed`
            ? (0, X.jsx)(r, {
                id: `profile.showcase.sharing.failed`,
                defaultMessage: `Some items couldn't be shared. Your showcase hasn't been saved. Try again`,
                description: `Error in the Showcase editor when sharing fails and the showcase selection is not saved. The draft remains available for retry; some items may already have been shared.`,
              })
            : (0, X.jsx)(r, {
                id: `profile.showcase.saveError`,
                defaultMessage: `Your showcase couldn't be saved. Try again`,
                description: `Error when saving the profile Showcase fails. The current draft is retained for retry.`,
              })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function cn(e) {
  let t = (0, _n.c)(14),
    n,
    r,
    i,
    a,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]))
    : (({
        children: n,
        color: o,
        disabled: r,
        loadingIndicator: i,
        type: s,
        ...a
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s));
  let c = o === void 0 ? `primary` : o,
    l = s === void 0 ? `button` : s,
    u = r || i != null,
    d;
  return (
    t[7] !== n ||
    t[8] !== c ||
    t[9] !== i ||
    t[10] !== a ||
    t[11] !== u ||
    t[12] !== l
      ? ((d = (0, X.jsxs)(`button`, {
          ...a,
          className: Y.action,
          "data-color": c,
          disabled: u,
          type: l,
          children: [i, n],
        })),
        (t[7] = n),
        (t[8] = c),
        (t[9] = i),
        (t[10] = a),
        (t[11] = u),
        (t[12] = l),
        (t[13] = d))
      : (d = t[13]),
    d
  );
}
function ln(e) {
  let t = (0, _n.c)(8),
    { children: n, actions: r, onSubmit: i } = e,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = (e) => {
        (e.preventDefault(), i());
      }),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o = (0, X.jsx)(`footer`, { className: Y.actions, children: r })),
      (t[2] = r),
      (t[3] = o));
  let s;
  return (
    t[4] !== n || t[5] !== a || t[6] !== o
      ? ((s = (0, X.jsxs)(`form`, {
          className: Y.dialog,
          onSubmit: a,
          children: [n, o],
        })),
        (t[4] = n),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function un(e) {
  let t = (0, _n.c)(83),
    {
      intl: n,
      FormattedMessage: r,
      titleId: i,
      allowSkills: a,
      selectionLimit: o,
      search: s,
      filter: c,
      selection: l,
      visibleItems: u,
      isSaving: d,
      isLoading: f,
      isError: p,
      pagination: m,
      onSearchChange: h,
      onFilterChange: g,
      onToggle: _,
      onReorder: v,
      onReorderComplete: y,
      onRetry: b,
      renderList: x,
      ReorderRow: S,
      icons: C,
      loadingIndicator: w,
    } = e,
    T = (0, vn.useId)(),
    E = (0, vn.useId)(),
    [D, O] = (0, vn.useState)(``),
    k = (0, vn.useRef)(null),
    A = u.map(dn),
    j = function (e, t) {
      let r = t === void 0 ? A : t;
      O(
        n.formatMessage(
          {
            id: `profile.showcase.editor.reordered`,
            defaultMessage: `{title} moved to position {position} of {count}. Save to apply your order`,
            description: `Screen reader announcement after moving an item in the Showcase editor. Position and count refer to the visible search results.`,
          },
          { title: e.title, position: r.indexOf(e.id) + 1, count: r.length },
        ),
      );
    },
    M = function (e, t) {
      let n = A.indexOf(e.id),
        r = n + (t === `ArrowUp` ? -1 : 1);
      if (
        (t === `Home` && (r = 0),
        t === `End` && (r = A.length - 1),
        (r = Math.max(0, Math.min(A.length - 1, r))),
        r === n)
      )
        return;
      let i = [...A];
      (i.splice(n, 1), i.splice(r, 0, e.id), v(i), y(e.kind), j(e, i));
    },
    N;
  t[0] === r
    ? (N = t[1])
    : ((N = (0, X.jsx)(r, {
        id: `profile.showcase.editor.empty`,
        defaultMessage: `No sites or skills to showcase yet`,
        description: `Empty Showcase editor when no sites or skills are available`,
      })),
      (t[0] = r),
      (t[1] = N));
  let P = N;
  if (s.trim().length > 0) {
    let e;
    (t[2] === r
      ? (e = t[3])
      : ((e = (0, X.jsx)(r, {
          id: `profile.showcase.editor.noResults`,
          defaultMessage: `No items match your search`,
          description: `Empty search results in the Showcase editor.`,
        })),
        (t[2] = r),
        (t[3] = e)),
      (P = e));
  } else if (!a || c === `site`) {
    let e;
    (t[4] === r
      ? (e = t[5])
      : ((e = (0, X.jsx)(r, {
          id: `profile.showcase.sites.empty`,
          defaultMessage: `No sites to showcase yet`,
          description: `Empty Sites filter when the profile only has pinned skills`,
        })),
        (t[4] = r),
        (t[5] = e)),
      (P = e));
  } else if (c === `skill`) {
    let e;
    (t[6] === r
      ? (e = t[7])
      : ((e = (0, X.jsx)(r, {
          id: `chatgpt.profile.v2.showcase.skills.empty`,
          defaultMessage: `No skills to showcase yet`,
          description: `Empty-state text under the Skills filter on the user's profile Showcase. No published skills are available.`,
        })),
        (t[6] = r),
        (t[7] = e)),
      (P = e));
  }
  let F = Y,
    I;
  t[8] === r
    ? (I = t[9])
    : ((I = (0, X.jsx)(r, {
        id: `profile.showcase.editor.title`,
        defaultMessage: `Edit showcase`,
        description: `Title of the dialog for selecting and ordering sites and skills on a profile.`,
      })),
      (t[8] = r),
      (t[9] = I));
  let L;
  t[10] !== I || t[11] !== i
    ? ((L = (0, X.jsx)(`h2`, { id: i, className: Y.title, children: I })),
      (t[10] = I),
      (t[11] = i),
      (t[12] = L))
    : (L = t[12]);
  let R;
  t[13] !== r || t[14] !== a || t[15] !== o
    ? ((R =
        o != null &&
        (a
          ? (0, X.jsx)(r, {
              id: `profile.showcase.editor.totalLimitDescription`,
              defaultMessage: `Choose up to {limit} sites and skills. Drag to reorder.`,
              description: `Description of the Showcase editor when both sites and skills are available. The limit is the combined maximum number of selected sites and skills.`,
              values: { limit: o },
            })
          : (0, X.jsx)(r, {
              id: `profile.showcase.editor.sitesLimitDescription`,
              defaultMessage: `Choose up to {limit} sites. Drag to reorder.`,
              description: `Description of the Showcase editor when only sites are available. The limit is the maximum number of selected sites.`,
              values: { limit: o },
            }))),
      (t[13] = r),
      (t[14] = a),
      (t[15] = o),
      (t[16] = R))
    : (R = t[16]);
  let z;
  t[17] === R
    ? (z = t[18])
    : ((z = (0, X.jsx)(`p`, { className: Y.description, children: R })),
      (t[17] = R),
      (t[18] = z));
  let B;
  t[19] !== L || t[20] !== z
    ? ((B = (0, X.jsxs)(`header`, { className: Y.header, children: [L, z] })),
      (t[19] = L),
      (t[20] = z),
      (t[21] = B))
    : (B = t[21]);
  let V;
  t[22] !== r || t[23] !== a
    ? ((V = a
        ? (0, X.jsx)(r, {
            id: `profile.showcase.editor.searchLabel`,
            defaultMessage: `Search sites and skills`,
            description: `Accessible label for filtering sites and skills in the Showcase editor.`,
          })
        : (0, X.jsx)(r, {
            id: `profile.showcase.editor.searchLabel.sitesOnly`,
            defaultMessage: `Search sites`,
            description: `Accessible label for filtering sites in the Showcase editor when skill pinning is unavailable.`,
          })),
      (t[22] = r),
      (t[23] = a),
      (t[24] = V))
    : (V = t[24]);
  let H;
  t[25] !== T || t[26] !== V
    ? ((H = (0, X.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: T,
        children: V,
      })),
      (t[25] = T),
      (t[26] = V),
      (t[27] = H))
    : (H = t[27]);
  let U;
  t[28] === h
    ? (U = t[29])
    : ((U = (e) => h(e.target.value)), (t[28] = h), (t[29] = U));
  let W;
  t[30] !== a || t[31] !== n
    ? ((W = a
        ? n.formatMessage({
            id: `profile.showcase.editor.searchPlaceholder`,
            defaultMessage: `Search sites and skills`,
            description: `Placeholder for the search field in the Showcase editor.`,
          })
        : n.formatMessage({
            id: `profile.showcase.editor.searchPlaceholder.sitesOnly`,
            defaultMessage: `Search sites`,
            description: `Placeholder for the Showcase editor search field when only sites can be pinned.`,
          })),
      (t[30] = a),
      (t[31] = n),
      (t[32] = W))
    : (W = t[32]);
  let G;
  t[33] !== s || t[34] !== T || t[35] !== U || t[36] !== W
    ? ((G = (0, X.jsx)(`input`, {
        id: T,
        name: `showcase-search`,
        autoComplete: `off`,
        value: s,
        onChange: U,
        placeholder: W,
      })),
      (t[33] = s),
      (t[34] = T),
      (t[35] = U),
      (t[36] = W),
      (t[37] = G))
    : (G = t[37]);
  let ee;
  t[38] !== C.clear || t[39] !== n || t[40] !== h || t[41] !== s.length
    ? ((ee =
        s.length > 0 &&
        (0, X.jsx)(`button`, {
          className: `interactive-button`,
          type: `button`,
          onClick: () => h(``),
          "aria-label": n.formatMessage({
            id: `skills.pageSearchInput.clear`,
            defaultMessage: `Clear search`,
            description: `Accessible label for clearing a search field`,
          }),
          children: C.clear,
        })),
      (t[38] = C.clear),
      (t[39] = n),
      (t[40] = h),
      (t[41] = s.length),
      (t[42] = ee))
    : (ee = t[42]);
  let te;
  t[43] !== C.search || t[44] !== H || t[45] !== G || t[46] !== ee
    ? ((te = (0, X.jsxs)(`div`, {
        className: Y.search,
        children: [C.search, H, G, ee],
      })),
      (t[43] = C.search),
      (t[44] = H),
      (t[45] = G),
      (t[46] = ee),
      (t[47] = te))
    : (te = t[47]);
  let ne;
  t[48] !== a || t[49] !== c || t[50] !== n || t[51] !== g
    ? ((ne =
        a &&
        (0, X.jsx)(`div`, {
          className: Y.filters,
          role: `group`,
          "aria-label": n.formatMessage({
            id: `profile.showcase.editor.filterTabsLabel`,
            defaultMessage: `Showcase item types`,
            description: `Accessible name for tabs that filter the Showcase editor to all items, sites, or skills.`,
          }),
          children: [
            [
              `all`,
              n.formatMessage({
                id: `chatgpt.profile.v2.showcase.filter.all`,
                defaultMessage: `All`,
                description: `Profile Showcase filter showing both Sites and Skills. Short button label.`,
              }),
            ],
            [
              `site`,
              n.formatMessage({
                id: `chatgpt.profile.v2.showcase.filter.sites`,
                defaultMessage: `Sites`,
                description: `Profile Showcase filter showing websites created by the user. Sibling filters are All and Skills.`,
              }),
            ],
            [
              `skill`,
              n.formatMessage({
                id: `chatgpt.profile.v2.showcase.filter.skills`,
                defaultMessage: `Skills`,
                description: `Profile Showcase filter showing reusable agent skills created by the user. Sibling filters are All and Sites.`,
              }),
            ],
          ].map((e) => {
            let [t, n] = e;
            return (0, X.jsx)(
              `button`,
              {
                type: `button`,
                className: `interactive-button`,
                "aria-pressed": c === t,
                onClick: () => g(t),
                children: n,
              },
              t,
            );
          }),
        })),
      (t[48] = a),
      (t[49] = c),
      (t[50] = n),
      (t[51] = g),
      (t[52] = ne))
    : (ne = t[52]);
  let K;
  t[53] === r
    ? (K = t[54])
    : ((K = (0, X.jsx)(r, {
        id: `profile.showcase.editor.reorderInstructions`,
        defaultMessage: `Drag to reorder, or use the Up and Down arrow keys. Home and End move to the first and last visible positions. Save applies your order`,
        description: `Keyboard instructions read when a screen reader user focuses an item's reorder handle in the Showcase editor.`,
      })),
      (t[53] = r),
      (t[54] = K));
  let q;
  t[55] !== E || t[56] !== K
    ? ((q = (0, X.jsx)(`p`, { id: E, className: `sr-only`, children: K })),
      (t[55] = E),
      (t[56] = K),
      (t[57] = q))
    : (q = t[57]);
  let re;
  t[58] === D
    ? (re = t[59])
    : ((re = (0, X.jsx)(`span`, {
        className: `sr-only`,
        role: `status`,
        children: D,
      })),
      (t[58] = D),
      (t[59] = re));
  let ie;
  t[60] !== P || t[61] !== p || t[62] !== f || t[63] !== u.length
    ? ((ie =
        !f &&
        !p &&
        u.length === 0 &&
        (0, X.jsx)(`li`, { className: Y.empty, children: P })),
      (t[60] = P),
      (t[61] = p),
      (t[62] = f),
      (t[63] = u.length),
      (t[64] = ie))
    : (ie = t[64]);
  let ae;
  t[65] !== f || t[66] !== m
    ? ((ae = !f && (0, X.jsx)(`li`, { children: m })),
      (t[65] = f),
      (t[66] = m),
      (t[67] = ae))
    : (ae = t[67]);
  let oe;
  t[68] !== r ||
  t[69] !== a ||
  t[70] !== p ||
  t[71] !== f ||
  t[72] !== w ||
  t[73] !== b
    ? ((oe =
        (f || p) &&
        (0, X.jsx)(`li`, {
          role: `status`,
          className: f ? Y.loading : Y.empty,
          children: f
            ? (0, X.jsxs)(X.Fragment, {
                children: [
                  w,
                  (0, X.jsx)(`span`, {
                    className: `sr-only`,
                    children: a
                      ? (0, X.jsx)(r, {
                          id: `profile.showcase.loading`,
                          defaultMessage: `Loading sites and skills…`,
                          description: `Status while loading available sites and skills in the profile Showcase editor`,
                        })
                      : (0, X.jsx)(r, {
                          id: `profile.showcase.loading.sitesOnly`,
                          defaultMessage: `Loading sites…`,
                          description: `Status while loading available sites in the profile Showcase editor when skill pinning is unavailable`,
                        }),
                  }),
                ],
              })
            : (0, X.jsxs)(X.Fragment, {
                children: [
                  (0, X.jsx)(r, {
                    id: `profile.showcase.error`,
                    defaultMessage: `Some showcase items are temporarily unavailable`,
                    description: `Status when available sites or skills could not be loaded in the profile Showcase editor`,
                  }),
                  (0, X.jsx)(`button`, {
                    className: `interactive-button`,
                    type: `button`,
                    onClick: b,
                    children: (0, X.jsx)(r, {
                      id: `profile.showcase.retrySites`,
                      defaultMessage: `Retry`,
                      description: `Retry loading sites and skills in the Showcase editor`,
                    }),
                  }),
                ],
              }),
        })),
      (t[68] = r),
      (t[69] = a),
      (t[70] = p),
      (t[71] = f),
      (t[72] = w),
      (t[73] = b),
      (t[74] = oe))
    : (oe = t[74]);
  let se = x({
      className: Y.list,
      ids: A,
      filterKey: `${c}:${s}`,
      onReorder: v,
      children: (0, X.jsxs)(X.Fragment, {
        children: [
          !f &&
            u.map((e) => {
              let t = l.includes(e.id),
                i = d || (!t && (o == null || l.length >= o || !e.selectable)),
                a = `${E}-${e.id}`;
              return (0, X.jsx)(
                S,
                {
                  id: e.id,
                  onDragEnd: (t) => {
                    let n = k.current;
                    if (
                      ((k.current = null),
                      t.type === `pointercancel` || t.type === `touchcancel`)
                    ) {
                      n != null && v(n);
                      return;
                    }
                    if (n != null) {
                      let t = new Set(n),
                        r = new Set(A),
                        i = n.filter((e) => r.has(e));
                      A.filter((e) => t.has(e)).some((e, t) => e !== i[t]) &&
                        y(e.kind);
                    }
                    j(e);
                  },
                  children: (o) =>
                    (0, X.jsxs)(`div`, {
                      className: Y.row,
                      "data-disabled": i || void 0,
                      children: [
                        (0, X.jsx)(`button`, {
                          type: `button`,
                          className: `interactive-button ${Y.rowAction}`,
                          disabled: i,
                          "aria-label": e.title,
                          "aria-describedby":
                            e.sharingAudience == null ? void 0 : a,
                          onClick: () => _(e.id),
                        }),
                        (0, X.jsxs)(`div`, {
                          className: Y.rowContent,
                          children: [
                            (0, X.jsx)(`span`, {
                              className: Y.preview,
                              children: e.preview,
                            }),
                            (0, X.jsxs)(`span`, {
                              className: Y.details,
                              children: [
                                (0, X.jsx)(`span`, {
                                  className: Y.itemTitle,
                                  children: (0, X.jsx)(`span`, {
                                    children: e.title,
                                  }),
                                }),
                                (0, X.jsxs)(`span`, {
                                  className: Y.subtitle,
                                  children: [
                                    (0, X.jsx)(`span`, {
                                      children: e.subtitle,
                                    }),
                                    e.sharingAudience != null &&
                                      (0, X.jsx)(`span`, {
                                        id: a,
                                        className: Y.audience,
                                        children: (0, X.jsx)(r, {
                                          id: `profile.showcase.editor.accessAudience`,
                                          defaultMessage: `· {accessLevel, select, private {Only you} custom {Selected people} workspace {Your workspace} other {Public}}`,
                                          description: `Short access label after a middle-dot separator in a profile Showcase picker row. Private means only the owner can access the item; custom means specific people or groups have access; workspace means the whole workspace; public means everyone. Selected people includes access granted through selected groups.`,
                                          values: {
                                            accessLevel:
                                              e.sharingAudience === `invited`
                                                ? `custom`
                                                : e.sharingAudience,
                                          },
                                        }),
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            (0, X.jsxs)(`span`, {
                              className: Y.controls,
                              children: [
                                (0, X.jsxs)(`span`, {
                                  className: Y.checkbox,
                                  children: [
                                    (0, X.jsx)(`input`, {
                                      type: `checkbox`,
                                      name: `showcase-pin`,
                                      "aria-label": e.title,
                                      "aria-describedby":
                                        e.sharingAudience == null ? void 0 : a,
                                      checked: t,
                                      disabled: i,
                                      onChange: () => _(e.id),
                                    }),
                                    t && C.check,
                                  ],
                                }),
                                (0, X.jsx)(`button`, {
                                  className: `interactive-button ${Y.drag}`,
                                  type: `button`,
                                  disabled: d,
                                  "aria-label": n.formatMessage(
                                    {
                                      id: `profile.showcase.editor.reorderSite`,
                                      defaultMessage: `Reorder {title}`,
                                      description: `Accessible label on the drag handle used to reorder an item in the Showcase editor.`,
                                    },
                                    { title: e.title },
                                  ),
                                  "aria-describedby":
                                    e.sharingAudience == null ? E : `${E} ${a}`,
                                  onPointerDown: (e) => {
                                    ((k.current = A), o(e));
                                  },
                                  onKeyDown: (t) => {
                                    let n = t.key;
                                    if (
                                      n !== `ArrowUp` &&
                                      n !== `ArrowDown` &&
                                      n !== `Home` &&
                                      n !== `End`
                                    )
                                      return;
                                    (t.preventDefault(), M(e, n));
                                    let r = t.currentTarget;
                                    requestAnimationFrame(() =>
                                      r.scrollIntoView({ block: `nearest` }),
                                    );
                                  },
                                  children: C.drag,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                },
                e.id,
              );
            }),
          ie,
          ae,
          oe,
        ],
      }),
    }),
    ce;
  return (
    t[75] !== te ||
    t[76] !== ne ||
    t[77] !== q ||
    t[78] !== re ||
    t[79] !== se ||
    t[80] !== F.selection ||
    t[81] !== B
      ? ((ce = (0, X.jsxs)(`div`, {
          className: F.selection,
          children: [B, te, ne, q, re, se],
        })),
        (t[75] = te),
        (t[76] = ne),
        (t[77] = q),
        (t[78] = re),
        (t[79] = se),
        (t[80] = F.selection),
        (t[81] = B),
        (t[82] = ce))
      : (ce = t[82]),
    ce
  );
}
function dn(e) {
  return e.id;
}
function fn(e, t, n) {
  return e.map((e) => {
    let r = t.indexOf(e);
    return r < 0 ? e : (n[r] ?? e);
  });
}
function pn(e) {
  let t = (0, _n.c)(21),
    { titleId: n, items: r, workspaceOnly: i, FormattedMessage: a } = e,
    o = r.some(gn),
    s = r.some(hn),
    c = o ? (s ? `both` : `sites`) : `skills`,
    l;
  t[0] === c ? (l = t[1]) : ((l = { kinds: c }), (t[0] = c), (t[1] = l));
  let u;
  t[2] !== a || t[3] !== l
    ? ((u = (0, X.jsx)(a, {
        id: `profile.showcase.sharingTitle`,
        defaultMessage: `{kinds, select, sites {Your sites will be published} skills {Your skills will be published} other {Your sites and skills will be published}}`,
        description: `Title of the confirmation listing showcase items whose sharing must be broadened`,
        values: l,
      })),
      (t[2] = a),
      (t[3] = l),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] !== u || t[6] !== n
    ? ((d = (0, X.jsx)(`h2`, { id: n, className: Y.title, children: u })),
      (t[5] = u),
      (t[6] = n),
      (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] !== a || t[9] !== i
    ? ((f = (0, X.jsx)(`p`, {
        className: Y.description,
        children: i
          ? (0, X.jsx)(a, {
              id: `profile.showcase.sharingWorkspaceDescription`,
              defaultMessage: `All members of your workspace will be able to access these items`,
              description: `Explains workspace-wide access before publishing selected sites or skills`,
            })
          : (0, X.jsx)(a, {
              id: `profile.showcase.sharingPublicDescription`,
              defaultMessage: `Anyone will be able to access these sites`,
              description: `Explains public access before publishing selected sites on a personal profile`,
            }),
      })),
      (t[8] = a),
      (t[9] = i),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== d || t[12] !== f
    ? ((p = (0, X.jsxs)(`header`, { className: Y.header, children: [d, f] })),
      (t[11] = d),
      (t[12] = f),
      (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] === r ? (m = t[15]) : ((m = r.map(mn)), (t[14] = r), (t[15] = m));
  let h;
  t[16] === m
    ? (h = t[17])
    : ((h = (0, X.jsx)(`ul`, { className: Y.sharingList, children: m })),
      (t[16] = m),
      (t[17] = h));
  let g;
  return (
    t[18] !== p || t[19] !== h
      ? ((g = (0, X.jsxs)(`div`, { className: Y.selection, children: [p, h] })),
        (t[18] = p),
        (t[19] = h),
        (t[20] = g))
      : (g = t[20]),
    g
  );
}
function mn(e) {
  return (0, X.jsxs)(
    `li`,
    {
      children: [
        (0, X.jsx)(`span`, { className: Y.preview, children: e.preview }),
        (0, X.jsxs)(`span`, {
          className: Y.sharingDetails,
          children: [
            (0, X.jsx)(`span`, { className: Y.itemTitle, children: e.title }),
            (0, X.jsx)(`span`, { className: Y.subtitle, children: e.subtitle }),
          ],
        }),
      ],
    },
    e.id,
  );
}
function hn(e) {
  return e.kind === `skill`;
}
function gn(e) {
  return e.kind === `site`;
}
var _n, vn, X;
function yn() {
  return (yn = e(() => {
    ((_n = r()), (vn = t()), on(), (X = n()));
  }))();
}
var bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn;
function Un() {
  return (Un = e(() => {
    ((bn = `_header_134d6_1`),
      (xn = `_asset_134d6_8`),
      (Sn = `_headingRow_134d6_12`),
      (Cn = `_heading_134d6_12`),
      (wn = `_subtitle_134d6_29`),
      (Tn = `_actions_134d6_35`),
      (En = `_logo_134d6_43`),
      (Dn = `_section_134d6_56`),
      (On = `_sectionHeader_134d6_61`),
      (kn = `_sectionTitle_134d6_72`),
      (An = `_count_134d6_82`),
      (jn = `_sectionContent_134d6_85`),
      (Mn = `_property_134d6_93`),
      (Nn = `_preview_134d6_133`),
      (Pn = `_background_134d6_149`),
      (Fn = `_overlay_134d6_159`),
      (In = `_prompts_134d6_169`),
      (Ln = `_prompt_134d6_169`),
      (Rn = `_promptRow_134d6_216`),
      (zn = `_promptText_134d6_221`),
      (Bn = `_arrow_134d6_227`),
      (Vn = `_sections_134d6_241`),
      (Hn = {
        header: bn,
        asset: xn,
        headingRow: Sn,
        heading: Cn,
        subtitle: wn,
        actions: Tn,
        logo: En,
        section: Dn,
        sectionHeader: On,
        sectionTitle: kn,
        count: An,
        sectionContent: jn,
        property: Mn,
        preview: Nn,
        background: Pn,
        overlay: Fn,
        prompts: In,
        prompt: Ln,
        promptRow: Rn,
        promptText: zn,
        arrow: Bn,
        sections: Vn,
      }));
  }))();
}
function Wn(e) {
  let t = (0, Zn.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Qn.jsx)(`div`, { className: Hn.sections, children: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Gn(e) {
  let t = (0, Zn.c)(15),
    { asset: n, title: r, subtitle: i, actions: a } = e,
    o;
  t[0] === n
    ? (o = t[1])
    : ((o = (0, Qn.jsx)(`div`, { className: Hn.asset, children: n })),
      (t[0] = n),
      (t[1] = o));
  let s;
  t[2] === i
    ? (s = t[3])
    : ((s =
        i == null
          ? null
          : (0, Qn.jsx)(`div`, { className: Hn.subtitle, children: i })),
      (t[2] = i),
      (t[3] = s));
  let c;
  t[4] !== s || t[5] !== r
    ? ((c = (0, Qn.jsxs)(`div`, { className: Hn.heading, children: [r, s] })),
      (t[4] = s),
      (t[5] = r),
      (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] === a
    ? (l = t[8])
    : ((l =
        a == null
          ? null
          : (0, Qn.jsx)(`div`, { className: Hn.actions, children: a })),
      (t[7] = a),
      (t[8] = l));
  let u;
  t[9] !== c || t[10] !== l
    ? ((u = (0, Qn.jsxs)(`div`, {
        className: Hn.headingRow,
        children: [c, l],
      })),
      (t[9] = c),
      (t[10] = l),
      (t[11] = u))
    : (u = t[11]);
  let d;
  return (
    t[12] !== o || t[13] !== u
      ? ((d = (0, Qn.jsxs)(`header`, {
          className: Hn.header,
          children: [o, u],
        })),
        (t[12] = o),
        (t[13] = u),
        (t[14] = d))
      : (d = t[14]),
    d
  );
}
function Kn(e) {
  let t = (0, Zn.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Qn.jsx)(`span`, { className: Hn.logo, children: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function qn(e) {
  let t = (0, Zn.c)(15),
    { id: n, title: r, count: i, actions: a, inset: o, children: s } = e,
    c = o === void 0 || o,
    l;
  t[0] === i
    ? (l = t[1])
    : ((l =
        i == null
          ? null
          : (0, Qn.jsx)(`span`, { className: Hn.count, children: i })),
      (t[0] = i),
      (t[1] = l));
  let u;
  t[2] !== l || t[3] !== r
    ? ((u = (0, Qn.jsxs)(`h2`, {
        className: Hn.sectionTitle,
        children: [r, l],
      })),
      (t[2] = l),
      (t[3] = r),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] !== a || t[6] !== u
    ? ((d = (0, Qn.jsxs)(`div`, {
        className: Hn.sectionHeader,
        "data-slot": `section-header`,
        children: [u, a],
      })),
      (t[5] = a),
      (t[6] = u),
      (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] !== s || t[9] !== c
    ? ((f = (0, Qn.jsx)(`div`, {
        className: Hn.sectionContent,
        "data-inset": c,
        children: s,
      })),
      (t[8] = s),
      (t[9] = c),
      (t[10] = f))
    : (f = t[10]);
  let p;
  return (
    t[11] !== n || t[12] !== d || t[13] !== f
      ? ((p = (0, Qn.jsxs)(`section`, {
          id: n,
          className: Hn.section,
          children: [d, f],
        })),
        (t[11] = n),
        (t[12] = d),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function Jn(e) {
  let t = (0, Zn.c)(8),
    { align: n, label: r, children: i } = e,
    a = n === void 0 ? `center` : n,
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = (0, Qn.jsx)(`dt`, { children: r })), (t[0] = r), (t[1] = o));
  let s;
  t[2] === i
    ? (s = t[3])
    : ((s = (0, Qn.jsx)(`dd`, { children: i })), (t[2] = i), (t[3] = s));
  let c;
  return (
    t[4] !== a || t[5] !== o || t[6] !== s
      ? ((c = (0, Qn.jsxs)(`div`, {
          className: Hn.property,
          "data-align": a,
          children: [o, s],
        })),
        (t[4] = a),
        (t[5] = o),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function Yn(e) {
  let t = (0, Zn.c)(8),
    { background: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, Qn.jsx)(`div`, {
        className: Hn.background,
        style: { backgroundImage: n },
        "aria-hidden": !0,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Qn.jsx)(`div`, { className: Hn.overlay })), (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === r
    ? (o = t[4])
    : ((o = (0, Qn.jsx)(`div`, { className: Hn.prompts, children: r })),
      (t[3] = r),
      (t[4] = o));
  let s;
  return (
    t[5] !== i || t[6] !== o
      ? ((s = (0, Qn.jsxs)(`div`, {
          className: Hn.preview,
          children: [i, a, o],
        })),
        (t[5] = i),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function Xn(e) {
  let t = (0, Zn.c)(25),
    n,
    r,
    i,
    a,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]))
    : (({
        children: r,
        arrow: n,
        disabled: i,
        pending: o,
        onClick: a,
        ...s
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s));
  let c = o ? -1 : 0,
    l;
  t[7] !== i || t[8] !== a || t[9] !== o
    ? ((l = (e) => {
        !i && !o && a?.(e);
      }),
      (t[7] = i),
      (t[8] = a),
      (t[9] = o),
      (t[10] = l))
    : (l = t[10]);
  let u;
  t[11] === r
    ? (u = t[12])
    : ((u = (0, Qn.jsx)(`span`, { className: Hn.promptText, children: r })),
      (t[11] = r),
      (t[12] = u));
  let d;
  t[13] !== n || t[14] !== i
    ? ((d = i
        ? null
        : (0, Qn.jsx)(`span`, { className: Hn.arrow, children: n })),
      (t[13] = n),
      (t[14] = i),
      (t[15] = d))
    : (d = t[15]);
  let f;
  t[16] !== u || t[17] !== d
    ? ((f = (0, Qn.jsxs)(`span`, {
        className: Hn.promptRow,
        children: [u, d],
      })),
      (t[16] = u),
      (t[17] = d),
      (t[18] = f))
    : (f = t[18]);
  let p;
  return (
    t[19] !== i || t[20] !== s || t[21] !== c || t[22] !== l || t[23] !== f
      ? ((p = (0, Qn.jsx)(`button`, {
          ...s,
          type: `button`,
          className: Hn.prompt,
          "aria-disabled": i,
          tabIndex: c,
          onClick: l,
          children: f,
        })),
        (t[19] = i),
        (t[20] = s),
        (t[21] = c),
        (t[22] = l),
        (t[23] = f),
        (t[24] = p))
      : (p = t[24]),
    p
  );
}
var Zn, Qn;
function $n() {
  return ($n = e(() => {
    ((Zn = r()), Un(), (Qn = n()));
  }))();
}
var er, tr, nr, rr, ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, hr, Z;
function gr() {
  return (gr = e(() => {
    ((er = `_dialog_1izgs_1`),
      (tr = `_dialogTitle_1izgs_11`),
      (nr = `_dialogActions_1izgs_17`),
      (rr = `_trigger_1izgs_24`),
      (ir = `_body_1izgs_53`),
      (ar = `_field_1izgs_60`),
      (or = `_recoveryDescription_1izgs_65`),
      (sr = `_label_1izgs_71`),
      (cr = `_help_1izgs_76`),
      (lr = `_input_1izgs_82`),
      (ur = `_prefix_1izgs_86`),
      (dr = `_spinner_1izgs_92`),
      (fr = `_status_1izgs_99`),
      (pr = `_error_1izgs_105`),
      (mr = `_secondary_1izgs_109`),
      (hr = `_srOnly_1izgs_113`),
      (Z = {
        dialog: er,
        dialogTitle: tr,
        dialogActions: nr,
        trigger: rr,
        body: ir,
        field: ar,
        recoveryDescription: or,
        label: sr,
        help: cr,
        input: lr,
        prefix: ur,
        spinner: dr,
        status: fr,
        error: pr,
        secondary: mr,
        srOnly: hr,
      }));
  }))();
}
function _r(e) {
  let t = (0, br.c)(9),
    { title: n, body: r, footer: i, onSubmit: a } = e,
    o;
  t[0] === n
    ? (o = t[1])
    : ((o = (0, Sr.jsx)(`div`, { className: Z.dialogTitle, children: n })),
      (t[0] = n),
      (t[1] = o));
  let s;
  t[2] === i
    ? (s = t[3])
    : ((s = (0, Sr.jsx)(`div`, { className: Z.dialogActions, children: i })),
      (t[2] = i),
      (t[3] = s));
  let c;
  return (
    t[4] !== r || t[5] !== a || t[6] !== o || t[7] !== s
      ? ((c = (0, Sr.jsxs)(`form`, {
          className: Z.dialog,
          onSubmit: a,
          children: [o, r, s],
        })),
        (t[4] = r),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
function vr({
  value: e,
  accountId: t,
  isSaving: n,
  isProfileEditing: r = !1,
  onChangeStarted: i,
  onSave: o,
  checkAvailability: s,
  formatSaveError: c,
  intl: u,
  renderDialog: d,
  renderInput: p,
  renderButton: m,
  renderWarning: h,
  renderTrigger: g,
  spinner: _,
}) {
  let v = (0, xr.useId)(),
    y = (0, xr.useId)(),
    b = (0, xr.useId)(),
    [x, S] = (0, xr.useState)(!1),
    [C, w] = (0, xr.useState)(e),
    [T, E] = (0, xr.useState)(`idle`),
    [D, O] = (0, xr.useState)(null),
    [k, A] = (0, xr.useState)(!1),
    j = (0, xr.useRef)(!1),
    M = (0, xr.useRef)(0),
    N = (0, xr.useRef)(void 0);
  (0, xr.useEffect)(
    () => () => {
      (clearTimeout(N.current), (M.current += 1));
    },
    [],
  );
  let P = a(C),
    F = l(P),
    I = /^[._-]|[._-]$/.test(P),
    L = x && t != null && P !== e && F.ok && !I,
    R = L && T === `checking`,
    z = L && T === `available` && !n && !k,
    B = P !== e && !F.ok ? yr(F.reason, u) : null;
  async function V(e, t) {
    try {
      let n = await s(e);
      t === M.current && E(n.available ? `available` : `unavailable`);
    } catch {
      t === M.current && E(`error`);
    }
  }
  function H() {
    k || n || (clearTimeout(N.current), (M.current += 1), S(!1));
  }
  async function U() {
    if (z) {
      (O(null), A(!0));
      try {
        (await o(P), S(!1));
      } catch (e) {
        O(c(e));
      }
      A(!1);
    }
  }
  let W = null;
  B == null
    ? P !== e && I
      ? (W = (0, Sr.jsx)(`span`, {
          className: Z.error,
          role: `alert`,
          children: u.formatMessage({
            id: `profile.editUsername.invalidEdge`,
            defaultMessage: `Username can't start or end with a period, underscore, or hyphen`,
            description: `Inline error in the focused profile username editor when an end user enters punctuation at the beginning or end of a new username. Periods, underscores, and hyphens are allowed between other characters.`,
          }),
        }))
      : R
        ? (W = (0, Sr.jsx)(`span`, {
            className: Z.srOnly,
            role: `status`,
            children: u.formatMessage({
              id: `profile.usernameAvailability.checking`,
              defaultMessage: `Checking username availability…`,
              description: `Status in the username editor while checking whether the entered username is available`,
            }),
          }))
        : L && T === `error`
          ? (W = (0, Sr.jsxs)(`span`, {
              className: Z.error,
              role: `alert`,
              children: [
                u.formatMessage({
                  id: `profile.usernameAvailability.checkError`,
                  defaultMessage: `Couldn't check username availability. Try again`,
                  description: `Error in the username editor when the availability request fails`,
                }),
                m({
                  type: `button`,
                  variant: `ghost`,
                  onClick: () => {
                    (E(`checking`), V(P, ++M.current));
                  },
                  children: u.formatMessage({
                    id: `profile.usernameAvailability.retry`,
                    defaultMessage: `Retry`,
                    description: `Button to retry a failed username availability check`,
                  }),
                }),
              ],
            }))
          : L && T === `unavailable`
            ? (W = (0, Sr.jsx)(`span`, {
                className: Z.error,
                role: `alert`,
                children: u.formatMessage({
                  id: `profile.usernameAvailability.unavailable`,
                  defaultMessage: `Username is not available`,
                  description: `Error in the username editor when the entered username is taken`,
                }),
              }))
            : D == null
              ? L &&
                T === `available` &&
                (W = (0, Sr.jsx)(`span`, {
                  className: Z.secondary,
                  role: `status`,
                  children: u.formatMessage({
                    id: `profile.usernameAvailability.available`,
                    defaultMessage: `Username available`,
                    description: `Status in the username editor when the entered username can be used`,
                  }),
                }))
              : (W = (0, Sr.jsx)(`span`, {
                  className: Z.error,
                  role: `alert`,
                  children: D,
                }))
    : (W = (0, Sr.jsx)(`span`, {
        className: Z.error,
        role: `alert`,
        children: B,
      }));
  let G = {
    "aria-label": u.formatMessage({
      id: `profile.editUsername`,
      defaultMessage: `Edit username`,
      description: `Accessible label for the profile username edit button`,
    }),
    onClick: () => {
      ((j.current = !1), w(e), E(`idle`), O(null), S(!0));
    },
    children: (0, Sr.jsxs)(Sr.Fragment, {
      children: [
        u.formatMessage({
          id: `profile.username.prefix`,
          defaultMessage: `@`,
          description: `At-sign displayed before a profile username. Preserve the symbol.`,
        }),
        e,
      ],
    }),
  };
  return (0, Sr.jsxs)(Sr.Fragment, {
    children: [
      g
        ? g(G)
        : (0, Sr.jsx)(`button`, {
            ...G,
            type: `button`,
            className: `interactive-button ${Z.trigger}`,
            "data-editing": r,
          }),
      d({
        open: x,
        onOpenChange: (e) => {
          e || H();
        },
        isSubmitting: k || n,
        title: u.formatMessage({
          id: `profile.editUsername.title`,
          defaultMessage: `Edit username`,
          description: `Title of the focused profile username editor`,
        }),
        onSubmit: (e) => {
          (e.preventDefault(), e.stopPropagation(), U());
        },
        body: (0, Sr.jsxs)(`div`, {
          className: Z.body,
          children: [
            h(
              u.formatMessage({
                id: `profile.editUsername.changeWarning`,
                defaultMessage: `Your old profile link won't redirect to your new profile. Your site URLs will also change to use your new username. These updates may take some time.`,
                description: `Warning before changing a profile username: the old profile link will not redirect, existing site URLs will change to use the new username, and the updates may take time`,
              }),
            ),
            (0, Sr.jsxs)(`div`, {
              className: Z.field,
              children: [
                (0, Sr.jsx)(`label`, {
                  htmlFor: v,
                  className: Z.label,
                  children: u.formatMessage({
                    id: `profile.usernameInputLabel`,
                    defaultMessage: `Username`,
                    description: `Accessible label for the editable profile username`,
                  }),
                }),
                (0, Sr.jsx)(`p`, {
                  id: y,
                  className: Z.help,
                  children: u.formatMessage({
                    id: `profile.usernameHelper`,
                    defaultMessage: `Use 3-20 lowercase letters, numbers, periods, underscores, or hyphens`,
                    description: `Helper text explaining allowed username characters`,
                  }),
                }),
                (0, Sr.jsx)(`div`, {
                  className: Z.input,
                  children: p({
                    id: v,
                    name: `profile-handle`,
                    type: `text`,
                    role: `textbox`,
                    autoFocus: !0,
                    autoCapitalize: `off`,
                    autoComplete: `off`,
                    "data-1p-ignore": ``,
                    "data-lpignore": `true`,
                    "data-bwignore": `true`,
                    "data-form-type": `other`,
                    "data-protonpass-ignore": `true`,
                    spellCheck: !1,
                    maxLength: 20,
                    value: C,
                    disabled: k || n,
                    leadingControl: (0, Sr.jsx)(`span`, {
                      className: Z.prefix,
                      "aria-hidden": !0,
                      children: u.formatMessage({
                        id: `profile.username.prefix`,
                        defaultMessage: `@`,
                        description: `At-sign displayed before a profile username. Preserve the symbol.`,
                      }),
                    }),
                    trailingControl: (0, Sr.jsx)(`span`, {
                      className: Z.spinner,
                      "aria-hidden": !0,
                      children: R ? _ : null,
                    }),
                    "aria-invalid":
                      B != null ||
                      (P !== e && I) ||
                      (L && (T === `unavailable` || T === `error`)) ||
                      D != null,
                    "aria-describedby": W == null ? y : `${y} ${b}`,
                    onChange: (n) => {
                      let r = f(n.target.value.toLowerCase());
                      (!j.current && r !== C && ((j.current = !0), i?.()),
                        w(r),
                        O(null),
                        clearTimeout(N.current));
                      let o = ++M.current,
                        s = a(r);
                      t != null &&
                      s !== e &&
                      l(s).ok &&
                      !/^[._-]|[._-]$/.test(s)
                        ? (E(`checking`),
                          (N.current = setTimeout(() => {
                            V(s, o);
                          }, 400)))
                        : E(`idle`);
                    },
                  }),
                }),
                (0, Sr.jsx)(`div`, { id: b, className: Z.status, children: W }),
              ],
            }),
          ],
        }),
        footer: xr.Children.toArray([
          m({
            type: `button`,
            variant: `secondary`,
            disabled: k || n,
            onClick: H,
            children: u.formatMessage({
              id: `profile.editUsername.cancel`,
              defaultMessage: `Cancel`,
              description: `Button to discard changes to a profile username`,
            }),
          }),
          m({
            type: `submit`,
            variant: `primary`,
            disabled: !z,
            loading: k,
            children: u.formatMessage({
              id: `profile.editUsername.change`,
              defaultMessage: `Change username`,
              description: `Button to confirm changing the profile username after checking availability`,
            }),
          }),
        ]),
      }),
    ],
  });
}
function yr(e, t) {
  switch (e) {
    case `empty`:
      return t.formatMessage({
        id: `profile.usernameValidation.empty`,
        defaultMessage: `Enter a username`,
        description: `Error shown when submitting an empty profile username`,
      });
    case `invalidCharacters`:
      return t.formatMessage({
        id: `profile.usernameValidation.invalidCharacters`,
        defaultMessage: `Use only lowercase letters, numbers, periods, underscores, or hyphens`,
        description: `Error shown when a profile username contains unsupported characters`,
      });
    case `tooLong`:
      return t.formatMessage({
        id: `profile.usernameValidation.tooLong`,
        defaultMessage: `Username must be 20 characters or fewer`,
        description: `Error shown when a profile username is too long`,
      });
    case `tooShort`:
      return t.formatMessage({
        id: `profile.usernameValidation.tooShort`,
        defaultMessage: `Username must be at least 3 characters long`,
        description: `Error shown when a profile username is too short`,
      });
  }
}
var br, xr, Sr;
function Cr() {
  return (Cr = e(() => {
    ((br = r()), (xr = t()), d(), gr(), (Sr = n()));
  }))();
}
function wr(e) {
  let t = (0, Tr.c)(63),
    {
      blockedSuffix: n,
      value: r,
      disabled: i,
      invalid: a,
      saving: o,
      error: s,
      onChange: c,
      intl: l,
      renderInput: u,
      renderSubmit: d,
      canSave: p,
      onSubmit: m,
    } = e,
    h = (0, Er.useId)(),
    g = (0, Er.useId)(),
    _ = (0, Er.useId)(),
    v = (0, Er.useId)(),
    y = (0, Er.useId)(),
    b;
  t[0] === l
    ? (b = t[1])
    : ((b = l.formatMessage({
        id: `profile.usernameRecovery.title`,
        defaultMessage: `Update your username`,
        description: `Title of the page requiring a username change before the user can view their profile`,
      })),
      (t[0] = l),
      (t[1] = b));
  let x;
  t[2] !== b || t[3] !== h
    ? ((x = (0, Dr.jsx)(`h1`, { id: h, className: `heading-lg`, children: b })),
      (t[2] = b),
      (t[3] = h),
      (t[4] = x))
    : (x = t[4]);
  let S;
  t[5] !== n || t[6] !== l
    ? ((S = l.formatMessage(
        {
          id: `profile.usernameRecovery.description`,
          defaultMessage: `Your username can’t end with “{suffix}”. Change it to continue to your profile.`,
          description: `Explanation of why a username must be updated. The suffix includes its leading dot, for example .data.`,
        },
        { suffix: n },
      )),
      (t[5] = n),
      (t[6] = l),
      (t[7] = S))
    : (S = t[7]);
  let C;
  t[8] !== g || t[9] !== S
    ? ((C = (0, Dr.jsx)(`p`, {
        id: g,
        className: Z.recoveryDescription,
        children: S,
      })),
      (t[8] = g),
      (t[9] = S),
      (t[10] = C))
    : (C = t[10]);
  let w;
  t[11] !== x || t[12] !== C
    ? ((w = (0, Dr.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [x, C],
      })),
      (t[11] = x),
      (t[12] = C),
      (t[13] = w))
    : (w = t[13]);
  let T;
  t[14] !== p || t[15] !== m
    ? ((T = (e) => {
        (e.preventDefault(), p && m());
      }),
      (t[14] = p),
      (t[15] = m),
      (t[16] = T))
    : (T = t[16]);
  let E;
  t[17] === l
    ? (E = t[18])
    : ((E = l.formatMessage({
        id: `profile.usernameInputLabel`,
        defaultMessage: `Username`,
        description: `Accessible label for the editable profile username`,
      })),
      (t[17] = l),
      (t[18] = E));
  let D;
  t[19] !== _ || t[20] !== E
    ? ((D = (0, Dr.jsx)(`label`, {
        htmlFor: _,
        className: Z.label,
        children: E,
      })),
      (t[19] = _),
      (t[20] = E),
      (t[21] = D))
    : (D = t[21]);
  let O;
  if (
    t[22] !== i ||
    t[23] !== s ||
    t[24] !== y ||
    t[25] !== v ||
    t[26] !== _ ||
    t[27] !== a ||
    t[28] !== c ||
    t[29] !== u ||
    t[30] !== r
  ) {
    let e;
    (t[32] === c
      ? (e = t[33])
      : ((e = (e) => c(f(e.target.value))), (t[32] = c), (t[33] = e)),
      (O = u({
        id: _,
        name: `profile-handle`,
        type: `text`,
        role: `textbox`,
        value: r,
        disabled: i,
        size: `lg`,
        variant: `outline`,
        invalid: a,
        allowAutofillExtensions: !1,
        autoFocus: !0,
        autoCapitalize: `off`,
        autoComplete: `off`,
        spellCheck: !1,
        maxLength: 20,
        "data-1p-ignore": ``,
        "data-lpignore": `true`,
        "data-bwignore": `true`,
        "data-form-type": `other`,
        "data-protonpass-ignore": `true`,
        "aria-invalid": a,
        "aria-describedby": s == null ? v : `${y} ${v}`,
        onChange: e,
      })),
      (t[22] = i),
      (t[23] = s),
      (t[24] = y),
      (t[25] = v),
      (t[26] = _),
      (t[27] = a),
      (t[28] = c),
      (t[29] = u),
      (t[30] = r),
      (t[31] = O));
  } else O = t[31];
  let k;
  t[34] === O
    ? (k = t[35])
    : ((k = (0, Dr.jsx)(`div`, { className: Z.input, children: O })),
      (t[34] = O),
      (t[35] = k));
  let A;
  t[36] !== s || t[37] !== y
    ? ((A =
        s != null &&
        (0, Dr.jsx)(`div`, {
          id: y,
          className: `${Z.status} ${Z.error}`,
          role: `alert`,
          children: s,
        })),
      (t[36] = s),
      (t[37] = y),
      (t[38] = A))
    : (A = t[38]);
  let j;
  t[39] === l
    ? (j = t[40])
    : ((j = l.formatMessage({
        id: `profile.usernameHelper`,
        defaultMessage: `Use 3-20 lowercase letters, numbers, periods, underscores, or hyphens`,
        description: `Helper text explaining allowed username characters`,
      })),
      (t[39] = l),
      (t[40] = j));
  let M;
  t[41] !== v || t[42] !== j
    ? ((M = (0, Dr.jsx)(`p`, { id: v, className: Z.help, children: j })),
      (t[41] = v),
      (t[42] = j),
      (t[43] = M))
    : (M = t[43]);
  let N;
  t[44] !== k || t[45] !== A || t[46] !== M || t[47] !== D
    ? ((N = (0, Dr.jsxs)(`div`, {
        className: Z.field,
        children: [D, k, A, M],
      })),
      (t[44] = k),
      (t[45] = A),
      (t[46] = M),
      (t[47] = D),
      (t[48] = N))
    : (N = t[48]);
  let P = !p,
    F;
  t[49] !== l || t[50] !== d || t[51] !== o || t[52] !== P
    ? ((F = d({
        type: `submit`,
        disabled: P,
        disabledTone: `dimmed`,
        color: `primary`,
        size: `xl`,
        pill: !0,
        squircle: !1,
        loading: o,
        children: l.formatMessage({
          id: `profile.usernameRecovery.save`,
          defaultMessage: `Save and continue`,
          description: `Button to save a new valid username and continue to the profile page`,
        }),
      })),
      (t[49] = l),
      (t[50] = d),
      (t[51] = o),
      (t[52] = P),
      (t[53] = F))
    : (F = t[53]);
  let I;
  t[54] !== g || t[55] !== N || t[56] !== F || t[57] !== T || t[58] !== h
    ? ((I = (0, Dr.jsxs)(`form`, {
        className: Z.body,
        "aria-labelledby": h,
        "aria-describedby": g,
        onSubmit: T,
        children: [N, F],
      })),
      (t[54] = g),
      (t[55] = N),
      (t[56] = F),
      (t[57] = T),
      (t[58] = h),
      (t[59] = I))
    : (I = t[59]);
  let L;
  return (
    t[60] !== I || t[61] !== w
      ? ((L = (0, Dr.jsxs)(`div`, {
          className: `mx-auto flex w-full max-w-sm flex-col gap-6 select-none`,
          children: [w, I],
        })),
        (t[60] = I),
        (t[61] = w),
        (t[62] = L))
      : (L = t[62]),
    L
  );
}
var Tr, Er, Dr;
function Or() {
  return (Or = e(() => {
    ((Tr = r()), (Er = t()), d(), gr(), (Dr = n()));
  }))();
}
var kr, Ar, jr, Mr, Nr, Pr;
function Fr() {
  return (Fr = e(() => {
    ((kr = `_thumbnail_16lcp_1`),
      (Ar = `_secondaryText_16lcp_6`),
      (jr = `_linkSection_16lcp_10`),
      (Mr = `_privateIcon_16lcp_14`),
      (Nr = `_publicIcon_16lcp_22`),
      (Pr = {
        thumbnail: kr,
        secondaryText: Ar,
        linkSection: jr,
        privateIcon: Mr,
        publicIcon: Nr,
      }));
  }))();
}
function Ir(e) {
  let t = (0, Br.c)(19),
    {
      thumbnailLabel: n,
      thumbnail: r,
      workspaceNotice: i,
      audienceLabel: a,
      renderAudienceOption: o,
      feedback: s,
      copyLink: c,
      socialActions: l,
    } = e,
    u;
  t[0] === n
    ? (u = t[1])
    : ((u = (0, Vr.jsx)(`h3`, {
        className: `text-sm font-normal`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = u));
  let d;
  t[2] === r
    ? (d = t[3])
    : ((d = (0, Vr.jsx)(`div`, {
        className: `${Pr.thumbnail} grid aspect-video place-items-center overflow-hidden rounded-2xl border`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = d));
  let f;
  t[4] !== u || t[5] !== d
    ? ((f = (0, Vr.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [u, d],
      })),
      (t[4] = u),
      (t[5] = d),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] !== a || t[8] !== o || t[9] !== i
    ? ((p =
        i == null
          ? (0, Vr.jsxs)(`div`, {
              className: `flex flex-col gap-1`,
              children: [
                (0, Vr.jsx)(`h3`, {
                  className: `text-sm font-normal`,
                  children: a,
                }),
                [`private`, `public`].map(o),
              ],
            })
          : (0, Vr.jsx)(`p`, {
              className: `${Pr.secondaryText} text-sm`,
              children: i,
            })),
      (t[7] = a),
      (t[8] = o),
      (t[9] = i),
      (t[10] = p))
    : (p = t[10]);
  let m;
  t[11] !== c || t[12] !== l
    ? ((m =
        c != null &&
        (0, Vr.jsxs)(`div`, {
          className: `${Pr.linkSection} flex flex-col gap-4 border-t pt-4`,
          children: [
            c,
            l != null &&
              (0, Vr.jsx)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: l,
              }),
          ],
        })),
      (t[11] = c),
      (t[12] = l),
      (t[13] = m))
    : (m = t[13]);
  let h;
  return (
    t[14] !== s || t[15] !== f || t[16] !== p || t[17] !== m
      ? ((h = (0, Vr.jsxs)(`div`, {
          className: `flex flex-col gap-4`,
          children: [f, p, s, m],
        })),
        (t[14] = s),
        (t[15] = f),
        (t[16] = p),
        (t[17] = m),
        (t[18] = h))
      : (h = t[18]),
    h
  );
}
function Lr(e) {
  let t = (0, Br.c)(14),
    { icon: n, label: r, isPublicSelected: i, description: a, children: o } = e,
    s = `${i ? Pr.publicIcon : Pr.privateIcon} flex size-7 shrink-0 items-center justify-center rounded-lg`,
    c;
  t[0] !== n || t[1] !== s
    ? ((c = (0, Vr.jsx)(`span`, { className: s, children: n })),
      (t[0] = n),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === r
    ? (l = t[4])
    : ((l = (0, Vr.jsx)(`span`, { children: r })), (t[3] = r), (t[4] = l));
  let u;
  t[5] === a
    ? (u = t[6])
    : ((u =
        a != null &&
        (0, Vr.jsx)(`span`, {
          className: `${Pr.secondaryText} text-xs`,
          children: a,
        })),
      (t[5] = a),
      (t[6] = u));
  let d;
  t[7] !== l || t[8] !== u
    ? ((d = (0, Vr.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 flex-col gap-0.5 text-start`,
        children: [l, u],
      })),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] !== o || t[11] !== c || t[12] !== d
      ? ((f = (0, Vr.jsxs)(Vr.Fragment, { children: [c, d, o] })),
        (t[10] = o),
        (t[11] = c),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function Rr(e) {
  let t = (0, Br.c)(3),
    { id: n, children: r } = e,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = (0, Vr.jsx)(`p`, {
          id: n,
          className: `${Pr.secondaryText} ms-9 text-xs`,
          children: r,
        })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function zr(e) {
  let t = (0, Br.c)(7),
    { url: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = n.replace(`https://`, ``)), (t[0] = n), (t[1] = i));
  let a;
  t[2] === i
    ? (a = t[3])
    : ((a = (0, Vr.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate text-start select-text`,
        children: i,
      })),
      (t[2] = i),
      (t[3] = a));
  let o;
  return (
    t[4] !== r || t[5] !== a
      ? ((o = (0, Vr.jsxs)(Vr.Fragment, { children: [a, r] })),
        (t[4] = r),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
var Br, Vr;
function Hr() {
  return (Hr = e(() => {
    ((Br = r()), Fr(), (Vr = n()));
  }))();
}
var Ur, Wr, Gr, Kr, qr, Jr, Yr, Xr, Zr, Qr, $r, ei;
function ti() {
  return (ti = e(() => {
    ((Ur = `_content_zt50y_1`),
      (Wr = `_header_zt50y_12`),
      (Gr = `_icon_zt50y_24`),
      (Kr = `_heading_zt50y_36`),
      (qr = `_title_zt50y_45`),
      (Jr = `_description_zt50y_60`),
      (Yr = `_body_zt50y_66`),
      (Xr = `_preview_zt50y_73`),
      (Zr = `_surface_zt50y_81`),
      (Qr = `_scroll_zt50y_101`),
      ($r = `_footer_zt50y_108`),
      (ei = {
        content: Ur,
        header: Wr,
        icon: Gr,
        heading: Kr,
        title: qr,
        description: Jr,
        body: Yr,
        preview: Xr,
        surface: Zr,
        scroll: Qr,
        footer: $r,
      }));
  }))();
}
function ni(e) {
  let t = (0, ri.c)(21),
    {
      icon: n,
      title: r,
      description: i,
      accessibleDescription: a,
      footer: o,
      children: s,
    } = e,
    c;
  t[0] === n
    ? (c = t[1])
    : ((c = (0, ii.jsx)(`span`, { className: ei.icon, children: n })),
      (t[0] = n),
      (t[1] = c));
  let l;
  t[2] === r
    ? (l = t[3])
    : ((l = (0, ii.jsx)(`div`, { className: ei.title, children: r })),
      (t[2] = r),
      (t[3] = l));
  let u;
  t[4] === i
    ? (u = t[5])
    : ((u = i
        ? (0, ii.jsx)(`div`, { className: ei.description, children: i })
        : null),
      (t[4] = i),
      (t[5] = u));
  let d;
  t[6] !== l || t[7] !== u
    ? ((d = (0, ii.jsxs)(`div`, { className: ei.heading, children: [l, u] })),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] !== c || t[10] !== d
    ? ((f = (0, ii.jsxs)(`header`, { className: ei.header, children: [c, d] })),
      (t[9] = c),
      (t[10] = d),
      (t[11] = f))
    : (f = t[11]);
  let p;
  t[12] === s
    ? (p = t[13])
    : ((p = (0, ii.jsx)(`div`, {
        className: ei.body,
        children: (0, ii.jsx)(`div`, {
          className: ei.preview,
          children: (0, ii.jsx)(`div`, {
            className: ei.surface,
            children: (0, ii.jsx)(`div`, { className: ei.scroll, children: s }),
          }),
        }),
      })),
      (t[12] = s),
      (t[13] = p));
  let m;
  t[14] === o
    ? (m = t[15])
    : ((m = (0, ii.jsx)(`footer`, { className: ei.footer, children: o })),
      (t[14] = o),
      (t[15] = m));
  let h;
  return (
    t[16] !== a || t[17] !== f || t[18] !== p || t[19] !== m
      ? ((h = (0, ii.jsxs)(`div`, {
          className: ei.content,
          children: [a, f, p, m],
        })),
        (t[16] = a),
        (t[17] = f),
        (t[18] = p),
        (t[19] = m),
        (t[20] = h))
      : (h = t[20]),
    h
  );
}
var ri, ii;
function ai() {
  return (ai = e(() => {
    ((ri = r()), ti(), (ii = n()));
  }))();
}
function oi(e) {
  let t = (0, si.c)(70),
    {
      field: n,
      value: r,
      maxLength: i,
      isSaving: a,
      onChangeStarted: o,
      onSave: s,
      formatSaveError: c,
      intl: l,
    } = e,
    u = (0, ci.useId)(),
    [d, f] = (0, ci.useState)(null),
    [p, m] = (0, ci.useState)(null),
    [h, g] = (0, ci.useState)(!1),
    _ = (0, ci.useRef)(!1),
    v = (0, ci.useRef)(!1),
    y = (0, ci.useRef)(!1),
    b = (0, ci.useRef)(0),
    x = d?.value ?? r,
    S = n === `bio` && d != null && x.length > i,
    C = d != null && n === `bio` && x.length >= i * 0.8,
    w = h && d != null && p == null,
    T;
  t[0] !== n || t[1] !== l
    ? ((T =
        n === `bio`
          ? l.formatMessage({
              id: `profile.bioInputLabel`,
              defaultMessage: `Bio`,
              description: `Label for the personal biography in the profile editor`,
            })
          : l.formatMessage({
              id: `profile.nameInputLabel`,
              defaultMessage: `Display name`,
              description: `Accessible label for the editable profile display name`,
            })),
      (t[0] = n),
      (t[1] = l),
      (t[2] = T))
    : (T = t[2]);
  let E = T,
    D;
  t[3] !== d ||
  t[4] !== n ||
  t[5] !== c ||
  t[6] !== l ||
  t[7] !== a ||
  t[8] !== i ||
  t[9] !== s
    ? ((D = async function () {
        if (_.current || d == null || v.current || a) return;
        let e = d.value.trim();
        if (e === d.initialValue.trim() || (n !== `bio` && e === ``)) {
          (f(null), (y.current = !1), m(null));
          return;
        }
        if (n === `bio` && e.length > i) return;
        let t = b.current;
        ((v.current = !0), g(!0), m(null));
        try {
          (await s(e),
            !_.current && t === b.current && (f(null), (y.current = !1)));
        } catch (e) {
          let n = e;
          !_.current &&
            t === b.current &&
            m(
              c(n) ??
                l.formatMessage({
                  id: `profile.updateError`,
                  defaultMessage: `Unable to update profile`,
                  description: `Fallback error shown when profile update fails`,
                }),
            );
        }
        (g(!1), (v.current = !1));
      }),
      (t[3] = d),
      (t[4] = n),
      (t[5] = c),
      (t[6] = l),
      (t[7] = a),
      (t[8] = i),
      (t[9] = s),
      (t[10] = D))
    : (D = t[10]);
  let O = D,
    k = n === `bio`,
    A = p != null || S,
    j;
  t[11] !== p || t[12] !== u || t[13] !== C || t[14] !== w
    ? ((j =
        p == null
          ? [...(w ? [`${u}-status`] : []), ...(C ? [`${u}-count`] : [])].join(
              ` `,
            ) || void 0
          : `${u}-error`),
      (t[11] = p),
      (t[12] = u),
      (t[13] = C),
      (t[14] = w),
      (t[15] = j))
    : (j = t[15]);
  let M;
  t[16] !== n || t[17] !== l || t[18] !== E
    ? ((M =
        n === `bio`
          ? l.formatMessage({
              id: `profile.edit.bioPlaceholder`,
              defaultMessage: `A little about you`,
              description: `Placeholder for an empty biography while editing a profile inline`,
            })
          : E),
      (t[16] = n),
      (t[17] = l),
      (t[18] = E),
      (t[19] = M))
    : (M = t[19]);
  let N;
  t[20] === r
    ? (N = t[21])
    : ((N = () => {
        ((_.current = !1), f((e) => e ?? { initialValue: r, value: r }));
      }),
      (t[20] = r),
      (t[21] = N));
  let P;
  t[22] === O ? (P = t[23]) : ((P = () => void O()), (t[22] = O), (t[23] = P));
  let F;
  t[24] !== x ||
  t[25] !== d?.initialValue ||
  t[26] !== n ||
  t[27] !== o ||
  t[28] !== r
    ? ((F = (e) => {
        let t =
          n === `bio`
            ? e.target.value.replace(/\r\n|[\r\n\u2028\u2029]/g, ` `)
            : e.target.value;
        (!y.current && t !== x && ((y.current = !0), o?.()),
          (b.current += 1),
          f({ initialValue: d?.initialValue ?? r, value: t }),
          m(null));
      }),
      (t[24] = x),
      (t[25] = d?.initialValue),
      (t[26] = n),
      (t[27] = o),
      (t[28] = r),
      (t[29] = F))
    : (F = t[29]);
  let I;
  t[30] === a
    ? (I = t[31])
    : ((I = (e) => {
        e.nativeEvent.isComposing ||
          (e.key === `Enter` && (e.preventDefault(), e.currentTarget.blur()),
          e.key === `Escape` &&
            !a &&
            (e.preventDefault(),
            e.stopPropagation(),
            (b.current += 1),
            (_.current = !0),
            f(null),
            (y.current = !1),
            m(null),
            e.currentTarget.blur()));
      }),
      (t[30] = a),
      (t[31] = I));
  let L;
  t[32] !== x ||
  t[33] !== n ||
  t[34] !== u ||
  t[35] !== a ||
  t[36] !== E ||
  t[37] !== i ||
  t[38] !== I ||
  t[39] !== k ||
  t[40] !== A ||
  t[41] !== j ||
  t[42] !== M ||
  t[43] !== N ||
  t[44] !== P ||
  t[45] !== F
    ? ((L = {
        id: u,
        name: n,
        value: x,
        maxLength: i,
        readOnly: a,
        autoComplete: `off`,
        spellCheck: k,
        "aria-label": E,
        "aria-invalid": A,
        "aria-describedby": j,
        placeholder: M,
        onFocus: N,
        onBlur: P,
        onChange: F,
        onKeyDown: I,
      }),
      (t[32] = x),
      (t[33] = n),
      (t[34] = u),
      (t[35] = a),
      (t[36] = E),
      (t[37] = i),
      (t[38] = I),
      (t[39] = k),
      (t[40] = A),
      (t[41] = j),
      (t[42] = M),
      (t[43] = N),
      (t[44] = P),
      (t[45] = F),
      (t[46] = L))
    : (L = t[46]);
  let R = L,
    z;
  t[47] !== d || t[48] !== n || t[49] !== R
    ? ((z =
        n === `bio`
          ? (0, li.jsx)(kt, { ...R, multiline: !0, quiet: d == null })
          : (0, li.jsx)(kt, { ...R, quiet: d == null })),
      (t[47] = d),
      (t[48] = n),
      (t[49] = R),
      (t[50] = z))
    : (z = t[50]);
  let B;
  t[51] !== p || t[52] !== u
    ? ((B =
        p != null &&
        (0, li.jsx)(`span`, {
          id: `${u}-error`,
          className: J.inlineError,
          role: `alert`,
          children: p,
        })),
      (t[51] = p),
      (t[52] = u),
      (t[53] = B))
    : (B = t[53]);
  let V;
  t[54] !== u || t[55] !== l || t[56] !== w
    ? ((V =
        w &&
        (0, li.jsx)(`span`, {
          id: `${u}-status`,
          className: J.inlineStatus,
          role: `status`,
          children: l.formatMessage({
            id: `profile.inlineEdit.saving`,
            defaultMessage: `Saving…`,
            description: `Status shown while an inline profile text edit is being saved`,
          }),
        })),
      (t[54] = u),
      (t[55] = l),
      (t[56] = w),
      (t[57] = V))
    : (V = t[57]);
  let H;
  t[58] !== x ||
  t[59] !== u ||
  t[60] !== l ||
  t[61] !== S ||
  t[62] !== i ||
  t[63] !== C
    ? ((H =
        C &&
        (0, li.jsx)(`span`, {
          id: `${u}-count`,
          className: `${J.inlineCount} ${S ? J.inlineError : J.inlineStatus}`,
          role: `status`,
          children: l.formatMessage(
            {
              id: `profile.bioCharacterCount`,
              defaultMessage: `{count, number}/{limit, number} characters`,
              description: `Character count shown near the profile bio limit; count includes spaces, and limit is the maximum allowed length`,
            },
            { count: x.length, limit: i },
          ),
        })),
      (t[58] = x),
      (t[59] = u),
      (t[60] = l),
      (t[61] = S),
      (t[62] = i),
      (t[63] = C),
      (t[64] = H))
    : (H = t[64]);
  let U;
  return (
    t[65] !== z || t[66] !== B || t[67] !== V || t[68] !== H
      ? ((U = (0, li.jsxs)(`span`, {
          className: J.inlineField,
          children: [z, B, V, H],
        })),
        (t[65] = z),
        (t[66] = B),
        (t[67] = V),
        (t[68] = H),
        (t[69] = U))
      : (U = t[69]),
    U
  );
}
var si, ci, li;
function ui() {
  return (ui = e(() => {
    ((si = r()), (ci = t()), Nt(), wt(), (li = n()));
  }))();
}
var di, fi, pi, mi, hi, gi, _i, vi, yi, bi;
function xi() {
  return (xi = e(() => {
    ((di = `_preview_3pfo7_2`),
      (fi = `_surround_3pfo7_11`),
      (pi = `_surroundImage_3pfo7_18`),
      (mi = `_blurredImage_3pfo7_24`),
      (hi = `_fade_3pfo7_29`),
      (gi = `_crop_3pfo7_38`),
      (_i = `_image_3pfo7_50`),
      (vi = `_zoomControls_3pfo7_60`),
      (yi = `_slider_3pfo7_67`),
      (bi = {
        preview: di,
        surround: fi,
        surroundImage: pi,
        blurredImage: mi,
        fade: hi,
        crop: gi,
        image: _i,
        zoomControls: vi,
        slider: yi,
      }));
  }))();
}
function Si(e) {
  let t = (0, Mi.c)(77),
    {
      source: n,
      intl: r,
      isSavingCrop: i,
      setIsSavingCrop: a,
      onSave: o,
      onSaveError: s,
      renderZoomButton: c,
      children: l,
    } = e,
    [u, d] = (0, Ni.useState)(null),
    [f, p] = (0, Ni.useState)(null),
    [m, h] = (0, Ni.useState)(!1),
    g;
  t[0] === u
    ? (g = t[1])
    : ((g = u == null ? 1 : wi(u.naturalWidth, u.naturalHeight)),
      (t[0] = u),
      (t[1] = g));
  let _ = g,
    v = u == null ? 1 : u.zoom / _,
    y;
  t[2] !== u || t[3] !== _
    ? ((y = (e) => {
        u != null && d(Di(u, _ * e));
      }),
      (t[2] = u),
      (t[3] = _),
      (t[4] = y))
    : (y = t[4]);
  let b = y,
    x;
  t[5] !== u ||
  t[6] !== i ||
  t[7] !== o ||
  t[8] !== s ||
  t[9] !== a ||
  t[10] !== n
    ? ((x = async () => {
        if (!(u == null || i)) {
          (a(!0), h(!1));
          try {
            let e = await Oi(n, u);
            (a(!1), o(e));
          } catch (e) {
            let t = e;
            (a(!1), h(!0), s?.(t));
          }
        }
      }),
      (t[5] = u),
      (t[6] = i),
      (t[7] = o),
      (t[8] = s),
      (t[9] = a),
      (t[10] = n),
      (t[11] = x))
    : (x = t[11]);
  let S = x,
    C;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { maxWidth: Ii }), (t[12] = C))
    : (C = t[12]);
  let w;
  t[13] !== u || t[14] !== n.dataUrl
    ? ((w =
        u == null
          ? null
          : (0, Pi.jsx)(`div`, {
              "aria-hidden": !0,
              className: bi.surround,
              style: { WebkitMaskImage: Ui, maskImage: Ui },
              children: (0, Pi.jsxs)(`div`, {
                className: bi.surroundImage,
                style: {
                  height: u.naturalHeight * u.zoom,
                  transform: `translate(${Ri + u.offsetX}px, ${Ri + u.offsetY}px)`,
                  width: u.naturalWidth * u.zoom,
                },
                children: [
                  (0, Pi.jsx)(`img`, {
                    src: n.dataUrl,
                    alt: ``,
                    className: bi.blurredImage,
                    draggable: !1,
                    style: {
                      filter: `blur(${Hi}px)`,
                      height: `calc(100% + 4px)`,
                      transform: `translate(-2px, -2px)`,
                      width: `calc(100% + 4px)`,
                    },
                  }),
                  (0, Pi.jsx)(`div`, { className: bi.fade }),
                ],
              }),
            })),
      (t[13] = u),
      (t[14] = n.dataUrl),
      (t[15] = w))
    : (w = t[15]);
  let T;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { height: Fi, width: Fi }), (t[16] = T))
    : (T = t[16]);
  let E;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (e) => {
        d(Ci(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight));
      }),
      (t[17] = E))
    : (E = t[17]);
  let D;
  t[18] === u
    ? (D = t[19])
    : ((D = (e) => {
        u != null &&
          (e.currentTarget.setPointerCapture(e.pointerId),
          p({
            offsetX: u.offsetX,
            offsetY: u.offsetY,
            pointerId: e.pointerId,
            pointerX: e.clientX,
            pointerY: e.clientY,
          }));
      }),
      (t[18] = u),
      (t[19] = D));
  let O;
  t[20] === f
    ? (O = t[21])
    : ((O = (e) => {
        f != null &&
          e.pointerId === f.pointerId &&
          d((t) =>
            t == null
              ? t
              : {
                  ...t,
                  offsetX: Ei(
                    f.offsetX + e.clientX - f.pointerX,
                    t.naturalWidth,
                    t.zoom,
                  ),
                  offsetY: Ei(
                    f.offsetY + e.clientY - f.pointerY,
                    t.naturalHeight,
                    t.zoom,
                  ),
                },
          );
      }),
      (t[20] = f),
      (t[21] = O));
  let k, A;
  t[22] === f?.pointerId
    ? ((k = t[23]), (A = t[24]))
    : ((k = (e) => {
        e.pointerId === f?.pointerId && p(null);
      }),
      (A = (e) => {
        e.pointerId === f?.pointerId && p(null);
      }),
      (t[22] = f?.pointerId),
      (t[23] = k),
      (t[24] = A));
  let j;
  t[25] === u
    ? (j = t[26])
    : ((j =
        u == null
          ? void 0
          : {
              height: u.naturalHeight * u.zoom,
              transform: `translate(${u.offsetX}px, ${u.offsetY}px)`,
              width: u.naturalWidth * u.zoom,
            }),
      (t[25] = u),
      (t[26] = j));
  let M;
  t[27] !== n.dataUrl ||
  t[28] !== k ||
  t[29] !== A ||
  t[30] !== j ||
  t[31] !== D ||
  t[32] !== O
    ? ((M = (0, Pi.jsx)(`div`, {
        className: bi.crop,
        style: T,
        children: (0, Pi.jsx)(`img`, {
          src: n.dataUrl,
          alt: ``,
          className: bi.image,
          draggable: !1,
          onLoad: E,
          onPointerDown: D,
          onPointerMove: O,
          onPointerUp: k,
          onPointerCancel: A,
          style: j,
        }),
      })),
      (t[27] = n.dataUrl),
      (t[28] = k),
      (t[29] = A),
      (t[30] = j),
      (t[31] = D),
      (t[32] = O),
      (t[33] = M))
    : (M = t[33]);
  let N;
  t[34] !== M || t[35] !== w
    ? ((N = (0, Pi.jsxs)(`div`, {
        className: bi.preview,
        style: C,
        children: [w, M],
      })),
      (t[34] = M),
      (t[35] = w),
      (t[36] = N))
    : (N = t[36]);
  let P = N,
    F;
  if (
    t[37] !== u ||
    t[38] !== r ||
    t[39] !== i ||
    t[40] !== c ||
    t[41] !== b ||
    t[42] !== v
  ) {
    let e;
    (t[44] !== b || t[45] !== v
      ? ((e = () => b(Math.max(1, v - 0.1))),
        (t[44] = b),
        (t[45] = v),
        (t[46] = e))
      : (e = t[46]),
      (F = c({
        direction: `out`,
        label: r.formatMessage({
          id: `profile.photoCrop.zoomOut`,
          defaultMessage: `Zoom out`,
          description: `Accessible label for the profile picture zoom out button`,
        }),
        disabled: u == null || i || v <= 1,
        onClick: e,
      })),
      (t[37] = u),
      (t[38] = r),
      (t[39] = i),
      (t[40] = c),
      (t[41] = b),
      (t[42] = v),
      (t[43] = F));
  } else F = t[43];
  let I;
  t[47] === r
    ? (I = t[48])
    : ((I = r.formatMessage({
        id: `profile.photoCrop.zoomLabel`,
        defaultMessage: `Zoom profile picture`,
        description: `Accessible label for the profile picture crop zoom slider`,
      })),
      (t[47] = r),
      (t[48] = I));
  let L = u == null || i,
    R;
  t[49] === b
    ? (R = t[50])
    : ((R = (e) => {
        b(Number(e.target.value));
      }),
      (t[49] = b),
      (t[50] = R));
  let z;
  t[51] !== I || t[52] !== L || t[53] !== R || t[54] !== v
    ? ((z = (0, Pi.jsx)(`input`, {
        name: `zoom`,
        type: `range`,
        "aria-label": I,
        className: bi.slider,
        disabled: L,
        min: 1,
        max: 3,
        step: 0.01,
        value: v,
        onChange: R,
      })),
      (t[51] = I),
      (t[52] = L),
      (t[53] = R),
      (t[54] = v),
      (t[55] = z))
    : (z = t[55]);
  let B;
  if (
    t[56] !== u ||
    t[57] !== r ||
    t[58] !== i ||
    t[59] !== c ||
    t[60] !== b ||
    t[61] !== v
  ) {
    let e;
    (t[63] !== b || t[64] !== v
      ? ((e = () => b(Math.min(3, v + 0.1))),
        (t[63] = b),
        (t[64] = v),
        (t[65] = e))
      : (e = t[65]),
      (B = c({
        direction: `in`,
        label: r.formatMessage({
          id: `profile.photoCrop.zoomIn`,
          defaultMessage: `Zoom in`,
          description: `Accessible label for the profile picture zoom in button`,
        }),
        disabled: u == null || i || v >= 3,
        onClick: e,
      })),
      (t[56] = u),
      (t[57] = r),
      (t[58] = i),
      (t[59] = c),
      (t[60] = b),
      (t[61] = v),
      (t[62] = B));
  } else B = t[62];
  let V;
  t[66] !== F || t[67] !== z || t[68] !== B
    ? ((V = (0, Pi.jsxs)(`div`, {
        className: bi.zoomControls,
        children: [F, z, B],
      })),
      (t[66] = F),
      (t[67] = z),
      (t[68] = B),
      (t[69] = V))
    : (V = t[69]);
  let H = V,
    U = u != null,
    W;
  return (
    t[70] !== l ||
    t[71] !== m ||
    t[72] !== P ||
    t[73] !== S ||
    t[74] !== U ||
    t[75] !== H
      ? ((W = l({
          preview: P,
          zoomControls: H,
          hasCropError: m,
          canSave: U,
          saveCrop: S,
        })),
        (t[70] = l),
        (t[71] = m),
        (t[72] = P),
        (t[73] = S),
        (t[74] = U),
        (t[75] = H),
        (t[76] = W))
      : (W = t[76]),
    W
  );
}
function Ci(e, t) {
  let n = wi(e, t);
  return {
    naturalHeight: t,
    naturalWidth: e,
    offsetX: Ti(e, n),
    offsetY: Ti(t, n),
    zoom: n,
  };
}
function wi(e, t) {
  return Math.max(Fi / e, Fi / t);
}
function Ti(e, t) {
  return (Fi - e * t) / 2;
}
function Ei(e, t, n) {
  return Math.min(0, Math.max(Fi - t * n, e));
}
function Di(e, t) {
  let n = (Fi / 2 - e.offsetX) / e.zoom,
    r = (Fi / 2 - e.offsetY) / e.zoom;
  return {
    ...e,
    offsetX: Ei(Fi / 2 - n * t, e.naturalWidth, t),
    offsetY: Ei(Fi / 2 - r * t, e.naturalHeight, t),
    zoom: t,
  };
}
async function Oi(e, t) {
  let n = await ki(e.dataUrl),
    r = document.createElement(`canvas`);
  ((r.height = Li), (r.width = Li));
  let i = r.getContext(`2d`);
  if (i == null) throw Error(`Unable to create profile photo crop canvas`);
  i.drawImage(
    n,
    -t.offsetX / t.zoom,
    -t.offsetY / t.zoom,
    Fi / t.zoom,
    Fi / t.zoom,
    0,
    0,
    Li,
    Li,
  );
  let a = ji(e.contentType),
    o = r.toDataURL(a, 0.92),
    s = await Ai(r, a);
  return { photo: new File([s], e.filename, { type: s.type }), previewUrl: o };
}
function ki(e) {
  return new Promise((t, n) => {
    let r = new Image();
    ((r.onload = () => {
      t(r);
    }),
      (r.onerror = () => {
        n(Error(`Unable to load profile photo`));
      }),
      (r.src = e));
  });
}
function Ai(e, t) {
  return new Promise((n, r) => {
    e.toBlob(
      (e) => {
        if (e == null) {
          r(Error(`Unable to crop profile photo`));
          return;
        }
        n(e);
      },
      t,
      0.92,
    );
  });
}
function ji(e) {
  return e === `image/png` || e === `image/webp` ? e : `image/jpeg`;
}
var Mi, Ni, Pi, Fi, Ii, Li, Ri, zi, Bi, Vi, Hi, Ui;
function Wi() {
  return (Wi = e(() => {
    ((Mi = r()),
      (Ni = t()),
      xi(),
      (Pi = n()),
      (Fi = 220),
      (Ii = 360),
      (Li = 512),
      (Ri = 70),
      (zi = Fi / 2),
      (Bi = Ii / 2),
      (Vi = 148),
      (Hi = 2),
      (Ui = `radial-gradient(circle at center, transparent 0 109.5px, black ${zi}px ${Vi}px, transparent ${Bi}px)`));
  }))();
}
function Gi(e) {
  let t = (0, Ki.c)(38),
    {
      field: n,
      value: r,
      formId: i,
      disabled: a,
      inert: o,
      error: s,
      isBioTooLong: c,
      maxLength: l,
      onChange: u,
      onCancel: d,
      intl: f,
      renderInput: p,
    } = e,
    m = `${i}-${n}`,
    h = n === `bio` && r.length >= l * 0.8,
    g,
    _;
  if (
    t[0] !== a ||
    t[1] !== s ||
    t[2] !== n ||
    t[3] !== i ||
    t[4] !== o ||
    t[5] !== m ||
    t[6] !== f ||
    t[7] !== c ||
    t[8] !== l ||
    t[9] !== d ||
    t[10] !== u ||
    t[11] !== p ||
    t[12] !== h ||
    t[13] !== r
  ) {
    let e =
        n === `bio`
          ? f.formatMessage({
              id: `profile.bioInputLabel`,
              defaultMessage: `Bio`,
              description: `Label for the personal biography in the profile editor`,
            })
          : f.formatMessage({
              id: `profile.nameInputLabel`,
              defaultMessage: `Display name`,
              description: `Accessible label for the editable profile display name`,
            }),
      v;
    t[16] !== n || t[17] !== u
      ? ((v = (e) =>
          u(
            n === `bio`
              ? e.target.value.replace(/\r\n|[\r\n\u2028\u2029]/g, ` `)
              : e.target.value,
          )),
        (t[16] = n),
        (t[17] = u),
        (t[18] = v))
      : (v = t[18]);
    let y;
    t[19] !== a || t[20] !== n || t[21] !== d
      ? ((y = (e) => {
          e.nativeEvent.isComposing ||
            (n === `bio` && e.key === `Enter` && e.preventDefault(),
            e.key === `Escape` &&
              !a &&
              (e.preventDefault(), e.stopPropagation(), d()));
        }),
        (t[19] = a),
        (t[20] = n),
        (t[21] = d),
        (t[22] = y))
      : (y = t[22]);
    let b = {
      id: m,
      name: n,
      form: i,
      value: r,
      disabled: a,
      inert: o,
      maxLength: l,
      "aria-label": e,
      "aria-describedby":
        s == null ? (h ? `${m}-count` : void 0) : `${m}-error`,
      "aria-invalid": s != null || (n === `bio` && c),
      autoComplete: `off`,
      spellCheck: n === `bio`,
      placeholder:
        n === `bio`
          ? f.formatMessage({
              id: `profile.edit.bioPlaceholder`,
              defaultMessage: `A little about you`,
              description: `Placeholder for an empty biography while editing a profile inline`,
            })
          : e,
      onChange: v,
      onKeyDown: y,
    };
    ((g = J.inlineField),
      (_ = p
        ? p(b)
        : n === `bio`
          ? (0, qi.jsx)(kt, { ...b, multiline: !0 })
          : (0, qi.jsx)(kt, { ...b })),
      (t[0] = a),
      (t[1] = s),
      (t[2] = n),
      (t[3] = i),
      (t[4] = o),
      (t[5] = m),
      (t[6] = f),
      (t[7] = c),
      (t[8] = l),
      (t[9] = d),
      (t[10] = u),
      (t[11] = p),
      (t[12] = h),
      (t[13] = r),
      (t[14] = g),
      (t[15] = _));
  } else ((g = t[14]), (_ = t[15]));
  let v;
  t[23] !== s || t[24] !== m
    ? ((v =
        s != null &&
        (0, qi.jsx)(`span`, {
          id: `${m}-error`,
          className: J.inlineError,
          role: `alert`,
          children: s,
        })),
      (t[23] = s),
      (t[24] = m),
      (t[25] = v))
    : (v = t[25]);
  let y;
  t[26] !== m ||
  t[27] !== f ||
  t[28] !== c ||
  t[29] !== l ||
  t[30] !== h ||
  t[31] !== r
    ? ((y =
        h &&
        (0, qi.jsx)(`span`, {
          id: `${m}-count`,
          className: `${J.inlineCount} ${c ? J.inlineError : J.inlineStatus}`,
          role: `status`,
          children: f.formatMessage(
            {
              id: `profile.bioCharacterCount`,
              defaultMessage: `{count, number}/{limit, number} characters`,
              description: `Character count shown near the profile bio limit; count includes spaces, and limit is the maximum allowed length`,
            },
            { count: r.length, limit: l },
          ),
        })),
      (t[26] = m),
      (t[27] = f),
      (t[28] = c),
      (t[29] = l),
      (t[30] = h),
      (t[31] = r),
      (t[32] = y))
    : (y = t[32]);
  let b;
  return (
    t[33] !== g || t[34] !== _ || t[35] !== v || t[36] !== y
      ? ((b = (0, qi.jsxs)(`span`, { className: g, children: [_, v, y] })),
        (t[33] = g),
        (t[34] = _),
        (t[35] = v),
        (t[36] = y),
        (t[37] = b))
      : (b = t[37]),
    b
  );
}
var Ki, qi;
function Ji() {
  return (Ji = e(() => {
    ((Ki = r()), Nt(), wt(), (qi = n()));
  }))();
}
function Yi(e) {
  let t = (0, Xi.c)(11),
    {
      children: n,
      className: r,
      visible: i,
      animate: a,
      reducedMotion: o,
      Presence: s,
      MotionDiv: c,
    } = e;
  if (!(a === void 0 || a)) return i ? n : null;
  let l = !i,
    u = !i,
    d;
  t[0] !== c || t[1] !== s || t[2] !== n || t[3] !== o || t[4] !== i
    ? ((d = o
        ? i && (0, Zi.jsx)(de, { children: n })
        : (0, Zi.jsx)(s, {
            initial: !1,
            children:
              i &&
              (0, Zi.jsx)(c, {
                ...Qi,
                children: (0, Zi.jsx)(de, { children: n }),
              }),
          })),
      (t[0] = c),
      (t[1] = s),
      (t[2] = n),
      (t[3] = o),
      (t[4] = i),
      (t[5] = d))
    : (d = t[5]);
  let f;
  return (
    t[6] !== r || t[7] !== l || t[8] !== u || t[9] !== d
      ? ((f = (0, Zi.jsx)(`div`, {
          className: r,
          "aria-hidden": l,
          inert: u,
          children: d,
        })),
        (t[6] = r),
        (t[7] = l),
        (t[8] = u),
        (t[9] = d),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
var Xi, Zi, Qi;
function $i() {
  return ($i = e(() => {
    ((Xi = r()),
      _e(),
      (Zi = n()),
      (Qi = {
        initial: { height: 0, opacity: 0, overflow: `hidden` },
        animate: {
          height: `auto`,
          opacity: 1,
          transitionEnd: { overflow: `visible` },
        },
        exit: { height: 0, opacity: 0, overflow: `hidden` },
        transition: { duration: 0.3, ease: [0.19, 1, 0.22, 1] },
      }));
  }))();
}
var ea, ta, na, ra;
function ia() {
  return (ia = e(() => {
    ((ea = `_container_17f6a_1`),
      (ta = `_artwork_17f6a_8`),
      (na = `_skillName_17f6a_36`),
      (ra = { container: ea, artwork: ta, skillName: na }));
  }))();
}
function aa(e) {
  let t = (0, oa.c)(86),
    { allowSkills: n, skillName: r, skillIcon: i } = e,
    a = (0, sa.useId)(),
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = (e) => `url(#${a}-${e})`), (t[0] = a), (t[1] = o));
  let s = o,
    c = s(`clip0`),
    l = s(`filter0_d`),
    u = s(`clip1`),
    d;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(`rect`, {
        x: `9`,
        y: `14.082`,
        width: `84`,
        height: `56`,
        rx: `10`,
        transform: `rotate(-10 9 14.082)`,
        fill: `var(--profile-illustration-surface)`,
      })),
      (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] !== n || t[4] !== r
    ? ((f =
        n && r == null
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(`rect`, {
                  x: `23.3394`,
                  y: `49.3359`,
                  width: `67`,
                  height: `6`,
                  rx: `3`,
                  transform: `rotate(-10 23.3394 49.3359)`,
                  fill: `var(--profile-illustration-placeholder)`,
                }),
                (0, Q.jsxs)(`g`, {
                  children: [
                    (0, Q.jsx)(`path`, {
                      d: `M27.4302 28.3024L29.3305 39.0798C29.32 39.0814 29.3095 39.0839 29.2988 39.0854C28.8763 39.1521 28.4664 39.0967 28.0704 38.9184L23.8479 37.0096C23.51 36.8521 23.2267 36.6302 22.998 36.345C22.777 36.0583 22.6341 35.7341 22.5704 35.3732L21.0025 26.4816C20.943 26.1437 20.96 25.8138 21.0536 25.4927L27.4302 28.3024Z`,
                      fill: `#FFD400`,
                    }),
                    (0, Q.jsx)(`path`, {
                      d: `M34.7977 21.7115C35.0163 21.9832 35.1565 22.2922 35.2175 22.6383L36.7873 31.5414C36.8523 31.9099 36.8198 32.2762 36.6902 32.6402C36.568 33.0031 36.3621 33.3109 36.0731 33.5635L30.4383 38.5593C30.1177 38.8427 29.7486 39.0164 29.3305 39.081L27.4281 28.2922L34.7733 21.6813C34.7814 21.6914 34.7898 21.7012 34.7977 21.7115Z`,
                      fill: `#F75858`,
                    }),
                    (0, Q.jsx)(`path`, {
                      d: `M36.7874 31.5417C36.8523 31.9102 36.8199 32.2764 36.6903 32.6405C36.5681 33.0033 36.3621 33.3111 36.0731 33.5638L30.4384 38.5596C30.1178 38.843 29.7487 39.0167 29.3305 39.0813L28.4152 33.8905L35.7604 27.2796C35.7706 27.2875 35.9999 27.0756 35.9999 27.0756L36.7874 31.5417Z`,
                      fill: `#8166E1`,
                    }),
                    (0, Q.jsx)(`path`, {
                      d: `M28.4173 33.9012L29.3305 39.0805C29.3199 39.0821 29.3094 39.0846 29.2988 39.0861C28.8763 39.1528 28.4663 39.0974 28.0704 38.9191L23.8479 37.0103C23.51 36.8527 23.2267 36.6309 22.998 36.3457C22.777 36.059 22.634 35.7348 22.5704 35.3739L21.7998 31.0039L28.4173 33.9012Z`,
                      fill: `#BDAAFF`,
                    }),
                    (0, Q.jsx)(`path`, {
                      d: `M21.0537 25.4936C21.0642 25.4574 21.0756 25.4208 21.0881 25.3848C21.2103 25.0221 21.4163 24.7141 21.7052 24.4615L27.3096 19.4947C27.6309 19.2053 28.0036 19.0273 28.4262 18.9606C28.8473 18.8864 29.2559 18.938 29.6517 19.1162L33.9874 21.0742C34.3041 21.2198 34.5653 21.423 34.7726 21.6811L27.4283 28.2919L27.4303 28.3034L21.0537 25.4936Z`,
                      fill: `#FFA43D`,
                    }),
                  ],
                }),
              ],
            })
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(`g`, {
                  children: (0, Q.jsx)(`rect`, {
                    x: `29.4189`,
                    y: `17.5898`,
                    width: `45`,
                    height: `6`,
                    rx: `3`,
                    transform: `rotate(-10 29.4189 17.5898)`,
                    fill: `var(--profile-illustration-placeholder)`,
                  }),
                }),
                (0, Q.jsxs)(`g`, {
                  children: [
                    (0, Q.jsxs)(`g`, {
                      children: [
                        (0, Q.jsx)(`circle`, {
                          cx: `55.2279`,
                          cy: `32.0387`,
                          r: `9`,
                          transform: `rotate(-10 55.2279 32.0387)`,
                          fill: `#CDF3FF`,
                        }),
                        (0, Q.jsx)(`path`, {
                          fillRule: `evenodd`,
                          clipRule: `evenodd`,
                          d: `M53.4916 22.1893C58.93 21.2304 64.1173 24.8626 65.0762 30.3009C66.0351 35.7392 62.4029 40.9265 56.9646 41.8855C51.5263 42.8444 46.339 39.2122 45.38 33.7739C44.4211 28.3355 48.0533 23.1482 53.4916 22.1893ZM52.6166 33.5133C53.5381 37.8972 55.0967 40.184 56.6173 39.9158C58.1379 39.6477 58.8204 36.9658 58.1869 32.5311L52.6166 33.5133ZM47.5868 34.4002C48.3827 36.9884 50.4138 38.9348 52.8989 39.6919C51.9556 38.3233 51.1775 36.3554 50.6489 33.8602L47.5868 34.4002ZM60.1546 32.1841C60.5113 34.7099 60.4523 36.8251 60.0339 38.4338C62.1106 36.8725 63.3541 34.3488 63.2167 31.6442L60.1546 32.1841ZM50.4212 25.6401C48.3447 27.2015 47.1022 29.7261 47.2395 32.4306L50.3016 31.8906C49.9449 29.3646 50.0026 27.2489 50.4212 25.6401ZM53.8389 24.1589C52.3183 24.427 51.6359 27.1089 52.2693 31.5437L57.8396 30.5615C56.9181 26.1775 55.3596 23.8908 53.8389 24.1589ZM57.5562 24.382C58.4998 25.7507 59.2785 27.7187 59.8073 30.2145L62.8695 29.6746C62.0734 27.0859 60.0418 25.1389 57.5562 24.382Z`,
                          fill: `#41CEF9`,
                        }),
                      ],
                    }),
                    (0, Q.jsx)(`path`, {
                      opacity: `0.5`,
                      d: `M47.5781 55.8467C47.0934 55.9322 46.7882 55.7539 46.5477 55.2668L44.4146 50.9307C44.3369 50.76 44.2925 50.6429 44.2701 50.5159C44.206 50.1524 44.444 49.8486 44.8537 49.7764C45.2114 49.7133 45.4731 49.8814 45.6299 50.2643L47.3882 54.2975L47.4171 54.2925L47.751 49.9438C47.7738 49.4995 48.0158 49.2188 48.4544 49.1415C48.8872 49.0652 49.2038 49.2414 49.3782 49.6569L51.1851 53.6281L51.2197 53.6219L51.4915 49.2247C51.5079 48.8113 51.6915 48.5707 52.0435 48.5086C52.4532 48.4364 52.774 48.6357 52.8381 48.9992C52.8604 49.1262 52.8587 49.2514 52.8373 49.4337L52.3238 54.2483C52.268 54.7758 52.027 55.0622 51.5423 55.1477C51.0287 55.2383 50.7131 55.0678 50.4878 54.5661L48.7599 50.9082L48.7311 50.9133L48.3595 54.9473C48.3269 55.4707 48.0743 55.7592 47.5781 55.8467ZM57.0838 54.1706C56.5991 54.2561 56.2939 54.0778 56.0534 53.5907L53.9203 49.2546C53.8426 49.0839 53.7982 48.9668 53.7758 48.8398C53.7117 48.4763 53.9497 48.1725 54.3594 48.1003C54.7171 48.0372 54.9788 48.2053 55.1356 48.5881L56.8939 52.6214L56.9228 52.6163L57.2567 48.2677C57.2795 47.8234 57.5215 47.5427 57.9601 47.4654C58.3929 47.3891 58.7095 47.5653 58.8839 47.9808L60.6908 51.9519L60.7254 51.9458L60.9972 47.5486C61.0136 47.1352 61.1972 46.8946 61.5492 46.8325C61.9589 46.7603 62.2797 46.9596 62.3438 47.3231C62.3661 47.45 62.3644 47.5753 62.343 47.7576L61.8295 52.5722C61.7737 53.0997 61.5327 53.3861 61.048 53.4716C60.5344 53.5621 60.2188 53.3917 59.9935 52.89L58.2657 49.2321L58.2368 49.2372L57.8652 53.2712C57.8326 53.7946 57.58 54.0831 57.0838 54.1706ZM66.5895 52.4945C66.1048 52.58 65.7996 52.4017 65.5591 51.9146L63.426 47.5785C63.3483 47.4078 63.3039 47.2906 63.2815 47.1637C63.2174 46.8002 63.4554 46.4964 63.8651 46.4242C64.2228 46.3611 64.4845 46.5291 64.6413 46.912L66.3996 50.9453L66.4285 50.9402L66.7624 46.5916C66.7852 46.1473 67.0272 45.8666 67.4658 45.7893C67.8986 45.713 68.2152 45.8892 68.3896 46.3047L70.1965 50.2758L70.2311 50.2697L70.5029 45.8725C70.5193 45.4591 70.7029 45.2185 71.0549 45.1564C71.4646 45.0842 71.7854 45.2835 71.8495 45.647C71.8719 45.7739 71.8701 45.8992 71.8487 46.0815L71.3352 50.8961C71.2794 51.4236 71.0384 51.71 70.5537 51.7955C70.0401 51.886 69.7245 51.7156 69.4992 51.2139L67.7714 47.556L67.7425 47.5611L67.3709 51.5951C67.3383 52.1185 67.0857 52.407 66.5895 52.4945Z`,
                      fill: `var(--profile-illustration-label)`,
                    }),
                  ],
                }),
              ],
            })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] !== u || t[7] !== f
    ? ((p = (0, Q.jsxs)(`g`, { clipPath: u, children: [d, f] })),
      (t[6] = u),
      (t[7] = f),
      (t[8] = p))
    : (p = t[8]);
  let m;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(`rect`, {
        x: `8.42077`,
        y: `13.6765`,
        width: `85`,
        height: `57`,
        rx: `10.5`,
        transform: `rotate(-10 8.42077 13.6765)`,
        stroke: `var(--profile-illustration-border)`,
      })),
      (t[9] = m))
    : (m = t[9]);
  let h;
  t[10] !== l || t[11] !== p
    ? ((h = (0, Q.jsxs)(`g`, { filter: l, children: [p, m] })),
      (t[10] = l),
      (t[11] = p),
      (t[12] = h))
    : (h = t[12]);
  let g = s(`filter1_d`),
    _ = s(`clip2`),
    v,
    y,
    b;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Q.jsx)(`rect`, {
        x: `96.4609`,
        y: `-0.503906`,
        width: `84`,
        height: `56`,
        rx: `10`,
        transform: `rotate(10 96.4609 -0.503906)`,
        fill: `var(--profile-illustration-surface)`,
      })),
      (y = (0, Q.jsx)(`g`, {
        children: (0, Q.jsx)(`rect`, {
          x: `114.449`,
          y: `9.77734`,
          width: `45`,
          height: `6`,
          rx: `3`,
          transform: `rotate(10 114.449 9.77734)`,
          fill: `var(--profile-illustration-placeholder)`,
        }),
      })),
      (b = (0, Q.jsxs)(`g`, {
        children: [
          (0, Q.jsxs)(`g`, {
            children: [
              (0, Q.jsx)(`circle`, {
                cx: `133.759`,
                cy: `32.18`,
                r: `9`,
                transform: `rotate(10 133.759 32.18)`,
                fill: `#CDF3FF`,
              }),
              (0, Q.jsx)(`path`, {
                fillRule: `evenodd`,
                clipRule: `evenodd`,
                d: `M135.496 22.3302C140.934 23.2892 144.566 28.4765 143.607 33.9148C142.648 39.3531 137.461 42.9853 132.023 42.0264C126.584 41.0675 122.952 35.8802 123.911 30.4418C124.87 25.0035 130.057 21.3713 135.496 22.3302ZM130.8 32.672C130.167 37.1067 130.849 39.7886 132.37 40.0568C133.891 40.3249 135.449 38.0382 136.371 33.6542L130.8 32.672ZM125.77 31.7851C125.633 34.4895 126.876 37.0132 128.952 38.5746C128.534 36.9659 128.476 34.8506 128.833 32.3251L125.77 31.7851ZM138.338 34.0012C137.81 36.4966 137.031 38.4641 136.087 39.8327C138.573 39.0758 140.604 37.1296 141.4 34.5411L138.338 34.0012ZM131.43 24.5228C128.945 25.2798 126.914 27.2271 126.118 29.8155L129.18 30.3554C129.709 27.8598 130.486 25.8914 131.43 24.5228ZM135.148 24.2998C133.628 24.0317 132.069 26.3185 131.148 30.7024L136.718 31.6846C137.351 27.2499 136.669 24.568 135.148 24.2998ZM138.565 25.7809C138.984 27.3897 139.042 29.5054 138.686 32.0316L141.748 32.5715C141.885 29.8667 140.642 27.3422 138.565 25.7809Z`,
                fill: `#41CEF9`,
              }),
            ],
          }),
          (0, Q.jsx)(`path`, {
            opacity: `0.5`,
            d: `M118.428 51.9357C117.943 51.8503 117.717 51.5784 117.658 51.0384L117.136 46.2343C117.122 46.0472 117.12 45.922 117.142 45.795C117.207 45.4315 117.534 45.2275 117.944 45.2997C118.302 45.3628 118.49 45.6102 118.506 46.0236L118.779 50.4151L118.808 50.4201L120.609 46.448C120.782 46.0382 121.106 45.8573 121.544 45.9346C121.977 46.0109 122.215 46.2848 122.236 46.7349L122.576 51.0846L122.611 51.0907L124.37 47.0516C124.527 46.6687 124.782 46.5054 125.134 46.5675C125.543 46.6397 125.777 46.9367 125.712 47.3002C125.69 47.4272 125.646 47.5443 125.563 47.7082L123.434 52.0569C123.201 52.5335 122.877 52.7202 122.392 52.6347C121.878 52.5442 121.64 52.2761 121.6 51.7276L121.227 47.6993L121.198 47.6942L119.47 51.3579C119.26 51.8385 118.924 52.0232 118.428 51.9357ZM127.933 53.6118C127.449 53.5264 127.223 53.2545 127.163 52.7145L126.642 47.9104C126.627 47.7233 126.626 47.5981 126.648 47.4712C126.712 47.1076 127.04 46.9036 127.449 46.9758C127.807 47.0389 127.996 47.2863 128.012 47.6997L128.285 52.0912L128.314 52.0963L130.115 48.1241C130.288 47.7144 130.612 47.5334 131.05 47.6107C131.483 47.687 131.72 47.9609 131.742 48.411L132.082 52.7607L132.116 52.7668L133.876 48.7277C134.032 48.3448 134.287 48.1815 134.639 48.2436C135.049 48.3158 135.282 48.6128 135.218 48.9763C135.196 49.1033 135.151 49.2204 135.069 49.3843L132.94 53.733C132.707 54.2096 132.382 54.3963 131.898 54.3108C131.384 54.2203 131.146 53.9522 131.106 53.4037L130.733 49.3754L130.704 49.3703L128.975 53.034C128.766 53.5147 128.43 53.6993 127.933 53.6118ZM137.439 55.288C136.954 55.2025 136.729 54.9306 136.669 54.3906L136.148 49.5865C136.133 49.3995 136.131 49.2742 136.154 49.1473C136.218 48.7837 136.545 48.5797 136.955 48.6519C137.313 48.715 137.501 48.9624 137.518 49.3758L137.791 53.7673L137.819 53.7724L139.62 49.8002C139.794 49.3905 140.117 49.2095 140.556 49.2868C140.989 49.3631 141.226 49.637 141.248 50.0871L141.587 54.4368L141.622 54.4429L143.381 50.4038C143.538 50.0209 143.793 49.8576 144.145 49.9197C144.555 49.9919 144.788 50.2889 144.724 50.6524C144.701 50.7794 144.657 50.8965 144.575 51.0604L142.445 55.4091C142.212 55.8857 141.888 56.0724 141.403 55.987C140.89 55.8964 140.651 55.6283 140.611 55.0798L140.239 51.0515L140.21 51.0465L138.481 54.7101C138.271 55.1908 137.935 55.3755 137.439 55.288Z`,
            fill: `var(--profile-illustration-label)`,
          }),
        ],
      })),
      (t[13] = v),
      (t[14] = y),
      (t[15] = b))
    : ((v = t[13]), (y = t[14]), (b = t[15]));
  let x;
  t[16] === _
    ? (x = t[17])
    : ((x = (0, Q.jsxs)(`g`, { clipPath: _, children: [v, y, b] })),
      (t[16] = _),
      (t[17] = x));
  let S;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Q.jsx)(`rect`, {
        x: `96.0554`,
        y: `-1.08313`,
        width: `85`,
        height: `57`,
        rx: `10.5`,
        transform: `rotate(10 96.0554 -1.08313)`,
        stroke: `var(--profile-illustration-border)`,
      })),
      (t[18] = S))
    : (S = t[18]);
  let C;
  t[19] !== g || t[20] !== x
    ? ((C = (0, Q.jsxs)(`g`, { filter: g, children: [x, S] })),
      (t[19] = g),
      (t[20] = x),
      (t[21] = C))
    : (C = t[21]);
  let w;
  t[22] !== C || t[23] !== c || t[24] !== h
    ? ((w = (0, Q.jsxs)(`g`, { clipPath: c, children: [h, C] })),
      (t[22] = C),
      (t[23] = c),
      (t[24] = h),
      (t[25] = w))
    : (w = t[25]);
  let T = s(`filter2_d`),
    E,
    D;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Q.jsx)(`rect`, {
        x: `42`,
        y: `3`,
        width: `104`,
        height: `65`,
        rx: `12`,
        fill: `var(--profile-illustration-surface)`,
      })),
      (D = (0, Q.jsx)(`rect`, {
        x: `41.5`,
        y: `2.5`,
        width: `105`,
        height: `66`,
        rx: `12.5`,
        stroke: `var(--profile-illustration-border)`,
      })),
      (t[26] = E),
      (t[27] = D))
    : ((E = t[26]), (D = t[27]));
  let O;
  t[28] !== i || t[29] !== r
    ? ((O =
        r == null
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(`g`, {
                  children: (0, Q.jsx)(`rect`, {
                    x: `71.5`,
                    y: `10`,
                    width: `45`,
                    height: `6`,
                    rx: `3`,
                    fill: `var(--profile-illustration-placeholder)`,
                  }),
                }),
                (0, Q.jsxs)(`g`, {
                  children: [
                    (0, Q.jsxs)(`g`, {
                      children: [
                        (0, Q.jsx)(`circle`, {
                          cx: `94`,
                          cy: `35`,
                          r: `9`,
                          fill: `#CDF3FF`,
                        }),
                        (0, Q.jsx)(`path`, {
                          fillRule: `evenodd`,
                          clipRule: `evenodd`,
                          d: `M94 25C99.5222 25 104 29.4778 104 35C104 40.5222 99.5222 45 94 45C88.4778 45 84 40.5222 84 35C84 29.4778 88.4778 25 94 25ZM91.1719 36C91.3181 40.4774 92.4559 43 94 43C95.5441 43 96.6819 40.4774 96.8281 36H91.1719ZM86.0645 36C86.3988 38.6871 88.0611 40.9567 90.377 42.1338C89.6856 40.6222 89.2611 38.5491 89.1738 36H86.0645ZM98.8262 36C98.7388 38.5493 98.3135 40.6221 97.6221 42.1338C99.9383 40.9568 101.601 38.6874 101.936 36H98.8262ZM90.377 27.8652C88.0609 29.0423 86.3988 31.3127 86.0645 34H89.1738C89.2612 31.4505 89.6854 29.3769 90.377 27.8652ZM94 27C92.4559 27 91.3181 29.5226 91.1719 34H96.8281C96.6819 29.5226 95.5441 27 94 27ZM97.6221 27.8652C98.3137 29.3769 98.7388 31.4502 98.8262 34H101.936C101.601 31.3124 99.9385 29.0422 97.6221 27.8652Z`,
                          fill: `#41CEF9`,
                        }),
                      ],
                    }),
                    (0, Q.jsx)(`path`, {
                      opacity: `0.5`,
                      d: `M82.332 57.1172C81.8398 57.1172 81.5703 56.8887 81.418 56.3672L80.0703 51.7266C80.0234 51.5449 80 51.4219 80 51.293C80 50.9238 80.2871 50.666 80.7031 50.666C81.0664 50.666 81.2949 50.877 81.3828 51.2812L82.4141 55.5586H82.4434L83.5273 51.334C83.627 50.9004 83.9141 50.666 84.3594 50.666C84.7988 50.666 85.0801 50.8945 85.1797 51.334L86.2695 55.5586H86.3047L87.3359 51.2754C87.4238 50.8711 87.6465 50.666 88.0039 50.666C88.4199 50.666 88.7012 50.918 88.7012 51.2871C88.7012 51.416 88.6777 51.5391 88.625 51.7148L87.2832 56.3672C87.1367 56.877 86.8496 57.1172 86.3574 57.1172C85.8359 57.1172 85.5547 56.8945 85.4199 56.3613L84.3535 52.459H84.3242L83.2578 56.3672C83.1348 56.877 82.8359 57.1172 82.332 57.1172ZM91.9844 57.1172C91.4922 57.1172 91.2227 56.8887 91.0703 56.3672L89.7227 51.7266C89.6758 51.5449 89.6523 51.4219 89.6523 51.293C89.6523 50.9238 89.9395 50.666 90.3555 50.666C90.7188 50.666 90.9473 50.877 91.0352 51.2812L92.0664 55.5586H92.0957L93.1797 51.334C93.2793 50.9004 93.5664 50.666 94.0117 50.666C94.4512 50.666 94.7324 50.8945 94.832 51.334L95.9219 55.5586H95.957L96.9883 51.2754C97.0762 50.8711 97.2988 50.666 97.6562 50.666C98.0723 50.666 98.3535 50.918 98.3535 51.2871C98.3535 51.416 98.3301 51.5391 98.2773 51.7148L96.9355 56.3672C96.7891 56.877 96.502 57.1172 96.0098 57.1172C95.4883 57.1172 95.207 56.8945 95.0723 56.3613L94.0059 52.459H93.9766L92.9102 56.3672C92.7871 56.877 92.4883 57.1172 91.9844 57.1172ZM101.637 57.1172C101.145 57.1172 100.875 56.8887 100.723 56.3672L99.375 51.7266C99.3281 51.5449 99.3047 51.4219 99.3047 51.293C99.3047 50.9238 99.5918 50.666 100.008 50.666C100.371 50.666 100.6 50.877 100.688 51.2812L101.719 55.5586H101.748L102.832 51.334C102.932 50.9004 103.219 50.666 103.664 50.666C104.104 50.666 104.385 50.8945 104.484 51.334L105.574 55.5586H105.609L106.641 51.2754C106.729 50.8711 106.951 50.666 107.309 50.666C107.725 50.666 108.006 50.918 108.006 51.2871C108.006 51.416 107.982 51.5391 107.93 51.7148L106.588 56.3672C106.441 56.877 106.154 57.1172 105.662 57.1172C105.141 57.1172 104.859 56.8945 104.725 56.3613L103.658 52.459H103.629L102.562 56.3672C102.439 56.877 102.141 57.1172 101.637 57.1172Z`,
                      fill: `var(--profile-illustration-label)`,
                    }),
                  ],
                }),
              ],
            })
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                i == null
                  ? (0, Q.jsxs)(`g`, {
                      children: [
                        (0, Q.jsx)(`path`, {
                          d: `M59.6523 22.4219V34.3604C59.6407 34.3601 59.6289 34.3608 59.6172 34.3604C59.1506 34.352 58.7207 34.2148 58.3291 33.9482L54.1543 31.0977C53.8212 30.8644 53.5588 30.5724 53.3672 30.2227C53.184 29.8728 53.0919 29.4974 53.0918 29.0977V19.248C53.0918 18.8737 53.1726 18.5226 53.334 18.1953L59.6523 22.4219Z`,
                          fill: `#FFD400`,
                        }),
                        (0, Q.jsx)(`path`, {
                          d: `M68.8164 16.7363C68.9997 17.0697 69.0918 17.4282 69.0918 17.8115V27.6738C69.0918 28.082 68.9875 28.4694 68.7793 28.8359C68.5793 29.2026 68.2997 29.4943 67.9414 29.7109L60.9414 34.0107C60.5433 34.2545 60.1138 34.3711 59.6523 34.3613V22.4102L68.7959 16.6992C68.8027 16.7116 68.8098 16.7238 68.8164 16.7363Z`,
                          fill: `#F75858`,
                        }),
                        (0, Q.jsx)(`path`, {
                          d: `M69.0918 27.6738C69.0918 28.082 68.9875 28.4694 68.7793 28.8359C68.5793 29.2026 68.2997 29.4943 67.9414 29.7109L60.9414 34.0107C60.5433 34.2545 60.1138 34.3711 59.6523 34.3613V28.6113L68.7959 22.9004C68.8053 22.9108 69.0918 22.7266 69.0918 22.7266V27.6738Z`,
                          fill: `#8166E1`,
                        }),
                        (0, Q.jsx)(`path`, {
                          d: `M59.6523 28.624V34.3613C59.6407 34.3611 59.6289 34.3617 59.6172 34.3613C59.1506 34.353 58.7207 34.2158 58.3291 33.9492L54.1543 31.0986C53.8212 30.8654 53.5588 30.5734 53.3672 30.2236C53.184 29.8738 53.0919 29.4984 53.0918 29.0986V24.2578L59.6523 28.624Z`,
                          fill: `#BDAAFF`,
                        }),
                        (0, Q.jsx)(`path`, {
                          d: `M53.334 18.1967C53.3522 18.1598 53.3713 18.1227 53.3916 18.0863C53.5916 17.7198 53.8712 17.428 54.2295 17.2113L61.1914 12.9369C61.5914 12.6869 62.0255 12.5663 62.4922 12.5746C62.9587 12.5747 63.3878 12.7075 63.7793 12.974L68.0664 15.8988C68.379 16.1152 68.6211 16.383 68.7949 16.6996L59.6523 22.4106V22.4233L53.334 18.1967Z`,
                          fill: `#FFA43D`,
                        }),
                      ],
                    })
                  : (0, Q.jsx)(`foreignObject`, {
                      x: `50`,
                      y: `11`,
                      width: `24`,
                      height: `24`,
                      children: i,
                    }),
                (0, Q.jsx)(`foreignObject`, {
                  x: `50`,
                  y: `45`,
                  width: `88`,
                  height: `13`,
                  children: (0, Q.jsx)(`div`, {
                    className: ra.skillName,
                    children: r,
                  }),
                }),
              ],
            })),
      (t[28] = i),
      (t[29] = r),
      (t[30] = O))
    : (O = t[30]);
  let k;
  t[31] !== T || t[32] !== O
    ? ((k = (0, Q.jsxs)(`g`, { filter: T, children: [E, D, O] })),
      (t[31] = T),
      (t[32] = O),
      (t[33] = k))
    : (k = t[33]);
  let A;
  t[34] !== w || t[35] !== k
    ? ((A = (0, Q.jsxs)(`g`, { children: [w, k] })),
      (t[34] = w),
      (t[35] = k),
      (t[36] = A))
    : (A = t[36]);
  let j = `${a}-filter0_d`,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Q.jsx)(`feFlood`, {
        floodOpacity: `0`,
        result: `BackgroundImageFix`,
      })),
      (N = (0, Q.jsx)(`feColorMatrix`, {
        in: `SourceAlpha`,
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
        result: `hardAlpha`,
      })),
      (P = (0, Q.jsx)(`feMorphology`, {
        radius: `2`,
        operator: `erode`,
        in: `SourceAlpha`,
        result: `effect1_dropShadow_5896_79759`,
      })),
      (F = (0, Q.jsx)(`feOffset`, { dy: `2` })),
      (I = (0, Q.jsx)(`feGaussianBlur`, { stdDeviation: `3` })),
      (L = (0, Q.jsx)(`feColorMatrix`, {
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0`,
      })),
      (R = (0, Q.jsx)(`feBlend`, {
        mode: `normal`,
        in2: `BackgroundImageFix`,
        result: `effect1_dropShadow_5896_79759`,
      })),
      (z = (0, Q.jsx)(`feBlend`, {
        mode: `normal`,
        in: `SourceGraphic`,
        in2: `effect1_dropShadow_5896_79759`,
        result: `shape`,
      })),
      (t[37] = M),
      (t[38] = N),
      (t[39] = P),
      (t[40] = F),
      (t[41] = I),
      (t[42] = L),
      (t[43] = R),
      (t[44] = z))
    : ((M = t[37]),
      (N = t[38]),
      (P = t[39]),
      (F = t[40]),
      (I = t[41]),
      (L = t[42]),
      (R = t[43]),
      (z = t[44]));
  let B;
  t[45] === j
    ? (B = t[46])
    : ((B = (0, Q.jsxs)(`filter`, {
        id: j,
        x: `5`,
        y: `-2.50391`,
        width: `100.448`,
        height: `77.7344`,
        filterUnits: `userSpaceOnUse`,
        colorInterpolationFilters: `sRGB`,
        children: [M, N, P, F, I, L, R, z],
      })),
      (t[45] = j),
      (t[46] = B));
  let V = `${a}-filter1_d`,
    H,
    U,
    W,
    G,
    ee,
    te,
    ne,
    K;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, Q.jsx)(`feFlood`, {
        floodOpacity: `0`,
        result: `BackgroundImageFix`,
      })),
      (U = (0, Q.jsx)(`feColorMatrix`, {
        in: `SourceAlpha`,
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
        result: `hardAlpha`,
      })),
      (W = (0, Q.jsx)(`feMorphology`, {
        radius: `2`,
        operator: `erode`,
        in: `SourceAlpha`,
        result: `effect1_dropShadow_5896_79759`,
      })),
      (G = (0, Q.jsx)(`feOffset`, { dy: `2` })),
      (ee = (0, Q.jsx)(`feGaussianBlur`, { stdDeviation: `3` })),
      (te = (0, Q.jsx)(`feColorMatrix`, {
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0`,
      })),
      (ne = (0, Q.jsx)(`feBlend`, {
        mode: `normal`,
        in2: `BackgroundImageFix`,
        result: `effect1_dropShadow_5896_79759`,
      })),
      (K = (0, Q.jsx)(`feBlend`, {
        mode: `normal`,
        in: `SourceGraphic`,
        in2: `effect1_dropShadow_5896_79759`,
        result: `shape`,
      })),
      (t[47] = H),
      (t[48] = U),
      (t[49] = W),
      (t[50] = G),
      (t[51] = ee),
      (t[52] = te),
      (t[53] = ne),
      (t[54] = K))
    : ((H = t[47]),
      (U = t[48]),
      (W = t[49]),
      (G = t[50]),
      (ee = t[51]),
      (te = t[52]),
      (ne = t[53]),
      (K = t[54]));
  let q;
  t[55] === V
    ? (q = t[56])
    : ((q = (0, Q.jsxs)(`filter`, {
        id: V,
        x: `82.7363`,
        y: `-2.50391`,
        width: `100.448`,
        height: `77.7344`,
        filterUnits: `userSpaceOnUse`,
        colorInterpolationFilters: `sRGB`,
        children: [H, U, W, G, ee, te, ne, K],
      })),
      (t[55] = V),
      (t[56] = q));
  let re = `${a}-filter2_d`,
    ie,
    ae,
    oe,
    se,
    ce,
    le,
    ue,
    de;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, Q.jsx)(`feFlood`, {
        floodOpacity: `0`,
        result: `BackgroundImageFix`,
      })),
      (ae = (0, Q.jsx)(`feColorMatrix`, {
        in: `SourceAlpha`,
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
        result: `hardAlpha`,
      })),
      (oe = (0, Q.jsx)(`feMorphology`, {
        radius: `2`,
        operator: `erode`,
        in: `SourceAlpha`,
        result: `effect1_dropShadow_5896_79759`,
      })),
      (se = (0, Q.jsx)(`feOffset`, { dy: `2` })),
      (ce = (0, Q.jsx)(`feGaussianBlur`, { stdDeviation: `3` })),
      (le = (0, Q.jsx)(`feColorMatrix`, {
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0`,
      })),
      (ue = (0, Q.jsx)(`feBlend`, {
        mode: `normal`,
        in2: `BackgroundImageFix`,
        result: `effect1_dropShadow_5896_79759`,
      })),
      (de = (0, Q.jsx)(`feBlend`, {
        mode: `normal`,
        in: `SourceGraphic`,
        in2: `effect1_dropShadow_5896_79759`,
        result: `shape`,
      })),
      (t[57] = ie),
      (t[58] = ae),
      (t[59] = oe),
      (t[60] = se),
      (t[61] = ce),
      (t[62] = le),
      (t[63] = ue),
      (t[64] = de))
    : ((ie = t[57]),
      (ae = t[58]),
      (oe = t[59]),
      (se = t[60]),
      (ce = t[61]),
      (le = t[62]),
      (ue = t[63]),
      (de = t[64]));
  let fe;
  t[65] === re
    ? (fe = t[66])
    : ((fe = (0, Q.jsxs)(`filter`, {
        id: re,
        x: `37`,
        y: `0`,
        width: `114`,
        height: `75`,
        filterUnits: `userSpaceOnUse`,
        colorInterpolationFilters: `sRGB`,
        children: [ie, ae, oe, se, ce, le, ue, de],
      })),
      (t[65] = re),
      (t[66] = fe));
  let pe = `${a}-clip0`,
    me;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, Q.jsx)(`rect`, {
        width: `188`,
        height: `66`,
        fill: `var(--profile-illustration-surface)`,
        transform: `translate(0 3)`,
      })),
      (t[67] = me))
    : (me = t[67]);
  let he;
  t[68] === pe
    ? (he = t[69])
    : ((he = (0, Q.jsx)(`clipPath`, { id: pe, children: me })),
      (t[68] = pe),
      (t[69] = he));
  let ge = `${a}-clip1`,
    _e;
  t[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, Q.jsx)(`rect`, {
        x: `9`,
        y: `14.082`,
        width: `84`,
        height: `56`,
        rx: `10`,
        transform: `rotate(-10 9 14.082)`,
        fill: `var(--profile-illustration-surface)`,
      })),
      (t[70] = _e))
    : (_e = t[70]);
  let ve;
  t[71] === ge
    ? (ve = t[72])
    : ((ve = (0, Q.jsx)(`clipPath`, { id: ge, children: _e })),
      (t[71] = ge),
      (t[72] = ve));
  let ye = `${a}-clip2`,
    be;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, Q.jsx)(`rect`, {
        x: `96.4609`,
        y: `-0.503906`,
        width: `84`,
        height: `56`,
        rx: `10`,
        transform: `rotate(10 96.4609 -0.503906)`,
        fill: `var(--profile-illustration-surface)`,
      })),
      (t[73] = be))
    : (be = t[73]);
  let xe;
  t[74] === ye
    ? (xe = t[75])
    : ((xe = (0, Q.jsx)(`clipPath`, { id: ye, children: be })),
      (t[74] = ye),
      (t[75] = xe));
  let Se;
  t[76] !== B ||
  t[77] !== q ||
  t[78] !== fe ||
  t[79] !== he ||
  t[80] !== ve ||
  t[81] !== xe
    ? ((Se = (0, Q.jsxs)(`defs`, { children: [B, q, fe, he, ve, xe] })),
      (t[76] = B),
      (t[77] = q),
      (t[78] = fe),
      (t[79] = he),
      (t[80] = ve),
      (t[81] = xe),
      (t[82] = Se))
    : (Se = t[82]);
  let Ce;
  return (
    t[83] !== A || t[84] !== Se
      ? ((Ce = (0, Q.jsxs)(`svg`, {
          className: ra.artwork,
          focusable: `false`,
          width: `188`,
          height: `75`,
          viewBox: `0 0 188 75`,
          fill: `none`,
          children: [A, Se],
        })),
        (t[83] = A),
        (t[84] = Se),
        (t[85] = Ce))
      : (Ce = t[85]),
    Ce
  );
}
var oa, sa, Q;
function ca() {
  return (ca = e(() => {
    ((oa = r()), (sa = t()), ia(), (Q = n()));
  }))();
}
function la(e) {
  let t = (0, ua.c)(3),
    { allowSkills: n, skillIcon: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, da.jsx)(`div`, {
          className: ra.container,
          "aria-hidden": `true`,
          children: (0, da.jsx)(aa, { allowSkills: n, skillIcon: r }),
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var ua, da;
function fa() {
  return (fa = e(() => {
    ((ua = r()), ca(), ia(), (da = n()));
  }))();
}
function pa(e) {
  let t = (0, ma.c)(139),
    { front: n, left: r, right: i, skillName: a, skillIcon: o } = e,
    s = (0, ha.useId)();
  if (n == null) {
    let e;
    return (
      t[0] !== o || t[1] !== a
        ? ((e = (0, $.jsx)(aa, {
            allowSkills: !0,
            skillName: a,
            skillIcon: o,
          })),
          (t[0] = o),
          (t[1] = a),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let c = n != null,
    l = c ? 52.5 : 66,
    u = c ? 65 : 76,
    d = (66 - l) / 2,
    f = (76 - u) / 2,
    p;
  t[3] === s
    ? (p = t[4])
    : ((p = (e) => `url(#${s}-${e})`), (t[3] = s), (t[4] = p));
  let m = p,
    h = c ? 78 : 91,
    g = c ? `0 3 188 78` : `0 0 188 91`,
    _ = m(`clip0_5891_79044`),
    v = m(`filter0_d_5891_79044`),
    y = `translate(0 ${d})`,
    b = m(`clip1_5891_79044`),
    x;
  t[5] === l
    ? (x = t[6])
    : ((x = (0, $.jsx)(`rect`, {
        x: `9`,
        y: `16.082`,
        width: `84`,
        height: l,
        rx: `10`,
        transform: `rotate(-10 9 16.082)`,
        fill: `var(--profile-illustration-surface)`,
      })),
      (t[5] = l),
      (t[6] = x));
  let S = c
      ? `translate(9 16.082) scale(${l / 66}) translate(-9 -16.082)`
      : void 0,
    C;
  t[7] === a
    ? (C = t[8])
    : ((C =
        a == null
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`rect`, {
                  x: `23.3394`,
                  y: `51.3359`,
                  width: `67`,
                  height: `6`,
                  rx: `3`,
                  transform: `rotate(-10 23.3394 51.3359)`,
                  fill: `var(--profile-illustration-placeholder)`,
                }),
                (0, $.jsx)(`rect`, {
                  x: `25.5967`,
                  y: `64.1367`,
                  width: `45`,
                  height: `6`,
                  rx: `3`,
                  transform: `rotate(-10 25.5967 64.1367)`,
                  fill: `var(--profile-illustration-placeholder)`,
                }),
                (0, $.jsx)(`path`, {
                  d: `M27.4302 30.3024L29.3305 41.0798C29.32 41.0814 29.3095 41.0839 29.2988 41.0854C28.8763 41.1521 28.4664 41.0967 28.0704 40.9184L23.8479 39.0096C23.51 38.8521 23.2267 38.6302 22.998 38.345C22.777 38.0583 22.6341 37.7341 22.5704 37.3732L21.0025 28.4816C20.943 28.1437 20.96 27.8138 21.0536 27.4927L27.4302 30.3024Z`,
                  fill: `#FFD400`,
                }),
                (0, $.jsx)(`path`, {
                  d: `M34.7977 23.7115C35.0163 23.9832 35.1565 24.2922 35.2175 24.6383L36.7873 33.5414C36.8523 33.9099 36.8198 34.2762 36.6902 34.6402C36.568 35.0031 36.3621 35.3109 36.0731 35.5635L30.4383 40.5593C30.1177 40.8427 29.7486 41.0164 29.3305 41.081L27.4281 30.2922L34.7733 23.6813C34.7814 23.6914 34.7898 23.7012 34.7977 23.7115Z`,
                  fill: `#F75858`,
                }),
                (0, $.jsx)(`path`, {
                  d: `M36.7874 33.5417C36.8523 33.9102 36.8199 34.2764 36.6903 34.6405C36.5681 35.0033 36.3621 35.3111 36.0731 35.5638L30.4384 40.5596C30.1178 40.843 29.7487 41.0167 29.3305 41.0813L28.4152 35.8905L35.7604 29.2796C35.7706 29.2875 35.9999 29.0756 35.9999 29.0756L36.7874 33.5417Z`,
                  fill: `#8166E1`,
                }),
                (0, $.jsx)(`path`, {
                  d: `M28.4173 35.9012L29.3305 41.0805C29.3199 41.0821 29.3094 41.0846 29.2988 41.0861C28.8763 41.1528 28.4663 41.0974 28.0704 40.9191L23.8479 39.0103C23.51 38.8527 23.2267 38.6309 22.998 38.3457C22.777 38.059 22.634 37.7348 22.5704 37.3739L21.7998 33.0039L28.4173 35.9012Z`,
                  fill: `#BDAAFF`,
                }),
                (0, $.jsx)(`path`, {
                  d: `M21.0537 27.4936C21.0642 27.4574 21.0756 27.4208 21.0881 27.3848C21.2103 27.0221 21.4163 26.7141 21.7052 26.4615L27.3096 21.4947C27.6309 21.2053 28.0036 21.0273 28.4262 20.9606C28.8473 20.8864 29.2559 20.938 29.6517 21.1162L33.9874 23.0742C34.3041 23.2198 34.5653 23.423 34.7726 23.6811L27.4283 30.2919L27.4303 30.3034L21.0537 27.4936Z`,
                  fill: `#FFA43D`,
                }),
              ],
            })
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`rect`, {
                  x: `29.4189`,
                  y: `19.5898`,
                  width: `45`,
                  height: `6`,
                  rx: `3`,
                  transform: `rotate(-10 29.4189 19.5898)`,
                  fill: `var(--profile-illustration-placeholder)`,
                }),
                (0, $.jsx)(`circle`, {
                  cx: `56.0965`,
                  cy: `38.9645`,
                  r: `9`,
                  transform: `rotate(-10 56.0965 38.9645)`,
                  fill: `#CDF3FF`,
                }),
                (0, $.jsx)(`path`, {
                  fillRule: `evenodd`,
                  clipRule: `evenodd`,
                  d: `M54.3598 29.1151C59.7981 28.1562 64.9854 31.7883 65.9444 37.2267C66.9033 42.665 63.2711 47.8523 57.8328 48.8112C52.3944 49.7702 47.2071 46.138 46.2482 40.6996C45.2893 35.2613 48.9215 30.074 54.3598 29.1151ZM53.4848 40.4391C54.4063 44.823 55.9648 47.1097 57.4855 46.8416C59.0061 46.5735 59.6885 43.8916 59.0551 39.4569L53.4848 40.4391ZM48.4549 41.326C49.2508 43.9142 51.282 45.8606 53.767 46.6177C52.8237 45.2491 52.0457 43.2812 51.5171 40.786L48.4549 41.326ZM61.0228 39.1099C61.3795 41.6356 61.3205 43.7509 60.9021 45.3596C62.9787 43.7983 64.2222 41.2746 64.0849 38.57L61.0228 39.1099ZM51.2893 32.5659C49.2129 34.1273 47.9703 36.6519 48.1076 39.3563L51.1698 38.8164C50.8131 36.2904 50.8708 34.1747 51.2893 32.5659ZM54.7071 31.0847C53.1865 31.3528 52.504 34.0347 53.1375 38.4694L58.7078 37.4873C57.7863 33.1033 56.2277 30.8166 54.7071 31.0847ZM58.4244 31.3078C59.368 32.6765 60.1467 34.6444 60.6755 37.1403L63.7376 36.6004C62.9416 34.0117 60.91 32.0646 58.4244 31.3078Z`,
                  fill: `#41CEF9`,
                }),
                (0, $.jsx)(`path`, {
                  opacity: `0.5`,
                  d: `M48.4462 62.7725C47.9615 62.858 47.6564 62.6797 47.4158 62.1926L45.2828 57.8565C45.2051 57.6858 45.1606 57.5687 45.1383 57.4417C45.0742 57.0782 45.3121 56.7744 45.7218 56.7022C46.0796 56.6391 46.3413 56.8071 46.498 57.19L48.2564 61.2233L48.2852 61.2182L48.6191 56.8696C48.6419 56.4253 48.884 56.1446 49.3225 56.0673C49.7553 55.991 50.072 56.1672 50.2464 56.5827L52.0533 60.5538L52.0879 60.5477L52.3597 56.1505C52.376 55.7371 52.5597 55.4965 52.9117 55.4344C53.3214 55.3622 53.6421 55.5615 53.7062 55.925C53.7286 56.0519 53.7269 56.1772 53.7055 56.3595L53.1919 61.1741C53.1362 61.7016 52.8952 61.988 52.4105 62.0735C51.8969 62.164 51.5813 61.9936 51.356 61.4919L49.6281 57.834L49.5993 57.8391L49.2277 61.8731C49.1951 62.3965 48.9425 62.685 48.4462 62.7725ZM57.9519 61.0964C57.4672 61.1818 57.1621 61.0036 56.9215 60.5165L54.7885 56.1804C54.7108 56.0096 54.6663 55.8925 54.644 55.7656C54.5799 55.4021 54.8178 55.0983 55.2275 55.0261C55.5853 54.963 55.847 55.131 56.0037 55.5139L57.7621 59.5472L57.7909 59.5421L58.1248 55.1935C58.1476 54.7492 58.3897 54.4685 58.8282 54.3912C59.261 54.3149 59.5777 54.4911 59.7521 54.9065L61.559 58.8777L61.5936 58.8716L61.8654 54.4744C61.8817 54.061 62.0654 53.8204 62.4174 53.7583C62.8271 53.6861 63.1478 53.8853 63.2119 54.2489C63.2343 54.3758 63.2326 54.5011 63.2112 54.6833L62.6976 59.498C62.6419 60.0255 62.4009 60.3119 61.9162 60.3974C61.4026 60.4879 61.087 60.3175 60.8617 59.8158L59.1338 56.1579L59.105 56.163L58.7334 60.197C58.7008 60.7204 58.4482 61.0089 57.9519 61.0964ZM67.4576 59.4203C66.9729 59.5057 66.6678 59.3275 66.4272 58.8404L64.2942 54.5043C64.2165 54.3335 64.1721 54.2164 64.1497 54.0895C64.0856 53.7259 64.3235 53.4222 64.7332 53.35C65.091 53.2869 65.3527 53.4549 65.5094 53.8378L67.2678 57.8711L67.2966 57.866L67.6305 53.5174C67.6533 53.0731 67.8954 52.7924 68.3339 52.7151C68.7667 52.6387 69.0834 52.815 69.2578 53.2304L71.0647 57.2016L71.0993 57.1955L71.3711 52.7983C71.3875 52.3849 71.5711 52.1443 71.9231 52.0822C72.3328 52.0099 72.6535 52.2092 72.7176 52.5728C72.74 52.6997 72.7383 52.825 72.7169 53.0072L72.2033 57.8219C72.1476 58.3494 71.9066 58.6358 71.4219 58.7213C70.9083 58.8118 70.5927 58.6414 70.3674 58.1397L68.6395 54.4818L68.6107 54.4869L68.2391 58.5209C68.2065 59.0443 67.9539 59.3328 67.4576 59.4203Z`,
                  fill: `var(--profile-illustration-label)`,
                }),
              ],
            })),
      (t[7] = a),
      (t[8] = C));
  let w;
  t[9] !== C || t[10] !== S
    ? ((w = (0, $.jsx)(`g`, { transform: S, children: C })),
      (t[9] = C),
      (t[10] = S),
      (t[11] = w))
    : (w = t[11]);
  let T;
  t[12] !== r || t[13] !== l
    ? ((T = (0, $.jsx)(`g`, {
        transform: `rotate(-10 9 16.082)`,
        children: (0, $.jsx)(`svg`, {
          x: `9`,
          y: `16.082`,
          width: `84`,
          height: l,
          children: r,
        }),
      })),
      (t[12] = r),
      (t[13] = l),
      (t[14] = T))
    : (T = t[14]);
  let E;
  t[15] !== w || t[16] !== T || t[17] !== b || t[18] !== x
    ? ((E = (0, $.jsxs)(`g`, { clipPath: b, children: [x, w, T] })),
      (t[15] = w),
      (t[16] = T),
      (t[17] = b),
      (t[18] = x),
      (t[19] = E))
    : (E = t[19]);
  let D = l + 1,
    O;
  t[20] === D
    ? (O = t[21])
    : ((O = (0, $.jsx)(`rect`, {
        x: `8.42077`,
        y: `15.6765`,
        width: `85`,
        height: D,
        rx: `10.5`,
        transform: `rotate(-10 8.42077 15.6765)`,
        stroke: `var(--profile-illustration-border)`,
      })),
      (t[20] = D),
      (t[21] = O));
  let k;
  t[22] !== E || t[23] !== O || t[24] !== v || t[25] !== y
    ? ((k = (0, $.jsxs)(`g`, { filter: v, transform: y, children: [E, O] })),
      (t[22] = E),
      (t[23] = O),
      (t[24] = v),
      (t[25] = y),
      (t[26] = k))
    : (k = t[26]);
  let A = m(`filter1_d_5891_79044`),
    j = `translate(0 ${d})`,
    M = m(`clip2_5891_79044`),
    N;
  t[27] === l
    ? (N = t[28])
    : ((N = (0, $.jsx)(`rect`, {
        x: `96.4609`,
        y: `1.49609`,
        width: `84`,
        height: l,
        rx: `10`,
        transform: `rotate(10 96.4609 1.49609)`,
        fill: `var(--profile-illustration-surface)`,
      })),
      (t[27] = l),
      (t[28] = N));
  let P = c
      ? `translate(179.185 16.082) scale(${l / 66}) translate(-179.185 -16.082)`
      : void 0,
    F,
    I,
    L,
    R;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, $.jsx)(`rect`, {
        x: `114.448`,
        y: `11.7773`,
        width: `45`,
        height: `6`,
        rx: `3`,
        transform: `rotate(10 114.448 11.7773)`,
        fill: `var(--profile-illustration-placeholder)`,
      })),
      (I = (0, $.jsx)(`circle`, {
        cx: `132.891`,
        cy: `39.1058`,
        r: `9`,
        transform: `rotate(10 132.891 39.1058)`,
        fill: `#CDF3FF`,
      })),
      (L = (0, $.jsx)(`path`, {
        fillRule: `evenodd`,
        clipRule: `evenodd`,
        d: `M134.628 29.256C140.066 30.2149 143.698 35.4022 142.739 40.8406C141.781 46.2789 136.593 49.9111 131.155 48.9522C125.717 47.9932 122.084 42.8059 123.043 37.3676C124.002 31.9293 129.19 28.2971 134.628 29.256ZM129.933 39.5978C129.299 44.0325 129.982 46.7144 131.502 46.9826C133.023 47.2507 134.581 44.9639 135.503 40.58L129.933 39.5978ZM124.903 38.7109C124.765 41.4152 126.008 43.939 128.085 45.5004C127.666 43.8917 127.608 41.7764 127.965 39.2508L124.903 38.7109ZM137.471 40.927C136.942 43.4224 136.163 45.3899 135.22 46.7585C137.705 46.0016 139.737 44.0554 140.533 41.4669L137.471 40.927ZM130.562 31.4486C128.077 32.2056 126.046 34.1529 125.25 36.7413L128.312 37.2812C128.841 34.7856 129.619 32.8172 130.562 31.4486ZM134.281 31.2256C132.76 30.9575 131.201 33.2442 130.28 37.6282L135.85 38.6104C136.484 34.1757 135.801 31.4938 134.281 31.2256ZM137.697 32.7067C138.116 34.3155 138.175 36.4312 137.818 38.9573L140.88 39.4973C141.017 36.7925 139.774 34.268 137.697 32.7067Z`,
        fill: `#41CEF9`,
      })),
      (R = (0, $.jsx)(`path`, {
        opacity: `0.5`,
        d: `M117.56 58.8615C117.075 58.776 116.85 58.5042 116.79 57.9642L116.269 53.16C116.254 52.973 116.252 52.8478 116.275 52.7208C116.339 52.3573 116.666 52.1533 117.076 52.2255C117.434 52.2886 117.622 52.536 117.639 52.9494L117.911 57.3408L117.94 57.3459L119.741 53.3737C119.915 52.964 120.238 52.7831 120.677 52.8604C121.11 52.9367 121.347 53.2106 121.369 53.6607L121.708 58.0103L121.743 58.0164L123.502 53.9774C123.659 53.5945 123.914 53.4312 124.266 53.4933C124.676 53.5655 124.909 53.8625 124.845 54.226C124.822 54.3529 124.778 54.4701 124.695 54.634L122.566 58.9827C122.333 59.4593 122.009 59.646 121.524 59.5605C121.011 59.47 120.772 59.2018 120.732 58.6533L120.36 54.6251L120.331 54.62L118.602 58.2837C118.392 58.7643 118.056 58.949 117.56 58.8615ZM127.066 60.5376C126.581 60.4522 126.355 60.1803 126.296 59.6403L125.774 54.8362C125.76 54.6491 125.758 54.5239 125.78 54.3969C125.845 54.0334 126.172 53.8294 126.582 53.9016C126.94 53.9647 127.128 54.2121 127.144 54.6255L127.417 59.017L127.446 59.022L129.247 55.0498C129.42 54.6401 129.744 54.4592 130.182 54.5365C130.615 54.6128 130.853 54.8867 130.874 55.3368L131.214 59.6864L131.249 59.6926L133.008 55.6535C133.165 55.2706 133.42 55.1073 133.772 55.1694C134.181 55.2416 134.415 55.5386 134.35 55.9021C134.328 56.0291 134.284 56.1462 134.201 56.3101L132.072 60.6588C131.839 61.1354 131.515 61.3221 131.03 61.2366C130.516 61.1461 130.278 60.878 130.238 60.3295L129.865 56.3012L129.837 56.2961L128.108 59.9598C127.898 60.4404 127.562 60.6251 127.066 60.5376ZM136.571 62.2137C136.087 62.1283 135.861 61.8564 135.801 61.3164L135.28 56.5123C135.266 56.3252 135.264 56.2 135.286 56.073C135.35 55.7095 135.678 55.5055 136.087 55.5777C136.445 55.6408 136.634 55.8882 136.65 56.3016L136.923 60.6931L136.952 60.6982L138.753 56.726C138.926 56.3162 139.25 56.1353 139.688 56.2126C140.121 56.2889 140.358 56.5628 140.38 57.0129L140.72 61.3626L140.754 61.3687L142.514 57.3296C142.67 56.9467 142.925 56.7834 143.277 56.8455C143.687 56.9177 143.92 57.2147 143.856 57.5782C143.834 57.7052 143.789 57.8223 143.707 57.9862L141.578 62.3349C141.345 62.8115 141.02 62.9982 140.536 62.9127C140.022 62.8222 139.784 62.5541 139.744 62.0056L139.371 57.9773L139.342 57.9722L137.613 61.6359C137.404 62.1165 137.068 62.3012 136.571 62.2137Z`,
        fill: `var(--profile-illustration-label)`,
      })),
      (t[29] = F),
      (t[30] = I),
      (t[31] = L),
      (t[32] = R))
    : ((F = t[29]), (I = t[30]), (L = t[31]), (R = t[32]));
  let z;
  t[33] === P
    ? (z = t[34])
    : ((z = (0, $.jsxs)(`g`, { transform: P, children: [F, I, L, R] })),
      (t[33] = P),
      (t[34] = z));
  let B;
  t[35] !== i || t[36] !== l
    ? ((B = (0, $.jsx)(`g`, {
        transform: `rotate(10 96.4609 1.49609)`,
        children: (0, $.jsx)(`svg`, {
          x: `96.4609`,
          y: `1.49609`,
          width: `84`,
          height: l,
          children: i,
        }),
      })),
      (t[35] = i),
      (t[36] = l),
      (t[37] = B))
    : (B = t[37]);
  let V;
  t[38] !== M || t[39] !== N || t[40] !== z || t[41] !== B
    ? ((V = (0, $.jsxs)(`g`, { clipPath: M, children: [N, z, B] })),
      (t[38] = M),
      (t[39] = N),
      (t[40] = z),
      (t[41] = B),
      (t[42] = V))
    : (V = t[42]);
  let H = l + 1,
    U;
  t[43] === H
    ? (U = t[44])
    : ((U = (0, $.jsx)(`rect`, {
        x: `96.0554`,
        y: `0.916866`,
        width: `85`,
        height: H,
        rx: `10.5`,
        transform: `rotate(10 96.0554 0.916866)`,
        stroke: `var(--profile-illustration-border)`,
      })),
      (t[43] = H),
      (t[44] = U));
  let W;
  t[45] !== A || t[46] !== j || t[47] !== V || t[48] !== U
    ? ((W = (0, $.jsxs)(`g`, { filter: A, transform: j, children: [V, U] })),
      (t[45] = A),
      (t[46] = j),
      (t[47] = V),
      (t[48] = U),
      (t[49] = W))
    : (W = t[49]);
  let G;
  t[50] !== k || t[51] !== W || t[52] !== _
    ? ((G = (0, $.jsxs)(`g`, { clipPath: _, children: [k, W] })),
      (t[50] = k),
      (t[51] = W),
      (t[52] = _),
      (t[53] = G))
    : (G = t[53]);
  let ee = m(`filter2_d_5891_79044`),
    te = `translate(0 ${f})`,
    ne;
  t[54] === u
    ? (ne = t[55])
    : ((ne = (0, $.jsx)(`rect`, {
        x: `42`,
        y: `3`,
        width: `104`,
        height: u,
        rx: `12`,
        fill: `var(--profile-illustration-surface)`,
      })),
      (t[54] = u),
      (t[55] = ne));
  let K = u + 1,
    q;
  t[56] === K
    ? (q = t[57])
    : ((q = (0, $.jsx)(`rect`, {
        x: `41.5`,
        y: `2.5`,
        width: `105`,
        height: K,
        rx: `12.5`,
        stroke: `var(--profile-illustration-border)`,
      })),
      (t[56] = K),
      (t[57] = q));
  let re = c ? `translate(94 3) scale(${u / 76}) translate(-94 -3)` : void 0,
    ie;
  t[58] !== o || t[59] !== a
    ? ((ie =
        a == null
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`rect`, {
                  x: `71.5`,
                  y: `10`,
                  width: `45`,
                  height: `6`,
                  rx: `3`,
                  fill: `var(--profile-illustration-placeholder)`,
                }),
                (0, $.jsx)(`circle`, {
                  cx: `94`,
                  cy: `40`,
                  r: `9`,
                  fill: `#CDF3FF`,
                }),
                (0, $.jsx)(`path`, {
                  fillRule: `evenodd`,
                  clipRule: `evenodd`,
                  d: `M94 30C99.5222 30 104 34.4778 104 40C104 45.5222 99.5222 50 94 50C88.4778 50 84 45.5222 84 40C84 34.4778 88.4778 30 94 30ZM91.1719 41C91.3181 45.4774 92.4559 48 94 48C95.5441 48 96.6819 45.4774 96.8281 41H91.1719ZM86.0645 41C86.3988 43.6871 88.0611 45.9567 90.377 47.1338C89.6856 45.6222 89.2611 43.5491 89.1738 41H86.0645ZM98.8262 41C98.7388 43.5493 98.3135 45.6221 97.6221 47.1338C99.9383 45.9568 101.601 43.6874 101.936 41H98.8262ZM90.377 32.8652C88.0609 34.0423 86.3988 36.3127 86.0645 39H89.1738C89.2612 36.4505 89.6854 34.3769 90.377 32.8652ZM94 32C92.4559 32 91.3181 34.5226 91.1719 39H96.8281C96.6819 34.5226 95.5441 32 94 32ZM97.6221 32.8652C98.3137 34.3769 98.7388 36.4502 98.8262 39H101.936C101.601 36.3124 99.9385 34.0422 97.6221 32.8652Z`,
                  fill: `#41CEF9`,
                }),
                (0, $.jsx)(`path`, {
                  opacity: `0.5`,
                  d: `M82.332 62.1172C81.8398 62.1172 81.5703 61.8887 81.418 61.3672L80.0703 56.7266C80.0234 56.5449 80 56.4219 80 56.293C80 55.9238 80.2871 55.666 80.7031 55.666C81.0664 55.666 81.2949 55.877 81.3828 56.2812L82.4141 60.5586H82.4434L83.5273 56.334C83.627 55.9004 83.9141 55.666 84.3594 55.666C84.7988 55.666 85.0801 55.8945 85.1797 56.334L86.2695 60.5586H86.3047L87.3359 56.2754C87.4238 55.8711 87.6465 55.666 88.0039 55.666C88.4199 55.666 88.7012 55.918 88.7012 56.2871C88.7012 56.416 88.6777 56.5391 88.625 56.7148L87.2832 61.3672C87.1367 61.877 86.8496 62.1172 86.3574 62.1172C85.8359 62.1172 85.5547 61.8945 85.4199 61.3613L84.3535 57.459H84.3242L83.2578 61.3672C83.1348 61.877 82.8359 62.1172 82.332 62.1172ZM91.9844 62.1172C91.4922 62.1172 91.2227 61.8887 91.0703 61.3672L89.7227 56.7266C89.6758 56.5449 89.6523 56.4219 89.6523 56.293C89.6523 55.9238 89.9395 55.666 90.3555 55.666C90.7188 55.666 90.9473 55.877 91.0352 56.2812L92.0664 60.5586H92.0957L93.1797 56.334C93.2793 55.9004 93.5664 55.666 94.0117 55.666C94.4512 55.666 94.7324 55.8945 94.832 56.334L95.9219 60.5586H95.957L96.9883 56.2754C97.0762 55.8711 97.2988 55.666 97.6562 55.666C98.0723 55.666 98.3535 55.918 98.3535 56.2871C98.3535 56.416 98.3301 56.5391 98.2773 56.7148L96.9355 61.3672C96.7891 61.877 96.502 62.1172 96.0098 62.1172C95.4883 62.1172 95.207 61.8945 95.0723 61.3613L94.0059 57.459H93.9766L92.9102 61.3672C92.7871 61.877 92.4883 62.1172 91.9844 62.1172ZM101.637 62.1172C101.145 62.1172 100.875 61.8887 100.723 61.3672L99.375 56.7266C99.3281 56.5449 99.3047 56.4219 99.3047 56.293C99.3047 55.9238 99.5918 55.666 100.008 55.666C100.371 55.666 100.6 55.877 100.688 56.2812L101.719 60.5586H101.748L102.832 56.334C102.932 55.9004 103.219 55.666 103.664 55.666C104.104 55.666 104.385 55.8945 104.484 56.334L105.574 60.5586H105.609L106.641 56.2754C106.729 55.8711 106.951 55.666 107.309 55.666C107.725 55.666 108.006 55.918 108.006 56.2871C108.006 56.416 107.982 56.5391 107.93 56.7148L106.588 61.3672C106.441 61.877 106.154 62.1172 105.662 62.1172C105.141 62.1172 104.859 61.8945 104.725 61.3613L103.658 57.459H103.629L102.562 61.3672C102.439 61.877 102.141 62.1172 101.637 62.1172Z`,
                  fill: `var(--profile-illustration-label)`,
                }),
              ],
            })
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`foreignObject`, {
                  x: `50`,
                  y: `11`,
                  width: `24`,
                  height: `24`,
                  children: o,
                }),
                (0, $.jsx)(`foreignObject`, {
                  x: `50`,
                  y: `45`,
                  width: `88`,
                  height: `13`,
                  children: (0, $.jsx)(`div`, {
                    className: ra.skillName,
                    children: a,
                  }),
                }),
                (0, $.jsx)(`rect`, {
                  x: `50.09`,
                  y: `63`,
                  width: `65`,
                  height: `6`,
                  rx: `3`,
                  fill: `var(--profile-illustration-placeholder)`,
                }),
              ],
            })),
      (t[58] = o),
      (t[59] = a),
      (t[60] = ie))
    : (ie = t[60]);
  let ae;
  t[61] !== re || t[62] !== ie
    ? ((ae = (0, $.jsx)(`g`, { transform: re, children: ie })),
      (t[61] = re),
      (t[62] = ie),
      (t[63] = ae))
    : (ae = t[63]);
  let oe = m(`front`),
    se;
  t[64] !== n || t[65] !== u
    ? ((se = (0, $.jsx)(`svg`, {
        x: `42`,
        y: `3`,
        width: `104`,
        height: u,
        children: n,
      })),
      (t[64] = n),
      (t[65] = u),
      (t[66] = se))
    : (se = t[66]);
  let ce;
  t[67] !== oe || t[68] !== se
    ? ((ce = (0, $.jsx)(`g`, { clipPath: oe, children: se })),
      (t[67] = oe),
      (t[68] = se),
      (t[69] = ce))
    : (ce = t[69]);
  let le;
  t[70] !== ee ||
  t[71] !== te ||
  t[72] !== ne ||
  t[73] !== q ||
  t[74] !== ae ||
  t[75] !== ce
    ? ((le = (0, $.jsxs)(`g`, {
        filter: ee,
        transform: te,
        children: [ne, q, ae, ce],
      })),
      (t[70] = ee),
      (t[71] = te),
      (t[72] = ne),
      (t[73] = q),
      (t[74] = ae),
      (t[75] = ce),
      (t[76] = le))
    : (le = t[76]);
  let ue = `${s}-front`,
    de;
  t[77] === u
    ? (de = t[78])
    : ((de = (0, $.jsx)(`rect`, {
        x: `42`,
        y: `3`,
        width: `104`,
        height: u,
        rx: `12`,
      })),
      (t[77] = u),
      (t[78] = de));
  let fe;
  t[79] !== ue || t[80] !== de
    ? ((fe = (0, $.jsx)(`clipPath`, { id: ue, children: de })),
      (t[79] = ue),
      (t[80] = de),
      (t[81] = fe))
    : (fe = t[81]);
  let pe = `${s}-filter0_d_5891_79044`,
    me,
    he,
    ge,
    _e,
    ve,
    ye,
    be,
    xe;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, $.jsx)(`feFlood`, {
        floodOpacity: `0`,
        result: `BackgroundImageFix`,
      })),
      (he = (0, $.jsx)(`feColorMatrix`, {
        in: `SourceAlpha`,
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
        result: `hardAlpha`,
      })),
      (ge = (0, $.jsx)(`feMorphology`, {
        radius: `2`,
        operator: `erode`,
        in: `SourceAlpha`,
        result: `effect1_dropShadow_5891_79044`,
      })),
      (_e = (0, $.jsx)(`feOffset`, { dy: `2` })),
      (ve = (0, $.jsx)(`feGaussianBlur`, { stdDeviation: `3` })),
      (ye = (0, $.jsx)(`feColorMatrix`, {
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0`,
      })),
      (be = (0, $.jsx)(`feBlend`, {
        mode: `normal`,
        in2: `BackgroundImageFix`,
        result: `effect1_dropShadow_5891_79044`,
      })),
      (xe = (0, $.jsx)(`feBlend`, {
        mode: `normal`,
        in: `SourceGraphic`,
        in2: `effect1_dropShadow_5891_79044`,
        result: `shape`,
      })),
      (t[82] = me),
      (t[83] = he),
      (t[84] = ge),
      (t[85] = _e),
      (t[86] = ve),
      (t[87] = ye),
      (t[88] = be),
      (t[89] = xe))
    : ((me = t[82]),
      (he = t[83]),
      (ge = t[84]),
      (_e = t[85]),
      (ve = t[86]),
      (ye = t[87]),
      (be = t[88]),
      (xe = t[89]));
  let Se;
  t[90] === pe
    ? (Se = t[91])
    : ((Se = (0, $.jsxs)(`filter`, {
        id: pe,
        x: `5`,
        y: `-0.503906`,
        width: `102.185`,
        height: `87.582`,
        filterUnits: `userSpaceOnUse`,
        colorInterpolationFilters: `sRGB`,
        children: [me, he, ge, _e, ve, ye, be, xe],
      })),
      (t[90] = pe),
      (t[91] = Se));
  let Ce = `${s}-filter1_d_5891_79044`,
    we,
    Te,
    Ee,
    De,
    Oe,
    ke,
    Ae,
    je;
  t[92] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = (0, $.jsx)(`feFlood`, {
        floodOpacity: `0`,
        result: `BackgroundImageFix`,
      })),
      (Te = (0, $.jsx)(`feColorMatrix`, {
        in: `SourceAlpha`,
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
        result: `hardAlpha`,
      })),
      (Ee = (0, $.jsx)(`feMorphology`, {
        radius: `2`,
        operator: `erode`,
        in: `SourceAlpha`,
        result: `effect1_dropShadow_5891_79044`,
      })),
      (De = (0, $.jsx)(`feOffset`, { dy: `2` })),
      (Oe = (0, $.jsx)(`feGaussianBlur`, { stdDeviation: `3` })),
      (ke = (0, $.jsx)(`feColorMatrix`, {
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0`,
      })),
      (Ae = (0, $.jsx)(`feBlend`, {
        mode: `normal`,
        in2: `BackgroundImageFix`,
        result: `effect1_dropShadow_5891_79044`,
      })),
      (je = (0, $.jsx)(`feBlend`, {
        mode: `normal`,
        in: `SourceGraphic`,
        in2: `effect1_dropShadow_5891_79044`,
        result: `shape`,
      })),
      (t[92] = we),
      (t[93] = Te),
      (t[94] = Ee),
      (t[95] = De),
      (t[96] = Oe),
      (t[97] = ke),
      (t[98] = Ae),
      (t[99] = je))
    : ((we = t[92]),
      (Te = t[93]),
      (Ee = t[94]),
      (De = t[95]),
      (Oe = t[96]),
      (ke = t[97]),
      (Ae = t[98]),
      (je = t[99]));
  let Me;
  t[100] === Ce
    ? (Me = t[101])
    : ((Me = (0, $.jsxs)(`filter`, {
        id: Ce,
        x: `81`,
        y: `-0.503906`,
        width: `102.185`,
        height: `87.582`,
        filterUnits: `userSpaceOnUse`,
        colorInterpolationFilters: `sRGB`,
        children: [we, Te, Ee, De, Oe, ke, Ae, je],
      })),
      (t[100] = Ce),
      (t[101] = Me));
  let Ne = `${s}-filter2_d_5891_79044`,
    Pe,
    Fe,
    Ie,
    Le,
    Re,
    ze,
    Be,
    Ve;
  t[102] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, $.jsx)(`feFlood`, {
        floodOpacity: `0`,
        result: `BackgroundImageFix`,
      })),
      (Fe = (0, $.jsx)(`feColorMatrix`, {
        in: `SourceAlpha`,
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
        result: `hardAlpha`,
      })),
      (Ie = (0, $.jsx)(`feMorphology`, {
        radius: `2`,
        operator: `erode`,
        in: `SourceAlpha`,
        result: `effect1_dropShadow_5891_79044`,
      })),
      (Le = (0, $.jsx)(`feOffset`, { dy: `2` })),
      (Re = (0, $.jsx)(`feGaussianBlur`, { stdDeviation: `3` })),
      (ze = (0, $.jsx)(`feColorMatrix`, {
        type: `matrix`,
        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0`,
      })),
      (Be = (0, $.jsx)(`feBlend`, {
        mode: `normal`,
        in2: `BackgroundImageFix`,
        result: `effect1_dropShadow_5891_79044`,
      })),
      (Ve = (0, $.jsx)(`feBlend`, {
        mode: `normal`,
        in: `SourceGraphic`,
        in2: `effect1_dropShadow_5891_79044`,
        result: `shape`,
      })),
      (t[102] = Pe),
      (t[103] = Fe),
      (t[104] = Ie),
      (t[105] = Le),
      (t[106] = Re),
      (t[107] = ze),
      (t[108] = Be),
      (t[109] = Ve))
    : ((Pe = t[102]),
      (Fe = t[103]),
      (Ie = t[104]),
      (Le = t[105]),
      (Re = t[106]),
      (ze = t[107]),
      (Be = t[108]),
      (Ve = t[109]));
  let He;
  t[110] === Ne
    ? (He = t[111])
    : ((He = (0, $.jsxs)(`filter`, {
        id: Ne,
        x: `37`,
        y: `0`,
        width: `114`,
        height: `86`,
        filterUnits: `userSpaceOnUse`,
        colorInterpolationFilters: `sRGB`,
        children: [Pe, Fe, Ie, Le, Re, ze, Be, Ve],
      })),
      (t[110] = Ne),
      (t[111] = He));
  let Ue = `${s}-clip0_5891_79044`,
    We;
  t[112] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = (0, $.jsx)(`rect`, {
        width: `188`,
        height: `88`,
        fill: `white`,
        transform: `translate(0 3)`,
      })),
      (t[112] = We))
    : (We = t[112]);
  let Ge;
  t[113] === Ue
    ? (Ge = t[114])
    : ((Ge = (0, $.jsx)(`clipPath`, { id: Ue, children: We })),
      (t[113] = Ue),
      (t[114] = Ge));
  let Ke = `${s}-clip1_5891_79044`,
    qe;
  t[115] === l
    ? (qe = t[116])
    : ((qe = (0, $.jsx)(`rect`, {
        x: `9`,
        y: `16.082`,
        width: `84`,
        height: l,
        rx: `10`,
        transform: `rotate(-10 9 16.082)`,
        fill: `white`,
      })),
      (t[115] = l),
      (t[116] = qe));
  let Je;
  t[117] !== Ke || t[118] !== qe
    ? ((Je = (0, $.jsx)(`clipPath`, { id: Ke, children: qe })),
      (t[117] = Ke),
      (t[118] = qe),
      (t[119] = Je))
    : (Je = t[119]);
  let Ye = `${s}-clip2_5891_79044`,
    Xe;
  t[120] === l
    ? (Xe = t[121])
    : ((Xe = (0, $.jsx)(`rect`, {
        x: `96.4609`,
        y: `1.49609`,
        width: `84`,
        height: l,
        rx: `10`,
        transform: `rotate(10 96.4609 1.49609)`,
        fill: `white`,
      })),
      (t[120] = l),
      (t[121] = Xe));
  let Ze;
  t[122] !== Ye || t[123] !== Xe
    ? ((Ze = (0, $.jsx)(`clipPath`, { id: Ye, children: Xe })),
      (t[122] = Ye),
      (t[123] = Xe),
      (t[124] = Ze))
    : (Ze = t[124]);
  let Qe;
  t[125] !== fe ||
  t[126] !== Se ||
  t[127] !== Me ||
  t[128] !== He ||
  t[129] !== Ge ||
  t[130] !== Je ||
  t[131] !== Ze
    ? ((Qe = (0, $.jsxs)(`defs`, { children: [fe, Se, Me, He, Ge, Je, Ze] })),
      (t[125] = fe),
      (t[126] = Se),
      (t[127] = Me),
      (t[128] = He),
      (t[129] = Ge),
      (t[130] = Je),
      (t[131] = Ze),
      (t[132] = Qe))
    : (Qe = t[132]);
  let $e;
  return (
    t[133] !== h ||
    t[134] !== g ||
    t[135] !== G ||
    t[136] !== le ||
    t[137] !== Qe
      ? (($e = (0, $.jsxs)(`svg`, {
          className: ra.artwork,
          width: `188`,
          height: h,
          viewBox: g,
          fill: `none`,
          focusable: `false`,
          children: [G, le, Qe],
        })),
        (t[133] = h),
        (t[134] = g),
        (t[135] = G),
        (t[136] = le),
        (t[137] = Qe),
        (t[138] = $e))
      : ($e = t[138]),
    $e
  );
}
var ma, ha, $;
function ga() {
  return (ga = e(() => {
    ((ma = r()), (ha = t()), ca(), ia(), ($ = n()));
  }))();
}
function _a() {
  return (_a = e(() => {
    (d(),
      U(),
      re(),
      _e(),
      je(),
      ze(),
      $e(),
      rt(),
      it(),
      Nt(),
      yn(),
      $n(),
      Cr(),
      Or(),
      Hr(),
      ai(),
      ui(),
      Wi(),
      Ji(),
      $i(),
      fa(),
      ga());
  }))();
}
export {
  Oe as $,
  qn as A,
  yn as B,
  _r as C,
  Gn as D,
  Cr as E,
  cn as F,
  Dt as G,
  Ot as H,
  ln as I,
  rt as J,
  Nt as K,
  sn as L,
  Xn as M,
  Yn as N,
  Kn as O,
  $n as P,
  ze as Q,
  un as R,
  Or as S,
  yr as T,
  Tt as U,
  fn as V,
  Et as W,
  $e as X,
  Ye as Y,
  Fe as Z,
  Rr as _,
  fa as a,
  _e as at,
  Hr as b,
  Gi as c,
  re as ct,
  Wi as d,
  D as dt,
  je as et,
  oi as f,
  T as ft,
  Lr as g,
  ai as h,
  U as ht,
  la as i,
  fe as it,
  Wn as j,
  Jn as k,
  Ji as l,
  k as lt,
  ni as m,
  O as mt,
  pa as n,
  ue as nt,
  Yi as o,
  G as ot,
  ui as p,
  P as pt,
  et as q,
  ga as r,
  me as rt,
  $i as s,
  W as st,
  _a as t,
  pe as tt,
  Si as u,
  w as ut,
  Ir as v,
  vr as w,
  wr as x,
  zr as y,
  pn as z,
};
//# sourceMappingURL=src-fedac4a6fc4d.js.map
