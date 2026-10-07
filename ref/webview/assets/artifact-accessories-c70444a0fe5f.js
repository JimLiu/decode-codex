const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./panel-4418cc3c7356.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./query-873cf1824f28.js",
      "./library-file-metadata-f1f8e248f32e.js",
      "./format-bytes-9f828acaa58f.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Ev as n,
  FE as r,
  GJt as i,
  Hcn as a,
  IE as o,
  KJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  Qun as f,
  Rin as p,
  Rv as m,
  Sin as h,
  TE as g,
  Ucn as _,
  _7t as v,
  cfn as y,
  eln as b,
  f7t as x,
  m7t as S,
  mkt as C,
  okt as w,
  sfn as T,
  wE as E,
  y7t as D,
  zv as O,
} from "./app-shared-122c56612a72.js";
import {
  bX as k,
  fmt as A,
  pmt as j,
  yX as M,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as N,
  o as P,
  r as F,
  t as I,
  u as L,
} from "./panel-state-1e9acefa7a03.js";
import { n as R, t as z } from "./layout-ffcccb5cf8f3.js";
var B;
function V() {
  return (V = e(() => {
    (E(),
      t(),
      (B = g(
        async () =>
          (
            await f(
              async () => {
                let { FileInfoPanel: e } = await import(
                  `./panel-4418cc3c7356.js`
                );
                return { FileInfoPanel: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
              import.meta.url,
            )
          ).FileInfoPanel,
      )));
  }))();
}
function H(e) {
  let t = (0, G.c)(38),
    { history: n } = e,
    i = p(),
    a = n.versions,
    o,
    s,
    u,
    d,
    f;
  if (t[0] !== n || t[1] !== i || t[2] !== a) {
    let e = a == null ? [] : ee(a),
      c = n.isRestoring,
      p;
    t[8] === i
      ? (p = t[9])
      : ((p = i.formatMessage({
          id: `chatgptFilePreview.versionHistory.close`,
          defaultMessage: `Close version history`,
          description: `Closes the Library file version history side panel and returns to the current file preview`,
        })),
        (t[8] = i),
        (t[9] = p));
    let m;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, q.jsx)(l, {
          id: `chatgptFilePreview.versionHistory.title`,
          defaultMessage: `Version history`,
          description: `Title and accessible label for the side panel listing saved versions of a Library file`,
        })),
        (t[10] = m))
      : (m = t[10]),
      t[11] !== n.close || t[12] !== n.isRestoring || t[13] !== p
        ? ((f = (0, q.jsx)(O, {
            closeDisabled: c,
            closeLabel: p,
            title: m,
            onClose: n.close,
          })),
          (t[11] = n.close),
          (t[12] = n.isRestoring),
          (t[13] = p),
          (t[14] = f))
        : (f = t[14]),
      (o = `min-h-0 flex-1 overflow-y-auto px-3 py-4`),
      t[15] === n.isPending
        ? (s = t[16])
        : ((s = n.isPending
            ? (0, q.jsxs)(`div`, {
                className: `flex h-20 items-center justify-center`,
                role: `status`,
                children: [
                  (0, q.jsx)(r, {}),
                  (0, q.jsx)(`span`, {
                    className: `sr-only`,
                    children: (0, q.jsx)(l, {
                      id: `chatgptFilePreview.versionHistory.loading`,
                      defaultMessage: `Loading version history…`,
                      description: `Accessible status announced while Library file version history loads`,
                    }),
                  }),
                ],
              })
            : null),
          (t[15] = n.isPending),
          (t[16] = s)),
      t[17] === a?.length
        ? (u = t[18])
        : ((u =
            a?.length === 0
              ? (0, q.jsx)(`p`, {
                  className: `text-sm text-tertiary`,
                  children: (0, q.jsx)(l, {
                    id: `chatgptFilePreview.versionHistory.empty`,
                    defaultMessage: `No saved versions`,
                    description: `Empty state in a Library file version-history panel when the file has no saved versions`,
                  }),
                })
              : null),
          (t[17] = a?.length),
          (t[18] = u)),
      (d =
        e.length > 0
          ? (0, q.jsx)(`div`, {
              className: `flex flex-col gap-6`,
              children: e.map((e) =>
                (0, q.jsxs)(
                  `section`,
                  {
                    children: [
                      (0, q.jsx)(`h3`, {
                        className: `mb-3 px-1 text-sm font-medium text-tertiary`,
                        children: (0, q.jsx)(W, { dayStart: e.dayStart }),
                      }),
                      (0, q.jsx)(`ol`, {
                        children: e.versions.map((t, r) =>
                          (0, q.jsx)(
                            U,
                            {
                              isLast: r === e.versions.length - 1,
                              isRestoring: n.isRestoring,
                              isSelected: t === n.selectedVersion,
                              version: t,
                              onSelect: () => n.select(t),
                            },
                            t.version_number,
                          ),
                        ),
                      }),
                    ],
                  },
                  e.dayStart,
                ),
              ),
            })
          : null),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s),
      (t[5] = u),
      (t[6] = d),
      (t[7] = f));
  } else ((o = t[3]), (s = t[4]), (u = t[5]), (d = t[6]), (f = t[7]));
  let m;
  t[19] !== n.isError || t[20] !== n.isFetching || t[21] !== n.refetch
    ? ((m = n.isError
        ? (0, q.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3 py-2 text-sm text-tertiary`,
            children: [
              (0, q.jsx)(l, {
                id: `chatgptFilePreview.versionHistory.loadFailed`,
                defaultMessage: `Couldn’t load version history`,
                description: `Error shown when saved versions for a Library file cannot be loaded`,
              }),
              (0, q.jsx)(c, {
                color: `secondary`,
                size: `compact`,
                loading: n.isFetching,
                onClick: n.refetch,
                children: (0, q.jsx)(l, {
                  id: `chatgptFilePreview.versionHistory.retry`,
                  defaultMessage: `Retry`,
                  description: `Button that retries loading saved versions for a Library file`,
                }),
              }),
            ],
          })
        : null),
      (t[19] = n.isError),
      (t[20] = n.isFetching),
      (t[21] = n.refetch),
      (t[22] = m))
    : (m = t[22]);
  let h;
  t[23] !== n.fetchNextPage ||
  t[24] !== n.hasNextPage ||
  t[25] !== n.isError ||
  t[26] !== n.isFetchingNextPage
    ? ((h =
        !n.isError && n.hasNextPage
          ? (0, q.jsx)(c, {
              color: `secondary`,
              loading: n.isFetchingNextPage,
              size: `compact`,
              onClick: n.fetchNextPage,
              children: (0, q.jsx)(l, {
                id: `chatgptFilePreview.versionHistory.showMore`,
                defaultMessage: `Show more`,
                description: `Button that loads older saved versions for a Library file`,
              }),
            })
          : null),
      (t[23] = n.fetchNextPage),
      (t[24] = n.hasNextPage),
      (t[25] = n.isError),
      (t[26] = n.isFetchingNextPage),
      (t[27] = h))
    : (h = t[27]);
  let g;
  t[28] !== o ||
  t[29] !== s ||
  t[30] !== u ||
  t[31] !== d ||
  t[32] !== m ||
  t[33] !== h
    ? ((g = (0, q.jsxs)(`div`, { className: o, children: [s, u, d, m, h] })),
      (t[28] = o),
      (t[29] = s),
      (t[30] = u),
      (t[31] = d),
      (t[32] = m),
      (t[33] = h),
      (t[34] = g))
    : (g = t[34]);
  let _;
  return (
    t[35] !== f || t[36] !== g
      ? ((_ = (0, q.jsxs)(q.Fragment, { children: [f, g] })),
        (t[35] = f),
        (t[36] = g),
        (t[37] = _))
      : (_ = t[37]),
    _
  );
}
function U(e) {
  let t = (0, G.c)(49),
    { isLast: n, isRestoring: r, isSelected: i, version: o, onSelect: s } = e,
    c = p(),
    u = D(w),
    d = (0, K.useId)(),
    f =
      o.version_provenance?.action ??
      (o.version_number === 0 ? `create` : `edit`),
    m = o.version_provenance?.actor === `agent`,
    g = o.version_provenance?.actor_id?.trim(),
    _ = !m && g != null && u != null && g !== u,
    v;
  if (m) {
    let e;
    (t[0] === c
      ? (e = t[1])
      : ((e = c.formatMessage({
          id: `chatgptFilePreview.versionHistory.chatgpt`,
          defaultMessage: `ChatGPT`,
          description: `Name of ChatGPT shown as the author of a saved Library file version`,
        })),
        (t[0] = c),
        (t[1] = e)),
      (v = e));
  } else if (_) {
    let e;
    (t[2] === c
      ? (e = t[3])
      : ((e = c.formatMessage({
          id: `chatgptFilePreview.versionHistory.collaborator`,
          defaultMessage: `Collaborator`,
          description: `Neutral name shown when another person authored a saved Library file version but their identity has not been verified for display`,
        })),
        (t[2] = c),
        (t[3] = e)),
      (v = e));
  }
  let y;
  t[4] === o.version_provenance?.reason
    ? (y = t[5])
    : ((y = o.version_provenance?.reason?.trim()),
      (t[4] = o.version_provenance?.reason),
      (t[5] = y));
  let b = y,
    x = o.version_created_at ?? o.file_upload_time,
    S;
  if (o.is_current) {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsx)(l, {
          id: `chatgptFilePreview.versionHistory.currentVersion`,
          defaultMessage: `Current version`,
          description: `Identifies the current saved version of a Library file`,
        })),
        (t[6] = e))
      : (e = t[6]),
      (S = e));
  } else if (b) S = b;
  else {
    let e;
    (t[7] === f
      ? (e = t[8])
      : ((e = (0, q.jsx)(l, {
          id: `chatgptFilePreview.versionHistory.versionKind`,
          defaultMessage: `{action, select, create {Created} restore {Restored} other {Edited}}`,
          description: `Short status beneath a historical Library file version describing whether it was created, restored, or edited`,
          values: { action: f },
        })),
        (t[7] = f),
        (t[8] = e)),
      (S = e));
  }
  let C;
  t[9] === n
    ? (C = t[10])
    : ((C = n
        ? null
        : (0, q.jsx)(`span`, {
            "aria-hidden": `true`,
            className: `pointer-events-none absolute start-1 top-6 -bottom-2 flex w-1.5 justify-center`,
            children: (0, q.jsx)(`span`, { className: `w-px bg-border` }),
          })),
      (t[9] = n),
      (t[10] = C));
  let T = o.is_current ? `bg-text` : `bg-text-tertiary`,
    E;
  t[11] === T
    ? (E = t[12])
    : ((E = a(
        `pointer-events-none absolute start-1 top-3.5 size-1.5 rounded-full`,
        T,
      )),
      (t[11] = T),
      (t[12] = E));
  let O;
  t[13] === E
    ? (O = t[14])
    : ((O = (0, q.jsx)(`span`, { "aria-hidden": `true`, className: E })),
      (t[13] = E),
      (t[14] = O));
  let k = i
      ? `bg-primary-soft-active`
      : `hover:bg-primary-ghost-hover focus-within:bg-primary-ghost-hover`,
    j;
  t[15] === k
    ? (j = t[16])
    : ((j = a(`flex items-start rounded-xl p-2 transition-colors`, k)),
      (t[15] = k),
      (t[16] = j));
  let N = i ? `page` : void 0,
    P =
      v == null
        ? `${d}-time ${d}-description`
        : `${d}-time ${d}-description ${d}-actor`,
    F;
  t[17] !== c || t[18] !== o.version_number
    ? ((F = c.formatMessage(
        {
          id: `chatgptFilePreview.versionHistory.version`,
          defaultMessage: `Version {version}`,
          description: `Accessible label for one saved Library file version; version is its numeric revision number`,
        },
        { version: o.version_number },
      )),
      (t[17] = c),
      (t[18] = o.version_number),
      (t[19] = F))
    : (F = t[19]);
  let I = `${d}-time`,
    L;
  t[20] === x
    ? (L = t[21])
    : ((L = (0, q.jsx)(h, { value: x, hour: `numeric`, minute: `2-digit` })),
      (t[20] = x),
      (t[21] = L));
  let R;
  t[22] !== I || t[23] !== L || t[24] !== x
    ? ((R = (0, q.jsx)(`time`, {
        id: I,
        className: `block text-sm leading-5 text-tertiary`,
        dateTime: x,
        children: L,
      })),
      (t[22] = I),
      (t[23] = L),
      (t[24] = x),
      (t[25] = R))
    : (R = t[25]);
  let z = `${d}-description`,
    B;
  t[26] !== z || t[27] !== S
    ? ((B = (0, q.jsx)(`span`, {
        id: z,
        className: `mt-1 block text-sm leading-5 text-default`,
        children: S,
      })),
      (t[26] = z),
      (t[27] = S),
      (t[28] = B))
    : (B = t[28]);
  let V;
  t[29] !== v || t[30] !== d || t[31] !== m
    ? ((V =
        v == null
          ? null
          : (0, q.jsxs)(`span`, {
              id: `${d}-actor`,
              className: `mt-1 flex items-center gap-1.5 text-xs leading-4 text-tertiary`,
              children: [
                m
                  ? (0, q.jsx)(A, {
                      "aria-hidden": !0,
                      className: `size-3.5 shrink-0`,
                    })
                  : (0, q.jsx)(M, {
                      alt: ``,
                      colorKey: v,
                      name: v,
                      size: `inline`,
                      src: null,
                    }),
                (0, q.jsx)(`span`, { className: `truncate`, children: v }),
              ],
            })),
      (t[29] = v),
      (t[30] = d),
      (t[31] = m),
      (t[32] = V))
    : (V = t[32]);
  let H;
  t[33] !== r ||
  t[34] !== s ||
  t[35] !== F ||
  t[36] !== R ||
  t[37] !== B ||
  t[38] !== V ||
  t[39] !== N ||
  t[40] !== P
    ? ((H = (0, q.jsxs)(`button`, {
        type: `button`,
        "aria-current": N,
        "aria-describedby": P,
        "aria-label": F,
        className: `min-w-0 flex-1 cursor-interaction rounded-lg text-start focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default`,
        disabled: r,
        onClick: s,
        children: [R, B, V],
      })),
      (t[33] = r),
      (t[34] = s),
      (t[35] = F),
      (t[36] = R),
      (t[37] = B),
      (t[38] = V),
      (t[39] = N),
      (t[40] = P),
      (t[41] = H))
    : (H = t[41]);
  let U;
  t[42] !== H || t[43] !== j
    ? ((U = (0, q.jsx)(`div`, { className: j, children: H })),
      (t[42] = H),
      (t[43] = j),
      (t[44] = U))
    : (U = t[44]);
  let W;
  return (
    t[45] !== U || t[46] !== C || t[47] !== O
      ? ((W = (0, q.jsxs)(`li`, {
          className: `relative ps-5 pb-5 last:pb-0`,
          children: [C, O, U],
        })),
        (t[45] = U),
        (t[46] = C),
        (t[47] = O),
        (t[48] = W))
      : (W = t[48]),
    W
  );
}
function W(e) {
  let t = (0, G.c)(15),
    { dayStart: n } = e,
    r,
    i,
    a,
    o,
    s,
    c;
  if (t[0] !== n) {
    c = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = new Date();
      e.setHours(0, 0, 0, 0);
      let u = new Date(e);
      if ((u.setDate(u.getDate() - 1), n === e.getTime())) {
        let e;
        (t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(l, {
              id: `chatgptFilePreview.versionHistory.today`,
              defaultMessage: `Today`,
              description: `Day heading above Library file versions created today`,
            })),
            (t[7] = e))
          : (e = t[7]),
          (c = e));
        break bb0;
      }
      if (n === u.getTime()) {
        let e;
        (t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(l, {
              id: `chatgptFilePreview.versionHistory.yesterday`,
              defaultMessage: `Yesterday`,
              description: `Day heading above Library file versions created yesterday`,
            })),
            (t[8] = e))
          : (e = t[8]),
          (c = e));
        break bb0;
      }
      ((r = h),
        (i = n),
        (a = `short`),
        (o = `numeric`),
        (s =
          new Date(n).getFullYear() === e.getFullYear() ? void 0 : `numeric`));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c));
  } else
    ((r = t[1]), (i = t[2]), (a = t[3]), (o = t[4]), (s = t[5]), (c = t[6]));
  if (c !== Symbol.for(`react.early_return_sentinel`)) return c;
  let u;
  return (
    t[9] !== r || t[10] !== i || t[11] !== a || t[12] !== o || t[13] !== s
      ? ((u = (0, q.jsx)(r, { value: i, month: a, day: o, year: s })),
        (t[9] = r),
        (t[10] = i),
        (t[11] = a),
        (t[12] = o),
        (t[13] = s),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function ee(e) {
  let t = [];
  for (let n of e) {
    let e = new Date(n.version_created_at ?? n.file_upload_time);
    e.setHours(0, 0, 0, 0);
    let r = t.at(-1);
    r?.dayStart === e.getTime()
      ? r.versions.push(n)
      : t.push({ dayStart: e.getTime(), versions: [n] });
  }
  return t;
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = T()),
      _(),
      x(),
      (K = y()),
      u(),
      C(),
      k(),
      d(),
      o(),
      j(),
      n(),
      (q = b()));
  }))();
}
function te(e, t) {
  return t === `file-info`
    ? e.formatMessage({
        id: `chatgptFilePreview.fileInfo.title`,
        defaultMessage: `File info`,
        description: `Short heading and accessible name for the panel that shows metadata for the current file.`,
      })
    : t === `version-history`
      ? e.formatMessage({
          id: `chatgptFilePreview.versionHistory.title`,
          defaultMessage: `Version history`,
          description: `Title and accessible label for the side panel listing saved versions of a Library file`,
        })
      : e.formatMessage({
          id: `artifactComments.heading`,
          defaultMessage: `Comments`,
          description: `Heading of the sidebar containing native file comments and persistent ChatGPT comment threads; leave the product name ChatGPT unchanged`,
        });
}
function ne({
  accountId: e,
  accessory: t,
  fileInfoSource: n,
  userId: r,
  versionHistory: i,
  onCloseFileInfo: a,
}) {
  return t === `file-info` && n != null
    ? (0, Y.jsx)(B, { accountId: e, source: n, userId: r, onClose: a })
    : t === `version-history` && i != null
      ? (0, Y.jsx)(H, { history: i })
      : null;
}
var Y;
function X() {
  return (X = e(() => {
    (V(), J(), (Y = b()));
  }))();
}
function re(e) {
  let t = (0, Q.c)(14),
    {
      accountId: n,
      comments: r,
      fileInfoSource: i,
      layout: a,
      ownerId: o,
      renderLayout: s,
      userId: c,
      versionHistory: l,
    } = e,
    u = a.headerPlacement === `overlay`,
    d;
  t[0] !== n ||
  t[1] !== r ||
  t[2] !== i ||
  t[3] !== a.content ||
  t[4] !== a.panels ||
  t[5] !== o ||
  t[6] !== u ||
  t[7] !== c ||
  t[8] !== l
    ? ((d = (0, $.jsx)(Z, {
        accountId: n,
        comments: r,
        fileInfoSource: i,
        ownerId: o,
        panelClearsHeader: u,
        panels: a.panels,
        userId: c,
        versionHistory: l,
        children: a.content,
      })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a.content),
      (t[4] = a.panels),
      (t[5] = o),
      (t[6] = u),
      (t[7] = c),
      (t[8] = l),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] !== a || t[11] !== s || t[12] !== d
      ? ((f = (0, $.jsx)(z, { ...a, content: d, renderLayout: s })),
        (t[10] = a),
        (t[11] = s),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function Z(e) {
  let t = (0, Q.c)(16),
    {
      accountId: n,
      children: r,
      comments: i,
      fileInfoSource: a,
      ownerId: o,
      panelClearsHeader: s,
      panels: c,
      userId: l,
      versionHistory: u,
    } = e;
  if (o == null) {
    let e;
    t[0] === c
      ? (e = t[1])
      : ((e = (0, $.jsx)(oe, { panels: c })), (t[0] = c), (t[1] = e));
    let n;
    return (
      t[2] !== r || t[3] !== s || t[4] !== e
        ? ((n = (0, $.jsx)(se, {
            panelClearsHeader: s,
            panel: e,
            children: r,
          })),
          (t[2] = r),
          (t[3] = s),
          (t[4] = e),
          (t[5] = n))
        : (n = t[5]),
      n
    );
  }
  let d;
  return (
    t[6] !== n ||
    t[7] !== r ||
    t[8] !== i ||
    t[9] !== a ||
    t[10] !== o ||
    t[11] !== s ||
    t[12] !== c ||
    t[13] !== l ||
    t[14] !== u
      ? ((d = (0, $.jsx)(ie, {
          accountId: n,
          comments: i,
          fileInfoSource: a,
          ownerId: o,
          panelClearsHeader: s,
          panels: c,
          userId: l,
          versionHistory: u,
          children: r,
        })),
        (t[6] = n),
        (t[7] = r),
        (t[8] = i),
        (t[9] = a),
        (t[10] = o),
        (t[11] = s),
        (t[12] = c),
        (t[13] = l),
        (t[14] = u),
        (t[15] = d))
      : (d = t[15]),
    d
  );
}
function ie(e) {
  let t = (0, Q.c)(40),
    {
      accountId: n,
      children: r,
      comments: o,
      fileInfoSource: s,
      ownerId: c,
      panelClearsHeader: l,
      panels: u,
      userId: d,
      versionHistory: f,
    } = e,
    m = S(i),
    h = v(I, c),
    g = p(),
    _ = v(F, c),
    y = f ?? _,
    b = h?.accessory,
    x;
  t[0] !== c || t[1] !== m
    ? ((x = () => N(m, c, `file-info`)), (t[0] = c), (t[1] = m), (t[2] = x))
    : (x = t[2]);
  let C;
  t[3] !== b ||
  t[4] !== n ||
  t[5] !== s ||
  t[6] !== y ||
  t[7] !== x ||
  t[8] !== d
    ? ((C = ne({
        accountId: n,
        accessory: b,
        fileInfoSource: s,
        userId: d,
        versionHistory: y,
        onCloseFileInfo: x,
      })),
      (t[3] = b),
      (t[4] = n),
      (t[5] = s),
      (t[6] = y),
      (t[7] = x),
      (t[8] = d),
      (t[9] = C))
    : (C = t[9]);
  let w = C,
    T = b === `comments` ? o != null : w != null,
    E = b === `version-history` && y?.isRestoring,
    D;
  t[10] !== b || t[11] !== g
    ? ((D = te(g, b)), (t[10] = b), (t[11] = g), (t[12] = D))
    : (D = t[12]);
  let O;
  t[13] !== b || t[14] !== c || t[15] !== m
    ? ((O = () => {
        b != null && P(m, c, b);
      }),
      (t[13] = b),
      (t[14] = c),
      (t[15] = m),
      (t[16] = O))
    : (O = t[16]);
  let k = T && h?.phase === `open`,
    A;
  t[17] !== b || t[18] !== o
    ? ((A =
        o != null &&
        (0, $.jsx)(`div`, {
          className: a(
            `flex min-h-0 flex-1 flex-col`,
            b !== `comments` && `hidden`,
          ),
          children: o,
        })),
      (t[17] = b),
      (t[18] = o),
      (t[19] = A))
    : (A = t[19]);
  let j = b === `comments` || h?.phase !== `open` ? null : w,
    M;
  t[20] !== E ||
  t[21] !== D ||
  t[22] !== O ||
  t[23] !== k ||
  t[24] !== A ||
  t[25] !== j
    ? ((M = (0, $.jsxs)(ce, {
        busy: E,
        label: D,
        onExitComplete: O,
        open: k,
        preserveContent: !0,
        children: [A, j],
      })),
      (t[20] = E),
      (t[21] = D),
      (t[22] = O),
      (t[23] = k),
      (t[24] = A),
      (t[25] = j),
      (t[26] = M))
    : (M = t[26]);
  let L;
  t[27] !== o || t[28] !== u
    ? ((L = o == null ? u : u?.filter(ae)),
      (t[27] = o),
      (t[28] = u),
      (t[29] = L))
    : (L = t[29]);
  let R =
      b === `file-info` ||
      b === `version-history` ||
      (b === `comments` && o != null),
    z;
  t[30] !== L || t[31] !== R
    ? ((z = (0, $.jsx)(oe, { panels: L, hidden: R })),
      (t[30] = L),
      (t[31] = R),
      (t[32] = z))
    : (z = t[32]);
  let B;
  t[33] !== z || t[34] !== M
    ? ((B = (0, $.jsxs)($.Fragment, { children: [M, z] })),
      (t[33] = z),
      (t[34] = M),
      (t[35] = B))
    : (B = t[35]);
  let V;
  return (
    t[36] !== r || t[37] !== l || t[38] !== B
      ? ((V = (0, $.jsx)(se, { panelClearsHeader: l, panel: B, children: r })),
        (t[36] = r),
        (t[37] = l),
        (t[38] = B),
        (t[39] = V))
      : (V = t[39]),
    V
  );
}
function ae(e) {
  return e.id !== `comments`;
}
function oe({ panels: e, hidden: t = !1 }) {
  let n = t ? void 0 : e?.find((e) => e.open);
  return e?.map((e) =>
    (0, $.jsx)(
      ce,
      {
        label: typeof e.title == `string` ? e.title : void 0,
        open: e === n,
        preserveContent: !0,
        children: e.content,
      },
      e.id,
    ),
  );
}
function se(e) {
  let t = (0, Q.c)(10),
    { children: n, panel: r, panelClearsHeader: i } = e,
    o = i !== void 0 && i,
    s;
  t[0] === n
    ? (s = t[1])
    : ((s = (0, $.jsx)(`div`, {
        className: `flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = s));
  let c = o && `pt-13`,
    l;
  t[2] === c
    ? (l = t[3])
    : ((l = a(
        `pointer-events-none absolute inset-y-0 end-0 grid min-h-0 max-w-full min-w-0`,
        c,
      )),
      (t[2] = c),
      (t[3] = l));
  let u;
  t[4] !== r || t[5] !== l
    ? ((u = (0, $.jsx)(`div`, { className: l, children: r })),
      (t[4] = r),
      (t[5] = l),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== s || t[8] !== u
      ? ((d = (0, $.jsxs)(`div`, {
          className: `relative flex h-full min-h-0 min-w-0 flex-1 overflow-hidden`,
          children: [s, u],
        })),
        (t[7] = s),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function ce(e) {
  let t = (0, Q.c)(7),
    {
      busy: n,
      children: r,
      label: i,
      onExitComplete: a,
      open: o,
      preserveContent: s,
    } = e,
    c = s !== void 0 && s,
    l;
  return (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== a ||
    t[4] !== o ||
    t[5] !== c
      ? ((l = (0, $.jsx)(m, {
          busy: n,
          className: `pointer-events-auto`,
          label: i,
          onExitComplete: a,
          open: o,
          preserveContent: c,
          size: `compact`,
          children: r,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o),
        (t[5] = c),
        (t[6] = l))
      : (l = t[6]),
    l
  );
}
var Q, $;
function le() {
  return (le = e(() => {
    ((Q = T()), _(), x(), u(), L(), s(), n(), R(), X(), ($ = b()));
  }))();
}
export { re as n, le as r, Z as t };
//# sourceMappingURL=artifact-accessories-c70444a0fe5f.js.map
