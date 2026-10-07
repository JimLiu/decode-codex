import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var ee, te, i, a, ne, o, s;
function re() {
  return (re = e(() => {
    ((ee = r()),
      (te = t()),
      (i = n()),
      (a = {
        default: {
          color0: `#6CB6FF`,
          color1: `#259AFF`,
          color2: `#9ED3FE`,
          color3: `#9ED4FE`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FA6062`,
          color2: `#FDB8B0`,
          color3: `#FEB9B0`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FF9C2C`,
          color2: `#FDDFB0`,
          color3: `#FDDFB0`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        yellow: {
          color0: `#FFE742`,
          color1: `#FFCD0F`,
          color2: `#FDEEB0`,
          color3: `#FFF5CF`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        green: {
          color0: `#A9E597`,
          color1: `#7DCC60`,
          color2: `#CAEBA9`,
          color3: `#DBF0AA`,
          matrix0: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0`,
        },
        purple: {
          color0: `#B99EF8`,
          color1: `#A47AF5`,
          color2: `#D1C2FC`,
          color3: `#D2C2FC`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        pink: {
          color0: `#F886B7`,
          color1: `#EE569F`,
          color2: `#FFB2D0`,
          color3: `#FFB3D1`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.25 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(195),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          re = `url(#${a}-filter0_ii_11102_3513)`,
          ie = `url(#${a}-paint0_linear_11102_3513)`,
          c;
        t[5] === ie
          ? (c = t[6])
          : ((c = (0, i.jsx)(`path`, {
              d: `M15.8141 49.0029H40.6317C45.9336 49.0029 49.6562 45.2802 49.6562 39.9783V17.4169C49.6562 12.115 45.9336 8.39233 40.6317 8.39233H15.8141C10.5122 8.39233 6.78955 12.115 6.78955 17.4169V39.9783C6.78955 45.2802 10.5122 49.0029 15.8141 49.0029Z`,
              fill: ie,
            })),
            (t[5] = ie),
            (t[6] = c));
        let l;
        t[7] !== re || t[8] !== c
          ? ((l = (0, i.jsx)(`g`, { filter: re, children: c })),
            (t[7] = re),
            (t[8] = c),
            (t[9] = l))
          : (l = t[9]);
        let ae = `url(#${a}-filter1_dii_11102_3513)`,
          oe = `url(#${a}-paint1_linear_11102_3513)`,
          u;
        t[10] === oe
          ? (u = t[11])
          : ((u = (0, i.jsx)(`path`, {
              d: `M40.6317 8.39233C45.9333 8.39233 49.6558 12.1154 49.6562 17.4169V21.9292H6.78955V17.4169C6.78994 12.1156 10.5128 8.39259 15.8141 8.39233H40.6317Z`,
              fill: oe,
            })),
            (t[10] = oe),
            (t[11] = u));
        let d;
        t[12] !== ae || t[13] !== u
          ? ((d = (0, i.jsx)(`g`, { filter: ae, children: u })),
            (t[12] = ae),
            (t[13] = u),
            (t[14] = d))
          : (d = t[14]);
        let se = `url(#${a}-filter2_di_11102_3513)`,
          ce = `url(#${a}-paint2_linear_11102_3513)`,
          f;
        t[15] === ce
          ? (f = t[16])
          : ((f = (0, i.jsx)(`path`, {
              d: `M49.6562 19.6731V24.1854H6.78955V19.6731H49.6562Z`,
              fill: ce,
            })),
            (t[15] = ce),
            (t[16] = f));
        let p;
        t[17] !== se || t[18] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: se, children: f })),
            (t[17] = se),
            (t[18] = f),
            (t[19] = p))
          : (p = t[19]);
        let le = `url(#${a}-filter3_dii_11102_3513)`,
          ue = `url(#${a}-paint3_linear_11102_3513)`,
          m;
        t[20] === ue
          ? (m = t[21])
          : ((m = (0, i.jsx)(`path`, {
              d: `M20.3486 8.39237V12.9047C20.3486 14.1455 19.3333 15.1608 18.0924 15.1608C16.8516 15.1608 15.8363 14.1455 15.8363 12.9047V8.39237C15.8363 7.15149 16.8516 6.13623 18.0924 6.13623C19.3333 6.13623 20.3486 7.15149 20.3486 8.39237Z`,
              fill: ue,
            })),
            (t[20] = ue),
            (t[21] = m));
        let h;
        t[22] !== le || t[23] !== m
          ? ((h = (0, i.jsx)(`g`, { filter: le, children: m })),
            (t[22] = le),
            (t[23] = m),
            (t[24] = h))
          : (h = t[24]);
        let de = `url(#${a}-filter4_dii_11102_3513)`,
          fe = `url(#${a}-paint4_linear_11102_3513)`,
          g;
        t[25] === fe
          ? (g = t[26])
          : ((g = (0, i.jsx)(`path`, {
              d: `M40.6094 8.39237V12.9047C40.6094 14.1455 39.5942 15.1608 38.3533 15.1608C37.1124 15.1608 36.0972 14.1455 36.0972 12.9047V8.39237C36.0972 7.15149 37.1124 6.13623 38.3533 6.13623C39.5942 6.13623 40.6094 7.15149 40.6094 8.39237Z`,
              fill: fe,
            })),
            (t[25] = fe),
            (t[26] = g));
        let _;
        t[27] !== de || t[28] !== g
          ? ((_ = (0, i.jsx)(`g`, { filter: de, children: g })),
            (t[27] = de),
            (t[28] = g),
            (t[29] = _))
          : (_ = t[29]);
        let pe = `url(#${a}-paint5_linear_11102_3513)`,
          v;
        t[30] === pe
          ? (v = t[31])
          : ((v = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19.2229 33.4844C19.2229 31.6546 20.7909 30.0796 22.6125 30.0796C24.4341 30.0796 26.0021 31.6546 26.0021 33.4844V37.6748C26.0021 39.5046 24.4341 41.0796 22.6125 41.0796C20.7909 41.0796 19.2229 39.5046 19.2229 37.6748V33.4844Z`,
              fill: pe,
            })),
            (t[30] = pe),
            (t[31] = v));
        let me = `url(#${a}-paint6_linear_11102_3513)`,
          y;
        t[32] === me
          ? (y = t[33])
          : ((y = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.4437 33.4844C30.4437 31.6546 32.0118 30.0796 33.8333 30.0796C35.6549 30.0796 37.223 31.6546 37.223 33.4844V37.6748C37.223 39.5046 35.6549 41.0796 33.8333 41.0796C32.0118 41.0796 30.4437 39.5046 30.4437 37.6748V33.4844Z`,
              fill: me,
            })),
            (t[32] = me),
            (t[33] = y));
        let he, ge;
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((he = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.6124`,
              cy: `33.4894`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (ge = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.8068`,
              cy: `33.4894`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[34] = he),
            (t[35] = ge))
          : ((he = t[34]), (ge = t[35]));
        let _e = `${a}-filter0_ii_11102_3513`,
          ve,
          ye,
          be,
          xe,
          Se,
          Ce,
          we,
          Te,
          Ee,
          De,
          b,
          x,
          S,
          Oe;
        t[36] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ve = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ye = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (be = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (xe = (0, i.jsx)(`feOffset`, {})),
            (Se = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ce = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (we = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (Te = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3513`,
            })),
            (Ee = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (De = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (b = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (x = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (S = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.3 0`,
            })),
            (Oe = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3513`,
              result: `effect2_innerShadow_11102_3513`,
            })),
            (t[36] = ve),
            (t[37] = ye),
            (t[38] = be),
            (t[39] = xe),
            (t[40] = Se),
            (t[41] = Ce),
            (t[42] = we),
            (t[43] = Te),
            (t[44] = Ee),
            (t[45] = De),
            (t[46] = b),
            (t[47] = x),
            (t[48] = S),
            (t[49] = Oe))
          : ((ve = t[36]),
            (ye = t[37]),
            (be = t[38]),
            (xe = t[39]),
            (Se = t[40]),
            (Ce = t[41]),
            (we = t[42]),
            (Te = t[43]),
            (Ee = t[44]),
            (De = t[45]),
            (b = t[46]),
            (x = t[47]),
            (S = t[48]),
            (Oe = t[49]));
        let C;
        t[50] === _e
          ? (C = t[51])
          : ((C = (0, i.jsxs)(`filter`, {
              id: _e,
              x: `6.78955`,
              y: `6.39233`,
              width: `42.8667`,
              height: `42.6105`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ve, ye, be, xe, Se, Ce, we, Te, Ee, De, b, x, S, Oe],
            })),
            (t[50] = _e),
            (t[51] = C));
        let ke = `${a}-filter1_dii_11102_3513`,
          w,
          T,
          E,
          D,
          O,
          Ae,
          je,
          Me,
          Ne,
          Pe,
          k,
          Fe;
        t[52] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (T = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (E = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (D = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (O = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (Ae = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`,
            })),
            (je = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3513`,
            })),
            (Me = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3513`,
              result: `shape`,
            })),
            (Ne = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Pe = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (k = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[52] = w),
            (t[53] = T),
            (t[54] = E),
            (t[55] = D),
            (t[56] = O),
            (t[57] = Ae),
            (t[58] = je),
            (t[59] = Me),
            (t[60] = Ne),
            (t[61] = Pe),
            (t[62] = k),
            (t[63] = Fe))
          : ((w = t[52]),
            (T = t[53]),
            (E = t[54]),
            (D = t[55]),
            (O = t[56]),
            (Ae = t[57]),
            (je = t[58]),
            (Me = t[59]),
            (Ne = t[60]),
            (Pe = t[61]),
            (k = t[62]),
            (Fe = t[63]));
        let A;
        t[64] === s.matrix0
          ? (A = t[65])
          : ((A = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[64] = s.matrix0),
            (t[65] = A));
        let Ie, Le, Re, ze, Be, j, Ve;
        t[66] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ie = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3513`,
            })),
            (Le = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Re = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (ze = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Be = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (j = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0`,
            })),
            (Ve = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3513`,
              result: `effect3_innerShadow_11102_3513`,
            })),
            (t[66] = Ie),
            (t[67] = Le),
            (t[68] = Re),
            (t[69] = ze),
            (t[70] = Be),
            (t[71] = j),
            (t[72] = Ve))
          : ((Ie = t[66]),
            (Le = t[67]),
            (Re = t[68]),
            (ze = t[69]),
            (Be = t[70]),
            (j = t[71]),
            (Ve = t[72]));
        let M;
        t[73] !== ke || t[74] !== A
          ? ((M = (0, i.jsxs)(`filter`, {
              id: ke,
              x: `4.78955`,
              y: `7.39233`,
              width: `46.8667`,
              height: `17.5369`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                w,
                T,
                E,
                D,
                O,
                Ae,
                je,
                Me,
                Ne,
                Pe,
                k,
                Fe,
                A,
                Ie,
                Le,
                Re,
                ze,
                Be,
                j,
                Ve,
              ],
            })),
            (t[73] = ke),
            (t[74] = A),
            (t[75] = M))
          : (M = t[75]);
        let He = `${a}-filter2_di_11102_3513`,
          Ue,
          We,
          Ge,
          Ke,
          qe,
          Je,
          Ye,
          Xe,
          Ze,
          Qe,
          $e,
          et,
          N,
          tt;
        t[76] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ue = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (We = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ge = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (Ke = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (qe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (Je = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`,
            })),
            (Ye = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3513`,
            })),
            (Xe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3513`,
              result: `shape`,
            })),
            (Ze = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Qe = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            ($e = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (et = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (N = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0`,
            })),
            (tt = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3513`,
            })),
            (t[76] = Ue),
            (t[77] = We),
            (t[78] = Ge),
            (t[79] = Ke),
            (t[80] = qe),
            (t[81] = Je),
            (t[82] = Ye),
            (t[83] = Xe),
            (t[84] = Ze),
            (t[85] = Qe),
            (t[86] = $e),
            (t[87] = et),
            (t[88] = N),
            (t[89] = tt))
          : ((Ue = t[76]),
            (We = t[77]),
            (Ge = t[78]),
            (Ke = t[79]),
            (qe = t[80]),
            (Je = t[81]),
            (Ye = t[82]),
            (Xe = t[83]),
            (Ze = t[84]),
            (Qe = t[85]),
            ($e = t[86]),
            (et = t[87]),
            (N = t[88]),
            (tt = t[89]));
        let P;
        t[90] === He
          ? (P = t[91])
          : ((P = (0, i.jsxs)(`filter`, {
              id: He,
              x: `4.78955`,
              y: `18.6731`,
              width: `46.8667`,
              height: `8.51227`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, N, tt],
            })),
            (t[90] = He),
            (t[91] = P));
        let nt = `${a}-filter3_dii_11102_3513`,
          rt,
          it,
          at,
          ot,
          st,
          ct,
          lt,
          ut,
          dt,
          ft,
          pt,
          mt,
          F,
          ht,
          gt,
          _t,
          vt,
          yt,
          bt,
          xt;
        t[92] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ot = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (st = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ct = (0, i.jsx)(`feOffset`, { dx: `0.5`, dy: `0.5` })),
            (lt = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ut = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (dt = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.0238199 0 0 0 0 0.159216 0 0 0 0 0.28356 0 0 0 0.25 0`,
            })),
            (ft = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3513`,
            })),
            (pt = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3513`,
              result: `shape`,
            })),
            (mt = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (F = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (ht = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (gt = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (_t = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
            })),
            (vt = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3513`,
            })),
            (yt = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (bt = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (xt = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (rt = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (it = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0`,
            })),
            (at = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect2_innerShadow_11102_3513`,
              result: `effect3_innerShadow_11102_3513`,
            })),
            (t[92] = rt),
            (t[93] = it),
            (t[94] = at),
            (t[95] = ot),
            (t[96] = st),
            (t[97] = ct),
            (t[98] = lt),
            (t[99] = ut),
            (t[100] = dt),
            (t[101] = ft),
            (t[102] = pt),
            (t[103] = mt),
            (t[104] = F),
            (t[105] = ht),
            (t[106] = gt),
            (t[107] = _t),
            (t[108] = vt),
            (t[109] = yt),
            (t[110] = bt),
            (t[111] = xt))
          : ((rt = t[92]),
            (it = t[93]),
            (at = t[94]),
            (ot = t[95]),
            (st = t[96]),
            (ct = t[97]),
            (lt = t[98]),
            (ut = t[99]),
            (dt = t[100]),
            (ft = t[101]),
            (pt = t[102]),
            (mt = t[103]),
            (F = t[104]),
            (ht = t[105]),
            (gt = t[106]),
            (_t = t[107]),
            (vt = t[108]),
            (yt = t[109]),
            (bt = t[110]),
            (xt = t[111]));
        let I;
        t[112] === nt
          ? (I = t[113])
          : ((I = (0, i.jsxs)(`filter`, {
              id: nt,
              x: `15.3363`,
              y: `5.13623`,
              width: `6.51233`,
              height: `11.5245`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                ot,
                st,
                ct,
                lt,
                ut,
                dt,
                ft,
                pt,
                mt,
                F,
                ht,
                gt,
                _t,
                vt,
                yt,
                bt,
                xt,
                rt,
                it,
                at,
              ],
            })),
            (t[112] = nt),
            (t[113] = I));
        let St = `${a}-filter4_dii_11102_3513`,
          Ct,
          wt,
          Tt,
          Et,
          Dt,
          Ot,
          L,
          kt,
          At,
          jt,
          R,
          Mt,
          z,
          B,
          V,
          Nt,
          H,
          U,
          W,
          Pt;
        t[114] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ct = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (wt = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Tt = (0, i.jsx)(`feOffset`, { dx: `0.5`, dy: `0.5` })),
            (Et = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Dt = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (Ot = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.0238199 0 0 0 0 0.159216 0 0 0 0 0.28356 0 0 0 0.25 0`,
            })),
            (L = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3513`,
            })),
            (kt = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3513`,
              result: `shape`,
            })),
            (At = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (jt = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (R = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Mt = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (z = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
            })),
            (B = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3513`,
            })),
            (V = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Nt = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (H = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (U = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (W = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0`,
            })),
            (Pt = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect2_innerShadow_11102_3513`,
              result: `effect3_innerShadow_11102_3513`,
            })),
            (t[114] = Ct),
            (t[115] = wt),
            (t[116] = Tt),
            (t[117] = Et),
            (t[118] = Dt),
            (t[119] = Ot),
            (t[120] = L),
            (t[121] = kt),
            (t[122] = At),
            (t[123] = jt),
            (t[124] = R),
            (t[125] = Mt),
            (t[126] = z),
            (t[127] = B),
            (t[128] = V),
            (t[129] = Nt),
            (t[130] = H),
            (t[131] = U),
            (t[132] = W),
            (t[133] = Pt))
          : ((Ct = t[114]),
            (wt = t[115]),
            (Tt = t[116]),
            (Et = t[117]),
            (Dt = t[118]),
            (Ot = t[119]),
            (L = t[120]),
            (kt = t[121]),
            (At = t[122]),
            (jt = t[123]),
            (R = t[124]),
            (Mt = t[125]),
            (z = t[126]),
            (B = t[127]),
            (V = t[128]),
            (Nt = t[129]),
            (H = t[130]),
            (U = t[131]),
            (W = t[132]),
            (Pt = t[133]));
        let G;
        t[134] === St
          ? (G = t[135])
          : ((G = (0, i.jsxs)(`filter`, {
              id: St,
              x: `35.5972`,
              y: `5.13623`,
              width: `6.51233`,
              height: `11.5245`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                Ct,
                wt,
                Tt,
                Et,
                Dt,
                Ot,
                L,
                kt,
                At,
                jt,
                R,
                Mt,
                z,
                B,
                V,
                Nt,
                H,
                U,
                W,
                Pt,
              ],
            })),
            (t[134] = St),
            (t[135] = G));
        let Ft = `${a}-paint0_linear_11102_3513`,
          K,
          It;
        t[136] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((K = (0, i.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (It = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#E7E6E9` })),
            (t[136] = K),
            (t[137] = It))
          : ((K = t[136]), (It = t[137]));
        let q;
        t[138] === Ft
          ? (q = t[139])
          : ((q = (0, i.jsxs)(`linearGradient`, {
              id: Ft,
              x1: `28.2229`,
              y1: `21.2187`,
              x2: `28.2229`,
              y2: `48.1907`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, It],
            })),
            (t[138] = Ft),
            (t[139] = q));
        let Lt = `${a}-paint1_linear_11102_3513`,
          J;
        t[140] === s.color0
          ? (J = t[141])
          : ((J = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[140] = s.color0),
            (t[141] = J));
        let Y;
        t[142] === s.color1
          ? (Y = t[143])
          : ((Y = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[142] = s.color1),
            (t[143] = Y));
        let X;
        t[144] !== Lt || t[145] !== J || t[146] !== Y
          ? ((X = (0, i.jsxs)(`linearGradient`, {
              id: Lt,
              x1: `28.2229`,
              y1: `8.39233`,
              x2: `28.2229`,
              y2: `21.4829`,
              gradientUnits: `userSpaceOnUse`,
              children: [J, Y],
            })),
            (t[144] = Lt),
            (t[145] = J),
            (t[146] = Y),
            (t[147] = X))
          : (X = t[147]);
        let Rt = `${a}-paint2_linear_11102_3513`,
          Z;
        t[148] === s.color2
          ? (Z = t[149])
          : ((Z = (0, i.jsx)(`stop`, { stopColor: s.color2 })),
            (t[148] = s.color2),
            (t[149] = Z));
        let Q;
        t[150] === s.color3
          ? (Q = t[151])
          : ((Q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color3 })),
            (t[150] = s.color3),
            (t[151] = Q));
        let $;
        t[152] !== Rt || t[153] !== Z || t[154] !== Q
          ? (($ = (0, i.jsxs)(`linearGradient`, {
              id: Rt,
              x1: `28.2229`,
              y1: `19.6731`,
              x2: `28.2229`,
              y2: `24.0366`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (t[152] = Rt),
            (t[153] = Z),
            (t[154] = Q),
            (t[155] = $))
          : ($ = t[155]);
        let zt = `${a}-paint3_linear_11102_3513`,
          Bt,
          Vt;
        t[156] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Bt = (0, i.jsx)(`stop`, { stopColor: `#4D4D4D` })),
            (Vt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#434343` })),
            (t[156] = Bt),
            (t[157] = Vt))
          : ((Bt = t[156]), (Vt = t[157]));
        let Ht;
        t[158] === zt
          ? (Ht = t[159])
          : ((Ht = (0, i.jsxs)(`linearGradient`, {
              id: zt,
              x1: `18.0924`,
              y1: `6.13623`,
              x2: `18.0924`,
              y2: `15.1608`,
              gradientUnits: `userSpaceOnUse`,
              children: [Bt, Vt],
            })),
            (t[158] = zt),
            (t[159] = Ht));
        let Ut = `${a}-paint4_linear_11102_3513`,
          Wt,
          Gt;
        t[160] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Wt = (0, i.jsx)(`stop`, { stopColor: `#4D4D4D` })),
            (Gt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#434343` })),
            (t[160] = Wt),
            (t[161] = Gt))
          : ((Wt = t[160]), (Gt = t[161]));
        let Kt;
        t[162] === Ut
          ? (Kt = t[163])
          : ((Kt = (0, i.jsxs)(`linearGradient`, {
              id: Ut,
              x1: `38.3533`,
              y1: `6.13623`,
              x2: `38.3533`,
              y2: `15.1608`,
              gradientUnits: `userSpaceOnUse`,
              children: [Wt, Gt],
            })),
            (t[162] = Ut),
            (t[163] = Kt));
        let qt = `${a}-paint5_linear_11102_3513`,
          Jt,
          Yt;
        t[164] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Jt = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Yt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[164] = Jt),
            (t[165] = Yt))
          : ((Jt = t[164]), (Yt = t[165]));
        let Xt;
        t[166] === qt
          ? (Xt = t[167])
          : ((Xt = (0, i.jsxs)(`linearGradient`, {
              id: qt,
              x1: `22.6125`,
              y1: `30.0796`,
              x2: `22.6125`,
              y2: `41.0796`,
              gradientUnits: `userSpaceOnUse`,
              children: [Jt, Yt],
            })),
            (t[166] = qt),
            (t[167] = Xt));
        let Zt = `${a}-paint6_linear_11102_3513`,
          Qt,
          $t;
        t[168] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Qt = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            ($t = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[168] = Qt),
            (t[169] = $t))
          : ((Qt = t[168]), ($t = t[169]));
        let en;
        t[170] === Zt
          ? (en = t[171])
          : ((en = (0, i.jsxs)(`linearGradient`, {
              id: Zt,
              x1: `33.8333`,
              y1: `30.0796`,
              x2: `33.8333`,
              y2: `41.0796`,
              gradientUnits: `userSpaceOnUse`,
              children: [Qt, $t],
            })),
            (t[170] = Zt),
            (t[171] = en));
        let tn;
        t[172] !== I ||
        t[173] !== G ||
        t[174] !== q ||
        t[175] !== X ||
        t[176] !== $ ||
        t[177] !== Ht ||
        t[178] !== Kt ||
        t[179] !== Xt ||
        t[180] !== en ||
        t[181] !== C ||
        t[182] !== M ||
        t[183] !== P
          ? ((tn = (0, i.jsxs)(`defs`, {
              children: [C, M, P, I, G, q, X, $, Ht, Kt, Xt, en],
            })),
            (t[172] = I),
            (t[173] = G),
            (t[174] = q),
            (t[175] = X),
            (t[176] = $),
            (t[177] = Ht),
            (t[178] = Kt),
            (t[179] = Xt),
            (t[180] = en),
            (t[181] = C),
            (t[182] = M),
            (t[183] = P),
            (t[184] = tn))
          : (tn = t[184]);
        let nn;
        return (
          t[185] !== r ||
          t[186] !== p ||
          t[187] !== tn ||
          t[188] !== h ||
          t[189] !== _ ||
          t[190] !== v ||
          t[191] !== y ||
          t[192] !== l ||
          t[193] !== d
            ? ((nn = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [l, d, p, h, _, v, y, he, ge, tn],
              })),
              (t[185] = r),
              (t[186] = p),
              (t[187] = tn),
              (t[188] = h),
              (t[189] = _),
              (t[190] = v),
              (t[191] = y),
              (t[192] = l),
              (t[193] = d),
              (t[194] = nn))
            : (nn = t[194]),
          nn
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(176),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          re = `url(#${a}-filter0_ii_14853_20927)`,
          ie = `url(#${a}-paint0_linear_14853_20927)`,
          c;
        t[5] === ie
          ? (c = t[6])
          : ((c = (0, i.jsx)(`path`, {
              d: `M5.64792 17.5011H14.5113C16.4049 17.5011 17.7344 16.1716 17.7344 14.278V6.22037C17.7344 4.32683 16.4049 2.99731 14.5113 2.99731H5.64792C3.75438 2.99731 2.42487 4.32683 2.42487 6.22037V14.278C2.42487 16.1716 3.75438 17.5011 5.64792 17.5011Z`,
              fill: ie,
            })),
            (t[5] = ie),
            (t[6] = c));
        let l;
        t[7] !== re || t[8] !== c
          ? ((l = (0, i.jsx)(`g`, { filter: re, children: c })),
            (t[7] = re),
            (t[8] = c),
            (t[9] = l))
          : (l = t[9]);
        let ae = `url(#${a}-filter1_dii_14853_20927)`,
          oe = `url(#${a}-paint1_linear_14853_20927)`,
          u;
        t[10] === oe
          ? (u = t[11])
          : ((u = (0, i.jsx)(`path`, {
              d: `M14.5113 2.99731C16.4048 2.99731 17.7343 4.32698 17.7344 6.22037V7.8319H2.42487V6.22037C2.425 4.32705 3.75458 2.99741 5.64792 2.99731H14.5113Z`,
              fill: oe,
            })),
            (t[10] = oe),
            (t[11] = u));
        let d;
        t[12] !== ae || t[13] !== u
          ? ((d = (0, i.jsx)(`g`, { filter: ae, children: u })),
            (t[12] = ae),
            (t[13] = u),
            (t[14] = d))
          : (d = t[14]);
        let se = `url(#${a}-filter2_di_14853_20927)`,
          ce = `url(#${a}-paint2_linear_14853_20927)`,
          f;
        t[15] === ce
          ? (f = t[16])
          : ((f = (0, i.jsx)(`path`, {
              d: `M17.7344 7.02612V8.63765H2.42487V7.02612H17.7344Z`,
              fill: ce,
            })),
            (t[15] = ce),
            (t[16] = f));
        let p;
        t[17] !== se || t[18] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: se, children: f })),
            (t[17] = se),
            (t[18] = f),
            (t[19] = p))
          : (p = t[19]);
        let le = `url(#${a}-filter3_ii_14853_20927)`,
          ue = `url(#${a}-paint3_linear_14853_20927)`,
          m;
        t[20] === ue
          ? (m = t[21])
          : ((m = (0, i.jsx)(`path`, {
              d: `M7.26735 2.99717V4.6087C7.26735 5.05187 6.90476 5.41446 6.46159 5.41446C6.01842 5.41446 5.65582 5.05187 5.65582 4.6087V2.99717C5.65582 2.554 6.01842 2.19141 6.46159 2.19141C6.90476 2.19141 7.26735 2.554 7.26735 2.99717Z`,
              fill: ue,
            })),
            (t[20] = ue),
            (t[21] = m));
        let h;
        t[22] !== le || t[23] !== m
          ? ((h = (0, i.jsx)(`g`, { filter: le, children: m })),
            (t[22] = le),
            (t[23] = m),
            (t[24] = h))
          : (h = t[24]);
        let de = `url(#${a}-filter4_ii_14853_20927)`,
          fe = `url(#${a}-paint4_linear_14853_20927)`,
          g;
        t[25] === fe
          ? (g = t[26])
          : ((g = (0, i.jsx)(`path`, {
              d: `M14.5034 2.99717V4.6087C14.5034 5.05187 14.1408 5.41446 13.6976 5.41446C13.2544 5.41446 12.8918 5.05187 12.8918 4.6087V2.99717C12.8918 2.554 13.2544 2.19141 13.6976 2.19141C14.1408 2.19141 14.5034 2.554 14.5034 2.99717Z`,
              fill: fe,
            })),
            (t[25] = fe),
            (t[26] = g));
        let _;
        t[27] !== de || t[28] !== g
          ? ((_ = (0, i.jsx)(`g`, { filter: de, children: g })),
            (t[27] = de),
            (t[28] = g),
            (t[29] = _))
          : (_ = t[29]);
        let pe = `url(#${a}-eye-gradient)`,
          v;
        t[30] === pe
          ? (v = t[31])
          : ((v = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.55469 11.6076C6.55469 10.8514 7.11428 10.25 7.87056 10.25C8.62683 10.25 9.18643 10.8514 9.18643 11.6076V13.2786C9.18643 14.0349 8.62683 14.6362 7.87056 14.6362C7.11428 14.6362 6.55469 14.0349 6.55469 13.2786V11.6076Z`,
              fill: pe,
            })),
            (t[30] = pe),
            (t[31] = v));
        let me = `url(#${a}-eye-gradient)`,
          y;
        t[32] === me
          ? (y = t[33])
          : ((y = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.9707 11.6076C10.9707 10.8514 11.5303 10.25 12.2866 10.25C13.0428 10.25 13.6024 10.8514 13.6024 11.6076V13.2786C13.6024 14.0349 13.0428 14.6362 12.2866 14.6362C11.5303 14.6362 10.9707 14.0349 10.9707 13.2786V11.6076Z`,
              fill: me,
            })),
            (t[32] = me),
            (t[33] = y));
        let he = `${a}-filter0_ii_14853_20927`,
          ge,
          _e,
          ve,
          ye,
          be,
          xe,
          Se,
          Ce,
          we,
          Te,
          Ee,
          De,
          b,
          x;
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ge = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (_e = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ve = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ye = (0, i.jsx)(`feOffset`, {})),
            (be = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (xe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Se = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (Ce = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20927`,
            })),
            (we = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Te = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (Ee = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (De = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (b = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.3 0`,
            })),
            (x = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20927`,
              result: `effect2_innerShadow_14853_20927`,
            })),
            (t[34] = ge),
            (t[35] = _e),
            (t[36] = ve),
            (t[37] = ye),
            (t[38] = be),
            (t[39] = xe),
            (t[40] = Se),
            (t[41] = Ce),
            (t[42] = we),
            (t[43] = Te),
            (t[44] = Ee),
            (t[45] = De),
            (t[46] = b),
            (t[47] = x))
          : ((ge = t[34]),
            (_e = t[35]),
            (ve = t[36]),
            (ye = t[37]),
            (be = t[38]),
            (xe = t[39]),
            (Se = t[40]),
            (Ce = t[41]),
            (we = t[42]),
            (Te = t[43]),
            (Ee = t[44]),
            (De = t[45]),
            (b = t[46]),
            (x = t[47]));
        let S;
        t[48] === he
          ? (S = t[49])
          : ((S = (0, i.jsxs)(`filter`, {
              id: he,
              x: `2.42487`,
              y: `2.49731`,
              width: `15.3095`,
              height: `15.0037`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, b, x],
            })),
            (t[48] = he),
            (t[49] = S));
        let Oe = `${a}-filter1_dii_14853_20927`,
          C,
          ke,
          w,
          T,
          E,
          D,
          O,
          Ae,
          je,
          Me,
          Ne,
          Pe;
        t[50] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((C = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ke = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (w = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (T = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (E = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (D = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`,
            })),
            (O = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20927`,
            })),
            (Ae = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20927`,
              result: `shape`,
            })),
            (je = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Me = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (Ne = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Pe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[50] = C),
            (t[51] = ke),
            (t[52] = w),
            (t[53] = T),
            (t[54] = E),
            (t[55] = D),
            (t[56] = O),
            (t[57] = Ae),
            (t[58] = je),
            (t[59] = Me),
            (t[60] = Ne),
            (t[61] = Pe))
          : ((C = t[50]),
            (ke = t[51]),
            (w = t[52]),
            (T = t[53]),
            (E = t[54]),
            (D = t[55]),
            (O = t[56]),
            (Ae = t[57]),
            (je = t[58]),
            (Me = t[59]),
            (Ne = t[60]),
            (Pe = t[61]));
        let k;
        t[62] === s.matrix0
          ? (k = t[63])
          : ((k = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[62] = s.matrix0),
            (t[63] = k));
        let Fe, A, Ie, Le, Re, ze, Be;
        t[64] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Fe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20927`,
            })),
            (A = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ie = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (Le = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Re = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ze = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0`,
            })),
            (Be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_20927`,
              result: `effect3_innerShadow_14853_20927`,
            })),
            (t[64] = Fe),
            (t[65] = A),
            (t[66] = Ie),
            (t[67] = Le),
            (t[68] = Re),
            (t[69] = ze),
            (t[70] = Be))
          : ((Fe = t[64]),
            (A = t[65]),
            (Ie = t[66]),
            (Le = t[67]),
            (Re = t[68]),
            (ze = t[69]),
            (Be = t[70]));
        let j;
        t[71] !== Oe || t[72] !== k
          ? ((j = (0, i.jsxs)(`filter`, {
              id: Oe,
              x: `1.42487`,
              y: `2.49731`,
              width: `17.3095`,
              height: `6.83447`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                C,
                ke,
                w,
                T,
                E,
                D,
                O,
                Ae,
                je,
                Me,
                Ne,
                Pe,
                k,
                Fe,
                A,
                Ie,
                Le,
                Re,
                ze,
                Be,
              ],
            })),
            (t[71] = Oe),
            (t[72] = k),
            (t[73] = j))
          : (j = t[73]);
        let Ve = `${a}-filter2_di_14853_20927`,
          M,
          He,
          Ue,
          We,
          Ge,
          Ke,
          qe,
          Je,
          Ye,
          Xe,
          Ze,
          Qe,
          $e,
          et;
        t[74] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((M = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (He = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ue = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (We = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ge = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (Ke = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`,
            })),
            (qe = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20927`,
            })),
            (Je = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20927`,
              result: `shape`,
            })),
            (Ye = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Xe = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (Ze = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Qe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            ($e = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0`,
            })),
            (et = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20927`,
            })),
            (t[74] = M),
            (t[75] = He),
            (t[76] = Ue),
            (t[77] = We),
            (t[78] = Ge),
            (t[79] = Ke),
            (t[80] = qe),
            (t[81] = Je),
            (t[82] = Ye),
            (t[83] = Xe),
            (t[84] = Ze),
            (t[85] = Qe),
            (t[86] = $e),
            (t[87] = et))
          : ((M = t[74]),
            (He = t[75]),
            (Ue = t[76]),
            (We = t[77]),
            (Ge = t[78]),
            (Ke = t[79]),
            (qe = t[80]),
            (Je = t[81]),
            (Ye = t[82]),
            (Xe = t[83]),
            (Ze = t[84]),
            (Qe = t[85]),
            ($e = t[86]),
            (et = t[87]));
        let N;
        t[88] === Ve
          ? (N = t[89])
          : ((N = (0, i.jsxs)(`filter`, {
              id: Ve,
              x: `1.42487`,
              y: `6.52612`,
              width: `17.3095`,
              height: `3.61157`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [M, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et],
            })),
            (t[88] = Ve),
            (t[89] = N));
        let tt = `${a}-filter3_ii_14853_20927`,
          P,
          nt,
          rt,
          it,
          at,
          ot,
          st,
          ct,
          lt,
          ut,
          dt,
          ft,
          pt,
          mt;
        t[90] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((P = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (nt = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (rt = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (it = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (at = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ot = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (st = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
            })),
            (ct = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20927`,
            })),
            (lt = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ut = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (dt = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ft = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (pt = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0`,
            })),
            (mt = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20927`,
              result: `effect2_innerShadow_14853_20927`,
            })),
            (t[90] = P),
            (t[91] = nt),
            (t[92] = rt),
            (t[93] = it),
            (t[94] = at),
            (t[95] = ot),
            (t[96] = st),
            (t[97] = ct),
            (t[98] = lt),
            (t[99] = ut),
            (t[100] = dt),
            (t[101] = ft),
            (t[102] = pt),
            (t[103] = mt))
          : ((P = t[90]),
            (nt = t[91]),
            (rt = t[92]),
            (it = t[93]),
            (at = t[94]),
            (ot = t[95]),
            (st = t[96]),
            (ct = t[97]),
            (lt = t[98]),
            (ut = t[99]),
            (dt = t[100]),
            (ft = t[101]),
            (pt = t[102]),
            (mt = t[103]));
        let F;
        t[104] === tt
          ? (F = t[105])
          : ((F = (0, i.jsxs)(`filter`, {
              id: tt,
              x: `5.65582`,
              y: `1.69141`,
              width: `1.61151`,
              height: `4.22314`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [P, nt, rt, it, at, ot, st, ct, lt, ut, dt, ft, pt, mt],
            })),
            (t[104] = tt),
            (t[105] = F));
        let ht = `${a}-filter4_ii_14853_20927`,
          gt,
          _t,
          vt,
          yt,
          bt,
          xt,
          I,
          St,
          Ct,
          wt,
          Tt,
          Et,
          Dt,
          Ot;
        t[106] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Et = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Dt = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ot = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (gt = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (_t = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (vt = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (yt = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
            })),
            (bt = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20927`,
            })),
            (xt = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (I = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (St = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ct = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (wt = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0`,
            })),
            (Tt = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20927`,
              result: `effect2_innerShadow_14853_20927`,
            })),
            (t[106] = gt),
            (t[107] = _t),
            (t[108] = vt),
            (t[109] = yt),
            (t[110] = bt),
            (t[111] = xt),
            (t[112] = I),
            (t[113] = St),
            (t[114] = Ct),
            (t[115] = wt),
            (t[116] = Tt),
            (t[117] = Et),
            (t[118] = Dt),
            (t[119] = Ot))
          : ((gt = t[106]),
            (_t = t[107]),
            (vt = t[108]),
            (yt = t[109]),
            (bt = t[110]),
            (xt = t[111]),
            (I = t[112]),
            (St = t[113]),
            (Ct = t[114]),
            (wt = t[115]),
            (Tt = t[116]),
            (Et = t[117]),
            (Dt = t[118]),
            (Ot = t[119]));
        let L;
        t[120] === ht
          ? (L = t[121])
          : ((L = (0, i.jsxs)(`filter`, {
              id: ht,
              x: `12.8918`,
              y: `1.69141`,
              width: `1.61151`,
              height: `4.22314`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Et, Dt, Ot, gt, _t, vt, yt, bt, xt, I, St, Ct, wt, Tt],
            })),
            (t[120] = ht),
            (t[121] = L));
        let kt = `${a}-paint0_linear_14853_20927`,
          At,
          jt;
        t[122] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((At = (0, i.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (jt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#E7E6E9` })),
            (t[122] = At),
            (t[123] = jt))
          : ((At = t[122]), (jt = t[123]));
        let R;
        t[124] === kt
          ? (R = t[125])
          : ((R = (0, i.jsxs)(`linearGradient`, {
              id: kt,
              x1: `10.0796`,
              y1: `7.57816`,
              x2: `10.0796`,
              y2: `17.211`,
              gradientUnits: `userSpaceOnUse`,
              children: [At, jt],
            })),
            (t[124] = kt),
            (t[125] = R));
        let Mt = `${a}-paint1_linear_14853_20927`,
          z;
        t[126] === s.color0
          ? (z = t[127])
          : ((z = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[126] = s.color0),
            (t[127] = z));
        let B;
        t[128] === s.color1
          ? (B = t[129])
          : ((B = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[128] = s.color1),
            (t[129] = B));
        let V;
        t[130] !== Mt || t[131] !== z || t[132] !== B
          ? ((V = (0, i.jsxs)(`linearGradient`, {
              id: Mt,
              x1: `10.0796`,
              y1: `2.99731`,
              x2: `10.0796`,
              y2: `7.67252`,
              gradientUnits: `userSpaceOnUse`,
              children: [z, B],
            })),
            (t[130] = Mt),
            (t[131] = z),
            (t[132] = B),
            (t[133] = V))
          : (V = t[133]);
        let Nt = `${a}-paint2_linear_14853_20927`,
          H;
        t[134] === s.color2
          ? (H = t[135])
          : ((H = (0, i.jsx)(`stop`, { stopColor: s.color2 })),
            (t[134] = s.color2),
            (t[135] = H));
        let U;
        t[136] === s.color3
          ? (U = t[137])
          : ((U = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color3 })),
            (t[136] = s.color3),
            (t[137] = U));
        let W;
        t[138] !== Nt || t[139] !== H || t[140] !== U
          ? ((W = (0, i.jsxs)(`linearGradient`, {
              id: Nt,
              x1: `10.0796`,
              y1: `7.02612`,
              x2: `10.0796`,
              y2: `8.58452`,
              gradientUnits: `userSpaceOnUse`,
              children: [H, U],
            })),
            (t[138] = Nt),
            (t[139] = H),
            (t[140] = U),
            (t[141] = W))
          : (W = t[141]);
        let Pt = `${a}-paint3_linear_14853_20927`,
          G,
          Ft;
        t[142] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((G = (0, i.jsx)(`stop`, { stopColor: `#4D4D4D` })),
            (Ft = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#434343` })),
            (t[142] = G),
            (t[143] = Ft))
          : ((G = t[142]), (Ft = t[143]));
        let K;
        t[144] === Pt
          ? (K = t[145])
          : ((K = (0, i.jsxs)(`linearGradient`, {
              id: Pt,
              x1: `6.46159`,
              y1: `2.19141`,
              x2: `6.46159`,
              y2: `5.41446`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, Ft],
            })),
            (t[144] = Pt),
            (t[145] = K));
        let It = `${a}-paint4_linear_14853_20927`,
          q,
          Lt;
        t[146] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((q = (0, i.jsx)(`stop`, { stopColor: `#4D4D4D` })),
            (Lt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#434343` })),
            (t[146] = q),
            (t[147] = Lt))
          : ((q = t[146]), (Lt = t[147]));
        let J;
        t[148] === It
          ? (J = t[149])
          : ((J = (0, i.jsxs)(`linearGradient`, {
              id: It,
              x1: `13.6976`,
              y1: `2.19141`,
              x2: `13.6976`,
              y2: `5.41446`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, Lt],
            })),
            (t[148] = It),
            (t[149] = J));
        let Y = `${a}-eye-gradient`,
          X,
          Rt;
        t[150] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Rt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[150] = X),
            (t[151] = Rt))
          : ((X = t[150]), (Rt = t[151]));
        let Z;
        t[152] === Y
          ? (Z = t[153])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: Y,
              x1: `0`,
              y1: `10.25`,
              x2: `0`,
              y2: `14.6362`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, Rt],
            })),
            (t[152] = Y),
            (t[153] = Z));
        let Q;
        t[154] !== L ||
        t[155] !== R ||
        t[156] !== V ||
        t[157] !== W ||
        t[158] !== K ||
        t[159] !== J ||
        t[160] !== Z ||
        t[161] !== S ||
        t[162] !== j ||
        t[163] !== N ||
        t[164] !== F
          ? ((Q = (0, i.jsxs)(`defs`, {
              children: [S, j, N, F, L, R, V, W, K, J, Z],
            })),
            (t[154] = L),
            (t[155] = R),
            (t[156] = V),
            (t[157] = W),
            (t[158] = K),
            (t[159] = J),
            (t[160] = Z),
            (t[161] = S),
            (t[162] = j),
            (t[163] = N),
            (t[164] = F),
            (t[165] = Q))
          : (Q = t[165]);
        let $;
        return (
          t[166] !== r ||
          t[167] !== p ||
          t[168] !== Q ||
          t[169] !== h ||
          t[170] !== _ ||
          t[171] !== v ||
          t[172] !== y ||
          t[173] !== l ||
          t[174] !== d
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [l, d, p, h, _, v, y, Q],
              })),
              (t[166] = r),
              (t[167] = p),
              (t[168] = Q),
              (t[169] = h),
              (t[170] = _),
              (t[171] = v),
              (t[172] = y),
              (t[173] = l),
              (t[174] = d),
              (t[175] = $))
            : ($ = t[175]),
          $
        );
      }));
  }))();
}
export { s as n, re as r, o as t };
//# sourceMappingURL=Dailee-b582c3529edf.js.map
