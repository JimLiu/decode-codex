import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var ee, te, i, a, ne, o, s, re, c;
function ie() {
  return (ie = e(() => {
    ((ee = r()),
      (te = t()),
      (i = n()),
      (a = {
        default: {
          color0: `#E29E64`,
          color1: `#C8824C`,
          color2: `#B96D38`,
          color3: `#F3BD8A`,
          color4: `#DA9056`,
          color5: `#BB743E`,
          color6: `#FDE0CB`,
          color7: `#F0CBAE`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
        },
        orange: {
          color0: `#E29E64`,
          color1: `#C8824C`,
          color2: `#DD5E06`,
          color3: `#FFA753`,
          color4: `#FF842C`,
          color5: `#FF842C`,
          color6: `#FFB455`,
          color7: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
        },
        yellow: {
          color0: `#E29E64`,
          color1: `#C8824C`,
          color2: `#E49902`,
          color3: `#FFDA53`,
          color4: `#FFAB2C`,
          color5: `#F4C21C`,
          color6: `#FFE742`,
          color7: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
        },
        green: {
          color0: `#58CCA8`,
          color1: `#32B38E`,
          color2: `#98D189`,
          color3: `#98D189`,
          color4: `#1DBA1D`,
          color5: `#339C33`,
          color6: `#A9E597`,
          color7: `#7DCC60`,
          matrix0: `0 0 0 0 0.998792 0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.556505 0 0 0 0 0.928522 0 0 0 0 0.801513 0 0 0 0.5 0`,
        },
        blue: {
          color0: `#88B4FF`,
          color1: `#669BF0`,
          color2: `#3994FF`,
          color3: `#3994FF`,
          color4: `#0062C0`,
          color5: `#3C73A7`,
          color6: `#89BDFF`,
          color7: `#3A94FF`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.753874 0 0 0 0 0.851002 0 0 0 0 0.97698 0 0 0 0.5 0`,
        },
        purple: {
          color0: `#BCA3F6`,
          color1: `#A087E7`,
          color2: `#7041B6`,
          color3: `#7041B6`,
          color4: `#B58DFF`,
          color5: `#7041B6`,
          color6: `#BEA7F4`,
          color7: `#B093EC`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.853243 0 0 0 0 0.816324 0 0 0 0 0.962951 0 0 0 0.5 0`,
        },
        pink: {
          color0: `#F78DBA`,
          color1: `#E272A5`,
          color2: `#CE2573`,
          color3: `#CE2573`,
          color4: `#FF8EC2`,
          color5: `#FF8EC2`,
          color6: `#FF92C0`,
          color7: `#E8589C`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.995723 0 0 0 0 0.767281 0 0 0 0 0.854149 0 0 0 0.5 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(211),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          re = `url(#${a}-paint0_linear_11102_3532)`,
          c;
        t[5] === re
          ? (c = t[6])
          : ((c = (0, i.jsx)(`path`, {
              d: `M34.914 43.3647V47.6361H21.1123V43.3647H34.914Z`,
              fill: re,
            })),
            (t[5] = re),
            (t[6] = c));
        let ie = `url(#${a}-filter0_ii_11102_3532)`,
          ae = `url(#${a}-paint1_linear_11102_3532)`,
          l;
        t[7] === ae
          ? (l = t[8])
          : ((l = (0, i.jsx)(`path`, {
              d: `M30.1357 6.68401V34.8753H25.8643V6.68401C25.8643 5.5094 26.8254 4.54834 28 4.54834C29.1746 4.54834 30.1357 5.5094 30.1357 6.68401Z`,
              fill: ae,
            })),
            (t[7] = ae),
            (t[8] = l));
        let u;
        t[9] !== ie || t[10] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: ie, children: l })),
            (t[9] = ie),
            (t[10] = l),
            (t[11] = u))
          : (u = t[11]);
        let oe = `url(#${a}-filter1_ii_11102_3532)`,
          se = `url(#${a}-paint2_linear_11102_3532)`,
          d;
        t[12] === se
          ? (d = t[13])
          : ((d = (0, i.jsx)(`path`, {
              d: `M19.2172 50.546L27.3862 38.8799L23.6754 36.6909L15.7201 48.09C15.026 49.0511 15.2662 50.3859 16.254 51.0533C17.1883 51.7474 18.5498 51.5071 19.2172 50.546ZM40.2803 48.09L32.3249 36.6909L28.6142 38.8799L36.7831 50.546C37.4505 51.5071 38.812 51.7474 39.7464 51.0533C40.7341 50.3859 40.9744 49.0511 40.2803 48.09Z`,
              fill: se,
            })),
            (t[12] = se),
            (t[13] = d));
        let f = `url(#${a}-paint3_linear_11102_3532)`,
          ce;
        t[14] === f
          ? (ce = t[15])
          : ((ce = (0, i.jsx)(`path`, {
              d: `M23.6758 36.6908L27.3866 38.8798C27.8359 38.1606 28.1015 38.1206 28.6146 38.8798L32.3253 36.6908C29.0169 32.1361 27.1213 32.0586 23.6758 36.6908Z`,
              fill: f,
            })),
            (t[14] = f),
            (t[15] = ce));
        let p;
        t[16] !== d || t[17] !== ce || t[18] !== oe
          ? ((p = (0, i.jsxs)(`g`, { filter: oe, children: [d, ce] })),
            (t[16] = d),
            (t[17] = ce),
            (t[18] = oe),
            (t[19] = p))
          : (p = t[19]);
        let le = `url(#${a}-paint4_linear_11102_3532)`,
          ue;
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ue = { mixBlendMode: `multiply` }), (t[20] = ue))
          : (ue = t[20]);
        let m;
        t[21] === le
          ? (m = t[22])
          : ((m = (0, i.jsx)(`path`, {
              d: `M28.252 47.6359H21.252L24.2436 43.3643H28.2712L28.252 47.6359Z`,
              fill: le,
              fillOpacity: `0.6`,
              style: ue,
            })),
            (t[21] = le),
            (t[22] = m));
        let de = `url(#${a}-paint5_linear_11102_3532)`,
          fe;
        t[23] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((fe = { mixBlendMode: `multiply` }), (t[23] = fe))
          : (fe = t[23]);
        let pe;
        t[24] === de
          ? (pe = t[25])
          : ((pe = (0, i.jsx)(`path`, {
              d: `M28.2637 47.6359H34.748L31.7564 43.3643H28.2637V47.6359Z`,
              fill: de,
              fillOpacity: `0.6`,
              style: fe,
            })),
            (t[24] = de),
            (t[25] = pe));
        let me = `url(#${a}-filter2_i_11102_3532)`,
          he = `url(#${a}-paint6_linear_11102_3532)`,
          ge;
        t[26] === he
          ? (ge = t[27])
          : ((ge = (0, i.jsx)(`path`, {
              d: `M10.9678 16.7652C10.9678 13.8165 13.3582 11.426 16.307 11.426H39.6931C42.6418 11.426 45.0323 13.8165 45.0323 16.7652V31.5749C45.0323 34.5236 42.6418 36.9141 39.6931 36.9141H16.307C13.3582 36.9141 10.9678 34.5236 10.9678 31.5749V16.7652Z`,
              fill: he,
            })),
            (t[26] = he),
            (t[27] = ge));
        let _e;
        t[28] !== me || t[29] !== ge
          ? ((_e = (0, i.jsx)(`g`, { filter: me, children: ge })),
            (t[28] = me),
            (t[29] = ge),
            (t[30] = _e))
          : (_e = t[30]);
        let h = `url(#${a}-filter3_ii_11102_3532)`,
          g = `url(#${a}-paint7_linear_11102_3532)`,
          _;
        t[31] === g
          ? (_ = t[32])
          : ((_ = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M40.0349 8.15234C45.0537 8.15234 48.5781 11.6767 48.5781 16.6956V31.6449C48.5781 36.6637 45.0537 40.1881 40.0349 40.1881H16.5432C11.5244 40.1881 8 36.6637 8 31.6449V16.6956C8 11.6767 11.5244 8.15234 16.5432 8.15234H40.0349ZM16.5962 11.4259C13.6474 11.4259 11.2565 13.8169 11.2565 16.7656V31.5748C11.2565 34.5236 13.6474 36.9146 16.5962 36.9146H39.9819C42.9307 36.9146 45.3217 34.5236 45.3217 31.5748V16.7656C45.3217 13.8169 42.9307 11.4259 39.9819 11.4259H16.5962Z`,
              fill: g,
            })),
            (t[31] = g),
            (t[32] = _));
        let v;
        t[33] !== h || t[34] !== _
          ? ((v = (0, i.jsx)(`g`, { filter: h, children: _ })),
            (t[33] = h),
            (t[34] = _),
            (t[35] = v))
          : (v = t[35]);
        let ve = `url(#${a}-paint8_linear_11102_3532)`,
          y;
        t[36] === ve
          ? (y = t[37])
          : ((y = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 22.3249C19 20.4952 20.568 18.9202 22.3896 18.9202C24.2112 18.9202 25.7792 20.4952 25.7792 22.3249V26.5154C25.7792 28.3451 24.2112 29.9202 22.3896 29.9202C20.568 29.9202 19 28.3451 19 26.5154V22.3249Z`,
              fill: ve,
            })),
            (t[36] = ve),
            (t[37] = y));
        let ye = `url(#${a}-paint9_linear_11102_3532)`,
          b;
        t[38] === ye
          ? (b = t[39])
          : ((b = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 22.3249C30.2208 20.4952 31.7888 18.9202 33.6104 18.9202C35.432 18.9202 37 20.4952 37 22.3249V26.5154C37 28.3451 35.432 29.9202 33.6104 29.9202C31.7888 29.9202 30.2208 28.3451 30.2208 26.5154V22.3249Z`,
              fill: ye,
            })),
            (t[38] = ye),
            (t[39] = b));
        let be, xe;
        t[40] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((be = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `22.33`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (xe = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `22.33`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[40] = be),
            (t[41] = xe))
          : ((be = t[40]), (xe = t[41]));
        let x;
        t[42] !== _e || t[43] !== v || t[44] !== y || t[45] !== b
          ? ((x = (0, i.jsxs)(`g`, { children: [_e, v, y, b, be, xe] })),
            (t[42] = _e),
            (t[43] = v),
            (t[44] = y),
            (t[45] = b),
            (t[46] = x))
          : (x = t[46]);
        let Se = `${a}-filter0_ii_11102_3532`,
          Ce,
          S,
          we,
          Te,
          Ee,
          De;
        t[47] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ce = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (S = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (we = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Te = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (Ee = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (De = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[47] = Ce),
            (t[48] = S),
            (t[49] = we),
            (t[50] = Te),
            (t[51] = Ee),
            (t[52] = De))
          : ((Ce = t[47]),
            (S = t[48]),
            (we = t[49]),
            (Te = t[50]),
            (Ee = t[51]),
            (De = t[52]));
        let C;
        t[53] === s.matrix0
          ? (C = t[54])
          : ((C = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[53] = s.matrix0),
            (t[54] = C));
        let Oe, ke, w, Ae, je, Me, Ne;
        t[55] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Oe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3532`,
            })),
            (ke = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (w = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (Ae = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (je = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Me = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (Ne = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3532`,
              result: `effect2_innerShadow_11102_3532`,
            })),
            (t[55] = Oe),
            (t[56] = ke),
            (t[57] = w),
            (t[58] = Ae),
            (t[59] = je),
            (t[60] = Me),
            (t[61] = Ne))
          : ((Oe = t[55]),
            (ke = t[56]),
            (w = t[57]),
            (Ae = t[58]),
            (je = t[59]),
            (Me = t[60]),
            (Ne = t[61]));
        let T;
        t[62] !== Se || t[63] !== C
          ? ((T = (0, i.jsxs)(`filter`, {
              id: Se,
              x: `25.8643`,
              y: `3.54834`,
              width: `4.27148`,
              height: `32.3271`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ce, S, we, Te, Ee, De, C, Oe, ke, w, Ae, je, Me, Ne],
            })),
            (t[62] = Se),
            (t[63] = C),
            (t[64] = T))
          : (T = t[64]);
        let Pe = `${a}-filter1_ii_11102_3532`,
          Fe,
          E,
          Ie,
          Le,
          Re,
          ze;
        t[65] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Fe = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (E = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ie = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Le = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (Re = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ze = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[65] = Fe),
            (t[66] = E),
            (t[67] = Ie),
            (t[68] = Le),
            (t[69] = Re),
            (t[70] = ze))
          : ((Fe = t[65]),
            (E = t[66]),
            (Ie = t[67]),
            (Le = t[68]),
            (Re = t[69]),
            (ze = t[70]));
        let D;
        t[71] === s.matrix0
          ? (D = t[72])
          : ((D = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[71] = s.matrix0),
            (t[72] = D));
        let Be, Ve, O, He, Ue, We, Ge;
        t[73] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3532`,
            })),
            (Ve = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (O = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (He = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ue = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (We = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (Ge = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3532`,
              result: `effect2_innerShadow_11102_3532`,
            })),
            (t[73] = Be),
            (t[74] = Ve),
            (t[75] = O),
            (t[76] = He),
            (t[77] = Ue),
            (t[78] = We),
            (t[79] = Ge))
          : ((Be = t[73]),
            (Ve = t[74]),
            (O = t[75]),
            (He = t[76]),
            (Ue = t[77]),
            (We = t[78]),
            (Ge = t[79]));
        let k;
        t[80] !== Pe || t[81] !== D
          ? ((k = (0, i.jsxs)(`filter`, {
              id: Pe,
              x: `15.3232`,
              y: `32.2456`,
              width: `25.3535`,
              height: `20.2061`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Fe, E, Ie, Le, Re, ze, D, Be, Ve, O, He, Ue, We, Ge],
            })),
            (t[80] = Pe),
            (t[81] = D),
            (t[82] = k))
          : (k = t[82]);
        let Ke = `${a}-filter2_i_11102_3532`,
          qe,
          Je,
          Ye,
          A,
          Xe,
          Ze,
          Qe,
          $e;
        t[83] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((qe = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Je = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ye = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (A = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (Xe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Ze = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Qe = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.976732 0 0 0 0 0.943697 0 0 0 0 0.86937 0 0 0 0.5 0`,
            })),
            ($e = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3532`,
            })),
            (t[83] = qe),
            (t[84] = Je),
            (t[85] = Ye),
            (t[86] = A),
            (t[87] = Xe),
            (t[88] = Ze),
            (t[89] = Qe),
            (t[90] = $e))
          : ((qe = t[83]),
            (Je = t[84]),
            (Ye = t[85]),
            (A = t[86]),
            (Xe = t[87]),
            (Ze = t[88]),
            (Qe = t[89]),
            ($e = t[90]));
        let j;
        t[91] === Ke
          ? (j = t[92])
          : ((j = (0, i.jsxs)(`filter`, {
              id: Ke,
              x: `10.9678`,
              y: `9.42603`,
              width: `34.0645`,
              height: `27.488`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [qe, Je, Ye, A, Xe, Ze, Qe, $e],
            })),
            (t[91] = Ke),
            (t[92] = j));
        let et = `${a}-filter3_ii_11102_3532`,
          tt,
          M,
          nt,
          rt,
          it,
          at;
        t[93] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((tt = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (M = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (nt = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (rt = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (it = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (at = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[93] = tt),
            (t[94] = M),
            (t[95] = nt),
            (t[96] = rt),
            (t[97] = it),
            (t[98] = at))
          : ((tt = t[93]),
            (M = t[94]),
            (nt = t[95]),
            (rt = t[96]),
            (it = t[97]),
            (at = t[98]));
        let N;
        t[99] === s.matrix0
          ? (N = t[100])
          : ((N = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[99] = s.matrix0),
            (t[100] = N));
        let P, ot, F, st, I;
        t[101] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((P = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3532`,
            })),
            (ot = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (F = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (st = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (I = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[101] = P),
            (t[102] = ot),
            (t[103] = F),
            (t[104] = st),
            (t[105] = I))
          : ((P = t[101]),
            (ot = t[102]),
            (F = t[103]),
            (st = t[104]),
            (I = t[105]));
        let L;
        t[106] === s.matrix1
          ? (L = t[107])
          : ((L = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[106] = s.matrix1),
            (t[107] = L));
        let R;
        t[108] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((R = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3532`,
              result: `effect2_innerShadow_11102_3532`,
            })),
            (t[108] = R))
          : (R = t[108]);
        let ct;
        t[109] !== et || t[110] !== N || t[111] !== L
          ? ((ct = (0, i.jsxs)(`filter`, {
              id: et,
              x: `8`,
              y: `7.15234`,
              width: `40.5781`,
              height: `34.0358`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [tt, M, nt, rt, it, at, N, P, ot, F, st, I, L, R],
            })),
            (t[109] = et),
            (t[110] = N),
            (t[111] = L),
            (t[112] = ct))
          : (ct = t[112]);
        let lt = `${a}-paint0_linear_11102_3532`,
          z;
        t[113] === s.color0
          ? (z = t[114])
          : ((z = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[113] = s.color0),
            (t[114] = z));
        let B;
        t[115] === s.color1
          ? (B = t[116])
          : ((B = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[115] = s.color1),
            (t[116] = B));
        let ut;
        t[117] !== lt || t[118] !== z || t[119] !== B
          ? ((ut = (0, i.jsxs)(`linearGradient`, {
              id: lt,
              x1: `28.0132`,
              y1: `43.3647`,
              x2: `28.0132`,
              y2: `47.6361`,
              gradientUnits: `userSpaceOnUse`,
              children: [z, B],
            })),
            (t[117] = lt),
            (t[118] = z),
            (t[119] = B),
            (t[120] = ut))
          : (ut = t[120]);
        let dt = `${a}-paint1_linear_11102_3532`,
          V;
        t[121] === s.color3
          ? (V = t[122])
          : ((V = (0, i.jsx)(`stop`, { stopColor: s.color3 })),
            (t[121] = s.color3),
            (t[122] = V));
        let H;
        t[123] === s.color4
          ? (H = t[124])
          : ((H = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color4 })),
            (t[123] = s.color4),
            (t[124] = H));
        let ft;
        t[125] !== dt || t[126] !== V || t[127] !== H
          ? ((ft = (0, i.jsxs)(`linearGradient`, {
              id: dt,
              x1: `28`,
              y1: `4.54834`,
              x2: `28`,
              y2: `34.8753`,
              gradientUnits: `userSpaceOnUse`,
              children: [V, H],
            })),
            (t[125] = dt),
            (t[126] = V),
            (t[127] = H),
            (t[128] = ft))
          : (ft = t[128]);
        let pt = `${a}-paint2_linear_11102_3532`,
          U;
        t[129] === s.color2
          ? (U = t[130])
          : ((U = (0, i.jsx)(`stop`, {
              offset: `0.177885`,
              stopColor: s.color2,
            })),
            (t[129] = s.color2),
            (t[130] = U));
        let W;
        t[131] === s.color3
          ? (W = t[132])
          : ((W = (0, i.jsx)(`stop`, {
              offset: `0.394231`,
              stopColor: s.color3,
            })),
            (t[131] = s.color3),
            (t[132] = W));
        let mt;
        t[133] === s.color4
          ? (mt = t[134])
          : ((mt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color4 })),
            (t[133] = s.color4),
            (t[134] = mt));
        let G;
        t[135] !== pt || t[136] !== U || t[137] !== W || t[138] !== mt
          ? ((G = (0, i.jsxs)(`linearGradient`, {
              id: pt,
              x1: `28.0002`,
              y1: `33.2458`,
              x2: `28.0002`,
              y2: `51.4517`,
              gradientUnits: `userSpaceOnUse`,
              children: [U, W, mt],
            })),
            (t[135] = pt),
            (t[136] = U),
            (t[137] = W),
            (t[138] = mt),
            (t[139] = G))
          : (G = t[139]);
        let ht = `${a}-paint3_linear_11102_3532`,
          K;
        t[140] === s.color2
          ? (K = t[141])
          : ((K = (0, i.jsx)(`stop`, {
              offset: `0.177885`,
              stopColor: s.color2,
            })),
            (t[140] = s.color2),
            (t[141] = K));
        let gt;
        t[142] === s.color3
          ? (gt = t[143])
          : ((gt = (0, i.jsx)(`stop`, {
              offset: `0.394231`,
              stopColor: s.color3,
            })),
            (t[142] = s.color3),
            (t[143] = gt));
        let q;
        t[144] === s.color4
          ? (q = t[145])
          : ((q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color4 })),
            (t[144] = s.color4),
            (t[145] = q));
        let J;
        t[146] !== ht || t[147] !== K || t[148] !== gt || t[149] !== q
          ? ((J = (0, i.jsxs)(`linearGradient`, {
              id: ht,
              x1: `28.0006`,
              y1: `33.2457`,
              x2: `28.0006`,
              y2: `51.4516`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, gt, q],
            })),
            (t[146] = ht),
            (t[147] = K),
            (t[148] = gt),
            (t[149] = q),
            (t[150] = J))
          : (J = t[150]);
        let _t = `${a}-paint4_linear_11102_3532`,
          vt;
        t[151] === s.color5
          ? (vt = t[152])
          : ((vt = (0, i.jsx)(`stop`, { stopColor: s.color5 })),
            (t[151] = s.color5),
            (t[152] = vt));
        let Y;
        t[153] === s.color1
          ? (Y = t[154])
          : ((Y = (0, i.jsx)(`stop`, {
              offset: `0.317308`,
              stopColor: s.color1,
              stopOpacity: `0.2`,
            })),
            (t[153] = s.color1),
            (t[154] = Y));
        let X;
        t[155] !== _t || t[156] !== vt || t[157] !== Y
          ? ((X = (0, i.jsxs)(`linearGradient`, {
              id: _t,
              x1: `22.9936`,
              y1: `45.0173`,
              x2: `30.7468`,
              y2: `49.8681`,
              gradientUnits: `userSpaceOnUse`,
              children: [vt, Y],
            })),
            (t[155] = _t),
            (t[156] = vt),
            (t[157] = Y),
            (t[158] = X))
          : (X = t[158]);
        let yt = `${a}-paint5_linear_11102_3532`,
          bt;
        t[159] === s.color5
          ? (bt = t[160])
          : ((bt = (0, i.jsx)(`stop`, { stopColor: s.color5 })),
            (t[159] = s.color5),
            (t[160] = bt));
        let Z;
        t[161] === s.color1
          ? (Z = t[162])
          : ((Z = (0, i.jsx)(`stop`, {
              offset: `0.259615`,
              stopColor: s.color1,
              stopOpacity: `0.2`,
            })),
            (t[161] = s.color1),
            (t[162] = Z));
        let Q;
        t[163] !== yt || t[164] !== bt || t[165] !== Z
          ? ((Q = (0, i.jsxs)(`linearGradient`, {
              id: yt,
              x1: `33.0064`,
              y1: `45.0173`,
              x2: `25.2532`,
              y2: `49.8681`,
              gradientUnits: `userSpaceOnUse`,
              children: [bt, Z],
            })),
            (t[163] = yt),
            (t[164] = bt),
            (t[165] = Z),
            (t[166] = Q))
          : (Q = t[166]);
        let xt = `${a}-paint6_linear_11102_3532`,
          $,
          St;
        t[167] === Symbol.for(`react.memo_cache_sentinel`)
          ? (($ = (0, i.jsx)(`stop`, { stopColor: `#FEF9EE` })),
            (St = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#FFFCF2` })),
            (t[167] = $),
            (t[168] = St))
          : (($ = t[167]), (St = t[168]));
        let Ct;
        t[169] === xt
          ? (Ct = t[170])
          : ((Ct = (0, i.jsxs)(`linearGradient`, {
              id: xt,
              x1: `28`,
              y1: `19.4761`,
              x2: `28`,
              y2: `36.4043`,
              gradientUnits: `userSpaceOnUse`,
              children: [$, St],
            })),
            (t[169] = xt),
            (t[170] = Ct));
        let wt = `${a}-paint7_linear_11102_3532`,
          Tt;
        t[171] === s.color6
          ? (Tt = t[172])
          : ((Tt = (0, i.jsx)(`stop`, { stopColor: s.color6 })),
            (t[171] = s.color6),
            (t[172] = Tt));
        let Et;
        t[173] === s.color7
          ? (Et = t[174])
          : ((Et = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color7 })),
            (t[173] = s.color7),
            (t[174] = Et));
        let Dt;
        t[175] !== wt || t[176] !== Tt || t[177] !== Et
          ? ((Dt = (0, i.jsxs)(`linearGradient`, {
              id: wt,
              x1: `28.2891`,
              y1: `8.15277`,
              x2: `28.2891`,
              y2: `39.1317`,
              gradientUnits: `userSpaceOnUse`,
              children: [Tt, Et],
            })),
            (t[175] = wt),
            (t[176] = Tt),
            (t[177] = Et),
            (t[178] = Dt))
          : (Dt = t[178]);
        let Ot = `${a}-paint8_linear_11102_3532`,
          kt,
          At;
        t[179] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((kt = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (At = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[179] = kt),
            (t[180] = At))
          : ((kt = t[179]), (At = t[180]));
        let jt;
        t[181] === Ot
          ? (jt = t[182])
          : ((jt = (0, i.jsxs)(`linearGradient`, {
              id: Ot,
              x1: `22.3896`,
              y1: `18.9202`,
              x2: `22.3896`,
              y2: `29.9202`,
              gradientUnits: `userSpaceOnUse`,
              children: [kt, At],
            })),
            (t[181] = Ot),
            (t[182] = jt));
        let Mt = `${a}-paint9_linear_11102_3532`,
          Nt,
          Pt;
        t[183] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Nt = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Pt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[183] = Nt),
            (t[184] = Pt))
          : ((Nt = t[183]), (Pt = t[184]));
        let Ft;
        t[185] === Mt
          ? (Ft = t[186])
          : ((Ft = (0, i.jsxs)(`linearGradient`, {
              id: Mt,
              x1: `33.6104`,
              y1: `18.9202`,
              x2: `33.6104`,
              y2: `29.9202`,
              gradientUnits: `userSpaceOnUse`,
              children: [Nt, Pt],
            })),
            (t[185] = Mt),
            (t[186] = Ft));
        let It;
        t[187] !== ft ||
        t[188] !== G ||
        t[189] !== J ||
        t[190] !== X ||
        t[191] !== Q ||
        t[192] !== Ct ||
        t[193] !== Dt ||
        t[194] !== jt ||
        t[195] !== Ft ||
        t[196] !== T ||
        t[197] !== k ||
        t[198] !== j ||
        t[199] !== ct ||
        t[200] !== ut
          ? ((It = (0, i.jsxs)(`defs`, {
              children: [T, k, j, ct, ut, ft, G, J, X, Q, Ct, Dt, jt, Ft],
            })),
            (t[187] = ft),
            (t[188] = G),
            (t[189] = J),
            (t[190] = X),
            (t[191] = Q),
            (t[192] = Ct),
            (t[193] = Dt),
            (t[194] = jt),
            (t[195] = Ft),
            (t[196] = T),
            (t[197] = k),
            (t[198] = j),
            (t[199] = ct),
            (t[200] = ut),
            (t[201] = It))
          : (It = t[201]);
        let Lt;
        return (
          t[202] !== r ||
          t[203] !== p ||
          t[204] !== It ||
          t[205] !== m ||
          t[206] !== pe ||
          t[207] !== c ||
          t[208] !== x ||
          t[209] !== u
            ? ((Lt = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [c, u, p, m, pe, x, It],
              })),
              (t[202] = r),
              (t[203] = p),
              (t[204] = It),
              (t[205] = m),
              (t[206] = pe),
              (t[207] = c),
              (t[208] = x),
              (t[209] = u),
              (t[210] = Lt))
            : (Lt = t[210]),
          Lt
        );
      }),
      (s = {
        default: {
          color0: `#E29E64`,
          color1: `#C8824C`,
          color2: `#B96D38`,
          color3: `#DA9056`,
          color4: `#F3BD8A`,
          color5: `#BB743E`,
          color6: `#FDE0CB`,
          color7: `#F0CBAE`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
        },
        orange: {
          color0: `#E29E64`,
          color1: `#C8824C`,
          color2: `#DD5E06`,
          color3: `#FF842C`,
          color4: `#FFA753`,
          color5: `#FF842C`,
          color6: `#FFB455`,
          color7: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
        },
        yellow: {
          color0: `#E29E64`,
          color1: `#C8824C`,
          color2: `#E49902`,
          color3: `#FFAB2C`,
          color4: `#FFDA53`,
          color5: `#F4C21C`,
          color6: `#FFE742`,
          color7: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
        },
        green: {
          color0: `#58CCA8`,
          color1: `#32B38E`,
          color2: `#98D189`,
          color3: `#1DBA1D`,
          color4: `#98D189`,
          color5: `#339C33`,
          color6: `#A9E597`,
          color7: `#7DCC60`,
          matrix0: `0 0 0 0 0.998792 0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.556505 0 0 0 0 0.928522 0 0 0 0 0.801513 0 0 0 0.5 0`,
        },
        blue: {
          color0: `#88B4FF`,
          color1: `#669BF0`,
          color2: `#3994FF`,
          color3: `#0062C0`,
          color4: `#3994FF`,
          color5: `#3C73A7`,
          color6: `#89BDFF`,
          color7: `#3A94FF`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.753874 0 0 0 0 0.851002 0 0 0 0 0.97698 0 0 0 0.5 0`,
        },
        purple: {
          color0: `#BCA3F6`,
          color1: `#A087E7`,
          color2: `#7041B6`,
          color3: `#B58DFF`,
          color4: `#7041B6`,
          color5: `#7041B6`,
          color6: `#BEA7F4`,
          color7: `#B093EC`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.853243 0 0 0 0 0.816324 0 0 0 0 0.962951 0 0 0 0.5 0`,
        },
        pink: {
          color0: `#F78DBA`,
          color1: `#E272A5`,
          color2: `#CE2573`,
          color3: `#FF8EC2`,
          color4: `#CE2573`,
          color5: `#FF8EC2`,
          color6: `#FF92C0`,
          color7: `#E8589C`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.995723 0 0 0 0 0.767281 0 0 0 0 0.854149 0 0 0 0.5 0`,
        },
      }),
      (re = (e) => s[e ?? `default`] ?? s.default),
      (c = (e) => {
        let t = (0, ee.c)(184),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          ne;
        t[3] === n ? (ne = t[4]) : ((ne = re(n)), (t[3] = n), (t[4] = ne));
        let o = ne,
          s = `url(#${a}-paint0_linear_14853_21017)`,
          c;
        t[5] === s
          ? (c = t[6])
          : ((c = (0, i.jsx)(`path`, {
              d: `M12.3743 15.4873V17.0128H7.44513V15.4873H12.3743Z`,
              fill: s,
            })),
            (t[5] = s),
            (t[6] = c));
        let ie = `url(#${a}-filter0_ii_14853_21017)`,
          ae = `url(#${a}-paint1_linear_14853_21017)`,
          l;
        t[7] === ae
          ? (l = t[8])
          : ((l = (0, i.jsx)(`path`, {
              d: `M6.76822 18.052L9.6857 13.8856L8.36044 13.1038L5.51924 17.1749C5.27135 17.5181 5.35716 17.9948 5.70992 18.2332C6.04362 18.4811 6.52987 18.3953 6.76822 18.052ZM14.2907 17.1749L11.4495 13.1038L10.1243 13.8856L13.0418 18.052C13.2801 18.3953 13.7664 18.4811 14.1001 18.2332C14.4528 17.9948 14.5386 17.5181 14.2907 17.1749Z`,
              fill: ae,
            })),
            (t[7] = ae),
            (t[8] = l));
        let u;
        t[9] !== ie || t[10] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: ie, children: l })),
            (t[9] = ie),
            (t[10] = l),
            (t[11] = u))
          : (u = t[11]);
        let oe = `url(#${a}-filter1_ii_14853_21017)`,
          se = `url(#${a}-paint2_linear_14853_21017)`,
          d;
        t[12] === se
          ? (d = t[13])
          : ((d = (0, i.jsx)(`path`, {
              d: `M10.6678 2.38725V3.88413H9.14227V2.38725C9.14227 1.96774 9.48551 1.62451 9.90501 1.62451C10.3245 1.62451 10.6678 1.96774 10.6678 2.38725Z`,
              fill: se,
            })),
            (t[12] = se),
            (t[13] = d));
        let f;
        t[14] !== d || t[15] !== oe
          ? ((f = (0, i.jsx)(`g`, { filter: oe, children: d })),
            (t[14] = d),
            (t[15] = oe),
            (t[16] = f))
          : (f = t[16]);
        let ce = `url(#${a}-paint3_linear_14853_21017)`,
          p;
        t[17] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((p = { mixBlendMode: `multiply` }), (t[17] = p))
          : (p = t[17]);
        let le;
        t[18] === ce
          ? (le = t[19])
          : ((le = (0, i.jsx)(`path`, {
              d: `M9.99579 17.0129H7.49579L8.56421 15.4873H10.0027L9.99579 17.0129Z`,
              fill: ce,
              fillOpacity: `0.6`,
              style: p,
            })),
            (t[18] = ce),
            (t[19] = le));
        let ue = `url(#${a}-paint4_linear_14853_21017)`,
          m;
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((m = { mixBlendMode: `multiply` }), (t[20] = m))
          : (m = t[20]);
        let de;
        t[21] === ue
          ? (de = t[22])
          : ((de = (0, i.jsx)(`path`, {
              d: `M9.99997 17.0129H12.3158L11.2474 15.4873H9.99997V17.0129Z`,
              fill: ue,
              fillOpacity: `0.6`,
              style: m,
            })),
            (t[21] = ue),
            (t[22] = de));
        let fe = `url(#${a}-filter2_i_14853_21017)`,
          pe = `url(#${a}-paint5_linear_14853_21017)`,
          me;
        t[23] === pe
          ? (me = t[24])
          : ((me = (0, i.jsx)(`path`, {
              d: `M3.82208 5.98766C3.82208 4.93454 4.67581 4.08081 5.72893 4.08081H14.0811C15.1343 4.08081 15.988 4.93454 15.988 5.98766V11.2768C15.988 12.33 15.1343 13.1837 14.0811 13.1837H5.72893C4.67581 13.1837 3.82208 12.33 3.82208 11.2768V5.98766Z`,
              fill: pe,
            })),
            (t[23] = pe),
            (t[24] = me));
        let he;
        t[25] !== fe || t[26] !== me
          ? ((he = (0, i.jsx)(`g`, { filter: fe, children: me })),
            (t[25] = fe),
            (t[26] = me),
            (t[27] = he))
          : (he = t[27]);
        let ge = `url(#${a}-filter3_ii_14853_21017)`,
          _e = `url(#${a}-paint6_linear_14853_21017)`,
          h;
        t[28] === _e
          ? (h = t[29])
          : ((h = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M14.0999 2.91162C15.8924 2.91162 17.1511 4.17033 17.1511 5.96277V11.3018C17.1511 13.0943 15.8924 14.353 14.0999 14.353H5.71002C3.91758 14.353 2.65887 13.0943 2.65887 11.3018V5.96277C2.65887 4.17033 3.91758 2.91162 5.71002 2.91162H14.0999ZM5.72894 4.08075C4.67582 4.08075 3.8219 4.93467 3.8219 5.98779V11.2768C3.8219 12.3299 4.67582 13.1838 5.72894 13.1838H14.081C15.1341 13.1838 15.988 12.3299 15.988 11.2768V5.98779C15.988 4.93467 15.1341 4.08075 14.081 4.08075H5.72894Z`,
              fill: _e,
            })),
            (t[28] = _e),
            (t[29] = h));
        let g;
        t[30] !== ge || t[31] !== h
          ? ((g = (0, i.jsx)(`g`, { filter: ge, children: h })),
            (t[30] = ge),
            (t[31] = h),
            (t[32] = g))
          : (g = t[32]);
        let _ = `url(#${a}-eye-gradient)`,
          v;
        t[33] === _
          ? (v = t[34])
          : ((v = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.38086 7.7971C6.38086 7.04082 6.94045 6.43945 7.69673 6.43945C8.453 6.43945 9.0126 7.04082 9.0126 7.7971V9.46804C9.0126 10.2243 8.453 10.8257 7.69673 10.8257C6.94045 10.8257 6.38086 10.2243 6.38086 9.46804V7.7971Z`,
              fill: _,
            })),
            (t[33] = _),
            (t[34] = v));
        let ve = `url(#${a}-eye-gradient)`,
          y;
        t[35] === ve
          ? (y = t[36])
          : ((y = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.7969 7.7971C10.7969 7.04082 11.3565 6.43945 12.1127 6.43945C12.869 6.43945 13.4286 7.04082 13.4286 7.7971V9.46804C13.4286 10.2243 12.869 10.8257 12.1127 10.8257C11.3565 10.8257 10.7969 10.2243 10.7969 9.46804V7.7971Z`,
              fill: ve,
            })),
            (t[35] = ve),
            (t[36] = y));
        let ye = `${a}-filter0_ii_14853_21017`,
          b,
          be,
          xe,
          x,
          Se,
          Ce;
        t[37] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((b = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (xe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (x = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (Se = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ce = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[37] = b),
            (t[38] = be),
            (t[39] = xe),
            (t[40] = x),
            (t[41] = Se),
            (t[42] = Ce))
          : ((b = t[37]),
            (be = t[38]),
            (xe = t[39]),
            (x = t[40]),
            (Se = t[41]),
            (Ce = t[42]));
        let S;
        t[43] === o.matrix0
          ? (S = t[44])
          : ((S = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (t[43] = o.matrix0),
            (t[44] = S));
        let we, Te, Ee, De, C, Oe, ke;
        t[45] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((we = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21017`,
            })),
            (Te = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ee = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (De = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (C = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Oe = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (ke = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21017`,
              result: `effect2_innerShadow_14853_21017`,
            })),
            (t[45] = we),
            (t[46] = Te),
            (t[47] = Ee),
            (t[48] = De),
            (t[49] = C),
            (t[50] = Oe),
            (t[51] = ke))
          : ((we = t[45]),
            (Te = t[46]),
            (Ee = t[47]),
            (De = t[48]),
            (C = t[49]),
            (Oe = t[50]),
            (ke = t[51]));
        let w;
        t[52] !== ye || t[53] !== S
          ? ((w = (0, i.jsxs)(`filter`, {
              id: ye,
              x: `5.3775`,
              y: `12.6038`,
              width: `9.05499`,
              height: `6.27173`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [b, be, xe, x, Se, Ce, S, we, Te, Ee, De, C, Oe, ke],
            })),
            (t[52] = ye),
            (t[53] = S),
            (t[54] = w))
          : (w = t[54]);
        let Ae = `${a}-filter1_ii_14853_21017`,
          je,
          Me,
          Ne,
          T,
          Pe,
          Fe;
        t[55] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((je = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Me = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ne = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (T = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (Pe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[55] = je),
            (t[56] = Me),
            (t[57] = Ne),
            (t[58] = T),
            (t[59] = Pe),
            (t[60] = Fe))
          : ((je = t[55]),
            (Me = t[56]),
            (Ne = t[57]),
            (T = t[58]),
            (Pe = t[59]),
            (Fe = t[60]));
        let E;
        t[61] === o.matrix0
          ? (E = t[62])
          : ((E = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (t[61] = o.matrix0),
            (t[62] = E));
        let Ie, Le, Re, ze, D, Be, Ve;
        t[63] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ie = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21017`,
            })),
            (Le = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Re = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (ze = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (D = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Be = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (Ve = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21017`,
              result: `effect2_innerShadow_14853_21017`,
            })),
            (t[63] = Ie),
            (t[64] = Le),
            (t[65] = Re),
            (t[66] = ze),
            (t[67] = D),
            (t[68] = Be),
            (t[69] = Ve))
          : ((Ie = t[63]),
            (Le = t[64]),
            (Re = t[65]),
            (ze = t[66]),
            (D = t[67]),
            (Be = t[68]),
            (Ve = t[69]));
        let O;
        t[70] !== Ae || t[71] !== E
          ? ((O = (0, i.jsxs)(`filter`, {
              id: Ae,
              x: `9.14227`,
              y: `1.12451`,
              width: `1.52545`,
              height: `3.25952`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [je, Me, Ne, T, Pe, Fe, E, Ie, Le, Re, ze, D, Be, Ve],
            })),
            (t[70] = Ae),
            (t[71] = E),
            (t[72] = O))
          : (O = t[72]);
        let He = `${a}-filter2_i_14853_21017`,
          Ue,
          We,
          Ge,
          k,
          Ke,
          qe,
          Je,
          Ye;
        t[73] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ue = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (We = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ge = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (k = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (Ke = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (qe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Je = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.976732 0 0 0 0 0.943697 0 0 0 0 0.86937 0 0 0 0.5 0`,
            })),
            (Ye = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21017`,
            })),
            (t[73] = Ue),
            (t[74] = We),
            (t[75] = Ge),
            (t[76] = k),
            (t[77] = Ke),
            (t[78] = qe),
            (t[79] = Je),
            (t[80] = Ye))
          : ((Ue = t[73]),
            (We = t[74]),
            (Ge = t[75]),
            (k = t[76]),
            (Ke = t[77]),
            (qe = t[78]),
            (Je = t[79]),
            (Ye = t[80]));
        let A;
        t[81] === He
          ? (A = t[82])
          : ((A = (0, i.jsxs)(`filter`, {
              id: He,
              x: `3.82208`,
              y: `2.08081`,
              width: `12.1659`,
              height: `11.1028`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ue, We, Ge, k, Ke, qe, Je, Ye],
            })),
            (t[81] = He),
            (t[82] = A));
        let Xe = `${a}-filter3_ii_14853_21017`,
          Ze,
          Qe,
          $e,
          j,
          et,
          tt;
        t[83] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ze = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Qe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            ($e = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (et = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (tt = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[83] = Ze),
            (t[84] = Qe),
            (t[85] = $e),
            (t[86] = j),
            (t[87] = et),
            (t[88] = tt))
          : ((Ze = t[83]),
            (Qe = t[84]),
            ($e = t[85]),
            (j = t[86]),
            (et = t[87]),
            (tt = t[88]));
        let M;
        t[89] === o.matrix0
          ? (M = t[90])
          : ((M = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (t[89] = o.matrix0),
            (t[90] = M));
        let nt, rt, it, at, N;
        t[91] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((nt = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21017`,
            })),
            (rt = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (it = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (at = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (N = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[91] = nt),
            (t[92] = rt),
            (t[93] = it),
            (t[94] = at),
            (t[95] = N))
          : ((nt = t[91]),
            (rt = t[92]),
            (it = t[93]),
            (at = t[94]),
            (N = t[95]));
        let P;
        t[96] === o.matrix1
          ? (P = t[97])
          : ((P = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (t[96] = o.matrix1),
            (t[97] = P));
        let ot;
        t[98] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ot = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21017`,
              result: `effect2_innerShadow_14853_21017`,
            })),
            (t[98] = ot))
          : (ot = t[98]);
        let F;
        t[99] !== Xe || t[100] !== M || t[101] !== P
          ? ((F = (0, i.jsxs)(`filter`, {
              id: Xe,
              x: `2.65887`,
              y: `1.91162`,
              width: `14.4922`,
              height: `13.4414`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ze, Qe, $e, j, et, tt, M, nt, rt, it, at, N, P, ot],
            })),
            (t[99] = Xe),
            (t[100] = M),
            (t[101] = P),
            (t[102] = F))
          : (F = t[102]);
        let st = `${a}-paint0_linear_14853_21017`,
          I;
        t[103] === o.color0
          ? (I = t[104])
          : ((I = (0, i.jsx)(`stop`, { stopColor: o.color0 })),
            (t[103] = o.color0),
            (t[104] = I));
        let L;
        t[105] === o.color1
          ? (L = t[106])
          : ((L = (0, i.jsx)(`stop`, { offset: `1`, stopColor: o.color1 })),
            (t[105] = o.color1),
            (t[106] = L));
        let R;
        t[107] !== st || t[108] !== I || t[109] !== L
          ? ((R = (0, i.jsxs)(`linearGradient`, {
              id: st,
              x1: `9.90973`,
              y1: `15.4873`,
              x2: `9.90973`,
              y2: `17.0128`,
              gradientUnits: `userSpaceOnUse`,
              children: [I, L],
            })),
            (t[107] = st),
            (t[108] = I),
            (t[109] = L),
            (t[110] = R))
          : (R = t[110]);
        let ct = `${a}-paint1_linear_14853_21017`,
          lt;
        t[111] === o.color2
          ? (lt = t[112])
          : ((lt = (0, i.jsx)(`stop`, {
              offset: `0.259615`,
              stopColor: o.color2,
            })),
            (t[111] = o.color2),
            (t[112] = lt));
        let z;
        t[113] === o.color3
          ? (z = t[114])
          : ((z = (0, i.jsx)(`stop`, {
              offset: `0.644231`,
              stopColor: o.color3,
            })),
            (t[113] = o.color3),
            (t[114] = z));
        let B;
        t[115] !== ct || t[116] !== lt || t[117] !== z
          ? ((B = (0, i.jsxs)(`linearGradient`, {
              id: ct,
              x1: `9.90499`,
              y1: `13.1038`,
              x2: `9.90499`,
              y2: `18.3755`,
              gradientUnits: `userSpaceOnUse`,
              children: [lt, z],
            })),
            (t[115] = ct),
            (t[116] = lt),
            (t[117] = z),
            (t[118] = B))
          : (B = t[118]);
        let ut = `${a}-paint2_linear_14853_21017`,
          dt;
        t[119] === o.color4
          ? (dt = t[120])
          : ((dt = (0, i.jsx)(`stop`, { stopColor: o.color4 })),
            (t[119] = o.color4),
            (t[120] = dt));
        let V;
        t[121] === o.color3
          ? (V = t[122])
          : ((V = (0, i.jsx)(`stop`, { offset: `1`, stopColor: o.color3 })),
            (t[121] = o.color3),
            (t[122] = V));
        let H;
        t[123] !== ut || t[124] !== dt || t[125] !== V
          ? ((H = (0, i.jsxs)(`linearGradient`, {
              id: ut,
              x1: `9.90501`,
              y1: `1.62451`,
              x2: `9.90501`,
              y2: `3.88413`,
              gradientUnits: `userSpaceOnUse`,
              children: [dt, V],
            })),
            (t[123] = ut),
            (t[124] = dt),
            (t[125] = V),
            (t[126] = H))
          : (H = t[126]);
        let ft = `${a}-paint3_linear_14853_21017`,
          pt;
        t[127] === o.color5
          ? (pt = t[128])
          : ((pt = (0, i.jsx)(`stop`, { stopColor: o.color5 })),
            (t[127] = o.color5),
            (t[128] = pt));
        let U;
        t[129] === o.color1
          ? (U = t[130])
          : ((U = (0, i.jsx)(`stop`, {
              offset: `0.317308`,
              stopColor: o.color1,
              stopOpacity: `0.2`,
            })),
            (t[129] = o.color1),
            (t[130] = U));
        let W;
        t[131] !== ft || t[132] !== pt || t[133] !== U
          ? ((W = (0, i.jsxs)(`linearGradient`, {
              id: ft,
              x1: `8.11779`,
              y1: `16.0777`,
              x2: `10.8868`,
              y2: `17.8101`,
              gradientUnits: `userSpaceOnUse`,
              children: [pt, U],
            })),
            (t[131] = ft),
            (t[132] = pt),
            (t[133] = U),
            (t[134] = W))
          : (W = t[134]);
        let mt = `${a}-paint4_linear_14853_21017`,
          G;
        t[135] === o.color5
          ? (G = t[136])
          : ((G = (0, i.jsx)(`stop`, { stopColor: o.color5 })),
            (t[135] = o.color5),
            (t[136] = G));
        let ht;
        t[137] === o.color1
          ? (ht = t[138])
          : ((ht = (0, i.jsx)(`stop`, {
              offset: `0.259615`,
              stopColor: o.color1,
              stopOpacity: `0.2`,
            })),
            (t[137] = o.color1),
            (t[138] = ht));
        let K;
        t[139] !== mt || t[140] !== G || t[141] !== ht
          ? ((K = (0, i.jsxs)(`linearGradient`, {
              id: mt,
              x1: `11.6938`,
              y1: `16.0777`,
              x2: `8.92479`,
              y2: `17.8101`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, ht],
            })),
            (t[139] = mt),
            (t[140] = G),
            (t[141] = ht),
            (t[142] = K))
          : (K = t[142]);
        let gt = `${a}-paint5_linear_14853_21017`,
          q,
          J;
        t[143] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((q = (0, i.jsx)(`stop`, { stopColor: `#FEF9EE` })),
            (J = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#FFFCF2` })),
            (t[143] = q),
            (t[144] = J))
          : ((q = t[143]), (J = t[144]));
        let _t;
        t[145] === gt
          ? (_t = t[146])
          : ((_t = (0, i.jsxs)(`linearGradient`, {
              id: gt,
              x1: `9.90503`,
              y1: `6.95585`,
              x2: `9.90503`,
              y2: `13.0016`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, J],
            })),
            (t[145] = gt),
            (t[146] = _t));
        let vt = `${a}-paint6_linear_14853_21017`,
          Y;
        t[147] === o.color6
          ? (Y = t[148])
          : ((Y = (0, i.jsx)(`stop`, { stopColor: o.color6 })),
            (t[147] = o.color6),
            (t[148] = Y));
        let X;
        t[149] === o.color7
          ? (X = t[150])
          : ((X = (0, i.jsx)(`stop`, { offset: `1`, stopColor: o.color7 })),
            (t[149] = o.color7),
            (t[150] = X));
        let yt;
        t[151] !== vt || t[152] !== Y || t[153] !== X
          ? ((yt = (0, i.jsxs)(`linearGradient`, {
              id: vt,
              x1: `9.90497`,
              y1: `2.91177`,
              x2: `9.90497`,
              y2: `13.9757`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (t[151] = vt),
            (t[152] = Y),
            (t[153] = X),
            (t[154] = yt))
          : (yt = t[154]);
        let bt = `${a}-eye-gradient`,
          Z,
          Q;
        t[155] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[155] = Z),
            (t[156] = Q))
          : ((Z = t[155]), (Q = t[156]));
        let xt;
        t[157] === bt
          ? (xt = t[158])
          : ((xt = (0, i.jsxs)(`linearGradient`, {
              id: bt,
              x1: `0`,
              y1: `6.43945`,
              x2: `0`,
              y2: `10.8257`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (t[157] = bt),
            (t[158] = xt));
        let $;
        t[159] !== W ||
        t[160] !== K ||
        t[161] !== _t ||
        t[162] !== yt ||
        t[163] !== xt ||
        t[164] !== w ||
        t[165] !== O ||
        t[166] !== A ||
        t[167] !== F ||
        t[168] !== R ||
        t[169] !== B ||
        t[170] !== H
          ? (($ = (0, i.jsxs)(`defs`, {
              children: [w, O, A, F, R, B, H, W, K, _t, yt, xt],
            })),
            (t[159] = W),
            (t[160] = K),
            (t[161] = _t),
            (t[162] = yt),
            (t[163] = xt),
            (t[164] = w),
            (t[165] = O),
            (t[166] = A),
            (t[167] = F),
            (t[168] = R),
            (t[169] = B),
            (t[170] = H),
            (t[171] = $))
          : ($ = t[171]);
        let St;
        return (
          t[172] !== r ||
          t[173] !== f ||
          t[174] !== $ ||
          t[175] !== le ||
          t[176] !== de ||
          t[177] !== he ||
          t[178] !== g ||
          t[179] !== v ||
          t[180] !== y ||
          t[181] !== c ||
          t[182] !== u
            ? ((St = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [c, u, f, le, de, he, g, v, y, $],
              })),
              (t[172] = r),
              (t[173] = f),
              (t[174] = $),
              (t[175] = le),
              (t[176] = de),
              (t[177] = he),
              (t[178] = g),
              (t[179] = v),
              (t[180] = y),
              (t[181] = c),
              (t[182] = u),
              (t[183] = St))
            : (St = t[183]),
          St
        );
      }));
  }))();
}
export { c as n, ie as r, o as t };
//# sourceMappingURL=Collab-9e6e550a03ac.js.map
