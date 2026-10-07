import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Dan as n,
  Ean as r,
  FE as i,
  Hcn as a,
  IE as o,
  ME as ee,
  Nin as te,
  Oan as ne,
  Oin as s,
  P$ as c,
  PE as l,
  Rin as u,
  Tan as d,
  Ucn as f,
  _7t as re,
  cfn as p,
  eln as m,
  f7t as h,
  kan as g,
  m7t as ie,
  sfn as _,
} from "./app-shared-122c56612a72.js";
import {
  Akn as v,
  GOn as ae,
  KOn as y,
  N2 as oe,
  P2 as b,
  UOn as se,
  Wxn as x,
  aTn as ce,
  nTn as le,
  qOn as ue,
} from "./app-initial-69cd8dbddec5.js";
import { Qo as de, Yo as S, Zo as C } from "./app-primary-1a9a7a89414a.js";
var fe, pe, w, T, E, D;
function O() {
  return (O = e(() => {
    ((fe = `_preview_1t5j6_2`),
      (pe = `_controls_1t5j6_2`),
      (w = `_hostname_1t5j6_2`),
      (T = `_surface_1t5j6_2`),
      (E = `_loading_1t5j6_2`),
      (D = {
        preview: fe,
        controls: pe,
        hostname: w,
        surface: T,
        loading: E,
        "show-loading": `_show-loading_1t5j6_2`,
      }));
  }))();
}
function k(e) {
  let t = (0, me.c)(71),
    {
      activeIndex: o,
      conversationId: ee,
      isLive: s,
      liveButton: c,
      liveView: l,
      onOpen: f,
      onSelect: p,
      screenshots: m,
      variant: h,
    } = e,
    g = u(),
    ie = re(v, ee),
    _ = m[o],
    y = _?.browser_conversation_id ?? ie,
    b = _?.image_asset_pointer.asset_pointer ?? ``,
    x;
  t[0] === y
    ? (x = t[1])
    : ((x = y == null ? void 0 : oe(y)), (t[0] = y), (t[1] = x));
  let { dataUrl: le, isError: de, src: S } = ce(b, x),
    [C, fe] = (0, A.useState)(null),
    [pe, w] = (0, A.useState)(null),
    [T, E] = (0, A.useState)(!1),
    O = _ != null && y != null;
  if (!O && h === `compact`) return l ?? c;
  let k = le ?? S,
    M = de || pe === b,
    N = l == null ? C?.current.screenshot : _,
    P;
  t[2] === N
    ? (P = t[3])
    : ((P = N == null ? null : se(N)), (t[2] = N), (t[3] = P));
  let F = P,
    I;
  t[4] === N ? (I = t[5]) : ((I = N != null && ue(N)), (t[4] = N), (t[5] = I));
  let L = I,
    he = !M && N?.image_asset_pointer.asset_pointer !== b,
    R = m.length - +(h === `compact`),
    z = h === `expanded` ? N?.tool_summary : void 0,
    B;
  t[6] !== o ||
  t[7] !== O ||
  t[8] !== g ||
  t[9] !== s ||
  t[10] !== T ||
  t[11] !== R ||
  t[12] !== p ||
  t[13] !== m ||
  t[14] !== h
    ? ((B =
        O && R > 0
          ? (0, j.jsxs)(d, {
              className: `relative flex h-6 w-full touch-none items-center`,
              dir: `ltr`,
              max: R,
              min: 0,
              step: 1,
              value: [h === `expanded` && s ? R : o],
              onBlur: () => E(!1),
              onKeyDown: () => E(!1),
              onPointerDown: () => E(!0),
              onValueChange: (e) => {
                let [t] = e;
                t != null && p(t);
              },
              children: [
                (0, j.jsxs)(ne, {
                  className: `relative h-2 grow cursor-interaction rounded-full bg-media-foreground/40`,
                  children: [
                    (0, j.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute inset-x-2 top-1/2`,
                      children: ae(m).map((e) =>
                        (0, j.jsx)(
                          `span`,
                          {
                            className: `absolute size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-media-foreground/75`,
                            style: { left: `${(e / R) * 100}%` },
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, j.jsx)(r, {
                      className: `absolute h-full rounded-full bg-media-foreground/90`,
                    }),
                  ],
                }),
                (0, j.jsx)(n, {
                  "aria-label": g.formatMessage({
                    id: `chatgptConversations.cloudBrowser.preview.timeline`,
                    defaultMessage: `Cloud browser activity timeline`,
                    description: `Accessible label for the slider that replays screenshots captured while a ChatGPT Work task uses its cloud browser`,
                  }),
                  className: a(
                    `block size-4 cursor-interaction rounded-full border border-default bg-media-foreground shadow-md transition-transform duration-basic focus-visible:outline-none active:scale-110 motion-reduce:transition-none`,
                    !T && `focus-visible:ring-2 focus-visible:ring-ring`,
                  ),
                }),
              ],
            })
          : null),
      (t[6] = o),
      (t[7] = O),
      (t[8] = g),
      (t[9] = s),
      (t[10] = T),
      (t[11] = R),
      (t[12] = p),
      (t[13] = m),
      (t[14] = h),
      (t[15] = B))
    : (B = t[15]);
  let V = B,
    H;
  t[16] !== O ||
  t[17] !== F ||
  t[18] !== g ||
  t[19] !== s ||
  t[20] !== he ||
  t[21] !== L ||
  t[22] !== b ||
  t[23] !== z ||
  t[24] !== h
    ? ((H =
        O && !(h === `expanded` && s) && (F != null || L || z != null)
          ? (0, j.jsx)(`div`, {
              className: a(
                D.hostname,
                `pointer-events-none absolute start-2 end-2 bottom-2 flex min-w-0 transition-transform duration-relaxed ease-enter motion-reduce:transition-none`,
              ),
              children: (0, j.jsxs)(`span`, {
                className: `flex min-w-0 items-center rounded-md bg-media-background/50 px-2 py-1 text-xs font-medium text-media-foreground/70 shadow-sm`,
                children: [
                  (0, j.jsxs)(`span`, {
                    className: `flex min-w-0 items-center gap-2`,
                    children: [
                      F != null || L
                        ? (0, j.jsx)(`span`, {
                            className: `truncate`,
                            children: L
                              ? (0, j.jsx)(te, {
                                  id: `chatgptConversations.cloudBrowser.preview.sites`,
                                  defaultMessage: `Sites`,
                                  description: `Product name shown below a cloud-browser preview of an unpublished ChatGPT Sites website`,
                                })
                              : F,
                          })
                        : null,
                      z == null
                        ? null
                        : (0, j.jsxs)(j.Fragment, {
                            children: [
                              F != null || L
                                ? (0, j.jsx)(`span`, {
                                    "aria-hidden": !0,
                                    className: `before:content-['·']`,
                                  })
                                : null,
                              (0, j.jsx)(`span`, {
                                className: `truncate text-media-foreground`,
                                children: z,
                              }),
                            ],
                          }),
                    ],
                  }),
                  he
                    ? (0, j.jsx)(
                        `span`,
                        {
                          "aria-label": g.formatMessage({
                            id: `chatgptConversations.cloudBrowser.preview.loading`,
                            defaultMessage: `Loading browser screenshot`,
                            description: `Accessible status beside the cloud browser hostname while the selected replay screenshot loads; the previous screenshot stays visible`,
                          }),
                          className: a(
                            D.loading,
                            `flex w-0 shrink-0 overflow-hidden text-media-foreground`,
                          ),
                          role: `status`,
                          children: (0, j.jsx)(i, { className: `icon-2xs` }),
                        },
                        b,
                      )
                    : null,
                ],
              }),
            })
          : null),
      (t[16] = O),
      (t[17] = F),
      (t[18] = g),
      (t[19] = s),
      (t[20] = he),
      (t[21] = L),
      (t[22] = b),
      (t[23] = z),
      (t[24] = h),
      (t[25] = H))
    : (H = t[25]);
  let ge = H,
    _e = h === `compact` ? `w-full rounded-xl` : `h-full`,
    U;
  t[26] === _e
    ? (U = t[27])
    : ((U = a(
        D.preview,
        `relative flex min-h-0 min-w-0 flex-col select-none`,
        _e,
      )),
      (t[26] = _e),
      (t[27] = U));
  let ve = V != null || void 0,
    ye =
      h === `compact`
        ? `border border-default bg-surface`
        : `bg-media-background`,
    W;
  t[28] === ye
    ? (W = t[29])
    : ((W = a(
        D.surface,
        `relative flex min-h-0 flex-1 flex-col overflow-clip`,
        ye,
      )),
      (t[28] = ye),
      (t[29] = W));
  let be =
      h === `compact` ? `absolute inset-0` : `relative flex min-h-0 flex-1`,
    G;
  t[30] !== O || t[31] !== C || t[32] !== M || t[33] !== l || t[34] !== h
    ? ((G =
        l ??
        (O &&
          (C == null
            ? (0, j.jsx)(`div`, {
                className: a(
                  `absolute inset-0 flex items-center justify-center p-4 text-center text-xs`,
                  h === `compact`
                    ? `text-secondary`
                    : `text-media-foreground/70`,
                ),
                role: `status`,
                children: M
                  ? (0, j.jsx)(te, {
                      id: `chatgptConversations.cloudBrowser.preview.loadFailed`,
                      defaultMessage: `Couldn’t load browser screenshot`,
                      description: `Status inside the cloud browser preview when its first screenshot cannot be downloaded or decoded`,
                    })
                  : (0, j.jsx)(i, { className: `icon-sm` }),
              })
            : [C.previous, C.current].map((e) =>
                e == null
                  ? null
                  : (0, j.jsx)(
                      `img`,
                      {
                        alt: ``,
                        className: a(
                          `absolute inset-0 size-full`,
                          h === `compact`
                            ? `object-cover object-top`
                            : `bg-media-background object-contain`,
                        ),
                        decoding: `async`,
                        draggable: !1,
                        src: e.src,
                      },
                      e.screenshot.image_asset_pointer.asset_pointer,
                    ),
              )))),
      (t[30] = O),
      (t[31] = C),
      (t[32] = M),
      (t[33] = l),
      (t[34] = h),
      (t[35] = G))
    : (G = t[35]);
  let K;
  t[36] !== O || t[37] !== k || t[38] !== b || t[39] !== _
    ? ((K =
        k == null || !O
          ? null
          : (0, j.jsx)(
              `img`,
              {
                alt: ``,
                "aria-hidden": !0,
                className: `pointer-events-none absolute size-px opacity-0`,
                decoding: `async`,
                src: k,
                onError: () => w(b),
                onLoad: (e) => {
                  let t = e.currentTarget;
                  t.decode().then(
                    () => {
                      t.isConnected &&
                        (w(null),
                        fe((e) =>
                          e?.current.screenshot.image_asset_pointer
                            .asset_pointer === b
                            ? e
                            : {
                                current: { screenshot: _, src: k },
                                previous: e?.current ?? null,
                              },
                        ));
                    },
                    () => {
                      t.isConnected && w(b);
                    },
                  );
                },
              },
              b,
            )),
      (t[36] = O),
      (t[37] = k),
      (t[38] = b),
      (t[39] = _),
      (t[40] = K))
    : (K = t[40]);
  let q;
  t[41] !== g || t[42] !== l || t[43] !== f
    ? ((q =
        f == null || l != null
          ? null
          : (0, j.jsx)(`button`, {
              "aria-label": g.formatMessage({
                id: `chatgptConversations.cloudBrowser.preview.open`,
                defaultMessage: `Open cloud browser`,
                description: `Accessible label for the cloud-browser screenshot preview; activating it opens the larger browser side panel`,
              }),
              className: `absolute inset-0 cursor-interaction focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
              type: `button`,
              onClick: f,
            })),
      (t[41] = g),
      (t[42] = l),
      (t[43] = f),
      (t[44] = q))
    : (q = t[44]);
  let J;
  t[45] !== be || t[46] !== G || t[47] !== K || t[48] !== q
    ? ((J = (0, j.jsxs)(`div`, { className: be, children: [G, K, q] })),
      (t[45] = be),
      (t[46] = G),
      (t[47] = K),
      (t[48] = q),
      (t[49] = J))
    : (J = t[49]);
  let Y;
  t[50] !== O || t[51] !== h
    ? ((Y =
        h === `expanded` ? a(`relative shrink-0`, O && `h-16`) : `contents`),
      (t[50] = O),
      (t[51] = h),
      (t[52] = Y))
    : (Y = t[52]);
  let X;
  t[53] !== O || t[54] !== c || t[55] !== l || t[56] !== V
    ? ((X =
        (O || l == null) &&
        (V == null
          ? c
          : (0, j.jsxs)(`div`, {
              className: a(
                D.controls,
                `absolute inset-x-0 bottom-0 flex min-w-0 items-center gap-2 px-4 pb-2 text-media-foreground`,
              ),
              children: [
                (0, j.jsx)(`div`, { className: `min-w-0 flex-1`, children: V }),
                c,
              ],
            }))),
      (t[53] = O),
      (t[54] = c),
      (t[55] = l),
      (t[56] = V),
      (t[57] = X))
    : (X = t[57]);
  let Z;
  t[58] !== ge || t[59] !== Y || t[60] !== X
    ? ((Z = (0, j.jsxs)(`div`, { className: Y, children: [X, ge] })),
      (t[58] = ge),
      (t[59] = Y),
      (t[60] = X),
      (t[61] = Z))
    : (Z = t[61]);
  let Q;
  t[62] !== W || t[63] !== J || t[64] !== Z
    ? ((Q = (0, j.jsxs)(`div`, { className: W, children: [J, Z] })),
      (t[62] = W),
      (t[63] = J),
      (t[64] = Z),
      (t[65] = Q))
    : (Q = t[65]);
  let $;
  return (
    t[66] !== Q || t[67] !== U || t[68] !== ve || t[69] !== h
      ? (($ = (0, j.jsx)(`div`, {
          className: U,
          "data-has-timeline": ve,
          "data-variant": h,
          children: Q,
        })),
        (t[66] = Q),
        (t[67] = U),
        (t[68] = ve),
        (t[69] = h),
        (t[70] = $))
      : ($ = t[70]),
    $
  );
}
var me, A, j;
function M() {
  return (M = e(() => {
    ((me = _()),
      g(),
      f(),
      h(),
      (A = p()),
      s(),
      o(),
      le(),
      b(),
      x(),
      y(),
      O(),
      (j = m()));
  }))();
}
function N(e) {
  let n = (0, P.c)(29),
    {
      conversationId: r,
      liveView: i,
      onOpen: a,
      screenshots: o,
      variant: ne,
    } = e,
    s = ne === void 0 ? `compact` : ne,
    c = ie(t),
    l = re(S, r),
    u;
  n[0] !== l || n[1] !== o
    ? ((u = C(l, o)), (n[0] = l), (n[1] = o), (n[2] = u))
    : (u = n[2]);
  let d = u,
    f;
  n[3] !== r || n[4] !== l || n[5] !== c || n[6] !== s
    ? ((f =
        s === `expanded`
          ? (0, F.jsx)(ee, {
              className: `relative`,
              "aria-pressed": l.mode === `live`,
              color: l.mode === `live` ? `mediaSolid` : `mediaSubtle`,
              size: `compact`,
              onClick: () => {
                c.set(S, r, { mode: `live` });
              },
              children: (0, F.jsx)(te, {
                id: `chatgptConversations.cloudBrowser.sidePanel.live`,
                defaultMessage: `LIVE`,
                description: `Short uppercase button beside the cloud-browser activity timeline that switches from screenshot replay back to the live interactive browser`,
              }),
            })
          : null),
      (n[3] = r),
      (n[4] = l),
      (n[5] = c),
      (n[6] = s),
      (n[7] = f))
    : (f = n[7]);
  let p = f;
  if (o.length === 0 && s === `compact`) return i ?? p;
  let m;
  n[8] !== r || n[9] !== c || n[10] !== o || n[11] !== s
    ? ((m = (e) => {
        if (e === o.length || (s === `compact` && e === o.length - 1)) {
          c.set(S, r, { mode: `live` });
          return;
        }
        let t = o[e];
        t != null &&
          c.set(S, r, {
            mode: `replay`,
            selectedAssetPointer: t.image_asset_pointer.asset_pointer,
          });
      }),
      (n[8] = r),
      (n[9] = c),
      (n[10] = o),
      (n[11] = s),
      (n[12] = m))
    : (m = n[12]);
  let h = m,
    g = l.mode === `live`,
    _;
  n[13] !== d || n[14] !== r || n[15] !== a || n[16] !== c || n[17] !== o.length
    ? ((_ =
        a == null
          ? void 0
          : () => {
              (d === o.length - 1 && c.set(S, r, { mode: `live` }), a());
            }),
      (n[13] = d),
      (n[14] = r),
      (n[15] = a),
      (n[16] = c),
      (n[17] = o.length),
      (n[18] = _))
    : (_ = n[18]);
  let v;
  return (
    n[19] !== d ||
    n[20] !== r ||
    n[21] !== p ||
    n[22] !== i ||
    n[23] !== o ||
    n[24] !== h ||
    n[25] !== g ||
    n[26] !== _ ||
    n[27] !== s
      ? ((v = (0, F.jsx)(
          k,
          {
            activeIndex: d,
            conversationId: r,
            isLive: g,
            liveButton: p,
            liveView: i,
            onOpen: _,
            onSelect: h,
            screenshots: o,
            variant: s,
          },
          r,
        )),
        (n[19] = d),
        (n[20] = r),
        (n[21] = p),
        (n[22] = i),
        (n[23] = o),
        (n[24] = h),
        (n[25] = g),
        (n[26] = _),
        (n[27] = s),
        (n[28] = v))
      : (v = n[28]),
    v
  );
}
var P, F;
function I() {
  return (I = e(() => {
    ((P = _()), h(), s(), l(), c(), M(), de(), (F = m()));
  }))();
}
export { I as n, N as t };
//# sourceMappingURL=cloud-browser-preview-1257e255ffce.js.map
