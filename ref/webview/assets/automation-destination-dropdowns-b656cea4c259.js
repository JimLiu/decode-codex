import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $_t as t,
  A7 as n,
  AO as r,
  C3t as i,
  CM as a,
  Cst as o,
  Din as s,
  Dlt as c,
  Elt as l,
  GJt as u,
  H3 as d,
  Hcn as f,
  Hst as p,
  KJt as m,
  KNt as h,
  ME as g,
  MO as _,
  MS as v,
  Mst as y,
  NA as b,
  NS as x,
  Nin as S,
  Nst as C,
  O5t as w,
  OO as T,
  Oat as E,
  Oin as D,
  Ott as O,
  PE as k,
  Q3 as A,
  QT as j,
  R7t as M,
  Rin as N,
  SM as P,
  Sst as F,
  Ucn as I,
  Ust as L,
  XT as ee,
  ZA as te,
  _7t as R,
  _E as z,
  aRt as B,
  aw as V,
  bot as ne,
  cC as H,
  cfn as U,
  eln as W,
  evt as G,
  f7t as K,
  gP as re,
  iw as ie,
  iwt as ae,
  kat as oe,
  ktt as se,
  mE as ce,
  oC as le,
  ost as ue,
  pC as de,
  pFt as fe,
  q7 as pe,
  r6 as me,
  rwt as he,
  sfn as q,
  sst as ge,
  tM as _e,
  vP as ve,
  vYt as ye,
  vtt as be,
  xot as xe,
  y7t as Se,
} from "./app-shared-122c56612a72.js";
import {
  DLt as Ce,
  ELt as we,
  Fgt as Te,
  Imn as Ee,
  M3 as De,
  Njt as Oe,
  Pgt as ke,
  Pjt as Ae,
  Pmn as je,
  Rmn as Me,
  dW as Ne,
  fW as Pe,
  fsn as Fe,
  gsn as Ie,
  j3 as Le,
  lgn as Re,
  nR as ze,
  nin as Be,
  tR as Ve,
  tin as He,
  ugn as Ue,
} from "./app-initial-69cd8dbddec5.js";
import { Hl as We, Ul as J, Wl as Ge } from "./app-primary-1a9a7a89414a.js";
function Ke(e) {
  let t = (0, qe.c)(54),
    {
      className: n,
      selectedProjectId: r,
      projects: i,
      placeholder: a,
      projectlessActionLabel: o,
      projectlessLabel: s,
      align: c,
      showIcon: u,
      includeChats: d,
      localOnlyTooltip: m,
      onChange: h,
    } = e,
    _ = c === void 0 ? `start` : c,
    b = u === void 0 || u,
    x = d === void 0 || d,
    C = N(),
    { remoteConnections: w } = Be(),
    T = De(w).length > 0,
    E;
  t[0] !== C || t[1] !== s
    ? ((E =
        s ??
        C.formatMessage({
          id: `components.projectDropdown.projectless`,
          defaultMessage: `Chats`,
          description: `Label for selecting the chats target in the project dropdown`,
        })),
      (t[0] = C),
      (t[1] = s),
      (t[2] = E))
    : (E = t[2]);
  let D = E,
    O;
  if (t[3] !== i || t[4] !== r) {
    let e;
    (t[6] === r
      ? (e = t[7])
      : ((e = (e) => e.projectId === r), (t[6] = r), (t[7] = e)),
      (O = i.find(e)),
      (t[3] = i),
      (t[4] = r),
      (t[5] = O));
  } else O = t[5];
  let k = O,
    A = x && r === `~`,
    j = A ? D : (k?.label ?? a),
    M = ie;
  A ? (M = we) : k?.isCodexWorktree === !0 && (M = ke);
  let P;
  t[8] === C
    ? (P = t[9])
    : ((P = C.formatMessage({
        id: `components.projectDropdown.ariaLabel`,
        defaultMessage: `Project`,
        description: `Aria label for project dropdown`,
      })),
      (t[8] = C),
      (t[9] = P));
  let F;
  t[10] === n ? (F = t[11]) : ((F = f(`min-w-0`, n)), (t[10] = n), (t[11] = F));
  let I;
  t[12] !== M || t[13] !== b
    ? ((I = b ? (0, Y.jsx)(M, { className: `icon-xs shrink-0` }) : null),
      (t[12] = M),
      (t[13] = b),
      (t[14] = I))
    : (I = t[14]);
  let L;
  t[15] === j
    ? (L = t[16])
    : ((L = (0, Y.jsx)(`span`, {
        className: `truncate text-start text-default`,
        children: j,
      })),
      (t[15] = j),
      (t[16] = L));
  let te;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, Y.jsx)(v, { className: `icon-2xs shrink-0 text-tertiary` })),
      (t[17] = te))
    : (te = t[17]);
  let R;
  t[18] !== P || t[19] !== F || t[20] !== I || t[21] !== L
    ? ((R = (0, Y.jsxs)(g, {
        "aria-label": P,
        size: `composerSm`,
        color: `ghost`,
        className: F,
        children: [I, L, te],
      })),
      (t[18] = P),
      (t[19] = F),
      (t[20] = I),
      (t[21] = L),
      (t[22] = R))
    : (R = t[22]);
  let z;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Y.jsx)(S, {
        id: `components.projectDropdown.title`,
        defaultMessage: `Project`,
        description: `Header label above project options`,
      })),
      (t[23] = z))
    : (z = t[23]);
  let B;
  t[24] !== T || t[25] !== C || t[26] !== m
    ? ((B = T
        ? (0, Y.jsx)(ee, {
            tooltipContent: m,
            side: `top`,
            align: `center`,
            children: (0, Y.jsx)(`button`, {
              type: `button`,
              className: `inline-flex shrink-0 cursor-interaction items-center justify-center text-codex-description hover:text-default`,
              "aria-label": C.formatMessage({
                id: `components.projectDropdown.localOnlyTooltipLabel`,
                defaultMessage: `Project availability details`,
                description: `Aria label for the project local-only info tooltip trigger`,
              }),
              children: (0, Y.jsx)(Oe, { className: `icon-2xs` }),
            }),
          })
        : null),
      (t[24] = T),
      (t[25] = C),
      (t[26] = m),
      (t[27] = B))
    : (B = t[27]);
  let V;
  t[28] === B
    ? (V = t[29])
    : ((V = (0, Y.jsx)(H.Title, {
        children: (0, Y.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-1`,
          children: [z, B],
        }),
      })),
      (t[28] = B),
      (t[29] = V));
  let U;
  if (t[30] !== h || t[31] !== i || t[32] !== r) {
    let e;
    (t[34] !== h || t[35] !== r
      ? ((e = (e) => {
          let t = e.isCodexWorktree === !0 ? l : ne,
            n = e.gitRepos[0]?.rootFolder,
            i = n != null && n !== e.label;
          return (0, Y.jsx)(
            H.Item,
            {
              leftIconAsset: t,
              rightIconAsset: e.projectId === r ? y : void 0,
              onSelect: () => {
                h(e.projectId);
              },
              children: (0, Y.jsxs)(`div`, {
                className: `flex items-center gap-1`,
                children: [
                  (0, Y.jsx)(`span`, { children: e.label }),
                  i
                    ? (0, Y.jsx)(`span`, {
                        className: `truncate text-sm text-codex-description`,
                        children: n,
                      })
                    : null,
                ],
              }),
            },
            e.projectId,
          );
        }),
        (t[34] = h),
        (t[35] = r),
        (t[36] = e))
      : (e = t[36]),
      (U = i.map(e)),
      (t[30] = h),
      (t[31] = i),
      (t[32] = r),
      (t[33] = U));
  } else U = t[33];
  let W;
  t[37] === i.length
    ? (W = t[38])
    : ((W =
        i.length === 0
          ? (0, Y.jsx)(H.Message, {
              compact: !0,
              children: (0, Y.jsx)(S, {
                id: `components.projectDropdown.empty`,
                defaultMessage: `No project folders available`,
                description: `Fallback label when no project options are available`,
              }),
            })
          : null),
      (t[37] = i.length),
      (t[38] = W));
  let G;
  t[39] !== U || t[40] !== W
    ? ((G = (0, Y.jsxs)(H.Section, {
        className: `flex flex-col [--edge-fade-distance:1.5rem]`,
        children: [U, W],
      })),
      (t[39] = U),
      (t[40] = W),
      (t[41] = G))
    : (G = t[41]);
  let K;
  t[42] !== D || t[43] !== x || t[44] !== A || t[45] !== h || t[46] !== o
    ? ((K =
        x && (o == null || !A)
          ? (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(H.Separator, {}),
                (0, Y.jsx)(H.Section, {
                  className: `flex flex-col`,
                  children: (0, Y.jsx)(H.Item, {
                    leftIconAsset: o == null ? p : se,
                    rightIconAsset: o == null && A ? y : void 0,
                    onSelect: () => {
                      h(`~`);
                    },
                    children: o ?? D,
                  }),
                }),
              ],
            })
          : null),
      (t[42] = D),
      (t[43] = x),
      (t[44] = A),
      (t[45] = h),
      (t[46] = o),
      (t[47] = K))
    : (K = t[47]);
  let re;
  return (
    t[48] !== _ || t[49] !== R || t[50] !== V || t[51] !== G || t[52] !== K
      ? ((re = (0, Y.jsxs)(le, {
          align: _,
          contentWidth: `workspace`,
          contentMaxHeight: `tall`,
          contentClassName: `pb-2`,
          triggerButton: R,
          children: [V, G, K],
        })),
        (t[48] = _),
        (t[49] = R),
        (t[50] = V),
        (t[51] = G),
        (t[52] = K),
        (t[53] = re))
      : (re = t[53]),
    re
  );
}
var qe, Y;
function Je() {
  return (Je = e(() => {
    ((qe = q()),
      c(),
      L(),
      C(),
      xe(),
      O(),
      I(),
      ye(),
      D(),
      Le(),
      k(),
      de(),
      j(),
      Ce(),
      x(),
      V(),
      Ae(),
      Te(),
      He(),
      (Y = W()));
  }))();
}
function Ye(e) {
  let t = (0, Xe.c)(25),
    {
      className: n,
      align: r,
      ariaLabel: i,
      children: a,
      defaultOpen: o,
      selectedLabel: s,
      size: c,
    } = e,
    l = r === void 0 ? `start` : r,
    u = c === void 0 ? `composerSm` : c,
    d = N(),
    p = (0, Ze.useId)(),
    [m, h] = (0, Ze.useState)(o ?? !1),
    _;
  t[0] === n ? (_ = t[1]) : ((_ = f(`min-w-0`, n)), (t[0] = n), (t[1] = _));
  let v;
  t[2] !== i || t[3] !== d
    ? ((v =
        i ??
        d.formatMessage({
          id: `threadPicker.search`,
          defaultMessage: `Search chats`,
          description: `Search input placeholder in the shared chat picker`,
        })),
      (t[2] = i),
      (t[3] = d),
      (t[4] = v))
    : (v = t[4]);
  let y;
  t[5] === s
    ? (y = t[6])
    : ((y =
        s ??
        (0, X.jsx)(S, {
          id: `threadPicker.placeholder`,
          defaultMessage: `Choose a chat`,
          description: `Placeholder for an unselected shared chat picker`,
        })),
      (t[5] = s),
      (t[6] = y));
  let b;
  t[7] !== p || t[8] !== y
    ? ((b = (0, X.jsx)(`span`, {
        id: p,
        className: `truncate text-start text-default`,
        children: y,
      })),
      (t[7] = p),
      (t[8] = y),
      (t[9] = b))
    : (b = t[9]);
  let x;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, X.jsx)(me, { className: `text-tertiary` })), (t[10] = x))
    : (x = t[10]);
  let C;
  t[11] !== p || t[12] !== u || t[13] !== _ || t[14] !== v || t[15] !== b
    ? ((C = (0, X.jsxs)(g, {
        className: _,
        "aria-label": v,
        "aria-describedby": p,
        color: `ghost`,
        radius: `full`,
        size: u,
        children: [b, x],
      })),
      (t[11] = p),
      (t[12] = u),
      (t[13] = _),
      (t[14] = v),
      (t[15] = b),
      (t[16] = C))
    : (C = t[16]);
  let w;
  t[17] !== a || t[18] !== m
    ? ((w = m ? a(() => h(!1)) : null), (t[17] = a), (t[18] = m), (t[19] = w))
    : (w = t[19]);
  let T;
  return (
    t[20] !== l || t[21] !== m || t[22] !== C || t[23] !== w
      ? ((T = (0, X.jsx)(We, {
          align: l,
          contentMaxHeight: `tall`,
          contentWidth: `workspace`,
          open: m,
          onOpenChange: h,
          triggerButton: C,
          children: w,
        })),
        (t[20] = l),
        (t[21] = m),
        (t[22] = C),
        (t[23] = w),
        (t[24] = T))
      : (T = t[24]),
    T
  );
}
var Xe, Ze, X;
function Qe() {
  return (Qe = e(() => {
    ((Xe = q()), I(), (Ze = U()), D(), k(), Ge(), be(), (X = W()));
  }))();
}
var Z;
function $e() {
  return ($e = e(() => {
    (D(),
      (Z = s({
        newChatEachRun: {
          id: `settings.automations.destination.newChatEachRun`,
          defaultMessage: `New chat each run`,
          description: `Option to start a separate new chat every time a scheduled task runs`,
        },
        newDedicatedChat: {
          id: `settings.automations.destination.newDedicatedChat`,
          defaultMessage: `New chat for this task`,
          description: `Option to create one dedicated chat when saving a new scheduled task, then reuse that chat for every run`,
        },
      })));
  }))();
}
function et(e, t) {
  let n = (0, rt.c)(6),
    { data: r } = Se(Ue),
    { data: i } = Se(ve),
    a = Se(it),
    o;
  return (
    n[0] !== t ||
    n[1] !== r?.items ||
    n[2] !== a ||
    n[3] !== i?.threadIds ||
    n[4] !== e
      ? ((o = tt({
          automations: r?.items ?? [],
          conversations: a,
          pinnedThreadIds: i?.threadIds ?? [],
          selectedThreadId: e,
          automationId: t,
        })),
        (n[0] = t),
        (n[1] = r?.items),
        (n[2] = a),
        (n[3] = i?.threadIds),
        (n[4] = e),
        (n[5] = o))
      : (o = n[5]),
    o
  );
}
function tt({
  automations: e,
  conversations: t,
  pinnedThreadIds: n,
  selectedThreadId: r,
  automationId: a,
}) {
  let o = new Set(
      e.flatMap((e) =>
        !i(e) ||
        e.id === a ||
        e.status !== `ACTIVE` ||
        e.targetThreadId.trim().length === 0
          ? []
          : [e.targetThreadId],
      ),
    ),
    s = new Map(
      t
        .filter((e) => e.hostId == null || ae(e.hostId))
        .map((e) => [String(e.id), e]),
    ),
    c = new Set(n),
    l = [...n, ...Array.from(s.keys()).filter((e) => !c.has(e))].flatMap(
      (e) => {
        let t = s.get(e);
        return t == null ||
          nt(t) ||
          t.threadSource === `pull_request_fix_automation` ||
          G(t.threadStartKind, t.threadSource)
          ? []
          : [
              {
                threadId: t.id,
                title: t.title ?? e,
                createdAt: t.createdAt ?? null,
                projectId: t.projectId ?? null,
                projectLabel: t.projectLabel ?? null,
                isPinned: c.has(e),
                isUnavailable: o.has(e),
              },
            ];
      },
    ),
    u = r == null ? void 0 : s.get(r),
    d = nt(u) || u?.threadSource === `pull_request_fix_automation`,
    f = G(u?.threadStartKind, u?.threadSource);
  return (
    r != null &&
      r.length > 0 &&
      !l.some((e) => e.threadId === r) &&
      l.unshift({
        threadId: w(u?.id ?? r),
        title: u?.title ?? r,
        createdAt: u?.createdAt ?? null,
        projectId: u?.projectId ?? null,
        projectLabel: u?.projectLabel ?? null,
        isPinned: c.has(r),
        isUnavailable: d || f || o.has(r),
      }),
    l
  );
}
function nt(e) {
  return (
    e != null &&
    (e.parentThreadId != null || B(e.source)?.parentThreadId != null)
  );
}
var rt, it;
function at() {
  return (at = e(() => {
    ((rt = q()),
      fe(),
      K(),
      ye(),
      te(),
      he(),
      t(),
      re(),
      m(),
      h(),
      Ne(),
      je(),
      Fe(),
      Re(),
      (it = M(
        u,
        ({ get: e }) =>
          e(Me).flatMap((t) => {
            let n = e(Ee, t);
            if (n?.kind !== `local` || n.conversationId == null) return [];
            let r = n.conversationId,
              i = e(Ie, t);
            return [
              {
                id: r,
                title: e(Pe, { hostId: n.hostId ?? `local`, threadId: r }),
                createdAt: e(b, r) ?? n.summary?.createdAt ?? null,
                hostId: n.hostId ?? void 0,
                parentThreadId:
                  e(_e, r) ??
                  (n.summary?.parentThreadId == null
                    ? null
                    : w(n.summary.parentThreadId)) ??
                  B(n.source)?.parentThreadId ??
                  null,
                source: n.source ?? void 0,
                threadSource: e(P, r) ?? n.summary?.threadSource ?? null,
                threadStartKind: e(a, r) ?? n.summary?.threadStartKind,
                projectId: i?.projectId ?? null,
                projectLabel: i?.label ?? null,
              },
            ];
          }),
        {
          isEqual: (e, t) =>
            e.length === t.length &&
            e.every((e, n) => {
              let r = t[n];
              return (
                r != null &&
                e.id === r.id &&
                e.title === r.title &&
                e.createdAt === r.createdAt &&
                e.hostId === r.hostId &&
                nt(e) === nt(r) &&
                e.threadSource === r.threadSource &&
                e.threadStartKind === r.threadStartKind &&
                e.projectId === r.projectId &&
                e.projectLabel === r.projectLabel
              );
            }),
        },
      )));
  }))();
}
function ot(e) {
  let t = (0, lt.c)(25),
    { allowNewThread: i, draft: a, setDraft: o, onClose: s } = e,
    c = N(),
    l = et(a.targetThreadId, a.id),
    u = [
      {
        id: `new-chat-each-run`,
        label: c.formatMessage(Z.newChatEachRun),
        isSelected: a.kind === `cron`,
        onSelect: () => {
          o(ct);
        },
      },
      ...(i && a.id == null
        ? [
            {
              id: `new-dedicated-chat`,
              label: c.formatMessage(Z.newDedicatedChat),
              isSelected: a.kind === `heartbeat` && a.targetThreadId == null,
              onSelect: () => {
                o(st);
              },
            },
          ]
        : []),
    ],
    [f, p] = (0, ut.useState)(``),
    m = f.trim(),
    h;
  t[0] === c
    ? (h = t[1])
    : ((h = c.formatMessage({
        id: `threadPicker.search`,
        defaultMessage: `Search chats`,
        description: `Search input placeholder in the shared chat picker`,
      })),
      (t[0] = c),
      (t[1] = h));
  let g = h,
    _ = c.formatMessage({
      id: `threadPicker.otherChats`,
      defaultMessage: `Other chats`,
      description: `Heading for chats without a project in the shared chat picker`,
    }),
    v = c.formatMessage({
      id: `threadPicker.pinnedChats`,
      defaultMessage: `Pinned chats`,
      description: `Heading for pinned chats in the shared chat picker`,
    }),
    y = l.filter(
      (e) =>
        m.length === 0 || ze(e.title, m) > 0 || ze(e.projectLabel ?? ``, m) > 0,
    ),
    b = new Map();
  for (let e of y) {
    let t = `projectless`;
    e.isPinned
      ? (t = `pinned`)
      : e.projectId != null && (t = `project:${e.projectId}`);
    let n = e.isPinned ? v : e.projectLabel?.trim() || _,
      r = b.get(t);
    r == null ? b.set(t, { label: n, options: [e] }) : r.options.push(e);
  }
  let x = u.filter((e) => m.length === 0 || ze(e.label, m) > 0),
    C;
  t[2] !== f || t[3] !== g || t[4] !== p
    ? ((C = (0, Q.jsx)(J.Input, {
        "aria-label": g,
        placeholder: g,
        value: f,
        onValueChange: p,
      })),
      (t[2] = f),
      (t[3] = g),
      (t[4] = p),
      (t[5] = C))
    : (C = t[5]);
  let w;
  t[6] !== x || t[7] !== s
    ? ((w = x.map((e) =>
        (0, Q.jsx)(
          J.Item,
          {
            icon: (0, Q.jsx)(pe, {}),
            rightIcon: e.isSelected ? (0, Q.jsx)(A, {}) : void 0,
            value: e.id,
            onSelect: () => {
              (e.onSelect(), s());
            },
            children: e.label,
          },
          e.id,
        ),
      )),
      (t[6] = x),
      (t[7] = s),
      (t[8] = w))
    : (w = t[8]);
  let E;
  t[9] !== a || t[10] !== c || t[11] !== s || t[12] !== o
    ? ((E = (e) => {
        let [t, i] = e;
        return (0, Q.jsxs)(
          `div`,
          {
            "aria-label": i.label,
            role: `group`,
            children: [
              (0, Q.jsx)(`div`, {
                className: `px-2 pt-2 pb-1 text-xs text-codex-description`,
                children: i.label,
              }),
              i.options.map((e) =>
                (0, Q.jsx)(
                  J.Item,
                  {
                    disabled: e.isUnavailable,
                    icon: e.isPinned ? (0, Q.jsx)(n, {}) : (0, Q.jsx)(d, {}),
                    rightIcon:
                      a.kind === `heartbeat` && e.threadId === a.targetThreadId
                        ? (0, Q.jsx)(A, {})
                        : void 0,
                    value: e.threadId,
                    onSelect: () => {
                      (o((t) =>
                        r({
                          draft: T(t, `thread`),
                          threadId: e.threadId,
                          title: e.title,
                        }),
                      ),
                        s());
                    },
                    children: (0, Q.jsxs)(`div`, {
                      className: `flex min-w-0 items-center gap-1`,
                      children: [
                        (0, Q.jsx)(`span`, {
                          className: `truncate`,
                          children: e.title,
                        }),
                        e.isPinned && e.projectLabel
                          ? (0, Q.jsx)(`span`, {
                              className: `truncate text-sm text-codex-description`,
                              children: e.projectLabel,
                            })
                          : null,
                        e.createdAt == null
                          ? null
                          : (0, Q.jsx)(`span`, {
                              className: `truncate text-sm text-codex-description`,
                              children: c.formatDate(new Date(e.createdAt), {
                                dateStyle: `medium`,
                              }),
                            }),
                      ],
                    }),
                  },
                  e.threadId,
                ),
              ),
            ],
          },
          t,
        );
      }),
      (t[9] = a),
      (t[10] = c),
      (t[11] = s),
      (t[12] = o),
      (t[13] = E))
    : (E = t[13]);
  let D = Array.from(b, E),
    O;
  t[14] !== x.length || t[15] !== y
    ? ((O =
        x.length === 0 && y.length === 0
          ? (0, Q.jsx)(H.Message, {
              compact: !0,
              children: (0, Q.jsx)(S, {
                id: `threadPicker.noChatsFound`,
                defaultMessage: `No chats found`,
                description: `Empty state in the shared chat picker`,
              }),
            })
          : null),
      (t[14] = x.length),
      (t[15] = y),
      (t[16] = O))
    : (O = t[16]);
  let k;
  t[17] !== w || t[18] !== D || t[19] !== O
    ? ((k = (0, Q.jsxs)(J.List, {
        className: `flex flex-col [--edge-fade-distance:1.5rem]`,
        children: [w, D, O],
      })),
      (t[17] = w),
      (t[18] = D),
      (t[19] = O),
      (t[20] = k))
    : (k = t[20]);
  let j;
  return (
    t[21] !== g || t[22] !== C || t[23] !== k
      ? ((j = (0, Q.jsxs)(J.Root, { label: g, children: [C, k] })),
        (t[21] = g),
        (t[22] = C),
        (t[23] = k),
        (t[24] = j))
      : (j = t[24]),
    j
  );
}
function st(e) {
  return { ...T(e, `thread`), targetThreadId: null };
}
function ct(e) {
  return T(e, `new-task`);
}
var lt, ut, Q;
function dt() {
  return (dt = e(() => {
    ((lt = q()),
      (ut = U()),
      D(),
      Ve(),
      Ge(),
      de(),
      be(),
      $e(),
      _(),
      at(),
      (Q = W()));
  }))();
}
var ft;
function pt() {
  return (pt = e(() => {
    (D(),
      (ft = s({
        cloud: {
          id: `inbox.automations.executionLocation.cloud`,
          defaultMessage: `Cloud`,
          description: `Scheduled task execution option that continues running in the cloud when this computer is off`,
        },
        local: {
          id: `inbox.automations.executionLocation.local`,
          defaultMessage: `This device`,
          description: `Scheduled task execution option that runs on the current device`,
        },
        label: {
          id: `inbox.automations.executionLocation.label`,
          defaultMessage: `Runs on`,
          description: `Label for choosing whether a scheduled task runs on this device or in the cloud`,
        },
      })));
  }))();
}
function mt(e) {
  let t = (0, _t.c)(25),
    { selectedLocation: n, onSelect: r } = e,
    i = N(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(S, { ...ft.cloud })), (t[0] = a))
    : (a = t[0]);
  let o = a,
    s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(S, { ...ft.local })), (t[1] = s))
    : (s = t[1]);
  let c = s,
    l;
  t[2] !== i || t[3] !== n
    ? ((l = i.formatMessage(
        {
          id: `inbox.automations.executionLocation.ariaLabel`,
          defaultMessage: `Runs on: {location, select, cloud {Cloud} other {This device}}`,
          description: `Accessible label for a scheduled task's selected cloud or on-device execution location`,
        },
        { location: n },
      )),
      (t[2] = i),
      (t[3] = n),
      (t[4] = l))
    : (l = t[4]);
  let u = n === `cloud` ? o : c,
    d;
  t[5] === u
    ? (d = t[6])
    : ((d = (0, $.jsx)(`span`, {
        className: `truncate text-start text-default`,
        children: u,
      })),
      (t[5] = u),
      (t[6] = d));
  let f;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(ce, {
        className: `shrink-0 text-tertiary`,
        "aria-hidden": !1,
        legacyIcon: v,
        asset16: F,
        legacyClassName: `icon-2xs`,
      })),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] !== l || t[9] !== d
    ? ((p = (0, $.jsxs)(g, {
        "aria-label": l,
        className: `min-w-0`,
        size: `composerSm`,
        color: `ghost`,
        children: [d, f],
      })),
      (t[8] = l),
      (t[9] = d),
      (t[10] = p))
    : (p = t[10]);
  let m = n === `local` ? y : void 0,
    h;
  t[11] === r
    ? (h = t[12])
    : ((h = () => r(`local`)), (t[11] = r), (t[12] = h));
  let _;
  t[13] !== m || t[14] !== h
    ? ((_ = (0, $.jsx)($.Fragment, {
        children: (0, $.jsx)(H.Item, {
          leftIconAsset: oe,
          rightIconAsset: m,
          onSelect: h,
          children: c,
        }),
      })),
      (t[13] = m),
      (t[14] = h),
      (t[15] = _))
    : (_ = t[15]);
  let b = n === `cloud` ? y : void 0,
    x;
  t[16] === r
    ? (x = t[17])
    : ((x = () => r(`cloud`)), (t[16] = r), (t[17] = x));
  let C;
  t[18] !== b || t[19] !== x
    ? ((C = (0, $.jsx)(H.Item, {
        leftIconAsset: ue,
        rightIconAsset: b,
        onSelect: x,
        children: o,
      })),
      (t[18] = b),
      (t[19] = x),
      (t[20] = C))
    : (C = t[20]);
  let w;
  return (
    t[21] !== _ || t[22] !== C || t[23] !== p
      ? ((w = (0, $.jsxs)(le, {
          align: `end`,
          contentWidth: `menu`,
          triggerButton: p,
          children: [_, C],
        })),
        (t[21] = _),
        (t[22] = C),
        (t[23] = p),
        (t[24] = w))
      : (w = t[24]),
    w
  );
}
function ht(e) {
  let t = (0, _t.c)(16),
    { allowNewThread: n, draft: r, align: i, className: a, setDraft: o } = e,
    s = n !== void 0 && n,
    c = i === void 0 ? `start` : i,
    l = N(),
    u;
  if (r.kind === `cron`) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, { ...Z.newChatEachRun })), (t[0] = e))
      : (e = t[0]),
      (u = e));
  } else if (r.targetThreadId != null) {
    let e;
    (t[1] === r.targetThreadId
      ? (e = t[2])
      : ((e = (0, $.jsx)(gt, { threadId: r.targetThreadId })),
        (t[1] = r.targetThreadId),
        (t[2] = e)),
      (u = e));
  } else if (s && r.id == null) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, { ...Z.newDedicatedChat })), (t[3] = e))
      : (e = t[3]),
      (u = e));
  }
  let d;
  t[4] === l
    ? (d = t[5])
    : ((d = l.formatMessage({
        id: `settings.automations.destination.ariaLabel`,
        defaultMessage: `Scheduled task destination`,
        description: `Accessible label for choosing whether a scheduled task creates a new chat each run or continues in a specific chat`,
      })),
      (t[4] = l),
      (t[5] = d));
  let f;
  t[6] !== s || t[7] !== r || t[8] !== o
    ? ((f = (e) =>
        (0, $.jsx)(ot, {
          allowNewThread: s,
          draft: r,
          setDraft: o,
          onClose: e,
        })),
      (t[6] = s),
      (t[7] = r),
      (t[8] = o),
      (t[9] = f))
    : (f = t[9]);
  let p;
  return (
    t[10] !== c || t[11] !== a || t[12] !== u || t[13] !== d || t[14] !== f
      ? ((p = (0, $.jsx)(Ye, {
          className: a,
          align: c,
          ariaLabel: d,
          selectedLabel: u,
          size: `toolbar`,
          children: f,
        })),
        (t[10] = c),
        (t[11] = a),
        (t[12] = u),
        (t[13] = d),
        (t[14] = f),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
function gt(e) {
  let { threadId: t } = e;
  return R(Pe, { hostId: `local`, threadId: w(t) }) ?? t;
}
var _t, $;
function vt() {
  return (vt = e(() => {
    ((_t = q()),
      C(),
      o(),
      ge(),
      E(),
      K(),
      ye(),
      D(),
      Qe(),
      k(),
      de(),
      z(),
      x(),
      h(),
      Ne(),
      $e(),
      dt(),
      pt(),
      ($ = W()));
  }))();
}
export { pt as a, ft as i, mt as n, Ke as o, vt as r, Je as s, ht as t };
//# sourceMappingURL=automation-destination-dropdowns-b656cea4c259.js.map
