import { n as ee } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as e, eln as t, sfn as n } from "./app-shared-122c56612a72.js";
var te, ne, r, i, re, a, o;
function ie() {
  return (ie = ee(() => {
    ((te = n()),
      (ne = e()),
      (r = t()),
      (i = {
        default: {
          color0: `#8FCAFF`,
          color1: `#6CB6FF`,
          color2: `#259AFF`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.0238199 0 0 0 0 0.159216 0 0 0 0 0.28356 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        red: {
          color0: `#FCABA2`,
          color1: `#FF6C6F`,
          color2: `#FF696B`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.266157 0 0 0 0 0.090503 0 0 0 0 0.077157 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        orange: {
          color0: `#FFC88D`,
          color1: `#FFB455`,
          color2: `#FF9C2C`,
          matrix0: `0 0 0 0 0.776555 0 0 0 0 0.325938 0 0 0 0 0.00406886 0 0 0 0.1 0`,
          matrix1: `0 0 0 0 0.448374 0 0 0 0 0.140393 0 0 0 0 0 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        yellow: {
          color0: `#FFF0A8`,
          color1: `#FFE742`,
          color2: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
          matrix1: `0 0 0 0 0.412879 0 0 0 0 0.330304 0 0 0 0 0 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        green: {
          color0: `#B4E393`,
          color1: `#A9E597`,
          color2: `#7DCC60`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0 0 0 0 0 0.187769 0 0 0 0 0.138656 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        purple: {
          color0: `#CAB7FB`,
          color1: `#B99EF8`,
          color2: `#A47AF5`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.17092 0 0 0 0 0.120093 0 0 0 0 0.27176 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        pink: {
          color0: `#FFA3C9`,
          color1: `#F886B7`,
          color2: `#EE569F`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.276532 0 0 0 0 0.055679 0 0 0 0 0.166644 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.2 0`,
        },
      }),
      (re = (ee) => i[ee ?? `default`] ?? i.default),
      (a = (ee) => {
        let e = (0, te.c)(176),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          ie = `url(#${i}-filter0_ii_11102_3504)`,
          ae = `url(#${i}-paint0_linear_11102_3504)`,
          s;
        e[5] === ae
          ? (s = e[6])
          : ((s = (0, r.jsx)(`path`, {
              d: `M14.6766 47.5222C9.40025 47.5222 6 44.1219 6 38.8456V17.1541C6 11.8778 9.40025 8.47754 14.6766 8.47754H40.7064C45.9827 8.47754 49.3829 11.8778 49.3829 17.1541V38.8456C49.3829 44.1219 45.9827 47.5222 40.7064 47.5222H14.6766Z`,
              fill: ae,
            })),
            (e[5] = ae),
            (e[6] = s));
        let c;
        e[7] !== ie || e[8] !== s
          ? ((c = (0, r.jsx)(`g`, { filter: ie, children: s })),
            (e[7] = ie),
            (e[8] = s),
            (e[9] = c))
          : (c = e[9]);
        let oe = `url(#${i}-paint1_linear_11102_3504)`,
          l;
        e[10] === oe
          ? (l = e[11])
          : ((l = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 31.6269C19 29.7972 20.568 28.2222 22.3896 28.2222C24.2112 28.2222 25.7792 29.7972 25.7792 31.6269V35.8174C25.7792 37.6471 24.2112 39.2222 22.3896 39.2222C20.568 39.2222 19 37.6471 19 35.8174V31.6269Z`,
              fill: oe,
            })),
            (e[10] = oe),
            (e[11] = l));
        let u = `url(#${i}-paint2_linear_11102_3504)`,
          d;
        e[12] === u
          ? (d = e[13])
          : ((d = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 31.6269C30.2208 29.7972 31.7889 28.2222 33.6104 28.2222C35.432 28.2222 37.0001 29.7972 37.0001 31.6269V35.8174C37.0001 37.6471 35.432 39.2222 33.6104 39.2222C31.7889 39.2222 30.2208 37.6471 30.2208 35.8174V31.6269Z`,
              fill: u,
            })),
            (e[12] = u),
            (e[13] = d));
        let se, f;
        e[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((se = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `31.632`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (f = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `31.632`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (e[14] = se),
            (e[15] = f))
          : ((se = e[14]), (f = e[15]));
        let p = `url(#${i}-filter1_dii_11102_3504)`,
          ce = `url(#${i}-paint3_linear_11102_3504)`,
          m;
        e[16] === ce
          ? (m = e[17])
          : ((m = (0, r.jsx)(`path`, {
              d: `M40.7061 8.47754C45.9824 8.47754 49.3828 11.878 49.3828 17.1543V21.6025H6V17.1543C6 11.878 9.40042 8.47754 14.6768 8.47754H40.7061Z`,
              fill: ce,
            })),
            (e[16] = ce),
            (e[17] = m));
        let h;
        e[18] !== p || e[19] !== m
          ? ((h = (0, r.jsx)(`g`, { filter: p, children: m })),
            (e[18] = p),
            (e[19] = m),
            (e[20] = h))
          : (h = e[20]);
        let le = `url(#${i}-filter2_di_11102_3504)`,
          g;
        e[21] === o.color0
          ? (g = e[22])
          : ((g = (0, r.jsx)(`path`, {
              d: `M19.6935 16.5672C20.1273 16.983 20.6425 17.1908 21.239 17.1908C21.8355 17.1908 22.3416 16.983 22.7574 16.5672C23.1912 16.1334 23.4081 15.6182 23.4081 15.0217C23.4081 14.4252 23.1912 13.919 22.7574 13.5033C22.3416 13.0695 21.8355 12.8525 21.239 12.8525C20.6425 12.8525 20.1273 13.0695 19.6935 13.5033C19.2777 13.919 19.0698 14.4252 19.0698 15.0217C19.0698 15.6182 19.2777 16.1334 19.6935 16.5672Z`,
              fill: o.color0,
            })),
            (e[21] = o.color0),
            (e[22] = g));
        let _;
        e[23] !== le || e[24] !== g
          ? ((_ = (0, r.jsx)(`g`, { filter: le, children: g })),
            (e[23] = le),
            (e[24] = g),
            (e[25] = _))
          : (_ = e[25]);
        let ue = `url(#${i}-filter3_di_11102_3504)`,
          v;
        e[26] === o.color0
          ? (v = e[27])
          : ((v = (0, r.jsx)(`path`, {
              d: `M26.201 16.5672C26.6349 16.983 27.15 17.1908 27.7465 17.1908C28.3431 17.1908 28.8492 16.983 29.2649 16.5672C29.6988 16.1334 29.9157 15.6182 29.9157 15.0217C29.9157 14.4252 29.6988 13.919 29.2649 13.5033C28.8492 13.0695 28.3431 12.8525 27.7465 12.8525C27.15 12.8525 26.6349 13.0695 26.201 13.5033C25.7853 13.919 25.5774 14.4252 25.5774 15.0217C25.5774 15.6182 25.7853 16.1334 26.201 16.5672Z`,
              fill: o.color0,
            })),
            (e[26] = o.color0),
            (e[27] = v));
        let y;
        e[28] !== ue || e[29] !== v
          ? ((y = (0, r.jsx)(`g`, { filter: ue, children: v })),
            (e[28] = ue),
            (e[29] = v),
            (e[30] = y))
          : (y = e[30]);
        let b = `url(#${i}-filter4_di_11102_3504)`,
          x;
        e[31] === o.color0
          ? (x = e[32])
          : ((x = (0, r.jsx)(`path`, {
              d: `M13.1861 16.5672C13.62 16.983 14.1351 17.1908 14.7316 17.1908C15.3282 17.1908 15.8343 16.983 16.2501 16.5672C16.6839 16.1334 16.9008 15.6182 16.9008 15.0217C16.9008 14.4252 16.6839 13.919 16.2501 13.5033C15.8343 13.0695 15.3282 12.8525 14.7316 12.8525C14.1351 12.8525 13.62 13.0695 13.1861 13.5033C12.7704 13.919 12.5625 14.4252 12.5625 15.0217C12.5625 15.6182 12.7704 16.1334 13.1861 16.5672Z`,
              fill: o.color0,
            })),
            (e[31] = o.color0),
            (e[32] = x));
        let S;
        e[33] !== b || e[34] !== x
          ? ((S = (0, r.jsx)(`g`, { filter: b, children: x })),
            (e[33] = b),
            (e[34] = x),
            (e[35] = S))
          : (S = e[35]);
        let de = `${i}-filter0_ii_11102_3504`,
          fe,
          pe,
          me,
          he,
          ge,
          _e,
          ve,
          ye,
          be,
          xe,
          Se,
          Ce,
          C,
          we;
        e[36] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((fe = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (pe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (me = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (he = (0, r.jsx)(`feOffset`, {})),
            (ge = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (_e = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ve = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (ye = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3504`,
            })),
            (be = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (xe = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (Se = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ce = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (C = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.3 0`,
            })),
            (we = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3504`,
              result: `effect2_innerShadow_11102_3504`,
            })),
            (e[36] = fe),
            (e[37] = pe),
            (e[38] = me),
            (e[39] = he),
            (e[40] = ge),
            (e[41] = _e),
            (e[42] = ve),
            (e[43] = ye),
            (e[44] = be),
            (e[45] = xe),
            (e[46] = Se),
            (e[47] = Ce),
            (e[48] = C),
            (e[49] = we))
          : ((fe = e[36]),
            (pe = e[37]),
            (me = e[38]),
            (he = e[39]),
            (ge = e[40]),
            (_e = e[41]),
            (ve = e[42]),
            (ye = e[43]),
            (be = e[44]),
            (xe = e[45]),
            (Se = e[46]),
            (Ce = e[47]),
            (C = e[48]),
            (we = e[49]));
        let w;
        e[50] === de
          ? (w = e[51])
          : ((w = (0, r.jsxs)(`filter`, {
              id: de,
              x: `6`,
              y: `6.47754`,
              width: `43.3829`,
              height: `41.0447`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [fe, pe, me, he, ge, _e, ve, ye, be, xe, Se, Ce, C, we],
            })),
            (e[50] = de),
            (e[51] = w));
        let Te = `${i}-filter1_dii_11102_3504`,
          Ee,
          De,
          Oe,
          T,
          ke,
          Ae,
          je,
          Me,
          Ne,
          Pe,
          E,
          Fe;
        e[52] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ee = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (De = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Oe = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (T = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (ke = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (Ae = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`,
            })),
            (je = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3504`,
            })),
            (Me = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3504`,
              result: `shape`,
            })),
            (Ne = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Pe = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (E = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Fe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[52] = Ee),
            (e[53] = De),
            (e[54] = Oe),
            (e[55] = T),
            (e[56] = ke),
            (e[57] = Ae),
            (e[58] = je),
            (e[59] = Me),
            (e[60] = Ne),
            (e[61] = Pe),
            (e[62] = E),
            (e[63] = Fe))
          : ((Ee = e[52]),
            (De = e[53]),
            (Oe = e[54]),
            (T = e[55]),
            (ke = e[56]),
            (Ae = e[57]),
            (je = e[58]),
            (Me = e[59]),
            (Ne = e[60]),
            (Pe = e[61]),
            (E = e[62]),
            (Fe = e[63]));
        let D;
        e[64] === o.matrix0
          ? (D = e[65])
          : ((D = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[64] = o.matrix0),
            (e[65] = D));
        let Ie, Le, Re, ze, Be, O, Ve;
        e[66] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ie = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3504`,
            })),
            (Le = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Re = (0, r.jsx)(`feOffset`, { dy: `-1` })),
            (ze = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Be = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (O = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0`,
            })),
            (Ve = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3504`,
              result: `effect3_innerShadow_11102_3504`,
            })),
            (e[66] = Ie),
            (e[67] = Le),
            (e[68] = Re),
            (e[69] = ze),
            (e[70] = Be),
            (e[71] = O),
            (e[72] = Ve))
          : ((Ie = e[66]),
            (Le = e[67]),
            (Re = e[68]),
            (ze = e[69]),
            (Be = e[70]),
            (O = e[71]),
            (Ve = e[72]));
        let k;
        e[73] !== Te || e[74] !== D
          ? ((k = (0, r.jsxs)(`filter`, {
              id: Te,
              x: `4`,
              y: `7.47754`,
              width: `47.3828`,
              height: `17.125`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                Ee,
                De,
                Oe,
                T,
                ke,
                Ae,
                je,
                Me,
                Ne,
                Pe,
                E,
                Fe,
                D,
                Ie,
                Le,
                Re,
                ze,
                Be,
                O,
                Ve,
              ],
            })),
            (e[73] = Te),
            (e[74] = D),
            (e[75] = k))
          : (k = e[75]);
        let He = `${i}-filter2_di_11102_3504`,
          Ue,
          We,
          Ge,
          A,
          Ke;
        e[76] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ue = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (We = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ge = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (A = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ke = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (e[76] = Ue),
            (e[77] = We),
            (e[78] = Ge),
            (e[79] = A),
            (e[80] = Ke))
          : ((Ue = e[76]),
            (We = e[77]),
            (Ge = e[78]),
            (A = e[79]),
            (Ke = e[80]));
        let j;
        e[81] === o.matrix1
          ? (j = e[82])
          : ((j = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[81] = o.matrix1),
            (e[82] = j));
        let qe, Je, Ye, M, N, Xe;
        e[83] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((qe = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3504`,
            })),
            (Je = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3504`,
              result: `shape`,
            })),
            (Ye = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (M = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (N = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Xe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[83] = qe),
            (e[84] = Je),
            (e[85] = Ye),
            (e[86] = M),
            (e[87] = N),
            (e[88] = Xe))
          : ((qe = e[83]),
            (Je = e[84]),
            (Ye = e[85]),
            (M = e[86]),
            (N = e[87]),
            (Xe = e[88]));
        let P;
        e[89] === o.matrix2
          ? (P = e[90])
          : ((P = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[89] = o.matrix2),
            (e[90] = P));
        let Ze;
        e[91] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ze = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3504`,
            })),
            (e[91] = Ze))
          : (Ze = e[91]);
        let F;
        e[92] !== He || e[93] !== j || e[94] !== P
          ? ((F = (0, r.jsxs)(`filter`, {
              id: He,
              x: `18.0698`,
              y: `12.8525`,
              width: `6.33826`,
              height: `6.33832`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ue, We, Ge, A, Ke, j, qe, Je, Ye, M, N, Xe, P, Ze],
            })),
            (e[92] = He),
            (e[93] = j),
            (e[94] = P),
            (e[95] = F))
          : (F = e[95]);
        let Qe = `${i}-filter3_di_11102_3504`,
          $e,
          et,
          tt,
          I,
          nt;
        e[96] === Symbol.for(`react.memo_cache_sentinel`)
          ? (($e = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (et = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (tt = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (I = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (nt = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (e[96] = $e),
            (e[97] = et),
            (e[98] = tt),
            (e[99] = I),
            (e[100] = nt))
          : (($e = e[96]),
            (et = e[97]),
            (tt = e[98]),
            (I = e[99]),
            (nt = e[100]));
        let L;
        e[101] === o.matrix1
          ? (L = e[102])
          : ((L = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[101] = o.matrix1),
            (e[102] = L));
        let rt, it, at, ot, R, st;
        e[103] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((rt = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3504`,
            })),
            (it = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3504`,
              result: `shape`,
            })),
            (at = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ot = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (R = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (st = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[103] = rt),
            (e[104] = it),
            (e[105] = at),
            (e[106] = ot),
            (e[107] = R),
            (e[108] = st))
          : ((rt = e[103]),
            (it = e[104]),
            (at = e[105]),
            (ot = e[106]),
            (R = e[107]),
            (st = e[108]));
        let z;
        e[109] === o.matrix2
          ? (z = e[110])
          : ((z = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[109] = o.matrix2),
            (e[110] = z));
        let ct;
        e[111] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ct = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3504`,
            })),
            (e[111] = ct))
          : (ct = e[111]);
        let B;
        e[112] !== Qe || e[113] !== L || e[114] !== z
          ? ((B = (0, r.jsxs)(`filter`, {
              id: Qe,
              x: `24.5774`,
              y: `12.8525`,
              width: `6.33826`,
              height: `6.33832`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [$e, et, tt, I, nt, L, rt, it, at, ot, R, st, z, ct],
            })),
            (e[112] = Qe),
            (e[113] = L),
            (e[114] = z),
            (e[115] = B))
          : (B = e[115]);
        let lt = `${i}-filter4_di_11102_3504`,
          ut,
          dt,
          ft,
          V,
          pt;
        e[116] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((dt = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ft = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (V = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (pt = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ut = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (e[116] = ut),
            (e[117] = dt),
            (e[118] = ft),
            (e[119] = V),
            (e[120] = pt))
          : ((ut = e[116]),
            (dt = e[117]),
            (ft = e[118]),
            (V = e[119]),
            (pt = e[120]));
        let H;
        e[121] === o.matrix1
          ? (H = e[122])
          : ((H = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[121] = o.matrix1),
            (e[122] = H));
        let mt, ht, gt, _t, U, vt;
        e[123] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((mt = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3504`,
            })),
            (ht = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3504`,
              result: `shape`,
            })),
            (gt = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (_t = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (U = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (vt = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[123] = mt),
            (e[124] = ht),
            (e[125] = gt),
            (e[126] = _t),
            (e[127] = U),
            (e[128] = vt))
          : ((mt = e[123]),
            (ht = e[124]),
            (gt = e[125]),
            (_t = e[126]),
            (U = e[127]),
            (vt = e[128]));
        let W;
        e[129] === o.matrix2
          ? (W = e[130])
          : ((W = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[129] = o.matrix2),
            (e[130] = W));
        let yt;
        e[131] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((yt = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3504`,
            })),
            (e[131] = yt))
          : (yt = e[131]);
        let G;
        e[132] !== H || e[133] !== W || e[134] !== lt
          ? ((G = (0, r.jsxs)(`filter`, {
              id: lt,
              x: `11.5625`,
              y: `12.8525`,
              width: `6.33826`,
              height: `6.33832`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [dt, ft, V, pt, ut, H, mt, ht, gt, _t, U, vt, W, yt],
            })),
            (e[132] = H),
            (e[133] = W),
            (e[134] = lt),
            (e[135] = G))
          : (G = e[135]);
        let bt = `${i}-paint0_linear_11102_3504`,
          K,
          xt;
        e[136] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((K = (0, r.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (xt = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#E7E6E9` })),
            (e[136] = K),
            (e[137] = xt))
          : ((K = e[136]), (xt = e[137]));
        let q;
        e[138] === bt
          ? (q = e[139])
          : ((q = (0, r.jsxs)(`linearGradient`, {
              id: bt,
              x1: `27.6915`,
              y1: `8.47754`,
              x2: `27.6915`,
              y2: `46.7413`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, xt],
            })),
            (e[138] = bt),
            (e[139] = q));
        let J = `${i}-paint1_linear_11102_3504`,
          Y,
          St;
        e[140] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (St = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[140] = Y),
            (e[141] = St))
          : ((Y = e[140]), (St = e[141]));
        let X;
        e[142] === J
          ? (X = e[143])
          : ((X = (0, r.jsxs)(`linearGradient`, {
              id: J,
              x1: `22.3896`,
              y1: `28.2222`,
              x2: `22.3896`,
              y2: `39.2222`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, St],
            })),
            (e[142] = J),
            (e[143] = X));
        let Ct = `${i}-paint2_linear_11102_3504`,
          Z,
          Q;
        e[144] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[144] = Z),
            (e[145] = Q))
          : ((Z = e[144]), (Q = e[145]));
        let $;
        e[146] === Ct
          ? ($ = e[147])
          : (($ = (0, r.jsxs)(`linearGradient`, {
              id: Ct,
              x1: `33.6104`,
              y1: `28.2222`,
              x2: `33.6104`,
              y2: `39.2222`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (e[146] = Ct),
            (e[147] = $));
        let wt = `${i}-paint3_linear_11102_3504`,
          Tt;
        e[148] === o.color1
          ? (Tt = e[149])
          : ((Tt = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[148] = o.color1),
            (e[149] = Tt));
        let Et;
        e[150] === o.color2
          ? (Et = e[151])
          : ((Et = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color2 })),
            (e[150] = o.color2),
            (e[151] = Et));
        let Dt;
        e[152] !== wt || e[153] !== Tt || e[154] !== Et
          ? ((Dt = (0, r.jsxs)(`linearGradient`, {
              id: wt,
              x1: `27.6914`,
              y1: `8.47754`,
              x2: `27.6914`,
              y2: `21.1698`,
              gradientUnits: `userSpaceOnUse`,
              children: [Tt, Et],
            })),
            (e[152] = wt),
            (e[153] = Tt),
            (e[154] = Et),
            (e[155] = Dt))
          : (Dt = e[155]);
        let Ot;
        e[156] !== G ||
        e[157] !== q ||
        e[158] !== X ||
        e[159] !== $ ||
        e[160] !== Dt ||
        e[161] !== w ||
        e[162] !== k ||
        e[163] !== F ||
        e[164] !== B
          ? ((Ot = (0, r.jsxs)(`defs`, {
              children: [w, k, F, B, G, q, X, $, Dt],
            })),
            (e[156] = G),
            (e[157] = q),
            (e[158] = X),
            (e[159] = $),
            (e[160] = Dt),
            (e[161] = w),
            (e[162] = k),
            (e[163] = F),
            (e[164] = B),
            (e[165] = Ot))
          : (Ot = e[165]);
        let kt;
        return (
          e[166] !== n ||
          e[167] !== Ot ||
          e[168] !== h ||
          e[169] !== _ ||
          e[170] !== y ||
          e[171] !== S ||
          e[172] !== c ||
          e[173] !== l ||
          e[174] !== d
            ? ((kt = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...n,
                children: [c, l, d, se, f, h, _, y, S, Ot],
              })),
              (e[166] = n),
              (e[167] = Ot),
              (e[168] = h),
              (e[169] = _),
              (e[170] = y),
              (e[171] = S),
              (e[172] = c),
              (e[173] = l),
              (e[174] = d),
              (e[175] = kt))
            : (kt = e[175]),
          kt
        );
      }),
      (o = (ee) => {
        let e = (0, te.c)(169),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          ie = `url(#${i}-filter0_ii_14853_20869)`,
          ae = `url(#${i}-paint0_linear_14853_20869)`,
          s;
        e[5] === ae
          ? (s = e[6])
          : ((s = (0, r.jsx)(`path`, {
              d: `M5.30844 16.9721C3.42403 16.9721 2.20966 15.7577 2.20966 13.8733V6.12637C2.20966 4.24196 3.42403 3.02759 5.30844 3.02759H14.6048C16.4892 3.02759 17.7036 4.24196 17.7036 6.12637V13.8733C17.7036 15.7577 16.4892 16.9721 14.6048 16.9721H5.30844Z`,
              fill: ae,
            })),
            (e[5] = ae),
            (e[6] = s));
        let c;
        e[7] !== ie || e[8] !== s
          ? ((c = (0, r.jsx)(`g`, { filter: ie, children: s })),
            (e[7] = ie),
            (e[8] = s),
            (e[9] = c))
          : (c = e[9]);
        let oe = `url(#${i}-filter1_dii_14853_20869)`,
          l = `url(#${i}-paint1_linear_14853_20869)`,
          u;
        e[10] === l
          ? (u = e[11])
          : ((u = (0, r.jsx)(`path`, {
              d: `M14.6052 3.02759C16.4893 3.02775 17.7037 4.24203 17.7038 6.12622V7.71509H2.20966V6.12622C2.20972 4.24195 3.42402 3.02765 5.30829 3.02759H14.6052Z`,
              fill: l,
            })),
            (e[10] = l),
            (e[11] = u));
        let d;
        e[12] !== oe || e[13] !== u
          ? ((d = (0, r.jsx)(`g`, { filter: oe, children: u })),
            (e[12] = oe),
            (e[13] = u),
            (e[14] = d))
          : (d = e[14]);
        let se = `url(#${i}-filter2_di_14853_20869)`,
          f;
        e[15] === o.color0
          ? (f = e[16])
          : ((f = (0, r.jsx)(`path`, {
              d: `M7.10017 5.91675C7.25511 6.06524 7.4391 6.13948 7.65214 6.13948C7.86518 6.13948 8.04594 6.06524 8.19442 5.91675C8.34936 5.76181 8.42683 5.57782 8.42683 5.36478C8.42683 5.15174 8.34936 4.97098 8.19442 4.8225C8.04594 4.66756 7.86518 4.59009 7.65214 4.59009C7.4391 4.59009 7.25511 4.66756 7.10017 4.8225C6.95168 4.97098 6.87744 5.15174 6.87744 5.36478C6.87744 5.57782 6.95168 5.76181 7.10017 5.91675Z`,
              fill: o.color0,
            })),
            (e[15] = o.color0),
            (e[16] = f));
        let p;
        e[17] !== se || e[18] !== f
          ? ((p = (0, r.jsx)(`g`, { filter: se, children: f })),
            (e[17] = se),
            (e[18] = f),
            (e[19] = p))
          : (p = e[19]);
        let ce = `url(#${i}-filter3_di_14853_20869)`,
          m;
        e[20] === o.color0
          ? (m = e[21])
          : ((m = (0, r.jsx)(`path`, {
              d: `M9.42426 5.91675C9.5792 6.06524 9.76319 6.13948 9.97623 6.13948C10.1893 6.13948 10.37 6.06524 10.5185 5.91675C10.6735 5.76181 10.7509 5.57782 10.7509 5.36478C10.7509 5.15174 10.6735 4.97098 10.5185 4.8225C10.37 4.66756 10.1893 4.59009 9.97623 4.59009C9.76319 4.59009 9.5792 4.66756 9.42426 4.8225C9.27578 4.97098 9.20154 5.15174 9.20154 5.36478C9.20154 5.57782 9.27578 5.76181 9.42426 5.91675Z`,
              fill: o.color0,
            })),
            (e[20] = o.color0),
            (e[21] = m));
        let h;
        e[22] !== ce || e[23] !== m
          ? ((h = (0, r.jsx)(`g`, { filter: ce, children: m })),
            (e[22] = ce),
            (e[23] = m),
            (e[24] = h))
          : (h = e[24]);
        let le = `url(#${i}-filter4_di_14853_20869)`,
          g;
        e[25] === o.color0
          ? (g = e[26])
          : ((g = (0, r.jsx)(`path`, {
              d: `M4.77613 5.91675C4.93107 6.06524 5.11506 6.13948 5.3281 6.13948C5.54114 6.13948 5.7219 6.06524 5.87039 5.91675C6.02533 5.76181 6.1028 5.57782 6.1028 5.36478C6.1028 5.15174 6.02533 4.97098 5.87039 4.8225C5.7219 4.66756 5.54114 4.59009 5.3281 4.59009C5.11506 4.59009 4.93107 4.66756 4.77613 4.8225C4.62765 4.97098 4.55341 5.15174 4.55341 5.36478C4.55341 5.57782 4.62765 5.76181 4.77613 5.91675Z`,
              fill: o.color0,
            })),
            (e[25] = o.color0),
            (e[26] = g));
        let _;
        e[27] !== le || e[28] !== g
          ? ((_ = (0, r.jsx)(`g`, { filter: le, children: g })),
            (e[27] = le),
            (e[28] = g),
            (e[29] = _))
          : (_ = e[29]);
        let ue = `url(#${i}-eye-gradient)`,
          v;
        e[30] === ue
          ? (v = e[31])
          : ((v = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.43164 10.8576C6.43164 10.1014 6.99123 9.5 7.74751 9.5C8.50379 9.5 9.06338 10.1014 9.06338 10.8576V12.5286C9.06338 13.2849 8.50379 13.8862 7.74751 13.8862C6.99123 13.8862 6.43164 13.2849 6.43164 12.5286V10.8576Z`,
              fill: ue,
            })),
            (e[30] = ue),
            (e[31] = v));
        let y = `url(#${i}-eye-gradient)`,
          b;
        e[32] === y
          ? (b = e[33])
          : ((b = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8477 10.8576C10.8477 10.1014 11.4072 9.5 12.1635 9.5C12.9198 9.5 13.4794 10.1014 13.4794 10.8576V12.5286C13.4794 13.2849 12.9198 13.8862 12.1635 13.8862C11.4072 13.8862 10.8477 13.2849 10.8477 12.5286V10.8576Z`,
              fill: y,
            })),
            (e[32] = y),
            (e[33] = b));
        let x = `${i}-filter0_ii_14853_20869`,
          S,
          de,
          fe,
          pe,
          me,
          he,
          ge,
          _e,
          ve,
          ye,
          be,
          xe,
          Se,
          Ce;
        e[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (de = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (fe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (pe = (0, r.jsx)(`feOffset`, {})),
            (me = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (he = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ge = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0`,
            })),
            (_e = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20869`,
            })),
            (ve = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ye = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (be = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (xe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Se = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.15 0`,
            })),
            (Ce = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20869`,
              result: `effect2_innerShadow_14853_20869`,
            })),
            (e[34] = S),
            (e[35] = de),
            (e[36] = fe),
            (e[37] = pe),
            (e[38] = me),
            (e[39] = he),
            (e[40] = ge),
            (e[41] = _e),
            (e[42] = ve),
            (e[43] = ye),
            (e[44] = be),
            (e[45] = xe),
            (e[46] = Se),
            (e[47] = Ce))
          : ((S = e[34]),
            (de = e[35]),
            (fe = e[36]),
            (pe = e[37]),
            (me = e[38]),
            (he = e[39]),
            (ge = e[40]),
            (_e = e[41]),
            (ve = e[42]),
            (ye = e[43]),
            (be = e[44]),
            (xe = e[45]),
            (Se = e[46]),
            (Ce = e[47]));
        let C;
        e[48] === x
          ? (C = e[49])
          : ((C = (0, r.jsxs)(`filter`, {
              id: x,
              x: `2.20966`,
              y: `2.52759`,
              width: `15.4939`,
              height: `14.4446`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [S, de, fe, pe, me, he, ge, _e, ve, ye, be, xe, Se, Ce],
            })),
            (e[48] = x),
            (e[49] = C));
        let we = `${i}-filter1_dii_14853_20869`,
          w,
          Te,
          Ee,
          De,
          Oe,
          T,
          ke,
          Ae,
          je,
          Me,
          Ne,
          Pe;
        e[50] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Te = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ee = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (De = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Oe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (T = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`,
            })),
            (ke = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20869`,
            })),
            (Ae = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20869`,
              result: `shape`,
            })),
            (je = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Me = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (Ne = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Pe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[50] = w),
            (e[51] = Te),
            (e[52] = Ee),
            (e[53] = De),
            (e[54] = Oe),
            (e[55] = T),
            (e[56] = ke),
            (e[57] = Ae),
            (e[58] = je),
            (e[59] = Me),
            (e[60] = Ne),
            (e[61] = Pe))
          : ((w = e[50]),
            (Te = e[51]),
            (Ee = e[52]),
            (De = e[53]),
            (Oe = e[54]),
            (T = e[55]),
            (ke = e[56]),
            (Ae = e[57]),
            (je = e[58]),
            (Me = e[59]),
            (Ne = e[60]),
            (Pe = e[61]));
        let E;
        e[62] === o.matrix0
          ? (E = e[63])
          : ((E = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[62] = o.matrix0),
            (e[63] = E));
        let Fe, D, Ie, Le, Re, ze, Be;
        e[64] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Fe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20869`,
            })),
            (D = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ie = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (Le = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Re = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ze = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0`,
            })),
            (Be = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_20869`,
              result: `effect3_innerShadow_14853_20869`,
            })),
            (e[64] = Fe),
            (e[65] = D),
            (e[66] = Ie),
            (e[67] = Le),
            (e[68] = Re),
            (e[69] = ze),
            (e[70] = Be))
          : ((Fe = e[64]),
            (D = e[65]),
            (Ie = e[66]),
            (Le = e[67]),
            (Re = e[68]),
            (ze = e[69]),
            (Be = e[70]));
        let O;
        e[71] !== we || e[72] !== E
          ? ((O = (0, r.jsxs)(`filter`, {
              id: we,
              x: `1.20966`,
              y: `2.52759`,
              width: `17.4941`,
              height: `6.6875`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                w,
                Te,
                Ee,
                De,
                Oe,
                T,
                ke,
                Ae,
                je,
                Me,
                Ne,
                Pe,
                E,
                Fe,
                D,
                Ie,
                Le,
                Re,
                ze,
                Be,
              ],
            })),
            (e[71] = we),
            (e[72] = E),
            (e[73] = O))
          : (O = e[73]);
        let Ve = `${i}-filter2_di_14853_20869`,
          k,
          He,
          Ue,
          We,
          Ge;
        e[74] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (He = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ue = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (We = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ge = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (e[74] = k),
            (e[75] = He),
            (e[76] = Ue),
            (e[77] = We),
            (e[78] = Ge))
          : ((k = e[74]),
            (He = e[75]),
            (Ue = e[76]),
            (We = e[77]),
            (Ge = e[78]));
        let A;
        e[79] === o.matrix1
          ? (A = e[80])
          : ((A = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[79] = o.matrix1),
            (e[80] = A));
        let Ke, j, qe, Je, Ye, M;
        e[81] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ke = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20869`,
            })),
            (j = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20869`,
              result: `shape`,
            })),
            (qe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Je = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (Ye = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (M = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[81] = Ke),
            (e[82] = j),
            (e[83] = qe),
            (e[84] = Je),
            (e[85] = Ye),
            (e[86] = M))
          : ((Ke = e[81]),
            (j = e[82]),
            (qe = e[83]),
            (Je = e[84]),
            (Ye = e[85]),
            (M = e[86]));
        let N;
        e[87] === o.matrix2
          ? (N = e[88])
          : ((N = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[87] = o.matrix2),
            (e[88] = N));
        let Xe;
        e[89] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Xe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20869`,
            })),
            (e[89] = Xe))
          : (Xe = e[89]);
        let P;
        e[90] !== Ve || e[91] !== A || e[92] !== N
          ? ((P = (0, r.jsxs)(`filter`, {
              id: Ve,
              x: `5.87744`,
              y: `4.09009`,
              width: `3.54938`,
              height: `3.54932`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [k, He, Ue, We, Ge, A, Ke, j, qe, Je, Ye, M, N, Xe],
            })),
            (e[90] = Ve),
            (e[91] = A),
            (e[92] = N),
            (e[93] = P))
          : (P = e[93]);
        let Ze = `${i}-filter3_di_14853_20869`,
          F,
          Qe,
          $e,
          et,
          tt;
        e[94] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((F = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Qe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            ($e = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (et = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (tt = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (e[94] = F),
            (e[95] = Qe),
            (e[96] = $e),
            (e[97] = et),
            (e[98] = tt))
          : ((F = e[94]),
            (Qe = e[95]),
            ($e = e[96]),
            (et = e[97]),
            (tt = e[98]));
        let I;
        e[99] === o.matrix1
          ? (I = e[100])
          : ((I = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[99] = o.matrix1),
            (e[100] = I));
        let nt, L, rt, it, at, ot;
        e[101] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((nt = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20869`,
            })),
            (L = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20869`,
              result: `shape`,
            })),
            (rt = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (it = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (at = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ot = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[101] = nt),
            (e[102] = L),
            (e[103] = rt),
            (e[104] = it),
            (e[105] = at),
            (e[106] = ot))
          : ((nt = e[101]),
            (L = e[102]),
            (rt = e[103]),
            (it = e[104]),
            (at = e[105]),
            (ot = e[106]));
        let R;
        e[107] === o.matrix2
          ? (R = e[108])
          : ((R = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[107] = o.matrix2),
            (e[108] = R));
        let st;
        e[109] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((st = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20869`,
            })),
            (e[109] = st))
          : (st = e[109]);
        let z;
        e[110] !== Ze || e[111] !== I || e[112] !== R
          ? ((z = (0, r.jsxs)(`filter`, {
              id: Ze,
              x: `8.20154`,
              y: `4.09009`,
              width: `3.54938`,
              height: `3.54932`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [F, Qe, $e, et, tt, I, nt, L, rt, it, at, ot, R, st],
            })),
            (e[110] = Ze),
            (e[111] = I),
            (e[112] = R),
            (e[113] = z))
          : (z = e[113]);
        let ct = `${i}-filter4_di_14853_20869`,
          B,
          lt,
          ut,
          dt,
          ft;
        e[114] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (lt = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ut = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (dt = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ft = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (e[114] = B),
            (e[115] = lt),
            (e[116] = ut),
            (e[117] = dt),
            (e[118] = ft))
          : ((B = e[114]),
            (lt = e[115]),
            (ut = e[116]),
            (dt = e[117]),
            (ft = e[118]));
        let V;
        e[119] === o.matrix1
          ? (V = e[120])
          : ((V = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[119] = o.matrix1),
            (e[120] = V));
        let pt, H, mt, ht, gt, _t;
        e[121] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pt = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20869`,
            })),
            (H = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20869`,
              result: `shape`,
            })),
            (mt = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ht = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (gt = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (_t = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[121] = pt),
            (e[122] = H),
            (e[123] = mt),
            (e[124] = ht),
            (e[125] = gt),
            (e[126] = _t))
          : ((pt = e[121]),
            (H = e[122]),
            (mt = e[123]),
            (ht = e[124]),
            (gt = e[125]),
            (_t = e[126]));
        let U;
        e[127] === o.matrix2
          ? (U = e[128])
          : ((U = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[127] = o.matrix2),
            (e[128] = U));
        let vt;
        e[129] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((vt = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20869`,
            })),
            (e[129] = vt))
          : (vt = e[129]);
        let W;
        e[130] !== U || e[131] !== ct || e[132] !== V
          ? ((W = (0, r.jsxs)(`filter`, {
              id: ct,
              x: `3.55341`,
              y: `4.09009`,
              width: `3.54938`,
              height: `3.54932`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [B, lt, ut, dt, ft, V, pt, H, mt, ht, gt, _t, U, vt],
            })),
            (e[130] = U),
            (e[131] = ct),
            (e[132] = V),
            (e[133] = W))
          : (W = e[133]);
        let yt = `${i}-paint0_linear_14853_20869`,
          G,
          bt;
        e[134] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((G = (0, r.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (bt = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#E7E6E9` })),
            (e[134] = G),
            (e[135] = bt))
          : ((G = e[134]), (bt = e[135]));
        let K;
        e[136] === yt
          ? (K = e[137])
          : ((K = (0, r.jsxs)(`linearGradient`, {
              id: yt,
              x1: `9.95661`,
              y1: `3.02759`,
              x2: `9.95661`,
              y2: `16.6932`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, bt],
            })),
            (e[136] = yt),
            (e[137] = K));
        let xt = `${i}-paint1_linear_14853_20869`,
          q;
        e[138] === o.color1
          ? (q = e[139])
          : ((q = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[138] = o.color1),
            (e[139] = q));
        let J;
        e[140] === o.color2
          ? (J = e[141])
          : ((J = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color2 })),
            (e[140] = o.color2),
            (e[141] = J));
        let Y;
        e[142] !== xt || e[143] !== q || e[144] !== J
          ? ((Y = (0, r.jsxs)(`linearGradient`, {
              id: xt,
              x1: `9.95673`,
              y1: `3.02759`,
              x2: `9.95673`,
              y2: `7.56056`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, J],
            })),
            (e[142] = xt),
            (e[143] = q),
            (e[144] = J),
            (e[145] = Y))
          : (Y = e[145]);
        let St = `${i}-eye-gradient`,
          X,
          Ct;
        e[146] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (Ct = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[146] = X),
            (e[147] = Ct))
          : ((X = e[146]), (Ct = e[147]));
        let Z;
        e[148] === St
          ? (Z = e[149])
          : ((Z = (0, r.jsxs)(`linearGradient`, {
              id: St,
              x1: `0`,
              y1: `9.5`,
              x2: `0`,
              y2: `13.8862`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, Ct],
            })),
            (e[148] = St),
            (e[149] = Z));
        let Q;
        e[150] !== W ||
        e[151] !== K ||
        e[152] !== Y ||
        e[153] !== Z ||
        e[154] !== C ||
        e[155] !== O ||
        e[156] !== P ||
        e[157] !== z
          ? ((Q = (0, r.jsxs)(`defs`, { children: [C, O, P, z, W, K, Y, Z] })),
            (e[150] = W),
            (e[151] = K),
            (e[152] = Y),
            (e[153] = Z),
            (e[154] = C),
            (e[155] = O),
            (e[156] = P),
            (e[157] = z),
            (e[158] = Q))
          : (Q = e[158]);
        let $;
        return (
          e[159] !== n ||
          e[160] !== p ||
          e[161] !== Q ||
          e[162] !== h ||
          e[163] !== _ ||
          e[164] !== v ||
          e[165] !== b ||
          e[166] !== c ||
          e[167] !== d
            ? (($ = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...n,
                children: [c, d, p, h, _, v, b, Q],
              })),
              (e[159] = n),
              (e[160] = p),
              (e[161] = Q),
              (e[162] = h),
              (e[163] = _),
              (e[164] = v),
              (e[165] = b),
              (e[166] = c),
              (e[167] = d),
              (e[168] = $))
            : ($ = e[168]),
          $
        );
      }));
  }))();
}
export { o as n, ie as r, a as t };
//# sourceMappingURL=Appy-ab3a1d34814d.js.map
