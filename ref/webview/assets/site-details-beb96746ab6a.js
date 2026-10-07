import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  BS as n,
  C5 as r,
  GJt as i,
  KJt as a,
  ME as o,
  Mdt as ee,
  Nin as s,
  Oin as c,
  PE as l,
  Rin as u,
  VS as d,
  WS as f,
  X4 as te,
  YS as p,
  ZS as ne,
  eC as re,
  eln as m,
  f7t as h,
  m6 as g,
  m7t as _,
  sfn as v,
  tC as y,
  vtt as b,
  wdt as x,
} from "./app-shared-122c56612a72.js";
import {
  JO as S,
  Uln as C,
  Vln as w,
  Xln as T,
  YO as E,
  Zln as D,
  eyn as O,
  tyn as ie,
} from "./app-initial-69cd8dbddec5.js";
import { Y as ae, t as k } from "./src-fedac4a6fc4d.js";
import { n as oe, t as A } from "./link-copied-toast-6adfe4dfed19.js";
import { n as j, t as M } from "./site-preview-d32d91decbe9.js";
function N(e) {
  let a = (0, P.c)(61),
    {
      site: c,
      creatorName: l,
      onOpenSite: d,
      onClose: p,
      onCloseAutoFocus: m,
    } = e,
    h = _(i),
    v = u(),
    { data: y } = ee(c.thumbnail_url ?? null),
    b = c.open_url ?? null,
    x;
  a[0] !== b || a[1] !== c.title
    ? ((x = S(b) ?? c.title), (a[0] = b), (a[1] = c.title), (a[2] = x))
    : (x = a[2]);
  let C = x,
    E;
  a[3] !== b || a[4] !== d || a[5] !== C
    ? ((E =
        b == null
          ? C
          : (0, F.jsx)(
              w,
              {
                href: b,
                initiator: `mcp_app_resource`,
                openTarget: `external-browser`,
                underline: `none`,
                onActivate: d,
                children: C,
              },
              `site-url`,
            )),
      (a[3] = b),
      (a[4] = d),
      (a[5] = C),
      (a[6] = E))
    : (E = a[6]);
  let D = E,
    O;
  a[7] !== b || a[8] !== d
    ? ((O = (e) => {
        b != null &&
          (d(),
          ie({
            event: e,
            href: b,
            initiator: `mcp_app_resource`,
            openTarget: `external-browser`,
            disposition: `new-tab`,
          }));
      }),
      (a[7] = b),
      (a[8] = d),
      (a[9] = O))
    : (O = a[9]);
  let k = O,
    A;
  a[10] === m
    ? (A = a[11])
    : ((A = { onCloseAutoFocus: m }), (a[10] = m), (a[11] = A));
  let j;
  a[12] === v
    ? (j = a[13])
    : ((j = v.formatMessage({
        id: `profile.showcase.site.close`,
        defaultMessage: `Close site preview`,
        description: `Accessible label for closing a site preview over the profile`,
      })),
      (a[12] = v),
      (a[13] = j));
  let N;
  a[14] === p
    ? (N = a[15])
    : ((N = (e) => {
        e || p();
      }),
      (a[14] = p),
      (a[15] = N));
  let I;
  a[16] === c.title
    ? (I = a[17])
    : ((I = (0, F.jsx)(re, { children: c.title })),
      (a[16] = c.title),
      (a[17] = I));
  let L;
  a[18] !== l || a[19] !== D
    ? ((L = l
        ? (0, F.jsx)(s, {
            id: `profile.showcase.site.subtitle`,
            defaultMessage: `{siteUrl} · {creatorName}`,
            description: `Site address and its creator's display name below the site preview title`,
            values: { siteUrl: D, creatorName: l },
          })
        : D),
      (a[18] = l),
      (a[19] = D),
      (a[20] = L))
    : (L = a[20]);
  let R;
  a[21] === L
    ? (R = a[22])
    : ((R = (0, F.jsx)(t, { children: L })), (a[21] = L), (a[22] = R));
  let z;
  a[23] !== v || a[24] !== c.title
    ? ((z = v.formatMessage(
        {
          id: `profile.showcase.site.previewAlt`,
          defaultMessage: `{siteTitle} site preview`,
          description: `Alt text for a screenshot of the showcased site`,
        },
        { siteTitle: c.title },
      )),
      (a[23] = v),
      (a[24] = c.title),
      (a[25] = z))
    : (z = a[25]);
  let B;
  a[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, F.jsx)(M, {
        aspectRatio: `landscape`,
        screenshotUrl: null,
        viewMode: `grid`,
      })),
      (a[26] = B))
    : (B = a[26]);
  let V;
  a[27] !== v || a[28] !== b || a[29] !== k
    ? ((V =
        b != null &&
        (0, F.jsx)(o, {
          "aria-label": v.formatMessage({
            id: `profile.showcase.site.open`,
            defaultMessage: `Open site in a new tab`,
            description: `Accessible label for the corner button on a site preview`,
          }),
          color: `mediaOverlay`,
          size: `iconCircle`,
          onClick: k,
          children: (0, F.jsx)(T, {
            ExternalIcon: g,
            href: b,
            openTarget: `external-browser`,
          }),
        })),
      (a[27] = v),
      (a[28] = b),
      (a[29] = k),
      (a[30] = V))
    : (V = a[30]);
  let H = b == null,
    U;
  a[31] !== b || a[32] !== h
    ? ((U = (e) => {
        b != null &&
          n(b, e).then((e) => {
            e && oe(h);
          });
      }),
      (a[31] = b),
      (a[32] = h),
      (a[33] = U))
    : (U = a[33]);
  let W, G;
  a[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, F.jsx)(r, {})),
      (G = (0, F.jsx)(s, {
        id: `profile.showcase.site.copyLink`,
        defaultMessage: `Copy link`,
        description: `Button that copies the showcased site's URL to the clipboard`,
      })),
      (a[34] = W),
      (a[35] = G))
    : ((W = a[34]), (G = a[35]));
  let K;
  a[36] !== H || a[37] !== U
    ? ((K = (0, F.jsxs)(o, {
        color: `outlineGhost`,
        radius: `full`,
        disabled: H,
        onClick: U,
        children: [W, G],
      })),
      (a[36] = H),
      (a[37] = U),
      (a[38] = K))
    : (K = a[38]);
  let q = b == null,
    J;
  a[39] === b
    ? (J = a[40])
    : ((J =
        b != null &&
        (0, F.jsx)(T, {
          ExternalIcon: te,
          href: b,
          openTarget: `external-browser`,
        })),
      (a[39] = b),
      (a[40] = J));
  let Y;
  a[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, F.jsx)(s, {
        id: `profile.showcase.site.view`,
        defaultMessage: `View site`,
        description: `Button that opens the showcased site in a new browser tab`,
      })),
      (a[41] = Y))
    : (Y = a[41]);
  let X;
  a[42] !== k || a[43] !== q || a[44] !== J
    ? ((X = (0, F.jsxs)(o, {
        radius: `full`,
        disabled: q,
        onClick: k,
        children: [J, Y],
      })),
      (a[42] = k),
      (a[43] = q),
      (a[44] = J),
      (a[45] = X))
    : (X = a[45]);
  let Z;
  a[46] !== K || a[47] !== X
    ? ((Z = (0, F.jsxs)(f, { children: [K, X] })),
      (a[46] = K),
      (a[47] = X),
      (a[48] = Z))
    : (Z = a[48]);
  let Q;
  a[49] !== y ||
  a[50] !== z ||
  a[51] !== V ||
  a[52] !== Z ||
  a[53] !== I ||
  a[54] !== R
    ? ((Q = (0, F.jsx)(ae, {
        title: I,
        subtitle: R,
        screenshotSrc: y,
        previewAlt: z,
        fallback: B,
        openButton: V,
        actions: Z,
      })),
      (a[49] = y),
      (a[50] = z),
      (a[51] = V),
      (a[52] = Z),
      (a[53] = I),
      (a[54] = R),
      (a[55] = Q))
    : (Q = a[55]);
  let $;
  return (
    a[56] !== Q || a[57] !== A || a[58] !== j || a[59] !== N
      ? (($ = (0, F.jsx)(ne, {
          open: !0,
          size: `xwide`,
          contentProps: A,
          dialogCloseLabel: j,
          onOpenChange: N,
          children: Q,
        })),
        (a[56] = Q),
        (a[57] = A),
        (a[58] = j),
        (a[59] = N),
        (a[60] = $))
      : ($ = a[60]),
    $
  );
}
var P, F;
function I() {
  return (I = e(() => {
    ((P = v()),
      k(),
      h(),
      c(),
      x(),
      E(),
      l(),
      y(),
      p(),
      C(),
      O(),
      D(),
      b(),
      a(),
      A(),
      d(),
      j(),
      (F = m()));
  }))();
}
I();
export { N as ShowcaseSiteDetails };
//# sourceMappingURL=site-details-beb96746ab6a.js.map
