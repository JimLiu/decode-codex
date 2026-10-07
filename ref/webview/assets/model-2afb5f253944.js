import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      (r = { min: 1, max: 5, step: 1, defaultValue: 1 }),
      (i = t({
        attachLabel: {
          id: `learningBlock.virusLifeCycle.stage.attach`,
          defaultMessage: `Attach`,
        },
        attachSummary: {
          id: `learningBlock.virusLifeCycle.summary.attach`,
          defaultMessage: `A virus first binds to the host cell surface.`,
        },
        enterLabel: {
          id: `learningBlock.virusLifeCycle.stage.enter`,
          defaultMessage: `Enter`,
        },
        enterSummary: {
          id: `learningBlock.virusLifeCycle.summary.enter`,
          defaultMessage: `The virus enters the host cell before copying begins.`,
        },
        copyLabel: {
          id: `learningBlock.virusLifeCycle.stage.copy`,
          defaultMessage: `Copy`,
        },
        copySummary: {
          id: `learningBlock.virusLifeCycle.summary.copy`,
          defaultMessage: `The cell is used to make viral genomes and parts.`,
        },
        assembleLabel: {
          id: `learningBlock.virusLifeCycle.stage.assemble`,
          defaultMessage: `Assemble`,
        },
        assembleSummary: {
          id: `learningBlock.virusLifeCycle.summary.assemble`,
          defaultMessage: `New virus particles are put together inside the cell.`,
        },
        releaseLabel: {
          id: `learningBlock.virusLifeCycle.stage.release`,
          defaultMessage: `Release`,
        },
        releaseSummary: {
          id: `learningBlock.virusLifeCycle.summary.release`,
          defaultMessage: `Many newly made viruses spread away from the infected cell.`,
        },
      })),
      (a = [
        { id: `attach`, label: i.attachLabel, summary: i.attachSummary },
        { id: `enter`, label: i.enterLabel, summary: i.enterSummary },
        { id: `copy`, label: i.copyLabel, summary: i.copySummary },
        { id: `assemble`, label: i.assembleLabel, summary: i.assembleSummary },
        { id: `release`, label: i.releaseLabel, summary: i.releaseSummary },
      ]),
      (o = (e, t, n) => Math.min(Math.max(e, t), n)),
      (s = (e) => o(Math.round(e), r.min, r.max)),
      (c = (e) => ({
        stage: s(Number.isFinite(e.stage) ? Number(e.stage) : r.defaultValue),
      })),
      (l = (e) => {
        let t = c(e);
        return { safeValues: t, activeStage: a[t.stage - 1] };
      }),
      (u = (e) => a.find((t) => t.id === e)),
      (d = (e, t) => (t ? t.formatMessage(e) : e.defaultMessage)),
      (f = (e, t) => d(u(e).label, t)),
      (p = (e, t) => d(u(e).summary, t)),
      (m = (e, t) => {
        let { activeStage: n } = l(e),
          r = f(n.id, t),
          i = p(n.id, t);
        return i ? `${r}\n${i}` : r;
      }));
  }))();
}
export { p as a, f as i, m as n, h as o, l as r, c as s, r as t };
//# sourceMappingURL=model-2afb5f253944.js.map
