import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bvt as n,
  Din as r,
  Ey as i,
  FE as a,
  GJt as o,
  Gvt as s,
  I5t as c,
  IE as l,
  KJt as u,
  ME as d,
  Nin as f,
  Nw as p,
  Oin as m,
  PE as h,
  Pw as g,
  Rin as _,
  Ty as ee,
  UPt as v,
  US as te,
  W6 as y,
  Y5t as b,
  YPt as ne,
  YS as x,
  ZRt as S,
  ZS as C,
  _7t as w,
  _Q as T,
  c6 as E,
  cC as D,
  cfn as O,
  d6 as k,
  e7t as A,
  e8 as j,
  eC as M,
  eln as N,
  f7t as P,
  g7 as F,
  gQ as re,
  i6 as I,
  i7t as ie,
  k4 as ae,
  k7t as L,
  m7t as oe,
  o7 as se,
  oC as R,
  pC as ce,
  q4 as le,
  rtt as z,
  s7t as B,
  sfn as V,
  tC as H,
  vtt as U,
  w8 as ue,
  y7t as W,
} from "./app-shared-122c56612a72.js";
import {
  CH as de,
  DPt as G,
  GPt as K,
  Jln as fe,
  Mqt as pe,
  Mt as q,
  Qpn as me,
  SH as he,
  Xwn as ge,
  Yln as _e,
  iO as ve,
  jqt as ye,
  jt as be,
  kPt as xe,
  qln as Se,
  rO as Ce,
  tmn as we,
} from "./app-initial-69cd8dbddec5.js";
import { Gm as Te, Km as Ee } from "./app-primary-1a9a7a89414a.js";
import { n as De, t as Oe } from "./chatgpt-code-block-editor-12aa8c5d123b.js";
import { n as ke, t as Ae } from "./pending-edits-dialog-2ad96c1d494d.js";
import { n as je, o as Me } from "./policy-7a95f76d2f92.js";
import {
  c as Ne,
  d as J,
  l as Pe,
  n as Fe,
  s as Ie,
} from "./state-e2a682c3e7b0.js";
import { a as Le, i as Re, n as ze, t as Be } from "./files-a18daeb5122b.js";
import {
  i as Ve,
  o as He,
  r as Ue,
  s as We,
  t as Ge,
} from "./file-rows-5d020d0d4409.js";
import { n as Ke, t as qe } from "./duplicate-confirmation-6eb1e19b44e8.js";
function Je(e) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.name) || e.name.length > 64)
    return `name`;
  if (!e.instructions.trim()) return `instructions`;
  if (e.description.length > 500) return `description`;
  let t = new Set([`skill.md`]);
  for (let { path: n } of e.files) {
    let e = n.split(`/`);
    if (
      !n.trim() ||
      n !== n.trim() ||
      /[\\:]/.test(n) ||
      Array.from(n).some((e) => e.charCodeAt(0) < 32) ||
      e.some((e) => !e || e === `.` || e === `..`) ||
      t.has(n.toLowerCase())
    )
      return `paths`;
    t.add(n.toLowerCase());
  }
  return null;
}
async function Ye(e, r, i, a, o) {
  let s = e.get(J);
  if (
    s == null ||
    e.get(Ie) !== !0 ||
    (i ? !je(i, s.userId) : !e.get(Ne)) ||
    Je(r) != null
  )
    throw Error(`Skill draft cannot be saved`);
  let c = {
      id: i?.id,
      name: r.name,
      display_name: i?.display_name,
      description: r.description,
      instructions: r.instructions,
      apply_resolution: a,
      files: [],
      file_contents: [],
    },
    l = () =>
      e.get(J)?.accountId === s.accountId && e.get(J)?.userId === s.userId;
  if (r.files.some(({ source: e }) => e.kind === `local`) && !e.get(Pe))
    throw Error(`Skill upload permission required`);
  if (
    ((c.file_contents = r.files.flatMap(({ path: e, source: t }) =>
      t.kind === `text` ? [{ path: e, content: t.content }] : [],
    )),
    (c.files = (
      await Promise.all(
        r.files.map(async ({ path: t, source: r }) => {
          if ((o.throwIfAborted(), !l() || r.kind === `text`)) return null;
          if (r.kind === `stored`) return { ...r.reference, path: t };
          let { uploads: i } = await n.safePost(`/hazelnuts/draft/uploads`, {
              additionalHeaders: { "ChatGPT-Account-ID": s.accountId },
              requestBody: {
                files: [
                  {
                    filename: r.file.name,
                    content_type: r.file.type || `application/octet-stream`,
                  },
                ],
              },
              signal: o,
            }),
            a = i[0];
          if (a == null) throw Error(`Skill upload unavailable`);
          return !l() ||
            (await we(e, {
              file: r.file,
              fileId: a.file_id,
              fileName: r.file.name,
              contentType: r.file.type || `application/octet-stream`,
              uploadUrl: a.upload_url,
              signal: o,
            }),
            !l())
            ? null
            : (await n.safePost(`/hazelnuts/uploads/finish`, {
                additionalHeaders: { "ChatGPT-Account-ID": s.accountId },
                requestBody: { file_id: a.file_id },
                signal: o,
              }),
              { file_id: a.file_id, path: t });
        }),
      )
    ).filter((e) => e != null)),
    o.throwIfAborted(),
    !l())
  )
    return null;
  let { hazelnuts: u } = await n.safePost(`/hazelnuts/draft`, {
      additionalHeaders: { "ChatGPT-Account-ID": s.accountId },
      requestBody: c,
      expectedErrorStatuses: [400, 401, 403, 409, 413, 422],
      signal: o,
    }),
    d = u[0];
  if (d == null) throw Error(`Skill save returned no skill`);
  let f = { ...d, permissions: d.permissions ?? i?.permissions },
    p = [`browser-skills`, s.accountId, s.userId];
  (await e.queryClient.cancelQueries({ queryKey: p }),
    e.queryClient.setQueriesData({ queryKey: [...p, `collection`] }, (e) =>
      e?.map((e) => (e.id === f.id ? f : e)),
    ));
  for (let t of [`created`, `installed`])
    (t === `created` ? f.creator_id === s.userId : f.enabled) &&
      e.queryClient.setQueryData([...p, `collection`, t], (e) => [
        ...(e?.filter((e) => e.id !== f.id) ?? []),
        f,
      ]);
  return (
    e.queryClient.setQueryData([...p, `detail`, f.id], f),
    await e.queryClient.invalidateQueries({
      queryKey: [...p, `editor`, f.id],
      refetchType: `none`,
    }),
    l() ? (t(e, i ? xe : G, { hazelnutId: f.id }), f) : null
  );
}
function Xe(e) {
  return (
    e.source.kind === `text` ||
    /\.(md|txt|json|yaml|yml|toml|csv|ts|tsx|js|jsx|py|sh|css|html|xml|svg|sql|r)$/i.test(
      e.path,
    )
  );
}
async function Ze(e, t, n, r) {
  if (t.source.kind === `local`) return t.source.file;
  if (t.source.kind === `text`) return new Blob([t.source.content]);
  let i = e.get(J);
  if (i == null || n == null) throw Error(`Skill file unavailable`);
  let { bytes: a } = await Be(i.accountId, n, t.source.reference.path, r);
  return new Blob([a]);
}
var Qe;
function $e() {
  return ($e = e(() => {
    (K(),
      P(),
      me(),
      s(),
      S(),
      u(),
      ze(),
      Me(),
      Fe(),
      (Qe = L(o, (e, { get: t }) => {
        let r = t(J);
        return {
          queryKey: [`browser-skills`, r?.accountId, r?.userId, `editor`, e],
          enabled: r != null && t(Ie) === !0,
          staleTime: 0,
          refetchOnMount: !0,
          refetchOnWindowFocus: !1,
          refetchOnReconnect: !1,
          queryFn: async ({ signal: t }) => {
            if (r == null) throw Error(`Skills account unavailable`);
            let i = await n.safeGet(`/hazelnuts/{hazelnut_id}`, {
                additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
                parameters: {
                  path: { hazelnut_id: e },
                  query: { include_permissions: !0 },
                },
                expectedErrorStatuses: [403, 404],
                signal: t,
              }),
              a = Object.keys(i.files).find(
                (e) => e.toLowerCase() === `skill.md`,
              );
            if (a == null || i.permissions?.can_read === !1)
              throw Error(`Skill instructions unavailable`);
            let { skill: o, bytes: s } = await Be(r.accountId, i, a, t),
              c = new TextDecoder()
                .decode(s)
                .replace(/^\uFEFF/, ``)
                .replace(/^---\s*\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, ``),
              l = await Promise.all(
                Object.entries(o.files)
                  .filter(([e]) => e !== a)
                  .map(async ([e, n]) => ({
                    id: e,
                    path: e,
                    source: o.sediment_id
                      ? {
                          kind: `stored`,
                          reference: {
                            file_id: o.sediment_id,
                            path: e,
                            range: n,
                          },
                        }
                      : {
                          kind: `local`,
                          file: new File(
                            [(await Be(r.accountId, o, e, t)).bytes],
                            e.split(`/`).at(-1) ?? e,
                          ),
                        },
                  })),
              );
            return {
              skill: o,
              draft: {
                name: o.name,
                description: o.description,
                instructions: c,
                files: l,
              },
            };
          },
        };
      })));
  }))();
}
function et(e) {
  let t = (0, st.c)(86),
    {
      files: n,
      skill: r,
      disabled: i,
      selectedId: a,
      onChange: o,
      onSelect: s,
    } = e,
    c = _(),
    l = W(Pe),
    u = (0, Y.useRef)(null),
    p = (0, Y.useRef)(null),
    [m, h] = (0, Y.useState)(!1),
    [g, ee] = (0, Y.useState)(nt),
    [v, te] = (0, Y.useState)(null),
    [b, ne] = (0, Y.useState)(null),
    x,
    S,
    C,
    w,
    T,
    E,
    O,
    A,
    j,
    M,
    N;
  if (
    t[0] !== l ||
    t[1] !== g ||
    t[2] !== i ||
    t[3] !== v ||
    t[4] !== b ||
    t[5] !== n ||
    t[6] !== c ||
    t[7] !== o ||
    t[8] !== s ||
    t[9] !== a ||
    t[10] !== r ||
    t[11] !== m
  ) {
    let e;
    t[23] === v
      ? (e = t[24])
      : ((e = (e) => e.id === v), (t[23] = v), (t[24] = e));
    let _ = n.find(e),
      P = (e) => {
        if (i || !_) return null;
        let t = _.path.split(`/`).at(-1),
          r = e ? `${e}/${t}` : t;
        return !r || n.some((e) => e.path.toLowerCase() === r.toLowerCase())
          ? null
          : r;
      },
      F = (e, t) => {
        if (v != null) {
          if ((e.stopPropagation(), P(t) == null)) {
            e.dataTransfer.dropEffect = `none`;
            return;
          }
          (e.preventDefault(), (e.dataTransfer.dropEffect = `move`), ne(t));
        }
      },
      re = (e, t) => {
        if (v == null) return;
        (e.preventDefault(), e.stopPropagation());
        let r = P(t);
        (r != null &&
          (o(n.map((e) => (e.id === v ? { ...e, path: r } : e))),
          ee((e) => new Set([...e].filter((e) => e !== t)))),
          te(null),
          ne(null));
      },
      ie;
    t[25] !== l || t[26] !== i || t[27] !== n || t[28] !== o
      ? ((ie = (e, t) => {
          if (!e || i || !l) return;
          let r = Array.from(e);
          if (r.some(tt)) {
            h(!0);
            return;
          }
          (h(!1),
            o([
              ...n,
              ...r.map((e) => ({
                id: crypto.randomUUID(),
                path: t
                  ? e.webkitRelativePath.split(`/`).slice(1).join(`/`)
                  : e.name,
                source: { kind: `local`, file: e },
              })),
            ]));
        }),
        (t[25] = l),
        (t[26] = i),
        (t[27] = n),
        (t[28] = o),
        (t[29] = ie))
      : (ie = t[29]);
    let ae = ie;
    j = `flex flex-col gap-3`;
    let L;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((L = (0, X.jsx)(`h2`, {
          className: `text-base font-medium select-none`,
          children: (0, X.jsx)(f, {
            id: `browserSkills.editor.files`,
            defaultMessage: `Files`,
            description: `Section heading for supporting files in the browser skill editor`,
          }),
        })),
        (t[30] = L))
      : (L = t[30]);
    let oe, ce;
    t[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((oe = (0, X.jsx)(se, {})),
        (ce = (0, X.jsx)(f, {
          id: `browserSkills.editor.upload`,
          defaultMessage: `Upload`,
          description: `Button opening supporting-file upload and creation options in the browser skill editor`,
        })),
        (t[31] = oe),
        (t[32] = ce))
      : ((oe = t[31]), (ce = t[32]));
    let le;
    t[33] === i
      ? (le = t[34])
      : ((le = (0, X.jsxs)(d, {
          type: `button`,
          color: `outline`,
          size: `dialog`,
          disabled: i,
          children: [oe, ce],
        })),
        (t[33] = i),
        (t[34] = le));
    let z;
    t[35] !== n || t[36] !== o || t[37] !== s
      ? ((z = () => {
          let e = `untitled.txt`,
            t = 1;
          for (; n.some((t) => t.path.toLowerCase() === e); )
            e = `untitled-${t++}.txt`;
          let r = {
            id: crypto.randomUUID(),
            path: e,
            source: { kind: `text`, content: `` },
          };
          (o([...n, r]), s(r));
        }),
        (t[35] = n),
        (t[36] = o),
        (t[37] = s),
        (t[38] = z))
      : (z = t[38]);
    let B;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((B = (0, X.jsx)(f, {
          id: `browserSkills.editor.newFile`,
          defaultMessage: `New text file`,
          description: `Menu action adding a blank editable supporting file to a browser skill draft`,
        })),
        (t[39] = B))
      : (B = t[39]);
    let V;
    t[40] === z
      ? (V = t[41])
      : ((V = (0, X.jsx)(D.Item, { onSelect: z, children: B })),
        (t[40] = z),
        (t[41] = V));
    let H;
    (t[42] === l
      ? (H = t[43])
      : ((H = l
          ? (0, X.jsxs)(X.Fragment, {
              children: [
                (0, X.jsx)(D.Item, {
                  onSelect: () => u.current?.click(),
                  children: (0, X.jsx)(f, {
                    id: `browserSkills.editor.addFiles`,
                    defaultMessage: `Upload files`,
                    description: `Menu action opening the supporting-file picker in the browser skill editor`,
                  }),
                }),
                (0, X.jsx)(D.Item, {
                  onSelect: () => p.current?.click(),
                  children: (0, X.jsx)(f, {
                    id: `browserSkills.editor.addFolder`,
                    defaultMessage: `Upload folder`,
                    description: `Menu action opening the folder picker in the browser skill editor`,
                  }),
                }),
              ],
            })
          : null),
        (t[42] = l),
        (t[43] = H)),
      t[44] !== le || t[45] !== V || t[46] !== H
        ? ((M = (0, X.jsxs)(`div`, {
            className: `flex items-center justify-between gap-2`,
            children: [
              L,
              (0, X.jsxs)(R, {
                align: `end`,
                triggerButton: le,
                children: [V, H],
              }),
            ],
          })),
          (t[44] = le),
          (t[45] = V),
          (t[46] = H),
          (t[47] = M))
        : (M = t[47]));
    let U;
    t[48] === c
      ? (U = t[49])
      : ((U = c.formatMessage(ct.fileInput)), (t[48] = c), (t[49] = U));
    let W;
    (t[50] === ae
      ? (W = t[51])
      : ((W = (e) => {
          (ae(e.target.files, !1), (e.target.value = ``));
        }),
        (t[50] = ae),
        (t[51] = W)),
      t[52] !== U || t[53] !== W
        ? ((N = (0, X.jsx)(`input`, {
            ref: u,
            hidden: !0,
            type: `file`,
            multiple: !0,
            "aria-label": U,
            onChange: W,
          })),
          (t[52] = U),
          (t[53] = W),
          (t[54] = N))
        : (N = t[54]));
    let de;
    t[55] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((de = (e) => {
          ((p.current = e), e?.setAttribute(`webkitdirectory`, ``));
        }),
        (t[55] = de))
      : (de = t[55]);
    let G;
    t[56] === c
      ? (G = t[57])
      : ((G = c.formatMessage(ct.folderInput)), (t[56] = c), (t[57] = G));
    let K;
    (t[58] === ae
      ? (K = t[59])
      : ((K = (e) => {
          (ae(e.target.files, !0), (e.target.value = ``));
        }),
        (t[58] = ae),
        (t[59] = K)),
      t[60] !== G || t[61] !== K
        ? ((S = (0, X.jsx)(`input`, {
            ref: de,
            hidden: !0,
            type: `file`,
            multiple: !0,
            "aria-label": G,
            onChange: K,
          })),
          (t[60] = G),
          (t[61] = K),
          (t[62] = S))
        : (S = t[62]),
      t[63] === m
        ? (C = t[64])
        : ((C = m
            ? (0, X.jsx)(`p`, {
                role: `alert`,
                children: (0, X.jsx)(f, {
                  id: `browserSkills.editor.fileTooLarge`,
                  defaultMessage: `Choose files no larger than 25 MB each`,
                  description: `Validation error after choosing an oversized supporting file in the browser skill editor`,
                }),
              })
            : null),
          (t[63] = m),
          (t[64] = C)),
      (x = `flex min-h-0 flex-col`),
      (w = (e) => F(e, ``)),
      t[65] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (e) => {
            (!(e.relatedTarget instanceof Node) ||
              !e.currentTarget.contains(e.relatedTarget)) &&
              ne(null);
          }),
          (t[65] = T))
        : (T = t[65]),
      (E = (e) => re(e, ``)));
    let fe;
    t[66] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((fe = (0, X.jsx)(y, {})), (t[66] = fe))
      : (fe = t[66]);
    let pe = a == null || b === ``,
      q;
    (t[67] === s
      ? (q = t[68])
      : ((q = () => s(null)), (t[67] = s), (t[68] = q)),
      t[69] !== pe || t[70] !== q
        ? ((O = (0, X.jsx)(he, {
            label: `SKILL.md`,
            icon: fe,
            isActive: pe,
            onPress: q,
          })),
          (t[69] = pe),
          (t[70] = q),
          (t[71] = O))
        : (O = t[71]),
      (A = Ge(n, g).map((e) =>
        e.kind === `folder`
          ? (0, X.jsx)(
              he,
              {
                label: (0, X.jsxs)(`span`, {
                  className: `flex items-center gap-2`,
                  children: [(0, X.jsx)(ue, {}), e.name],
                }),
                ariaLabel: e.path,
                ariaExpanded: !g.has(e.path),
                icon: g.has(e.path) ? (0, X.jsx)(k, {}) : (0, X.jsx)(I, {}),
                indentLevel: e.depth,
                isActive: b === e.path,
                onPress: () =>
                  ee((t) => {
                    let n = new Set(t);
                    return (
                      n.has(e.path) ? n.delete(e.path) : n.add(e.path),
                      n
                    );
                  }),
                onDragOver: (t) => F(t, e.path),
                onDrop: (t) => re(t, e.path),
              },
              `folder:${e.path}`,
            )
          : (0, X.jsx)(
              rt,
              {
                file: e.file,
                depth: e.depth,
                skill: r,
                disabled: i,
                selected: a === e.file.id,
                onSelect: () => s(e.file),
                onDragStart: (t) => {
                  (te(e.file.id),
                    (t.dataTransfer.effectAllowed = `move`),
                    t.dataTransfer.setData(`text/plain`, e.file.path));
                },
                onDragEnd: () => {
                  (te(null), ne(null));
                },
                onChange: (t) => o(n.map((n) => (n.id === e.file.id ? t : n))),
                onRemove: () => {
                  (a === e.file.id && s(null),
                    o(n.filter((t) => t.id !== e.file.id)));
                },
              },
              e.file.id,
            ),
      )),
      (t[0] = l),
      (t[1] = g),
      (t[2] = i),
      (t[3] = v),
      (t[4] = b),
      (t[5] = n),
      (t[6] = c),
      (t[7] = o),
      (t[8] = s),
      (t[9] = a),
      (t[10] = r),
      (t[11] = m),
      (t[12] = x),
      (t[13] = S),
      (t[14] = C),
      (t[15] = w),
      (t[16] = T),
      (t[17] = E),
      (t[18] = O),
      (t[19] = A),
      (t[20] = j),
      (t[21] = M),
      (t[22] = N));
  } else
    ((x = t[12]),
      (S = t[13]),
      (C = t[14]),
      (w = t[15]),
      (T = t[16]),
      (E = t[17]),
      (O = t[18]),
      (A = t[19]),
      (j = t[20]),
      (M = t[21]),
      (N = t[22]));
  let P;
  t[72] !== x ||
  t[73] !== w ||
  t[74] !== T ||
  t[75] !== E ||
  t[76] !== O ||
  t[77] !== A
    ? ((P = (0, X.jsxs)(`div`, {
        className: x,
        onDragOver: w,
        onDragLeave: T,
        onDrop: E,
        children: [O, A],
      })),
      (t[72] = x),
      (t[73] = w),
      (t[74] = T),
      (t[75] = E),
      (t[76] = O),
      (t[77] = A),
      (t[78] = P))
    : (P = t[78]);
  let F;
  return (
    t[79] !== S ||
    t[80] !== C ||
    t[81] !== P ||
    t[82] !== j ||
    t[83] !== M ||
    t[84] !== N
      ? ((F = (0, X.jsxs)(`section`, {
          className: j,
          children: [M, N, S, C, P],
        })),
        (t[79] = S),
        (t[80] = C),
        (t[81] = P),
        (t[82] = j),
        (t[83] = M),
        (t[84] = N),
        (t[85] = F))
      : (F = t[85]),
    F
  );
}
function tt(e) {
  return e.size > 26214400;
}
function nt() {
  return new Set();
}
function rt(e) {
  let t = (0, st.c)(25),
    {
      file: n,
      depth: r,
      skill: i,
      disabled: a,
      selected: s,
      onSelect: c,
      onChange: l,
      onRemove: u,
      onDragStart: p,
      onDragEnd: m,
    } = e,
    h = oe(o),
    g = _(),
    [ee, v] = (0, Y.useState)(!1),
    [te, b] = (0, Y.useState)(!1),
    [ne, x] = (0, Y.useState)(!1),
    S = (0, Y.useRef)(null),
    C,
    w;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => () => S.current?.abort()), (w = []), (t[0] = C), (t[1] = w))
    : ((C = t[0]), (w = t[1])),
    (0, Y.useEffect)(C, w));
  let T;
  t[2] !== n || t[3] !== h || t[4] !== i
    ? ((T = () => {
        let e = h.get(J);
        if (e == null || S.current != null) return;
        let t = new AbortController();
        ((S.current = t),
          b(!0),
          x(!1),
          Ze(h, n, i, t.signal)
            .then((r) => {
              t.signal.aborted ||
                h.get(J)?.accountId !== e.accountId ||
                h.get(J)?.userId !== e.userId ||
                ge(r, n.path.split(`/`).at(-1) ?? n.path);
            })
            .catch(() => {
              t.signal.aborted || x(!0);
            })
            .finally(() => {
              ((S.current = null), b(!1));
            }));
      }),
      (t[2] = n),
      (t[3] = h),
      (t[4] = i),
      (t[5] = T))
    : (T = t[5]);
  let E = T,
    O;
  t[6] !== r ||
  t[7] !== a ||
  t[8] !== E ||
  t[9] !== n ||
  t[10] !== g ||
  t[11] !== l ||
  t[12] !== m ||
  t[13] !== p ||
  t[14] !== u ||
  t[15] !== c ||
  t[16] !== te ||
  t[17] !== ee ||
  t[18] !== s
    ? ((O = ee
        ? (0, X.jsx)(Se, {
            autoFocus: !0,
            value: n.path,
            disabled: a,
            "aria-label": g.formatMessage(ct.filePath),
            onChange: (e) => l({ ...n, path: e.target.value }),
            onBlur: () => v(!1),
            onKeyDown: (e) => {
              (e.key === `Enter` || e.key === `Escape`) &&
                (e.preventDefault(), e.stopPropagation(), v(!1));
            },
          })
        : (0, X.jsx)(he, {
            label: n.path.split(`/`).at(-1),
            ariaLabel: n.path,
            icon: (0, X.jsx)(y, {}),
            indentLevel: r,
            isActive: s,
            onPress: c,
            draggable: !a,
            onDragStart: p,
            onDragEnd: m,
            actions: (0, X.jsx)(`div`, {
              className: `pointer-events-auto`,
              role: `presentation`,
              onClick: ot,
              onKeyDown: at,
              onPointerDown: it,
              children: (0, X.jsxs)(R, {
                align: `end`,
                triggerButton: (0, X.jsx)(d, {
                  type: `button`,
                  color: `ghostActive`,
                  size: `iconCircle`,
                  disabled: te,
                  "aria-label": g.formatMessage(ct.fileActions, {
                    path: n.path,
                  }),
                  children: (0, X.jsx)(j, {}),
                }),
                children: [
                  a
                    ? null
                    : (0, X.jsx)(D.Item, {
                        leftIcon: (0, X.jsx)(F, {}),
                        onSelect: () => v(!0),
                        children: (0, X.jsx)(f, {
                          id: `browserSkills.editor.renameFile`,
                          defaultMessage: `Rename`,
                          description: `Menu action renaming a supporting file in the browser skill draft`,
                        }),
                      }),
                  (0, X.jsx)(D.Item, {
                    leftIcon: (0, X.jsx)(ae, {}),
                    onSelect: E,
                    children: (0, X.jsx)(f, {
                      id: `browserSkills.editor.downloadFile`,
                      defaultMessage: `Download`,
                      description: `Menu action downloading a supporting file from the browser skill editor`,
                    }),
                  }),
                  a
                    ? null
                    : (0, X.jsx)(D.Item, {
                        leftIcon: (0, X.jsx)(z, {}),
                        onSelect: u,
                        children: (0, X.jsx)(f, {
                          id: `browserSkills.editor.removeFile`,
                          defaultMessage: `Remove`,
                          description: `Menu action removing a supporting file from a skill draft; takes effect only after saving the skill`,
                        }),
                      }),
                ],
              }),
            }),
          })),
      (t[6] = r),
      (t[7] = a),
      (t[8] = E),
      (t[9] = n),
      (t[10] = g),
      (t[11] = l),
      (t[12] = m),
      (t[13] = p),
      (t[14] = u),
      (t[15] = c),
      (t[16] = te),
      (t[17] = ee),
      (t[18] = s),
      (t[19] = O))
    : (O = t[19]);
  let k;
  t[20] === ne
    ? (k = t[21])
    : ((k = ne
        ? (0, X.jsx)(`p`, {
            role: `alert`,
            children: (0, X.jsx)(f, {
              id: `browserSkills.editor.readFileFailed`,
              defaultMessage: `Couldn't open this file. Try again.`,
              description: `Error after opening a supporting file fails in the browser skill editor`,
            }),
          })
        : null),
      (t[20] = ne),
      (t[21] = k));
  let A;
  return (
    t[22] !== O || t[23] !== k
      ? ((A = (0, X.jsxs)(X.Fragment, { children: [O, k] })),
        (t[22] = O),
        (t[23] = k),
        (t[24] = A))
      : (A = t[24]),
    A
  );
}
function it(e) {
  return e.stopPropagation();
}
function at(e) {
  (e.key === `Enter` || e.key === ` `) && e.stopPropagation();
}
function ot(e) {
  return e.stopPropagation();
}
var st, Y, X, ct;
function lt() {
  return (lt = e(() => {
    ((st = V()),
      P(),
      (Y = O()),
      m(),
      h(),
      ce(),
      U(),
      _e(),
      u(),
      de(),
      Fe(),
      $e(),
      (X = N()),
      (ct = r({
        fileInput: {
          id: `browserSkills.editor.fileInput`,
          defaultMessage: `Supporting files`,
          description: `Accessible label of the browser skill editor supporting-file picker`,
        },
        folderInput: {
          id: `browserSkills.editor.folderInput`,
          defaultMessage: `Supporting folder`,
          description: `Accessible label of the browser skill editor folder picker`,
        },
        filePath: {
          id: `browserSkills.editor.filePath`,
          defaultMessage: `File path`,
          description: `Accessible label for a relative supporting-file path in the browser skill editor`,
        },
        fileActions: {
          id: `browserSkills.editor.fileActions`,
          defaultMessage: `Actions for {path}`,
          description: `Accessible label for a supporting file's menu in the browser skill editor; path is its relative file path`,
        },
      })));
  }))();
}
function ut(e) {
  let t = (0, ft.c)(21),
    { title: n, actions: r, children: i, onClose: a, onSubmit: o } = e,
    s,
    c;
  t[0] === o
    ? ((s = t[1]), (c = t[2]))
    : ((s = (e) => {
        (e.preventDefault(), o?.());
      }),
      (c = o ? (e) => Te(e, o) : void 0),
      (t[0] = o),
      (t[1] = s),
      (t[2] = c));
  let l, u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Z.jsx)(E, {})),
      (u = (0, Z.jsx)(f, {
        id: `browserSkills.editor.back`,
        defaultMessage: `Back`,
        description: `Button returning from the fullscreen browser skill editor to the Skills directory after handling unsaved changes`,
      })),
      (t[3] = l),
      (t[4] = u))
    : ((l = t[3]), (u = t[4]));
  let p;
  t[5] === a
    ? (p = t[6])
    : ((p = (0, Z.jsxs)(d, {
        type: `button`,
        color: `ghostActive`,
        size: `dialog`,
        onClick: a,
        children: [l, u],
      })),
      (t[5] = a),
      (t[6] = p));
  let m;
  t[7] === n
    ? (m = t[8])
    : ((m = (0, Z.jsx)(M, { className: `sr-only`, children: n })),
      (t[7] = n),
      (t[8] = m));
  let h;
  t[9] !== r || t[10] !== p || t[11] !== m
    ? ((h = (0, Z.jsxs)(`header`, {
        className: `flex items-center justify-between gap-3 border-b border-default bg-surface-secondary px-3 py-3`,
        children: [p, m, r],
      })),
      (t[9] = r),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h))
    : (h = t[12]);
  let g;
  t[13] !== i || t[14] !== s || t[15] !== c || t[16] !== h
    ? ((g = (0, Z.jsxs)(te, {
        className: `bg-surface text-default`,
        as: `form`,
        size: `full`,
        variant: `chatgpt`,
        onSubmit: s,
        onKeyDown: c,
        children: [h, i],
      })),
      (t[13] = i),
      (t[14] = s),
      (t[15] = c),
      (t[16] = h),
      (t[17] = g))
    : (g = t[17]);
  let _;
  return (
    t[18] !== a || t[19] !== g
      ? ((_ = (0, Z.jsx)(C, {
          open: !0,
          unstyledContent: !0,
          viewportSized: !0,
          showDialogClose: !1,
          contentClassName: `h-full w-full`,
          onOpenChange: a,
          children: g,
        })),
        (t[18] = a),
        (t[19] = g),
        (t[20] = _))
      : (_ = t[20]),
    _
  );
}
function dt(e) {
  let t = (0, ft.c)(11),
    { failure: n, onClose: r, onRetry: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Z.jsx)(f, {
        id: `browserSkills.editor.title`,
        defaultMessage: `Skill editor`,
        description: `Title of the browser skill editor while checking access`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === n
    ? (o = t[2])
    : ((o = n
        ? (0, Z.jsx)(`p`, {
            role: `alert`,
            children:
              n === `access`
                ? (0, Z.jsx)(f, {
                    id: `browserSkills.editor.accessDenied`,
                    defaultMessage: `Skills aren't available for this account`,
                    description: `Error when opening the browser skill editor without Skills access`,
                  })
                : (0, Z.jsx)(f, {
                    id: `browserSkills.editor.loadFailed`,
                    defaultMessage: `Couldn't load this skill for editing`,
                    description: `Error when the browser skill editor cannot load its metadata or files`,
                  }),
          })
        : (0, Z.jsx)(Ce, {
            children: (0, Z.jsx)(f, {
              id: `browserSkills.editor.loading`,
              defaultMessage: `Loading skill…`,
              description: `Status shown in the fullscreen browser skill editor while account access or skill contents are loading`,
            }),
          })),
      (t[1] = n),
      (t[2] = o));
  let s;
  t[3] === i
    ? (s = t[4])
    : ((s = i
        ? (0, Z.jsx)(d, {
            type: `button`,
            color: `secondary`,
            onClick: i,
            children: (0, Z.jsx)(f, {
              id: `browserSkills.editor.retry`,
              defaultMessage: `Retry`,
              description: `Button retrying a failed browser skill editor load`,
            }),
          })
        : null),
      (t[3] = i),
      (t[4] = s));
  let c;
  t[5] !== o || t[6] !== s
    ? ((c = (0, Z.jsx)(ye, {
        layout: `page`,
        title: null,
        description: o,
        actions: s,
      })),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] !== r || t[9] !== c
      ? ((l = (0, Z.jsx)(ut, { title: a, onClose: r, children: c })),
        (t[8] = r),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
var ft, Z;
function pt() {
  return (pt = e(() => {
    ((ft = V()), m(), h(), H(), x(), U(), pe(), Ee(), ve(), (Z = N()));
  }))();
}
function mt() {
  let e = (0, xt.c)(13),
    { skillId: t } = B(),
    n = W(J),
    r = W(Ie),
    i = ie(),
    a;
  e[0] === i
    ? (a = e[1])
    : ((a = () => {
        i(`/skills`, { state: { initialTab: `skills` } });
      }),
      (e[0] = i),
      (e[1] = a));
  let o = a,
    s;
  if (r !== !0 || n == null) {
    let t = r == null ? void 0 : `access`,
      n;
    (e[2] !== o || e[3] !== t
      ? ((n = (0, $.jsx)(dt, { failure: t, onClose: o })),
        (e[2] = o),
        (e[3] = t),
        (e[4] = n))
      : (n = e[4]),
      (s = n));
  } else if (t) {
    let r = `${n.accountId}:${n.userId}:${t}`,
      i;
    (e[5] !== o || e[6] !== t || e[7] !== r
      ? ((i = (0, $.jsx)(ht, { skillId: t, onClose: o }, r)),
        (e[5] = o),
        (e[6] = t),
        (e[7] = r),
        (e[8] = i))
      : (i = e[8]),
      (s = i));
  } else {
    let t = `${n.accountId}:${n.userId}`,
      r;
    e[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = { name: ``, description: ``, instructions: ``, files: [] }),
        (e[9] = r))
      : (r = e[9]);
    let i;
    (e[10] !== o || e[11] !== t
      ? ((i = (0, $.jsx)(gt, { initialDraft: r, onClose: o }, t)),
        (e[10] = o),
        (e[11] = t),
        (e[12] = i))
      : (i = e[12]),
      (s = i));
  }
  return s;
}
function ht(e) {
  let t = (0, xt.c)(11),
    { skillId: n, onClose: r } = e,
    { data: i, isError: a, isFetching: o, refetch: s } = w(Qe, n);
  if (i && !o && !a) {
    let e;
    return (
      t[0] !== i.draft || t[1] !== i.skill || t[2] !== r
        ? ((e = (0, $.jsx)(gt, {
            skill: i.skill,
            initialDraft: i.draft,
            onClose: r,
          })),
          (t[0] = i.draft),
          (t[1] = i.skill),
          (t[2] = r),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let c = a ? `load` : void 0,
    l;
  t[4] !== a || t[5] !== s
    ? ((l = a ? () => void s() : void 0), (t[4] = a), (t[5] = s), (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] !== r || t[8] !== c || t[9] !== l
      ? ((u = (0, $.jsx)(dt, { failure: c, onClose: r, onRetry: l })),
        (t[7] = r),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
function gt(e) {
  let t = (0, xt.c)(106),
    { skill: n, initialDraft: r, onClose: i } = e,
    s = oe(o),
    l = _(),
    u = ie(),
    m = W(J),
    h = W(Ne),
    g = (0, Q.useContext)(c),
    [v, te] = (0, Q.useState)(r),
    [y, b] = (0, Q.useState)(r),
    [x, S] = (0, Q.useState)(!1),
    [C, w] = (0, Q.useState)(!1),
    [T, E] = (0, Q.useState)(!1),
    [D, O] = (0, Q.useState)(!1),
    [k, A] = (0, Q.useState)(null),
    [j, M] = (0, Q.useState)(null),
    [N, P] = (0, Q.useState)(!1),
    F = (0, Q.useId)(),
    [I, L] = (0, Q.useState)(null),
    se;
  t[0] === I?.id
    ? (se = t[1])
    : ((se = (e) => e.id === I?.id), (t[0] = I?.id), (t[1] = se));
  let R = y.files.find(se),
    ce = R != null && re(R.path) === `svg`,
    z = (0, Q.useRef)(null),
    B = (0, Q.useRef)(null),
    V = (0, Q.useRef)(!1),
    H;
  t[2] !== h || t[3] !== m?.userId || t[4] !== n
    ? ((H = n ? je(n, m?.userId) : h),
      (t[2] = h),
      (t[3] = m?.userId),
      (t[4] = n),
      (t[5] = H))
    : (H = t[5]);
  let U = H,
    ue;
  t[6] !== v.description ||
  t[7] !== v.files ||
  t[8] !== v.instructions ||
  t[9] !== v.name ||
  t[10] !== y.description ||
  t[11] !== y.files ||
  t[12] !== y.instructions ||
  t[13] !== y.name
    ? ((ue =
        y.name !== v.name ||
        y.description !== v.description ||
        y.instructions !== v.instructions ||
        y.files.length !== v.files.length ||
        y.files.some(
          (e, t) =>
            e.path !== v.files[t].path || e.source !== v.files[t].source,
        )),
      (t[6] = v.description),
      (t[7] = v.files),
      (t[8] = v.instructions),
      (t[9] = v.name),
      (t[10] = y.description),
      (t[11] = y.files),
      (t[12] = y.instructions),
      (t[13] = y.name),
      (t[14] = ue))
    : (ue = t[14]);
  let de = ue,
    G = de || x,
    K;
  t[15] !== s || t[16] !== n
    ? ((K = (e) => {
        if ((z.current?.abort(), e == null)) {
          L(null);
          return;
        }
        if (e.source.kind === `text` || !Xe(e)) {
          L({
            id: e.id,
            status: `ready`,
            content: e.source.kind === `text` ? e.source.content : null,
          });
          return;
        }
        let t = new AbortController();
        ((z.current = t),
          L({ id: e.id, content: null, status: `loading` }),
          Ze(s, e, n, t.signal)
            .then(yt)
            .then((n) => {
              t.signal.aborted || L({ id: e.id, content: n, status: `ready` });
            })
            .catch(() => {
              t.signal.aborted ||
                L({ id: e.id, content: null, status: `error` });
            }));
      }),
      (t[15] = s),
      (t[16] = n),
      (t[17] = K))
    : (K = t[17]);
  let pe = K,
    q,
    me;
  (t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = () => () => {
        (B.current?.abort(), z.current?.abort());
      }),
      (me = []),
      (t[18] = q),
      (t[19] = me))
    : ((q = t[18]), (me = t[19])),
    (0, Q.useEffect)(q, me));
  let he, ge;
  (t[20] === G
    ? ((he = t[21]), (ge = t[22]))
    : ((he = () => {
        if (!G) return;
        let e = vt;
        return (
          window.addEventListener(`beforeunload`, e),
          () => window.removeEventListener(`beforeunload`, e)
        );
      }),
      (ge = [G]),
      (t[20] = G),
      (t[21] = he),
      (t[22] = ge)),
    (0, Q.useEffect)(he, ge));
  let _e;
  t[23] !== G || t[24] !== i
    ? ((_e = () => {
        G ? P(!0) : i();
      }),
      (t[23] = G),
      (t[24] = i),
      (t[25] = _e))
    : (_e = t[25]);
  let ve = _e,
    ye;
  t[26] !== U ||
  t[27] !== y ||
  t[28] !== l ||
  t[29] !== u ||
  t[30] !== s ||
  t[31] !== n
    ? ((ye = (e) => {
        let t = e !== void 0 && e;
        if (!U || B.current != null) return;
        let r = Je(y);
        if ((A(r), r)) return;
        let i = new AbortController();
        ((B.current = i),
          S(!0),
          M(null),
          Ye(s, y, n, t, i.signal)
            .then((e) => {
              if (e == null || i.signal.aborted) return;
              let t = {
                ...y,
                name: e.name,
                description: e.description,
                files: y.files.map((t) =>
                  t.source.kind !== `text` && e.sediment_id && e.files[t.path]
                    ? {
                        ...t,
                        source: {
                          kind: `stored`,
                          reference: {
                            file_id: e.sediment_id,
                            path: t.path,
                            range: e.files[t.path],
                          },
                        },
                      }
                    : t,
                ),
              };
              (b(t),
                te(t),
                s.query.setData(Qe, e.id, { skill: e, draft: t }),
                s.get(ne).success(
                  l.formatMessage({
                    id: `browserSkills.editor.saved`,
                    defaultMessage: `Skill saved`,
                    description: `Success toast after creating or saving a skill in the browser editor`,
                  }),
                ),
                e.id !== n?.id &&
                  ((V.current = !0),
                  u(`/skills/editor/${encodeURIComponent(e.id)}`, {
                    replace: !0,
                    state: { initialTab: `skills` },
                  })));
            })
            .catch((e) => {
              if (i.signal.aborted) return;
              let n = t ? null : Re(e);
              n ? M(n) : A(`save`);
            })
            .finally(() => {
              ((B.current = null), S(!1));
            }));
      }),
      (t[26] = U),
      (t[27] = y),
      (t[28] = l),
      (t[29] = u),
      (t[30] = s),
      (t[31] = n),
      (t[32] = ye))
    : (ye = t[32]);
  let xe = ye,
    Ce = y.instructions;
  R && (Ce = R.source.kind === `text` ? R.source.content : (I?.content ?? ``));
  let we;
  t[33] === i
    ? (we = t[34])
    : ((we = () => {
        ((V.current = !0), B.current?.abort(), i());
      }),
      (t[33] = i),
      (t[34] = we));
  let Te = we,
    Ee;
  t[35] === n
    ? (Ee = t[36])
    : ((Ee = n
        ? (0, $.jsx)(f, {
            id: `browserSkills.editor.editTitle`,
            defaultMessage: `Edit skill`,
            description: `Title of the fullscreen browser editor for editing an existing skill`,
          })
        : (0, $.jsx)(f, {
            id: `browserSkills.editor.createTitle`,
            defaultMessage: `Create skill`,
            description: `Title of the fullscreen browser editor for creating a skill manually`,
          })),
      (t[35] = n),
      (t[36] = Ee));
  let De;
  t[37] !== m?.isWorkspace || t[38] !== x || t[39] !== n
    ? ((De =
        n && m?.isWorkspace
          ? (0, $.jsxs)(d, {
              type: `button`,
              color: `outline`,
              size: `dialogAction`,
              disabled: x,
              onClick: () => O(!0),
              children: [
                (0, $.jsx)(le, {}),
                (0, $.jsx)(f, {
                  id: `browserSkills.share`,
                  defaultMessage: `Share`,
                  description: `Open sharing controls for this skill`,
                }),
              ],
            })
          : null),
      (t[37] = m?.isWorkspace),
      (t[38] = x),
      (t[39] = n),
      (t[40] = De))
    : (De = t[40]);
  let ke = x || !n?.sediment_id || n.permissions?.can_export === !1,
    Me;
  t[41] !== C || t[42] !== s || t[43] !== n
    ? ((Me = () => {
        n &&
          !C &&
          (w(!0),
          E(!1),
          He(s, n)
            .catch(() => E(!0))
            .finally(() => w(!1)));
      }),
      (t[41] = C),
      (t[42] = s),
      (t[43] = n),
      (t[44] = Me))
    : (Me = t[44]);
  let Pe, Fe;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, $.jsx)(ae, {})),
      (Fe = (0, $.jsx)(f, {
        id: `browserSkills.editor.downloadSkill`,
        defaultMessage: `Download skill`,
        description: `Secondary button in the browser skill editor that downloads the saved skill archive; disabled until the skill has been created`,
      })),
      (t[45] = Pe),
      (t[46] = Fe))
    : ((Pe = t[45]), (Fe = t[46]));
  let Ie;
  t[47] !== C || t[48] !== ke || t[49] !== Me
    ? ((Ie = (0, $.jsxs)(d, {
        type: `button`,
        color: `outline`,
        size: `dialogAction`,
        loading: C,
        disabled: ke,
        onClick: Me,
        children: [Pe, Fe],
      })),
      (t[47] = C),
      (t[48] = ke),
      (t[49] = Me),
      (t[50] = Ie))
    : (Ie = t[50]);
  let Le;
  t[51] !== U || t[52] !== de || t[53] !== y || t[54] !== x || t[55] !== n
    ? ((Le = !U || x || Je(y) != null || (n != null && !de)),
      (t[51] = U),
      (t[52] = de),
      (t[53] = y),
      (t[54] = x),
      (t[55] = n),
      (t[56] = Le))
    : (Le = t[56]);
  let ze;
  t[57] === n
    ? (ze = t[58])
    : ((ze = n
        ? (0, $.jsx)(f, {
            id: `browserSkills.editor.save`,
            defaultMessage: `Save changes`,
            description: `Button saving changes to an existing browser skill`,
          })
        : (0, $.jsx)(f, {
            id: `browserSkills.editor.create`,
            defaultMessage: `Create`,
            description: `Button saving a new browser skill`,
          })),
      (t[57] = n),
      (t[58] = ze));
  let Be;
  t[59] !== x || t[60] !== Le || t[61] !== ze
    ? ((Be = (0, $.jsx)(d, {
        type: `submit`,
        color: `primary`,
        size: `dialogAction`,
        loading: x,
        disabled: Le,
        children: ze,
      })),
      (t[59] = x),
      (t[60] = Le),
      (t[61] = ze),
      (t[62] = Be))
    : (Be = t[62]);
  let Ve;
  t[63] !== De || t[64] !== Ie || t[65] !== Be
    ? ((Ve = (0, $.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-end gap-2`,
        children: [De, Ie, Be],
      })),
      (t[63] = De),
      (t[64] = Ie),
      (t[65] = Be),
      (t[66] = Ve))
    : (Ve = t[66]);
  let We;
  t[67] === xe ? (We = t[68]) : ((We = () => xe()), (t[67] = xe), (t[68] = We));
  let Ge;
  t[69] === y
    ? (Ge = t[70])
    : ((Ge = (e) => {
        (b({ ...y, files: e }), M(null));
      }),
      (t[69] = y),
      (t[70] = Ge));
  let Ke;
  t[71] === U
    ? (Ke = t[72])
    : ((Ke = U
        ? null
        : (0, $.jsx)(`p`, {
            role: `alert`,
            children: (0, $.jsx)(f, {
              id: `browserSkills.editor.readOnly`,
              defaultMessage: `You don't have permission to edit this skill`,
              description: `Explanation shown when the browser skill editor is read-only`,
            }),
          })),
      (t[71] = U),
      (t[72] = Ke));
  let $e =
      R == null
        ? (0, $.jsx)(ee, {
            dividers: !1,
            children: (0, $.jsxs)(`dl`, {
              className: `@container p-4`,
              children: [
                (0, $.jsx)(be, {
                  label: (0, $.jsx)(`label`, {
                    htmlFor: `${F}-name`,
                    children: (0, $.jsx)(f, {
                      id: `browserSkills.editor.name`,
                      defaultMessage: `Name`,
                      description: `Label for the unique skill name in the browser skill editor`,
                    }),
                  }),
                  children: (0, $.jsx)(Se, {
                    id: `${F}-name`,
                    autoFocus: !0,
                    value: y.name,
                    placeholder: l.formatMessage({
                      id: `browserSkills.editor.namePlaceholder`,
                      defaultMessage: `your-skill-name`,
                      description: `Example name shown in the empty Name field of the browser skill editor; use lowercase words separated by hyphens to illustrate the required format`,
                    }),
                    maxLength: 64,
                    disabled: !U || x,
                    onChange: (e) => {
                      (b({ ...y, name: e.target.value }), M(null));
                    },
                  }),
                }),
                (0, $.jsx)(be, {
                  label: (0, $.jsx)(`label`, {
                    htmlFor: `${F}-description`,
                    children: (0, $.jsx)(f, {
                      id: `browserSkills.editor.description`,
                      defaultMessage: `Description`,
                      description: `Label for the skill description in the browser skill editor`,
                    }),
                  }),
                  children: (0, $.jsx)(fe, {
                    id: `${F}-description`,
                    variant: `settings`,
                    autoResize: !0,
                    rows: 1,
                    maxLength: 500,
                    value: y.description,
                    placeholder: l.formatMessage({
                      id: `browserSkills.editor.descriptionPlaceholder`,
                      defaultMessage: `Describe what the skill does`,
                      description: `Placeholder prompting the author to describe the skill's purpose in the browser skill editor's empty Description field`,
                    }),
                    disabled: !U || x,
                    onChange: (e) => b({ ...y, description: e.target.value }),
                  }),
                }),
              ],
            }),
          })
        : null,
    tt;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((tt = (0, $.jsx)(`h2`, {
        className: `sr-only`,
        children: (0, $.jsx)(f, {
          id: `browserSkills.editor.instructions`,
          defaultMessage: `Instructions`,
          description: `Label for the SKILL.md instructions in the browser skill editor`,
        }),
      })),
      (t[73] = tt))
    : (tt = t[73]);
  let nt = R && I?.status === `loading` ? (0, $.jsx)(a, {}) : null,
    rt =
      R && I?.status === `error`
        ? (0, $.jsxs)(`div`, {
            role: `alert`,
            children: [
              (0, $.jsx)(f, {
                id: `browserSkills.editor.fileLoadFailed`,
                defaultMessage: `Couldn't load this file`,
                description: `Error in the browser skill editor when selecting a supporting file fails`,
              }),
              (0, $.jsx)(d, {
                type: `button`,
                color: `secondary`,
                onClick: () => pe(R),
                children: (0, $.jsx)(f, {
                  id: `browserSkills.editor.retry`,
                  defaultMessage: `Retry`,
                  description: `Button retrying a failed browser skill editor load`,
                }),
              }),
            ],
          })
        : null,
    it =
      R && !Xe(R)
        ? (0, $.jsx)(`p`, {
            className: `text-secondary`,
            children: (0, $.jsx)(f, {
              id: `browserSkills.editor.downloadToView`,
              defaultMessage: `Use the file menu to download and view this file`,
              description: `Browser skill editor message when a selected binary file cannot be edited as text`,
            }),
          })
        : null,
    at =
      ce && I?.status === `ready`
        ? (0, $.jsx)(`div`, {
            className: `flex flex-1 items-center justify-center overflow-auto p-3 text-sm`,
            children: (0, $.jsx)(
              p,
              {
                className: `max-h-96 w-full`,
                alt: R.path,
                svgString: Ce,
                onError: () => {
                  L({ id: R.id, content: null, status: `error` });
                },
              },
              R.id,
            ),
          })
        : null,
    ot =
      !ce && (R == null || (I?.status === `ready` && I.content != null))
        ? (0, $.jsx)(`div`, {
            className: `min-h-0 flex-1`,
            inert: !U || x,
            children: (0, $.jsx)(
              Oe,
              {
                code: Ce,
                placeholder:
                  R == null
                    ? l.formatMessage({
                        id: `browserSkills.editor.instructionsPlaceholder`,
                        defaultMessage: `Write skill instructions…`,
                        description: `Placeholder in the empty SKILL.md text editor prompting the author to write the instructions ChatGPT should follow when using the skill`,
                      })
                    : void 0,
                language: R == null ? `markdown` : R.path.split(`.`).at(-1),
                wrapLines: !0,
                onBlur: _t,
                onChange: (e) => {
                  U &&
                    !x &&
                    b(
                      R == null
                        ? { ...y, instructions: e }
                        : {
                            ...y,
                            files: y.files.map((t) =>
                              t.id === R.id
                                ? { ...t, source: { kind: `text`, content: e } }
                                : t,
                            ),
                          },
                    );
                },
              },
              R?.id ?? `SKILL.md`,
            ),
          })
        : null,
    st;
  t[74] !== tt ||
  t[75] !== nt ||
  t[76] !== rt ||
  t[77] !== it ||
  t[78] !== at ||
  t[79] !== ot
    ? ((st = (0, $.jsxs)(`section`, {
        className: `flex min-h-0 flex-1 flex-col gap-2`,
        children: [tt, nt, rt, it, at, ot],
      })),
      (t[74] = tt),
      (t[75] = nt),
      (t[76] = rt),
      (t[77] = it),
      (t[78] = at),
      (t[79] = ot),
      (t[80] = st))
    : (st = t[80]);
  let Y;
  t[81] === k
    ? (Y = t[82])
    : ((Y = k
        ? (0, $.jsx)(`p`, {
            role: `alert`,
            children: (0, $.jsx)(f, { ...St[k] }),
          })
        : null),
      (t[81] = k),
      (t[82] = Y));
  let X;
  t[83] === T
    ? (X = t[84])
    : ((X = T
        ? (0, $.jsx)(`p`, {
            role: `alert`,
            children: (0, $.jsx)(f, {
              id: `browserSkills.editor.downloadFailed`,
              defaultMessage: `Couldn't download this skill. Try again.`,
              description: `Error after the browser skill editor fails to download the saved skill archive; the author can retry using Download skill`,
            }),
          })
        : null),
      (t[83] = T),
      (t[84] = X));
  let ct;
  t[85] !== Ke || t[86] !== $e || t[87] !== st || t[88] !== Y || t[89] !== X
    ? ((ct = (0, $.jsxs)(`main`, {
        className: `flex min-w-0 flex-1 flex-col gap-4 p-5 md:overflow-y-auto`,
        children: [Ke, $e, st, Y, X],
      })),
      (t[85] = Ke),
      (t[86] = $e),
      (t[87] = st),
      (t[88] = Y),
      (t[89] = X),
      (t[90] = ct))
    : (ct = t[90]);
  let lt;
  t[91] !== D || t[92] !== n
    ? ((lt =
        D && n ? (0, $.jsx)(Ue, { skill: n, onClose: () => O(!1) }) : null),
      (t[91] = D),
      (t[92] = n),
      (t[93] = lt))
    : (lt = t[93]);
  let dt;
  t[94] !== U || t[95] !== j || t[96] !== xe || t[97] !== x
    ? ((dt = j
        ? (0, $.jsx)(qe, {
            resolution: j,
            disabled: x || !U,
            onCancel: () => M(null),
            onConfirm: () => xe(!0),
          })
        : null),
      (t[94] = U),
      (t[95] = j),
      (t[96] = xe),
      (t[97] = x),
      (t[98] = dt))
    : (dt = t[98]);
  let ft;
  t[99] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ft = () => P(!1)), (t[99] = ft))
    : (ft = t[99]);
  let Z;
  t[100] !== N || t[101] !== Te
    ? ((Z = (0, $.jsx)(Ae, { open: N, onCancel: ft, onConfirm: Te })),
      (t[100] = N),
      (t[101] = Te),
      (t[102] = Z))
    : (Z = t[102]);
  let pt;
  return (
    t[103] !== g || t[104] !== G
      ? ((pt = g
          ? (0, $.jsx)(bt, {
              shouldBlock: () => !V.current && G,
              onDiscard: () => B.current?.abort(),
            })
          : null),
        (t[103] = g),
        (t[104] = G),
        (t[105] = pt))
      : (pt = t[105]),
    (0, $.jsxs)($.Fragment, {
      children: [
        (0, $.jsx)(ut, {
          title: Ee,
          actions: Ve,
          onClose: ve,
          onSubmit: We,
          children: (0, $.jsxs)(`div`, {
            className: `flex min-h-0 flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden`,
            children: [
              (0, $.jsx)(`aside`, {
                className: `w-full shrink-0 border-e border-default bg-surface-secondary p-5 md:w-80 md:overflow-y-auto`,
                children: (0, $.jsx)(et, {
                  selectedId: R?.id ?? null,
                  onSelect: pe,
                  files: y.files,
                  skill: n,
                  disabled: !U || x,
                  onChange: Ge,
                }),
              }),
              ct,
            ],
          }),
        }),
        lt,
        dt,
        Z,
        pt,
      ],
    })
  );
}
function _t() {}
function vt(e) {
  e.preventDefault();
}
function yt(e) {
  return e.text();
}
function bt(e) {
  let t = (0, xt.c)(3),
    { shouldBlock: n, onDiscard: r } = e,
    i = A(n),
    a;
  return (
    t[0] !== i || t[1] !== r
      ? ((a =
          i.state === `blocked`
            ? (0, $.jsx)(Ae, {
                open: !0,
                onCancel: () => i.reset(),
                onConfirm: () => {
                  (r(), i.proceed());
                },
              })
            : null),
        (t[0] = i),
        (t[1] = r),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
var xt, Q, $, St;
function Ct() {
  return (Ct = e(() => {
    ((xt = V()),
      P(),
      (Q = O()),
      m(),
      b(),
      De(),
      g(),
      h(),
      q(),
      U(),
      l(),
      _e(),
      v(),
      T(),
      u(),
      i(),
      ke(),
      We(),
      Le(),
      Ke(),
      Me(),
      Ve(),
      Fe(),
      $e(),
      lt(),
      pt(),
      ($ = N()),
      (St = r({
        name: {
          id: `browserSkills.editor.invalidName`,
          defaultMessage: `Use up to 64 lowercase letters, numbers, and single hyphens between words`,
          description: `Skill-name validation error in the browser skill editor`,
        },
        instructions: {
          id: `browserSkills.editor.missingInstructions`,
          defaultMessage: `Add instructions before saving`,
          description: `Validation error for empty instructions in the browser skill editor`,
        },
        description: {
          id: `browserSkills.editor.longDescription`,
          defaultMessage: `Keep the description to 500 characters or fewer`,
          description: `Description-length validation error in the browser skill editor`,
        },
        paths: {
          id: `browserSkills.editor.invalidPaths`,
          defaultMessage: `Give each file a unique relative path. SKILL.md is reserved for instructions.`,
          description: `Validation error for duplicate, absolute, or unsafe file paths in a browser skill draft; preserve SKILL.md`,
        },
        save: {
          id: `browserSkills.editor.saveFailed`,
          defaultMessage: `Couldn't save this skill. Your edits are still here; try again.`,
          description: `Error after a browser skill save fails; assures the user that the draft remains available`,
        },
      })));
  }))();
}
Ct();
export { mt as BrowserSkillEditor };
//# sourceMappingURL=page-3c2a5f4b983a.js.map
