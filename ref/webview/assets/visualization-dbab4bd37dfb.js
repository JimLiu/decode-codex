import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { o as p, u as m } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as h, r as g, t as _ } from "./button-a9047f567576.js";
import { n as v, t as y } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as b,
  i as x,
  n as S,
  r as C,
  t as w,
} from "./model-4b01cc6c2e76.js";
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-pine-needles-v1@3x-6510c6a4b12e.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `image-icon-smooth-magnolia-leaf-v1@3x-34b431ff19ad.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(
        `image-icon-spruce-needles-v1@3x-b3a4dfd6246b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    j =
      `` +
      new URL(
        `image-icon-toothed-birch-leaf-v1@3x-5edd8a2c8605.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var N;
function P() {
  return (P = e(() => {
    (E(),
      O(),
      A(),
      M(),
      (N = {
        bundled: { colorMode: `semantic`, source: T },
        single: { colorMode: `semantic`, source: k },
        smooth: { colorMode: `semantic`, source: D },
        toothed: { colorMode: `semantic`, source: j },
      }));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      g(),
      s(),
      m(),
      v(),
      d(),
      P(),
      x(),
      (F = i()),
      (I = `var(--learning-block-accent)`),
      (L = `var(--learning-block-color-primary)`),
      (R = `var(--learning-block-color-secondary)`),
      (z = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (B = `var(--text-secondary)`),
      (V = t({
        match: {
          id: `learningBlock.dichotomousKey.ariaMatch`,
          defaultMessage: `The selected traits match the specimen.`,
        },
        mismatch: {
          id: `learningBlock.dichotomousKey.ariaMismatch`,
          defaultMessage: `The selected traits do not match the specimen.`,
        },
      })),
      (H = t({
        match: {
          id: `learningBlock.dichotomousKey.caption.middle`,
          defaultMessage: `2 candidates · {trait}: {names}`,
        },
        mismatch: {
          id: `learningBlock.dichotomousKey.caption.middleMismatch`,
          defaultMessage: `2 candidates · {trait} does not match the specimen: {names}`,
        },
      })),
      (U = t({
        match: {
          id: `learningBlock.dichotomousKey.caption.match`,
          defaultMessage: `{first} → {second} · {name} matches the specimen`,
        },
        mismatch: {
          id: `learningBlock.dichotomousKey.caption.mismatch`,
          defaultMessage: `{first} → {second} · {name} does not match the specimen`,
        },
      })),
      (W = (e) => ({
        unknown: e.formatMessage({
          id: `learningBlock.dichotomousKey.unknown`,
          defaultMessage: `Unknown specimen`,
        }),
        start: e.formatMessage({
          id: `learningBlock.dichotomousKey.start`,
          defaultMessage: `1 · Leaf form`,
        }),
        needles: e.formatMessage({
          id: `learningBlock.dichotomousKey.needles`,
          defaultMessage: `Needle-like`,
        }),
        broad: e.formatMessage({
          id: `learningBlock.dichotomousKey.broad`,
          defaultMessage: `Broad leaf`,
        }),
        needleNode: e.formatMessage({
          id: `learningBlock.dichotomousKey.needleNode`,
          defaultMessage: `2 · Needle pattern`,
        }),
        edgeNode: e.formatMessage({
          id: `learningBlock.dichotomousKey.edgeNode`,
          defaultMessage: `2 · Leaf edge`,
        }),
        single: e.formatMessage({
          id: `learningBlock.dichotomousKey.single`,
          defaultMessage: `Single needles`,
        }),
        singleBranch: e.formatMessage({
          id: `learningBlock.dichotomousKey.singleBranch`,
          defaultMessage: `Single`,
        }),
        bundled: e.formatMessage({
          id: `learningBlock.dichotomousKey.bundled`,
          defaultMessage: `Bundled needles`,
        }),
        bundledBranch: e.formatMessage({
          id: `learningBlock.dichotomousKey.bundledBranch`,
          defaultMessage: `Bundles`,
        }),
        smooth: e.formatMessage({
          id: `learningBlock.dichotomousKey.smooth`,
          defaultMessage: `Smooth edge`,
        }),
        smoothBranch: e.formatMessage({
          id: `learningBlock.dichotomousKey.smoothBranch`,
          defaultMessage: `Smooth`,
        }),
        toothed: e.formatMessage({
          id: `learningBlock.dichotomousKey.toothed`,
          defaultMessage: `Toothed edge`,
        }),
        toothedBranch: e.formatMessage({
          id: `learningBlock.dichotomousKey.toothedBranch`,
          defaultMessage: `Toothed`,
        }),
        spruce: e.formatMessage({
          id: `learningBlock.dichotomousKey.spruce`,
          defaultMessage: `Spruce`,
        }),
        pine: e.formatMessage({
          id: `learningBlock.dichotomousKey.pine`,
          defaultMessage: `Pine`,
        }),
        magnolia: e.formatMessage({
          id: `learningBlock.dichotomousKey.magnolia`,
          defaultMessage: `Magnolia`,
        }),
        birch: e.formatMessage({
          id: `learningBlock.dichotomousKey.birch`,
          defaultMessage: `Birch`,
        }),
      })),
      (G = ({ active: e = !1, children: t, left: n, top: r, width: i }) =>
        (0, F.jsx)(p, {
          "aria-hidden": !0,
          bodyHeight: 38,
          bodyWidth: i,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: e
            ? `text-xs font-semibold text-token-text-primary`
            : `text-xs text-token-text-secondary`,
          contentStyle: { textAlign: `center`, whiteSpace: `normal` },
          fill: z,
          paddingX: 4,
          pointerHeight: 0,
          pointerSide: `top`,
          pointerWidth: 0,
          style: { left: n, top: r },
          children: (0, F.jsx)(`span`, {
            className: `block break-words whitespace-normal`,
            style: { width: i - 8 },
            children: t,
          }),
        })),
      (K = ({ active: e, from: t, to: n }) =>
        (0, F.jsx)(f, {
          className: `transition-opacity duration-150 motion-reduce:transition-none`,
          color: e ? I : B,
          from: t,
          opacity: e ? 1 : 0.72,
          strokeWidth: e ? 2.5 : 1.5,
          to: n,
          variant: `roundedArrowAccent`,
          vectorEffect: `non-scaling-stroke`,
        })),
      (q = ({
        kind: e,
        image: t = !1,
        muted: n = !1,
        scale: r = 1,
        x: i,
        y: a,
      }) => {
        let o = e === `smooth` || e === `toothed` ? L : R,
          s = n ? B : o;
        if (t)
          return (0, F.jsx)(`g`, {
            opacity: n ? 0.72 : 1,
            transform: `translate(${i} ${a}) scale(${r})`,
            children: (0, F.jsx)(y, {
              asset: N[e],
              height: 56,
              width: 48,
              x: -24,
              y: -28,
            }),
          });
        if (e === `single` || e === `bundled`)
          return (0, F.jsxs)(`g`, {
            opacity: n ? 0.72 : 1,
            transform: `translate(${i} ${a}) scale(${r})`,
            children: [
              (0, F.jsx)(`path`, {
                d: `M -16 10 L 15 -10`,
                fill: `none`,
                stroke: s,
                strokeLinecap: `round`,
                strokeWidth: `2.2`,
              }),
              (e === `single`
                ? [
                    `M -10 6 L -14 -5`,
                    `M -5 2 L -8 -10`,
                    `M 1 -2 L 1 -14`,
                    `M 7 -6 L 11 -16`,
                    `M -8 6 L -1 15`,
                    `M -2 2 L 6 12`,
                  ]
                : [
                    `M -9 5 L -14 -10`,
                    `M -9 5 L -9 -12`,
                    `M -9 5 L -3 -11`,
                    `M 3 -3 L -2 -17`,
                    `M 3 -3 L 4 -18`,
                    `M 3 -3 L 11 -16`,
                  ]
              ).map((e) =>
                (0, F.jsx)(
                  `path`,
                  {
                    d: e,
                    fill: `none`,
                    stroke: s,
                    strokeLinecap: `round`,
                    strokeWidth: `1.7`,
                  },
                  e,
                ),
              ),
            ],
          });
        let c =
          e === `smooth`
            ? `M 0 -20 C 17 -13 17 10 0 22 C -17 10 -17 -13 0 -20 Z`
            : `M 0 -22 L 5 -18 L 9 -19 L 10 -14 L 15 -12 L 14 -7 L 18 -3 L 14 1 L 16 6 L 11 8 L 11 13 L 6 13 L 4 18 L 0 22 L -4 18 L -6 13 L -11 13 L -11 8 L -16 6 L -14 1 L -18 -3 L -14 -7 L -15 -12 L -10 -14 L -9 -19 L -5 -18 Z`;
        return (0, F.jsxs)(`g`, {
          opacity: n ? 0.72 : 1,
          transform: `translate(${i} ${a}) scale(${r})`,
          children: [
            (0, F.jsx)(`path`, {
              d: c,
              fill: o,
              fillOpacity: n ? 0.08 : 0.2,
              stroke: s,
              strokeLinejoin: `round`,
              strokeWidth: `2`,
            }),
            (0, F.jsx)(`path`, {
              d: `M 0 -13 L 0 22 M 0 -2 L -8 -9 M 0 4 L 9 -2 M 0 10 L -7 5`,
              fill: `none`,
              stroke: s,
              strokeLinecap: `round`,
              strokeWidth: `1.25`,
            }),
          ],
        });
      }),
      (J = ({
        active: e,
        image: t = !1,
        kind: n,
        matched: r,
        terminal: i,
        x: a,
      }) =>
        (0, F.jsxs)(`g`, {
          className: `dichotomous-key-endpoint`,
          children: [
            (0, F.jsx)(`circle`, {
              cx: a,
              cy: 243,
              fill: z,
              r: 25,
              stroke: e ? I : B,
              strokeDasharray: e ? void 0 : `3 3`,
              strokeOpacity: e ? 1 : 0.78,
              strokeWidth: e ? 2.4 : 1.5,
            }),
            (0, F.jsx)(q, {
              kind: n,
              image: t,
              muted: !e,
              scale: 0.76,
              x: a,
              y: 242,
            }),
            i && e
              ? (0, F.jsxs)(`g`, {
                  children: [
                    (0, F.jsx)(`circle`, {
                      cx: a + 20,
                      cy: 223,
                      fill: z,
                      r: 8,
                      stroke: I,
                    }),
                    r
                      ? (0, F.jsx)(`path`, {
                          d: `M ${a + 16} 223 L ${a + 19} 226 L ${a + 24} 220`,
                          fill: `none`,
                          stroke: I,
                          strokeLinecap: `round`,
                          strokeLinejoin: `round`,
                          strokeWidth: `1.8`,
                        })
                      : (0, F.jsx)(`path`, {
                          d: `M ${a + 17} 220 L ${a + 23} 226 M ${a + 23} 220 L ${a + 17} 226`,
                          fill: `none`,
                          stroke: I,
                          strokeLinecap: `round`,
                          strokeWidth: `1.8`,
                        }),
                  ],
                })
              : null,
          ],
        })),
      (Y = (e) =>
        e.firstChoice !== 0 && (e.firstChoice !== 1 || e.secondChoice !== 0)),
      (X = ({ presentationMode: e, values: t }) => {
        let n = r(),
          i = W(n),
          a = b(t),
          o = new Set(C(a)),
          s = a.firstChoice === 0,
          c = a.firstChoice === 1,
          l = a.secondChoice !== -1,
          u = Y(a),
          d = n.formatMessage(
            {
              id: `learningBlock.dichotomousKey.visualizationAria`,
              defaultMessage: `Dichotomous key for a broad, toothed unknown leaf. {count} of 4 organisms remain: {names}. {status}`,
            },
            {
              count: o.size,
              names: n.formatList(
                Array.from(o).map((e) => i[e]),
                { type: `conjunction` },
              ),
              status: l ? n.formatMessage(V[u ? `match` : `mismatch`]) : ``,
            },
          );
        return e === `thumbnail`
          ? (0, F.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              children: (0, F.jsxs)(`svg`, {
                "aria-label": d,
                className: `h-full w-full`,
                role: `img`,
                viewBox: `0 0 150 112`,
                children: [
                  (0, F.jsx)(q, { kind: `toothed`, scale: 0.9, x: 25, y: 32 }),
                  (0, F.jsx)(f, {
                    color: I,
                    from: { x: 49, y: 32 },
                    strokeWidth: 2,
                    to: { x: 67, y: 32 },
                    variant: `roundedArrowAccent`,
                  }),
                  (0, F.jsx)(`circle`, { cx: 77, cy: 32, fill: I, r: 5 }),
                  (0, F.jsx)(K, {
                    active: s,
                    from: { x: 74, y: 36 },
                    to: { x: 58, y: 57 },
                  }),
                  (0, F.jsx)(K, {
                    active: c,
                    from: { x: 80, y: 36 },
                    to: { x: 96, y: 57 },
                  }),
                  (0, F.jsx)(`circle`, {
                    cx: 55,
                    cy: 61,
                    fill: s ? I : B,
                    opacity: s ? 1 : 0.72,
                    r: 4,
                  }),
                  (0, F.jsx)(`circle`, {
                    cx: 99,
                    cy: 61,
                    fill: c ? I : B,
                    opacity: c ? 1 : 0.72,
                    r: 4,
                  }),
                  (0, F.jsx)(K, {
                    active: s && a.secondChoice === 0,
                    from: { x: 52, y: 65 },
                    to: { x: 37, y: 81 },
                  }),
                  (0, F.jsx)(K, {
                    active: s && a.secondChoice === 1,
                    from: { x: 58, y: 65 },
                    to: { x: 69, y: 81 },
                  }),
                  (0, F.jsx)(K, {
                    active: c && a.secondChoice === 0,
                    from: { x: 96, y: 65 },
                    to: { x: 87, y: 81 },
                  }),
                  (0, F.jsx)(K, {
                    active: c && a.secondChoice === 1,
                    from: { x: 102, y: 65 },
                    to: { x: 118, y: 81 },
                  }),
                  (0, F.jsx)(q, {
                    kind: `single`,
                    muted: !o.has(`spruce`),
                    scale: 0.55,
                    x: 23,
                    y: 96,
                  }),
                  (0, F.jsx)(q, {
                    kind: `bundled`,
                    muted: !o.has(`pine`),
                    scale: 0.55,
                    x: 59,
                    y: 96,
                  }),
                  (0, F.jsx)(q, {
                    kind: `smooth`,
                    muted: !o.has(`magnolia`),
                    scale: 0.55,
                    x: 97,
                    y: 96,
                  }),
                  (0, F.jsx)(q, {
                    kind: `toothed`,
                    muted: !o.has(`birch`),
                    scale: 0.55,
                    x: 133,
                    y: 96,
                  }),
                ],
              }),
            })
          : (0, F.jsx)(`div`, {
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
              "data-learning-block-wide-width": `full`,
              "data-dichotomous-key-standard": !0,
              children: (0, F.jsxs)(`div`, {
                className: `relative h-full min-h-[244px] w-full max-w-[680px]`,
                children: [
                  (0, F.jsxs)(`svg`, {
                    "aria-label": d,
                    className: `absolute inset-0 h-full w-full`,
                    preserveAspectRatio: `none`,
                    role: `img`,
                    viewBox: `0 0 520 300`,
                    children: [
                      (0, F.jsx)(`g`, {
                        className: `dichotomous-key-specimen`,
                        children: (0, F.jsx)(q, {
                          kind: `toothed`,
                          image: !0,
                          scale: 1.35,
                          x: 48,
                          y: 70,
                        }),
                      }),
                      (0, F.jsx)(f, {
                        color: I,
                        from: { x: 85, y: 70 },
                        strokeWidth: 2,
                        to: { x: 246, y: 70 },
                        variant: `roundedArrowAccent`,
                        vectorEffect: `non-scaling-stroke`,
                      }),
                      (0, F.jsx)(`circle`, {
                        className: `dichotomous-key-node`,
                        cx: 260,
                        cy: 70,
                        fill: I,
                        r: 8,
                      }),
                      (0, F.jsx)(K, {
                        active: s,
                        from: { x: 254, y: 77 },
                        to: { x: 140, y: 143 },
                      }),
                      (0, F.jsx)(K, {
                        active: c,
                        from: { x: 266, y: 77 },
                        to: { x: 380, y: 143 },
                      }),
                      (0, F.jsx)(`circle`, {
                        className: `dichotomous-key-node`,
                        cx: 135,
                        cy: 150,
                        fill: s ? I : B,
                        opacity: s ? 1 : 0.72,
                        r: 7,
                      }),
                      (0, F.jsx)(`circle`, {
                        className: `dichotomous-key-node`,
                        cx: 385,
                        cy: 150,
                        fill: c ? I : B,
                        opacity: c ? 1 : 0.72,
                        r: 7,
                      }),
                      (0, F.jsx)(K, {
                        active: s && a.secondChoice === 0,
                        from: { x: 131, y: 157 },
                        to: { x: 58, y: 213 },
                      }),
                      (0, F.jsx)(K, {
                        active: s && a.secondChoice === 1,
                        from: { x: 139, y: 157 },
                        to: { x: 184, y: 213 },
                      }),
                      (0, F.jsx)(K, {
                        active: c && a.secondChoice === 0,
                        from: { x: 381, y: 157 },
                        to: { x: 336, y: 213 },
                      }),
                      (0, F.jsx)(K, {
                        active: c && a.secondChoice === 1,
                        from: { x: 389, y: 157 },
                        to: { x: 462, y: 213 },
                      }),
                      (0, F.jsx)(J, {
                        active: o.has(`spruce`),
                        image: !0,
                        kind: `single`,
                        matched: u,
                        terminal: l,
                        x: 55,
                      }),
                      (0, F.jsx)(J, {
                        active: o.has(`pine`),
                        image: !0,
                        kind: `bundled`,
                        matched: u,
                        terminal: l,
                        x: 185,
                      }),
                      (0, F.jsx)(J, {
                        active: o.has(`magnolia`),
                        image: !0,
                        kind: `smooth`,
                        matched: u,
                        terminal: l,
                        x: 335,
                      }),
                      (0, F.jsx)(J, {
                        active: o.has(`birch`),
                        image: !0,
                        kind: `toothed`,
                        matched: u,
                        terminal: l,
                        x: 465,
                      }),
                    ],
                  }),
                  (0, F.jsx)(G, {
                    active: !0,
                    left: `16%`,
                    top: `4%`,
                    width: 108,
                    children: i.unknown,
                  }),
                  (0, F.jsx)(G, {
                    active: !0,
                    left: `50%`,
                    top: `10%`,
                    width: 124,
                    children: i.start,
                  }),
                  (0, F.jsx)(G, {
                    active: s,
                    left: `29%`,
                    top: `31%`,
                    width: 106,
                    children: i.needles,
                  }),
                  (0, F.jsx)(G, {
                    active: c,
                    left: `71%`,
                    top: `31%`,
                    width: 106,
                    children: i.broad,
                  }),
                  (0, F.jsx)(G, {
                    active: s,
                    left: `26%`,
                    top: `43%`,
                    width: 144,
                    children: i.needleNode,
                  }),
                  (0, F.jsx)(G, {
                    active: c,
                    left: `74%`,
                    top: `43%`,
                    width: 116,
                    children: i.edgeNode,
                  }),
                  (0, F.jsx)(G, {
                    active: s && a.secondChoice === 0,
                    left: `14%`,
                    top: `61%`,
                    width: 86,
                    children: i.singleBranch,
                  }),
                  (0, F.jsx)(G, {
                    active: s && a.secondChoice === 1,
                    left: `38%`,
                    top: `69%`,
                    width: 96,
                    children: i.bundledBranch,
                  }),
                  (0, F.jsx)(G, {
                    active: c && a.secondChoice === 0,
                    left: `62%`,
                    top: `61%`,
                    width: 86,
                    children: i.smoothBranch,
                  }),
                  (0, F.jsx)(G, {
                    active: c && a.secondChoice === 1,
                    left: `86%`,
                    top: `69%`,
                    width: 86,
                    children: i.toothedBranch,
                  }),
                  (0, F.jsx)(`div`, {
                    className: `pointer-events-none absolute right-0 bottom-0 left-0 grid text-center text-xs leading-4`,
                    style: { gridTemplateColumns: `repeat(4, minmax(0, 1fr))` },
                    children: [`spruce`, `pine`, `magnolia`, `birch`].map((e) =>
                      (0, F.jsx)(
                        `span`,
                        {
                          className: o.has(e)
                            ? `text-token-text-primary font-semibold break-all`
                            : `text-token-text-secondary break-all`,
                          children: i[e],
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            });
      }),
      (Z = ({ setValues: e, values: t }) => {
        let n = r(),
          i = W(n),
          o = b(t),
          s = o.secondChoice !== -1,
          c = o.firstChoice === -1,
          u = c
            ? [i.needles, i.broad]
            : o.firstChoice === 0
              ? [i.single, i.bundled]
              : [i.smooth, i.toothed];
        return (0, F.jsxs)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.dichotomousKey.screenReaderHelp`,
            defaultMessage: `Compare both trait statements with the unknown leaf, then choose the matching statement.`,
          }),
          children: [
            s
              ? null
              : (0, F.jsx)(h, {
                  columns: 2,
                  children: u.map((t, r) =>
                    (0, F.jsx)(
                      _,
                      {
                        "aria-label": n.formatMessage(
                          {
                            id: `learningBlock.dichotomousKey.chooseTrait`,
                            defaultMessage: `Choose {trait}`,
                          },
                          { trait: t },
                        ),
                        onClick: () =>
                          e(
                            (e) => S(e, r),
                            a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                          ),
                        children: t,
                      },
                      t,
                    ),
                  ),
                }),
            (0, F.jsx)(h, {
              children: (0, F.jsx)(_, {
                disabled: c,
                onClick: () =>
                  e({ ...w }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT),
                children: n.formatMessage({
                  id: `learningBlock.dichotomousKey.startAgain`,
                  defaultMessage: `Start again`,
                }),
              }),
            }),
          ],
        });
      }),
      (Q = ({ values: e }) => {
        let t = r(),
          n = W(t),
          i = b(e),
          a = C(i),
          o = i.firstChoice === 0 ? n.needles : n.broad,
          s =
            i.firstChoice === 0
              ? i.secondChoice === 0
                ? n.single
                : n.bundled
              : i.secondChoice === 0
                ? n.smooth
                : n.toothed,
          l =
            i.firstChoice === -1
              ? t.formatMessage({
                  id: `learningBlock.dichotomousKey.caption.start`,
                  defaultMessage: `4 candidates · Compare leaf form`,
                })
              : i.secondChoice === -1
                ? t.formatMessage(
                    H[i.firstChoice === 0 ? `mismatch` : `match`],
                    {
                      names: t.formatList(
                        a.map((e) => n[e]),
                        { type: `conjunction` },
                      ),
                      trait: o,
                    },
                  )
                : t.formatMessage(U[Y(i) ? `match` : `mismatch`], {
                    first: o,
                    name: n[a[0]],
                    second: s,
                  });
        return (0, F.jsx)(u, {
          reserveLines: 2,
          children: (0, F.jsx)(c, { variant: `title`, children: l }),
        });
      }));
  }))();
}
$();
export {
  Q as DichotomousKeyCaption,
  Z as DichotomousKeyControls,
  X as DichotomousKeyVisualization,
};
//# sourceMappingURL=visualization-dbab4bd37dfb.js.map
