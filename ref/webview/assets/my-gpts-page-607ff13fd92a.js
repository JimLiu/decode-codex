const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-94696624e2ef.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./workspace-plugin-permissions-e9e7b942befd.js",
      "./permission-explanation-26db71b03c08.js",
      "./gpt-management-url-e06e14b9dc20.js",
      "./migrated-plugin-59f547c210e5.js",
      "./chat-choice-view-8ab8444dfcc1.js",
      "./retirement-99ada51d59c3.js",
      "./skipped-files-8a1f0d447043.js",
      "./my-gpt-delete-dialog-c4b88949c618.js",
      "./my-gpt-sharing-dialog-6961fd85ae00.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  A5 as r,
  ADt as i,
  B5t as a,
  FG as o,
  GJt as s,
  GMt as c,
  Gjt as l,
  HMt as u,
  IKt as d,
  JJt as f,
  KF as p,
  KJt as m,
  KT as h,
  ME as ee,
  N3 as g,
  Nin as _,
  Oin as v,
  PE as y,
  PG as b,
  QT as x,
  Qun as S,
  RKt as C,
  Rin as te,
  TE as w,
  UMt as T,
  WF as E,
  WMt as ne,
  Wjt as re,
  XT as D,
  Y5t as O,
  _7t as ie,
  cfn as k,
  eln as A,
  f1 as j,
  f7t as M,
  h7 as ae,
  i7t as oe,
  kAt as N,
  kDt as se,
  l1 as ce,
  m1 as P,
  m7t as le,
  ntt as ue,
  qJt as de,
  qT as fe,
  sfn as pe,
  u8 as me,
  v7 as he,
  vtt as ge,
  wE as _e,
  y7t as ve,
  z3 as ye,
} from "./app-shared-122c56612a72.js";
import {
  B0t as be,
  Lnn as xe,
  Rnn as Se,
  Uz as F,
  Wz as Ce,
  YLn as we,
  a9 as I,
  bHt as Te,
  bM as Ee,
  eyn as L,
  htt as De,
  i9 as R,
  l9 as z,
  mtt as Oe,
  nRn as ke,
  q0t as B,
  s9 as V,
  tyn as Ae,
  u9 as H,
  xHt as U,
  xM as W,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as je,
  t as Me,
} from "./workspace-plugin-permissions-e9e7b942befd.js";
import { r as G, t as K } from "./skills-page-grid-df9fa3ff862f.js";
import {
  a as q,
  d as J,
  i as Y,
  l as X,
  n as Ne,
  o as Pe,
  r as Fe,
  t as Ie,
  u as Le,
} from "./directory-banner-9ee9cbbbc54f.js";
import {
  c as Re,
  l as ze,
  n as Be,
  o as Ve,
  s as He,
  t as Ue,
} from "./permission-explanation-26db71b03c08.js";
import { t as We } from "./gpt-management-url-e06e14b9dc20.js";
import { r as Ge, t as Ke } from "./migrated-plugin-59f547c210e5.js";
function qe(e) {
  let t = (0, Je.c)(22),
    { resource: n, account: i } = e,
    a = n.gizmo.share_recipient ?? `private`,
    o = n.gizmo.vanity_metrics?.num_conversations_str,
    s,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Z.jsx)(r, {})), (t[0] = c))
    : (c = t[0]);
  let l = c;
  if (a === `link` || a === `marketplace`) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(me, {})), (t[1] = e))
      : (e = t[1]),
      (l = e));
  } else if (a === `workspace` || a === `workspace_link`) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(g, {})), (t[2] = e))
      : (e = t[2]),
      (l = e));
  }
  bb0: switch (a) {
    case `link`: {
      let e;
      (t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(_, {
            id: `chatgptConversations.gpts.mine.audience.link`,
            defaultMessage: `Anyone with the link`,
            description: `GPT audience when anyone who has its link can use it`,
          })),
          (t[3] = e))
        : (e = t[3]),
        (s = e));
      break bb0;
    }
    case `marketplace`: {
      let e;
      (t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(_, {
            id: `chatgptConversations.gpts.mine.audience.public`,
            defaultMessage: `Everyone`,
            description: `GPT audience when published publicly in the GPT Store`,
          })),
          (t[4] = e))
        : (e = t[4]),
        (s = e));
      break bb0;
    }
    case `workspace`: {
      let e;
      (t[5] === i.name
        ? (e = t[6])
        : ((e = (0, Z.jsx)(_, {
            id: `chatgptConversations.gpts.mine.audience.workspace`,
            defaultMessage: `Anyone at {workspaceName}`,
            description: `GPT audience when shared with everyone in the named workspace`,
            values: { workspaceName: i.name },
          })),
          (t[5] = i.name),
          (t[6] = e)),
        (s = e));
      break bb0;
    }
    case `workspace_link`: {
      let e;
      (t[7] === i.name
        ? (e = t[8])
        : ((e = (0, Z.jsx)(_, {
            id: `chatgptConversations.gpts.mine.audience.workspaceLink`,
            defaultMessage: `Anyone at {workspaceName} with the link`,
            description: `GPT audience when anyone in the named workspace who has its link can use it`,
            values: { workspaceName: i.name },
          })),
          (t[7] = i.name),
          (t[8] = e)),
        (s = e));
      break bb0;
    }
    case `email`:
    case `group`:
    case `user`: {
      let e;
      (t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(_, {
            id: `chatgptConversations.gpts.mine.audience.invited`,
            defaultMessage: `Invite only`,
            description: `GPT audience restricted to invited users and groups`,
          })),
          (t[9] = e))
        : (e = t[9]),
        (s = e));
      break bb0;
    }
    case `private`: {
      let e;
      (t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(_, {
            id: `chatgptConversations.gpts.mine.audience.private`,
            defaultMessage: `Only me`,
            description: `GPT audience when only its creator can use it`,
          })),
          (t[10] = e))
        : (e = t[10]),
        (s = e));
    }
  }
  let u;
  t[11] !== o || t[12] !== a
    ? ((u =
        a !== `private` && o != null
          ? (0, Z.jsxs)(`div`, {
              className: `flex items-center gap-1.5`,
              children: [
                (0, Z.jsx)(ye, {}),
                (0, Z.jsx)(`span`, {
                  className: `truncate`,
                  children: (0, Z.jsx)(_, {
                    id: `chatgptConversations.gpts.mine.chats`,
                    defaultMessage: `{count} chats`,
                    description: `GPT usage count; count is an already formatted conversation count, such as 2.4k`,
                    values: { count: o },
                  }),
                }),
              ],
            })
          : null),
      (t[11] = o),
      (t[12] = a),
      (t[13] = u))
    : (u = t[13]);
  let d;
  t[14] === s
    ? (d = t[15])
    : ((d = (0, Z.jsx)(`span`, { className: `truncate`, children: s })),
      (t[14] = s),
      (t[15] = d));
  let f;
  t[16] !== l || t[17] !== d
    ? ((f = (0, Z.jsxs)(`div`, {
        className: `flex items-center gap-1.5`,
        children: [l, d],
      })),
      (t[16] = l),
      (t[17] = d),
      (t[18] = f))
    : (f = t[18]);
  let p;
  return (
    t[19] !== u || t[20] !== f
      ? ((p = (0, Z.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-1 text-sm text-secondary select-none`,
          children: [u, f],
        })),
        (t[19] = u),
        (t[20] = f),
        (t[21] = p))
      : (p = t[21]),
    p
  );
}
var Je, Z;
function Ye() {
  return (Ye = e(() => {
    ((Je = pe()), v(), ge(), (Z = A()));
  }))();
}
function Xe(e) {
  let t = (0, Ze.c)(106),
    { resource: n, account: r } = e,
    i = le(s),
    a = te(),
    c = oe(),
    { accountId: l, userId: u } = o(),
    d = ne(`2160578039`),
    f = je(r, ne(`1355972088`)),
    p = T(`2562735250`),
    m;
  t[0] === p
    ? (m = t[1])
    : ((m = p.get(`enabled`, !1)), (t[0] = p), (t[1] = m));
  let h = m,
    g = T(`2826703856`).get(`enable_gpt_fe_controls`, !1),
    v = T(`2513446768`),
    y;
  t[2] === v
    ? (y = t[3])
    : ((y = v.get(`disable_gpt_updates`, !1)), (t[2] = v), (t[3] = y));
  let b = y,
    {
      data: x,
      isPending: S,
      isError: w,
    } = ie(se, r.id, { enabled: r.structure === `workspace` && (f || g) }),
    E = Re({
      account: r,
      rbacEnabled: g,
      permissions: x?.permissions,
      isPending: S,
      isError: w,
    }),
    re =
      h &&
      Ve({
        resource: n,
        account: r,
        accountId: l,
        userId: u,
        enabled: d,
        gptPermission: E,
      }),
    O = d && h && Me(r, f, x?.permissions),
    k = d ? n.gizmo.migrated_plugin_id : null,
    A = (n.gizmo.live_version ?? 0) === 0 && k == null,
    M;
  t[4] !== a || t[5] !== n.gizmo.display.name
    ? ((M =
        n.gizmo.display.name.trim() ||
        a.formatMessage({
          id: `chatgptConversations.gpts.mine.untitled`,
          defaultMessage: `Untitled`,
          description: `Fallback name for a GPT with no name in My GPTs`,
        })),
      (t[4] = a),
      (t[5] = n.gizmo.display.name),
      (t[6] = M))
    : (M = t[6]);
  let N = M,
    ce;
  t[7] !== r.structure || t[8] !== g || t[9] !== x?.permissions
    ? ((ce =
        !g ||
        r.structure === `personal` ||
        x?.permissions?.includes(`chatgpt.workspace.gpt.crud`) === !0),
      (t[7] = r.structure),
      (t[8] = g),
      (t[9] = x?.permissions),
      (t[10] = ce))
    : (ce = t[10]);
  let P = ce,
    de =
      k != null &&
      n.gizmo.author.user_id ===
        (r.structure === `personal` ? u : r.account_user_id) &&
      (n.gizmo.workspace_id ?? null) ===
        (r.structure === `workspace` ? r.id : null),
    fe = k == null && P && n.gizmo.current_user_permission?.can_write,
    pe = P && (de || n.gizmo.current_user_permission?.can_delete),
    me;
  t[11] === a
    ? (me = t[12])
    : ((me = a.formatMessage({
        id: `chatgptConversations.gpts.mine.sharing.action`,
        defaultMessage: `View GPT sharing`,
        description: `Tooltip and accessible label for the sharing icon beside Open plugin on My GPTs. Opens the migrated GPT owner's read-only list of the original GPT's audience and permissions, not the plugin's permissions. Keep the label short.`,
      })),
      (t[11] = a),
      (t[12] = me));
  let ge = me,
    _e;
  t[13] === a
    ? (_e = t[14])
    : ((_e = a.formatMessage({
        id: `chatgptConversations.gpts.mine.edit`,
        defaultMessage: `Edit GPT`,
        description: `Edit this GPT in the app builder for drafts or the web editor for published GPTs`,
      })),
      (t[13] = a),
      (t[14] = _e));
  let ve = _e,
    ye;
  t[15] === a
    ? (ye = t[16])
    : ((ye = a.formatMessage({
        id: `chatgptConversations.gpts.mine.delete`,
        defaultMessage: `Delete GPT`,
        description: `Open the confirmation dialog to permanently delete this GPT`,
      })),
      (t[15] = a),
      (t[16] = ye));
  let be = ye,
    xe;
  t[17] !== A || t[18] !== c || t[19] !== n.gizmo.id
    ? ((xe = function (e) {
        A
          ? c({
              pathname: Oe,
              search: new URLSearchParams({ gizmo: n.gizmo.id }).toString(),
            })
          : Ae({
              event: e,
              href: `${We(`/gpts/editor`)}/${encodeURIComponent(n.gizmo.id)}`,
              initiator: `open_in_browser_bridge`,
              openTarget: `external-browser`,
            });
      }),
      (t[17] = A),
      (t[18] = c),
      (t[19] = n.gizmo.id),
      (t[20] = xe))
    : (xe = t[20]);
  let F = xe,
    Ce = null;
  if (k != null) {
    let e;
    (t[21] === k
      ? (e = t[22])
      : ((e = (0, Q.jsx)(Ke, { pluginId: k, presentation: `row` })),
        (t[21] = k),
        (t[22] = e)),
      (Ce = e));
  } else if (
    O &&
    He({ resource: n, account: r, accountId: l, userId: u, enabled: d })
  ) {
    let e;
    t[23] === E
      ? (e = t[24])
      : ((e = E === `allowed` ? void 0 : (0, Q.jsx)(Ue, { permission: E })),
        (t[23] = E),
        (t[24] = e));
    let r = !re,
      a;
    t[25] !== re || t[26] !== n || t[27] !== i
      ? ((a = () => {
          re && C(i, Qe, { resource: n });
        }),
        (t[25] = re),
        (t[26] = n),
        (t[27] = i),
        (t[28] = a))
      : (a = t[28]);
    let o;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, Q.jsx)(_, {
          id: `chatgptConversations.gpts.mine.migrate`,
          defaultMessage: `Migrate to plugin`,
          description: `Open migration confirmation for this published GPT`,
        })),
        (t[29] = o))
      : (o = t[29]);
    let s;
    t[30] !== r || t[31] !== a
      ? ((s = (0, Q.jsx)(ee, {
          className: `w-full`,
          color: `primary`,
          size: `entityRowAction`,
          disabled: r,
          onClick: a,
          children: o,
        })),
        (t[30] = r),
        (t[31] = a),
        (t[32] = s))
      : (s = t[32]);
    let c;
    (t[33] !== e || t[34] !== s
      ? ((c = (0, Q.jsx)(D, { tooltipContent: e, children: s })),
        (t[33] = e),
        (t[34] = s),
        (t[35] = c))
      : (c = t[35]),
      (Ce = c));
  }
  let we = A && (!fe || b),
    I;
  t[36] !== A ||
  t[37] !== F ||
  t[38] !== c ||
  t[39] !== n.gizmo.id ||
  t[40] !== i
    ? ((I = (e) => {
        A ? F(e) : (ke(i, `chat`), Se(i, null), c(j(n.gizmo.id)));
      }),
      (t[36] = A),
      (t[37] = F),
      (t[38] = c),
      (t[39] = n.gizmo.id),
      (t[40] = i),
      (t[41] = I))
    : (I = t[41]);
  let Te = n.gizmo.display.profile_picture_url ?? null,
    L;
  t[42] !== N || t[43] !== n.gizmo.id || t[44] !== Te
    ? ((L = (0, Q.jsx)(Ee, {
        customGpt: { id: n.gizmo.id, name: N, iconUrl: Te },
        presentation: `avatar`,
        className: `size-8 shrink-0`,
      })),
      (t[42] = N),
      (t[43] = n.gizmo.id),
      (t[44] = Te),
      (t[45] = L))
    : (L = t[45]);
  let De;
  t[46] === N
    ? (De = t[47])
    : ((De = (0, Q.jsx)(`span`, {
        className: `truncate text-base font-semibold text-default`,
        children: N,
      })),
      (t[46] = N),
      (t[47] = De));
  let R;
  t[48] !== A || t[49] !== a
    ? ((R = A
        ? (0, Q.jsx)(D, {
            tooltipContent: a.formatMessage({
              id: `chatgptConversations.gpts.mine.draft`,
              defaultMessage: `Draft`,
              description: `Unpublished GPT; migration requires a published version`,
            }),
            children: (0, Q.jsx)(`span`, {
              className: `size-1.5 shrink-0 rounded-full bg-text-tertiary/30`,
            }),
          })
        : null),
      (t[48] = A),
      (t[49] = a),
      (t[50] = R))
    : (R = t[50]);
  let z;
  t[51] !== De || t[52] !== R
    ? ((z = (0, Q.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [De, R],
      })),
      (t[51] = De),
      (t[52] = R),
      (t[53] = z))
    : (z = t[53]);
  let B;
  t[54] === n.gizmo.display.description
    ? (B = t[55])
    : ((B = (0, Q.jsx)(`p`, {
        className: `min-h-5 truncate text-sm text-secondary`,
        children: n.gizmo.display.description,
      })),
      (t[54] = n.gizmo.display.description),
      (t[55] = B));
  let V;
  t[56] !== z || t[57] !== B
    ? ((V = (0, Q.jsxs)(`div`, {
        className: `min-w-0 flex-1`,
        children: [z, B],
      })),
      (t[56] = z),
      (t[57] = B),
      (t[58] = V))
    : (V = t[58]);
  let H;
  t[59] !== N || t[60] !== we || t[61] !== I || t[62] !== L || t[63] !== V
    ? ((H = (0, Q.jsxs)(`button`, {
        type: `button`,
        "aria-label": N,
        className: `flex min-w-0 flex-1 cursor-interaction items-center gap-3 text-start select-none`,
        disabled: we,
        onClick: I,
        children: [L, V],
      })),
      (t[59] = N),
      (t[60] = we),
      (t[61] = I),
      (t[62] = L),
      (t[63] = V),
      (t[64] = H))
    : (H = t[64]);
  let U;
  t[65] !== r || t[66] !== n
    ? ((U = (0, Q.jsx)(`div`, {
        className: `hidden w-50 shrink-0 @2xl:block`,
        children: (0, Q.jsx)(qe, { resource: n, account: r }),
      })),
      (t[65] = r),
      (t[66] = n),
      (t[67] = U))
    : (U = t[67]);
  let W;
  t[68] !== H || t[69] !== U
    ? ((W = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 basis-full items-center gap-6 @lg:basis-auto`,
        children: [H, U],
      })),
      (t[68] = H),
      (t[69] = U),
      (t[70] = W))
    : (W = t[70]);
  let G;
  t[71] !== r || t[72] !== n
    ? ((G = (0, Q.jsx)(`div`, {
        className: `basis-full @2xl:hidden`,
        children: (0, Q.jsx)(qe, { resource: n, account: r }),
      })),
      (t[71] = r),
      (t[72] = n),
      (t[73] = G))
    : (G = t[73]);
  let K;
  t[74] === Ce
    ? (K = t[75])
    : ((K = (0, Q.jsx)(`div`, {
        className: `flex w-34.25 shrink-0 justify-end`,
        children: Ce,
      })),
      (t[74] = Ce),
      (t[75] = K));
  let q;
  t[76] !== r ||
  t[77] !== P ||
  t[78] !== de ||
  t[79] !== k ||
  t[80] !== n.gizmo.id ||
  t[81] !== i ||
  t[82] !== ge
    ? ((q =
        de && P && k != null
          ? (0, Q.jsx)(D, {
              tooltipContent: ge,
              children: (0, Q.jsx)(ee, {
                type: `button`,
                "aria-label": ge,
                color: `ghostActive`,
                size: `entityHeader`,
                onClick: () =>
                  C(i, et, { pluginId: k, gizmoId: n.gizmo.id, account: r }),
                children: (0, Q.jsx)(he, {}),
              }),
            })
          : null),
      (t[76] = r),
      (t[77] = P),
      (t[78] = de),
      (t[79] = k),
      (t[80] = n.gizmo.id),
      (t[81] = i),
      (t[82] = ge),
      (t[83] = q))
    : (q = t[83]);
  let J;
  t[84] !== F || t[85] !== ve || t[86] !== b || t[87] !== fe
    ? ((J = fe
        ? (0, Q.jsx)(D, {
            tooltipContent: ve,
            children: (0, Q.jsx)(`span`, {
              className: `inline-flex rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring`,
              children: (0, Q.jsx)(ee, {
                "aria-label": ve,
                color: `ghostActive`,
                size: `entityHeader`,
                disabled: b,
                onClick: F,
                children: (0, Q.jsx)(ae, {}),
              }),
            }),
          })
        : null),
      (t[84] = F),
      (t[85] = ve),
      (t[86] = b),
      (t[87] = fe),
      (t[88] = J))
    : (J = t[88]);
  let Y;
  t[89] !== be || t[90] !== k || t[91] !== n || t[92] !== i || t[93] !== pe
    ? ((Y = pe
        ? (0, Q.jsx)(D, {
            tooltipContent:
              k == null
                ? be
                : (0, Q.jsx)(_, {
                    id: `chatgptConversations.gpts.mine.deleteMigratedTooltip`,
                    defaultMessage: `This GPT has been migrated to a plugin and can no longer be deleted`,
                    description: `Explains why the delete action is disabled for a migrated GPT`,
                  }),
            children: (0, Q.jsx)(`span`, {
              className: `ms-auto inline-flex rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring`,
              role: k == null ? void 0 : `group`,
              "aria-label": k == null ? void 0 : be,
              "aria-disabled": k != null || void 0,
              tabIndex: k == null ? void 0 : 0,
              children: (0, Q.jsx)(ee, {
                "aria-label": be,
                disabled: k != null,
                color: `ghostActive`,
                size: `entityHeader`,
                onClick: () => C(i, $e, { resource: n }),
                children: (0, Q.jsx)(ue, { className: `text-danger` }),
              }),
            }),
          })
        : null),
      (t[89] = be),
      (t[90] = k),
      (t[91] = n),
      (t[92] = i),
      (t[93] = pe),
      (t[94] = Y))
    : (Y = t[94]);
  let X;
  t[95] !== q || t[96] !== J || t[97] !== Y
    ? ((X = (0, Q.jsxs)(`div`, {
        className: `flex w-18 shrink-0 items-center`,
        children: [q, J, Y],
      })),
      (t[95] = q),
      (t[96] = J),
      (t[97] = Y),
      (t[98] = X))
    : (X = t[98]);
  let Ne;
  t[99] !== K || t[100] !== X
    ? ((Ne = (0, Q.jsxs)(`div`, {
        className: `ms-auto flex w-55.25 shrink-0 items-center justify-end gap-3`,
        children: [K, X],
      })),
      (t[99] = K),
      (t[100] = X),
      (t[101] = Ne))
    : (Ne = t[101]);
  let Pe;
  return (
    t[102] !== W || t[103] !== G || t[104] !== Ne
      ? ((Pe = (0, Q.jsxs)(`div`, {
          role: `listitem`,
          className: `flex flex-wrap items-center gap-x-6 gap-y-3 py-4 @lg:flex-nowrap`,
          children: [W, G, Ne],
        })),
        (t[102] = W),
        (t[103] = G),
        (t[104] = Ne),
        (t[105] = Pe))
      : (Pe = t[105]),
    Pe
  );
}
var Ze, Q, Qe, $e, et;
function tt() {
  return (tt = e(() => {
    ((Ze = pe()),
      De(),
      M(),
      v(),
      O(),
      i(),
      b(),
      W(),
      ze(),
      Ge(),
      Be(),
      P(),
      we(),
      y(),
      L(),
      ge(),
      _e(),
      d(),
      x(),
      xe(),
      m(),
      u(),
      Ye(),
      (Q = A()),
      n(),
      (Qe = w(
        async () =>
          (
            await S(
              async () => {
                let { GptPluginMigrationDialog: e } = await import(
                  `./dialog-94696624e2ef.js`
                );
                return { GptPluginMigrationDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
              import.meta.url,
            )
          ).GptPluginMigrationDialog,
      )),
      ($e = w(
        async () =>
          (
            await S(
              async () => {
                let { MyGptDeleteDialog: e } = await import(
                  `./my-gpt-delete-dialog-c4b88949c618.js`
                );
                return { MyGptDeleteDialog: e };
              },
              __vite__mapDeps([13, 1, 2, 3]),
              import.meta.url,
            )
          ).MyGptDeleteDialog,
      )),
      (et = w(
        async () =>
          (
            await S(
              async () => {
                let { MyGptSharingDialog: e } = await import(
                  `./my-gpt-sharing-dialog-6961fd85ae00.js`
                );
                return { MyGptSharingDialog: e };
              },
              __vite__mapDeps([14, 1, 2, 3, 4, 5]),
              import.meta.url,
            )
          ).MyGptSharingDialog,
      )));
  }))();
}
function nt() {
  let e = (0, ct.c)(8),
    t = le(s),
    n = ne(`2160578039`),
    r = c(`2160578039`),
    { accountId: i } = o(),
    l;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { preview: !1 }), (e[0] = l))
    : (l = e[0]);
  let { data: u, isError: d } = B(void 0, l);
  if (r) {
    let t;
    return (
      e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(Pe, {})), (e[1] = t))
        : (t = e[1]),
      t
    );
  }
  if (!n) {
    let t;
    return (
      e[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(a, { to: ce, replace: !0 })), (e[2] = t))
        : (t = e[2]),
      t
    );
  }
  if (d) {
    let n;
    return (
      e[3] === t.queryClient
        ? (n = e[4])
        : ((n = (0, $.jsx)(q, {
            onRetry: () =>
              void t.queryClient.refetchQueries({
                queryKey: [`accounts`, `check`],
              }),
          })),
          (e[3] = t.queryClient),
          (e[4] = n)),
      n
    );
  }
  let f;
  return (
    e[5] !== u || e[6] !== i
      ? ((f =
          u == null || u.id !== i
            ? (0, $.jsx)(Pe, {})
            : (0, $.jsx)(rt, { account: u }, u.id)),
        (e[5] = u),
        (e[6] = i),
        (e[7] = f))
      : (f = e[7]),
    f
  );
}
function rt(e) {
  let t = (0, ct.c)(59),
    { account: n } = e,
    r = ve(p),
    i = fe(`(width < 48rem)`),
    a = te(),
    [o, s] = (0, ut.useState)(`mine`),
    c;
  t[0] !== n.id || t[1] !== o
    ? ((c = [`chatgpt-gizmos`, n.id, `my-gpts`, o]),
      (t[0] = n.id),
      (t[1] = o),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === o
    ? (l = t[4])
    : ((l = (e) => {
        let { pageParam: t, signal: n } = e;
        return Le({ cutId: o, cursor: t, limit: 20, signal: n });
      }),
      (t[3] = o),
      (t[4] = l));
  let u;
  t[5] !== c || t[6] !== l
    ? ((u = {
        queryKey: c,
        initialPageParam: void 0,
        staleTime: re.ONE_MINUTE,
        getNextPageParam: st,
        queryFn: l,
      }),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u))
    : (u = t[7]);
  let {
      data: d,
      isPending: m,
      refetch: h,
      fetchNextPage: g,
      hasNextPage: v,
      isFetchingNextPage: y,
      isFetchNextPageError: b,
    } = f(u),
    x;
  if (
    t[8] !== n ||
    t[9] !== o ||
    t[10] !== d ||
    t[11] !== g ||
    t[12] !== v ||
    t[13] !== b ||
    t[14] !== y ||
    t[15] !== m ||
    t[16] !== h
  ) {
    let e = (0, lt.default)(d?.pages.flatMap(at) ?? [], it);
    if (m) {
      let e;
      (t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Pe, {})), (t[18] = e))
        : (e = t[18]),
        (x = e));
    } else if (d == null) {
      let e;
      (t[19] === h
        ? (e = t[20])
        : ((e = (0, $.jsx)(q, { onRetry: () => void h() })),
          (t[19] = h),
          (t[20] = e)),
        (x = e));
    } else {
      let r;
      t[21] === n
        ? (r = t[22])
        : ((r = (e) => (0, $.jsx)(Xe, { resource: e, account: n }, e.gizmo.id)),
          (t[21] = n),
          (t[22] = r));
      let i = (0, $.jsx)(`div`, {
          role: `list`,
          className: `@container flex flex-col`,
          children: e.map(r),
        }),
        a =
          e.length === 0 && !v
            ? (0, $.jsx)(`p`, {
                className: `py-6 text-sm text-secondary select-none`,
                children:
                  o === `shared_with_me`
                    ? (0, $.jsx)(_, {
                        id: `chatgptConversations.gpts.mine.sharedEmpty`,
                        defaultMessage: `No GPTs have been shared with you yet`,
                        description: `Empty state in the Shared with me tab when no GPTs have been shared with the current user`,
                      })
                    : (0, $.jsx)(_, {
                        id: `chatgptConversations.gpts.mine.empty`,
                        defaultMessage: `No GPTs here yet`,
                        description: `Empty state in the Created by me tab when the current user has no GPTs`,
                      }),
              })
            : null,
        s;
      t[23] !== g || t[24] !== v || t[25] !== b || t[26] !== y
        ? ((s = v
            ? (0, $.jsx)(`div`, {
                className: `flex justify-center`,
                children: (0, $.jsx)(ee, {
                  color: `secondary`,
                  loading: y,
                  onClick: () => void g(),
                  children: b
                    ? (0, $.jsx)(_, {
                        id: `chatgptConversations.gpts.mine.retryMore`,
                        defaultMessage: `Try again`,
                        description: `Retry loading the next page of My GPTs`,
                      })
                    : (0, $.jsx)(_, {
                        id: `chatgptConversations.gpts.mine.loadMore`,
                        defaultMessage: `Load more`,
                        description: `Load the next page of created or shared GPTs`,
                      }),
                }),
              })
            : null),
          (t[23] = g),
          (t[24] = v),
          (t[25] = b),
          (t[26] = y),
          (t[27] = s))
        : (s = t[27]);
      let c;
      (t[28] !== i || t[29] !== a || t[30] !== s
        ? ((c = (0, $.jsxs)($.Fragment, { children: [i, a, s] })),
          (t[28] = i),
          (t[29] = a),
          (t[30] = s),
          (t[31] = c))
        : (c = t[31]),
        (x = c));
    }
    ((t[8] = n),
      (t[9] = o),
      (t[10] = d),
      (t[11] = g),
      (t[12] = v),
      (t[13] = b),
      (t[14] = y),
      (t[15] = m),
      (t[16] = h),
      (t[17] = x));
  } else x = t[17];
  let S;
  t[32] !== n.structure || t[33] !== o || t[34] !== a
    ? ((S =
        n.structure === `workspace`
          ? (0, $.jsx)(F, {
              variant: `underline`,
              ariaLabel: a.formatMessage({
                id: `chatgptConversations.gpts.mine.tabs`,
                defaultMessage: `My GPTs`,
                description: `Navigation between GPTs created by the user and GPTs shared with them`,
              }),
              selectedKey: o,
              onSelect: s,
              tabs: [
                {
                  key: `mine`,
                  name: (0, $.jsx)(_, {
                    id: `chatgptConversations.gpts.mine.created`,
                    defaultMessage: `Created by me`,
                    description: `Tab for GPTs owned by the current user`,
                  }),
                },
                {
                  key: `shared_with_me`,
                  name: (0, $.jsx)(_, {
                    id: `chatgptConversations.gpts.mine.shared`,
                    defaultMessage: `Shared with me`,
                    description: `Tab for GPTs shared with the current workspace member`,
                  }),
                },
              ],
            })
          : void 0),
      (t[32] = n.structure),
      (t[33] = o),
      (t[34] = a),
      (t[35] = S))
    : (S = t[35]);
  let C = S,
    w;
  t[36] === r
    ? (w = t[37])
    : ((w = r
        ? null
        : (0, $.jsx)(Te.HeaderToolbar, {
            children: (0, $.jsx)(Te.HeaderToolbar.Actions, {
              children: (0, $.jsx)(Fe, {}),
            }),
          })),
      (t[36] = r),
      (t[37] = w));
  let T;
  t[38] === w
    ? (T = t[39])
    : ((T = (0, $.jsx)(Te.Header, {
        className: `flex shrink-0 px-panel`,
        children: w,
      })),
      (t[38] = w),
      (t[39] = T));
  let E = r ? `sticky` : `page`,
    ne = r ? `extraWide` : `default`,
    D;
  t[40] === r
    ? (D = t[41])
    : ((D = r
        ? (0, $.jsx)(z, { search: null, actions: (0, $.jsx)(Fe, {}) })
        : void 0),
      (t[40] = r),
      (t[41] = D));
  let O, ie;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, $.jsx)(_, {
        id: `chatgptConversations.gpts.mine.title`,
        defaultMessage: `My GPTs`,
        description: `Page containing GPTs created by or shared with the current user`,
      })),
      (ie = (0, $.jsx)(Ie, { showMigrationAction: !1 })),
      (t[42] = O),
      (t[43] = ie))
    : ((O = t[42]), (ie = t[43]));
  let k = r && i,
    A = r ? C : void 0,
    j;
  t[44] !== C || t[45] !== r
    ? ((j =
        !r && C != null ? (0, $.jsx)(R, { inset: !1, children: C }) : void 0),
      (t[44] = C),
      (t[45] = r),
      (t[46] = j))
    : (j = t[46]);
  let M;
  t[47] !== x ||
  t[48] !== r ||
  t[49] !== k ||
  t[50] !== A ||
  t[51] !== j ||
  t[52] !== E ||
  t[53] !== ne ||
  t[54] !== D
    ? ((M = (0, $.jsx)(K, {
        className: `flex h-full w-full flex-1 flex-col gap-8`,
        children: (0, $.jsx)(I, {
          animateContentLayout: !1,
          headerVariant: `compact`,
          headerPlacement: E,
          collapseHeaderOnScroll: r,
          contentWidth: ne,
          headerAction: D,
          title: O,
          banner: ie,
          bannerAfterHeader: k,
          stickyControls: A,
          controls: j,
          children: x,
        }),
      })),
      (t[47] = x),
      (t[48] = r),
      (t[49] = k),
      (t[50] = A),
      (t[51] = j),
      (t[52] = E),
      (t[53] = ne),
      (t[54] = D),
      (t[55] = M))
    : (M = t[55]);
  let ae;
  return (
    t[56] !== M || t[57] !== T
      ? ((ae = (0, $.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface text-default`,
          children: [T, M],
        })),
        (t[56] = M),
        (t[57] = T),
        (t[58] = ae))
      : (ae = t[58]),
    ae
  );
}
function it(e) {
  return e.gizmo.id;
}
function at(e) {
  return e.list.items.map(ot);
}
function ot(e) {
  return e.resource;
}
function st(e) {
  return e.list.cursor ?? void 0;
}
var ct, lt, ut, $;
function dt() {
  return (dt = e(() => {
    ((ct = pe()),
      de(),
      (lt = t(N(), 1)),
      M(),
      (ut = k()),
      v(),
      O(),
      U(),
      b(),
      X(),
      J(),
      Y(),
      Ne(),
      P(),
      be(),
      y(),
      V(),
      H(),
      Ce(),
      h(),
      m(),
      E(),
      G(),
      u(),
      l(),
      tt(),
      ($ = A()));
  }))();
}
dt();
export { nt as MyGptsPage };
//# sourceMappingURL=my-gpts-page-607ff13fd92a.js.map
