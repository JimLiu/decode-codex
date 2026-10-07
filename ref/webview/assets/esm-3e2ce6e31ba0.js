import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { a as t } from "./datadog-rum.browser-cfc6ec0948ab.js";
import { r as n } from "./datadogProfiler-28213fd72e35.js";
function r() {
  return new Date().getTime();
}
function i() {
  return r();
}
function a(e, t) {
  return t - e;
}
function o(e) {
  return typeof e == `number` ? Math.round(e * 1e6) : e;
}
function s(e, t) {
  return e + t;
}
function c() {
  return performance.now();
}
function l() {
  return { relative: c(), timeStamp: i() };
}
function u() {
  return { relative: 0, timeStamp: _() };
}
function d(e) {
  return { relative: e, timeStamp: ee(e) };
}
function f(e) {
  return { relative: p(e), timeStamp: e };
}
function p(e) {
  return e - _();
}
function m(e) {
  return Math.round(s(_(), e));
}
function h(e) {
  return e < b;
}
function g() {
  return Math.round(r() - s(_(), performance.now()));
}
function _() {
  return (
    ne === void 0 &&
      (ne = performance.timing?.navigationStart ?? performance.timeOrigin),
    ne
  );
}
function ee(e) {
  let t = r() - performance.now();
  return t > _() ? Math.round(s(t, e)) : m(e);
}
var v, y, te, b, ne;
function x() {
  return (x = e(() => {
    ((v = 1e3), (y = 60 * v), (te = 60 * y), (b = 31536e6));
  }))();
}
var S, re, ie, ae, oe, se;
function C() {
  return (C = e(() => {
    ((S = {
      ACTION: `action`,
      ERROR: `error`,
      LONG_TASK: `long_task`,
      VIEW: `view`,
      VIEW_UPDATE: `view_update`,
      RESOURCE: `resource`,
      VITAL: `vital`,
    }),
      (re = {
        LONG_TASK: `long-task`,
        LONG_ANIMATION_FRAME: `long-animation-frame`,
      }),
      (ie = {
        INITIAL_LOAD: `initial_load`,
        ROUTE_CHANGE: `route_change`,
        SESSION_RENEWAL: `session_renewal`,
        BF_CACHE: `bf_cache`,
      }),
      (ae = {
        CLICK: `click`,
        CUSTOM: `custom`,
        TAP: `tap`,
        SCROLL: `scroll`,
        SWIPE: `swipe`,
        APPLICATION_START: `application_start`,
        BACK: `back`,
      }),
      (oe = {
        RAGE_CLICK: `rage_click`,
        ERROR_CLICK: `error_click`,
        DEAD_CLICK: `dead_click`,
      }),
      (se = { DURATION: `duration`, OPERATION_STEP: `operation_step` }));
  }))();
}
function ce(e, t) {
  t.lastIndex = 0;
  let n = t.exec(e);
  if (!n) return;
  let [r, i] = n;
  return i || r;
}
function le(e) {
  let t = [],
    n = 0,
    r,
    i = { quote: void 0, escapeSequence: void 0 },
    a = ``;
  for (let o of e) {
    if (((r = ve[n].find((e) => _e[e](o, i))), !r)) return [];
    if (i.escapeSequence !== void 0 && r !== 12) {
      if (!ue(i.escapeSequence)) return [];
      ((a += de(i.escapeSequence)), (i.escapeSequence = void 0));
    }
    (ye.includes(r)
      ? (a += o)
      : be.includes(r) && a !== ``
        ? (t.push(a), (a = ``))
        : r === 12
          ? (i.escapeSequence = i.escapeSequence
              ? `${i.escapeSequence}${o}`
              : o)
          : r === 8
            ? (i.quote = o)
            : r === 9 && (i.quote = void 0),
      (n = r));
  }
  return ve[n].includes(1) ? (a !== `` && t.push(a), t) : [];
}
function ue(e) {
  return `"'/\\bfnrt`.includes(e) || (e.startsWith(`u`) && e.length === 5);
}
function de(e) {
  return e.startsWith(`u`)
    ? String.fromCharCode(parseInt(e.slice(1), 16))
    : xe[e];
}
var fe, pe, me, he, ge, _e, ve, ye, be, xe;
function Se() {
  return (Se = e(() => {
    ((fe = /[a-zA-Z_$]/),
      (pe = /[a-zA-Z0-9_$]/),
      (me = /[0-9]/),
      (he = /[a-fA-F0-9]/),
      (ge = `'"`),
      (_e = {
        0: () => !1,
        1: () => !1,
        2: (e) => fe.test(e),
        3: (e) => pe.test(e),
        4: (e) => e === `.`,
        5: (e) => e === `[`,
        6: (e) => e === `]`,
        7: (e) => me.test(e),
        8: (e) => ge.includes(e),
        9: (e, t) => e === t.quote,
        10: () => !0,
        11: (e) => e === `\\`,
        12: (e, t) =>
          t.escapeSequence === void 0
            ? `${t.quote}/\\bfnrtu`.includes(e)
            : t.escapeSequence.startsWith(`u`) && t.escapeSequence.length < 5
              ? he.test(e)
              : !1,
      }),
      (ve = {
        0: [2, 5],
        1: [],
        2: [3, 4, 5, 1],
        3: [3, 4, 5, 1],
        4: [2],
        5: [8, 7],
        6: [4, 5, 1],
        7: [7, 6],
        8: [11, 9, 10],
        9: [6],
        10: [11, 9, 10],
        11: [12],
        12: [12, 11, 9, 10],
      }),
      (ye = [2, 3, 7, 10]),
      (be = [4, 5, 6]),
      (xe = {
        '"': `"`,
        "'": `'`,
        "/": `/`,
        "\\": `\\`,
        b: `\b`,
        f: `\f`,
        n: `
`,
        r: `\r`,
        t: `	`,
      }));
  }))();
}
function Ce(e) {
  return e === null ? `null` : Array.isArray(e) ? `array` : typeof e;
}
function we(e) {
  return Ce(e) === `object`;
}
function Te(e) {
  return typeof e == `number` && e >= 0 && e <= 100;
}
function Ee(e) {
  return typeof e == `string` || e instanceof RegExp || typeof e == `function`;
}
function De(e, t) {
  return Oe(e, t, je());
}
function Oe(e, t, n) {
  if (t === void 0) return e;
  if (typeof t != `object` || !t) return t;
  if (t instanceof Date) return new Date(t.getTime());
  if (t instanceof RegExp) return new RegExp(t.source, t.flags);
  if (n.hasAlreadyBeenSeen(t)) return;
  if (Array.isArray(t)) {
    let r = Array.isArray(e) ? e : [];
    for (let e = 0; e < t.length; ++e) r[e] = Oe(r[e], t[e], n);
    return r;
  }
  let r = Ce(e) === `object` ? e : {};
  for (let e in t)
    Object.prototype.hasOwnProperty.call(t, e) &&
      e !== `__proto__` &&
      (r[e] = Oe(r[e], t[e], n));
  return r;
}
function ke(e) {
  return De(void 0, e);
}
function Ae(...e) {
  let t;
  for (let n of e) n != null && (t = De(t, n));
  return t;
}
function je() {
  let e = new WeakSet();
  return {
    hasAlreadyBeenSeen(t) {
      let n = e.has(t);
      return (n || e.add(t), n);
    },
  };
}
function Me() {
  return (Me = e(() => {}))();
}
function Ne(e) {
  return {
    debug: Re.debug.bind(Le, e),
    log: Re.log.bind(Le, e),
    info: Re.info.bind(Le, e),
    warn: Re.warn.bind(Le, e),
    error: Re.error.bind(Le, e),
  };
}
var Pe, Fe, Ie, Le, Re;
function ze() {
  return (ze = e(() => {
    ((Pe = `https://docs.datadoghq.com`),
      (Fe = `More details:`),
      (Ie = {
        log: `log`,
        debug: `debug`,
        info: `info`,
        warn: `warn`,
        error: `error`,
      }),
      (Le = console),
      (Re = {
        log: Le.log,
        debug: Le.debug,
        info: Le.info,
        warn: Le.warn,
        error: Le.error,
      }));
  }))();
}
function Be(e) {
  He = e;
}
function Ve() {
  return He;
}
var He;
function Ue() {
  return (Ue = e(() => {
    He = !1;
  }))();
}
var w, We;
function T() {
  return (T = e(() => {
    ((w = globalThis), (We = `WorkerGlobalScope` in w));
  }))();
}
function Ge(e) {
  return Je(e, w.location?.href).href;
}
function Ke(e) {
  try {
    return !!Je(e);
  } catch {
    return !1;
  }
}
function qe(e) {
  let t = Je(e).pathname;
  return t[0] === `/` ? t : `/${t}`;
}
function Je(e, t) {
  let { URL: n } = Ye();
  try {
    return t === void 0 ? new n(e) : new n(e, t);
  } catch (e) {
    throw Error(`Failed to construct URL: ${String(e)}`);
  }
}
function Ye() {
  if (!Xe) {
    let e, t;
    try {
      ((e = document.createElement(`iframe`)),
        (e.style.display = `none`),
        document.body.appendChild(e),
        (t = e.contentWindow ?? w));
    } catch {
      t = w;
    }
    ((Xe = { URL: t.URL }), e?.remove());
  }
  return Xe;
}
var Xe;
function Ze() {
  return (Ze = e(() => {
    T();
  }))();
}
var E, Qe;
function D() {
  return (D = e(() => {
    (ze(),
      (E = Ne(`Datadog Browser SDK:`)),
      (Qe = `${Pe}/real_user_monitoring/browser/troubleshooting`));
  }))();
}
function $e(e, t) {
  function n(e, t, n) {
    n.value = r(n.value);
  }
  function r(e) {
    return function (...t) {
      return i(e, this, t);
    };
  }
  function i(e, t, n) {
    try {
      return e.apply(t, n);
    } catch (e) {
      a(e);
    }
  }
  function a(n) {
    let r = (t) => {
      Ve() && e.error(`[MONITOR]`, t);
    };
    r(n);
    try {
      t(n);
    } catch (e) {
      r(e);
    }
  }
  return { monitored: n, monitor: r, callMonitored: i, monitorError: a };
}
function et() {
  return (et = e(() => {
    Ue();
  }))();
}
function tt(e) {
  nt = e;
}
var nt, rt, O, it, k;
function A() {
  return (A = e(() => {
    (D(),
      et(),
      ({
        monitored: rt,
        monitor: O,
        callMonitored: it,
        monitorError: k,
      } = $e(E, (e) => nt?.(e))));
  }))();
}
function at(e) {
  let t = w.queueMicrotask;
  typeof t == `function` ? t(O(e)) : Promise.resolve().then(O(e));
}
function ot() {
  return (ot = e(() => {
    (A(), T());
  }))();
}
function st(...e) {
  return new j((t) => {
    let n = e.map((e) => e.subscribe((e) => t.notify(e)));
    return () => n.forEach((e) => e.unsubscribe());
  });
}
var j, ct;
function M() {
  return (M = e(() => {
    (ot(),
      (j = class {
        constructor(e) {
          ((this.onFirstSubscribe = e), (this.observers = []));
        }
        subscribe(e) {
          return (
            this.addObserver(e),
            { unsubscribe: () => this.removeObserver(e) }
          );
        }
        notify(e) {
          this.observers.forEach((t) => t(e));
        }
        addObserver(e) {
          (this.observers.push(e),
            this.observers.length === 1 &&
              this.onFirstSubscribe &&
              (this.onLastUnsubscribe = this.onFirstSubscribe(this) || void 0));
        }
        removeObserver(e) {
          ((this.observers = this.observers.filter((t) => e !== t)),
            !this.observers.length &&
              this.onLastUnsubscribe &&
              this.onLastUnsubscribe());
        }
      }),
      (ct = class extends j {
        constructor(e, t) {
          (super(),
            (this.maxBufferSize = e),
            (this.onDrop = t),
            (this.buffer = []),
            (this.droppedCount = 0));
        }
        notify(e) {
          (this.buffer.push(e),
            this.buffer.length > this.maxBufferSize &&
              (this.buffer.shift(), this.droppedCount++),
            super.notify(e));
        }
        subscribe(e) {
          let t = !1;
          return (
            at(() => {
              for (let n of this.buffer) {
                if (t) return;
                e(n);
              }
              t || this.addObserver(e);
            }),
            {
              unsubscribe: () => {
                ((t = !0), this.removeObserver(e));
              },
            }
          );
        }
        unbuffer() {
          at(() => {
            (this.droppedCount > 0 &&
              this.onDrop &&
              this.onDrop(this.droppedCount),
              (this.maxBufferSize = this.buffer.length = 0));
          });
        }
      }));
  }))();
}
function lt(e) {
  let t = new j();
  function n() {
    return e === ut.GRANTED;
  }
  return {
    tryToInit(t) {
      e ||= t;
    },
    onGrantedOnce(e) {
      if (n()) e();
      else {
        let r = t.subscribe(() => {
          n() && (e(), r.unsubscribe());
        });
      }
    },
    update(n) {
      ((e = n), t.notify());
    },
    isGranted: n,
    observable: t,
  };
}
var ut;
function dt() {
  return (dt = e(() => {
    (M(), (ut = { GRANTED: `granted`, NOT_GRANTED: `not-granted` }));
  }))();
}
function ft(e) {
  return vt.every((t) => e.includes(t));
}
var pt, mt, ht, gt, _t, vt;
function yt() {
  return (yt = e(() => {
    ((pt = `datad0g.com`),
      (mt = `datadoghq.com`),
      (ht = `datadoghq.eu`),
      (gt = `ddog-gov.com`),
      (_t = `us2.ddog-gov.com`),
      (vt = [`ddsource`, `dd-api-key`, `dd-request-id`]));
  }))();
}
function bt(e, t, n) {
  return {
    build(r, i) {
      return St({
        proxy: e.proxy,
        site: e.site,
        path: `/api/v2/${t}`,
        parameters: Ct(e, t, r, i, n),
      });
    },
    trackType: t,
  };
}
function xt({ replica: e, proxy: t, source: n }, r) {
  if (e)
    return bt(
      { clientToken: e.clientToken, proxy: t, source: n, site: mt },
      r,
      r === `rum` ? [`application.id=${e.applicationId}`] : void 0,
    );
}
function St({
  proxy: e,
  site: t = mt,
  path: n,
  parameters: r = ``,
  subdomain: i,
}) {
  let a = n;
  if ((r && (a += `?${r}`), typeof e == `string`)) {
    let t = `${Ge(e)}?ddforward=${encodeURIComponent(a)}`;
    return (i && (t += `&ddforwardSubdomain=${i}`), t);
  }
  if (typeof e == `function`)
    return e({ path: n, parameters: r, subdomain: i });
  let o = t.split(`.`),
    s = o.pop(),
    c = `browser-intake-${o.join(`-`)}.${s}`;
  return (i && (c = `${i}.${c}`), `https://${c}${a}`);
}
function Ct(
  { clientToken: e, source: t = `browser` },
  n,
  r,
  { retry: a, encoding: o },
  s = [],
) {
  let c = [
    `ddsource=${t}`,
    `dd-api-key=${e}`,
    `dd-evp-origin-version=7.9.0`,
    `dd-evp-origin=browser`,
    `dd-request-id=${wt()}`,
  ].concat(s);
  return (
    o && c.push(`dd-evp-encoding=${o}`),
    n === `rum` &&
      (c.push(`batch_time=${i()}`, `_dd.api=${r}`),
      a &&
        c.push(
          `_dd.retry_count=${a.count}`,
          `_dd.retry_after=${a.lastFailureStatus}`,
        )),
    c.join(`&`)
  );
}
function wt(e) {
  return e
    ? (
        parseInt(e, 10) ^
        ((Math.random() * 16) >> (parseInt(e, 10) / 4))
      ).toString(16)
    : `10000000-1000-4000-8000-100000000000`.replace(/[018]/g, wt);
}
function Tt() {
  return (Tt = e(() => {
    (Ze(), x(), yt());
  }))();
}
function Et(e) {
  return {
    session_sample_rate: e.sessionSampleRate,
    telemetry_sample_rate: e.telemetrySampleRate,
    telemetry_configuration_sample_rate: e.telemetryConfigurationSampleRate,
    telemetry_usage_sample_rate: e.telemetryUsageSampleRate,
    use_before_send: !!e.beforeSend,
    use_partitioned_cross_site_session_cookie:
      e.usePartitionedCrossSiteSessionCookie,
    use_secure_session_cookie: e.useSecureSessionCookie,
    use_proxy: !!e.proxy,
    silent_multiple_init: e.silentMultipleInit,
    track_session_across_subdomains: e.trackSessionAcrossSubdomains,
    track_anonymous_user: e.trackAnonymousUser,
    session_persistence: Array.isArray(e.sessionPersistence)
      ? e.sessionPersistence[0]
      : e.sessionPersistence,
    store_contexts_across_pages: !!e.storeContextsAcrossPages,
    allow_untrusted_events: !!e.allowUntrustedEvents,
    tracking_consent: e.trackingConsent,
    use_allowed_tracking_origins: Array.isArray(e.allowedTrackingOrigins),
    source: e.source,
    sdk_version: e.sdkVersion,
    variant: e.variant,
  };
}
var Dt, Ot, kt;
function At() {
  return (At = e(() => {
    (dt(),
      yt(),
      (Dt = {
        ALLOW: `allow`,
        MASK: `mask`,
        MASK_USER_INPUT: `mask-user-input`,
        MASK_UNLESS_ALLOWLISTED: `mask-unless-allowlisted`,
      }),
      (Ot = { ALL: `all`, SAMPLED: `sampled` }),
      (kt = {
        clientToken: { type: `string`, required: !0 },
        service: { type: `string` },
        env: { type: `string` },
        version: { type: `string` },
        site: { type: `site`, default: mt },
        proxy: {
          type: `union`,
          variants: [
            { type: `string` },
            { type: `function`, signature: void 0 },
          ],
        },
        sessionSampleRate: { type: `percentage`, default: 100 },
        telemetrySampleRate: { type: `percentage`, default: 20 },
        telemetryConfigurationSampleRate: { type: `percentage`, default: 5 },
        telemetryUsageSampleRate: { type: `percentage`, default: 5 },
        silentMultipleInit: { type: `boolean`, default: !1, strict: !1 },
        storeContextsAcrossPages: { type: `boolean`, default: !1, strict: !1 },
        trackAnonymousUser: { type: `boolean`, default: !0, strict: !1 },
        useSecureSessionCookie: { type: `boolean`, default: !1, strict: !1 },
        usePartitionedCrossSiteSessionCookie: {
          type: `boolean`,
          default: !1,
          strict: !1,
        },
        trackSessionAcrossSubdomains: {
          type: `boolean`,
          default: !1,
          strict: !1,
        },
        allowedTrackingOrigins: {
          type: `match-option`,
          multiple: !0,
          strict: !1,
        },
        trackingConsent: { type: `enum`, values: ut, default: ut.GRANTED },
        beforeSend: { type: `function`, signature: void 0 },
        source: {
          type: `enum`,
          values: [`browser`, `flutter`, `unity`],
          default: `browser`,
          strict: !1,
        },
        sessionPersistence: {
          type: `enum`,
          values: [`cookie`, `local-storage`, `memory`],
          multiple: !0,
          strict: !1,
        },
        replica: {
          type: `schema`,
          schema: {
            clientToken: { type: `string`, required: !0 },
            applicationId: { type: `string` },
          },
        },
        datacenter: { type: `string` },
        sdkVersion: { type: `string` },
        variant: { type: `string` },
      }));
  }))();
}
function N(e) {
  return e
    ? (
        parseInt(e, 10) ^
        ((Math.random() * 16) >> (parseInt(e, 10) / 4))
      ).toString(16)
    : `10000000-1000-4000-8000-100000000000`.replace(/[018]/g, N);
}
function jt(e, t) {
  for (Ft.lastIndex = 0; ; ) {
    let n = Ft.exec(e);
    if (n) {
      if (n[1] === t) return n[2];
    } else break;
  }
}
function Mt(e) {
  let t = new Map();
  for (Ft.lastIndex = 0; ; ) {
    let n = Ft.exec(e);
    if (n) {
      let e = n[1],
        r = n[2];
      t.has(e) ? t.get(e).push(r) : t.set(e, [r]);
    } else break;
  }
  return t;
}
function Nt(e) {
  let t = new Map();
  for (Ft.lastIndex = 0; ; ) {
    let n = Ft.exec(e);
    if (n) t.set(n[1], n[2]);
    else break;
  }
  return t;
}
function Pt(e, t, n = ``) {
  let r = e.charCodeAt(t - 1),
    i = r >= 55296 && r <= 56319 ? t + 1 : t;
  return e.length <= i ? e : `${e.slice(0, i)}${n}`;
}
var Ft;
function P() {
  return (P = e(() => {
    Ft = /(\S+?)\s*=\s*(.*?)(?:;|$)/g;
  }))();
}
function It(e, t, n = 0, r) {
  let i = new Date();
  i.setTime(i.getTime() + n);
  let a = `expires=${i.toUTCString()}`,
    o = r?.crossSite ? `none` : `strict`,
    s = r?.domain ? `;domain=${r.domain}` : ``,
    c = r?.secure ? `;secure` : ``,
    l = r?.partitioned ? `;partitioned` : ``;
  document.cookie = `${e}=${t};${a};path=/;samesite=${o}${s}${c}${l}`;
}
function Lt(e) {
  let t = jt(document.cookie, e);
  if (t !== ``) return t;
}
function Rt(e) {
  return Mt(document.cookie).get(e) || [];
}
function zt(e) {
  return ((Wt ||= Nt(document.cookie)), Wt.get(e));
}
function Bt(e, t) {
  It(e, ``, 0, t);
}
function Vt(
  e = w.location?.hostname ?? ``,
  t = typeof document < `u` ? document.referrer : ``,
) {
  if (!(typeof document > `u`)) {
    if (Gt === void 0) {
      let n = Ht(e, t);
      if (n) {
        let e = `dd_site_test_${N()}`,
          t = n.split(`.`),
          r = t.pop();
        for (; t.length && !Lt(e); )
          ((r = `${t.pop()}.${r}`), It(e, `test`, v, { domain: r }));
        (Bt(e, { domain: r }), (Gt = r));
      }
    }
    return Gt;
  }
}
function Ht(e, t) {
  try {
    return e || Je(t).hostname;
  } catch {}
}
function Ut(e) {
  let t = {};
  if (
    ((t.secure =
      e.useSecureSessionCookie || e.usePartitionedCrossSiteSessionCookie),
    (t.crossSite = e.usePartitionedCrossSiteSessionCookie),
    (t.partitioned = e.usePartitionedCrossSiteSessionCookie),
    e.trackSessionAcrossSubdomains)
  ) {
    let e = Vt();
    if (!e) return;
    t.domain = e;
  }
  return t;
}
var Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    (P(), Ze(), T(), x());
  }))();
}
function qt(e, t, n = !1) {
  return e.some((e) => {
    try {
      if (typeof e == `function`) return e(t);
      if (e instanceof RegExp) return ((e.lastIndex = 0), e.test(t));
      if (typeof e == `string`) return n ? t.startsWith(e) : e === t;
    } catch (e) {
      E.error(e);
    }
    return !1;
  });
}
function Jt() {
  return (Jt = e(() => {
    D();
  }))();
}
function F(e) {
  return e;
}
function Yt() {
  return (Yt = e(() => {}))();
}
function Xt(e) {
  return Qt.some((t) => e.includes(t));
}
function Zt(e, t = ``) {
  return (
    !Xt(e) &&
    Xt(
      t
        .split(
          `
`,
        )
        .filter((e) => {
          let t = e.trim();
          return t.length && /^at\s+|@/.test(t);
        })[1] || ``,
    )
  );
}
var Qt;
function $t() {
  return ($t = e(() => {
    Qt = [`chrome-extension://`, `moz-extension://`];
  }))();
}
function en(e, t) {
  let n = F(w.location),
    r = n ? n.origin : ``,
    i = e.allowedTrackingOrigins;
  if (!i) return !Zt(r, t) || (E.error(tn), !1);
  let a = qt(i, r);
  return (a || E.error(nn), a);
}
var tn, nn;
function rn() {
  return (rn = e(() => {
    (D(),
      Jt(),
      $t(),
      T(),
      (tn =
        "Running the Browser SDK in a Web extension content script is forbidden unless the `allowedTrackingOrigins` option is provided."),
      (nn = `SDK initialized on a non-allowed domain.`));
  }))();
}
function an(e) {
  try {
    return JSON.parse(e, un);
  } catch {}
}
function on(e) {
  return { ...e };
}
function sn(e, t) {
  return Object.keys(e).some((n) => e[n] === t);
}
function cn(e) {
  return Object.keys(e).length === 0;
}
function ln(e, t) {
  let n = {};
  for (let r of Object.keys(e)) n[r] = t(e[r]);
  return n;
}
var un;
function I() {
  return (I = e(() => {
    un = (e, t) => (e === `__proto__` ? void 0 : t);
  }))();
}
function dn(e) {
  Array.isArray(e) && fn(e.filter((e) => sn(hn, e)));
}
function fn(e) {
  e.forEach((e) => {
    gn.add(e);
  });
}
function pn(e) {
  return gn.has(e);
}
function mn() {
  return gn;
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    (I(),
      (hn = (function (e) {
        return (
          (e.SESSION_REPLAY_RECORD_CANVAS = `session_replay_record_canvas`),
          (e.TRACK_INTAKE_REQUESTS = `track_intake_requests`),
          (e.TRACK_WEBSOCKETS = `track_websockets`),
          e
        );
      })({})),
      (gn = new Set()));
  }))();
}
function vn(e, t) {
  let n = w,
    r;
  return (
    n.Zone &&
      typeof n.Zone.__symbol__ == `function` &&
      (r = e[n.Zone.__symbol__(t)]),
    (r ||= e[t]),
    r
  );
}
function yn() {
  return (yn = e(() => {
    T();
  }))();
}
function L(e, t) {
  return vn(w, `setTimeout`)(O(e), t);
}
function R(e) {
  vn(w, `clearTimeout`)(e);
}
function bn(e, t) {
  return vn(w, `setInterval`)(O(e), t);
}
function xn(e) {
  vn(w, `clearInterval`)(e);
}
function z() {
  return (z = e(() => {
    (A(), yn(), T());
  }))();
}
function Sn(e, t, n) {
  let r = n?.leading === void 0 || n.leading,
    i = n?.trailing === void 0 || n.trailing,
    a = !1,
    o,
    s;
  return {
    throttled: (...n) => {
      if (a) {
        o = n;
        return;
      }
      (r ? e(...n) : (o = n),
        (a = !0),
        (s = L(() => {
          (i && o && e(...o), (a = !1), (o = void 0));
        }, t)));
    },
    cancel: () => {
      (R(s), (a = !1), (o = void 0));
    },
  };
}
function B() {}
function V() {
  return (V = e(() => {
    z();
  }))();
}
function Cn(e) {
  let t = [],
    n = On(e, `stack`),
    r = String(e);
  if (
    (n?.startsWith(r) && (n = n.slice(r.length)),
    n &&
      n
        .split(
          `
`,
        )
        .forEach((e) => {
          let n = wn(e) || Tn(e) || En(e) || Dn(e);
          n && (!n.func && n.line && (n.func = Nn), t.push(n));
        }),
    t.length > 0 && Mn() && e instanceof Error)
  ) {
    let n = [],
      r = e;
    for (; (r = Object.getPrototypeOf(r)) && jn(r); ) {
      let e = r.constructor?.name || Nn;
      n.push(e);
    }
    for (let e = n.length - 1; e >= 0 && t[0]?.func === n[e]; e--) t.shift();
  }
  return { message: On(e, `message`), name: On(e, `name`), stack: t };
}
function wn(e) {
  let t = In.exec(e);
  if (!t) return;
  let n = t[2]?.indexOf(`native`) === 0,
    r = t[2]?.indexOf(`eval`) === 0,
    i = Ln.exec(t[2]);
  return (
    r && i && ((t[2] = i[1]), (t[3] = i[2]), (t[4] = i[3])),
    {
      args: n ? [t[2]] : [],
      column: t[4] ? +t[4] : void 0,
      func: t[1] || Nn,
      line: t[3] ? +t[3] : void 0,
      url: n ? void 0 : t[2],
    }
  );
}
function Tn(e) {
  let t = Rn.exec(e);
  if (t)
    return {
      args: [],
      column: t[4] ? +t[4] : void 0,
      func: t[1] || Nn,
      line: t[3] ? +t[3] : void 0,
      url: t[2],
    };
}
function En(e) {
  let t = zn.exec(e);
  if (t)
    return {
      args: [],
      column: t[4] ? +t[4] : void 0,
      func: t[1] || Nn,
      line: +t[3],
      url: t[2],
    };
}
function Dn(e) {
  let t = Bn.exec(e);
  if (!t) return;
  let n = t[3] && t[3].indexOf(` > eval`) > -1,
    r = Vn.exec(t[3]);
  return (
    n && r && ((t[3] = r[1]), (t[4] = r[2]), (t[5] = void 0)),
    {
      args: t[2] ? t[2].split(`,`) : [],
      column: t[5] ? +t[5] : void 0,
      func: t[1] || Nn,
      line: t[4] ? +t[4] : void 0,
      url: t[3],
    }
  );
}
function On(e, t) {
  return we(e) && typeof e[t] == `string` ? e[t] : void 0;
}
function kn(e, t, n, r) {
  if (t === void 0) return;
  let { name: i, message: a } = An(e);
  return { name: i, message: a, stack: [{ url: t, column: r, line: n }] };
}
function An(e) {
  let t, n;
  return (
    {}.toString.call(e) === `[object String]` && ([, t, n] = Hn.exec(e)),
    { name: t, message: n }
  );
}
function jn(e) {
  return String(e.constructor).startsWith(`class `);
}
function Mn() {
  if (Un !== void 0) return Un;
  class e extends Error {
    constructor() {
      (super(), (this.name = `Error`));
    }
  }
  let [t, n] = [e, Error].map((e) => new e());
  return ((Un = jn(Object.getPrototypeOf(t)) && n.stack !== t.stack), Un);
}
var Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn, Hn, Un;
function Wn() {
  return (Wn = e(() => {
    ((Nn = `?`),
      (Pn = `((?:blob|native|eval|<anonymous>|[a-zA-Z][a-zA-Z0-9+.-]*:\\/\\/|\\w+\\.|\\/).*?)`),
      (Fn = `(?::(\\d+))`),
      (In = RegExp(`^\\s*at (.*?) ?\\(${Pn}${Fn}?${Fn}?\\)?\\s*$`, `i`)),
      (Ln = RegExp(`\\((\\S*)${Fn}${Fn}\\)`)),
      (Rn = RegExp(
        `^\\s*at\\s*(?:(.*)?(?: @))?\\s*${Pn}${Fn}?${Fn}??\\s*$`,
        `i`,
      )),
      (zn =
        /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i),
      (Bn =
        /^\s*(.*?)(?:\((.*?)\))?(?:(?:(?:^|@)((?:file|https?|blob|chrome|webpack|resource|capacitor|\[native).*?|[^@]*bundle|\[wasm code\])(?::(\d+))?(?::(\d+))?)|@)\s*$/i),
      (Vn = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i),
      (Hn =
        /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?([\s\S]*)$/));
  }))();
}
function Gn(e) {
  let t = Error(e);
  t.name = `HandlingStack`;
  let n;
  return (
    it(() => {
      let e = Cn(t);
      ((e.stack = e.stack.slice(2)), (n = Kn(e)));
    }),
    n
  );
}
function Kn(e) {
  let t = qn(e);
  return (
    e.stack.forEach((e) => {
      let n = e.func === `?` ? `<anonymous>` : e.func,
        r = e.args && e.args.length > 0 ? `(${e.args.join(`, `)})` : ``,
        i = e.line ? `:${e.line}` : ``,
        a = e.line && e.column ? `:${e.column}` : ``;
      t += `\n  at ${n}${r} @ ${e.url}${i}${a}`;
    }),
    t
  );
}
function qn(e) {
  return `${e.name || `Error`}: ${e.message}`;
}
function Jn() {
  return (Jn = e(() => {
    (A(), Wn());
  }))();
}
function Yn(e, t, n, { computeHandlingStack: r } = {}) {
  let i = e[t];
  if (typeof i != `function`) {
    if (t in e && typeof t == `string` && t.startsWith(`on`)) i = B;
    else return { stop: B };
  }
  let a = !1,
    { stop: o } = Zn(e, t, i, function () {
      if (a) return i.apply(this, arguments);
      let e = Array.from(arguments);
      return Qn(
        n,
        {
          target: this,
          parameters: e,
          handlingStack: r ? Gn(`instrumented method`) : void 0,
        },
        () => i.apply(this, e),
      );
    });
  return {
    stop: () => {
      ((a = !0), o());
    },
  };
}
function Xn(e, t, n, { computeHandlingStack: r } = {}) {
  let i = e[t];
  if (typeof i != `function`) return { stop: B };
  let a = !1,
    o = function () {
      if (!new.target) return Reflect.apply(i, this, Array.from(arguments));
      let e = new.target === o ? i : new.target;
      if (a) return Reflect.construct(i, arguments, e);
      let t = Array.from(arguments);
      return Qn(
        n,
        {
          parameters: t,
          handlingStack: r ? Gn(`instrumented constructor`) : void 0,
        },
        () => Reflect.construct(i, t, e),
      );
    },
    s = $n(o, i),
    { stop: c } = Zn(e, t, i, o);
  return {
    stop: () => {
      ((a = !0), s(), c());
    },
  };
}
function Zn(e, t, n, r) {
  return (
    (e[t] = r),
    {
      stop: () => {
        e[t] === r && (e[t] = n);
      },
    }
  );
}
function Qn(e, t, n) {
  let r;
  it(e, null, [
    {
      ...t,
      onPostCall: (e) => {
        r = e;
      },
    },
  ]);
  let i = n();
  return (r && it(r, null, [i]), i);
}
function $n(e, t) {
  for (let n of [].concat(
    Object.getOwnPropertyNames(t),
    Object.getOwnPropertySymbols(t),
  )) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    Object.defineProperty(e, n, r);
  }
  let { stop: n } = Zn(t.prototype, `constructor`, t.prototype.constructor, e);
  return n;
}
function er(e, t, n) {
  let r = Object.getOwnPropertyDescriptor(e, t);
  if (!r?.set || !r.configurable) return { stop: B };
  let i = B,
    a = (e, t) => {
      L(() => {
        a !== i && n(e, t);
      }, 0);
    },
    o = function (e) {
      (r.set.call(this, e), a(this, e));
    };
  return (
    Object.defineProperty(e, t, { set: o }),
    {
      stop: () => {
        (Object.getOwnPropertyDescriptor(e, t)?.set === o &&
          Object.defineProperty(e, t, r),
          (a = i));
      },
    }
  );
}
function tr() {
  return (tr = e(() => {
    (A(), z(), V(), Jn());
  }))();
}
function H(e, t, n, r) {
  return nr(e, [t], n, r);
}
function nr(e, t, n, { once: r, capture: i, passive: a } = {}) {
  let o = O((e) => {
      (e.isTrusted || e.__ddIsTrusted || ar !== !1) && (r && u(), n(e));
    }),
    s = a ? { capture: i, passive: a } : i,
    c =
      window.EventTarget && e instanceof EventTarget
        ? window.EventTarget.prototype
        : e,
    l = vn(c, `addEventListener`);
  t.forEach((t) => l.call(e, t, o, s));
  function u() {
    let n = vn(c, `removeEventListener`);
    t.forEach((t) => n.call(e, t, o, s));
  }
  return { stop: u };
}
function rr(e, t) {
  if (!e) return !1;
  try {
    return (H(e, t, B).stop(), !0);
  } catch {
    return !1;
  }
}
function ir(e) {
  ar !== !0 && (ar = e ?? !1);
}
var U, ar;
function W() {
  return (W = e(() => {
    (A(),
      yn(),
      V(),
      (U = (function (e) {
        return (
          (e.BEFORE_UNLOAD = `beforeunload`),
          (e.CLICK = `click`),
          (e.DBL_CLICK = `dblclick`),
          (e.KEY_DOWN = `keydown`),
          (e.LOAD = `load`),
          (e.POP_STATE = `popstate`),
          (e.SCROLL = `scroll`),
          (e.TOUCH_START = `touchstart`),
          (e.TOUCH_END = `touchend`),
          (e.TOUCH_MOVE = `touchmove`),
          (e.VISIBILITY_CHANGE = `visibilitychange`),
          (e.PAGE_SHOW = `pageshow`),
          (e.FREEZE = `freeze`),
          (e.RESUME = `resume`),
          (e.DOM_CONTENT_LOADED = `DOMContentLoaded`),
          (e.POINTER_DOWN = `pointerdown`),
          (e.POINTER_UP = `pointerup`),
          (e.POINTER_CANCEL = `pointercancel`),
          (e.HASH_CHANGE = `hashchange`),
          (e.PAGE_HIDE = `pagehide`),
          (e.MOUSE_DOWN = `mousedown`),
          (e.MOUSE_UP = `mouseup`),
          (e.MOUSE_MOVE = `mousemove`),
          (e.FOCUS = `focus`),
          (e.BLUR = `blur`),
          (e.CONTEXT_MENU = `contextmenu`),
          (e.RESIZE = `resize`),
          (e.CHANGE = `change`),
          (e.INPUT = `input`),
          (e.PLAY = `play`),
          (e.PAUSE = `pause`),
          (e.SECURITY_POLICY_VIOLATION = `securitypolicyviolation`),
          (e.SELECTION_CHANGE = `selectionchange`),
          (e.STORAGE = `storage`),
          (e.UNHANDLED_REJECTION = `unhandledrejection`),
          e
        );
      })({})));
  }))();
}
function or(e) {
  return ur.test(e) ? new TextEncoder().encode(e).length : e.length;
}
function sr(e) {
  if (e.length === 1) return e[0];
  let t = e.reduce((e, t) => e + t.length, 0),
    n = new Uint8Array(t),
    r = 0;
  for (let t of e) (n.set(t, r), (r += t.length));
  return n;
}
var cr, lr, ur;
function dr() {
  return (dr = e(() => {
    ((cr = 1024), (lr = 1024 * cr), (ur = /[^\u0000-\u007F]/));
  }))();
}
function fr(e, t, n) {
  if (typeof e != `object` || !e) return JSON.stringify(e);
  let r = pr(Object.prototype),
    i = pr(Array.prototype),
    a = pr(Object.getPrototypeOf(e)),
    o = pr(e);
  try {
    return JSON.stringify(e, t, n);
  } catch {
    return `<error: unable to serialize object>`;
  } finally {
    (r(), i(), a(), o());
  }
}
function pr(e) {
  let t = e,
    n = t.toJSON;
  return n
    ? (delete t.toJSON,
      () => {
        t.toJSON = n;
      })
    : B;
}
function mr() {
  return (mr = e(() => {
    V();
  }))();
}
function G(e, t = xr) {
  let n = pr(Object.prototype),
    r = pr(Array.prototype);
  try {
    let n = [],
      r = new WeakMap(),
      i = hr(e, Sr, void 0, n, r),
      a = JSON.stringify(i),
      o = a ? a.length : 0;
    if (o > t) {
      br(t, `discarded`, e);
      return;
    }
    for (; n.length > 0 && o < t; ) {
      let i = n.shift(),
        a = 0;
      if (Array.isArray(i.source))
        for (let s = 0; s < i.source.length; s++) {
          let c = hr(i.source[s], i.path, s, n, r);
          if (
            ((o += c === void 0 ? 4 : JSON.stringify(c).length),
            (o += a),
            (a = 1),
            o > t)
          ) {
            br(t, `truncated`, e);
            break;
          }
          i.target[s] = c;
        }
      else
        for (let s in i.source)
          if (Object.prototype.hasOwnProperty.call(i.source, s)) {
            let c = hr(i.source[s], i.path, s, n, r);
            if (
              (c !== void 0 &&
                ((o += JSON.stringify(c).length + a + s.length + Cr), (a = 1)),
              o > t)
            ) {
              br(t, `truncated`, e);
              break;
            }
            i.target[s] = c;
          }
    }
    return i;
  } finally {
    (n(), r());
  }
}
function hr(e, t, n, r, i) {
  let a = yr(e);
  if (!a || typeof a != `object`) return gr(a);
  let o = _r(a);
  if (o !== `[Object]` && o !== `[Array]` && o !== `[Error]`) return o;
  let s = e;
  if (i.has(s)) return `[Reference seen at ${i.get(s)}]`;
  let c = n === void 0 ? t : `${t}.${n}`,
    l = Array.isArray(a) ? [] : {};
  return (i.set(s, c), r.push({ source: a, target: l, path: c }), l);
}
function gr(e) {
  return typeof e == `bigint`
    ? `[BigInt] ${e.toString()}`
    : typeof e == `function`
      ? `[Function] ${e.name || `unknown`}`
      : typeof e == `symbol`
        ? `[Symbol] ${e.description || e.toString()}`
        : e;
}
function _r(e) {
  try {
    if (e instanceof Event) return vr(e);
    if (e instanceof RegExp) return `[RegExp] ${e.toString()}`;
    let t = Object.prototype.toString.call(e).match(/\[object (.*)\]/);
    if (t?.[1]) return `[${t[1]}]`;
  } catch {}
  return `[Unserializable]`;
}
function vr(e) {
  return {
    type: e.type,
    isTrusted: e.isTrusted,
    currentTarget: e.currentTarget ? _r(e.currentTarget) : null,
    target: e.target ? _r(e.target) : null,
  };
}
function yr(e) {
  if ((typeof e != `object` || !e) && typeof e != `function`) return e;
  let t = e;
  if (typeof t.toJSON == `function`)
    try {
      return t.toJSON();
    } catch {}
  return e;
}
function br(e, t, n) {
  E.warn(
    `The data provided has been ${t} as it is over the limit of ${e} characters:`,
    n,
  );
}
var xr, Sr, Cr;
function wr() {
  return (wr = e(() => {
    (D(), dr(), mr(), (xr = 220 * cr), (Sr = `$`), (Cr = 3));
  }))();
}
function Tr(e) {
  try {
    return (
      e instanceof Error ||
      Object.prototype.toString.call(e) === `[object Error]`
    );
  } catch {
    return !1;
  }
}
var Er;
function Dr() {
  return (Dr = e(() => {
    Er = `No stack, consider using an instance of Error`;
  }))();
}
function Or(e) {
  let {
      env: t,
      service: n,
      version: r,
      datacenter: i,
      sdkVersion: a,
      variant: o,
    } = e,
    s = [kr(`sdk_version`, a ?? `7.9.0`)];
  return (
    t && s.push(kr(`env`, t)),
    n && s.push(kr(`service`, n)),
    r && s.push(kr(`version`, r)),
    i && s.push(kr(`datacenter`, i)),
    o && s.push(kr(`variant`, o)),
    s
  );
}
function kr(e, t) {
  let n = t ? `${e}:${t}` : e;
  return (
    (n.length > 200 || jr(n)) &&
      E.warn(
        `Tag ${n} doesn't meet tag requirements and will be sanitized. ${Fe} ${Pe}/getting_started/tagging/#defining-tags`,
      ),
    Ar(n)
  );
}
function Ar(e) {
  return e.replace(/,/g, `_`);
}
function jr(e) {
  return RegExp(`[^\\p{Ll}\\p{Lo}0-9_:./-]`, `u`).test(e);
}
function Mr() {
  return (Mr = e(() => {
    D();
  }))();
}
function Nr(e, t) {
  let n = w.__ddBrowserSdkExtensionCallback;
  n && n({ type: e, payload: t });
}
function Pr() {
  return (Pr = e(() => {
    T();
  }))();
}
var Fr, Ir, Lr;
function Rr() {
  return (Rr = e(() => {
    ((Fr = {
      AGENT: `agent`,
      CONSOLE: `console`,
      CUSTOM: `custom`,
      LOGGER: `logger`,
      NETWORK: `network`,
      SOURCE: `source`,
      REPORT: `report`,
    }),
      (Ir = (function (e) {
        return ((e.UNCAUGHT = `Uncaught`), (e.PROVIDED = `Provided`), e);
      })({})),
      (Lr = (function (e) {
        return ((e.HANDLED = `handled`), (e.UNHANDLED = `unhandled`), e);
      })({})));
  }))();
}
function zr() {
  let { navigator: e } = w;
  return {
    status: e?.onLine ? `connected` : `not_connected`,
    interfaces: e?.connection?.type ? [e.connection.type] : void 0,
    effective_type: e?.connection?.effectiveType,
  };
}
function Br() {
  return (Br = e(() => {
    T();
  }))();
}
function Vr(e, t) {
  return vn(w, `fetch`)(e, t);
}
function Hr() {
  return (Hr = e(() => {
    (yn(), T());
  }))();
}
function Ur(e) {
  return e >= 500;
}
function Wr(e) {
  try {
    return e.clone();
  } catch {
    return;
  }
}
function Gr(e, t, n, r, i, a) {
  t.transportStatus === 0 &&
  t.queuedPayloads.size() === 0 &&
  t.bandwidthMonitor.canHandle(e)
    ? qr(e, t, n, a, {
        onSuccess: () => Jr(0, t, n, r, i, a),
        onFailure: () => {
          (t.queuedPayloads.enqueue(e) ||
            a.notify({
              type: `queue-full`,
              bandwidth: t.bandwidthMonitor.stats(),
              payload: e,
            }),
            Kr(t, n, r, i, a));
        },
      })
    : t.queuedPayloads.enqueue(e) ||
      a.notify({
        type: `queue-full`,
        bandwidth: t.bandwidthMonitor.stats(),
        payload: e,
      });
}
function Kr(e, t, n, r, i) {
  e.transportStatus === 2 &&
    L(() => {
      qr(e.queuedPayloads.first(), e, t, i, {
        onSuccess: () => {
          (e.queuedPayloads.dequeue(),
            (e.currentBackoffTime = ni),
            Jr(1, e, t, n, r, i));
        },
        onFailure: () => {
          ((e.currentBackoffTime = Math.min(ti, e.currentBackoffTime * 2)),
            Kr(e, t, n, r, i));
        },
      });
    }, e.currentBackoffTime);
}
function qr(e, t, n, r, { onSuccess: i, onFailure: a }) {
  (t.bandwidthMonitor.add(e),
    n(e, (n) => {
      (t.bandwidthMonitor.remove(e),
        Yr(n)
          ? ((t.transportStatus =
              t.bandwidthMonitor.ongoingRequestCount > 0 ? 1 : 2),
            (e.retry = {
              count: e.retry ? e.retry.count + 1 : 1,
              lastFailureStatus: n.status,
            }),
            r.notify({
              type: `failure`,
              bandwidth: t.bandwidthMonitor.stats(),
              payload: e,
            }),
            a())
          : ((t.transportStatus = 0),
            r.notify({
              type: `success`,
              bandwidth: t.bandwidthMonitor.stats(),
              payload: e,
            }),
            i()));
    }));
}
function Jr(e, t, n, r, i, a) {
  e === 0 &&
    t.queuedPayloads.isFull() &&
    !t.queueFullReported &&
    (i(`Reached max ${r} events size queued for upload: ${ei / lr}MiB`),
    (t.queueFullReported = !0));
  let o = t.queuedPayloads;
  for (t.queuedPayloads = Zr(); o.size() > 0; ) Gr(o.dequeue(), t, n, r, i, a);
}
function Yr(e) {
  return (
    e.type !== `opaque` &&
    ((e.status === 0 && !navigator.onLine) ||
      e.status === 408 ||
      e.status === 429 ||
      Ur(e.status))
  );
}
function Xr() {
  return {
    transportStatus: 0,
    currentBackoffTime: ni,
    bandwidthMonitor: Qr(),
    queuedPayloads: Zr(),
    queueFullReported: !1,
  };
}
function Zr() {
  let e = [];
  return {
    bytesCount: 0,
    enqueue(t) {
      return (
        !this.isFull() && (e.push(t), (this.bytesCount += t.bytesCount), !0)
      );
    },
    first() {
      return e[0];
    },
    dequeue() {
      let t = e.shift();
      return (t && (this.bytesCount -= t.bytesCount), t);
    },
    size() {
      return e.length;
    },
    isFull() {
      return this.bytesCount >= ei;
    },
  };
}
function Qr() {
  return {
    ongoingRequestCount: 0,
    ongoingByteCount: 0,
    canHandle(e) {
      return (
        this.ongoingRequestCount === 0 ||
        (this.ongoingByteCount + e.bytesCount <= $r &&
          this.ongoingRequestCount < 32)
      );
    },
    add(e) {
      ((this.ongoingRequestCount += 1),
        (this.ongoingByteCount += e.bytesCount));
    },
    remove(e) {
      (--this.ongoingRequestCount, (this.ongoingByteCount -= e.bytesCount));
    },
    stats() {
      return {
        ongoingByteCount: this.ongoingByteCount,
        ongoingRequestCount: this.ongoingRequestCount,
      };
    },
  };
}
var $r, ei, ti, ni;
function ri() {
  return (ri = e(() => {
    (z(), dr(), x(), ($r = 80 * cr), (ei = 20 * lr), (ti = y), (ni = v));
  }))();
}
function ii(e, t, n = ci) {
  let r = new j(),
    i = Xr();
  return {
    observable: r,
    send: (n) => {
      for (let a of e)
        Gr(
          n,
          i,
          (e, t) => {
            si(a, e, t);
          },
          a.trackType,
          t,
          r,
        );
    },
    sendOnExit: (t) => {
      for (let r of e) ai(r, n, t);
    },
  };
}
function ai(e, t, n) {
  if (n.bytesCount < t)
    try {
      let t = e.build(`beacon`, n);
      if (navigator.sendBeacon(t, n.data)) return;
    } catch (e) {
      oi(e);
    }
  si(e, n);
}
function oi(e) {
  li || ((li = !0), k(e));
}
function si(e, t, n) {
  Vr(e.build(`fetch`, t), { method: `POST`, body: t.data, mode: `cors` })
    .then(O((e) => n?.({ status: e.status, type: e.type })))
    .catch(O(() => n?.({ status: 0 })));
}
var ci, li;
function ui() {
  return (ui = e(() => {
    (A(), M(), dr(), Hr(), ri(), (ci = 16 * cr), (li = !1));
  }))();
}
function di() {
  let e = hi();
  if (e)
    return {
      getCapabilities() {
        return JSON.parse(e.getCapabilities?.() || `[]`);
      },
      getPrivacyLevel() {
        return e.getPrivacyLevel?.();
      },
      getIsTraceSampled() {
        return JSON.parse(e.getIsTraceSampled?.() || `null`);
      },
      getAllowedWebViewHosts() {
        return JSON.parse(e.getAllowedWebViewHosts());
      },
      send(t, n, r) {
        let i = r ? { id: r } : void 0;
        e.send(JSON.stringify({ eventType: t, event: n, view: i }));
      },
    };
}
function fi(e) {
  let t = di();
  return !!t && t.getCapabilities().includes(e);
}
function pi(e = w.location?.hostname) {
  return (
    di()
      ?.getAllowedWebViewHosts()
      .some((t) => mi(e, t)) ?? !1
  );
}
function mi(e, t) {
  if (!t.includes(`*`)) return e === t || e.endsWith(`.${t}`);
  let n = t.split(`*`);
  if (n.length !== 2)
    return (
      E.error(
        `Invalid WebView host pattern "${t}": only one wildcard (*) is supported.`,
      ),
      !1
    );
  let [r, i] = n;
  return e.length > r.length + i.length && e.startsWith(r) && e.endsWith(i);
}
function hi() {
  return w.DatadogEventBridge;
}
var gi;
function _i() {
  return (_i = e(() => {
    (D(),
      T(),
      (gi = (function (e) {
        return ((e.RECORDS = `records`), (e.PROFILES = `profiles`), e);
      })({})));
  }))();
}
function vi(e, t) {
  for (let n = e.length - 1; n >= 0; --n) {
    let r = e[n];
    if (t(r, n, e)) return r;
  }
}
function yi(e) {
  return Object.values(e);
}
function bi(e) {
  return Object.entries(e);
}
function xi() {
  return (xi = e(() => {}))();
}
function Si() {
  return new j((e) => {
    let t = w.window;
    if (!t) return;
    let { stop: n } = nr(
        t,
        [`visibilitychange`, `freeze`],
        (t) => {
          t.type === `visibilitychange` && document.visibilityState === `hidden`
            ? e.notify({ reason: wi.HIDDEN })
            : t.type === `freeze` && e.notify({ reason: wi.FROZEN });
        },
        { capture: !0 },
      ),
      r = H(t, `beforeunload`, () => {
        e.notify({ reason: wi.UNLOADING });
      }).stop;
    return () => {
      (n(), r());
    };
  });
}
function Ci(e) {
  return yi(wi).includes(e);
}
var wi;
function Ti() {
  return (Ti = e(() => {
    (M(),
      W(),
      T(),
      (wi = {
        HIDDEN: `visibility_hidden`,
        UNLOADING: `before_unload`,
        PAGEHIDE: `page_hide`,
        FROZEN: `page_frozen`,
      }));
  }))();
}
function Ei() {
  let e = ``,
    t = 0;
  return {
    isAsync: !1,
    get isEmpty() {
      return !e;
    },
    write(n, r) {
      let i = or(n);
      ((t += i), (e += n), r && r(i));
    },
    finish(e) {
      e(this.finishSync());
    },
    finishSync() {
      let n = {
        output: e,
        outputBytesCount: t,
        rawBytesCount: t,
        pendingData: ``,
      };
      return ((e = ``), (t = 0), n);
    },
    estimateEncodedBytesCount(e) {
      return e.length;
    },
  };
}
function Di() {
  return (Di = e(() => {
    dr();
  }))();
}
function Oi({ pageMayExitObservable: e }) {
  let t,
    n = new j(),
    r = e.subscribe((e) => {
      t = e.reason;
      try {
        n.notify(e.reason);
      } finally {
        t = void 0;
      }
      s(e.reason);
    }),
    i = new j(() => () => {
      r.unsubscribe();
    }),
    a = 0,
    o = 0;
  function s(e) {
    if (o === 0) return;
    let t = o,
      n = a;
    ((o = 0),
      (a = 0),
      u(),
      i.notify({ reason: e, messagesCount: t, bytesCount: n }));
  }
  let c;
  function l() {
    c === void 0 &&
      (c = L(() => {
        s(`duration_limit`);
      }, ki));
  }
  function u() {
    (R(c), (c = void 0));
  }
  return {
    flushObservable: i,
    prepareUrgentFlushObservable: n,
    forceFlush: s,
    get messagesCount() {
      return o;
    },
    notifyBeforeAddMessage(e) {
      (a + e >= ci && s(t ?? `bytes_limit`), (o += 1), (a += e), l());
    },
    notifyAfterAddMessage(e = 0) {
      ((a += e),
        o >= Ai ? s(t ?? `messages_limit`) : a >= ci && s(t ?? `bytes_limit`));
    },
  };
}
var ki, Ai;
function ji() {
  return (ji = e(() => {
    (M(), z(), ui(), T(), x(), (ki = 30 * v), (Ai = We ? 1 : 50));
  }))();
}
function Mi({ encoder: e = Ei(), endpoints: t, reportError: n }) {
  let r = F(ii)(t, n),
    i = F(Si)(),
    a = F(Oi)({ pageMayExitObservable: i }),
    o = {},
    s = a.flushObservable.subscribe((e) => u(e));
  function c(t, n, r) {
    if (r !== void 0) {
      let i;
      (o[r] === void 0
        ? (a.notifyBeforeAddMessage(n), (i = 0))
        : (i = n - e.estimateEncodedBytesCount(o[r])),
        (o[r] = t),
        a.notifyAfterAddMessage(i));
    } else
      (a.notifyBeforeAddMessage(n),
        e.write(e.isEmpty ? t : `\n${t}`, (e) => {
          a.notifyAfterAddMessage(e - n);
        }));
  }
  function l(t, n) {
    let r = fr(t),
      i = e.estimateEncodedBytesCount(r);
    if (i >= Pi) {
      E.warn(
        `Discarded a message whose size was bigger than the maximum allowed size ${Pi / cr}KiB. ${Fe} ${Qe}/#technical-limitations`,
      );
      return;
    }
    c(r, i, n);
  }
  function u(t) {
    let n = yi(o).join(`
`);
    o = {};
    let i = Ci(t.reason),
      a = i ? r.sendOnExit : r.send;
    if (i && e.isAsync) {
      let t = e.finishSync();
      t.outputBytesCount && a(Ni(t));
      let r = [t.pendingData, n].filter(Boolean).join(`
`);
      r && a({ data: r, bytesCount: or(r) });
    } else
      (n && e.write(e.isEmpty ? n : `\n${n}`),
        e.finish((e) => {
          a(Ni(e));
        }));
  }
  return {
    get isEmpty() {
      return a.messagesCount === 0;
    },
    add: l,
    upsert: l,
    prepareUrgentFlushObservable: a.prepareUrgentFlushObservable,
    forceFlush: a.forceFlush,
    flushObservable: a.flushObservable,
    stop: s.unsubscribe,
  };
}
function Ni(e) {
  let t;
  return (
    (t =
      typeof e.output == `string`
        ? e.output
        : new Blob([e.output], { type: `text/plain` })),
    { data: t, bytesCount: e.outputBytesCount, encoding: e.encoding }
  );
}
var Pi;
function Fi() {
  return (Fi = e(() => {
    (D(), dr(), mr(), ui(), Ti(), Di(), ji(), (Pi = 256 * cr));
  }))();
}
var Ii;
function Li() {
  return (Li = e(() => {
    Ii = { LOG: `log`, CONFIGURATION: `configuration`, USAGE: `usage` };
  }))();
}
function Ri() {
  let e = [];
  return {
    register(t) {
      return (
        e.push(t),
        {
          unregister() {
            e = e.filter((e) => e !== t);
          },
        }
      );
    },
    trigger(t) {
      let n = [];
      for (let r of e) {
        let e = r(t);
        if (e === `DISCARDED`) return zi;
        e !== `SKIPPED` && n.push(e);
      }
      return Ae(...n);
    },
  };
}
var zi, K;
function q() {
  return (q = e(() => {
    (Me(), (zi = `DISCARDED`), (K = `SKIPPED`));
  }))();
}
function Bi(e) {
  return e !== 0 && Math.random() * 100 <= e;
}
function Vi() {
  return ((aa ||= new ct(100)), aa);
}
function Hi(e, t, n, r) {
  let i = new j(),
    { enabled: a, metricsEnabled: o } = Ui(e, t, n, i, r),
    { stop: s } = Wi(t, i);
  return { stop: s, enabled: a, metricsEnabled: o };
}
function Ui(e, t, n, r, i, a = na, o = ia) {
  let s = {},
    c = !ra.includes(t.site) && Bi(t.telemetrySampleRate),
    u = {
      [Ii.LOG]: c,
      [Ii.CONFIGURATION]: c && Bi(t.telemetryConfigurationSampleRate),
      [Ii.USAGE]: c && Bi(t.telemetryUsageSampleRate),
      metric: c && Bi(a),
    },
    d = Gi(),
    f = Vi();
  return (
    f.subscribe(({ rawEvent: t, metricName: i }) => {
      if ((i && !u.metric) || !u[t.type]) return;
      let a = i || t.status || t.type,
        c = s[a];
      if (((c ||= s[a] = new Set()), c.size >= o)) return;
      let f = fr(t);
      if (c.has(f)) return;
      let m = n.trigger({ startTime: l().relative });
      if (m === `DISCARDED`) return;
      let h = p(m, e, t, d);
      (r.notify(h), Nr(`telemetry`, h), c.add(f));
    }),
    f.unbuffer(),
    tt(Ji),
    { enabled: c, metricsEnabled: u.metric }
  );
  function p(e, n, r, a) {
    return Ae(
      {
        type: `telemetry`,
        date: l().timeStamp,
        service: n,
        version: `7.9.0`,
        source: `browser`,
        _dd: { format_version: 2 },
        telemetry: Ae(r, {
          runtime_env: a,
          connectivity: zr(),
          sdk_setup: `npm`,
          sdk_name: i,
        }),
        ddtags: Or(t).join(`,`),
        experimental_features: Array.from(mn()),
      },
      e,
    );
  }
}
function Wi(e, t) {
  let n = [];
  if (pi()) {
    let e = di(),
      r = t.subscribe((t) => e.send(`internal_telemetry`, t));
    n.push(r.unsubscribe);
  } else {
    let r = [bt(e, `rum`)],
      i = xt(e, `rum`);
    i && Ki(e) && r.push(i);
    let a = Mi({ endpoints: r, reportError: B });
    n.push(a.stop);
    let o = t.subscribe(a.add);
    n.push(o.unsubscribe);
  }
  return { stop: () => n.forEach((e) => e()) };
}
function Gi() {
  return { is_local_file: w.location?.protocol === `file:`, is_worker: We };
}
function Ki(e) {
  return e.site === pt;
}
function qi(e, t) {
  (Ve() && E.debug(`[Telemetry]`, e, t),
    Vi().notify({
      rawEvent: { type: Ii.LOG, message: e, status: `debug`, ...t },
    }));
}
function Ji(e, t) {
  Vi().notify({ rawEvent: { type: Ii.LOG, status: `error`, ...Zi(e), ...t } });
}
function Yi(e) {
  Vi().notify({ rawEvent: { type: Ii.CONFIGURATION, configuration: e } });
}
function Xi(e, t) {
  Vi().notify({
    rawEvent: { type: Ii.LOG, message: e, status: `debug`, ...t },
    metricName: e,
  });
}
function J(e) {
  Vi().notify({ rawEvent: { type: Ii.USAGE, usage: e } });
}
function Zi(e) {
  if (Tr(e)) {
    let t = Cn(e);
    return { error: { kind: t.name, stack: Kn(Qi(t)) }, message: t.message };
  }
  return { error: { stack: Er }, message: `Uncaught ${fr(e)}` };
}
function Qi(e) {
  return (
    (e.stack = e.stack.filter(
      (e) => !e.url || $i.some((t) => e.url.startsWith(t)),
    )),
    e
  );
}
var $i, ea, ta, na, ra, ia, aa;
function oa() {
  return (oa = e(() => {
    (D(),
      A(),
      M(),
      _n(),
      V(),
      Wn(),
      Jn(),
      mr(),
      Dr(),
      Mr(),
      Pr(),
      Br(),
      _i(),
      Fi(),
      Li(),
      yt(),
      Tt(),
      Me(),
      Ue(),
      T(),
      x(),
      q(),
      ($i = [
        `https://www.datadoghq-browser-agent.com`,
        `https://www.datad0g-browser-agent.com`,
        `https://d3uc069fcn7uxw.cloudfront.net`,
        `https://d20xtzwzcl0ceb.cloudfront.net`,
        `http://localhost`,
        `<anonymous>`,
      ]),
      (ea = (function (e) {
        return ((e.LOGS = `browser-logs-sdk`), (e.RUM = `browser-rum-sdk`), e);
      })({})),
      (ta = (function (e) {
        return (
          (e.CUSTOMER_DATA_METRIC_NAME = `Customer data measures`),
          (e.REMOTE_CONFIGURATION_METRIC_NAME = `remote configuration metrics`),
          (e.RECORDER_INIT_METRICS_TELEMETRY_NAME = `Recorder init metrics`),
          (e.SEGMENT_METRICS_TELEMETRY_NAME = `Segment network request metrics`),
          (e.SESSION_MANAGER_INIT_METRICS_TELEMETRY_NAME = `Session manager init metrics`),
          e
        );
      })({})),
      (na = 1),
      (ra = [gt, _t]),
      (ia = 15));
  }))();
}
function sa() {
  let e = w.window?.DD_SOURCE_CODE_CONTEXT;
  if (!e) return;
  let t = !1,
    n = !1,
    r = !1;
  for (let [i, a] of Object.entries(e)) {
    if (
      ((t ||= a.ddDebugId !== void 0),
      (n ||= a.service !== void 0),
      (r ||= a.version !== void 0),
      da.has(i))
    )
      continue;
    da.add(i);
    let e = Cn({ stack: i }).stack[0]?.url;
    e && !ua.has(e) && ua.set(e, a);
  }
  fa ||
    ((fa = !0),
    J({
      feature: `source-code-context`,
      use_debug_id: t,
      use_service: n,
      use_version: r,
    }));
}
function ca(e) {
  sa();
  let t = new Set(),
    n = [];
  for (let r of e) {
    if (t.has(r)) continue;
    t.add(r);
    let e = ua.get(r)?.ddDebugId;
    e !== void 0 && n.push({ url: r, id: e });
  }
  return n.length ? n : void 0;
}
function la(e) {
  return (sa(), ua.get(e));
}
var ua, da, fa;
function pa() {
  return (pa = e(() => {
    (Wn(), oa(), T(), (ua = new Map()), (da = new Set()), (fa = !1));
  }))();
}
function ma({
  originalError: e,
  stackTrace: t,
  source: n,
  useFallbackStack: r = !0,
  nonErrorPrefix: i,
}) {
  let a = Tr(e);
  return {
    source: n,
    type: t ? t.name : void 0,
    message: ya(t, a, i, e),
    stack: t ? Kn(t) : r ? Er : void 0,
  };
}
function ha(e) {
  return e?.stack.map((e) => e.url).filter((e) => !!e) ?? [];
}
function ga(e, t) {
  let n = t.flatMap(({ stackTrace: e }) => ha(e));
  return ca(ha(e).concat(n));
}
function _a(e) {
  let t = [],
    n = e.cause;
  for (; n != null && t.length < 10; ) {
    let e = Tr(n),
      r = e ? Cn(n) : void 0;
    (t.push({ originalError: n, stackTrace: r }), (n = e ? n.cause : void 0));
  }
  return t;
}
function va({
  stackTrace: e,
  originalError: t,
  handlingStack: n,
  componentStack: r,
  startClocks: i,
  nonErrorPrefix: a,
  useFallbackStack: o = !0,
  source: s,
  handling: c,
}) {
  let l = e ?? (Tr(t) ? Cn(t) : void 0),
    u = Tr(t) ? _a(t) : [],
    d = ma({
      originalError: t,
      stackTrace: l,
      source: s,
      useFallbackStack: o,
      nonErrorPrefix: a,
    }),
    f = u.map(({ originalError: e, stackTrace: t }) =>
      ma({ originalError: e, stackTrace: t, source: s, useFallbackStack: !1 }),
    );
  return {
    startClocks: i,
    handling: c,
    handlingStack: n,
    componentStack: r,
    originalError: t,
    ...d,
    debugIds: ga(l, u),
    causes: f.length ? f : void 0,
    fingerprint: ba(t),
    context: xa(t),
  };
}
function ya(e, t, n, r) {
  return e?.message && e?.name
    ? e.message
    : t
      ? `Empty message`
      : n
        ? `${n} ${fr(G(r))}`
        : fr(G(r));
}
function ba(e) {
  return Tr(e) && `dd_fingerprint` in e ? String(e.dd_fingerprint) : void 0;
}
function xa(e) {
  if (we(e)) return e.dd_context;
}
function Sa() {
  return (Sa = e(() => {
    (Wn(), Jn(), mr(), wr(), Dr(), pa());
  }))();
}
function Ca() {
  return new j((e) => {
    let t = (t, n) => {
        let r = va({
          stackTrace: n,
          originalError: t,
          startClocks: l(),
          nonErrorPrefix: `Uncaught`,
          source: Fr.SOURCE,
          handling: `unhandled`,
        });
        e.notify(r);
      },
      { stop: n } = wa(t),
      { stop: r } = Ta(t);
    return () => {
      (n(), r());
    };
  });
}
function wa(e) {
  return Yn(w, `onerror`, ({ parameters: [t, n, r, i, a] }) => {
    let o;
    (Tr(a) || (o = kn(t, n, r, i)), e(a ?? t, o));
  });
}
function Ta(e) {
  return rr(w.window, `unhandledrejection`)
    ? Yn(w, `onunhandledrejection`, ({ parameters: [t] }) => {
        e(t.reason || `Empty reason`);
      })
    : { stop: B };
}
function Ea() {
  return (Ea = e(() => {
    (M(), V(), Wn(), tr(), W(), Dr(), Rr(), Sa(), T(), x());
  }))();
}
function Da(e, t) {
  return (...n) => {
    try {
      return e(...n);
    } catch (e) {
      E.error(t, e);
    }
  };
}
function Oa() {
  return (Oa = e(() => {
    D();
  }))();
}
function ka(e) {
  let t = {
    version: `7.9.0`,
    onReady(e) {
      e();
    },
    ...e,
  };
  return (
    Object.defineProperty(t, "_setDebug", {
      get() {
        return Be;
      },
      enumerable: !1,
    }),
    t
  );
}
function Aa(e, t, n) {
  let r = e[t];
  (r &&
    !r.q &&
    r.version &&
    E.warn(
      `SDK is loaded more than once. This is unsupported and might have unexpected behavior.`,
    ),
    (e[t] = n),
    r?.q && r.q.forEach((e) => Da(e, `onReady callback threw an error:`)()));
}
function ja() {
  return (ja = e(() => {
    (D(), Oa(), Ue());
  }))();
}
function Ma(e, t) {
  t.silentMultipleInit || E.error(`${e} is already initialized.`);
}
function Na() {
  return (Na = e(() => {
    D();
  }))();
}
function Pa(e) {
  let t = [];
  e.includes(Va.cspViolation) && t.push(Ia());
  let n = e.filter((e) => e !== Va.cspViolation);
  return (n.length && t.push(Fa(n)), st(...t));
}
function Fa(e) {
  return new j((t) => {
    if (!window.ReportingObserver) return;
    let n = O((e, n) => e.forEach((e) => t.notify(La(e)))),
      r = new window.ReportingObserver(n, { types: e, buffered: !0 });
    return (
      r.observe(),
      () => {
        r.disconnect();
      }
    );
  });
}
function Ia() {
  return new j((e) => {
    if (!rr(document, `securitypolicyviolation`)) return;
    let { stop: t } = H(document, `securitypolicyviolation`, (t) => {
      e.notify(Ra(t));
    });
    return t;
  });
}
function La(e) {
  let { type: t, body: n } = e;
  return za({
    type: n.id,
    message: `${t}: ${n.message}`,
    originalError: e,
    stack: Ba(n.id, n.message, n.sourceFile, n.lineNumber, n.columnNumber),
  });
}
function Ra(e) {
  let t = `'${e.blockedURI}' blocked by '${e.effectiveDirective}' directive`;
  return za({
    type: e.effectiveDirective,
    message: `${Va.cspViolation}: ${t}`,
    originalError: e,
    csp: { disposition: e.disposition },
    stack: Ba(
      e.effectiveDirective,
      e.originalPolicy
        ? `${t} of the policy "${Pt(e.originalPolicy, 100, `...`)}"`
        : `no policy`,
      e.sourceFile,
      e.lineNumber,
      e.columnNumber,
    ),
  });
}
function za(e) {
  return { startClocks: l(), source: Fr.REPORT, handling: `unhandled`, ...e };
}
function Ba(e, t, n, r, i) {
  return n
    ? Kn({
        name: e,
        message: t,
        stack: [{ func: `?`, url: n, line: r ?? void 0, column: i ?? void 0 }],
      })
    : void 0;
}
var Va;
function Ha() {
  return (Ha = e(() => {
    (A(),
      M(),
      P(),
      Jn(),
      W(),
      Rr(),
      x(),
      (Va = {
        intervention: `intervention`,
        deprecation: `deprecation`,
        cspViolation: `csp_violation`,
      }));
  }))();
}
function Ua(e, t) {
  let n = e.indexOf(t);
  n >= 0 && e.splice(n, 1);
}
function Wa(e) {
  return Array.isArray(e) && e.length > 0;
}
function Ga() {
  Xa.forEach((e) => e());
}
function Ka({ expireDelay: e, maxEntries: t }) {
  let n = [],
    r = () => {
      if (!e) return;
      let t = c() - e;
      for (; n.length > 0 && n[n.length - 1].endTime < t; ) n.pop();
    };
  e && ((Ya ||= bn(() => Ga(), Ja)), Xa.add(r));
  function i(e, r) {
    let i = {
      value: e,
      startTime: r,
      endTime: qa,
      remove: () => {
        Ua(n, i);
      },
      close: (e) => {
        i.endTime = e;
      },
    };
    return (t && n.length >= t && n.pop(), n.unshift(i), i);
  }
  function a(e = qa, t = { returnInactive: !1 }) {
    for (let r of n)
      if (r.startTime <= e) {
        if (t.returnInactive || e <= r.endTime) return r.value;
        break;
      }
  }
  function o(e) {
    let t = n[0];
    t?.endTime === qa && t.close(e);
  }
  function l(e = qa, t = 0) {
    let r = s(e, t);
    return n
      .filter((t) => t.startTime <= r && e <= t.endTime)
      .map((e) => e.value);
  }
  function u(e = qa, t = 0) {
    let r = s(e, t);
    return n.filter((t) => t.startTime <= r && e <= t.endTime);
  }
  function d(e) {
    return n.filter((t) => t.startTime === e);
  }
  function f() {
    n = [];
  }
  function p() {
    (Xa.delete(r), Xa.size === 0 && Ya && (xn(Ya), (Ya = void 0)));
  }
  return {
    add: i,
    find: a,
    closeActive: o,
    findAll: l,
    findAllEntries: u,
    getEntries: d,
    reset: f,
    stop: p,
  };
}
var qa, Ja, Ya, Xa;
function Za() {
  return (Za = e(() => {
    (z(), x(), (qa = 1 / 0), (Ja = y), (Xa = new Set()));
  }))();
}
function Qa(e, t) {
  return (e * t) / 100;
}
function $a(e, t) {
  if (t === 100) return !0;
  if (t === 0) return !1;
  let n = to.get(t);
  if (e === n?.sessionId) return n.decision;
  let r = eo(BigInt(`0x${e.split(`-`)[4]}`), t);
  return (to.set(t, { sessionId: e, decision: r }), r);
}
function eo(e, t) {
  let n = 1n << 64n,
    r = (e * 1111111111111111111n) % n;
  return Number(r) <= (t / 100) * Number(n);
}
var to;
function no() {
  return (no = e(() => {
    to = new Map();
  }))();
}
var ro, io, ao, oo;
function so() {
  return (so = e(() => {
    (x(),
      (ro = 4 * te),
      (io = 15 * y),
      (ao = b),
      (oo = {
        COOKIE: `cookie`,
        MEMORY: `memory`,
        LOCAL_STORAGE: `local-storage`,
      }));
  }))();
}
async function co(e, t) {
  let n = `${po}${N()}`,
    r = `test`,
    i = e(n, t);
  try {
    return (
      await i.getAllAndSet(() => ({ value: r, expireDelay: y })),
      (await i.getAll()).includes(r)
    );
  } catch (e) {
    return (E.error(e), !1);
  } finally {
    try {
      await i.delete();
    } catch {}
  }
}
function lo(e, t) {
  let n = F(w.cookieStore),
    i = new j(
      () =>
        H(n, `change`, (t) => {
          (t.changed.some((t) => t.name === e) ||
            t.deleted.some((t) => t.name === e)) &&
            i.notify();
        }).stop,
    );
  return {
    async getAll() {
      return (await n.getAll(e)).map((e) => e.value);
    },
    delete() {
      return n.delete({
        name: e,
        domain: t.domain,
        path: `/`,
        partitioned: t.partitioned,
      });
    },
    async getAllAndSet(i) {
      let a = await n.getAll(e),
        { value: o, expireDelay: s } = i(a.map((e) => e.value));
      try {
        await n.set({
          name: e,
          value: o,
          expires: r() + s,
          path: `/`,
          sameSite: t.crossSite ? `none` : `strict`,
          domain: t.domain,
          secure: t.secure,
          partitioned: t.partitioned,
        });
      } catch (n) {
        if (!e.startsWith(`dd_cookie_test_`)) {
          let r = Rt(e);
          qi(`Failed to set cookie using Cookie Store API`, {
            "error.message": n.message,
            newValue: o,
            cookieOptions: { ...t },
            cookies: a.map((e) => ({ ...e })),
            cookieCount: a.length,
            documentCookies: r,
          });
        }
      }
    },
    observable: i,
  };
}
function uo(e, t) {
  let n = Rt(e),
    r = new j(() => {
      let t = bn(() => {
        i(Rt(e));
      }, mo);
      return () => {
        xn(t);
      };
    });
  function i(e) {
    String(e) !== String(n) && ((n = e), r.notify());
  }
  return {
    getAll() {
      return Promise.resolve(Rt(e));
    },
    async getAllAndSet(n) {
      let { value: r, expireDelay: a } = n(Rt(e));
      (It(e, r, a, t), await Promise.resolve(), i([r]));
    },
    async delete() {
      (Bt(e, t), await Promise.resolve(), i([]));
    },
    observable: r,
  };
}
function fo() {
  let e = F(w.cookieStore);
  return !!(e && rr(e, `change`));
}
var po, mo;
function ho() {
  return (ho = e(() => {
    (D(),
      M(),
      P(),
      Kt(),
      z(),
      W(),
      oa(),
      T(),
      x(),
      (po = `dd_cookie_test_`),
      (mo = v));
  }))();
}
var go, _o;
function vo() {
  return (vo = e(() => {
    ((go = `_dd_s_v2`), (_o = `_dd_s`));
  }))();
}
function yo() {
  return { type: oo.MEMORY };
}
function bo() {
  let e = w;
  e._DD_SESSION || (e[xo] = {});
  let t = e[xo],
    n = new j(),
    r = t.onChange;
  return (
    (t.onChange = (e) => {
      (r?.(e), n.notify(e));
    }),
    {
      async setSessionState(e, n) {
        let r = on(e(t.state ?? {}));
        ((t.state = r), await Promise.resolve(), t.onChange?.(r));
      },
      sessionObservable: n,
    }
  );
}
var xo;
function So() {
  return (So = e(() => {
    (M(), I(), so(), T(), (xo = `_DD_SESSION`));
  }))();
}
function Co(e) {
  return !!e && (e.indexOf(`&`) !== -1 || wo.test(e));
}
var wo;
function To() {
  return (To = e(() => {
    wo = /^([a-zA-Z]+)=([a-z0-9-]+)$/;
  }))();
}
function Eo(e) {
  return e.created ? Number(e.created) : void 0;
}
function Do(e) {
  let t = e.expire && Number(e.expire),
    n = Eo(e);
  if (t && n) return Math.min(t, n + ro);
}
function Oo(e, t) {
  let n = { isExpired: `1` };
  return (
    t.trackAnonymousUser && e?.anonymousId && (n.anonymousId = e?.anonymousId),
    n
  );
}
function ko(e) {
  return cn(e);
}
function Ao(e) {
  return e.isExpired !== void 0 || !jo(e);
}
function jo(e) {
  let t = Do(e);
  return t ? r() < t : !1;
}
function Mo(e) {
  e.expire = String(r() + io);
}
function No(e) {
  return bi(e)
    .map(([e, t]) => (e === `anonymousId` ? `aid=${t}` : `${e}=${t}`))
    .join(`&`);
}
function Po(e) {
  let t = {};
  return (
    Co(e) &&
      e.split(`&`).forEach((e) => {
        let n = wo.exec(e);
        if (n !== null) {
          let [, e, r] = n;
          e === `aid` ? (t.anonymousId = r) : (t[e] = r);
        }
      }),
    t
  );
}
function Fo(e, t) {
  return ko(e) ? (t.trackAnonymousUser && (e.anonymousId = N()), Oo(e, t)) : e;
}
function Io(e, t) {
  if (ko(e)) return e;
  let n = e;
  return (
    Ao(e) && (n = Oo(e, t)),
    n.id || ((n.id = N()), (n.created = String(r()))),
    t.trackAnonymousUser && !n.anonymousId && (n.anonymousId = N()),
    delete n.isExpired,
    Mo(n),
    n
  );
}
function Lo(e) {
  return (Ao(e) || ko(e) || !e.id || Mo(e), e);
}
function Ro() {
  return (Ro = e(() => {
    (P(), I(), so(), To(), x());
  }))();
}
async function zo(e) {
  let t = Ut(e);
  if (t) {
    if (fo() && (await co(lo, t)))
      return { type: oo.COOKIE, cookieOptions: t, cookieApi: 1 };
    if (await co(uo, t))
      return { type: oo.COOKIE, cookieOptions: t, cookieApi: 0 };
  }
}
function Bo(e, t) {
  let { cookieOptions: n, cookieApi: r } = e,
    i = new j(),
    a = !!t.trackAnonymousUser,
    o = Go(n),
    s = F(Ho)(r, n),
    c = !0;
  s.observable.subscribe(() => {
    s.getAll()
      .then((e) => {
        i.notify(Uo(e, o));
      })
      .catch((e) =>
        k(Error(`Error while reading session cookies on change: ${e}`)),
      );
  });
  function l(e) {
    return s.getAllAndSet((t) => {
      let r = Uo(t, o);
      return (
        c && cn(r) && (r = Uo(Rt(_o), o)),
        (c = !1),
        { value: Wo(e(r), n), expireDelay: a ? ao : ro }
      );
    });
  }
  return {
    async setSessionState(e, t) {
      typeof navigator < `u` && navigator.locks
        ? await navigator.locks
            .request(go, () => l(e))
            .catch((e) => {
              if (!Vo(e)) throw e;
            })
        : ((Ko = (Ko ?? Promise.resolve()).then(() => l(e))), await Ko);
    },
    sessionObservable: i,
  };
}
function Vo(e) {
  return e instanceof Error
    ? e.name === `AbortError` || e.message.includes(`no longer runnable`)
    : !1;
}
function Ho(e, t) {
  return e === 1 ? lo(go, t) : uo(go, t);
}
function Uo(e, t) {
  let n;
  for (let r of e.slice().reverse()) if (((n = Po(r)), n.c === t)) break;
  return (delete n?.c, n ?? {});
}
function Wo(e, t) {
  return No(cn(e) ? e : { ...e, c: Go(t) });
}
function Go(e) {
  let t = e.domain ? e.domain.split(`.`).length - 1 : 0,
    n = 0;
  return ((n |= 0), (n |= t << 1), (n |= +!!e.crossSite), n.toString(16));
}
var Ko;
function qo() {
  return (qo = e(() => {
    (A(), M(), Kt(), I(), so(), Ro(), ho(), vo());
  }))();
}
function Jo() {
  try {
    let e = N(),
      t = `${Xo}${e}`;
    localStorage.setItem(t, e);
    let n = localStorage.getItem(t);
    return (
      localStorage.removeItem(t),
      e === n ? { type: oo.LOCAL_STORAGE } : void 0
    );
  } catch {
    return;
  }
}
function Yo() {
  let e = new j(
      (e) =>
        H(window, `storage`, (t) => {
          t.key === `_dd_s_v2` &&
            t.storageArea === localStorage &&
            e.notify(Po(t.newValue));
        }).stop,
    ),
    t = !0;
  return {
    async setSessionState(n, r) {
      let i = Po(localStorage.getItem(go));
      (t && ko(i) && (i = Po(localStorage.getItem(_o))), (t = !1));
      let a = n(i);
      (localStorage.setItem(go, No(a)), await Promise.resolve(), e.notify(a));
    },
    sessionObservable: e,
  };
}
var Xo;
function Zo() {
  return (Zo = e(() => {
    (M(), P(), W(), so(), Ro(), vo(), (Xo = `_dd_test_`));
  }))();
}
async function Qo(e) {
  let t = $o(e.sessionPersistence);
  for (let n of t) {
    let t = await es(n, e);
    if (t !== void 0) return t;
  }
}
function $o(e) {
  return e === void 0 ? (We ? [oo.MEMORY] : [oo.COOKIE]) : e;
}
function es(e, t) {
  switch (e) {
    case oo.COOKIE:
      return zo(t);
    case oo.LOCAL_STORAGE:
      return Jo();
    case oo.MEMORY:
      return yo();
    default:
      E.error(`Invalid session persistence '${String(e)}'`);
      return;
  }
}
function ts(e, t) {
  switch (e.type) {
    case oo.COOKIE:
      return Bo(e, t);
    case oo.LOCAL_STORAGE:
      return Yo();
    case oo.MEMORY:
      return bo();
  }
}
function ns() {
  return (ns = e(() => {
    (D(), so(), qo(), Zo(), So(), T());
  }))();
}
async function rs(e, t) {
  let n = c(),
    o = new j(),
    s = new j(),
    l = await F(Qo)(e);
  if (!l) {
    E.warn(`No storage available for session. We will not send any data.`);
    return;
  }
  let d = F(ts)(l, e),
    f = Ka({ maxEntries: ls });
  ds.push(() => f.stop());
  let p = !1,
    { throttled: m, cancel: h } = Sn(() => {
      ((p = !1),
        d.setSessionState((t) => Io(t, e), `expandOrRenewOnActivity`).catch(k));
    }, v);
  ds.push(h);
  let g;
  ds.push(() => R(g));
  let _ = !1;
  ds.push(() => {
    _ = !0;
  });
  let ee = await y().catch((e) =>
    k(Error(`Error while resolving initial session state: ${e}`)),
  );
  if (!ee || _) return;
  for (; !t.isGranted(); )
    if (
      (re(),
      await new Promise((e) => t.onGrantedOnce(e)),
      _ || ((ee = await y().catch(k)), !ee || _))
    )
      return;
  return (
    f.add(ie(ee), u().relative),
    b(ee),
    te(),
    ne(),
    Xi(`Session manager init metrics`, { metrics: { duration: a(n, c()) } }),
    x()
  );
  async function y() {
    let t = {};
    return (
      await d.setSessionState((n) => ((t = Io(Fo(n, e), e)), t), `initialize`),
      t
    );
  }
  function te() {
    let e = d.sessionObservable.subscribe((e) => {
      (b(e), S(e));
    });
    ds.push(() => e.unsubscribe());
  }
  function b(n) {
    R(g);
    let i = Do(n);
    i &&
      (g = L(() => {
        d.setSessionState(
          (n) =>
            Ao(n) ? (t.isGranted() || delete n.anonymousId, Oo(n, e)) : n,
          `expireOnTimeout`,
        ).catch(k);
      }, i - r()));
  }
  function ne() {
    (t.observable.subscribe(() => {
      t.isGranted()
        ? ((p = !1),
          d.setSessionState((t) => Io(t, e), `expandOrRenewOnConsent`).catch(k))
        : re();
    }),
      We ||
        (as(() => {
          t.isGranted() && m();
        }),
        os(() => {
          p || d.setSessionState((e) => Lo(e), `expandOnVisibility`).catch(k);
        }),
        ss(() => {
          d.setSessionState((t) => Fo(t, e), `initializeOnResume`).catch(k);
        })));
  }
  function x() {
    return {
      findSession: (e, t) => f.find(e, t),
      findTrackedSession: (
        t,
        { returnInactive: n = !1, maxAge: i = us } = {},
      ) => {
        let a = f.find(t, { returnInactive: n });
        if (
          a &&
          a.id !== `invalid` &&
          $a(a.id, e.sessionSampleRate) &&
          !(r() - a.createdAt > i)
        )
          return a;
      },
      renewObservable: o,
      expireObservable: s,
      expire: re,
      updateSessionState: (e) => {
        d.setSessionState((t) => ({ ...t, ...e }), `updateState`).catch(k);
      },
    };
  }
  function S(e) {
    let t = f.find(),
      n = t?.id !== void 0,
      r = e.id !== void 0,
      i = n && r && t.id !== e.id;
    if (
      (n && (!r || i) && ((p = !0), s.notify(), f.closeActive(c())),
      r && (!n || i))
    ) {
      if (p) return;
      (f.add(ie(e), c()), o.notify());
    } else n && r && !i && (t.isReplayForced = !!e.forcedReplay);
  }
  function re() {
    h();
    let n = Oo(f.find(), e);
    (t.isGranted() || delete n.anonymousId,
      S(n),
      d
        .setSessionState(
          (n) => (t.isGranted() || delete n.anonymousId, Oo(n, e)),
          `expire`,
        )
        .catch(k));
  }
  function ie(e) {
    let t = Eo(e) ?? i();
    return e.id
      ? {
          id: e.id,
          isReplayForced: !!e.forcedReplay,
          anonymousId: e.anonymousId,
          createdAt: t,
        }
      : {
          id: `invalid`,
          isReplayForced: !1,
          anonymousId: void 0,
          createdAt: t,
        };
  }
}
function is() {
  let e = { id: N(), isReplayForced: !1, anonymousId: void 0, createdAt: i() };
  return Promise.resolve({
    findSession: () => e,
    findTrackedSession: () => e,
    renewObservable: new j(),
    expireObservable: new j(),
    expire: B,
    updateSessionState: (t) => {
      e = { ...e, ...t };
    },
  });
}
function as(e) {
  let { stop: t } = nr(
    window,
    [`click`, `touchstart`, `keydown`, `scroll`],
    e,
    { capture: !0, passive: !0 },
  );
  ds.push(t);
}
function os(e) {
  let t = () => {
      document.visibilityState === `visible` && e();
    },
    { stop: n } = H(document, `visibilitychange`, t);
  ds.push(n);
  let r = bn(t, cs);
  ds.push(() => {
    xn(r);
  });
}
function ss(e) {
  let { stop: t } = H(window, `resume`, e, { capture: !0 });
  ds.push(t);
}
var cs, ls, us, ds;
function fs() {
  return (fs = e(() => {
    (D(),
      A(),
      M(),
      P(),
      z(),
      V(),
      W(),
      oa(),
      Za(),
      no(),
      Ro(),
      ns(),
      T(),
      x(),
      (cs = y),
      (ls = 1e3),
      (us = te * 12),
      (ds = []));
  }))();
}
var ps;
function ms() {
  return (ms = e(() => {
    ps = class {
      constructor() {
        this.callbacks = {};
      }
      notify(e, t) {
        let n = this.callbacks[e];
        n && n.forEach((e) => e(t));
      }
      subscribe(e, t) {
        return (
          this.callbacks[e] || (this.callbacks[e] = []),
          this.callbacks[e].push(t),
          {
            unsubscribe: () => {
              this.callbacks[e] = this.callbacks[e].filter((e) => t !== e);
            },
          }
        );
      }
    };
  }))();
}
function hs(e, t, n = gs) {
  let r = 0,
    i = !1;
  return {
    isLimitReached() {
      if (
        (r === 0 &&
          L(() => {
            r = 0;
          }, y),
        (r += 1),
        r <= n || i)
      )
        return ((i = !1), !1);
      if (r === n + 1) {
        i = !0;
        try {
          t(`Reached max number of ${e}s by minute: ${n}`);
        } finally {
          i = !1;
        }
      }
      return !0;
    },
  };
}
var gs;
function _s() {
  return (_s = e(() => {
    (z(), x(), (gs = 3e3));
  }))();
}
function vs(e, t) {
  return document.readyState === e || document.readyState === `complete`
    ? (t(), { stop: B })
    : H(window, e === `complete` ? `load` : `DOMContentLoaded`, t, {
        once: !0,
      });
}
function ys(e) {
  return new Promise((t) => {
    vs(e, t);
  });
}
function bs() {
  return (bs = e(() => {
    (V(), W());
  }))();
}
function xs() {
  return ((Es ||= Ss()), Es);
}
function Ss() {
  return `XMLHttpRequest` in w
    ? new j((e) => {
        let { stop: t } = Yn(XMLHttpRequest.prototype, `open`, Cs),
          { stop: n } = Yn(
            XMLHttpRequest.prototype,
            `send`,
            (t) => {
              ws(t, e);
            },
            { computeHandlingStack: !0 },
          ),
          { stop: r } = Yn(XMLHttpRequest.prototype, `abort`, Ts);
        return () => {
          (t(), n(), r());
        };
      })
    : new j();
}
function Cs({ target: e, parameters: [t, n] }) {
  Ds.set(e, {
    state: `open`,
    method: String(t).toUpperCase(),
    url: Ge(String(n)),
  });
}
function ws({ target: e, parameters: [t], handlingStack: n }, r) {
  let o = Ds.get(e);
  if (!o) return;
  let s = o;
  ((s.state = `start`),
    (s.startClocks = l()),
    (s.isAborted = !1),
    (s.xhr = e),
    (s.handlingStack = n),
    (s.requestBody = t));
  let c = !1,
    { stop: u } = Yn(e, `onreadystatechange`, () => {
      e.readyState === XMLHttpRequest.DONE && d();
    }),
    d = () => {
      if ((f(), u(), c)) return;
      c = !0;
      let t = o;
      ((t.duration = a(s.startClocks.timeStamp, i())),
        (t.status = e.status),
        typeof e.response == `string` && (t.responseBody = e.response),
        r.notify({ ...t, state: `complete` }));
    },
    { stop: f } = H(e, `loadend`, d);
  r.notify(s);
}
function Ts({ target: e }) {
  let t = Ds.get(e);
  t && (t.isAborted = !0);
}
var Es, Ds;
function Os() {
  return (Os = e(() => {
    (M(), tr(), W(), T(), Ze(), x(), (Ds = new WeakMap()));
  }))();
}
async function ks(e) {
  let t = e.getReader(),
    n = [];
  for (;;) {
    let e = await t.read();
    if (e.done) break;
    n.push(e.value);
  }
  return (t.cancel().catch(B), sr(n));
}
function As() {
  return (As = e(() => {
    (V(), dr());
  }))();
}
function js({ responseBodyAction: e } = {}) {
  return (e && Ls.push(e), (Is ||= Ms()), Is);
}
function Ms() {
  return new j((e) => {
    if (!w.fetch) return;
    let { stop: t } = Yn(w, `fetch`, (t) => Ns(t, e), {
      computeHandlingStack: !0,
    });
    return t;
  });
}
function Ns({ parameters: e, onPostCall: t, handlingStack: n }, r) {
  let [i, a] = e,
    o = a?.method;
  o === void 0 && i instanceof Request && (o = i.method);
  let s = o === void 0 ? `GET` : String(o).toUpperCase(),
    c = i instanceof Request ? i.url : Ge(String(i)),
    u = {
      state: `start`,
      init: a,
      input: i,
      method: s,
      startClocks: l(),
      url: c,
      handlingStack: n,
      isAbortedOnStart:
        (i instanceof Request && i.signal?.aborted) || a?.signal?.aborted || !1,
    };
  (r.notify(u),
    (e[0] = u.input),
    (e[1] = u.init),
    t((e) => {
      Ps(r, e, u).catch(k);
    }));
}
async function Ps(e, t, n) {
  let r = n,
    i;
  try {
    i = await t;
  } catch (t) {
    e.notify({
      ...r,
      state: `resolve`,
      status: 0,
      isAborted:
        r.init?.signal?.aborted ||
        (t instanceof DOMException && t.code === DOMException.ABORT_ERR),
      error: t,
    });
    return;
  }
  if (
    ((r.response = i),
    (r.status = i.status),
    (r.responseType = i.type),
    (r.isAborted = !1),
    Ls.reduce((e, t) => Math.max(e, t(r)), 0) === 1)
  ) {
    let e = Wr(i);
    if (e?.body)
      try {
        let t = await ks(e.body);
        r.responseBody = new TextDecoder().decode(t);
      } catch {}
  }
  e.notify({ ...r, state: `resolve` });
}
var Fs, Is, Ls;
function Rs() {
  return (Rs = e(() => {
    (A(),
      M(),
      tr(),
      As(),
      T(),
      Ze(),
      x(),
      (Fs = (function (e) {
        return (
          (e[(e.IGNORE = 0)] = `IGNORE`),
          (e[(e.COLLECT = 1)] = `COLLECT`),
          e
        );
      })({})),
      (Ls = []));
  }))();
}
function zs(e) {
  return typeof e.WebSocket == `function`;
}
function Bs() {
  return ((Ws ||= Vs()), Ws);
}
function Vs() {
  return new j((e) => {
    if (!zs(w)) return;
    let { stop: t } = Xn(w, `WebSocket`, ({ parameters: t, onPostCall: n }) => {
        let r = Array.isArray(t[1]) ? [].concat(t[1]) : t[1],
          i = l();
        n((t) => {
          (e.notify({
            state: `connecting`,
            instance: t,
            url: t.url,
            protocols: r,
            startClocks: i,
          }),
            Hs(t, e));
        });
      }),
      { stop: n } = Yn(
        w.WebSocket.prototype,
        `send`,
        ({ target: t, parameters: [n], onPostCall: r }) => {
          let i = Us(n),
            a = t.bufferedAmount;
          r(() => {
            e.notify({
              state: `message-out`,
              instance: t,
              size: i,
              bufferedAmountPreSend: a,
              at: l(),
            });
          });
        },
      );
    return () => {
      (t(), n());
    };
  });
}
function Hs(e, t) {
  let { stop: n } = H(e, `open`, () => {
      (t.notify({
        state: `open`,
        instance: e,
        openClocks: l(),
        protocol: e.protocol || ``,
      }),
        n());
    }),
    { stop: r } = H(e, `message`, (n) => {
      t.notify({ state: `message-in`, instance: e, size: Us(n.data), at: l() });
    }),
    { stop: i } = H(e, `close`, (n) => {
      (t.notify({
        state: `closed`,
        instance: e,
        code: n.code,
        reason: n.reason,
        wasClean: n.wasClean,
        at: l(),
      }),
        r(),
        i());
    });
}
function Us(e) {
  return typeof e == `string`
    ? or(e)
    : e instanceof ArrayBuffer || ArrayBuffer.isView(e)
      ? e.byteLength
      : typeof Blob < `u` && e instanceof Blob
        ? e.size
        : 0;
}
var Ws;
function Gs() {
  return (Gs = e(() => {
    (M(), tr(), W(), dr(), T(), x());
  }))();
}
function Ks(e, t) {
  if (window.requestIdleCallback && window.cancelIdleCallback) {
    let n = window.requestIdleCallback(O(e), t);
    return () => window.cancelIdleCallback(n);
  }
  return qs(e);
}
function qs(e) {
  let t = r(),
    n = L(() => {
      e({ didTimeout: !1, timeRemaining: () => Math.max(0, 50 - (r() - t)) });
    }, 0);
  return () => R(n);
}
function Js() {
  return (Js = e(() => {
    (A(), z(), x());
  }))();
}
function Ys() {
  let e = [];
  function t(t) {
    let r;
    if (!t || t.didTimeout) {
      let e = performance.now();
      r = () => 30 - (performance.now() - e);
    } else r = t.timeRemaining.bind(t);
    for (; r() > 0 && e.length; ) e.shift()();
    e.length && n();
  }
  function n() {
    Ks(t, { timeout: Xs });
  }
  return {
    push(t) {
      e.push(t) === 1 && n();
    },
    stop() {
      e.length = 0;
    },
  };
}
var Xs;
function Zs() {
  return (Zs = e(() => {
    (Js(), x(), (Xs = v));
  }))();
}
function Qs(e) {
  return st(...e.map((e) => (nc[e] || (nc[e] = $s(e)), nc[e])));
}
function $s(e) {
  return new j((t) => {
    let n = Le[e];
    return (
      (Le[e] = (...r) => {
        n.apply(console, r);
        let i = Gn(`console error`);
        it(() => {
          t.notify(ec(r, e, i));
        });
      }),
      () => {
        Le[e] = n;
      }
    );
  });
}
function ec(e, t, n) {
  let r = e.map((e) => tc(e)).join(` `);
  if (t === Ie.error) {
    let i = va({
      originalError: e.find(Tr),
      handlingStack: n,
      startClocks: l(),
      source: Fr.CONSOLE,
      handling: `handled`,
      nonErrorPrefix: `Provided`,
      useFallbackStack: !1,
    });
    return (
      (i.message = r),
      { api: t, message: r, handlingStack: n, error: i }
    );
  }
  return { api: t, message: r, error: void 0, handlingStack: n };
}
function tc(e) {
  return typeof e == `string` ? G(e) : Tr(e) ? qn(Cn(e)) : fr(G(e), void 0, 2);
}
var nc;
function rc() {
  return (rc = e(() => {
    (A(), M(), Wn(), Jn(), mr(), wr(), Dr(), Rr(), Sa(), ze(), x(), (nc = {}));
  }))();
}
function ic(e) {
  let t = Ce(e) === `object`;
  return (t || E.error(`Unsupported context:`, e), t);
}
function ac() {
  return (ac = e(() => {
    D();
  }))();
}
function oc(e, t, n) {
  let r = { ...e };
  for (let [e, { required: i, type: a }] of Object.entries(t))
    (a === `string` && !sc(r[e]) && (r[e] = String(r[e])),
      i &&
        sc(r[e]) &&
        E.warn(
          `The property ${e} of ${n} is required; context will not be sent to the intake.`,
        ));
  return r;
}
function sc(e) {
  return e == null || e === ``;
}
function cc(e = ``, { propertiesConfig: t = {} } = {}) {
  let n = {},
    r = new j(),
    i = {
      getContext: () => ke(n),
      setContext: (a) => {
        (ic(a) ? (n = G(oc(a, t, e))) : i.clearContext(), r.notify());
      },
      setContextProperty: (i, a) => {
        ((n = G(oc({ ...n, [i]: a }, t, e))), r.notify());
      },
      removeContextProperty: (i) => {
        (delete n[i], oc(n, t, e), r.notify());
      },
      clearContext: () => {
        ((n = {}), r.notify());
      },
      changeObservable: r,
    };
  return i;
}
function lc() {
  return (lc = e(() => {
    (D(), M(), wr(), ac(), Me());
  }))();
}
function Y(e, t, n, r) {
  return O((...i) => (r && J({ feature: r }), e()[t][n](...i)));
}
function uc(e, t, n) {
  e.changeObservable.subscribe(() => {
    let r = e.getContext();
    n.notify((e) => e[t].setContext(r));
  });
}
function dc() {
  return (dc = e(() => {
    (A(), oa());
  }))();
}
function fc(e, t, n) {
  if (typeof window > `u` || typeof localStorage > `u`) return;
  let r = pc(t, n);
  (hc.push(
    H(window, `storage`, ({ key: e }) => {
      r === e && a();
    }),
  ),
    e.changeObservable.subscribe(o));
  let i = Ae(s(), e.getContext());
  cn(i) || e.setContext(i);
  function a() {
    e.setContext(s());
  }
  function o() {
    localStorage.setItem(r, JSON.stringify(e.getContext()));
  }
  function s() {
    let e = localStorage.getItem(r);
    return e ? (an(e) ?? {}) : {};
  }
}
function pc(e, t) {
  return `${mc}_${e}_${t}`;
}
var mc, hc;
function gc() {
  return (gc = e(() => {
    (I(), W(), Me(), (mc = `_dd_c`), (hc = []));
  }))();
}
var X, Z;
function _c() {
  return (_c = e(() => {
    ((X = {
      userContext: `userContext`,
      globalContext: `globalContext`,
      accountContext: `accountContext`,
    }),
      (Z = {
        getContext: `getContext`,
        setContext: `setContext`,
        setContextProperty: `setContextProperty`,
        removeContextProperty: `removeContextProperty`,
        clearContext: `clearContext`,
      }));
  }))();
}
function vc(e, t, n) {
  let r = yc();
  return (
    t.storeContextsAcrossPages && fc(r, n, 4),
    e.register(() => {
      let e = r.getContext();
      return cn(e) || !e.id ? K : { account: e };
    }),
    r
  );
}
function yc() {
  return cc(`account`, {
    propertiesConfig: {
      id: { type: `string`, required: !0 },
      name: { type: `string` },
    },
  });
}
function bc() {
  return (bc = e(() => {
    (I(), lc(), gc(), q());
  }))();
}
function xc(e) {
  let t = Sc();
  e.register(() => ({ tab: { id: t } }));
}
function Sc() {
  return ((Tc ||= Cc() ?? N()), Tc);
}
function Cc() {
  try {
    let e = sessionStorage.getItem(wc);
    if (e) return e;
    let t = N();
    return (sessionStorage.setItem(wc, t), t);
  } catch {
    return;
  }
}
var wc, Tc;
function Ec() {
  return (Ec = e(() => {
    (P(), (wc = `_dd_tab_id`));
  }))();
}
function Dc(e, t, n, r) {
  let i = Oc();
  return (
    t.storeContextsAcrossPages && fc(i, n, 2),
    e.register(() => {
      let e = i.getContext();
      return r ? { context: e } : e;
    }),
    i
  );
}
function Oc() {
  return cc(`global context`);
}
function kc() {
  return (kc = e(() => {
    (lc(), gc());
  }))();
}
function Ac(e, t, n, r) {
  let i = jc();
  return (
    t.storeContextsAcrossPages && fc(i, r, 1),
    e.register(({ eventType: e, startTime: r }) => {
      let a = i.getContext(),
        o = n.findTrackedSession(r);
      return (
        o?.anonymousId &&
          !a.anonymous_id &&
          t.trackAnonymousUser &&
          (a.anonymous_id = o.anonymousId),
        cn(a) ? K : { type: e, usr: a }
      );
    }),
    i
  );
}
function jc() {
  return cc(`user`, {
    propertiesConfig: {
      id: { type: `string` },
      name: { type: `string` },
      email: { type: `string` },
    },
  });
}
function Mc() {
  return (Mc = e(() => {
    (I(), lc(), gc(), q());
  }))();
}
function Nc() {
  return !We && !!(w._DATADOG_SYNTHETICS_INJECTS_RUM || zt(Vc));
}
function Pc() {
  let e = Ic();
  return Lc(e) ? e : void 0;
}
function Fc() {
  return !!Pc();
}
function Ic() {
  let e = w._DATADOG_SYNTHETICS_RUM_CONTEXT;
  if (e) return e;
  let t = zt(Hc);
  return t
    ? an(decodeURIComponent(t))
    : {
        test_id: window._DATADOG_SYNTHETICS_PUBLIC_ID || zt(zc),
        result_id: window._DATADOG_SYNTHETICS_RESULT_ID || zt(Bc),
      };
}
function Lc(e) {
  return (
    typeof e == `object` &&
    !!e &&
    typeof e.test_id == `string` &&
    typeof e.result_id == `string`
  );
}
var Rc, zc, Bc, Vc, Hc;
function Uc() {
  return (Uc = e(() => {
    (Kt(),
      I(),
      T(),
      (Rc = `datadog-synthetics-`),
      (zc = `${Rc}public-id`),
      (Bc = `${Rc}result-id`),
      (Vc = `${Rc}injects-rum`),
      (Hc = `${Rc}rum-context`));
  }))();
}
var Q, Wc;
function Gc() {
  return (Gc = e(() => {
    ((Q = {
      DOCUMENT: `document`,
      XHR: `xhr`,
      BEACON: `beacon`,
      FETCH: `fetch`,
      CSS: `css`,
      JS: `js`,
      IMAGE: `image`,
      FONT: `font`,
      MEDIA: `media`,
      WEBSOCKET: `websocket`,
      OTHER: `other`,
    }),
      (Wc = { FETCH: Q.FETCH, XHR: Q.XHR }));
  }))();
}
function Kc() {
  let e = new ct(qc, (e) => {
      qi(`Early data collection dropped data on unbuffer`, { count: e });
    }),
    t = [];
  function n(n, r) {
    t.push(
      r.subscribe((t) => {
        e.notify({ type: n, data: t });
      }),
    );
  }
  return (
    n(0, F(Ca)()),
    n(1, js()),
    n(2, xs()),
    n(3, Qs(Object.values(Ie))),
    { observable: e, stop: () => t.forEach((e) => e.unsubscribe()) }
  );
}
var qc, Jc;
function Yc() {
  return (Yc = e(() => {
    (M(),
      oa(),
      Ea(),
      Os(),
      Rs(),
      rc(),
      ze(),
      (qc = 500),
      (Jc = (function (e) {
        return (
          (e[(e.RUNTIME_ERROR = 0)] = `RUNTIME_ERROR`),
          (e[(e.FETCH = 1)] = `FETCH`),
          (e[(e.XHR = 2)] = `XHR`),
          (e[(e.CONSOLE = 3)] = `CONSOLE`),
          e
        );
      })({})));
  }))();
}
function Xc() {
  try {
    return new Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return;
  }
}
function Zc(e, t) {
  return +e.toFixed(t);
}
function Qc(e) {
  return typeof e == `number`;
}
var $c;
function el() {
  return (el = e(() => {
    $c = (function (e) {
      return (
        (e[(e.REPLAY = 1)] = `REPLAY`),
        (e[(e.RUM = 2)] = `RUM`),
        (e[(e.TELEMETRY = 4)] = `TELEMETRY`),
        (e[(e.PROFILING = 6)] = `PROFILING`),
        e
      );
    })({});
  }))();
}
function tl(e, t, n) {
  e.register(({ startTime: e }) => {
    let r = t.findTrackedSession(e);
    return r ? { session: { id: r.id }, anonymous_id: r.anonymousId, ...n } : K;
  });
}
function nl() {
  return (nl = e(() => {
    q();
  }))();
}
function rl(e) {
  return `${ol}${e}`;
}
function il(e) {
  if (typeof e != `object` || !e) return !1;
  let t = `version` in e && e.version === 2,
    n = `config` in e && typeof e.config == `object` && e.config !== null;
  return t && n;
}
function al({ remoteConfigurationId: e }) {
  let t = rl(e);
  return {
    read() {
      let e;
      try {
        e = localStorage.getItem(t);
      } catch {
        return { status: `error` };
      }
      if (e === null) return { status: `miss` };
      let n = an(e);
      return n === void 0 || !il(n)
        ? (this.remove(), { status: `error` })
        : { status: `hit`, config: n.config };
    },
    remove() {
      try {
        localStorage.removeItem(t);
      } catch {}
    },
    write(e) {
      let n = { version: 2, config: e, fetchedAt: i() };
      try {
        localStorage.setItem(t, JSON.stringify(n));
      } catch {}
    },
  };
}
var ol, sl;
function cl() {
  return (cl = e(() => {
    (x(),
      I(),
      (ol = `dd_rc_`),
      (sl = { hit: `success`, miss: `missing`, error: `failure` }));
  }))();
}
async function ll(e, t) {
  let n,
    r = dl(),
    i = await hl(e);
  return (
    i.ok
      ? (r.increment(`fetch`, `success`), (n = ul(e, i.value, t, r)))
      : (r.increment(`fetch`, `failure`), E.error(i.error)),
    Xi(ta.REMOTE_CONFIGURATION_METRIC_NAME, { metrics: r.get() }),
    n
  );
}
function ul(e, t, n, r) {
  let i = { ...e };
  if (t.rum) {
    let e = t.rum;
    (xl.forEach((t) => {
      t in e && (i[t] = a(e[t]));
    }),
      Object.keys(n).forEach((t) => {
        e[t] !== void 0 && o(n[t], e[t]);
      }));
  }
  return (
    t.profiling?.sampleRate !== void 0 &&
      (i.profilingSampleRate = t.profiling.sampleRate),
    i
  );
  function a(e) {
    if (Array.isArray(e)) return e.map(a);
    if (we(e)) {
      if (fl(e)) {
        let t = e.rcSerializedType;
        switch (t) {
          case `string`:
            return e.value;
          case `regex`:
            return pl(e.value);
          case `dynamic`:
            return s(e);
          default:
            E.error(
              `Unsupported remote configuration: "rcSerializedType": "${t}"`,
            );
            return;
        }
      }
      return ln(e, a);
    }
    return e;
  }
  function o(e, t) {
    t.forEach(({ key: t, value: n }) => {
      e.setContextProperty(t, a(n));
    });
  }
  function s(e) {
    let t = e.strategy,
      n;
    switch (t) {
      case `cookie`:
        n = c(e);
        break;
      case `dom`:
        n = u(e);
        break;
      case `js`:
        n = f(e);
        break;
      case `localStorage`:
        n = l(e);
        break;
      default:
        E.error(`Unsupported remote configuration: "strategy": "${t}"`);
        return;
    }
    let r = e.extractor;
    return r !== void 0 && typeof n == `string` ? ml(r, n) : n;
  }
  function c({ name: e }) {
    let t = Lt(e);
    return (r.increment(`cookie`, t === void 0 ? `missing` : `success`), t);
  }
  function l({ key: e }) {
    let t;
    try {
      t = localStorage.getItem(e);
    } catch {
      r.increment(`localStorage`, `failure`);
      return;
    }
    return (
      r.increment(`localStorage`, t === null ? `missing` : `success`),
      t ?? void 0
    );
  }
  function u({ selector: e, attribute: t }) {
    let n;
    try {
      n = document.querySelector(e);
    } catch {
      (E.error(`Invalid selector in the remote configuration: '${e}'`),
        r.increment(`dom`, `failure`));
      return;
    }
    if (!n) {
      r.increment(`dom`, `missing`);
      return;
    }
    if (d(n, t)) {
      (E.error(
        `Forbidden element selected by the remote configuration: '${e}'`,
      ),
        r.increment(`dom`, `failure`));
      return;
    }
    let i = t === void 0 ? n.textContent : n.getAttribute(t);
    if (i === null) {
      r.increment(`dom`, `missing`);
      return;
    }
    return (r.increment(`dom`, `success`), i);
  }
  function d(e, t) {
    return e.getAttribute(`type`) === `password` && t === `value`;
  }
  function f({ path: e }) {
    let t = window,
      n = le(e);
    if (n.length === 0) {
      (E.error(`Invalid JSON path in the remote configuration: '${e}'`),
        r.increment(`js`, `failure`));
      return;
    }
    for (let i of n) {
      if (!(i in t)) {
        r.increment(`js`, `missing`);
        return;
      }
      try {
        t = t[i];
      } catch (t) {
        (E.error(`Error accessing: '${e}'`, t), r.increment(`js`, `failure`));
        return;
      }
    }
    return (r.increment(`js`, `success`), t);
  }
}
function dl() {
  let e = { fetch: {} };
  return {
    get: () => e,
    increment: (t, n) => {
      (e[t] || (e[t] = {}), e[t][n] || (e[t][n] = 0), (e[t][n] = e[t][n] + 1));
    },
  };
}
function fl(e) {
  return `rcSerializedType` in e;
}
function pl(e) {
  try {
    return new RegExp(e);
  } catch {
    E.error(`Invalid regex in the remote configuration: '${e}'`);
  }
}
function ml(e, t) {
  let n = pl(e.value);
  if (n !== void 0) return ce(t, n);
}
async function hl(e) {
  let t;
  try {
    t = await Vr(_l(e));
  } catch {
    t = void 0;
  }
  if (!t?.ok)
    return { ok: !1, error: Error(`Error fetching the remote configuration.`) };
  let n = await t.json();
  return n.rum || n.profiling
    ? { ok: !0, value: n }
    : { ok: !1, error: Error(`No remote configuration for RUM.`) };
}
function gl(e) {
  return e.remoteConfiguration?.id ?? e.remoteConfigurationId;
}
function _l(e) {
  if (e.remoteConfigurationProxy) return e.remoteConfigurationProxy;
  let t = gl(e);
  return St({
    site: e.site,
    path: `/${bl}/${encodeURIComponent(t)}.json`,
    subdomain: `sdk-configuration`,
  });
}
function vl(e, t, n) {
  hl(e)
    .then((e) => {
      e.ok
        ? (n.increment(`fetch`, `success`), t.write(e.value))
        : (n.increment(`fetch`, `failure`), E.error(e.error));
    })
    .catch(k)
    .finally(() => {
      Xi(ta.REMOTE_CONFIGURATION_METRIC_NAME, { metrics: n.get() });
    });
}
function yl(e, t) {
  let n = al({ remoteConfigurationId: gl(e) }),
    r = dl(),
    i = n.read();
  if ((r.increment(`cache`, sl[i.status]), vl(e, n, r), i.status === `hit`))
    return ul(e, i.config, t, r);
  if (!e.remoteConfiguration?.required) return e;
}
var bl, xl;
function Sl() {
  return (Sl = e(() => {
    (Se(),
      cl(),
      oa(),
      D(),
      Hr(),
      Kt(),
      I(),
      A(),
      Tt(),
      (bl = `v1`),
      (xl = [
        `applicationId`,
        `service`,
        `env`,
        `version`,
        `sessionSampleRate`,
        `sessionReplaySampleRate`,
        `telemetrySampleRate`,
        `trackAnonymousUser`,
        `trackUserInteractions`,
        `trackResources`,
        `trackLongTasks`,
        `traceContextInjection`,
        `actionNameAttribute`,
        `defaultPrivacyLevel`,
        `enablePrivacyForActionName`,
        `traceSampleRate`,
        `trackSessionAcrossSubdomains`,
        `allowedTracingUrls`,
        `allowedTrackingOrigins`,
      ]));
  }))();
}
function Cl(e, t) {
  switch (t.type) {
    case `string`:
      return `"${e}" must be a non-empty string`;
    case `number`:
      return t.min !== void 0 && t.max !== void 0
        ? `"${e}" must be a number between ${t.min} and ${t.max}`
        : t.min === void 0
          ? t.max === void 0
            ? `"${e}" must be a finite number`
            : `"${e}" must be a number less than or equal to ${t.max}`
          : `"${e}" must be a number greater than or equal to ${t.min}`;
    case `percentage`:
      return `"${e}" must be a number between 0 and 100`;
    case `boolean`:
      return `"${e}" must be a boolean`;
    case `site`:
      return `"${e}" must be a valid Datadog site. ${Fe} ${Pe}/getting_started/site/.`;
    case `match-option`:
      return `"${e}" must be a string, RegExp, or function`;
    case `enum`:
      return `"${e}" must be one of: "${Ol(t.values).join(`", "`)}"`;
    case `union`:
      return `"${e}" does not match any expected type`;
    case `schema`:
      return `"${e}" is not a valid object`;
    case `function`:
      return `"${e}" must be a function`;
  }
}
function wl(e, t, n) {
  if (!e || typeof e != `object`) {
    n.error(`Configuration must be an object`);
    return;
  }
  return Tl(t, e, n);
}
function Tl(e, t, n) {
  let r = {};
  for (let [i, a] of Object.entries(e)) {
    let e = t[i],
      o = a.multiple ? El(a, e, n) : Dl(a, e, n);
    if (o === void 0) {
      if (e != null && e !== ``) {
        if ((n.error(Cl(i, a)), a.required || a.strict !== !1)) return;
      } else if (a.required) {
        n.error(`"${i}" is required`);
        return;
      }
      r[i] = `default` in a ? ke(a.default) : void 0;
    } else r[i] = o;
  }
  return r;
}
function El(e, t, n) {
  if (t == null) return;
  if (e.type === `enum` && e.allowAll && t === `all`)
    return Ol(e.values).slice();
  let r = Array.isArray(t) ? t : [t],
    i = [];
  for (let t of r) {
    let r = Dl(e, t, n);
    if (r === void 0) {
      if (e.strict !== !1) return;
    } else i.push(r);
  }
  if (!(e.strict === !1 && i.length === 0 && r.length > 0)) return i;
}
function Dl(e, t, n) {
  if (e.type === `schema`)
    return typeof t != `object` || !t ? void 0 : Tl(e.schema, t, n);
  if (e.type === `union`) {
    if (t == null) return;
    for (let r of e.variants) {
      let e = Dl(r, t, n);
      if (e !== void 0) return e;
    }
    return;
  }
  if (t != null)
    switch (e.type) {
      case `function`:
        return typeof t == `function` ? t : void 0;
      case `string`:
        return typeof t == `string` && t.length > 0 ? t : void 0;
      case `number`:
        return typeof t == `number` &&
          Number.isFinite(t) &&
          (e.min === void 0 || t >= e.min) &&
          (e.max === void 0 || t <= e.max)
          ? t
          : void 0;
      case `percentage`:
        return Te(t) ? t : void 0;
      case `boolean`:
        return typeof t == `boolean` ? t : e.strict === !1 ? !!t : void 0;
      case `site`:
        return typeof t != `string` || !Al.test(t) ? void 0 : t;
      case `match-option`:
        return Ee(t) ? t : void 0;
      case `enum`:
        return typeof t == `string` && Ol(e.values).includes(t) ? t : void 0;
    }
}
function Ol(e) {
  return kl(e) ? e : Object.values(e);
}
function kl(e) {
  return Array.isArray(e);
}
var Al;
function jl() {
  return (jl = e(() => {
    (Me(), ze(), (Al = /(datadog|ddog|datad0g|dd0g)/));
  }))();
}
function Ml(e) {
  let t = wl(e, Ul, E);
  if (!t) return;
  let n = t.allowedTracingUrls.map(Pl).filter(Boolean);
  if (n.length > 0 && !t.service) {
    E.error(`Service needs to be configured when tracing is enabled`);
    return;
  }
  let r = pn(hn.SESSION_REPLAY_RECORD_CANVAS)
    ? t.sessionReplayCanvasRecording
    : void 0;
  return {
    ...t,
    sessionReplayCanvasRecording: r,
    allowedTracingUrls: n,
    beforeSend: t.beforeSend
      ? Da(t.beforeSend, `beforeSend threw an error:`)
      : void 0,
    rulePsr: Qc(e.traceSampleRate) ? e.traceSampleRate / 100 : void 0,
    trackResourceHeaders: Il(e),
    allowedGraphQlUrls: Fl(e),
    remoteConfigurationId: gl(e),
  };
}
function Nl(e) {
  let t = new Set();
  return (
    Wa(e.allowedTracingUrls) &&
      e.allowedTracingUrls.forEach((e) => {
        Pl(e)?.propagatorTypes.forEach((e) => t.add(e));
      }),
    Array.from(t)
  );
}
function Pl(e) {
  if (Ee(e)) return { match: e, propagatorTypes: Vl };
  if (
    we(e) &&
    Ee(e.match) &&
    (e.propagatorTypes === null ||
      e.propagatorTypes === void 0 ||
      Array.isArray(e.propagatorTypes))
  )
    return { match: e.match, propagatorTypes: e.propagatorTypes || Vl };
}
function Fl(e) {
  if (!e.allowedGraphQlUrls) return [];
  if (!Array.isArray(e.allowedGraphQlUrls))
    return (E.warn(`allowedGraphQlUrls should be an array`), []);
  let t = [];
  return (
    e.allowedGraphQlUrls.forEach((e) => {
      Ee(e)
        ? t.push({ match: e, trackPayload: !1, trackResponseErrors: !1 })
        : we(e) &&
          Ee(e.match) &&
          t.push({
            match: e.match,
            trackPayload: !!e.trackPayload,
            trackResponseErrors: !!e.trackResponseErrors,
          });
    }),
    t
  );
}
function Il(e) {
  let t = e.trackResourceHeaders;
  if (t === void 0 || t === !1) return [];
  if (t === !0) return Hl.map((e) => ({ name: e }));
  if (!Array.isArray(t))
    return (
      E.warn(`trackResourceHeaders should be true or an array of MatchHeader`),
      []
    );
  if (t.length === 0)
    return (
      E.warn(
        `trackResourceHeaders is an empty array, no headers will be captured`,
      ),
      []
    );
  let n = [];
  return (
    t.forEach((e, t) => {
      if (!we(e)) {
        E.warn(`trackResourceHeaders[${t}] should be a MatchHeader object`);
        return;
      }
      if (e.name !== void 0 && !Ee(e.name)) {
        E.warn(`trackResourceHeaders[${t}].name should be a MatchOption`);
        return;
      }
      if (e.url !== void 0 && !Ee(e.url)) {
        E.warn(`trackResourceHeaders[${t}].url should be a MatchOption`);
        return;
      }
      if (e.extractor !== void 0 && !(e.extractor instanceof RegExp)) {
        E.warn(`trackResourceHeaders[${t}].extractor should be a RegExp`);
        return;
      }
      if (
        e.location !== void 0 &&
        (typeof e.location != `string` || !Wl.includes(e.location))
      ) {
        E.warn(
          `trackResourceHeaders[${t}].location should be 'request', 'response', or 'any'`,
        );
        return;
      }
      let { name: r, ...i } = e;
      n.push({
        ...i,
        ...(r === void 0
          ? {}
          : { name: typeof r == `string` ? r.toLowerCase() : r }),
      });
    }),
    n
  );
}
function Ll(e) {
  return Wa(e) && e.some((e) => we(e) && e.trackPayload);
}
function Rl(e) {
  return Wa(e) && e.some((e) => we(e) && e.trackResponseErrors);
}
function zl(e) {
  if (e === !0) return `default_headers`;
  if (Array.isArray(e)) return `custom`;
}
function Bl(e) {
  let t = Et(e);
  return {
    session_replay_sample_rate: e.sessionReplaySampleRate,
    start_session_replay_recording_manually:
      e.startSessionReplayRecordingManually,
    trace_sample_rate: e.traceSampleRate,
    trace_context_injection: e.traceContextInjection,
    propagate_trace_baggage: e.propagateTraceBaggage,
    action_name_attribute: e.actionNameAttribute,
    use_allowed_tracing_urls: Wa(e.allowedTracingUrls),
    use_allowed_graph_ql_urls: Wa(e.allowedGraphQlUrls),
    use_track_graph_ql_payload: Ll(e.allowedGraphQlUrls),
    use_track_graph_ql_response_errors: Rl(e.allowedGraphQlUrls),
    selected_tracing_propagators: Nl(e),
    default_privacy_level: e.defaultPrivacyLevel,
    enable_privacy_for_action_name: e.enablePrivacyForActionName,
    use_excluded_activity_urls: Wa(e.excludedActivityUrls),
    use_worker_url: !!e.workerUrl,
    compress_intake_requests: e.compressIntakeRequests,
    track_views_manually: e.trackViewsManually,
    track_user_interactions: e.trackUserInteractions,
    track_resources: e.trackResources,
    track_long_task: e.trackLongTasks,
    plugins: e.plugins?.map((e) => ({
      name: e.name,
      ...e.getConfigurationTelemetry?.(),
    })),
    track_feature_flags_for_events: e.trackFeatureFlagsForEvents,
    remote_configuration_id: gl(e),
    profiling_sample_rate: e.profilingSampleRate,
    use_remote_configuration_proxy: !!e.remoteConfigurationProxy,
    track_resource_headers: zl(e.trackResourceHeaders),
    beta_enable_view_updates: e.betaEnableViewUpdates,
    beta_track_web_sockets: e.betaTrackWebSockets,
    ...t,
  };
}
var Vl, Hl, Ul, Wl;
function Gl() {
  return (Gl = e(() => {
    (Sl(),
      At(),
      _n(),
      Oa(),
      D(),
      jl(),
      (Vl = [`tracecontext`, `datadog`]),
      (Hl = [
        `cache-control`,
        `etag`,
        `age`,
        `expires`,
        `content-type`,
        `content-encoding`,
        `vary`,
        `content-length`,
        `server-timing`,
        `x-cache`,
        `cf-cache-status`,
        `x-vercel-cache`,
      ]),
      (Ul = {
        ...kt,
        applicationId: { type: `string`, required: !0 },
        actionNameAttribute: { type: `string` },
        workerUrl: { type: `string` },
        subdomain: { type: `string` },
        sessionReplaySampleRate: { type: `percentage`, default: 0 },
        traceSampleRate: { type: `percentage`, default: 100 },
        profilingSampleRate: { type: `percentage`, default: 0 },
        compressIntakeRequests: { type: `boolean`, default: !1 },
        trackUserInteractions: { type: `boolean`, default: !0, strict: !1 },
        trackResources: { type: `boolean`, default: !0, strict: !1 },
        trackLongTasks: { type: `boolean`, default: !0, strict: !1 },
        trackViewsManually: { type: `boolean`, default: !1, strict: !1 },
        betaEnableViewUpdates: { type: `boolean`, default: !1 },
        betaTrackWebSockets: { type: `boolean`, default: !1, strict: !1 },
        enablePrivacyForActionName: { type: `boolean`, default: !0 },
        propagateTraceBaggage: { type: `boolean`, default: !0 },
        startSessionReplayRecordingManually: {
          type: `boolean`,
          default: !1,
          strict: !1,
        },
        sessionReplayCanvasRecording: {
          type: `schema`,
          schema: {
            enable: { type: `boolean`, required: !0 },
            maxFramesPerSecond: { type: `number`, min: 0, max: 5, default: 1 },
          },
        },
        defaultPrivacyLevel: {
          type: `enum`,
          values: Dt,
          default: Dt.MASK_USER_INPUT,
          strict: !1,
        },
        traceContextInjection: {
          type: `enum`,
          values: Ot,
          default: Ot.SAMPLED,
          strict: !1,
        },
        excludedActivityUrls: {
          type: `match-option`,
          multiple: !0,
          default: [],
        },
        allowedTracingUrls: {
          type: `union`,
          multiple: !0,
          strict: !1,
          default: [],
          variants: [
            { type: `match-option` },
            {
              type: `schema`,
              schema: {
                match: { type: `match-option`, required: !0 },
                propagatorTypes: {
                  type: `enum`,
                  values: [`datadog`, `b3`, `b3multi`, `tracecontext`],
                  multiple: !0,
                  strict: !1,
                  default: Vl,
                },
              },
            },
          ],
        },
        plugins: {
          type: `schema`,
          multiple: !0,
          strict: !1,
          default: [],
          schema: {
            name: { type: `string`, required: !0 },
            getConfigurationTelemetry: {
              type: `function`,
              strict: !1,
              signature: void 0,
            },
            onInit: { type: `function`, strict: !1, signature: void 0 },
            onRumStart: { type: `function`, strict: !1, signature: void 0 },
          },
        },
        trackFeatureFlagsForEvents: {
          type: `enum`,
          values: [`vital`, `action`, `long_task`, `resource`],
          multiple: !0,
          strict: !1,
          default: [],
        },
      }),
      (Wl = [`request`, `response`, `any`]));
  }))();
}
function Kl() {
  return (Kl = e(() => {
    Gl();
  }))();
}
function ql() {
  return { assemble: Ri(), assembleTelemetry: Ri() };
}
function Jl() {
  return (Jl = e(() => {
    q();
  }))();
}
function Yl() {
  let e = Xl();
  return new j((t) => {
    let n = new e(O((e) => t.notify(e)));
    return (
      n.observe(document, {
        attributes: !0,
        characterData: !0,
        childList: !0,
        subtree: !0,
      }),
      () => n.disconnect()
    );
  });
}
function Xl() {
  let e,
    t = window;
  return (
    t.Zone &&
      ((e = vn(t, `MutationObserver`)),
      t.MutationObserver &&
        e === t.MutationObserver &&
        (e = vn(new t.MutationObserver(B), `originalInstance`)?.constructor)),
    (e ||= t.MutationObserver),
    e
  );
}
function Zl() {
  return (Zl = e(() => {
    (M(), yn(), A(), V());
  }))();
}
var Ql, $l;
function eu() {
  return (eu = e(() => {
    (ms(),
      (Ql = (function (e) {
        return (
          (e[(e.AUTO_ACTION_COMPLETED = 0)] = `AUTO_ACTION_COMPLETED`),
          (e[(e.BEFORE_VIEW_CREATED = 1)] = `BEFORE_VIEW_CREATED`),
          (e[(e.VIEW_CREATED = 2)] = `VIEW_CREATED`),
          (e[(e.BEFORE_VIEW_UPDATED = 3)] = `BEFORE_VIEW_UPDATED`),
          (e[(e.VIEW_UPDATED = 4)] = `VIEW_UPDATED`),
          (e[(e.VIEW_ENDED = 5)] = `VIEW_ENDED`),
          (e[(e.AFTER_VIEW_ENDED = 6)] = `AFTER_VIEW_ENDED`),
          (e[(e.REQUEST_STARTED = 7)] = `REQUEST_STARTED`),
          (e[(e.REQUEST_COMPLETED = 8)] = `REQUEST_COMPLETED`),
          (e[(e.WEBSOCKET_COMPLETED = 9)] = `WEBSOCKET_COMPLETED`),
          (e[(e.SESSION_EXPIRED = 10)] = `SESSION_EXPIRED`),
          (e[(e.SESSION_RENEWED = 11)] = `SESSION_RENEWED`),
          (e[(e.PREPARE_URGENT_FLUSH = 12)] = `PREPARE_URGENT_FLUSH`),
          (e[(e.RAW_RUM_EVENT_COLLECTED = 13)] = `RAW_RUM_EVENT_COLLECTED`),
          (e[(e.RUM_EVENT_COLLECTED = 14)] = `RUM_EVENT_COLLECTED`),
          (e[(e.RAW_ERROR_COLLECTED = 15)] = `RAW_ERROR_COLLECTED`),
          (e[(e.ACTION_STARTED = 16)] = `ACTION_STARTED`),
          (e[(e.DURATION_VITAL_STARTED = 17)] = `DURATION_VITAL_STARTED`),
          e
        );
      })({})),
      ($l = ps));
  }))();
}
function tu(e) {
  let t = Ka({ expireDelay: nu });
  (e.subscribe(1, (e) => {
    t.add(n(e), e.startClocks.relative);
  }),
    e.subscribe(6, ({ endClocks: e }) => {
      t.closeActive(e.relative);
    }),
    e.subscribe(3, (e) => {
      let n = t.find(e.startClocks.relative);
      n &&
        (e.name && (n.name = e.name),
        e.context && (n.context = e.context),
        (n.sessionIsActive = e.sessionIsActive));
    }),
    e.subscribe(11, () => {
      t.reset();
    }));
  function n(e) {
    return {
      service: e.service,
      version: e.version,
      context: e.context,
      id: e.id,
      name: e.name,
      startClocks: e.startClocks,
    };
  }
  return {
    findView: (e, n) => t.find(e, n),
    stop: () => {
      t.stop();
    },
  };
}
var nu;
function ru() {
  return (ru = e(() => {
    (so(), Za(), (nu = ro));
  }))();
}
function iu(e) {
  let t = e.name;
  if (!Ke(t)) return Q.OTHER;
  let n = qe(t);
  for (let [t, r] of vu) if (r(e.initiatorType, n)) return t;
  return Q.OTHER;
}
function au(...e) {
  for (let t = 1; t < e.length; t += 1) if (e[t - 1] > e[t]) return !1;
  return !0;
}
function ou(e) {
  return e.initiatorType === `xmlhttprequest` || e.initiatorType === `fetch`;
}
function su(e) {
  let { duration: t, startTime: n, responseEnd: r } = e;
  return e.initiatorType === `navigation` || (t === 0 && n < r) ? a(n, r) : t;
}
function cu(e) {
  if (!uu(e)) return;
  let {
      startTime: t,
      fetchStart: n,
      workerStart: r,
      redirectStart: i,
      redirectEnd: a,
      domainLookupStart: o,
      domainLookupEnd: s,
      connectStart: c,
      secureConnectionStart: l,
      connectEnd: u,
      requestStart: d,
      responseStart: f,
      responseEnd: p,
    } = e,
    m = { download: fu(t, f, p), first_byte: fu(t, d, f) };
  return (
    0 < r && r < n && (m.worker = fu(t, r, n)),
    n < u &&
      ((m.connect = fu(t, c, u)), c <= l && l <= u && (m.ssl = fu(t, l, u))),
    n < s && (m.dns = fu(t, o, s)),
    t < a && (m.redirect = fu(t, i, a)),
    m
  );
}
function lu(e) {
  return e.duration >= 0;
}
function uu(e) {
  let t = au(
      e.startTime,
      e.fetchStart,
      e.domainLookupStart,
      e.domainLookupEnd,
      e.connectStart,
      e.connectEnd,
      e.requestStart,
      e.responseStart,
      e.responseEnd,
    ),
    n = !du(e) || au(e.startTime, e.redirectStart, e.redirectEnd, e.fetchStart);
  return t && n;
}
function du(e) {
  return e.redirectEnd > e.startTime;
}
function fu(e, t, n) {
  if (e <= t && t <= n) return { duration: o(a(t, n)), start: o(a(e, t)) };
}
function pu(e) {
  return e.nextHopProtocol === `` ? void 0 : e.nextHopProtocol;
}
function mu(e) {
  return e.deliveryType === `` ? `other` : e.deliveryType;
}
function hu(e) {
  if (e.startTime < e.responseStart) {
    let { encodedBodySize: t, decodedBodySize: n, transferSize: r } = e;
    return {
      size: n,
      encoded_body_size: t,
      decoded_body_size: n,
      transfer_size: r,
    };
  }
  return {
    size: void 0,
    encoded_body_size: void 0,
    decoded_body_size: void 0,
    transfer_size: void 0,
  };
}
function gu(e) {
  return e && (!ft(e) || pn(hn.TRACK_INTAKE_REQUESTS));
}
function _u(e, t = bu) {
  if (e.length <= t || !e.startsWith(`data:`)) return e;
  let n = e.substring(0, 100).match(yu);
  return n ? `${n[0]}[...]` : e;
}
var vu, yu, bu;
function xu() {
  return (xu = e(() => {
    (x(),
      Ze(),
      _n(),
      Gc(),
      yt(),
      (vu = [
        [Q.DOCUMENT, (e) => e === `navigation`],
        [Q.XHR, (e) => e === `xmlhttprequest`],
        [Q.FETCH, (e) => e === `fetch`],
        [Q.BEACON, (e) => e === `beacon`],
        [Q.CSS, (e, t) => /\.css$/i.test(t)],
        [Q.JS, (e, t) => /\.js$/i.test(t)],
        [
          Q.IMAGE,
          (e, t) =>
            [`image`, `img`, `icon`].includes(e) ||
            /\.(gif|jpg|jpeg|tiff|png|svg|ico)$/i.exec(t) !== null,
        ],
        [Q.FONT, (e, t) => /\.(woff|eot|woff2|ttf)$/i.exec(t) !== null],
        [
          Q.MEDIA,
          (e, t) =>
            [`audio`, `video`].includes(e) || /\.(mp3|mp4)$/i.exec(t) !== null,
        ],
      ]),
      (yu = /data:(.+)?(;base64)?,/g),
      (bu = 24e3));
  }))();
}
function Su(e) {
  return e.nodeType === Node.TEXT_NODE;
}
function Cu(e) {
  return e.nodeType === Node.COMMENT_NODE;
}
function wu(e) {
  return e.nodeType === Node.ELEMENT_NODE;
}
function Tu(e) {
  return wu(e) && !!e.shadowRoot;
}
function Eu(e) {
  let t = e;
  return !!t.host && t.nodeType === Node.DOCUMENT_FRAGMENT_NODE && wu(t.host);
}
function Du(e, t) {
  let n = e.firstChild;
  for (; n; ) (t(n), (n = n.nextSibling));
  Tu(e) && t(e.shadowRoot);
}
function Ou(e) {
  return Eu(e) ? e.host : e.parentNode;
}
function ku(e) {
  if (e.parentElement) return e.parentElement;
  let t = e.parentNode;
  return t && Eu(t) ? t.host : null;
}
function Au() {
  return (Au = e(() => {}))();
}
function ju(e) {
  return new j((t) => {
    let n = (e) => {
        let n = Fu(e);
        n.length > 0 && t.notify(n);
      },
      r,
      i = !0,
      a = new PerformanceObserver(
        O((e) => {
          i ? (r = L(() => n(e.getEntries()))) : n(e.getEntries());
        }),
      );
    return (
      a.observe(e),
      (i = !1),
      Mu(),
      () => {
        (a.disconnect(), R(r));
      }
    );
  });
}
function Mu() {
  !Ru &&
    Nu() &&
    `addEventListener` in performance &&
    (Ru = H(performance, `resourcetimingbufferfull`, () => {
      performance.clearResourceTimings();
    }));
}
function Nu() {
  return window.performance !== void 0 && `getEntries` in performance;
}
function Pu(e) {
  return PerformanceObserver.supportedEntryTypes.includes(e);
}
function Fu(e) {
  return e.filter((e) => !Iu(e));
}
function Iu(e) {
  return e.entryType === `resource` && (!gu(e.name) || !lu(e));
}
var Lu, Ru;
function zu() {
  return (zu = e(() => {
    (xu(),
      M(),
      W(),
      z(),
      A(),
      (Lu = (function (e) {
        return (
          (e.EVENT = `event`),
          (e.FIRST_INPUT = `first-input`),
          (e.LARGEST_CONTENTFUL_PAINT = `largest-contentful-paint`),
          (e.LAYOUT_SHIFT = `layout-shift`),
          (e.LONG_TASK = `longtask`),
          (e.LONG_ANIMATION_FRAME = `long-animation-frame`),
          (e.NAVIGATION = `navigation`),
          (e.PAINT = `paint`),
          (e.RESOURCE = `resource`),
          (e.VISIBILITY_STATE = `visibility-state`),
          e
        );
      })({})));
  }))();
}
var Bu, Vu;
function Hu() {
  return (Hu = e(() => {
    ((Bu = `data-dd-action-name`), (Vu = `Masked Element`));
  }))();
}
function Uu(e, t) {
  if (!e.isConnected) return;
  let n = Wu(e),
    r = [];
  for (let { rootNode: e, target: i } of n) {
    let n = Gu(i, e, t);
    if (!n) return;
    r.push(n);
  }
  return r.join(id);
}
function Wu(e) {
  let t = [],
    n = e;
  for (; n; ) {
    let e = n.getRootNode();
    if ((t.push({ rootNode: e, target: n }), Eu(e))) n = e.host;
    else break;
  }
  return t.reverse();
}
function Gu(e, t, n) {
  let r,
    i = e;
  for (; i && i.nodeName !== `HTML`; ) {
    let e = ed(i, t, od, td, n, r);
    if (e) return rd(e, r);
    ((r = rd(ed(i, t, sd, nd, n, r) || Qu(i), r)), (i = i.parentElement));
  }
  return r;
}
function Ku(e) {
  return /[0-9]/.test(e);
}
function qu(e) {
  if (e.id && !Ku(e.id)) return `#${CSS.escape(e.id)}`;
}
function Ju(e) {
  if (e.tagName === `BODY`) return;
  let t = e.classList;
  for (let n = 0; n < t.length; n += 1) {
    let r = t[n];
    if (!Ku(r)) return `${CSS.escape(e.tagName)}.${CSS.escape(r)}`;
  }
}
function Yu(e) {
  return CSS.escape(e.tagName);
}
function Xu(e, t) {
  if (t) {
    let e = n(t);
    if (e) return e;
  }
  for (let e of ad) {
    let t = n(e);
    if (t) return t;
  }
  function n(t) {
    if (e.hasAttribute(t))
      return `${CSS.escape(e.tagName)}${Zu(t, e.getAttribute(t))}`;
  }
}
function Zu(e, t) {
  return `[${e}="${CSS.escape(t)}"]`;
}
function Qu(e) {
  let t = $u(e);
  return `${CSS.escape(e.tagName)}:nth-of-type(${t})`;
}
function $u(e) {
  let t = e.parentNode.firstElementChild,
    n = 1;
  for (; t && t !== e; )
    (t.tagName === e.tagName && (n += 1), (t = t.nextElementSibling));
  return n;
}
function ed(e, t, n, r, i, a) {
  for (let o of n) {
    let n = o(e, i);
    if (n && r(e, t, n, a)) return n;
  }
}
function td(e, t, n, r) {
  return t.querySelectorAll(rd(n, r)).length === 1;
}
function nd(e, t, n, r) {
  let i;
  if (r === void 0) i = (e) => e.matches(n);
  else {
    let e = rd(`${n}:scope`, r);
    i = (t) => t.querySelector(e) !== null;
  }
  let a = e.previousElementSibling;
  for (; a; ) {
    if (i(a)) return !1;
    a = a.previousElementSibling;
  }
  for (a = e.nextElementSibling; a; ) {
    if (i(a)) return !1;
    a = a.nextElementSibling;
  }
  return !0;
}
function rd(e, t) {
  return t ? `${e}>${t}` : e;
}
var id, ad, od, sd;
function cd() {
  return (cd = e(() => {
    (Hu(),
      (id = `::shadow `),
      (ad = [
        Bu,
        `data-testid`,
        `data-test`,
        `data-qa`,
        `data-cy`,
        `data-test-id`,
        `data-qa-id`,
        `data-testing`,
        `data-component`,
        `data-element`,
        `data-source-file`,
      ]),
      (od = [Xu, qu]),
      (sd = [Xu, Ju, Yu]));
  }))();
}
function ld(e) {
  return `[${ud}="${e}"], .${fd}${e}`;
}
var $, ud, dd, fd, pd, md;
function hd() {
  return (hd = e(() => {
    (At(),
      ($ = {
        IGNORE: `ignore`,
        HIDDEN: `hidden`,
        ALLOW: Dt.ALLOW,
        MASK: Dt.MASK,
        MASK_USER_INPUT: Dt.MASK_USER_INPUT,
        MASK_UNLESS_ALLOWLISTED: Dt.MASK_UNLESS_ALLOWLISTED,
      }),
      (ud = `data-dd-privacy`),
      (dd = `hidden`),
      (fd = `dd-privacy-`),
      (pd = `data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==`),
      (md = {
        INPUT: !0,
        OUTPUT: !0,
        TEXTAREA: !0,
        SELECT: !0,
        OPTION: !0,
        DATALIST: !0,
        OPTGROUP: !0,
      }));
  }))();
}
function gd(e, t, n) {
  if (n?.has(e)) return n.get(e);
  let r = Ou(e),
    i = r ? gd(r, t, n) : t,
    a = _d(vd(e), i);
  return (n && n.set(e, a), a);
}
function _d(e, t) {
  switch (t) {
    case $.HIDDEN:
    case $.IGNORE:
      return t;
  }
  switch (e) {
    case $.ALLOW:
    case $.MASK:
    case $.MASK_USER_INPUT:
    case $.MASK_UNLESS_ALLOWLISTED:
    case $.HIDDEN:
    case $.IGNORE:
      return e;
    default:
      return t;
  }
}
function vd(e) {
  if (wu(e)) {
    if (e.tagName === `BASE`) return $.ALLOW;
    if (e.tagName === `INPUT`) {
      let t = e;
      if (
        t.type === `password` ||
        t.type === `email` ||
        t.type === `tel` ||
        t.type === `hidden`
      )
        return $.MASK;
      let n = t.getAttribute(`autocomplete`);
      if (n && (n.startsWith(`cc-`) || n.endsWith(`-password`))) return $.MASK;
    }
    if (e.matches(ld($.HIDDEN))) return $.HIDDEN;
    if (e.matches(ld($.MASK))) return $.MASK;
    if (e.matches(ld($.MASK_UNLESS_ALLOWLISTED)))
      return $.MASK_UNLESS_ALLOWLISTED;
    if (e.matches(ld($.MASK_USER_INPUT))) return $.MASK_USER_INPUT;
    if (e.matches(ld($.ALLOW))) return $.ALLOW;
    if (wd(e)) return $.IGNORE;
  }
}
function yd(e, t) {
  switch (t) {
    case $.MASK:
    case $.HIDDEN:
    case $.IGNORE:
      return !0;
    case $.MASK_UNLESS_ALLOWLISTED:
      return Su(e) ? (xd(e.parentNode) ? !0 : !Td(e.textContent || ``)) : xd(e);
    case $.MASK_USER_INPUT:
      return Su(e) ? xd(e.parentNode) : xd(e);
    default:
      return !1;
  }
}
function bd(e, t, n, r, i) {
  if (
    (r !== $.MASK && r !== $.MASK_UNLESS_ALLOWLISTED) ||
    t === `data-dd-privacy` ||
    ad.includes(t) ||
    t === i.actionNameAttribute
  )
    return !1;
  switch (t) {
    case `title`:
    case `alt`:
    case `placeholder`:
    case `aria-label`:
    case `name`:
      return !0;
  }
  return !!(
    (e === `A` && t === `href`) ||
    (e === `IFRAME` && t === `srcdoc`) ||
    (n && t.startsWith(`data-`)) ||
    ((e === `IMG` || e === `SOURCE`) && (t === `src` || t === `srcset`))
  );
}
function xd(e) {
  if (!e || e.nodeType !== e.ELEMENT_NODE) return !1;
  let t = e;
  if (t.tagName === `INPUT`)
    switch (t.type) {
      case `button`:
      case `color`:
      case `reset`:
      case `submit`:
        return !1;
    }
  return !!md[t.tagName];
}
function Sd(e) {
  return e.replace(/\S/g, `x`);
}
function Cd(e, t) {
  let n = e.parentElement?.tagName,
    r = e.textContent || ``,
    i = t;
  return (
    n === `SCRIPT` || i === $.HIDDEN
      ? (r = `***`)
      : yd(e, i) &&
        (n === `DATALIST` ||
          n === `SELECT` ||
          n === `OPTGROUP` ||
          (r = n === `OPTION` ? `***` : Sd(r))),
    n === `HEAD` && !r.trim() ? `` : r
  );
}
function wd(e) {
  if (e.nodeName === `SCRIPT`) return !0;
  if (e.nodeName === `LINK`) {
    let e = t(`rel`);
    return (
      (/preload|prefetch/i.test(e) && t(`as`) === `script`) ||
      e === `shortcut icon` ||
      e === `icon`
    );
  }
  if (e.nodeName === `META`) {
    let n = t(`name`),
      r = t(`rel`),
      i = t(`property`);
    return (
      /^msapplication-tile(image|color)$/.test(n) ||
      n === `application-name` ||
      r === `icon` ||
      r === `apple-touch-icon` ||
      r === `shortcut icon` ||
      n === `keywords` ||
      n === `description` ||
      /^(og|twitter|fb):/.test(i) ||
      /^(og|twitter):/.test(n) ||
      n === `pinterest` ||
      n === `robots` ||
      n === `googlebot` ||
      n === `bingbot` ||
      e.hasAttribute(`http-equiv`) ||
      n === `author` ||
      n === `generator` ||
      n === `framework` ||
      n === `publisher` ||
      n === `progid` ||
      /^article:/.test(i) ||
      /^product:/.test(i) ||
      n === `google-site-verification` ||
      n === `yandex-verification` ||
      n === `csrf-token` ||
      n === `p:domain_verify` ||
      n === `verify-v1` ||
      n === `verification` ||
      n === `shopify-checkout-api-token`
    );
  }
  function t(t) {
    return (e.getAttribute(t) || ``).toLowerCase();
  }
  return !1;
}
function Td(e) {
  return !e?.trim() || window.$DD_ALLOW?.has(e.toLocaleLowerCase()) || !1;
}
function Ed(e, t) {
  return Td(e) ? e : t || Sd(e);
}
function Dd() {
  return (Dd = e(() => {
    (cd(), hd());
  }))();
}
function Od() {
  let e,
    t = window.visualViewport;
  return (
    (e = t
      ? t.pageLeft - t.offsetLeft
      : window.scrollX === void 0
        ? window.pageXOffset || 0
        : window.scrollX),
    Math.round(e)
  );
}
function kd() {
  let e,
    t = window.visualViewport;
  return (
    (e = t
      ? t.pageTop - t.offsetTop
      : window.scrollY === void 0
        ? window.pageYOffset || 0
        : window.scrollY),
    Math.round(e)
  );
}
function Ad() {
  return (Ad = e(() => {}))();
}
function jd() {
  return ((Pd ||= Md()), Pd);
}
function Md() {
  return new j((e) => {
    let { throttled: t } = Sn(() => {
      e.notify(Nd());
    }, 200);
    return H(window, U.RESIZE, t, { capture: !0, passive: !0 }).stop;
  });
}
function Nd() {
  let e = window.visualViewport;
  return e
    ? { width: Number(e.width * e.scale), height: Number(e.height * e.scale) }
    : {
        width: Number(window.innerWidth || 0),
        height: Number(window.innerHeight || 0),
      };
}
var Pd;
function Fd() {
  return (Fd = e(() => {
    (W(), M(), V());
  }))();
}
function Id(e, t) {
  return pi()
    ? +!!fi(gi.RECORDS)
    : $a(e.id, Qa(t.sessionSampleRate, t.sessionReplaySampleRate))
      ? 1
      : e.isReplayForced
        ? 2
        : 0;
}
var Ld;
function Rd() {
  return (Rd = e(() => {
    (_i(),
      no(),
      (Ld = (function (e) {
        return (
          (e[(e.OFF = 0)] = `OFF`),
          (e[(e.SAMPLED = 1)] = `SAMPLED`),
          (e[(e.FORCED = 2)] = `FORCED`),
          e
        );
      })({})));
  }))();
}
function zd() {
  let e = new j(),
    { stop: t } = Yn(window, `open`, () => e.notify());
  return { observable: e, stop: t };
}
function Bd() {
  return (Bd = e(() => {
    (M(), tr());
  }))();
}
function Vd(e, t, n, r, i) {
  return {
    get: (a) => {
      let o = n.findView(a),
        s = i.findUrl(a),
        c = t.findTrackedSession(a);
      if (c && o && s) {
        let t = r.findActionId(a);
        return {
          application_id: e,
          session_id: c.id,
          user_action: t ? { id: t } : void 0,
          view: { id: o.id, name: o.name, referrer: s.referrer, url: s.url },
        };
      }
    },
  };
}
function Hd() {
  return Wd(64);
}
function Ud() {
  return Wd(63);
}
function Wd(e) {
  let t = crypto.getRandomValues(new Uint32Array(2)),
    n = BigInt(t[0]) + (BigInt(t[1]) << 32n);
  return (e === 63 && (n &= 9223372036854775807n), n);
}
function Gd(e) {
  return e.toString(16).padStart(16, `0`);
}
function Kd(e) {
  e.status === 0 &&
    !e.isAborted &&
    ((e.traceId = void 0), (e.spanId = void 0), (e.traceSampled = void 0));
}
function qd(e, t, n, r) {
  return {
    clearTracingIfNeeded: Kd,
    traceFetch: (i) =>
      Jd(e, i, t, n, r, (e) => {
        if (i.input instanceof Request && !i.init?.headers)
          ((i.input = new Request(i.input)),
            Object.keys(e).forEach((t) => {
              i.input.headers.append(t, e[t]);
            }));
        else {
          i.init = on(i.init);
          let t = [];
          (i.init.headers instanceof Headers
            ? i.init.headers.forEach((e, n) => {
                t.push([n, e]);
              })
            : Array.isArray(i.init.headers)
              ? i.init.headers.forEach((e) => {
                  t.push(e);
                })
              : i.init.headers &&
                Object.keys(i.init.headers).forEach((e) => {
                  t.push([e, i.init.headers[e]]);
                }),
            (i.init.headers = t.concat(bi(e))));
        }
      }),
    traceXhr: (i, a) =>
      Jd(e, i, t, n, r, (e) => {
        try {
          Object.keys(e).forEach((t) => {
            a.setRequestHeader(t, e[t]);
          });
        } catch {}
      }),
  };
}
function Jd(e, t, n, r, i, a) {
  let o = n.findTrackedSession();
  if (!o) return;
  let s = e.allowedTracingUrls.find((e) => qt([e.match], t.url, !0));
  if (!s) return;
  let c = $a(o.id, Qa(e.sessionSampleRate, e.traceSampleRate)),
    l = pi() ? (di()?.getIsTraceSampled() ?? c) : c;
  (l || e.traceContextInjection === Ot.ALL) &&
    ((t.traceSampled = l),
    (t.traceId = Hd()),
    (t.spanId = Ud()),
    a(
      Yd(t.traceId, t.spanId, t.traceSampled, o.id, s.propagatorTypes, r, i, e),
    ));
}
function Yd(e, t, n, r, i, a, o, s) {
  let c = {};
  if (
    (i.forEach((r) => {
      switch (r) {
        case `datadog`:
          Object.assign(c, {
            "x-datadog-origin": `rum`,
            "x-datadog-parent-id": t.toString(),
            "x-datadog-sampling-priority": n ? `1` : `0`,
            "x-datadog-trace-id": e.toString(),
          });
          break;
        case `tracecontext`:
          Object.assign(c, {
            traceparent: `00-0000000000000000${Gd(e)}-${Gd(t)}-0${n ? `1` : `0`}`,
            tracestate: `dd=s:${n ? `1` : `0`};o:rum`,
          });
          break;
        case `b3`:
          Object.assign(c, { b3: `${Gd(e)}-${Gd(t)}-${n ? `1` : `0`}` });
          break;
        case `b3multi`:
          Object.assign(c, {
            "X-B3-TraceId": Gd(e),
            "X-B3-SpanId": Gd(t),
            "X-B3-Sampled": n ? `1` : `0`,
          });
      }
    }),
    s.propagateTraceBaggage)
  ) {
    let e = { "session.id": r },
      t = a.getContext().id;
    typeof t == `string` && (e[`user.id`] = t);
    let n = o.getContext().id;
    typeof n == `string` && (e[`account.id`] = n);
    let i = Object.entries(e)
      .map(([e, t]) => `${e}=${encodeURIComponent(t)}`)
      .join(`,`);
    i && (c.baggage = i);
  }
  return c;
}
function Xd() {
  return (Xd = e(() => {
    (At(), _i(), no(), Jt(), I());
  }))();
}
function Zd(e, t) {
  let n = ef(e, t.trackPayload);
  if (n) {
    if (t.trackResponseErrors && e.responseBody) {
      let t = Qd(e.responseBody);
      t && ((n.error_count = t.length), (n.errors = t));
    }
    return n;
  }
}
function Qd(e) {
  let t = an(e);
  if (!t || typeof t != `object`) return;
  let n = t;
  if (Wa(n.errors))
    return n.errors.map((e) => ({
      message: e.message,
      path: e.path,
      locations: e.locations,
      code: e.extensions?.code,
    }));
}
function $d(e, t) {
  return t.allowedGraphQlUrls.find((t) => qt([t.match], e));
}
function ef(e, t = !1) {
  let n;
  if (
    (e.method === `POST`
      ? (n = tf(e.requestBody))
      : e.method === `GET` && (n = nf(e.url)),
    n)
  )
    return rf(n, t);
}
function tf(e) {
  if (!e || typeof e != `string`) return;
  let t = an(e);
  if (t)
    return {
      query: t.query,
      operationName: t.operationName,
      variables: t.variables ? JSON.stringify(t.variables) : void 0,
      operationType: t.operationType,
    };
}
function nf(e) {
  let t = Je(e).searchParams,
    n = t.get(`variables`),
    r = n && an(n) !== void 0 ? n : void 0;
  return {
    query: t.get(`query`) || void 0,
    operationName: t.get(`operationName`) || void 0,
    variables: r,
    operationType: t.get(`operationType`) || void 0,
  };
}
function rf(e, t) {
  let n, r, i;
  if (e.query) {
    let i = e.query.trim();
    ((n = af(i)), t && (r = Pt(i, of, `...`)));
  }
  if (!n) {
    let t = e.operationType;
    (t === `query` || t === `mutation` || t === `subscription`) && (n = t);
  }
  return (
    e.variables && (i = e.variables),
    {
      operationType: n,
      operationName: e.operationName,
      variables: i,
      payload: r,
    }
  );
}
function af(e) {
  return e.match(/^\s*(query|mutation|subscription)\b/i)?.[1];
}
var of;
function sf() {
  return (sf = e(() => {
    (Ze(), dr(), Jt(), P(), I(), (of = 32 * cr));
  }))();
}
function cf(e, t, n, r, i, a) {
  let o = qd(t, n, r, i);
  (lf(e, o, a), uf(e, t, o, a));
}
function lf(e, t, n) {
  let r = [];
  return (
    r.push(
      xs().subscribe((e) => {
        e.state === `start` && gu(e.url) && (t.traceXhr(e, e.xhr), df(e));
      }),
    ),
    r.push(
      n.subscribe(({ data: n, type: r }) => {
        if (r !== Jc.XHR) return;
        let i = n;
        if (gu(i.url))
          switch (i.state) {
            case `start`:
              (df(i),
                e.notify(7, { requestIndex: i.requestIndex, url: i.url }));
              break;
            case `complete`:
              (t.clearTracingIfNeeded(i),
                e.notify(8, { ...i, type: Wc.XHR, isAbortedOnStart: !1 }));
          }
      }),
    ),
    { stop: () => r.forEach((e) => e.unsubscribe()) }
  );
}
function uf(e, t, n, r) {
  let o = [];
  return (
    o.push(
      js({
        responseBodyAction: (e) =>
          $d(e.url, t)?.trackResponseErrors ? Fs.COLLECT : Fs.IGNORE,
      }).subscribe((e) => {
        e.state === `start` && gu(e.url) && (n.traceFetch(e), df(e));
      }),
    ),
    o.push(
      r.subscribe(({ data: t, type: r }) => {
        if (r !== Jc.FETCH) return;
        let o = t;
        if (gu(o.url))
          switch (o.state) {
            case `start`:
              (df(o),
                e.notify(7, { requestIndex: o.requestIndex, url: o.url }));
              break;
            case `resolve`:
              (n.clearTracingIfNeeded(o),
                e.notify(8, {
                  ...o,
                  duration: a(o.startClocks.timeStamp, i()),
                  type: Wc.FETCH,
                  requestBody: o.init?.body,
                }));
          }
      }),
    ),
    { stop: () => o.forEach((e) => e.unsubscribe()) }
  );
}
function df(e) {
  e.requestIndex ||= ff++;
}
var ff;
function pf() {
  return (pf = e(() => {
    (xu(), Xd(), sf(), x(), Yc(), Gc(), Rs(), Os(), (ff = 1));
  }))();
}
function mf(e, t, n) {
  let r = hf(e, Bs(), t, n),
    i = e.subscribe(10, ({ endClocks: e }) => {
      r.flushOpenConnections(`session_end`, e);
    });
  return {
    stop: () => {
      (i.unsubscribe(), r.flushOpenConnections(`session_end`), r.stop());
    },
  };
}
function hf(e, t, n, r) {
  let i = new Map();
  function o(t, i, a) {
    let o = vf(t, i, a, n);
    (e.notify(9, o),
      r({
        id: N(),
        name: bf,
        type: se.DURATION,
        startClocks: o.endClocks,
        duration: 0,
        context: G({ url: o.url, connection_id: o.connectionId }),
      }));
  }
  let s = t.subscribe((e) => {
    switch (e.state) {
      case `connecting`: {
        let t = N(),
          a = n.findView(e.startClocks.relative)?.id,
          o = gf(e.url),
          s = {
            webSocket: e.instance,
            connectionId: t,
            url: o,
            startClocks: e.startClocks,
            startViewId: a,
            messagesIn: { count: 0, size: 0 },
            messagesOut: { count: 0, size: 0 },
            longestInboundSilence: 0,
            bufferedAmountMax: 0,
          };
        (i.set(e.instance, s),
          r({
            id: N(),
            name: yf,
            type: se.DURATION,
            startClocks: e.startClocks,
            duration: 0,
            context: G({ url: o, connection_id: t }),
          }));
        return;
      }
      case `open`: {
        let t = i.get(e.instance);
        if (!t) return;
        ((t.openClocks = e.openClocks),
          (t.protocol = e.protocol),
          (t.setupDuration = a(
            t.startClocks.timeStamp,
            e.openClocks.timeStamp,
          )));
        return;
      }
      case `message-in`: {
        let t = i.get(e.instance);
        if (!t) return;
        ((t.messagesIn.count += 1),
          (t.messagesIn.size += e.size),
          _f(t, e.at, `in`));
        return;
      }
      case `message-out`: {
        let t = i.get(e.instance);
        if (!t) return;
        (e.bufferedAmountPreSend > t.bufferedAmountMax &&
          (t.bufferedAmountMax = e.bufferedAmountPreSend),
          (t.messagesOut.count += 1),
          (t.messagesOut.size += e.size),
          _f(t, e.at, `out`));
        return;
      }
      case `closed`: {
        let t = i.get(e.instance);
        if (!t) return;
        (i.delete(e.instance), o(t, e, `close_event`));
        return;
      }
    }
  });
  return {
    flushOpenConnections: (e, t = l()) => {
      (i.forEach((n) => {
        o(n, { at: t }, e);
      }),
        i.clear());
    },
    stop: () => {
      (s.unsubscribe(), i.clear());
    },
  };
}
function gf(e) {
  let t = Je(e);
  return ((t.search = ``), t.href);
}
function _f(e, t, n) {
  if (e.openClocks === void 0) return;
  let r = a(e.openClocks.timeStamp, t.timeStamp);
  if (
    (n === `in` && e.firstMessageInOffset === void 0
      ? (e.firstMessageInOffset = r)
      : n === `out` &&
        e.firstMessageOutOffset === void 0 &&
        (e.firstMessageOutOffset = r),
    n === `in`)
  ) {
    if (e.lastMessageInAt !== void 0) {
      let n = a(e.lastMessageInAt, t.timeStamp);
      n > e.longestInboundSilence && (e.longestInboundSilence = n);
    }
    e.lastMessageInAt = t.timeStamp;
  }
}
function vf(e, t, n, r) {
  let i = t.at,
    o =
      n === `session_end`
        ? r.findView(i.relative, { returnInactive: !0 })?.id
        : r.findView(i.relative)?.id,
    s =
      e.lastMessageInAt === void 0 ? void 0 : a(e.lastMessageInAt, i.timeStamp),
    { openClocks: c, ...l } = e;
  return {
    ...l,
    endClocks: i,
    endViewId: o,
    inboundIdleDurationBeforeClose: s,
    trackingEndReason: n,
    handshakeSucceeded: c !== void 0,
    setupDuration: e.setupDuration ?? a(e.startClocks.timeStamp, i.timeStamp),
    closeCode: t.code,
    closeReason: t.reason,
    wasClean: t.wasClean,
  };
}
var yf, bf;
function xf() {
  return (xf = e(() => {
    (C(),
      x(),
      Ze(),
      P(),
      Gs(),
      wr(),
      (yf = `websocket-connecting`),
      (bf = `websocket-closed`));
  }))();
}
function Sf(e) {
  return Qc(e) && e < 0 ? void 0 : e;
}
function Cf() {
  return (Cf = e(() => {}))();
}
function wf(e, t, n, r, a, o) {
  let s = F(Tf)(e, t, n, r),
    c,
    l = !1,
    u = L(
      O(() => m({ hadActivity: !1 })),
      100,
    ),
    d =
      o === void 0
        ? void 0
        : L(
            O(() => m({ hadActivity: !0, end: i() })),
            o,
          ),
    f = s.subscribe(({ isBusy: e }) => {
      (R(u), R(c));
      let t = i();
      e ||
        (c = L(
          O(() => m({ hadActivity: !0, end: t })),
          100,
        ));
    }),
    p = () => {
      ((l = !0), R(u), R(c), R(d), f.unsubscribe());
    };
  function m(e) {
    l || (p(), a(e));
  }
  return { stop: p };
}
function Tf(e, t, n, r) {
  return new j((i) => {
    let a = [],
      o,
      s = 0;
    return (
      a.push(
        t.subscribe((e) => {
          e.every(Df) || c();
        }),
        n.subscribe(c),
        ju({ type: `resource` }).subscribe((e) => {
          e.some((e) => !Ef(r, e.name)) && c();
        }),
        e.subscribe(7, (e) => {
          Ef(r, e.url) || (o === void 0 && (o = e.requestIndex), (s += 1), c());
        }),
        e.subscribe(8, (e) => {
          Ef(r, e.url) || o === void 0 || e.requestIndex < o || (--s, c());
        }),
      ),
      () => {
        a.forEach((e) => e.unsubscribe());
      }
    );
    function c() {
      i.notify({ isBusy: s > 0 });
    }
  });
}
function Ef(e, t) {
  return qt(e.excludedActivityUrls, t);
}
function Df(e) {
  let t = e.type === `characterData` ? e.target.parentElement : e.target;
  return !!(
    t &&
    wu(t) &&
    t.matches(
      `[data-dd-excluded-activity-mutations], [data-dd-excluded-activity-mutations] *`,
    )
  );
}
function Of() {
  return (Of = e(() => {
    (zu(), x(), M(), z(), Jt(), A());
  }))();
}
function kf({ lifeCycle: e, isChildEvent: t, onChange: n = B }) {
  let r = {
      errorCount: 0,
      longTaskCount: 0,
      resourceCount: 0,
      actionCount: 0,
      frustrationCount: 0,
    },
    i = e.subscribe(14, (e) => {
      if (e.type !== `view` && e.type !== `vital` && t(e))
        switch (e.type) {
          case S.ERROR:
            ((r.errorCount += 1), n());
            break;
          case S.ACTION:
            ((r.actionCount += 1),
              e.action.frustration &&
                (r.frustrationCount += e.action.frustration.type.length),
              n());
            break;
          case S.LONG_TASK:
            ((r.longTaskCount += 1), n());
            break;
          case S.RESOURCE:
            e._dd?.discarded || ((r.resourceCount += 1), n());
        }
    });
  return {
    stop: () => {
      i.unsubscribe();
    },
    eventCounts: r,
  };
}
function Af() {
  return (Af = e(() => {
    (C(), V());
  }))();
}
function jf(e) {
  let t = Ka({ expireDelay: Mf }),
    n = new Map();
  function r(e) {
    (n.delete(e.key), e.eventCounts?.stop());
  }
  function i() {
    (n.forEach((e) => {
      r(e);
    }),
      t.reset());
  }
  let o = e.subscribe(11, i);
  function s(i, a, o, s) {
    let c = N(),
      l = t.add(c, a.relative),
      u = n.get(i);
    u && r(u);
    let d = {
      id: c,
      key: i,
      startClocks: a,
      data: o,
      historyEntry: l,
      eventCounts: s?.isChildEvent
        ? kf({ lifeCycle: e, isChildEvent: s.isChildEvent(c) })
        : void 0,
    };
    return (n.set(i, d), d);
  }
  function c(e, t, i) {
    let o = n.get(e);
    if (!o) return;
    let s = i ? Ae(o.data, i) : o.data;
    o.historyEntry.close(t.relative);
    let c = a(o.startClocks.timeStamp, t.timeStamp),
      l = o.eventCounts?.eventCounts;
    return (
      r(o),
      { ...s, id: o.id, startClocks: o.startClocks, duration: c, counts: l }
    );
  }
  function l(e) {
    let t = n.get(e);
    if (!t) return;
    let i = t.eventCounts?.eventCounts;
    return (
      r(t),
      t.historyEntry.remove(),
      { ...t.data, id: t.id, startClocks: t.startClocks, counts: i }
    );
  }
  function u(e) {
    return t.findAll(e);
  }
  function d(e) {
    return n.get(e)?.eventCounts?.eventCounts;
  }
  function f() {
    (o.unsubscribe(), i(), t.stop());
  }
  return { start: s, stop: c, discard: l, getCounts: d, findId: u, stopAll: f };
}
var Mf;
function Nf() {
  return (Nf = e(() => {
    (Af(), x(), Me(), Za(), P(), (Mf = 5 * y));
  }))();
}
function Pf(e, t) {
  let n = e.filter((e) => e instanceof Element && !zf.includes(e.tagName));
  if (n.length === 0) return ``;
  let r = t ? [t].concat(Vf) : Vf,
    i = ``;
  for (let e of n) {
    let t = Ff(e, r);
    if (((i += t), i.length >= Bf)) return Pt(i, Bf);
  }
  return i;
}
function Ff(e, t) {
  let n = Yu(e),
    r = qu(e),
    i = If(e),
    a = Rf(e, t),
    o = Lf(e);
  return `${n}${r || ``}${a}${i}${o};`;
}
function If(e) {
  return Array.from(e.classList)
    .filter((e) => !Ku(e))
    .sort()
    .map((e) => `.${CSS.escape(e)}`)
    .join(``);
}
function Lf(e) {
  let t = Array.from(e.parentNode.children);
  if (t.length <= 1) return ``;
  let n = t.filter((t) => t.tagName === e.tagName),
    r = t.indexOf(e),
    i = $u(e);
  return `:nth-child(${r + 1})${n.length > 1 ? `:nth-of-type(${i})` : ``}`;
}
function Rf(e, t) {
  let n = [],
    r = Array.from(e.attributes);
  for (let e of r) t.includes(e.name) && n.push(Zu(e.name, e.value));
  return n.sort().join(``);
}
var zf, Bf, Vf;
function Hf() {
  return (Hf = e(() => {
    (cd(),
      dr(),
      P(),
      (zf = [`HTML`, `BODY`]),
      (Bf = 2 * cr),
      (Vf = ad.concat([
        `role`,
        `type`,
        `disabled`,
        `readonly`,
        `tabindex`,
        `draggable`,
        `target`,
        `rel`,
        `download`,
        `method`,
        `action`,
        `enctype`,
        `autocomplete`,
      ])));
  }))();
}
function Uf(e, t) {
  let n = [],
    r = 0,
    i;
  a(e);
  function a(e) {
    (e.stopObservable.subscribe(o), n.push(e), R(i), (i = L(s, Kf)));
  }
  function o() {
    r === 1 && n.every((e) => e.isStopped()) && ((r = 2), t(n));
  }
  function s() {
    (R(i), r === 0 && ((r = 1), o()));
  }
  return {
    tryAppend: (e) =>
      r === 0
        ? n.length > 0 && !Wf(n[n.length - 1].event, e.event)
          ? (s(), !1)
          : (a(e), !0)
        : !1,
    stop: () => {
      s();
    },
  };
}
function Wf(e, t) {
  return (
    e.target === t.target && Gf(e, t) <= 100 && e.timeStamp - t.timeStamp <= Kf
  );
}
function Gf(e, t) {
  return Math.sqrt((e.clientX - t.clientX) ** 2 + (e.clientY - t.clientY) ** 2);
}
var Kf;
function qf() {
  return (qf = e(() => {
    (x(), z(), (Kf = v));
  }))();
}
function Jf(e, t, n = $.ALLOW) {
  let r = new Map(),
    { actionNameAttribute: i } = t,
    a = Yf(e, `data-dd-action-name`) || (i && Yf(e, i));
  return a
    ? { name: a, nameSource: `custom_attribute` }
    : n === $.MASK
      ? { name: Vu, nameSource: `mask_placeholder` }
      : Zf(e, ip, t, r) || Zf(e, ap, t, r) || { name: ``, nameSource: `blank` };
}
function Yf(e, t) {
  let n = Xf(e, `[${t}]`);
  if (n) return $f(Qf(n.getAttribute(t).trim()));
}
function Xf(e, t) {
  let n = e;
  for (; n; ) {
    if (n.matches(t)) return n;
    n = ku(n);
  }
  return null;
}
function Zf(e, t, n, r) {
  let i = e,
    a = 0;
  for (
    ;
    a <= op &&
    i &&
    i.nodeName !== `BODY` &&
    i.nodeName !== `HTML` &&
    i.nodeName !== `HEAD`;

  ) {
    for (let e of t) {
      let t = e(i, n, r);
      if (t) {
        let { name: e, nameSource: n } = t,
          r = e?.trim();
        if (r) return { name: $f(Qf(r)), nameSource: n };
      }
    }
    if (i.nodeName === `FORM`) break;
    ((i = ku(i)), (a += 1));
  }
}
function Qf(e) {
  return e.replace(/\s+/g, ` `);
}
function $f(e) {
  return e.length > 100 ? `${Pt(e, 100)} [...]` : e;
}
function ep(e, t) {
  let n = e.getRootNode();
  if (n instanceof ShadowRoot) {
    let e = n.getElementById(t);
    if (e) return e;
  }
  return e.ownerDocument ? e.ownerDocument.getElementById(t) : null;
}
function tp(e, t, n, r) {
  let { enablePrivacyForActionName: i, defaultPrivacyLevel: a } = n,
    o = e.getAttribute(t);
  if (o && i) {
    let i = gd(e, a, r);
    bd(e.tagName, t, o, i, n) && (o = Ed(o, Vu));
  } else o ||= ``;
  return { name: o, nameSource: `standard_attribute` };
}
function np(e, t, n) {
  return { name: rp(e, t, n) || ``, nameSource: `text_content` };
}
function rp(e, t, n) {
  if (e.isContentEditable) return;
  let {
      enablePrivacyForActionName: r,
      actionNameAttribute: i,
      defaultPrivacyLevel: a,
    } = t,
    o = document.createTreeWalker(
      e,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      c,
    ),
    s = ``;
  for (; o.nextNode(); ) {
    let e = o.currentNode;
    if (wu(e)) {
      (e.nodeName === `BR` ||
        e.nodeName === `P` ||
        [
          `block`,
          `flex`,
          `grid`,
          `list-item`,
          `table`,
          `table-caption`,
        ].includes(getComputedStyle(e).display)) &&
        (s += ` `);
      continue;
    }
    s += e.textContent || ``;
  }
  return s.replace(/\s+/g, ` `).trim();
  function c(e) {
    let t = gd(e, a, n);
    if (r && t && yd(e, t)) return NodeFilter.FILTER_REJECT;
    if (wu(e)) {
      if (e.hasAttribute(`data-dd-action-name`) || (i && e.hasAttribute(i)))
        return NodeFilter.FILTER_REJECT;
      let t = getComputedStyle(e);
      if (
        t.visibility !== `visible` ||
        t.display === `none` ||
        (t.contentVisibility && t.contentVisibility !== `visible`)
      )
        return NodeFilter.FILTER_REJECT;
    }
    return NodeFilter.FILTER_ACCEPT;
  }
}
var ip, ap, op;
function sp() {
  return (sp = e(() => {
    (Hu(),
      hd(),
      Dd(),
      P(),
      (ip = [
        (e, t, n) => {
          if (`labels` in e && e.labels && e.labels.length > 0)
            return np(e.labels[0], t, n);
        },
        (e) => {
          if (e.nodeName === `INPUT`) {
            let t = e,
              n = t.getAttribute(`type`);
            if (n === `button` || n === `submit` || n === `reset`)
              return { name: t.value, nameSource: `text_content` };
          }
        },
        (e, t, n) => {
          if (
            e.nodeName === `BUTTON` ||
            e.nodeName === `LABEL` ||
            e.getAttribute(`role`) === `button`
          )
            return np(e, t, n);
        },
        (e, t, n) => tp(e, `aria-label`, t, n),
        (e, t, n) => {
          let r = e.getAttribute(`aria-labelledby`);
          if (r)
            return {
              name: r
                .split(/\s+/)
                .map((t) => ep(e, t))
                .filter((e) => !!e)
                .map((e) => rp(e, t, n))
                .join(` `),
              nameSource: `text_content`,
            };
        },
        (e, t, n) => tp(e, `alt`, t, n),
        (e, t, n) => tp(e, `name`, t, n),
        (e, t, n) => tp(e, `title`, t, n),
        (e, t, n) => tp(e, `placeholder`, t, n),
        (e, t, n) => {
          if (`options` in e && e.options.length > 0)
            return np(e.options[0], t, n);
        },
      ]),
      (ap = [(e, t, n) => np(e, t, n)]),
      (op = 10));
  }))();
}
function cp({ onPointerDown: e, onPointerUp: t }) {
  let n,
    r = { selection: !1, input: !1, scroll: !1 },
    i,
    a = [
      H(
        window,
        U.POINTER_DOWN,
        (t) => {
          up(t) &&
            ((n = lp()),
            (r = { selection: !1, input: !1, scroll: !1 }),
            (i = e(t)));
        },
        { capture: !0 },
      ),
      H(
        window,
        U.SELECTION_CHANGE,
        () => {
          (!n || !lp()) && (r.selection = !0);
        },
        { capture: !0 },
      ),
      H(
        window,
        U.SCROLL,
        () => {
          r.scroll = !0;
        },
        { capture: !0, passive: !0 },
      ),
      H(
        window,
        U.POINTER_UP,
        (e) => {
          if (up(e) && i) {
            let n = r;
            (t(i, e, () => n), (i = void 0));
          }
        },
        { capture: !0 },
      ),
      H(
        window,
        U.INPUT,
        () => {
          r.input = !0;
        },
        { capture: !0 },
      ),
    ];
  return {
    stop: () => {
      a.forEach((e) => e.stop());
    },
  };
}
function lp() {
  let e = window.getSelection();
  return !e || e.isCollapsed;
}
function up(e) {
  return e.target instanceof Element && e.isPrimary !== !1;
}
function dp() {
  return (dp = e(() => {
    W();
  }))();
}
function fp(e, t) {
  if (pp(e))
    return (
      t.addFrustration(oe.RAGE_CLICK),
      e.some(mp) && t.addFrustration(oe.DEAD_CLICK),
      t.hasError && t.addFrustration(oe.ERROR_CLICK),
      { isRage: !0 }
    );
  let n = e.some((e) => e.getUserActivity().selection);
  return (
    e.forEach((e) => {
      (e.hasError && e.addFrustration(oe.ERROR_CLICK),
        mp(e) && !n && e.addFrustration(oe.DEAD_CLICK));
    }),
    { isRage: !1 }
  );
}
function pp(e) {
  if (
    e.some((e) => e.getUserActivity().selection || e.getUserActivity().scroll)
  )
    return !1;
  for (let t = 0; t < e.length - 2; t += 1)
    if (e[t + hp - 1].event.timeStamp - e[t].event.timeStamp <= 1e3) return !0;
  return !1;
}
function mp(e) {
  if (
    e.hasPageActivity ||
    e.getUserActivity().input ||
    e.getUserActivity().scroll
  )
    return !1;
  let t = e.event.target;
  return (
    t.tagName === `LABEL` &&
      t.hasAttribute(`for`) &&
      (t = document.getElementById(t.getAttribute(`for`))),
    !t?.matches(gp)
  );
}
var hp, gp;
function _p() {
  return (_p = e(() => {
    (C(),
      x(),
      (hp = 3),
      (gp = `input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]),textarea,select,[contenteditable],[contenteditable] *,canvas,a[href],a[href] *`));
  }))();
}
function vp(e) {
  let t = xp.get(e);
  return (xp.delete(e), t);
}
function yp(e, t) {
  (xp.set(e, t),
    xp.forEach((e, t) => {
      a(t, c()) > bp && xp.delete(t);
    }));
}
var bp, xp;
function Sp() {
  return (Sp = e(() => {
    (x(), (bp = 10 * v), (xp = new Map()));
  }))();
}
function Cp(e) {
  return (t) => t.action?.id?.includes(e) ?? !1;
}
function wp(e, t, n, r) {
  let i = jf(e),
    a = new j(),
    o;
  (e.subscribe(5, l), e.subscribe(12, l));
  let { stop: s } = cp({
    onPointerDown: (i) => Tp(r, e, t, i, n),
    onPointerUp: (
      { clickActionBase: o, hadActivityOnPointerDown: s },
      l,
      u,
    ) => {
      Ep(r, e, t, n, i, a, c, o, l, u, s);
    },
  });
  return {
    stop: () => {
      (l(), a.notify(), s(), i.stopAll());
    },
    findActionId: i.findId,
  };
  function c(e) {
    if (!o?.tryAppend(e)) {
      let t = e.clone();
      o = Uf(e, (e) => {
        (Ap(e, t), (o = void 0));
      });
    }
  }
  function l() {
    o && o.stop();
  }
}
function Tp(e, t, n, r, i) {
  let a;
  if (
    ((a = e.enablePrivacyForActionName
      ? gd(Op(r), e.defaultPrivacyLevel)
      : $.ALLOW),
    a === $.HIDDEN)
  )
    return;
  let o = Dp(r, a, e),
    s = !1;
  return (
    wf(
      t,
      n,
      i,
      e,
      (e) => {
        s = e.hadActivity;
      },
      100,
    ),
    { clickActionBase: o, hadActivityOnPointerDown: () => s }
  );
}
function Ep(e, t, n, r, a, o, s, c, l, u, d) {
  let f = kp(t, a, u, c, l);
  s(f);
  let p = c?.target?.selector;
  p && yp(l.timeStamp, p);
  let { stop: m } = wf(
      t,
      n,
      r,
      e,
      (e) => {
        e.hadActivity && e.end < f.startClocks.timeStamp
          ? f.discard()
          : e.hadActivity
            ? f.stop(e.end)
            : d()
              ? f.stop(f.startClocks.timeStamp)
              : f.stop();
      },
      bp,
    ),
    h = t.subscribe(5, ({ endClocks: e }) => {
      f.stop(e.timeStamp);
    }),
    g = t.subscribe(12, () => {
      f.stop(i());
    }),
    _ = o.subscribe(() => {
      f.stop();
    });
  f.stopObservable.subscribe(() => {
    (g.unsubscribe(), h.unsubscribe(), m(), _.unsubscribe());
  });
}
function Dp(e, t, n) {
  let r = Op(e),
    i = r.getBoundingClientRect(),
    a = Uu(r, n.actionNameAttribute),
    o = Pf(e.composedPath(), n.actionNameAttribute);
  a && yp(e.timeStamp, a);
  let { name: s, nameSource: c } = Jf(r, n, t);
  return {
    type: ae.CLICK,
    target: {
      width: Math.round(i.width),
      height: Math.round(i.height),
      selector: a,
      composedPathSelector: o || void 0,
    },
    position: {
      x: Math.round(e.clientX - i.left),
      y: Math.round(e.clientY - i.top),
    },
    name: s,
    nameSource: c,
  };
}
function Op(e) {
  if (e.composed && Tu(e.target) && typeof e.composedPath == `function`) {
    let t = e.composedPath();
    if (t.length > 0 && t[0] instanceof Element) return t[0];
  }
  return e.target;
}
function kp(e, t, n, r, i) {
  let a = N(),
    o = d(i.timeStamp),
    s = t.start(a, o, r, { isChildEvent: Cp });
  e.notify(16, s);
  let c = 0,
    l,
    u = [],
    p = new j();
  function m(e) {
    c === 0 && ((c = 1), (l = e ? t.stop(a, f(e)) : t.discard(a)), p.notify());
  }
  return {
    event: i,
    stop: m,
    stopObservable: p,
    get hasError() {
      let e = l?.counts ?? t.getCounts(a);
      return e ? e.errorCount > 0 : !1;
    },
    get hasPageActivity() {
      return l && `duration` in l;
    },
    getUserActivity: n,
    addFrustration: (e) => {
      u.push(e);
    },
    get startClocks() {
      return o;
    },
    isStopped: () => c === 1 || c === 2,
    clone: () => kp(e, t, n, r, i),
    validate: (t) => {
      if ((m(), c !== 1 || !l)) return;
      let n = {
        frustrationTypes: u,
        events: t ?? [i],
        event: i,
        ...l,
        counts: l.counts,
      };
      (e.notify(0, n), (c = 2));
    },
    discard: () => {
      (m(), (c = 2));
    },
  };
}
function Ap(e, t) {
  let { isRage: n } = fp(e, t);
  n
    ? (e.forEach((e) => e.discard()),
      t.stop(i()),
      t.validate(e.map((e) => e.event)))
    : (t.discard(), e.forEach((e) => e.validate()));
}
function jp() {
  return (jp = e(() => {
    (C(),
      Of(),
      cd(),
      hd(),
      Dd(),
      Nf(),
      Hf(),
      qf(),
      sp(),
      dp(),
      _p(),
      Sp(),
      x(),
      M(),
      P());
  }))();
}
function Mp(e, t) {
  let n = jf(e);
  function r(t, r = {}, i = l()) {
    let a = r.actionKey ?? t,
      o = n.start(a, i, { name: t, ...r }, { isChildEvent: Cp });
    e.notify(16, o);
  }
  function i(e, r = {}, i = l()) {
    let a = r.actionKey ?? e,
      o = n.stop(a, i, r);
    if (!o) return;
    let s = [];
    (o.counts && o.counts.errorCount > 0 && s.push(oe.ERROR_CLICK),
      t({ ...o, type: o.type || ae.CUSTOM, frustrationTypes: s }));
  }
  function a(e) {
    t({ id: N(), frustrationTypes: [], ...e });
  }
  return {
    addAction: a,
    startAction: r,
    stopAction: i,
    findActionId: n.findId,
    stop: n.stopAll,
  };
}
function Np() {
  return (Np = e(() => {
    (C(), Nf(), x(), P());
  }))();
}
function Pp(e, t, n, r, i) {
  let { unsubscribe: a } = e.subscribe(0, (t) => {
      e.notify(13, Fp(t));
    }),
    o = B,
    c;
  i.trackUserInteractions && (c = wp(e, n, r, i));
  let l = Mp(e, (t) => {
      e.notify(13, Fp(t));
    }),
    u = {
      findActionId: (e) => {
        let t = l.findActionId(e),
          n = c?.findActionId(e) ?? [];
        return t.concat(n);
      },
    };
  return (
    t.assemble.register(({ startTime: e, eventType: t }) => {
      if (t !== S.ERROR && t !== S.RESOURCE && t !== S.LONG_TASK) return K;
      let n = t === S.LONG_TASK ? s(e, 1) : e,
        r = u.findActionId(n);
      return r.length ? { type: t, action: { id: r } } : K;
    }),
    t.assembleTelemetry.register(({ startTime: e }) => ({
      action: { id: u.findActionId(e) },
    })),
    {
      addAction: l.addAction,
      startAction: l.startAction,
      stopAction: l.stopAction,
      actionContexts: u,
      stop: () => {
        (a(), o(), l.stop(), c?.stop());
      },
    }
  );
}
function Fp(e) {
  let t = Ip(e),
    n = Sf(o(e.duration));
  return {
    rawRumEvent: {
      type: S.ACTION,
      date: e.startClocks.timeStamp,
      action: {
        id: e.id,
        target: { name: e.name },
        type: e.type,
        ...(n !== void 0 && { loading_time: n }),
        ...(e.counts && {
          error: { count: e.counts.errorCount },
          long_task: { count: e.counts.longTaskCount },
          resource: { count: e.counts.resourceCount },
        }),
        frustration: { type: e.frustrationTypes },
      },
      ...(t
        ? {
            _dd: {
              action: {
                target: {
                  selector: e.target?.selector || void 0,
                  width: e.target?.width || void 0,
                  height: e.target?.height || void 0,
                  composed_path_selector: e.target?.composedPathSelector,
                },
                position: e.position,
                name_source: e.nameSource,
              },
            },
          }
        : { context: e.context }),
    },
    duration: e.duration,
    startClocks: e.startClocks,
    domainContext: t
      ? { events: e.events }
      : { handlingStack: e.handlingStack },
  };
}
function Ip(e) {
  return `events` in e;
}
function Lp() {
  return (Lp = e(() => {
    (C(), Cf(), jp(), Np(), x(), V(), q());
  }))();
}
function Rp(e) {
  let t = Pa([Va.cspViolation, Va.intervention]).subscribe((t) => e.notify(t));
  return {
    stop: () => {
      t.unsubscribe();
    },
  };
}
function zp() {
  return (zp = e(() => {
    Ha();
  }))();
}
function Bp(e, t) {
  let n = new j();
  return (
    t.subscribe(({ data: e, type: t }) => {
      t === Jc.RUNTIME_ERROR
        ? n.notify(e)
        : t === Jc.CONSOLE && e.api === Ie.error && n.notify(e.error);
    }),
    Rp(n),
    n.subscribe((t) => e.notify(15, { error: t })),
    Vp(e)
  );
}
function Vp(e) {
  return (
    e.subscribe(15, ({ error: t }) => {
      e.notify(13, Hp(t));
    }),
    {
      addError: ({
        error: t,
        handlingStack: n,
        componentStack: r,
        startClocks: i,
        context: a,
      }) => {
        let o = va({
          originalError: t,
          handlingStack: n,
          componentStack: r,
          startClocks: i,
          nonErrorPrefix: Ir.PROVIDED,
          source: Fr.CUSTOM,
          handling: Lr.HANDLED,
        });
        ((o.context = Ae(o.context, a)), e.notify(15, { error: o }));
      },
    }
  );
}
function Hp(e) {
  let t = {
      date: e.startClocks.timeStamp,
      error: {
        id: N(),
        message: e.message,
        source: e.source,
        stack: e.stack,
        handling_stack: e.handlingStack,
        component_stack: e.componentStack,
        type: e.type,
        handling: e.handling,
        causes: e.causes,
        source_type: `browser`,
        fingerprint: e.fingerprint,
        csp: e.csp,
      },
      _dd: { debug_ids: e.debugIds },
      type: S.ERROR,
      context: e.context,
    },
    n = { error: e.originalError, handlingStack: e.handlingStack };
  return { rawRumEvent: t, startClocks: e.startClocks, domainContext: n };
}
function Up() {
  return (Up = e(() => {
    (C(), zp(), ze(), Me(), Yc(), Rr(), M(), Sa(), P());
  }))();
}
function Wp(e) {
  return !(e.loadEventEnd > 0 && e.domComplete <= 0);
}
function Gp() {
  if (Pu(`navigation`)) {
    let e = performance.getEntriesByType(`navigation`)[0];
    if (e && Wp(e)) return e;
  }
  let e = Kp(),
    t = {
      entryType: `navigation`,
      initiatorType: `navigation`,
      name: window.location.href,
      startTime: 0,
      duration: e.loadEventEnd,
      decodedBodySize: 0,
      encodedBodySize: 0,
      transferSize: 0,
      workerStart: 0,
      toJSON: () => ({ ...t, toJSON: void 0 }),
      ...e,
    };
  return t;
}
function Kp() {
  let e = {},
    t = performance.timing;
  for (let n in t)
    if (Qc(t[n])) {
      let r = n,
        i = t[r];
      e[r] = i === 0 ? 0 : p(i);
    }
  return e;
}
function qp(e) {
  return e.responseStart >= 0 && e.responseStart <= c()
    ? e.responseStart
    : void 0;
}
function Jp() {
  if (Pu(`resource`)) return performance.getEntriesByType(`resource`);
}
function Yp(e, t) {
  let n = Jp();
  if (n) return vi(n, (n) => n.name === e && n.startTime <= t);
}
function Xp() {
  return (Xp = e(() => {
    (zu(), x());
  }))();
}
function Zp(e) {
  let t = Qp(e) || $p(e);
  if (!(!t || t.traceTime <= _() - rm)) return t.traceId;
}
function Qp(e) {
  let t = e.querySelector(`meta[name=dd-trace-id]`),
    n = e.querySelector(`meta[name=dd-trace-time]`);
  return em(t?.content, n?.content);
}
function $p(e) {
  let t = tm(e);
  if (t) return em(jt(t, `trace-id`), jt(t, `trace-time`));
}
function em(e, t) {
  let n = t && Number(t);
  if (e && n) return { traceId: e, traceTime: n };
}
function tm(e) {
  for (let t = 0; t < e.childNodes.length; t += 1) {
    let n = nm(e.childNodes[t]);
    if (n) return n;
  }
  if (e.body)
    for (let t = e.body.childNodes.length - 1; t >= 0; --t) {
      let n = e.body.childNodes[t],
        r = nm(n);
      if (r) return r;
      if (!Su(n)) break;
    }
}
function nm(e) {
  if (e && Cu(e)) {
    let t = /^\s*DATADOG;(.*?)\s*$/.exec(e.data);
    if (t) return t[1];
  }
}
var rm;
function im() {
  return (im = e(() => {
    (x(), P(), (rm = 2 * y));
  }))();
}
function am(e) {
  let t = new Set(),
    n = e.subscribe(8, (e) => {
      (t.add(e), t.size > 1e3 && t.delete(t.values().next().value));
    });
  return {
    getMatchingRequest(e) {
      let n = 1 / 0,
        r;
      for (let i of t) {
        let t = e.startTime - i.startClocks.relative;
        0 <= t && t < n && i.url === e.name && ((n = Math.abs(t)), (r = i));
      }
      return (r && t.delete(r), r);
    },
    stop() {
      n.unsubscribe();
    },
  };
}
function om() {
  return (om = e(() => {}))();
}
function sm(e, t) {
  function n(e, n = {}, r = l()) {
    let i = n.resourceKey ?? e;
    t.start(i, r, { url: e, ...n });
  }
  function r(n, r = {}, i = l()) {
    let s = r.resourceKey ?? n,
      c = t.stop(s, i, { context: r.context, type: r.type });
    if (!c) return;
    let u = a(c.startClocks.relative, i.relative),
      d = {
        date: c.startClocks.timeStamp,
        type: S.RESOURCE,
        resource: {
          id: c.id,
          type: c.type || Q.OTHER,
          url: _u(c.url),
          duration: o(u),
          method: c.method,
          status_code: r.statusCode,
          size: r.size,
        },
        _dd: {},
        context: c.context,
      };
    e.notify(13, {
      rawRumEvent: d,
      startClocks: c.startClocks,
      duration: u,
      domainContext: { isManual: !0 },
    });
  }
  return { startResource: n, stopResource: r };
}
function cm() {
  return (cm = e(() => {
    (C(), xu(), x(), Gc());
  }))();
}
function lm(e, t) {
  let n = F(Ys)(),
    r = am(e);
  e.subscribe(9, (n) => {
    let r = um(n, t);
    r && e.notify(13, r);
  });
  let i = ju({ type: `resource`, buffered: !0 }).subscribe((n) => {
      for (let i of n)
        ou(i)
          ? L(() => {
              let n = dm(i, r.getMatchingRequest(i), t);
              n && e.notify(13, n);
            }, 50)
          : o(() => dm(i, void 0, t));
    }),
    { stop: a } = vs(`interactive`, () => {
      o(() => dm(Gp(), void 0, t));
    });
  function o(t) {
    n.push(() => {
      let n = t();
      n && e.notify(13, n);
    });
  }
  let s = jf(e),
    c = sm(e, s);
  return {
    startResource: c.startResource,
    stopResource: c.stopResource,
    stop: () => {
      (a(), n.stop(), i.unsubscribe(), s.stopAll());
    },
  };
}
function um(e, t) {
  let n = a(e.startClocks.timeStamp, e.endClocks.timeStamp),
    r = {
      date: e.startClocks.timeStamp,
      type: S.RESOURCE,
      resource: {
        id: N(),
        type: Q.WEBSOCKET,
        url: e.url,
        duration: o(n),
        websocket: {
          connection_id: e.connectionId,
          handshake_succeeded: e.handshakeSucceeded,
          start_time: e.startClocks.timeStamp,
          end_time: e.endClocks.timeStamp,
          start_view_id: e.startViewId,
          end_view_id: e.endViewId,
          tracking_end_reason: e.trackingEndReason,
          close_code: e.closeCode,
          close_reason: e.closeReason,
          was_clean: e.wasClean,
          messages_in: e.messagesIn,
          messages_out: e.messagesOut,
          time_to_first_message_in: o(e.firstMessageInOffset),
          time_to_first_message_out: o(e.firstMessageOutOffset),
          last_message_in_at: e.lastMessageInAt,
          longest_inbound_silence: o(e.longestInboundSilence),
          inbound_idle_duration_before_close: o(
            e.inboundIdleDurationBeforeClose,
          ),
          buffered_amount_max: e.bufferedAmountMax,
          protocol: e.protocol,
          setup_duration: o(e.setupDuration),
        },
      },
      _dd: { discarded: !t.trackResources },
    };
  return {
    startClocks: e.startClocks,
    duration: n,
    rawRumEvent: r,
    domainContext: { isWebSocket: !0, isManual: !1, webSocket: e.webSocket },
  };
}
function dm(e, t, n) {
  let r = t ? hm(t, n) : gm(e, n);
  if (!n.trackResources && !r) return;
  let i = d(e.startTime),
    a = su(e),
    s = vm(t, n);
  return {
    startClocks: i,
    duration: a,
    rawRumEvent: Ae(
      {
        date: i.timeStamp,
        resource: {
          id: N(),
          duration: o(a),
          type: iu(e),
          method: t?.method,
          status_code: t ? t.status : _m(e.responseStatus),
          url: t ? _u(t.url) : e.name,
          protocol: pu(e),
          delivery_type: mu(e),
          graphql: t && fm(t, n),
          render_blocking_status: e.renderBlockingStatus,
          ...hu(e),
          ...cu(e),
        },
        type: S.RESOURCE,
        _dd: { discarded: !n.trackResources },
      },
      r,
      pm(e),
      s,
    ),
    domainContext: mm(e, t),
  };
}
function fm(e, t) {
  let n = $d(e.url, t);
  if (n) return Zd(e, n);
}
function pm(e) {
  let t = e.contentType;
  if (t) return { resource: { response: { headers: { "content-type": t } } } };
}
function mm(e, t) {
  return {
    performanceEntry: e,
    isManual: !1,
    isAborted: t ? t.isAborted : !1,
    isWebSocket: !1,
    handlingStack: t?.handlingStack,
    requestInit: t?.init,
    requestInput: t?.input,
    response: t?.response,
    error: t?.error,
    xhr: t?.xhr,
  };
}
function hm(e, t) {
  if (e.traceSampled && e.traceId && e.spanId)
    return {
      _dd: {
        span_id: e.spanId.toString(),
        trace_id: e.traceId.toString(),
        rule_psr: t.rulePsr,
      },
    };
}
function gm(e, t) {
  if (e.initiatorType !== `navigation`) return;
  let n = F(Zp)(document);
  if (n)
    return {
      _dd: { trace_id: n, span_id: Ud().toString(), rule_psr: t.rulePsr },
    };
}
function _m(e) {
  return e === 0 ? void 0 : e;
}
function vm(e, t) {
  let n = t.trackResourceHeaders;
  if (n.length === 0 || !e) return;
  let r = n.filter((t) => t.url === void 0 || qt([t.url], e.url, !0));
  if (r.length === 0) return;
  let i = r.filter(
      (e) =>
        e.location === void 0 ||
        e.location === `any` ||
        e.location === `response`,
    ),
    a = r.filter(
      (e) =>
        e.location === void 0 ||
        e.location === `any` ||
        e.location === `request`,
    ),
    o = i.length > 0 ? ym(e, i) : void 0,
    s = a.length > 0 ? bm(e, a) : void 0;
  if (o || s)
    return {
      resource: {
        request: s ? { headers: s } : void 0,
        response: o ? { headers: o } : void 0,
      },
    };
}
function ym(e, t) {
  if (e.type === Wc.FETCH && e.response) return xm(e.response.headers, t);
  if (e.type === Wc.XHR && e.xhr) {
    let n = e.xhr.getAllResponseHeaders();
    if (n)
      try {
        return xm(new Headers(Sm(n)), t);
      } catch {}
  }
}
function bm(e, t) {
  if (e.type !== Wc.FETCH) return;
  let n;
  return (
    e.init?.headers
      ? (n = new Headers(e.init.headers))
      : e.input instanceof Request && (n = e.input.headers),
    n ? xm(n, t) : void 0
  );
}
function xm(e, t) {
  let n = {},
    r = 0,
    i = !1;
  return (
    e.forEach((e, a) => {
      if (r >= wm) {
        i ||=
          (E.warn(
            `Maximum number of headers (${wm}) has been reached. Further headers are dropped.`,
          ),
          !0);
        return;
      }
      let o = a.toLowerCase();
      if (Cm.test(o)) return;
      let s = t.find((e) => qt([e.name ?? Em], o));
      if (!s) return;
      let { extractor: c } = s,
        l = c ? ce(e, c) : e;
      l !== void 0 &&
        (l.length > Tm &&
          E.warn(
            `Header "${o}" value was truncated from ${l.length} to ${Tm} characters.`,
          ),
        (n[o] = Pt(l, Tm)),
        r++);
    }),
    r > 0 ? n : void 0
  );
}
function Sm(e) {
  let t = [],
    n = e.trim().split(/\r\n/);
  for (let e of n) {
    let n = e.indexOf(`:`);
    n > 0 && t.push([e.substring(0, n).trim(), e.substring(n + 1).trim()]);
  }
  return t;
}
var Cm, wm, Tm, Em;
function Dm() {
  return (Dm = e(() => {
    (C(),
      Gl(),
      Kl(),
      xu(),
      sf(),
      zu(),
      Nf(),
      Xp(),
      im(),
      om(),
      cm(),
      x(),
      Me(),
      Gc(),
      Zs(),
      D(),
      P(),
      Jt(),
      bs(),
      z(),
      (Cm =
        /(token|cookie|secret|authorization|(api|secret|access|app).?key|(client|connecting|real).?ip|forwarded)/),
      (wm = 100),
      (Tm = 128),
      (Em = (e) => Hl.includes(e)));
  }))();
}
function Om(e, t, n) {
  let { stop: r, eventCounts: i } = kf({
    lifeCycle: e,
    isChildEvent: (e) => e.view.id === t,
    onChange: n,
  });
  return { stop: r, eventCounts: i };
}
function km() {
  return (km = e(() => {
    Af();
  }))();
}
function Am(e, t) {
  return {
    stop: ju({ type: `paint`, buffered: !0 }).subscribe((n) => {
      let r = n.find(
        (t) =>
          t.name === `first-contentful-paint` &&
          t.startTime < e.timeStamp &&
          t.startTime < Mm,
      );
      r && t(r.startTime);
    }).unsubscribe,
  };
}
function jm(e, t) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      t(a(e, c()));
    });
  });
}
var Mm;
function Nm() {
  return (Nm = e(() => {
    (zu(), x(), (Mm = 10 * y));
  }))();
}
function Pm(e) {
  return Lm(() => {
    let t = F(Gp)();
    Im(t) || e(Fm(t));
  });
}
function Fm(e) {
  return {
    domComplete: e.domComplete,
    domContentLoaded: e.domContentLoadedEventEnd,
    domInteractive: e.domInteractive,
    loadEvent: e.loadEventEnd,
    firstByte: qp(e),
  };
}
function Im(e) {
  return e.loadEventEnd <= 0;
}
function Lm(e) {
  let t,
    { stop: n } = vs(`complete`, () => {
      t = L(() => e());
    });
  return {
    stop: () => {
      (n(), R(t));
    },
  };
}
function Rm() {
  return (Rm = e(() => {
    (Xp(), z(), bs());
  }))();
}
function zm(e, t, n, r) {
  let i = 1 / 0,
    { stop: a } = nr(
      n,
      [U.POINTER_DOWN, U.KEY_DOWN],
      (e) => {
        i = e.timeStamp;
      },
      { capture: !0, once: !0 },
    ),
    o = 0,
    s = ju({ type: `largest-contentful-paint`, buffered: !0 }).subscribe(
      (n) => {
        let a = vi(
          n,
          (e) =>
            e.entryType === `largest-contentful-paint` &&
            e.startTime < i &&
            e.startTime < t.timeStamp &&
            e.startTime < Hm &&
            e.size > o,
        );
        if (a) {
          let t;
          a.element && (t = Uu(a.element, e.actionNameAttribute));
          let n = Bm(a),
            i = a.startTime,
            s = Vm(n, i);
          (r({ value: i, targetSelector: t, resourceUrl: n, subParts: s }),
            (o = a.size));
        }
      },
    );
  return {
    stop: () => {
      (a(), s.unsubscribe());
    },
  };
}
function Bm(e) {
  return e.url === `` ? void 0 : e.url;
}
function Vm(e, t) {
  let n = qp(Gp());
  if (n === void 0) return;
  let r = e ? Yp(e, t) : void 0,
    i = r ? Math.max(n, r.requestStart || r.startTime) : n,
    a = Math.min(t, Math.max(i, r?.responseEnd || 0));
  return { loadDelay: i - n, loadTime: a - i, renderDelay: t - a };
}
var Hm;
function Um() {
  return (Um = e(() => {
    (zu(), cd(), Xp(), x(), W(), (Hm = 10 * y));
  }))();
}
function Wm(e, t = window) {
  if (document.visibilityState === `hidden`) return { timeStamp: 0, stop: B };
  if (Pu(`visibility-state`)) {
    let t = performance
      .getEntriesByType(`visibility-state`)
      .filter((e) => e.name === `hidden`)
      .find((t) => t.startTime >= e.relative);
    if (t) return { timeStamp: t.startTime, stop: B };
  }
  let n = 1 / 0,
    { stop: r } = nr(
      t,
      [U.PAGE_HIDE, U.VISIBILITY_CHANGE],
      (e) => {
        (e.type === U.PAGE_HIDE || document.visibilityState === `hidden`) &&
          ((n = e.timeStamp), r());
      },
      { capture: !0 },
    );
  return {
    get timeStamp() {
      return n;
    },
    stop: r,
  };
}
function Gm() {
  return (Gm = e(() => {
    (zu(), W(), V());
  }))();
}
function Km(e, t, n, r) {
  let i = {},
    { stop: a } = Pm((e) => {
      (n(e.loadEvent), (i.navigationTimings = e), r());
    }),
    o = Wm(t),
    { stop: s } = Am(o, (e) => {
      ((i.firstContentfulPaint = e), r());
    }),
    { stop: c } = zm(e, o, window, (e) => {
      ((i.largestContentfulPaint = e), r());
    });
  function l() {
    (a(), s(), c(), o.stop());
  }
  return { stop: l, initialViewMetrics: i };
}
function qm() {
  return (qm = e(() => {
    (Nm(), Rm(), Um(), Gm());
  }))();
}
var Jm, Ym, Xm;
function Zm() {
  return (Zm = e(() => {
    ((Jm = (e, t) => e * t),
      (Ym = (e, t) => {
        let n = Math.max(e.left, t.left),
          r = Math.max(e.top, t.top),
          i = Math.min(e.right, t.right),
          a = Math.min(e.bottom, t.bottom);
        return n >= i || r >= a ? 0 : Jm(i - n, a - r);
      }),
      (Xm = (e) => {
        let t = Jm(e.previousRect.width, e.previousRect.height),
          n = Jm(e.currentRect.width, e.currentRect.height),
          r = Ym(e.previousRect, e.currentRect);
        return t + n - r;
      }));
  }))();
}
function Qm(e, t, n) {
  if (!nh()) return { stop: B };
  let r = 0,
    i;
  n({ value: 0 });
  let o = th(),
    s = ju({ type: `layout-shift`, buffered: !0 }).subscribe((s) => {
      for (let c of s) {
        if (c.hadRecentInput || c.startTime < t) continue;
        let { cumulatedValue: s, isMaxValue: l } = o.update(c);
        if (l) {
          let e = $m(c.sources);
          i = {
            target: e?.node ? new WeakRef(e.node) : void 0,
            time: a(t, c.startTime),
            previousRect: e?.previousRect,
            currentRect: e?.currentRect,
            devicePixelRatio: window.devicePixelRatio,
          };
        }
        if (s > r) {
          r = s;
          let t = i?.target?.deref();
          n({
            value: Zc(r, 4),
            targetSelector: t && Uu(t, e.actionNameAttribute),
            time: i?.time,
            previousRect: i?.previousRect ? eh(i.previousRect) : void 0,
            currentRect: i?.currentRect ? eh(i.currentRect) : void 0,
            devicePixelRatio: i?.devicePixelRatio,
          });
        }
      }
    });
  return {
    stop: () => {
      s.unsubscribe();
    },
  };
}
function $m(e) {
  let t;
  for (let n of e)
    if (n.node && wu(n.node)) {
      let e = Xm(n);
      (!t || Xm(t) < e) && (t = n);
    }
  return t;
}
function eh({ x: e, y: t, width: n, height: r }) {
  return { x: e, y: t, width: n, height: r };
}
function th() {
  let e = 0,
    t,
    n,
    r = 0;
  return {
    update: (i) => {
      let a = t === void 0 || i.startTime - n >= ih || i.startTime - t >= rh,
        o;
      return (
        a
          ? ((t = n = i.startTime), (r = e = i.value), (o = !0))
          : ((e += i.value),
            (n = i.startTime),
            (o = i.value > r),
            o && (r = i.value)),
        { cumulatedValue: e, isMaxValue: o }
      );
    },
  };
}
function nh() {
  return Pu(`layout-shift`) && `WeakRef` in window;
}
var rh, ih;
function ah() {
  return (ah = e(() => {
    (zu(), cd(), Zm(), x(), V(), (rh = 5 * v), (ih = v));
  }))();
}
function oh() {
  `interactionCount` in performance ||
    sh ||
    ((sh = new window.PerformanceObserver(
      O((e) => {
        e.getEntries().forEach((e) => {
          let t = e;
          t.interactionId &&
            ((lh = Math.min(lh, t.interactionId)),
            (uh = Math.max(uh, t.interactionId)),
            (ch = (uh - lh) / 7 + 1));
        });
      }),
    )),
    sh.observe({ type: `event`, buffered: !0, durationThreshold: 0 }));
}
var sh, ch, lh, uh, dh;
function fh() {
  return (fh = e(() => {
    (A(),
      (ch = 0),
      (lh = 1 / 0),
      (uh = 0),
      (dh = () => (sh ? ch : window.performance.interactionCount || 0)));
  }))();
}
function ph(e, t, n) {
  if (!_h())
    return { getInteractionToNextPaint: () => void 0, setViewEnd: B, stop: B };
  let r = 1 / 0,
    i,
    { getViewInteractionCount: o, stopViewInteractionCount: s } = hh(n),
    c = mh(o),
    l = gh(c),
    u = ju({ type: `first-input`, buffered: !0 }).subscribe(f),
    d = ju({ type: `event`, durationThreshold: 40, buffered: !0 }).subscribe(f);
  function f(e) {
    for (let n of e)
      n.interactionId &&
        n.startTime >= t &&
        n.startTime <= r &&
        (c.process(n), l.process(n));
    l.pruneUntracked();
    let n = c.estimateP98Interaction();
    n && p(n);
  }
  function p(n) {
    let r = a(t, n.startTime);
    if (n.duration !== i?.duration || r !== i.startTime) {
      let t = vp(n.startTime);
      (!t &&
        n.target &&
        wu(n.target) &&
        (t = Uu(n.target, e.actionNameAttribute)),
        (i = { duration: n.duration, startTime: r, targetSelector: t }));
    }
    i.subParts = l.computeSubParts(n, vh(i.duration));
  }
  return {
    getInteractionToNextPaint: () => {
      if (i)
        return {
          value: vh(i.duration),
          targetSelector: i.targetSelector,
          time: i.startTime,
          subParts: i.subParts,
        };
      if (o()) return { value: 0 };
    },
    setViewEnd: (e) => {
      ((r = e), s());
    },
    stop: () => {
      (d.unsubscribe(), u.unsubscribe(), l.stop());
    },
  };
}
function mh(e) {
  let t = [];
  function n() {
    t.sort((e, t) => t.duration - e.duration).splice(yh);
  }
  return {
    process(e) {
      let r = t.findIndex((t) => e.interactionId === t.interactionId),
        i = t[t.length - 1];
      r === -1
        ? (t.length < yh || e.duration > i.duration) && (t.push(e), n())
        : e.duration > t[r].duration && ((t[r] = e), n());
    },
    estimateP98Interaction() {
      let n = Math.min(t.length - 1, Math.floor(e() / 50));
      return t[n];
    },
    isTracked(e) {
      return t.some((t) => t.interactionId === e);
    },
  };
}
function hh(e) {
  oh();
  let t = e === ie.INITIAL_LOAD ? 0 : dh(),
    n = { stopped: !1 };
  function r() {
    return dh() - t;
  }
  return {
    getViewInteractionCount: () => (n.stopped ? n.interactionCount : r()),
    stopViewInteractionCount: () => {
      n = { stopped: !0, interactionCount: r() };
    },
  };
}
function gh(e) {
  let t = new Map();
  function n(e, t) {
    ((e.startTime = Math.min(t.startTime, e.startTime)),
      (e.processingStart = Math.min(t.processingStart, e.processingStart)),
      (e.processingEnd = Math.max(t.processingEnd, e.processingEnd)));
  }
  return {
    process(e) {
      if (e.interactionId === void 0 || !e.processingStart || !e.processingEnd)
        return;
      let r = e.startTime + e.duration,
        i = t.get(e.interactionId);
      if (i) {
        n(i, e);
        return;
      }
      for (let [, i] of t.entries())
        if (Math.abs(r - i.referenceRenderTime) <= xh) {
          (n(i, e), t.set(e.interactionId, i));
          return;
        }
      t.set(e.interactionId, {
        startTime: e.startTime,
        processingStart: e.processingStart,
        processingEnd: e.processingEnd,
        referenceRenderTime: r,
      });
    },
    pruneUntracked() {
      for (let [n] of t) e.isTracked(n) || t.delete(n);
    },
    computeSubParts(e, n) {
      if (!e.processingStart || !e.processingEnd || e.interactionId === void 0)
        return;
      let r = t.get(e.interactionId);
      if (!r) return;
      let i = Math.max(r.startTime + n, r.processingStart),
        o = Math.min(r.processingEnd, i);
      return {
        inputDelay: a(r.startTime, r.processingStart),
        processingDuration: a(r.processingStart, o),
        presentationDelay: a(o, i),
      };
    },
    stop() {
      t.clear();
    },
  };
}
function _h() {
  return (
    Pu(`event`) &&
    window.PerformanceEventTiming &&
    `interactionId` in PerformanceEventTiming.prototype
  );
}
function vh(e) {
  return Math.min(e, bh);
}
var yh, bh, xh;
function Sh() {
  return (Sh = e(() => {
    (C(), zu(), cd(), Sp(), fh(), x(), V(), (yh = 10), (bh = 1 * y), (xh = 8));
  }))();
}
function Ch(e, t, n, r, i, o, s) {
  let c = i === ie.INITIAL_LOAD,
    l = !0,
    u = [],
    d = Wm(o);
  function f() {
    if (!l && !c && u.length > 0) {
      let e = Math.max(...u);
      e < d.timeStamp - o.relative && s(e);
    }
  }
  let { stop: p } = wf(e, t, n, r, (e) => {
    l && ((l = !1), e.hadActivity && u.push(a(o.timeStamp, e.end)), f());
  });
  return {
    stop: () => {
      (p(), d.stop());
    },
    setLoadEvent: (e) => {
      c && ((c = !1), u.push(e), f());
    },
  };
}
function wh() {
  return (wh = e(() => {
    (C(), Of(), Gm(), x());
  }))();
}
function Th(e, t, n = Dh()) {
  let r = 0,
    i = 0,
    o = 0,
    s = n.subscribe(({ scrollDepth: n, scrollTop: s, scrollHeight: l }) => {
      let u = !1;
      if ((n > r && ((r = n), (u = !0)), l > i)) {
        i = l;
        let t = c();
        ((o = a(e.relative, t)), (u = !0));
      }
      u &&
        t({
          maxDepth: Math.min(r, i),
          maxDepthScrollTop: s,
          maxScrollHeight: i,
          maxScrollHeightTime: o,
        });
    });
  return { stop: () => s.unsubscribe() };
}
function Eh() {
  let e = kd(),
    { height: t } = Nd();
  return {
    scrollHeight: Math.round(
      (document.scrollingElement || document.documentElement).scrollHeight,
    ),
    scrollDepth: Math.round(t + e),
    scrollTop: e,
  };
}
function Dh(e = Oh) {
  return new j((t) => {
    function n() {
      t.notify(Eh());
    }
    let r = Sn(n, e, { leading: !1, trailing: !0 }),
      i = document.scrollingElement || document.documentElement,
      a = new ResizeObserver(O(r.throttled));
    i && a.observe(i);
    let o = H(window, U.SCROLL, r.throttled, { passive: !0 });
    return () => {
      (r.cancel(), a.disconnect(), o.stop());
    };
  });
}
var Oh;
function kh() {
  return (kh = e(() => {
    (Fd(), x(), W(), M(), A(), V(), (Oh = v));
  }))();
}
function Ah(e, t, n, r, o, s, c) {
  let l = {},
    u = !1,
    d = !1,
    { stop: f, setLoadEvent: p } = Ch(e, t, n, r, s, c, (e) => {
      u || ((l.loadingTime = e), o());
    }),
    { stop: m } = Th(c, (e) => {
      l.scroll = e;
    }),
    { stop: h } = Qm(r, c.relative, (e) => {
      ((l.cumulativeLayoutShift = e), o());
    }),
    {
      stop: g,
      getInteractionToNextPaint: _,
      setViewEnd: ee,
    } = ph(r, c.relative, s);
  return {
    stop: () => {
      (f(), h(), m());
    },
    stopINPTracking: g,
    setLoadEvent: p,
    setViewEnd: (e) => {
      ((d = !0), ee(e));
    },
    getCommonViewMetrics: () => ((l.interactionToNextPaint = _()), l),
    setLoadingTime: (e) => {
      if (d) return;
      let t = a(c.timeStamp, e ?? i());
      (u || f(), (u = !0), (l.loadingTime = t), o());
    },
  };
}
function jh() {
  return (jh = e(() => {
    (ah(), Sh(), wh(), kh(), x());
  }))();
}
function Mh(e) {
  let { stop: t } = H(
    window,
    U.PAGE_SHOW,
    (t) => {
      t.persisted && e(t);
    },
    { capture: !0 },
  );
  return t;
}
function Nh() {
  return (Nh = e(() => {
    W();
  }))();
}
function Ph(e, t, n) {
  jm(e.relative, (e) => {
    ((t.firstContentfulPaint = e),
      (t.largestContentfulPaint = { value: e }),
      n());
  });
}
function Fh() {
  return (Fh = e(() => {
    Nm();
  }))();
}
function Ih(e, t, n, r, a, o, s) {
  let c = new Set(),
    l = m(ie.INITIAL_LOAD, u(), s),
    f;
  h();
  let p;
  o &&
    ((p = g(a)),
    (f = Mh((e) => {
      l.end();
      let t = d(e.timeStamp);
      l = m(ie.BF_CACHE, t, void 0);
    })));
  function m(i, a, o) {
    let s = Lh(e, t, n, r, i, a, o);
    return (
      c.add(s),
      s.stopObservable.subscribe(() => {
        c.delete(s);
      }),
      s
    );
  }
  function h() {
    (e.subscribe(11, () => {
      l = m(ie.SESSION_RENEWAL, void 0, {
        name: l.name,
        service: l.service,
        version: l.version,
        context: l.contextManager.getContext(),
      });
    }),
      e.subscribe(10, ({ endClocks: e }) => {
        l.end({ sessionIsActive: !1, endClocks: e });
      }));
  }
  function g(e) {
    return e.subscribe(({ oldLocation: e, newLocation: t }) => {
      zh(e, t) && (l.end(), (l = m(ie.ROUTE_CHANGE)));
    });
  }
  return {
    addTiming: (e, t = i()) => {
      l.addTiming(e, t);
    },
    setLoadingTime: (e) => l.setLoadingTime(e),
    startView: (e, t) => {
      (l.end({ endClocks: t }), (l = m(ie.ROUTE_CHANGE, t, e)));
    },
    setViewContext: (e) => {
      l.contextManager.setContext(e);
    },
    setViewContextProperty: (e, t) => {
      l.contextManager.setContextProperty(e, t);
    },
    setViewName: (e) => {
      l.setViewName(e);
    },
    getViewContext: () => l.contextManager.getContext(),
    stop: () => {
      (p && p.unsubscribe(), f && f(), l.end(), c.forEach((e) => e.stop()));
    },
  };
}
function Lh(e, t, n, r, o, s = l(), c) {
  let u = N(),
    d = new j(),
    f = {},
    p = 0,
    m,
    g = on(F(window.location)),
    _ = cc(),
    ee = !0,
    v = c?.name,
    y = c?.service || r.service,
    te = c?.version || r.version,
    b = c?.context,
    ne = c?.handlingStack;
  b && _.setContext(b);
  let x = {
    id: u,
    name: v,
    startClocks: s,
    service: y,
    version: te,
    context: b,
    url: c?.url,
  };
  (e.notify(1, x), e.notify(2, x));
  let { throttled: S, cancel: re } = Sn(ve, Hh, { leading: !1 }),
    {
      setLoadEvent: ae,
      setViewEnd: oe,
      stop: se,
      stopINPTracking: C,
      getCommonViewMetrics: ce,
      setLoadingTime: le,
    } = Ah(e, t, n, r, _e, o, s),
    { stop: ue, initialViewMetrics: de } =
      o === ie.INITIAL_LOAD
        ? Km(r, s, ae, _e)
        : { stop: B, initialViewMetrics: {} };
  o === ie.BF_CACHE && Ph(s, de, _e);
  let { stop: fe, eventCounts: pe } = Om(e, u, _e),
    me = bn(ve, Uh),
    he = e.subscribe(12, (e) => {
      e === wi.UNLOADING && ve();
    });
  (ve(), _.changeObservable.subscribe(_e));
  function ge() {
    e.notify(3, {
      id: u,
      name: v,
      context: _.getContext(),
      startClocks: s,
      sessionIsActive: ee,
    });
  }
  function _e() {
    (ge(), S());
  }
  function ve() {
    (re(), ge(), (p += 1));
    let t = m === void 0 ? i() : m.timeStamp;
    e.notify(4, {
      customTimings: f,
      documentVersion: p,
      id: u,
      name: v,
      service: y,
      version: te,
      context: _.getContext(),
      loadingType: o,
      location: g,
      handlingStack: ne,
      startClocks: s,
      commonViewMetrics: ce(),
      initialViewMetrics: de,
      duration: a(s.timeStamp, t),
      isActive: m === void 0,
      sessionIsActive: ee,
      eventCounts: pe,
    });
  }
  return {
    get name() {
      return v;
    },
    service: y,
    version: te,
    contextManager: _,
    stopObservable: d,
    end(t = {}) {
      m ||
        ((m = t.endClocks ?? l()),
        (ee = t.sessionIsActive ?? !0),
        e.notify(5, { endClocks: m }),
        e.notify(6, { endClocks: m }),
        xn(me),
        oe(m.relative),
        se(),
        he.unsubscribe(),
        ve(),
        L(() => {
          this.stop();
        }, Wh));
    },
    stop() {
      (ue(), fe(), C(), d.notify());
    },
    addTiming(e, t) {
      if (m) return;
      let n = h(t) ? t : a(s.timeStamp, t);
      ((f[Rh(e)] = n), _e());
    },
    setLoadingTime: le,
    setViewName(e) {
      ((v = e), ve());
    },
  };
}
function Rh(e) {
  let t = e.replace(/[^a-zA-Z0-9-_.@$]/g, `_`);
  return (
    t !== e && E.warn(`Invalid timing name: ${e}, sanitized to: ${t}`),
    t
  );
}
function zh(e, t) {
  return (
    e.pathname !== t.pathname || (!Bh(t.hash) && Vh(t.hash) !== Vh(e.hash))
  );
}
function Bh(e) {
  let t = e.substring(1);
  return t !== `` && !!document.getElementById(t);
}
function Vh(e) {
  let t = e.indexOf(`?`);
  return t < 0 ? e : e.slice(0, t);
}
var Hh, Uh, Wh;
function Gh() {
  return (Gh = e(() => {
    (C(),
      km(),
      qm(),
      jh(),
      Nh(),
      Fh(),
      x(),
      M(),
      Ti(),
      z(),
      lc(),
      D(),
      P(),
      V(),
      I(),
      (Hh = 3e3),
      (Uh = 5 * y),
      (Wh = 5 * y));
  }))();
}
function Kh(e, t, n, r, i, a, o, s, c) {
  return (
    e.subscribe(4, (t) => e.notify(13, qh(t, n, o))),
    t.assemble.register(({ startTime: e, eventType: t }) => {
      let n = s.findView(e);
      return n
        ? {
            type: t,
            service: n.service,
            version: n.version,
            context: n.context,
            view: { id: n.id, name: n.name },
          }
        : zi;
    }),
    t.assembleTelemetry.register(({ startTime: e }) => ({
      view: { id: s.findView(e)?.id },
    })),
    Ih(e, r, i, n, a, !n.trackViewsManually, c)
  );
}
function qh(e, t, n) {
  let r = n.getReplayStats(e.id),
    i = e.commonViewMetrics?.cumulativeLayoutShift?.devicePixelRatio,
    a = {
      _dd: {
        document_version: e.documentVersion,
        replay_stats: r,
        cls: i ? { device_pixel_ratio: i } : void 0,
        configuration: {
          start_session_replay_recording_manually:
            t.startSessionReplayRecordingManually,
          remote_configuration_id: t.remoteConfigurationId,
        },
      },
      date: e.startClocks.timeStamp,
      type: S.VIEW,
      view: {
        action: { count: e.eventCounts.actionCount },
        frustration: { count: e.eventCounts.frustrationCount },
        cumulative_layout_shift:
          e.commonViewMetrics.cumulativeLayoutShift?.value,
        cumulative_layout_shift_time: o(
          e.commonViewMetrics.cumulativeLayoutShift?.time,
        ),
        cumulative_layout_shift_target_selector:
          e.commonViewMetrics.cumulativeLayoutShift?.targetSelector,
        first_byte: o(e.initialViewMetrics.navigationTimings?.firstByte),
        dom_complete: o(e.initialViewMetrics.navigationTimings?.domComplete),
        dom_content_loaded: o(
          e.initialViewMetrics.navigationTimings?.domContentLoaded,
        ),
        dom_interactive: o(
          e.initialViewMetrics.navigationTimings?.domInteractive,
        ),
        error: { count: e.eventCounts.errorCount },
        first_contentful_paint: o(e.initialViewMetrics.firstContentfulPaint),
        interaction_to_next_paint: o(
          e.commonViewMetrics.interactionToNextPaint?.value,
        ),
        interaction_to_next_paint_time: o(
          e.commonViewMetrics.interactionToNextPaint?.time,
        ),
        interaction_to_next_paint_target_selector:
          e.commonViewMetrics.interactionToNextPaint?.targetSelector,
        is_active: e.isActive,
        name: e.name,
        largest_contentful_paint: o(
          e.initialViewMetrics.largestContentfulPaint?.value,
        ),
        largest_contentful_paint_target_selector:
          e.initialViewMetrics.largestContentfulPaint?.targetSelector,
        load_event: o(e.initialViewMetrics.navigationTimings?.loadEvent),
        loading_time: Sf(o(e.commonViewMetrics.loadingTime)),
        loading_type: e.loadingType,
        long_task: { count: e.eventCounts.longTaskCount },
        performance: Jh(e.commonViewMetrics, e.initialViewMetrics),
        resource: { count: e.eventCounts.resourceCount },
        time_spent: o(e.duration),
      },
      display: e.commonViewMetrics.scroll
        ? {
            scroll: {
              max_depth: e.commonViewMetrics.scroll.maxDepth,
              max_depth_scroll_top:
                e.commonViewMetrics.scroll.maxDepthScrollTop,
              max_scroll_height: e.commonViewMetrics.scroll.maxScrollHeight,
              max_scroll_height_time: o(
                e.commonViewMetrics.scroll.maxScrollHeightTime,
              ),
            },
          }
        : void 0,
      privacy: { replay_level: t.defaultPrivacyLevel },
      device: {
        locale: navigator.language,
        locales: navigator.languages,
        time_zone: Xc(),
      },
    };
  return (
    cn(e.customTimings) || (a.view.custom_timings = ln(e.customTimings, o)),
    {
      rawRumEvent: a,
      startClocks: e.startClocks,
      duration: e.duration,
      domainContext: { location: e.location, handlingStack: e.handlingStack },
    }
  );
}
function Jh(
  { cumulativeLayoutShift: e, interactionToNextPaint: t },
  { firstContentfulPaint: n, largestContentfulPaint: r },
) {
  return {
    cls: e && {
      score: e.value,
      timestamp: o(e.time),
      target_selector: e.targetSelector,
      previous_rect: e.previousRect,
      current_rect: e.currentRect,
    },
    fcp: n && { timestamp: o(n) },
    inp: t && {
      duration: o(t.value),
      timestamp: o(t.time),
      target_selector: t.targetSelector,
      sub_parts: t.subParts
        ? {
            input_delay: o(t.subParts.inputDelay),
            processing_duration: o(t.subParts.processingDuration),
            presentation_delay: o(t.subParts.presentationDelay),
          }
        : void 0,
    },
    lcp: r && {
      timestamp: o(r.value),
      target_selector: r.targetSelector,
      resource_url: r.resourceUrl,
      sub_parts: r.subParts
        ? {
            load_delay: o(r.subParts.loadDelay),
            load_time: o(r.subParts.loadTime),
            render_delay: o(r.subParts.renderDelay),
          }
        : void 0,
    },
  };
}
function Yh() {
  return (Yh = e(() => {
    (C(), Cf(), Gh(), x(), I(), q());
  }))();
}
function Xh(e, t) {
  if (e === t) return !0;
  if (typeof e != `object` || !e || typeof t != `object` || !t) return e === t;
  if (Array.isArray(e) && Array.isArray(t))
    return e.length === t.length && e.every((e, n) => Xh(e, t[n]));
  if (Array.isArray(e) || Array.isArray(t)) return !1;
  let n = e,
    r = t,
    i = Object.keys(n),
    a = Object.keys(r);
  return (
    i.length === a.length && i.every((e) => a.includes(e) && Xh(n[e], r[e]))
  );
}
function Zh(e, t, n) {
  let r = {},
    i = n?.replaceKeys ?? new Set(),
    a = n?.appendKeys ?? new Set(),
    o = n?.ignoreKeys ?? new Set();
  for (let n of Object.keys(e)) {
    if (o.has(n)) continue;
    let s = e[n],
      c = t[n];
    if (!i.has(n) && we(s) && we(c)) {
      let e = Zh(s, c, {
        replaceKeys: Qh(i, n),
        appendKeys: Qh(a, n),
        ignoreKeys: Qh(o, n),
      });
      e && (r[n] = e);
    } else
      a.has(n) && Array.isArray(s) && Array.isArray(c)
        ? s.length > c.length && (r[n] = s.slice(c.length))
        : Xh(s, c) || (r[n] = s);
  }
  for (let n of Object.keys(t)) n in e || (r[n] = null);
  return Object.keys(r).length > 0 ? r : void 0;
}
function Qh(e, t) {
  let n = new Set();
  for (let r of e) r.startsWith(`${t}.`) && n.add(r.slice(t.length + 1));
  return n;
}
function $h() {
  return ($h = e(() => {}))();
}
function eg(e, t) {
  let n = Zh(e, t, {
    replaceKeys: new Set([
      `view.custom_timings`,
      `context`,
      `connectivity`,
      `usr`,
      `device`,
      `privacy`,
    ]),
    appendKeys: new Set([`_dd.page_states`]),
    ignoreKeys: new Set([
      `date`,
      `type`,
      `application`,
      `session`,
      `view.id`,
      `view.url`,
      `_dd.document_version`,
      `_dd.format_version`,
    ]),
  });
  if (n)
    return Ae(n, {
      type: S.VIEW_UPDATE,
      date: e.date,
      application: e.application,
      session: e.session,
      view: { id: e.view.id, url: e.view.url },
      _dd: {
        document_version: e._dd.document_version,
        format_version: e._dd.format_version,
      },
    });
}
function tg(e, t) {
  let n,
    r,
    i = !1,
    a = 0,
    { unsubscribe: o } = e.flushObservable.subscribe(() => {
      ((i = !1), (r = n));
    });
  return {
    dispatch: (o) => {
      if (o.type !== S.VIEW) {
        e.add(o);
        return;
      }
      if (!t) {
        e.upsert(o, o.view.id);
        return;
      }
      let s = o.view.id;
      if (!o.view.is_active) {
        (s === n?.view.id && ((n = void 0), (r = void 0), (i = !1), (a = 0)),
          e.upsert(o, s));
        return;
      }
      if (s !== n?.view.id) {
        ((a = 0), e.upsert(o, s), (n = o), (i = !e.isEmpty));
        return;
      }
      if (((n = o), i)) {
        e.upsert(o, s);
        return;
      }
      if (((a += 1), a >= 100)) {
        ((a = 0), e.upsert(o, s), (i = !e.isEmpty));
        return;
      }
      if (r) {
        let t = eg(o, r);
        t && (Nr(`rum`, t), e.upsert(t, s));
      }
    },
    stop: o,
  };
}
function ng(e, t, n, r, i) {
  let a = [bt(e, `rum`)],
    o = xt(e, `rum`);
  o && a.push(o);
  let s = Mi({ encoder: i($c.RUM), endpoints: a, reportError: n });
  r.subscribe(() => s.forceFlush(`session_expire`));
  let { dispatch: c, stop: l } = tg(s, e.betaEnableViewUpdates);
  t.subscribe(14, c);
  let u = s.stop.bind(s);
  return (
    (s.stop = () => {
      (l(), u());
    }),
    s
  );
}
function rg() {
  return (rg = e(() => {
    (C(), $h(), Me(), el(), Fi(), Pr(), Tt());
  }))();
}
function ig(e) {
  let t = di();
  e.subscribe(14, (e) => {
    t.send(`rum`, e);
  });
}
function ag() {
  return (ag = e(() => {
    _i();
  }))();
}
function og(e, t, n) {
  let r = Ka({ expireDelay: sg }),
    i;
  (e.subscribe(1, ({ startClocks: e, url: t }) => {
    let n = F(w.location).href,
      a = t === void 0 ? n : Je(t, n).href;
    (r.add(o({ url: a, referrer: i || document.referrer }), e.relative),
      (i = a));
  }),
    e.subscribe(6, ({ endClocks: e }) => {
      r.closeActive(e.relative);
    }));
  let a = n.subscribe(({ newLocation: e }) => {
    let t = r.find();
    if (t) {
      let n = c();
      (r.closeActive(n), r.add(o({ url: e.href, referrer: t.referrer }), n));
    }
  });
  function o({ url: e, referrer: t }) {
    return { url: e, referrer: t };
  }
  return (
    t.register(({ startTime: e, eventType: t }) => {
      let n = r.find(e);
      return n ? { type: t, view: { url: n.url, referrer: n.referrer } } : zi;
    }),
    {
      findUrl: (e) => r.find(e),
      stop: () => {
        (a.unsubscribe(), r.stop());
      },
    }
  );
}
var sg;
function cg() {
  return (cg = e(() => {
    (x(), Ze(), so(), Za(), T(), q(), (sg = ro));
  }))();
}
function lg() {
  let e = on(ug());
  return new j((t) => {
    let { stop: n } = dg(i),
      { stop: r } = fg(i);
    function i() {
      if (e.href === ug().href) return;
      let n = on(ug());
      (t.notify({ newLocation: n, oldLocation: e }), (e = n));
    }
    return () => {
      (n(), r());
    };
  });
}
function ug() {
  return F(w.location);
}
function dg(e) {
  let { stop: t } = Yn(pg(`pushState`), `pushState`, ({ onPostCall: t }) => {
      t(e);
    }),
    { stop: n } = Yn(
      pg(`replaceState`),
      `replaceState`,
      ({ onPostCall: t }) => {
        t(e);
      },
    ),
    { stop: r } = H(window, U.POP_STATE, e);
  return {
    stop: () => {
      (t(), n(), r());
    },
  };
}
function fg(e) {
  return H(window, U.HASH_CHANGE, e);
}
function pg(e) {
  return Object.prototype.hasOwnProperty.call(history, e)
    ? history
    : History.prototype;
}
function mg() {
  return (mg = e(() => {
    (W(), M(), T(), tr(), I());
  }))();
}
function hg(e, t, n) {
  let r = Ka({ expireDelay: gg });
  return (
    e.subscribe(1, ({ startClocks: e }) => {
      r.add({}, e.relative);
    }),
    e.subscribe(6, ({ endClocks: e }) => {
      r.closeActive(e.relative);
    }),
    t.register(({ startTime: e, eventType: t }) => {
      if (!n.trackFeatureFlagsForEvents.concat([S.VIEW, S.ERROR]).includes(t))
        return K;
      let i = r.find(e);
      return !i || cn(i) ? K : { type: t, feature_flags: i };
    }),
    {
      addFeatureFlagEvaluation: (e, t) => {
        let n = r.find();
        n && (n[e] = t);
      },
    }
  );
}
var gg;
function _g() {
  return (_g = e(() => {
    (C(), so(), Za(), I(), q(), (gg = ro));
  }))();
}
function vg(e, t, n) {
  e.metricsEnabled &&
    (Sg(),
    (Tg = !1),
    t.subscribe(14, () => {
      Tg = !0;
    }),
    n.subscribe(({ bytesCount: e, messagesCount: t }) => {
      Tg &&
        ((Tg = !1),
        (wg.batchCount += 1),
        xg(wg.batchBytesCount, e),
        xg(wg.batchMessagesCount, t));
    }),
    bn(yg, Cg));
}
function yg() {
  wg.batchCount !== 0 && (Xi(ta.CUSTOMER_DATA_METRIC_NAME, wg), Sg());
}
function bg() {
  return { min: 1 / 0, max: 0, sum: 0 };
}
function xg(e, t) {
  ((e.sum += t), (e.min = Math.min(e.min, t)), (e.max = Math.max(e.max, t)));
}
function Sg() {
  wg = { batchCount: 0, batchBytesCount: bg(), batchMessagesCount: bg() };
}
var Cg, wg, Tg;
function Eg() {
  return (Eg = e(() => {
    (x(), oa(), z(), (Cg = 10 * v));
  }))();
}
function Dg(e, t = 500) {
  let n = Ka({ expireDelay: Mg, maxEntries: jg }),
    r;
  (Pu(`visibility-state`) &&
    performance.getEntriesByType(`visibility-state`).forEach((e) => {
      a(e.name === `hidden` ? `hidden` : `active`, e.startTime);
    }),
    a(Ag(), c()));
  let { stop: i } = nr(
    window,
    [
      U.PAGE_SHOW,
      U.FOCUS,
      U.BLUR,
      U.VISIBILITY_CHANGE,
      U.RESUME,
      U.FREEZE,
      U.PAGE_HIDE,
    ],
    (e) => {
      a(kg(e), e.timeStamp);
    },
    { capture: !0 },
  );
  function a(e, t = c()) {
    e !== r &&
      ((r = e), n.closeActive(t), n.add({ state: r, startTime: t }, t));
  }
  function o(e, t, r) {
    return n.findAll(t, r).some((t) => t.state === e);
  }
  return (
    e.register(({ startTime: e, duration: r = 0, eventType: i }) =>
      i === S.VIEW
        ? { type: i, _dd: { page_states: Og(n.findAll(e, r), e, t) } }
        : i === S.ACTION || i === S.ERROR
          ? { type: i, view: { in_foreground: o(`active`, e, 0) } }
          : K,
    ),
    {
      wasInPageStateDuringPeriod: o,
      addPageState: a,
      stop: () => {
        (i(), n.stop());
      },
    }
  );
}
function Og(e, t, n) {
  if (e.length !== 0)
    return e
      .slice(-n)
      .reverse()
      .map(({ state: e, startTime: n }) => ({ state: e, start: o(a(t, n)) }));
}
function kg(e) {
  return e.type === U.FREEZE
    ? `frozen`
    : e.type === U.PAGE_HIDE
      ? e.persisted
        ? `frozen`
        : `terminated`
      : Ag();
}
function Ag() {
  return document.visibilityState === `hidden`
    ? `hidden`
    : document.hasFocus()
      ? `active`
      : `passive`;
}
var jg, Mg;
function Ng() {
  return (Ng = e(() => {
    (C(), zu(), x(), W(), so(), Za(), q(), (jg = 4e3), (Mg = ro));
  }))();
}
function Pg(e) {
  let t,
    n = requestAnimationFrame(
      O(() => {
        t = Nd();
      }),
    ),
    r = jd().subscribe((e) => {
      t = e;
    }).unsubscribe;
  return (
    e.register(({ eventType: e }) => ({
      type: e,
      display: t ? { viewport: t } : void 0,
    })),
    {
      stop: () => {
        (r(), n && cancelAnimationFrame(n));
      },
    }
  );
}
function Fg() {
  return (Fg = e(() => {
    (Fd(), A());
  }))();
}
function Ig(e, t) {
  let n = jf(e);
  function r(e) {
    return !t.wasInPageStateDuringPeriod(
      `frozen`,
      e.startClocks.relative,
      e.duration,
    );
  }
  function i(t) {
    r(t) && e.notify(13, Lg(t));
  }
  function a(t, n, r, i) {
    let {
        operationKey: a,
        context: o,
        description: s,
        handlingStack: c,
      } = r || {},
      u = {
        name: t,
        type: se.OPERATION_STEP,
        operationKey: a,
        failureReason: i,
        stepType: n,
        startClocks: l(),
        context: G(o),
        description: s,
        handlingStack: c,
      };
    e.notify(13, Lg(u));
  }
  function o(t, r = {}, i = l()) {
    let { id: a } = n.start(r.vitalKey ?? t, i, { name: t, ...r });
    e.notify(17, { id: a, name: t, startClocks: i, ...r });
  }
  function s(e, t = {}, r = l()) {
    let a = n.stop(t.vitalKey ?? e, r, t);
    a && i({ type: se.DURATION, ...a });
  }
  return {
    addOperationStepVital: a,
    addDurationVital: i,
    startDurationVital: o,
    stopDurationVital: s,
  };
}
function Lg(e) {
  let {
      startClocks: t,
      type: n,
      name: r,
      description: i,
      context: a,
      handlingStack: s,
    } = e,
    c = {
      id: (e.type === se.DURATION ? e.id : void 0) ?? N(),
      type: n,
      name: r,
      description: i,
      ...(n === se.DURATION
        ? { duration: o(e.duration) }
        : {
            step_type: e.stepType,
            operation_key: e.operationKey,
            failure_reason: e.failureReason,
          }),
    };
  return {
    rawRumEvent: { date: t.timeStamp, vital: c, type: S.VITAL, context: a },
    startClocks: t,
    duration: n === se.DURATION ? e.duration : void 0,
    domainContext: s ? { handlingStack: s } : {},
  };
}
function Rg() {
  return (Rg = e(() => {
    (C(), Nf(), Ng(), x(), P(), wr());
  }))();
}
function zg(e, t, n, r, i) {
  e.register(({ eventType: e, startTime: a }) => {
    let o = n.findTrackedSession(a),
      s = i.findView(a);
    if (!o || !s) return zi;
    let c, l, u;
    return (
      e === S.VIEW
        ? ((c = r.getReplayStats(s.id) ? !0 : void 0),
          (l = Id(o, t) === 1),
          (u = s.sessionIsActive ? void 0 : !1))
        : (c = r.isRecording() ? !0 : void 0),
      {
        type: e,
        session: {
          id: o.id,
          type: `user`,
          has_replay: c,
          sampled_for_replay: l,
          is_active: u,
        },
      }
    );
  });
}
function Bg() {
  return (Bg = e(() => {
    (C(), Rd(), q());
  }))();
}
function Vg(e) {
  let t = fo() ? Hg() : Ug;
  return new j((n) => t(e, (e) => n.notify(e)));
}
function Hg() {
  return (e, t) =>
    H(w.cookieStore, U.CHANGE, (n) => {
      let r =
        n.changed.find((t) => t.name === e) ||
        n.deleted.find((t) => t.name === e);
      r && t(r.value);
    }).stop;
}
function Ug(e, t) {
  let n = Lt(e),
    r = bn(() => {
      let r = Lt(e);
      r !== n && ((n = r), t(r));
    }, Wg);
  return () => {
    xn(r);
  };
}
var Wg;
function Gg() {
  return (Gg = e(() => {
    (x(), W(), M(), z(), Kt(), T(), ho(), (Wg = v));
  }))();
}
function Kg(e, t = Vg(Jg)) {
  let n = zt(`datadog-ci-visibility-test-execution-id`) || qg(),
    r = t.subscribe((e) => {
      n = e;
    });
  return (
    e.register(({ eventType: e }) =>
      typeof n == `string`
        ? {
            type: e,
            session: { type: `ci_test` },
            ci_test: { test_execution_id: n },
          }
        : K,
    ),
    {
      stop: () => {
        r.unsubscribe();
      },
    }
  );
}
function qg() {
  let e = window.Cypress;
  if (e)
    try {
      return e.env(`traceId`);
    } catch {
      E.warn(
        `Failed to read Cypress test execution id via Cypress.env(). Upgrade dd-trace-js to >= 5.88.0 to keep RUM ↔ test correlation working.`,
      );
      return;
    }
}
var Jg;
function Yg() {
  return (Yg = e(() => {
    (Gg(), D(), Kt(), q(), (Jg = `datadog-ci-visibility-test-execution-id`));
  }))();
}
function Xg(e, t) {
  let n = ju({
    type: Pu(`long-animation-frame`) ? `long-animation-frame` : `longtask`,
    buffered: !0,
  }).subscribe((n) => {
    for (let r of n) {
      if (!t.trackLongTasks) break;
      let n = d(r.startTime),
        i = Zg(r, n);
      e.notify(13, {
        rawRumEvent: i,
        startClocks: n,
        duration: r.duration,
        domainContext: { performanceEntry: r },
      });
    }
  });
  return { stop: () => n.unsubscribe() };
}
function Zg(e, t) {
  let n = N(),
    r = o(e.duration),
    i = { date: t.timeStamp, type: S.LONG_TASK, _dd: { discarded: !1 } };
  if (e.entryType === `longtask`)
    return {
      ...i,
      long_task: { id: n, entry_type: re.LONG_TASK, duration: r },
    };
  let a = ca(e.scripts.map((e) => e.sourceURL).filter((e) => !!e));
  return {
    ...i,
    _dd: { discarded: !1, debug_ids: a },
    long_task: {
      id: n,
      entry_type: re.LONG_ANIMATION_FRAME,
      duration: r,
      blocking_duration: o(e.blockingDuration),
      first_ui_event_timestamp: o(e.firstUIEventTimestamp),
      render_start: o(e.renderStart),
      style_and_layout_start: o(e.styleAndLayoutStart),
      start_time: o(e.startTime),
      scripts: e.scripts.map((e) => ({
        duration: o(e.duration),
        pause_duration: o(e.pauseDuration),
        forced_style_and_layout_duration: o(e.forcedStyleAndLayoutDuration),
        start_time: o(e.startTime),
        execution_start: o(e.executionStart),
        source_url: e.sourceURL,
        source_function_name: e.sourceFunctionName,
        source_char_position: e.sourceCharPosition,
        invoker: e.invoker,
        invoker_type: e.invokerType,
        window_attribution: e.windowAttribution,
      })),
    },
  };
}
function Qg() {
  return (Qg = e(() => {
    (C(), zu(), x(), pa(), P());
  }))();
}
function $g(e) {
  e.register(({ eventType: e }) =>
    Fc()
      ? {
          type: e,
          session: { type: `synthetics` },
          synthetics: { ...Pc(), injected: Nc() },
        }
      : K,
  );
}
function e_() {
  return (e_ = e(() => {
    (Uc(), q());
  }))();
}
function t_(e, t, n) {
  let r = ke(e),
    i = n(r);
  return (bi(t).forEach(([t, n]) => n_(e, r, t.split(/\.|(?=\[\])/), n)), i);
}
function n_(e, t, n, r) {
  let [i, ...a] = n;
  if (i === `[]`) {
    Array.isArray(e) &&
      Array.isArray(t) &&
      e.forEach((e, n) => n_(e, t[n], a, r));
    return;
  }
  if (i_(e) && i_(t)) {
    if (a.length > 0) return n_(e[i], t[i], a, r);
    r_(e, i, t[i], r);
  }
}
function r_(e, t, n, r) {
  if (e[t] === n) return;
  let i = Ce(n);
  i === r
    ? (e[t] = G(n))
    : r === `object` && (i === `undefined` || i === `null`)
      ? (e[t] = {})
      : r === `array` && (i === `undefined` || i === `null`) && (e[t] = []);
}
function i_(e) {
  return Ce(e) === `object`;
}
function a_() {
  return (a_ = e(() => {
    (Me(), wr());
  }))();
}
function o_(e, t, n, r, i) {
  let a = {
    [S.ERROR]: hs(S.ERROR, r, i),
    [S.ACTION]: hs(S.ACTION, r, i),
    [S.VITAL]: hs(S.VITAL, r, i),
  };
  t.subscribe(
    13,
    ({ startClocks: r, duration: i, rawRumEvent: o, domainContext: s }) => {
      let c = n.trigger({
        eventType: o.type,
        rawRumEvent: o,
        domainContext: s,
        startTime: r.relative,
        duration: i,
      });
      if (c === `DISCARDED`) return;
      let l = Ae(c, o, { ddtags: Or(e).join(`,`) });
      s_(l, e.beforeSend, s, a) &&
        (cn(l.context) && delete l.context, t.notify(14, l));
    },
  );
}
function s_(e, t, n, r) {
  if (t) {
    let r = t_(e, l_[e.type], (e) => t(e, n));
    if (r === !1 && e.type !== S.VIEW) return !1;
    r === !1 && E.warn(`Can't dismiss view events using beforeSend!`);
  }
  return !r[e.type]?.isLimitReached();
}
var c_, l_;
function u_() {
  return (u_ = e(() => {
    (C(),
      a_(),
      Me(),
      Mr(),
      _s(),
      D(),
      I(),
      q(),
      (c_ = {
        "view.name": `string`,
        "view.url": `string`,
        "view.referrer": `string`,
        context: `object`,
        service: `string`,
        version: `string`,
      }),
      (l_ = {
        [S.VIEW]: { ...c_, "view.performance.lcp.resource_url": `string` },
        [S.ERROR]: {
          ...c_,
          "error.message": `string`,
          "error.stack": `string`,
          "error.handling_stack": `string`,
          "error.resource.url": `string`,
          "error.fingerprint": `string`,
          "_dd.debug_ids": `array`,
        },
        [S.RESOURCE]: {
          ...c_,
          "resource.url": `string`,
          "resource.graphql.variables": `string`,
          "resource.request.headers": `object`,
          "resource.response.headers": `object`,
          "resource.websocket.close_reason": `string`,
          "resource.websocket.protocol": `string`,
        },
        [S.ACTION]: { ...c_, "action.target.name": `string` },
        [S.LONG_TASK]: {
          ...c_,
          "long_task.scripts[].source_url": `string`,
          "long_task.scripts[].invoker": `string`,
          "_dd.debug_ids": `array`,
        },
        [S.VITAL]: c_,
      }));
  }))();
}
function d_(e) {
  e.register(({ eventType: e }) => ({ type: e, connectivity: zr() }));
}
function f_() {
  return (f_ = e(() => {
    Br();
  }))();
}
function p_(e, t, n) {
  e.register(({ eventType: e }) => {
    let r = t.source;
    return {
      type: e,
      _dd: {
        format_version: 2,
        drift: g(),
        configuration: {
          session_sample_rate: Zc(t.sessionSampleRate, 3),
          session_replay_sample_rate: Zc(t.sessionReplaySampleRate, 3),
          profiling_sample_rate: Zc(t.profilingSampleRate, 3),
          trace_sample_rate: Zc(t.traceSampleRate, 3),
        },
        browser_sdk_version: pi() ? `7.9.0` : void 0,
        sdk_name: n,
      },
      application: { id: t.applicationId },
      date: i(),
      source: r,
    };
  });
}
function m_() {
  return (m_ = e(() => {
    (x(), _i());
  }))();
}
function h_(e) {
  return {
    addEvent: (t, n, r, i) => {
      g_.includes(n.type) &&
        e.notify(13, {
          startClocks: d(t),
          rawRumEvent: n,
          domainContext: r,
          duration: i,
        });
    },
  };
}
var g_;
function __() {
  return (__ = e(() => {
    (C(), x(), (g_ = [S.ACTION, S.ERROR, S.LONG_TASK, S.RESOURCE, S.VITAL]));
  }))();
}
function v_(e) {
  e.register(({ domainContext: e, rawRumEvent: t }) => {
    let n = y_(e, t);
    if (!n) return K;
    let r = la(n);
    return r ? { type: t.type, service: r.service, version: r.version } : K;
  });
}
function y_(e, t) {
  if (
    t.type === `long_task` &&
    t.long_task.entry_type === `long-animation-frame`
  )
    return t.long_task.scripts[0]?.source_url;
  let n;
  return (
    `handlingStack` in e && (n = e.handlingStack),
    t.type === `error` && t.error.stack && (n = t.error.stack),
    Cn({ stack: n }).stack[0]?.url
  );
}
function b_() {
  return (b_ = e(() => {
    (Wn(), pa(), q());
  }))();
}
function x_(e, t, n, r, i, a, o, s, c, u) {
  let d = [],
    f = new $l();
  (f.subscribe(14, (e) => Nr(`rum`, e)),
    t.expireObservable.subscribe(() => f.notify(10, { endClocks: l() })),
    t.renewObservable.subscribe(() => f.notify(11)));
  let p = (e) => {
    (f.notify(15, {
      error: { message: e, source: Fr.AGENT, startClocks: l() },
    }),
      qi(`Error reported to customer`, { "error.message": e }));
  };
  if (pi()) {
    ig(f);
    let e = Si().subscribe((e) => {
      f.notify(12, e.reason);
    });
    d.push(() => e.unsubscribe());
  } else {
    let n = ng(e, f, p, t.expireObservable, a),
      r = n.prepareUrgentFlushObservable.subscribe((e) => {
        f.notify(12, e);
      });
    (d.push(() => r.unsubscribe()),
      d.push(() => n.stop()),
      vg(s, f, n.flushObservable));
  }
  let { stop: m, ...h } = S_(f, c, e, t, n, i, o, u, p);
  return (
    d.push(m),
    o.unbuffer(),
    d.push(() => r.stop()),
    {
      ...h,
      lifeCycle: f,
      sessionManager: t,
      stopSession: () => t.expire(),
      telemetry: s,
      stop: () => {
        d.forEach((e) => e());
      },
      hooks: c,
    }
  );
}
function S_(e, t, n, r, i, a, o, s, c) {
  let l = [],
    u = Yl(),
    d = lg(),
    { observable: f, stop: p } = zd();
  l.push(p);
  let { assemble: m } = t;
  p_(m, n, s);
  let h = Dg(m);
  l.push(() => h.stop());
  let g = tu(e);
  l.push(() => g.stop());
  let _ = og(e, m, d);
  l.push(() => _.stop());
  let ee = hg(e, m, n);
  (zg(m, n, r, i, g), d_(m), xc(m));
  let v = Dc(m, n, `rum`, !0),
    y = Ac(m, n, r, `rum`),
    te = vc(m, n, `rum`),
    b = Pp(e, t, u, f, n);
  l.push(b.stop);
  let ne = h_(e),
    x = Pg(m);
  l.push(x.stop);
  let S = Kg(m);
  (l.push(S.stop), $g(m), o_(n, e, m, c));
  let {
    addTiming: re,
    setLoadingTime: ie,
    startView: ae,
    setViewName: oe,
    setViewContext: se,
    setViewContextProperty: C,
    getViewContext: ce,
    stop: le,
  } = Kh(e, t, n, u, f, d, i, g, a);
  (v_(m), l.push(le));
  let ue = lm(e, n);
  l.push(ue.stop);
  let { stop: de } = Xg(e, n);
  l.push(de);
  let { addError: fe } = Bp(e, o);
  cf(e, n, r, y, te, o);
  let pe = Ig(e, h);
  if (n.trackResources && (n.betaTrackWebSockets || pn(hn.TRACK_WEBSOCKETS))) {
    let t = mf(e, g, pe.addDurationVital);
    l.push(t.stop);
  }
  let me = Vd(n.applicationId, r, g, b.actionContexts, _);
  return {
    addAction: b.addAction,
    startAction: b.startAction,
    stopAction: b.stopAction,
    startResource: ue.startResource,
    stopResource: ue.stopResource,
    addEvent: ne.addEvent,
    addError: fe,
    addTiming: re,
    setLoadingTime: ie,
    addFeatureFlagEvaluation: ee.addFeatureFlagEvaluation,
    startView: ae,
    setViewContext: se,
    setViewContextProperty: C,
    getViewContext: ce,
    setViewName: oe,
    viewHistory: g,
    sessionManager: r,
    stopSession: () => r.expire(),
    getInternalContext: me.get,
    startDurationVital: pe.startDurationVital,
    stopDurationVital: pe.stopDurationVital,
    addDurationVital: pe.addDurationVital,
    addOperationStepVital: pe.addOperationStepVital,
    globalContext: v,
    userContext: y,
    accountContext: te,
    stop: () => l.forEach((e) => e()),
  };
}
function C_() {
  return (C_ = e(() => {
    (Zl(),
      Bd(),
      eu(),
      ru(),
      pf(),
      xf(),
      Lp(),
      Up(),
      Dm(),
      Yh(),
      rg(),
      ag(),
      cg(),
      mg(),
      _g(),
      Eg(),
      Ng(),
      Fg(),
      Rg(),
      Bg(),
      Yg(),
      Qg(),
      e_(),
      u_(),
      f_(),
      m_(),
      __(),
      b_(),
      x(),
      Rr(),
      _n(),
      oa(),
      _i(),
      Ti(),
      Pr(),
      bc(),
      kc(),
      Ec(),
      Mc());
  }))();
}
function w_(e, t, n) {
  if (e)
    for (let r of e) {
      let e = r[t];
      e && e(n);
    }
}
function T_(e, t) {
  e.register(() => (t.isGranted() ? K : zi));
}
function E_() {
  return (E_ = e(() => {
    q();
  }))();
}
function D_(
  {
    ignoreInitIfSyntheticsWillInjectRum: e = !0,
    startDeflateWorker: t,
    sdkName: n,
  },
  r,
  a,
) {
  let o = new ct(500, (e) => {
      qi(`preStartRum buffer data lost`, { count: e });
    }),
    s = Oc();
  uc(s, X.globalContext, o);
  let c = jc();
  uc(c, X.userContext, o);
  let u = yc();
  uc(u, X.accountContext, o);
  let d,
    f,
    p,
    m,
    h,
    g,
    _ = ql(),
    ee = r.observable.subscribe(te),
    v = {},
    y = !1;
  function te() {
    if (y || !p || !m || !h || !g) return;
    ee.unsubscribe();
    let e;
    if (m.trackViewsManually) {
      if (!d) return;
      e = d.options;
    }
    let t = m.trackViewsManually ? d?.callback : void 0,
      n = a(m, h, f, e, g, _);
    ((y = !0),
      o.subscribe((e) => {
        e !== t && e(n);
      }),
      o.unbuffer());
  }
  function b(e, i) {
    let a = pi();
    if ((a && (e = O_(e)), (p = e), m)) {
      Ma(`DD_RUM`, e);
      return;
    }
    let o = Ml(e);
    o &&
      en(o, i ?? ``) &&
      ((o.compressIntakeRequests &&
        !a &&
        t &&
        ((f = t(o, `Datadog RUM`, B)), !f)) ||
        ((m = o),
        r.tryToInit(o.trackingConsent),
        r.onGrantedOnce(() => {
          let { assembleTelemetry: t } = _;
          if ((T_(t, r), (g = F(Hi)(ea.RUM, o, t, n)), We)) {
            E.warn(
              `The RUM SDK is not supported in a web or service worker environment.`,
            );
            return;
          }
          (pi() ? is() : F(rs)(o, r))
            .then((n) => {
              n &&
                ((h = n),
                tl(t, h, { application: { id: o.applicationId } }),
                Yi(Bl(e)),
                te());
            })
            .catch(k);
        })));
  }
  return {
    init(t, n, r) {
      if (!t) {
        E.error(`Missing configuration`);
        return;
      }
      if (
        (dn(t.enableExperimentalFeatures),
        ir(t.allowUntrustedEvents),
        (p = t),
        !(e && Nc()))
      ) {
        if (
          (w_(t.plugins, `onInit`, { initConfiguration: t, publicApi: n }),
          gl(t))
        ) {
          let e = { user: c, context: s };
          if (t.remoteConfigurationId || t.remoteConfiguration?.sync)
            ll(t, e)
              .then((e) => {
                e && b(e, r);
              })
              .catch(k);
          else {
            let n = yl(t, e);
            n && b(n, r);
          }
        } else b(t, r);
      }
    },
    get initConfiguration() {
      return p;
    },
    getInternalContext: B,
    stopSession: B,
    addTiming(e, t = i()) {
      o.notify((n) => n.addTiming(e, t));
    },
    setLoadingTime: (e) => {
      o.notify((t) => t.setLoadingTime(e));
    },
    startView(e, t = l()) {
      let n = (n) => {
        n.startView(e, t);
      };
      (o.notify(n), d || ((d = { options: e, callback: n }), te()));
    },
    setViewName(e) {
      o.notify((t) => t.setViewName(e));
    },
    setViewContext(e) {
      o.notify((t) => t.setViewContext(e));
    },
    setViewContextProperty(e, t) {
      o.notify((n) => n.setViewContextProperty(e, t));
    },
    getViewContext: () => v,
    globalContext: s,
    userContext: c,
    accountContext: u,
    addAction(e) {
      o.notify((t) => t.addAction(e));
    },
    startAction(e, t) {
      let n = l();
      o.notify((r) => r.startAction(e, t, n));
    },
    stopAction(e, t) {
      let n = l();
      o.notify((r) => r.stopAction(e, t, n));
    },
    startResource(e, t) {
      let n = l();
      o.notify((r) => r.startResource(e, t, n));
    },
    stopResource(e, t) {
      let n = l();
      o.notify((r) => r.stopResource(e, t, n));
    },
    addError(e) {
      o.notify((t) => t.addError(e));
    },
    addFeatureFlagEvaluation(e, t) {
      o.notify((n) => n.addFeatureFlagEvaluation(e, t));
    },
    startDurationVital(e, t) {
      let n = l();
      o.notify((r) => r.startDurationVital(e, t, n));
    },
    stopDurationVital(e, t) {
      let n = l();
      o.notify((r) => r.stopDurationVital(e, t, n));
    },
    addDurationVital(e) {
      o.notify((t) => t.addDurationVital(e));
    },
    addOperationStepVital: (e, t, n, r) => {
      o.notify((i) => i.addOperationStepVital(G(e), t, G(n), G(r)));
    },
  };
}
function O_(e) {
  return {
    ...e,
    applicationId: `00000000-aaaa-0000-aaaa-000000000000`,
    clientToken: `empty`,
    sessionSampleRate: 100,
    defaultPrivacyLevel: e.defaultPrivacyLevel ?? di()?.getPrivacyLevel(),
  };
}
function k_() {
  return (k_ = e(() => {
    (Sl(),
      Gl(),
      Kl(),
      Jl(),
      E_(),
      x(),
      M(),
      _c(),
      oa(),
      dc(),
      bc(),
      kc(),
      Mc(),
      _i(),
      D(),
      Na(),
      _n(),
      rn(),
      T(),
      A(),
      V(),
      wr(),
      W(),
      fs(),
      nl(),
      Uc());
  }))();
}
function A_(e, t, n = {}) {
  let r = lt(),
    a = Kc(),
    o = D_(n, r, (r, i, s, c, l, u) => {
      let d =
          s && n.createDeflateEncoder
            ? (e) => n.createDeflateEncoder(s, e)
            : Ei,
        f = F(x_)(r, i, e, t, c, d, a.observable, l, u, n.sdkName);
      return (
        e.onRumStart(f.lifeCycle, r, i, f.viewHistory, s, f.telemetry),
        t.onRumStart(f.lifeCycle, f.hooks, r, i, f.viewHistory, d),
        (o = j_(o, f)),
        w_(r.plugins, `onRumStart`, {
          addEvent: f.addEvent,
          addError: f.addError,
        }),
        f
      );
    }),
    s = () => o,
    c = (e) => {
      let t = Gn(`view`);
      it(() => {
        let n = typeof e == `object` ? e : { name: e };
        (o.startView({ ...n, handlingStack: t }), J({ feature: `start-view` }));
      });
    },
    u = (e, t) => {
      let n = Gn(`vital`);
      it(() => {
        (J({ feature: `add-operation-step-vital`, action_type: `start` }),
          o.addOperationStepVital(e, `start`, { ...t, handlingStack: n }));
      });
    },
    d = O((e, t) => {
      (J({ feature: `add-operation-step-vital`, action_type: `succeed` }),
        o.addOperationStepVital(e, `end`, t));
    }),
    p = O((e, t, n) => {
      (J({ feature: `add-operation-step-vital`, action_type: `fail` }),
        o.addOperationStepVital(e, `end`, n, t));
    }),
    m = ka({
      init: (e) => {
        let t = Error().stack;
        it(() => o.init(e, m, t));
      },
      setTrackingConsent: O((e) => {
        (r.update(e),
          J({ feature: `set-tracking-consent`, tracking_consent: e }));
      }),
      setViewName: O((e) => {
        (o.setViewName(e), J({ feature: `set-view-name` }));
      }),
      setViewContext: O((e) => {
        (o.setViewContext(e), J({ feature: `set-view-context` }));
      }),
      setViewContextProperty: O((e, t) => {
        (o.setViewContextProperty(e, t),
          J({ feature: `set-view-context-property` }));
      }),
      getViewContext: O(
        () => (J({ feature: `set-view-context-property` }), o.getViewContext()),
      ),
      getInternalContext: O((e) => o.getInternalContext(e)),
      getInitConfiguration: O(() => ke(o.initConfiguration)),
      addAction: (e, t) => {
        let n = Gn(`action`);
        it(() => {
          (o.addAction({
            name: G(e),
            context: G(t),
            startClocks: l(),
            type: ae.CUSTOM,
            handlingStack: n,
          }),
            J({ feature: `add-action` }));
        });
      },
      startAction: O((e, t) => {
        (J({ feature: `start-action` }),
          o.startAction(G(e), {
            type: G(t?.type),
            context: G(t?.context),
            actionKey: t?.actionKey,
          }));
      }),
      stopAction: O((e, t) => {
        (J({ feature: `stop-action` }),
          o.stopAction(G(e), {
            type: G(t?.type),
            context: G(t?.context),
            actionKey: t?.actionKey,
          }));
      }),
      startResource: O((e, t) => {
        (J({ feature: `start-resource` }),
          o.startResource(G(e), {
            type: G(t?.type),
            method: G(t?.method),
            context: G(t?.context),
            resourceKey: t?.resourceKey,
          }));
      }),
      stopResource: O((e, t) => {
        (J({ feature: `stop-resource` }),
          o.stopResource(G(e), {
            type: G(t?.type),
            statusCode: t?.statusCode,
            size: t?.size,
            context: G(t?.context),
            resourceKey: t?.resourceKey,
          }));
      }),
      addError: (e, t) => {
        let n = Gn(`error`);
        it(() => {
          (o.addError({
            error: e,
            handlingStack: n,
            context: G(t),
            startClocks: l(),
          }),
            J({ feature: `add-error` }));
        });
      },
      addTiming: O((e, t) => {
        o.addTiming(G(e), t);
      }),
      setViewLoadingTime: O(() => {
        let e = i();
        (o.setLoadingTime(e), J({ feature: `addViewLoadingTime` }));
      }),
      setGlobalContext: Y(
        s,
        X.globalContext,
        Z.setContext,
        `set-global-context`,
      ),
      getGlobalContext: Y(
        s,
        X.globalContext,
        Z.getContext,
        `get-global-context`,
      ),
      setGlobalContextProperty: Y(
        s,
        X.globalContext,
        Z.setContextProperty,
        `set-global-context-property`,
      ),
      removeGlobalContextProperty: Y(
        s,
        X.globalContext,
        Z.removeContextProperty,
        `remove-global-context-property`,
      ),
      clearGlobalContext: Y(
        s,
        X.globalContext,
        Z.clearContext,
        `clear-global-context`,
      ),
      setUser: Y(s, X.userContext, Z.setContext, `set-user`),
      getUser: Y(s, X.userContext, Z.getContext, `get-user`),
      setUserProperty: Y(
        s,
        X.userContext,
        Z.setContextProperty,
        `set-user-property`,
      ),
      removeUserProperty: Y(
        s,
        X.userContext,
        Z.removeContextProperty,
        `remove-user-property`,
      ),
      clearUser: Y(s, X.userContext, Z.clearContext, `clear-user`),
      setAccount: Y(s, X.accountContext, Z.setContext, `set-account`),
      getAccount: Y(s, X.accountContext, Z.getContext, `get-account`),
      setAccountProperty: Y(
        s,
        X.accountContext,
        Z.setContextProperty,
        `set-account-property`,
      ),
      removeAccountProperty: Y(
        s,
        X.accountContext,
        Z.removeContextProperty,
        `remove-account-property`,
      ),
      clearAccount: Y(s, X.accountContext, Z.clearContext, `clear-account`),
      startView: c,
      stopSession: O(() => {
        (o.stopSession(), J({ feature: `stop-session` }));
      }),
      addFeatureFlagEvaluation: O((e, t) => {
        (o.addFeatureFlagEvaluation(G(e), G(t)),
          J({ feature: `add-feature-flag-evaluation` }));
      }),
      getSessionReplayLink: O(() => e.getSessionReplayLink()),
      startSessionReplayRecording: O((t) => {
        (e.start(t),
          J({ feature: `start-session-replay-recording`, force: t?.force }));
      }),
      stopSessionReplayRecording: O(() => e.stop()),
      addDurationVital: (e, t) => {
        let n = Gn(`vital`);
        it(() => {
          (J({ feature: `add-duration-vital` }),
            o.addDurationVital({
              id: N(),
              name: G(e),
              type: se.DURATION,
              startClocks: f(t.startTime),
              duration: t.duration,
              context: G(t?.context),
              description: G(t?.description),
              handlingStack: n,
            }));
        });
      },
      startDurationVital: (e, t) => {
        let n = Gn(`vital`);
        it(() => {
          (J({ feature: `start-duration-vital` }),
            o.startDurationVital(G(e), {
              vitalKey: t?.vitalKey,
              context: G(t?.context),
              description: G(t?.description),
              handlingStack: n,
            }));
        });
      },
      stopDurationVital: O((e, t) => {
        (J({ feature: `stop-duration-vital` }),
          o.stopDurationVital(G(e), {
            vitalKey: t?.vitalKey,
            context: G(t?.context),
            description: G(t?.description),
          }));
      }),
      startOperation: u,
      succeedOperation: d,
      failOperation: p,
      startFeatureOperation: u,
      succeedFeatureOperation: d,
      failFeatureOperation: p,
      DEFAULT_TRACKED_RESOURCE_HEADERS: Hl,
    });
  return m;
}
function j_(e, t) {
  return {
    ...e,
    init: (e) => {
      Ma(`DD_RUM`, e);
    },
    getInternalContext: t.getInternalContext,
    stopSession: t.stopSession,
    getViewContext: t.getViewContext,
    globalContext: t.globalContext,
    userContext: t.userContext,
    accountContext: t.accountContext,
  };
}
function M_() {
  return (M_ = e(() => {
    (C(),
      Gl(),
      Kl(),
      k_(),
      C_(),
      x(),
      Me(),
      _c(),
      oa(),
      A(),
      Jn(),
      Di(),
      dt(),
      dc(),
      Na(),
      P(),
      ja(),
      wr(),
      Yc());
  }))();
}
function N_() {
  return (N_ = e(() => {
    (C(),
      Gl(),
      Kl(),
      Zl(),
      eu(),
      xu(),
      zu(),
      hd(),
      Dd(),
      Fd(),
      Rd(),
      C_(),
      M_(),
      t(),
      n());
  }))();
}
export {
  ja as $,
  yt as $t,
  wu as A,
  sr as At,
  el as B,
  B as Bt,
  dd as C,
  x as Cn,
  Rr as Ct,
  Du as D,
  Mr as Dt,
  zu as E,
  Or as Et,
  Ql as F,
  W as Ft,
  ro as G,
  Yt as Gt,
  Ks as H,
  R as Ht,
  eu as I,
  tr as It,
  no as J,
  bt as Jt,
  so as K,
  F as Kt,
  Xl as L,
  Yn as Lt,
  Eu as M,
  U as Mt,
  xu as N,
  H as Nt,
  Ou as O,
  mr as Ot,
  _u as P,
  nr as Pt,
  Aa as Q,
  mt as Qt,
  Zl as R,
  er as Rt,
  ud as S,
  a as Sn,
  Fr as St,
  Lu as T,
  Nr as Tt,
  ys as U,
  z as Ut,
  Js as V,
  Sn as Vt,
  bs as W,
  L as Wt,
  Ka as X,
  ht as Xt,
  $a as Y,
  Tt as Yt,
  Za as Z,
  pt as Zt,
  _d as _,
  v as _n,
  _i as _t,
  Id as a,
  E as an,
  Xi as at,
  pd as b,
  l as bn,
  Vr as bt,
  jd as c,
  Ze as cn,
  q as ct,
  kd as d,
  Pe as dn,
  xi as dt,
  j as en,
  ca as et,
  Ad as f,
  ze as fn,
  bi as ft,
  Dd as g,
  C as gn,
  di as gt,
  Cd as h,
  se as hn,
  pi as ht,
  Ld as i,
  k as in,
  Ji as it,
  Tu as j,
  dr as jt,
  Au as k,
  fr as kt,
  Fd as l,
  w as ln,
  Ti as lt,
  vd as m,
  re as mn,
  fi as mt,
  M_ as n,
  A as nn,
  ta as nt,
  Rd as o,
  D as on,
  oa as ot,
  gd as p,
  S as pn,
  gi as pt,
  Qa as q,
  St as qt,
  A_ as r,
  O as rn,
  qi as rt,
  Nd as s,
  Je as sn,
  K as st,
  N_ as t,
  M as tn,
  pa as tt,
  Od as u,
  T as un,
  Ci as ut,
  bd as v,
  s as vn,
  ii as vt,
  hd as w,
  i as wn,
  Pr as wt,
  $ as x,
  u as xn,
  Hr as xt,
  yd as y,
  g as yn,
  ui as yt,
  $c as z,
  V as zt,
};
//# sourceMappingURL=esm-3e2ce6e31ba0.js.map
