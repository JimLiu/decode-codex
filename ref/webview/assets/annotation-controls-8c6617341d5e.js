import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  G8t as t,
  H8t as n,
  Hcn as r,
  K8t as i,
  LS as a,
  NC as o,
  Oin as s,
  PC as c,
  RS as l,
  Rin as ee,
  Ucn as u,
  Uw as d,
  Vw as f,
  cfn as p,
  eln as m,
  lv as h,
  p8t as g,
  sfn as _,
  uv as v,
  vYt as y,
} from "./app-shared-122c56612a72.js";
import { iUt as te, nUt as b } from "./app-initial-69cd8dbddec5.js";
import {
  a as x,
  c as S,
  i as C,
  l as ne,
  n as w,
  o as T,
  r as re,
  s as ie,
  t as E,
  u as D,
} from "./tweaks-toolbar-view-2b7c2a6f0640.js";
function O(e) {
  let t = (0, se.c)(52),
    {
      browserTabId: n,
      browserToolbarCapabilities: i,
      conversationId: a,
      focusPage: s,
      onError: c,
      requestToolbarSourceAction: l,
      runCommand: u,
      snapshot: d,
    } = e,
    f = ee(),
    [p, m] = (0, P.useState)(!1),
    h;
  t[0] !== d.tabType || t[1] !== d.url
    ? ((h = d.tabType === g.WEB && d.url.trim().length > 0),
      (t[0] = d.tabType),
      (t[1] = d.url),
      (t[2] = h))
    : (h = t[2]);
  let _ = h,
    v = !_ || d.commentModeDisabledReason != null,
    y = d.interactionMode === `comment`,
    b;
  t[3] === f
    ? (b = t[4])
    : ((b = f.formatMessage({
        id: `thread.browser.detachedAnnotationActionFailed`,
        defaultMessage: `Unable to update annotations`,
        description: `Error shown when an annotation action in a detached browser window cannot be completed`,
      })),
      (t[3] = f),
      (t[4] = b));
  let x = b,
    S;
  t[5] !== n ||
  t[6] !== a ||
  t[7] !== x ||
  t[8] !== s ||
  t[9] !== y ||
  t[10] !== c ||
  t[11] !== l ||
  t[12] !== u ||
  t[13] !== d.annotationFlow
    ? ((S = (e, t) => {
        if (y) {
          oe(
            {
              browserTabId: n,
              conversationId: a,
              onError: c,
              requestToolbarSourceAction: l,
              runCommand: u,
            },
            x,
            d.annotationFlow,
          );
          return;
        }
        (m(!0),
          Promise.resolve(
            u({
              browserTabId: n,
              conversationId: a,
              command: {
                type: `set-interaction-mode`,
                interactionMode: `comment`,
                annotationModeEntrySource: e,
              },
            }),
          ).then(
            (e) => {
              e === `accepted` ? t || s() : c(x);
            },
            () => c(x),
          ));
      }),
      (t[5] = n),
      (t[6] = a),
      (t[7] = x),
      (t[8] = s),
      (t[9] = y),
      (t[10] = c),
      (t[11] = l),
      (t[12] = u),
      (t[13] = d.annotationFlow),
      (t[14] = S))
    : (S = t[14]);
  let C = S,
    ne = (0, P.useEffectEvent)(C),
    w;
  t[15] !== v || t[16] !== y || t[17] !== ne
    ? ((w = () => {
        let e = (e) => {
          e.defaultPrevented ||
            v ||
            e.repeat ||
            ((te(e, `CmdOrCtrl+Shift+.`) ||
              (e.key === `Escape` &&
                y &&
                !(e.target instanceof HTMLInputElement))) &&
              (e.preventDefault(),
              e.stopPropagation(),
              ne(`keyboard-shortcut`, !1)));
        };
        return (
          window.addEventListener(`keydown`, e),
          () => window.removeEventListener(`keydown`, e)
        );
      }),
      (t[15] = v),
      (t[16] = y),
      (t[17] = ne),
      (t[18] = w))
    : (w = t[18]);
  let T;
  (t[19] !== v || t[20] !== y
    ? ((T = [v, y]), (t[19] = v), (t[20] = y), (t[21] = T))
    : (T = t[21]),
    (0, P.useEffect)(w, T));
  let re = !_,
    E;
  t[22] !== i.floatingToolbarEnabled || t[23] !== _
    ? ((E = i.floatingToolbarEnabled
        ? r(`min-w-0`, { flex: _, hidden: !_ })
        : r(
            `ease-basic flex origin-right justify-end transition-[max-width,margin-inline-start,opacity,scale] duration-basic motion-reduce:transition-none`,
            _
              ? `ms-0 max-w-40 scale-100 overflow-visible opacity-100`
              : `pointer-events-none -ms-1.5 max-w-0 scale-0 overflow-hidden opacity-0`,
          )),
      (t[22] = i.floatingToolbarEnabled),
      (t[23] = _),
      (t[24] = E))
    : (E = t[24]);
  let D;
  t[25] !== n || t[26] !== a
    ? ((D = { browserTabId: n, conversationId: a }),
      (t[25] = n),
      (t[26] = a),
      (t[27] = D))
    : (D = t[27]);
  let O = i.floatingToolbarEnabled,
    k;
  t[28] !== f || t[29] !== d.commentModeDisabledReason
    ? ((k =
        d.commentModeDisabledReason === `site-blocked`
          ? f.formatMessage({
              id: `thread.browser.commentModeUnavailableForSite`,
              defaultMessage: `Annotating is disabled for this website`,
              description: `Tooltip shown when annotating is disabled for the current website`,
            })
          : void 0),
      (t[28] = f),
      (t[29] = d.commentModeDisabledReason),
      (t[30] = k))
    : (k = t[30]);
  let A;
  t[31] !== x || t[32] !== c || t[33] !== l
    ? ((A = () => {
        Promise.resolve(l({ type: `dismiss-annotation-coachmark` })).then(
          (e) => {
            e || c(x);
          },
          () => c(x),
        );
      }),
      (t[31] = x),
      (t[32] = c),
      (t[33] = l),
      (t[34] = A))
    : (A = t[34]);
  let j;
  t[35] === C
    ? (j = t[36])
    : ((j = (e) => C(`toolbar-button`, e)), (t[35] = C), (t[36] = j));
  let M;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = o(`CmdOrCtrl+Shift+.`)), (t[37] = M))
    : (M = t[37]);
  let ae = i.showAnnotationCoachmark && _ && !v,
    N;
  t[38] !== p ||
  t[39] !== i.floatingToolbarEnabled ||
  t[40] !== v ||
  t[41] !== y ||
  t[42] !== k ||
  t[43] !== A ||
  t[44] !== j ||
  t[45] !== ae ||
  t[46] !== D
    ? ((N = (0, F.jsx)(ie, {
        annotationTarget: D,
        floating: O,
        activeHoverSuppressed: p,
        direction: document.documentElement.dir === `rtl` ? `rtl` : `ltr`,
        disabled: v,
        disabledTooltipContent: k,
        isCommentMode: y,
        onActiveHoverSuppressedChange: m,
        onDismissCoachmark: A,
        onToggle: j,
        shortcutLabel: M,
        showCoachmark: ae,
      })),
      (t[38] = p),
      (t[39] = i.floatingToolbarEnabled),
      (t[40] = v),
      (t[41] = y),
      (t[42] = k),
      (t[43] = A),
      (t[44] = j),
      (t[45] = ae),
      (t[46] = D),
      (t[47] = N))
    : (N = t[47]);
  let I;
  return (
    t[48] !== N || t[49] !== re || t[50] !== E
      ? ((I = (0, F.jsx)(`div`, {
          "aria-hidden": re,
          className: E,
          children: N,
        })),
        (t[48] = N),
        (t[49] = re),
        (t[50] = E),
        (t[51] = I))
      : (I = t[51]),
    I
  );
}
function k(e) {
  let n = (0, se.c)(113),
    {
      browserHost: r,
      browserTabId: o,
      browserToolbarCapabilities: s,
      conversationId: c,
      focusPage: l,
      onError: u,
      requestToolbarSourceAction: f,
      runCommand: p,
      showFullUrl: m,
      snapshot: g,
      viewport: _,
    } = e,
    v = ee(),
    [y, te] = (0, P.useState)(!1),
    [b, S] = (0, P.useState)(!1),
    C = (0, P.useRef)(!1),
    [w, T] = (0, P.useState)(!1),
    ie = (0, P.useRef)(null),
    D;
  n[0] === v
    ? (D = n[1])
    : ((D = v.formatMessage({
        id: `thread.browser.detachedAnnotationActionFailed`,
        defaultMessage: `Unable to update annotations`,
        description: `Error shown when an annotation action in a detached browser window cannot be completed`,
      })),
      (n[0] = v),
      (n[1] = D));
  let O = D,
    k;
  n[2] !== o || n[3] !== c || n[4] !== O || n[5] !== u || n[6] !== p
    ? ((k = async (e) => {
        try {
          if (
            (await p({ browserTabId: o, conversationId: c, command: e })) ===
            `accepted`
          )
            return !0;
        } catch {}
        return (u(O), !1);
      }),
      (n[2] = o),
      (n[3] = c),
      (n[4] = O),
      (n[5] = u),
      (n[6] = p),
      (n[7] = k))
    : (k = n[7]);
  let I = k,
    ce;
  n[8] === I
    ? (ce = n[9])
    : ((ce = () => {
        C.current &&
          ((C.current = !1),
          S(!1),
          I({ type: `set-original-view-enabled`, enabled: !1 }));
      }),
      (n[8] = I),
      (n[9] = ce));
  let L = ce,
    le;
  n[10] === I
    ? (le = n[11])
    : ((le = () => {
        C.current ||
          ((C.current = !0),
          S(!0),
          I({ type: `set-original-view-enabled`, enabled: !0 }));
      }),
      (n[10] = I),
      (n[11] = le));
  let R = le,
    ue = (0, P.useEffectEvent)(L),
    z;
  n[12] !== o || n[13] !== c || n[14] !== ue || n[15] !== p
    ? ((z = () => {
        let e = () => ue();
        return (
          window.addEventListener(`blur`, e),
          () => {
            (window.removeEventListener(`blur`, e),
              C.current &&
                ((C.current = !1),
                Promise.resolve(
                  p({
                    browserTabId: o,
                    conversationId: c,
                    command: { type: `set-original-view-enabled`, enabled: !1 },
                  }),
                ).then(void 0, N)));
          }
        );
      }),
      (n[12] = o),
      (n[13] = c),
      (n[14] = ue),
      (n[15] = p),
      (n[16] = z))
    : (z = n[16]);
  let B;
  (n[17] !== o || n[18] !== c || n[19] !== p
    ? ((B = [o, c, p]), (n[17] = o), (n[18] = c), (n[19] = p), (n[20] = B))
    : (B = n[20]),
    (0, P.useEffect)(z, B));
  let de = ae,
    V;
  n[21] === R
    ? (V = n[22])
    : ((V = (e) => {
        (e.currentTarget.setPointerCapture?.(e.pointerId), R());
      }),
      (n[21] = R),
      (n[22] = V));
  let fe = V,
    H;
  n[23] === L
    ? (H = n[24])
    : ((H = (e) => {
        (e.currentTarget.hasPointerCapture?.(e.pointerId) === !0 &&
          e.currentTarget.releasePointerCapture(e.pointerId),
          L());
      }),
      (n[23] = L),
      (n[24] = H));
  let U = H,
    pe;
  n[25] === R
    ? (pe = n[26])
    : ((pe = (e) => {
        de(e.key) && !e.repeat && (e.preventDefault(), R());
      }),
      (n[25] = R),
      (n[26] = pe));
  let me = pe,
    he;
  n[27] === L
    ? (he = n[28])
    : ((he = (e) => {
        de(e.key) && (e.preventDefault(), L());
      }),
      (n[27] = L),
      (n[28] = he));
  let ge = he,
    _e;
  n[29] === g.isAnnotationSuspended
    ? (_e = n[30])
    : ((_e = (e, t) =>
        ne(e, t || g.isAnnotationSuspended === !0, { preserveTyping: !0 })),
      (n[29] = g.isAnnotationSuspended),
      (n[30] = _e));
  let ve = (0, P.useEffectEvent)(_e),
    ye;
  n[31] === g.isAnnotationSuspended
    ? (ye = n[32])
    : ((ye = () => g.isAnnotationSuspended === !0),
      (n[31] = g.isAnnotationSuspended),
      (n[32] = ye));
  let be = (0, P.useEffectEvent)(ye),
    xe;
  n[33] !== r ||
  n[34] !== o ||
  n[35] !== c ||
  n[36] !== ve ||
  n[37] !== be ||
  n[38] !== _
    ? ((xe = () => {
        let e = !1,
          t = (t) => {
            if (
              (T(d(t)),
              !e &&
                !be() &&
                (t.type !== `keydown` ||
                  t.repeat ||
                  (ie.current?.contains(document.activeElement) !== !0 &&
                    !_.contains(document.activeElement))))
            )
              return;
            let n = ve(t, e);
            n != null &&
              ((e = n),
              r
                .setAnnotationPresentation({
                  browserTabId: o,
                  conversationId: c,
                  suspended: n,
                })
                .catch(M));
          },
          n = () => {
            (T(!1),
              e &&
                ((e = !1),
                r
                  .setAnnotationPresentation({
                    browserTabId: o,
                    conversationId: c,
                    suspended: !1,
                  })
                  .catch(j)));
          };
        return (
          window.addEventListener(`keydown`, t, !0),
          window.addEventListener(`keyup`, t, !0),
          window.addEventListener(`blur`, n),
          () => {
            (window.removeEventListener(`keydown`, t, !0),
              window.removeEventListener(`keyup`, t, !0),
              window.removeEventListener(`blur`, n),
              n());
          }
        );
      }),
      (n[33] = r),
      (n[34] = o),
      (n[35] = c),
      (n[36] = ve),
      (n[37] = be),
      (n[38] = _),
      (n[39] = xe))
    : (xe = n[39]);
  let Se;
  (n[40] !== r || n[41] !== o || n[42] !== c || n[43] !== _
    ? ((Se = [r, o, c, _]),
      (n[40] = r),
      (n[41] = o),
      (n[42] = c),
      (n[43] = _),
      (n[44] = Se))
    : (Se = n[44]),
    (0, P.useEffect)(xe, Se));
  let Ce;
  n[45] === g.comments
    ? (Ce = n[46])
    : ((Ce = i(g.comments)), (n[45] = g.comments), (n[46] = Ce));
  let we = Ce,
    W = s.pendingCommentAttachmentCount,
    G;
  n[47] !== W || n[48] !== g.comments
    ? ((G = t(g.comments) || W > 0),
      (n[47] = W),
      (n[48] = g.comments),
      (n[49] = G))
    : (G = n[49]);
  let Te = G,
    K;
  n[50] !== m || n[51] !== g.url
    ? ((K = m ? g.url : a(g.url)), (n[50] = m), (n[51] = g.url), (n[52] = K))
    : (K = n[52]);
  let Ee = w || g.isAnnotationAddModifierPressed === !0,
    De = s.isComposerListenerRegistered ? s.canUseComposer : void 0,
    Oe = g.isAnnotationSuspended === !0,
    ke = g.areAnnotationMarkersVisible ?? s.annotationMarkersVisible,
    q;
  n[53] === I
    ? (q = n[54])
    : ((q = () => {
        I({ type: `add-annotations-to-composer` });
      }),
      (n[53] = I),
      (n[54] = q));
  let Ae;
  n[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = () => te(!0)), (n[55] = Ae))
    : (Ae = n[55]);
  let J;
  n[56] !== o ||
  n[57] !== c ||
  n[58] !== O ||
  n[59] !== u ||
  n[60] !== f ||
  n[61] !== p ||
  n[62] !== g.annotationFlow
    ? ((J = () => {
        oe(
          {
            browserTabId: o,
            conversationId: c,
            onError: u,
            requestToolbarSourceAction: f,
            runCommand: p,
          },
          O,
          g.annotationFlow,
        );
      }),
      (n[56] = o),
      (n[57] = c),
      (n[58] = O),
      (n[59] = u),
      (n[60] = f),
      (n[61] = p),
      (n[62] = g.annotationFlow),
      (n[63] = J))
    : (J = n[63]);
  let Y;
  n[64] !== s.isComposerListenerRegistered ||
  n[65] !== O ||
  n[66] !== u ||
  n[67] !== f
    ? ((Y = async () => {
        try {
          if (
            await f({
              type: s.isComposerListenerRegistered
                ? `submit-browser-tweaks`
                : `submit-browser-tweaks-after-focus`,
            })
          )
            return;
        } catch {}
        u(O);
      }),
      (n[64] = s.isComposerListenerRegistered),
      (n[65] = O),
      (n[66] = u),
      (n[67] = f),
      (n[68] = Y))
    : (Y = n[68]);
  let X;
  n[69] !== r ||
  n[70] !== o ||
  n[71] !== s.annotationMarkersVisible ||
  n[72] !== c ||
  n[73] !== O ||
  n[74] !== u ||
  n[75] !== f ||
  n[76] !== g.areAnnotationMarkersVisible
    ? ((X = () => {
        let e = !(g.areAnnotationMarkersVisible ?? s.annotationMarkersVisible);
        Promise.resolve(
          f({ type: `set-annotation-markers-visible`, visible: e }),
        ).then(
          (t) => {
            if (!t) {
              u(O);
              return;
            }
            r.setAnnotationPresentation({
              browserTabId: o,
              conversationId: c,
              markersVisible: e,
            }).catch(() => u(O));
          },
          () => u(O),
        );
      }),
      (n[69] = r),
      (n[70] = o),
      (n[71] = s.annotationMarkersVisible),
      (n[72] = c),
      (n[73] = O),
      (n[74] = u),
      (n[75] = f),
      (n[76] = g.areAnnotationMarkersVisible),
      (n[77] = X))
    : (X = n[77]);
  let Z;
  n[78] !== s.canCaptureScreenshot ||
  n[79] !== s.reduceMotion ||
  n[80] !== I ||
  n[81] !== v ||
  n[82] !== f
    ? ((Z = s.canCaptureScreenshot
        ? (0, F.jsx)(x, {
            captureScreenshotLabel: v.formatMessage(h.captureScreenshot),
            hasBrowserPage: !0,
            isCommentMode: !1,
            prefersReducedMotion: s.reduceMotion,
            onCapture: () => {
              (f({ type: `capture-screenshot-clicked` }).then(void 0, A),
                I({ type: `capture-screenshot` }));
            },
          })
        : null),
      (n[78] = s.canCaptureScreenshot),
      (n[79] = s.reduceMotion),
      (n[80] = I),
      (n[81] = v),
      (n[82] = f),
      (n[83] = Z))
    : (Z = n[83]);
  let Q;
  n[84] !== s.floatingToolbarEnabled ||
  n[85] !== s.reduceMotion ||
  n[86] !== me ||
  n[87] !== ge ||
  n[88] !== fe ||
  n[89] !== U ||
  n[90] !== Te ||
  n[91] !== we ||
  n[92] !== b ||
  n[93] !== W ||
  n[94] !== L ||
  n[95] !== K ||
  n[96] !== Ee ||
  n[97] !== De ||
  n[98] !== Oe ||
  n[99] !== ke ||
  n[100] !== q ||
  n[101] !== J ||
  n[102] !== Y ||
  n[103] !== X ||
  n[104] !== Z
    ? ((Q = (0, F.jsx)(E, {
        toolbarRef: ie,
        floating: s.floatingToolbarEnabled,
        displayUrl: K,
        reducedMotion: s.reduceMotion,
        hasPendingAnnotations: Te,
        hasQueuedTweaks: we,
        isAddModifierPressed: Ee,
        isOriginalViewEnabled: b,
        isSubmitAvailable: De,
        isSuspended: Oe,
        markersVisible: ke,
        onAddToComposer: q,
        onDiscard: Ae,
        onExit: J,
        onOriginalViewBlur: L,
        onOriginalViewKeyDown: me,
        onOriginalViewKeyUp: ge,
        onOriginalViewPointerCancel: U,
        onOriginalViewPointerDown: fe,
        onOriginalViewPointerUp: U,
        onSubmit: Y,
        onToggleMarkers: X,
        pendingAnnotationCount: W,
        screenshotButton: Z,
      })),
      (n[84] = s.floatingToolbarEnabled),
      (n[85] = s.reduceMotion),
      (n[86] = me),
      (n[87] = ge),
      (n[88] = fe),
      (n[89] = U),
      (n[90] = Te),
      (n[91] = we),
      (n[92] = b),
      (n[93] = W),
      (n[94] = L),
      (n[95] = K),
      (n[96] = Ee),
      (n[97] = De),
      (n[98] = Oe),
      (n[99] = ke),
      (n[100] = q),
      (n[101] = J),
      (n[102] = Y),
      (n[103] = X),
      (n[104] = Z),
      (n[105] = Q))
    : (Q = n[105]);
  let $;
  n[106] !== I || n[107] !== l || n[108] !== y
    ? (($ = y
        ? (0, F.jsx)(re, {
            onClose: () => te(!1),
            onCloseAutoFocus: l,
            onConfirm: () => {
              I({ type: `discard-pending-annotations` });
            },
          })
        : null),
      (n[106] = I),
      (n[107] = l),
      (n[108] = y),
      (n[109] = $))
    : ($ = n[109]);
  let je;
  return (
    n[110] !== Q || n[111] !== $
      ? ((je = (0, F.jsxs)(F.Fragment, { children: [Q, $] })),
        (n[110] = Q),
        (n[111] = $),
        (n[112] = je))
      : (je = n[112]),
    je
  );
}
function A() {}
function j() {}
function M() {}
function ae(e) {
  return e === ` ` || e === `Enter`;
}
function N() {}
async function oe(
  {
    browserTabId: e,
    conversationId: t,
    onError: r,
    requestToolbarSourceAction: i,
    runCommand: a,
  },
  o,
  s,
) {
  try {
    if (
      !(await i({ type: `dismiss-active-annotation-editor` })) ||
      (await a({
        browserTabId: e,
        conversationId: t,
        command: n(s).persistent
          ? { type: `add-annotations-to-composer` }
          : { type: `set-interaction-mode`, interactionMode: `browse` },
      })) === `accepted`
    )
      return;
  } catch {}
  r(o);
}
var se, P, F;
function I() {
  return (I = e(() => {
    ((se = _()),
      u(),
      y(),
      (P = p()),
      s(),
      l(),
      c(),
      f(),
      b(),
      D(),
      S(),
      v(),
      T(),
      C(),
      w(),
      (F = m()));
  }))();
}
I();
export {
  O as DetachedBrowserAnnotationButton,
  k as DetachedBrowserTweaksToolbar,
};
//# sourceMappingURL=annotation-controls-8c6617341d5e.js.map
