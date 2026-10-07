const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./artifact-feedback-dialog-58d1c6b5d2c8.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./feedback-legal-notice-85c1b33cf6c2.js",
      "./feedback-upload-828e0737168b.js",
      "./feedback-upload-3d54ebd81c83.js",
      "./submit-artifact-feedback-e2359eb4f522.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $un as n,
  Btt as r,
  D$ as i,
  Htt as a,
  IKt as o,
  M$ as s,
  ME as c,
  Nin as l,
  Oin as u,
  P$ as d,
  PE as f,
  PKt as p,
  QMt as m,
  QT as h,
  Qun as g,
  RKt as _,
  Rin as v,
  TE as y,
  UPt as b,
  Utt as x,
  Vtt as S,
  XT as C,
  YPt as w,
  _E as T,
  cC as E,
  cdn as D,
  cfn as O,
  eA as k,
  eln as A,
  f7t as j,
  hE as M,
  ldn as N,
  m7t as P,
  pC as F,
  sfn as I,
  tNt as L,
  wE as R,
} from "./app-shared-122c56612a72.js";
import { _S as z, vS as B } from "./app-initial-69cd8dbddec5.js";
import { n as V, t as H } from "./thumb-mixed-aa0045e78425.js";
function U(e) {
  let n = (0, q.c)(29),
    {
      artifacts: r,
      fileSizeBytes: a,
      hostId: o,
      showArtifactSelector: u,
      variant: d,
    } = e,
    f = u !== void 0 && u,
    p = d === void 0 ? `icon` : d,
    m = P(i),
    h = v(),
    g = (0, J.useRef)(null),
    y;
  n[0] !== h || n[1] !== m
    ? ((y = () => {
        m.get(w).danger(
          h.formatMessage({
            id: `feedback.dialog.submitError`,
            defaultMessage: `We couldn't submit your feedback. Please try again in a moment`,
            description: `Toast shown when feedback submission fails`,
          }),
          { errorAnalytics: { toastId: `feedback.dialog.submitError` } },
        );
      }),
      (n[0] = h),
      (n[1] = m),
      (n[2] = y))
    : (y = n[2]);
  let b = y,
    T;
  n[3] !== r || n[4] !== a || n[5] !== o || n[6] !== m || n[7] !== b
    ? ((T = async (e, t) => {
        let n = t ?? r[0],
          i,
          c,
          l;
        try {
          let [e, t, n] = await Promise.all([
            Promise.resolve(g.current).then(G),
            Z(),
            Q(),
          ]);
          ((i = e), ({ startFeedbackUpload: c } = t));
          let { submitArtifactFeedback: r } = n;
          l = r;
        } catch (e) {
          let t = e;
          return (
            N.error(`Failed to prepare artifact feedback submission`, {
              safe: {},
              sensitive: { error: t },
            }),
            b(),
            !1
          );
        }
        let u = K(e.rating),
          d = e.details || `No additional details provided`,
          f = s(m.value);
        return (
          c({
            scope: m,
            hostId: o,
            initialCorrelationId: f,
            internalSlackMessage: void 0,
            submit: async () => {
              let t = m.get(L)?.getContext().user?.custom?.plan_type;
              return (
                await l(
                  m,
                  {
                    appInfo: i,
                    artifactType: n.artifactType,
                    classification: u,
                    description: d,
                    fileFormat: n.fileFormat,
                    fileSizeBytes: a,
                    hostId: o,
                    path: n.path,
                    planType: typeof t == `string` ? t : null,
                    threadId: f,
                  },
                  e,
                )
              ).feedbackId;
            },
          }),
          !0
        );
      }),
      (n[3] = r),
      (n[4] = a),
      (n[5] = o),
      (n[6] = m),
      (n[7] = b),
      (n[8] = T))
    : (T = n[8]);
  let D = T,
    O;
  n[9] !== r || n[10] !== D || n[11] !== m || n[12] !== f
    ? ((O = () => {
        ((g.current = t.appInfo.get().catch(W)),
          _(m, X, { artifacts: r, onSubmit: D, showArtifactSelector: f }));
      }),
      (n[9] = r),
      (n[10] = D),
      (n[11] = m),
      (n[12] = f),
      (n[13] = O))
    : (O = n[13]);
  let k = O;
  if (p === `menu` || p === `text`) {
    let e;
    n[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(l, {
          id: `artifactFeedback.button.giveFeedback`,
          defaultMessage: `Give feedback`,
          description: `Action that opens the artifact feedback survey from a file menu or citation file card`,
        })),
        (n[14] = e))
      : (e = n[14]);
    let t = e;
    if (p === `menu`) {
      let e;
      n[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(M, { icon: { assets: { 16: x, 20: S } } })),
          (n[15] = e))
        : (e = n[15]);
      let r;
      return (
        n[16] === k
          ? (r = n[17])
          : ((r = (0, Y.jsx)(E.Item, {
              leftIcon: e,
              onSelect: k,
              children: t,
            })),
            (n[16] = k),
            (n[17] = r)),
        r
      );
    }
    let r;
    return (
      n[18] === k
        ? (r = n[19])
        : ((r = (0, Y.jsx)(c, {
            className: `text-xs`,
            color: `ghostTertiary`,
            onClick: k,
            children: t,
          })),
          (n[18] = k),
          (n[19] = r)),
      r
    );
  }
  let A;
  n[20] === h
    ? (A = n[21])
    : ((A = h.formatMessage({
        id: `artifactFeedback.button.label`,
        defaultMessage: `Feedback`,
        description: `Tooltip and accessible label for the button that opens the artifact preview feedback survey`,
      })),
      (n[20] = h),
      (n[21] = A));
  let j = A,
    F;
  n[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, Y.jsx)(H, { className: `icon-sm` })), (n[22] = F))
    : (F = n[22]);
  let I;
  n[23] !== j || n[24] !== k
    ? ((I = (0, Y.jsx)(c, {
        color: `ghost`,
        size: `icon`,
        "aria-label": j,
        onClick: k,
        children: F,
      })),
      (n[23] = j),
      (n[24] = k),
      (n[25] = I))
    : (I = n[25]);
  let R;
  return (
    n[26] !== j || n[27] !== I
      ? ((R = (0, Y.jsx)(C, { tooltipContent: j, children: I })),
        (n[26] = j),
        (n[27] = I),
        (n[28] = R))
      : (R = n[28]),
    R
  );
}
function W() {
  return null;
}
function G(e) {
  return e ?? t.appInfo.get();
}
function K(e) {
  switch (e) {
    case `better`:
      return `good-result`;
    case `same`:
      return `other`;
    case `worse`:
      return `bad-result`;
  }
}
var q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((q = I()),
      a(),
      r(),
      j(),
      (J = O()),
      u(),
      f(),
      F(),
      R(),
      o(),
      T(),
      b(),
      h(),
      B(),
      V(),
      k(),
      d(),
      m(),
      D(),
      (Y = A()),
      n(),
      (X = y(
        async () =>
          (
            await g(
              async () => {
                let { ArtifactFeedbackDialog: e } = await import(
                  `./artifact-feedback-dialog-58d1c6b5d2c8.js`
                );
                return { ArtifactFeedbackDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            )
          ).ArtifactFeedbackDialog,
        { errorFallback: (0, Y.jsx)(z, { onClose: (e) => p(e, X) }) },
      )),
      (Z = () =>
        g(
          () => import(`./feedback-upload-828e0737168b.js`),
          __vite__mapDeps([7, 8, 1, 2, 3, 4, 5]),
          import.meta.url,
        )),
      (Q = () =>
        g(
          () => import(`./submit-artifact-feedback-e2359eb4f522.js`),
          __vite__mapDeps([9, 1, 2, 3, 4, 5]),
          import.meta.url,
        )));
  }))();
}
export { $ as n, U as t };
//# sourceMappingURL=artifact-feedback-button-55b5b700c8d2.js.map
