import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Am as n,
  BS as r,
  COt as i,
  D$ as a,
  DG as o,
  Din as s,
  EOt as c,
  GJt as l,
  Hcn as u,
  Hst as d,
  KJt as f,
  KNt as p,
  LE as m,
  ME as h,
  MKt as g,
  Mq as _,
  Nin as v,
  Nq as y,
  OG as ee,
  OOt as te,
  Oin as ne,
  P$ as re,
  PE as b,
  QJt as x,
  QT as S,
  RE as ie,
  Rin as ae,
  UJt as oe,
  UPt as C,
  UTt as w,
  Ucn as T,
  Ust as E,
  VS as D,
  WJt as O,
  XT as se,
  YGt as ce,
  YPt as k,
  ZJt as A,
  ZRt as j,
  ZTt as le,
  cC as ue,
  cE as M,
  cdn as N,
  cfn as P,
  eln as F,
  f7t as de,
  gC as fe,
  jR as pe,
  jm as me,
  lE as I,
  ldn as he,
  m7t as ge,
  mC as _e,
  oC as ve,
  pC as L,
  qNt as ye,
  sfn as R,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as z,
  Azt as B,
  Fnn as be,
  Lnn as xe,
  XFt as V,
  YFt as Se,
  bi as H,
  g$t as U,
  gi as W,
  hi as Ce,
  jzt as we,
  m$t as Te,
  p$t as G,
  rIt as Ee,
  vi as De,
  xi as K,
  yi as Oe,
} from "./app-initial-69cd8dbddec5.js";
import { n as ke, t as Ae } from "./card-tile-51d14c645725.js";
import { n as je, t as Me } from "./installed-card-actions-b75ce17c4c6f.js";
function Ne(e) {
  let t = (0, Fe.c)(10),
    { children: n, className: r, isExpanded: i, onClick: a } = e,
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = u(
        `flex min-h-[var(--height-token-row)] w-full cursor-interaction items-center rounded-[var(--radius-token-row)] px-[var(--padding-row-x)] py-[var(--padding-row-y)] text-start text-sm leading-relaxed font-normal text-codex-description outline-hidden hover:text-default focus-visible:text-default`,
        r,
      )),
      (t[0] = r),
      (t[1] = o));
  let s;
  t[2] !== n || t[3] !== i
    ? ((s = i
        ? (0, J.jsx)(v, {
            id: `skills.appsPage.section.showLess`,
            defaultMessage: `Show less`,
            description: `Label for the row that collapses an expanded plugins page section`,
          })
        : n),
      (t[2] = n),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] !== i || t[6] !== a || t[7] !== o || t[8] !== s
      ? ((c = (0, J.jsx)(`button`, {
          className: o,
          type: `button`,
          "aria-expanded": i,
          onClick: a,
          children: s,
        })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function Pe(e) {
  let t = (0, Fe.c)(12),
    {
      children: n,
      items: r,
      batchSize: i,
      pinnedItem: a,
      renderExpandRow: o,
      visibleItemLimit: s,
    } = e,
    [c, l] = (0, q.useState)(0),
    u = s + c * (i ?? r.length),
    d,
    f;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== a ||
    t[3] !== o ||
    t[4] !== c ||
    t[5] !== u ||
    t[6] !== s
  ) {
    let e = r.slice(0, u),
      i = r.slice(u),
      p = a != null && i.includes(a),
      m = p ? i.filter((e) => e !== a) : i,
      h = c > 0 && m.length === 0;
    ((d = n(p ? [...e, a] : e)),
      (f =
        r.length > s && (h || m.length > 0)
          ? o({
              hiddenItems: m,
              isExpanded: h,
              onToggle: () => l((e) => (h ? 0 : e + 1)),
            })
          : null),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = o),
      (t[4] = c),
      (t[5] = u),
      (t[6] = s),
      (t[7] = d),
      (t[8] = f));
  } else ((d = t[7]), (f = t[8]));
  let p;
  return (
    t[9] !== d || t[10] !== f
      ? ((p = (0, J.jsxs)(J.Fragment, { children: [d, f] })),
        (t[9] = d),
        (t[10] = f),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
var Fe, q, J;
function Y() {
  return (Y = e(() => {
    ((Fe = R()), T(), (q = P()), ne(), (J = F()));
  }))();
}
function Ie(e) {
  let t = (0, X.c)(45),
    {
      cardIcon: n,
      cardIconContainer: r,
      cardIconContainerVariant: i,
      cardTitle: a,
      cardDescription: o,
      cardDescriptionPlacement: s,
      cardBadges: c,
      cardActions: l,
      isHighlighted: d,
      isContentDimmed: f,
      presentation: p,
      modalIconShape: m,
      modalTitle: h,
      modalTitleText: g,
      modalHeaderActions: _,
      modalDescription: v,
      modalBody: y,
      modalFooter: ee,
    } = e,
    [te, ne] = (0, Le.useState)(!1),
    re = (0, Le.useRef)(!1),
    b;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = () => {
        if (re.current) {
          re.current = !1;
          return;
        }
        ne(!0);
      }),
      (t[0] = b))
    : (b = t[0]);
  let x = I(b),
    S;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = () => {
        re.current = !0;
      }),
      (t[1] = S))
    : (S = t[1]);
  let ie = I(S),
    ae;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = () => {
        ne(!1);
      }),
      (t[2] = ae))
    : (ae = t[2]);
  let oe = ae,
    C = l != null && `group`,
    w;
  t[3] === C
    ? (w = t[4])
    : ((w = u(`justify-center border-none text-base select-none`, C)),
      (t[3] = C),
      (t[4] = w));
  let T = f && `opacity-60`,
    E;
  t[5] === T ? (E = t[6]) : ((E = u(T)), (t[5] = T), (t[6] = E));
  let D;
  t[7] !== l || t[8] !== ie || t[9] !== x
    ? ((D =
        typeof l == `function`
          ? l({ ignoreNextPreview: ie, openPreview: x })
          : l),
      (t[7] = l),
      (t[8] = ie),
      (t[9] = x),
      (t[10] = D))
    : (D = t[10]);
  let O;
  t[11] !== c ||
  t[12] !== o ||
  t[13] !== s ||
  t[14] !== n ||
  t[15] !== r ||
  t[16] !== i ||
  t[17] !== a ||
  t[18] !== d ||
  t[19] !== x ||
  t[20] !== p ||
  t[21] !== w ||
  t[22] !== E ||
  t[23] !== D
    ? ((O = (0, Z.jsx)(Ae, {
        className: w,
        contentClassName: E,
        icon: n,
        iconContainer: r,
        iconContainerVariant: i,
        title: a,
        description: o,
        descriptionClassName: `line-clamp-1 text-codex-description`,
        descriptionPlacement: s,
        badges: c,
        isHighlighted: d,
        presentation: p,
        actions: D,
        actionsPlacement: `center`,
        onClick: x,
      })),
      (t[11] = c),
      (t[12] = o),
      (t[13] = s),
      (t[14] = n),
      (t[15] = r),
      (t[16] = i),
      (t[17] = a),
      (t[18] = d),
      (t[19] = x),
      (t[20] = p),
      (t[21] = w),
      (t[22] = E),
      (t[23] = D),
      (t[24] = O))
    : (O = t[24]);
  let se = n ?? null,
    ce;
  t[25] === _
    ? (ce = t[26])
    : ((ce = typeof _ == `function` ? _({ closePreview: oe }) : _),
      (t[25] = _),
      (t[26] = ce));
  let k;
  t[27] === ee
    ? (k = t[28])
    : ((k = typeof ee == `function` ? ee({ closePreview: oe }) : ee),
      (t[27] = ee),
      (t[28] = k));
  let A;
  t[29] !== te || t[30] !== y
    ? ((A = typeof y == `function` ? y({ isOpen: te }) : y),
      (t[29] = te),
      (t[30] = y),
      (t[31] = A))
    : (A = t[31]);
  let j;
  t[32] !== te ||
  t[33] !== v ||
  t[34] !== m ||
  t[35] !== h ||
  t[36] !== g ||
  t[37] !== se ||
  t[38] !== ce ||
  t[39] !== k ||
  t[40] !== A
    ? ((j = (0, Z.jsx)(W, {
        icon: se,
        iconShape: m,
        title: h,
        titleText: g,
        headerActions: ce,
        description: v,
        isOpen: te,
        onOpenChange: ne,
        footer: k,
        children: A,
      })),
      (t[32] = te),
      (t[33] = v),
      (t[34] = m),
      (t[35] = h),
      (t[36] = g),
      (t[37] = se),
      (t[38] = ce),
      (t[39] = k),
      (t[40] = A),
      (t[41] = j))
    : (j = t[41]);
  let le;
  return (
    t[42] !== j || t[43] !== O
      ? ((le = (0, Z.jsxs)(Z.Fragment, { children: [O, j] })),
        (t[42] = j),
        (t[43] = O),
        (t[44] = le))
      : (le = t[44]),
    le
  );
}
var X, Le, Z;
function Re() {
  return (Re = e(() => {
    ((X = R()), T(), (Le = P()), ke(), Oe(), M(), (Z = F()));
  }))();
}
function ze({
  size: e,
  hasLargeIcon: t,
  smallClassName: n = `icon-md`,
  largeFallbackClassName: r = `h-5 w-5`,
}) {
  return e === `large` ? (t ? `h-full w-full` : r) : n;
}
function Be() {
  return (Be = e(() => {}))();
}
function Ve(e) {
  let r = (0, Ke.c)(119),
    {
      actionLabel: o,
      cardIcon: s,
      cardIconContainer: c,
      cardIconContainerVariant: u,
      cardDescriptionPlacement: d,
      cardTitle: f,
      hostId: p,
      hideCardActions: m,
      isHighlighted: h,
      presentation: g,
      skill: y,
      displayName: ne,
      installedStateAction: re,
      modalIconShape: b,
      showModalUninstall: S,
      toggleOnly: ie,
      scopeBadges: C,
      onSkillsUpdated: w,
    } = e,
    T = c === void 0 || c,
    E = m !== void 0 && m,
    D = h !== void 0 && h,
    O = re === void 0 ? `check` : re,
    A = S === void 0 || S,
    j = ie !== void 0 && ie,
    M = ge(l),
    N = ge(a),
    { platform: P } = ee(),
    F = ae(),
    de = Ee(),
    [fe, me] = (0, qe.useState)(null),
    I = ye(p).kind !== `local`,
    L = ne ?? y.name,
    R;
  r[0] !== w || r[1] !== M.queryClient
    ? ((R = (e) => {
        (w?.(e?.success === !0),
          M.queryClient.invalidateQueries({
            queryKey: i(`recommended-skills`),
          }));
      }),
      (r[0] = w),
      (r[1] = M.queryClient),
      (r[2] = R))
    : (R = r[2]);
  let z;
  r[3] !== L || r[4] !== F || r[5] !== M
    ? ((z = (e) => {
        let { success: t } = e;
        if (!t) {
          M.get(k).danger(
            F.formatMessage({
              id: `skills.card.removeFailed`,
              defaultMessage: `Failed to uninstall skill`,
              description: `Toast message shown when uninstalling a skill fails`,
            }),
            { errorAnalytics: { toastId: `skills.card.removeFailed` } },
          );
          return;
        }
        M.get(k).success(
          (0, Q.jsx)(v, {
            id: `skills.card.removeSuccess`,
            defaultMessage: `{skillName} skill uninstalled`,
            description: `Toast shown after successfully uninstalling a skill`,
            values: {
              skillName: (0, Q.jsx)(`span`, {
                className: `font-medium`,
                children: L,
              }),
            },
          }),
        );
      }),
      (r[3] = L),
      (r[4] = F),
      (r[5] = M),
      (r[6] = z))
    : (z = r[6]);
  let B;
  r[7] !== F || r[8] !== M
    ? ((B = () => {
        M.get(k).danger(
          F.formatMessage({
            id: `skills.card.removeFailed`,
            defaultMessage: `Failed to uninstall skill`,
            description: `Toast message shown when uninstalling a skill fails`,
          }),
          { errorAnalytics: { toastId: `skills.card.removeFailed` } },
        );
      }),
      (r[7] = F),
      (r[8] = M),
      (r[9] = B))
    : (B = r[9]);
  let xe;
  r[10] !== R || r[11] !== z || r[12] !== B
    ? ((xe = { onSettled: R, onSuccess: z, onError: B }),
      (r[10] = R),
      (r[11] = z),
      (r[12] = B),
      (r[13] = xe))
    : (xe = r[13]);
  let V = te(`remove-skill`, xe),
    H;
  r[14] !== p || r[15] !== M || r[16] !== y.name || r[17] !== y.path
    ? ((H = (e) =>
        oe(M, p).sendRequest(
          `skills/config/write`,
          y.name.includes(`:`)
            ? { name: y.name, enabled: e }
            : { path: y.path, enabled: e },
        )),
      (r[14] = p),
      (r[15] = M),
      (r[16] = y.name),
      (r[17] = y.path),
      (r[18] = H))
    : (H = r[18]);
  let U;
  r[19] !== L || r[20] !== w || r[21] !== M
    ? ((U = (e, t) => {
        w?.(!0);
        let n = t
          ? (0, Q.jsx)(v, {
              id: `skills.card.enableSuccess`,
              defaultMessage: `{skillName} skill enabled`,
              description: `Toast shown after successfully enabling a skill`,
              values: {
                skillName: (0, Q.jsx)(`span`, {
                  className: `font-medium`,
                  children: L,
                }),
              },
            })
          : (0, Q.jsx)(v, {
              id: `skills.card.disableSuccess`,
              defaultMessage: `{skillName} skill disabled`,
              description: `Toast shown after successfully disabling a skill`,
              values: {
                skillName: (0, Q.jsx)(`span`, {
                  className: `font-medium`,
                  children: L,
                }),
              },
            });
        M.get(k).success(n);
      }),
      (r[19] = L),
      (r[20] = w),
      (r[21] = M),
      (r[22] = U))
    : (U = r[22]);
  let W;
  r[23] !== F || r[24] !== M
    ? ((W = (e) => {
        (me(null),
          he.error(`Failed to update skill enabled state`, {
            safe: {},
            sensitive: { error: e },
          }),
          M.get(k).danger(
            F.formatMessage({
              id: `skills.card.toggleEnabledError`,
              defaultMessage: `Failed to update skill`,
              description: `Toast message shown when enabling or disabling a skill fails`,
            }),
            { errorAnalytics: { toastId: `skills.card.toggleEnabledError` } },
          ));
      }),
      (r[23] = F),
      (r[24] = M),
      (r[25] = W))
    : (W = r[25]);
  let Te;
  r[26] !== H || r[27] !== U || r[28] !== W
    ? ((Te = { mutationFn: H, onSuccess: U, onError: W }),
      (r[26] = H),
      (r[27] = U),
      (r[28] = W),
      (r[29] = Te))
    : (Te = r[29]);
  let G = x(Te),
    K = fe != null && (G.isPending || y.enabled !== fe) ? fe : y.enabled,
    Oe;
  r[30] === y ? (Oe = r[31]) : ((Oe = pe(y)), (r[30] = y), (r[31] = Oe));
  let ke = Oe,
    Ae;
  r[32] === K
    ? (Ae = r[33])
    : ((Ae = K
        ? null
        : (0, Q.jsx)(Se, {
            variant: `outline`,
            children: (0, Q.jsx)(v, {
              id: `skills.card.disabledBadge`,
              defaultMessage: `Disabled`,
              description: `Label shown next to the skill name when a skill is disabled`,
            }),
          })),
      (r[32] = K),
      (r[33] = Ae));
  let je;
  r[34] !== L || r[35] !== Ae
    ? ((je = (0, Q.jsx)(De, { kind: `Skill`, title: L, badge: Ae })),
      (r[34] = L),
      (r[35] = Ae),
      (r[36] = je))
    : (je = r[36]);
  let Ne = je,
    Pe;
  r[37] !== s || r[38] !== y
    ? ((Pe =
        s === void 0
          ? (0, Q.jsx)(Ge, {
              skill: y,
              size: y.interface?.iconLarge ? `large` : `small`,
            })
          : s),
      (r[37] = s),
      (r[38] = y),
      (r[39] = Pe))
    : (Pe = r[39]);
  let Fe = Pe,
    q = !I && y.scope !== `admin`,
    J = V.isPending && V.variables?.skillPath === y.path,
    Y = G.isPending,
    X = !K,
    Le;
  r[40] !== p || r[41] !== N || r[42] !== y.path
    ? ((Le = () => {
        we({
          scope: N,
          path: y.path,
          cwd: null,
          hostId: p,
          openInSidePanel: !0,
        });
      }),
      (r[40] = p),
      (r[41] = N),
      (r[42] = y.path),
      (r[43] = Le))
    : (Le = r[43]);
  let Z = Le,
    Re;
  r[44] !== M || r[45] !== y || r[46] !== de
    ? ((Re = () => {
        (t(M, ce, {}),
          de({
            activeProject: be(M.get(le)),
            prefillPrompt: _(y),
            startInSidebar: !0,
          }));
      }),
      (r[44] = M),
      (r[45] = y),
      (r[46] = de),
      (r[47] = Re))
    : (Re = r[47]);
  let ze = Re,
    Be = K ? $.disableSkill : $.enableSkill,
    Ve;
  r[48] !== K ||
  r[49] !== Z ||
  r[50] !== p ||
  r[51] !== F ||
  r[52] !== I ||
  r[53] !== Y ||
  r[54] !== Be ||
  r[55] !== P ||
  r[56] !== N ||
  r[57] !== y.path ||
  r[58] !== G
    ? ((Ve = (e) => {
        let { closePreview: t } = e;
        return (0, Q.jsxs)(`div`, {
          className: `flex items-center gap-2`,
          children: [
            (0, Q.jsx)(se, {
              tooltipContent: (0, Q.jsx)(v, { ...Be }),
              children: (0, Q.jsx)(`div`, {
                className: `flex items-center`,
                children: (0, Q.jsx)(_e, {
                  className: `h-token-button-composer`,
                  checked: K,
                  disabled: Y,
                  ariaLabel: F.formatMessage(Be),
                  onChange: (e) => {
                    (me(e), G.mutate(e));
                  },
                }),
              }),
            }),
            (0, Q.jsxs)(ve, {
              align: `end`,
              contentWidth: `icon`,
              triggerButton: (0, Q.jsx)(n, {
                pill: !0,
                label: F.formatMessage({
                  id: `skills.card.moreActions`,
                  defaultMessage: `More actions`,
                  description: `Aria label for the more actions menu in the skill preview modal`,
                }),
              }),
              children: [
                (0, Q.jsx)(ue.Item, {
                  disabled: I,
                  onSelect: () => {
                    (Z(), t());
                  },
                  children: (0, Q.jsx)(v, {
                    id: `skills.card.open`,
                    defaultMessage: `Open`,
                    description: `Button label to open a skill's files`,
                  }),
                }),
                (0, Q.jsxs)(ue.Item, {
                  disabled: I,
                  onSelect: () => {
                    we({
                      scope: N,
                      path: y.path,
                      cwd: null,
                      hostId: p,
                      target: `fileManager`,
                    });
                  },
                  children: [
                    P === `macOS` &&
                      (0, Q.jsx)(v, {
                        id: `skills.card.revealInFinder`,
                        defaultMessage: `Reveal in Finder`,
                        description: `Menu item to reveal an installed skill's file in Finder on macOS`,
                      }),
                    P === `windows` &&
                      (0, Q.jsx)(v, {
                        id: `skills.card.revealInFileExplorer`,
                        defaultMessage: `Reveal in File Explorer`,
                        description: `Menu item to reveal an installed skill's file in File Explorer on Windows`,
                      }),
                    P === `linux` &&
                      (0, Q.jsx)(v, {
                        id: `skills.card.revealInFileManager`,
                        defaultMessage: `Reveal in File Manager`,
                        description: `Menu item to reveal an installed skill's file in the system file manager on Linux`,
                      }),
                  ],
                }),
                (0, Q.jsx)(Ue, { hostId: p, path: y.path }),
              ],
            }),
          ],
        });
      }),
      (r[48] = K),
      (r[49] = Z),
      (r[50] = p),
      (r[51] = F),
      (r[52] = I),
      (r[53] = Y),
      (r[54] = Be),
      (r[55] = P),
      (r[56] = N),
      (r[57] = y.path),
      (r[58] = G),
      (r[59] = Ve))
    : (Ve = r[59]);
  let Je = Ve,
    Ye = K ? $.disableSkill : $.enableSkill,
    Xe;
  r[60] !== K || r[61] !== G
    ? ((Xe = K
        ? () => {
            (me(!1), G.mutate(!1));
          }
        : void 0),
      (r[60] = K),
      (r[61] = G),
      (r[62] = Xe))
    : (Xe = r[62]);
  let Ze = Xe,
    Qe;
  r[63] !== X || r[64] !== G
    ? ((Qe = X
        ? () => {
            (me(!0), G.mutate(!0));
          }
        : void 0),
      (r[63] = X),
      (r[64] = G),
      (r[65] = Qe))
    : (Qe = r[65]);
  let $e = Qe,
    et;
  r[66] !== q || r[67] !== p || r[68] !== V || r[69] !== y.path
    ? ((et = q
        ? () => {
            V.mutate({ hostId: p, skillPath: y.path });
          }
        : void 0),
      (r[66] = q),
      (r[67] = p),
      (r[68] = V),
      (r[69] = y.path),
      (r[70] = et))
    : (et = r[70]);
  let tt = et,
    nt;
  r[71] !== o ||
  r[72] !== K ||
  r[73] !== Ze ||
  r[74] !== $e ||
  r[75] !== Z ||
  r[76] !== tt ||
  r[77] !== E ||
  r[78] !== O ||
  r[79] !== F ||
  r[80] !== I ||
  r[81] !== J ||
  r[82] !== Y ||
  r[83] !== Ye ||
  r[84] !== j ||
  r[85] !== G
    ? ((nt = E
        ? void 0
        : O === `toggle`
          ? (e) => {
              let { ignoreNextPreview: t, openPreview: r } = e;
              return (0, Q.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  o
                    ? (0, Q.jsx)(`div`, {
                        className: `text-sm text-secondary`,
                        children: o,
                      })
                    : null,
                  j
                    ? null
                    : (0, Q.jsx)(`div`, {
                        className: `invisible opacity-0 transition-opacity group-hover:visible group-hover:opacity-100`,
                        children: (0, Q.jsxs)(ve, {
                          align: `end`,
                          contentWidth: `icon`,
                          triggerButton: (0, Q.jsx)(n, {
                            pill: !0,
                            label: F.formatMessage({
                              id: `skills.card.moreActions`,
                              defaultMessage: `More actions`,
                              description: `Aria label for the more actions menu in the skill preview modal`,
                            }),
                          }),
                          children: [
                            (0, Q.jsx)(ue.Item, {
                              disabled: I,
                              onSelect: () => {
                                (t(), Z());
                              },
                              children: (0, Q.jsx)(v, {
                                id: `skills.card.open`,
                                defaultMessage: `Open`,
                                description: `Button label to open a skill's files`,
                              }),
                            }),
                            (0, Q.jsx)(ue.Item, {
                              onSelect: r,
                              children: (0, Q.jsx)(v, {
                                id: `skills.card.details`,
                                defaultMessage: `Details`,
                                description: `Dropdown item label to open the skill details modal`,
                              }),
                            }),
                          ],
                        }),
                      }),
                  (0, Q.jsx)(se, {
                    tooltipContent: (0, Q.jsx)(v, { ...Ye }),
                    children: (0, Q.jsx)(_e, {
                      checked: K,
                      disabled: Y,
                      size: j ? `sm` : `default`,
                      ariaLabel: F.formatMessage(Ye),
                      onClick: He,
                      onChange: (e) => {
                        (me(e), G.mutate(e));
                      },
                    }),
                  }),
                ],
              });
            }
          : O === `menu`
            ? (0, Q.jsx)(Me, {
                disableMenuLabel: (0, Q.jsx)(v, {
                  id: `skills.card.disableMenuItem`,
                  defaultMessage: `Disable`,
                  description: `Menu item label for disabling a skill from a skill card`,
                }),
                enableButtonLabel: (0, Q.jsx)(v, { ...$.enableButton }),
                enabledStatusAriaLabel: F.formatMessage($.enabledStatus),
                isEnabled: K,
                isUninstalling: J,
                isUpdating: Y,
                menuLabel: F.formatMessage({
                  id: `skills.card.actionsMenu`,
                  defaultMessage: `Skill actions`,
                  description: `Aria label for the skill card actions menu trigger`,
                }),
                onDisable: Ze,
                onEnable: $e,
                onUninstall: tt,
                uninstallMenuLabel: (0, Q.jsx)(v, {
                  id: `skills.card.uninstallMenuItem`,
                  defaultMessage: `Uninstall`,
                  description: `Menu item label for uninstalling a skill from a skill card`,
                }),
              })
            : (0, Q.jsx)(Me, {
                enabledStatusAriaLabel: F.formatMessage($.enabledStatus),
                isEnabled: K,
                isUninstalling: J,
                isUpdating: Y,
              })),
      (r[71] = o),
      (r[72] = K),
      (r[73] = Ze),
      (r[74] = $e),
      (r[75] = Z),
      (r[76] = tt),
      (r[77] = E),
      (r[78] = O),
      (r[79] = F),
      (r[80] = I),
      (r[81] = J),
      (r[82] = Y),
      (r[83] = Ye),
      (r[84] = j),
      (r[85] = G),
      (r[86] = nt))
    : (nt = r[86]);
  let rt = nt,
    it = f ?? L,
    at;
  r[87] !== L || r[88] !== p || r[89] !== y.path
    ? ((at = (e) => {
        let { isOpen: t } = e;
        return (0, Q.jsx)(Ce, {
          hostId: p,
          isOpen: t,
          skillPath: y.path,
          titleText: L,
        });
      }),
      (r[87] = L),
      (r[88] = p),
      (r[89] = y.path),
      (r[90] = at))
    : (at = r[90]);
  let ot;
  r[91] !== q ||
  r[92] !== K ||
  r[93] !== ze ||
  r[94] !== p ||
  r[95] !== J ||
  r[96] !== Y ||
  r[97] !== V ||
  r[98] !== A ||
  r[99] !== y.path
    ? ((ot = (e) => {
        let { closePreview: t } = e;
        return (0, Q.jsx)(We, {
          canRemoveSkill: q && A,
          isRemoving: J,
          isUpdatingEnabled: Y,
          effectiveSkillEnabled: K,
          onUninstall: () => {
            (V.mutate({ hostId: p, skillPath: y.path }), t());
          },
          onTryInThread: ze,
        });
      }),
      (r[91] = q),
      (r[92] = K),
      (r[93] = ze),
      (r[94] = p),
      (r[95] = J),
      (r[96] = Y),
      (r[97] = V),
      (r[98] = A),
      (r[99] = y.path),
      (r[100] = ot))
    : (ot = r[100]);
  let st;
  return (
    r[101] !== rt ||
    r[102] !== d ||
    r[103] !== T ||
    r[104] !== u ||
    r[105] !== ke ||
    r[106] !== L ||
    r[107] !== X ||
    r[108] !== D ||
    r[109] !== Je ||
    r[110] !== b ||
    r[111] !== g ||
    r[112] !== C ||
    r[113] !== Fe ||
    r[114] !== it ||
    r[115] !== at ||
    r[116] !== ot ||
    r[117] !== Ne
      ? ((st = (0, Q.jsx)(Ie, {
          cardIcon: Fe,
          cardIconContainer: T,
          cardIconContainerVariant: u,
          cardTitle: it,
          cardDescription: ke,
          cardDescriptionPlacement: d,
          cardBadges: C,
          cardActions: rt,
          isHighlighted: D,
          isContentDimmed: X,
          presentation: g,
          modalIconShape: b,
          modalTitle: Ne,
          modalTitleText: L,
          modalHeaderActions: Je,
          modalDescription: ke,
          modalBody: at,
          modalFooter: ot,
        })),
        (r[101] = rt),
        (r[102] = d),
        (r[103] = T),
        (r[104] = u),
        (r[105] = ke),
        (r[106] = L),
        (r[107] = X),
        (r[108] = D),
        (r[109] = Je),
        (r[110] = b),
        (r[111] = g),
        (r[112] = C),
        (r[113] = Fe),
        (r[114] = it),
        (r[115] = at),
        (r[116] = ot),
        (r[117] = Ne),
        (r[118] = st))
      : (st = r[118]),
    st
  );
}
function He(e) {
  e.stopPropagation();
}
function Ue(e) {
  let t = (0, Ke.c)(10),
    { hostId: n, path: i } = e,
    a = ge(l),
    o;
  t[0] !== n || t[1] !== i
    ? ((o = { hostId: n, path: i }), (t[0] = n), (t[1] = i), (t[2] = o))
    : (o = t[2]);
  let { contents: s, error: c } = K(o),
    u = s === void 0 || c != null,
    d;
  t[3] !== s || t[4] !== a
    ? ((d = () => {
        s !== void 0 &&
          r(s).then((e) => {
            e &&
              a.get(k).success(
                (0, Q.jsx)(v, {
                  id: `skills.card.copiedSkillMarkdown`,
                  defaultMessage: `Copied SKILL.md`,
                  description: `Toast shown after copying an installed skill's original SKILL.md file`,
                }),
              );
          });
      }),
      (t[3] = s),
      (t[4] = a),
      (t[5] = d))
    : (d = t[5]);
  let f;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(v, {
        id: `skills.card.copySkillMarkdown`,
        defaultMessage: `Copy Markdown`,
        description: `Menu item for copying an installed skill's original SKILL.md file`,
      })),
      (t[6] = f))
    : (f = t[6]);
  let p;
  return (
    t[7] !== u || t[8] !== d
      ? ((p = (0, Q.jsx)(ue.Item, { disabled: u, onSelect: d, children: f })),
        (t[7] = u),
        (t[8] = d),
        (t[9] = p))
      : (p = t[9]),
    p
  );
}
function We(e) {
  let t = (0, Ke.c)(14),
    {
      canRemoveSkill: n,
      isRemoving: r,
      isUpdatingEnabled: i,
      effectiveSkillEnabled: a,
      onUninstall: o,
      onTryInThread: s,
    } = e,
    c;
  t[0] !== n || t[1] !== r || t[2] !== o
    ? ((c = n
        ? (0, Q.jsx)(h, {
            radius: `full`,
            color: `danger`,
            size: `toolbar`,
            disabled: r,
            onClick: o,
            children: (0, Q.jsx)(v, {
              id: `skills.card.uninstall`,
              defaultMessage: `Uninstall`,
              description: `Button label to remove a skill`,
            }),
          })
        : null),
      (t[0] = n),
      (t[1] = r),
      (t[2] = o),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] === c
    ? (l = t[5])
    : ((l = (0, Q.jsx)(`div`, {
        className: `flex items-center gap-2`,
        children: c,
      })),
      (t[4] = c),
      (t[5] = l));
  let u = !a || i,
    f,
    p;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(m, { "aria-hidden": !1, asset: d })),
      (p = (0, Q.jsx)(v, {
        id: `skills.card.try`,
        defaultMessage: `Try now`,
        description: `Button label to start a new task with a skill`,
      })),
      (t[6] = f),
      (t[7] = p))
    : ((f = t[6]), (p = t[7]));
  let g;
  t[8] !== s || t[9] !== u
    ? ((g = (0, Q.jsx)(`div`, {
        className: `flex items-center gap-2`,
        children: (0, Q.jsxs)(h, {
          radius: `full`,
          color: `primary`,
          size: `toolbar`,
          disabled: u,
          onClick: s,
          children: [f, p],
        }),
      })),
      (t[8] = s),
      (t[9] = u),
      (t[10] = g))
    : (g = t[10]);
  let _;
  return (
    t[11] !== l || t[12] !== g
      ? ((_ = (0, Q.jsxs)(`div`, {
          className: `flex w-full items-center justify-between gap-2`,
          children: [l, g],
        })),
        (t[11] = l),
        (t[12] = g),
        (t[13] = _))
      : (_ = t[13]),
    _
  );
}
function Ge(e) {
  let t = (0, Ke.c)(12),
    { skill: n, size: r } = e,
    i = r === void 0 ? `small` : r,
    a = !!n.interface?.iconLarge,
    o;
  i === `small` ? (o = 24) : a || (o = 20);
  let s, c;
  if (t[0] !== o || t[1] !== a || t[2] !== i || t[3] !== n) {
    let e = G(n, {
        size: i,
        fallbackSize: o,
        fallbackClassName: `text-secondary`,
      }),
      r;
    t[6] !== a || t[7] !== i
      ? ((r = ze({
          size: i,
          hasLargeIcon: a,
          largeFallbackClassName: `h-5 w-5`,
        })),
        (t[6] = a),
        (t[7] = i),
        (t[8] = r))
      : (r = t[8]);
    let l = `${r} text-secondary`;
    ((s = e),
      (c = Te(e, l, `text-secondary`)),
      (t[0] = o),
      (t[1] = a),
      (t[2] = i),
      (t[3] = n),
      (t[4] = s),
      (t[5] = c));
  } else ((s = t[4]), (c = t[5]));
  let l;
  return (
    t[9] !== s || t[10] !== c
      ? ((l = (0, Q.jsx)(s, { ...c })), (t[9] = s), (t[10] = c), (t[11] = l))
      : (l = t[11]),
    l
  );
}
var Ke, qe, Q, $;
function Je() {
  return (Je = e(() => {
    ((Ke = R()),
      g(),
      E(),
      A(),
      de(),
      (qe = P()),
      ne(),
      O(),
      V(),
      b(),
      L(),
      ie(),
      me(),
      C(),
      fe(),
      S(),
      B(),
      o(),
      z(),
      je(),
      j(),
      xe(),
      f(),
      re(),
      w(),
      p(),
      U(),
      Re(),
      Oe(),
      y(),
      H(),
      D(),
      N(),
      c(),
      (Q = F()),
      ($ = s({
        disableSkill: {
          id: `skills.card.disableSkill`,
          defaultMessage: `Disable skill`,
          description: `Label for the disable skill toggle on skill cards`,
        },
        enableSkill: {
          id: `skills.card.enableSkill`,
          defaultMessage: `Enable skill`,
          description: `Label for the enable skill toggle on skill cards`,
        },
        enabledStatus: {
          id: `skills.card.enabledStatus`,
          defaultMessage: `Skill enabled`,
          description: `Status label for an installed skill that is enabled`,
        },
        disabledStatus: {
          id: `skills.card.disabledStatus`,
          defaultMessage: `Skill disabled`,
          description: `Status label for an installed skill that is disabled`,
        },
        enableButton: {
          id: `skills.card.enableButton`,
          defaultMessage: `Enable`,
          description: `Button label for enabling a disabled skill from a skill card`,
        },
        uninstallSkill: {
          id: `skills.card.uninstallSkill`,
          defaultMessage: `Uninstall skill`,
          description: `Tooltip label for uninstalling a skill from a skill card`,
        },
      })));
  }))();
}
export {
  Ie as a,
  Pe as c,
  Be as i,
  Y as l,
  Je as n,
  Re as o,
  ze as r,
  Ne as s,
  Ve as t,
};
//# sourceMappingURL=skill-card-393effe25d44.js.map
