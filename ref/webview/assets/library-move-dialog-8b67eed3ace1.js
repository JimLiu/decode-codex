import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  GS as n,
  Hcn as r,
  IE as i,
  KS as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Rin as u,
  T8 as d,
  US as ee,
  Ucn as te,
  WS as ne,
  YS as re,
  ZS as ie,
  _7t as ae,
  b7t as oe,
  cfn as f,
  d6 as se,
  eC as ce,
  eln as p,
  f7t as m,
  k7t as h,
  m7t as le,
  sYt as ue,
  sfn as g,
  tC as de,
  vtt as _,
  y7t as fe,
} from "./app-shared-122c56612a72.js";
import {
  A7t as pe,
  Ah as me,
  Ih as v,
  Mqt as he,
  Pot as ge,
  Q7 as _e,
  _B as ve,
  fot as y,
  j7t as b,
  jh as ye,
  jqt as be,
  lot as x,
  rot as xe,
  t9 as S,
  tot as Se,
  vB as C,
} from "./app-initial-69cd8dbddec5.js";
import { i as Ce, n as we } from "./library-item-actions-85eeb0428dd7.js";
function w(e) {
  let t = (0, Me.c)(13),
    {
      accountId: n,
      userId: r,
      analyticsContext: i,
      entries: a,
      initialPath: o,
      rootDirectoryId: s,
      onMoved: c,
      onClose: l,
    } = e,
    u;
  t[0] !== n || t[1] !== r
    ? ((u = { accountId: n, userId: r }), (t[0] = n), (t[1] = r), (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] !== i ||
  t[4] !== a ||
  t[5] !== o ||
  t[6] !== l ||
  t[7] !== c ||
  t[8] !== s
    ? ((d = (0, E.jsx)(Te, {
        analyticsContext: i,
        entries: a,
        initialPath: o,
        rootDirectoryId: s,
        onMoved: c,
        onClose: l,
      })),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = l),
      (t[7] = c),
      (t[8] = s),
      (t[9] = d))
    : (d = t[9]);
  let ee;
  return (
    t[10] !== u || t[11] !== d
      ? ((ee = (0, E.jsx)(oe, { scope: Se, value: u, children: d })),
        (t[10] = u),
        (t[11] = d),
        (t[12] = ee))
      : (ee = t[12]),
    ee
  );
}
function Te(e) {
  let i = (0, Me.c)(115),
    {
      analyticsContext: c,
      entries: l,
      initialPath: te,
      rootDirectoryId: re,
      onMoved: oe,
      onClose: f,
    } = e,
    p = le(Se),
    m = u(),
    [h, ue] = (0, T.useState)(te),
    [g, de] = (0, T.useState)(l),
    [_, pe] = (0, T.useState)(!1),
    [v, he] = (0, T.useState)(!1),
    y;
  i[0] === h
    ? (y = i[1])
    : ((y = h.at(-1)?.id ?? null), (i[0] = h), (i[1] = y));
  let b = y,
    x;
  i[2] !== b || i[3] !== g || i[4] !== re
    ? ((x = b == null && re == null && g.some(Ae)),
      (i[2] = b),
      (i[3] = g),
      (i[4] = re),
      (i[5] = x))
    : (x = i[5]);
  let S = x,
    C;
  i[6] === S ? (C = i[7]) : ((C = { enabled: S }), (i[6] = S), (i[7] = C));
  let { data: we, isPending: w, isFetching: Te, refetch: Pe } = fe(ge, C),
    D = re ?? we,
    Fe = S && !w && we == null,
    {
      data: Ie,
      isLoading: O,
      isFetching: k,
      isSuccess: Le,
      isFetchedAfterMount: Re,
      error: A,
      refetch: ze,
    } = ae(Ne, b),
    Be = b === `external-gdrive:root`,
    Ve = Le && Re && !k,
    j = b === D ? null : (Ie?.rootDestinationId ?? b),
    He = fe(xe).includes(`google_drive`) && g.length > 0 && g.every(ye),
    Ue;
  i[8] === g
    ? (Ue = i[9])
    : ((Ue = new Set(g.filter(ke).map(Oe))), (i[8] = g), (i[9] = Ue));
  let M = Ue,
    N = (Be && !Ve ? void 0 : Ie?.items)?.filter(
      (e) =>
        e.kind === `directory` &&
        (me({ node: e }) || (He && je(e.id) && e.access_kind !== `shared`)),
    ),
    We;
  if (i[10] !== j || i[11] !== D || i[12] !== g) {
    let e;
    (i[14] !== j || i[15] !== D
      ? ((e = (e) => {
          let { node: t } = e;
          return (
            (t.parent_directory_id === D
              ? null
              : (t.parent_directory_id ?? null)) !== j
          );
        }),
        (i[14] = j),
        (i[15] = D),
        (i[16] = e))
      : (e = i[16]),
      (We = g.filter(e)),
      (i[10] = j),
      (i[11] = D),
      (i[12] = g),
      (i[13] = We));
  } else We = i[13];
  let Ge = We,
    Ke;
  if (i[17] !== h || i[18] !== M) {
    let e;
    (i[20] === M
      ? (e = i[21])
      : ((e = (e) => {
          let { id: t } = e;
          return M.has(t);
        }),
        (i[20] = M),
        (i[21] = e)),
      (Ke = h.some(e)),
      (i[17] = h),
      (i[18] = M),
      (i[19] = Ke));
  } else Ke = i[19];
  let qe = Ke,
    Je =
      Ge.length > 0 &&
      !qe &&
      (!Be || (Ve && Ie.rootDestinationId != null)) &&
      (!S || D != null) &&
      (!je(b) || He),
    Ye;
  i[22] !== b || i[23] !== qe || i[24] !== _
    ? ((Ye =
        !_ &&
        !qe &&
        (b == null ||
          (!b.startsWith(`external-`) && !b.startsWith(`library:`)))),
      (i[22] = b),
      (i[23] = qe),
      (i[24] = _),
      (i[25] = Ye))
    : (Ye = i[25]);
  let Xe = Ye;
  if (v) {
    let e;
    i[26] === c ? (e = i[27]) : ((e = () => c), (i[26] = c), (i[27] = e));
    let t;
    i[28] === h
      ? (t = i[29])
      : ((t = (e) => {
          ue([...h, { id: e.id, name: e.name }]);
        }),
        (i[28] = h),
        (i[29] = t));
    let n;
    return (
      i[30] !== v ||
      i[31] !== j ||
      i[32] !== p.value.accountId ||
      i[33] !== p.value.userId ||
      i[34] !== e ||
      i[35] !== t
        ? ((n = (0, E.jsx)(ve, {
            accountId: p.value.accountId,
            getAnalyticsContext: e,
            userId: p.value.userId,
            directoryId: j,
            onCreated: t,
            open: v,
            onOpenChange: he,
          })),
          (i[30] = v),
          (i[31] = j),
          (i[32] = p.value.accountId),
          (i[33] = p.value.userId),
          (i[34] = e),
          (i[35] = t),
          (i[36] = n))
        : (n = i[36]),
      n
    );
  }
  let Ze = ie,
    P;
  i[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = { "aria-describedby": void 0 }), (i[37] = P))
    : (P = i[37]);
  let F;
  i[38] !== f || i[39] !== _
    ? ((F = (e) => {
        !e && !_ && f();
      }),
      (i[38] = f),
      (i[39] = _),
      (i[40] = F))
    : (F = i[40]);
  let Qe = ee,
    $e = (e) => {
      (e.preventDefault(),
        !_ &&
          Je &&
          (pe(!0),
          Ce(p, Ge, { type: `move`, directoryId: j }).then(async (e) => {
            await oe(
              [...e, ...g.filter((e) => !Ge.includes(e)).map(De)],
              [...(D == null ? [] : [D]), ...h.map(Ee)],
            );
            let t = Ge.filter((t) => {
              let { node: n } = t;
              return !e.includes(n.id);
            });
            (pe(!1), t.length === 0 ? f() : de(t));
          })));
    },
    I;
  i[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, E.jsx)(a, {
        children: (0, E.jsx)(n, {
          title: (0, E.jsx)(ce, {
            children: (0, E.jsx)(s, {
              id: `libraryNext.move.title`,
              defaultMessage: `Move to…`,
              description: `Title of the destination picker for selected Library items`,
            }),
          }),
        }),
      })),
      (i[41] = I))
    : (I = i[41]);
  let et = a,
    L;
  i[42] === m
    ? (L = i[43])
    : ((L = m.formatMessage({
        id: `libraryNext.move.breadcrumbLabel`,
        defaultMessage: `Move destination`,
        description: `Accessible label for the move destination breadcrumb navigation`,
      })),
      (i[42] = m),
      (i[43] = L));
  let R;
  i[44] === m
    ? (R = i[45])
    : ((R = m.formatMessage({
        id: `libraryNext.title.library`,
        defaultMessage: `Library`,
        description: `Title of the Library page`,
      })),
      (i[44] = m),
      (i[45] = R));
  let z;
  i[46] === R
    ? (z = i[47])
    : ((z = { id: null, name: R }), (i[46] = R), (i[47] = z));
  let B;
  i[48] !== h || i[49] !== z
    ? ((B = [z, ...h]), (i[48] = h), (i[49] = z), (i[50] = B))
    : (B = i[50]);
  let V;
  i[51] !== h || i[52] !== _ || i[53] !== B
    ? ((V = (0, E.jsx)(`ol`, {
        className: `flex min-w-0 items-center gap-2 text-sm`,
        children: B.map((e, t) =>
          (0, E.jsxs)(
            `li`,
            {
              className: `flex min-w-0 items-center gap-2`,
              children: [
                t > 0
                  ? (0, E.jsx)(`span`, {
                      className: `text-tertiary`,
                      children: (0, E.jsx)(s, {
                        id: `libraryNext.move.breadcrumbSeparator`,
                        defaultMessage: `/`,
                        description: `Separator between move destination breadcrumb items`,
                      }),
                    })
                  : null,
                t === h.length
                  ? (0, E.jsx)(`span`, {
                      className: `min-w-0 truncate`,
                      title: e.name,
                      "aria-current": `page`,
                      children: e.name,
                    })
                  : (0, E.jsx)(o, {
                      color: `ghost`,
                      size: `actionSm`,
                      type: `button`,
                      disabled: _,
                      onClick: () => ue(h.slice(0, t)),
                      children: e.name,
                    }),
              ],
            },
            e.id ?? `root`,
          ),
        ),
      })),
      (i[51] = h),
      (i[52] = _),
      (i[53] = B),
      (i[54] = V))
    : (V = i[54]);
  let H;
  i[55] !== L || i[56] !== V
    ? ((H = (0, E.jsx)(`nav`, {
        className: `mb-5`,
        "aria-label": L,
        children: V,
      })),
      (i[55] = L),
      (i[56] = V),
      (i[57] = H))
    : (H = i[57]);
  let tt = N?.length === 0 && `flex flex-1 flex-col`,
    U;
  i[58] === tt
    ? (U = i[59])
    : ((U = r(`min-h-0`, tt)), (i[58] = tt), (i[59] = U));
  let W;
  i[60] !== Be || i[61] !== k || i[62] !== O || i[63] !== w || i[64] !== S
    ? ((W =
        O || (Be && k) || (S && w)
          ? (0, E.jsxs)(`div`, {
              className: `flex items-center gap-2 py-2 text-sm text-secondary`,
              children: [
                (0, E.jsx)(t, { className: `size-4` }),
                (0, E.jsx)(s, {
                  id: `libraryNext.move.loading`,
                  defaultMessage: `Loading folders…`,
                  description: `Status while move destination contents are loading`,
                }),
              ],
            })
          : null),
      (i[60] = Be),
      (i[61] = k),
      (i[62] = O),
      (i[63] = w),
      (i[64] = S),
      (i[65] = W))
    : (W = i[65]);
  let nt = N?.map((e) =>
      (0, E.jsx)(
        _e,
        {
          density: `row`,
          title: e.name,
          icon: (0, E.jsx)(d, {}),
          rightText: (0, E.jsx)(se, {}),
          rightTextPosition: `center`,
          isSelected: !1,
          isDisabled: _ || M.has(e.id),
          onSelect: () => ue([...h, { id: e.id, name: e.name }]),
        },
        e.id,
      ),
    ),
    G;
  i[66] !== N?.length || i[67] !== A || i[68] !== O
    ? ((G =
        N?.length === 0 && !O && !A
          ? (0, E.jsx)(be, {
              title: (0, E.jsx)(s, {
                id: `libraryNext.move.emptyFolder`,
                defaultMessage: `This folder is empty`,
                description: `Empty destination picker; the current folder can still be chosen as a move destination`,
              }),
            })
          : null),
      (i[66] = N?.length),
      (i[67] = A),
      (i[68] = O),
      (i[69] = G))
    : (G = i[69]);
  let K;
  i[70] !== A ||
  i[71] !== k ||
  i[72] !== Te ||
  i[73] !== S ||
  i[74] !== ze ||
  i[75] !== Pe ||
  i[76] !== Fe
    ? ((K =
        A || Fe
          ? (0, E.jsxs)(`div`, {
              role: `alert`,
              className: `flex items-center gap-3 py-2 text-sm text-secondary`,
              children: [
                A
                  ? (0, E.jsx)(s, {
                      id: `libraryNext.move.loadFailed`,
                      defaultMessage: `Failed to load files.`,
                      description: `Move destination folders could not be loaded`,
                    })
                  : (0, E.jsx)(s, {
                      id: `libraryNext.move.rootLookupFailed`,
                      defaultMessage: `Couldn't identify the Library root`,
                      description: `The move picker cannot confirm whether the selected files are already in the Library root; retry before moving them there`,
                    }),
                (0, E.jsx)(o, {
                  color: `ghost`,
                  size: `actionSm`,
                  type: `button`,
                  disabled: k || (S && Te),
                  onClick: () => {
                    (A && ze(), Fe && Pe());
                  },
                  children: (0, E.jsx)(s, {
                    id: `libraryNext.results.retry`,
                    defaultMessage: `Try again`,
                    description: `Retry fetching Library results`,
                  }),
                }),
              ],
            })
          : null),
      (i[70] = A),
      (i[71] = k),
      (i[72] = Te),
      (i[73] = S),
      (i[74] = ze),
      (i[75] = Pe),
      (i[76] = Fe),
      (i[77] = K))
    : (K = i[77]);
  let q;
  i[78] !== U || i[79] !== W || i[80] !== nt || i[81] !== G || i[82] !== K
    ? ((q = (0, E.jsxs)(`div`, {
        role: `list`,
        className: U,
        children: [W, nt, G, K],
      })),
      (i[78] = U),
      (i[79] = W),
      (i[80] = nt),
      (i[81] = G),
      (i[82] = K),
      (i[83] = q))
    : (q = i[83]);
  let J;
  i[84] !== et || i[85] !== H || i[86] !== q
    ? ((J = (0, E.jsxs)(et, {
        className: `min-h-0 overflow-y-auto`,
        children: [H, q],
      })),
      (i[84] = et),
      (i[85] = H),
      (i[86] = q),
      (i[87] = J))
    : (J = i[87]);
  let rt = !Xe,
    it,
    at;
  i[88] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((it = () => he(!0)),
      (at = (0, E.jsx)(s, {
        id: `libraryNext.move.newFolder`,
        defaultMessage: `New folder`,
        description: `Create a folder in the currently browsed Library move destination`,
      })),
      (i[88] = it),
      (i[89] = at))
    : ((it = i[88]), (at = i[89]));
  let Y;
  i[90] === rt
    ? (Y = i[91])
    : ((Y = (0, E.jsx)(o, {
        color: `secondary`,
        type: `button`,
        disabled: rt,
        onClick: it,
        children: at,
      })),
      (i[90] = rt),
      (i[91] = Y));
  let ot;
  i[92] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ot = (0, E.jsx)(s, {
        id: `libraryNext.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Dismiss a Library action dialog without making changes`,
      })),
      (i[92] = ot))
    : (ot = i[92]);
  let X;
  i[93] !== f || i[94] !== _
    ? ((X = (0, E.jsx)(o, {
        color: `secondary`,
        type: `button`,
        disabled: _,
        onClick: f,
        children: ot,
      })),
      (i[93] = f),
      (i[94] = _),
      (i[95] = X))
    : (X = i[95]);
  let st = !Je || _,
    ct;
  i[96] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ct = (0, E.jsx)(s, {
        id: `libraryNext.move.confirm`,
        defaultMessage: `Move here`,
        description: `Move selected Library items into the currently browsed destination folder`,
      })),
      (i[96] = ct))
    : (ct = i[96]);
  let Z;
  i[97] !== _ || i[98] !== st
    ? ((Z = (0, E.jsx)(o, {
        color: `primary`,
        loading: _,
        type: `submit`,
        disabled: st,
        children: ct,
      })),
      (i[97] = _),
      (i[98] = st),
      (i[99] = Z))
    : (Z = i[99]);
  let Q;
  i[100] !== Y || i[101] !== X || i[102] !== Z
    ? ((Q = (0, E.jsx)(a, {
        children: (0, E.jsxs)(ne, {
          className: `flex-wrap`,
          children: [Y, X, Z],
        }),
      })),
      (i[100] = Y),
      (i[101] = X),
      (i[102] = Z),
      (i[103] = Q))
    : (Q = i[103]);
  let $;
  i[104] !== Qe || i[105] !== $e || i[106] !== I || i[107] !== J || i[108] !== Q
    ? (($ = (0, E.jsxs)(Qe, {
        as: `form`,
        size: `scrollable`,
        onSubmit: $e,
        children: [I, J, Q],
      })),
      (i[104] = Qe),
      (i[105] = $e),
      (i[106] = I),
      (i[107] = J),
      (i[108] = Q),
      (i[109] = $))
    : ($ = i[109]);
  let lt;
  return (
    i[110] !== Ze || i[111] !== P || i[112] !== F || i[113] !== $
      ? ((lt = (0, E.jsx)(Ze, {
          open: !0,
          size: `wide`,
          contentProps: P,
          onOpenChange: F,
          children: $,
        })),
        (i[110] = Ze),
        (i[111] = P),
        (i[112] = F),
        (i[113] = $),
        (i[114] = lt))
      : (lt = i[114]),
    lt
  );
}
function Ee(e) {
  let { id: t } = e;
  return t;
}
function De(e) {
  let { node: t } = e;
  return t.id;
}
function Oe(e) {
  let { node: t } = e;
  return t.id;
}
function ke(e) {
  let { node: t } = e;
  return t.kind === `directory`;
}
function Ae(e) {
  let { node: t } = e;
  return t.parent_directory_id != null;
}
function je(e) {
  return (
    e != null &&
    /^external-gdrive:(?:account:[A-Za-z0-9_-]+:)?(?:root$|folder:.+)/u.test(e)
  );
}
var Me, T, E, Ne;
function Pe() {
  return (Pe = e(() => {
    ((Me = g()),
      te(),
      m(),
      (T = f()),
      c(),
      l(),
      de(),
      re(),
      _(),
      he(),
      S(),
      i(),
      b(),
      x(),
      C(),
      we(),
      v(),
      (E = p()),
      (Ne = h(Se, (e, { get: t, scope: n }) =>
        ue({
          queryKey: [
            `library-api`,
            n.value.accountId,
            n.value.userId,
            `move-destinations`,
            e,
          ],
          queryFn: async ({ signal: n }) => {
            let r = t(y),
              i =
                e === `external-gdrive:root`
                  ? await r.safeGet(`/files/library/directories/path`, {
                      parameters: { query: { directory_id: e } },
                      signal: n,
                    })
                  : void 0,
              a = pe(e, i?.items),
              o = [],
              s = new Set(),
              c;
            do {
              let t = await r.safeGet(`/files/library/nodes`, {
                parameters: {
                  query: {
                    parent_directory_id: a ?? e,
                    cursor: c,
                    include_files: !1,
                    include_saved_entities: !1,
                  },
                },
                signal: n,
              });
              if ((o.push(...t.items), je(e) || !t.cursor || s.has(t.cursor)))
                break;
              (s.add(t.cursor), (c = t.cursor));
            } while (c != null);
            return {
              items: o,
              rootDestinationId:
                a ??
                (i?.items.at(-1)?.id === e &&
                o.some(
                  (e) => e.id === `external-gdrive:collection:shared-with-me`,
                )
                  ? e
                  : null),
            };
          },
          staleTime: e === `external-gdrive:root` ? 0 : 3e4,
          refetchOnMount: e === `external-gdrive:root` ? `always` : void 0,
        }),
      )));
  }))();
}
Pe();
export { w as MoveLibraryItemsDialog };
//# sourceMappingURL=library-move-dialog-8b67eed3ace1.js.map
