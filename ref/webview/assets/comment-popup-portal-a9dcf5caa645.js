import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $k as n,
  CEt as r,
  E2t as i,
  GJt as a,
  Hcn as o,
  IVt as s,
  J8t as c,
  KJt as l,
  L8t as u,
  M8t as d,
  MKt as f,
  Oin as p,
  Qcn as ee,
  Rin as te,
  UPt as ne,
  Ucn as re,
  VVt as ie,
  YPt as ae,
  ZRt as oe,
  aE as m,
  cE as h,
  cfn as se,
  dE as g,
  eA as _,
  eln as v,
  f7t as y,
  iE as ce,
  j2t as le,
  j8t as ue,
  jEt as de,
  lE as fe,
  m7t as pe,
  mZt as me,
  ndn as b,
  rdn as he,
  sfn as x,
  tdn as ge,
  uE as _e,
  vYt as S,
} from "./app-shared-122c56612a72.js";
import { dp as ve, fp as ye } from "./app-initial-69cd8dbddec5.js";
import {
  n as be,
  t as xe,
} from "./annotation-comment-editor-card-258540fbd451.js";
import {
  i as Se,
  r as Ce,
  t as we,
} from "./comment-light-dismiss-2e7d3c108ee9.js";
import {
  a as C,
  r as Te,
} from "./comment-mode-coachmark-state-18df89aeb615.js";
function Ee(e) {
  let r = (0, Ne.c)(208),
    {
      allowDirectSubmit: l,
      browserTabId: u,
      conversationId: d,
      defaultCreateSubmitMode: f,
      onActiveEditorDismissRequestChange: p,
      showAdjustEntry: ee,
    } = e,
    ne = l === void 0 || l,
    re = f === void 0 ? `saved` : f,
    oe = ee === void 0 || ee,
    m = pe(a),
    h = te(),
    se = de(me.annotationScreenshotsMode),
    g = (0, T.useRef)(null),
    _ = (0, T.useRef)(null),
    v = (0, T.useRef)(null),
    { shake: y, stopShake: ue } = Se(v),
    x = (0, T.useRef)(null),
    ge = (0, T.useRef)(0),
    S = (0, T.useRef)(null),
    ye = (0, T.useRef)(null),
    be = (0, T.useRef)(0),
    Ce = (0, T.useRef)(0),
    C = (0, T.useRef)(!0),
    Ee = (0, T.useRef)(!1),
    w = (0, T.useRef)(null),
    Me = (0, T.useRef)(null),
    D = (0, T.useRef)(!1),
    O = (0, T.useRef)(0),
    k = (0, T.useRef)(!1),
    A = (0, T.useRef)(!0),
    Re = (0, T.useRef)(!1),
    [ze, Be] = (0, T.useState)(!1),
    [Ve, He] = (0, T.useState)(!0),
    [Ue, We] = (0, T.useState)(!0),
    [Ge, Ke] = (0, T.useState)(!1),
    [qe, Je] = (0, T.useState)(null),
    Ye;
  r[0] === h
    ? (Ye = r[1])
    : ((Ye = h.formatMessage({
        id: `browserSidebarCommentOverlay.windowTitle`,
        defaultMessage: `Browser comment`,
        description: `Title for the floating browser comment editor window`,
      })),
      (r[0] = h),
      (r[1] = Ye));
  let Xe = Ye,
    [j, M] = (0, T.useState)(null),
    N =
      j?.message.session.surfaceMode === `editor` &&
      (j.message.session.pageInitialComment?.text.length ?? 0) > 0,
    [P, Ze] = (0, T.useState)(null),
    Qe;
  r[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = () => {
        ge.current += 1;
      }),
      (r[2] = Qe))
    : (Qe = r[2]);
  let F = Qe,
    $e;
  r[3] !== u || r[4] !== d || r[5] !== N
    ? (($e = (e, t, n, r, i) => {
        (i !== !1 && (Te(), Je(e)),
          t != null &&
            N &&
            Ze({
              sessionId: e,
              surfaceSize: t,
              placementSurfaceSize: n,
              metadataHeaderHeight: r,
            }),
          b.dispatchMessage(`browser-sidebar-comment-overlay-mounted`, {
            browserTabId: u,
            conversationId: d,
            sessionId: e,
            placementSurfaceSize: n,
            surfaceSize: t,
            metadataHeaderHeight: r,
            isLayoutReady: i,
          }));
      }),
      (r[3] = u),
      (r[4] = d),
      (r[5] = N),
      (r[6] = $e))
    : ($e = r[6]);
  let et = $e,
    tt;
  r[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((tt = (e) => {
        ((A.current = e), (Re.current = !1), We(e), Ke(!1));
      }),
      (r[7] = tt))
    : (tt = r[7]);
  let nt = tt,
    rt;
  r[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((rt = (e) => {
        Ee.current = e;
        let t = w.current;
        e ||
          t == null ||
          g.current?.window.dispatchEvent(
            new MouseEvent(`mousemove`, { clientX: t.x, clientY: t.y }),
          );
      }),
      (r[8] = rt))
    : (rt = r[8]);
  let it = rt,
    at;
  r[9] !== u || r[10] !== d
    ? ((at = (e) => {
        let t = e.message.session.sessionId,
          { popupWindow: r } = e,
          i = (ge.current += 1),
          a = () => !r.closed && x.current === t && ge.current === i;
        r.requestAnimationFrame(() => {
          if (!a()) return;
          let e = n.browserHost;
          if (e == null) {
            r.focus();
            return;
          }
          e.focusCommentOverlay({
            browserTabId: u,
            conversationId: d,
            sessionId: t,
          }).catch(() => {
            a() && r.focus();
          });
        });
      }),
      (r[9] = u),
      (r[10] = d),
      (r[11] = at))
    : (at = r[11]);
  let I = at,
    ot;
  r[12] !== u || r[13] !== d || r[14] !== I || r[15] !== y
    ? ((ot = (e) => {
        let t = e.message.session.sessionId;
        return e.message.session.target.mode === `design` ||
          we({
            isLightDismissible: A.current,
            isLightDismissArmed: Re.current,
          }) === `dismiss`
          ? (F(),
            M(null),
            (S.current = null),
            b.dispatchMessage(`browser-sidebar-comment-overlay-close`, {
              browserTabId: u,
              conversationId: d,
              sessionId: t,
            }),
            !0)
          : ((Re.current = !0), Ke(!0), I(e), y(), !1);
      }),
      (r[12] = u),
      (r[13] = d),
      (r[14] = I),
      (r[15] = y),
      (r[16] = ot))
    : (ot = r[16]);
  let L = ot,
    st;
  r[17] !== L || r[18] !== j
    ? ((st = () => j != null && L(j)), (r[17] = L), (r[18] = j), (r[19] = st))
    : (st = r[19]);
  let ct = st,
    lt,
    ut;
  (r[20] !== u ||
  r[21] !== d ||
  r[22] !== L ||
  r[23] !== h ||
  r[24] !== Xe ||
  r[25] !== m ||
  r[26] !== ue
    ? ((lt = (e) => {
        let t = (e) => {
          (F(),
            (0, Pe.flushSync)(() => {
              (M(null), Je(null));
            }),
            e?.replaceChildren(),
            (Ce.current = 0),
            (Ee.current = !1));
        };
        if (e.browserTabId !== u || e.conversationId !== d) return;
        (e.isAnnotationSelectionActive !== !0 ||
          x.current !== e.session.sessionId) &&
          ((w.current = null), Be(!1));
        let n = (be.current += 1);
        if (!e.visible && !e.shouldPrewarm) {
          (t(g.current?.window.document.getElementById(Fe)),
            (x.current = null),
            (S.current = null));
          return;
        }
        if (S.current != null && e.visible) {
          if (
            S.current === e.session.sessionId &&
            e.session.target.mode === `create`
          )
            return;
          S.current = null;
        }
        let r = x.current != null && x.current !== e.session.sessionId;
        if (r && g.current != null) {
          ((Ce.current = 0),
            (0, Pe.flushSync)(() => {
              M(null);
            }),
            _.current?.(),
            (_.current = null));
          let e = g.current.window;
          ((g.current = null), e.closed || e.close());
        }
        let i = Ae({
          browserTabId: u,
          conversationId: d,
          openerWindow: window,
          existingPopup: g.current,
          message: e,
        });
        if (i == null) return;
        let { window: a } = i,
          o = g.current?.window !== a;
        if (o) {
          _.current?.();
          let e = () => {
            g.current?.window === a && (F(), (g.current = null), M(null));
          };
          (a.addEventListener(`pagehide`, e),
            (_.current = () => {
              a.removeEventListener(`pagehide`, e);
            }));
        }
        g.current = i;
        let { root: s, stylesheetsReady: l } = je(a, document, Xe);
        (o && (i.stylesheetsReady = l),
          (s.style.visibility = !e.visible || r ? `hidden` : ``),
          (o || r) && t(s),
          x.current !== e.session.sessionId &&
            (ue(),
            e.session.screenshotFailed &&
              m.get(ae).danger(
                h.formatMessage({
                  id: `browserSidebarCommentOverlay.snapshotFailed`,
                  defaultMessage: `Screenshot unavailable; you can still annotate this object`,
                  description: `Notification when capturing a selected graphics object fails; its name and metadata remain available for the comment`,
                }),
                {
                  errorAnalytics: {
                    toastId: `browserSidebarCommentOverlay.snapshotFailed`,
                  },
                },
              ),
            (x.current = e.session.sessionId),
            (S.current = null),
            (A.current =
              e.session.target.mode === `edit` ||
              (c(e.session.body, e.session.pageInitialComment?.text) &&
                (e.session.attachedImages?.length ?? 0) === 0)),
            (Re.current = !1),
            We(A.current),
            Ke(!1)));
        let f = () => {
          if (
            be.current !== n ||
            g.current !== i ||
            x.current !== e.session.sessionId
          )
            return;
          let t = { message: e, root: s, popupWindow: a };
          (0, Pe.flushSync)(() => {
            M(t);
          });
          let r = e.dismissRequestSequence ?? 0;
          r > Ce.current && ((Ce.current = r), L(t));
        };
        if (i.stylesheetsReady == null) {
          f();
          return;
        }
        i.stylesheetsReady.then(f);
      }),
      (ut = [u, F, d, L, h, Xe, m, ue]),
      (r[20] = u),
      (r[21] = d),
      (r[22] = L),
      (r[23] = h),
      (r[24] = Xe),
      (r[25] = m),
      (r[26] = ue),
      (r[27] = lt),
      (r[28] = ut))
    : ((lt = r[27]), (ut = r[28])),
    he(`browser-sidebar-comment-overlay-session`, lt, ut));
  let dt, ft;
  (r[29] !== p || r[30] !== j || r[31] !== ct
    ? ((dt = () => {
        if (p != null) {
          if (
            j == null ||
            !j.message.visible ||
            j.message.session.surfaceMode !== `editor`
          ) {
            p(null);
            return;
          }
          return (
            p(ct),
            () => {
              p(null);
            }
          );
        }
      }),
      (ft = [p, j, ct]),
      (r[29] = p),
      (r[30] = j),
      (r[31] = ct),
      (r[32] = dt),
      (r[33] = ft))
    : ((dt = r[32]), (ft = r[33])),
    (0, T.useEffect)(dt, ft));
  let pt, mt;
  (r[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pt = () => () => {
        F();
        let e = g.current?.window ?? null;
        (_.current?.(),
          (_.current = null),
          (g.current = null),
          e != null && !e.closed && e.close());
      }),
      (mt = [F]),
      (r[34] = pt),
      (r[35] = mt))
    : ((pt = r[34]), (mt = r[35])),
    (0, T.useEffect)(pt, mt));
  let R, ht;
  r[36] !== N || r[37] !== j || r[38] !== P
    ? ((R =
        N && j != null && P?.sessionId === j.message.session.sessionId
          ? i({
              placementContext: j.message.placementContext,
              anchorState: j.message.session.anchorState,
              forceFallback: j.message.session.placementStrategy === `fallback`,
              body: j.message.session.body,
              placementSurfaceSize: P.placementSurfaceSize,
              previewSurfaceSize: P.surfaceSize,
              metadataHeaderHeight: P.metadataHeaderHeight,
              surfaceMode: j.message.session.surfaceMode,
            })
          : null),
      R != null &&
        j != null &&
        (Math.min(j.message.viewportOverlayBounds.x, R.editorWindowBounds.x) !==
          j.message.overlayWindowBounds.x ||
          Math.min(
            j.message.viewportOverlayBounds.y,
            R.editorWindowBounds.y,
          ) !== j.message.overlayWindowBounds.y) &&
        (R = null),
      (ht = j == null ? null : De(j.message, R)),
      (r[36] = N),
      (r[37] = j),
      (r[38] = P),
      (r[39] = R),
      (r[40] = ht))
    : ((R = r[39]), (ht = r[40]));
  let z = ht,
    B =
      j?.message.visible === !0 &&
      j.message.session.surfaceMode === `editor` &&
      j.message.session.target.mode === `create` &&
      j.message.session.anchorState.anchor.kind !== `text`
        ? j.popupWindow
        : null,
    V = B == null ? null : j?.message.session.sessionId,
    gt =
      j?.message.isAnnotationSelectionActive === !0
        ? j.message.session.sessionId
        : null,
    _t;
  r[41] !== B?.document ||
  r[42] !== V ||
  r[43] !== u ||
  r[44] !== d ||
  r[45] !== z ||
  r[46] !== N ||
  r[47] !== Ve ||
  r[48] !== ze ||
  r[49] !== j?.message
    ? ((_t = (e) => {
        let t = e == null ? w.current : { x: e.clientX, y: e.clientY };
        if (z == null || V == null || t == null) return;
        let n = Oe(z, v.current, `[data-browser-comment-editor-surface]`),
          r = Oe(z, v.current, `[data-browser-comment-editor-tray-surface]`),
          i = B?.document.defaultView,
          a =
            Ee.current ||
            O.current > 0 ||
            k.current ||
            (N &&
              (((e?.buttons ?? 0) !== 0 && C.current) ||
                (i != null &&
                  e?.target instanceof i.Element &&
                  e.target.closest(`[role="tooltip"]`) != null))) ||
            ke(t, n ?? z) === 0 ||
            (r != null && ke(t, r) === 0),
          o = w.current;
        if (
          ((w.current = t),
          j?.message.isAnnotationSelectionActive === !0 &&
            e?.isTrusted &&
            n != null)
        ) {
          let e = ke(t, n),
            r = e === 0,
            i = o != null && e < ke(o, n),
            a = e <= Ie && (r || i);
          ((ze || a) && Ve !== r && He(r), ze ? e > Le && Be(!1) : a && Be(!0));
        }
        C.current !== a &&
          ((C.current = a),
          b.dispatchMessage(
            `browser-sidebar-comment-overlay-annotation-selection-pointer-state`,
            {
              browserTabId: u,
              conversationId: d,
              sessionId: V,
              insideEditor: a,
            },
          ));
      }),
      (r[41] = B?.document),
      (r[42] = V),
      (r[43] = u),
      (r[44] = d),
      (r[45] = z),
      (r[46] = N),
      (r[47] = Ve),
      (r[48] = ze),
      (r[49] = j?.message),
      (r[50] = _t))
    : (_t = r[50]);
  let H = fe(_t),
    vt;
  r[51] === H
    ? (vt = r[52])
    : ((vt = () => {
        let e = x.current;
        return (
          (O.current += 1),
          H(),
          () => {
            (--O.current, x.current === e && H());
          }
        );
      }),
      (r[51] = H),
      (r[52] = vt));
  let yt = fe(vt),
    bt,
    xt;
  (r[53] !== B || r[54] !== V || r[55] !== u || r[56] !== d || r[57] !== H
    ? ((bt = () => {
        if (B == null || V == null) return;
        let e = !1,
          t = !1,
          n = null,
          r = null,
          i = (e, t) => {
            b.dispatchMessage(
              `browser-sidebar-comment-overlay-annotation-selection-modifier-state`,
              {
                browserTabId: u,
                conversationId: d,
                sessionId: V,
                pressed: e,
                source: t,
              },
            );
          },
          a = (a) => {
            if (a.key === `Shift`) {
              if (a.type === `keydown` && a.shiftKey) {
                ((e = !0), (r = n));
                return;
              }
              ((e = !1), (t = !1), (r = null), i(!1, `keyboard`));
            }
          },
          o = () => {
            ((e = !1), (t = !1), (r = null), i(!1, `lifecycle`));
          },
          s = () => {
            ((e = !1),
              (t = !1),
              (r = null),
              (k.current = !1),
              (D.current = !1),
              H(),
              i(!1, `window-blur`));
          },
          c = (a) => {
            let o = n,
              s = { x: a.clientX, y: a.clientY };
            if (((n = s), H(a), !a.isTrusted)) {
              e && (r = s);
              return;
            }
            if (!e || t || !a.shiftKey || a.buttons !== 0 || C.current) return;
            let c = r ?? o;
            (c == null
              ? a.movementX !== 0 || a.movementY !== 0
              : c.x !== s.x || c.y !== s.y) && ((t = !0), i(!0, `pointer`));
          };
        return (
          (C.current = !0),
          B.addEventListener(`keydown`, a, !0),
          B.addEventListener(`keyup`, a, !0),
          B.addEventListener(`blur`, s),
          B.addEventListener(`pagehide`, o),
          B.addEventListener(`mousemove`, c, !0),
          () => {
            (B.removeEventListener(`keydown`, a, !0),
              B.removeEventListener(`keyup`, a, !0),
              B.removeEventListener(`blur`, s),
              B.removeEventListener(`pagehide`, o),
              B.removeEventListener(`mousemove`, c, !0),
              (Ee.current = !1),
              (k.current = !1),
              o());
          }
        );
      }),
      (xt = [u, d, B, V, H]),
      (r[53] = B),
      (r[54] = V),
      (r[55] = u),
      (r[56] = d),
      (r[57] = H),
      (r[58] = bt),
      (r[59] = xt))
    : ((bt = r[58]), (xt = r[59])),
    (0, T.useEffect)(bt, xt));
  let St, Ct;
  if (
    (r[60] !== gt || r[61] !== B || r[62] !== V
      ? ((St = () => {
          let e = Me.current;
          if (
            ((Me.current = gt), e == null || gt != null || B == null || V !== e)
          )
            return;
          let t = v.current?.querySelector(`[contenteditable="true"]`);
          if (t == null) return;
          let n = B,
            r = n.requestAnimationFrame(() => {
              n.closed || x.current !== e || (n.focus(), t.focus());
            });
          return () => {
            n.cancelAnimationFrame(r);
          };
        }),
        (Ct = [gt, B, V]),
        (r[60] = gt),
        (r[61] = B),
        (r[62] = V),
        (r[63] = St),
        (r[64] = Ct))
      : ((St = r[63]), (Ct = r[64])),
    (0, T.useEffect)(St, Ct),
    j == null || z == null)
  )
    return null;
  let { message: U, root: wt, popupWindow: W } = j,
    G = U.session.sessionId,
    Tt = U.session.surfaceMode === `preview`,
    Et = !U.visible,
    K = U.isAnnotationSelectionActive === !0 && ze,
    Dt = K && Ve,
    Ot = Et || qe !== G,
    kt = U.session.designChange,
    q = oe && (U.session.designEditorState != null || kt != null),
    At;
  r[65] !== u || r[66] !== d || r[67] !== G
    ? ((At = () => {
        (F(),
          M(null),
          (S.current = null),
          b.dispatchMessage(`browser-sidebar-comment-overlay-close`, {
            browserTabId: u,
            conversationId: d,
            sessionId: G,
          }));
      }),
      (r[65] = u),
      (r[66] = d),
      (r[67] = G),
      (r[68] = At))
    : (At = r[68]);
  let J = At,
    jt;
  r[69] !== J ||
  r[70] !== Ge ||
  r[71] !== Ue ||
  r[72] !== j ||
  r[73] !== I ||
  r[74] !== y
    ? ((jt = () => {
        if (
          we({ isLightDismissible: Ue, isLightDismissArmed: Ge }) === `dismiss`
        ) {
          J();
          return;
        }
        ((Re.current = !0), Ke(!0), I(j), y());
      }),
      (r[69] = J),
      (r[70] = Ge),
      (r[71] = Ue),
      (r[72] = j),
      (r[73] = I),
      (r[74] = y),
      (r[75] = jt))
    : (jt = r[75]);
  let Mt = jt,
    Nt;
  r[76] !== se ||
  r[77] !== u ||
  r[78] !== d ||
  r[79] !== U.session.anchorState ||
  r[80] !== U.session.designChange ||
  r[81] !== U.session.target.mode ||
  r[82] !== m ||
  r[83] !== G
    ? ((Nt = (e, n) => {
        let { body: r, attachedImages: i, designChange: a } = e,
          { submitDirectly: o } = n === void 0 ? {} : n,
          c = o !== void 0 && o;
        if (S.current === G) return;
        if ((F(), M(null), U.session.target.mode !== `edit`)) {
          let e = le(
            [
              U.session.anchorState.anchor,
              ...(U.session.anchorState.additionalAnchors ?? []),
            ],
            a === void 0 ? U.session.designChange : a,
          );
          for (let n of e)
            t(m, s, {
              ...n,
              interactionType: `submitted`,
              submitMode: c ? `direct` : `saved`,
            });
          t(m, ie, {
            hasAnnotationFeatures: e.length > 0,
            commentType: U.session.anchorState.anchor.kind,
            submitMode: c ? `direct` : `saved`,
            includesDesignTweak:
              (a === void 0 ? U.session.designChange : a) != null,
          });
        }
        let l = se ?? `always`,
          f =
            U.session.anchorState.anchor.kind !== `element` &&
            (U.session.anchorState.additionalAnchors?.length ?? 0) === 0 &&
            l === `necessary`;
        ((S.current = G),
          b.dispatchMessage(`browser-sidebar-comment-overlay-submit`, {
            browserTabId: u,
            conversationId: d,
            sessionId: G,
            body: r,
            attachedImages: i,
            designChange: a,
            ...(f ? { cropScreenshotToRegion: !0 } : {}),
            ...(c ? { submitDirectly: !0 } : {}),
          }));
      }),
      (r[76] = se),
      (r[77] = u),
      (r[78] = d),
      (r[79] = U.session.anchorState),
      (r[80] = U.session.designChange),
      (r[81] = U.session.target.mode),
      (r[82] = m),
      (r[83] = G),
      (r[84] = Nt))
    : (Nt = r[84]);
  let Pt = Nt,
    Ft;
  r[85] !== u || r[86] !== d || r[87] !== G
    ? ((Ft = (e) => {
        b.dispatchMessage(
          `browser-sidebar-comment-overlay-preview-open-changed`,
          { browserTabId: u, conversationId: d, sessionId: G, previewOpen: e },
        );
      }),
      (r[85] = u),
      (r[86] = d),
      (r[87] = G),
      (r[88] = Ft))
    : (Ft = r[88]);
  let It = Ft,
    Y;
  r[89] === yt
    ? (Y = r[90])
    : ((Y = { id: Fe, registerOpen: yt }), (r[89] = yt), (r[90] = Y));
  let X;
  r[91] === Ot
    ? (X = r[92])
    : ((X = Ot ? { visibility: `hidden` } : void 0), (r[91] = Ot), (r[92] = X));
  let Lt;
  r[93] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Lt = (e) => {
        ((k.current = O.current > 0),
          (w.current = { x: e.clientX, y: e.clientY }));
      }),
      (r[93] = Lt))
    : (Lt = r[93]);
  let Rt;
  r[94] === H
    ? (Rt = r[95])
    : ((Rt = () => {
        ((k.current = !1), (D.current = !1), H());
      }),
      (r[94] = H),
      (r[95] = Rt));
  let zt;
  r[96] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((zt = () => {
        D.current = !1;
      }),
      (r[96] = zt))
    : (zt = r[96]);
  let Bt;
  r[97] === H
    ? (Bt = r[98])
    : ((Bt = () => {
        ((D.current = !1), (k.current = !1), H());
      }),
      (r[97] = H),
      (r[98] = Bt));
  let Vt;
  r[99] === W
    ? (Vt = r[100])
    : ((Vt = (0, E.jsx)(ve, { keyboardEventTarget: W })),
      (r[99] = W),
      (r[100] = Vt));
  let Ht;
  r[101] !== Mt || r[102] !== Tt
    ? ((Ht = Tt
        ? null
        : (0, E.jsx)(`div`, {
            className: `absolute inset-0 bg-transparent`,
            role: `presentation`,
            onMouseDown: (e) => {
              (e.preventDefault(), (D.current = !k.current));
            },
            onMouseUp: (e) => {
              (e.preventDefault(), D.current && ((D.current = !1), Mt()));
            },
          })),
      (r[101] = Mt),
      (r[102] = Tt),
      (r[103] = Ht))
    : (Ht = r[103]);
  let Ut = !K && `translate-y-0 opacity-100`,
    Wt = K && !Dt && `translate-y-1 opacity-40`,
    Gt = Dt && `translate-y-2 opacity-0`,
    Kt;
  r[104] !== Ut || r[105] !== Wt || r[106] !== Gt
    ? ((Kt = o(
        `pointer-events-none absolute transition-[opacity,transform] duration-[180ms] ease-enter-snappy motion-reduce:transition-none`,
        Ut,
        Wt,
        Gt,
      )),
      (r[104] = Ut),
      (r[105] = Wt),
      (r[106] = Gt),
      (r[107] = Kt))
    : (Kt = r[107]);
  let qt;
  r[108] !== z.height || r[109] !== z.width || r[110] !== z.x || r[111] !== z.y
    ? ((qt = { left: z.x, top: z.y, width: z.width, height: z.height }),
      (r[108] = z.height),
      (r[109] = z.width),
      (r[110] = z.x),
      (r[111] = z.y),
      (r[112] = qt))
    : (qt = r[112]);
  let Jt = !Ot,
    Yt = U.session.target.mode === `design` ? `saved` : re,
    Xt = U.session.defaultDesignEditorOpen === !0,
    Zt = !Ot,
    Qt;
  r[113] !== U.session.anchorState || r[114] !== U.session.target.mode
    ? ((Qt =
        (U.session.target.mode === `create` ||
          U.session.target.mode === `edit`) &&
        U.session.anchorState.anchor.kind !== `text`
          ? [
              U.session.anchorState.anchor,
              ...(U.session.anchorState.additionalAnchors ?? []),
            ]
          : void 0),
      (r[113] = U.session.anchorState),
      (r[114] = U.session.target.mode),
      (r[115] = Qt))
    : (Qt = r[115]);
  let $t = R?.maxSurfaceWidth ?? U.maxSurfaceWidth,
    en = R?.maxSurfaceHeight ?? U.maxSurfaceHeight,
    tn = R == null ? U.metadataAnchor : R.metadataAnchor,
    nn = R?.reservedTrayHeight ?? U.reservedTrayHeight,
    Z;
  r[116] !== U.session.anchorState ||
  r[117] !== U.session.body ||
  r[118] !== U.session.designChange?.comment ||
  r[119] !== U.session.pageInitialComment?.text ||
  r[120] !== U.session.target.mode ||
  r[121] !== m ||
  r[122] !== G
    ? ((Z = (e) => {
        let n = U.session.body || U.session.designChange?.comment || ``;
        if (
          U.session.target.mode !== `edit` &&
          ye.current !== G &&
          e !== n &&
          e !== U.session.pageInitialComment?.text
        ) {
          ye.current = G;
          for (let e of le([
            U.session.anchorState.anchor,
            ...(U.session.anchorState.additionalAnchors ?? []),
          ]))
            e.feature !== `custom-controls` &&
              t(m, s, { ...e, interactionType: `edited` });
        }
      }),
      (r[116] = U.session.anchorState),
      (r[117] = U.session.body),
      (r[118] = U.session.designChange?.comment),
      (r[119] = U.session.pageInitialComment?.text),
      (r[120] = U.session.target.mode),
      (r[121] = m),
      (r[122] = G),
      (r[123] = Z))
    : (Z = r[123]);
  let rn;
  r[124] === Pt
    ? (rn = r[125])
    : ((rn = (e) => {
        Pt(e, { submitDirectly: !0 });
      }),
      (r[124] = Pt),
      (r[125] = rn));
  let an;
  r[126] !== u || r[127] !== d || r[128] !== q || r[129] !== G
    ? ((an = q
        ? (e) => {
            b.dispatchMessage(`browser-sidebar-design-overlay-update`, {
              browserTabId: u,
              conversationId: d,
              sessionId: G,
              group: e,
            });
          }
        : void 0),
      (r[126] = u),
      (r[127] = d),
      (r[128] = q),
      (r[129] = G),
      (r[130] = an))
    : (an = r[130]);
  let on;
  r[131] !== u || r[132] !== d || r[133] !== q || r[134] !== G
    ? ((on = q
        ? (e) => {
            b.dispatchMessage(
              `browser-sidebar-comment-overlay-design-scrub-changed`,
              { browserTabId: u, conversationId: d, sessionId: G, property: e },
            );
          }
        : void 0),
      (r[131] = u),
      (r[132] = d),
      (r[133] = q),
      (r[134] = G),
      (r[135] = on))
    : (on = r[135]);
  let sn;
  r[136] !== u ||
  r[137] !== d ||
  r[138] !== U.session.anchorState ||
  r[139] !== U.session.target.mode ||
  r[140] !== G
    ? ((sn =
        U.session.target.mode === `create` &&
        U.session.anchorState.anchor.kind !== `text`
          ? (e) => {
              b.dispatchMessage(
                `browser-sidebar-comment-overlay-annotation-selection-hover-state`,
                {
                  browserTabId: u,
                  conversationId: d,
                  sessionId: G,
                  selectionIndex: e,
                },
              );
            }
          : void 0),
      (r[136] = u),
      (r[137] = d),
      (r[138] = U.session.anchorState),
      (r[139] = U.session.target.mode),
      (r[140] = G),
      (r[141] = sn))
    : (sn = r[141]);
  let cn;
  r[142] !== u ||
  r[143] !== d ||
  r[144] !== U.session.anchorState ||
  r[145] !== U.session.target.mode ||
  r[146] !== G
    ? ((cn =
        U.session.target.mode === `create` &&
        U.session.anchorState.anchor.kind !== `text`
          ? (e) => {
              b.dispatchMessage(
                `browser-sidebar-comment-overlay-remove-annotation-selection`,
                {
                  browserTabId: u,
                  conversationId: d,
                  sessionId: G,
                  selectionIndex: e,
                },
              );
            }
          : void 0),
      (r[142] = u),
      (r[143] = d),
      (r[144] = U.session.anchorState),
      (r[145] = U.session.target.mode),
      (r[146] = G),
      (r[147] = cn))
    : (cn = r[147]);
  let ln;
  r[148] !== u || r[149] !== d || r[150] !== q || r[151] !== G
    ? ((ln = q
        ? (e) => {
            (F(),
              M(null),
              b.dispatchMessage(`browser-sidebar-design-overlay-delete`, {
                browserTabId: u,
                conversationId: d,
                sessionId: G,
                groupId: e,
              }));
          }
        : void 0),
      (r[148] = u),
      (r[149] = d),
      (r[150] = q),
      (r[151] = G),
      (r[152] = ln))
    : (ln = r[152]);
  let un, dn;
  r[153] !== u || r[154] !== d || r[155] !== G
    ? ((un = (e) => {
        b.dispatchMessage(
          `browser-sidebar-comment-overlay-tweaks-open-changed`,
          { browserTabId: u, conversationId: d, sessionId: G, open: e },
        );
      }),
      (dn = (e) => {
        (F(),
          M(null),
          b.dispatchMessage(`browser-sidebar-comment-overlay-delete`, {
            browserTabId: u,
            conversationId: d,
            sessionId: G,
            commentId: e,
          }));
      }),
      (r[153] = u),
      (r[154] = d),
      (r[155] = G),
      (r[156] = un),
      (r[157] = dn))
    : ((un = r[156]), (dn = r[157]));
  let fn = U.session.target.mode === `design` ? J : Mt,
    pn;
  r[158] !== ne ||
  r[159] !== u ||
  r[160] !== J ||
  r[161] !== z.height ||
  r[162] !== z.width ||
  r[163] !== It ||
  r[164] !== et ||
  r[165] !== U.session ||
  r[166] !== W ||
  r[167] !== G ||
  r[168] !== oe ||
  r[169] !== Pt ||
  r[170] !== Jt ||
  r[171] !== Yt ||
  r[172] !== Xt ||
  r[173] !== Zt ||
  r[174] !== Qt ||
  r[175] !== $t ||
  r[176] !== en ||
  r[177] !== tn ||
  r[178] !== nn ||
  r[179] !== Z ||
  r[180] !== rn ||
  r[181] !== an ||
  r[182] !== on ||
  r[183] !== sn ||
  r[184] !== cn ||
  r[185] !== ln ||
  r[186] !== un ||
  r[187] !== dn ||
  r[188] !== fn
    ? ((pn = (0, E.jsx)(
        xe,
        {
          allowDirectSubmit: ne,
          autoFocus: Jt,
          browserTabId: u,
          defaultCreateSubmitMode: Yt,
          defaultDesignEditorOpen: Xt,
          isVisible: Zt,
          annotationSelectionAnchors: Qt,
          session: U.session,
          showAdjustEntry: oe,
          windowHeight: z.height,
          windowWidth: z.width,
          maxSurfaceWidth: $t,
          maxSurfaceHeight: en,
          metadataAnchor: tn,
          reservedTrayHeight: nn,
          keyboardEventTarget: W,
          onBodyChange: Z,
          onSubmit: Pt,
          onDirectSubmit: rn,
          onDesignChangeUpdate: an,
          onDesignScrubPropertyChange: on,
          onAnnotationSelectionHoverChange: sn,
          onAnnotationSelectionRemove: cn,
          onDesignChangeDelete: ln,
          onTweaksEditorOpenChange: un,
          onDelete: dn,
          onCancel: J,
          onEscape: fn,
          onMounted: et,
          onAttachmentPreviewOpenChange: It,
          onLightDismissibilityChange: nt,
          onRepositionInteractionChange: it,
        },
        G,
      )),
      (r[158] = ne),
      (r[159] = u),
      (r[160] = J),
      (r[161] = z.height),
      (r[162] = z.width),
      (r[163] = It),
      (r[164] = et),
      (r[165] = U.session),
      (r[166] = W),
      (r[167] = G),
      (r[168] = oe),
      (r[169] = Pt),
      (r[170] = Jt),
      (r[171] = Yt),
      (r[172] = Xt),
      (r[173] = Zt),
      (r[174] = Qt),
      (r[175] = $t),
      (r[176] = en),
      (r[177] = tn),
      (r[178] = nn),
      (r[179] = Z),
      (r[180] = rn),
      (r[181] = an),
      (r[182] = on),
      (r[183] = sn),
      (r[184] = cn),
      (r[185] = ln),
      (r[186] = un),
      (r[187] = dn),
      (r[188] = fn),
      (r[189] = pn))
    : (pn = r[189]);
  let mn;
  r[190] !== K || r[191] !== Kt || r[192] !== qt || r[193] !== pn
    ? ((mn = (0, E.jsx)(`div`, {
        ref: v,
        "aria-hidden": K,
        className: Kt,
        inert: K,
        style: qt,
        children: pn,
      })),
      (r[190] = K),
      (r[191] = Kt),
      (r[192] = qt),
      (r[193] = pn),
      (r[194] = mn))
    : (mn = r[194]);
  let Q;
  r[195] !== X ||
  r[196] !== Rt ||
  r[197] !== Bt ||
  r[198] !== Vt ||
  r[199] !== Ht ||
  r[200] !== mn
    ? ((Q = (0, E.jsxs)(`div`, {
        className: `relative h-screen w-screen overflow-hidden bg-transparent text-default`,
        role: `presentation`,
        style: X,
        onPointerDownCapture: Lt,
        onPointerCancel: Rt,
        onMouseDownCapture: zt,
        onMouseUp: Bt,
        children: [Vt, Ht, mn],
      })),
      (r[195] = X),
      (r[196] = Rt),
      (r[197] = Bt),
      (r[198] = Vt),
      (r[199] = Ht),
      (r[200] = mn),
      (r[201] = Q))
    : (Q = r[201]);
  let $;
  r[202] !== Y || r[203] !== Q
    ? (($ = (0, E.jsx)(_e.Provider, {
        value: 1,
        children: (0, E.jsx)(ce, { value: Y, children: Q }),
      })),
      (r[202] = Y),
      (r[203] = Q),
      (r[204] = $))
    : ($ = r[204]);
  let hn;
  return (
    r[205] !== wt || r[206] !== $
      ? ((hn = (0, Pe.createPortal)($, wt)),
        (r[205] = wt),
        (r[206] = $),
        (r[207] = hn))
      : (hn = r[207]),
    hn
  );
}
function De(e, t) {
  let n =
    t == null
      ? e.editorFrame
      : {
          ...t.editorWindowBounds,
          x: t.editorWindowBounds.x - e.overlayWindowBounds.x,
          y: t.editorWindowBounds.y - e.overlayWindowBounds.y,
        };
  return e.session.target.mode === `design` ||
    e.session.surfaceMode === `preview` ||
    e.session.anchorState.placement === `top-left`
    ? n
    : { ...n, y: n.y - k };
}
function Oe(e, t, n) {
  let r = t?.querySelector(n);
  if (t == null || r == null) return null;
  let i = t.getBoundingClientRect(),
    a = r.getBoundingClientRect();
  return a.width <= 0 || a.height <= 0
    ? null
    : {
        x: e.x + a.x - i.x,
        y: e.y + a.y - i.y,
        width: a.width,
        height: a.height,
      };
}
function ke({ x: e, y: t }, n) {
  return Math.hypot(
    Math.max(n.x - e, 0, e - n.x - n.width),
    Math.max(n.y - t, 0, t - n.y - n.height),
  );
}
function Ae({
  browserTabId: e,
  conversationId: t,
  openerWindow: n,
  existingPopup: r,
  message: i,
}) {
  let a = d({
    windowId: ue.BROWSER_COMMENT_POPUP,
    browserTabId: e,
    conversationId: t,
    sessionId: i.session.sessionId,
  });
  if (r != null && !r.window.closed && r.frameName === a) return r;
  let { x: o, y: s, width: c, height: l } = i.overlayWindowBounds,
    u = n.open(
      `about:blank`,
      a,
      [
        `popup=yes`,
        `left=${Math.round(o)}`,
        `top=${Math.round(s)}`,
        `width=${Math.round(c)}`,
        `height=${Math.round(l)}`,
      ].join(`,`),
    );
  return u == null ? null : { frameName: a, stylesheetsReady: null, window: u };
}
function je(e, t, n) {
  let r = e.document;
  ((r.title = n), w(r, t));
  let i = r.getElementById(Fe),
    a = null;
  return (
    i ??
      ((a = Me(r, t)),
      (r.body.textContent = ``),
      (i = r.createElement(`div`)),
      (i.id = Fe),
      r.body.appendChild(i)),
    (i.style.width = `100vw`),
    (i.style.height = `100vh`),
    (i.style.overflow = `hidden`),
    (i.style.background = `transparent`),
    { root: i, stylesheetsReady: a }
  );
}
function w(e, t) {
  let n = e.documentElement,
    r = t.documentElement;
  ((n.className = r.className),
    n.setAttribute(`style`, r.getAttribute(`style`) ?? ``));
  for (let e of Array.from(n.attributes))
    e.name.startsWith(`data-`) && n.removeAttribute(e.name);
  for (let e of Array.from(r.attributes))
    e.name.startsWith(`data-`) && n.setAttribute(e.name, e.value);
  (n.classList.add(O),
    (n.style.background = `transparent`),
    (n.style.backgroundColor = `transparent`),
    (e.body.className = t.body.className),
    e.body.setAttribute(`style`, t.body.getAttribute(`style`) ?? ``),
    (e.body.style.margin = `0`),
    (e.body.style.overflow = `hidden`),
    (e.body.style.background = `transparent`),
    (e.body.style.backgroundColor = `transparent`));
}
function Me(e, t) {
  for (let t of e.head.querySelectorAll(`[${D}]`)) t.remove();
  let n = [];
  for (let r of t.head.querySelectorAll(`link[rel="stylesheet"], style`)) {
    let i = r.cloneNode(!0),
      a = t.defaultView?.HTMLElement;
    (a != null && i instanceof a && i.setAttribute(D, `true`),
      r instanceof HTMLLinkElement &&
        n.push(
          new Promise((e) => {
            (i.addEventListener(`load`, () => e(), { once: !0 }),
              i.addEventListener(`error`, () => e(), { once: !0 }));
          }),
        ),
      e.head.appendChild(i));
  }
  return n.length === 0 ? null : Promise.all(n).then(() => void 0);
}
var Ne, T, Pe, E, Fe, D, O, Ie, Le, k;
function A() {
  return (A = e(() => {
    ((Ne = x()),
      f(),
      re(),
      y(),
      S(),
      (T = se()),
      (Pe = ee()),
      p(),
      g(),
      be(),
      m(),
      ne(),
      Ce(),
      ye(),
      ge(),
      oe(),
      _(),
      l(),
      r(),
      h(),
      C(),
      (E = v()),
      (Fe = `browser-sidebar-comment-popup-root`),
      (D = `data-browser-sidebar-comment-popup`),
      (O = `compact-window`),
      (Ie = 12),
      (Le = 48),
      (k = Math.round(u.hotspot.y - u.height / 2)));
  }))();
}
export { A as n, Ee as t };
//# sourceMappingURL=comment-popup-portal-a9dcf5caa645.js.map
