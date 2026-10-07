import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  CTt as n,
  GJt as r,
  Gjt as i,
  Hdn as a,
  KJt as o,
  Ndn as s,
  OSt as c,
  P7t as l,
  Rdn as u,
  Sdn as d,
  TSt as f,
  Wjt as p,
  _dn as m,
  ept as h,
  f7t as g,
  fMt as _,
  k7t as v,
  kSt as y,
  pMt as b,
  udn as x,
  wSt as S,
  xSt as C,
  ySt as w,
  yTt as T,
} from "./app-shared-122c56612a72.js";
import { Qs as E, rPn as D, tPn as O } from "./app-initial-69cd8dbddec5.js";
function k(e, t) {
  if (e.isError) return { status: `unavailable` };
  if (t.kind === `message`) {
    let n = M.safeParse(e.structuredContent);
    if (
      !n.success ||
      n.data.slack_data.channel_id !== t.channelId ||
      n.data.slack_data.message_ts !== t.threadTs
    )
      return { status: `unavailable` };
    let r = n.data.slack_data.messages
      .find(({ ts: e }) => e === t.messageTs)
      ?.text.replace(/<[^<>|]+\|([^<>]+)>/gu, `$1`)
      .replace(/<(https?:\/\/[^<>]+)>/gu, `$1`)
      .replace(/&lt;/gu, `<`)
      .replace(/&gt;/gu, `>`)
      .replace(/&amp;/gu, `&`)
      .replace(/\s+/gu, ` `)
      .trim()
      .slice(0, 300);
    return r
      ? { status: `ready`, title: null, description: r, image: null }
      : { status: `unavailable` };
  }
  let n = e.content.length === 1 ? e.content[0] : null;
  if (n?.type !== `text`) return { status: `unavailable` };
  let r;
  try {
    r = A.parse(JSON.parse(n.text));
  } catch {
    return { status: `unavailable` };
  }
  let i = new Map();
  for (let e of r.result.trimEnd().split(`
`)) {
    let t = e.indexOf(`:`),
      n = j.safeParse(e.slice(0, t));
    if (!n.success || i.has(n.data)) return { status: `unavailable` };
    i.set(n.data, e.slice(t + 1).trim());
  }
  let a = i.get(`Real Name`) || i.get(`Display Name`);
  return i.get(`User ID`) !== t.userId || !a
    ? { status: `unavailable` }
    : {
        status: `ready`,
        title: a.slice(0, 200),
        description: i.get(`Title`)?.slice(0, 300) || null,
        image: null,
      };
}
var A, j, M;
function N() {
  return (N = e(() => {
    (x(),
      (A = u({ result: a() })),
      (j = m([
        `User ID`,
        `Username`,
        `Display Name`,
        `Real Name`,
        `Pronouns`,
        `Title`,
        `Email`,
        `Organization Name`,
        `Phone`,
        `Status`,
        `Timezone`,
        `Admin`,
        `Owner`,
        `Bot`,
        `Restricted`,
      ])),
      (M = u({
        slack_data: u({
          schema_version: s(1),
          ok: s(!0),
          channel_id: a(),
          message_ts: a(),
          messages: d(u({ ts: a(), text: a() })),
        }),
      })));
  }))();
}
async function P(e, t, n) {
  let r = e.get(h);
  if (
    (await e.when(
      ({ get: e }) => e(h) !== r || e(R, { href: t, hostId: n }) !== void 0,
    ),
    e.get(h) !== r)
  )
    return;
  let i = e.get(R, { href: t, hostId: n });
  i != null && (await e.query.getOrFetch(L, i));
}
function F(e, t) {
  let n =
      t.kind === `profile` ? `slack_read_user_profile` : `slack_read_thread`,
    r = e.flatMap((e) =>
      b(e.name)
        ? Object.values(e.tools).flatMap((t) => {
            if (t == null) return [];
            let r = I.safeParse(t._meta),
              i = f(t);
            return !r.success || i?.kind !== `target` || S(t)?.actionName !== n
              ? []
              : [{ server: e.name, tool: t.name, target: i, metadata: r.data }];
          })
        : [],
    );
  return r.length === 1 ? r[0] : null;
}
var I, L, R, z;
function B() {
  return (B = e(() => {
    (g(),
      x(),
      _(),
      t(),
      C(),
      c(),
      D(),
      T(),
      o(),
      i(),
      N(),
      (I = u({
        connector_name: s(`Slack`),
        _codex_apps: u({
          resource_uri: a().min(1),
          synthetic_link: s(!1).optional(),
        }),
      })),
      (L = v(r, ({ connection: e, target: t }, { scope: r }) => ({
        queryKey: [`slack-link-preview`, e, t],
        meta: { hostId: e.hostId },
        queryFn: async ({ signal: i }) => {
          let a = () => {
              let i = r.query.getData(n, e.hostId),
                a = i == null ? null : F(i.data, t);
              if (
                r.get(h) !== e.accountId ||
                a?.server !== e.server ||
                a?.tool !== e.tool ||
                !y(a?.target, e.target)
              )
                throw Error(`Slack preview connection changed`);
            },
            o =
              t.kind === `profile`
                ? { user_id: t.userId, response_format: `detailed` }
                : {
                    channel_id: t.channelId,
                    message_ts: t.threadTs,
                    limit: t.messageTs === t.threadTs ? 1 : 100,
                    response_format: `concise`,
                    include_structured_content: !0,
                  };
          try {
            a();
            let n = w({
              isCodexAppsServer: !0,
              toolResult: await O(r, e.hostId, e.server, e.tool, o, {
                hostToolCallMetadata: e.metadata,
                beforeRequest: a,
              }),
            });
            return (i.throwIfAborted(), a(), k(n, t));
          } catch {
            return { status: `unavailable` };
          }
        },
        retry: !1,
        staleTime: p.ONE_MINUTE,
        gcTime: p.FIVE_MINUTES,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }))),
      (R = l(
        r,
        ({ href: e, hostId: t }, { get: r }) => {
          let i = r(h),
            a = E(e);
          if (i == null || a == null) return null;
          let o = r(n, t);
          if (o.data == null) return o.isPending ? void 0 : null;
          let s = F(o.data.data, a);
          return s == null
            ? null
            : { connection: { ...s, accountId: i, hostId: t }, target: a };
        },
        { autoDispose: !0 },
      )),
      (z = l(
        r,
        (e, { get: t }) => {
          let n = t(R, e);
          if (n === void 0) return;
          if (n == null) return { status: `unavailable` };
          let r = t(L, n);
          return r.isPending ? void 0 : (r.data ?? { status: `unavailable` });
        },
        { autoDispose: !0 },
      )));
  }))();
}
export { P as n, z as r, B as t };
//# sourceMappingURL=state-bac6918981cd.js.map
