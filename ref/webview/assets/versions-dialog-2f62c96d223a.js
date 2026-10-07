import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  APt as ee,
  Bg as n,
  Bvt as te,
  FE as ne,
  GJt as re,
  GS as ie,
  Gvt as r,
  IE as i,
  KJt as a,
  LSt as ae,
  ME as o,
  NPt as s,
  Nin as c,
  Oin as l,
  PE as u,
  QJt as oe,
  Rin as se,
  US as ce,
  WS as le,
  Y5t as d,
  YS as f,
  ZJt as p,
  ZRt as m,
  ZS as ue,
  c6 as de,
  cfn as fe,
  d6 as pe,
  dDt as me,
  dYt as he,
  eC as ge,
  eln as h,
  f7t as g,
  fV as _,
  i7t as _e,
  ikt as ve,
  m7t as ye,
  pDt as v,
  sfn as y,
  tC as b,
  uYt as x,
  vtt as S,
  y7t as be,
  zg as C,
} from "./app-shared-122c56612a72.js";
import {
  $bn as w,
  GAn as T,
  Kkn as xe,
  NCn as E,
  UAn as Se,
  Wxn as D,
  Zbn as Ce,
  Zxn as we,
  exn as Te,
  jCn as Ee,
  zkn as De,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as O,
  t as Oe,
} from "./chatgpt-conversation-share-preview-ad485d54a54b.js";
function k(e) {
  let r = (0, ke.c)(84),
    { conversationId: i, serverId: a, messageId: s, onClose: l } = e,
    u = ye(re),
    d = se(),
    f = _e(),
    p = n(),
    m = be(ve),
    fe = (0, A.useRef)(!1),
    h;
  r[0] === l
    ? (h = r[1])
    : ((h = () => {
        ((fe.current = !0), l());
      }),
      (r[0] = l),
      (r[1] = h));
  let g = h,
    _;
  r[2] !== m ||
  r[3] !== g ||
  r[4] !== p ||
  r[5] !== f ||
  r[6] !== u ||
  r[7] !== a
    ? ((_ = {
        mutationFn: async (e) => {
          let t = u.get(ee),
            { clientThreadId: n } = await we(u, {
              conversationId: a,
              messageId: e,
            });
          !fe.current &&
            p() &&
            u.get(ve) === m &&
            u.get(ee) === t &&
            (g(), f(me(n)));
        },
      }),
      (r[2] = m),
      (r[3] = g),
      (r[4] = p),
      (r[5] = f),
      (r[6] = u),
      (r[7] = a),
      (r[8] = _))
    : (_ = r[8]);
  let { mutate: v, isPending: y, isError: b, reset: x } = oe(_),
    [S, C] = (0, A.useState)(0),
    w;
  r[9] !== i || r[10] !== s || r[11] !== u
    ? ((w = () => {
        let e = ae({ current_node: u.get(De, i), mapping: u.get(xe, i) ?? {} }),
          t = e.findIndex((e) => e.id === s);
        return t < 0 ? [] : e.slice(t);
      }),
      (r[9] = i),
      (r[10] = s),
      (r[11] = u),
      (r[12] = w))
    : (w = r[12]);
  let [T] = (0, A.useState)(w),
    E;
  r[13] !== m || r[14] !== s || r[15] !== a
    ? ((E = [`chatgpt-conversation-versions`, m, a, s]),
      (r[13] = m),
      (r[14] = s),
      (r[15] = a),
      (r[16] = E))
    : (E = r[16]);
  let D;
  r[17] !== s || r[18] !== u || r[19] !== a
    ? ((D = async (e) => {
        let { signal: ee } = e,
          n = await te.safeGet(`/conversations/{conversation_id}/versions`, {
            parameters: {
              path: { conversation_id: a },
              query: { message_id: s },
            },
            additionalHeaders: Ce(u, a),
            signal: ee,
          });
        return (
          t(u, Se, { conversationId: a, messageId: s, versionCount: n.length }),
          n
        );
      }),
      (r[17] = s),
      (r[18] = u),
      (r[19] = a),
      (r[20] = D))
    : (D = r[20]);
  let O;
  r[21] !== E || r[22] !== D
    ? ((O = { queryKey: E, staleTime: 0, retry: !1, queryFn: D }),
      (r[21] = E),
      (r[22] = D),
      (r[23] = O))
    : (O = r[23]);
  let { data: k, isPending: M, isError: N, refetch: Ae } = he(O),
    P,
    F,
    I,
    L;
  if (r[24] !== S || r[25] !== T || r[26] !== N || r[27] !== a || r[28] !== k) {
    I = k == null ? null : [...k, T];
    let e = I?.[S];
    ((F = I != null && S === I.length - 1),
      (P = !N && !F ? e?.at(-1)?.id : null),
      (L =
        e == null
          ? []
          : Ee({
              mapping: Te(a, e),
              current_node: e.at(-1)?.id ?? `paginated-root:${a}`,
            })),
      (r[24] = S),
      (r[25] = T),
      (r[26] = N),
      (r[27] = a),
      (r[28] = k),
      (r[29] = P),
      (r[30] = F),
      (r[31] = I),
      (r[32] = L));
  } else ((P = r[29]), (F = r[30]), (I = r[31]), (L = r[32]));
  let je = L,
    R;
  r[33] === g
    ? (R = r[34])
    : ((R = (e) => {
        e || g();
      }),
      (r[33] = g),
      (r[34] = R));
  let z;
  r[35] !== P || r[36] !== v || r[37] !== y
    ? ((z = (e) => {
        (e.preventDefault(), P != null && !y && v(P));
      }),
      (r[35] = P),
      (r[36] = v),
      (r[37] = y),
      (r[38] = z))
    : (z = r[38]);
  let B;
  r[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, j.jsx)(ie, {
        title: (0, j.jsx)(ge, {
          children: (0, j.jsx)(c, {
            id: `chatgpt.versions.title`,
            defaultMessage: `Versions`,
            description: `Title of the read-only conversation versions dialog`,
          }),
        }),
      })),
      (r[39] = B))
    : (B = r[39]);
  let V;
  r[40] === g
    ? (V = r[41])
    : ((V = (e) => {
        e.target instanceof Element && e.target.closest(`a[href]`) && g();
      }),
      (r[40] = g),
      (r[41] = V));
  let H;
  r[42] === M
    ? (H = r[43])
    : ((H =
        M &&
        (0, j.jsx)(`div`, {
          className: `flex h-full items-center justify-center`,
          children: (0, j.jsx)(ne, {}),
        })),
      (r[42] = M),
      (r[43] = H));
  let U;
  r[44] !== N || r[45] !== Ae
    ? ((U =
        N &&
        (0, j.jsxs)(`div`, {
          role: `alert`,
          children: [
            (0, j.jsx)(c, {
              id: `chatgpt.versions.error`,
              defaultMessage: `Could not load versions`,
              description: `Error when fetching earlier conversation versions fails`,
            }),
            (0, j.jsx)(o, {
              color: `secondary`,
              onClick: () => void Ae(),
              children: (0, j.jsx)(c, {
                id: `chatgpt.versions.retry`,
                defaultMessage: `Try again`,
                description: `Retry fetching earlier conversation versions`,
              }),
            }),
          ],
        })),
      (r[44] = N),
      (r[45] = Ae),
      (r[46] = U))
    : (U = r[46]);
  let W;
  r[47] !== N || r[48] !== M || r[49] !== a || r[50] !== je
    ? ((W = !M && !N && (0, j.jsx)(Oe, { serverConversationId: a, turns: je })),
      (r[47] = N),
      (r[48] = M),
      (r[49] = a),
      (r[50] = je),
      (r[51] = W))
    : (W = r[51]);
  let G;
  r[52] !== V || r[53] !== H || r[54] !== U || r[55] !== W
    ? ((G = (0, j.jsxs)(`div`, {
        className: `min-h-0 flex-1 overflow-y-auto`,
        onClickCapture: V,
        children: [H, U, W],
      })),
      (r[52] = V),
      (r[53] = H),
      (r[54] = U),
      (r[55] = W),
      (r[56] = G))
    : (G = r[56]);
  let K;
  r[57] === b
    ? (K = r[58])
    : ((K =
        b &&
        (0, j.jsx)(`div`, {
          role: `alert`,
          children: (0, j.jsx)(c, {
            id: `chatgpt.versions.branchError`,
            defaultMessage: `Failed to create chat`,
            description: `Error when branching a historical conversation version into a new chat fails; the user can retry with the branch button`,
          }),
        })),
      (r[57] = b),
      (r[58] = K));
  let q;
  r[59] !== S ||
  r[60] !== F ||
  r[61] !== d ||
  r[62] !== y ||
  r[63] !== I ||
  r[64] !== x
    ? ((q =
        I == null
          ? null
          : (0, j.jsxs)(`div`, {
              className: `flex shrink-0 items-center gap-2 whitespace-nowrap select-none`,
              children: [
                (0, j.jsx)(o, {
                  color: `ghost`,
                  size: `icon`,
                  disabled: y || S === 0,
                  onClick: () => {
                    (C(S - 1), x());
                  },
                  "aria-label": d.formatMessage({
                    id: `chatgpt.versions.previous`,
                    defaultMessage: `Previous version`,
                    description: `Show the previous conversation version in the read-only dialog`,
                  }),
                  children: (0, j.jsx)(de, {}),
                }),
                F
                  ? (0, j.jsx)(c, {
                      id: `chatgpt.versions.current`,
                      defaultMessage: `Current version`,
                      description: `Label identifying the current conversation branch in the versions dialog`,
                    })
                  : (0, j.jsx)(c, {
                      id: `chatgpt.versions.number`,
                      defaultMessage: `Version {number}`,
                      values: { number: S + 1 },
                      description: `Label of an earlier conversation version; number is its one-based position`,
                    }),
                (0, j.jsx)(o, {
                  color: `ghost`,
                  size: `icon`,
                  disabled: y || S === I.length - 1,
                  onClick: () => {
                    (C(S + 1), x());
                  },
                  "aria-label": d.formatMessage({
                    id: `chatgpt.versions.next`,
                    defaultMessage: `Next version`,
                    description: `Show the next conversation version in the read-only dialog`,
                  }),
                  children: (0, j.jsx)(pe, {}),
                }),
              ],
            })),
      (r[59] = S),
      (r[60] = F),
      (r[61] = d),
      (r[62] = y),
      (r[63] = I),
      (r[64] = x),
      (r[65] = q))
    : (q = r[65]);
  let J;
  r[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, j.jsx)(c, {
        id: `chatgpt.versions.close`,
        defaultMessage: `Return to current version`,
        description: `Close the read-only versions dialog without changing the active conversation`,
      })),
      (r[66] = J))
    : (J = r[66]);
  let Y;
  r[67] === g
    ? (Y = r[68])
    : ((Y = (0, j.jsx)(o, { color: `secondary`, onClick: g, children: J })),
      (r[67] = g),
      (r[68] = Y));
  let X;
  r[69] !== P || r[70] !== y
    ? ((X =
        P != null &&
        (0, j.jsx)(o, {
          color: `primary`,
          loading: y,
          type: `submit`,
          children: (0, j.jsx)(c, {
            id: `chatgpt.versions.branch`,
            defaultMessage: `Branch in new chat`,
            description: `Continue the displayed historical version and its continuation in a new chat, leaving the current conversation unchanged`,
          }),
        })),
      (r[69] = P),
      (r[70] = y),
      (r[71] = X))
    : (X = r[71]);
  let Z;
  r[72] !== q || r[73] !== Y || r[74] !== X
    ? ((Z = (0, j.jsxs)(le, {
        className: `flex-wrap`,
        expandSingleButton: !1,
        children: [q, Y, X],
      })),
      (r[72] = q),
      (r[73] = Y),
      (r[74] = X),
      (r[75] = Z))
    : (Z = r[75]);
  let Q;
  r[76] !== G || r[77] !== K || r[78] !== Z || r[79] !== z
    ? ((Q = (0, j.jsxs)(ce, {
        as: `form`,
        size: `full`,
        onSubmit: z,
        children: [B, G, K, Z],
      })),
      (r[76] = G),
      (r[77] = K),
      (r[78] = Z),
      (r[79] = z),
      (r[80] = Q))
    : (Q = r[80]);
  let $;
  return (
    r[81] !== Q || r[82] !== R
      ? (($ = (0, j.jsx)(ue, {
          open: !0,
          onOpenChange: R,
          size: `xxxwideTall`,
          children: Q,
        })),
        (r[81] = Q),
        (r[82] = R),
        (r[83] = $))
      : ($ = r[83]),
    $
  );
}
var ke, A, j;
function M() {
  return (M = e(() => {
    ((ke = y()),
      T(),
      p(),
      x(),
      g(),
      (A = fe()),
      l(),
      d(),
      _(),
      u(),
      b(),
      f(),
      S(),
      i(),
      s(),
      m(),
      a(),
      C(),
      E(),
      O(),
      r(),
      D(),
      v(),
      w(),
      (j = h()));
  }))();
}
M();
export { k as ConversationVersionsDialog };
//# sourceMappingURL=versions-dialog-2f62c96d223a.js.map
