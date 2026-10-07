import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $I as n,
  $k as r,
  BG as i,
  C5t as a,
  GJt as o,
  KJt as s,
  Lun as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  QI as p,
  R7t as m,
  VG as h,
  XI as g,
  ZI as _,
  cfn as v,
  eA as y,
  eln as b,
  f7t as x,
  gOt as S,
  hOt as C,
  m7t as w,
  mOt as T,
  sfn as E,
  tL as D,
  vOt as O,
  vYt as k,
  y7t as A,
} from "./app-shared-122c56612a72.js";
import {
  Jsn as j,
  S8t as M,
  XXt as N,
  YXt as P,
  b8t as F,
  qsn as I,
} from "./app-initial-69cd8dbddec5.js";
var L;
function R() {
  return (R = e(() => {
    (x(),
      k(),
      O(),
      p(),
      g(),
      y(),
      s(),
      (L = m(
        o,
        ({ get: e }) =>
          e(n) &&
          r?.projectChatGptProvisioning != null &&
          r.projects != null &&
          e(_) != null &&
          T(e, a.LOCAL_PROJECTS).data != null,
      )));
  }))();
}
function z(e) {
  let t = (0, W.c)(6),
    { disabled: n, onSavingChange: r, projectId: i, projectName: a } = e,
    o = A(L),
    s;
  return (
    t[0] !== o || t[1] !== n || t[2] !== r || t[3] !== i || t[4] !== a
      ? ((s = o
          ? (0, q.jsx)(B, {
              disabled: n,
              onSavingChange: r,
              projectId: i,
              projectName: a,
            })
          : null),
        (t[0] = o),
        (t[1] = n),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function B(e) {
  let t = (0, W.c)(12),
    { disabled: n, onSavingChange: r, projectId: i, projectName: o } = e,
    s = A(_),
    { data: c } = h(a.LOCAL_PROJECTS);
  if (s == null || c == null) return null;
  let l;
  t[0] !== s || t[1] !== i || t[2] !== c
    ? ((l = D(i, c, s)), (t[0] = s), (t[1] = i), (t[2] = c), (t[3] = l))
    : (l = t[3]);
  let u = l,
    d = `${s.accountId}:${s.userId}:${i}:${u ?? `setup`}`,
    f = u == null ? void 0 : c[u],
    p;
  return (
    t[4] !== n ||
    t[5] !== s ||
    t[6] !== r ||
    t[7] !== i ||
    t[8] !== o ||
    t[9] !== d ||
    t[10] !== f
      ? ((p = (0, q.jsx)(
          V,
          {
            disabled: n,
            onSavingChange: r,
            identity: s,
            project: f,
            projectId: i,
            projectName: o,
          },
          d,
        )),
        (t[4] = n),
        (t[5] = s),
        (t[6] = r),
        (t[7] = i),
        (t[8] = o),
        (t[9] = d),
        (t[10] = f),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
function V(e) {
  let t = (0, W.c)(47),
    {
      disabled: n,
      onSavingChange: r,
      identity: i,
      project: a,
      projectId: s,
      projectName: c,
    } = e,
    d = w(o),
    f;
  t[0] === a?.rootPaths
    ? (f = t[1])
    : ((f = a?.rootPaths ?? []), (t[0] = a?.rootPaths), (t[1] = f));
  let [p, m] = (0, K.useState)(f),
    [h, g] = (0, K.useState)(p),
    [_, v] = (0, K.useState)(!1),
    [y, b] = (0, K.useState)(!1),
    [x, S] = (0, K.useState)(!1),
    C;
  t[2] !== n ||
  t[3] !== i ||
  t[4] !== _ ||
  t[5] !== r ||
  t[6] !== a ||
  t[7] !== s ||
  t[8] !== c ||
  t[9] !== d ||
  t[10] !== p
    ? ((C = async () => {
        if (_ || n) return;
        (v(!0), r(!0), b(!1), S(!1));
        let e = await U(d, {
          identity: i,
          project: a,
          projectId: s,
          projectName: c,
          sources: p,
        }).then(H, () => (b(!0), !1));
        (v(!1), r(!1), e && a != null && (g(p), S(!0)));
      }),
      (t[2] = n),
      (t[3] = i),
      (t[4] = _),
      (t[5] = r),
      (t[6] = a),
      (t[7] = s),
      (t[8] = c),
      (t[9] = d),
      (t[10] = p),
      (t[11] = C))
    : (C = t[11]);
  let T = C,
    E;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, q.jsx)(`h2`, {
        className: `text-sm font-medium text-default select-none`,
        children: (0, q.jsx)(u, {
          id: `chatgptConversations.projectSettings.localFolders.title`,
          defaultMessage: `Local folders`,
          description: `Heading for this computer's native task folders in combined project settings`,
        }),
      })),
      (t[12] = E))
    : (E = t[12]);
  let D;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, q.jsx)(`p`, {
        className: `text-sm text-codex-description select-none`,
        children: (0, q.jsx)(u, {
          id: `chatgptConversations.projectSettings.localFolders.description`,
          defaultMessage: `Folders apply to new local tasks on this computer. Project instructions, sources and memory apply only to cloud tasks.`,
          description: `Explains which task types use local folders versus ChatGPT project context in combined settings`,
        }),
      })),
      (t[13] = D))
    : (D = t[13]);
  let O;
  t[14] !== n || t[15] !== _ || t[16] !== a || t[17] !== p
    ? ((O =
        a == null
          ? null
          : (0, q.jsx)(`fieldset`, {
              disabled: _ || n,
              children: (0, q.jsx)(P, {
                disabled: _ || n,
                sources: p,
                setSources: m,
              }),
            })),
      (t[14] = n),
      (t[15] = _),
      (t[16] = a),
      (t[17] = p),
      (t[18] = O))
    : (O = t[18]);
  let k;
  t[19] !== n || t[20] !== _ || t[21] !== a || t[22] !== h || t[23] !== p
    ? ((k = _ || n || (a != null && (0, G.default)(p, h))),
      (t[19] = n),
      (t[20] = _),
      (t[21] = a),
      (t[22] = h),
      (t[23] = p),
      (t[24] = k))
    : (k = t[24]);
  let A;
  t[25] === T ? (A = t[26]) : ((A = () => void T()), (t[25] = T), (t[26] = A));
  let j;
  t[27] === a
    ? (j = t[28])
    : ((j =
        a == null
          ? (0, q.jsx)(u, {
              id: `chatgptConversations.projectSettings.localFolders.setup`,
              defaultMessage: `Set up local folders`,
              description: `Button to prepare a native workspace for this ChatGPT project without downloading its cloud context`,
            })
          : (0, q.jsx)(u, {
              id: `chatgptConversations.projectSettings.localFolders.save`,
              defaultMessage: `Save folders`,
              description: `Button to save local folder choices separately from cloud project settings`,
            })),
      (t[27] = a),
      (t[28] = j));
  let M;
  t[29] !== _ || t[30] !== k || t[31] !== A || t[32] !== j
    ? ((M = (0, q.jsx)(l, {
        color: `secondary`,
        disabled: k,
        loading: _,
        type: `button`,
        onClick: A,
        children: j,
      })),
      (t[29] = _),
      (t[30] = k),
      (t[31] = A),
      (t[32] = j),
      (t[33] = M))
    : (M = t[33]);
  let N;
  t[34] !== x || t[35] !== h || t[36] !== p
    ? ((N =
        x && (0, G.default)(p, h)
          ? (0, q.jsx)(`span`, {
              className: `text-sm text-codex-description`,
              role: `status`,
              children: (0, q.jsx)(u, {
                id: `chatgptConversations.projectSettings.localFolders.saved`,
                defaultMessage: `Folders saved`,
                description: `Confirmation that native project folders were saved`,
              }),
            })
          : null),
      (t[34] = x),
      (t[35] = h),
      (t[36] = p),
      (t[37] = N))
    : (N = t[37]);
  let F;
  t[38] !== N || t[39] !== M
    ? ((F = (0, q.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [M, N],
      })),
      (t[38] = N),
      (t[39] = M),
      (t[40] = F))
    : (F = t[40]);
  let I;
  t[41] === y
    ? (I = t[42])
    : ((I = y
        ? (0, q.jsx)(`p`, {
            className: `text-sm text-danger`,
            role: `alert`,
            children: (0, q.jsx)(u, {
              id: `chatgptConversations.projectSettings.localFolders.error`,
              defaultMessage: `Could not save local folders. Your cloud settings have not changed. Try again.`,
              description: `Recoverable error from preparing or saving local task folders`,
            }),
          })
        : null),
      (t[41] = y),
      (t[42] = I));
  let L;
  return (
    t[43] !== F || t[44] !== I || t[45] !== O
      ? ((L = (0, q.jsxs)(`section`, {
          className: `flex flex-col gap-2`,
          children: [E, D, O, F, I],
        })),
        (t[43] = F),
        (t[44] = I),
        (t[45] = O),
        (t[46] = L))
      : (L = t[46]),
    L
  );
}
function H(e) {
  return e;
}
async function U(
  e,
  { identity: t, project: n, projectId: r, projectName: i, sources: o },
) {
  let s = e.get(_);
  if (s?.accountId !== t.accountId || s?.userId !== t.userId)
    throw Error(`Project account changed`);
  let c = I();
  if (n == null) {
    if (
      (M(e, r),
      (await c.ensureChatGptLocalProject?.({
        backing: { ...t, projectId: r },
        name: i,
      })) == null)
    )
      throw Error(`Local folders could not be set up`);
  } else {
    let t = C(e.get, a.LOCAL_PROJECTS),
      i = t?.[n.id];
    if (i == null || D(r, t, s) !== n.id)
      throw Error(`Local folders could not be saved`);
    if (!(await c.editLocal({ projectId: n.id, name: i.name, sources: o })))
      return !1;
  }
  return (e.query.invalidate(S, a.LOCAL_PROJECTS), !0);
}
var W, G, K, q;
function J() {
  return (J = e(() => {
    ((W = E()),
      (G = t(c(), 1)),
      x(),
      k(),
      (K = v()),
      d(),
      f(),
      O(),
      i(),
      N(),
      g(),
      j(),
      s(),
      F(),
      R(),
      (q = b()));
  }))();
}
export { L as i, J as n, R as r, z as t };
//# sourceMappingURL=local-folders-section-549fb9129ef5.js.map
