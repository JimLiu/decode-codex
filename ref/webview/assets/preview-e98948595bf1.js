import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Aen as n,
  Ayt as r,
  B7t as i,
  BPt as a,
  D$ as o,
  Een as s,
  Ejt as c,
  FE as l,
  GJt as u,
  Hcn as d,
  IE as f,
  J7t as p,
  KJt as m,
  L7t as h,
  ME as g,
  Nen as _,
  Nin as v,
  Oin as y,
  P$ as b,
  PE as x,
  QT as S,
  Rin as C,
  TE as w,
  UPt as T,
  Ucn as E,
  Uyt as D,
  XT as ee,
  Y9 as O,
  YPt as k,
  ZRt as A,
  _7t as j,
  b7t as M,
  cdn as te,
  cfn as N,
  eln as ne,
  f7t as P,
  g7t as F,
  ikt as re,
  jen as I,
  jjt as L,
  k7t as R,
  kjt as z,
  ldn as ie,
  lkt as ae,
  m7t as oe,
  mkt as se,
  rFt as B,
  sfn as V,
  tFt as ce,
  vtt as le,
  wE as ue,
  wjt as de,
  y7t as H,
  zPt as fe,
} from "./app-shared-122c56612a72.js";
import {
  D0 as pe,
  E0 as U,
  Em as me,
  Fh as he,
  Ih as ge,
  Lat as _e,
  MAn as ve,
  Mat as ye,
  Oat as W,
  Qbt as be,
  Run as xe,
  STn as Se,
  V7t as Ce,
  Vat as G,
  Vun as we,
  Zbt as Te,
  _m as Ee,
  aV as De,
  ch as Oe,
  dst as K,
  fdn as ke,
  gln as Ae,
  hln as je,
  hst as Me,
  iV as q,
  j7t as J,
  jAn as Y,
  kat as X,
  lot as Z,
  mln as Ne,
  oV as Pe,
  oh as Fe,
  p8t as Ie,
  pot as Le,
  r8t as Re,
  v1 as ze,
  vm as Be,
  y1 as Ve,
  yTn as He,
  zat as Ue,
  zun as We,
} from "./app-initial-69cd8dbddec5.js";
import { c as Ge, u as Ke } from "./panel-state-1e9acefa7a03.js";
import { n as qe, r as Je, t as Ye } from "./scope-57fe71b1fe81.js";
import { n as Xe, t as Ze } from "./context-71ebe9fd36ea.js";
import { n as Qe, t as $e } from "./editable-writing-block-ddbe880393a5.js";
import {
  h as et,
  v as tt,
} from "./writing-block-floating-slash-menu-62d5191c628f.js";
import {
  n as nt,
  t as rt,
} from "./chatgpt-writing-block-ai-tools-b8b7da5eeeda.js";
import { i as it, t as at } from "./writing-block-surface-e355e6d61607.js";
import {
  n as ot,
  r as st,
  t as ct,
} from "./library-multiplayer-access-7e10a82924f1.js";
import { n as lt, r as ut } from "./menu-53d05aae99a4.js";
import {
  a as dt,
  c as ft,
  i as pt,
  r as mt,
  t as ht,
} from "./library-artifact-preview-chrome-e179db3a23d9.js";
import { a as gt, t as _t } from "./library-file-download-16ba4737cabb.js";
import { n as vt, r as yt, t as bt } from "./entry-15b8c8d2728b.js";
import { n as xt, t as St } from "./preview-9053c5a8dce8.js";
import { r as Ct, t as wt } from "./library-cloud-file-preview-cf1bfdbd2569.js";
import { i as Tt, n as Et, r as Dt } from "./preview-layout-cb3bcc02ceb2.js";
import { n as Ot, t as kt } from "./actions-menu-c5949a12269d.js";
function At(e) {
  let t = Ft(e);
  if (t == null) return `Untitled.md`;
  let n = Ve(t).replaceAll(/[\\/]/g, `-`).trim();
  return n === `` ? `Untitled.md` : `${It(n)}.md`;
}
function jt(e) {
  return Rt == null
    ? Array.from(e)
    : Array.from(Rt.segment(e), ({ segment: e }) => e);
}
function Mt(e) {
  return e
    .map((e) => {
      switch (e.type) {
        case `text`:
          if (typeof e.text == `string`) return Te(e.text);
          break;
        case `strong`:
        case `em`:
        case `del`:
        case `link`:
        case `image`:
          if (e.tokens != null) return Mt(e.tokens);
          break;
        case `html`:
          return ``;
      }
      return zt.parseInline([e], Bt);
    })
    .join(``);
}
function Nt(e) {
  return (
    e.type === `blockquote` ||
    e.type === `code` ||
    e.type === `heading` ||
    e.type === `list` ||
    e.type === `paragraph`
  );
}
function Pt(e) {
  if (e == null || !Nt(e)) return ``;
  switch (e.type) {
    case `heading`:
    case `paragraph`:
      return Mt(e.tokens);
    case `list`: {
      let t = e.items[0];
      return t == null ? `` : Mt(_.lexInline(t.text));
    }
    case `blockquote`:
      return Pt(e.tokens[0]);
    case `code`:
      return e.text;
  }
}
function Ft(e) {
  for (let t of e.split(/\r\n?|\n/)) {
    if (t.trim() === ``) continue;
    let e = Pt(_.lex(t, { gfm: !0 })[0])
      .replace(/^\[[ xX]\]\s+/, ``)
      .replaceAll(/\s+/g, ` `)
      .replaceAll(/\p{Cc}/gu, ``)
      .trim();
    if (e !== ``) return e;
  }
  return null;
}
function It(e) {
  let t = jt(e);
  if (t.length <= Lt) return e;
  let n = t.slice(0, Lt).join(``);
  if (t[Lt] === ` `) return n;
  let r = n.lastIndexOf(` `);
  return r === -1 ? n : n.slice(0, r);
}
var Lt, Rt, zt, Bt;
function Vt() {
  return (Vt = e(() => {
    (ze(),
      I(),
      be(),
      (Lt = 50),
      (Rt =
        typeof Intl.Segmenter == `function`
          ? new Intl.Segmenter(void 0, { granularity: `grapheme` })
          : null),
      (zt = new n()),
      (Bt = new s()));
  }))();
}
function Ht(e) {
  return e.file == null
    ? !!e.content.trim()
    : e.content !== e.savedContent || e.fileName !== e.file.name;
}
var Ut, Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    (vt(),
      ke(),
      tt(),
      pe(),
      P(),
      se(),
      Y(),
      Se(),
      T(),
      fe(),
      Ne(),
      m(),
      te(),
      L(),
      c(),
      Vt(),
      W(),
      J(),
      Z(),
      q(),
      G(),
      (Ut = h(u, (e) => ({}))),
      (Wt = R(u, ({ id: e, accountId: t, userId: n }, { scope: r }) => ({
        queryKey: [`library-api`, t, n, `note-content`, e],
        staleTime: 0,
        refetchOnMount: !0,
        queryFn: async ({ signal: n }) => {
          let { content_url: i } = await r
              .get(Le, t)
              .safeGet(`/files/library/files/{library_file_id}/content_url`, {
                parameters: { path: { library_file_id: e } },
                signal: n,
              }),
            a = He({ download_url: i });
          return (
            await de.getInstance().fetch(a.downloadUrl, {
              headers:
                a.requestHeaders == null
                  ? void 0
                  : { ...a.requestHeaders, "ChatGPT-Account-ID": t },
              signal: n,
            })
          ).text();
        },
      }))),
      (Gt = i(
        u,
        (e, { scope: t, signal: n, externalSignal: r }) => {
          let {
              initial: i,
              id: o,
              analyticsContext: s,
              directoryId: c,
              accountId: l,
              userId: u,
              originBasePath: d,
            } = e,
            f = { accountId: l, userId: u },
            m = u ?? t.get(ae),
            h = n({
              content: i?.content ?? ``,
              file: i?.file ?? null,
              fileName: i?.file.name ?? `Untitled.md`,
              savedContent: i?.content ?? ``,
              saving: !1,
              failure: null,
              versionNumber: i?.versionNumber,
            }),
            g,
            _,
            v,
            y = !1,
            b = i != null,
            x = 0,
            S = !1,
            C,
            w = n(null),
            T = null,
            E,
            D,
            ee,
            O,
            A,
            j = r(
              () => T,
              ({ set: e }) => (
                (A = e),
                e(T),
                () => {
                  A = void 0;
                }
              ),
            ),
            M = () => t.get(re) === l && (m == null || t.get(ae) === m),
            te = () => {
              (D?.abort(),
                (D = void 0),
                (E = void 0),
                T != null &&
                  ((ee = {
                    kind: et.UPDATE,
                    update: T.editor.encodeFullState(),
                  }),
                  T.destroy().catch((e) => {
                    ie.warning(`Failed to close the multiplayer document`, {
                      safe: {},
                      sensitive: { error: e },
                    });
                  }),
                  (T = null),
                  A?.(null)));
            },
            N = () => {
              if (T != null) return Promise.resolve(T);
              if (E != null) return E;
              if (!M() || m == null)
                return Promise.reject(
                  Error(`The note's account is no longer active.`),
                );
              let e = new AbortController();
              D = e;
              let n = bt(t, o, { accountId: l, userId: m }, e.signal, ee)
                .then(async (n) => {
                  if (e.signal.aborted || !M())
                    throw (
                      await n.destroy(),
                      Error(`The note's account is no longer active.`)
                    );
                  ((T = n),
                    n.subscribeToEditorChanges(() => {
                      if (!M() || e.signal.aborted) return;
                      let t = n.editor.snapshot().document;
                      if (t != null) {
                        let e = U();
                        L(e.serialize(e.schema().nodeFromJSON(t.ast)));
                      }
                    }));
                  let r = t.get(h).file;
                  return (r != null && n.connect(r.id), A?.(n), n);
                })
                .catch((n) => {
                  throw (
                    D === e &&
                      !e.signal.aborted &&
                      t.set(h, (e) => ({ ...e, failure: `save` })),
                    n
                  );
                })
                .finally(() => {
                  E === n && (E = void 0);
                });
              return ((E = n), n);
            },
            ne = (e) => {
              let t = !M() || (e instanceof Error && e.name === `AbortError`);
              ie[t ? `debug` : `warning`](
                `Failed to initialize the multiplayer Library note`,
                { safe: {}, sensitive: { error: e } },
              );
            },
            P = () => {
              (t.queryClient.invalidateQueries({
                queryKey: [`library-api`, l],
              }),
                t.queryClient.invalidateQueries({ queryKey: [`4231797315`] }));
              let e = t.get(h).file;
              e != null &&
                t.queryClient.invalidateQueries({
                  queryKey: [`library-file-preview-text`, e.id],
                });
            },
            F = async () => {
              (C?.close(), (C = void 0));
              let e = t.get(h).failure != null;
              t.set(h, (e) => ({ ...e, saving: !0, failure: null }));
              try {
                let n = t.get(w) ? await N() : null;
                for (
                  e &&
                  t.get(h).file != null &&
                  n?.state?.failure != null &&
                  n.retry();
                  ;

                ) {
                  let e = t.get(h);
                  if (
                    !Ht(e) &&
                    (e.file != null || (!y && v == null)) &&
                    (e.file == null || n?.state?.localEditsSynced !== !1)
                  )
                    return !0;
                  let r = e.file == null;
                  r &&
                    v == null &&
                    (v = { content: e.content, fileName: e.fileName });
                  let { content: i, fileName: a } =
                      r && v != null
                        ? v
                        : { content: e.content, fileName: e.fileName },
                    u = t.get(Le, l);
                  if (!M())
                    return (t.set(h, (e) => ({ ...e, failure: `save` })), !1);
                  let d;
                  if (e.file == null)
                    d = await u.safePost(
                      `/files/library/files/inline-content`,
                      {
                        requestBody: {
                          content:
                            (n == null && i) ||
                            `
`,
                          file_name: a,
                          create_key: o,
                          directory_id: c,
                          library_file_info: {
                            library_artifact_type: `writing_block`,
                          },
                        },
                        expectedErrorStatuses: [413],
                        isExpectedError: ve,
                        signal: n?.signal,
                      },
                    );
                  else if (n != null) {
                    if (
                      (await n.save(),
                      n.signal.throwIfAborted(),
                      a === e.file.name)
                    ) {
                      t.set(h, (e) => ({ ...e, savedContent: i }));
                      continue;
                    }
                    d = await u.safePatch(
                      `/files/library/files/{library_file_id}`,
                      {
                        parameters: { path: { library_file_id: e.file.id } },
                        requestBody: { file_name: a },
                        signal: n.signal,
                      },
                    );
                  } else
                    d = await u.safePatch(
                      `/files/library/files/{library_file_id}`,
                      {
                        parameters: { path: { library_file_id: e.file.id } },
                        requestBody: {
                          inline_content:
                            i ||
                            `
`,
                          file_name: a,
                        },
                        expectedErrorStatuses: [409, 413],
                        isExpectedError: ve,
                      },
                    );
                  if (!d.id || !d.file_id)
                    throw new z(
                      `Created Library note is missing its file id`,
                      502,
                      `missing_library_file`,
                    );
                  if (
                    (t.set(h, (e) => ({
                      ...e,
                      file: Ce(d).node,
                      savedContent: n == null || !r ? i : e.savedContent,
                      versionNumber: d.current_version_number ?? void 0,
                      fileName: e.fileName === a ? d.file_name : e.fileName,
                    })),
                    r &&
                      (t.set(Ut, f, (e) => ({ ...e, [d.id]: o })),
                      ye(t, s, {
                        action:
                          xe.CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_CREATED,
                        libraryFileId: d.id,
                      })),
                    n != null && r)
                  ) {
                    if ((n.signal.throwIfAborted(), !M()))
                      throw Error(`The note's account is no longer active.`);
                    (n.connect(d.id),
                      await n.save(),
                      t.set(h, (e) => ({ ...e, savedContent: i })));
                  }
                  P();
                }
              } catch (e) {
                let n = Ue(e)?.httpStatus,
                  r = `save`;
                if (
                  (ve(e) ? (r = `storage`) : n === 413 && (r = `size`),
                  (r === `storage` || r === `size`) && (v = void 0),
                  t.set(h, (e) => ({ ...e, failure: r })),
                  r === `storage`)
                ) {
                  let e = t.get(a);
                  C = t.get(k).danger(
                    t.get(h).file == null
                      ? e.formatMessage({
                          id: `libraryNext.note.create.failed`,
                          defaultMessage: `Failed to create note`,
                          description: `Toast when creating a Library note fails; the draft is retained for retry`,
                        })
                      : e.formatMessage({
                          id: `libraryNext.note.update.failed`,
                          defaultMessage: `Failed to save note`,
                          description: `Toast when saving a Library note fails; unsaved edits are retained for retry`,
                        }),
                    {
                      duration: 1 / 0,
                      primaryAction: {
                        label: e.formatMessage({
                          id: `libraryNext.note.save.tryAgain`,
                          defaultMessage: `Try again`,
                          description: `Action in the Library note save failure toast to retry saving the retained draft`,
                        }),
                        onClick: async () => {
                          await I();
                        },
                      },
                      errorAnalytics: {
                        toastId: `libraryNext.note.save.storage`,
                      },
                    },
                  );
                }
                return (
                  ie[M() ? `warning` : `debug`](
                    `Failed to save the Library note`,
                    { safe: { failure: r }, sensitive: { error: e } },
                  ),
                  ye(t, s, {
                    action: xe.CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_FAILED,
                    step: We.CHATGPT_FILE_LIBRARY_NOTE_EDITOR_STEP_EDITOR,
                    error: e,
                  }),
                  !1
                );
              } finally {
                (clearTimeout(g), t.set(h, (e) => ({ ...e, saving: !1 })));
              }
            },
            I = () => (
              clearTimeout(g),
              (_ ??= F().finally(() => {
                _ = void 0;
              })),
              _
            ),
            L = (e) => {
              (t.set(h, (t) => ({
                ...t,
                content: e,
                fileName: b ? t.fileName : At(e),
              })),
                clearTimeout(g),
                t.get(h).failure ??
                  (g = setTimeout(() => {
                    I();
                  }, 500)));
            };
          return {
            state$: h,
            multiplayer$: w,
            multiplayerSession$: j,
            edit: L,
            flush: I,
            async ensureFile() {
              return (
                (y = !0),
                !(await I()) || (t.get(h).file == null && !(await I()))
                  ? null
                  : t.get(h).file
              );
            },
            replaceSavedDocument(e) {
              let n = t.get(h);
              return _ != null || Ht(n) || n.file?.id !== e.file.id
                ? !1
                : (t.set(h, {
                    content: e.content,
                    savedContent: e.content,
                    file: e.file,
                    fileName: e.file.name,
                    saving: !1,
                    failure: null,
                    versionNumber: e.versionNumber,
                  }),
                  !0);
            },
            attach({ multiplayer: n = !1 } = {}) {
              ((x += 1), t.set(w, (e) => e ?? n));
              let r = t.get(w);
              return (
                r && O == null
                  ? (O = t.watch(
                      ({ get: e }) => (
                        e(re) === l && e(ae) === m && x > 0 && N().catch(ne),
                        te
                      ),
                    ))
                  : r && M() && N().catch(ne),
                i == null &&
                  !S &&
                  ((S = !0),
                  ye(t, s, {
                    action: xe.CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_SHOWN,
                    step: We.CHATGPT_FILE_LIBRARY_NOTE_EDITOR_STEP_EDITOR,
                  })),
                () => {
                  if ((--x, t.get(h).failure === `storage`)) {
                    clearTimeout(g);
                    return;
                  }
                  I().then((n) => {
                    if (
                      (x === 0 &&
                        !n &&
                        t.get(h).failure !== `storage` &&
                        t.get(k).danger(
                          je(d ?? `/space`, Ae(t))
                            ? t.get(a).formatMessage({
                                id: `libraryNext.note.save.backgroundFailure.space`,
                                defaultMessage: `Note changes weren’t saved. Return to Space to try again. For a new note, choose New → Note to reopen your draft`,
                                description: `Persistent warning when autosaving a Space note fails after leaving its editor. Saved notes can be reopened from Space; a new unsaved draft is restored using New then Note. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                              })
                            : t.get(a).formatMessage({
                                id: `libraryNext.note.save.backgroundFailure`,
                                defaultMessage: `Note changes weren’t saved. Return to Library to retry; for a new note, choose New → Note to reopen your draft`,
                                description: `Persistent warning when autosaving a Library note fails after leaving its editor. Saved notes can be reopened from Library; a new unsaved draft is restored using New then Note.`,
                              }),
                          {
                            duration: 1 / 0,
                            errorAnalytics: {
                              toastId: `libraryNext.note.save.backgroundFailure`,
                            },
                          },
                        ),
                      x === 0 && n)
                    ) {
                      (O?.(), (O = void 0));
                      let n = t.get(h).file;
                      n != null &&
                        t.set(Ut, f, (e) => {
                          let t = { ...e };
                          return (delete t[n.id], t);
                        });
                      let r = t.get(De, f);
                      (r?.entry == null &&
                        r?.noteId === o &&
                        t.set(De, f, null),
                        p(t, Gt, e));
                    }
                  });
                }
              );
            },
          };
        },
        {
          key: ({ id: e, accountId: t, userId: n }) =>
            JSON.stringify([t, n, e]),
        },
      )));
  }))();
}
function qt(e) {
  let t = (0, Jt.c)(20),
    {
      autoFocus: n,
      context: r,
      isEditable: i,
      renderFrame: a,
      renderViewerMenu: o,
    } = e,
    { state: s, renderView: c } = r,
    l;
  t[0] !== i || t[1] !== s.editorView || t[2] !== s.generatePluginState
    ? ((l = {
        editorView: s.editorView,
        enableAiTools: i,
        generatePluginState: s.generatePluginState,
        isEditable: i,
        serverConversationId: void 0,
        showMagicEditAction: !1,
      }),
      (t[0] = i),
      (t[1] = s.editorView),
      (t[2] = s.generatePluginState),
      (t[3] = l))
    : (l = t[3]);
  let u = nt(l),
    d;
  t[4] !== u || t[5] !== n
    ? ((d = (e) => {
        let t = u.createEditor(e);
        return (
          n &&
            queueMicrotask(() => {
              t.view.isDestroyed || t.view.focus();
            }),
          t
        );
      }),
      (t[4] = u),
      (t[5] = n),
      (t[6] = d))
    : (d = t[6]);
  let f;
  return (
    t[7] !== u.editorOverlays ||
    t[8] !== u.editorRootRef ||
    t[9] !== u.isEditorInteractionDisabled ||
    t[10] !== u.isHistoryInteractionDisabled ||
    t[11] !== u.magicEdit.isLoading ||
    t[12] !== u.onEditorKeyDownCapture ||
    t[13] !== u.onEditorPointerDownCapture ||
    t[14] !== u.resetAiTools ||
    t[15] !== a ||
    t[16] !== c ||
    t[17] !== o ||
    t[18] !== d
      ? ((f = c({
          actionsPresentation: `viewer`,
          createEditor: d,
          editorInteractionDisabled: u.isEditorInteractionDisabled,
          editorOverlays: u.editorOverlays,
          editorRootRef: u.editorRootRef,
          fillAvailableHeight: !0,
          historyInteractionDisabled: u.isHistoryInteractionDisabled,
          isMagicEditSubmitting: u.magicEdit.isLoading,
          onBeforeExternalContentUpdate: u.resetAiTools,
          onEditorKeyDownCapture: u.onEditorKeyDownCapture,
          onEditorPointerDownCapture: u.onEditorPointerDownCapture,
          renderFrame: a,
          renderViewerMenu: o,
        })),
        (t[7] = u.editorOverlays),
        (t[8] = u.editorRootRef),
        (t[9] = u.isEditorInteractionDisabled),
        (t[10] = u.isHistoryInteractionDisabled),
        (t[11] = u.magicEdit.isLoading),
        (t[12] = u.onEditorKeyDownCapture),
        (t[13] = u.onEditorPointerDownCapture),
        (t[14] = u.resetAiTools),
        (t[15] = a),
        (t[16] = c),
        (t[17] = o),
        (t[18] = d),
        (t[19] = f))
      : (f = t[19]),
    f
  );
}
var Jt;
function Yt() {
  return (Yt = e(() => {
    ((Jt = V()), rt());
  }))();
}
function Xt(e) {
  let n = (0, $t.c)(158),
    {
      accountId: r,
      userId: i,
      editorKey: a,
      request: o,
      session: s,
      multiplayer: c,
      reloadStatus: u,
      onReload: f,
      onClose: p,
      isCurrent: m,
      showComposer: h,
    } = e,
    _ = h === void 0 || h,
    y = oe(Ye),
    b = C(),
    x = H(s.state$),
    S = H(s.multiplayerSession$),
    w = H(Je),
    T = H(Me),
    E;
  n[0] === x ? (E = n[1]) : ((E = Ht(x)), (n[0] = x), (n[1] = E));
  let D = E,
    A = u != null,
    j;
  n[2] === x.fileName
    ? (j = n[3])
    : ((j = Ve(x.fileName)), (n[2] = x.fileName), (n[3] = j));
  let M = j,
    te = (0, en.useRef)(!1),
    [N, ne] = (0, en.useState)(!1),
    P;
  n[4] !== p || n[5] !== o || n[6] !== y || n[7] !== s
    ? ((P = async () => {
        if (y.get(s.state$).failure === `storage`) {
          p();
          return;
        }
        let e = await s.flush();
        (e || y.get(s.state$).failure === `storage`) &&
          (e &&
            y.get(s.state$).file == null &&
            ye(y, o.analyticsContext, {
              action: xe.CHATGPT_FILE_LIBRARY_NOTE_EDITOR_ACTION_CANCELED,
              step: We.CHATGPT_FILE_LIBRARY_NOTE_EDITOR_STEP_EDITOR,
            }),
          p());
      }),
      (n[4] = p),
      (n[5] = o),
      (n[6] = y),
      (n[7] = s),
      (n[8] = P))
    : (P = n[8]);
  let F = P,
    I;
  n[9] !== r ||
  n[10] !== b ||
  n[11] !== m ||
  n[12] !== o ||
  n[13] !== y ||
  n[14] !== s ||
  n[15] !== i
    ? ((I = () => {
        if (te.current) return;
        if (!navigator.onLine) {
          y.get(k).warning(
            b.formatMessage({
              id: `libraryNext.note.share.offline`,
              defaultMessage: `You’re offline. Connect to the internet to share this note`,
              description: `Toast after clicking Share in the Library note editor without an internet connection. The note draft stays in the editor and can be shared after reconnecting.`,
            }),
          );
          return;
        }
        ((te.current = !0), ne(!0));
        let e = y.get(ce),
          t = y.get(Pe);
        (o.entry ?? y.set(De, { accountId: r, userId: i }, o),
          s
            .ensureFile()
            .then((n) => {
              if (
                !(
                  y.get(ce) !== e ||
                  (m == null ? y.get(Pe) !== t : !m()) ||
                  y.get(re) !== r ||
                  (i != null && y.get(ae) !== i)
                )
              ) {
                if (n == null) {
                  y.get(k).warning(
                    b.formatMessage({
                      id: `libraryNext.note.share.saveFailed`,
                      defaultMessage: `Couldn’t save this note for sharing. Try again`,
                      description: `Toast after Share cannot save a Library note. The draft is preserved so the user can retry sharing.`,
                    }),
                  );
                  return;
                }
                return Oe(y, { accountId: r, entry: { node: n } });
              }
            })
            .finally(() => {
              ((te.current = !1), ne(!1));
            }));
      }),
      (n[9] = r),
      (n[10] = b),
      (n[11] = m),
      (n[12] = o),
      (n[13] = y),
      (n[14] = s),
      (n[15] = i),
      (n[16] = I))
    : (I = n[16]);
  let L = I,
    R = x.file,
    z,
    se;
  n[17] === R
    ? ((z = n[18]), (se = n[19]))
    : ((z = R == null ? void 0 : ft(R)),
      (se = z == null ? void 0 : Ge(z)),
      (n[17] = R),
      (n[18] = z),
      (n[19] = se));
  let B = se,
    V;
  n[20] !== R || n[21] !== b || n[22] !== o || n[23] !== y
    ? ((V = async (e) => {
        try {
          (await _t(e),
            R != null &&
              _e(
                y,
                [R.id],
                we.CHATGPT_FILE_LIBRARY_ORIGIN_FILE_PREVIEW,
                o.analyticsContext,
              ));
        } catch (e) {
          let t = e;
          (ie.warning(`Failed to download Library note`, {
            safe: {},
            sensitive: { error: t },
          }),
            y.get(k).danger(
              b.formatMessage({
                id: `libraryFilePreview.downloadError`,
                defaultMessage: `Unable to download file`,
                description: `Toast shown when downloading a Library file from the preview fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `libraryFilePreview.downloadError`,
                },
              },
            ));
        }
      }),
      (n[20] = R),
      (n[21] = b),
      (n[22] = o),
      (n[23] = y),
      (n[24] = V))
    : (V = n[24]);
  let le = V,
    ue;
  n[25] !== le || n[26] !== y || n[27] !== s
    ? ((ue = async () => {
        if (!(await s.flush())) return;
        let e = y.get(s.state$).file;
        e != null &&
          (await le({
            file_id: e.file_id ?? e.id,
            file_name: e.name,
            gizmo_id: e.gizmo_id,
            mime_type: e.mime_type,
          }));
      }),
      (n[25] = le),
      (n[26] = y),
      (n[27] = s),
      (n[28] = ue))
    : (ue = n[28]);
  let de = ue,
    fe;
  n[29] !== F ||
  n[30] !== D ||
  n[31] !== R ||
  n[32] !== w ||
  n[33] !== p ||
  n[34] !== A ||
  n[35] !== o ||
  n[36] !== y ||
  n[37] !== s ||
  n[38] !== x.saving
    ? ((fe = (e) =>
        R == null
          ? null
          : (0, Q.jsx)(pt, {
              enableDelete: !0,
              analyticsContext: o.analyticsContext,
              entry: { ...o.entry, node: R },
              footer: e,
              knownParentDirectories:
                o.entry == null ? void 0 : o.knownParentDirectories,
              navigationDisabled: D || x.saving || A,
              onDeleted: p,
              onOpenLibrary: () => void F(),
              versionHistoryAction:
                w == null
                  ? null
                  : (0, Q.jsx)(lt, {
                      file: w.file,
                      disabled: A || w.isRestoring,
                      onSelect: () => {
                        s.flush().then((e) => {
                          e && y.get(Je)?.open();
                        });
                      },
                    }),
            })),
      (n[29] = F),
      (n[30] = D),
      (n[31] = R),
      (n[32] = w),
      (n[33] = p),
      (n[34] = A),
      (n[35] = o),
      (n[36] = y),
      (n[37] = s),
      (n[38] = x.saving),
      (n[39] = fe))
    : (fe = n[39]);
  let pe = fe,
    U = w?.isOpen ? w.selectedVersion : void 0,
    ge;
  n[40] !== R ||
  n[41] !== U?.file_id ||
  n[42] !== U?.file_name ||
  n[43] !== U?.file_size_bytes ||
  n[44] !== U?.gizmo_id ||
  n[45] !== U?.library_artifact_type ||
  n[46] !== U?.library_file_category ||
  n[47] !== U?.mime_type ||
  n[48] !== U?.origination_message_id ||
  n[49] !== U?.origination_thread_id
    ? ((ge =
        R == null
          ? null
          : {
              id: R.id,
              file_id: U?.file_id ?? R.file_id ?? R.id,
              file_name: U?.file_name ?? R.name,
              library_artifact_type:
                U?.library_artifact_type ?? R.library_artifact_type,
              origination_thread_id:
                U?.origination_thread_id ?? R.origination_thread_id,
              origination_message_id:
                U?.origination_message_id ?? R.origination_message_id,
              file_size_bytes: U?.file_size_bytes ?? R.file_size_bytes,
              gizmo_id: U?.gizmo_id ?? R.gizmo_id,
              library_file_category:
                U?.library_file_category ?? R.library_file_category ?? `text`,
              mime_type: U?.mime_type ?? R.mime_type,
            }),
      (n[40] = R),
      (n[41] = U?.file_id),
      (n[42] = U?.file_name),
      (n[43] = U?.file_size_bytes),
      (n[44] = U?.gizmo_id),
      (n[45] = U?.library_artifact_type),
      (n[46] = U?.library_file_category),
      (n[47] = U?.mime_type),
      (n[48] = U?.origination_message_id),
      (n[49] = U?.origination_thread_id),
      (n[50] = ge))
    : (ge = n[50]);
  let ve = ge,
    W = w?.isOpen || w?.isRestoring || A,
    be;
  n[51] !== R || n[52] !== A || n[53] !== T
    ? ((be = !A && T && (R == null || he({ node: R }))),
      (n[51] = R),
      (n[52] = A),
      (n[53] = T),
      (n[54] = be))
    : (be = n[54]);
  let Se = be,
    Ce;
  n[55] !== s || n[56] !== x.failure
    ? ((Ce =
        x.failure != null && x.failure !== `storage`
          ? (0, Q.jsxs)(`div`, {
              role: `alert`,
              className: `mx-auto flex w-[min(48rem,calc(100vw-2rem))] max-w-full flex-col gap-2 px-toolbar pt-8 text-danger`,
              children: [
                (0, Q.jsx)(Qt, { failure: x.failure }),
                (0, Q.jsx)(g, {
                  color: `ghost`,
                  onClick: () => void s.flush(),
                  children: (0, Q.jsx)(v, {
                    id: `libraryNext.note.save.retry`,
                    defaultMessage: `Retry`,
                    description: `Button to retry saving the preserved Library note draft`,
                  }),
                }),
              ],
            })
          : null),
      (n[55] = s),
      (n[56] = x.failure),
      (n[57] = Ce))
    : (Ce = n[57]);
  let G = Ce,
    Te;
  n[58] !== r ||
  n[59] !== D ||
  n[60] !== a ||
  n[61] !== R ||
  n[62] !== w?.isOpen ||
  n[63] !== p ||
  n[64] !== ve ||
  n[65] !== A ||
  n[66] !== o ||
  n[67] !== y ||
  n[68] !== s ||
  n[69] !== _ ||
  n[70] !== x.failure ||
  n[71] !== x.saving ||
  n[72] !== i
    ? ((Te =
        !_ || w?.isOpen || A
          ? null
          : (0, Q.jsx)(
              wt,
              {
                disableAutoFocus: o.entry == null,
                draftId: a,
                file: ve,
                imageDataUrl: null,
                submitDisabled: R == null || D || x.saving || x.failure != null,
                onUserInput: () => {
                  let e = y.get(s.state$);
                  e.file != null ||
                    e.saving ||
                    e.failure != null ||
                    (o.entry ?? y.set(De, { accountId: r, userId: i }, o),
                    s.ensureFile());
                },
                onClose: p,
                renderSurface: Zt,
              },
              a,
            )),
      (n[58] = r),
      (n[59] = D),
      (n[60] = a),
      (n[61] = R),
      (n[62] = w?.isOpen),
      (n[63] = p),
      (n[64] = ve),
      (n[65] = A),
      (n[66] = o),
      (n[67] = y),
      (n[68] = s),
      (n[69] = _),
      (n[70] = x.failure),
      (n[71] = x.saving),
      (n[72] = i),
      (n[73] = Te))
    : (Te = n[73]);
  let K = Te;
  if (c) {
    if (S == null) {
      let e;
      return (
        n[74] !== B ||
        n[75] !== r ||
        n[76] !== F ||
        n[77] !== z ||
        n[78] !== w ||
        n[79] !== G ||
        n[80] !== x.failure ||
        n[81] !== x.fileName ||
        n[82] !== i
          ? ((e =
              x.failure == null
                ? (0, Q.jsx)(Ee, {
                    fileName: x.fileName,
                    importKind: `writing-block`,
                  })
                : (0, Q.jsx)(Dt, {
                    assetName: null,
                    contentOwnsHeader: !0,
                    onClose: () => void F(),
                    children: (0, Q.jsx)(ht, {
                      accountId: r,
                      accessoryOwnerId: B,
                      actions: (0, Q.jsx)(kt, {
                        title: x.fileName,
                        onClose: () => void F(),
                      }),
                      contentFade: !0,
                      placement: me(`text-document`),
                      filePreviewKind: `text-document`,
                      fileInfoSource: z,
                      title: x.fileName,
                      onClose: () => void F(),
                      userId: i,
                      versionHistory: w ?? void 0,
                      children: G,
                    }),
                  })),
            (n[74] = B),
            (n[75] = r),
            (n[76] = F),
            (n[77] = z),
            (n[78] = w),
            (n[79] = G),
            (n[80] = x.failure),
            (n[81] = x.fileName),
            (n[82] = i),
            (n[83] = e))
          : (e = n[83]),
        e
      );
    }
    let e = o.entry == null,
      t = R?.id,
      a;
    n[84] === R
      ? (a = n[85])
      : ((a = R == null ? void 0 : { node: R }), (n[84] = R), (n[85] = a));
    let c;
    n[86] === F
      ? (c = n[87])
      : ((c = () => void F()), (n[86] = F), (n[87] = c));
    let l = Se ? L : void 0,
      u;
    n[88] === s
      ? (u = n[89])
      : ((u = async () => (await s.ensureFile())?.id),
        (n[88] = s),
        (n[89] = u));
    let d = x.saving && x.failure == null,
      f = w ?? void 0,
      p;
    return (
      n[90] !== B ||
      n[91] !== r ||
      n[92] !== K ||
      n[93] !== S ||
      n[94] !== z ||
      n[95] !== G ||
      n[96] !== x.fileName ||
      n[97] !== e ||
      n[98] !== t ||
      n[99] !== a ||
      n[100] !== c ||
      n[101] !== l ||
      n[102] !== u ||
      n[103] !== d ||
      n[104] !== f ||
      n[105] !== i
        ? ((p = (0, Q.jsx)(tn, {
            accountId: r,
            accessoryOwnerId: B,
            autoFocus: e,
            bottomContent: K,
            documentId: t,
            entry: a,
            fileInfoSource: z,
            notice: G,
            onClose: c,
            onShare: l,
            prepareImageUpload: u,
            saving: d,
            session: S,
            title: x.fileName,
            userId: i,
            versionHistory: f,
          })),
          (n[90] = B),
          (n[91] = r),
          (n[92] = K),
          (n[93] = S),
          (n[94] = z),
          (n[95] = G),
          (n[96] = x.fileName),
          (n[97] = e),
          (n[98] = t),
          (n[99] = a),
          (n[100] = c),
          (n[101] = l),
          (n[102] = u),
          (n[103] = d),
          (n[104] = f),
          (n[105] = i),
          (n[106] = p))
        : (p = n[106]),
      p
    );
  }
  let ke = x.content,
    Ae = !W,
    je = R?.id,
    q;
  n[107] === b
    ? (q = n[108])
    : ((q = b.formatMessage({
        id: `libraryNext.note.editor.placeholder`,
        defaultMessage: `Write or type '/' for commands…`,
        description: `Placeholder in the full-page Library note editor; typing slash opens formatting commands`,
      })),
      (n[107] = b),
      (n[108] = q));
  let J;
  n[109] !== r || n[110] !== o || n[111] !== y || n[112] !== s || n[113] !== i
    ? ((J = (e) => {
        (o.entry ?? y.set(De, { accountId: r, userId: i }, o), s.edit(e));
      }),
      (n[109] = r),
      (n[110] = o),
      (n[111] = y),
      (n[112] = s),
      (n[113] = i),
      (n[114] = J))
    : (J = n[114]);
  let Y;
  n[115] !== y || n[116] !== s
    ? ((Y = () => {
        y.get(s.state$).failure !== `storage` && s.flush();
      }),
      (n[115] = y),
      (n[116] = s),
      (n[117] = Y))
    : (Y = n[117]);
  let X;
  n[118] !== R || n[119] !== y
    ? ((X = () => {
        R != null && t(y, Re, { libraryFileId: R.id, variant: `standard` });
      }),
      (n[118] = R),
      (n[119] = y),
      (n[120] = X))
    : (X = n[120]);
  let Z;
  n[121] !== B ||
  n[122] !== r ||
  n[123] !== K ||
  n[124] !== Se ||
  n[125] !== F ||
  n[126] !== de ||
  n[127] !== W ||
  n[128] !== R ||
  n[129] !== z ||
  n[130] !== w ||
  n[131] !== b ||
  n[132] !== G ||
  n[133] !== f ||
  n[134] !== U ||
  n[135] !== A ||
  n[136] !== u ||
  n[137] !== pe ||
  n[138] !== o.entry ||
  n[139] !== L ||
  n[140] !== N ||
  n[141] !== x.failure ||
  n[142] !== x.saving ||
  n[143] !== M ||
  n[144] !== i
    ? ((Z = (e) =>
        (0, Q.jsx)(qt, {
          autoFocus: o.entry == null,
          context: e,
          isEditable: !W,
          renderViewerMenu: pe,
          renderFrame: (e) => {
            let { actions: t, children: n, leadingContent: a } = e;
            return (0, Q.jsx)(Dt, {
              assetName: null,
              contentOwnsHeader: !0,
              bottomContent: K,
              onClose: () => {
                F();
              },
              children: (0, Q.jsx)(ht, {
                accountId: r,
                accessoryOwnerId: B,
                actions: a,
                contentFade: !0,
                placement: me(`text-document`),
                historyControlGroup: t,
                downloadDisabled: A || w?.isRestoring === !0,
                onClose: () => void F(),
                onDownload:
                  o.entry != null && R != null
                    ? () => {
                        de();
                      }
                    : void 0,
                onShare: Se ? L : void 0,
                shareDisabled: N || w?.isRestoring === !0,
                status:
                  x.saving && x.failure == null
                    ? (0, Q.jsx)(ee, {
                        tooltipContent: b.formatMessage({
                          id: `libraryNext.note.save.pending`,
                          defaultMessage: `Saving…`,
                          description: `Status while the Library note is saving automatically`,
                        }),
                        children: (0, Q.jsxs)(`span`, {
                          role: `status`,
                          className: `inline-flex shrink-0 text-tertiary select-none`,
                          children: [
                            (0, Q.jsx)(l, { as: `span`, Icon: O }),
                            (0, Q.jsx)(`span`, {
                              className: `sr-only`,
                              children: (0, Q.jsx)(v, {
                                id: `libraryNext.note.save.pending`,
                                defaultMessage: `Saving…`,
                                description: `Status while the Library note is saving automatically`,
                              }),
                            }),
                          ],
                        }),
                      })
                    : null,
                title: M,
                versionHistoryEnabled: w != null,
                filePreviewKind: `text-document`,
                fileInfoSource: z,
                userId: i,
                versionHistory: w ?? void 0,
                children:
                  w?.isOpen && U != null
                    ? (0, Q.jsx)(`div`, {
                        className: `relative h-full min-h-0 overflow-hidden bg-surface`,
                        children: (0, Q.jsx)(`div`, {
                          className: `h-full overflow-y-auto pt-24`,
                          children: (0, Q.jsx)(
                            St,
                            {
                              serverConversationId:
                                U.origination_thread_id ??
                                R?.origination_thread_id,
                              version: U,
                            },
                            U.file_id,
                          ),
                        }),
                      })
                    : (0, Q.jsx)(`div`, {
                        className: `relative isolate flex h-full min-h-0 flex-col`,
                        "data-writing-block-table-controls-container": !0,
                        children: (0, Q.jsx)(at, {
                          className: d(
                            `flex h-full min-h-0 flex-1 flex-col overflow-y-auto [--wb-editor-page-max-width:min(48rem,calc(100vw-2rem))] [--wb-editor-page-inline-inset:var(--padding-toolbar)] [--wb-editor-page-bottom-inset:calc(var(--spacing)*8)]`,
                            x.failure != null &&
                              `[--wb-editor-page-top-inset:0px]`,
                          ),
                          children: (0, Q.jsxs)(`div`, {
                            className: `flex grow flex-col`,
                            children: [
                              u === `pending`
                                ? (0, Q.jsx)(`div`, {
                                    role: `status`,
                                    className: `mx-auto w-[min(48rem,calc(100vw-2rem))] max-w-full px-toolbar pt-8`,
                                    children: (0, Q.jsx)(v, {
                                      id: `libraryNext.note.restore.loading`,
                                      defaultMessage: `Loading restored version…`,
                                      description: `Status while the Library note editor loads the content of a successfully restored version`,
                                    }),
                                  })
                                : null,
                              u === `failed`
                                ? (0, Q.jsxs)(`div`, {
                                    role: `alert`,
                                    className: `mx-auto flex w-[min(48rem,calc(100vw-2rem))] max-w-full flex-col gap-2 px-toolbar pt-8 text-danger`,
                                    children: [
                                      (0, Q.jsx)(v, {
                                        id: `libraryNext.note.restore.loadFailed`,
                                        defaultMessage: `This version was restored, but couldn’t be loaded. Retry before editing`,
                                        description: `The Library version restore succeeded but downloading its content failed; editing remains disabled until retry succeeds`,
                                      }),
                                      (0, Q.jsx)(g, {
                                        color: `ghost`,
                                        onClick: f,
                                        children: (0, Q.jsx)(v, {
                                          id: `libraryNext.note.restore.retry`,
                                          defaultMessage: `Retry`,
                                          description: `Button to retry loading a restored Library note before allowing editing`,
                                        }),
                                      }),
                                    ],
                                  })
                                : null,
                              G,
                              A ? null : n,
                            ],
                          }),
                        }),
                      }),
              }),
            });
          },
        })),
      (n[121] = B),
      (n[122] = r),
      (n[123] = K),
      (n[124] = Se),
      (n[125] = F),
      (n[126] = de),
      (n[127] = W),
      (n[128] = R),
      (n[129] = z),
      (n[130] = w),
      (n[131] = b),
      (n[132] = G),
      (n[133] = f),
      (n[134] = U),
      (n[135] = A),
      (n[136] = u),
      (n[137] = pe),
      (n[138] = o.entry),
      (n[139] = L),
      (n[140] = N),
      (n[141] = x.failure),
      (n[142] = x.saving),
      (n[143] = M),
      (n[144] = i),
      (n[145] = Z))
    : (Z = n[145]);
  let Ne;
  return (
    n[146] !== a ||
    n[147] !== A ||
    n[148] !== x.content ||
    n[149] !== Ae ||
    n[150] !== je ||
    n[151] !== q ||
    n[152] !== J ||
    n[153] !== Y ||
    n[154] !== X ||
    n[155] !== Z ||
    n[156] !== M
      ? ((Ne = (0, Q.jsx)($e, {
          content: ke,
          copyInteractionDisabled: A,
          editorKey: a,
          emailMetadata: void 0,
          isEditable: Ae,
          libraryFileId: je,
          title: M,
          variant: void 0,
          testId: `library-note-editor`,
          placeholder: q,
          onContentChange: J,
          onBlur: Y,
          onCopy: X,
          render: Z,
        })),
        (n[146] = a),
        (n[147] = A),
        (n[148] = x.content),
        (n[149] = Ae),
        (n[150] = je),
        (n[151] = q),
        (n[152] = J),
        (n[153] = Y),
        (n[154] = X),
        (n[155] = Z),
        (n[156] = M),
        (n[157] = Ne))
      : (Ne = n[157]),
    Ne
  );
}
function Zt(e) {
  let { renderComposer: t } = e;
  return t == null ? null : (0, Q.jsx)(Et, { children: t });
}
function Qt(e) {
  let t = (0, $t.c)(2),
    { failure: n } = e;
  switch (n) {
    case `size`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(v, {
              id: `libraryNext.note.save.size`,
              defaultMessage: `This note is too large. Shorten it and retry`,
              description: `Library note autosave failed because the note exceeds the size limit`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `save`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(v, {
              id: `libraryNext.note.save.failed`,
              defaultMessage: `Your edits haven’t been saved. Try again`,
              description: `Library note autosave failure; edits remain in the editor for retry`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
  }
}
var $t, en, Q, tn;
function nn() {
  return (nn = e(() => {
    (($t = V()),
      vt(),
      Ie(),
      ke(),
      ze(),
      E(),
      P(),
      (en = N()),
      y(),
      B(),
      se(),
      Ke(),
      ut(),
      qe(),
      x(),
      le(),
      ue(),
      f(),
      T(),
      S(),
      K(),
      A(),
      te(),
      Qe(),
      xt(),
      it(),
      ge(),
      Fe(),
      W(),
      dt(),
      q(),
      mt(),
      Ct(),
      gt(),
      Be(),
      Tt(),
      Ot(),
      Kt(),
      Yt(),
      (Q = ne()),
      (tn = w(yt)));
  }))();
}
function rn(e) {
  let t = (0, cn.c)(19),
    {
      routeScope: n,
      accountId: i,
      userId: a,
      entry: s,
      onClose: c,
      showComposer: l,
    } = e,
    u = H(X),
    d;
  t[0] === n ? (d = t[1]) : ((d = n.getOwnValue(r)), (t[0] = n), (t[1] = d));
  let f;
  t[2] === n ? (f = t[3]) : ((f = n.getOwnValue(o)), (t[2] = n), (t[3] = f));
  let p;
  t[4] !== u || t[5] !== s
    ? ((p = { entry: s, analyticsContext: u }),
      (t[4] = u),
      (t[5] = s),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] !== i || t[8] !== c || t[9] !== l || t[10] !== p || t[11] !== a
    ? ((m = (0, $.jsx)(an, {
        accountId: i,
        userId: a,
        request: p,
        onClose: c,
        showComposer: l,
      })),
      (t[7] = i),
      (t[8] = c),
      (t[9] = l),
      (t[10] = p),
      (t[11] = a),
      (t[12] = m))
    : (m = t[12]);
  let h;
  t[13] !== f || t[14] !== m
    ? ((h = (0, $.jsx)(M, { scope: o, value: f, children: m })),
      (t[13] = f),
      (t[14] = m),
      (t[15] = h))
    : (h = t[15]);
  let g;
  return (
    t[16] !== d || t[17] !== h
      ? ((g = (0, $.jsx)(M, { scope: r, value: d, children: h })),
        (t[16] = d),
        (t[17] = h),
        (t[18] = g))
      : (g = t[18]),
    g
  );
}
function an(e) {
  let t = (0, cn.c)(16),
    {
      accountId: n,
      userId: r,
      request: i,
      onClose: a,
      isCurrent: o,
      showComposer: s,
    } = e,
    c = s === void 0 || s,
    l = H(i.entry == null && ot);
  if (H(i.entry == null && st)) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Ee, { importKind: `writing-block` })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (i.entry == null) {
    let e;
    return (
      t[1] !== n ||
      t[2] !== o ||
      t[3] !== l ||
      t[4] !== a ||
      t[5] !== i ||
      t[6] !== c ||
      t[7] !== r
        ? ((e = (0, $.jsx)(sn, {
            accountId: n,
            userId: r,
            request: i,
            initial: null,
            multiplayer: l,
            onClose: a,
            isCurrent: o,
            showComposer: c,
          })),
          (t[1] = n),
          (t[2] = o),
          (t[3] = l),
          (t[4] = a),
          (t[5] = i),
          (t[6] = c),
          (t[7] = r),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  let u;
  return (
    t[9] !== n ||
    t[10] !== o ||
    t[11] !== a ||
    t[12] !== i ||
    t[13] !== c ||
    t[14] !== r
      ? ((u = (0, $.jsx)(on, {
          accountId: n,
          userId: r,
          request: i,
          onClose: a,
          isCurrent: o,
          showComposer: c,
        })),
        (t[9] = n),
        (t[10] = o),
        (t[11] = a),
        (t[12] = i),
        (t[13] = c),
        (t[14] = r),
        (t[15] = u))
      : (u = t[15]),
    u
  );
}
function on(e) {
  let t = (0, cn.c)(32),
    {
      accountId: n,
      userId: r,
      request: i,
      onClose: a,
      isCurrent: o,
      showComposer: s,
    } = e,
    c = s === void 0 || s,
    l = oe(u),
    d = i.entry.node,
    f = ft(d),
    p;
  t[0] === d.name
    ? (p = t[1])
    : ((p = Ve(d.name)), (t[0] = d.name), (t[1] = p));
  let m = p,
    h = H(Me),
    _;
  t[2] !== n || t[3] !== d.id || t[4] !== r
    ? ((_ = { id: d.id, accountId: n, userId: r }),
      (t[2] = n),
      (t[3] = d.id),
      (t[4] = r),
      (t[5] = _))
    : (_ = t[5]);
  let { data: y, isError: b, isFetchedAfterMount: x, refetch: S } = j(Wt, _);
  if (y == null || !x) {
    let e = Ge(f),
      o;
    t[6] !== a ||
    t[7] !== i.analyticsContext ||
    t[8] !== i.entry ||
    t[9] !== i.knownParentDirectories
      ? ((o = (0, $.jsx)(pt, {
          analyticsContext: i.analyticsContext,
          entry: i.entry,
          knownParentDirectories: i.knownParentDirectories,
          onOpenLibrary: a,
        })),
        (t[6] = a),
        (t[7] = i.analyticsContext),
        (t[8] = i.entry),
        (t[9] = i.knownParentDirectories),
        (t[10] = o))
      : (o = t[10]);
    let s;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = me(`text-document`)), (t[11] = s))
      : (s = t[11]);
    let c;
    t[12] !== n || t[13] !== i.entry || t[14] !== l || t[15] !== h
      ? ((c =
          h && he(i.entry)
            ? () => {
                Oe(l, { accountId: n, entry: i.entry });
              }
            : void 0),
        (t[12] = n),
        (t[13] = i.entry),
        (t[14] = l),
        (t[15] = h),
        (t[16] = c))
      : (c = t[16]);
    let u;
    return (
      t[17] !== d.name || t[18] !== b || t[19] !== S
        ? ((u = b
            ? (0, $.jsx)(`div`, {
                className: `flex h-full items-center justify-center`,
                children: (0, $.jsx)(g, {
                  onClick: () => {
                    S();
                  },
                  children: (0, $.jsx)(v, {
                    id: `libraryNext.note.load.retry`,
                    defaultMessage: `Retry loading note`,
                    description: `Button in the Library note editor when loading the saved content fails`,
                  }),
                }),
              })
            : (0, $.jsx)(Ee, {
                fileName: d.name,
                importKind: `writing-block`,
              })),
          (t[17] = d.name),
          (t[18] = b),
          (t[19] = S),
          (t[20] = u))
        : (u = t[20]),
      (0, $.jsx)(Dt, {
        assetName: null,
        contentOwnsHeader: !0,
        onClose: a,
        children: (0, $.jsx)(ht, {
          accountId: n,
          accessoryOwnerId: e,
          actions: o,
          contentFade: !0,
          placement: s,
          fileInfoSource: f,
          filePreviewKind: `text-document`,
          onClose: a,
          onShare: c,
          title: m,
          userId: r,
          children: u,
        }),
      })
    );
  }
  let C;
  t[21] !== y || t[22] !== d
    ? ((C = { file: d, content: y }), (t[21] = y), (t[22] = d), (t[23] = C))
    : (C = t[23]);
  let w;
  return (
    t[24] !== n ||
    t[25] !== o ||
    t[26] !== a ||
    t[27] !== i ||
    t[28] !== c ||
    t[29] !== C ||
    t[30] !== r
      ? ((w = (0, $.jsx)(sn, {
          accountId: n,
          userId: r,
          request: i,
          initial: C,
          onClose: a,
          isCurrent: o,
          showComposer: c,
        })),
        (t[24] = n),
        (t[25] = o),
        (t[26] = a),
        (t[27] = i),
        (t[28] = c),
        (t[29] = C),
        (t[30] = r),
        (t[31] = w))
      : (w = t[31]),
    w
  );
}
function sn(e) {
  let t = (0, cn.c)(49),
    {
      accountId: n,
      userId: r,
      request: i,
      initial: a,
      multiplayer: o,
      onClose: s,
      isCurrent: c,
      showComposer: l,
    } = e,
    d = o !== void 0 && o,
    f = l === void 0 || l,
    p = oe(u),
    m;
  t[0] !== n ||
  t[1] !== i.entry ||
  t[2] !== i.noteId ||
  t[3] !== p ||
  t[4] !== r
    ? ((m =
        i.entry == null
          ? i.noteId
          : (p.get(Ut, { accountId: n, userId: r })[i.entry.node.id] ??
            i.entry.node.id)),
      (t[0] = n),
      (t[1] = i.entry),
      (t[2] = i.noteId),
      (t[3] = p),
      (t[4] = r),
      (t[5] = m))
    : (m = t[5]);
  let h = m,
    g = p.get(ce).pathname?.startsWith(`/library`) ? `/library` : `/space`,
    _ = i.entry == null ? i.directoryId : null,
    v;
  t[6] !== n ||
  t[7] !== h ||
  t[8] !== a ||
  t[9] !== g ||
  t[10] !== i.analyticsContext ||
  t[11] !== _ ||
  t[12] !== r
    ? ((v = {
        accountId: n,
        userId: r,
        id: h,
        initial: a,
        directoryId: _,
        analyticsContext: i.analyticsContext,
        originBasePath: g,
      }),
      (t[6] = n),
      (t[7] = h),
      (t[8] = a),
      (t[9] = g),
      (t[10] = i.analyticsContext),
      (t[11] = _),
      (t[12] = r),
      (t[13] = v))
    : (v = t[13]);
  let y = F(Gt, v),
    b = H(y.state$),
    x = H(y.multiplayer$) ?? d,
    [S, C] = (0, ln.useState)(null),
    w,
    T;
  (t[14] !== n ||
  t[15] !== x ||
  t[16] !== i ||
  t[17] !== p ||
  t[18] !== y ||
  t[19] !== r
    ? ((w = () => (
        x && i.entry == null && p.set(De, { accountId: n, userId: r }, i),
        y.attach({ multiplayer: x })
      )),
      (T = [y, x, i, p, n, r]),
      (t[14] = n),
      (t[15] = x),
      (t[16] = i),
      (t[17] = p),
      (t[18] = y),
      (t[19] = r),
      (t[20] = w),
      (t[21] = T))
    : ((w = t[20]), (T = t[21])),
    (0, ln.useEffect)(w, T));
  let E;
  t[22] !== n || t[23] !== p.query || t[24] !== y || t[25] !== r
    ? ((E = async (e) => {
        C({ file: e, status: `pending` });
        try {
          let t = await p.query.fetch(Wt, {
            id: e.id,
            accountId: n,
            userId: r,
          });
          if (
            y.replaceSavedDocument({
              file: Ce(e).node,
              content: t,
              versionNumber: e.current_version_number ?? void 0,
            })
          ) {
            C(null);
            return;
          }
        } catch {}
        C({ file: e, status: `failed` });
      }),
      (t[22] = n),
      (t[23] = p.query),
      (t[24] = y),
      (t[25] = r),
      (t[26] = E))
    : (E = t[26]);
  let D = E,
    ee = S?.status,
    O;
  t[27] !== D || t[28] !== S
    ? ((O = () => {
        S != null && D(S.file);
      }),
      (t[27] = D),
      (t[28] = S),
      (t[29] = O))
    : (O = t[29]);
  let k;
  t[30] !== n ||
  t[31] !== h ||
  t[32] !== c ||
  t[33] !== x ||
  t[34] !== s ||
  t[35] !== i ||
  t[36] !== y ||
  t[37] !== f ||
  t[38] !== O ||
  t[39] !== ee ||
  t[40] !== r
    ? ((k = (0, $.jsx)(Xt, {
        accountId: n,
        userId: r,
        editorKey: h,
        request: i,
        session: y,
        multiplayer: x,
        reloadStatus: ee,
        onReload: O,
        onClose: s,
        isCurrent: c,
        showComposer: f,
      })),
      (t[30] = n),
      (t[31] = h),
      (t[32] = c),
      (t[33] = x),
      (t[34] = s),
      (t[35] = i),
      (t[36] = y),
      (t[37] = f),
      (t[38] = O),
      (t[39] = ee),
      (t[40] = r),
      (t[41] = k))
    : (k = t[41]);
  let A = k,
    j;
  t[42] !== x || t[43] !== b
    ? ((j =
        x || b.file == null
          ? void 0
          : {
              browserPreview: !0,
              conversationId: null,
              gizmoId: b.file.gizmo_id,
              libraryFileId: b.file.id,
              versionNumber: b.versionNumber,
            }),
      (t[42] = x),
      (t[43] = b),
      (t[44] = j))
    : (j = t[44]);
  let M;
  return (
    t[45] !== A || t[46] !== D || t[47] !== j
      ? ((M = (0, $.jsx)(Ze, { file: j, onRestored: D, children: A })),
        (t[45] = A),
        (t[46] = D),
        (t[47] = j),
        (t[48] = M))
      : (M = t[48]),
    M
  );
}
var cn, ln, $;
function un() {
  return (un = e(() => {
    ((cn = V()),
      ze(),
      P(),
      (ln = N()),
      y(),
      B(),
      Ke(),
      Xe(),
      x(),
      K(),
      m(),
      b(),
      D(),
      ge(),
      Fe(),
      W(),
      J(),
      ct(),
      dt(),
      q(),
      mt(),
      Be(),
      Tt(),
      nn(),
      Kt(),
      ($ = ne()));
  }))();
}
un();
export { an as LibraryNotePreview, rn as LibraryRoutedNotePreview };
//# sourceMappingURL=preview-e98948595bf1.js.map
