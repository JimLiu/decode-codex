import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ejt as t,
  FE as n,
  GJt as r,
  GS as ee,
  IE as i,
  KJt as a,
  KS as te,
  ME as ne,
  Nin as o,
  Oin as s,
  PE as c,
  Rin as l,
  Tdt as re,
  US as ie,
  WS as u,
  YS as d,
  ZS as ae,
  ajt as oe,
  cfn as se,
  cjt as f,
  eC as ce,
  eln as le,
  f7t as p,
  jdt as ue,
  kjt as de,
  lkt as fe,
  m7t as pe,
  mkt as m,
  rz as me,
  sfn as h,
  tC as he,
  wdt as ge,
  yz as _e,
} from "./app-shared-122c56612a72.js";
import {
  C5t as ve,
  D5t as ye,
  Dz as g,
  Ez as be,
  GQ as xe,
  JQ as Se,
  Jen as Ce,
  XQ as we,
  YQ as Te,
  Yen as Ee,
  g5t as De,
  m5t as Oe,
  qQ as ke,
} from "./app-initial-69cd8dbddec5.js";
import { Hl as Ae, Ul as _, Wl as v } from "./app-primary-1a9a7a89414a.js";
function y(e) {
  let t = (0, Me.c)(141),
    { parentPageId: i, onAttached: a, onClose: s } = e,
    c = pe(r),
    d = l(),
    se;
  t[0] === c ? (se = t[1]) : ((se = () => c.get(Ce)), (t[0] = c), (t[1] = se));
  let [f] = (0, b.useState)(se),
    le;
  t[2] === c ? (le = t[3]) : ((le = () => c.get(fe)), (t[2] = c), (t[3] = le));
  let [p] = (0, b.useState)(le),
    [m, me] = (0, b.useState)(null),
    [h, he] = (0, b.useState)(``),
    [ge, ye] = (0, b.useState)(!1),
    [g, ke] = (0, b.useState)(`idle`),
    [v] = (0, b.useState)(je),
    y = (0, b.useRef)(null),
    [S, Ne] = (0, b.useState)(!1),
    Pe = (0, b.useRef)(null),
    Fe,
    Ie;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = () => () => Pe.current?.abort()),
      (Ie = []),
      (t[4] = Fe),
      (t[5] = Ie))
    : ((Fe = t[4]), (Ie = t[5])),
    (0, b.useEffect)(Fe, Ie));
  let {
      data: Le,
      isLoading: Re,
      isError: ze,
      refetch: Be,
      fetchNextPage: Ve,
      hasNextPage: He,
      isFetchingNextPage: Ue,
    } = ue(),
    C = g === `saving`,
    w = g === `creation-rejected` || g === `project-rejected`,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U,
    W,
    G;
  if (
    t[6] !== f ||
    t[7] !== S ||
    t[8] !== v ||
    t[9] !== w ||
    t[10] !== d ||
    t[11] !== a ||
    t[12] !== s ||
    t[13] !== i ||
    t[14] !== ge ||
    t[15] !== Le ||
    t[16] !== h ||
    t[17] !== C ||
    t[18] !== c ||
    t[19] !== m ||
    t[20] !== g ||
    t[21] !== p
  ) {
    j = Le?.filter((e) =>
      (e.title || e.slug).toLocaleLowerCase().includes(h.toLocaleLowerCase()),
    );
    let e;
    t[43] !== f ||
    t[44] !== S ||
    t[45] !== v ||
    t[46] !== w ||
    t[47] !== a ||
    t[48] !== i ||
    t[49] !== c ||
    t[50] !== m ||
    t[51] !== p
      ? ((e = async () => {
          if (
            Pe.current != null ||
            w ||
            m == null ||
            f == null ||
            !c.get(_e) ||
            c.get(Ce) !== f ||
            c.get(fe) !== p
          )
            return;
          let e = new AbortController();
          Pe.current = e;
          let t = Ee(c, f, p),
            n = AbortSignal.any([e.signal, t.signal]),
            r = async (e) => {
              (n.throwIfAborted(),
                await c.get(be).mutateAsync({ kind: `page`, id: e }),
                n.throwIfAborted(),
                ke(`full`));
            };
          (ke(`saving`),
            await Promise.resolve()
              .then(async () => {
                if ((n.throwIfAborted(), S && y.current != null)) {
                  await r(y.current);
                  return;
                }
                if (y.current == null) {
                  i != null && xe(c, i);
                  let e = await c.get(De).mutateAsync({
                    accountId: f,
                    requestBody: {
                      idempotency_key: v,
                      site_project_id: m.id,
                      parent_page_id: i,
                      title: m.title || m.slug,
                      initial_blocks: [],
                    },
                    signal: n,
                  });
                  (n.throwIfAborted(),
                    (y.current = e.metadata.page_id),
                    Oe(c, f, e));
                }
                if ((n.throwIfAborted(), !c.get(_e)))
                  throw Error(`site_page_attachments_disabled`);
                await oe
                  .safePut(`/wham/sites/space/{page_id}`, {
                    parameters: { path: { page_id: y.current } },
                    requestBody: { project_id: m.id },
                    expectedErrorStatuses: [400, 403, 404, 409, 503],
                    signal: n,
                  })
                  .finally(() => {
                    re(c.queryClient, [m.id]);
                  });
                let e = y.current;
                if (e == null) return;
                let t = await ve(c, e, {
                  includeParentMetadata: !0,
                  accountId: f,
                  userId: p,
                  signal: n,
                });
                (n.throwIfAborted(),
                  Oe(c, f, t),
                  t.metadata.site_project_id === m.id ? a(e) : ke(`failed`));
              })
              .catch(async (e) => {
                if (!n.aborted) {
                  if (y.current == null && Se(e)) {
                    ke(
                      c.get(Te, i) === `project`
                        ? `project-rejected`
                        : `creation-rejected`,
                    );
                    return;
                  }
                  if (
                    e instanceof de &&
                    e.errorCode === `site_attachment_limit_reached` &&
                    y.current != null
                  ) {
                    Ne(!0);
                    try {
                      await r(y.current);
                      return;
                    } catch {}
                  }
                  ke(`failed`);
                }
              })
              .finally(() => {
                (t.stop(), (Pe.current = null));
              }));
        }),
        (t[43] = f),
        (t[44] = S),
        (t[45] = v),
        (t[46] = w),
        (t[47] = a),
        (t[48] = i),
        (t[49] = c),
        (t[50] = m),
        (t[51] = p),
        (t[52] = e))
      : (e = t[52]);
    let n = e;
    ((A = ae),
      (R = !0),
      (z = `compact`),
      t[53] !== s || t[54] !== C
        ? ((B = (e) => {
            !e && !C && s();
          }),
          (t[53] = s),
          (t[54] = C),
          (t[55] = B))
        : (B = t[55]),
      (k = ie),
      (P = `form`),
      (F = `select-none`),
      t[56] === n
        ? (I = t[57])
        : ((I = (e) => {
            (e.preventDefault(), n());
          }),
          (t[56] = n),
          (t[57] = I)),
      t[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, x.jsx)(te, {
            children: (0, x.jsx)(ee, {
              title: (0, x.jsx)(ce, {
                className: `contents`,
                children: (0, x.jsx)(o, {
                  id: `codex.space.sitePage.attach.title`,
                  defaultMessage: `Add existing Site`,
                  description: `Title of the dialog for adding a Site the user owns as a child Page in a Space`,
                }),
              }),
              subtitle: (0, x.jsx)(o, {
                id: `codex.space.sitePage.attach.sharing`,
                defaultMessage: `Page viewers can open this Site. Existing Site sharing stays in place`,
                description: `Explains that Page permissions add Site viewing while existing Site sharing remains valid`,
              }),
            }),
          })),
          (t[58] = L))
        : (L = t[58]),
      (O = te),
      (D = Ae),
      (W = ge),
      (G = ye),
      (M = g !== `idle`));
    let r = g !== `idle`,
      l;
    (t[59] === m
      ? (l = t[60])
      : ((l =
          m == null
            ? (0, x.jsx)(o, {
                id: `codex.space.sitePage.attach.select`,
                defaultMessage: `Select a Site`,
                description: `Opens the list of owned Sites that can be added to the Space`,
              })
            : m.title || m.slug),
        (t[59] = m),
        (t[60] = l)),
      t[61] !== r || t[62] !== l
        ? ((N = (0, x.jsx)(ne, {
            color: `outline`,
            type: `button`,
            disabled: r,
            children: l,
          })),
          (t[61] = r),
          (t[62] = l),
          (t[63] = N))
        : (N = t[63]),
      (E = _.Root),
      t[64] === d
        ? (H = t[65])
        : ((H = d.formatMessage({
            id: `codex.space.sitePage.attach.sites`,
            defaultMessage: `Your Sites`,
            description: `Accessible label for the owned Sites picker`,
          })),
          (t[64] = d),
          (t[65] = H)));
    let u;
    (t[66] === d
      ? (u = t[67])
      : ((u = d.formatMessage({
          id: `codex.space.sitePage.attach.search`,
          defaultMessage: `Search Sites`,
          description: `Searches the loaded owned Sites in the attachment picker`,
        })),
        (t[66] = d),
        (t[67] = u)),
      t[68] !== h || t[69] !== u
        ? ((U = (0, x.jsx)(_.Input, {
            value: h,
            onValueChange: he,
            placeholder: u,
          })),
          (t[68] = h),
          (t[69] = u),
          (t[70] = U))
        : (U = t[70]),
      (T = _.List),
      (V = j?.map((e) =>
        (0, x.jsxs)(
          _.Item,
          {
            value: e.id,
            disabled: e.status !== `active` || e.auth_client_id == null,
            onSelect: () => {
              (me(e), ye(!1));
            },
            children: [
              (0, x.jsx)(`div`, { children: e.title || e.slug }),
              e.auth_client_id == null
                ? (0, x.jsx)(`div`, {
                    className: `text-xs text-tertiary`,
                    children: (0, x.jsx)(o, {
                      id: `codex.space.sitePage.attach.publishFirst`,
                      defaultMessage: `Publish once to add to Space`,
                      description: `Explains why a legacy Site cannot be attached until its first publication creates its sign-in identity. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                    }),
                  })
                : null,
            ],
          },
          e.id,
        ),
      )),
      (t[6] = f),
      (t[7] = S),
      (t[8] = v),
      (t[9] = w),
      (t[10] = d),
      (t[11] = a),
      (t[12] = s),
      (t[13] = i),
      (t[14] = ge),
      (t[15] = Le),
      (t[16] = h),
      (t[17] = C),
      (t[18] = c),
      (t[19] = m),
      (t[20] = g),
      (t[21] = p),
      (t[22] = T),
      (t[23] = E),
      (t[24] = D),
      (t[25] = O),
      (t[26] = k),
      (t[27] = A),
      (t[28] = j),
      (t[29] = M),
      (t[30] = N),
      (t[31] = P),
      (t[32] = F),
      (t[33] = I),
      (t[34] = L),
      (t[35] = R),
      (t[36] = z),
      (t[37] = B),
      (t[38] = V),
      (t[39] = H),
      (t[40] = U),
      (t[41] = W),
      (t[42] = G));
  } else
    ((T = t[22]),
      (E = t[23]),
      (D = t[24]),
      (O = t[25]),
      (k = t[26]),
      (A = t[27]),
      (j = t[28]),
      (M = t[29]),
      (N = t[30]),
      (P = t[31]),
      (F = t[32]),
      (I = t[33]),
      (L = t[34]),
      (R = t[35]),
      (z = t[36]),
      (B = t[37]),
      (V = t[38]),
      (H = t[39]),
      (U = t[40]),
      (W = t[41]),
      (G = t[42]));
  let K;
  t[71] !== Ue || t[72] !== Re
    ? ((K = Re || Ue ? (0, x.jsx)(n, {}) : null),
      (t[71] = Ue),
      (t[72] = Re),
      (t[73] = K))
    : (K = t[73]);
  let q;
  t[74] === j?.length
    ? (q = t[75])
    : ((q =
        j?.length === 0
          ? (0, x.jsx)(_.Item, {
              disabled: !0,
              value: `no-sites`,
              children: (0, x.jsx)(o, {
                id: `codex.space.sitePage.attach.empty`,
                defaultMessage: `No Sites found`,
                description: `The loaded owned Sites do not contain a match for the attachment picker search`,
              }),
            })
          : null),
      (t[74] = j?.length),
      (t[75] = q));
  let J;
  t[76] !== ze || t[77] !== Be
    ? ((J = ze
        ? (0, x.jsx)(_.Action, {
            onClick: () => void Be(),
            children: (0, x.jsx)(o, {
              id: `codex.space.sitePage.attach.loadRetry`,
              defaultMessage: `Try loading Sites again`,
              description: `Retries listing owned Sites after the attachment picker request fails`,
            }),
          })
        : null),
      (t[76] = ze),
      (t[77] = Be),
      (t[78] = J))
    : (J = t[78]);
  let Y;
  t[79] !== Ve || t[80] !== He || t[81] !== Ue
    ? ((Y =
        He && !Ue
          ? (0, x.jsx)(_.Action, {
              onClick: () => void Ve(),
              children: (0, x.jsx)(o, {
                id: `codex.space.sitePage.attach.more`,
                defaultMessage: `Load more Sites`,
                description: `Loads the next page of owned Sites in the attachment picker`,
              }),
            })
          : null),
      (t[79] = Ve),
      (t[80] = He),
      (t[81] = Ue),
      (t[82] = Y))
    : (Y = t[82]);
  let X;
  t[83] !== T ||
  t[84] !== K ||
  t[85] !== q ||
  t[86] !== J ||
  t[87] !== Y ||
  t[88] !== V
    ? ((X = (0, x.jsxs)(T, { children: [V, K, q, J, Y] })),
      (t[83] = T),
      (t[84] = K),
      (t[85] = q),
      (t[86] = J),
      (t[87] = Y),
      (t[88] = V),
      (t[89] = X))
    : (X = t[89]);
  let Z;
  t[90] !== E || t[91] !== X || t[92] !== H || t[93] !== U
    ? ((Z = (0, x.jsxs)(E, { label: H, children: [U, X] })),
      (t[90] = E),
      (t[91] = X),
      (t[92] = H),
      (t[93] = U),
      (t[94] = Z))
    : (Z = t[94]);
  let Q;
  t[95] !== D ||
  t[96] !== M ||
  t[97] !== N ||
  t[98] !== Z ||
  t[99] !== W ||
  t[100] !== G
    ? ((Q = (0, x.jsx)(D, {
        open: W,
        onOpenChange: G,
        disabled: M,
        triggerButton: N,
        children: Z,
      })),
      (t[95] = D),
      (t[96] = M),
      (t[97] = N),
      (t[98] = Z),
      (t[99] = W),
      (t[100] = G),
      (t[101] = Q))
    : (Q = t[101]);
  let We;
  t[102] !== w || t[103] !== g
    ? ((We = w
        ? (0, x.jsx)(`p`, {
            className: `text-danger select-none`,
            role: `alert`,
            children:
              g === `project-rejected`
                ? (0, x.jsx)(o, { ...we.project })
                : (0, x.jsx)(o, {
                    id: `codex.space.sitePage.attach.creationRejected`,
                    defaultMessage: `Couldn’t add this Site here. Choose a different Space.`,
                    description: `The server rejected creating a new Page for the selected Site, so this dialog cannot retry creation in the same destination. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  }),
          })
        : null),
      (t[102] = w),
      (t[103] = g),
      (t[104] = We))
    : (We = t[104]);
  let Ge;
  t[105] !== S || t[106] !== g
    ? ((Ge =
        g === `failed`
          ? (0, x.jsx)(`p`, {
              className: `text-danger select-none`,
              role: `alert`,
              children: S
                ? (0, x.jsx)(o, {
                    id: `codex.space.sitePage.attach.cleanupFailed`,
                    defaultMessage: `This Site has reached its Page attachment limit. Try again to archive the unused Page.`,
                    description: `Retries cleanup of the same uncommitted Page after attachment capacity rejection`,
                  })
                : (0, x.jsx)(o, {
                    id: `codex.space.sitePage.attach.failed`,
                    defaultMessage: `Couldn’t add Site. Try again to finish adding the same Site.`,
                    description: `Attachment failed; retry uses the same selected Site and keyed new Page`,
                  }),
            })
          : null),
      (t[105] = S),
      (t[106] = g),
      (t[107] = Ge))
    : (Ge = t[107]);
  let $;
  t[108] === g
    ? ($ = t[109])
    : (($ =
        g === `full`
          ? (0, x.jsx)(`p`, {
              role: `alert`,
              children: (0, x.jsx)(o, {
                id: `codex.space.sitePage.attach.full`,
                defaultMessage: `This Site has reached its Page attachment limit. The new Page was archived.`,
                description: `Explains terminal attachment capacity rejection and cleanup of the new Page`,
              }),
            })
          : null),
      (t[108] = g),
      (t[109] = $));
  let Ke;
  t[110] !== O || t[111] !== Q || t[112] !== We || t[113] !== Ge || t[114] !== $
    ? ((Ke = (0, x.jsxs)(O, { children: [Q, We, Ge, $] })),
      (t[110] = O),
      (t[111] = Q),
      (t[112] = We),
      (t[113] = Ge),
      (t[114] = $),
      (t[115] = Ke))
    : (Ke = t[115]);
  let qe;
  t[116] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = (0, x.jsx)(o, {
        id: `codex.space.sitePage.attach.cancel`,
        defaultMessage: `Cancel`,
        description: `Closes the Site attachment dialog`,
      })),
      (t[116] = qe))
    : (qe = t[116]);
  let Je;
  t[117] !== s || t[118] !== C
    ? ((Je = (0, x.jsx)(ne, {
        color: `secondary`,
        type: `button`,
        disabled: C,
        onClick: s,
        children: qe,
      })),
      (t[117] = s),
      (t[118] = C),
      (t[119] = Je))
    : (Je = t[119]);
  let Ye = m == null || C || g === `full` || w,
    Xe;
  t[120] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (0, x.jsx)(o, {
        id: `codex.space.sitePage.attach.add`,
        defaultMessage: `Add Site`,
        description: `Creates a dedicated child Page for the selected existing Site`,
      })),
      (t[120] = Xe))
    : (Xe = t[120]);
  let Ze;
  t[121] !== C || t[122] !== Ye
    ? ((Ze = (0, x.jsx)(ne, {
        type: `submit`,
        disabled: Ye,
        loading: C,
        children: Xe,
      })),
      (t[121] = C),
      (t[122] = Ye),
      (t[123] = Ze))
    : (Ze = t[123]);
  let Qe;
  t[124] !== Je || t[125] !== Ze
    ? ((Qe = (0, x.jsx)(te, {
        children: (0, x.jsxs)(u, { children: [Je, Ze] }),
      })),
      (t[124] = Je),
      (t[125] = Ze),
      (t[126] = Qe))
    : (Qe = t[126]);
  let $e;
  t[127] !== k ||
  t[128] !== P ||
  t[129] !== F ||
  t[130] !== I ||
  t[131] !== L ||
  t[132] !== Ke ||
  t[133] !== Qe
    ? (($e = (0, x.jsxs)(k, {
        as: P,
        className: F,
        onSubmit: I,
        children: [L, Ke, Qe],
      })),
      (t[127] = k),
      (t[128] = P),
      (t[129] = F),
      (t[130] = I),
      (t[131] = L),
      (t[132] = Ke),
      (t[133] = Qe),
      (t[134] = $e))
    : ($e = t[134]);
  let et;
  return (
    t[135] !== A ||
    t[136] !== R ||
    t[137] !== z ||
    t[138] !== B ||
    t[139] !== $e
      ? ((et = (0, x.jsx)(A, {
          open: R,
          size: z,
          onOpenChange: B,
          children: $e,
        })),
        (t[135] = A),
        (t[136] = R),
        (t[137] = z),
        (t[138] = B),
        (t[139] = $e),
        (t[140] = et))
      : (et = t[140]),
    et
  );
}
function je() {
  return crypto.randomUUID();
}
var Me, b, x;
function S() {
  return (S = e(() => {
    ((Me = h()),
      p(),
      (b = se()),
      s(),
      ge(),
      m(),
      c(),
      v(),
      he(),
      d(),
      i(),
      g(),
      me(),
      ye(),
      a(),
      f(),
      t(),
      ke(),
      (x = le()));
  }))();
}
S();
export { y as AttachSiteDialog };
//# sourceMappingURL=attach-site-dialog-c712b3817224.js.map
