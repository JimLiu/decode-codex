import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as n,
  Ey as r,
  Fy as i,
  GJt as a,
  KJt as o,
  KS as ee,
  ME as s,
  N6 as te,
  Nin as c,
  Ny as ne,
  Oin as re,
  PE as l,
  Rin as ie,
  Ty as ae,
  YS as u,
  _7t as oe,
  cC as d,
  cfn as f,
  eln as p,
  f7t as m,
  kAt as h,
  m7t as se,
  mtt as ce,
  oC as le,
  pC as g,
  q7 as ue,
  sfn as de,
  vtt as _,
  y7t as fe,
} from "./app-shared-122c56612a72.js";
import {
  D5t as v,
  J$t as pe,
  Q5t as me,
  XFt as y,
  YFt as he,
  Yen as ge,
  Yln as _e,
  h5t as ve,
  iO as b,
  nZt as x,
  q$t as ye,
  qln as be,
  rO as xe,
  s7t as Se,
  tZt as Ce,
} from "./app-initial-69cd8dbddec5.js";
import { i as S, r as we } from "./team-dialogs-2232421f0684.js";
import { n as C, r as Te, t as Ee } from "./availability-92d422dc61d1.js";
import { n as De, r as Oe, t as w } from "./state-d61d121cdc33.js";
function T(e) {
  let t = (0, Le.c)(91),
    { accountId: r, team: i, onClose: o, mode: re } = e,
    l = re === void 0 ? `setup` : re,
    u = se(a),
    f = oe(Te, r),
    p = ie(),
    m = (0, D.useId)(),
    [h, g] = (0, D.useState)(!1),
    { data: de, error: _, isLoading: v, refetch: pe } = fe(Se),
    [y, _e] = (0, D.useState)(``),
    [b, x] = (0, D.useState)(null),
    S;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = []), (t[0] = S))
    : (S = t[0]);
  let [C, w] = (0, D.useState)(S),
    T;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = []), (t[1] = T))
    : (T = t[1]);
  let [E, k] = (0, D.useState)(T),
    [A] = (0, D.useState)(
      l === `manage` && i.team_space_status === `available`
        ? (i.team_space_id ?? ``)
        : ``,
    ),
    [j, M] = (0, D.useState)(A),
    [N, Be] = (0, D.useState)(A),
    P;
  t[2] !== r || t[3] !== i.id
    ? ((P = { accountId: r, teamId: i.id }),
      (t[2] = r),
      (t[3] = i.id),
      (t[4] = P))
    : (P = t[4]);
  let Ve = l === `manage`,
    F;
  t[5] === Ve ? (F = t[6]) : ((F = { enabled: Ve }), (t[5] = Ve), (t[6] = F));
  let {
      data: He,
      error: I,
      isLoading: L,
      refetch: Ue,
      hasNextPage: We,
      fetchNextPage: Ge,
      isFetchingNextPage: Ke,
    } = oe(De, P, F),
    qe = A !== `` && i.team_space_status === `available`,
    Je;
  t[7] === qe
    ? (Je = t[8])
    : ((Je = { enabled: qe }), (t[7] = qe), (t[8] = Je));
  let { data: Ye, isLoading: R, error: z, refetch: Xe } = oe(me, A, Je),
    B =
      l === `manage`
        ? (0, Re.default)(
            [...(He ?? []), ...(Ye != null && !Ye.deleted_at ? [Ye] : [])],
            `id`,
          )
        : [],
    Ze;
  t[9] === A
    ? (Ze = t[10])
    : ((Ze = (e, t) => Number(t.id === A) - Number(e.id === A)),
      (t[9] = A),
      (t[10] = Ze));
  let V = (0, Re.default)([...B, ...E], `id`).sort(Ze),
    Qe;
  if (t[11] !== C || t[12] !== j) {
    let e;
    (t[14] === j
      ? (e = t[15])
      : ((e = (e) => e.key === j), (t[14] = j), (t[15] = e)),
      (Qe = C.find(e)),
      (t[11] = C),
      (t[12] = j),
      (t[13] = Qe));
  } else Qe = t[13];
  let $e = Qe,
    H = V.some((e) => e.id === j) ? j : A || E[0]?.id || ``;
  $e != null && (H = $e.space?.id ?? $e.key);
  let [U, et] = (0, D.useState)(Ie),
    tt = E.filter(
      (e) => Ee(e, f) && !U.has(e.id) && !B.some((t) => t.id === e.id),
    ),
    nt = y.trim().toLocaleLowerCase(),
    rt = (de?.items ?? []).filter(
      (e) =>
        Ee(e, f) &&
        !U.has(e.id) &&
        !V.some((t) => t.id === e.id) &&
        !C.some((t) => t.space?.id === e.id) &&
        e.name.toLocaleLowerCase().includes(nt),
    ),
    W;
  if (t[16] !== C || t[17] !== U) {
    let e;
    (t[19] === U
      ? (e = t[20])
      : ((e = (e) => e.space == null || !U.has(e.space.id)),
        (t[19] = U),
        (t[20] = e)),
      (W = C.filter(e)),
      (t[16] = C),
      (t[17] = U),
      (t[18] = W));
  } else W = t[18];
  let G = W,
    K = tt.length + G.length,
    it;
  t[21] !== b || t[22] !== f.drive
    ? ((it = () => {
        let e = b?.trim();
        !f.drive ||
          !e ||
          e.length > 50 ||
          (w((t) => [...t, { key: crypto.randomUUID(), name: e }]),
          x(null),
          _e(``),
          g(!1));
      }),
      (t[21] = b),
      (t[22] = f.drive),
      (t[23] = it))
    : (it = t[23]);
  let at = it,
    q;
  t[24] === b
    ? (q = t[25])
    : ((q = {
        onEscapeKeyDown: (e) => {
          b != null && (e.preventDefault(), x(null), g(!0));
        },
      }),
      (t[24] = b),
      (t[25] = q));
  let ot, st;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ot = (0, O.jsx)(c, {
        id: `teams.spaces.setup.title`,
        defaultMessage: `Add spaces`,
        description: `Title of the dialog for choosing Spaces shared with a team. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
      })),
      (st = (0, O.jsx)(c, {
        id: `teams.spaces.setup.descriptionWithGuidance`,
        defaultMessage: `Bring your team’s work together in Spaces. Set a Team Space to guide tasks with shared agent instructions.`,
        description: `Explains the benefit of connecting shared Spaces to a team and how the selected Team Space provides shared agent instructions for the team's tasks. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
      })),
      (t[26] = ot),
      (t[27] = st))
    : ((ot = t[26]), (st = t[27]));
  let J, Y;
  t[28] === l
    ? ((J = t[29]), (Y = t[30]))
    : ((J =
        l === `manage`
          ? (0, O.jsx)(c, {
              id: `teams.spaces.manage.save`,
              defaultMessage: `Save changes`,
              description: `Saves newly shared Spaces and the Team Space selection`,
            })
          : (0, O.jsx)(c, {
              id: `teams.spaces.setup.finish`,
              defaultMessage: `Add`,
              description: `Saves the selected Spaces and completes team setup`,
            })),
      (Y =
        l === `manage`
          ? (0, O.jsx)(c, {
              id: `teams.spaces.manage.cancel`,
              defaultMessage: `Cancel`,
              description: `Closes the shared Spaces dialog without saving pending changes`,
            })
          : (0, O.jsx)(c, {
              id: `teams.spaces.setup.skip`,
              defaultMessage: `Skip`,
              description: `Completes team setup without sharing any more Spaces`,
            })),
      (t[28] = l),
      (t[29] = J),
      (t[30] = Y));
  let X;
  t[31] === K
    ? (X = t[32])
    : ((X =
        K > 50
          ? n({
              id: `teams.spaces.save.tooMany`,
              defaultMessage: `Choose up to 50 new Spaces at a time`,
              description: `The team Space save endpoint accepts at most 50 new Space shares in a single save. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
            })
          : void 0),
      (t[31] = K),
      (t[32] = X));
  let Z;
  t[33] !== r ||
  t[34] !== _ ||
  t[35] !== v ||
  t[36] !== l ||
  t[37] !== b ||
  t[38] !== tt ||
  t[39] !== K ||
  t[40] !== G ||
  t[41] !== N ||
  t[42] !== u ||
  t[43] !== et ||
  t[44] !== I ||
  t[45] !== L ||
  t[46] !== f.drive ||
  t[47] !== i.id ||
  t[48] !== H ||
  t[49] !== z ||
  t[50] !== R
    ? ((Z =
        b != null ||
        K > 50 ||
        (G.length > 0 && !f.drive) ||
        v ||
        _ != null ||
        R ||
        z != null ||
        (l === `manage` && (L || I != null))
          ? void 0
          : async () => {
              if (K === 0 && H === N) return;
              let e = ge(u, r),
                t = (
                  await Promise.allSettled(
                    G.map(async (t) => {
                      e.signal.throwIfAborted();
                      let n =
                        t.space ??
                        (await u.get(ve).mutateAsync({
                          requestBody: { name: t.name },
                          signal: e.signal,
                        }));
                      return (
                        e.signal.throwIfAborted(),
                        w((e) =>
                          e.map((e) =>
                            e.key === t.key ? { ...e, space: n } : e,
                          ),
                        ),
                        { key: t.key, id: n.id }
                      );
                    }),
                  ).finally(() => e.stop())
                ).map(Fe),
                n = t.find((e) => e.key === H)?.id ?? H,
                a = await u.get(Oe).mutateAsync({
                  accountId: r,
                  teamId: i.id,
                  changes: {
                    add_space_ids: [...tt.map(Pe), ...t.map(Ne)],
                    ...(n === N ? {} : { team_space_id: n || null }),
                  },
                });
              if (
                (et((e) => new Set([...e, ...a.spaces.filter(Me).map(je)])),
                a.primary.status === `updated` &&
                  Be(a.primary.team_space_id ?? ``),
                a.spaces.some(Ae) || a.primary.status === `failed`)
              )
                throw new ze(a);
            }),
      (t[33] = r),
      (t[34] = _),
      (t[35] = v),
      (t[36] = l),
      (t[37] = b),
      (t[38] = tt),
      (t[39] = K),
      (t[40] = G),
      (t[41] = N),
      (t[42] = u),
      (t[43] = et),
      (t[44] = I),
      (t[45] = L),
      (t[46] = f.drive),
      (t[47] = i.id),
      (t[48] = H),
      (t[49] = z),
      (t[50] = R),
      (t[51] = Z))
    : (Z = t[51]);
  let Q;
  t[52] !== _ ||
  t[53] !== B ||
  t[54] !== Ge ||
  t[55] !== We ||
  t[56] !== A ||
  t[57] !== p ||
  t[58] !== Ke ||
  t[59] !== v ||
  t[60] !== l ||
  t[61] !== b ||
  t[62] !== C ||
  t[63] !== K ||
  t[64] !== h ||
  t[65] !== j ||
  t[66] !== nt ||
  t[67] !== pe ||
  t[68] !== Ue ||
  t[69] !== Xe ||
  t[70] !== y ||
  t[71] !== m ||
  t[72] !== V ||
  t[73] !== I ||
  t[74] !== U ||
  t[75] !== L ||
  t[76] !== f.drive ||
  t[77] !== rt ||
  t[78] !== at ||
  t[79] !== H ||
  t[80] !== z ||
  t[81] !== R
    ? ((Q = (e) =>
        (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsxs)(ee, {
              children: [
                _ != null || z != null || (l === `manage` && I != null)
                  ? (0, O.jsx)(Ce, {
                      type: `error`,
                      content: (0, O.jsx)(c, {
                        id: `teams.spaces.catalog.error`,
                        defaultMessage: `Couldn’t load Spaces`,
                        description: `Error loading selectable Spaces. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                      }),
                      primaryCtaText: (0, O.jsx)(c, {
                        id: `teams.spaces.retry`,
                        defaultMessage: `Retry`,
                        description: `Retries loading Spaces`,
                      }),
                      onPrimaryCtaClick: () => {
                        (pe(), A !== `` && Xe(), l === `manage` && Ue());
                      },
                    })
                  : null,
                v || R || (l === `manage` && L)
                  ? (0, O.jsx)(xe, {
                      children: (0, O.jsx)(c, {
                        id: `teams.spaces.loading`,
                        defaultMessage: `Loading Spaces…`,
                        description: `Shown while the team’s Spaces are loading. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                      }),
                    })
                  : null,
                (0, O.jsxs)(ae, {
                  className: `max-h-96 overflow-y-auto`,
                  children: [
                    V.map((t) => {
                      let n = U.has(t.id) || B.some((e) => e.id === t.id);
                      return (0, O.jsx)(
                        ne,
                        {
                          icon: (0, O.jsx)(ye, {
                            spaceId: t.id,
                            symbol: t.symbol,
                            size: 20,
                          }),
                          label: (0, O.jsx)(`span`, {
                            className: `block truncate`,
                            title: t.name,
                            children: t.name,
                          }),
                          control: (0, O.jsxs)(`div`, {
                            className: `flex items-center gap-2 select-none`,
                            children: [
                              H === t.id
                                ? (0, O.jsx)(he, {
                                    variant: `outline`,
                                    children: (0, O.jsx)(c, {
                                      id: `teams.spaces.primary`,
                                      defaultMessage: `Team Space`,
                                      description: `Badge identifying the primary Space whose instructions are used by the team's automations. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                                    }),
                                  })
                                : (0, O.jsx)(s, {
                                    color: `ghostSecondary`,
                                    size: `compact`,
                                    type: `button`,
                                    disabled: e || R || z != null,
                                    "aria-label": p.formatMessage(
                                      {
                                        id: `teams.spaces.makePrimaryLabel`,
                                        defaultMessage: `Set {space} as Team Space`,
                                        description: `Accessible label for choosing a team's primary Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                                      },
                                      { space: t.name },
                                    ),
                                    onClick: () => M(t.id),
                                    children: (0, O.jsx)(c, {
                                      id: `teams.spaces.makePrimary`,
                                      defaultMessage: `Set Team Space`,
                                      description: `Chooses this Space as the primary Space for the team. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                                    }),
                                  }),
                              n
                                ? null
                                : (0, O.jsx)(s, {
                                    color: `ghostSecondary`,
                                    size: `compact`,
                                    uniform: !0,
                                    type: `button`,
                                    disabled: e,
                                    "aria-label": p.formatMessage(
                                      {
                                        id: `teams.spaces.removeSelection`,
                                        defaultMessage: `Remove {space}`,
                                        description: `Removes a pending Space from the team's selection without deleting it`,
                                      },
                                      { space: t.name },
                                    ),
                                    onClick: () => {
                                      (k((e) => e.filter((e) => e.id !== t.id)),
                                        H === t.id && M(``));
                                    },
                                    children: (0, O.jsx)(ce, {}),
                                  }),
                            ],
                          }),
                        },
                        t.id,
                      );
                    }),
                    C.filter((e) => !B.some((t) => t.id === e.space?.id)).map(
                      (t) =>
                        (0, O.jsx)(
                          ne,
                          {
                            icon: (0, O.jsx)(te, {}),
                            label: (0, O.jsx)(`span`, {
                              className: `block truncate`,
                              title: t.name,
                              children: t.name,
                            }),
                            control: (0, O.jsxs)(`div`, {
                              className: `flex items-center gap-2 select-none`,
                              children: [
                                H === (t.space?.id ?? t.key)
                                  ? (0, O.jsx)(he, {
                                      variant: `outline`,
                                      children: (0, O.jsx)(c, {
                                        id: `teams.spaces.primary`,
                                        defaultMessage: `Team Space`,
                                        description: `Badge identifying the primary Space whose instructions are used by the team's automations. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                                      }),
                                    })
                                  : (0, O.jsx)(s, {
                                      color: `ghostSecondary`,
                                      size: `compact`,
                                      type: `button`,
                                      disabled: e || R || z != null,
                                      "aria-label": p.formatMessage(
                                        {
                                          id: `teams.spaces.makePrimaryLabel`,
                                          defaultMessage: `Set {space} as Team Space`,
                                          description: `Accessible label for choosing a team's primary Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                                        },
                                        { space: t.name },
                                      ),
                                      onClick: () => M(t.key),
                                      children: (0, O.jsx)(c, {
                                        id: `teams.spaces.makePrimary`,
                                        defaultMessage: `Set Team Space`,
                                        description: `Chooses this Space as the primary Space for the team. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                                      }),
                                    }),
                                t.space == null || !U.has(t.space.id)
                                  ? (0, O.jsx)(s, {
                                      color: `ghostSecondary`,
                                      size: `compact`,
                                      uniform: !0,
                                      type: `button`,
                                      disabled: e,
                                      "aria-label": p.formatMessage(
                                        {
                                          id: `teams.spaces.removeSelection`,
                                          defaultMessage: `Remove {space}`,
                                          description: `Removes a pending Space from the team's selection without deleting it`,
                                        },
                                        { space: t.name },
                                      ),
                                      onClick: () => {
                                        (j === t.key && M(``),
                                          w((e) =>
                                            e.filter((e) => e.key !== t.key),
                                          ));
                                      },
                                      children: (0, O.jsx)(ce, {}),
                                    })
                                  : null,
                              ],
                            }),
                          },
                          t.key,
                        ),
                    ),
                    (0, O.jsx)(ne, {
                      label: (0, O.jsx)(c, {
                        id: `teams.spaces.chooseExisting`,
                        defaultMessage: `Add an existing space or create a new one`,
                        description: `Explains how to add a Space to the team. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                      }),
                      control: (0, O.jsxs)(le, {
                        disabled:
                          e ||
                          b != null ||
                          v ||
                          _ != null ||
                          (l === `manage` && (L || I != null)),
                        open: h,
                        onOpenChange: g,
                        onCloseAutoFocus: (e) => {
                          b != null && e.preventDefault();
                        },
                        align: `end`,
                        contentWidth: `menu`,
                        contentMaxHeight: `tall`,
                        triggerButton: (0, O.jsxs)(s, {
                          color: `secondary`,
                          size: `compact`,
                          type: `button`,
                          children: [
                            (0, O.jsx)(ue, {}),
                            (0, O.jsx)(c, {
                              id: `teams.spaces.addSpace`,
                              defaultMessage: `Add space`,
                              description: `Opens the picker to add a Space to the team. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                            }),
                          ],
                        }),
                        children: [
                          (0, O.jsx)(d.SearchInput, {
                            id: m,
                            autoFocus: !0,
                            sticky: !0,
                            "aria-label": p.formatMessage({
                              id: `teams.spaces.search`,
                              defaultMessage: `Search Spaces`,
                              description: `Accessible label for searching the Space picker. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                            }),
                            placeholder: p.formatMessage({
                              id: `teams.spaces.setup.searchPlaceholder`,
                              defaultMessage: `Search Spaces`,
                              description: `Search placeholder in the team setup Space picker. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                            }),
                            value: y,
                            onChange: (e) => _e(e.currentTarget.value),
                          }),
                          (0, O.jsxs)(d.Section, {
                            children: [
                              rt.map((t) =>
                                (0, O.jsx)(
                                  d.Item,
                                  {
                                    disabled: e || K >= 50,
                                    leftIcon: (0, O.jsx)(ye, {
                                      spaceId: t.id,
                                      symbol: t.symbol,
                                      size: 16,
                                    }),
                                    onSelect: (e) => {
                                      (e.preventDefault(),
                                        document.getElementById(m)?.focus(),
                                        k((e) => [...e, t]),
                                        H === `` && M(t.id));
                                    },
                                    children: t.name,
                                  },
                                  t.id,
                                ),
                              ),
                              rt.length === 0 &&
                              nt !== `` &&
                              !v &&
                              _ == null &&
                              (l === `setup` || (!L && I == null && !We))
                                ? (0, O.jsx)(d.Message, {
                                    compact: !0,
                                    children: (0, O.jsx)(c, {
                                      id: `teams.spaces.catalog.empty`,
                                      defaultMessage: `No matching Spaces`,
                                      description: `Empty Space picker search results. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                                    }),
                                  })
                                : null,
                            ],
                          }),
                          l === `manage` && We
                            ? (0, O.jsx)(d.Item, {
                                disabled: Ke,
                                onSelect: (e) => {
                                  (e.preventDefault(),
                                    Ge({ cancelRefetch: !1 }));
                                },
                                children: (0, O.jsx)(c, {
                                  id: `teams.spaces.more`,
                                  defaultMessage: `Load more`,
                                  description: `Loads more Spaces shared with a team`,
                                }),
                              })
                            : null,
                          f.drive
                            ? (0, O.jsxs)(O.Fragment, {
                                children: [
                                  (0, O.jsx)(d.Separator, {}),
                                  (0, O.jsx)(d.Item, {
                                    LeftIcon: ue,
                                    disabled: e || K >= 50,
                                    onSelect: () => x(y.trim().slice(0, 50)),
                                    children: y.trim()
                                      ? (0, O.jsx)(c, {
                                          id: `teams.spaces.create.named`,
                                          defaultMessage: `Create “{name}”`,
                                          description: `Opens the new Space name step with the search text`,
                                          values: { name: y.trim() },
                                        })
                                      : (0, O.jsx)(c, {
                                          id: `teams.spaces.create`,
                                          defaultMessage: `Create space`,
                                          description: `Opens the new Space name step in the team sharing picker. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                                        }),
                                  }),
                                ],
                              })
                            : null,
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
            b == null
              ? null
              : (0, O.jsx)(ee, {
                  children: (0, O.jsxs)(`div`, {
                    className: `flex flex-col gap-3`,
                    children: [
                      (0, O.jsxs)(`label`, {
                        className: `flex flex-col gap-2 text-sm`,
                        children: [
                          (0, O.jsx)(c, {
                            id: `teams.spaces.create.name`,
                            defaultMessage: `Space name`,
                            description: `Label for the name of a new Space in the team dialog. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                          }),
                          (0, O.jsx)(be, {
                            autoFocus: !0,
                            value: b,
                            maxLength: 50,
                            disabled: e,
                            onChange: (e) => x(e.currentTarget.value),
                            onKeyDown: (e) => {
                              e.key === `Enter` && (e.preventDefault(), at());
                            },
                          }),
                        ],
                      }),
                      (0, O.jsx)(`p`, {
                        className: `text-sm text-secondary`,
                        children: (0, O.jsx)(c, {
                          id: `teams.spaces.create.description`,
                          defaultMessage: `You’ll own this space. It will be created and shared with the team when you save changes`,
                          description: `Explains ownership and deferred creation of a new team-shared Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                        }),
                      }),
                      (0, O.jsxs)(`div`, {
                        className: `flex justify-end gap-2`,
                        children: [
                          (0, O.jsx)(s, {
                            color: `ghost`,
                            type: `button`,
                            onClick: () => {
                              (x(null), g(!0));
                            },
                            children: (0, O.jsx)(c, {
                              id: `teams.spaces.create.back`,
                              defaultMessage: `Back`,
                              description: `Returns to the Space picker without staging a new Space`,
                            }),
                          }),
                          (0, O.jsx)(s, {
                            type: `button`,
                            disabled: !b.trim() || e,
                            onClick: at,
                            children: (0, O.jsx)(c, {
                              id: `teams.spaces.create.add`,
                              defaultMessage: `Add space`,
                              description: `Stages a new Space for creation when the parent team dialog is saved. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
          ],
        })),
      (t[52] = _),
      (t[53] = B),
      (t[54] = Ge),
      (t[55] = We),
      (t[56] = A),
      (t[57] = p),
      (t[58] = Ke),
      (t[59] = v),
      (t[60] = l),
      (t[61] = b),
      (t[62] = C),
      (t[63] = K),
      (t[64] = h),
      (t[65] = j),
      (t[66] = nt),
      (t[67] = pe),
      (t[68] = Ue),
      (t[69] = Xe),
      (t[70] = y),
      (t[71] = m),
      (t[72] = V),
      (t[73] = I),
      (t[74] = U),
      (t[75] = L),
      (t[76] = f.drive),
      (t[77] = rt),
      (t[78] = at),
      (t[79] = H),
      (t[80] = z),
      (t[81] = R),
      (t[82] = Q))
    : (Q = t[82]);
  let $;
  return (
    t[83] !== o ||
    t[84] !== q ||
    t[85] !== J ||
    t[86] !== Y ||
    t[87] !== X ||
    t[88] !== Z ||
    t[89] !== Q
      ? (($ = (0, O.jsx)(we, {
          contentProps: q,
          contentOverflow: `visible`,
          size: `large`,
          title: ot,
          description: st,
          submitLabel: J,
          secondaryLabel: Y,
          onClose: o,
          onSuccess: o,
          validationError: X,
          onSubmit: Z,
          getErrorMessage: ke,
          children: Q,
        })),
        (t[83] = o),
        (t[84] = q),
        (t[85] = J),
        (t[86] = Y),
        (t[87] = X),
        (t[88] = Z),
        (t[89] = Q),
        (t[90] = $))
      : ($ = t[90]),
    $
  );
}
function ke(e) {
  return e instanceof ze
    ? e.result.primary.status === `failed`
      ? e.result.spaces.some(E)
        ? n({
            id: `teams.spaces.save.sharingAndPrimaryError`,
            defaultMessage: `Some Spaces couldn’t be shared and your Team Space wasn’t saved. Spaces already shared will stay shared. Try again to finish saving.`,
            description: `Both sharing some Spaces and saving the primary Space failed; successful shares are preserved. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : n({
            id: `teams.spaces.save.primaryError`,
            defaultMessage: `Your Spaces are shared, but your Team Space couldn’t be saved. Try again to save your Team Space.`,
            description: `Sharing succeeded but saving the primary Space failed and can be retried. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
      : e.result.primary.status === `updated`
        ? n({
            id: `teams.spaces.save.sharingErrorPrimarySaved`,
            defaultMessage: `Your Team Space was saved, but some Spaces couldn’t be shared. Try again to finish sharing.`,
            description: `The primary Space was saved successfully despite some failed shares. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : n({
            id: `teams.spaces.save.sharingError`,
            defaultMessage: `Some Spaces couldn’t be shared. Spaces already shared will stay shared. Try again to finish sharing.`,
            description: `Some shares failed, and retrying preserves successful shares. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
    : n({
        id: `teams.spaces.save.unconfirmedError`,
        defaultMessage: `Couldn’t confirm your changes. Try again to finish saving. Spaces already shared will stay shared.`,
        description: `The save response was lost or unavailable, so some changes may already be saved and can safely be retried. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
      });
}
function E(e) {
  return e.status === `failed`;
}
function Ae(e) {
  return e.status === `failed`;
}
function je(e) {
  return e.space_id;
}
function Me(e) {
  return e.status !== `failed`;
}
function Ne(e) {
  return e.id;
}
function Pe(e) {
  return e.id;
}
function Fe(e) {
  if (e.status === `rejected`) throw e.reason;
  return e.value;
}
function Ie() {
  return new Set();
}
var Le, Re, D, O, ze;
function k() {
  return (k = e(() => {
    ((Le = de()),
      (Re = t(h(), 1)),
      m(),
      (D = f()),
      re(),
      y(),
      x(),
      l(),
      u(),
      g(),
      _(),
      _e(),
      pe(),
      v(),
      o(),
      b(),
      i(),
      r(),
      C(),
      w(),
      S(),
      (O = p()),
      (ze = class extends Error {
        result;
        constructor(e) {
          (super(`team_spaces_save_incomplete`), (this.result = e));
        }
      }));
  }))();
}
export { k as n, T as t };
//# sourceMappingURL=setup-dialog-f9a35c0c90ef.js.map
