import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  GJt as n,
  KJt as r,
  Y5t as i,
  _7t as a,
  eln as o,
  f1 as s,
  f7t as c,
  i7t as l,
  ikt as u,
  kDt as d,
  m1 as f,
  m7t as p,
  mkt as m,
  sfn as h,
  y7t as g,
} from "./app-shared-122c56612a72.js";
import {
  B0t as _,
  Lnn as v,
  Rnn as y,
  YLn as b,
  nRn as x,
  q0t as S,
} from "./app-initial-69cd8dbddec5.js";
import { n as C, t as w } from "./gpt-about-dialog-3dccd7ae2d00.js";
function T(e) {
  let t = (0, E.c)(12),
    { accountId: r, resource: i, onClose: o } = e,
    c = p(n),
    f = l(),
    m = g(u),
    h;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { preview: !1 }), (t[0] = h))
    : (h = t[0]);
  let { data: _ } = S(void 0, h),
    v =
      _?.id === r &&
      _?.structure === `workspace` &&
      _.account_user_role === `account-owner`,
    b = m === r && v,
    C;
  t[1] === b ? (C = t[2]) : ((C = { enabled: b }), (t[1] = b), (t[2] = C));
  let { data: T } = a(d, r ?? ``, C),
    O;
  return (
    t[3] !== r ||
    t[4] !== m ||
    t[5] !== v ||
    t[6] !== f ||
    t[7] !== o ||
    t[8] !== i ||
    t[9] !== c ||
    t[10] !== T?.allow_third_party_gpts
      ? ((O =
          m === r
            ? (0, D.jsx)(w, {
                accountId: r,
                gizmo: i,
                isOwnerAndWorkspaceAllowsSpecific:
                  v && T?.allow_third_party_gpts === `allow_specific`,
                onClose: o,
                onStartChat: (e, t) => {
                  (o(),
                    y(c, null),
                    x(c, `chat`),
                    f(s(e.gizmo.short_url?.trim() || e.gizmo.id), {
                      state: { prefillPrompt: t },
                    }));
                },
              })
            : null),
        (t[3] = r),
        (t[4] = m),
        (t[5] = v),
        (t[6] = f),
        (t[7] = o),
        (t[8] = i),
        (t[9] = c),
        (t[10] = T?.allow_third_party_gpts),
        (t[11] = O))
      : (O = t[11]),
    O
  );
}
var E, D;
function O() {
  return (O = e(() => {
    ((E = h()), c(), i(), m(), t(), _(), b(), v(), r(), C(), f(), (D = o()));
  }))();
}
O();
export { T as GptHeaderAboutDialog };
//# sourceMappingURL=gpt-header-about-dialog-be019e8543fd.js.map
