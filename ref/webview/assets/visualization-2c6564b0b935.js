import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as h } from "./type-7a83abf1c6c4.js";
var g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      h(),
      (g = r()),
      (_ = m.parameters.initial_shielding.allowedValues),
      (v = (e) => {
        let t = _.indexOf(e);
        return t < 0 ? _.length - 1 : t;
      }),
      (y = (e) => _[v(e)] ?? `lead-or-concrete`),
      (b = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = y(e.initial_shielding),
          o =
            a === `none`
              ? r.formatMessage({
                  id: `learningBlock.radiationPenetration.controlNone`,
                  defaultMessage: `No shielding`,
                })
              : a === `paper`
                ? r.formatMessage({
                    id: `learningBlock.radiationPenetration.controlPaper`,
                    defaultMessage: `Paper: alpha stops`,
                  })
                : a === `aluminium-or-plastic`
                  ? r.formatMessage({
                      id: `learningBlock.radiationPenetration.controlAluminiumPlastic`,
                      defaultMessage: `Aluminium or plastic: beta stops`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.radiationPenetration.controlLeadConcrete`,
                      defaultMessage: `Lead or concrete: gamma is reduced`,
                    });
        return (0, g.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.radiationPenetration.controlHelp`,
            defaultMessage: `Move through the shielding stages to compare which radiation continues.`,
          }),
          children: (0, g.jsx)(d, {
            inputs: [
              {
                min: 0,
                max: _.length - 1,
                step: 1,
                value: v(a),
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.radiationPenetration.shieldingAria`,
                  defaultMessage: `Shielding stage`,
                }),
                ariaValueText: o,
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      initial_shielding: _[Math.round(e)] ?? `lead-or-concrete`,
                    }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (x = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = y(e.initial_shielding),
          i =
            r === `none`
              ? t.formatMessage({
                  id: `learningBlock.radiationPenetration.captionNone`,
                  defaultMessage: `No shielding: alpha, beta, and gamma continue`,
                })
              : r === `paper`
                ? t.formatMessage({
                    id: `learningBlock.radiationPenetration.captionPaper`,
                    defaultMessage: `Paper stops typical alpha; beta and gamma continue. Internal alpha is hazardous`,
                  })
                : r === `aluminium-or-plastic`
                  ? t.formatMessage({
                      id: `learningBlock.radiationPenetration.captionAluminiumPlastic`,
                      defaultMessage: `Thin aluminium or plastic stops typical beta; gamma continues`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.radiationPenetration.captionLeadConcrete`,
                      defaultMessage: `Thick lead or concrete greatly reduces gamma; some still emerges`,
                    });
        return (0, g.jsx)(l, {
          reserveLines: 2,
          children: (0, g.jsx)(s, { content: i }),
        });
      }),
      (S = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = v(y(e.initial_shielding)),
          a = t === `thumbnail`,
          o = r.formatMessage(
            {
              id: `learningBlock.radiationPenetration.visualAria`,
              defaultMessage: `Radiation shielding diagram. {result} Alpha is least penetrating, beta is intermediate, and gamma is most penetrating.`,
            },
            {
              result:
                i === 0
                  ? r.formatMessage({
                      id: `learningBlock.radiationPenetration.ariaNone`,
                      defaultMessage: `No barrier is present.`,
                    })
                  : i === 1
                    ? r.formatMessage({
                        id: `learningBlock.radiationPenetration.ariaPaper`,
                        defaultMessage: `Paper stops typical alpha while beta and gamma continue.`,
                      })
                    : i === 2
                      ? r.formatMessage({
                          id: `learningBlock.radiationPenetration.ariaAluminiumPlastic`,
                          defaultMessage: `Paper stops typical alpha and thin aluminium or plastic stops typical beta; gamma continues.`,
                        })
                      : r.formatMessage({
                          id: `learningBlock.radiationPenetration.ariaLeadConcrete`,
                          defaultMessage: `Paper stops typical alpha, thin aluminium or plastic stops typical beta, and thick lead or concrete greatly reduces gamma while some emerges.`,
                        }),
            },
          ),
          s = [
            {
              symbol: `α`,
              color: `var(--learning-block-color-companion)`,
              end: i >= 1 ? 178 : 382,
            },
            {
              symbol: `β`,
              color: `var(--learning-block-color-secondary)`,
              end: i >= 2 ? 268 : 382,
            },
            {
              symbol: `γ`,
              color: `var(--learning-block-color-primary)`,
              end: i >= 3 ? 336 : 382,
            },
          ],
          c = [
            {
              key: `paper`,
              active: i >= 1,
              left: `44.5%`,
              width: a ? 2 : 4,
              label: r.formatMessage({
                id: `learningBlock.radiationPenetration.paperVisual`,
                defaultMessage: `Paper`,
              }),
              labelStyle: { bottom: 48, left: `calc(44.5% - 45px)`, width: 90 },
            },
            {
              key: `aluminium-or-plastic`,
              active: i >= 2,
              left: `67%`,
              width: a ? 4 : 9,
              label: r.formatMessage({
                id: `learningBlock.radiationPenetration.aluminiumPlasticVisual`,
                defaultMessage: `Al / plastic`,
              }),
              labelStyle: { bottom: 24, left: `calc(67% - 56px)`, width: 112 },
            },
            {
              key: `lead-or-concrete`,
              active: i >= 3,
              left: `84%`,
              width: a ? 7 : 22,
              label: r.formatMessage({
                id: `learningBlock.radiationPenetration.leadConcreteVisual`,
                defaultMessage: `Lead / concrete`,
              }),
              labelStyle: { bottom: 0, right: 0, width: `min(138px, 46%)` },
            },
          ];
        return (0, g.jsx)(`div`, {
          role: `img`,
          "aria-label": o,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex w-full min-w-0 items-center justify-center`,
          style: { height: a ? 76 : 252, padding: a ? 7 : 24 },
          children: (0, g.jsxs)(`div`, {
            className: `flex h-full min-h-0 w-full max-w-[680px] flex-col`,
            children: [
              (0, g.jsxs)(`div`, {
                className: `relative min-h-0 w-full flex-1`,
                children: [
                  c
                    .filter((e) => e.active)
                    .map((e) =>
                      (0, g.jsx)(
                        `span`,
                        {
                          "aria-hidden": `true`,
                          className: `border-token-border-heavy absolute inset-y-0 rounded-sm border`,
                          style: {
                            backgroundColor: `var(--bg-secondary)`,
                            left: e.left,
                            width: e.width,
                          },
                        },
                        e.key,
                      ),
                    ),
                  (0, g.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `pointer-events-none absolute inset-0 size-full`,
                    preserveAspectRatio: `none`,
                    viewBox: `0 0 400 140`,
                    children: [
                      s.map((e, t) => {
                        let n = 18 + t * 52;
                        return (0, g.jsx)(
                          p,
                          {
                            color: e.color,
                            from: { x: 76, y: n },
                            strokeWidth: a ? 7 : 4,
                            to: { x: e.end, y: n },
                          },
                          e.symbol,
                        );
                      }),
                      i >= 3 &&
                        (0, g.jsxs)(g.Fragment, {
                          children: [
                            (0, g.jsx)(`g`, {
                              opacity: 0.62,
                              children: (0, g.jsx)(p, {
                                color: `var(--learning-block-color-primary)`,
                                from: { x: 336, y: 122 },
                                strokeWidth: a ? 7 : 4,
                                to: { x: 363, y: 122 },
                              }),
                            }),
                            (0, g.jsx)(`g`, {
                              opacity: 0.34,
                              children: (0, g.jsx)(p, {
                                color: `var(--learning-block-color-primary)`,
                                from: { x: 363, y: 122 },
                                strokeWidth: a ? 7 : 4,
                                to: { x: 390, y: 122 },
                              }),
                            }),
                          ],
                        }),
                    ],
                  }),
                  !a &&
                    (0, g.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `border-token-border-heavy text-token-text-secondary absolute flex size-6 items-center justify-center rounded-full border text-xs`,
                      style: {
                        left: `max(0px, calc(19% - 58px))`,
                        top: `calc(50% - 12px)`,
                      },
                      children: `☢`,
                    }),
                  s.map((e, t) =>
                    (0, g.jsx)(
                      `span`,
                      {
                        "aria-hidden": `true`,
                        className: `absolute text-xs font-semibold`,
                        style: {
                          color: e.color,
                          left: a ? 0 : `calc(19% - 20px)`,
                          top: `calc(${(18 + t * 52) / 1.4}% - 8px)`,
                        },
                        children: e.symbol,
                      },
                      e.symbol,
                    ),
                  ),
                ],
              }),
              !a &&
                (0, g.jsx)(`div`, {
                  className: `relative mt-2 h-[72px] shrink-0`,
                  children: c
                    .filter((e) => e.active)
                    .map((e) =>
                      (0, g.jsx)(
                        `span`,
                        {
                          className: `text-token-text-secondary absolute text-center text-xs leading-tight`,
                          style: e.labelStyle,
                          children: e.label,
                        },
                        e.key,
                      ),
                    ),
                }),
            ],
          }),
        });
      }));
  }))();
}
C();
export {
  x as RadiationPenetrationCaption,
  b as RadiationPenetrationControls,
  S as RadiationPenetrationVisualization,
};
//# sourceMappingURL=visualization-2c6564b0b935.js.map
