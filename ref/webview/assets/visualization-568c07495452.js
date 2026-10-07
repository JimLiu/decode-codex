import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
var m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    ((m = { 0: `C`, 2: `D`, 4: `E`, 5: `F`, 7: `G`, 9: `A`, 11: `B` }),
      (h = {
        1: [`C♯`, `D♭`],
        3: [`D♯`, `E♭`],
        6: [`F♯`, `G♭`],
        8: [`G♯`, `A♭`],
        10: [`A♯`, `B♭`],
      }),
      (g = {
        0: 0,
        1: 0,
        2: 1,
        3: 1,
        4: 2,
        5: 3,
        6: 3,
        7: 4,
        8: 4,
        9: 5,
        10: 5,
        11: 6,
      }),
      (_ = Array.from({ length: 24 }, (e, t) => {
        let n = t % 12,
          r = Math.floor(t / 12),
          i = h[n];
        return {
          index: t,
          pitch: n,
          octave: r,
          isBlack: i != null,
          whiteIndex: r * 7 + g[n],
          natural: m[n],
          sharp: i?.[0],
          flat: i?.[1],
        };
      })),
      (v = (e) =>
        Number.isFinite(e) ? Math.min(23, Math.max(0, Math.round(e))) : 13),
      (y = (e) => {
        let t = _[v(e)];
        return {
          selected: t,
          lower: t.isBlack ? _[t.index - 1] : void 0,
          upper: t.isBlack ? _[t.index + 1] : void 0,
          gap: t.isBlack
            ? void 0
            : t.natural === `B` || t.natural === `C`
              ? { label: `B–C`, at: t.whiteIndex + (t.natural === `B` ? 2 : 1) }
              : t.natural === `E` || t.natural === `F`
                ? {
                    label: `E–F`,
                    at: t.whiteIndex + (t.natural === `E` ? 2 : 1),
                  }
                : void 0,
        };
      }));
  }))();
}
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((x = `_keyboard_so8tf_1`),
      (S = `_groups_so8tf_12`),
      (C = `_group_so8tf_12`),
      (w = `_groupLine_so8tf_28`),
      (T = `_whiteRow_so8tf_35`),
      (E = `_whiteKey_so8tf_41`),
      (D = `_whiteSelected_so8tf_58`),
      (O = `_whiteNeighbor_so8tf_65`),
      (k = `_contextKey_so8tf_70`),
      (A = `_landmark_so8tf_74`),
      (j = `_blackKey_so8tf_78`),
      (M = `_blackSelected_so8tf_96`),
      (N = `_blackLabels_so8tf_103`),
      (P = `_gapMarkers_so8tf_110`),
      (F = `_gapMarker_so8tf_110`),
      (I = `_gapActive_so8tf_134`),
      (L = `_direction_so8tf_143`),
      (R = `_thumbnail_so8tf_203`),
      (z = {
        keyboard: x,
        groups: S,
        group: C,
        groupLine: w,
        whiteRow: T,
        whiteKey: E,
        whiteSelected: D,
        whiteNeighbor: O,
        contextKey: k,
        landmark: A,
        blackKey: j,
        blackSelected: M,
        blackLabels: N,
        gapMarkers: P,
        gapMarker: F,
        gapActive: I,
        direction: L,
        thumbnail: R,
      }));
  }))();
}
var V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (s(),
      i(),
      n(),
      c(),
      f(),
      b(),
      B(),
      (V = a()),
      (H = 16),
      (U = (e) => {
        let t = _[e];
        return t.isBlack ? `${t.sharp} / ${t.flat}` : t.natural;
      }),
      (W = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          { selected: a, lower: o, upper: s, gap: c } = y(e.selectedKey),
          l = n === `thumbnail`,
          u = _.filter((e) => !e.isBlack && (!l || e.octave === a.octave)),
          d = _.filter((e) => e.isBlack && (!l || e.octave === a.octave)),
          f = a.isBlack
            ? i.formatMessage(
                {
                  id: `learningBlock.pianoKeyboardNoteNames.visual.blackAria`,
                  defaultMessage: `Piano keyboard. Selected black key {sharp}, also called {flat}, between {lower} and {upper}. Keys rise to the right and fall to the left.`,
                },
                {
                  sharp: a.sharp,
                  flat: a.flat,
                  lower: o?.natural,
                  upper: s?.natural,
                },
              )
            : i.formatMessage(
                {
                  id: `learningBlock.pianoKeyboardNoteNames.visual.whiteAria`,
                  defaultMessage: `Piano keyboard. Selected white key {note} in the {register, select, lower {lower} higher {higher} other {}} octave. The keyboard repeats groups of two and three black keys.`,
                },
                {
                  note: a.natural,
                  register: a.octave === 0 ? `lower` : `higher`,
                },
              );
        return (0, V.jsx)(`div`, {
          className: t(
            `w-full px-6 py-6 text-token-text-primary`,
            l && z.thumbnail,
          ),
          role: `img`,
          "aria-label": f,
          children: (0, V.jsxs)(`div`, {
            className: z.keyboard,
            children: [
              (0, V.jsx)(`div`, {
                className: z.groups,
                "aria-hidden": `true`,
                children: [1, 8].map((e) =>
                  (0, V.jsxs)(
                    `div`,
                    {
                      children: [
                        (0, V.jsxs)(`span`, {
                          className: t(z.group, `text-xs`),
                          style: {
                            left: `${((e + 0.6) / H) * 100}%`,
                            width: `${(1.8 / H) * 100}%`,
                          },
                          children: [
                            (0, V.jsx)(`span`, { children: `2` }),
                            (0, V.jsx)(`span`, { className: z.groupLine }),
                          ],
                        }),
                        (0, V.jsxs)(`span`, {
                          className: t(z.group, `text-xs`),
                          style: {
                            left: `${((e + 3.55) / H) * 100}%`,
                            width: `${(2.9 / H) * 100}%`,
                          },
                          children: [
                            (0, V.jsx)(`span`, { children: `3` }),
                            (0, V.jsx)(`span`, { className: z.groupLine }),
                          ],
                        }),
                      ],
                    },
                    `two-${e}`,
                  ),
                ),
              }),
              (0, V.jsxs)(`div`, {
                className: z.whiteRow,
                children: [
                  !l &&
                    (0, V.jsx)(`span`, {
                      className: t(
                        z.whiteKey,
                        z.contextKey,
                        `text-xs font-semibold`,
                      ),
                      "aria-hidden": `true`,
                      children: `B`,
                    }),
                  u.map((e) => {
                    let n = e.index === a.index,
                      r =
                        a.isBlack &&
                        (e.index === o?.index || e.index === s?.index);
                    return (0, V.jsx)(
                      `span`,
                      {
                        "aria-hidden": `true`,
                        className: t(
                          z.whiteKey,
                          n && z.whiteSelected,
                          r && z.whiteNeighbor,
                          `text-xs font-semibold`,
                        ),
                        children: (0, V.jsx)(`span`, {
                          className: t(
                            (e.natural === `C` || e.natural === `F`) &&
                              z.landmark,
                          ),
                          children: e.natural,
                        }),
                      },
                      e.index,
                    );
                  }),
                  !l &&
                    (0, V.jsx)(`span`, {
                      className: t(
                        z.whiteKey,
                        z.contextKey,
                        z.landmark,
                        `text-xs font-semibold`,
                      ),
                      "aria-hidden": `true`,
                      children: `C`,
                    }),
                ],
              }),
              d.map((e) => {
                let n = e.index === a.index;
                return (0, V.jsx)(
                  `span`,
                  {
                    "aria-hidden": `true`,
                    className: t(z.blackKey, n && z.blackSelected, `text-xs`),
                    style: {
                      left: l
                        ? `${(((e.whiteIndex % 7) + 1 - 0.4) / 7) * 100}%`
                        : `${((e.whiteIndex + 2 - 0.4) / H) * 100}%`,
                    },
                    children: (0, V.jsxs)(`span`, {
                      className: z.blackLabels,
                      "aria-hidden": `true`,
                      children: [
                        (0, V.jsx)(`span`, { children: e.sharp }),
                        (0, V.jsx)(`span`, { children: e.flat }),
                      ],
                    }),
                  },
                  e.index,
                );
              }),
              (0, V.jsx)(`div`, {
                className: z.gapMarkers,
                "aria-hidden": `true`,
                children: [
                  { at: 1, label: `B–C` },
                  { at: 4, label: `E–F` },
                  { at: 8, label: `B–C` },
                  { at: 11, label: `E–F` },
                  { at: 15, label: `B–C` },
                ].map(({ at: e, label: n }) =>
                  (0, V.jsx)(
                    `span`,
                    {
                      className: t(
                        z.gapMarker,
                        c?.at === e && z.gapActive,
                        `text-xs`,
                      ),
                      style: { left: `${(e / H) * 100}%` },
                      children: n,
                    },
                    `${n}-${e}`,
                  ),
                ),
              }),
              (0, V.jsxs)(`div`, {
                className: t(z.direction, `text-xs`),
                "aria-hidden": `true`,
                children: [
                  (0, V.jsx)(`span`, {
                    children: i.formatMessage({
                      id: `learningBlock.pianoKeyboardNoteNames.visual.lower`,
                      defaultMessage: `← Lower octave`,
                    }),
                  }),
                  (0, V.jsx)(`span`, {
                    children: i.formatMessage({
                      id: `learningBlock.pianoKeyboardNoteNames.visual.higher`,
                      defaultMessage: `Higher octave →`,
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        let t = r(),
          { selected: n, lower: i, upper: a, gap: o } = y(e.selectedKey),
          s = n.isBlack
            ? t.formatMessage(
                {
                  id: `learningBlock.pianoKeyboardNoteNames.caption.black`,
                  defaultMessage: `{sharp} = {flat}: one half step right of {lower} and left of {upper}`,
                },
                {
                  sharp: n.sharp,
                  flat: n.flat,
                  lower: i?.natural,
                  upper: a?.natural,
                },
              )
            : o
              ? t.formatMessage(
                  {
                    id: `learningBlock.pianoKeyboardNoteNames.caption.gap`,
                    defaultMessage: `{gap} are adjacent white keys: one half step, with no black key between`,
                  },
                  { gap: o.label },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.pianoKeyboardNoteNames.caption.white`,
                    defaultMessage: `{note} is a white key in the {register, select, lower {lower} higher {higher} other {}} octave; the A–G pattern repeats`,
                  },
                  {
                    note: n.natural,
                    register: n.octave === 0 ? `lower` : `higher`,
                  },
                );
        return (0, V.jsx)(d, { children: (0, V.jsx)(l, { children: s }) });
      }),
      (K = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e.selectedKey);
        return (0, V.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.pianoKeyboardNoteNames.controls.help`,
            defaultMessage: `Move one position at a time to compare adjacent piano keys. Higher notes are to the right and lower notes are to the left.`,
          }),
          children: (0, V.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: 23,
                step: 1,
                value: i,
                variable: n.formatMessage({
                  id: `learningBlock.pianoKeyboardNoteNames.controls.key`,
                  defaultMessage: `Key`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.pianoKeyboardNoteNames.controls.aria`,
                  defaultMessage: `Selected piano key`,
                }),
                ariaValueText: U(i),
                showValueInput: !1,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, selectedKey: v(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
q();
export { G as Caption, K as Controls, W as Visualization };
//# sourceMappingURL=visualization-568c07495452.js.map
