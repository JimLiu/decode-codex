import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  cfn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./writing-block-theme-61c0ed2a12ed.js";
var c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((c = a()),
      n(),
      (l = r()),
      s(),
      (u = i()),
      (d = (0, l.forwardRef)(function (e, n) {
        let r = (0, c.c)(53),
          i,
          a,
          s,
          l,
          d,
          f,
          p,
          m;
        r[0] === e
          ? ((i = r[1]),
            (a = r[2]),
            (s = r[3]),
            (l = r[4]),
            (d = r[5]),
            (f = r[6]),
            (p = r[7]),
            (m = r[8]))
          : (({
              className: f,
              backgroundProps: i,
              backgroundStyle: a,
              borderProps: s,
              borderStyle: l,
              children: d,
              style: m,
              ...p
            } = e),
            (r[0] = e),
            (r[1] = i),
            (r[2] = a),
            (r[3] = s),
            (r[4] = l),
            (r[5] = d),
            (r[6] = f),
            (r[7] = p),
            (r[8] = m));
        let h;
        r[9] === i ? (h = r[10]) : ((h = i ?? {}), (r[9] = i), (r[10] = h));
        let g, _, v;
        r[11] === h
          ? ((g = r[12]), (_ = r[13]), (v = r[14]))
          : (({ className: g, style: _, ...v } = h),
            (r[11] = h),
            (r[12] = g),
            (r[13] = _),
            (r[14] = v));
        let y;
        r[15] === s ? (y = r[16]) : ((y = s ?? {}), (r[15] = s), (r[16] = y));
        let b, x, S;
        r[17] === y
          ? ((b = r[18]), (x = r[19]), (S = r[20]))
          : (({ className: b, style: x, ...S } = y),
            (r[17] = y),
            (r[18] = b),
            (r[19] = x),
            (r[20] = S));
        let C;
        r[21] === f
          ? (C = r[22])
          : ((C = t(
              `group/writing-block-surface relative isolate w-full min-w-0 overflow-clip rounded-[var(--oai-wb-radius)] [box-shadow:var(--oai-wb-shadow)] [color:var(--oai-wb-text-primary)] [contain:inline-size] [font-family:var(--oai-wb-font-sans)]`,
              f,
            )),
            (r[21] = f),
            (r[22] = C));
        let w;
        r[23] === m
          ? (w = r[24])
          : ((w = { ...o, ...m }), (r[23] = m), (r[24] = w));
        let T;
        r[25] === g
          ? (T = r[26])
          : ((T = t(
              `pointer-events-none absolute inset-0 rounded-[inherit]`,
              `z-[-1] [background:var(--oai-wb-surface-primary)]`,
              g,
            )),
            (r[25] = g),
            (r[26] = T));
        let E;
        r[27] !== _ || r[28] !== a
          ? ((E = { ..._, ...a }), (r[27] = _), (r[28] = a), (r[29] = E))
          : (E = r[29]);
        let D;
        r[30] !== v || r[31] !== T || r[32] !== E
          ? ((D = (0, u.jsx)(`div`, {
              ...v,
              "aria-hidden": !0,
              className: T,
              style: E,
            })),
            (r[30] = v),
            (r[31] = T),
            (r[32] = E),
            (r[33] = D))
          : (D = r[33]);
        let O;
        r[34] === d
          ? (O = r[35])
          : ((O = (0, u.jsx)(`div`, {
              className: `relative z-[1]`,
              children: d,
            })),
            (r[34] = d),
            (r[35] = O));
        let k;
        r[36] === b
          ? (k = r[37])
          : ((k = t(
              `pointer-events-none absolute inset-0 rounded-[inherit]`,
              `z-[2] [box-shadow:inset_0_0_0_1px_var(--oai-wb-border)] group-hover/writing-block-surface:[box-shadow:inset_0_0_0_1px_var(--oai-wb-border-hover)]`,
              b,
            )),
            (r[36] = b),
            (r[37] = k));
        let A;
        r[38] !== x || r[39] !== l
          ? ((A = { ...x, ...l }), (r[38] = x), (r[39] = l), (r[40] = A))
          : (A = r[40]);
        let j;
        r[41] !== S || r[42] !== A || r[43] !== k
          ? ((j = (0, u.jsx)(`div`, {
              ...S,
              "aria-hidden": !0,
              className: k,
              style: A,
            })),
            (r[41] = S),
            (r[42] = A),
            (r[43] = k),
            (r[44] = j))
          : (j = r[44]);
        let M;
        return (
          r[45] !== p ||
          r[46] !== n ||
          r[47] !== j ||
          r[48] !== C ||
          r[49] !== w ||
          r[50] !== D ||
          r[51] !== O
            ? ((M = (0, u.jsxs)(`div`, {
                className: C,
                "data-oai-writing-block-surface": ``,
                ref: n,
                style: w,
                ...p,
                children: [D, O, j],
              })),
              (r[45] = p),
              (r[46] = n),
              (r[47] = j),
              (r[48] = C),
              (r[49] = w),
              (r[50] = D),
              (r[51] = O),
              (r[52] = M))
            : (M = r[52]),
          M
        );
      })),
      (f = (0, l.forwardRef)(function (e, n) {
        let r = (0, c.c)(29),
          i,
          a,
          s,
          l,
          d,
          f,
          p;
        r[0] === e
          ? ((i = r[1]),
            (a = r[2]),
            (s = r[3]),
            (l = r[4]),
            (d = r[5]),
            (f = r[6]),
            (p = r[7]))
          : (({
              className: a,
              actions: i,
              inlineContent: s,
              leadingContent: l,
              title: p,
              style: f,
              ...d
            } = e),
            (r[0] = e),
            (r[1] = i),
            (r[2] = a),
            (r[3] = s),
            (r[4] = l),
            (r[5] = d),
            (r[6] = f),
            (r[7] = p));
        let m;
        r[8] === a
          ? (m = r[9])
          : ((m = t(
              `flex min-w-0 select-none items-center gap-[calc(var(--oai-wb-spacing)*2)] px-[calc(var(--oai-wb-spacing)*4)] py-[calc(var(--oai-wb-spacing)*2.5)]`,
              a,
            )),
            (r[8] = a),
            (r[9] = m));
        let h;
        r[10] === f
          ? (h = r[11])
          : ((h = { ...o, ...f }), (r[10] = f), (r[11] = h));
        let g;
        r[12] !== l || r[13] !== p
          ? ((g =
              l ??
              (0, u.jsx)(`div`, {
                className: `min-w-0 flex-[0_1_auto] overflow-hidden text-ellipsis whitespace-nowrap [color:var(--oai-wb-text-secondary)] [font-size:var(--oai-wb-font-size)] font-medium`,
                children: p,
              })),
            (r[12] = l),
            (r[13] = p),
            (r[14] = g))
          : (g = r[14]);
        let _;
        r[15] === s
          ? (_ = r[16])
          : ((_ =
              s == null
                ? null
                : (0, u.jsx)(`div`, {
                    className: `min-w-0 flex-[1_1_auto]`,
                    children: s,
                  })),
            (r[15] = s),
            (r[16] = _));
        let v;
        r[17] !== g || r[18] !== _
          ? ((v = (0, u.jsxs)(`div`, {
              className: `flex min-w-0 flex-[1_1_auto] items-center gap-[calc(var(--oai-wb-spacing)*2)]`,
              children: [g, _],
            })),
            (r[17] = g),
            (r[18] = _),
            (r[19] = v))
          : (v = r[19]);
        let y;
        r[20] === i
          ? (y = r[21])
          : ((y =
              i == null
                ? null
                : (0, u.jsx)(`div`, {
                    className: `flex flex-[0_0_auto] items-center gap-[var(--oai-wb-spacing)]`,
                    children: i,
                  })),
            (r[20] = i),
            (r[21] = y));
        let b;
        return (
          r[22] !== d ||
          r[23] !== n ||
          r[24] !== m ||
          r[25] !== h ||
          r[26] !== v ||
          r[27] !== y
            ? ((b = (0, u.jsxs)(`header`, {
                className: m,
                ref: n,
                style: h,
                ...d,
                children: [v, y],
              })),
              (r[22] = d),
              (r[23] = n),
              (r[24] = m),
              (r[25] = h),
              (r[26] = v),
              (r[27] = y),
              (r[28] = b))
            : (b = r[28]),
          b
        );
      })),
      (p = (0, l.forwardRef)(function (e, t) {
        let n = (0, c.c)(21),
          r,
          i,
          a,
          o,
          s,
          l,
          p,
          m;
        n[0] === e
          ? ((r = n[1]),
            (i = n[2]),
            (a = n[3]),
            (o = n[4]),
            (s = n[5]),
            (l = n[6]),
            (p = n[7]),
            (m = n[8]))
          : (({
              className: a,
              actions: r,
              children: i,
              headerClassName: o,
              inlineContent: s,
              leadingContent: l,
              title: m,
              ...p
            } = e),
            (n[0] = e),
            (n[1] = r),
            (n[2] = i),
            (n[3] = a),
            (n[4] = o),
            (n[5] = s),
            (n[6] = l),
            (n[7] = p),
            (n[8] = m));
        let h;
        n[9] !== r || n[10] !== o || n[11] !== s || n[12] !== l || n[13] !== m
          ? ((h = (0, u.jsx)(f, {
              actions: r,
              className: o,
              inlineContent: s,
              leadingContent: l,
              title: m,
            })),
            (n[9] = r),
            (n[10] = o),
            (n[11] = s),
            (n[12] = l),
            (n[13] = m),
            (n[14] = h))
          : (h = n[14]);
        let g;
        return (
          n[15] !== i ||
          n[16] !== a ||
          n[17] !== p ||
          n[18] !== t ||
          n[19] !== h
            ? ((g = (0, u.jsxs)(d, {
                className: a,
                ref: t,
                ...p,
                children: [h, i],
              })),
              (n[15] = i),
              (n[16] = a),
              (n[17] = p),
              (n[18] = t),
              (n[19] = h),
              (n[20] = g))
            : (g = n[20]),
          g
        );
      })));
  }))();
}
var h, g, _, v, y;
function b() {
  return (b = e(() => {
    ((h = `_header_ga7l3_2`),
      (g = `_editorControls_ga7l3_2`),
      (_ = `_frame_ga7l3_2`),
      (v = `_editorRegion_ga7l3_2`),
      (y = { header: h, editorControls: g, frame: _, editorRegion: v }));
  }))();
}
function x(e) {
  let n = (0, T.c)(27),
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u;
  if (n[0] !== e) {
    let {
      actions: t,
      className: d,
      headerActions: f,
      headerClassName: p,
      inlineContent: m,
      inlineControlsAppearance: h,
      leadingContent: g,
      status: _,
      viewerCopyMenuItem: v,
      viewerDownloadControl: y,
      viewerEditingControls: b,
      viewerMenuItems: x,
      viewerVersionHistoryMenuItem: S,
      viewerPrimaryAction: C,
      viewerTitleControl: w,
      ...T
    } = e;
    ((r = t),
      (i = d),
      (a = f),
      (o = p),
      (s = m),
      (c = g),
      (u = _),
      (l = T),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = o),
      (n[5] = s),
      (n[6] = c),
      (n[7] = l),
      (n[8] = u));
  } else
    ((r = n[1]),
      (i = n[2]),
      (a = n[3]),
      (o = n[4]),
      (s = n[5]),
      (c = n[6]),
      (l = n[7]),
      (u = n[8]));
  let d;
  n[9] !== r || n[10] !== a
    ? ((d = r ?? a?.map(S)), (n[9] = r), (n[10] = a), (n[11] = d))
    : (d = n[11]);
  let f;
  n[12] === i
    ? (f = n[13])
    : ((f = t(y.frame, y.editorControls, `clear-both my-4`, O, i)),
      (n[12] = i),
      (n[13] = f));
  let m = c == null && `ps-5`,
    h;
  n[14] !== o || n[15] !== m
    ? ((h = t(
        y.header,
        `sticky z-10 pe-2 pt-2 pb-2 [--wb-font-size:var(--text-sm)]`,
        m,
        o,
      )),
      (n[14] = o),
      (n[15] = m),
      (n[16] = h))
    : (h = n[16]);
  let g;
  n[17] !== s || n[18] !== u
    ? ((g = u == null ? s : (0, D.jsxs)(D.Fragment, { children: [u, s] })),
      (n[17] = s),
      (n[18] = u),
      (n[19] = g))
    : (g = n[19]);
  let _;
  return (
    n[20] !== c ||
    n[21] !== l ||
    n[22] !== d ||
    n[23] !== f ||
    n[24] !== h ||
    n[25] !== g
      ? ((_ = (0, D.jsx)(p, {
          actions: d,
          className: f,
          headerClassName: h,
          inlineContent: g,
          leadingContent: c,
          ...l,
        })),
        (n[20] = c),
        (n[21] = l),
        (n[22] = d),
        (n[23] = f),
        (n[24] = h),
        (n[25] = g),
        (n[26] = _))
      : (_ = n[26]),
    _
  );
}
function S(e) {
  let { id: t, content: n } = e;
  return (0, D.jsx)(E.Fragment, { children: n }, t);
}
function C(e) {
  let n = (0, T.c)(8),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ className: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] === r
    ? (a = n[4])
    : ((a = t(y.editorControls, O, r)), (n[3] = r), (n[4] = a));
  let o;
  return (
    n[5] !== i || n[6] !== a
      ? ((o = (0, D.jsx)(d, { className: a, ...i })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = o))
      : (o = n[7]),
    o
  );
}
function w(e) {
  let n = (0, T.c)(8),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ className: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] === r
    ? (a = n[4])
    : ((a = t(y.editorRegion, y.editorControls, O, r)), (n[3] = r), (n[4] = a));
  let o;
  return (
    n[5] !== i || n[6] !== a
      ? ((o = (0, D.jsx)(`div`, { className: a, ...i })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = o))
      : (o = n[7]),
    o
  );
}
var T, E, D, O;
function k() {
  return (k = e(() => {
    ((T = a()),
      m(),
      n(),
      (E = r()),
      b(),
      (D = i()),
      (O = `[--wb-surface-primary:color-mix(in_srgb,var(--color-surface-elevated-secondary)_86%,var(--color-surface))] [--wb-accent:var(--codex-base-accent,var(--color-text-info,var(--color-text)))] [--wb-interactive-background:var(--color-background-primary-ghost-hover)] [--wb-on-accent:var(--color-text-info-solid,var(--color-text-inverse,#fff))] [--wb-selection:var(--color-background-text-selection)] [--wb-font-size:var(--codex-chat-font-size,0.875rem)]`));
  }))();
}
export { k as i, x as n, C as r, w as t };
//# sourceMappingURL=writing-block-surface-e355e6d61607.js.map
