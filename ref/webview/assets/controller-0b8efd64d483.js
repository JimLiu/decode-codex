import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bpt as n,
  Bvt as r,
  Ejt as i,
  Gvt as a,
  Hpt as o,
  Qcn as s,
  ZRt as c,
  fV as l,
  ikt as u,
  kjt as d,
} from "./app-shared-122c56612a72.js";
import {
  $bn as f,
  GAn as p,
  HAn as m,
  Qbn as h,
  Ubn as g,
  Wxn as _,
  Xbn as v,
  Zbn as y,
  aSn as b,
  kbn as x,
  mDn as S,
  pDn as C,
  sSn as w,
} from "./app-initial-69cd8dbddec5.js";
async function T(e, t, n) {
  if (e.get(C, t)?.complete === !0) return;
  let r = e.get(u),
    i = h(e, t, n);
  (i.assertRequestCurrent(),
    await e.queryClient.fetchQuery({
      queryKey: [
        `chatgpt-conversation-full`,
        i.expectedIdentity?.accountId ?? r,
        t,
      ],
      staleTime: 0,
      retry: !1,
      queryFn: async ({ signal: a }) => {
        let o = await v(e, t, {
          forceFull: !0,
          signal: n == null ? a : AbortSignal.any([n, a]),
        });
        return (
          i.assertRequestCurrent(),
          !n?.aborted &&
            e.get(u) === r &&
            ((0, O.flushSync)(() =>
              w(e, o, { mergeActiveBranch: !0, preserveAsyncStatus: !0 }),
            ),
            e.query.setData(x, t, o)),
          o
        );
      },
    }));
}
async function E(e, i, a) {
  let o = e.get(C, i);
  if (
    o == null ||
    o.complete ||
    o.isLoading ||
    o.cursor == null ||
    o.oldestMessageId == null
  )
    return;
  let { cursor: s, oldestMessageId: c } = o,
    l = e.get(u),
    d = h(e, i),
    f = { ...o, isLoading: !0, hasError: !1 },
    p = () => {
      let t = e.get(C, i);
      return (
        e.get(u) === l &&
        t != null &&
        !t.complete &&
        t.cursor === s &&
        t.oldestMessageId === c
      );
    };
  try {
    (d.assertRequestCurrent(), e.set(C, i, f));
    let u = new Set(),
      h = s,
      g = async () => {
        u.add(h);
        let n = await e.queryClient.fetchQuery({
          queryKey: [
            `chatgpt-conversation-page`,
            d.expectedIdentity?.accountId ?? l,
            i,
            h,
          ],
          staleTime: 0,
          retry: (e, t) => e < 1 && t.name !== `AbortError` && !D(t),
          queryFn: ({ signal: t }) =>
            r
              .safeGet(`/conversations/{conversation_id}/messages`, {
                ...d,
                parameters: {
                  path: { conversation_id: i },
                  query: {
                    before: h,
                    num_turns: o.numTurns,
                    include_has_versions: !0,
                  },
                },
                additionalHeaders: { ...y(e, i), ...d.additionalHeaders },
                signal: t,
              })
              .finally(() => {
                (t.throwIfAborted(), d.assertRequestCurrent());
              }),
        });
        return (
          d.assertRequestCurrent(),
          t(e, m, {
            conversationId: i,
            messageCount: n.messages.length,
            hasMoreMessages: n.page_info.has_previous_page,
          }),
          n
        );
      },
      _ = await g(),
      v = _.page_info.has_previous_page
        ? (_.page_info.start_cursor ?? null)
        : null;
    for (; _.messages.length === 0 && v != null; ) {
      if (!p()) return;
      if (u.has(v))
        throw Error(`Conversation pagination cursor did not advance`);
      h = v;
      let e = await g();
      ((_ = {
        ...e,
        safe_urls: [...(_.safe_urls ?? []), ...(e.safe_urls ?? [])],
        blocked_urls: [...(_.blocked_urls ?? []), ...(e.blocked_urls ?? [])],
      }),
        (v = _.page_info.has_previous_page
          ? (_.page_info.start_cursor ?? null)
          : null));
    }
    if (!p()) return;
    if (v != null && u.has(v))
      throw Error(`Conversation pagination cursor did not advance`);
    (d.assertRequestCurrent(),
      a(() => {
        let t = b(e, n(i), _.messages, c);
        e.set(C, i, {
          ...o,
          cursor: v,
          oldestMessageId: t,
          isLoading: !1,
          hasError: !1,
          hasLoadedOlderPages: !0,
        });
      }),
      e.query.setData(x, i, (e) =>
        e == null
          ? e
          : {
              ...e,
              safe_urls: [
                ...new Set([...(e.safe_urls ?? []), ...(_.safe_urls ?? [])]),
              ],
              blocked_urls: [
                ...new Set([
                  ...(e.blocked_urls ?? []),
                  ...(_.blocked_urls ?? []),
                ]),
              ],
            },
      ));
  } catch (t) {
    if ((t instanceof Error && t.name === `AbortError`) || !p()) return;
    if (D(t))
      try {
        let t = await v(e, i);
        if ((d.assertRequestCurrent(), !p())) return;
        a(() => {
          (e.set(C, i, { ...o, isLoading: !1, hasLoadedOlderPages: !1 }),
            w(e, t, { preserveAsyncStatus: !0 }));
        });
        return;
      } catch (e) {
        if (e instanceof Error && e.name === `AbortError`) return;
      }
    p() && e.set(C, i, { ...o, isLoading: !1, hasError: !0 });
  } finally {
    e.get(C, i) === f && e.set(C, i, { ...f, isLoading: !1 });
  }
}
function D(e) {
  return (
    e instanceof d &&
    e.responseStatus === 400 &&
    e.errorCode === `invalid_cursor`
  );
}
var O;
function k() {
  return (k = e(() => {
    (p(), (O = s()), l(), c(), i(), g(), a(), o(), _(), f(), S());
  }))();
}
export { k as n, E as r, T as t };
//# sourceMappingURL=controller-0b8efd64d483.js.map
