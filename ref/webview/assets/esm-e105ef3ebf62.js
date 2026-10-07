import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  let t = {};
  return (
    `tenant` in e && (t.tenant = e.tenant),
    `components` in e &&
      (t.components = A(e.components).reduce(
        (e, [t, i]) => ((e[t] = n(i) ? r(i) : i), e),
        {},
      )),
    t
  );
}
function n(e) {
  return j(e).some((e) => xe.includes(e));
}
function r(e) {
  return Se(k(e).flatMap((e) => A(e)));
}
function i(e) {
  try {
    let t = JSON.parse(e ?? ``),
      n = {};
    return (
      `theme` in t && (n.tenant = t.theme),
      `components` in t && (n.components = t.components),
      n
    );
  } catch {
    return {};
  }
}
function a(e) {
  return typeof e == `function`;
}
function o(e) {
  return e
    .split(`-`)
    .map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase())
    .join(``);
}
function s(e) {
  return e
    .split(`-`)
    .map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase())
    .join(` `);
}
function c({ from: e, to: t }) {
  return `${e} widget name is deprecated. It will be removed in a future version. Please update your web component to point to ${t} instead.`;
}
function l() {
  var e,
    t,
    n = class extends HTMLElement {
      constructor() {
        (super(...arguments),
          E(this, e),
          C(this, `formElement`),
          C(this, `iFrameElement`),
          C(this, `context`, {}),
          C(this, `services`, {}));
      }
      defineContext(n) {
        let {
          type: r = n,
          environment: i = `PRODUCTION`,
          product_config_id: a = ``,
          version: o = `latest`,
          customer_id: s = ``,
          token: c,
        } = O(this, e, t).call(this);
        ((this.context = {
          authId: null,
          widgetName: r,
          version: o,
          environment: i,
          product_config_id: a,
          customer_id: s,
          instanceId: crypto.randomUUID(),
          baseUrl: Ge[i.toUpperCase()],
          sessionId: `${new We().id}`,
          authToken: c,
        }),
          this.removeAttribute(`token`));
      }
      defineWidgetService() {
        let e = {
            dispatchEvent: this.dispatchEvent.bind(this),
            context: this.context,
            appearanceAttribute: this.getAttribute(`appearance`),
          },
          t = `${o(this.context.widgetName)}Service`,
          n = a(K[t]) ? new K[t](e) : new N(e);
        this.services[this.context.widgetName] = n;
      }
      setAuthId(e) {
        var t, n;
        ((this.context.authId = e),
          (n = (t = this.services[this.context.widgetName]).setAuthId) ==
            null || n.call(t, e));
      }
    };
  return (
    (e = new WeakSet()),
    (t = function () {
      let e = [...Ke];
      return Object.fromEntries(
        Array.from(this.attributes)
          .filter(({ nodeName: t }) => e.includes(t))
          .map(({ nodeName: e, value: t }) => [e, t]),
      );
    }),
    n
  );
}
function u() {
  $ &&= (clearInterval($), null);
}
function d() {
  var e;
  let t = Z.shift();
  if (!t) {
    u();
    return;
  }
  ((e = Q.get(t)) == null || e.resubmitForm(), Z.length === 0 && u());
}
function f() {
  $ ||= setInterval(d, qe);
}
function p(e) {
  Q.set(e.context.instanceId, e);
}
function m(e) {
  Q.delete(e);
  for (let t = Z.length - 1; t >= 0; t--) Z[t] === e && Z.splice(t, 1);
  Z.length === 0 && u();
}
function h(e) {
  (Z.includes(e) || Z.push(e), f());
}
function g() {
  var e,
    t,
    n,
    r,
    i,
    a = class extends l() {
      constructor() {
        (super(...arguments),
          E(this, t),
          C(this, `sentReady`, !1),
          E(this, e, null));
      }
      initEventListener() {
        T(this, e) ||
          (D(this, e, (e) => O(this, t, n).call(this, e)),
          window == null || window.addEventListener(`message`, T(this, e)));
      }
      removeMessageEventListener() {
        T(this, e) &&
          (window == null || window.removeEventListener(`message`, T(this, e)),
          D(this, e, null));
      }
      fireLoadEvent() {
        let { GLOBAL_EVENT: e, ON_LOAD: t } = P,
          n = {
            detail: {
              tagName: this.context.widgetName,
              eventName: t,
              eventCategory: ``,
              eventType: `INFO`,
              trackingId: this.context.instanceId,
              sessionId: this.context.sessionId,
              timestamp: new Date().toUTCString(),
            },
          };
        (this.dispatchEvent(new CustomEvent(t, n)),
          document.dispatchEvent(new CustomEvent(e, n)),
          this.getAttribute(`debug`) === `true` &&
            console.log(`[Embedded Experience Debug]`, n.detail));
      }
      fireAuthErrorEvent() {
        let { GLOBAL_EVENT: e, ON_ERROR: t } = P,
          n = {
            id: null,
            widget: this.context.widgetName,
            event_code: W.ON_ERROR,
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            data: { message: `Unable to authenticate iFrame`, status: 401 },
          };
        (this.dispatchEvent(new CustomEvent(t, { detail: n })),
          document.dispatchEvent(new CustomEvent(e, { detail: n })));
      }
    };
  return (
    (e = new WeakMap()),
    (t = new WeakSet()),
    (n = function (e) {
      var n, a, o, s, c, l;
      let {
          widgetName: u,
          authId: d,
          instanceId: f,
          sessionId: p,
        } = this.context,
        m = new H({
          authId: d ?? `null`,
          instanceId: f,
          sessionId: p,
          widgetName: u,
          messageEvent: e,
        });
      if (
        (m.parseMessageData()?.data?.action === P.ON_RELOAD_IFRAME_EVENT &&
          h(this.context.instanceId),
        m.isMatch())
      ) {
        let e = m.getEventCode();
        switch (m.getEventCategory()) {
          case W.ANALYTICS: {
            let t = m.parseMessageData(),
              r = { ...t, eventName: e, eventCategory: `` };
            ((a = (n = this.services[u]).onAnalyticsEvent) == null ||
              a.call(n, t),
              document.dispatchEvent(
                new CustomEvent(P.GLOBAL_EVENT, { detail: r }),
              ),
              this.getAttribute(`debug`) === `true` &&
                console.log(`[Embedded Experience Debug]`, r));
            break;
          }
        }
        switch (e) {
          case W.ON_READY: {
            let e = m.toReadyEvent();
            (this.sentReady ||
              (this.dispatchEvent(e),
              document.dispatchEvent(
                new CustomEvent(P.GLOBAL_EVENT, { detail: e.detail }),
              )),
              this.getAttribute(`debug`) === `true` &&
                console.log(`[Embedded Experience Debug]`, e.detail));
            break;
          }
          case W.ON_ERROR: {
            let e = m.toErrorEvent();
            (this.dispatchEvent(e),
              document.dispatchEvent(
                new CustomEvent(P.GLOBAL_EVENT, { detail: e.detail }),
              ),
              this.getAttribute(`debug`) === `true` &&
                console.log(`[Embedded Experience Debug]`, e.detail));
            break;
          }
          case W.ON_RESIZE: {
            let e = m.parseMessageData();
            O(this, t, r).call(this, e);
            break;
          }
          case W.STYLES_REQUEST:
            O(this, t, i).call(this);
            break;
          case W.MONITORING: {
            let e = m.parseMessageData();
            (s = (o = this.services[u]).onMonitoringEvent) == null ||
              s.call(o, e);
            break;
          }
          case W.UI: {
            let e = m.parseMessageData();
            ((l = (c = this.services[u]).onUIEvent) == null || l.call(c, e),
              document.dispatchEvent(
                new CustomEvent(P.GLOBAL_EVENT, { detail: e }),
              ),
              this.getAttribute(`debug`) === `true` &&
                console.log(`[Embedded Experience Debug]`, e));
            break;
          }
        }
      }
    }),
    (r = function (e) {
      if (e.data.height) {
        let t = e.data.height + 20,
          n = `height: ${t}px; width: 100%; overflow: auto;`;
        (this.iFrameElement.setAttribute(`width`, `100%`),
          this.iFrameElement.setAttribute(`height`, `${t}px`),
          this.iFrameElement.setAttribute(`style`, n),
          (this.style.height = `${t}px`),
          (this.style.width = `100%`));
      }
    }),
    (i = function () {
      var e;
      (e = this.iFrameElement.contentWindow) == null ||
        e.postMessage(
          JSON.stringify({
            id: this.context.authId ?? `null`,
            event_code: W.STYLES_RESPONSE,
            widget: this.context.widgetName,
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            data: JSON.stringify(
              this.services[this.context.widgetName].getComponentTheme(),
            ),
          }),
          `*`,
        );
    }),
    a
  );
}
function _() {
  var e,
    t,
    n,
    r = class extends g() {
      constructor() {
        (super(...arguments), E(this, e));
      }
      async instantiateIFrame() {
        (this.initEventListener(),
          await O(this, e, t).call(this),
          await O(this, e, n).call(this));
      }
      resubmitForm() {
        let {
            widgetName: e,
            baseUrl: t,
            version: n,
            environment: r,
            product_config_id: i,
            authToken: a,
            instanceId: o,
            sessionId: s,
          } = this.context,
          c = document.createElement(`form`);
        ((c.method = `POST`),
          (c.action = `${t}/${X.RENDER}/${e}`),
          (c.target = `${e}-frame-${o}`),
          (c.style.display = `none`));
        let l = {
          version: n,
          type: e,
          environment: r,
          product_config_id: i,
          customer_id: `null`,
          instanceId: o,
          sessionId: s,
          token: a,
        };
        for (let [e, t] of Object.entries(l)) {
          let n = document.createElement(`input`);
          ((n.type = `hidden`),
            (n.name = e),
            (n.value = t ?? ``),
            c.appendChild(n));
        }
        (this.appendChild(c), c.requestSubmit(), this.removeChild(c));
      }
    };
  return (
    (e = new WeakSet()),
    (t = async function () {
      let { widgetName: e, baseUrl: t } = this.context;
      ((this.formElement = document.createElement(`form`)),
        (this.formElement.method = `POST`),
        (this.formElement.action = `${t}/${X.RENDER}/${e}`),
        (this.formElement.target = `${e}-frame-${this.context.instanceId}`),
        this.appendChild(this.formElement));
      let n = {
        version: this.context.version,
        type: this.context.widgetName,
        environment: this.context.environment,
        product_config_id: this.context.product_config_id,
        customer_id: `null`,
        instanceId: this.context.instanceId,
        sessionId: this.context.sessionId,
        token: this.context.authToken,
      };
      for (let [e, t] of Object.entries(n)) {
        let n = document.createElement(`input`);
        ((n.type = `hidden`),
          (n.name = e),
          (n.value = t ?? ``),
          this.formElement.appendChild(n));
      }
    }),
    (n = async function () {
      this.iFrameElement = document.createElement(`iframe`);
      let e = {
        sandbox: `allow-scripts allow-same-origin allow-forms`,
        unselectable: `on`,
        frameborder: `0`,
        style: `width: 100%; height: 225px; overflow: auto;`,
        name: `${this.context.widgetName}-frame-${this.context.instanceId}`,
        id: `${this.context.widgetName}-frame-${this.context.instanceId}`,
        title: `${s(this.context.widgetName)} ${this.context.instanceId}`,
        loading: `lazy`,
      };
      for (let [t, n] of Object.entries(e))
        this.iFrameElement.setAttribute(t, n);
      let t = this.getAttribute(`height`),
        n = this.getAttribute(`width`),
        r = this.iFrameElement.getAttribute(`style`);
      if (t) {
        let e = `${r} height: ${t};`;
        this.iFrameElement.setAttribute(`style`, e);
      }
      if (n) {
        let e = `${r} width: ${n};`;
        this.iFrameElement.setAttribute(`style`, e);
      }
      (this.appendChild(this.iFrameElement),
        await new Promise((e) => setTimeout(e, 0)),
        this.formElement.requestSubmit(),
        this.removeChild(this.formElement));
    }),
    r
  );
}
function v(e) {
  var t,
    n,
    r,
    i = class extends _() {
      constructor() {
        (super(...arguments), E(this, t));
      }
      async connectedCallback() {
        (this.defineContext(e),
          this.defineWidgetService(),
          p(this),
          O(this, t, n).call(this),
          await this.instantiateIFrame(),
          this.fireLoadEvent(),
          O(this, t, r).call(this));
      }
      disconnectedCallback() {
        (this.removeMessageEventListener(), m(this.context.instanceId));
      }
    };
  return (
    (t = new WeakSet()),
    (n = function () {
      ((this.style.position = `relative`), (this.style.display = `block`));
    }),
    (r = function () {
      var e, t;
      let { widgetName: n } = this.context;
      (t = (e = this.services[n]).onComponentConnected) == null || t.call(e);
    }),
    i
  );
}
function y() {
  if (typeof window < `u`) {
    let e = `embedded-experience`;
    customElements.get(e) || customElements.define(e, v());
  }
}
function b() {
  if (typeof window < `u`) {
    let e = `credit-score-factors`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function x() {
  if (typeof window < `u`) {
    let e = `credit-score-gauge`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function ee() {
  if (typeof window < `u`) {
    let e = `credit-score-history`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function te() {
  if (typeof window < `u`) {
    let e = `credit-score-tracker-table`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function ne() {
  if (typeof window < `u`) {
    let e = `credit-score-bar`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function re() {
  if (typeof window < `u`) {
    let e = `credit-score-ingredients`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function ie() {
  if (typeof window < `u`) {
    let e = `credit-snapshot-ingredients`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function ae() {
  if (typeof window < `u`) {
    let e = `credit-score-planner`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function oe() {
  if (typeof window < `u`) {
    let e = `credit-score-simulator`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function se() {
  if (typeof window < `u`) {
    let e = `credit-score-tracker`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function ce() {
  if (typeof window < `u`) {
    let e = `credit-score-tracker-graph`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function le() {
  if (typeof window < `u`) {
    let e = `credit-score-attributes`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function ue() {
  if (typeof window < `u`) {
    let e = `credit-snapshot-attributes`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function de() {
  if (typeof window < `u`) {
    let e = `credit-report`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function fe() {
  if (typeof window < `u`) {
    let e = `alert-center`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function pe() {
  if (typeof window < `u`) {
    let e = `digital-identity-manager`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function me() {
  if (typeof window < `u`) {
    let e = `identity-health-score`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function he() {
  if (typeof window < `u`) {
    let e = `offers-launcher`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function ge() {
  if (typeof window < `u`) {
    let e = `offers-browser`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function _e() {
  if (typeof window < `u`) {
    let e = `credit-lock-unlock`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
function ve() {
  if (typeof window < `u`) {
    let e = `identity-verification`;
    customElements.get(e) || customElements.define(e, v(e));
  }
}
var ye,
  S,
  be,
  C,
  w,
  T,
  E,
  D,
  O,
  xe,
  Se,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  Ce,
  U,
  we,
  W,
  Te,
  Ee,
  De,
  Oe,
  G,
  ke,
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He,
  K,
  q,
  J,
  Y,
  Ue,
  We,
  Ge,
  X,
  Ke,
  qe,
  Z,
  Q,
  $;
function Je() {
  return (Je = e(() => {
    ((ye = Object.defineProperty),
      (S = (e) => {
        throw TypeError(e);
      }),
      (be = (e, t, n) =>
        t in e
          ? ye(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: n,
            })
          : (e[t] = n)),
      (C = (e, t, n) => be(e, typeof t == `symbol` ? t : t + ``, n)),
      (w = (e, t, n) => t.has(e) || S(`Cannot ` + n)),
      (T = (e, t, n) => (
        w(e, t, `read from private field`),
        n ? n.call(e) : t.get(e)
      )),
      (E = (e, t, n) =>
        t.has(e)
          ? S(`Cannot add the same private member more than once`)
          : t instanceof WeakSet
            ? t.add(e)
            : t.set(e, n)),
      (D = (e, t, n, r) => (
        w(e, t, `write to private field`),
        r ? r.call(e, n) : t.set(e, n),
        n
      )),
      (O = (e, t, n) => (w(e, t, `access private method`), n)),
      (xe = [`content`, `styles`, `layout`]),
      ({ fromEntries: Se, values: k, entries: A, keys: j } = Object),
      (M = class {
        constructor(e) {
          (C(this, `theme`),
            C(this, `context`),
            C(this, `dispatchEvent`),
            (this.context = e.context),
            (this.dispatchEvent = e.dispatchEvent),
            (this.theme = i(e.appearanceAttribute)));
        }
        setAuthId(e) {
          this.context.authId = e;
        }
      }),
      (N = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onComponentConnected`),
            C(this, `onUIEvent`),
            C(this, `onAnalyticsEvent`),
            C(this, `onMonitoringEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
      }),
      (P = {
        GLOBAL_EVENT: `embedded-experience-event`,
        ON_LOAD: `on-load`,
        ON_ERROR: `on-error`,
        ON_READY: `on-ready`,
        ON_UPGRADE_CLICKED: `on-upgrade-clicked`,
        ON_BROKER_ACTION: `on-broker-action-required`,
        MONITORING_UPSELL_CLICKED: `on-monitoring-upsell-clicked`,
        PASSWORD_MANAGER_UPSELL_CLICKED: `on-password-manager-upsell-clicked`,
        SAFE_BROWSER_UPSELL_CLICKED: `on-safe-browser-upsell-clicked`,
        VPN_UPSELL_CLICKED: `on-vpn-upsell-clicked`,
        MAIN_UPSELL_CLICKED: `on-main-upsell-clicked`,
        ON_CREDIT_REFRESH_ERROR: `on-credit-refresh-error`,
        ON_NO_REPORT_EVENT: `on-no-report-event`,
        ON_NO_SCORE_EVENT: `on-no-score-event`,
        ON_EXCLUSION_SCORE_EVENT: `on-exclusion-score-event`,
        ON_EXCLUSION_SCORE_EVENT_EXPERIAN: `on-exclusion-score-event-experian`,
        ON_EXCLUSION_SCORE_EVENT_EQUIFAX: `on-exclusion-score-event-equifax`,
        ON_EXCLUSION_SCORE_EVENT_TRANSUNION: `on-exclusion-score-event-transunion`,
        ON_INGREDIENTS_SEE_DETAILS_CLICKED: `on-ingredients-see-details-clicked`,
        ON_INGREDIENTS_EXPLORE_OTHER_AREAS_CLICKED: `on-ingredients-explore-other-areas-clicked`,
        ON_NO_SCORE_FACTORS_VIEWED: `on-no-score-factors-viewed`,
        ON_CREDIT_REFRESH_MODAL_EVENT: `on-credit-refresh-modal-event`,
        ON_CREDIT_REFRESH_ERROR_MODAL_EVENT: `on-credit-refresh-error-event`,
        ON_CREDIT_REFRESH_ICON_CLICKED: `on-credit-refresh-icon-clicked`,
        ON_CREDIT_REFRESH_RETRY_MAX_ATTEMPTS: `on-credit-refresh-retry-max-attempts`,
        ON_REPORT_CATEGORY_EXPLORED: `on-credit-report-category-explored`,
        ON_REPORT_TOOLTIP_INTERACTION: `on-credit-report-tooltip-interaction`,
        ON_CLICK_SCORE_MODEL_TOOLTIP: `on-click-score-model-tooltip`,
        ON_SIMULATION_EVENT: `on-simulation-event`,
        ON_ATTRIBUTES_SEE_DETAILS_CLICKED: `on-attributes-see-details-clicked`,
        ON_ATTRIBUTES_EXPLORE_OTHER_AREAS_CLICKED: `on-attributes-explore-other-areas-clicked`,
        ON_TIMEFRAME_CLICKED: `on-time-frame-clicked`,
        ON_SCORE_PLAN_RESET: `on-score-plan-reset`,
        ON_SCORE_PLAN_SET: `on-score-plan-set`,
        ON_SHOW_UNREAD_ALERTS_CLICKED: `on-show-unread-alerts-clicked`,
        ON_LOAD_MORE_CLICKED: `on-load-more-alerts-clicked`,
        ON_NO_ALERTS_EVENT: `on-no-alerts-event`,
        ON_UPSELL_CTA_CLICKED: `on-upsell-cta-clicked`,
        ON_ALERT_CLICKED: `on-alert-clicked`,
        ON_VIEW_CONTRIBUTING_FACTORS_CLICKED: `on-view-contributing-factors-clicked`,
        ON_ACTION_CLICKED: `on-action-clicked`,
        ON_MARK_ACTION_CLICKED: `on-mark-action-clicked`,
        ON_NO_SCAN_RESULTS: `on-no-results-event`,
        ON_LOAD_MORE_DIM_RESULTS: `on-load-more-results-clicked`,
        ON_START_SCAN_CLICKED: `on-start-scan-clicked`,
        ON_DIM_RESULT_CLICKED: `on-result-clicked`,
        ON_OFFERS_NOT_FOUND: `on-offers-not-found`,
        ON_CREDIT_CARD_SCROLLED: `on-credit-card-scrolled`,
        ON_CLICK_APPLY_NOW: `on-click-apply-now`,
        ON_CLICK_VIEW_MORE_DETAILS: `on-click-view-more-details`,
        ON_CLICK_APPLY_NOW_FROM_VIEW_MORE_DETAILS: `on-click-apply-now-from-view-more-details`,
        ON_VIEW_MORE_DETAILS_RATE_AND_FEE_CLICK: `on-view-more-details-rate-and-fee-click`,
        ON_CREDIT_CARD_SUMMARY_RATE_AND_FEE_CLICK: `on-credit-card-summary-rate-and-fee-click`,
        ON_CREDIT_CARD_PRESENTED: `on-credit-card-presented`,
        ON_CLICK_INTRO_BONUS_TOOLTIP: `on-click-intro-bonus-tooltip`,
        ON_CLICK_REWARDS_RATE_TOOLTIP: `on-click-rewards-rate-tooltip`,
        ON_CLICK_PRE_QUAL_TOOLTIP: `on-click-pre-qual-tooltip`,
        ON_CLICK_PRE_QUAL_TOOLTIP_FROM_VIEW_MORE_DETAILS: `on-click-pre-qual-tooltip-from-view-more-details`,
        ON_CLICK_VIEW_MY_OFFERS: `on-click-view-my-offers`,
        ON_CREDIT_FILE_LOCKED: `on-credit-file-locked`,
        ON_CREDIT_FILE_UNLOCKED: `on-credit-file-unlocked`,
        ON_CREDIT_LOCK_UNLOCK_LEARN_MORE_CLICKED: `on-click-learn-more`,
        ON_CREDIT_LOCK_UNLOCK_CUSTOMER_SUPPORT_CLICKED: `on-click-customer-support`,
        ON_CREDIT_LOCK_UNLOCK_TRY_AGAIN_CLICKED: `on-click-try-again`,
        ON_CREDIT_LOCK_UNLOCK_BACK_CLICKED: `on-click-back`,
        ON_RELOAD_IFRAME_EVENT: `on-reload-iframe-event`,
        ON_ACQUISITION_PENDING_ACTIVATION: `on-acquisition-pending-activation`,
        ON_ACQUISITION_DISCLOSURE_START: `on-acquisition-disclosure-start`,
        ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: `on-acquisition-disclosure-accept-clicked`,
        ON_ACQUISITION_AUTH_QUESTIONS_START: `on-acquisition-auth-questions-start`,
        ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: `on-acquisition-auth-questions-submit-clicked`,
        ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: `on-acquisition-auth-questions-success`,
        ON_ACQUISITION_AUTH_QUESTIONS_FAIL: `on-acquisition-auth-questions-fail`,
        ON_ACQUISITION_ACTIVATION_SUCCESS: `on-acquisition-activation-success`,
        ON_IDENTITY_VERIFICATION_CLOSE: `on-close`,
        ON_IDENTITY_VERIFICATION_STATUS_CHANGE: `on-status-change`,
        ON_IDENTITY_VERIFICATION_COMPLETE: `on-verification-complete`,
        ON_EE_NATIVE_WEBVIEW_ANALYTICS: `on-ee-native-webview-analytics`,
      }),
      (H = class {
        constructor({
          widgetName: e,
          messageEvent: t,
          instanceId: n,
          sessionId: r,
        }) {
          (E(this, z),
            E(this, F),
            E(this, I),
            E(this, L),
            E(this, R),
            D(this, R, e),
            D(this, L, t),
            D(this, I, n),
            D(this, F, r));
        }
        isMatch() {
          let e = this.parseMessageData();
          return O(this, z, B).call(this, e)
            ? e !== null &&
                e.widget === T(this, R) &&
                e.instanceId === T(this, I) &&
                e.sessionId === T(this, F)
            : O(this, z, V).call(this, e)
              ? e !== null &&
                e.tagName === T(this, R) &&
                e.trackingId === T(this, I) &&
                e.sessionId === T(this, F)
              : !1;
        }
        getEventCode() {
          let e = this.parseMessageData();
          return O(this, z, B).call(this, e)
            ? e.event_code
            : O(this, z, V).call(this, e)
              ? e.eventName
              : null;
        }
        getEventCategory() {
          let e = this.parseMessageData();
          if (O(this, z, V).call(this, e)) return e.eventCategory;
        }
        toReadyEvent() {
          return new CustomEvent(`on-ready`, {
            detail: {
              tagName: T(this, R),
              eventName: `on-ready`,
              eventCategory: ``,
              eventType: `INFO`,
              trackingId: T(this, I),
              sessionId: T(this, F),
              timestamp: new Date().toUTCString(),
              experienceDetails: {},
            },
          });
        }
        toErrorEvent() {
          let { event_type: e, apiResponse: t } = this.parseMessageData(),
            n = { event_type: e, apiResponse: t };
          return new CustomEvent(`on-error`, {
            detail: {
              tagName: T(this, R),
              eventName: `on-error`,
              eventCategory: ``,
              eventType: `ERROR`,
              trackingId: T(this, I),
              sessionId: T(this, F),
              timestamp: new Date().toUTCString(),
              experienceDetails: n,
            },
          });
        }
        toCustomEvent(e) {
          let { id: t, event_code: n, ...r } = this.parseMessageData();
          return new CustomEvent(e, {
            detail: { ...r, eventName: e, eventCategory: `` },
          });
        }
        parseMessageData() {
          let e = null;
          try {
            e = JSON.parse(T(this, L).data);
          } catch {
            e = null;
          }
          return e;
        }
      }),
      (F = new WeakMap()),
      (I = new WeakMap()),
      (L = new WeakMap()),
      (R = new WeakMap()),
      (z = new WeakSet()),
      (B = function (e) {
        return !!(e && `event_code` in e);
      }),
      (V = function (e) {
        return !!(e && `eventName` in e);
      }),
      (Ce = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onUIEvent`),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `alert-center`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_SHOW_UNREAD_ALERTS_CLICKED: n,
              ON_LOAD_MORE_CLICKED: r,
              ON_NO_ALERTS_EVENT: i,
              ON_UPSELL_CTA_CLICKED: a,
              ON_ALERT_CLICKED: o,
              ON_ACQUISITION_DISCLOSURE_START: s,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: c,
              ON_ACQUISITION_AUTH_QUESTIONS_START: l,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: u,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: d,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: f,
              ON_ACQUISITION_ACTIVATION_SUCCESS: p,
              ON_ACQUISITION_PENDING_ACTIVATION: m,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
          }
        }
      }),
      (U = (e) => {
        e && window.open(e, `_blank`, `noopener,noreferrer`);
      }),
      (we = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`),
            C(this, `onUIEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-lock-unlock`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_CREDIT_FILE_LOCKED: n,
              ON_CREDIT_FILE_UNLOCKED: r,
              ON_CREDIT_LOCK_UNLOCK_LEARN_MORE_CLICKED: i,
              ON_CREDIT_LOCK_UNLOCK_CUSTOMER_SUPPORT_CLICKED: a,
              ON_CREDIT_LOCK_UNLOCK_TRY_AGAIN_CLICKED: o,
              ON_CREDIT_LOCK_UNLOCK_BACK_CLICKED: s,
              ON_ACQUISITION_DISCLOSURE_START: c,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: l,
              ON_ACQUISITION_AUTH_QUESTIONS_START: u,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: d,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: f,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: p,
              ON_ACQUISITION_ACTIVATION_SUCCESS: m,
              ON_ACQUISITION_PENDING_ACTIVATION: h,
            } = P;
          switch (t.getEventCode()) {
            case i:
              (U(e.experienceDetails?.url),
                this.dispatchEvent(t.toCustomEvent(i)));
              break;
            case a:
              (U(e.experienceDetails?.url),
                this.dispatchEvent(t.toCustomEvent(a)));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
          }
        }
      }),
      (W = {
        ON_READY: `ON_READY`,
        ON_ERROR: `ON_ERROR`,
        ON_RESIZE: `ON_RESIZE`,
        STYLES_REQUEST: `WIDGET_STYLES_REQUEST`,
        STYLES_RESPONSE: `WIDGET_STYLES`,
        UI: `UI_EVENT`,
        ANALYTICS: `ANALYTICS`,
        MONITORING: `MONITORING_EVENT`,
        PRINT_REPORT_CLICKED: `PRINT_REPORT_CLICKED`,
      }),
      (Te = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onComponentConnected`),
            C(this, `onMonitoringEvent`));
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-report`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_EXCLUSION_SCORE_EVENT: n,
              ON_NO_REPORT_EVENT: r,
              ON_CREDIT_REFRESH_MODAL_EVENT: i,
              ON_CREDIT_REFRESH_ERROR_MODAL_EVENT: a,
              ON_CREDIT_REFRESH_ICON_CLICKED: o,
              ON_CREDIT_REFRESH_RETRY_MAX_ATTEMPTS: s,
              ON_REPORT_CATEGORY_EXPLORED: c,
              ON_REPORT_TOOLTIP_INTERACTION: l,
              ON_CLICK_SCORE_MODEL_TOOLTIP: u,
              ON_ACQUISITION_DISCLOSURE_START: d,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: f,
              ON_ACQUISITION_AUTH_QUESTIONS_START: p,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: m,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: h,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: g,
              ON_ACQUISITION_ACTIVATION_SUCCESS: _,
              ON_ACQUISITION_PENDING_ACTIVATION: v,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
              break;
            case _:
              this.dispatchEvent(t.toCustomEvent(_));
              break;
            case v:
              this.dispatchEvent(t.toCustomEvent(v));
          }
        }
        onUIEvent(e) {
          if (this.isBlobUIEvent(e)) {
            let t = this.base64ToBlobHtml(e.data.base64String),
              n = URL.createObjectURL(t);
            (window.open(n, `_blank`), URL.revokeObjectURL(n));
          }
          let t = new H({
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            authId: `${this.context.authId}`,
            widgetName: `credit-report`,
            messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
          });
          if (this.hasActionPayload(e)) {
            let { ON_CREDIT_REFRESH_ERROR: n } = P;
            switch (e.data.action) {
              case n:
                this.dispatchEvent(t.toCustomEvent(n));
            }
          }
        }
        getComponentTheme() {
          return t(this.theme);
        }
        base64ToBlobPdf(e) {
          let t = atob(e),
            n = Array(t.length);
          for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
          let r = new Uint8Array(n);
          return new Blob([r], { type: `application/pdf` });
        }
        base64ToBlobHtml(e) {
          let t = atob(e),
            n = Array(t.length);
          for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
          let r = new Uint8Array(n);
          return new Blob([r], { type: `text/html` });
        }
        isBlobUIEvent(e) {
          return (
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            `base64String` in e.data &&
            e.data.action === W.PRINT_REPORT_CLICKED &&
            typeof e.data.base64String == `string`
          );
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
      }),
      (Ee = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onUIEvent`),
            C(this, `onMonitoringEvent`));
        }
        onComponentConnected() {
          let e = c({
            from: `credit-score-attributes`,
            to: `credit-snapshot-attributes`,
          });
          console.warn(e);
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-attributes`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_REPORT_EVENT: n,
              ON_ATTRIBUTES_SEE_DETAILS_CLICKED: r,
              ON_ATTRIBUTES_EXPLORE_OTHER_AREAS_CLICKED: i,
              ON_ACQUISITION_DISCLOSURE_START: a,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: o,
              ON_ACQUISITION_AUTH_QUESTIONS_START: s,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: c,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: l,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: u,
              ON_ACQUISITION_ACTIVATION_SUCCESS: d,
              ON_ACQUISITION_PENDING_ACTIVATION: f,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
          }
        }
      }),
      (De = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-bar`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_CREDIT_REFRESH_MODAL_EVENT: s,
              ON_CREDIT_REFRESH_ERROR_MODAL_EVENT: c,
              ON_CREDIT_REFRESH_ICON_CLICKED: l,
              ON_CREDIT_REFRESH_RETRY_MAX_ATTEMPTS: u,
              ON_CLICK_SCORE_MODEL_TOOLTIP: d,
              ON_ACQUISITION_DISCLOSURE_START: f,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: p,
              ON_ACQUISITION_AUTH_QUESTIONS_START: m,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: h,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: g,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: _,
              ON_ACQUISITION_ACTIVATION_SUCCESS: v,
              ON_ACQUISITION_PENDING_ACTIVATION: y,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
              break;
            case _:
              this.dispatchEvent(t.toCustomEvent(_));
              break;
            case v:
              this.dispatchEvent(t.toCustomEvent(v));
              break;
            case y:
              this.dispatchEvent(t.toCustomEvent(y));
          }
        }
        onUIEvent(e) {
          let t = new H({
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            authId: `${this.context.authId}`,
            widgetName: `credit-score-bar`,
            messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
          });
          if (this.hasActionPayload(e)) {
            let { ON_CREDIT_REFRESH_ERROR: n } = P;
            switch (e.data.action) {
              case n:
                this.dispatchEvent(t.toCustomEvent(n));
            }
          }
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
      }),
      (Oe = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onUIEvent`),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-factors`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_ACQUISITION_DISCLOSURE_START: s,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: c,
              ON_ACQUISITION_AUTH_QUESTIONS_START: l,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: u,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: d,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: f,
              ON_ACQUISITION_ACTIVATION_SUCCESS: p,
              ON_ACQUISITION_PENDING_ACTIVATION: m,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
          }
        }
      }),
      (G = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onUIEvent(e) {
          let t = new H({
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            authId: `${this.context.authId}`,
            widgetName: `credit-score-gauge`,
            messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
          });
          if (this.hasActionPayload(e)) {
            let { ON_CREDIT_REFRESH_ERROR: n } = P;
            switch (e.data.action) {
              case n:
                this.dispatchEvent(t.toCustomEvent(n));
            }
          }
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-gauge`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_CREDIT_REFRESH_MODAL_EVENT: s,
              ON_CREDIT_REFRESH_ERROR_MODAL_EVENT: c,
              ON_CREDIT_REFRESH_ICON_CLICKED: l,
              ON_CREDIT_REFRESH_RETRY_MAX_ATTEMPTS: u,
              ON_CLICK_SCORE_MODEL_TOOLTIP: d,
              ON_ACQUISITION_DISCLOSURE_START: f,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: p,
              ON_ACQUISITION_AUTH_QUESTIONS_START: m,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: h,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: g,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: _,
              ON_ACQUISITION_ACTIVATION_SUCCESS: v,
              ON_ACQUISITION_PENDING_ACTIVATION: y,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
              break;
            case _:
              this.dispatchEvent(t.toCustomEvent(_));
              break;
            case v:
              this.dispatchEvent(t.toCustomEvent(v));
              break;
            case y:
              this.dispatchEvent(t.toCustomEvent(y));
          }
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
      }),
      (ke = class extends M {
        constructor() {
          (super(...arguments), C(this, `onMonitoringEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-history`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_NO_SCORE_FACTORS_VIEWED: s,
              ON_CREDIT_REFRESH_MODAL_EVENT: c,
              ON_CREDIT_REFRESH_ERROR_MODAL_EVENT: l,
              ON_CREDIT_REFRESH_ICON_CLICKED: u,
              ON_CREDIT_REFRESH_RETRY_MAX_ATTEMPTS: d,
              ON_CLICK_SCORE_MODEL_TOOLTIP: f,
              ON_ACQUISITION_DISCLOSURE_START: p,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: m,
              ON_ACQUISITION_AUTH_QUESTIONS_START: h,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: g,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: _,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: v,
              ON_ACQUISITION_ACTIVATION_SUCCESS: y,
              ON_ACQUISITION_PENDING_ACTIVATION: b,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              return;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              return;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              return;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              return;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              return;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
              break;
            case _:
              this.dispatchEvent(t.toCustomEvent(_));
              break;
            case v:
              this.dispatchEvent(t.toCustomEvent(v));
              break;
            case y:
              this.dispatchEvent(t.toCustomEvent(y));
              break;
            case b:
              this.dispatchEvent(t.toCustomEvent(b));
          }
        }
        onComponentConnected() {
          let e = c({
            from: `credit-score-history`,
            to: `credit-score-tracker-table`,
          });
          console.warn(e);
        }
        onUIEvent(e) {
          let t = new H({
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            authId: `${this.context.authId}`,
            widgetName: `credit-score-history`,
            messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
          });
          if (this.hasActionPayload(e)) {
            let { ON_CREDIT_REFRESH_ERROR: n } = P;
            switch (e.data.action) {
              case n:
                this.dispatchEvent(t.toCustomEvent(n));
            }
          }
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
      }),
      (Ae = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onUIEvent`),
            C(this, `onMonitoringEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-ingredients`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_INGREDIENTS_SEE_DETAILS_CLICKED: s,
              ON_INGREDIENTS_EXPLORE_OTHER_AREAS_CLICKED: c,
              ON_ACQUISITION_DISCLOSURE_START: l,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: u,
              ON_ACQUISITION_AUTH_QUESTIONS_START: d,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: f,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: p,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: m,
              ON_ACQUISITION_ACTIVATION_SUCCESS: h,
              ON_ACQUISITION_PENDING_ACTIVATION: g,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
          }
        }
        onComponentConnected() {
          let e = c({
            from: `credit-score-ingredients`,
            to: `credit-snapshot-ingredients`,
          });
          console.warn(e);
        }
      }),
      (je = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onUIEvent`),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-planner`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_SCORE_PLAN_RESET: i,
              ON_SCORE_PLAN_SET: a,
              ON_ACQUISITION_DISCLOSURE_START: o,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: s,
              ON_ACQUISITION_AUTH_QUESTIONS_START: c,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: l,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: u,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: d,
              ON_ACQUISITION_ACTIVATION_SUCCESS: f,
              ON_ACQUISITION_PENDING_ACTIVATION: p,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
          }
        }
      }),
      (Me = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`),
            C(this, `onUIEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-simulator`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_SIMULATION_EVENT: i,
              ON_ACQUISITION_DISCLOSURE_START: a,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: o,
              ON_ACQUISITION_AUTH_QUESTIONS_START: s,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: c,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: l,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: u,
              ON_ACQUISITION_ACTIVATION_SUCCESS: d,
              ON_ACQUISITION_PENDING_ACTIVATION: f,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
          }
        }
      }),
      (Ne = class extends M {
        constructor() {
          (super(...arguments), C(this, `onMonitoringEvent`));
        }
        onComponentConnected() {
          let e = c({
            from: `credit-score-tracker`,
            to: `credit-score-tracker-graph`,
          });
          console.warn(e);
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-tracker`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_CREDIT_REFRESH_MODAL_EVENT: s,
              ON_CREDIT_REFRESH_ERROR_MODAL_EVENT: c,
              ON_CREDIT_REFRESH_ICON_CLICKED: l,
              ON_CREDIT_REFRESH_RETRY_MAX_ATTEMPTS: u,
              ON_TIMEFRAME_CLICKED: d,
              ON_CLICK_SCORE_MODEL_TOOLTIP: f,
              ON_ACQUISITION_DISCLOSURE_START: p,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: m,
              ON_ACQUISITION_AUTH_QUESTIONS_START: h,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: g,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: _,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: v,
              ON_ACQUISITION_ACTIVATION_SUCCESS: y,
              ON_ACQUISITION_PENDING_ACTIVATION: b,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
              break;
            case _:
              this.dispatchEvent(t.toCustomEvent(_));
              break;
            case v:
              this.dispatchEvent(t.toCustomEvent(v));
              break;
            case y:
              this.dispatchEvent(t.toCustomEvent(y));
              break;
            case b:
              this.dispatchEvent(t.toCustomEvent(b));
          }
        }
        onUIEvent(e) {
          let t = new H({
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            authId: `${this.context.authId}`,
            widgetName: `credit-score-tracker`,
            messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
          });
          if (this.hasActionPayload(e)) {
            let { ON_CREDIT_REFRESH_ERROR: n } = P;
            switch (e.data.action) {
              case n:
                this.dispatchEvent(t.toCustomEvent(n));
            }
          }
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
      }),
      (Pe = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-tracker-graph`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_CREDIT_REFRESH_MODAL_EVENT: s,
              ON_CREDIT_REFRESH_ERROR_MODAL_EVENT: c,
              ON_CREDIT_REFRESH_ICON_CLICKED: l,
              ON_CREDIT_REFRESH_RETRY_MAX_ATTEMPTS: u,
              ON_TIMEFRAME_CLICKED: d,
              ON_CLICK_SCORE_MODEL_TOOLTIP: f,
              ON_ACQUISITION_DISCLOSURE_START: p,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: m,
              ON_ACQUISITION_AUTH_QUESTIONS_START: h,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: g,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: _,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: v,
              ON_ACQUISITION_ACTIVATION_SUCCESS: y,
              ON_ACQUISITION_PENDING_ACTIVATION: b,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
              break;
            case _:
              this.dispatchEvent(t.toCustomEvent(_));
              break;
            case v:
              this.dispatchEvent(t.toCustomEvent(v));
              break;
            case y:
              this.dispatchEvent(t.toCustomEvent(y));
              break;
            case b:
              this.dispatchEvent(t.toCustomEvent(b));
          }
        }
        onUIEvent(e) {
          let t = new H({
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            authId: `${this.context.authId}`,
            widgetName: `credit-score-tracker-graph`,
            messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
          });
          if (this.hasActionPayload(e)) {
            let { ON_CREDIT_REFRESH_ERROR: n } = P;
            switch (e.data.action) {
              case n:
                this.dispatchEvent(t.toCustomEvent(n));
            }
          }
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
      }),
      (Fe = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-score-tracker-table`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_NO_SCORE_FACTORS_VIEWED: s,
              ON_CREDIT_REFRESH_MODAL_EVENT: c,
              ON_CREDIT_REFRESH_ERROR_MODAL_EVENT: l,
              ON_CREDIT_REFRESH_ICON_CLICKED: u,
              ON_CREDIT_REFRESH_RETRY_MAX_ATTEMPTS: d,
              ON_CLICK_SCORE_MODEL_TOOLTIP: f,
              ON_ACQUISITION_DISCLOSURE_START: p,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: m,
              ON_ACQUISITION_AUTH_QUESTIONS_START: h,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: g,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: _,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: v,
              ON_ACQUISITION_ACTIVATION_SUCCESS: y,
              ON_ACQUISITION_PENDING_ACTIVATION: b,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              return;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              return;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              return;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              return;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              return;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
              break;
            case _:
              this.dispatchEvent(t.toCustomEvent(_));
              break;
            case v:
              this.dispatchEvent(t.toCustomEvent(v));
              break;
            case y:
              this.dispatchEvent(t.toCustomEvent(y));
              break;
            case b:
              this.dispatchEvent(t.toCustomEvent(b));
          }
        }
        onUIEvent(e) {
          let t = new H({
            instanceId: this.context.instanceId,
            sessionId: this.context.sessionId,
            authId: `${this.context.authId}`,
            widgetName: `credit-score-tracker-table`,
            messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
          });
          if (this.hasActionPayload(e)) {
            let { ON_CREDIT_REFRESH_ERROR: n } = P;
            switch (e.data.action) {
              case n:
                this.dispatchEvent(t.toCustomEvent(n));
            }
          }
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
      }),
      (Ie = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onUIEvent`),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-snapshot-attributes`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_REPORT_EVENT: n,
              ON_ATTRIBUTES_SEE_DETAILS_CLICKED: r,
              ON_ATTRIBUTES_EXPLORE_OTHER_AREAS_CLICKED: i,
              ON_ACQUISITION_DISCLOSURE_START: a,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: o,
              ON_ACQUISITION_AUTH_QUESTIONS_START: s,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: c,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: l,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: u,
              ON_ACQUISITION_ACTIVATION_SUCCESS: d,
              ON_ACQUISITION_PENDING_ACTIVATION: f,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
          }
        }
      }),
      (Le = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onUIEvent`),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`));
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `credit-snapshot-ingredients`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCORE_EVENT: n,
              ON_EXCLUSION_SCORE_EVENT: r,
              ON_EXCLUSION_SCORE_EVENT_EXPERIAN: i,
              ON_EXCLUSION_SCORE_EVENT_EQUIFAX: a,
              ON_EXCLUSION_SCORE_EVENT_TRANSUNION: o,
              ON_INGREDIENTS_SEE_DETAILS_CLICKED: s,
              ON_INGREDIENTS_EXPLORE_OTHER_AREAS_CLICKED: c,
              ON_ACQUISITION_DISCLOSURE_START: l,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: u,
              ON_ACQUISITION_AUTH_QUESTIONS_START: d,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: f,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: p,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: m,
              ON_ACQUISITION_ACTIVATION_SUCCESS: h,
              ON_ACQUISITION_PENDING_ACTIVATION: g,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
          }
        }
        getComponentTheme() {
          return t(this.theme);
        }
      }),
      (Re = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onComponentConnected`),
            C(this, `onMonitoringEvent`),
            C(this, `onUIEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          var t;
          let n = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `digital-identity-manager`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_NO_SCAN_RESULTS: r,
              ON_LOAD_MORE_DIM_RESULTS: i,
              ON_BROKER_ACTION: a,
              ON_START_SCAN_CLICKED: o,
              ON_UPGRADE_CLICKED: s,
              ON_DIM_RESULT_CLICKED: c,
              ON_ACQUISITION_DISCLOSURE_START: l,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: u,
              ON_ACQUISITION_AUTH_QUESTIONS_START: d,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: f,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: p,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: m,
              ON_ACQUISITION_ACTIVATION_SUCCESS: h,
              ON_ACQUISITION_PENDING_ACTIVATION: g,
            } = P;
          switch (n.getEventCode()) {
            case r:
              this.dispatchEvent(n.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(n.toCustomEvent(i));
              break;
            case a: {
              this.dispatchEvent(n.toCustomEvent(a));
              let r = e;
              (t = r.experienceDetails) != null &&
                t.brokerUrl &&
                window.open(r.experienceDetails.brokerUrl, `_blank`);
              break;
            }
            case o:
              this.dispatchEvent(n.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(n.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(n.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(n.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(n.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(n.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(n.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(n.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(n.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(n.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(n.toCustomEvent(g));
          }
        }
      }),
      (ze = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onComponentConnected`),
            C(this, `onMonitoringEvent`),
            C(this, `onUIEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `identity-health-score`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_VIEW_CONTRIBUTING_FACTORS_CLICKED: n,
              ON_ACTION_CLICKED: r,
              ON_MARK_ACTION_CLICKED: i,
              ON_ACQUISITION_DISCLOSURE_START: a,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: o,
              ON_ACQUISITION_AUTH_QUESTIONS_START: s,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: c,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: l,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: u,
              ON_ACQUISITION_ACTIVATION_SUCCESS: d,
              ON_ACQUISITION_PENDING_ACTIVATION: f,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case P.MONITORING_UPSELL_CLICKED:
              this.dispatchEvent(t.toCustomEvent(P.MONITORING_UPSELL_CLICKED));
              break;
            case P.PASSWORD_MANAGER_UPSELL_CLICKED:
              this.dispatchEvent(
                t.toCustomEvent(P.PASSWORD_MANAGER_UPSELL_CLICKED),
              );
              break;
            case P.SAFE_BROWSER_UPSELL_CLICKED:
              this.dispatchEvent(
                t.toCustomEvent(P.SAFE_BROWSER_UPSELL_CLICKED),
              );
              break;
            case P.VPN_UPSELL_CLICKED:
              this.dispatchEvent(t.toCustomEvent(P.VPN_UPSELL_CLICKED));
              break;
            case P.MAIN_UPSELL_CLICKED:
              this.dispatchEvent(t.toCustomEvent(P.MAIN_UPSELL_CLICKED));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
          }
        }
      }),
      (Be = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onMonitoringEvent`),
            C(this, `onComponentConnected`),
            C(this, `onUIEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `identity-verification`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_ERROR: n,
              ON_IDENTITY_VERIFICATION_CLOSE: r,
              ON_IDENTITY_VERIFICATION_STATUS_CHANGE: i,
              ON_IDENTITY_VERIFICATION_COMPLETE: a,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
          }
        }
      }),
      (Ve = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onComponentConnected`),
            C(this, `onMonitoringEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onUIEvent(e) {
          if (this.hasActionPayload(e))
            switch (e.data.action) {
              case P.ON_CLICK_APPLY_NOW_FROM_VIEW_MORE_DETAILS:
              case P.ON_VIEW_MORE_DETAILS_RATE_AND_FEE_CLICK:
              case P.ON_CLICK_APPLY_NOW:
              case P.ON_CREDIT_CARD_SUMMARY_RATE_AND_FEE_CLICK:
                U(e.data.url);
            }
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `offers-browser`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_OFFERS_NOT_FOUND: n,
              ON_CREDIT_CARD_SCROLLED: r,
              ON_CLICK_APPLY_NOW: i,
              ON_CLICK_VIEW_MORE_DETAILS: a,
              ON_CLICK_APPLY_NOW_FROM_VIEW_MORE_DETAILS: o,
              ON_VIEW_MORE_DETAILS_RATE_AND_FEE_CLICK: s,
              ON_CREDIT_CARD_SUMMARY_RATE_AND_FEE_CLICK: c,
              ON_CREDIT_CARD_PRESENTED: l,
              ON_CLICK_INTRO_BONUS_TOOLTIP: u,
              ON_CLICK_REWARDS_RATE_TOOLTIP: d,
              ON_CLICK_PRE_QUAL_TOOLTIP: f,
              ON_CLICK_PRE_QUAL_TOOLTIP_FROM_VIEW_MORE_DETAILS: p,
              ON_ACQUISITION_DISCLOSURE_START: m,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: h,
              ON_ACQUISITION_AUTH_QUESTIONS_START: g,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: _,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: v,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: y,
              ON_ACQUISITION_ACTIVATION_SUCCESS: b,
              ON_ACQUISITION_PENDING_ACTIVATION: x,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
              break;
            case g:
              this.dispatchEvent(t.toCustomEvent(g));
              break;
            case _:
              this.dispatchEvent(t.toCustomEvent(_));
              break;
            case v:
              this.dispatchEvent(t.toCustomEvent(v));
              break;
            case y:
              this.dispatchEvent(t.toCustomEvent(y));
              break;
            case b:
              this.dispatchEvent(t.toCustomEvent(b));
              break;
            case x:
              this.dispatchEvent(t.toCustomEvent(x));
          }
        }
      }),
      (He = class extends M {
        constructor() {
          (super(...arguments),
            C(this, `onComponentConnected`),
            C(this, `onMonitoringEvent`));
        }
        getComponentTheme() {
          return t(this.theme);
        }
        onUIEvent(e) {
          if (this.hasActionPayload(e))
            switch (e.data.action) {
              case P.ON_CLICK_APPLY_NOW:
              case P.ON_CREDIT_CARD_SUMMARY_RATE_AND_FEE_CLICK:
                U(e.data.url);
            }
        }
        hasActionPayload(e) {
          return !!(
            `data` in e &&
            typeof e.data == `object` &&
            e.data !== null &&
            `action` in e.data &&
            e.data.action
          );
        }
        onAnalyticsEvent(e) {
          let t = new H({
              instanceId: this.context.instanceId,
              sessionId: this.context.sessionId,
              authId: `${this.context.authId}`,
              widgetName: `offers-launcher`,
              messageEvent: new MessageEvent(``, { data: JSON.stringify(e) }),
            }),
            {
              ON_OFFERS_NOT_FOUND: n,
              ON_CLICK_APPLY_NOW: r,
              ON_CREDIT_CARD_SUMMARY_RATE_AND_FEE_CLICK: i,
              ON_CLICK_VIEW_MY_OFFERS: a,
              ON_CREDIT_CARD_PRESENTED: o,
              ON_CLICK_PRE_QUAL_TOOLTIP: s,
              ON_ACQUISITION_DISCLOSURE_START: c,
              ON_ACQUISITION_DISCLOSURE_ACCEPT_CLICKED: l,
              ON_ACQUISITION_AUTH_QUESTIONS_START: u,
              ON_ACQUISITION_AUTH_QUESTIONS_SUBMIT_CLICKED: d,
              ON_ACQUISITION_AUTH_QUESTIONS_SUCCESS: f,
              ON_ACQUISITION_AUTH_QUESTIONS_FAIL: p,
              ON_ACQUISITION_ACTIVATION_SUCCESS: m,
              ON_ACQUISITION_PENDING_ACTIVATION: h,
            } = P;
          switch (t.getEventCode()) {
            case n:
              this.dispatchEvent(t.toCustomEvent(n));
              break;
            case r:
              this.dispatchEvent(t.toCustomEvent(r));
              break;
            case i:
              this.dispatchEvent(t.toCustomEvent(i));
              break;
            case a:
              this.dispatchEvent(t.toCustomEvent(a));
              break;
            case o:
              this.dispatchEvent(t.toCustomEvent(o));
              break;
            case s:
              this.dispatchEvent(t.toCustomEvent(s));
              break;
            case c:
              this.dispatchEvent(t.toCustomEvent(c));
              break;
            case l:
              this.dispatchEvent(t.toCustomEvent(l));
              break;
            case u:
              this.dispatchEvent(t.toCustomEvent(u));
              break;
            case d:
              this.dispatchEvent(t.toCustomEvent(d));
              break;
            case f:
              this.dispatchEvent(t.toCustomEvent(f));
              break;
            case p:
              this.dispatchEvent(t.toCustomEvent(p));
              break;
            case m:
              this.dispatchEvent(t.toCustomEvent(m));
              break;
            case h:
              this.dispatchEvent(t.toCustomEvent(h));
          }
        }
      }),
      (K = Object.freeze(
        Object.defineProperty(
          {
            __proto__: null,
            AlertCenterService: Ce,
            CreditLockUnlockService: we,
            CreditReportService: Te,
            CreditScoreAttributesService: Ee,
            CreditScoreBarService: De,
            CreditScoreFactorsService: Oe,
            CreditScoreGaugeService: G,
            CreditScoreHistoryService: ke,
            CreditScoreIngredientsService: Ae,
            CreditScorePlannerService: je,
            CreditScoreSimulatorService: Me,
            CreditScoreTrackerGraphService: Pe,
            CreditScoreTrackerService: Ne,
            CreditScoreTrackerTableService: Fe,
            CreditSnapshotAttributesService: Ie,
            CreditSnapshotIngredientsService: Le,
            DigitalIdentityManagerService: Re,
            IdentityHealthScoreService: ze,
            IdentityVerificationService: Be,
            OffersBrowserService: Ve,
            OffersLauncherService: He,
          },
          Symbol.toStringTag,
          { value: `Module` },
        ),
      )),
      (q = `connected_solutions_ee_session`),
      (We = class {
        constructor() {
          (E(this, Y), E(this, J, null), D(this, J, O(this, Y, Ue).call(this)));
        }
        get id() {
          return T(this, J);
        }
      }),
      (J = new WeakMap()),
      (Y = new WeakSet()),
      (Ue = function () {
        if (typeof localStorage < `u`) {
          let e = localStorage.getItem(q);
          if (e) return e;
          let t = crypto.randomUUID();
          return (localStorage.setItem(q, t), t);
        }
        return null;
      }),
      (Ge = {
        PRODUCTION: `https://mfe.prod.us-exp-api.experiancs.com`,
        SANDBOX: `https://mfe.uat.us-exp-api.experiancs.com`,
        STAGING: `https://mfe.staging.us-exp-api.experiancs.com`,
        INTEGRATION: `https://mfe.integration.us-exp-api.experiancs.com`,
        DEVELOP: `https://mfe.dev.us-exp-api.experiancs.com`,
      }),
      (X = { RENDER: `api/embedded-experiences-ssr/render` }),
      (Ke = [
        `type`,
        `version`,
        `environment`,
        `product_config_id`,
        `customer_id`,
        `appearance`,
        `token`,
        `style`,
        `height`,
        `width`,
        `debug`,
      ]),
      (qe = 500),
      (Z = []),
      (Q = new Map()),
      ($ = null));
  }))();
}
Je();
export {
  P as EMBEDDED_EXPERIENCE_EVENTS,
  v as createWebSDK,
  fe as registerAlertCenter,
  _e as registerCreditLockUnlock,
  de as registerCreditReport,
  le as registerCreditScoreAttributes,
  ne as registerCreditScoreBar,
  b as registerCreditScoreFactors,
  x as registerCreditScoreGauge,
  ee as registerCreditScoreHistory,
  re as registerCreditScoreIngredients,
  ae as registerCreditScorePlanner,
  oe as registerCreditScoreSimulator,
  se as registerCreditScoreTracker,
  ce as registerCreditScoreTrackerGraph,
  te as registerCreditScoreTrackerTable,
  ue as registerCreditSnapshotAttributes,
  ie as registerCreditSnapshotIngredients,
  pe as registerDigitalIdentityManager,
  y as registerEmbeddedElement,
  me as registerIdentityHealthScore,
  ve as registerIdentityVerification,
  ge as registerOffersBrowser,
  he as registerOffersLauncher,
};
//# sourceMappingURL=esm-e105ef3ebf62.js.map
