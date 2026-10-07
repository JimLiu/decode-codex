import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((i = r()),
      (a = t()),
      (o = n()),
      (s = {
        default: {
          color0: `#7CB6FF`,
          color1: `#7CB6FF`,
          color2: `#3689EB`,
          matrix0: `0 0 0 0 0.8487 0 0 0 0 0.919307 0 0 0 0 1 0 0 0 0.5 0`,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FF6C6F`,
          color2: `#FA6062`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.25 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FFB455`,
          color2: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        yellow: {
          color0: `#FFE742`,
          color1: `#FFE236`,
          color2: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        green: {
          color0: `#A9E597`,
          color1: `#A9E597`,
          color2: `#7DCC60`,
          matrix0: `0 0 0 0 0.8487 0 0 0 0 0.919307 0 0 0 0 1 0 0 0 0.5 0`,
        },
        purple: {
          color0: `#B99EF8`,
          color1: `#B99EF8`,
          color2: `#A47AF5`,
          matrix0: `0 0 0 0 0.93948 0 0 0 0 0.8487 0 0 0 0 1 0 0 0 0.5 0`,
        },
        pink: {
          color0: `#F886B7`,
          color1: `#F886B7`,
          color2: `#EE569F`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.8487 0 0 0 0 0.904315 0 0 0 0.5 0`,
        },
      }),
      (c = (e) => s[e ?? `default`] ?? s.default),
      (l = (e) => {
        let t = (0, i.c)(58),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          l;
        t[3] === n ? (l = t[4]) : ((l = c(n)), (t[3] = n), (t[4] = l));
        let u = l,
          d = `url(#${s}-filter0_i_11102_3511)`,
          f = `url(#${s}-paint0_linear_11102_3511)`,
          p;
        t[5] === f
          ? (p = t[6])
          : ((p = (0, o.jsx)(`path`, {
              d: `M28.2205 6C40.8678 6.0001 51.4409 15.7181 51.4409 28.0317C51.4409 40.3454 40.8678 50.0634 28.2205 50.0635C24.1614 50.0634 20.3392 49.0626 17.0111 47.3099L11.781 48.5636C9.06055 49.2926 6.78449 47.7843 7.65607 44.5316L8.66525 39.8416C6.39219 36.4531 5 32.4054 5 28.0317C5 15.718 15.5732 6.00012 28.2205 6Z`,
              fill: f,
            })),
            (t[5] = f),
            (t[6] = p));
        let m;
        t[7] !== d || t[8] !== p
          ? ((m = (0, o.jsx)(`g`, { filter: d, children: p })),
            (t[7] = d),
            (t[8] = p),
            (t[9] = m))
          : (m = t[9]);
        let h = `url(#${s}-paint1_linear_11102_3511)`,
          g;
        t[10] === h
          ? (g = t[11])
          : ((g = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 26.4048C19 24.575 20.568 23 22.3896 23C24.2112 23 25.7792 24.575 25.7792 26.4048V30.5952C25.7792 32.425 24.2112 34 22.3896 34C20.568 34 19 32.425 19 30.5952V26.4048Z`,
              fill: h,
            })),
            (t[10] = h),
            (t[11] = g));
        let _ = `url(#${s}-paint2_linear_11102_3511)`,
          v;
        t[12] === _
          ? (v = t[13])
          : ((v = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 26.4048C30.2208 24.575 31.7888 23 33.6104 23C35.432 23 37 24.575 37 26.4048V30.5952C37 32.425 35.432 34 33.6104 34C31.7888 34 30.2208 32.425 30.2208 30.5952V26.4048Z`,
              fill: _,
            })),
            (t[12] = _),
            (t[13] = v));
        let y, b;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `26.4098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (b = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `26.4098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[14] = y),
            (t[15] = b))
          : ((y = t[14]), (b = t[15]));
        let x = `${s}-filter0_i_11102_3511`,
          S,
          C,
          w,
          T,
          E,
          D;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, o.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (C = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (w = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (T = (0, o.jsx)(`feOffset`, { dy: `1` })),
            (E = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (D = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[16] = S),
            (t[17] = C),
            (t[18] = w),
            (t[19] = T),
            (t[20] = E),
            (t[21] = D))
          : ((S = t[16]),
            (C = t[17]),
            (w = t[18]),
            (T = t[19]),
            (E = t[20]),
            (D = t[21]));
        let O;
        t[22] === u.matrix0
          ? (O = t[23])
          : ((O = (0, o.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: u.matrix0,
            })),
            (t[22] = u.matrix0),
            (t[23] = O));
        let k;
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3511`,
            })),
            (t[24] = k))
          : (k = t[24]);
        let A;
        t[25] !== x || t[26] !== O
          ? ((A = (0, o.jsxs)(`filter`, {
              id: x,
              x: `5`,
              y: `6`,
              width: `46.4409`,
              height: `45.0635`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [S, C, w, T, E, D, O, k],
            })),
            (t[25] = x),
            (t[26] = O),
            (t[27] = A))
          : (A = t[27]);
        let j = `${s}-paint0_linear_11102_3511`,
          M;
        t[28] === u.color0
          ? (M = t[29])
          : ((M = (0, o.jsx)(`stop`, { stopColor: u.color0 })),
            (t[28] = u.color0),
            (t[29] = M));
        let N;
        t[30] === u.color1
          ? (N = t[31])
          : ((N = (0, o.jsx)(`stop`, { offset: `0.5`, stopColor: u.color1 })),
            (t[30] = u.color1),
            (t[31] = N));
        let P;
        t[32] === u.color2
          ? (P = t[33])
          : ((P = (0, o.jsx)(`stop`, { offset: `1`, stopColor: u.color2 })),
            (t[32] = u.color2),
            (t[33] = P));
        let F;
        t[34] !== j || t[35] !== M || t[36] !== N || t[37] !== P
          ? ((F = (0, o.jsxs)(`linearGradient`, {
              id: j,
              x1: `28.2205`,
              y1: `6`,
              x2: `28.2205`,
              y2: `50.0635`,
              gradientUnits: `userSpaceOnUse`,
              children: [M, N, P],
            })),
            (t[34] = j),
            (t[35] = M),
            (t[36] = N),
            (t[37] = P),
            (t[38] = F))
          : (F = t[38]);
        let I = `${s}-paint1_linear_11102_3511`,
          L,
          R;
        t[39] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((L = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (R = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[39] = L),
            (t[40] = R))
          : ((L = t[39]), (R = t[40]));
        let z;
        t[41] === I
          ? (z = t[42])
          : ((z = (0, o.jsxs)(`linearGradient`, {
              id: I,
              x1: `22.3896`,
              y1: `23`,
              x2: `22.3896`,
              y2: `34`,
              gradientUnits: `userSpaceOnUse`,
              children: [L, R],
            })),
            (t[41] = I),
            (t[42] = z));
        let B = `${s}-paint2_linear_11102_3511`,
          V,
          H;
        t[43] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((V = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (H = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[43] = V),
            (t[44] = H))
          : ((V = t[43]), (H = t[44]));
        let U;
        t[45] === B
          ? (U = t[46])
          : ((U = (0, o.jsxs)(`linearGradient`, {
              id: B,
              x1: `33.6104`,
              y1: `23`,
              x2: `33.6104`,
              y2: `34`,
              gradientUnits: `userSpaceOnUse`,
              children: [V, H],
            })),
            (t[45] = B),
            (t[46] = U));
        let W;
        t[47] !== A || t[48] !== F || t[49] !== z || t[50] !== U
          ? ((W = (0, o.jsxs)(`defs`, { children: [A, F, z, U] })),
            (t[47] = A),
            (t[48] = F),
            (t[49] = z),
            (t[50] = U),
            (t[51] = W))
          : (W = t[51]);
        let G;
        return (
          t[52] !== r ||
          t[53] !== W ||
          t[54] !== m ||
          t[55] !== g ||
          t[56] !== v
            ? ((G = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [m, g, v, y, b, W],
              })),
              (t[52] = r),
              (t[53] = W),
              (t[54] = m),
              (t[55] = g),
              (t[56] = v),
              (t[57] = G))
            : (G = t[57]),
          G
        );
      }),
      (u = (e) => {
        let t = (0, i.c)(51),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          l;
        t[3] === n ? (l = t[4]) : ((l = c(n)), (t[3] = n), (t[4] = l));
        let u = l,
          d = `url(#${s}-filter0_i_14853_20819)`,
          f = `url(#${s}-paint0_linear_14853_20819)`,
          p;
        t[5] === f
          ? (p = t[6])
          : ((p = (0, o.jsx)(`path`, {
              d: `M10 2.04102C14.5775 2.04102 18.3748 5.55844 18.375 10C18.3747 14.4415 14.5774 17.959 10 17.959C8.531 17.959 7.14789 17.5959 5.94434 16.9609L3.87598 17.4902L3.875 17.4893C3.05722 17.7003 2.30667 16.9669 2.5 16.1445L2.93457 14.2686C2.10894 13.0382 1.6251 11.5735 1.625 10C1.62519 5.55844 5.42252 2.04102 10 2.04102Z`,
              fill: f,
            })),
            (t[5] = f),
            (t[6] = p));
        let m;
        t[7] !== d || t[8] !== p
          ? ((m = (0, o.jsx)(`g`, { filter: d, children: p })),
            (t[7] = d),
            (t[8] = p),
            (t[9] = m))
          : (m = t[9]);
        let h = `url(#${s}-eye-gradient)`,
          g;
        t[10] === h
          ? (g = t[11])
          : ((g = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47656 9.16477C6.47656 8.4085 7.03616 7.80713 7.79243 7.80713C8.54871 7.80713 9.1083 8.4085 9.1083 9.16477V10.8357C9.1083 11.592 8.54871 12.1934 7.79243 12.1934C7.03616 12.1934 6.47656 11.592 6.47656 10.8357V9.16477Z`,
              fill: h,
            })),
            (t[10] = h),
            (t[11] = g));
        let _ = `url(#${s}-eye-gradient)`,
          v;
        t[12] === _
          ? (v = t[13])
          : ((v = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 9.16477C10.8926 8.4085 11.4522 7.80713 12.2084 7.80713C12.9647 7.80713 13.5243 8.4085 13.5243 9.16477V10.8357C13.5243 11.592 12.9647 12.1934 12.2084 12.1934C11.4522 12.1934 10.8926 11.592 10.8926 10.8357V9.16477Z`,
              fill: _,
            })),
            (t[12] = _),
            (t[13] = v));
        let y = `${s}-filter0_i_14853_20819`,
          b,
          x,
          S,
          C,
          w,
          T;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((b = (0, o.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (x = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (S = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (C = (0, o.jsx)(`feOffset`, { dy: `0.5` })),
            (w = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (T = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[14] = b),
            (t[15] = x),
            (t[16] = S),
            (t[17] = C),
            (t[18] = w),
            (t[19] = T))
          : ((b = t[14]),
            (x = t[15]),
            (S = t[16]),
            (C = t[17]),
            (w = t[18]),
            (T = t[19]));
        let E;
        t[20] === u.matrix0
          ? (E = t[21])
          : ((E = (0, o.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: u.matrix0,
            })),
            (t[20] = u.matrix0),
            (t[21] = E));
        let D;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20819`,
            })),
            (t[22] = D))
          : (D = t[22]);
        let O;
        t[23] !== y || t[24] !== E
          ? ((O = (0, o.jsxs)(`filter`, {
              id: y,
              x: `1.625`,
              y: `2.04102`,
              width: `16.75`,
              height: `16.418`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [b, x, S, C, w, T, E, D],
            })),
            (t[23] = y),
            (t[24] = E),
            (t[25] = O))
          : (O = t[25]);
        let k = `${s}-paint0_linear_14853_20819`,
          A;
        t[26] === u.color0
          ? (A = t[27])
          : ((A = (0, o.jsx)(`stop`, { stopColor: u.color0 })),
            (t[26] = u.color0),
            (t[27] = A));
        let j;
        t[28] === u.color1
          ? (j = t[29])
          : ((j = (0, o.jsx)(`stop`, { offset: `0.5`, stopColor: u.color1 })),
            (t[28] = u.color1),
            (t[29] = j));
        let M;
        t[30] === u.color2
          ? (M = t[31])
          : ((M = (0, o.jsx)(`stop`, { offset: `1`, stopColor: u.color2 })),
            (t[30] = u.color2),
            (t[31] = M));
        let N;
        t[32] !== k || t[33] !== A || t[34] !== j || t[35] !== M
          ? ((N = (0, o.jsxs)(`linearGradient`, {
              id: k,
              x1: `10`,
              y1: `2.04102`,
              x2: `10`,
              y2: `17.959`,
              gradientUnits: `userSpaceOnUse`,
              children: [A, j, M],
            })),
            (t[32] = k),
            (t[33] = A),
            (t[34] = j),
            (t[35] = M),
            (t[36] = N))
          : (N = t[36]);
        let P = `${s}-eye-gradient`,
          F,
          I;
        t[37] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((F = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (I = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[37] = F),
            (t[38] = I))
          : ((F = t[37]), (I = t[38]));
        let L;
        t[39] === P
          ? (L = t[40])
          : ((L = (0, o.jsxs)(`linearGradient`, {
              id: P,
              x1: `0`,
              y1: `7.80713`,
              x2: `0`,
              y2: `12.1934`,
              gradientUnits: `userSpaceOnUse`,
              children: [F, I],
            })),
            (t[39] = P),
            (t[40] = L));
        let R;
        t[41] !== O || t[42] !== N || t[43] !== L
          ? ((R = (0, o.jsxs)(`defs`, { children: [O, N, L] })),
            (t[41] = O),
            (t[42] = N),
            (t[43] = L),
            (t[44] = R))
          : (R = t[44]);
        let z;
        return (
          t[45] !== r ||
          t[46] !== R ||
          t[47] !== m ||
          t[48] !== g ||
          t[49] !== v
            ? ((z = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [m, g, v, R],
              })),
              (t[45] = r),
              (t[46] = R),
              (t[47] = m),
              (t[48] = g),
              (t[49] = v),
              (t[50] = z))
            : (z = t[50]),
          z
        );
      }));
  }))();
}
export { u as n, d as r, l as t };
//# sourceMappingURL=Yo-18244973213d.js.map
