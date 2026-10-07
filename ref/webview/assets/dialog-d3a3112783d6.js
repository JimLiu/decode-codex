import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $k as r,
  ADt as i,
  C5 as a,
  Cin as o,
  G8 as s,
  GDt as c,
  GJt as l,
  HMt as u,
  Hcn as d,
  IKt as f,
  KDt as p,
  KJt as m,
  KS as h,
  KUt as g,
  ME as _,
  MKt as v,
  Nin as y,
  Oin as b,
  P3 as x,
  PE as S,
  Q3 as C,
  QT as w,
  R5t as T,
  RKt as E,
  Rin as D,
  US as O,
  Ucn as k,
  WDt as A,
  WMt as j,
  XT as M,
  Y5t as N,
  YS as P,
  ZRt as F,
  ZS as ee,
  _7t as te,
  ajt as ne,
  cC as I,
  cfn as re,
  cjt as L,
  dDt as ie,
  dYt as ae,
  eA as R,
  eC as oe,
  eln as z,
  f7t as B,
  f9 as V,
  i6 as se,
  i9t as H,
  ikt as U,
  j5 as ce,
  kAt as le,
  kDt as ue,
  kdn as de,
  l8 as fe,
  m7t as pe,
  mkt as W,
  oC as me,
  pC as G,
  pDt as K,
  r9t as q,
  sfn as J,
  tC as he,
  uYt as ge,
  udn as _e,
  vtt as ve,
  y7t as ye,
} from "./app-shared-122c56612a72.js";
import {
  $fn as be,
  B0t as xe,
  GR as Se,
  Gpn as Ce,
  Ipn as we,
  Mpn as Te,
  Opn as Ee,
  Ppn as De,
  Qfn as Oe,
  Tmn as ke,
  Uln as Ae,
  Vln as je,
  WR as Me,
  Wpn as Ne,
  XFt as Pe,
  YFt as Fe,
  axn as Ie,
  eyn as Le,
  mln as Re,
  nZt as ze,
  nz as Be,
  q0t as Ve,
  rz as He,
  sxn as Ue,
  tZt as We,
  tyn as Ge,
  vln as Ke,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as qe,
  t as Je,
} from "./workspace-team-recipient-suggestions-84253aeb11f2.js";
import {
  a as Ye,
  i as Xe,
  r as Ze,
} from "./use-workspace-users-ee9dc4da333e.js";
import { n as Qe, t as $e } from "./dialog-shell-a08fd04a0163.js";
import { n as et, t as tt } from "./linkedin-106908054055.js";
import {
  a as nt,
  c as Y,
  i as rt,
  l as it,
  n as at,
  o as ot,
  r as st,
  s as ct,
  t as lt,
} from "./model-9532068fbeea.js";
import { n as ut, t as dt } from "./permission-dropdown-7ee77a60d140.js";
import { n as ft, t as pt } from "./twitter-a07b5b990006.js";
function mt(e) {
  "use forget";
  let t = (0, gt.c)(2),
    { role: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r =
          n === `edit`
            ? (0, _t.jsx)(y, {
                id: `chatgptProjectSharing.canEdit`,
                defaultMessage: `Can edit`,
                description: `Permission label in project sharing; collaborators can chat, add and remove files, and edit project instructions`,
              })
            : (0, _t.jsx)(y, {
                id: `chatgptProjectSharing.canChat`,
                defaultMessage: `Can chat`,
                description: `Permission label in project sharing; collaborators can view project content and chat, but cannot edit project instructions or sources`,
              })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function ht(e) {
  "use forget";
  let t = (0, gt.c)(4),
    { access: n, workspaceName: r } = e;
  if (n === `link`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, _t.jsx)(y, {
            id: `chatgptProjectSharing.anyoneWithLink`,
            defaultMessage: `Anyone with a link`,
            description: `Project sharing audience option allowing anyone who has the project link to join with chat access`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `workspace_link`) {
    let e;
    return (
      t[1] === r
        ? (e = t[2])
        : ((e = (0, _t.jsx)(y, {
            id: `chatgptProjectSharing.workspaceWithLink`,
            defaultMessage: `Anyone at {workspaceName} with the link`,
            description: `Project sharing audience option allowing members of the named workspace to join with chat access; workspaceName is the workspace display name`,
            values: { workspaceName: r },
          })),
          (t[1] = r),
          (t[2] = e)),
      e
    );
  }
  let i;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, _t.jsx)(y, {
          id: `chatgptProjectSharing.invitedOnly`,
          defaultMessage: `Only those invited`,
          description: `Project sharing audience option that restricts access to existing members and people or groups explicitly invited`,
        })),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
var gt, _t;
function vt() {
  return (vt = e(() => {
    ((gt = J()), b(), (_t = z()));
  }))();
}
function yt(e) {
  "use forget";
  let t = (0, xt.c)(19),
    {
      disabled: n,
      editDisabled: r,
      role: i,
      onChange: a,
      onRemoveAccess: o,
    } = e,
    s = r !== void 0 && r,
    c = D(),
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = c.formatMessage({
        id: `chatgptProjectSharing.canChatDescription`,
        defaultMessage: `Chat and view project content`,
        description: `Description under Can chat in the project sharing permissions menu, explaining that the collaborator can read project content and chat without editing it`,
      })),
      (t[0] = c),
      (t[1] = l));
  let u;
  t[2] === l
    ? (u = t[3])
    : ((u = { value: `chat`, description: l }), (t[2] = l), (t[3] = u));
  let d;
  t[4] === c
    ? (d = t[5])
    : ((d = c.formatMessage({
        id: `chatgptProjectSharing.canEditDescription`,
        defaultMessage: `Chat and edit project content`,
        description: `Description under Can edit in the project sharing permissions menu, explaining that the collaborator can chat and modify project content`,
      })),
      (t[4] = c),
      (t[5] = d));
  let f;
  t[6] !== s || t[7] !== d
    ? ((f = { value: `edit`, disabled: s, description: d }),
      (t[6] = s),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] !== u || t[10] !== f
    ? ((p = [u, f]), (t[9] = u), (t[10] = f), (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, St.jsx)(y, {
        id: `chatgptProjectSharing.removeMember`,
        defaultMessage: `Remove from project`,
        description: `Menu action to remove a collaborator or group from the project after confirmation`,
      })),
      (t[12] = m))
    : (m = t[12]);
  let h;
  return (
    t[13] !== n || t[14] !== a || t[15] !== o || t[16] !== i || t[17] !== p
      ? ((h = (0, St.jsx)(dt, {
          disabled: n,
          options: p,
          renderLabel: bt,
          removeLabel: m,
          value: i,
          onChange: a,
          onRemoveAccess: o,
        })),
        (t[13] = n),
        (t[14] = a),
        (t[15] = o),
        (t[16] = i),
        (t[17] = p),
        (t[18] = h))
      : (h = t[18]),
    h
  );
}
function bt(e) {
  return (0, St.jsx)(mt, { role: e });
}
var xt, St;
function Ct() {
  return (Ct = e(() => {
    ((xt = J()), b(), ut(), vt(), (St = z()));
  }))();
}
function wt(e) {
  "use forget";
  let t = (0, Dt.c)(59),
    {
      canManage: n,
      canShareWorkspaceLink: r,
      currentUserId: i,
      disabled: a,
      isWorkspace: o,
      project: c,
      workspaceName: l,
      onChange: u,
    } = e,
    d;
  t[0] === c.gizmo.sharing?.subjects
    ? (d = t[1])
    : ((d = c.gizmo.sharing?.subjects ?? []),
      (t[0] = c.gizmo.sharing?.subjects),
      (t[1] = d));
  let f = d,
    p;
  t[2] === f ? (p = t[3]) : ((p = at(f)), (t[2] = f), (t[3] = p));
  let m = p,
    h = c.has_tpp_conversation === !0,
    g = c.gizmo.author,
    v = g.display_name || g.user_email || g.user_id,
    b;
  t[4] === i ? (b = t[5]) : ((b = i?.split(`__`)[0]), (t[4] = i), (t[5] = b));
  let S = b,
    C;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { value: `private`, icon: (0, X.jsx)(ce, {}) }), (t[6] = C))
    : (C = t[6]);
  let w;
  if (t[7] !== m || t[8] !== r || t[9] !== h || t[10] !== o) {
    if (((w = [C]), o && (r || m === `workspace_link`))) {
      let e = h && m === `private`,
        n;
      t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, X.jsx)(x, {})), (t[12] = n))
        : (n = t[12]);
      let r;
      (t[13] === e
        ? (r = t[14])
        : ((r = { value: `workspace_link`, disabled: e, icon: n }),
          (t[13] = e),
          (t[14] = r)),
        w.push(r));
    }
    if (!o) {
      let e = h && m !== `link`,
        n;
      t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, X.jsx)(s, {})), (t[15] = n))
        : (n = t[15]);
      let r;
      (t[16] === e
        ? (r = t[17])
        : ((r = { value: `link`, disabled: e, icon: n }),
          (t[16] = e),
          (t[17] = r)),
        w.push(r));
    }
    ((t[7] = m), (t[8] = r), (t[9] = h), (t[10] = o), (t[11] = w));
  } else w = t[11];
  let T;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, X.jsx)(`h3`, {
        className: `text-sm font-normal text-secondary select-none`,
        children: (0, X.jsx)(y, {
          id: `shareDialog.whoHasAccess`,
          defaultMessage: `Who has access`,
          description: `Heading above the audience, people, groups, and permissions in a share dialog`,
        }),
      })),
      (t[18] = T))
    : (T = t[18]);
  let E = w.find((e) => e.value === m)?.icon,
    D;
  t[19] === E
    ? (D = t[20])
    : ((D = (0, X.jsx)(`span`, {
        className: `flex size-6 shrink-0 items-center justify-center`,
        children: E,
      })),
      (t[19] = E),
      (t[20] = D));
  let O;
  t[21] !== m ||
  t[22] !== w ||
  t[23] !== n ||
  t[24] !== a ||
  t[25] !== u ||
  t[26] !== l
    ? ((O = n
        ? (0, X.jsx)(me, {
            align: `start`,
            contentWidth: `menu`,
            disabled: a,
            surface: `chatgpt`,
            triggerButton: (0, X.jsxs)(_, {
              color: `ghostActive`,
              disabled: a,
              size: `inline`,
              allowShrink: !0,
              children: [
                (0, X.jsx)(M, {
                  disabled: m === `private`,
                  tooltipContent: (0, X.jsx)(y, {
                    id: `chatgptProjectSharing.linkRole`,
                    defaultMessage: `Shared links give chat-only access. Users can be upgraded to edit access after joining.`,
                    description: `Tooltip on project link access explaining that links grant chat-only permission and owners can upgrade individual members later`,
                  }),
                  children: (0, X.jsx)(`span`, {
                    className: `truncate text-sm`,
                    children: (0, X.jsx)(ht, { access: m, workspaceName: l }),
                  }),
                }),
                (0, X.jsx)(se, { className: `text-secondary` }),
              ],
            }),
            children: (0, X.jsx)(I.RadioGroup, {
              value: m,
              onValueChange: (e) => {
                let t = w.find((t) => t.value === e);
                t != null &&
                  !a &&
                  !t.disabled &&
                  t.value !== m &&
                  u({ type: `access`, access: t.value });
              },
              children: w.map((e) =>
                (0, X.jsx)(
                  I.RadioItem,
                  {
                    disabled: a || e.disabled,
                    icon: e.icon,
                    value: e.value,
                    variant: `chatgpt`,
                    children: (0, X.jsx)(ht, {
                      access: e.value,
                      workspaceName: l,
                    }),
                  },
                  e.value,
                ),
              ),
            }),
          })
        : (0, X.jsx)(M, {
            tooltipContent: (0, X.jsx)(y, {
              id: `chatgptProjectSharing.ownerOnly`,
              defaultMessage: `Only the owner can change permissions`,
              description: `Help in a collaborator's project sharing dialog explaining why access and member roles cannot be changed`,
            }),
            children: (0, X.jsx)(`span`, {
              className: `truncate text-sm select-none`,
              children: (0, X.jsx)(ht, { access: m, workspaceName: l }),
            }),
          })),
      (t[21] = m),
      (t[22] = w),
      (t[23] = n),
      (t[24] = a),
      (t[25] = u),
      (t[26] = l),
      (t[27] = O))
    : (O = t[27]);
  let k;
  t[28] !== D || t[29] !== O
    ? ((k = (0, X.jsxs)(`div`, {
        className: `flex min-h-9 items-center gap-2`,
        children: [D, O],
      })),
      (t[28] = D),
      (t[29] = O),
      (t[30] = k))
    : (k = t[30]);
  let A;
  t[31] !== g.user_id || t[32] !== S || t[33] !== v
    ? ((A =
        g.user_id.split(`__`)[0] === S
          ? (0, X.jsx)(y, {
              id: `chatgptProjectSharing.currentUser`,
              defaultMessage: `{name} <secondary>(you)</secondary>`,
              description: `Member name in project sharing when this row represents the current user; name is their display name or email, and secondary marks the parenthetical annotation`,
              values: { name: v, secondary: Et },
            })
          : v),
      (t[31] = g.user_id),
      (t[32] = S),
      (t[33] = v),
      (t[34] = A))
    : (A = t[34]);
  let j;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, X.jsx)(`span`, {
        className: `px-3 text-sm select-none`,
        children: (0, X.jsx)(y, {
          id: `chatgptProjectSharing.owner`,
          defaultMessage: `Owner`,
          description: `Permission label beside the project creator in the sharing dialog`,
        }),
      })),
      (t[35] = j))
    : (j = t[35]);
  let N;
  t[36] !== g.user_id || t[37] !== v || t[38] !== A
    ? ((N = (0, X.jsx)(Be, {
        avatarLabel: v,
        colorKey: g.user_id,
        label: A,
        size: `compact`,
        trailingContent: j,
      })),
      (t[36] = g.user_id),
      (t[37] = v),
      (t[38] = A),
      (t[39] = N))
    : (N = t[39]);
  let P;
  if (
    t[40] !== n ||
    t[41] !== a ||
    t[42] !== h ||
    t[43] !== o ||
    t[44] !== S ||
    t[45] !== u ||
    t[46] !== f
  ) {
    let e;
    (t[48] !== n ||
    t[49] !== a ||
    t[50] !== h ||
    t[51] !== o ||
    t[52] !== S ||
    t[53] !== u
      ? ((e = (e) => {
          if (e.type === 3 || e.type === 4) return null;
          let t = e.capabilities.can_write ? `edit` : `chat`,
            r = ct(e),
            i = e.type === 1 && e.user_id.split(`__`)[0] === S,
            s = r;
          return (
            e.type === 2 && e.is_scim_managed
              ? (s = (0, X.jsxs)(`span`, {
                  className: `flex min-w-0 items-center gap-2`,
                  children: [
                    (0, X.jsx)(`span`, { className: `truncate`, children: r }),
                    (0, X.jsx)(Fe, {
                      className: `shrink-0`,
                      variant: `outline`,
                      children: (0, X.jsx)(y, {
                        id: `chatgptProjectSharing.scimManaged`,
                        defaultMessage: `SCIM`,
                        description: `Badge beside a project sharing group managed by directory synchronization; SCIM is the standard for automated identity provisioning`,
                      }),
                    }),
                  ],
                }))
              : i
                ? (s = (0, X.jsx)(y, {
                    id: `chatgptProjectSharing.currentUser`,
                    defaultMessage: `{name} <secondary>(you)</secondary>`,
                    description: `Member name in project sharing when this row represents the current user; name is their display name or email, and secondary marks the parenthetical annotation`,
                    values: { name: r, secondary: Tt },
                  }))
                : e.type === 10 &&
                  (s = (0, X.jsx)(`span`, {
                    className: `text-secondary`,
                    children: o
                      ? r
                      : (0, X.jsx)(y, {
                          id: `chatgptProjectSharing.inviteSent`,
                          defaultMessage: `{email} (invite sent)`,
                          description: `Email row in a personal project's sharing dialog for a pending invitation; email is the invited address and the annotation indicates it has not yet been accepted`,
                          values: { email: r },
                        }),
                  })),
            (0, X.jsx)(
              Be,
              {
                avatarLabel: r,
                colorKey: e.type === 1 ? e.user_id : void 0,
                label: s,
                size: `compact`,
                trailingContent: n
                  ? (0, X.jsx)(yt, {
                      disabled: a,
                      editDisabled: h && t !== `edit`,
                      role: t,
                      onChange: (n) => {
                        n !== t && u({ type: `role`, subject: e, role: n });
                      },
                      onRemoveAccess: () => u({ type: `remove`, subject: e }),
                    })
                  : (0, X.jsx)(`span`, {
                      className: `px-3 text-sm select-none`,
                      children: (0, X.jsx)(mt, { role: t }),
                    }),
              },
              Y(e),
            )
          );
        }),
        (t[48] = n),
        (t[49] = a),
        (t[50] = h),
        (t[51] = o),
        (t[52] = S),
        (t[53] = u),
        (t[54] = e))
      : (e = t[54]),
      (P = f.map(e)),
      (t[40] = n),
      (t[41] = a),
      (t[42] = h),
      (t[43] = o),
      (t[44] = S),
      (t[45] = u),
      (t[46] = f),
      (t[47] = P));
  } else P = t[47];
  let F;
  return (
    t[55] !== N || t[56] !== P || t[57] !== k
      ? ((F = (0, X.jsxs)(`section`, {
          className: `flex flex-col gap-2`,
          children: [
            T,
            (0, X.jsxs)(`div`, {
              className: `flex max-h-56 flex-col gap-1 overflow-y-auto overscroll-contain pb-1`,
              children: [k, N, P],
            }),
          ],
        })),
        (t[55] = N),
        (t[56] = P),
        (t[57] = k),
        (t[58] = F))
      : (F = t[58]),
    F
  );
}
function Tt(e) {
  return (0, X.jsx)(
    `span`,
    { className: `text-secondary`, children: e },
    `current-user`,
  );
}
function Et(e) {
  return (0, X.jsx)(
    `span`,
    { className: `text-secondary`, children: e },
    `current-user`,
  );
}
var Dt, X;
function Ot() {
  return (Ot = e(() => {
    ((Dt = J()),
      b(),
      Pe(),
      S(),
      G(),
      ve(),
      w(),
      He(),
      vt(),
      nt(),
      Ct(),
      (X = z()));
  }))();
}
function kt(e) {
  "use forget";
  let t = (0, At.c)(39),
    { action: n, onClose: r, onConfirm: i } = e,
    a = Ke(),
    s;
  t[0] !== n.label || t[1] !== n.type
    ? ((s =
        n.type === `library`
          ? (0, Z.jsx)(y, {
              id: `chatgptProjectSharing.confirmLibrary.title`,
              defaultMessage: `Share project?`,
              description: `Title of the confirmation shown before sharing a private project with Library source files`,
            })
          : (0, Z.jsx)(y, {
              id: `chatgptProjectSharing.confirmRemove.title`,
              defaultMessage: `Remove {name} from this project?`,
              description: `Confirmation title before removing a collaborator or group from a project; name is their display name or email`,
              values: { name: n.label },
            })),
      (t[0] = n.label),
      (t[1] = n.type),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] !== n.type || t[4] !== a
    ? ((c =
        n.type === `library` && a
          ? (0, Z.jsx)(y, {
              id: `chatgptProjectSharing.confirmLibrary.description.space`,
              defaultMessage: `Sharing removes Space files from this project's sources. The files remain in your Space, but shared projects can't access them.`,
              description: `Warning before sharing a project: Space-backed files are detached from the project, not deleted from the user's Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })
          : null),
      (t[3] = n.type),
      (t[4] = a),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] !== n.type || t[7] !== a
    ? ((l =
        n.type === `library` && !a
          ? (0, Z.jsx)(y, {
              id: `chatgptProjectSharing.confirmLibrary.description`,
              defaultMessage: `Sharing removes Library files from this project's sources. The files remain in your Library, but shared projects cannot access them.`,
              description: `Warning before sharing a project: Library-backed files are detached from the project, not deleted from the user's Library`,
            })
          : null),
      (t[6] = n.type),
      (t[7] = a),
      (t[8] = l))
    : (l = t[8]);
  let u;
  t[9] === n.type
    ? (u = t[10])
    : ((u =
        n.type === `library`
          ? null
          : (0, Z.jsx)(y, {
              id: `chatgptProjectSharing.confirmRemove.description`,
              defaultMessage: `They will lose access to all content in this project`,
              description: `Warning explaining the effect of confirming removal of a project collaborator or group`,
            })),
      (t[9] = n.type),
      (t[10] = u));
  let d;
  t[11] !== c || t[12] !== l || t[13] !== u
    ? ((d = (0, Z.jsxs)(Z.Fragment, { children: [c, l, u] })),
      (t[11] = c),
      (t[12] = l),
      (t[13] = u),
      (t[14] = d))
    : (d = t[14]);
  let f;
  t[15] !== r || t[16] !== i
    ? ((f = () => {
        (i(), r());
      }),
      (t[15] = r),
      (t[16] = i),
      (t[17] = f))
    : (f = t[17]);
  let p;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Z.jsx)(y, {
        id: `chatgptProjectSharing.confirm.cancel`,
        defaultMessage: `Cancel`,
        description: `Button to cancel a project sharing or collaborator removal confirmation without changing access`,
      })),
      (t[18] = p))
    : (p = t[18]);
  let m;
  t[19] === r
    ? (m = t[20])
    : ((m = (0, Z.jsx)(_, {
        color: `secondary`,
        size: `dialogAction`,
        type: `button`,
        onClick: r,
        children: p,
      })),
      (t[19] = r),
      (t[20] = m));
  let g = n.type === `remove` ? `danger` : `primary`,
    v;
  t[21] === n.type
    ? (v = t[22])
    : ((v =
        n.type === `library`
          ? (0, Z.jsx)(y, {
              id: `chatgptProjectSharing.confirmLibrary.confirm`,
              defaultMessage: `Share and remove`,
              description: `Button confirming sharing the project and detaching its Library source files`,
            })
          : (0, Z.jsx)(y, {
              id: `chatgptProjectSharing.confirmRemove.confirm`,
              defaultMessage: `Remove`,
              description: `Button confirming removal of a collaborator or group from the project`,
            })),
      (t[21] = n.type),
      (t[22] = v));
  let b;
  t[23] !== v || t[24] !== g
    ? ((b = (0, Z.jsx)(_, {
        color: g,
        size: `dialogAction`,
        type: `submit`,
        children: v,
      })),
      (t[23] = v),
      (t[24] = g),
      (t[25] = b))
    : (b = t[25]);
  let x;
  t[26] !== b || t[27] !== m
    ? ((x = (0, Z.jsxs)(Z.Fragment, { children: [m, b] })),
      (t[26] = b),
      (t[27] = m),
      (t[28] = x))
    : (x = t[28]);
  let S;
  t[29] !== n.fileNames || t[30] !== n.type
    ? ((S =
        n.type === `library`
          ? (0, Z.jsx)(h, {
              children: (0, Z.jsx)(`p`, {
                className: `text-sm text-secondary`,
                children: (0, Z.jsx)(o, { value: n.fileNames }),
              }),
            })
          : null),
      (t[29] = n.fileNames),
      (t[30] = n.type),
      (t[31] = S))
    : (S = t[31]);
  let C;
  return (
    t[32] !== r ||
    t[33] !== s ||
    t[34] !== x ||
    t[35] !== S ||
    t[36] !== d ||
    t[37] !== f
      ? ((C = (0, Z.jsx)($e, {
          title: s,
          subtitle: d,
          onClose: r,
          onSubmit: f,
          footer: x,
          children: S,
        })),
        (t[32] = r),
        (t[33] = s),
        (t[34] = x),
        (t[35] = S),
        (t[36] = d),
        (t[37] = f),
        (t[38] = C))
      : (C = t[38]),
    C
  );
}
var At, Z;
function jt() {
  return (jt = e(() => {
    ((At = J()), b(), S(), P(), Re(), Qe(), (Z = z()));
  }))();
}
async function Mt({ scope: e, account: t, projectId: n, change: r }) {
  let i = t.id;
  if (e.get(U) !== i) return `cancelled`;
  let a = t.structure === `workspace`;
  if (
    a &&
    (await e.queryClient.cancelQueries({
      queryKey: [`accounts`, `settings`, i],
    }),
    await p(i),
    e.get(U) !== i)
  )
    return `cancelled`;
  let [o, s] = await Promise.all([ke(n), a ? A(e, i) : void 0]);
  if (e.get(U) !== i) return `cancelled`;
  (we(e.queryClient, o),
    s != null && e.queryClient.setQueryData([`accounts`, `settings`, i], s));
  let c = st(o, t, s);
  if (
    !c.canOpen ||
    (r.type === `invite` ? !c.canInvite : !c.canManage) ||
    (r.type === `access` &&
      r.access === `workspace_link` &&
      !c.canShareWorkspaceLink) ||
    (r.type === `access` && r.access === `link` && a)
  )
    return `permission`;
  let l = o.gizmo.sharing?.subjects ?? [],
    u = l,
    d = { project_id: n },
    f = a ? i : void 0;
  if (r.type === `access`)
    ((u = l.filter((e) => e.type !== 3 && e.type !== 4)),
      r.access !== `private` &&
        u.push({ type: r.access === `link` ? 4 : 3, capabilities: lt.chat }),
      (d.add_or_replace = [
        {
          type: r.access,
          capabilities:
            r.access === `private`
              ? { ...lt.chat, can_view_config: !1 }
              : lt.chat,
        },
      ]));
  else if (r.type === `invite`) {
    let e = new Set(l.map(Y)),
      t = r.subjects.filter((t) => !e.has(Y(t)));
    ((u = [...l, ...t]), (d.add_or_replace = t.map((e) => it(e, f))));
  } else {
    let e = Y(r.subject),
      t = l.find((t) => Y(t) === e);
    if (t == null) return `saved`;
    if (r.type === `remove`)
      ((u = l.filter((t) => Y(t) !== e)), (d.remove = [it(t, f)]));
    else {
      let n = { ...t, capabilities: lt[r.role] };
      ((u = l.map((t) => (Y(t) === e ? n : t))),
        (d.add_or_replace = [it(n, f)]));
    }
  }
  if (r.type !== `access`) {
    let e = l.find((e) => e.type === 3 || e.type === 4);
    d.add_or_replace = [
      ...(d.add_or_replace ?? []),
      e == null
        ? { type: `private`, capabilities: { ...lt.chat, can_view_config: !1 } }
        : it(e, f),
    ];
  }
  if (o.has_tpp_conversation && ot(l, u)) return `work`;
  let m = o.files.flatMap((e) =>
      e.file_response_type === `full_file_response` && e.library_file_id
        ? [e.name || e.file_id]
        : [],
    ),
    h =
      o.gizmo.share_recipient === `private` &&
      l.length === 0 &&
      u.length > 0 &&
      m.length > 0;
  if (
    (r.type === `remove` || h) &&
    (!(await new Promise((t) => {
      E(e, kt, {
        action:
          r.type === `remove`
            ? { type: `remove`, label: ct(r.subject) }
            : { type: `library`, fileNames: m },
        onConfirm: () => t(!0),
        onClose: () => t(!1),
      });
    })) ||
      e.get(U) !== i)
  )
    return `cancelled`;
  let g = await ne.safePost(`/projects/share`, { requestBody: d });
  if (e.get(U) !== i) return `cancelled`;
  if (g.error != null) return `permission`;
  let _ = g.resource ?? (await ke(n));
  return e.get(U) === i
    ? (we(e.queryClient, _),
      Ce(e, { flatConversationHistory: !1, project: _ }),
      `saved`)
    : `cancelled`;
}
function Nt() {
  return (Nt = e(() => {
    (c(), W(), Ee(), f(), L(), De(), Ne(), jt(), nt());
  }))();
}
function Pt(e) {
  "use forget";
  let t = (0, Ft.c)(3),
    { isWorkspace: n } = e,
    r = j(`2821958399`);
  if (n) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, It.jsx)(`p`, {
            className: `text-xs text-secondary select-none`,
            children: r
              ? (0, It.jsx)(y, {
                  id: `chatgptProjectSharing.workspaceDisclaimer`,
                  defaultMessage: `All project content is visible to collaborators. To protect personal data, shared projects disable personal memory.`,
                  description: `Privacy notice in the workspace project sharing footer when shared-project Google Drive sync is enabled; collaborators see project contents, while personal memory is disabled`,
                })
              : (0, It.jsx)(y, {
                  id: `chatgptProjectSharing.workspaceDisclaimerWithoutDriveSync`,
                  defaultMessage: `All project content is visible to collaborators. To protect personal data, shared projects disable personal memory and Google Drive Sync.`,
                  description: `Privacy notice in the workspace project sharing footer when shared-project Google Drive sync is disabled; collaborators see project contents, while personal memory and Google Drive Sync are disabled`,
                }),
          })),
          (t[0] = r),
          (t[1] = e)),
      e
    );
  }
  let i;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, It.jsx)(We, {
          content: (0, It.jsx)(y, {
            id: `chatgptProjectSharing.personalDisclaimer`,
            defaultMessage: `All project contents are visible to collaborators. Personal memories are disabled for shared projects.`,
            description: `Body of the privacy notice in a personal project's sharing dialog explaining content visibility and the exclusion of personal memories`,
          }),
          title: (0, It.jsx)(y, {
            id: `chatgptProjectSharing.personalDisclaimerTitle`,
            defaultMessage: `This project may include personal information`,
            description: `Title of the privacy notice in a personal project's sharing dialog, cautioning the owner before inviting collaborators`,
          }),
          variant: `privacyNotice`,
        })),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var Ft, It;
