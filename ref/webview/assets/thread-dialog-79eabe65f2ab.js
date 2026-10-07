import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C5 as t,
  KS as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Rin as s,
  YS as c,
  eln as l,
  sfn as u,
  vtt as d,
} from "./app-shared-122c56612a72.js";
import {
  $d as f,
  Yln as p,
  ef as m,
  qln as h,
} from "./app-initial-69cd8dbddec5.js";
import { n as g, t as _ } from "./dialog-shell-a08fd04a0163.js";
function v(e) {
  let a = (0, y.c)(35),
    {
      accessControls: o,
      actionDisabled: c,
      actionLabel: l,
      audience: u,
      error: d,
      footer: p,
      info: m,
      isBusy: g,
      isDismissalDisabled: v,
      notices: x,
      onClose: S,
      onOpenAutoFocus: C,
      onPortalContainerChange: w,
      onSubmit: T,
      preview: E,
      subtitle: D,
      size: O,
      threadTitle: k,
      title: A,
    } = e,
    j = s(),
    M;
  a[0] === k ? (M = a[1]) : ((M = k?.trim()), (a[0] = k), (a[1] = M));
  let N = M,
    P;
  a[2] === g
    ? (P = a[3])
    : ((P = g ? null : (0, b.jsx)(t, {})), (a[2] = g), (a[3] = P));
  let F;
  a[4] !== l || a[5] !== P
    ? ((F = (0, b.jsxs)(b.Fragment, { children: [P, l] })),
      (a[4] = l),
      (a[5] = P),
      (a[6] = F))
    : (F = a[6]);
  let I = F;
  if (d?.preventsSharing) {
    let e;
    (a[7] === d.onRetry
      ? (e = a[8])
      : ((e =
          d.onRetry == null
            ? (0, b.jsx)(i, {
                id: `shareDialog.thread.close`,
                defaultMessage: `Close`,
                description: `Button in a thread sharing dialog that cannot prepare a share link. Closes the failed dialog so the user can reopen sharing.`,
              })
            : (0, b.jsx)(i, {
                id: `shareDialog.thread.retry`,
                defaultMessage: `Try again`,
                description: `Button in a thread sharing dialog after preparing the share link fails. Retries preparing the chat without publishing it.`,
              })),
        (a[7] = d.onRetry),
        (a[8] = e)),
      (I = e));
  }
  let L = !d?.preventsSharing && c,
    R;
  a[9] !== I || a[10] !== g || a[11] !== L
    ? ((R = (0, b.jsx)(r, {
        color: `outline`,
        disabled: L,
        loading: g,
        size: `medium`,
        type: `submit`,
        children: I,
      })),
      (a[9] = I),
      (a[10] = g),
      (a[11] = L),
      (a[12] = R))
    : (R = a[12]);
  let z = R,
    B;
  a[13] !== N || a[14] !== A
    ? ((B =
        A ??
        (N
          ? (0, b.jsx)(i, {
              id: `shareDialog.thread.namedTitle`,
              defaultMessage: `Share {threadTitle}`,
              description: `Title of the ChatGPT or Codex thread sharing dialog. threadTitle is the user-provided name of the chat and may be truncated to fit the dialog header.`,
              values: { threadTitle: N },
            })
          : (0, b.jsx)(i, {
              id: `shareDialog.thread.title`,
              defaultMessage: `Share chat`,
              description: `Title of the thread sharing dialog when the ChatGPT or Codex chat has no name yet.`,
            }))),
      (a[13] = N),
      (a[14] = A),
      (a[15] = B))
    : (B = a[15]);
  let V = d?.preventsSharing ? (d.onRetry ?? S) : T,
    H = d?.preventsSharing ? z : (p ?? z),
    U;
  a[16] !== o ||
  a[17] !== u ||
  a[18] !== d ||
  a[19] !== m ||
  a[20] !== j ||
  a[21] !== x ||
  a[22] !== E
    ? ((U = d?.preventsSharing
        ? (0, b.jsx)(n, {
            className: `py-10`,
            children: (0, b.jsx)(`div`, {
              role: `alert`,
              children: (0, b.jsx)(f, { children: d.content }),
            }),
          })
        : (0, b.jsxs)(b.Fragment, {
            children: [
              (0, b.jsx)(n, { children: E }),
              m,
              x,
              o ??
                (u == null
                  ? null
                  : (0, b.jsx)(n, {
                      children: (0, b.jsx)(`div`, {
                        className: `text-sm text-codex-description`,
                        children: u,
                      }),
                    })),
              d == null
                ? null
                : (0, b.jsx)(n, {
                    children: (0, b.jsx)(`div`, {
                      className: `text-sm text-danger`,
                      role: `alert`,
                      children: d.content,
                    }),
                  }),
              d?.copyUrl == null
                ? null
                : (0, b.jsx)(n, {
                    children: (0, b.jsx)(h, {
                      "aria-label": j.formatMessage({
                        id: `shareDialog.thread.linkLabel`,
                        defaultMessage: `Share link`,
                        description: `Accessible label for the read-only URL field in a ChatGPT or Codex thread sharing dialog. The URL can be manually selected and copied if clipboard access fails.`,
                      }),
                      readOnly: !0,
                      value: d.copyUrl,
                    }),
                  }),
            ],
          })),
      (a[16] = o),
      (a[17] = u),
      (a[18] = d),
      (a[19] = m),
      (a[20] = j),
      (a[21] = x),
      (a[22] = E),
      (a[23] = U))
    : (U = a[23]);
  let W;
  return (
    a[24] !== v ||
    a[25] !== S ||
    a[26] !== C ||
    a[27] !== w ||
    a[28] !== O ||
    a[29] !== D ||
    a[30] !== B ||
    a[31] !== V ||
    a[32] !== H ||
    a[33] !== U
      ? ((W = (0, b.jsx)(_, {
          title: B,
          subtitle: D,
          isDismissalDisabled: v,
          onClose: S,
          onOpenAutoFocus: C,
          onPortalContainerChange: w,
          onSubmit: V,
          size: O,
          footer: H,
          children: U,
        })),
        (a[24] = v),
        (a[25] = S),
        (a[26] = C),
        (a[27] = w),
        (a[28] = O),
        (a[29] = D),
        (a[30] = B),
        (a[31] = V),
        (a[32] = H),
        (a[33] = U),
        (a[34] = W))
      : (W = a[34]),
    W
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = u()), a(), o(), c(), d(), m(), p(), g(), (b = l()));
  }))();
}
export { x as n, v as t };
//# sourceMappingURL=thread-dialog-79eabe65f2ab.js.map
