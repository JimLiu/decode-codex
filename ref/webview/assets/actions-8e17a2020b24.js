import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Nin as r,
  Oin as i,
  Y5t as a,
  cC as o,
  cfn as s,
  dkt as c,
  eln as l,
  f7t as u,
  i7t as d,
  m7t as f,
  mkt as p,
  n7t as m,
  o6 as h,
  oC as g,
  pC as _,
  sfn as v,
  t7t as y,
  vtt as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
import {
  OFt as S,
  aFt as C,
  iFt as w,
  iZt as T,
  kFt as ee,
  rZt as E,
} from "./app-initial-69cd8dbddec5.js";
import {
  Av as D,
  Fv as O,
  Fy as k,
  Iv as te,
  Py as A,
  Vv as j,
  Wv as M,
  fv as ne,
  gv as N,
  hv as P,
  jv as re,
  pv as F,
  vv as ie,
  yv as I,
} from "./app-primary-1a9a7a89414a.js";
function ae(e) {
  let t = (0, L.c)(25),
    { action: n, disabled: i, variant: a, onCopy: o } = e,
    [s, c] = (0, R.useState)(!1),
    l,
    u;
  if (
    (t[0] === s
      ? ((l = t[1]), (u = t[2]))
      : ((l = () => {
          if (!s) return;
          let e = window.setTimeout(() => {
            c(!1);
          }, B);
          return () => {
            window.clearTimeout(e);
          };
        }),
        (u = [s]),
        (t[0] = s),
        (t[1] = l),
        (t[2] = u)),
    (0, R.useEffect)(l, u),
    n.action_v2.action_enum !== `copy_to_clipboard`)
  )
    return null;
  let d;
  t[3] === o
    ? (d = t[4])
    : ((d = (e) => {
        o(e).then((e) => {
          e && c(!0);
        });
      }),
      (t[3] = o),
      (t[4] = d));
  let f = d,
    p = a === `modal` ? `dialogAction` : `composerSmLabel`,
    m =
      a === `banner`
        ? E.actions
        : `flex max-w-full min-w-0 items-center justify-center gap-1`,
    h = a === `banner` ? `secondary` : void 0,
    g;
  t[5] === n.action_v2.copy_text
    ? (g = t[6])
    : ((g = (0, z.jsx)(`code`, {
        className: `truncate font-normal`,
        children: n.action_v2.copy_text,
      })),
      (t[5] = n.action_v2.copy_text),
      (t[6] = g));
  let _;
  t[7] !== i || t[8] !== f || t[9] !== p || t[10] !== h || t[11] !== g
    ? ((_ = (0, z.jsx)(A, {
        appearance: h,
        allowShrink: !0,
        className: `min-w-0`,
        color: `outlineGhost`,
        disabled: i,
        size: p,
        onClick: f,
        children: g,
      })),
      (t[7] = i),
      (t[8] = f),
      (t[9] = p),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _))
    : (_ = t[12]);
  let v = a === `banner` ? `primary` : void 0,
    y;
  t[13] === s
    ? (y = t[14])
    : ((y = s
        ? (0, z.jsx)(r, {
            id: `beacons.copyAction.copied`,
            defaultMessage: `Copied`,
            description: `Short confirmation on the Beacon copy button after the displayed snippet was successfully copied to the clipboard`,
          })
        : (0, z.jsx)(r, {
            id: `beacons.copyAction.copy`,
            defaultMessage: `Copy`,
            description: `Short button label that copies the adjacent code or text snippet shown in a ChatGPT Beacon banner or modal`,
          })),
      (t[13] = s),
      (t[14] = y));
  let b;
  t[15] !== i || t[16] !== f || t[17] !== p || t[18] !== v || t[19] !== y
    ? ((b = (0, z.jsx)(A, {
        appearance: v,
        disabled: i,
        size: p,
        onClick: f,
        children: y,
      })),
      (t[15] = i),
      (t[16] = f),
      (t[17] = p),
      (t[18] = v),
      (t[19] = y),
      (t[20] = b))
    : (b = t[20]);
  let x;
  return (
    t[21] !== b || t[22] !== m || t[23] !== _
      ? ((x = (0, z.jsxs)(`div`, { className: m, children: [_, b] })),
        (t[21] = b),
        (t[22] = m),
        (t[23] = _),
        (t[24] = x))
      : (x = t[24]),
    x
  );
}
var L, R, z, B;
function V() {
  return (V = e(() => {
    ((L = v()), (R = s()), i(), k(), T(), (z = l()), (B = 5e3));
  }))();
}
function oe(e, t) {
  let n = !0,
    r = new Set();
  return {
    activate: () => {
      n = !0;
    },
    invalidate: () => {
      if (n) {
        n = !1;
        for (let e of r) e();
        r.clear();
      }
    },
    isCurrent: (r, i) => n && e === r && t === i,
    onInvalidate: (e) => (n ? (r.add(e), () => r.delete(e)) : (e(), () => {})),
  };
}
function H(e) {
  let n = (0, q.c)(69),
    {
      actionItems: r,
      actionOverrides: i,
      allowExternalActions: a,
      allowRemoteImages: o,
      analyticsContext: s,
      beacon: l,
      eventAccountId: u,
      eventMetadata: p,
      fallback: h,
      getActionButtonClassName: g,
      getActionOverride: _,
      maxActions: v,
      onActionComplete: b,
      onComposerText: S,
      onDismiss: C,
      onSendPrompt: w,
      onStartVoice: T,
      primaryActionLabel: E,
      showDescriptions: D,
      useExternalBrowser: O,
      variant: k,
    } = e,
    A = a === void 0 || a,
    j = o === void 0 || o,
    M = h === void 0 ? null : h,
    P = D !== void 0 && D,
    F = O !== void 0 && O,
    I = f(t),
    L = x(ie),
    R = x(c),
    z = m(),
    B;
  n[0] !== l || n[1] !== z.key
    ? ((B = oe(l, z.key)), (n[0] = l), (n[1] = z.key), (n[2] = B))
    : (B = n[2]);
  let V = B,
    H,
    U;
  (n[3] === V
    ? ((H = n[4]), (U = n[5]))
    : ((H = () => (
        V.activate(),
        () => {
          V.invalidate();
        }
      )),
      (U = [V]),
      (n[3] = V),
      (n[4] = H),
      (n[5] = U)),
    (0, he.useEffect)(H, U));
  let W = d(),
    G = y(`/`),
    K =
      !R.accountLoading &&
      !R.authLoading &&
      R.authMethod === `chatgpt` &&
      R.supportedSurface === !0 &&
      R.accountId != null &&
      R.accountId === R.authenticatedAccountId
        ? R.accountId
        : null,
    [Y, ge] = (0, he.useState)(null),
    X,
    Z,
    Q;
  if (
    n[6] !== r ||
    n[7] !== i ||
    n[8] !== A ||
    n[9] !== j ||
    n[10] !== s ||
    n[11] !== l ||
    n[12] !== u ||
    n[13] !== p ||
    n[14] !== M ||
    n[15] !== g ||
    n[16] !== _ ||
    n[17] !== z.hash ||
    n[18] !== z.key ||
    n[19] !== z.pathname ||
    n[20] !== z.search ||
    n[21] !== v ||
    n[22] !== W ||
    n[23] !== b ||
    n[24] !== S ||
    n[25] !== C ||
    n[26] !== w ||
    n[27] !== T ||
    n[28] !== Y ||
    n[29] !== V ||
    n[30] !== E ||
    n[31] !== G ||
    n[32] !== I ||
    n[33] !== P ||
    n[34] !== K ||
    n[35] !== L ||
    n[36] !== F ||
    n[37] !== k
  ) {
    Z = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      n[41] !== l || n[42] !== z.key || n[43] !== V
        ? ((e = () => V.isCurrent(l, z.key)),
          (n[41] = l),
          (n[42] = z.key),
          (n[43] = V),
          (n[44] = e))
        : (e = n[44]);
      let t;
      n[45] === W
        ? (t = n[46])
        : ((t = (e, t, n) => {
            W(e, { state: t, replace: n });
          }),
          (n[45] = W),
          (n[46] = t));
      let a;
      n[47] !== C || n[48] !== V
        ? ((a = () => {
            (V.invalidate(), C());
          }),
          (n[47] = C),
          (n[48] = V),
          (n[49] = a))
        : (a = n[49]);
      let o = {
          scope: I,
          beacon: l,
          appBaseUrl: new URL(G, window.location.origin),
          actionOverrides: i,
          allowExternalActions: A,
          analyticsContext: s,
          currentPath: `${z.pathname}${z.search}${z.hash}`,
          isCurrentPresentation: e,
          onPresentationInvalidated: V.onInvalidate,
          eventMetadata: p,
          eventAccountId: u,
          getActionOverride: _,
          navigate: t,
          onActionComplete: b,
          onComposerText: S,
          onDismiss: a,
          onSendPrompt: w,
          onStartVoice: T,
          upsellHoldoutLayer: L,
          upgradeAccountId: K,
          useExternalBrowser: F,
        },
        c = v == null ? r : r.slice(0, v),
        d =
          k === `inline` || k === `takeover` || k === `takeoverHero`
            ? void 0
            : c.find(ue),
        f = d == null ? void 0 : ne(d, o),
        m = d == null || f == null ? void 0 : { action: d, handler: f },
        h =
          k === `inline` ||
          k === `takeover` ||
          k === `takeoverHero` ||
          m != null
            ? void 0
            : c.find(le),
        y =
          h?.action_v2.action_enum === `dropdown`
            ? h.action_v2.items.flatMap((e) => {
                let t = e;
                if (!N(t)) return [];
                let n = ne(t, o);
                return n == null ? [] : [{ action: t, handler: n }];
              })
            : [],
        x =
          m != null || (h != null && (k === `banner` || y.length > 0))
            ? []
            : c.flatMap((e) => {
                if (!N(e)) return [];
                let t = ne(e, o);
                return t == null ? [] : [{ action: e, handler: t }];
              }),
        D;
      n[50] !== s ||
      n[51] !== l ||
      n[52] !== u ||
      n[53] !== p ||
      n[54] !== b ||
      n[55] !== Y ||
      n[56] !== I
        ? ((D = async (e, t, n) => {
            let { action: r, handler: i } = e;
            if (Y != null) return !1;
            ge(r.id);
            let a = me(r),
              o = re(r, l);
            !a && !o && pe(I, l, r, s);
            let c = (r.type === `copy` || te(r)) && !o;
            c &&
              ee({
                beacon: l,
                eventType: `click`,
                eventCtaId: r.id,
                metadata: p,
                accountId: u,
              });
            let d = await i(t)
              .catch(ce)
              .finally(() => ge(null));
            return (typeof d == `boolean` ? d : d.didComplete)
              ? (a && pe(I, l, r, s),
                !c &&
                  !o &&
                  ee(
                    typeof d == `boolean`
                      ? {
                          beacon: l,
                          eventType: `click`,
                          eventCtaId: r.id,
                          metadata: p,
                          accountId: u,
                        }
                      : {
                          beacon: l,
                          eventType: `click`,
                          eventCtaId: r.id,
                          metadata: p,
                          accountId: d.eventAccountId ?? u,
                        },
                  ),
                (typeof d != `boolean` && !d.shouldResolve) ||
                  (n === `dropdown` ? b?.(r, n) : b?.(r)),
                !0)
              : !1;
          }),
          (n[50] = s),
          (n[51] = l),
          (n[52] = u),
          (n[53] = p),
          (n[54] = b),
          (n[55] = Y),
          (n[56] = I),
          (n[57] = D))
        : (D = n[57]);
      let O = D;
      if (m != null && k !== `inline`) {
        Z = (0, J.jsx)(ae, {
          action: m.action,
          disabled: Y != null,
          variant: k === `banner` ? `banner` : `modal`,
          onCopy: (e) => O(m, e),
        });
        break bb0;
      }
      if (x.length === 0 && y.length === 0) {
        Z = M;
        break bb0;
      }
      let ie = k === `banner` ? x.toSorted(se) : x;
      Q =
        h == null || y.length === 0
          ? null
          : (0, J.jsx)(fe, {
              className: g?.(h),
              action: h,
              disabled: Y != null,
              entries: y,
              variant: k,
              onOpen: () => pe(I, l, h, s),
              onRunAction: (e) => void O(e, void 0, `dropdown`),
            });
      let R;
      (n[58] !== j ||
      n[59] !== g ||
      n[60] !== Y ||
      n[61] !== E ||
      n[62] !== O ||
      n[63] !== P ||
      n[64] !== k
        ? ((R = (e) =>
            (0, J.jsx)(
              de,
              {
                className: g?.(e.action),
                action: e.action,
                allowRemoteImages: j,
                disabled: Y != null,
                loading: Y === e.action.id,
                primaryActionLabel: E,
                showDescription: P,
                variant: k,
                onClick: (t) => void O(e, t),
              },
              e.action.id,
            )),
          (n[58] = j),
          (n[59] = g),
          (n[60] = Y),
          (n[61] = E),
          (n[62] = O),
          (n[63] = P),
          (n[64] = k),
          (n[65] = R))
        : (R = n[65]),
        (X = ie.map(R)));
    }
    ((n[6] = r),
      (n[7] = i),
      (n[8] = A),
      (n[9] = j),
      (n[10] = s),
      (n[11] = l),
      (n[12] = u),
      (n[13] = p),
      (n[14] = M),
      (n[15] = g),
      (n[16] = _),
      (n[17] = z.hash),
      (n[18] = z.key),
      (n[19] = z.pathname),
      (n[20] = z.search),
      (n[21] = v),
      (n[22] = W),
      (n[23] = b),
      (n[24] = S),
      (n[25] = C),
      (n[26] = w),
      (n[27] = T),
      (n[28] = Y),
      (n[29] = V),
      (n[30] = E),
      (n[31] = G),
      (n[32] = I),
      (n[33] = P),
      (n[34] = K),
      (n[35] = L),
      (n[36] = F),
      (n[37] = k),
      (n[38] = X),
      (n[39] = Z),
      (n[40] = Q));
  } else ((X = n[38]), (Z = n[39]), (Q = n[40]));
  if (Z !== Symbol.for(`react.early_return_sentinel`)) return Z;
  let $;
  return (
    n[66] !== X || n[67] !== Q
      ? (($ = (0, J.jsxs)(J.Fragment, { children: [Q, X] })),
        (n[66] = X),
        (n[67] = Q),
        (n[68] = $))
      : ($ = n[68]),
    $
  );
}
function se(e, t) {
  return (
    Number(e.action.type == null || e.action.type === `primary`) -
    Number(t.action.type == null || t.action.type === `primary`)
  );
}
function ce() {
  return !1;
}
function le(e) {
  return e.action_v2.action_enum === `dropdown` && N(e);
}
function ue(e) {
  return (
    e.type === `copy` && e.action_v2.action_enum === `copy_to_clipboard` && N(e)
  );
}
function de(e) {
  let t = (0, q.c)(25),
    {
      className: n,
      action: i,
      allowRemoteImages: a,
      disabled: o,
      loading: s,
      primaryActionLabel: c,
      showDescription: l,
      variant: u,
      onClick: d,
    } = e,
    f;
  t[0] === i ? (f = t[1]) : ((f = U(i)), (t[0] = i), (t[1] = f));
  let p = f;
  if (i.type === `primary` && c != null) p = c;
  else if (u === `workNux` && i.type === `primary`) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(r, {
          id: `chatgpt.tpp.nux_modal.try_it.button.label`,
          defaultMessage: `Try it`,
          description: `Primary button in the ChatGPT Work introduction modal. Opens Work so the user can try a task.`,
        })),
        (t[2] = e))
      : (e = t[2]),
      (p = e));
  }
  if (p == null) return null;
  let m;
  t[3] !== i || t[4] !== a
    ? ((m = W(i, a)), (t[3] = i), (t[4] = a), (t[5] = m))
    : (m = t[5]);
  let h = m,
    g = i.type == null || i.type === `primary` ? `primary` : `secondary`,
    _ = u === `banner` ? g : void 0,
    v;
  t[6] !== i || t[7] !== u
    ? ((v = G(i, u)), (t[6] = i), (t[7] = u), (t[8] = v))
    : (v = t[8]);
  let y;
  t[9] === u ? (y = t[10]) : ((y = K(u)), (t[9] = u), (t[10] = y));
  let b;
  t[11] !== i.description || t[12] !== p || t[13] !== l
    ? ((b =
        l && i.description != null
          ? (0, J.jsxs)(`span`, {
              className: `flex min-w-0 flex-col items-start text-start`,
              children: [
                (0, J.jsx)(`span`, { children: p }),
                (0, J.jsx)(`span`, {
                  className: `text-xs text-secondary`,
                  children: i.description,
                }),
              ],
            })
          : p),
      (t[11] = i.description),
      (t[12] = p),
      (t[13] = l),
      (t[14] = b))
    : (b = t[14]);
  let x;
  return (
    t[15] !== n ||
    t[16] !== o ||
    t[17] !== h ||
    t[18] !== s ||
    t[19] !== d ||
    t[20] !== _ ||
    t[21] !== v ||
    t[22] !== y ||
    t[23] !== b
      ? ((x = (0, J.jsxs)(A, {
          className: n,
          appearance: _,
          color: v,
          disabled: o,
          loading: s,
          size: y,
          onClick: d,
          children: [h, b],
        })),
        (t[15] = n),
        (t[16] = o),
        (t[17] = h),
        (t[18] = s),
        (t[19] = d),
        (t[20] = _),
        (t[21] = v),
        (t[22] = y),
        (t[23] = b),
        (t[24] = x))
      : (x = t[24]),
    x
  );
}
function fe(e) {
  let t = (0, q.c)(30),
    {
      className: n,
      action: r,
      disabled: i,
      entries: a,
      variant: s,
      onOpen: c,
      onRunAction: l,
    } = e;
  if (r.action_v2.action_enum !== `dropdown`) return null;
  let u;
  t[0] === r ? (u = t[1]) : ((u = U(r)), (t[0] = r), (t[1] = u));
  let d = u;
  if (d == null) return null;
  let f = r.type == null || r.type === `primary` ? `primary` : `secondary`,
    p;
  t[2] === c
    ? (p = t[3])
    : ((p = (e) => {
        e && c();
      }),
      (t[2] = c),
      (t[3] = p));
  let m = s === `banner` ? f : void 0,
    _ = r.type === `primary` ? `primary` : `secondary`,
    v;
  t[4] === s ? (v = t[5]) : ((v = K(s)), (t[4] = s), (t[5] = v));
  let y;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, J.jsx)(h, {})), (t[6] = y))
    : (y = t[6]);
  let b;
  t[7] !== n ||
  t[8] !== i ||
  t[9] !== d ||
  t[10] !== m ||
  t[11] !== _ ||
  t[12] !== v
    ? ((b = (0, J.jsxs)(A, {
        className: n,
        appearance: m,
        color: _,
        disabled: i,
        size: v,
        children: [d, y],
      })),
      (t[7] = n),
      (t[8] = i),
      (t[9] = d),
      (t[10] = m),
      (t[11] = _),
      (t[12] = v),
      (t[13] = b))
    : (b = t[13]);
  let x;
  t[14] === r.action_v2.header_text
    ? (x = t[15])
    : ((x =
        r.action_v2.header_text == null
          ? null
          : (0, J.jsx)(o.Title, { children: r.action_v2.header_text })),
      (t[14] = r.action_v2.header_text),
      (t[15] = x));
  let S;
  if (t[16] !== a || t[17] !== l) {
    let e;
    (t[19] === l
      ? (e = t[20])
      : ((e = (e) =>
          (0, J.jsx)(
            o.Item,
            {
              subTextAllowWrap: !0,
              SubText:
                e.action.description == null
                  ? void 0
                  : (0, J.jsx)(`span`, { children: e.action.description }),
              onSelect: () => l(e),
              children: U(e.action),
            },
            e.action.id,
          )),
        (t[19] = l),
        (t[20] = e)),
      (S = a.map(e)),
      (t[16] = a),
      (t[17] = l),
      (t[18] = S));
  } else S = t[18];
  let C;
  t[21] === r.action_v2.footer_text
    ? (C = t[22])
    : ((C =
        r.action_v2.footer_text == null
          ? null
          : (0, J.jsx)(o.Message, { children: r.action_v2.footer_text })),
      (t[21] = r.action_v2.footer_text),
      (t[22] = C));
  let w;
  return (
    t[23] !== i ||
    t[24] !== C ||
    t[25] !== p ||
    t[26] !== b ||
    t[27] !== x ||
    t[28] !== S
      ? ((w = (0, J.jsxs)(g, {
          align: `end`,
          disabled: i,
          onOpenChange: p,
          surface: `chatgpt`,
          triggerButton: b,
          children: [x, S, C],
        })),
        (t[23] = i),
        (t[24] = C),
        (t[25] = p),
        (t[26] = b),
        (t[27] = x),
        (t[28] = S),
        (t[29] = w))
      : (w = t[29]),
    w
  );
}
function U(e) {
  return F(e);
}
function pe(e, t, n, r) {
  r != null &&
    C(e, {
      action: `click`,
      actionId: n.id,
      actionType: n.type,
      beacon: t,
      destinationAction: n.action_v2.action_enum,
      ...r,
    });
}
function me(e) {
  return (
    e.action_v2.action_enum === `connect_ledger_accounts` ||
    e.action_v2.action_enum === `open_work_tab_and_send_prompt` ||
    e.action_v2.action_enum === `age_verification` ||
    e.action_v2.action_enum === `request_account_team_contact` ||
    e.action_v2.action_enum === `request_workspace_credits` ||
    e.action_v2.action_enum === `request_premium_seat` ||
    e.action_v2.action_enum === `request_workspace_upgrade_seat` ||
    (e.action_v2.action_enum === `get_team` &&
      e.action_v2.checkout_mode === `direct`) ||
    e.action_v2.action_enum === `update_user_personalization_setting`
  );
}
function W(e, t) {
  return t && e.icon_url != null && M(e.icon_url)
    ? (0, J.jsx)(`img`, { alt: ``, className: `size-4`, src: e.icon_url })
    : null;
}
function G(e, t) {
  return t === `takeover` || t === `takeoverHero`
    ? `secondary`
    : e.type == null || e.type === `primary`
      ? `primary`
      : t === `inline`
        ? `ghost`
        : `outlineGhost`;
}
function K(e) {
  return e === `takeover` || e === `takeoverHero`
    ? e === `takeoverHero`
      ? `takeoverHeroAction`
      : `large`
    : e === `workNux`
      ? `workNux`
      : e === `expressiveModal`
        ? `expressiveBeaconAction`
        : e === `modal`
          ? `beaconAction`
          : e === `banner`
            ? `dialog`
            : e === `inline`
              ? `composerSm`
              : `beaconCarousel`;
}
var q, he, J;
function Y() {
  return (Y = e(() => {
    ((q = v()),
      u(),
      (he = s()),
      i(),
      a(),
      p(),
      S(),
      w(),
      k(),
      _(),
      b(),
      n(),
      P(),
      O(),
      V(),
      D(),
      I(),
      j(),
      (J = l()));
  }))();
}
export { Y as n, H as t };
//# sourceMappingURL=actions-8e17a2020b24.js.map
