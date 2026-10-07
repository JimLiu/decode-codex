import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GJt as n,
  GS as r,
  KJt as i,
  KS as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Rin as u,
  UJt as d,
  UPt as f,
  US as p,
  WJt as m,
  WS as h,
  YPt as g,
  YS as _,
  ZS as v,
  cfn as y,
  eC as b,
  eln as x,
  f7t as S,
  m7t as C,
  ntt as w,
  sfn as T,
  tC as E,
  vtt as D,
} from "./app-shared-122c56612a72.js";
import { Qin as O, ran as k } from "./app-initial-69cd8dbddec5.js";
function A(e) {
  let i = (0, j.c)(37),
    { conversationId: c, hostId: l, returnFocusTo: f, onClose: m } = e,
    _ = C(n),
    y = u(),
    [x, S] = (0, M.useState)(!1),
    T = (0, M.useRef)(!1),
    E;
  i[0] === f
    ? (E = i[1])
    : ((E = f?.closest(`[role="list"]`)), (i[0] = f), (i[1] = E));
  let D;
  i[2] === f ? (D = i[3]) : ((D = f?.closest(`nav`)), (i[2] = f), (i[3] = D));
  let k;
  i[4] !== f || i[5] !== E || i[6] !== D
    ? ((k = { target: f, list: E, sidebar: D }),
      (i[4] = f),
      (i[5] = E),
      (i[6] = D),
      (i[7] = k))
    : (k = i[7]);
  let A = (0, M.useRef)(k),
    P;
  i[8] !== c || i[9] !== l || i[10] !== y || i[11] !== m || i[12] !== _
    ? ((P = async () => {
        if (!T.current) {
          ((T.current = !0), S(!0));
          try {
            await d(_, l).sendRequest(`thread/delete`, { threadId: c });
          } catch {
            ((T.current = !1),
              S(!1),
              _.get(g).danger(
                y.formatMessage({
                  id: `sidebarElectron.deleteThreadDialog.error`,
                  defaultMessage: `Couldn't delete the task. Try again.`,
                  description: `Error toast when deleting a Codex task fails; the confirmation stays open so the user can retry or cancel`,
                }),
                {
                  errorAnalytics: {
                    toastId: `sidebarElectron.deleteThreadDialog.error`,
                  },
                },
              ));
            return;
          }
          (m(),
            _.get(g).info(
              (0, N.jsx)(s, {
                id: `sidebarElectron.deleteThreadDialog.success`,
                defaultMessage: `Task deleted`,
                description: `Toast shown after permanently deleting a Codex task. There is no undo action.`,
              }),
              { leading: (0, N.jsx)(w, {}) },
            ));
        }
      }),
      (i[8] = c),
      (i[9] = l),
      (i[10] = y),
      (i[11] = m),
      (i[12] = _),
      (i[13] = P))
    : (P = i[13]);
  let F = P,
    I;
  i[14] === m
    ? (I = i[15])
    : ((I = (e) => {
        !e && !T.current && m();
      }),
      (i[14] = m),
      (i[15] = I));
  let L;
  i[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = {
        onCloseAutoFocus: (e) => {
          e.preventDefault();
          let { target: t, list: n, sidebar: r } = A.current;
          (!T.current &&
            t instanceof HTMLElement &&
            t !== document.body &&
            t.isConnected &&
            (t.focus(), document.activeElement === t)) ||
            O() ||
            (n?.isConnected ? n : r?.querySelector(`button`))?.focus();
        },
      }),
      (i[16] = L))
    : (L = i[16]);
  let R;
  i[17] === F
    ? (R = i[18])
    : ((R = (e) => {
        (e.preventDefault(), F());
      }),
      (i[17] = F),
      (i[18] = R));
  let z;
  i[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, N.jsx)(b, {
        children: (0, N.jsx)(s, {
          id: `sidebarElectron.deleteThreadDialog.title`,
          defaultMessage: `Delete task?`,
          description: `Title of the irreversible Codex task deletion confirmation dialog`,
        }),
      })),
      (i[19] = z))
    : (z = i[19]);
  let B;
  i[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, N.jsx)(a, {
        children: (0, N.jsx)(r, {
          title: z,
          subtitle: (0, N.jsx)(t, {
            children: (0, N.jsx)(s, {
              id: `sidebarElectron.deleteThreadDialog.description`,
              defaultMessage: `This permanently deletes the task and its subagent tasks. This cannot be undone.`,
              description: `Warning that deleting a Codex task also deletes its subagent tasks and cannot be undone`,
            }),
          }),
        }),
      })),
      (i[20] = B))
    : (B = i[20]);
  let V;
  i[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, N.jsx)(s, {
        id: `sidebarElectron.deleteThreadDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Safe default button that closes Codex task deletion confirmation without deleting the task`,
      })),
      (i[21] = V))
    : (V = i[21]);
  let H;
  i[22] !== x || i[23] !== m
    ? ((H = (0, N.jsx)(o, {
        autoFocus: !0,
        color: `outline`,
        disabled: x,
        type: `button`,
        onClick: m,
        children: V,
      })),
      (i[22] = x),
      (i[23] = m),
      (i[24] = H))
    : (H = i[24]);
  let U;
  i[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, N.jsx)(s, {
        id: `sidebarElectron.deleteThreadDialog.confirm`,
        defaultMessage: `Delete`,
        description: `Destructive button that confirms irreversible deletion of the Codex task`,
      })),
      (i[25] = U))
    : (U = i[25]);
  let W;
  i[26] === x
    ? (W = i[27])
    : ((W = (0, N.jsx)(o, {
        color: `danger`,
        loading: x,
        type: `submit`,
        children: U,
      })),
      (i[26] = x),
      (i[27] = W));
  let G;
  i[28] !== H || i[29] !== W
    ? ((G = (0, N.jsx)(a, { children: (0, N.jsxs)(h, { children: [H, W] }) })),
      (i[28] = H),
      (i[29] = W),
      (i[30] = G))
    : (G = i[30]);
  let K;
  i[31] !== G || i[32] !== R
    ? ((K = (0, N.jsxs)(p, {
        as: `form`,
        className: `select-none`,
        onSubmit: R,
        children: [B, G],
      })),
      (i[31] = G),
      (i[32] = R),
      (i[33] = K))
    : (K = i[33]);
  let q;
  return (
    i[34] !== K || i[35] !== I
      ? ((q = (0, N.jsx)(v, {
          open: !0,
          onOpenChange: I,
          contentProps: L,
          size: `compact`,
          children: K,
        })),
        (i[34] = K),
        (i[35] = I),
        (i[36] = q))
      : (q = i[36]),
    q
  );
}
var j, M, N;
function P() {
  return (P = e(() => {
    ((j = T()),
      S(),
      (M = y()),
      c(),
      m(),
      k(),
      l(),
      E(),
      _(),
      D(),
      f(),
      i(),
      (N = x()));
  }))();
}
P();
export { A as DeleteThreadDialog };
//# sourceMappingURL=delete-thread-dialog-958154133ca1.js.map
