import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ADt as n,
  BPt as r,
  Bvt as i,
  Ejt as a,
  GJt as o,
  Gq as s,
  Gvt as c,
  KJt as l,
  Ndn as u,
  Rdn as d,
  Tdn as f,
  Uq as p,
  Uvt as m,
  ZRt as h,
  _dn as g,
  f7t as _,
  jjt as v,
  k7t as y,
  kjt as b,
  udn as x,
  wjt as S,
  zDt as C,
  zPt as w,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as T,
  GPt as E,
  OPt as D,
  j1t as O,
  k1t as k,
  nIt as A,
} from "./app-initial-69cd8dbddec5.js";
import { a as j, o as M, s as N, t as P } from "./policy-7a95f76d2f92.js";
import {
  a as F,
  c as I,
  d as L,
  l as R,
  n as z,
  s as B,
  u as V,
} from "./state-e2a682c3e7b0.js";
async function H(e) {
  let t = e.get(L);
  if (t == null || !e.get(I)) return !1;
  let n = (await e.query.getOrFetch(V, `installed`)).find((e) => e.id === P),
    i = e.get(C).status === `allowed` ? `tpp` : `chat`;
  return n == null ||
    !N(n, i) ||
    j(n, e.get(F)) != null ||
    !e.get(I) ||
    e.get(L)?.accountId !== t.accountId ||
    e.get(L)?.userId !== t.userId
    ? !1
    : (A(e, {
        codexAppMode: i === `tpp` ? `work` : `chat`,
        prefillChatGptSystemHints: [`reason`],
        prefillPrompt: e.get(r).formatMessage(
          {
            id: `browserSkills.createChatPrompt`,
            defaultMessage: `Use {skillCreator} to help me create a skill. Keep it conversational, and start by asking what the skill should do.`,
            description: `Editable prompt prefilled in a new chat after an end user selects Create with chat in the Skills directory. Asks the assistant to help author a skill conversationally, starting with what the skill should do. The skillCreator placeholder is the selected @skill-creator mention; keep it intact. This text is not sent until the user submits it.`,
          },
          { skillCreator: s(`@skill-creator`, k(n.id, t)) },
        ),
      }),
      !0);
}
async function U(e, n, r = !1) {
  let a = e.get(L);
  if (a == null || !e.get(R)) return { status: `error`, reason: `permission` };
  if (!/\.(zip|skill)$/i.test(n.name) && n.name.toLowerCase() !== `skill.md`)
    return { status: `error`, reason: `type` };
  if (n.size > 26214400) return { status: `error`, reason: `size` };
  let o = new FormData();
  (o.append(`file`, n),
    r &&
      (o.append(`apply_resolution`, `true`), o.append(`force_update`, `true`)));
  try {
    let { hazelnuts: n } = await i.safePost(`/hazelnuts/uploads/create`, {
      additionalHeaders: { "ChatGPT-Account-ID": a.accountId },
      requestBody: o,
      expectedErrorStatuses: [400, 401, 403, 409, 413, 422],
    });
    if (n.length === 0) return { status: `error`, reason: `empty` };
    let r = [`browser-skills`, a.accountId, a.userId];
    (await e.queryClient.cancelQueries({ queryKey: r }),
      e.queryClient.setQueriesData({ queryKey: [...r, `collection`] }, (e) =>
        e?.map((e) => n.find((t) => t.id === e.id) ?? e),
      ));
    for (let t of [`created`, `installed`]) {
      let i = n.filter((e) => t === `created` || e.enabled);
      e.queryClient.setQueryData([...r, `collection`, t], (e) => [
        ...(e?.filter((e) => !n.some((t) => t.id === e.id)) ?? []),
        ...i,
      ]);
    }
    for (let t of n) e.queryClient.setQueryData([...r, `detail`, t.id], t);
    return e.get(L)?.accountId !== a.accountId || e.get(L)?.userId !== a.userId
      ? { status: `accountChanged` }
      : (t(e, D, { hazelnutId: n[0].id }), { status: `complete`, skills: n });
  } catch (e) {
    if (e instanceof b) {
      if (e.status === 401 || e.status === 403)
        return { status: `error`, reason: `permission` };
      if (e.status === 413) return { status: `error`, reason: `size` };
      if (e.status === 409 && !r) {
        let t = W(e);
        if (t != null) return { status: `conflict`, resolution: t };
      }
    }
    return { status: `error`, reason: `failed` };
  }
}
function W(e) {
  if (!(e instanceof b) || e.status !== 409) return null;
  try {
    let { detail: t } = d({
      detail: d({
        code: u(`hazelnut_duplicate_name`),
        resolution: g([`UPDATE_EXISTING`, `FORCE_CREATE`]).optional(),
        updateable: f().optional(),
      }),
    }).parse(JSON.parse(e.message));
    return t.resolution ?? (t.updateable ? `UPDATE_EXISTING` : null);
  } catch {
    return null;
  }
}
function G() {
  return (G = e(() => {
    (E(), x(), n(), c(), O(), p(), T(), w(), h(), v(), M(), z());
  }))();
}
async function K(e, t, n, r) {
  try {
    return { skill: t, bytes: await q(e, t, n, r) };
  } catch (a) {
    if (!t.sediment_id || !(a instanceof b) || a.status !== 404) throw a;
    r?.throwIfAborted();
    let o = await i.safeGet(`/hazelnuts/{hazelnut_id}`, {
      additionalHeaders: { "ChatGPT-Account-ID": e },
      expectedErrorStatuses: [403, 404],
      parameters: {
        path: { hazelnut_id: t.id },
        query: { include_permissions: !0 },
      },
      signal: r,
    });
    if (
      !o.sediment_id ||
      o.sediment_id === t.sediment_id ||
      o.permissions?.can_read === !1 ||
      o.files[n] == null
    )
      throw a;
    return { skill: o, bytes: await q(e, o, n, r) };
  }
}
async function q(e, t, n, r) {
  if (!t.sediment_id)
    return (
      await S.getInstance().fetch(
        `/hazelnuts/${encodeURIComponent(t.id)}/files/download`,
        {
          method: `POST`,
          headers: {
            ...m(),
            "ChatGPT-Account-ID": e,
            "Content-Type": `application/json`,
          },
          body: JSON.stringify({ path: n }),
          signal: r,
        },
      )
    ).arrayBuffer();
  let a = t.files[n];
  if (a == null) throw Error(`Skill file is missing`);
  if (a.length === 0) return new ArrayBuffer(0);
  let { download_url: o } = await i.safePost(
    `/hazelnuts/{hazelnut_id}/files/get_download_link`,
    {
      additionalHeaders: { "ChatGPT-Account-ID": e },
      parameters: { path: { hazelnut_id: t.id } },
      requestBody: { file_id: t.sediment_id },
      expectedErrorStatuses: [403, 404],
      signal: r,
    },
  );
  if (!o) throw Error(`Skill download URL is missing`);
  let s = await S.getInstance().fetch(o, {
      headers: { Range: `bytes=${a.start}-${a.start + a.length - 1}` },
      signal: r,
    }),
    c = await s.arrayBuffer();
  if (s.status === 206) {
    let e = s.headers.get(`Content-Range`);
    if (e != null) {
      let t = /^bytes (\d+)-(\d+)\/(?:\d+|\*)$/iu.exec(e);
      if (
        t == null ||
        Number(t[1]) !== a.start ||
        Number(t[2]) !== a.start + a.length - 1
      )
        throw Error(`Mismatched skill file range`);
    }
  } else if (s.status === 200) c = c.slice(a.start, a.start + a.length);
  else throw Error(`Unexpected skill file response`);
  if (c.byteLength !== a.length) throw Error(`Incomplete skill file`);
  return c;
}
var J;
function Y() {
  return (Y = e(() => {
    (_(),
      c(),
      l(),
      v(),
      a(),
      z(),
      (J = y(o, ({ skill: e, path: t }, { get: n }) => {
        let r = n(L);
        return {
          queryKey: [
            `browser-skills`,
            r?.accountId,
            r?.userId,
            `file`,
            e.id,
            e.sediment_id,
            e.check_sum_hash,
            t,
          ],
          enabled: r != null && n(B) === !0 && e.permissions?.can_read !== !1,
          staleTime: 3e5,
          queryFn: async ({ signal: n }) => {
            if (r == null) throw Error(`Skills account unavailable`);
            let { bytes: i } = await K(r.accountId, e, t, n);
            return new TextDecoder().decode(i);
          },
        };
      })));
  }))();
}
export { G as a, W as i, Y as n, H as o, J as r, U as s, K as t };
//# sourceMappingURL=files-a18daeb5122b.js.map
