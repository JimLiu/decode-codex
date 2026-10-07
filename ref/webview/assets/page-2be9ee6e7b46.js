const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./annotation-controls-8c6617341d5e.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./tweaks-toolbar-view-2b7c2a6f0640.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./PopcornManualEditHeaderControls-1f0616bc3159.js",
      "./annotation-mode-icon-775f8ddb5895.js",
      "./annotation-mode-icon-443b825e9772.css",
      "./tweaks-toolbar-view-7a326c80caff.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $7t as t,
  $Pt as n,
  $l as r,
  $un as i,
  Ab as a,
  Cb as o,
  Cv as s,
  Eb as c,
  Fin as l,
  G8t as u,
  H8t as d,
  Hcn as f,
  Hrn as p,
  IS as m,
  LRt as h,
  LS as g,
  MKt as _,
  Mg as v,
  Nb as y,
  O5t as b,
  Ob as x,
  Oin as S,
  PRt as C,
  Pb as w,
  Pg as T,
  QPt as E,
  QT as D,
  Qcn as O,
  Qun as k,
  RS as A,
  Rin as ee,
  Sb as j,
  Sv as M,
  TE as N,
  Tb as P,
  UPt as F,
  Ucn as I,
  Uw as L,
  V0t as R,
  VPt as z,
  Vin as B,
  Vrn as V,
  Vw as te,
  WPt as H,
  X4 as ne,
  XT as re,
  ZT as ie,
  Zcn as U,
  _Yt as ae,
  _b as W,
  adn as G,
  cfn as K,
  cv as oe,
  dJt as se,
  dYt as ce,
  e9t as le,
  eFt as q,
  eln as J,
  eu as Y,
  fb as ue,
  gYt as X,
  hYt as de,
  idn as fe,
  iu as pe,
  iv as me,
  jin as he,
  kb as ge,
  nu as _e,
  odn as ve,
  ov as ye,
  p8t as be,
  pJt as xe,
  pb as Se,
  qKt as Ce,
  rdn as we,
  rv as Te,
  sdn as Ee,
  sfn as De,
  sv as Oe,
  t4t as ke,
  tHt as Ae,
  tdn as je,
  tu as Me,
  uJt as Ne,
  uYt as Pe,
  vYt as Fe,
  vtt as Ie,
  vv as Le,
  wE as Re,
  xb as ze,
  yv as Be,
  zS as Ve,
} from "./app-shared-122c56612a72.js";
import {
  a as He,
  n as Ue,
  r as We,
  t as Ge,
} from "./cursor-chat-11169de4ee05.js";
import {
  a as Ke,
  i as qe,
  n as Je,
  r as Ye,
  t as Xe,
} from "./navigation-toolbar-presentation-8fd9de1fa863.js";
import {
  A as Ze,
  C as Qe,
  D as $e,
  E as et,
  M as tt,
  N as nt,
  O as rt,
  S as it,
  T as at,
  _ as ot,
  a as st,
  b as ct,
  d as lt,
  f as ut,
  g as dt,
  h as ft,
  i as pt,
  j as mt,
  k as ht,
  l as gt,
  m as _t,
  n as vt,
  o as yt,
  p as bt,
  r as xt,
  s as St,
  t as Ct,
  u as wt,
  w as Tt,
  x as Et,
} from "./options-menu-view-69bdb98dca96.js";
import { n as Dt, t as Ot } from "./input-dd50a2a27b9f.js";
import {
  i as kt,
  n as At,
  r as jt,
  t as Mt,
} from "./browser-clear-browsing-data-dialog-view-68a74574ab05.js";
import { n as Nt, t as Pt } from "./profile-94a95f6ab525.js";
function Ft(e) {
  let t = (0, Rt.c)(18),
    { browserTabId: n, conversationId: i, runCommand: a, focusPage: o } = e,
    s;
  t[0] !== n || t[1] !== i
    ? ((s = { browserTabId: n, conversationId: i }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = s))
    : (s = t[2]);
  let c = s,
    [l, u] = (0, zt.useState)(!1),
    d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { query: ``, matches: 0, activeMatchOrdinal: 0 }), (t[3] = d))
    : (d = t[3]);
  let [f, p] = (0, zt.useState)(d),
    m;
  t[4] === c ? (m = t[5]) : ((m = () => c), (t[4] = c), (t[5] = m));
  let h;
  t[6] === c
    ? (h = t[7])
    : ((h = (e) => {
        pe(c, e) && (u(!0), window.requestAnimationFrame(It));
      }),
      (t[6] = c),
      (t[7] = h));
  let g;
  t[8] !== o || t[9] !== l || t[10] !== f || t[11] !== c
    ? ((g = (e) =>
        (0, Bt.jsxs)(Bt.Fragment, {
          children: [
            (0, Bt.jsx)(Lt, { controller: e, target: c, isFindOpen: l }),
            l
              ? (0, Bt.jsx)(`div`, {
                  className: `pointer-events-none absolute inset-x-4 top-2 z-[55] flex justify-end select-none`,
                  children: (0, Bt.jsx)(r, {
                    controller: e,
                    inputId: `browser-page-find-input`,
                    target: c,
                    state: f,
                    onQueryChange: (e) =>
                      p({ query: e, matches: 0, activeMatchOrdinal: 0 }),
                    onClose: () => {
                      (u(!1),
                        p({ query: ``, matches: 0, activeMatchOrdinal: 0 }));
                    },
                    focusPage: o,
                  }),
                })
              : null,
          ],
        })),
      (t[8] = o),
      (t[9] = l),
      (t[10] = f),
      (t[11] = c),
      (t[12] = g))
    : (g = t[12]);
  let _;
  return (
    t[13] !== a || t[14] !== m || t[15] !== h || t[16] !== g
      ? ((_ = (0, Bt.jsx)(Me, {
          getTarget: m,
          runCommand: a,
          onFindOpen: h,
          onFindStateChange: p,
          children: g,
        })),
        (t[13] = a),
        (t[14] = m),
        (t[15] = h),
        (t[16] = g),
        (t[17] = _))
      : (_ = t[17]),
    _
  );
}
function It() {
  let e = document.getElementById(`browser-page-find-input`);
  e instanceof HTMLInputElement && (e.focus(), e.select());
}
function Lt(e) {
  let t = (0, Rt.c)(11),
    { controller: n, target: r, isFindOpen: i } = e,
    a;
  (t[0] !== n || t[1] !== r
    ? ((a = () => void n.runCommand({ ...r, command: { type: `open-find` } })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]),
    we(`find-in-thread`, a));
  let o;
  (t[3] !== n || t[4] !== i || t[5] !== r
    ? ((o = () => {
        i && n.runCommand({ ...r, command: { type: `find-next` } });
      }),
      (t[3] = n),
      (t[4] = i),
      (t[5] = r),
      (t[6] = o))
    : (o = t[6]),
    we(`find-next-in-thread`, o));
  let s;
  return (
    t[7] !== n || t[8] !== i || t[9] !== r
      ? ((s = () => {
          i && n.runCommand({ ...r, command: { type: `find-previous` } });
        }),
        (t[7] = n),
        (t[8] = i),
        (t[9] = r),
        (t[10] = s))
      : (s = t[10]),
    we(`find-previous-in-thread`, s),
    null
  );
}
var Rt, zt, Bt;
function Vt() {
  return (Vt = e(() => {
    ((Rt = De()), (zt = K()), _e(), Y(), je(), (Bt = J()));
  }))();
}
function Ht(e) {
  let t = (0, Ut.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ onToolbarAction: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = (e) => {
        e === Ae.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_DEVICE_TOOLBAR_ROTATED
          ? n({ type: `device-toolbar-action`, action: `rotated` })
          : e ===
              Ae.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_DEVICE_TOOLBAR_DIMENSIONS_DRAG_CHANGED
            ? n({
                type: `device-toolbar-action`,
                action: `dimensions-drag-changed`,
              })
            : e ===
                Ae.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_DEVICE_TOOLBAR_DIMENSIONS_INPUT_CHANGED &&
              n({
                type: `device-toolbar-action`,
                action: `dimensions-input-changed`,
              });
      }),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, Wt.jsx)(at, { ...r, onToolbarAction: i })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
