import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gjt as r,
  Gvt as i,
  KJt as a,
  P7t as o,
  Wjt as s,
  Zft as c,
  cft as l,
  f7t as u,
  k7t as d,
  mkt as f,
  okt as p,
  rkt as m,
  sYt as h,
} from "./app-shared-122c56612a72.js";
import {
  Akn as g,
  Ubn as _,
  Wxn as v,
  bdn as y,
  kbn as b,
  rAn as x,
  ydn as S,
} from "./app-initial-69cd8dbddec5.js";
function C(e) {
  return h({
    queryKey: [`chatgpt-reference-photos`, e],
    queryFn: async ({ signal: n }) => {
      let { items: r } = await t.safeGet(`/images/image-tags`, {
        additionalHeaders: { "ChatGPT-Account-ID": e },
        signal: n,
      });
      return r;
    },
    staleTime: s.ONE_MINUTE,
  });
}
function w(e, t) {
  return t == null
    ? (w(e, `full_body_likeness`) ?? w(e, `self`))
    : (e
        ?.filter((e) => e.kind === t)
        .sort(
          (e, t) =>
            t.created_at.localeCompare(e.created_at) ||
            t.id.localeCompare(e.id),
        )[0] ?? null);
}
async function T(
  e,
  {
    accountId: n,
    imageFile: r,
    kind: i,
    imageTagId: a,
    signal: o = new AbortController().signal,
  },
) {
  let s = await y(e, r, o);
  o.throwIfAborted();
  let l = new FormData();
  l.append(`file`, s, s.name);
  let { asset_pointer: u } = await t.safePost(
    `/calpico/chatgpt/profile_files`,
    {
      additionalHeaders: { "ChatGPT-Account-ID": n },
      requestBody: l,
      signal: o,
    },
  );
  if ((o.throwIfAborted(), e.get(c) !== n))
    throw new DOMException(`Reference photo account changed`, `AbortError`);
  let d = /^sediment:\/\/(?:[^#]+#)?(file_[^#]+)#thumbnail$/.exec(u)?.[1],
    f = d == null ? u : `sediment://${d}`,
    p =
      a == null
        ? await t.safePost(`/images/image-tags`, {
            additionalHeaders: { "ChatGPT-Account-ID": n },
            requestBody: { kind: i, asset_pointer: f },
            signal: o,
          })
        : await t.safePatch(`/images/image-tags/{image_tag_id}`, {
            additionalHeaders: { "ChatGPT-Account-ID": n },
            parameters: { path: { image_tag_id: a } },
            requestBody: { asset_pointer: f },
            signal: o,
          }),
    m = C(n);
  return (
    await e.queryClient.cancelQueries(m),
    e.queryClient.setQueryData(m.queryKey, (e) => [
      p,
      ...(e?.filter((e) => e.id !== p.id) ?? []),
    ]),
    e.queryClient.invalidateQueries(m),
    p
  );
}
function E() {
  return (E = e(() => {
    (i(), l(), S(), r());
  }))();
}
var D, O;
function k() {
  return (k = e(() => {
    (u(),
      f(),
      _(),
      v(),
      l(),
      a(),
      E(),
      (D = d(n, (e) => C(e))),
      (O = o(n, (e, { get: t }) => {
        if (t(c) == null) return !1;
        if (e == null) return !0;
        if (t(x, e) != null) return !1;
        let n = t(g, e),
          r = t(b, n).data?.owner?.user_id;
        if (r == null) return !0;
        let i = t(p),
          a = t(m);
        return (
          r ===
          (a.status === `loaded` && a.structure === `workspace`
            ? i
            : i?.split(`__`)[0])
        );
      })));
  }))();
}
export { C as a, E as i, k as n, w as o, D as r, T as s, O as t };
//# sourceMappingURL=state-31928e383302.js.map
