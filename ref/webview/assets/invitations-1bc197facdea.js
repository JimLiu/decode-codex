import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bvt as n,
  Din as r,
  Ejt as i,
  Ey as a,
  Fy as o,
  GJt as s,
  GS as c,
  Gvt as l,
  KJt as u,
  KS as d,
  ME as f,
  Nin as p,
  Ny as m,
  Oin as h,
  PE as g,
  QJt as _,
  Rin as v,
  Ty as y,
  UPt as b,
  US as ee,
  WS as te,
  Y5t as x,
  YPt as S,
  YS as C,
  ZJt as w,
  ZS as ne,
  Zjt as T,
  _Yt as re,
  c6 as E,
  c9 as D,
  cfn as O,
  cft as k,
  eC as ie,
  eln as A,
  f7t as j,
  gYt as M,
  i7t as ae,
  ikt as N,
  kjt as P,
  lkt as F,
  m7t as oe,
  mkt as I,
  oft as se,
  qS as ce,
  qjt as le,
  sfn as L,
  tC as R,
  vtt as z,
  y7 as ue,
} from "./app-shared-122c56612a72.js";
import {
  Uln as B,
  Vln as V,
  Yln as H,
  aO as de,
  bX as U,
  qln as fe,
  sO as W,
  yX as G,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as K,
  i as q,
  o as pe,
  r as me,
} from "./parsePhoneNumber-d60824298d64.js";
import { n as he, t as ge } from "./phone-number-input-8bb61c0f730d.js";
import { n as _e, t as ve } from "./withMetadataArgument-66f337837d55.js";
import { n as ye, t as be } from "./radio-group-3acd6424cfd1.js";
import {
  d as xe,
  f as Se,
  p as J,
  u as Y,
} from "./presentation-5073f6eacd6f.js";
import {
  n as Ce,
  t as we,
} from "./parental-controls-invitation-background-c88ddd8be059.js";
function X(e) {
  "@babel/helpers - typeof";
  return (
    (X =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    X(e)
  );
}
function Te(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ee(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Te(Object(n), !0).forEach(function (t) {
          De(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Te(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function De(e, t, n) {
  return (
    (t = Oe(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Oe(e) {
  var t = ke(e, `string`);
  return X(t) == `symbol` ? t : t + ``;
}
function ke(e, t) {
  if (X(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (X(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ae() {
  var e = pe(arguments),
    t = e.text,
    n = e.options,
    r = e.metadata;
  n = Ee(Ee({}, n), {}, { extract: !1 });
  var i = q(t, n, r);
  return (i && i.isValid()) || !1;
}
function je() {
  return (je = e(() => {
    (K(), me());
  }))();
}
function Me() {
  return _e(Ae, arguments);
}
function Ne() {
  return (Ne = e(() => {
    (ve(), je());
  }))();
}
function Pe(e) {
  let t = (0, Ve.c)(5),
    { onClick: n, disabled: r } = e,
    i,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Z.jsx)(E, {})),
      (a = (0, Z.jsx)(p, {
        id: `settingsModal.back`,
        defaultMessage: `Back`,
        description: `Back button for settings subpage header`,
      })),
      (t[0] = i),
      (t[1] = a))
    : ((i = t[0]), (a = t[1]));
  let o;
  return (
    t[2] !== r || t[3] !== n
      ? ((o = (0, Z.jsxs)(f, {
          color: `ghost`,
          onClick: n,
          disabled: r,
          children: [i, a],
        })),
        (t[2] = r),
        (t[3] = n),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Fe(e) {
  let t = (0, Ve.c)(8),
    { modal: n, iconOnly: r } = e,
    i = n !== void 0 && n,
    a = r !== void 0 && r,
    o = v();
  if (a) {
    let e;
    t[0] === o
      ? (e = t[1])
      : ((e = o.formatMessage({
          id: `settingsModal.amphoraControlsLearnMoreAriaLabel`,
          defaultMessage: `Learn more about parental controls`,
          description: `Accessible label for the help icon in the Parental controls settings header`,
        })),
        (t[0] = o),
        (t[1] = e));
    let n, r;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Z.jsx)(p, {
          id: `settingsModal.amphoraControlsLearnMoreTooltip`,
          defaultMessage: `Learn more`,
          description: `Tooltip for the help icon in the parental controls settings header`,
        })),
        (r = (0, Z.jsx)(D, {})),
        (t[2] = n),
        (t[3] = r))
      : ((n = t[2]), (r = t[3]));
    let i;
    return (
      t[4] === e
        ? (i = t[5])
        : ((i = (0, Z.jsx)(V, {
            href: `https://help.openai.com/articles/12315553-parental-controls-on-chatgpt-faq`,
            initiator: `open_in_browser_bridge`,
            "aria-label": e,
            tooltipContent: n,
            children: r,
          })),
          (t[4] = e),
          (t[5] = i)),
      i
    );
  }
  let s;
  return (
    t[6] === i
      ? (s = t[7])
      : ((s = (0, Z.jsx)(`p`, {
          className: `text-sm text-secondary`,
          children: (0, Z.jsx)(p, {
            id: `settings.chatGpt.parentalControls.learnMoreLink`,
            defaultMessage: `<link>Learn more</link> about parental controls`,
            description: `Helper paragraph in parental controls. Only Learn more is a link to the Help Center article.`,
            values: {
              link: (e) =>
                (0, Z.jsx)(V, {
                  appearance: `secondary`,
                  href: `https://help.openai.com/articles/12315553-parental-controls-on-chatgpt-faq`,
                  initiator: `open_in_browser_bridge`,
                  openTarget: i ? `external-browser` : void 0,
                  children: e,
                }),
            },
          }),
        })),
        (t[6] = i),
        (t[7] = s)),
    s
  );
}
function Ie(e) {
  let t = (0, Ve.c)(22),
    { member: n } = e,
    r = v(),
    i;
  t[0] !== r ||
  t[1] !== n.account_identifier ||
  t[2] !== n.email ||
  t[3] !== n.name ||
  t[4] !== n.status
    ? ((i =
        n.name ||
        n.email ||
        n.account_identifier ||
        (n.status === `invited`
          ? r.formatMessage({
              id: `amphora.members.missingMember`,
              defaultMessage: `[missing]`,
              description: `Fallback label for missing member`,
            })
          : r.formatMessage({
              id: `settings.chatGpt.parentalControls.memberFallback`,
              defaultMessage: `Member`,
              description: `Fallback member display name in the parental controls profile`,
            }))),
      (t[0] = r),
      (t[1] = n.account_identifier),
      (t[2] = n.email),
      (t[3] = n.name),
      (t[4] = n.status),
      (t[5] = i))
    : (i = t[5]);
  let a = i,
    o = n.email || n.account_identifier,
    s = n.user_id ?? void 0,
    c = n.profile_picture_url ?? null,
    l;
  t[6] !== a || t[7] !== s || t[8] !== c
    ? ((l = (0, Z.jsx)(G, {
        name: a,
        alt: ``,
        colorKey: s,
        src: c,
        size: `md`,
      })),
      (t[6] = a),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l))
    : (l = t[9]);
  let u;
  t[10] === a
    ? (u = t[11])
    : ((u = (0, Z.jsx)(`span`, {
        className: `break-words select-text`,
        children: a,
      })),
      (t[10] = a),
      (t[11] = u));
  let d;
  t[12] !== o || t[13] !== n.status
    ? ((d =
        n.status === `invited`
          ? (0, Z.jsx)(p, {
              id: `amphora.invited.status.sent`,
              defaultMessage: `Invitation sent`,
              description: `Helper text below email for a pending family invite`,
            })
          : (0, Z.jsx)(`span`, {
              className: `break-words select-text`,
              children: o,
            })),
      (t[12] = o),
      (t[13] = n.status),
      (t[14] = d))
    : (d = t[14]);
  let f;
  t[15] === n.role
    ? (f = t[16])
    : ((f = n.role === `owner` ? (0, Z.jsx)(Le, {}) : null),
      (t[15] = n.role),
      (t[16] = f));
  let h;
  return (
    t[17] !== l || t[18] !== u || t[19] !== d || t[20] !== f
      ? ((h = (0, Z.jsx)(y, {
          children: (0, Z.jsx)(m, {
            icon: l,
            label: u,
            description: d,
            control: f,
          }),
        })),
        (t[17] = l),
        (t[18] = u),
        (t[19] = d),
        (t[20] = f),
        (t[21] = h))
      : (h = t[21]),
    h
  );
}
function Le() {
  let e = (0, Ve.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(`span`, {
          className: `text-sm text-secondary select-none`,
          children: (0, Z.jsx)(p, {
            id: `settings.chatGpt.parentalControls.parent`,
            defaultMessage: `Parent`,
            description: `Relationship badge next to a parent's name in parental controls`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Re() {
  let e = (0, Ve.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children: (0, Z.jsx)(p, {
            id: `settings.chatGpt.parentalControls.actionError`,
            defaultMessage: `Something went wrong. Try again.`,
            description: `Error in parental controls after an unsuccessful action; the form stays open so the user can retry`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ze(e) {
  let r = (0, Ve.c)(46),
    {
      account: i,
      amphoraId: a,
      member: o,
      self: c,
      leavingFamily: l,
      parentDetails: u,
      onRemoved: d,
    } = e,
    m = l !== void 0 && l,
    h = u !== void 0 && u,
    g = oe(s),
    [v, y] = (0, He.useState)(!1),
    b = re(),
    ee = (0, He.useRef)(null),
    te,
    x;
  (r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = () => () => {
        ee.current?.abort();
      }),
      (x = []),
      (r[0] = te),
      (r[1] = x))
    : ((te = r[0]), (x = r[1])),
    (0, He.useEffect)(te, x));
  let S;
  r[2] !== i.accountId || r[3] !== i.userId
    ? ((S = xe(i.userId, i.accountId)),
      (r[2] = i.accountId),
      (r[3] = i.userId),
      (r[4] = S))
    : (S = r[4]);
  let C = S,
    w;
  r[5] !== i.accountId || r[6] !== i.userId
    ? ((w = [`chatgpt-parental-controls`, i.userId, i.accountId]),
      (r[5] = i.accountId),
      (r[6] = i.userId),
      (r[7] = w))
    : (w = r[7]);
  let ne = w,
    T;
  r[8] !== i ||
  r[9] !== a ||
  r[10] !== b ||
  r[11] !== C ||
  r[12] !== o ||
  r[13] !== ne ||
  r[14] !== g ||
  r[15] !== c
    ? ((T = async () => {
        let e = b.getQueryData(C.current.queryKey),
          t = b.getQueryData(C.members(a).queryKey)?.items.find((e) => {
            let { user_id: t } = e;
            return t === o.user_id;
          });
        if (
          ee.current != null ||
          !J(g, i) ||
          e?.id !== a ||
          t?.status !== `accepted` ||
          t.role !== o.role
        )
          throw Error(`Family membership changed before unlinking`);
        let r = new AbortController();
        ee.current = r;
        let s = g.watch((e) => {
          J(e, i) || r.abort();
        });
        return (
          b.invalidateQueries({ queryKey: ne, refetchType: `none` }),
          n
            .safePost(`/amphora/{amphora_id}/remove`, {
              additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
              parameters: { path: { amphora_id: encodeURIComponent(a) } },
              requestBody: { user_id: c ? i.userId : o.user_id },
              signal: r.signal,
            })
            .then((e) => {
              if (r.signal.aborted || !J(g, i))
                throw new DOMException(`Account changed`, `AbortError`);
              return e;
            })
            .finally(() => {
              (s(), ee.current === r && (ee.current = null));
            })
        );
      }),
      (r[8] = i),
      (r[9] = a),
      (r[10] = b),
      (r[11] = C),
      (r[12] = o),
      (r[13] = ne),
      (r[14] = g),
      (r[15] = c),
      (r[16] = T))
    : (T = r[16]);
  let E;
  r[17] !== i || r[18] !== b || r[19] !== d || r[20] !== ne || r[21] !== g
    ? ((E = () => {
        J(g, i) &&
          (d(), b.invalidateQueries({ queryKey: ne, refetchType: `active` }));
      }),
      (r[17] = i),
      (r[18] = b),
      (r[19] = d),
      (r[20] = ne),
      (r[21] = g),
      (r[22] = E))
    : (E = r[22]);
  let D;
  r[23] !== T || r[24] !== E
    ? ((D = { mutationFn: T, onSuccess: E }),
      (r[23] = T),
      (r[24] = E),
      (r[25] = D))
    : (D = r[25]);
  let { mutate: O, isPending: k, isError: ie } = _(D),
    A;
  r[26] === h
    ? (A = r[27])
    : ((A = h
        ? (0, Z.jsx)(p, {
            id: `amphora.parent.removeFromFamily`,
            defaultMessage: `Remove from family`,
            description: `Button label for unlinking parent accounts`,
          })
        : (0, Z.jsx)(p, {
            id: `amphora.memberSettings.unlinkButton`,
            defaultMessage: `Unlink accounts`,
            description: `Button label for removing a member from the family group`,
          })),
      (r[26] = h),
      (r[27] = A));
  let j = A,
    M = c === !0,
    ae;
  if (m) {
    let e;
    (r[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(p, {
          id: `settings.chatGpt.parentalControls.unlink.leaveDescription`,
          defaultMessage: `Are you sure you want to leave this family group?`,
          description: `Confirmation shown to a parent viewing another parent's profile; confirming removes the signed-in parent from the parental-controls family`,
        })),
        (r[28] = e))
      : (e = r[28]),
      (ae = e));
  } else if (M) {
    let e;
    (r[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(p, {
          id: `amphora.relationship.unlinkConfirm`,
          defaultMessage: `Are you sure you want to unlink your accounts?`,
          description: `Confirmation text when unlinking the accounts`,
        })),
        (r[29] = e))
      : (e = r[29]),
      (ae = e));
  } else {
    let e = o.name || o.email || o.account_identifier,
      t = o.name || o.email || o.account_identifier ? `present` : `missing`,
      n;
    (r[30] !== e || r[31] !== t
      ? ((n = (0, Z.jsx)(p, {
          id: `amphora.memberSettings.unlinkConfirm.withFallback`,
          defaultMessage: `{nameState, select, present {Remove {name} from this family group?} other {Remove this member from this family group?}}`,
          description: `Confirmation before unlinking a family member. name is the member's display name, email or account identifier when nameState is present; otherwise use the complete unnamed-member question.`,
          values: { name: e, nameState: t },
        })),
        (r[30] = e),
        (r[31] = t),
        (r[32] = n))
      : (n = r[32]),
      (ae = n));
  }
  let N;
  r[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = () => y(!0)), (r[33] = N))
    : (N = r[33]);
  let P;
  r[34] === j
    ? (P = r[35])
    : ((P = (0, Z.jsx)(`div`, {
        children: (0, Z.jsx)(f, { color: `danger`, onClick: N, children: j }),
      })),
      (r[34] = j),
      (r[35] = P));
  let F;
  r[36] !== v ||
  r[37] !== ae ||
  r[38] !== ie ||
  r[39] !== k ||
  r[40] !== j ||
  r[41] !== O
    ? ((F =
        v &&
        (0, Z.jsxs)(Be, {
          title: j,
          onClose: () => y(!1),
          onSubmit: () => O(),
          pending: k,
          confirmLabel: j,
          children: [(0, Z.jsx)(t, { children: ae }), ie && (0, Z.jsx)(Re, {})],
        })),
      (r[36] = v),
      (r[37] = ae),
      (r[38] = ie),
      (r[39] = k),
      (r[40] = j),
      (r[41] = O),
      (r[42] = F))
    : (F = r[42]);
  let I;
  return (
    r[43] !== P || r[44] !== F
      ? ((I = (0, Z.jsxs)(Z.Fragment, { children: [P, F] })),
        (r[43] = P),
        (r[44] = F),
        (r[45] = I))
      : (I = r[45]),
    I
  );
}
function Be(e) {
  let t = (0, Ve.c)(29),
    {
      title: n,
      children: r,
      onClose: i,
      onSubmit: a,
      pending: o,
      confirmDisabled: s,
      confirmLabel: l,
    } = e,
    u = o !== void 0 && o,
    m = s !== void 0 && s,
    h;
  t[0] !== i || t[1] !== u
    ? ((h = (e) => {
        !e && !u && i();
      }),
      (t[0] = i),
      (t[1] = u),
      (t[2] = h))
    : (h = t[2]);
  let g;
  t[3] !== m || t[4] !== a || t[5] !== u
    ? ((g = (e) => {
        (e.preventDefault(), e.stopPropagation(), !u && !m && a());
      }),
      (t[3] = m),
      (t[4] = a),
      (t[5] = u),
      (t[6] = g))
    : (g = t[6]);
  let _;
  t[7] === n
    ? (_ = t[8])
    : ((_ = (0, Z.jsx)(c, { title: (0, Z.jsx)(ie, { children: n }) })),
      (t[7] = n),
      (t[8] = _));
  let v;
  t[9] === r
    ? (v = t[10])
    : ((v = (0, Z.jsx)(d, { className: `flex flex-col gap-3`, children: r })),
      (t[9] = r),
      (t[10] = v));
  let y;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Z.jsx)(p, {
        id: `amphora.members.cancelButton`,
        defaultMessage: `Cancel`,
        description: `Cancel button text in family invite modal`,
      })),
      (t[11] = y))
    : (y = t[11]);
  let b;
  t[12] !== i || t[13] !== u
    ? ((b = (0, Z.jsx)(f, {
        color: `secondary`,
        onClick: i,
        disabled: u,
        children: y,
      })),
      (t[12] = i),
      (t[13] = u),
      (t[14] = b))
    : (b = t[14]);
  let x = u || m,
    S;
  t[15] !== l || t[16] !== x
    ? ((S = (0, Z.jsx)(f, { type: `submit`, disabled: x, children: l })),
      (t[15] = l),
      (t[16] = x),
      (t[17] = S))
    : (S = t[17]);
  let C;
  t[18] !== S || t[19] !== b
    ? ((C = (0, Z.jsxs)(te, { children: [b, S] })),
      (t[18] = S),
      (t[19] = b),
      (t[20] = C))
    : (C = t[20]);
  let w;
  t[21] !== C || t[22] !== g || t[23] !== _ || t[24] !== v
    ? ((w = (0, Z.jsxs)(ee, { as: `form`, onSubmit: g, children: [_, v, C] })),
      (t[21] = C),
      (t[22] = g),
      (t[23] = _),
      (t[24] = v),
      (t[25] = w))
    : (w = t[25]);
  let T;
  return (
    t[26] !== w || t[27] !== h
      ? ((T = (0, Z.jsx)(ne, {
          open: !0,
          onOpenChange: h,
          size: `compact`,
          showDialogClose: !0,
          children: w,
        })),
        (t[26] = w),
        (t[27] = h),
        (t[28] = T))
      : (T = t[28]),
    T
  );
}
var Ve, He, Z;
function Ue() {
  return (Ue = e(() => {
    ((Ve = L()),
      w(),
      M(),
      j(),
      (He = O()),
      h(),
      l(),
      U(),
      g(),
      R(),
      C(),
      B(),
      z(),
      u(),
      o(),
      a(),
      Se(),
      Y(),
      (Z = A()));
  }))();
}
var We, Ge;
function Ke() {
  return (Ke = e(() => {
    (O(),
      (We = A()),
      (Ge = (e) =>
        (0, We.jsxs)(`svg`, {
          width: 24,
          height: 24,
          viewBox: `0 0 24 24`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, We.jsx)(`path`, {
              d: `M10.5 11.25C12.1569 11.25 13.5 9.90685 13.5 8.25C13.5 6.59315 12.1569 5.25 10.5 5.25C8.84315 5.25 7.5 6.59315 7.5 8.25C7.5 9.90685 8.84315 11.25 10.5 11.25Z`,
              stroke: `currentColor`,
              strokeWidth: 1.5,
            }),
            (0, We.jsx)(`path`, {
              d: `M4.5 18.75C4.5 15.4363 7.18629 12.75 10.5 12.75C11.6177 12.75 12.664 13.0556 13.5599 13.5878`,
              stroke: `currentColor`,
              strokeLinecap: `round`,
              strokeWidth: 1.5,
            }),
            (0, We.jsx)(`path`, {
              d: `M17.25 19.5C17.1178 19.5 16.9856 19.4652 16.8675 19.3957C14.378 17.9305 13.5 16.4158 13.5 15.1875C13.5 14.0505 14.361 13.125 15.425 13.125C16.0064 13.125 16.4614 13.3988 16.7812 13.7137C16.8988 13.8295 17.1012 13.8295 17.2188 13.7137C17.5386 13.3988 17.9936 13.125 18.575 13.125C19.639 13.125 20.5 14.0505 20.5 15.1875C20.5 16.4158 19.622 17.9305 17.1325 19.3957C17.0144 19.4652 16.8822 19.5 16.75 19.5H17.25Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
function qe(e) {
  if (e == null) return null;
  switch (e) {
    case `owner`:
    case `parent`:
      return `parent`;
    case `member_role`:
    case `teen`:
      return `teen`;
    case `child`:
      return `child`;
    default:
      return null;
  }
}
function Je() {
  return (Je = e(() => {}))();
}
function Ye(e) {
  let r = (0, it.c)(99),
    { account: i, amphoraId: a, forceTeen: o, forceParent: l, onClose: u } = e,
    m = l !== void 0 && l,
    h = oe(s),
    g = v(),
    y = re(),
    b = (0, Q.useRef)(null),
    x,
    S;
  (r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = () => () => {
        b.current?.abort();
      }),
      (S = []),
      (r[0] = x),
      (r[1] = S))
    : ((x = r[0]), (S = r[1])),
    (0, Q.useEffect)(x, S));
  let [C, w] = (0, Q.useState)(a),
    [T, E] = (0, Q.useState)(`email`),
    [D, O] = (0, Q.useState)(``),
    [k, A] = (0, Q.useState)(``),
    j;
  r[2] !== m || r[3] !== o
    ? ((j = () => (o ? `teen` : m ? `parent` : null)),
      (r[2] = m),
      (r[3] = o),
      (r[4] = j))
    : (j = r[4]);
  let [M, ae] = (0, Q.useState)(j),
    [N, P] = (0, Q.useState)(!1),
    F;
  r[5] !== D || r[6] !== T || r[7] !== k
    ? ((F = T === `email` ? D.trim() : k.trim()),
      (r[5] = D),
      (r[6] = T),
      (r[7] = k),
      (r[8] = F))
    : (F = r[8]);
  let I = F,
    se;
  r[9] !== i ||
  r[10] !== a ||
  r[11] !== y ||
  r[12] !== C ||
  r[13] !== I ||
  r[14] !== M ||
  r[15] !== h
    ? ((se = async () => {
        if (M == null) return;
        if (b.current || !J(h, i))
          throw Error(`Family account changed before inviting`);
        let e = new AbortController();
        b.current = e;
        let t = h.watch((t) => {
            J(t, i) || e.abort();
          }),
          r = () => {
            if (e.signal.aborted || !J(h, i))
              throw new DOMException(`Account changed`, `AbortError`);
          },
          o = { "ChatGPT-Account-ID": i.accountId };
        return (
          C == null || a != null
            ? n
                .safeGet(`/amphora`, { additionalHeaders: o, signal: e.signal })
                .then((e) => {
                  r();
                  let t = qe(e.role);
                  if (
                    (C != null && e.id !== C) ||
                    (e.id &&
                      (M === `teen`
                        ? t !== `parent`
                        : t !== `teen` && t !== `child`))
                  )
                    throw Error(`Family membership changed before inviting`);
                  return e.id ?? C;
                })
            : Promise.resolve(C)
        )
          .then(async (t) => {
            let a = t;
            if (a == null) {
              let t = await n.safePost(`/amphora`, {
                additionalHeaders: o,
                requestBody: { role: M === `parent` ? `teen` : `parent` },
                signal: e.signal,
              });
              if ((r(), !t.id))
                throw Error(`Family creation returned no group`);
              ((a = t.id),
                w(a),
                await y.invalidateQueries({
                  queryKey: xe(i.userId, i.accountId).current.queryKey,
                  refetchType: `none`,
                }));
            } else {
              let t = await n.safeGet(`/amphora/{amphora_id}/members`, {
                additionalHeaders: o,
                parameters: { path: { amphora_id: encodeURIComponent(a) } },
                signal: e.signal,
              });
              if (
                (r(),
                t.items.some((e) => {
                  let {
                    account_identifier: t,
                    email: n,
                    status: r,
                    user_id: a,
                  } = e;
                  return (
                    (r === `invited` || (r === `accepted` && a !== i.userId)) &&
                    (t?.toLowerCase() === I.toLowerCase() ||
                      n?.toLowerCase() === I.toLowerCase())
                  );
                }))
              )
                return;
              if (t.total > t.items.length)
                throw Error(`Family members could not be fully checked`);
              w(a);
            }
            (r(),
              await n.safePost(`/amphora/{amphora_id}/members`, {
                additionalHeaders: o,
                parameters: { path: { amphora_id: encodeURIComponent(a) } },
                requestBody: { members: [{ account_identifier: I, role: M }] },
                signal: e.signal,
              }));
          })
          .finally(() => {
            (t(), b.current === e && (b.current = null));
          });
      }),
      (r[9] = i),
      (r[10] = a),
      (r[11] = y),
      (r[12] = C),
      (r[13] = I),
      (r[14] = M),
      (r[15] = h),
      (r[16] = se))
    : (se = r[16]);
  let le;
  r[17] !== i || r[18] !== y || r[19] !== u || r[20] !== h
    ? ((le = async () => {
        J(h, i) &&
          (await y.invalidateQueries({
            queryKey: [`chatgpt-parental-controls`, i.userId, i.accountId],
          }),
          J(h, i) && u());
      }),
      (r[17] = i),
      (r[18] = y),
      (r[19] = u),
      (r[20] = h),
      (r[21] = le))
    : (le = r[21]);
  let L;
  r[22] !== se || r[23] !== le
    ? ((L = { mutationFn: se, onSuccess: le }),
      (r[22] = se),
      (r[23] = le),
      (r[24] = L))
    : (L = r[24]);
  let { mutate: R, isPending: z, isError: ue, error: B } = _(L),
    V;
  r[25] !== i || r[26] !== a || r[27] !== y || r[28] !== C || r[29] !== u
    ? ((V = () => {
        (C &&
          !a &&
          y.invalidateQueries({
            queryKey: xe(i.userId, i.accountId).current.queryKey,
          }),
          u());
      }),
      (r[25] = i),
      (r[26] = a),
      (r[27] = y),
      (r[28] = C),
      (r[29] = u),
      (r[30] = V))
    : (V = r[30]);
  let H = V,
    de;
  r[31] !== H || r[32] !== z
    ? ((de = (e) => {
        !e && !z && H();
      }),
      (r[31] = H),
      (r[32] = z),
      (r[33] = de))
    : (de = r[33]);
  let U;
  r[34] !== I ||
  r[35] !== z ||
  r[36] !== T ||
  r[37] !== R ||
  r[38] !== k ||
  r[39] !== M
    ? ((U = (e) => {
        e.preventDefault();
        let t =
          T === `phone`
            ? Me(k)
            : /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(
                I,
              );
        (P(!t), t && M && !z && R());
      }),
      (r[34] = I),
      (r[35] = z),
      (r[36] = T),
      (r[37] = R),
      (r[38] = k),
      (r[39] = M),
      (r[40] = U))
    : (U = r[40]);
  let W;
  r[41] === o
    ? (W = r[42])
    : ((W = (0, $.jsx)(c, {
        titleSize: `base`,
        title: (0, $.jsx)(ie, {
          children: o
            ? (0, $.jsx)(p, {
                id: `amphora.inviteChildModalTitle`,
                defaultMessage: `Add a child`,
                description: `Title for child invite modal`,
              })
            : (0, $.jsx)(p, {
                id: `amphora.inviteMemberModalTitle`,
                defaultMessage: `Invite family member`,
                description: `Title for family invite modal`,
              }),
        }),
      })),
      (r[41] = o),
      (r[42] = W));
  let G;
  r[43] === T
    ? (G = r[44])
    : ((G = (0, $.jsx)(`label`, {
        className: `text-sm font-medium`,
        htmlFor: `family-invite-identifier`,
        children:
          T === `email`
            ? (0, $.jsx)(p, {
                id: `amphora.members.invitesInputLabel`,
                defaultMessage: `Email address`,
                description: `Label for invite email input`,
              })
            : (0, $.jsx)(p, {
                id: `amphora.members.invitesPhoneInputLabel`,
                defaultMessage: `Phone number`,
                description: `Label for invite phone input`,
              }),
      })),
      (r[43] = T),
      (r[44] = G));
  let K;
  r[45] === T
    ? (K = r[46])
    : ((K = (0, $.jsx)(f, {
        color: `ghost`,
        onClick: () => {
          (E(T === `email` ? `phone` : `email`), P(!1));
        },
        children:
          T === `email`
            ? (0, $.jsx)(p, {
                id: `amphora.members.usePhoneLink`,
                defaultMessage: `Use phone`,
                description: `Link label to switch invite input to phone`,
              })
            : (0, $.jsx)(p, {
                id: `amphora.members.useEmailLink`,
                defaultMessage: `Use email`,
                description: `Link label to switch invite input to email`,
              }),
      })),
      (r[45] = T),
      (r[46] = K));
  let q;
  r[47] !== G || r[48] !== K
    ? ((q = (0, $.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3 text-sm`,
        children: [G, K],
      })),
      (r[47] = G),
      (r[48] = K),
      (r[49] = q))
    : (q = r[49]);
  let pe;
  r[50] !== D ||
  r[51] !== g ||
  r[52] !== N ||
  r[53] !== z ||
  r[54] !== T ||
  r[55] !== k
    ? ((pe =
        T === `phone`
          ? (0, $.jsx)(ge, {
              id: `family-invite-identifier`,
              name: `account_identifier`,
              autoFocus: !0,
              value: k,
              onChange: (e) => {
                (A(e), P(!1));
              },
              "aria-invalid": N,
              disabled: z,
              placeholder: g.formatMessage({
                id: `settings.chatGpt.parentalControls.phonePlaceholder`,
                defaultMessage: `Phone number`,
                description: `Placeholder for a family invitation phone number in the selected country`,
              }),
            })
          : (0, $.jsx)(fe, {
              id: `family-invite-identifier`,
              name: `account_identifier`,
              autoFocus: !0,
              type: `email`,
              value: D,
              onChange: (e) => {
                (O(e.target.value), P(!1));
              },
              "aria-invalid": N,
              disabled: z,
              placeholder: g.formatMessage({
                id: `amphora.members.invitesInputPlaceholder2`,
                defaultMessage: `name@email.com`,
                description: `Placeholder for invite email input`,
              }),
            })),
      (r[50] = D),
      (r[51] = g),
      (r[52] = N),
      (r[53] = z),
      (r[54] = T),
      (r[55] = k),
      (r[56] = pe))
    : (pe = r[56]);
  let me;
  r[57] !== N || r[58] !== T
    ? ((me =
        N &&
        (0, $.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children:
            T === `email`
              ? (0, $.jsx)(p, {
                  id: `amphora.members.invalidEmailError`,
                  defaultMessage: `Enter a valid email address.`,
                  description: `Error message shown when the invite email address fails validation.`,
                })
              : (0, $.jsx)(p, {
                  id: `amphora.members.invalidPhoneError`,
                  defaultMessage: `Enter a valid phone number.`,
                  description: `Error message shown when the invite phone number fails validation.`,
                }),
        })),
      (r[57] = N),
      (r[58] = T),
      (r[59] = me))
    : (me = r[59]);
  let he;
  r[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (0, $.jsx)(t, {
        className: `text-xs`,
        children: (0, $.jsx)(p, {
          id: `amphora.members.invitesInputHelperText2`,
          defaultMessage: `If your family member is new to ChatGPT, they'll be asked to create an account.`,
          description: `Helper text shown under invite email input`,
        }),
      })),
      (r[60] = he))
    : (he = r[60]);
  let _e;
  r[61] !== q || r[62] !== pe || r[63] !== me
    ? ((_e = (0, $.jsxs)(ce, { children: [q, pe, me, he] })),
      (r[61] = q),
      (r[62] = pe),
      (r[63] = me),
      (r[64] = _e))
    : (_e = r[64]);
  let ve;
  r[65] !== m || r[66] !== o || r[67] !== g || r[68] !== z || r[69] !== M
    ? ((ve =
        !o &&
        !m &&
        (0, $.jsxs)(`fieldset`, {
          className: `flex flex-col gap-3`,
          disabled: z,
          children: [
            (0, $.jsx)(`legend`, {
              className: `pb-2 text-sm font-medium`,
              children: (0, $.jsx)(p, { ...at.relationshipQuestion }),
            }),
            (0, $.jsxs)(ye, {
              name: `relationship`,
              value: M ?? ``,
              onChange: (e) => ae(e || null),
              direction: `col`,
              disabled: z,
              "aria-label": g.formatMessage(at.relationshipQuestion),
              children: [
                (0, $.jsx)(ye.Item, {
                  value: `parent`,
                  children: (0, $.jsx)(p, {
                    id: `amphora.members.inviteModalRoleOwner`,
                    defaultMessage: `My parent or guardian`,
                    description: `Parent or guardian option in family invite modal`,
                  }),
                }),
                (0, $.jsx)(ye.Item, {
                  value: `teen`,
                  children: (0, $.jsx)(p, {
                    id: `amphora.members.inviteModalRoleMember`,
                    defaultMessage: `My child`,
                    description: `Child option in family invite modal`,
                  }),
                }),
              ],
            }),
          ],
        })),
      (r[65] = m),
      (r[66] = o),
      (r[67] = g),
      (r[68] = z),
      (r[69] = M),
      (r[70] = ve))
    : (ve = r[70]);
  let be;
  r[71] === M
    ? (be = r[72])
    : ((be = M && (0, $.jsx)(Xe, { role: M })), (r[71] = M), (r[72] = be));
  let Se;
  r[73] !== B || r[74] !== ue
    ? ((Se =
        ue &&
        (0, $.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children: (0, $.jsx)(p, {
            id: `amphora.members.inviteError`,
            defaultMessage: `Unable to send invite: {error}`,
            description: `Error shown when a family invitation cannot be sent; error contains the server's failure message`,
            values: { error: rt(B) },
          }),
        })),
      (r[73] = B),
      (r[74] = ue),
      (r[75] = Se))
    : (Se = r[75]);
  let Y;
  r[76] !== _e || r[77] !== ve || r[78] !== be || r[79] !== Se
    ? ((Y = (0, $.jsxs)(d, {
        className: `gap-5`,
        spacing: `large`,
        children: [_e, ve, be, Se],
      })),
      (r[76] = _e),
      (r[77] = ve),
      (r[78] = be),
      (r[79] = Se),
      (r[80] = Y))
    : (Y = r[80]);
  let Ce;
  r[81] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = (0, $.jsx)(p, {
        id: `amphora.members.cancelButton`,
        defaultMessage: `Cancel`,
        description: `Cancel button text in family invite modal`,
      })),
      (r[81] = Ce))
    : (Ce = r[81]);
  let we;
  r[82] !== H || r[83] !== z
    ? ((we = (0, $.jsx)(f, {
        color: `secondary`,
        onClick: H,
        disabled: z,
        children: Ce,
      })),
      (r[82] = H),
      (r[83] = z),
      (r[84] = we))
    : (we = r[84]);
  let X = !M || !I || N || z,
    Te;
  r[85] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, $.jsx)(p, {
        id: `amphora.members.modalInviteButton`,
        defaultMessage: `Send`,
        description: `Invite button text in family invite modal`,
      })),
      (r[85] = Te))
    : (Te = r[85]);
  let Ee;
  r[86] === X
    ? (Ee = r[87])
    : ((Ee = (0, $.jsx)(f, { type: `submit`, disabled: X, children: Te })),
      (r[86] = X),
      (r[87] = Ee));
  let De;
  r[88] !== we || r[89] !== Ee
    ? ((De = (0, $.jsx)(d, {
        spacing: `large`,
        children: (0, $.jsxs)(te, { children: [we, Ee] }),
      })),
      (r[88] = we),
      (r[89] = Ee),
      (r[90] = De))
    : (De = r[90]);
  let Oe;
  r[91] !== U || r[92] !== W || r[93] !== Y || r[94] !== De
    ? ((Oe = (0, $.jsxs)(ee, {
        as: `form`,
        noValidate: !0,
        onSubmit: U,
        children: [W, Y, De],
      })),
      (r[91] = U),
      (r[92] = W),
      (r[93] = Y),
      (r[94] = De),
      (r[95] = Oe))
    : (Oe = r[95]);
  let ke;
  return (
    r[96] !== de || r[97] !== Oe
      ? ((ke = (0, $.jsx)(ne, {
          open: !0,
          size: `compact`,
          showDialogClose: !0,
          onOpenChange: de,
          children: Oe,
        })),
        (r[96] = de),
        (r[97] = Oe),
        (r[98] = ke))
      : (ke = r[98]),
    ke
  );
}
function Xe(e) {
  let t = (0, it.c)(2),
    { role: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(`p`, {
          className: `text-xs text-secondary select-none`,
          children:
            n === `teen`
              ? (0, $.jsx)(p, {
                  id: `settings.chatGpt.parentalControls.inviteChildPrivacyLink`,
                  defaultMessage: `If your child accepts, you'll be able to manage some of their settings, set time limits, and add safeguards that work for your family. You won't have access to details about your teen's conversations with ChatGPT, except in certain rare safety circumstances. You can unlink accounts anytime. <link>Learn more</link>`,
                  description: `Privacy and control explanation when inviting a child to parental controls`,
                  values: { link: Qe },
                })
              : (0, $.jsx)(p, {
                  id: `settings.chatGpt.parentalControls.inviteParentPrivacyLink`,
                  defaultMessage: `Your parent or guardian will be able to adjust certain features, set time limits, and add safeguards to help guide your experience. We won't share details of your conversations with ChatGPT, except in certain rare safety circumstances. You can unlink accounts anytime. <link>Learn more</link>`,
                  description: `Privacy and control explanation when inviting a parent to parental controls`,
                  values: { link: Ze },
                }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Ze(e) {
  return (0, $.jsx)(V, {
    appearance: `secondary`,
    href: `https://help.openai.com/en/articles/12315553-parental-controls-faq`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
function Qe(e) {
  return (0, $.jsx)(V, {
    appearance: `secondary`,
    href: `https://help.openai.com/en/articles/12315553-parental-controls-faq`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
function $e(e) {
  let r = (0, it.c)(67),
    { account: i, amphoraId: a, member: o, onBack: l } = e,
    u = oe(s),
    [m, h] = (0, Q.useState)(null),
    g = re(),
    v = (0, Q.useRef)(null),
    y,
    b;
  (r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = () => () => {
        v.current?.abort();
      }),
      (b = []),
      (r[0] = y),
      (r[1] = b))
    : ((y = r[0]), (b = r[1])),
    (0, Q.useEffect)(y, b));
  let x = o.email || o.account_identifier,
    S;
  r[2] !== i.accountId || r[3] !== i.userId
    ? ((S = [`chatgpt-parental-controls`, i.userId, i.accountId]),
      (r[2] = i.accountId),
      (r[3] = i.userId),
      (r[4] = S))
    : (S = r[4]);
  let C = S,
    w;
  r[5] !== i ||
  r[6] !== a ||
  r[7] !== g ||
  r[8] !== C ||
  r[9] !== x ||
  r[10] !== o.email ||
  r[11] !== u
    ? ((w = async (e) => {
        if (!x) throw Error(`Missing invitation identifier`);
        if (v.current || !J(u, i))
          throw Error(`Family account changed before updating invitation`);
        let t = new AbortController();
        v.current = t;
        let r = u.watch((e) => {
            J(e, i) || t.abort();
          }),
          s = { "ChatGPT-Account-ID": i.accountId },
          c = { path: { amphora_id: encodeURIComponent(a) } },
          l = !1;
        return g
          .cancelQueries({ queryKey: C })
          .then(() => {
            if (t.signal.aborted)
              throw new DOMException(`Account changed`, `AbortError`);
            return e === `resend`
              ? n.safePost(`/amphora/{amphora_id}/members/resend`, {
                  additionalHeaders: s,
                  parameters: c,
                  requestBody: { account_identifier: x },
                  signal: t.signal,
                })
              : n.safePost(`/amphora/{amphora_id}/remove`, {
                  additionalHeaders: s,
                  parameters: c,
                  requestBody: o.email
                    ? { email: o.email }
                    : { account_identifier: x },
                  signal: t.signal,
                });
          })
          .then(() => {
            if (t.signal.aborted || !J(u, i))
              throw new DOMException(`Account changed`, `AbortError`);
            l = !0;
          })
          .finally(() => {
            (r(),
              v.current === t && (v.current = null),
              g.invalidateQueries({
                queryKey: C,
                refetchType: !l && J(u, i) ? `active` : `none`,
              }));
          });
      }),
      (r[5] = i),
      (r[6] = a),
      (r[7] = g),
      (r[8] = C),
      (r[9] = x),
      (r[10] = o.email),
      (r[11] = u),
      (r[12] = w))
    : (w = r[12]);
  let T;
  r[13] !== i || r[14] !== g || r[15] !== C || r[16] !== l || r[17] !== u
    ? ((T = (e, t) => {
        J(u, i) &&
          (t === `resend`
            ? h(`sent`)
            : (l(), g.invalidateQueries({ queryKey: C })));
      }),
      (r[13] = i),
      (r[14] = g),
      (r[15] = C),
      (r[16] = l),
      (r[17] = u),
      (r[18] = T))
    : (T = r[18]);
  let E;
  r[19] !== w || r[20] !== T
    ? ((E = { mutationFn: w, onSuccess: T }),
      (r[19] = w),
      (r[20] = T),
      (r[21] = E))
    : (E = r[21]);
  let { mutate: D, isPending: O, isError: k, error: A, variables: j } = _(E),
    M;
  r[22] !== g || r[23] !== C
    ? ((M = () => {
        (h(null), g.invalidateQueries({ queryKey: C }));
      }),
      (r[22] = g),
      (r[23] = C),
      (r[24] = M))
    : (M = r[24]);
  let ae = M,
    N;
  r[25] === l
    ? (N = r[26])
    : ((N = (0, $.jsx)(Pe, { onClick: l })), (r[25] = l), (r[26] = N));
  let P;
  r[27] === o
    ? (P = r[28])
    : ((P = (0, $.jsx)(Ie, { member: o })), (r[27] = o), (r[28] = P));
  let F = O || !x,
    I,
    se;
  r[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = () => h(`resend`)),
      (se = (0, $.jsx)(p, {
        id: `amphora.invited.resend`,
        defaultMessage: `Resend invitation`,
        description: `Resend invitation button`,
      })),
      (r[29] = I),
      (r[30] = se))
    : ((I = r[29]), (se = r[30]));
  let ce;
  r[31] === F
    ? (ce = r[32])
    : ((ce = (0, $.jsx)(f, {
        color: `secondary`,
        disabled: F,
        onClick: I,
        children: se,
      })),
      (r[31] = F),
      (r[32] = ce));
  let le = O || !x,
    L;
  r[33] === D
    ? (L = r[34])
    : ((L = () => D(`cancel`)), (r[33] = D), (r[34] = L));
  let R;
  r[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, $.jsx)(p, {
        id: `amphora.invited.cancel`,
        defaultMessage: `Cancel invitation`,
        description: `Cancel invitation button`,
      })),
      (r[35] = R))
    : (R = r[35]);
  let z;
  r[36] !== le || r[37] !== L
    ? ((z = (0, $.jsx)(f, {
        color: `danger`,
        disabled: le,
        onClick: L,
        children: R,
      })),
      (r[36] = le),
      (r[37] = L),
      (r[38] = z))
    : (z = r[38]);
  let ue;
  r[39] !== ce || r[40] !== z
    ? ((ue = (0, $.jsxs)(`div`, {
        className: `flex flex-wrap gap-3`,
        children: [ce, z],
      })),
      (r[39] = ce),
      (r[40] = z),
      (r[41] = ue))
    : (ue = r[41]);
  let B;
  r[42] !== A || r[43] !== k || r[44] !== j
    ? ((B =
        k &&
        (0, $.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children:
            j === `resend`
              ? (0, $.jsx)(p, {
                  id: `amphora.invited.resend.error`,
                  defaultMessage: `Unable to resend invite: {error}`,
                  description: `Error when resending a family invitation; error contains the failure message`,
                  values: { error: rt(A) },
                })
              : (0, $.jsx)(p, {
                  id: `amphora.invited.cancel.error`,
                  defaultMessage: `Unable to cancel invite: {error}`,
                  description: `Error when canceling a family invitation; error contains the failure message`,
                  values: { error: rt(A) },
                }),
        })),
      (r[42] = A),
      (r[43] = k),
      (r[44] = j),
      (r[45] = B))
    : (B = r[45]);
  let V;
  r[46] === o.role
    ? (V = r[47])
    : ((V =
        o.role === `owner`
          ? (0, $.jsx)(`p`, {
              className: `text-sm text-secondary`,
              children: (0, $.jsx)(p, {
                id: `amphora.invited.childLinkParentInviteDescription`,
                defaultMessage: `You can link to one parent at a time`,
                description: `Helper text shown in the page to manage a parent invitation.`,
              }),
            })
          : (0, $.jsx)(Fe, {})),
      (r[46] = o.role),
      (r[47] = V));
  let H;
  r[48] !== m ||
  r[49] !== A ||
  r[50] !== x ||
  r[51] !== k ||
  r[52] !== O ||
  r[53] !== D
    ? ((H =
        m === `resend` &&
        (0, $.jsxs)(Be, {
          title: (0, $.jsx)(p, {
            id: `amphora.invited.resend.confirmTitle`,
            defaultMessage: `Resend invitation`,
            description: `Title for resend confirmation modal`,
          }),
          onClose: () => h(null),
          onSubmit: () => D(`resend`),
          pending: O,
          confirmLabel: (0, $.jsx)(p, {
            id: `amphora.invited.resend.send`,
            defaultMessage: `Send`,
            description: `Send button in resend confirmation modal`,
          }),
          children: [
            (0, $.jsx)(t, {
              children: (0, $.jsx)(p, {
                id: `amphora.invited.resend.confirmDesc`,
                defaultMessage: `We’ll send another invite to your family member. If they’re new to ChatGPT, they’ll be asked to create an account.`,
                description: `Body text for resend confirmation modal`,
              }),
            }),
            (0, $.jsx)(fe, {
              name: `identifier`,
              "aria-label": x ?? ``,
              value: x ?? ``,
              disabled: !0,
            }),
            k &&
              (0, $.jsx)(`p`, {
                role: `alert`,
                className: `text-sm text-danger`,
                children: (0, $.jsx)(p, {
                  id: `amphora.invited.resend.error`,
                  defaultMessage: `Unable to resend invite: {error}`,
                  description: `Error when resending a family invitation; error contains the failure message`,
                  values: { error: rt(A) },
                }),
              }),
          ],
        })),
      (r[48] = m),
      (r[49] = A),
      (r[50] = x),
      (r[51] = k),
      (r[52] = O),
      (r[53] = D),
      (r[54] = H))
    : (H = r[54]);
  let U;
  r[55] !== m || r[56] !== ae || r[57] !== x
    ? ((U =
        m === `sent` &&
        (0, $.jsx)(ne, {
          open: !0,
          size: `compact`,
          showDialogClose: !0,
          onOpenChange: ae,
          children: (0, $.jsxs)(ee, {
            children: [
              (0, $.jsx)(c, {
                title: (0, $.jsx)(ie, {
                  children: (0, $.jsx)(p, {
                    id: `amphora.invited.resend.sentTitle`,
                    defaultMessage: `Sent!`,
                    description: `Title for resend success modal`,
                  }),
                }),
              }),
              (0, $.jsx)(d, {
                className: `flex flex-col gap-3`,
                children: (0, $.jsx)(t, {
                  children: (0, $.jsx)(p, {
                    id: `amphora.invited.resend.sentDesc`,
                    defaultMessage: `We sent {identifier} a new invite. If they’re new to ChatGPT, they’ll be asked to create a new account.`,
                    description: `Body text for resend success modal`,
                    values: { identifier: x },
                  }),
                }),
              }),
              (0, $.jsx)(te, {
                children: (0, $.jsx)(f, {
                  onClick: ae,
                  children: (0, $.jsx)(p, {
                    id: `amphora.invited.done`,
                    defaultMessage: `Done`,
                    description: `Done button label`,
                  }),
                }),
              }),
            ],
          }),
        })),
      (r[55] = m),
      (r[56] = ae),
      (r[57] = x),
      (r[58] = U))
    : (U = r[58]);
  let W;
  return (
    r[59] !== ue ||
    r[60] !== B ||
    r[61] !== V ||
    r[62] !== H ||
    r[63] !== U ||
    r[64] !== N ||
    r[65] !== P
      ? ((W = (0, $.jsxs)(de, { backSlot: N, children: [P, ue, B, V, H, U] })),
        (r[59] = ue),
        (r[60] = B),
        (r[61] = V),
        (r[62] = H),
        (r[63] = U),
        (r[64] = N),
        (r[65] = P),
        (r[66] = W))
      : (W = r[66]),
    W
  );
}
function et(e) {
  let r = (0, it.c)(148),
    { account: i, invitation: a, decision: o, onDecision: l, onClose: u } = e,
    m = oe(s),
    h = re(),
    g = ae(),
    _ = a.payload,
    v = (0, Q.useRef)(null),
    y = (0, Q.useRef)(null),
    b = (0, Q.useRef)(o),
    [x, C] = (0, Q.useState)(!1),
    [w, T] = (0, Q.useState)(o == null ? null : `dismiss`),
    E,
    D;
  (r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = () => () => {
        (v.current?.abort(), y.current?.(), (y.current = null));
      }),
      (D = []),
      (r[0] = E),
      (r[1] = D))
    : ((E = r[0]), (D = r[1])),
    (0, Q.useEffect)(E, D));
  let O;
  r[2] !== i.accountId || r[3] !== i.userId
    ? ((O = [`chatgpt-parental-controls`, i.userId, i.accountId]),
      (r[2] = i.accountId),
      (r[3] = i.userId),
      (r[4] = O))
    : (O = r[4]);
  let k = O,
    A;
  r[5] !== i.accountId || r[6] !== i.userId
    ? ((A = [`chatgpt-family-notifications`, i.userId, i.accountId]),
      (r[5] = i.accountId),
      (r[6] = i.userId),
      (r[7] = A))
    : (A = r[7]);
  let j = A,
    M;
  r[8] !== h || r[9] !== a.id || r[10] !== j
    ? ((M = () => {
        h.setQueriesData(
          { queryKey: j },
          (e) =>
            e && {
              ...e,
              items: e.items.map((e) =>
                e.id === a.id
                  ? { ...e, reacted_to_at: new Date().toISOString() }
                  : e,
              ),
            },
        );
      }),
      (r[8] = h),
      (r[9] = a.id),
      (r[10] = j),
      (r[11] = M))
    : (M = r[11]);
  let I = M,
    ce;
  r[12] !== i ||
  r[13] !== h ||
  r[14] !== k ||
  r[15] !== j ||
  r[16] !== u ||
  r[17] !== m
    ? ((ce = () => {
        (u(),
          J(m, i) &&
            (h.invalidateQueries({ queryKey: k }),
            h.invalidateQueries({ queryKey: j }),
            m.query.snapshot(se).invalidate()));
      }),
      (r[12] = i),
      (r[13] = h),
      (r[14] = k),
      (r[15] = j),
      (r[16] = u),
      (r[17] = m),
      (r[18] = ce))
    : (ce = r[18]);
  let le = ce,
    L;
  r[19] !== i ||
  r[20] !== h ||
  r[21] !== k ||
  r[22] !== le ||
  r[23] !== a.id ||
  r[24] !== I ||
  r[25] !== g ||
  r[26] !== j ||
  r[27] !== l ||
  r[28] !== _ ||
  r[29] !== m
    ? ((L = (e) => {
        if (
          v.current != null ||
          !J(m, i) ||
          !_ ||
          !(`family_group_id` in _) ||
          !_.family_group_id
        )
          return;
        let t = new AbortController();
        ((v.current = t), C(!0), T(null));
        let r = m.watch((e) => {
          J(e, i) || t.abort();
        });
        y.current = r;
        let o = () => {
            if (t.signal.aborted || !J(m, i))
              throw new DOMException(`Account changed`, `AbortError`);
          },
          s = m.query.snapshot(se),
          c = async () => {
            (await Promise.allSettled([
              h.cancelQueries({ queryKey: k }),
              !t.signal.aborted && J(m, i) ? s.cancel() : Promise.resolve(),
            ]),
              h.invalidateQueries({ queryKey: k, refetchType: `none` }),
              h.invalidateQueries({
                queryKey: s.queryKey,
                exact: !0,
                refetchType: `none`,
              }));
          };
        (e != null && b.current == null
          ? n
              .safePost(`/amphora/{amphora_id}/invite`, {
                additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
                expectedErrorStatuses: [404],
                parameters: { path: { amphora_id: _.family_group_id } },
                requestBody: { choice: e },
                signal: t.signal,
              })
              .then(async () => {
                (o(), (b.current = e), l(e), await c());
              })
              .catch((e) => {
                throw (
                  e instanceof P &&
                    e.status === 404 &&
                    !t.signal.aborted &&
                    J(m, i) &&
                    ((b.current = `unavailable`), l(`unavailable`)),
                  e
                );
              })
          : Promise.resolve()
        )
          .then(async () => {
            if (
              (o(),
              await n.safePost(
                `/amphora/notifications/{notification_id}/reacted`,
                {
                  additionalHeaders: { "ChatGPT-Account-ID": i.accountId },
                  parameters: { path: { notification_id: a.id } },
                  signal: t.signal,
                },
              ),
              o(),
              await h.cancelQueries({ queryKey: j }),
              o(),
              b.current === `accept`)
            ) {
              let e,
                t = m.get(S).info(
                  (0, $.jsx)(p, {
                    id: `amphora.familyInvite.acceptedBanner.title`,
                    defaultMessage: `Request accepted`,
                    description: `Title for the accepted family invite banner`,
                  }),
                  {
                    duration: 1 / 0,
                    onRemove: () => e?.(),
                    hasCloseButton: !0,
                    description:
                      _.role === `owner`
                        ? (0, $.jsx)(p, {
                            id: `amphora.familyInvite.acceptedBanner.description.owner`,
                            defaultMessage: `You can now manage parental controls for {inviterName}`,
                            description: `Accepted banner description when viewer is the parent`,
                            values: {
                              inviterName:
                                _.inviter_name || _.inviter_identifier,
                            },
                          })
                        : (0, $.jsx)(p, {
                            id: `amphora.familyInvite.acceptedBanner.description.member`,
                            defaultMessage: `{inviterName} can now manage your parental controls`,
                            description: `Accepted banner description when viewer is the teen; inviterName is the parent who sent the invitation`,
                            values: {
                              inviterName:
                                _.inviter_name || _.inviter_identifier,
                            },
                          }),
                    primaryAction: {
                      label: (0, $.jsx)(p, {
                        id: `amphora.familyInvite.acceptedBanner.cta`,
                        defaultMessage: `View settings`,
                        description: `Opens parental controls after accepting a family invitation`,
                      }),
                      onClick: () => {
                        (J(m, i) && g(`/settings/parental-controls`),
                          t.close());
                      },
                    },
                  },
                );
              e = m.watch((e) => {
                (e.get(F) !== i.userId || e.get(N) !== i.accountId) &&
                  t.close();
              });
            }
            (I(), le());
          })
          .catch(() => {
            !t.signal.aborted &&
              J(m, i) &&
              (b.current === `unavailable`
                ? T(null)
                : T(b.current != null || e == null ? `dismiss` : `response`),
              e != null && b.current == null && c());
          })
          .finally(() => {
            (y.current === r && ((y.current = null), r()),
              v.current === t && (v.current = null),
              !t.signal.aborted && J(m, i) && C(!1));
          });
      }),
      (r[19] = i),
      (r[20] = h),
      (r[21] = k),
      (r[22] = le),
      (r[23] = a.id),
      (r[24] = I),
      (r[25] = g),
      (r[26] = j),
      (r[27] = l),
      (r[28] = _),
      (r[29] = m),
      (r[30] = L))
    : (L = r[30]);
  let R = L,
    z;
  r[31] !== x || r[32] !== u
    ? ((z = () => {
        x || u();
      }),
      (r[31] = x),
      (r[32] = u),
      (r[33] = z))
    : (z = r[33]);
  let B = z;
  if (!_ || !(`family_group_id` in _) || !_.family_group_id) return null;
  if (o === `reject` || o === `unavailable`) {
    let e;
    r[34] === B
      ? (e = r[35])
      : ((e = (e) => {
          e || B();
        }),
        (r[34] = B),
        (r[35] = e));
    let t;
    r[36] === R
      ? (t = r[37])
      : ((t = (e) => {
          (e.preventDefault(), R());
        }),
        (r[36] = R),
        (r[37] = t));
    let n;
    r[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(c, {
          title: (0, $.jsx)(ie, {
            children: (0, $.jsx)(p, {
              id: `settings.chatGpt.familyInvitation.dismissTitle`,
              defaultMessage: `Invitation update`,
              description: `Title when a confirmed or unavailable family invitation still needs notification acknowledgement`,
            }),
          }),
        })),
        (r[38] = n))
      : (n = r[38]);
    let i;
    r[39] !== o || r[40] !== w
      ? ((i =
          (o === `unavailable` || w === `dismiss`) &&
          (0, $.jsx)(d, {
            children: (0, $.jsx)(`p`, {
              role: `alert`,
              className: `text-sm text-danger`,
              children:
                o === `unavailable`
                  ? (0, $.jsx)(p, {
                      id: `settings.chatGpt.familyInvitation.unavailable`,
                      defaultMessage: `This invitation is no longer available`,
                      description: `Family invitation that the server reports missing or already consumed`,
                    })
                  : (0, $.jsx)(p, {
                      id: `settings.chatGpt.familyInvitation.dismissError`,
                      defaultMessage: `Invitation declined. The notification couldn’t be dismissed. Retry, or close and return later.`,
                      description: `A confirmed decline whose notification acknowledgement has not succeeded`,
                    }),
            }),
          })),
        (r[39] = o),
        (r[40] = w),
        (r[41] = i))
      : (i = r[41]);
    let a;
    r[42] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, $.jsx)(p, {
          id: `settings.chatGpt.familyInvitation.returnLater`,
          defaultMessage: `Return later`,
          description: `Leave the family invitation acknowledgement retry for later`,
        })),
        (r[42] = a))
      : (a = r[42]);
    let s;
    r[43] !== x || r[44] !== B
      ? ((s = (0, $.jsx)(f, {
          type: `button`,
          color: `secondary`,
          disabled: x,
          onClick: B,
          children: a,
        })),
        (r[43] = x),
        (r[44] = B),
        (r[45] = s))
      : (s = r[45]);
    let l;
    r[46] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, $.jsx)(p, {
          id: `settings.chatGpt.familyInvitation.retryDismiss`,
          defaultMessage: `Retry`,
          description: `Retry acknowledging a previously confirmed family invitation response`,
        })),
        (r[46] = l))
      : (l = r[46]);
    let u;
    r[47] === x
      ? (u = r[48])
      : ((u = (0, $.jsx)(f, { type: `submit`, loading: x, children: l })),
        (r[47] = x),
        (r[48] = u));
    let m;
    r[49] !== s || r[50] !== u
      ? ((m = (0, $.jsxs)(te, { children: [s, u] })),
        (r[49] = s),
        (r[50] = u),
        (r[51] = m))
      : (m = r[51]);
    let h;
    r[52] !== t || r[53] !== i || r[54] !== m
      ? ((h = (0, $.jsxs)(ee, {
          as: `form`,
          onSubmit: t,
          children: [n, i, m],
        })),
        (r[52] = t),
        (r[53] = i),
        (r[54] = m),
        (r[55] = h))
      : (h = r[55]);
    let g;
    return (
      r[56] !== h || r[57] !== e
        ? ((g = (0, $.jsx)(ne, {
            open: !0,
            size: `compact`,
            showDialogClose: !0,
            onOpenChange: e,
            children: h,
          })),
          (r[56] = h),
          (r[57] = e),
          (r[58] = g))
        : (g = r[58]),
      g
    );
  }
  if (o === `accept`) {
    let e;
    r[59] === B
      ? (e = r[60])
      : ((e = (e) => {
          e || B();
        }),
        (r[59] = B),
        (r[60] = e));
    let n;
    r[61] === R
      ? (n = r[62])
      : ((n = (e) => {
          (e.preventDefault(), R());
        }),
        (r[61] = R),
        (r[62] = n));
    let i;
    r[63] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(c, {
          title: (0, $.jsx)(ie, {
            children: (0, $.jsx)(p, {
              id: `amphora.familyInvite.acceptedBanner.title`,
              defaultMessage: `Request accepted`,
              description: `Title for the accepted family invite banner`,
            }),
          }),
        })),
        (r[63] = i))
      : (i = r[63]);
    let a;
    r[64] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, $.jsx)(t, {
          children: (0, $.jsx)(p, {
            id: `amphora.familyInvite.acceptedBanner.description.default`,
            defaultMessage: `Parental controls are now linked`,
            description: `Fallback accepted banner description`,
          }),
        })),
        (r[64] = a))
      : (a = r[64]);
    let o;
    r[65] === w
      ? (o = r[66])
      : ((o =
          w === `dismiss` &&
          (0, $.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-danger`,
            children: (0, $.jsx)(p, {
              id: `settings.chatGpt.familyInvitation.acceptedDismissError`,
              defaultMessage: `Invitation accepted. The notification couldn’t be dismissed. Retry, or close and return later.`,
              description: `A confirmed acceptance whose notification acknowledgement has not succeeded`,
            }),
          })),
        (r[65] = w),
        (r[66] = o));
    let s;
    r[67] === o
      ? (s = r[68])
      : ((s = (0, $.jsxs)(d, {
          className: `flex flex-col gap-3`,
          children: [a, o],
        })),
        (r[67] = o),
        (r[68] = s));
    let l;
    r[69] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, $.jsx)(p, {
          id: `settings.chatGpt.familyInvitation.returnAcceptedLater`,
          defaultMessage: `Return later`,
          description: `Leave a confirmed invitation acceptance with an acknowledgement retry available`,
        })),
        (r[69] = l))
      : (l = r[69]);
    let u;
    r[70] !== x || r[71] !== B
      ? ((u = (0, $.jsx)(f, {
          type: `button`,
          color: `secondary`,
          disabled: x,
          onClick: B,
          children: l,
        })),
        (r[70] = x),
        (r[71] = B),
        (r[72] = u))
      : (u = r[72]);
    let m;
    r[73] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, $.jsx)(p, {
          id: `settings.chatGpt.familyInvitation.retryAcceptedDismiss`,
          defaultMessage: `Retry`,
          description: `Retry acknowledging a confirmed invitation acceptance`,
        })),
        (r[73] = m))
      : (m = r[73]);
    let h;
    r[74] === x
      ? (h = r[75])
      : ((h = (0, $.jsx)(f, { type: `submit`, loading: x, children: m })),
        (r[74] = x),
        (r[75] = h));
    let g;
    r[76] !== u || r[77] !== h
      ? ((g = (0, $.jsx)(te, {
          children: (0, $.jsxs)($.Fragment, { children: [u, h] }),
        })),
        (r[76] = u),
        (r[77] = h),
        (r[78] = g))
      : (g = r[78]);
    let _;
    r[79] !== n || r[80] !== s || r[81] !== g
      ? ((_ = (0, $.jsxs)(ee, {
          as: `form`,
          onSubmit: n,
          children: [i, s, g],
        })),
        (r[79] = n),
        (r[80] = s),
        (r[81] = g),
        (r[82] = _))
      : (_ = r[82]);
    let v;
    return (
      r[83] !== _ || r[84] !== e
        ? ((v = (0, $.jsx)(ne, {
            open: !0,
            size: `compact`,
            showDialogClose: !0,
            onOpenChange: e,
            children: _,
          })),
          (r[83] = _),
          (r[84] = e),
          (r[85] = v))
        : (v = r[85]),
      v
    );
  }
  let V;
  r[86] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = { "aria-describedby": void 0 }), (r[86] = V))
    : (V = r[86]);
  let H;
  r[87] !== x || r[88] !== w || r[89] !== B || r[90] !== R
    ? ((H = (e) => {
        !e && !x && (w === `dismiss` ? B() : R());
      }),
      (r[87] = x),
      (r[88] = w),
      (r[89] = B),
      (r[90] = R),
      (r[91] = H))
    : (H = r[91]);
  let de;
  r[92] !== x || r[93] !== R
    ? ((de = (e) => {
        (e.preventDefault(), x || R(`accept`));
      }),
      (r[92] = x),
      (r[93] = R),
      (r[94] = de))
    : (de = r[94]);
  let U;
  r[95] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, $.jsx)(`img`, {
        src: Ce,
        alt: ``,
        className: `absolute size-full object-cover`,
      })),
      (r[95] = U))
    : (U = r[95]);
  let fe;
  r[96] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, $.jsx)(`div`, {
        className: `flex size-20 translate-x-1 rotate-[-10deg] items-center justify-center rounded-[20px] bg-surface shadow-lg rtl:-translate-x-1 rtl:rotate-[10deg]`,
        children: (0, $.jsx)(ue, { className: `text-tertiary` }),
      })),
      (r[96] = fe))
    : (fe = r[96]);
  let W;
  r[97] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsxs)(`div`, {
        className: `relative grid h-[214px] shrink-0 place-items-center max-md:h-[136px]`,
        "aria-hidden": `true`,
        children: [
          U,
          (0, $.jsxs)(`div`, {
            className: `relative flex items-center`,
            "data-theme": `light`,
            children: [
              fe,
              (0, $.jsx)(`div`, {
                className: `flex size-20 -translate-x-1 rotate-[10deg] items-center justify-center rounded-[20px] bg-surface shadow-lg rtl:translate-x-1 rtl:rotate-[-10deg]`,
                children: (0, $.jsx)(Ge, { className: `size-10 text-default` }),
              }),
            ],
          }),
        ],
      })),
      (r[97] = W))
    : (W = r[97]);
  let G;
  r[98] !== _.inviter_identifier ||
  r[99] !== _.inviter_name ||
  r[100] !== _.role
    ? ((G = (0, $.jsx)(c, {
        titleSize: `lg`,
        title: (0, $.jsx)(ie, {
          children:
            _.role === `owner`
              ? (0, $.jsx)(p, {
                  id: `amphora.familyInvite.parentRoleTitle`,
                  defaultMessage: `Are you {inviterName}'s parent or guardian?`,
                  description: `Title shown to the invited parent; inviterName is the teen who sent the invite`,
                  values: {
                    inviterName: _.inviter_name || _.inviter_identifier,
                  },
                })
              : (0, $.jsx)(p, {
                  id: `amphora.familyInvite.infoModal.title.member`,
                  defaultMessage: `Add {inviterName} as your parent or guardian?`,
                  description: `Title shown to an invited teen; inviterName is the parent who sent the invite`,
                  values: {
                    inviterName: _.inviter_name || _.inviter_identifier,
                  },
                }),
        }),
      })),
      (r[98] = _.inviter_identifier),
      (r[99] = _.inviter_name),
      (r[100] = _.role),
      (r[101] = G))
    : (G = r[101]);
  let K;
  r[102] === _.inviter_identifier
    ? (K = r[103])
    : ((K = (0, $.jsx)(`p`, {
        className: `text-default select-text`,
        children: _.inviter_identifier,
      })),
      (r[102] = _.inviter_identifier),
      (r[103] = K));
  let q;
  r[104] !== _.inviter_identifier ||
  r[105] !== _.inviter_name ||
  r[106] !== _.role
    ? ((q = (0, $.jsx)(`p`, {
        children:
          _.role === `owner`
            ? (0, $.jsx)(p, {
                id: `amphora.familyInvite.messagesForParents.description`,
                defaultMessage: `If you accept, you’ll be able to manage some of your teen’s settings, set time limits, and add safeguards that work for your family`,
                description: `Explains parental controls to a parent accepting an invitation`,
              })
            : (0, $.jsx)(p, {
                id: `amphora.familyInvite.messagesForTeens.description`,
                defaultMessage: `If you accept, {inviterName} will be able to manage some of your settings, set time limits, and add safeguards that work for your family`,
                description: `Explains parental controls to a teen accepting an invitation`,
                values: { inviterName: _.inviter_name || _.inviter_identifier },
              }),
      })),
      (r[104] = _.inviter_identifier),
      (r[105] = _.inviter_name),
      (r[106] = _.role),
      (r[107] = q))
    : (q = r[107]);
  let pe;
  r[108] === _.role
    ? (pe = r[109])
    : ((pe = (0, $.jsx)(`p`, {
        children:
          _.role === `owner`
            ? (0, $.jsx)(p, {
                id: `amphora.familyInvite.messagesForParents.learnMore`,
                defaultMessage: `You won’t have access to details about your teen’s conversations with ChatGPT, except in certain rare safety circumstances. You can unlink accounts anytime. <link>Learn more</link>`,
                description: `Explains conversation privacy and account unlinking to an invited parent, with a link to the parental controls FAQ`,
                values: { link: nt },
              })
            : (0, $.jsx)(p, {
                id: `amphora.familyInvite.messagesForTeens.learnMore`,
                defaultMessage: `We won’t share details of your conversations with ChatGPT, except in certain rare safety circumstances. You can unlink accounts anytime. <link>Learn more</link>`,
                description: `Explains conversation privacy and account unlinking to an invited teen, with a link to the parental controls FAQ`,
                values: { link: tt },
              }),
      })),
      (r[108] = _.role),
      (r[109] = pe));
  let me;
  r[110] === w
    ? (me = r[111])
    : ((me = w === `response` && (0, $.jsx)(Re, {})),
      (r[110] = w),
      (r[111] = me));
  let he;
  r[112] === w
    ? (he = r[113])
    : ((he =
        w === `dismiss` &&
        (0, $.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children: (0, $.jsx)(p, {
            id: `settings.chatGpt.familyInvitation.undecidedDismissError`,
            defaultMessage: `The notification couldn’t be dismissed. Retry, or close and return later.`,
            description: `Acknowledgement of an invitation without a membership decision failed`,
          }),
        })),
      (r[112] = w),
      (r[113] = he));
  let ge;
  r[114] !== K ||
  r[115] !== q ||
  r[116] !== pe ||
  r[117] !== me ||
  r[118] !== he
    ? ((ge = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-6 text-base text-secondary`,
        children: [K, q, pe, me, he],
      })),
      (r[114] = K),
      (r[115] = q),
      (r[116] = pe),
      (r[117] = me),
      (r[118] = he),
      (r[119] = ge))
    : (ge = r[119]);
  let _e;
  r[120] !== G || r[121] !== ge
    ? ((_e = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-6 px-8 pt-8 pb-0`,
        children: [G, ge],
      })),
      (r[120] = G),
      (r[121] = ge),
      (r[122] = _e))
    : (_e = r[122]);
  let ve;
  r[123] !== x || r[124] !== w || r[125] !== B || r[126] !== R
    ? ((ve =
        w === `dismiss` &&
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(f, {
              type: `button`,
              color: `secondary`,
              disabled: x,
              onClick: B,
              children: (0, $.jsx)(p, {
                id: `settings.chatGpt.familyInvitation.returnUndecidedLater`,
                defaultMessage: `Return later`,
                description: `Leave an unacknowledged family invitation available for later`,
              }),
            }),
            (0, $.jsx)(f, {
              color: `secondary`,
              type: `button`,
              disabled: x,
              onClick: () => R(),
              children: (0, $.jsx)(p, {
                id: `settings.chatGpt.familyInvitation.retryUndecidedDismiss`,
                defaultMessage: `Retry`,
                description: `Retry acknowledging a family invitation without a membership decision`,
              }),
            }),
          ],
        })),
      (r[123] = x),
      (r[124] = w),
      (r[125] = B),
      (r[126] = R),
      (r[127] = ve))
    : (ve = r[127]);
  let ye;
  r[128] === R
    ? (ye = r[129])
    : ((ye = () => R(`reject`)), (r[128] = R), (r[129] = ye));
  let be;
  r[130] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, $.jsx)(p, {
        id: `settings.chatGpt.parentalControls.decline`,
        defaultMessage: `Decline`,
        description: `Declines an incoming parental-controls invitation`,
      })),
      (r[130] = be))
    : (be = r[130]);
  let xe;
  r[131] !== x || r[132] !== ye
    ? ((xe = (0, $.jsx)(f, {
        color: `secondary`,
        type: `button`,
        disabled: x,
        onClick: ye,
        children: be,
      })),
      (r[131] = x),
      (r[132] = ye),
      (r[133] = xe))
    : (xe = r[133]);
  let Se;
  r[134] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, $.jsx)(p, {
        id: `settings.chatGpt.parentalControls.accept`,
        defaultMessage: `Accept`,
        description: `Accepts an incoming parental-controls invitation`,
      })),
      (r[134] = Se))
    : (Se = r[134]);
  let Y;
  r[135] === x
    ? (Y = r[136])
    : ((Y = (0, $.jsx)(f, { type: `submit`, disabled: x, children: Se })),
      (r[135] = x),
      (r[136] = Y));
  let we;
  r[137] !== ve || r[138] !== xe || r[139] !== Y
    ? ((we = (0, $.jsx)(`div`, {
        className: `px-8 pt-4 pb-8`,
        children: (0, $.jsxs)(te, { children: [ve, xe, Y] }),
      })),
      (r[137] = ve),
      (r[138] = xe),
      (r[139] = Y),
      (r[140] = we))
    : (we = r[140]);
  let X;
  r[141] !== de || r[142] !== _e || r[143] !== we
    ? ((X = (0, $.jsxs)(ee, {
        as: `form`,
        variant: `chatgpt`,
        onSubmit: de,
        children: [W, _e, we],
      })),
      (r[141] = de),
      (r[142] = _e),
      (r[143] = we),
      (r[144] = X))
    : (X = r[144]);
  let Te;
  return (
    r[145] !== H || r[146] !== X
      ? ((Te = (0, $.jsx)(ne, {
          open: !0,
          size: `beacon`,
          radius: `compact`,
          overlayClassName: `bg-text/5 backdrop-blur-sm`,
          contentProps: V,
          showDialogClose: !0,
          onOpenChange: H,
          children: X,
        })),
        (r[145] = H),
        (r[146] = X),
        (r[147] = Te))
      : (Te = r[147]),
    Te
  );
}
function tt(e) {
  return (0, $.jsx)(V, {
    appearance: `secondary`,
    href: `https://help.openai.com/en/articles/12315553-parental-controls-faq`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
function nt(e) {
  return (0, $.jsx)(V, {
    appearance: `secondary`,
    href: `https://help.openai.com/en/articles/12315553-parental-controls-faq`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
function rt(e) {
  return e instanceof P && e.diagnosticError instanceof le
    ? e.diagnosticError.message
    : e.message;
}
var it, Q, $, at;
function ot() {
  return (ot = e(() => {
    ((it = L()),
      be(),
      w(),
      M(),
      Ne(),
      j(),
      (Q = O()),
      h(),
      x(),
      we(),
      I(),
      l(),
      k(),
      T(),
      g(),
      R(),
      C(),
      B(),
      z(),
      H(),
      b(),
      Ke(),
      u(),
      W(),
      he(),
      i(),
      Se(),
      Y(),
      Ue(),
      ($ = A()),
      (at = r({
        relationshipQuestion: {
          id: `amphora.members.relationshipQuestion`,
          defaultMessage: `This person is:`,
          description: `Label shown above the relationship picker in invite modal`,
        },
      })));
  }))();
}
export {
  qe as a,
  Pe as c,
  Ie as d,
  Le as f,
  ot as i,
  Be as l,
  Ue as m,
  Ye as n,
  Je as o,
  ze as p,
  $e as r,
  Re as s,
  et as t,
  Fe as u,
};
//# sourceMappingURL=invitations-1bc197facdea.js.map
