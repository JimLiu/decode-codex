import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as r, eln as i } from "./app-shared-122c56612a72.js";
import {
  $ft as a,
  CRn as o,
  GBn as s,
  HVn as c,
  Jft as l,
  KBn as u,
  LHn as d,
  Nzn as ee,
  PVn as f,
  QRn as te,
  QVn as ne,
  SRn as p,
  UBn as m,
  UVn as re,
  WBn as h,
  XRn as g,
  YRn as ie,
  ZRn as ae,
  ZVn as oe,
  _Rn as _,
  aVn as v,
  bBn as y,
  bHn as se,
  bRn as b,
  cVn as ce,
  dRn as x,
  fzn as S,
  gBn as C,
  gRn as le,
  hBn as ue,
  hRn as de,
  iHn as fe,
  jzn as pe,
  mRn as w,
  oVn as me,
  pRn as he,
  pzn as ge,
  rHn as T,
  sRn as _e,
  sVn as E,
  tUn as D,
  uRn as O,
  xHn as k,
  xRn as A,
  yBn as j,
} from "./app-initial-69cd8dbddec5.js";
var M = n((e, t) => {
  (function (n, r) {
    typeof e == `object` && t !== void 0
      ? r(e)
      : typeof define == `function` && define.amd
        ? define([`exports`], r)
        : r(((n ||= self).lru_map = n.lru_map || {}));
  })(e, function (e) {
    let t = Symbol(`newer`),
      n = Symbol(`older`);
    class r {
      constructor(e, t) {
        (typeof e != `number` && ((t = e), (e = 0)),
          (this.size = 0),
          (this.limit = e),
          (this.oldest = this.newest = void 0),
          (this._keymap = new Map()),
          t && (this.assign(t), e < 1 && (this.limit = this.size)));
      }
      _markEntryAsUsed(e) {
        e !== this.newest &&
          (e[t] &&
            (e === this.oldest && (this.oldest = e[t]), (e[t][n] = e[n])),
          e[n] && (e[n][t] = e[t]),
          (e[t] = void 0),
          (e[n] = this.newest),
          this.newest && (this.newest[t] = e),
          (this.newest = e));
      }
      assign(e) {
        let r,
          a = this.limit || Number.MAX_VALUE;
        this._keymap.clear();
        let o = e[Symbol.iterator]();
        for (let e = o.next(); !e.done; e = o.next()) {
          let o = new i(e.value[0], e.value[1]);
          if (
            (this._keymap.set(o.key, o),
            r ? ((r[t] = o), (o[n] = r)) : (this.oldest = o),
            (r = o),
            a-- == 0)
          )
            throw Error(`overflow`);
        }
        ((this.newest = r), (this.size = this._keymap.size));
      }
      get(e) {
        var t = this._keymap.get(e);
        return t ? (this._markEntryAsUsed(t), t.value) : void 0;
      }
      set(e, r) {
        var a = this._keymap.get(e);
        return a
          ? ((a.value = r), this._markEntryAsUsed(a), this)
          : (this._keymap.set(e, (a = new i(e, r))),
            this.newest
              ? ((this.newest[t] = a), (a[n] = this.newest))
              : (this.oldest = a),
            (this.newest = a),
            ++this.size,
            this.size > this.limit && this.shift(),
            this);
      }
      shift() {
        var e = this.oldest;
        if (e)
          return (
            this.oldest[t]
              ? ((this.oldest = this.oldest[t]), (this.oldest[n] = void 0))
              : ((this.oldest = void 0), (this.newest = void 0)),
            (e[t] = e[n] = void 0),
            this._keymap.delete(e.key),
            --this.size,
            [e.key, e.value]
          );
      }
      find(e) {
        let t = this._keymap.get(e);
        return t ? t.value : void 0;
      }
      has(e) {
        return this._keymap.has(e);
      }
      delete(e) {
        var r = this._keymap.get(e);
        return r
          ? (this._keymap.delete(r.key),
            r[t] && r[n]
              ? ((r[n][t] = r[t]), (r[t][n] = r[n]))
              : r[t]
                ? ((r[t][n] = void 0), (this.oldest = r[t]))
                : r[n]
                  ? ((r[n][t] = void 0), (this.newest = r[n]))
                  : (this.oldest = this.newest = void 0),
            this.size--,
            r.value)
          : void 0;
      }
      clear() {
        ((this.oldest = this.newest = void 0),
          (this.size = 0),
          this._keymap.clear());
      }
      keys() {
        return new o(this.oldest);
      }
      values() {
        return new s(this.oldest);
      }
      entries() {
        return this;
      }
      [Symbol.iterator]() {
        return new a(this.oldest);
      }
      forEach(e, n) {
        typeof n != `object` && (n = this);
        let r = this.oldest;
        for (; r; ) (e.call(n, r.value, r.key, this), (r = r[t]));
      }
      toJSON() {
        for (var e = Array(this.size), n = 0, r = this.oldest; r; )
          ((e[n++] = { key: r.key, value: r.value }), (r = r[t]));
        return e;
      }
      toString() {
        for (var e = ``, n = this.oldest; n; )
          ((e += String(n.key) + `:` + n.value), (n = n[t]), n && (e += ` < `));
        return e;
      }
    }
    e.LRUMap = r;
    function i(e, r) {
      ((this.key = e),
        (this.value = r),
        (this[t] = void 0),
        (this[n] = void 0));
    }
    function a(e) {
      this.entry = e;
    }
    ((a.prototype[Symbol.iterator] = function () {
      return this;
    }),
      (a.prototype.next = function () {
        let e = this.entry;
        return e
          ? ((this.entry = e[t]), { done: !1, value: [e.key, e.value] })
          : { done: !0, value: void 0 };
      }));
    function o(e) {
      this.entry = e;
    }
    ((o.prototype[Symbol.iterator] = function () {
      return this;
    }),
      (o.prototype.next = function () {
        let e = this.entry;
        return e
          ? ((this.entry = e[t]), { done: !1, value: e.key })
          : { done: !0, value: void 0 };
      }));
    function s(e) {
      this.entry = e;
    }
    ((s.prototype[Symbol.iterator] = function () {
      return this;
    }),
      (s.prototype.next = function () {
        let e = this.entry;
        return e
          ? ((this.entry = e[t]), { done: !1, value: e.value })
          : { done: !0, value: void 0 };
      }));
  });
});
function N(e) {
  return e.type === `initialize` || e.type === `file` || e.type === `diff`;
}
function P(e) {
  let t = new Set();
  if (e.type === `initialize` || e.type === `set-render-options`) return [];
  switch (e.type) {
    case `file`:
      t.add(e.request.file.lang ?? s(e.request.file.name));
      break;
    case `diff`:
      (t.add(e.request.diff.lang ?? s(e.request.diff.name)),
        t.add(e.request.diff.lang ?? s(e.request.diff.prevName ?? `-`)));
  }
  return (t.delete(`text`), Array.from(t));
}
function F(e) {
  return e?.type === `file` || e?.type === `diff`;
}
function I(e) {
  return e.instances;
}
function L(e) {
  if (e instanceof Error) return e;
  if (typeof e == `object` && e) {
    if (`error` in e && e.error instanceof Error) return e.error;
    if (`message` in e && typeof e.message == `string`) return Error(e.message);
  }
  return Error(String(e));
}
var R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (D(),
      k(),
      fe(),
      ne(),
      re(),
      ce(),
      me(),
      u(),
      ue(),
      j(),
      ge(),
      ie(),
      ae(),
      o(),
      A(),
      le(),
      de(),
      O(),
      (R = t(M(), 1)),
      (z = Symbol(`IGNORE_RESPONSE`)),
      (B = 1e4),
      (V = class extends Error {
        constructor() {
          super(
            `WorkerPoolManager: operation canceled because the pool terminated`,
          );
        }
      }),
      (H = class extends Error {
        constructor() {
          super(
            `WorkerPoolManager: operation canceled before the task completed`,
          );
        }
      }),
      (U = class {
        options;
        highlighter;
        preferredHighlighter;
        renderOptions;
        renderOptionsRequestVersion = 0;
        renderOptionsVersion = 0;
        initialized = !1;
        workers = [];
        queuedTasks = [];
        queuedTaskByInstance = new Map();
        taskByHighlightKey = new Map();
        activeTaskById = new Map();
        activeRequestByInstance = new Map();
        nextRequestId = 0;
        themeSubscribers = new Set();
        workersFailed = !1;
        statSubscribers = new Set();
        fileCache;
        diffCache;
        _queuedBroadcast;
        lifecycleGeneration = 0;
        constructor(
          e,
          {
            langs: t,
            theme: n = d,
            useTokenTransformer: r = !1,
            lineDiffType: i = `word-alt`,
            maxLineDiffLength: a = 1e3,
            tokenizeMaxLineLength: o = 1e3,
            preferredHighlighter: s = `shiki-js`,
          },
        ) {
          ((this.options = e),
            (this.preferredHighlighter = s),
            (this.renderOptions = {
              theme: n,
              useTokenTransformer: r,
              lineDiffType: i,
              maxLineDiffLength: a,
              tokenizeMaxLineLength: o,
            }),
            (this.fileCache = new R.default.LRUMap(
              e.totalASTLRUCacheSize ?? 100,
            )),
            (this.diffCache = new R.default.LRUMap(
              e.totalASTLRUCacheSize ?? 100,
            )),
            this.queueInitialization(t));
        }
        isWorkingPool() {
          return !this.workersFailed;
        }
        getFileResultCache(e) {
          return e.cacheKey == null ? void 0 : this.fileCache.get(e.cacheKey);
        }
        getDiffResultCache(e) {
          return e.cacheKey == null ? void 0 : this.diffCache.get(e.cacheKey);
        }
        inspectCaches() {
          let { fileCache: e, diffCache: t } = this;
          return { fileCache: e, diffCache: t };
        }
        evictFileFromCache(e) {
          try {
            return this.fileCache.delete(e) !== void 0;
          } finally {
            this.queueBroadcastStateChanges();
          }
        }
        evictDiffFromCache(e) {
          try {
            return this.diffCache.delete(e) !== void 0;
          } finally {
            this.queueBroadcastStateChanges();
          }
        }
        async setRenderOptions({
          theme: e = this.renderOptions.theme ?? d,
          useTokenTransformer: t = this.renderOptions.useTokenTransformer ?? !1,
          lineDiffType: n = this.renderOptions.lineDiffType ?? `word-alt`,
          maxLineDiffLength: r = this.renderOptions.maxLineDiffLength ?? 1e3,
          tokenizeMaxLineLength: i = this.renderOptions.tokenizeMaxLineLength ??
            1e3,
        }) {
          let { lifecycleGeneration: a } = this,
            o = ++this.renderOptionsRequestVersion,
            s = () =>
              this.isCurrentLifecycle(a) &&
              this.renderOptionsRequestVersion === o;
          try {
            let a = {
              theme: e,
              useTokenTransformer: t,
              lineDiffType: n,
              maxLineDiffLength: r,
              tokenizeMaxLineLength: i,
            };
            if (
              (this.isInitialized() || (await this.initialize()),
              !s() || S(a, this.renderOptions))
            )
              return;
            let o = T(e),
              l = [];
            if (
              (f(a.theme, this.renderOptions.theme) ||
                (l = E(o) ? w(o) : await x(o)),
              !s())
            )
              return;
            if (this.highlighter != null) oe(l, this.highlighter);
            else {
              let e = await c({
                themes: o,
                langs: [`text`],
                preferredHighlighter: this.preferredHighlighter,
              });
              if (!s()) return;
              this.highlighter = e;
            }
            let u = this.setRenderOptionsOnWorkers(a, l);
            ((this.renderOptions = a),
              this.renderOptionsVersion++,
              this.diffCache.clear(),
              this.fileCache.clear(),
              this.invalidateRenderTasks());
            for (let e of this.themeSubscribers) e.onThemeChange();
            await u;
          } catch (e) {
            if (e instanceof V || !s()) return;
            throw e;
          }
        }
        getPreferredHighlighter() {
          return this.preferredHighlighter;
        }
        getFileRenderOptions() {
          let {
            tokenizeMaxLineLength: e,
            theme: t,
            useTokenTransformer: n,
          } = this.renderOptions;
          return { theme: t, useTokenTransformer: n, tokenizeMaxLineLength: e };
        }
        getDiffRenderOptions() {
          return { ...this.renderOptions };
        }
        async setRenderOptionsOnWorkers(e, t) {
          if (this.workersFailed) return;
          this.isInitialized() || (await this.initialize());
          let n = [];
          for (let r of this.workers) {
            if (!r.initialized)
              throw (
                console.log({ managedWorker: r }),
                Error(
                  `setRenderOptionsOnWorkers: Somehow we have an uninitialized worker`,
                )
              );
            n.push(
              new Promise((n, i) => {
                let a = this.generateRequestId(),
                  o = {
                    type: `set-render-options`,
                    id: a,
                    request: {
                      type: `set-render-options`,
                      id: a,
                      renderOptions: e,
                      resolvedThemes: t,
                    },
                    resolve: n,
                    reject: i,
                    requestStart: Date.now(),
                  };
                (this.activeTaskById.set(a, o),
                  (r.pendingSetupRequestId = a),
                  r.worker.postMessage(o.request));
              }),
            );
          }
          await Promise.all(n);
        }
        subscribeToThemeChanges(e) {
          return (
            this.themeSubscribers.add(e),
            this.queueBroadcastStateChanges(),
            () => {
              (this.unsubscribeToThemeChanges(e),
                this.queueBroadcastStateChanges());
            }
          );
        }
        unsubscribeToThemeChanges(e) {
          (this.themeSubscribers.delete(e), this.queueBroadcastStateChanges());
        }
        subscribeToStatChanges(e) {
          return (
            this.statSubscribers.add(e),
            e(this.getStats()),
            () => {
              this.statSubscribers.delete(e);
            }
          );
        }
        queueBroadcastStateChanges() {
          this._queuedBroadcast ??= requestAnimationFrame(
            this._broadcastStateChanges,
          );
        }
        _broadcastStateChanges = () => {
          this._queuedBroadcast != null &&
            (cancelAnimationFrame(this._queuedBroadcast),
            (this._queuedBroadcast = void 0));
          let e = this.getStats();
          for (let t of this.statSubscribers) t(e);
        };
        cleanUpTasks(e) {
          this.detachInstanceFromQueuedTasks(e);
          let t = this.activeRequestByInstance.get(e);
          if (t != null) {
            let n = this.activeTaskById.get(t);
            F(n)
              ? (this.detachInstanceFromRenderTask(n, e),
                !n.primeCache &&
                  n.instances.size === 0 &&
                  this.removeActiveTask(n))
              : this.activeTaskById.delete(t);
          }
          (this.activeRequestByInstance.delete(e),
            this.queueBroadcastStateChanges());
        }
        isInitialized() {
          return this.initialized === !0;
        }
        async initialize(e = []) {
          if (this.initialized !== !0) {
            if (this.initialized === !1) {
              let { lifecycleGeneration: t } = this;
              ((this.initialized = new Promise((n, r) => {
                (async () => {
                  try {
                    let r = T(this.renderOptions.theme),
                      i = [];
                    if (
                      ((i = E(r) ? w(r) : await x(r)),
                      !this.isCurrentLifecycle(t))
                    ) {
                      n();
                      return;
                    }
                    let a = [];
                    if (
                      ((a = b(e) ? p(e) : await _(e)),
                      !this.isCurrentLifecycle(t))
                    ) {
                      n();
                      return;
                    }
                    let [o] = await Promise.all([
                      c({
                        themes: r,
                        langs: [`text`, ...e],
                        preferredHighlighter: this.preferredHighlighter,
                      }),
                      this.initializeWorkers(i, a),
                    ]);
                    if (!this.isCurrentLifecycle(t)) {
                      (this.terminateWorkers(), n());
                      return;
                    }
                    ((this.highlighter = o),
                      (this.initialized = !0),
                      this.diffCache.clear(),
                      this.fileCache.clear(),
                      this.drainQueue(),
                      this.queueBroadcastStateChanges(),
                      n());
                  } catch (e) {
                    if (e instanceof V || !this.isCurrentLifecycle(t)) {
                      n();
                      return;
                    }
                    ((this.initialized = !1),
                      (this.workersFailed = !0),
                      this.cancelActiveWorkerTasks(),
                      this.terminateWorkers(),
                      this.activeTaskById.clear());
                    for (let t of this.queuedTasks)
                      this.rejectRenderTaskCallbacks(t, L(e));
                    (this.queueBroadcastStateChanges(), r(e));
                  }
                })();
              })),
                this.queueBroadcastStateChanges());
            } else return this.initialized;
          }
        }
        async initializeWorkers(e, t) {
          this.workersFailed = !1;
          let n = [],
            r = h(),
            i = r > 0 ? m() : void 0;
          this.workers.length > 0 && this.terminateWorkers();
          for (let a = 0; a < (this.options.poolSize ?? 8); a++) {
            let a = this.options.workerFactory(),
              o = {
                worker: a,
                requestId: void 0,
                pendingSetupRequestId: void 0,
                initialized: !1,
                langs: new Set([`text`, ...t.map(({ name: e }) => e)]),
                customExtensionsVersion: 0,
              };
            (a.addEventListener(`message`, (e) => {
              this.handleWorkerMessage(o, e.data);
            }),
              a.addEventListener(`error`, (e) => this.handleWorkerError(o, e)),
              this.workers.push(o),
              n.push(
                new Promise((n, a) => {
                  let s = this.generateRequestId(),
                    c = {
                      type: `initialize`,
                      id: s,
                      request: {
                        type: `initialize`,
                        id: s,
                        renderOptions: this.renderOptions,
                        preferredHighlighter: this.preferredHighlighter,
                        resolvedThemes: e,
                        resolvedLanguages: t,
                        customExtensionsVersion: i == null ? void 0 : r,
                        customExtensionMap: i,
                      },
                      resolve() {
                        ((o.initialized = !0), n());
                      },
                      reject: a,
                      requestStart: Date.now(),
                    };
                  ((o.pendingSetupRequestId = s),
                    this.activeTaskById.set(s, c),
                    this.executeTask(o, c));
                }),
              ));
          }
          let a = this.options.workerInitializationTimeout ?? B,
            o;
          try {
            await Promise.race([
              Promise.all(n),
              new Promise((e, t) => {
                o = setTimeout(() => {
                  t(
                    Error(
                      `WorkerPoolManager: worker initialization timed out after ${a}ms`,
                    ),
                  );
                }, a);
              }),
            ]);
          } finally {
            o != null && clearTimeout(o);
          }
        }
        handleWorkerError(e, t) {
          console.error(`Worker error:`, t, e);
          let { pendingSetupRequestId: n } = e;
          if (n == null) return;
          let r = this.activeTaskById.get(n);
          r?.type === `initialize` &&
            (r.reject(L(t)), this.cleanWorkerAndTask(e, r));
        }
        drainQueue = () => {
          if (
            ((this._queuedDrain = void 0),
            this.initialized === !0 && this.queuedTasks.length !== 0)
          ) {
            for (let e = 0; e < this.queuedTasks.length; ) {
              let t = this.queuedTasks[e];
              if (this.hasActiveRequest(t)) {
                e++;
                continue;
              }
              let n = P(t),
                r = this.getAvailableWorker(n);
              if (r == null) break;
              (this.queuedTasks.splice(e, 1),
                this.assignWorkerToTask(t, r),
                this.resolveLanguagesAndExecuteTask(r, t, n));
            }
            this.queueBroadcastStateChanges();
          }
        };
        highlightFileAST(e, t) {
          let n = this.getFileResultCache(t);
          C(t) ||
            (n != null && v(n.options, this.getFileRenderOptions())) ||
            this.hasMatchingFileInstanceTask(e, t) ||
            this.submitTask(e, { type: `file`, file: t });
        }
        primeFileHighlightCache(e) {
          if (!this.isWorkingPool())
            return Promise.reject(
              Error(
                `WorkerPoolManager.primeFileHighlightCache: worker pool is not working`,
              ),
            );
          let t = this.getOrCreateFileHighlightCacheTask(e);
          return t == null
            ? Promise.resolve()
            : this.createRenderTaskCallbacks(t);
        }
        getOrCreateFileHighlightCacheTask(e) {
          if (e.cacheKey == null) {
            console.warn(
              `WorkerPoolManager.primeFileHighlightCache: priming highlight cache requires file.cacheKey; skipping "${e.name}".`,
            );
            return;
          }
          let t = this.getFileResultCache(e),
            n = this.getFileHighlightKey(e);
          if (
            n == null ||
            C(e) ||
            (t != null && v(t.options, this.getFileRenderOptions()))
          )
            return;
          let r = this.getTaskByHighlightKey(n);
          if (r != null)
            return ((r.primeCache = !0), r.type === `file` ? r : void 0);
          {
            let t = this.submitCacheTask({ type: `file`, file: e }, n);
            return t.type === `file` ? t : void 0;
          }
        }
        getPlainFileAST(e, t, n, r) {
          if (this.highlighter == null) {
            this.queueInitialization();
            return;
          }
          return y(e, this.highlighter, this.renderOptions, {
            forcePlainText: !0,
            startingLine: t,
            totalLines: n,
            lines: r,
          });
        }
        highlightDiffAST(e, t) {
          let n = this.getDiffResultCache(t);
          g(t) ||
            (n != null && S(n.options, this.getDiffRenderOptions())) ||
            this.hasMatchingDiffInstanceTask(e, t) ||
            this.submitTask(e, { type: `diff`, diff: t });
        }
        primeDiffHighlightCache(e) {
          if (!this.isWorkingPool())
            return Promise.reject(
              Error(
                `WorkerPoolManager.primeDiffHighlightCache: worker pool is not working`,
              ),
            );
          let t = this.getOrCreateDiffHighlightCacheTask(e);
          return t == null
            ? Promise.resolve()
            : this.createRenderTaskCallbacks(t);
        }
        getOrCreateDiffHighlightCacheTask(e) {
          if (e.cacheKey == null) {
            console.warn(
              `WorkerPoolManager.primeDiffHighlightCache: priming highlight cache requires diff.cacheKey; skipping "${e.prevName ?? e.name}" -> "${e.name}".`,
            );
            return;
          }
          let t = this.getDiffResultCache(e),
            n = this.getDiffHighlightKey(e);
          if (
            n == null ||
            g(e) ||
            (t != null && S(t.options, this.getDiffRenderOptions()))
          )
            return;
          let r = this.getTaskByHighlightKey(n);
          if (r != null)
            return ((r.primeCache = !0), r.type === `diff` ? r : void 0);
          {
            let t = this.submitCacheTask({ type: `diff`, diff: e }, n);
            return t.type === `diff` ? t : void 0;
          }
        }
        getPlainDiffAST(e, t, n, r, i) {
          return this.highlighter == null
            ? void 0
            : te(e, this.highlighter, this.renderOptions, {
                forcePlainText: !0,
                startingLine: t,
                totalLines: n,
                expandedHunks: r,
                collapsedContextThreshold: i,
              });
        }
        terminate() {
          (this.lifecycleGeneration++,
            this.cancelActiveWorkerTasks(),
            this.terminateWorkers());
          let e = new V();
          for (let t of this.queuedTasks) this.rejectRenderTaskCallbacks(t, e);
          (this.fileCache.clear(),
            this.diffCache.clear(),
            this.activeRequestByInstance.clear(),
            (this.queuedTasks.length = 0),
            this.queuedTaskByInstance.clear(),
            this.taskByHighlightKey.clear(),
            this.activeTaskById.clear(),
            (this.highlighter = void 0),
            (this.initialized = !1),
            (this.workersFailed = !1),
            this.queueBroadcastStateChanges());
        }
        isCurrentLifecycle(e) {
          return this.lifecycleGeneration === e;
        }
        queueInitialization(e) {
          this.initialize(e).catch((e) => {
            console.error(e);
          });
        }
        cancelActiveWorkerTasks() {
          let e = new V();
          for (let t of this.activeTaskById.values())
            `reject` in t
              ? t.reject(e)
              : F(t) && this.rejectRenderTaskCallbacks(t, e);
        }
        terminateWorkers() {
          for (let e of this.workers) e.worker.terminate();
          this.workers.length = 0;
        }
        getStats() {
          return {
            managerState:
              this.initialized === !1
                ? `waiting`
                : this.initialized === !0
                  ? `initialized`
                  : `initializing`,
            totalWorkers: this.workers.length,
            workersFailed: this.workersFailed,
            busyWorkers: this.workers.filter(
              (e) => e.requestId != null || e.pendingSetupRequestId != null,
            ).length,
            queuedTasks: this.queuedTasks.length,
            activeTasks: this.activeTaskById.size,
            themeSubscribers: this.themeSubscribers.size,
            fileCacheSize: this.fileCache.size,
            diffCacheSize: this.diffCache.size,
          };
        }
        submitTask(e, t) {
          this.initialized === !1 && this.queueInitialization();
          let n = this.getHighlightKeyForRequest(t),
            r = n == null ? void 0 : this.getTaskByHighlightKey(n);
          if (r != null) {
            (this.detachInstanceFromQueuedTasks(e, r),
              this.addInstanceToTask(r, e),
              this.queueBroadcastStateChanges());
            return;
          }
          this.detachInstanceFromQueuedTasks(e);
          let i = this.generateRequestId(),
            a = Date.now(),
            { renderOptionsVersion: o } = this,
            s = (() => {
              switch (t.type) {
                case `file`:
                  return {
                    type: `file`,
                    id: i,
                    request: { ...t, id: i },
                    instances: new Set([e]),
                    primeCache: !1,
                    highlightKey: n,
                    callbacks: new Set(),
                    renderOptionsVersion: o,
                    requestStart: a,
                  };
                case `diff`:
                  return {
                    type: `diff`,
                    id: i,
                    request: { ...t, id: i },
                    instances: new Set([e]),
                    primeCache: !1,
                    highlightKey: n,
                    callbacks: new Set(),
                    renderOptionsVersion: o,
                    requestStart: a,
                  };
              }
            })();
          this.enqueueRenderTask(s, e);
        }
        submitCacheTask(e, t) {
          this.initialized === !1 && this.queueInitialization();
          let n = this.generateRequestId(),
            r = Date.now(),
            { renderOptionsVersion: i } = this,
            a = (() => {
              switch (e.type) {
                case `file`:
                  return {
                    type: `file`,
                    id: n,
                    request: { ...e, id: n },
                    instances: new Set(),
                    primeCache: !0,
                    highlightKey: t,
                    callbacks: new Set(),
                    renderOptionsVersion: i,
                    requestStart: r,
                  };
                case `diff`:
                  return {
                    type: `diff`,
                    id: n,
                    request: { ...e, id: n },
                    instances: new Set(),
                    primeCache: !0,
                    highlightKey: t,
                    callbacks: new Set(),
                    renderOptionsVersion: i,
                    requestStart: r,
                  };
              }
            })();
          return (this.enqueueRenderTask(a), a);
        }
        enqueueRenderTask(e, t) {
          (this.queuedTasks.push(e),
            t != null && this.queuedTaskByInstance.set(t, e),
            e.highlightKey != null &&
              this.taskByHighlightKey.set(e.highlightKey, e),
            this.queueDrain());
        }
        async resolveLanguagesAndExecuteTask(e, t, n) {
          try {
            let r = n.filter((e) => !se(e));
            r.length > 0 &&
              c({
                themes: T(this.renderOptions.theme),
                langs: [`text`, ...r],
                preferredHighlighter: this.preferredHighlighter,
              }).catch((e) => {
                console.error(e);
              });
            let i = n.filter((t) => !e.langs.has(t));
            if (
              (i.length > 0 &&
                (b(i)
                  ? (t.request.resolvedLanguages = p(i))
                  : (t.request.resolvedLanguages = await _(i))),
              !this.activeTaskById.has(t.id))
            ) {
              e.requestId === t.id &&
                (this.cleanWorkerAndTask(e, t),
                this.queueBroadcastStateChanges(),
                this.queuedTasks.length > 0 && this.queueDrain());
              return;
            }
            this.executeTask(e, t);
          } catch (n) {
            (this.rejectRenderTaskCallbacks(t, L(n)),
              this.cleanWorkerAndTask(e, t),
              this.queueBroadcastStateChanges(),
              this.queuedTasks.length > 0 && this.queueDrain());
          }
        }
        handleWorkerMessage(e, t) {
          let n = this.activeTaskById.get(t.id);
          try {
            if (n == null) throw z;
            if (t.type === `error`) {
              let e = Error(t.error);
              if ((t.stack && (e.stack = t.stack), `reject` in n)) n.reject(e);
              else if (F(n))
                (this.notifyHighlightError(n, e),
                  this.rejectRenderTaskCallbacks(n, e));
              else throw Error(`handleWorkerMessage: unknown task type`);
              throw e;
            }
            if (F(n))
              for (let { name: t } of n.request.resolvedLanguages ?? [])
                e.langs.add(t);
            switch (t.requestType) {
              case `initialize`:
                if (n.type !== `initialize`)
                  throw Error(`handleWorkerMessage: task/response dont match`);
                (this.syncCustomExtensionVersion(e, n.request), n.resolve());
                break;
              case `set-render-options`:
                if (n.type !== `set-render-options`)
                  throw Error(`handleWorkerMessage: task/response dont match`);
                n.resolve();
                break;
              case `file`: {
                if (n.type !== `file`)
                  throw Error(`handleWorkerMessage: task/response dont match`);
                let { result: r, options: i } = t;
                if (
                  !this.isCurrentRenderTask(n) ||
                  !v(i, this.getFileRenderOptions())
                )
                  throw z;
                let { request: a } = n;
                (this.syncCustomExtensionVersion(e, a),
                  n.cacheKeyAtDispatch != null &&
                    this.fileCache.set(n.cacheKeyAtDispatch, {
                      result: r,
                      options: i,
                    }),
                  this.resolveRenderTaskCallbacks(n),
                  this.notifyFileInstances(n, r, i));
                break;
              }
              case `diff`: {
                if (n.type !== `diff`)
                  throw Error(`handleWorkerMessage: task/response dont match`);
                let { result: r, options: i } = t;
                if (
                  !this.isCurrentRenderTask(n) ||
                  !S(i, this.getDiffRenderOptions())
                )
                  throw z;
                let { request: a } = n;
                (this.syncCustomExtensionVersion(e, a),
                  n.cacheKeyAtDispatch != null &&
                    this.diffCache.set(n.cacheKeyAtDispatch, {
                      result: r,
                      options: i,
                    }),
                  this.resolveRenderTaskCallbacks(n),
                  this.notifyDiffInstances(n, r, i));
                break;
              }
            }
          } catch (e) {
            e !== z && console.error(e, n, t);
          }
          (this.cleanWorkerAndTask(e, n, t.id),
            this.queueBroadcastStateChanges(),
            this.queuedTasks.length > 0 && this.queueDrain());
        }
        _queuedDrain;
        queueDrain() {
          this._queuedDrain ??
            ((this._queuedDrain = Promise.resolve().then(this.drainQueue)),
            this.queueBroadcastStateChanges());
        }
        assignWorkerToTask(e, t) {
          ((t.requestId = e.id),
            F(e) &&
              (this.clearQueuedInstanceRequests(e),
              this.trackInstanceRequests(e)),
            this.activeTaskById.set(e.id, e));
        }
        cleanWorkerAndTask(e, t, n = t?.id) {
          (e.requestId === n && (e.requestId = void 0),
            e.pendingSetupRequestId === n && (e.pendingSetupRequestId = void 0),
            t != null &&
              (F(t) &&
                (this.rejectRenderTaskCallbacks(t, new H()),
                this.clearInstanceRequests(t),
                this.clearHighlightKey(t)),
              this.activeTaskById.delete(t.id)));
        }
        executeTask(e, t) {
          (N(t.request) && this.maybeAttachCustomExtensions(e, t.request),
            this.activeTaskById.has(t.id) || this.assignWorkerToTask(t, e));
          try {
            (t.type === `file`
              ? (t.cacheKeyAtDispatch = t.request.file.cacheKey)
              : t.type === `diff` &&
                (t.cacheKeyAtDispatch = t.request.diff.cacheKey),
              e.worker.postMessage(t.request));
          } catch (n) {
            (console.error(`Failed to post message to worker:`, n),
              F(t)
                ? (this.notifyHighlightError(t, n),
                  this.rejectRenderTaskCallbacks(t, L(n)))
                : `reject` in t && t.reject(n),
              this.cleanWorkerAndTask(e, t),
              this.queuedTasks.length > 0 && this.queueDrain());
          }
          this.queueBroadcastStateChanges();
        }
        maybeAttachCustomExtensions(e, t) {
          if (t.customExtensionsVersion != null) return;
          let n = h();
          e.customExtensionsVersion >= n ||
            ((t.customExtensionsVersion = n), (t.customExtensionMap = m()));
        }
        syncCustomExtensionVersion(e, t) {
          t.customExtensionsVersion != null &&
            (e.customExtensionsVersion = t.customExtensionsVersion);
        }
        getAvailableWorker(e) {
          let t;
          for (let n of this.workers) {
            if (
              n.requestId != null ||
              n.pendingSetupRequestId != null ||
              !n.initialized
            )
              continue;
            if (((t = n), e.length === 0)) break;
            let r = !0;
            for (let t of e)
              if (!n.langs.has(t)) {
                r = !1;
                break;
              }
            if (r) break;
          }
          return t;
        }
        getFileHighlightKey(e) {
          if (e.cacheKey != null)
            return `file:${e.cacheKey}:${this.renderOptionsVersion}`;
        }
        getDiffHighlightKey(e) {
          if (e.cacheKey != null)
            return `diff:${e.cacheKey}:${this.renderOptionsVersion}`;
        }
        getHighlightKeyForRequest(e) {
          switch (e.type) {
            case `file`:
              return this.getFileHighlightKey(e.file);
            case `diff`:
              return this.getDiffHighlightKey(e.diff);
          }
        }
        hasActiveRequest(e) {
          for (let t of I(e))
            if (this.activeRequestByInstance.has(t)) return !0;
          return !1;
        }
        addInstanceToTask(e, t) {
          (e.type,
            e.instances.add(t),
            this.activeTaskById.has(e.id)
              ? this.activeRequestByInstance.set(t, e.id)
              : this.queuedTaskByInstance.set(t, e));
        }
        detachInstanceFromQueuedTasks(e, t) {
          let n = this.queuedTaskByInstance.get(e);
          n != null &&
            n !== t &&
            (this.queuedTaskByInstance.delete(e),
            this.detachInstanceFromRenderTask(n, e),
            !n.primeCache &&
              n.instances.size === 0 &&
              this.removeQueuedTask(n));
        }
        detachInstanceFromRenderTask(e, t) {
          (e.type, e.instances.delete(t));
        }
        removeQueuedTask(e) {
          let t = this.queuedTasks.indexOf(e);
          (t !== -1 && this.queuedTasks.splice(t, 1),
            this.rejectRenderTaskCallbacks(e, new H()),
            this.clearQueuedInstanceRequests(e),
            this.clearHighlightKey(e));
        }
        removeActiveTask(e) {
          (this.rejectRenderTaskCallbacks(e, new H()),
            this.clearInstanceRequests(e),
            this.clearHighlightKey(e),
            this.activeTaskById.delete(e.id));
        }
        createRenderTaskCallbacks(e) {
          return new Promise((t, n) => {
            e.callbacks.add({ resolve: t, reject: n });
          });
        }
        resolveRenderTaskCallbacks(e) {
          for (let t of e.callbacks) t.resolve();
          e.callbacks.clear();
        }
        rejectRenderTaskCallbacks(e, t) {
          for (let n of e.callbacks) n.reject(t);
          e.callbacks.clear();
        }
        invalidateRenderTasks() {
          for (let e = this.queuedTasks.length - 1; e >= 0; e--) {
            let t = this.queuedTasks[e];
            t.renderOptionsVersion !== this.renderOptionsVersion &&
              this.removeQueuedTask(t);
          }
          for (let e of Array.from(this.activeTaskById.values()))
            F(e) &&
              e.renderOptionsVersion !== this.renderOptionsVersion &&
              this.removeActiveTask(e);
        }
        clearQueuedInstanceRequests(e) {
          for (let t of I(e))
            this.queuedTaskByInstance.get(t) === e &&
              this.queuedTaskByInstance.delete(t);
        }
        clearHighlightKey(e) {
          e.highlightKey != null &&
            this.taskByHighlightKey.get(e.highlightKey) === e &&
            this.taskByHighlightKey.delete(e.highlightKey);
        }
        trackInstanceRequests(e) {
          for (let t of I(e)) this.activeRequestByInstance.set(t, e.id);
        }
        clearInstanceRequests(e) {
          for (let t of I(e))
            this.activeRequestByInstance.get(t) === e.id &&
              this.activeRequestByInstance.delete(t);
        }
        notifyFileInstances(e, t, n) {
          for (let r of e.instances)
            this.activeRequestByInstance.get(r) === e.id &&
              r.onHighlightSuccess(e.request.file, t, n);
        }
        notifyDiffInstances(e, t, n) {
          for (let r of e.instances)
            this.activeRequestByInstance.get(r) === e.id &&
              r.onHighlightSuccess(e.request.diff, t, n);
        }
        notifyHighlightError(e, t) {
          for (let n of I(e))
            this.activeRequestByInstance.get(n) === e.id &&
              n.onHighlightError(t);
        }
        hasMatchingFileInstanceTask(e, t) {
          for (let n of this.iterateRenderTasks())
            if (
              n.type === `file` &&
              this.isCurrentRenderTask(n) &&
              n.instances.has(e) &&
              pe(t, n.request.file)
            )
              return !0;
          return !1;
        }
        hasMatchingDiffInstanceTask(e, t) {
          for (let n of this.iterateRenderTasks())
            if (
              n.type === `diff` &&
              this.isCurrentRenderTask(n) &&
              n.instances.has(e) &&
              ee(n.request.diff, t)
            )
              return !0;
          return !1;
        }
        getTaskByHighlightKey(e) {
          let t = this.taskByHighlightKey.get(e);
          return t != null && this.isCurrentRenderTask(t) ? t : void 0;
        }
        isCurrentRenderTask(e) {
          return e.renderOptionsVersion === this.renderOptionsVersion;
        }
        *iterateRenderTasks() {
          for (let e of this.queuedTasks) yield e;
          for (let e of this.activeTaskById.values()) F(e) && (yield e);
        }
        generateRequestId() {
          return `req_${++this.nextRequestId}`;
        }
      }));
  }))();
}
function ve({ poolOptions: e, highlighterOptions: t }) {
  return ((G ??= new U(e, t)), G);
}
function ye() {
  G != null && (G.terminate(), (G = void 0));
}
var G;
function K() {
  return (K = e(() => {
    W();
  }))();
}
function q({ children: e, poolOptions: t, highlighterOptions: n }) {
  let [r] = (0, J.useState)(() => {
    if (!(typeof window > `u`))
      return ve({ poolOptions: t, highlighterOptions: n });
  });
  return (
    (0, J.useInsertionEffect)(() => {
      if (r != null)
        return (
          Z++,
          () => {
            Z--;
          }
        );
    }, [r]),
    (0, J.useEffect)(
      () => () => {
        Z === 0 && ye();
      },
      [],
    ),
    (0, Y.jsx)(X.Provider, { value: r, children: e })
  );
}
function be() {
  return (0, J.useContext)(X);
}
var J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (K(), (J = r()), (Y = i()), (X = (0, J.createContext)(void 0)), (Z = 0));
  }))();
}
function $() {
  return ($ = e(() => {
    (_e(), l());
    for (let e of a()) he(e.name, e.load);
  }))();
}
export { be as a, Q as i, X as n, M as o, q as r, $ as t };
//# sourceMappingURL=register-pierre-themes-c8b5f9a9419a.js.map
