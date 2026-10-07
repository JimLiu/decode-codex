import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Rin as c,
  US as l,
  WS as u,
  YS as d,
  ZRt as f,
  ZS as p,
  _7t as m,
  _Q as h,
  b7t as g,
  cfn as _,
  eC as v,
  eln as y,
  f7t as b,
  gQ as x,
  iMt as S,
  m7t as ee,
  oMt as C,
  sfn as w,
  tC as te,
} from "./app-shared-122c56612a72.js";
import {
  Eat as T,
  Eun as ne,
  GTn as E,
  H7t as re,
  Ih as D,
  Lh as O,
  Oat as k,
  Th as A,
  UTn as j,
  Yln as M,
  bun as ie,
  fdn as N,
  j7t as P,
  lot as F,
  mln as I,
  qln as L,
  tot as ae,
  vln as oe,
  yB as se,
} from "./app-initial-69cd8dbddec5.js";
import { n as R, t as z } from "./library-delete-analytics-a140048572e2.js";
import {
  a as ce,
  i as le,
  n as B,
  r as V,
  t as ue,
} from "./library-item-actions-85eeb0428dd7.js";
import { r as H, t as U } from "./library-trash-analytics-6e28c0d49116.js";
import { r as W, t as G } from "./library-page-actions-7277082babd0.js";
function de(e) {
  let t = (0, K.c)(19),
    { selection: n, pageCount: r, hasRetainedPages: i } = e,
    o = r === void 0 ? 0 : r,
    s = i !== void 0 && i,
    l = c(),
    {
      files: u,
      folders: d,
      favorites: f,
      retainedProviders: p,
      hasOtherRetainedItems: m,
    } = n,
    h = p.size > 0 || m || s;
  if (o === 0 && d.length === 0 && !h) {
    if (f.length === 0) {
      let e;
      return (
        t[0] === u.length
          ? (e = t[1])
          : ((e = (0, q.jsx)(a, {
              id: `libraryNext.delete.trashFilesDescription`,
              defaultMessage: `{count, plural, one {This file will be moved to Trash and permanently deleted after 30 days} other {These files will be moved to Trash and permanently deleted after 30 days}}`,
              description: `Library file-only bulk delete confirmation. count controls singular or plural wording; Trash retains files for 30 days.`,
              values: { count: u.length },
            })),
            (t[0] = u.length),
            (t[1] = e)),
        e
      );
    }
    if (u.length === 0) {
      let e;
      return (
        t[2] === f.length
          ? (e = t[3])
          : ((e = (0, q.jsx)(a, {
              id: `libraryNext.delete.favoritesDescription`,
              defaultMessage: `{count, plural, one {This item will be removed from your favorites and library} other {These items will be removed from your favorites and library}}`,
              description: `Library favorites-only removal confirmation. count controls singular or plural wording; underlying entities and original conversations are not deleted.`,
              values: { count: f.length },
            })),
            (t[2] = f.length),
            (t[3] = e)),
        e
      );
    }
  }
  if (o === 0 && u.length === 0 && f.length === 0 && !h) {
    let e;
    return (
      t[4] === d.length
        ? (e = t[5])
        : ((e = (0, q.jsx)(a, {
            id: `libraryNext.delete.foldersDescription`,
            defaultMessage: `{count, plural, one {# folder and all its files and subfolders will be permanently deleted} other {# folders and all their files and subfolders will be permanently deleted}}`,
            description: `Library bulk delete confirmation for native folders. count is the number of selected folders; their nested contents are permanently deleted.`,
            values: { count: d.length },
          })),
          (t[4] = d.length),
          (t[5] = e)),
      e
    );
  }
  let g = u.length,
    _ = f.length,
    v = d.length,
    y = u.length + d.length > 0,
    b = p.size > 0,
    x;
  t[6] !== l || t[7] !== p
    ? ((x = l.formatList([...p])), (t[6] = l), (t[7] = p), (t[8] = x))
    : (x = t[8]);
  let S;
  return (
    t[9] !== f.length ||
    t[10] !== u.length ||
    t[11] !== d.length ||
    t[12] !== m ||
    t[13] !== s ||
    t[14] !== o ||
    t[15] !== y ||
    t[16] !== b ||
    t[17] !== x
      ? ((S = (0, q.jsx)(a, {
          id: `libraryNext.delete.mixedSelectionWithPagesDescription`,
          defaultMessage: `{pageCount, plural, =0 {} one {# page and its nested pages will be moved to Trash. } other {# pages and their nested pages will be moved to Trash. }}{fileCount, plural, =0 {} one {# file will be moved to Trash and permanently deleted after 30 days. } other {# files will be moved to Trash and permanently deleted after 30 days. }}{favoriteCount, plural, =0 {} one {# item will be removed from your favorites and library{hasFiles, select, true { immediately} other {}}. } other {# items will be removed from your favorites and library{hasFiles, select, true { immediately} other {}}. }}{folderCount, plural, =0 {} one {# folder and all its files and subfolders will be permanently deleted. } other {# folders and all their files and subfolders will be permanently deleted. }}{hasProviders, select, true {{providers} files can’t be deleted and will remain in your library. } other {}}{hasOtherRetainedItems, select, true {Items you don’t have permission to delete will remain in your library. } other {}}{hasRetainedPages, select, true {Pages you don’t have permission to delete will remain in your Space.} other {}}`,
          description: `Complete mixed-selection delete confirmation paragraph. pageCount counts deletable selected Pages, whose nested Pages also go to Trash. hasRetainedPages indicates selected Pages without delete permission that remain. Native files go to Trash for 30 days, favorites are removed without deleting original entities or conversations, and folders are permanently deleted with their contents. Zero-count categories are omitted. providers lists connected app brand names (such as Google Drive) whose files remain untouched; other items without delete permission also remain. hasFiles includes native files and folders. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          values: {
            pageCount: o,
            hasRetainedPages: s,
            fileCount: g,
            favoriteCount: _,
            folderCount: v,
            hasFiles: y,
            hasProviders: b,
            providers: x,
            hasOtherRetainedItems: m,
          },
        })),
        (t[9] = f.length),
        (t[10] = u.length),
        (t[11] = d.length),
        (t[12] = m),
        (t[13] = s),
        (t[14] = o),
        (t[15] = y),
        (t[16] = b),
        (t[17] = x),
        (t[18] = S))
      : (S = t[18]),
    S
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = w()), o(), (q = y()));
  }))();
}
function fe(e) {
  let t = [],
    n = [],
    r = [],
    i = new Set(),
    a = !1;
  for (let o of e)
    if (A(o))
      O(o) ? r.push(o) : o.node.kind === `directory` ? n.push(o) : t.push(o);
    else {
      let e = re(o),
        t = e === `native` || e === `native_shared` ? null : j(e);
      t == null ? (a = !0) : i.add(t);
    }
  return {
    files: t,
    folders: n,
    favorites: r,
    retainedProviders: i,
    hasOtherRetainedItems: a,
  };
}
function Y() {
  return (Y = e(() => {
    (E(), P(), D());
  }))();
}
function X(e) {
  let t = (0, Se.c)(10),
    { accountId: n, userId: r, entry: i, onCloseAutoFocus: a, onClose: o } = e,
    s;
  t[0] !== n || t[1] !== r
    ? ((s = { accountId: n, userId: r }), (t[0] = n), (t[1] = r), (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] !== i || t[4] !== o || t[5] !== a
    ? ((c = (0, $.jsx)(pe, { entry: i, onCloseAutoFocus: a, onClose: o })),
      (t[3] = i),
      (t[4] = o),
      (t[5] = a),
      (t[6] = c))
    : (c = t[6]);
  let l;
  return (
    t[7] !== s || t[8] !== c
      ? ((l = (0, $.jsx)(g, { scope: ae, value: s, children: c })),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function pe(e) {
  let t = (0, Se.c)(76),
    { entry: o, onCloseAutoFocus: s, onClose: d } = e,
    f = ee(ae),
    [h, g] = (0, Q.useState)(!0),
    _;
  t[0] === d
    ? (_ = t[1])
    : ((_ = () => {
        (g(!1), d());
      }),
      (t[0] = d),
      (t[1] = _));
  let y = _,
    b;
  t[2] !== o.node.kind || t[3] !== o.node.name
    ? ((b = o.node.kind === `file` ? x(o.node.name) : null),
      (t[2] = o.node.kind),
      (t[3] = o.node.name),
      (t[4] = b))
    : (b = t[4]);
  let S = b,
    C;
  t[5] !== o.node.name || t[6] !== S
    ? ((C = S == null ? `` : o.node.name.slice(o.node.name.lastIndexOf(`.`))),
      (t[5] = o.node.name),
      (t[6] = S),
      (t[7] = C))
    : (C = t[7]);
  let w = C,
    te;
  t[8] !== o.node.name || t[9] !== w.length
    ? ((te = () => o.node.name.slice(0, o.node.name.length - w.length)),
      (t[8] = o.node.name),
      (t[9] = w.length),
      (t[10] = te))
    : (te = t[10]);
  let [T, ne] = (0, Q.useState)(te),
    E = c(),
    re = (0, Q.useId)(),
    D = (0, Q.useId)(),
    O;
  t[11] === T ? (O = t[12]) : ((O = T.trim()), (t[11] = T), (t[12] = O));
  let k = O,
    A = `${k}${w}`,
    j;
  t[13] !== o.node.kind || t[14] !== E || t[15] !== T
    ? ((j = o.node.kind === `directory` ? se(E, T) : void 0),
      (t[13] = o.node.kind),
      (t[14] = E),
      (t[15] = T),
      (t[16] = j))
    : (j = t[16]);
  let M = j;
  if (o.node.kind === `file` && k && x(A) !== S) {
    let e;
    (t[17] === E
      ? (e = t[18])
      : ((e = E.formatMessage({
          id: `libraryNext.rename.extensionChange`,
          defaultMessage: `File extensions cannot be changed`,
          description: `Inline error in the Library rename dialog when a new file name would change its extension, including adding one to a file that has none. Extensions determine how files are previewed.`,
        })),
        (t[17] = E),
        (t[18] = e)),
      (M = e));
  }
  let ie = !k || A === o.node.name || M != null,
    N = m(V, o.node.id),
    P;
  t[19] === s
    ? (P = t[20])
    : ((P = { "aria-describedby": void 0, onCloseAutoFocus: s }),
      (t[19] = s),
      (t[20] = P));
  let F;
  t[21] !== y || t[22] !== N
    ? ((F = (e) => {
        !e && !N && y();
      }),
      (t[21] = y),
      (t[22] = N),
      (t[23] = F))
    : (F = t[23]);
  let I;
  t[24] !== y ||
  t[25] !== o ||
  t[26] !== A ||
  t[27] !== N ||
  t[28] !== ie ||
  t[29] !== f
    ? ((I = (e) => {
        (e.preventDefault(),
          !(N || ie) &&
            ce(f, o, { type: `rename`, name: A }).then((e) => {
              e && y();
            }));
      }),
      (t[24] = y),
      (t[25] = o),
      (t[26] = A),
      (t[27] = N),
      (t[28] = ie),
      (t[29] = f),
      (t[30] = I))
    : (I = t[30]);
  let oe;
  t[31] === o.node.kind
    ? (oe = t[32])
    : ((oe = (0, $.jsx)(r, {
        children: (0, $.jsx)(n, {
          title: (0, $.jsx)(v, {
            children: (0, $.jsx)(a, {
              id: `libraryNext.rename.itemTitle`,
              defaultMessage: `{kind, select, directory {Rename folder} other {Rename file}}`,
              description: `Title of the Library rename dialog. kind identifies whether the user is renaming a directory or a file.`,
              values: { kind: o.node.kind },
            }),
          }),
        }),
      })),
      (t[31] = o.node.kind),
      (t[32] = oe));
  let R;
  t[33] === o.node.kind
    ? (R = t[34])
    : ((R = (0, $.jsx)(a, {
        id: `libraryNext.rename.itemName`,
        defaultMessage: `{kind, select, directory {Folder name} other {File name}}`,
        description: `Label for the Library rename input. kind identifies a directory or file; only the file name is editable and its extension is preserved.`,
        values: { kind: o.node.kind },
      })),
      (t[33] = o.node.kind),
      (t[34] = R));
  let z = M != null,
    le = (M != null && re) || (w && D) || void 0,
    B;
  t[35] !== w || t[36] !== D
    ? ((B = w
        ? (0, $.jsx)(`span`, {
            id: D,
            className: `text-secondary select-none`,
            "aria-hidden": `true`,
            children: w,
          })
        : void 0),
      (t[35] = w),
      (t[36] = D),
      (t[37] = B))
    : (B = t[37]);
  let ue;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (e) => ne(e.target.value)), (t[38] = ue))
    : (ue = t[38]);
  let H;
  t[39] !== T || t[40] !== z || t[41] !== le || t[42] !== B
    ? ((H = (0, $.jsx)(L, {
        autoFocus: !0,
        name: `name`,
        autoComplete: `off`,
        "aria-invalid": z,
        "aria-describedby": le,
        trailingInlineControl: B,
        value: T,
        onChange: ue,
        required: !0,
      })),
      (t[39] = T),
      (t[40] = z),
      (t[41] = le),
      (t[42] = B),
      (t[43] = H))
    : (H = t[43]);
  let U;
  t[44] !== R || t[45] !== H
    ? ((U = (0, $.jsxs)(`label`, {
        className: `flex flex-col gap-2`,
        children: [R, H],
      })),
      (t[44] = R),
      (t[45] = H),
      (t[46] = U))
    : (U = t[46]);
  let W;
  t[47] !== re || t[48] !== M
    ? ((W =
        M == null
          ? null
          : (0, $.jsx)(`p`, {
              id: re,
              role: `alert`,
              className: `text-danger`,
              children: M,
            })),
      (t[47] = re),
      (t[48] = M),
      (t[49] = W))
    : (W = t[49]);
  let G;
  t[50] !== U || t[51] !== W
    ? ((G = (0, $.jsxs)(r, { children: [U, W] })),
      (t[50] = U),
      (t[51] = W),
      (t[52] = G))
    : (G = t[52]);
  let de;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, $.jsx)(a, {
        id: `libraryNext.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Dismiss a Library action dialog without making changes`,
      })),
      (t[53] = de))
    : (de = t[53]);
  let K;
  t[54] !== y || t[55] !== N
    ? ((K = (0, $.jsx)(i, {
        color: `secondary`,
        disabled: N,
        onClick: y,
        children: de,
      })),
      (t[54] = y),
      (t[55] = N),
      (t[56] = K))
    : (K = t[56]);
  let q;
  t[57] === N
    ? (q = t[58])
    : ((q = (0, $.jsx)(a, {
        id: `libraryNext.rename.submitStatus`,
        defaultMessage: `{pending, select, true {Renaming…} other {Rename}}`,
        description: `Primary button in the Library rename dialog. pending is true while the rename request is in progress.`,
        values: { pending: N },
      })),
      (t[57] = N),
      (t[58] = q));
  let J;
  t[59] !== N || t[60] !== ie || t[61] !== q
    ? ((J = (0, $.jsx)(i, {
        type: `submit`,
        color: `primary`,
        loading: N,
        disabled: ie,
        children: q,
      })),
      (t[59] = N),
      (t[60] = ie),
      (t[61] = q),
      (t[62] = J))
    : (J = t[62]);
  let fe;
  t[63] !== K || t[64] !== J
    ? ((fe = (0, $.jsx)(r, { children: (0, $.jsxs)(u, { children: [K, J] }) })),
      (t[63] = K),
      (t[64] = J),
      (t[65] = fe))
    : (fe = t[65]);
  let Y;
  t[66] !== oe || t[67] !== G || t[68] !== fe || t[69] !== I
    ? ((Y = (0, $.jsxs)(l, { as: `form`, onSubmit: I, children: [oe, G, fe] })),
      (t[66] = oe),
      (t[67] = G),
      (t[68] = fe),
      (t[69] = I),
      (t[70] = Y))
    : (Y = t[70]);
  let X;
  return (
    t[71] !== h || t[72] !== Y || t[73] !== P || t[74] !== F
      ? ((X = (0, $.jsx)(p, {
          open: h,
          showDialogClose: !1,
          contentProps: P,
          onOpenChange: F,
          children: Y,
        })),
        (t[71] = h),
        (t[72] = Y),
        (t[73] = P),
        (t[74] = F),
        (t[75] = X))
      : (X = t[75]),
    X
  );
}
function me(e) {
  let t = (0, Se.c)(18),
    {
      accountId: n,
      userId: r,
      analyticsContext: i,
      viewMode: a,
      libraryOrigin: o,
      entries: s,
      pages: c,
      hasRetainedPages: l,
      bulk: u,
      action: d,
      onCompleted: f,
      onOptimisticallyRemoved: p,
      onClose: m,
    } = e,
    h = o === void 0 ? T : o,
    _ = l !== void 0 && l,
    v = u !== void 0 && u,
    y = d === void 0 ? `delete` : d,
    b;
  t[0] !== n || t[1] !== r
    ? ((b = { accountId: n, userId: r }), (t[0] = n), (t[1] = r), (t[2] = b))
    : (b = t[2]);
  let x;
  t[3] !== y ||
  t[4] !== i ||
  t[5] !== v ||
  t[6] !== s ||
  t[7] !== _ ||
  t[8] !== h ||
  t[9] !== m ||
  t[10] !== f ||
  t[11] !== p ||
  t[12] !== c ||
  t[13] !== a
    ? ((x = (0, $.jsx)(Z, {
        onClose: m,
        analyticsContext: i,
        viewMode: a,
        libraryOrigin: h,
        entries: s,
        pages: c,
        hasRetainedPages: _,
        bulk: v,
        action: y,
        onCompleted: f,
        onOptimisticallyRemoved: p,
      })),
      (t[3] = y),
      (t[4] = i),
      (t[5] = v),
      (t[6] = s),
      (t[7] = _),
      (t[8] = h),
      (t[9] = m),
      (t[10] = f),
      (t[11] = p),
      (t[12] = c),
      (t[13] = a),
      (t[14] = x))
    : (x = t[14]);
  let S;
  return (
    t[15] !== b || t[16] !== x
      ? ((S = (0, $.jsx)(g, { scope: ae, value: b, children: x })),
        (t[15] = b),
        (t[16] = x),
        (t[17] = S))
      : (S = t[17]),
    S
  );
}
function Z(e) {
  let n = (0, Se.c)(93),
    {
      onClose: r,
      analyticsContext: i,
      viewMode: o,
      libraryOrigin: s,
      entries: c,
      pages: u,
      hasRetainedPages: d,
      bulk: f,
      action: m,
      onCompleted: h,
      onOptimisticallyRemoved: g,
    } = e,
    _ = d !== void 0 && d,
    v = ee(ae),
    [y, b] = (0, Q.useState)(!0),
    x;
  n[0] === r
    ? (x = n[1])
    : ((x = () => {
        (b(!1), r());
      }),
      (n[0] = r),
      (n[1] = x));
  let C = x,
    [w, te] = (0, Q.useState)(c),
    T;
  n[2] === u ? (T = n[3]) : ((T = u ?? []), (n[2] = u), (n[3] = T));
  let [E, re] = (0, Q.useState)(T),
    D = oe(),
    O = E.length > 0,
    k = m === `restore`,
    j = m === `deleteForever`,
    [M, N] = (0, Q.useState)(!1),
    P,
    F,
    I;
  n[4] !== m || n[5] !== w
    ? ((F = fe(w)),
      (P = m === `delete` ? w.filter(A) : w),
      (I = m === `delete` ? [...F.files, ...F.folders] : w),
      (n[4] = m),
      (n[5] = w),
      (n[6] = P),
      (n[7] = F),
      (n[8] = I))
    : ((P = n[6]), (F = n[7]), (I = n[8]));
  let L = I,
    se = F.folders.length > 0,
    z = !f && se && w.length === 1,
    ce = m === `delete` && F.favorites.length > 0,
    B = L.length > 0,
    V;
  if (O || _) {
    let e;
    (n[9] !== _ || n[10] !== E.length || n[11] !== F
      ? ((e = (0, $.jsx)(de, {
          selection: F,
          pageCount: E.length,
          hasRetainedPages: _,
        })),
        (n[9] = _),
        (n[10] = E.length),
        (n[11] = F),
        (n[12] = e))
      : (e = n[12]),
      (V = e));
  } else if (k) {
    if (w.length === 1) {
      let e;
      (n[13] !== D || n[14] !== w[0].node.name
        ? ((e = D
            ? (0, $.jsx)(a, {
                id: `libraryNext.restore.fileDescription.space`,
                defaultMessage: `"{name}" will be restored to your Space`,
                description: `Confirmation before restoring one file from Space Trash. name is the full file name. Space is the product destination. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                values: { name: w[0].node.name },
              })
            : (0, $.jsx)(a, {
                id: `libraryNext.restore.fileDescription`,
                defaultMessage: `"{name}" will be restored to your Library`,
                description: `Confirmation before restoring one file from Library Trash. name is the full file name.`,
                values: { name: w[0].node.name },
              })),
          (n[13] = D),
          (n[14] = w[0].node.name),
          (n[15] = e))
        : (e = n[15]),
        (V = e));
    } else {
      let e;
      (n[16] !== D || n[17] !== w.length
        ? ((e = D
            ? (0, $.jsx)(a, {
                id: `libraryNext.restore.filesDescription.space`,
                defaultMessage: `These {count} selected files will be restored to your Space`,
                description: `Confirmation before restoring multiple files from Space Trash. count is the number of selected files, always greater than one. Space is the product destination. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                values: { count: w.length },
              })
            : (0, $.jsx)(a, {
                id: `libraryNext.restore.filesDescription`,
                defaultMessage: `These {count} selected files will be restored to your Library`,
                description: `Confirmation before restoring multiple files from Library Trash. count is the number of selected files, always greater than one.`,
                values: { count: w.length },
              })),
          (n[16] = D),
          (n[17] = w.length),
          (n[18] = e))
        : (e = n[18]),
        (V = e));
    }
    let e;
    (n[19] === V
      ? (e = n[20])
      : ((e = (0, $.jsx)(`p`, { children: V })), (n[19] = V), (n[20] = e)),
      (V = e));
  } else if (j) {
    let e;
    (n[21] !== w[0] || n[22] !== w.length
      ? ((e = (0, $.jsx)(`p`, {
          children:
            w.length === 1
              ? (0, $.jsx)(a, {
                  id: `libraryNext.delete.foreverFileDescription`,
                  defaultMessage: `"{name}" will be deleted forever. This can't be undone.`,
                  description: `Irreversible deletion confirmation for one Library Trash file. name is the full file name.`,
                  values: { name: w[0].node.name },
                })
              : (0, $.jsx)(a, {
                  id: `libraryNext.delete.foreverFilesDescription`,
                  defaultMessage: `These {count} selected files will be deleted forever. This can't be undone.`,
                  description: `Irreversible deletion confirmation for multiple Library Trash files. count is the selected file count, always greater than one.`,
                  values: { count: w.length },
                }),
        })),
        (n[21] = w[0]),
        (n[22] = w.length),
        (n[23] = e))
      : (e = n[23]),
      (V = e));
  } else if (z) {
    let e;
    (n[24] === w[0].node.name
      ? (e = n[25])
      : ((e = (0, $.jsx)(`p`, {
          children: (0, $.jsx)(a, {
            id: `libraryNext.delete.folderDescription`,
            defaultMessage: `"{name}" will be permanently deleted with all files and subfolders.`,
            description: `Body of the Library folder delete confirmation. name is the folder's full name; deleting it removes all nested contents permanently.`,
            values: { name: w[0].node.name },
          }),
        })),
        (n[24] = w[0].node.name),
        (n[25] = e)),
      (V = e));
  } else if (f || w.length > 1 || ce) {
    let e;
    (n[26] === F
      ? (e = n[27])
      : ((e = (0, $.jsx)(de, { selection: F })), (n[26] = F), (n[27] = e)),
      (V = e));
  } else {
    let e;
    (n[28] === w[0].node.name
      ? (e = n[29])
      : ((e = (0, $.jsx)(`p`, {
          children: (0, $.jsx)(a, {
            id: `libraryNext.delete.fileDescription`,
            defaultMessage: `"<bold>{fileName}</bold>" will be moved to Trash and permanently deleted after 30 days.`,
            description: `Body before deleting one Library file. fileName is its full name, rendered in bold; the file is soft-deleted for 30 days.`,
            values: { fileName: w[0].node.name, bold: be },
          }),
        })),
        (n[28] = w[0].node.name),
        (n[29] = e)),
      (V = e));
  }
  let U;
  if (O) {
    let e;
    (n[30] !== w.length || n[31] !== E.length
      ? ((e =
          w.length === 0
            ? (0, $.jsx)(a, {
                id: `libraryNext.delete.countedPagesTitle`,
                defaultMessage: `{count, plural, one {Delete # page?} other {Delete # pages?}}`,
                description: `Confirmation title for deleting selected Pages; count excludes nested Pages that were not explicitly selected`,
                values: { count: E.length },
              })
            : (0, $.jsx)(a, {
                id: `libraryNext.delete.selectedItemsTitle`,
                defaultMessage: `Delete selected items?`,
                description: `Confirmation title for deleting a selection containing Pages and possibly Library files or folders`,
              })),
        (n[30] = w.length),
        (n[31] = E.length),
        (n[32] = e))
      : (e = n[32]),
      (U = e));
  } else if (k) {
    let e;
    (n[33] === w.length
      ? (e = n[34])
      : ((e = (0, $.jsx)(a, {
          id: `libraryNext.restore.title`,
          defaultMessage: `{count, plural, one {Restore file} other {Restore selected files}}`,
          description: `Confirmation title before restoring Library Trash files. count is the selected file count.`,
          values: { count: w.length },
        })),
        (n[33] = w.length),
        (n[34] = e)),
      (U = e));
  } else if (j) {
    let e;
    (n[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(a, {
          id: `libraryNext.delete.foreverTitle`,
          defaultMessage: `Delete forever`,
          description: `Title of the irreversible deletion confirmation for Library Trash files`,
        })),
        (n[35] = e))
      : (e = n[35]),
      (U = e));
  } else if (ce) {
    let e;
    (n[36] !== B || n[37] !== F.favorites
      ? ((e = B
          ? (0, $.jsx)(a, {
              id: `libraryNext.delete.mixedTitle`,
              defaultMessage: `Delete files and remove favorites?`,
              description: `Library confirmation title when deleting native files or folders and removing saved entities or responses from Favorites and Library`,
            })
          : (0, $.jsx)(a, {
              id: `libraryNext.delete.favoritesTitle`,
              defaultMessage: `{count, plural, one {Remove # favorite?} other {Remove # favorites?}}`,
              description: `Library favorites-only removal title. count excludes connected and read-only items that remain in Library.`,
              values: { count: F.favorites.length },
            })),
        (n[36] = B),
        (n[37] = F.favorites),
        (n[38] = e))
      : (e = n[38]),
      (U = e));
  } else if (se) {
    let e;
    (n[39] === w.length
      ? (e = n[40])
      : ((e = (0, $.jsx)(a, {
          id: `libraryNext.delete.folderTitle`,
          defaultMessage: `{count, plural, one {Delete folder} other {Delete selected items}}`,
          description: `Library delete confirmation title when the selection contains folders. count is the total selected item count.`,
          values: { count: w.length },
        })),
        (n[39] = w.length),
        (n[40] = e)),
      (U = e));
  } else if (f) {
    let e;
    (n[41] === F.files.length
      ? (e = n[42])
      : ((e = (0, $.jsx)(a, {
          id: `libraryNext.delete.countedFilesTitle`,
          defaultMessage: `{count, plural, one {Delete # file?} other {Delete # files?}}`,
          description: `Library bulk delete title. count includes only native files that will be deleted, excluding retained files and removed favorites.`,
          values: { count: F.files.length },
        })),
        (n[41] = F.files.length),
        (n[42] = e)),
      (U = e));
  } else {
    let e;
    (n[43] === w.length
      ? (e = n[44])
      : ((e = (0, $.jsx)(a, {
          id: `libraryNext.delete.filesTitle`,
          defaultMessage: `{count, plural, one {Delete file?} other {Delete files?}}`,
          description: `Confirmation title before deleting Library files. count is the selected file count.`,
          values: { count: w.length },
        })),
        (n[43] = w.length),
        (n[44] = e)),
      (U = e));
  }
  let W;
  if (k || j) {
    let e;
    (n[45] === m
      ? (e = n[46])
      : ((e = (0, $.jsx)(a, {
          id: `libraryNext.trash.confirmAction`,
          defaultMessage: `{action, select, restore {Restore} other {Delete forever}}`,
          description: `Confirmation button for a Library Trash action. action is restore for a reversible restoration or deleteForever for irreversible deletion.`,
          values: { action: m },
        })),
        (n[45] = m),
        (n[46] = e)),
      (W = e));
  } else if (ce) {
    let e;
    (n[47] === B
      ? (e = n[48])
      : ((e = (0, $.jsx)(a, {
          id: `libraryNext.delete.confirmFavorites`,
          defaultMessage: `{hasFiles, select, true {Delete and remove} other {Remove}}`,
          description: `Library confirmation button. hasFiles is true when native files or folders are deleted in addition to removing saved favorites. Otherwise only favorites are removed.`,
          values: { hasFiles: B },
        })),
        (n[47] = B),
        (n[48] = e)),
      (W = e));
  } else {
    let e;
    (n[49] === z
      ? (e = n[50])
      : ((e = (0, $.jsx)(a, {
          id: `libraryNext.delete.confirmItems`,
          defaultMessage: `{singleFolder, select, true {Delete folder} other {Delete}}`,
          description: `Destructive button in the Library delete confirmation. singleFolder is true only when deleting one folder.`,
          values: { singleFolder: z },
        })),
        (n[49] = z),
        (n[50] = e)),
      (W = e));
  }
  let K;
  n[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = { "aria-describedby": void 0 }), (n[51] = K))
    : (K = n[51]);
  let q;
  n[52] !== C || n[53] !== M
    ? ((q = (e) => {
        !e && !M && C();
      }),
      (n[52] = C),
      (n[53] = M),
      (n[54] = q))
    : (q = n[54]);
  let J;
  n[55] !== m ||
  n[56] !== P ||
  n[57] !== i ||
  n[58] !== C ||
  n[59] !== B ||
  n[60] !== O ||
  n[61] !== s ||
  n[62] !== L ||
  n[63] !== h ||
  n[64] !== g ||
  n[65] !== M ||
  n[66] !== j ||
  n[67] !== w ||
  n[68] !== E ||
  n[69] !== k ||
  n[70] !== v ||
  n[71] !== o
    ? ((J = (e) => {
        if ((e.preventDefault(), M || (P.length === 0 && !O))) return;
        if ((N(!0), j)) H(v, w);
        else if (m === `delete` && B) {
          let e = { artifactIds: L.flatMap(ye), directoryIds: L.flatMap(ve) };
          t(v, ie, {
            ...(JSON.stringify(e).length <= 2e3 ? e : {}),
            itemCount: S(L.length),
            libraryOrigin: s,
          });
        }
        !k &&
          B &&
          R(
            v,
            L,
            i,
            ne.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE,
            j,
            s,
          );
        let n = !k && !j ? P.filter((e) => ue(v, e)) : [],
          r = (n.length > 0 || O) && n.length === P.length,
          a = Promise.all([
            le(
              v,
              P,
              k
                ? { type: `restore` }
                : { type: `delete`, permanently: j, viewMode: o },
            ),
            m === `delete` && O ? G(v, E) : Promise.resolve([]),
          ]);
        ((n.length > 0 || O) && g?.([...n.map(_e), ...E.map(ge)]),
          r && (O ? setTimeout(C, 400) : C()),
          a.then((e) => {
            let [t, n] = e;
            h?.([...t, ...n]);
            let a = E.filter((e) => !n.includes(e.page_id));
            re(a);
            let o = P.filter((e) => {
              let { node: n } = e;
              return !t.includes(n.id);
            });
            if (!k && B) {
              let e = o.filter(he),
                t =
                  ne.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_PARTIAL;
              (e.length === 0
                ? (t =
                    ne.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_SUCCEEDED)
                : e.length === L.length &&
                  (t =
                    ne.CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DELETE_FAILED),
                R(v, L, i, t, j, s));
            }
            r ||
              (N(!1),
              o.length === 0 && a.length === 0
                ? C()
                : te(
                    w.filter((e) => {
                      let { node: n } = e;
                      return !t.includes(n.id);
                    }),
                  ));
          }));
      }),
      (n[55] = m),
      (n[56] = P),
      (n[57] = i),
      (n[58] = C),
      (n[59] = B),
      (n[60] = O),
      (n[61] = s),
      (n[62] = L),
      (n[63] = h),
      (n[64] = g),
      (n[65] = M),
      (n[66] = j),
      (n[67] = w),
      (n[68] = E),
      (n[69] = k),
      (n[70] = v),
      (n[71] = o),
      (n[72] = J))
    : (J = n[72]);
  let Y;
  n[73] === z
    ? (Y = n[74])
    : ((Y = z
        ? (0, $.jsx)(`p`, {
            children: (0, $.jsx)(a, {
              id: `libraryNext.delete.irreversible`,
              defaultMessage: `This can't be undone.`,
              description: `Warning below the Library folder delete confirmation`,
            }),
          })
        : null),
      (n[73] = z),
      (n[74] = Y));
  let X;
  n[75] !== V || n[76] !== Y
    ? ((X = (0, $.jsxs)($.Fragment, { children: [V, Y] })),
      (n[75] = V),
      (n[76] = Y),
      (n[77] = X))
    : (X = n[77]);
  let pe = P.length === 0 && !O,
    me;
  n[78] !== C ||
  n[79] !== W ||
  n[80] !== M ||
  n[81] !== k ||
  n[82] !== pe ||
  n[83] !== X ||
  n[84] !== U
    ? ((me = (0, $.jsx)(xe, {
        title: U,
        description: X,
        pending: M,
        confirmDisabled: pe,
        restore: k,
        confirmLabel: W,
        onClose: C,
      })),
      (n[78] = C),
      (n[79] = W),
      (n[80] = M),
      (n[81] = k),
      (n[82] = pe),
      (n[83] = X),
      (n[84] = U),
      (n[85] = me))
    : (me = n[85]);
  let Z;
  n[86] !== me || n[87] !== J
    ? ((Z = (0, $.jsx)(l, { as: `form`, onSubmit: J, children: me })),
      (n[86] = me),
      (n[87] = J),
      (n[88] = Z))
    : (Z = n[88]);
  let Ce;
  return (
    n[89] !== y || n[90] !== Z || n[91] !== q
      ? ((Ce = (0, $.jsx)(p, {
          open: y,
          showDialogClose: !1,
          contentProps: K,
          onOpenChange: q,
          children: Z,
        })),
        (n[89] = y),
        (n[90] = Z),
        (n[91] = q),
        (n[92] = Ce))
      : (Ce = n[92]),
    Ce
  );
}
function he(e) {
  return !O(e);
}
function ge(e) {
  return e.page_id;
}
function _e(e) {
  let { node: t } = e;
  return t.id;
}
function ve(e) {
  let { node: t } = e;
  return t.kind === `directory` ? [t.id] : [];
}
function ye(e) {
  let { node: t } = e;
  return t.kind === `file` && t.file_id != null ? [t.file_id] : [];
}
function be(e) {
  return (0, $.jsx)(`strong`, { children: e });
}
function xe(e) {
  let t = (0, Se.c)(20),
    {
      title: o,
      description: s,
      pending: c,
      confirmDisabled: l,
      restore: d,
      confirmLabel: f,
      onClose: p,
    } = e,
    m = l !== void 0 && l,
    h;
  t[0] === o
    ? (h = t[1])
    : ((h = (0, $.jsx)(r, {
        children: (0, $.jsx)(n, { title: (0, $.jsx)(v, { children: o }) }),
      })),
      (t[0] = o),
      (t[1] = h));
  let g;
  t[2] === s
    ? (g = t[3])
    : ((g = (0, $.jsx)(r, { children: s })), (t[2] = s), (t[3] = g));
  let _;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, $.jsx)(a, {
        id: `libraryNext.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Dismiss a Library action dialog without making changes`,
      })),
      (t[4] = _))
    : (_ = t[4]);
  let y;
  t[5] !== p || t[6] !== c
    ? ((y = (0, $.jsx)(i, {
        color: `secondary`,
        disabled: c,
        onClick: p,
        children: _,
      })),
      (t[5] = p),
      (t[6] = c),
      (t[7] = y))
    : (y = t[7]);
  let b = d ? `primary` : `dangerSolid`,
    x;
  t[8] !== m || t[9] !== f || t[10] !== c || t[11] !== b
    ? ((x = (0, $.jsx)(i, {
        type: `submit`,
        color: b,
        loading: c,
        disabled: m,
        children: f,
      })),
      (t[8] = m),
      (t[9] = f),
      (t[10] = c),
      (t[11] = b),
      (t[12] = x))
    : (x = t[12]);
  let S;
  t[13] !== y || t[14] !== x
    ? ((S = (0, $.jsx)(r, { children: (0, $.jsxs)(u, { children: [y, x] }) })),
      (t[13] = y),
      (t[14] = x),
      (t[15] = S))
    : (S = t[15]);
  let ee;
  return (
    t[16] !== h || t[17] !== g || t[18] !== S
      ? ((ee = (0, $.jsxs)($.Fragment, { children: [h, g, S] })),
        (t[16] = h),
        (t[17] = g),
        (t[18] = S),
        (t[19] = ee))
      : (ee = t[19]),
    ee
  );
}
var Se, Q, $;
function Ce() {
  return (Ce = e(() => {
    ((Se = w()),
      N(),
      C(),
      b(),
      (Q = _()),
      o(),
      s(),
      te(),
      d(),
      M(),
      h(),
      I(),
      W(),
      f(),
      k(),
      F(),
      z(),
      J(),
      Y(),
      B(),
      D(),
      U(),
      ($ = y()));
  }))();
}
Ce();
export {
  me as ConfirmLibraryItemsDialog,
  xe as LibraryItemConfirmationContent,
  X as RenameLibraryItemDialog,
};
//# sourceMappingURL=library-item-dialogs-1315219e5e7a.js.map
