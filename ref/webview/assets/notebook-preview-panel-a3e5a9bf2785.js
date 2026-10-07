import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Bm as n,
  Cst as r,
  FLt as i,
  Fh as a,
  Gdn as o,
  Hcn as s,
  Hdn as c,
  ILt as l,
  Ldn as u,
  MS as d,
  NS as f,
  Nin as p,
  Oin as m,
  Ph as h,
  Rdn as g,
  Rin as _,
  Sdn as v,
  Sst as y,
  Ucn as b,
  Vm as x,
  Wdn as S,
  _E as C,
  cfn as w,
  cw as T,
  eln as ee,
  lw as te,
  mE as E,
  sfn as ne,
  udn as re,
} from "./app-shared-122c56612a72.js";
import {
  Ir as ie,
  Mqt as ae,
  Ra as oe,
  jqt as se,
  zr as D,
} from "./app-initial-69cd8dbddec5.js";
import { n as ce, t as le } from "./layout-ffcccb5cf8f3.js";
import { n as ue, r as de } from "./artifact-preview-header-b399389569c2.js";
import { n as fe, t as pe } from "./artifact-preview-status-4eea62ee280d.js";
var O, k;
function A() {
  return (A = e(() => {
    (w(),
      (O = ee()),
      (k = (e) =>
        (0, O.jsx)(`svg`, {
          width: 12,
          height: 12,
          viewBox: `0 0 12 12`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, O.jsx)(`path`, {
            d: `M3.75 3.63838L3.75 8.36129C3.75 8.85447 4.29447 9.15336 4.71055 8.88858L8.42137 6.52713C8.80732 6.28153 8.80732 5.71815 8.42137 5.47255L4.71055 3.11113C4.29447 2.84631 3.75 3.14518 3.75 3.63838Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function me(e) {
  let t = H.safeParse(e);
  if (!t.success)
    throw Error(`Notebook must be a JSON object with a cells array`);
  return { cells: t.data.cells.map(he), title: j(t.data.metadata, `title`) };
}
function he(e) {
  let t = ye(e.source),
    n = e.id ?? null,
    r = M(e.metadata, I);
  switch (e.cell_type) {
    case `code`:
      return {
        cellType: `code`,
        descriptionMarkdown: M(e.metadata, L),
        executionCount: e.execution_count ?? null,
        id: n,
        outputs: (e.outputs ?? []).flatMap((t, n) =>
          ge(t, n, be(e.metadata, n)),
        ),
        source: t,
        title: r,
      };
    case `markdown`:
      return { cellType: `markdown`, id: n, source: t, title: r };
    case `raw`:
      return { cellType: `raw`, id: n, source: t, title: r };
    default:
      return { cellType: `raw`, id: n, source: t, title: r };
  }
}
function ge(e, t, n) {
  switch (e.output_type) {
    case `stream`: {
      let t = P(e.text);
      return t == null
        ? []
        : [
            {
              name: j(e, `name`) ?? `stdout`,
              summaryMarkdown: n,
              text: t,
              type: `stream`,
            },
          ];
    }
    case `error`:
      return [
        {
          ename: j(e, `ename`) ?? `Error`,
          evalue: j(e, `evalue`) ?? ``,
          summaryMarkdown: n,
          traceback: P(e.traceback) ?? ``,
          type: `error`,
        },
      ];
    case `display_data`:
    case `execute_result`:
      return _e(e.data, t, n);
    default:
      return [];
  }
}
function _e(e, t, n) {
  let r = R.safeParse(e);
  if (!r.success) return [];
  let i = ve(r.data, t);
  if (i != null) return [i];
  let a = P(r.data[`text/html`]);
  if (a != null && a.trim().length > 0) return [{ html: a, type: `html` }];
  let o = P(r.data[`text/markdown`]);
  if (o != null && o.trim().length > 0)
    return [{ markdown: o, type: `markdown` }];
  let s = P(r.data[`text/plain`]);
  if (s != null) return [{ summaryMarkdown: n, text: s, type: `text` }];
  let c = r.data[`application/json`] ?? r.data[`application/vnd.vega.v5+json`];
  return c == null
    ? []
    : [{ summaryMarkdown: n, text: JSON.stringify(c, null, 2), type: `json` }];
}
function ve(e, t) {
  let n = P(e[`image/png`]);
  if (n != null)
    return {
      dataUrl: `data:image/png;base64,${n.replaceAll(/\s/g, ``)}`,
      outputNumber: t + 1,
      type: `image`,
    };
  let r = P(e[`image/jpeg`]);
  if (r != null)
    return {
      dataUrl: `data:image/jpeg;base64,${r.replaceAll(/\s/g, ``)}`,
      outputNumber: t + 1,
      type: `image`,
    };
  let i = P(e[`image/svg+xml`]);
  return i == null
    ? null
    : {
        dataUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`,
        outputNumber: t + 1,
        type: `image`,
      };
}
function ye(e) {
  return P(e) ?? ``;
}
function j(e, t) {
  let n = e?.[t];
  return typeof n == `string` ? n : null;
}
function M(e, t) {
  for (let n of N(e))
    for (let e of t) {
      let t = P(n[e]);
      if (t != null && t.trim().length > 0) return t;
    }
  return null;
}
function be(e, t) {
  for (let n of N(e)) {
    let e = n.outputSummaries;
    if (!Array.isArray(e)) continue;
    let r = R.safeParse(e[t]);
    if (!r.success) continue;
    let i = P(r.data.summaryMarkdown);
    if (i != null && i.trim().length > 0) return i;
  }
  return null;
}
function N(e) {
  return e == null
    ? []
    : [
        ...F.flatMap((t) => {
          let n = R.safeParse(e[t]);
          return n.success ? [n.data] : [];
        }),
        e,
      ];
}
function P(e) {
  return typeof e == `string`
    ? e
    : Array.isArray(e) && e.every((e) => typeof e == `string`)
      ? e.join(``)
      : null;
}
var F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (re(),
      (F = [`codex`, `codexNotebook`, `codex_notebook`, `codex-app`]),
      (I = [`title`, `cellTitle`, `cell_title`]),
      (L = [
        `codeDescriptionMarkdown`,
        `code_description_markdown`,
        `descriptionMarkdown`,
        `description_markdown`,
        `description`,
      ]),
      (R = t(c(), o())),
      (z = S([c(), v(c())]).optional()),
      (B = R),
      (V = g({
        cell_type: c(),
        execution_count: u().int().nullable().optional(),
        id: c().optional(),
        metadata: R.optional(),
        outputs: v(B).optional(),
        source: z,
      }).loose()),
      (H = g({ cells: v(V), metadata: R.optional() }).loose()));
  }))();
}
function xe(e) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${W}"><meta name="color-scheme" content="light dark"><base target="_blank"><style>html,body{margin:0;background:transparent;color:CanvasText;font:13px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}body{padding:12px;}img,svg,canvas,video{max-width:100%;height:auto;}table{border-collapse:collapse;}th,td{border:1px solid color-mix(in srgb, CanvasText 18%, transparent);padding:4px 6px;}</style></head><body>${e}</body></html>`;
}
var W;
function G() {
  return (G = e(() => {
    W = [
      `default-src 'none'`,
      `base-uri 'none'`,
      `connect-src 'none'`,
      `font-src data:`,
      `form-action 'none'`,
      `frame-src 'none'`,
      `img-src data: blob:`,
      `media-src data: blob:`,
      `object-src 'none'`,
      `script-src 'none'`,
      `style-src 'unsafe-inline'`,
    ].join(`; `);
  }))();
}
function Se(e) {
  let t = (0, Z.c)(33),
    {
      contentsBase64: n,
      header: r,
      headerRightContent: i,
      hostId: a,
      onDownload: o,
      onReady: s,
      path: c,
      renderHeader: l,
      renderLayout: u,
      title: d,
    } = e,
    f = _(),
    p;
  t[0] === n ? (p = t[1]) : ((p = Ae(n)), (t[0] = n), (t[1] = p));
  let m = p,
    h;
  t[2] !== m.document || t[3] !== m.status || t[4] !== d
    ? ((h = m.status === `ready` ? (m.document.title ?? Fe(d)) : Fe(d)),
      (t[2] = m.document),
      (t[3] = m.status),
      (t[4] = d),
      (t[5] = h))
    : (h = t[5]);
  let g = h,
    v;
  t[6] !== f || t[7] !== m.document || t[8] !== m.status
    ? ((v =
        m.status === `ready`
          ? f.formatMessage(
              {
                id: `notebookPreview.cellCount`,
                defaultMessage: `{cellCount, plural, one {# cell} other {# cells}}`,
                description: `Cell count shown in the notebook artifact preview header`,
              },
              { cellCount: m.document.cells.length },
            )
          : null),
      (t[6] = f),
      (t[7] = m.document),
      (t[8] = m.status),
      (t[9] = v))
    : (v = t[9]);
  let y = v,
    b = y == null ? `IPYNB` : `IPYNB · ${y}`,
    x = r;
  if (x === void 0) {
    let e;
    (t[10] !== g ||
    t[11] !== i ||
    t[12] !== a ||
    t[13] !== o ||
    t[14] !== c ||
    t[15] !== l ||
    t[16] !== b
      ? ((e =
          l == null
            ? (0, Q.jsx)(oe, {
                titleAccessory: b,
                centerContent: null,
                rightContent: (0, Q.jsxs)(`div`, {
                  className: `flex min-w-0 flex-wrap items-center justify-end gap-1 overflow-hidden`,
                  children: [
                    (0, Q.jsx)(ue, { hostId: a, onDownload: o, path: c }),
                    i,
                  ],
                }),
                title: g,
              })
            : l({
                annotationControl: null,
                commentsControl: null,
                editingControls: null,
                navigationControl: null,
                supplementalActions: null,
                zoomControl: null,
              })),
        (t[10] = g),
        (t[11] = i),
        (t[12] = a),
        (t[13] = o),
        (t[14] = c),
        (t[15] = l),
        (t[16] = b),
        (t[17] = e))
      : (e = t[17]),
      (x = e));
  }
  let S;
  t[18] !== s || t[19] !== m.status
    ? ((S = (e) => {
        e != null && m.status === `ready` && s?.();
      }),
      (t[18] = s),
      (t[19] = m.status),
      (t[20] = S))
    : (S = t[20]);
  let C;
  t[21] !== r || t[22] !== m.document || t[23] !== m.status || t[24] !== l
    ? ((C =
        m.status === `ready`
          ? (0, Q.jsx)(Ce, {
              document: m.document,
              insetForSharedHeader: r === void 0 && l != null,
            })
          : (0, Q.jsx)(`div`, {
              className: `flex min-h-0 flex-1 items-center justify-center`,
              children: fe(`error`),
            })),
      (t[21] = r),
      (t[22] = m.document),
      (t[23] = m.status),
      (t[24] = l),
      (t[25] = C))
    : (C = t[25]);
  let w;
  t[26] !== x || t[27] !== u || t[28] !== C
    ? ((w = (0, Q.jsx)(le, { renderLayout: u, header: x, content: C })),
      (t[26] = x),
      (t[27] = u),
      (t[28] = C),
      (t[29] = w))
    : (w = t[29]);
  let T;
  return (
    t[30] !== S || t[31] !== w
      ? ((T = (0, Q.jsx)(`section`, {
          ref: S,
          className: `flex h-full min-h-0 flex-col bg-surface-secondary`,
          children: w,
        })),
        (t[30] = S),
        (t[31] = w),
        (t[32] = T))
      : (T = t[32]),
    T
  );
}
function Ce(e) {
  let t = (0, Z.c)(12),
    { document: n, insetForSharedHeader: r } = e;
  if (n.cells.length === 0) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(se, {
            className: `min-h-0 flex-1`,
            title: (0, Q.jsx)(p, {
              id: `notebookPreview.empty`,
              defaultMessage: `This notebook does not contain any cells`,
              description: `Empty state shown for a notebook without cells`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let i = r ? `pt-20` : `pt-4 sm:pt-5`,
    a;
  t[1] === i
    ? (a = t[2])
    : ((a = s(
        `min-h-0 flex-1 overflow-auto bg-surface-secondary px-4 pb-4 sm:px-6 sm:pb-5`,
        i,
      )),
      (t[1] = i),
      (t[2] = a));
  let o;
  if (t[3] !== n.cells) {
    let e;
    (t[5] === n.cells.length
      ? (e = t[6])
      : ((e = (e, t) =>
          (0, Q.jsx)(
            we,
            { cell: e, cellNumber: t + 1, totalCellCount: n.cells.length },
            e.id ?? t,
          )),
        (t[5] = n.cells.length),
        (t[6] = e)),
      (o = n.cells.map(e)),
      (t[3] = n.cells),
      (t[4] = o));
  } else o = t[4];
  let c;
  t[7] === o
    ? (c = t[8])
    : ((c = (0, Q.jsx)(`div`, {
        className: `mx-auto flex max-w-3xl flex-col gap-4`,
        children: o,
      })),
      (t[7] = o),
      (t[8] = c));
  let l;
  return (
    t[9] !== a || t[10] !== c
      ? ((l = (0, Q.jsx)(`div`, { className: a, children: c })),
        (t[9] = a),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
function we(e) {
  let t = (0, Z.c)(9),
    { cell: n, cellNumber: r, totalCellCount: i } = e,
    a;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((a = (0, Q.jsx)(`summary`, {
        className: `flex cursor-interaction list-none items-center justify-between gap-3 border-b border-subtle px-4 py-2 [&::-webkit-details-marker]:hidden`,
        children: (0, Q.jsx)(Te, { cell: n, cellNumber: r, totalCellCount: i }),
      })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a))
    : (a = t[3]);
  let o;
  t[4] === n
    ? (o = t[5])
    : ((o = (0, Q.jsx)(Ee, { cell: n })), (t[4] = n), (t[5] = o));
  let s;
  return (
    t[6] !== a || t[7] !== o
      ? ((s = (0, Q.jsxs)(`details`, {
          className: `group/notebook-cell overflow-hidden rounded-lg border border-subtle bg-surface`,
          open: !0,
          children: [a, o],
        })),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s))
      : (s = t[8]),
    s
  );
}
function Te(e) {
  let t = (0, Z.c)(25),
    { cell: n, cellNumber: r, totalCellCount: i } = e,
    a = _(),
    o;
  t[0] !== n || t[1] !== r || t[2] !== a
    ? ((o = Me(a, n, r)), (t[0] = n), (t[1] = r), (t[2] = a), (t[3] = o))
    : (o = t[3]);
  let s = o,
    c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(E, {
        className: `shrink-0 -rotate-90 text-tertiary transition-transform duration-relaxed group-open/notebook-cell:rotate-0`,
        "aria-hidden": !1,
        legacyIcon: d,
        asset16: y,
        legacyClassName: `icon-2xs`,
      })),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] === s
    ? (l = t[6])
    : ((l = (0, Q.jsx)(`div`, {
        className: `min-w-0 truncate text-sm font-medium text-default`,
        title: s,
        children: s,
      })),
      (t[5] = s),
      (t[6] = l));
  let u;
  t[7] !== r || t[8] !== i
    ? ((u = (0, Q.jsx)(`span`, {
        className: `shrink-0 text-xs text-tertiary`,
        children: (0, Q.jsx)(p, {
          id: `notebookPreview.cellPosition`,
          defaultMessage: `Cell {cellNumber} of {totalCellCount}`,
          description: `Position label for a rendered notebook cell`,
          values: { cellNumber: r, totalCellCount: i },
        }),
      })),
      (t[7] = r),
      (t[8] = i),
      (t[9] = u))
    : (u = t[9]);
  let f;
  t[10] !== l || t[11] !== u
    ? ((f = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [c, l, u],
      })),
      (t[10] = l),
      (t[11] = u),
      (t[12] = f))
    : (f = t[12]);
  let m;
  t[13] !== n.cellType || t[14] !== n.executionCount
    ? ((m =
        n.cellType === `code` && n.executionCount != null
          ? (0, Q.jsx)(`span`, {
              className: `tabular-nums`,
              children: (0, Q.jsx)(p, {
                id: `notebookPreview.executionCount`,
                defaultMessage: `Run {executionCount}`,
                description: `Execution count label for a rendered notebook code cell`,
                values: { executionCount: n.executionCount },
              }),
            })
          : null),
      (t[13] = n.cellType),
      (t[14] = n.executionCount),
      (t[15] = m))
    : (m = t[15]);
  let h;
  t[16] !== n.cellType || t[17] !== a
    ? ((h =
        n.cellType === `code`
          ? (0, Q.jsx)(`span`, {
              "aria-hidden": !0,
              className: `pointer-events-none inline-flex opacity-0 transition-opacity duration-basic group-focus-within/notebook-cell:opacity-60 group-hover/notebook-cell:opacity-60`,
              title: a.formatMessage({
                id: `notebookPreview.runCellDisabledTooltip`,
                defaultMessage: `Running is disabled in read-only preview`,
                description: `Tooltip for a disabled per-cell run affordance in the read-only notebook preview`,
              }),
              children: (0, Q.jsx)(E, {
                "aria-hidden": !1,
                legacyIcon: k,
                asset16: x,
                legacyClassName: `icon-2xs`,
              }),
            })
          : null),
      (t[16] = n.cellType),
      (t[17] = a),
      (t[18] = h))
    : (h = t[18]);
  let g;
  t[19] !== m || t[20] !== h
    ? ((g = (0, Q.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-2 text-xs font-medium text-tertiary`,
        children: [m, h],
      })),
      (t[19] = m),
      (t[20] = h),
      (t[21] = g))
    : (g = t[21]);
  let v;
  return (
    t[22] !== f || t[23] !== g
      ? ((v = (0, Q.jsxs)(Q.Fragment, { children: [f, g] })),
        (t[22] = f),
        (t[23] = g),
        (t[24] = v))
      : (v = t[24]),
    v
  );
}
function Ee(e) {
  let t = (0, Z.c)(23),
    { cell: n } = e;
  if (n.cellType === `markdown`) {
    let e;
    return (
      t[0] === n.source
        ? (e = t[1])
        : ((e = (0, Q.jsx)(`div`, {
            className: `px-4 py-3`,
            children:
              n.source.trim().length === 0
                ? (0, Q.jsx)(K, {
                    children: (0, Q.jsx)(p, {
                      id: `notebookPreview.emptyMarkdownCell`,
                      defaultMessage: `Empty Markdown cell`,
                      description: `Empty state shown for a Markdown notebook cell without source`,
                    }),
                  })
                : (0, Q.jsx)(D, {
                    allowBasicHtml: !0,
                    className: `text-size-chat`,
                    children: n.source,
                  }),
          })),
          (t[0] = n.source),
          (t[1] = e)),
      e
    );
  }
  if (n.cellType === `raw`) {
    let e;
    return (
      t[2] === n.source
        ? (e = t[3])
        : ((e = (0, Q.jsx)(`div`, {
            className: `px-4 py-3`,
            children:
              n.source.trim().length === 0
                ? (0, Q.jsx)(K, {
                    children: (0, Q.jsx)(p, {
                      id: `notebookPreview.emptyRawCell`,
                      defaultMessage: `Empty raw cell`,
                      description: `Empty state shown for a raw notebook cell without source`,
                    }),
                  })
                : (0, Q.jsx)(h, {
                    content: n.source,
                    language: `text`,
                    shouldWrapCode: !0,
                    title: (0, Q.jsx)(p, {
                      id: `notebookPreview.rawCodeTitle`,
                      defaultMessage: `Raw`,
                      description: `Code snippet title for a raw notebook cell`,
                    }),
                    wrapperClassName: `shadow-none`,
                  }),
          })),
          (t[2] = n.source),
          (t[3] = e)),
      e
    );
  }
  if (n.cellType === `code`) {
    let e;
    t[4] === n.descriptionMarkdown
      ? (e = t[5])
      : ((e = n.descriptionMarkdown?.trim() ?? ``),
        (t[4] = n.descriptionMarkdown),
        (t[5] = e));
    let r = e,
      i;
    t[6] === n.source
      ? (i = t[7])
      : ((i = n.source.trim()), (t[6] = n.source), (t[7] = i));
    let a = i.length > 0,
      o;
    t[8] === r
      ? (o = t[9])
      : ((o =
          r.length > 0
            ? (0, Q.jsx)(D, {
                allowBasicHtml: !0,
                className: `text-size-chat`,
                children: r,
              })
            : null),
        (t[8] = r),
        (t[9] = o));
    let s;
    t[10] !== n.source || t[11] !== r.length || t[12] !== a
      ? ((s = a
          ? r.length > 0
            ? (0, Q.jsx)(Oe, { code: n.source })
            : (0, Q.jsx)(h, {
                content: n.source,
                language: `python`,
                shouldWrapCode: !0,
                title: (0, Q.jsx)(p, {
                  id: `notebookPreview.pythonCodeTitle`,
                  defaultMessage: `Python`,
                  description: `Code snippet title for a Python notebook cell`,
                }),
                wrapperClassName: `shadow-none`,
              })
          : (0, Q.jsx)(K, {
              children: (0, Q.jsx)(p, {
                id: `notebookPreview.emptyCodeCell`,
                defaultMessage: `Empty code cell`,
                description: `Empty state shown for a code notebook cell without source`,
              }),
            })),
        (t[10] = n.source),
        (t[11] = r.length),
        (t[12] = a),
        (t[13] = s))
      : (s = t[13]);
    let c;
    t[14] !== o || t[15] !== s
      ? ((c = (0, Q.jsxs)(`div`, { className: `px-4 py-3`, children: [o, s] })),
        (t[14] = o),
        (t[15] = s),
        (t[16] = c))
      : (c = t[16]);
    let l;
    t[17] === n.outputs
      ? (l = t[18])
      : ((l =
          n.outputs.length > 0
            ? (0, Q.jsx)(`div`, {
                className: `border-t border-subtle px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]`,
                children: (0, Q.jsx)(`div`, {
                  className: `flex flex-col gap-3`,
                  children: n.outputs.map(De),
                }),
              })
            : null),
        (t[17] = n.outputs),
        (t[18] = l));
    let u;
    return (
      t[19] !== c || t[20] !== l
        ? ((u = (0, Q.jsxs)(Q.Fragment, { children: [c, l] })),
          (t[19] = c),
          (t[20] = l),
          (t[21] = u))
        : (u = t[21]),
      u
    );
  }
  let r;
  return (
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Q.jsx)(`div`, {
          className: `px-4 py-3`,
          children: (0, Q.jsx)(K, {
            children: (0, Q.jsx)(p, {
              id: `notebookPreview.emptyUnknownCell`,
              defaultMessage: `Empty notebook cell`,
              description: `Empty state shown for an unknown notebook cell without source`,
            }),
          }),
        })),
        (t[22] = r))
      : (r = t[22]),
    r
  );
}
function De(e, t) {
  return (0, Q.jsx)(ke, { output: e }, t);
}
function Oe(e) {
  let t = (0, Z.c)(4),
    { code: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Q.jsxs)(`summary`, {
        className: `flex cursor-interaction list-none items-center gap-2 rounded-md py-1 text-start text-xs font-medium text-tertiary transition-colors hover:text-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-text-tertiary [&::-webkit-details-marker]:hidden`,
        children: [
          (0, Q.jsx)(d, {
            className: `icon-2xs shrink-0 -rotate-90 transition-transform duration-relaxed group-open/code:rotate-0`,
          }),
          (0, Q.jsx)(T, { className: `icon-2xs shrink-0` }),
          (0, Q.jsx)(`span`, {
            children: (0, Q.jsx)(p, {
              id: `notebookPreview.codeDisclosure`,
              defaultMessage: `Code`,
              description: `Disclosure label for notebook cell source code`,
            }),
          }),
        ],
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsx)(p, {
        id: `notebookPreview.pythonCodeTitle`,
        defaultMessage: `Python`,
        description: `Code snippet title for a Python notebook cell`,
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = (0, Q.jsxs)(`details`, {
          className: `group/code mt-3 border-t border-subtle pt-2`,
          children: [
            r,
            (0, Q.jsx)(`div`, {
              className: `mt-2`,
              children: (0, Q.jsx)(h, {
                content: n,
                language: `python`,
                shouldWrapCode: !0,
                title: i,
                wrapperClassName: `shadow-none`,
              }),
            }),
          ],
        })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
function K(e) {
  let t = (0, Z.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Q.jsx)(`div`, {
          className: `rounded-md border border-subtle px-3 py-2 text-sm text-tertiary`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function ke(e) {
  let t = (0, Z.c)(35),
    { output: n } = e,
    r = _();
  switch (n.type) {
    case `image`: {
      let e;
      t[0] !== r || t[1] !== n.outputNumber
        ? ((e = r.formatMessage(
            {
              id: `notebookPreview.imageOutputAlt`,
              defaultMessage: `Notebook output {outputNumber}`,
              description: `Alt text for an image output rendered in a notebook artifact preview`,
            },
            { outputNumber: n.outputNumber },
          )),
          (t[0] = r),
          (t[1] = n.outputNumber),
          (t[2] = e))
        : (e = t[2]);
      let i;
      return (
        t[3] !== n.dataUrl || t[4] !== e
          ? ((i = (0, Q.jsx)(`div`, {
              className: `overflow-auto rounded-md bg-surface/40 p-2`,
              children: (0, Q.jsx)(`img`, {
                alt: e,
                className: `max-h-[640px] max-w-full`,
                src: n.dataUrl,
              }),
            })),
            (t[3] = n.dataUrl),
            (t[4] = e),
            (t[5] = i))
          : (i = t[5]),
        i
      );
    }
    case `html`: {
      let e;
      t[6] === n.html
        ? (e = t[7])
        : ((e = xe(n.html)), (t[6] = n.html), (t[7] = e));
      let i;
      t[8] === r
        ? (i = t[9])
        : ((i = r.formatMessage({
            id: `notebookPreview.htmlOutputTitle`,
            defaultMessage: `Notebook HTML output`,
            description: `Title for a sandboxed notebook HTML output frame`,
          })),
          (t[8] = r),
          (t[9] = i));
      let a;
      t[10] !== e || t[11] !== i
        ? ((a = (0, Q.jsx)(`iframe`, {
            className: `h-72 w-full rounded-md bg-surface`,
            sandbox: ``,
            srcDoc: e,
            title: i,
          })),
          (t[10] = e),
          (t[11] = i),
          (t[12] = a))
        : (a = t[12]);
      let o;
      t[13] === n.html
        ? (o = t[14])
        : ((o = (0, Q.jsx)(J, { className: `mt-2`, children: n.html })),
          (t[13] = n.html),
          (t[14] = o));
      let s;
      return (
        t[15] !== a || t[16] !== o
          ? ((s = (0, Q.jsxs)(`div`, { children: [a, o] })),
            (t[15] = a),
            (t[16] = o),
            (t[17] = s))
          : (s = t[17]),
        s
      );
    }
    case `markdown`: {
      let e;
      return (
        t[18] === n.markdown
          ? (e = t[19])
          : ((e = (0, Q.jsx)(`div`, {
              className: `rounded-md bg-surface/40 px-3 py-2`,
              children: (0, Q.jsx)(D, {
                allowBasicHtml: !0,
                className: `text-size-chat`,
                children: n.markdown,
              }),
            })),
            (t[18] = n.markdown),
            (t[19] = e)),
        e
      );
    }
    case `json`: {
      let e;
      return (
        t[20] !== n.summaryMarkdown || t[21] !== n.text
          ? ((e = (0, Q.jsx)(q, {
              language: `json`,
              rawText: n.text,
              summaryMarkdown: n.summaryMarkdown,
            })),
            (t[20] = n.summaryMarkdown),
            (t[21] = n.text),
            (t[22] = e))
          : (e = t[22]),
        e
      );
    }
    case `error`: {
      let e;
      t[23] !== n.ename || t[24] !== n.evalue || t[25] !== n.summaryMarkdown
        ? ((e =
            n.summaryMarkdown == null
              ? (0, Q.jsx)(`div`, {
                  className: `text-sm font-medium text-chart-red`,
                  children:
                    n.evalue.length > 0
                      ? (0, Q.jsx)(p, {
                          id: `notebookPreview.errorOutput`,
                          defaultMessage: `{name}: {message}`,
                          description: `Notebook error output label with error name and message`,
                          values: { message: n.evalue, name: n.ename },
                        })
                      : n.ename,
                })
              : (0, Q.jsx)(D, {
                  allowBasicHtml: !0,
                  className: `text-size-chat`,
                  children: n.summaryMarkdown,
                })),
          (t[23] = n.ename),
          (t[24] = n.evalue),
          (t[25] = n.summaryMarkdown),
          (t[26] = e))
        : (e = t[26]);
      let r;
      t[27] === n
        ? (r = t[28])
        : ((r =
            X(n).trim().length > 0
              ? (0, Q.jsx)(J, { className: `mt-2`, children: X(n) })
              : null),
          (t[27] = n),
          (t[28] = r));
      let i;
      return (
        t[29] !== e || t[30] !== r
          ? ((i = (0, Q.jsxs)(`div`, {
              className: `rounded-md border border-chart-red/30 bg-chart-red/5 p-3`,
              children: [e, r],
            })),
            (t[29] = e),
            (t[30] = r),
            (t[31] = i))
          : (i = t[31]),
        i
      );
    }
    case `stream`:
    case `text`: {
      let e;
      return (
        t[32] !== n.summaryMarkdown || t[33] !== n.text
          ? ((e = (0, Q.jsx)(q, {
              rawText: n.text,
              summaryMarkdown: n.summaryMarkdown,
            })),
            (t[32] = n.summaryMarkdown),
            (t[33] = n.text),
            (t[34] = e))
          : (e = t[34]),
        e
      );
    }
  }
}
function q(e) {
  let t = (0, Z.c)(12),
    { language: n, rawText: r, summaryMarkdown: i } = e;
  if (i != null) {
    let e;
    t[0] === i
      ? (e = t[1])
      : ((e = (0, Q.jsx)(D, {
          allowBasicHtml: !0,
          className: `text-size-chat`,
          children: i,
        })),
        (t[0] = i),
        (t[1] = e));
    let n;
    t[2] === r
      ? (n = t[3])
      : ((n = (0, Q.jsx)(J, { className: `mt-2`, children: r })),
        (t[2] = r),
        (t[3] = n));
    let a;
    return (
      t[4] !== e || t[5] !== n
        ? ((a = (0, Q.jsxs)(`div`, {
            className: `rounded-md bg-surface/40 p-3`,
            children: [e, n],
          })),
          (t[4] = e),
          (t[5] = n),
          (t[6] = a))
        : (a = t[6]),
      a
    );
  }
  if (n != null) {
    let e;
    return (
      t[7] !== n || t[8] !== r
        ? ((e = (0, Q.jsx)(h, {
            content: r,
            language: n,
            shouldWrapCode: !0,
            showActionBar: !1,
            wrapperClassName: `shadow-none`,
          })),
          (t[7] = n),
          (t[8] = r),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let a;
  return (
    t[10] === r
      ? (a = t[11])
      : ((a = (0, Q.jsx)(Y, { children: r })), (t[10] = r), (t[11] = a)),
    a
  );
}
function J(e) {
  let t = (0, Z.c)(6),
    { children: n, className: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsx)(`summary`, {
        className: `cursor-interaction text-xs font-medium text-tertiary marker:text-tertiary`,
        children: (0, Q.jsx)(p, {
          id: `notebookPreview.rawOutputDisclosure`,
          defaultMessage: `Raw output`,
          description: `Disclosure label for a notebook cell's raw output`,
        }),
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === n
    ? (a = t[2])
    : ((a = (0, Q.jsx)(Y, { className: `mt-2`, children: n })),
      (t[1] = n),
      (t[2] = a));
  let o;
  return (
    t[3] !== r || t[4] !== a
      ? ((o = (0, Q.jsxs)(`details`, { className: r, children: [i, a] })),
        (t[3] = r),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function Y(e) {
  let t = (0, Z.c)(5),
    { children: n, className: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = s(
        `overflow-auto rounded-md bg-background-secondary-soft-alpha/20 p-3 font-mono text-xs whitespace-pre-wrap text-default`,
        r,
      )),
      (t[0] = r),
      (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== i
      ? ((a = (0, Q.jsx)(`pre`, { className: i, children: n })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function Ae(e) {
  try {
    return {
      document: me(JSON.parse(new TextDecoder().decode(je(e)))),
      status: `ready`,
    };
  } catch {
    return { status: `error` };
  }
}
function je(e) {
  let t = atob(e),
    n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e += 1) n[e] = t.charCodeAt(e);
  return n;
}
function X(e) {
  let t = `${e.ename}: ${e.evalue}`.trim();
  return e.traceback.trim().length === 0 ? t : `${t}\n${e.traceback}`;
}
function Me(e, t, n) {
  let r = t.title?.trim();
  if (r != null && r.length > 0) return r;
  switch (t.cellType) {
    case `markdown`:
      return (
        Ne(t.source) ??
        e.formatMessage(
          {
            id: `notebookPreview.markdownCellTitle`,
            defaultMessage: `Markdown cell {cellNumber}`,
            description: `Fallback title for a Markdown notebook cell without a heading`,
          },
          { cellNumber: n },
        )
      );
    case `raw`:
      return e.formatMessage(
        {
          id: `notebookPreview.rawCellTitle`,
          defaultMessage: `Raw cell {cellNumber}`,
          description: `Fallback title for a raw notebook cell`,
        },
        { cellNumber: n },
      );
    case `code`: {
      let r = l(t.descriptionMarkdown ?? ``);
      return r.length > 0
        ? Pe(r)
        : e.formatMessage(
            {
              id: `notebookPreview.codeCellTitle`,
              defaultMessage: `Code cell {cellNumber}`,
              description: `Fallback title for a code notebook cell without a description`,
            },
            { cellNumber: n },
          );
    }
  }
}
function Ne(e) {
  let t = e
    .split(/\r?\n/)
    .map((e) => e.trim())
    .find((e) => /^#{1,6}\s+/.test(e));
  return t == null ? null : Pe(l(t));
}
function Pe(e) {
  let t = e.trim();
  return t.length <= 80 ? t : `${t.slice(0, 77).trimEnd()}…`;
}
function Fe(e) {
  return e.replace(/\.ipynb$/i, ``);
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = ne()),
      r(),
      n(),
      b(),
      i(),
      m(),
      de(),
      pe(),
      a(),
      ae(),
      C(),
      f(),
      te(),
      A(),
      ie(),
      ce(),
      U(),
      G(),
      (Q = ee()));
  }))();
}
$();
export { Se as NotebookPreviewPanel };
//# sourceMappingURL=notebook-preview-panel-a3e5a9bf2785.js.map
