import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var i, a, o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((i = r()),
      (a = t()),
      (o = n()),
      (s = { height: 54.75, width: 52.75, x: 0.625, y: 0.625 }),
      (c = { height: 53.75, width: 54.75, x: 0.625, y: 0.625 }),
      (l = { height: 52.75, width: 50.75, x: 2.625, y: 1.625 }),
      (u = [
        {
          blur: 1.5,
          dx: -2,
          dy: 2,
          matrix: `0 0 0 0 1 0 0 0 0 0.942233 0 0 0 0 0.849303 0 0 0 0.2 0`,
        },
        {
          blendMode: `multiply`,
          blur: 1,
          dy: -2,
          matrix: `0 0 0 0 1 0 0 0 0 0.79802 0 0 0 0 0.495051 0 0 0 0.15 0`,
        },
      ]),
      (d = {
        default: {
          color0: `#FFB455`,
          color1: `#FF9C2C`,
          filterBounds: s,
          gradientY1: 18.6538,
          gradientY2: 52.36,
          shadows: u,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FA6062`,
          filterBounds: c,
          gradientY1: 2.625,
          gradientY2: 51.7018,
          shadows: [
            {
              blur: 1.5,
              dx: 2,
              dy: 1,
              matrix: `0 0 0 0 1 0 0 0 0 0.987484 0 0 0 0 0.985564 0 0 0 0.25 0`,
            },
            {
              blur: 1.5,
              dx: -2,
              matrix: `0 0 0 0 1 0 0 0 0 0.987484 0 0 0 0 0.985564 0 0 0 0.25 0`,
            },
            {
              blendMode: `multiply`,
              blur: 1.5,
              dy: -2,
              matrix: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            },
          ],
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FF9C2C`,
          filterBounds: s,
          gradientY1: 18.6538,
          gradientY2: 52.36,
          shadows: u,
        },
        yellow: {
          color0: `#FFE742`,
          color1: `#FFE236`,
          color1Offset: `0.427885`,
          color2: `#FFCD0F`,
          color2Offset: `0.817308`,
          gradientY1: 1.1296,
          gradientY2: 54.2557,
          shadows: [],
        },
        green: {
          color0: `#A9E597`,
          color1: `#7DCC60`,
          gradientY1: 2.625,
          gradientY2: 51.7019,
          shadows: [],
        },
        blue: {
          color0: `#7CB6FF`,
          color1: `#3689EB`,
          gradientY1: 2.625,
          gradientY2: 53.375,
          shadows: [],
        },
        purple: {
          color0: `#B99EF8`,
          color1: `#A47AF5`,
          gradientY1: 2.625,
          gradientY2: 51.7018,
          shadows: [],
        },
        pink: {
          color0: `#F886B7`,
          color1: `#EE569F`,
          filterBounds: l,
          gradientY1: 2.625,
          gradientY2: 51.7018,
          shadows: [
            {
              blur: 0.5,
              dy: 1,
              matrix: `0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0.25 0`,
            },
            {
              blur: 2,
              dy: -1,
              matrix: `0 0 0 0 0.206918 0 0 0 0 0.0118 0 0 0 0 0.113778 0 0 0 0.1 0`,
            },
          ],
        },
      }),
      (f = (e) => d[e ?? `default`] ?? d.default),
      (p = 20 / 56),
      (m = (e) => {
        let t = (0, i.c)(14),
          { id: n, scale: r, variant: s } = e,
          c = r === void 0 ? 1 : r,
          { filterBounds: l } = s;
        if (!l) return null;
        let u = l.x * c,
          d = l.y * c,
          f = l.width * c,
          p = l.height * c,
          m,
          h;
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((m = (0, o.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (h = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (t[0] = m),
            (t[1] = h))
          : ((m = t[0]), (h = t[1]));
        let g;
        if (t[2] !== c || t[3] !== s.shadows) {
          let e;
          (t[5] === c
            ? (e = t[6])
            : ((e = (e, t) => {
                let n = `effect${t + 1}_innerShadow`,
                  r = t === 0 ? `shape` : `effect${t}_innerShadow`;
                return (0, o.jsxs)(
                  a.Fragment,
                  {
                    children: [
                      (0, o.jsx)(`feColorMatrix`, {
                        in: `SourceAlpha`,
                        type: `matrix`,
                        values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                        result: `hardAlpha`,
                      }),
                      (0, o.jsx)(`feOffset`, {
                        dx: (e.dx ?? 0) * c,
                        dy: (e.dy ?? 0) * c,
                      }),
                      (0, o.jsx)(`feGaussianBlur`, {
                        stdDeviation: e.blur * c,
                      }),
                      (0, o.jsx)(`feComposite`, {
                        in2: `hardAlpha`,
                        operator: `arithmetic`,
                        k2: `-1`,
                        k3: `1`,
                      }),
                      (0, o.jsx)(`feColorMatrix`, {
                        type: `matrix`,
                        values: e.matrix,
                      }),
                      (0, o.jsx)(`feBlend`, {
                        mode: e.blendMode ?? `normal`,
                        in2: r,
                        result: n,
                      }),
                    ],
                  },
                  t,
                );
              }),
              (t[5] = c),
              (t[6] = e)),
            (g = s.shadows.map(e)),
            (t[2] = c),
            (t[3] = s.shadows),
            (t[4] = g));
        } else g = t[4];
        let _;
        return (
          t[7] !== n ||
          t[8] !== u ||
          t[9] !== d ||
          t[10] !== f ||
          t[11] !== p ||
          t[12] !== g
            ? ((_ = (0, o.jsxs)(`filter`, {
                id: n,
                x: u,
                y: d,
                width: f,
                height: p,
                filterUnits: `userSpaceOnUse`,
                colorInterpolationFilters: `sRGB`,
                children: [m, h, g],
              })),
              (t[7] = n),
              (t[8] = u),
              (t[9] = d),
              (t[10] = f),
              (t[11] = p),
              (t[12] = g),
              (t[13] = _))
            : (_ = t[13]),
          _
        );
      }),
      (h = (e) => {
        let t = (0, i.c)(16),
          { id: n, scale: r, variant: a, x: s } = e,
          c = r === void 0 ? 1 : r,
          l = a.gradientY1 * c,
          u = a.gradientY2 * c,
          d;
        t[0] === a.color0
          ? (d = t[1])
          : ((d = (0, o.jsx)(`stop`, { stopColor: a.color0 })),
            (t[0] = a.color0),
            (t[1] = d));
        let f = a.color1Offset ?? `1`,
          p;
        t[2] !== f || t[3] !== a.color1
          ? ((p = (0, o.jsx)(`stop`, { offset: f, stopColor: a.color1 })),
            (t[2] = f),
            (t[3] = a.color1),
            (t[4] = p))
          : (p = t[4]);
        let m;
        t[5] !== a.color2 || t[6] !== a.color2Offset
          ? ((m = a.color2
              ? (0, o.jsx)(`stop`, {
                  offset: a.color2Offset ?? `1`,
                  stopColor: a.color2,
                })
              : null),
            (t[5] = a.color2),
            (t[6] = a.color2Offset),
            (t[7] = m))
          : (m = t[7]);
        let h;
        return (
          t[8] !== n ||
          t[9] !== l ||
          t[10] !== u ||
          t[11] !== d ||
          t[12] !== p ||
          t[13] !== m ||
          t[14] !== s
            ? ((h = (0, o.jsxs)(`linearGradient`, {
                id: n,
                x1: s,
                y1: l,
                x2: s,
                y2: u,
                gradientUnits: `userSpaceOnUse`,
                children: [d, p, m],
              })),
              (t[8] = n),
              (t[9] = l),
              (t[10] = u),
              (t[11] = d),
              (t[12] = p),
              (t[13] = m),
              (t[14] = s),
              (t[15] = h))
            : (h = t[15]),
          h
        );
      }),
      (g = (e) => {
        let t = (0, i.c)(41),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          c;
        t[3] === n ? (c = t[4]) : ((c = f(n)), (t[3] = n), (t[4] = c));
        let l = c,
          u =
            l.shadows.length > 0 ? `url(#${s}-filter0_i_14853_20816)` : void 0,
          d = `url(#${s}-paint0_linear_14853_20816)`,
          p;
        t[5] === d
          ? (p = t[6])
          : ((p = (0, o.jsx)(`path`, {
              d: `M53.375 28C53.375 42.0142 42.0142 53.375 28 53.375C13.9858 53.375 2.625 42.0142 2.625 28C2.625 13.9858 13.9858 2.625 28 2.625C42.0142 2.625 53.375 13.9858 53.375 28Z`,
              fill: d,
            })),
            (t[5] = d),
            (t[6] = p));
        let g;
        t[7] !== u || t[8] !== p
          ? ((g = (0, o.jsx)(`g`, { filter: u, children: p })),
            (t[7] = u),
            (t[8] = p),
            (t[9] = g))
          : (g = t[9]);
        let _ = `url(#${s}-paint1_linear_14853_20816)`,
          v;
        t[10] === _
          ? (v = t[11])
          : ((v = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19.3707 26.1548C19.3707 24.325 20.9388 22.75 22.7603 22.75C24.5819 22.75 26.15 24.325 26.15 26.1548V30.3452C26.15 32.175 24.5819 33.75 22.7603 33.75C20.9388 33.75 19.3707 32.175 19.3707 30.3452V26.1548Z`,
              fill: _,
            })),
            (t[10] = _),
            (t[11] = v));
        let y = `url(#${s}-paint2_linear_14853_20816)`,
          b;
        t[12] === y
          ? (b = t[13])
          : ((b = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.5916 26.1548C30.5916 24.325 32.1596 22.75 33.9812 22.75C35.8028 22.75 37.3708 24.325 37.3708 26.1548V30.3452C37.3708 32.175 35.8028 33.75 33.9812 33.75C32.1596 33.75 30.5916 32.175 30.5916 30.3452V26.1548Z`,
              fill: y,
            })),
            (t[12] = y),
            (t[13] = b));
        let x, S;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.7602`,
              cy: `26.1598`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (S = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.9547`,
              cy: `26.1598`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[14] = x),
            (t[15] = S))
          : ((x = t[14]), (S = t[15]));
        let C;
        t[16] !== s || t[17] !== l
          ? ((C =
              l.shadows.length > 0
                ? (0, o.jsx)(m, {
                    id: `${s}-filter0_i_14853_20816`,
                    variant: l,
                  })
                : null),
            (t[16] = s),
            (t[17] = l),
            (t[18] = C))
          : (C = t[18]);
        let w = `${s}-paint0_linear_14853_20816`,
          T;
        t[19] !== w || t[20] !== l
          ? ((T = (0, o.jsx)(h, { id: w, x: 28, variant: l })),
            (t[19] = w),
            (t[20] = l),
            (t[21] = T))
          : (T = t[21]);
        let E = `${s}-paint1_linear_14853_20816`,
          D,
          O;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (O = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[22] = D),
            (t[23] = O))
          : ((D = t[22]), (O = t[23]));
        let k;
        t[24] === E
          ? (k = t[25])
          : ((k = (0, o.jsxs)(`linearGradient`, {
              id: E,
              x1: `22.7603`,
              y1: `22.75`,
              x2: `22.7603`,
              y2: `33.75`,
              gradientUnits: `userSpaceOnUse`,
              children: [D, O],
            })),
            (t[24] = E),
            (t[25] = k));
        let A = `${s}-paint2_linear_14853_20816`,
          j,
          M;
        t[26] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((j = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (M = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[26] = j),
            (t[27] = M))
          : ((j = t[26]), (M = t[27]));
        let N;
        t[28] === A
          ? (N = t[29])
          : ((N = (0, o.jsxs)(`linearGradient`, {
              id: A,
              x1: `33.9812`,
              y1: `22.75`,
              x2: `33.9812`,
              y2: `33.75`,
              gradientUnits: `userSpaceOnUse`,
              children: [j, M],
            })),
            (t[28] = A),
            (t[29] = N));
        let P;
        t[30] !== C || t[31] !== T || t[32] !== k || t[33] !== N
          ? ((P = (0, o.jsxs)(`defs`, { children: [C, T, k, N] })),
            (t[30] = C),
            (t[31] = T),
            (t[32] = k),
            (t[33] = N),
            (t[34] = P))
          : (P = t[34]);
        let F;
        return (
          t[35] !== r ||
          t[36] !== P ||
          t[37] !== g ||
          t[38] !== v ||
          t[39] !== b
            ? ((F = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [g, v, b, x, S, P],
              })),
              (t[35] = r),
              (t[36] = P),
              (t[37] = g),
              (t[38] = v),
              (t[39] = b),
              (t[40] = F))
            : (F = t[40]),
          F
        );
      }),
      (_ = (e) => {
        let t = (0, i.c)(46),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          c;
        t[3] === n ? (c = t[4]) : ((c = f(n)), (t[3] = n), (t[4] = c));
        let l = c,
          u = `url(#${s}-clip0_14853_20836)`,
          d =
            l.shadows.length > 0 ? `url(#${s}-filter0_i_14853_20836)` : void 0,
          g = `url(#${s}-paint0_linear_14853_20836)`,
          _;
        t[5] === g
          ? (_ = t[6])
          : ((_ = (0, o.jsx)(`path`, {
              d: `M19.0625 10C19.0625 15.0051 15.0051 19.0625 10 19.0625C4.99492 19.0625 0.9375 15.0051 0.9375 10C0.9375 4.99492 4.99492 0.9375 10 0.9375C15.0051 0.9375 19.0625 4.99492 19.0625 10Z`,
              fill: g,
            })),
            (t[5] = g),
            (t[6] = _));
        let v;
        t[7] !== d || t[8] !== _
          ? ((v = (0, o.jsx)(`g`, { filter: d, children: _ })),
            (t[7] = d),
            (t[8] = _),
            (t[9] = v))
          : (v = t[9]);
        let y = `url(#${s}-paint1_linear_14853_20836)`,
          b;
        t[10] === y
          ? (b = t[11])
          : ((b = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47571 9.16453C6.47571 8.43493 7.08443 7.80688 7.79158 7.80688C8.49873 7.80688 9.10745 8.43493 9.10745 9.16453V10.8355C9.10745 11.5651 8.49873 12.1931 7.79158 12.1931C7.08443 12.1931 6.47571 11.5651 6.47571 10.8355V9.16453Z`,
              fill: y,
            })),
            (t[10] = y),
            (t[11] = b));
        let x = `url(#${s}-paint2_linear_14853_20836)`,
          S;
        t[12] === x
          ? (S = t[13])
          : ((S = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 9.16453C10.8926 8.43493 11.5013 7.80688 12.2084 7.80688C12.9156 7.80688 13.5243 8.43493 13.5243 9.16453V10.8355C13.5243 11.5651 12.9156 12.1931 12.2084 12.1931C11.5013 12.1931 10.8926 11.5651 10.8926 10.8355V9.16453Z`,
              fill: x,
            })),
            (t[12] = x),
            (t[13] = S));
        let C;
        t[14] !== S || t[15] !== u || t[16] !== v || t[17] !== b
          ? ((C = (0, o.jsxs)(`g`, { clipPath: u, children: [v, b, S] })),
            (t[14] = S),
            (t[15] = u),
            (t[16] = v),
            (t[17] = b),
            (t[18] = C))
          : (C = t[18]);
        let w;
        t[19] !== s || t[20] !== l
          ? ((w =
              l.shadows.length > 0
                ? (0, o.jsx)(m, {
                    id: `${s}-filter0_i_14853_20836`,
                    scale: p,
                    variant: l,
                  })
                : null),
            (t[19] = s),
            (t[20] = l),
            (t[21] = w))
          : (w = t[21]);
        let T = `${s}-paint0_linear_14853_20836`,
          E;
        t[22] !== T || t[23] !== l
          ? ((E = (0, o.jsx)(h, { id: T, scale: p, variant: l, x: 10 })),
            (t[22] = T),
            (t[23] = l),
            (t[24] = E))
          : (E = t[24]);
        let D = `${s}-paint1_linear_14853_20836`,
          O,
          k;
        t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (k = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[25] = O),
            (t[26] = k))
          : ((O = t[25]), (k = t[26]));
        let A;
        t[27] === D
          ? (A = t[28])
          : ((A = (0, o.jsxs)(`linearGradient`, {
              id: D,
              x1: `7.79158`,
              y1: `7.80688`,
              x2: `7.79158`,
              y2: `12.1931`,
              gradientUnits: `userSpaceOnUse`,
              children: [O, k],
            })),
            (t[27] = D),
            (t[28] = A));
        let j = `${s}-paint2_linear_14853_20836`,
          M,
          N;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((M = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (N = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[29] = M),
            (t[30] = N))
          : ((M = t[29]), (N = t[30]));
        let P;
        t[31] === j
          ? (P = t[32])
          : ((P = (0, o.jsxs)(`linearGradient`, {
              id: j,
              x1: `12.2084`,
              y1: `7.80688`,
              x2: `12.2084`,
              y2: `12.1931`,
              gradientUnits: `userSpaceOnUse`,
              children: [M, N],
            })),
            (t[31] = j),
            (t[32] = P));
        let F = `${s}-clip0_14853_20836`,
          I;
        t[33] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((I = (0, o.jsx)(`rect`, {
              width: `20`,
              height: `20`,
              fill: `white`,
            })),
            (t[33] = I))
          : (I = t[33]);
        let L;
        t[34] === F
          ? (L = t[35])
          : ((L = (0, o.jsx)(`clipPath`, { id: F, children: I })),
            (t[34] = F),
            (t[35] = L));
        let R;
        t[36] !== w || t[37] !== E || t[38] !== A || t[39] !== P || t[40] !== L
          ? ((R = (0, o.jsxs)(`defs`, { children: [w, E, A, P, L] })),
            (t[36] = w),
            (t[37] = E),
            (t[38] = A),
            (t[39] = P),
            (t[40] = L),
            (t[41] = R))
          : (R = t[41]);
        let z;
        return (
          t[42] !== r || t[43] !== C || t[44] !== R
            ? ((z = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [C, R],
              })),
              (t[42] = r),
              (t[43] = C),
              (t[44] = R),
              (t[45] = z))
            : (z = t[45]),
          z
        );
      }));
  }))();
}
export { _ as n, v as r, g as t };
//# sourceMappingURL=Dot-179fc96a4fc9.js.map
