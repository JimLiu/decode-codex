import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Bvt as r,
  GJt as i,
  GS as a,
  Gvt as o,
  IKt as s,
  KJt as c,
  KS as l,
  LKt as u,
  ME as d,
  Nin as f,
  Oin as p,
  PE as m,
  PKt as h,
  RKt as g,
  Rin as _,
  UPt as v,
  US as y,
  WS as b,
  YPt as x,
  YS as S,
  ZRt as C,
  ZS as w,
  cfn as T,
  eC as E,
  eln as D,
  f7t as O,
  m7t as k,
  sfn as A,
  tC as j,
} from "./app-shared-122c56612a72.js";
import { O as M, u as N } from "./chatgpt_tpp-f471c7c8ab7d.js";
function P(e) {
  let t = (0, F.c)(30),
    { isCurrent: o, signal: s, onAllowed: c, onClose: u } = e,
    p = k(i),
    m = _(),
    h = (0, I.useRef)(!1),
    [g, v] = (0, I.useState)(!1),
    S;
  t[0] !== m ||
  t[1] !== o ||
  t[2] !== c ||
  t[3] !== u ||
  t[4] !== p ||
  t[5] !== s
    ? ((S = async () => {
        if (!h.current) {
          if (!o()) {
            u();
            return;
          }
          ((h.current = !0), v(!0));
          try {
            await r.safePatch(`/flora/browser/config`, {
              requestBody: {
                origin_mutation: {
                  pattern: `http://terminal.local:4173`,
                  decision: `allow`,
                },
              },
              signal: s,
            });
          } catch {
            if (!o()) {
              u();
              return;
            }
            ((h.current = !1),
              v(!1),
              p.get(x).danger(
                m.formatMessage({
                  id: `chatgpt.tpp.onboarding.website_permission.toast.update_failed`,
                  defaultMessage: `Couldn't allow site previews. Please try again`,
                  description: `Error toast after saving permission for ChatGPT to preview unpublished Sites websites fails in Work onboarding. The user can retry Allow. No placeholders.`,
                }),
                {
                  errorAnalytics: {
                    toastId: `site-preview-permission-update-failed`,
                  },
                },
              ));
            return;
          }
          o() ? c() : u();
        }
      }),
      (t[0] = m),
      (t[1] = o),
      (t[2] = c),
      (t[3] = u),
      (t[4] = p),
      (t[5] = s),
      (t[6] = S))
    : (S = t[6]);
  let C = S,
    T = !g,
    D;
  t[7] === u
    ? (D = t[8])
    : ((D = (e) => {
        !e && !h.current && u();
      }),
      (t[7] = u),
      (t[8] = D));
  let O;
  t[9] === C
    ? (O = t[10])
    : ((O = (e) => {
        (e.preventDefault(), C());
      }),
      (t[9] = C),
      (t[10] = O));
  let A;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, L.jsx)(E, {
        className: `select-none`,
        children: (0, L.jsx)(f, {
          id: `chatgpt.tpp.onboarding.website_permission.title`,
          defaultMessage: `Allow ChatGPT to preview your site?`,
          description: `Headline after selecting a website-building task in Work onboarding. Allow permits the cloud browser to preview this and future unpublished Sites websites. No placeholders.`,
        }),
      })),
      (t[11] = A))
    : (A = t[11]);
  let j;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, L.jsx)(l, {
        children: (0, L.jsx)(a, {
          title: A,
          subtitle: (0, L.jsx)(n, {
            children: (0, L.jsx)(f, {
              id: `chatgpt.tpp.onboarding.website_permission.description`,
              defaultMessage: `ChatGPT will use the cloud browser to view and interact with the version you’re building before it is published. This also allows future site previews.`,
              description: `Consent body in Work onboarding. Granting access allows ChatGPT's remote cloud browser to preview the current and future unpublished Sites websites. No placeholders.`,
            }),
          }),
        }),
      })),
      (t[12] = j))
    : (j = t[12]);
  let M;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, L.jsx)(f, {
        id: `chatgpt.tpp.onboarding.website_permission.button.not_now`,
        defaultMessage: `Not now`,
        description: `Dismiss Sites preview permission in Work onboarding without granting access or starting the selected task. Short button label.`,
      })),
      (t[13] = M))
    : (M = t[13]);
  let N;
  t[14] !== g || t[15] !== u
    ? ((N = (0, L.jsx)(d, {
        color: `secondary`,
        disabled: g,
        type: `button`,
        onClick: u,
        children: M,
      })),
      (t[14] = g),
      (t[15] = u),
      (t[16] = N))
    : (N = t[16]);
  let P;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, L.jsx)(f, {
        id: `chatgpt.tpp.onboarding.website_permission.button.allow`,
        defaultMessage: `Allow`,
        description: `Grant account-wide access to preview current and future unpublished Sites websites, then start the selected Work onboarding task. Short button label.`,
      })),
      (t[17] = P))
    : (P = t[17]);
  let R;
  t[18] === g
    ? (R = t[19])
    : ((R = (0, L.jsx)(d, { loading: g, type: `submit`, children: P })),
      (t[18] = g),
      (t[19] = R));
  let z;
  t[20] !== R || t[21] !== N
    ? ((z = (0, L.jsx)(l, { children: (0, L.jsxs)(b, { children: [N, R] }) })),
      (t[20] = R),
      (t[21] = N),
      (t[22] = z))
    : (z = t[22]);
  let B;
  t[23] !== z || t[24] !== O
    ? ((B = (0, L.jsxs)(y, { as: `form`, onSubmit: O, children: [j, z] })),
      (t[23] = z),
      (t[24] = O),
      (t[25] = B))
    : (B = t[25]);
  let V;
  return (
    t[26] !== B || t[27] !== T || t[28] !== D
      ? ((V = (0, L.jsx)(w, {
          open: !0,
          showDialogClose: T,
          onOpenChange: D,
          children: B,
        })),
        (t[26] = B),
        (t[27] = T),
        (t[28] = D),
        (t[29] = V))
      : (V = t[29]),
    V
  );
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = A()), O(), (I = T()), p(), o(), m(), j(), S(), v(), c(), (L = D()));
  }))();
}
async function z(e, { cardId: n, signal: r, isCurrent: i }) {
  if (!i() || u(e, P)) return !1;
  let a = (r) => {
      t(e, N, { action: r, cardId: n, category: `website` });
    },
    o,
    s = () => {};
  try {
    return (
      a(`shown`),
      await new Promise((t) => {
        ((s = () => t(!1)),
          g(e, P, {
            isCurrent: i,
            signal: r,
            onAllowed: () => {
              (a(`approved`), t(!0));
            },
            onClose: () => {
              (i() && a(`denied`), t(!1));
            },
          }),
          (o = e.watch((e) => {
            u(e, P) || t(!1);
          })),
          r.addEventListener(`abort`, s, { once: !0 }));
      })
    );
  } finally {
    (o?.(), r.removeEventListener(`abort`, s), h(e, P));
  }
}
function B() {
  return (B = e(() => {
    (M(), s(), C(), R());
  }))();
}
B();
export { z as requestSitePreview };
//# sourceMappingURL=request-site-preview-7a7ce9344e09.js.map
