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
  t as ee,
} from "./control-panel-8a714d48e044.js";
import { o as te, r as u } from "./input-selector-0899bf1ff342.js";
import { r as d, t as ne } from "./input-selector-group-55b516b8b3e2.js";
import { n as re, t as ie } from "./learning-block-image-icon-22e99e57012f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `image-icon-cello-v1@3x-f1d3424c98a2.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var m;
function h() {
  return (h = e(() => {
    m =
      `` +
      new URL(
        `image-icon-clarinet-v1@3x-69178814679a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var g;
function _() {
  return (_ = e(() => {
    g =
      `` +
      new URL(
        `image-icon-flute-v1@3x-31a99cc72591.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `image-icon-saxophone-v1@3x-479ec446d752.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-timpani-v1@3x-20a75f1ab023.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-trombone-v1@3x-a88ab755af0d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(
        `image-icon-trumpet-v1@3x-a9d3660b10b5.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(
        `image-icon-violin-v1@3x-f12d709862d1.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O =
      `` +
      new URL(
        `image-icon-xylophone-v1@3x-65ce1885ca63.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var A;
function j() {
  return (j = e(() => {
    (p(),
      h(),
      _(),
      y(),
      x(),
      C(),
      T(),
      D(),
      k(),
      (A = {
        cello: { colorMode: `semantic`, source: f },
        clarinet: { colorMode: `semantic`, source: m },
        flute: { colorMode: `semantic`, source: g },
        saxophone: { colorMode: `semantic`, source: v },
        timpani: { colorMode: `semantic`, source: b },
        trombone: { colorMode: `semantic`, source: S },
        trumpet: { colorMode: `semantic`, source: w },
        violin: { colorMode: `semantic`, source: E },
        xylophone: { colorMode: `semantic`, source: O },
      }));
  }))();
}
var M, N, P, F;
function I() {
  return (I = e(() => {
    ((M = [`strings`, `woodwinds`, `brass`, `percussion`]),
      (N = [
        { id: `violin`, family: `strings`, mechanism: `bow-string` },
        {
          id: `flute`,
          family: `woodwinds`,
          mechanism: `air-edge`,
          materialCue: `metal`,
        },
        { id: `clarinet`, family: `woodwinds`, mechanism: `reed` },
        {
          id: `saxophone`,
          family: `woodwinds`,
          mechanism: `reed`,
          materialCue: `metal`,
        },
        {
          id: `trumpet`,
          family: `brass`,
          mechanism: `lip-buzz`,
          materialCue: `metal`,
        },
        {
          id: `trombone`,
          family: `brass`,
          mechanism: `lip-buzz`,
          materialCue: `metal`,
        },
        { id: `timpani`, family: `percussion`, mechanism: `mallet-head` },
        { id: `xylophone`, family: `percussion`, mechanism: `mallet-bar` },
      ]),
      (P = (e, t, n) =>
        Number.isFinite(e) ? Math.max(0, Math.min(t - 1, Math.round(e))) : n),
      (F = (e) => {
        let t = P(e.instrument, N.length, 0),
          n =
            e.proposedFamily < 0 || !Number.isFinite(e.proposedFamily)
              ? null
              : M[P(e.proposedFamily, M.length, 0)],
          r = N[t];
        return {
          instrument: r,
          instrumentIndex: t,
          proposedFamily: n,
          isCorrect: n === null ? null : n === r.family,
        };
      }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      s(),
      te(),
      d(),
      re(),
      j(),
      I(),
      (L = i()),
      (R = t({
        strings: {
          id: `learningBlock.instrumentFamiliesV4.strings`,
          defaultMessage: `Strings`,
        },
        woodwinds: {
          id: `learningBlock.instrumentFamiliesV4.woodwinds`,
          defaultMessage: `Woodwinds`,
        },
        brass: {
          id: `learningBlock.instrumentFamiliesV4.brass`,
          defaultMessage: `Brass`,
        },
        percussion: {
          id: `learningBlock.instrumentFamiliesV4.percussion`,
          defaultMessage: `Percussion`,
        },
        violin: {
          id: `learningBlock.instrumentFamiliesV4.violin`,
          defaultMessage: `Violin`,
        },
        cello: {
          id: `learningBlock.instrumentFamiliesV4.cello`,
          defaultMessage: `Cello`,
        },
        flute: {
          id: `learningBlock.instrumentFamiliesV4.flute`,
          defaultMessage: `Flute`,
        },
        clarinet: {
          id: `learningBlock.instrumentFamiliesV4.clarinet`,
          defaultMessage: `Clarinet`,
        },
        saxophone: {
          id: `learningBlock.instrumentFamiliesV4.saxophone`,
          defaultMessage: `Saxophone`,
        },
        trumpet: {
          id: `learningBlock.instrumentFamiliesV4.trumpet`,
          defaultMessage: `Trumpet`,
        },
        trombone: {
          id: `learningBlock.instrumentFamiliesV4.trombone`,
          defaultMessage: `Trombone`,
        },
        timpani: {
          id: `learningBlock.instrumentFamiliesV4.timpani`,
          defaultMessage: `Timpani`,
        },
        xylophone: {
          id: `learningBlock.instrumentFamiliesV4.xylophone`,
          defaultMessage: `Xylophone`,
        },
        bowString: {
          id: `learningBlock.instrumentFamiliesV4.bowString`,
          defaultMessage: `Bow or pluck → string vibrates`,
        },
        airEdge: {
          id: `learningBlock.instrumentFamiliesV4.airEdge`,
          defaultMessage: `Blow across edge → air vibrates`,
        },
        reed: {
          id: `learningBlock.instrumentFamiliesV4.reed`,
          defaultMessage: `Blow through reed → air vibrates`,
        },
        lipBuzz: {
          id: `learningBlock.instrumentFamiliesV4.lipBuzz`,
          defaultMessage: `Buzz lips → air vibrates`,
        },
        malletHead: {
          id: `learningBlock.instrumentFamiliesV4.malletHead`,
          defaultMessage: `Strike head → membrane vibrates`,
        },
        malletBar: {
          id: `learningBlock.instrumentFamiliesV4.malletBar`,
          defaultMessage: `Strike bar → bar vibrates`,
        },
        stringCue: {
          id: `learningBlock.instrumentFamiliesV4.stringCue`,
          defaultMessage: `Vibrating strings`,
        },
        woodwindCue: {
          id: `learningBlock.instrumentFamiliesV4.woodwindCue`,
          defaultMessage: `Reed or air edge`,
        },
        brassCue: {
          id: `learningBlock.instrumentFamiliesV4.brassCue`,
          defaultMessage: `Buzzing lips`,
        },
        percussionCue: {
          id: `learningBlock.instrumentFamiliesV4.percussionCue`,
          defaultMessage: `Hit, shake, scrape`,
        },
        metal: {
          id: `learningBlock.instrumentFamiliesV4.metal`,
          defaultMessage: `metal`,
        },
        chooseInstrument: {
          id: `learningBlock.instrumentFamiliesV4.chooseInstrument`,
          defaultMessage: `Pick`,
        },
        testFamily: {
          id: `learningBlock.instrumentFamiliesV4.testFamily`,
          defaultMessage: `Family`,
        },
        chooseInstrumentAria: {
          id: `learningBlock.instrumentFamiliesV4.chooseInstrumentAria`,
          defaultMessage: `Choose an instrument`,
        },
        testFamilyAria: {
          id: `learningBlock.instrumentFamiliesV4.testFamilyAria`,
          defaultMessage: `Test an instrument family`,
        },
        chooseFamily: {
          id: `learningBlock.instrumentFamiliesV4.chooseFamily`,
          defaultMessage: `Not set`,
        },
        supported: {
          id: `learningBlock.instrumentFamiliesV4.supported`,
          defaultMessage: `Matches`,
        },
        tryAgain: {
          id: `learningBlock.instrumentFamiliesV4.tryAgain`,
          defaultMessage: `Not a match`,
        },
        prompt: {
          id: `learningBlock.instrumentFamiliesV4.prompt`,
          defaultMessage: `Which family matches {instrument}'s sound?`,
        },
        feedbackSupported: {
          id: `learningBlock.instrumentFamiliesV4.feedbackSupported`,
          defaultMessage: `{instrument} fits the {family} family`,
        },
        feedbackRejected: {
          id: `learningBlock.instrumentFamiliesV4.feedbackRejected`,
          defaultMessage: `{instrument} does not fit the {guess} family`,
        },
        feedbackMetalSupported: {
          id: `learningBlock.instrumentFamiliesV4.feedbackMetalSupported`,
          defaultMessage: `{instrument} fits {family}; its metal body does not make it brass`,
        },
        feedbackMetalRejected: {
          id: `learningBlock.instrumentFamiliesV4.feedbackMetalRejected`,
          defaultMessage: `{instrument} is not {guess}; its metal body does not make it brass`,
        },
        chartAria: {
          id: `learningBlock.instrumentFamiliesV4.chartAria`,
          defaultMessage: `Instrument-family chart. {strings}: {violin}, {cello}; {stringCue}. {woodwinds}: {flute}, {clarinet}, {saxophone}; {woodwindCue}. {brass}: {trumpet}, {trombone}; {brassCue}. {percussion}: {timpani}, {xylophone}; {percussionCue}. Selected: {instrument}; {mechanism}. {feedback}`,
        },
        thumbnailAria: {
          id: `learningBlock.instrumentFamiliesV4.thumbnailAria`,
          defaultMessage: `{instrument}, {family}. {mechanism}`,
        },
      })),
      (z = {
        strings: R.strings,
        woodwinds: R.woodwinds,
        brass: R.brass,
        percussion: R.percussion,
      }),
      (B = {
        "bow-string": R.bowString,
        "air-edge": R.airEdge,
        reed: R.reed,
        "lip-buzz": R.lipBuzz,
        "mallet-head": R.malletHead,
        "mallet-bar": R.malletBar,
      }),
      (V = {
        strings: R.stringCue,
        woodwinds: R.woodwindCue,
        brass: R.brassCue,
        percussion: R.percussionCue,
      }),
      (H = {
        strings: `var(--learning-block-color-primary)`,
        woodwinds: `var(--learning-block-color-secondary)`,
        brass: `var(--learning-block-color-orange)`,
        percussion: `color-mix(in srgb, var(--learning-block-color-fourth) 62%, var(--text-primary))`,
      }),
      (U = {
        strings: [`violin`, `cello`],
        woodwinds: [`flute`, `clarinet`, `saxophone`],
        brass: [`trumpet`, `trombone`],
        percussion: [`timpani`, `xylophone`],
      }),
      (W = (e, t) => e.formatMessage(R[t])),
      (G = (e, t) => {
        let n = F(t),
          r = W(e, n.instrument.id);
        if (n.proposedFamily === null)
          return e.formatMessage(R.prompt, { instrument: r });
        let i = e.formatMessage(z[n.instrument.family]),
          a = e.formatMessage(z[n.proposedFamily]),
          o =
            n.instrument.family === `woodwinds` &&
            n.instrument.materialCue === `metal`;
        return e.formatMessage(
          n.isCorrect
            ? o
              ? R.feedbackMetalSupported
              : R.feedbackSupported
            : o
              ? R.feedbackMetalRejected
              : R.feedbackRejected,
          { family: i, guess: a, instrument: r },
        );
      }),
      (K = ({
        className: e = `h-7 w-10`,
        color: t,
        id: n,
        useImage: r = !1,
      }) => {
        if (r)
          return (0, L.jsx)(`svg`, {
            "aria-hidden": !0,
            viewBox: `0 0 56 40`,
            className: e,
            children: (0, L.jsx)(`g`, {
              opacity: t === `var(--text-tertiary)` ? 0.66 : 1,
              children: (0, L.jsx)(ie, { asset: A[n], height: 40, width: 56 }),
            }),
          });
        let i = {
          fill: `none`,
          stroke: t,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: 2.4,
        };
        switch (n) {
          case `violin`:
            return (0, L.jsxs)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: [
                (0, L.jsx)(`path`, {
                  ...i,
                  d: `M26 4v6m4-6v6M22 12c-5-3-10 1-8 6l3 3-3 3c-2 5 3 9 8 6 3 4 9 4 12 0 5 3 10-1 8-6l-3-3 3-3c2-5-3-9-8-6-3-4-9-4-12 0Zm6 0v20m-4-3h8`,
                }),
                (0, L.jsx)(`path`, { ...i, d: `m6 34 42-28` }),
              ],
            });
          case `cello`:
            return (0, L.jsxs)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: [
                (0, L.jsx)(`path`, {
                  ...i,
                  d: `M27 1v11m2-11v11m-10 3c-4-2-7 2-5 6l3 3-3 3c-2 5 3 8 8 5 3 3 9 3 12 0 5 3 10 0 8-5l-3-3 3-3c2-4-1-8-5-6-4-4-14-4-18 0Zm9 0v19m-5-5h10m-5 5v5`,
                }),
                (0, L.jsx)(`path`, { ...i, d: `m7 34 41-27` }),
              ],
            });
          case `flute`:
            return (0, L.jsxs)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: [
                (0, L.jsx)(`path`, {
                  ...i,
                  d: `M5 24 50 10m-40 9 2 6m3-8 2 6m4-8 2 6m4-8 2 6m4-8 2 6m4-8 2 6`,
                }),
                (0, L.jsx)(`circle`, { cx: `11`, cy: `20`, r: `1.3`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `21`, cy: `17`, r: `1.3`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `31`, cy: `14`, r: `1.3`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `41`, cy: `11`, r: `1.3`, fill: t }),
              ],
            });
          case `clarinet`:
            return (0, L.jsxs)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: [
                (0, L.jsx)(`path`, {
                  ...i,
                  d: `M8 30 39 9m-29 24 5-2-5-7m30-16 5-1-2 5M16 24l4 5m2-9 4 5m2-9 4 5m2-9 4 5`,
                }),
                (0, L.jsx)(`circle`, { cx: `18`, cy: `23`, r: `1.3`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `25`, cy: `18`, r: `1.3`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `32`, cy: `14`, r: `1.3`, fill: t }),
              ],
            });
          case `saxophone`:
            return (0, L.jsxs)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: [
                (0, L.jsx)(`path`, {
                  ...i,
                  d: `M19 6h11l-2 4-9 2m9-2 8 21c2 5-2 7-6 5l-7-4 4-3m-5-17 7 18m-13 3 8 5m-4-24 4-2m-2 7 4-2m-2 7 4-2`,
                }),
                (0, L.jsx)(`circle`, { cx: `21`, cy: `17`, r: `1.2`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `24`, cy: `23`, r: `1.2`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `27`, cy: `28`, r: `1.2`, fill: t }),
              ],
            });
          case `trumpet`:
            return (0, L.jsx)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: (0, L.jsx)(`path`, {
                ...i,
                d: `M4 19h8m0-3v7m0-4h26m0 0c6 0 7-7 14-7v14c-7 0-8-7-14-7Zm-19 0v9h16v-9m-12 0V9m6 10V7m6 12V9m-14 0h5m1-2h5m1 2h5`,
              }),
            });
          case `trombone`:
            return (0, L.jsx)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: (0, L.jsx)(`path`, {
                ...i,
                d: `M5 13h10m0-4v8m0-4h23m0 0c6 0 7-7 14-7v14c-7 0-8-7-14-7ZM20 13v17h27m-22-17v12h22m0 0v5`,
              }),
            });
          case `timpani`:
            return (0, L.jsxs)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: [
                (0, L.jsx)(`ellipse`, {
                  ...i,
                  cx: `28`,
                  cy: `14`,
                  rx: `19`,
                  ry: `5`,
                }),
                (0, L.jsx)(`path`, {
                  ...i,
                  d: `M9 14c1 12 8 19 19 19s18-7 19-19M20 33l-4 4m20-4 4 4M10 5l9 8m27-8-9 8`,
                }),
                (0, L.jsx)(`circle`, { cx: `9`, cy: `5`, r: `2`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `47`, cy: `5`, r: `2`, fill: t }),
              ],
            });
          case `xylophone`:
            return (0, L.jsxs)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 56 40`,
              className: e,
              children: [
                (0, L.jsx)(`path`, {
                  ...i,
                  d: `M10 28 14 12l31 5-4 15-31-4Zm6-15-4 15m10-14-4 16m10-15-4 16m10-15-4 17m9-15-4 16M15 34l-2 4m26-5 2 5M9 6l13 8m29-6-13 8`,
                }),
                (0, L.jsx)(`circle`, { cx: `8`, cy: `5`, r: `2`, fill: t }),
                (0, L.jsx)(`circle`, { cx: `52`, cy: `7`, r: `2`, fill: t }),
              ],
            });
        }
      }),
      (q = ({ className: e = `h-6 w-14 shrink-0`, color: t, mechanism: n }) => {
        let r = {
          fill: `none`,
          stroke: t,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: 2.2,
        };
        return n === `bow-string`
          ? (0, L.jsx)(`svg`, {
              "aria-hidden": !0,
              viewBox: `0 0 58 24`,
              className: e,
              children: (0, L.jsx)(`path`, {
                ...r,
                d: `m4 20 20-16M8 17h43M30 12c3-5 6-5 9 0s6 5 9 0`,
              }),
            })
          : n === `air-edge`
            ? (0, L.jsx)(`svg`, {
                "aria-hidden": !0,
                viewBox: `0 0 58 24`,
                className: e,
                children: (0, L.jsx)(`path`, {
                  ...r,
                  d: `M3 12h19m-6-5 6 5-6 5M29 5v14m0-7h25M39 8c3 0 3 8 6 8s3-8 6-8`,
                }),
              })
            : n === `reed`
              ? (0, L.jsx)(`svg`, {
                  "aria-hidden": !0,
                  viewBox: `0 0 58 24`,
                  className: e,
                  children: (0, L.jsx)(`path`, {
                    ...r,
                    d: `M3 12h16m-6-5 6 5-6 5m11-7 5-5 5 10-5 5-5-10Zm15-2c3 0 3 8 6 8s3-8 6-8`,
                  }),
                })
              : n === `lip-buzz`
                ? (0, L.jsx)(`svg`, {
                    "aria-hidden": !0,
                    viewBox: `0 0 58 24`,
                    className: e,
                    children: (0, L.jsx)(`path`, {
                      ...r,
                      d: `M3 8c7 0 7 8 14 8m-14 0c7 0 7-8 14-8m7-3v14m0-7h9m4-4c3 0 3 8 6 8s3-8 6-8 3 8 6 8`,
                    }),
                  })
                : (0, L.jsxs)(`svg`, {
                    "aria-hidden": !0,
                    viewBox: `0 0 58 24`,
                    className: e,
                    children: [
                      (0, L.jsx)(`path`, {
                        ...r,
                        d: `M9 2 25 13m-2 5h29m-35 0h-5m28-5c3 0 3 7 6 7s3-7 6-7`,
                      }),
                      (0, L.jsx)(`circle`, {
                        cx: `8`,
                        cy: `2`,
                        r: `2.5`,
                        fill: t,
                      }),
                    ],
                  });
      }),
      (J = ({ presentationMode: e, values: t }) => {
        let n = r(),
          i = F(t),
          a = n.formatMessage(B[i.instrument.mechanism]),
          o = W(n, i.instrument.id);
        if (e === `thumbnail`) {
          let e = H[i.instrument.family];
          return (0, L.jsxs)(`div`, {
            "aria-label": n.formatMessage(R.thumbnailAria, {
              family: n.formatMessage(z[i.instrument.family]),
              instrument: o,
              mechanism: a,
            }),
            role: `img`,
            className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-0.5 px-1 py-1`,
            children: [
              (0, L.jsx)(K, {
                id: i.instrument.id,
                color: e,
                className: `h-9 w-12`,
              }),
              (0, L.jsx)(q, { mechanism: i.instrument.mechanism, color: e }),
            ],
          });
        }
        let s = i.proposedFamily !== null,
          c = G(n, t),
          l = n.formatMessage(R.chartAria, {
            brass: n.formatMessage(R.brass),
            brassCue: n.formatMessage(R.brassCue),
            cello: n.formatMessage(R.cello),
            clarinet: n.formatMessage(R.clarinet),
            feedback: c,
            flute: n.formatMessage(R.flute),
            instrument: o,
            mechanism: a,
            percussion: n.formatMessage(R.percussion),
            percussionCue: n.formatMessage(R.percussionCue),
            saxophone: n.formatMessage(R.saxophone),
            stringCue: n.formatMessage(R.stringCue),
            strings: n.formatMessage(R.strings),
            timpani: n.formatMessage(R.timpani),
            trombone: n.formatMessage(R.trombone),
            trumpet: n.formatMessage(R.trumpet),
            violin: n.formatMessage(R.violin),
            woodwindCue: n.formatMessage(R.woodwindCue),
            woodwinds: n.formatMessage(R.woodwinds),
            xylophone: n.formatMessage(R.xylophone),
          });
        return (0, L.jsxs)(`div`, {
          "aria-label": l,
          role: `group`,
          "data-learning-block-wide-width": `full`,
          className: `text-token-text-primary mx-auto flex w-full max-w-3xl flex-col px-6 pb-6`,
          children: [
            (0, L.jsx)(`div`, {
              role: `list`,
              className: `grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3`,
              children: M.map((e) => {
                let t = i.instrument.family === e,
                  r = i.proposedFamily === e,
                  a = H[e];
                return (0, L.jsxs)(
                  `div`,
                  {
                    role: `listitem`,
                    className: `min-w-0 rounded-xl border px-2 py-1.5 sm:px-3 sm:py-2.5`,
                    style: {
                      backgroundColor: r
                        ? `var(--learning-block-accent-surface)`
                        : `var(--bg-primary)`,
                      borderColor: r
                        ? `var(--learning-block-accent)`
                        : s && t
                          ? a
                          : `var(--border-light)`,
                    },
                    children: [
                      (0, L.jsxs)(`div`, {
                        className: `flex min-h-4 items-center justify-between gap-1`,
                        children: [
                          (0, L.jsx)(`span`, {
                            className: `min-w-0 text-xs leading-4 font-semibold break-words`,
                            style: { color: a },
                            children: n.formatMessage(z[e]),
                          }),
                          r
                            ? (0, L.jsx)(`span`, {
                                className: `text-token-text-primary flex shrink-0 items-center gap-0.5 text-xs leading-4 font-semibold`,
                                "aria-label": n.formatMessage(
                                  i.isCorrect ? R.supported : R.tryAgain,
                                ),
                                children: (0, L.jsx)(`span`, {
                                  "aria-hidden": !0,
                                  children: i.isCorrect ? `✓` : `×`,
                                }),
                              })
                            : (0, L.jsx)(`span`, {
                                "aria-hidden": !0,
                                className: `h-1.5 w-4 shrink-0 rounded-full`,
                                style: { backgroundColor: a, opacity: 0.7 },
                              }),
                        ],
                      }),
                      (0, L.jsx)(`div`, {
                        className: `text-token-text-secondary min-h-8 text-xs leading-4 break-words sm:mt-0.5`,
                        children: n.formatMessage(V[e]),
                      }),
                      (0, L.jsx)(`div`, {
                        className: `flex min-h-7 items-center justify-around gap-0.5 sm:min-h-10 sm:gap-1`,
                        children: U[e].map((e) => {
                          let n = s && t && i.instrument.id === e;
                          return (0, L.jsx)(
                            K,
                            {
                              id: e,
                              color: n ? a : `var(--text-tertiary)`,
                              className: `h-7 w-10 sm:h-10 sm:w-14`,
                              useImage: !0,
                            },
                            e,
                          );
                        }),
                      }),
                      (0, L.jsx)(`div`, {
                        className: `mt-0.5 flex min-h-8 flex-wrap items-start justify-center gap-x-1 text-center text-xs leading-4 sm:mt-1 sm:gap-x-1.5`,
                        children: U[e].map((e) => {
                          let r = s && t && i.instrument.id === e;
                          return (0, L.jsx)(
                            `span`,
                            {
                              className: r
                                ? `text-token-text-primary font-semibold`
                                : `text-token-text-tertiary`,
                              children: W(n, e),
                            },
                            e,
                          );
                        }),
                      }),
                    ],
                  },
                  e,
                );
              }),
            }),
            (0, L.jsxs)(`div`, {
              className: `border-token-border-light mt-2 flex min-h-10 items-center justify-center gap-2 border-t pt-2 sm:mt-3 sm:min-h-14 sm:gap-3 sm:pt-3`,
              children: [
                (0, L.jsx)(K, {
                  id: i.instrument.id,
                  color: `var(--learning-block-accent)`,
                  className: `h-8 w-12 shrink-0 sm:h-10 sm:w-14`,
                  useImage: !0,
                }),
                (0, L.jsx)(q, {
                  mechanism: i.instrument.mechanism,
                  color: `var(--learning-block-accent)`,
                  className: `h-6 w-14 shrink-0 sm:h-8 sm:w-20`,
                }),
                (0, L.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-start text-xs leading-4`,
                  children: [
                    (0, L.jsxs)(`div`, {
                      className: `flex min-w-0 flex-wrap items-center gap-x-1.5`,
                      children: [
                        (0, L.jsx)(`span`, {
                          className: `text-token-text-primary font-semibold`,
                          children: o,
                        }),
                        i.instrument.materialCue === `metal`
                          ? (0, L.jsx)(`span`, {
                              className: `text-token-text-secondary border-token-border-light rounded-full border px-1.5`,
                              children: n.formatMessage(R.metal),
                            })
                          : null,
                      ],
                    }),
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary break-words`,
                      children: a,
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (Y = u([
        { value: 0, label: `Violin` },
        { value: 1, label: `Flute` },
        { value: 2, label: `Clarinet` },
        { value: 3, label: `Saxophone` },
        { value: 4, label: `Trumpet` },
        { value: 5, label: `Trombone` },
        { value: 6, label: `Timpani` },
        { value: 7, label: `Xylophone` },
      ])),
      (X = u([
        { value: -1, label: `Not set` },
        { value: 0, label: `Strings` },
        { value: 1, label: `Woodwinds` },
        { value: 2, label: `Brass` },
        { value: 3, label: `Percussion` },
      ])),
      (Z = ({ setValues: e, values: t }) => {
        let n = r(),
          i = F(t),
          o = Y.map((e) => ({ ...e, label: W(n, N[e.value].id) })),
          s = X.map((e) => ({
            ...e,
            label:
              e.value < 0
                ? n.formatMessage(R.chooseFamily)
                : n.formatMessage(z[M[e.value]]),
          }));
        return (0, L.jsx)(l, {
          screenReaderContent: n.formatMessage(R.prompt, {
            instrument: W(n, i.instrument.id),
          }),
          children: (0, L.jsx)(ne, {
            inputs: [
              {
                min: 0,
                max: N.length - 1,
                step: 1,
                value: i.instrumentIndex,
                options: o,
                variable: n.formatMessage(R.chooseInstrument),
                variableFormat: `text`,
                ariaLabel: n.formatMessage(R.chooseInstrumentAria),
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, instrument: t, proposedFamily: -1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: -1,
                max: M.length - 1,
                step: 1,
                value:
                  i.proposedFamily === null ? -1 : M.indexOf(i.proposedFamily),
                options: s,
                variable: n.formatMessage(R.testFamily),
                variableFormat: `text`,
                ariaLabel: n.formatMessage(R.testFamilyAria),
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, proposedFamily: t }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = r();
        return (0, L.jsx)(ee, {
          reserveLines: 2,
          children: (0, L.jsx)(c, { children: G(t, e) }),
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, J as Visualization };
//# sourceMappingURL=visualization-b5229776eb19.js.map
