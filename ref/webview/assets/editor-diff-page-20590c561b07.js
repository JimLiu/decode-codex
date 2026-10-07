import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  IA as n,
  KNt as r,
  LE as i,
  ME as a,
  Nin as o,
  O5t as ee,
  Oin as te,
  P$ as s,
  PE as c,
  QT as l,
  RE as u,
  Rin as ne,
  Wj as re,
  XA as ie,
  XT as ae,
  Y5t as d,
  ZA as f,
  _7t as oe,
  cfn as p,
  dct as m,
  eln as se,
  f7t as h,
  hit as ce,
  iN as g,
  l0t as le,
  m7t as ue,
  mit as _,
  n7t as de,
  qNt as fe,
  rN as pe,
  sfn as me,
  uct as he,
  vYt as v,
  y7t as ge,
} from "./app-shared-122c56612a72.js";
import {
  $ht as _e,
  Ju as y,
  egt as b,
  nYt as ve,
  nft as ye,
  oft as be,
  qu as xe,
  sft as Se,
  tYt as Ce,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as we,
  t as x,
} from "./use-conversation-diff-comments-fb3ae03ffe9c.js";
import { t as Te } from "./diff-summary-f7ac0660791a.js";
import { c as S, n as C, s as Ee, t as w } from "./code-diff-240812c87d8e.js";
var T, De;
function E() {
  return (E = e(() => {
    (p(),
      (T = se()),
      (De = (e) =>
        (0, T.jsxs)(`svg`, {
          width: 24,
          height: 24,
          viewBox: `0 0 24 24`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, T.jsx)(`rect`, {
              x: 3.5,
              y: 4.5,
              width: 17,
              height: 15,
              rx: 3,
              stroke: `currentColor`,
              strokeWidth: 2,
            }),
            (0, T.jsx)(`path`, {
              d: `M6 8C6 7.44772 6.44772 7 7 7H10.25C10.8023 7 11.25 7.44772 11.25 8V16C11.25 16.5523 10.8023 17 10.25 17H7C6.44772 17 6 16.5523 6 16V8Z`,
              fill: `#F84E63`,
              fillOpacity: 0.5,
            }),
            (0, T.jsx)(`path`, {
              d: `M12.75 8C12.75 7.44772 13.1977 7 13.75 7H17C17.5523 7 18 7.44772 18 8V16C18 16.5523 17.5523 17 17 17H13.75C13.1977 17 12.75 16.5523 12.75 16V8Z`,
              fill: `#36D958`,
              fillOpacity: 0.5,
            }),
          ],
        })));
  }))();
}
var D, Oe;
function O() {
  return (O = e(() => {
    (p(),
      (D = se()),
      (Oe = (e) =>
        (0, D.jsxs)(`svg`, {
          width: 24,
          height: 24,
          viewBox: `0 0 24 24`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, D.jsx)(`rect`, {
              x: 3.5,
              y: 4.5,
              width: 17,
              height: 15,
              rx: 3,
              stroke: `currentColor`,
              strokeWidth: 2,
            }),
            (0, D.jsx)(`path`, {
              d: `M6 8C6 7.44772 6.44772 7 7 7H17C17.5523 7 18 7.44772 18 8V10.25C18 10.8023 17.5523 11.25 17 11.25H7C6.44772 11.25 6 10.8023 6 10.25V8Z`,
              fill: `#F84E63`,
              fillOpacity: 0.5,
            }),
            (0, D.jsx)(`path`, {
              d: `M6 13.75C6 13.1977 6.44772 12.75 7 12.75H17C17.5523 12.75 18 13.1977 18 13.75V16C18 16.5523 17.5523 17 17 17H7C6.44772 17 6 16.5523 6 16V13.75Z`,
              fill: `#36D958`,
              fillOpacity: 0.5,
            }),
          ],
        })));
  }))();
}
function k() {
  let e = (0, M.c)(5),
    t = j();
  if (`error` in t) {
    let n;
    return (
      e[0] === t.error
        ? (n = e[1])
        : ((n = (0, P.jsx)(`div`, {
            className: `p-4 text-danger`,
            children: t.error,
          })),
          (e[0] = t.error),
          (e[1] = n)),
      n
    );
  }
  let n;
  return (
    e[2] !== t.conversationId || e[3] !== t.diffContent
      ? ((n = (0, P.jsx)(A, {
          diffContent: t.diffContent,
          conversationId: t.conversationId,
        })),
        (e[2] = t.conversationId),
        (e[3] = t.diffContent),
        (e[4] = n))
      : (n = e[4]),
    n
  );
}
function A(e) {
  let r = (0, M.c)(95),
    { diffContent: te, conversationId: s } = e,
    c = ue(t),
    { comments: l, modelComments: u, setComments: d } = we(s),
    f;
  r[0] === te ? (f = r[1]) : ((f = ve(te)), (r[0] = te), (r[1] = f));
  let p = f,
    m;
  r[2] === p ? (m = r[3]) : ((m = Te(p)), (r[2] = p), (r[3] = m));
  let se = m,
    h = ge(ye),
    g = ge(Se),
    _;
  r[4] === s ? (_ = r[5]) : ((_ = ee(s)), (r[4] = s), (r[5] = _));
  let me = oe(ie, _),
    v = fe(me ?? `local`),
    y = ne(),
    b;
  r[6] === s ? (b = r[7]) : ((b = ee(s)), (r[6] = s), (r[7] = b));
  let be = oe(n, b),
    Ce = oe(re, s),
    x = de().state?.cwd || be,
    S;
  r[8] !== x || r[9] !== Ce
    ? ((S = Ce ?? (x == null ? [] : [x])), (r[8] = x), (r[9] = Ce), (r[10] = S))
    : (S = r[10]);
  let C = S,
    { fileCount: w, linesAdded: T, linesDeleted: E } = se,
    D = w <= Ae && T + E <= je,
    O;
  r[11] === w
    ? (O = r[12])
    : ((O = (0, P.jsx)(`span`, {
        className: `text-default`,
        children: (0, P.jsx)(o, {
          id: `codex.diffView.filesChanged`,
          defaultMessage: `{fileCount, plural, one {# file changed} other {# files changed}}`,
          description: `Label for the number of files changed in DiffView`,
          values: { fileCount: w },
        }),
      })),
      (r[11] = w),
      (r[12] = O));
  let k;
  r[13] !== T || r[14] !== E
    ? ((k =
        (T > 0 || E > 0) && (0, P.jsx)(_e, { linesAdded: T, linesRemoved: E })),
      (r[13] = T),
      (r[14] = E),
      (r[15] = k))
    : (k = r[15]);
  let A;
  r[16] !== O || r[17] !== k
    ? ((A = (0, P.jsxs)(`div`, {
        className: `flex items-center gap-2 text-sm`,
        children: [O, k],
      })),
      (r[16] = O),
      (r[17] = k),
      (r[18] = A))
    : (A = r[18]);
  let j;
  r[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, P.jsx)(Oe, { className: `icon-xs` })), (r[19] = j))
    : (j = r[19]);
  let N;
  r[20] === y
    ? (N = r[21])
    : ((N = y.formatMessage({
        id: `codex.diffView.switchToUnified`,
        defaultMessage: `Switch to unified diff`,
        description: `Tooltip to switch to unified diff view`,
      })),
      (r[20] = y),
      (r[21] = N));
  let F;
  r[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, P.jsx)(o, {
        id: `codex.diffView.switchToUnified`,
        defaultMessage: `Switch to unified diff`,
        description: `Tooltip to switch to unified diff view`,
      })),
      (r[22] = F))
    : (F = r[22]);
  let I;
  r[23] === N
    ? (I = r[24])
    : ((I = { id: `unified`, label: j, ariaLabel: N, tooltipContent: F }),
      (r[23] = N),
      (r[24] = I));
  let Me;
  r[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, P.jsx)(De, { className: `icon-xs` })), (r[25] = Me))
    : (Me = r[25]);
  let L;
  r[26] === y
    ? (L = r[27])
    : ((L = y.formatMessage({
        id: `codex.diffView.switchToSplit`,
        defaultMessage: `Switch to split diff`,
        description: `Tooltip to switch to split diff view`,
      })),
      (r[26] = y),
      (r[27] = L));
  let Ne;
  r[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = (0, P.jsx)(o, {
        id: `codex.diffView.switchToSplit`,
        defaultMessage: `Switch to split diff`,
        description: `Tooltip to switch to split diff view`,
      })),
      (r[28] = Ne))
    : (Ne = r[28]);
  let R;
  r[29] === L
    ? (R = r[30])
    : ((R = { id: `split`, label: Me, ariaLabel: L, tooltipContent: Ne }),
      (r[29] = L),
      (r[30] = R));
  let z;
  r[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, P.jsx)(Ee, { "aria-hidden": `true` })), (r[31] = z))
    : (z = r[31]);
  let B;
  r[32] === y
    ? (B = r[33])
    : ((B = y.formatMessage({
        id: `codex.diffView.auto`,
        defaultMessage: `Auto`,
        description: `Automatic per-file diff layout option`,
      })),
      (r[32] = y),
      (r[33] = B));
  let V;
  r[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, P.jsx)(o, {
        id: `codex.diffView.autoDescription`,
        defaultMessage: `Auto: split for additions and removals, inline for narrow panes or one-sided changes`,
        description: `Tooltip explaining automatic per-file diff layout`,
      })),
      (r[34] = V))
    : (V = r[34]);
  let H;
  r[35] === B
    ? (H = r[36])
    : ((H = { id: `auto`, label: z, ariaLabel: B, tooltipContent: V }),
      (r[35] = B),
      (r[36] = H));
  let U;
  r[37] !== I || r[38] !== R || r[39] !== H
    ? ((U = [I, R, H]), (r[37] = I), (r[38] = R), (r[39] = H), (r[40] = U))
    : (U = r[40]);
  let W;
  r[41] === c
    ? (W = r[42])
    : ((W = (e) => c.set(ye, e)), (r[41] = c), (r[42] = W));
  let G;
  r[43] !== h || r[44] !== U || r[45] !== W
    ? ((G = (0, P.jsx)(xe, {
        options: U,
        selectedId: h,
        onSelect: W,
        size: `toolbar`,
      })),
      (r[43] = h),
      (r[44] = U),
      (r[45] = W),
      (r[46] = G))
    : (G = r[46]);
  let Pe;
  r[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, P.jsx)(o, {
        id: `codex.diffView.richPreviewToggle`,
        defaultMessage: `Toggle rich preview`,
        description: `Tooltip to toggle rich previews in the diff view`,
      })),
      (r[47] = Pe))
    : (Pe = r[47]);
  let K;
  r[48] === y
    ? (K = r[49])
    : ((K = y.formatMessage({
        id: `codex.diffView.richPreviewToggle`,
        defaultMessage: `Toggle rich preview`,
        description: `Tooltip to toggle rich previews in the diff view`,
      })),
      (r[48] = y),
      (r[49] = K));
  let Fe = g ? `ghostActive` : `ghost`,
    q;
  r[50] !== g || r[51] !== c
    ? ((q = () => c.set(Se, !g)), (r[50] = g), (r[51] = c), (r[52] = q))
    : (q = r[52]);
  let J;
  r[53] === g
    ? (J = r[54])
    : ((J = g
        ? (0, P.jsx)(i, {
            className: `text-codex-description`,
            "aria-hidden": !1,
            asset: ce,
          })
        : (0, P.jsx)(i, {
            className: `text-codex-description`,
            "aria-hidden": !1,
            asset: he,
          })),
      (r[53] = g),
      (r[54] = J));
  let Y;
  r[55] !== g || r[56] !== K || r[57] !== Fe || r[58] !== q || r[59] !== J
    ? ((Y = (0, P.jsx)(ae, {
        tooltipContent: Pe,
        children: (0, P.jsx)(a, {
          "aria-label": K,
          "aria-pressed": g,
          color: Fe,
          size: `icon`,
          onClick: q,
          children: J,
        }),
      })),
      (r[55] = g),
      (r[56] = K),
      (r[57] = Fe),
      (r[58] = q),
      (r[59] = J),
      (r[60] = Y))
    : (Y = r[60]);
  let X;
  r[61] !== G || r[62] !== Y
    ? ((X = (0, P.jsxs)(`div`, {
        className: `flex items-center gap-1`,
        children: [G, Y],
      })),
      (r[61] = G),
      (r[62] = Y),
      (r[63] = X))
    : (X = r[63]);
  let Z;
  r[64] !== X || r[65] !== A
    ? ((Z = (0, P.jsxs)(`div`, {
        className: `flex items-center justify-between py-2 ps-6 pe-2`,
        children: [A, X],
      })),
      (r[64] = X),
      (r[65] = A),
      (r[66] = Z))
    : (Z = r[66]);
  let Q;
  if (
    r[67] !== l ||
    r[68] !== s ||
    r[69] !== x ||
    r[70] !== p ||
    r[71] !== h ||
    r[72] !== v ||
    r[73] !== u ||
    r[74] !== g ||
    r[75] !== d ||
    r[76] !== D ||
    r[77] !== C
  ) {
    let e;
    (r[79] !== l ||
    r[80] !== s ||
    r[81] !== x ||
    r[82] !== h ||
    r[83] !== v ||
    r[84] !== u ||
    r[85] !== g ||
    r[86] !== d ||
    r[87] !== D ||
    r[88] !== C
      ? ((e = (e, t) =>
          (0, P.jsx)(
            ke,
            {
              diff: e,
              hunkSeparators: `line-info`,
              viewType: h,
              richPreviewEnabled: g,
              stickyHeader: !0,
              diffViewWrap: !1,
              initialOpen: D && e.metadata.type !== `deleted`,
              cwd: x == null ? null : le(x),
              workspaceRoot: pe({
                cwd: x ?? null,
                path: e.metadata.name,
                workspaceRoots: C,
              }),
              hostConfig: v,
              conversationId: s,
              enableComments: !0,
              comments: l,
              modelComments: u,
              onCommentsChange: d,
              fullContentNextFallbackToDisk: !0,
            },
            t,
          )),
        (r[79] = l),
        (r[80] = s),
        (r[81] = x),
        (r[82] = h),
        (r[83] = v),
        (r[84] = u),
        (r[85] = g),
        (r[86] = d),
        (r[87] = D),
        (r[88] = C),
        (r[89] = e))
      : (e = r[89]),
      (Q = p.map(e)),
      (r[67] = l),
      (r[68] = s),
      (r[69] = x),
      (r[70] = p),
      (r[71] = h),
      (r[72] = v),
      (r[73] = u),
      (r[74] = g),
      (r[75] = d),
      (r[76] = D),
      (r[77] = C),
      (r[78] = Q));
  } else Q = r[78];
  let $;
  r[90] === Q
    ? ($ = r[91])
    : (($ = (0, P.jsx)(`div`, {
        className: `flex flex-col gap-1 overflow-y-auto p-[var(--padding-panel)] pt-0`,
        children: Q,
      })),
      (r[90] = Q),
      (r[91] = $));
  let Ie;
  return (
    r[92] !== Z || r[93] !== $
      ? ((Ie = (0, P.jsxs)(`div`, {
          className: `flex h-full flex-col`,
          children: [Z, $],
        })),
        (r[92] = Z),
        (r[93] = $),
        (r[94] = Ie))
      : (Ie = r[94]),
    Ie
  );
}
function ke(e) {
  let t = (0, M.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ initialOpen: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let [i, a] = (0, N.useState)(n),
    o;
  return (
    t[3] !== i || t[4] !== r
      ? ((o = (0, P.jsx)(w, { ...r, open: i, onOpenChange: a })),
        (t[3] = i),
        (t[4] = r),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function j() {
  let e = (0, M.c)(11),
    t = ne(),
    n = de(),
    r;
  bb0: {
    let i = n.state;
    if (i?.unifiedDiff && i.conversationId)
      try {
        let t = i.conversationId ?? null,
          n;
        (e[0] !== i.unifiedDiff || e[1] !== t
          ? ((n = { diffContent: i.unifiedDiff, conversationId: t }),
            (e[0] = i.unifiedDiff),
            (e[1] = t),
            (e[2] = n))
          : (n = e[2]),
          (r = n));
        break bb0;
      } catch {
        let n;
        e[3] === t
          ? (n = e[4])
          : ((n = t.formatMessage({
              id: `codex.diffView.failedToDecodeBase64Diff`,
              defaultMessage: `Couldn’t load this diff`,
              description: `Error message displayed when the diff cannot be decoded`,
            })),
            (e[3] = t),
            (e[4] = n));
        let i;
        (e[5] === n ? (i = e[6]) : ((i = { error: n }), (e[5] = n), (e[6] = i)),
          (r = i));
        break bb0;
      }
    let a;
    e[7] === t
      ? (a = e[8])
      : ((a = t.formatMessage({
          id: `codex.diffView.noDiffData`,
          defaultMessage: `No diff available`,
          description: `Error message displayed when there is no diff data`,
        })),
        (e[7] = t),
        (e[8] = a));
    let o;
    (e[9] === a ? (o = e[10]) : ((o = { error: a }), (e[9] = a), (e[10] = o)),
      (r = o));
  }
  return r;
}
var M, N, P, Ae, je;
function F() {
  return (F = e(() => {
    ((M = me()),
      m(),
      _(),
      h(),
      v(),
      (N = p()),
      te(),
      d(),
      f(),
      c(),
      u(),
      y(),
      l(),
      b(),
      E(),
      O(),
      g(),
      s(),
      r(),
      S(),
      C(),
      be(),
      Ce(),
      x(),
      (P = se()),
      (Ae = 25),
      (je = 2e3));
  }))();
}
F();
export { k as EditorDiffPage };
//# sourceMappingURL=editor-diff-page-20590c561b07.js.map
