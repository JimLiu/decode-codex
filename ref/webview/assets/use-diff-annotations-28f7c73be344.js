import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as n,
  Ayt as r,
  Dqt as i,
  EJt as a,
  FG as o,
  GJt as s,
  GS as c,
  HMt as l,
  Hcn as u,
  Hh as d,
  KJt as f,
  KNt as p,
  KS as m,
  LE as h,
  ME as g,
  MS as _,
  NG as v,
  NS as y,
  Nin as b,
  Oin as x,
  PE as S,
  PG as C,
  Q3 as w,
  QFt as T,
  QT as E,
  Q_ as D,
  RE as O,
  Rin as ee,
  UPt as k,
  US as A,
  UTt as j,
  Ucn as M,
  Uh as N,
  Uyt as P,
  WMt as te,
  WS as F,
  XE as I,
  XNt as L,
  XT as R,
  YE as ne,
  YPt as z,
  YS as re,
  ZFt as B,
  ZNt as V,
  ZS as H,
  Z_ as ie,
  cfn as U,
  d4t as ae,
  eC as W,
  eln as G,
  f7t as oe,
  h0 as K,
  jG as se,
  kJt as ce,
  l0 as le,
  l4t as ue,
  m0 as de,
  m7t as fe,
  nC as pe,
  qTt as q,
  rC as me,
  rq as he,
  sfn as ge,
  tC as _e,
  tq as ve,
  u0 as ye,
  vtt as be,
  wH as xe,
  y7t as Se,
} from "./app-shared-122c56612a72.js";
import {
  B0t as Ce,
  Cc as we,
  Gc as Te,
  Hj as J,
  Kvt as Ee,
  Oc as De,
  Ovt as Oe,
  P2t as Y,
  Qc as ke,
  Sc as Ae,
  Uc as je,
  Vj as Me,
  Wc as Ne,
  Xin as Pe,
  Xl as Fe,
  Zl as Ie,
  al as Le,
  au as Re,
  bX as ze,
  bc as Be,
  can as Ve,
  cl as He,
  cu as Ue,
  eMn as We,
  el as Ge,
  f3 as Ke,
  kc as qe,
  m3 as Je,
  oMn as Ye,
  p3 as Xe,
  q0t as Ze,
  ran as Qe,
  sl as $e,
  su as et,
  tl as tt,
  vbn as nt,
  xc as rt,
  yX as it,
  ybn as at,
} from "./app-initial-69cd8dbddec5.js";
import { lm as ot, um as st } from "./app-primary-1a9a7a89414a.js";
import {
  c as ct,
  l as lt,
  n as ut,
  r as dt,
} from "./pull-request-readonly-comment-171adbb4c41f.js";
import { r as ft, t as pt } from "./diff-comment-card-a726a989d0e5.js";
import { n as mt, t as ht } from "./row-62ae68b0e58e.js";
function gt(e) {
  for (let t of e) {
    if (!(t instanceof HTMLElement)) continue;
    let e = t.getAttribute(`data-line`) ?? t.getAttribute(`data-column-number`);
    if (e == null) continue;
    let n = Number.parseInt(e, 10);
    if (!Number.isNaN(n)) return n;
  }
  return null;
}
function _t() {
  return (_t = e(() => {}))();
}
function vt(e) {
  return e.flatMap((e) => {
    if (e.side !== `additions`) return [];
    switch (e.metadata.kind) {
      case `comment`:
        return [{ lineNumber: e.lineNumber, metadata: e.metadata }];
      case `draft-comment`:
        return [{ lineNumber: e.lineNumber, metadata: e.metadata }];
    }
  });
}
function yt(e) {
  switch (e.metadata.kind) {
    case `comment`:
      return {
        side: `additions`,
        lineNumber: e.lineNumber,
        metadata: e.metadata,
      };
    case `draft-comment`:
      return {
        side: `additions`,
        lineNumber: e.lineNumber,
        metadata: e.metadata,
      };
  }
}
var bt;
function xt() {
  return (xt = e(() => {
    bt = (e, t) => `${e}:${t}`;
  }))();
}
function St(e) {
  let t = (0, Ct.c)(9),
    [n, r] = V(`diff_comment_drafts`),
    i;
  t[0] !== n || t[1] !== e
    ? ((i = e ? (n?.[e] ?? {}) : {}), (t[0] = n), (t[1] = e), (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  t[3] !== e || t[4] !== r
    ? ((o = (t) => {
        e &&
          r((n) => {
            let r = n?.[e] ?? {},
              i = t(r);
            if (i === r) return n;
            let a = { ...n };
            return Object.keys(i).length === 0
              ? (delete a[e], a)
              : ((a[e] = i), a);
          });
      }),
      (t[3] = e),
      (t[4] = r),
      (t[5] = o))
    : (o = t[5]);
  let s = o,
    c;
  return (
    t[6] !== a || t[7] !== s
      ? ((c = { drafts: a, updateDrafts: s }),
        (t[6] = a),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
var Ct;
function wt() {
  return (wt = e(() => {
    ((Ct = ge()), L());
  }))();
}
function Tt(e) {
  let t = (0, Dt.c)(25),
    {
      commentEditor: n,
      commentText: r,
      initialComment: i,
      isSubmitting: a,
      onCancel: o,
      onDelete: s,
      onSubmit: c,
      showButtons: l,
      stopDictationRef: u,
    } = e,
    d;
  t[0] !== a || t[1] !== s || t[2] !== l
    ? ((d =
        s == null
          ? null
          : (0, X.jsx)(g, {
              color: l && !a ? `danger` : `ghost`,
              size: `compact`,
              onClick: s,
              children: (0, X.jsx)(b, {
                id: `code.diffComment.delete`,
                defaultMessage: `Delete`,
                description: `Delete a comment`,
              }),
            })),
      (t[0] = a),
      (t[1] = s),
      (t[2] = l),
      (t[3] = d))
    : (d = t[3]);
  let f = d,
    p = l && !a ? f : null,
    m;
  t[4] !== r ||
  t[5] !== f ||
  t[6] !== i ||
  t[7] !== a ||
  t[8] !== o ||
  t[9] !== c ||
  t[10] !== l
    ? ((m = (e) => {
        let {
            dictationButton: t,
            isDictating: n,
            transcriptionAction: s,
          } = e === void 0 ? {} : e,
          u = n !== void 0 && n,
          d = s === void 0 ? null : s;
        return l || a
          ? (0, X.jsxs)(`div`, {
              className: `flex items-center justify-end gap-2`,
              children: [
                t,
                l && !a
                  ? (0, X.jsx)(g, {
                      color: `ghost`,
                      size: `compact`,
                      onClick: o,
                      children: (0, X.jsx)(b, {
                        id: `code.diffComment.cancel`,
                        defaultMessage: `Cancel`,
                        description: `Cancel a comment`,
                      }),
                    })
                  : null,
                (0, X.jsx)(g, {
                  color: `primary`,
                  size: `compact`,
                  disabled: d != null || (!r && !u),
                  loading: a || d === `send`,
                  onClick: c,
                  children: i
                    ? (0, X.jsx)(b, {
                        id: `code.diffComment.save`,
                        defaultMessage: `Save`,
                        description: `Save a comment`,
                      })
                    : (0, X.jsx)(b, {
                        id: `code.diffComment.comment`,
                        defaultMessage: `Comment`,
                        description: `Comment on a code diff`,
                      }),
                }),
              ],
            })
          : f;
      }),
      (t[4] = r),
      (t[5] = f),
      (t[6] = i),
      (t[7] = a),
      (t[8] = o),
      (t[9] = c),
      (t[10] = l),
      (t[11] = m))
    : (m = t[11]);
  let h = m,
    _;
  t[12] === p
    ? (_ = t[13])
    : ((_ = p ?? (0, X.jsx)(`div`, {})), (t[12] = p), (t[13] = _));
  let v;
  t[14] === h ? (v = t[15]) : ((v = h()), (t[14] = h), (t[15] = v));
  let y;
  t[16] !== _ || t[17] !== v
    ? ((y = (0, X.jsxs)(`div`, {
        className: `flex w-full items-center justify-between gap-2`,
        children: [_, v],
      })),
      (t[16] = _),
      (t[17] = v),
      (t[18] = y))
    : (y = t[18]);
  let x = y;
  if (!l || a) return x;
  let S;
  return (
    t[19] !== n || t[20] !== p || t[21] !== c || t[22] !== h || t[23] !== u
      ? ((S = (0, X.jsxs)(X.Fragment, {
          children: [
            null,
            (0, X.jsx)(X.Fragment, {
              children: (0, X.jsx)(Et, {
                commentEditor: n,
                leadingAction: p,
                onSubmit: c,
                stopDictationRef: u,
                renderTrailingActions: h,
              }),
            }),
          ],
        })),
        (t[19] = n),
        (t[20] = p),
        (t[21] = c),
        (t[22] = h),
        (t[23] = u),
        (t[24] = S))
      : (S = t[24]),
    S
  );
}
function Et(e) {
  let t = (0, Dt.c)(79),
    {
      commentEditor: n,
      leadingAction: r,
      onSubmit: i,
      stopDictationRef: a,
      renderTrailingActions: o,
    } = e,
    c = fe(s),
    l = ee(),
    u = we() === !0,
    d = te(ne),
    f;
  t[0] !== n || t[1] !== i || t[2] !== a
    ? ((f = async (e, t) => {
        let r = await n.dictation.finish(e);
        r !== `cancelled` &&
          (r === `not-active` && n.insertDictationText(e),
          (a.current = null),
          t === `send` && i());
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = f))
    : (f = t[3]);
  let p = f,
    m;
  t[4] === n ? (m = t[5]) : ((m = () => n.getText()), (t[4] = n), (t[5] = m));
  let h, g, _;
  t[6] === n.dictation
    ? ((h = t[7]), (g = t[8]), (_ = t[9]))
    : ((h = () => n.dictation.start()),
      (g = (e) => n.dictation.update(e)),
      (_ = () => n.dictation.cancel()),
      (t[6] = n.dictation),
      (t[7] = h),
      (t[8] = g),
      (t[9] = _));
  let v, y;
  t[10] === p
    ? ((v = t[11]), (y = t[12]))
    : ((v = (e) => p(e, `insert`)),
      (y = (e) => p(e, `send`)),
      (t[10] = p),
      (t[11] = v),
      (t[12] = y));
  let b;
  t[13] !== l || t[14] !== c || t[15] !== a
    ? ((b = (e) => {
        ((a.current = null),
          c.get(z).danger(Be(l, `start`, e).message, {
            errorAnalytics: {
              toastId: `codeDiffCommentFooter.onStartError.start`,
            },
          }));
      }),
      (t[13] = l),
      (t[14] = c),
      (t[15] = a),
      (t[16] = b))
    : (b = t[16]);
  let x;
  t[17] !== n.dictation || t[18] !== l || t[19] !== c || t[20] !== a
    ? ((x = (e) => {
        ((a.current = null),
          n.dictation.cancel(),
          c.get(z).danger(Be(l, `transcription`, e).message, {
            errorAnalytics: {
              toastId: `codeDiffCommentFooter.onTranscribeError.transcription`,
            },
          }));
      }),
      (t[17] = n.dictation),
      (t[18] = l),
      (t[19] = c),
      (t[20] = a),
      (t[21] = x))
    : (x = t[21]);
  let S;
  t[22] !== l || t[23] !== c || t[24] !== a
    ? ((S = () => {
        ((a.current = null),
          c.get(z).danger(
            l.formatMessage({
              id: `composer.dictation.unsupported`,
              defaultMessage: `Dictation is not available on this device`,
              description: `Toast text shown when dictation is not supported on the current device`,
            }),
            { errorAnalytics: { toastId: `composer.dictation.unsupported` } },
          ));
      }),
      (t[22] = l),
      (t[23] = c),
      (t[24] = a),
      (t[25] = S))
    : (S = t[25]);
  let {
      canRetryDictation: C,
      isDictationStarting: T,
      isDictating: E,
      isMicrophoneBusy: D,
      isTranscribing: O,
      retryDictation: k,
      startDictation: A,
      stopDictation: j,
      transcriptionAction: M,
      waveformCanvasRef: N,
    } = qe({
      productSurface: `work`,
      enabled: u,
      waveformVariant: d ? `dictation` : `scrolling`,
      getSurroundingText: m,
      onTranscriptStart: h,
      onTranscriptUpdate: g,
      onTranscriptCancel: _,
      onRecordingStarted: () => {
        ((a.current = P), n.focus());
      },
      onTranscriptInsert: v,
      onTranscriptSend: y,
      onStartError: b,
      onTranscribeError: x,
      onUnsupported: S,
    }),
    P = j,
    F;
  t[26] !== E || t[27] !== O || t[28] !== P
    ? ((F = () => (E || O ? P : null)),
      (t[26] = E),
      (t[27] = O),
      (t[28] = P),
      (t[29] = F))
    : (F = t[29]);
  let I;
  (t[30] !== E || t[31] !== O || t[32] !== P
    ? ((I = [E, O, P]), (t[30] = E), (t[31] = O), (t[32] = P), (t[33] = I))
    : (I = t[33]),
    (0, Ot.useImperativeHandle)(a, F, I));
  let L;
  t[34] === P
    ? (L = t[35])
    : ((L = () => () => {
        P(`abort`);
      }),
      (t[34] = P),
      (t[35] = L));
  let R;
  (t[36] === P ? (R = t[37]) : ((R = [P]), (t[36] = P), (t[37] = R)),
    (0, Ot.useLayoutEffect)(L, R));
  let re;
  t[38] !== n || t[39] !== P || t[40] !== a
    ? ((re = (e) => {
        (e === `abort` && (a.current = null), n.focus(), P(e));
      }),
      (t[38] = n),
      (t[39] = P),
      (t[40] = a),
      (t[41] = re))
    : (re = t[41]);
  let B = re;
  if (!d && (E || O)) {
    let e;
    return (
      t[42] !== B || t[43] !== M || t[44] !== N
        ? ((e = (0, X.jsx)(`div`, {
            className: `w-full`,
            children: (0, X.jsx)(Ne, {
              noBottomMargin: !0,
              noHorizontalPadding: !0,
              primaryIcon: w,
              stopDictation: B,
              transcriptionAction: M,
              waveformCanvasRef: N,
            }),
          })),
          (t[42] = B),
          (t[43] = M),
          (t[44] = N),
          (t[45] = e))
        : (e = t[45]),
      e
    );
  }
  let V;
  t[46] === r
    ? (V = t[47])
    : ((V = r ?? (0, X.jsx)(`div`, {})), (t[46] = r), (t[47] = V));
  let H = d && E,
    ie = u && !(d && M === `send`),
    U;
  t[48] !== n || t[49] !== D || t[50] !== k || t[51] !== P || t[52] !== a
    ? ((U = () => {
        if (D) return Promise.resolve();
        let e = (e) => {
          P(e);
        };
        return (
          (a.current = e),
          n.focus(),
          k().then(() => {
            a.current === e && (a.current = null);
          })
        );
      }),
      (t[48] = n),
      (t[49] = D),
      (t[50] = k),
      (t[51] = P),
      (t[52] = a),
      (t[53] = U))
    : (U = t[53]);
  let ae = d ? N : void 0,
    W;
  t[54] !== D || t[55] !== i || t[56] !== A || t[57] !== P || t[58] !== a
    ? ((W = (e) => {
        if (D) return Promise.resolve();
        let t = (e) => {
          (P(`abort`),
            e === `send` && a.current === t && ((a.current = null), i()));
        };
        return (
          (a.current = t),
          A(e).then(() => {
            a.current === t && (a.current = null);
          })
        );
      }),
      (t[54] = D),
      (t[55] = i),
      (t[56] = A),
      (t[57] = P),
      (t[58] = a),
      (t[59] = W))
    : (W = t[59]);
  let G;
  t[60] !== C ||
  t[61] !== B ||
  t[62] !== T ||
  t[63] !== D ||
  t[64] !== O ||
  t[65] !== H ||
  t[66] !== ie ||
  t[67] !== U ||
  t[68] !== ae ||
  t[69] !== W
    ? ((G = (0, X.jsx)(je, {
        canRetryDictation: C,
        disabled: D,
        isStarting: T,
        isDictating: H,
        isTranscribing: O,
        isVisible: ie,
        retryDictation: U,
        size: `compact`,
        waveformCanvasRef: ae,
        stopDictation: B,
        startDictation: W,
      })),
      (t[60] = C),
      (t[61] = B),
      (t[62] = T),
      (t[63] = D),
      (t[64] = O),
      (t[65] = H),
      (t[66] = ie),
      (t[67] = U),
      (t[68] = ae),
      (t[69] = W),
      (t[70] = G))
    : (G = t[70]);
  let oe;
  t[71] !== E || t[72] !== o || t[73] !== G || t[74] !== M
    ? ((oe = o({ isDictating: E, transcriptionAction: M, dictationButton: G })),
      (t[71] = E),
      (t[72] = o),
      (t[73] = G),
      (t[74] = M),
      (t[75] = oe))
    : (oe = t[75]);
  let K;
  return (
    t[76] !== V || t[77] !== oe
      ? ((K = (0, X.jsxs)(`div`, {
          className: `flex w-full items-center justify-between gap-2`,
          children: [V, oe],
        })),
        (t[76] = V),
        (t[77] = oe),
        (t[78] = K))
      : (K = t[78]),
    K
  );
}
var Dt, Ot, X;
function kt() {
  return (kt = e(() => {
    ((Dt = ge()),
      oe(),
      (Ot = U()),
      x(),
      Te(),
      De(),
      Ae(),
      be(),
      k(),
      f(),
      I(),
      l(),
      rt(),
      S(),
      (X = G()));
  }))();
}
function At(e) {
  let t = (0, Nt.c)(14),
    { alt: n, fallbackName: r } = e,
    { accountId: i, authMethod: a, email: s, userId: c } = o(),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { enabled: !0 }), (t[0] = l))
    : (l = t[0]);
  let { data: u } = v(l),
    { data: d } = Ze(),
    f = i ?? u?.accountId ?? null,
    p = a === `chatgpt`,
    m = c ?? u?.userId ?? null,
    h;
  t[1] !== f || t[2] !== p || t[3] !== m
    ? ((h = { accountId: f, enabled: p, userId: m }),
      (t[1] = f),
      (t[2] = p),
      (t[3] = m),
      (t[4] = h))
    : (h = t[4]);
  let { data: g } = Ee(h),
    _ = d?.structure?.toLowerCase() === `personal`,
    y = g?.imageUrl,
    b = _ ? (d?.profile_picture_url ?? null) : null,
    x;
  t[5] !== y || t[6] !== b
    ? ((x = (0, Pt.default)([y, b].filter(jt))),
      (t[5] = y),
      (t[6] = b),
      (t[7] = x))
    : (x = t[7]);
  let S = x,
    C =
      g?.displayName ??
      g?.username ??
      (_ ? d?.name : null) ??
      s ??
      u?.email ??
      r,
    w = S[0] ?? `fallback`,
    T = c ?? u?.userId ?? void 0,
    E;
  return (
    t[8] !== n || t[9] !== S || t[10] !== C || t[11] !== T || t[12] !== w
      ? ((E = (0, It.jsx)(
          Mt,
          { alt: n, colorKey: T, imageUrls: S, name: C },
          w,
        )),
        (t[8] = n),
        (t[9] = S),
        (t[10] = C),
        (t[11] = T),
        (t[12] = w),
        (t[13] = E))
      : (E = t[13]),
    E
  );
}
function jt(e) {
  return e != null;
}
function Mt(e) {
  let t = (0, Nt.c)(15),
    { alt: n, colorKey: r, imageUrls: i, name: a } = e,
    [o, s] = (0, Ft.useState)(!1),
    c = i[0] ?? null,
    { isError: l, src: u } = Je(c);
  if ((o || l) && i.length > 1) {
    let e;
    t[0] === i ? (e = t[1]) : ((e = i.slice(1)), (t[0] = i), (t[1] = e));
    let o = e,
      s;
    return (
      t[2] !== n || t[3] !== r || t[4] !== o || t[5] !== a
        ? ((s = (0, It.jsx)(
            Mt,
            { alt: n, colorKey: r, imageUrls: o, name: a },
            o[0],
          )),
          (t[2] = n),
          (t[3] = r),
          (t[4] = o),
          (t[5] = a),
          (t[6] = s))
        : (s = t[6]),
      s
    );
  }
  let d = o || l ? null : u,
    f;
  t[7] === c
    ? (f = t[8])
    : ((f = c == null ? void 0 : () => s(!0)), (t[7] = c), (t[8] = f));
  let p;
  return (
    t[9] !== n || t[10] !== r || t[11] !== a || t[12] !== d || t[13] !== f
      ? ((p = (0, It.jsx)(it, {
          alt: n,
          colorKey: r,
          name: a,
          src: d,
          onImageError: f,
        })),
        (t[9] = n),
        (t[10] = r),
        (t[11] = a),
        (t[12] = d),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
var Nt, Pt, Ft, It;
function Lt() {
  return (Lt = e(() => {
    ((Nt = ge()),
      (Pt = t(xe(), 1)),
      (Ft = U()),
      C(),
      se(),
      Ke(),
      Ce(),
      ze(),
      Oe(),
      (It = G()));
  }))();
}
function Rt(e) {
  let t = (0, zt.c)(20),
    { open: r, onConfirm: i, onOpenChange: a } = e,
    o;
  t[0] !== i || t[1] !== a
    ? ((o = (e) => {
        (e.preventDefault(), a(!1), i());
      }),
      (t[0] = i),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    l;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Z.jsx)(W, {
        className: `contents`,
        children: (0, Z.jsx)(b, {
          id: `code.diffComment.dismissConfirmation.title`,
          defaultMessage: `Dismiss this review comment?`,
          description: `Title for the confirmation dialog shown before hiding a model-authored review comment from a code diff`,
        }),
      })),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Z.jsx)(m, {
        children: (0, Z.jsx)(c, {
          title: l,
          subtitle: (0, Z.jsx)(n, {
            className: `contents`,
            children: (0, Z.jsx)(b, {
              id: `code.diffComment.dismissConfirmation.description`,
              defaultMessage: `The comment will be hidden from the diff but remain in the task transcript`,
              description: `Explanation that dismissing a model-authored review comment hides it from the diff without deleting it from the task transcript`,
            }),
          }),
        }),
      })),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] === a ? (d = t[6]) : ((d = () => a(!1)), (t[5] = a), (t[6] = d));
  let f;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Z.jsx)(b, {
        id: `code.diffComment.dismissConfirmation.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button for keeping a model-authored review comment visible in a code diff`,
      })),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] === d
    ? (p = t[9])
    : ((p = (0, Z.jsx)(g, {
        color: `secondary`,
        type: `button`,
        onClick: d,
        children: f,
      })),
      (t[8] = d),
      (t[9] = p));
  let h;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Z.jsx)(g, {
        color: `danger`,
        type: `submit`,
        children: (0, Z.jsx)(b, {
          id: `code.diffComment.dismissConfirmation.confirm`,
          defaultMessage: `Dismiss`,
          description: `Confirm button for hiding a model-authored review comment from a code diff`,
        }),
      })),
      (t[10] = h))
    : (h = t[10]);
  let _;
  t[11] === p
    ? (_ = t[12])
    : ((_ = (0, Z.jsx)(m, { children: (0, Z.jsxs)(F, { children: [p, h] }) })),
      (t[11] = p),
      (t[12] = _));
  let v;
  t[13] !== s || t[14] !== _
    ? ((v = (0, Z.jsxs)(A, { as: `form`, onSubmit: s, children: [u, _] })),
      (t[13] = s),
      (t[14] = _),
      (t[15] = v))
    : (v = t[15]);
  let y;
  return (
    t[16] !== a || t[17] !== r || t[18] !== v
      ? ((y = (0, Z.jsx)(H, {
          open: r,
          onOpenChange: a,
          showDialogClose: !1,
          size: `compact`,
          children: v,
        })),
        (t[16] = a),
        (t[17] = r),
        (t[18] = v),
        (t[19] = y))
      : (y = t[19]),
    y
  );
}
var zt, Z;
function Bt() {
  return (Bt = e(() => {
    ((zt = ge()), x(), S(), _e(), re(), (Z = G()));
  }))();
}
function Vt(e) {
  let t = (0, Jt.c)(141),
    {
      filePath: n,
      workspaceRoot: r,
      source: i,
      side: a,
      lineNumber: o,
      startLine: s,
      startSide: c,
      localDiffHunk: l,
      authorLabel: d,
      authorAvatarUrl: f,
      onSubmit: p,
      onDelete: m,
      onDismiss: v,
      onClose: y,
      initialComment: x,
      initialDraftText: S,
      onDraftTextChange: C,
      onUnsavedChange: w,
      isSubmitting: T,
    } = e,
    E = T !== void 0 && T,
    D = i === `model`,
    O = i === `user` && d == null,
    k;
  t[0] === x ? (k = t[1]) : ((k = x ? B(x) : ``), (t[0] = x), (t[1] = k));
  let A = k,
    j = S ?? A,
    M = x?.position.start_line ?? s ?? o,
    N = x?.position.line ?? o,
    [P, te] = (0, Q.useState)(j),
    [F, I] = (0, Q.useState)(!x && !D),
    [L, ne] = (0, Q.useState)(!1),
    [z, re] = (0, Q.useState)(!1),
    V = (0, Q.useRef)(null),
    H = (0, Q.useRef)(null),
    U = (0, Q.useRef)(null),
    ae = (0, Q.useRef)(x != null),
    W = ee(),
    G =
      i === `model`
        ? W.formatMessage({
            id: `code.diffComment.modelCommentAuthor`,
            defaultMessage: `Codex`,
            description: `Author label shown for model-authored local diff comments`,
          })
        : (d ??
          W.formatMessage({
            id: `code.diffComment.currentUserAuthor`,
            defaultMessage: `You`,
            description: `Author label for the current user's local diff comments`,
          })),
    oe = Xe(i === `user` ? (f ?? null) : null),
    K = O
      ? W.formatMessage({
          id: `code.diffComment.currentUserAvatarAlt`,
          defaultMessage: `Your avatar`,
          description: `Alt text for the current user's avatar on a local diff comment`,
        })
      : W.formatMessage(
          {
            id: `code.diffComment.authorAvatarAlt`,
            defaultMessage: `{author} avatar`,
            description: `Alt text for an author's avatar on a diff comment`,
          },
          { author: G },
        ),
    se;
  if (i === `model`) {
    let e;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(h, { asset: ie })), (t[2] = e))
      : (e = t[2]);
    let n;
    (t[3] === K
      ? (n = t[4])
      : ((n = (0, $.jsx)(`span`, {
          "aria-label": K,
          className: `flex size-6 shrink-0 items-center justify-center rounded-full border border-border/20 bg-surface-secondary/60 text-default`,
          role: `img`,
          children: e,
        })),
        (t[3] = K),
        (t[4] = n)),
      (se = n));
  } else if (O) {
    let e;
    (t[5] !== K || t[6] !== G
      ? ((e = (0, $.jsx)(At, { alt: K, fallbackName: G })),
        (t[5] = K),
        (t[6] = G),
        (t[7] = e))
      : (e = t[7]),
      (se = e));
  } else {
    let e;
    (t[8] !== K || t[9] !== oe || t[10] !== G
      ? ((e = (0, $.jsx)(`span`, {
          className: Me.avatar,
          children: (0, $.jsx)(it, { alt: K, name: G, src: oe }),
        })),
        (t[8] = K),
        (t[9] = oe),
        (t[10] = G),
        (t[11] = e))
      : (e = t[11]),
      (se = e));
  }
  let ce;
  t[12] !== W || t[13] !== L
    ? ((ce = L
        ? W.formatMessage({
            id: `pullRequestsPage.detail.expandComment`,
            defaultMessage: `Expand`,
            description: `Accessible label for the button that expands a collapsed pull request comment`,
          })
        : W.formatMessage({
            id: `pullRequestsPage.detail.collapseComment`,
            defaultMessage: `Collapse`,
            description: `Accessible label for the button that collapses an expanded pull request comment`,
          })),
      (t[12] = W),
      (t[13] = L),
      (t[14] = ce))
    : (ce = t[14]);
  let le = ce,
    ue;
  t[15] === W
    ? (ue = t[16])
    : ((ue = W.formatMessage({
        id: `code.diffComment.dismiss`,
        defaultMessage: `Dismiss comment`,
        description: `Accessible label for dismissing a model-authored comment from a code diff`,
      })),
      (t[15] = W),
      (t[16] = ue));
  let de = ue,
    fe;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = Le()), (t[17] = fe))
    : (fe = t[17]);
  let q = fe,
    me;
  (t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = () => {
        q.view.isDestroyed || q.destroy();
      }),
      (t[18] = me))
    : (me = t[18]),
    $e(me, q));
  let he;
  t[19] !== x?.replyToReviewThreadId || t[20] !== D
    ? ((he = () => {
        if (!(V.current == null || D || x?.replyToReviewThreadId != null))
          return Ve(document.body, (e) => {
            let t = H.current;
            e.defaultPrevented ||
              e.key !== `Escape` ||
              t == null ||
              (e.preventDefault(),
              e.stopPropagation(),
              (H.current = null),
              q.focus(),
              t(`abort`));
          });
      }),
      (t[19] = x?.replyToReviewThreadId),
      (t[20] = D),
      (t[21] = he))
    : (he = t[21]);
  let ge = x?.replyToReviewThreadId,
    _e;
  (t[22] !== D || t[23] !== ge
    ? ((_e = [q, ge, D]), (t[22] = D), (t[23] = ge), (t[24] = _e))
    : (_e = t[24]),
    (0, Q.useEffect)(he, _e));
  let ve;
  t[25] === D
    ? (ve = t[26])
    : ((ve = (e) => {
        if (D) return;
        let t = e.target;
        t &&
          (t.closest(`.ProseMirror,button,input,select,a,[role='button']`) ||
            (e.preventDefault(), q.focus()));
      }),
      (t[25] = D),
      (t[26] = ve));
  let ye = ve,
    be,
    xe;
  (t[27] === j
    ? ((be = t[28]), (xe = t[29]))
    : ((be = () => {
        (q.getText() !== j && q.setPromptText(j), te(j));
      }),
      (xe = [q, j]),
      (t[27] = j),
      (t[28] = be),
      (t[29] = xe)),
    (0, Q.useEffect)(be, xe));
  let Se;
  t[30] === C
    ? (Se = t[31])
    : ((Se = (e) => {
        (te(e), C?.(e));
      }),
      (t[30] = C),
      (t[31] = Se));
  let Ce = Se,
    we,
    Te;
  (t[32] === x
    ? ((we = t[33]), (Te = t[34]))
    : ((we = () => {
        let e = x != null;
        (!ae.current && e && (I(!1), q.view.dom.blur()), (ae.current = e));
      }),
      (Te = [q, x]),
      (t[32] = x),
      (t[33] = we),
      (t[34] = Te)),
    (0, Q.useEffect)(we, Te));
  let J;
  if (t[35] !== P || t[36] !== x || t[37] !== A || t[38] !== D) {
    if (((J = !1), !D)) {
      if (x) J = P !== A;
      else {
        let e;
        (t[40] === P ? (e = t[41]) : ((e = P.trim()), (t[40] = P), (t[41] = e)),
          (J = e.length > 0));
      }
    }
    ((t[35] = P), (t[36] = x), (t[37] = A), (t[38] = D), (t[39] = J));
  } else J = t[39];
  let Ee;
  t[42] !== J || t[43] !== w
    ? ((Ee = () => {
        w && U.current !== J && ((U.current = J), w(J));
      }),
      (t[42] = J),
      (t[43] = w),
      (t[44] = Ee))
    : (Ee = t[44]);
  let De;
  (t[45] !== J || t[46] !== w
    ? ((De = [J, w]), (t[45] = J), (t[46] = w), (t[47] = De))
    : (De = t[47]),
    (0, Q.useEffect)(Ee, De));
  let Oe;
  t[48] !== n ||
  t[49] !== x ||
  t[50] !== E ||
  t[51] !== o ||
  t[52] !== l ||
  t[53] !== y ||
  t[54] !== p ||
  t[55] !== D ||
  t[56] !== a ||
  t[57] !== s ||
  t[58] !== c
    ? ((Oe = () => {
        if (D || E) return;
        if (H.current != null) {
          H.current(`send`);
          return;
        }
        let e = q.getText();
        if (!e) return;
        let t = x
          ? { ...x, content: [{ content_type: `text`, text: e }] }
          : {
              type: `comment`,
              content: [{ content_type: `text`, text: e }],
              position: {
                side: a === `deletions` ? `left` : `right`,
                path: n,
                line: o,
                ...(s != null && (s !== o || c !== a) ? { start_line: s } : {}),
                ...(c != null && c !== a
                  ? { start_side: c === `deletions` ? `left` : `right` }
                  : {}),
              },
              localDiffHunk: l,
            };
        (p(t), I(!1), q.view.dom.blur(), y?.(), Pe());
      }),
      (t[48] = n),
      (t[49] = x),
      (t[50] = E),
      (t[51] = o),
      (t[52] = l),
      (t[53] = y),
      (t[54] = p),
      (t[55] = D),
      (t[56] = a),
      (t[57] = s),
      (t[58] = c),
      (t[59] = Oe))
    : (Oe = t[59]);
  let Y = Oe,
    ke;
  t[60] === m
    ? (ke = t[61])
    : ((ke = () => {
        (m?.(), Pe());
      }),
      (t[60] = m),
      (t[61] = ke));
  let Ae = ke,
    je;
  t[62] !== x || t[63] !== A || t[64] !== y || t[65] !== C
    ? ((je = () => {
        (y?.(), I(!1), x && (te(A), q.setPromptText(A), C?.(A)));
      }),
      (t[62] = x),
      (t[63] = A),
      (t[64] = y),
      (t[65] = C),
      (t[66] = je))
    : (je = t[66]);
  let Ne = je;
  if (!D && x?.replyToReviewThreadId != null) {
    let e = se,
      n;
    t[67] === P ? (n = t[68]) : ((n = P.trim()), (t[67] = P), (t[68] = n));
    let i = !n,
      a;
    t[69] === W
      ? (a = t[70])
      : ((a = W.formatMessage({
          id: `code.diffComment.reply.submit`,
          defaultMessage: `Post reply`,
          description: `Accessible label for posting a pull request reply`,
        })),
        (t[69] = W),
        (t[70] = a));
    let o;
    t[71] === W
      ? (o = t[72])
      : ((o = W.formatMessage({
          id: `code.diffComment.reply.placeholder`,
          defaultMessage: `Reply…`,
          description: `Placeholder for a pull request review reply`,
        })),
        (t[71] = W),
        (t[72] = o));
    let s;
    t[73] !== P ||
    t[74] !== Y ||
    t[75] !== Ce ||
    t[76] !== x ||
    t[77] !== A ||
    t[78] !== y ||
    t[79] !== o ||
    t[80] !== r
      ? ((s = (0, $.jsx)(Kt, {
          commentEditor: q,
          commentText: P,
          disableAutoFocus: !1,
          initialComment: x,
          initialCommentText: A,
          workspaceRoot: r,
          containerRef: V,
          onTextChange: Ce,
          onEscape: y,
          onSubmit: Y,
          placeholder: o,
        })),
        (t[73] = P),
        (t[74] = Y),
        (t[75] = Ce),
        (t[76] = x),
        (t[77] = A),
        (t[78] = y),
        (t[79] = o),
        (t[80] = r),
        (t[81] = s))
      : (s = t[81]);
    let c;
    return (
      t[82] !== se ||
      t[83] !== Y ||
      t[84] !== E ||
      t[85] !== i ||
      t[86] !== a ||
      t[87] !== s
        ? ((c = (0, $.jsx)(`div`, {
            ref: V,
            className: `w-full max-w-3xl min-w-0 px-1.5 pb-1.5 font-sans`,
            children: (0, $.jsx)(`div`, {
              className: `min-w-0 rounded-lg border border-border/24 bg-surface-secondary/92 focus-within:border-text-secondary`,
              children: (0, $.jsx)(ht, {
                authorAvatar: e,
                disabled: i,
                loading: E,
                submitLabel: a,
                submitType: `button`,
                onSubmit: Y,
                children: s,
              }),
            }),
          })),
          (t[82] = se),
          (t[83] = Y),
          (t[84] = E),
          (t[85] = i),
          (t[86] = a),
          (t[87] = s),
          (t[88] = c))
        : (c = t[88]),
      c
    );
  }
  let Fe;
  t[89] !== P ||
  t[90] !== Y ||
  t[91] !== Ce ||
  t[92] !== x ||
  t[93] !== A ||
  t[94] !== W ||
  t[95] !== L ||
  t[96] !== y ||
  t[97] !== D ||
  t[98] !== r
    ? ((Fe = L
        ? null
        : (0, $.jsx)(`div`, {
            className: `flex flex-col gap-2 p-3`,
            children: D
              ? (0, $.jsx)(Ut, {
                  commentEditor: q,
                  placeholder: W.formatMessage({
                    id: `code.diff.requestChange`,
                    defaultMessage: `Add a comment…`,
                    description: `Placeholder for code diff request change`,
                  }),
                })
              : (0, $.jsx)(Kt, {
                  commentEditor: q,
                  commentText: P,
                  initialComment: x,
                  initialCommentText: A,
                  workspaceRoot: r,
                  containerRef: V,
                  onTextChange: Ce,
                  onEscape: y,
                  onSubmit: Y,
                  onShowButtons: () => {
                    I(!0);
                  },
                  onHideButtons: () => {
                    H.current ?? I(!1);
                  },
                  placeholder: W.formatMessage({
                    id: `code.diff.requestChange`,
                    defaultMessage: `Add a comment…`,
                    description: `Placeholder for code diff request change`,
                  }),
                }),
          })),
      (t[89] = P),
      (t[90] = Y),
      (t[91] = Ce),
      (t[92] = x),
      (t[93] = A),
      (t[94] = W),
      (t[95] = L),
      (t[96] = y),
      (t[97] = D),
      (t[98] = r),
      (t[99] = Fe))
    : (Fe = t[99]);
  let Ie;
  t[100] !== P ||
  t[101] !== Ne ||
  t[102] !== Ae ||
  t[103] !== Y ||
  t[104] !== x ||
  t[105] !== L ||
  t[106] !== E ||
  t[107] !== m ||
  t[108] !== D ||
  t[109] !== F
    ? ((Ie =
        !D && (F || E || m != null)
          ? (0, $.jsx)(Tt, {
              stopDictationRef: H,
              commentEditor: q,
              commentText: P,
              initialComment: x,
              isSubmitting: E,
              onCancel: Ne,
              onDelete: m == null ? void 0 : Ae,
              onSubmit: Y,
              showButtons: F && !L,
            })
          : null),
      (t[100] = P),
      (t[101] = Ne),
      (t[102] = Ae),
      (t[103] = Y),
      (t[104] = x),
      (t[105] = L),
      (t[106] = E),
      (t[107] = m),
      (t[108] = D),
      (t[109] = F),
      (t[110] = Ie))
    : (Ie = t[110]);
  let Re;
  t[111] !== O || t[112] !== N || t[113] !== M || t[114] !== a
    ? ((Re = (0, $.jsx)(`div`, {
        className: `text-xs leading-4 text-codex-description`,
        children:
          M === N
            ? (0, $.jsx)(b, {
                id: `code.diffComment.lineBySource`,
                defaultMessage: `{source, select, local {Local comment on line {line}} other {Comment on line {line}}}`,
                description: `Line label for a diff comment. Local identifies the current user's local comment; other identifies a Codex finding or GitHub review comment.`,
                values: {
                  source: O ? `local` : `review`,
                  line: `${a === `deletions` ? `L` : `R`}${N}`,
                },
              })
            : (0, $.jsx)(b, {
                id: `code.diffComment.lineRangeBySource`,
                defaultMessage: `{source, select, local {Local comment on lines {startLine} to {endLine}} other {Comment on lines {startLine} to {endLine}}}`,
                description: `Line-range label for a diff comment. Local identifies the current user's local comment; other identifies a Codex finding or GitHub review comment.`,
                values: {
                  source: O ? `local` : `review`,
                  endLine: `${a === `deletions` ? `L` : `R`}${N}`,
                  startLine: `${a === `deletions` ? `L` : `R`}${M}`,
                },
              }),
      })),
      (t[111] = O),
      (t[112] = N),
      (t[113] = M),
      (t[114] = a),
      (t[115] = Re))
    : (Re = t[115]);
  let ze;
  t[116] !== de || t[117] !== v || t[118] !== D
    ? ((ze =
        D && v != null
          ? (0, $.jsx)(R, {
              delayDuration: 250,
              tooltipContent: de,
              children: (0, $.jsx)(g, {
                "aria-label": de,
                color: `ghost`,
                size: `composerSm`,
                uniform: !0,
                onClick: (e) => {
                  (e.preventDefault(), e.stopPropagation(), re(!0));
                },
                children: (0, $.jsx)(pe, { className: `icon-2xs` }),
              }),
            })
          : null),
      (t[116] = de),
      (t[117] = v),
      (t[118] = D),
      (t[119] = ze))
    : (ze = t[119]);
  let Be;
  t[120] !== le || t[121] !== L || t[122] !== D
    ? ((Be = D
        ? (0, $.jsx)(R, {
            delayDuration: 250,
            tooltipContent: le,
            children: (0, $.jsx)(g, {
              "aria-expanded": !L,
              "aria-label": le,
              color: `ghost`,
              size: `composerSm`,
              uniform: !0,
              onClick: (e) => {
                (e.preventDefault(), e.stopPropagation(), ne(Ht));
              },
              children: (0, $.jsx)(_, {
                className: u(
                  `icon-2xs transition-transform duration-basic`,
                  !L && `rotate-180`,
                ),
              }),
            }),
          })
        : null),
      (t[120] = le),
      (t[121] = L),
      (t[122] = D),
      (t[123] = Be))
    : (Be = t[123]);
  let He;
  t[124] !== Re || t[125] !== ze || t[126] !== Be
    ? ((He = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [Re, ze, Be],
      })),
      (t[124] = Re),
      (t[125] = ze),
      (t[126] = Be),
      (t[127] = He))
    : (He = t[127]);
  let Ue;
  t[128] !== se ||
  t[129] !== G ||
  t[130] !== ye ||
  t[131] !== Fe ||
  t[132] !== Ie ||
  t[133] !== He
    ? ((Ue = (0, $.jsx)(pt, {
        authorAvatar: se,
        authorLabel: G,
        body: Fe,
        className: `composer-surface-chrome`,
        footer: Ie,
        headerAccessory: He,
        onPointerDownCapture: ye,
      })),
      (t[128] = se),
      (t[129] = G),
      (t[130] = ye),
      (t[131] = Fe),
      (t[132] = Ie),
      (t[133] = He),
      (t[134] = Ue))
    : (Ue = t[134]);
  let We;
  t[135] !== z || t[136] !== v
    ? ((We =
        v == null
          ? null
          : (0, $.jsx)(Rt, { open: z, onConfirm: v, onOpenChange: re })),
      (t[135] = z),
      (t[136] = v),
      (t[137] = We))
    : (We = t[137]);
  let Ge;
  return (
    t[138] !== Ue || t[139] !== We
      ? ((Ge = (0, $.jsxs)(`div`, {
          ref: V,
          className: `w-full max-w-3xl min-w-0 gap-2 p-1.5 font-sans`,
          children: [Ue, We],
        })),
        (t[138] = Ue),
        (t[139] = We),
        (t[140] = Ge))
      : (Ge = t[140]),
    Ge
  );
}
function Ht(e) {
  return !e;
}
function Ut(e) {
  let t = (0, Jt.c)(7),
    { commentEditor: n, placeholder: r } = e,
    i;
  t[0] === n.view
    ? (i = t[1])
    : ((i = () => {
        n.view.isDestroyed || n.view.setProps({ editable: Gt });
      }),
      (t[0] = n.view),
      (t[1] = i));
  let a;
  (t[2] === n ? (a = t[3]) : ((a = [n]), (t[2] = n), (t[3] = a)),
    (0, Q.useEffect)(i, a));
  let o;
  return (
    t[4] !== n || t[5] !== r
      ? ((o = (0, $.jsx)(He, {
          className: Yt,
          composerController: n,
          disableAutoFocus: !0,
          minHeight: `0`,
          placeholder: r,
          onSubmit: Wt,
        })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function Wt() {}
function Gt() {
  return !1;
}
function Kt(e) {
  let t = (0, Jt.c)(58),
    {
      commentEditor: n,
      commentText: r,
      disableAutoFocus: a,
      initialComment: o,
      initialCommentText: s,
      workspaceRoot: c,
      containerRef: l,
      onTextChange: u,
      onEscape: f,
      onSubmit: p,
      onShowButtons: m,
      onHideButtons: h,
      placeholder: g,
    } = e,
    _ = (0, Q.useRef)(null),
    v = qt(c),
    y = Ie(n),
    b = Ge(n),
    x = y.ui?.active ?? !1,
    S;
  t[0] === x
    ? (S = t[1])
    : ((S = { anchorRef: _, isActive: x }), (t[0] = x), (t[1] = S));
  let C = st(S),
    w = b.ui?.active ?? !1,
    T;
  t[2] === w
    ? (T = t[3])
    : ((T = { anchorRef: _, isActive: w }), (t[2] = w), (t[3] = T));
  let E = st(T),
    D;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = { hostId: i }), (t[4] = D))
    : (D = t[4]);
  let O = Ye(D),
    { skills: ee } = at(v),
    k,
    A;
  (t[5] !== n || t[6] !== u
    ? ((k = () =>
        Y(n.view, (e) => {
          e && u(n.getText());
        })),
      (A = [n, u]),
      (t[5] = n),
      (t[6] = u),
      (t[7] = k),
      (t[8] = A))
    : ((k = t[7]), (A = t[8])),
    (0, Q.useEffect)(k, A));
  let j, M;
  (t[9] !== O || t[10] !== ee || t[11] !== n
    ? ((j = () => {
        n.syncMentionMetadata({ skills: ee, apps: O });
      }),
      (M = [O, ee, n]),
      (t[9] = O),
      (t[10] = ee),
      (t[11] = n),
      (t[12] = j),
      (t[13] = M))
    : ((j = t[12]), (M = t[13])),
    (0, Q.useEffect)(j, M));
  let N;
  t[14] !== n.view.dom || t[15] !== f
    ? ((N = () => {
        let e = (e) => {
            e.key === `Escape` &&
              (e.defaultPrevented || (e.preventDefault(), f?.()));
          },
          t = n.view.dom;
        return (
          t.addEventListener(`keydown`, e),
          () => {
            t.removeEventListener(`keydown`, e);
          }
        );
      }),
      (t[14] = n.view.dom),
      (t[15] = f),
      (t[16] = N))
    : (N = t[16]);
  let P;
  (t[17] !== n || t[18] !== f
    ? ((P = [n, f]), (t[17] = n), (t[18] = f), (t[19] = P))
    : (P = t[19]),
    (0, Q.useEffect)(N, P));
  let te;
  t[20] !== r || t[21] !== l || t[22] !== o || t[23] !== s || t[24] !== h
    ? ((te = (e) => {
        let t = e.relatedTarget;
        o && r === s && (!t || !l.current?.contains(t)) && h?.();
      }),
      (t[20] = r),
      (t[21] = l),
      (t[22] = o),
      (t[23] = s),
      (t[24] = h),
      (t[25] = te))
    : (te = t[25]);
  let F = y.ui?.active ?? !1,
    I = y.ui?.query ?? ``,
    L = y.ui?.source ?? null,
    R;
  t[26] !== y.addMention ||
  t[27] !== y.closeAutocomplete ||
  t[28] !== y.setSelectedMention ||
  t[29] !== v ||
  t[30] !== I ||
  t[31] !== L
    ? ((R = (0, $.jsx)(Ue, {
        hostId: i,
        onAddContext: y.addMention,
        onRequestClose: y.closeAutocomplete,
        onUpdateSelectedMention: y.setSelectedMention,
        query: I,
        fileSearchRootPaths: v,
        skillRoots: v,
        source: L,
      })),
      (t[26] = y.addMention),
      (t[27] = y.closeAutocomplete),
      (t[28] = y.setSelectedMention),
      (t[29] = v),
      (t[30] = I),
      (t[31] = L),
      (t[32] = R))
    : (R = t[32]);
  let ne;
  t[33] !== C || t[34] !== n || t[35] !== y.ui || t[36] !== F || t[37] !== R
    ? ((ne = (0, $.jsx)(d, {
        anchorRef: _,
        composerController: n,
        isActive: F,
        mentionUiState: y.ui,
        placement: C,
        children: R,
      })),
      (t[33] = C),
      (t[34] = n),
      (t[35] = y.ui),
      (t[36] = F),
      (t[37] = R),
      (t[38] = ne))
    : (ne = t[38]);
  let z;
  t[39] !== v || t[40] !== b || t[41] !== E
    ? ((z = (0, $.jsx)(tt, {
        autocomplete: b,
        roots: v,
        anchorRef: _,
        placement: E,
        zIndexClassName: `z-[60]`,
      })),
      (t[39] = v),
      (t[40] = b),
      (t[41] = E),
      (t[42] = z))
    : (z = t[42]);
  let re = a ?? !!o,
    B;
  t[43] !== y.handleMentionEvent || t[44] !== b.handleMentionEvent
    ? ((B = (e) => {
        Re(e, {
          onAtMention: y.handleMentionEvent,
          onSkillMention: b.handleMentionEvent,
        });
      }),
      (t[43] = y.handleMentionEvent),
      (t[44] = b.handleMentionEvent),
      (t[45] = B))
    : (B = t[45]);
  let V;
  t[46] !== n || t[47] !== p || t[48] !== g || t[49] !== re || t[50] !== B
    ? ((V = (0, $.jsx)(He, {
        className: Yt,
        composerController: n,
        disableAutoFocus: re,
        minHeight: `0`,
        placeholder: g,
        onSuggestionHandler: B,
        onSubmit: p,
      })),
      (t[46] = n),
      (t[47] = p),
      (t[48] = g),
      (t[49] = re),
      (t[50] = B),
      (t[51] = V))
    : (V = t[51]);
  let H;
  return (
    t[52] !== m || t[53] !== te || t[54] !== ne || t[55] !== z || t[56] !== V
      ? ((H = (0, $.jsxs)(`div`, {
          ref: _,
          className: `relative`,
          onFocus: m,
          onBlur: te,
          children: [ne, z, V],
        })),
        (t[52] = m),
        (t[53] = te),
        (t[54] = ne),
        (t[55] = z),
        (t[56] = V),
        (t[57] = H))
      : (H = t[57]),
    H
  );
}
function qt(e) {
  let t = (0, Jt.c)(2),
    { data: n } = Se(q);
  n?.roots;
  let r;
  bb0: {
    if (e != null) {
      let n;
      (t[0] === e ? (n = t[1]) : ((n = [e]), (t[0] = e), (t[1] = n)), (r = n));
      break bb0;
    }
    r = n?.roots;
  }
  return r;
}
var Jt, Q, $, Yt;
function Xt() {
  return (Xt = e(() => {
    ((Jt = ge()),
      D(),
      M(),
      oe(),
      T(),
      (Q = U()),
      x(),
      We(),
      Ke(),
      mt(),
      N(),
      et(),
      Qe(),
      Fe(),
      ot(),
      O(),
      ke(),
      j(),
      p(),
      nt(),
      ze(),
      S(),
      E(),
      y(),
      me(),
      kt(),
      Lt(),
      ft(),
      Bt(),
      J(),
      ($ = G()),
      (Yt = u(
        `text-default font-sans w-full !min-h-0 p-0`,
        `[&_.ProseMirror]:w-full`,
        `[&_.ProseMirror]:leading-relaxed`,
        `extension:[&_.ProseMirror]:leading-normal`,
        `[&_.ProseMirror]:font-sans`,
        `[&_.ProseMirror]:caret-current`,
        `[&_.ProseMirror]:px-0`,
        `[&_.ProseMirror]:py-0`,
      )));
  }))();
}
function Zt(e) {
  let t = (0, $t.c)(10),
    { comment: n, cwd: i, lineNumber: a, onSelectionClear: o, side: s } = e,
    c = fe(r),
    l;
  t[0] !== n || t[1] !== o || t[2] !== c
    ? ((l = () => {
        (o?.(), ve(c, n));
      }),
      (t[0] = n),
      (t[1] = o),
      (t[2] = c),
      (t[3] = l))
    : (l = t[3]);
  let u = i ?? void 0,
    d;
  return (
    t[4] !== n || t[5] !== a || t[6] !== s || t[7] !== l || t[8] !== u
      ? ((d = (0, en.jsx)(Vt, {
          filePath: n.position.path,
          initialComment: n,
          lineNumber: a,
          onDismiss: l,
          onSubmit: Qt,
          side: s,
          source: `model`,
          workspaceRoot: u,
        })),
        (t[4] = n),
        (t[5] = a),
        (t[6] = s),
        (t[7] = l),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function Qt() {}
var $t, en;
function tn() {
  return (tn = e(() => {
    (($t = ge()), oe(), P(), Xt(), he(), (en = G()));
  }))();
}
function nn(e) {
  let t = (0, cn.c)(54),
    {
      cwd: n,
      diffPath: r,
      workspaceRoot: i,
      enableComments: a,
      allowCommentDrafts: o,
      comments: s,
      modelComments: c,
      readonlyComments: l,
      submittingCommentKeys: u,
      onCommentsChange: d,
      commentAuthorLabel: f,
      commentAuthorAvatarUrl: p,
      onReadonlyCommentReply: m,
      renderReadonlyComment: h,
      renderReadonlyCommentActions: _,
      renderReadonlyCommentBody: v,
      onSelectionClear: y,
      conversationId: x,
    } = e,
    S = o === void 0 ? a : o,
    C = (0, ln.useId)(),
    w;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = new Set()), (t[0] = w))
    : (w = t[0]);
  let T = (0, ln.useRef)(w),
    E;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = new Map()), (t[1] = E))
    : (E = t[1]);
  let D = (0, ln.useRef)(E),
    { updateDrafts: O } = St(x ?? null),
    ee,
    k;
  (t[2] !== x || t[3] !== O
    ? ((ee = () => {
        if (!x) return;
        let e = T.current,
          t = D.current;
        return () => {
          (t.clear(),
            e.size !== 0 &&
              (O((t) => {
                let n = { ...t },
                  r = !1;
                for (let t of e) t in n && ((r = !0), delete n[t]);
                return r ? n : t;
              }),
              e.clear()));
        };
      }),
      (k = [x, O]),
      (t[2] = x),
      (t[3] = O),
      (t[4] = ee),
      (t[5] = k))
    : ((ee = t[4]), (k = t[5])),
    (0, ln.useEffect)(ee, k));
  let A;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = {}), (t[6] = A))
    : (A = t[6]);
  let [j, M] = (0, ln.useState)(A),
    N;
  if (
    t[7] !== s ||
    t[8] !== n ||
    t[9] !== r ||
    t[10] !== a ||
    t[11] !== c ||
    t[12] !== l ||
    t[13] !== i
  ) {
    bb0: {
      if (!a) {
        let e;
        (t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = []), (t[15] = e))
          : (e = t[15]),
          (N = e));
        break bb0;
      }
      let e = (e) =>
          e.localWorkspaceRoot == null ||
          i == null ||
          ue(e.localWorkspaceRoot, i),
        o = (s ?? []).filter(e),
        u = new Set(o.map((e) => ye(e, i))),
        d = new Set(
          (l ?? []).flatMap((e) => {
            let t = ye(e, i);
            return i == null
              ? [t]
              : [t, ye({ ...e, localWorkspaceRoot: i }, i)];
          }),
        ),
        f = o.flatMap((e) =>
          d.has(ye(e, i)) ? [] : [{ comment: e, source: `user` }],
        ),
        p = (l ?? []).map((e) => ({
          attached:
            u.has(ye(e, i)) ||
            (i != null && u.has(ye({ ...e, localWorkspaceRoot: i }, i))),
          comment: e,
          source: `readonly`,
        })),
        m = (c ?? []).filter(e).map(on),
        h = [...f, ...p, ...m];
      if (h.length === 0) {
        let e;
        (t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = []), (t[16] = e))
          : (e = t[16]),
          (N = e));
        break bb0;
      }
      N = h
        .filter((e) => {
          let { comment: t } = e;
          return K(t.position.path, r, n ?? void 0);
        })
        .map(an);
    }
    ((t[7] = s),
      (t[8] = n),
      (t[9] = r),
      (t[10] = a),
      (t[11] = c),
      (t[12] = l),
      (t[13] = i),
      (t[14] = N));
  } else N = t[14];
  let P = N,
    te;
  bb1: {
    if (!S) {
      let e;
      (t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = []), (t[17] = e))
        : (e = t[17]),
        (te = e));
      break bb1;
    }
    let e;
    (t[18] !== j || t[19] !== i
      ? ((e = Object.entries(j)
          .filter((e) => {
            let [, t] = e;
            return t.localWorkspaceRoot == null
              ? i == null
              : i != null && ue(t.localWorkspaceRoot, i);
          })
          .map(rn)),
        (t[18] = j),
        (t[19] = i),
        (t[20] = e))
      : (e = t[20]),
      (te = e));
  }
  let F = te,
    I;
  bb2: {
    if (!a) {
      let e;
      (t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = []), (t[21] = e))
        : (e = t[21]),
        (I = e));
      break bb2;
    }
    let e;
    (t[22] !== P || t[23] !== F
      ? ((e = [...P, ...F]), (t[22] = P), (t[23] = F), (t[24] = e))
      : (e = t[24]),
      (I = e));
  }
  let L = I,
    R;
  if (t[25] !== P || t[26] !== F) {
    R = new Set();
    for (let e of P)
      (e.metadata?.kind !== `comment` || e.metadata.source !== `readonly`) &&
        R.add(bt(e.side, e.lineNumber));
    for (let e of F) R.add(bt(e.side, e.lineNumber));
    ((t[25] = P), (t[26] = F), (t[27] = R));
  } else R = t[27];
  let ne = R,
    z;
  t[28] !== S || t[29] !== r || t[30] !== i
    ? ((z = (e) => {
        let {
          lineNumber: t,
          side: n,
          startLine: a,
          startSide: o,
          localDiffHunk: s,
        } = e;
        if (!S) return;
        let c = bt(n, t),
          l = i == null ? c : `${ae(i)}::${c}`;
        M((e) => {
          if (e[l]) return e;
          let c = ce(r);
          return {
            ...e,
            [l]: {
              side: n,
              lineNumber: t,
              path: c,
              localWorkspaceRoot: i,
              ...(a != null && (a !== t || o !== n) ? { startLine: a } : {}),
              ...(o != null && o !== n ? { startSide: o } : {}),
              localDiffHunk: s,
            },
          };
        });
      }),
      (t[28] = S),
      (t[29] = r),
      (t[30] = i),
      (t[31] = z))
    : (z = t[31]);
  let re = z,
    B;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (e) => {
        M((t) => {
          if (!(e in t)) return t;
          let n = { ...t };
          return (delete n[e], n);
        });
      }),
      (t[32] = B))
    : (B = t[32]);
  let V = B,
    H;
  t[33] !== p ||
  t[34] !== f ||
  t[35] !== s ||
  t[36] !== x ||
  t[37] !== n ||
  t[38] !== C ||
  t[39] !== d ||
  t[40] !== m ||
  t[41] !== y ||
  t[42] !== h ||
  t[43] !== _ ||
  t[44] !== v ||
  t[45] !== u ||
  t[46] !== O ||
  t[47] !== i
    ? ((H = (e) => {
        let t = function (e, t) {
            if (x) {
              if (t) {
                (O((t) => (e in t ? t : { ...t, [e]: !0 })), T.current.add(e));
                return;
              }
              (O((t) => {
                if (!(e in t)) return t;
                let n = { ...t };
                return (delete n[e], n);
              }),
                T.current.delete(e));
            }
          },
          r = e.metadata;
        if (!r) return null;
        let a = sn({
            instanceId: C,
            path: r.kind === `comment` ? r.comment.position.path : r.path,
            workspaceRoot:
              r.kind === `comment`
                ? (r.comment.localWorkspaceRoot ?? i)
                : r.localWorkspaceRoot,
            side: e.side,
            lineNumber: e.lineNumber,
          }),
          o =
            r.kind === `comment`
              ? (r.comment.replyToReviewThreadId ??
                r.comment.reviewThreadId ??
                `comment-${s?.indexOf(r.comment) ?? -1}`)
              : `draft`,
          c = `${x ?? `no-conversation`}::${a}::${o}`,
          l = () => {
            D.current.delete(c);
          },
          S = (e) => {
            D.current.set(c, e);
          };
        switch (r.kind) {
          case `comment`: {
            if (r.source === `readonly`) {
              let e = r.comment,
                t = r.attached === !0,
                n =
                  i == null
                    ? r.comment
                    : { ...r.comment, localWorkspaceRoot: i },
                a = ye(n, i),
                o = ye(r.comment, i),
                c =
                  `url` in r.comment && typeof r.comment.url == `string`
                    ? r.comment.url
                    : null,
                l = r.comment.reviewThreadId ?? null,
                u =
                  m != null &&
                  l != null &&
                  !(s ?? []).some((e) => e.replyToReviewThreadId === l),
                f = (e) => {
                  let t = ye(e, i);
                  return t === a || t === o;
                },
                p = s?.find(f)?.localPullRequestCommentGuidance ?? ``,
                y = null;
              if (
                (m ??
                  (y = t
                    ? (0, un.jsx)(
                        ct,
                        {
                          className: `w-full`,
                          defaultValue: p,
                          onRemove: () => {
                            d?.(
                              (s ?? []).filter((e) => !f(e)),
                              null,
                            );
                          },
                          onSubmit: (e) => {
                            d?.(
                              (s ?? []).map((t) =>
                                f(t)
                                  ? {
                                      ...t,
                                      localPullRequestCommentGuidance:
                                        e || void 0,
                                    }
                                  : t,
                              ),
                              null,
                            );
                          },
                        },
                        `${a}:${p}`,
                      )
                    : (0, un.jsx)(g, {
                        color: `secondary`,
                        size: `default`,
                        onClick: (e) => {
                          (e.preventDefault(),
                            e.stopPropagation(),
                            d?.([...(s ?? []), n], null));
                        },
                        children: (0, un.jsx)(b, {
                          id: `localConversation.pullRequest.actions.comments.address`,
                          defaultMessage: `Add to chat`,
                          description: `Action button shown on an individual review comment in the comments flyout`,
                        }),
                      })),
                h != null)
              )
                return (0, un.jsx)(`div`, {
                  className: `w-full min-w-0 gap-2 p-1.5 font-sans whitespace-normal`,
                  children: h(e, y, t),
                });
              let x;
              return (
                (x =
                  _ == null
                    ? m == null
                      ? y
                      : u
                        ? (0, un.jsx)(g, {
                            color: `secondary`,
                            size: `default`,
                            onClick: (e) => {
                              (e.preventDefault(),
                                e.stopPropagation(),
                                m(r.comment));
                            },
                            children: (0, un.jsx)(b, {
                              id: `pullRequestsPage.codeReview.comment.reply`,
                              defaultMessage: `Reply`,
                              description: `Action button shown on a pull request review comment in the code review tab`,
                            }),
                          })
                        : null
                    : _(e, u, () => {
                        u && m?.(r.comment);
                      })),
                (0, un.jsx)(`div`, {
                  className: `w-full min-w-0 gap-2 p-1.5 font-sans whitespace-normal`,
                  children: (0, un.jsx)(ut, {
                    comment: r.comment,
                    createdAt: e.createdAt,
                    defaultCollapsed: e.isResolved === !0,
                    headerAccessory:
                      e.isResolved === !0
                        ? (0, un.jsx)(b, {
                            id: `pullRequestDetail.comment.resolved`,
                            defaultMessage: `Resolved`,
                            description: `Status shown on a resolved pull request code review thread`,
                          })
                        : void 0,
                    metadataAccessory: x,
                    replies: e.replies,
                    renderBody: v,
                    surfaceVariant: `inline`,
                    url: c,
                  }),
                })
              );
            }
            if (r.source === `model`)
              return (0, un.jsx)(Zt, {
                comment: r.comment,
                cwd: n,
                lineNumber: e.lineNumber,
                onSelectionClear: y,
                side: e.side,
              });
            let a = u?.has(le(r.comment)) === !0;
            return (0, un.jsx)(
              Vt,
              {
                filePath: r.comment.position.path,
                workspaceRoot: n ?? void 0,
                side: e.side,
                source: `user`,
                lineNumber: e.lineNumber,
                initialComment: r.comment,
                initialDraftText: D.current.get(c),
                authorLabel: f,
                authorAvatarUrl: p,
                isSubmitting: a,
                onUnsavedChange: (e) => {
                  (t(c, e), e || l());
                },
                onDraftTextChange: S,
                onSubmit: (e) => {
                  (t(c, !1), l());
                  let n = (s ?? []).map((t) => (t === r.comment ? e : t));
                  d?.(n, { previous: r.comment, updated: e });
                },
                onDelete: () => {
                  (t(c, !1),
                    l(),
                    y?.(),
                    d?.(s?.filter((e) => e !== r.comment) ?? [], null));
                },
              },
              c,
            );
          }
          case `draft-comment`:
            return (0, un.jsx)(
              Vt,
              {
                filePath: r.path,
                workspaceRoot: n ?? void 0,
                side: e.side,
                source: `user`,
                lineNumber: e.lineNumber,
                startLine: r.startLine,
                startSide: r.startSide,
                localDiffHunk: r.localDiffHunk,
                authorLabel: f,
                authorAvatarUrl: p,
                initialDraftText: D.current.get(c),
                onUnsavedChange: (e) => {
                  (t(c, e), e || l());
                },
                onDraftTextChange: S,
                onSubmit: (e) => {
                  (t(c, !1),
                    l(),
                    y?.(),
                    d?.(
                      [
                        ...(s ?? []),
                        r.localWorkspaceRoot == null
                          ? e
                          : { ...e, localWorkspaceRoot: r.localWorkspaceRoot },
                      ],
                      null,
                    ),
                    V(r.key));
                },
                onClose: () => {
                  (t(c, !1), l(), y?.(), V(r.key));
                },
              },
              c,
            );
        }
      }),
      (t[33] = p),
      (t[34] = f),
      (t[35] = s),
      (t[36] = x),
      (t[37] = n),
      (t[38] = C),
      (t[39] = d),
      (t[40] = m),
      (t[41] = y),
      (t[42] = h),
      (t[43] = _),
      (t[44] = v),
      (t[45] = u),
      (t[46] = O),
      (t[47] = i),
      (t[48] = H))
    : (H = t[48]);
  let ie = H,
    U;
  return (
    t[49] !== re || t[50] !== ne || t[51] !== L || t[52] !== ie
      ? ((U = {
          annotations: L,
          annotationKeys: ne,
          addDraftComment: re,
          renderCommentAnnotation: ie,
        }),
        (t[49] = re),
        (t[50] = ne),
        (t[51] = L),
        (t[52] = ie),
        (t[53] = U))
      : (U = t[53]),
    U
  );
}
function rn(e) {
  let [t, n] = e;
  return {
    side: n.side,
    lineNumber: n.lineNumber,
    metadata: {
      kind: `draft-comment`,
      key: t,
      path: n.path,
      localWorkspaceRoot: n.localWorkspaceRoot,
      startLine: n.startLine,
      startSide: n.startSide,
      localDiffHunk: n.localDiffHunk,
    },
  };
}
function an(e) {
  let { attached: t, comment: n, source: r } = e;
  return {
    side: n.position.side === `left` ? `deletions` : `additions`,
    lineNumber: n.position.line,
    metadata: { kind: `comment`, attached: t, comment: n, source: r },
  };
}
function on(e) {
  return { comment: e, source: `model` };
}
function sn({
  instanceId: e,
  path: t,
  workspaceRoot: n,
  side: r,
  lineNumber: i,
}) {
  let a = ce(t);
  return `${e}::${n == null ? `` : `${ae(n)}::`}${a}::${bt(r, i)}`;
}
var cn, ln, un;
function dn() {
  return (dn = e(() => {
    ((cn = ge()),
      (ln = U()),
      x(),
      S(),
      lt(),
      dt(),
      a(),
      wt(),
      Xt(),
      xt(),
      de(),
      tn(),
      (un = G()));
  }))();
}
export {
  vt as a,
  _t as c,
  yt as i,
  nn as n,
  xt as o,
  bt as r,
  gt as s,
  dn as t,
};
//# sourceMappingURL=use-diff-annotations-28f7c73be344.js.map
