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
          color0: `#FD7C77`,
          color1: `#F75858`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.898039 0 0 0 0 0.772549 0 0 0 0 0.470588 0 0 0 0.35 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(136),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_ii_11102_3515)`,
          re = `url(#${a}-paint0_linear_11102_3515)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              d: `M33.4017 6.47081C33.6825 5.54599 34.6598 5.02385 35.5846 5.30458L45.8787 8.4294C46.8035 8.71014 47.3257 9.68744 47.0449 10.6123L40.9874 30.5675L27.3442 26.4261L33.4017 6.47081Z`,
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
        let ie = `url(#${a}-filter1_f_11102_3515)`,
          ae;
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ae = (0, i.jsx)(`path`, {
              d: `M34.8374 12.3177C35.358 12.3594 35.7954 12.5387 36.149 12.8561C36.5027 13.1735 36.7094 13.5635 36.7703 14.025C36.841 14.4847 36.7429 14.9437 36.4746 15.4016L33.1617 21.0669L34.7844 27.3867C34.9056 27.8991 34.8697 28.3676 34.6776 28.7915C34.4873 29.2252 34.1797 29.5461 33.7548 29.7545C33.3296 29.9629 32.8603 30.0103 32.3474 29.8955L28.4663 29.0538V11.9076L34.8374 12.3177Z`,
              fill: `#458FD5`,
            })),
            (t[10] = ae))
          : (ae = t[10]);
        let d;
        t[11] === ie
          ? (d = t[12])
          : ((d = (0, i.jsx)(`g`, { filter: ie, children: ae })),
            (t[11] = ie),
            (t[12] = d));
        let oe = `url(#${a}-filter2_iii_11102_3515)`,
          se = `url(#${a}-paint1_linear_11102_3515)`,
          f;
        t[13] === se
          ? (f = t[14])
          : ((f = (0, i.jsx)(`path`, {
              d: `M19.303 31.3402C18.8602 31.6235 18.4034 31.74 17.9326 31.6896C17.4618 31.6392 17.0627 31.4426 16.7354 31.1C16.4098 30.7673 16.2163 30.3395 16.1549 29.8165L15.5154 23.308L10.4974 19.1268C10.0887 18.7882 9.834 18.3917 9.73334 17.9373C9.64263 17.481 9.70916 17.0433 9.93293 16.624C10.1567 16.2047 10.5061 15.8865 10.981 15.6693L16.9698 13.0427L19.396 6.97911C19.5876 6.49365 19.8884 6.13265 20.2983 5.89611C20.7083 5.65957 21.1464 5.58233 21.6125 5.66439C22.0787 5.74644 22.4848 5.9828 22.8308 6.37346L27.1846 11.2415L33.7105 11.6615C34.2311 11.7031 34.6683 11.8827 35.022 12.2001C35.3756 12.5176 35.5829 12.9071 35.6437 13.3686C35.7145 13.8283 35.6158 14.2871 35.3475 14.745L32.035 20.4106L33.6575 26.7303C33.7786 27.2428 33.7431 27.711 33.551 28.1349C33.3606 28.5689 33.0528 28.89 32.6276 29.0985C32.2024 29.3069 31.7333 29.3537 31.2203 29.2388L24.8324 27.8553L19.303 31.3402Z`,
              fill: se,
            })),
            (t[13] = se),
            (t[14] = f));
        let p;
        t[15] !== f || t[16] !== oe
          ? ((p = (0, i.jsx)(`g`, { filter: oe, children: f })),
            (t[15] = f),
            (t[16] = oe),
            (t[17] = p))
          : (p = t[17]);
        let ce = `url(#${a}-filter3_ii_11102_3515)`,
          le = `url(#${a}-paint2_linear_11102_3515)`,
          m;
        t[18] === le
          ? (m = t[19])
          : ((m = (0, i.jsx)(`path`, {
              d: `M8 41.8015C8 46.995 11.045 49.9858 16.3253 49.9858H39.6263C44.9067 49.9858 47.9883 46.995 47.9883 41.8015V28.0484C47.9883 25.7798 46.7756 24.5945 44.4636 24.5945H11.5247C9.21268 24.5945 8 25.7798 8 28.0484V41.8015Z`,
              fill: le,
            })),
            (t[18] = le),
            (t[19] = m));
        let h;
        t[20] !== ce || t[21] !== m
          ? ((h = (0, i.jsx)(`g`, { filter: ce, children: m })),
            (t[20] = ce),
            (t[21] = m),
            (t[22] = h))
          : (h = t[22]);
        let ue = `url(#${a}-paint3_linear_11102_3515)`,
          g;
        t[23] === ue
          ? (g = t[24])
          : ((g = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 35.4448C19 33.6151 20.568 32.04 22.3896 32.04C24.2112 32.04 25.7792 33.6151 25.7792 35.4448V39.6353C25.7792 41.465 24.2112 43.04 22.3896 43.04C20.568 43.04 19 41.465 19 39.6353V35.4448Z`,
              fill: ue,
            })),
            (t[23] = ue),
            (t[24] = g));
        let de = `url(#${a}-paint4_linear_11102_3515)`,
          _;
        t[25] === de
          ? (_ = t[26])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 35.4448C30.2208 33.6151 31.7889 32.04 33.6104 32.04C35.432 32.04 37.0001 33.6151 37.0001 35.4448V39.6353C37.0001 41.465 35.432 43.04 33.6104 43.04C31.7889 43.04 30.2208 41.465 30.2208 39.6353V35.4448Z`,
              fill: de,
            })),
            (t[25] = de),
            (t[26] = _));
        let fe, pe;
        t[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((fe = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `35.4499`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (pe = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `35.4499`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[27] = fe),
            (t[28] = pe))
          : ((fe = t[27]), (pe = t[28]));
        let me = `${a}-filter0_ii_11102_3515`,
          he,
          ge,
          _e,
          ve,
          ye,
          be,
          xe,
          v,
          y,
          b,
          x,
          S,
          C,
          Se;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((he = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ge = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (_e = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ve = (0, i.jsx)(`feOffset`, { dx: `1`, dy: `1` })),
            (ye = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.25` })),
            (be = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (xe = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (v = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3515`,
            })),
            (y = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (b = (0, i.jsx)(`feOffset`, { dx: `-1`, dy: `-1` })),
            (x = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (S = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (C = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.278431 0 0 0 0 0.572549 0 0 0 0 0.890196 0 0 0 0.5 0`,
            })),
            (Se = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3515`,
              result: `effect2_innerShadow_11102_3515`,
            })),
            (t[29] = he),
            (t[30] = ge),
            (t[31] = _e),
            (t[32] = ve),
            (t[33] = ye),
            (t[34] = be),
            (t[35] = xe),
            (t[36] = v),
            (t[37] = y),
            (t[38] = b),
            (t[39] = x),
            (t[40] = S),
            (t[41] = C),
            (t[42] = Se))
          : ((he = t[29]),
            (ge = t[30]),
            (_e = t[31]),
            (ve = t[32]),
            (ye = t[33]),
            (be = t[34]),
            (xe = t[35]),
            (v = t[36]),
            (y = t[37]),
            (b = t[38]),
            (x = t[39]),
            (S = t[40]),
            (C = t[41]),
            (Se = t[42]));
        let w;
        t[43] === me
          ? (w = t[44])
          : ((w = (0, i.jsxs)(`filter`, {
              id: me,
              x: `26.3442`,
              y: `4.22864`,
              width: `21.7766`,
              height: `27.3389`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [he, ge, _e, ve, ye, be, xe, v, y, b, x, S, C, Se],
            })),
            (t[43] = me),
            (t[44] = w));
        let Ce = `${a}-filter1_f_11102_3515`,
          T,
          E,
          we;
        t[45] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((T = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (E = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (we = (0, i.jsx)(`feGaussianBlur`, {
              stdDeviation: `0.75`,
              result: `effect1_foregroundBlur_11102_3515`,
            })),
            (t[45] = T),
            (t[46] = E),
            (t[47] = we))
          : ((T = t[45]), (E = t[46]), (we = t[47]));
        let D;
        t[48] === Ce
          ? (D = t[49])
          : ((D = (0, i.jsxs)(`filter`, {
              id: Ce,
              x: `26.9663`,
              y: `10.4076`,
              width: `11.3262`,
              height: `21.049`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [T, E, we],
            })),
            (t[48] = Ce),
            (t[49] = D));
        let Te = `${a}-filter2_iii_11102_3515`,
          O,
          k,
          A,
          j,
          M,
          N,
          P,
          F,
          Ee,
          De,
          Oe,
          ke,
          Ae,
          je,
          Me,
          Ne,
          Pe,
          Fe,
          I,
          Ie;
        t[50] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (k = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (A = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (M = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (N = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (P = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (F = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3515`,
            })),
            (Ee = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (De = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (Oe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
            (ke = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ae = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 0.824872 0 0 0 0 0.181378 0 0 0 1 0`,
            })),
            (je = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3515`,
              result: `effect2_innerShadow_11102_3515`,
            })),
            (Me = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ne = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (Pe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (I = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 0.816968 0 0 0 0 0.196251 0 0 0 1 0`,
            })),
            (Ie = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3515`,
              result: `effect3_innerShadow_11102_3515`,
            })),
            (t[50] = O),
            (t[51] = k),
            (t[52] = A),
            (t[53] = j),
            (t[54] = M),
            (t[55] = N),
            (t[56] = P),
            (t[57] = F),
            (t[58] = Ee),
            (t[59] = De),
            (t[60] = Oe),
            (t[61] = ke),
            (t[62] = Ae),
            (t[63] = je),
            (t[64] = Me),
            (t[65] = Ne),
            (t[66] = Pe),
            (t[67] = Fe),
            (t[68] = I),
            (t[69] = Ie))
          : ((O = t[50]),
            (k = t[51]),
            (A = t[52]),
            (j = t[53]),
            (M = t[54]),
            (N = t[55]),
            (P = t[56]),
            (F = t[57]),
            (Ee = t[58]),
            (De = t[59]),
            (Oe = t[60]),
            (ke = t[61]),
            (Ae = t[62]),
            (je = t[63]),
            (Me = t[64]),
            (Ne = t[65]),
            (Pe = t[66]),
            (Fe = t[67]),
            (I = t[68]),
            (Ie = t[69]));
        let L;
        t[70] === Te
          ? (L = t[71])
          : ((L = (0, i.jsxs)(`filter`, {
              id: Te,
              x: `9.69409`,
              y: `4.63269`,
              width: `25.9718`,
              height: `28.0684`,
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
                Ee,
                De,
                Oe,
                ke,
                Ae,
                je,
                Me,
                Ne,
                Pe,
                Fe,
                I,
                Ie,
              ],
            })),
            (t[70] = Te),
            (t[71] = L));
        let Le = `${a}-filter3_ii_11102_3515`,
          Re,
          ze,
          Be,
          Ve,
          R,
          He;
        t[72] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Re = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ze = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Be = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ve = (0, i.jsx)(`feOffset`, { dy: `2` })),
            (R = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (He = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[72] = Re),
            (t[73] = ze),
            (t[74] = Be),
            (t[75] = Ve),
            (t[76] = R),
            (t[77] = He))
          : ((Re = t[72]),
            (ze = t[73]),
            (Be = t[74]),
            (Ve = t[75]),
            (R = t[76]),
            (He = t[77]));
        let z;
        t[78] === s.matrix0
          ? (z = t[79])
          : ((z = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[78] = s.matrix0),
            (t[79] = z));
        let Ue, We, Ge, B, Ke;
        t[80] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ue = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3515`,
            })),
            (We = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ge = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (B = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Ke = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[80] = Ue),
            (t[81] = We),
            (t[82] = Ge),
            (t[83] = B),
            (t[84] = Ke))
          : ((Ue = t[80]),
            (We = t[81]),
            (Ge = t[82]),
            (B = t[83]),
            (Ke = t[84]));
        let V;
        t[85] === s.matrix1
          ? (V = t[86])
          : ((V = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[85] = s.matrix1),
            (t[86] = V));
        let qe;
        t[87] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((qe = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3515`,
              result: `effect2_innerShadow_11102_3515`,
            })),
            (t[87] = qe))
          : (qe = t[87]);
        let H;
        t[88] !== Le || t[89] !== z || t[90] !== V
          ? ((H = (0, i.jsxs)(`filter`, {
              id: Le,
              x: `8`,
              y: `22.5945`,
              width: `39.9883`,
              height: `29.3914`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Re, ze, Be, Ve, R, He, z, Ue, We, Ge, B, Ke, V, qe],
            })),
            (t[88] = Le),
            (t[89] = z),
            (t[90] = V),
            (t[91] = H))
          : (H = t[91]);
        let Je = `${a}-paint0_linear_11102_3515`,
          U,
          Ye;
        t[92] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((U = (0, i.jsx)(`stop`, { stopColor: `#65BAFE` })),
            (Ye = (0, i.jsx)(`stop`, {
              offset: `0.817308`,
              stopColor: `#4A9EF5`,
            })),
            (t[92] = U),
            (t[93] = Ye))
          : ((U = t[92]), (Ye = t[93]));
        let W;
        t[94] === Je
          ? (W = t[95])
          : ((W = (0, i.jsxs)(`linearGradient`, {
              id: Je,
              x1: `40.9251`,
              y1: `6.22963`,
              x2: `34.0519`,
              y2: `28.8722`,
              gradientUnits: `userSpaceOnUse`,
              children: [U, Ye],
            })),
            (t[94] = Je),
            (t[95] = W));
        let Xe = `${a}-paint1_linear_11102_3515`,
          Ze,
          G,
          Qe;
        t[96] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ze = (0, i.jsx)(`stop`, { stopColor: `#FFE742` })),
            (G = (0, i.jsx)(`stop`, {
              offset: `0.427885`,
              stopColor: `#FFE236`,
            })),
            (Qe = (0, i.jsx)(`stop`, {
              offset: `0.817308`,
              stopColor: `#FFCD0F`,
            })),
            (t[96] = Ze),
            (t[97] = G),
            (t[98] = Qe))
          : ((Ze = t[96]), (G = t[97]), (Qe = t[98]));
        let K;
        t[99] === Xe
          ? (K = t[100])
          : ((K = (0, i.jsxs)(`linearGradient`, {
              id: Xe,
              x1: `20.7987`,
              y1: `4.93099`,
              x2: `25.3777`,
              y2: `30.8995`,
              gradientUnits: `userSpaceOnUse`,
              children: [Ze, G, Qe],
            })),
            (t[99] = Xe),
            (t[100] = K));
        let q = `${a}-paint2_linear_11102_3515`,
          J;
        t[101] === s.color0
          ? (J = t[102])
          : ((J = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[101] = s.color0),
            (t[102] = J));
        let Y;
        t[103] === s.color1
          ? (Y = t[104])
          : ((Y = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[103] = s.color1),
            (t[104] = Y));
        let X;
        t[105] !== q || t[106] !== J || t[107] !== Y
          ? ((X = (0, i.jsxs)(`linearGradient`, {
              id: q,
              x1: `28.7598`,
              y1: `27.2563`,
              x2: `28.7598`,
              y2: `49.4911`,
              gradientUnits: `userSpaceOnUse`,
              children: [J, Y],
            })),
            (t[105] = q),
            (t[106] = J),
            (t[107] = Y),
            (t[108] = X))
          : (X = t[108]);
        let $e = `${a}-paint3_linear_11102_3515`,
          Z,
          Q;
        t[109] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[109] = Z),
            (t[110] = Q))
          : ((Z = t[109]), (Q = t[110]));
        let $;
        t[111] === $e
          ? ($ = t[112])
          : (($ = (0, i.jsxs)(`linearGradient`, {
              id: $e,
              x1: `22.3896`,
              y1: `32.04`,
              x2: `22.3896`,
              y2: `43.04`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (t[111] = $e),
            (t[112] = $));
        let et = `${a}-paint4_linear_11102_3515`,
          tt,
          nt;
        t[113] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((tt = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (nt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[113] = tt),
            (t[114] = nt))
          : ((tt = t[113]), (nt = t[114]));
        let rt;
        t[115] === et
          ? (rt = t[116])
          : ((rt = (0, i.jsxs)(`linearGradient`, {
              id: et,
              x1: `33.6104`,
              y1: `32.04`,
              x2: `33.6104`,
              y2: `43.04`,
              gradientUnits: `userSpaceOnUse`,
              children: [tt, nt],
            })),
            (t[115] = et),
            (t[116] = rt));
        let it;
        t[117] !== rt ||
        t[118] !== w ||
        t[119] !== D ||
        t[120] !== L ||
        t[121] !== H ||
        t[122] !== W ||
        t[123] !== K ||
        t[124] !== X ||
        t[125] !== $
          ? ((it = (0, i.jsxs)(`defs`, {
              children: [w, D, L, H, W, K, X, $, rt],
            })),
            (t[117] = rt),
            (t[118] = w),
            (t[119] = D),
            (t[120] = L),
            (t[121] = H),
            (t[122] = W),
            (t[123] = K),
            (t[124] = X),
            (t[125] = $),
            (t[126] = it))
          : (it = t[126]);
        let at;
        return (
          t[127] !== r ||
          t[128] !== it ||
          t[129] !== p ||
          t[130] !== h ||
          t[131] !== g ||
          t[132] !== _ ||
          t[133] !== u ||
          t[134] !== d
            ? ((at = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [u, d, p, h, g, _, fe, pe, it],
              })),
              (t[127] = r),
              (t[128] = it),
              (t[129] = p),
              (t[130] = h),
              (t[131] = g),
              (t[132] = _),
              (t[133] = u),
              (t[134] = d),
              (t[135] = at))
            : (at = t[135]),
          at
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(129),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_ii_14853_21003)`,
          re = `url(#${a}-paint0_linear_14853_21003)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              d: `M11.9292 2.31094C12.0294 1.98065 12.3785 1.79417 12.7088 1.89443L16.3852 3.01044C16.7155 3.1107 16.902 3.45974 16.8018 3.79003L14.6384 10.9169L9.76578 9.43783L11.9292 2.31094Z`,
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
        let ie = `url(#${a}-filter1_f_14853_21003)`,
          ae;
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ae = (0, i.jsx)(`path`, {
              d: `M12.4419 4.39917C12.6278 4.41405 12.784 4.47807 12.9103 4.59143C13.0367 4.70481 13.1105 4.84409 13.1322 5.00891C13.1575 5.17309 13.1224 5.33702 13.0266 5.50055L11.8434 7.52386L12.423 9.78094C12.4662 9.96395 12.4534 10.1312 12.3848 10.2827C12.3168 10.4375 12.207 10.5522 12.0552 10.6266C11.9034 10.701 11.7358 10.7179 11.5526 10.6769L10.1665 10.3763V4.25269L12.4419 4.39917Z`,
              fill: `#458FD5`,
            })),
            (t[10] = ae))
          : (ae = t[10]);
        let d;
        t[11] === ie
          ? (d = t[12])
          : ((d = (0, i.jsx)(`g`, { filter: ie, children: ae })),
            (t[11] = ie),
            (t[12] = d));
        let oe = `url(#${a}-filter2_iii_14853_21003)`,
          se = `url(#${a}-paint1_linear_14853_21003)`,
          f;
        t[13] === se
          ? (f = t[14])
          : ((f = (0, i.jsx)(`path`, {
              d: `M6.89394 11.193C6.73581 11.2942 6.57266 11.3358 6.40451 11.3178C6.23635 11.2998 6.09382 11.2296 5.97692 11.1072C5.86065 10.9884 5.79154 10.8356 5.76961 10.6488L5.54122 8.32437L3.74909 6.83108C3.60312 6.71017 3.51215 6.56856 3.4762 6.40625C3.44381 6.24332 3.46757 6.08698 3.54748 5.93723C3.6274 5.78749 3.75218 5.67383 3.92181 5.59626L6.06064 4.65819L6.92716 2.49263C6.99557 2.31925 7.10299 2.19032 7.24941 2.10584C7.39583 2.02136 7.55228 1.99378 7.71876 2.02308C7.88525 2.05239 8.03028 2.1368 8.15387 2.27632L9.70879 4.01492L12.0395 4.1649C12.2254 4.17977 12.3815 4.2439 12.5079 4.35728C12.6342 4.47066 12.7082 4.60975 12.7299 4.77457C12.7552 4.93876 12.7199 5.10263 12.6241 5.26617L11.4411 7.28957L12.0205 9.54663C12.0638 9.72965 12.0511 9.89686 11.9825 10.0483C11.9145 10.2033 11.8046 10.318 11.6527 10.3924C11.5009 10.4668 11.3333 10.4835 11.1501 10.4425L8.86874 9.94839L6.89394 11.193Z`,
              fill: se,
            })),
            (t[13] = se),
            (t[14] = f));
        let p;
        t[15] !== f || t[16] !== oe
          ? ((p = (0, i.jsx)(`g`, { filter: oe, children: f })),
            (t[15] = f),
            (t[16] = oe),
            (t[17] = p))
          : (p = t[17]);
        let ce = `url(#${a}-filter3_ii_14853_21003)`,
          le = `url(#${a}-paint2_linear_14853_21003)`,
          m;
        t[18] === le
          ? (m = t[19])
          : ((m = (0, i.jsx)(`path`, {
              d: `M2.92639 14.929C2.92639 16.7839 4.01388 17.852 5.89972 17.852H14.2215C16.1074 17.852 17.2079 16.7839 17.2079 14.929V10.0172C17.2079 9.20703 16.7748 8.78369 15.9491 8.78369H4.18522C3.35949 8.78369 2.92639 9.20703 2.92639 10.0172V14.929Z`,
              fill: le,
            })),
            (t[18] = le),
            (t[19] = m));
        let h;
        t[20] !== ce || t[21] !== m
          ? ((h = (0, i.jsx)(`g`, { filter: ce, children: m })),
            (t[20] = ce),
            (t[21] = m),
            (t[22] = h))
          : (h = t[22]);
        let ue = `url(#${a}-eye-gradient)`,
          g;
        t[23] === ue
          ? (g = t[24])
          : ((g = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.78571 12.6589C6.78571 12.0054 7.34571 11.4429 7.99629 11.4429C8.64686 11.4429 9.20686 12.0054 9.20686 12.6589V14.1555C9.20686 14.809 8.64686 15.3714 7.99629 15.3714C7.34571 15.3714 6.78571 14.809 6.78571 14.1555V12.6589Z`,
              fill: ue,
            })),
            (t[23] = ue),
            (t[24] = g));
        let de = `url(#${a}-eye-gradient)`,
          _;
        t[25] === de
          ? (_ = t[26])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.7931 12.6589C10.7931 12.0054 11.3532 11.4429 12.0037 11.4429C12.6543 11.4429 13.2143 12.0054 13.2143 12.6589V14.1555C13.2143 14.809 12.6543 15.3714 12.0037 15.3714C11.3532 15.3714 10.7931 14.809 10.7931 14.1555V12.6589Z`,
              fill: de,
            })),
            (t[25] = de),
            (t[26] = _));
        let fe = `${a}-filter0_ii_14853_21003`,
          pe,
          me,
          he,
          ge,
          _e,
          ve,
          ye,
          be,
          xe,
          v,
          y,
          b,
          x,
          S;
        t[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pe = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (me = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (he = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ge = (0, i.jsx)(`feOffset`, { dx: `1`, dy: `1` })),
            (_e = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.25` })),
            (ve = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ye = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21003`,
            })),
            (xe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (v = (0, i.jsx)(`feOffset`, { dx: `-1`, dy: `-1` })),
            (y = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (b = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (x = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.278431 0 0 0 0 0.572549 0 0 0 0 0.890196 0 0 0 0.5 0`,
            })),
            (S = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21003`,
              result: `effect2_innerShadow_14853_21003`,
            })),
            (t[27] = pe),
            (t[28] = me),
            (t[29] = he),
            (t[30] = ge),
            (t[31] = _e),
            (t[32] = ve),
            (t[33] = ye),
            (t[34] = be),
            (t[35] = xe),
            (t[36] = v),
            (t[37] = y),
            (t[38] = b),
            (t[39] = x),
            (t[40] = S))
          : ((pe = t[27]),
            (me = t[28]),
            (he = t[29]),
            (ge = t[30]),
            (_e = t[31]),
            (ve = t[32]),
            (ye = t[33]),
            (be = t[34]),
            (xe = t[35]),
            (v = t[36]),
            (y = t[37]),
            (b = t[38]),
            (x = t[39]),
            (S = t[40]));
        let C;
        t[41] === fe
          ? (C = t[42])
          : ((C = (0, i.jsxs)(`filter`, {
              id: fe,
              x: `8.76581`,
              y: `0.867432`,
              width: `9.06305`,
              height: `11.0496`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [pe, me, he, ge, _e, ve, ye, be, xe, v, y, b, x, S],
            })),
            (t[41] = fe),
            (t[42] = C));
        let Se = `${a}-filter1_f_14853_21003`,
          w,
          Ce,
          T;
        t[43] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ce = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (T = (0, i.jsx)(`feGaussianBlur`, {
              stdDeviation: `0.75`,
              result: `effect1_foregroundBlur_14853_21003`,
            })),
            (t[43] = w),
            (t[44] = Ce),
            (t[45] = T))
          : ((w = t[43]), (Ce = t[44]), (T = t[45]));
        let E;
        t[46] === Se
          ? (E = t[47])
          : ((E = (0, i.jsxs)(`filter`, {
              id: Se,
              x: `8.6665`,
              y: `2.75269`,
              width: `5.97363`,
              height: `9.44604`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [w, Ce, T],
            })),
            (t[46] = Se),
            (t[47] = E));
        let we = `${a}-filter2_iii_14853_21003`,
          D,
          Te,
          O,
          k,
          A,
          j,
          M,
          N,
          P,
          F,
          Ee,
          De,
          Oe,
          ke,
          Ae,
          je,
          Me,
          Ne,
          Pe,
          Fe;
        t[48] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Te = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (O = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (k = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (A = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (j = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (M = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (N = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21003`,
            })),
            (P = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (F = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (Ee = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
            (De = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Oe = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 0.824872 0 0 0 0 0.181378 0 0 0 1 0`,
            })),
            (ke = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21003`,
              result: `effect2_innerShadow_14853_21003`,
            })),
            (Ae = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (je = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (Me = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ne = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Pe = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 0.816968 0 0 0 0 0.196251 0 0 0 1 0`,
            })),
            (Fe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_21003`,
              result: `effect3_innerShadow_14853_21003`,
            })),
            (t[48] = D),
            (t[49] = Te),
            (t[50] = O),
            (t[51] = k),
            (t[52] = A),
            (t[53] = j),
            (t[54] = M),
            (t[55] = N),
            (t[56] = P),
            (t[57] = F),
            (t[58] = Ee),
            (t[59] = De),
            (t[60] = Oe),
            (t[61] = ke),
            (t[62] = Ae),
            (t[63] = je),
            (t[64] = Me),
            (t[65] = Ne),
            (t[66] = Pe),
            (t[67] = Fe))
          : ((D = t[48]),
            (Te = t[49]),
            (O = t[50]),
            (k = t[51]),
            (A = t[52]),
            (j = t[53]),
            (M = t[54]),
            (N = t[55]),
            (P = t[56]),
            (F = t[57]),
            (Ee = t[58]),
            (De = t[59]),
            (Oe = t[60]),
            (ke = t[61]),
            (Ae = t[62]),
            (je = t[63]),
            (Me = t[64]),
            (Ne = t[65]),
            (Pe = t[66]),
            (Fe = t[67]));
        let I;
        t[68] === we
          ? (I = t[69])
          : ((I = (0, i.jsxs)(`filter`, {
              id: we,
              x: `3.46216`,
              y: `1.01172`,
              width: `9.2757`,
              height: `11.3101`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                D,
                Te,
                O,
                k,
                A,
                j,
                M,
                N,
                P,
                F,
                Ee,
                De,
                Oe,
                ke,
                Ae,
                je,
                Me,
                Ne,
                Pe,
                Fe,
              ],
            })),
            (t[68] = we),
            (t[69] = I));
        let Ie = `${a}-filter3_ii_14853_21003`,
          L,
          Le,
          Re,
          ze,
          Be,
          Ve;
        t[70] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((L = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Le = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Re = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ze = (0, i.jsx)(`feOffset`, { dy: `2` })),
            (Be = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ve = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[70] = L),
            (t[71] = Le),
            (t[72] = Re),
            (t[73] = ze),
            (t[74] = Be),
            (t[75] = Ve))
          : ((L = t[70]),
            (Le = t[71]),
            (Re = t[72]),
            (ze = t[73]),
            (Be = t[74]),
            (Ve = t[75]));
        let R;
        t[76] === s.matrix0
          ? (R = t[77])
          : ((R = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[76] = s.matrix0),
            (t[77] = R));
        let He, z, Ue, We, Ge;
        t[78] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((He = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21003`,
            })),
            (z = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ue = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (We = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Ge = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[78] = He),
            (t[79] = z),
            (t[80] = Ue),
            (t[81] = We),
            (t[82] = Ge))
          : ((He = t[78]),
            (z = t[79]),
            (Ue = t[80]),
            (We = t[81]),
            (Ge = t[82]));
        let B;
        t[83] === s.matrix1
          ? (B = t[84])
          : ((B = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[83] = s.matrix1),
            (t[84] = B));
        let Ke;
        t[85] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ke = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21003`,
              result: `effect2_innerShadow_14853_21003`,
            })),
            (t[85] = Ke))
          : (Ke = t[85]);
        let V;
        t[86] !== Ie || t[87] !== R || t[88] !== B
          ? ((V = (0, i.jsxs)(`filter`, {
              id: Ie,
              x: `2.92639`,
              y: `6.78369`,
              width: `14.2816`,
              height: `13.0684`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [L, Le, Re, ze, Be, Ve, R, He, z, Ue, We, Ge, B, Ke],
            })),
            (t[86] = Ie),
            (t[87] = R),
            (t[88] = B),
            (t[89] = V))
          : (V = t[89]);
        let qe = `${a}-paint0_linear_14853_21003`,
          H,
          Je;
        t[90] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((H = (0, i.jsx)(`stop`, { stopColor: `#65BAFE` })),
            (Je = (0, i.jsx)(`stop`, {
              offset: `0.817308`,
              stopColor: `#4A9EF5`,
            })),
            (t[90] = H),
            (t[91] = Je))
          : ((H = t[90]), (Je = t[91]));
        let U;
        t[92] === qe
          ? (U = t[93])
          : ((U = (0, i.jsxs)(`linearGradient`, {
              id: qe,
              x1: `14.6161`,
              y1: `2.22481`,
              x2: `12.1614`,
              y2: `10.3114`,
              gradientUnits: `userSpaceOnUse`,
              children: [H, Je],
            })),
            (t[92] = qe),
            (t[93] = U));
        let Ye = `${a}-paint1_linear_14853_21003`,
          W,
          Xe,
          Ze;
        t[94] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((W = (0, i.jsx)(`stop`, { stopColor: `#FFE742` })),
            (Xe = (0, i.jsx)(`stop`, {
              offset: `0.427885`,
              stopColor: `#FFE236`,
            })),
            (Ze = (0, i.jsx)(`stop`, {
              offset: `0.817308`,
              stopColor: `#FFCD0F`,
            })),
            (t[94] = W),
            (t[95] = Xe),
            (t[96] = Ze))
          : ((W = t[94]), (Xe = t[95]), (Ze = t[96]));
        let G;
        t[97] === Ye
          ? (G = t[98])
          : ((G = (0, i.jsxs)(`linearGradient`, {
              id: Ye,
              x1: `7.42812`,
              y1: `1.76115`,
              x2: `9.06346`,
              y2: `11.0356`,
              gradientUnits: `userSpaceOnUse`,
              children: [W, Xe, Ze],
            })),
            (t[97] = Ye),
            (t[98] = G));
        let Qe = `${a}-paint2_linear_14853_21003`,
          K;
        t[99] === s.color0
          ? (K = t[100])
          : ((K = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[99] = s.color0),
            (t[100] = K));
        let q;
        t[101] === s.color1
          ? (q = t[102])
          : ((q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[101] = s.color1),
            (t[102] = q));
        let J;
        t[103] !== Qe || t[104] !== K || t[105] !== q
          ? ((J = (0, i.jsxs)(`linearGradient`, {
              id: Qe,
              x1: `10.3406`,
              y1: `9.73433`,
              x2: `10.3406`,
              y2: `17.6753`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (t[103] = Qe),
            (t[104] = K),
            (t[105] = q),
            (t[106] = J))
          : (J = t[106]);
        let Y = `${a}-eye-gradient`,
          X,
          $e;
        t[107] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            ($e = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[107] = X),
            (t[108] = $e))
          : ((X = t[107]), ($e = t[108]));
        let Z;
        t[109] === Y
          ? (Z = t[110])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: Y,
              x1: `0`,
              y1: `11.4429`,
              x2: `0`,
              y2: `15.3714`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, $e],
            })),
            (t[109] = Y),
            (t[110] = Z));
        let Q;
        t[111] !== C ||
        t[112] !== E ||
        t[113] !== I ||
        t[114] !== V ||
        t[115] !== U ||
        t[116] !== G ||
        t[117] !== J ||
        t[118] !== Z
          ? ((Q = (0, i.jsxs)(`defs`, { children: [C, E, I, V, U, G, J, Z] })),
            (t[111] = C),
            (t[112] = E),
            (t[113] = I),
            (t[114] = V),
            (t[115] = U),
            (t[116] = G),
            (t[117] = J),
            (t[118] = Z),
            (t[119] = Q))
          : (Q = t[119]);
        let $;
        return (
          t[120] !== r ||
          t[121] !== p ||
          t[122] !== h ||
          t[123] !== g ||
          t[124] !== _ ||
          t[125] !== u ||
          t[126] !== d ||
          t[127] !== Q
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [u, d, p, h, g, _, Q],
              })),
              (t[120] = r),
              (t[121] = p),
              (t[122] = h),
              (t[123] = g),
              (t[124] = _),
              (t[125] = u),
              (t[126] = d),
              (t[127] = Q),
              (t[128] = $))
            : ($ = t[128]),
          $
        );
      }));
  }))();
}
export { s as n, c as r, o as t };
//# sourceMappingURL=Kit-3e941e62fb8b.js.map
