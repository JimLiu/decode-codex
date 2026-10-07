import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  BTt as n,
  E$ as r,
  EJt as i,
  G1t as a,
  T$ as o,
  UTt as s,
  ZA as c,
  _4t as l,
  bA as u,
  cdn as d,
  eA as f,
  ldn as p,
  vYt as m,
} from "./app-shared-122c56612a72.js";
import {
  Ggn as h,
  Mit as g,
  Nit as _,
  aL as v,
  e_n as y,
  gan as b,
  iL as x,
  oL as S,
  sL as C,
  van as w,
} from "./app-initial-69cd8dbddec5.js";
import { n as T, r as E } from "./text-file-storage-a92c8291d09d.js";
import {
  i as D,
  n as O,
  o as k,
  r as A,
  t as j,
} from "./editable-plan-tab-9b9e32ef08b4.js";
function M(e, n) {
  if (t?.workspaceFiles.write) {
    let t = e.get(y);
    if (!a(t)) {
      N(e, n, t)
        .then((t) => {
          t === `unavailable` && F(e, n);
        })
        .catch((t) => {
          (p.warning(`Failed to open editable plan`, {
            safe: {},
            sensitive: { error: t },
          }),
            F(e, n));
        });
      return;
    }
  }
  F(e, n);
}
async function N(e, { content: r, conversationId: i, key: a, title: o }, s) {
  let c = t.workspaceFiles.write;
  if (c == null) return `unavailable`;
  let d = e.get(A);
  if (d != null && d.key !== a) {
    let t = e.get(D, `${s}:${i}:${d.key}`)?.save;
    if (t != null && !(await t())) return `unsaved`;
  }
  let { codexHome: f } = await e.query.getOrFetch(n, { hostId: s }),
    p = l(f, `plans`, i, a),
    m = l(p, `PLAN.md`);
  await e
    .get(u, s)
    .sendRequest(`fs/createDirectory`, { path: p, recursive: !0 });
  let h = await c({
    bytes: new TextEncoder().encode(r),
    hostId: s,
    ifMatch: `missing`,
    path: m,
  });
  if (h.outcome === `too-large`) return `unavailable`;
  let g = `${s}:${i}:${a}`,
    _ = r;
  if (h.outcome === `conflict`) {
    let t = e.get(D, g);
    _ =
      t?.path === m ? t.content : (await E({ filePath: m, hostId: s })).content;
  }
  return P(e, {
    content: _,
    conversationId: i,
    hostId: s,
    key: a,
    path: m,
    title: o,
  })
    ? `opened`
    : `unavailable`;
}
function P(e, t) {
  return O(e, t, _);
}
function F(
  e,
  {
    content: t,
    conversationId: n,
    cwd: r,
    hideCodeBlocks: i,
    key: a,
    planKey: s,
    title: c,
  },
  { revealAndFocus: l = !0, insertPosition: u, tabId: d = o.PLAN } = {},
) {
  return (
    e.set(A, { key: a, tabId: d }),
    w(e, I, {
      revealAndFocus: l,
      defaultState: () => ({ planKey: a, scrollTop: 0 }),
      durableRoute:
        s == null
          ? void 0
          : { kind: S, params: { planKey: s }, payloadVersion: 1 },
      id: d,
      insertPosition: u,
      onClose: (e) => {
        e.get(A)?.key === a && e.set(A, null);
      },
      props: {
        content: t,
        conversationId: n,
        cwd: r,
        hideCodeBlocks: i,
        planKey: a,
      },
      title: c,
    })
  );
}
var I;
function L() {
  return (L = e(() => {
    (m(),
      c(),
      b(),
      f(),
      h(),
      s(),
      x(),
      g(),
      T(),
      r(),
      d(),
      i(),
      j(),
      k(),
      C(),
      (I = v({ open: F })));
  }))();
}
export { M as n, F as r, L as t };
//# sourceMappingURL=plan-side-panel-adbb91eb00b9.js.map
