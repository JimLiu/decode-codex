import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var ee, te, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((ee = r()),
      (te = t()),
      (i = n()),
      (a = {
        default: {
          color0: `#FFE742`,
          color1: `#FFE236`,
          color2: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.898039 0 0 0 0 0.772549 0 0 0 0 0.470588 0 0 0 0.35 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FF6C6F`,
          color2: `#FA6062`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.541556 0 0 0 0 0.495051 0 0 0 0.35 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.25 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FFB455`,
          color2: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.79802 0 0 0 0 0.495051 0 0 0 0.35 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.25 0`,
        },
        green: {
          color0: `#A9E597`,
          color1: `#A9E597`,
          color2: `#7DCC60`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.681574 0 0 0 0 0.833569 0 0 0 0 0.698256 0 0 0 0.35 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        blue: {
          color0: `#7CB6FF`,
          color1: `#7CB6FF`,
          color2: `#3689EB`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.643405 0 0 0 0 0.799358 0 0 0 0 1 0 0 0 0.35 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        purple: {
          color0: `#B99EF8`,
          color1: `#B99EF8`,
          color2: `#A47AF5`,
          matrix0: `0 0 0 0 0.921828 0 0 0 0 0.8487 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.827993 0 0 0 0 0.513744 0 0 0 0 0.973621 0 0 0 0.35 0`,
          matrix2: `0 0 0 0 0.902039 0 0 0 0 0.902039 0 0 0 0 0.902039 0 0 0 0.25 0`,
        },
        pink: {
          color0: `#F886B7`,
          color1: `#F886B7`,
          color2: `#EE569F`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.8487 0 0 0 0 0.904315 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.973621 0 0 0 0 0.513744 0 0 0 0 0.713308 0 0 0 0.35 0`,
          matrix2: `0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0.25 0`,
        },
      }),
      (o = (e) => a[e ?? `default`] ?? a.default),
      (s = {
        default: a.default,
        red: {
          ...a.red,
          matrix0: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.541556 0 0 0 0 0.495051 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.2 0`,
        },
        orange: {
          ...a.orange,
          matrix0: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.79802 0 0 0 0 0.495051 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.2 0`,
        },
        green: {
          ...a.green,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.681574 0 0 0 0 0.833569 0 0 0 0 0.698256 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        blue: {
          ...a.blue,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.643405 0 0 0 0 0.799358 0 0 0 0 1 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        purple: {
          ...a.purple,
          matrix0: `0 0 0 0 0.921828 0 0 0 0 0.8487 0 0 0 0 1 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.827993 0 0 0 0 0.513744 0 0 0 0 0.973621 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 0.902039 0 0 0 0 0.902039 0 0 0 0 0.902039 0 0 0 0.2 0`,
        },
        pink: {
          ...a.pink,
          matrix0: `0 0 0 0 1 0 0 0 0 0.8487 0 0 0 0 0.904315 0 0 0 0.5 0`,
          matrix1: `0 0 0 0 0.973621 0 0 0 0 0.513744 0 0 0 0 0.713308 0 0 0 0.2 0`,
          matrix2: `0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0.2 0`,
        },
      }),
      (c = (e) => s[e ?? `default`] ?? s.default),
      (l = (e) => {
        let t = (0, ee.c)(81),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          s;
        t[3] === n ? (s = t[4]) : ((s = o(n)), (t[3] = n), (t[4] = s));
        let c = s,
          l = `url(#${a}-clip0_11149_88408)`,
          u = `url(#${a}-filter0_iii_11149_88408)`,
          d = `url(#${a}-paint0_linear_11149_88408)`,
          f;
        t[5] === d
          ? (f = t[6])
          : ((f = (0, i.jsx)(`path`, {
              d: `M16.717 51.157C15.8133 51.5343 14.9379 51.6003 14.0907 51.3551C13.2435 51.1099 12.5752 50.6195 12.0857 49.8838C11.5962 49.167 11.3797 48.3182 11.4362 47.3373L12.3681 35.1709L4.51756 25.8621C3.87747 25.1076 3.53859 24.2965 3.50094 23.4288C3.48212 22.5611 3.74568 21.7783 4.29165 21.0804C4.83761 20.3824 5.58125 19.9109 6.52256 19.6657L18.3549 16.7797L24.7652 6.424C25.2735 5.59404 25.9419 5.02816 26.7702 4.72635C27.5986 4.42455 28.4269 4.42455 29.2553 4.72635C30.0837 5.02816 30.752 5.59404 31.2603 6.424L37.6707 16.7797L49.503 19.6657C50.4443 19.9109 51.1879 20.3824 51.7339 21.0804C52.2799 21.7783 52.534 22.5611 52.4964 23.4288C52.4775 24.2965 52.1481 25.1076 51.508 25.8621L43.6009 35.1991L44.5328 47.3373C44.5893 48.3182 44.3728 49.167 43.8833 49.8838C43.3938 50.6195 42.7255 51.1099 41.8783 51.3551C41.0311 51.6003 40.1557 51.5343 39.2521 51.157L27.9845 46.5451L16.717 51.157Z`,
              fill: d,
            })),
            (t[5] = d),
            (t[6] = f));
        let p;
        t[7] !== u || t[8] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: u, children: f })),
            (t[7] = u),
            (t[8] = f),
            (t[9] = p))
          : (p = t[9]);
        let m = `url(#${a}-paint1_linear_11149_88408)`,
          h;
        t[10] === m
          ? (h = t[11])
          : ((h = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19.3707 29.0273C19.3707 27.2808 20.8742 25.7773 22.6207 25.7773C24.3673 25.7773 25.8707 27.2808 25.8707 29.0273V33.0273C25.8707 34.7739 24.3673 36.2773 22.6207 36.2773C20.8742 36.2773 19.3707 34.7739 19.3707 33.0273V29.0273Z`,
              fill: m,
            })),
            (t[10] = m),
            (t[11] = h));
        let g = `url(#${a}-paint2_linear_11149_88408)`,
          _;
        t[12] === g
          ? (_ = t[13])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.3663 29.0273C30.3663 27.2808 31.8698 25.7773 33.6163 25.7773C35.3629 25.7773 36.8663 27.2808 36.8663 29.0273V33.0273C36.8663 34.7739 35.3629 36.2773 33.6163 36.2773C31.8698 36.2773 30.3663 34.7739 30.3663 33.0273V29.0273Z`,
              fill: g,
            })),
            (t[12] = g),
            (t[13] = _));
        let v, y;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((v = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.6206`,
              cy: `29.0321`,
              rx: `1.459`,
              ry: `1.45901`,
              fill: `#D9D9D9`,
            })),
            (y = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.591`,
              cy: `29.032`,
              rx: `1.459`,
              ry: `1.45901`,
              fill: `#D9D9D9`,
            })),
            (t[14] = v),
            (t[15] = y))
          : ((v = t[14]), (y = t[15]));
        let b;
        t[16] !== _ || t[17] !== l || t[18] !== p || t[19] !== h
          ? ((b = (0, i.jsxs)(`g`, { clipPath: l, children: [p, h, _, v, y] })),
            (t[16] = _),
            (t[17] = l),
            (t[18] = p),
            (t[19] = h),
            (t[20] = b))
          : (b = t[20]);
        let x = `${a}-filter0_iii_11149_88408`,
          S,
          C,
          w,
          T,
          E,
          D;
        t[21] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (C = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (w = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (T = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (E = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (D = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[21] = S),
            (t[22] = C),
            (t[23] = w),
            (t[24] = T),
            (t[25] = E),
            (t[26] = D))
          : ((S = t[21]),
            (C = t[22]),
            (w = t[23]),
            (T = t[24]),
            (E = t[25]),
            (D = t[26]));
        let O;
        t[27] === c.matrix0
          ? (O = t[28])
          : ((O = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: c.matrix0,
            })),
            (t[27] = c.matrix0),
            (t[28] = O));
        let k, A, j, M, N;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88408`,
            })),
            (A = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (M = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
            (N = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[29] = k),
            (t[30] = A),
            (t[31] = j),
            (t[32] = M),
            (t[33] = N))
          : ((k = t[29]), (A = t[30]), (j = t[31]), (M = t[32]), (N = t[33]));
        let P;
        t[34] === c.matrix1
          ? (P = t[35])
          : ((P = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: c.matrix1,
            })),
            (t[34] = c.matrix1),
            (t[35] = P));
        let F, I, L, R, z;
        t[36] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((F = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11149_88408`,
              result: `effect2_innerShadow_11149_88408`,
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
            (t[36] = F),
            (t[37] = I),
            (t[38] = L),
            (t[39] = R),
            (t[40] = z))
          : ((F = t[36]), (I = t[37]), (L = t[38]), (R = t[39]), (z = t[40]));
        let B;
        t[41] === c.matrix2
          ? (B = t[42])
          : ((B = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: c.matrix2,
            })),
            (t[41] = c.matrix2),
            (t[42] = B));
        let V;
        t[43] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((V = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11149_88408`,
              result: `effect3_innerShadow_11149_88408`,
            })),
            (t[43] = V))
          : (V = t[43]);
        let H;
        t[44] !== x || t[45] !== O || t[46] !== P || t[47] !== B
          ? ((H = (0, i.jsxs)(`filter`, {
              id: x,
              x: `3.5`,
              y: `3.5`,
              width: `49`,
              height: `49`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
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
                V,
              ],
            })),
            (t[44] = x),
            (t[45] = O),
            (t[46] = P),
            (t[47] = B),
            (t[48] = H))
          : (H = t[48]);
        let U = `${a}-paint0_linear_11149_88408`,
          W;
        t[49] === c.color0
          ? (W = t[50])
          : ((W = (0, i.jsx)(`stop`, { stopColor: c.color0 })),
            (t[49] = c.color0),
            (t[50] = W));
        let G;
        t[51] === c.color1
          ? (G = t[52])
          : ((G = (0, i.jsx)(`stop`, {
              offset: `0.427885`,
              stopColor: c.color1,
            })),
            (t[51] = c.color1),
            (t[52] = G));
        let K;
        t[53] === c.color2
          ? (K = t[54])
          : ((K = (0, i.jsx)(`stop`, {
              offset: `0.817308`,
              stopColor: c.color2,
            })),
            (t[53] = c.color2),
            (t[54] = K));
        let q;
        t[55] !== U || t[56] !== W || t[57] !== G || t[58] !== K
          ? ((q = (0, i.jsxs)(`linearGradient`, {
              id: U,
              x1: `28`,
              y1: `3.11507`,
              x2: `28`,
              y2: `52.3156`,
              gradientUnits: `userSpaceOnUse`,
              children: [W, G, K],
            })),
            (t[55] = U),
            (t[56] = W),
            (t[57] = G),
            (t[58] = K),
            (t[59] = q))
          : (q = t[59]);
        let J = `${a}-paint1_linear_11149_88408`,
          Y,
          ne;
        t[60] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (ne = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[60] = Y),
            (t[61] = ne))
          : ((Y = t[60]), (ne = t[61]));
        let X;
        t[62] === J
          ? (X = t[63])
          : ((X = (0, i.jsxs)(`linearGradient`, {
              id: J,
              x1: `22.6207`,
              y1: `25.7773`,
              x2: `22.6207`,
              y2: `36.2773`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, ne],
            })),
            (t[62] = J),
            (t[63] = X));
        let re = `${a}-paint2_linear_11149_88408`,
          ie,
          ae;
        t[64] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ie = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (ae = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[64] = ie),
            (t[65] = ae))
          : ((ie = t[64]), (ae = t[65]));
        let Z;
        t[66] === re
          ? (Z = t[67])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: re,
              x1: `33.6163`,
              y1: `25.7773`,
              x2: `33.6163`,
              y2: `36.2773`,
              gradientUnits: `userSpaceOnUse`,
              children: [ie, ae],
            })),
            (t[66] = re),
            (t[67] = Z));
        let oe = `${a}-clip0_11149_88408`,
          se;
        t[68] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((se = (0, i.jsx)(`path`, { d: `M0 0H56V56H0V0Z` })), (t[68] = se))
          : (se = t[68]);
        let Q;
        t[69] === oe
          ? (Q = t[70])
          : ((Q = (0, i.jsx)(`clipPath`, { id: oe, children: se })),
            (t[69] = oe),
            (t[70] = Q));
        let $;
        t[71] !== H || t[72] !== q || t[73] !== X || t[74] !== Z || t[75] !== Q
          ? (($ = (0, i.jsxs)(`defs`, { children: [H, q, X, Z, Q] })),
            (t[71] = H),
            (t[72] = q),
            (t[73] = X),
            (t[74] = Z),
            (t[75] = Q),
            (t[76] = $))
          : ($ = t[76]);
        let ce;
        return (
          t[77] !== r || t[78] !== b || t[79] !== $
            ? ((ce = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [b, $],
              })),
              (t[77] = r),
              (t[78] = b),
              (t[79] = $),
              (t[80] = ce))
            : (ce = t[80]),
          ce
        );
      }),
      (u = (e) => {
        let t = (0, ee.c)(67),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = c(n)), (t[3] = n), (t[4] = o));
        let s = o,
          l = `url(#${a}-filter0_iii_14853_21044)`,
          u = `url(#${a}-paint0_linear_14853_21044)`,
          d;
        t[5] === u
          ? (d = t[6])
          : ((d = (0, i.jsx)(`path`, {
              d: `M5.97036 18.2704C5.64762 18.4051 5.33497 18.4287 5.0324 18.3411C4.72984 18.2536 4.49115 18.0784 4.31633 17.8157C4.14152 17.5597 4.06419 17.2565 4.08437 16.9062L4.41719 12.5611L1.61341 9.23649C1.38481 8.96702 1.26378 8.67735 1.25034 8.36746C1.24361 8.05757 1.33774 7.778 1.53273 7.52874C1.72772 7.27948 1.9933 7.11106 2.32949 7.02349L6.55531 5.99277L8.84473 2.29432C9.02627 1.99791 9.26496 1.79581 9.5608 1.68802C9.85664 1.58023 10.1525 1.58023 10.4483 1.68802C10.7442 1.79581 10.9829 1.99791 11.1644 2.29432L13.4538 5.99277L17.6796 7.02349C18.0158 7.11106 18.2814 7.27948 18.4764 7.52874C18.6714 7.778 18.7621 8.05757 18.7487 8.36746C18.742 8.67735 18.6243 8.96702 18.3957 9.23649L15.5718 12.5712L15.9046 16.9062C15.9248 17.2565 15.8474 17.5597 15.6726 17.8157C15.4978 18.0784 15.2591 18.2536 14.9565 18.3411C14.654 18.4287 14.3413 18.4051 14.0186 18.2704L9.99447 16.6233L5.97036 18.2704Z`,
              fill: u,
            })),
            (t[5] = u),
            (t[6] = d));
        let f;
        t[7] !== l || t[8] !== d
          ? ((f = (0, i.jsx)(`g`, { filter: l, children: d })),
            (t[7] = l),
            (t[8] = d),
            (t[9] = f))
          : (f = t[9]);
        let p = `url(#${a}-eye-gradient)`,
          m;
        t[10] === p
          ? (m = t[11])
          : ((m = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47656 9.16477C6.47656 8.4085 7.03616 7.80713 7.79243 7.80713C8.54871 7.80713 9.1083 8.4085 9.1083 9.16477V10.8357C9.1083 11.592 8.54871 12.1934 7.79243 12.1934C7.03616 12.1934 6.47656 11.592 6.47656 10.8357V9.16477Z`,
              fill: p,
            })),
            (t[10] = p),
            (t[11] = m));
        let h = `url(#${a}-eye-gradient)`,
          g;
        t[12] === h
          ? (g = t[13])
          : ((g = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 9.16477C10.8926 8.4085 11.4522 7.80713 12.2084 7.80713C12.9647 7.80713 13.5243 8.4085 13.5243 9.16477V10.8357C13.5243 11.592 12.9647 12.1934 12.2084 12.1934C11.4522 12.1934 10.8926 11.592 10.8926 10.8357V9.16477Z`,
              fill: h,
            })),
            (t[12] = h),
            (t[13] = g));
        let _ = `${a}-filter0_iii_14853_21044`,
          v,
          y,
          b,
          x,
          S,
          C;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((v = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (y = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (b = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (x = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (S = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (C = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[14] = v),
            (t[15] = y),
            (t[16] = b),
            (t[17] = x),
            (t[18] = S),
            (t[19] = C))
          : ((v = t[14]),
            (y = t[15]),
            (b = t[16]),
            (x = t[17]),
            (S = t[18]),
            (C = t[19]));
        let w;
        t[20] === s.matrix0
          ? (w = t[21])
          : ((w = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[20] = s.matrix0),
            (t[21] = w));
        let T, E, D, O, k;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((T = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21044`,
            })),
            (E = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (D = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (O = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
            (k = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[22] = T),
            (t[23] = E),
            (t[24] = D),
            (t[25] = O),
            (t[26] = k))
          : ((T = t[22]), (E = t[23]), (D = t[24]), (O = t[25]), (k = t[26]));
        let A;
        t[27] === s.matrix1
          ? (A = t[28])
          : ((A = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[27] = s.matrix1),
            (t[28] = A));
        let j, M, N, P, F;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((j = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21044`,
              result: `effect2_innerShadow_14853_21044`,
            })),
            (M = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (N = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (P = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (F = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[29] = j),
            (t[30] = M),
            (t[31] = N),
            (t[32] = P),
            (t[33] = F))
          : ((j = t[29]), (M = t[30]), (N = t[31]), (P = t[32]), (F = t[33]));
        let I;
        t[34] === s.matrix2
          ? (I = t[35])
          : ((I = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix2,
            })),
            (t[34] = s.matrix2),
            (t[35] = I));
        let L;
        t[36] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((L = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_21044`,
              result: `effect3_innerShadow_14853_21044`,
            })),
            (t[36] = L))
          : (L = t[36]);
        let R;
        t[37] !== _ || t[38] !== w || t[39] !== A || t[40] !== I
          ? ((R = (0, i.jsxs)(`filter`, {
              id: _,
              x: `1.25`,
              y: `0.607178`,
              width: `17.5`,
              height: `18.7856`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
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
                A,
                j,
                M,
                N,
                P,
                F,
                I,
                L,
              ],
            })),
            (t[37] = _),
            (t[38] = w),
            (t[39] = A),
            (t[40] = I),
            (t[41] = R))
          : (R = t[41]);
        let z = `${a}-paint0_linear_14853_21044`,
          B;
        t[42] === s.color0
          ? (B = t[43])
          : ((B = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[42] = s.color0),
            (t[43] = B));
        let V;
        t[44] === s.color1
          ? (V = t[45])
          : ((V = (0, i.jsx)(`stop`, {
              offset: `0.427885`,
              stopColor: s.color1,
            })),
            (t[44] = s.color1),
            (t[45] = V));
        let H;
        t[46] === s.color2
          ? (H = t[47])
          : ((H = (0, i.jsx)(`stop`, {
              offset: `0.817308`,
              stopColor: s.color2,
            })),
            (t[46] = s.color2),
            (t[47] = H));
        let U;
        t[48] !== z || t[49] !== B || t[50] !== V || t[51] !== H
          ? ((U = (0, i.jsxs)(`linearGradient`, {
              id: z,
              x1: `10`,
              y1: `1.11256`,
              x2: `10`,
              y2: `18.6842`,
              gradientUnits: `userSpaceOnUse`,
              children: [B, V, H],
            })),
            (t[48] = z),
            (t[49] = B),
            (t[50] = V),
            (t[51] = H),
            (t[52] = U))
          : (U = t[52]);
        let W = `${a}-eye-gradient`,
          G,
          K;
        t[53] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((G = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (K = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[53] = G),
            (t[54] = K))
          : ((G = t[53]), (K = t[54]));
        let q;
        t[55] === W
          ? (q = t[56])
          : ((q = (0, i.jsxs)(`linearGradient`, {
              id: W,
              x1: `0`,
              y1: `7.80713`,
              x2: `0`,
              y2: `12.1934`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (t[55] = W),
            (t[56] = q));
        let J;
        t[57] !== R || t[58] !== U || t[59] !== q
          ? ((J = (0, i.jsxs)(`defs`, { children: [R, U, q] })),
            (t[57] = R),
            (t[58] = U),
            (t[59] = q),
            (t[60] = J))
          : (J = t[60]);
        let Y;
        return (
          t[61] !== r ||
          t[62] !== J ||
          t[63] !== f ||
          t[64] !== m ||
          t[65] !== g
            ? ((Y = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [f, m, g, J],
              })),
              (t[61] = r),
              (t[62] = J),
              (t[63] = f),
              (t[64] = m),
              (t[65] = g),
              (t[66] = Y))
            : (Y = t[66]),
          Y
        );
      }));
  }))();
}
export { u as n, d as r, l as t };
//# sourceMappingURL=Starry-ff12d45cfd3a.js.map
