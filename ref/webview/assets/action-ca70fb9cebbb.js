import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  $S as r,
  Bvt as i,
  D$ as a,
  Din as o,
  FE as s,
  GJt as c,
  GS as l,
  Gvt as u,
  Hcn as d,
  IE as f,
  KJt as p,
  L7t as m,
  LE as h,
  ME as g,
  Nin as _,
  Oin as v,
  P$ as y,
  P4 as b,
  P7t as x,
  PE as S,
  QJt as C,
  QMt as w,
  QT as T,
  Qpt as ee,
  RE as E,
  Rin as te,
  UPt as D,
  US as ne,
  Ucn as O,
  XT as re,
  YPt as ie,
  YS as k,
  ZJt as A,
  ZRt as j,
  ZS as ae,
  _7t as M,
  an as oe,
  cfn as N,
  cft as se,
  dc as P,
  eC as F,
  eln as I,
  f7t as ce,
  fc as le,
  iFt as ue,
  ikt as L,
  jdn as de,
  m7t as fe,
  mkt as pe,
  oft as R,
  on as z,
  rFt as B,
  rMt as V,
  rkt as H,
  s6 as me,
  sfn as U,
  tC as W,
  tFt as he,
  tNt as G,
  udn as K,
  vtt as q,
  y7t as J,
} from "./app-shared-122c56612a72.js";
import {
  Akn as ge,
  Ckn as _e,
  FEt as ve,
  Hkn as ye,
  Kkn as be,
  MEt as xe,
  N2 as Se,
  Nbn as Ce,
  P2 as Y,
  Ubn as we,
  Ucn as Te,
  Wxn as Ee,
  XFt as De,
  Xkn as Oe,
  YFt as ke,
  aTn as Ae,
  bX as je,
  bcn as Me,
  bdn as Ne,
  cAn as Pe,
  iAn as Fe,
  jcn as Ie,
  mkn as Le,
  nTn as Re,
  uAn as ze,
  vdn as Be,
  xdn as Ve,
  yX as He,
  ydn as Ue,
  zkn as We,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as Ge,
  t as Ke,
} from "./chatgpt-personalization-route-36526df91ee9.js";
import {
  a as qe,
  i as Je,
  n as Ye,
  o as Xe,
  r as Ze,
  s as Qe,
  t as $e,
} from "./state-31928e383302.js";
import {
  c as et,
  d as tt,
  n as nt,
  p as rt,
  s as it,
  t as at,
} from "./details-cache-29735f8173da.js";
import {
  E as ot,
  T as st,
  _ as ct,
  a as lt,
  f as ut,
  g as dt,
  h as ft,
  i as pt,
  m as mt,
  n as ht,
  o as gt,
  p as _t,
  r as vt,
  s as yt,
  t as bt,
  v as xt,
  w as St,
  y as Ct,
} from "./virtual_try_on-cdaa68f9a995.js";
async function wt(e, { context: t, product: r, prompt: i, request: a }) {
  let o = t.conversationId,
    s = a.controller.signal,
    c = async () => {
      (await e.when(
        (e) => e.get(Et, o) !== a.id || (!e.get(Me, o) && !ze(e.get(Fe, o))),
      ),
        s.throwIfAborted());
    };
  await c();
  let l = performance.now(),
    u = {
      conversationId: e.get(ge, o) ?? void 0,
      messageId: t.messageId,
      productId: r.id ?? void 0,
      requestId: a.id,
    };
  n(e, yt, u);
  let d = `failure`;
  try {
    let n = await Tt(r, s);
    await c();
    let l = e.get(Ie, o),
      u = e.query.getData(Ce),
      f =
        u?.versionOptions?.[0]?.modelSlugByLane.instant ??
        u?.options.find((e) => e.lane === `instant`)?.slug,
      p = t.productReference,
      m = p == null ? -1 : Le(p).findIndex((e) => e.id === r.id),
      h = { interrupted: !1 };
    ((a.hasSubmitted = !0), e.set(Dt, o, r.id ?? null), e.set(Me, o, !0));
    let g;
    try {
      g = await ve(e, {
        attachments: [n],
        conversationId: o,
        conversationOrigin: t.conversationOrigin,
        isTemporaryChat: t.isTemporaryChat,
        model: f ?? l.slug,
        thinkingEffort: f == null ? l.thinkingEffort : void 0,
        projectId: e.get(Oe, o),
        tppExecutionTarget: e.get(Pe, o),
        prompt: i,
        onCompletion: (e) => {
          h.interrupted = e === `interrupted`;
        },
        messageMetadata: {
          vto_product_ids: [r.id ?? ``],
          shopping_product_selection: {
            products: [de().parse(JSON.parse(JSON.stringify(r)))],
            sources:
              t.messageId != null && typeof p?.start_idx == `number` && m >= 0
                ? [
                    {
                      product_id: r.id ?? ``,
                      source_message_id: t.messageId,
                      content_reference_start_index: p.start_idx,
                      product_index: m,
                    },
                  ]
                : [],
          },
        },
        startupSignal: s,
      });
    } finally {
      e.set(Me, o, !1);
    }
    if (g == null) return d;
    await e.when((e) => !ze(e.get(Fe, o)));
    let _ = e.get(be, o),
      v = e.get(We, o);
    for (; v != null && _ != null; ) {
      let e = _[v];
      if (e == null || e.message?.author.role === `user`) break;
      let t = e.message;
      if (
        t?.status === `finished_successfully` &&
        t.content.content_type === `multimodal_text` &&
        t.content.parts.some(
          (e) =>
            typeof e != `string` &&
            `content_type` in e &&
            e.content_type === `image_asset_pointer` &&
            e.asset_pointer,
        )
      ) {
        d = `success`;
        break;
      }
      v = e.parent ?? null;
    }
    return (
      d !== `success` &&
        (e.get(ye, o) || h.interrupted) &&
        e.get(Fe, o) !== `error` &&
        (d = `cancelled`),
      d
    );
  } catch (e) {
    if (s.aborted || (e instanceof DOMException && e.name === `AbortError`))
      return ((d = `cancelled`), d);
    throw e;
  } finally {
    (e.set(Dt, o, null),
      n(e, lt, {
        ...u,
        durationMs: V(Math.max(0, performance.now() - l), `round`),
        outcome: {
          success: gt.VIRTUAL_TRY_ON_GENERATION_OUTCOME_SUCCESS,
          cancelled: gt.VIRTUAL_TRY_ON_GENERATION_OUTCOME_CANCELLED,
          failure: gt.VIRTUAL_TRY_ON_GENERATION_OUTCOME_FAILURE,
        }[d],
        failureCategory:
          d === `failure` ? pt.VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNKNOWN : void 0,
      }));
  }
}
async function Tt(e, t) {
  let n = tt(e);
  for (let r of e.image_urls ?? [])
    if (!n.includes(r)) {
      t.throwIfAborted();
      try {
        if (r.startsWith(`sediment://`) || r.startsWith(`file-service://`))
          return {
            id: r.replace(/^(?:sediment|file-service):\/\//, ``),
            height: 0,
            width: 0,
            size: 0,
            mimeType: `image/png`,
            name: `virtual-try-on-product.png`,
          };
        let e = await i.safePost(`/files/import_image`, {
          requestBody: {
            content_url: r.replace(/^http:\/\//, `https://`),
            upload_source: `shopping_virtual_try_on`,
          },
          signal: t,
        });
        return {
          id: e.file_id,
          height: e.height,
          width: e.width,
          size: e.size_bytes,
          mimeType: `image/png`,
          name: `virtual-try-on-product.png`,
        };
      } catch (n) {
        if ((t.throwIfAborted(), r === e.image_urls?.at(-1))) throw n;
      }
    }
  throw Error(`No product image available for virtual try-on`);
}
var Et, Dt;
function Ot() {
  return (Ot = e(() => {
    (ee(),
      ot(),
      ce(),
      _e(),
      K(),
      Te(),
      we(),
      u(),
      Ee(),
      xe(),
      j(),
      p(),
      y(),
      (Et = m(a, (e) => null)),
      (Dt = m(c, (e) => null)));
  }))();
}
var kt;
function At() {
  return (At = e(() => {
    kt =
      `` + new URL(`onboarding-clothes-6cb8c3047f30.png`, import.meta.url).href;
  }))();
}
var X;
function jt() {
  return (jt = e(() => {
    (v(),
      (X = o({
        photosSaved: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.toast.photos_saved`,
          defaultMessage: `Photos saved for future try-ons. Manage in <settings>Settings</settings>.`,
          description: `Success toast after a shopper finishes virtual try-on setup on ChatGPT web with a selfie and optionally a full-frame photo. Reassures them that the photos are saved for later try-ons. The <settings> tag wraps a link to Personalization settings where they can change or remove their reference photos. Keep the toast concise.`,
        },
        takeSelfie: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.camera.button.take_selfie`,
          defaultMessage: `Take a selfie`,
          description: `Primary button on the welcome screen of virtual try-on setup on ChatGPT web, and the accessible title of its camera view. Opens the shopper's webcam so they can take their face reference photo. The alternative button is Choose a selfie. Keep this action label short.`,
        },
        saveFailed: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.toast.save_failed`,
          defaultMessage: `We couldn’t save your photo. Please try again.`,
          description: `Actionable error toast shown when saving a face or optional full-body reference photo fails during virtual try-on setup on ChatGPT web. The shopper can choose the photo again to retry.`,
        },
        welcomeTitle: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.welcome.title.preview`,
          defaultMessage: `See it on you`,
          description: `Welcome heading in the virtual try-on setup modal on ChatGPT web, opened from a shopping product's Try on action. Invites shoppers to preview the selected clothing on themselves using a reference photo; it refers to the clothing. Short centered headline above the camera and upload choices.`,
        },
        welcomeDescription: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.welcome.description.chatgpt_images`,
          defaultMessage: `Try on thousands of styles with ChatGPT images`,
          description: `Centered supporting copy in the virtual try-on welcome modal on ChatGPT web, opened from a shopping product's Try on action. Invites shoppers to preview many clothing styles using ChatGPT image generation and their reference photo. Styles refers to clothing styles. Keep ChatGPT as the product name. Concise, inviting body copy.`,
        },
        uploadSelfie: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.welcome.button.upload_selfie`,
          defaultMessage: `Choose a selfie`,
          description: `Secondary button on the welcome screen of virtual try-on setup on ChatGPT web. Opens the device file picker to choose a face reference photo instead of taking one with the webcam. Short action label beside the alternative Take a selfie.`,
        },
        changeSelfie: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.selfie.button.change`,
          defaultMessage: `Change selfie`,
          description: `Accessible label for the clickable selfie thumbnail on the optional full-frame-photo step of virtual try-on setup on ChatGPT web. Opens the file picker to replace the face photo without leaving this step.`,
        },
        optionalBadge: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.body.badge.optional`,
          defaultMessage: `Optional`,
          description: `Small badge above Finish with a full-frame photo in the second step of virtual try-on setup on ChatGPT web. Clarifies that the shopper may continue using only the selfie they already selected. Keep this label very short.`,
        },
        fullFrameTitle: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.full_frame.title.finish`,
          defaultMessage: `Finish with a full-frame photo`,
          description: `Heading in the optional second step of virtual try-on setup on ChatGPT web after the shopper has selected a selfie. A full-frame photo means a picture showing their entire body. They can upload one or choose Try on now to continue without it.`,
        },
        fullFrameDescription: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.full_frame.description.accuracy`,
          defaultMessage: `Get a more accurate view of how clothes might look and fit`,
          description: `Supporting copy on the optional full-frame-photo step of virtual try-on setup on ChatGPT web, shown after a shopper selects a selfie. Explains that a photo showing their entire body improves the visual preview of clothing appearance and fit. The shopper can choose a photo or continue with their selfie. This is a visual preview, not a guarantee of physical fit. No terminal punctuation.`,
        },
        uploadFullFrame: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.full_frame.button.choose_photo`,
          defaultMessage: `Choose photo`,
          description: `Primary button in the optional second step of virtual try-on setup on ChatGPT web. Opens the device file picker for a photo showing the shopper's entire body; after saving it, virtual try-on starts immediately. The alternative Try on now continues with only their selfie. Short action label.`,
        },
        tryOnNow: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.full_frame.button.try_on`,
          defaultMessage: `Try on now`,
          description: `Secondary button in the optional full-frame-photo step of virtual try-on setup on ChatGPT web. Saves the selected selfie and starts generating the selected clothing on the shopper, without adding an optional full-frame photo. Short action label; now refers to proceeding without selecting another photo.`,
        },
        photosLoading: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.likeness_loading`,
          defaultMessage: `Checking your saved photos…`,
          description: `Accessible loading status in the virtual try-on setup modal on ChatGPT web while the shopper's existing face and full-body reference photos are being checked. Reassuring short status displayed alongside a spinner.`,
        },
        photosLoadFailed: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.likeness_load_failed`,
          defaultMessage: `We couldn’t check your saved photos. Please try again.`,
          description: `Actionable error message in the virtual try-on setup modal on ChatGPT web when the shopper's existing reference photos cannot be loaded. A Retry button immediately below lets them try the request again.`,
        },
        retryLoadingPhotos: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.likeness_retry`,
          defaultMessage: `Retry`,
          description: `Short button label in the virtual try-on setup modal on ChatGPT web after loading the shopper's saved reference photos fails. Clicking retries the saved-photo request.`,
        },
        faceFileInputLabel: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.face.file_input_label`,
          defaultMessage: `Choose a face photo`,
          description: `Screen-reader-only label for the image file input in the first step of virtual try-on setup on ChatGPT web. Selecting a photo immediately advances to the optional full-body step while preparing the face preview and saving the reference photo in the background.`,
        },
        bodyFileInputLabel: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.body.file_input_label`,
          defaultMessage: `Choose a full-body photo`,
          description: `Screen-reader-only label for the image file input in the optional full-body step of virtual try-on setup on ChatGPT web. Selecting a photo saves it as the shopper's full-body clothing reference.`,
        },
        cameraPreview: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.camera.preview.label`,
          defaultMessage: `Camera preview`,
          description: `Accessible label for the live, muted selfie camera preview in the virtual try-on setup modal on ChatGPT web. Shoppers see this after choosing Take a selfie and can use the separate shutter button to capture a reference photo. Keep the label short.`,
        },
        cameraStarting: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.camera.status.starting`,
          defaultMessage: `Starting camera…`,
          description: `Screen-reader status announced while ChatGPT web is opening the shopper's camera in the virtual try-on setup modal after they choose Take a selfie. The shutter is unavailable until the live preview is ready. Keep this status concise.`,
        },
        cameraPermissionDenied: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.camera.error.permission_denied`,
          defaultMessage: `Allow camera access in your browser, or go back to upload a selfie`,
          description: `Error shown in the ChatGPT web virtual try-on selfie camera when browser permissions block access. Reassure the shopper that they can allow access in browser settings or use the Back button to return to the welcome screen and use the Choose a selfie button. This is short body text within the camera preview.`,
        },
        cameraUnavailable: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.camera.error.unavailable`,
          defaultMessage: `We couldn’t access your camera. Go back to upload a selfie.`,
          description: `Error shown in the ChatGPT web virtual try-on selfie camera when no camera is available or the camera cannot start. Reassure the shopper that the Back button returns to the welcome screen, where Choose a selfie provides an alternative. This is short body text within the camera preview.`,
        },
        cameraCaptureFailed: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.camera.error.capture_failed`,
          defaultMessage: `We couldn’t take your photo. Please try again.`,
          description: `Recoverable error shown above the shutter in the ChatGPT web virtual try-on selfie camera when a photo cannot be captured from the live preview. The shopper can press the shutter again. This is concise, reassuring body text, not an upload error.`,
        },
        capturePhoto: {
          id: `chatgpt.shopping.virtual_try_on.onboarding.camera.button.capture`,
          defaultMessage: `Take photo`,
          description: `Accessible label for the circular shutter button in the ChatGPT web virtual try-on selfie camera. Pressing it captures a local preview of the current camera frame, then advances to the optional full-frame photo step. The selfie is saved only when the shopper proceeds to try on. Keep the action label short.`,
        },
      })));
  }))();
}
function Mt(e) {
  let t = (0, It.c)(16),
    { onCapture: n, isDisabled: r } = e,
    i = (0, Lt.useRef)(null),
    a = (0, Lt.useRef)(null),
    [o, s] = (0, Lt.useState)(`starting`),
    [c, l] = (0, Lt.useState)(!1),
    [u, d] = (0, Lt.useState)(!1),
    f,
    p;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = () => {
        let e = !1,
          t,
          n = () => {
            e || (Pt(t), (a.current = null), s(`unavailable`));
          };
        return (
          (async () => {
            if (!navigator.mediaDevices?.getUserMedia) {
              s(`unavailable`);
              return;
            }
            try {
              if (
                ((t = await navigator.mediaDevices.getUserMedia({
                  audio: !1,
                  video: {
                    facingMode: `user`,
                    width: { ideal: 1280 },
                    height: { ideal: 1600 },
                  },
                })),
                e || i.current == null)
              ) {
                Pt(t);
                return;
              }
              ((a.current = t),
                t.getVideoTracks().forEach((e) => {
                  e.addEventListener(`ended`, n);
                }),
                (i.current.srcObject = t),
                await i.current.play());
            } catch (n) {
              let r = n;
              e ||
                (Pt(t),
                (a.current = null),
                s(
                  r instanceof Error &&
                    (r.name === `NotAllowedError` || r.name === `SecurityError`)
                    ? `permission_denied`
                    : `unavailable`,
                ));
            }
          })(),
          () => {
            ((e = !0),
              t?.getVideoTracks().forEach((e) => {
                e.removeEventListener(`ended`, n);
              }),
              Pt(t),
              a.current === t && (a.current = null));
          }
        );
      }),
      (p = []),
      (t[0] = f),
      (t[1] = p))
    : ((f = t[0]), (p = t[1])),
    (0, Lt.useEffect)(f, p));
  let m;
  t[2] !== o || t[3] !== c || t[4] !== r || t[5] !== n
    ? ((m = async () => {
        let e = i.current,
          t = a.current;
        if (o !== `ready` || c || r || e == null || t == null) return;
        (l(!0), d(!1), e.pause());
        let u = () => {
            a.current === t &&
              (l(!1),
              e.play().catch(() => {
                a.current === t &&
                  (Pt(t), (a.current = null), s(`unavailable`));
              }));
          },
          f;
        try {
          f = await Ft(e);
        } catch {
          a.current === t && (d(!0), u());
          return;
        }
        if (a.current === t) {
          try {
            await n(f);
          } catch {
            u();
            return;
          }
          (Pt(t), a.current === t && (a.current = null));
        }
      }),
      (t[2] = o),
      (t[3] = c),
      (t[4] = r),
      (t[5] = n),
      (t[6] = m))
    : (m = t[6]);
  let h = m,
    g;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => {
        let e = i.current;
        a.current != null &&
          e != null &&
          e.videoWidth > 0 &&
          e.videoHeight > 0 &&
          s(`ready`);
      }),
      (t[7] = g))
    : (g = t[7]);
  let _;
  t[8] === h ? (_ = t[9]) : ((_ = () => void h()), (t[8] = h), (t[9] = _));
  let v;
  return (
    t[10] !== o || t[11] !== u || t[12] !== c || t[13] !== r || t[14] !== _
      ? ((v = (0, Z.jsx)(Nt, {
          cameraStatus: o,
          isCapturing: c,
          isDisabled: r,
          captureFailed: u,
          videoRef: i,
          onReady: g,
          onCapture: _,
        })),
        (t[10] = o),
        (t[11] = u),
        (t[12] = c),
        (t[13] = r),
        (t[14] = _),
        (t[15] = v))
      : (v = t[15]),
    v
  );
}
function Nt(e) {
  let t = (0, It.c)(29),
    {
      cameraStatus: n,
      isCapturing: r,
      isDisabled: i,
      captureFailed: a,
      videoRef: o,
      onReady: c,
      onCapture: l,
    } = e,
    u = te(),
    d;
  t[0] === u
    ? (d = t[1])
    : ((d = u.formatMessage(X.cameraPreview)), (t[0] = u), (t[1] = d));
  let f;
  t[2] !== c || t[3] !== d || t[4] !== o
    ? ((f = (0, Z.jsx)(`video`, {
        ref: o,
        className: `h-full w-full -scale-x-100 object-cover`,
        autoPlay: !0,
        muted: !0,
        playsInline: !0,
        "aria-label": d,
        onCanPlay: c,
      })),
      (t[2] = c),
      (t[3] = d),
      (t[4] = o),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] === n
    ? (p = t[7])
    : ((p =
        n === `starting` &&
        (0, Z.jsxs)(`div`, {
          role: `status`,
          className: `absolute inset-0 flex items-center justify-center gap-2 text-secondary`,
          children: [
            (0, Z.jsx)(s, {}),
            (0, Z.jsx)(`span`, {
              className: `sr-only`,
              children: (0, Z.jsx)(_, { ...X.cameraStarting }),
            }),
          ],
        })),
      (t[6] = n),
      (t[7] = p));
  let m;
  t[8] === n
    ? (m = t[9])
    : ((m =
        (n === `permission_denied` || n === `unavailable`) &&
        (0, Z.jsx)(`div`, {
          role: `alert`,
          className: `absolute inset-0 flex items-center justify-center bg-surface-secondary p-8 text-center text-secondary`,
          children:
            n === `permission_denied`
              ? (0, Z.jsx)(_, { ...X.cameraPermissionDenied })
              : (0, Z.jsx)(_, { ...X.cameraUnavailable }),
        })),
      (t[8] = n),
      (t[9] = m));
  let h;
  t[10] !== f || t[11] !== p || t[12] !== m
    ? ((h = (0, Z.jsxs)(`div`, {
        className: `relative aspect-square overflow-hidden rounded-xl bg-surface-secondary`,
        children: [f, p, m],
      })),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h))
    : (h = t[13]);
  let v;
  t[14] === a
    ? (v = t[15])
    : ((v =
        a &&
        (0, Z.jsx)(`p`, {
          role: `alert`,
          className: `text-center text-sm text-danger`,
          children: (0, Z.jsx)(_, { ...X.cameraCaptureFailed }),
        })),
      (t[14] = a),
      (t[15] = v));
  let y = n !== `ready` || r || i,
    b;
  t[16] === u
    ? (b = t[17])
    : ((b = u.formatMessage(X.capturePhoto)), (t[16] = u), (t[17] = b));
  let x;
  t[18] === r
    ? (x = t[19])
    : ((x = r ? (0, Z.jsx)(s, {}) : null), (t[18] = r), (t[19] = x));
  let S;
  t[20] !== l || t[21] !== y || t[22] !== b || t[23] !== x
    ? ((S = (0, Z.jsx)(`div`, {
        className: `flex justify-center`,
        children: (0, Z.jsx)(g, {
          color: `primary`,
          size: `iconLarge`,
          radius: `full`,
          disabled: y,
          "aria-label": b,
          onClick: l,
          children: x,
        }),
      })),
      (t[20] = l),
      (t[21] = y),
      (t[22] = b),
      (t[23] = x),
      (t[24] = S))
    : (S = t[24]);
  let C;
  return (
    t[25] !== S || t[26] !== h || t[27] !== v
      ? ((C = (0, Z.jsxs)(`div`, {
          className: `flex min-h-0 flex-col gap-5`,
          children: [h, v, S],
        })),
        (t[25] = S),
        (t[26] = h),
        (t[27] = v),
        (t[28] = C))
      : (C = t[28]),
    C
  );
}
function Pt(e) {
  e?.getTracks().forEach((e) => e.stop());
}
async function Ft(e) {
  let t = document.createElement(`canvas`);
  ((t.width = e.videoWidth), (t.height = e.videoHeight));
  let n = t.getContext(`2d`);
  if (n == null || t.width === 0 || t.height === 0)
    throw Error(`Cannot capture an empty camera frame`);
  (n.translate(t.width, 0), n.scale(-1, 1), n.drawImage(e, 0, 0));
  let r = await new Promise((e) => {
    t.toBlob(e, `image/jpeg`, 0.92);
  });
  if (r == null) throw Error(`Could not encode the camera photo`);
  return new File([r], `virtual-try-on-selfie.jpg`, { type: `image/jpeg` });
}
var It, Lt, Z;
function Rt() {
  return (Rt = e(() => {
    ((It = U()), (Lt = N()), v(), S(), f(), jt(), (Z = I()));
  }))();
}
function zt(e) {
  let t = (0, Ht.c)(85),
    {
      step: n,
      selfieUrl: i,
      submissionKind: a,
      isPreparingPhoto: o,
      isSavingSelfie: c,
      isLoading: u,
      hasLoadError: f,
      hasFailedBodyUpload: p,
      onRetryBodyUpload: m,
      onRetry: v,
      onSelfiePreviewError: y,
      onTakeSelfie: x,
      onBack: S,
      onSelectPhoto: C,
      onPhotoSelectionCancelled: w,
      onComplete: T,
      onOpened: ee,
      onClose: E,
    } = e,
    D = te(),
    O = (0, Ut.useId)(),
    ie = (0, Ut.useRef)(null),
    k = (0, Ut.useRef)(null),
    A = a != null,
    j = A || o || u || f,
    M = j || c,
    N;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Q.jsx)(`span`, {
        "aria-hidden": `true`,
        className: `flex size-full shrink-0 items-center justify-center rounded-full bg-background-secondary-soft text-tertiary`,
        children: (0, Q.jsx)(s, {}),
      })),
      (t[0] = N))
    : (N = t[0]);
  let se = N,
    P;
  t[1] === D
    ? (P = t[2])
    : ((P = D.formatMessage({
        id: `shopping.virtualTryOn.onboarding.back`,
        defaultMessage: `Back`,
        description: `Button returning from the selfie camera or full-body-photo step to virtual try-on setup's welcome screen`,
      })),
      (t[1] = D),
      (t[2] = P));
  let I = P,
    ce = n === `body` ? `photoSetup` : `chatgpt`,
    le = n === `body` ? 430 : void 0,
    ue;
  t[3] === ee
    ? (ue = t[4])
    : ((ue = { onOpenAutoFocus: ee }), (t[3] = ee), (t[4] = ue));
  let L;
  t[5] !== A || t[6] !== E
    ? ((L = (e) => {
        !e && !A && E();
      }),
      (t[5] = A),
      (t[6] = E),
      (t[7] = L))
    : (L = t[7]);
  let de = n === `body` ? `h-135 gap-4 px-6 py-10 sm:px-10` : `gap-5`,
    fe;
  t[8] === de
    ? (fe = t[9])
    : ((fe = d(`min-h-0 select-none`, de)), (t[8] = de), (t[9] = fe));
  let pe = n === `body` ? `chatgpt` : `default`,
    R = A || o || u,
    z;
  t[10] !== j || t[11] !== T || t[12] !== n
    ? ((z = (e) => {
        (e.preventDefault(), n === `body` && !j && T());
      }),
      (t[10] = j),
      (t[11] = T),
      (t[12] = n),
      (t[13] = z))
    : (z = t[13]);
  let B;
  t[14] !== I || t[15] !== A || t[16] !== S || t[17] !== n
    ? ((B =
        n !== `welcome` &&
        (0, Q.jsx)(`div`, {
          className: d(
            `flex items-center`,
            n === `body` && `absolute start-2 top-2`,
          ),
          children: (0, Q.jsx)(re, {
            tooltipContent: I,
            children: (0, Q.jsx)(g, {
              color: `ghost`,
              size: `iconCircle`,
              disabled: A,
              "aria-label": I,
              onClick: S,
              children: n === `body` ? (0, Q.jsx)(me, {}) : (0, Q.jsx)(b, {}),
            }),
          }),
        })),
      (t[14] = I),
      (t[15] = A),
      (t[16] = S),
      (t[17] = n),
      (t[18] = B))
    : (B = t[18]);
  let V;
  t[19] !== j ||
  t[20] !== p ||
  t[21] !== D ||
  t[22] !== u ||
  t[23] !== o ||
  t[24] !== m ||
  t[25] !== C ||
  t[26] !== y ||
  t[27] !== x ||
  t[28] !== M ||
  t[29] !== i ||
  t[30] !== n ||
  t[31] !== a
    ? ((V =
        n === `camera`
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(F, {
                  className: `sr-only`,
                  children: (0, Q.jsx)(_, { ...X.takeSelfie }),
                }),
                (0, Q.jsx)(r, {
                  className: `sr-only`,
                  children: (0, Q.jsx)(_, { ...X.cameraPreview }),
                }),
                (0, Q.jsx)(Mt, {
                  isDisabled: M,
                  onCapture: (e) => C(e, `self`, `camera`),
                }),
              ],
            })
          : (0, Q.jsxs)(`div`, {
              className: d(
                `flex flex-col`,
                n === `body` ? `flex-1 gap-10` : `gap-8`,
              ),
              children: [
                n === `welcome`
                  ? (0, Q.jsx)(`img`, {
                      src: kt,
                      alt: ``,
                      className: `aspect-video w-full object-cover`,
                    })
                  : (0, Q.jsxs)(`div`, {
                      className: `relative mx-auto flex h-35 w-62 max-w-full shrink-0 items-center`,
                      children: [
                        (0, Q.jsx)(re, {
                          tooltipContent: D.formatMessage(X.changeSelfie),
                          children: (0, Q.jsx)(`button`, {
                            type: `button`,
                            className: `relative z-10 flex aspect-square w-35 min-w-0 cursor-interaction items-center justify-center overflow-hidden rounded-full bg-background-secondary-soft focus-visible:outline focus-visible:outline-ring`,
                            disabled: M,
                            "aria-label": D.formatMessage(X.changeSelfie),
                            onClick: () => ie.current?.click(),
                            children: (0, Q.jsx)(He, {
                              alt: ``,
                              name: null,
                              size: `fill`,
                              src: i,
                              fallback:
                                o || u
                                  ? se
                                  : (0, Q.jsx)(`span`, {
                                      "aria-hidden": `true`,
                                      className: `block size-full rounded-full bg-background-secondary-soft`,
                                    }),
                              loadingFallback: se,
                              onImageError: y,
                            }),
                          }),
                        }),
                        (0, Q.jsx)(`div`, {
                          "aria-hidden": `true`,
                          className: `-ms-8 flex aspect-square w-35 min-w-0 items-center justify-center rounded-full border-4 border-surface bg-background-secondary-soft text-tertiary`,
                          children: (0, Q.jsx)(h, {
                            className: `size-20`,
                            asset: oe,
                          }),
                        }),
                      ],
                    }),
                (0, Q.jsxs)(`div`, {
                  className: d(
                    `flex flex-col`,
                    n === `body` ? `flex-1 justify-between gap-6` : `gap-8`,
                  ),
                  children: [
                    (0, Q.jsxs)(`div`, {
                      className: d(
                        `flex flex-col items-center`,
                        n === `body` ? `gap-2` : `gap-3`,
                      ),
                      children: [
                        n === `body` &&
                          (0, Q.jsx)(ke, {
                            variant: `outlinePill`,
                            children: (0, Q.jsx)(_, { ...X.optionalBadge }),
                          }),
                        (0, Q.jsx)(l, {
                          className: `text-center`,
                          titleSize: n === `body` ? `lg` : `dialog`,
                          titleClassName:
                            n === `body` ? `text-balance` : void 0,
                          subtitleTone: n === `body` ? `secondary` : `tertiary`,
                          subtitleClassName:
                            n === `body` ? `mt-1.5 text-balance` : void 0,
                          title: (0, Q.jsx)(F, {
                            children:
                              n === `welcome`
                                ? (0, Q.jsx)(_, { ...X.welcomeTitle })
                                : (0, Q.jsx)(_, { ...X.fullFrameTitle }),
                          }),
                          subtitle: (0, Q.jsx)(r, {
                            children:
                              n === `welcome`
                                ? (0, Q.jsx)(_, { ...X.welcomeDescription })
                                : (0, Q.jsx)(_, { ...X.fullFrameDescription }),
                          }),
                        }),
                      ],
                    }),
                    (0, Q.jsx)(`div`, {
                      className: d(
                        `flex flex-col gap-3`,
                        n === `body` && `mt-auto`,
                      ),
                      children:
                        n === `welcome`
                          ? (0, Q.jsxs)(Q.Fragment, {
                              children: [
                                (0, Q.jsx)(g, {
                                  color: `primary`,
                                  size: `beaconAction`,
                                  radius: `full`,
                                  disabled: M,
                                  onClick: x,
                                  children: (0, Q.jsx)(_, { ...X.takeSelfie }),
                                }),
                                (0, Q.jsx)(g, {
                                  color: `secondary`,
                                  size: `beaconAction`,
                                  radius: `full`,
                                  disabled: M,
                                  loading: o,
                                  onClick: () => ie.current?.click(),
                                  children: (0, Q.jsx)(_, {
                                    ...X.uploadSelfie,
                                  }),
                                }),
                              ],
                            })
                          : (0, Q.jsxs)(Q.Fragment, {
                              children: [
                                (0, Q.jsx)(g, {
                                  className: `h-10.5 justify-center`,
                                  color: `primary`,
                                  size: `dialogAction`,
                                  radius: `full`,
                                  disabled: j,
                                  loading: a === `full_body_likeness`,
                                  onClick: () => (p ? m() : k.current?.click()),
                                  children: p
                                    ? (0, Q.jsx)(_, {
                                        id: `chatgpt.shopping.virtual_try_on.onboarding.body_photo.retry`,
                                        defaultMessage: `Retry saving photo`,
                                        description: `Button that retries saving the selected full-body reference photo after upload failed, without reopening the file picker`,
                                      })
                                    : (0, Q.jsx)(_, { ...X.uploadFullFrame }),
                                }),
                                (0, Q.jsx)(g, {
                                  className: `h-10.5 justify-center`,
                                  type: `submit`,
                                  color: `outlineSurface`,
                                  size: `dialogAction`,
                                  radius: `full`,
                                  disabled: j,
                                  loading: a === `self`,
                                  children: (0, Q.jsx)(_, { ...X.tryOnNow }),
                                }),
                              ],
                            }),
                    }),
                  ],
                }),
              ],
            })),
      (t[19] = j),
      (t[20] = p),
      (t[21] = D),
      (t[22] = u),
      (t[23] = o),
      (t[24] = m),
      (t[25] = C),
      (t[26] = y),
      (t[27] = x),
      (t[28] = M),
      (t[29] = i),
      (t[30] = n),
      (t[31] = a),
      (t[32] = V))
    : (V = t[32]);
  let H;
  t[33] !== u || t[34] !== o
    ? ((H =
        (u || o) &&
        (0, Q.jsxs)(`div`, {
          role: `status`,
          className: `flex items-center justify-center gap-2 text-sm text-secondary`,
          children: [
            (0, Q.jsx)(s, {}),
            u
              ? (0, Q.jsx)(_, { ...X.photosLoading })
              : (0, Q.jsx)(_, {
                  id: `shopping.virtualTryOn.onboarding.preparing`,
                  defaultMessage: `Preparing your photo…`,
                  description: `Loading status while the selected virtual try-on selfie is converted and its preview is prepared`,
                }),
          ],
        })),
      (t[33] = u),
      (t[34] = o),
      (t[35] = H))
    : (H = t[35]);
  let U;
  t[36] !== f || t[37] !== v
    ? ((U =
        f &&
        (0, Q.jsxs)(`div`, {
          role: `alert`,
          className: `flex flex-col gap-3 text-center`,
          children: [
            (0, Q.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: (0, Q.jsx)(_, { ...X.photosLoadFailed }),
            }),
            (0, Q.jsx)(g, {
              color: `secondary`,
              size: `dialog`,
              onClick: v,
              children: (0, Q.jsx)(_, { ...X.retryLoadingPhotos }),
            }),
          ],
        })),
      (t[36] = f),
      (t[37] = v),
      (t[38] = U))
    : (U = t[38]);
  let W = `${O}-self`,
    he;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (0, Q.jsx)(_, { ...X.faceFileInputLabel })), (t[39] = he))
    : (he = t[39]);
  let G;
  t[40] === W
    ? (G = t[41])
    : ((G = (0, Q.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: W,
        children: he,
      })),
      (t[40] = W),
      (t[41] = G));
  let K = `${O}-self`,
    q;
  t[42] === w
    ? (q = t[43])
    : ((q = (e) => {
        ie.current = e;
        let t = () => w(`self`);
        return (
          e?.addEventListener(`cancel`, t),
          () => e?.removeEventListener(`cancel`, t)
        );
      }),
      (t[42] = w),
      (t[43] = q));
  let J;
  t[44] !== C || t[45] !== M
    ? ((J = (e) => {
        let t = e.currentTarget.files?.[0];
        ((e.currentTarget.value = ``),
          t != null && !M && C(t, `self`).catch(Vt));
      }),
      (t[44] = C),
      (t[45] = M),
      (t[46] = J))
    : (J = t[46]);
  let ge;
  t[47] !== M || t[48] !== K || t[49] !== q || t[50] !== J
    ? ((ge = (0, Q.jsx)(`input`, {
        id: K,
        ref: q,
        className: `hidden`,
        type: `file`,
        name: `shopping-vto-photo-self`,
        accept: `image/png,image/jpeg,image/webp,image/heic,image/heif,.heic,.heif`,
        disabled: M,
        onChange: J,
      })),
      (t[47] = M),
      (t[48] = K),
      (t[49] = q),
      (t[50] = J),
      (t[51] = ge))
    : (ge = t[51]);
  let _e = `${O}-body`,
    ve;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, Q.jsx)(_, { ...X.bodyFileInputLabel })), (t[52] = ve))
    : (ve = t[52]);
  let ye;
  t[53] === _e
    ? (ye = t[54])
    : ((ye = (0, Q.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: _e,
        children: ve,
      })),
      (t[53] = _e),
      (t[54] = ye));
  let be = `${O}-body`,
    xe;
  t[55] === w
    ? (xe = t[56])
    : ((xe = (e) => {
        k.current = e;
        let t = () => w(`full_body_likeness`);
        return (
          e?.addEventListener(`cancel`, t),
          () => e?.removeEventListener(`cancel`, t)
        );
      }),
      (t[55] = w),
      (t[56] = xe));
  let Se;
  t[57] !== j || t[58] !== C
    ? ((Se = (e) => {
        let t = e.currentTarget.files?.[0];
        ((e.currentTarget.value = ``),
          t != null && !j && C(t, `full_body_likeness`).catch(Bt));
      }),
      (t[57] = j),
      (t[58] = C),
      (t[59] = Se))
    : (Se = t[59]);
  let Ce;
  t[60] !== j || t[61] !== be || t[62] !== xe || t[63] !== Se
    ? ((Ce = (0, Q.jsx)(`input`, {
        id: be,
        ref: xe,
        className: `hidden`,
        type: `file`,
        name: `shopping-vto-photo-full_body_likeness`,
        accept: `image/png,image/jpeg,image/webp,image/heic,image/heif,.heic,.heif`,
        disabled: j,
        onChange: Se,
      })),
      (t[60] = j),
      (t[61] = be),
      (t[62] = xe),
      (t[63] = Se),
      (t[64] = Ce))
    : (Ce = t[64]);
  let Y;
  t[65] !== R ||
  t[66] !== z ||
  t[67] !== B ||
  t[68] !== V ||
  t[69] !== H ||
  t[70] !== U ||
  t[71] !== G ||
  t[72] !== ge ||
  t[73] !== ye ||
  t[74] !== Ce ||
  t[75] !== fe ||
  t[76] !== pe
    ? ((Y = (0, Q.jsxs)(ne, {
        as: `form`,
        className: fe,
        variant: pe,
        size: `viewport`,
        "aria-busy": R,
        onSubmit: z,
        children: [B, V, H, U, G, ge, ye, Ce],
      })),
      (t[65] = R),
      (t[66] = z),
      (t[67] = B),
      (t[68] = V),
      (t[69] = H),
      (t[70] = U),
      (t[71] = G),
      (t[72] = ge),
      (t[73] = ye),
      (t[74] = Ce),
      (t[75] = fe),
      (t[76] = pe),
      (t[77] = Y))
    : (Y = t[77]);
  let we;
  return (
    t[78] !== A ||
    t[79] !== ce ||
    t[80] !== Y ||
    t[81] !== le ||
    t[82] !== ue ||
    t[83] !== L
      ? ((we = (0, Q.jsx)(ae, {
          open: !0,
          variant: ce,
          size: `compact`,
          widthHint: le,
          shouldIgnoreClickOutside: A,
          contentProps: ue,
          onOpenChange: L,
          children: Y,
        })),
        (t[78] = A),
        (t[79] = ce),
        (t[80] = Y),
        (t[81] = le),
        (t[82] = ue),
        (t[83] = L),
        (t[84] = we))
      : (we = t[84]),
    we
  );
}
function Bt() {}
function Vt() {}
var Ht, Ut, Q;
function Wt() {
  return (Wt = e(() => {
    ((Ht = U()),
      z(),
      O(),
      (Ut = N()),
      v(),
      je(),
      De(),
      S(),
      W(),
      k(),
      E(),
      q(),
      f(),
      T(),
      At(),
      Rt(),
      jt(),
      (Q = I()));
  }))();
}
function Gt(e) {
  let t = (0, Jt.c)(107),
    {
      accountId: r,
      conversationId: i,
      entrySurface: a,
      onClose: o,
      onComplete: s,
    } = e,
    l = fe(c),
    { data: u, isPending: d, isError: f, refetch: p } = M(Ze, r),
    m;
  t[0] === u ? (m = t[1]) : ((m = Xe(u, `self`)), (t[0] = u), (t[1] = m));
  let h = m,
    v;
  t[2] === u
    ? (v = t[3])
    : ((v = Xe(u, `full_body_likeness`)), (t[2] = u), (t[3] = v));
  let y = v,
    [b, x] = (0, $.useState)(null),
    [S, w] = (0, $.useState)(null),
    [T, ee] = (0, $.useState)(null),
    [E, te] = (0, $.useState)(null),
    [D, ne] = (0, $.useState)(!1),
    [O, re] = (0, $.useState)(null),
    [k] = (0, $.useState)(qt),
    A = (0, $.useRef)(!0),
    j = (0, $.useRef)(!1),
    ae = (0, $.useRef)(!1),
    oe = (0, $.useRef)(!1),
    N = (0, $.useRef)(!1),
    se = (0, $.useRef)(null),
    P = (0, $.useRef)(null),
    F = b ?? (h == null ? `welcome` : `body`),
    I;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = Se()), (t[4] = I))
    : (I = t[4]);
  let { src: ce, refetch: le } = Ae(
      T == null ? (h?.image_asset_pointer.asset_pointer ?? ``) : ``,
      I,
    ),
    L,
    de;
  (t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = () => (
        (A.current = !0),
        () => {
          ((A.current = !1), se.current?.abort());
        }
      )),
      (de = []),
      (t[5] = L),
      (t[6] = de))
    : ((L = t[5]), (de = t[6])),
    (0, $.useEffect)(L, de));
  let pe, R;
  (t[7] === T
    ? ((pe = t[8]), (R = t[9]))
    : ((pe = () => () => {
        T != null && URL.revokeObjectURL(T);
      }),
      (R = [T]),
      (t[7] = T),
      (t[8] = pe),
      (t[9] = R)),
    (0, $.useEffect)(pe, R));
  let z;
  t[10] !== i || t[11] !== a || t[12] !== k || t[13] !== l
    ? ((z = (e, t) => {
        n(l, ft, {
          entrySurface: a,
          conversationId: i,
          onboardingId: k,
          likenessType:
            e === `self`
              ? mt.VIRTUAL_TRY_ON_LIKENESS_TYPE_FACE
              : mt.VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY,
          outcome: t,
          failureCategory:
            t === st.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_FAILURE
              ? pt.VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNKNOWN
              : void 0,
        });
      }),
      (t[10] = i),
      (t[11] = a),
      (t[12] = k),
      (t[13] = l),
      (t[14] = z))
    : (z = t[14]);
  let B = z,
    V;
  t[15] === l
    ? (V = t[16])
    : ((V = (e) => {
        if (A.current) {
          if (e instanceof Be) {
            Ve(l, e);
            return;
          }
          l.get(ie).danger((0, Yt.jsx)(_, { ...X.saveFailed }), {
            id: `shopping.virtual_try_on.onboarding.save_failed`,
            errorAnalytics: {
              toastId: `shopping.virtual_try_on.onboarding.save_failed`,
            },
          });
        }
      }),
      (t[15] = l),
      (t[16] = V));
  let H = V,
    me;
  t[17] === r
    ? (me = t[18])
    : ((me = [`shopping`, `virtual-try-on`, `onboarding`, r]),
      (t[17] = r),
      (t[18] = me));
  let U = `shopping-virtual-try-on-likeness-${r}`,
    W;
  t[19] === U ? (W = t[20]) : ((W = { id: U }), (t[19] = U), (t[20] = W));
  let he;
  t[21] !== r || t[22] !== l
    ? ((he = (e) => Qe(l, { accountId: r, ...e })),
      (t[21] = r),
      (t[22] = l),
      (t[23] = he))
    : (he = t[23]);
  let G;
  t[24] === B
    ? (G = t[25])
    : ((G = (e, t) => {
        ((oe.current = !0),
          B(t.kind, st.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_SUCCESS),
          A.current &&
            t.kind === `self` &&
            P.current?.imageFile === t.imageFile &&
            w(null));
      }),
      (t[24] = B),
      (t[25] = G));
  let K;
  t[26] !== B || t[27] !== H
    ? ((K = (e, t) => {
        (B(t.kind, st.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_FAILURE), H(e));
      }),
      (t[26] = B),
      (t[27] = H),
      (t[28] = K))
    : (K = t[28]);
  let q;
  t[29] !== me || t[30] !== W || t[31] !== he || t[32] !== G || t[33] !== K
    ? ((q = {
        mutationKey: me,
        scope: W,
        mutationFn: he,
        onSuccess: G,
        onError: K,
      }),
      (t[29] = me),
      (t[30] = W),
      (t[31] = he),
      (t[32] = G),
      (t[33] = K),
      (t[34] = q))
    : (q = t[34]);
  let { mutateAsync: J, isPending: ge, variables: _e } = C(q),
    ve;
  t[35] !== J || t[36] !== h?.id
    ? ((ve = (e) => {
        if (P.current?.imageFile === e) return P.current.promise;
        let t = {
          imageFile: e,
          promise: J({ imageFile: e, kind: `self`, imageTagId: h?.id }),
          isPending: !0,
        };
        return (
          (P.current = t),
          t.promise.then(
            () => {
              t.isPending = !1;
            },
            () => {
              P.current === t && (P.current = null);
            },
          ),
          t.promise
        );
      }),
      (t[35] = J),
      (t[36] = h?.id),
      (t[37] = ve))
    : (ve = t[37]);
  let ye = ve,
    be;
  t[38] !== i || t[39] !== a || t[40] !== s || t[41] !== k || t[42] !== l
    ? ((be = () => {
        A.current &&
          !j.current &&
          ((j.current = !0),
          n(l, St, { entrySurface: a, conversationId: i, onboardingId: k }),
          n(l, ct, {
            entrySurface: a,
            conversationId: i,
            onboardingId: k,
            reason:
              dt.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_GENERATION_STARTED,
            lastStep: xt.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_BODY_SELECTION,
            likenessUploaded: oe.current,
          }),
          oe.current &&
            l.get(ie).success(
              (0, Yt.jsx)(_, {
                ...X.photosSaved,
                values: {
                  settings: (e) =>
                    (0, Yt.jsx)(g, {
                      className: `inline-flex`,
                      color: `ghost`,
                      size: `inline`,
                      onClick: () => ue(l, Ke),
                      children: e,
                    }),
                },
              }),
              { id: `shopping.virtual_try_on.onboarding.saved` },
            ),
          s());
      }),
      (t[38] = i),
      (t[39] = a),
      (t[40] = s),
      (t[41] = k),
      (t[42] = l),
      (t[43] = be))
    : (be = t[43]);
  let xe = be,
    Ce;
  t[44] !== y ||
  t[45] !== xe ||
  t[46] !== f ||
  t[47] !== d ||
  t[48] !== D ||
  t[49] !== J ||
  t[50] !== ye ||
  t[51] !== h ||
  t[52] !== S
    ? ((Ce = async (e) => {
        if (
          !(
            !A.current ||
            N.current ||
            j.current ||
            D ||
            d ||
            f ||
            (S == null && h == null)
          )
        ) {
          ((N.current = !0),
            x(`body`),
            re(e == null ? `self` : `full_body_likeness`),
            te(null));
          try {
            (S == null
              ? P.current != null && (await P.current.promise)
              : await ye(S),
              e != null &&
                (await J({
                  imageFile: e,
                  kind: `full_body_likeness`,
                  imageTagId: y?.id,
                })),
              xe());
          } catch {
            A.current && e != null && te(e);
          }
          ((N.current = !1), A.current && re(null));
        }
      }),
      (t[44] = y),
      (t[45] = xe),
      (t[46] = f),
      (t[47] = d),
      (t[48] = D),
      (t[49] = J),
      (t[50] = ye),
      (t[51] = h),
      (t[52] = S),
      (t[53] = Ce))
    : (Ce = t[53]);
  let Y = Ce,
    we;
  t[54] !== i ||
  t[55] !== F ||
  t[56] !== a ||
  t[57] !== f ||
  t[58] !== d ||
  t[59] !== D ||
  t[60] !== k ||
  t[61] !== ye ||
  t[62] !== l ||
  t[63] !== H ||
  t[64] !== Y
    ? ((we = async (e, t, r) => {
        let o = r === void 0 ? `photo_library` : r;
        if (
          !A.current ||
          N.current ||
          D ||
          d ||
          f ||
          (t === `self` && P.current?.isPending)
        )
          return;
        if (
          (n(l, _t, {
            entrySurface: a,
            conversationId: i,
            onboardingId: k,
            likenessType:
              t === `self`
                ? mt.VIRTUAL_TRY_ON_LIKENESS_TYPE_FACE
                : mt.VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY,
            method:
              o === `camera`
                ? ut.VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_CAMERA
                : ut.VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_PHOTO_LIBRARY,
          }),
          t === `full_body_likeness`)
        ) {
          await Y(e);
          return;
        }
        (o === `photo_library` && x(`body`), ne(!0));
        let s = new AbortController();
        (se.current?.abort(), (se.current = s));
        let c = null;
        try {
          let t = await Ne(l, e, s.signal);
          (s.signal.throwIfAborted(), (c = URL.createObjectURL(t)));
          let n = new Image();
          ((n.src = c),
            await n.decode(),
            s.signal.throwIfAborted(),
            w(t),
            ee(c),
            x(`body`),
            ne(!1),
            o === `photo_library` && ye(t).catch(Kt));
        } catch (e) {
          let t = e;
          throw (
            c != null && URL.revokeObjectURL(c),
            A.current && !s.signal.aborted && (ne(!1), x(F), H(t)),
            t
          );
        }
      }),
      (t[54] = i),
      (t[55] = F),
      (t[56] = a),
      (t[57] = f),
      (t[58] = d),
      (t[59] = D),
      (t[60] = k),
      (t[61] = ye),
      (t[62] = l),
      (t[63] = H),
      (t[64] = Y),
      (t[65] = we))
    : (we = t[65]);
  let Te = we,
    Ee = T ?? ce,
    De = ge && _e?.kind === `self`,
    Oe = E != null,
    ke;
  t[66] !== E || t[67] !== Y
    ? ((ke = () => {
        E != null && Y(E);
      }),
      (t[66] = E),
      (t[67] = Y),
      (t[68] = ke))
    : (ke = t[68]);
  let je;
  t[69] !== xe || t[70] !== p
    ? ((je = () => {
        p().then((e) => {
          let { data: t } = e;
          Xe(t, `full_body_likeness`) != null && xe();
        });
      }),
      (t[69] = xe),
      (t[70] = p),
      (t[71] = je))
    : (je = t[71]);
  let Me, Pe;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = () => x(`camera`)),
      (Pe = () => x(`welcome`)),
      (t[72] = Me),
      (t[73] = Pe))
    : ((Me = t[72]), (Pe = t[73]));
  let Fe;
  t[74] === B
    ? (Fe = t[75])
    : ((Fe = (e) => B(e, st.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_CANCELLED)),
      (t[74] = B),
      (t[75] = Fe));
  let Ie;
  t[76] === Y
    ? (Ie = t[77])
    : ((Ie = () => void Y()), (t[76] = Y), (t[77] = Ie));
  let Le;
  t[78] !== i || t[79] !== a || t[80] !== k || t[81] !== l
    ? ((Le = () => {
        ae.current ||
          ((ae.current = !0),
          n(l, Ct, { entrySurface: a, conversationId: i, onboardingId: k }));
      }),
      (t[78] = i),
      (t[79] = a),
      (t[80] = k),
      (t[81] = l),
      (t[82] = Le))
    : (Le = t[82]);
  let Re;
  t[83] !== i ||
  t[84] !== F ||
  t[85] !== a ||
  t[86] !== o ||
  t[87] !== k ||
  t[88] !== l
    ? ((Re = () => {
        N.current ||
          ((A.current = !1),
          n(l, ct, {
            entrySurface: a,
            conversationId: i,
            onboardingId: k,
            reason: dt.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_DISMISSED,
            lastStep:
              F === `body`
                ? xt.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_BODY_SELECTION
                : xt.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_FACE_SELECTION,
            likenessUploaded: oe.current,
          }),
          o());
      }),
      (t[83] = i),
      (t[84] = F),
      (t[85] = a),
      (t[86] = o),
      (t[87] = k),
      (t[88] = l),
      (t[89] = Re))
    : (Re = t[89]);
  let ze;
  return (
    t[90] !== F ||
    t[91] !== f ||
    t[92] !== d ||
    t[93] !== D ||
    t[94] !== le ||
    t[95] !== Te ||
    t[96] !== O ||
    t[97] !== Ee ||
    t[98] !== De ||
    t[99] !== Oe ||
    t[100] !== ke ||
    t[101] !== je ||
    t[102] !== Fe ||
    t[103] !== Ie ||
    t[104] !== Le ||
    t[105] !== Re
      ? ((ze = (0, Yt.jsx)(zt, {
          step: F,
          selfieUrl: Ee,
          submissionKind: O,
          isPreparingPhoto: D,
          isSavingSelfie: De,
          isLoading: d,
          hasLoadError: f,
          hasFailedBodyUpload: Oe,
          onRetryBodyUpload: ke,
          onRetry: je,
          onSelfiePreviewError: le,
          onTakeSelfie: Me,
          onBack: Pe,
          onSelectPhoto: Te,
          onPhotoSelectionCancelled: Fe,
          onComplete: Ie,
          onOpened: Le,
          onClose: Re,
        })),
        (t[90] = F),
        (t[91] = f),
        (t[92] = d),
        (t[93] = D),
        (t[94] = le),
        (t[95] = Te),
        (t[96] = O),
        (t[97] = Ee),
        (t[98] = De),
        (t[99] = Oe),
        (t[100] = ke),
        (t[101] = je),
        (t[102] = Fe),
        (t[103] = Ie),
        (t[104] = Le),
        (t[105] = Re),
        (t[106] = ze))
      : (ze = t[106]),
    ze
  );
}
function Kt() {}
function qt() {
  return crypto.randomUUID();
}
var Jt, $, Yt;
function Xt() {
  return (Xt = e(() => {
    ((Jt = U()),
      ot(),
      A(),
      ce(),
      ($ = N()),
      v(),
      B(),
      Y(),
      Ue(),
      Je(),
      Ye(),
      S(),
      D(),
      j(),
      p(),
      Ge(),
      Re(),
      Wt(),
      jt(),
      (Yt = I()));
  }))();
}
function Zt(e) {
  let t = (0, nn.c)(6),
    { product: n, context: r, imageUrl: i, compact: a, surface: o } = e,
    s = a !== void 0 && a;
  if (!M(sn, r.conversationId) || r.shouldBlockExternalEgress) return null;
  let c;
  return (
    t[0] !== s || t[1] !== r || t[2] !== i || t[3] !== n || t[4] !== o
      ? ((c = (0, an.jsx)(
          Qt,
          { product: n, context: r, imageUrl: i, compact: s, surface: o },
          r.conversationId,
        )),
        (t[0] = s),
        (t[1] = r),
        (t[2] = i),
        (t[3] = n),
        (t[4] = o),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function Qt(e) {
  let t = (0, nn.c)(34),
    { product: n, context: r, imageUrl: i, compact: o, surface: s } = e,
    c = fe(a),
    l = te(),
    u = (0, rn.useRef)(null),
    [d, f] = (0, rn.useState)(),
    p;
  t[0] !== r || t[1] !== l.locale || t[2] !== n || t[3] !== c
    ? ((p = at(c, n, r, l.locale)),
      (t[0] = r),
      (t[1] = l.locale),
      (t[2] = n),
      (t[3] = c),
      (t[4] = p))
    : (p = t[4]);
  let m = p,
    h = J(m.offers.state$),
    g = J(m.reviews.state$),
    _;
  t[5] !== h.product || t[6] !== n
    ? ((_ = h.product == null ? n : et(n, h.product, n)),
      (t[5] = h.product),
      (t[6] = n),
      (t[7] = _))
    : (_ = t[7]);
  let v = _;
  if (g.product != null) {
    let e;
    (t[8] !== n || t[9] !== g.product || t[10] !== v
      ? ((e = et(v, g.product, n)),
        (t[8] = n),
        (t[9] = g.product),
        (t[10] = v),
        (t[11] = e))
      : (e = t[11]),
      (v = e));
  }
  if (i != null) {
    let e;
    t[12] === i ? (e = t[13]) : ((e = [i]), (t[12] = i), (t[13] = e));
    let n;
    (t[14] !== e || t[15] !== v
      ? ((n = { ...v, image_urls: e }), (t[14] = e), (t[15] = v), (t[16] = n))
      : (n = t[16]),
      (v = n));
  }
  let y;
  t[17] === v ? (y = t[18]) : ((y = rt(v)), (t[17] = v), (t[18] = y));
  let b = y,
    x = v.id,
    S,
    C;
  if (
    (t[19] !== d || t[20] !== b || t[21] !== x || t[22] !== s
      ? ((S = () => {
          if (s !== `product_card` || !b || d === x) return;
          let e = u.current?.closest(`[class~="group/product-card"]`);
          if (e == null) return;
          let t = window.matchMedia(`(hover: hover)`),
            n = !1,
            r = (r) => {
              (r?.type === `pointerenter` &&
                `pointerType` in r &&
                r.pointerType === `touch`) ||
                ((r?.type === `click` ||
                  (!t.matches && n) ||
                  (t.matches && e.matches(`:hover`)) ||
                  e.matches(`:focus-visible`) ||
                  e.querySelector(`:focus-visible`) != null) &&
                  f(x));
            };
          r();
          let i = new IntersectionObserver((e) => {
            let [t] = e;
            ((n = t.isIntersecting && t.intersectionRatio > 0), r());
          });
          return (
            i.observe(e),
            e.addEventListener(`pointerenter`, r),
            e.addEventListener(`focusin`, r),
            e.addEventListener(`click`, r, !0),
            t.addEventListener(`change`, r),
            () => {
              (i.disconnect(),
                e.removeEventListener(`pointerenter`, r),
                e.removeEventListener(`focusin`, r),
                e.removeEventListener(`click`, r, !0),
                t.removeEventListener(`change`, r));
            }
          );
        }),
        (C = [d, b, x, s]),
        (t[19] = d),
        (t[20] = b),
        (t[21] = x),
        (t[22] = s),
        (t[23] = S),
        (t[24] = C))
      : ((S = t[23]), (C = t[24])),
    (0, rn.useEffect)(S, C),
    !b)
  )
    return null;
  let w;
  t[25] !== d ||
  t[26] !== o ||
  t[27] !== r ||
  t[28] !== x ||
  t[29] !== s ||
  t[30] !== v
    ? ((w =
        s === `product_detail` || d === x
          ? (0, an.jsx)(
              $t,
              { product: v, context: r, compact: o, surface: s },
              r.conversationId,
            )
          : null),
      (t[25] = d),
      (t[26] = o),
      (t[27] = r),
      (t[28] = x),
      (t[29] = s),
      (t[30] = v),
      (t[31] = w))
    : (w = t[31]);
  let T;
  return (
    t[32] === w
      ? (T = t[33])
      : ((T = (0, an.jsx)(`span`, {
          ref: u,
          className: `contents`,
          children: w,
        })),
        (t[32] = w),
        (t[33] = T)),
    T
  );
}
function $t(e) {
  let t = (0, nn.c)(3),
    n = M(on, e.context.conversationId),
    r;
  return (
    t[0] !== n || t[1] !== e
      ? ((r = n ? (0, an.jsx)(en, { ...e }) : null),
        (t[0] = n),
        (t[1] = e),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function en(e) {
  let t = (0, nn.c)(69),
    { product: r, context: i, compact: o, surface: s } = e,
    c = fe(a),
    l = te(),
    u = M(Et, i.conversationId),
    d = (0, rn.useRef)(null),
    [f, p] = (0, rn.useState)(null),
    [m, v] = (0, rn.useState)(!1),
    y = (0, rn.useRef)(null),
    b =
      s === `product_card`
        ? vt.VIRTUAL_TRY_ON_ENTRY_SURFACE_UNSPECIFIED
        : vt.VIRTUAL_TRY_ON_ENTRY_SURFACE_PRODUCT_DETAIL,
    x = r.id ?? void 0,
    S = r.product_event_uuid ?? void 0,
    C;
  t[0] !== i.messageId || t[1] !== b || t[2] !== x || t[3] !== S
    ? ((C = {
        entrySurface: b,
        productId: x,
        productEventUuid: S,
        messageId: i.messageId,
      }),
      (t[0] = i.messageId),
      (t[1] = b),
      (t[2] = x),
      (t[3] = S),
      (t[4] = C))
    : (C = t[4]);
  let w = C,
    T;
  t[5] !== w || t[6] !== i.conversationId || t[7] !== c
    ? ((T = () =>
        n(c, bt, {
          ...w,
          conversationId: c.get(ge, i.conversationId) ?? void 0,
        })),
      (t[5] = w),
      (t[6] = i.conversationId),
      (t[7] = c),
      (t[8] = T))
    : (T = t[8]);
  let ee = (0, rn.useEffectEvent)(T),
    E;
  t[9] !== ee || t[10] !== s
    ? ((E = () => {
        let e = y.current;
        if (e == null) return;
        let t = !1,
          n = !1,
          r = e.closest(`[class~="group/product-card"]`),
          i = window.matchMedia(`(hover: hover)`),
          a = () => {
            !t &&
              n &&
              (s === `product_detail` ||
                !i.matches ||
                r?.matches(`:hover`) ||
                r?.matches(`:focus-visible`) ||
                r?.querySelector(`:focus-visible`) != null ||
                e.matches(`:focus-within`)) &&
              ((t = !0), ee());
          },
          o = new IntersectionObserver((e) => {
            let [t] = e;
            ((n = t.isIntersecting && t.intersectionRatio > 0), a());
          });
        return (
          o.observe(e),
          r?.addEventListener(`pointerenter`, a),
          r?.addEventListener(`focusin`, a),
          e.addEventListener(`focusin`, a),
          i.addEventListener(`change`, a),
          () => {
            (o.disconnect(),
              r?.removeEventListener(`pointerenter`, a),
              r?.removeEventListener(`focusin`, a),
              e.removeEventListener(`focusin`, a),
              i.removeEventListener(`change`, a));
          }
        );
      }),
      (t[9] = ee),
      (t[10] = s),
      (t[11] = E))
    : (E = t[11]);
  let D;
  (t[12] === s ? (D = t[13]) : ((D = [s]), (t[12] = s), (t[13] = D)),
    (0, rn.useEffect)(E, D));
  let ne;
  t[14] !== i.conversationId || t[15] !== c
    ? ((ne = (e) => {
        (c.get(Et, i.conversationId) === e.id &&
          c.set(Et, i.conversationId, null),
          d.current === e && ((d.current = null), v(!1)));
      }),
      (t[14] = i.conversationId),
      (t[15] = c),
      (t[16] = ne))
    : (ne = t[16]);
  let O = ne,
    k = (0, rn.useEffectEvent)(O),
    A;
  t[17] !== k || t[18] !== c
    ? ((A = () => {
        let e = c.get(L),
          t = c.get(he).pathname,
          n = () => {
            let e = d.current;
            e != null && !e.hasSubmitted && (e.controller.abort(), k(e));
          },
          r = c.watch((r) => {
            (r.get(L) !== e || r.get(he).pathname !== t) && n();
          });
        return () => {
          (r(), n());
        };
      }),
      (t[17] = k),
      (t[18] = c),
      (t[19] = A))
    : (A = t[19]);
  let j;
  (t[20] === c ? (j = t[21]) : ((j = [c]), (t[20] = c), (t[21] = j)),
    (0, rn.useEffect)(A, j));
  let ae;
  t[22] !== i || t[23] !== l || t[24] !== O || t[25] !== c
    ? ((ae = (e) => {
        d.current !== e ||
          e.isStarting ||
          e.controller.signal.aborted ||
          ((e.isStarting = !0),
          wt(c, {
            context: i,
            product: e.product,
            request: e,
            prompt: l.formatMessage({
              id: `chatgpt.shopping.virtual_try_on.conversation.prompt`,
              defaultMessage: `Try this on`,
              description: `Short user message submitted with the product photo when requesting a virtual try-on image of the shopper wearing the selected product`,
            }),
          })
            .then((e) => {
              e === `failure` &&
                c.get(ie).danger(
                  l.formatMessage({
                    id: `shopping.virtualTryOn.generationError`,
                    defaultMessage: `Couldn't create your try-on. Please try again`,
                    description: `Error when virtual try-on finishes without an image; the shopper may retry`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `shopping.virtual_try_on.generation_error`,
                    },
                  },
                );
            })
            .catch(() => {
              e.controller.signal.aborted ||
                c.get(ie).danger(
                  l.formatMessage({
                    id: `shopping.virtualTryOn.startError`,
                    defaultMessage: `Couldn't start Virtual Try-On. Please try again`,
                    description: `Error when preparing the selected product photo or starting a virtual try-on request fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `shopping.virtual_try_on.start_error`,
                    },
                  },
                );
            })
            .finally(() => {
              O(e);
            }));
      }),
      (t[22] = i),
      (t[23] = l),
      (t[24] = O),
      (t[25] = c),
      (t[26] = ae))
    : (ae = t[26]);
  let oe = ae,
    N;
  t[27] !== w ||
  t[28] !== i.conversationId ||
  t[29] !== r ||
  t[30] !== c ||
  t[31] !== oe
    ? ((N = async () => {
        let e = c.get(L);
        if (e == null || c.get(Et, i.conversationId) != null) return;
        let t = {
          id: crypto.randomUUID(),
          controller: new AbortController(),
          isStarting: !1,
          hasSubmitted: !1,
          product: r,
        };
        ((d.current = t),
          v(!0),
          c.set(Et, i.conversationId, t.id),
          n(c, ht, {
            ...w,
            conversationId: c.get(ge, i.conversationId) ?? void 0,
          }));
        let a = await c.queryClient.fetchQuery(qe(e)).catch(tn);
        if (!t.controller.signal.aborted) {
          if (Xe(a) == null) {
            p({
              accountId: e,
              request: t,
              conversationId: c.get(ge, i.conversationId) ?? void 0,
            });
            return;
          }
          oe(t);
        }
      }),
      (t[27] = w),
      (t[28] = i.conversationId),
      (t[29] = r),
      (t[30] = c),
      (t[31] = oe),
      (t[32] = N))
    : (N = t[32]);
  let se = N,
    P;
  t[33] === l
    ? (P = t[34])
    : ((P = l.formatMessage({
        id: `shopping.virtualTryOn.tryOn`,
        defaultMessage: `Try on`,
        description: `Button to set up reference photos or generate an image of the shopper wearing this product`,
      })),
      (t[33] = l),
      (t[34] = P));
  let F = P,
    I = o ? `imageActionIcon` : `imageAction`,
    ce = s === `product_detail` ? `primary` : `imageSurface`,
    ue = s === `product_detail` ? `floatingAction` : I,
    de = o ? F : void 0,
    pe = u != null,
    R;
  t[35] === se
    ? (R = t[36])
    : ((R = () => void se()), (t[35] = se), (t[36] = R));
  let z;
  t[37] !== o || t[38] !== m || t[39] !== s
    ? ((z =
        !m && (o || s === `product_detail`)
          ? (0, an.jsx)(h, { asset: le })
          : null),
      (t[37] = o),
      (t[38] = m),
      (t[39] = s),
      (t[40] = z))
    : (z = t[40]);
  let B;
  t[41] === o
    ? (B = t[42])
    : ((B = o
        ? null
        : (0, an.jsx)(_, {
            id: `shopping.virtualTryOn.tryOn`,
            defaultMessage: `Try on`,
            description: `Button to set up reference photos or generate an image of the shopper wearing this product`,
          })),
      (t[41] = o),
      (t[42] = B));
  let V;
  t[43] !== o ||
  t[44] !== m ||
  t[45] !== ce ||
  t[46] !== ue ||
  t[47] !== de ||
  t[48] !== pe ||
  t[49] !== R ||
  t[50] !== z ||
  t[51] !== B
    ? ((V = (0, an.jsxs)(g, {
        color: ce,
        size: ue,
        uniform: o,
        "aria-label": de,
        "aria-busy": m,
        disabled: pe,
        loading: m,
        onClick: R,
        children: [z, B],
      })),
      (t[43] = o),
      (t[44] = m),
      (t[45] = ce),
      (t[46] = ue),
      (t[47] = de),
      (t[48] = pe),
      (t[49] = R),
      (t[50] = z),
      (t[51] = B),
      (t[52] = V))
    : (V = t[52]);
  let H = V,
    me = s === `product_detail` ? `detail` : `card`,
    U =
      s === `product_detail`
        ? `absolute start-6 bottom-10 z-20 md:bottom-8`
        : `absolute start-2 top-2 z-20 ${m ? `` : `pointer-events-none opacity-0 group-hover/product-card:pointer-events-auto group-hover/product-card:opacity-100 group-focus-visible/product-card:pointer-events-auto group-focus-visible/product-card:opacity-100 group-has-[:focus-visible]/product-card:pointer-events-auto group-has-[:focus-visible]/product-card:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100`}`,
    W;
  t[53] !== H || t[54] !== o || t[55] !== F
    ? ((W = o ? (0, an.jsx)(re, { tooltipContent: F, children: H }) : H),
      (t[53] = H),
      (t[54] = o),
      (t[55] = F),
      (t[56] = W))
    : (W = t[56]);
  let G;
  t[57] !== me || t[58] !== U || t[59] !== W
    ? ((G = (0, an.jsx)(`div`, {
        ref: y,
        "data-vto-product-action": me,
        className: U,
        children: W,
      })),
      (t[57] = me),
      (t[58] = U),
      (t[59] = W),
      (t[60] = G))
    : (G = t[60]);
  let K;
  t[61] !== b || t[62] !== f || t[63] !== O || t[64] !== oe
    ? ((K =
        f == null
          ? null
          : (0, an.jsx)(Gt, {
              accountId: f.accountId,
              conversationId: f.conversationId,
              entrySurface: b,
              onClose: () => {
                (f.request.controller.abort(), O(f.request), p(null));
              },
              onComplete: () => {
                (p(null), oe(f.request));
              },
            })),
      (t[61] = b),
      (t[62] = f),
      (t[63] = O),
      (t[64] = oe),
      (t[65] = K))
    : (K = t[65]);
  let q;
  return (
    t[66] !== G || t[67] !== K
      ? ((q = (0, an.jsxs)(an.Fragment, { children: [G, K] })),
        (t[66] = G),
        (t[67] = K),
        (t[68] = q))
      : (q = t[68]),
    q
  );
}
function tn() {
  return null;
}
var nn, rn, an, on, sn;
function cn() {
  return (cn = e(() => {
    ((nn = U()),
      ot(),
      P(),
      ce(),
      (rn = N()),
      v(),
      B(),
      pe(),
      Ee(),
      se(),
      Je(),
      Ye(),
      S(),
      E(),
      D(),
      T(),
      j(),
      p(),
      y(),
      w(),
      it(),
      nt(),
      Ot(),
      Xt(),
      (an = I()),
      (on = x(
        c,
        (e, { get: n }) =>
          n(t, `573202630`) &&
          (n(G)?.getLayer(`2128165686`).get(`vto_enabled`, !1) ?? !1),
      )),
      (sn = x(c, (e, { get: n }) => {
        if (n(ge, e) == null || !n($e, e)) return !1;
        let { data: r } = n(R),
          i = n(H);
        return r == null ||
          i.status !== `loaded` ||
          (i.structure === `workspace` && r.memoryWorkspaceEnabled === !1)
          ? !1
          : n(t, `1862054621`)
            ? (r.m3mEnabled ?? r.sunshineEnabled)
            : r.sunshineEnabled;
      })));
  }))();
}
export { Dt as i, cn as n, Ot as r, Zt as t };
//# sourceMappingURL=action-ca70fb9cebbb.js.map
