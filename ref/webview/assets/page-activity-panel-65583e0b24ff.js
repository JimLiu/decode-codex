import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AE as t,
  BT as n,
  Din as r,
  FLt as i,
  Gjt as a,
  H2 as o,
  Hcn as s,
  ILt as c,
  JJt as l,
  JZ as u,
  Jsn as d,
  ME as f,
  Mcn as p,
  Nin as m,
  Oin as h,
  PE as g,
  Q4 as _,
  QT as v,
  Qsn as y,
  Rin as b,
  Stn as x,
  U2 as S,
  Ucn as C,
  Wjt as w,
  XT as T,
  Xsn as E,
  Xv as D,
  Ysn as O,
  Yv as k,
  _7t as A,
  _C as j,
  _tn as M,
  ajt as N,
  cfn as P,
  cjt as F,
  eln as I,
  f7t as L,
  gtn as R,
  htn as z,
  jcn as B,
  ltn as V,
  qJt as H,
  qZ as ee,
  sfn as U,
  utn as W,
  vC as G,
  vtn as te,
  vtt as K,
  xtn as ne,
  y7t as re,
  zT as ie,
} from "./app-shared-122c56612a72.js";
import {
  BLn as ae,
  D5t as oe,
  G2t as se,
  GFn as q,
  Gtn as ce,
  H4 as le,
  ILn as ue,
  Jen as de,
  KFn as fe,
  LLn as pe,
  RLn as me,
  SFn as he,
  SGt as ge,
  THt as _e,
  V4 as ve,
  VLn as ye,
  Vtn as be,
  bHt as xe,
  bI as Se,
  ctn as Ce,
  fX as we,
  hI as Te,
  j5t as Ee,
  mX as De,
  nz as Oe,
  pX as ke,
  q2t as Ae,
  qFn as je,
  rz as Me,
  uX as Ne,
  vFn as Pe,
  wHt as Fe,
  xGt as Ie,
  xHt as Le,
  zLn as Re,
} from "./app-initial-69cd8dbddec5.js";
import { n as ze, t as Be } from "./avatar-cb103a85d768.js";
import { n as Ve, t as He } from "./detail-section-state-29c2010a2f69.js";
import { r as Ue, t as We } from "./label-53a2ad14b6ed.js";
function Ge(e) {
  let r = (0, Ke.c)(54),
    { children: i, label: a, onClose: o, storageKey: c, variant: l } = e,
    u = l === void 0 ? `default` : l,
    d = b(),
    f = n(),
    p;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { width: 0, height: 0 }), (r[0] = p))
    : (p = r[0]);
  let [m, h] = (0, qe.useState)(p),
    g = te(0),
    _ = te(null),
    v = m.width < 640,
    y = v ? `full` : `regular`,
    S;
  r[1] !== m.height || r[2] !== m.width
    ? ((S = ue({
        defaultWidth: 600,
        mainContentWidth: m.width,
        shellHeight: m.height,
      })),
      (r[1] = m.height),
      (r[2] = m.width),
      (r[3] = S))
    : (S = r[3]);
  let C = S,
    w;
  r[4] !== C || r[5] !== m.width || r[6] !== c || r[7] !== y
    ? ((w = (e) =>
        Math.min(
          m.width,
          me(
            e ??
              pe({
                defaultWidth: C,
                mainContentWidth: m.width,
                storageKey: c,
                widthMode: y,
              }),
            m.width,
            y,
          ),
        )),
      (r[4] = C),
      (r[5] = m.width),
      (r[6] = c),
      (r[7] = y),
      (r[8] = w))
    : (w = r[8]);
  let T = R(_, w),
    E;
  r[9] !== g || r[10] !== T
    ? ((E = { size: T, animation: g, isVisible: !0 }),
      (r[9] = g),
      (r[10] = T),
      (r[11] = E))
    : (E = r[11]);
  let { animatedSize: D } = ge(E),
    O,
    k;
  (r[12] !== g || r[13] !== f
    ? ((O = () => {
        let e = V(g, 1, f ? { duration: 0 } : Pe);
        return () => e.stop();
      }),
      (k = [g, f]),
      (r[12] = g),
      (r[13] = f),
      (r[14] = O),
      (r[15] = k))
    : ((O = r[14]), (k = r[15])),
    (0, qe.useLayoutEffect)(O, k));
  let A = Math.min(m.width, 320),
    j = m.width,
    M;
  r[16] !== m.width || r[17] !== y
    ? ((M = me(1, m.width, y)), (r[16] = m.width), (r[17] = y), (r[18] = M))
    : (M = r[18]);
  let N = Math.min(j, M),
    P;
  r[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => {
        let t = e?.parentElement;
        if (t == null) return;
        let n = () => {
          let e = t.clientWidth,
            n = t.clientHeight;
          h((t) =>
            t.width === e && t.height === n ? t : { width: e, height: n },
          );
        };
        n();
        let r = new ResizeObserver(n);
        return (r.observe(t), () => r.disconnect());
      }),
      (r[19] = P))
    : (P = r[19]);
  let F = v ? `absolute inset-y-0 end-0 z-20` : `relative`,
    I;
  r[20] === F
    ? (I = r[21])
    : ((I = s(`h-full min-h-0 min-w-0 shrink-0`, F)), (r[20] = F), (r[21] = I));
  let L;
  r[22] === D ? (L = r[23]) : ((L = { width: D }), (r[22] = D), (r[23] = L));
  let z, B;
  r[24] === g
    ? ((z = r[25]), (B = r[26]))
    : ((z = () => g.jump(1)),
      (B = () => g.jump(1)),
      (r[24] = g),
      (r[25] = z),
      (r[26] = B));
  let H;
  r[27] === o
    ? (H = r[28])
    : ((H = (e) => {
        e.key === `Escape` && !e.defaultPrevented && (e.stopPropagation(), o());
      }),
      (r[27] = o),
      (r[28] = H));
  let ee = t(d.locale) === `rtl` ? `right` : `left`,
    U = u !== `glass`,
    W;
  r[29] !== C ||
  r[30] !== g ||
  r[31] !== d ||
  r[32] !== N ||
  r[33] !== A ||
  r[34] !== m.width ||
  r[35] !== c ||
  r[36] !== u ||
  r[37] !== y ||
  r[38] !== _
    ? ((W =
        N > A
          ? {
              hitArea: u === `glass` ? `inside` : void 0,
              indicatorVisibility: u === `glass` ? `always` : void 0,
              ariaLabel: d.formatMessage({
                id: `splitView.resize`,
                defaultMessage: `Resize panels`,
                description: `Accessible name for the split-view resize handle`,
              }),
              defaultSize: C,
              maximumSize: N,
              minimumSize: A,
              setSize: (e) => {
                (g.jump(1), _.set(Re(e, m.width, y)));
              },
              onResizeEnd: (e) => {
                ye({
                  mainContentWidth: m.width,
                  storageKey: c,
                  width: e,
                  widthMode: y,
                });
              },
            }
          : void 0),
      (r[29] = C),
      (r[30] = g),
      (r[31] = d),
      (r[32] = N),
      (r[33] = A),
      (r[34] = m.width),
      (r[35] = c),
      (r[36] = u),
      (r[37] = y),
      (r[38] = _),
      (r[39] = W))
    : (W = r[39]);
  let G;
  r[40] !== i || r[41] !== ee || r[42] !== U || r[43] !== W || r[44] !== T
    ? ((G = (0, Je.jsx)(Fe, {
        width: T,
        edge: ee,
        showBorder: U,
        showBackground: !1,
        resizer: W,
        children: i,
      })),
      (r[40] = i),
      (r[41] = ee),
      (r[42] = U),
      (r[43] = W),
      (r[44] = T),
      (r[45] = G))
    : (G = r[45]);
  let K;
  return (
    r[46] !== a ||
    r[47] !== I ||
    r[48] !== L ||
    r[49] !== z ||
    r[50] !== B ||
    r[51] !== H ||
    r[52] !== G
      ? ((K = (0, Je.jsx)(x.aside, {
          ref: P,
          className: I,
          "aria-label": a,
          style: L,
          onPointerDownCapture: z,
          onKeyDownCapture: B,
          onKeyDown: H,
          children: G,
        })),
        (r[46] = a),
        (r[47] = I),
        (r[48] = L),
        (r[49] = z),
        (r[50] = B),
        (r[51] = H),
        (r[52] = G),
        (r[53] = K))
      : (K = r[53]),
    K
  );
}
var Ke, qe, Je;
function Ye() {
  return (Ye = e(() => {
    ((Ke = U()),
      C(),
      W(),
      ne(),
      M(),
      z(),
      (qe = P()),
      h(),
      ie(),
      he(),
      _e(),
      Ie(),
      ae(),
      (Je = I()));
  }))();
}
function Xe(e, t) {
  let n = [],
    r;
  for (let [i, a] of e.entries()) {
    let e = t[a],
      o = e == null ? NaN : Date.parse(e.changed_at);
    if (e == null || !Number.isFinite(o)) {
      r = void 0;
      continue;
    }
    let s = e.actor,
      c = r?.attribution.actor,
      l = s.account_user_id?.trim();
    if (
      r != null &&
      s.actor_type === c?.actor_type &&
      (s.actor_type !== `agent` ||
        (s.agent_kind === `o`) == (c.agent_kind === `o`)) &&
      (s.actor_type === `system` || (l && l === c.account_user_id?.trim()))
    ) {
      ((r.endIndex = i),
        o > Date.parse(r.attribution.changed_at) && (r.attribution = e));
      continue;
    }
    let u = { attribution: e, blockId: a, endIndex: i, index: i };
    (n.push(u), (r = u));
  }
  return n;
}
function Ze() {
  return (Ze = e(() => {}))();
}
function Qe(e) {
  let t = (0, it.c)(42),
    { document: n, onRevealSection: r, pageId: i } = e,
    a = b(),
    s = (0, at.useId)(),
    c = Ae(),
    [l, u] = (0, at.useState)(20),
    { data: d, isError: p, isPending: h, refetch: g } = A(Ee, i);
  if (h) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsxs)(`div`, {
            className: `flex flex-col gap-5`,
            role: `status`,
            children: [
              (0, J.jsx)(`span`, {
                className: `sr-only`,
                children: (0, J.jsx)(m, {
                  id: `codex.space.page.attribution.loading`,
                  defaultMessage: `Loading edit details…`,
                  description: `Accessible status while recent Page edit details are fetched`,
                }),
              }),
              [0, 1, 2].map(nt),
            ],
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (p) {
    let e;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(`p`, {
          className: `text-sm text-secondary`,
          role: `status`,
          children: (0, J.jsx)(m, {
            id: `codex.space.page.attribution.error`,
            defaultMessage: `Edit details unavailable`,
            description: `Error shown when recent block edit attribution for a shared Page cannot be loaded`,
          }),
        })),
        (t[1] = e))
      : (e = t[1]);
    let n;
    t[2] === g
      ? (n = t[3])
      : ((n = () => {
          g();
        }),
        (t[2] = g),
        (t[3] = n));
    let r;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, J.jsx)(m, {
          id: `codex.space.page.attribution.retry`,
          defaultMessage: `Try again`,
          description: `Button that retries loading recent Page edits`,
        })),
        (t[4] = r))
      : (r = t[4]);
    let i;
    return (
      t[5] === n
        ? (i = t[6])
        : ((i = (0, J.jsxs)(`div`, {
            className: `flex flex-col items-start gap-3`,
            children: [
              e,
              (0, J.jsx)(f, {
                color: `secondary`,
                size: `compact`,
                onClick: n,
                children: r,
              }),
            ],
          })),
          (t[5] = n),
          (t[6] = i)),
      i
    );
  }
  if (d == null || Object.keys(d.blockAttributions).length === 0) {
    let e;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(He, {
            children: (0, J.jsx)(m, {
              id: `codex.space.page.attribution.empty`,
              defaultMessage: `No edit details available`,
              description: `Empty state shown when a shared Page has no block-level authorship information`,
            }),
          })),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let v, y, x, S, C, w;
  if (
    t[8] !== d.actorDisplays ||
    t[9] !== d.blockAttributions ||
    t[10] !== n ||
    t[11] !== s ||
    t[12] !== a ||
    t[13] !== c ||
    t[14] !== r ||
    t[15] !== l
  ) {
    v = Object.entries(d.blockAttributions).filter(tt).sort(et);
    let e = v.slice(0, l),
      i;
    t[22] !== a || t[23] !== c
      ? ((i = (e) => {
          let [, t] = e,
            { unit: n, value: r } = ke(t.changed_at, c);
          return a.formatRelativeTime(-r, n, {
            numeric: `always`,
            style: `narrow`,
          });
        }),
        (t[22] = a),
        (t[23] = c),
        (t[24] = i))
      : (i = t[24]);
    let u = e.map(i),
      p = Xe(e.map($e), d.blockAttributions),
      h = n == null ? void 0 : ce(n),
      g = h == null ? void 0 : new Set(h.order.toArray());
    C = `flex flex-col gap-4`;
    let b = `${s}-go-to-section`,
      E;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((E = (0, J.jsx)(m, {
          id: `codex.space.page.activity.goToSection`,
          defaultMessage: `Go to section`,
          description: `Tooltip for the action that scrolls the Page to the section shown in an edit preview`,
        })),
        (t[25] = E))
      : (E = t[25]),
      t[26] === b
        ? (w = t[27])
        : ((w = (0, J.jsx)(`span`, {
            id: b,
            className: `sr-only`,
            children: E,
          })),
          (t[26] = b),
          (t[27] = w)),
      (y = `flex flex-col gap-5`),
      t[28] === a
        ? (x = t[29])
        : ((x = a.formatMessage({
            id: `codex.space.page.activity.recentSections`,
            defaultMessage: `Recently edited sections`,
            description: `Accessible label for the Page edits list, which shows the latest edit to each section rather than a complete version history`,
          })),
          (t[28] = a),
          (t[29] = x)),
      (S = p.map((t) => {
        let { attribution: n, blockId: i, index: c, endIndex: l } = t,
          p = d.actorDisplays.find(
            (e) => e.account_user_id === n.actor.account_user_id,
          )?.display_name,
          v = n.actor.actor_type === `agent` && n.actor.agent_kind === `o`,
          y =
            n.actor.actor_type === `agent` && p != null
              ? a.formatMessage(
                  {
                    id: `codex.space.page.attribution.authorizedAgent`,
                    defaultMessage: `AI agent authorized by {name}`,
                    description: `Label for a Page block edited by an AI agent acting with permission from the named user; name identifies who authorized the agent, not the direct editor`,
                  },
                  { name: p },
                )
              : (p ??
                a.formatMessage(
                  {
                    id: `codex.space.page.attribution.actor`,
                    defaultMessage: `{type, select, agent {AI agent} system {System} user {A collaborator} other {Another contributor}}`,
                    description: `Display label for the person, AI agent, system, or unknown actor that last edited a shared Page block when a personal display name is unavailable`,
                  },
                  { type: n.actor.actor_type },
                )),
          b;
        return (
          (b = v
            ? (0, J.jsx)(`img`, {
                className: `block size-6 object-contain`,
                alt: ``,
                "aria-hidden": !0,
                draggable: !1,
                src: le,
              })
            : n.actor.actor_type === `agent`
              ? (0, J.jsx)(o, { "aria-hidden": !0 })
              : (0, J.jsx)(Be, {
                  accountUserId:
                    n.actor.actor_type === `user` && p != null
                      ? n.actor.account_user_id
                      : null,
                  name: y,
                  size: `sm`,
                })),
          (0, J.jsx)(
            `li`,
            {
              className: `flex flex-col`,
              children: (0, J.jsx)(Oe, {
                size: `compact`,
                avatar: b,
                label: (0, J.jsx)(`span`, {
                  className: `block wrap-break-word whitespace-normal`,
                  title: v ? void 0 : y,
                  children: v ? (0, J.jsx)(We, { ownerName: p }) : y,
                }),
                trailingContent: null,
                children: (0, J.jsx)(`ul`, {
                  className: `flex flex-col`,
                  children: e.slice(c, l + 1).map((e, t) => {
                    let [n, i] = e,
                      o = h == null || !g?.has(n) ? void 0 : be(h, n),
                      l = o?.text.toJSON(),
                      d = rt(l, a),
                      p = o != null && r != null,
                      v = u[c + t],
                      y = v === u[c + t - 1],
                      b = (0, J.jsxs)(`span`, {
                        className: `flex w-full items-start gap-3 py-1.5`,
                        children: [
                          (0, J.jsx)(`span`, {
                            id: `${s}-${n}`,
                            className: `line-clamp-2 min-w-0 flex-1 text-start text-sm wrap-break-word whitespace-normal text-secondary`,
                            title: d,
                            children: d,
                          }),
                          (0, J.jsxs)(`span`, {
                            className: `flex shrink-0 items-center gap-1 text-xs text-secondary`,
                            children: [
                              (0, J.jsx)(`time`, {
                                className: `shrink-0 tabular-nums`,
                                dateTime: i.changed_at,
                                title: a.formatDate(i.changed_at, {
                                  dateStyle: `medium`,
                                  timeStyle: `short`,
                                }),
                                children: (0, J.jsx)(`span`, {
                                  className: y ? `opacity-0` : void 0,
                                  children: v,
                                }),
                              }),
                              p
                                ? (0, J.jsx)(_, {
                                    className: `opacity-0 group-hover/activity-section:opacity-100 group-focus-visible/activity-section:opacity-100`,
                                  })
                                : null,
                            ],
                          }),
                        ],
                      });
                    return (0, J.jsx)(
                      `li`,
                      {
                        children: p
                          ? (0, J.jsx)(T, {
                              tooltipContent: (0, J.jsx)(m, {
                                id: `codex.space.page.activity.goToSection`,
                                defaultMessage: `Go to section`,
                                description: `Tooltip for the action that scrolls the Page to the section shown in an edit preview`,
                              }),
                              children: (0, J.jsx)(f, {
                                className: `group/activity-section w-full`,
                                color: `ghostMuted`,
                                size: `inline`,
                                onClick: () => r(n),
                                "aria-labelledby": `${s}-go-to-section ${s}-${n}`,
                                children: b,
                              }),
                            })
                          : (0, J.jsx)(`div`, {
                              className: `flex flex-col gap-1`,
                              children: b,
                            }),
                      },
                      n,
                    );
                  }),
                }),
              }),
            },
            i,
          )
        );
      })),
      (t[8] = d.actorDisplays),
      (t[9] = d.blockAttributions),
      (t[10] = n),
      (t[11] = s),
      (t[12] = a),
      (t[13] = c),
      (t[14] = r),
      (t[15] = l),
      (t[16] = v),
      (t[17] = y),
      (t[18] = x),
      (t[19] = S),
      (t[20] = C),
      (t[21] = w));
  } else
    ((v = t[16]),
      (y = t[17]),
      (x = t[18]),
      (S = t[19]),
      (C = t[20]),
      (w = t[21]));
  let E;
  t[30] !== y || t[31] !== x || t[32] !== S
    ? ((E = (0, J.jsx)(`ul`, { className: y, "aria-label": x, children: S })),
      (t[30] = y),
      (t[31] = x),
      (t[32] = S),
      (t[33] = E))
    : (E = t[33]);
  let D;
  t[34] !== v.length || t[35] !== l
    ? ((D =
        v.length > l
          ? (0, J.jsx)(f, {
              className: `shrink-0 justify-center`,
              color: `ghost`,
              size: `compact`,
              onClick: () => u(l + 20),
              children: (0, J.jsx)(m, {
                id: `codex.space.page.activity.moreEdits`,
                defaultMessage: `Show more`,
                description: `Button that reveals more recently edited sections in the Page activity panel`,
              }),
            })
          : null),
      (t[34] = v.length),
      (t[35] = l),
      (t[36] = D))
    : (D = t[36]);
  let O;
  return (
    t[37] !== C || t[38] !== w || t[39] !== E || t[40] !== D
      ? ((O = (0, J.jsxs)(`div`, { className: C, children: [w, E, D] })),
        (t[37] = C),
        (t[38] = w),
        (t[39] = E),
        (t[40] = D),
        (t[41] = O))
      : (O = t[41]),
    O
  );
}
function $e(e) {
  let [t] = e;
  return t;
}
function et(e, t) {
  let [, n] = e,
    [, r] = t;
  return r.changed_at.localeCompare(n.changed_at);
}
function tt(e) {
  let [, t] = e;
  return Number.isFinite(Date.parse(t.changed_at));
}
function nt(e) {
  return (0, J.jsx)(
    `div`,
    {
      "aria-hidden": !0,
      className: `flex flex-col`,
      children: (0, J.jsx)(Oe, {
        size: `compact`,
        avatar: (0, J.jsx)(`div`, {
          className: `size-6 shrink-0 overflow-hidden rounded-full`,
          children: (0, J.jsx)(q, { size: `fill` }),
        }),
        label: (0, J.jsx)(q, { className: `w-1/2`, size: `sm` }),
        trailingContent: null,
        children: (0, J.jsxs)(`div`, {
          className: `flex items-start gap-3`,
          children: [
            (0, J.jsx)(fe, {
              className: `min-w-0 flex-1`,
              lines: 2,
              seed: `page-edits-${e}`,
            }),
            (0, J.jsx)(q, { className: `w-12 shrink-0`, size: `sm` }),
          ],
        }),
      }),
    },
    e,
  );
}
function rt(e, t) {
  if (e == null)
    return t.formatMessage({
      id: `codex.space.page.activity.unavailableSection`,
      defaultMessage: `Section unavailable`,
      description: `Edit preview when the section is no longer available in the current Page`,
    });
  let n = e.replace(/^(?:[ \t]*\r?\n)+/, ``).split(
      `
`,
      2,
    ).join(`
`),
    r = B(n, { extensions: [d()], mdastExtensions: [E()] }).children[0];
  return r?.type === `table` ||
    r?.type === `code` ||
    r?.type === `thematicBreak` ||
    r?.type === `html`
    ? t.formatMessage(
        {
          id: `codex.space.page.activity.structuredSectionExcerpt`,
          defaultMessage: `{type, select, table {Table} code {Code block} thematicBreak {Divider} html {HTML block} other {Section}}`,
          description: `Plain-string edit preview used in a section link and its tooltip instead of flattening table cells, code, or HTML`,
        },
        { type: r.type },
      )
    : c(n.slice(0, r?.position?.end.offset)) ||
        (r?.type === `paragraph` &&
        r.children.some((e) => e.type === `link` && u(e.url)?.kind === `page`)
          ? t.formatMessage({
              id: `codex.space.page.activity.pageLinkSection`,
              defaultMessage: `Page link`,
              description: `Edit preview for a Page link that has no text label`,
            })
          : r?.type === `paragraph` &&
              r.children.some((e) => e.type === `image`)
            ? t.formatMessage({
                id: `codex.space.page.activity.imageSection`,
                defaultMessage: `Image`,
                description: `Edit preview for an image without a text description`,
              })
            : r == null
              ? t.formatMessage({
                  id: `codex.space.page.activity.emptySection`,
                  defaultMessage: `Empty section`,
                  description: `Edit preview for an available Page section with no content`,
                })
              : t.formatMessage({
                  id: `codex.space.page.activity.sectionWithoutText`,
                  defaultMessage: `Section without text`,
                  description: `Edit preview for an available section that contains no readable text`,
                }));
}
var it, at, J;
function ot() {
  return (ot = e(() => {
    ((it = U()),
      Ce(),
      L(),
      p(),
      y(),
      O(),
      i(),
      ee(),
      (at = P()),
      h(),
      ve(),
      g(),
      Ve(),
      De(),
      K(),
      je(),
      v(),
      se(),
      S(),
      ze(),
      oe(),
      Ue(),
      Me(),
      (J = I()));
  }))();
}
function st(e) {
  let t = (0, mt.c)(43),
    { pageId: n, active: r } = e,
    i = r === void 0 || r,
    a = b(),
    [o, s] = (0, ht.useState)(X),
    c = re(de),
    u = i && c != null,
    d;
  t[0] === n
    ? (d = t[1])
    : ((d = (e) => {
        let { pageParam: t, signal: r } = e;
        return N.safeGet(`/pages/{page_id}/views`, {
          parameters: {
            path: { page_id: n },
            query: { cursor: t || void 0, limit: X },
          },
          signal: r,
        });
      }),
      (t[0] = n),
      (t[1] = d));
  let p;
  t[2] !== c || t[3] !== n
    ? ((p = [`space`, `page-view-history`, c, n]),
      (t[2] = c),
      (t[3] = n),
      (t[4] = p))
    : (p = t[4]);
  let h;
  t[5] !== u || t[6] !== d || t[7] !== p
    ? ((h = {
        enabled: u,
        getNextPageParam: pt,
        initialPageParam: ``,
        queryFn: d,
        queryKey: p,
        refetchOnMount: `always`,
        retry: !1,
        staleTime: w.THIRTY_SECONDS,
      }),
      (t[5] = u),
      (t[6] = d),
      (t[7] = p),
      (t[8] = h))
    : (h = t[8]);
  let {
      data: g,
      fetchNextPage: _,
      hasNextPage: v,
      isError: y,
      isFetchingNextPage: x,
      isFetchNextPageError: S,
      isPending: C,
      refetch: T,
    } = l(h),
    E,
    D,
    O,
    k,
    A,
    j;
  if (
    t[9] !== g?.pages ||
    t[10] !== a ||
    t[11] !== y ||
    t[12] !== C ||
    t[13] !== T ||
    t[14] !== o
  ) {
    j = g?.pages.flatMap(ft);
    let e;
    t[21] === g?.pages
      ? (e = t[22])
      : ((e = new Map(g?.pages.flatMap(ut))), (t[21] = g?.pages), (t[22] = e));
    let n = e,
      r;
    t[23] === a
      ? (r = t[24])
      : ((r = a.formatMessage({
          id: `codex.space.page.viewHistory.unknownPerson`,
          defaultMessage: `Unknown person`,
          description: `Privacy-safe fallback name shown when a shared Page viewer's workspace display name is unavailable`,
        })),
        (t[23] = a),
        (t[24] = r));
    let i = r;
    ((D = `flex flex-col gap-4`),
      t[25] === C
        ? (O = t[26])
        : ((O = C
            ? (0, Y.jsxs)(`div`, {
                role: `status`,
                children: [
                  (0, Y.jsx)(`span`, {
                    className: `sr-only`,
                    children: (0, Y.jsx)(m, {
                      id: `codex.space.page.viewHistory.loading`,
                      defaultMessage: `Loading…`,
                      description: `Accessible status while the list of people who viewed a shared Page is loading`,
                    }),
                  }),
                  (0, Y.jsx)(`div`, {
                    "aria-hidden": !0,
                    className: `flex flex-col gap-2`,
                    children: (0, Y.jsx)(`div`, {
                      className: `flex flex-col`,
                      children: [`w-2/3`, `w-1/2`, `w-3/4`].map(lt),
                    }),
                  }),
                ],
              })
            : null),
          (t[25] = C),
          (t[26] = O)),
      (k =
        y && j == null
          ? (0, Y.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                (0, Y.jsx)(`span`, {
                  className: `text-sm text-codex-description`,
                  children: (0, Y.jsx)(m, {
                    id: `codex.space.page.viewHistory.error`,
                    defaultMessage: `Could not load view history`,
                    description: `Error shown when the owner-only list of people who viewed a shared Page cannot be retrieved`,
                  }),
                }),
                (0, Y.jsx)(f, {
                  color: `secondary`,
                  size: `compact`,
                  onClick: () => {
                    T();
                  },
                  children: (0, Y.jsx)(m, {
                    id: `codex.space.page.viewHistory.retry`,
                    defaultMessage: `Try again`,
                    description: `Button that retries loading the list of people who viewed a shared Page after the request failed`,
                  }),
                }),
              ],
            })
          : null),
      (A =
        j?.length === 0
          ? (0, Y.jsx)(`span`, {
              className: `text-sm text-codex-description`,
              children: (0, Y.jsx)(m, {
                id: `codex.space.page.viewHistory.empty`,
                defaultMessage: `No views yet`,
                description: `Empty state shown when nobody has recorded a view of the current shared Page`,
              }),
            })
          : null),
      (E =
        j != null && j.length > 0
          ? (0, Y.jsx)(`div`, {
              className: `flex flex-col`,
              role: `list`,
              "aria-label": a.formatMessage({
                id: `codex.space.page.viewHistory.viewers`,
                defaultMessage: `Page viewers`,
                description: `Accessible label for the list of people who viewed the current Page`,
              }),
              children: j.slice(0, o).map((e) => {
                let t = n.get(e.account_user_id) ?? i;
                return (0, Y.jsx)(
                  `div`,
                  {
                    role: `listitem`,
                    children: (0, Y.jsx)(Oe, {
                      size: `compact`,
                      avatar: (0, Y.jsx)(Be, {
                        accountUserId: n.has(e.account_user_id)
                          ? e.account_user_id
                          : null,
                        name: t,
                        size: `sm`,
                      }),
                      label: (0, Y.jsx)(`span`, { title: t, children: t }),
                      trailingContent: (0, Y.jsx)(`time`, {
                        className: `shrink-0 text-xs text-secondary tabular-nums`,
                        dateTime: e.last_viewed_at,
                        title: a.formatDate(e.last_viewed_at, {
                          dateStyle: `medium`,
                          timeStyle: `short`,
                        }),
                        children: (0, Y.jsx)(Ne, {
                          dateString: e.last_viewed_at,
                          format: `relative`,
                        }),
                      }),
                    }),
                  },
                  e.account_user_id,
                );
              }),
            })
          : null),
      (t[9] = g?.pages),
      (t[10] = a),
      (t[11] = y),
      (t[12] = C),
      (t[13] = T),
      (t[14] = o),
      (t[15] = E),
      (t[16] = D),
      (t[17] = O),
      (t[18] = k),
      (t[19] = A),
      (t[20] = j));
  } else
    ((E = t[15]),
      (D = t[16]),
      (O = t[17]),
      (k = t[18]),
      (A = t[19]),
      (j = t[20]));
  let M;
  t[27] === S
    ? (M = t[28])
    : ((M = S
        ? (0, Y.jsx)(`p`, {
            className: `text-sm text-secondary`,
            role: `status`,
            children: (0, Y.jsx)(m, {
              id: `codex.space.page.viewHistory.moreError`,
              defaultMessage: `Couldn’t load more views. Try again below.`,
              description: `Message shown when loading another page of viewers fails; the existing viewers remain visible and the load-more button retries`,
            }),
          })
        : null),
      (t[27] = S),
      (t[28] = M));
  let P;
  t[29] !== _ || t[30] !== v || t[31] !== x || t[32] !== j || t[33] !== o
    ? ((P =
        (j != null && j.length > o) || v
          ? (0, Y.jsx)(f, {
              className: `shrink-0 justify-center`,
              color: `ghost`,
              loading: x,
              size: `compact`,
              onClick: () => {
                j != null && j.length > o
                  ? s(j.length)
                  : _().then((e) => {
                      e.isError || s(ct);
                    });
              },
              children: (0, Y.jsx)(m, {
                id: `codex.space.page.viewHistory.showMoreViewers`,
                defaultMessage: `Show more viewers`,
                description: `Button that reveals more people who viewed a shared Page, loading the next group when needed`,
              }),
            })
          : null),
      (t[29] = _),
      (t[30] = v),
      (t[31] = x),
      (t[32] = j),
      (t[33] = o),
      (t[34] = P))
    : (P = t[34]);
  let F;
  return (
    t[35] !== E ||
    t[36] !== M ||
    t[37] !== P ||
    t[38] !== D ||
    t[39] !== O ||
    t[40] !== k ||
    t[41] !== A
      ? ((F = (0, Y.jsxs)(`div`, {
          className: D,
          children: [O, k, A, E, M, P],
        })),
        (t[35] = E),
        (t[36] = M),
        (t[37] = P),
        (t[38] = D),
        (t[39] = O),
        (t[40] = k),
        (t[41] = A),
        (t[42] = F))
      : (F = t[42]),
    F
  );
}
function ct(e) {
  return e + X;
}
function lt(e) {
  return (0, Y.jsx)(
    Oe,
    {
      size: `compact`,
      avatar: (0, Y.jsx)(`span`, {
        className: `size-6 shrink-0 overflow-hidden rounded-full`,
        children: (0, Y.jsx)(q, { as: `span`, size: `fill` }),
      }),
      label: (0, Y.jsx)(q, { className: e, size: `sm` }),
      trailingContent: (0, Y.jsx)(q, {
        className: `w-12 shrink-0`,
        size: `sm`,
      }),
    },
    e,
  );
}
function ut(e) {
  return (e.actor_displays ?? []).map(dt);
}
function dt(e) {
  return [e.account_user_id, e.display_name];
}
function ft(e) {
  return e.items;
}
function pt(e) {
  return e.next_cursor ?? void 0;
}
var mt, ht, Y, X;
function gt() {
  return (gt = e(() => {
    ((mt = U()),
      H(),
      L(),
      (ht = P()),
      h(),
      g(),
      we(),
      je(),
      ze(),
      oe(),
      Me(),
      a(),
      F(),
      (Y = I()),
      (X = 20));
  }))();
}
function _t(e) {
  let t = (0, vt.c)(29),
    {
      open: n,
      versions: r,
      canViewEdits: i,
      canViewHistory: a,
      document: o,
      view: s,
      onViewChange: c,
      onClose: l,
      onRevealSection: u,
      pageId: d,
    } = e,
    f = n === void 0 || n,
    p = i === void 0 || i,
    h = b(),
    g = (0, Z.useId)(),
    _ = (0, Z.useRef)(null),
    v = (0, Z.useRef)(!1),
    y = re(Se),
    x = [`views`, `edits`, `versions`].filter(
      (e) =>
        (e === `views` && a) ||
        (e === `edits` && p) ||
        (e === `versions` && r != null),
    ),
    S = x.includes(s) ? s : x[0],
    C;
  t[0] === s ? (C = t[1]) : ((C = [s]), (t[0] = s), (t[1] = C));
  let [w, T] = (0, Z.useState)(C);
  S != null && !w.includes(S) && T([...w, S]);
  let E = c != null && x.length > 1,
    D,
    O;
  if (
    (t[2] === a
      ? ((D = t[3]), (O = t[4]))
      : ((D = () => {
          !a &&
            v.current &&
            ((v.current = !1),
            _.current
              ?.querySelector(
                `[role="tab"][aria-selected="true"], [data-page-activity-view]:not([hidden]) :is([role="tabpanel"], [role="region"])`,
              )
              ?.focus());
        }),
        (O = [a]),
        (t[2] = a),
        (t[3] = D),
        (t[4] = O)),
    (0, Z.useLayoutEffect)(D, O),
    !f || S == null)
  )
    return null;
  let A = Ge,
    M;
  t[5] === h
    ? (M = t[6])
    : ((M = h.formatMessage($.title)), (t[5] = h), (t[6] = M));
  let N;
  t[7] === g
    ? (N = t[8])
    : ((N = (e) => {
        v.current =
          e.target.id === `${g}-views-tab` ||
          e.target.closest(`[data-page-activity-view="views"]`) != null;
      }),
      (t[7] = g),
      (t[8] = N));
  let P;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => {
        e.currentTarget.contains(e.relatedTarget) || (v.current = !1);
      }),
      (t[9] = P))
    : (P = t[9]);
  let F = xe,
    I;
  t[10] === h
    ? (I = t[11])
    : ((I = h.formatMessage({
        id: `codex.space.page.activity.close`,
        defaultMessage: `Close page activity`,
        description: `Accessible label for closing the Page activity side panel`,
      })),
      (t[10] = h),
      (t[11] = I));
  let L;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Q.jsx)(`h2`, {
        className: `truncate text-sm font-medium select-none`,
        children: (0, Q.jsx)(m, { ...$.title }),
      })),
      (t[12] = L))
    : (L = t[12]);
  let R = E
      ? (0, Q.jsx)(k, {
          ariaLabel: h.formatMessage($.title),
          onSelect: c,
          selectedKey: S,
          tabs: x.map((e) => ({
            key: e,
            name: (0, Q.jsx)(m, { ...$[e] }),
            panelId: `${g}-${e}`,
          })),
        })
      : null,
    z = x.map((e) =>
      (0, Q.jsx)(
        `div`,
        {
          className: S === e ? `flex min-h-0 flex-1 flex-col` : `hidden`,
          hidden: S !== e,
          inert: S !== e,
          "data-page-activity-view": e,
          children:
            e === `versions`
              ? (0, Q.jsx)(`div`, {
                  id: `${g}-${e}`,
                  className: `flex min-h-0 flex-1 flex-col`,
                  role: E ? `tabpanel` : `region`,
                  "aria-labelledby": E ? `${g}-${e}-tab` : void 0,
                  "aria-label": E ? void 0 : h.formatMessage($[e]),
                  tabIndex: 0,
                  children: w.includes(e) ? r : null,
                })
              : (0, Q.jsx)(j, {
                  className: `relative grid min-h-0 flex-1 overflow-hidden`,
                  fade: `mask`,
                  scrollClassName: `min-h-0 overflow-y-auto overscroll-contain px-toolbar py-3 focus-visible:outline-2 focus-visible:outline-ring`,
                  scrollProps: {
                    id: `${g}-${e}`,
                    role: E ? `tabpanel` : `region`,
                    "aria-labelledby": E ? `${g}-${e}-tab` : void 0,
                    "aria-label": E ? void 0 : h.formatMessage($[e]),
                    tabIndex: 0,
                    style: { scrollPaddingBottom: y },
                  },
                  children: (0, Q.jsx)(`div`, {
                    style: { paddingBottom: y },
                    children:
                      w.includes(e) &&
                      (e === `views`
                        ? (0, Q.jsx)(st, { active: S === `views`, pageId: d })
                        : (0, Q.jsx)(Qe, {
                            document: o,
                            onRevealSection: u,
                            pageId: d,
                          })),
                  }),
                }),
        },
        e,
      ),
    ),
    B;
  t[13] !== l ||
  t[14] !== F.DetailPanel ||
  t[15] !== I ||
  t[16] !== L ||
  t[17] !== R ||
  t[18] !== z
    ? ((B = (0, Q.jsx)(F.DetailPanel, {
        placement: `embedded`,
        variant: `glass`,
        onClose: l,
        closeLabel: I,
        leading: L,
        actions: R,
        children: z,
      })),
      (t[13] = l),
      (t[14] = F.DetailPanel),
      (t[15] = I),
      (t[16] = L),
      (t[17] = R),
      (t[18] = z),
      (t[19] = B))
    : (B = t[19]);
  let V;
  t[20] !== N || t[21] !== P || t[22] !== B
    ? ((V = (0, Q.jsx)(`div`, {
        ref: _,
        className: `h-full min-h-0 p-2`,
        onFocusCapture: N,
        onBlurCapture: P,
        children: B,
      })),
      (t[20] = N),
      (t[21] = P),
      (t[22] = B),
      (t[23] = V))
    : (V = t[23]);
  let H;
  return (
    t[24] !== A || t[25] !== l || t[26] !== V || t[27] !== M
      ? ((H = (0, Q.jsx)(A, {
          label: M,
          onClose: l,
          storageKey: `pages:activity-panel-width`,
          variant: `glass`,
          children: V,
        })),
        (t[24] = A),
        (t[25] = l),
        (t[26] = V),
        (t[27] = M),
        (t[28] = H))
      : (H = t[28]),
    H
  );
}
var vt, Z, Q, $;
function yt() {
  return (yt = e(() => {
    ((vt = U()),
      L(),
      (Z = P()),
      h(),
      Le(),
      Ye(),
      G(),
      ot(),
      gt(),
      Te(),
      D(),
      (Q = I()),
      ($ = r({
        title: {
          id: `codex.space.page.activity.title`,
          defaultMessage: `Page activity`,
          description: `Heading for the side panel containing versions, edits, and views of the current Page`,
        },
        views: {
          id: `codex.space.page.activity.views`,
          defaultMessage: `Views`,
          description: `Tab showing the people who viewed the current Page`,
        },
        edits: {
          id: `codex.space.page.activity.edits`,
          defaultMessage: `Edits`,
          description: `Tab showing who last edited each section of the current Page`,
        },
        versions: {
          id: `codex.space.page.activity.versions`,
          defaultMessage: `Versions`,
          description: `Tab showing saved Page versions and comparison controls`,
        },
      })));
  }))();
}
export { Ze as i, yt as n, Xe as r, _t as t };
//# sourceMappingURL=page-activity-panel-65583e0b24ff.js.map
