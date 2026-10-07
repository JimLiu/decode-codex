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
          color0: `#D0D0D0`,
          color1: `#999999`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.3 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(143),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          re = `url(#${a}-clip0_11149_88506)`,
          ie = `url(#${a}-filter0_ii_11149_88506)`,
          c = `url(#${a}-paint0_linear_11149_88506)`,
          l;
        t[5] === c
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M29.6566 3.58675C31.7423 3.58703 33.6695 4.69854 34.7107 6.5057L37.3699 11.1222H42.7019C44.7851 11.1229 46.7119 12.2347 47.7537 14.0389L49.4079 16.9054C50.4494 18.7099 50.4494 20.9343 49.4079 22.7388L46.7397 27.353L49.4125 31.9673C50.4572 33.7726 50.4596 36.001 49.4171 37.8075L47.7628 40.6717C46.7209 42.4762 44.7946 43.5881 42.711 43.5884H37.379L34.7198 48.2049C33.6785 50.0122 31.7516 51.1284 29.6658 51.1284L26.3549 51.1261C24.2744 51.1256 22.3505 50.0166 21.3077 48.2163L18.6257 43.5884H13.2937C11.21 43.5882 9.2839 42.4762 8.24193 40.6717L6.58991 37.8075C5.54708 36.0011 5.54782 33.775 6.59219 31.9696L9.26276 27.3553L6.59903 22.7388C5.55713 20.934 5.55713 18.7102 6.59903 16.9054L8.25332 14.0389C9.29473 12.2354 11.2202 11.1235 13.3028 11.1222L18.6303 11.1177L21.2986 6.50114C22.3407 4.69654 24.2664 3.58447 26.3503 3.58447L29.6566 3.58675Z`,
              fill: c,
            })),
            (t[5] = c),
            (t[6] = l));
        let u;
        t[7] !== ie || t[8] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: ie, children: l })),
            (t[7] = ie),
            (t[8] = l),
            (t[9] = u))
          : (u = t[9]);
        let ae = `url(#${a}-filter1_ii_11149_88506)`,
          d = `url(#${a}-paint1_linear_11149_88506)`,
          f;
        t[10] === d
          ? (f = t[11])
          : ((f = (0, i.jsx)(`path`, {
              d: `M41.6794 27.9998C41.6794 35.5544 35.5547 41.679 28 41.6792C20.4452 41.6792 14.3206 35.5545 14.3206 27.9998C14.3207 20.4451 20.4453 14.3204 28 14.3204C35.5546 14.3205 41.6793 20.4452 41.6794 27.9998ZM43.8323 27.9998C43.8321 19.2562 36.7436 12.1676 28 12.1675C19.2563 12.1675 12.1679 19.2561 12.1677 27.9998C12.1677 36.7435 19.2562 43.832 28 43.832C36.7437 43.8319 43.8323 36.7434 43.8323 27.9998Z`,
              fill: d,
            })),
            (t[10] = d),
            (t[11] = f));
        let p;
        t[12] !== ae || t[13] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: ae, children: f })),
            (t[12] = ae),
            (t[13] = f),
            (t[14] = p))
          : (p = t[14]);
        let oe = `url(#${a}-filter2_ii_11149_88506)`,
          se;
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((se = { mixBlendMode: `multiply` }), (t[15] = se))
          : (se = t[15]);
        let m = `url(#${a}-paint2_linear_11149_88506)`,
          h;
        t[16] === m
          ? (h = t[17])
          : ((h = (0, i.jsx)(`path`, {
              d: `M41.6795 27.9998C41.6795 35.5545 35.5547 41.6791 28.0001 41.6792C20.4453 41.6792 14.3207 35.5546 14.3207 27.9998C14.3208 20.4451 20.4454 14.3204 28.0001 14.3204C35.5546 14.3205 41.6793 20.4452 41.6795 27.9998Z`,
              fill: m,
            })),
            (t[16] = m),
            (t[17] = h));
        let g;
        t[18] !== oe || t[19] !== h
          ? ((g = (0, i.jsx)(`g`, {
              opacity: `0.3`,
              filter: oe,
              style: se,
              children: h,
            })),
            (t[18] = oe),
            (t[19] = h),
            (t[20] = g))
          : (g = t[20]);
        let _ = `url(#${a}-paint3_linear_11149_88506)`,
          v;
        t[21] === _
          ? (v = t[22])
          : ((v = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M18.1379 25.714C18.1379 23.718 19.8562 21.9998 21.8522 21.9998C23.8483 21.9998 25.5665 23.718 25.5665 25.714V30.2855C25.5665 32.2815 23.8483 33.9998 21.8522 33.9998C19.8562 33.9998 18.1379 32.2815 18.1379 30.2855V25.714Z`,
              fill: _,
            })),
            (t[21] = _),
            (t[22] = v));
        let y = `url(#${a}-paint4_linear_11149_88506)`,
          b;
        t[23] === y
          ? (b = t[24])
          : ((b = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.7043 25.714C30.7043 23.718 32.4226 21.9998 34.4186 21.9998C36.4147 21.9998 38.1329 23.718 38.1329 25.714V30.2855C38.1329 32.2815 36.4147 33.9998 34.4186 33.9998C32.4226 33.9998 30.7043 32.2815 30.7043 30.2855V25.714Z`,
              fill: y,
            })),
            (t[23] = y),
            (t[24] = b));
        let ce, le;
        t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ce = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `21.8521`,
              cy: `25.7196`,
              rx: `1.66743`,
              ry: `1.66744`,
              fill: `#D9D9D9`,
            })),
            (le = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `34.3896`,
              cy: `25.7194`,
              rx: `1.66743`,
              ry: `1.66744`,
              fill: `#D9D9D9`,
            })),
            (t[25] = ce),
            (t[26] = le))
          : ((ce = t[25]), (le = t[26]));
        let x;
        t[27] !== p ||
        t[28] !== g ||
        t[29] !== v ||
        t[30] !== b ||
        t[31] !== re ||
        t[32] !== u
          ? ((x = (0, i.jsxs)(`g`, {
              clipPath: re,
              children: [u, p, g, v, b, ce, le],
            })),
            (t[27] = p),
            (t[28] = g),
            (t[29] = v),
            (t[30] = b),
            (t[31] = re),
            (t[32] = u),
            (t[33] = x))
          : (x = t[33]);
        let ue = `${a}-filter0_ii_11149_88506`,
          de,
          fe,
          S,
          pe,
          me,
          he;
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((de = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (fe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (S = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (pe = (0, i.jsx)(`feOffset`, {})),
            (me = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (he = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[34] = de),
            (t[35] = fe),
            (t[36] = S),
            (t[37] = pe),
            (t[38] = me),
            (t[39] = he))
          : ((de = t[34]),
            (fe = t[35]),
            (S = t[36]),
            (pe = t[37]),
            (me = t[38]),
            (he = t[39]));
        let C;
        t[40] === s.matrix0
          ? (C = t[41])
          : ((C = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[40] = s.matrix0),
            (t[41] = C));
        let ge, w, _e, T, ve;
        t[42] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ge = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88506`,
            })),
            (w = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (_e = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (T = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (ve = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[42] = ge),
            (t[43] = w),
            (t[44] = _e),
            (t[45] = T),
            (t[46] = ve))
          : ((ge = t[42]),
            (w = t[43]),
            (_e = t[44]),
            (T = t[45]),
            (ve = t[46]));
        let E;
        t[47] === s.matrix1
          ? (E = t[48])
          : ((E = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[47] = s.matrix1),
            (t[48] = E));
        let ye;
        t[49] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ye = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11149_88506`,
              result: `effect2_innerShadow_11149_88506`,
            })),
            (t[49] = ye))
          : (ye = t[49]);
        let D;
        t[50] !== ue || t[51] !== C || t[52] !== E
          ? ((D = (0, i.jsxs)(`filter`, {
              id: ue,
              x: `5.80835`,
              y: `1.58447`,
              width: `44.3892`,
              height: `49.5439`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [de, fe, S, pe, me, he, C, ge, w, _e, T, ve, E, ye],
            })),
            (t[50] = ue),
            (t[51] = C),
            (t[52] = E),
            (t[53] = D))
          : (D = t[53]);
        let be = `${a}-filter1_ii_11149_88506`,
          xe,
          Se,
          O,
          k,
          A,
          j;
        t[54] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((xe = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Se = (0, i.jsx)(`feBlend`, {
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
            (k = (0, i.jsx)(`feOffset`, {})),
            (A = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (j = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[54] = xe),
            (t[55] = Se),
            (t[56] = O),
            (t[57] = k),
            (t[58] = A),
            (t[59] = j))
          : ((xe = t[54]),
            (Se = t[55]),
            (O = t[56]),
            (k = t[57]),
            (A = t[58]),
            (j = t[59]));
        let M;
        t[60] === s.matrix0
          ? (M = t[61])
          : ((M = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[60] = s.matrix0),
            (t[61] = M));
        let Ce, N, we, P, Te;
        t[62] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ce = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88506`,
            })),
            (N = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (we = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (P = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Te = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[62] = Ce),
            (t[63] = N),
            (t[64] = we),
            (t[65] = P),
            (t[66] = Te))
          : ((Ce = t[62]),
            (N = t[63]),
            (we = t[64]),
            (P = t[65]),
            (Te = t[66]));
        let F;
        t[67] === s.matrix1
          ? (F = t[68])
          : ((F = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[67] = s.matrix1),
            (t[68] = F));
        let Ee;
        t[69] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ee = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11149_88506`,
              result: `effect2_innerShadow_11149_88506`,
            })),
            (t[69] = Ee))
          : (Ee = t[69]);
        let I;
        t[70] !== be || t[71] !== M || t[72] !== F
          ? ((I = (0, i.jsxs)(`filter`, {
              id: be,
              x: `12.1677`,
              y: `10.1675`,
              width: `31.6646`,
              height: `33.6646`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [xe, Se, O, k, A, j, M, Ce, N, we, P, Te, F, Ee],
            })),
            (t[70] = be),
            (t[71] = M),
            (t[72] = F),
            (t[73] = I))
          : (I = t[73]);
        let De = `${a}-filter2_ii_11149_88506`,
          Oe,
          ke,
          L,
          Ae,
          je,
          Me;
        t[74] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Oe = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ke = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (L = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ae = (0, i.jsx)(`feOffset`, {})),
            (je = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Me = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[74] = Oe),
            (t[75] = ke),
            (t[76] = L),
            (t[77] = Ae),
            (t[78] = je),
            (t[79] = Me))
          : ((Oe = t[74]),
            (ke = t[75]),
            (L = t[76]),
            (Ae = t[77]),
            (je = t[78]),
            (Me = t[79]));
        let R;
        t[80] === s.matrix0
          ? (R = t[81])
          : ((R = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[80] = s.matrix0),
            (t[81] = R));
        let Ne, z, Pe, B, Fe;
        t[82] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ne = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88506`,
            })),
            (z = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Pe = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (B = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[82] = Ne),
            (t[83] = z),
            (t[84] = Pe),
            (t[85] = B),
            (t[86] = Fe))
          : ((Ne = t[82]),
            (z = t[83]),
            (Pe = t[84]),
            (B = t[85]),
            (Fe = t[86]));
        let V;
        t[87] === s.matrix1
          ? (V = t[88])
          : ((V = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[87] = s.matrix1),
            (t[88] = V));
        let H;
        t[89] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((H = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11149_88506`,
              result: `effect2_innerShadow_11149_88506`,
            })),
            (t[89] = H))
          : (H = t[89]);
        let U;
        t[90] !== De || t[91] !== R || t[92] !== V
          ? ((U = (0, i.jsxs)(`filter`, {
              id: De,
              x: `14.3207`,
              y: `12.3204`,
              width: `27.3588`,
              height: `29.3588`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Oe, ke, L, Ae, je, Me, R, Ne, z, Pe, B, Fe, V, H],
            })),
            (t[90] = De),
            (t[91] = R),
            (t[92] = V),
            (t[93] = U))
          : (U = t[93]);
        let Ie = `${a}-paint0_linear_11149_88506`,
          W;
        t[94] === s.color0
          ? (W = t[95])
          : ((W = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[94] = s.color0),
            (t[95] = W));
        let G;
        t[96] === s.color1
          ? (G = t[97])
          : ((G = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[96] = s.color1),
            (t[97] = G));
        let K;
        t[98] !== Ie || t[99] !== W || t[100] !== G
          ? ((K = (0, i.jsxs)(`linearGradient`, {
              id: Ie,
              x1: `28.0029`,
              y1: `7.5`,
              x2: `28.0029`,
              y2: `50.1775`,
              gradientUnits: `userSpaceOnUse`,
              children: [W, G],
            })),
            (t[98] = Ie),
            (t[99] = W),
            (t[100] = G),
            (t[101] = K))
          : (K = t[101]);
        let Le = `${a}-paint1_linear_11149_88506`,
          q;
        t[102] === s.color0
          ? (q = t[103])
          : ((q = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[102] = s.color0),
            (t[103] = q));
        let J;
        t[104] === s.color1
          ? (J = t[105])
          : ((J = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[104] = s.color1),
            (t[105] = J));
        let Y;
        t[106] !== Le || t[107] !== q || t[108] !== J
          ? ((Y = (0, i.jsxs)(`linearGradient`, {
              id: Le,
              x1: `28`,
              y1: `41.2243`,
              x2: `28`,
              y2: `12.8008`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, J],
            })),
            (t[106] = Le),
            (t[107] = q),
            (t[108] = J),
            (t[109] = Y))
          : (Y = t[109]);
        let Re = `${a}-paint2_linear_11149_88506`,
          X;
        t[110] === s.color0
          ? (X = t[111])
          : ((X = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[110] = s.color0),
            (t[111] = X));
        let Z;
        t[112] === s.color1
          ? (Z = t[113])
          : ((Z = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[112] = s.color1),
            (t[113] = Z));
        let Q;
        t[114] !== Re || t[115] !== X || t[116] !== Z
          ? ((Q = (0, i.jsxs)(`linearGradient`, {
              id: Re,
              x1: `28.0001`,
              y1: `39.426`,
              x2: `28.0001`,
              y2: `14.8676`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, Z],
            })),
            (t[114] = Re),
            (t[115] = X),
            (t[116] = Z),
            (t[117] = Q))
          : (Q = t[117]);
        let $ = `${a}-paint3_linear_11149_88506`,
          ze,
          Be;
        t[118] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ze = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Be = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[118] = ze),
            (t[119] = Be))
          : ((ze = t[118]), (Be = t[119]));
        let Ve;
        t[120] === $
          ? (Ve = t[121])
          : ((Ve = (0, i.jsxs)(`linearGradient`, {
              id: $,
              x1: `21.8522`,
              y1: `21.9998`,
              x2: `21.8522`,
              y2: `33.9998`,
              gradientUnits: `userSpaceOnUse`,
              children: [ze, Be],
            })),
            (t[120] = $),
            (t[121] = Ve));
        let He = `${a}-paint4_linear_11149_88506`,
          Ue,
          We;
        t[122] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ue = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (We = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[122] = Ue),
            (t[123] = We))
          : ((Ue = t[122]), (We = t[123]));
        let Ge;
        t[124] === He
          ? (Ge = t[125])
          : ((Ge = (0, i.jsxs)(`linearGradient`, {
              id: He,
              x1: `34.4186`,
              y1: `21.9998`,
              x2: `34.4186`,
              y2: `33.9998`,
              gradientUnits: `userSpaceOnUse`,
              children: [Ue, We],
            })),
            (t[124] = He),
            (t[125] = Ge));
        let Ke = `${a}-clip0_11149_88506`,
          qe;
        t[126] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((qe = (0, i.jsx)(`path`, { d: `M0 0H56V56H0V0Z` })), (t[126] = qe))
          : (qe = t[126]);
        let Je;
        t[127] === Ke
          ? (Je = t[128])
          : ((Je = (0, i.jsx)(`clipPath`, { id: Ke, children: qe })),
            (t[127] = Ke),
            (t[128] = Je));
        let Ye;
        t[129] !== D ||
        t[130] !== I ||
        t[131] !== U ||
        t[132] !== K ||
        t[133] !== Y ||
        t[134] !== Q ||
        t[135] !== Ve ||
        t[136] !== Ge ||
        t[137] !== Je
          ? ((Ye = (0, i.jsxs)(`defs`, {
              children: [D, I, U, K, Y, Q, Ve, Ge, Je],
            })),
            (t[129] = D),
            (t[130] = I),
            (t[131] = U),
            (t[132] = K),
            (t[133] = Y),
            (t[134] = Q),
            (t[135] = Ve),
            (t[136] = Ge),
            (t[137] = Je),
            (t[138] = Ye))
          : (Ye = t[138]);
        let Xe;
        return (
          t[139] !== r || t[140] !== x || t[141] !== Ye
            ? ((Xe = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [x, Ye],
              })),
              (t[139] = r),
              (t[140] = x),
              (t[141] = Ye),
              (t[142] = Xe))
            : (Xe = t[142]),
          Xe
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
          re = `url(#${a}-filter0_ii_14853_21073)`,
          ie = `url(#${a}-paint0_linear_14853_21073)`,
          c;
        t[5] === ie
          ? (c = t[6])
          : ((c = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M10.5904 1.51253C11.3352 1.51263 12.0233 1.90952 12.3951 2.5548L13.3446 4.20322H15.2485C15.9924 4.20347 16.6804 4.60045 17.0523 5.24467L17.643 6.26823C18.0149 6.91253 18.0149 7.70682 17.643 8.35113L16.6903 9.99874L17.6447 11.6463C18.0177 12.291 18.0185 13.0866 17.6463 13.7317L17.0556 14.7544C16.6836 15.3988 15.9958 15.7958 15.2518 15.7959H13.3479L12.3983 17.4443C12.0265 18.0896 11.3385 18.4882 10.5937 18.4882L9.41149 18.4874C8.66862 18.4872 7.98165 18.0912 7.60929 17.4484L6.65164 15.7959H4.74773C4.0037 15.7958 3.31596 15.3988 2.94391 14.7544L2.35402 13.7317C1.98166 13.0867 1.98193 12.2918 2.35484 11.6472L3.30842 9.99955L2.35728 8.35113C1.98525 7.70671 1.98525 6.91265 2.35728 6.26823L2.94798 5.24467C3.31983 4.60068 4.00734 4.20369 4.75099 4.20322L6.65327 4.20159L7.60603 2.55317C7.97813 1.90881 8.66577 1.51172 9.40986 1.51172L10.5904 1.51253Z`,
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
        let u = `url(#${a}-filter1_ii_14853_21073)`,
          ae = `url(#${a}-paint1_linear_14853_21073)`,
          d;
        t[10] === ae
          ? (d = t[11])
          : ((d = (0, i.jsx)(`path`, {
              d: `M14.0666 9.99998C14.0666 12.2458 12.2458 14.0665 10 14.0665C7.75416 14.0665 5.93346 12.2458 5.93346 9.99998C5.9335 7.75416 7.75419 5.93342 10 5.93342C12.2458 5.93346 14.0665 7.75419 14.0666 9.99998ZM14.7066 9.99998C14.7065 7.40072 12.5993 5.29346 10 5.29342C7.40073 5.29342 5.2935 7.4007 5.29346 9.99998C5.29346 12.5993 7.4007 14.7065 10 14.7065C12.5993 14.7065 14.7066 12.5993 14.7066 9.99998Z`,
              fill: ae,
            })),
            (t[10] = ae),
            (t[11] = d));
        let f;
        t[12] !== u || t[13] !== d
          ? ((f = (0, i.jsx)(`g`, { filter: u, children: d })),
            (t[12] = u),
            (t[13] = d),
            (t[14] = f))
          : (f = t[14]);
        let p = `url(#${a}-filter2_ii_14853_21073)`,
          oe;
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((oe = { mixBlendMode: `multiply` }), (t[15] = oe))
          : (oe = t[15]);
        let se = `url(#${a}-paint2_linear_14853_21073)`,
          m;
        t[16] === se
          ? (m = t[17])
          : ((m = (0, i.jsx)(`path`, {
              d: `M14.0666 10.0001C14.0666 12.2459 12.2459 14.0666 10 14.0667C7.75418 14.0667 5.93347 12.2459 5.93347 10.0001C5.93351 7.75427 7.7542 5.93353 10 5.93353C12.2458 5.93357 14.0666 7.75429 14.0666 10.0001Z`,
              fill: se,
            })),
            (t[16] = se),
            (t[17] = m));
        let h;
        t[18] !== p || t[19] !== m
          ? ((h = (0, i.jsx)(`g`, {
              opacity: `0.3`,
              filter: p,
              style: oe,
              children: m,
            })),
            (t[18] = p),
            (t[19] = m),
            (t[20] = h))
          : (h = t[20]);
        let g = `url(#${a}-eye-gradient)`,
          _;
        t[21] === g
          ? (_ = t[22])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47782 9.18357C6.47782 8.47071 7.0915 7.85707 7.80436 7.85707C8.51725 7.85707 9.13089 8.47071 9.13089 9.18357V10.8162C9.13089 11.5291 8.51725 12.1428 7.80436 12.1428C7.0915 12.1428 6.47782 11.5291 6.47782 10.8162V9.18357Z`,
              fill: g,
            })),
            (t[21] = g),
            (t[22] = _));
        let v = `url(#${a}-eye-gradient)`,
          y;
        t[23] === v
          ? (y = t[24])
          : ((y = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.9658 9.18357C10.9658 8.47071 11.5795 7.85707 12.2924 7.85707C13.0053 7.85707 13.6189 8.47071 13.6189 9.18357V10.8162C13.6189 11.5291 13.0053 12.1428 12.2924 12.1428C11.5795 12.1428 10.9658 11.5291 10.9658 10.8162V9.18357Z`,
              fill: v,
            })),
            (t[23] = v),
            (t[24] = y));
        let b = `${a}-filter0_ii_14853_21073`,
          ce,
          le,
          x,
          ue,
          de,
          fe;
        t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ce = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (le = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (x = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ue = (0, i.jsx)(`feOffset`, {})),
            (de = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[25] = ce),
            (t[26] = le),
            (t[27] = x),
            (t[28] = ue),
            (t[29] = de),
            (t[30] = fe))
          : ((ce = t[25]),
            (le = t[26]),
            (x = t[27]),
            (ue = t[28]),
            (de = t[29]),
            (fe = t[30]));
        let S;
        t[31] === s.matrix0
          ? (S = t[32])
          : ((S = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[31] = s.matrix0),
            (t[32] = S));
        let pe, me, he, C, ge;
        t[33] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21073`,
            })),
            (me = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (he = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (C = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (ge = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[33] = pe),
            (t[34] = me),
            (t[35] = he),
            (t[36] = C),
            (t[37] = ge))
          : ((pe = t[33]),
            (me = t[34]),
            (he = t[35]),
            (C = t[36]),
            (ge = t[37]));
        let w;
        t[38] === s.matrix1
          ? (w = t[39])
          : ((w = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[38] = s.matrix1),
            (t[39] = w));
        let _e;
        t[40] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((_e = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21073`,
              result: `effect2_innerShadow_14853_21073`,
            })),
            (t[40] = _e))
          : (_e = t[40]);
        let T;
        t[41] !== b || t[42] !== S || t[43] !== w
          ? ((T = (0, i.jsxs)(`filter`, {
              id: b,
              x: `2.07495`,
              y: `-0.488281`,
              width: `15.85`,
              height: `18.9766`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ce, le, x, ue, de, fe, S, pe, me, he, C, ge, w, _e],
            })),
            (t[41] = b),
            (t[42] = S),
            (t[43] = w),
            (t[44] = T))
          : (T = t[44]);
        let ve = `${a}-filter1_ii_14853_21073`,
          E,
          ye,
          D,
          be,
          xe,
          Se;
        t[45] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((E = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ye = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (D = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (be = (0, i.jsx)(`feOffset`, {})),
            (xe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Se = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[45] = E),
            (t[46] = ye),
            (t[47] = D),
            (t[48] = be),
            (t[49] = xe),
            (t[50] = Se))
          : ((E = t[45]),
            (ye = t[46]),
            (D = t[47]),
            (be = t[48]),
            (xe = t[49]),
            (Se = t[50]));
        let O;
        t[51] === s.matrix0
          ? (O = t[52])
          : ((O = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[51] = s.matrix0),
            (t[52] = O));
        let k, A, j, M, Ce;
        t[53] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21073`,
            })),
            (A = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (M = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ce = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[53] = k),
            (t[54] = A),
            (t[55] = j),
            (t[56] = M),
            (t[57] = Ce))
          : ((k = t[53]), (A = t[54]), (j = t[55]), (M = t[56]), (Ce = t[57]));
        let N;
        t[58] === s.matrix1
          ? (N = t[59])
          : ((N = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[58] = s.matrix1),
            (t[59] = N));
        let we;
        t[60] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((we = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21073`,
              result: `effect2_innerShadow_14853_21073`,
            })),
            (t[60] = we))
          : (we = t[60]);
        let P;
        t[61] !== ve || t[62] !== O || t[63] !== N
          ? ((P = (0, i.jsxs)(`filter`, {
              id: ve,
              x: `5.29346`,
              y: `3.29346`,
              width: `9.41309`,
              height: `11.4131`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [E, ye, D, be, xe, Se, O, k, A, j, M, Ce, N, we],
            })),
            (t[61] = ve),
            (t[62] = O),
            (t[63] = N),
            (t[64] = P))
          : (P = t[64]);
        let Te = `${a}-filter2_ii_14853_21073`,
          F,
          Ee,
          I,
          De,
          Oe,
          ke;
        t[65] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((F = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ee = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (I = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (De = (0, i.jsx)(`feOffset`, {})),
            (Oe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (ke = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[65] = F),
            (t[66] = Ee),
            (t[67] = I),
            (t[68] = De),
            (t[69] = Oe),
            (t[70] = ke))
          : ((F = t[65]),
            (Ee = t[66]),
            (I = t[67]),
            (De = t[68]),
            (Oe = t[69]),
            (ke = t[70]));
        let L;
        t[71] === s.matrix0
          ? (L = t[72])
          : ((L = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[71] = s.matrix0),
            (t[72] = L));
        let Ae, je, Me, R, Ne;
        t[73] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ae = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21073`,
            })),
            (je = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Me = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (R = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ne = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[73] = Ae),
            (t[74] = je),
            (t[75] = Me),
            (t[76] = R),
            (t[77] = Ne))
          : ((Ae = t[73]),
            (je = t[74]),
            (Me = t[75]),
            (R = t[76]),
            (Ne = t[77]));
        let z;
        t[78] === s.matrix1
          ? (z = t[79])
          : ((z = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[78] = s.matrix1),
            (t[79] = z));
        let Pe;
        t[80] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Pe = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21073`,
              result: `effect2_innerShadow_14853_21073`,
            })),
            (t[80] = Pe))
          : (Pe = t[80]);
        let B;
        t[81] !== Te || t[82] !== L || t[83] !== z
          ? ((B = (0, i.jsxs)(`filter`, {
              id: Te,
              x: `5.93347`,
              y: `3.93359`,
              width: `8.13318`,
              height: `10.1331`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [F, Ee, I, De, Oe, ke, L, Ae, je, Me, R, Ne, z, Pe],
            })),
            (t[81] = Te),
            (t[82] = L),
            (t[83] = z),
            (t[84] = B))
          : (B = t[84]);
        let Fe = `${a}-paint0_linear_14853_21073`,
          V;
        t[85] === s.color0
          ? (V = t[86])
          : ((V = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[85] = s.color0),
            (t[86] = V));
        let H;
        t[87] === s.color1
          ? (H = t[88])
          : ((H = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[87] = s.color1),
            (t[88] = H));
        let U;
        t[89] !== Fe || t[90] !== V || t[91] !== H
          ? ((U = (0, i.jsxs)(`linearGradient`, {
              id: Fe,
              x1: `9.99995`,
              y1: `2.90983`,
              x2: `9.99995`,
              y2: `18.1487`,
              gradientUnits: `userSpaceOnUse`,
              children: [V, H],
            })),
            (t[89] = Fe),
            (t[90] = V),
            (t[91] = H),
            (t[92] = U))
          : (U = t[92]);
        let Ie = `${a}-paint1_linear_14853_21073`,
          W;
        t[93] === s.color0
          ? (W = t[94])
          : ((W = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[93] = s.color0),
            (t[94] = W));
        let G;
        t[95] === s.color1
          ? (G = t[96])
          : ((G = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[95] = s.color1),
            (t[96] = G));
        let K;
        t[97] !== Ie || t[98] !== W || t[99] !== G
          ? ((K = (0, i.jsxs)(`linearGradient`, {
              id: Ie,
              x1: `10`,
              y1: `13.9313`,
              x2: `10`,
              y2: `5.48168`,
              gradientUnits: `userSpaceOnUse`,
              children: [W, G],
            })),
            (t[97] = Ie),
            (t[98] = W),
            (t[99] = G),
            (t[100] = K))
          : (K = t[100]);
        let Le = `${a}-paint2_linear_14853_21073`,
          q;
        t[101] === s.color0
          ? (q = t[102])
          : ((q = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[101] = s.color0),
            (t[102] = q));
        let J;
        t[103] === s.color1
          ? (J = t[104])
          : ((J = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[103] = s.color1),
            (t[104] = J));
        let Y;
        t[105] !== Le || t[106] !== q || t[107] !== J
          ? ((Y = (0, i.jsxs)(`linearGradient`, {
              id: Le,
              x1: `10`,
              y1: `13.3968`,
              x2: `10`,
              y2: `6.09619`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, J],
            })),
            (t[105] = Le),
            (t[106] = q),
            (t[107] = J),
            (t[108] = Y))
          : (Y = t[108]);
        let Re = `${a}-eye-gradient`,
          X,
          Z;
        t[109] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Z = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[109] = X),
            (t[110] = Z))
          : ((X = t[109]), (Z = t[110]));
        let Q;
        t[111] === Re
          ? (Q = t[112])
          : ((Q = (0, i.jsxs)(`linearGradient`, {
              id: Re,
              x1: `0`,
              y1: `7.85707`,
              x2: `0`,
              y2: `12.1428`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, Z],
            })),
            (t[111] = Re),
            (t[112] = Q));
        let $;
        t[113] !== T ||
        t[114] !== P ||
        t[115] !== B ||
        t[116] !== U ||
        t[117] !== K ||
        t[118] !== Y ||
        t[119] !== Q
          ? (($ = (0, i.jsxs)(`defs`, { children: [T, P, B, U, K, Y, Q] })),
            (t[113] = T),
            (t[114] = P),
            (t[115] = B),
            (t[116] = U),
            (t[117] = K),
            (t[118] = Y),
            (t[119] = Q),
            (t[120] = $))
          : ($ = t[120]);
        let ze;
        return (
          t[121] !== r ||
          t[122] !== h ||
          t[123] !== _ ||
          t[124] !== y ||
          t[125] !== l ||
          t[126] !== $ ||
          t[127] !== f
            ? ((ze = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [l, f, h, _, y, $],
              })),
              (t[121] = r),
              (t[122] = h),
              (t[123] = _),
              (t[124] = y),
              (t[125] = l),
              (t[126] = $),
              (t[127] = f),
              (t[128] = ze))
            : (ze = t[128]),
          ze
        );
      }));
  }))();
}
export { s as n, re as r, o as t };
//# sourceMappingURL=Whirr-80aa0ebcc8ea.js.map
