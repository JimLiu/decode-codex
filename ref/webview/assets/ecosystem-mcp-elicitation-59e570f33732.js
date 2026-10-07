import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dqt as t,
  Gdn as n,
  HLt as r,
  IKt as i,
  KNt as a,
  LKt as o,
  O5t as s,
  PKt as c,
  RKt as l,
  Rln as u,
  V0t as d,
  ZS as f,
  _dn as p,
  aun as m,
  dut as h,
  eC as g,
  eln as _,
  eun as v,
  k5t as y,
  lut as b,
  sfn as x,
  tC as S,
  udn as C,
  uut as w,
  vNt as T,
  vYt as E,
} from "./app-shared-122c56612a72.js";
import {
  a as D,
  n as O,
  o as k,
  t as A,
} from "./request-panel-de0ffa965fae.js";
async function j(
  e,
  { input: n, id: i, conversationId: a, serverName: u, signal: p },
) {
  p.throwIfAborted();
  let m = P.safeParse(n).data,
    _ =
      m == null
        ? null
        : h(
            m.params._meta?.[`openai/elicitation`] === void 0
              ? m.params.requestedSchema
              : r(m.params._meta),
          ),
    v =
      _ != null &&
      Object.values(_.properties).some(
        (e) => w(e) && e[`x-openai-input`].userOptions != null,
      ),
    b = d(),
    x = {
      conversationId: s(a ?? `elicitation:${crypto.randomUUID()}`),
      hostId: t,
      requestId: y(i),
      onReply: async (t, n) => {
        (b.resolve({ action: t, content: n }), c(e, S));
      },
    };
  function S(e) {
    let t = (0, M.c)(6),
      { onClose: n } = e,
      r;
    t[0] === n
      ? (r = t[1])
      : ((r = (e) => {
          e || n();
        }),
        (t[0] = n),
        (t[1] = r));
    let i, a;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, N.jsx)(g, {
          className: `sr-only`,
          children: m?.params.message || u,
        })),
        (a =
          _ == null || m == null || v
            ? (0, N.jsx)(D, { ...x, serverName: u })
            : (0, N.jsx)(A, {
                ...x,
                standalone: !0,
                elicitation: {
                  kind: `openaiForm`,
                  schema: _,
                  message: m.params.message,
                  serverName: u,
                },
              })),
        (t[2] = i),
        (t[3] = a))
      : ((i = t[2]), (a = t[3]));
    let o;
    return (
      t[4] === r
        ? (o = t[5])
        : ((o = (0, N.jsxs)(f, {
            open: !0,
            showDialogClose: !1,
            onOpenChange: r,
            children: [i, a],
          })),
          (t[4] = r),
          (t[5] = o)),
      o
    );
  }
  let C = () => b.reject(p.reason);
  (p.addEventListener(`abort`, C, { once: !0 }),
    l(e, S, { onClose: () => b.resolve({ action: `cancel` }) }));
  let T = e.watch((e) => {
    o(e, S) || b.resolve({ action: `cancel` });
  });
  try {
    return await b.promise;
  } finally {
    (T(), p.removeEventListener(`abort`, C), c(e, S));
  }
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = x()),
      m(),
      E(),
      T(),
      C(),
      S(),
      i(),
      b(),
      k(),
      O(),
      a(),
      (N = _()),
      (P = v.extend({
        method: p([`elicitation/create`, `openai/elicitation/create`]),
        params: u.extend({ requestedSchema: n() }),
      })));
  }))();
}
F();
export { j as presentEcosystemMcpElicitation };
//# sourceMappingURL=ecosystem-mcp-elicitation-59e570f33732.js.map
