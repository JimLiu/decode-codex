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
          color0: `#FFE742`,
          color1: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.898039 0 0 0 0 0.772549 0 0 0 0 0.470588 0 0 0 0.35 0`,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FA6062`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.541556 0 0 0 0 0.495051 0 0 0 0.35 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.79802 0 0 0 0 0.495051 0 0 0 0.35 0`,
        },
        green: {
          color0: `#A9E597`,
          color1: `#7DCC60`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.681574 0 0 0 0 0.833569 0 0 0 0 0.698256 0 0 0 0.35 0`,
        },
        blue: {
          color0: `#7CB6FF`,
          color1: `#3689EB`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.643405 0 0 0 0 0.799358 0 0 0 0 1 0 0 0 0.35 0`,
        },
        purple: {
          color0: `#B99EF8`,
          color1: `#A47AF5`,
          matrix0: `0 0 0 0 0.921828 0 0 0 0 0.8487 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.827993 0 0 0 0 0.513744 0 0 0 0 0.973621 0 0 0 0.35 0`,
        },
        pink: {
          color0: `#F886B7`,
          color1: `#EE569F`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.8487 0 0 0 0 0.904315 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.973621 0 0 0 0 0.513744 0 0 0 0 0.713308 0 0 0 0.35 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(147),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_ii_11102_3518)`,
          re = `url(#${a}-paint0_linear_11102_3518)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              d: `M37.7408 7C43.1211 7 46.5938 10.4618 46.5938 15.8421V40.1579C46.5938 45.5382 43.1211 49 37.7408 49H17.8217C12.4414 49 8.96875 45.5382 8.96875 40.1579V15.8421C8.96875 10.4618 12.4414 7 17.8217 7H37.7408Z`,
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
        let ie = `url(#${a}-filter1_di_11102_3518)`,
          ae = `url(#${a}-paint1_linear_11102_3518)`,
          d;
        t[10] === ae
          ? (d = t[11])
          : ((d = (0, i.jsx)(`path`, {
              d: `M34.3458 7.00031C34.3458 5.6699 35.2032 4.81254 36.5336 4.81254C37.864 4.81254 38.7214 5.6699 38.7214 7.00031V11.3758C38.7214 12.7062 37.864 13.5636 36.5336 13.5636C35.2032 13.5636 34.3458 12.7062 34.3458 11.3758V7.00031Z`,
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
        let oe = `url(#${a}-filter2_di_11102_3518)`,
          se = `url(#${a}-paint2_linear_11102_3518)`,
          p;
        t[15] === se
          ? (p = t[16])
          : ((p = (0, i.jsx)(`path`, {
              d: `M25.5938 7.00031C25.5938 5.6699 26.4511 4.81254 27.7815 4.81254C29.1119 4.81254 29.9693 5.6699 29.9693 7.00031V11.3758C29.9693 12.7062 29.1119 13.5636 27.7815 13.5636C26.4511 13.5636 25.5938 12.7062 25.5938 11.3758V7.00031Z`,
              fill: se,
            })),
            (t[15] = se),
            (t[16] = p));
        let m;
        t[17] !== oe || t[18] !== p
          ? ((m = (0, i.jsx)(`g`, { filter: oe, children: p })),
            (t[17] = oe),
            (t[18] = p),
            (t[19] = m))
          : (m = t[19]);
        let ce = `url(#${a}-filter3_di_11102_3518)`,
          le = `url(#${a}-paint3_linear_11102_3518)`,
          h;
        t[20] === le
          ? (h = t[21])
          : ((h = (0, i.jsx)(`path`, {
              d: `M16.8438 7.00031C16.8438 5.6699 17.7011 4.81254 19.0315 4.81254C20.3619 4.81254 21.2193 5.6699 21.2193 7.00031V11.3758C21.2193 12.7062 20.3619 13.5636 19.0315 13.5636C17.7011 13.5636 16.8438 12.7062 16.8438 11.3758V7.00031Z`,
              fill: le,
            })),
            (t[20] = le),
            (t[21] = h));
        let g;
        t[22] !== ce || t[23] !== h
          ? ((g = (0, i.jsx)(`g`, { filter: ce, children: h })),
            (t[22] = ce),
            (t[23] = h),
            (t[24] = g))
          : (g = t[24]);
        let ue = `url(#${a}-paint4_linear_11102_3518)`,
          _;
        t[25] === ue
          ? (_ = t[26])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M18.7812 27.8684C18.7812 26.0387 20.3493 24.4636 22.1709 24.4636C23.9925 24.4636 25.5605 26.0387 25.5605 27.8684V32.0589C25.5605 33.8886 23.9925 35.4636 22.1709 35.4636C20.3493 35.4636 18.7812 33.8886 18.7812 32.0589V27.8684Z`,
              fill: ue,
            })),
            (t[25] = ue),
            (t[26] = _));
        let de = `url(#${a}-paint5_linear_11102_3518)`,
          v;
        t[27] === de
          ? (v = t[28])
          : ((v = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.0021 27.8684C30.0021 26.0387 31.5701 24.4636 33.3917 24.4636C35.2133 24.4636 36.7813 26.0387 36.7813 27.8684V32.0589C36.7813 33.8886 35.2133 35.4636 33.3917 35.4636C31.5701 35.4636 30.0021 33.8886 30.0021 32.0589V27.8684Z`,
              fill: de,
            })),
            (t[27] = de),
            (t[28] = v));
        let fe, pe;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((fe = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.1707`,
              cy: `27.8735`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (pe = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.3652`,
              cy: `27.8735`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[29] = fe),
            (t[30] = pe))
          : ((fe = t[29]), (pe = t[30]));
        let me = `${a}-filter0_ii_11102_3518`,
          he,
          ge,
          _e,
          ve,
          y,
          b;
        t[31] === Symbol.for(`react.memo_cache_sentinel`)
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
            (ve = (0, i.jsx)(`feOffset`, { dx: `-2`, dy: `2` })),
            (y = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (b = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[31] = he),
            (t[32] = ge),
            (t[33] = _e),
            (t[34] = ve),
            (t[35] = y),
            (t[36] = b))
          : ((he = t[31]),
            (ge = t[32]),
            (_e = t[33]),
            (ve = t[34]),
            (y = t[35]),
            (b = t[36]));
        let x;
        t[37] === s.matrix0
          ? (x = t[38])
          : ((x = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[37] = s.matrix0),
            (t[38] = x));
        let S, C, w, T, E;
        t[39] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3518`,
            })),
            (C = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (w = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (T = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (E = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[39] = S),
            (t[40] = C),
            (t[41] = w),
            (t[42] = T),
            (t[43] = E))
          : ((S = t[39]), (C = t[40]), (w = t[41]), (T = t[42]), (E = t[43]));
        let D;
        t[44] === s.matrix1
          ? (D = t[45])
          : ((D = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[44] = s.matrix1),
            (t[45] = D));
        let ye;
        t[46] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ye = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3518`,
              result: `effect2_innerShadow_11102_3518`,
            })),
            (t[46] = ye))
          : (ye = t[46]);
        let O;
        t[47] !== me || t[48] !== x || t[49] !== D
          ? ((O = (0, i.jsxs)(`filter`, {
              id: me,
              x: `6.96875`,
              y: `5`,
              width: `39.625`,
              height: `46`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [he, ge, _e, ve, y, b, x, S, C, w, T, E, D, ye],
            })),
            (t[47] = me),
            (t[48] = x),
            (t[49] = D),
            (t[50] = O))
          : (O = t[50]);
        let be = `${a}-filter1_di_11102_3518`,
          k,
          A,
          j,
          M,
          N,
          P,
          F,
          xe,
          I,
          L,
          R,
          z,
          B,
          V;
        t[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (A = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (M = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (N = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (P = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.856126 0 0 0 0 0.764187 0 0 0 0 0.539179 0 0 0 1 0`,
            })),
            (F = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3518`,
            })),
            (xe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3518`,
              result: `shape`,
            })),
            (I = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (L = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (R = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (z = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (B = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0`,
            })),
            (V = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3518`,
            })),
            (t[51] = k),
            (t[52] = A),
            (t[53] = j),
            (t[54] = M),
            (t[55] = N),
            (t[56] = P),
            (t[57] = F),
            (t[58] = xe),
            (t[59] = I),
            (t[60] = L),
            (t[61] = R),
            (t[62] = z),
            (t[63] = B),
            (t[64] = V))
          : ((k = t[51]),
            (A = t[52]),
            (j = t[53]),
            (M = t[54]),
            (N = t[55]),
            (P = t[56]),
            (F = t[57]),
            (xe = t[58]),
            (I = t[59]),
            (L = t[60]),
            (R = t[61]),
            (z = t[62]),
            (B = t[63]),
            (V = t[64]));
        let H;
        t[65] === be
          ? (H = t[66])
          : ((H = (0, i.jsxs)(`filter`, {
              id: be,
              x: `33.3458`,
              y: `3.8125`,
              width: `6.37549`,
              height: `11.2511`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [k, A, j, M, N, P, F, xe, I, L, R, z, B, V],
            })),
            (t[65] = be),
            (t[66] = H));
        let Se = `${a}-filter2_di_11102_3518`,
          U,
          Ce,
          we,
          Te,
          Ee,
          De,
          Oe,
          ke,
          Ae,
          je,
          W,
          Me,
          G,
          K;
        t[67] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((U = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ce = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (we = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (Te = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ee = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (De = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.856126 0 0 0 0 0.764187 0 0 0 0 0.539179 0 0 0 1 0`,
            })),
            (Oe = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3518`,
            })),
            (ke = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3518`,
              result: `shape`,
            })),
            (Ae = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (je = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (W = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Me = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (G = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0`,
            })),
            (K = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3518`,
            })),
            (t[67] = U),
            (t[68] = Ce),
            (t[69] = we),
            (t[70] = Te),
            (t[71] = Ee),
            (t[72] = De),
            (t[73] = Oe),
            (t[74] = ke),
            (t[75] = Ae),
            (t[76] = je),
            (t[77] = W),
            (t[78] = Me),
            (t[79] = G),
            (t[80] = K))
          : ((U = t[67]),
            (Ce = t[68]),
            (we = t[69]),
            (Te = t[70]),
            (Ee = t[71]),
            (De = t[72]),
            (Oe = t[73]),
            (ke = t[74]),
            (Ae = t[75]),
            (je = t[76]),
            (W = t[77]),
            (Me = t[78]),
            (G = t[79]),
            (K = t[80]));
        let q;
        t[81] === Se
          ? (q = t[82])
          : ((q = (0, i.jsxs)(`filter`, {
              id: Se,
              x: `24.5938`,
              y: `3.8125`,
              width: `6.37549`,
              height: `11.2511`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [U, Ce, we, Te, Ee, De, Oe, ke, Ae, je, W, Me, G, K],
            })),
            (t[81] = Se),
            (t[82] = q));
        let Ne = `${a}-filter3_di_11102_3518`,
          Pe,
          Fe,
          J,
          Ie,
          Le,
          Re,
          Y,
          ze,
          Be,
          Ve,
          X,
          He,
          Ue,
          We;
        t[83] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Pe = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Fe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (J = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (Ie = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Le = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (Re = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.856126 0 0 0 0 0.764187 0 0 0 0 0.539179 0 0 0 1 0`,
            })),
            (Y = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3518`,
            })),
            (ze = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3518`,
              result: `shape`,
            })),
            (Be = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ve = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (X = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (He = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ue = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0`,
            })),
            (We = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3518`,
            })),
            (t[83] = Pe),
            (t[84] = Fe),
            (t[85] = J),
            (t[86] = Ie),
            (t[87] = Le),
            (t[88] = Re),
            (t[89] = Y),
            (t[90] = ze),
            (t[91] = Be),
            (t[92] = Ve),
            (t[93] = X),
            (t[94] = He),
            (t[95] = Ue),
            (t[96] = We))
          : ((Pe = t[83]),
            (Fe = t[84]),
            (J = t[85]),
            (Ie = t[86]),
            (Le = t[87]),
            (Re = t[88]),
            (Y = t[89]),
            (ze = t[90]),
            (Be = t[91]),
            (Ve = t[92]),
            (X = t[93]),
            (He = t[94]),
            (Ue = t[95]),
            (We = t[96]));
        let Z;
        t[97] === Ne
          ? (Z = t[98])
          : ((Z = (0, i.jsxs)(`filter`, {
              id: Ne,
              x: `15.8438`,
              y: `3.8125`,
              width: `6.37549`,
              height: `11.2511`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Pe, Fe, J, Ie, Le, Re, Y, ze, Be, Ve, X, He, Ue, We],
            })),
            (t[97] = Ne),
            (t[98] = Z));
        let Q = `${a}-paint0_linear_11102_3518`,
          $;
        t[99] === s.color0
          ? ($ = t[100])
          : (($ = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[99] = s.color0),
            (t[100] = $));
        let Ge;
        t[101] === s.color1
          ? (Ge = t[102])
          : ((Ge = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[101] = s.color1),
            (t[102] = Ge));
        let Ke;
        t[103] !== Q || t[104] !== $ || t[105] !== Ge
          ? ((Ke = (0, i.jsxs)(`linearGradient`, {
              id: Q,
              x1: `27.7812`,
              y1: `20.2652`,
              x2: `27.7812`,
              y2: `48.16`,
              gradientUnits: `userSpaceOnUse`,
              children: [$, Ge],
            })),
            (t[103] = Q),
            (t[104] = $),
            (t[105] = Ge),
            (t[106] = Ke))
          : (Ke = t[106]);
        let qe = `${a}-paint1_linear_11102_3518`,
          Je,
          Ye;
        t[107] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Je = (0, i.jsx)(`stop`, { stopColor: `#EFEFEF` })),
            (Ye = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#CCCDC9` })),
            (t[107] = Je),
            (t[108] = Ye))
          : ((Je = t[107]), (Ye = t[108]));
        let Xe;
        t[109] === qe
          ? (Xe = t[110])
          : ((Xe = (0, i.jsxs)(`linearGradient`, {
              id: qe,
              x1: `36.5313`,
              y1: `4.81253`,
              x2: `36.5313`,
              y2: `13.125`,
              gradientUnits: `userSpaceOnUse`,
              children: [Je, Ye],
            })),
            (t[109] = qe),
            (t[110] = Xe));
        let Ze = `${a}-paint2_linear_11102_3518`,
          Qe,
          $e;
        t[111] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Qe = (0, i.jsx)(`stop`, { stopColor: `#EFEFEF` })),
            ($e = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#CCCDC9` })),
            (t[111] = Qe),
            (t[112] = $e))
          : ((Qe = t[111]), ($e = t[112]));
        let et;
        t[113] === Ze
          ? (et = t[114])
          : ((et = (0, i.jsxs)(`linearGradient`, {
              id: Ze,
              x1: `27.7792`,
              y1: `4.81253`,
              x2: `27.7792`,
              y2: `13.125`,
              gradientUnits: `userSpaceOnUse`,
              children: [Qe, $e],
            })),
            (t[113] = Ze),
            (t[114] = et));
        let tt = `${a}-paint3_linear_11102_3518`,
          nt,
          rt;
        t[115] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((nt = (0, i.jsx)(`stop`, { stopColor: `#EFEFEF` })),
            (rt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#CCCDC9` })),
            (t[115] = nt),
            (t[116] = rt))
          : ((nt = t[115]), (rt = t[116]));
        let it;
        t[117] === tt
          ? (it = t[118])
          : ((it = (0, i.jsxs)(`linearGradient`, {
              id: tt,
              x1: `19.0292`,
              y1: `4.81253`,
              x2: `19.0292`,
              y2: `13.125`,
              gradientUnits: `userSpaceOnUse`,
              children: [nt, rt],
            })),
            (t[117] = tt),
            (t[118] = it));
        let at = `${a}-paint4_linear_11102_3518`,
          ot,
          st;
        t[119] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ot = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (st = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[119] = ot),
            (t[120] = st))
          : ((ot = t[119]), (st = t[120]));
        let ct;
        t[121] === at
          ? (ct = t[122])
          : ((ct = (0, i.jsxs)(`linearGradient`, {
              id: at,
              x1: `22.1709`,
              y1: `24.4636`,
              x2: `22.1709`,
              y2: `35.4636`,
              gradientUnits: `userSpaceOnUse`,
              children: [ot, st],
            })),
            (t[121] = at),
            (t[122] = ct));
        let lt = `${a}-paint5_linear_11102_3518`,
          ut,
          dt;
        t[123] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ut = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (dt = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[123] = ut),
            (t[124] = dt))
          : ((ut = t[123]), (dt = t[124]));
        let ft;
        t[125] === lt
          ? (ft = t[126])
          : ((ft = (0, i.jsxs)(`linearGradient`, {
              id: lt,
              x1: `33.3917`,
              y1: `24.4636`,
              x2: `33.3917`,
              y2: `35.4636`,
              gradientUnits: `userSpaceOnUse`,
              children: [ut, dt],
            })),
            (t[125] = lt),
            (t[126] = ft));
        let pt;
        t[127] !== it ||
        t[128] !== ct ||
        t[129] !== ft ||
        t[130] !== O ||
        t[131] !== H ||
        t[132] !== q ||
        t[133] !== Z ||
        t[134] !== Ke ||
        t[135] !== Xe ||
        t[136] !== et
          ? ((pt = (0, i.jsxs)(`defs`, {
              children: [O, H, q, Z, Ke, Xe, et, it, ct, ft],
            })),
            (t[127] = it),
            (t[128] = ct),
            (t[129] = ft),
            (t[130] = O),
            (t[131] = H),
            (t[132] = q),
            (t[133] = Z),
            (t[134] = Ke),
            (t[135] = Xe),
            (t[136] = et),
            (t[137] = pt))
          : (pt = t[137]);
        let mt;
        return (
          t[138] !== r ||
          t[139] !== pt ||
          t[140] !== m ||
          t[141] !== g ||
          t[142] !== _ ||
          t[143] !== v ||
          t[144] !== u ||
          t[145] !== f
            ? ((mt = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [u, f, m, g, _, v, fe, pe, pt],
              })),
              (t[138] = r),
              (t[139] = pt),
              (t[140] = m),
              (t[141] = g),
              (t[142] = _),
              (t[143] = v),
              (t[144] = u),
              (t[145] = f),
              (t[146] = mt))
            : (mt = t[146]),
          mt
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(122),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_ii_14853_20888)`,
          re = `url(#${a}-paint0_linear_14853_20888)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              d: `M13.4789 2.5C15.4004 2.5 16.6406 3.73636 16.6406 5.65789V14.3421C16.6406 16.2636 15.4004 17.5 13.4789 17.5H6.36489C4.44336 17.5 3.20312 16.2636 3.20312 14.3421V5.65789C3.20312 3.73636 4.44336 2.5 6.36489 2.5H13.4789Z`,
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
        let ie = `url(#${a}-filter1_i_14853_20888)`,
          ae = `url(#${a}-paint1_linear_14853_20888)`,
          d;
        t[10] === ae
          ? (d = t[11])
          : ((d = (0, i.jsx)(`path`, {
              d: `M12.2664 2.50021C12.2664 2.02506 12.5726 1.71886 13.0477 1.71886C13.5228 1.71886 13.829 2.02506 13.829 2.50021V4.31289C13.829 4.78804 13.5228 5.09424 13.0477 5.09424C12.5726 5.09424 12.2664 4.78804 12.2664 4.31289V2.50021Z`,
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
        let oe = `url(#${a}-filter2_i_14853_20888)`,
          se = `url(#${a}-paint2_linear_14853_20888)`,
          p;
        t[15] === se
          ? (p = t[16])
          : ((p = (0, i.jsx)(`path`, {
              d: `M9.14062 2.50021C9.14062 2.02506 9.44682 1.71886 9.92197 1.71886C10.3971 1.71886 10.7033 2.02506 10.7033 2.50021V4.31289C10.7033 4.78804 10.3971 5.09424 9.92197 5.09424C9.44682 5.09424 9.14062 4.78804 9.14062 4.31289V2.50021Z`,
              fill: se,
            })),
            (t[15] = se),
            (t[16] = p));
        let m;
        t[17] !== oe || t[18] !== p
          ? ((m = (0, i.jsx)(`g`, { filter: oe, children: p })),
            (t[17] = oe),
            (t[18] = p),
            (t[19] = m))
          : (m = t[19]);
        let ce = `url(#${a}-filter3_i_14853_20888)`,
          le = `url(#${a}-paint3_linear_14853_20888)`,
          h;
        t[20] === le
          ? (h = t[21])
          : ((h = (0, i.jsx)(`path`, {
              d: `M6.01562 2.50021C6.01562 2.02506 6.32182 1.71886 6.79697 1.71886C7.27211 1.71886 7.57831 2.02506 7.57831 2.50021V4.31289C7.57831 4.78804 7.27211 5.09424 6.79697 5.09424C6.32182 5.09424 6.01562 4.78804 6.01562 4.31289V2.50021Z`,
              fill: le,
            })),
            (t[20] = le),
            (t[21] = h));
        let g;
        t[22] !== ce || t[23] !== h
          ? ((g = (0, i.jsx)(`g`, { filter: ce, children: h })),
            (t[22] = ce),
            (t[23] = h),
            (t[24] = g))
          : (g = t[24]);
        let ue = `url(#${a}-eye-gradient)`,
          _;
        t[25] === ue
          ? (_ = t[26])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.39844 9.60764C6.39844 8.85137 6.95803 8.25 7.71431 8.25C8.47058 8.25 9.03018 8.85137 9.03018 9.60764V11.2786C9.03018 12.0349 8.47058 12.6362 7.71431 12.6362C6.95803 12.6362 6.39844 12.0349 6.39844 11.2786V9.60764Z`,
              fill: ue,
            })),
            (t[25] = ue),
            (t[26] = _));
        let de = `url(#${a}-eye-gradient)`,
          v;
        t[27] === de
          ? (v = t[28])
          : ((v = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8145 9.60764C10.8145 8.85137 11.374 8.25 12.1303 8.25C12.8866 8.25 13.4462 8.85137 13.4462 9.60764V11.2786C13.4462 12.0349 12.8866 12.6362 12.1303 12.6362C11.374 12.6362 10.8145 12.0349 10.8145 11.2786V9.60764Z`,
              fill: de,
            })),
            (t[27] = de),
            (t[28] = v));
        let fe = `${a}-filter0_ii_14853_20888`,
          pe,
          me,
          he,
          ge,
          _e,
          ve;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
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
            (ge = (0, i.jsx)(`feOffset`, { dx: `-0.5`, dy: `0.5` })),
            (_e = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ve = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[29] = pe),
            (t[30] = me),
            (t[31] = he),
            (t[32] = ge),
            (t[33] = _e),
            (t[34] = ve))
          : ((pe = t[29]),
            (me = t[30]),
            (he = t[31]),
            (ge = t[32]),
            (_e = t[33]),
            (ve = t[34]));
        let y;
        t[35] === s.matrix0
          ? (y = t[36])
          : ((y = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[35] = s.matrix0),
            (t[36] = y));
        let b, x, S, C, w;
        t[37] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((b = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20888`,
            })),
            (x = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (S = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (C = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (w = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[37] = b),
            (t[38] = x),
            (t[39] = S),
            (t[40] = C),
            (t[41] = w))
          : ((b = t[37]), (x = t[38]), (S = t[39]), (C = t[40]), (w = t[41]));
        let T;
        t[42] === s.matrix1
          ? (T = t[43])
          : ((T = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[42] = s.matrix1),
            (t[43] = T));
        let E;
        t[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((E = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20888`,
              result: `effect2_innerShadow_14853_20888`,
            })),
            (t[44] = E))
          : (E = t[44]);
        let D;
        t[45] !== fe || t[46] !== y || t[47] !== T
          ? ((D = (0, i.jsxs)(`filter`, {
              id: fe,
              x: `2.70312`,
              y: `2`,
              width: `13.9375`,
              height: `16`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [pe, me, he, ge, _e, ve, y, b, x, S, C, w, T, E],
            })),
            (t[45] = fe),
            (t[46] = y),
            (t[47] = T),
            (t[48] = D))
          : (D = t[48]);
        let ye = `${a}-filter1_i_14853_20888`,
          O,
          be,
          k,
          A,
          j,
          M,
          N,
          P;
        t[49] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (k = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (A = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (j = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (M = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (N = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0`,
            })),
            (P = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20888`,
            })),
            (t[49] = O),
            (t[50] = be),
            (t[51] = k),
            (t[52] = A),
            (t[53] = j),
            (t[54] = M),
            (t[55] = N),
            (t[56] = P))
          : ((O = t[49]),
            (be = t[50]),
            (k = t[51]),
            (A = t[52]),
            (j = t[53]),
            (M = t[54]),
            (N = t[55]),
            (P = t[56]));
        let F;
        t[57] === ye
          ? (F = t[58])
          : ((F = (0, i.jsxs)(`filter`, {
              id: ye,
              x: `12.2664`,
              y: `1.21875`,
              width: `1.56268`,
              height: `3.87549`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [O, be, k, A, j, M, N, P],
            })),
            (t[57] = ye),
            (t[58] = F));
        let xe = `${a}-filter2_i_14853_20888`,
          I,
          L,
          R,
          z,
          B,
          V,
          H,
          Se;
        t[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((I = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (L = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (R = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (z = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (B = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (V = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (H = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0`,
            })),
            (Se = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20888`,
            })),
            (t[59] = I),
            (t[60] = L),
            (t[61] = R),
            (t[62] = z),
            (t[63] = B),
            (t[64] = V),
            (t[65] = H),
            (t[66] = Se))
          : ((I = t[59]),
            (L = t[60]),
            (R = t[61]),
            (z = t[62]),
            (B = t[63]),
            (V = t[64]),
            (H = t[65]),
            (Se = t[66]));
        let U;
        t[67] === xe
          ? (U = t[68])
          : ((U = (0, i.jsxs)(`filter`, {
              id: xe,
              x: `9.14062`,
              y: `1.21875`,
              width: `1.56268`,
              height: `3.87549`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [I, L, R, z, B, V, H, Se],
            })),
            (t[67] = xe),
            (t[68] = U));
        let Ce = `${a}-filter3_i_14853_20888`,
          we,
          Te,
          Ee,
          De,
          Oe,
          ke,
          Ae,
          je;
        t[69] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((we = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Te = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ee = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (De = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (Oe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ke = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ae = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0`,
            })),
            (je = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20888`,
            })),
            (t[69] = we),
            (t[70] = Te),
            (t[71] = Ee),
            (t[72] = De),
            (t[73] = Oe),
            (t[74] = ke),
            (t[75] = Ae),
            (t[76] = je))
          : ((we = t[69]),
            (Te = t[70]),
            (Ee = t[71]),
            (De = t[72]),
            (Oe = t[73]),
            (ke = t[74]),
            (Ae = t[75]),
            (je = t[76]));
        let W;
        t[77] === Ce
          ? (W = t[78])
          : ((W = (0, i.jsxs)(`filter`, {
              id: Ce,
              x: `6.01562`,
              y: `1.21875`,
              width: `1.56268`,
              height: `3.87549`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [we, Te, Ee, De, Oe, ke, Ae, je],
            })),
            (t[77] = Ce),
            (t[78] = W));
        let Me = `${a}-paint0_linear_14853_20888`,
          G;
        t[79] === s.color0
          ? (G = t[80])
          : ((G = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[79] = s.color0),
            (t[80] = G));
        let K;
        t[81] === s.color1
          ? (K = t[82])
          : ((K = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[81] = s.color1),
            (t[82] = K));
        let q;
        t[83] !== Me || t[84] !== G || t[85] !== K
          ? ((q = (0, i.jsxs)(`linearGradient`, {
              id: Me,
              x1: `9.92187`,
              y1: `7.23757`,
              x2: `9.92187`,
              y2: `17.2`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (t[83] = Me),
            (t[84] = G),
            (t[85] = K),
            (t[86] = q))
          : (q = t[86]);
        let Ne = `${a}-paint1_linear_14853_20888`,
          Pe,
          Fe;
        t[87] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Pe = (0, i.jsx)(`stop`, { stopColor: `#EFEFEF` })),
            (Fe = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#CCCDC9` })),
            (t[87] = Pe),
            (t[88] = Fe))
          : ((Pe = t[87]), (Fe = t[88]));
        let J;
        t[89] === Ne
          ? (J = t[90])
          : ((J = (0, i.jsxs)(`linearGradient`, {
              id: Ne,
              x1: `13.0469`,
              y1: `1.71886`,
              x2: `13.0469`,
              y2: `4.68761`,
              gradientUnits: `userSpaceOnUse`,
              children: [Pe, Fe],
            })),
            (t[89] = Ne),
            (t[90] = J));
        let Ie = `${a}-paint2_linear_14853_20888`,
          Le,
          Re;
        t[91] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Le = (0, i.jsx)(`stop`, { stopColor: `#EFEFEF` })),
            (Re = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#CCCDC9` })),
            (t[91] = Le),
            (t[92] = Re))
          : ((Le = t[91]), (Re = t[92]));
        let Y;
        t[93] === Ie
          ? (Y = t[94])
          : ((Y = (0, i.jsxs)(`linearGradient`, {
              id: Ie,
              x1: `9.92115`,
              y1: `1.71886`,
              x2: `9.92115`,
              y2: `4.68761`,
              gradientUnits: `userSpaceOnUse`,
              children: [Le, Re],
            })),
            (t[93] = Ie),
            (t[94] = Y));
        let ze = `${a}-paint3_linear_14853_20888`,
          Be,
          Ve;
        t[95] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Be = (0, i.jsx)(`stop`, { stopColor: `#EFEFEF` })),
            (Ve = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#CCCDC9` })),
            (t[95] = Be),
            (t[96] = Ve))
          : ((Be = t[95]), (Ve = t[96]));
        let X;
        t[97] === ze
          ? (X = t[98])
          : ((X = (0, i.jsxs)(`linearGradient`, {
              id: ze,
              x1: `6.79615`,
              y1: `1.71886`,
              x2: `6.79615`,
              y2: `4.68761`,
              gradientUnits: `userSpaceOnUse`,
              children: [Be, Ve],
            })),
            (t[97] = ze),
            (t[98] = X));
        let He = `${a}-eye-gradient`,
          Ue,
          We;
        t[99] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ue = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (We = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[99] = Ue),
            (t[100] = We))
          : ((Ue = t[99]), (We = t[100]));
        let Z;
        t[101] === He
          ? (Z = t[102])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: He,
              x1: `0`,
              y1: `8.25`,
              x2: `0`,
              y2: `12.6362`,
              gradientUnits: `userSpaceOnUse`,
              children: [Ue, We],
            })),
            (t[101] = He),
            (t[102] = Z));
        let Q;
        t[103] !== D ||
        t[104] !== F ||
        t[105] !== U ||
        t[106] !== W ||
        t[107] !== q ||
        t[108] !== J ||
        t[109] !== Y ||
        t[110] !== X ||
        t[111] !== Z
          ? ((Q = (0, i.jsxs)(`defs`, {
              children: [D, F, U, W, q, J, Y, X, Z],
            })),
            (t[103] = D),
            (t[104] = F),
            (t[105] = U),
            (t[106] = W),
            (t[107] = q),
            (t[108] = J),
            (t[109] = Y),
            (t[110] = X),
            (t[111] = Z),
            (t[112] = Q))
          : (Q = t[112]);
        let $;
        return (
          t[113] !== r ||
          t[114] !== m ||
          t[115] !== g ||
          t[116] !== _ ||
          t[117] !== v ||
          t[118] !== u ||
          t[119] !== Q ||
          t[120] !== f
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [u, f, m, g, _, v, Q],
              })),
              (t[113] = r),
              (t[114] = m),
              (t[115] = g),
              (t[116] = _),
              (t[117] = v),
              (t[118] = u),
              (t[119] = Q),
              (t[120] = f),
              (t[121] = $))
            : ($ = t[121]),
          $
        );
      }));
  }))();
}
export { s as n, c as r, o as t };
//# sourceMappingURL=Scribble-191668323271.js.map
