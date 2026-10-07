import { n as ee } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as e, eln as t, sfn as n } from "./app-shared-122c56612a72.js";
var te, ne, r, i, re, a, o;
function s() {
  return (s = ee(() => {
    ((te = n()),
      (ne = e()),
      (r = t()),
      (i = {
        default: {
          color0: `#FFE742`,
          color1: `#FFE236`,
          color2: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.824872 0 0 0 0 0.181378 0 0 0 1 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.816968 0 0 0 0 0.196251 0 0 0 1 0`,
        },
      }),
      (re = (ee) => i[ee ?? `default`] ?? i.default),
      (a = (ee) => {
        let e = (0, te.c)(142),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          s = `url(#${i}-filter0_iii_11102_3529)`,
          ie = `url(#${i}-paint0_linear_11102_3529)`,
          c;
        e[5] === ie
          ? (c = e[6])
          : ((c = (0, r.jsx)(`path`, {
              d: `M27.5648 5.95337C37.2912 5.95337 44.1295 12.8875 44.1295 22.046C44.1294 30.9198 37.2208 34.2331 37.2199 38.9893V40.4806C37.2199 40.6049 37.2171 40.7286 37.2137 40.8508H17.9158C17.9125 40.7286 17.9096 40.6049 17.9096 40.4806V38.9893C17.9088 34.2331 11.0001 30.9198 11 22.046C11 12.8875 17.8383 5.95338 27.5648 5.95337Z`,
              fill: ie,
            })),
            (e[5] = ie),
            (e[6] = c));
        let l;
        e[7] !== s || e[8] !== c
          ? ((l = (0, r.jsx)(`g`, { filter: s, children: c })),
            (e[7] = s),
            (e[8] = c),
            (e[9] = l))
          : (l = e[9]);
        let ae = `url(#${i}-filter1_iii_11102_3529)`,
          oe = `url(#${i}-paint1_linear_11102_3529)`,
          u;
        e[10] === oe
          ? (u = e[11])
          : ((u = (0, r.jsx)(`path`, {
              d: `M37.651 40.8508C37.5467 46.5051 33.8551 50.0463 28 50.0463C22.1448 50.0463 18.4533 46.5051 18.349 40.8508H37.651Z`,
              fill: oe,
            })),
            (e[10] = oe),
            (e[11] = u));
        let d;
        e[12] !== ae || e[13] !== u
          ? ((d = (0, r.jsx)(`g`, { filter: ae, children: u })),
            (e[12] = ae),
            (e[13] = u),
            (e[14] = d))
          : (d = e[14]);
        let se = `url(#${i}-filter2_iii_11102_3529)`,
          ce = `url(#${i}-paint2_linear_11102_3529)`,
          f;
        e[15] === ce
          ? (f = e[16])
          : ((f = (0, r.jsx)(`path`, {
              d: `M37.656 38.9893V40.4807C37.656 40.6049 37.6553 40.7287 37.6519 40.8509C37.6381 41.5952 37.56 42.3025 37.4252 42.9704H18.5766C18.4418 42.3025 18.3636 41.5952 18.3499 40.8509C18.3465 40.7287 18.3457 40.6049 18.3457 40.4807V38.9893C18.3457 38.907 18.3373 38.8254 18.3333 38.7439H37.6685C37.6644 38.8254 37.656 38.907 37.656 38.9893Z`,
              fill: ce,
            })),
            (e[15] = ce),
            (e[16] = f));
        let p;
        e[17] !== se || e[18] !== f
          ? ((p = (0, r.jsx)(`g`, { filter: se, children: f })),
            (e[17] = se),
            (e[18] = f),
            (e[19] = p))
          : (p = e[19]);
        let le = `url(#${i}-paint3_linear_11102_3529)`,
          m;
        e[20] === le
          ? (m = e[21])
          : ((m = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 20.9048C19 19.075 20.568 17.5 22.3896 17.5C24.2112 17.5 25.7792 19.075 25.7792 20.9048V25.0952C25.7792 26.925 24.2112 28.5 22.3896 28.5C20.568 28.5 19 26.925 19 25.0952V20.9048Z`,
              fill: le,
            })),
            (e[20] = le),
            (e[21] = m));
        let ue = `url(#${i}-paint4_linear_11102_3529)`,
          h;
        e[22] === ue
          ? (h = e[23])
          : ((h = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 20.9048C30.2208 19.075 31.7889 17.5 33.6104 17.5C35.432 17.5 37.0001 19.075 37.0001 20.9048V25.0952C37.0001 26.925 35.432 28.5 33.6104 28.5C31.7889 28.5 30.2208 26.925 30.2208 25.0952V20.9048Z`,
              fill: ue,
            })),
            (e[22] = ue),
            (e[23] = h));
        let de, fe;
        e[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((de = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `20.9098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (fe = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `20.9098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (e[24] = de),
            (e[25] = fe))
          : ((de = e[24]), (fe = e[25]));
        let pe = `${i}-filter0_iii_11102_3529`,
          me,
          he,
          ge,
          _e,
          g,
          ve;
        e[26] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((me = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (he = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ge = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (_e = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (g = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ve = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[26] = me),
            (e[27] = he),
            (e[28] = ge),
            (e[29] = _e),
            (e[30] = g),
            (e[31] = ve))
          : ((me = e[26]),
            (he = e[27]),
            (ge = e[28]),
            (_e = e[29]),
            (g = e[30]),
            (ve = e[31]));
        let _;
        e[32] === o.matrix0
          ? (_ = e[33])
          : ((_ = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[32] = o.matrix0),
            (e[33] = _));
        let ye, be, xe, v, y;
        e[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ye = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3529`,
            })),
            (be = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (xe = (0, r.jsx)(`feOffset`, { dy: `-1` })),
            (v = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
            (y = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[34] = ye),
            (e[35] = be),
            (e[36] = xe),
            (e[37] = v),
            (e[38] = y))
          : ((ye = e[34]),
            (be = e[35]),
            (xe = e[36]),
            (v = e[37]),
            (y = e[38]));
        let b;
        e[39] === o.matrix1
          ? (b = e[40])
          : ((b = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[39] = o.matrix1),
            (e[40] = b));
        let x, S, C, w, T;
        e[41] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3529`,
              result: `effect2_innerShadow_11102_3529`,
            })),
            (S = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (C = (0, r.jsx)(`feOffset`, { dy: `-1` })),
            (w = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (T = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[41] = x),
            (e[42] = S),
            (e[43] = C),
            (e[44] = w),
            (e[45] = T))
          : ((x = e[41]), (S = e[42]), (C = e[43]), (w = e[44]), (T = e[45]));
        let E;
        e[46] === o.matrix2
          ? (E = e[47])
          : ((E = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[46] = o.matrix2),
            (e[47] = E));
        let Se;
        e[48] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Se = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3529`,
              result: `effect3_innerShadow_11102_3529`,
            })),
            (e[48] = Se))
          : (Se = e[48]);
        let D;
        e[49] !== pe || e[50] !== _ || e[51] !== b || e[52] !== E
          ? ((D = (0, r.jsxs)(`filter`, {
              id: pe,
              x: `11`,
              y: `4.95337`,
              width: `33.1295`,
              height: `36.8975`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                me,
                he,
                ge,
                _e,
                g,
                ve,
                _,
                ye,
                be,
                xe,
                v,
                y,
                b,
                x,
                S,
                C,
                w,
                T,
                E,
                Se,
              ],
            })),
            (e[49] = pe),
            (e[50] = _),
            (e[51] = b),
            (e[52] = E),
            (e[53] = D))
          : (D = e[53]);
        let Ce = `${i}-filter1_iii_11102_3529`,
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
          we,
          R,
          Te,
          Ee,
          De,
          Oe,
          ke,
          Ae,
          z,
          je;
        e[54] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (k = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (A = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (M = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (N = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (P = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (F = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3529`,
            })),
            (I = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (L = (0, r.jsx)(`feOffset`, { dy: `-1` })),
            (we = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (R = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Te = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.678431 0 0 0 0 0.686275 0 0 0 0 0.701961 0 0 0 0.5 0`,
            })),
            (Ee = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3529`,
              result: `effect2_innerShadow_11102_3529`,
            })),
            (De = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Oe = (0, r.jsx)(`feOffset`, { dy: `-1` })),
            (ke = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ae = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (z = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.67451 0 0 0 0 0.67451 0 0 0 0 0.690196 0 0 0 1 0`,
            })),
            (je = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3529`,
              result: `effect3_innerShadow_11102_3529`,
            })),
            (e[54] = O),
            (e[55] = k),
            (e[56] = A),
            (e[57] = j),
            (e[58] = M),
            (e[59] = N),
            (e[60] = P),
            (e[61] = F),
            (e[62] = I),
            (e[63] = L),
            (e[64] = we),
            (e[65] = R),
            (e[66] = Te),
            (e[67] = Ee),
            (e[68] = De),
            (e[69] = Oe),
            (e[70] = ke),
            (e[71] = Ae),
            (e[72] = z),
            (e[73] = je))
          : ((O = e[54]),
            (k = e[55]),
            (A = e[56]),
            (j = e[57]),
            (M = e[58]),
            (N = e[59]),
            (P = e[60]),
            (F = e[61]),
            (I = e[62]),
            (L = e[63]),
            (we = e[64]),
            (R = e[65]),
            (Te = e[66]),
            (Ee = e[67]),
            (De = e[68]),
            (Oe = e[69]),
            (ke = e[70]),
            (Ae = e[71]),
            (z = e[72]),
            (je = e[73]));
        let B;
        e[74] === Ce
          ? (B = e[75])
          : ((B = (0, r.jsxs)(`filter`, {
              id: Ce,
              x: `18.349`,
              y: `39.8508`,
              width: `19.302`,
              height: `11.1954`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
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
                we,
                R,
                Te,
                Ee,
                De,
                Oe,
                ke,
                Ae,
                z,
                je,
              ],
            })),
            (e[74] = Ce),
            (e[75] = B));
        let Me = `${i}-filter2_iii_11102_3529`,
          Ne,
          Pe,
          Fe,
          Ie,
          Le,
          Re,
          ze,
          Be,
          Ve,
          He,
          Ue,
          We,
          V,
          Ge,
          H,
          U,
          W,
          G,
          Ke,
          qe;
        e[76] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ne = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Pe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Fe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ie = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (Le = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Re = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ze = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (Be = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3529`,
            })),
            (Ve = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (He = (0, r.jsx)(`feOffset`, { dy: `-0.25` })),
            (Ue = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (We = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (V = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.598445 0 0 0 0 0.598445 0 0 0 0 0.598445 0 0 0 0.5 0`,
            })),
            (Ge = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3529`,
              result: `effect2_innerShadow_11102_3529`,
            })),
            (H = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (U = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (W = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (G = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ke = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.972549 0 0 0 0 0.784314 0 0 0 0 0.164706 0 0 0 0.2 0`,
            })),
            (qe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3529`,
              result: `effect3_innerShadow_11102_3529`,
            })),
            (e[76] = Ne),
            (e[77] = Pe),
            (e[78] = Fe),
            (e[79] = Ie),
            (e[80] = Le),
            (e[81] = Re),
            (e[82] = ze),
            (e[83] = Be),
            (e[84] = Ve),
            (e[85] = He),
            (e[86] = Ue),
            (e[87] = We),
            (e[88] = V),
            (e[89] = Ge),
            (e[90] = H),
            (e[91] = U),
            (e[92] = W),
            (e[93] = G),
            (e[94] = Ke),
            (e[95] = qe))
          : ((Ne = e[76]),
            (Pe = e[77]),
            (Fe = e[78]),
            (Ie = e[79]),
            (Le = e[80]),
            (Re = e[81]),
            (ze = e[82]),
            (Be = e[83]),
            (Ve = e[84]),
            (He = e[85]),
            (Ue = e[86]),
            (We = e[87]),
            (V = e[88]),
            (Ge = e[89]),
            (H = e[90]),
            (U = e[91]),
            (W = e[92]),
            (G = e[93]),
            (Ke = e[94]),
            (qe = e[95]));
        let K;
        e[96] === Me
          ? (K = e[97])
          : ((K = (0, r.jsxs)(`filter`, {
              id: Me,
              x: `18.3333`,
              y: `38.4939`,
              width: `19.3352`,
              height: `5.47644`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                Ne,
                Pe,
                Fe,
                Ie,
                Le,
                Re,
                ze,
                Be,
                Ve,
                He,
                Ue,
                We,
                V,
                Ge,
                H,
                U,
                W,
                G,
                Ke,
                qe,
              ],
            })),
            (e[96] = Me),
            (e[97] = K));
        let q = `${i}-paint0_linear_11102_3529`,
          J;
        e[98] === o.color0
          ? (J = e[99])
          : ((J = (0, r.jsx)(`stop`, { stopColor: o.color0 })),
            (e[98] = o.color0),
            (e[99] = J));
        let Y;
        e[100] === o.color1
          ? (Y = e[101])
          : ((Y = (0, r.jsx)(`stop`, {
              offset: `0.427885`,
              stopColor: o.color1,
            })),
            (e[100] = o.color1),
            (e[101] = Y));
        let X;
        e[102] === o.color2
          ? (X = e[103])
          : ((X = (0, r.jsx)(`stop`, {
              offset: `0.817308`,
              stopColor: o.color2,
            })),
            (e[102] = o.color2),
            (e[103] = X));
        let Z;
        e[104] !== q || e[105] !== J || e[106] !== Y || e[107] !== X
          ? ((Z = (0, r.jsxs)(`linearGradient`, {
              id: q,
              x1: `27.5648`,
              y1: `4.92506`,
              x2: `27.5648`,
              y2: `41.4564`,
              gradientUnits: `userSpaceOnUse`,
              children: [J, Y, X],
            })),
            (e[104] = q),
            (e[105] = J),
            (e[106] = Y),
            (e[107] = X),
            (e[108] = Z))
          : (Z = e[108]);
        let Je = `${i}-paint1_linear_11102_3529`,
          Ye,
          Xe;
        e[109] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ye = (0, r.jsx)(`stop`, { stopColor: `#D4D3D4` })),
            (Xe = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#C4C3C7` })),
            (e[109] = Ye),
            (e[110] = Xe))
          : ((Ye = e[109]), (Xe = e[110]));
        let Q;
        e[111] === Je
          ? (Q = e[112])
          : ((Q = (0, r.jsxs)(`linearGradient`, {
              id: Je,
              x1: `28`,
              y1: `40.5799`,
              x2: `28`,
              y2: `50.2059`,
              gradientUnits: `userSpaceOnUse`,
              children: [Ye, Xe],
            })),
            (e[111] = Je),
            (e[112] = Q));
        let $ = `${i}-paint2_linear_11102_3529`,
          Ze,
          Qe;
        e[113] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ze = (0, r.jsx)(`stop`, { stopColor: `#F4F2F2` })),
            (Qe = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#EFEDEF` })),
            (e[113] = Ze),
            (e[114] = Qe))
          : ((Ze = e[113]), (Qe = e[114]));
        let $e;
        e[115] === $
          ? ($e = e[116])
          : (($e = (0, r.jsxs)(`linearGradient`, {
              id: $,
              x1: `28.0009`,
              y1: `38.6194`,
              x2: `28.0009`,
              y2: `43.0437`,
              gradientUnits: `userSpaceOnUse`,
              children: [Ze, Qe],
            })),
            (e[115] = $),
            (e[116] = $e));
        let et = `${i}-paint3_linear_11102_3529`,
          tt,
          nt;
        e[117] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((tt = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (nt = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[117] = tt),
            (e[118] = nt))
          : ((tt = e[117]), (nt = e[118]));
        let rt;
        e[119] === et
          ? (rt = e[120])
          : ((rt = (0, r.jsxs)(`linearGradient`, {
              id: et,
              x1: `22.3896`,
              y1: `17.5`,
              x2: `22.3896`,
              y2: `28.5`,
              gradientUnits: `userSpaceOnUse`,
              children: [tt, nt],
            })),
            (e[119] = et),
            (e[120] = rt));
        let it = `${i}-paint4_linear_11102_3529`,
          at,
          ot;
        e[121] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((at = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (ot = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[121] = at),
            (e[122] = ot))
          : ((at = e[121]), (ot = e[122]));
        let st;
        e[123] === it
          ? (st = e[124])
          : ((st = (0, r.jsxs)(`linearGradient`, {
              id: it,
              x1: `33.6104`,
              y1: `17.5`,
              x2: `33.6104`,
              y2: `28.5`,
              gradientUnits: `userSpaceOnUse`,
              children: [at, ot],
            })),
            (e[123] = it),
            (e[124] = st));
        let ct;
        e[125] !== rt ||
        e[126] !== st ||
        e[127] !== D ||
        e[128] !== B ||
        e[129] !== K ||
        e[130] !== Z ||
        e[131] !== Q ||
        e[132] !== $e
          ? ((ct = (0, r.jsxs)(`defs`, {
              children: [D, B, K, Z, Q, $e, rt, st],
            })),
            (e[125] = rt),
            (e[126] = st),
            (e[127] = D),
            (e[128] = B),
            (e[129] = K),
            (e[130] = Z),
            (e[131] = Q),
            (e[132] = $e),
            (e[133] = ct))
          : (ct = e[133]);
        let lt;
        return (
          e[134] !== n ||
          e[135] !== ct ||
          e[136] !== p ||
          e[137] !== m ||
          e[138] !== h ||
          e[139] !== l ||
          e[140] !== d
            ? ((lt = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...n,
                children: [l, d, p, m, h, de, fe, ct],
              })),
              (e[134] = n),
              (e[135] = ct),
              (e[136] = p),
              (e[137] = m),
              (e[138] = h),
              (e[139] = l),
              (e[140] = d),
              (e[141] = lt))
            : (lt = e[141]),
          lt
        );
      }),
      (o = (ee) => {
        let e = (0, te.c)(131),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          s = `url(#${i}-filter0_iii_14853_20961)`,
          ie = `url(#${i}-paint0_linear_14853_20961)`,
          c;
        e[5] === ie
          ? (c = e[6])
          : ((c = (0, r.jsx)(`path`, {
              d: `M9.99997 2.12622C13.4737 2.12622 15.916 4.6027 15.916 7.87358C15.9159 11.0428 13.4485 12.2261 13.4482 13.9248V14.4574C13.4482 14.5018 13.4472 14.5459 13.446 14.5896H6.55393C6.55272 14.5459 6.5517 14.5018 6.5517 14.4574V13.9248C6.5514 12.2261 4.08401 11.0428 4.08398 7.87358C4.08398 4.6027 6.52625 2.12622 9.99997 2.12622Z`,
              fill: ie,
            })),
            (e[5] = ie),
            (e[6] = c));
        let l;
        e[7] !== s || e[8] !== c
          ? ((l = (0, r.jsx)(`g`, { filter: s, children: c })),
            (e[7] = s),
            (e[8] = c),
            (e[9] = l))
          : (l = e[9]);
        let ae = `url(#${i}-filter1_iii_14853_20961)`,
          oe = `url(#${i}-paint1_linear_14853_20961)`,
          u;
        e[10] === oe
          ? (u = e[11])
          : ((u = (0, r.jsx)(`path`, {
              d: `M13.4468 14.5896C13.4095 16.609 12.0911 17.8737 10 17.8737C7.90888 17.8737 6.59048 16.609 6.55322 14.5896H13.4468Z`,
              fill: oe,
            })),
            (e[10] = oe),
            (e[11] = u));
        let d;
        e[12] !== ae || e[13] !== u
          ? ((d = (0, r.jsx)(`g`, { filter: ae, children: u })),
            (e[12] = ae),
            (e[13] = u),
            (e[14] = d))
          : (d = e[14]);
        let se = `url(#${i}-filter2_ii_14853_20961)`,
          ce = `url(#${i}-paint2_linear_14853_20961)`,
          f;
        e[15] === ce
          ? (f = e[16])
          : ((f = (0, r.jsx)(`path`, {
              d: `M13.4486 13.9248V14.4574C13.4486 14.5018 13.4483 14.546 13.4471 14.5897C13.4422 14.8555 13.4143 15.1081 13.3661 15.3466H6.63452C6.58637 15.1081 6.55846 14.8555 6.55355 14.5897C6.55234 14.546 6.55206 14.5018 6.55206 14.4574V13.9248C6.55206 13.8954 6.54907 13.8663 6.54761 13.8372H13.4531C13.4516 13.8663 13.4486 13.8954 13.4486 13.9248Z`,
              fill: ce,
            })),
            (e[15] = ce),
            (e[16] = f));
        let p;
        e[17] !== se || e[18] !== f
          ? ((p = (0, r.jsx)(`g`, { filter: se, children: f })),
            (e[17] = se),
            (e[18] = f),
            (e[19] = p))
          : (p = e[19]);
        let le = `url(#${i}-eye-gradient)`,
          m;
        e[20] === le
          ? (m = e[21])
          : ((m = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.78571 7.466C6.78571 6.8125 7.34571 6.25 7.99629 6.25C8.64686 6.25 9.20686 6.8125 9.20686 7.466V8.96257C9.20686 9.61607 8.64686 10.1786 7.99629 10.1786C7.34571 10.1786 6.78571 9.61607 6.78571 8.96257V7.466Z`,
              fill: le,
            })),
            (e[20] = le),
            (e[21] = m));
        let ue = `url(#${i}-eye-gradient)`,
          h;
        e[22] === ue
          ? (h = e[23])
          : ((h = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.7931 7.466C10.7931 6.8125 11.3532 6.25 12.0037 6.25C12.6543 6.25 13.2143 6.8125 13.2143 7.466V8.96257C13.2143 9.61607 12.6543 10.1786 12.0037 10.1786C11.3532 10.1786 10.7931 9.61607 10.7931 8.96257V7.466Z`,
              fill: ue,
            })),
            (e[22] = ue),
            (e[23] = h));
        let de = `${i}-filter0_iii_14853_20961`,
          fe,
          pe,
          me,
          he,
          ge,
          _e;
        e[24] === Symbol.for(`react.memo_cache_sentinel`)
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
            (he = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (ge = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (_e = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[24] = fe),
            (e[25] = pe),
            (e[26] = me),
            (e[27] = he),
            (e[28] = ge),
            (e[29] = _e))
          : ((fe = e[24]),
            (pe = e[25]),
            (me = e[26]),
            (he = e[27]),
            (ge = e[28]),
            (_e = e[29]));
        let g;
        e[30] === o.matrix0
          ? (g = e[31])
          : ((g = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[30] = o.matrix0),
            (e[31] = g));
        let ve, _, ye, be, xe;
        e[32] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ve = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20961`,
            })),
            (_ = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ye = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (be = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
            (xe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[32] = ve),
            (e[33] = _),
            (e[34] = ye),
            (e[35] = be),
            (e[36] = xe))
          : ((ve = e[32]),
            (_ = e[33]),
            (ye = e[34]),
            (be = e[35]),
            (xe = e[36]));
        let v;
        e[37] === o.matrix1
          ? (v = e[38])
          : ((v = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[37] = o.matrix1),
            (e[38] = v));
        let y, b, x, S, C;
        e[39] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20961`,
              result: `effect2_innerShadow_14853_20961`,
            })),
            (b = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (x = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (S = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (C = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[39] = y),
            (e[40] = b),
            (e[41] = x),
            (e[42] = S),
            (e[43] = C))
          : ((y = e[39]), (b = e[40]), (x = e[41]), (S = e[42]), (C = e[43]));
        let w;
        e[44] === o.matrix2
          ? (w = e[45])
          : ((w = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[44] = o.matrix2),
            (e[45] = w));
        let T;
        e[46] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((T = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_20961`,
              result: `effect3_innerShadow_14853_20961`,
            })),
            (e[46] = T))
          : (T = e[46]);
        let E;
        e[47] !== de || e[48] !== g || e[49] !== v || e[50] !== w
          ? ((E = (0, r.jsxs)(`filter`, {
              id: de,
              x: `4.08398`,
              y: `1.62622`,
              width: `11.832`,
              height: `13.4634`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                fe,
                pe,
                me,
                he,
                ge,
                _e,
                g,
                ve,
                _,
                ye,
                be,
                xe,
                v,
                y,
                b,
                x,
                S,
                C,
                w,
                T,
              ],
            })),
            (e[47] = de),
            (e[48] = g),
            (e[49] = v),
            (e[50] = w),
            (e[51] = E))
          : (E = e[51]);
        let Se = `${i}-filter1_iii_14853_20961`,
          D,
          Ce,
          O,
          k,
          A,
          j;
        e[52] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ce = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (O = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (k = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (A = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (j = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[52] = D),
            (e[53] = Ce),
            (e[54] = O),
            (e[55] = k),
            (e[56] = A),
            (e[57] = j))
          : ((D = e[52]),
            (Ce = e[53]),
            (O = e[54]),
            (k = e[55]),
            (A = e[56]),
            (j = e[57]));
        let M;
        e[58] === o.matrix0
          ? (M = e[59])
          : ((M = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[58] = o.matrix0),
            (e[59] = M));
        let N, P, F, I, L, we, R, Te, Ee, De, Oe, ke, Ae;
        e[60] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((N = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20961`,
            })),
            (P = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (F = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (I = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (L = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (we = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.678431 0 0 0 0 0.686275 0 0 0 0 0.701961 0 0 0 0.5 0`,
            })),
            (R = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20961`,
              result: `effect2_innerShadow_14853_20961`,
            })),
            (Te = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ee = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (De = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Oe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ke = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.67451 0 0 0 0 0.67451 0 0 0 0 0.690196 0 0 0 1 0`,
            })),
            (Ae = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_20961`,
              result: `effect3_innerShadow_14853_20961`,
            })),
            (e[60] = N),
            (e[61] = P),
            (e[62] = F),
            (e[63] = I),
            (e[64] = L),
            (e[65] = we),
            (e[66] = R),
            (e[67] = Te),
            (e[68] = Ee),
            (e[69] = De),
            (e[70] = Oe),
            (e[71] = ke),
            (e[72] = Ae))
          : ((N = e[60]),
            (P = e[61]),
            (F = e[62]),
            (I = e[63]),
            (L = e[64]),
            (we = e[65]),
            (R = e[66]),
            (Te = e[67]),
            (Ee = e[68]),
            (De = e[69]),
            (Oe = e[70]),
            (ke = e[71]),
            (Ae = e[72]));
        let z;
        e[73] !== Se || e[74] !== M
          ? ((z = (0, r.jsxs)(`filter`, {
              id: Se,
              x: `6.55322`,
              y: `14.0896`,
              width: `6.89355`,
              height: `4.28418`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                D,
                Ce,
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
                we,
                R,
                Te,
                Ee,
                De,
                Oe,
                ke,
                Ae,
              ],
            })),
            (e[73] = Se),
            (e[74] = M),
            (e[75] = z))
          : (z = e[75]);
        let je = `${i}-filter2_ii_14853_20961`,
          B,
          Me,
          Ne,
          Pe,
          Fe,
          Ie,
          Le,
          Re,
          ze,
          Be,
          Ve,
          He,
          Ue,
          We;
        e[76] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Me = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ne = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Pe = (0, r.jsx)(`feOffset`, { dy: `-0.25` })),
            (Fe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.25` })),
            (Ie = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Le = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.598445 0 0 0 0 0.598445 0 0 0 0 0.598445 0 0 0 0.5 0`,
            })),
            (Re = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20961`,
            })),
            (ze = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Be = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (Ve = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.25` })),
            (He = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ue = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.972549 0 0 0 0 0.784314 0 0 0 0 0.164706 0 0 0 0.2 0`,
            })),
            (We = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow_14853_20961`,
              result: `effect2_innerShadow_14853_20961`,
            })),
            (e[76] = B),
            (e[77] = Me),
            (e[78] = Ne),
            (e[79] = Pe),
            (e[80] = Fe),
            (e[81] = Ie),
            (e[82] = Le),
            (e[83] = Re),
            (e[84] = ze),
            (e[85] = Be),
            (e[86] = Ve),
            (e[87] = He),
            (e[88] = Ue),
            (e[89] = We))
          : ((B = e[76]),
            (Me = e[77]),
            (Ne = e[78]),
            (Pe = e[79]),
            (Fe = e[80]),
            (Ie = e[81]),
            (Le = e[82]),
            (Re = e[83]),
            (ze = e[84]),
            (Be = e[85]),
            (Ve = e[86]),
            (He = e[87]),
            (Ue = e[88]),
            (We = e[89]));
        let V;
        e[90] === je
          ? (V = e[91])
          : ((V = (0, r.jsxs)(`filter`, {
              id: je,
              x: `6.54761`,
              y: `13.5872`,
              width: `6.90546`,
              height: `2.25952`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [B, Me, Ne, Pe, Fe, Ie, Le, Re, ze, Be, Ve, He, Ue, We],
            })),
            (e[90] = je),
            (e[91] = V));
        let Ge = `${i}-paint0_linear_14853_20961`,
          H;
        e[92] === o.color0
          ? (H = e[93])
          : ((H = (0, r.jsx)(`stop`, { stopColor: o.color0 })),
            (e[92] = o.color0),
            (e[93] = H));
        let U;
        e[94] === o.color1
          ? (U = e[95])
          : ((U = (0, r.jsx)(`stop`, {
              offset: `0.427885`,
              stopColor: o.color1,
            })),
            (e[94] = o.color1),
            (e[95] = U));
        let W;
        e[96] === o.color2
          ? (W = e[97])
          : ((W = (0, r.jsx)(`stop`, {
              offset: `0.817308`,
              stopColor: o.color2,
            })),
            (e[96] = o.color2),
            (e[97] = W));
        let G;
        e[98] !== Ge || e[99] !== H || e[100] !== U || e[101] !== W
          ? ((G = (0, r.jsxs)(`linearGradient`, {
              id: Ge,
              x1: `9.99997`,
              y1: `1.75897`,
              x2: `9.99997`,
              y2: `14.8059`,
              gradientUnits: `userSpaceOnUse`,
              children: [H, U, W],
            })),
            (e[98] = Ge),
            (e[99] = H),
            (e[100] = U),
            (e[101] = W),
            (e[102] = G))
          : (G = e[102]);
        let Ke = `${i}-paint1_linear_14853_20961`,
          qe,
          K;
        e[103] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((qe = (0, r.jsx)(`stop`, { stopColor: `#D4D3D4` })),
            (K = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#C4C3C7` })),
            (e[103] = qe),
            (e[104] = K))
          : ((qe = e[103]), (K = e[104]));
        let q;
        e[105] === Ke
          ? (q = e[106])
          : ((q = (0, r.jsxs)(`linearGradient`, {
              id: Ke,
              x1: `10`,
              y1: `14.4928`,
              x2: `10`,
              y2: `17.9307`,
              gradientUnits: `userSpaceOnUse`,
              children: [qe, K],
            })),
            (e[105] = Ke),
            (e[106] = q));
        let J = `${i}-paint2_linear_14853_20961`,
          Y,
          X;
        e[107] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, r.jsx)(`stop`, { stopColor: `#F4F2F2` })),
            (X = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#F0EEF0` })),
            (e[107] = Y),
            (e[108] = X))
          : ((Y = e[107]), (X = e[108]));
        let Z;
        e[109] === J
          ? (Z = e[110])
          : ((Z = (0, r.jsxs)(`linearGradient`, {
              id: J,
              x1: `10.0003`,
              y1: `13.7927`,
              x2: `10.0003`,
              y2: `15.3728`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (e[109] = J),
            (e[110] = Z));
        let Je = `${i}-eye-gradient`,
          Ye,
          Xe;
        e[111] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ye = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (Xe = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[111] = Ye),
            (e[112] = Xe))
          : ((Ye = e[111]), (Xe = e[112]));
        let Q;
        e[113] === Je
          ? (Q = e[114])
          : ((Q = (0, r.jsxs)(`linearGradient`, {
              id: Je,
              x1: `0`,
              y1: `6.25`,
              x2: `0`,
              y2: `10.1786`,
              gradientUnits: `userSpaceOnUse`,
              children: [Ye, Xe],
            })),
            (e[113] = Je),
            (e[114] = Q));
        let $;
        e[115] !== E ||
        e[116] !== z ||
        e[117] !== V ||
        e[118] !== G ||
        e[119] !== q ||
        e[120] !== Z ||
        e[121] !== Q
          ? (($ = (0, r.jsxs)(`defs`, { children: [E, z, V, G, q, Z, Q] })),
            (e[115] = E),
            (e[116] = z),
            (e[117] = V),
            (e[118] = G),
            (e[119] = q),
            (e[120] = Z),
            (e[121] = Q),
            (e[122] = $))
          : ($ = e[122]);
        let Ze;
        return (
          e[123] !== n ||
          e[124] !== p ||
          e[125] !== m ||
          e[126] !== h ||
          e[127] !== l ||
          e[128] !== d ||
          e[129] !== $
            ? ((Ze = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...n,
                children: [l, d, p, m, h, $],
              })),
              (e[123] = n),
              (e[124] = p),
              (e[125] = m),
              (e[126] = h),
              (e[127] = l),
              (e[128] = d),
              (e[129] = $),
              (e[130] = Ze))
            : (Ze = e[130]),
          Ze
        );
      }));
  }))();
}
export { o as n, s as r, a as t };
//# sourceMappingURL=MadamLuminary-1cd690c75c22.js.map
