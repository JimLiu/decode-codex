const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./create-1df111c7714a.js",
      "./create-c3b95c196036.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./collaboration-schemas-7880e8ddc7f2.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ht as t,
  $un as n,
  BPt as r,
  Cz as i,
  Qun as a,
  Sz as o,
  UPt as s,
  YPt as c,
  Zht as l,
  ajt as u,
  cjt as d,
  iFt as ee,
  iz as f,
  jjt as p,
  kjt as te,
  lA as ne,
  lkt as re,
  mkt as m,
  rFt as h,
  rz as g,
  sA as _,
  zPt as v,
} from "./app-shared-122c56612a72.js";
import {
  A5t as ie,
  Ben as y,
  D5t as b,
  FZ as ae,
  GE as oe,
  GQ as se,
  JQ as ce,
  KE as x,
  MZ as S,
  NZ as C,
  PZ as w,
  Ren as T,
  Ven as E,
  W5t as le,
  Yen as ue,
  kZ as D,
  qQ as O,
  zZ as k,
} from "./app-initial-69cd8dbddec5.js";
import { n as de, t as A } from "./state-6d618be1b45d.js";
import {
  a as fe,
  n as pe,
  o as me,
  r as j,
  t as M,
} from "./creation-intents-901d8cfbddb1.js";
import { n as N, t as he } from "./initial-update-c08435671afa.js";
function P(e, n, o, s, l, d, p, m) {
  let h = e.get(re);
  if (
    h == null ||
    (p != null && (p.accountId !== n || p.userId !== h || p.documentType !== o))
  )
    throw Error(`native_page_creation_account_changed`);
  if (p != null) {
    let t = e
      .get(E, n)
      .find((e) => e.localPageId === p.localPageId && e.native?.userId === h);
    if (t != null)
      return { pageId: t.localPageId, completion: Promise.resolve(void 0) };
  }
  if (p == null && !e.get(f, o)) throw Error(`native_page_creation_disabled`);
  p ?? se(e, s);
  let g =
      m ??
      (p == null && (o === `granola_workbook` || o === `granola_presentation`)
        ? w(
            ne(e),
            performance.now(),
            o === `granola_workbook` ? `sheet` : `slide`,
          )
        : void 0),
    _ = p?.initialUpdate ?? he(o),
    v = typeof _ == `string` ? _ : _.update,
    b = ue(e, n);
  p ?? e.set(y, !0);
  let x = p?.localPageId ?? `local-page-${crypto.randomUUID()}`,
    C = s == null ? void 0 : (e.get(ie, s) ?? e.get(le, s)),
    T = s == null ? `personal` : C?.drive_scope,
    D = p?.createdAt ?? new Date().toISOString(),
    O = p,
    k = p != null,
    A = !1,
    j = Promise.resolve(),
    N = !1,
    P = p == null ? [] : oe(p),
    F = [],
    I = P.map(({ id: e }) => e),
    L,
    R = (p?.projectIds?.length ?? 0) > 0,
    z = !R && p != null && p.progress?.outcome !== `rejected`,
    B = !R && (p?.progress?.retryable ?? !0),
    V,
    H = R ? void 0 : p?.progress?.serverPageId,
    U,
    W,
    G = () => {
      (W?.(), b.stop());
    },
    K = () => {
      (g?.cancel(),
        U?.close(),
        (N = !1),
        e.set(E, n, (e) =>
          e.filter((e) => e.localPageId !== x || e.serverPageId != null),
        ),
        ae(e, n, x),
        G());
    };
  b.signal.addEventListener(`abort`, K, { once: !0 });
  let q = () => {
      if (b.signal.aborted) return;
      let t = e.get(r);
      U = e.get(c).danger(t.formatMessage(i[o][z ? `syncFailed` : `failed`]), {
        id: x,
        errorAnalytics: { toastId: `nativePage.draftFailed` },
        primaryAction: B
          ? {
              label: t.formatMessage({
                id: `pages.native.retry`,
                defaultMessage: `Retry`,
                description: `Retry native document synchronization`,
              }),
              onClick: async () => {
                await $().catch(() => void 0);
              },
            }
          : void 0,
      });
    },
    J = (e) => {
      let t = O;
      return t == null || !k || A
        ? Promise.resolve()
        : ((j = j
            .catch(() => void 0)
            .then(async () => {
              if ((await L?.(), F.length === 0 && Object.keys(e).length === 0))
                return;
              let n = [...F];
              await me(t, { ...e, updateRecords: n });
              for (let e of n) {
                let t = F.indexOf(e);
                t !== -1 && F.splice(t, 1);
              }
            })),
          j);
    },
    Y = () => {
      N || ((N = !0), (z = !0), q());
    },
    ge = (e) => {
      if (A || b.signal.aborted) return;
      let n = { id: crypto.randomUUID(), update: t(e), dependencies: I };
      return (P.push(n), (I = [n.id]), F.push(n), J({}).catch(Y), n.id);
    },
    _e = (t) => {
      if (A || b.signal.aborted || O == null) return;
      let r = O,
        i = new Set(t);
      for (let e of P) e.dependencies.some((e) => i.has(e)) && i.add(e.id);
      for (let e = P.length - 1; e >= 0; --e) i.has(P[e].id) && P.splice(e, 1);
      for (let e = F.length - 1; e >= 0; --e) i.has(F[e].id) && F.splice(e, 1);
      I = P.map(({ id: e }) => e);
      let a = L,
        o = !1;
      ((L = async () => {
        o ||= (await a?.(), await M(r, `reset-updates`, [...i]), !0);
      }),
        (j = j.catch(() => void 0).then(() => L?.())),
        j.catch(Y),
        e.set(E, n, (e) =>
          e.map((e) =>
            e.localPageId === x && e.native != null
              ? {
                  ...e,
                  native: {
                    ...e.native,
                    draftUpdates: P.map(({ update: e }) => e),
                    draftUpdateIds: P.map(({ id: e }) => e),
                  },
                }
              : e,
          ),
        ));
    },
    X = () => {
      A ||
        b.signal.aborted ||
        ((A = !0),
        U?.close(),
        j
          .catch(() => void 0)
          .then(async () => {
            (await L?.(),
              O != null &&
                (await M(
                  O,
                  `ack-updates`,
                  P.map(({ id: e }) => e),
                )),
              e.set(E, n, (e) =>
                e.map((e) =>
                  e.localPageId === x && e.native != null
                    ? {
                        ...e,
                        native: {
                          ...e.native,
                          draftUpdates: void 0,
                          draftUpdateIds: void 0,
                        },
                      }
                    : e,
                ),
              ),
              G());
          })
          .catch(() => {
            A = !1;
          }));
    },
    ve = async () => {
      if (!(z || H != null || Q != null)) {
        if (O != null && !(await pe(O))) {
          b.signal.aborted ||
            e.get(c).danger(
              e.get(r).formatMessage({
                id: `pages.native.discardFailed`,
                defaultMessage: `Could not discard draft`,
                description: `Error when removing a native document draft from local storage`,
              }),
              {
                id: x,
                errorAnalytics: { toastId: `pages.native.discardFailed` },
              },
            );
          return;
        }
        b.signal.aborted || ((A = !0), K(), ee(e, `/space`));
      }
    },
    Z = {
      key: x,
      requestBody:
        p == null
          ? void 0
          : {
              document_type: p.documentType,
              title: ``,
              initial_update: p.initialUpdate,
              client_manifest:
                p.clientManifest == null
                  ? p.clientManifest
                  : Object.fromEntries(
                      Object.entries(p.clientManifest).map(([e, t]) => [
                        e,
                        {
                          readableSchemas: [...t.readableSchemas],
                          writableSchemas: [...t.writableSchemas],
                        },
                      ]),
                    ),
              artifact_schema_version: p.artifactSchemaVersion,
              parent_page_id: p.parentPageId,
              destination: p.destination,
              idempotency_key: p.localPageId,
            },
      beforeSubmit: async (e) => {
        ((k ||=
          ((O = {
            accountId: n,
            userId: h,
            localPageId: x,
            documentType: o,
            initialUpdate: v,
            clientManifest: e.client_manifest,
            artifactSchemaVersion: e.artifact_schema_version ?? void 0,
            parentPageId: e.parent_page_id ?? void 0,
            destination: e.destination ?? void 0,
            createdAt: D,
          }),
          await fe(O),
          !0)),
          (j = j.catch(() => void 0)),
          await J({ outcome: `unconfirmed` }));
      },
    },
    Q = null,
    $ = ({ notifyOnError: t = !0 } = {}) =>
      Q ??
      (!B && H == null
        ? Promise.reject(V ?? Error(`native_page_creation_rejected`))
        : (b.signal.throwIfAborted(),
          p ?? e.set(y, !0),
          U?.close(),
          e.set(E, n, (e) =>
            e.map((e) =>
              e.localPageId === x && e.serverPageId == null
                ? { ...e, status: `creating` }
                : e,
            ),
          ),
          (Q = a(
            async () => {
              let { createNativePage: e } = await import(
                `./create-1df111c7714a.js`
              );
              return { createNativePage: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
            import.meta.url,
          )
            .then(async ({ createNativePage: t }) => {
              for (let r = 0; r < 2; r += 1) {
                b.signal.throwIfAborted();
                let i =
                  H == null
                    ? await t(e, {
                        accountId: n,
                        title: ``,
                        documentType: o,
                        parentPageId:
                          s == null ? void 0 : await S(e, s, b.signal),
                        initialUpdate: _,
                        attempt: Z,
                      })
                    : await u.safeGet(`/pages/{page_id}`, {
                        parameters: {
                          path: { page_id: H },
                          query: { include_content: !1 },
                        },
                        signal: b.signal,
                      });
                if ((b.signal.throwIfAborted(), i === `outcome_unknown`)) {
                  if (((z = !0), r === 0)) {
                    await new Promise((e) => setTimeout(e, 300));
                    continue;
                  }
                  throw Error(`native_page_creation_outcome_unknown`);
                }
                return (
                  (H = i.metadata.page_id),
                  g?.created(),
                  (z = !0),
                  await J({ serverPageId: H }),
                  b.signal.throwIfAborted(),
                  U?.close(),
                  e.set(E, n, (e) =>
                    e.map((e) =>
                      e.localPageId === x
                        ? {
                            ...e,
                            serverPageId: i.metadata.page_id,
                            status: `created`,
                            unlistedMetadata: i.metadata,
                          }
                        : e,
                    ),
                  ),
                  d?.(i),
                  i
                );
              }
              throw Error(`native_page_creation_outcome_unknown`);
            })
            .catch(async (r) => {
              throw (
                b.signal.aborted ||
                  ((B =
                    r instanceof te && r.retryable != null
                      ? r.retryable
                      : z || !ce(r)),
                  !B && r instanceof Error && (V = r),
                  B || g?.fail(),
                  e.set(E, n, (e) =>
                    e.map((e) =>
                      e.localPageId === x && e.serverPageId == null
                        ? {
                            ...e,
                            status: `error`,
                            native: {
                              ...e.native,
                              initialUpdate: v,
                              userId: h,
                              outcomeUnknown: z,
                              retryable: B,
                            },
                          }
                        : e,
                    ),
                  ),
                  (j = j.catch(() => void 0)),
                  await J({
                    outcome: z ? `unconfirmed` : `rejected`,
                    retryable: B,
                  }).catch(() => void 0),
                  t && q()),
                (Q = null),
                r
              );
            })
            .finally(() => {
              p ?? e.set(y, !1);
            })),
          Q));
  return (
    e.set(E, n, (e) => [
      {
        localPageId: x,
        metrics: g,
        parentLink: l,
        native: {
          initialUpdate: v,
          userId: h,
          outcomeUnknown: z,
          retryable: B,
          draftUpdates: P.map(({ update: e }) => e),
          draftUpdateIds: P.map(({ id: e }) => e),
          onUpdate: ge,
          onUpdatesRejected: _e,
          onSaved: X,
          discard: ve,
        },
        metadata: {
          access: {
            can_delete: !1,
            can_read: !0,
            can_share: !1,
            can_write: !0,
          },
          created_at: D,
          creator_account_user_id: ``,
          current_sequence: 0,
          deleted_at: null,
          document_type: o,
          drive_space_id: s == null ? null : C?.drive_space_id,
          drive_scope: p != null && p.destination == null ? C?.drive_scope : T,
          owner_workspace_id: null,
          page_id: x,
          parent: s == null ? null : { page_id: s, title: C?.title ?? `` },
          position: Date.parse(D) * 1024,
          projection_through_sequence: 0,
          title: ``,
          updated_at: D,
        },
        retry: $,
        serverPageId: null,
        status:
          p?.progress?.outcome === `rejected` || !B ? `error` : `creating`,
      },
      ...e,
    ]),
    (W = e.watch(({ get: e }) => {
      e(e(de, { pageId: x, documentType: o }))?.status.saved && X();
    })),
    {
      pageId: x,
      completion:
        p?.progress?.outcome === `rejected` || (!B && H == null)
          ? Promise.resolve(void 0)
          : $({ notifyOnError: p == null }),
    }
  );
}
function F() {
  return (F = e(() => {
    (x(),
      _(),
      h(),
      m(),
      s(),
      v(),
      D(),
      T(),
      g(),
      b(),
      k(),
      l(),
      d(),
      p(),
      O(),
      C(),
      j(),
      o(),
      N(),
      A(),
      n());
  }))();
}
export { P as n, F as t };
//# sourceMappingURL=draft-34f8b6ff1c4d.js.map
