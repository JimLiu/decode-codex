const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./native-code-execution-sandbox-a55953bc1085.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./connect-code-execution-sandbox-7eb559c3a23c.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $un as r,
  BPt as i,
  Bdn as a,
  D6 as o,
  DCt as s,
  GJt as c,
  GS as l,
  H7t as u,
  Hdn as d,
  KJt as f,
  KS as p,
  Ldn as m,
  ME as h,
  Nin as g,
  OCt as _,
  Oin as v,
  PE as y,
  QT as b,
  Qun as x,
  R7 as S,
  Rdn as C,
  Rin as w,
  Ry as T,
  US as E,
  Uz as D,
  V0t as O,
  Vht as k,
  WS as ee,
  XT as A,
  YS as j,
  ZRt as M,
  ZS as te,
  _qt as N,
  aqt as P,
  cdn as F,
  cfn as I,
  eC as ne,
  eln as L,
  f7t as re,
  ikt as ie,
  ldn as ae,
  lkt as oe,
  m7t as se,
  mkt as ce,
  njt as le,
  sfn as R,
  tC as ue,
  udn as de,
  vYt as fe,
  vtt as pe,
  y7t as me,
  yet as he,
  zPt as ge,
  zy as _e,
} from "./app-shared-122c56612a72.js";
import {
  BAn as ve,
  avn as ye,
  ivn as be,
  n3t as xe,
  p8t as Se,
  zAn as z,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Ce,
  t as we,
} from "./connect-code-execution-sandbox-7eb559c3a23c.js";
import {
  n as Te,
  t as Ee,
} from "./code-execution-account-policy-998131fa621e.js";
import { n as De, t as B } from "./ansi-block-52df2c23f06a.js";
var Oe, V, H;
function U() {
  return (U = e(() => {
    ((Oe = [
      `https://cdn.jsdelivr.net`,
      `https://cdn.tailwindcss.com`,
      `https://esm.sh`,
      `https://unpkg.com`,
      `https://pypi.org`,
      `https://files.pythonhosted.org`,
    ]),
      (V = (function (e) {
        return (
          (e.LOG = `log`),
          (e.RUN_START = `run_start`),
          (e.ENVIRONMENT_STATUS = `environment_status`),
          (e.OUTPUT = `output`),
          (e.ERROR = `error`),
          (e.RUN_COMPLETE = `run_complete`),
          e
        );
      })({})),
      (H = (function (e) {
        return (
          (e[(e.INITIALIZING = 0)] = `INITIALIZING`),
          (e[(e.INSTALLING_PACKAGES = 1)] = `INSTALLING_PACKAGES`),
          (e[(e.RUNNING_CODE = 2)] = `RUNNING_CODE`),
          e
        );
      })({})));
  }))();
}
function ke({
  disableNetworkRequests: e,
  domains: t,
  additionalResourceDomains: n = [],
  unsafeAllowAllNetworkRequests: r,
}) {
  return e
    ? {
        disableNetworkRequests: !0,
        resourceDomains: [],
        connectDomains: [],
        isTrusted: !1,
      }
    : r
      ? null
      : { connectDomains: t, resourceDomains: [...t, ...n], isTrusted: !1 };
}
function Ae(e) {
  return je.has(e) ? null : new URL(e).origin;
}
var je;
function Me() {
  return (Me = e(() => {
    je = new Set([
      `blob`,
      `c`,
      `cid`,
      `data`,
      `eval`,
      `filesystem`,
      `inline`,
      `trusted-types-policy`,
      `trusted-types-sink`,
      `wasm-eval`,
    ]);
  }))();
}
function Ne({ origin: e, isStaging: t = !1 } = {}) {
  return `${e ?? (t ? `https://staging-web-sandbox.oaiusercontent.com` : `https://web-sandbox.oaiusercontent.com`)}?${t ? `unsafeSkipTargetOriginCheck=true` : ``}`;
}
function Pe() {
  return (Pe = e(() => {
    U();
  }))();
}
function Fe(e) {
  let t = (0, Ie.c)(34),
    {
      className: n,
      disabled: r,
      isRunning: i,
      isShowingOutput: a,
      showTooltip: s,
      onClick: c,
    } = e,
    l = s !== void 0 && s,
    u = w(),
    d;
  t[0] !== u || t[1] !== i
    ? ((d = i
        ? u.formatMessage({
            id: `chatgpt.codeExecution.stop`,
            defaultMessage: `Stop running code`,
            description: `Accessible label for the Python code block header button that stops execution and returns to the source code`,
          })
        : u.formatMessage({
            id: `chatgpt.codeBlocks.run.ariaLabel`,
            defaultMessage: `Run code`,
            description: `Accessible label and tooltip for a button that executes a Python code block in an isolated sandbox and displays its output`,
          })),
      (t[0] = u),
      (t[1] = i),
      (t[2] = d))
    : (d = t[2]);
  let f = d;
  if (a && !i) {
    let e;
    (t[3] === u
      ? (e = t[4])
      : ((e = u.formatMessage({
          id: `chatgpt.codeExecution.viewCode.ariaLabel`,
          defaultMessage: `Show code`,
          description: `Accessible label for the Python code block header button that returns from completed or failed execution output to the source code`,
        })),
        (t[3] = u),
        (t[4] = e)),
      (f = e));
  }
  let p = !l,
    m;
  t[5] === i
    ? (m = t[6])
    : ((m = i ? (0, W.jsx)(he, {}) : null), (t[5] = i), (t[6] = m));
  let _;
  t[7] !== i || t[8] !== a
    ? ((_ = !i && a ? (0, W.jsx)(o, {}) : null),
      (t[7] = i),
      (t[8] = a),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] === a
    ? (v = t[11])
    : ((v = a ? null : (0, W.jsx)(S, {})), (t[10] = a), (t[11] = v));
  let y;
  t[12] === i
    ? (y = t[13])
    : ((y = i
        ? (0, W.jsx)(g, {
            id: `chatgpt.codeExecution.stopButton`,
            defaultMessage: `Stop`,
            description: `Short label in a Python code block header that stops execution and returns to the source code`,
          })
        : null),
      (t[12] = i),
      (t[13] = y));
  let b;
  t[14] !== i || t[15] !== a
    ? ((b =
        !i && a
          ? (0, W.jsx)(g, {
              id: `chatgpt.codeExecution.viewCode.button`,
              defaultMessage: `Code`,
              description: `Short label in a Python code block header that returns from completed or failed execution output to the source code`,
            })
          : null),
      (t[14] = i),
      (t[15] = a),
      (t[16] = b))
    : (b = t[16]);
  let x;
  t[17] === a
    ? (x = t[18])
    : ((x = a
        ? null
        : (0, W.jsx)(g, {
            id: `chatgpt.codeBlocks.run.button`,
            defaultMessage: `Run`,
            description: `Short button label in a Python code block header that runs the code in an isolated sandbox and displays its output`,
          })),
      (t[17] = a),
      (t[18] = x));
  let C;
  t[19] !== n ||
  t[20] !== r ||
  t[21] !== f ||
  t[22] !== c ||
  t[23] !== m ||
  t[24] !== _ ||
  t[25] !== v ||
  t[26] !== y ||
  t[27] !== b ||
  t[28] !== x
    ? ((C = (0, W.jsxs)(h, {
        className: n,
        "aria-label": f,
        color: `outlineGhost`,
        disabled: r,
        size: `dialog`,
        onClick: c,
        children: [m, _, v, y, b, x],
      })),
      (t[19] = n),
      (t[20] = r),
      (t[21] = f),
      (t[22] = c),
      (t[23] = m),
      (t[24] = _),
      (t[25] = v),
      (t[26] = y),
      (t[27] = b),
      (t[28] = x),
      (t[29] = C))
    : (C = t[29]);
  let T;
  return (
    t[30] !== f || t[31] !== C || t[32] !== p
      ? ((T = (0, W.jsx)(A, { disabled: p, tooltipContent: f, children: C })),
        (t[30] = f),
        (t[31] = C),
        (t[32] = p),
        (t[33] = T))
      : (T = t[33]),
    T
  );
}
var Ie, W;
function Le() {
  return (Le = e(() => {
    ((Ie = R()), v(), y(), pe(), b(), (W = L()));
  }))();
}
async function Re(e, t) {
  let n = e.get(ie),
    r = e.get(oe);
  if (n == null || r == null) return { status: `unavailable` };
  try {
    await Promise.all([
      e.query.getOrFetch(le, n),
      N(),
      e.when((e) => e.get(K) !== void 0),
    ]);
  } catch {
    return { status: `error` };
  }
  return e.get(ie) !== n || e.get(oe) !== r
    ? { status: `unavailable` }
    : G(e, t);
}
function G(e, t) {
  let n = e.get(Ee);
  if (n.status !== `allowed`) return n;
  let r =
      n.networkAccessEnabled &&
      !t.shouldBlockExternalEgress &&
      !e.get(be, t.conversationId),
    i = Math.max(e.get(We), Date.now()),
    a = Object.values(Ve(e))
      .filter(
        (e) =>
          e.accountId === n.accountId &&
          e.userId === n.userId &&
          e.expiresAt > i,
      )
      .map((e) => e.origin);
  return {
    ...n,
    conversationId: t.conversationId,
    networkAccessEnabled: r,
    csp: ke({ disableNetworkRequests: !r, domains: r ? a : [] }),
  };
}
function ze(e, t, n) {
  let r = e.get(Ee);
  if (
    t.status !== `allowed` ||
    !t.networkAccessEnabled ||
    r.status !== `allowed` ||
    !r.networkAccessEnabled ||
    r.accountId !== t.accountId ||
    r.userId !== t.userId ||
    e.get(be, t.conversationId)
  )
    return !1;
  let i = n.filter((e) => Be(e)?.origin === e);
  if (i.length === 0) return !1;
  let a = Date.now(),
    o = Object.fromEntries(
      Object.entries(Ve(e)).filter(([, e]) => e.expiresAt > a),
    );
  for (let e of i)
    o[JSON.stringify([r.accountId, r.userId, e])] = {
      accountId: r.accountId,
      userId: r.userId,
      origin: e,
      expiresAt: a + He,
    };
  return (e.set(K, o), !0);
}
function Be(e) {
  if (!/^(?:https?|wss?):\/\//i.test(e)) return null;
  try {
    let t = Ae(e);
    return t == null ||
      !/^(?:https?|wss?):\/\//.test(t) ||
      t.includes(`*`) ||
      Oe.some((e) => e === t)
      ? null
      : { url: e, origin: t };
  } catch {
    return null;
  }
}
function Ve(e) {
  let t = Ue.safeParse(e.get(K));
  return t.success ? t.data : {};
}
var He, Ue, K, We;
function Ge() {
  return (Ge = e(() => {
    (Me(),
      U(),
      re(),
      de(),
      ce(),
      D(),
      Te(),
      ye(),
      f(),
      P(),
      s(),
      (He = 7776e6),
      (Ue = a(
        d(),
        C({
          accountId: d().min(1),
          userId: d().min(1),
          origin: d().refine((e) => Be(e)?.origin === e),
          expiresAt: m(),
        }),
      )),
      (K = _(`chatgpt-code-execution-origin-grants`, {})),
      (We = u(
        c,
        () => Date.now(),
        ({ scope: e, set: t }) => {
          let n = Object.values(Ve(e)),
            r,
            i = () => {
              clearTimeout(r);
              let e = Date.now(),
                a = Math.min(
                  ...n.filter((t) => t.expiresAt > e).map((e) => e.expiresAt),
                );
              (a !== 1 / 0 && (r = setTimeout(i, Math.min(a - e, 2147483647))),
                t(e));
            };
          return (
            i(),
            window.addEventListener(`focus`, i),
            window.addEventListener(`pageshow`, i),
            document.addEventListener(`visibilitychange`, i),
            () => {
              (clearTimeout(r),
                window.removeEventListener(`focus`, i),
                window.removeEventListener(`pageshow`, i),
                document.removeEventListener(`visibilitychange`, i));
            }
          );
        },
      )));
  }))();
}
function q(e) {
  return JSON.stringify([
    e.code,
    e.language,
    e.additionalGlobals,
    e.expectReadySignal,
  ]);
}
var Ke, qe, Je;
function Ye() {
  return (Ye = e(() => {
    (Se(),
      Ce(),
      U(),
      Pe(),
      fe(),
      ve(),
      ge(),
      M(),
      F(),
      Ge(),
      r(),
      (Ke = 3e4),
      (qe = new Set([
        `connect-src`,
        `script-src`,
        `script-src-elem`,
        `style-src`,
        `style-src-elem`,
        `img-src`,
        `font-src`,
        `media-src`,
      ])),
      (Je = class {
        options;
        state = {
          isRunning: !1,
          isStopping: !1,
          unavailable: !1,
          previewReady: !1,
          messages: [],
          error: null,
          networkRequests: [],
        };
        listeners = new Set();
        frame = null;
        frameContainer = null;
        connectionController = null;
        client = null;
        policy = { status: `loading` };
        lastRun = null;
        operation = null;
        codeId = null;
        runGeneration = 0;
        cancelStartup = null;
        hasReportedOutcome = !1;
        disposed = !1;
        stopObservingPolicy = null;
        constructor(e) {
          this.options = e;
        }
        getSnapshot = () => this.state;
        getIsRunning = () => this.state.isRunning;
        getIsPreviewReady = () => this.state.previewReady;
        getError = () => this.state.error;
        getHasConsoleErrorOutput = () =>
          this.state.messages.some((e) => e.type === V.ERROR);
        getUnavailable = () => this.state.unavailable;
        getNetworkRequests = () => this.state.networkRequests;
        getPreviewReady(e) {
          return (
            this.state.previewReady &&
            this.operation?.kind === `run` &&
            this.operation.key === q(e)
          );
        }
        subscribe = (e) => (
          this.listeners.add(e),
          () => this.listeners.delete(e)
        );
        ensurePreview(e, t) {
          return this.operation?.kind === `run` &&
            this.operation.key === q(e) &&
            (this.state.isRunning || this.getPreviewReady(e))
            ? this.operation.promise
            : this.run(e, t);
        }
        prepareEnvironment(e, t) {
          if (this.disposed) return Promise.resolve();
          let n = { code: e, language: t },
            r = q(n);
          if (
            this.operation?.kind === `prepare` &&
            this.operation.key === r &&
            !this.state.unavailable &&
            this.state.error == null
          )
            return this.operation.promise;
          let i = ++this.runGeneration;
          (this.cancelStartup?.(), (this.lastRun = null));
          let a = this.prepare(n, i);
          return (
            (this.operation = {
              kind: `prepare`,
              input: n,
              key: r,
              promise: a,
            }),
            this.update({
              isRunning: !1,
              isStopping: !1,
              unavailable: !1,
              previewReady: !1,
              messages: [],
              error: null,
              networkRequests: [],
            }),
            a
          );
        }
        run(e, t) {
          if (this.disposed) return Promise.resolve();
          let n = q(e),
            r = ++this.runGeneration;
          (this.cancelStartup?.(),
            (this.lastRun = { input: e, isEdited: t }),
            (this.hasReportedOutcome = !1));
          let a = O(),
            o = setTimeout(() => {
              (this.isCurrentRun(r) &&
                (++this.runGeneration,
                (this.operation = null),
                this.update({
                  isRunning: !1,
                  previewReady: !1,
                  error: this.options.scope.get(i).formatMessage({
                    id: `chatgpt.codeExecution.startupTimedOut`,
                    defaultMessage: `Code execution timed out while starting, please try again`,
                    description: `Console error when a code run receives no response within thirty seconds of starting; the user can press Run again to retry`,
                  }),
                }),
                this.reportOutcome(!0, t, e.language),
                this.releaseFrame()),
                a.resolve(void 0));
            }, Ke),
            s = () => {
              (clearTimeout(o), a.resolve(void 0));
            };
          this.cancelStartup = s;
          let c = Promise.race([
            this.execute(e, t, r, () => clearTimeout(o)),
            a.promise,
          ]).finally(() => {
            (s(), this.cancelStartup === s && (this.cancelStartup = null));
          });
          return (
            (this.operation = { kind: `run`, input: e, key: n, promise: c }),
            this.update({
              isRunning: !0,
              isStopping: !1,
              unavailable: !1,
              previewReady: !1,
              messages: [],
              error: null,
              networkRequests: [],
            }),
            c
          );
        }
        async execute(e, t, n, r) {
          let { scope: i } = this.options;
          try {
            let a = await this.prepareClient(n);
            if (a == null || !this.isCurrentRun(n)) return;
            let { client: o, policy: s } = a;
            i.get(z).count(`web_sandbox`, `${e.language}.eval`, {});
            let c = !1,
              l = !1,
              u = null;
            this.codeId = this.codeId ?? crypto.randomUUID();
            for await (let a of o.api.runUserCode({
              ...e,
              id: this.codeId,
              csp: s.csp,
            })) {
              if (!this.isCurrentRun(n)) return;
              (r(),
                this.update({ messages: [...this.state.messages, a] }),
                a.type === V.ENVIRONMENT_STATUS &&
                  a.status === H.RUNNING_CODE &&
                  (this.update({ previewReady: !0 }),
                  e.language !== `python` &&
                    this.reportOutcome(!1, t, e.language)),
                a.type === V.ERROR &&
                  ((c = !0),
                  (u = a.error.message),
                  i.get(z).count(`web_sandbox`, `${e.language}.error`, {})),
                a.type === V.RUN_COMPLETE &&
                  ((l = !0),
                  (c ||= a.wasFatalError === !0),
                  this.update({
                    isRunning: !1,
                    previewReady: !a.wasFatalError && !a.wasCancelled,
                    error:
                      a.wasFatalError || a.wasCancelled
                        ? (u ?? this.getPreviewFailureMessage())
                        : null,
                  }),
                  a.wasCancelled || this.reportOutcome(c, t, e.language)));
            }
            this.isCurrentRun(n) &&
              (!l &&
                !this.state.previewReady &&
                this.reportOutcome(!0, t, e.language),
              this.update({
                isRunning: !1,
                error:
                  !l && !this.state.previewReady
                    ? (u ?? this.getPreviewFailureMessage())
                    : this.state.error,
              }));
          } catch (r) {
            if (!this.isCurrentRun(n)) return;
            (this.update({
              isRunning: !1,
              previewReady: !1,
              error: r instanceof Error ? r.message : String(r),
            }),
              this.reportOutcome(!0, t, e.language),
              await this.releaseFrame());
          }
        }
        async stop() {
          if (this.disposed) return;
          let e = ++this.runGeneration;
          (this.cancelStartup?.(),
            (this.operation = null),
            this.update({
              isStopping: !0,
              previewReady: !1,
              networkRequests: [],
            }));
          try {
            await this.stopRuntime(e);
          } finally {
            this.isCurrentRun(e) &&
              this.update({
                isRunning: !1,
                isStopping: !1,
                messages: [
                  ...this.state.messages,
                  { type: V.RUN_COMPLETE, duration: null, wasCancelled: !0 },
                ],
              });
          }
        }
        clear = () => {
          this.update({
            messages: [],
            error:
              this.lastRun?.input.language === `python`
                ? null
                : this.state.error,
          });
        };
        denyNetwork = () => {
          this.update({ networkRequests: [] });
        };
        async approveNetwork(e) {
          let t = this.lastRun;
          if (
            this.disposed ||
            t == null ||
            !ze(this.options.scope, this.policy, e)
          ) {
            this.denyNetwork();
            return;
          }
          (await this.stop(), await this.run(t.input, t.isEdited));
        }
        async dispose() {
          this.disposed ||
            ((this.operation = null),
            this.update({
              isRunning: !1,
              isStopping: !1,
              previewReady: !1,
              networkRequests: [],
            }),
            (this.disposed = !0),
            ++this.runGeneration,
            this.cancelStartup?.(),
            this.stopObservingPolicy?.(),
            (this.stopObservingPolicy = null),
            await this.releaseFrame(),
            this.listeners.clear());
        }
        setFrameContainer = (e) => {
          e != null &&
            e !== this.frameContainer &&
            ((this.frameContainer = e),
            this.frame != null &&
              (++this.runGeneration,
              this.cancelStartup?.(),
              (this.operation = null),
              this.releaseFrame(!1),
              this.update({
                isRunning: !1,
                isStopping: !1,
                previewReady: !1,
                networkRequests: [],
              })));
        };
        focus = () => {
          this.frame?.focus();
        };
        captureScreenshotDataUrl = async () =>
          (await this.client?.api.screenshot())?.imageBase64 ?? null;
        async prepare(e, t) {
          try {
            let n = await this.prepareClient(t);
            if (n == null || !this.isCurrentRun(t)) return;
            ((this.codeId = this.codeId ?? crypto.randomUUID()),
              await n.client.api.prepareEnvironment({ ...e, id: this.codeId }));
          } catch (e) {
            if (!this.isCurrentRun(t)) return;
            (this.update({ error: e instanceof Error ? e.message : String(e) }),
              await this.releaseFrame());
          }
        }
        async prepareClient(e) {
          if ((await this.stopRuntime(e), !this.isCurrentRun(e))) return null;
          let { scope: t, turnContext: n } = this.options,
            r = await Re(t, n);
          if (!this.isCurrentRun(e)) return null;
          if (r.status !== `allowed`)
            return (this.update({ isRunning: !1, unavailable: !0 }), null);
          if (
            this.client != null &&
            this.policy.status === `allowed` &&
            (this.policy.accountId !== r.accountId ||
              this.policy.userId !== r.userId ||
              JSON.stringify(this.policy.csp) !== JSON.stringify(r.csp))
          ) {
            if ((await this.releaseFrame(!1), !this.isCurrentRun(e)))
              return null;
            if (((r = G(t, n)), r.status !== `allowed`))
              return (this.update({ isRunning: !1, unavailable: !0 }), null);
          }
          if (((this.policy = r), this.stopObservingPolicy == null)) {
            let r = t.watch((e) => {
              let t = G(e, n);
              if (
                t.status !== `allowed` ||
                this.policy.status !== `allowed` ||
                t.accountId !== this.policy.accountId ||
                t.userId !== this.policy.userId
              ) {
                (this.update({ unavailable: !0 }), this.dispose());
                return;
              }
              if (
                (this.policy.networkAccessEnabled && !t.networkAccessEnabled) ||
                this.policy.csp?.connectDomains?.some(
                  (e) => !t.csp?.connectDomains?.includes(e),
                ) ||
                this.policy.csp?.resourceDomains?.some(
                  (e) => !t.csp?.resourceDomains?.includes(e),
                )
              ) {
                let e =
                  this.state.isRunning ||
                  (this.state.previewReady &&
                    this.lastRun?.input.language !== `python`)
                    ? this.lastRun
                    : null;
                this.policy = t;
                let n = ++this.runGeneration;
                (this.cancelStartup?.(), (this.operation = null));
                let r = this.releaseFrame(!1);
                (this.update({
                  isRunning: !1,
                  isStopping: !1,
                  previewReady: !1,
                  networkRequests: [],
                }),
                  r.then(() => {
                    if (e != null && this.isCurrentRun(n))
                      return this.run(e.input, e.isEdited);
                  }));
              }
            });
            if (!this.isCurrentRun(e)) return (r(), null);
            this.stopObservingPolicy = r;
          }
          let i = await this.connect(
            JSON.stringify([
              r.accountId,
              r.userId,
              n.hostId,
              n.browserConversationId ?? n.conversationId,
            ]),
          );
          return this.isCurrentRun(e)
            ? i == null
              ? (this.update({ isRunning: !1, unavailable: !0 }), null)
              : { client: i, policy: r }
            : null;
        }
        async stopRuntime(e) {
          let t = this.client;
          if (t != null)
            try {
              await t.api.stop.withOptions({
                signal: AbortSignal.timeout(1e3),
              })();
            } catch {
              this.isCurrentRun(e) &&
                this.client === t &&
                (await this.releaseFrame(!1));
            }
          else this.connectionController != null && (await this.releaseFrame());
        }
        async connect(e) {
          if (this.client != null) return this.client;
          let t = new AbortController();
          this.connectionController = t;
          let { signal: n } = t,
            r = (
              await x(
                async () => {
                  let { connectNativeCodeExecutionSandbox: e } = await import(
                    `./native-code-execution-sandbox-a55953bc1085.js`
                  );
                  return { connectNativeCodeExecutionSandbox: e };
                },
                __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
                import.meta.url,
              )
            ).connectNativeCodeExecutionSandbox;
          n.throwIfAborted();
          let i = new URL(`https://chatgpt.com/backend-api`).hostname,
            a = new URL(
              Ne({
                isStaging:
                  i === `chatgpt-staging.com` ||
                  i.endsWith(`.chatgpt-staging.com`),
              }),
            );
          a.hostname = `codex-code-execution-${k(e)}.${a.hostname}`;
          let o,
            s = {
              sendInstrument: (e) => {
                this.frame === o && this.sendInstrument(e);
              },
              notifyEnvironmentError: (e) => {
                this.disposed ||
                  this.frame !== o ||
                  this.state.isStopping ||
                  (this.options.scope
                    .get(z)
                    .count(
                      `web_sandbox`,
                      `${this.operation?.input.language ?? `html`}.environment_error`,
                      {},
                    ),
                  ++this.runGeneration,
                  this.cancelStartup?.(),
                  this.update({
                    isRunning: !1,
                    previewReady: !1,
                    error: e.message,
                  }),
                  this.lastRun != null &&
                    this.reportOutcome(
                      !0,
                      this.lastRun.isEdited,
                      this.lastRun.input.language,
                    ),
                  this.releaseFrame());
              },
              notifySecurityPolicyViolation: (e) => {
                if (
                  this.disposed ||
                  this.frame !== o ||
                  this.state.isStopping ||
                  this.policy.status !== `allowed` ||
                  !this.policy.networkAccessEnabled ||
                  !qe.has(e.effectiveDirective)
                )
                  return;
                let t = Be(e.blockedURI);
                t != null &&
                  !this.state.networkRequests.some(
                    ({ origin: e }) => e === t.origin,
                  ) &&
                  this.update({
                    networkRequests: [...this.state.networkRequests, t],
                  });
              },
            },
            c;
          if (r != null)
            ((o = document.createElement(`webview`)),
              (c = r({ webview: o, sourceUrl: a.href, host: s, signal: n })));
          else {
            let e = document.createElement(`iframe`);
            ((e.referrerPolicy = `no-referrer`),
              e.setAttribute(`sandbox`, `allow-scripts allow-same-origin`),
              (e.src = a.href),
              (o = e),
              (c = we({ iframe: e, origin: a.origin, host: s, signal: n })));
          }
          ((o.hidden = this.frameContainer == null),
            o.setAttribute(`title`, this.options.title),
            (o.className = `h-full w-full border-0`),
            this.frameContainer ?? o.setAttribute(`aria-hidden`, `true`),
            (this.frame = o),
            (this.frameContainer ?? document.body).append(o));
          let l = await c;
          return l == null
            ? (this.frame === o && (await this.releaseFrame(!1)), null)
            : (this.frame === o && !this.disposed
                ? (this.client = l)
                : l.dispose(),
              l);
        }
        async releaseFrame(e = !0) {
          let t = this.frame,
            n = this.connectionController,
            r = this.client;
          if (
            ((this.frame = null),
            (this.connectionController = null),
            (this.client = null),
            r != null)
          )
            try {
              e &&
                (await r.api.stop.withOptions({
                  signal: AbortSignal.timeout(1e3),
                })());
            } catch {
            } finally {
              r.dispose();
            }
          (n?.abort(), t?.remove());
        }
        isCurrentRun(e) {
          return !this.disposed && this.runGeneration === e;
        }
        getPreviewFailureMessage() {
          return this.options.scope.get(i).formatMessage({
            id: `chatgpt.codeExecution.preview.failed`,
            defaultMessage: `Preview could not be loaded`,
            description: `Error shown when code execution ends before a preview is ready without a more specific error message`,
          });
        }
        update(e) {
          if (!this.disposed) {
            this.state = { ...this.state, ...e };
            for (let e of this.listeners) e();
          }
        }
        reportOutcome(e, n, r) {
          if (this.hasReportedOutcome) return;
          this.hasReportedOutcome = !0;
          let { scope: i, turnContext: a } = this.options,
            o = r === `python` ? `run` : `preview`;
          (i.get(z).count(`code_blocks`, `chatgpt_code_block.${o}.outcome`, {
            outcome: e ? `failure` : `success`,
            language: r,
            is_edited: String(n),
          }),
            e &&
              t(i, xe, {
                conversationId: a.conversationId,
                messageId: a.messageId,
                codeBlockLanguage: r,
                operation: o,
                isEdited: n,
              }));
        }
        sendInstrument(e) {
          if (!this.disposed) {
            if (e.type === `count` || e.type === `hist`) {
              let t = Object.fromEntries(
                  e.tags?.map(({ key: e, value: t }) => [e, t]) ?? [],
                ),
                n = this.options.scope.get(z);
              e.type === `count`
                ? n.count(`web_sandbox`, e.label, t, e.count)
                : n.hist(`web_sandbox`, e.label, t, e.value);
            } else
              e.type === `error` &&
                ae.debug(`Code execution sandbox error`, {
                  safe: {},
                  sensitive: { instrument: e },
                });
          }
        }
      }));
  }))();
}
function Xe(e) {
  let t = (0, Y.c)(20),
    { error: n, isRunning: r, messages: i } = e,
    a = w(),
    o = i.length === 0 && n == null,
    s;
  if (t[0] !== n || t[1] !== i) {
    let e;
    (t[3] === n
      ? (e = t[4])
      : ((e = (e) => e.type === V.ERROR && e.error.message === n),
        (t[3] = n),
        (t[4] = e)),
      (s = i.some(e)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = s));
  } else s = t[2];
  let c = s,
    l;
  t[5] === a
    ? (l = t[6])
    : ((l = a.formatMessage({
        id: `chatgpt.codeExecution.console.title`,
        defaultMessage: `Console`,
        description: `Accessible label for the output of a code block run`,
      })),
      (t[5] = a),
      (t[6] = l));
  let u;
  t[7] !== o || t[8] !== r
    ? ((u = o
        ? (0, X.jsx)(J, {
            children: r
              ? (0, X.jsx)(g, {
                  id: `chatgpt.codeExecution.console.inProgress`,
                  defaultMessage: `Run in progress`,
                  description: `Console placeholder while code is running and no output is displayed yet`,
                })
              : (0, X.jsx)(g, {
                  id: `chatgpt.codeExecution.console.empty`,
                  defaultMessage: `No output`,
                  description: `Console placeholder before a code run or after its output has been cleared`,
                }),
          })
        : null),
      (t[7] = o),
      (t[8] = r),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] === i ? (d = t[11]) : ((d = i.map(Ze)), (t[10] = i), (t[11] = d));
  let f;
  t[12] !== n || t[13] !== c
    ? ((f =
        n != null && !c
          ? (0, X.jsx)(`span`, {
              className: `text-danger`,
              children: (0, X.jsx)(B, { children: n }),
            })
          : null),
      (t[12] = n),
      (t[13] = c),
      (t[14] = f))
    : (f = t[14]);
  let p;
  return (
    t[15] !== l || t[16] !== u || t[17] !== d || t[18] !== f
      ? ((p = (0, X.jsxs)(`div`, {
          className: `flex min-w-0 flex-col bg-surface-elevated px-4 py-3 font-code text-size-code break-words whitespace-pre-wrap text-default select-text md:px-5`,
          "aria-label": l,
          "aria-live": `polite`,
          "aria-relevant": `additions text`,
          "data-markdown-copy": `code-block`,
          dir: `ltr`,
          role: `log`,
          children: [u, d, f],
        })),
        (t[15] = l),
        (t[16] = u),
        (t[17] = d),
        (t[18] = f),
        (t[19] = p))
      : (p = t[19]),
    p
  );
}
function Ze(e, t) {
  return (0, X.jsx)(Qe, { message: e }, t);
}
function J(e) {
  let t = (0, Y.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, X.jsx)(`span`, { className: `text-tertiary`, children: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Qe(e) {
  let t = (0, Y.c)(33),
    { message: n } = e,
    r = w();
  switch (n.type) {
    case V.RUN_START: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(J, {
              children: (0, X.jsx)(g, {
                id: `chatgpt.codeExecution.console.started`,
                defaultMessage: `Run started`,
                description: `Console entry when a code block begins execution`,
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case V.ENVIRONMENT_STATUS: {
      let e = null;
      if (n.status === H.INITIALIZING) {
        let n;
        (t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, X.jsx)(g, {
              id: `chatgpt.codeExecution.console.initializing`,
              defaultMessage: `Initializing environment`,
              description: `Console progress entry while the code execution environment is starting`,
            })),
            (t[1] = n))
          : (n = t[1]),
          (e = n));
      } else if (n.status === H.INSTALLING_PACKAGES) {
        let n;
        (t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, X.jsx)(g, {
              id: `chatgpt.codeExecution.console.installing`,
              defaultMessage: `Installing packages`,
              description: `Console progress entry while packages required by the code are being installed`,
            })),
            (t[2] = n))
          : (n = t[2]),
          (e = n));
      } else if (n.status === H.RUNNING_CODE) {
        let n;
        (t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, X.jsx)(g, {
              id: `chatgpt.codeExecution.console.running`,
              defaultMessage: `Running code`,
              description: `Console progress entry when the environment starts running the user's code`,
            })),
            (t[3] = n))
          : (n = t[3]),
          (e = n));
      }
      let r;
      return (
        t[4] === e
          ? (r = t[5])
          : ((r = (0, X.jsx)(J, { children: e })), (t[4] = e), (t[5] = r)),
        r
      );
    }
    case V.LOG: {
      let e = n.level === `warn` ? `text-warning` : void 0,
        r;
      t[6] === n.log
        ? (r = t[7])
        : ((r = typeof n.log == `string` ? n.log : n.log.map($e).join(` `)),
          (t[6] = n.log),
          (t[7] = r));
      let i;
      t[8] === r
        ? (i = t[9])
        : ((i = (0, X.jsx)(B, { children: r })), (t[8] = r), (t[9] = i));
      let a;
      return (
        t[10] !== e || t[11] !== i
          ? ((a = (0, X.jsx)(`span`, { className: e, children: i })),
            (t[10] = e),
            (t[11] = i),
            (t[12] = a))
          : (a = t[12]),
        a
      );
    }
    case V.OUTPUT: {
      let e;
      t[13] === n.output
        ? (e = t[14])
        : ((e = et.safeParse(n.output)), (t[13] = n.output), (t[14] = e));
      let i = e,
        a;
      return (
        t[15] !== i.data ||
        t[16] !== i.success ||
        t[17] !== r ||
        t[18] !== n.output
          ? ((a = i.success
              ? (0, X.jsx)(`img`, {
                  className: `h-auto max-h-72 w-auto max-w-full shrink-0 self-start rounded-xl border border-default`,
                  alt: r.formatMessage({
                    id: `chatgpt.codeExecution.console.image`,
                    defaultMessage: `Image produced by the code`,
                    description: `Alternative text for a PNG image such as a Matplotlib chart produced by a Python code block`,
                  }),
                  src: i.data,
                })
              : (0, X.jsx)(B, { children: $e(n.output) })),
            (t[15] = i.data),
            (t[16] = i.success),
            (t[17] = r),
            (t[18] = n.output),
            (t[19] = a))
          : (a = t[19]),
        a
      );
    }
    case V.ERROR: {
      let e =
          n.error.name == null
            ? n.error.message
            : `${n.error.name}: ${n.error.message}`,
        r;
      if (t[20] !== n.error.message || t[21] !== n.error.stack || t[22] !== e) {
        let i;
        (t[24] !== n.error.message || t[25] !== e
          ? ((i = (t) => t !== e && t !== n.error.message),
            (t[24] = n.error.message),
            (t[25] = e),
            (t[26] = i))
          : (i = t[26]),
          (r = [...n.error.stack.filter(i), e]),
          (t[20] = n.error.message),
          (t[21] = n.error.stack),
          (t[22] = e),
          (t[23] = r));
      } else r = t[23];
      let i = r.join(`
`),
        a;
      return (
        t[27] === i
          ? (a = t[28])
          : ((a = (0, X.jsx)(`span`, {
              className: `text-danger`,
              children: (0, X.jsx)(B, { children: i }),
            })),
            (t[27] = i),
            (t[28] = a)),
        a
      );
    }
    case V.RUN_COMPLETE: {
      let e = `completed`;
      n.wasCancelled ? (e = `stopped`) : n.wasFatalError && (e = `failed`);
      let r = n.duration ?? 0,
        i = n.duration != null,
        a;
      return (
        t[29] !== e || t[30] !== r || t[31] !== i
          ? ((a = (0, X.jsx)(J, {
              children: (0, X.jsx)(g, {
                id: `chatgpt.codeExecution.console.completedMilliseconds`,
                defaultMessage: `{status, select, stopped {Run stopped} failed {Run failed} other {Run completed}}{hasDuration, select, true { in {duration, number, ::.000}ms} other {}}`,
                description: `Console entry after a code run ends, with its elapsed duration in milliseconds rounded to three decimal places when available; status distinguishes completion, cancellation, and failure`,
                values: { duration: r, hasDuration: i, status: e },
              }),
            })),
            (t[29] = e),
            (t[30] = r),
            (t[31] = i),
            (t[32] = a))
          : (a = t[32]),
        a
      );
    }
  }
}
function $e(e) {
  if (typeof e == `string`) return e;
  try {
    return JSON.stringify(e, null, 2) ?? String(e);
  } catch {
    return String(e);
  }
}
var Y, X, et;
function tt() {
  return (tt = e(() => {
    ((Y = R()),
      U(),
      v(),
      de(),
      De(),
      (X = L()),
      (et = d().regex(
        /^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]*={0,2}$/,
      )));
  }))();
}
function nt(e) {
  let t = (0, it.c)(41),
    { requests: r, onApprove: i, onDeny: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = []), (t[0] = o))
    : (o = t[0]);
  let [s, c] = (0, at.useState)(o),
    u;
  if (t[1] !== r || t[2] !== s) {
    let e;
    (t[4] === s
      ? (e = t[5])
      : ((e = (e) => !s.includes(e.origin)), (t[4] = s), (t[5] = e)),
      (u = r.filter(e).map(rt)),
      (t[1] = r),
      (t[2] = s),
      (t[3] = u));
  } else u = t[3];
  let d = u,
    f;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Z.jsx)(g, {
        id: `chatgpt.codeExecution.networkApproval.title`,
        defaultMessage: `Allow network access?`,
        description: `Title of the dialog asking whether running code can contact additional websites`,
      })),
      (t[6] = f))
    : (f = t[6]);
  let m = f,
    _;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Z.jsx)(g, {
        id: `chatgpt.codeExecution.networkApproval.description`,
        defaultMessage: `This code wants to connect to the following websites. Allowing access lets it send data from this run to those websites`,
        description: `Explains the consequence of approving external network requests from code blocks`,
      })),
      (t[7] = _))
    : (_ = t[7]);
  let v = _,
    y;
  t[8] === a
    ? (y = t[9])
    : ((y = (e) => {
        e || a();
      }),
      (t[8] = a),
      (t[9] = y));
  let b;
  t[10] !== i || t[11] !== d
    ? ((b = (e) => {
        (e.preventDefault(), d.length > 0 && i(d));
      }),
      (t[10] = i),
      (t[11] = d),
      (t[12] = b))
    : (b = t[12]);
  let x, S;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Z.jsx)(ne, { className: `sr-only`, children: m })),
      (S = (0, Z.jsx)(n, { className: `sr-only`, children: v })),
      (t[13] = x),
      (t[14] = S))
    : ((x = t[13]), (S = t[14]));
  let C;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, Z.jsx)(p, {
        className: `shrink-0`,
        children: (0, Z.jsx)(l, { title: m, subtitle: v }),
      })),
      (t[15] = C))
    : (C = t[15]);
  let w;
  if (t[16] !== r || t[17] !== s) {
    let e;
    (t[19] !== r.length || t[20] !== s
      ? ((e = (e) =>
          (0, Z.jsxs)(
            `div`,
            {
              className: `rounded-md bg-surface-secondary/92 p-3 text-sm break-all text-secondary`,
              children: [
                r.length > 1
                  ? (0, Z.jsxs)(`label`, {
                      className: `relative flex cursor-interaction items-center justify-between gap-2`,
                      children: [
                        (0, Z.jsx)(`span`, {
                          className: `text-default`,
                          children: e.origin,
                        }),
                        (0, Z.jsx)(T, {
                          checked: !s.includes(e.origin),
                          onCheckedChange: (t) => {
                            c((n) =>
                              t
                                ? n.filter((t) => t !== e.origin)
                                : [...n, e.origin],
                            );
                          },
                        }),
                      ],
                    })
                  : (0, Z.jsx)(`div`, {
                      className: `text-default`,
                      children: e.origin,
                    }),
                (0, Z.jsx)(`div`, {
                  className: `select-text`,
                  children: e.url,
                }),
              ],
            },
            e.origin,
          )),
        (t[19] = r.length),
        (t[20] = s),
        (t[21] = e))
      : (e = t[21]),
      (w = r.map(e)),
      (t[16] = r),
      (t[17] = s),
      (t[18] = w));
  } else w = t[18];
  let D;
  t[22] === w
    ? (D = t[23])
    : ((D = (0, Z.jsx)(p, {
        className: `min-h-0 overflow-y-auto`,
        children: (0, Z.jsx)(`div`, {
          className: `flex flex-col gap-2`,
          children: w,
        }),
      })),
      (t[22] = w),
      (t[23] = D));
  let O;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Z.jsx)(p, {
        className: `shrink-0`,
        children: (0, Z.jsx)(`p`, {
          className: `text-sm text-secondary select-none`,
          children: (0, Z.jsx)(g, {
            id: `chatgpt.codeExecution.networkApproval.duration`,
            defaultMessage: `Your choices apply to this account for 90 days`,
            description: `Explains the lifetime and account scope of website permissions granted to code blocks`,
          }),
        }),
      })),
      (t[24] = O))
    : (O = t[24]);
  let k;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(g, {
        id: `chatgpt.codeExecution.networkApproval.deny`,
        defaultMessage: `Deny all`,
        description: `Declines every pending network request from the running code without remembering the denial`,
      })),
      (t[25] = k))
    : (k = t[25]);
  let A;
  t[26] === a
    ? (A = t[27])
    : ((A = (0, Z.jsx)(h, {
        color: `secondary`,
        onClick: a,
        type: `button`,
        children: k,
      })),
      (t[26] = a),
      (t[27] = A));
  let j = d.length === 0,
    M;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Z.jsx)(g, {
        id: `chatgpt.codeExecution.networkApproval.allow`,
        defaultMessage: `Allow selected`,
        description: `Allows the selected websites and reruns the code block with those network permissions`,
      })),
      (t[28] = M))
    : (M = t[28]);
  let N;
  t[29] === j
    ? (N = t[30])
    : ((N = (0, Z.jsx)(h, { disabled: j, type: `submit`, children: M })),
      (t[29] = j),
      (t[30] = N));
  let P;
  t[31] !== A || t[32] !== N
    ? ((P = (0, Z.jsx)(p, {
        className: `shrink-0`,
        children: (0, Z.jsxs)(ee, { children: [A, N] }),
      })),
      (t[31] = A),
      (t[32] = N),
      (t[33] = P))
    : (P = t[33]);
  let F;
  t[34] !== D || t[35] !== P || t[36] !== b
    ? ((F = (0, Z.jsxs)(E, {
        as: `form`,
        className: `max-h-[calc(100vh-6rem)] min-h-0 overflow-hidden`,
        onSubmit: b,
        children: [x, S, C, D, O, P],
      })),
      (t[34] = D),
      (t[35] = P),
      (t[36] = b),
      (t[37] = F))
    : (F = t[37]);
  let I;
  return (
    t[38] !== F || t[39] !== y
      ? ((I = (0, Z.jsx)(te, {
          open: !0,
          onOpenChange: y,
          size: `compact`,
          children: F,
        })),
        (t[38] = F),
        (t[39] = y),
        (t[40] = I))
      : (I = t[40]),
    I
  );
}
function rt(e) {
  return e.origin;
}
var it, at, Z;
function ot() {
  return (ot = e(() => {
    ((it = R()), (at = I()), v(), y(), _e(), ue(), j(), (Z = L()));
  }))();
}
function st(e) {
  let t = (0, lt.c)(13),
    n = me(Ee),
    r;
  t[0] !== n.accountId ||
  t[1] !== n.status ||
  t[2] !== n.userId ||
  t[3] !== e.codeBlockIndex ||
  t[4] !== e.turnContext.conversationId ||
  t[5] !== e.turnContext.hostId ||
  t[6] !== e.turnContext.messageId ||
  t[7] !== e.turnContext.shouldBlockExternalEgress
    ? ((r = JSON.stringify([
        n.status === `allowed` ? n.accountId : null,
        n.status === `allowed` ? n.userId : null,
        e.turnContext.hostId,
        e.turnContext.conversationId,
        e.turnContext.messageId,
        e.turnContext.shouldBlockExternalEgress,
        e.codeBlockIndex,
      ])),
      (t[0] = n.accountId),
      (t[1] = n.status),
      (t[2] = n.userId),
      (t[3] = e.codeBlockIndex),
      (t[4] = e.turnContext.conversationId),
      (t[5] = e.turnContext.hostId),
      (t[6] = e.turnContext.messageId),
      (t[7] = e.turnContext.shouldBlockExternalEgress),
      (t[8] = r))
    : (r = t[8]);
  let i = e.disabled || n.status !== `allowed`,
    a;
  return (
    t[9] !== e || t[10] !== r || t[11] !== i
      ? ((a = (0, $.jsx)(ct, { ...e, disabled: i }, r)),
        (t[9] = e),
        (t[10] = r),
        (t[11] = i),
        (t[12] = a))
      : (a = t[12]),
    a
  );
}
function ct(e) {
  let t = (0, lt.c)(37),
    {
      code: n,
      disabled: r,
      isEdited: i,
      turnContext: a,
      onRun: o,
      children: s,
    } = e,
    l = se(c),
    u;
  t[0] !== l || t[1] !== a
    ? ((u = () => new Je({ scope: l, turnContext: a, title: `Python` })),
      (t[0] = l),
      (t[1] = a),
      (t[2] = u))
    : (u = t[2]);
  let [d] = (0, Q.useState)(u),
    f = (0, Q.useSyncExternalStore)(d.subscribe, d.getSnapshot, d.getSnapshot),
    [p, m] = (0, Q.useState)(!1),
    h = (0, Q.useRef)(!1),
    g,
    _;
  (t[3] === d
    ? ((g = t[4]), (_ = t[5]))
    : ((g = () => (
        (h.current = !0),
        () => {
          ((h.current = !1),
            queueMicrotask(() => {
              h.current || d.dispose();
            }));
        }
      )),
      (_ = [d]),
      (t[3] = d),
      (t[4] = g),
      (t[5] = _)),
    (0, Q.useEffect)(g, _));
  let v = f.isStopping || (!p && (r || f.unavailable)),
    y = f.isRunning && p,
    b;
  t[6] !== n ||
  t[7] !== i ||
  t[8] !== p ||
  t[9] !== o ||
  t[10] !== d ||
  t[11] !== f.isRunning
    ? ((b = () => {
        if (p) {
          (m(!1), f.isRunning && d.stop());
          return;
        }
        (m(!0), o(), d.run({ code: n, language: `python` }, i));
      }),
      (t[6] = n),
      (t[7] = i),
      (t[8] = p),
      (t[9] = o),
      (t[10] = d),
      (t[11] = f.isRunning),
      (t[12] = b))
    : (b = t[12]);
  let x;
  t[13] !== p || t[14] !== v || t[15] !== y || t[16] !== b
    ? ((x = (0, $.jsx)(Fe, {
        disabled: v,
        isRunning: y,
        isShowingOutput: p,
        onClick: b,
      })),
      (t[13] = p),
      (t[14] = v),
      (t[15] = y),
      (t[16] = b),
      (t[17] = x))
    : (x = t[17]);
  let S;
  t[18] !== p ||
  t[19] !== f.error ||
  t[20] !== f.isRunning ||
  t[21] !== f.messages
    ? ((S = p
        ? (0, $.jsx)(Xe, {
            error: f.error,
            isRunning: f.isRunning,
            messages: f.messages,
          })
        : null),
      (t[18] = p),
      (t[19] = f.error),
      (t[20] = f.isRunning),
      (t[21] = f.messages),
      (t[22] = S))
    : (S = t[22]);
  let C = !r && !f.unavailable,
    w;
  t[23] !== s || t[24] !== x || t[25] !== S || t[26] !== C
    ? ((w = s(x, S, C)),
      (t[23] = s),
      (t[24] = x),
      (t[25] = S),
      (t[26] = C),
      (t[27] = w))
    : (w = t[27]);
  let T;
  t[28] === d
    ? (T = t[29])
    : ((T = (0, $.jsx)(`div`, {
        ref: (e) => d.setFrameContainer(e),
        hidden: !0,
      })),
      (t[28] = d),
      (t[29] = T));
  let E;
  t[30] !== d || t[31] !== f.networkRequests
    ? ((E =
        f.networkRequests.length > 0
          ? (0, $.jsx)(nt, {
              requests: f.networkRequests,
              onApprove: (e) => void d.approveNetwork(e),
              onDeny: d.denyNetwork,
            })
          : null),
      (t[30] = d),
      (t[31] = f.networkRequests),
      (t[32] = E))
    : (E = t[32]);
  let D;
  return (
    t[33] !== w || t[34] !== T || t[35] !== E
      ? ((D = (0, $.jsxs)($.Fragment, { children: [w, T, E] })),
        (t[33] = w),
        (t[34] = T),
        (t[35] = E),
        (t[36] = D))
      : (D = t[36]),
    D
  );
}
var lt, Q, $;
function ut() {
  return (ut = e(() => {
    ((lt = R()), re(), (Q = I()), Te(), f(), Le(), Ye(), tt(), ot(), ($ = L()));
  }))();
}
ut();
export { st as CodeBlockExecution };
//# sourceMappingURL=code-block-execution-c413a14f764d.js.map
