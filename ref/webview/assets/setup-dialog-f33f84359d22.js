import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Cl as n,
  Et as r,
  GS as i,
  JS as a,
  KS as o,
  LE as s,
  ME as c,
  N3 as l,
  Nin as u,
  Oin as d,
  PE as f,
  Q3 as p,
  RE as m,
  Rin as h,
  Tt as g,
  US as _,
  WS as v,
  YS as y,
  ZS as b,
  _7t as x,
  cC as S,
  cfn as C,
  eC as ee,
  eln as w,
  f7t as T,
  i6 as te,
  oC as ne,
  pC as E,
  q7 as D,
  sfn as O,
  tC as k,
  vtt as A,
  wl as j,
} from "./app-shared-122c56612a72.js";
import {
  Dhn as M,
  Ehn as N,
  Fhn as re,
  Ihn as ie,
  Mhn as P,
  Yln as F,
  eyn as I,
  khn as L,
  qln as ae,
  tyn as oe,
} from "./app-initial-69cd8dbddec5.js";
import { n as se, t as ce } from "./contact-ready-1b6ba91cfc3b.js";
import {
  i as le,
  o as ue,
  s as R,
} from "./text-message-instructions-8432c08d3ac5.js";
import {
  a as de,
  i as fe,
  o as pe,
  r as me,
  s as z,
  t as B,
} from "./rate-limit-a3a9207e7c7e.js";
var V, H, U;
function W() {
  return (W = e(() => {
    ((V = `_surface_1scbf_2`),
      (H = `_item_1scbf_2`),
      (U = { surface: V, item: H }));
  }))();
}
function he(e) {
  let t = (0, q.c)(38),
    {
      workspaces: n,
      value: r,
      selectedLabel: i,
      newWorkspaceLabel: a,
      disabled: o,
      authorizeDisabled: l,
      onValueChange: d,
      onAuthorize: f,
      open: p,
    } = e,
    m = (0, J.useId)(),
    h = (0, J.useId)(),
    g = `${m} ${h}`,
    _;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Y.jsx)(u, {
        id: `restricted.aeon.slack.setup.workspaceSelectLabel`,
        defaultMessage: `Slack workspace`,
        description: `Accessible label for the Slack workspace selector in contact setup`,
      })),
      (t[0] = _))
    : (_ = t[0]);
  let v;
  t[1] === m
    ? (v = t[2])
    : ((v = (0, Y.jsx)(`span`, { id: m, className: `sr-only`, children: _ })),
      (t[1] = m),
      (t[2] = v));
  let y;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Y.jsx)(s, { asset: j })), (t[3] = y))
    : (y = t[3]);
  let b;
  t[4] !== i || t[5] !== h
    ? ((b = (0, Y.jsx)(`span`, {
        id: h,
        className: `min-w-0 truncate text-secondary`,
        children: i,
      })),
      (t[4] = i),
      (t[5] = h),
      (t[6] = b))
    : (b = t[6]);
  let x;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Y.jsx)(te, {})), (t[7] = x))
    : (x = t[7]);
  let C;
  t[8] !== g || t[9] !== v || t[10] !== b
    ? ((C = (0, Y.jsxs)(c, {
        className: `max-w-full`,
        allowShrink: !0,
        color: `outlineSurface`,
        size: `settingsSelect`,
        type: `button`,
        "aria-labelledby": g,
        children: [v, y, b, x],
      })),
      (t[8] = g),
      (t[9] = v),
      (t[10] = b),
      (t[11] = C))
    : (C = t[11]);
  let ee = r === ``,
    w;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Y.jsx)(u, {
        id: `restricted.aeon.slack.setup.workspaceMenuHeading`,
        defaultMessage: `Choose a workspace`,
        description: `Placeholder option before choosing a Slack workspace in contact setup`,
      })),
      (t[12] = w))
    : (w = t[12]);
  let T;
  t[13] === ee
    ? (T = t[14])
    : ((T = (0, Y.jsx)(K, { selected: ee, disabled: !0, children: w })),
      (t[13] = ee),
      (t[14] = T));
  let E;
  if (t[15] !== d || t[16] !== r || t[17] !== n) {
    let e;
    (t[19] !== d || t[20] !== r
      ? ((e = (e) =>
          (0, Y.jsx)(
            K,
            {
              selected: r === e.parent_link_id,
              onSelect: () => d(e.parent_link_id),
              children: e.name,
            },
            e.parent_link_id,
          )),
        (t[19] = d),
        (t[20] = r),
        (t[21] = e))
      : (e = t[21]),
      (E = n.map(e)),
      (t[15] = d),
      (t[16] = r),
      (t[17] = n),
      (t[18] = E));
  } else E = t[18];
  let D;
  t[22] !== T || t[23] !== E
    ? ((D = (0, Y.jsxs)(S.Group, { children: [T, E] })),
      (t[22] = T),
      (t[23] = E),
      (t[24] = D))
    : (D = t[24]);
  let O;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Y.jsx)(`span`, { className: `size-4 shrink-0` })), (t[25] = O))
    : (O = t[25]);
  let k;
  t[26] === a
    ? (k = t[27])
    : ((k = (0, Y.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1`,
        children: [
          O,
          (0, Y.jsx)(`span`, { className: `truncate`, children: a }),
        ],
      })),
      (t[26] = a),
      (t[27] = k));
  let A;
  t[28] !== l || t[29] !== f || t[30] !== k
    ? ((A = (0, Y.jsx)(S.ItemSlot, {
        className: U.item,
        disabled: l,
        onSelect: f,
        children: k,
      })),
      (t[28] = l),
      (t[29] = f),
      (t[30] = k),
      (t[31] = A))
    : (A = t[31]);
  let M;
  return (
    t[32] !== o || t[33] !== p || t[34] !== D || t[35] !== A || t[36] !== C
      ? ((M = (0, Y.jsxs)(ne, {
          open: p,
          contentClassName: U.surface,
          surface: `opaque`,
          disabled: o,
          getPlacement: G,
          triggerButton: C,
          children: [D, A],
        })),
        (t[32] = o),
        (t[33] = p),
        (t[34] = D),
        (t[35] = A),
        (t[36] = C),
        (t[37] = M))
      : (M = t[37]),
    M
  );
}
function G(e) {
  return {
    side: `bottom`,
    align: `start`,
    sideOffset: -e.getBoundingClientRect().height,
  };
}
function K(e) {
  let t = (0, q.c)(14),
    { selected: n, disabled: r, onSelect: i, children: a } = e,
    o;
  t[0] === n
    ? (o = t[1])
    : ((o = n ? (0, Y.jsx)(p, {}) : null), (t[0] = n), (t[1] = o));
  let s;
  t[2] === o
    ? (s = t[3])
    : ((s = (0, Y.jsx)(`span`, { className: `size-4 shrink-0`, children: o })),
      (t[2] = o),
      (t[3] = s));
  let c;
  t[4] === a
    ? (c = t[5])
    : ((c = (0, Y.jsx)(`span`, { className: `truncate`, children: a })),
      (t[4] = a),
      (t[5] = c));
  let l;
  t[6] !== s || t[7] !== c
    ? ((l = (0, Y.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1`,
        children: [s, c],
      })),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l))
    : (l = t[8]);
  let u;
  return (
    t[9] !== r || t[10] !== i || t[11] !== n || t[12] !== l
      ? ((u = (0, Y.jsx)(S.ItemSlot, {
          className: U.item,
          role: `menuitemradio`,
          "aria-checked": n,
          disabled: r,
          onSelect: i,
          children: l,
        })),
        (t[9] = r),
        (t[10] = i),
        (t[11] = n),
        (t[12] = l),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = O()), n(), (J = C()), d(), f(), E(), m(), A(), W(), (Y = w()));
  }))();
}
function Z(e) {
  let n = (0, ye.c)(139),
    {
      connection: d,
      conversationId: f,
      mode: p,
      onReconnect: m,
      pending: g,
      failure: y,
      queryKey: C,
      resumedRetryAtMs: w,
      initialParentLinkId: T,
      onClose: E,
      onCloseAutoFocus: O,
      onRetry: k,
      onConnect: A,
      onDisconnect: j,
      onAuthorize: M,
    } = e,
    N = p === void 0 ? `dialog` : p,
    re = h(),
    ie = x(fe, C) ?? w,
    P = x(me, ie),
    F = y != null || (d.status === `setup` && P),
    I = y === `workspace`,
    L = null;
  if (P || (typeof y == `object` && y.kind === `rate-limited`)) {
    let e;
    (n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(u, {
          id: `restricted.aeon.slack.setup.rateLimited`,
          defaultMessage: `Slack is receiving too many app-creation requests. Please wait before trying again`,
          description: `Slack has temporarily limited creation of new apps, preventing the assistant from connecting. Asks the user to wait before retrying without promising a fixed delay.`,
        })),
        (n[0] = e))
      : (e = n[0]),
      (L = e));
  }
  let [se, R] = (0, be.useState)(T),
    z,
    B,
    V,
    H,
    U,
    W,
    G;
  if (
    n[1] !== d.reconnectWorkspaces ||
    n[2] !== d.status ||
    n[3] !== d.workspaces ||
    n[4] !== N ||
    n[5] !== k ||
    n[6] !== se
  ) {
    G = d.status === `setup` ? [...d.workspaces, ...d.reconnectWorkspaces] : [];
    let e = d.status === `setup` && d.workspaces.length > 0 ? d.workspaces : G,
      t = de(e);
    if (
      ((z = se === `` || (d.status === `setup` && G.length === 0)),
      (U = G.find(
        (e) =>
          e.parent_link_id ===
          (se ?? (N === `dialog` ? t?.parent_link_id : void 0)),
      )),
      (V = (z ? void 0 : (U ?? t))?.suggested_display_name),
      G.length === 0)
    ) {
      let e;
      (n[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.selectWorkspace`,
            defaultMessage: `Select workspace`,
            description: `Dropdown option that opens Slack authorization to choose the first workspace or organization for a dot on Slack`,
          })),
          (n[14] = e))
        : (e = n[14]),
        (B = e));
    } else if (N === `setup`) {
      let e;
      (n[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.selectAnother`,
            defaultMessage: `Select another`,
            description: `Action to authorize a Slack workspace that is not in the saved workspace list`,
          })),
          (n[15] = e))
        : (e = n[15]),
        (B = e));
    } else {
      let e;
      (n[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.selectAnotherWorkspace`,
            defaultMessage: `Select another workspace`,
            description: `Dropdown option that opens Slack authorization to choose a different workspace or organization for a dot on Slack`,
          })),
          (n[16] = e))
        : (e = n[16]),
        (B = e));
    }
    let r;
    if (
      (n[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.chooseWorkspace`,
            defaultMessage: `Select workspace`,
            description: `Placeholder for choosing a saved Slack workspace or organization connection for a dot`,
          })),
          (n[17] = r))
        : (r = n[17]),
      (H = r),
      N === `setup`)
    ) {
      let e;
      (n[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.workspacePlaceholder`,
            defaultMessage: `Workspace`,
            description: `Placeholder in the Slack workspace selector before a workspace is selected`,
          })),
          (n[18] = e))
        : (e = n[18]),
        (H = e));
    }
    (z ? (H = B) : U != null && (H = U.name),
      (W =
        k == null &&
        !z &&
        U != null &&
        d.status === `setup` &&
        d.workspaces.includes(U) &&
        pe(U) != null),
      (n[1] = d.reconnectWorkspaces),
      (n[2] = d.status),
      (n[3] = d.workspaces),
      (n[4] = N),
      (n[5] = k),
      (n[6] = se),
      (n[7] = z),
      (n[8] = B),
      (n[9] = V),
      (n[10] = H),
      (n[11] = U),
      (n[12] = W),
      (n[13] = G));
  } else
    ((z = n[7]),
      (B = n[8]),
      (V = n[9]),
      (H = n[10]),
      (U = n[11]),
      (W = n[12]),
      (G = n[13]));
  let K = W,
    q;
  if (N === `setup` && g && k == null) {
    let e;
    (n[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(u, {
          id: `restricted.aeon.slack.setup.connecting`,
          defaultMessage: `Connecting…`,
          description: `Button status while connecting the dot to Slack`,
        })),
        (n[19] = e))
      : (e = n[19]),
      (q = e));
  } else if (!g && k != null) {
    let e;
    (n[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(u, {
          id: `restricted.aeon.slack.setup.retry`,
          defaultMessage: `Try again`,
          description: `Retries loading the dot's Slack connection status without changing its connection`,
        })),
        (n[20] = e))
      : (e = n[20]),
      (q = e));
  } else if (N === `dialog`) {
    let e;
    (n[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(u, {
          id: `restricted.aeon.slack.setup.connect`,
          defaultMessage: `Connect`,
          description: `Creates or reuses the dot's Slack app in the selected workspace`,
        })),
        (n[21] = e))
      : (e = n[21]),
      (q = e));
  } else if (!g && d.status === `setup` && !z && U == null) {
    let e;
    (n[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(u, {
          id: `restricted.aeon.slack.setup.selectWorkspaceAction`,
          defaultMessage: `Select a workspace`,
          description: `Disabled action prompting the user to choose a Slack workspace before adding their assistant`,
        })),
        (n[22] = e))
      : (e = n[22]),
      (q = e));
  } else {
    let e;
    (n[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(u, {
          id: `restricted.aeon.slack.addAction`,
          defaultMessage: `Add to Slack`,
          description: `Action in dot details that opens setup for direct messaging the dot in Slack`,
        })),
        (n[23] = e))
      : (e = n[23]),
      (q = e));
  }
  let J = N === `setup` ? `detailAction` : `dialogAction`,
    Y = (K && P) || (k == null && !z && (U == null || A == null)),
    X;
  n[24] !== g || n[25] !== q || n[26] !== J || n[27] !== Y
    ? ((X = (0, Q.jsx)(c, {
        color: `primary`,
        type: `submit`,
        size: J,
        disabled: Y,
        loading: g,
        "aria-busy": g,
        children: q,
      })),
      (n[24] = g),
      (n[25] = q),
      (n[26] = J),
      (n[27] = Y),
      (n[28] = X))
    : (X = n[28]);
  let Z = X,
    xe;
  n[29] !== P ||
  n[30] !== K ||
  n[31] !== z ||
  n[32] !== M ||
  n[33] !== A ||
  n[34] !== k ||
  n[35] !== g ||
  n[36] !== U
    ? ((xe = (e) => {
        (e.preventDefault(),
          !(g || (K && P)) &&
            (k == null ? (z ? (R(``), M()) : U != null && A?.(U)) : k()));
      }),
      (n[29] = P),
      (n[30] = K),
      (n[31] = z),
      (n[32] = M),
      (n[33] = A),
      (n[34] = k),
      (n[35] = g),
      (n[36] = U),
      (n[37] = xe))
    : (xe = n[37]);
  let Se = xe,
    Ce;
  n[38] !== d.status ||
  n[39] !== z ||
  n[40] !== N ||
  n[41] !== B ||
  n[42] !== M ||
  n[43] !== k ||
  n[44] !== g ||
  n[45] !== H ||
  n[46] !== U ||
  n[47] !== G
    ? ((Ce =
        N === `setup`
          ? (0, Q.jsx)(
              he,
              {
                workspaces: G,
                value: U?.parent_link_id ?? ``,
                selectedLabel: H,
                newWorkspaceLabel: B,
                disabled: g || d.status !== `setup` || G.length === 0,
                authorizeDisabled: g || k != null,
                onValueChange: R,
                onAuthorize: () => {
                  (R(``), M());
                },
              },
              `workspace`,
            )
          : (0, Q.jsx)(`div`, {
              className: `min-w-0 flex-1`,
              children: (0, Q.jsxs)(ne, {
                align: `start`,
                contentWidth: `menu`,
                triggerButton: (0, Q.jsxs)(c, {
                  className: `w-full`,
                  allowShrink: !0,
                  color: `outlineSurface`,
                  type: `button`,
                  size: `dialogAction`,
                  disabled: g || d.status !== `setup`,
                  children: [
                    (0, Q.jsxs)(`span`, {
                      className: `flex min-w-0 flex-1 items-center gap-2`,
                      children: [
                        z ? (0, Q.jsx)(D, {}) : null,
                        U == null ? null : (0, Q.jsx)(l, {}),
                        (0, Q.jsx)(`span`, {
                          className: `truncate`,
                          children: H,
                        }),
                      ],
                    }),
                    (0, Q.jsx)(te, {}),
                  ],
                }),
                children: [
                  (0, Q.jsx)(S.RadioGroup, {
                    value: U?.parent_link_id,
                    onValueChange: R,
                    children: G.map((e) =>
                      (0, Q.jsx)(
                        S.RadioItem,
                        {
                          value: e.parent_link_id,
                          disabled: g,
                          icon: (0, Q.jsx)(l, {}),
                          children: e.name,
                        },
                        e.parent_link_id,
                      ),
                    ),
                  }),
                  (0, Q.jsx)(S.Item, {
                    disabled: g || k != null,
                    leftIcon: (0, Q.jsx)(D, {}),
                    onSelect: () => {
                      (R(``), M());
                    },
                    children: B,
                  }),
                ],
              }),
            })),
      (n[38] = d.status),
      (n[39] = z),
      (n[40] = N),
      (n[41] = B),
      (n[42] = M),
      (n[43] = k),
      (n[44] = g),
      (n[45] = H),
      (n[46] = U),
      (n[47] = G),
      (n[48] = Ce))
    : (Ce = n[48]);
  let we = Ce;
  if (N === `setup`) {
    if (f != null && d.status === `connected` && d.available && !F) {
      let e;
      return (
        n[49] !== d.slackDisplayName || n[50] !== d.slackUrl || n[51] !== f
          ? ((e = (0, Q.jsx)(ce, {
              conversationId: f,
              method: `slack`,
              destination: d.slackUrl,
              recipientName: d.slackDisplayName,
            })),
            (n[49] = d.slackDisplayName),
            (n[50] = d.slackUrl),
            (n[51] = f),
            (n[52] = e))
          : (e = n[52]),
        e
      );
    }
    let e;
    if (m != null) {
      let t;
      (n[53] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.reconnectDescription.brand.dot`,
            defaultMessage: `Reconnect Slack to keep messaging your dot`,
            description: `Guidance when the assistant's Slack workspace authorization needs to be renewed. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
          })),
          (n[53] = t))
        : (t = n[53]),
        (e = t));
    } else if (d.status === `setup`) {
      let t;
      (n[54] === f
        ? (t = n[55])
        : ((t = (0, Q.jsx)(ve, { conversationId: f })),
          (n[54] = f),
          (n[55] = t)),
        (e = t));
    } else if (d.status === `connected` && !d.available) {
      let t;
      (n[56] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.revoked`,
            defaultMessage: `Slack access ended. Disconnect to set it up again`,
            description: `The Slack installation no longer has working access. The user can remove the dot binding and reconnect`,
          })),
          (n[56] = t))
        : (t = n[56]),
        (e = t));
    } else if (d.status === `connected`) {
      let t;
      (n[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.connectedDescription.brand.dot`,
            defaultMessage: `Message your dot in Slack`,
            description: `Guidance beneath the preview of an assistant connected to Slack. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
          })),
          (n[57] = t))
        : (t = n[57]),
        (e = t));
    } else if (g) {
      let t;
      (n[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.loading`,
            defaultMessage: `Loading Slack…`,
            description: `Status while the dot's Slack connection is loading`,
          })),
          (n[58] = t))
        : (t = n[58]),
        (e = t));
    } else {
      let t;
      (n[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(u, {
            id: `restricted.aeon.slack.setup.unavailable.brand.dot`,
            defaultMessage: `Slack is unavailable for your dot`,
            description: `Explains that this assistant cannot currently be connected to Slack. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
          })),
          (n[59] = t))
        : (t = n[59]),
        (e = t));
    }
    let t = Z;
    if (k == null && m != null) {
      let e;
      n[60] !== g || n[61] !== q
        ? ((e = g
            ? q
            : (0, Q.jsx)(u, {
                id: `restricted.aeon.slack.addAction`,
                defaultMessage: `Add to Slack`,
                description: `Action in dot details that opens setup for direct messaging the dot in Slack`,
              })),
          (n[60] = g),
          (n[61] = q),
          (n[62] = e))
        : (e = n[62]);
      let r;
      (n[63] !== m || n[64] !== g || n[65] !== e
        ? ((r = (0, Q.jsx)(c, {
            color: `primary`,
            size: `detailAction`,
            type: `button`,
            loading: g,
            onClick: m,
            children: e,
          })),
          (n[63] = m),
          (n[64] = g),
          (n[65] = e),
          (n[66] = r))
        : (r = n[66]),
        (t = r));
    } else if (k == null && d.status === `connected`) {
      let e;
      (n[67] !== d.available ||
      n[68] !== d.slackUrl ||
      n[69] !== j ||
      n[70] !== g
        ? ((e = d.available
            ? (0, Q.jsx)(c, {
                color: `primary`,
                size: `detailAction`,
                type: `button`,
                disabled: g,
                onClick: (e) => {
                  oe({
                    event: e,
                    href: d.slackUrl,
                    initiator: `side_panel_menu`,
                    openTarget: `external-browser`,
                  });
                },
                children: (0, Q.jsx)(u, {
                  id: `restricted.aeon.slack.setup.open`,
                  defaultMessage: `Open Slack`,
                  description: `Opens the connected dot's direct message in Slack`,
                }),
              })
            : (0, Q.jsx)(c, {
                color: `primary`,
                size: `detailAction`,
                type: `button`,
                loading: g,
                disabled: j == null,
                onClick: () => void j?.(),
                children: (0, Q.jsx)(u, {
                  id: `restricted.aeon.slack.setup.disconnect`,
                  defaultMessage: `Disconnect`,
                  description: `Disconnects Slack DMs from this dot without deleting conversation history`,
                }),
              })),
          (n[67] = d.available),
          (n[68] = d.slackUrl),
          (n[69] = j),
          (n[70] = g),
          (n[71] = e))
        : (e = n[71]),
        (t = e));
    }
    let i = d.status !== `setup` || G.length === 0 || m != null,
      a = `connect`;
    F
      ? (a = `failed`)
      : m == null
        ? d.status === `connected`
          ? (a = `ended`)
          : d.status === `unavailable` && (a = `unavailable`)
        : (a = `reconnect`);
    let o;
    n[72] === e
      ? (o = n[73])
      : ((o = (0, Q.jsx)(`p`, {
          className: `text-sm text-secondary select-none`,
          children: e,
        })),
        (n[72] = e),
        (n[73] = o));
    let l;
    n[74] !== F || n[75] !== L || n[76] !== i || n[77] !== I
      ? ((l = F
          ? (0, Q.jsx)(`p`, {
              role: I ? `status` : `alert`,
              className: i
                ? `text-sm text-secondary select-none`
                : `text-sm text-danger select-none`,
              children: I
                ? (0, Q.jsx)(u, {
                    id: `restricted.aeon.slack.setup.workspaceRequired`,
                    defaultMessage: `Slack hasn’t confirmed a workspace for this connection`,
                    description: `Slack authorization did not identify the requested workspace. The connection stays selectable so the user can reopen Slack authorization`,
                  })
                : (L ??
                  (0, Q.jsx)(u, {
                    id: `restricted.aeon.slack.setup.retryError`,
                    defaultMessage: `Slack setup failed. Try again`,
                    description: `Error after a dot Slack connection or authorization request fails`,
                  })),
            })
          : null),
        (n[74] = F),
        (n[75] = L),
        (n[76] = i),
        (n[77] = I),
        (n[78] = l))
      : (l = n[78]);
    let p;
    n[79] !== o || n[80] !== l
      ? ((p = (0, Q.jsxs)(`div`, {
          className: `flex flex-col gap-3`,
          children: [o, l],
        })),
        (n[79] = o),
        (n[80] = l),
        (n[81] = p))
      : (p = n[81]);
    let h = p,
      _;
    n[82] !== d.status ||
    n[83] !== a ||
    n[84] !== h ||
    n[85] !== re ||
    n[86] !== V ||
    n[87] !== i ||
    n[88] !== we
      ? ((_ = i
          ? (0, Q.jsx)(le, {
              icon:
                a === `connect`
                  ? (0, Q.jsx)(s, { asset: r, className: `text-secondary` })
                  : void 0,
              title: (0, Q.jsx)(u, {
                id: `restricted.aeon.slack.setup.emptyStateTitle`,
                defaultMessage: `{state, select, failed {Couldn’t set up Slack} reconnect {Reconnect Slack} ended {Slack access ended} unavailable {Slack unavailable} other {Connect Slack}}`,
                description: `Heading above the explanation in an empty Slack contact setup card`,
                values: { state: a },
              }),
              description: h,
            })
          : (0, Q.jsx)(ue, {
              description: h,
              children:
                d.status === `setup`
                  ? (0, Q.jsx)(`div`, {
                      className: `flex w-full min-w-0 flex-wrap items-center justify-center gap-2`,
                      children: (0, Q.jsx)(u, {
                        id: `restricted.aeon.slack.setup.workspaceIdentityInline.dot`,
                        defaultMessage: `<assistant>{hasName, select, true {{name}} other {Your dot}}</assistant> <destination><preposition>in</preposition> {workspace}</destination>`,
                        description: `Read-only public Slack handle above its workspace selector. name is the handle when hasName is true; otherwise use your dot, a common noun for an always-on agent. assistant styles the recipient; destination groups the workspace with the preposition in. Translators may reorder these groups. Keep the singular term dot untranslated.`,
                        values: {
                          name: V,
                          hasName: V != null,
                          assistant: (e) =>
                            V == null
                              ? (0, Q.jsx)(
                                  `span`,
                                  {
                                    className: `max-w-full min-w-0 text-heading-lg leading-7 font-medium wrap-anywhere text-default select-text`,
                                    children: e,
                                  },
                                  `assistant`,
                                )
                              : (0, Q.jsx)(
                                  ae,
                                  {
                                    variant: `inline`,
                                    autoSize: !0,
                                    readOnly: !0,
                                    value: V,
                                    "aria-label": re.formatMessage({
                                      id: `restricted.aeon.slack.setup.handle.label`,
                                      defaultMessage: `Slack handle`,
                                      description: `Accessible label for the read-only public Slack handle supplied by the selected workspace`,
                                    }),
                                  },
                                  `assistant`,
                                ),
                          destination: _e,
                          preposition: ge,
                          workspace: we,
                        },
                      }),
                    })
                  : null,
            })),
        (n[82] = d.status),
        (n[83] = a),
        (n[84] = h),
        (n[85] = re),
        (n[86] = V),
        (n[87] = i),
        (n[88] = we),
        (n[89] = _))
      : (_ = n[89]);
    let y;
    n[90] === t
      ? (y = n[91])
      : ((y = (0, Q.jsx)(v, { children: t })), (n[90] = t), (n[91] = y));
    let b;
    return (
      n[92] !== Se || n[93] !== _ || n[94] !== y
        ? ((b = (0, Q.jsxs)(`form`, {
            className: `flex flex-col gap-6`,
            onSubmit: Se,
            children: [_, y],
          })),
          (n[92] = Se),
          (n[93] = _),
          (n[94] = y),
          (n[95] = b))
        : (b = n[95]),
      b
    );
  }
  let Te;
  n[96] === O
    ? (Te = n[97])
    : ((Te = { onCloseAutoFocus: O }), (n[96] = O), (n[97] = Te));
  let Ee;
  n[98] === E
    ? (Ee = n[99])
    : ((Ee = (e) => {
        e || E();
      }),
      (n[98] = E),
      (n[99] = Ee));
  let De;
  n[100] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (0, Q.jsx)(ee, {
        children: (0, Q.jsx)(u, {
          id: `restricted.aeon.slack.setup.title`,
          defaultMessage: `Add to Slack`,
          description: `Title of the dialog for connecting a dot to its own Slack bot`,
        }),
      })),
      (n[100] = De))
    : (De = n[100]);
  let $;
  n[101] !== d.available || n[102] !== d.status
    ? (($ =
        d.status === `connected` && !d.available
          ? (0, Q.jsx)(`span`, {
              role: `status`,
              children: (0, Q.jsx)(u, {
                id: `restricted.aeon.slack.setup.revoked`,
                defaultMessage: `Slack access ended. Disconnect to set it up again`,
                description: `The Slack installation no longer has working access. The user can remove the dot binding and reconnect`,
              }),
            })
          : null),
      (n[101] = d.available),
      (n[102] = d.status),
      (n[103] = $))
    : ($ = n[103]);
  let Oe;
  n[104] === d.status
    ? (Oe = n[105])
    : ((Oe =
        d.status === `connected`
          ? null
          : (0, Q.jsx)(u, {
              id: `restricted.aeon.slack.setup.description.brand.dot`,
              defaultMessage: `Choose the workspace where your dot should live`,
              description: `Prompts the user to choose whether dot is installed in one Slack workspace or across a Slack organization. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
            })),
      (n[104] = d.status),
      (n[105] = Oe));
  let ke;
  n[106] !== $ || n[107] !== Oe
    ? ((ke = (0, Q.jsx)(o, {
        children: (0, Q.jsx)(i, {
          title: De,
          subtitle: (0, Q.jsxs)(t, {
            className: `select-none`,
            children: [$, Oe],
          }),
        }),
      })),
      (n[106] = $),
      (n[107] = Oe),
      (n[108] = ke))
    : (ke = n[108]);
  let Ae;
  n[109] !== F || n[110] !== I
    ? ((Ae =
        F && I
          ? (0, Q.jsx)(`p`, {
              role: `status`,
              className: `text-sm text-secondary select-none`,
              children: (0, Q.jsx)(u, {
                id: `restricted.aeon.slack.setup.workspaceRequired`,
                defaultMessage: `Slack hasn’t confirmed a workspace for this connection`,
                description: `Slack authorization did not identify the requested workspace. The connection stays selectable so the user can reopen Slack authorization`,
              }),
            })
          : null),
      (n[109] = F),
      (n[110] = I),
      (n[111] = Ae))
    : (Ae = n[111]);
  let je;
  n[112] !== F || n[113] !== L || n[114] !== I
    ? ((je =
        F && !I
          ? (0, Q.jsx)(`p`, {
              role: `alert`,
              className: `text-sm text-danger select-none`,
              children:
                L ??
                (0, Q.jsx)(u, {
                  id: `restricted.aeon.slack.setup.failed`,
                  defaultMessage: `Please try again.`,
                  description: `Error asking the user to retry after a Slack setup or status request fails`,
                }),
            })
          : null),
      (n[112] = F),
      (n[113] = L),
      (n[114] = I),
      (n[115] = je))
    : (je = n[115]);
  let Me;
  n[116] !== d.status || n[117] !== Z || n[118] !== we
    ? ((Me =
        d.status === `connected`
          ? null
          : (0, Q.jsxs)(a, { children: [we, Z] })),
      (n[116] = d.status),
      (n[117] = Z),
      (n[118] = we),
      (n[119] = Me))
    : (Me = n[119]);
  let Ne;
  n[120] !== d.status ||
  n[121] !== j ||
  n[122] !== k ||
  n[123] !== g ||
  n[124] !== Z
    ? ((Ne =
        d.status === `connected`
          ? (0, Q.jsxs)(v, {
              expandSingleButton: !1,
              children: [
                j == null
                  ? null
                  : (0, Q.jsx)(c, {
                      color: `ghostSecondary`,
                      type: `button`,
                      onClick: () => {
                        j();
                      },
                      disabled: g,
                      children: (0, Q.jsx)(u, {
                        id: `restricted.aeon.slack.setup.disconnect`,
                        defaultMessage: `Disconnect`,
                        description: `Disconnects Slack DMs from this dot without deleting conversation history`,
                      }),
                    }),
                k == null ? null : Z,
              ],
            })
          : null),
      (n[120] = d.status),
      (n[121] = j),
      (n[122] = k),
      (n[123] = g),
      (n[124] = Z),
      (n[125] = Ne))
    : (Ne = n[125]);
  let Pe;
  n[126] !== Ae || n[127] !== je || n[128] !== Me || n[129] !== Ne
    ? ((Pe = (0, Q.jsxs)(o, {
        className: `gap-3`,
        children: [Ae, je, Me, Ne],
      })),
      (n[126] = Ae),
      (n[127] = je),
      (n[128] = Me),
      (n[129] = Ne),
      (n[130] = Pe))
    : (Pe = n[130]);
  let Fe;
  n[131] !== Se || n[132] !== ke || n[133] !== Pe
    ? ((Fe = (0, Q.jsxs)(_, { as: `form`, onSubmit: Se, children: [ke, Pe] })),
      (n[131] = Se),
      (n[132] = ke),
      (n[133] = Pe),
      (n[134] = Fe))
    : (Fe = n[134]);
  let Ie;
  return (
    n[135] !== Fe || n[136] !== Te || n[137] !== Ee
      ? ((Ie = (0, Q.jsx)(b, {
          contentProps: Te,
          open: !0,
          size: `compact`,
          onOpenChange: Ee,
          children: Fe,
        })),
        (n[135] = Fe),
        (n[136] = Te),
        (n[137] = Ee),
        (n[138] = Ie))
      : (Ie = n[138]),
    Ie
  );
}
function ge(e) {
  return (0, Q.jsx)(
    `span`,
    { className: `text-heading-lg text-tertiary select-none`, children: e },
    `preposition`,
  );
}
function _e(e) {
  return (0, Q.jsx)(
    `span`,
    {
      className: `inline-flex max-w-full min-w-0 items-center gap-2`,
      children: e,
    },
    `destination`,
  );
}
function ve(e) {
  let t = (0, ye.c)(5),
    { conversationId: n } = e,
    r = x(M, n),
    i = x(L, n) ?? r,
    a;
  t[0] === i ? (a = t[1]) : ((a = ie(i)), (t[0] = i), (t[1] = a));
  let o = !a,
    s;
  return (
    t[2] !== r || t[3] !== o
      ? ((s = (0, Q.jsx)(u, {
          id: `restricted.aeon.slack.setup.ownerWorkspaceDescriptionWithName.dot`,
          defaultMessage: `Choose the workspace to add {hasName, select, true {{name}} other {your dot}} to Slack`,
          description: `Prompts the user to select a Slack workspace. name is the assistant's chosen name, and hasName indicates whether the assistant has a chosen name. A dot is an always-on agent; use dot as a common noun and preserve user-chosen names. Keep the singular term dot untranslated.`,
          values: { name: r, hasName: o },
        })),
        (t[2] = r),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
var ye, be, Q;
function xe() {
  return (xe = e(() => {
    ((ye = O()),
      g(),
      T(),
      (be = C()),
      d(),
      f(),
      k(),
      y(),
      E(),
      I(),
      m(),
      A(),
      F(),
      N(),
      P(),
      re(),
      se(),
      R(),
      z(),
      B(),
      X(),
      (Q = w()));
  }))();
}
xe();
export { Z as SlackSetupDialog };
//# sourceMappingURL=setup-dialog-f33f84359d22.js.map
