import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BKt as n,
  Bvt as r,
  GJt as i,
  Gvt as a,
  HMt as o,
  IKt as s,
  KJt as c,
  VMt as l,
  ZRt as u,
  _7t as d,
  cfn as f,
  cft as p,
  eln as m,
  f7t as h,
  fYt as g,
  ift as _,
  m7t as v,
  pYt as y,
  qMt as b,
  sfn as x,
  y7t as S,
} from "./app-shared-122c56612a72.js";
import {
  Jqt as C,
  Yqt as w,
  cmn as T,
  hdn as E,
  lmn as D,
  mdn as O,
  pdn as k,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as A,
  t as j,
} from "./chatgpt-image-upload-reminder-dialog-3bb0eac7b2df.js";
function M(e) {
  return (
    e != null &&
    typeof document < `u` &&
    document.querySelector(B) === e &&
    document.querySelector(`.codex-dialog-overlay:not(.${V})`) == null
  );
}
function N(e) {
  let a = (0, L.c)(31),
    { conversationId: o, hasCompetingDialog: s } = e,
    c = v(i),
    u = b(),
    f = d(k, o),
    p = S(_),
    m = n(),
    h = (0, R.useRef)(null),
    g;
  a[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => M(h.current)), (a[0] = g))
    : (g = a[0]);
  let x = (0, R.useSyncExternalStore)(w, g, I),
    C,
    D;
  if (a[1] !== f || a[2] !== o || a[3] !== p || a[4] !== c || a[5] !== u) {
    let e;
    a[8] === p
      ? (e = a[9])
      : ((e = (e) =>
          e.accountId === p.accountId && e.userId === p.userId
            ? e.files.flatMap((t) =>
                typeof t.fileId == `string` && t.result === void 0
                  ? [
                      {
                        accountId: e.accountId,
                        userId: e.userId,
                        batchId: e.batchId,
                        uploadId: t.uploadId,
                        fileId: t.fileId,
                        gizmoId: e.gizmoId,
                      },
                    ]
                  : [],
              )
            : []),
        (a[8] = p),
        (a[9] = e));
    let t = f.flatMap(e);
    D = y;
    let n;
    (a[10] !== o || a[11] !== c || a[12] !== u
      ? ((n = (e) => ({
          queryKey: [
            `chatgpt-image-safety-preview`,
            e.accountId,
            e.userId,
            o,
            e.batchId,
            e.uploadId,
            e.fileId,
            e.gizmoId,
          ],
          queryFn: async (t) => {
            let { signal: n } = t,
              i = c.get(k, o).find((t) => t.batchId === e.batchId),
              a = i?.files.find((t) => t.uploadId === e.uploadId),
              s = c.get(_);
            if (
              n.aborted ||
              a?.fileId !== e.fileId ||
              a.result !== void 0 ||
              i?.accountId !== s.accountId ||
              i.userId !== s.userId
            )
              return null;
            let d =
              i.experimentEnabled ??
              l(u, `67629032`).get(
                `enable_new_sensitive_image_upload_reminder`,
                !1,
              );
            c.set(k, o, (e) =>
              e.map((e) =>
                e.batchId === i.batchId ? { ...e, experimentEnabled: d } : e,
              ),
            );
            let f = null;
            if (d)
              try {
                f = (
                  await r.safePost(`/files/{file_id}/image_safety_preview`, {
                    additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
                    parameters: {
                      path: { file_id: e.fileId },
                      query:
                        i.gizmoId == null ? void 0 : { gizmo_id: i.gizmoId },
                    },
                    signal: n,
                  })
                ).is_sensitive;
              } catch {}
            let p = c.get(_);
            return (
              !n.aborted &&
                p.accountId === i.accountId &&
                p.userId === i.userId &&
                c.set(k, o, (t) =>
                  t
                    .map((t) =>
                      t.batchId === i.batchId
                        ? {
                            ...t,
                            files: t.files.map((t) =>
                              t.uploadId === e.uploadId && t.fileId === e.fileId
                                ? { ...t, result: f }
                                : t,
                            ),
                          }
                        : t,
                    )
                    .filter(E),
                ),
              null
            );
          },
          gcTime: 0,
          retry: !1,
          staleTime: 1 / 0,
        })),
        (a[10] = o),
        (a[11] = c),
        (a[12] = u),
        (a[13] = n))
      : (n = a[13]),
      (C = t.map(n)),
      (a[1] = f),
      (a[2] = o),
      (a[3] = p),
      (a[4] = c),
      (a[5] = u),
      (a[6] = C),
      (a[7] = D));
  } else ((C = a[6]), (D = a[7]));
  let O;
  (a[14] === C
    ? (O = a[15])
    : ((O = { queries: C, combine: F }), (a[14] = C), (a[15] = O)),
    D(O));
  let A;
  if (a[16] !== f || a[17] !== p) {
    let e;
    (a[19] === p
      ? (e = a[20])
      : ((e = (e) =>
          e.accountId === p.accountId &&
          e.userId === p.userId &&
          !e.acknowledged &&
          e.files.some(P)),
        (a[19] = p),
        (a[20] = e)),
      (A = f.find(e)),
      (a[16] = f),
      (a[17] = p),
      (a[18] = A));
  } else A = a[18];
  let N = A;
  if (N == null) return null;
  let B;
  a[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, z.jsx)(`span`, {
        ref: h,
        hidden: !0,
        "data-chatgpt-sensitive-image-reminder-candidate": !0,
      })),
      (a[21] = B))
    : (B = a[21]);
  let H;
  a[22] !== x ||
  a[23] !== o ||
  a[24] !== s ||
  a[25] !== m ||
  a[26] !== c ||
  a[27] !== N
    ? ((H =
        x && !s && !m
          ? (0, z.jsx)(
              j,
              {
                overlayClassName: V,
                onShown: () => {
                  t(c, T, { entrySurface: `chat_composer` });
                },
                onAcknowledge: () => {
                  let e = c.get(_);
                  c.set(k, o, (t) =>
                    t
                      .map((t) =>
                        t.batchId === N.batchId &&
                        t.accountId === e.accountId &&
                        t.userId === e.userId
                          ? { ...t, acknowledged: !0 }
                          : t,
                      )
                      .filter(E),
                  );
                },
              },
              N.batchId,
            )
          : null),
      (a[22] = x),
      (a[23] = o),
      (a[24] = s),
      (a[25] = m),
      (a[26] = c),
      (a[27] = N),
      (a[28] = H))
    : (H = a[28]);
  let U;
  return (
    a[29] === H
      ? (U = a[30])
      : ((U = (0, z.jsxs)(z.Fragment, { children: [B, H] })),
        (a[29] = H),
        (a[30] = U)),
    U
  );
}
function P(e) {
  return e.result === !0;
}
function F() {
  return null;
}
function I() {
  return !1;
}
var L, R, z, B, V;
function H() {
  return (H = e(() => {
    ((L = x()),
      D(),
      g(),
      h(),
      (R = f()),
      C(),
      s(),
      u(),
      c(),
      o(),
      A(),
      a(),
      p(),
      O(),
      (z = m()),
      (B = `[data-chatgpt-sensitive-image-reminder-candidate]`),
      (V = `chatgpt-sensitive-image-reminder-overlay`));
  }))();
}
H();
export { N as ChatGptSensitiveImageReminder };
//# sourceMappingURL=sensitive-image-reminder-1cc4c13a7797.js.map
