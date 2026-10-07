import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  CE as n,
  G7 as r,
  GJt as i,
  GS as a,
  KJt as o,
  KS as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  SE as f,
  UPt as p,
  US as m,
  WS as h,
  YPt as g,
  YS as _,
  ZS as v,
  cfn as y,
  eC as b,
  eln as x,
  f7t as S,
  m7t as C,
  sfn as w,
  tC as T,
  vtt as E,
} from "./app-shared-122c56612a72.js";
function D(e) {
  let n = (0, A.c)(41),
    {
      hostname: o,
      isExitingAnnotationMode: u,
      onRespond: d,
      onCloseAutoFocus: p,
    } = e,
    _ = C(i),
    [y, x] = (0, j.useState)(!1),
    S;
  n[0] !== y || n[1] !== d || n[2] !== _
    ? ((S = async (e) => {
        if (!y) {
          x(!0);
          try {
            if (!(await d(e))) {
              x(!1);
              return;
            }
            e ||
              _.get(g).info(
                (0, M.jsx)(l, {
                  id: `thread.browser.siteAnnotationPermission.blocked`,
                  defaultMessage: `Annotation features blocked for this site. You can still annotate the page yourself.`,
                  description: `Toast confirming that site-provided annotation features have been blocked, while the user can still annotate the page manually`,
                }),
              );
          } catch {
            (x(!1),
              _.get(g).danger(
                (0, M.jsx)(l, {
                  id: `thread.browser.siteAnnotationPermission.saveError`,
                  defaultMessage: `Could not save your choice. Please try again.`,
                  description: `Error toast when saving whether a website may change annotation mode fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `thread.browser.siteAnnotationPermission.saveError`,
                  },
                },
              ));
          }
        }
      }),
      (n[0] = y),
      (n[1] = d),
      (n[2] = _),
      (n[3] = S))
    : (S = n[3]);
  let w = S,
    T;
  n[4] === p
    ? (T = n[5])
    : ((T = (e) => {
        p != null && (e.preventDefault(), p());
      }),
      (n[4] = p),
      (n[5] = T));
  let E;
  n[6] === w
    ? (E = n[7])
    : ((E = (e) => {
        e.key === `Enter` &&
          !e.repeat &&
          e.target === e.currentTarget &&
          (e.preventDefault(), w(!0));
      }),
      (n[6] = w),
      (n[7] = E));
  let D;
  n[8] !== T || n[9] !== E
    ? ((D = {
        onEscapeKeyDown: k,
        onCloseAutoFocus: T,
        onOpenAutoFocus: O,
        onKeyDown: E,
      }),
      (n[8] = T),
      (n[9] = E),
      (n[10] = D))
    : (D = n[10]);
  let N;
  n[11] === w
    ? (N = n[12])
    : ((N = (e) => {
        (e.preventDefault(), w(!0));
      }),
      (n[11] = w),
      (n[12] = N));
  let P;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, M.jsx)(r, { className: `text-secondary` })), (n[13] = P))
    : (P = n[13]);
  let F;
  n[14] === u
    ? (F = n[15])
    : ((F = (0, M.jsx)(b, {
        children: (0, M.jsxs)(`span`, {
          className: `flex items-center gap-2`,
          children: [
            P,
            u
              ? (0, M.jsx)(l, {
                  id: `thread.browser.siteAnnotationPermission.toggleTitleForSite`,
                  defaultMessage: `Let this site toggle annotation mode?`,
                  description: `Title asking whether to let the current website change annotation mode when it requests to turn the mode off`,
                })
              : (0, M.jsx)(l, {
                  id: `thread.browser.siteAnnotationPermission.enterTitleForSite`,
                  defaultMessage: `Let this site start annotation mode?`,
                  description: `Title asking whether to let the current website start annotation mode in the in-app browser`,
                }),
          ],
        }),
      })),
      (n[14] = u),
      (n[15] = F));
  let I;
  n[16] === o
    ? (I = n[17])
    : ((I = (0, M.jsx)(t, {
        children: (0, M.jsx)(l, {
          id: `thread.browser.siteAnnotationPermission.summaryWithDomain`,
          defaultMessage: `Annotation mode lets you leave comments for ChatGPT on the page. {domain} can suggest comments and add context but can’t read or submit your prompts.`,
          description: `Explanation in a website annotation permission dialog. Annotation mode lets the user leave comments for ChatGPT on the page. The domain names the website that can suggest comments and provide context, but cannot read or submit the user's prompts.`,
          values: { domain: o },
        }),
      })),
      (n[16] = o),
      (n[17] = I));
  let L;
  n[18] !== F || n[19] !== I
    ? ((L = (0, M.jsx)(s, {
        children: (0, M.jsx)(a, { title: F, subtitle: I }),
      })),
      (n[18] = F),
      (n[19] = I),
      (n[20] = L))
    : (L = n[20]);
  let R;
  n[21] === w
    ? (R = n[22])
    : ((R = () => void w(!1)), (n[21] = w), (n[22] = R));
  let z;
  n[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, M.jsx)(l, {
        id: `thread.browser.siteAnnotationPermission.block`,
        defaultMessage: `Block`,
        description: `Button that rejects a website's request to change annotation mode and disables annotation features for that domain`,
      })),
      (n[23] = z))
    : (z = n[23]);
  let B;
  n[24] !== y || n[25] !== R
    ? ((B = (0, M.jsx)(c, {
        color: `secondary`,
        disabled: y,
        onClick: R,
        type: `button`,
        children: z,
      })),
      (n[24] = y),
      (n[25] = R),
      (n[26] = B))
    : (B = n[26]);
  let V;
  n[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, M.jsx)(l, {
        id: `thread.browser.siteAnnotationPermission.allow`,
        defaultMessage: `Allow`,
        description: `Button that approves a website's request to change annotation mode and remembers approval for that domain`,
      })),
      (n[27] = V))
    : (V = n[27]);
  let H;
  n[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, M.jsx)(`span`, {
        "aria-hidden": `true`,
        children: (0, M.jsx)(f, { keysLabel: `↵`, variant: `button` }),
      })),
      (n[28] = H))
    : (H = n[28]);
  let U;
  n[29] === y
    ? (U = n[30])
    : ((U = (0, M.jsxs)(c, { disabled: y, type: `submit`, children: [V, H] })),
      (n[29] = y),
      (n[30] = U));
  let W;
  n[31] !== B || n[32] !== U
    ? ((W = (0, M.jsx)(s, { children: (0, M.jsxs)(h, { children: [B, U] }) })),
      (n[31] = B),
      (n[32] = U),
      (n[33] = W))
    : (W = n[33]);
  let G;
  n[34] !== W || n[35] !== N || n[36] !== L
    ? ((G = (0, M.jsxs)(m, {
        as: `form`,
        className: `select-none no-drag`,
        onSubmit: N,
        children: [L, W],
      })),
      (n[34] = W),
      (n[35] = N),
      (n[36] = L),
      (n[37] = G))
    : (G = n[37]);
  let K;
  return (
    n[38] !== G || n[39] !== D
      ? ((K = (0, M.jsx)(v, {
          size: `compact`,
          open: !0,
          showDialogClose: !1,
          shouldIgnoreClickOutside: !0,
          contentProps: D,
          children: G,
        })),
        (n[38] = G),
        (n[39] = D),
        (n[40] = K))
      : (K = n[40]),
    K
  );
}
function O(e) {
  (e.preventDefault(),
    e.currentTarget instanceof HTMLElement && e.currentTarget.focus());
}
function k(e) {
  return e.preventDefault();
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = w()),
      S(),
      (j = y()),
      u(),
      d(),
      T(),
      _(),
      E(),
      n(),
      p(),
      o(),
      (M = x()));
  }))();
}
N();
export { D as BrowserSiteAnnotationPermissionDialog };
//# sourceMappingURL=site-annotation-permission-dialog-dd655ac1e625.js.map
