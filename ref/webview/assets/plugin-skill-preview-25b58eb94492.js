import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Umt as s,
  Wmt as c,
  _7t as l,
  eln as u,
  f7t as d,
  sfn as f,
} from "./app-shared-122c56612a72.js";
import {
  $i as p,
  Qi as m,
  _i as h,
  gi as g,
  na as _,
  ra as v,
  wi as y,
  yi as b,
} from "./app-initial-69cd8dbddec5.js";
import { i as x, t as S } from "./queries-37393a35efa7.js";
function C(e) {
  let t = (0, T.c)(22),
    {
      pluginId: n,
      skillName: r,
      title: i,
      description: a,
      icon: o,
      headerActions: s,
      footer: c,
      onCloseAutoFocus: u,
      shouldBlockExternalEgress: d,
      onClose: f,
    } = e,
    p;
  t[0] !== n || t[1] !== r
    ? ((p = { pluginId: n, skillName: r }), (t[0] = n), (t[1] = r), (t[2] = p))
    : (p = t[2]);
  let { data: m, isError: _, isFetching: v, refetch: y } = l(x, p),
    b = m?.interface?.display_name ?? i,
    S = m?.description ?? a,
    C;
  t[3] === f
    ? (C = t[4])
    : ((C = (e) => {
        e || f();
      }),
      (t[3] = f),
      (t[4] = C));
  let D = m == null ? void 0 : (m.skill_md_contents ?? null),
    O;
  t[5] === y ? (O = t[6]) : ((O = () => void y()), (t[5] = y), (t[6] = O));
  let k;
  t[7] !== _ || t[8] !== v || t[9] !== d || t[10] !== D || t[11] !== O
    ? ((k = (0, E.jsx)(h, {
        scrollClassName: `p-4`,
        children: (0, E.jsx)(w, {
          markdown: D,
          isError: _,
          isFetching: v,
          refetch: O,
          shouldBlockExternalEgress: d,
        }),
      })),
      (t[7] = _),
      (t[8] = v),
      (t[9] = d),
      (t[10] = D),
      (t[11] = O),
      (t[12] = k))
    : (k = t[12]);
  let A;
  return (
    t[13] !== c ||
    t[14] !== s ||
    t[15] !== o ||
    t[16] !== u ||
    t[17] !== b ||
    t[18] !== S ||
    t[19] !== C ||
    t[20] !== k
      ? ((A = (0, E.jsx)(g, {
          icon: o,
          title: b,
          description: S,
          headerActions: s,
          footer: c,
          onCloseAutoFocus: u,
          isOpen: !0,
          onOpenChange: C,
          children: k,
        })),
        (t[13] = c),
        (t[14] = s),
        (t[15] = o),
        (t[16] = u),
        (t[17] = b),
        (t[18] = S),
        (t[19] = C),
        (t[20] = k),
        (t[21] = A))
      : (A = t[21]),
    A
  );
}
function w(e) {
  let n = (0, T.c)(18),
    {
      markdown: a,
      isError: o,
      isFetching: s,
      refetch: l,
      shouldBlockExternalEgress: u,
    } = e,
    d = a === void 0,
    f;
  n[0] !== o || n[1] !== d
    ? ((f = d && !o ? (0, E.jsx)(t, {}) : null),
      (n[0] = o),
      (n[1] = d),
      (n[2] = f))
    : (f = n[2]);
  let p;
  n[3] !== o || n[4] !== s || n[5] !== l
    ? ((p = o
        ? (0, E.jsxs)(`div`, {
            role: `alert`,
            children: [
              (0, E.jsx)(i, {
                id: `browserSkills.detailError`,
                defaultMessage: `This skill couldn't be loaded`,
                description: `Skill detail request failure`,
              }),
              (0, E.jsx)(r, {
                loading: s,
                onClick: l,
                children: (0, E.jsx)(i, {
                  id: `browserSkills.retry`,
                  defaultMessage: `Retry`,
                  description: `Retry a failed skills request`,
                }),
              }),
            ],
          })
        : null),
      (n[3] = o),
      (n[4] = s),
      (n[5] = l),
      (n[6] = p))
    : (p = n[6]);
  let h;
  n[7] !== d || n[8] !== a
    ? ((h =
        !d && a == null
          ? (0, E.jsx)(`div`, {
              role: `status`,
              children: (0, E.jsx)(i, {
                id: `skills.card.contentsError`,
                defaultMessage: `Unable to load skill contents.`,
                description: `Error message when a skill file preview fails`,
              }),
            })
          : null),
      (n[7] = d),
      (n[8] = a),
      (n[9] = h))
    : (h = n[9]);
  let g;
  n[10] !== a || n[11] !== u
    ? ((g =
        a == null
          ? null
          : (0, E.jsx)(m, {
              components: { a: D },
              cwd: null,
              externalResourcePolicy: u ? `restricted` : `allow`,
              textStyle: { kind: `small` },
              tokens: c(y(a), void 0),
            })),
      (n[10] = a),
      (n[11] = u),
      (n[12] = g))
    : (g = n[12]);
  let _;
  return (
    n[13] !== f || n[14] !== p || n[15] !== h || n[16] !== g
      ? ((_ = (0, E.jsxs)(E.Fragment, { children: [f, p, h, g] })),
        (n[13] = f),
        (n[14] = p),
        (n[15] = h),
        (n[16] = g),
        (n[17] = _))
      : (_ = n[17]),
    _
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = f()),
      d(),
      a(),
      o(),
      n(),
      p(),
      v(),
      s(),
      S(),
      b(),
      (E = u()),
      (D = _({
        conversationId: null,
        isBrowserEnabled: !1,
        openFileLinksInSidePanel: !1,
        openTarget: `external-browser`,
      })));
  }))();
}
export { w as n, O as r, C as t };
//# sourceMappingURL=plugin-skill-preview-25b58eb94492.js.map
