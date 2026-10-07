import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  Gjt as r,
  Hcn as i,
  KS as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  QJt as ee,
  Rin as te,
  US as ne,
  Ucn as u,
  WS as re,
  Wjt as ie,
  YS as ae,
  ZJt as oe,
  ZS as se,
  cfn as d,
  dYt as ce,
  eC as le,
  eln as ue,
  qS as de,
  sfn as fe,
  tC as f,
  uYt as pe,
} from "./app-shared-122c56612a72.js";
import {
  Jln as me,
  Yln as he,
  eyn as p,
  nyn as ge,
  qln as _e,
  tyn as ve,
} from "./app-initial-69cd8dbddec5.js";
function m(e) {
  let r = (0, g.c)(111),
    {
      onBack: i,
      onClose: c,
      onCloseAutoFocus: l,
      queryKey: u,
      loadReasons: ae,
      submitReport: oe,
      openExternalForm: d,
      successBody: ue,
      title: fe,
      gcTime: f,
      includeServerFields: pe,
      preventCloseWhileSubmitting: he,
      dialogVariant: p,
      contentClassName: m,
    } = e,
    y = pe !== void 0 && pe,
    we = he !== void 0 && he,
    Te = te(),
    b;
  r[0] === f
    ? (b = r[1])
    : ((b = f == null ? {} : { gcTime: f }), (r[0] = f), (r[1] = b));
  let x;
  r[2] !== ae || r[3] !== u || r[4] !== b
    ? ((x = { queryKey: u, queryFn: ae, ...b, staleTime: ie.ONE_MINUTE }),
      (r[2] = ae),
      (r[3] = u),
      (r[4] = b),
      (r[5] = x))
    : (x = r[5]);
  let { data: S, isPending: C, isError: w } = ce(x),
    T;
  r[6] === oe
    ? (T = r[7])
    : ((T = { mutationFn: oe }), (r[6] = oe), (r[7] = T));
  let E = ee(T),
    [D, Ee] = (0, _.useState)(``),
    O;
  r[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = {}), (r[8] = O))
    : (O = r[8]);
  let [k, A] = (0, _.useState)(O),
    [j, De] = (0, _.useState)(null),
    Oe;
  r[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = []), (r[9] = Oe))
    : (Oe = r[9]);
  let [M, ke] = (0, _.useState)(Oe),
    N = M.length === 0 ? null : M[M.length - 1],
    P,
    F,
    I,
    L,
    R,
    Ae,
    z;
  r[10] !== N || r[11] !== y || r[12] !== S?.reasons || r[13] !== j
    ? ((z = (N == null ? S?.reasons : N.sub_reasons) ?? []),
      (R = z.find((e) => e.id === j) ?? null),
      (P = N?.details_placeholder != null || (y && N?.has_details === !0)),
      (F = P || (y && (N?.additional_fields?.length ?? 0) > 0)),
      (L = N?.link_attachment != null),
      (I = N?.subtext != null && z.length === 0 && !F && !L),
      (Ae = F || (R != null && Ce(R, y))),
      (r[10] = N),
      (r[11] = y),
      (r[12] = S?.reasons),
      (r[13] = j),
      (r[14] = P),
      (r[15] = F),
      (r[16] = I),
      (r[17] = L),
      (r[18] = R),
      (r[19] = Ae),
      (r[20] = z))
    : ((P = r[14]),
      (F = r[15]),
      (I = r[16]),
      (L = r[17]),
      (R = r[18]),
      (Ae = r[19]),
      (z = r[20]));
  let je = Ae,
    Me = R == null || C || E.isPending,
    B = E.isSuccess || w,
    Ne = !B && !je && !L && Me,
    Pe;
  r[21] !== c || r[22] !== we || r[23] !== E.isPending
    ? ((Pe = (e) => {
        !e && (!we || !E.isPending) && c();
      }),
      (r[21] = c),
      (r[22] = we),
      (r[23] = E.isPending),
      (r[24] = Pe))
    : (Pe = r[24]);
  let Fe = Pe,
    Ie;
  r[25] !== N || r[26] !== i || r[27] !== M
    ? ((Ie = () => {
        if (N == null) {
          i?.();
          return;
        }
        let e = M[M.length - 1];
        (ke(ye), De(e?.id ?? null), Ee(``), A({}));
      }),
      (r[25] = N),
      (r[26] = i),
      (r[27] = M),
      (r[28] = Ie))
    : (Ie = r[28]);
  let Le = Ie,
    Re;
  r[29] !== N ||
  r[30] !== k ||
  r[31] !== D ||
  r[32] !== y ||
  r[33] !== F ||
  r[34] !== I ||
  r[35] !== L ||
  r[36] !== c ||
  r[37] !== d ||
  r[38] !== E ||
  r[39] !== R ||
  r[40] !== M ||
  r[41] !== B
    ? ((Re = (e) => {
        if (
          (e.preventDefault(),
          !E.isPending && (!y || e.currentTarget.reportValidity()))
        ) {
          if (B) {
            c();
            return;
          }
          if (!I) {
            if (L && N?.link_attachment != null) {
              if (d != null) {
                d(N.link_attachment);
                return;
              }
              ge({
                href: N.link_attachment,
                initiator: `open_in_browser_bridge`,
                openTarget: `external-browser`,
              });
              return;
            }
            if (F && N != null) {
              E.mutate({
                details: D.trim(),
                reason: N,
                path: M,
                ...(y ? { additionalFields: k } : {}),
              });
              return;
            }
            if (R != null) {
              if (Ce(R, y)) {
                E.mutate({ details: ``, reason: R, path: [...M, R] });
                return;
              }
              (ke((e) => [...e, R]), De(null), Ee(``), A({}));
            }
          }
        }
      }),
      (r[29] = N),
      (r[30] = k),
      (r[31] = D),
      (r[32] = y),
      (r[33] = F),
      (r[34] = I),
      (r[35] = L),
      (r[36] = c),
      (r[37] = d),
      (r[38] = E),
      (r[39] = R),
      (r[40] = M),
      (r[41] = B),
      (r[42] = Re))
    : (Re = r[42]);
  let ze = Re,
    Be;
  r[43] !== N || r[44] !== d
    ? ((Be = (e) => {
        if (N?.link_attachment != null) {
          if (d != null) {
            d(N.link_attachment);
            return;
          }
          ve({
            event: e,
            href: N.link_attachment,
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          });
        }
      }),
      (r[43] = N),
      (r[44] = d),
      (r[45] = Be))
    : (Be = r[45]);
  let Ve = Be,
    He;
  r[46] !== N || r[47] !== S || r[48] !== E.isSuccess
    ? ((He = Se({ activeReason: N, reportReasons: S, isSuccess: E.isSuccess })),
      (r[46] = N),
      (r[47] = S),
      (r[48] = E.isSuccess),
      (r[49] = He))
    : (He = r[49]);
  let Ue = He,
    V;
  r[50] === l
    ? (V = r[51])
    : ((V = { onCloseAutoFocus: l }), (r[50] = l), (r[51] = V));
  let H;
  r[52] !== E.isSuccess || r[53] !== fe
    ? ((H = E.isSuccess
        ? (0, v.jsx)(s, {
            id: `codexThreadReportDialog.successTitle`,
            defaultMessage: `Thanks for your report`,
            description: `Title shown after a safety or legal report is submitted`,
          })
        : fe),
      (r[52] = E.isSuccess),
      (r[53] = fe),
      (r[54] = H))
    : (H = r[54]);
  let U;
  r[55] === H
    ? (U = r[56])
    : ((U = (0, v.jsx)(le, { children: H })), (r[55] = H), (r[56] = U));
  let W;
  r[57] === Ue
    ? (W = r[58])
    : ((W = Ue == null ? void 0 : (0, v.jsx)(t, { children: Ue })),
      (r[57] = Ue),
      (r[58] = W));
  let G;
  r[59] !== U || r[60] !== W
    ? ((G = (0, v.jsx)(a, {
        children: (0, v.jsx)(n, { title: U, subtitle: W, titleSize: `dialog` }),
      })),
      (r[59] = U),
      (r[60] = W),
      (r[61] = G))
    : (G = r[61]);
  let K;
  r[62] !== N ||
  r[63] !== k ||
  r[64] !== D ||
  r[65] !== P ||
  r[66] !== y ||
  r[67] !== Te ||
  r[68] !== F ||
  r[69] !== I ||
  r[70] !== L ||
  r[71] !== C ||
  r[72] !== w ||
  r[73] !== E.isSuccess ||
  r[74] !== j ||
  r[75] !== ue ||
  r[76] !== z
    ? ((K = E.isSuccess
        ? (0, v.jsx)(h, {
            children:
              ue ??
              (0, v.jsx)(s, {
                id: `codexThreadReportDialog.successBody`,
                defaultMessage: `Our team will review the content to determine if it violates our policies`,
                description: `Body shown after a Codex thread safety or legal report is submitted`,
              }),
          })
        : C
          ? (0, v.jsx)(h, {
              children: (0, v.jsx)(s, {
                id: `codexThreadReportDialog.loading`,
                defaultMessage: `Loading reporting options…`,
                description: `Loading text while Codex thread report reasons are fetched`,
              }),
            })
          : w
            ? (0, v.jsx)(h, {
                children: (0, v.jsx)(s, {
                  id: `codexThreadReportDialog.loadError`,
                  defaultMessage: `We couldn't load reporting options. Please try again in a moment`,
                  description: `Error text shown when Codex thread report reasons fail to load`,
                }),
              })
            : F && N != null
              ? (0, v.jsxs)(de, {
                  className: `gap-3`,
                  children: [
                    y && N.explanation != null
                      ? (0, v.jsx)(h, { children: N.explanation })
                      : null,
                    P
                      ? (0, v.jsx)(me, {
                          autoFocus: !0,
                          rows: 5,
                          placeholder: N.details_placeholder ?? void 0,
                          "aria-label": Te.formatMessage({
                            id: `codexThreadReportDialog.detailsLabel`,
                            defaultMessage: `Add details`,
                            description: `Accessible label for Codex thread report details field`,
                          }),
                          value: D,
                          onChange: (e) => {
                            Ee(e.target.value);
                          },
                        })
                      : null,
                    N.subtext == null
                      ? null
                      : (0, v.jsx)(h, { children: N.subtext }),
                    y
                      ? N.additional_fields?.map((e) => {
                          let t = `text`;
                          return (
                            e.type === `int`
                              ? (t = `number`)
                              : (e.type === `email` || e.type === `url`) &&
                                (t = e.type),
                            (0, v.jsxs)(
                              `label`,
                              {
                                className: `flex flex-col gap-2 text-sm`,
                                children: [
                                  e.placeholder,
                                  e.type === `multi_line_text`
                                    ? (0, v.jsx)(me, {
                                        required: e.required,
                                        value: k[e.id] ?? ``,
                                        onChange: (t) =>
                                          A((n) => ({
                                            ...n,
                                            [e.id]: t.target.value,
                                          })),
                                      })
                                    : (0, v.jsx)(_e, {
                                        type: t,
                                        required: e.required,
                                        value: k[e.id] ?? ``,
                                        onChange: (t) =>
                                          A((n) => ({
                                            ...n,
                                            [e.id]: t.target.value,
                                          })),
                                      }),
                                ],
                              },
                              e.id,
                            )
                          );
                        })
                      : null,
                  ],
                })
              : L
                ? (0, v.jsx)(h, {
                    children:
                      (y
                        ? (N?.link_explanation ?? N?.explanation)
                        : (N?.link_explanation ?? N?.subtext)) ??
                      (0, v.jsx)(s, {
                        id: `codexThreadReportDialog.linkBody`,
                        defaultMessage: `Open the linked form to finish this report`,
                        description: `Body shown when a Codex thread report reason needs an external form`,
                      }),
                  })
                : (0, v.jsxs)(v.Fragment, {
                    children: [
                      I ? (0, v.jsx)(h, { children: N?.subtext }) : null,
                      I
                        ? null
                        : (0, v.jsx)(xe, {
                            reasons: z,
                            selectedReasonId: j,
                            setSelectedReasonId: De,
                          }),
                    ],
                  })),
      (r[62] = N),
      (r[63] = k),
      (r[64] = D),
      (r[65] = P),
      (r[66] = y),
      (r[67] = Te),
      (r[68] = F),
      (r[69] = I),
      (r[70] = L),
      (r[71] = C),
      (r[72] = w),
      (r[73] = E.isSuccess),
      (r[74] = j),
      (r[75] = ue),
      (r[76] = z),
      (r[77] = K))
    : (K = r[77]);
  let q;
  r[78] === E.isError
    ? (q = r[79])
    : ((q = E.isError
        ? (0, v.jsx)(`p`, {
            className: `text-sm`,
            children: (0, v.jsx)(s, {
              id: `codexThreadReportDialog.submitError`,
              defaultMessage: `We couldn't submit your report. Please try again in a moment`,
              description: `Error text shown when Codex thread report submission fails`,
            }),
          })
        : null),
      (r[78] = E.isError),
      (r[79] = q));
  let J;
  r[80] !== K || r[81] !== q
    ? ((J = (0, v.jsxs)(a, { children: [K, q] })),
      (r[80] = K),
      (r[81] = q),
      (r[82] = J))
    : (J = r[82]);
  let Y;
  r[83] !== N ||
  r[84] !== Le ||
  r[85] !== i ||
  r[86] !== E.isPending ||
  r[87] !== E.isSuccess
    ? ((Y =
        (N != null || i != null) && !E.isSuccess
          ? (0, v.jsx)(o, {
              color: `secondary`,
              disabled: E.isPending,
              type: `button`,
              onClick: Le,
              children: (0, v.jsx)(s, {
                id: `codexThreadReportDialog.back`,
                defaultMessage: `Back`,
                description: `Back button for Codex thread report reason selection`,
              }),
            })
          : null),
      (r[83] = N),
      (r[84] = Le),
      (r[85] = i),
      (r[86] = E.isPending),
      (r[87] = E.isSuccess),
      (r[88] = Y))
    : (Y = r[88]);
  let X;
  r[89] !== Ve ||
  r[90] !== I ||
  r[91] !== L ||
  r[92] !== Ne ||
  r[93] !== je ||
  r[94] !== E.isPending ||
  r[95] !== B
    ? ((X =
        !I || B
          ? (0, v.jsx)(o, {
              color: `primary`,
              disabled: Ne,
              loading: E.isPending,
              type: L ? `button` : `submit`,
              onClick: L ? Ve : void 0,
              children: (0, v.jsx)(be, {
                close: B,
                isLinkStep: L,
                isSubmitStep: je,
              }),
            })
          : null),
      (r[89] = Ve),
      (r[90] = I),
      (r[91] = L),
      (r[92] = Ne),
      (r[93] = je),
      (r[94] = E.isPending),
      (r[95] = B),
      (r[96] = X))
    : (X = r[96]);
  let Z;
  r[97] !== Y || r[98] !== X
    ? ((Z = (0, v.jsx)(a, { children: (0, v.jsxs)(re, { children: [Y, X] }) })),
      (r[97] = Y),
      (r[98] = X),
      (r[99] = Z))
    : (Z = r[99]);
  let Q;
  r[100] !== ze || r[101] !== G || r[102] !== J || r[103] !== Z
    ? ((Q = (0, v.jsxs)(ne, {
        as: `form`,
        className: `gap-4`,
        onSubmit: ze,
        children: [G, J, Z],
      })),
      (r[100] = ze),
      (r[101] = G),
      (r[102] = J),
      (r[103] = Z),
      (r[104] = Q))
    : (Q = r[104]);
  let $;
  return (
    r[105] !== m ||
    r[106] !== p ||
    r[107] !== Fe ||
    r[108] !== V ||
    r[109] !== Q
      ? (($ = (0, v.jsx)(se, {
          open: !0,
          onOpenChange: Fe,
          contentProps: V,
          size: `wide`,
          variant: p,
          contentClassName: m,
          children: Q,
        })),
        (r[105] = m),
        (r[106] = p),
        (r[107] = Fe),
        (r[108] = V),
        (r[109] = Q),
        (r[110] = $))
      : ($ = r[110]),
    $
  );
}
function ye(e) {
  return e.slice(0, -1);
}
function be(e) {
  let t = (0, g.c)(4),
    { close: n, isLinkStep: r, isSubmitStep: i } = e;
  if (n) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, v.jsx)(s, {
            id: `codexThreadReportDialog.close`,
            defaultMessage: `Close`,
            description: `Close button for Codex thread report dialog`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, v.jsx)(s, {
            id: `codexThreadReportDialog.viewForm`,
            defaultMessage: `View form`,
            description: `Button label for opening an external Codex report form`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (i) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, v.jsx)(s, {
            id: `codexThreadReportDialog.submit`,
            defaultMessage: `Submit`,
            description: `Submit button for Codex thread report dialog`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let a;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, v.jsx)(s, {
          id: `codexThreadReportDialog.next`,
          defaultMessage: `Next`,
          description: `Next button for Codex thread report reason selection`,
        })),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function xe(e) {
  let t = (0, g.c)(12),
    { reasons: n, selectedReasonId: r, setSelectedReasonId: a } = e,
    o = te(),
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = o.formatMessage({
        id: `codexThreadReportDialog.optionsLabel`,
        defaultMessage: `Reporting options`,
        description: `Accessible label for Codex thread report reason options`,
      })),
      (t[0] = o),
      (t[1] = s));
  let c;
  if (t[2] !== n || t[3] !== r || t[4] !== a) {
    let e;
    (t[6] !== r || t[7] !== a
      ? ((e = (e) => {
          let t = r === e.id;
          return (0, v.jsx)(
            `button`,
            {
              type: `button`,
              role: `radio`,
              "aria-checked": t,
              onClick: () => {
                a(e.id);
              },
              className: i(
                `border-default cursor-interaction rounded-lg border px-3 py-2 text-start text-sm`,
                `focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-2`,
                t
                  ? `bg-primary-solid text-primary-solid`
                  : `text-default hover:bg-surface-elevated/60`,
              ),
              children: e.cta,
            },
            e.id,
          );
        }),
        (t[6] = r),
        (t[7] = a),
        (t[8] = e))
      : (e = t[8]),
      (c = n.map(e)),
      (t[2] = n),
      (t[3] = r),
      (t[4] = a),
      (t[5] = c));
  } else c = t[5];
  let l;
  return (
    t[9] !== s || t[10] !== c
      ? ((l = (0, v.jsx)(`div`, {
          role: `radiogroup`,
          "aria-label": s,
          className: `flex flex-col gap-2 select-none`,
          children: c,
        })),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
function h(e) {
  let t = (0, g.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, v.jsx)(`div`, {
          className: `text-sm text-codex-description`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Se({ activeReason: e, isSuccess: t, reportReasons: n }) {
  return t
    ? null
    : e == null
      ? n?.header_explanation || n?.header || null
      : e.cta;
}
function Ce(e, t) {
  return (
    (!t || (!e.has_details && (e.additional_fields?.length ?? 0) === 0)) &&
    (e.sub_reasons?.length ?? 0) === 0 &&
    e.details_placeholder == null &&
    e.link_attachment == null &&
    e.subtext == null
  );
}
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = fe()),
      oe(),
      pe(),
      u(),
      (_ = d()),
      c(),
      l(),
      f(),
      ae(),
      p(),
      he(),
      r(),
      (v = ue()));
  }))();
}
export { y as n, m as t };
//# sourceMappingURL=report-dialog-4e05cdbf5f1f.js.map
