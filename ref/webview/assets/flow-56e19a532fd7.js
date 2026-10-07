import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  BT as n,
  D$ as r,
  FG as i,
  GJt as a,
  Gyt as o,
  KF as s,
  KJt as c,
  Oin as l,
  P$ as u,
  PG as d,
  Rin as f,
  Stn as p,
  U6t as m,
  Uyt as h,
  WF as g,
  Y5t as _,
  _7t as ee,
  bvt as v,
  e1 as y,
  eln as b,
  f7t as x,
  i7t as S,
  m7t as C,
  n7t as w,
  sfn as T,
  t1 as E,
  vYt as D,
  x8t as O,
  xtn as k,
  y7t as A,
  yvt as te,
  zT as j,
} from "./app-shared-122c56612a72.js";
import {
  Ann as M,
  Fhn as N,
  Ihn as P,
  JY as F,
  KAn as I,
  Lhn as ne,
  Rhn as L,
  YY as R,
  bHt as z,
  fFn as B,
  iFn as V,
  jnn as H,
  nFn as U,
  qAn as re,
  xHt as ie,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ac as ae,
  Ef as oe,
  Oc as se,
  wf as ce,
} from "./app-primary-1a9a7a89414a.js";
import { a as le, l as ue } from "./aeon-appearance-colors-d82b123297e8.js";
import { n as de, t as W } from "./creation-placeholder-9f602ea28802.js";
import { i as fe, r as pe } from "./aeon-appearance-picker-30868b213f86.js";
import { n as me, t as he } from "./aeon-onboarding-75487897ae9b.js";
import {
  n as ge,
  o as _e,
} from "./aeon-summary-panel-identity-d5549c61c629.js";
import {
  l as ve,
  n as ye,
  t as be,
  u as xe,
} from "./pending-local-conversation-thread-f0ce5fec8997.js";
import {
  i as Se,
  n as Ce,
  o as G,
  r as we,
  t as Te,
} from "./use-thread-summary-panel-2e6d8c37589b.js";
import {
  i as Ee,
  n as K,
  r as De,
  t as Oe,
} from "./toggle-thread-summary-panel-668e0217dd47.js";
import { n as ke, t as Ae } from "./thread-scroll-layout-a27e9b1586cc.js";
import { n as je, t as Me } from "./data-use-notice-dialog-449a44517d85.js";
function Ne(e) {
  let t = (0, q.c)(13),
    { children: n } = e,
    i = C(r),
    a = f();
  we(i);
  let o = A(G),
    s = A(B),
    c;
  t[0] === s ? (c = t[1]) : ((c = U(s, !0)), (t[0] = s), (t[1] = c));
  let l = c,
    u;
  t[2] === a
    ? (u = t[3])
    : ((u = a.formatMessage({
        id: `localConversation.summaryPanel.toggle`,
        defaultMessage: `Toggle summary`,
        description: `Button label for toggling the local thread summary panel`,
      })),
      (t[2] = a),
      (t[3] = u));
  let d = u,
    p;
  (t[4] === i ? (p = t[5]) : ((p = () => K(i)), (t[4] = i), (t[5] = p)),
    re(`togglePinnedSummary`, p));
  let m;
  return (
    t[6] !== n ||
    t[7] !== l ||
    t[8] !== d ||
    t[9] !== o.displayMode ||
    t[10] !== o.isPopoverOpen ||
    t[11] !== i
      ? ((m = (0, J.jsx)(z.HeaderAction, {
          actionId: `aeon-draft-summary-panel-toggle`,
          align: `end`,
          order: 250,
          unifiedSlotPosition: `main`,
          children:
            o.displayMode === `overlay`
              ? (0, J.jsx)(De, {
                  isOpen: o.isPopoverOpen,
                  onOpenChange: (e) => {
                    i.set(G, (t) => ({ ...t, isPopoverOpen: e }));
                  },
                  trigger: (0, J.jsx)(F.HeaderButton, {
                    label: d,
                    pressed: o.isPopoverOpen,
                  }),
                  children: (0, J.jsx)(F.PopoverContent, {
                    children: (0, J.jsx)(F.Content, { children: n }),
                  }),
                })
              : (0, J.jsx)(F.HeaderButton, {
                  label: d,
                  pressed: l,
                  onClick: () => K(i),
                }),
        })),
        (t[6] = n),
        (t[7] = l),
        (t[8] = d),
        (t[9] = o.displayMode),
        (t[10] = o.isPopoverOpen),
        (t[11] = i),
        (t[12] = m))
      : (m = t[12]),
    m
  );
}
function Pe() {}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = T()),
      k(),
      x(),
      D(),
      l(),
      ie(),
      V(),
      I(),
      ae(),
      oe(),
      j(),
      ye(),
      ue(),
      fe(),
      v(),
      _e(),
      xe(),
      N(),
      u(),
      h(),
      L(),
      ke(),
      R(),
      Ee(),
      Se(),
      Oe(),
      Te(),
      me(),
      (J = b()),
      (Y = function (e) {
        let t = (0, q.c)(60),
          {
            avatarLayoutId: r,
            browserConversationId: i,
            composerBanners: a,
            announcementCandidates: s,
            draft: c,
            homeRunLocationRemoteProject: l,
            identity: u,
            onDraftChange: d,
            onLocalConversationCreated: m,
            onboardingEntryAnimation: h,
            showComposer: g,
            submitKey: _,
          } = e,
          v = u ?? `legacy-draft`,
          y = f(),
          b = n(),
          x = h != null && !b,
          S = i != null && O(i) ? i : null,
          C = ee(o, S) != null,
          w = c.appearance?.color ?? `black`,
          T;
        t[0] === w ? (T = t[1]) : ((T = le(w, !0)), (t[0] = w), (t[1] = T));
        let E = T,
          D;
        t[2] === _
          ? (D = t[3])
          : ((D = { contentShiftResetKey: _ }), (t[2] = _), (t[3] = D));
        let k = Ce(D),
          A;
        t[4] !== c || t[5] !== v || t[6] !== C || t[7] !== d
          ? ((A = (e) =>
              (0, J.jsx)(pe, {
                appearance: c.appearance,
                name: c.name,
                petId: c.petId,
                disabled: C,
                identity: v,
                onSave: (e, t, n) =>
                  !C &&
                  (d({
                    ...c,
                    name: t,
                    appearance: e,
                    petId: e?.avatar === `pet` ? (n?.id ?? c.petId) : void 0,
                  }),
                  !0),
                variant: e,
              })),
            (t[4] = c),
            (t[5] = v),
            (t[6] = C),
            (t[7] = d),
            (t[8] = A))
          : (A = t[8]);
        let j;
        t[9] !== v || t[10] !== A
          ? ((j = (0, J.jsx)(ve, {
              kind: `draft`,
              identity: (0, J.jsx)(ge, {
                renderAppearancePicker: A,
                identity: v,
              }),
            })),
            (t[9] = v),
            (t[10] = A),
            (t[11] = j))
          : (j = t[11]);
        let M;
        t[12] !== C || t[13] !== j
          ? ((M = (0, J.jsx)(`div`, {
              className: `flex flex-col gap-3`,
              inert: C,
              children: j,
            })),
            (t[12] = C),
            (t[13] = j),
            (t[14] = M))
          : (M = t[14]);
        let N = M,
          I;
        t[15] === N
          ? (I = t[16])
          : ((I = (0, J.jsx)(Ne, { children: N })), (t[15] = N), (t[16] = I));
        let L;
        t[17] !== s ||
        t[18] !== i ||
        t[19] !== a ||
        t[20] !== c.name ||
        t[21] !== l ||
        t[22] !== y ||
        t[23] !== C ||
        t[24] !== m ||
        t[25] !== x ||
        t[26] !== g
          ? ((L = g
              ? (0, J.jsxs)(p.div, {
                  animate: { opacity: 1, y: 0 },
                  className: `flex flex-col gap-2`,
                  initial: x ? { opacity: 0, y: 8 } : !1,
                  inert: C,
                  transition: { duration: 0.3, ease: `easeOut` },
                  children: [
                    a,
                    (0, J.jsx)(ce, {
                      placement: { kind: `home` },
                      children: (0, J.jsx)(se, {
                        homeComposerBanners: s,
                        className: `w-full`,
                        selectedProject: null,
                        browserConversationId: i,
                        newConversationNavigation: `stay`,
                        onLocalConversationCreated: m,
                        homeRunLocationRemoteProject: l,
                        hideRunLocationDropdownOverride: !0,
                        showWorkspaceDropdownInUtilityBar: !1,
                        placeholderText: y.formatMessage(
                          te.composerPlaceholder,
                          { aeonName: c.name, hasName: !P(c.name) },
                        ),
                      }),
                    }),
                  ],
                })
              : null),
            (t[17] = s),
            (t[18] = i),
            (t[19] = a),
            (t[20] = c.name),
            (t[21] = l),
            (t[22] = y),
            (t[23] = C),
            (t[24] = m),
            (t[25] = x),
            (t[26] = g),
            (t[27] = L))
          : (L = t[27]);
        let R;
        t[28] !== S ||
        t[29] !== c.appearance?.avatar ||
        t[30] !== c.petId ||
        t[31] !== v ||
        t[32] !== C
          ? ((R =
              C && S != null
                ? (0, J.jsx)(be, {
                    aeonAvatar: c.appearance?.avatar ?? null,
                    aeonIdentity: v,
                    aeonPetId: c.petId,
                    clientThreadId: S,
                    onBack: Pe,
                  })
                : null),
            (t[28] = S),
            (t[29] = c.appearance?.avatar),
            (t[30] = c.petId),
            (t[31] = v),
            (t[32] = C),
            (t[33] = R))
          : (R = t[33]);
        let z;
        t[34] !== r ||
        t[35] !== c.appearance?.avatar ||
        t[36] !== c.name ||
        t[37] !== c.petId ||
        t[38] !== v ||
        t[39] !== y ||
        t[40] !== C ||
        t[41] !== h ||
        t[42] !== x
          ? ((z = C
              ? null
              : (0, J.jsx)(he, {
                  avatar: c.appearance?.avatar ?? null,
                  avatarEntryAnimation: x ? h : void 0,
                  avatarLayoutId: r,
                  name: P(c.name) ? y.formatMessage(ne) : c.name,
                  identity: v,
                  petId: c.petId,
                })),
            (t[34] = r),
            (t[35] = c.appearance?.avatar),
            (t[36] = c.name),
            (t[37] = c.petId),
            (t[38] = v),
            (t[39] = y),
            (t[40] = C),
            (t[41] = h),
            (t[42] = x),
            (t[43] = z))
          : (z = t[43]);
        let B;
        t[44] !== k.contentShift || t[45] !== z || t[46] !== L || t[47] !== R
          ? ((B = (0, J.jsxs)(Ae, {
              contentX: k.contentShift,
              footer: L,
              children: [R, z],
            })),
            (t[44] = k.contentShift),
            (t[45] = z),
            (t[46] = L),
            (t[47] = R),
            (t[48] = B))
          : (B = t[48]);
        let V;
        t[49] === N
          ? (V = t[50])
          : ((V = (0, J.jsx)(F.Content, { children: N })),
            (t[49] = N),
            (t[50] = V));
        let H;
        t[51] !== k.shouldHideInlineImmediately ||
        t[52] !== k.shouldShow ||
        t[53] !== V
          ? ((H = (0, J.jsx)(F.Root, {
              shouldHideInlineImmediately: k.shouldHideInlineImmediately,
              shouldShow: k.shouldShow,
              children: V,
            })),
            (t[51] = k.shouldHideInlineImmediately),
            (t[52] = k.shouldShow),
            (t[53] = V),
            (t[54] = H))
          : (H = t[54]);
        let U;
        return (
          t[55] !== E || t[56] !== B || t[57] !== H || t[58] !== I
            ? ((U = (0, J.jsxs)(`div`, {
                className: `relative h-full flex-1`,
                style: E,
                children: [I, B, H],
              })),
              (t[55] = E),
              (t[56] = B),
              (t[57] = H),
              (t[58] = I),
              (t[59] = U))
            : (U = t[59]),
          U
        );
      }));
  }))();
}
function Fe(e) {
  let n = (0, Z.c)(22),
    r = C(a),
    o = i(),
    c = S(),
    l = A(s),
    { state: u } = w(),
    d = u?.primaryOrbitStartIntent?.clientThreadId ?? e.browserConversationId;
  if (!e.draft.isOrbit) {
    let t;
    return (
      n[0] === e
        ? (t = n[1])
        : ((t = (0, Q.jsx)(Y, { ...e })), (n[0] = e), (n[1] = t)),
      t
    );
  }
  if (o.isLoading) {
    let e;
    return (
      n[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(W, {})), (n[2] = e))
        : (e = n[2]),
      e
    );
  }
  if (
    o.email?.endsWith(`@openai.com`) === !0 &&
    !e.draft.dataUseNoticeAcknowledged
  ) {
    let t;
    n[3] !== d || n[4] !== c || n[5] !== r
      ? ((t = () => {
          (M(r, d != null && O(d) ? d : null), c(`/`, { replace: !0 }));
        }),
        (n[3] = d),
        (n[4] = c),
        (n[5] = r),
        (n[6] = t))
      : (t = n[6]);
    let i;
    n[7] === e
      ? (i = n[8])
      : ((i = () =>
          e.onDraftChange({ ...e.draft, dataUseNoticeAcknowledged: !0 })),
        (n[7] = e),
        (n[8] = i));
    let a;
    return (
      n[9] !== t || n[10] !== i
        ? ((a = (0, Q.jsx)(Me, { onDismiss: t, onAcknowledge: i })),
          (n[9] = t),
          (n[10] = i),
          (n[11] = a))
        : (a = n[11]),
      a
    );
  }
  if (d == null || !O(d)) {
    let e;
    return (
      n[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(W, {})), (n[12] = e))
        : (e = n[12]),
      e
    );
  }
  let f;
  n[13] !== d || n[14] !== l
    ? ((f = l ? y(d) : m(d)), (n[13] = d), (n[14] = l), (n[15] = f))
    : (f = n[15]);
  let p;
  n[16] !== e.draft || n[17] !== u
    ? ((p = { ...u, aeonDraft: e.draft, aeonDraftOnboardingStep: `composer` }),
      (n[16] = e.draft),
      (n[17] = u),
      (n[18] = p))
    : (p = n[18]);
  let h;
  return (
    n[19] !== f || n[20] !== p
      ? ((h = (0, Q.jsx)(t, { to: f, replace: !0, state: p })),
        (n[19] = f),
        (n[20] = p),
        (n[21] = h))
      : (h = n[21]),
    h
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = T()),
      x(),
      D(),
      _(),
      d(),
      c(),
      g(),
      X(),
      E(),
      H(),
      de(),
      je(),
      (Q = b()));
  }))();
}
$();
export { Fe as AeonDraftHomeFlow };
//# sourceMappingURL=flow-56e19a532fd7.js.map