var Ut, Wt;
function Gt() {
  return (Gt = e(() => {
    ((Ut = De()), _(), et(), (Wt = J()));
  }))();
}
function Kt({
  addressInputRef: e,
  addressContainerRef: t,
  addressContentsRef: n,
  browserToolbarRef: r,
  autocompleteService: i,
  browserTabId: a,
  cloneHistory: o,
  conversationId: s,
  externalOpen: c,
  focusPage: l,
  hostId: u,
  openAIGoLinksEnabled: d,
  openSiteInfo: h,
  panelTarget: _,
  recordAddressCommit: v,
  recordAutocompleteSuggestionsShown: y,
  runCommand: x,
  showFullUrl: S,
  siteTools: C,
  snapshot: w,
  floating: T = !1,
  annotationButton: E,
  trailing: D,
  zeroStateAutocompleteEnabled: O,
}) {
  let k = ee(),
    A = (0, Z.useRef)(null),
    j = (0, Z.useRef)(!1),
    N = (0, Z.useRef)(!1),
    P = (0, Z.useRef)(null),
    F = (0, Z.useRef)(!1),
    [I] = (0, Z.useState)(() => p(0)),
    R = (0, Z.useRef)({
      commit: () => {},
      stop: () => {},
      recordSuggestionsShown: y,
    }),
    [z] = (0, Z.useState)(() => {
      let e = new M(i, {
        isCapable: () => i != null,
        getIntl: () => k,
        getRequestContext: () => ({ browserTabId: a, conversationId: b(s) }),
        onSelect: (t, n, r) => (
          n !== `suggestion_click` && e.accept(t)
            ? R.current.stop()
            : R.current.commit(t.destinationURL, t, n, r),
          !0
        ),
        submit: (e, t) => (R.current.commit(e, null, `typed_enter`, t), !0),
        onRendered: (t) => {
          e.recordRenderedSuggestions(t, (e) =>
            R.current.recordSuggestionsShown({ ...e, panelTarget: _ }),
          );
        },
      });
      return e;
    }),
    B = (0, Z.useRef)(0),
    [V, te] = (0, Z.useState)(!1),
    [H, ne] = (0, Z.useState)(!1),
    [re, ie] = (0, Z.useState)(null),
    U = w.url,
    ae = S || V || w.securityState === `certificate-error` ? U : g(U),
    W = re?.browserUrl === w.url ? re.value : ae,
    G =
      !V &&
      w.securityState === `certificate-error` &&
      U.toLowerCase().startsWith(`https://`)
        ? U.slice(0, 5)
        : null,
    K = k.formatMessage({
      id: `thread.browser.back`,
      defaultMessage: `Back`,
      description: `Button label for moving to the previous page in the inline browser's navigation history`,
    }),
    oe = k.formatMessage({
      id: `thread.browser.next`,
      defaultMessage: `Next`,
      description: `Button label for moving forward to the next page in the inline browser's navigation history; paired with the Back button`,
    }),
    se = k.formatMessage({
      id: `thread.browser.reload`,
      defaultMessage: `Reload page`,
      description: `Tooltip text for reloading the browser page`,
    }),
    ce = k.formatMessage({
      id: `thread.browser.addressPlaceholder`,
      defaultMessage: `Search or enter a URL`,
      description: `Placeholder text for the browser address bar`,
    }),
    le = (e) => {
      (x({ browserTabId: a, conversationId: s, command: e }).then(
        void 0,
        () => {},
      ),
        ne(!1));
    },
    q = (e, t) => {
      if (L(e)) {
        o(t, e.shiftKey).then(void 0, () => {});
        return;
      }
      le({ type: t === `back` ? `go-back` : `go-forward` });
    },
    J = () => {
      (B.current++,
        (N.current = !0),
        (j.current = !1),
        (F.current = !1),
        ie(null),
        te(!1),
        e.current?.blur());
    },
    Y = (t) => {
      ((N.current = !1),
        V ||
          ((j.current = !1),
          (0, qt.flushSync)(() => {
            (ie({ browserUrl: U, value: U }), te(!0));
          })),
        t && (F.current = !0),
        e.current?.focus(),
        t && e.current?.select());
    },
    ue = async (t, n, r, i) => {
      let o = ++B.current,
        c = { openAIGoLinksEnabled: d },
        f = m(t, c);
      if (f.length === 0) {
        (J(), l());
        return;
      }
      let p = `manual`;
      n == null ? Ve(t, c) && (p = `search`) : (p = `typeahead`);
      let h = z.getRenderedMatches(i);
      (n != null && z.recordNavigation(n),
        v({
          acceptanceMethod: r,
          committedLength: n?.fillIntoEdit.length ?? t.length,
          editingSessionId: z.getEditingSessionId() ?? crypto.randomUUID(),
          inputLength: W.length,
          panelTarget: _,
          source: p,
          suggestionCount: h.length,
          suggestionIndex:
            n == null
              ? void 0
              : h.findIndex(
                  (e) =>
                    e.destinationURL === n.destinationURL &&
                    e.fillIntoEdit === n.fillIntoEdit,
                ),
        }),
        z.stop(`interaction`, !0));
      let g = await x({
        browserTabId: a,
        conversationId: s,
        command:
          ke(f) === ke(m(w.url, c))
            ? { type: `reload` }
            : {
                type: `navigate`,
                url: f,
                hostId: u,
                source: p,
                initiator: `address_bar`,
              },
      }).then(
        (e) => e,
        () => `page-unavailable`,
      );
      if (B.current === o) {
        if (g !== `accepted`) {
          let t = e.current;
          t != null &&
            (t.setCustomValidity(
              k.formatMessage({
                id: `thread.browser.detachedNavigationFailed`,
                defaultMessage: `Couldn’t open this address`,
                description: `Error shown when navigation from a detached browser window fails or the page has moved to another window.`,
              }),
            ),
            t.reportValidity());
          return;
        }
        (J(), l());
      }
    };
  (0, Z.useLayoutEffect)(() => {
    (z.setIntl(k),
      (R.current = {
        commit: (e, t, n, r) => {
          ue(e, t, n, r);
        },
        stop: J,
        recordSuggestionsShown: y,
      }));
  });
  let X = (0, Z.useEffectEvent)(J);
  return (
    (0, Z.useEffect)(() => {
      let e = () => ne(!1),
        t = (e) => {
          let t = e.target;
          !(t instanceof Node) ||
            A.current?.contains(t) ||
            (t instanceof Element &&
              (t.closest(`[data-browser-sidebar-skip-address-commit]`) !=
                null ||
                t.closest(`[data-browser-sidebar-open-external]`) != null ||
                t.closest(`[role='listbox']`)?.id ===
                  `address-suggestions-${a}`)) ||
            X();
        },
        n = (t) => {
          let n = fe(t);
          n?.type === `browser-sidebar-web-contents-pointer-down` &&
            n.conversationId === s &&
            n.browserTabId === a &&
            (e(), V && X());
        };
      return (
        window.addEventListener(`message`, n),
        H &&
          (window.addEventListener(`pointerdown`, e, !0),
          window.addEventListener(`focus`, e)),
        V && window.addEventListener(`pointerdown`, t, !0),
        () => {
          (window.removeEventListener(`message`, n),
            window.removeEventListener(`pointerdown`, e, !0),
            window.removeEventListener(`pointerdown`, t, !0),
            window.removeEventListener(`focus`, e));
        }
      );
    }, [a, s, V, H]),
    (0, Jt.jsx)(`div`, {
      className: `relative h-full min-w-0`,
      children: (0, Jt.jsx)(Je, {
        floating: T,
        toolbarRef: r,
        backLabel: K,
        canGoBack: w.canGoBack,
        canGoForward: w.canGoForward,
        forwardLabel: oe,
        isLoading: w.isLoading,
        onBack: (e) => q(e, `back`),
        onForward: (e) => q(e, `forward`),
        onReload: () => le({ type: `reload` }),
        onToolbarPointerDown: (e) => {
          let t = e.target;
          !(t instanceof Node) ||
            A.current?.contains(t) ||
            (t instanceof Element &&
              t.closest(`[data-browser-sidebar-skip-address-commit='true']`) !=
                null) ||
            (V && J(), ne(!1));
        },
        reloadDisabled: !1,
        reloadLabel: se,
        annotationButton: E,
        trailing: D,
        address: (0, Jt.jsx)(Xe, {
          floating: T,
          addressBarRef: A,
          addressContainerRef: t,
          addressContentsRef: n,
          browserTabId: a,
          certificateErrorAddressParts:
            G == null ? null : { scheme: G, rest: U.slice(G.length) },
          conversationId: s,
          currentUrl: U,
          externalOpen: c?.(W, V),
          hasAddress: W.trim().length > 0,
          isAddressEditing: V,
          isSiteInfoOpen: H,
          onAddressClick: () => Y(!V),
          onAddressContextMenu: () => Y(!1),
          onSiteInfoOpenChange: ne,
          openSiteInfo: h,
          securityState: w.securityState,
          shouldAnimateAddressExpansion: !1,
          siteTools:
            V || C == null
              ? null
              : (0, Jt.jsxs)(`div`, {
                  className: `peer pointer-events-none absolute inset-0 z-10 flex min-w-0 items-center justify-center`,
                  children: [
                    (0, Jt.jsx)(`div`, {
                      className: `pointer-events-auto shrink-0`,
                      role: `presentation`,
                      onClick: (e) => e.stopPropagation(),
                      children: C,
                    }),
                    (0, Jt.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `invisible min-w-0 truncate text-sm leading-[18px]`,
                      children: W,
                    }),
                    (0, Jt.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `w-7 shrink-0`,
                    }),
                  ],
                }),
          input: (0, Jt.jsx)(Ot, {
            addressBarRef: A,
            addressInputRef: e,
            addressValue: W,
            bottomPanelAnimation: I,
            currentAddress: U,
            id: a,
            allowEmptySuggestions:
              O && (U.length === 0 || U.startsWith(`about:blank`)),
            className: f(
              T && `placeholder:text-center placeholder-shown:px-2`,
              `peer-has-[button]:px-7`,
              !V &&
                U.length > 0 &&
                `[-webkit-mask-image:linear-gradient(to_right,black_calc(100%_-_16px),transparent)] [mask-image:linear-gradient(to_right,black_calc(100%_-_16px),transparent)]`,
              G != null && `text-transparent caret-transparent`,
            ),
            hasEditedAddressRef: j,
            isAddressEditing: V,
            isStoppingAddressEditingRef: N,
            isVisible: !0,
            sources: [z],
            onAddressValueChange: (e) => {
              e !== W && (B.current++, ie({ browserUrl: w.url, value: e }));
            },
            onCancelAddressEditing: () => {
              (B.current++, J());
            },
            onCommitAddress: (e, t) => {
              ue(e, null, `typed_enter`, t);
            },
            onEnsureAddressEditing: () => {
              V || Y(!0);
            },
            onFinishAddressEditing: () => {
              (B.current++, te(!1));
            },
            onFind: () => le({ type: `open-find` }),
            onStartAddressEditing: () => Y(!0),
            onStopAddressEditing: () => {
              (J(), l());
            },
            panelTarget: _,
            placeholder: ce,
            rightPanelLayoutTick: I,
            showAddressSuggestionsRef: P,
            shouldKeepAddressSelectedRef: F,
            submittedAddressStillPending: !1,
          }),
        }),
      }),
    })
  );
}
var Z, qt, Jt;
function Yt() {
  return (Yt = e(() => {
    (I(),
      V(),
      Fe(),
      (Z = K()),
      (qt = O()),
      S(),
      Dt(),
      A(),
      G(),
      te(),
      s(),
      Ye(),
      (Jt = J()));
  }))();
}
function Xt(e) {
  let t = (0, Zt.c)(21),
    {
      floating: n,
      children: r,
      siteActions: i,
      toolbarService: a,
      onError: o,
      snapshot: s,
    } = e,
    c = n !== void 0 && n,
    l = ee(),
    u = i?.siteUrl === s.url ? i : null,
    d;
  t[0] === l
    ? (d = t[1])
    : ((d = l.formatMessage({
        id: `thread.browser.sites.actionUnavailable`,
        defaultMessage: `Unable to open Site controls`,
        description: `Error shown when Site settings or sharing cannot open from a detached Browser window`,
      })),
      (t[0] = l),
      (t[1] = d));
  let f = d,
    p;
  t[2] !== f || t[3] !== o || t[4] !== s.url || t[5] !== a
    ? ((p = (e) => {
        let t = () => {
          o(f);
        };
        a.requestBrowserToolbarAction({ type: e, siteUrl: s.url }).then((e) => {
          e || t();
        }, t);
      }),
      (t[2] = f),
      (t[3] = o),
      (t[4] = s.url),
      (t[5] = a),
      (t[6] = p))
    : (p = t[6]);
  let m = p,
    h;
  t[7] !== c || t[8] !== m || t[9] !== u?.canManage
    ? ((h = u?.canManage
        ? (0, Qt.jsx)(it, {
            floating: c,
            onClick: () => m(`open-appgen-site-settings`),
          })
        : null),
      (t[7] = c),
      (t[8] = m),
      (t[9] = u?.canManage),
      (t[10] = h))
    : (h = t[10]);
  let g;
  t[11] !== r || t[12] !== h
    ? ((g = r(h)), (t[11] = r), (t[12] = h), (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] !== c || t[15] !== m || t[16] !== u
    ? ((_ =
        u == null
          ? null
          : (0, Qt.jsx)(ct, {
              floating: c,
              children: (0, Qt.jsx)(Qe, {
                floating: c,
                isOwnerOnly: u.isOwnerOnly,
                onClick: () => m(`open-appgen-site-share`),
              }),
            })),
      (t[14] = c),
      (t[15] = m),
      (t[16] = u),
      (t[17] = _))
    : (_ = t[17]);
  let v;
  return (
    t[18] !== g || t[19] !== _
      ? ((v = (0, Qt.jsxs)(Qt.Fragment, { children: [g, _] })),
        (t[18] = g),
        (t[19] = _),
        (t[20] = v))
      : (v = t[20]),
    v
  );
}
var Zt, Qt;
function $t() {
  return ($t = e(() => {
    ((Zt = De()), S(), Tt(), Et(), (Qt = J()));
  }))();
}
function en(e) {
  let t = (0, rn.c)(57),
    {
      browserHost: n,
      browserTabId: r,
      conversationId: i,
      toolbarService: a,
      isBrowserUseActive: o,
      onError: s,
      onUpdateFailed: c,
      snapshot: l,
      toolbarCapabilities: u,
    } = e,
    d = ee(),
    [f, p] = (0, an.useState)(!1),
    m,
    h;
  (t[0] !== r || t[1] !== i
    ? ((m = () => {
        let e = (e) => {
          let t = fe(e);
          t?.type === `browser-sidebar-web-contents-pointer-down` &&
            t.browserTabId === r &&
            t.conversationId === i &&
            p(!1);
        };
        return (
          window.addEventListener(`message`, e),
          () => window.removeEventListener(`message`, e)
        );
      }),
      (h = [r, i]),
      (t[0] = r),
      (t[1] = i),
      (t[2] = m),
      (t[3] = h))
    : ((m = t[2]), (h = t[3])),
    (0, an.useEffect)(m, h));
  let g;
  t[4] !== r || t[5] !== f || t[6] !== l.url || t[7] !== l.webMcpToolsRevision
    ? ((g = [
        `detached-browser-site-tools-context`,
        r,
        l.url,
        l.webMcpToolsRevision,
        f,
      ]),
      (t[4] = r),
      (t[5] = f),
      (t[6] = l.url),
      (t[7] = l.webMcpToolsRevision),
      (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] !== l.url || t[10] !== a
    ? ((_ = () => a.getBrowserSiteToolsContext(l.url)),
      (t[9] = l.url),
      (t[10] = a),
      (t[11] = _))
    : (_ = t[11]);
  let y;
  t[12] !== f || t[13] !== g || t[14] !== _
    ? ((y = { queryKey: g, queryFn: _, enabled: f, staleTime: 0 }),
      (t[12] = f),
      (t[13] = g),
      (t[14] = _),
      (t[15] = y))
    : (y = t[15]);
  let { data: b } = ce(y),
    x;
  t[16] !== d || t[17] !== s || t[18] !== a
    ? ((x = (e, t) => {
        e.preventDefault();
        let n = () =>
          s(
            d.formatMessage({
              id: `thread.browser.siteTools.openHelpFailed`,
              defaultMessage: `Unable to open site tools help`,
              description: `Error toast shown when the detached browser cannot open the site tools help page`,
            }),
          );
        a.requestBrowserToolbarAction({
          type: `open-site-tools-help`,
          url: t,
          click: {
            altKey: e.altKey,
            button: e.button,
            ctrlKey: e.ctrlKey,
            metaKey: e.metaKey,
            shiftKey: e.shiftKey,
          },
        }).then((e) => {
          e || n();
        }, n);
      }),
      (t[16] = d),
      (t[17] = s),
      (t[18] = a),
      (t[19] = x))
    : (x = t[19]);
  let S;
  t[20] !== d || t[21] !== s || t[22] !== b?.canOpenSources || t[23] !== a
    ? ((S = b?.canOpenSources
        ? () => {
            let e = () =>
              s(
                d.formatMessage({
                  id: `thread.browser.siteTools.openSourcesFailed`,
                  defaultMessage: `Unable to open sources`,
                  description: `Error toast shown when the detached browser cannot open the conversation sources panel from site tools`,
                }),
              );
            a.requestBrowserToolbarAction({
              type: `open-site-tools-sources`,
            }).then((t) => {
              t || e();
            }, e);
          }
        : void 0),
      (t[20] = d),
      (t[21] = s),
      (t[22] = b?.canOpenSources),
      (t[23] = a),
      (t[24] = S))
    : (S = t[24]);
  let C;
  t[25] === a
    ? (C = t[26])
    : ((C = (e) => {
        let t;
        bb43: switch (e) {
          case v.CODEX_BROWSER_INTERACTIONS_SITE_TOOLS_ACTION_MENU_OPENED:
            t = `menu-opened`;
            break bb43;
          case v.CODEX_BROWSER_INTERACTIONS_SITE_TOOLS_ACTION_LEARN_MORE_CLICKED:
            t = `learn-more-clicked`;
            break bb43;
          case v.CODEX_BROWSER_INTERACTIONS_SITE_TOOLS_ACTION_HISTORY_OPENED:
            t = `history-opened`;
            break bb43;
          case v.CODEX_BROWSER_INTERACTIONS_SITE_TOOLS_ACTION_UNSPECIFIED:
          case v.UNRECOGNIZED:
            return;
        }
        a.requestBrowserToolbarAction({
          type: `record-site-tools-action`,
          action: t,
        }).catch(nn);
      }),
      (t[25] = a),
      (t[26] = C));
  let w;
  t[27] !== n ||
  t[28] !== r ||
  t[29] !== i ||
  t[30] !== c ||
  t[31] !== l.committedUrl ||
  t[32] !== l.url ||
  t[33] !== a
    ? ((w = (e) => {
        n.setSiteAnnotationFeaturesEnabled({
          browserTabId: r,
          conversationId: i,
          siteUrl: l.committedUrl ?? l.url,
          enabled: e,
        }).then((t) => {
          t
            ? a
                .requestBrowserToolbarAction({
                  type: `record-annotation-features-toggled`,
                  enabled: e,
                })
                .catch(tn)
            : c();
        }, c);
      }),
      (t[27] = n),
      (t[28] = r),
      (t[29] = i),
      (t[30] = c),
      (t[31] = l.committedUrl),
      (t[32] = l.url),
      (t[33] = a),
      (t[34] = w))
    : (w = t[34]);
  let T = b?.recentToolCallCount ?? 0,
    E = l.siteAnnotationFeaturesEnabled !== !1,
    D = b?.sourcesConversationId,
    O;
  return (
    t[35] !== n.getWebMcpInspectorData ||
    t[36] !== n.setSiteAnnotationFeaturePreview ||
    t[37] !== r ||
    t[38] !== i ||
    t[39] !== o ||
    t[40] !== f ||
    t[41] !== l.lastWebMcpToolCall ||
    t[42] !== l.siteAnnotationFeatures ||
    t[43] !== l.siteToolsAvailability ||
    t[44] !== l.url ||
    t[45] !== l.webMcpToolsRevision ||
    t[46] !== T ||
    t[47] !== E ||
    t[48] !== D ||
    t[49] !== x ||
    t[50] !== S ||
    t[51] !== C ||
    t[52] !== w ||
    t[53] !== u.canUseWebMcp ||
    t[54] !== u.reduceMotion ||
    t[55] !== u.siteToolsHelpUrl
      ? ((O = (0, on.jsx)(dt, {
          browserTabId: r,
          canUseWebMcp: u.canUseWebMcp,
          conversationId: i,
          currentUrl: l.url,
          getWebMcpInspectorData: n.getWebMcpInspectorData,
          isBrowserPanelVisible: !0,
          isBrowserUseActive: o,
          lastToolCall: l.lastWebMcpToolCall,
          onOpenChange: p,
          onOpenHelp: x,
          onOpenSources: S,
          onRecordAction: C,
          onSiteAnnotationFeaturesEnabledChange: w,
          open: f,
          recentToolCallCount: T,
          setSiteAnnotationFeaturePreview: n.setSiteAnnotationFeaturePreview,
          shouldReduceMotion: u.reduceMotion,
          siteAnnotationFeatures: l.siteAnnotationFeatures,
          siteAnnotationFeaturesEnabled: E,
          siteToolsAvailability: l.siteToolsAvailability,
          siteToolsHelpUrl: u.siteToolsHelpUrl,
          sourcesConversationId: D,
          toolsRevision: l.webMcpToolsRevision,
        })),
        (t[35] = n.getWebMcpInspectorData),
        (t[36] = n.setSiteAnnotationFeaturePreview),
        (t[37] = r),
        (t[38] = i),
        (t[39] = o),
        (t[40] = f),
        (t[41] = l.lastWebMcpToolCall),
        (t[42] = l.siteAnnotationFeatures),
        (t[43] = l.siteToolsAvailability),
        (t[44] = l.url),
        (t[45] = l.webMcpToolsRevision),
        (t[46] = T),
        (t[47] = E),
        (t[48] = D),
        (t[49] = x),
        (t[50] = S),
        (t[51] = C),
        (t[52] = w),
        (t[53] = u.canUseWebMcp),
        (t[54] = u.reduceMotion),
        (t[55] = u.siteToolsHelpUrl),
        (t[56] = O))
      : (O = t[56]),
    O
  );
}
function tn() {}
function nn() {}
var rn, an, on;
function sn() {
  return (sn = e(() => {
    ((rn = De()), T(), Pe(), (an = K()), S(), G(), ot(), (on = J()));
  }))();
}
function cn(e) {
  let t = (0, pn.c)(15),
    {
      browserHost: n,
      browserTabId: r,
      browserToolbarCapabilities: i,
      conversationId: a,
      layout: o,
      onCloseAutoFocus: s,
      onOpenChange: c,
      open: l,
      overflowAnchorRef: u,
      requestToolbarSourceAction: d,
    } = e;
  if (!i.extensionsEnabled) return null;
  let f;
  t[0] !== r || t[1] !== a
    ? ((f = JSON.stringify([a, r])), (t[0] = r), (t[1] = a), (t[2] = f))
    : (f = t[2]);
  let p;
  return (
    t[3] !== n ||
    t[4] !== r ||
    t[5] !== i ||
    t[6] !== a ||
    t[7] !== o ||
    t[8] !== s ||
    t[9] !== c ||
    t[10] !== l ||
    t[11] !== u ||
    t[12] !== d ||
    t[13] !== f
      ? ((p = (0, hn.jsx)(
          ln,
          {
            browserHost: n,
            browserTabId: r,
            browserToolbarCapabilities: i,
            conversationId: a,
            layout: o,
            onCloseAutoFocus: s,
            onOpenChange: c,
            open: l,
            overflowAnchorRef: u,
            requestToolbarSourceAction: d,
          },
          f,
        )),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l),
        (t[11] = u),
        (t[12] = d),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function ln(e) {
  let t = (0, pn.c)(71),
    {
      browserHost: n,
      browserTabId: r,
      browserToolbarCapabilities: i,
      conversationId: a,
      layout: o,
      onCloseAutoFocus: s,
      onOpenChange: c,
      open: l,
      overflowAnchorRef: u,
      requestToolbarSourceAction: d,
    } = e,
    f = ee(),
    p = ae(),
    m;
  t[0] !== r || t[1] !== a
    ? ((m = { browserTabId: r, conversationId: a }),
      (t[0] = r),
      (t[1] = a),
      (t[2] = m))
    : (m = t[2]);
  let h = m,
    g;
  t[3] !== n || t[4] !== r || t[5] !== a || t[6] !== h || t[7] !== p
    ? ((g = () =>
        new St(n, h, p, (e) => {
          let t = (t) => {
            let n = fe(t);
            n?.type === `browser-sidebar-webview-attached` &&
              n.browserTabId === r &&
              n.conversationId === a &&
              e();
          };
          return (
            window.addEventListener(`message`, t),
            () => window.removeEventListener(`message`, t)
          );
        })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = a),
      (t[6] = h),
      (t[7] = p),
      (t[8] = g))
    : (g = t[8]);
  let [_] = (0, mn.useState)(g),
    { popupActionId: v, ready: b } = (0, mn.useSyncExternalStore)(
      _.subscribe,
      _.getSnapshot,
      _.getSnapshot,
    ),
    x = (0, mn.useSyncExternalStore)(
      _.subscribeToProfile,
      Pt.getSnapshot,
      Pt.getSnapshot,
    ),
    S;
  t[9] !== n || t[10] !== h || t[11] !== b
    ? ((S = gt(n, h, b)), (t[9] = n), (t[10] = h), (t[11] = b), (t[12] = S))
    : (S = t[12]);
  let { data: C, isError: w, refetch: T } = ce(S),
    E;
  t[13] === d
    ? (E = t[14])
    : ((E = (e, t) => {
        (q.custom(
          (t) =>
            (0, hn.jsx)(y, {
              level: `danger`,
              onClose: () => q.dismiss(t),
              title: e,
            }),
          { toasterId: `detached-browser`, duration: 5e3 },
        ),
          Promise.resolve()
            .then(() => d({ type: `record-error-toast`, toastId: t }))
            .catch(un));
      }),
      (t[13] = d),
      (t[14] = E));
  let D = E,
    O;
  t[15] !== n || t[16] !== f || t[17] !== D || t[18] !== p
    ? ((O = { service: n, queryClient: p, intl: f, notifyError: D }),
      (t[15] = n),
      (t[16] = f),
      (t[17] = D),
      (t[18] = p),
      (t[19] = O))
    : (O = t[19]);
  let k = O,
    A;
  t[20] !== D || t[21] !== d
    ? ((A = (e, t, n) => {
        d(e).then(
          (e) => {
            e || D(t, n);
          },
          () => D(t, n),
        );
      }),
      (t[20] = D),
      (t[21] = d),
      (t[22] = A))
    : (A = t[22]);
  let j = A,
    M;
  t[23] !== k || t[24] !== h
    ? ((M = (e, t, n, r) =>
        ut(
          k,
          { ...h, actionId: e.id, anchorBounds: t, source: n, sourceType: r },
          e.name,
        )),
      (t[23] = k),
      (t[24] = h),
      (t[25] = M))
    : (M = t[25]);
  let N;
  t[26] !== f || t[27] !== j
    ? ((N = () =>
        j(
          { type: `open-settings`, destination: `extensions` },
          f.formatMessage({
            id: `thread.browser.extensions.manageError`,
            defaultMessage: `Unable to open extension settings`,
            description: `Error shown when extension settings cannot open from a detached Browser window`,
          }),
          `thread.browser.extensions.manageError`,
        )),
      (t[26] = f),
      (t[27] = j),
      (t[28] = N))
    : (N = t[28]);
  let P;
  t[29] === D
    ? (P = t[30])
    : ((P = (e) => D(e, `thread.browser.extensions.menuError`)),
      (t[29] = D),
      (t[30] = P));
  let F;
  t[31] !== k || t[32] !== h
    ? ((F = (e, t) => lt(k, { ...h, actionId: e.id, pinned: t }, e.name)),
      (t[31] = k),
      (t[32] = h),
      (t[33] = F))
    : (F = t[33]);
  let I;
  t[34] === T
    ? (I = t[35])
    : ((I = () => {
        T();
      }),
      (t[34] = T),
      (t[35] = I));
  let L;
  t[36] !== k || t[37] !== h
    ? ((L = (e, t) => bt(k, { ...h, actionId: e.id, anchorBounds: t }, e.name)),
      (t[36] = k),
      (t[37] = h),
      (t[38] = L))
    : (L = t[38]);
  let R;
  t[39] !== f || t[40] !== j
    ? ((R = (e) => {
        (e.preventDefault(),
          j(
            {
              type: `open-extensions-web-store`,
              click: {
                altKey: e.altKey,
                button: e.button,
                ctrlKey: e.ctrlKey,
                metaKey: e.metaKey,
                shiftKey: e.shiftKey,
              },
            },
            f.formatMessage({
              id: `thread.browser.extensions.webStoreError`,
              defaultMessage: `Unable to open the Chrome Web Store`,
              description: `Error shown when the Chrome Web Store cannot open from a detached Browser window`,
            }),
            `thread.browser.extensions.webStoreError`,
          ));
      }),
      (t[39] = f),
      (t[40] = j),
      (t[41] = R))
    : (R = t[41]);
  let z;
  t[42] !== i.extensionsToolbarVisible ||
  t[43] !== f ||
  t[44] !== D ||
  t[45] !== u ||
  t[46] !== d
    ? ((z =
        u == null
          ? void 0
          : (e) =>
              (0, hn.jsx)(dn, {
                intl: f,
                notifyError: D,
                onSaved: e,
                requestToolbarSourceAction: d,
                visible: i.extensionsToolbarVisible,
              })),
      (t[42] = i.extensionsToolbarVisible),
      (t[43] = f),
      (t[44] = D),
      (t[45] = u),
      (t[46] = d),
      (t[47] = z))
    : (z = t[47]);
  let B;
  return (
    t[48] !== C ||
    t[49] !== w ||
    t[50] !== n ||
    t[51] !== i.extensionsToolbarVisible ||
    t[52] !== i.floatingToolbarEnabled ||
    t[53] !== o ||
    t[54] !== s ||
    t[55] !== c ||
    t[56] !== l ||
    t[57] !== h ||
    t[58] !== u ||
    t[59] !== v ||
    t[60] !== x ||
    t[61] !== b ||
    t[62] !== F ||
    t[63] !== I ||
    t[64] !== L ||
    t[65] !== R ||
    t[66] !== z ||
    t[67] !== M ||
    t[68] !== N ||
    t[69] !== P
      ? ((B = (0, hn.jsx)(st, {
          floating: i.floatingToolbarEnabled,
          actionsData: C,
          actionsIsError: w,
          layout: o,
          menuOptions: h,
          menuService: n,
          onCloseAutoFocus: s,
          onContextMenu: M,
          onManageExtensions: N,
          onMenuError: P,
          onOpenChange: c,
          onPin: F,
          onRefreshActions: I,
          onTriggerAction: L,
          onVisitWebStore: R,
          open: l,
          overflowAnchorRef: u,
          popupActionId: v,
          profile: x,
          ready: b,
          renderVisibilityButton: z,
          showPuzzle: i.extensionsToolbarVisible,
        })),
        (t[48] = C),
        (t[49] = w),
        (t[50] = n),
        (t[51] = i.extensionsToolbarVisible),
        (t[52] = i.floatingToolbarEnabled),
        (t[53] = o),
        (t[54] = s),
        (t[55] = c),
        (t[56] = l),
        (t[57] = h),
        (t[58] = u),
        (t[59] = v),
        (t[60] = x),
        (t[61] = b),
        (t[62] = F),
        (t[63] = I),
        (t[64] = L),
        (t[65] = R),
        (t[66] = z),
        (t[67] = M),
        (t[68] = N),
        (t[69] = P),
        (t[70] = B))
      : (B = t[70]),
    B
  );
}
function un() {}
function dn(e) {
  let t = (0, pn.c)(10),
    {
      intl: n,
      notifyError: r,
      onSaved: i,
      requestToolbarSourceAction: a,
      visible: o,
    } = e,
    [s, c] = (0, mn.useState)(!1),
    l;
  t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a || t[4] !== o
    ? ((l = () => {
        (c(!0),
          Promise.resolve(
            a({ type: `set-extensions-toolbar-visible`, visible: !o }),
          )
            .then(
              (e) => {
                e ? i() : fn(n, r);
              },
              () => fn(n, r),
            )
            .finally(() => c(!1)));
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = l))
    : (l = t[5]);
  let u;
  return (
    t[6] !== s || t[7] !== l || t[8] !== o
      ? ((u = (0, hn.jsx)(xt, { saving: s, visible: o, onClick: l })),
        (t[6] = s),
        (t[7] = l),
        (t[8] = o),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
function fn(e, t) {
  t(
    e.formatMessage({
      id: `thread.browser.extensions.toolbarVisibilityError`,
      defaultMessage: `Unable to update the extensions toolbar preference`,
      description: `Error shown when saving whether the extensions puzzle button appears in the browser toolbar fails`,
    }),
    `thread.browser.extensions.toolbarVisibilityError`,
  );
}
var pn, mn, hn;
function gn() {
  return (gn = e(() => {
    ((pn = De()),
      Pe(),
      X(),
      (mn = K()),
      S(),
      n(),
      w(),
      G(),
      wt(),
      Nt(),
      yt(),
      pt(),
      (hn = J()));
  }))();
}
function _n(e) {
  let t = (0, Tn.c)(126),
    {
      annotationButton: n,
      browserTabId: r,
      browserHost: i,
      browserToolbarCapabilities: a,
      conversationId: o,
      deviceViewportScale: s,
      downloadsService: c,
      browsingHistory: l,
      isDeviceToolbarVisible: u,
      layout: d,
      onError: f,
      onSuccess: p,
      onToggleDeviceToolbar: m,
      platform: h,
      reducedMotion: g,
      requestToolbarSourceAction: _,
      runCommand: v,
      settingsButton: y,
      snapshot: b,
    } = e,
    x = ee(),
    S = ae(),
    C = (0, En.useRef)(null),
    w = (0, En.useRef)(!1),
    [T, E] = (0, En.useState)(!1),
    [D, O] = (0, En.useState)(!1),
    [k, A] = (0, En.useState)(!1),
    j;
  t[0] !== x || t[1] !== f
    ? ((j = () => {
        f(
          x.formatMessage({
            id: `settings.browserUse.clearBrowsingData.error`,
            defaultMessage: `Unable to clear browsing data`,
            description: `Error shown when clearing browser data fails`,
          }),
        );
      }),
      (t[0] = x),
      (t[1] = f),
      (t[2] = j))
    : (j = t[2]);
  let {
      browsingDataSettings: M,
      close: N,
      isOpening: P,
      open: F,
    } = kt(l ?? void 0, j),
    I,
    L;
  (t[3] !== r || t[4] !== o
    ? ((I = () => {
        let e = (e) => {
          let t = fe(e);
          t?.type === `browser-sidebar-web-contents-pointer-down` &&
            t.browserTabId === r &&
            t.conversationId === o &&
            ((w.current = !0), E(!1), O(!1));
        };
        return (
          window.addEventListener(`message`, e),
          () => window.removeEventListener(`message`, e)
        );
      }),
      (L = [r, o]),
      (t[3] = r),
      (t[4] = o),
      (t[5] = I),
      (t[6] = L))
    : ((I = t[5]), (L = t[6])),
    (0, En.useEffect)(I, L));
  let R;
  t[7] !== b.tabType || t[8] !== b.url
    ? ((R = b.tabType !== be.WEB || b.url.trim().length === 0),
      (t[7] = b.tabType),
      (t[8] = b.url),
      (t[9] = R))
    : (R = t[9]);
  let z = R,
    B;
  t[10] !== r || t[11] !== o || t[12] !== v
    ? ((B = (e) => {
        v({ browserTabId: r, conversationId: o, command: e }).then(void 0, xn);
      }),
      (t[10] = r),
      (t[11] = o),
      (t[12] = v),
      (t[13] = B))
    : (B = t[13]);
  let V = B,
    te;
  t[14] !== x || t[15] !== f || t[16] !== _
    ? ((te = (e) => {
        let t = () => {
          e.type === `open-settings`
            ? f(
                x.formatMessage({
                  id: `thread.browser.openSettingsFailed`,
                  defaultMessage: `Unable to open browser settings`,
                  description: `Error toast shown when a detached browser toolbar cannot open a browser settings page`,
                }),
              )
            : e.type === `open-profile-import` &&
              f(
                x.formatMessage({
                  id: `thread.browser.openProfileImportFailed`,
                  defaultMessage: `Unable to open browser profile import`,
                  description: `Error toast shown when a detached browser toolbar cannot open the browser profile import dialog`,
                }),
              );
        };
        _(e).then((e) => {
          e || t();
        }, t);
      }),
      (t[14] = x),
      (t[15] = f),
      (t[16] = _),
      (t[17] = te))
    : (te = t[17]);
  let H = te,
    ne;
  t[18] === x
    ? (ne = t[19])
    : ((ne = (e, t) => {
        switch (e) {
          case `cookies`:
            return t
              ? x.formatMessage({
                  id: `settings.browserUse.browser.cookiesCleared`,
                  defaultMessage: `Browser cookies cleared`,
                  description: `Toast shown after clearing browser cookies`,
                })
              : x.formatMessage({
                  id: `settings.browserUse.browser.clearCookiesError`,
                  defaultMessage: `Unable to clear browser cookies`,
                  description: `Toast shown when clearing browser cookies fails`,
                });
          case `downloads`:
            return t
              ? x.formatMessage({
                  id: `settings.browserUse.browser.downloadsCleared`,
                  defaultMessage: `Browser download history cleared`,
                  description: `Toast shown after clearing browser download history`,
                })
              : x.formatMessage({
                  id: `settings.browserUse.browser.clearDownloadsError`,
                  defaultMessage: `Unable to clear browser download history`,
                  description: `Toast shown when clearing browser download history fails`,
                });
          case `cache`:
            return t
              ? x.formatMessage({
                  id: `settings.browserUse.browser.cacheCleared`,
                  defaultMessage: `Browser cache cleared`,
                  description: `Toast shown after clearing browser cached images and files`,
                })
              : x.formatMessage({
                  id: `settings.browserUse.browser.clearCacheError`,
                  defaultMessage: `Unable to clear browser cache`,
                  description: `Toast shown when clearing browser cached images and files fails`,
                });
        }
      }),
      (t[18] = x),
      (t[19] = ne));
  let re = ne,
    ie;
  t[20] !== re || t[21] !== k || t[22] !== f || t[23] !== p || t[24] !== _
    ? ((ie = (e) => {
        k ||
          (A(!0),
          Promise.resolve(_({ type: `clear-browser-data`, dataType: e }))
            .then(
              (t) => (t ? p : f)(re(e, t)),
              () => f(re(e, !1)),
            )
            .finally(() => A(!1)));
      }),
      (t[20] = re),
      (t[21] = k),
      (t[22] = f),
      (t[23] = p),
      (t[24] = _),
      (t[25] = ie))
    : (ie = t[25]);
  let U = ie,
    W;
  if (l != null) {
    let e;
    t[26] === F
      ? (e = t[27])
      : ((e = () => void F()), (t[26] = F), (t[27] = e));
    let n;
    (t[28] !== P || t[29] !== e
      ? ((n = { kind: `dialog`, isOpening: P, onOpen: e }),
        (t[28] = P),
        (t[29] = e),
        (t[30] = n))
      : (n = t[30]),
      (W = n));
  } else if (!a.canClearBrowsingData) {
    let e;
    (t[31] !== U || t[32] !== k
      ? ((e = { kind: `submenu`, isClearing: k, onClear: U }),
        (t[31] = U),
        (t[32] = k),
        (t[33] = e))
      : (e = t[33]),
      (W = e));
  }
  let G, K;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (e) => {
        (w.current && e.preventDefault(), (w.current = !1));
      }),
      (G = (e) => {
        (e && (w.current = !1), E(e));
      }),
      (t[34] = G),
      (t[35] = K))
    : ((G = t[34]), (K = t[35]));
  let oe;
  t[36] !== i ||
  t[37] !== r ||
  t[38] !== a ||
  t[39] !== o ||
  t[40] !== T ||
  t[41] !== d ||
  t[42] !== _
    ? ((oe = (0, Q.jsx)(cn, {
        browserHost: i,
        browserTabId: r,
        browserToolbarCapabilities: a,
        conversationId: o,
        layout: d,
        onCloseAutoFocus: K,
        onOpenChange: G,
        open: T,
        overflowAnchorRef: C,
        requestToolbarSourceAction: _,
      })),
      (t[36] = i),
      (t[37] = r),
      (t[38] = a),
      (t[39] = o),
      (t[40] = T),
      (t[41] = d),
      (t[42] = _),
      (t[43] = oe))
    : (oe = t[43]);
  let se;
  t[44] !== r ||
  t[45] !== a.floatingToolbarEnabled ||
  t[46] !== o ||
  t[47] !== c ||
  t[48] !== f ||
  t[49] !== h ||
  t[50] !== g
    ? ((se =
        c == null
          ? null
          : (0, Q.jsx)(_t, {
              floating: a.floatingToolbarEnabled,
              browserTabId: r,
              conversationId: o,
              downloadsService: c,
              isVisible: !0,
              onError: f,
              platform: h,
              reducedMotion: g,
            })),
      (t[44] = r),
      (t[45] = a.floatingToolbarEnabled),
      (t[46] = o),
      (t[47] = c),
      (t[48] = f),
      (t[49] = h),
      (t[50] = g),
      (t[51] = se))
    : (se = t[51]);
  let ce;
  t[52] !== n ||
  t[53] !== a.floatingToolbarEnabled ||
  t[54] !== y ||
  t[55] !== oe ||
  t[56] !== se
    ? ((ce = (0, Q.jsxs)(ct, {
        floating: a.floatingToolbarEnabled,
        children: [y, oe, n, se],
      })),
      (t[52] = n),
      (t[53] = a.floatingToolbarEnabled),
      (t[54] = y),
      (t[55] = oe),
      (t[56] = se),
      (t[57] = ce))
    : (ce = t[57]);
  let le = a.floatingToolbarEnabled,
    q;
  t[58] !== s || t[59] !== b.zoomPercent
    ? ((q = mt(b.zoomPercent, s)),
      (t[58] = s),
      (t[59] = b.zoomPercent),
      (t[60] = q))
    : (q = t[60]);
  let J;
  t[61] !== _ || t[62] !== V
    ? ((J = () => {
        (_({ type: `capture-screenshot-selected` }).then(void 0, bn),
          V({ type: `capture-screenshot` }));
      }),
      (t[61] = _),
      (t[62] = V),
      (t[63] = J))
    : (J = t[63]);
  let Y, ue, X;
  t[64] === V
    ? ((Y = t[65]), (ue = t[66]), (X = t[67]))
    : ((Y = () => V({ type: `open-find` })),
      (ue = () => V({ type: `print` })),
      (X = () => V({ type: `reset-zoom` })),
      (t[64] = V),
      (t[65] = Y),
      (t[66] = ue),
      (t[67] = X));
  let de;
  t[68] !== u || t[69] !== m || t[70] !== _
    ? ((de = () => {
        (u || _({ type: `device-toolbar-shown` }).then(void 0, yn), m());
      }),
      (t[68] = u),
      (t[69] = m),
      (t[70] = _),
      (t[71] = de))
    : (de = t[71]);
  let pe, me;
  t[72] === V
    ? ((pe = t[73]), (me = t[74]))
    : ((pe = () => V({ type: `step-zoom`, delta: 1 })),
      (me = () => V({ type: `step-zoom`, delta: -1 })),
      (t[72] = V),
      (t[73] = pe),
      (t[74] = me));
  let he = a.extensionsEnabled && !a.extensionsToolbarVisible,
    ge;
  t[75] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = () => E(!0)), (t[75] = ge))
    : (ge = t[75]);
  let _e;
  t[76] !== a.canImportProfile || t[77] !== H
    ? ((_e = a.canImportProfile
        ? () => H({ type: `open-profile-import` })
        : void 0),
      (t[76] = a.canImportProfile),
      (t[77] = H),
      (t[78] = _e))
    : (_e = t[78]);
  let ve;
  t[79] !== a.browserSettingsSections.passwordManager || t[80] !== H
    ? ((ve = a.browserSettingsSections.passwordManager
        ? () => H({ type: `open-settings`, destination: `password-manager` })
        : void 0),
      (t[79] = a.browserSettingsSections.passwordManager),
      (t[80] = H),
      (t[81] = ve))
    : (ve = t[81]);
  let ye;
  t[82] !== a.browserSettingsSections.contactInfo || t[83] !== H
    ? ((ye = a.browserSettingsSections.contactInfo
        ? () => H({ type: `open-settings`, destination: `contact-info` })
        : void 0),
      (t[82] = a.browserSettingsSections.contactInfo),
      (t[83] = H),
      (t[84] = ye))
    : (ye = t[84]);
  let xe;
  t[85] !== a.browserSettingsSections.downloads || t[86] !== H
    ? ((xe = a.browserSettingsSections.downloads
        ? () => H({ type: `open-settings`, destination: `downloads` })
        : void 0),
      (t[85] = a.browserSettingsSections.downloads),
      (t[86] = H),
      (t[87] = xe))
    : (xe = t[87]);
  let Se;
  t[88] !== a.browserSettingsSections.history || t[89] !== H
    ? ((Se = a.browserSettingsSections.history
        ? () => H({ type: `open-settings`, destination: `history` })
        : void 0),
      (t[88] = a.browserSettingsSections.history),
      (t[89] = H),
      (t[90] = Se))
    : (Se = t[90]);
  let Ce;
  t[91] === H
    ? (Ce = t[92])
    : ((Ce = () => H({ type: `open-settings`, destination: `browser` })),
      (t[91] = H),
      (t[92] = Ce));
  let we;
  t[93] !== a.canCaptureScreenshot ||
  t[94] !== a.floatingToolbarEnabled ||
  t[95] !== W ||
  t[96] !== u ||
  t[97] !== D ||
  t[98] !== z ||
  t[99] !== q ||
  t[100] !== J ||
  t[101] !== Y ||
  t[102] !== ue ||
  t[103] !== X ||
  t[104] !== de ||
  t[105] !== pe ||
  t[106] !== me ||
  t[107] !== he ||
  t[108] !== _e ||
  t[109] !== ve ||
  t[110] !== ye ||
  t[111] !== xe ||
  t[112] !== Se ||
  t[113] !== Ce
    ? ((we = (0, Q.jsx)(Ct, {
        floating: le,
        currentZoomPercent: q,
        direction: document.documentElement.dir === `rtl` ? `rtl` : `ltr`,
        isDeviceToolbarEnabled: !0,
        isDeviceToolbarVisible: u,
        isPrintMenuItemVisible: !0,
        isScreenshotCaptureEnabled: a.canCaptureScreenshot,
        onCaptureScreenshot: J,
        onOpenChange: O,
        onOpenFindInPage: Y,
        onPrint: ue,
        onResetZoom: X,
        onToggleDeviceToolbar: de,
        onZoomIn: pe,
        onZoomOut: me,
        open: D,
        pageActionsDisabled: z,
        showExtensionsOverflow: he,
        onOpenExtensions: ge,
        triggerRef: C,
        onImportBrowserProfile: _e,
        onOpenPasswordManager: ve,
        onOpenContactInfo: ye,
        onOpenDownloads: xe,
        onOpenHistory: Se,
        clearBrowsingData: W,
        onOpenBrowserSettings: Ce,
      })),
      (t[93] = a.canCaptureScreenshot),
      (t[94] = a.floatingToolbarEnabled),
      (t[95] = W),
      (t[96] = u),
      (t[97] = D),
      (t[98] = z),
      (t[99] = q),
      (t[100] = J),
      (t[101] = Y),
      (t[102] = ue),
      (t[103] = X),
      (t[104] = de),
      (t[105] = pe),
      (t[106] = me),
      (t[107] = he),
      (t[108] = _e),
      (t[109] = ve),
      (t[110] = ye),
      (t[111] = xe),
      (t[112] = Se),
      (t[113] = Ce),
      (t[114] = we))
    : (we = t[114]);
  let Te;
  t[115] !== M ||
  t[116] !== l ||
  t[117] !== N ||
  t[118] !== f ||
  t[119] !== S ||
  t[120] !== _
    ? ((Te =
        l != null && M != null
          ? (0, Q.jsx)(Mt, {
              browsingDataSettings: M,
              browsingHistory: l,
              onCleared: async (e) => {
                (await Promise.all([
                  S.invalidateQueries({
                    queryKey: [`browser-browsing-history`],
                  }),
                  ...(e.includes(`downloads`)
                    ? [
                        S.invalidateQueries({
                          queryKey: [`browser-download-history`],
                        }),
                      ]
                    : []),
                ]),
                  _({ type: `browsing-data-cleared`, dataTypes: e }).then(
                    void 0,
                    vn,
                  ));
              },
              onClose: N,
              onError: f,
            })
          : null),
      (t[115] = M),
      (t[116] = l),
      (t[117] = N),
      (t[118] = f),
      (t[119] = S),
      (t[120] = _),
      (t[121] = Te))
    : (Te = t[121]);
  let Ee;
  return (
    t[122] !== ce || t[123] !== we || t[124] !== Te
      ? ((Ee = (0, Q.jsxs)(Q.Fragment, { children: [ce, we, Te] })),
        (t[122] = ce),
        (t[123] = we),
        (t[124] = Te),
        (t[125] = Ee))
      : (Ee = t[125]),
    Ee
  );
}
function vn() {}
function yn() {}
function bn() {}
function xn() {}
function Sn(e) {
  let t = (0, Tn.c)(25),
    {
      addressInputRef: n,
      addressValue: r,
      currentUrl: i,
      isAddressEditing: a,
      onError: o,
      requestToolbarSourceAction: s,
    } = e,
    c = ee(),
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = c.formatMessage({
        id: `thread.browser.openExternalBrowser`,
        defaultMessage: `Open in external browser`,
        description: `Tooltip text for opening the current inline browser URL outside the app`,
      })),
      (t[0] = c),
      (t[1] = l));
  let u = l,
    d = a ? r : i,
    p;
  t[2] === d ? (p = t[3]) : ((p = d.trim()), (t[2] = d), (t[3] = p));
  let m = p.length > 0,
    h = !m,
    g = !m,
    _;
  t[4] !== n ||
  t[5] !== r ||
  t[6] !== i ||
  t[7] !== c ||
  t[8] !== a ||
  t[9] !== o ||
  t[10] !== s
    ? ((_ = (e) => {
        e.stopPropagation();
        let t = n.current,
          l = a ? (t?.value ?? r) : i;
        if (l.trim().length > 0) {
          let e = () =>
            o(
              c.formatMessage({
                id: `thread.browser.openExternalFailed`,
                defaultMessage: `Unable to open in external browser`,
                description: `Error toast shown when opening the current browser address in the external browser fails`,
              }),
            );
          s({ type: `open-external`, url: l }).then((t) => {
            t || e();
          }, e);
        }
      }),
      (t[4] = n),
      (t[5] = r),
      (t[6] = i),
      (t[7] = c),
      (t[8] = a),
      (t[9] = o),
      (t[10] = s),
      (t[11] = _))
    : (_ = t[11]);
  let v = a
      ? `opacity-100`
      : `opacity-0 group-hover/address-bar:opacity-100 group-focus-within/address-bar:opacity-100`,
    y = m
      ? `cursor-interaction hover:bg-text/5 focus-visible:bg-text/5`
      : `cursor-default opacity-0`,
    b;
  t[12] !== v || t[13] !== y
    ? ((b = f(
        `flex h-[28px] w-7 shrink-0 items-center justify-center rounded-full text-default outline-none transition-[background-color] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
        v,
        y,
      )),
      (t[12] = v),
      (t[13] = y),
      (t[14] = b))
    : (b = t[14]);
  let x;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Q.jsx)(ne, {})), (t[15] = x))
    : (x = t[15]);
  let S;
  t[16] !== u || t[17] !== g || t[18] !== _ || t[19] !== b
    ? ((S = (0, Q.jsx)(`button`, {
        type: `button`,
        "data-browser-sidebar-open-external": `true`,
        "aria-label": u,
        disabled: g,
        onPointerDown: wn,
        onMouseDown: Cn,
        onClick: _,
        className: b,
        children: x,
      })),
      (t[16] = u),
      (t[17] = g),
      (t[18] = _),
      (t[19] = b),
      (t[20] = S))
    : (S = t[20]);
  let C;
  return (
    t[21] !== u || t[22] !== S || t[23] !== h
      ? ((C = (0, Q.jsx)(re, { tooltipContent: u, disabled: h, children: S })),
        (t[21] = u),
        (t[22] = S),
        (t[23] = h),
        (t[24] = C))
      : (C = t[24]),
    C
  );
}
function Cn(e) {
  (e.preventDefault(), e.stopPropagation());
}
function wn(e) {
  (e.preventDefault(), e.stopPropagation());
}
var Tn, En, Q;
function Dn() {
  return (Dn = e(() => {
    ((Tn = De()),
      X(),
      I(),
      Fe(),
      (En = K()),
      S(),
      ft(),
      Ie(),
      D(),
      G(),
      jt(),
      At(),
      gn(),
      vt(),
      nt(),
      Et(),
      (Q = J()));
  }))();
}
function On(e, n, r, i, a, o) {
  let s = (0, jn.createRoot)(e),
    f = (0, kn.createRef)(),
    p = new t({
      defaultOptions: { queries: { refetchOnWindowFocus: !1, retry: 1 } },
    }),
    m = (0, kn.createRef)(),
    h = (0, kn.createRef)(),
    g = (0, kn.createRef)(),
    _ = (0, kn.createRef)(),
    v = {
      toolbarRef: h,
      addressContainerRef: g,
      addressContentsRef: _,
      addressInputRef: m,
    },
    b = `linux`;
  navigator.platform.startsWith(`Mac`)
    ? (b = `macOS`)
    : navigator.platform.startsWith(`Win`) && (b = `windows`);
  let x = r,
    S = a.state,
    w = null,
    T = o.isBrowserUseActive,
    D = o.deviceViewportScale,
    O = i,
    k = B(),
    A = null,
    ee = new Set(),
    j = null,
    M = !1,
    N = (e) => {
      ee.delete(e.id);
    },
    P = (e, t) => {
      let n = q.custom(
        (n) =>
          (0, $.jsx)(y, { level: t, onClose: () => q.dismiss(n), title: e }),
        {
          toasterId: `detached-browser`,
          duration: 5e3,
          onAutoClose: N,
          onDismiss: N,
        },
      );
      ee.add(n);
    },
    F = (e) => P(e, `danger`),
    I = (e) => P(e, `success`),
    L = () => {
      if (M) return;
      let { browserToolbarCapabilities: e } = x,
        t =
          e.annotationModeEnabled &&
          O.interactionMode === `comment` &&
          d(O.annotationFlow).persistent &&
          (O.annotationEditorMode === `design` ||
            O.isTweaksEditorOpen === !0 ||
            u(O.comments) ||
            e.pendingCommentAttachmentCount > 0),
        r = f.current,
        i = e.floatingToolbarEnabled,
        y = e.annotationModeEnabled
          ? (0, $.jsx)(Mn, {
              ...o,
              browserToolbarCapabilities: e,
              onError: F,
              snapshot: O,
            })
          : null,
        C = (0, $.jsxs)(`div`, {
          className: `relative h-full min-w-0`,
          children: [
            (0, $.jsx)(`div`, {
              className: !i && t ? `hidden` : `h-full`,
              children: (0, $.jsx)(Kt, {
                floating: i,
                ...o,
                addressInputRef: m,
                addressContainerRef: g,
                addressContentsRef: _,
                autocompleteService: o.autocompleteService ?? void 0,
                browserToolbarRef: h,
                hostId: x.browserHostId,
                openAIGoLinksEnabled: x.openAIGoLinksEnabled,
                showFullUrl: x.showFullUrl,
                snapshot: O,
                siteTools: (0, $.jsx)(en, {
                  browserHost: o.browserHost,
                  browserTabId: o.browserTabId,
                  conversationId: o.conversationId,
                  toolbarService: o.toolbarService,
                  isBrowserUseActive: T,
                  onError: F,
                  onUpdateFailed: () =>
                    F(
                      l(x.browserIntlConfig, k).formatMessage({
                        id: `thread.browser.siteTools.annotationFeaturesUpdateFailed`,
                        defaultMessage: `Unable to change custom annotation features`,
                        description: `Error toast shown when a website's custom annotation setting cannot be updated, including when the browser navigated to another site`,
                      }),
                    ),
                  snapshot: O,
                  toolbarCapabilities: e,
                }),
                zeroStateAutocompleteEnabled: e.zeroStateAutocompleteEnabled,
                annotationButton: i ? y : null,
                trailing: (0, $.jsx)(Xt, {
                  floating: i,
                  siteActions: x.siteActions,
                  toolbarService: o.toolbarService,
                  onError: F,
                  snapshot: O,
                  children: (t) =>
                    (0, $.jsx)(_n, {
                      annotationButton: i ? null : y,
                      browserTabId: o.browserTabId,
                      browserHost: o.browserHost,
                      browserToolbarCapabilities: e,
                      conversationId: o.conversationId,
                      deviceViewportScale: D,
                      downloadsService: o.downloadsService,
                      browsingHistory: o.browsingHistory,
                      isDeviceToolbarVisible: S.isEnabled,
                      layout: v,
                      onError: F,
                      onSuccess: I,
                      onToggleDeviceToolbar: o.onToggleDeviceToolbar,
                      platform: b,
                      reducedMotion: e.reduceMotion,
                      requestToolbarSourceAction: o.requestToolbarSourceAction,
                      runCommand: o.runCommand,
                      settingsButton: t,
                      snapshot: O,
                    }),
                }),
                externalOpen: e.isDefaultBrowser
                  ? void 0
                  : (e, t) =>
                      (0, $.jsx)(Sn, {
                        addressInputRef: m,
                        addressValue: e,
                        currentUrl: O.url,
                        isAddressEditing: t,
                        onError: F,
                        requestToolbarSourceAction:
                          o.requestToolbarSourceAction,
                      }),
              }),
            }),
            !i && t && r != null
              ? (0, $.jsx)(Nn, {
                  ...o,
                  browserToolbarCapabilities: e,
                  onError: F,
                  showFullUrl: x.showFullUrl,
                  snapshot: O,
                  viewport: r,
                })
              : null,
          ],
        });
      s.render(
        (0, $.jsx)(de, {
          client: p,
          children: (0, $.jsx)(he, {
            ...x.browserIntlConfig,
            onError: () => {},
            children: (0, $.jsxs)(ie, {
              children: [
                (0, $.jsx)(Ht, {
                  currentZoomPercent: mt(O.zoomPercent, D),
                  layout: w == null ? null : c(w, S),
                  panelBounds: w,
                  reducedMotion: e.reduceMotion,
                  state: S,
                  toolbarWidth: w?.width ?? null,
                  onClose: o.onToggleDeviceToolbar,
                  onRotate: a.onRotate,
                  onStateChange: a.onStateChange,
                  onViewportResizeActiveChange: a.onViewportResizeActiveChange,
                  onZoomPercentChange: a.onZoomPercentChange,
                  onToolbarAction: (e) => {
                    Promise.resolve(o.requestToolbarSourceAction(e)).catch(
                      () => {},
                    );
                  },
                  render: ({ toolbar: a, resizeHandles: s }) =>
                    n({
                      headerRows: [
                        {
                          id: `browser-navigation`,
                          height: i ? `content` : void 0,
                          content: i ? (0, $.jsx)($e, { children: C }) : C,
                        },
                        ...(a == null
                          ? []
                          : [{ id: `browser-device-controls`, content: a }]),
                      ],
                      content: (0, $.jsxs)(`div`, {
                        ref: f,
                        className: `relative h-full min-h-0 min-w-0 overflow-hidden`,
                        children: [
                          i
                            ? (0, $.jsx)(ht, {
                                bounds: w,
                                windowZoom: 1,
                                children:
                                  t && r != null
                                    ? (0, $.jsx)(Nn, {
                                        ...o,
                                        browserToolbarCapabilities: e,
                                        onError: F,
                                        showFullUrl: x.showFullUrl,
                                        snapshot: O,
                                        viewport: r,
                                      })
                                    : null,
                              })
                            : null,
                          s,
                          (0, $.jsx)(Ft, { ...o }),
                        ],
                      }),
                    }),
                }),
                (0, $.jsx)(E, {
                  id: `detached-browser`,
                  position: `top-center`,
                  visibleToasts: 3,
                }),
              ],
            }),
          }),
        }),
      );
    };
  try {
    if (((0, An.flushSync)(L), f.current == null))
      throw Error(`Detached Browser viewport did not mount`);
  } catch (e) {
    throw (s.unmount(), e);
  }
  let R = z(`detached-browser`, y),
    V = H(R);
  return (
    Promise.resolve(o.downloadsService?.subscribe(C))
      .then((e) => {
        e != null && (M ? e[Symbol.dispose]() : (j = e));
      })
      .catch(() => {
        M ||
          F(
            l(x.browserIntlConfig, k).formatMessage({
              id: `downloads.popover.loadError`,
              defaultMessage: `Unable to load downloads`,
              description: `Error shown when the detached browser window cannot receive downloads`,
            }),
          );
      }),
    {
      viewport: f.current,
      focusAddress: () => {
        (m.current?.focus(), m.current?.select());
      },
      updateToolbarState: (e) => {
        ((x = e), L());
      },
      reportScreenshotResult: (e) => {
        let t = l(x.browserIntlConfig, k),
          n = e
            ? t.formatMessage({
                id: `thread.browser.screenshot.copied`,
                defaultMessage: `Screenshot saved to clipboard`,
                description: `Success toast shown after capturing the visible browser viewport to the clipboard`,
              })
            : t.formatMessage({
                id: `thread.browser.screenshot.copyFailed`,
                defaultMessage: `Unable to capture screenshot`,
                description: `Error toast shown when capturing the visible browser viewport fails`,
              });
        (A != null && q.dismiss(A),
          (A = q.custom(
            (t) =>
              (0, $.jsx)(y, {
                level: e ? `success` : `danger`,
                onClose: () => q.dismiss(t),
                title: n,
              }),
            { toasterId: `detached-browser`, duration: 5e3 },
          )));
      },
      updateDeviceToolbarState: (e) => {
        let t = S.isEnabled !== e.isEnabled;
        ((S = e), t ? (0, An.flushSync)(L) : L());
      },
      updateDeviceToolbarLayout: (e, t) => {
        let n = w == null;
        ((w = e), (D = t), n ? (0, An.flushSync)(L) : L());
      },
      updateIsBrowserUseActive: (e) => {
        ((T = e), L());
      },
      updateSnapshot: (e) => {
        ((O = e), L());
      },
      [Symbol.dispose]: () => {
        if (!M) {
          ((M = !0), R.closeAll(), V(), A != null && q.dismiss(A));
          for (let e of ee) q.dismiss(e);
          (j?.[Symbol.dispose](), s.unmount(), p.clear());
        }
      },
    }
  );
}
var kn, An, jn, $, Mn, Nn;
function Pn() {
  return (Pn = e(() => {
    (le(),
      X(),
      Fe(),
      (kn = K()),
      (An = O()),
      (jn = U()),
      S(),
      n(),
      Re(),
      w(),
      F(),
      D(),
      h(),
      Ze(),
      a(),
      nt(),
      rt(),
      Vt(),
      Gt(),
      Yt(),
      $t(),
      sn(),
      Dn(),
      ($ = J()),
      i(),
      (Mn = N(
        async () =>
          (
            await k(
              async () => {
                let { DetachedBrowserAnnotationButton: e } = await import(
                  `./annotation-controls-8c6617341d5e.js`
                );
                return { DetachedBrowserAnnotationButton: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
              import.meta.url,
            )
          ).DetachedBrowserAnnotationButton,
      )),
      (Nn = N(
        async () =>
          (
            await k(
              async () => {
                let { DetachedBrowserTweaksToolbar: e } = await import(
                  `./annotation-controls-8c6617341d5e.js`
                );
                return { DetachedBrowserTweaksToolbar: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
              import.meta.url,
            )
          ).DetachedBrowserTweaksToolbar,
      )));
  }))();
}
async function Fn(e, t, n, r, i, a) {
  try {
    var o = Ce();
    let s = o.u(new DisposableStack()),
      c = s.use(await t.services.browserHost),
      l = s.use(await t.services.detachedWindows),
      u = s.use(await t.services.browserAutocomplete),
      d = s.use(await t.services.downloads),
      f = s.use(await t.services.browsingHistory);
    if (c == null || l == null)
      throw Error(`Detached Browser page services are unavailable`);
    let p = s.use(await l.getToolbarService());
    if (p?.kind !== `browser`)
      throw Error(`Detached Browser toolbar service is unavailable`);
    let m = new Ln(
      e,
      c,
      l,
      p.service,
      u,
      d,
      f,
      n,
      r,
      (e) => {
        (i(e), m.updateChrome(e));
      },
      a,
    );
    return (s.defer(() => m.dispose()), await m.prepare(), s.move());
  } catch (e) {
    o.e = e;
  } finally {
    o.d();
  }
}
var In, Ln;
function Rn() {
  return (Rn = e(() => {
    (We(),
      xe(),
      Fe(),
      S(),
      Ue(),
      a(),
      Se(),
      Ke(),
      nt(),
      Le(),
      oe(),
      Te(),
      G(),
      ve(),
      Pn(),
      (In = J()),
      (Ln = class extends se {
        request;
        browserHost;
        detachedWindows;
        toolbarService;
        autocompleteService;
        downloadsService;
        browsingHistory;
        setChromeState;
        setStatusContent;
        rendererInstanceId = crypto.randomUUID();
        host;
        controls;
        viewport;
        deviceToolbarTabState;
        webviewRef = { current: null };
        resources;
        preparationFinished = R();
        cursorController;
        cursor = null;
        snapshot;
        permissionPrompt;
        hasLiveSnapshot = !1;
        toolbarState;
        isAgentControllingBrowser = !1;
        viewportResizeZoomScale = null;
        disposed = !1;
        constructor(e, t, n, r, i, a, s, c, l, u, d) {
          try {
            var f = Ce();
            (super(),
              (this.request = e),
              (this.browserHost = t),
              (this.detachedWindows = n),
              (this.toolbarService = r),
              (this.autocompleteService = i),
              (this.downloadsService = a),
              (this.browsingHistory = s),
              (this.setChromeState = u),
              (this.setStatusContent = d));
            let p = f.u(new DisposableStack()),
              { data: m } = e.content;
            ((this.snapshot = m.snapshot),
              (this.toolbarState = e.toolbarState.data));
            let { responsiveViewportSize: h, toolbarState: g } =
              m.deviceToolbarTabState;
            ((this.deviceToolbarTabState = {
              responsiveViewportSize:
                h == null ? null : { width: o(h.width), height: j(h.height) },
              toolbarState: {
                ...g,
                presetId: P(g.presetId)?.id ?? `responsive`,
                width: o(g.width),
                height: j(g.height),
              },
            }),
              (this.host = new ue({
                browserHostService: t,
                browserTabId: m.browserTabId,
                conversationId: m.conversationId,
                elementKey: m.browserTabId,
                hostKind: `right-panel`,
                hostGeneration: 1,
                partition: ``,
                pagePersistence: void 0,
                rendererInstanceId: this.rendererInstanceId,
                windowTransferReceiver: !0,
              })),
              p.defer(() => this.host.dispose()),
              (this.controls = p.use(
                On(
                  c,
                  l,
                  this.toolbarState,
                  m.snapshot,
                  {
                    state: this.deviceToolbarTabState.toolbarState,
                    onStateChange: this.setDeviceToolbarState,
                    onRotate: this.rotateDeviceToolbar,
                    onZoomPercentChange: (e) => {
                      Promise.resolve(
                        this.runCommand({
                          browserTabId: m.browserTabId,
                          conversationId: m.conversationId,
                          command: { type: `set-zoom-percent`, zoomPercent: e },
                        }),
                      ).catch(() => {});
                    },
                    onViewportResizeActiveChange: (e) => {
                      ((this.viewportResizeZoomScale = e
                        ? (this.getDeviceViewportLayout()?.scale ?? 1)
                        : null),
                        this.sync());
                    },
                  },
                  {
                    browserTabId: m.browserTabId,
                    autocompleteService: this.autocompleteService,
                    browserHost: this.browserHost,
                    toolbarService: this.toolbarService,
                    downloadsService: this.downloadsService,
                    browsingHistory: this.browsingHistory,
                    deviceViewportScale: 1,
                    isBrowserUseActive: this.isAgentControllingBrowser,
                    onToggleDeviceToolbar: this.toggleDeviceToolbar,
                    cloneHistory: (e, n) =>
                      t.cloneTab({
                        active: n,
                        browserTabId: m.browserTabId,
                        conversationId: m.conversationId,
                        navigation: e,
                      }),
                    conversationId: m.conversationId,
                    panelTarget: m.panelTarget,
                    recordAddressCommit: (e) => {
                      r.recordBrowserAddressCommit(e).catch(() => {});
                    },
                    recordAutocompleteSuggestionsShown: (e) => {
                      r.recordBrowserAutocompleteSuggestionsShown(e).catch(
                        () => {},
                      );
                    },
                    requestToolbarSourceAction: (e) =>
                      r.requestBrowserToolbarAction(e),
                    openSiteInfo: (e) => t.openSiteInfo(e),
                    runCommand: this.runCommand,
                    focusPage: () => this.host.focus(() => !this.disposed),
                  },
                ),
              )),
              (this.viewport = this.controls.viewport));
            let _ = this.host.getCursorOverlayHost();
            ((this.cursorController =
              _ == null
                ? null
                : He(_, {
                    assetUrl: Ge,
                    glowColor: m.cursorColor,
                    onArrived: (e) =>
                      Ee.postMessage({
                        type: `browser-use-cursor-arrived`,
                        conversationId: m.conversationId,
                        moveSequence: e,
                      }),
                  })),
              p.defer(() => this.cursorController?.destroy()));
            let v = new ResizeObserver(this.sync);
            (p.defer(() => v.disconnect()),
              v.observe(this.viewport),
              window.addEventListener(`message`, this.onMessage),
              p.defer(() =>
                window.removeEventListener(`message`, this.onMessage),
              ),
              (this.resources = p.move()));
          } catch (e) {
            f.e = e;
          } finally {
            f.d();
          }
        }
        async prepare() {
          try {
            var e = Ce();
            let { browserTabId: t, conversationId: n } =
                this.request.content.data,
              r = await this.browserHost.registerWebviewHostSession({
                rendererInstanceId: this.rendererInstanceId,
              });
            if (this.disposed)
              throw Error(
                `Detached Browser page was disposed during preparation`,
              );
            if (!r)
              throw Error(`Detached window session registration was rejected`);
            let i = await this.browserHost.registerWebviewHost({
              browserTabId: t,
              conversationId: n,
              hostGeneration: 1,
              rendererInstanceId: this.rendererInstanceId,
            });
            if (this.disposed)
              throw Error(
                `Detached Browser page was disposed during preparation`,
              );
            if (!i)
              throw Error(`Detached window host registration was rejected`);
            if (
              (await this.resources.use(
                this.browserHost.subscribePermissionPrompts(
                  { browserTabId: t, conversationId: n },
                  (e) => {
                    this.disposed ||
                      ((this.permissionPrompt = e[0]), this.#t());
                  },
                ),
              ),
              this.disposed)
            )
              throw Error(
                `Detached Browser page was disposed during preparation`,
              );
            (this.host.markRegistered(), this.sync());
            let a = e.u(new Ne(this));
            if (
              !(await this.detachedWindows.setReceiver(a, this.setChromeState))
            )
              throw Error(`Detached window receiver registration was rejected`);
            this.preparationFinished.resolve(!0);
          } catch (t) {
            e.e = t;
          } finally {
            e.d();
          }
        }
        async getContent() {
          return {
            kind: `browser`,
            data: {
              ...this.request.content.data,
              snapshot: this.snapshot,
              deviceToolbarTabState: this.deviceToolbarTabState,
            },
          };
        }
        updateChrome(e) {
          this.disposed ||
            e.toolbarState.kind !== `browser` ||
            ((this.toolbarState = e.toolbarState.data),
            this.controls.updateToolbarState(this.toolbarState),
            this.#t(),
            this.sync());
        }
        async whenPrepared() {
          return (
            (await this.preparationFinished.promise) &&
            this.host.whenWindowTransferPrepared()
          );
        }
        attach(e) {
          if (e.kind === `browser`)
            return this.host.adoptForWindowTransfer(e.data.token);
        }
        whenReady() {
          return this.host.whenWindowTransferPresented();
        }
        dispose() {
          this.disposed ||
            ((this.disposed = !0),
            this.setStatusContent(null),
            this.preparationFinished.resolve(!1),
            this.resources.dispose());
        }
        runCommand = (e) => {
          let { command: t } = e;
          if (
            t.type !== `step-zoom` &&
            t.type !== `reset-zoom` &&
            t.type !== `set-zoom-percent`
          )
            return this.browserHost.runPageCommand(e);
          let n =
            this.viewportResizeZoomScale ??
            this.getDeviceViewportLayout()?.scale ??
            1;
          return this.browserHost.runPageCommand({
            ...e,
            command: tt({
              command: t,
              currentRenderedZoomPercent: mt(this.snapshot.zoomPercent, n),
              viewportScale: n,
            }).command,
          });
        };
        setDeviceToolbarState = (e, t = {}) => {
          ((this.deviceToolbarTabState = {
            responsiveViewportSize:
              e.presetId === `responsive`
                ? { width: e.width, height: e.height }
                : this.deviceToolbarTabState.responsiveViewportSize,
            toolbarState: e,
          }),
            this.sync(),
            t.shouldResetPageZoom === !0 &&
              this.browserHost
                .runPageCommand({
                  browserTabId: this.request.content.data.browserTabId,
                  conversationId: this.request.content.data.conversationId,
                  command: { type: `set-zoom-percent`, zoomPercent: 100 },
                })
                .catch(() => {}));
        };
        rotateDeviceToolbar = () => {
          this.setDeviceToolbarState(
            ge(this.deviceToolbarTabState.toolbarState),
          );
        };
        toggleDeviceToolbar = () => {
          let e = this.deviceToolbarTabState.toolbarState;
          if (e.isEnabled) {
            this.setDeviceToolbarState({ ...e, isEnabled: !1 });
            return;
          }
          if (e.presetId !== `responsive`) {
            this.setDeviceToolbarState({ ...e, isEnabled: !0 });
            return;
          }
          let t =
              Number.parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue(
                  `--height-toolbar-pane`,
                ),
              ) || 0,
            n = this.viewport.getBoundingClientRect(),
            r = x({
              x: n.x,
              y: n.y,
              width: n.width,
              height: Math.max(0, n.height - t),
            });
          this.setDeviceToolbarState({
            ...e,
            ...(this.deviceToolbarTabState.responsiveViewportSize ?? r),
            isEnabled: !0,
          });
        };
        getDeviceViewportLayout() {
          let e = this.viewport.getBoundingClientRect();
          return c(
            { x: e.x, y: e.y, width: e.width, height: e.height },
            this.deviceToolbarTabState.toolbarState,
          );
        }
        sync = () => {
          if (this.disposed) return;
          let { data: e } = this.request.content,
            t = this.deviceToolbarTabState.toolbarState;
          (this.controls.updateDeviceToolbarState(t),
            (this.viewport.style.backgroundColor = t.isEnabled ? W : ``));
          let n = this.viewport.getBoundingClientRect(),
            r = { x: n.x, y: n.y, width: n.width, height: n.height },
            i = c(r, t);
          (this.controls.updateDeviceToolbarLayout(
            r,
            this.viewportResizeZoomScale ?? i?.scale ?? 1,
          ),
            this.host.sync(
              {
                bounds: i?.webviewBounds ?? r,
                isVisible: !0,
                mountGeneration: 1,
                scale: i?.scale ?? 1,
                windowZoom: 1,
              },
              this.webviewRef,
            ),
            this.browserHost
              .syncView({
                browserTabId: e.browserTabId,
                conversationId: e.conversationId,
                hostKind: `right-panel`,
                mountGeneration: 1,
                presented: !0,
                visible: !0,
                bounds: i?.visualBounds ?? r,
                viewportScale: i?.scale ?? 1,
                topContentInset: 0,
                emulatedViewportSize: t.isEnabled
                  ? { width: t.width, height: t.height }
                  : null,
              })
              .catch(() => {}),
            this.#e());
        };
        #e() {
          let e = this.viewport.getBoundingClientRect(),
            t = this.deviceToolbarTabState.toolbarState;
          this.cursorController?.setState({
            cursor: this.cursor,
            isVisible: this.isAgentControllingBrowser,
            turnKey: this.request.content.data.browserTabId,
            viewportSize: t.isEnabled
              ? { width: t.width, height: t.height }
              : { width: e.width, height: e.height },
          });
        }
        #t() {
          let e = Oe({
              browserSnapshot: this.snapshot,
              browserTabFallbackTitle: this.request.title,
              isBrowserUseActive: this.isAgentControllingBrowser,
              isBrowserUseTab: !1,
            }),
            t = me(ye(e, this.snapshot), {
              isSourceLive: this.hasLiveSnapshot && !this.disposed,
            });
          this.setStatusContent(
            t == null && this.permissionPrompt == null
              ? null
              : (0, In.jsxs)(he, {
                  ...this.toolbarState.browserIntlConfig,
                  onError: () => {},
                  children: [
                    t,
                    this.permissionPrompt == null
                      ? null
                      : (0, In.jsx)(
                          qe,
                          {
                            prompt: this.permissionPrompt,
                            browserHost: this.browserHost,
                          },
                          this.permissionPrompt.id,
                        ),
                  ],
                }),
          );
        }
        onMessage = (e) => {
          let t = fe(e);
          if (t?.type === `run-command`) {
            if (t.id === `closeTab`) {
              this.detachedWindows.close().catch(() => {});
              return;
            }
            if (t.id === `focusBrowserAddressBar`) {
              this.controls.focusAddress();
              return;
            }
          }
          let { data: n } = this.request.content;
          if (
            t != null &&
            `browserTabId` in t &&
            t.browserTabId === n.browserTabId &&
            `conversationId` in t &&
            t.conversationId === n.conversationId
          )
            switch (t.type) {
              case `browser-sidebar-state`: {
                let e = this.snapshot;
                if (
                  ((this.snapshot = t.snapshot),
                  this.controls.updateSnapshot(t.snapshot),
                  this.sync(),
                  this.toolbarService
                    .forwardBrowserAnnotationMessage(t)
                    .catch(() => {}),
                  (!this.hasLiveSnapshot ||
                    e.tabType !== this.snapshot.tabType ||
                    e.isAudioMuted !== this.snapshot.isAudioMuted ||
                    e.isAudible !== this.snapshot.isAudible ||
                    e.isCapturingCamera !== this.snapshot.isCapturingCamera ||
                    e.isCapturingMicrophone !==
                      this.snapshot.isCapturingMicrophone ||
                    e.isCapturingUserMedia !==
                      this.snapshot.isCapturingUserMedia) &&
                    ((this.hasLiveSnapshot = !0), this.#t()),
                  e.title === t.snapshot.title && e.url === t.snapshot.url)
                )
                  break;
                let n = this.request.durableRoute,
                  r = Be(n?.params);
                this.detachedWindows
                  .updateTab(
                    t.snapshot.title || t.snapshot.url,
                    n == null || r == null
                      ? n
                      : { ...n, params: { ...r, restoreUrl: t.snapshot.url } },
                  )
                  .catch(() => {});
                break;
              }
              case `close-browser-tab`:
                this.detachedWindows.close().catch(() => {});
                break;
              case `browser-sidebar-browser-use-state`:
                ((this.isAgentControllingBrowser = t.isActive),
                  this.controls.updateIsBrowserUseActive(t.isActive),
                  this.host.setBrowserUseActive(t.isActive),
                  this.sync());
                break;
              case `browser-sidebar-browser-use-page-released`:
                ((this.isAgentControllingBrowser = !1),
                  this.controls.updateIsBrowserUseActive(!1),
                  this.host.releaseBrowserUse(),
                  this.sync());
                break;
              case `browser-sidebar-browser-use-viewport`:
                if (
                  (this.host.setBrowserUseViewportSize(t.viewportSize),
                  t.viewportSize == null)
                )
                  this.setDeviceToolbarState({
                    ...this.deviceToolbarTabState.toolbarState,
                    isEnabled: !1,
                  });
                else {
                  let e = {
                    width: o(t.viewportSize.width),
                    height: j(t.viewportSize.height),
                  };
                  this.setDeviceToolbarState({
                    ...this.deviceToolbarTabState.toolbarState,
                    ...e,
                    presetId: ze,
                    isEnabled: !0,
                  });
                }
                break;
              case `browser-sidebar-browser-use-capture-surface`:
                this.host.setBrowserUseCaptureSurfaceSize(t.surfaceSize);
                break;
              case `browser-sidebar-tab-capture-state`:
                this.host.setTabCaptureActive(t.isActive);
                break;
              case `browser-sidebar-destroy-webview`:
                this.host.shouldDestroyForHostRequest(t) &&
                  (this.dispose(),
                  Ee.postMessage({
                    type: `browser-sidebar-webview-destroyed`,
                    conversationId: n.conversationId,
                    browserTabId: n.browserTabId,
                    reason: t.reason,
                    teardownId: t.teardownId,
                  }),
                  this.detachedWindows.close().catch(() => {}));
                break;
              case `browser-sidebar-browser-use-cursor-state`:
                ((this.cursor = t), this.#e());
                break;
              case `browser-sidebar-usage`:
                if (t.kind !== `navigated`) {
                  this.toolbarService
                    .recordBrowserAnnotationFeature(t)
                    .catch(() => {});
                  break;
                }
                this.toolbarService
                  .recordBrowserNavigation({
                    initiator: t.initiator,
                    panelTarget: n.panelTarget,
                    source: t.source,
                    urlKind: t.urlKind,
                  })
                  .catch(() => {});
                break;
              case `browser-sidebar-screenshot-copied`:
                this.controls.reportScreenshotResult(!0);
                break;
              case `browser-sidebar-screenshot-copy-failed`:
                this.controls.reportScreenshotResult(!1);
                break;
              case `browser-sidebar-command`:
              case `browser-sidebar-find-state`:
                break;
              case `browser-sidebar-comment-overlay-insert-text`:
              case `browser-sidebar-comment-overlay-session`:
              case `browser-sidebar-direct-comment`:
              case `browser-sidebar-floating-composer-reveal`:
              case `browser-sidebar-image-attachment`:
              case `browser-sidebar-image-drag-state`:
                this.toolbarService
                  .forwardBrowserAnnotationMessage(t)
                  .catch(() => {});
            }
        };
      }));
  }))();
}
Rn();
export { Fn as mountDetachedBrowserPage };
//# sourceMappingURL=page-2be9ee6e7b46.js.map
