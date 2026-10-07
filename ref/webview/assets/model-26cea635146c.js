import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      (r = { min: 1, max: 4, step: 1, defaultValue: 1 }),
      (i = t({
        temperature: {
          id: `learningBlock.pcrCycle.temperature`,
          defaultMessage: `{temperature, number} °C`,
        },
        startLabel: {
          id: `learningBlock.pcrCycle.stage.start`,
          defaultMessage: `Reaction setup`,
        },
        startShortLabel: {
          id: `learningBlock.pcrCycle.stageShort.start`,
          defaultMessage: `Setup`,
        },
        startSummary: {
          id: `learningBlock.pcrCycle.summary.start`,
          defaultMessage: `PCR ingredients are combined.`,
        },
        startCaptionDetail: {
          id: `learningBlock.pcrCycle.captionDetail.start`,
          defaultMessage: `PCR ingredients are combined ({temperature}).`,
        },
        denaturingLabel: {
          id: `learningBlock.pcrCycle.stage.denaturing`,
          defaultMessage: `Denaturation`,
        },
        denaturingShortLabel: {
          id: `learningBlock.pcrCycle.stageShort.denaturing`,
          defaultMessage: `Denature`,
        },
        denaturingSummary: {
          id: `learningBlock.pcrCycle.summary.denaturing`,
          defaultMessage: `Heat separates DNA strands.`,
        },
        denaturingCaptionDetail: {
          id: `learningBlock.pcrCycle.captionDetail.denaturing`,
          defaultMessage: `Heat separates DNA strands ({temperature}).`,
        },
        annealingLabel: {
          id: `learningBlock.pcrCycle.stage.annealing`,
          defaultMessage: `Annealing`,
        },
        annealingShortLabel: {
          id: `learningBlock.pcrCycle.stageShort.annealing`,
          defaultMessage: `Anneal`,
        },
        annealingSummary: {
          id: `learningBlock.pcrCycle.summary.annealing`,
          defaultMessage: `Primers bind DNA templates.`,
        },
        annealingCaptionDetail: {
          id: `learningBlock.pcrCycle.captionDetail.annealing`,
          defaultMessage: `Primers bind DNA templates ({temperature}).`,
        },
        extensionLabel: {
          id: `learningBlock.pcrCycle.stage.extension`,
          defaultMessage: `Extension`,
        },
        extensionShortLabel: {
          id: `learningBlock.pcrCycle.stageShort.extension`,
          defaultMessage: `Extend`,
        },
        extensionSummary: {
          id: `learningBlock.pcrCycle.summary.extension`,
          defaultMessage: `Polymerase builds DNA strands.`,
        },
        extensionCaptionDetail: {
          id: `learningBlock.pcrCycle.captionDetail.extension`,
          defaultMessage: `Polymerase builds DNA strands ({temperature}).`,
        },
      })),
      (a = [
        {
          captionDetail: i.startCaptionDetail,
          id: `start`,
          temperatureCelsius: 25,
          label: i.startLabel,
          shortLabel: i.startShortLabel,
          summary: i.startSummary,
        },
        {
          captionDetail: i.denaturingCaptionDetail,
          id: `denaturing`,
          temperatureCelsius: 95,
          label: i.denaturingLabel,
          shortLabel: i.denaturingShortLabel,
          summary: i.denaturingSummary,
        },
        {
          captionDetail: i.annealingCaptionDetail,
          id: `annealing`,
          temperatureCelsius: 55,
          label: i.annealingLabel,
          shortLabel: i.annealingShortLabel,
          summary: i.annealingSummary,
        },
        {
          captionDetail: i.extensionCaptionDetail,
          id: `extension`,
          temperatureCelsius: 72,
          label: i.extensionLabel,
          shortLabel: i.extensionShortLabel,
          summary: i.extensionSummary,
        },
      ]),
      (o = (e, t, n) => Math.min(Math.max(e, t), n)),
      (s = (e, t) => (t ? t.formatMessage(e) : e.defaultMessage)),
      (c = (e) => {
        let t = Number.isFinite(e.stage) ? Number(e.stage) : r.defaultValue;
        return { stage: o(Math.round(t), r.min, r.max) };
      }),
      (l = (e) => {
        let t = c(e);
        return { activeStage: a[t.stage - 1], safeValues: t };
      }),
      (u = (e, t) => s(e.label, t)),
      (d = (e, t) => s(e.shortLabel, t)),
      (f = (e, t) => s(e.summary, t)),
      (p = (e, t) =>
        t ? t.formatMessage(i.temperature, { temperature: e }) : `${e} °C`),
      (m = (e, t) => {
        let { activeStage: n } = l(e),
          r = n.id === `start` ? d(n, t) : u(n, t),
          i = p(n.temperatureCelsius, t);
        return {
          descriptor: r,
          detail: t
            ? t.formatMessage(n.captionDetail, { temperature: i })
            : n.captionDetail.defaultMessage.replace(`{temperature}`, i),
        };
      }));
  }))();
}
export {
  p as a,
  h as c,
  l as i,
  c as l,
  r as n,
  u as o,
  m as r,
  f as s,
  a as t,
};
//# sourceMappingURL=model-26cea635146c.js.map
