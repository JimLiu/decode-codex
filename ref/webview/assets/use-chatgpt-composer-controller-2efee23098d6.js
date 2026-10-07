import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as n,
  GJt as r,
  KJt as i,
  YXt as a,
  cfn as o,
  f7t as s,
  m7t as c,
  sfn as l,
  vYt as u,
  xEt as d,
} from "./app-shared-122c56612a72.js";
import {
  A1t as f,
  Acn as p,
  Cl as m,
  Odn as h,
  Qc as g,
  Ucn as _,
  j1t as v,
  sl as y,
} from "./app-initial-69cd8dbddec5.js";
function b(e) {
  let t = (0, x.c)(18),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let {
      composerController: i,
      conversationId: o,
      draftKey: s,
      initialPrompt: l,
      initialPromptKind: u,
    } = n,
    h = s === void 0 ? o : s,
    g = c(r),
    _;
  t[2] !== h || t[3] !== l || t[4] !== u || t[5] !== g
    ? ((_ = () =>
        (0, S.default)(() =>
          m(l ?? (h == null ? `` : g.get(p, h)), {
            addInitialContentToHistory: l == null && h != null,
            defaultTextKind:
              u ??
              ((l == null && h != null) || f(l ?? ``).length > 0
                ? `prompt`
                : `plain`),
            enableFileMentions: !0,
            enableRichText: !0,
            enableSkillMentions: !1,
            enableSlashCommands: { triggers: [`/`] },
            plainTextMode: d(g.get, a.composerPlainTextMode),
          }),
        )),
      (t[2] = h),
      (t[3] = l),
      (t[4] = u),
      (t[5] = g),
      (t[6] = _))
    : (_ = t[6]);
  let [v] = (0, C.useState)(_),
    b;
  t[7] !== v || t[8] !== i
    ? ((b = i ?? v()), (t[7] = v), (t[8] = i), (t[9] = b))
    : (b = t[9]);
  let w = b,
    T = (0, C.useRef)(null),
    E,
    D;
  (t[10] !== w || t[11] !== h || t[12] !== g
    ? ((E = () => {
        if (h == null) return;
        let e = g.get(p, h);
        return (
          T.current != null && T.current !== e && w.restoreDraft(e),
          () => {
            T.current = g.get(p, h);
          }
        );
      }),
      (D = [w, h, g]),
      (t[10] = w),
      (t[11] = h),
      (t[12] = g),
      (t[13] = E),
      (t[14] = D))
    : ((E = t[13]), (D = t[14])),
    (0, C.useLayoutEffect)(E, D));
  let O;
  return (
    t[15] !== w || t[16] !== i
      ? ((O = () => {
          i == null && !w.view.isDestroyed && w.destroy();
        }),
        (t[15] = w),
        (t[16] = i),
        (t[17] = O))
      : (O = t[17]),
    y(O, w),
    w
  );
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = l()), (S = t(h(), 1)), s(), u(), (C = o()), v(), g(), i(), n(), _());
  }))();
}
export { b as n, w as t };
//# sourceMappingURL=use-chatgpt-composer-controller-2efee23098d6.js.map
