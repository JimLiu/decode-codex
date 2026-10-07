import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var i, a, o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((i = r()),
      (a = t()),
      (o = n()),
      (s = `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`),
      (c = `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`),
      (l = `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0`),
      (u = 20 / 56),
      (d = {
        default: {
          color0: `#FF6C6F`,
          color1: `#FF696B`,
          color2: `#FA6062`,
          filter: `dii`,
          lightInnerShadowMatrix: c,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FFB455`,
          color2: `#FF9C2C`,
          filter: `ii`,
          darkInnerShadowMatrix: `0 0 0 0 0.776555 0 0 0 0 0.325938 0 0 0 0 0.00406886 0 0 0 0.1 0`,
        },
        yellow: {
          color0: `#FFE742`,
          color1: `#FFE236`,
          color2: `#FFCD0F`,
          filter: `none`,
        },
        green: {
          color0: `#A9E597`,
          color1: `#A9E597`,
          color2: `#7DCC60`,
          filter: `dii`,
          lightInnerShadowMatrix: c,
        },
        blue: {
          color0: `#6CB6FF`,
          color1: `#6CB6FF`,
          color2: `#259AFF`,
          filter: `dii`,
          lightInnerShadowMatrix: c,
        },
        purple: {
          color0: `#BCA3F6`,
          color1: `#B59AF5`,
          color2: `#AD8DF4`,
          filter: `dii`,
          lightInnerShadowMatrix: c,
        },
        pink: {
          color0: `#F78DBA`,
          color1: `#F481B3`,
          color2: `#F171AA`,
          filter: `dii`,
          lightInnerShadowMatrix: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.25 0`,
        },
      }),
      (f = (e) => d[e ?? `default`] ?? d.default),
      (p = (e) => {
        let t = (0, i.c)(40),
          { id: n, lightInnerShadowMatrix: r, scale: a } = e,
          c = 3 * a,
          u = 6 * a,
          d = 50.375 * a,
          f = 46 * a,
          p,
          m;
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((p = (0, o.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (m = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (t[0] = p),
            (t[1] = m))
          : ((p = t[0]), (m = t[1]));
        let h = 1 * a,
          g;
        t[2] === h
          ? (g = t[3])
          : ((g = (0, o.jsx)(`feOffset`, { dy: h })), (t[2] = h), (t[3] = g));
        let _ = 1 * a,
          v;
        t[4] === _
          ? (v = t[5])
          : ((v = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: _ })),
            (t[4] = _),
            (t[5] = v));
        let y, b, x, S, C;
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (b = (0, o.jsx)(`feColorMatrix`, { type: `matrix`, values: s })),
            (x = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow`,
            })),
            (S = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow`,
              result: `shape`,
            })),
            (C = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (t[6] = y),
            (t[7] = b),
            (t[8] = x),
            (t[9] = S),
            (t[10] = C))
          : ((y = t[6]), (b = t[7]), (x = t[8]), (S = t[9]), (C = t[10]));
        let w = 1 * a,
          T;
        t[11] === w
          ? (T = t[12])
          : ((T = (0, o.jsx)(`feOffset`, { dy: w })), (t[11] = w), (t[12] = T));
        let E = 0.5 * a,
          D;
        t[13] === E
          ? (D = t[14])
          : ((D = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: E })),
            (t[13] = E),
            (t[14] = D));
        let O;
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[15] = O))
          : (O = t[15]);
        let k;
        t[16] === r
          ? (k = t[17])
          : ((k = (0, o.jsx)(`feColorMatrix`, { type: `matrix`, values: r })),
            (t[16] = r),
            (t[17] = k));
        let A, j;
        t[18] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow`,
            })),
            (j = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (t[18] = A),
            (t[19] = j))
          : ((A = t[18]), (j = t[19]));
        let M = -1 * a,
          N;
        t[20] === M
          ? (N = t[21])
          : ((N = (0, o.jsx)(`feOffset`, { dy: M })), (t[20] = M), (t[21] = N));
        let P = 1 * a,
          F;
        t[22] === P
          ? (F = t[23])
          : ((F = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: P })),
            (t[22] = P),
            (t[23] = F));
        let I, L, R;
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((I = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (L = (0, o.jsx)(`feColorMatrix`, { type: `matrix`, values: l })),
            (R = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow`,
              result: `effect3_innerShadow`,
            })),
            (t[24] = I),
            (t[25] = L),
            (t[26] = R))
          : ((I = t[24]), (L = t[25]), (R = t[26]));
        let z;
        return (
          t[27] !== n ||
          t[28] !== c ||
          t[29] !== v ||
          t[30] !== T ||
          t[31] !== D ||
          t[32] !== u ||
          t[33] !== k ||
          t[34] !== N ||
          t[35] !== F ||
          t[36] !== d ||
          t[37] !== f ||
          t[38] !== g
            ? ((z = (0, o.jsxs)(`filter`, {
                id: n,
                x: c,
                y: u,
                width: d,
                height: f,
                filterUnits: `userSpaceOnUse`,
                colorInterpolationFilters: `sRGB`,
                children: [
                  p,
                  m,
                  g,
                  v,
                  y,
                  b,
                  x,
                  S,
                  C,
                  T,
                  D,
                  O,
                  k,
                  A,
                  j,
                  N,
                  F,
                  I,
                  L,
                  R,
                ],
              })),
              (t[27] = n),
              (t[28] = c),
              (t[29] = v),
              (t[30] = T),
              (t[31] = D),
              (t[32] = u),
              (t[33] = k),
              (t[34] = N),
              (t[35] = F),
              (t[36] = d),
              (t[37] = f),
              (t[38] = g),
              (t[39] = z))
            : (z = t[39]),
          z
        );
      }),
      (m = (e) => {
        let t = (0, i.c)(31),
          { id: n, darkInnerShadowMatrix: r, scale: a } = e,
          s = 3 * a,
          l = 6 * a,
          u = 48.375 * a,
          d = 44 * a,
          f,
          p,
          m;
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((f = (0, o.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (p = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (m = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (t[0] = f),
            (t[1] = p),
            (t[2] = m))
          : ((f = t[0]), (p = t[1]), (m = t[2]));
        let h = 1 * a,
          g;
        t[3] === h
          ? (g = t[4])
          : ((g = (0, o.jsx)(`feOffset`, { dy: h })), (t[3] = h), (t[4] = g));
        let _ = 1 * a,
          v;
        t[5] === _
          ? (v = t[6])
          : ((v = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: _ })),
            (t[5] = _),
            (t[6] = v));
        let y, b, x, S;
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (b = (0, o.jsx)(`feColorMatrix`, { type: `matrix`, values: c })),
            (x = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow`,
            })),
            (S = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (t[7] = y),
            (t[8] = b),
            (t[9] = x),
            (t[10] = S))
          : ((y = t[7]), (b = t[8]), (x = t[9]), (S = t[10]));
        let C = -2 * a,
          w = -1 * a,
          T;
        t[11] !== C || t[12] !== w
          ? ((T = (0, o.jsx)(`feOffset`, { dx: C, dy: w })),
            (t[11] = C),
            (t[12] = w),
            (t[13] = T))
          : (T = t[13]);
        let E = 1.5 * a,
          D;
        t[14] === E
          ? (D = t[15])
          : ((D = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: E })),
            (t[14] = E),
            (t[15] = D));
        let O;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[16] = O))
          : (O = t[16]);
        let k;
        t[17] === r
          ? (k = t[18])
          : ((k = (0, o.jsx)(`feColorMatrix`, { type: `matrix`, values: r })),
            (t[17] = r),
            (t[18] = k));
        let A;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow`,
              result: `effect2_innerShadow`,
            })),
            (t[19] = A))
          : (A = t[19]);
        let j;
        return (
          t[20] !== n ||
          t[21] !== s ||
          t[22] !== v ||
          t[23] !== T ||
          t[24] !== l ||
          t[25] !== D ||
          t[26] !== k ||
          t[27] !== u ||
          t[28] !== d ||
          t[29] !== g
            ? ((j = (0, o.jsxs)(`filter`, {
                id: n,
                x: s,
                y: l,
                width: u,
                height: d,
                filterUnits: `userSpaceOnUse`,
                colorInterpolationFilters: `sRGB`,
                children: [f, p, m, g, v, y, b, x, S, T, D, O, k, A],
              })),
              (t[20] = n),
              (t[21] = s),
              (t[22] = v),
              (t[23] = T),
              (t[24] = l),
              (t[25] = D),
              (t[26] = k),
              (t[27] = u),
              (t[28] = d),
              (t[29] = g),
              (t[30] = j))
            : (j = t[30]),
          j
        );
      }),
      (h = (e) => {
        let t = (0, i.c)(8),
          { id: n, scale: r, variant: a } = e,
          s = r === void 0 ? 1 : r;
        if (a.filter === `none`) return null;
        if (a.filter === `ii`) {
          let e;
          return (
            t[0] !== n || t[1] !== s || t[2] !== a.darkInnerShadowMatrix
              ? ((e = (0, o.jsx)(m, {
                  id: n,
                  darkInnerShadowMatrix: a.darkInnerShadowMatrix,
                  scale: s,
                })),
                (t[0] = n),
                (t[1] = s),
                (t[2] = a.darkInnerShadowMatrix),
                (t[3] = e))
              : (e = t[3]),
            e
          );
        }
        let c;
        return (
          t[4] !== n || t[5] !== s || t[6] !== a.lightInnerShadowMatrix
            ? ((c = (0, o.jsx)(p, {
                id: n,
                lightInnerShadowMatrix: a.lightInnerShadowMatrix,
                scale: s,
              })),
              (t[4] = n),
              (t[5] = s),
              (t[6] = a.lightInnerShadowMatrix),
              (t[7] = c))
            : (c = t[7]),
          c
        );
      }),
      (g = (e) => {
        let t = (0, i.c)(49),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          c;
        t[3] === n ? (c = t[4]) : ((c = f(n)), (t[3] = n), (t[4] = c));
        let l = c,
          u = `${s}-body-filter`,
          d = l.filter === `none` ? void 0 : `url(#${u})`,
          p = `url(#${s}-paint0_linear_11102_3493)`,
          m;
        t[5] === p
          ? (m = t[6])
          : ((m = (0, o.jsx)(`path`, {
              d: `M28.1875 49C27.5357 49 26.8589 48.7759 26.182 48.3527C7.53182 36.751 5 28.1619 5 21.4398C5 13.3983 11.3421 7 19.1882 7C22.2465 7 25.7809 7.97095 28.1875 10.6348C30.594 7.97095 34.1284 7 37.1867 7C45.0329 7 51.375 13.3983 51.375 21.4398C51.375 28.1619 48.8432 36.751 30.1929 48.3527C29.5161 48.7759 28.8392 49 28.1875 49Z`,
              fill: p,
            })),
            (t[5] = p),
            (t[6] = m));
        let g;
        t[7] !== d || t[8] !== m
          ? ((g = (0, o.jsx)(`g`, { filter: d, children: m })),
            (t[7] = d),
            (t[8] = m),
            (t[9] = g))
          : (g = t[9]);
        let _ = `url(#${s}-paint1_linear_11102_3493)`,
          v;
        t[10] === _
          ? (v = t[11])
          : ((v = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 22.561C19 20.7313 20.568 19.1562 22.3896 19.1562C24.2112 19.1562 25.7792 20.7313 25.7792 22.561V26.7515C25.7792 28.5812 24.2112 30.1563 22.3896 30.1563C20.568 30.1563 19 28.5812 19 26.7515V22.561Z`,
              fill: _,
            })),
            (t[10] = _),
            (t[11] = v));
        let y = `url(#${s}-paint2_linear_11102_3493)`,
          b;
        t[12] === y
          ? (b = t[13])
          : ((b = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 22.561C30.2208 20.7313 31.7888 19.1562 33.6104 19.1562C35.432 19.1562 37 20.7313 37 22.561V26.7515C37 28.5812 35.432 30.1563 33.6104 30.1563C31.7888 30.1563 30.2208 28.5812 30.2208 26.7515V22.561Z`,
              fill: y,
            })),
            (t[12] = y),
            (t[13] = b));
        let x, S;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `22.5661`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (S = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `22.5661`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[14] = x),
            (t[15] = S))
          : ((x = t[14]), (S = t[15]));
        let C;
        t[16] !== u || t[17] !== l
          ? ((C = (0, o.jsx)(h, { id: u, variant: l })),
            (t[16] = u),
            (t[17] = l),
            (t[18] = C))
          : (C = t[18]);
        let w = `${s}-paint0_linear_11102_3493`,
          T;
        t[19] === l.color0
          ? (T = t[20])
          : ((T = (0, o.jsx)(`stop`, { stopColor: l.color0 })),
            (t[19] = l.color0),
            (t[20] = T));
        let E;
        t[21] === l.color1
          ? (E = t[22])
          : ((E = (0, o.jsx)(`stop`, { offset: `0.625`, stopColor: l.color1 })),
            (t[21] = l.color1),
            (t[22] = E));
        let D;
        t[23] === l.color2
          ? (D = t[24])
          : ((D = (0, o.jsx)(`stop`, { offset: `1`, stopColor: l.color2 })),
            (t[23] = l.color2),
            (t[24] = D));
        let O;
        t[25] !== w || t[26] !== T || t[27] !== E || t[28] !== D
          ? ((O = (0, o.jsxs)(`linearGradient`, {
              id: w,
              x1: `28.1875`,
              y1: `7`,
              x2: `28.1875`,
              y2: `47.6154`,
              gradientUnits: `userSpaceOnUse`,
              children: [T, E, D],
            })),
            (t[25] = w),
            (t[26] = T),
            (t[27] = E),
            (t[28] = D),
            (t[29] = O))
          : (O = t[29]);
        let k = `${s}-paint1_linear_11102_3493`,
          A,
          j;
        t[30] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (j = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[30] = A),
            (t[31] = j))
          : ((A = t[30]), (j = t[31]));
        let M;
        t[32] === k
          ? (M = t[33])
          : ((M = (0, o.jsxs)(`linearGradient`, {
              id: k,
              x1: `22.3896`,
              y1: `19.1562`,
              x2: `22.3896`,
              y2: `30.1562`,
              gradientUnits: `userSpaceOnUse`,
              children: [A, j],
            })),
            (t[32] = k),
            (t[33] = M));
        let N = `${s}-paint2_linear_11102_3493`,
          P,
          F;
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((P = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (F = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[34] = P),
            (t[35] = F))
          : ((P = t[34]), (F = t[35]));
        let I;
        t[36] === N
          ? (I = t[37])
          : ((I = (0, o.jsxs)(`linearGradient`, {
              id: N,
              x1: `33.6104`,
              y1: `19.1562`,
              x2: `33.6104`,
              y2: `30.1562`,
              gradientUnits: `userSpaceOnUse`,
              children: [P, F],
            })),
            (t[36] = N),
            (t[37] = I));
        let L;
        t[38] !== C || t[39] !== O || t[40] !== M || t[41] !== I
          ? ((L = (0, o.jsxs)(`defs`, { children: [C, O, M, I] })),
            (t[38] = C),
            (t[39] = O),
            (t[40] = M),
            (t[41] = I),
            (t[42] = L))
          : (L = t[42]);
        let R;
        return (
          t[43] !== r ||
          t[44] !== L ||
          t[45] !== g ||
          t[46] !== v ||
          t[47] !== b
            ? ((R = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [g, v, b, x, S, L],
              })),
              (t[43] = r),
              (t[44] = L),
              (t[45] = g),
              (t[46] = v),
              (t[47] = b),
              (t[48] = R))
            : (R = t[48]),
          R
        );
      }),
      (_ = (e) => {
        let t = (0, i.c)(42),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          c;
        t[3] === n ? (c = t[4]) : ((c = f(n)), (t[3] = n), (t[4] = c));
        let l = c,
          d = `${s}-body-filter`,
          p = l.filter === `none` ? void 0 : `url(#${d})`,
          m = `url(#${s}-paint0_linear_14853_20965)`,
          g;
        t[5] === m
          ? (g = t[6])
          : ((g = (0, o.jsx)(`path`, {
              d: `M10.1562 17.5C9.92346 17.5 9.68174 17.42 9.44001 17.2688C2.77922 13.1253 1.875 10.0578 1.875 7.65707C1.875 4.78512 4.14003 2.5 6.94223 2.5C8.03445 2.5 9.29675 2.84677 10.1562 3.79816C11.0157 2.84677 12.278 2.5 13.3703 2.5C16.1725 2.5 18.4375 4.78512 18.4375 7.65707C18.4375 10.0578 17.5333 13.1253 10.8725 17.2688C10.6307 17.42 10.389 17.5 10.1562 17.5Z`,
              fill: m,
            })),
            (t[5] = m),
            (t[6] = g));
        let _;
        t[7] !== p || t[8] !== g
          ? ((_ = (0, o.jsx)(`g`, { filter: p, children: g })),
            (t[7] = p),
            (t[8] = g),
            (t[9] = _))
          : (_ = t[9]);
        let v = `url(#${s}-eye-gradient)`,
          y;
        t[10] === v
          ? (y = t[11])
          : ((y = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.63281 8.35764C6.63281 7.60137 7.19241 7 7.94868 7C8.70496 7 9.26455 7.60137 9.26455 8.35764V10.0286C9.26455 10.7849 8.70496 11.3862 7.94868 11.3862C7.19241 11.3862 6.63281 10.7849 6.63281 10.0286V8.35764Z`,
              fill: v,
            })),
            (t[10] = v),
            (t[11] = y));
        let b = `url(#${s}-eye-gradient)`,
          x;
        t[12] === b
          ? (x = t[13])
          : ((x = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M11.0488 8.35764C11.0488 7.60137 11.6084 7 12.3647 7C13.121 7 13.6806 7.60137 13.6806 8.35764V10.0286C13.6806 10.7849 13.121 11.3862 12.3647 11.3862C11.6084 11.3862 11.0488 10.7849 11.0488 10.0286V8.35764Z`,
              fill: b,
            })),
            (t[12] = b),
            (t[13] = x));
        let S;
        t[14] !== d || t[15] !== l
          ? ((S = (0, o.jsx)(h, { id: d, scale: u, variant: l })),
            (t[14] = d),
            (t[15] = l),
            (t[16] = S))
          : (S = t[16]);
        let C = `${s}-paint0_linear_14853_20965`,
          w;
        t[17] === l.color0
          ? (w = t[18])
          : ((w = (0, o.jsx)(`stop`, { stopColor: l.color0 })),
            (t[17] = l.color0),
            (t[18] = w));
        let T;
        t[19] === l.color1
          ? (T = t[20])
          : ((T = (0, o.jsx)(`stop`, { offset: `0.625`, stopColor: l.color1 })),
            (t[19] = l.color1),
            (t[20] = T));
        let E;
        t[21] === l.color2
          ? (E = t[22])
          : ((E = (0, o.jsx)(`stop`, { offset: `1`, stopColor: l.color2 })),
            (t[21] = l.color2),
            (t[22] = E));
        let D;
        t[23] !== C || t[24] !== w || t[25] !== T || t[26] !== E
          ? ((D = (0, o.jsxs)(`linearGradient`, {
              id: C,
              x1: `10.1562`,
              y1: `2.5`,
              x2: `10.1562`,
              y2: `17.0055`,
              gradientUnits: `userSpaceOnUse`,
              children: [w, T, E],
            })),
            (t[23] = C),
            (t[24] = w),
            (t[25] = T),
            (t[26] = E),
            (t[27] = D))
          : (D = t[27]);
        let O = `${s}-eye-gradient`,
          k,
          A;
        t[28] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (A = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[28] = k),
            (t[29] = A))
          : ((k = t[28]), (A = t[29]));
        let j;
        t[30] === O
          ? (j = t[31])
          : ((j = (0, o.jsxs)(`linearGradient`, {
              id: O,
              x1: `0`,
              y1: `7`,
              x2: `0`,
              y2: `11.3862`,
              gradientUnits: `userSpaceOnUse`,
              children: [k, A],
            })),
            (t[30] = O),
            (t[31] = j));
        let M;
        t[32] !== S || t[33] !== D || t[34] !== j
          ? ((M = (0, o.jsxs)(`defs`, { children: [S, D, j] })),
            (t[32] = S),
            (t[33] = D),
            (t[34] = j),
            (t[35] = M))
          : (M = t[35]);
        let N;
        return (
          t[36] !== r ||
          t[37] !== M ||
          t[38] !== _ ||
          t[39] !== y ||
          t[40] !== x
            ? ((N = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [_, y, x, M],
              })),
              (t[36] = r),
              (t[37] = M),
              (t[38] = _),
              (t[39] = y),
              (t[40] = x),
              (t[41] = N))
            : (N = t[41]),
          N
        );
      }));
  }))();
}
export { _ as n, v as r, g as t };
//# sourceMappingURL=Aime-c33a2a09704b.js.map
