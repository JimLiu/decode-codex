import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ADt as n,
  APt as r,
  Din as i,
  GJt as a,
  HMt as o,
  IDt as s,
  KJt as c,
  ME as l,
  NPt as u,
  Nin as d,
  Oin as f,
  PE as p,
  QT as m,
  Qpt as h,
  RDt as g,
  Rin as _,
  T8 as v,
  UPt as y,
  US as ee,
  WMt as b,
  X5t as x,
  XT as te,
  Y5t as S,
  YPt as C,
  YS as w,
  ZRt as T,
  ZS as ne,
  _Yt as re,
  aDt as ie,
  c1 as E,
  cC as D,
  cfn as ae,
  cft as oe,
  d8 as se,
  dYt as ce,
  eC as le,
  eln as O,
  f7t as ue,
  gYt as k,
  h1 as de,
  hDt as fe,
  i7t as pe,
  ikt as me,
  m7t as he,
  mkt as A,
  nMt as ge,
  o6 as _e,
  oC as j,
  oDt as ve,
  oft as ye,
  pC as be,
  pDt as xe,
  s1 as Se,
  sfn as Ce,
  tC as M,
  uYt as we,
  vtt as Te,
  y7t as N,
} from "./app-shared-122c56612a72.js";
import {
  $Sn as Ee,
  AAn as De,
  BSn as Oe,
  Dpn as ke,
  FN as P,
  FY as Ae,
  Fpn as je,
  GD as Me,
  GSn as Ne,
  HD as Pe,
  HSn as Fe,
  IY as F,
  KSn as Ie,
  LSn as Le,
  MM as Re,
  MN as ze,
  Mpn as Be,
  NN as Ve,
  Opn as He,
  Ppn as Ue,
  Tmn as We,
  Wxn as Ge,
  Xkn as Ke,
  _4t as qe,
  dXt as Je,
  fXt as Ye,
  fmn as Xe,
  jAn as I,
  jM as Ze,
  jN as Qe,
  mln as $e,
  mmn as et,
  v4t as L,
  vln as R,
  wpn as tt,
  ypn as nt,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as rt,
  t as it,
} from "./chatgpt-project-appearance-button-eee5cdc8a41c.js";
import {
  i as at,
  n as z,
  r as B,
  t as ot,
} from "./local-folders-section-549fb9129ef5.js";
function st(e) {
  "use forget";
  let t = (0, V.c)(30),
    { isSharedProject: n, memoryScope: r } = e,
    i = (0, H.useId)(),
    a = (0, H.useId)(),
    o = R();
  if (!N(et)) return null;
  let s = !n && r !== `project_v2`,
    c;
  if (n) {
    let e;
    (t[0] === o
      ? (e = t[1])
      : ((e = o
          ? (0, U.jsx)(d, {
              id: `chatgptConversations.projectSettings.libraryAccessSharedDescription.spaceFiles`,
              defaultMessage: `Shared projects cannot access files in your Space`,
              description: `Explanation below the disabled Space access status in ChatGPT project settings when the project is shared with other people. Files saved in the user's Space are unavailable to the shared project. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })
          : (0, U.jsx)(d, {
              id: `chatgptConversations.projectSettings.libraryAccessSharedDescription`,
              defaultMessage: `Shared projects cannot access your file Library`,
              description: `Explanation below the disabled Library access status in ChatGPT project settings when the project is shared with other people`,
            })),
        (t[0] = o),
        (t[1] = e)),
      (c = e));
  } else if (r === `project_v2`) {
    let e;
    (t[2] === o
      ? (e = t[3])
      : ((e = o
          ? (0, U.jsx)(d, {
              id: `chatgptConversations.projectSettings.libraryAccessProjectOnlyDescription.space`,
              defaultMessage: `Project-only projects cannot access your file Space`,
              description: `Explanation below the disabled Space access status in ChatGPT project settings when project-only memory is selected, including unsaved changes. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })
          : (0, U.jsx)(d, {
              id: `chatgptConversations.projectSettings.libraryAccessProjectOnlyDescription`,
              defaultMessage: `Project-only projects cannot access your file Library`,
              description: `Explanation below the disabled Library access status in ChatGPT project settings when project-only memory is selected, including unsaved changes`,
            })),
        (t[2] = o),
        (t[3] = e)),
      (c = e));
  } else {
    let e;
    (t[4] === o
      ? (e = t[5])
      : ((e = o
          ? (0, U.jsx)(d, {
              id: `chatgptConversations.projectSettings.libraryAccessEnabledDescription.space`,
              defaultMessage: `This project can access your file Space while it remains private. Sharing this project disables Space access.`,
              description: `Explanation below the enabled Space access status in ChatGPT project settings, warning that sharing the project will disable access to the user's file space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })
          : (0, U.jsx)(d, {
              id: `chatgptConversations.projectSettings.libraryAccessEnabledDescription`,
              defaultMessage: `This project can access your file Library while it remains private. Sharing this project disables Library access.`,
              description: `Explanation below the enabled Library access status in ChatGPT project settings, warning that sharing the project will disable access to the user's file library`,
            })),
        (t[4] = o),
        (t[5] = e)),
      (c = e));
  }
  let l;
  t[6] === o
    ? (l = t[7])
    : ((l = o
        ? (0, U.jsx)(d, {
            id: `chatgptConversations.projectSettings.libraryAccessLabel.space`,
            defaultMessage: `Space access`,
            description: `Label for the read-only Space access section below Memory in ChatGPT project settings. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : (0, U.jsx)(d, {
            id: `chatgptConversations.projectSettings.libraryAccessLabel`,
            defaultMessage: `Library access`,
            description: `Label for the read-only Library access section below Memory in ChatGPT project settings`,
          })),
      (t[6] = o),
      (t[7] = l));
  let u;
  t[8] !== i || t[9] !== l
    ? ((u = (0, U.jsx)(`span`, {
        id: i,
        className: `text-sm text-default`,
        children: l,
      })),
      (t[8] = i),
      (t[9] = l),
      (t[10] = u))
    : (u = t[10]);
  let f;
  t[11] === s
    ? (f = t[12])
    : ((f = (0, U.jsx)(`span`, {
        children: s
          ? (0, U.jsx)(d, {
              id: `chatgptConversations.projectSettings.libraryAccessEnabled`,
              defaultMessage: `Enabled`,
              description: `Read-only status in ChatGPT project settings indicating that a private project with default memory can access the user's file library`,
            })
          : (0, U.jsx)(d, {
              id: `chatgptConversations.projectSettings.libraryAccessDisabled`,
              defaultMessage: `Disabled`,
              description: `Read-only status in ChatGPT project settings indicating that a shared or project-only project cannot access the user's file library`,
            }),
      })),
      (t[11] = s),
      (t[12] = f));
  let p;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, U.jsx)(_e, {})), (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] === f
    ? (m = t[15])
    : ((m = (0, U.jsxs)(`div`, {
        className: `flex items-center justify-between`,
        children: [f, p],
      })),
      (t[14] = f),
      (t[15] = m));
  let h;
  t[16] !== a || t[17] !== i || t[18] !== m
    ? ((h = (0, U.jsx)(`div`, {
        className: `relative w-full rounded-lg border border-primary-outline bg-surface px-3 py-2 text-start text-sm text-default opacity-60`,
        "aria-describedby": a,
        "aria-labelledby": i,
        children: m,
      })),
      (t[16] = a),
      (t[17] = i),
      (t[18] = m),
      (t[19] = h))
    : (h = t[19]);
  let g;
  t[20] !== c || t[21] !== a
    ? ((g = (0, U.jsx)(`div`, {
        id: a,
        className: `mt-1 text-xs text-codex-description`,
        children: c,
      })),
      (t[20] = c),
      (t[21] = a),
      (t[22] = g))
    : (g = t[22]);
  let _;
  t[23] !== h || t[24] !== g
    ? ((_ = (0, U.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [h, g],
      })),
      (t[23] = h),
      (t[24] = g),
      (t[25] = _))
    : (_ = t[25]);
  let v;
  return (
    t[26] !== i || t[27] !== u || t[28] !== _
      ? ((v = (0, U.jsxs)(`section`, {
          className: `flex flex-col gap-2 select-none`,
          "aria-labelledby": i,
          children: [u, _],
        })),
        (t[26] = i),
        (t[27] = u),
        (t[28] = _),
        (t[29] = v))
      : (v = t[29]),
    v
  );
}
var V, H, U;
function ct() {
  return (ct = e(() => {
    ((V = Ce()), ue(), (H = ae()), f(), Te(), $e(), Xe(), (U = O()));
  }))();
}
function lt(e) {
  "use forget";
  let t = (0, ut.c)(37),
    {
      canEdit: n,
      isSaving: r,
      memoryScope: i,
      onMemoryScopeChange: a,
      onRetryWorkConversationCheck: o,
      projectOnlyMemoryStatus: c,
      showSharedMemoryImmutableMessage: l,
    } = e,
    u = (0, dt.useId)(),
    f = (0, dt.useId)(),
    p = N(s),
    m = N(g),
    h = p || m,
    _;
  t[0] === h
    ? (_ = t[1])
    : ((_ = h
        ? (0, W.jsx)(d, { ...G.projectOnlyDescriptionWithWork })
        : (0, W.jsx)(d, { ...G.projectOnlyDescription })),
      (t[0] = h),
      (t[1] = _));
  let v = _,
    y;
  t[2] === i
    ? (y = t[3])
    : ((y =
        i === `project_v2`
          ? (0, W.jsx)(d, { ...G.projectOnly })
          : (0, W.jsx)(d, { ...G.default })),
      (t[2] = i),
      (t[3] = y));
  let ee = y,
    b = v;
  if (c === `has-work-chats`) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(d, { ...G.workConversationWarning })), (t[4] = e))
      : (e = t[4]),
      (b = e));
  } else if (c === `checking`) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(d, {
          id: `chatgptConversations.projectSettings.checkingWorkChats`,
          defaultMessage: `Checking project chats…`,
          description: `Temporary status below the disabled Project-only memory option while checking whether a ChatGPT project contains Work chats`,
        })),
        (t[5] = e))
      : (e = t[5]),
      (b = e));
  } else if (c === `failed`) {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(d, { ...G.workConversationCheckFailed })), (t[6] = e))
      : (e = t[6]),
      (b = e));
  }
  let x;
  if (l) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(d, { ...G.sharedImmutable })), (t[7] = e))
      : (e = t[7]),
      (x = e));
  } else if (n && c === `failed`) {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(d, { ...G.workConversationCheckFailed })), (t[8] = e))
      : (e = t[8]),
      (x = e));
  } else if (i === `project_v2`) {
    if (n) x = v;
    else if (h) {
      let e;
      (t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, W.jsx)(d, { ...G.projectOnlyImmutableWithWork })),
          (t[9] = e))
        : (e = t[9]),
        (x = e));
    } else {
      let e;
      (t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, W.jsx)(d, { ...G.projectOnlyImmutable })), (t[10] = e))
        : (e = t[10]),
        (x = e));
    }
  } else {
    let e;
    (t[11] === n
      ? (e = t[12])
      : ((e = n
          ? (0, W.jsx)(d, { ...G.defaultDescription })
          : (0, W.jsx)(d, { ...G.defaultImmutable })),
        (t[11] = n),
        (t[12] = e)),
      (x = e));
  }
  let te;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, W.jsx)(d, {
        id: `chatgptConversations.projectSettings.memoryLabel`,
        defaultMessage: `Memory`,
        description: `Label for the memory scope section in ChatGPT project settings`,
      })),
      (t[13] = te))
    : (te = t[13]);
  let S;
  t[14] === u
    ? (S = t[15])
    : ((S = (0, W.jsx)(`span`, {
        id: u,
        className: `text-sm text-default`,
        children: te,
      })),
      (t[14] = u),
      (t[15] = S));
  let C;
  t[16] !== n ||
  t[17] !== f ||
  t[18] !== r ||
  t[19] !== u ||
  t[20] !== ee ||
  t[21] !== i ||
  t[22] !== a ||
  t[23] !== o ||
  t[24] !== c ||
  t[25] !== b
    ? ((C = n
        ? (0, W.jsx)(j, {
            align: `start`,
            contentWidth: `menuWide`,
            disabled: r,
            onOpenChange: (e) => {
              e && c === `failed` && o();
            },
            side: `bottom`,
            triggerButton: (0, W.jsx)(Pe, {
              className: `w-full`,
              "aria-describedby": f,
              "aria-labelledby": u,
              color: `outlineSurface`,
              disabled: r,
              type: `button`,
              children: ee,
            }),
            children: (0, W.jsxs)(D.RadioGroup, {
              "aria-labelledby": u,
              value: i,
              onValueChange: (e) => {
                r ||
                  ((e === `global` ||
                    (e === `project_v2` && c === `allowed`)) &&
                    a(e));
              },
              children: [
                (0, W.jsx)(D.RadioItem, {
                  disabled: r,
                  value: `global`,
                  SubText: (0, W.jsx)(d, { ...G.defaultDescription }),
                  children: (0, W.jsx)(d, { ...G.default }),
                }),
                (0, W.jsx)(D.RadioItem, {
                  disabled: r || c !== `allowed`,
                  value: `project_v2`,
                  SubText: b,
                  children: (0, W.jsx)(d, { ...G.projectOnly }),
                }),
              ],
            }),
          })
        : (0, W.jsx)(`div`, {
            className: `relative w-full rounded-lg border border-primary-outline bg-surface px-3 py-2 text-start text-sm text-default opacity-60`,
            children: ee,
          })),
      (t[16] = n),
      (t[17] = f),
      (t[18] = r),
      (t[19] = u),
      (t[20] = ee),
      (t[21] = i),
      (t[22] = a),
      (t[23] = o),
      (t[24] = c),
      (t[25] = b),
      (t[26] = C))
    : (C = t[26]);
  let w;
  t[27] !== x || t[28] !== f
    ? ((w = (0, W.jsx)(`div`, {
        id: f,
        className: `mt-1 text-xs text-codex-description`,
        children: x,
      })),
      (t[27] = x),
      (t[28] = f),
      (t[29] = w))
    : (w = t[29]);
  let T;
  t[30] !== C || t[31] !== w
    ? ((T = (0, W.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [C, w],
      })),
      (t[30] = C),
      (t[31] = w),
      (t[32] = T))
    : (T = t[32]);
  let ne;
  return (
    t[33] !== u || t[34] !== S || t[35] !== T
      ? ((ne = (0, W.jsxs)(`section`, {
          className: `flex flex-col gap-2 select-none`,
          "aria-labelledby": u,
          children: [S, T],
        })),
        (t[33] = u),
        (t[34] = S),
        (t[35] = T),
        (t[36] = ne))
      : (ne = t[36]),
    ne
  );
}
var ut, dt, W, G;
function ft() {
  return (ft = e(() => {
    ((ut = Ce()),
      ue(),
      (dt = ae()),
      f(),
      n(),
      be(),
      Me(),
      (W = O()),
      (G = i({
        default: {
          id: `chatgptConversations.projectSettings.memoryDefault`,
          defaultMessage: `Default`,
          description: `Memory scope option in ChatGPT project settings that allows memories to be shared with chats outside the project`,
        },
        projectOnly: {
          id: `chatgptConversations.projectSettings.memoryProjectOnly`,
          defaultMessage: `Project-only`,
          description: `Memory scope option in ChatGPT project settings that isolates memory to this project`,
        },
        defaultDescription: {
          id: `chatgptConversations.projectSettings.memoryDefaultDescription`,
          defaultMessage: `This project can access memory from outside chats, and vice versa`,
          description: `Help text for the editable Default memory option in ChatGPT project settings, explaining that memory can be shared with other chats`,
        },
        projectOnlyDescription: {
          id: `chatgptConversations.projectSettings.memoryProjectOnlyDescription`,
          defaultMessage: `This project can only access its own memory. Its memory is hidden from outside chats.`,
          description: `Help text for the editable Project-only memory option in ChatGPT project settings, explaining that memory stays within this project`,
        },
        projectOnlyDescriptionWithWork: {
          id: `chatgptConversations.projectSettings.memoryProjectOnlyDescriptionWithWork`,
          defaultMessage: `This project can only access its own memory. Its memory is hidden from outside chats. Work mode isn’t available for this type of project.`,
          description: `Help text for the editable Project-only memory option in ChatGPT project settings for users with access to Work mode, explaining isolation and the Work mode restriction`,
        },
        defaultImmutable: {
          id: `chatgptConversations.projectSettings.memoryDefaultImmutable`,
          defaultMessage: `Project can access memories from outside chats, and vice versa. This cannot be changed.`,
          description: `Help text below the read-only Default memory value in ChatGPT project settings, explaining memory sharing and that this setting is not editable`,
        },
        projectOnlyImmutable: {
          id: `chatgptConversations.projectSettings.memoryProjectOnlyImmutable`,
          defaultMessage: `Project can only access its own memories. Its memories are hidden from outside chats. This cannot be changed.`,
          description: `Help text below the read-only Project-only memory value in ChatGPT project settings, explaining memory isolation and that this setting is not editable`,
        },
        projectOnlyImmutableWithWork: {
          id: `chatgptConversations.projectSettings.memoryProjectOnlyImmutableWithWork`,
          defaultMessage: `Project can only access its own memories. Its memories are hidden from outside chats. Work mode isn’t available for this type of project. This cannot be changed.`,
          description: `Help text below the read-only Project-only memory value in ChatGPT project settings for users with access to Work mode, explaining isolation, the Work mode restriction, and that this setting is not editable`,
        },
        sharedImmutable: {
          id: `chatgptConversations.projectSettings.memorySharedImmutable`,
          defaultMessage: `Shared projects use project-only memory. Their memory setting cannot be changed.`,
          description: `Help text in ChatGPT project settings explaining why collaborators cannot change a shared project's memory scope`,
        },
        workConversationWarning: {
          id: `chatgptConversations.projectSettings.memoryWorkConversationWarning`,
          defaultMessage: `Not supported for projects that contain Work chats`,
          description: `Help text below the disabled Project-only memory option in ChatGPT project settings when the project already contains Work mode conversations`,
        },
        workConversationCheckFailed: {
          id: `chatgptConversations.projectSettings.workConversationCheckFailed`,
          defaultMessage: `Couldn’t check project chats. Reopen the Memory menu to try again.`,
          description: `Error below the Memory control and its disabled Project-only option when checking for Work chats fails; reopening the Memory menu retries the check`,
        },
      })));
  }))();
}
function K(e) {
  "use forget";
  let t = (0, ht.c)(9),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ accountId: n, onClose: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = N(me),
    o;
  return (
    t[4] !== n || t[5] !== a || t[6] !== r || t[7] !== i
      ? ((o =
          a === n
            ? (0, Y.jsx)(
                q,
                {
                  ...i,
                  onOpenChange: (e) => {
                    e || r();
                  },
                },
                i.project.gizmo.id,
              )
            : null),
        (t[4] = n),
        (t[5] = a),
        (t[6] = r),
        (t[7] = i),
        (t[8] = o))
      : (o = t[8]),
    o
  );
}
function q(e) {
  "use forget";
  let n = (0, ht.c)(173),
    {
      autoFocusProjectName: i,
      onOpenChange: o,
      project: s,
      projectCrudStatus: c,
    } = e,
    u = i !== void 0 && i,
    f = he(a),
    p = N(at),
    m = _(),
    h = re(),
    g = pe(),
    y = (0, J.useRef)(null),
    S = (0, J.useId)(),
    w = (0, J.useId)(),
    T = (0, J.useId)(),
    ie = (0, J.useId)(),
    E = s.gizmo.display.name,
    D = s.gizmo.instructions ?? ``,
    ae = s.gizmo.display.emoji ?? null,
    oe = s.gizmo.display.theme ?? null,
    [O, ue] = (0, J.useState)(E),
    [k, me] = (0, J.useState)(D),
    [A, _e] = (0, J.useState)(ae),
    [j, be] = (0, J.useState)(oe),
    [xe, Ce] = (0, J.useState)(null),
    [M, we] = (0, J.useState)(!1),
    [Te, Oe] = (0, J.useState)(0),
    P = M || Te > 0,
    [Me, Pe] = (0, J.useState)(!1),
    [F, Re] = (0, J.useState)(!1),
    He = b(`1862054621`),
    Ue;
  n[0] === He
    ? (Ue = n[1])
    : ((Ue = { enabled: He }), (n[0] = He), (n[1] = Ue));
  let { data: Ge } = N(ye, Ue),
    Ye = s.gizmo.current_user_permission?.can_write,
    Xe;
  n[2] !== c || n[3] !== Ye
    ? ((Xe = Ie(Ye, c)), (n[2] = c), (n[3] = Ye), (n[4] = Xe))
    : (Xe = n[4]);
  let I = Xe,
    $e = s.gizmo.current_user_permission?.can_delete,
    et;
  n[5] !== s.gizmo.gizmo_snorlax_type || n[6] !== c || n[7] !== $e
    ? ((et = Ne($e, s.gizmo.gizmo_snorlax_type, c)),
      (n[5] = s.gizmo.gizmo_snorlax_type),
      (n[6] = c),
      (n[7] = $e),
      (n[8] = et))
    : (et = n[8]);
  let L = et,
    R =
      s.gizmo.share_recipient !== `private` ||
      (s.gizmo.sharing?.subjects?.length ?? 0) > 0,
    nt = He && Ge?.m3mEnabled === !0,
    rt;
  n[9] !== I || n[10] !== nt || n[11] !== s
    ? ((rt = I && nt && Ee(s) && !s.gizmo.is_archived),
      (n[9] = I),
      (n[10] = nt),
      (n[11] = s),
      (n[12] = rt))
    : (rt = n[12]);
  let z = rt,
    B,
    V;
  n[13] === s.gizmo.id
    ? ((B = n[14]), (V = n[15]))
    : ((B = [...Be(s.gizmo.id), `memory-scope-work-chats`]),
      (V = async () => (await We(s.gizmo.id)).has_tpp_conversation === !0),
      (n[13] = s.gizmo.id),
      (n[14] = B),
      (n[15] = V));
  let H;
  n[16] !== z || n[17] !== B || n[18] !== V
    ? ((H = { queryKey: B, queryFn: V, enabled: z, staleTime: 0 }),
      (n[16] = z),
      (n[17] = B),
      (n[18] = V),
      (n[19] = H))
    : (H = n[19]);
  let {
      data: U,
      fetchStatus: ct,
      isError: ut,
      isSuccess: dt,
      refetch: W,
    } = ce(H),
    G = `checking`;
  ct === `idle` &&
    (ut ? (G = `failed`) : dt && (G = U ? `has-work-chats` : `allowed`));
  let ft =
      s.gizmo.gizmo_snorlax_type === `potion` || Le(s) === `project-only`
        ? `project_v2`
        : `global`,
    K = z ? (xe ?? ft) : ft,
    q = z && K !== ft,
    X = k.length > Je,
    Z = O !== E || k !== D || A !== ae || j !== oe || q,
    gt;
  n[20] !== I ||
  n[21] !== Z ||
  n[22] !== q ||
  n[23] !== P ||
  n[24] !== X ||
  n[25] !== K ||
  n[26] !== O ||
  n[27] !== G
    ? ((gt =
        I &&
        !P &&
        O.trim().length > 0 &&
        O.length <= 50 &&
        !X &&
        (!q || K !== `project_v2` || G === `allowed`) &&
        Z),
      (n[20] = I),
      (n[21] = Z),
      (n[22] = q),
      (n[23] = P),
      (n[24] = X),
      (n[25] = K),
      (n[26] = O),
      (n[27] = G),
      (n[28] = gt))
    : (gt = n[28]);
  let Q = gt,
    _t;
  n[29] !== A ||
  n[30] !== q ||
  n[31] !== k ||
  n[32] !== m ||
  n[33] !== R ||
  n[34] !== K ||
  n[35] !== O ||
  n[36] !== o ||
  n[37] !== D ||
  n[38] !== s ||
  n[39] !== h ||
  n[40] !== f ||
  n[41] !== j
    ? ((_t = async () => {
        let e = performance.now();
        (t(f, Ve, { projectId: s.gizmo.id, isSharedProject: R }), we(!0));
        try {
          (await je({
            scope: f,
            emoji: A,
            instructions: k === D ? null : k,
            memoryScope: q ? K : void 0,
            name: O,
            project: s,
            queryClient: h,
            theme: j,
          }),
            t(f, Qe, {
              projectId: s.gizmo.id,
              isSharedProject: R,
              userE2eLatencyMs: ge(Math.round(performance.now() - e)),
            }),
            we(!1),
            o(!1));
        } catch (e) {
          let n = e,
            r;
          (typeof n == `string` ? (r = n) : n instanceof Error && (r = n.name),
            t(f, ze, {
              projectId: s.gizmo.id,
              isSharedProject: R,
              errorType: r,
            }),
            f.get(C).warning(
              (n instanceof Error ? De(n) : null) ??
                m.formatMessage({
                  id: `chatgptConversations.projectSettings.updateError`,
                  defaultMessage: `Error creating or updating project`,
                  description: `Warning toast shown when an end user cannot save changes to ChatGPT project settings`,
                }),
              { duration: 5, hasCloseButton: !0 },
            ),
            we(!1));
        }
      }),
      (n[29] = A),
      (n[30] = q),
      (n[31] = k),
      (n[32] = m),
      (n[33] = R),
      (n[34] = K),
      (n[35] = O),
      (n[36] = o),
      (n[37] = D),
      (n[38] = s),
      (n[39] = h),
      (n[40] = f),
      (n[41] = j),
      (n[42] = _t))
    : (_t = n[42]);
  let vt = _t;
  if (Me) {
    let e;
    n[43] !== L ||
    n[44] !== I ||
    n[45] !== F ||
    n[46] !== M ||
    n[47] !== g ||
    n[48] !== o ||
    n[49] !== s.gizmo.id ||
    n[50] !== s.gizmo.short_url ||
    n[51] !== h ||
    n[52] !== f
      ? ((e = () => {
          if (!L || !I || M || F) return;
          Re(!0);
          let e = f.get(r),
            t = null;
          if (e != null) {
            let n = fe(e.pathname),
              r = n?.params.conversationId,
              i = n != null && `gizmoId` in n.params ? n.params.gizmoId : null;
            ((t =
              (r == null ? null : f.get(Ke, decodeURIComponent(r))) ??
              Se(e.pathname) ??
              (i == null ? null : de(i)) ??
              (x(`/projects`, e.pathname) == null
                ? null
                : new URLSearchParams(e.search).get(`projectId`)) ??
              (ve(e.pathname) ? Ae(e.state) : null)),
              t != null &&
                (t === s.gizmo.short_url ||
                  f.query.getData(ke, t)?.gizmo.id === s.gizmo.id) &&
                (t = s.gizmo.id));
          }
          (qe({
            scope: f,
            activeProjectId: t,
            navigate: g,
            projectId: s.gizmo.id,
            queryClient: h,
          })
            .catch(mt)
            .finally(() => Re(!1)),
            o(!1));
        }),
        (n[43] = L),
        (n[44] = I),
        (n[45] = F),
        (n[46] = M),
        (n[47] = g),
        (n[48] = o),
        (n[49] = s.gizmo.id),
        (n[50] = s.gizmo.short_url),
        (n[51] = h),
        (n[52] = f),
        (n[53] = e))
      : (e = n[53]);
    let t;
    return (
      n[54] !== F || n[55] !== s || n[56] !== e
        ? ((t = (0, Y.jsx)(Ze, {
            isDeleting: F,
            open: !0,
            project: s,
            onConfirm: e,
            onOpenChange: Pe,
          })),
          (n[54] = F),
          (n[55] = s),
          (n[56] = e),
          (n[57] = t))
        : (t = n[57]),
      t
    );
  }
  let yt;
  n[58] === u
    ? (yt = n[59])
    : ((yt = {
        "aria-describedby": void 0,
        shouldStopPointerDownPropagation: !1,
        onOpenAutoFocus: (e) => {
          (e.preventDefault(), u || y.current?.focus({ preventScroll: !0 }));
        },
      }),
      (n[58] = u),
      (n[59] = yt));
  let bt;
  n[60] !== P || n[61] !== o
    ? ((bt = (e) => {
        (e || !P) && o(e);
      }),
      (n[60] = P),
      (n[61] = o),
      (n[62] = bt))
    : (bt = n[62]);
  let xt = !P,
    St;
  n[63] !== Q || n[64] !== vt
    ? ((St = (e) => {
        (e.preventDefault(), Q && vt());
      }),
      (n[63] = Q),
      (n[64] = vt),
      (n[65] = St))
    : (St = n[65]);
  let Ct;
  n[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ct = (0, Y.jsx)(`header`, {
        ref: y,
        className: `flex min-h-14 shrink-0 items-center px-4 py-2.5 select-none focus:outline-none`,
        tabIndex: -1,
        children: (0, Y.jsx)(le, {
          className: `text-lg font-normal text-default`,
          children: (0, Y.jsx)(d, {
            id: `chatgptConversations.projectSettings.title`,
            defaultMessage: `Project settings`,
            description: `Title for ChatGPT project settings`,
          }),
        }),
      })),
      (n[66] = Ct))
    : (Ct = n[66]);
  let wt;
  n[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wt = (0, Y.jsx)(d, {
        id: `chatgptConversations.projectSettings.projectNameLabel`,
        defaultMessage: `Project name`,
        description: `Label for the ChatGPT project name field`,
      })),
      (n[67] = wt))
    : (wt = n[67]);
  let Tt;
  n[68] === S
    ? (Tt = n[69])
    : ((Tt = (0, Y.jsx)(`label`, {
        className: `text-sm text-default select-none`,
        htmlFor: S,
        children: wt,
      })),
      (n[68] = S),
      (n[69] = Tt));
  let Et;
  n[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Et = (0, Y.jsx)(v, {})), (n[70] = Et))
    : (Et = n[70]);
  let Dt;
  n[71] !== I || n[72] !== A || n[73] !== P || n[74] !== O || n[75] !== j
    ? ((Dt = (0, Y.jsx)(`div`, {
        className: `relative col-start-1 row-start-1 flex size-9 items-center justify-center self-center border-e border-primary-outline`,
        children: (0, Y.jsx)(it, {
          canEditProject: I,
          defaultIcon: Et,
          emoji: A,
          isSaving: P,
          onEmojiChange: _e,
          onThemeChange: be,
          projectName: O,
          theme: j,
          variant: `settings`,
        }),
      })),
      (n[71] = I),
      (n[72] = A),
      (n[73] = P),
      (n[74] = O),
      (n[75] = j),
      (n[76] = Dt))
    : (Dt = n[76]);
  let Ot;
  n[77] === m
    ? (Ot = n[78])
    : ((Ot = m.formatMessage({
        id: `chatgptConversations.projectSettings.projectNameLabel`,
        defaultMessage: `Project name`,
        description: `Label for the ChatGPT project name field`,
      })),
      (n[77] = m),
      (n[78] = Ot));
  let kt;
  n[79] === m
    ? (kt = n[80])
    : ((kt = m.formatMessage({
        id: `chatgptConversations.projectSettings.projectNamePlaceholder`,
        defaultMessage: `Copenhagen Trip`,
        description: `Default example project name shown as the project name field placeholder in ChatGPT project settings`,
      })),
      (n[79] = m),
      (n[80] = kt));
  let At = !I,
    jt;
  n[81] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((jt = (e) => ue(e.target.value)), (n[81] = jt))
    : (jt = n[81]);
  let Mt;
  n[82] !== u ||
  n[83] !== P ||
  n[84] !== O ||
  n[85] !== S ||
  n[86] !== Ot ||
  n[87] !== kt ||
  n[88] !== At
    ? ((Mt = (0, Y.jsx)(`input`, {
        id: S,
        autoComplete: `off`,
        autoFocus: u,
        "aria-label": Ot,
        className: `col-span-full row-start-1 w-full rounded-lg border border-primary-outline bg-surface px-2 py-2 ps-11 pe-9 text-sm text-default placeholder:text-tertiary focus:border-ring focus:outline-none`,
        disabled: P,
        name: `project-name`,
        placeholder: kt,
        readOnly: At,
        type: `text`,
        value: O,
        onChange: jt,
      })),
      (n[82] = u),
      (n[83] = P),
      (n[84] = O),
      (n[85] = S),
      (n[86] = Ot),
      (n[87] = kt),
      (n[88] = At),
      (n[89] = Mt))
    : (Mt = n[89]);
  let $;
  n[90] !== Dt || n[91] !== Mt
    ? (($ = (0, Y.jsxs)(`div`, {
        className: `grid gap-1`,
        children: [Dt, Mt],
      })),
      (n[90] = Dt),
      (n[91] = Mt),
      (n[92] = $))
    : ($ = n[92]);
  let Nt;
  n[93] !== Tt || n[94] !== $
    ? ((Nt = (0, Y.jsxs)(`section`, {
        className: `flex flex-col gap-2`,
        children: [Tt, $],
      })),
      (n[93] = Tt),
      (n[94] = $),
      (n[95] = Nt))
    : (Nt = n[95]);
  let Pt;
  n[96] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pt = (0, Y.jsx)(d, {
        id: `chatgptConversations.projectSettings.instructionsFieldLabel`,
        defaultMessage: `Instructions`,
        description: `Label for the editable instructions field in ChatGPT project settings`,
      })),
      (n[96] = Pt))
    : (Pt = n[96]);
  let Ft;
  n[97] === w
    ? (Ft = n[98])
    : ((Ft = (0, Y.jsx)(`label`, {
        className: `text-sm text-default`,
        htmlFor: w,
        children: Pt,
      })),
      (n[97] = w),
      (n[98] = Ft));
  let It;
  n[99] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((It = (0, Y.jsx)(d, {
        id: `chatgptConversations.projectSettings.instructionsDescription`,
        defaultMessage: `Set context and customize how ChatGPT responds in this project.`,
        description: `Supporting text below the instructions label in ChatGPT project settings explaining how project instructions influence responses`,
      })),
      (n[99] = It))
    : (It = n[99]);
  let Lt;
  n[100] === T
    ? (Lt = n[101])
    : ((Lt = (0, Y.jsx)(`span`, {
        id: T,
        className: `text-xs text-codex-description`,
        children: It,
      })),
      (n[100] = T),
      (n[101] = Lt));
  let Rt;
  n[102] !== Ft || n[103] !== Lt
    ? ((Rt = (0, Y.jsxs)(`div`, {
        className: `flex flex-col gap-0.5 select-none`,
        children: [Ft, Lt],
      })),
      (n[102] = Ft),
      (n[103] = Lt),
      (n[104] = Rt))
    : (Rt = n[104]);
  let zt = I && X ? `${T} ${ie}` : T,
    Bt = (I && X) || void 0,
    Vt;
  n[105] === m
    ? (Vt = n[106])
    : ((Vt = m.formatMessage({
        id: `chatgptConversations.projectSettings.instructionsPlaceholder`,
        defaultMessage: `e.g. “Respond in Spanish. Reference the latest JavaScript documentation. Keep answers short and focused.”`,
        description: `Placeholder for ChatGPT project instructions`,
      })),
      (n[105] = m),
      (n[106] = Vt));
  let Ht = !I,
    Ut;
  n[107] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ut = (e) => me(e.target.value)), (n[107] = Ut))
    : (Ut = n[107]);
  let Wt;
  n[108] !== k ||
  n[109] !== w ||
  n[110] !== P ||
  n[111] !== zt ||
  n[112] !== Bt ||
  n[113] !== Vt ||
  n[114] !== Ht
    ? ((Wt = (0, Y.jsx)(`textarea`, {
        id: w,
        className: `min-h-15 w-full rounded-lg border border-primary-outline bg-surface px-3 py-2 text-sm text-default placeholder:text-tertiary focus:border-ring focus:outline-none`,
        "aria-describedby": zt,
        "aria-invalid": Bt,
        disabled: P,
        name: `project-instructions`,
        placeholder: Vt,
        readOnly: Ht,
        rows: 2,
        value: k,
        onChange: Ut,
      })),
      (n[108] = k),
      (n[109] = w),
      (n[110] = P),
      (n[111] = zt),
      (n[112] = Bt),
      (n[113] = Vt),
      (n[114] = Ht),
      (n[115] = Wt))
    : (Wt = n[115]);
  let Gt;
  n[116] !== I || n[117] !== ie || n[118] !== X
    ? ((Gt =
        I && X
          ? (0, Y.jsx)(`p`, {
              id: ie,
              className: `mt-1 text-sm text-danger`,
              children: (0, Y.jsx)(d, {
                id: `chatgptConversations.projectSettings.instructionsTooLong`,
                defaultMessage: `Project instructions cannot be longer than {length} characters.`,
                description: `Validation error below project instructions when they exceed the maximum supported character count`,
                values: { length: Je },
              }),
            })
          : null),
      (n[116] = I),
      (n[117] = ie),
      (n[118] = X),
      (n[119] = Gt))
    : (Gt = n[119]);
  let Kt;
  n[120] !== Rt || n[121] !== Wt || n[122] !== Gt
    ? ((Kt = (0, Y.jsxs)(`section`, {
        className: `flex flex-col gap-2`,
        children: [Rt, Wt, Gt],
      })),
      (n[120] = Rt),
      (n[121] = Wt),
      (n[122] = Gt),
      (n[123] = Kt))
    : (Kt = n[123]);
  let qt;
  n[124] === W
    ? (qt = n[125])
    : ((qt = () => {
        W();
      }),
      (n[124] = W),
      (n[125] = qt));
  let Jt = nt && R,
    Yt;
  n[126] !== z ||
  n[127] !== P ||
  n[128] !== K ||
  n[129] !== G ||
  n[130] !== qt ||
  n[131] !== Jt
    ? ((Yt = (0, Y.jsx)(lt, {
        canEdit: z,
        isSaving: P,
        memoryScope: K,
        onMemoryScopeChange: Ce,
        onRetryWorkConversationCheck: qt,
        projectOnlyMemoryStatus: G,
        showSharedMemoryImmutableMessage: Jt,
      })),
      (n[126] = z),
      (n[127] = P),
      (n[128] = K),
      (n[129] = G),
      (n[130] = qt),
      (n[131] = Jt),
      (n[132] = Yt))
    : (Yt = n[132]);
  let Xt;
  n[133] !== R || n[134] !== K
    ? ((Xt = (0, Y.jsx)(st, { isSharedProject: R, memoryScope: K })),
      (n[133] = R),
      (n[134] = K),
      (n[135] = Xt))
    : (Xt = n[135]);
  let Zt;
  n[136] !== I || n[137] !== M || n[138] !== p || n[139] !== E || n[140] !== s
    ? ((Zt =
        p && I && Fe(s)
          ? (0, Y.jsx)(ot, {
              disabled: M,
              onSavingChange: (e) => {
                Oe((t) => t + (e ? 1 : -1));
              },
              projectId: s.gizmo.id,
              projectName: E,
            })
          : null),
      (n[136] = I),
      (n[137] = M),
      (n[138] = p),
      (n[139] = E),
      (n[140] = s),
      (n[141] = Zt))
    : (Zt = n[141]);
  let Qt;
  n[142] !== L ||
  n[143] !== I ||
  n[144] !== P ||
  n[145] !== s.gizmo.id ||
  n[146] !== f
    ? ((Qt = L
        ? (0, Y.jsx)(`div`, {
            children: (0, Y.jsx)(l, {
              color: `danger`,
              disabled: !I || P,
              size: `dialogAction`,
              type: `button`,
              onClick: () => {
                (tt({ scope: f, projectType: `cloud`, projectId: s.gizmo.id }),
                  Pe(!0));
              },
              children: (0, Y.jsx)(d, {
                id: `chatgptConversations.projectSettings.deleteProject`,
                defaultMessage: `Delete project`,
                description: `Button below the memory settings in the ChatGPT project settings dialog. Opens a confirmation before permanently deleting the project. Shown only to users allowed to delete it.`,
              }),
            }),
          })
        : null),
      (n[142] = L),
      (n[143] = I),
      (n[144] = P),
      (n[145] = s.gizmo.id),
      (n[146] = f),
      (n[147] = Qt))
    : (Qt = n[147]);
  let $t;
  n[148] !== Nt ||
  n[149] !== Kt ||
  n[150] !== Yt ||
  n[151] !== Xt ||
  n[152] !== Zt ||
  n[153] !== Qt
    ? (($t = (0, Y.jsxs)(`div`, {
        className: `flex min-h-0 flex-col gap-5 overflow-y-auto px-4 pt-2 pb-4`,
        children: [Nt, Kt, Yt, Xt, Zt, Qt],
      })),
      (n[148] = Nt),
      (n[149] = Kt),
      (n[150] = Yt),
      (n[151] = Xt),
      (n[152] = Zt),
      (n[153] = Qt),
      (n[154] = $t))
    : ($t = n[154]);
  let en;
  n[155] !== I ||
  n[156] !== Q ||
  n[157] !== Z ||
  n[158] !== q ||
  n[159] !== m ||
  n[160] !== P ||
  n[161] !== M ||
  n[162] !== o
    ? ((en =
        Z || !I
          ? (0, Y.jsx)(`footer`, {
              className: `flex shrink-0 items-center justify-end gap-2 border-t border-primary-outline bg-surface px-4 py-4 select-none`,
              children: I
                ? (0, Y.jsxs)(Y.Fragment, {
                    children: [
                      q
                        ? (0, Y.jsx)(`p`, {
                            className: `me-auto min-w-0 text-xs text-codex-description`,
                            children: (0, Y.jsx)(d, {
                              id: `chatgptConversations.projectSettings.memoryUpdateWarning`,
                              defaultMessage: `It may take a few hours for this project’s memory settings to update`,
                              description: `Notice beside Save in ChatGPT project settings after changing memory scope, explaining that the new setting may take a few hours to take effect`,
                            }),
                          })
                        : null,
                      (0, Y.jsx)(l, {
                        color: `outlineSurface`,
                        disabled: P,
                        onClick: () => o(!1),
                        size: `dialogAction`,
                        type: `button`,
                        children: (0, Y.jsx)(d, {
                          id: `chatgptConversations.projectSettings.cancel`,
                          defaultMessage: `Cancel`,
                          description: `Button in the ChatGPT project settings footer that closes the dialog without saving edits`,
                        }),
                      }),
                      (0, Y.jsx)(l, {
                        color: `primary`,
                        disabled: !Q,
                        loading: M,
                        size: `dialogAction`,
                        type: `submit`,
                        children: (0, Y.jsx)(d, {
                          id: `chatgptConversations.projectSettings.saveSettings`,
                          defaultMessage: `Save`,
                          description: `Button label for saving ChatGPT project settings`,
                        }),
                      }),
                    ],
                  })
                : (0, Y.jsxs)(Y.Fragment, {
                    children: [
                      (0, Y.jsx)(te, {
                        align: `center`,
                        side: `bottom`,
                        tooltipContent: m.formatMessage({
                          id: `chatgptConversations.projectSettings.viewOnlyDescription`,
                          defaultMessage: `You can only chat in this project.`,
                          description: `Tooltip explaining that a view-only project collaborator can chat in the project but cannot change its settings`,
                        }),
                        children: (0, Y.jsxs)(`span`, {
                          className: `me-auto flex cursor-interaction items-center gap-1.5 text-sm text-codex-description`,
                          children: [
                            (0, Y.jsx)(se, {}),
                            (0, Y.jsx)(d, {
                              id: `chatgptConversations.projectSettings.viewOnly`,
                              defaultMessage: `View-only`,
                              description: `Status in the ChatGPT project settings footer indicating that the current collaborator cannot edit the project`,
                            }),
                          ],
                        }),
                      }),
                      (0, Y.jsx)(l, {
                        color: `outlineSurface`,
                        onClick: () => o(!1),
                        size: `dialogAction`,
                        type: `button`,
                        children: (0, Y.jsx)(d, {
                          id: `chatgptConversations.projectSettings.close`,
                          defaultMessage: `Close`,
                          description: `Button in the read-only ChatGPT project settings footer that closes the dialog`,
                        }),
                      }),
                    ],
                  }),
            })
          : null),
      (n[155] = I),
      (n[156] = Q),
      (n[157] = Z),
      (n[158] = q),
      (n[159] = m),
      (n[160] = P),
      (n[161] = M),
      (n[162] = o),
      (n[163] = en))
    : (en = n[163]);
  let tn;
  n[164] !== St || n[165] !== $t || n[166] !== en
    ? ((tn = (0, Y.jsxs)(ee, {
        as: `form`,
        className: `max-h-[calc(100vh-6rem)] min-h-0 overflow-hidden`,
        variant: `chatgpt`,
        onKeyDownCapture: pt,
        onSubmit: St,
        children: [Ct, $t, en],
      })),
      (n[164] = St),
      (n[165] = $t),
      (n[166] = en),
      (n[167] = tn))
    : (tn = n[167]);
  let nn;
  return (
    n[168] !== yt || n[169] !== bt || n[170] !== xt || n[171] !== tn
      ? ((nn = (0, Y.jsx)(ne, {
          open: !0,
          contentProps: yt,
          onOpenChange: bt,
          showDialogClose: xt,
          size: `large`,
          variant: `chatgpt`,
          children: tn,
        })),
        (n[168] = yt),
        (n[169] = bt),
        (n[170] = xt),
        (n[171] = tn),
        (n[172] = nn))
      : (nn = n[172]),
    nn
  );
}
function pt(e) {
  e.key === `Enter` &&
    e.target instanceof HTMLInputElement &&
    e.preventDefault();
}
function mt() {}
var ht, J, Y;
function X() {
  return (X = e(() => {
    ((ht = Ce()),
      h(),
      P(),
      we(),
      k(),
      ue(),
      (J = ae()),
      f(),
      S(),
      A(),
      He(),
      p(),
      M(),
      w(),
      Te(),
      y(),
      m(),
      ie(),
      u(),
      T(),
      nt(),
      c(),
      o(),
      I(),
      F(),
      rt(),
      Ye(),
      Re(),
      Ue(),
      Oe(),
      Ge(),
      oe(),
      E(),
      L(),
      xe(),
      ct(),
      B(),
      z(),
      ft(),
      (Y = O()));
  }))();
}
X();
export {
  q as ChatGptProjectSettingsDialogV2,
  K as ChatGptProjectSettingsModal,
};
//# sourceMappingURL=dialog-b78edf47c056.js.map
