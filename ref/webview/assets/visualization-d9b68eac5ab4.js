import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { r as l, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { i as u, r as d } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as f,
  n as p,
  o as te,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  a as m,
  c as h,
  i as ne,
  n as g,
  o as _,
  r as v,
  s as y,
} from "./model-23fec778784f.js";
var b,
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
  re,
  j,
  M,
  ie,
  ae,
  N,
  P,
  F,
  I,
  L,
  R,
  oe,
  se,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  ce,
  K,
  q,
  J,
  Y,
  X,
  Z;
function le() {
  return (le = e(() => {
    (o(),
      (b = r()),
      t(),
      p(),
      s(),
      l(),
      u(),
      m(),
      y(),
      (x = i()),
      (S = { width: 432, height: 320 }),
      (C = { x: 40, y: 56, size: 144 }),
      (w = 320),
      (T = 23),
      (E = 9),
      (D = 11),
      (O = 16),
      (k = `x₁`),
      (A = `x₂`),
      (re = `${k} < 4`),
      (j = `${A} > 6`),
      (M = `${k} > 7`),
      (ie = [0, v.lowX1, v.highX1, 10]),
      (ae = [0, v.highX2, 10]),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = `var(--learning-block-accent)`),
      (I = `var(--text-primary)`),
      (L = `var(--text-secondary)`),
      (R = h.parameters.x1),
      (oe = h.parameters.x2),
      (se = { baseMin: g.x1.min, baseMax: g.x1.max, step: g.x1.step }),
      (z = { baseMin: g.x2.min, baseMax: g.x2.max, step: g.x2.step }),
      (B = (e) => C.x + ((e - g.x1.min) / (g.x1.max - g.x1.min)) * C.size),
      (V = (e) =>
        C.y + C.size - ((e - g.x2.min) / (g.x2.max - g.x2.min)) * C.size),
      (H = (e, t) => ({
        x: e.x + (t === `left` ? -23 : t === `right` ? T : 0),
        y: e.y + E,
      })),
      (U = (e) => ({ x: e.x, y: e.y - D })),
      (W = (e, t) => {
        let n = t.x - e.x,
          r = t.y - e.y,
          i = Math.hypot(n, r);
        return i === 0
          ? { x: e.x, y: e.y - O }
          : { x: e.x + (n / i) * O, y: e.y + (r / i) * O };
      }),
      (G = ({
        children: e,
        className: t,
        color: n = I,
        i18nRole: r,
        height: i,
        width: a,
        x: o,
        y: s,
      }) =>
        (0, x.jsx)(`foreignObject`, {
          x: o,
          y: s,
          width: a,
          height: i,
          overflow: `visible`,
          "data-i18n-role": r,
          children: (0, x.jsx)(`div`, {
            className: t,
            dir: `auto`,
            style: {
              alignItems: `center`,
              color: n,
              display: `flex`,
              height: `100%`,
              hyphens: `auto`,
              justifyContent: `center`,
              lineHeight: 1.1,
              overflowWrap: `anywhere`,
              textAlign: `center`,
              width: `100%`,
            },
            children: e,
          }),
        })),
      (ce = (e, t) => {
        let n = { firstTest: re, secondTest: j, thirdTest: M };
        switch (t) {
          case `left-a`:
            return e.formatMessage(
              {
                id: `learningBlock.decisionTreeClassificationPath.path.leftA`,
                defaultMessage: `{firstTest}: Yes → Class A`,
              },
              n,
            );
          case `upper-a`:
            return e.formatMessage(
              {
                id: `learningBlock.decisionTreeClassificationPath.path.upperA`,
                defaultMessage: `{firstTest}: No → {secondTest}: Yes → Class A`,
              },
              n,
            );
          case `right-a`:
            return e.formatMessage(
              {
                id: `learningBlock.decisionTreeClassificationPath.path.rightA`,
                defaultMessage: `{firstTest}: No → {secondTest}: No → {thirdTest}: Yes → Class A`,
              },
              n,
            );
          case `center-b`:
            return e.formatMessage(
              {
                id: `learningBlock.decisionTreeClassificationPath.path.centerB`,
                defaultMessage: `{firstTest}: No → {secondTest}: No → {thirdTest}: No → Class B`,
              },
              n,
            );
        }
      }),
      (K = ({
        active: e,
        classLabel: t,
        height: n,
        regionId: r,
        width: i,
        x: a,
        y: o,
      }) =>
        (0, x.jsx)(`rect`, {
          "data-region-id": r,
          x: a,
          y: o,
          width: i,
          height: n,
          fill: t === `A` ? N : P,
          fillOpacity: e ? 0.36 : 0.11,
          className: `transition-[fill-opacity] duration-150 motion-reduce:transition-none`,
        })),
      (q = ({
        active: e,
        branch: t,
        edgeId: n,
        from: r,
        labelOffset: i = { x: 0, y: 0 },
        to: a,
      }) => {
        let o = (r.x + a.x) / 2 + i.x,
          s = (r.y + a.y) / 2 + i.y;
        return (0, x.jsxs)(`g`, {
          children: [
            (0, x.jsx)(d, {
              "data-edge-id": n,
              from: r,
              to: a,
              variant: `solidAccent`,
              style: { opacity: e ? 1 : 0.25 },
              vectorEffect: `non-scaling-stroke`,
              className: `transition-opacity duration-150 motion-reduce:transition-none`,
            }),
            (0, x.jsx)(G, {
              className: e ? `text-xs font-semibold` : `text-xs`,
              x: o - 24,
              y: s - 9,
              width: 48,
              height: 18,
              color: e ? I : L,
              i18nRole: `branch-label`,
              children: t,
            }),
          ],
        });
      }),
      (J = ({ active: e, center: t, id: n, label: r }) =>
        (0, x.jsxs)(`g`, {
          "data-node-id": n,
          children: [
            (0, x.jsx)(`text`, {
              x: t.x,
              y: t.y - 1,
              textAnchor: `middle`,
              dominantBaseline: `middle`,
              fill: I,
              className: e ? `text-xs font-semibold` : `text-xs`,
              children: r,
            }),
            (0, x.jsx)(d, {
              "data-node-underline": n,
              from: { x: t.x - T, y: t.y + E },
              to: { x: t.x + T, y: t.y + E },
              variant: `solidAccent`,
              style: { opacity: e ? 1 : 0.25 },
              vectorEffect: `non-scaling-stroke`,
              className: `transition-opacity duration-150 motion-reduce:transition-none`,
            }),
          ],
        })),
      (Y = ({ active: e, center: t, classLabel: n, id: r }) => {
        let i = n === `A` ? N : P;
        return (0, x.jsxs)(`g`, {
          "data-leaf-id": r,
          children: [
            (0, x.jsx)(`circle`, {
              "data-leaf-circle": r,
              cx: t.x,
              cy: t.y,
              r: O,
              fill: i,
              fillOpacity: e ? 0.42 : 0.14,
              className: `transition-[fill-opacity] duration-150 motion-reduce:transition-none`,
            }),
            (0, x.jsx)(`text`, {
              x: t.x,
              y: t.y + 0.5,
              textAnchor: `middle`,
              dominantBaseline: `middle`,
              fill: I,
              className: `text-xs font-semibold`,
              children: n,
            }),
          ],
        });
      }),
      (X = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          { inputSelectorProps: o } = f({
            allowed: R,
            control: se,
            onChange: (t) =>
              r(
                _({ ...e, x1: t }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.x1,
            valuesVersion: t,
          }),
          { inputSelectorProps: s } = f({
            allowed: oe,
            control: z,
            onChange: (t) =>
              r(
                _({ ...e, x2: t }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.x2,
            valuesVersion: t,
          }),
          l = i.formatMessage(
            {
              id: `learningBlock.decisionTreeClassificationPath.feature1Control`,
              defaultMessage: `Feature 1 ({x1})`,
            },
            { x1: k },
          ),
          u = i.formatMessage(
            {
              id: `learningBlock.decisionTreeClassificationPath.feature2Control`,
              defaultMessage: `Feature 2 ({x2})`,
            },
            { x2: A },
          );
        return (0, x.jsx)(c, {
          children: (0, x.jsx)(ee, {
            inputs: [
              { ariaLabel: l, variable: k, ...o },
              { ariaLabel: u, variable: A, ...s },
            ],
          }),
        });
      }),
      (Z = ({ values: e, setValues: t, presentationMode: r }) => {
        "use forget";
        let i = n(),
          o = (0, b.useId)(),
          s = (0, b.useRef)(null),
          c = (0, b.useRef)(null),
          { safeValue: l } = te({ allowed: R, control: se, value: e.x1 }),
          { safeValue: ee } = te({ allowed: oe, control: z, value: e.x2 }),
          u = ne({ x1: l, x2: ee }),
          { record: f } = u,
          p = r === `thumbnail`,
          m = B(v.lowX1),
          h = B(v.highX1),
          y = V(v.highX2),
          T = B(f.x1),
          E = V(f.x2),
          D = new Set(u.visitedNodeIds),
          O = new Map(u.steps.map((e) => [e.nodeId, e.outcome])),
          N = ce(i, u.leafId),
          P = {
            featureSpace: i.formatMessage({
              id: `learningBlock.decisionTreeClassificationPath.featureSpace`,
              defaultMessage: `Decision regions`,
            }),
            decisionPath: i.formatMessage({
              id: `learningBlock.decisionTreeClassificationPath.decisionPath`,
              defaultMessage: `Decision tree`,
            }),
            true: i.formatMessage({
              id: `learningBlock.decisionTreeClassificationPath.true`,
              defaultMessage: `Yes`,
            }),
            false: i.formatMessage({
              id: `learningBlock.decisionTreeClassificationPath.false`,
              defaultMessage: `No`,
            }),
            prediction: i.formatMessage(
              {
                id: `learningBlock.decisionTreeClassificationPath.prediction`,
                defaultMessage: `Prediction: Class {classLabel}`,
              },
              { classLabel: u.classLabel },
            ),
          },
          X = i.formatMessage(
            {
              id: `learningBlock.decisionTreeClassificationPath.visualizationAriaLabel`,
              defaultMessage: `Decision tree classifier. The data point has Feature 1 equal to {x1} and Feature 2 equal to {x2}. The path is {path}. The prediction is Class {classLabel}.`,
            },
            {
              x1: i.formatNumber(f.x1, { maximumFractionDigits: 1 }),
              x2: i.formatNumber(f.x2, { maximumFractionDigits: 1 }),
              path: N,
              classLabel: u.classLabel,
            },
          ),
          Z = (e, n) => {
            let r = s.current;
            if (!r) return;
            let i = r.createSVGPoint();
            ((i.x = e.clientX), (i.y = e.clientY));
            let a = r.getScreenCTM();
            if (!a) return;
            let o = i.matrixTransform(a.inverse()),
              c = g.x1.min + ((o.x - C.x) / C.size) * (g.x1.max - g.x1.min),
              l =
                g.x2.min +
                ((C.y + C.size - o.y) / C.size) * (g.x2.max - g.x2.min);
            t(_({ x1: c, x2: l }), n);
          },
          le = (e) => !!e.target.closest(`[data-feature-plot]`),
          ue = (e) => {
            !p &&
              le(e) &&
              ((c.current = e.pointerId),
              e.currentTarget.setPointerCapture(e.pointerId),
              Z(e, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT));
          },
          de = (e) => {
            c.current === e.pointerId &&
              Z(e, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          fe = (e) => {
            c.current === e.pointerId && (c.current = null);
          },
          pe = { x: w, y: 56 },
          me = { x: 256, y: 112 },
          Q = { x: w, y: 128 },
          he = { x: 384, y: 176 },
          $ = { x: w, y: 200 },
          ge = { x: 272, y: 264 },
          _e = { x: 368, y: 264 },
          ve = O.get(`x1-low`),
          ye = O.get(`x2-high`),
          be = O.get(`x1-high`),
          xe = H(pe, `left`),
          Se = H(pe, `middle`),
          Ce = H(Q, `right`),
          we = H(Q, `middle`),
          Te = H($, `left`),
          Ee = H($, `right`);
        return (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${p ? `p-2` : `learning-block-wide-safe-spacing px-6 pt-6 pb-6`}`,
          children: (0, x.jsxs)(`svg`, {
            ref: s,
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${S.width} ${S.height}`,
            role: `img`,
            "aria-label": X,
            className: `h-full w-full max-w-[500px] touch-none select-none`,
            "data-decision-tree-classification-path": p
              ? `thumbnail`
              : `standard`,
            onPointerDown: ue,
            onPointerMove: de,
            onPointerUp: fe,
            onPointerCancel: fe,
            children: [
              (0, x.jsx)(`defs`, {
                children: (0, x.jsx)(`clipPath`, {
                  id: o,
                  children: (0, x.jsx)(`rect`, {
                    x: C.x,
                    y: C.y,
                    width: C.size,
                    height: C.size,
                    rx: 4,
                  }),
                }),
              }),
              p
                ? null
                : (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(G, {
                        className: `text-lg`,
                        x: 40,
                        y: 4,
                        width: 144,
                        height: 40,
                        i18nRole: `decision-regions-heading`,
                        children: P.featureSpace,
                      }),
                      (0, x.jsx)(G, {
                        className: `text-lg`,
                        x: 248,
                        y: 4,
                        width: 144,
                        height: 40,
                        i18nRole: `decision-tree-heading`,
                        children: P.decisionPath,
                      }),
                    ],
                  }),
              (0, x.jsxs)(`g`, {
                "data-feature-plot": !0,
                className: p ? `` : `cursor-crosshair`,
                children: [
                  (0, x.jsxs)(`g`, {
                    clipPath: `url(#${o})`,
                    children: [
                      (0, x.jsx)(K, {
                        active: u.regionId === `left-a`,
                        classLabel: `A`,
                        regionId: `left-a`,
                        x: C.x,
                        y: C.y,
                        width: m - C.x,
                        height: C.size,
                      }),
                      (0, x.jsx)(K, {
                        active: u.regionId === `upper-a`,
                        classLabel: `A`,
                        regionId: `upper-a`,
                        x: m,
                        y: C.y,
                        width: C.x + C.size - m,
                        height: y - C.y,
                      }),
                      (0, x.jsx)(K, {
                        active: u.regionId === `center-b`,
                        classLabel: `B`,
                        regionId: `center-b`,
                        x: m,
                        y,
                        width: h - m,
                        height: C.y + C.size - y,
                      }),
                      (0, x.jsx)(K, {
                        active: u.regionId === `right-a`,
                        classLabel: `A`,
                        regionId: `right-a`,
                        x: h,
                        y,
                        width: C.x + C.size - h,
                        height: C.y + C.size - y,
                      }),
                      (0, x.jsx)(d, {
                        "data-split-id": `x1-low`,
                        from: { x: m, y: C.y },
                        to: { x: m, y: C.y + C.size },
                        variant: `guideDashed`,
                        color: F,
                        opacity: 0.45,
                        strokeWidth: 1.3,
                        dashArray: `4 3`,
                      }),
                      (0, x.jsx)(d, {
                        "data-split-id": `x2-high`,
                        from: { x: m, y },
                        to: { x: C.x + C.size, y },
                        variant: `guideDashed`,
                        color: F,
                        opacity: 0.45,
                        strokeWidth: 1.3,
                        dashArray: `4 3`,
                      }),
                      (0, x.jsx)(d, {
                        "data-split-id": `x1-high`,
                        from: { x: h, y },
                        to: { x: h, y: C.y + C.size },
                        variant: `guideDashed`,
                        color: F,
                        opacity: 0.45,
                        strokeWidth: 1.3,
                        dashArray: `4 3`,
                      }),
                    ],
                  }),
                  ie.map((e) => {
                    let t = B(e);
                    return (0, x.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, x.jsx)(d, {
                            from: { x: t, y: C.y + C.size },
                            to: { x: t, y: C.y + C.size + 4 },
                            variant: `solidAccent`,
                            style: { opacity: 0.45 },
                            strokeWidth: 1,
                          }),
                          p
                            ? null
                            : (0, x.jsx)(`text`, {
                                x: t,
                                y: C.y + C.size + 16,
                                textAnchor: `middle`,
                                fill: L,
                                className:
                                  e === v.lowX1 || e === v.highX1
                                    ? `text-xs font-semibold`
                                    : `text-xs`,
                                children: e,
                              }),
                        ],
                      },
                      e,
                    );
                  }),
                  ae.map((e) => {
                    let t = V(e);
                    return (0, x.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, x.jsx)(d, {
                            from: { x: C.x - 4, y: t },
                            to: { x: C.x, y: t },
                            variant: `solidAccent`,
                            style: { opacity: 0.45 },
                            strokeWidth: 1,
                          }),
                          p
                            ? null
                            : (0, x.jsx)(`text`, {
                                x: C.x - 8,
                                y: t + 0.5,
                                textAnchor: `end`,
                                dominantBaseline: `middle`,
                                fill: L,
                                className:
                                  e === v.highX2
                                    ? `text-xs font-semibold`
                                    : `text-xs`,
                                children: e,
                              }),
                        ],
                      },
                      e,
                    );
                  }),
                  (0, x.jsx)(`text`, {
                    x: C.x + C.size / 2,
                    y: C.y + C.size + (p ? 16 : 24),
                    textAnchor: `middle`,
                    fill: I,
                    className: `text-xs font-semibold`,
                    children: k,
                  }),
                  (0, x.jsx)(`text`, {
                    x: 16,
                    y: C.y + C.size / 2,
                    textAnchor: `middle`,
                    fill: I,
                    className: `text-xs font-semibold`,
                    transform: `rotate(-90 16 ${C.y + C.size / 2})`,
                    children: A,
                  }),
                  (0, x.jsx)(`text`, {
                    x: C.x + 27,
                    y: C.y + 18,
                    textAnchor: `middle`,
                    fill: I,
                    className: `text-xs font-semibold`,
                    opacity: 0.75,
                    children: `A`,
                  }),
                  (0, x.jsx)(`text`, {
                    x: (m + C.x + C.size) / 2,
                    y: C.y + 18,
                    textAnchor: `middle`,
                    fill: I,
                    className: `text-xs font-semibold`,
                    opacity: 0.75,
                    children: `A`,
                  }),
                  (0, x.jsx)(`text`, {
                    x: (m + h) / 2,
                    y: C.y + C.size - 11,
                    textAnchor: `middle`,
                    fill: I,
                    className: `text-xs font-semibold`,
                    opacity: 0.75,
                    children: `B`,
                  }),
                  (0, x.jsx)(`text`, {
                    x: (h + C.x + C.size) / 2,
                    y: C.y + C.size - 11,
                    textAnchor: `middle`,
                    fill: I,
                    className: `text-xs font-semibold`,
                    opacity: 0.75,
                    children: `A`,
                  }),
                  (0, x.jsx)(d, {
                    from: { x: T - 8, y: E },
                    to: { x: T + 8, y: E },
                    variant: `solidAccent`,
                    strokeWidth: 1,
                    style: { opacity: 0.5 },
                  }),
                  (0, x.jsx)(d, {
                    from: { x: T, y: E - 8 },
                    to: { x: T, y: E + 8 },
                    variant: `solidAccent`,
                    strokeWidth: 1,
                    style: { opacity: 0.5 },
                  }),
                  (0, x.jsx)(`circle`, {
                    "data-record-point": !0,
                    cx: T,
                    cy: E,
                    r: 5,
                    fill: F,
                  }),
                ],
              }),
              (0, x.jsxs)(`g`, {
                children: [
                  (0, x.jsx)(q, {
                    active: ve === !0,
                    branch: P.true,
                    edgeId: `root-true`,
                    from: xe,
                    labelOffset: { x: -4, y: -4 },
                    to: W(me, xe),
                  }),
                  (0, x.jsx)(q, {
                    active: ve === !1,
                    branch: P.false,
                    edgeId: `root-false`,
                    from: Se,
                    labelOffset: { x: 12, y: 0 },
                    to: U(Q),
                  }),
                  (0, x.jsx)(q, {
                    active: ye === !0,
                    branch: P.true,
                    edgeId: `second-true`,
                    from: Ce,
                    labelOffset: { x: 4, y: -4 },
                    to: W(he, Ce),
                  }),
                  (0, x.jsx)(q, {
                    active: ye === !1,
                    branch: P.false,
                    edgeId: `second-false`,
                    from: we,
                    labelOffset: { x: -12, y: 0 },
                    to: U($),
                  }),
                  (0, x.jsx)(q, {
                    active: be === !0,
                    branch: P.true,
                    edgeId: `third-true`,
                    from: Te,
                    labelOffset: { x: -4, y: -4 },
                    to: W(ge, Te),
                  }),
                  (0, x.jsx)(q, {
                    active: be === !1,
                    branch: P.false,
                    edgeId: `third-false`,
                    from: Ee,
                    labelOffset: { x: 4, y: -4 },
                    to: W(_e, Ee),
                  }),
                  (0, x.jsx)(J, {
                    active: D.has(`x1-low`),
                    center: pe,
                    id: `x1-low`,
                    label: `${re}?`,
                  }),
                  (0, x.jsx)(J, {
                    active: D.has(`x2-high`),
                    center: Q,
                    id: `x2-high`,
                    label: `${j}?`,
                  }),
                  (0, x.jsx)(J, {
                    active: D.has(`x1-high`),
                    center: $,
                    id: `x1-high`,
                    label: `${M}?`,
                  }),
                  (0, x.jsx)(Y, {
                    active: u.leafId === `left-a`,
                    center: me,
                    classLabel: `A`,
                    id: `left-a`,
                  }),
                  (0, x.jsx)(Y, {
                    active: u.leafId === `upper-a`,
                    center: he,
                    classLabel: `A`,
                    id: `upper-a`,
                  }),
                  (0, x.jsx)(Y, {
                    active: u.leafId === `right-a`,
                    center: ge,
                    classLabel: `A`,
                    id: `right-a`,
                  }),
                  (0, x.jsx)(Y, {
                    active: u.leafId === `center-b`,
                    center: _e,
                    classLabel: `B`,
                    id: `center-b`,
                  }),
                ],
              }),
              p
                ? null
                : (0, x.jsx)(G, {
                    className: `text-xs font-semibold`,
                    x: 232,
                    y: 280,
                    width: 176,
                    height: 32,
                    i18nRole: `prediction`,
                    children: P.prediction,
                  }),
            ],
          }),
        });
      }));
  }))();
}
le();
export {
  X as DecisionTreeClassificationPathControls,
  Z as DecisionTreeClassificationPathVisualization,
};
//# sourceMappingURL=visualization-d9b68eac5ab4.js.map
