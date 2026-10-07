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
          color0: `#BEA7F4`,
          color1: `#B093EC`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FF696B`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.987484 0 0 0 0 0.985564 0 0 0 0.25 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
        },
        yellow: {
          color0: `#FFE742`,
          color1: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.98692 0 0 0 0 0.947616 0 0 0 0.25 0`,
        },
        green: {
          color0: `#A9E597`,
          color1: `#7DCC60`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        blue: {
          color0: `#7CB6FF`,
          color1: `#3689EB`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        pink: {
          color0: `#F682B7`,
          color1: `#E1629C`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.987484 0 0 0 0 0.985564 0 0 0 0.25 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(103),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_ii_11102_3487)`,
          re = `url(#${a}-paint0_linear_11102_3487)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              d: `M28.0009 5.03442C35.7996 5.03442 41.343 10.7114 41.6864 18.8823H37.1106C36.7806 13.435 33.1201 9.66919 28.0009 9.66919C22.8816 9.66919 19.2211 13.435 18.8911 18.8823H14.3136C14.657 10.7114 20.2021 5.03442 28.0009 5.03442Z`,
              fill: re,
            })),
            (t[5] = re),
            (t[6] = l));
        let u;
        t[7] !== c || t[8] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: c, children: l })),
            (t[7] = c),
            (t[8] = l),
            (t[9] = u))
          : (u = t[9]);
        let ie = `url(#${a}-filter1_iii_11102_3487)`,
          ae = `url(#${a}-paint1_linear_11102_3487)`,
          d;
        t[10] === ae
          ? (d = t[11])
          : ((d = (0, i.jsx)(`path`, {
              d: `M7 27.3638C7 22.1665 10.5528 18.6138 15.75 18.6138H39.375C44.5722 18.6138 48.125 22.1665 48.125 27.3638V42.2155C48.125 47.4127 44.5722 50.9655 39.375 50.9655H15.75C10.5528 50.9655 7 47.4127 7 42.2155V27.3638Z`,
              fill: ae,
            })),
            (t[10] = ae),
            (t[11] = d));
        let f;
        t[12] !== ie || t[13] !== d
          ? ((f = (0, i.jsx)(`g`, { filter: ie, children: d })),
            (t[12] = ie),
            (t[13] = d),
            (t[14] = f))
          : (f = t[14]);
        let oe = `url(#${a}-paint2_linear_11102_3487)`,
          p;
        t[15] === oe
          ? (p = t[16])
          : ((p = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 32.9444C19 31.1147 20.568 29.5397 22.3896 29.5397C24.2112 29.5397 25.7792 31.1147 25.7792 32.9444V37.1349C25.7792 38.9646 24.2112 40.5397 22.3896 40.5397C20.568 40.5397 19 38.9646 19 37.1349V32.9444Z`,
              fill: oe,
            })),
            (t[15] = oe),
            (t[16] = p));
        let se = `url(#${a}-paint3_linear_11102_3487)`,
          m;
        t[17] === se
          ? (m = t[18])
          : ((m = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 32.9444C30.2208 31.1147 31.7888 29.5397 33.6104 29.5397C35.432 29.5397 37 31.1147 37 32.9444V37.1349C37 38.9646 35.432 40.5397 33.6104 40.5397C31.7888 40.5397 30.2208 38.9646 30.2208 37.1349V32.9444Z`,
              fill: se,
            })),
            (t[17] = se),
            (t[18] = m));
        let ce, h;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ce = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `32.9495`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (h = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `32.9495`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[19] = ce),
            (t[20] = h))
          : ((ce = t[19]), (h = t[20]));
        let le = `${a}-filter0_ii_11102_3487`,
          ue,
          de,
          fe,
          pe,
          g,
          me;
        t[21] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ue = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (de = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (fe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (pe = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (g = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (me = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[21] = ue),
            (t[22] = de),
            (t[23] = fe),
            (t[24] = pe),
            (t[25] = g),
            (t[26] = me))
          : ((ue = t[21]),
            (de = t[22]),
            (fe = t[23]),
            (pe = t[24]),
            (g = t[25]),
            (me = t[26]));
        let _;
        t[27] === s.matrix0
          ? (_ = t[28])
          : ((_ = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[27] = s.matrix0),
            (t[28] = _));
        let he, ge, v, y, b, x, _e;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((he = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3487`,
            })),
            (ge = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (v = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (y = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (b = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (x = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (_e = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3487`,
              result: `effect2_innerShadow_11102_3487`,
            })),
            (t[29] = he),
            (t[30] = ge),
            (t[31] = v),
            (t[32] = y),
            (t[33] = b),
            (t[34] = x),
            (t[35] = _e))
          : ((he = t[29]),
            (ge = t[30]),
            (v = t[31]),
            (y = t[32]),
            (b = t[33]),
            (x = t[34]),
            (_e = t[35]));
        let S;
        t[36] !== le || t[37] !== _
          ? ((S = (0, i.jsxs)(`filter`, {
              id: le,
              x: `14.3136`,
              y: `4.03442`,
              width: `27.3728`,
              height: `15.8479`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ue, de, fe, pe, g, me, _, he, ge, v, y, b, x, _e],
            })),
            (t[36] = le),
            (t[37] = _),
            (t[38] = S))
          : (S = t[38]);
        let ve = `${a}-filter1_iii_11102_3487`,
          C,
          w,
          T,
          E,
          D,
          O;
        t[39] === Symbol.for(`react.memo_cache_sentinel`)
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
            (E = (0, i.jsx)(`feOffset`, { dx: `2`, dy: `1` })),
            (D = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (O = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[39] = C),
            (t[40] = w),
            (t[41] = T),
            (t[42] = E),
            (t[43] = D),
            (t[44] = O))
          : ((C = t[39]),
            (w = t[40]),
            (T = t[41]),
            (E = t[42]),
            (D = t[43]),
            (O = t[44]));
        let k;
        t[45] === s.matrix0
          ? (k = t[46])
          : ((k = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[45] = s.matrix0),
            (t[46] = k));
        let A, j, M, N, P;
        t[47] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3487`,
            })),
            (j = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (M = (0, i.jsx)(`feOffset`, { dx: `-2` })),
            (N = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (P = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[47] = A),
            (t[48] = j),
            (t[49] = M),
            (t[50] = N),
            (t[51] = P))
          : ((A = t[47]), (j = t[48]), (M = t[49]), (N = t[50]), (P = t[51]));
        let F;
        t[52] === s.matrix0
          ? (F = t[53])
          : ((F = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[52] = s.matrix0),
            (t[53] = F));
        let I, L, R, z, B, V, ye;
        t[54] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((I = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow_11102_3487`,
              result: `effect2_innerShadow_11102_3487`,
            })),
            (L = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (R = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (z = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (B = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (V = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (ye = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect2_innerShadow_11102_3487`,
              result: `effect3_innerShadow_11102_3487`,
            })),
            (t[54] = I),
            (t[55] = L),
            (t[56] = R),
            (t[57] = z),
            (t[58] = B),
            (t[59] = V),
            (t[60] = ye))
          : ((I = t[54]),
            (L = t[55]),
            (R = t[56]),
            (z = t[57]),
            (B = t[58]),
            (V = t[59]),
            (ye = t[60]));
        let H;
        t[61] !== ve || t[62] !== k || t[63] !== F
          ? ((H = (0, i.jsxs)(`filter`, {
              id: ve,
              x: `5`,
              y: `16.6138`,
              width: `45.125`,
              height: `35.3517`,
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
                ye,
              ],
            })),
            (t[61] = ve),
            (t[62] = k),
            (t[63] = F),
            (t[64] = H))
          : (H = t[64]);
        let U = `${a}-paint0_linear_11102_3487`,
          W;
        t[65] === s.color0
          ? (W = t[66])
          : ((W = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[65] = s.color0),
            (t[66] = W));
        let G;
        t[67] === s.color1
          ? (G = t[68])
          : ((G = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[67] = s.color1),
            (t[68] = G));
        let K;
        t[69] !== U || t[70] !== W || t[71] !== G
          ? ((K = (0, i.jsxs)(`linearGradient`, {
              id: U,
              x1: `28`,
              y1: `5.03442`,
              x2: `28`,
              y2: `18.8823`,
              gradientUnits: `userSpaceOnUse`,
              children: [W, G],
            })),
            (t[69] = U),
            (t[70] = W),
            (t[71] = G),
            (t[72] = K))
          : (K = t[72]);
        let q = `${a}-paint1_linear_11102_3487`,
          J;
        t[73] === s.color0
          ? (J = t[74])
          : ((J = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[73] = s.color0),
            (t[74] = J));
        let Y;
        t[75] === s.color1
          ? (Y = t[76])
          : ((Y = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[75] = s.color1),
            (t[76] = Y));
        let X;
        t[77] !== q || t[78] !== J || t[79] !== Y
          ? ((X = (0, i.jsxs)(`linearGradient`, {
              id: q,
              x1: `27.5625`,
              y1: `18.6138`,
              x2: `27.5625`,
              y2: `50.9655`,
              gradientUnits: `userSpaceOnUse`,
              children: [J, Y],
            })),
            (t[77] = q),
            (t[78] = J),
            (t[79] = Y),
            (t[80] = X))
          : (X = t[80]);
        let be = `${a}-paint2_linear_11102_3487`,
          Z,
          Q;
        t[81] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[81] = Z),
            (t[82] = Q))
          : ((Z = t[81]), (Q = t[82]));
        let $;
        t[83] === be
          ? ($ = t[84])
          : (($ = (0, i.jsxs)(`linearGradient`, {
              id: be,
              x1: `22.3896`,
              y1: `29.5397`,
              x2: `22.3896`,
              y2: `40.5397`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (t[83] = be),
            (t[84] = $));
        let xe = `${a}-paint3_linear_11102_3487`,
          Se,
          Ce;
        t[85] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Se = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Ce = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[85] = Se),
            (t[86] = Ce))
          : ((Se = t[85]), (Ce = t[86]));
        let we;
        t[87] === xe
          ? (we = t[88])
          : ((we = (0, i.jsxs)(`linearGradient`, {
              id: xe,
              x1: `33.6104`,
              y1: `29.5397`,
              x2: `33.6104`,
              y2: `40.5397`,
              gradientUnits: `userSpaceOnUse`,
              children: [Se, Ce],
            })),
            (t[87] = xe),
            (t[88] = we));
        let Te;
        t[89] !== S ||
        t[90] !== H ||
        t[91] !== K ||
        t[92] !== X ||
        t[93] !== $ ||
        t[94] !== we
          ? ((Te = (0, i.jsxs)(`defs`, { children: [S, H, K, X, $, we] })),
            (t[89] = S),
            (t[90] = H),
            (t[91] = K),
            (t[92] = X),
            (t[93] = $),
            (t[94] = we),
            (t[95] = Te))
          : (Te = t[95]);
        let Ee;
        return (
          t[96] !== r ||
          t[97] !== p ||
          t[98] !== m ||
          t[99] !== u ||
          t[100] !== Te ||
          t[101] !== f
            ? ((Ee = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [u, f, p, m, ce, h, Te],
              })),
              (t[96] = r),
              (t[97] = p),
              (t[98] = m),
              (t[99] = u),
              (t[100] = Te),
              (t[101] = f),
              (t[102] = Ee))
            : (Ee = t[102]),
          Ee
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(94),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_ii_14853_20978)`,
          re = `url(#${a}-paint0_linear_14853_20978)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              d: `M10.0003 1.7981C12.7856 1.7981 14.7654 3.82559 14.888 6.74377H13.2538C13.1359 4.79831 11.8286 3.45337 10.0003 3.45337C8.172 3.45337 6.86468 4.79831 6.74683 6.74377H5.112C5.23465 3.82559 7.21505 1.7981 10.0003 1.7981Z`,
              fill: re,
            })),
            (t[5] = re),
            (t[6] = l));
        let u;
        t[7] !== c || t[8] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: c, children: l })),
            (t[7] = c),
            (t[8] = l),
            (t[9] = u))
          : (u = t[9]);
        let ie = `url(#${a}-filter1_iii_14853_20978)`,
          ae = `url(#${a}-paint1_linear_14853_20978)`,
          d;
        t[10] === ae
          ? (d = t[11])
          : ((d = (0, i.jsx)(`path`, {
              d: `M2.65625 9.7727C2.65625 7.91655 3.92509 6.64771 5.78125 6.64771H14.2188C16.0749 6.64771 17.3438 7.91655 17.3438 9.77271V15.0769C17.3438 16.933 16.0749 18.2019 14.2188 18.2019H5.78125C3.92509 18.2019 2.65625 16.933 2.65625 15.0769V9.7727Z`,
              fill: ae,
            })),
            (t[10] = ae),
            (t[11] = d));
        let f;
        t[12] !== ie || t[13] !== d
          ? ((f = (0, i.jsx)(`g`, { filter: ie, children: d })),
            (t[12] = ie),
            (t[13] = d),
            (t[14] = f))
          : (f = t[14]);
        let oe = `url(#${a}-eye-gradient)`,
          p;
        t[15] === oe
          ? (p = t[16])
          : ((p = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47656 11.5896C6.47656 10.8333 7.03616 10.2319 7.79243 10.2319C8.54871 10.2319 9.1083 10.8333 9.1083 11.5896V13.2605C9.1083 14.0168 8.54871 14.6182 7.79243 14.6182C7.03616 14.6182 6.47656 14.0168 6.47656 13.2605V11.5896Z`,
              fill: oe,
            })),
            (t[15] = oe),
            (t[16] = p));
        let se = `url(#${a}-eye-gradient)`,
          m;
        t[17] === se
          ? (m = t[18])
          : ((m = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 11.5896C10.8926 10.8333 11.4522 10.2319 12.2084 10.2319C12.9647 10.2319 13.5243 10.8333 13.5243 11.5896V13.2605C13.5243 14.0168 12.9647 14.6182 12.2084 14.6182C11.4522 14.6182 10.8926 14.0168 10.8926 13.2605V11.5896Z`,
              fill: se,
            })),
            (t[17] = se),
            (t[18] = m));
        let ce = `${a}-filter0_ii_14853_20978`,
          h,
          le,
          ue,
          de,
          fe,
          pe;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((h = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (le = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ue = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (de = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (fe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (pe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[19] = h),
            (t[20] = le),
            (t[21] = ue),
            (t[22] = de),
            (t[23] = fe),
            (t[24] = pe))
          : ((h = t[19]),
            (le = t[20]),
            (ue = t[21]),
            (de = t[22]),
            (fe = t[23]),
            (pe = t[24]));
        let g;
        t[25] === s.matrix0
          ? (g = t[26])
          : ((g = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[25] = s.matrix0),
            (t[26] = g));
        let me, _, he, ge, v, y, b;
        t[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((me = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20978`,
            })),
            (_ = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (he = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (ge = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (v = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (y = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (b = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20978`,
              result: `effect2_innerShadow_14853_20978`,
            })),
            (t[27] = me),
            (t[28] = _),
            (t[29] = he),
            (t[30] = ge),
            (t[31] = v),
            (t[32] = y),
            (t[33] = b))
          : ((me = t[27]),
            (_ = t[28]),
            (he = t[29]),
            (ge = t[30]),
            (v = t[31]),
            (y = t[32]),
            (b = t[33]));
        let x;
        t[34] !== ce || t[35] !== g
          ? ((x = (0, i.jsxs)(`filter`, {
              id: ce,
              x: `5.112`,
              y: `1.2981`,
              width: `9.776`,
              height: `5.94556`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [h, le, ue, de, fe, pe, g, me, _, he, ge, v, y, b],
            })),
            (t[34] = ce),
            (t[35] = g),
            (t[36] = x))
          : (x = t[36]);
        let _e = `${a}-filter1_iii_14853_20978`,
          S,
          ve,
          C,
          w,
          T,
          E;
        t[37] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ve = (0, i.jsx)(`feBlend`, {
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
            (w = (0, i.jsx)(`feOffset`, { dx: `0.5`, dy: `0.5` })),
            (T = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (E = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[37] = S),
            (t[38] = ve),
            (t[39] = C),
            (t[40] = w),
            (t[41] = T),
            (t[42] = E))
          : ((S = t[37]),
            (ve = t[38]),
            (C = t[39]),
            (w = t[40]),
            (T = t[41]),
            (E = t[42]));
        let D;
        t[43] === s.matrix0
          ? (D = t[44])
          : ((D = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[43] = s.matrix0),
            (t[44] = D));
        let O, k, A, j, M, N, P, F, I, L, R, z, B;
        t[45] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20978`,
            })),
            (k = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (A = (0, i.jsx)(`feOffset`, { dx: `-0.5` })),
            (j = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (M = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (N = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0`,
            })),
            (P = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow_14853_20978`,
              result: `effect2_innerShadow_14853_20978`,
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
            (z = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0`,
            })),
            (B = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect2_innerShadow_14853_20978`,
              result: `effect3_innerShadow_14853_20978`,
            })),
            (t[45] = O),
            (t[46] = k),
            (t[47] = A),
            (t[48] = j),
            (t[49] = M),
            (t[50] = N),
            (t[51] = P),
            (t[52] = F),
            (t[53] = I),
            (t[54] = L),
            (t[55] = R),
            (t[56] = z),
            (t[57] = B))
          : ((O = t[45]),
            (k = t[46]),
            (A = t[47]),
            (j = t[48]),
            (M = t[49]),
            (N = t[50]),
            (P = t[51]),
            (F = t[52]),
            (I = t[53]),
            (L = t[54]),
            (R = t[55]),
            (z = t[56]),
            (B = t[57]));
        let V;
        t[58] !== _e || t[59] !== D
          ? ((V = (0, i.jsxs)(`filter`, {
              id: _e,
              x: `2.15625`,
              y: `6.14771`,
              width: `15.6875`,
              height: `12.5542`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                S,
                ve,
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
            (t[58] = _e),
            (t[59] = D),
            (t[60] = V))
          : (V = t[60]);
        let ye = `${a}-paint0_linear_14853_20978`,
          H;
        t[61] === s.color0
          ? (H = t[62])
          : ((H = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[61] = s.color0),
            (t[62] = H));
        let U;
        t[63] === s.color1
          ? (U = t[64])
          : ((U = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[63] = s.color1),
            (t[64] = U));
        let W;
        t[65] !== ye || t[66] !== H || t[67] !== U
          ? ((W = (0, i.jsxs)(`linearGradient`, {
              id: ye,
              x1: `10`,
              y1: `1.7981`,
              x2: `10`,
              y2: `6.74377`,
              gradientUnits: `userSpaceOnUse`,
              children: [H, U],
            })),
            (t[65] = ye),
            (t[66] = H),
            (t[67] = U),
            (t[68] = W))
          : (W = t[68]);
        let G = `${a}-paint1_linear_14853_20978`,
          K;
        t[69] === s.color0
          ? (K = t[70])
          : ((K = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[69] = s.color0),
            (t[70] = K));
        let q;
        t[71] === s.color1
          ? (q = t[72])
          : ((q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[71] = s.color1),
            (t[72] = q));
        let J;
        t[73] !== G || t[74] !== K || t[75] !== q
          ? ((J = (0, i.jsxs)(`linearGradient`, {
              id: G,
              x1: `10`,
              y1: `6.64771`,
              x2: `10`,
              y2: `18.2019`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (t[73] = G),
            (t[74] = K),
            (t[75] = q),
            (t[76] = J))
          : (J = t[76]);
        let Y = `${a}-eye-gradient`,
          X,
          be;
        t[77] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (be = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[77] = X),
            (t[78] = be))
          : ((X = t[77]), (be = t[78]));
        let Z;
        t[79] === Y
          ? (Z = t[80])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: Y,
              x1: `0`,
              y1: `10.2319`,
              x2: `0`,
              y2: `14.6182`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, be],
            })),
            (t[79] = Y),
            (t[80] = Z));
        let Q;
        t[81] !== x || t[82] !== V || t[83] !== W || t[84] !== J || t[85] !== Z
          ? ((Q = (0, i.jsxs)(`defs`, { children: [x, V, W, J, Z] })),
            (t[81] = x),
            (t[82] = V),
            (t[83] = W),
            (t[84] = J),
            (t[85] = Z),
            (t[86] = Q))
          : (Q = t[86]);
        let $;
        return (
          t[87] !== r ||
          t[88] !== p ||
          t[89] !== m ||
          t[90] !== u ||
          t[91] !== Q ||
          t[92] !== f
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [u, f, p, m, Q],
              })),
              (t[87] = r),
              (t[88] = p),
              (t[89] = m),
              (t[90] = u),
              (t[91] = Q),
              (t[92] = f),
              (t[93] = $))
            : ($ = t[93]),
          $
        );
      }));
  }))();
}
export { s as n, c as r, o as t };
//# sourceMappingURL=Clank-26fb5de333b0.js.map