function Lt() {
  return (Lt = e(() => {
    ((Ft = J()), b(), ze(), u(), (It = z()));
  }))();
}
function Rt(e) {
  "use forget";
  let t = (0, Ht.c)(61),
    {
      accountId: n,
      allowScimGroups: r,
      canListWorkspaceMembers: i,
      disabled: a,
      isWorkspace: o,
      portalContainer: s,
      project: c,
      role: l,
      selected: u,
      onRoleChange: d,
      onChange: f,
    } = e,
    p = D(),
    [m, h] = (0, Ut.useState)(``),
    { data: g, isPending: _, isError: v } = Ye(i && !a ? m : ``),
    { data: b, isPending: x, isError: S } = Xe(i && !a ? m : ``),
    {
      data: C,
      isLoading: w,
      isError: T,
    } = te(qe, n, { enabled: i && !a }) ?? {},
    E,
    O;
  if (
    t[0] !== c.gizmo.author.user_email ||
    t[1] !== c.gizmo.author.user_id ||
    t[2] !== c.gizmo.sharing?.subjects ||
    t[3] !== u
  ) {
    let e = [...(c.gizmo.sharing?.subjects ?? []), ...u];
    ((E = new Set(e.map(Y))),
      E.add(`user:${c.gizmo.author.user_id.split(`__`)[0]}`),
      (O = new Set([c.gizmo.author.user_email, ...e.flatMap(Vt)].flatMap(Bt))),
      (t[0] = c.gizmo.author.user_email),
      (t[1] = c.gizmo.author.user_id),
      (t[2] = c.gizmo.sharing?.subjects),
      (t[3] = u),
      (t[4] = E),
      (t[5] = O));
  } else ((E = t[4]), (O = t[5]));
  let k = O,
    A = [],
    j = lt[l];
  if (i) {
    for (let e of g ?? [])
      E.has(`user:${e.account_user_id.split(`__`)[0]}`) ||
        (e.email != null && k.has(e.email.trim().toLowerCase())) ||
        A.push({
          id: `user:${e.account_user_id.split(`__`)[0]}`,
          colorKey: e.account_user_id,
          label: e.name || e.email || e.account_user_id,
          secondaryLabel: e.email ?? void 0,
          subject: {
            type: 1,
            user_id: e.account_user_id,
            user_name: e.name ?? null,
            user_email: e.email ?? null,
            avatar_url: null,
            capabilities: j,
          },
        });
    for (let e of b ?? [])
      E.has(`group:${e.id}`) ||
        (!r && e.is_scim_managed) ||
        A.push({
          id: `group:${e.id}`,
          label: e.name,
          subject: {
            type: 2,
            group_id: e.id,
            group_name: e.name,
            is_scim_managed: e.is_scim_managed === !0,
            capabilities: j,
          },
        });
    for (let e of T ? [] : (C ?? []))
      E.has(`group:${e.id}`) ||
        A.some((t) => t.id === `group:${e.id}`) ||
        !e.name.toLocaleLowerCase().includes(m.trim().toLocaleLowerCase()) ||
        A.push({
          id: `group:${e.id}`,
          label: e.name,
          subject: {
            type: 2,
            group_id: e.id,
            group_name: e.name,
            is_scim_managed: !1,
            capabilities: j,
          },
        });
  }
  let M = m.trim().toLowerCase(),
    N = de().safeParse(M).success;
  if (
    N &&
    !k.has(M) &&
    !A.some(
      (e) => e.subject.type === 1 && e.subject.user_email?.toLowerCase() === M,
    )
  ) {
    let e;
    (t[6] !== j || t[7] !== M
      ? ((e = { type: 10, user_email: M, capabilities: j }),
        (t[6] = j),
        (t[7] = M),
        (t[8] = e))
      : (e = t[8]),
      A.push({
        id: `email:${M}`,
        chipLabel: M,
        label: p.formatMessage(
          {
            id: `chatgptProjectSharing.invite.emailOption`,
            defaultMessage: `Invite "{email}"`,
            description: `Option in the project sharing picker for adding the typed email to an invitation; email is the exact address entered by the user`,
          },
          { email: M },
        ),
        subject: e,
      }));
  }
  let P;
  if (N && k.has(M)) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Wt.jsx)(y, {
          id: `chatgptProjectSharing.invite.alreadyAdded`,
          defaultMessage: `This person already has access or is selected`,
          description: `Message in the project sharing picker when an entered email belongs to the owner, an existing member, or a selected invitee`,
        })),
        (t[9] = e))
      : (e = t[9]),
      (P = e));
  } else if (o) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Wt.jsx)(y, {
          id: `chatgptProjectSharing.invite.noWorkspaceMatches`,
          defaultMessage: `Enter a workspace member's email to invite them to the project`,
          description: `Empty search result in workspace project sharing; only existing members of this workspace can be added by email`,
        })),
        (t[10] = e))
      : (e = t[10]),
      (P = e));
  } else {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Wt.jsx)(y, {
          id: `chatgptProjectSharing.invite.noMatches`,
          defaultMessage: `Enter an email address to invite someone`,
          description: `Empty result message in the project sharing picker, guiding users to type a complete email address`,
        })),
        (t[11] = e))
      : (e = t[11]),
      (P = e));
  }
  let F;
  t[12] === p
    ? (F = t[13])
    : ((F = p.formatMessage({
        id: `chatgptProjectSharing.invite.label`,
        defaultMessage: `Invite people or groups`,
        description: `Accessible label for the input used to find workspace members or enter email addresses in the project sharing dialog`,
      })),
      (t[12] = p),
      (t[13] = F));
  let ee;
  t[14] !== i || t[15] !== p
    ? ((ee = i
        ? p.formatMessage({
            id: `chatgptProjectSharing.invite.workspacePlaceholder`,
            defaultMessage: `Search people, groups, or enter an email`,
            description: `Placeholder in the project sharing picker for workspaces that allow member search; users may search by name or group, or type an email address`,
          })
        : p.formatMessage({
            id: `chatgptProjectSharing.invite.emailPlaceholder`,
            defaultMessage: `Email, separated by commas`,
            description: `Placeholder in the project sharing picker for personal accounts or workspaces without member search; users can enter one email or multiple addresses separated by commas`,
          })),
      (t[14] = i),
      (t[15] = p),
      (t[16] = ee))
    : (ee = t[16]);
  let ne = P,
    I;
  t[17] === p
    ? (I = t[18])
    : ((I = p.formatMessage({
        id: `chatgptProjectSharing.invite.loading`,
        defaultMessage: `Searching workspace members`,
        description: `Accessible status while the project sharing picker searches workspace members and groups`,
      })),
      (t[17] = p),
      (t[18] = I));
  let re = i && (_ || x || w) && A.length === 0 ? void 0 : A,
    L;
  t[19] === u ? (L = t[20]) : ((L = u.map(zt)), (t[19] = u), (t[20] = L));
  let ie;
  t[21] === p
    ? (ie = t[22])
    : ((ie = (e) =>
        p.formatMessage(
          {
            id: `chatgptProjectSharing.invite.removeSelection`,
            defaultMessage: `Remove {name} from the invitation`,
            description: `Accessible label on a selected project invitee's remove button; name is the person's or group's display name or email`,
          },
          { name: e.label },
        )),
      (t[21] = p),
      (t[22] = ie));
  let ae;
  t[23] !== a || t[24] !== d || t[25] !== m || t[26] !== l || t[27] !== u.length
    ? ((ae =
        u.length > 0 && m.trim() === ``
          ? (0, Wt.jsx)(yt, { disabled: a, role: l, onChange: d })
          : null),
      (t[23] = a),
      (t[24] = d),
      (t[25] = m),
      (t[26] = l),
      (t[27] = u.length),
      (t[28] = ae))
    : (ae = t[28]);
  let R;
  t[29] !== j || t[30] !== k || t[31] !== f || t[32] !== u
    ? ((R = (e) => {
        if (!e.includes(`,`)) {
          h(e);
          return;
        }
        let t = [...u],
          n = new Set(k),
          r = [];
        for (let i of e.split(`,`)) {
          let e = i.trim().toLowerCase();
          e !== `` &&
            (de().safeParse(e).success
              ? n.has(e) ||
                (n.add(e), t.push({ type: 10, user_email: e, capabilities: j }))
              : r.push(i.trim()));
        }
        (f(t), h(r.join(`, `)));
      }),
      (t[29] = j),
      (t[30] = k),
      (t[31] = f),
      (t[32] = u),
      (t[33] = R))
    : (R = t[33]);
  let oe, z;
  t[34] !== f || t[35] !== u
    ? ((oe = (e) => f(u.filter((t) => Y(t) !== e.id))),
      (z = (e) => {
        (f([...u, e.subject]), h(``));
      }),
      (t[34] = f),
      (t[35] = u),
      (t[36] = oe),
      (t[37] = z))
    : ((oe = t[36]), (z = t[37]));
  let B;
  t[38] !== a ||
  t[39] !== P ||
  t[40] !== s ||
  t[41] !== m ||
  t[42] !== R ||
  t[43] !== oe ||
  t[44] !== z ||
  t[45] !== F ||
  t[46] !== ee ||
  t[47] !== I ||
  t[48] !== re ||
  t[49] !== L ||
  t[50] !== ie ||
  t[51] !== ae
    ? ((B = (0, Wt.jsx)(Me, {
        ariaLabel: F,
        placeholder: ee,
        disabled: a,
        emptyMessage: ne,
        loadingLabel: I,
        options: re,
        portalContainer: s,
        query: m,
        selectedOptions: L,
        getRemoveLabel: ie,
        trailingContent: ae,
        onQueryChange: R,
        onRemoveOption: oe,
        onSelectOption: z,
      })),
      (t[38] = a),
      (t[39] = P),
      (t[40] = s),
      (t[41] = m),
      (t[42] = R),
      (t[43] = oe),
      (t[44] = z),
      (t[45] = F),
      (t[46] = ee),
      (t[47] = I),
      (t[48] = re),
      (t[49] = L),
      (t[50] = ie),
      (t[51] = ae),
      (t[52] = B))
    : (B = t[52]);
  let V;
  t[53] !== i || t[54] !== S || t[55] !== T || t[56] !== v
    ? ((V =
        i && (v || S || T)
          ? (0, Wt.jsx)(`p`, {
              className: `text-sm text-secondary`,
              role: `status`,
              children: (0, Wt.jsx)(y, {
                id: `chatgptProjectSharing.invite.searchError`,
                defaultMessage: `Workspace search is unavailable. You can still enter an email address.`,
                description: `Message when searching workspace members or groups fails in project sharing; inviting an existing workspace member by email is still supported`,
              }),
            })
          : null),
      (t[53] = i),
      (t[54] = S),
      (t[55] = T),
      (t[56] = v),
      (t[57] = V))
    : (V = t[57]);
  let se;
  return (
    t[58] !== B || t[59] !== V
      ? ((se = (0, Wt.jsxs)(`div`, {
          className: `flex flex-col gap-3`,
          children: [B, V],
        })),
        (t[58] = B),
        (t[59] = V),
        (t[60] = se))
      : (se = t[60]),
    se
  );
}
function zt(e) {
  return { id: Y(e), label: ct(e), subject: e };
}
function Bt(e) {
  return e == null ? [] : [e.trim().toLowerCase()];
}
function Vt(e) {
  return e.type === 1 || e.type === 10 ? [e.user_email] : [];
}
var Ht, Ut, Wt;
function Gt() {
  return (Gt = e(() => {
    ((Ht = J()),
      B(),
      (Ut = re()),
      b(),
      _e(),
      Je(),
      Ze(),
      Se(),
      nt(),
      Ct(),
      (Wt = z()));
  }))();
}
function Kt(e) {
  "use forget";
  let t = (0, qt.c)(9),
    { project: r, disabled: i } = e,
    a = pe(l),
    o = D(),
    s = r.gizmo.display.name,
    c;
  t[0] === r ? (c = t[1]) : ((c = rt(r)), (t[0] = r), (t[1] = c));
  let u = encodeURIComponent(c),
    d = encodeURIComponent(s),
    f = `https://www.linkedin.com/shareArticle?url=${u}&text=${d}`,
    p;
  if (
    t[2] !== i ||
    t[3] !== o ||
    t[4] !== a ||
    t[5] !== f ||
    t[6] !== d ||
    t[7] !== u
  ) {
    let e = [
      {
        name: `LinkedIn`,
        icon: tt,
        href: f,
        service: g.CODEX_PROFILE_SHARE_SOCIAL_PLATFORM_LINKEDIN,
      },
      {
        name: `Reddit`,
        icon: V,
        href: `https://www.reddit.com/submit?url=${u}&title=${d}`,
        service: g.CODEX_PROFILE_SHARE_SOCIAL_PLATFORM_REDDIT,
      },
      {
        name: `X`,
        icon: pt,
        href: `https://twitter.com/intent/tweet?url=${u}&text=${d}`,
        service: g.CODEX_PROFILE_SHARE_SOCIAL_PLATFORM_X,
      },
    ];
    ((p = (0, Jt.jsx)(Jt.Fragment, {
      children: e.map((e) => {
        let { name: t, icon: r, href: s, service: c } = e,
          l = o.formatMessage(
            {
              id: `chatgptProjectSharing.socialShare`,
              defaultMessage: `Share on {serviceName}`,
              description: `Accessible label and tooltip for a personal project sharing button that opens an external social site's post composer; serviceName is LinkedIn, Reddit, or X`,
            },
            { serviceName: t },
          );
        return (0, Jt.jsx)(
          M,
          {
            tooltipContent: l,
            children: (0, Jt.jsx)(_, {
              "aria-label": l,
              color: `secondary`,
              disabled: i,
              radius: `full`,
              size: `dialogAction`,
              type: `button`,
              uniform: !0,
              onClick: (e) => {
                (n(a, Oe, { service: c }),
                  Ge({
                    event: e,
                    href: s,
                    initiator: `open_in_browser_bridge`,
                    openTarget: `external-browser`,
                  }));
              },
              children: (0, Jt.jsx)(r, { "aria-hidden": `true` }),
            }),
          },
          t,
        );
      }),
    })),
      (t[2] = i),
      (t[3] = o),
      (t[4] = a),
      (t[5] = f),
      (t[6] = d),
      (t[7] = u),
      (t[8] = p));
  } else p = t[8];
  return p;
}
var qt, Jt;
function Yt() {
  return (Yt = e(() => {
    ((qt = J()),
      v(),
      be(),
      B(),
      b(),
      S(),
      Le(),
      ve(),
      w(),
      et(),
      ft(),
      F(),
      m(),
      nt(),
      (Jt = z()));
  }))();
}
function Xt(e) {
  "use forget";
  let t = (0, en.c)(44),
    {
      accountId: n,
      disabled: r,
      isProjectReady: i,
      project: a,
      onClose: o,
    } = e,
    s = pe(l),
    { data: c } = Ve(),
    u;
  t[0] === c
    ? (u = t[1])
    : ((u =
        c?.structure === `workspace`
          ? c.account_user_id
          : c?.account_user_id.split(`__`)[0]),
      (t[0] = c),
      (t[1] = u));
  let d = u,
    f;
  t[2] !== n || t[3] !== a.gizmo.id
    ? ((f = [`chatgpt-project-share-work-conversations`, n, a.gizmo.id]),
      (t[2] = n),
      (t[3] = a.gizmo.id),
      (t[4] = f))
    : (f = t[4]);
  let p;
  t[5] !== n || t[6] !== a.gizmo.id || t[7] !== s
    ? ((p = async (e) => {
        let { signal: t } = e,
          r = [],
          i = `0`;
        do {
          if ((t.throwIfAborted(), s.get(U) !== n)) throw new q();
          let e = await Ie({
            cursor: i,
            limit: 50,
            ownedOnly: !1,
            projectId: a.gizmo.id,
            signal: t,
          });
          if ((t.throwIfAborted(), e.items.some($t))) return null;
          (r.push(...e.items.filter(Qt)), (i = e.cursor));
        } while (i);
        return (0, tn.default)(r, `id`);
      }),
      (t[5] = n),
      (t[6] = a.gizmo.id),
      (t[7] = s),
      (t[8] = p))
    : (p = t[8]);
  let m;
  t[9] !== i || t[10] !== f || t[11] !== p
    ? ((m = {
        queryKey: f,
        enabled: i,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        queryFn: p,
      }),
      (t[9] = i),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m))
    : (m = t[12]);
  let { data: h, isFetching: g, isError: _ } = ae(m),
    v;
  t[13] !== n || t[14] !== r || t[15] !== o || t[16] !== s
    ? ((v = function (e, t) {
        if (e.button === 0 || e.button === 1) {
          if (r || s.get(U) !== n) {
            e.preventDefault();
            return;
          }
          e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
            ? o()
            : t != null &&
              Ge({
                event: e,
                href: t,
                initiator: `open_in_browser_bridge`,
                openTarget: `external-browser`,
              });
        }
      }),
      (t[13] = n),
      (t[14] = r),
      (t[15] = o),
      (t[16] = s),
      (t[17] = v))
    : (v = t[17]);
  let b = v,
    x;
  if (i && !g && !_ && h != null && h.length > 0) {
    let e;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(y, {
          id: `chatgptProjectSharing.workWarning.removeListed`,
          defaultMessage: `Remove all Work conversations from this project to share it:`,
          description: `Instructions above a list of linked Work conversations that prevent sharing a project; the owner must remove all Work conversations, including any not listed`,
        })),
        (t[18] = e))
      : (e = t[18]);
    let n;
    if (
      t[19] !== d ||
      t[20] !== h ||
      t[21] !== r ||
      t[22] !== b ||
      t[23] !== a.gizmo.id ||
      t[24] !== a.gizmo.short_url
    ) {
      let e;
      (t[26] !== d ||
      t[27] !== r ||
      t[28] !== b ||
      t[29] !== a.gizmo.id ||
      t[30] !== a.gizmo.short_url
        ? ((e = (e) => {
            let t =
                e.title?.trim() ||
                (0, Q.jsx)(y, {
                  id: `chatgptProjectSharing.workWarning.untitled`,
                  defaultMessage: `Untitled conversation`,
                  description: `Link label for a Work conversation that blocks project sharing when its title is empty or unavailable`,
                }),
              n = `owner` in e ? e.owner.user_id : d,
              i = null;
            if (n != null && n !== d) {
              let t = a.gizmo.short_url ?? a.gizmo.id;
              ((i = new URL(
                `/g/${encodeURIComponent(t)}/shared/c/${encodeURIComponent(e.id)}`,
                `https://chatgpt.com`,
              )),
                i.searchParams.set(`owner_user_id`, n));
            }
            let o = i?.toString() ?? null;
            return (0, Q.jsx)(
              `li`,
              {
                className: `break-words`,
                dir: `auto`,
                children:
                  o == null
                    ? (0, Q.jsx)(T, {
                        className: `cursor-interaction text-default underline underline-offset-2`,
                        "aria-disabled": r,
                        to: ie(e.id, { gizmoId: a.gizmo.id }),
                        onClick: (e) => b(e, null),
                        onAuxClick: (e) => b(e, null),
                        children: t,
                      })
                    : (0, Q.jsx)(je, {
                        className: `cursor-interaction text-default underline underline-offset-2`,
                        "aria-disabled": r,
                        href: o,
                        initiator: `open_in_browser_bridge`,
                        onClick: (e) => b(e, o),
                        onAuxClick: (e) => b(e, o),
                        onContextMenu: Zt,
                        children: t,
                      }),
              },
              e.id,
            );
          }),
          (t[26] = d),
          (t[27] = r),
          (t[28] = b),
          (t[29] = a.gizmo.id),
          (t[30] = a.gizmo.short_url),
          (t[31] = e))
        : (e = t[31]),
        (n = h.slice(0, 5).map(e)),
        (t[19] = d),
        (t[20] = h),
        (t[21] = r),
        (t[22] = b),
        (t[23] = a.gizmo.id),
        (t[24] = a.gizmo.short_url),
        (t[25] = n));
    } else n = t[25];
    let i;
    t[32] === n
      ? (i = t[33])
      : ((i = (0, Q.jsx)(`ul`, {
          className: `mt-1 flex min-w-0 list-disc flex-col gap-1 ps-5`,
          children: n,
        })),
        (t[32] = n),
        (t[33] = i));
    let o;
    t[34] === h.length
      ? (o = t[35])
      : ((o =
          h.length > 5
            ? (0, Q.jsx)(`div`, {
                className: `mt-1 ps-5`,
                children: (0, Q.jsx)(y, {
                  id: `chatgptProjectSharing.workWarning.remaining`,
                  defaultMessage: `{remainingCount, plural, one {And # more} other {And # more}}`,
                  description: `Number of additional Work conversations preventing project sharing beyond the five linked conversations shown above`,
                  values: { remainingCount: h.length - 5 },
                }),
              })
            : null),
        (t[34] = h.length),
        (t[35] = o));
    let s;
    (t[36] !== i || t[37] !== o
      ? ((s = (0, Q.jsxs)(Q.Fragment, { children: [e, i, o] })),
        (t[36] = i),
        (t[37] = o),
        (t[38] = s))
      : (s = t[38]),
      (x = s));
  } else {
    let e;
    (t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(y, {
          id: `chatgptProjectSharing.workWarning.removeAll`,
          defaultMessage: `Remove all Work conversations from this project to share it`,
          description: `Instructions when Work conversations block project sharing and the linked conversation list is not available, including while it loads`,
        })),
        (t[39] = e))
      : (e = t[39]),
      (x = e));
  }
  let S;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Q.jsx)(y, {
        id: `chatgptProjectSharing.workWarning.title`,
        defaultMessage: `Projects with Work conversations can’t be shared`,
        description: `Warning title in project sharing when the project contains Work conversations, which prevent granting additional access`,
      })),
      (t[40] = S))
    : (S = t[40]);
  let C;
  return (
    t[41] !== x || t[42] !== g
      ? ((C = (0, Q.jsx)(We, {
          ariaLive: `polite`,
          Icon: fe,
          layout: `verticalIcon`,
          variant: `callout`,
          title: S,
          content: (0, Q.jsx)(`div`, {
            "aria-atomic": `true`,
            "aria-busy": g,
            children: x,
          }),
        })),
        (t[41] = x),
        (t[42] = g),
        (t[43] = C))
      : (C = t[43]),
    C
  );
}
function Zt(e) {
  return e.preventDefault();
}
function Qt(e) {
  return e.conversation_origin === `tpp`;
}
function $t(e) {
  return !(`owner` in e);
}
var en, tn, Q;
function nn() {
  return (nn = e(() => {
    ((en = J()),
      H(),
      ge(),
      (tn = t(le(), 1)),
      B(),
      b(),
      N(),
      W(),
      Ue(),
      xe(),
      ze(),
      Ae(),
      Le(),
      ve(),
      m(),
      K(),
      (Q = z()));
  }))();
}
function rn(e) {
  "use forget";
  let t = (0, sn.c)(125),
    { accountId: n, projectId: i, onClose: o } = e,
    s = pe(l),
    c = D(),
    u = ye(U),
    { data: f } = Ve(),
    m = u === n && f?.id === n,
    h = f?.structure === `workspace`,
    g = m && h,
    v;
  t[0] === g ? (v = t[1]) : ((v = { enabled: g }), (t[0] = g), (t[1] = v));
  let { data: b, isError: x, refetch: S } = te(ue, n, v),
    w;
  t[2] === i ? (w = t[3]) : ((w = Te(i)), (t[2] = i), (t[3] = w));
  let T;
  t[4] === i ? (T = t[5]) : ((T = () => ke(i)), (t[4] = i), (t[5] = T));
  let E;
  t[6] !== m || t[7] !== w || t[8] !== T
    ? ((E = {
        enabled: m,
        queryKey: w,
        queryFn: T,
        staleTime: 0,
        refetchOnMount: `always`,
      }),
      (t[6] = m),
      (t[7] = w),
      (t[8] = T),
      (t[9] = E))
    : (E = t[9]);
  let { data: k, isFetching: A, isError: j, refetch: M } = ae(E),
    N = x ? void 0 : b,
    P;
  t[10] !== f || t[11] !== k || t[12] !== N
    ? ((P = st(k, f, N)), (t[10] = f), (t[11] = k), (t[12] = N), (t[13] = P))
    : (P = t[13]);
  let F = P,
    ne;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = []), (t[14] = ne))
    : (ne = t[14]);
  let [I, re] = (0, cn.useState)(ne),
    [L, ie] = (0, cn.useState)(`edit`),
    [R, z] = (0, cn.useState)(null),
    [B, V] = (0, cn.useState)(!1),
    se = (0, cn.useRef)(!1),
    [H, ce] = (0, cn.useState)(`idle`),
    [le, de] = (0, cn.useState)(null),
    fe = j || (h && x),
    W = !m || B || A || fe || !F.canOpen,
    me;
  t[15] !== h || t[16] !== I
    ? ((me = h && I.filter(on).length > 5),
      (t[15] = h),
      (t[16] = I),
      (t[17] = me))
    : (me = t[17]);
  let G = me,
    K = k?.has_tpp_conversation === !0,
    q = F.canInvite && I.length > 0,
    J = B || H === `copying`,
    he = h || q || !K,
    ge;
  t[18] !== f?.name || t[19] !== c
    ? ((ge =
        f?.name ||
        c.formatMessage({
          id: `chatgptProjectSharing.workspaceFallback`,
          defaultMessage: `your workspace`,
          description: `Fallback workspace name in the project sharing audience selector when the workspace's display name is unavailable`,
        })),
      (t[18] = f?.name),
      (t[19] = c),
      (t[20] = ge))
    : (ge = t[20]);
  let _e = ge,
    ve;
  t[21] !== f || t[22] !== n || t[23] !== W || t[24] !== i || t[25] !== s
    ? ((ve = function (e) {
        return W || se.current || f == null
          ? Promise.resolve(!1)
          : ((se.current = !0),
            V(!0),
            de(null),
            Mt({ scope: s, account: f, projectId: i, change: e })
              .then((e) =>
                e === `saved`
                  ? (ce(`idle`), !0)
                  : (e !== `cancelled` && de(e), !1),
              )
              .catch(() => (s.get(U) === n && de(`save`), !1))
              .finally(() => {
                ((se.current = !1), V(!1));
              }));
      }),
      (t[21] = f),
      (t[22] = n),
      (t[23] = W),
      (t[24] = i),
      (t[25] = s),
      (t[26] = ve))
    : (ve = t[26]);
  let be = ve,
    xe;
  t[27] !== n ||
  t[28] !== q ||
  t[29] !== H ||
  t[30] !== W ||
  t[31] !== K ||
  t[32] !== k ||
  t[33] !== L ||
  t[34] !== be ||
  t[35] !== s ||
  t[36] !== I ||
  t[37] !== G
    ? ((xe = async function () {
        if (!(W || K || k == null || s.get(U) !== n)) {
          if (q) {
            if (G) return;
            (await be({
              type: `invite`,
              subjects: I.map((e) => ({ ...e, capabilities: lt[L] })),
            })) && re([]);
            return;
          }
          if (H !== `copying`) {
            (ce(`copying`), de(null));
            try {
              (await r.clipboard.writeText(rt(k)), ce(`copied`));
            } catch {
              (ce(`idle`), de(`copy`));
            }
          }
        }
      }),
      (t[27] = n),
      (t[28] = q),
      (t[29] = H),
      (t[30] = W),
      (t[31] = K),
      (t[32] = k),
      (t[33] = L),
      (t[34] = be),
      (t[35] = s),
      (t[36] = I),
      (t[37] = G),
      (t[38] = xe))
    : (xe = t[38]);
  let Se = xe,
    Ce;
  if (q) {
    let e;
    (t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(y, {
          id: `chatgptProjectSharing.invite.submit`,
          defaultMessage: `Invite`,
          description: `Button that grants project access to the selected people or groups with the selected permission`,
        })),
        (t[39] = e))
      : (e = t[39]),
      (Ce = e));
  } else if (H === `copied`) {
    let e;
    (t[40] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(y, {
          id: `chatgptProjectSharing.copied`,
          defaultMessage: `Copied`,
          description: `Confirmation on the project sharing copy button after its link was copied to the clipboard`,
        })),
        (t[40] = e))
      : (e = t[40]),
      (Ce = e));
  } else {
    let e;
    (t[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(y, {
          id: `chatgptProjectSharing.copyLink`,
          defaultMessage: `Copy link`,
          description: `Button that copies a project link without changing access; only the selected audience can join`,
        })),
        (t[41] = e))
      : (e = t[41]),
      (Ce = e));
  }
  let we;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = {
        permission: (0, $.jsx)(y, {
          id: `chatgptProjectSharing.permissionError`,
          defaultMessage: `This sharing change is not allowed. Check your project and workspace permissions.`,
          description: `Error when project sharing is denied by permissions, workspace policy, or server sharing restrictions; no access change is shown as successful`,
        }),
        work: (0, $.jsx)(y, {
          id: `chatgptProjectSharing.workError`,
          defaultMessage: `Remove all Work conversations from this project before sharing it`,
          description: `Error when a fresh check finds Work conversations and blocks granting additional project access`,
        }),
        copy: (0, $.jsx)(y, {
          id: `chatgptProjectSharing.copyError`,
          defaultMessage: `Could not copy the project link. Try again`,
          description: `Error when copying the project link to the host clipboard fails; the dialog remains open for retry`,
        }),
        save: (0, $.jsx)(y, {
          id: `chatgptProjectSharing.saveError`,
          defaultMessage: `Could not update project sharing. Try again`,
          description: `Error when saving project sharing fails; existing access remains displayed and selected invitees are preserved for retry`,
        }),
      }),
      (t[42] = we))
    : (we = t[42]);
  let Ee = we;
  if (!m) return null;
  let De;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = {
        "aria-describedby": void 0,
        onOpenAutoFocus: (e) => {
          e.currentTarget instanceof HTMLElement && z(e.currentTarget);
        },
      }),
      (t[43] = De))
    : (De = t[43]);
  let Oe = !J,
    Ae;
  t[44] !== J || t[45] !== o
    ? ((Ae = (e) => {
        !e && !J && o();
      }),
      (t[44] = J),
      (t[45] = o),
      (t[46] = Ae))
    : (Ae = t[46]);
  let je;
  t[47] === Se
    ? (je = t[48])
    : ((je = (e) => {
        (e.preventDefault(), Se());
      }),
      (t[47] = Se),
      (t[48] = je));
  let Me;
  t[49] === k
    ? (Me = t[50])
    : ((Me = (0, $.jsx)(`header`, {
        className: `flex min-h-13 shrink-0 items-center py-2 ps-4 pe-13 select-none pointer-coarse:min-h-14`,
        children: (0, $.jsx)(oe, {
          className: `truncate text-heading-sm leading-7 font-normal text-default`,
          children:
            k == null
              ? (0, $.jsx)(y, {
                  id: `chatgptProjectSharing.title`,
                  defaultMessage: `Share project`,
                  description: `Title of the dialog for sharing a ChatGPT project and managing its collaborators`,
                })
              : (0, $.jsx)(y, {
                  id: `chatgptProjectSharing.namedTitle`,
                  defaultMessage: `Share {projectName}`,
                  description: `Title of the project sharing dialog; projectName is the name of the project whose access is being managed`,
                  values: { projectName: k.gizmo.display.name },
                }),
        }),
      })),
      (t[49] = k),
      (t[50] = Me));
  let Ne = !he && `pb-4`,
    Pe;
  t[51] === Ne
    ? (Pe = t[52])
    : ((Pe = d(`flex min-h-0 flex-col gap-4 overflow-y-auto px-4 pt-2`, Ne)),
      (t[51] = Ne),
      (t[52] = Pe));
  let Fe;
  t[53] !== n ||
  t[54] !== h ||
  t[55] !== fe ||
  t[56] !== M ||
  t[57] !== S ||
  t[58] !== s
    ? ((Fe = fe
        ? (0, $.jsx)(We, {
            type: `error`,
            role: `alert`,
            content: (0, $.jsx)(y, {
              id: `chatgptProjectSharing.loadError`,
              defaultMessage: `Could not load project sharing settings`,
              description: `Error in project sharing when project data or workspace permissions could not be loaded; changes stay disabled until retry succeeds`,
            }),
            primaryCtaText: (0, $.jsx)(y, {
              id: `chatgptProjectSharing.retry`,
              defaultMessage: `Retry`,
              description: `Button to reload failed project sharing settings`,
            }),
            onPrimaryCtaClick: () => {
              (M(),
                h &&
                  s.queryClient
                    .cancelQueries({ queryKey: [`accounts`, `settings`, n] })
                    .then(() => p(n))
                    .catch(an)
                    .then(() => S()));
            },
          })
        : null),
      (t[53] = n),
      (t[54] = h),
      (t[55] = fe),
      (t[56] = M),
      (t[57] = S),
      (t[58] = s),
      (t[59] = Fe))
    : (Fe = t[59]);
  let Ie;
  t[60] === le
    ? (Ie = t[61])
    : ((Ie =
        le == null
          ? null
          : (0, $.jsx)(We, { type: `error`, role: `alert`, content: Ee[le] })),
      (t[60] = le),
      (t[61] = Ie));
  let Le;
  t[62] !== n ||
  t[63] !== K ||
  t[64] !== J ||
  t[65] !== A ||
  t[66] !== o ||
  t[67] !== k ||
  t[68] !== j
    ? ((Le =
        K && k != null
          ? (0, $.jsx)(`div`, {
              className: `shrink-0`,
              children: (0, $.jsx)(Xt, {
                accountId: n,
                disabled: J,
                isProjectReady: !A && !j,
                project: k,
                onClose: o,
              }),
            })
          : null),
      (t[62] = n),
      (t[63] = K),
      (t[64] = J),
      (t[65] = A),
      (t[66] = o),
      (t[67] = k),
      (t[68] = j),
      (t[69] = Le))
    : (Le = t[69]);
  let Re;
  t[70] !== n ||
  t[71] !== W ||
  t[72] !== h ||
  t[73] !== F.canInvite ||
  t[74] !== F.canListWorkspaceMembers ||
  t[75] !== R ||
  t[76] !== k ||
  t[77] !== L ||
  t[78] !== I ||
  t[79] !== b?.beta_settings?.allow_scim_group_sharing_for_projects_and_gpts ||
  t[80] !== G
    ? ((Re =
        k != null && F.canInvite
          ? (0, $.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [
                (0, $.jsx)(Rt, {
                  accountId: n,
                  allowScimGroups:
                    b?.beta_settings
                      ?.allow_scim_group_sharing_for_projects_and_gpts !== !1,
                  canListWorkspaceMembers: F.canListWorkspaceMembers,
                  disabled: W,
                  isWorkspace: h,
                  portalContainer: R,
                  project: k,
                  role: L,
                  selected: I,
                  onRoleChange: ie,
                  onChange: re,
                }),
                G
                  ? (0, $.jsx)(`p`, {
                      className: `text-sm text-danger`,
                      role: `alert`,
                      children: (0, $.jsx)(y, {
                        id: `chatgptProjectSharing.tooManyEmails`,
                        defaultMessage: `Invite no more than 5 email addresses at a time`,
                        description: `Validation error when more than five email invitees are selected for a workspace project`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (t[70] = n),
      (t[71] = W),
      (t[72] = h),
      (t[73] = F.canInvite),
      (t[74] = F.canListWorkspaceMembers),
      (t[75] = R),
      (t[76] = k),
      (t[77] = L),
      (t[78] = I),
      (t[79] =
        b?.beta_settings?.allow_scim_group_sharing_for_projects_and_gpts),
      (t[80] = G),
      (t[81] = Re))
    : (Re = t[81]);
  let ze;
  t[82] !== f?.account_user_id ||
  t[83] !== W ||
  t[84] !== h ||
  t[85] !== F.canManage ||
  t[86] !== F.canShareWorkspaceLink ||
  t[87] !== k ||
  t[88] !== be ||
  t[89] !== _e
    ? ((ze =
        k == null
          ? null
          : (0, $.jsx)(wt, {
              canManage: F.canManage,
              canShareWorkspaceLink: F.canShareWorkspaceLink,
              currentUserId: f?.account_user_id,
              disabled: W,
              isWorkspace: h,
              project: k,
              workspaceName: _e,
              onChange: (e) => void be(e),
            })),
      (t[82] = f?.account_user_id),
      (t[83] = W),
      (t[84] = h),
      (t[85] = F.canManage),
      (t[86] = F.canShareWorkspaceLink),
      (t[87] = k),
      (t[88] = be),
      (t[89] = _e),
      (t[90] = ze))
    : (ze = t[90]);
  let Be;
  t[91] === A
    ? (Be = t[92])
    : ((Be = A
        ? (0, $.jsx)(`p`, {
            className: `text-sm text-secondary`,
            role: `status`,
            children: (0, $.jsx)(y, {
              id: `chatgptProjectSharing.loading`,
              defaultMessage: `Checking project access…`,
              description: `Status while refreshing project sharing data and checking for Work conversations; sharing controls are disabled during the check`,
            }),
          })
        : null),
      (t[91] = A),
      (t[92] = Be));
  let He;
  t[93] === h
    ? (He = t[94])
    : ((He = h ? null : (0, $.jsx)(Pt, { isWorkspace: !1 })),
      (t[93] = h),
      (t[94] = He));
  let Ue;
  t[95] !== Pe ||
  t[96] !== Fe ||
  t[97] !== Ie ||
  t[98] !== Le ||
  t[99] !== Re ||
  t[100] !== ze ||
  t[101] !== Be ||
  t[102] !== He
    ? ((Ue = (0, $.jsxs)(`div`, {
        className: Pe,
        children: [Fe, Ie, Le, Re, ze, Be, He],
      })),
      (t[95] = Pe),
      (t[96] = Fe),
      (t[97] = Ie),
      (t[98] = Le),
      (t[99] = Re),
      (t[100] = ze),
      (t[101] = Be),
      (t[102] = He),
      (t[103] = Ue))
    : (Ue = t[103]);
  let Ge;
  t[104] !== q ||
  t[105] !== H ||
  t[106] !== W ||
  t[107] !== K ||
  t[108] !== B ||
  t[109] !== h ||
  t[110] !== k ||
  t[111] !== he ||
  t[112] !== Ce ||
  t[113] !== G
    ? ((Ge = he
        ? (0, $.jsxs)(`footer`, {
            className: `flex shrink-0 flex-wrap items-center justify-between gap-2 p-4 select-none`,
            children: [
              h
                ? (0, $.jsx)(`div`, {
                    className: `min-w-0 grow basis-48`,
                    children: (0, $.jsx)(Pt, { isWorkspace: !0 }),
                  })
                : null,
              (0, $.jsxs)(`div`, {
                className: `ms-auto flex shrink-0 items-center gap-2`,
                children: [
                  !h && !q && !K && k != null
                    ? (0, $.jsx)(Kt, { project: k, disabled: W })
                    : null,
                  q
                    ? (0, $.jsx)(_, {
                        color: `outlineSurface`,
                        disabled: B,
                        size: `dialogAction`,
                        type: `button`,
                        onClick: () => {
                          (re([]), de(null));
                        },
                        children: (0, $.jsx)(y, {
                          id: `chatgptProjectSharing.cancelInvite`,
                          defaultMessage: `Cancel`,
                          description: `Button that clears selected project invitees without closing the sharing dialog or changing existing access`,
                        }),
                      })
                    : null,
                  q || !K
                    ? (0, $.jsxs)(_, {
                        color: q ? `accent` : `primary`,
                        size: `dialogAction`,
                        type: `submit`,
                        disabled: W || K || G,
                        loading: B || H === `copying`,
                        children: [
                          !q &&
                            (H === `copied`
                              ? (0, $.jsx)(C, {})
                              : (0, $.jsx)(a, {})),
                          Ce,
                        ],
                      })
                    : null,
                ],
              }),
            ],
          })
        : null),
      (t[104] = q),
      (t[105] = H),
      (t[106] = W),
      (t[107] = K),
      (t[108] = B),
      (t[109] = h),
      (t[110] = k),
      (t[111] = he),
      (t[112] = Ce),
      (t[113] = G),
      (t[114] = Ge))
    : (Ge = t[114]);
  let Ke;
  t[115] !== je || t[116] !== Me || t[117] !== Ue || t[118] !== Ge
    ? ((Ke = (0, $.jsxs)(O, {
        as: `form`,
        className: `max-h-[calc(100vh-6rem)] min-h-0 overflow-hidden`,
        variant: `chatgpt`,
        onSubmit: je,
        children: [Me, Ue, Ge],
      })),
      (t[115] = je),
      (t[116] = Me),
      (t[117] = Ue),
      (t[118] = Ge),
      (t[119] = Ke))
    : (Ke = t[119]);
  let qe;
  return (
    t[120] !== J || t[121] !== Oe || t[122] !== Ae || t[123] !== Ke
      ? ((qe = (0, $.jsx)(ee, {
          open: !0,
          contentOverflow: `visible`,
          contentProps: De,
          shouldIgnoreClickOutside: J,
          showDialogClose: Oe,
          size: `large`,
          variant: `chatgpt`,
          onOpenChange: Ae,
          children: Ke,
        })),
        (t[120] = J),
        (t[121] = Oe),
        (t[122] = Ae),
        (t[123] = Ke),
        (t[124] = qe))
      : (qe = t[124]),
    qe
  );
}
function an() {}
function on(e) {
  return e.type === 10;
}
var sn, cn, $;
function ln() {
  return (ln = e(() => {
    ((sn = J()),
      ge(),
      k(),
      B(),
      (cn = re()),
      b(),
      c(),
      W(),
      i(),
      Ee(),
      xe(),
      ze(),
      S(),
      he(),
      P(),
      ve(),
      R(),
      m(),
      De(),
      Ot(),
      Nt(),
      Lt(),
      Gt(),
      nt(),
      Yt(),
      nn(),
      ($ = z()));
  }))();
}
ln();
export { rn as ChatGptProjectShareDialog };
//# sourceMappingURL=dialog-d3a3112783d6.js.map
