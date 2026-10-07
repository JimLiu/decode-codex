import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  FE as n,
  IE as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  R5t as c,
  Rin as l,
  Sin as u,
  TE as d,
  Y5t as f,
  _T as p,
  b7 as m,
  dDt as h,
  dYt as g,
  eln as _,
  f7t as v,
  gT as y,
  h7 as b,
  iT as x,
  ikt as S,
  lkt as C,
  mkt as w,
  pDt as T,
  sfn as E,
  u8 as D,
  uYt as O,
  vtt as k,
  wE as A,
  y7t as j,
  z3 as M,
  zv as N,
} from "./app-shared-122c56612a72.js";
import { ah as P, ih as F } from "./app-initial-69cd8dbddec5.js";
import { n as I, t as L } from "./query-873cf1824f28.js";
import { t as R } from "./format-bytes-9f828acaa58f.js";
function z(e) {
  let t = (0, q.c)(52),
    { accountId: r, onClose: o, source: s, userId: u } = e,
    d = l(),
    f = j(S),
    p = j(C),
    m = r ?? f,
    _ = (u === void 0 ? p : u) ?? null,
    v;
  t[0] !== m || t[1] !== s || t[2] !== _
    ? ((v = L({ accountId: m, source: s, userId: _ })),
      (t[0] = m),
      (t[1] = s),
      (t[2] = _),
      (t[3] = v))
    : (v = t[3]);
  let { data: y, isError: b, isFetching: x, isPending: w, refetch: T } = g(v),
    E;
  t[4] === d
    ? (E = t[5])
    : ((E = d.formatMessage({
        id: `chatgptFilePreview.fileInfo.title`,
        defaultMessage: `File info`,
        description: `Short heading and accessible name for the panel that shows metadata for the current file.`,
      })),
      (t[4] = d),
      (t[5] = E));
  let D = E,
    O =
      y?.libraryFileId ??
      (s.identity.type === `library` ? s.identity.libraryFileId : null),
    k;
  t[6] === d
    ? (k = t[7])
    : ((k = d.formatMessage({
        id: `chatgptFilePreview.fileInfo.close`,
        defaultMessage: `Close file info`,
        description: `Accessible label for the button that closes the File info panel.`,
      })),
      (t[6] = d),
      (t[7] = k));
  let A;
  t[8] !== o || t[9] !== k || t[10] !== D
    ? ((A = (0, J.jsx)(N, { closeLabel: k, title: D, onClose: o })),
      (t[8] = o),
      (t[9] = k),
      (t[10] = D),
      (t[11] = A))
    : (A = t[11]);
  let P = y?.name ?? s.name,
    I;
  t[12] === P
    ? (I = t[13])
    : ((I = (0, J.jsx)(`p`, {
        className: `text-base text-default select-text`,
        children: P,
      })),
      (t[12] = P),
      (t[13] = I));
  let R;
  t[14] !== y || t[15] !== O || t[16] !== o || t[17] !== s
    ? ((R =
        O == null
          ? null
          : (0, J.jsx)(`p`, {
              className: `mt-1 truncate text-sm text-secondary`,
              children: (0, J.jsx)(F, {
                externalAccount: y?.externalAccount ?? s.externalAccount,
                libraryFileId: O,
                parentDirectoryId:
                  y == null ? s.parentDirectoryId : y.parentDirectoryId,
                variant: `text`,
                onNavigate: o,
              }),
            })),
      (t[14] = y),
      (t[15] = O),
      (t[16] = o),
      (t[17] = s),
      (t[18] = R))
    : (R = t[18]);
  let z;
  t[19] !== I || t[20] !== R
    ? ((z = (0, J.jsxs)(`div`, { className: `px-1 pb-5`, children: [I, R] })),
      (t[19] = I),
      (t[20] = R),
      (t[21] = z))
    : (z = t[21]);
  let V;
  t[22] === w
    ? (V = t[23])
    : ((V = w
        ? (0, J.jsxs)(`div`, {
            className: `flex h-20 items-center justify-center`,
            role: `status`,
            children: [
              (0, J.jsx)(n, {}),
              (0, J.jsx)(`span`, {
                className: `sr-only`,
                children: (0, J.jsx)(a, {
                  id: `chatgptFilePreview.fileInfo.loading`,
                  defaultMessage: `Loading file info…`,
                  description: `Screen-reader status announced while file metadata is loading.`,
                }),
              }),
            ],
          })
        : null),
      (t[22] = w),
      (t[23] = V));
  let H;
  t[24] !== b || t[25] !== x || t[26] !== T
    ? ((H = b
        ? (0, J.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3 py-2 text-sm text-tertiary`,
            children: [
              (0, J.jsx)(a, {
                id: `chatgptFilePreview.fileInfo.loadFailed`,
                defaultMessage: `Couldn’t load file info`,
                description: `Inline error shown when metadata for the current file could not be loaded.`,
              }),
              (0, J.jsx)(i, {
                color: `secondary`,
                loading: x,
                size: `compact`,
                onClick: () => void T(),
                children: (0, J.jsx)(a, {
                  id: `chatgptFilePreview.fileInfo.retry`,
                  defaultMessage: `Retry`,
                  description: `Button label for retrying a failed file metadata request.`,
                }),
              }),
            ],
          })
        : null),
      (t[24] = b),
      (t[25] = x),
      (t[26] = T),
      (t[27] = H))
    : (H = t[27]);
  let U;
  t[28] === y
    ? (U = t[29])
    : ((U = y == null ? null : (0, J.jsx)(B, { details: y })),
      (t[28] = y),
      (t[29] = U));
  let W;
  t[30] !== V || t[31] !== H || t[32] !== U
    ? ((W = (0, J.jsxs)(`div`, {
        className: `border-t border-subtle px-1 py-5`,
        children: [V, H, U],
      })),
      (t[30] = V),
      (t[31] = H),
      (t[32] = U),
      (t[33] = W))
    : (W = t[33]);
  let Y;
  t[34] !== y || t[35] !== o || t[36] !== s
    ? ((Y =
        y?.conversation == null
          ? null
          : (0, J.jsxs)(`section`, {
              className: `border-t border-subtle px-1 py-5`,
              children: [
                (0, J.jsx)(`h3`, {
                  className: `mb-3 text-sm text-secondary`,
                  children: (0, J.jsx)(a, {
                    id: `chatgptFilePreview.fileInfo.relatedChats`,
                    defaultMessage: `Related chats`,
                    description: `Section heading above chats associated with the current file.`,
                  }),
                }),
                (0, J.jsxs)(c, {
                  className: `-mx-2 flex min-w-0 cursor-interaction items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-default hover:bg-primary-ghost-hover focus-visible:outline-2 focus-visible:outline-ring`,
                  to: h(y.conversation.id, { gizmoId: s.gizmoId }),
                  onClick: o,
                  children: [
                    (0, J.jsx)(M, {}),
                    (0, J.jsx)(`span`, {
                      className: `truncate`,
                      children:
                        y.conversation.title?.trim() ||
                        (0, J.jsx)(a, {
                          id: `chatgptFilePreview.fileInfo.untitledChat`,
                          defaultMessage: `Untitled chat`,
                          description: `Fallback link label when a related chat has no title.`,
                        }),
                    }),
                  ],
                }),
              ],
            })),
      (t[34] = y),
      (t[35] = o),
      (t[36] = s),
      (t[37] = Y))
    : (Y = t[37]);
  let X;
  t[38] === y
    ? (X = t[39])
    : ((X =
        y?.access == null
          ? null
          : (0, J.jsxs)(`section`, {
              className: `border-t border-subtle px-1 pt-5`,
              children: [
                (0, J.jsx)(`h3`, {
                  className: `mb-3 text-sm text-secondary`,
                  children: (0, J.jsx)(a, {
                    id: `chatgptFilePreview.fileInfo.yourAccess`,
                    defaultMessage: `Your access`,
                    description: `Section heading above the current user's permission for this file.`,
                  }),
                }),
                (0, J.jsxs)(`div`, {
                  className: `flex items-center gap-2 text-sm text-default`,
                  children: [
                    (0, J.jsx)(G, { access: y.access }),
                    (0, J.jsx)(K, { access: y.access }),
                  ],
                }),
              ],
            })),
      (t[38] = y),
      (t[39] = X));
  let Z;
  t[40] === y ? (Z = t[41]) : ((Z = !1), (t[40] = y), (t[41] = Z));
  let Q;
  t[42] !== x ||
  t[43] !== W ||
  t[44] !== Y ||
  t[45] !== X ||
  t[46] !== Z ||
  t[47] !== z
    ? ((Q = (0, J.jsxs)(`div`, {
        "aria-busy": x,
        className: `min-h-0 flex-1 overflow-y-auto px-3 py-4`,
        children: [z, W, Y, X, Z],
      })),
      (t[42] = x),
      (t[43] = W),
      (t[44] = Y),
      (t[45] = X),
      (t[46] = Z),
      (t[47] = z),
      (t[48] = Q))
    : (Q = t[48]);
  let $;
  return (
    t[49] !== Q || t[50] !== A
      ? (($ = (0, J.jsxs)(J.Fragment, { children: [A, Q] })),
        (t[49] = Q),
        (t[50] = A),
        (t[51] = $))
      : ($ = t[51]),
    $
  );
}
function B(e) {
  let t = (0, q.c)(29),
    { details: n } = e,
    r = l(),
    i;
  t[0] === n.fileExtension
    ? (i = t[1])
    : ((i = n.fileExtension?.trim()), (t[0] = n.fileExtension), (t[1] = i));
  let o = i,
    s = o ? `file.${o}` : n.name,
    c = n.mimeType ?? void 0,
    u;
  t[2] !== n.sourceUrl || t[3] !== s || t[4] !== c
    ? ((u = p({ fileName: s, mimeType: c, sourceUrl: n.sourceUrl })),
      (t[2] = n.sourceUrl),
      (t[3] = s),
      (t[4] = c),
      (t[5] = u))
    : (u = t[5]);
  let d = u,
    f;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, J.jsx)(a, {
        id: `chatgptFilePreview.fileInfo.type`,
        defaultMessage: `Type`,
        description: `Field label beside the current file format.`,
      })),
      (t[6] = f))
    : (f = t[6]);
  let m = d.category,
    h;
  t[7] === s ? (h = t[8]) : ((h = y(s)), (t[7] = s), (t[8] = h));
  let g = h != null,
    _;
  t[9] !== g ||
  t[10] !== d.category ||
  t[11] !== d.iconKey ||
  t[12] !== d.key ||
  t[13] !== d.label
    ? ((_ = (0, J.jsx)(V, {
        label: f,
        children: (0, J.jsx)(W, {
          category: m,
          hasExtension: g,
          iconKey: d.iconKey,
          label: d.label,
          typeKey: d.key,
        }),
      })),
      (t[9] = g),
      (t[10] = d.category),
      (t[11] = d.iconKey),
      (t[12] = d.key),
      (t[13] = d.label),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  t[15] !== n.updatedAt || t[16] !== n.updatedBy
    ? ((v =
        n.updatedAt == null
          ? null
          : (0, J.jsx)(H, {
              author: n.updatedBy,
              label: (0, J.jsx)(a, {
                id: `chatgptFilePreview.fileInfo.updated`,
                defaultMessage: `Updated`,
                description: `Field label beside the date and author of the latest file update.`,
              }),
              value: n.updatedAt,
            })),
      (t[15] = n.updatedAt),
      (t[16] = n.updatedBy),
      (t[17] = v))
    : (v = t[17]);
  let b;
  t[18] !== n.createdAt || t[19] !== n.createdBy
    ? ((b =
        n.createdAt == null
          ? null
          : (0, J.jsx)(H, {
              author: n.createdBy,
              label: (0, J.jsx)(a, {
                id: `chatgptFilePreview.fileInfo.created`,
                defaultMessage: `Created`,
                description: `Field label beside the date and author when the file was created.`,
              }),
              value: n.createdAt,
            })),
      (t[18] = n.createdAt),
      (t[19] = n.createdBy),
      (t[20] = b))
    : (b = t[20]);
  let x;
  t[21] !== n.sizeBytes || t[22] !== r
    ? ((x =
        n.sizeBytes == null
          ? null
          : (0, J.jsx)(V, {
              label: (0, J.jsx)(a, {
                id: `chatgptFilePreview.fileInfo.size`,
                defaultMessage: `Size`,
                description: `Field label beside the current file's storage size.`,
              }),
              children: R(n.sizeBytes, r),
            })),
      (t[21] = n.sizeBytes),
      (t[22] = r),
      (t[23] = x))
    : (x = t[23]);
  let S;
  return (
    t[24] !== b || t[25] !== x || t[26] !== _ || t[27] !== v
      ? ((S = (0, J.jsxs)(`dl`, {
          className: `flex flex-col gap-3 text-sm`,
          children: [_, v, b, x],
        })),
        (t[24] = b),
        (t[25] = x),
        (t[26] = _),
        (t[27] = v),
        (t[28] = S))
      : (S = t[28]),
    S
  );
}
function V(e) {
  let t = (0, q.c)(7),
    { children: n, label: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, J.jsx)(`dt`, {
        className: `w-16 shrink-0 text-secondary`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = (0, J.jsx)(`dd`, {
        className: `min-w-0 flex-1 text-default`,
        children: n,
      })),
      (t[2] = n),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, J.jsxs)(`div`, {
          className: `flex items-start gap-3`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function H(e) {
  let t = (0, q.c)(11),
    { author: n, label: r, value: i } = e,
    o;
  t[0] === i
    ? (o = t[1])
    : ((o = (0, J.jsx)(u, {
        value: i,
        year: `numeric`,
        month: `long`,
        day: `numeric`,
        hour: `numeric`,
        minute: `2-digit`,
      })),
      (t[0] = i),
      (t[1] = o));
  let s;
  t[2] !== o || t[3] !== i
    ? ((s = (0, J.jsx)(`time`, { dateTime: i, children: o })),
      (t[2] = o),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === n
    ? (c = t[6])
    : ((c =
        n == null
          ? null
          : (0, J.jsx)(`span`, {
              className: `mt-0.5 block`,
              children: (0, J.jsx)(a, {
                id: `chatgptFilePreview.fileInfo.byAuthor`,
                defaultMessage: `by {author}`,
                description: `Attribution shown below a Created or Updated date.`,
                values: { author: (0, J.jsx)(U, { author: n }, `author`) },
              }),
            })),
      (t[5] = n),
      (t[6] = c));
  let l;
  return (
    t[7] !== r || t[8] !== s || t[9] !== c
      ? ((l = (0, J.jsxs)(V, { label: r, children: [s, c] })),
        (t[7] = r),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function U(e) {
  let t = (0, q.c)(3),
    { author: n } = e;
  switch (n.kind) {
    case `person`:
      return n.name;
    case `chatgpt`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(a, {
              id: `chatgptFilePreview.fileInfo.chatgpt`,
              defaultMessage: `ChatGPT`,
              description: `Product name used when ChatGPT created or updated the file.`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `collaborator`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(a, {
              id: `chatgptFilePreview.fileInfo.collaborator`,
              defaultMessage: `a collaborator`,
              description: `Generic author when another collaborator's name is unavailable.`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `you`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(a, {
              id: `chatgptFilePreview.fileInfo.you`,
              defaultMessage: `you`,
              description: `Author attribution when the signed-in user changed the file.`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function W(e) {
  let t = (0, q.c)(8),
    { category: n, hasExtension: r, iconKey: i, label: o, typeKey: s } = e;
  if (i === `ppt`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(a, {
            id: `chatgptFilePreview.fileInfo.type.powerPoint`,
            defaultMessage: `PowerPoint`,
            description: `File type value for a Microsoft PowerPoint presentation.`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (i === `document`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(a, {
            id: `chatgptFilePreview.fileInfo.type.wordDocument`,
            defaultMessage: `Word document`,
            description: `File type value for a Microsoft Word document.`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (i === `xls`) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(a, {
            id: `chatgptFilePreview.fileInfo.type.excelSpreadsheet`,
            defaultMessage: `Excel spreadsheet`,
            description: `File type value for a Microsoft Excel spreadsheet.`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (i === `google-docs`) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(a, {
            id: `chatgptFilePreview.fileInfo.type.googleDocs`,
            defaultMessage: `Google Docs`,
            description: `File type value for a Google document.`,
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (i === `google-sheets`) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(a, {
            id: `chatgptFilePreview.fileInfo.type.googleSheets`,
            defaultMessage: `Google Sheets`,
            description: `File type value for a Google spreadsheet.`,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (i === `google-slides`) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(a, {
            id: `chatgptFilePreview.fileInfo.type.googleSlides`,
            defaultMessage: `Google Slides`,
            description: `File type value for a Google presentation.`,
          })),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  if (!r) {
    let e = null;
    if (
      (n === `code` || n === `html`
        ? (e = `code`)
        : s === `file`
          ? (e = `file`)
          : s === `doc` && i === `text`
            ? (e = `text`)
            : s === `sheet`
              ? (e = `spreadsheet`)
              : s === `slides`
                ? (e = `presentation`)
                : s === `audio`
                  ? (e = `audio`)
                  : s === `video`
                    ? (e = `video`)
                    : s === `image` && (e = `image`),
      e != null)
    ) {
      let n;
      return (
        t[6] === e
          ? (n = t[7])
          : ((n = (0, J.jsx)(a, {
              id: `chatgptFilePreview.fileInfo.type.generic`,
              defaultMessage: `{category, select, file {File} text {Text} code {Code} audio {Audio} video {Video} image {Image} spreadsheet {Spreadsheet} presentation {Presentation} other {File}}`,
              description: `Generic file category shown when the file has no usable extension. The category value selects the translated category name.`,
              values: { category: e },
            })),
            (t[6] = e),
            (t[7] = n)),
        n
      );
    }
  }
  return o;
}
function G(e) {
  let t = (0, q.c)(3),
    { access: n } = e;
  if (n === `owner`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(m, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `editor`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(b, {})), (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, J.jsx)(D, {})), (t[2] = r))
      : (r = t[2]),
    r
  );
}
function K(e) {
  let t = (0, q.c)(3),
    { access: n } = e;
  if (n === `owner`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(a, {
            id: `chatgptFilePreview.fileInfo.owner`,
            defaultMessage: `Owner`,
            description: `Permission value for a user who owns the current file.`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `editor`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(a, {
            id: `chatgptFilePreview.fileInfo.editor`,
            defaultMessage: `Editor`,
            description: `Permission value for a user who can edit the current file.`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, J.jsx)(a, {
          id: `chatgptFilePreview.fileInfo.viewer`,
          defaultMessage: `Viewer`,
          description: `Permission value for a user who can view the current file.`,
        })),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = E()),
      x(),
      O(),
      v(),
      o(),
      f(),
      w(),
      T(),
      s(),
      k(),
      A(),
      r(),
      P(),
      t(),
      I(),
      (J = _()),
      d(async () => () => null));
  }))();
}
Y();
export { z as FileInfoPanel };
//# sourceMappingURL=panel-4418cc3c7356.js.map
