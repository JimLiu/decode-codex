const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./cloud-browser-local-live-view-304b7a60acbd.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./cloud-browser-control-overlay-c25427e71667.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Ejt as n,
  FE as r,
  Hcn as i,
  IE as a,
  Nin as o,
  Oin as s,
  Qun as c,
  Rin as l,
  TE as u,
  Ucn as d,
  _7t as f,
  cfn as p,
  cjt as m,
  eln as h,
  f7t as g,
  sfn as _,
  sjt as v,
  wE as y,
  wjt as b,
} from "./app-shared-122c56612a72.js";
import { Akn as x, Wxn as S } from "./app-initial-69cd8dbddec5.js";
import {
  Qo as C,
  Xo as w,
  Yo as T,
  Zo as E,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as ee,
  t as te,
} from "./cloud-browser-control-overlay-c25427e71667.js";
import { i as ne, n as D, r as O, t as k } from "./src-51803043763e.js";
import { n as A, t as j } from "./cloud-browser-preview-1257e255ffce.js";
var M, N, P, F;
function I() {
  return (I = e(() => {
    ((M = `_viewport_y8jv9_2`),
      (N = `_loadingOverlay_y8jv9_2`),
      (P = `_videoFrame_y8jv9_2`),
      (F = { viewport: M, loadingOverlay: N, videoFrame: P }));
  }))();
}
function L(e) {
  let t = (0, z.c)(4),
    n;
  return (
    t[2] === e
      ? (n = t[3])
      : ((n = (0, V.jsx)(R, { ...e })), (t[2] = e), (t[3] = n)),
    n
  );
}
function R(e) {
  let t = (0, z.c)(45),
    {
      conversationId: n,
      browserOwnerConversationId: a,
      connectionErrorLabel: s,
      controlLabel: c,
      isControlActivated: u,
      onControlActivation: d,
      peerUrl: p,
      targetTabId: m,
    } = e,
    h = l(),
    g = f(x, n),
    _ = a ?? g,
    v = (0, B.useRef)(null),
    y = (0, B.useRef)(null),
    b = (0, B.useRef)(!1),
    S = (0, B.useRef)(u),
    C = (0, B.useRef)(!1),
    [w, T] = (0, B.useState)(`connecting`),
    [E, ee] = (0, B.useState)(1.3333333333333333),
    k;
  t[0] === u
    ? (k = t[1])
    : ((k = () => {
        ((S.current = u), (C.current = u));
      }),
      (t[0] = u),
      (t[1] = k));
  let A = (0, B.useEffectEvent)(k),
    j;
  t[2] !== p || t[3] !== A || t[4] !== _ || t[5] !== m
    ? ((j = () => {
        let e = v.current;
        if (e == null || _ == null) return;
        A();
        let t = !1,
          n = !1,
          r = !1,
          i = !1,
          a = !1,
          o = m == null,
          s = null,
          c = null,
          l = () => {
            if (!t && n && r && o && !i && s != null)
              try {
                (s.send(
                  JSON.stringify({
                    client: `codex`,
                    event: `browser/client_outcome`,
                    outcome: `success`,
                    reason: `video_playing`,
                  }),
                ),
                  (i = !0));
              } catch {}
          },
          u = () => {
            n && r && o && T(ie);
          },
          d = () => {
            ((r = !0), u(), l());
          },
          f = (e) => {
            if (((C.current = !1), (b.current = !1), t || a || s == null))
              return !1;
            try {
              return (
                s.send(
                  JSON.stringify({
                    client: `codex`,
                    event: `browser/client_outcome`,
                    outcome: `error`,
                    reason: e,
                  }),
                ),
                (a = !0),
                !0
              );
            } catch {
              return !1;
            }
          },
          h = () => {
            if (!a) {
              x.disconnect();
              return;
            }
            c = setTimeout(() => {
              t || x.disconnect();
            }, U);
          },
          g = () => {
            t || (T(`connection-error`), f(`video_error`) && h());
          };
        (e.addEventListener(`playing`, d), e.addEventListener(`error`, g));
        let x = new ne(p ?? ae(_), null, re);
        y.current = x;
        let w = () => {
          C.current && b.current && ((C.current = !1), x.setMode(O.CONTROL));
        };
        return (
          x.addEventListener(D.STREAMING, (r) => {
            t || ((e.srcObject = r), (n = !0), u(), l());
          }),
          x.addEventListener(D.DATA_OPENED, (e) => {
            t ||
              ((s = e),
              (b.current = o),
              m != null &&
                e.send(
                  JSON.stringify({
                    conversation_id: _,
                    event: `browser/handoff`,
                    tab_id: m,
                  }),
                ),
              l(),
              w());
          }),
          x.addEventListener(D.DATA_CLOSED, () => {
            t || ((s = null), (b.current = !1));
          }),
          x.addEventListener(D.MESSAGE, (e) => {
            if (!t) {
              if (e.event === `browser/client_outcome/ack`) {
                c != null && (clearTimeout(c), (c = null), x.disconnect());
                return;
              }
              m != null &&
                (e.event === `browser/handoff/ready`
                  ? ((o = !0), (b.current = s != null), w(), u(), l())
                  : e.event === `browser/handoff/error` &&
                    (T(`handoff-error`), f(`handoff_error`), h()));
            }
          }),
          x.addEventListener(D.MODE_CHANGE, (n) => {
            if (t) return;
            let r = n === `control` && b.current && S.current;
            (x.setKeyEventSource(r ? e : null),
              x.setMouseEventSource(r ? e : null));
          }),
          x.addEventListener(D.ERROR, () => {
            t || (T(`connection-error`), f(`connection_error`) && h());
          }),
          x.connect(H).catch(() => {
            t || (T(`connection-error`), f(`connection_error`) && h());
          }),
          () => {
            ((t = !0),
              e.removeEventListener(`playing`, d),
              e.removeEventListener(`error`, g),
              c != null && clearTimeout(c),
              (s = null),
              (b.current = !1),
              (C.current = !1),
              (e.srcObject = null),
              x.setKeyEventSource(null),
              x.setMouseEventSource(null),
              x.disconnect(),
              (y.current = null));
          }
        );
      }),
      (t[2] = p),
      (t[3] = A),
      (t[4] = _),
      (t[5] = m),
      (t[6] = j))
    : (j = t[6]);
  let M;
  (t[7] !== p || t[8] !== _ || t[9] !== m
    ? ((M = [p, _, m]), (t[7] = p), (t[8] = _), (t[9] = m), (t[10] = M))
    : (M = t[10]),
    (0, B.useEffect)(j, M));
  let N = w === `connection-error` || w === `handoff-error` || _ == null,
    P;
  if (N) {
    let e;
    if (w === `handoff-error`) {
      let n;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, V.jsx)(o, {
            id: `chatgptConversations.cloudBrowser.liveView.tabUnavailable`,
            defaultMessage: `This browser tab is no longer available`,
            description: `Error shown when an assistant's secure cloud-browser handoff targets a tab that has closed or does not belong to this conversation`,
          })),
          (t[11] = n))
        : (n = t[11]),
        (e = n));
    } else {
      let n;
      (t[12] === s
        ? (n = t[13])
        : ((n =
            s ??
            (0, V.jsx)(o, {
              id: `chatgptConversations.cloudBrowser.liveView.unavailable`,
              defaultMessage: `Cloud browser is unavailable`,
              description: `Error shown when an interactive ChatGPT cloud browser session cannot be opened`,
            })),
          (t[12] = s),
          (t[13] = n)),
        (e = n));
    }
    let n;
    (t[14] === e
      ? (n = t[15])
      : ((n = (0, V.jsx)(`div`, {
          className: `absolute inset-0 flex items-center justify-center bg-media-background text-sm text-media-foreground/70`,
          children: e,
        })),
        (t[14] = e),
        (t[15] = n)),
      (P = n));
  } else {
    let e = w === `streaming`,
      n;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = i(
          F.loadingOverlay,
          `absolute inset-0 flex items-center justify-center gap-2 text-sm text-media-foreground/70 duration-relaxed ease-enter motion-reduce:transition-none`,
        )),
        (t[16] = n))
      : (n = t[16]);
    let a, s;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, V.jsx)(r, { className: `icon-sm` })),
        (s = (0, V.jsx)(o, {
          id: `chatgptConversations.cloudBrowser.liveView.connecting`,
          defaultMessage: `Connecting to cloud browser…`,
          description: `Loading status shown while an interactive ChatGPT cloud browser session connects`,
        })),
        (t[17] = a),
        (t[18] = s))
      : ((a = t[17]), (s = t[18]));
    let c;
    (t[19] === e
      ? (c = t[20])
      : ((c = (0, V.jsxs)(`div`, {
          "aria-hidden": e,
          className: n,
          role: `status`,
          children: [a, s],
        })),
        (t[19] = e),
        (t[20] = c)),
      (P = c));
  }
  let I;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (e) => {
        let { videoWidth: t, videoHeight: n } = e.currentTarget;
        t > 0 && n > 0 && ee(t / n);
      }),
      (t[21] = I))
    : (I = t[21]);
  let L = I,
    R;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = i(
        F.viewport,
        `relative flex min-h-0 flex-1 items-center justify-center bg-media-background pb-12`,
      )),
      (t[22] = R))
    : (R = t[22]);
  let W;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = i(F.videoFrame, `relative`)), (t[23] = W))
    : (W = t[23]);
  let G = w === `streaming` || void 0,
    K = `min(100cqw, ${100 * E}cqh)`,
    q = `min(100cqh, ${100 / E}cqw)`,
    J;
  t[24] !== K || t[25] !== q
    ? ((J = { width: K, height: q }), (t[24] = K), (t[25] = q), (t[26] = J))
    : (J = t[26]);
  let Y;
  t[27] === h
    ? (Y = t[28])
    : ((Y = h.formatMessage({
        id: `chatgptConversations.cloudBrowser.liveView.ariaLabel`,
        defaultMessage: `Live cloud browser`,
        description: `Accessible label for the interactive video of the cloud browser used by a ChatGPT Work task`,
      })),
      (t[27] = h),
      (t[28] = Y));
  let X;
  t[29] === u
    ? (X = t[30])
    : ((X = (e) => {
        (e.currentTarget.focus(),
          u && b.current && y.current?.setMode(O.CONTROL));
      }),
      (t[29] = u),
      (t[30] = X));
  let Z;
  t[31] !== Y || t[32] !== X
    ? ((Z = (0, V.jsx)(`video`, {
        ref: v,
        "aria-label": Y,
        className: `size-full object-contain transition-opacity duration-relaxed ease-enter focus-visible:outline-none motion-reduce:transition-none`,
        autoPlay: !0,
        muted: !0,
        playsInline: !0,
        tabIndex: 0,
        onLoadedMetadata: L,
        onResize: L,
        onPointerDown: X,
      })),
      (t[31] = Y),
      (t[32] = X),
      (t[33] = Z))
    : (Z = t[33]);
  let Q;
  t[34] !== c || t[35] !== u || t[36] !== N || t[37] !== d
    ? ((Q =
        !N && !u
          ? (0, V.jsx)(te, {
              label: c,
              onActivate: () => {
                ((S.current = !0), d(), v.current?.focus());
                let e = y.current;
                e == null || !b.current
                  ? (C.current = !0)
                  : e.setMode(O.CONTROL);
              },
            })
          : null),
      (t[34] = c),
      (t[35] = u),
      (t[36] = N),
      (t[37] = d),
      (t[38] = Q))
    : (Q = t[38]);
  let $;
  return (
    t[39] !== P || t[40] !== J || t[41] !== Z || t[42] !== Q || t[43] !== G
      ? (($ = (0, V.jsx)(`div`, {
          className: R,
          "data-codex-cloud-browser": !0,
          children: (0, V.jsxs)(`div`, {
            className: W,
            "data-streaming": G,
            style: J,
            children: [Z, P, Q],
          }),
        })),
        (t[39] = P),
        (t[40] = J),
        (t[41] = Z),
        (t[42] = Q),
        (t[43] = G),
        (t[44] = $))
      : ($ = t[44]),
    $
  );
}
async function re(e, t) {
  let { body: n, headers: r } = t;
  return b
    .getInstance()
    .fetch(e, { method: `POST`, body: n, headers: { ...r, ...v() } });
}
function ie(e) {
  return e === `connection-error` || e === `handoff-error` ? e : `streaming`;
}
function ae(e) {
  let t = new URL(
    `https://chatgpt.com/backend-api`.includes(`chatgpt-staging.com`)
      ? `https://realtime.chatgpt-staging.com/v1/cua`
      : `https://realtime.chatgpt.com/v1/cua`,
  );
  return (
    t.searchParams.set(`cid`, e),
    t.searchParams.set(`source`, `flora`),
    t.toString()
  );
}
var z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((z = _()),
      k(),
      d(),
      g(),
      (B = p()),
      s(),
      y(),
      a(),
      m(),
      n(),
      S(),
      ee(),
      I(),
      (V = h()),
      t(),
      (H = 2e4),
      (U = 1e3),
      u(async () => {
        let { LocalCloudBrowserLiveView: e } = await c(
          async () => {
            let { LocalCloudBrowserLiveView: e } = await import(
              `./cloud-browser-local-live-view-304b7a60acbd.js`
            );
            return { LocalCloudBrowserLiveView: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
          import.meta.url,
        );
        return e;
      }));
  }))();
}
function G(e) {
  let t = (0, K.c)(20),
    {
      conversationId: n,
      browserOwnerConversationId: r,
      renderSlots: i,
      targetTabId: a,
    } = e,
    [o, s] = (0, q.useState)(!1),
    c = f(w, n),
    l = f(T, n),
    u = c[E(l, c)],
    d;
  if (
    t[0] !== u?.browser_conversation_id ||
    t[1] !== r ||
    t[2] !== n ||
    t[3] !== o ||
    t[4] !== i ||
    t[5] !== l.mode ||
    t[6] !== c ||
    t[7] !== a
  ) {
    let e;
    t[9] !== u?.browser_conversation_id ||
    t[10] !== r ||
    t[11] !== n ||
    t[12] !== o ||
    t[13] !== l.mode ||
    t[14] !== a
      ? ((e =
          l.mode === `live`
            ? (0, J.jsx)(
                L,
                {
                  conversationId: n,
                  browserOwnerConversationId: r ?? u?.browser_conversation_id,
                  isControlActivated: o,
                  onControlActivation: () => s(!0),
                  targetTabId: a,
                },
                a ?? `active-browser-tab`,
              )
            : void 0),
        (t[9] = u?.browser_conversation_id),
        (t[10] = r),
        (t[11] = n),
        (t[12] = o),
        (t[13] = l.mode),
        (t[14] = a),
        (t[15] = e))
      : (e = t[15]);
    let f;
    (t[16] !== n || t[17] !== c || t[18] !== e
      ? ((f = (0, J.jsx)(j, {
          conversationId: n,
          liveView: e,
          screenshots: c,
          variant: `expanded`,
        })),
        (t[16] = n),
        (t[17] = c),
        (t[18] = e),
        (t[19] = f))
      : (f = t[19]),
      (d = i({ headerRows: [], content: f })),
      (t[0] = u?.browser_conversation_id),
      (t[1] = r),
      (t[2] = n),
      (t[3] = o),
      (t[4] = i),
      (t[5] = l.mode),
      (t[6] = c),
      (t[7] = a),
      (t[8] = d));
  } else d = t[8];
  return d;
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = _()), g(), (q = p()), W(), A(), C(), (J = h()));
  }))();
}
Y();
export { G as ChatGptCloudBrowserSidePanel };
//# sourceMappingURL=cloud-browser-side-panel-22d9ee069988.js.map
