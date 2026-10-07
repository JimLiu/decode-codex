const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./source-dialogs-14f4927e6c4b.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./data-d2f59844a463.js",
      "./chatgpt-project-sources-62bd00777b24.js",
      "./source-queries-f74ca73d934c.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  Am as r,
  GJt as i,
  IKt as a,
  KJt as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Qun as d,
  RKt as f,
  Rin as p,
  Sin as m,
  UPt as h,
  YPt as ee,
  ZRt as g,
  _7t as _,
  cC as v,
  cfn as y,
  ckt as b,
  dDt as te,
  eln as x,
  f7t as S,
  h7 as ne,
  iFt as re,
  ikt as C,
  jm as w,
  m7t as ie,
  mkt as T,
  ntt as ae,
  oC as oe,
  pC as E,
  pDt as D,
  rFt as O,
  sfn as k,
  vtt as A,
  y7t as se,
  z3 as ce,
} from "./app-shared-122c56612a72.js";
import {
  AN as le,
  BSn as j,
  CN as ue,
  Dpn as M,
  FN as N,
  KSn as de,
  Opn as P,
  WSn as F,
  _Xt as fe,
  _mn as I,
  bmn as L,
  gXt as R,
  kN as pe,
  vmn as z,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as B,
  n as V,
  o as H,
  r as me,
  t as U,
} from "./data-d2f59844a463.js";
function W(e) {
  let n = (0, K.c)(50),
    { metadata: a, onOpenOriginal: o, projectId: s, title: l } = e,
    u = ie(i),
    d = p(),
    f = se(V),
    [m, h] = (0, q.useState)(!1),
    { data: g } = _(M, s),
    { isPending: y, mutateAsync: x, variables: S } = _(me, s),
    w = fe(),
    T = g?.gizmo.current_user_permission?.can_write,
    E;
  n[0] !== w || n[1] !== T
    ? ((E = de(T, w)), (n[0] = w), (n[1] = T), (n[2] = E))
    : (E = n[2]);
  let D = E,
    O;
  n[3] === a.conversation_id
    ? (O = n[4])
    : ((O = a.conversation_id?.trim()), (n[3] = a.conversation_id), (n[4] = O));
  let k = O,
    A;
  n[5] === a.message_id
    ? (A = n[6])
    : ((A = a.message_id?.trim()), (n[5] = a.message_id), (n[6] = A));
  let j = A,
    N;
  n[7] === a.save_id
    ? (N = n[8])
    : ((N = a.save_id?.trim()), (n[7] = a.save_id), (n[8] = N));
  let P = N,
    F;
  n[9] !== k ||
  n[10] !== j ||
  n[11] !== a ||
  n[12] !== o ||
  n[13] !== s ||
  n[14] !== u
    ? ((F = () => {
        k &&
          j &&
          (t(u, le, {
            ...B(u, s, a),
            targetConversationId: k,
            targetMessageId: j,
          }),
          o?.(),
          re(u, {
            pathname: te(k, { gizmoId: s }),
            search: new URLSearchParams({
              messageId: j,
              conversation_save: `1`,
            }).toString(),
          }));
      }),
      (n[9] = k),
      (n[10] = j),
      (n[11] = a),
      (n[12] = o),
      (n[13] = s),
      (n[14] = u),
      (n[15] = F))
    : (F = n[15]);
  let I = F,
    L;
  n[16] !== a || n[17] !== x || n[18] !== s || n[19] !== P || n[20] !== u
    ? ((L = async () => {
        if (!P || u.get(V) !== `ready`) return;
        let e = B(u, s, a);
        (await x({ type: `delete`, saveId: P }), t(u, ue, e));
      }),
      (n[16] = a),
      (n[17] = x),
      (n[18] = s),
      (n[19] = P),
      (n[20] = u),
      (n[21] = L))
    : (L = n[21]);
  let R = L,
    z;
  n[22] === u
    ? (z = n[23])
    : ((z = (e) => {
        e.name !== `AbortError` &&
          u.get(ee).danger(
            (0, J.jsx)(c, {
              id: `chatgptProjectSaves.actionFailed`,
              defaultMessage: `Unable to update saved response. Please try again.`,
              description: `Error toast when a saved response could not be removed from a ChatGPT project or its management dialog could not open`,
            }),
            {
              errorAnalytics: { toastId: `chatgptProjectSaves.actionFailed` },
            },
          );
      }),
      (n[22] = u),
      (n[23] = z));
  let H = z,
    U;
  n[24] !== k || n[25] !== d || n[26] !== j || n[27] !== I || n[28] !== l
    ? ((U =
        k && j
          ? (0, J.jsx)(`button`, {
              className: `absolute inset-0 cursor-interaction focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
              "aria-label": d.formatMessage(
                {
                  id: `chatgptProjectSaves.openOriginalLabel`,
                  defaultMessage: `Open original response: {title}`,
                  description: `Accessible label for opening a saved project response at its original message in the chat`,
                },
                { title: l },
              ),
              title: l,
              type: `button`,
              onClick: I,
            })
          : null),
      (n[24] = k),
      (n[25] = d),
      (n[26] = j),
      (n[27] = I),
      (n[28] = l),
      (n[29] = U))
    : (U = n[29]);
  let W;
  n[30] !== D ||
  n[31] !== k ||
  n[32] !== R ||
  n[33] !== f ||
  n[34] !== d ||
  n[35] !== y ||
  n[36] !== j ||
  n[37] !== a ||
  n[38] !== m ||
  n[39] !== I ||
  n[40] !== s ||
  n[41] !== P ||
  n[42] !== u ||
  n[43] !== H ||
  n[44] !== l ||
  n[45] !== S
    ? ((W = D
        ? (0, J.jsx)(`div`, {
            className: `relative`,
            children: (0, J.jsx)(oe, {
              align: `end`,
              open: m,
              onOpenChange: h,
              triggerButton: (0, J.jsx)(r, {
                "aria-busy": y,
                label: d.formatMessage(
                  {
                    id: `chatgptProjectSaves.actionsLabel`,
                    defaultMessage: `Actions for {title}`,
                    description: `Accessible label for the menu on a saved response in a ChatGPT project's sources`,
                  },
                  { title: l },
                ),
              }),
              children: (0, J.jsxs)(v.Group, {
                children: [
                  (0, J.jsx)(v.Item, {
                    disabled: !k || !j,
                    leftIcon: (0, J.jsx)(ce, {}),
                    onSelect: I,
                    children: (0, J.jsx)(c, {
                      id: `chatgptProjectSaves.showOriginal`,
                      defaultMessage: `Show original chat`,
                      description: `Menu action opening the original chat at the response saved to a ChatGPT project`,
                    }),
                  }),
                  (0, J.jsx)(v.Item, {
                    disabled: !P || y || f !== `ready`,
                    leftIcon: (0, J.jsx)(ne, {}),
                    onSelect: () => {
                      let e = u.get(C),
                        n = u.get(b);
                      e != null &&
                        n != null &&
                        u.get(V) === `ready` &&
                        (t(u, pe, B(u, s, a)),
                        G(u, {
                          accountId: e,
                          action: `rename`,
                          metadata: a,
                          projectId: s,
                          title: l,
                          userId: n,
                        }).catch(H));
                    },
                    children: (0, J.jsx)(c, {
                      id: `chatgptProjectSaves.rename`,
                      defaultMessage: `Rename`,
                      description: `Menu action renaming a response saved to a ChatGPT project`,
                    }),
                  }),
                  (0, J.jsx)(v.Item, {
                    disabled: !P || y || f !== `ready`,
                    leftIcon: (0, J.jsx)(ae, {}),
                    tone: `danger`,
                    onSelect: () => {
                      let e = u.get(C),
                        t = u.get(b);
                      e != null &&
                        t != null &&
                        u.get(V) === `ready` &&
                        (B(u, s, a).isSharedProject
                          ? G(u, {
                              accountId: e,
                              action: `delete`,
                              metadata: a,
                              projectId: s,
                              title: l,
                              userId: t,
                            }).catch(H)
                          : R().catch(H));
                    },
                    children:
                      y && S?.type === `delete` && S.saveId === P
                        ? (0, J.jsx)(c, {
                            id: `chatgptProjectSaves.removing`,
                            defaultMessage: `Removing…`,
                            description: `Disabled menu action while this saved response is being removed from a ChatGPT project`,
                          })
                        : (0, J.jsx)(c, {
                            id: `chatgptProjectSaves.remove`,
                            defaultMessage: `Remove`,
                            description: `Menu action removing a saved response from a ChatGPT project`,
                          }),
                  }),
                ],
              }),
            }),
          })
        : null),
      (n[30] = D),
      (n[31] = k),
      (n[32] = R),
      (n[33] = f),
      (n[34] = d),
      (n[35] = y),
      (n[36] = j),
      (n[37] = a),
      (n[38] = m),
      (n[39] = I),
      (n[40] = s),
      (n[41] = P),
      (n[42] = u),
      (n[43] = H),
      (n[44] = l),
      (n[45] = S),
      (n[46] = W))
    : (W = n[46]);
  let Y;
  return (
    n[47] !== W || n[48] !== U
      ? ((Y = (0, J.jsxs)(J.Fragment, { children: [U, W] })),
        (n[47] = W),
        (n[48] = U),
        (n[49] = Y))
      : (Y = n[49]),
    Y
  );
}
async function G(e, t) {
  let { ProjectSaveSourceDialog: n } = await d(
    async () => {
      let { ProjectSaveSourceDialog: e } = await import(
        `./source-dialogs-14f4927e6c4b.js`
      );
      return { ProjectSaveSourceDialog: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
    import.meta.url,
  );
  e.get(V) === `ready` &&
    e.get(C) === t.accountId &&
    e.get(b) === t.userId &&
    f(e, n, t);
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = k()),
      N(),
      S(),
      (q = y()),
      l(),
      O(),
      T(),
      E(),
      A(),
      a(),
      w(),
      h(),
      g(),
      o(),
      P(),
      R(),
      D(),
      H(),
      U(),
      (J = x()),
      n());
  }))();
}
function he(e) {
  let t = (0, X.c)(12),
    { metadata: n, projectId: r, timestamp: i } = e,
    a = p(),
    { data: o } = _(M, r),
    s = n.creator_id,
    l;
  if (o != null && F(o) && s) {
    if (o.gizmo.author.user_id === s) l = o.gizmo.author.display_name ?? void 0;
    else {
      let e;
      t[0] !== s || t[1] !== o.gizmo.sharing?.subjects
        ? ((e = o.gizmo.sharing?.subjects.find(
            (e) => e.type === 1 && e.user_id === s,
          )),
          (t[0] = s),
          (t[1] = o.gizmo.sharing?.subjects),
          (t[2] = e))
        : (e = t[2]);
      let n = e;
      n?.type === 1 && (l = n.user_name ?? void 0);
    }
  }
  if (i === 0) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(c, {
            id: `chatgptProjectSaves.sourceDescription`,
            defaultMessage: `Saved response`,
            description: `Source type shown for a saved response when its creation date is unavailable in a ChatGPT project's sources`,
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (l) {
    let e = l,
      n;
    t[4] !== a || t[5] !== i
      ? ((n = a.formatDate(i, {
          month: `short`,
          day: `numeric`,
          year: `numeric`,
        })),
        (t[4] = a),
        (t[5] = i),
        (t[6] = n))
      : (n = t[6]);
    let r;
    return (
      t[7] !== l || t[8] !== n
        ? ((r = (0, Z.jsx)(c, {
            id: `chatgptProjectSaves.ownerAndCreatedDate`,
            defaultMessage: `{ownerName} · {createdDate}`,
            description: `Metadata below a saved response in a shared ChatGPT project's sources; ownerName is the creator's display name and createdDate is its localized creation date`,
            values: { ownerName: e, createdDate: n },
          })),
          (t[7] = l),
          (t[8] = n),
          (t[9] = r))
        : (r = t[9]),
      r
    );
  }
  let u;
  return (
    t[10] === i
      ? (u = t[11])
      : ((u = (0, Z.jsx)(m, {
          value: i,
          month: `short`,
          day: `numeric`,
          year: `numeric`,
        })),
        (t[10] = i),
        (t[11] = u)),
    u
  );
}
var X, Z;
function Q() {
  return (Q = e(() => {
    ((X = k()), S(), l(), P(), j(), (Z = x()));
  }))();
}
function ge(e) {
  let t = (0, ve.c)(14),
    { attachments: n, canRetry: r, onRetry: i } = e,
    a,
    o,
    l,
    u;
  if (t[0] !== n || t[1] !== r || t[2] !== i) {
    u = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = n.filter(_e);
      if (e.length === 0) {
        u = null;
        break bb0;
      }
      ((a = `polite`), (o = `flex flex-col gap-2`));
      let d;
      (t[7] !== r || t[8] !== i
        ? ((d = (e) => {
            let { file: t, status: n, error: a } = e,
              o = z(a),
              l;
            return (
              (l =
                n === `pending`
                  ? (0, $.jsx)(c, {
                      id: `chatgptProjectHome.sources.attachmentPending`,
                      defaultMessage: `Adding to Sources…`,
                      description: `Status shown while an already uploaded file is being attached to a ChatGPT project's Sources`,
                    })
                  : o === `limit`
                    ? (0, $.jsx)(c, {
                        id: `chatgptProjectHome.sources.attachmentLimit`,
                        defaultMessage: `Remove a source to make room, then retry`,
                        description: `Status shown when an uploaded file could not be attached to a ChatGPT project because the project has reached its source limit`,
                      })
                    : o === `access`
                      ? (0, $.jsx)(c, {
                          id: `chatgptProjectHome.sources.attachmentAccess`,
                          defaultMessage: `Sources are unavailable or you don’t have permission to add files`,
                          description: `Status shown when attaching an uploaded file to a ChatGPT project fails because the project sources are unavailable or the user lacks access`,
                        })
                      : o === `rejected`
                        ? (0, $.jsx)(c, {
                            id: `chatgptProjectHome.sources.attachmentRejected`,
                            defaultMessage: `This file can’t be added to Sources`,
                            description: `Status shown when a ChatGPT project rejects an uploaded file and attaching it again is not supported`,
                          })
                        : (0, $.jsx)(c, {
                            id: `chatgptProjectHome.sources.attachmentFailed`,
                            defaultMessage: `Couldn’t add to Sources. Try again.`,
                            description: `Status shown after a retryable failure to attach an already uploaded file to a ChatGPT project's Sources`,
                          })),
              (0, $.jsxs)(
                `li`,
                {
                  className: `flex items-center justify-between gap-3 px-3 py-2`,
                  children: [
                    (0, $.jsxs)(`div`, {
                      className: `flex min-w-0 flex-1 flex-col gap-0.5`,
                      children: [
                        (0, $.jsx)(`span`, {
                          className: `truncate text-sm text-default`,
                          children: t.name,
                        }),
                        (0, $.jsx)(`span`, {
                          className: `text-sm text-secondary select-none`,
                          role: n === `failed` ? `alert` : void 0,
                          children: l,
                        }),
                      ],
                    }),
                    n === `failed` && r && I(a)
                      ? (0, $.jsx)(s, {
                          color: `ghostSecondary`,
                          onClick: () => i(t.file_id),
                          type: `button`,
                          children: (0, $.jsx)(c, {
                            id: `chatgptProjectHome.sources.retryAttachment`,
                            defaultMessage: `Retry`,
                            description: `Button that retries attaching an already uploaded file to a ChatGPT project without uploading the file again`,
                          }),
                        })
                      : null,
                  ],
                },
                t.file_id,
              )
            );
          }),
          (t[7] = r),
          (t[8] = i),
          (t[9] = d))
        : (d = t[9]),
        (l = e.map(d)));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = l),
      (t[6] = u));
  } else ((a = t[3]), (o = t[4]), (l = t[5]), (u = t[6]));
  if (u !== Symbol.for(`react.early_return_sentinel`)) return u;
  let d;
  return (
    t[10] !== a || t[11] !== o || t[12] !== l
      ? ((d = (0, $.jsx)(`ul`, { "aria-live": a, className: o, children: l })),
        (t[10] = a),
        (t[11] = o),
        (t[12] = l),
        (t[13] = d))
      : (d = t[13]),
    d
  );
}
function _e(e) {
  return e.status !== `saved`;
}
var ve, $;
function ye() {
  return (ye = e(() => {
    ((ve = k()), l(), u(), L(), ($ = x()));
  }))();
}
export { W as a, Q as i, ye as n, Y as o, he as r, ge as t };
//# sourceMappingURL=file-attachment-status-78e72d4de95d.js.map
