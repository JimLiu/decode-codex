import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { i as c, o as l } from "./format-number-input-b026fe0339b2.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./type-b72953d55796.js";
var h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (m(),
      (h = p.parameters.sound_level_dba),
      (g = p.parameters.exposure_duration_minutes),
      (_ = (e, t) => (Number.isFinite(e) ? e : t)),
      (v = (e, t, n) => Math.max(t, Math.min(n, e))),
      (y = (e) => {
        let t = v(_(e.sound_level_dba, h.defaultValue), h.min, h.max),
          n = Math.round(
            v(_(e.exposure_duration_minutes, g.defaultValue), g.min, g.max),
          ),
          r = 480 * 2 ** (-(t - 85) / 3),
          i = Math.floor(r + 1e-9),
          a = (n / r) * 100;
        return {
          soundLevel: t,
          exposureMinutes: n,
          allowableMinutes: r,
          safeAllowableMinutes: i,
          dosePercent: a,
          status: Math.abs(a - 100) < 1e-8 ? `at` : a < 100 ? `below` : `above`,
        };
      }),
      (b = [
        { level: 82, minutes: 960 },
        { level: 85, minutes: 480 },
        { level: 88, minutes: 240 },
        { level: 91, minutes: 120 },
        { level: 94, minutes: 60 },
        { level: 97, minutes: 30 },
        { level: 100, minutes: 15 },
      ]));
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (c(),
      t(),
      i(),
      d(),
      x(),
      m(),
      (S = r()),
      (C = p.parameters.sound_level_dba),
      (w = p.parameters.exposure_duration_minutes),
      (T = 7),
      (E = (e, t, n) => Math.max(t, Math.min(n, e))),
      (D = (e, t) =>
        t >= 60 && t % 60 == 0
          ? e.formatMessage(
              {
                id: `learningBlock.decibelSafety.duration.hours`,
                defaultMessage: `{value, number} h`,
              },
              { value: t / 60 },
            )
          : e.formatMessage(
              {
                id: `learningBlock.decibelSafety.duration.minutes`,
                defaultMessage: `{value, number} min`,
              },
              { value: t },
            )),
      (O = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: +(t < 10 || Math.abs(t - 100) < 10),
        })),
      (k = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (A = ({ dosePercent: e, thumbnail: t }) => {
        let n = Math.min(T, e / 100),
          r = e > 700;
        return (0, S.jsx)(`div`, {
          className: `grid grid-cols-7 ${t ? `h-2 gap-px` : `h-3 gap-0.5`}`,
          "aria-hidden": `true`,
          children: Array.from({ length: T }, (e, t) =>
            (0, S.jsxs)(
              `span`,
              {
                className: `relative overflow-hidden rounded-[2px] border border-[var(--border-light)] bg-[var(--learning-block-accent-surface)]`,
                children: [
                  (0, S.jsx)(`span`, {
                    className: `absolute inset-y-0 left-0 bg-[var(--learning-block-accent)]`,
                    style: { width: `${E((n - t) * 100, 0, 100)}%` },
                  }),
                  r && t === 6
                    ? (0, S.jsx)(`span`, {
                        className: `absolute inset-0 flex items-center justify-center text-xs font-semibold text-white`,
                        children: `+`,
                      })
                    : null,
                ],
              },
              t,
            ),
          ),
        });
      }),
      (j = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = y(e),
          a = t === `thumbnail`,
          o = Math.round((i.soundLevel - 82) / 3),
          s = E(o - 1, 0, b.length - 3),
          c = a ? b.slice(s, s + 3) : b,
          u = a ? 18 : 23,
          d =
            ((i.soundLevel - c[0].level) / (c.at(-1).level - c[0].level)) *
              u *
              (c.length - 1) +
            u / 2,
          f = a
            ? `minmax(28px, 1fr) minmax(34px, 1.25fr)`
            : `minmax(88px, 1fr) minmax(132px, 1.8fr)`,
          p =
            i.status === `at`
              ? r.formatMessage({
                  id: `learningBlock.decibelSafety.status.at`,
                  defaultMessage: `at the NIOSH daily limit`,
                })
              : i.status === `below`
                ? r.formatMessage({
                    id: `learningBlock.decibelSafety.status.below`,
                    defaultMessage: `below the NIOSH daily limit`,
                  })
                : r.formatMessage({
                    id: `learningBlock.decibelSafety.status.above`,
                    defaultMessage: `above the NIOSH daily limit`,
                  });
        return (0, S.jsx)(`div`, {
          role: `img`,
          "aria-label": r.formatMessage(
            {
              id: `learningBlock.decibelSafety.visual.aria`,
              defaultMessage: `NIOSH exposure chart. {level} dBA for {duration} is {doseCount, plural, one {{dose} percent} other {{dose} percent}} of the daily dose, {status}. At this level, the recommended duration is {allowable} or less.`,
            },
            {
              doseCount: l(i.dosePercent, {
                maximumFractionDigits: +(
                  i.dosePercent < 10 || Math.abs(i.dosePercent - 100) < 10
                ),
              }),
              level: k(r, i.soundLevel),
              duration: D(r, i.exposureMinutes),
              dose: O(r, i.dosePercent),
              status: p,
              allowable: D(r, i.safeAllowableMinutes),
            },
          ),
          "data-learning-block-wide-width": `40rem`,
          className: `text-token-text-primary flex w-full flex-col ${a ? `px-1 pt-1` : `px-6 pb-6`}`,
          children: (0, S.jsxs)(`div`, {
            className: a ? `w-full` : `mx-auto w-full max-w-[680px]`,
            children: [
              (0, S.jsxs)(`div`, {
                className: `text-token-text-secondary grid text-xs font-semibold ${a ? `mb-0.5 gap-x-1 pl-2` : `mb-2 gap-x-4 pl-3`}`,
                style: { gridTemplateColumns: f },
                children: [
                  (0, S.jsx)(`span`, {
                    children: a
                      ? `dBA`
                      : r.formatMessage({
                          id: `learningBlock.decibelSafety.header.level`,
                          defaultMessage: `Sound level`,
                        }),
                  }),
                  (0, S.jsx)(`span`, {
                    children: a
                      ? r.formatMessage({
                          id: `learningBlock.decibelSafety.header.thumbnailTime`,
                          defaultMessage: `Time`,
                        })
                      : r.formatMessage({
                          id: `learningBlock.decibelSafety.header.duration`,
                          defaultMessage: `NIOSH · 100% duration`,
                        }),
                  }),
                ],
              }),
              (0, S.jsxs)(`div`, {
                className: a ? `relative pl-2` : `relative pl-3`,
                children: [
                  (0, S.jsx)(`span`, {
                    className: `absolute left-0 rounded-full bg-[var(--learning-block-accent)] ${a ? `h-2 w-1` : `h-3 w-1.5`}`,
                    style: { top: d, transform: `translateY(-50%)` },
                    "aria-hidden": `true`,
                  }),
                  c.map((e) => {
                    let t = Math.abs(i.soundLevel - e.level) < 0.051,
                      n = 72 + ((e.level - 82) / 18) * 28;
                    return (0, S.jsxs)(
                      `div`,
                      {
                        className: `grid items-center ${a ? `gap-x-1` : `gap-x-4`}`,
                        style: { height: u, gridTemplateColumns: f },
                        children: [
                          (0, S.jsxs)(`div`, {
                            className: `relative flex h-4 items-center justify-end overflow-hidden rounded-sm border px-1.5 ${t ? `border-[var(--learning-block-accent)]` : `border-[var(--border-light)]`}`,
                            children: [
                              (0, S.jsx)(`span`, {
                                className: `absolute inset-y-0 right-0 bg-[var(--learning-block-color-primary)]`,
                                style: { width: `${n}%` },
                              }),
                              (0, S.jsxs)(`span`, {
                                className: `relative text-xs font-semibold text-white`,
                                children: [k(r, e.level), a ? `` : ` dBA`],
                              }),
                            ],
                          }),
                          (0, S.jsxs)(`div`, {
                            className: `relative flex h-4 items-center justify-end overflow-hidden rounded-sm border px-1.5 ${t ? `border-[var(--learning-block-accent)]` : `border-[var(--border-light)]`}`,
                            children: [
                              (0, S.jsx)(`span`, {
                                className: `absolute inset-y-0 left-0 bg-[var(--learning-block-color-companion)]`,
                                style: {
                                  width: `${(e.minutes / b[0].minutes) * 100}%`,
                                },
                              }),
                              (0, S.jsx)(`span`, {
                                className: `text-token-text-primary relative text-xs font-semibold`,
                                children: D(r, e.minutes),
                              }),
                            ],
                          }),
                        ],
                      },
                      e.level,
                    );
                  }),
                ],
              }),
              (0, S.jsxs)(`div`, {
                className: a ? `mt-1 pl-2` : `mt-3 pl-3`,
                children: [
                  a
                    ? null
                    : (0, S.jsxs)(`div`, {
                        className: `mb-1 flex items-baseline justify-between gap-3 text-xs font-semibold`,
                        children: [
                          (0, S.jsx)(`span`, {
                            className: `text-token-text-secondary`,
                            children: r.formatMessage({
                              id: `learningBlock.decibelSafety.dose.label`,
                              defaultMessage: `Daily dose`,
                            }),
                          }),
                          (0, S.jsxs)(`span`, {
                            className: `text-token-text-primary`,
                            children: [O(r, i.dosePercent), `%`],
                          }),
                        ],
                      }),
                  (0, S.jsx)(A, { dosePercent: i.dosePercent, thumbnail: a }),
                  a
                    ? null
                    : (0, S.jsx)(`div`, {
                        className: `text-token-text-tertiary mt-1 text-xs`,
                        children: (0, S.jsx)(`span`, {
                          children:
                            i.dosePercent > 700
                              ? r.formatMessage({
                                  id: `learningBlock.decibelSafety.dose.overflow`,
                                  defaultMessage: `100% per segment · + means more`,
                                })
                              : r.formatMessage({
                                  id: `learningBlock.decibelSafety.dose.segment`,
                                  defaultMessage: `100% per segment`,
                                }),
                        }),
                      }),
                ],
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        let r = n(),
          i = y(e);
        return (0, S.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.decibelSafety.controls.help`,
            defaultMessage: `Adjust sound level and exposure duration to compare the daily noise dose with the NIOSH recommendation.`,
          }),
          children: (0, S.jsx)(f, {
            inputs: [
              u(
                `sound_level_dba`,
                {
                  min: C.min,
                  max: C.max,
                  step: 0.1,
                  variable: r.formatMessage({
                    id: `learningBlock.decibelSafety.control.level`,
                    defaultMessage: `Sound level`,
                  }),
                  unit: `dBA`,
                },
                e,
                t,
                {
                  value: i.soundLevel,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.decibelSafety.control.levelAriaValue`,
                      defaultMessage: `{value, number} decibels A-weighted`,
                    },
                    { value: i.soundLevel },
                  ),
                },
              ),
              u(
                `exposure_duration_minutes`,
                {
                  min: w.min,
                  max: w.max,
                  step: 1,
                  variable: r.formatMessage({
                    id: `learningBlock.decibelSafety.control.duration`,
                    defaultMessage: `Duration`,
                  }),
                  unit: `min`,
                },
                e,
                t,
                {
                  value: i.exposureMinutes,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.decibelSafety.control.durationAriaValue`,
                      defaultMessage: `{value, plural, one {# minute} other {# minutes}}`,
                    },
                    { value: i.exposureMinutes },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = n(),
          r = y(e),
          i =
            r.status === `at`
              ? t.formatMessage({
                  id: `learningBlock.decibelSafety.caption.at`,
                  defaultMessage: `NIOSH daily limit reached`,
                })
              : r.status === `below`
                ? t.formatMessage(
                    {
                      id: `learningBlock.decibelSafety.caption.below`,
                      defaultMessage: `Below limit · up to {allowable}`,
                    },
                    { allowable: D(t, r.safeAllowableMinutes) },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.decibelSafety.caption.above`,
                      defaultMessage: `Above limit · reduce to {allowable}`,
                    },
                    { allowable: D(t, r.safeAllowableMinutes) },
                  );
        return (0, S.jsx)(s, {
          reserveLines: 1,
          children: (0, S.jsx)(a, { children: i }),
        });
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-034890adb310.js.map
