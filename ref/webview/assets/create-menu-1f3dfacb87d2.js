import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KF as ee,
  KJt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Rin as te,
  UPt as s,
  Uet as ne,
  WF as c,
  Wet as l,
  Y5t as u,
  YPt as re,
  _7t as d,
  _E as f,
  _et as ie,
  cC as p,
  eln as m,
  f7t as h,
  hE as g,
  i6 as _,
  i7t as v,
  m7t as y,
  mS as b,
  n7t as ae,
  nz as oe,
  oC as se,
  pC as x,
  pS as S,
  q7 as ce,
  rFt as C,
  rz as w,
  sfn as T,
  tFt as le,
  vet as E,
  vtt as D,
  y7t as O,
} from "./app-shared-122c56612a72.js";
import {
  Ben as k,
  D5t as A,
  J8 as j,
  Jen as M,
  KQ as N,
  R5t as P,
  Ren as F,
  YQ as I,
  dB as L,
  fB as R,
  jZ as z,
  kZ as B,
  q8 as V,
  qQ as H,
} from "./app-initial-69cd8dbddec5.js";
function U(e) {
  let n = (0, W.c)(32),
    { open: a, onOpenChange: o, space: s } = e,
    c = y(t),
    u = te(),
    f = v(),
    m = ae(),
    h = O(oe),
    x = O(ee),
    S = O(k),
    C = d(I, s?.root_page_id),
    w = s != null,
    T;
  n[0] === w ? (T = n[1]) : ((T = { enabled: w }), (n[0] = w), (n[1] = T));
  let { data: D, isError: A } = d(P, s?.root_page_id ?? ``, T),
    F =
      C == null &&
      (s == null ||
        (!A &&
          D?.metadata.access.can_write === !0 &&
          s.interaction_mode !== `request_changes`)),
    R;
  n[2] === h
    ? (R = n[3])
    : ((R = h.includes(`granola_whiteboard`)), (n[2] = h), (n[3] = R));
  let B = R,
    V;
  n[4] === h
    ? (V = n[5])
    : ((V = h.includes(`granola_workbook`)), (n[4] = h), (n[5] = V));
  let H = V,
    U;
  n[6] === h
    ? (U = n[7])
    : ((U = h.includes(`granola_presentation`)), (n[6] = h), (n[7] = U));
  let K = U,
    q;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, G.jsx)(i, {
        id: `space.create.comingSoon`,
        defaultMessage: `Coming soon`,
        description: `Label for native Space content types that cannot be created yet`,
      })),
      (n[8] = q))
    : (q = n[8]);
  let J = q,
    Y;
  n[9] !== u || n[10] !== m || n[11] !== f || n[12] !== c || n[13] !== s
    ? ((Y = () => {
        if (!N(c, s?.root_page_id)) return;
        let e = c.get(M),
          t = z(c, { parentPageId: s?.root_page_id });
        (f(`/space/${t.pageId}`, {
          state: {
            ...j(m, e, t.pageId),
            focusPageTitle: !0,
            spaceSidebarAccountId:
              s != null || m.pathname === `/space/personal` ? e : void 0,
            spaceSidebarRootPageId: s?.root_page_id,
            spaceSidebarPersonal:
              (s == null && m.pathname === `/space/personal`) || void 0,
          },
        }),
          t.completion.catch(() => {
            c.get(M) === e &&
              c.get(le).pathname === `/space/${t.pageId}` &&
              c.get(re).danger(
                u.formatMessage({
                  id: `codex.space.page.createError`,
                  defaultMessage: `Could not create page`,
                  description: `Toast displayed when creating a shared Page fails`,
                }),
                {
                  errorAnalytics: { toastId: `codex.space.page.createError` },
                },
              );
          }));
      }),
      (n[9] = u),
      (n[10] = m),
      (n[11] = f),
      (n[12] = c),
      (n[13] = s),
      (n[14] = Y))
    : (Y = n[14]);
  let X = Y,
    Z;
  n[15] !== F ||
  n[16] !== B ||
  n[17] !== H ||
  n[18] !== K ||
  n[19] !== X ||
  n[20] !== S ||
  n[21] !== o ||
  n[22] !== a ||
  n[23] !== c ||
  n[24] !== s
    ? ((Z = (e) =>
        (0, G.jsxs)(se, {
          open: a,
          onOpenChange: o,
          align: `end`,
          contentWidth: `menu`,
          triggerButton: e,
          children: [
            (0, G.jsx)(p.Item, {
              disabled: S || !F,
              leftIcon: (0, G.jsx)(g, { icon: { 16: ne, 20: l } }),
              onSelect: X,
              children: (0, G.jsx)(i, {
                id: `space.list.newPage`,
                defaultMessage: `Page`,
                description: `Create a Page from the Space home menu`,
              }),
            }),
            s == null &&
              B &&
              (0, G.jsx)(p.Item, {
                disabled: !F || S,
                leftIcon: (0, G.jsx)(g, { icon: { 16: ie, 20: E } }),
                onSelect: () => void L(c, `granola_whiteboard`),
                children: (0, G.jsx)(i, {
                  id: `space.create.canvas`,
                  defaultMessage: `Canvas`,
                  description: `Native Canvas content type in the Space creation menu`,
                }),
              }),
            (0, G.jsx)(p.Item, {
              disabled: !F || !H || S,
              leftIcon: (0, G.jsx)(g, { icon: b.spreadsheet }),
              rightText: H ? void 0 : J,
              onSelect: () => void L(c, `granola_workbook`, s?.root_page_id),
              children: (0, G.jsx)(i, {
                id: `space.create.sheets`,
                defaultMessage: `Sheet`,
                description: `Native Sheets content type in the Space creation menu`,
              }),
            }),
            (0, G.jsx)(p.Item, {
              disabled: !F || !K || S,
              leftIcon: (0, G.jsx)(g, { icon: b.presentation }),
              rightText: K ? void 0 : J,
              onSelect: () =>
                void L(c, `granola_presentation`, s?.root_page_id),
              children: (0, G.jsx)(i, {
                id: `space.create.slides`,
                defaultMessage: `Slides`,
                description: `Native presentation content type in the Space creation menu`,
              }),
            }),
          ],
        })),
      (n[15] = F),
      (n[16] = B),
      (n[17] = H),
      (n[18] = K),
      (n[19] = X),
      (n[20] = S),
      (n[21] = o),
      (n[22] = a),
      (n[23] = c),
      (n[24] = s),
      (n[25] = Z))
    : (Z = n[25]);
  let Q = Z,
    $;
  return (
    n[26] !== F || n[27] !== S || n[28] !== Q || n[29] !== x || n[30] !== s
      ? (($ = Q(
          s == null
            ? (0, G.jsxs)(r, {
                disabled: S || !F,
                color: `primary`,
                size: `toolbar`,
                radius: x ? `full` : `default`,
                children: [
                  (0, G.jsx)(ce, {}),
                  (0, G.jsx)(i, {
                    id: `space.list.new`,
                    defaultMessage: `Create`,
                    description: `Open creation choices on the Space home page`,
                  }),
                ],
              })
            : (0, G.jsxs)(r, {
                color: `primary`,
                size: `pageAction`,
                radius: `full`,
                disabled: S || !F,
                children: [
                  (0, G.jsx)(i, {
                    id: `space.home.create.new`,
                    defaultMessage: `New`,
                    description: `Button that opens the menu to create a page, spreadsheet, or presentation in the current Space`,
                  }),
                  (0, G.jsx)(_, {}),
                ],
              }),
        )),
        (n[26] = F),
        (n[27] = S),
        (n[28] = Q),
        (n[29] = x),
        (n[30] = s),
        (n[31] = $))
      : ($ = n[31]),
    $
  );
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = T()),
      h(),
      a(),
      u(),
      C(),
      o(),
      x(),
      D(),
      f(),
      s(),
      S(),
      n(),
      c(),
      B(),
      H(),
      F(),
      w(),
      R(),
      A(),
      V(),
      (G = m()));
  }))();
}
export { K as n, U as t };
//# sourceMappingURL=create-menu-1f3dfacb87d2.js.map
