import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var ee, te, i, a, ne, o, s;
function c() {
  return (c = e(() => {
    ((ee = r()),
      (te = t()),
      (i = n()),
      (a = {
        default: {
          color0: `#EBFBE5`,
          color1: `#A9E597`,
          color2: `#7DCC60`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.162866 0 0 0 0 0.423434 0 0 0 0 0.0792268 0 0 0 0.25 0`,
          matrix2: `0 0 0 0 0.498039 0 0 0 0 0.721569 0 0 0 0 0.411765 0 0 0 1 0`,
        },
        red: {
          color0: `#FFD9D4`,
          color1: `#FF6C6F`,
          color2: `#FA6062`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.964938 0 0 0 0 0.959984 0 0 0 0.15 0`,
          matrix1: `0 0 0 0 0.639899 0 0 0 0 0 0 0 0 0 0.057037 0 0 0 0.15 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.987484 0 0 0 0 0.985564 0 0 0 0.25 0`,
        },
        orange: {
          color0: `#FFD8AB`,
          color1: `#FFB455`,
          color2: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.964938 0 0 0 0 0.959984 0 0 0 0.2 0`,
          matrix1: `0 0 0 0 0.642691 0 0 0 0 0.399915 0 0 0 0 0.0357506 0 0 0 0.25 0`,
          matrix2: `0 0 0 0 0.642691 0 0 0 0 0.399915 0 0 0 0 0.0357506 0 0 0 0.25 0`,
        },
        yellow: {
          color0: `#FFFBD4`,
          color1: `#FFE742`,
          color2: `#FFCD0F`,
          matrix0: `0 0 0 0 0.764706 0 0 0 0 0.686275 0 0 0 0 0.00784314 0 0 0 0.05 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix2: `0 0 0 0 0.763296 0 0 0 0 0.687863 0 0 0 0 0.00895921 0 0 0 0.08 0`,
        },
        blue: {
          color0: `#DFEDFF`,
          color1: `#6CB6FF`,
          color2: `#259AFF`,
          matrix0: `0 0 0 0 0.999699 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0 0 0 0 0 0.348036 0 0 0 0 0.685137 0 0 0 0.25 0`,
          matrix2: `0 0 0 0 0.38696 0 0 0 0 0.658921 0 0 0 0 1 0 0 0 1 0`,
        },
        purple: {
          color0: `#ECE3FF`,
          color1: `#B99EF8`,
          color2: `#A47AF5`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.393428 0 0 0 0 0.274023 0 0 0 0 0.615038 0 0 0 0.25 0`,
          matrix2: `0 0 0 0 0.683038 0 0 0 0 0.58232 0 0 0 0 0.917979 0 0 0 1 0`,
        },
        pink: {
          color0: `#FFE3FC`,
          color1: `#F886B7`,
          color2: `#EE569F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.615038 0 0 0 0 0.274023 0 0 0 0 0.50705 0 0 0 0.25 0`,
          matrix2: `0 0 0 0 0.891789 0 0 0 0 0.54742 0 0 0 0 0.731084 0 0 0 1 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(80),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_iii_11102_3482)`,
          l = `url(#${a}-paint0_linear_11102_3482)`,
          u;
        t[5] === l
          ? (u = t[6])
          : ((u = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M41.8172 7.90967C47.5665 7.90967 51.2715 11.6147 51.2715 17.364V38.6361C51.2711 44.3854 47.5665 48.0905 41.8172 48.0905H13.4543C7.70503 48.0905 4.00042 44.3854 4 38.6361V17.364C4 11.6147 7.70503 7.90967 13.4543 7.90967H41.8172Z`,
              fill: l,
            })),
            (t[5] = l),
            (t[6] = u));
        let d;
        t[7] !== c || t[8] !== u
          ? ((d = (0, i.jsx)(`g`, { filter: c, children: u })),
            (t[7] = c),
            (t[8] = u),
            (t[9] = d))
          : (d = t[9]);
        let f, p, m, h;
        t[10] === s.color0
          ? ((f = t[11]), (p = t[12]), (m = t[13]), (h = t[14]))
          : ((f = (0, i.jsx)(`path`, {
              d: `M25.636 30.3634V43.3628H13.8184C10.9438 43.3628 9.09173 41.5103 9.09131 38.6357V30.3634H25.636Z`,
              fill: s.color0,
              fillOpacity: `0.75`,
            })),
            (p = (0, i.jsx)(`path`, {
              d: `M46.9086 30.3634V38.6357C46.9081 41.5106 45.0555 43.3628 42.1807 43.3628H30.363V30.3634H46.9086Z`,
              fill: s.color0,
              fillOpacity: `0.75`,
            })),
            (m = (0, i.jsx)(`path`, {
              d: `M25.636 12.637V25.6364H9.09131V17.364C9.09131 14.4894 10.9438 12.637 13.8184 12.637H25.636Z`,
              fill: s.color0,
              fillOpacity: `0.75`,
            })),
            (h = (0, i.jsx)(`path`, {
              d: `M42.1807 12.637C45.0555 12.637 46.9086 14.4892 46.9086 17.364V25.6364H30.363V12.637H42.1807Z`,
              fill: s.color0,
              fillOpacity: `0.75`,
            })),
            (t[10] = s.color0),
            (t[11] = f),
            (t[12] = p),
            (t[13] = m),
            (t[14] = h));
        let g = `url(#${a}-paint1_linear_11102_3482)`,
          _;
        t[15] === g
          ? (_ = t[16])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 26.1548C19 24.325 20.568 22.75 22.3896 22.75C24.2112 22.75 25.7792 24.325 25.7792 26.1548V30.3452C25.7792 32.175 24.2112 33.75 22.3896 33.75C20.568 33.75 19 32.175 19 30.3452V26.1548Z`,
              fill: g,
            })),
            (t[15] = g),
            (t[16] = _));
        let v = `url(#${a}-paint2_linear_11102_3482)`,
          y;
        t[17] === v
          ? (y = t[18])
          : ((y = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 26.1548C30.2208 24.325 31.7889 22.75 33.6104 22.75C35.432 22.75 37.0001 24.325 37.0001 26.1548V30.3452C37.0001 32.175 35.432 33.75 33.6104 33.75C31.7889 33.75 30.2208 32.175 30.2208 30.3452V26.1548Z`,
              fill: v,
            })),
            (t[17] = v),
            (t[18] = y));
        let b, x;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((b = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `26.1598`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (x = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `26.1598`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[19] = b),
            (t[20] = x))
          : ((b = t[19]), (x = t[20]));
        let S = `${a}-filter0_iii_11102_3482`,
          C,
          w,
          T,
          E,
          D,
          O;
        t[21] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((C = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (w = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (T = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (E = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (D = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (O = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[21] = C),
            (t[22] = w),
            (t[23] = T),
            (t[24] = E),
            (t[25] = D),
            (t[26] = O))
          : ((C = t[21]),
            (w = t[22]),
            (T = t[23]),
            (E = t[24]),
            (D = t[25]),
            (O = t[26]));
        let k;
        t[27] === s.matrix0
          ? (k = t[28])
          : ((k = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[27] = s.matrix0),
            (t[28] = k));
        let A, j, M, N, P;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3482`,
            })),
            (j = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (M = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (N = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (P = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[29] = A),
            (t[30] = j),
            (t[31] = M),
            (t[32] = N),
            (t[33] = P))
          : ((A = t[29]), (j = t[30]), (M = t[31]), (N = t[32]), (P = t[33]));
        let F;
        t[34] === s.matrix1
          ? (F = t[35])
          : ((F = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[34] = s.matrix1),
            (t[35] = F));
        let I, L, R, z, B;
        t[36] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((I = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3482`,
              result: `effect2_innerShadow_11102_3482`,
            })),
            (L = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (R = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (z = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (B = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[36] = I),
            (t[37] = L),
            (t[38] = R),
            (t[39] = z),
            (t[40] = B))
          : ((I = t[36]), (L = t[37]), (R = t[38]), (z = t[39]), (B = t[40]));
        let V;
        t[41] === s.matrix2
          ? (V = t[42])
          : ((V = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix2,
            })),
            (t[41] = s.matrix2),
            (t[42] = V));
        let H;
        t[43] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((H = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3482`,
              result: `effect3_innerShadow_11102_3482`,
            })),
            (t[43] = H))
          : (H = t[43]);
        let U;
        t[44] !== S || t[45] !== k || t[46] !== F || t[47] !== V
          ? ((U = (0, i.jsxs)(`filter`, {
              id: S,
              x: `4`,
              y: `6.90967`,
              width: `47.2715`,
              height: `42.1808`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                C,
                w,
                T,
                E,
                D,
                O,
                k,
                A,
                j,
                M,
                N,
                P,
                F,
                I,
                L,
                R,
                z,
                B,
                V,
                H,
              ],
            })),
            (t[44] = S),
            (t[45] = k),
            (t[46] = F),
            (t[47] = V),
            (t[48] = U))
          : (U = t[48]);
        let W = `${a}-paint0_linear_11102_3482`,
          G;
        t[49] === s.color1
          ? (G = t[50])
          : ((G = (0, i.jsx)(`stop`, { stopColor: s.color1 })),
            (t[49] = s.color1),
            (t[50] = G));
        let K;
        t[51] === s.color2
          ? (K = t[52])
          : ((K = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color2 })),
            (t[51] = s.color2),
            (t[52] = K));
        let q;
        t[53] !== W || t[54] !== G || t[55] !== K
          ? ((q = (0, i.jsxs)(`linearGradient`, {
              id: W,
              x1: `27.6358`,
              y1: `7.90967`,
              x2: `27.6358`,
              y2: `46.7658`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (t[53] = W),
            (t[54] = G),
            (t[55] = K),
            (t[56] = q))
          : (q = t[56]);
        let J = `${a}-paint1_linear_11102_3482`,
          Y,
          X;
        t[57] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (X = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[57] = Y),
            (t[58] = X))
          : ((Y = t[57]), (X = t[58]));
        let Z;
        t[59] === J
          ? (Z = t[60])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: J,
              x1: `22.3896`,
              y1: `22.75`,
              x2: `22.3896`,
              y2: `33.75`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (t[59] = J),
            (t[60] = Z));
        let re = `${a}-paint2_linear_11102_3482`,
          ie,
          ae;
        t[61] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ie = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (ae = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[61] = ie),
            (t[62] = ae))
          : ((ie = t[61]), (ae = t[62]));
        let Q;
        t[63] === re
          ? (Q = t[64])
          : ((Q = (0, i.jsxs)(`linearGradient`, {
              id: re,
              x1: `33.6104`,
              y1: `22.75`,
              x2: `33.6104`,
              y2: `33.75`,
              gradientUnits: `userSpaceOnUse`,
              children: [ie, ae],
            })),
            (t[63] = re),
            (t[64] = Q));
        let $;
        t[65] !== U || t[66] !== q || t[67] !== Z || t[68] !== Q
          ? (($ = (0, i.jsxs)(`defs`, { children: [U, q, Z, Q] })),
            (t[65] = U),
            (t[66] = q),
            (t[67] = Z),
            (t[68] = Q),
            (t[69] = $))
          : ($ = t[69]);
        let oe;
        return (
          t[70] !== r ||
          t[71] !== _ ||
          t[72] !== y ||
          t[73] !== d ||
          t[74] !== $ ||
          t[75] !== f ||
          t[76] !== p ||
          t[77] !== m ||
          t[78] !== h
            ? ((oe = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [d, f, p, m, h, _, y, b, x, $],
              })),
              (t[70] = r),
              (t[71] = _),
              (t[72] = y),
              (t[73] = d),
              (t[74] = $),
              (t[75] = f),
              (t[76] = p),
              (t[77] = m),
              (t[78] = h),
              (t[79] = oe))
            : (oe = t[79]),
          oe
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(73),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_iii_14853_21025)`,
          l = `url(#${a}-paint0_linear_14853_21025)`,
          u;
        t[5] === l
          ? (u = t[6])
          : ((u = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M15.0648 2.82495C17.1181 2.82495 18.4413 4.14818 18.4413 6.20149V13.7987C18.4412 15.852 17.1181 17.1752 15.0648 17.1752H4.93519C2.88188 17.1752 1.5588 15.852 1.55865 13.7987V6.20149C1.55865 4.14818 2.88188 2.82495 4.93519 2.82495H15.0648Z`,
              fill: l,
            })),
            (t[5] = l),
            (t[6] = u));
        let d;
        t[7] !== c || t[8] !== u
          ? ((d = (0, i.jsx)(`g`, { filter: c, children: u })),
            (t[7] = c),
            (t[8] = u),
            (t[9] = d))
          : (d = t[9]);
        let f, p, m, h;
        t[10] === s.color0
          ? ((f = t[11]), (p = t[12]), (m = t[13]), (h = t[14]))
          : ((f = (0, i.jsx)(`path`, {
              d: `M9.15576 10.8441V15.4867H4.93518C3.90855 15.4867 3.2471 14.8251 3.24695 13.7985V10.8441H9.15576Z`,
              fill: s.color0,
              fillOpacity: `0.75`,
            })),
            (p = (0, i.jsx)(`path`, {
              d: `M16.7531 10.8441V13.7985C16.753 14.8252 16.0913 15.4867 15.0646 15.4867H10.844V10.8441H16.7531Z`,
              fill: s.color0,
              fillOpacity: `0.75`,
            })),
            (m = (0, i.jsx)(`path`, {
              d: `M9.15576 4.51318V9.15582H3.24695V6.20142C3.24695 5.17478 3.90855 4.51318 4.93518 4.51318H9.15576Z`,
              fill: s.color0,
              fillOpacity: `0.75`,
            })),
            (h = (0, i.jsx)(`path`, {
              d: `M15.0646 4.51318C16.0913 4.51318 16.7531 5.17469 16.7531 6.20142V9.15582H10.844V4.51318H15.0646Z`,
              fill: s.color0,
              fillOpacity: `0.75`,
            })),
            (t[10] = s.color0),
            (t[11] = f),
            (t[12] = p),
            (t[13] = m),
            (t[14] = h));
        let g = `url(#${a}-eye-gradient)`,
          _;
        t[15] === g
          ? (_ = t[16])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47656 9.16477C6.47656 8.4085 7.03616 7.80713 7.79243 7.80713C8.54871 7.80713 9.1083 8.4085 9.1083 9.16477V10.8357C9.1083 11.592 8.54871 12.1934 7.79243 12.1934C7.03616 12.1934 6.47656 11.592 6.47656 10.8357V9.16477Z`,
              fill: g,
            })),
            (t[15] = g),
            (t[16] = _));
        let v = `url(#${a}-eye-gradient)`,
          y;
        t[17] === v
          ? (y = t[18])
          : ((y = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 9.16477C10.8926 8.4085 11.4522 7.80713 12.2084 7.80713C12.9647 7.80713 13.5243 8.4085 13.5243 9.16477V10.8357C13.5243 11.592 12.9647 12.1934 12.2084 12.1934C11.4522 12.1934 10.8926 11.592 10.8926 10.8357V9.16477Z`,
              fill: v,
            })),
            (t[17] = v),
            (t[18] = y));
        let b = `${a}-filter0_iii_14853_21025`,
          x,
          S,
          C,
          w,
          T,
          E;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (S = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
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
            (t[19] = x),
            (t[20] = S),
            (t[21] = C),
            (t[22] = w),
            (t[23] = T),
            (t[24] = E))
          : ((x = t[19]),
            (S = t[20]),
            (C = t[21]),
            (w = t[22]),
            (T = t[23]),
            (E = t[24]));
        let D;
        t[25] === s.matrix0
          ? (D = t[26])
          : ((D = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[25] = s.matrix0),
            (t[26] = D));
        let O, k, A, j, M;
        t[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21025`,
            })),
            (k = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (A = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (j = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (M = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[27] = O),
            (t[28] = k),
            (t[29] = A),
            (t[30] = j),
            (t[31] = M))
          : ((O = t[27]), (k = t[28]), (A = t[29]), (j = t[30]), (M = t[31]));
        let N;
        t[32] === s.matrix1
          ? (N = t[33])
          : ((N = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[32] = s.matrix1),
            (t[33] = N));
        let P, F, I, L, R;
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((P = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21025`,
              result: `effect2_innerShadow_14853_21025`,
            })),
            (F = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (I = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (L = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (R = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[34] = P),
            (t[35] = F),
            (t[36] = I),
            (t[37] = L),
            (t[38] = R))
          : ((P = t[34]), (F = t[35]), (I = t[36]), (L = t[37]), (R = t[38]));
        let z;
        t[39] === s.matrix2
          ? (z = t[40])
          : ((z = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix2,
            })),
            (t[39] = s.matrix2),
            (t[40] = z));
        let B;
        t[41] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_21025`,
              result: `effect3_innerShadow_14853_21025`,
            })),
            (t[41] = B))
          : (B = t[41]);
        let V;
        t[42] !== b || t[43] !== D || t[44] !== N || t[45] !== z
          ? ((V = (0, i.jsxs)(`filter`, {
              id: b,
              x: `1.55865`,
              y: `1.82495`,
              width: `16.8827`,
              height: `15.3503`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                x,
                S,
                C,
                w,
                T,
                E,
                D,
                O,
                k,
                A,
                j,
                M,
                N,
                P,
                F,
                I,
                L,
                R,
                z,
                B,
              ],
            })),
            (t[42] = b),
            (t[43] = D),
            (t[44] = N),
            (t[45] = z),
            (t[46] = V))
          : (V = t[46]);
        let H = `${a}-paint0_linear_14853_21025`,
          U;
        t[47] === s.color1
          ? (U = t[48])
          : ((U = (0, i.jsx)(`stop`, { stopColor: s.color1 })),
            (t[47] = s.color1),
            (t[48] = U));
        let W;
        t[49] === s.color2
          ? (W = t[50])
          : ((W = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color2 })),
            (t[49] = s.color2),
            (t[50] = W));
        let G;
        t[51] !== H || t[52] !== U || t[53] !== W
          ? ((G = (0, i.jsxs)(`linearGradient`, {
              id: H,
              x1: `10`,
              y1: `2.82495`,
              x2: `10`,
              y2: `16.7021`,
              gradientUnits: `userSpaceOnUse`,
              children: [U, W],
            })),
            (t[51] = H),
            (t[52] = U),
            (t[53] = W),
            (t[54] = G))
          : (G = t[54]);
        let K = `${a}-eye-gradient`,
          q,
          J;
        t[55] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((q = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (J = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[55] = q),
            (t[56] = J))
          : ((q = t[55]), (J = t[56]));
        let Y;
        t[57] === K
          ? (Y = t[58])
          : ((Y = (0, i.jsxs)(`linearGradient`, {
              id: K,
              x1: `0`,
              y1: `7.80713`,
              x2: `0`,
              y2: `12.1934`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, J],
            })),
            (t[57] = K),
            (t[58] = Y));
        let X;
        t[59] !== V || t[60] !== G || t[61] !== Y
          ? ((X = (0, i.jsxs)(`defs`, { children: [V, G, Y] })),
            (t[59] = V),
            (t[60] = G),
            (t[61] = Y),
            (t[62] = X))
          : (X = t[62]);
        let Z;
        return (
          t[63] !== r ||
          t[64] !== _ ||
          t[65] !== y ||
          t[66] !== X ||
          t[67] !== d ||
          t[68] !== f ||
          t[69] !== p ||
          t[70] !== m ||
          t[71] !== h
            ? ((Z = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [d, f, p, m, h, _, y, X],
              })),
              (t[63] = r),
              (t[64] = _),
              (t[65] = y),
              (t[66] = X),
              (t[67] = d),
              (t[68] = f),
              (t[69] = p),
              (t[70] = m),
              (t[71] = h),
              (t[72] = Z))
            : (Z = t[72]),
          Z
        );
      }));
  }))();
}
export { s as n, c as r, o as t };
//# sourceMappingURL=Digit-d594d14fb6a4.js.map
