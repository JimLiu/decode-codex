const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-4ab9168a3387.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./writing-block-theme-61c0ed2a12ed.js",
      "./writing-block-editor-styles-90146127a9c9.js",
      "./writing-block-editor-styles-4dc32da811e5.css",
      "./preview-e82ba5bea81b.js",
      "./lock-f46fa0889938.js",
      "./layout-239faa7faa69.js",
      "./editor.module-7f2d4f30504f.js",
      "./editor-e25afcab6aa6.css",
      "./preview-384e9f369547.css",
      "./images-70988b9aa940.js",
      "./url-f38c249c7d72.js",
      "./api-7f99260b4d9e.js",
      "./url-2ed28b805c00.css",
      "./page-metadata-9d6290ff2db0.js",
      "./assets-4f7817c757db.js",
      "./checkpoint-b4d8338061aa.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  FE as n,
  GJt as r,
  Gjt as i,
  IE as a,
  JJt as ee,
  KJt as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Qun as d,
  Rin as f,
  TE as p,
  Tin as m,
  Wjt as h,
  ajt as g,
  cfn as _,
  cjt as v,
  eln as y,
  f7t as b,
  m7t as te,
  qJt as x,
  sfn as S,
  wE as ne,
  y7t as C,
} from "./app-shared-122c56612a72.js";
import {
  D5t as w,
  Jen as re,
  Q7 as ie,
  bHt as ae,
  t9 as oe,
  xHt as se,
} from "./app-initial-69cd8dbddec5.js";
import { n as ce, t as le } from "./artifact-operation-metrics-22937a761673.js";
import { i as T, n as E, r as ue, t as de } from "./editors-46b61b2b81ac.js";
function fe(e) {
  let t = (0, D.c)(28),
    {
      date: n,
      title: r,
      attribution: i,
      actions: a,
      ariaLabel: ee,
      ariaDescribedBy: o,
      isSelected: s,
      isDisabled: c,
      onSelect: l,
    } = e,
    u = c !== void 0 && c,
    d = (0, O.useId)(),
    f;
  t[0] !== o || t[1] !== n || t[2] !== d
    ? ((f = [n == null ? null : d, o].filter(pe).join(` `) || void 0),
      (t[0] = o),
      (t[1] = n),
      (t[2] = d),
      (t[3] = f))
    : (f = t[3]);
  let p;
  t[4] !== n || t[5] !== d
    ? ((p =
        n == null
          ? null
          : (0, k.jsx)(`span`, {
              id: d,
              className: `text-xs text-secondary`,
              children: (0, k.jsx)(m, {
                value: n,
                hour: `numeric`,
                minute: `2-digit`,
              }),
            })),
      (t[4] = n),
      (t[5] = d),
      (t[6] = p))
    : (p = t[6]);
  let h;
  t[7] === r
    ? (h = t[8])
    : ((h = (0, k.jsx)(`div`, {
        className: `text-sm font-medium text-default`,
        children: r,
      })),
      (t[7] = r),
      (t[8] = h));
  let g;
  t[9] === i
    ? (g = t[10])
    : ((g =
        i == null
          ? null
          : (0, k.jsx)(`div`, {
              className: `text-xs text-secondary`,
              children: i,
            })),
      (t[9] = i),
      (t[10] = g));
  let _;
  t[11] !== p || t[12] !== h || t[13] !== g
    ? ((_ = (0, k.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-1`,
        children: [p, h, g],
      })),
      (t[11] = p),
      (t[12] = h),
      (t[13] = g),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  t[15] === a
    ? (v = t[16])
    : ((v =
        a == null
          ? null
          : (0, k.jsx)(`div`, {
              className: `pointer-events-auto flex shrink-0 items-center gap-1`,
              children: a,
            })),
      (t[15] = a),
      (t[16] = v));
  let y;
  t[17] !== _ || t[18] !== v
    ? ((y = (0, k.jsxs)(`div`, {
        className: `flex min-w-0 items-start gap-2`,
        children: [_, v],
      })),
      (t[17] = _),
      (t[18] = v),
      (t[19] = y))
    : (y = t[19]);
  let b;
  return (
    t[20] !== ee ||
    t[21] !== u ||
    t[22] !== s ||
    t[23] !== l ||
    t[24] !== f ||
    t[25] !== y ||
    t[26] !== r
      ? ((b = (0, k.jsx)(ie, {
          ariaCurrent: s,
          ariaDescribedBy: f,
          ariaLabel: ee,
          density: `row`,
          hasInteractiveContent: !0,
          isDisabled: u,
          isSelected: s,
          title: r,
          onSelect: l,
          children: y,
        })),
        (t[20] = ee),
        (t[21] = u),
        (t[22] = s),
        (t[23] = l),
        (t[24] = f),
        (t[25] = y),
        (t[26] = r),
        (t[27] = b))
      : (b = t[27]),
    b
  );
}
function pe(e) {
  return e != null;
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = S()), (O = _()), l(), oe(), (k = y()));
  }))();
}
function j(e) {
  let t = (0, be.c)(9),
    n = C(re),
    r;
  t[0] !== n ||
  t[1] !== e.documentType ||
  t[2] !== e.pageId ||
  t[3] !== e.streamKind
    ? ((r = JSON.stringify([
        n,
        e.pageId,
        e.streamKind ?? `content`,
        e.documentType ?? `page`,
      ])),
      (t[0] = n),
      (t[1] = e.documentType),
      (t[2] = e.pageId),
      (t[3] = e.streamKind),
      (t[4] = r))
    : (r = t[4]);
  let i;
  return (
    t[5] !== n || t[6] !== e || t[7] !== r
      ? ((i = (0, P.jsx)(me, { ...e, accountId: n }, r)),
        (t[5] = n),
        (t[6] = e),
        (t[7] = r),
        (t[8] = i))
      : (i = t[8]),
    i
  );
}
function me(e) {
  let t = (0, be.c)(96),
    {
      pageId: i,
      getCurrentUpdate: a,
      streamKind: o,
      documentType: l,
      onClose: u,
      accountId: d,
      showHeader: p,
    } = e,
    m = o === void 0 ? `content` : o,
    _ = l === void 0 ? `page` : l,
    v = p === void 0 || p,
    y = te(r),
    b = f(),
    x = (0, N.useRef)(null),
    [S, ne] = (0, N.useState)(!1),
    C,
    w;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => () => x.current?.abort()), (w = []), (t[0] = C), (t[1] = w))
    : ((C = t[0]), (w = t[1])),
    (0, N.useEffect)(C, w));
  let ie;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = () => {
        (x.current?.abort(), (x.current = null), ne(!1));
      }),
      (t[2] = ie))
    : (ie = t[2]);
  let oe = ie,
    [se, ce] = (0, N.useState)(!1),
    [T, E] = (0, N.useState)(null),
    pe = d != null,
    D;
  t[3] !== d || t[4] !== i || t[5] !== m
    ? ((D = [`space`, `page-version-history`, d, i, m]),
      (t[3] = d),
      (t[4] = i),
      (t[5] = m),
      (t[6] = D))
    : (D = t[6]);
  let O;
  t[7] !== i || t[8] !== y || t[9] !== m
    ? ((O = async (e) => {
        let { pageParam: t, signal: n } = e,
          r = le(
            y,
            `version_history`,
            { stream_kind: m, page: t ? `older` : `initial` },
            n,
          );
        try {
          let e = await g.safeGet(`/pages/{page_id}/versions`, {
            parameters: {
              path: { page_id: i },
              query: { cursor: t || void 0, limit: 20, stream_kind: m },
            },
            signal: n,
          });
          return (r(`success`), e);
        } catch (e) {
          let t = e;
          throw (r(n.aborted ? `canceled` : `failure`), t);
        }
      }),
      (t[7] = i),
      (t[8] = y),
      (t[9] = m),
      (t[10] = O))
    : (O = t[10]);
  let k;
  t[11] !== pe || t[12] !== D || t[13] !== O
    ? ((k = {
        enabled: pe,
        queryKey: D,
        initialPageParam: ``,
        getNextPageParam: ye,
        queryFn: O,
        staleTime: h.THIRTY_SECONDS,
        refetchOnMount: `always`,
        retry: !1,
      }),
      (t[11] = pe),
      (t[12] = D),
      (t[13] = O),
      (t[14] = k))
    : (k = t[14]);
  let {
      data: A,
      fetchNextPage: j,
      hasNextPage: me,
      isError: M,
      isFetchingNextPage: F,
      isFetchNextPageError: Se,
      isPending: I,
      refetch: Ce,
    } = ee(k),
    we;
  t[15] !== d || t[16] !== a || t[17] !== i || t[18] !== y || t[19] !== m
    ? ((we = async () => {
        if (a == null || d == null || x.current != null) return;
        let e = new AbortController();
        ((x.current = e), ne(!0), ce(!1));
        try {
          let t = await a();
          !e.signal.aborted &&
            y.get(re) === d &&
            E({
              accountId: d,
              pageId: i,
              streamKind: m,
              selection: { kind: `current`, update: t },
            });
        } catch {
          !e.signal.aborted && y.get(re) === d && ce(!0);
        }
        e.signal.aborted || ((x.current = null), ne(!1));
      }),
      (t[15] = d),
      (t[16] = a),
      (t[17] = i),
      (t[18] = y),
      (t[19] = m),
      (t[20] = we))
    : (we = t[20]);
  let Te = we,
    Ee;
  t[21] === b
    ? (Ee = t[22])
    : ((Ee = b.formatMessage({
        id: `codex.page.versions.current`,
        defaultMessage: `Current version`,
        description: `The current live Page document captured when its version preview was opened`,
      })),
      (t[21] = b),
      (t[22] = Ee));
  let De = Ee,
    Oe;
  t[23] === A?.pages
    ? (Oe = t[24])
    : ((Oe = A?.pages.flatMap(ve)), (t[23] = A?.pages), (t[24] = Oe));
  let L = Oe,
    ke;
  t[25] === A?.pages
    ? (ke = t[26])
    : ((ke = new Map(A?.pages.flatMap(_e))), (t[25] = A?.pages), (t[26] = ke));
  let R = ke,
    z;
  t[27] === b
    ? (z = t[28])
    : ((z = b.formatMessage({
        id: `codex.page.versions.listLabel`,
        defaultMessage: `Page versions`,
        description: `Accessible label for the current Page and its saved checkpoints grouped by date`,
      })),
      (t[27] = b),
      (t[28] = z));
  let B;
  t[29] === L ? (B = t[30]) : ((B = L ?? []), (t[29] = L), (t[30] = B));
  let Ae = a == null || d == null || S,
    je = T == null || T.selection.kind === `current`,
    V;
  t[31] === Te
    ? (V = t[32])
    : ((V = () => {
        Te();
      }),
      (t[31] = Te),
      (t[32] = V));
  let H;
  t[33] === S
    ? (H = t[34])
    : ((H = S ? (0, P.jsx)(n, { className: `icon-xs` }) : null),
      (t[33] = S),
      (t[34] = H));
  let U;
  t[35] !== A?.pages || t[36] !== M || t[37] !== I || t[38] !== R
    ? ((U =
        !I && !M
          ? (0, P.jsx)(de, {
              current: !0,
              summary: A?.pages[0]?.current_editor_summary,
              names: R,
            })
          : null),
      (t[35] = A?.pages),
      (t[36] = M),
      (t[37] = I),
      (t[38] = R),
      (t[39] = U))
    : (U = t[39]);
  let W;
  t[40] !== De ||
  t[41] !== Ae ||
  t[42] !== je ||
  t[43] !== V ||
  t[44] !== H ||
  t[45] !== U
    ? ((W = (0, P.jsx)(fe, {
        ariaLabel: De,
        isDisabled: Ae,
        isSelected: je,
        onSelect: V,
        title: De,
        actions: H,
        attribution: U,
      })),
      (t[40] = De),
      (t[41] = Ae),
      (t[42] = je),
      (t[43] = V),
      (t[44] = H),
      (t[45] = U),
      (t[46] = W))
    : (W = t[46]);
  let G;
  t[47] !== d ||
  t[48] !== b ||
  t[49] !== R ||
  t[50] !== i ||
  t[51] !== T ||
  t[52] !== m
    ? ((G = (e) => {
        let t = b.formatMessage(
          {
            id: `codex.page.versions.checkpoint`,
            defaultMessage: `Checkpoint #{sequence}`,
            description: `Saved Page checkpoint identified by its document sequence number`,
          },
          { sequence: e.through_sequence },
        );
        return (0, P.jsx)(fe, {
          ariaLabel: t,
          isSelected:
            T?.selection.kind === `checkpoint` &&
            T.selection.checkpointId === e.checkpoint_id,
          onSelect: () => {
            d != null &&
              (oe(),
              E({
                accountId: d,
                pageId: i,
                streamKind: m,
                selection: {
                  kind: `checkpoint`,
                  checkpointId: e.checkpoint_id,
                  sequence: e.through_sequence,
                },
              }));
          },
          title: t,
          date: e.created_at,
          attribution: (0, P.jsx)(de, { summary: e, names: R }),
        });
      }),
      (t[47] = d),
      (t[48] = b),
      (t[49] = R),
      (t[50] = i),
      (t[51] = T),
      (t[52] = m),
      (t[53] = G))
    : (G = t[53]);
  let K;
  t[54] !== z || t[55] !== B || t[56] !== W || t[57] !== G
    ? ((K = (0, P.jsx)(ue, {
        label: z,
        items: B,
        getDate: ge,
        getKey: he,
        current: W,
        renderItem: G,
      })),
      (t[54] = z),
      (t[55] = B),
      (t[56] = W),
      (t[57] = G),
      (t[58] = K))
    : (K = t[58]);
  let q;
  t[59] === se
    ? (q = t[60])
    : ((q = se
        ? (0, P.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-codex-description`,
            children: (0, P.jsx)(c, {
              id: `codex.page.versions.currentError`,
              defaultMessage: `The current version is not ready. Try opening it again`,
              description: `Error when a live Page snapshot cannot be captured; the current-version button retries`,
            }),
          })
        : null),
      (t[59] = se),
      (t[60] = q));
  let J;
  t[61] === I
    ? (J = t[62])
    : ((J = I
        ? (0, P.jsxs)(`div`, {
            className: `flex items-center gap-2 text-sm text-codex-description`,
            role: `status`,
            children: [
              (0, P.jsx)(n, { className: `icon-xs` }),
              (0, P.jsx)(c, {
                id: `codex.page.versions.loading`,
                defaultMessage: `Loading history…`,
                description: `Status while retrieving a Page's saved checkpoints`,
              }),
            ],
          })
        : null),
      (t[61] = I),
      (t[62] = J));
  let Y;
  t[63] !== j || t[64] !== M || t[65] !== Se || t[66] !== F || t[67] !== Ce
    ? ((Y = M
        ? (0, P.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3`,
            role: `alert`,
            children: [
              (0, P.jsx)(`span`, {
                className: `text-sm text-codex-description`,
                children: (0, P.jsx)(c, {
                  id: `codex.page.versions.error`,
                  defaultMessage: `Could not load version history`,
                  description: `Error loading the initial or subsequent Page checkpoint list`,
                }),
              }),
              (0, P.jsx)(s, {
                color: `secondary`,
                size: `compact`,
                loading: F,
                onClick: () => {
                  Se ? j() : Ce();
                },
                children: (0, P.jsx)(c, {
                  id: `codex.page.versions.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry loading Page version history or a historical checkpoint after a failure`,
                }),
              }),
            ],
          })
        : null),
      (t[63] = j),
      (t[64] = M),
      (t[65] = Se),
      (t[66] = F),
      (t[67] = Ce),
      (t[68] = Y))
    : (Y = t[68]);
  let X;
  t[69] === L?.length
    ? (X = t[70])
    : ((X =
        L?.length === 0
          ? (0, P.jsx)(`span`, {
              className: `text-sm text-codex-description`,
              children: (0, P.jsx)(c, {
                id: `codex.page.versions.empty`,
                defaultMessage: `No saved checkpoints yet`,
                description: `Empty state when a Page has no stored historical checkpoints`,
              }),
            })
          : null),
      (t[69] = L?.length),
      (t[70] = X));
  let Z;
  t[71] !== j || t[72] !== me || t[73] !== F
    ? ((Z = me
        ? (0, P.jsx)(s, {
            className: `justify-center`,
            color: `secondary`,
            size: `compact`,
            loading: F,
            onClick: () => {
              j();
            },
            children: (0, P.jsx)(c, {
              id: `codex.page.versions.more`,
              defaultMessage: `Show more`,
              description: `Load older checkpoints in the Page version history panel`,
            }),
          })
        : null),
      (t[71] = j),
      (t[72] = me),
      (t[73] = F),
      (t[74] = Z))
    : (Z = t[74]);
  let Me;
  t[75] !== K ||
  t[76] !== q ||
  t[77] !== J ||
  t[78] !== Y ||
  t[79] !== X ||
  t[80] !== Z
    ? ((Me = (0, P.jsxs)(`div`, {
        className: `flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-panel`,
        children: [K, q, J, Y, X, Z],
      })),
      (t[75] = K),
      (t[76] = q),
      (t[77] = J),
      (t[78] = Y),
      (t[79] = X),
      (t[80] = Z),
      (t[81] = Me))
    : (Me = t[81]);
  let Ne = Me,
    Q;
  t[82] !== Ne || t[83] !== b || t[84] !== u || t[85] !== v
    ? ((Q = v
        ? (0, P.jsx)(ae.DetailPanel, {
            onClose: () => {
              (oe(), E(null), u());
            },
            closeLabel: b.formatMessage({
              id: `codex.page.versions.close`,
              defaultMessage: `Close version history`,
              description: `Accessible label for closing the Page version history side panel`,
            }),
            leading: (0, P.jsx)(`span`, {
              className: `truncate text-sm font-medium select-none`,
              children: (0, P.jsx)(c, {
                id: `codex.page.versions.title`,
                defaultMessage: `Version history`,
                description: `Title of the Page side panel listing saved checkpoints`,
              }),
            }),
            children: Ne,
          })
        : Ne),
      (t[82] = Ne),
      (t[83] = b),
      (t[84] = u),
      (t[85] = v),
      (t[86] = Q))
    : (Q = t[86]);
  let $;
  t[87] !== d || t[88] !== _ || t[89] !== i || t[90] !== T || t[91] !== m
    ? (($ =
        T != null && T.accountId === d && T.pageId === i && T.streamKind === m
          ? (0, P.jsx)(
              xe,
              {
                accountId: T.accountId,
                pageId: i,
                selection: T.selection,
                documentType: _,
                streamKind: m,
                onClose: () => E(null),
              },
              T.selection.kind === `current`
                ? `current`
                : T.selection.checkpointId,
            )
          : null),
      (t[87] = d),
      (t[88] = _),
      (t[89] = i),
      (t[90] = T),
      (t[91] = m),
      (t[92] = $))
    : ($ = t[92]);
  let Pe;
  return (
    t[93] !== Q || t[94] !== $
      ? ((Pe = (0, P.jsxs)(P.Fragment, { children: [Q, $] })),
        (t[93] = Q),
        (t[94] = $),
        (t[95] = Pe))
      : (Pe = t[95]),
    Pe
  );
}
function he(e) {
  return e.checkpoint_id;
}
function ge(e) {
  return e.created_at;
}
function _e(e) {
  return e.actor_displays?.map(M) ?? [];
}
function M(e) {
  return [e.account_user_id, e.display_name];
}
function ve(e) {
  return e.items;
}
function ye(e) {
  return e.next_cursor ?? void 0;
}
var be, N, P, xe;
function F() {
  return (F = e(() => {
    ((be = S()),
      x(),
      b(),
      (N = _()),
      l(),
      ce(),
      se(),
      u(),
      ne(),
      a(),
      w(),
      o(),
      i(),
      v(),
      T(),
      A(),
      E(),
      (P = y()),
      t(),
      (xe = p(
        async () =>
          (
            await d(
              async () => {
                let { PageVersionDialog: e } = await import(
                  `./dialog-4ab9168a3387.js`
                );
                return { PageVersionDialog: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21,
              ]),
              import.meta.url,
            )
          ).PageVersionDialog,
        {
          errorFallback: (0, P.jsx)(`span`, {
            role: `alert`,
            children: (0, P.jsx)(c, {
              id: `codex.page.versions.loadError`,
              defaultMessage: `Could not open version history. Reopen the page to try again`,
              description: `Error when the version history interface could not be loaded`,
            }),
          }),
        },
      )));
  }))();
}
F();
export { j as PageVersionHistoryPanel };
//# sourceMappingURL=panel-939ae05a9f60.js.map
