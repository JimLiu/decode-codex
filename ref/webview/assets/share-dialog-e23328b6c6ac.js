import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  BS as r,
  Ejt as i,
  GJt as a,
  GS as o,
  KJt as s,
  KS as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  Q3 as p,
  QJt as ee,
  QMt as m,
  QT as h,
  Rin as te,
  UPt as g,
  US as ne,
  Uz as _,
  VS as v,
  WS as re,
  XT as ie,
  YPt as ae,
  YS as oe,
  ZJt as y,
  ZS as se,
  _7t as ce,
  _Yt as le,
  ajt as ue,
  cO as b,
  cfn as de,
  cjt as fe,
  dYt as pe,
  eC as me,
  eln as he,
  f7t as x,
  gYt as ge,
  iO as S,
  ikt as _e,
  kjt as ve,
  m7t as ye,
  mkt as be,
  njt as xe,
  rtt as Se,
  sfn as Ce,
  tC as C,
  uYt as w,
  vtt as T,
  y7t as we,
} from "./app-shared-122c56612a72.js";
import { B0t as E, q0t as D } from "./app-initial-69cd8dbddec5.js";
import { n as O, t as Te } from "./share-analytics-f38cc72f09fc.js";
function Ee(e) {
  let n = (0, ke.c)(12),
    { automation: r, onClose: i } = e,
    a = we(_e),
    { data: o } = D(),
    s = ce(t, `1431301099`),
    c = s && o?.structure === `workspace`,
    l;
  n[0] === c ? (l = n[1]) : ((l = { enabled: c }), (n[0] = c), (n[1] = l));
  let { data: u } = ce(xe, o?.id ?? null, l),
    d;
  n[2] !== o || n[3] !== u?.features || n[4] !== r || n[5] !== s
    ? ((d =
        s &&
        S(r) !== `completed` &&
        o != null &&
        o.plan_type !== `quorum` &&
        (o.structure !== `workspace` ||
          u?.features?.includes(`workspace_share_links`))),
      (n[2] = o),
      (n[3] = u?.features),
      (n[4] = r),
      (n[5] = s),
      (n[6] = d))
    : (d = n[6]);
  let f = d,
    p;
  return (
    n[7] !== a || n[8] !== r || n[9] !== f || n[10] !== i
      ? ((p = f ? (0, A.jsx)(De, { automation: r, onClose: i }, a) : null),
        (n[7] = a),
        (n[8] = r),
        (n[9] = f),
        (n[10] = i),
        (n[11] = p))
      : (p = n[11]),
    p
  );
}
function De(e) {
  let t = (0, ke.c)(122),
    { automation: i, onClose: s } = e,
    d = ye(a),
    f = te(),
    m;
  t[0] === f
    ? (m = t[1])
    : ((m = f.formatMessage({
        id: `automations.sharing.publisher.button.stop_sharing`,
        defaultMessage: `Delete share`,
        description: `Opens confirmation before deleting shared links for this task`,
      })),
      (t[0] = f),
      (t[1] = m));
  let h = m,
    g = we(_e),
    _ = le(),
    [v, oe] = (0, k.useState)(!1),
    [y, ce] = (0, k.useState)(!1),
    [b, de] = (0, k.useState)(!1),
    [fe, he] = (0, k.useState)(i.prompt),
    [x, ge] = (0, k.useState)(!1),
    [S, be] = (0, k.useState)(null),
    xe = (0, k.useRef)(null),
    Ce = (0, k.useRef)(void 0),
    C;
  t[2] !== g || t[3] !== i.id
    ? ((C = [`cloud-automations`, `sharing`, g, i.id, `current`]),
      (t[2] = g),
      (t[3] = i.id),
      (t[4] = C))
    : (C = t[4]);
  let w = C,
    T;
  t[5] === i.id
    ? (T = t[6])
    : ((T = (e) => {
        let { signal: t } = e;
        return ue.safeGet(`/share/automation/{automation_id}/current`, {
          parameters: { path: { automation_id: i.id } },
          signal: t,
        });
      }),
      (t[5] = i.id),
      (t[6] = T));
  let E;
  t[7] !== w || t[8] !== T
    ? ((E = {
        queryKey: w,
        queryFn: T,
        staleTime: 0,
        refetchOnMount: `always`,
        retry: !1,
      }),
      (t[7] = w),
      (t[8] = T),
      (t[9] = E))
    : (E = t[9]);
  let {
      data: D,
      isPending: Te,
      isFetching: Ee,
      isError: De,
      refetch: j,
    } = pe(E),
    M = D?.current_share,
    N = De && D == null,
    P = Te || (Ee && D == null),
    je,
    Me;
  (t[10] !== i.id || t[11] !== d
    ? ((je = () => {
        O(d, `task_share_sheet_viewed`, i.id);
      }),
      (Me = [i.id, d]),
      (t[10] = i.id),
      (t[11] = d),
      (t[12] = je),
      (t[13] = Me))
    : ((je = t[12]), (Me = t[13])),
    (0, k.useEffect)(je, Me));
  let Ne, Pe;
  (t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = () => () => clearTimeout(Ce.current)),
      (Pe = []),
      (t[14] = Ne),
      (t[15] = Pe))
    : ((Ne = t[14]), (Pe = t[15])),
    (0, k.useEffect)(Ne, Pe));
  let Fe;
  t[16] !== i.prompt || t[17] !== y || t[18] !== S
    ? ((Fe = () => {
        if (S == null || y) return;
        let e = () => {
          let e = Oe(i.prompt, S, xe.current);
          e != null && (de(e.canExpand), he(e.collapsedPrompt));
        };
        e();
        let t = new ResizeObserver(e);
        return (t.observe(S), () => t.disconnect());
      }),
      (t[16] = i.prompt),
      (t[17] = y),
      (t[18] = S),
      (t[19] = Fe))
    : (Fe = t[19]);
  let Ie;
  (t[20] !== i.prompt || t[21] !== b || t[22] !== y || t[23] !== S
    ? ((Ie = [i.prompt, b, y, S]),
      (t[20] = i.prompt),
      (t[21] = b),
      (t[22] = y),
      (t[23] = S),
      (t[24] = Ie))
    : (Ie = t[24]),
    (0, k.useEffect)(Fe, Ie));
  let Le;
  t[25] !== i.id || t[26] !== _ || t[27] !== w
    ? ((Le = (e) => {
        (_.setQueryData(w, { automation_id: i.id, current_share: e }),
          _.invalidateQueries({ queryKey: w }));
      }),
      (t[25] = i.id),
      (t[26] = _),
      (t[27] = w),
      (t[28] = Le))
    : (Le = t[28]);
  let Re = Le,
    F;
  t[29] === i.id
    ? (F = t[30])
    : ((F = async (e) =>
        e === `delete`
          ? (await ue.safeDelete(`/share/automation/{automation_id}`, {
              parameters: { path: { automation_id: i.id } },
            }),
            null)
          : e === `refresh`
            ? ue.safePost(`/share/automation/{automation_id}/refresh`, {
                parameters: { path: { automation_id: i.id } },
              })
            : ue.safePost(`/share/automation`, {
                requestBody: { automation_id: i.id },
              })),
      (t[29] = i.id),
      (t[30] = F));
  let I;
  t[31] !== g ||
  t[32] !== i.id ||
  t[33] !== M?.post_id ||
  t[34] !== f ||
  t[35] !== s ||
  t[36] !== d ||
  t[37] !== Re
    ? ((I = async (e, t) => {
        d.get(_e) === g &&
          (O(d, Ae[t], i.id, `sharing_sheet`, {
            sharePostId: e?.post_id ?? M?.post_id,
            success: !0,
          }),
          Re(e),
          e == null
            ? (d.get(ae).success(
                f.formatMessage({
                  id: `automations.sharing.publisher.toast.unshared`,
                  defaultMessage: `Stopped sharing task`,
                  description: `Confirmation after removing shared links for a scheduled task`,
                }),
              ),
              s())
            : (await r(e.permalink)) &&
              (ge(!0),
              clearTimeout(Ce.current),
              (Ce.current = setTimeout(() => ge(!1), 2e3))));
      }),
      (t[31] = g),
      (t[32] = i.id),
      (t[33] = M?.post_id),
      (t[34] = f),
      (t[35] = s),
      (t[36] = d),
      (t[37] = Re),
      (t[38] = I))
    : (I = t[38]);
  let L;
  t[39] !== g ||
  t[40] !== i.id ||
  t[41] !== M?.post_id ||
  t[42] !== f ||
  t[43] !== d
    ? ((L = (e, t) => {
        d.get(_e) === g &&
          (O(d, Ae[t], i.id, `sharing_sheet`, {
            sharePostId: M?.post_id,
            success: !1,
            errorCode: e instanceof ve ? e.errorCode : void 0,
          }),
          d.get(ae).danger(
            t === `delete`
              ? f.formatMessage({
                  id: `automations.sharing.publisher.toast.task_share_delete_failed`,
                  defaultMessage: `There was an error deleting the share`,
                  description: `Error when deleting a task share fails; the link may remain available`,
                })
              : f.formatMessage({
                  id: `automations.sharing.publisher.toast.task_share_failed`,
                  defaultMessage: `There was an error sharing the task`,
                  description: `Error when creating or refreshing a task share fails`,
                }),
            { errorAnalytics: { toastId: `shareDialog.onError` } },
          ));
      }),
      (t[39] = g),
      (t[40] = i.id),
      (t[41] = M?.post_id),
      (t[42] = f),
      (t[43] = d),
      (t[44] = L))
    : (L = t[44]);
  let ze;
  t[45] !== F || t[46] !== I || t[47] !== L
    ? ((ze = { mutationFn: F, onSuccess: I, onError: L }),
      (t[45] = F),
      (t[46] = I),
      (t[47] = L),
      (t[48] = ze))
    : (ze = t[48]);
  let { mutate: Be, isPending: R } = ee(ze),
    z;
  t[49] === s
    ? (z = t[50])
    : ((z = (e) => {
        e || s();
      }),
      (t[49] = s),
      (t[50] = z));
  let B;
  t[51] !== i.id ||
  t[52] !== v ||
  t[53] !== x ||
  t[54] !== M ||
  t[55] !== N ||
  t[56] !== P ||
  t[57] !== Be ||
  t[58] !== j ||
  t[59] !== R ||
  t[60] !== d
    ? ((B = (e) => {
        if ((e.preventDefault(), !(R || P || x))) {
          if (v) {
            Be(`delete`);
            return;
          }
          if (N) {
            j();
            return;
          }
          (O(d, `task_share_link_button_clicked`, i.id, `sharing_sheet`, {
            sharePostId: M?.post_id,
          }),
            Be(M == null ? `create` : `refresh`));
        }
      }),
      (t[51] = i.id),
      (t[52] = v),
      (t[53] = x),
      (t[54] = M),
      (t[55] = N),
      (t[56] = P),
      (t[57] = Be),
      (t[58] = j),
      (t[59] = R),
      (t[60] = d),
      (t[61] = B))
    : (B = t[61]);
  let V;
  t[62] === v
    ? (V = t[63])
    : ((V = (0, A.jsx)(me, {
        children: v
          ? (0, A.jsx)(u, {
              id: `automations.sharing.publisher.delete.title`,
              defaultMessage: `Delete share?`,
              description: `Confirmation title before deleting a task's shared links`,
            })
          : (0, A.jsx)(u, {
              id: `automations.sharing.publisher.dialog.title`,
              defaultMessage: `Share task`,
              description: `Title of the dialog for sharing task instructions and schedule`,
            }),
      })),
      (t[62] = v),
      (t[63] = V));
  let H;
  t[64] === v
    ? (H = t[65])
    : ((H = (0, A.jsx)(n, {
        children: v
          ? (0, A.jsx)(u, {
              id: `automations.sharing.publisher.delete.description`,
              defaultMessage: `People with this link won't be able to view or schedule this task. Previously saved copies won't be deleted.`,
              description: `Explains the effect of deleting a task share on recipients and their saved copies`,
            })
          : (0, A.jsx)(u, {
              id: `automations.sharing.publisher.dialog.description`,
              defaultMessage: `Changes made after sharing won't be shared. Custom instructions and memory won't be shared.`,
              description: `Explains that a shared task snapshot excludes subsequent changes and personalization`,
            }),
      })),
      (t[64] = v),
      (t[65] = H));
  let U;
  t[66] !== V || t[67] !== H
    ? ((U = (0, A.jsx)(c, {
        children: (0, A.jsx)(o, { titleSize: `lg`, title: V, subtitle: H }),
      })),
      (t[66] = V),
      (t[67] = H),
      (t[68] = U))
    : (U = t[68]);
  let W;
  t[69] !== i.id ||
  t[70] !== i.prompt ||
  t[71] !== i.timing_mode ||
  t[72] !== i.title ||
  t[73] !== b ||
  t[74] !== fe ||
  t[75] !== v ||
  t[76] !== M ||
  t[77] !== h ||
  t[78] !== y ||
  t[79] !== N ||
  t[80] !== P ||
  t[81] !== R ||
  t[82] !== d
    ? ((W = v
        ? null
        : (0, A.jsxs)(c, {
            children: [
              (0, A.jsxs)(`div`, {
                className: `flex flex-col rounded-3xl border border-default p-5 shadow-sm`,
                children: [
                  (0, A.jsx)(`h3`, {
                    className: `truncate text-sm font-medium`,
                    children: i.title,
                  }),
                  (0, A.jsx)(`p`, {
                    className: `mt-1 text-sm leading-5 text-secondary`,
                    children:
                      i.timing_mode === `condition_watch`
                        ? (0, A.jsx)(u, {
                            id: `automations.sharing.publisher.preview.monitoring_type`,
                            defaultMessage: `Monitoring`,
                            description: `Type label for a shared task that monitors for changes`,
                          })
                        : (0, A.jsx)(u, {
                            id: `automations.sharing.publisher.preview.type`,
                            defaultMessage: `Scheduled task`,
                            description: `Type label for a shared task with a schedule`,
                          }),
                  }),
                  (0, A.jsxs)(`p`, {
                    ref: be,
                    className: y
                      ? `mt-2 text-sm leading-5 whitespace-pre-wrap text-secondary`
                      : `mt-2 line-clamp-2 text-sm leading-5 whitespace-pre-wrap text-secondary`,
                    children: [
                      (0, A.jsx)(`span`, { children: y || !b ? i.prompt : fe }),
                      b
                        ? (0, A.jsxs)(A.Fragment, {
                            children: [
                              y ? ` ` : `… `,
                              (0, A.jsx)(`button`, {
                                ref: xe,
                                className: `inline cursor-interaction border-0 bg-transparent p-0 align-baseline text-sm font-medium text-secondary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
                                type: `button`,
                                "aria-expanded": y,
                                onClick: () => ce(!y),
                                children: y
                                  ? (0, A.jsx)(u, {
                                      id: `automations.sharing.publisher.preview.see_less`,
                                      defaultMessage: `see less`,
                                      description: `Collapses shared task instructions to a short preview`,
                                    })
                                  : (0, A.jsx)(u, {
                                      id: `automations.sharing.publisher.preview.see_more`,
                                      defaultMessage: `see more`,
                                      description: `Expands the full shared task instructions`,
                                    }),
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                  M == null
                    ? null
                    : (0, A.jsxs)(`div`, {
                        className: `mt-3 flex items-center gap-2 border-t border-default pt-4`,
                        children: [
                          (0, A.jsx)(`span`, {
                            className: `min-w-0 flex-1 truncate text-sm text-secondary`,
                            children: M.permalink.replace(/^https?:\/\//, ``),
                          }),
                          (0, A.jsx)(ie, {
                            cloneCustomTrigger: !0,
                            tooltipContent: h,
                            children: (0, A.jsx)(l, {
                              color: `ghost`,
                              size: `toolbar`,
                              uniform: !0,
                              disabled: R,
                              "aria-label": h,
                              onClick: () => {
                                (O(
                                  d,
                                  `task_share_link_delete_button_clicked`,
                                  i.id,
                                  `sharing_sheet`,
                                  { sharePostId: M.post_id },
                                ),
                                  oe(!0));
                              },
                              children: (0, A.jsx)(Se, {}),
                            }),
                          }),
                        ],
                      }),
                ],
              }),
              N && !P
                ? (0, A.jsx)(`p`, {
                    role: `alert`,
                    className: `text-sm text-secondary`,
                    children: (0, A.jsx)(u, {
                      id: `automations.sharing.publisher.current.error`,
                      defaultMessage: `Couldn't load your current share`,
                      description: `The current saved task share could not be loaded; retry before changing sharing`,
                    }),
                  })
                : null,
            ],
          })),
      (t[69] = i.id),
      (t[70] = i.prompt),
      (t[71] = i.timing_mode),
      (t[72] = i.title),
      (t[73] = b),
      (t[74] = fe),
      (t[75] = v),
      (t[76] = M),
      (t[77] = h),
      (t[78] = y),
      (t[79] = N),
      (t[80] = P),
      (t[81] = R),
      (t[82] = d),
      (t[83] = W))
    : (W = t[83]);
  let G;
  t[84] !== v || t[85] !== R
    ? ((G = v
        ? (0, A.jsx)(l, {
            color: `outline`,
            disabled: R,
            onClick: () => oe(!1),
            children: (0, A.jsx)(u, {
              id: `automations.sharing.publisher.delete.cancel`,
              defaultMessage: `Cancel`,
              description: `Returns to the task share preview without deleting it`,
            }),
          })
        : null),
      (t[84] = v),
      (t[85] = R),
      (t[86] = G))
    : (G = t[86]);
  let Ve = v ? `danger` : `primary`,
    He = v ? `default` : `full`,
    Ue = v ? `dialogAction` : `beaconAction`,
    We = v ? void 0 : `w-full`,
    Ge = P || R || (!v && x),
    Ke = P || R,
    K;
  t[87] === v
    ? (K = t[88])
    : ((K = v
        ? (0, A.jsx)(u, {
            id: `automations.sharing.publisher.button.stop_sharing`,
            defaultMessage: `Delete share`,
            description: `Deletes shared links for this task after confirmation`,
          })
        : null),
      (t[87] = v),
      (t[88] = K));
  let q;
  t[89] !== v || t[90] !== N
    ? ((q =
        !v && N
          ? (0, A.jsx)(u, {
              id: `automations.sharing.publisher.button.retry_current`,
              defaultMessage: `Try again`,
              description: `Retries loading the persisted shared task link`,
            })
          : null),
      (t[89] = v),
      (t[90] = N),
      (t[91] = q))
    : (q = t[91]);
  let J;
  t[92] !== v || t[93] !== x || t[94] !== N
    ? ((J =
        !v && !N && x
          ? (0, A.jsxs)(A.Fragment, {
              children: [
                (0, A.jsx)(p, {}),
                (0, A.jsx)(u, {
                  id: `automations.sharing.publisher.button.copied`,
                  defaultMessage: `Copied`,
                  description: `Confirmation that the shared task link was copied`,
                }),
              ],
            })
          : null),
      (t[92] = v),
      (t[93] = x),
      (t[94] = N),
      (t[95] = J))
    : (J = t[95]);
  let Y;
  t[96] !== v || t[97] !== x || t[98] !== N
    ? ((Y =
        !v && !N && !x
          ? (0, A.jsx)(u, {
              id: `automations.sharing.publisher.button.copy_link`,
              defaultMessage: `Copy link`,
              description: `Creates or refreshes the shared task snapshot and copies its link`,
            })
          : null),
      (t[96] = v),
      (t[97] = x),
      (t[98] = N),
      (t[99] = Y))
    : (Y = t[99]);
  let X;
  t[100] !== Ve ||
  t[101] !== He ||
  t[102] !== Ue ||
  t[103] !== We ||
  t[104] !== Ge ||
  t[105] !== Ke ||
  t[106] !== K ||
  t[107] !== q ||
  t[108] !== J ||
  t[109] !== Y
    ? ((X = (0, A.jsxs)(l, {
        color: Ve,
        radius: He,
        size: Ue,
        type: `submit`,
        className: We,
        disabled: Ge,
        loading: Ke,
        children: [K, q, J, Y],
      })),
      (t[100] = Ve),
      (t[101] = He),
      (t[102] = Ue),
      (t[103] = We),
      (t[104] = Ge),
      (t[105] = Ke),
      (t[106] = K),
      (t[107] = q),
      (t[108] = J),
      (t[109] = Y),
      (t[110] = X))
    : (X = t[110]);
  let Z;
  t[111] !== G || t[112] !== X
    ? ((Z = (0, A.jsx)(c, { children: (0, A.jsxs)(re, { children: [G, X] }) })),
      (t[111] = G),
      (t[112] = X),
      (t[113] = Z))
    : (Z = t[113]);
  let Q;
  t[114] !== B || t[115] !== U || t[116] !== W || t[117] !== Z
    ? ((Q = (0, A.jsxs)(ne, {
        as: `form`,
        size: `viewport`,
        onSubmit: B,
        children: [U, W, Z],
      })),
      (t[114] = B),
      (t[115] = U),
      (t[116] = W),
      (t[117] = Z),
      (t[118] = Q))
    : (Q = t[118]);
  let $;
  return (
    t[119] !== z || t[120] !== Q
      ? (($ = (0, A.jsx)(se, {
          open: !0,
          size: `large`,
          variant: `chatgpt`,
          onOpenChange: z,
          children: Q,
        })),
        (t[119] = z),
        (t[120] = Q),
        (t[121] = $))
      : ($ = t[121]),
    $
  );
}
function Oe(e, t, n) {
  let r = t.clientWidth,
    i = Number.parseFloat(getComputedStyle(t).lineHeight);
  if (r === 0 || Number.isNaN(i)) return null;
  let a = document.createElement(`p`);
  ((a.className = t.className),
    a.classList.remove(`line-clamp-2`),
    Object.assign(a.style, {
      display: `block`,
      height: `auto`,
      maxHeight: `none`,
      overflow: `visible`,
      pointerEvents: `none`,
      position: `fixed`,
      top: `0`,
      left: `0`,
      visibility: `hidden`,
      width: `${r}px`,
    }));
  let o = document.createTextNode(e);
  if ((a.append(o), document.body.append(a), a.clientHeight <= i * 2 + 1))
    return (a.remove(), { canExpand: !1, collapsedPrompt: e });
  if (n == null) return (a.remove(), { canExpand: !0, collapsedPrompt: e });
  a.append(n.cloneNode(!0));
  let s = Array.from(e),
    c = 0,
    l = s.length,
    u = 0;
  for (; c <= l; ) {
    let e = Math.floor((c + l) / 2);
    ((o.textContent = `${s.slice(0, e).join(``).trimEnd()}… `),
      a.clientHeight <= i * 2 + 1 ? ((u = e), (c = e + 1)) : (l = e - 1));
  }
  return (
    a.remove(),
    { canExpand: !0, collapsedPrompt: s.slice(0, u).join(``).trimEnd() }
  );
}
var ke, k, A, Ae;
function j() {
  return (j = e(() => {
    ((ke = Ce()),
      y(),
      w(),
      ge(),
      x(),
      (k = de()),
      d(),
      be(),
      _(),
      E(),
      f(),
      C(),
      oe(),
      T(),
      g(),
      h(),
      s(),
      m(),
      v(),
      fe(),
      i(),
      b(),
      Te(),
      (A = he()),
      (Ae = {
        create: `task_share_link_created`,
        refresh: `task_share_link_refreshed`,
        delete: `task_share_link_deleted`,
      }));
  }))();
}
j();
export { Ee as ScheduledTaskShareDialog };
//# sourceMappingURL=share-dialog-e23328b6c6ac.js.map
