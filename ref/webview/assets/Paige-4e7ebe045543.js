import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var ee, te, i, a, o;
function s() {
  return (s = e(() => {
    ((ee = r()),
      (te = t()),
      (i = n()),
      (a = (e) => {
        let t = (0, ee.c)(74),
          n;
        if (t[0] !== e) {
          let { color: r, ...ee } = e;
          ((n = ee), (t[0] = e), (t[1] = n));
        } else n = t[1];
        let r = (0, te.useId)(),
          a = `url(#${r}-filter0_ii_11102_3492)`,
          o = `url(#${r}-paint0_linear_11102_3492)`,
          s;
        t[2] === o
          ? (s = t[3])
          : ((s = (0, i.jsx)(`path`, {
              d: `M10 14C10 9.32249 13.1975 6.125 17.875 6.125H30.5754C32.263 6.125 33.0944 6.46935 34.2877 7.66269L45.2123 18.5873C46.4056 19.7806 46.75 20.612 46.75 22.2996V42C46.75 46.6775 43.5525 49.875 38.875 49.875H17.875C13.1975 49.875 10 46.6775 10 42V14Z`,
              fill: o,
            })),
            (t[2] = o),
            (t[3] = s));
        let c;
        t[4] !== a || t[5] !== s
          ? ((c = (0, i.jsx)(`g`, { filter: a, children: s })),
            (t[4] = a),
            (t[5] = s),
            (t[6] = c))
          : (c = t[6]);
        let ne = `url(#${r}-filter1_d_11102_3492)`,
          re = `url(#${r}-paint1_linear_11102_3492)`,
          l;
        t[7] === re
          ? (l = t[8])
          : ((l = (0, i.jsx)(`path`, {
              d: `M30.625 6.13184C32.0868 6.13184 32.8373 6.58727 33.9131 7.66309L44.8369 18.5869C45.9126 19.6626 46.3682 20.3643 46.3682 21.875H34.3438C32.1349 21.875 30.625 20.3651 30.625 18.1563V6.13184Z`,
              fill: re,
            })),
            (t[7] = re),
            (t[8] = l));
        let u;
        t[9] !== ne || t[10] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: ne, children: l })),
            (t[9] = ne),
            (t[10] = l),
            (t[11] = u))
          : (u = t[11]);
        let ie = `url(#${r}-paint2_linear_11102_3492)`,
          d;
        t[12] === ie
          ? (d = t[13])
          : ((d = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 33.1548C19 31.325 20.568 29.75 22.3896 29.75C24.2112 29.75 25.7792 31.325 25.7792 33.1548V37.3452C25.7792 39.175 24.2112 40.75 22.3896 40.75C20.568 40.75 19 39.175 19 37.3452V33.1548Z`,
              fill: ie,
            })),
            (t[12] = ie),
            (t[13] = d));
        let f = `url(#${r}-paint3_linear_11102_3492)`,
          p;
        t[14] === f
          ? (p = t[15])
          : ((p = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 33.1548C30.2208 31.325 31.7888 29.75 33.6104 29.75C35.432 29.75 37 31.325 37 33.1548V37.3452C37 39.175 35.432 40.75 33.6104 40.75C31.7888 40.75 30.2208 39.175 30.2208 37.3452V33.1548Z`,
              fill: f,
            })),
            (t[14] = f),
            (t[15] = p));
        let m, h;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((m = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `33.1598`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (h = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `33.1598`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[16] = m),
            (t[17] = h))
          : ((m = t[16]), (h = t[17]));
        let g = `${r}-filter0_ii_11102_3492`,
          _,
          v,
          y,
          b,
          x,
          S,
          C,
          w,
          T,
          E,
          D,
          O,
          k,
          A;
        t[18] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((_ = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (v = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (y = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (b = (0, i.jsx)(`feOffset`, {})),
            (x = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (S = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (C = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (w = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3492`,
            })),
            (T = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (E = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (D = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (O = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (k = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.811765 0 0 0 0 0.803922 0 0 0 0 0.811765 0 0 0 0.25 0`,
            })),
            (A = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3492`,
              result: `effect2_innerShadow_11102_3492`,
            })),
            (t[18] = _),
            (t[19] = v),
            (t[20] = y),
            (t[21] = b),
            (t[22] = x),
            (t[23] = S),
            (t[24] = C),
            (t[25] = w),
            (t[26] = T),
            (t[27] = E),
            (t[28] = D),
            (t[29] = O),
            (t[30] = k),
            (t[31] = A))
          : ((_ = t[18]),
            (v = t[19]),
            (y = t[20]),
            (b = t[21]),
            (x = t[22]),
            (S = t[23]),
            (C = t[24]),
            (w = t[25]),
            (T = t[26]),
            (E = t[27]),
            (D = t[28]),
            (O = t[29]),
            (k = t[30]),
            (A = t[31]));
        let j;
        t[32] === g
          ? (j = t[33])
          : ((j = (0, i.jsxs)(`filter`, {
              id: g,
              x: `10`,
              y: `4.125`,
              width: `36.75`,
              height: `45.75`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [_, v, y, b, x, S, C, w, T, E, D, O, k, A],
            })),
            (t[32] = g),
            (t[33] = j));
        let M = `${r}-filter1_d_11102_3492`,
          N,
          P,
          F,
          I,
          L,
          R,
          z,
          B;
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((N = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (P = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (F = (0, i.jsx)(`feOffset`, { dx: `-1`, dy: `1` })),
            (I = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (L = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (R = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.601844 0 0 0 0 0.601844 0 0 0 0 0.601844 0 0 0 0.2 0`,
            })),
            (z = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3492`,
            })),
            (B = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3492`,
              result: `shape`,
            })),
            (t[34] = N),
            (t[35] = P),
            (t[36] = F),
            (t[37] = I),
            (t[38] = L),
            (t[39] = R),
            (t[40] = z),
            (t[41] = B))
          : ((N = t[34]),
            (P = t[35]),
            (F = t[36]),
            (I = t[37]),
            (L = t[38]),
            (R = t[39]),
            (z = t[40]),
            (B = t[41]));
        let V;
        t[42] === M
          ? (V = t[43])
          : ((V = (0, i.jsxs)(`filter`, {
              id: M,
              x: `27.625`,
              y: `5.13184`,
              width: `19.7432`,
              height: `19.7432`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [N, P, F, I, L, R, z, B],
            })),
            (t[42] = M),
            (t[43] = V));
        let H = `${r}-paint0_linear_11102_3492`,
          U,
          W;
        t[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((U = (0, i.jsx)(`stop`, { stopColor: `#F4F4F4` })),
            (W = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#DFDFDF` })),
            (t[44] = U),
            (t[45] = W))
          : ((U = t[44]), (W = t[45]));
        let G;
        t[46] === H
          ? (G = t[47])
          : ((G = (0, i.jsxs)(`linearGradient`, {
              id: H,
              x1: `28.375`,
              y1: `6.125`,
              x2: `28.375`,
              y2: `49`,
              gradientUnits: `userSpaceOnUse`,
              children: [U, W],
            })),
            (t[46] = H),
            (t[47] = G));
        let K = `${r}-paint1_linear_11102_3492`,
          q,
          J;
        t[48] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((q = (0, i.jsx)(`stop`, { stopColor: `#FBFCFD` })),
            (J = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#F3F3F3` })),
            (t[48] = q),
            (t[49] = J))
          : ((q = t[48]), (J = t[49]));
        let Y;
        t[50] === K
          ? (Y = t[51])
          : ((Y = (0, i.jsxs)(`linearGradient`, {
              id: K,
              x1: `38.4906`,
              y1: `6.14294`,
              x2: `38.4906`,
              y2: `21.3564`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, J],
            })),
            (t[50] = K),
            (t[51] = Y));
        let X = `${r}-paint2_linear_11102_3492`,
          Z,
          Q;
        t[52] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[52] = Z),
            (t[53] = Q))
          : ((Z = t[52]), (Q = t[53]));
        let $;
        t[54] === X
          ? ($ = t[55])
          : (($ = (0, i.jsxs)(`linearGradient`, {
              id: X,
              x1: `22.3896`,
              y1: `29.75`,
              x2: `22.3896`,
              y2: `40.75`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (t[54] = X),
            (t[55] = $));
        let ae = `${r}-paint3_linear_11102_3492`,
          oe,
          se;
        t[56] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((oe = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (se = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[56] = oe),
            (t[57] = se))
          : ((oe = t[56]), (se = t[57]));
        let ce;
        t[58] === ae
          ? (ce = t[59])
          : ((ce = (0, i.jsxs)(`linearGradient`, {
              id: ae,
              x1: `33.6104`,
              y1: `29.75`,
              x2: `33.6104`,
              y2: `40.75`,
              gradientUnits: `userSpaceOnUse`,
              children: [oe, se],
            })),
            (t[58] = ae),
            (t[59] = ce));
        let le;
        t[60] !== j ||
        t[61] !== V ||
        t[62] !== G ||
        t[63] !== Y ||
        t[64] !== $ ||
        t[65] !== ce
          ? ((le = (0, i.jsxs)(`defs`, { children: [j, V, G, Y, $, ce] })),
            (t[60] = j),
            (t[61] = V),
            (t[62] = G),
            (t[63] = Y),
            (t[64] = $),
            (t[65] = ce),
            (t[66] = le))
          : (le = t[66]);
        let ue;
        return (
          t[67] !== n ||
          t[68] !== d ||
          t[69] !== p ||
          t[70] !== c ||
          t[71] !== le ||
          t[72] !== u
            ? ((ue = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...n,
                children: [c, u, d, p, m, h, le],
              })),
              (t[67] = n),
              (t[68] = d),
              (t[69] = p),
              (t[70] = c),
              (t[71] = le),
              (t[72] = u),
              (t[73] = ue))
            : (ue = t[73]),
          ue
        );
      }),
      (o = (e) => {
        let t = (0, ee.c)(67),
          n;
        if (t[0] !== e) {
          let { color: r, ...ee } = e;
          ((n = ee), (t[0] = e), (t[1] = n));
        } else n = t[1];
        let r = (0, te.useId)(),
          a = `url(#${r}-filter0_ii_14853_20971)`,
          o = `url(#${r}-paint0_linear_14853_20971)`,
          s;
        t[2] === o
          ? (s = t[3])
          : ((s = (0, i.jsx)(`path`, {
              d: `M3.28552 4.87689C3.28552 3.16767 4.45393 1.99927 6.16315 1.99927H10.804C11.4207 1.99927 11.7245 2.1251 12.1606 2.56116L16.1526 6.55316C16.5886 6.98922 16.7144 7.293 16.7144 7.90968V15.1085C16.7144 16.8177 15.546 17.9861 13.8368 17.9861H6.16315C4.45393 17.9861 3.28552 16.8177 3.28552 15.1085V4.87689Z`,
              fill: o,
            })),
            (t[2] = o),
            (t[3] = s));
        let c;
        t[4] !== a || t[5] !== s
          ? ((c = (0, i.jsx)(`g`, { filter: a, children: s })),
            (t[4] = a),
            (t[5] = s),
            (t[6] = c))
          : (c = t[6]);
        let ne = `url(#${r}-filter1_d_14853_20971)`,
          re = `url(#${r}-paint1_linear_14853_20971)`,
          l;
        t[7] === re
          ? (l = t[8])
          : ((l = (0, i.jsx)(`path`, {
              d: `M10.9592 2.00562C11.499 2.00562 11.7676 2.16798 12.1607 2.56109L16.1524 6.5528C16.5455 6.94588 16.7076 7.21832 16.7076 7.75431H12.3181C11.511 7.75431 10.9592 7.20257 10.9592 6.39543V2.00562Z`,
              fill: re,
            })),
            (t[7] = re),
            (t[8] = l));
        let u;
        t[9] !== ne || t[10] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: ne, children: l })),
            (t[9] = ne),
            (t[10] = l),
            (t[11] = u))
          : (u = t[11]);
        let ie = `url(#${r}-eye-gradient)`,
          d;
        t[12] === ie
          ? (d = t[13])
          : ((d = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.78571 11.841C6.78571 11.1875 7.34571 10.625 7.99629 10.625C8.64686 10.625 9.20686 11.1875 9.20686 11.841V13.3376C9.20686 13.9911 8.64686 14.5536 7.99629 14.5536C7.34571 14.5536 6.78571 13.9911 6.78571 13.3376V11.841Z`,
              fill: ie,
            })),
            (t[12] = ie),
            (t[13] = d));
        let f = `url(#${r}-eye-gradient)`,
          p;
        t[14] === f
          ? (p = t[15])
          : ((p = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.7931 11.841C10.7931 11.1875 11.3532 10.625 12.0037 10.625C12.6543 10.625 13.2143 11.1875 13.2143 11.841V13.3376C13.2143 13.9911 12.6543 14.5536 12.0037 14.5536C11.3532 14.5536 10.7931 13.9911 10.7931 13.3376V11.841Z`,
              fill: f,
            })),
            (t[14] = f),
            (t[15] = p));
        let m = `${r}-filter0_ii_14853_20971`,
          h,
          g,
          _,
          v,
          y,
          b,
          x,
          S,
          C,
          w,
          T,
          E,
          D,
          O;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((h = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (g = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (_ = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (v = (0, i.jsx)(`feOffset`, {})),
            (y = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (b = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (x = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (S = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20971`,
            })),
            (C = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (w = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (T = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (E = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (D = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.811765 0 0 0 0 0.803922 0 0 0 0 0.811765 0 0 0 0.25 0`,
            })),
            (O = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20971`,
              result: `effect2_innerShadow_14853_20971`,
            })),
            (t[16] = h),
            (t[17] = g),
            (t[18] = _),
            (t[19] = v),
            (t[20] = y),
            (t[21] = b),
            (t[22] = x),
            (t[23] = S),
            (t[24] = C),
            (t[25] = w),
            (t[26] = T),
            (t[27] = E),
            (t[28] = D),
            (t[29] = O))
          : ((h = t[16]),
            (g = t[17]),
            (_ = t[18]),
            (v = t[19]),
            (y = t[20]),
            (b = t[21]),
            (x = t[22]),
            (S = t[23]),
            (C = t[24]),
            (w = t[25]),
            (T = t[26]),
            (E = t[27]),
            (D = t[28]),
            (O = t[29]));
        let k;
        t[30] === m
          ? (k = t[31])
          : ((k = (0, i.jsxs)(`filter`, {
              id: m,
              x: `3.28552`,
              y: `1.49927`,
              width: `13.429`,
              height: `16.4868`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [h, g, _, v, y, b, x, S, C, w, T, E, D, O],
            })),
            (t[30] = m),
            (t[31] = k));
        let A = `${r}-filter1_d_14853_20971`,
          j,
          M,
          N,
          P,
          F,
          I,
          L,
          R;
        t[32] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((j = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (M = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (N = (0, i.jsx)(`feOffset`, { dx: `-0.25`, dy: `0.25` })),
            (P = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (F = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (I = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.601844 0 0 0 0 0.601844 0 0 0 0 0.601844 0 0 0 0.2 0`,
            })),
            (L = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20971`,
            })),
            (R = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20971`,
              result: `shape`,
            })),
            (t[32] = j),
            (t[33] = M),
            (t[34] = N),
            (t[35] = P),
            (t[36] = F),
            (t[37] = I),
            (t[38] = L),
            (t[39] = R))
          : ((j = t[32]),
            (M = t[33]),
            (N = t[34]),
            (P = t[35]),
            (F = t[36]),
            (I = t[37]),
            (L = t[38]),
            (R = t[39]));
        let z;
        t[40] === A
          ? (z = t[41])
          : ((z = (0, i.jsxs)(`filter`, {
              id: A,
              x: `9.70923`,
              y: `1.25562`,
              width: `7.74841`,
              height: `7.74878`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [j, M, N, P, F, I, L, R],
            })),
            (t[40] = A),
            (t[41] = z));
        let B = `${r}-paint0_linear_14853_20971`,
          V,
          H;
        t[42] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((V = (0, i.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (H = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#E7E6E9` })),
            (t[42] = V),
            (t[43] = H))
          : ((V = t[42]), (H = t[43]));
        let U;
        t[44] === B
          ? (U = t[45])
          : ((U = (0, i.jsxs)(`linearGradient`, {
              id: B,
              x1: `9.99999`,
              y1: `1.99927`,
              x2: `9.99999`,
              y2: `17.6663`,
              gradientUnits: `userSpaceOnUse`,
              children: [V, H],
            })),
            (t[44] = B),
            (t[45] = U));
        let W = `${r}-paint1_linear_14853_20971`,
          G,
          K;
        t[46] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((G = (0, i.jsx)(`stop`, { stopColor: `#FBFCFD` })),
            (K = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#F3F3F3` })),
            (t[46] = G),
            (t[47] = K))
          : ((G = t[46]), (K = t[47]));
        let q;
        t[48] === W
          ? (q = t[49])
          : ((q = (0, i.jsxs)(`linearGradient`, {
              id: W,
              x1: `13.8334`,
              y1: `2.00562`,
              x2: `13.8334`,
              y2: `7.56479`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (t[48] = W),
            (t[49] = q));
        let J = `${r}-eye-gradient`,
          Y,
          X;
        t[50] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (X = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[50] = Y),
            (t[51] = X))
          : ((Y = t[50]), (X = t[51]));
        let Z;
        t[52] === J
          ? (Z = t[53])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: J,
              x1: `0`,
              y1: `10.625`,
              x2: `0`,
              y2: `14.5536`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (t[52] = J),
            (t[53] = Z));
        let Q;
        t[54] !== k || t[55] !== z || t[56] !== U || t[57] !== q || t[58] !== Z
          ? ((Q = (0, i.jsxs)(`defs`, { children: [k, z, U, q, Z] })),
            (t[54] = k),
            (t[55] = z),
            (t[56] = U),
            (t[57] = q),
            (t[58] = Z),
            (t[59] = Q))
          : (Q = t[59]);
        let $;
        return (
          t[60] !== n ||
          t[61] !== d ||
          t[62] !== p ||
          t[63] !== c ||
          t[64] !== Q ||
          t[65] !== u
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...n,
                children: [c, u, d, p, Q],
              })),
              (t[60] = n),
              (t[61] = d),
              (t[62] = p),
              (t[63] = c),
              (t[64] = Q),
              (t[65] = u),
              (t[66] = $))
            : ($ = t[66]),
          $
        );
      }));
  }))();
}
export { o as n, s as r, a as t };
//# sourceMappingURL=Paige-4e7ebe045543.js.map
