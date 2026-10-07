import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  GZ as n,
  Nin as r,
  Oin as i,
  P$ as a,
  Q5t as ee,
  Rin as o,
  UPt as s,
  XZ as c,
  Y5t as l,
  YPt as te,
  YZ as u,
  _7t as d,
  cfn as f,
  eln as p,
  f7t as m,
  i7t as h,
  m7t as ne,
  n7t as re,
  pz as g,
  qZ as _,
  rz as v,
  sfn as y,
} from "./app-shared-122c56612a72.js";
import {
  Bln as b,
  D5t as x,
  I$t as S,
  J$t as C,
  Jen as w,
  L$t as T,
  Lln as E,
  Nln as D,
  Q5t as O,
  Rln as k,
  To as A,
  U5t as ie,
  U8 as ae,
  W8 as j,
  _1t as oe,
  a1t as M,
  bk as se,
  g1t as N,
  h1t as P,
  m1t as F,
  o1t as I,
  q$t as L,
  vk as R,
  wo as z,
  zln as B,
} from "./app-initial-69cd8dbddec5.js";
function V(e) {
  let i = (0, H.c)(47),
    { resource: a } = e,
    s = ne(t),
    c = o(),
    l = re(),
    f = h(),
    [p, m] = (0, U.useState)(!1),
    { reference: _ } = a,
    v;
  i[0] === _ ? (v = i[1]) : ((v = n(_)), (i[0] = _), (i[1] = v));
  let y = d(I, v),
    b = _.kind === `space` || y != null,
    x = d(N, _),
    C = d(P, _),
    T,
    A,
    j,
    M,
    F;
  i[2] !== c ||
  i[3] !== l ||
  i[4] !== f ||
  i[5] !== p ||
  i[6] !== _.id ||
  i[7] !== _.kind ||
  i[8] !== x ||
  i[9] !== s
    ? ((F = x === void 0 ? `…` : (x ?? c.formatMessage(oe, { kind: _.kind }))),
      (A = async (e) => {
        let t = s.get(w);
        if (s.get(g) && t != null) {
          try {
            let n =
              _.kind === `page`
                ? _.id
                : (await s.query.getOrFetch(O, _.id)).root_page_id;
            if (s.get(w) !== t || !s.get(g)) return;
            if (ae(s, l.pathname) === s.get(ie, n)) {
              e != null &&
                f(
                  { ...ee(u(n, void 0, e)), pathname: l.pathname },
                  { state: { ...l.state, scrollPageToTop: !1 } },
                );
              return;
            }
            if (se(s, n, { blockId: e, title: F })) return;
          } catch {}
          s.get(w) === t &&
            s.get(te).danger(
              (0, W.jsx)(r, {
                id: `codex.space.endResource.openError`,
                defaultMessage: `Couldn't open source`,
                description: `Error when a cited Page or Space cannot be opened`,
              }),
              {
                errorAnalytics: {
                  toastId: `codex.space.endResource.openError`,
                },
              },
            );
        }
      }),
      (T = D),
      (j = p),
      (M = c.formatMessage(
        {
          id: `codex.space.endResource.open`,
          defaultMessage: `Open {title}`,
          description: `Accessible label for opening a cited Page or Space beside the task`,
        },
        { title: F },
      )),
      (i[2] = c),
      (i[3] = l),
      (i[4] = f),
      (i[5] = p),
      (i[6] = _.id),
      (i[7] = _.kind),
      (i[8] = x),
      (i[9] = s),
      (i[10] = T),
      (i[11] = A),
      (i[12] = j),
      (i[13] = M),
      (i[14] = F))
    : ((T = i[10]), (A = i[11]), (j = i[12]), (M = i[13]), (F = i[14]));
  let R;
  i[15] !== A || i[16] !== _.blockId || i[17] !== _.kind
    ? ((R = () => {
        (m(!0),
          A(_.kind === `page` ? (_.blockId ?? null) : null).finally(() =>
            m(!1),
          ));
      }),
      (i[15] = A),
      (i[16] = _.blockId),
      (i[17] = _.kind),
      (i[18] = R))
    : (R = i[18]);
  let V;
  i[19] !== T || i[20] !== p || i[21] !== j || i[22] !== M || i[23] !== R
    ? ((V = (0, W.jsx)(T, {
        "aria-busy": j,
        "aria-label": M,
        disabled: p,
        onClick: R,
      })),
      (i[19] = T),
      (i[20] = p),
      (i[21] = j),
      (i[22] = M),
      (i[23] = R),
      (i[24] = V))
    : (V = i[24]);
  let G = V,
    K;
  i[25] !== G ||
  i[26] !== A ||
  i[27] !== _.blockId ||
  i[28] !== _.id ||
  i[29] !== _.kind ||
  i[30] !== F
    ? ((K =
        _.kind === `page`
          ? (0, W.jsx)(z, {
              pageId: _.id,
              blockId: _.blockId,
              title: F,
              onOpen: (e) => void A(e),
              children: G,
            })
          : G),
      (i[25] = G),
      (i[26] = A),
      (i[27] = _.blockId),
      (i[28] = _.id),
      (i[29] = _.kind),
      (i[30] = F),
      (i[31] = K))
    : (K = i[31]);
  let q = _.kind === `page` ? _.id : void 0,
    J = C?.document_type,
    Y = C?.namespace,
    X = C?.symbol,
    Z;
  i[32] !== b || i[33] !== _.id || i[34] !== y?.spaceId || i[35] !== F
    ? ((Z = (e) => {
        let { icon: t, title: n } = e;
        return (0, W.jsx)(B, {
          className: `pointer-events-none relative z-10`,
          icon: (0, W.jsx)(E, {
            children: b ? (0, W.jsx)(L, { spaceId: y?.spaceId ?? _.id }) : t,
          }),
          subtitle: b
            ? (0, W.jsx)(r, {
                id: `codex.space.endResource.space`,
                defaultMessage: `Space`,
                description: `Resource type for a cited Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              })
            : (0, W.jsx)(r, {
                id: `codex.space.endResource.page`,
                defaultMessage: `Page`,
                description: `Resource type for a cited Page`,
              }),
          title: b ? F : n,
          titleTooltip: F,
          trailing: (0, W.jsx)(k, {
            label: (0, W.jsx)(r, {
              id: `codex.space.endResource.openButton`,
              defaultMessage: `Open`,
              description: `Action on a Page or Space citation card`,
            }),
          }),
        });
      }),
      (i[32] = b),
      (i[33] = _.id),
      (i[34] = y?.spaceId),
      (i[35] = F),
      (i[36] = Z))
    : (Z = i[36]);
  let Q;
  i[37] !== X ||
  i[38] !== Z ||
  i[39] !== q ||
  i[40] !== J ||
  i[41] !== Y ||
  i[42] !== F
    ? ((Q = (0, W.jsx)(S, {
        pageId: q,
        documentType: J,
        namespace: Y,
        symbol: X,
        title: F,
        iconSize: 20,
        children: Z,
      })),
      (i[37] = X),
      (i[38] = Z),
      (i[39] = q),
      (i[40] = J),
      (i[41] = Y),
      (i[42] = F),
      (i[43] = Q))
    : (Q = i[43]);
  let $;
  return (
    i[44] !== Q || i[45] !== K
      ? (($ = (0, W.jsxs)(`div`, {
          className: `group/resource-card relative select-none`,
          children: [K, Q],
        })),
        (i[44] = Q),
        (i[45] = K),
        (i[46] = $))
      : ($ = i[46]),
    $
  );
}
var H, U, W;
function G() {
  return (G = e(() => {
    ((H = y()),
      m(),
      c(),
      _(),
      (U = f()),
      i(),
      l(),
      b(),
      s(),
      a(),
      v(),
      j(),
      F(),
      A(),
      R(),
      M(),
      C(),
      x(),
      T(),
      (W = p()));
  }))();
}
export { G as n, V as t };
//# sourceMappingURL=end-resource-row-a9549db19d32.js.map
