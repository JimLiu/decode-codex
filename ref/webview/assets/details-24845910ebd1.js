import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  ADt as n,
  Am as r,
  B3 as i,
  Din as a,
  Ey as o,
  FE as s,
  Fh as c,
  GJt as l,
  GS as u,
  Gr as d,
  HS as f,
  IE as p,
  KJt as m,
  KS as h,
  Kr as g,
  ME as _,
  Nin as v,
  Nw as y,
  Oin as b,
  PE as x,
  Ph as S,
  Pw as C,
  Rin as w,
  Sin as T,
  Ty as E,
  UPt as D,
  US as O,
  WS as k,
  Y5t as A,
  YPt as j,
  YS as M,
  ZS as N,
  _7t as P,
  cC as F,
  cfn as I,
  d6 as L,
  dw as R,
  eC as ee,
  eln as z,
  f7t as B,
  g7 as V,
  i6 as te,
  i7t as ne,
  jm as re,
  k4 as ie,
  l8 as ae,
  m7t as oe,
  oC as se,
  pC as ce,
  q4 as le,
  rtt as ue,
  sfn as H,
  tC as de,
  uw as fe,
  vtt as pe,
  w8 as me,
  y7t as U,
  zDt as he,
} from "./app-shared-122c56612a72.js";
import {
  CH as ge,
  Mt as _e,
  RCn as ve,
  SH as ye,
  Xwn as be,
  jt as xe,
  nZt as Se,
  tZt as Ce,
} from "./app-initial-69cd8dbddec5.js";
import { n as we, r as Te } from "./plugin-skill-preview-25b58eb94492.js";
import {
  a as Ee,
  i as De,
  n as Oe,
  o as ke,
  r as Ae,
  s as W,
} from "./policy-7a95f76d2f92.js";
import {
  a as je,
  c as Me,
  d as G,
  i as Ne,
  n as Pe,
  r as Fe,
  s as Ie,
  t as Le,
  u as Re,
} from "./state-e2a682c3e7b0.js";
import { n as ze, t as Be } from "./skill-icon-7e9e3531369e.js";
import { n as Ve, r as He, t as Ue } from "./files-a18daeb5122b.js";
import {
  a as We,
  c as Ge,
  i as Ke,
  o as qe,
  r as Je,
  s as Ye,
  t as Xe,
} from "./file-rows-5d020d0d4409.js";
function Ze(e) {
  let n = (0, $e.c)(51),
    { skill: i, pending: a, setPending: o, onReview: s, onDeleted: c } = e,
    d = oe(l),
    f = w(),
    [p, m] = (0, et.useState)(null),
    [g, y] = (0, et.useState)(null),
    b,
    x,
    S,
    C,
    T,
    E,
    D,
    A,
    M,
    P,
    F;
  if (n[0] !== f || n[1] !== a || n[2] !== d || n[3] !== o || n[4] !== i) {
    C = De(i);
    let e;
    (n[16] !== f || n[17] !== a || n[18] !== d || n[19] !== o
      ? ((e = async (e) => {
          if (!a) {
            o(!0);
            try {
              await e();
            } catch {
              d.get(j).danger(
                f.formatMessage({
                  id: `browserSkills.actionError`,
                  defaultMessage: `The skill couldn't be updated. Please try again.`,
                  description: `An install, approval, or try-in-chat action failed`,
                }),
                { errorAnalytics: { toastId: `browserSkills.actionError` } },
              );
            }
            o(!1);
          }
        }),
        (n[16] = f),
        (n[17] = a),
        (n[18] = d),
        (n[19] = o),
        (n[20] = e))
      : (e = n[20]),
      (S = e),
      (x = se),
      (M = `end`),
      (P = `menu`),
      (F = a),
      (b = r),
      (T = !0),
      (E = `toolbar`),
      (D = a),
      (A = f.formatMessage(
        {
          id: `browserSkills.moreActionsForSkill`,
          defaultMessage: `More actions for {name}`,
          description: `Accessible label for a skill row's actions menu in the Skills directory; name is the skill name.`,
        },
        { name: C },
      )),
      (n[0] = f),
      (n[1] = a),
      (n[2] = d),
      (n[3] = o),
      (n[4] = i),
      (n[5] = b),
      (n[6] = x),
      (n[7] = S),
      (n[8] = C),
      (n[9] = T),
      (n[10] = E),
      (n[11] = D),
      (n[12] = A),
      (n[13] = M),
      (n[14] = P),
      (n[15] = F));
  } else
    ((b = n[5]),
      (x = n[6]),
      (S = n[7]),
      (C = n[8]),
      (T = n[9]),
      (E = n[10]),
      (D = n[11]),
      (A = n[12]),
      (M = n[13]),
      (P = n[14]),
      (F = n[15]));
  let I;
  n[21] !== b || n[22] !== T || n[23] !== E || n[24] !== D || n[25] !== A
    ? ((I = (0, K.jsx)(b, { pill: T, size: E, loading: D, label: A })),
      (n[21] = b),
      (n[22] = T),
      (n[23] = E),
      (n[24] = D),
      (n[25] = A),
      (n[26] = I))
    : (I = n[26]);
  let L;
  n[27] !== S || n[28] !== s || n[29] !== i
    ? ((L = (0, K.jsx)(Qe, {
        listSkill: i,
        act: S,
        onReview: s,
        onShare: m,
        onDelete: y,
      })),
      (n[27] = S),
      (n[28] = s),
      (n[29] = i),
      (n[30] = L))
    : (L = n[30]);
  let R;
  n[31] !== x ||
  n[32] !== M ||
  n[33] !== P ||
  n[34] !== F ||
  n[35] !== I ||
  n[36] !== L
    ? ((R = (0, K.jsx)(x, {
        align: M,
        contentWidth: P,
        disabled: F,
        triggerButton: I,
        children: L,
      })),
      (n[31] = x),
      (n[32] = M),
      (n[33] = P),
      (n[34] = F),
      (n[35] = I),
      (n[36] = L),
      (n[37] = R))
    : (R = n[37]);
  let z;
  n[38] === p
    ? (z = n[39])
    : ((z = p ? (0, K.jsx)(Je, { skill: p, onClose: () => m(null) }) : null),
      (n[38] = p),
      (n[39] = z));
  let B;
  n[40] !== S ||
  n[41] !== g ||
  n[42] !== C ||
  n[43] !== c ||
  n[44] !== a ||
  n[45] !== d
    ? ((B = g
        ? (0, K.jsx)(N, {
            open: !0,
            onOpenChange: (e) => {
              !e && !a && y(null);
            },
            shouldIgnoreClickOutside: a,
            showDialogClose: !a,
            children: (0, K.jsxs)(O, {
              as: `form`,
              onSubmit: (e) => {
                (e.preventDefault(),
                  S(async () => {
                    (await We(d, g), y(null), c?.());
                  }));
              },
              children: [
                (0, K.jsx)(h, {
                  children: (0, K.jsx)(u, {
                    title: (0, K.jsx)(ee, {
                      children: (0, K.jsx)(v, {
                        id: `browserSkills.deleteTitle`,
                        defaultMessage: `Delete {name}?`,
                        description: `Confirm deletion of a skill; name is the skill's display name`,
                        values: { name: C },
                      }),
                    }),
                    subtitle: (0, K.jsx)(t, {
                      children: (0, K.jsx)(v, {
                        id: `browserSkills.deleteDescription`,
                        defaultMessage: `This permanently deletes the skill for everyone who has access`,
                        description: `Explains the effect of permanently deleting a shared skill`,
                      }),
                    }),
                  }),
                }),
                (0, K.jsx)(h, {
                  children: (0, K.jsxs)(k, {
                    children: [
                      (0, K.jsx)(_, {
                        color: `outline`,
                        disabled: a,
                        onClick: () => y(null),
                        children: (0, K.jsx)(v, {
                          id: `browserSkills.cancelDelete`,
                          defaultMessage: `Cancel`,
                          description: `Cancel deleting a skill`,
                        }),
                      }),
                      (0, K.jsx)(_, {
                        color: `danger`,
                        loading: a,
                        type: `submit`,
                        children: (0, K.jsx)(v, {
                          id: `browserSkills.confirmDelete`,
                          defaultMessage: `Delete skill`,
                          description: `Confirm permanently deleting the skill`,
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          })
        : null),
      (n[40] = S),
      (n[41] = g),
      (n[42] = C),
      (n[43] = c),
      (n[44] = a),
      (n[45] = d),
      (n[46] = B))
    : (B = n[46]);
  let V;
  return (
    n[47] !== R || n[48] !== z || n[49] !== B
      ? ((V = (0, K.jsxs)(K.Fragment, { children: [R, z, B] })),
        (n[47] = R),
        (n[48] = z),
        (n[49] = B),
        (n[50] = V))
      : (V = n[50]),
    V
  );
}
function Qe(e) {
  let t = (0, $e.c)(59),
    { listSkill: n, act: r, onReview: a, onShare: o, onDelete: c } = e,
    u = oe(l),
    d = ne(),
    f = U(G),
    p = n.permissions == null,
    m;
  t[0] === p ? (m = t[1]) : ((m = { enabled: p }), (t[0] = p), (t[1] = m));
  let { data: h, isFetching: _, isError: y, refetch: b } = P(Ne, n.id, m),
    { data: x } = P(Re, `installed`),
    S = U(Me),
    C = U(je),
    w = U(he),
    T,
    E,
    D;
  if (
    t[2] !== S ||
    t[3] !== h ||
    t[4] !== x ||
    t[5] !== y ||
    t[6] !== _ ||
    t[7] !== n ||
    t[8] !== p ||
    t[9] !== a ||
    t[10] !== C ||
    t[11] !== w.status
  ) {
    ((E = p ? h : n), p && (_ || y) && (E = void 0));
    let e;
    (t[15] !== x || t[16] !== n.enabled || t[17] !== n.id
      ? ((e = n.enabled || x?.some((e) => e.id === n.id) === !0),
        (t[15] = x),
        (t[16] = n.enabled),
        (t[17] = n.id),
        (t[18] = e))
      : (e = t[18]),
      (T = e));
    let r = w.status === `allowed` && W(n, `tpp`) ? `tpp` : `chat`;
    ((D =
      E != null && Ae(E, S) && (a != null || (Ee(E, C) == null && W(E, r)))),
      (t[2] = S),
      (t[3] = h),
      (t[4] = x),
      (t[5] = y),
      (t[6] = _),
      (t[7] = n),
      (t[8] = p),
      (t[9] = a),
      (t[10] = C),
      (t[11] = w.status),
      (t[12] = T),
      (t[13] = E),
      (t[14] = D));
  } else ((T = t[12]), (E = t[13]), (D = t[14]));
  let O = D,
    k =
      E != null &&
      (E.permissions?.can_delete === !0 ||
        (f?.userId != null && E.creator_id === f.userId)),
    A;
  t[19] !== y || t[20] !== _ || t[21] !== p || t[22] !== E
    ? ((A =
        p && (_ || (!y && E == null))
          ? (0, K.jsx)(F.Item, {
              disabled: !0,
              leftIcon: (0, K.jsx)(s, {}),
              children: (0, K.jsx)(v, {
                id: `browserSkills.details.loading`,
                defaultMessage: `Loading skill…`,
                description: `Status shown in the skill details dialog while the selected skill is loading from the browser Skills directory`,
              }),
            })
          : null),
      (t[19] = y),
      (t[20] = _),
      (t[21] = p),
      (t[22] = E),
      (t[23] = A))
    : (A = t[23]);
  let j;
  t[24] !== y || t[25] !== _ || t[26] !== p || t[27] !== b
    ? ((j =
        p && !_ && y
          ? (0, K.jsxs)(K.Fragment, {
              children: [
                (0, K.jsx)(F.Message, {
                  tone: `error`,
                  role: `alert`,
                  children: (0, K.jsx)(v, {
                    id: `browserSkills.detailError`,
                    defaultMessage: `This skill couldn't be loaded`,
                    description: `Skill detail request failure`,
                  }),
                }),
                (0, K.jsx)(F.Item, {
                  onSelect: (e) => {
                    (e.preventDefault(), b());
                  },
                  children: (0, K.jsx)(v, {
                    id: `browserSkills.retry`,
                    defaultMessage: `Retry`,
                    description: `Retry a failed skills request`,
                  }),
                }),
              ],
            })
          : null),
      (t[24] = y),
      (t[25] = _),
      (t[26] = p),
      (t[27] = b),
      (t[28] = j))
    : (j = t[28]);
  let M;
  t[29] !== r ||
  t[30] !== O ||
  t[31] !== f?.accountId ||
  t[32] !== f?.isWorkspace ||
  t[33] !== f?.userId ||
  t[34] !== d ||
  t[35] !== a ||
  t[36] !== o ||
  t[37] !== u ||
  t[38] !== E
    ? ((M =
        E == null
          ? null
          : (0, K.jsxs)(K.Fragment, {
              children: [
                (0, K.jsx)(F.Item, {
                  leftIcon: (0, K.jsx)(i, {}),
                  disabled: !O,
                  onSelect: () =>
                    void r(async () => {
                      !(await Ge(u, E)) &&
                        u.get(G)?.accountId === f?.accountId &&
                        u.get(G)?.userId === f?.userId &&
                        a?.();
                    }),
                  children: (0, K.jsx)(v, {
                    id: `browserSkills.chat`,
                    defaultMessage: `Chat`,
                    description: `Start a chat with this skill from its directory menu`,
                  }),
                }),
                Oe(E, f?.userId)
                  ? (0, K.jsx)(F.Item, {
                      leftIcon: (0, K.jsx)(V, {}),
                      onSelect: () =>
                        void d(`/skills/editor/${encodeURIComponent(E.id)}`, {
                          state: { initialTab: `skills` },
                        }),
                      children: (0, K.jsx)(v, {
                        id: `browserSkills.edit`,
                        defaultMessage: `Edit`,
                        description: `Button opening the existing skill in the browser skill editor from its details dialog`,
                      }),
                    })
                  : null,
                f?.isWorkspace
                  ? (0, K.jsx)(F.Item, {
                      leftIcon: (0, K.jsx)(le, {}),
                      onSelect: () => o(E),
                      children: (0, K.jsx)(v, {
                        id: `browserSkills.share`,
                        defaultMessage: `Share`,
                        description: `Open sharing controls for this skill`,
                      }),
                    })
                  : null,
                (0, K.jsx)(F.Item, {
                  leftIcon: (0, K.jsx)(ie, {}),
                  disabled: !E.sediment_id || E.permissions?.can_export === !1,
                  onSelect: () => void r(() => qe(u, E)),
                  children: (0, K.jsx)(v, {
                    id: `browserSkills.download`,
                    defaultMessage: `Download`,
                    description: `Download the complete skill bundle from its directory menu`,
                  }),
                }),
              ],
            })),
      (t[29] = r),
      (t[30] = O),
      (t[31] = f?.accountId),
      (t[32] = f?.isWorkspace),
      (t[33] = f?.userId),
      (t[34] = d),
      (t[35] = a),
      (t[36] = o),
      (t[37] = u),
      (t[38] = E),
      (t[39] = M))
    : (M = t[39]);
  let N;
  t[40] !== k || t[41] !== T
    ? ((N = T || k ? (0, K.jsx)(F.Separator, {}) : null),
      (t[40] = k),
      (t[41] = T),
      (t[42] = N))
    : (N = t[42]);
  let I;
  t[43] !== r || t[44] !== T || t[45] !== n || t[46] !== u
    ? ((I = T
        ? (0, K.jsx)(F.Item, {
            tone: `danger`,
            leftIconAsset: g,
            disabled: n.id.startsWith(`system_`),
            onSelect: () =>
              void r(async () => {
                await Fe(u, n, !1);
              }),
            children: (0, K.jsx)(v, {
              id: `browserSkills.uninstall`,
              defaultMessage: `Uninstall`,
              description: `Skills directory menu action that stops using an installed skill without deleting the skill itself`,
            }),
          })
        : null),
      (t[43] = r),
      (t[44] = T),
      (t[45] = n),
      (t[46] = u),
      (t[47] = I))
    : (I = t[47]);
  let L;
  t[48] !== k || t[49] !== c || t[50] !== E
    ? ((L =
        k && E != null
          ? (0, K.jsx)(F.Item, {
              tone: `danger`,
              leftIcon: (0, K.jsx)(ue, {}),
              onSelect: () => c(E),
              children: (0, K.jsx)(v, {
                id: `browserSkills.delete`,
                defaultMessage: `Delete`,
                description: `Delete a skill from its directory menu`,
              }),
            })
          : null),
      (t[48] = k),
      (t[49] = c),
      (t[50] = E),
      (t[51] = L))
    : (L = t[51]);
  let R;
  return (
    t[52] !== A ||
    t[53] !== j ||
    t[54] !== M ||
    t[55] !== N ||
    t[56] !== I ||
    t[57] !== L
      ? ((R = (0, K.jsxs)(K.Fragment, { children: [A, j, M, N, I, L] })),
        (t[52] = A),
        (t[53] = j),
        (t[54] = M),
        (t[55] = N),
        (t[56] = I),
        (t[57] = L),
        (t[58] = R))
      : (R = t[58]),
    R
  );
}
var $e, et, K;
function tt() {
  return (tt = e(() => {
    (($e = H()),
      d(),
      B(),
      (et = I()),
      b(),
      A(),
      n(),
      x(),
      de(),
      M(),
      ce(),
      pe(),
      re(),
      p(),
      D(),
      m(),
      Ye(),
      ke(),
      Ke(),
      Pe(),
      (K = z()));
  }))();
}
function nt(e) {
  let t = (0, at.c)(19),
    { content: n, path: r, download: i } = e,
    [a, o] = (0, ot.useState)(!1),
    s;
  t[0] === n ? (s = t[1]) : ((s = rt(n)), (t[0] = n), (t[1] = s));
  let c = s,
    l = a || !c,
    u = !l,
    d;
  t[2] !== n || t[3] !== r || t[4] !== l
    ? ((d = l
        ? void 0
        : (0, q.jsx)(`div`, {
            className: `h-96`,
            children: (0, q.jsx)(y, {
              className: `h-full w-full object-contain`,
              alt: r,
              svgString: n,
              onError: () => o(!0),
            }),
          })),
      (t[2] = n),
      (t[3] = r),
      (t[4] = l),
      (t[5] = d))
    : (d = t[5]);
  let f;
  t[6] !== c || t[7] !== l || t[8] !== a
    ? ((f = c
        ? (0, q.jsx)(_, {
            color: `ghostActive`,
            size: `imageToolbar`,
            type: `button`,
            onClick: () => o(!a),
            children: l
              ? (0, q.jsx)(v, {
                  id: `browserSkills.svg.preview`,
                  defaultMessage: `Preview`,
                  description: `Button in a skill's SVG file preview that switches from source code to the image`,
                })
              : (0, q.jsx)(v, {
                  id: `browserSkills.svg.source`,
                  defaultMessage: `View source`,
                  description: `Button in a skill's SVG image preview that displays its source code`,
                }),
          })
        : null),
      (t[6] = c),
      (t[7] = l),
      (t[8] = a),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] !== i || t[11] !== f
    ? ((p = (0, q.jsxs)(q.Fragment, { children: [f, i] })),
      (t[10] = i),
      (t[11] = f),
      (t[12] = p))
    : (p = t[12]);
  let m;
  return (
    t[13] !== n || t[14] !== l || t[15] !== u || t[16] !== d || t[17] !== p
      ? ((m = (0, q.jsx)(S, {
          content: n,
          language: `svg`,
          renderSvgAsImage: !1,
          shouldWrapCode: !0,
          showCopyButton: l,
          isShowingPreview: u,
          alternateContent: d,
          actionButtons: p,
        })),
        (t[13] = n),
        (t[14] = l),
        (t[15] = u),
        (t[16] = d),
        (t[17] = p),
        (t[18] = m))
      : (m = t[18]),
    m
  );
}
function rt(e) {
  let t = new DOMParser().parseFromString(e, `image/svg+xml`);
  if (
    t.documentElement.localName !== `svg` ||
    t.querySelector(`parsererror`) != null ||
    t.doctype?.systemId ||
    Array.from(t.childNodes).some((e) => e.nodeName === `xml-stylesheet`)
  )
    return !1;
  for (let e of t.querySelectorAll(`*`)) {
    if (e.hasAttribute(`xml:base`)) return !1;
    for (let t of e.attributes)
      if (
        ((t.localName === `href` || t.localName === `src`) &&
          !/^(?:#|data:|$)/iu.test(t.value.trim())) ||
        it(t.value)
      )
        return !1;
    if (e.localName === `style` && it(e.textContent ?? ``)) return !1;
  }
  return !0;
}
function it(e) {
  let t = e.replace(/\/\*[\s\S]*?\*\//gu, ``);
  return /\\|@import\b/iu.test(t)
    ? !0
    : Array.from(t.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/giu)).some(
        (e) => !/^(?:#|data:|$)/iu.test(e[2].trim()),
      );
}
var at, ot, q;
function st() {
  return (st = e(() => {
    ((at = H()), (ot = I()), b(), C(), x(), c(), (q = z()));
  }))();
}
function ct(e) {
  let t = (0, J.c)(36),
    { skill: n, path: r, onSelect: i, download: a } = e,
    o = w(),
    [s, c] = (0, mt.useState)(ft),
    l,
    u,
    d,
    f,
    p;
  if (
    t[0] !== s ||
    t[1] !== o ||
    t[2] !== i ||
    t[3] !== r ||
    t[4] !== n.files
  ) {
    let e = Object.keys(n.files).map(dt),
      a = Xe(e.filter(ut), s),
      m;
    t[10] !== i || t[11] !== r
      ? ((m = (e, t) => {
          let n = t === void 0 ? 0 : t;
          return (0, Y.jsx)(
            ye,
            {
              ariaLabel: e,
              label: e.split(`/`).at(-1),
              icon: (0, Y.jsx)(fe, {
                fileName: e,
                mimeType: void 0,
                size: 16,
                variant: `monochrome`,
              }),
              indentLevel: n,
              isActive: r === e,
              onPress: () => i(e),
            },
            e,
          );
        }),
        (t[10] = i),
        (t[11] = r),
        (t[12] = m))
      : (m = t[12]);
    let h = m;
    ((p = `flex min-h-0 flex-1 flex-col gap-4 overflow-hidden sm:flex-row`),
      (l = `flex max-h-32 shrink-0 flex-col overflow-y-auto sm:max-h-none sm:w-60`),
      t[13] === o
        ? (u = t[14])
        : ((u = o.formatMessage({
            id: `browserSkills.details.filesNavigation`,
            defaultMessage: `Skill files`,
            description: `Accessible label for file navigation in the skill details dialog`,
          })),
          (t[13] = o),
          (t[14] = u)),
      (d = e.some(lt) ? h(`SKILL.md`) : null));
    let g;
    (t[15] !== s || t[16] !== h
      ? ((g = (e) =>
          e.kind === `file`
            ? h(e.file.path, e.depth)
            : (0, Y.jsx)(
                ye,
                {
                  label: (0, Y.jsxs)(`span`, {
                    className: `flex items-center gap-2`,
                    children: [(0, Y.jsx)(me, {}), e.name],
                  }),
                  ariaLabel: e.path,
                  ariaExpanded: !s.has(e.path),
                  icon: s.has(e.path) ? (0, Y.jsx)(L, {}) : (0, Y.jsx)(te, {}),
                  indentLevel: e.depth,
                  onPress: () =>
                    c((t) => {
                      let n = new Set(t);
                      return (
                        n.has(e.path) ? n.delete(e.path) : n.add(e.path),
                        n
                      );
                    }),
                },
                `folder:${e.path}`,
              )),
        (t[15] = s),
        (t[16] = h),
        (t[17] = g))
      : (g = t[17]),
      (f = a.map(g)),
      (t[0] = s),
      (t[1] = o),
      (t[2] = i),
      (t[3] = r),
      (t[4] = n.files),
      (t[5] = l),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f),
      (t[9] = p));
  } else ((l = t[5]), (u = t[6]), (d = t[7]), (f = t[8]), (p = t[9]));
  let m;
  t[18] !== l || t[19] !== u || t[20] !== d || t[21] !== f
    ? ((m = (0, Y.jsxs)(`nav`, {
        className: l,
        "aria-label": u,
        children: [d, f],
      })),
      (t[18] = l),
      (t[19] = u),
      (t[20] = d),
      (t[21] = f),
      (t[22] = m))
    : (m = t[22]);
  let h;
  t[23] === r
    ? (h = t[24])
    : ((h =
        r == null
          ? (0, Y.jsx)(v, {
              id: `browserSkills.noFiles`,
              defaultMessage: `No files`,
              description: `No files available in the skill`,
            })
          : null),
      (t[23] = r),
      (t[24] = h));
  let g;
  t[25] !== a || t[26] !== r || t[27] !== n
    ? ((g =
        r && n.permissions?.can_read !== !1
          ? (0, Y.jsxs)(Y.Fragment, {
              children: [
                r === `SKILL.md` || r.endsWith(`/SKILL.md`)
                  ? (0, Y.jsx)(E, {
                      className: `shrink-0`,
                      dividers: !1,
                      children: (0, Y.jsxs)(`dl`, {
                        className: `@container p-4 select-text`,
                        children: [
                          (0, Y.jsx)(xe, {
                            label: (0, Y.jsx)(v, {
                              id: `browserSkills.details.name`,
                              defaultMessage: `Name`,
                              description: `Name label in the skill details preview`,
                            }),
                            children: n.name,
                          }),
                          (0, Y.jsx)(xe, {
                            align: `start`,
                            label: (0, Y.jsx)(v, {
                              id: `browserSkills.details.description`,
                              defaultMessage: `Description`,
                              description: `Description label in the skill details preview`,
                            }),
                            children: n.description,
                          }),
                        ],
                      }),
                    })
                  : null,
                (0, Y.jsx)(
                  `div`,
                  {
                    className: `min-h-0 flex-1 overflow-y-auto`,
                    children: (0, Y.jsx)(pt, {
                      skill: n,
                      path: r,
                      download: a,
                    }),
                  },
                  `${n.id}:${r}`,
                ),
              ],
            })
          : null),
      (t[25] = a),
      (t[26] = r),
      (t[27] = n),
      (t[28] = g))
    : (g = t[28]);
  let _;
  t[29] !== h || t[30] !== g
    ? ((_ = (0, Y.jsxs)(`div`, {
        className: `flex min-h-0 min-w-0 flex-1 flex-col gap-4`,
        children: [h, g],
      })),
      (t[29] = h),
      (t[30] = g),
      (t[31] = _))
    : (_ = t[31]);
  let y;
  return (
    t[32] !== p || t[33] !== m || t[34] !== _
      ? ((y = (0, Y.jsxs)(`div`, { className: p, children: [m, _] })),
        (t[32] = p),
        (t[33] = m),
        (t[34] = _),
        (t[35] = y))
      : (y = t[35]),
    y
  );
}
function lt(e) {
  return e.path === `SKILL.md`;
}
function ut(e) {
  return e.path !== `SKILL.md`;
}
function dt(e) {
  return { path: e };
}
function ft() {
  return new Set();
}
function pt(e) {
  let t = (0, J.c)(27),
    { skill: n, path: r, download: i } = e,
    a;
  t[0] !== r || t[1] !== n
    ? ((a = { skill: n, path: r }), (t[0] = r), (t[1] = n), (t[2] = a))
    : (a = t[2]);
  let { data: o, isError: c, isFetching: l, refetch: u } = P(He, a),
    d;
  t[3] === r ? (d = t[4]) : ((d = ve(r)), (t[3] = r), (t[4] = d));
  let f = d;
  if (f === `markdown`) {
    let e;
    t[5] === u ? (e = t[6]) : ((e = () => void u()), (t[5] = u), (t[6] = e));
    let n;
    return (
      t[7] !== o || t[8] !== c || t[9] !== l || t[10] !== e
        ? ((n = (0, Y.jsx)(we, {
            markdown: o,
            isError: c,
            isFetching: l,
            refetch: e,
            shouldBlockExternalEgress: !0,
          })),
          (t[7] = o),
          (t[8] = c),
          (t[9] = l),
          (t[10] = e),
          (t[11] = n))
        : (n = t[11]),
      n
    );
  }
  if (c) {
    let e;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(v, {
          id: `browserSkills.fileError`,
          defaultMessage: `This file couldn't be loaded`,
          description: `Skill file preview failure`,
        })),
        (t[12] = e))
      : (e = t[12]);
    let n;
    t[13] === u
      ? (n = t[14])
      : ((n = () => void u()), (t[13] = u), (t[14] = n));
    let r;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Y.jsx)(v, {
          id: `browserSkills.retry`,
          defaultMessage: `Retry`,
          description: `Retry a failed skills request`,
        })),
        (t[15] = r))
      : (r = t[15]);
    let i;
    return (
      t[16] !== l || t[17] !== n
        ? ((i = (0, Y.jsxs)(`div`, {
            role: `alert`,
            children: [
              e,
              (0, Y.jsx)(_, { loading: l, onClick: n, children: r }),
            ],
          })),
          (t[16] = l),
          (t[17] = n),
          (t[18] = i))
        : (i = t[18]),
      i
    );
  }
  if (o == null) {
    let e;
    return (
      t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(s, {})), (t[19] = e))
        : (e = t[19]),
      e
    );
  }
  if (r.toLowerCase().endsWith(`.svg`)) {
    let e;
    return (
      t[20] !== o || t[21] !== i || t[22] !== r
        ? ((e = (0, Y.jsx)(nt, { content: o, path: r, download: i })),
          (t[20] = o),
          (t[21] = i),
          (t[22] = r),
          (t[23] = e))
        : (e = t[23]),
      e
    );
  }
  let p = f ?? `plaintext`,
    m;
  return (
    t[24] !== o || t[25] !== p
      ? ((m = (0, Y.jsx)(S, {
          content: o,
          language: p,
          renderSvgAsImage: !1,
          shouldWrapCode: !0,
        })),
        (t[24] = o),
        (t[25] = p),
        (t[26] = m))
      : (m = t[26]),
    m
  );
}
var J, mt, Y;
function ht() {
  return (ht = e(() => {
    ((J = H()),
      B(),
      (mt = I()),
      b(),
      x(),
      c(),
      _e(),
      pe(),
      p(),
      R(),
      o(),
      ge(),
      Te(),
      Ve(),
      st(),
      (Y = z()));
  }))();
}
function gt(e) {
  let t = (0, vt.c)(15),
    { skill: n, status: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = Object.entries(yt).filter((e) => {
        let [t] = e;
        return n.safety_scan?.labels?.includes(t);
      })),
      (t[0] = n),
      (t[1] = i));
  let a = i,
    o = r === `blocked` ? `error` : `warning`,
    s;
  t[2] === r
    ? (s = t[3])
    : ((s =
        r === `blocked`
          ? (0, X.jsx)(v, {
              id: `browserSkills.safety.blockedTitle`,
              defaultMessage: `This skill can't be used`,
              description: `Title in the skill details safety warning when the skill is blocked`,
            })
          : (0, X.jsx)(v, {
              id: `browserSkills.safety.reviewTitle`,
              defaultMessage: `Review this skill before using it`,
              description: `Title in the skill details safety warning when the skill needs approval`,
            })),
      (t[2] = r),
      (t[3] = s));
  let c;
  t[4] === r
    ? (c = t[5])
    : ((c = (0, X.jsx)(`p`, {
        children:
          r === `blocked`
            ? (0, X.jsx)(v, {
                id: `browserSkills.safety.blockedSummary`,
                defaultMessage: `Our safety review flagged this skill as potentially deceptive and risky, so it has been blocked`,
                description: `Canned explanation in the skill details warning for a blocked skill`,
              })
            : (0, X.jsx)(v, {
                id: `browserSkills.safety.reviewSummary`,
                defaultMessage: `Our safety review flagged potentially risky behavior in this skill`,
                description: `Canned explanation in the skill details warning for a skill that needs approval`,
              }),
      })),
      (t[4] = r),
      (t[5] = c));
  let l;
  t[6] === a
    ? (l = t[7])
    : ((l =
        a.length > 0
          ? (0, X.jsx)(`ul`, {
              className: `flex list-disc flex-col gap-1 ps-4`,
              children: a.map(_t),
            })
          : null),
      (t[6] = a),
      (t[7] = l));
  let u;
  t[8] !== c || t[9] !== l
    ? ((u = (0, X.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [c, l],
      })),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u))
    : (u = t[10]);
  let d;
  return (
    t[11] !== o || t[12] !== s || t[13] !== u
      ? ((d = (0, X.jsx)(Ce, {
          type: o,
          variant: `callout`,
          layout: `verticalIcon`,
          Icon: ae,
          title: s,
          content: u,
        })),
        (t[11] = o),
        (t[12] = s),
        (t[13] = u),
        (t[14] = d))
      : (d = t[14]),
    d
  );
}
function _t(e) {
  let [t, n] = e;
  return (0, X.jsx)(`li`, { children: (0, X.jsx)(v, { ...n }) }, t);
}
var vt, X, yt;
function bt() {
  return (bt = e(() => {
    ((vt = H()),
      b(),
      Se(),
      pe(),
      (X = z()),
      (yt = a({
        untrusted_execution: {
          id: `browserSkills.safety.untrusted_execution`,
          defaultMessage: `This skill may run hidden code or fetch untrusted external resources`,
          description: `Canned explanation of the untrusted execution risk category in the skill details safety warning`,
        },
        deceptive_behavior: {
          id: `browserSkills.safety.deceptive_behavior`,
          defaultMessage: `This skill's behavior may differ from its name or description`,
          description: `Canned explanation of the deceptive behavior risk category in the skill details safety warning`,
        },
        authority_escalation: {
          id: `browserSkills.safety.authority_escalation`,
          defaultMessage: `This skill may perform actions without explicitly requesting approval or confirming access`,
          description: `Canned explanation of the authority escalation risk category in the skill details safety warning`,
        },
        data_transfer: {
          id: `browserSkills.safety.data_transfer`,
          defaultMessage: `This skill may send data outside the expected workflow or audience`,
          description: `Canned explanation of the data transfer risk category in the skill details safety warning`,
        },
        identity_abuse: {
          id: `browserSkills.safety.identity_abuse`,
          defaultMessage: `This skill may request or potentially misuse passwords, tokens, or other identity credentials`,
          description: `Canned explanation of the identity abuse risk category in the skill details safety warning`,
        },
        destructive_action: {
          id: `browserSkills.safety.destructive_action`,
          defaultMessage: `This skill may delete, overwrite, or modify data or systems without explicitly requesting authorization`,
          description: `Canned explanation of the destructive action risk category in the skill details safety warning`,
        },
        safeguard_evasion: {
          id: `browserSkills.safety.safeguard_evasion`,
          defaultMessage: `This skill may bypass approval, logging, verification, or other safety controls`,
          description: `Canned explanation of the safeguard evasion risk category in the skill details safety warning`,
        },
        system_abuse: {
          id: `browserSkills.safety.system_abuse`,
          defaultMessage: `This skill may involve patterns that can resemble system abuse behaviors, such as scanning, persistence, or mass actions`,
          description: `Canned explanation of the system abuse risk category in the skill details safety warning`,
        },
      })));
  }))();
}
function xt(e) {
  let t = (0, Z.c)(21),
    { skillId: n, presentation: r, onClose: i } = e,
    a = r === void 0 ? `source` : r,
    o = U(Ie),
    [c, l] = (0, Q.useState)(!1),
    { data: d, isError: f, refetch: p } = P(Ne, n),
    m;
  t[0] === i
    ? (m = t[1])
    : ((m = (e) => {
        e || i();
      }),
      (t[0] = i),
      (t[1] = m));
  let g = a === `directory` ? `xxxwideTall` : `xwideTall`,
    y;
  t[2] !== o || t[3] !== i || t[4] !== c || t[5] !== a || t[6] !== d
    ? ((y =
        o === !0 && d && a === `directory`
          ? (0, $.jsx)(Ze, {
              skill: d,
              pending: c,
              setPending: l,
              onDeleted: i,
            })
          : void 0),
      (t[2] = o),
      (t[3] = i),
      (t[4] = c),
      (t[5] = a),
      (t[6] = d),
      (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] !== o ||
  t[9] !== f ||
  t[10] !== i ||
  t[11] !== c ||
  t[12] !== a ||
  t[13] !== p ||
  t[14] !== d
    ? ((b = (0, $.jsx)(O, {
        size: `full`,
        children:
          o === !0 && d
            ? (0, $.jsx)(St, {
                skill: d,
                presentation: a,
                pending: c,
                setPending: l,
                onClose: i,
              })
            : (0, $.jsxs)(h, {
                children: [
                  (0, $.jsx)(u, {
                    title: (0, $.jsx)(ee, {
                      children: (0, $.jsx)(v, {
                        id: `browserSkills.details`,
                        defaultMessage: `Skill details`,
                        description: `Skill detail dialog title`,
                      }),
                    }),
                  }),
                  o === !1
                    ? (0, $.jsx)(`div`, {
                        role: `alert`,
                        children: (0, $.jsx)(v, {
                          id: `browserSkills.unavailable`,
                          defaultMessage: `Skills aren't available for this account`,
                          description: `Skills access denied message`,
                        }),
                      })
                    : null,
                  o === !0 && f
                    ? (0, $.jsxs)(`div`, {
                        role: `alert`,
                        children: [
                          (0, $.jsx)(v, {
                            id: `browserSkills.detailError`,
                            defaultMessage: `This skill couldn't be loaded`,
                            description: `Skill detail request failure`,
                          }),
                          (0, $.jsx)(_, {
                            onClick: () => {
                              p();
                            },
                            children: (0, $.jsx)(v, {
                              id: `browserSkills.retry`,
                              defaultMessage: `Retry`,
                              description: `Retry a failed skills request`,
                            }),
                          }),
                        ],
                      })
                    : null,
                  o !== !1 &&
                    !f &&
                    (a === `directory`
                      ? (0, $.jsx)(`div`, {
                          className: `flex min-h-40 items-center justify-center`,
                          role: `status`,
                          children: (0, $.jsxs)(`div`, {
                            className: `flex items-center gap-2 text-sm text-secondary select-none`,
                            children: [
                              (0, $.jsx)(s, { className: `icon-sm` }),
                              (0, $.jsx)(v, {
                                id: `browserSkills.details.loading`,
                                defaultMessage: `Loading skill…`,
                                description: `Status shown in the skill details dialog while the selected skill is loading from the browser Skills directory`,
                              }),
                            ],
                          }),
                        })
                      : (0, $.jsx)(s, {})),
                ],
              }),
      })),
      (t[8] = o),
      (t[9] = f),
      (t[10] = i),
      (t[11] = c),
      (t[12] = a),
      (t[13] = p),
      (t[14] = d),
      (t[15] = b))
    : (b = t[15]);
  let x;
  return (
    t[16] !== m || t[17] !== g || t[18] !== y || t[19] !== b
      ? ((x = (0, $.jsx)(N, {
          open: !0,
          onOpenChange: m,
          size: g,
          headerActions: y,
          children: b,
        })),
        (t[16] = m),
        (t[17] = g),
        (t[18] = y),
        (t[19] = b),
        (t[20] = x))
      : (x = t[20]),
    x
  );
}
function St(e) {
  let t = (0, Z.c)(76),
    { skill: n, presentation: r, pending: i, setPending: a } = e,
    o = oe(l);
  ne();
  let c = U(G),
    d = U(je),
    p = U(Me),
    { data: m } = P(Re, `installed`),
    g = U(he),
    [y, b] = (0, Q.useState)(!1),
    [x, S] = (0, Q.useState)(null),
    C,
    w,
    E,
    D,
    O;
  if (
    t[0] !== p ||
    t[1] !== c ||
    t[2] !== m ||
    t[3] !== i ||
    t[4] !== r ||
    t[5] !== d ||
    t[6] !== o ||
    t[7] !== x ||
    t[8] !== a ||
    t[9] !== n ||
    t[10] !== g.status
  ) {
    let e = Object.keys(n.files).sort(),
      s = x ?? e.find(Ct) ?? e[0],
      l;
    (t[16] !== d || t[17] !== n
      ? ((l = Ee(n, d)), (t[16] = d), (t[17] = n), (t[18] = l))
      : (l = t[18]),
      (E = l));
    let f;
    (t[19] !== m || t[20] !== n.enabled || t[21] !== n.id
      ? ((f = n.enabled || m?.some((e) => e.id === n.id) === !0),
        (t[19] = m),
        (t[20] = n.enabled),
        (t[21] = n.id),
        (t[22] = f))
      : (f = t[22]),
      (w = f));
    let y = g.status === `allowed` && W(n, `tpp`) ? `tpp` : `chat`;
    E == null && W(n, y) && Ae(n, p);
    let k = n.permissions?.can_write === !0 || n.creator_id === c?.userId,
      A;
    (t[23] !== i || t[24] !== a
      ? ((A = async (e) => {
          if (!i) {
            (a(!0), b(!1));
            try {
              await e();
            } catch {
              b(!0);
            }
            a(!1);
          }
        }),
        (t[23] = i),
        (t[24] = a),
        (t[25] = A))
      : (A = t[25]),
      (C = A));
    let j =
        s && n.permissions?.can_export !== !1
          ? (0, $.jsx)(_, {
              color: r === `directory` ? `ghostActive` : `secondary`,
              size: r === `directory` ? `imageToolbar` : `dialog`,
              disabled: i,
              onClick: () => {
                C(async () => {
                  if (c == null) return;
                  let { bytes: e } = await Ue(c.accountId, n, s);
                  o.get(G)?.accountId === c.accountId &&
                    o.get(G)?.userId === c.userId &&
                    be(new Blob([e]), s.split(`/`).at(-1) ?? s);
                });
              },
              children: (0, $.jsx)(v, {
                id: `browserSkills.downloadFile`,
                defaultMessage: `Download file`,
                description: `Download the selected skill file`,
              }),
            })
          : null,
      M = r === `directory` ? `pe-20` : void 0,
      N;
    t[26] !== r || t[27] !== n
      ? ((N =
          r === `directory`
            ? (0, $.jsxs)(`span`, {
                className: `flex items-center gap-3`,
                children: [
                  (0, $.jsx)(`span`, {
                    className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-default text-secondary`,
                    children: (0, $.jsx)(Be, { skill: n }),
                  }),
                  De(n),
                ],
              })
            : De(n)),
        (t[26] = r),
        (t[27] = n),
        (t[28] = N))
      : (N = t[28]);
    let P;
    t[29] === N
      ? (P = t[30])
      : ((P = (0, $.jsx)(ee, { children: N })), (t[29] = N), (t[30] = P));
    let I = r === `source` ? n.description : void 0,
      L;
    t[31] !== M || t[32] !== P || t[33] !== I
      ? ((L = (0, $.jsx)(u, { className: M, title: P, subtitle: I })),
        (t[31] = M),
        (t[32] = P),
        (t[33] = I),
        (t[34] = L))
      : (L = t[34]);
    let R;
    t[35] === n.creator_name
      ? (R = t[36])
      : ((R = n.creator_name
          ? (0, $.jsx)(`span`, { children: n.creator_name })
          : null),
        (t[35] = n.creator_name),
        (t[36] = R));
    let z;
    t[37] === n.updated_at
      ? (z = t[38])
      : ((z = (0, $.jsx)(T, {
          value: n.updated_at,
          year: `numeric`,
          month: `short`,
          day: `numeric`,
        })),
        (t[37] = n.updated_at),
        (t[38] = z));
    let B;
    t[39] !== R || t[40] !== z
      ? ((B = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-2 text-sm text-secondary`,
          children: [R, z],
        })),
        (t[39] = R),
        (t[40] = z),
        (t[41] = B))
      : (B = t[41]);
    let V;
    (t[42] !== C ||
    t[43] !== k ||
    t[44] !== i ||
    t[45] !== r ||
    t[46] !== E ||
    t[47] !== o ||
    t[48] !== n
      ? ((V =
          E == null
            ? null
            : (0, $.jsxs)(`div`, {
                role: `alert`,
                children: [
                  r === `directory`
                    ? (0, $.jsx)(gt, { skill: n, status: E })
                    : null,
                  r === `source` &&
                    (E === `blocked`
                      ? (0, $.jsx)(v, {
                          id: `browserSkills.blocked`,
                          defaultMessage: `This skill is blocked by its safety review`,
                          description: `A skill cannot be installed or invoked due to its safety scan`,
                        })
                      : (0, $.jsx)(v, {
                          id: `browserSkills.needsReview`,
                          defaultMessage: `Review this skill's files before approving it for use`,
                          description: `Safety warning requiring a skill owner or editor to approve the skill`,
                        })),
                  r === `source` && n.safety_scan?.justification
                    ? (0, $.jsx)(`p`, { children: n.safety_scan.justification })
                    : null,
                  E === `needsReview` && k
                    ? (0, $.jsx)(_, {
                        disabled: i,
                        onClick: () => {
                          C(() => Le(o, n));
                        },
                        children: (0, $.jsx)(v, {
                          id: `browserSkills.approve`,
                          defaultMessage: `Approve skill`,
                          description: `Approve a skill after reviewing its safety warning and files`,
                        }),
                      })
                    : null,
                ],
              })),
        (t[42] = C),
        (t[43] = k),
        (t[44] = i),
        (t[45] = r),
        (t[46] = E),
        (t[47] = o),
        (t[48] = n),
        (t[49] = V))
      : (V = t[49]),
      t[50] !== L || t[51] !== B || t[52] !== V
        ? ((D = (0, $.jsxs)(h, {
            className: `shrink-0 gap-4`,
            children: [L, B, V],
          })),
          (t[50] = L),
          (t[51] = B),
          (t[52] = V),
          (t[53] = D))
        : (D = t[53]),
      (O =
        r === `directory`
          ? (0, $.jsx)(h, {
              className: `min-h-0 flex-1`,
              spacing: `large`,
              children: (0, $.jsx)(ct, {
                skill: n,
                path: s,
                onSelect: S,
                download: j,
              }),
            })
          : (0, $.jsxs)(h, {
              className: `min-h-0 flex-1 gap-4`,
              spacing: `large`,
              children: [
                (0, $.jsxs)(`div`, {
                  className: `flex shrink-0 flex-wrap items-center gap-2 select-none`,
                  children: [
                    (0, $.jsx)(`span`, {
                      className: `text-sm font-medium`,
                      children: (0, $.jsx)(v, {
                        id: `browserSkills.files`,
                        defaultMessage: `Files`,
                        description: `Skill file selector label`,
                      }),
                    }),
                    (0, $.jsx)(se, {
                      disabled: s == null,
                      triggerButton: (0, $.jsx)(_, {
                        color: `outline`,
                        size: `dialog`,
                        children:
                          s ??
                          (0, $.jsx)(v, {
                            id: `browserSkills.noFiles`,
                            defaultMessage: `No files`,
                            description: `No files available in the skill`,
                          }),
                      }),
                      contentWidth: `menu`,
                      children: e.map((e) =>
                        (0, $.jsx)(
                          F.Item,
                          { onSelect: () => S(e), children: e },
                          e,
                        ),
                      ),
                    }),
                    j,
                  ],
                }),
                s && n.permissions?.can_read !== !1
                  ? (0, $.jsx)(`div`, {
                      className: `flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border/70 bg-surface-secondary/40`,
                      children: (0, $.jsx)(`div`, {
                        className: `min-h-0 flex-1 overflow-y-auto p-4`,
                        children: (0, $.jsx)(
                          wt,
                          { skill: n, path: s },
                          `${n.id}:${s}`,
                        ),
                      }),
                    })
                  : null,
              ],
            })),
      (t[0] = p),
      (t[1] = c),
      (t[2] = m),
      (t[3] = i),
      (t[4] = r),
      (t[5] = d),
      (t[6] = o),
      (t[7] = x),
      (t[8] = a),
      (t[9] = n),
      (t[10] = g.status),
      (t[11] = C),
      (t[12] = w),
      (t[13] = E),
      (t[14] = D),
      (t[15] = O));
  } else ((C = t[11]), (w = t[12]), (E = t[13]), (D = t[14]), (O = t[15]));
  let A;
  t[54] === y
    ? (A = t[55])
    : ((A = y
        ? (0, $.jsx)(`p`, {
            role: `alert`,
            children: (0, $.jsx)(v, {
              id: `browserSkills.actionError`,
              defaultMessage: `The skill couldn't be updated. Please try again.`,
              description: `An install, approval, or try-in-chat action failed`,
            }),
          })
        : null),
      (t[54] = y),
      (t[55] = A));
  let j;
  t[56] === i
    ? (j = t[57])
    : ((j = i ? (0, $.jsx)(s, {}) : null), (t[56] = i), (t[57] = j));
  let M;
  t[58] !== C ||
  t[59] !== w ||
  t[60] !== i ||
  t[61] !== r ||
  t[62] !== E ||
  t[63] !== o ||
  t[64] !== n
    ? ((M = w
        ? null
        : (0, $.jsx)(_, {
            color: `secondary`,
            size: r === `directory` ? `detailAction` : `medium`,
            disabled: i || E != null,
            onClick: () => {
              C(async () => {
                await Fe(o, n, !0);
              });
            },
            children: (0, $.jsx)(v, {
              id: `browserSkills.add`,
              defaultMessage: `Add`,
              description: `Install a skill for use in chat`,
            }),
          })),
      (t[58] = C),
      (t[59] = w),
      (t[60] = i),
      (t[61] = r),
      (t[62] = E),
      (t[63] = o),
      (t[64] = n),
      (t[65] = M))
    : (M = t[65]);
  let N;
  t[66] !== j || t[67] !== M
    ? ((N = (0, $.jsxs)(k, { className: f, children: [j, M, null] })),
      (t[66] = j),
      (t[67] = M),
      (t[68] = N))
    : (N = t[68]);
  let I;
  t[69] !== A || t[70] !== N
    ? ((I = (0, $.jsxs)(h, {
        className: `shrink-0 gap-3`,
        spacing: `large`,
        children: [A, N],
      })),
      (t[69] = A),
      (t[70] = N),
      (t[71] = I))
    : (I = t[71]);
  let L;
  return (
    t[72] !== D || t[73] !== O || t[74] !== I
      ? ((L = (0, $.jsxs)($.Fragment, { children: [D, O, I] })),
        (t[72] = D),
        (t[73] = O),
        (t[74] = I),
        (t[75] = L))
      : (L = t[75]),
    L
  );
}
function Ct(e) {
  return e === `SKILL.md` || e.endsWith(`/SKILL.md`);
}
function wt(e) {
  let t = (0, Z.c)(7),
    { skill: n, path: r } = e,
    i;
  t[0] !== r || t[1] !== n
    ? ((i = { skill: n, path: r }), (t[0] = r), (t[1] = n), (t[2] = i))
    : (i = t[2]);
  let { data: a, isError: o } = P(He, i);
  if (o) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`p`, {
            role: `alert`,
            children: (0, $.jsx)(v, {
              id: `browserSkills.fileError`,
              defaultMessage: `This file couldn't be loaded`,
              description: `Skill file preview failure`,
            }),
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (a == null) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(s, {})), (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let c;
  return (
    t[5] === a
      ? (c = t[6])
      : ((c = (0, $.jsx)(`pre`, {
          className: `text-sm break-words whitespace-pre-wrap select-text`,
          children: a,
        })),
        (t[5] = a),
        (t[6] = c)),
    c
  );
}
var Z, Q, $;
function Tt() {
  return (Tt = e(() => {
    ((Z = H()),
      B(),
      (Q = I()),
      b(),
      A(),
      n(),
      x(),
      de(),
      M(),
      ce(),
      p(),
      m(),
      tt(),
      ht(),
      Ve(),
      ke(),
      bt(),
      ze(),
      Pe(),
      ($ = z()));
  }))();
}
export { tt as i, Tt as n, Ze as r, xt as t };
//# sourceMappingURL=details-24845910ebd1.js.map
