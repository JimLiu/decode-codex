import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dan as t,
  Ean as n,
  Fx as r,
  Ha as i,
  Hcn as a,
  J4 as o,
  J9 as s,
  LE as c,
  ME as l,
  Nin as u,
  Oan as ee,
  Oin as d,
  PE as te,
  Px as ne,
  QT as f,
  RE as p,
  Rin as m,
  Tan as h,
  Ucn as g,
  Va as _,
  XT as v,
  aS as y,
  cC as b,
  cfn as re,
  e8 as x,
  eln as S,
  kan as C,
  mg as ie,
  oC as ae,
  oS as oe,
  pC as se,
  pg as ce,
  q9 as le,
  rS as ue,
  sfn as de,
  tS as fe,
  vtt as w,
} from "./app-shared-122c56612a72.js";
import { ba as pe, va as T, ya as me } from "./app-initial-69cd8dbddec5.js";
var E, he;
function D() {
  return (D = e(() => {
    ((E = `_player_1gbs3_1`), (he = { player: E }));
  }))();
}
function ge(e) {
  let t = (0, xe.c)(176),
    {
      allowWide: n,
      allowFullscreen: r,
      className: l,
      durationHint: ee,
      height: d,
      label: te,
      onDurationChange: f,
      onError: p,
      onExpand: h,
      onLoadedMetadata: g,
      onResize: _,
      onSaveCopy: v,
      sizing: re,
      src: S,
      title: C,
      videoStyle: oe,
      width: se,
    } = e,
    ce = r === void 0 || r,
    de = ee === void 0 ? 0 : ee,
    w = m(),
    T = (0, O.useRef)(null),
    E = (0, O.useRef)(null),
    [D, ge] = (0, O.useState)(null),
    [A, Se] = (0, O.useState)(!1),
    [Ce, we] = (0, O.useState)(0),
    [j, Te] = (0, O.useState)(0),
    [Ee, De] = (0, O.useState)(!1),
    [M, Oe] = (0, O.useState)(1),
    [N, ke] = (0, O.useState)(!1),
    [Ae, je] = (0, O.useState)(1),
    [Me, P] = (0, O.useState)(!1),
    F = me(S) ? S : void 0,
    Ne = (0, O.useEffectEvent)(p),
    Pe;
  t[0] !== F || t[1] !== Ne
    ? ((Pe = () => {
        let e = T.current;
        if (e != null && F != null)
          try {
            return pe(e, F);
          } catch {
            Ne(e);
          }
      }),
      (t[0] = F),
      (t[1] = Ne),
      (t[2] = Pe))
    : (Pe = t[2]);
  let Fe;
  (t[3] === F ? (Fe = t[4]) : ((Fe = [F]), (t[3] = F), (t[4] = Fe)),
    (0, O.useEffect)(Pe, Fe));
  let Ie, Le;
  (t[5] === D
    ? ((Ie = t[6]), (Le = t[7]))
    : ((Ie = () => {
        if (D == null) return;
        let e = D.ownerDocument,
          t = () => {
            Se(e.fullscreenElement === D);
          };
        return (
          e.addEventListener(`fullscreenchange`, t),
          () => e.removeEventListener(`fullscreenchange`, t)
        );
      }),
      (Le = [D]),
      (t[5] = D),
      (t[6] = Ie),
      (t[7] = Le)),
    (0, O.useEffect)(Ie, Le));
  let Re;
  t[8] === de
    ? (Re = t[9])
    : ((Re = Number.isFinite(de) ? Math.max(0, de) : 0),
      (t[8] = de),
      (t[9] = Re));
  let ze = Re,
    Be;
  t[10] !== Ce || t[11] !== ze || t[12] !== j || t[13] !== w
    ? ((Be = w.formatMessage(
        {
          id: `markdown.video.progress`,
          defaultMessage: `{currentTime} / {duration}`,
          description: `Current playback time and total video duration`,
        },
        { currentTime: be(Ce), duration: be(j || ze) },
      )),
      (t[10] = Ce),
      (t[11] = ze),
      (t[12] = j),
      (t[13] = w),
      (t[14] = Be))
    : (Be = t[14]);
  let I = Be,
    Ve;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = () => {
        let e = T.current;
        e != null &&
          (P(!1), e.paused ? e.play().catch(() => P(!0)) : e.pause());
      }),
      (t[15] = Ve))
    : (Ve = t[15]);
  let He = Ve,
    Ue;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = (e) => {
        let t = E.current;
        if (t == null || t.pointerId !== e.pointerId) return;
        E.current = null;
        let n = T.current;
        t.wasPlaying && n != null && (P(!1), n.play().catch(() => P(!0)));
      }),
      (t[16] = Ue))
    : (Ue = t[16]);
  let We = Ue,
    Ge;
  t[17] !== h || t[18] !== D
    ? ((Ge = () => {
        if (h != null && T.current != null) {
          h(T.current);
          return;
        }
        D != null &&
          (P(!1),
          (D.ownerDocument.fullscreenElement === D
            ? D.ownerDocument.exitFullscreen()
            : D.requestFullscreen()
          ).catch(() => P(!0)));
      }),
      (t[17] = h),
      (t[18] = D),
      (t[19] = Ge))
    : (Ge = t[19]);
  let L = Ge,
    Ke;
  t[20] !== h || t[21] !== L
    ? ((Ke = () => {
        h == null ? He() : L();
      }),
      (t[20] = h),
      (t[21] = L),
      (t[22] = Ke))
    : (Ke = t[22]);
  let R = Ke,
    qe;
  t[23] !== w || t[24] !== A
    ? ((qe = A
        ? w.formatMessage({
            id: `markdown.video.exitFullscreen`,
            defaultMessage: `Exit fullscreen`,
            description: `Button to leave fullscreen video playback`,
          })
        : w.formatMessage({
            id: `markdown.video.fullscreen`,
            defaultMessage: `Fullscreen`,
            description: `Button to show the video and its controls in fullscreen`,
          })),
      (t[23] = w),
      (t[24] = A),
      (t[25] = qe))
    : (qe = t[25]);
  let Je = qe,
    Ye = re === `container` ? `size-full` : `my-3 w-fit rounded-md shadow-md`,
    Xe =
      re === `content` &&
      (n
        ? `max-h-[var(--markdown-wide-block-max-height)] max-w-full`
        : `max-h-[min(48vh,32rem)] max-w-[min(100%,44rem)]`),
    z;
  t[26] !== l || t[27] !== Ye || t[28] !== Xe
    ? ((z = a(
        he.player,
        `flex min-h-0 min-w-0 flex-col overflow-hidden bg-surface`,
        Ye,
        Xe,
        l,
      )),
      (t[26] = l),
      (t[27] = Ye),
      (t[28] = Xe),
      (t[29] = z))
    : (z = t[29]);
  let Ze = F == null ? S : void 0,
    B;
  t[30] === R
    ? (B = t[31])
    : ((B = (e) => {
        (e.key === ` ` || e.key === `Enter`) &&
          (e.preventDefault(), e.repeat || (e.key === `Enter` ? R() : He()));
      }),
      (t[30] = R),
      (t[31] = B));
  let V;
  t[32] === f
    ? (V = t[33])
    : ((V = (e) => {
        let t = e.currentTarget.duration;
        (Te(Number.isFinite(t) && t > 0 ? t : 0), f?.(e.currentTarget));
      }),
      (t[32] = f),
      (t[33] = V));
  let Qe, $e, et, tt, nt, rt;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = (e) => {
        we(e.currentTarget.currentTime);
      }),
      ($e = () => {
        (De(!0), P(!1));
      }),
      (et = () => De(!1)),
      (tt = () => De(!1)),
      (nt = (e) => {
        (Oe(e.currentTarget.volume), ke(e.currentTarget.muted));
      }),
      (rt = (e) => je(e.currentTarget.playbackRate)),
      (t[34] = Qe),
      (t[35] = $e),
      (t[36] = et),
      (t[37] = tt),
      (t[38] = nt),
      (t[39] = rt))
    : ((Qe = t[34]),
      ($e = t[35]),
      (et = t[36]),
      (tt = t[37]),
      (nt = t[38]),
      (rt = t[39]));
  let H;
  t[40] === p
    ? (H = t[41])
    : ((H = (e) => p(e.currentTarget)), (t[40] = p), (t[41] = H));
  let U;
  t[42] === _
    ? (U = t[43])
    : ((U = (e) => _?.(e.currentTarget)), (t[42] = _), (t[43] = U));
  let W;
  t[44] === g
    ? (W = t[45])
    : ((W = (e) => g?.(e.currentTarget)), (t[44] = g), (t[45] = W));
  let G;
  t[46] !== R ||
  t[47] !== d ||
  t[48] !== te ||
  t[49] !== Ze ||
  t[50] !== B ||
  t[51] !== V ||
  t[52] !== H ||
  t[53] !== U ||
  t[54] !== W ||
  t[55] !== C ||
  t[56] !== oe ||
  t[57] !== se
    ? ((G = (0, k.jsx)(`video`, {
        ref: T,
        className: `block min-h-0 w-full flex-1 cursor-interaction object-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring`,
        src: Ze,
        title: C,
        style: oe,
        width: se,
        height: d,
        "aria-label": te,
        tabIndex: 0,
        playsInline: !0,
        preload: `metadata`,
        onClick: R,
        onKeyDown: B,
        onDurationChange: V,
        onTimeUpdate: Qe,
        onPlay: $e,
        onPause: et,
        onEnded: tt,
        onVolumeChange: nt,
        onRateChange: rt,
        onError: H,
        onResize: U,
        onLoadedMetadata: W,
      })),
      (t[46] = R),
      (t[47] = d),
      (t[48] = te),
      (t[49] = Ze),
      (t[50] = B),
      (t[51] = V),
      (t[52] = H),
      (t[53] = U),
      (t[54] = W),
      (t[55] = C),
      (t[56] = oe),
      (t[57] = se),
      (t[58] = G))
    : (G = t[58]);
  let it = A ? D : void 0,
    K;
  t[59] !== w || t[60] !== Ee
    ? ((K = Ee
        ? w.formatMessage({
            id: `markdown.video.pause`,
            defaultMessage: `Pause video`,
            description: `Accessible label for pausing video playback`,
          })
        : w.formatMessage({
            id: `markdown.video.play`,
            defaultMessage: `Play video`,
            description: `Accessible label for starting video playback`,
          })),
      (t[59] = w),
      (t[60] = Ee),
      (t[61] = K))
    : (K = t[61]);
  let at = Ee ? i : ie,
    q;
  t[62] === at
    ? (q = t[63])
    : ((q = (0, k.jsx)(c, { asset: at })), (t[62] = at), (t[63] = q));
  let J;
  t[64] !== it || t[65] !== K || t[66] !== q
    ? ((J = (0, k.jsx)(ve, {
        portalContainer: it,
        label: K,
        onClick: He,
        children: q,
      })),
      (t[64] = it),
      (t[65] = K),
      (t[66] = q),
      (t[67] = J))
    : (J = t[67]);
  let Y;
  t[68] === w
    ? (Y = t[69])
    : ((Y = w.formatMessage({
        id: `markdown.video.seek`,
        defaultMessage: `Seek in video`,
        description: `Accessible label for the video playback timeline`,
      })),
      (t[68] = w),
      (t[69] = Y));
  let ot = j <= 0,
    st = j || 1,
    ct = Math.min(Ce, j),
    X;
  t[70] === ct ? (X = t[71]) : ((X = [ct]), (t[70] = ct), (t[71] = X));
  let Z;
  t[72] === j
    ? (Z = t[73])
    : ((Z = (e) => {
        let t = T.current;
        t == null ||
          j <= 0 ||
          e.button !== 0 ||
          E.current != null ||
          ((E.current = { pointerId: e.pointerId, wasPlaying: !t.paused }),
          t.pause());
      }),
      (t[72] = j),
      (t[73] = Z));
  let lt;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((lt = (e) => {
        let [t] = e,
          n = T.current;
        n != null && t != null && ((n.currentTime = t), we(n.currentTime));
      }),
      (t[74] = lt))
    : (lt = t[74]);
  let ut;
  t[75] !== I ||
  t[76] !== Y ||
  t[77] !== ot ||
  t[78] !== st ||
  t[79] !== X ||
  t[80] !== Z
    ? ((ut = (0, k.jsx)(`span`, {
        className: `flex min-w-0 flex-1 @max-xs/video-controls:order-first @max-xs/video-controls:basis-full`,
        children: (0, k.jsx)(ye, {
          label: Y,
          valueText: I,
          disabled: ot,
          min: 0,
          max: st,
          step: 0.1,
          value: X,
          onPointerDownCapture: Z,
          onPointerUp: We,
          onPointerCancel: We,
          onLostPointerCapture: We,
          onValueChange: lt,
        }),
      })),
      (t[75] = I),
      (t[76] = Y),
      (t[77] = ot),
      (t[78] = st),
      (t[79] = X),
      (t[80] = Z),
      (t[81] = ut))
    : (ut = t[81]);
  let dt;
  t[82] === I
    ? (dt = t[83])
    : ((dt = (0, k.jsx)(`span`, {
        className: `shrink-0 text-xs whitespace-nowrap text-secondary tabular-nums`,
        children: I,
      })),
      (t[82] = I),
      (t[83] = dt));
  let ft = A ? D : void 0,
    pt;
  t[84] === w
    ? (pt = t[85])
    : ((pt = w.formatMessage({
        id: `markdown.video.volume`,
        defaultMessage: `Video volume`,
        description: `Accessible label for the video volume controls`,
      })),
      (t[84] = w),
      (t[85] = pt));
  let mt;
  t[86] !== N || t[87] !== M
    ? ((mt = N || M === 0 ? (0, k.jsx)(s, {}) : (0, k.jsx)(le, {})),
      (t[86] = N),
      (t[87] = M),
      (t[88] = mt))
    : (mt = t[88]);
  let ht;
  t[89] !== ft || t[90] !== pt || t[91] !== mt
    ? ((ht = (0, k.jsx)(y, {
        asChild: !0,
        children: (0, k.jsx)(ve, {
          portalContainer: ft,
          label: pt,
          children: mt,
        }),
      })),
      (t[89] = ft),
      (t[90] = pt),
      (t[91] = mt),
      (t[92] = ht))
    : (ht = t[92]);
  let gt = A ? D : void 0,
    _t;
  t[93] === w
    ? (_t = t[94])
    : ((_t = w.formatMessage({
        id: `markdown.video.volume`,
        defaultMessage: `Video volume`,
        description: `Accessible label for the video volume controls`,
      })),
      (t[93] = w),
      (t[94] = _t));
  let vt = A ? D : void 0,
    yt;
  t[95] === w
    ? (yt = t[96])
    : ((yt = w.formatMessage({
        id: `markdown.video.mute`,
        defaultMessage: `Mute video`,
        description: `Accessible label for the video mute toggle`,
      })),
      (t[95] = w),
      (t[96] = yt));
  let bt;
  t[97] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((bt = () => {
        let e = T.current;
        e != null && (e.muted = !e.muted);
      }),
      (t[97] = bt))
    : (bt = t[97]);
  let xt;
  t[98] !== N || t[99] !== M
    ? ((xt = N || M === 0 ? (0, k.jsx)(s, {}) : (0, k.jsx)(le, {})),
      (t[98] = N),
      (t[99] = M),
      (t[100] = xt))
    : (xt = t[100]);
  let St;
  t[101] !== N || t[102] !== vt || t[103] !== yt || t[104] !== xt
    ? ((St = (0, k.jsx)(ve, {
        portalContainer: vt,
        label: yt,
        "aria-pressed": N,
        onClick: bt,
        children: xt,
      })),
      (t[101] = N),
      (t[102] = vt),
      (t[103] = yt),
      (t[104] = xt),
      (t[105] = St))
    : (St = t[105]);
  let Ct;
  t[106] === w
    ? (Ct = t[107])
    : ((Ct = w.formatMessage({
        id: `markdown.video.volume`,
        defaultMessage: `Video volume`,
        description: `Accessible label for the video volume controls`,
      })),
      (t[106] = w),
      (t[107] = Ct));
  let wt;
  t[108] !== w || t[109] !== N || t[110] !== M
    ? ((wt = w.formatNumber(N ? 0 : M, { style: `percent` })),
      (t[108] = w),
      (t[109] = N),
      (t[110] = M),
      (t[111] = wt))
    : (wt = t[111]);
  let Tt = N ? 0 : M,
    Et;
  t[112] === Tt ? (Et = t[113]) : ((Et = [Tt]), (t[112] = Tt), (t[113] = Et));
  let Dt;
  t[114] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Dt = (e) => {
        let [t] = e,
          n = T.current;
        n != null && t != null && ((n.volume = t), (n.muted = !1));
      }),
      (t[114] = Dt))
    : (Dt = t[114]);
  let Ot;
  t[115] !== Ct || t[116] !== wt || t[117] !== Et
    ? ((Ot = (0, k.jsx)(ye, {
        label: Ct,
        valueText: wt,
        min: 0,
        max: 1,
        step: 0.01,
        value: Et,
        onValueChange: Dt,
      })),
      (t[115] = Ct),
      (t[116] = wt),
      (t[117] = Et),
      (t[118] = Ot))
    : (Ot = t[118]);
  let kt;
  t[119] !== St || t[120] !== Ot
    ? ((kt = (0, k.jsxs)(`span`, {
        className: `flex w-40 items-center gap-2`,
        children: [St, Ot],
      })),
      (t[119] = St),
      (t[120] = Ot),
      (t[121] = kt))
    : (kt = t[121]);
  let At;
  t[122] !== gt || t[123] !== _t || t[124] !== kt
    ? ((At = (0, k.jsx)(ue, {
        align: `end`,
        side: `top`,
        size: `content`,
        variant: `menu`,
        portalContainer: gt,
        "aria-label": _t,
        children: kt,
      })),
      (t[122] = gt),
      (t[123] = _t),
      (t[124] = kt),
      (t[125] = At))
    : (At = t[125]);
  let jt;
  t[126] !== ht || t[127] !== At
    ? ((jt = (0, k.jsxs)(fe, { children: [ht, At] })),
      (t[126] = ht),
      (t[127] = At),
      (t[128] = jt))
    : (jt = t[128]);
  let Mt = A ? D : void 0,
    Nt = A ? D : void 0,
    Pt;
  t[129] === w
    ? (Pt = t[130])
    : ((Pt = w.formatMessage({
        id: `markdown.video.options`,
        defaultMessage: `Video options`,
        description: `Accessible label for the video playback options menu`,
      })),
      (t[129] = w),
      (t[130] = Pt));
  let Ft;
  t[131] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ft = (0, k.jsx)(x, {})), (t[131] = Ft))
    : (Ft = t[131]);
  let It;
  t[132] !== Nt || t[133] !== Pt
    ? ((It = (0, k.jsx)(ve, { portalContainer: Nt, label: Pt, children: Ft })),
      (t[132] = Nt),
      (t[133] = Pt),
      (t[134] = It))
    : (It = t[134]);
  let Q;
  t[135] === v
    ? (Q = t[136])
    : ((Q =
        v == null
          ? null
          : (0, k.jsxs)(k.Fragment, {
              children: [
                (0, k.jsx)(b.Item, {
                  onSelect: () => {
                    (P(!1), v().catch(() => P(!0)));
                  },
                  children: (0, k.jsx)(u, {
                    id: `markdown.video.saveCopy`,
                    defaultMessage: `Save video as…`,
                    description: `Menu action to save a local copy of a video`,
                  }),
                }),
                (0, k.jsx)(b.Separator, {}),
              ],
            })),
      (t[135] = v),
      (t[136] = Q));
  let Lt;
  t[137] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Lt = (0, k.jsx)(b.SectionLabel, {
        children: (0, k.jsx)(u, {
          id: `markdown.video.speed`,
          defaultMessage: `Playback speed`,
          description: `Heading for video playback speed choices`,
        }),
      })),
      (t[137] = Lt))
    : (Lt = t[137]);
  let Rt = String(Ae),
    zt,
    Bt;
  t[138] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((zt = (e) => {
        let t = T.current;
        t != null && (t.playbackRate = Number(e));
      }),
      (Bt = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(_e)),
      (t[138] = zt),
      (t[139] = Bt))
    : ((zt = t[138]), (Bt = t[139]));
  let Vt;
  t[140] === Rt
    ? (Vt = t[141])
    : ((Vt = (0, k.jsx)(b.RadioGroup, {
        value: Rt,
        onValueChange: zt,
        children: Bt,
      })),
      (t[140] = Rt),
      (t[141] = Vt));
  let Ht;
  t[142] === D?.ownerDocument.pictureInPictureEnabled
    ? (Ht = t[143])
    : ((Ht = D?.ownerDocument.pictureInPictureEnabled
        ? (0, k.jsx)(b.Item, {
            onSelect: () => {
              let e = T.current;
              e != null &&
                (P(!1),
                (e.ownerDocument.pictureInPictureElement === e
                  ? e.ownerDocument.exitPictureInPicture()
                  : e.requestPictureInPicture()
                ).catch(() => P(!0)));
            },
            children: (0, k.jsx)(u, {
              id: `markdown.video.pictureInPicture`,
              defaultMessage: `Picture in picture`,
              description: `Menu action to toggle picture-in-picture video playback`,
            }),
          })
        : null),
      (t[142] = D?.ownerDocument.pictureInPictureEnabled),
      (t[143] = Ht));
  let Ut;
  t[144] !== Mt ||
  t[145] !== It ||
  t[146] !== Q ||
  t[147] !== Vt ||
  t[148] !== Ht
    ? ((Ut = (0, k.jsxs)(ae, {
        align: `end`,
        side: `top`,
        portalContainer: Mt,
        triggerButton: It,
        children: [Q, Lt, Vt, Ht],
      })),
      (t[144] = Mt),
      (t[145] = It),
      (t[146] = Q),
      (t[147] = Vt),
      (t[148] = Ht),
      (t[149] = Ut))
    : (Ut = t[149]);
  let Wt;
  t[150] !== ce ||
  t[151] !== Je ||
  t[152] !== w ||
  t[153] !== A ||
  t[154] !== h ||
  t[155] !== D ||
  t[156] !== L
    ? ((Wt =
        h != null || (ce && D?.ownerDocument.fullscreenEnabled)
          ? (0, k.jsx)(ve, {
              portalContainer: A ? D : void 0,
              label:
                h == null
                  ? Je
                  : w.formatMessage({
                      id: `markdown.video.expand`,
                      defaultMessage: `Expand video`,
                      description: `Button to open a larger video preview in a dialog`,
                    }),
              onClick: L,
              children: A ? (0, k.jsx)(c, { asset: ne }) : (0, k.jsx)(o, {}),
            })
          : null),
      (t[150] = ce),
      (t[151] = Je),
      (t[152] = w),
      (t[153] = A),
      (t[154] = h),
      (t[155] = D),
      (t[156] = L),
      (t[157] = Wt))
    : (Wt = t[157]);
  let Gt;
  t[158] !== jt || t[159] !== Ut || t[160] !== Wt
    ? ((Gt = (0, k.jsxs)(`span`, {
        className: `ms-auto flex shrink-0 items-center gap-1.5`,
        children: [jt, Ut, Wt],
      })),
      (t[158] = jt),
      (t[159] = Ut),
      (t[160] = Wt),
      (t[161] = Gt))
    : (Gt = t[161]);
  let Kt;
  t[162] !== J || t[163] !== ut || t[164] !== dt || t[165] !== Gt
    ? ((Kt = (0, k.jsxs)(`span`, {
        className: `flex h-toolbar-pane flex-wrap items-center gap-x-2 px-2 @max-xs/video-controls:h-auto @max-xs/video-controls:py-1`,
        children: [J, ut, dt, Gt],
      })),
      (t[162] = J),
      (t[163] = ut),
      (t[164] = dt),
      (t[165] = Gt),
      (t[166] = Kt))
    : (Kt = t[166]);
  let qt;
  t[167] === Me
    ? (qt = t[168])
    : ((qt = Me
        ? (0, k.jsx)(`span`, {
            role: `status`,
            className: `block px-2 pb-2 text-xs text-secondary`,
            children: (0, k.jsx)(u, {
              id: `markdown.video.actionFailed`,
              defaultMessage: `Could not complete this video action. Try again`,
              description: `Error shown when video playback, saving, fullscreen, or picture in picture fails`,
            }),
          })
        : null),
      (t[167] = Me),
      (t[168] = qt));
  let $;
  t[169] !== Kt || t[170] !== qt
    ? (($ = (0, k.jsxs)(`span`, {
        className: `@container/video-controls shrink-0 border-t border-subtle select-none`,
        children: [Kt, qt],
      })),
      (t[169] = Kt),
      (t[170] = qt),
      (t[171] = $))
    : ($ = t[171]);
  let Jt;
  return (
    t[172] !== z || t[173] !== G || t[174] !== $
      ? ((Jt = (0, k.jsxs)(`span`, {
          ref: ge,
          className: z,
          children: [G, $],
        })),
        (t[172] = z),
        (t[173] = G),
        (t[174] = $),
        (t[175] = Jt))
      : (Jt = t[175]),
    Jt
  );
}
function _e(e) {
  return (0, k.jsx)(
    b.RadioItem,
    {
      value: String(e),
      children: (0, k.jsx)(u, {
        id: `markdown.video.speedValue`,
        defaultMessage: `{rate, number}×`,
        description: `A video playback speed multiplier`,
        values: { rate: e },
      }),
    },
    e,
  );
}
function ve(e) {
  let t = (0, xe.c)(11),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ label: n, portalContainer: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a;
  t[4] !== n || t[5] !== i
    ? ((a = (0, k.jsx)(l, {
        color: `ghostSecondary`,
        size: `toolbar`,
        uniform: !0,
        "aria-label": n,
        ...i,
      })),
      (t[4] = n),
      (t[5] = i),
      (t[6] = a))
    : (a = t[6]);
  let o;
  return (
    t[7] !== n || t[8] !== r || t[9] !== a
      ? ((o = (0, k.jsx)(v, {
          tooltipContent: n,
          portalContainer: r,
          closeOnTriggerClick: !0,
          children: a,
        })),
        (t[7] = n),
        (t[8] = r),
        (t[9] = a),
        (t[10] = o))
      : (o = t[10]),
    o
  );
}
function ye(e) {
  let r = (0, xe.c)(32),
    i,
    o,
    s,
    c,
    l;
  r[0] === e
    ? ((i = r[1]), (o = r[2]), (s = r[3]), (c = r[4]), (l = r[5]))
    : (({ label: i, min: s, max: c, valueText: l, ...o } = e),
      (r[0] = e),
      (r[1] = i),
      (r[2] = o),
      (r[3] = s),
      (r[4] = c),
      (r[5] = l));
  let u = s === void 0 ? 0 : s,
    d = c === void 0 ? 100 : c,
    [te, ne] = (0, O.useState)(!1),
    f = (0, O.useRef)(null),
    p;
  r[6] !== d || r[7] !== u || r[8] !== o
    ? ((p = (e) => {
        let t = f.current;
        if (o.disabled || t == null) return;
        let n = e.currentTarget.getBoundingClientRect(),
          r = t.getBoundingClientRect().width;
        if (n.width <= r) return;
        let i = Math.min(
          1,
          Math.max(0, (e.clientX - n.left - r / 2) / (n.width - r)),
        );
        o.onValueChange?.([
          u + (d - u) * (e.currentTarget.dir === `rtl` ? 1 - i : i),
        ]);
      }),
      (r[6] = d),
      (r[7] = u),
      (r[8] = o),
      (r[9] = p))
    : (p = r[9]);
  let m = p,
    g,
    _;
  r[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => ne(!1)), (_ = () => ne(!1)), (r[10] = g), (r[11] = _))
    : ((g = r[10]), (_ = r[11]));
  let v;
  r[12] !== o.disabled || r[13] !== m
    ? ((v = (e) => {
        (e.preventDefault(),
          !(o.disabled || e.button !== 0) &&
            (ne(!0),
            f.current?.setPointerCapture(e.pointerId),
            f.current?.focus({ preventScroll: !0 }),
            m(e)));
      }),
      (r[12] = o.disabled),
      (r[13] = m),
      (r[14] = v))
    : (v = r[14]);
  let y;
  r[15] === m
    ? (y = r[16])
    : ((y = (e) => {
        (e.preventDefault(), f.current?.hasPointerCapture(e.pointerId) && m(e));
      }),
      (r[15] = m),
      (r[16] = y));
  let b;
  r[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, k.jsx)(ee, {
        className: `relative h-0.5 grow rounded-full bg-border`,
        children: (0, k.jsx)(n, {
          className: `absolute h-full rounded-full bg-text`,
        }),
      })),
      (r[17] = b))
    : (b = r[17]);
  let re = !te && `focus-visible:ring-2 focus-visible:ring-ring`,
    x;
  r[18] === re
    ? (x = r[19])
    : ((x = a(
        `block h-4 w-4 cursor-interaction rounded-full border border-default bg-surface-tertiary shadow-md focus:outline-none data-[disabled]:cursor-default`,
        re,
      )),
      (r[18] = re),
      (r[19] = x));
  let S;
  r[20] !== i || r[21] !== o.disabled || r[22] !== x || r[23] !== l
    ? ((S = (0, k.jsx)(t, {
        ref: f,
        className: x,
        "aria-label": i,
        "aria-disabled": o.disabled,
        "aria-valuetext": l,
      })),
      (r[20] = i),
      (r[21] = o.disabled),
      (r[22] = x),
      (r[23] = l),
      (r[24] = S))
    : (S = r[24]);
  let C;
  return (
    r[25] !== d ||
    r[26] !== u ||
    r[27] !== o ||
    r[28] !== S ||
    r[29] !== v ||
    r[30] !== y
      ? ((C = (0, k.jsxs)(h, {
          className: `relative flex h-6 min-w-0 flex-1 touch-none items-center data-[disabled]:opacity-40`,
          min: u,
          max: d,
          onBlur: g,
          onKeyDown: _,
          ...o,
          onPointerDown: v,
          onPointerMove: y,
          children: [b, S],
        })),
        (r[25] = d),
        (r[26] = u),
        (r[27] = o),
        (r[28] = S),
        (r[29] = v),
        (r[30] = y),
        (r[31] = C))
      : (C = r[31]),
    C
  );
}
function be(e) {
  let t = Math.max(0, Math.floor(e));
  return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, `0`)}`;
}
var xe, O, k;
function A() {
  return (A = e(() => {
    ((xe = de()),
      r(),
      _(),
      ce(),
      C(),
      g(),
      (O = re()),
      d(),
      te(),
      se(),
      p(),
      w(),
      oe(),
      f(),
      T(),
      D(),
      (k = S()));
  }))();
}
export { A as n, ge as t };
//# sourceMappingURL=player-3b715a8ad758.js.map
