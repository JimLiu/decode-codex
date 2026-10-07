import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CTt as t,
  Dqt as n,
  GJt as r,
  Idn as i,
  KJt as a,
  KNt as o,
  Ndn as s,
  R7t as c,
  Rdn as l,
  Tdn as u,
  W7t as d,
  ckt as f,
  f7t as p,
  ikt as m,
  j7t as h,
  m7t as g,
  mkt as _,
  sfn as v,
  udn as y,
  y7t as b,
  yTt as x,
} from "./app-shared-122c56612a72.js";
import {
  Ex as S,
  KAn as C,
  Tx as w,
  qAn as T,
  rPn as E,
  tPn as D,
} from "./app-initial-69cd8dbddec5.js";
async function O(e) {
  if (!e.get(F) || e.get(M)) return;
  let t = e.get(N);
  if (t == null) return;
  let r = e.get(m),
    i = e.get(f),
    a = () => e.get(m) === r && e.get(f) === i && e.get(N) === t,
    o = () => {
      if (!a() || !e.get(F))
        throw Error(`Meetings shortcut is no longer available`);
    };
  e.set(M, !0);
  try {
    let { data: r, isError: i } = await e.get(P).refetch();
    if ((o(), r !== !0 || i))
      throw Error(`Meetings shortcut is no longer available`);
    await D(e, n, t.name, A, {}, { beforeRequest: o });
  } catch {
  } finally {
    e.set(M, !1);
  }
}
var k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (p(),
      y(),
      _(),
      E(),
      x(),
      a(),
      o(),
      S(),
      (k = `chatgpt_meetings_get_snapshot`),
      (A = `chatgpt_meetings_take_notes`),
      (j = l({
        meetingsResponse: l({
          schemaVersion: s(1),
          request: s(`settings.get`),
          error: i().optional(),
          data: l({
            feature_enabled: u(),
            configured_feature_enabled: u(),
            local_recording_disabled: u(),
          }),
        }),
      })),
      (M = d(r, !1)),
      (N = c(r, ({ get: e }) =>
        e(t, n).data?.data.find(
          (t) =>
            (t.pluginId === `chatgpt-meetings@openai-curated-remote` ||
              t.pluginId === `chatgpt-meetings@openai-internal-testing`) &&
            t.tools[k] != null &&
            t.tools[A] != null &&
            e(w, { pluginId: t.pluginId, hostId: `local` }) === !0,
        ),
      )),
      (P = h(r, ({ get: e, scope: t }) => {
        let r = e(m),
          i = e(f),
          a = e(N),
          o = () => {
            if (t.get(m) !== r || t.get(f) !== i || t.get(N) !== a || a == null)
              throw Error(`Meetings shortcut owner changed`);
          };
        return {
          queryKey: [`meetings-shortcut-enabled`, r, i, a?.pluginId, a?.name],
          enabled: a != null && r != null && i != null,
          staleTime: 3e4,
          refetchInterval: 3e4,
          refetchOnWindowFocus: !0,
          retry: !1,
          queryFn: async () => {
            if ((o(), a == null)) return !1;
            let e = await D(
              t,
              n,
              a.name,
              k,
              { request: `settings.get` },
              {
                beforeRequest: o,
                requestOptions: { priority: `background`, timeoutMs: 15e3 },
              },
            );
            o();
            let r = j.safeParse(e._meta);
            if (e.isError || !r.success) return !1;
            let i = r.data.meetingsResponse.data;
            return (
              i.feature_enabled &&
              i.configured_feature_enabled &&
              !i.local_recording_disabled
            );
          },
        };
      })),
      (F = c(r, ({ get: e }) => {
        if (e(N) == null) return !1;
        let { data: t, isError: n } = e(P);
        return t === !0 && !n;
      })));
  }))();
}
function L() {
  let e = (0, R.c)(7),
    t = g(r),
    n = b(F),
    i;
  e[0] === t ? (i = e[1]) : ((i = () => void O(t)), (e[0] = t), (e[1] = i));
  let a;
  e[2] === t ? (a = e[3]) : ((a = () => t.get(F)), (e[2] = t), (e[3] = a));
  let o;
  return (
    e[4] !== n || e[5] !== a
      ? ((o = { enabled: n, isActive: a }), (e[4] = n), (e[5] = a), (e[6] = o))
      : (o = e[6]),
    T(`meetings.takeNotes`, i, o),
    null
  );
}
var R;
function z() {
  return (z = e(() => {
    ((R = v()), p(), C(), a(), I());
  }))();
}
z();
export { L as MeetingsTakeNotesCommand };
//# sourceMappingURL=take-notes-command-41ab67f08285.js.map
