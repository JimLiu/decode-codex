import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  Cen as n,
  EJt as r,
  Ein as i,
  MKt as a,
  Oin as o,
  Sen as s,
  UN as c,
  UPt as l,
  UTt as u,
  VN as d,
  VS as f,
  Vj as p,
  YPt as m,
  ZA as h,
  bKt as g,
  cEt as _,
  g2 as v,
  gFt as y,
  h2 as b,
  hW as x,
  mDt as S,
  pDt as C,
  pW as w,
  vA as T,
  vKt as E,
  wJt as D,
} from "./app-shared-122c56612a72.js";
import {
  $In as O,
  Cbn as ee,
  Er as k,
  Ggn as A,
  Jb as te,
  S2t as ne,
  Sbn as re,
  Tr as ie,
  Ucn as ae,
  Vzt as oe,
  XIn as j,
  Xin as se,
  Xn as M,
  Yb as N,
  Zn as P,
  aVt as F,
  ar as I,
  cr as L,
  dc as R,
  e0t as z,
  e_n as B,
  eln as V,
  fc as H,
  hc as U,
  iVt as W,
  lc as G,
  mc as K,
  nTn as ce,
  o0t as le,
  oQt as q,
  or as ue,
  pc as de,
  rTn as fe,
  rVt as pe,
  ran as me,
  s$t as J,
  sr as Y,
  uc as X,
  vc as he,
  vj as ge,
  yj as _e,
  zQt as ve,
  zzt as Z,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as ye,
  r as be,
  t as xe,
} from "./copy-generated-image-to-clipboard-c209b02e6c86.js";
function Se(
  e,
  {
    chatGptConversationId: n,
    displaySrc: r,
    hostId: a,
    image: o,
    imageAssetResolver: s,
    intl: c,
    onAddToChat: l,
    onAddedToChat: u,
    onDownloadClick: d,
    onDownloaded: f,
    onOpenedInNewTab: p,
  },
) {
  let h = j(e),
    y = a ?? e.get(B),
    b = e.get(ee, h == null ? null : { kind: `app-server`, conversationId: h }),
    x = b?.hostId === y ? b.environmentId : void 0,
    C = w(o.src),
    T = Ce(o, C, r),
    D = ie({ isAnimated: `isAnimated` in o && o.isAnimated === !0 }),
    O = [];
  O.push({
    id: `open-image-in-new-tab`,
    message: i({
      id: `codex.localConversation.image.contextMenu.openInNewTab`,
      defaultMessage: `Open image in new tab`,
      description: `Context menu action that opens the full-resolution image in a new app tab`,
    }),
    onSelect: () => {
      let t = () => {
        e.get(m).danger(
          c.formatMessage({
            id: `codex.localConversation.image.contextMenu.openFailure`,
            defaultMessage: `Could not open image`,
            description: `Error shown when an image cannot be opened in a new tab`,
          }),
          { errorAnalytics: { toastId: `imageContextMenu.openFailure` } },
        );
      };
      (async () => {
        let n =
          C == null && (!(`kind` in o) || /^https?:/i.test(o.src))
            ? o.src
            : await Y({
                conversationId: h,
                environmentId: x,
                absoluteImageFilePath: C,
                hostId: y,
                imageAssetResolver: s,
                queryClient: e.queryClient,
                src: o.src,
              });
        if (n == null) {
          t();
          return;
        }
        P(e, {
          alt: o.alt,
          attachmentSrc: `kind` in o || C != null ? n : o.src,
          imageAssetResolver: s,
          isAnimated: D.isAnimated,
          openInEditor: !0,
          readOnly: !0,
          ...(!(`kind` in o) && C == null
            ? {
                src: r,
                title: o.tabTitle,
                generatedImages: [o],
                generatedImagesSource: `provided`,
                initialImageId: o.id,
              }
            : {
                src: n,
                downloadSrc: n,
                title: `kind` in o ? o.alt : o.tabTitle,
              }),
        }) && p?.();
      })().catch(t);
    },
  });
  let k = [o.src, r].find((e) => {
    let t = URL.parse(e);
    return t?.protocol === `https:` || t?.protocol === `http:`;
  });
  (k != null &&
    O.push({
      id: `copy-image-address`,
      message: i({
        id: `codex.localConversation.image.contextMenu.copyAddress`,
        defaultMessage: `Copy image address`,
        description: `Context menu action that copies the image's web address`,
      }),
      onSelect: () => {
        t(k);
      },
    }),
    D.canSelect &&
      O.push({
        id: `add-to-chat`,
        message: i({
          id: `codex.localConversation.generatedImage.contextMenu.addToChat`,
          defaultMessage: `Add to chat`,
          description: `Context menu action that attaches an image to the current chat composer`,
        }),
        onSelect: () => {
          if (l?.() === !1) return;
          let t = () => {
            e.get(m).danger(
              c.formatMessage({
                id: `codex.localConversation.imagePlayground.selectFailed`,
                defaultMessage: `Could not select image`,
                description: `Error shown when a generated image could not be added to the composer.`,
              }),
              {
                errorAnalytics: {
                  toastId: `codex.localConversation.imagePlayground.selectFailed`,
                },
              },
            );
          };
          se();
          let i =
            n ??
            (e.value.routeKind === `chatgpt-thread`
              ? e.value.conversationId
              : void 0);
          if (i != null) {
            Y({
              conversationId: h,
              environmentId: x,
              absoluteImageFilePath: C,
              hostId: y,
              imageAssetResolver: s,
              queryClient: e.queryClient,
              src: o.src,
            })
              .then(async (n) => {
                if (n == null) {
                  t();
                  return;
                }
                let { file: r } = U(n, T);
                (await V(e, i, [r], {
                  isTemporaryChat:
                    e.value.routeKind === `chatgpt-thread` &&
                    e.value.conversationId === i &&
                    S(e.value.search ?? ``),
                })) && u?.();
              })
              .catch(t);
            return;
          }
          if (`kind` in o) {
            we(e, {
              absoluteImageFilePath: C,
              displaySrc: r,
              filename: T,
              hostId: y,
              image: o,
              imageAssetResolver: s,
              intl: c,
              onFailure: t,
              onAddedToChat: u,
            });
            return;
          }
          L(e, {
            displaySrc: r,
            hostId: y,
            image: o,
            imageAssetResolver: s,
            onFailure: t,
            queryClient: e.queryClient,
          })
            .then((e) => {
              e && u?.();
            })
            .catch(t);
        },
      }),
    D.canCopy &&
      xe() &&
      O.push({
        id: `copy-image`,
        message: i({
          id: `codex.localConversation.generatedImage.contextMenu.copyImage`,
          defaultMessage: `Copy image`,
          description: `Context menu action that copies an image to the system clipboard`,
        }),
        onSelect: () => {
          (N(e, {
            action: E.CODEX_VISUAL_CONTENT_ACTION_COPY_IMAGE,
            surface: g.CODEX_VISUAL_CONTENT_SURFACE_NATIVE_IMAGE_CONTEXT_MENU,
          }),
            ye({
              conversationId: h,
              environmentId: x,
              filename: T,
              hostId: y,
              imageAssetResolver: s,
              onFailure: () => {
                e.get(m).danger(
                  c.formatMessage({
                    id: `codex.localConversation.image.contextMenu.copyFailure`,
                    defaultMessage: `Could not copy image`,
                    description: `Error shown when an image cannot be copied to the system clipboard`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `codex.localConversation.image.contextMenu.copyFailure`,
                    },
                  },
                );
              },
              queryClient: e.queryClient,
              src: o.src,
            }));
        },
      }));
  let A = C == null ? null : e.get(_, y);
  return (
    C != null &&
      A?.kind === `local` &&
      A.id === y &&
      O.push({
        id: `open-in-file-manager`,
        message: ge(e.get(v)),
        onSelect: () => {
          oe({ cwd: null, hostId: y, path: C, target: `fileManager` });
        },
      }),
    O.push({
      id: `download-a-copy`,
      message: D.downloadCopyLabel,
      onSelect: () => {
        (d?.(),
          N(e, {
            action: E.CODEX_VISUAL_CONTENT_ACTION_SAVE_FILE,
            surface: g.CODEX_VISUAL_CONTENT_SURFACE_NATIVE_IMAGE_CONTEXT_MENU,
          }));
        let t = () => {
          e.get(m).danger(
            c.formatMessage({
              id: `imageSidePanel.downloadFailure`,
              defaultMessage: `Could not download image`,
              description: `Error shown when the image toolbar download fails.`,
            }),
            { errorAnalytics: { toastId: `imageSidePanel.downloadFailure` } },
          );
        };
        (async () => {
          let n =
            C != null || fe(o.src)
              ? await Y({
                  conversationId: h,
                  environmentId: x,
                  absoluteImageFilePath: C,
                  hostId: y,
                  imageAssetResolver: s,
                  queryClient: e.queryClient,
                  src: o.src,
                })
              : o.src;
          (n != null &&
            (await H({
              downloadSrc: n,
              onDownloaded: f,
              suggestedFilename: G(
                c,
                D.downloadExtension ?? X(n) ?? X(o.src) ?? `png`,
              ),
            }))) ||
            t();
        })().catch(t);
      },
    }),
    O
  );
}
function Ce(e, t, n) {
  if (!(`kind` in e)) return I(e);
  let r = (e.filename ?? (t == null ? e.alt.trim() : D(t))) || `image`;
  return /\.[a-z\d]+$/i.test(r) ? r : `${r}.${X(e.src) ?? X(n) ?? `png`}`;
}
function we(
  e,
  {
    absoluteImageFilePath: t,
    displaySrc: r,
    filename: i,
    hostId: a,
    image: o,
    imageAssetResolver: s,
    intl: c,
    onFailure: l,
    onAddedToChat: u,
  },
) {
  let f = o.src.startsWith(`data:image/`) ? o.src : void 0,
    h = j(e),
    g = a;
  if (
    (h == null
      ? e.value.routeKind !== `other` && (g = e.get(B))
      : (g = e.get(p, h)),
    h != null)
  ) {
    let t =
      e.get(pe, [`conversation`, h])?.model ??
      e.get(F, [`conversation`, h])?.model ??
      e.get(T, g)?.getConversation(h)?.latestCollaborationMode.settings.model;
    if (
      e.queryClient
        .getQueriesData({ queryKey: [...d, g] })
        .flatMap(([, e]) => e?.data ?? [])
        .find(({ model: e }) => e === t)
        ?.inputModalities.includes(`image`) === !1
    ) {
      e.get(m).danger(
        c.formatMessage({
          id: `composer.imageInputsUnsupported`,
          defaultMessage: `This model does not support image inputs. Try a different model`,
          description: `Toast shown when a user tries to add images for a text-only model`,
        }),
        { errorAnalytics: { toastId: `composer.imageInputsUnsupported` } },
      );
      return;
    }
  }
  let _ = (e) => {
    l();
  };
  if (f != null)
    try {
      Q(e, g, f);
    } catch (e) {
      _(e);
      return;
    }
  let v = n(),
    y = e.get(q) === `cloud` || f == null;
  if (
    (J(e, (e) => {
      e.imageAttachments.push({
        filename: i,
        id: v,
        localPath: a === g ? (t ?? void 0) : void 0,
        previewSrc: f ?? r,
        src: f ?? o.src,
        uploadStatus: y ? `uploading` : `idle`,
      });
    }),
    !y)
  ) {
    u?.();
    return;
  }
  let b = z(e, { hostId: g, id: v }),
    x = (t) => {
      b.isPending() &&
        (b.fail(),
        J(e, (e) => {
          ((e.imageAttachments = e.imageAttachments.filter((e) => e.id !== v)),
            (e.imageCommentDrafts = e.imageCommentDrafts.filter(
              (e) => e.attachmentId !== v,
            )));
        }),
        _(t));
    };
  (async () => {
    let n =
      f ??
      (await Y({
        conversationId: h,
        absoluteImageFilePath: t,
        hostId: a,
        imageAssetResolver: s,
        queryClient: e.queryClient,
        src: o.src,
      }));
    if (!b.isPending()) return;
    if (n == null) {
      x();
      return;
    }
    f ?? Q(e, g, n);
    let r = e.get(q) === `cloud`;
    if (
      (J(e, (e) => {
        let t = e.imageAttachments.find((e) => e.id === v);
        t != null &&
          ((t.src = n),
          (t.previewSrc = n),
          (t.uploadSrc = n),
          (t.uploadStatus = r ? `uploading` : `idle`));
      }),
      r)
    ) {
      let t = await K({ dataUrl: n, filename: i });
      if (!b.isPending()) return;
      J(e, (e) => {
        let n = e.imageAttachments.find((e) => e.id === v);
        n != null && Object.assign(n, t);
      });
    }
    (b.succeed(), u?.());
  })().catch(x);
}
function Q(e, t, n) {
  j(e);
}
function $() {
  return ($ = e(() => {
    (a(),
      y(),
      o(),
      s(),
      te(),
      h(),
      ae(),
      C(),
      ne(),
      ve(),
      me(),
      W(),
      le(),
      de(),
      l(),
      Z(),
      b(),
      k(),
      R(),
      M(),
      x(),
      c(),
      O(),
      A(),
      u(),
      _e(),
      re(),
      he(),
      ce(),
      f(),
      r(),
      be(),
      ue());
  }))();
}
export { $ as n, Se as t };
//# sourceMappingURL=generated-image-context-menu-dc7998d82da8.js.map
