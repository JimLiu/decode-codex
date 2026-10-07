const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-186957814f22.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./contact-ready-1b6ba91cfc3b.js",
      "./text-message-instructions-8432c08d3ac5.js",
      "./parsePhoneNumber-1c038b3a80d8.js",
      "./parsePhoneNumber-d60824298d64.js",
      "./withMetadataArgument-66f337837d55.js",
      "./contact-ready-dfd7fa950fe1.css",
      "./state-fa2d5afea299.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  $un as r,
  BS as i,
  Bg as a,
  Bvt as o,
  Din as s,
  Dl as c,
  ECt as l,
  FE as u,
  GJt as d,
  GS as f,
  Gvt as p,
  Hcn as m,
  IE as h,
  IT as g,
  Igt as _,
  KJt as v,
  KS as y,
  Lj as b,
  Mnt as x,
  Nin as S,
  Nnt as C,
  Oin as w,
  Ol as T,
  QMt as E,
  Qun as D,
  Rin as ee,
  Rtt as O,
  SCt as k,
  Stn as te,
  UPt as A,
  US as j,
  UT as M,
  Ucn as ne,
  VS as re,
  Vj as N,
  WT as ie,
  Y5t as P,
  YPt as ae,
  YS as F,
  ZA as I,
  ZS as oe,
  _7t as L,
  _Ct as se,
  _M as R,
  bCt as ce,
  cC as z,
  cfn as B,
  dCt as V,
  eC as H,
  eln as U,
  f7t as le,
  gCt as ue,
  ikt as de,
  jT as fe,
  kin as pe,
  lA as me,
  lkt as he,
  m7t as ge,
  mkt as _e,
  n7t as ve,
  oC as ye,
  oj as be,
  pC as xe,
  pCt as Se,
  r8 as Ce,
  sA as we,
  sfn as Te,
  tC as Ee,
  vCt as De,
  vtt as Oe,
  wCt as ke,
  xtn as Ae,
  y7t as W,
  yCt as je,
  zg as Me,
  zgt as Ne,
  ztt as Pe,
} from "./app-shared-122c56612a72.js";
import {
  Bhn as Fe,
  Fhn as Ie,
  G2 as Le,
  G2t as Re,
  J2t as ze,
  JY as G,
  K2 as Be,
  Uln as Ve,
  Vhn as He,
  Vln as Ue,
  YY as We,
  _4 as Ge,
  eyn as Ke,
  mW as qe,
  mX as Je,
  pW as Ye,
  pX as Xe,
  q2t as Ze,
  tyn as Qe,
  v4 as $e,
  zhn as et,
} from "./app-initial-69cd8dbddec5.js";
import { n as tt, t as nt } from "./aeon-appearance-picker-30868b213f86.js";
import {
  a as rt,
  i as it,
  n as at,
  r as ot,
} from "./activity-state-label-88289f2702a1.js";
import { n as st, t as ct } from "./contact-ready-1b6ba91cfc3b.js";
import { a as lt, s as ut } from "./text-message-instructions-8432c08d3ac5.js";
import {
  a as dt,
  c as ft,
  l as pt,
  r as mt,
  t as ht,
} from "./state-fa2d5afea299.js";
function gt(e) {
  let n = (0, _t.c)(27),
    { conversationId: r, isArchived: i } = e,
    a = L(t, `1973839244`),
    s = L(R, r),
    [c, l] = (0, vt.useState)(null),
    [u, d] = (0, vt.useState)(null),
    [f, p] = (0, vt.useState)(null);
  if (!a || s !== `durable` || i) return null;
  let m;
  n[0] === r
    ? (m = n[1])
    : ((m = async function (e) {
        (l(e), d(null));
        try {
          let t = await o.safePost(
            e === `setup`
              ? `/cloud-aeons/by-thread/{thread_id}/doctor/setup`
              : `/cloud-aeons/by-thread/{thread_id}/doctor/check-in`,
            { parameters: { path: { thread_id: r } } },
          );
          (p(t.schedule_url ?? t.workflow_url), d(e));
        } catch {
          d(`error`);
        }
        l(null);
      }),
      (n[0] = r),
      (n[1] = m));
  let h = m,
    g = c != null,
    _;
  n[2] === h
    ? (_ = n[3])
    : ((_ = () => void h(`setup`)), (n[2] = h), (n[3] = _));
  let v;
  n[4] === c
    ? (v = n[5])
    : ((v = (0, K.jsx)(G.ItemLabel, {
        children:
          c === `setup`
            ? (0, K.jsx)(S, {
                id: `restricted.aeon.doctor.setup.pending`,
                defaultMessage: `Setting up recurring doctor…`,
                description: `Button in the dot summary while setting up recurring health checks`,
              })
            : (0, K.jsx)(S, {
                id: `restricted.aeon.doctor.setup.label`,
                defaultMessage: `Set up recurring doctor`,
                description: `Button in the dot summary that schedules recurring health checks; separate from Check in now`,
              }),
      })),
      (n[4] = c),
      (n[5] = v));
  let y;
  n[6] !== g || n[7] !== _ || n[8] !== v
    ? ((y = (0, K.jsx)(G.ItemButton, {
        className: `select-none`,
        disabled: g,
        onClick: _,
        children: v,
      })),
      (n[6] = g),
      (n[7] = _),
      (n[8] = v),
      (n[9] = y))
    : (y = n[9]);
  let b = c != null,
    x;
  n[10] === h
    ? (x = n[11])
    : ((x = () => void h(`check-in`)), (n[10] = h), (n[11] = x));
  let C;
  n[12] === c
    ? (C = n[13])
    : ((C = (0, K.jsx)(G.ItemLabel, {
        children:
          c === `check-in`
            ? (0, K.jsx)(S, {
                id: `restricted.aeon.doctor.requesting`,
                defaultMessage: `Requesting check-in…`,
                description: `Dot doctor button while submitting a health check request`,
              })
            : (0, K.jsx)(S, {
                id: `restricted.aeon.doctor.checkInNow.label`,
                defaultMessage: `Check in now`,
                description: `Button in the dot summary that requests an immediate doctor check-in, starting the recurring doctor if needed`,
              }),
      })),
      (n[12] = c),
      (n[13] = C));
  let w;
  n[14] !== b || n[15] !== x || n[16] !== C
    ? ((w = (0, K.jsx)(G.ItemButton, {
        className: `select-none`,
        disabled: b,
        onClick: x,
        children: C,
      })),
      (n[14] = b),
      (n[15] = x),
      (n[16] = C),
      (n[17] = w))
    : (w = n[17]);
  let T;
  n[18] === u
    ? (T = n[19])
    : ((T =
        u != null &&
        (0, K.jsx)(G.Item, {
          role: `status`,
          children: (0, K.jsxs)(G.ItemLabel, {
            children: [
              u === `setup` &&
                (0, K.jsx)(S, {
                  id: `restricted.aeon.doctor.setup.success`,
                  defaultMessage: `Recurring doctor is set up`,
                  description: `Confirmation in the dot summary that recurring health checks are scheduled`,
                }),
              u === `check-in` &&
                (0, K.jsx)(S, {
                  id: `restricted.aeon.doctor.checkInNow.requested`,
                  defaultMessage: `Check-in requested`,
                  description: `Confirmation in the dot summary that a doctor check was requested; the check may still be running`,
                }),
              u === `error` &&
                (0, K.jsx)(S, {
                  id: `restricted.aeon.doctor.request.error`,
                  defaultMessage: `Doctor unavailable · Try again`,
                  description: `Error in the dot summary when setting up the doctor or requesting a check-in fails; either button can be retried`,
                }),
            ],
          }),
        })),
      (n[18] = u),
      (n[19] = T));
  let E;
  n[20] === f
    ? (E = n[21])
    : ((E =
        f != null &&
        (0, K.jsx)(G.Item, {
          children: (0, K.jsx)(Ue, {
            href: f,
            initiator: `external_link`,
            children: (0, K.jsx)(S, {
              id: `restricted.aeon.doctor.schedule.link`,
              defaultMessage: `View doctor schedule`,
              description: `Link in the dot summary to inspect when health checks will run and see recent checks in Temporal`,
            }),
          }),
        })),
      (n[20] = f),
      (n[21] = E));
  let D;
  return (
    n[22] !== T || n[23] !== E || n[24] !== y || n[25] !== w
      ? ((D = (0, K.jsxs)(G.Section, {
          sectionKey: `orbit-doctor`,
          mode: `headerless`,
          children: [y, w, T, E],
        })),
        (n[22] = T),
        (n[23] = E),
        (n[24] = y),
        (n[25] = w),
        (n[26] = D))
      : (D = n[26]),
    D
  );
}
var _t, vt, K;
function yt() {
  return (yt = e(() => {
    ((_t = Te()), le(), (vt = B()), w(), I(), p(), Ve(), E(), We(), (K = U()));
  }))();
}
function bt(e) {
  let t = (0, q.c)(11),
    { conversationId: n, isArchived: r, mode: i, onSetup: a } = e,
    o = i === void 0 ? `section` : i,
    s = ee(),
    c = L(N, n),
    l = L(R, n),
    u;
  t[0] !== n ||
  t[1] !== c ||
  t[2] !== s ||
  t[3] !== r ||
  t[4] !== o ||
  t[5] !== a ||
  t[6] !== l
    ? ((u =
        r || V(c, l) !== `durable`
          ? (0, Y.jsx)(wt, {
              disabled: !0,
              mode: o,
              title: s.formatMessage({
                id: `restricted.aeon.email.settings.cloudRequired.dot`,
                defaultMessage: `Email setup is available for active cloud dot assistants`,
                description: `Explanation in email settings when the assistant is archived or runs locally and cannot own a cloud email binding. Keep dot lowercase and untranslated.`,
              }),
            })
          : (0, Y.jsx)(xt, { conversationId: n, mode: o, onSetup: a })),
      (t[0] = n),
      (t[1] = c),
      (t[2] = s),
      (t[3] = r),
      (t[4] = o),
      (t[5] = a),
      (t[6] = l),
      (t[7] = u))
    : (u = t[7]);
  let d = u,
    f;
  return (
    t[8] !== d || t[9] !== o
      ? ((f =
          o === `section`
            ? (0, Y.jsx)(G.Section, {
                sectionKey: `aeon-email`,
                mode: `headerless`,
                children: d,
              })
            : d),
        (t[8] = d),
        (t[9] = o),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
function xt(e) {
  let t = (0, q.c)(14),
    { conversationId: n, mode: r, onSetup: i } = e,
    a = W(de),
    o = W(he),
    { data: s, isPending: c, isError: l, refetch: u } = L(_, n);
  if (a == null || o == null) return null;
  if (r === `setup` && c) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(lt, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (c || l) {
    let e;
    t[1] === u ? (e = t[2]) : ((e = () => void u()), (t[1] = u), (t[2] = e));
    let n;
    return (
      t[3] !== l || t[4] !== c || t[5] !== r || t[6] !== e
        ? ((n = (0, Y.jsx)(wt, {
            mode: r,
            isLoading: c,
            isError: l,
            onClick: e,
          })),
          (t[3] = l),
          (t[4] = c),
          (t[5] = r),
          (t[6] = e),
          (t[7] = n))
        : (n = t[7]),
      n
    );
  }
  if (s == null) return null;
  let d = `${a}:${o}:${s.id}:${n}`,
    f;
  return (
    t[8] !== n || t[9] !== r || t[10] !== i || t[11] !== s.id || t[12] !== d
      ? ((f = (0, Y.jsx)(
          St,
          { aeonId: s.id, mode: r, threadId: n, onSetup: i },
          d,
        )),
        (t[8] = n),
        (t[9] = r),
        (t[10] = i),
        (t[11] = s.id),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function St(e) {
  let t = (0, q.c)(60),
    { aeonId: n, mode: r, threadId: i, onSetup: o } = e,
    s = ge(d),
    c = ee(),
    l = W(de),
    f = W(he),
    { mutate: p, isPending: m } = L(dt, n),
    [h, g] = (0, J.useState)(!1),
    [_, v] = (0, J.useState)(!1),
    [y, b] = (0, J.useState)(`claim`),
    x = (0, J.useRef)(null),
    C = a(),
    w = (0, J.useRef)(-1 / 0),
    T;
  t[0] !== l || t[1] !== C || t[2] !== s || t[3] !== f
    ? ((T = (e, t) => {
        let n = () =>
          C() &&
          e > w.current &&
          s.get(de) === l &&
          s.get(he) === f &&
          document.visibilityState === `visible`;
        n() &&
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              n() &&
                me(s).hist(
                  `orbit_email`,
                  `claim_visible_result_ms`,
                  { outcome: t },
                  performance.now() - e,
                );
            });
          });
      }),
      (t[0] = l),
      (t[1] = C),
      (t[2] = s),
      (t[3] = f),
      (t[4] = T))
    : (T = t[4]);
  let E = T,
    { data: D, isPending: O, isError: k, error: te } = L(ht, n),
    A;
  t[5] !== te || t[6] !== k
    ? ((A = k && ft(te).code === `workspace_disabled`),
      (t[5] = te),
      (t[6] = k),
      (t[7] = A))
    : (A = t[7]);
  let j = A,
    M = !k && D?.status === `linked` ? D.email_address : null;
  if ((M == null && _ && v(!1), r === `setup`)) {
    if (O) {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(lt, {})), (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    if (M != null && D?.narrow_email_consent_version === 1) {
      let e;
      return (
        t[9] !== M || t[10] !== i
          ? ((e = (0, Y.jsx)(ct, {
              conversationId: i,
              method: `email`,
              destination: M,
            })),
            (t[9] = M),
            (t[10] = i),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    let e;
    return (
      t[12] !== n || t[13] !== E || t[14] !== i
        ? ((e = (0, Y.jsx)(Et, {
            aeonId: n,
            threadId: i,
            initialMode: `claim`,
            embedded: !0,
            onClaimResult: E,
          })),
          (t[12] = n),
          (t[13] = E),
          (t[14] = i),
          (t[15] = e))
        : (e = t[15]),
      e
    );
  }
  let ne = k ? void 0 : D,
    re = m || j,
    N;
  t[16] !== c || t[17] !== j
    ? ((N = j
        ? c.formatMessage({
            id: `restricted.aeon.email.settings.workspaceDisabled`,
            defaultMessage: `Email is disabled by your workspace admin`,
            description: `Explanation on the disabled dot email control when the ChatGPT workspace admin has denied dot or Email access`,
          })
        : void 0),
      (t[16] = c),
      (t[17] = j),
      (t[18] = N))
    : (N = t[18]);
  let ie = M == null ? `dialog` : `menu`,
    P;
  t[19] !== M || t[20] !== o
    ? ((P = M == null && o != null ? () => o(x.current) : void 0),
      (t[19] = M),
      (t[20] = o),
      (t[21] = P))
    : (P = t[21]);
  let F;
  t[22] !== k ||
  t[23] !== O ||
  t[24] !== r ||
  t[25] !== ne ||
  t[26] !== re ||
  t[27] !== N ||
  t[28] !== ie ||
  t[29] !== P
    ? ((F = (0, Y.jsx)(wt, {
        ref: x,
        mode: r,
        email: ne,
        isLoading: O,
        isError: k,
        disabled: re,
        title: N,
        "aria-haspopup": ie,
        onClick: P,
      })),
      (t[22] = k),
      (t[23] = O),
      (t[24] = r),
      (t[25] = ne),
      (t[26] = re),
      (t[27] = N),
      (t[28] = ie),
      (t[29] = P),
      (t[30] = F))
    : (F = t[30]);
  let I = F,
    se = M == null && o != null ? I : null,
    R;
  t[31] !== l ||
  t[32] !== n ||
  t[33] !== M ||
  t[34] !== _ ||
  t[35] !== r ||
  t[36] !== h ||
  t[37] !== s ||
  t[38] !== I ||
  t[39] !== p ||
  t[40] !== f
    ? ((R =
        M == null
          ? null
          : (0, Y.jsx)(Ct, {
              emailAddress: M,
              open: _,
              onOpenChange: v,
              onCloseAutoFocus: (e) => {
                h && e.preventDefault();
              },
              triggerButton: I,
              onDebug:
                r === `shortcut`
                  ? void 0
                  : () => {
                      (b(`debug`), g(!0));
                    },
              onRemove: () => {
                if (s.get(dt, n).isPending) return;
                v(!1);
                let e = s.get(ae),
                  t = e.info(
                    (0, Y.jsx)(S, {
                      id: `restricted.aeon.email.disconnecting`,
                      defaultMessage: `Disconnecting Email…`,
                      description: `Progress while disconnecting a dot's email address`,
                    }),
                    {
                      duration: 0,
                      hasCloseButton: !1,
                      leading: (0, Y.jsx)(u, {}),
                    },
                  ),
                  r = !1,
                  i = s.watch((e) => {
                    let { get: n } = e;
                    (n(de) !== l || n(he) !== f) && ((r = !0), t.close());
                  });
                p(
                  { type: `unlink` },
                  {
                    onSettled: (a, o) => {
                      if ((i(), t.close(), r)) return;
                      let c = s.get(ht, n);
                      if (
                        o == null ||
                        (c.isSuccess && c.data.status === `unlinked`)
                      ) {
                        e.success(
                          (0, Y.jsx)(S, {
                            id: `restricted.aeon.email.disconnected`,
                            defaultMessage: `Email disconnected`,
                            description: `Confirmation after disconnecting the dot while keeping the user's email address`,
                          }),
                        );
                        return;
                      }
                      e.danger(
                        (0, Y.jsx)(S, {
                          id: `restricted.aeon.email.removeFailed`,
                          defaultMessage: `Couldn’t disconnect Email. Please try again`,
                          description: `Error when disconnecting an email address from a dot fails`,
                        }),
                        {
                          errorAnalytics: {
                            toastId: `orbit-email-remove-failed`,
                            operation: `orbit-email-remove`,
                            retryable: !0,
                          },
                        },
                      );
                    },
                  },
                );
              },
            })),
      (t[31] = l),
      (t[32] = n),
      (t[33] = M),
      (t[34] = _),
      (t[35] = r),
      (t[36] = h),
      (t[37] = s),
      (t[38] = I),
      (t[39] = p),
      (t[40] = f),
      (t[41] = R))
    : (R = t[41]);
  let ce;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (e) => {
        (v(!1), e ? b(`claim`) : (w.current = performance.now()), g(e));
      }),
      (t[42] = ce))
    : (ce = t[42]);
  let z = M == null && o == null ? I : void 0,
    B;
  t[43] === _
    ? (B = t[44])
    : ((B = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), _ || x.current?.focus());
        },
      }),
      (t[43] = _),
      (t[44] = B));
  let V;
  t[45] !== n || t[46] !== y || t[47] !== h || t[48] !== E || t[49] !== i
    ? ((V = h
        ? (0, Y.jsx)(J.Suspense, {
            fallback: (0, Y.jsx)(Tt, {}),
            children: (0, Y.jsx)(Et, {
              aeonId: n,
              threadId: i,
              initialMode: y,
              onClaimResult: E,
              onLinked: () => {
                (g(!1), v(!0));
              },
            }),
          })
        : null),
      (t[45] = n),
      (t[46] = y),
      (t[47] = h),
      (t[48] = E),
      (t[49] = i),
      (t[50] = V))
    : (V = t[50]);
  let H;
  t[51] !== h || t[52] !== z || t[53] !== B || t[54] !== V
    ? ((H = (0, Y.jsx)(oe, {
        open: h,
        onOpenChange: ce,
        size: `compact`,
        triggerContent: z,
        contentProps: B,
        children: V,
      })),
      (t[51] = h),
      (t[52] = z),
      (t[53] = B),
      (t[54] = V),
      (t[55] = H))
    : (H = t[55]);
  let U;
  return (
    t[56] !== R || t[57] !== H || t[58] !== se
      ? ((U = (0, Y.jsxs)(Y.Fragment, { children: [se, R, H] })),
        (t[56] = R),
        (t[57] = H),
        (t[58] = se),
        (t[59] = U))
      : (U = t[59]),
    U
  );
}
function Ct(e) {
  let t = (0, q.c)(30),
    {
      emailAddress: n,
      open: r,
      onOpenChange: a,
      onCloseAutoFocus: o,
      triggerButton: s,
      onDebug: l,
      onRemove: u,
    } = e,
    d;
  t[0] === n
    ? (d = t[1])
    : ((d = (0, Y.jsx)(z.SectionLabel, {
        children: (0, Y.jsx)(`span`, {
          className: `break-all select-text`,
          children: n,
        }),
      })),
      (t[0] = n),
      (t[1] = d));
  let f;
  t[2] === n ? (f = t[3]) : ((f = (e) => void i(n, e)), (t[2] = n), (t[3] = f));
  let p;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Y.jsx)(S, {
        id: `restricted.aeon.email.actions.copy`,
        defaultMessage: `Copy email address`,
        description: `Dot email shortcut action that copies its linked email address`,
      })),
      (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] === f
    ? (m = t[6])
    : ((m = (0, Y.jsx)(z.Item, { leftIconAsset: C, onClick: f, children: p })),
      (t[5] = f),
      (t[6] = m));
  let h = `mailto:${encodeURIComponent(n)}`,
    g;
  t[7] !== n || t[8] !== a
    ? ((g = (e) => {
        (a(!1),
          Qe({
            event: e,
            href: `mailto:${encodeURIComponent(n)}`,
            initiator: `side_panel_menu`,
          }));
      }),
      (t[7] = n),
      (t[8] = a),
      (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Y.jsx)(S, {
        id: `restricted.aeon.email.actions.open`,
        defaultMessage: `Open Email`,
        description: `Dot email shortcut action that opens the user's email app with the dot's linked address as recipient`,
      })),
      (t[10] = _))
    : (_ = t[10]);
  let v;
  t[11] !== h || t[12] !== g
    ? ((v = (0, Y.jsx)(z.Item, {
        leftIconAsset: c,
        href: h,
        onClick: g,
        children: _,
      })),
      (t[11] = h),
      (t[12] = g),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Y.jsx)(z.Separator, {})), (t[14] = y))
    : (y = t[14]);
  let b;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Y.jsx)(S, {
        id: `restricted.aeon.email.actions.remove`,
        defaultMessage: `Remove`,
        description: `Disconnects the email address from this dot while keeping the address owned by the user`,
      })),
      (t[15] = b))
    : (b = t[15]);
  let x;
  t[16] === u
    ? (x = t[17])
    : ((x = (0, Y.jsx)(z.Item, {
        leftIconAsset: Pe,
        tone: `destructive`,
        onSelect: u,
        children: b,
      })),
      (t[16] = u),
      (t[17] = x));
  let w;
  t[18] === l
    ? (w = t[19])
    : ((w =
        l == null
          ? null
          : (0, Y.jsx)(z.Item, {
              onSelect: l,
              children: (0, Y.jsx)(`span`, {
                className: `text-xs text-secondary`,
                children: (0, Y.jsx)(S, {
                  id: `restricted.aeon.email.actions.debug`,
                  defaultMessage: `Debug`,
                  description: `Opens debug controls for repairing the dot's email setup or removing its linked address`,
                }),
              }),
            })),
      (t[18] = l),
      (t[19] = w));
  let T;
  return (
    t[20] !== o ||
    t[21] !== a ||
    t[22] !== r ||
    t[23] !== d ||
    t[24] !== x ||
    t[25] !== w ||
    t[26] !== m ||
    t[27] !== v ||
    t[28] !== s
      ? ((T = (0, Y.jsxs)(ye, {
          side: `bottom`,
          align: `center`,
          contentWidth: `menu`,
          open: r,
          onOpenChange: a,
          onCloseAutoFocus: o,
          triggerButton: s,
          children: [d, m, v, y, x, w],
        })),
        (t[20] = o),
        (t[21] = a),
        (t[22] = r),
        (t[23] = d),
        (t[24] = x),
        (t[25] = w),
        (t[26] = m),
        (t[27] = v),
        (t[28] = s),
        (t[29] = T))
      : (T = t[29]),
    T
  );
}
function wt(e) {
  let t = (0, q.c)(26),
    n,
    r,
    i,
    a,
    o,
    s,
    c;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]))
    : (({
        email: r,
        mode: a,
        isLoading: o,
        isError: s,
        disabled: n,
        title: c,
        ...i
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c));
  let l = a === void 0 ? `section` : a,
    u = o !== void 0 && o,
    d = s !== void 0 && s,
    f = ee(),
    p = c;
  if (l === `shortcut` && u) {
    let e;
    (t[8] !== f || t[9] !== c
      ? ((e = c ?? f.formatMessage(X.loading)),
        (t[8] = f),
        (t[9] = c),
        (t[10] = e))
      : (e = t[10]),
      (p = e));
  } else if (l === `shortcut` && d) {
    let e;
    (t[11] !== f || t[12] !== c
      ? ((e = c ?? f.formatMessage(X.unavailable)),
        (t[11] = f),
        (t[12] = c),
        (t[13] = e))
      : (e = t[13]),
      (p = e));
  }
  let m;
  if (l === `shortcut`) {
    let e;
    (t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(S, {
          id: `restricted.aeonMessaging.emailShortcut`,
          defaultMessage: `Email`,
          description: `Button opening the dot's email settings`,
        })),
        (t[14] = e))
      : (e = t[14]),
      (m = e));
  } else if (u) {
    let e;
    (t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(S, { ...X.loading })), (t[15] = e))
      : (e = t[15]),
      (m = e));
  } else if (d) {
    let e;
    (t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(S, { ...X.unavailable })), (t[16] = e))
      : (e = t[16]),
      (m = e));
  } else if (r?.status === `linked`) m = r.email_address;
  else {
    let e;
    (t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(S, {
          id: `restricted.aeon.email.summary.add`,
          defaultMessage: `Add email`,
          description: `Button in the pinned dot summary that opens a dialog to claim a new email address or link an existing address`,
        })),
        (t[17] = e))
      : (e = t[17]),
      (m = e));
  }
  let h = l === `shortcut` ? `shortcut` : `section`,
    g;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Y.jsx)(Ce, {})), (t[18] = g))
    : (g = t[18]);
  let _ = n || u,
    v;
  return (
    t[19] !== u ||
    t[20] !== m ||
    t[21] !== i ||
    t[22] !== p ||
    t[23] !== h ||
    t[24] !== _
      ? ((v = (0, Y.jsx)(it, {
          ...i,
          title: p,
          mode: h,
          icon: g,
          disabled: _,
          loading: u,
          "aria-busy": u,
          children: m,
        })),
        (t[19] = u),
        (t[20] = m),
        (t[21] = i),
        (t[22] = p),
        (t[23] = h),
        (t[24] = _),
        (t[25] = v))
      : (v = t[25]),
    v
  );
}
function Tt() {
  let e = (0, q.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, Y.jsx)(H, {
        children: (0, Y.jsx)(S, {
          id: `restricted.aeon.email.dialog.loadingTitle`,
          defaultMessage: `Email`,
          description: `Title of the dot email setup dialog while its contents are loading`,
        }),
      })),
      (e[0] = t))
    : (t = e[0]);
  let r;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Y.jsx)(j, {
          children: (0, Y.jsx)(y, {
            children: (0, Y.jsx)(f, {
              title: t,
              subtitle: (0, Y.jsx)(n, {
                children: (0, Y.jsx)(S, {
                  id: `restricted.aeon.email.settings.loading`,
                  defaultMessage: `Loading email settings…`,
                  description: `Loading indicator while reading the selected dot's email binding or available addresses`,
                }),
              }),
            }),
          }),
        })),
        (e[1] = r))
      : (r = e[1]),
    r
  );
}
var q, J, Y, Et, X;
function Dt() {
  return (Dt = e(() => {
    ((q = Te()),
      T(),
      x(),
      O(),
      le(),
      (J = B()),
      w(),
      we(),
      I(),
      _e(),
      Ee(),
      F(),
      xe(),
      Ke(),
      Oe(),
      h(),
      A(),
      v(),
      We(),
      re(),
      Me(),
      Se(),
      Ne(),
      rt(),
      st(),
      ut(),
      pt(),
      mt(),
      (Y = U()),
      r(),
      (Et = (0, J.lazy)(async () => {
        let { EmailSettingsDialogBody: e } = await D(
          async () => {
            let { EmailSettingsDialogBody: e } = await import(
              `./dialog-186957814f22.js`
            );
            return { EmailSettingsDialogBody: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
          import.meta.url,
        );
        return { default: e };
      })),
      (X = s({
        loading: {
          id: `restricted.aeon.email.summary.loading`,
          defaultMessage: `Loading email…`,
          description: `Compact status in the pinned dot summary while its email binding is being read`,
        },
        unavailable: {
          id: `restricted.aeon.email.summary.unavailable`,
          defaultMessage: `Email unavailable`,
          description: `Email row in the pinned dot summary when the saved email binding cannot be read; opens recovery settings when the dot is accessible`,
        },
      })));
  }))();
}
function Ot(e) {
  let t = (0, Q.c)(5),
    { conversationId: n, layout: r, showActivityStatus: i } = e,
    a = r === void 0 ? `row` : r,
    o = i === void 0 || i,
    s = L(He, n),
    c;
  return (
    t[0] !== n || t[1] !== s || t[2] !== a || t[3] !== o
      ? ((c =
          s && n != null
            ? (0, $.jsx)(Rt, {
                conversationId: n,
                layout: a,
                showActivityStatus: o,
              })
            : null),
        (t[0] = n),
        (t[1] = s),
        (t[2] = a),
        (t[3] = o),
        (t[4] = c))
      : (c = t[4]),
    c
  );
}
function kt(e) {
  let t = (0, Q.c)(5),
    { conversationId: n, mode: r, onSetup: i } = e,
    a = r === void 0 ? `content` : r,
    o = Bt(n),
    s;
  return (
    t[0] !== n || t[1] !== o || t[2] !== a || t[3] !== i
      ? ((s = (0, $.jsx)(bt, {
          conversationId: n,
          isArchived: o,
          mode: a,
          onSetup: i,
        })),
        (t[0] = n),
        (t[1] = o),
        (t[2] = a),
        (t[3] = i),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
function At({
  renderAppearancePicker: e,
  description: t = (0, $.jsx)(S, {
    id: `restricted.aeon.summary.identity.productName.dot`,
    defaultMessage: `Your private {productName}`,
    description: `Description beneath the agent's name in its summary panel; productName is the untranslated term for the user's agent, not the assistant's custom name`,
    values: { productName: (0, $.jsx)(`strong`, { children: `dot` }) },
  }),
  activityStatus: n,
  identity: r = `orbit-draft`,
  mode: i = `section`,
  layout: a = `row`,
}) {
  let o = L(r === `legacy-draft` && $e, r),
    s = { duration: W(ie) ? 0 : 150 / 1e3, ease: fe },
    c = (0, $.jsxs)(`div`, {
      className: `flex min-w-0 items-center gap-token-button-composer-gap select-none`,
      children: [
        (0, $.jsx)(G.ItemLeading, {
          variant: a === `compact` ? `custom` : `intrinsic`,
          children: (0, $.jsx)(te.div, {
            className: `shrink-0`,
            layout: a !== `row`,
            layoutDependency: a,
            transition: s,
            children: e(a === `row` ? `profile` : a),
          }),
        }),
        (0, $.jsxs)(te.div, {
          className: `flex min-w-0 flex-1 flex-col text-base`,
          layout: a !== `row` && `position`,
          layoutDependency: a,
          transition: s,
          children: [
            (0, $.jsx)(`div`, {
              className: m(
                `-ms-2.5 flex min-w-0 items-start`,
                a === `compact` ? `text-sm font-medium` : `text-lg leading-6.5`,
                a === `hero` && `font-semibold`,
                a === `row` && `font-normal`,
              ),
              children: e(a === `compact` ? `compact-name` : `name`),
            }),
            (0, $.jsx)(`div`, {
              hidden: a === `compact`,
              children:
                n ??
                (a !== `hero` && t != null
                  ? (0, $.jsx)(`p`, {
                      className: `text-sm break-words text-secondary select-text`,
                      children: o
                        ? (0, $.jsx)(S, {
                            id: `restricted.aeon.summary.identity.legacy`,
                            defaultMessage: `Legacy Aeon`,
                            description: `Description beneath a legacy agent's name in the new-draft summary panel, distinguishing it from a new dot`,
                          })
                        : t,
                    })
                  : null),
            }),
          ],
        }),
      ],
    });
  return i === `content`
    ? c
    : (0, $.jsx)(G.Section, {
        sectionKey: `aeon-identity`,
        mode: `headerless`,
        children: c,
      });
}
function jt(e) {
  let t = (0, Q.c)(8),
    {
      isActive: n,
      lastActiveAtMs: r,
      latestActivityAtMs: i,
      isPaused: a,
      pausedAtMs: o,
      pauseResumeAction: s,
    } = e,
    c = i === void 0 ? null : i,
    l = a !== void 0 && a,
    u = o === void 0 ? null : o;
  if (l) {
    let e;
    return (
      t[0] !== s || t[1] !== u
        ? ((e = (0, $.jsx)(Ft, { pausedAtMs: u, pauseResumeAction: s })),
          (t[0] = s),
          (t[1] = u),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let d = c ?? r;
  if (n) {
    let e;
    return (
      t[3] === s
        ? (e = t[4])
        : ((e = (0, $.jsx)(Mt, { pauseResumeAction: s })),
          (t[3] = s),
          (t[4] = e)),
      e
    );
  }
  let f;
  return (
    t[5] !== d || t[6] !== s
      ? ((f =
          d == null
            ? null
            : (0, $.jsx)(Nt, { lastActiveAtMs: d, pauseResumeAction: s })),
        (t[5] = d),
        (t[6] = s),
        (t[7] = f))
      : (f = t[7]),
    f
  );
}
function Mt(e) {
  let t = (0, Q.c)(3),
    { pauseResumeAction: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(S, {
        id: `restricted.aeon.summary.active`,
        defaultMessage: `Active`,
        description: `Status beneath a dot's profile while it is working, waiting on subtasks, or was active within the recent-activity grace period`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, $.jsx)(Z, { pauseResumeAction: n, children: r })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function Nt(e) {
  let t = (0, Q.c)(5),
    { lastActiveAtMs: n, pauseResumeAction: r } = e,
    i = n + Wt,
    a = ze(i),
    o;
  return (
    t[0] !== i || t[1] !== n || t[2] !== a || t[3] !== r
      ? ((o =
          a.getTime() < i
            ? (0, $.jsx)(Mt, { pauseResumeAction: r })
            : (0, $.jsx)(Pt, { lastActiveAtMs: n, pauseResumeAction: r })),
        (t[0] = i),
        (t[1] = n),
        (t[2] = a),
        (t[3] = r),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Pt(e) {
  let t = (0, Q.c)(9),
    { lastActiveAtMs: n, pauseResumeAction: r } = e,
    i = Ze(),
    a;
  t[0] !== n || t[1] !== i
    ? ((a = Xe(new Date(n).toISOString(), i)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let { unit: o, value: s } = a,
    c = -s,
    l;
  t[3] !== c || t[4] !== o
    ? ((l = (0, $.jsx)(S, {
        id: `restricted.aeon.summary.activeRelativeTimeNatural`,
        defaultMessage: `Active {time}`,
        description: `Relative timestamp beneath a dot's profile showing when it most recently did work, after the recent-activity grace period; time is a localized relative phrase such as '4 minutes ago'`,
        values: {
          time: (0, $.jsx)(
            pe,
            { numeric: `always`, unit: o, value: c },
            `active-relative-time`,
          ),
        },
      })),
      (t[3] = c),
      (t[4] = o),
      (t[5] = l))
    : (l = t[5]);
  let u;
  return (
    t[6] !== r || t[7] !== l
      ? ((u = (0, $.jsx)(Z, { pauseResumeAction: r, children: l })),
        (t[6] = r),
        (t[7] = l),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
function Ft(e) {
  let t = (0, Q.c)(15),
    { pausedAtMs: n, pauseResumeAction: r } = e,
    i = Ze(),
    a = n == null ? null : n + Wt,
    o = ze(a),
    s = a != null && o.getTime() < a ? o : i;
  if (n == null) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `restricted.aeon.summary.paused`,
          defaultMessage: `Paused`,
          description: `Status beneath a dot's name when it is paused but the pause time is unknown`,
        })),
        (t[0] = e))
      : (e = t[0]);
    let n;
    return (
      t[1] === r
        ? (n = t[2])
        : ((n = (0, $.jsx)(Z, { pauseResumeAction: r, children: e })),
          (t[1] = r),
          (t[2] = n)),
      n
    );
  }
  if (s.getTime() < n + Wt) {
    let e;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `restricted.aeon.summary.pausedJustNow`,
          defaultMessage: `Paused just now`,
          description: `Status beneath a dot's name during the first minute after the user pauses it`,
        })),
        (t[3] = e))
      : (e = t[3]);
    let n;
    return (
      t[4] === r
        ? (n = t[5])
        : ((n = (0, $.jsx)(Z, { pauseResumeAction: r, children: e })),
          (t[4] = r),
          (t[5] = n)),
      n
    );
  }
  let c;
  t[6] !== s || t[7] !== n
    ? ((c = Xe(new Date(n).toISOString(), s)),
      (t[6] = s),
      (t[7] = n),
      (t[8] = c))
    : (c = t[8]);
  let { unit: l, value: u } = c,
    d = -u,
    f;
  t[9] !== d || t[10] !== l
    ? ((f = (0, $.jsx)(S, {
        id: `restricted.aeon.summary.pausedRelativeTime`,
        defaultMessage: `Paused {time}`,
        description: `Status beneath a dot's name showing how long ago the user paused it`,
        values: {
          time: (0, $.jsx)(
            pe,
            { numeric: `always`, unit: l, value: d },
            `paused-relative-time`,
          ),
        },
      })),
      (t[9] = d),
      (t[10] = l),
      (t[11] = f))
    : (f = t[11]);
  let p;
  return (
    t[12] !== r || t[13] !== f
      ? ((p = (0, $.jsx)(Z, { pauseResumeAction: r, children: f })),
        (t[12] = r),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function It(e) {
  let t = (0, Q.c)(7),
    { conversationId: n, pauseResumeAction: r } = e,
    i;
  t[0] === n ? (i = t[1]) : ((i = (e) => l(n, e)), (t[0] = n), (t[1] = i));
  let a = i,
    o;
  t[2] === n ? (o = t[3]) : ((o = () => ce(n)), (t[2] = n), (t[3] = o));
  let s = (0, Ut.useSyncExternalStore)(a, o, Lt),
    c;
  return (
    t[4] !== r || t[5] !== s
      ? ((c = (0, $.jsx)(Ft, { pausedAtMs: s, pauseResumeAction: r })),
        (t[4] = r),
        (t[5] = s),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
function Lt() {
  return null;
}
function Z(e) {
  let t = (0, Q.c)(5),
    { children: n, pauseResumeAction: r } = e;
  if (r != null) {
    let e;
    return (
      t[0] !== n || t[1] !== r
        ? ((e = (0, $.jsx)(Ye, {
            ...r,
            className: `leading-5 text-tertiary`,
            statusLabel: n,
          })),
          (t[0] = n),
          (t[1] = r),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let i;
  return (
    t[3] === n
      ? (i = t[4])
      : ((i = (0, $.jsx)(`p`, {
          className: `leading-5 text-tertiary`,
          children: n,
        })),
        (t[3] = n),
        (t[4] = i)),
    i
  );
}
function Rt(e) {
  let t = (0, Q.c)(24),
    {
      activityStatus: n,
      conversationId: r,
      layout: i,
      showActivityStatus: a,
    } = e,
    o = Bt(r),
    s;
  t[0] === r
    ? (s = t[1])
    : ((s = (e) => (0, $.jsx)(nt, { conversationId: r, variant: e })),
      (t[0] = r),
      (t[1] = s));
  let c;
  t[2] === i
    ? (c = t[3])
    : ((c =
        i === `hero`
          ? (0, $.jsx)(`div`, {
              className: `invisible col-start-1 row-start-1`,
              "aria-hidden": !0,
              children: (0, $.jsx)(Mt, {}),
            })
          : null),
      (t[2] = i),
      (t[3] = c));
  let l;
  t[4] !== n || t[5] !== r || t[6] !== a
    ? ((l = a
        ? (0, $.jsx)(`div`, {
            className: `col-start-1 row-start-1 flex flex-col`,
            children: n ?? (0, $.jsx)(zt, { conversationId: r }, r),
          })
        : null),
      (t[4] = n),
      (t[5] = r),
      (t[6] = a),
      (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] !== c || t[9] !== l
    ? ((u = (0, $.jsxs)(`div`, { className: `grid`, children: [c, l] })),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u))
    : (u = t[10]);
  let d;
  t[11] !== i || t[12] !== s || t[13] !== u
    ? ((d = (0, $.jsx)(At, {
        description: null,
        layout: i,
        renderAppearancePicker: s,
        activityStatus: u,
        mode: `content`,
      })),
      (t[11] = i),
      (t[12] = s),
      (t[13] = u),
      (t[14] = d))
    : (d = t[14]);
  let f = i === `compact`,
    p;
  t[15] !== r || t[16] !== o
    ? ((p = (0, $.jsx)(gt, { conversationId: r, isArchived: o }, r)),
      (t[15] = r),
      (t[16] = o),
      (t[17] = p))
    : (p = t[17]);
  let m;
  t[18] !== f || t[19] !== p
    ? ((m = (0, $.jsx)(`div`, { hidden: f, children: p })),
      (t[18] = f),
      (t[19] = p),
      (t[20] = m))
    : (m = t[20]);
  let h;
  return (
    t[21] !== d || t[22] !== m
      ? ((h = (0, $.jsxs)($.Fragment, { children: [d, m] })),
        (t[21] = d),
        (t[22] = m),
        (t[23] = h))
      : (h = t[23]),
    h
  );
}
function zt(e) {
  let t = (0, Q.c)(17),
    { conversationId: n } = e,
    r = L(N, n),
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { enabled: !1 }), (t[0] = i))
    : (i = t[0]);
  let { data: a } = L(_, n, i),
    o = a?.messaging_room_id ?? void 0,
    s;
  t[1] !== n || t[2] !== o
    ? ((s = { conversationId: n, roomId: o }),
      (t[1] = n),
      (t[2] = o),
      (t[3] = s))
    : (s = t[3]);
  let c = L(Le, s),
    l = Bt(n),
    u = L(je, n),
    d;
  t[4] === c
    ? (d = t[5])
    : ((d =
        c == null
          ? void 0
          : (0, $.jsx)(at, { heading: c.heading, state: c.state })),
      (t[4] = c),
      (t[5] = d));
  let f = u === `working`,
    p = u === `stopped`,
    m;
  t[6] !== n || t[7] !== r || t[8] !== l || t[9] !== u
    ? ((m =
        u === `off` || u === `failed`
          ? void 0
          : {
              conversationId: n,
              executionHostId: r,
              isActionEnabled: !l,
              isResponseInProgress: u === `working`,
            }),
      (t[6] = n),
      (t[7] = r),
      (t[8] = l),
      (t[9] = u),
      (t[10] = m))
    : (m = t[10]);
  let h;
  return (
    t[11] !== n || t[12] !== d || t[13] !== f || t[14] !== p || t[15] !== m
      ? ((h = (0, $.jsx)(Vt, {
          conversationId: n,
          liveActivityLabel: d,
          isActive: f,
          isPaused: p,
          pauseResumeAction: m,
        })),
        (t[11] = n),
        (t[12] = d),
        (t[13] = f),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
function Bt(e) {
  let t = L(be, e),
    n = ve();
  return t || n.state?.archivedConversationPreview === !0;
}
function Vt(e) {
  let t = (0, Q.c)(18),
    {
      conversationId: n,
      liveActivityLabel: r,
      isActive: i,
      isPaused: a,
      pauseResumeAction: o,
    } = e,
    s = ge(d),
    [c, l] = (0, Ut.useState)(null),
    u = L(b, n),
    f = L(se, n),
    p = L(et, i && c != null ? null : n),
    m = L(ue, n),
    h = L(De, n),
    g = p ?? f ?? u;
  c == null && g != null && l(g);
  let _, v;
  if (
    (t[0] !== n || t[1] !== f || t[2] !== u || t[3] !== s
      ? ((_ = () => {
          f == null && u != null && ke(s, n, u);
        }),
        (v = [n, f, u, s]),
        (t[0] = n),
        (t[1] = f),
        (t[2] = u),
        (t[3] = s),
        (t[4] = _),
        (t[5] = v))
      : ((_ = t[4]), (v = t[5])),
    (0, Ut.useEffect)(_, v),
    a)
  ) {
    let e;
    return (
      t[6] !== n || t[7] !== o
        ? ((e = (0, $.jsx)(It, { conversationId: n, pauseResumeAction: o })),
          (t[6] = n),
          (t[7] = o),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  let y;
  return (
    t[9] !== c ||
    t[10] !== i ||
    t[11] !== g ||
    t[12] !== m ||
    t[13] !== p ||
    t[14] !== r ||
    t[15] !== o ||
    t[16] !== h
      ? ((y =
          r == null
            ? (0, $.jsx)(jt, {
                isActive: i,
                lastActiveAtMs: c ?? g,
                latestActivityAtMs: Ht(p, m, h),
                pauseResumeAction: o,
              })
            : (0, $.jsx)(Z, { pauseResumeAction: o, children: r })),
        (t[9] = c),
        (t[10] = i),
        (t[11] = g),
        (t[12] = m),
        (t[13] = p),
        (t[14] = r),
        (t[15] = o),
        (t[16] = h),
        (t[17] = y))
      : (y = t[17]),
    y
  );
}
function Ht(...e) {
  return e.reduce((e, t) => (t == null ? e : Math.max(e ?? t, t)), null);
}
var Q, Ut, $, Wt;
function Gt() {
  return (Gt = e(() => {
    ((Q = Te()),
      ne(),
      Ae(),
      le(),
      (Ut = B()),
      w(),
      P(),
      I(),
      Je(),
      Re(),
      v(),
      M(),
      We(),
      g(),
      tt(),
      k(),
      qe(),
      Fe(),
      Ie(),
      Ne(),
      yt(),
      Dt(),
      Be(),
      ot(),
      Ge(),
      ($ = U()),
      (Wt = 6e4));
  }))();
}
export { Vt as a, Ot as i, At as n, Gt as o, kt as r, Rt as t };
//# sourceMappingURL=aeon-summary-panel-identity-d5549c61c629.js.map
