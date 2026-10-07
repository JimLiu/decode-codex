import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ht as t,
  $k as n,
  BPt as r,
  KNt as i,
  Qht as a,
  Zht as o,
  cdn as s,
  cjt as c,
  eA as l,
  pz as u,
  rz as d,
  vYt as f,
  zPt as p,
} from "./app-shared-122c56612a72.js";
import {
  D5t as m,
  H5t as h,
  Jen as g,
  Xr as _,
  Yen as v,
  Yr as y,
  ZGn as b,
  bbn as x,
  g9t as S,
  j9t as C,
  k9t as w,
  yKn as T,
} from "./app-initial-69cd8dbddec5.js";
import { a as E } from "./api-7f99260b4d9e.js";
import {
  a as D,
  i as O,
  n as k,
  o as A,
  r as j,
  s as M,
  t as N,
} from "./state-6d618be1b45d.js";
function P(e, i, o, s, c) {
  if (o === `granola_whiteboard`) throw Error(`native_artifact_unavailable`);
  let l = i.accountId,
    d = new AbortController(),
    f = `threadId` in i ? i : void 0,
    p = s,
    m = c,
    _ = v(e, l);
  AbortSignal.any([d.signal, _.signal]);
  let x,
    S,
    C = 0,
    T,
    E = () => {
      if (
        d.signal.aborted ||
        _.signal.aborted ||
        !e.get(u) ||
        e.get(g) !== l ||
        (f != null && S != null && S !== f.threadId)
      )
        throw Error(
          e.get(r).formatMessage({
            id: `codex.page.artifactSession.contextChanged`,
            defaultMessage: `Keep the selected document open in this task`,
            description: `Error when a Page artifact operation no longer belongs to the open document and task`,
          }),
        );
      (f == null && `validateCurrent` in i && i.validateCurrent(S), p?.());
    },
    O = () =>
      e.watch(({ get: e }) => {
        e(e(k, { pageId: e(h, i.pageId), documentType: o }));
      }),
    A = f == null ? void 0 : O(),
    N = () => {
      E();
      let t = e.get(e.get(k, { pageId: e.get(h, i.pageId), documentType: o }));
      if (t == null) throw Error(`native_artifact_unavailable`);
      return t;
    },
    P = () => {
      let e = N().status;
      return e.phase === `ready` && e.scope === `write` && !e.documentRevoked;
    },
    F = async () => {
      if (S == null) throw Error(`native_artifact_unavailable`);
      let n = ++C;
      T = void 0;
      let a = f,
        o = m?.(),
        s = () => {
          if (f !== a) throw Error(`native_artifact_unavailable`);
          o?.();
        },
        c = await N().captureArtifactState(d.signal, f == null);
      if ((E(), s(), n !== C))
        throw Error(`native_artifact_snapshot_superseded`);
      let l = crypto.randomUUID(),
        u = N().status.viewer;
      return (
        (T = {
          id: l,
          snapshot: c,
          assertTaskCurrent: s,
          noteAuthor:
            u == null
              ? void 0
              : {
                  userId: u.accountUserId,
                  displayName: e.get(r).formatMessage(
                    {
                      id: `codex.page.canvas.agentNoteAuthor`,
                      defaultMessage: `{name}'s ChatGPT`,
                      description: `Attribution on a Canvas note created by the named person's ChatGPT`,
                    },
                    { name: u.displayName },
                  ),
                  kind: `agent`,
                },
        }),
        {
          snapshotId: l,
          stateVersion: c.canonicalSequence,
          artifactSchemaVersion: c.artifactSchemaVersion,
          crdtStateBase64: t(c.updateV1),
          crdtFormat: `v1`,
          title: N().status.title ?? i.title,
        }
      );
    },
    L = async (e) => {
      let t = T;
      if (((T = void 0), t == null || t.id !== e.snapshotId))
        return { status: `rejected`, message: `native_artifact_snapshot_used` };
      let n, r;
      try {
        (t.assertTaskCurrent?.(), (n = N()), (r = b(a(e.crdtUpdateBase64))));
      } catch {
        return { status: `rejected`, message: `native_artifact_unavailable` };
      }
      let i = await n.applyArtifactUpdate(
        t.snapshot,
        r,
        d.signal,
        () => {
          (E(), t.assertTaskCurrent?.());
        },
        f == null,
        e.clientManifest,
        e.waitForPersistence,
      );
      return i.status === `accepted`
        ? { status: `accepted` }
        : i.status === `committed`
          ? { status: `committed`, stateVersion: i.throughSequence }
          : i.status === `unknown`
            ? { status: `unknown` }
            : { status: `rejected`, message: i.errorCode };
    },
    R = (e) => {
      let t = N();
      if (T == null || T.id !== e || t.status.documentRevoked)
        throw Error(`native_artifact_image_unavailable`);
      T.assertTaskCurrent?.();
    },
    z = async (e) => {
      R(e.snapshotId);
      let n = T;
      if (
        n == null ||
        ((n.imageUris ??= j(o, n.snapshot.updateV1)),
        !(await n.imageUris).has(e.uri))
      )
        throw Error(`native_artifact_image_unavailable`);
      let r = await D(e.uri, {
        pageId: i.pageId,
        signal: d.signal,
        assertCurrent: () => R(e.snapshotId),
      });
      return { contentType: r.contentType, dataBase64: t(r.data) };
    },
    B = async (t) => {
      if (
        (R(t.snapshotId),
        !t.contentType.startsWith(`image/`) || t.dataBase64.length > 89478488)
      )
        throw Error(`native_artifact_image_invalid`);
      let n = a(t.dataBase64);
      if (n.byteLength === 0 || n.byteLength > 67108864)
        throw Error(`native_artifact_image_invalid`);
      let r = await M({
        scope: e,
        accountId: l,
        pageId: i.pageId,
        signal: d.signal,
        canWrite: () => (R(t.snapshotId), P()),
        file: new File([new Uint8Array(n)], t.fileName ?? `image`, {
          type: t.contentType,
        }),
        onStage: () => {},
      });
      return (R(t.snapshotId), { uri: w(r) });
    },
    V = () => {
      if ((E(), x == null)) {
        let e = n.artifactSessions;
        if (e == null) throw Error(`native_artifact_unavailable`);
        x = Promise.resolve(
          e.bindExternalDocument(
            {
              documentId: i.pageId,
              artifactRef: f?.artifactRef,
              kind: I[o],
              title: i.title,
              targetUri: y(l, i.pageId),
            },
            F,
            L,
            void 0,
            void 0,
            o === `granola_whiteboard` ? void 0 : z,
            o === `granola_whiteboard` ? void 0 : B,
          ),
        ).then(
          (e) => (
            e.status === `unsupported` && ((x = void 0), e[Symbol.dispose]()),
            e
          ),
          (e) => {
            throw ((x = void 0), e);
          },
        );
      }
      return x;
    };
  return {
    prepare: async () => {
      let e = await V();
      if ((E(), e.status === `unsupported`)) return null;
      if (!(await N().flushEdits(d.signal, f == null)))
        throw Error(`native_artifact_unavailable`);
      return (
        E(),
        {
          artifactRef: e.artifactRef,
          canUploadVisualization: e.canUploadVisualization,
          canUploadImage: e.canUploadImage,
          canvasSkillPath: void 0,
        }
      );
    },
    activate: async (e) => {
      if ((E(), S != null && S !== e))
        throw Error(`native_artifact_unavailable`);
      let t = await V();
      (E(),
        t.status !== `unsupported` &&
          ((S = e), E(), await t.binding.activate(e), E()));
    },
    transferToTask: (e, t, n) => {
      if (
        (E(),
        e.accountId !== l ||
          e.pageId !== i.pageId ||
          (f != null && f.threadId !== e.threadId) ||
          (S != null && S !== e.threadId))
      )
        throw Error(`native_artifact_unavailable`);
      ((f = e), (p = t), (m = n), (T = void 0), (A ??= O()));
    },
    moveCursorTo: (e, t) => {
      throw (E(), Error(`canvas_cursor_unavailable`));
    },
    dispose: () => {
      d.signal.aborted ||
        (d.abort(),
        _.stop(),
        A?.(),
        (C += 1),
        (T = void 0),
        x
          ?.then(async (e) => {
            if (e.status === `bound`)
              try {
                await e.binding.unbind();
              } finally {
                e[Symbol.dispose]();
              }
          })
          .catch(() => void 0));
    },
  };
}
function F(e, t, n, r = !1, i) {
  return e === `granola_presentation`
    ? `Read and edit this open presentation using artifact_session.js and artifactSession.run(async ({ presentation }) => { /* inspect or edit the existing presentation */ }, { artifactRef: ${JSON.stringify(t)}, artifactType: "presentation" }). This artifactRef is already bound to the user's presentation and saves through Pages. Use the prebound presentation and preserve slide and element identities. Do not create a separate presentation, session, or file. Use a fresh run callback for every edit. Only report saved changes after a successful committed run; an unknown result requires inspecting the presentation before another edit.`
    : `Edit this open Page using artifact_session.js and artifactSession.run(async ({ workbook }) => { /* inspect or edit the existing workbook */ }, { artifactRef: ${JSON.stringify(t)} }). This artifactRef is already bound to the user's sheet and saves through Pages. Do not create a separate workbook, session, or file. Keep workbook and worksheet identities. Use a fresh run callback for every edit. Only report saved changes after a successful committed run; an unknown result requires inspecting the sheet before another edit.`;
}
var I;
function L() {
  return (L = e(() => {
    (f(),
      T(),
      p(),
      E(),
      S(),
      l(),
      i(),
      x(),
      o(),
      s(),
      c(),
      d(),
      C(),
      A(),
      m(),
      _(),
      O(),
      N(),
      (I = {
        granola_workbook: `spreadsheet`,
        granola_presentation: `presentation`,
        granola_whiteboard: `whiteboard`,
      }));
  }))();
}
export { L as i, P as n, F as r, I as t };
//# sourceMappingURL=artifact-session-binding-e7a8eae909f3.js.map
