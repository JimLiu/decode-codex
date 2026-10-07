import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  Bvt as r,
  GJt as i,
  GS as a,
  Gvt as o,
  KJt as s,
  KS as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  QJt as p,
  QMt as m,
  UPt as h,
  US as g,
  WS as _,
  YPt as v,
  YS as y,
  ZJt as b,
  ZS as x,
  a_t as S,
  eC as C,
  eln as w,
  f7t as T,
  l_t as E,
  m7t as D,
  o_t as O,
  sfn as k,
  tC as A,
} from "./app-shared-122c56612a72.js";
import { nZt as j, tZt as M } from "./app-initial-69cd8dbddec5.js";
function N(e) {
  let o = (0, P.c)(39),
    { accountId: s, userId: d, threadId: f, onClose: m } = e,
    h = D(i),
    y;
  o[0] !== s || o[1] !== h || o[2] !== f || o[3] !== d
    ? ((y = async () => {
        await (
          await r.postResponse(`/cloud-aeons/primary/reboot`, {
            expectedIdentity: { accountId: s, userId: d },
            assertRequestCurrent: () => {
              if (!h.get(t, `970190263`) || h.get(O) || h.get(E) !== f)
                throw Error(`The selected dot cannot be rebooted`);
            },
            retry: !1,
          })
        ).body?.cancel();
      }),
      (o[0] = s),
      (o[1] = h),
      (o[2] = f),
      (o[3] = d),
      (o[4] = y))
    : (y = o[4]);
  let b;
  o[5] !== m || o[6] !== h
    ? ((b = () => {
        (h.get(v).success(
          (0, F.jsx)(u, {
            id: `orbit.primary.reboot.requested`,
            defaultMessage: `Reboot requested`,
            description: `Confirmation that the server accepted a dot restart request; recovery may still be running`,
          }),
        ),
          m());
      }),
      (o[5] = m),
      (o[6] = h),
      (o[7] = b))
    : (b = o[7]);
  let S;
  o[8] !== y || o[9] !== b
    ? ((S = { mutationFn: y, retry: !1, onSuccess: b }),
      (o[8] = y),
      (o[9] = b),
      (o[10] = S))
    : (S = o[10]);
  let { mutate: w, isPending: T, isError: k } = p(S),
    A = !T,
    j;
  o[11] !== T || o[12] !== m
    ? ((j = (e) => {
        !e && !T && m();
      }),
      (o[11] = T),
      (o[12] = m),
      (o[13] = j))
    : (j = o[13]);
  let N;
  o[14] !== T || o[15] !== w
    ? ((N = (e) => {
        (e.preventDefault(), T || w());
      }),
      (o[14] = T),
      (o[15] = w),
      (o[16] = N))
    : (N = o[16]);
  let I;
  o[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, F.jsx)(C, {
        className: `contents`,
        children: (0, F.jsx)(u, {
          id: `orbit.primary.reboot.title`,
          defaultMessage: `Reboot your dot?`,
          description: `Title of the confirmation dialog for restarting the user's primary dot; dot is an untranslated product name`,
        }),
      })),
      (o[17] = I))
    : (I = o[17]);
  let L;
  o[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, F.jsx)(c, {
        children: (0, F.jsx)(a, {
          titleClassName: `pe-8`,
          title: I,
          subtitle: (0, F.jsx)(n, {
            className: `contents`,
            children: (0, F.jsx)(u, {
              id: `orbit.primary.reboot.description`,
              defaultMessage: `Restarting can help if your dot seems stuck. Work in progress may be interrupted, but your conversations, memories, and scheduled tasks will be kept.`,
              description: `Explains the effects of restarting the user's primary dot; dot is an untranslated product name`,
            }),
          }),
        }),
      })),
      (o[18] = L))
    : (L = o[18]);
  let R;
  o[19] === k
    ? (R = o[20])
    : ((R = k
        ? (0, F.jsx)(c, {
            children: (0, F.jsx)(M, {
              variant: `callout`,
              layout: `inline`,
              type: `error`,
              role: `alert`,
              content: (0, F.jsx)(u, {
                id: `orbit.primary.reboot.error`,
                defaultMessage: `Couldn’t request a reboot. Please try again.`,
                description: `Restart request failed; the user can retry from the dot restart confirmation dialog`,
              }),
            }),
          })
        : null),
      (o[19] = k),
      (o[20] = R));
  let z;
  o[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, F.jsx)(u, {
        id: `orbit.primary.reboot.cancel`,
        defaultMessage: `Cancel`,
        description: `Dismisses the dot restart confirmation without restarting`,
      })),
      (o[21] = z))
    : (z = o[21]);
  let B;
  o[22] !== T || o[23] !== m
    ? ((B = (0, F.jsx)(l, {
        autoFocus: !0,
        color: `secondary`,
        type: `button`,
        disabled: T,
        onClick: m,
        children: z,
      })),
      (o[22] = T),
      (o[23] = m),
      (o[24] = B))
    : (B = o[24]);
  let V;
  o[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, F.jsx)(u, {
        id: `orbit.primary.reboot.confirm`,
        defaultMessage: `Restart`,
        description: `Confirms restarting the user's primary dot`,
      })),
      (o[25] = V))
    : (V = o[25]);
  let H;
  o[26] === T
    ? (H = o[27])
    : ((H = (0, F.jsx)(l, {
        color: `primary`,
        type: `submit`,
        loading: T,
        children: V,
      })),
      (o[26] = T),
      (o[27] = H));
  let U;
  o[28] !== B || o[29] !== H
    ? ((U = (0, F.jsx)(c, { children: (0, F.jsxs)(_, { children: [B, H] }) })),
      (o[28] = B),
      (o[29] = H),
      (o[30] = U))
    : (U = o[30]);
  let W;
  o[31] !== U || o[32] !== N || o[33] !== R
    ? ((W = (0, F.jsxs)(g, {
        as: `form`,
        className: `select-none`,
        onSubmit: N,
        children: [L, R, U],
      })),
      (o[31] = U),
      (o[32] = N),
      (o[33] = R),
      (o[34] = W))
    : (W = o[34]);
  let G;
  return (
    o[35] !== W || o[36] !== A || o[37] !== j
      ? ((G = (0, F.jsx)(x, {
          open: !0,
          size: `compact`,
          dialogCloseClassName: `rtl:start-auto rtl:end-4`,
          showDialogClose: A,
          onOpenChange: j,
          children: W,
        })),
        (o[35] = W),
        (o[36] = A),
        (o[37] = j),
        (o[38] = G))
      : (G = o[38]),
    G
  );
}
var P, F;
function I() {
  return (I = e(() => {
    ((P = k()),
      b(),
      T(),
      d(),
      o(),
      j(),
      f(),
      A(),
      y(),
      h(),
      s(),
      m(),
      S(),
      (F = w()));
  }))();
}
I();
export { N as RebootOrbitDialog };
//# sourceMappingURL=reboot-dialog-1de344385fee.js.map
