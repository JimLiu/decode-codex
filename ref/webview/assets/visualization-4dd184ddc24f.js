import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import {
  n as p,
  t as m,
} from "./responsive-image-visualization-5223abab8325.js";
import { n as h, t as g } from "./type-72520cdd5971.js";
var _, v, y, b;
function x() {
  return (x = e(() => {
    (g(),
      (_ = h.parameters.bondType.allowedValues),
      (v = h.parameters.bondType.defaultValue),
      (y = (e) => typeof e == `string` && _.includes(e)),
      (b = (e) => ({ bondType: y(e.bondType) ? e.bondType : v })));
  }))();
}
var S;
function C() {
  return (C = e(() => {
    (x(),
      (S = (e, t) => {
        let { bondType: n } = b(t);
        return n === `covalent`
          ? e.formatMessage({
              id: `learningBlock.ionicVsCovalent.covalent.alt`,
              defaultMessage: `Valence-electron diagrams before and after covalent bonding: two chlorine atoms each contribute one electron to a shared pair, forming a covalent bond in a diatomic chlorine molecule, Cl two.`,
            })
          : e.formatMessage({
              id: `learningBlock.ionicVsCovalent.ionic.alt`,
              defaultMessage: `Valence-electron diagrams before and after ion formation: sodium transfers its one valence electron to chlorine, producing a sodium cation, Na plus, and a chloride anion, Cl minus. Their electrostatic attraction is the ionic bond.`,
            });
      }));
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(`covalent-bond-ca009c65dfc2.webp?as=url`, import.meta.url).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(`covalent-bond@2x-85de64226b11.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O =
      `` +
      new URL(`covalent-bond@3x-42a9f9cfdc29.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var A;
function j() {
  return (j = e(() => {
    A =
      `` + new URL(`ionic-bond-249d44948fd4.webp?as=url`, import.meta.url).href;
  }))();
}
var M;
function N() {
  return (N = e(() => {
    M =
      `` +
      new URL(`ionic-bond@2x-5dc8a1397065.webp?as=url`, import.meta.url).href;
  }))();
}
var P;
function F() {
  return (F = e(() => {
    P =
      `` +
      new URL(`ionic-bond@3x-7f2c86f0eaa4.webp?as=url`, import.meta.url).href;
  }))();
}
var I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      C(),
      x(),
      T(),
      D(),
      k(),
      j(),
      N(),
      F(),
      (I = i()),
      (L = 288),
      (R = {
        ionic: { oneX: A, twoX: M, threeX: P },
        covalent: { oneX: w, twoX: E, threeX: O },
      }),
      (z = ({ values: e }) => {
        "use forget";
        let n = b(e);
        return (0, I.jsx)(u, {
          children: (0, I.jsx)(c, {
            children:
              n.bondType === `covalent`
                ? (0, I.jsx)(t, {
                    id: `learningBlock.ionicVsCovalent.covalent.caption`,
                    defaultMessage: `Two chlorine atoms share an electron pair, forming Cl₂.`,
                  })
                : (0, I.jsx)(t, {
                    id: `learningBlock.ionicVsCovalent.ionic.caption`,
                    defaultMessage: `Sodium transfers an electron to chlorine; the ions attract.`,
                  }),
          }),
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = b(e),
          o = n.formatMessage({
            id: `learningBlock.ionicVsCovalent.controls.bondType`,
            defaultMessage: `Bond type`,
          }),
          s = n.formatMessage({
            id: `learningBlock.ionicVsCovalent.controls.ionic`,
            defaultMessage: `Ionic`,
          }),
          c = n.formatMessage({
            id: `learningBlock.ionicVsCovalent.controls.covalent`,
            defaultMessage: `Covalent`,
          });
        return (0, I.jsx)(l, {
          children: (0, I.jsx)(f, {
            inputs: [
              {
                ariaLabel: o,
                min: 0,
                max: _.length - 1,
                step: 1,
                value: _.indexOf(i.bondType),
                options: [
                  { value: 0, label: s },
                  { value: 1, label: c },
                ],
                onChange: (e) => {
                  t(
                    { bondType: _[e] ?? v },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = b(e);
        return (0, I.jsx)(`div`, {
          className: t === `thumbnail` ? `h-full w-full` : `h-full w-full p-6`,
          children: (0, I.jsx)(m, {
            sources: R[i.bondType],
            alt: S(n, i),
            presentationMode: t,
            width: L,
            height: L,
          }),
        });
      }));
  }))();
}
H();
export {
  z as IonicVsCovalentCaption,
  B as IonicVsCovalentControls,
  V as IonicVsCovalentVisualization,
};
//# sourceMappingURL=visualization-4dd184ddc24f.js.map
