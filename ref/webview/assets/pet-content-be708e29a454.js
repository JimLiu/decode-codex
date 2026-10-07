import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  H7t as o,
  IKt as s,
  KJt as c,
  Lun as l,
  PE as u,
  R7t as d,
  UPt as f,
  Wjt as p,
  ZRt as m,
  Zft as h,
  a_t as g,
  c_t as _,
  cfn as v,
  cft as y,
  eln as b,
  f7t as x,
  hvt as S,
  j7t as C,
  l_t as w,
  lkt as T,
  mkt as E,
  mvt as D,
  o9t as O,
  oft as k,
  sfn as ee,
  u9t as A,
  y7t as j,
  zDt as M,
} from "./app-shared-122c56612a72.js";
import {
  $4 as N,
  G4 as P,
  J4 as F,
  P4 as I,
  Q4 as L,
  R4 as R,
  e3 as z,
  l3 as B,
  ran as V,
} from "./app-initial-69cd8dbddec5.js";
function H(e) {
  let t = e?.replace(/^uploaded:(?=pet_)/u, ``);
  return t != null && (t.startsWith(`pet_`) || P.some((e) => e.id === t))
    ? t
    : `default`;
}
function U(e) {
  return (
    !!e.spritesheet_url &&
    e.spritesheet_url_expires_at != null &&
    Number.isFinite(Date.parse(e.spritesheet_url_expires_at))
  );
}
var W, G, K;
function q() {
  return (q = e(() => {
    (x(),
      E(),
      F(),
      R(),
      a(),
      y(),
      m(),
      c(),
      (W = C(r, ({ get: e }) => {
        let t = e(h);
        return { ...I(t, e(T)), enabled: !0 };
      })),
      (G = o(
        r,
        () => Date.now(),
        ({ set: e }) => {
          let t = setInterval(() => e(Date.now()), 6e4);
          return () => clearInterval(t);
        },
      )),
      (K = d(r, ({ get: e }) => {
        let t = e(W).data;
        return t != null && e(G) - t.receivedAt >= 48e4;
      })));
  }))();
}
function J(e) {
  "use forget";
  return (j(X), null);
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (ee(),
      z(),
      O(),
      (Y = t(l(), 1)),
      x(),
      v(),
      E(),
      n(),
      y(),
      V(),
      u(),
      s(),
      f(),
      D(),
      g(),
      m(),
      c(),
      q(),
      i(),
      N(),
      F(),
      b(),
      (X = d(r, ({ get: e }) => {
        let t = e(S);
        return t.isLoading
          ? !0
          : t.isCapable
            ? e(_).isPending || e(w) != null
            : !1;
      })),
      (Z = C(r, ({ get: e, scope: t }) => ({
        ...t.query.getOptions(k),
        enabled: e(M).status === `allowed` && e(h) != null,
        refetchInterval: p.ONE_MINUTE,
        refetchOnMount: !0,
      }))),
      (Q = d(
        r,
        ({ get: e }) => {
          if (e(M).status !== `allowed` || e(h) == null) return null;
          let t = H(e(Z).data?.accessoryId),
            n = P.find((e) => e.id === t);
          if (n != null) return { assetRef: n.assetRef };
          if (!t.startsWith(`pet_`)) return null;
          let r = e(W).data?.pets.find((e) => e.id === t);
          return r?.spritesheet_url == null || !U(r) || e(K)
            ? null
            : { petId: r.id, spritesheetUrl: r.spritesheet_url };
        },
        { isEqual: Y.default },
      )),
      C(r, ({ get: e, scope: t }) => {
        let n = e(h),
          r = e(T),
          i = H(e(Z).data?.accessoryId),
          a = e(Q),
          o = t.query.snapshot(W);
        return {
          queryKey: [`chatgpt-work-pet`, n, r, i, a],
          placeholderData: (e, t) =>
            a != null &&
            t?.queryKey[1] === n &&
            t.queryKey[2] === r &&
            t.queryKey[3] === i
              ? e
              : void 0,
          queryFn:
            n == null || e(M).status !== `allowed`
              ? A
              : async ({ signal: e }) => {
                  if (a == null) {
                    if (i.startsWith(`pet_`)) {
                      let t = o.getData();
                      (t != null && !t.pets.some((e) => e.id === i)
                        ? await o.invalidate()
                        : await o.fetch(),
                        e.throwIfAborted());
                    }
                    return null;
                  }
                  let t = new Image();
                  if (
                    ((t.src = a.spritesheetUrl ?? L[a.assetRef]),
                    await t.decode(),
                    a.assetRef != null)
                  )
                    return a;
                  let n = B(t.naturalWidth, t.naturalHeight);
                  return n == null ? null : { ...a, spriteRowCount: n.rows };
                },
          refetchInterval: (e) =>
            i.startsWith(`pet_`) && e.state.data == null ? p.ONE_MINUTE : !1,
          refetchOnMount: !0,
          retry: 1,
          staleTime: a == null ? p.ONE_MINUTE : 1 / 0,
        };
      }));
  }))();
}
$();
export { J as WorkModePetContent };
//# sourceMappingURL=pet-content-be708e29a454.js.map
