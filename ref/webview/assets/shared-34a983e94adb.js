import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  FE as n,
  GS as r,
  IE as i,
  KS as a,
  LE as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  RE as d,
  US as f,
  WS as p,
  YS as m,
  ZS as h,
  eC as g,
  eln as _,
  sfn as v,
  tC as y,
  vm as b,
  ym as x,
} from "./app-shared-122c56612a72.js";
import { aO as S, sO as C } from "./app-initial-69cd8dbddec5.js";
function w(e) {
  let t = (0, D.c)(11),
    { ref: n, title: r, subtitle: i, action: a, onBack: l, children: u } = e,
    d,
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, O.jsx)(o, { className: `rtl:rotate-180`, asset: b })),
      (f = (0, O.jsx)(c, {
        id: `settings.chatGpt.security.back`,
        defaultMessage: `Back`,
        description: `Button in a Security and login settings subpage that returns to its parent page without changing account settings.`,
      })),
      (t[0] = d),
      (t[1] = f))
    : ((d = t[0]), (f = t[1]));
  let p;
  t[2] === l
    ? (p = t[3])
    : ((p = (0, O.jsxs)(s, {
        color: `ghostActive`,
        size: `toolbar`,
        onClick: l,
        children: [d, f],
      })),
      (t[2] = l),
      (t[3] = p));
  let m;
  return (
    t[4] !== a ||
    t[5] !== u ||
    t[6] !== n ||
    t[7] !== i ||
    t[8] !== p ||
    t[9] !== r
      ? ((m = (0, O.jsx)(S, {
          ref: n,
          title: r,
          subtitle: i,
          action: a,
          backSlot: p,
          children: u,
        })),
        (t[4] = a),
        (t[5] = u),
        (t[6] = n),
        (t[7] = i),
        (t[8] = p),
        (t[9] = r),
        (t[10] = m))
      : (m = t[10]),
    m
  );
}
function T(e) {
  let t = (0, D.c)(3),
    { isError: r, onRetry: i } = e,
    a;
  return (
    t[0] !== r || t[1] !== i
      ? ((a = r
          ? (0, O.jsxs)(`div`, {
              role: `alert`,
              className: `flex flex-col items-start gap-3 text-sm text-secondary`,
              children: [
                (0, O.jsx)(c, {
                  id: `settings.chatGpt.security.loadError`,
                  defaultMessage: `Couldn’t load security settings. Please try again`,
                  description: `Error on a ChatGPT Security and login settings page when its account data request fails. The retry button reloads this data.`,
                }),
                (0, O.jsx)(s, {
                  color: `secondary`,
                  size: `toolbar`,
                  onClick: i,
                  children: (0, O.jsx)(c, {
                    id: `settings.chatGpt.security.retry`,
                    defaultMessage: `Retry`,
                    description: `Button beside an error in ChatGPT Security and login settings that retries loading account data.`,
                  }),
                }),
              ],
            })
          : (0, O.jsxs)(`div`, {
              role: `status`,
              className: `flex items-center gap-2 text-sm text-secondary`,
              children: [
                (0, O.jsx)(n, {}),
                (0, O.jsx)(c, {
                  id: `settings.chatGpt.security.loading`,
                  defaultMessage: `Loading security settings…`,
                  description: `Loading status while a ChatGPT Security and login settings page fetches account data.`,
                }),
              ],
            })),
        (t[0] = r),
        (t[1] = i),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
function E(e) {
  let n = (0, D.c)(37),
    {
      title: i,
      children: o,
      confirmLabel: l,
      onConfirm: u,
      onClose: d,
      isPending: m,
      isError: _,
      errorMessage: v,
      informational: y,
    } = e,
    b = _ !== void 0 && _,
    x = y !== void 0 && y,
    S;
  n[0] === o
    ? (S = n[1])
    : ((S = o == null ? { "aria-describedby": void 0 } : void 0),
      (n[0] = o),
      (n[1] = S));
  let C;
  n[2] !== m || n[3] !== d
    ? ((C = (e) => {
        !e && !m && d();
      }),
      (n[2] = m),
      (n[3] = d),
      (n[4] = C))
    : (C = n[4]);
  let w;
  n[5] !== m || n[6] !== u
    ? ((w = (e) => {
        (e.preventDefault(), m || u());
      }),
      (n[5] = m),
      (n[6] = u),
      (n[7] = w))
    : (w = n[7]);
  let T;
  n[8] === i
    ? (T = n[9])
    : ((T = (0, O.jsx)(a, {
        children: (0, O.jsx)(r, {
          title: (0, O.jsx)(g, { className: `select-none`, children: i }),
        }),
      })),
      (n[8] = i),
      (n[9] = T));
  let E;
  n[10] === o
    ? (E = n[11])
    : ((E =
        o == null
          ? null
          : (0, O.jsx)(a, {
              spacing: `large`,
              children: (0, O.jsx)(t, {
                asChild: !0,
                children: (0, O.jsx)(`div`, {
                  className: `text-sm text-secondary`,
                  children: o,
                }),
              }),
            })),
      (n[10] = o),
      (n[11] = E));
  let k;
  n[12] !== v || n[13] !== b
    ? ((k = b
        ? (0, O.jsx)(a, {
            children: (0, O.jsx)(`p`, {
              role: `alert`,
              className: `text-sm text-danger`,
              children:
                v ??
                (0, O.jsx)(c, {
                  id: `settings.chatGpt.security.actionFailed`,
                  defaultMessage: `Couldn’t complete this action. Please try again`,
                  description: `Inline error after a confirmed account security action fails. The dialog stays open so the user can retry or cancel.`,
                }),
            }),
          })
        : null),
      (n[12] = v),
      (n[13] = b),
      (n[14] = k))
    : (k = n[14]);
  let A = !x,
    j;
  n[15] !== x || n[16] !== m || n[17] !== d
    ? ((j = x
        ? null
        : (0, O.jsx)(s, {
            type: `button`,
            color: `secondary`,
            disabled: m,
            onClick: d,
            children: (0, O.jsx)(c, {
              id: `settings.chatGpt.security.cancel`,
              defaultMessage: `Cancel`,
              description: `Dismisses an account security confirmation without changing authentication, devices, or app access.`,
            }),
          })),
      (n[15] = x),
      (n[16] = m),
      (n[17] = d),
      (n[18] = j))
    : (j = n[18]);
  let M = x ? `primary` : `danger`,
    N;
  n[19] !== l || n[20] !== m || n[21] !== M
    ? ((N = (0, O.jsx)(s, {
        type: `submit`,
        color: M,
        loading: m,
        disabled: m,
        children: l,
      })),
      (n[19] = l),
      (n[20] = m),
      (n[21] = M),
      (n[22] = N))
    : (N = n[22]);
  let P;
  n[23] !== j || n[24] !== N || n[25] !== A
    ? ((P = (0, O.jsx)(a, {
        children: (0, O.jsxs)(p, { expandSingleButton: A, children: [j, N] }),
      })),
      (n[23] = j),
      (n[24] = N),
      (n[25] = A),
      (n[26] = P))
    : (P = n[26]);
  let F;
  n[27] !== P || n[28] !== w || n[29] !== T || n[30] !== E || n[31] !== k
    ? ((F = (0, O.jsxs)(f, {
        as: `form`,
        onSubmit: w,
        children: [T, E, k, P],
      })),
      (n[27] = P),
      (n[28] = w),
      (n[29] = T),
      (n[30] = E),
      (n[31] = k),
      (n[32] = F))
    : (F = n[32]);
  let I;
  return (
    n[33] !== F || n[34] !== S || n[35] !== C
      ? ((I = (0, O.jsx)(h, {
          open: !0,
          contentProps: S,
          onOpenChange: C,
          children: F,
        })),
        (n[33] = F),
        (n[34] = S),
        (n[35] = C),
        (n[36] = I))
      : (I = n[36]),
    I
  );
}
var D, O;
function k() {
  return (k = e(() => {
    ((D = v()), x(), l(), u(), y(), m(), d(), i(), C(), (O = _()));
  }))();
}
export { k as i, T as n, w as r, E as t };
//# sourceMappingURL=shared-34a983e94adb.js.map
