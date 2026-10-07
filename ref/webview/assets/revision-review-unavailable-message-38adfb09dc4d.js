import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  Hcn as n,
  Q3 as r,
  QT as i,
  Ucn as a,
  XT as o,
  cC as s,
  eln as c,
  ex as l,
  pC as u,
  px as d,
  r6 as f,
  sfn as p,
  vtt as m,
} from "./app-shared-122c56612a72.js";
import { $ht as h, egt as g } from "./app-initial-69cd8dbddec5.js";
function _(e) {
  let t = (0, b.c)(21),
    {
      children: r,
      diffStats: i,
      label: a,
      onOpenChange: s,
      reviewV2Enabled: c,
    } = e,
    u = c === void 0 || c,
    p = u ? `gap-3` : `gap-1.5 truncate`,
    m;
  t[0] === p
    ? (m = t[1])
    : ((m = n(`flex max-w-full min-w-0 items-center`, p)),
      (t[0] = p),
      (t[1] = m));
  let h;
  t[2] === a
    ? (h = t[3])
    : ((h = (0, x.jsx)(`span`, {
        "data-tooltip-overflow-target": !0,
        className: `min-w-0 truncate`,
        children: a,
      })),
      (t[2] = a),
      (t[3] = h));
  let g;
  t[4] === i
    ? (g = t[5])
    : ((g =
        i == null
          ? null
          : (0, x.jsx)(`span`, {
              "data-viewer-header-collapsible": !0,
              children: (0, x.jsx)(v, { ...i, reviewV2Enabled: !0 }),
            })),
      (t[4] = i),
      (t[5] = g));
  let _;
  t[6] !== m || t[7] !== h || t[8] !== g
    ? ((_ = (0, x.jsxs)(`span`, { className: m, children: [h, g] })),
      (t[6] = m),
      (t[7] = h),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let y;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, x.jsx)(f, {})), (t[10] = y))
    : (y = t[10]);
  let S;
  t[11] === _
    ? (S = t[12])
    : ((S = (0, x.jsxs)(l, {
        variant: `dropdown`,
        allowShrink: !0,
        children: [_, y],
      })),
      (t[11] = _),
      (t[12] = S));
  let C;
  t[13] !== a || t[14] !== S
    ? ((C = (0, x.jsx)(o, {
        side: `bottom`,
        tooltipContent: a,
        openWhen: `trigger-overflows`,
        children: S,
      })),
      (t[13] = a),
      (t[14] = S),
      (t[15] = C))
    : (C = t[15]);
  let w = u ? `menuWide` : `menuBounded`,
    T;
  return (
    t[16] !== r || t[17] !== s || t[18] !== w || t[19] !== C
      ? ((T = (0, x.jsx)(d, {
          onOpenChange: s,
          triggerButton: C,
          contentWidth: w,
          children: r,
        })),
        (t[16] = r),
        (t[17] = s),
        (t[18] = w),
        (t[19] = C),
        (t[20] = T))
      : (T = t[20]),
    T
  );
}
function v(e) {
  let t = (0, b.c)(6),
    { additions: r, deletions: i, reviewV2Enabled: a } = e;
  if (r === 0 && i === 0) return null;
  let o = a ? `text-sm` : `text-size-chat`,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = n(`me-1 shrink-0 select-none`, o)), (t[0] = o), (t[1] = s));
  let c;
  return (
    t[2] !== r || t[3] !== i || t[4] !== s
      ? ((c = (0, x.jsx)(h, { className: s, linesAdded: r, linesRemoved: i })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function y(e) {
  let t = (0, b.c)(12),
    {
      diffStats: n,
      isSelected: i,
      label: a,
      showDiffStats: o,
      showSelectionIndicator: c,
    } = e,
    l = c === void 0 || c,
    u;
  t[0] !== i || t[1] !== l
    ? ((u = l
        ? (0, x.jsx)(s.ItemIcon, {
            size: `xs`,
            children: i ? (0, x.jsx)(r, {}) : null,
          })
        : null),
      (t[0] = i),
      (t[1] = l),
      (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === a
    ? (d = t[4])
    : ((d = (0, x.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate`,
        children: a,
      })),
      (t[3] = a),
      (t[4] = d));
  let f;
  t[5] !== n || t[6] !== o
    ? ((f =
        o &&
        n != null &&
        (n.additions === 0 && n.deletions === 0
          ? (0, x.jsx)(`span`, {
              "aria-hidden": !0,
              className: `shrink-0 text-codex-description`,
              children: S,
            })
          : (0, x.jsx)(h, {
              className: `shrink-0`,
              linesAdded: n.additions,
              linesRemoved: n.deletions,
            }))),
      (t[5] = n),
      (t[6] = o),
      (t[7] = f))
    : (f = t[7]);
  let p;
  return (
    t[8] !== u || t[9] !== d || t[10] !== f
      ? ((p = (0, x.jsxs)(`span`, {
          className: `flex min-w-0 flex-1 items-center gap-1.5`,
          children: [u, d, f],
        })),
        (t[8] = u),
        (t[9] = d),
        (t[10] = f),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = p()), a(), u(), m(), i(), g(), t(), (x = c()), (S = `—`));
  }))();
}
function w(e, t) {
  if (t !== `available`)
    return t === `loading`
      ? e.formatMessage({
          id: `pullRequestRevision.checking`,
          defaultMessage: `Checking review availability…`,
          description: `Status while checking exact-revision review support`,
        })
      : e.formatMessage({
          id: `pullRequestRevision.cliRequired`,
          defaultMessage: `Exact-revision review requires GitHub CLI signed in to this GitHub account on the selected host. The GitHub connector does not yet provide fixed-revision comparisons.`,
          description: `Explains why a connector-backed pull request cannot open an immutable code review`,
        });
}
function T() {
  return (T = e(() => {}))();
}
export { y as a, _ as i, T as n, C as o, v as r, w as t };
//# sourceMappingURL=revision-review-unavailable-message-38adfb09dc4d.js.map
