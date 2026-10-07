import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (n(),
      (r = { min: 0, max: 4, step: 1, defaultValue: 0 }),
      (i = t({
        startLabel: {
          id: `learningBlock.betaOxidationCycle.step.start`,
          defaultMessage: `Starting molecule`,
        },
        fadOxidationLabel: {
          id: `learningBlock.betaOxidationCycle.step.fadOxidation`,
          defaultMessage: `First oxidation`,
        },
        hydrationLabel: {
          id: `learningBlock.betaOxidationCycle.step.hydration`,
          defaultMessage: `Hydration`,
        },
        nadOxidationLabel: {
          id: `learningBlock.betaOxidationCycle.step.nadOxidation`,
          defaultMessage: `Second oxidation`,
        },
        thiolysisLabel: {
          id: `learningBlock.betaOxidationCycle.step.thiolysis`,
          defaultMessage: `Thiolysis`,
        },
        startCaption: {
          id: `learningBlock.betaOxidationCycle.caption.start`,
          defaultMessage: `A saturated fatty acyl-CoA enters the cycle with its beta carbon two bonds from the CoA end.`,
        },
        fadOxidationCaption: {
          id: `learningBlock.betaOxidationCycle.caption.fadOxidation`,
          defaultMessage: `FAD accepts electrons as a double bond forms between the alpha and beta carbons.`,
        },
        hydrationCaption: {
          id: `learningBlock.betaOxidationCycle.caption.hydration`,
          defaultMessage: `Water adds across the double bond, placing OH on the beta carbon.`,
        },
        nadOxidationCaption: {
          id: `learningBlock.betaOxidationCycle.caption.nadOxidation`,
          defaultMessage: `NAD⁺ accepts electrons as the beta-carbon OH becomes a carbonyl.`,
        },
        thiolysisCaption: {
          id: `learningBlock.betaOxidationCycle.caption.thiolysis`,
          defaultMessage: `CoA-SH splits the bond between the alpha and beta carbons, releasing acetyl-CoA and a chain shortened by two carbons.`,
        },
      })),
      (a = [
        {
          key: `start`,
          label: i.startLabel,
          caption: i.startCaption,
          completedReactions: 0,
          hasFadh2: !1,
          hasNadh: !1,
          hasAcetylCoa: !1,
        },
        {
          key: `fadOxidation`,
          label: i.fadOxidationLabel,
          caption: i.fadOxidationCaption,
          completedReactions: 1,
          hasFadh2: !0,
          hasNadh: !1,
          hasAcetylCoa: !1,
        },
        {
          key: `hydration`,
          label: i.hydrationLabel,
          caption: i.hydrationCaption,
          completedReactions: 2,
          hasFadh2: !0,
          hasNadh: !1,
          hasAcetylCoa: !1,
        },
        {
          key: `nadOxidation`,
          label: i.nadOxidationLabel,
          caption: i.nadOxidationCaption,
          completedReactions: 3,
          hasFadh2: !0,
          hasNadh: !0,
          hasAcetylCoa: !1,
        },
        {
          key: `thiolysis`,
          label: i.thiolysisLabel,
          caption: i.thiolysisCaption,
          completedReactions: 4,
          hasFadh2: !0,
          hasNadh: !0,
          hasAcetylCoa: !0,
        },
      ]),
      (o = (e, t, n) => Math.min(Math.max(e, t), n)),
      (s = (e) => ({
        stepIndex: o(
          Math.round(
            Number.isFinite(e.stepIndex) ? Number(e.stepIndex) : r.defaultValue,
          ),
          r.min,
          r.max,
        ),
      })),
      (c = (e) => {
        let t = s(e);
        return { safeValues: t, activeStep: a[t.stepIndex] };
      }),
      (l = (e, t) => (t ? t.formatMessage(e) : e.defaultMessage)),
      (u = (e, t) => l(e.label, t)),
      (d = (e, t) => {
        let { activeStep: n } = c(e);
        return l(n.caption, t);
      }));
  }))();
}
export { f as a, u as i, c as n, s as o, d as r, r as t };
//# sourceMappingURL=model-ee630e26d3f1.js.map
