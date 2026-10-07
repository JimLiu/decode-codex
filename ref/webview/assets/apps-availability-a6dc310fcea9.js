import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  Din as n,
  GJt as r,
  KJt as i,
  KNt as a,
  Oin as o,
  QJt as s,
  QMt as c,
  Rin as l,
  UJt as u,
  UPt as d,
  WJt as f,
  Xft as p,
  YPt as m,
  ZJt as h,
  ZMt as g,
  _Tt as _,
  _Yt as v,
  cTt as y,
  cdn as b,
  dTt as x,
  f7t as S,
  gYt as C,
  jOt as w,
  kOt as T,
  ldn as E,
  m7t as D,
  sTt as O,
  sfn as k,
  y7t as A,
  yTt as j,
} from "./app-shared-122c56612a72.js";
import { Jjn as M, eMn as N } from "./app-initial-69cd8dbddec5.js";
import {
  a as P,
  n as F,
} from "./new-chat-page-suggestions-eligibility-579c9bb94ff3.js";
function I(e) {
  let t = (0, R.c)(36),
    n = e?.hostId ?? `local`,
    i = D(r),
    a = A(p),
    o = v(),
    c = w(),
    d = l(),
    f;
  t[0] !== a || t[1] !== n || t[2] !== i
    ? ((f = M(n, g(i, `403472035`), void 0)),
      (t[0] = a),
      (t[1] = n),
      (t[2] = i),
      (t[3] = f))
    : (f = t[3]);
  let h = f,
    b;
  t[4] !== h || t[5] !== n || t[6] !== c
    ? ((b = async () => {
        await Promise.all([
          c(F(n)),
          c(h),
          c([...O, n]),
          c([...y, n]),
          c(x),
          c([`user-saved-config`]),
        ]);
      }),
      (t[4] = h),
      (t[5] = n),
      (t[6] = c),
      (t[7] = b))
    : (b = t[7]);
  let S = b,
    C;
  t[8] !== n || t[9] !== o || t[10] !== i
    ? ((C = async (e) => {
        let { appId: t, enabled: r } = e,
          a = await _(i, o, n);
        if (
          (
            await u(i, n).sendRequest(`config/batchWrite`, {
              edits: L({ appId: t, enabled: r }),
              filePath: a?.filePath ?? null,
              expectedVersion: a?.expectedVersion ?? null,
              reloadUserConfig: !0,
            })
          ).status === `okOverridden`
        )
          throw Error(`App setting is overridden by project configuration`);
      }),
      (t[8] = n),
      (t[9] = o),
      (t[10] = i),
      (t[11] = C))
    : (C = t[11]);
  let T;
  t[12] !== h || t[13] !== o
    ? ((T = async (e) => {
        let { appId: t, enabled: n } = e;
        await o.cancelQueries({ queryKey: h });
        let r = o.getQueryData(h);
        return (
          r &&
            o.setQueryData(
              h,
              r.map((e) =>
                e.id !== t || e.isEnabled === n ? e : { ...e, isEnabled: n },
              ),
            ),
          { previousApps: r }
        );
      }),
      (t[12] = h),
      (t[13] = o),
      (t[14] = T))
    : (T = t[14]);
  let k;
  t[15] !== h || t[16] !== d || t[17] !== c || t[18] !== o || t[19] !== i
    ? ((k = async (e, t, n) => {
        let { appId: r, appName: a, enabled: s } = t;
        if (
          s &&
          n?.previousApps?.find((e) => e.id === r)?.isEnabled === !1 &&
          (await c(h),
          o.getQueryData(h)?.find((e) => e.id === r)?.isEnabled === !1)
        )
          throw Error(`App remains disabled after updating its configuration`);
        let l = a ?? o.getQueryData(h)?.find((e) => e.id === r)?.name ?? r;
        i.get(m).success(
          d.formatMessage(s ? B.enableSuccess : B.disableSuccess, {
            appName: l,
          }),
        );
      }),
      (t[15] = h),
      (t[16] = d),
      (t[17] = c),
      (t[18] = o),
      (t[19] = i),
      (t[20] = k))
    : (k = t[20]);
  let j;
  t[21] !== h || t[22] !== d || t[23] !== o || t[24] !== i
    ? ((j = (e, t, n) => {
        (E.error(`Failed to update app enablement`, {
          safe: {},
          sensitive: { error: e },
        }),
          i.get(m).danger(d.formatMessage(B.updateError), {
            errorAnalytics: {
              toastId: `appsAvailability.onError.updateError`,
            },
          }),
          n?.previousApps && o.setQueryData(h, n.previousApps));
      }),
      (t[21] = h),
      (t[22] = d),
      (t[23] = o),
      (t[24] = i),
      (t[25] = j))
    : (j = t[25]);
  let N;
  t[26] !== S || t[27] !== C || t[28] !== T || t[29] !== k || t[30] !== j
    ? ((N = {
        mutationFn: C,
        onMutate: T,
        onSuccess: k,
        onError: j,
        onSettled: S,
      }),
      (t[26] = S),
      (t[27] = C),
      (t[28] = T),
      (t[29] = k),
      (t[30] = j),
      (t[31] = N))
    : (N = t[31]);
  let P = s(N),
    I = P.isPending ? (P.variables?.appId ?? null) : null,
    z;
  return (
    t[32] !== P.isPending || t[33] !== P.mutateAsync || t[34] !== I
      ? ((z = {
          setAppEnabled: P.mutateAsync,
          isUpdating: P.isPending,
          updatingAppId: I,
        }),
        (t[32] = P.isPending),
        (t[33] = P.mutateAsync),
        (t[34] = I),
        (t[35] = z))
      : (z = t[35]),
    z
  );
}
function L({ appId: e, enabled: t }) {
  return [{ keyPath: `${z}.${e}.enabled`, value: t, mergeStrategy: `upsert` }];
}
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = k()),
      h(),
      C(),
      S(),
      o(),
      P(),
      f(),
      N(),
      t(),
      d(),
      j(),
      T(),
      i(),
      a(),
      c(),
      b(),
      (z = `apps`),
      (B = n({
        enableSuccess: {
          id: `apps.enable.success`,
          defaultMessage: `{appName} app enabled`,
          description: `Toast shown after successfully enabling an app`,
        },
        disableSuccess: {
          id: `apps.disable.success`,
          defaultMessage: `{appName} app disabled`,
          description: `Toast shown after successfully disabling an app`,
        },
        updateError: {
          id: `apps.update.error`,
          defaultMessage: `Failed to update app`,
          description: `Toast shown when enabling or disabling an app fails`,
        },
      })));
  }))();
}
export { I as n, V as t };
//# sourceMappingURL=apps-availability-a6dc310fcea9.js.map
