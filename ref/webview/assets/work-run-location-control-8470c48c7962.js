import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  R7t as r,
  cfn as i,
  eln as a,
  f7t as o,
  m7t as s,
  sfn as c,
  y7t as l,
} from "./app-shared-122c56612a72.js";
import {
  $In as u,
  Dn as d,
  Ecn as f,
  GIt as p,
  HIn as m,
  KIt as h,
  LQt as g,
  Ncn as _,
  Nn as v,
  Sbt as y,
  TQt as b,
  Ucn as x,
  bcn as S,
  lIn as C,
  uIn as w,
  vcn as T,
  wbt as E,
  ycn as D,
  zQt as O,
} from "./app-initial-69cd8dbddec5.js";
function k(e) {
  let t = (0, M.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ composerController: r, ...n } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r));
  let i = (0, N.useContext)(C),
    a = r ?? i,
    o;
  return (
    t[3] !== a || t[4] !== n
      ? ((o =
          a == null ? null : (0, P.jsx)(A, { ...n, composerController: a })),
        (t[3] = a),
        (t[4] = n),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function A(e) {
  let n = (0, M.c)(15),
    r,
    i,
    a;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]))
    : (({ composerController: r, onRunLocationChange: i, ...a } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a));
  let o = s(m),
    c = l(F),
    u = E(r, j, `document`),
    f;
  n[4] !== c || n[5] !== u
    ? ((f =
        c || u
          ? (0, P.jsx)(t, {
              id: `pages.composer.runLocation.draftPresent`,
              defaultMessage: `Choose where to run before adding a message or attachments`,
              description: `Explains why a Page chat cannot change between local and cloud execution while it has an unsent draft, because the two backends keep separate drafts`,
            })
          : void 0),
      (n[4] = c),
      (n[5] = u),
      (n[6] = f))
    : (f = n[6]);
  let p;
  n[7] !== r || n[8] !== i || n[9] !== o
    ? ((p = (e) => {
        !r.hasText() && !o.get(F) && i(e);
      }),
      (n[7] = r),
      (n[8] = i),
      (n[9] = o),
      (n[10] = p))
    : (p = n[10]);
  let h;
  return (
    n[11] !== a || n[12] !== f || n[13] !== p
      ? ((h = (0, P.jsx)(d, {
          ...a,
          changeDisabledReason: f,
          onRunLocationChange: p,
        })),
        (n[11] = a),
        (n[12] = f),
        (n[13] = p),
        (n[14] = h))
      : (h = n[14]),
    h
  );
}
function j(e) {
  return e.hasText();
}
var M, N, P, F;
function I() {
  return (I = e(() => {
    ((M = c()),
      o(),
      (N = i()),
      n(),
      x(),
      v(),
      O(),
      w(),
      y(),
      h(),
      u(),
      (P = a()),
      (F = r(m, ({ get: e, scope: t }) => {
        let n = t.value.kind === `chatgpt` ? t.value.conversationId : null;
        return (
          g(t) ||
          e(b) ||
          e(p) != null ||
          (n != null &&
            (e(S, n) ||
              e(f, n) != null ||
              e(T, n).length > 0 ||
              e(D, n) ||
              e(_, n).length > 0))
        );
      })));
  }))();
}
export { I as n, k as t };
//# sourceMappingURL=work-run-location-control-8470c48c7962.js.map
