import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Ag as n,
  D$ as r,
  HMt as i,
  O5t as a,
  Oin as o,
  P$ as s,
  P8t as c,
  Pg as l,
  QMt as u,
  Qh as d,
  Rin as f,
  WMt as p,
  ZRt as m,
  c2t as h,
  cE as g,
  cfn as _,
  dwt as v,
  eA as y,
  eg as b,
  eln as x,
  f7t as ee,
  g2t as S,
  kg as C,
  lE as te,
  m7t as ne,
  nzt as w,
  p2t as T,
  p8t as E,
  s2t as D,
  sfn as O,
  tNt as re,
  tg as ie,
  vYt as k,
} from "./app-shared-122c56612a72.js";
import {
  ALn as A,
  Cg as j,
  F2t as M,
  P2t as N,
  Qt as P,
  Zin as F,
  Zt as ae,
  _In as I,
  _Ln as L,
  _Ut as R,
  fat as oe,
  frt as z,
  gI as B,
  gIn as V,
  gUt as H,
  hI as U,
  pat as W,
  ran as G,
  urt as K,
  vLn as q,
  wI as J,
  wLn as se,
  wg as ce,
} from "./app-initial-69cd8dbddec5.js";
import { i as le, n as ue, r as de, t as fe } from "./popup-c3109b95668a.js";
function pe(
  e,
  {
    browserTabId: t,
    composerController: n,
    composerId: r,
    conversationId: i,
    match: a,
  },
) {
  let o = h.safeParse({
    browserId: i,
    pluginId: D.browser,
    snapshot: {
      title: a.description || a.contents || a.destinationURL,
      url: a.destinationURL,
    },
    source: `iab`,
    tabId: t,
  });
  if (!o.success) return null;
  let s = { ...o.data, faviconUrl: a.faviconDataURL },
    c = T(o.data),
    l = z(e, {
      browserConversationId: i,
      browserTabId: t,
      initialUrl: a.destinationURL,
      initiator: `address_bar`,
      source: `search`,
    });
  if (l == null) return null;
  (e.set(A, `full`),
    e.set(q, !0),
    e.set(J, !0),
    B(e, { prefersReducedMotion: !0 }),
    e.set(I, l),
    se(e, `main`),
    F(r));
  let u = null,
    d = !1,
    f = () => {
      if (u == null) return;
      if (n.view.isDestroyed) {
        u?.();
        return;
      }
      let e = H.getSnapshot(i, l);
      if (e == null) {
        H.getExistingBrowserStorageId(i, l) ?? u?.();
        return;
      }
      if (e.isLoading || e.isWaitingForResponse) return;
      if (
        e.tabType !== E.WEB ||
        e.url.length === 0 ||
        e.url === `about:blank`
      ) {
        u?.();
        return;
      }
      if (
        e.title.trim().length === 0 ||
        (e.title === `New tab` && s.snapshot.title !== `New tab`)
      )
        return;
      let t = h.safeParse({
        ...o.data,
        snapshot: { title: e.title, url: e.url },
      });
      if (!t.success) {
        u?.();
        return;
      }
      n.updateBrowserAutocompleteMention({
        ...t.data,
        faviconUrl: S(e.faviconUrl) ?? s.faviconUrl,
      }) && u?.();
    },
    p = H.subscribe(f),
    m = N(n.view, (e) => {
      if (!e) return;
      let t = !1;
      (n.view.state.doc.descendants((e) =>
        e.type.name === `browserTabMention` && e.attrs.path === c
          ? ((t = !0), !1)
          : !0,
      ),
        t ? (d = !0) : d && u?.());
    }),
    g = window.setTimeout(() => {
      u?.();
    }, Y);
  return (
    (u = n.trackBrowserAutocompleteMentionMetadata(() => {
      (window.clearTimeout(g), p(), m(), (u = null));
    })),
    queueMicrotask(f),
    s
  );
}
var Y;
function me() {
  return (me = e(() => {
    (v(), k(), L(), R(), K(), G(), M(), V(), U(), (Y = 3e4));
  }))();
}
function he(e) {
  let n = (0, X.c)(6),
    {
      browserConversationId: r,
      composerId: i,
      composerController: a,
      placement: o,
      suggestionState: s,
    } = e,
    c = o === void 0 ? `top` : o,
    l = t?.browserAutocomplete,
    u = p(`2002769348`);
  if (
    l == null ||
    r == null ||
    !s.active ||
    s.kind !== `browser-autocomplete` ||
    (s.query.length === 0 && !u)
  )
    return null;
  let d;
  return (
    n[0] !== r || n[1] !== a || n[2] !== i || n[3] !== c || n[4] !== s
      ? ((d = (0, Q.jsx)(j, {
          name: `browser.in-app`,
          children: (0, Q.jsx)(
            ge,
            {
              autocompleteService: l,
              browserConversationId: r,
              composerId: i,
              composerController: a,
              placement: c,
              suggestionState: s,
            },
            r,
          ),
        })),
        (n[0] = r),
        (n[1] = a),
        (n[2] = i),
        (n[3] = c),
        (n[4] = s),
        (n[5] = d))
      : (d = n[5]),
    d
  );
}
function ge(e) {
  let t = (0, X.c)(68),
    {
      autocompleteService: i,
      browserConversationId: o,
      composerId: s,
      composerController: c,
      placement: l,
      suggestionState: u,
    } = e,
    p = ne(r),
    m = f(),
    [h] = (0, Z.useState)(ve),
    [g] = (0, Z.useState)(_e),
    _;
  t[0] !== h ||
  t[1] !== o ||
  t[2] !== g ||
  t[3] !== c ||
  t[4] !== s ||
  t[5] !== p
    ? ((_ = (e, t) => {
        let r = d.getState(c.view.state);
        if (r == null) return !1;
        h.stop(`interaction`, !0);
        let i = pe(p, {
          browserTabId: g,
          composerController: c,
          composerId: s,
          conversationId: o,
          match: e,
        });
        return (
          i != null &&
          (p.get(w).logProductEvent(C, {
            action: n.CODEX_BROWSER_INTERACTIONS_ADDRESS_SHORTCUT_ACTION_OPENED,
            selectionMethod: t === `suggestion_click` ? `click` : `keyboard`,
          }),
          c.insertBrowserTabMention(i, r),
          !0)
        );
      }),
      (t[0] = h),
      (t[1] = o),
      (t[2] = g),
      (t[3] = c),
      (t[4] = s),
      (t[5] = p),
      (t[6] = _))
    : (_ = t[6]);
  let v = te(_),
    y;
  t[7] !== i || t[8] !== o || t[9] !== g || t[10] !== p || t[11] !== v
    ? ((y = () => [
        oe(p, i, {
          getRequestContext: () => ({
            browserTabId: g,
            conversationId: a(o),
            surface: `composer`,
          }),
          allowDeletion: !1,
          onSelect: v,
        }),
      ]),
      (t[7] = i),
      (t[8] = o),
      (t[9] = g),
      (t[10] = p),
      (t[11] = v),
      (t[12] = y))
    : (y = t[12]);
  let [b] = (0, Z.useState)(y),
    x;
  t[13] !== h || t[14] !== c || t[15] !== p || t[16] !== b
    ? ((x = (e) => {
        let t = null,
          n = () => {
            let e = d.getState(c.view.state),
              n = c.getBrowserAutocompleteRuntime();
            if (e?.active !== !0 || e.kind !== `browser-autocomplete`) {
              n != null && $.delete(n);
              return;
            }
            if (e.query !== t) {
              if (
                ((t = e.query),
                t.length === 0 &&
                  p
                    .get(re)
                    ?.checkGate(`2002769348`, { disableExposureLog: !0 }) !==
                    !0)
              ) {
                h.stop(`clobbered`, !1);
                return;
              }
              h.start(
                {
                  preventInlineAutocomplete: !0,
                  selectionEnd: t.length,
                  selectionStart: t.length,
                  value: t,
                },
                b,
              );
            }
          },
          r = h.subscribe(e, b),
          i = N(c.view, n);
        return (
          n(),
          () => {
            (i(), r(), h.stop(`interaction`, !0));
          }
        );
      }),
      (t[13] = h),
      (t[14] = c),
      (t[15] = p),
      (t[16] = b),
      (t[17] = x))
    : (x = t[17]);
  let ee = x,
    S;
  t[18] !== h || t[19] !== b
    ? ((S = () => h.getSnapshot(b)), (t[18] = h), (t[19] = b), (t[20] = S))
    : (S = t[20]);
  let T = (0, Z.useSyncExternalStore)(ee, S),
    {
      displayedSelectedIndex: E,
      suggestions: D,
      selectedIndex: O,
      isSelectedSuggestionMissing: k,
      isPending: A,
    } = T,
    j = E < 0 && D.length > 0 && !k ? 0 : E,
    M = `composer-browser-address-suggestions-${g}`,
    P = j < 0 ? null : `${M}-option-${j}`,
    F,
    I;
  (t[21] !== P ||
  t[22] !== c ||
  t[23] !== M ||
  t[24] !== p ||
  t[25] !== D.length
    ? ((F = () => {
        let e = c.getBrowserAutocompleteRuntime();
        D.length > 0 &&
          e != null &&
          !$.has(e) &&
          ($.add(e),
          p.get(w).logProductEvent(C, {
            action:
              n.CODEX_BROWSER_INTERACTIONS_ADDRESS_SHORTCUT_ACTION_ACTIVATED,
          }));
        let t = c.view.dom,
          r = new Map([
            [`role`, t.getAttribute(`role`)],
            [`aria-autocomplete`, t.getAttribute(`aria-autocomplete`)],
            [`aria-controls`, t.getAttribute(`aria-controls`)],
            [`aria-expanded`, t.getAttribute(`aria-expanded`)],
            [`aria-activedescendant`, t.getAttribute(`aria-activedescendant`)],
          ]);
        return (
          t.setAttribute(`role`, `combobox`),
          t.setAttribute(`aria-autocomplete`, `list`),
          t.setAttribute(`aria-expanded`, String(D.length > 0)),
          D.length > 0
            ? t.setAttribute(`aria-controls`, M)
            : t.removeAttribute(`aria-controls`),
          P == null
            ? t.removeAttribute(`aria-activedescendant`)
            : t.setAttribute(`aria-activedescendant`, P),
          () => {
            for (let [e, n] of r)
              n == null ? t.removeAttribute(e) : t.setAttribute(e, n);
          }
        );
      }),
      (I = [P, c, M, p, D.length]),
      (t[21] = P),
      (t[22] = c),
      (t[23] = M),
      (t[24] = p),
      (t[25] = D.length),
      (t[26] = F),
      (t[27] = I))
    : ((F = t[26]), (I = t[27])),
    (0, Z.useLayoutEffect)(F, I));
  let L;
  t[28] !== h || t[29] !== j || t[30] !== D
    ? ((L = (e) => {
        if (
          !ie(e) ||
          e.kind !== `browser-autocomplete` ||
          e.type !== `submit` ||
          e.action !== `insert-mention`
        )
          return;
        let t = D[j];
        t != null && h.acceptSuggestion(t.id, `suggestion_keyboard`);
      }),
      (t[28] = h),
      (t[29] = j),
      (t[30] = D),
      (t[31] = L))
    : (L = t[31]);
  let R = (0, Z.useEffectEvent)(L),
    z;
  t[32] !== c || t[33] !== R || t[34] !== A || t[35] !== D.length
    ? ((z = () => {
        let e = (e) => {
          A ||
            D.length === 0 ||
            (c.consumeBrowserAutocompleteSubmission(), R(e));
        };
        c.eventEmitter.addListener(`composer-suggestion-ui-event`, e);
        let t =
          A || D.length === 0 ? null : c.consumeBrowserAutocompleteSubmission();
        return (
          t != null && R(t),
          () => {
            c.eventEmitter.removeListener(`composer-suggestion-ui-event`, e);
          }
        );
      }),
      (t[32] = c),
      (t[33] = R),
      (t[34] = A),
      (t[35] = D.length),
      (t[36] = z))
    : (z = t[36]);
  let B;
  (t[37] !== c || t[38] !== A || t[39] !== D.length
    ? ((B = [c, A, D.length]),
      (t[37] = c),
      (t[38] = A),
      (t[39] = D.length),
      (t[40] = B))
    : (B = t[40]),
    (0, Z.useEffect)(z, B));
  let V;
  t[41] !== h ||
  t[42] !== c ||
  t[43] !== j ||
  t[44] !== A ||
  t[45] !== M ||
  t[46] !== O ||
  t[47] !== u ||
  t[48] !== D
    ? ((V = (e) => {
        if (e.isComposing || D.length === 0) return;
        if (
          e.key === `Enter` &&
          u.query.length === 0 &&
          !e.altKey &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.shiftKey
        ) {
          let t = D[j];
          t != null &&
            (e.preventDefault(),
            e.stopPropagation(),
            A
              ? c.queueBrowserAutocompleteSubmission({
                  action: `insert-mention`,
                  kind: `browser-autocomplete`,
                  type: `submit`,
                })
              : h.acceptSuggestion(t.id, `suggestion_keyboard`));
          return;
        }
        if (e.key !== `ArrowDown` && e.key !== `ArrowUp`) return;
        (e.preventDefault(), e.stopPropagation());
        let t = e.key === `ArrowDown` ? 1 : -1;
        (O < 0 && j >= 0 && h.moveSelection(1),
          h.moveSelection(t),
          requestAnimationFrame(() => {
            let e = h.getSnapshot().selectedIndex,
              t = `${M}-option-${e}`;
            document.getElementById(t)?.scrollIntoView?.({ block: `nearest` });
          }));
      }),
      (t[41] = h),
      (t[42] = c),
      (t[43] = j),
      (t[44] = A),
      (t[45] = M),
      (t[46] = O),
      (t[47] = u),
      (t[48] = D),
      (t[49] = V))
    : (V = t[49]);
  let H = (0, Z.useEffectEvent)(V),
    U;
  t[50] !== c.view.dom || t[51] !== H
    ? ((U = () => {
        let e = c.view.dom,
          t = (e) => {
            H(e);
          };
        return (
          e.addEventListener(`keydown`, t, !0),
          () => {
            e.removeEventListener(`keydown`, t, !0);
          }
        );
      }),
      (t[50] = c.view.dom),
      (t[51] = H),
      (t[52] = U))
    : (U = t[52]);
  let W;
  if (
    (t[53] === c ? (W = t[54]) : ((W = [c]), (t[53] = c), (t[54] = W)),
    (0, Z.useEffect)(U, W),
    D.length === 0)
  )
    return null;
  let G;
  t[55] === m
    ? (G = t[56])
    : ((G = m.formatMessage({
        id: `thread.browser.addressSuggestions`,
        defaultMessage: `Address suggestions`,
        description: `Accessible label for browser address bar suggestions`,
      })),
      (t[55] = m),
      (t[56] = G));
  let K;
  t[57] === h
    ? (K = t[58])
    : ((K = (e) => {
        h.acceptSuggestion(e.id, `suggestion_click`);
      }),
      (t[57] = h),
      (t[58] = K));
  let q;
  t[59] !== T.suggestions ||
  t[60] !== j ||
  t[61] !== M ||
  t[62] !== G ||
  t[63] !== K
    ? ((q = (0, Q.jsx)(fe, {
        label: G,
        listboxId: M,
        suggestions: T.suggestions,
        selectedIndex: j,
        onSelect: K,
      })),
      (t[59] = T.suggestions),
      (t[60] = j),
      (t[61] = M),
      (t[62] = G),
      (t[63] = K),
      (t[64] = q))
    : (q = t[64]);
  let J;
  return (
    t[65] !== l || t[66] !== q
      ? ((J = (0, Q.jsx)(ae, {
          isActive: !0,
          placement: l,
          spacing: `compact`,
          children: q,
        })),
        (t[65] = l),
        (t[66] = q),
        (t[67] = J))
      : (J = t[67]),
    J
  );
}
function _e() {
  return c(crypto.randomUUID());
}
function ve() {
  return new de();
}
var X, Z, Q, $;
function ye() {
  return (ye = e(() => {
    ((X = O()),
      l(),
      ee(),
      k(),
      (Z = _()),
      o(),
      le(),
      ue(),
      ce(),
      P(),
      b(),
      M(),
      m(),
      y(),
      s(),
      i(),
      u(),
      g(),
      W(),
      me(),
      (Q = x()),
      ($ = new WeakSet()));
  }))();
}
ye();
export { he as BrowserAddressSuggestionOverlay };
//# sourceMappingURL=browser-address-suggestion-overlay-7f538fa2ee1e.js.map
