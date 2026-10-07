import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Din as n,
  Dtn as r,
  Nin as i,
  Oin as a,
  Otn as o,
  Stn as s,
  cfn as c,
  eln as l,
  sfn as u,
  xtn as d,
  zT as f,
} from "./app-shared-122c56612a72.js";
import { D2 as p, Fhn as m, O2 as h } from "./app-initial-69cd8dbddec5.js";
function g(e) {
  return (e + 1) % w.length;
}
function _(e) {
  return (e + 1) % C.length;
}
var v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((v = u()),
      o(),
      d(),
      (y = c()),
      a(),
      f(),
      h(),
      m(),
      (b = l()),
      (x = 5e3),
      (S = n({
        estimate: {
          id: `restricted.orbitCreation.estimate`,
          defaultMessage: `This may take 30 seconds`,
          description: `Initial reassurance shown while the user's first agent is being prepared.`,
        },
        startingComputer: {
          id: `restricted.orbitCreation.startingComputer.dot.brandName`,
          defaultMessage: `Starting your {productName}’s computer`,
          description: `Progress message shown while the user's first dot starts its computer. {productName} is the untranslated term for the user's agent.`,
        },
        settingUpBrowser: {
          id: `restricted.orbitCreation.settingUpBrowser`,
          defaultMessage: `Setting up the browser`,
          description: `Progress message shown while the user's first dot prepares its browser.`,
        },
        gettingToolsReady: {
          id: `restricted.orbitCreation.gettingToolsReady`,
          defaultMessage: `Getting tools ready`,
          description: `Progress message shown while the user's first dot prepares its tools.`,
        },
        preparingWorkspace: {
          id: `restricted.orbitCreation.preparingWorkspace`,
          defaultMessage: `Preparing the workspace`,
          description: `Progress message shown while the user's first dot prepares its workspace.`,
        },
        preparingSkills: {
          id: `restricted.orbitCreation.preparingSkills`,
          defaultMessage: `Preparing skills`,
          description: `Progress message shown while the user's first dot prepares its skills.`,
        },
        gettingPluginsReady: {
          id: `restricted.orbitCreation.gettingPluginsReady`,
          defaultMessage: `Getting plugins ready`,
          description: `Progress message shown while the user's first dot prepares its plugins.`,
        },
        finishing: {
          id: `restricted.orbitCreation.finishing`,
          defaultMessage: `Finishing up`,
          description: `Progress message shown after the backend for the user's first dot is ready and before the dot's second message arrives.`,
        },
        almostThere: {
          id: `restricted.orbitCreation.almostThere`,
          defaultMessage: `Almost there`,
          description: `Progress message shown while waiting for the user's first dot to send its second message.`,
        },
        finalTouches: {
          id: `restricted.orbitCreation.finalTouches`,
          defaultMessage: `Putting on the final touches`,
          description: `Progress message shown while waiting for the user's first dot to send its second message.`,
        },
        nearlyReady: {
          id: `restricted.orbitCreation.nearlyReady`,
          defaultMessage: `Nearly ready`,
          description: `Progress message shown while waiting for the user's first dot to send its second message.`,
        },
      })),
      (C = [
        S.startingComputer,
        S.settingUpBrowser,
        S.gettingToolsReady,
        S.preparingWorkspace,
        S.preparingSkills,
        S.gettingPluginsReady,
      ]),
      (w = [S.finishing, S.almostThere, S.finalTouches, S.nearlyReady]),
      (T = function (e) {
        let n = (0, v.c)(19),
          { children: a, finishing: o, interrupted: c } = e,
          l = o !== void 0 && o,
          u = c !== void 0 && c,
          d = t(),
          [f, m] = (0, y.useState)(-1),
          [h, T] = (0, y.useState)(0),
          E,
          D;
        (n[0] !== l || n[1] !== u
          ? ((E = () => {
              if (u) return;
              if (l) {
                let e = window.setInterval(() => {
                  T(g);
                }, x);
                return () => window.clearInterval(e);
              }
              let e = window.setInterval(() => {
                m(_);
              }, x);
              return () => window.clearInterval(e);
            }),
            (D = [l, u]),
            (n[0] = l),
            (n[1] = u),
            (n[2] = E),
            (n[3] = D))
          : ((E = n[2]), (D = n[3])),
          (0, y.useEffect)(E, D));
        let O = S.estimate;
        l ? (O = w[h] ?? S.finishing) : f >= 0 && (O = C[f] ?? S.estimate);
        let k = l ? `finishing-${h}` : String(f),
          A;
        n[4] === u
          ? (A = n[5])
          : ((A = u
              ? null
              : (0, b.jsx)(p, { avatar: null, className: `size-20 shrink-0` })),
            (n[4] = u),
            (n[5] = A));
        let j;
        n[6] !== l ||
        n[7] !== u ||
        n[8] !== d ||
        n[9] !== f ||
        n[10] !== k ||
        n[11] !== O
          ? ((j = u
              ? null
              : (0, b.jsxs)(`div`, {
                  className: `flex min-h-14 flex-col items-center gap-1.5`,
                  role: `status`,
                  "aria-atomic": `true`,
                  "aria-live": `polite`,
                  children: [
                    (0, b.jsx)(s.h1, {
                      animate: { opacity: 1, y: 0 },
                      className: `heading-lg font-medium text-default select-none`,
                      initial: !d && { opacity: 0, y: 6 },
                      transition: d
                        ? { duration: 0 }
                        : { duration: 0.3, ease: `easeOut` },
                      children: (0, b.jsx)(i, {
                        id: `restricted.orbitCreation.gettingReady.dot.brandName`,
                        defaultMessage: `Getting your {productName} ready`,
                        description: `Heading shown while the user's first dot is being prepared. {productName} is the untranslated term for the user's agent.`,
                        values: { productName: `dot` },
                      }),
                    }),
                    (0, b.jsx)(r, {
                      mode: `wait`,
                      children: (0, b.jsx)(
                        s.p,
                        {
                          animate: { opacity: 1, y: 0 },
                          className: `text-sm text-secondary select-none`,
                          exit: d ? void 0 : { opacity: 0, y: -4 },
                          initial: !d && { opacity: 0, y: 4 },
                          transition: d
                            ? { duration: 0 }
                            : {
                                duration: 0.25,
                                ease: `easeOut`,
                                delay: f < 0 && !l ? 0.4 : 0,
                              },
                          children: (0, b.jsx)(i, {
                            ...O,
                            values: { productName: `dot` },
                          }),
                        },
                        k,
                      ),
                    }),
                  ],
                })),
            (n[6] = l),
            (n[7] = u),
            (n[8] = d),
            (n[9] = f),
            (n[10] = k),
            (n[11] = O),
            (n[12] = j))
          : (j = n[12]);
        let M;
        n[13] === a
          ? (M = n[14])
          : ((M =
              a == null
                ? null
                : (0, b.jsx)(`div`, {
                    className: `w-full max-w-md`,
                    children: a,
                  })),
            (n[13] = a),
            (n[14] = M));
        let N;
        return (
          n[15] !== A || n[16] !== j || n[17] !== M
            ? ((N = (0, b.jsx)(`div`, {
                className: `h-full min-h-0 w-full overflow-y-auto bg-surface`,
                children: (0, b.jsxs)(`div`, {
                  className: `box-border flex min-h-full w-full flex-col items-center justify-center gap-5 px-6 py-12 text-center`,
                  children: [A, j, M],
                }),
              })),
              (n[15] = A),
              (n[16] = j),
              (n[17] = M),
              (n[18] = N))
            : (N = n[18]),
          N
        );
      }));
  }))();
}
export { E as n, T as t };
//# sourceMappingURL=creation-placeholder-9f602ea28802.js.map
