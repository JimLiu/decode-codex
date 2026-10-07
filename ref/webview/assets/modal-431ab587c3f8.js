import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bvt as n,
  Den as r,
  GJt as i,
  Gvt as a,
  Hcn as o,
  KJt as ee,
  US as te,
  Ucn as s,
  Y5t as c,
  YS as l,
  ZS as ne,
  bE as u,
  cfn as d,
  eC as re,
  eln as f,
  f7t as p,
  i7t as ie,
  jen as m,
  m7t as ae,
  sfn as h,
  tC as g,
  xE as oe,
} from "./app-shared-122c56612a72.js";
import {
  FFt as se,
  Hbt as _,
  PFt as v,
  Ubt as y,
  Uln as b,
  Vln as x,
  eyn as S,
  iFt as ce,
  oFt as le,
  tyn as ue,
} from "./app-initial-69cd8dbddec5.js";
import { Uv as de, Vv as C, Wv as fe } from "./app-primary-1a9a7a89414a.js";
import { n as w, t as pe } from "./actions-8e17a2020b24.js";
function T(e) {
  return [
    `financial_services_terms_homepage_modal`,
    `financial_services_terms_work_tab_home_modal`,
    `financial_services_terms_codex_home_modal`,
  ].includes(e);
}
function me(e) {
  let t = (0, k.c)(7),
    { text: n, allowExternalActions: r } = e,
    i;
  if (t[0] !== r || t[1] !== n) {
    let e;
    (t[3] === r
      ? (e = t[4])
      : ((e = (e) => {
          let { children: t, href: n } = e;
          return r && n?.startsWith(`https://`)
            ? (0, A.jsx)(x, {
                href: n,
                openTarget: `external-browser`,
                initiator: `open_in_browser_bridge`,
                underline: `always`,
                children: t,
              })
            : (0, A.jsx)(A.Fragment, { children: t });
        }),
        (t[3] = r),
        (t[4] = e)),
      (i = y(j.lexer(n), {
        components: {
          blockquote: O,
          code: O,
          del: O,
          h1: O,
          h2: O,
          h3: O,
          h4: O,
          h5: O,
          h6: O,
          pre: O,
          hr: _e,
          img: ge,
          ul: he,
          ol: D,
          p: E,
          a: e,
        },
      })),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i));
  } else i = t[2];
  let a;
  return (
    t[5] === i
      ? (a = t[6])
      : ((a = (0, A.jsx)(A.Fragment, { children: i })), (t[5] = i), (t[6] = a)),
    a
  );
}
function E(e) {
  let { children: t } = e;
  return (0, A.jsx)(`p`, { className: `m-0`, children: t });
}
function D(e) {
  let { children: t } = e;
  return (0, A.jsx)(`ol`, {
    className: `list-decimal ps-5 text-start`,
    children: t,
  });
}
function he(e) {
  let { children: t } = e;
  return (0, A.jsx)(`ul`, {
    className: `list-disc ps-5 text-start`,
    children: t,
  });
}
function ge() {
  return null;
}
function _e() {
  return null;
}
function O(e) {
  let t = (0, k.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, A.jsx)(A.Fragment, { children: n })), (t[0] = n), (t[1] = r)),
    r
  );
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = h()), m(), b(), _(), (A = f()), (j = new r({ gfm: !1 })));
  }))();
}
var N, ve;
function P() {
  return (P = e(() => {
    ((N = `_informationalDescription_9xcds_3`),
      (ve = { informationalDescription: N }));
  }))();
}
function F(e) {
  let t = (0, ye.c)(10),
    r = e.eventAccountId;
  if (r != null && T(e.beacon.beacon_id)) {
    let i = `${r}:${e.beacon.beacon_id}`,
      a;
    t[0] !== r ||
    t[1] !== e.beacon.beacon_id ||
    t[2] !== e.eventMetadata?.suppressLifecycle
      ? ((a = () => {
          !se(e.beacon.beacon_id) &&
            e.eventMetadata?.suppressLifecycle !== !0 &&
            n
              .safePost(`/settings/announcement_viewed`, {
                additionalHeaders: { "ChatGPT-Account-ID": r },
                parameters: {
                  query: {
                    announcement_id: `oai/apps/hasSeenFinancialServicesTerms`,
                  },
                },
              })
              .catch(I);
        }),
        (t[0] = r),
        (t[1] = e.beacon.beacon_id),
        (t[2] = e.eventMetadata?.suppressLifecycle),
        (t[3] = a))
      : (a = t[3]);
    let o;
    return (
      t[4] !== e || t[5] !== i || t[6] !== a
        ? ((o = (0, R.jsx)(L, { ...e, onCompleted: a }, i)),
          (t[4] = e),
          (t[5] = i),
          (t[6] = a),
          (t[7] = o))
        : (o = t[7]),
      o
    );
  }
  let i;
  return (
    t[8] === e
      ? (i = t[9])
      : ((i = (0, R.jsx)(L, { ...e })), (t[8] = e), (t[9] = i)),
    i
  );
}
function I() {}
function L(e) {
  let n = (0, ye.c)(89),
    {
      actionOverrides: r,
      allowExternalActions: a,
      allowRemoteImages: ee,
      analyticsContext: s,
      beacon: c,
      eventAccountId: l,
      eventMetadata: u,
      getActionOverride: d,
      onComposerText: f,
      onCompleted: p,
      onDismiss: m,
      onOpen: h,
      onResolve: g,
      onSendPrompt: se,
      onStartVoice: _,
    } = e,
    v = a === void 0 || a,
    y = ee === void 0 || ee,
    b = ae(i),
    x = c.ui_info,
    S = c.custom_fields?.modal_presentation === `expressive`,
    ce = (0, be.useRef)(!1),
    C;
  n[0] === p
    ? (C = n[1])
    : ((C = () => {
        ce.current || ((ce.current = !0), p?.());
      }),
      (n[0] = p),
      (n[1] = C));
  let w = C,
    T;
  n[2] !== w || n[3] !== m
    ? ((T = () => {
        (m(), w());
      }),
      (n[2] = w),
      (n[3] = m),
      (n[4] = T))
    : (T = n[4]);
  let E = T,
    D = ie(),
    he = oe(),
    [ge, _e] = (0, be.useState)(null),
    O = he
      ? (x.header_image_url_dark ?? x.header_image_url)
      : x.header_image_url,
    k = x.footer_link,
    A = y && O != null && fe(O) ? O : null,
    j = A != null && A !== ge,
    M = c.action_items.length === 0,
    { alignment: N, supporting_text: P, supporting_text_format: F } = x,
    I = k != null && de(k.url) && (v || k.url.startsWith(`/`)) ? k : null,
    L;
  n[5] !== s?.suppressLifecycle ||
  n[6] !== c ||
  n[7] !== D ||
  n[8] !== b ||
  n[9] !== I
    ? ((L = (e) => {
        if (I != null) {
          if (
            (s?.suppressLifecycle !== !0 && le(b, c, I), I.url.startsWith(`/`))
          ) {
            (e.preventDefault(), D(I.url));
            return;
          }
          ue({
            event: e,
            href: I.url,
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          });
        }
      }),
      (n[5] = s?.suppressLifecycle),
      (n[6] = c),
      (n[7] = D),
      (n[8] = b),
      (n[9] = I),
      (n[10] = L))
    : (L = n[10]);
  let z = L,
    B;
  n[11] === h
    ? (B = n[12])
    : ((B = { onOpenAutoFocus: h }), (n[11] = h), (n[12] = B));
  let xe = S ? `expressiveBeacon` : `beaconModal`,
    V;
  n[13] === E
    ? (V = n[14])
    : ((V = (e) => {
        e || E();
      }),
      (n[13] = E),
      (n[14] = V));
  let H;
  n[15] !== j || n[16] !== A || n[17] !== S || n[18] !== x.header_image_alt
    ? ((H = j
        ? (0, R.jsx)(
            `img`,
            {
              alt: x.header_image_alt ?? ``,
              className: o(
                `w-full object-contain object-bottom`,
                S && `aspect-[478/232]`,
              ),
              draggable: !1,
              src: A,
              onError: () => _e(A),
            },
            A,
          )
        : null),
      (n[15] = j),
      (n[16] = A),
      (n[17] = S),
      (n[18] = x.header_image_alt),
      (n[19] = H))
    : (H = n[19]);
  let Se = S ? `gap-1 px-6 pt-5 pb-6` : `px-8`,
    U;
  n[20] !== N ||
  n[21] !== c.action_items.length ||
  n[22] !== j ||
  n[23] !== S ||
  n[24] !== M ||
  n[25] !== P ||
  n[26] !== Se
    ? ((U = o(
        `flex flex-col select-none`,
        Se,
        !S && [
          j ? `gap-2 pt-10` : `gap-6 pt-12`,
          P && `pb-4`,
          !P && j && M && `pb-16`,
          !P && j && !M && `pb-6`,
          !P && !j && `pb-8`,
        ],
        N === `center` || (N == null && (j || c.action_items.length === 0))
          ? `text-center`
          : `text-start`,
      )),
      (n[20] = N),
      (n[21] = c.action_items.length),
      (n[22] = j),
      (n[23] = S),
      (n[24] = M),
      (n[25] = P),
      (n[26] = Se),
      (n[27] = U))
    : (U = n[27]);
  let Ce = S ? `expressiveBeacon` : `default`,
    we = !S && (M ? `heading-lg leading-7` : `heading-dialog`),
    Te = j && `text-balance`,
    W;
  n[28] !== we || n[29] !== Te
    ? ((W = o(we, Te)), (n[28] = we), (n[29] = Te), (n[30] = W))
    : (W = n[30]);
  let G;
  n[31] !== Ce || n[32] !== W || n[33] !== x.title
    ? ((G = (0, R.jsx)(re, { variant: Ce, className: W, children: x.title })),
      (n[31] = Ce),
      (n[32] = W),
      (n[33] = x.title),
      (n[34] = G))
    : (G = n[34]);
  let Ee = S
      ? `text-document leading-5 whitespace-pre-line text-default`
      : `leading-normal text-secondary`,
    De = !S && (M ? ve.informationalDescription : `text-base`),
    K;
  n[35] !== Ee || n[36] !== De
    ? ((K = o(Ee, De)), (n[35] = Ee), (n[36] = De), (n[37] = K))
    : (K = n[37]);
  let q;
  n[38] !== v || n[39] !== x.description || n[40] !== x.description_format
    ? ((q =
        x.description_format === `markdown`
          ? (0, R.jsx)(me, { text: x.description, allowExternalActions: v })
          : x.description),
      (n[38] = v),
      (n[39] = x.description),
      (n[40] = x.description_format),
      (n[41] = q))
    : (q = n[41]);
  let J;
  n[42] !== K || n[43] !== q
    ? ((J = (0, R.jsx)(t, {
        asChild: !0,
        children: (0, R.jsx)(`div`, { className: K, children: q }),
      })),
      (n[42] = K),
      (n[43] = q),
      (n[44] = J))
    : (J = n[44]);
  let Y;
  n[45] !== U || n[46] !== G || n[47] !== J
    ? ((Y = (0, R.jsxs)(`div`, { className: U, children: [G, J] })),
      (n[45] = U),
      (n[46] = G),
      (n[47] = J),
      (n[48] = Y))
    : (Y = n[48]);
  let X;
  n[49] !== N ||
  n[50] !== v ||
  n[51] !== c.action_items.length ||
  n[52] !== j ||
  n[53] !== P ||
  n[54] !== F
    ? ((X = P
        ? (0, R.jsx)(`div`, {
            className: o(
              `px-8 pb-6 text-sm text-secondary select-none`,
              N === `center` ||
                (N == null && (j || c.action_items.length === 0))
                ? `text-center`
                : `text-start`,
            ),
            children:
              F === `markdown`
                ? (0, R.jsx)(me, { text: P, allowExternalActions: v })
                : P,
          })
        : null),
      (n[49] = N),
      (n[50] = v),
      (n[51] = c.action_items.length),
      (n[52] = j),
      (n[53] = P),
      (n[54] = F),
      (n[55] = X))
    : (X = n[55]);
  let Z;
  n[56] !== r ||
  n[57] !== N ||
  n[58] !== v ||
  n[59] !== y ||
  n[60] !== s ||
  n[61] !== c ||
  n[62] !== w ||
  n[63] !== E ||
  n[64] !== l ||
  n[65] !== u ||
  n[66] !== d ||
  n[67] !== S ||
  n[68] !== f ||
  n[69] !== g ||
  n[70] !== se ||
  n[71] !== _
    ? ((Z =
        c.action_items.length > 0
          ? (0, R.jsx)(`div`, {
              className: o(
                `flex flex-col gap-3`,
                S ? `pb-6` : `pb-8`,
                c.custom_fields?.stack_actions !== !0 &&
                  `sm:flex-row sm:flex-wrap sm:items-center`,
                N === `start`
                  ? `items-start justify-start px-8`
                  : `items-stretch justify-center px-6`,
              ),
              children: (0, R.jsx)(pe, {
                actionItems: c.action_items,
                actionOverrides: r,
                allowExternalActions: v,
                allowRemoteImages: y,
                analyticsContext: s,
                beacon: c,
                eventAccountId: l,
                eventMetadata: u,
                getActionOverride: d,
                onActionComplete: (e, t) => {
                  e.type !== `copy` && (g(e, t), w());
                },
                onComposerText: f,
                onDismiss: E,
                onSendPrompt: se,
                onStartVoice: _,
                useExternalBrowser: !0,
                variant: S ? `expressiveModal` : `modal`,
              }),
            })
          : null),
      (n[56] = r),
      (n[57] = N),
      (n[58] = v),
      (n[59] = y),
      (n[60] = s),
      (n[61] = c),
      (n[62] = w),
      (n[63] = E),
      (n[64] = l),
      (n[65] = u),
      (n[66] = d),
      (n[67] = S),
      (n[68] = f),
      (n[69] = g),
      (n[70] = se),
      (n[71] = _),
      (n[72] = Z))
    : (Z = n[72]);
  let Q;
  n[73] !== N || n[74] !== z || n[75] !== I || n[76] !== x.footer_text
    ? ((Q =
        x.footer_text == null
          ? null
          : (0, R.jsx)(`div`, {
              className: o(
                `px-8 pb-10 text-sm text-secondary select-none`,
                N === `center` && `text-center`,
              ),
              children: (0, R.jsxs)(`span`, {
                children: [
                  x.footer_text,
                  I == null
                    ? null
                    : (0, R.jsxs)(R.Fragment, {
                        children: [
                          ` `,
                          (0, R.jsx)(`a`, {
                            className: `underline`,
                            href: I.url,
                            onClick: z,
                            children: I.text,
                          }),
                        ],
                      }),
                ],
              }),
            })),
      (n[73] = N),
      (n[74] = z),
      (n[75] = I),
      (n[76] = x.footer_text),
      (n[77] = Q))
    : (Q = n[77]);
  let $;
  n[78] !== Y || n[79] !== X || n[80] !== Z || n[81] !== Q || n[82] !== H
    ? (($ = (0, R.jsxs)(te, { variant: `chatgpt`, children: [H, Y, X, Z, Q] })),
      (n[78] = Y),
      (n[79] = X),
      (n[80] = Z),
      (n[81] = Q),
      (n[82] = H),
      (n[83] = $))
    : ($ = n[83]);
  let Oe;
  return (
    n[84] !== $ || n[85] !== B || n[86] !== xe || n[87] !== V
      ? ((Oe = (0, R.jsx)(ne, {
          open: !0,
          contentProps: B,
          size: `beacon`,
          variant: xe,
          onOpenChange: V,
          children: $,
        })),
        (n[84] = $),
        (n[85] = B),
        (n[86] = xe),
        (n[87] = V),
        (n[88] = Oe))
      : (Oe = n[88]),
    Oe
  );
}
var ye, be, R;
function z() {
  return (z = e(() => {
    ((ye = h()),
      s(),
      p(),
      (be = d()),
      c(),
      ce(),
      a(),
      v(),
      g(),
      l(),
      S(),
      ee(),
      u(),
      w(),
      M(),
      C(),
      P(),
      (R = f()));
  }))();
}
export { z as n, F as t };
//# sourceMappingURL=modal-431ab587c3f8.js.map
