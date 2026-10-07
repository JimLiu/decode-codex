import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  c as a,
  g as o,
  h as s,
  l as c,
  m as l,
  n as u,
  o as d,
  p as f,
  s as p,
  t as m,
  v as h,
  y as g,
} from "./frame-9a254b18dbb8.js";
import { t as _ } from "./Buffer-894a440955a0.js";
function v(e) {
  return e instanceof Error
    ? { message: e.message, name: e.name }
    : { message: String(e), name: `Error` };
}
function y(e) {
  let t = Error(e.message);
  return (
    Object.defineProperty(t, "name", {
      configurable: !0,
      enumerable: !0,
      value: e.name,
      writable: !0,
    }),
    e.stack && (t.stack = e.stack),
    t
  );
}
function ee(e) {
  if (typeof e != `object` || !e || e.__oaiDilMessage !== !0) return !1;
  let t = e.kind;
  return t === `ack` || t === `command` || t === `event` || t === `response`;
}
var te;
function ne() {
  return (ne = e(() => {
    te = class {
      disposed = !1;
      commandIndex = 0;
      eventListeners = new Map();
      handlers;
      pendingCommands = new Map();
      port;
      diagnostics;
      diagnosticContext;
      constructor({
        handlers: e,
        port: t,
        diagnostics: n,
        diagnosticContext: r,
      }) {
        ((this.handlers = e),
          (this.port = t),
          (this.diagnostics = n),
          (this.diagnosticContext = r),
          this.port.addEventListener(`message`, this.handleMessage),
          this.port.start());
      }
      commands = new Proxy(Object.create(null), {
        get: (e, t) => {
          if (typeof t == `string` && t !== `then`)
            return (e) => this.sendCommand(t, e);
        },
      });
      emit(e, t) {
        this.send({
          __oaiDilMessage: !0,
          data: t,
          event: String(e),
          kind: `event`,
        });
      }
      on(e, t) {
        let n = String(e),
          r = this.eventListeners.get(n) ?? new Set();
        return (
          r.add(t),
          this.eventListeners.set(n, r),
          () => {
            (r.delete(t), r.size === 0 && this.eventListeners.delete(n));
          }
        );
      }
      dispose(e = `DIL frame messenger disposed`) {
        if (this.disposed) return;
        ((this.disposed = !0),
          this.port.removeEventListener(`message`, this.handleMessage),
          this.port.close());
        let t = Error(e);
        for (let [e, n] of this.pendingCommands)
          (this.diagnostics?.record(`command`, `cancelled`, {
            ...this.diagnosticContext,
            requestId: e,
            reason: `disposed`,
          }),
            n.reject(t));
        (this.pendingCommands.clear(), this.eventListeners.clear());
      }
      sendCommand(e, t) {
        if (this.disposed)
          return Promise.reject(Error(`DIL frame messenger is disposed`));
        let n = `command_${this.commandIndex}`;
        return (
          (this.commandIndex += 1),
          this.diagnostics?.record(`command`, `begin`, {
            ...this.diagnosticContext,
            requestId: n,
            command: e,
            pendingRequests: this.pendingCommands.size + 1,
          }),
          new Promise((r, i) => {
            this.pendingCommands.set(n, { reject: i, resolve: r });
            try {
              this.send({
                __oaiDilMessage: !0,
                command: e,
                data: t,
                id: n,
                kind: `command`,
              });
            } catch (t) {
              (this.diagnostics?.fault(`command`, t, {
                ...this.diagnosticContext,
                requestId: n,
                command: e,
              }),
                this.pendingCommands.delete(n),
                i(t));
            }
          })
        );
      }
      messageDetails(e) {
        return {
          ...this.diagnosticContext,
          command:
            e.kind === `event`
              ? e.event
              : e.kind === `command`
                ? e.command
                : void 0,
          requestId: `id` in e ? e.id : void 0,
          reason: e.kind,
        };
      }
      send(e) {
        if (this.disposed) throw Error(`DIL frame messenger is disposed`);
        try {
          this.port.postMessage(e);
        } catch (t) {
          throw (
            this.diagnostics?.fault(`message`, t, this.messageDetails(e)),
            t
          );
        }
        this.diagnostics?.record(`message`, `sent`, this.messageDetails(e));
      }
      handleMessage = (e) => {
        if (!ee(e.data)) return;
        let t = e.data;
        switch (
          (this.diagnostics?.record(
            `message`,
            `received`,
            this.messageDetails(t),
          ),
          t.kind)
        ) {
          case `ack`:
            this.diagnostics?.record(`command`, `acknowledged`, {
              ...this.diagnosticContext,
              requestId: t.id,
            });
            break;
          case `command`:
            this.handleCommand(t);
            break;
          case `event`:
            for (let e of this.eventListeners.get(t.event) ?? []) e(t.data);
            break;
          case `response`: {
            let e = this.pendingCommands.get(t.id);
            if (!e) return;
            (this.pendingCommands.delete(t.id),
              this.diagnostics?.record(
                `command`,
                t.error ? `rejected` : `resolved`,
                {
                  ...this.diagnosticContext,
                  requestId: t.id,
                  pendingRequests: this.pendingCommands.size,
                },
              ),
              t.error ? e.reject(y(t.error)) : e.resolve(t.result));
            break;
          }
        }
      };
      async handleCommand(e) {
        let t =
            e.command === `invokeGlobal` ||
            e.command === `invokeMessengerCommand`
              ? `host_call`
              : `command`,
          n = this.diagnostics
            ? { ...this.diagnosticContext, requestId: e.id, command: e.command }
            : void 0,
          r = Object.hasOwn(this.handlers, e.command)
            ? this.handlers[e.command]
            : void 0;
        if (!r) {
          this.sendResponseError(
            e.id,
            Error(`Unknown DIL frame command "${e.command}"`),
          );
          return;
        }
        let i = !1;
        try {
          this.diagnostics?.record(t, `begin`, n);
          let a = r(e.data);
          ((i = !0),
            this.diagnostics?.record(t, `returned`, n),
            e.acknowledge &&
              !this.disposed &&
              this.send({ __oaiDilMessage: !0, id: e.id, kind: `ack` }));
          let o = await a;
          if ((this.diagnostics?.record(t, `resolved`, n), this.disposed))
            return;
          try {
            this.send({
              __oaiDilMessage: !0,
              id: e.id,
              kind: `response`,
              result: o,
            });
          } catch (t) {
            this.sendResponseError(e.id, t);
          }
        } catch (r) {
          (this.diagnostics?.record(t, i ? `rejected` : `threw`, {
            ...n,
            error: r,
          }),
            this.disposed || this.sendResponseError(e.id, r));
        }
      }
      sendResponseError(e, t) {
        this.send({
          __oaiDilMessage: !0,
          error: v(t),
          id: e,
          kind: `response`,
        });
      }
    };
  }))();
}
function re(e) {
  let t = new Map(),
    n = 0,
    r = (e, i, a) => {
      if (typeof e == `function`) {
        let r = `global_${n}`;
        return (
          (n += 1),
          t.set(r, { fn: e, receiver: i }),
          { __oaiDilGlobalFunction: r }
        );
      }
      if (
        e == null ||
        e === void 0 ||
        typeof e == `boolean` ||
        typeof e == `number` ||
        typeof e == `bigint` ||
        typeof e == `string`
      )
        return e;
      if (typeof e != `object`)
        throw Error(`DIL frame globals cannot contain ${typeof e} values`);
      if (a.has(e)) throw Error(`DIL frame globals cannot contain cycles`);
      a.add(e);
      try {
        if (Array.isArray(e)) return e.map((t) => r(t, e, a));
        let t = Object.getPrototypeOf(e);
        if (t !== Object.prototype && t !== null)
          throw Error(`DIL frame globals must contain only plain objects`);
        if (Object.getOwnPropertySymbols(e).length > 0)
          throw Error(`DIL frame globals cannot contain symbol properties`);
        if (Object.hasOwn(e, ie))
          throw Error(
            `DIL frame globals cannot contain reserved property "${ie}"`,
          );
        return Object.fromEntries(
          Object.entries(Object.getOwnPropertyDescriptors(e)).flatMap(
            ([t, n]) => {
              if (!n.enumerable) return [];
              if (!(`value` in n))
                throw Error(`DIL frame globals cannot contain accessors`);
              return [[t, r(n.value, e, a)]];
            },
          ),
        );
      } finally {
        a.delete(e);
      }
    };
  return {
    globals: r(e, void 0, new Set()),
    invoke(e, n) {
      let r = t.get(e);
      if (!r) throw Error(`Unknown DIL frame global function "${e}"`);
      return Reflect.apply(r.fn, r.receiver, n);
    },
  };
}
var ie;
function ae() {
  return (ae = e(() => {
    ie = `__oaiDilGlobalFunction`;
  }))();
}
function oe(e) {
  return (
    typeof e == `object` &&
    !!e &&
    e.__oaiDilFrame === !0 &&
    e.kind === `ready` &&
    typeof e.protocolVersion == `number`
  );
}
function se(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    t.__oaiDilFrame === !0 &&
    t.kind === `moduleError` &&
    t.protocolVersion === 13 &&
    (t.policyDenied === void 0 || t.policyDenied === !0)
  );
}
var ce;
function le() {
  return (le = e(() => {
    ce = 4e3;
  }))();
}
function ue() {
  return (ue = e(() => {
    r();
  }))();
}
function de(e) {
  try {
    let t = JSON.parse(e?.getItem(`dil:widget-states`) ?? `{}`);
    return b(t)
      ? Object.fromEntries(
          Object.entries(t).flatMap(([e, t]) => {
            let n = fe(t, e);
            return n ? [[e, n.state]] : [];
          }),
        )
      : {};
  } catch {
    return {};
  }
}
function fe(e, t) {
  try {
    if (
      !b(e) ||
      !pe(e, 0, new WeakSet(), {
        entries: 0,
        maxEntries: t === void 0 ? ge.entries : ge.widgetEntries,
      })
    )
      return null;
    let n = JSON.stringify(e);
    if (new TextEncoder().encode(n).byteLength > ge.bytes) return null;
    let r = JSON.parse(n);
    return b(r) ? { serialized: n, state: r } : null;
  } catch {
    return null;
  }
}
function pe(e, t, n, r) {
  if (t > ge.depth) return !1;
  if (e === null || typeof e == `boolean`) return !0;
  if (typeof e == `string`) return !he(e);
  if (typeof e == `number`) return Number.isFinite(e);
  if (typeof e != `object` || n.has(e)) return !1;
  n.add(e);
  try {
    if (Array.isArray(e)) {
      if (
        Object.getPrototypeOf(e) !== Array.prototype ||
        e.length > r.maxEntries - r.entries ||
        Reflect.ownKeys(e).length !== e.length + 1
      )
        return !1;
      for (let i = 0; i < e.length; i += 1)
        if (!me(e, String(i), t, n, r)) return !1;
      return !0;
    }
    if (!b(e)) return !1;
    for (let i of Reflect.ownKeys(e))
      if (typeof i != `string` || he(i) || !me(e, i, t, n, r)) return !1;
    return !0;
  } finally {
    n.delete(e);
  }
}
function me(e, t, n, r, i) {
  let a = Object.getOwnPropertyDescriptor(e, t);
  return !a || !a.enumerable || !(`value` in a)
    ? !1
    : ((i.entries += 1), i.entries <= i.maxEntries && pe(a.value, n + 1, r, i));
}
function b(e) {
  if (typeof e != `object` || !e || Array.isArray(e)) return !1;
  let t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function he(e) {
  for (let t = 0; t < e.length; t += 1) {
    let n = e.charCodeAt(t);
    if (n < 55296 || n > 57343) continue;
    if (n > 56319) return !0;
    let r = e.charCodeAt(t + 1);
    if (!(r >= 56320 && r <= 57343)) return !0;
    t += 1;
  }
  return !1;
}
var ge, _e, ve, ye;
function be() {
  return (be = e(() => {
    ((ge = { bytes: 8192, depth: 8, entries: 128, widgetEntries: 512 }),
      (_e = `dil:state`),
      (ve = `dil:widget-states`),
      (ye = (e) => `dil:widget-state:${e}`));
  }))();
}
var xe;
function Se() {
  return (Se = e(() => {
    ((xe = t(r(), 1)), be(), xe.createContext(void 0));
  }))();
}
function Ce() {
  return (Ce = e(() => {
    c();
  }))();
}
function we() {
  return (we = e(() => {
    (r(), Ce(), c());
  }))();
}
var Te = n((e, t) => {
    ((t.path = `dil_renderer/src/DILApiFacade`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.freezeObjectGraph =
        e.readDILModelNamedEntity =
        e.isDILModelEntityReference =
        e.createDILModelGenUIFacade =
        e.createDILGenUIFacade =
        e.hardenApiFacade =
          void 0));
    var n = 3,
      r = 128,
      i = /^turn(?:0|[1-9]\d*)(product|business)(?:0|[1-9]\d*)(?![\s\S])/,
      a = `GenUI.openEntityDetail requires one reference or named entity.`,
      o = new Set([
        `product`,
        `business`,
        `local_business`,
        `restaurant`,
        `hotel`,
        `hospital`,
        `point_of_interest`,
        `urgent_care`,
        `entity_sidebar_follow_up`,
      ]);
    function s(e) {
      return (Object.setPrototypeOf(e, null), g(e, !1), e);
    }
    e.hardenApiFacade = s;
    function c(e) {
      return s({
        dispatchAction(t) {
          e(m(t, 0));
        },
        dispatchWidgetAction(t) {
          let n = t.nativeWidgetResolutionId,
            r = t.componentName;
          if (typeof n != `string` || !n || typeof r != `string` || !r)
            throw Error(
              `Registered component action is missing its bound target.`,
            );
          e(
            Object.assign(Object.assign({}, m(t, 0)), {
              handler: `server`,
              nativeWidgetResolutionId: n,
              componentName: r,
            }),
          );
        },
        logEvent(t) {
          e({ handler: `client`, payload: t, type: `log_event` });
        },
        issueNewTurn(t, n) {
          e({
            handler: `client`,
            payload: Object.assign(Object.assign({}, n), { query: t }),
            type: `issue_new_turn`,
          });
        },
        openEntityDetail(t, n, r) {
          let i = { category: t, query: n };
          (r !== void 0 && (i.extraParams = r),
            e({ handler: `client`, payload: i, type: `open_entity_detail` }));
        },
        openImageLightbox(t, n) {
          e({
            handler: `client`,
            payload: { images: t, selected_index: n },
            type: `open_image_lightbox`,
          });
        },
        openUrl(t) {
          e({ handler: `client`, payload: { url: t }, type: `open_url` });
        },
      });
    }
    e.createDILGenUIFacade = c;
    function l(e) {
      return s({
        copy(t) {
          if (arguments.length !== 1 || typeof t != `string`)
            throw TypeError(`GenUI.copy requires one text string.`);
          e.dispatchAction({
            handler: `client`,
            payload: { value: t },
            type: `copy`,
          });
        },
        issueNewTurn(t) {
          if (arguments.length !== 1 || typeof t != `string`)
            throw TypeError(`GenUI.issueNewTurn requires one query string.`);
          e.issueNewTurn(t);
        },
        openEntityDetail(t) {
          if (arguments.length !== 1) throw TypeError(a);
          if (typeof t == `object` && t && `refId` in t) {
            let n = d(t);
            e.openEntityDetail(n.category, n.refId);
          } else {
            let n = f(t);
            e.dispatchAction({
              handler: `client`,
              type: `open_entity_detail`,
              payload: Object.assign({}, n),
            });
          }
        },
        openUrl(t) {
          if (arguments.length !== 1 || typeof t != `string`)
            throw TypeError(`GenUI.openUrl requires one URL string.`);
          e.openUrl(t);
        },
      });
    }
    e.createDILModelGenUIFacade = l;
    function u(e, t) {
      return t.length <= r && i.exec(t)?.[1] === e;
    }
    e.isDILModelEntityReference = u;
    function d(e) {
      if (typeof e != `object` || !e || Array.isArray(e)) throw TypeError(a);
      let t = e,
        n = Reflect.ownKeys(t),
        r = t.category,
        i = t.refId;
      if (
        n.length !== 2 ||
        n.some((e) => e !== `category` && e !== `refId`) ||
        (r !== `product` && r !== `business`) ||
        typeof i != `string` ||
        !u(r, i)
      )
        throw TypeError(a);
      return { category: r, refId: i };
    }
    function f(e) {
      if (typeof e != `object` || !e || Array.isArray(e)) throw TypeError(a);
      let t = e,
        n = Reflect.ownKeys(t);
      if (
        !n.includes(`category`) ||
        !n.includes(`value`) ||
        n.some((e) => e !== `category` && e !== `value` && e !== `disambig`)
      )
        throw TypeError(a);
      let r = p(t.category, 128).toLowerCase();
      if (o.has(r)) throw TypeError(a);
      return Object.assign(
        { category: r, value: p(t.value, 1024) },
        n.includes(`disambig`) ? { disambig: p(t.disambig, 1024) } : {},
      );
    }
    e.readDILModelNamedEntity = f;
    function p(e, t) {
      if (typeof e != `string` || e.length > t || !e.trim()) throw TypeError(a);
      return e.trim();
    }
    function m(e, t) {
      if (typeof e != `object` || !e || Array.isArray(e))
        throw Error(`GenUI.dispatchAction requires an action object.`);
      let r = e,
        i = { handler: h(r.handler, `handler`) ?? `client` },
        a = h(r.type, `type`);
      a !== void 0 && (i.type = a);
      let o = h(r.loadingBehavior, `loadingBehavior`);
      o !== void 0 && (i.loadingBehavior = o);
      let s = r.payload;
      if (s !== void 0) {
        if (typeof s != `object` || !s || Array.isArray(s))
          throw Error(`GenUI.dispatchAction requires payload to be an object.`);
        ((i.payload = Object.assign({}, s)),
          delete i.payload.followup_metadata);
      }
      let c = r.fallbackAction;
      if (c !== void 0) {
        if (t >= n)
          throw Error(
            `GenUI.dispatchAction exceeds the maximum fallback depth.`,
          );
        i.fallbackAction = m(c, t + 1);
      }
      return i;
    }
    function h(e, t) {
      if (e !== void 0) {
        if (typeof e != `string`)
          throw Error(`GenUI.dispatchAction requires ${t} to be a string.`);
        return e;
      }
    }
    function g(e, t) {
      _(e, t, new WeakSet());
    }
    e.freezeObjectGraph = g;
    function _(e, t, n) {
      if (v(e) && !n.has(e)) {
        (n.add(e), t && _(Object.getPrototypeOf(e), t, n));
        for (let r of Reflect.ownKeys(e)) {
          let i = Object.getOwnPropertyDescriptor(e, r);
          i !== void 0 &&
            (`value` in i
              ? _(i.value, t, n)
              : (_(i.get, t, n), _(i.set, t, n)));
        }
        if ((Object.freeze(e), !Object.isFrozen(e)))
          throw Error(`Failed to freeze an object in the object graph.`);
      }
    }
    function v(e) {
      return (typeof e == `object` && !!e) || typeof e == `function`;
    }
  }),
  Ee = n((e, t) => {
    ((t.path = `dil_renderer/src/DILDictationOwner`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.DILDictationOwner = void 0));
    var n = Te(),
      r = g(),
      i = console,
      a = Object.freeze({
        status: r.DILDictationStatus.Idle,
        transcript: ``,
        error: null,
      });
    e.DILDictationOwner = class {
      constructor(e, t) {
        ((this.runtime = e),
          (this.scheduleRender = t),
          (this.disposed = !1),
          (this.generation = 0),
          (this.state = a),
          (this.start = () => {
            if (this.disposed || this.attempt !== void 0) return;
            let e = this.runtime;
            if (e === void 0) {
              this.update(
                Object.assign(Object.assign({}, a), {
                  status: r.DILDictationStatus.Error,
                  error: {
                    code: `integration_error`,
                    message: `The dictation host service is not configured.`,
                  },
                }),
              );
              return;
            }
            if (!e.isUserInteraction()) return;
            let t = {
              generation: ++this.generation,
              session: void 0,
              startInvoked: !1,
              stopSent: !1,
            };
            ((this.attempt = t),
              (this.state = Object.assign(Object.assign({}, a), {
                status: r.DILDictationStatus.Starting,
              })));
            let n;
            try {
              n = (0, r.normalizeDILDictationOptions)(
                this.options === void 0 ? {} : this.options,
              );
            } catch {
              n = null;
            }
            if (n === null) {
              this.finish(
                t,
                {
                  code: `invalid_options`,
                  message: `Dictation language must be a nonempty string of at most 128 characters.`,
                },
                void 0,
              );
              return;
            }
            if ((this.scheduleRender(), this.isCurrent(t)))
              try {
                let r = e.createSession(n, (e) => this.receive(t, e));
                if (!this.isCurrent(t)) {
                  this.disposeSession(r);
                  return;
                }
                ((t.session = r),
                  (t.startInvoked = !0),
                  r.start(),
                  this.sendStop(t));
              } catch {
                this.commandFailed(t);
              }
          }),
          (this.stop = () => {
            let e = this.attempt;
            e !== void 0 &&
              this.state.status !== r.DILDictationStatus.Stopping &&
              (this.update(
                Object.assign(Object.assign({}, this.state), {
                  status: r.DILDictationStatus.Stopping,
                }),
              ),
              this.sendStop(e));
          }),
          (this.cancel = () => {
            if (this.disposed || (this.attempt === void 0 && this.state === a))
              return;
            let e = this.invalidate();
            if (((this.state = a), e?.session !== void 0)) {
              try {
                e.session.cancel();
              } catch {
                i.warn(`DIL dictation cancellation failed`);
              }
              this.disposeSession(e.session);
            }
            this.scheduleRender();
          }));
      }
      setOptions(e) {
        this.options = e;
      }
      snapshot() {
        return (0, n.hardenApiFacade)(
          Object.assign(Object.assign({}, this.state), {
            start: this.start,
            stop: this.stop,
            cancel: this.cancel,
          }),
        );
      }
      sendStop(e) {
        if (
          this.isCurrent(e) &&
          this.state.status === r.DILDictationStatus.Stopping &&
          e.startInvoked &&
          e.session !== void 0 &&
          !e.stopSent
        ) {
          e.stopSent = !0;
          try {
            e.session.stop();
          } catch {
            this.commandFailed(e);
          }
        }
      }
      dispose() {
        if (this.disposed) return;
        ((this.disposed = !0), (this.options = void 0));
        let e = this.invalidate();
        ((this.state = a),
          e?.session !== void 0 && this.disposeSession(e.session));
      }
      receive(e, t) {
        if (this.isCurrent(e))
          switch (t.kind) {
            case r.DILDictationEventKind.Recording:
              this.state.status === r.DILDictationStatus.Starting &&
                this.update(
                  Object.assign(Object.assign({}, this.state), {
                    status: r.DILDictationStatus.Recording,
                  }),
                );
              break;
            case r.DILDictationEventKind.Transcript:
              this.update(
                Object.assign(Object.assign({}, this.state), {
                  transcript: t.transcript,
                }),
              );
              break;
            case r.DILDictationEventKind.Stopping:
              ((e.stopSent = !0),
                this.update(
                  Object.assign(Object.assign({}, this.state), {
                    status: r.DILDictationStatus.Stopping,
                  }),
                ));
              break;
            case r.DILDictationEventKind.Done:
              this.finish(e, null, t.transcript);
              break;
            case r.DILDictationEventKind.Error:
              this.finish(
                e,
                { code: t.error.code, message: t.error.message },
                void 0,
              );
              break;
            case r.DILDictationEventKind.Cancelled:
              (this.invalidate(),
                (this.state = a),
                e.session !== void 0 && this.disposeSession(e.session),
                this.scheduleRender());
          }
      }
      finish(e, t, n) {
        this.isCurrent(e) &&
          (this.invalidate(),
          (this.state = {
            status:
              t === null
                ? r.DILDictationStatus.Done
                : r.DILDictationStatus.Error,
            transcript: n ?? this.state.transcript,
            error: t,
          }),
          e.session !== void 0 && this.disposeSession(e.session),
          this.scheduleRender());
      }
      commandFailed(e) {
        (i.warn(`DIL dictation host command failed`),
          this.finish(
            e,
            {
              code: `host_error`,
              message: `Dictation could not complete. Please try again.`,
            },
            void 0,
          ));
      }
      invalidate() {
        let e = this.attempt;
        return ((this.attempt = void 0), this.generation++, e);
      }
      isCurrent(e) {
        return !this.disposed && e.generation === this.generation;
      }
      update(e) {
        ((this.state = e), this.scheduleRender());
      }
      disposeSession(e) {
        try {
          e.dispose();
        } catch {
          i.warn(`DIL dictation session disposal failed`);
        }
      }
    };
  });
function De() {
  return (De = e(() => {
    (r(), Ee());
  }))();
}
var Oe = n((e, t) => {
    ((t.path = `dil_renderer/src/DILSpeechSynthesis`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.sanitizeDILSpeechState =
        e.normalizeDILSpeechSource =
        e.UNAVAILABLE_DIL_SPEECH =
        e.normalizeDILSpeechRequestLog =
        e.DILSpeechFailureStage =
        e.DILSpeechStatus =
          void 0));
    var n;
    (function (e) {
      ((e.Idle = `idle`), (e.Loading = `loading`), (e.Playing = `playing`));
    })(n || (e.DILSpeechStatus = n = {}));
    var r;
    (function (e) {
      ((e.Play = `play`),
        (e.Request = `request`),
        (e.Response = `response`),
        (e.Streaming = `streaming`));
    })(r || (e.DILSpeechFailureStage = r = {}));
    var i = console,
      a = [`event_name`, `statsig_event_name`, `structured_event_name`];
    function o(e) {
      try {
        if (typeof e != `object` || !e || Array.isArray(e)) return;
        let t = e,
          n = {};
        for (let e of a) {
          let r = t[e];
          if (r !== void 0) {
            if (typeof r != `string` || !r.trim() || r.length > 256) return;
            n[e] = r;
          }
        }
        if (Object.keys(n).length === 0) return;
        let r = t.event_data;
        if (r !== void 0) {
          if (typeof r != `object` || !r || Array.isArray(r)) return;
          let e = Object.keys(r);
          if (e.length > 32) return;
          let t = Object.create(null);
          for (let n of e) {
            let e = r[n];
            if (
              n.length > 128 ||
              !(
                e === null ||
                typeof e == `boolean` ||
                (typeof e == `string` && e.length <= 2048) ||
                (typeof e == `number` && Number.isFinite(e))
              )
            )
              return;
            t[n] = e;
          }
          n.event_data = t;
        }
        if (JSON.stringify(n).length <= 16384) return n;
      } catch {
        i.warn(`DIL speech logging metadata could not be read`);
      }
    }
    ((e.normalizeDILSpeechRequestLog = o),
      (e.UNAVAILABLE_DIL_SPEECH = Object.freeze({
        status: n.Idle,
        available: !1,
        error: null,
      })));
    var s = {
      language: 128,
      pronunciationHint: 4096,
      version: 256,
      source: 128,
    };
    function c(e) {
      if (typeof e != `object` || !e) return null;
      let t = e,
        n = t.text;
      if (typeof n != `string` || !n.trim() || n.length > 32768) return null;
      let r = { text: n };
      for (let e of Object.keys(s)) {
        let n = t[e];
        if (n === void 0) continue;
        let i = s[e];
        if (typeof n != `string` || n.length > i) return null;
        (e !== `version` || n !== ``) && (r[e] = n);
      }
      let i = t.playbackSpeed;
      return (
        typeof i == `number` &&
          Number.isFinite(i) &&
          i >= 0.25 &&
          i <= 4 &&
          (r.playbackSpeed = i),
        r
      );
    }
    e.normalizeDILSpeechSource = c;
    function l(t) {
      if (typeof t != `object` || !t) return e.UNAVAILABLE_DIL_SPEECH;
      let i = t,
        a = null;
      if (i.error !== null && typeof i.error == `object`) {
        let e = i.error,
          t = e.failureStage;
        if (
          t === r.Play ||
          t === r.Request ||
          t === r.Response ||
          t === r.Streaming
        ) {
          let n = e.httpStatus;
          a = Object.assign(
            { failureStage: t },
            typeof n == `number` && Number.isInteger(n) && n >= 100 && n <= 599
              ? { httpStatus: n }
              : {},
          );
        }
      }
      return {
        available: i.available === !0,
        status:
          a === null && (i.status === n.Loading || i.status === n.Playing)
            ? i.status
            : n.Idle,
        error: a,
      };
    }
    e.sanitizeDILSpeechState = l;
  }),
  ke;
function Ae() {
  return (Ae = e(() => {
    ((ke = Oe()),
      h(),
      ke.DILSpeechStatus.Idle,
      ke.DILSpeechStatus.Loading,
      ke.DILSpeechStatus.Playing,
      ke.DILSpeechFailureStage.Play,
      ke.DILSpeechFailureStage.Request,
      ke.DILSpeechFailureStage.Response,
      ke.DILSpeechFailureStage.Streaming);
  }))();
}
function je() {
  return (je = e(() => {
    (we(), De(), Ae());
  }))();
}
function Me() {
  return (Me = e(() => {}))();
}
function Ne(e) {
  if (!e || typeof e != `object`) return null;
  let t = e[Fe];
  return typeof t == `function` ? t() : null;
}
function Pe(e) {
  return (
    !!e && typeof e == `object` && !Array.isArray(e) && e.__dilMessenger === Ie
  );
}
var Fe, Ie;
function Le() {
  return (Le = e(() => {
    ((Fe = Symbol(`DilMessenger`)), (Ie = `html-view`));
  }))();
}
var Re;
function ze() {
  return (ze = e(() => {
    ((Re =
      `AggregateError.Array.ArrayBuffer.Atomics.BigInt.BigInt64Array.BigUint64Array.Boolean.DataView.Date.Error.EvalError.FinalizationRegistry.Float32Array.Float64Array.Infinity.Int16Array.Int32Array.Int8Array.Intl.Iterator.JSON.Map.Math.NaN.Number.Object.Promise.Proxy.RangeError.ReferenceError.Reflect.RegExp.Set.String.Symbol.SyntaxError.TypeError.URIError.Uint16Array.Uint32Array.Uint8Array.Uint8ClampedArray.WeakMap.WeakRef.WeakSet.decodeURI.decodeURIComponent.encodeURI.encodeURIComponent.isFinite.isNaN.parseFloat.parseInt.undefined`.split(
        `.`,
      )),
      new Set(Re));
  }))();
}
function Be() {
  return (Be = e(() => {
    ze();
  }))();
}
function Ve(e) {
  return typeof e == `string` && /^callback_\d+$/.test(e);
}
function He(e, t) {
  return Object.fromEntries(
    Object.entries(e)
      .filter(([e]) => e !== `children` && e !== `ref`)
      .map(([e, n]) => [e, qe(n, t)]),
  );
}
function Ue(e, t) {
  (Ge(e, t), e.push(t));
}
function We(e, t, n) {
  Ge(e, t);
  let r = e.indexOf(n);
  if (r === -1) {
    e.push(t);
    return;
  }
  e.splice(r, 0, t);
}
function Ge(e, t) {
  let n = e.indexOf(t);
  n !== -1 && e.splice(n, 1);
}
function Ke(e) {
  let t = e.flatMap((e) => {
    let t = Je(e);
    return t == null ? [] : [t];
  });
  return t.length === 0 ? null : t.length === 1 ? t[0] : t;
}
function qe(e, t) {
  let n = Ne(e);
  return n
    ? qe(
        {
          __dilMessenger: `html-view`,
          channelId: n.channelId,
          commands: n.commands,
          onEvent: n.onEvent,
        },
        t,
      )
    : typeof e == `function`
      ? t(e)
      : Array.isArray(e)
        ? e.map((e) => qe(e, t))
        : e && typeof e == `object`
          ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, qe(n, t)]))
          : e === void 0
            ? null
            : e === null ||
                typeof e == `string` ||
                typeof e == `number` ||
                typeof e == `boolean`
              ? e
              : String(e);
}
function Je(e) {
  if (e.hidden) return null;
  if (Ye(e)) return e.text;
  if (e.elementPropName != null) return Ke(e.children);
  let t = Object.fromEntries(
    e.children.flatMap((e) =>
      Ye(e) || e.elementPropName == null
        ? []
        : [[e.elementPropName, e.hidden ? null : Ke(e.children)]],
    ),
  );
  return {
    children: e.children.flatMap((e) => {
      if (!Ye(e) && e.elementPropName != null) return [];
      let t = Je(e);
      return t == null ? [] : [t];
    }),
    ...(e.key == null ? {} : { key: e.key }),
    props: { ...e.props, ...t },
    type: e.type,
  };
}
function Ye(e) {
  return `text` in e;
}
function Xe() {
  return (Xe = e(() => {
    Le();
  }))();
}
function Ze(e) {
  return $e.get(e) ?? null;
}
function Qe(e, t) {
  let n = t[rt];
  return e === et && t[nt] === tt && typeof n == `string` ? n : null;
}
var $e, et, tt, nt, rt;
function it() {
  return (it = e(() => {
    (r(),
      Me(),
      ($e = new WeakMap()),
      (et = `__dil_internal_element_prop_slot__`),
      (tt = {}),
      (nt = `__dilInternalElementPropSlot`),
      (rt = `__dilInternalElementPropName`));
  }))();
}
function at() {
  return (at = e(() => {
    (globalThis.setInterval.bind(globalThis),
      globalThis.clearInterval.bind(globalThis));
  }))();
}
var ot = n((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n; ) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o; ) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = typeof setTimeout == `function` ? setTimeout : null,
      _ = typeof clearTimeout == `function` ? clearTimeout : null,
      v = typeof setImmediate < `u` ? setImmediate : null;
    function y(e) {
      for (var i = n(l); i !== null; ) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function ee(e) {
      if (((h = !1), y(e), !m)) {
        if (n(c) !== null) ((m = !0), ue());
        else {
          var t = n(l);
          t !== null && de(ee, t.startTime - e);
        }
      }
    }
    var te = !1,
      ne = -1,
      re = 5,
      ie = -1;
    function ae() {
      return !(e.unstable_now() - ie < re);
    }
    function oe() {
      if (te) {
        var t = e.unstable_now();
        ie = t;
        var i = !0;
        try {
          a: {
            ((m = !1), h && ((h = !1), _(ne), (ne = -1)), (p = !0));
            var a = f;
            try {
              b: {
                for (
                  y(t), d = n(c);
                  d !== null && !(d.expirationTime > t && ae());

                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), y(t), (i = !0));
                      break b;
                    }
                    (d === n(c) && r(c), y(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && de(ee, u.startTime - t), (i = !1));
                }
              }
              break a;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
            i = void 0;
          }
        } finally {
          i ? se() : (te = !1);
        }
      }
    }
    var se;
    if (typeof v == `function`)
      se = function () {
        v(oe);
      };
    else if (typeof MessageChannel < `u`) {
      var ce = new MessageChannel(),
        le = ce.port2;
      ((ce.port1.onmessage = oe),
        (se = function () {
          le.postMessage(null);
        }));
    } else
      se = function () {
        g(oe, 0);
      };
    function ue() {
      te || ((te = !0), se());
    }
    function de(t, n) {
      ne = g(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_continueExecution = function () {
        m || p || ((m = !0), ue());
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (re = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_getFirstCallbackNode = function () {
        return n(c);
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_pauseExecution = function () {}),
      (e.unstable_requestPaint = function () {}),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (_(ne), (ne = -1)) : (h = !0), de(ee, a - o)))
            : ((r.sortIndex = s), t(c, r), m || p || ((m = !0), ue())),
          r
        );
      }),
      (e.unstable_shouldYield = ae),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  st = n((e, t) => {
    t.exports = ot();
  }),
  ct = n((e, t) => {
    ((t.exports = function (e) {
      function t(e, t, n, r) {
        return new la(e, t, n, r);
      }
      function n() {}
      function i(e) {
        var t = `https://react.dev/errors/` + e;
        if (1 < arguments.length) {
          t += `?args[]=` + encodeURIComponent(arguments[1]);
          for (var n = 2; n < arguments.length; n++)
            t += `&args[]=` + encodeURIComponent(arguments[n]);
        }
        return (
          `Minified React error #` +
          e +
          `; visit ` +
          t +
          ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
        );
      }
      function a(e) {
        return typeof e != `object` || !e
          ? null
          : ((e = (Wa && e[Wa]) || e[`@@iterator`]),
            typeof e == `function` ? e : null);
      }
      function o(e) {
        if (e == null) return null;
        if (typeof e == `function`)
          return e.$$typeof === Ga ? null : e.displayName || e.name || null;
        if (typeof e == `string`) return e;
        switch (e) {
          case ja:
            return `Fragment`;
          case Aa:
            return `Portal`;
          case Na:
            return `Profiler`;
          case Ma:
            return `StrictMode`;
          case Ra:
            return `Suspense`;
          case za:
            return `SuspenseList`;
        }
        if (typeof e == `object`)
          switch (e.$$typeof) {
            case Ia:
              return (e.displayName || `Context`) + `.Provider`;
            case Fa:
              return (e._context.displayName || `Context`) + `.Consumer`;
            case La:
              var t = e.render;
              return (
                (e = e.displayName),
                (e ||=
                  ((e = t.displayName || t.name || ``),
                  e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
                e
              );
            case Ba:
              return (
                (t = e.displayName || null),
                t === null ? o(e.type) || `Memo` : t
              );
            case Va:
              ((t = e._payload), (e = e._init));
              try {
                return o(e(t));
              } catch {}
          }
        return null;
      }
      function s(e) {
        if (Ka === void 0)
          try {
            throw Error();
          } catch (e) {
            var t = e.stack.trim().match(/\n( *(at )?)/);
            ((Ka = (t && t[1]) || ``),
              (qa =
                -1 <
                e.stack.indexOf(`
    at`)
                  ? ` (<anonymous>)`
                  : -1 < e.stack.indexOf(`@`)
                    ? `@unknown:0:0`
                    : ``));
          }
        return (
          `
` +
          Ka +
          e +
          qa
        );
      }
      function c(e, t) {
        if (!e || Ja) return ``;
        Ja = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          var r = {
            DetermineComponentFrameRoot: function () {
              try {
                if (t) {
                  var n = function () {
                    throw Error();
                  };
                  if (
                    (Object.defineProperty(n.prototype, "props", {
                      set: function () {
                        throw Error();
                      },
                    }),
                    typeof Reflect == `object` && Reflect.construct)
                  ) {
                    try {
                      Reflect.construct(n, []);
                    } catch (e) {
                      var r = e;
                    }
                    Reflect.construct(e, [], n);
                  } else {
                    try {
                      n.call();
                    } catch (e) {
                      r = e;
                    }
                    e.call(n.prototype);
                  }
                } else {
                  try {
                    throw Error();
                  } catch (e) {
                    r = e;
                  }
                  (n = e()) &&
                    typeof n.catch == `function` &&
                    n.catch(function () {});
                }
              } catch (e) {
                if (e && r && typeof e.stack == `string`)
                  return [e.stack, r.stack];
              }
              return [null, null];
            },
          };
          r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
          var i = Object.getOwnPropertyDescriptor(
            r.DetermineComponentFrameRoot,
            `name`,
          );
          i &&
            i.configurable &&
            Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
              value: `DetermineComponentFrameRoot`,
            });
          var a = r.DetermineComponentFrameRoot(),
            o = a[0],
            c = a[1];
          if (o && c) {
            var l = o.split(`
`),
              u = c.split(`
`);
            for (
              i = r = 0;
              r < l.length && !l[r].includes(`DetermineComponentFrameRoot`);

            )
              r++;
            for (
              ;
              i < u.length && !u[i].includes(`DetermineComponentFrameRoot`);

            )
              i++;
            if (r === l.length || i === u.length)
              for (
                r = l.length - 1, i = u.length - 1;
                1 <= r && 0 <= i && l[r] !== u[i];

              )
                i--;
            for (; 1 <= r && 0 <= i; r--, i--)
              if (l[r] !== u[i]) {
                if (r !== 1 || i !== 1)
                  do
                    if ((r--, i--, 0 > i || l[r] !== u[i])) {
                      var d =
                        `
` + l[r].replace(` at new `, ` at `);
                      return (
                        e.displayName &&
                          d.includes(`<anonymous>`) &&
                          (d = d.replace(`<anonymous>`, e.displayName)),
                        d
                      );
                    }
                  while (1 <= r && 0 <= i);
                break;
              }
          }
        } finally {
          ((Ja = !1), (Error.prepareStackTrace = n));
        }
        return (n = e ? e.displayName || e.name : ``) ? s(n) : ``;
      }
      function l(e) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            return s(e.type);
          case 16:
            return s(`Lazy`);
          case 13:
            return s(`Suspense`);
          case 19:
            return s(`SuspenseList`);
          case 0:
          case 15:
            return ((e = c(e.type, !1)), e);
          case 11:
            return ((e = c(e.type.render, !1)), e);
          case 1:
            return ((e = c(e.type, !0)), e);
          default:
            return ``;
        }
      }
      function u(e) {
        try {
          var t = ``;
          do ((t += l(e)), (e = e.return));
          while (e);
          return t;
        } catch (e) {
          return (
            `
Error generating stack: ` +
            e.message +
            `
` +
            e.stack
          );
        }
      }
      function d(e) {
        var t = e,
          n = e;
        if (e.alternate) for (; t.return; ) t = t.return;
        else {
          e = t;
          do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
          while (e);
        }
        return t.tag === 3 ? n : null;
      }
      function f(e) {
        if (d(e) !== e) throw Error(i(188));
      }
      function p(e) {
        var t = e.alternate;
        if (!t) {
          if (((t = d(e)), t === null)) throw Error(i(188));
          return t === e ? e : null;
        }
        for (var n = e, r = t; ; ) {
          var a = n.return;
          if (a === null) break;
          var o = a.alternate;
          if (o === null) {
            if (((r = a.return), r !== null)) {
              n = r;
              continue;
            }
            break;
          }
          if (a.child === o.child) {
            for (o = a.child; o; ) {
              if (o === n) return (f(a), e);
              if (o === r) return (f(a), t);
              o = o.sibling;
            }
            throw Error(i(188));
          }
          if (n.return !== r.return) ((n = a), (r = o));
          else {
            for (var s = !1, c = a.child; c; ) {
              if (c === n) {
                ((s = !0), (n = a), (r = o));
                break;
              }
              if (c === r) {
                ((s = !0), (r = a), (n = o));
                break;
              }
              c = c.sibling;
            }
            if (!s) {
              for (c = o.child; c; ) {
                if (c === n) {
                  ((s = !0), (n = o), (r = a));
                  break;
                }
                if (c === r) {
                  ((s = !0), (r = o), (n = a));
                  break;
                }
                c = c.sibling;
              }
              if (!s) throw Error(i(189));
            }
          }
          if (n.alternate !== r) throw Error(i(190));
        }
        if (n.tag !== 3) throw Error(i(188));
        return n.stateNode.current === n ? e : t;
      }
      function m(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6) return e;
        for (e = e.child; e !== null; ) {
          if (((t = m(e)), t !== null)) return t;
          e = e.sibling;
        }
        return null;
      }
      function h(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6) return e;
        for (e = e.child; e !== null; ) {
          if (e.tag !== 4 && ((t = h(e)), t !== null)) return t;
          e = e.sibling;
        }
        return null;
      }
      function g(e) {
        return { current: e };
      }
      function _(e) {
        0 > Qs || ((e.current = Zs[Qs]), (Zs[Qs] = null), Qs--);
      }
      function v(e, t) {
        (Qs++, (Zs[Qs] = e.current), (e.current = t));
      }
      function y(e) {
        return ((e >>>= 0), e === 0 ? 32 : (31 - ((tc(e) / nc) | 0)) | 0);
      }
      function ee(e) {
        var t = e & 42;
        if (t !== 0) return t;
        switch (e & -e) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
            return 64;
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return e & 4194176;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return e & 62914560;
          case 67108864:
            return 67108864;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 0;
          default:
            return e;
        }
      }
      function te(e, t) {
        var n = e.pendingLanes;
        if (n === 0) return 0;
        var r = 0,
          i = e.suspendedLanes,
          a = e.pingedLanes,
          o = e.warmLanes;
        e = e.finishedLanes !== 0;
        var s = n & 134217727;
        return (
          s === 0
            ? ((s = n & ~i),
              s === 0
                ? a === 0
                  ? e || ((o = n & ~o), o !== 0 && (r = ee(o)))
                  : (r = ee(a))
                : (r = ee(s)))
            : ((n = s & ~i),
              n === 0
                ? ((a &= s),
                  a === 0
                    ? e || ((o = s & ~o), o !== 0 && (r = ee(o)))
                    : (r = ee(a)))
                : (r = ee(n))),
          r === 0
            ? 0
            : t !== 0 &&
                t !== r &&
                (t & i) === 0 &&
                ((i = r & -r),
                (o = t & -t),
                i >= o || (i === 32 && o & 4194176))
              ? t
              : r
        );
      }
      function ne(e, t) {
        return (
          (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
        );
      }
      function re(e, t) {
        switch (e) {
          case 1:
          case 2:
          case 4:
          case 8:
            return t + 250;
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return t + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
            return -1;
          case 67108864:
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function ie() {
        var e = rc;
        return ((rc <<= 1), !(rc & 4194176) && (rc = 128), e);
      }
      function ae() {
        var e = ic;
        return ((ic <<= 1), !(ic & 62914560) && (ic = 4194304), e);
      }
      function oe(e) {
        for (var t = [], n = 0; 31 > n; n++) t.push(e);
        return t;
      }
      function se(e, t) {
        ((e.pendingLanes |= t),
          t !== 268435456 &&
            ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
      }
      function ce(e, t, n, r, i, a) {
        var o = e.pendingLanes;
        ((e.pendingLanes = n),
          (e.suspendedLanes = 0),
          (e.pingedLanes = 0),
          (e.warmLanes = 0),
          (e.expiredLanes &= n),
          (e.entangledLanes &= n),
          (e.errorRecoveryDisabledLanes &= n),
          (e.shellSuspendCounter = 0));
        var s = e.entanglements,
          c = e.expirationTimes,
          l = e.hiddenUpdates;
        for (n = o & ~n; 0 < n; ) {
          var u = 31 - ec(n),
            d = 1 << u;
          ((s[u] = 0), (c[u] = -1));
          var f = l[u];
          if (f !== null)
            for (l[u] = null, u = 0; u < f.length; u++) {
              var p = f[u];
              p !== null && (p.lane &= -536870913);
            }
          n &= ~d;
        }
        (r !== 0 && le(e, r, 0),
          a !== 0 &&
            i === 0 &&
            e.tag !== 0 &&
            (e.suspendedLanes |= a & ~(o & ~t)));
      }
      function le(e, t, n) {
        ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
        var r = 31 - ec(t);
        ((e.entangledLanes |= t),
          (e.entanglements[r] =
            e.entanglements[r] | 1073741824 | (n & 4194218)));
      }
      function ue(e, t) {
        var n = (e.entangledLanes |= t);
        for (e = e.entanglements; n; ) {
          var r = 31 - ec(n),
            i = 1 << r;
          ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
        }
      }
      function de(e) {
        return (
          (e &= -e),
          2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
        );
      }
      function fe(e) {
        if (_c && typeof _c.onCommitFiberRoot == `function`)
          try {
            _c.onCommitFiberRoot(gc, e, void 0, (e.current.flags & 128) == 128);
          } catch {}
      }
      function pe(e) {
        if (
          (typeof mc == `function` && hc(e),
          _c && typeof _c.setStrictMode == `function`)
        )
          try {
            _c.setStrictMode(gc, e);
          } catch {}
      }
      function me(e, t) {
        return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
      }
      function b(e, t) {
        if (typeof e == `object` && e) {
          var n = yc.get(e);
          return n === void 0
            ? ((t = { value: e, source: t, stack: u(t) }), yc.set(e, t), t)
            : n;
        }
        return { value: e, source: t, stack: u(t) };
      }
      function he(e, t) {
        ((bc[xc++] = Cc), (bc[xc++] = Sc), (Sc = e), (Cc = t));
      }
      function ge(e, t, n) {
        ((wc[Tc++] = Dc), (wc[Tc++] = Oc), (wc[Tc++] = Ec), (Ec = e));
        var r = Dc;
        e = Oc;
        var i = 32 - ec(r) - 1;
        ((r &= ~(1 << i)), (n += 1));
        var a = 32 - ec(t) + i;
        if (30 < a) {
          var o = i - (i % 5);
          ((a = (r & ((1 << o) - 1)).toString(32)),
            (r >>= o),
            (i -= o),
            (Dc = (1 << (32 - ec(t) + i)) | (n << i) | r),
            (Oc = a + e));
        } else ((Dc = (1 << a) | (n << i) | r), (Oc = e));
      }
      function _e(e) {
        e.return !== null && (he(e, 1), ge(e, 1, 0));
      }
      function ve(e) {
        for (; e === Sc; )
          ((Sc = bc[--xc]), (bc[xc] = null), (Cc = bc[--xc]), (bc[xc] = null));
        for (; e === Ec; )
          ((Ec = wc[--Tc]),
            (wc[Tc] = null),
            (Oc = wc[--Tc]),
            (wc[Tc] = null),
            (Dc = wc[--Tc]),
            (wc[Tc] = null));
      }
      function ye(e, t) {
        (v(Ac, t), v(kc, e), v(F, null), (e = eo(t)), _(F), v(F, e));
      }
      function be() {
        (_(F), _(kc), _(Ac));
      }
      function xe(e) {
        e.memoizedState !== null && v(jc, e);
        var t = F.current,
          n = to(t, e.type);
        t !== n && (v(kc, e), v(F, n));
      }
      function Se(e) {
        (kc.current === e && (_(F), _(kc)),
          jc.current === e &&
            (_(jc), po ? (Oo._currentValue = Do) : (Oo._currentValue2 = Do)));
      }
      function Ce(e) {
        throw (Oe(b(Error(i(418, ``)), e)), Pc);
      }
      function we(e, t) {
        if (!ho) throw Error(i(175));
        xs(e.stateNode, e.type, e.memoizedProps, t, e) || Ce(e);
      }
      function Te(e) {
        for (I = e.return; I; )
          switch (I.tag) {
            case 3:
            case 27:
              Nc = !0;
              return;
            case 5:
            case 13:
              Nc = !1;
              return;
            default:
              I = I.return;
          }
      }
      function Ee(e) {
        if (!ho || e !== I) return !1;
        if (!R) return (Te(e), (R = !0), !1);
        var t = !1;
        if (
          (P
            ? e.tag !== 3 &&
              e.tag !== 27 &&
              (e.tag !== 5 || (ks(e.type) && !so(e.type, e.memoizedProps))) &&
              (t = !0)
            : e.tag !== 3 &&
              (e.tag !== 5 || (ks(e.type) && !so(e.type, e.memoizedProps))) &&
              (t = !0),
          t && L && Ce(e),
          Te(e),
          e.tag === 13)
        ) {
          if (!ho) throw Error(i(316));
          if (
            ((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e)
          )
            throw Error(i(317));
          L = ws(e);
        } else L = I ? ms(e.stateNode) : null;
        return !0;
      }
      function De() {
        ho && ((L = I = null), (R = !1));
      }
      function Oe(e) {
        Mc === null ? (Mc = [e]) : Mc.push(e);
      }
      function ke() {
        for (var e = Ic, t = (Lc = Ic = 0); t < e; ) {
          var n = Fc[t];
          Fc[t++] = null;
          var r = Fc[t];
          Fc[t++] = null;
          var i = Fc[t];
          Fc[t++] = null;
          var a = Fc[t];
          if (((Fc[t++] = null), r !== null && i !== null)) {
            var o = r.pending;
            (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
              (r.pending = i));
          }
          a !== 0 && Ne(n, i, a);
        }
      }
      function Ae(e, t, n, r) {
        ((Fc[Ic++] = e),
          (Fc[Ic++] = t),
          (Fc[Ic++] = n),
          (Fc[Ic++] = r),
          (Lc |= r),
          (e.lanes |= r),
          (e = e.alternate),
          e !== null && (e.lanes |= r));
      }
      function je(e, t, n, r) {
        return (Ae(e, t, n, r), Pe(e));
      }
      function Me(e, t) {
        return (Ae(e, null, null, t), Pe(e));
      }
      function Ne(e, t, n) {
        e.lanes |= n;
        var r = e.alternate;
        r !== null && (r.lanes |= n);
        for (var i = !1, a = e.return; a !== null; )
          ((a.childLanes |= n),
            (r = a.alternate),
            r !== null && (r.childLanes |= n),
            a.tag === 22 &&
              ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
            (e = a),
            (a = a.return));
        i &&
          t !== null &&
          e.tag === 3 &&
          ((a = e.stateNode),
          (i = 31 - ec(n)),
          (a = a.hiddenUpdates),
          (e = a[i]),
          e === null ? (a[i] = [t]) : e.push(t),
          (t.lane = n | 536870912));
      }
      function Pe(e) {
        if (50 < _u) throw ((_u = 0), (vu = null), Error(i(185)));
        for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
        return e.tag === 3 ? e.stateNode : null;
      }
      function Fe(e) {
        (e !== zc &&
          e.next === null &&
          (zc === null ? (Rc = zc = e) : (zc = zc.next = e)),
          (Vc = !0),
          Bc || ((Bc = !0), Ve(Le)));
      }
      function Ie(e, t) {
        if (!Hc && Vc) {
          Hc = !0;
          do
            for (var n = !1, r = Rc; r !== null; ) {
              if (!t) {
                if (e !== 0) {
                  var i = r.pendingLanes;
                  if (i === 0) var a = 0;
                  else {
                    var o = r.suspendedLanes,
                      s = r.pingedLanes;
                    ((a = (1 << (31 - ec(42 | e) + 1)) - 1),
                      (a &= i & ~(o & ~s)),
                      (a =
                        a & 201326677 ? (a & 201326677) | 1 : a ? a | 2 : 0));
                  }
                  a !== 0 && ((n = !0), Be(r, a));
                } else
                  ((a = Z),
                    (a = te(r, r === Y ? a : 0)),
                    !(a & 3) || ne(r, a) || ((n = !0), Be(r, a)));
              }
              r = r.next;
            }
          while (n);
          Hc = !1;
        }
      }
      function Le() {
        Vc = Bc = !1;
        var e = 0;
        Uc !== 0 && (bo() && (e = Uc), (Uc = 0));
        for (var t = lc(), n = null, r = Rc; r !== null; ) {
          var i = r.next,
            a = Re(r, t);
          (a === 0
            ? ((r.next = null),
              n === null ? (Rc = i) : (n.next = i),
              i === null && (zc = n))
            : ((n = r), (e !== 0 || a & 3) && (Vc = !0)),
            (r = i));
        }
        Ie(e, !1);
      }
      function Re(e, t) {
        for (
          var n = e.suspendedLanes,
            r = e.pingedLanes,
            i = e.expirationTimes,
            a = e.pendingLanes & -62914561;
          0 < a;

        ) {
          var o = 31 - ec(a),
            s = 1 << o,
            c = i[o];
          (c === -1
            ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = re(s, t))
            : c <= t && (e.expiredLanes |= s),
            (a &= ~s));
        }
        if (
          ((t = Y),
          (n = Z),
          (n = te(e, e === t ? n : 0)),
          (r = e.callbackNode),
          n === 0 || (e === t && Q === 2) || e.cancelPendingCommit !== null)
        )
          return (
            r !== null && r !== null && oc(r),
            (e.callbackNode = null),
            (e.callbackPriority = 0)
          );
        if (!(n & 3) || ne(e, n)) {
          if (((t = n & -n), t === e.callbackPriority)) return t;
          switch ((r !== null && oc(r), de(n))) {
            case 2:
            case 8:
              n = dc;
              break;
            case 32:
              n = fc;
              break;
            case 268435456:
              n = pc;
              break;
            default:
              n = fc;
          }
          return (
            (r = ze.bind(null, e)),
            (n = ac(n, r)),
            (e.callbackPriority = t),
            (e.callbackNode = n),
            t
          );
        }
        return (
          r !== null && r !== null && oc(r),
          (e.callbackPriority = 2),
          (e.callbackNode = null),
          2
        );
      }
      function ze(e, t) {
        var n = e.callbackNode;
        if (ta() && e.callbackNode !== n) return null;
        var r = Z;
        return (
          (r = te(e, e === Y ? r : 0)),
          r === 0
            ? null
            : (Ai(e, r, t),
              Re(e, lc()),
              e.callbackNode != null && e.callbackNode === n
                ? ze.bind(null, e)
                : null)
        );
      }
      function Be(e, t) {
        if (ta()) return null;
        Ai(e, t, !0);
      }
      function Ve(e) {
        Ao
          ? jo(function () {
              J & 6 ? ac(uc, e) : e();
            })
          : ac(uc, e);
      }
      function He() {
        return (Uc === 0 && (Uc = ie()), Uc);
      }
      function Ue(e, t) {
        if (Wc === null) {
          var n = (Wc = []);
          ((Gc = 0),
            (Kc = He()),
            (qc = {
              status: `pending`,
              value: void 0,
              then: function (e) {
                n.push(e);
              },
            }));
        }
        return (Gc++, t.then(We, We), t);
      }
      function We() {
        if (--Gc === 0 && Wc !== null) {
          qc !== null && (qc.status = `fulfilled`);
          var e = Wc;
          ((Wc = null), (Kc = 0), (qc = null));
          for (var t = 0; t < e.length; t++) (0, e[t])();
        }
      }
      function Ge(e, t) {
        var n = [],
          r = {
            status: `pending`,
            value: null,
            reason: null,
            then: function (e) {
              n.push(e);
            },
          };
        return (
          e.then(
            function () {
              ((r.status = `fulfilled`), (r.value = t));
              for (var e = 0; e < n.length; e++) (0, n[e])(t);
            },
            function (e) {
              for (
                r.status = `rejected`, r.reason = e, e = 0;
                e < n.length;
                e++
              )
                (0, n[e])(void 0);
            },
          ),
          r
        );
      }
      function Ke(e) {
        e.updateQueue = {
          baseState: e.memoizedState,
          firstBaseUpdate: null,
          lastBaseUpdate: null,
          shared: { pending: null, lanes: 0, hiddenCallbacks: null },
          callbacks: null,
        };
      }
      function qe(e, t) {
        ((e = e.updateQueue),
          t.updateQueue === e &&
            (t.updateQueue = {
              baseState: e.baseState,
              firstBaseUpdate: e.firstBaseUpdate,
              lastBaseUpdate: e.lastBaseUpdate,
              shared: e.shared,
              callbacks: null,
            }));
      }
      function Je(e) {
        return { lane: e, tag: 0, payload: null, callback: null, next: null };
      }
      function Ye(e, t, n) {
        var r = e.updateQueue;
        if (r === null) return null;
        if (((r = r.shared), J & 2)) {
          var i = r.pending;
          return (
            i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
            (r.pending = t),
            (t = Pe(e)),
            Ne(e, null, n),
            t
          );
        }
        return (Ae(e, r, t, n), Pe(e));
      }
      function Xe(e, t, n) {
        if (
          ((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194176))
        ) {
          var r = t.lanes;
          ((r &= e.pendingLanes), (n |= r), (t.lanes = n), ue(e, n));
        }
      }
      function Ze(e, t) {
        var n = e.updateQueue,
          r = e.alternate;
        if (r !== null && ((r = r.updateQueue), n === r)) {
          var i = null,
            a = null;
          if (((n = n.firstBaseUpdate), n !== null)) {
            do {
              var o = {
                lane: n.lane,
                tag: n.tag,
                payload: n.payload,
                callback: null,
                next: null,
              };
              (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
            } while (n !== null);
            a === null ? (i = a = t) : (a = a.next = t);
          } else i = a = t;
          ((n = {
            baseState: r.baseState,
            firstBaseUpdate: i,
            lastBaseUpdate: a,
            shared: r.shared,
            callbacks: r.callbacks,
          }),
            (e.updateQueue = n));
          return;
        }
        ((e = n.lastBaseUpdate),
          e === null ? (n.firstBaseUpdate = t) : (e.next = t),
          (n.lastBaseUpdate = t));
      }
      function Qe() {
        if (Yc) {
          var e = qc;
          if (e !== null) throw e;
        }
      }
      function $e(e, t, n, r) {
        Yc = !1;
        var i = e.updateQueue;
        Jc = !1;
        var a = i.firstBaseUpdate,
          o = i.lastBaseUpdate,
          s = i.shared.pending;
        if (s !== null) {
          i.shared.pending = null;
          var c = s,
            l = c.next;
          ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
          var u = e.alternate;
          u !== null &&
            ((u = u.updateQueue),
            (s = u.lastBaseUpdate),
            s !== o &&
              (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
              (u.lastBaseUpdate = c)));
        }
        if (a !== null) {
          var d = i.baseState;
          ((o = 0), (u = l = c = null), (s = a));
          do {
            var f = s.lane & -536870913,
              p = f !== s.lane;
            if (p ? (Z & f) === f : (r & f) === f) {
              (f !== 0 && f === Kc && (Yc = !0),
                u !== null &&
                  (u = u.next =
                    {
                      lane: 0,
                      tag: s.tag,
                      payload: s.payload,
                      callback: null,
                      next: null,
                    }));
              a: {
                var m = e,
                  h = s;
                f = t;
                var g = n;
                switch (h.tag) {
                  case 1:
                    if (((m = h.payload), typeof m == `function`)) {
                      d = m.call(g, d, f);
                      break a;
                    }
                    d = m;
                    break a;
                  case 3:
                    m.flags = (m.flags & -65537) | 128;
                  case 0:
                    if (
                      ((m = h.payload),
                      (f = typeof m == `function` ? m.call(g, d, f) : m),
                      f == null)
                    )
                      break a;
                    d = Da({}, d, f);
                    break a;
                  case 2:
                    Jc = !0;
                }
              }
              ((f = s.callback),
                f !== null &&
                  ((e.flags |= 64),
                  p && (e.flags |= 8192),
                  (p = i.callbacks),
                  p === null ? (i.callbacks = [f]) : p.push(f)));
            } else
              ((p = {
                lane: f,
                tag: s.tag,
                payload: s.payload,
                callback: s.callback,
                next: null,
              }),
                u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
                (o |= f));
            if (((s = s.next), s === null)) {
              if (((s = i.shared.pending), s === null)) break;
              ((p = s),
                (s = p.next),
                (p.next = null),
                (i.lastBaseUpdate = p),
                (i.shared.pending = null));
            }
          } while (1);
          (u === null && (c = d),
            (i.baseState = c),
            (i.firstBaseUpdate = l),
            (i.lastBaseUpdate = u),
            a === null && (i.shared.lanes = 0),
            (eu |= o),
            (e.lanes = o),
            (e.memoizedState = d));
        }
      }
      function et(e, t) {
        if (typeof e != `function`) throw Error(i(191, e));
        e.call(t);
      }
      function tt(e, t) {
        var n = e.callbacks;
        if (n !== null)
          for (e.callbacks = null, e = 0; e < n.length; e++) et(n[e], t);
      }
      function nt(e, t) {
        if (vc(e, t)) return !0;
        if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
        var n = Object.keys(e),
          r = Object.keys(t);
        if (n.length !== r.length) return !1;
        for (r = 0; r < n.length; r++) {
          var i = n[r];
          if (!Xc.call(t, i) || !vc(e[i], t[i])) return !1;
        }
        return !0;
      }
      function rt(e) {
        return ((e = e.status), e === `fulfilled` || e === `rejected`);
      }
      function it() {}
      function at(e, t, n) {
        switch (
          ((n = e[n]),
          n === void 0 ? e.push(t) : n !== t && (t.then(it, it), (t = n)),
          t.status)
        ) {
          case `fulfilled`:
            return t.value;
          case `rejected`:
            throw ((e = t.reason), e === Zc ? Error(i(483)) : e);
          default:
            if (typeof t.status == `string`) t.then(it, it);
            else {
              if (((e = Y), e !== null && 100 < e.shellSuspendCounter))
                throw Error(i(482));
              ((e = t),
                (e.status = `pending`),
                e.then(
                  function (e) {
                    if (t.status === `pending`) {
                      var n = t;
                      ((n.status = `fulfilled`), (n.value = e));
                    }
                  },
                  function (e) {
                    if (t.status === `pending`) {
                      var n = t;
                      ((n.status = `rejected`), (n.reason = e));
                    }
                  },
                ));
            }
            switch (t.status) {
              case `fulfilled`:
                return t.value;
              case `rejected`:
                throw ((e = t.reason), e === Zc ? Error(i(483)) : e);
            }
            throw ((el = t), Zc);
        }
      }
      function ot() {
        if (el === null) throw Error(i(459));
        var e = el;
        return ((el = null), e);
      }
      function ct(e) {
        var t = nl;
        return ((nl += 1), tl === null && (tl = []), at(tl, e, t));
      }
      function lt(e, t) {
        ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
      }
      function ut(e, t) {
        throw t.$$typeof === Oa
          ? Error(i(525))
          : ((e = Object.prototype.toString.call(t)),
            Error(
              i(
                31,
                e === `[object Object]`
                  ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                  : e,
              ),
            ));
      }
      function dt(e) {
        var t = e._init;
        return t(e._payload);
      }
      function ft(e) {
        function n(t, n) {
          if (e) {
            var r = t.deletions;
            r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
          }
        }
        function r(t, r) {
          if (!e) return null;
          for (; r !== null; ) (n(t, r), (r = r.sibling));
          return null;
        }
        function o(e) {
          for (var t = new Map(); e !== null; )
            (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
              (e = e.sibling));
          return t;
        }
        function s(e, t) {
          return ((e = da(e, t)), (e.index = 0), (e.sibling = null), e);
        }
        function c(t, n, r) {
          return (
            (t.index = r),
            e
              ? ((r = t.alternate),
                r === null
                  ? ((t.flags |= 33554434), n)
                  : ((r = r.index), r < n ? ((t.flags |= 33554434), n) : r))
              : ((t.flags |= 1048576), n)
          );
        }
        function l(t) {
          return (e && t.alternate === null && (t.flags |= 33554434), t);
        }
        function u(e, t, n, r) {
          return t === null || t.tag !== 6
            ? ((t = ga(n, e.mode, r)), (t.return = e), t)
            : ((t = s(t, n)), (t.return = e), t);
        }
        function d(e, t, n, r) {
          var i = n.type;
          return i === ja
            ? p(e, t, n.props.children, r, n.key)
            : t !== null &&
                (t.elementType === i ||
                  (typeof i == `object` &&
                    i &&
                    i.$$typeof === Va &&
                    dt(i) === t.type))
              ? ((t = s(t, n.props)), lt(t, n), (t.return = e), t)
              : ((t = pa(n.type, n.key, n.props, null, e.mode, r)),
                lt(t, n),
                (t.return = e),
                t);
        }
        function f(e, t, n, r) {
          return t === null ||
            t.tag !== 4 ||
            t.stateNode.containerInfo !== n.containerInfo ||
            t.stateNode.implementation !== n.implementation
            ? ((t = _a(n, e.mode, r)), (t.return = e), t)
            : ((t = s(t, n.children || [])), (t.return = e), t);
        }
        function p(e, t, n, r, i) {
          return t === null || t.tag !== 7
            ? ((t = ma(n, e.mode, r, i)), (t.return = e), t)
            : ((t = s(t, n)), (t.return = e), t);
        }
        function m(e, t, n) {
          if (
            (typeof t == `string` && t !== ``) ||
            typeof t == `number` ||
            typeof t == `bigint`
          )
            return ((t = ga(`` + t, e.mode, n)), (t.return = e), t);
          if (typeof t == `object` && t) {
            switch (t.$$typeof) {
              case ka:
                return (
                  (n = pa(t.type, t.key, t.props, null, e.mode, n)),
                  lt(n, t),
                  (n.return = e),
                  n
                );
              case Aa:
                return ((t = _a(t, e.mode, n)), (t.return = e), t);
              case Va:
                var r = t._init;
                return ((t = r(t._payload)), m(e, t, n));
            }
            if (Ya(t) || a(t))
              return ((t = ma(t, e.mode, n, null)), (t.return = e), t);
            if (typeof t.then == `function`) return m(e, ct(t), n);
            if (t.$$typeof === Ia) return m(e, _r(e, t), n);
            ut(e, t);
          }
          return null;
        }
        function h(e, t, n, r) {
          var i = t === null ? null : t.key;
          if (
            (typeof n == `string` && n !== ``) ||
            typeof n == `number` ||
            typeof n == `bigint`
          )
            return i === null ? u(e, t, `` + n, r) : null;
          if (typeof n == `object` && n) {
            switch (n.$$typeof) {
              case ka:
                return n.key === i ? d(e, t, n, r) : null;
              case Aa:
                return n.key === i ? f(e, t, n, r) : null;
              case Va:
                return ((i = n._init), (n = i(n._payload)), h(e, t, n, r));
            }
            if (Ya(n) || a(n)) return i === null ? p(e, t, n, r, null) : null;
            if (typeof n.then == `function`) return h(e, t, ct(n), r);
            if (n.$$typeof === Ia) return h(e, t, _r(e, n), r);
            ut(e, n);
          }
          return null;
        }
        function g(e, t, n, r, i) {
          if (
            (typeof r == `string` && r !== ``) ||
            typeof r == `number` ||
            typeof r == `bigint`
          )
            return ((e = e.get(n) || null), u(t, e, `` + r, i));
          if (typeof r == `object` && r) {
            switch (r.$$typeof) {
              case ka:
                return (
                  (e = e.get(r.key === null ? n : r.key) || null),
                  d(t, e, r, i)
                );
              case Aa:
                return (
                  (e = e.get(r.key === null ? n : r.key) || null),
                  f(t, e, r, i)
                );
              case Va:
                var o = r._init;
                return ((r = o(r._payload)), g(e, t, n, r, i));
            }
            if (Ya(r) || a(r))
              return ((e = e.get(n) || null), p(t, e, r, i, null));
            if (typeof r.then == `function`) return g(e, t, n, ct(r), i);
            if (r.$$typeof === Ia) return g(e, t, n, _r(t, r), i);
            ut(t, r);
          }
          return null;
        }
        function _(t, i, a, s) {
          for (
            var l = null, u = null, d = i, f = (i = 0), p = null;
            d !== null && f < a.length;
            f++
          ) {
            d.index > f ? ((p = d), (d = null)) : (p = d.sibling);
            var _ = h(t, d, a[f], s);
            if (_ === null) {
              d === null && (d = p);
              break;
            }
            (e && d && _.alternate === null && n(t, d),
              (i = c(_, i, f)),
              u === null ? (l = _) : (u.sibling = _),
              (u = _),
              (d = p));
          }
          if (f === a.length) return (r(t, d), R && he(t, f), l);
          if (d === null) {
            for (; f < a.length; f++)
              ((d = m(t, a[f], s)),
                d !== null &&
                  ((i = c(d, i, f)),
                  u === null ? (l = d) : (u.sibling = d),
                  (u = d)));
            return (R && he(t, f), l);
          }
          for (d = o(d); f < a.length; f++)
            ((p = g(d, t, f, a[f], s)),
              p !== null &&
                (e &&
                  p.alternate !== null &&
                  d.delete(p.key === null ? f : p.key),
                (i = c(p, i, f)),
                u === null ? (l = p) : (u.sibling = p),
                (u = p)));
          return (
            e &&
              d.forEach(function (e) {
                return n(t, e);
              }),
            R && he(t, f),
            l
          );
        }
        function v(t, a, s, l) {
          if (s == null) throw Error(i(151));
          for (
            var u = null, d = null, f = a, p = (a = 0), _ = null, v = s.next();
            f !== null && !v.done;
            p++, v = s.next()
          ) {
            f.index > p ? ((_ = f), (f = null)) : (_ = f.sibling);
            var y = h(t, f, v.value, l);
            if (y === null) {
              f === null && (f = _);
              break;
            }
            (e && f && y.alternate === null && n(t, f),
              (a = c(y, a, p)),
              d === null ? (u = y) : (d.sibling = y),
              (d = y),
              (f = _));
          }
          if (v.done) return (r(t, f), R && he(t, p), u);
          if (f === null) {
            for (; !v.done; p++, v = s.next())
              ((v = m(t, v.value, l)),
                v !== null &&
                  ((a = c(v, a, p)),
                  d === null ? (u = v) : (d.sibling = v),
                  (d = v)));
            return (R && he(t, p), u);
          }
          for (f = o(f); !v.done; p++, v = s.next())
            ((v = g(f, t, p, v.value, l)),
              v !== null &&
                (e &&
                  v.alternate !== null &&
                  f.delete(v.key === null ? p : v.key),
                (a = c(v, a, p)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v)));
          return (
            e &&
              f.forEach(function (e) {
                return n(t, e);
              }),
            R && he(t, p),
            u
          );
        }
        function y(e, t, o, c) {
          if (
            (typeof o == `object` &&
              o &&
              o.type === ja &&
              o.key === null &&
              (o = o.props.children),
            typeof o == `object` && o)
          ) {
            switch (o.$$typeof) {
              case ka:
                a: {
                  for (var u = o.key; t !== null; ) {
                    if (t.key === u) {
                      if (((u = o.type), u === ja)) {
                        if (t.tag === 7) {
                          (r(e, t.sibling),
                            (c = s(t, o.props.children)),
                            (c.return = e),
                            (e = c));
                          break a;
                        }
                      } else if (
                        t.elementType === u ||
                        (typeof u == `object` &&
                          u &&
                          u.$$typeof === Va &&
                          dt(u) === t.type)
                      ) {
                        (r(e, t.sibling),
                          (c = s(t, o.props)),
                          lt(c, o),
                          (c.return = e),
                          (e = c));
                        break a;
                      }
                      r(e, t);
                      break;
                    }
                    (n(e, t), (t = t.sibling));
                  }
                  o.type === ja
                    ? ((c = ma(o.props.children, e.mode, c, o.key)),
                      (c.return = e),
                      (e = c))
                    : ((c = pa(o.type, o.key, o.props, null, e.mode, c)),
                      lt(c, o),
                      (c.return = e),
                      (e = c));
                }
                return l(e);
              case Aa:
                a: {
                  for (u = o.key; t !== null; ) {
                    if (t.key === u) {
                      if (
                        t.tag === 4 &&
                        t.stateNode.containerInfo === o.containerInfo &&
                        t.stateNode.implementation === o.implementation
                      ) {
                        (r(e, t.sibling),
                          (c = s(t, o.children || [])),
                          (c.return = e),
                          (e = c));
                        break a;
                      }
                      r(e, t);
                      break;
                    }
                    (n(e, t), (t = t.sibling));
                  }
                  ((c = _a(o, e.mode, c)), (c.return = e), (e = c));
                }
                return l(e);
              case Va:
                return ((u = o._init), (o = u(o._payload)), y(e, t, o, c));
            }
            if (Ya(o)) return _(e, t, o, c);
            if (a(o)) {
              if (((u = a(o)), typeof u != `function`)) throw Error(i(150));
              return ((o = u.call(o)), v(e, t, o, c));
            }
            if (typeof o.then == `function`) return y(e, t, ct(o), c);
            if (o.$$typeof === Ia) return y(e, t, _r(e, o), c);
            ut(e, o);
          }
          return (typeof o == `string` && o !== ``) ||
            typeof o == `number` ||
            typeof o == `bigint`
            ? ((o = `` + o),
              t !== null && t.tag === 6
                ? (r(e, t.sibling), (c = s(t, o)), (c.return = e), (e = c))
                : (r(e, t), (c = ga(o, e.mode, c)), (c.return = e), (e = c)),
              l(e))
            : r(e, t);
        }
        return function (e, n, r, i) {
          try {
            nl = 0;
            var a = y(e, n, r, i);
            return ((tl = null), a);
          } catch (n) {
            if (n === Zc) throw n;
            var o = t(29, n, null, e.mode);
            return ((o.lanes = i), (o.return = e), o);
          }
        };
      }
      function pt(e, t) {
        ((e = $l), v(ol, e), v(al, t), ($l = e | t.baseLanes));
      }
      function mt() {
        (v(ol, $l), v(al, al.current));
      }
      function ht() {
        (($l = ol.current), _(al), _(ol));
      }
      function gt(e) {
        var t = e.alternate;
        (v(z, z.current & 1),
          v(sl, e),
          cl === null &&
            (t === null || al.current !== null || t.memoizedState !== null) &&
            (cl = e));
      }
      function _t(e) {
        if (e.tag === 22) {
          if ((v(z, z.current), v(sl, e), cl === null)) {
            var t = e.alternate;
            t !== null && t.memoizedState !== null && (cl = e);
          }
        } else vt(e);
      }
      function vt() {
        (v(z, z.current), v(sl, sl.current));
      }
      function yt(e) {
        (_(sl), cl === e && (cl = null), _(z));
      }
      function bt(e) {
        for (var t = e; t !== null; ) {
          if (t.tag === 13) {
            var n = t.memoizedState;
            if (
              n !== null &&
              ((n = n.dehydrated), n === null || cs(n) || ls(n))
            )
              return t;
          } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128) return t;
          } else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return null;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
        return null;
      }
      function x() {
        throw Error(i(321));
      }
      function xt(e, t) {
        if (t === null) return !1;
        for (var n = 0; n < t.length && n < e.length; n++)
          if (!vc(e[n], t[n])) return !1;
        return !0;
      }
      function St(e, t, n, r, i, a) {
        return (
          (ll = a),
          (B = t),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.lanes = 0),
          (j.H = e === null || e.memoizedState === null ? yl : bl),
          (fl = !1),
          (a = n(r, i)),
          (fl = !1),
          dl && (a = wt(t, n, r, i)),
          Ct(e),
          a
        );
      }
      function Ct(e) {
        j.H = vl;
        var t = V !== null && V.next !== null;
        if (((ll = 0), (H = V = B = null), (ul = !1), (ml = 0), (hl = null), t))
          throw Error(i(300));
        e === null ||
          U ||
          ((e = e.dependencies), e !== null && hr(e) && (U = !0));
      }
      function wt(e, t, n, r) {
        B = e;
        var a = 0;
        do {
          if ((dl && (hl = null), (ml = 0), (dl = !1), 25 <= a))
            throw Error(i(301));
          if (((a += 1), (H = V = null), e.updateQueue != null)) {
            var o = e.updateQueue;
            ((o.lastEffect = null),
              (o.events = null),
              (o.stores = null),
              o.memoCache != null && (o.memoCache.index = 0));
          }
          ((j.H = xl), (o = t(n, r)));
        } while (dl);
        return o;
      }
      function Tt() {
        var e = j.H,
          t = e.useState()[0];
        return (
          (t = typeof t.then == `function` ? kt(t) : t),
          (e = e.useState()[0]),
          (V === null ? null : V.memoizedState) !== e && (B.flags |= 1024),
          t
        );
      }
      function Et() {
        var e = pl !== 0;
        return ((pl = 0), e);
      }
      function Dt(e, t, n) {
        ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
      }
      function Ot(e) {
        if (ul) {
          for (e = e.memoizedState; e !== null; ) {
            var t = e.queue;
            (t !== null && (t.pending = null), (e = e.next));
          }
          ul = !1;
        }
        ((ll = 0), (H = V = B = null), (dl = !1), (ml = pl = 0), (hl = null));
      }
      function S() {
        var e = {
          memoizedState: null,
          baseState: null,
          baseQueue: null,
          queue: null,
          next: null,
        };
        return (H === null ? (B.memoizedState = H = e) : (H = H.next = e), H);
      }
      function C() {
        if (V === null) {
          var e = B.alternate;
          e = e === null ? null : e.memoizedState;
        } else e = V.next;
        var t = H === null ? B.memoizedState : H.next;
        if (t !== null) ((H = t), (V = e));
        else {
          if (e === null)
            throw B.alternate === null ? Error(i(467)) : Error(i(310));
          ((V = e),
            (e = {
              memoizedState: V.memoizedState,
              baseState: V.baseState,
              baseQueue: V.baseQueue,
              queue: V.queue,
              next: null,
            }),
            H === null ? (B.memoizedState = H = e) : (H = H.next = e));
        }
        return H;
      }
      function kt(e) {
        var t = ml;
        return (
          (ml += 1),
          hl === null && (hl = []),
          (e = at(hl, e, t)),
          (t = B),
          (H === null ? t.memoizedState : H.next) === null &&
            ((t = t.alternate),
            (j.H = t === null || t.memoizedState === null ? yl : bl)),
          e
        );
      }
      function At(e) {
        if (typeof e == `object` && e) {
          if (typeof e.then == `function`) return kt(e);
          if (e.$$typeof === Ia) return T(e);
        }
        throw Error(i(438, String(e)));
      }
      function jt(e) {
        var t = null,
          n = B.updateQueue;
        if ((n !== null && (t = n.memoCache), t == null)) {
          var r = B.alternate;
          r !== null &&
            ((r = r.updateQueue),
            r !== null &&
              ((r = r.memoCache),
              r != null &&
                (t = {
                  data: r.data.map(function (e) {
                    return e.slice();
                  }),
                  index: 0,
                })));
        }
        if (
          ((t ??= { data: [], index: 0 }),
          n === null && ((n = _l()), (B.updateQueue = n)),
          (n.memoCache = t),
          (n = t.data[t.index]),
          n === void 0)
        )
          for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Ua;
        return (t.index++, n);
      }
      function Mt(e, t) {
        return typeof t == `function` ? t(e) : t;
      }
      function Nt(e) {
        return Pt(C(), V, e);
      }
      function Pt(e, t, n) {
        var r = e.queue;
        if (r === null) throw Error(i(311));
        r.lastRenderedReducer = n;
        var a = e.baseQueue,
          o = r.pending;
        if (o !== null) {
          if (a !== null) {
            var s = a.next;
            ((a.next = o.next), (o.next = s));
          }
          ((t.baseQueue = a = o), (r.pending = null));
        }
        if (((o = e.baseState), a === null)) e.memoizedState = o;
        else {
          t = a.next;
          var c = (s = null),
            l = null,
            u = t,
            d = !1;
          do {
            var f = u.lane & -536870913;
            if (f === u.lane ? (ll & f) === f : (Z & f) === f) {
              var p = u.revertLane;
              if (p === 0)
                (l !== null &&
                  (l = l.next =
                    {
                      lane: 0,
                      revertLane: 0,
                      action: u.action,
                      hasEagerState: u.hasEagerState,
                      eagerState: u.eagerState,
                      next: null,
                    }),
                  f === Kc && (d = !0));
              else if ((ll & p) === p) {
                ((u = u.next), p === Kc && (d = !0));
                continue;
              } else
                ((f = {
                  lane: 0,
                  revertLane: u.revertLane,
                  action: u.action,
                  hasEagerState: u.hasEagerState,
                  eagerState: u.eagerState,
                  next: null,
                }),
                  l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                  (B.lanes |= p),
                  (eu |= p));
              ((f = u.action),
                fl && n(o, f),
                (o = u.hasEagerState ? u.eagerState : n(o, f)));
            } else
              ((p = {
                lane: f,
                revertLane: u.revertLane,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
                (B.lanes |= f),
                (eu |= f));
            u = u.next;
          } while (u !== null && u !== t);
          if (
            (l === null ? (s = o) : (l.next = c),
            !vc(o, e.memoizedState) && ((U = !0), d && ((n = qc), n !== null)))
          )
            throw n;
          ((e.memoizedState = o),
            (e.baseState = s),
            (e.baseQueue = l),
            (r.lastRenderedState = o));
        }
        return (a === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
      }
      function Ft(e) {
        var t = C(),
          n = t.queue;
        if (n === null) throw Error(i(311));
        n.lastRenderedReducer = e;
        var r = n.dispatch,
          a = n.pending,
          o = t.memoizedState;
        if (a !== null) {
          n.pending = null;
          var s = (a = a.next);
          do ((o = e(o, s.action)), (s = s.next));
          while (s !== a);
          (vc(o, t.memoizedState) || (U = !0),
            (t.memoizedState = o),
            t.baseQueue === null && (t.baseState = o),
            (n.lastRenderedState = o));
        }
        return [o, r];
      }
      function It(e, t, n) {
        var r = B,
          a = C(),
          o = R;
        if (o) {
          if (n === void 0) throw Error(i(407));
          n = n();
        } else n = t();
        var s = !vc((V || a).memoizedState, n);
        if (
          (s && ((a.memoizedState = n), (U = !0)),
          (a = a.queue),
          cn(zt.bind(null, r, a, e), [e]),
          a.getSnapshot !== t || s || (H !== null && H.memoizedState.tag & 1))
        ) {
          if (
            ((r.flags |= 2048),
            nn(9, Rt.bind(null, r, a, n, t), { destroy: void 0 }, null),
            Y === null)
          )
            throw Error(i(349));
          o || ll & 60 || Lt(r, t, n);
        }
        return n;
      }
      function Lt(e, t, n) {
        ((e.flags |= 16384),
          (e = { getSnapshot: t, value: n }),
          (t = B.updateQueue),
          t === null
            ? ((t = _l()), (B.updateQueue = t), (t.stores = [e]))
            : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
      }
      function Rt(e, t, n, r) {
        ((t.value = n), (t.getSnapshot = r), Bt(t) && Vt(e));
      }
      function zt(e, t, n) {
        return n(function () {
          Bt(t) && Vt(e);
        });
      }
      function Bt(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
          var n = t();
          return !vc(e, n);
        } catch {
          return !0;
        }
      }
      function Vt(e) {
        var t = Me(e, 2);
        t !== null && O(t, e, 2);
      }
      function Ht(e) {
        var t = S();
        if (typeof e == `function`) {
          var n = e;
          if (((e = n()), fl)) {
            pe(!0);
            try {
              n();
            } finally {
              pe(!1);
            }
          }
        }
        return (
          (t.memoizedState = t.baseState = e),
          (t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Mt,
            lastRenderedState: e,
          }),
          t
        );
      }
      function Ut(e, t, n, r) {
        return ((e.baseState = n), Pt(e, V, typeof r == `function` ? r : Mt));
      }
      function Wt(e, t, n, r, a) {
        if (On(e)) throw Error(i(485));
        if (((e = t.action), e !== null)) {
          var o = {
            payload: a,
            action: e,
            next: null,
            isTransition: !0,
            status: `pending`,
            value: null,
            reason: null,
            listeners: [],
            then: function (e) {
              o.listeners.push(e);
            },
          };
          (j.T === null ? (o.isTransition = !1) : n(!0),
            r(o),
            (n = t.pending),
            n === null
              ? ((o.next = t.pending = o), Gt(t, o))
              : ((o.next = n.next), (t.pending = n.next = o)));
        }
      }
      function Gt(e, t) {
        var n = t.action,
          r = t.payload,
          i = e.state;
        if (t.isTransition) {
          var a = j.T,
            o = {};
          j.T = o;
          try {
            var s = n(i, r),
              c = j.S;
            (c !== null && c(o, s), Kt(e, t, s));
          } catch (n) {
            Jt(e, t, n);
          } finally {
            j.T = a;
          }
        } else
          try {
            ((a = n(i, r)), Kt(e, t, a));
          } catch (n) {
            Jt(e, t, n);
          }
      }
      function Kt(e, t, n) {
        typeof n == `object` && n && typeof n.then == `function`
          ? n.then(
              function (n) {
                qt(e, t, n);
              },
              function (n) {
                return Jt(e, t, n);
              },
            )
          : qt(e, t, n);
      }
      function qt(e, t, n) {
        ((t.status = `fulfilled`),
          (t.value = n),
          Yt(t),
          (e.state = n),
          (t = e.pending),
          t !== null &&
            ((n = t.next),
            n === t
              ? (e.pending = null)
              : ((n = n.next), (t.next = n), Gt(e, n))));
      }
      function Jt(e, t, n) {
        var r = e.pending;
        if (((e.pending = null), r !== null)) {
          r = r.next;
          do ((t.status = `rejected`), (t.reason = n), Yt(t), (t = t.next));
          while (t !== r);
        }
        e.action = null;
      }
      function Yt(e) {
        e = e.listeners;
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
      function Xt(e, t) {
        return t;
      }
      function Zt(e, t) {
        if (R) {
          var n = Y.formState;
          if (n !== null) {
            a: {
              var r = B;
              if (R) {
                if (L) {
                  var i = fs(L, Nc);
                  if (i) {
                    ((L = ms(i)), (r = ps(i)));
                    break a;
                  }
                }
                Ce(r);
              }
              r = !1;
            }
            r && (t = n[0]);
          }
        }
        ((n = S()),
          (n.memoizedState = n.baseState = t),
          (r = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Xt,
            lastRenderedState: t,
          }),
          (n.queue = r),
          (n = Tn.bind(null, B, r)),
          (r.dispatch = n),
          (r = Ht(!1)));
        var a = Dn.bind(null, B, !1, r.queue);
        return (
          (r = S()),
          (i = { state: t, dispatch: null, action: e, pending: null }),
          (r.queue = i),
          (n = Wt.bind(null, B, i, a, n)),
          (i.dispatch = n),
          (r.memoizedState = e),
          [t, n, !1]
        );
      }
      function Qt(e) {
        return $t(C(), V, e);
      }
      function $t(e, t, n) {
        ((t = Pt(e, t, Xt)[0]),
          (e = Nt(Mt)[0]),
          (t =
            typeof t == `object` && t && typeof t.then == `function`
              ? kt(t)
              : t));
        var r = C(),
          i = r.queue,
          a = i.dispatch;
        return (
          n !== r.memoizedState &&
            ((B.flags |= 2048),
            nn(9, en.bind(null, i, n), { destroy: void 0 }, null)),
          [t, a, e]
        );
      }
      function en(e, t) {
        e.action = t;
      }
      function tn(e) {
        var t = C(),
          n = V;
        if (n !== null) return $t(t, n, e);
        (C(), (t = t.memoizedState), (n = C()));
        var r = n.queue.dispatch;
        return ((n.memoizedState = e), [t, r, !1]);
      }
      function nn(e, t, n, r) {
        return (
          (e = { tag: e, create: t, inst: n, deps: r, next: null }),
          (t = B.updateQueue),
          t === null && ((t = _l()), (B.updateQueue = t)),
          (n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
          e
        );
      }
      function rn() {
        return C().memoizedState;
      }
      function an(e, t, n, r) {
        var i = S();
        ((B.flags |= e),
          (i.memoizedState = nn(
            1 | t,
            n,
            { destroy: void 0 },
            r === void 0 ? null : r,
          )));
      }
      function on(e, t, n, r) {
        var i = C();
        r = r === void 0 ? null : r;
        var a = i.memoizedState.inst;
        V !== null && r !== null && xt(r, V.memoizedState.deps)
          ? (i.memoizedState = nn(t, n, a, r))
          : ((B.flags |= e), (i.memoizedState = nn(1 | t, n, a, r)));
      }
      function sn(e, t) {
        an(8390656, 8, e, t);
      }
      function cn(e, t) {
        on(2048, 8, e, t);
      }
      function ln(e, t) {
        return on(4, 2, e, t);
      }
      function un(e, t) {
        return on(4, 4, e, t);
      }
      function dn(e, t) {
        if (typeof t == `function`) {
          e = e();
          var n = t(e);
          return function () {
            typeof n == `function` ? n() : t(null);
          };
        }
        if (t != null)
          return (
            (e = e()),
            (t.current = e),
            function () {
              t.current = null;
            }
          );
      }
      function fn(e, t, n) {
        ((n = n == null ? null : n.concat([e])),
          on(4, 4, dn.bind(null, t, e), n));
      }
      function pn() {}
      function mn(e, t) {
        var n = C();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        return t !== null && xt(t, r[1])
          ? r[0]
          : ((n.memoizedState = [e, t]), e);
      }
      function hn(e, t) {
        var n = C();
        t = t === void 0 ? null : t;
        var r = n.memoizedState;
        if (t !== null && xt(t, r[1])) return r[0];
        if (((r = e()), fl)) {
          pe(!0);
          try {
            e();
          } finally {
            pe(!1);
          }
        }
        return ((n.memoizedState = [r, t]), r);
      }
      function gn(e, t, n) {
        return n === void 0 || ll & 1073741824
          ? (e.memoizedState = t)
          : ((e.memoizedState = n), (e = ki()), (B.lanes |= e), (eu |= e), n);
      }
      function _n(e, t, n, r) {
        return vc(n, t)
          ? n
          : al.current === null
            ? ll & 42
              ? ((e = ki()), (B.lanes |= e), (eu |= e), t)
              : ((U = !0), (e.memoizedState = n))
            : ((e = gn(e, n, r)), vc(e, t) || (U = !0), e);
      }
      function vn(e, t, n, r, i) {
        var a = vo();
        N(a !== 0 && 8 > a ? a : 8);
        var o = j.T,
          s = {};
        ((j.T = s), Dn(e, !1, t, n));
        try {
          var c = i(),
            l = j.S;
          (l !== null && l(s, c),
            typeof c == `object` && c && typeof c.then == `function`
              ? En(e, t, Ge(c, r), Oi(e))
              : En(e, t, r, Oi(e)));
        } catch (n) {
          En(
            e,
            t,
            { then: function () {}, status: `rejected`, reason: n },
            Oi(),
          );
        } finally {
          (N(a), (j.T = o));
        }
      }
      function yn(e) {
        var t = e.memoizedState;
        if (t !== null) return t;
        t = {
          memoizedState: Do,
          baseState: Do,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Mt,
            lastRenderedState: Do,
          },
          next: null,
        };
        var n = {};
        return (
          (t.next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: Mt,
              lastRenderedState: n,
            },
            next: null,
          }),
          (e.memoizedState = t),
          (e = e.alternate),
          e !== null && (e.memoizedState = t),
          t
        );
      }
      function bn() {
        return T(Oo);
      }
      function xn() {
        return C().memoizedState;
      }
      function Sn() {
        return C().memoizedState;
      }
      function Cn(e) {
        for (var t = e.return; t !== null; ) {
          switch (t.tag) {
            case 24:
            case 3:
              var n = Oi();
              e = Je(n);
              var r = Ye(t, e, n);
              (r !== null && (O(r, t, n), Xe(r, t, n)),
                (t = { cache: yr() }),
                (e.payload = t));
              return;
          }
          t = t.return;
        }
      }
      function wn(e, t, n) {
        var r = Oi();
        ((n = {
          lane: r,
          revertLane: 0,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
          On(e)
            ? kn(t, n)
            : ((n = je(e, t, n, r)), n !== null && (O(n, e, r), An(n, t, r))));
      }
      function Tn(e, t, n) {
        En(e, t, n, Oi());
      }
      function En(e, t, n, r) {
        var i = {
          lane: r,
          revertLane: 0,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        };
        if (On(e)) kn(t, i);
        else {
          var a = e.alternate;
          if (
            e.lanes === 0 &&
            (a === null || a.lanes === 0) &&
            ((a = t.lastRenderedReducer), a !== null)
          )
            try {
              var o = t.lastRenderedState,
                s = a(o, n);
              if (((i.hasEagerState = !0), (i.eagerState = s), vc(s, o)))
                return (Ae(e, t, i, 0), Y === null && ke(), !1);
            } catch {}
          if (((n = je(e, t, i, r)), n !== null))
            return (O(n, e, r), An(n, t, r), !0);
        }
        return !1;
      }
      function Dn(e, t, n, r) {
        if (
          ((r = {
            lane: 2,
            revertLane: He(),
            action: r,
            hasEagerState: !1,
            eagerState: null,
            next: null,
          }),
          On(e))
        ) {
          if (t) throw Error(i(479));
        } else ((t = je(e, n, r, 2)), t !== null && O(t, e, 2));
      }
      function On(e) {
        var t = e.alternate;
        return e === B || (t !== null && t === B);
      }
      function kn(e, t) {
        dl = ul = !0;
        var n = e.pending;
        (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
          (e.pending = t));
      }
      function An(e, t, n) {
        if (n & 4194176) {
          var r = t.lanes;
          ((r &= e.pendingLanes), (n |= r), (t.lanes = n), ue(e, n));
        }
      }
      function jn(e, t, n, r) {
        ((t = e.memoizedState),
          (n = n(r, t)),
          (n = n == null ? t : Da({}, t, n)),
          (e.memoizedState = n),
          e.lanes === 0 && (e.updateQueue.baseState = n));
      }
      function Mn(e, t, n, r, i, a, o) {
        return (
          (e = e.stateNode),
          typeof e.shouldComponentUpdate == `function`
            ? e.shouldComponentUpdate(r, a, o)
            : t.prototype && t.prototype.isPureReactComponent
              ? !nt(n, r) || !nt(i, a)
              : !0
        );
      }
      function Nn(e, t, n, r) {
        ((e = t.state),
          typeof t.componentWillReceiveProps == `function` &&
            t.componentWillReceiveProps(n, r),
          typeof t.UNSAFE_componentWillReceiveProps == `function` &&
            t.UNSAFE_componentWillReceiveProps(n, r),
          t.state !== e && Sl.enqueueReplaceState(t, t.state, null));
      }
      function Pn(e, t) {
        var n = t;
        if (`ref` in t)
          for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
        if ((e = e.defaultProps))
          for (var i in (n === t && (n = Da({}, n)), e))
            n[i] === void 0 && (n[i] = e[i]);
        return n;
      }
      function Fn(e, t) {
        try {
          var n = e.onUncaughtError;
          n(t.value, { componentStack: t.stack });
        } catch (e) {
          setTimeout(function () {
            throw e;
          });
        }
      }
      function In(e, t, n) {
        try {
          var r = e.onCaughtError;
          r(n.value, {
            componentStack: n.stack,
            errorBoundary: t.tag === 1 ? t.stateNode : null,
          });
        } catch (e) {
          setTimeout(function () {
            throw e;
          });
        }
      }
      function Ln(e, t, n) {
        return (
          (n = Je(n)),
          (n.tag = 3),
          (n.payload = { element: null }),
          (n.callback = function () {
            Fn(e, t);
          }),
          n
        );
      }
      function Rn(e) {
        return ((e = Je(e)), (e.tag = 3), e);
      }
      function zn(e, t, n, r) {
        var i = n.type.getDerivedStateFromError;
        if (typeof i == `function`) {
          var a = r.value;
          ((e.payload = function () {
            return i(a);
          }),
            (e.callback = function () {
              In(t, n, r);
            }));
        }
        var o = n.stateNode;
        o !== null &&
          typeof o.componentDidCatch == `function` &&
          (e.callback = function () {
            (In(t, n, r),
              typeof i != `function` &&
                (du === null ? (du = new Set([this])) : du.add(this)));
            var e = r.stack;
            this.componentDidCatch(r.value, {
              componentStack: e === null ? `` : e,
            });
          });
      }
      function Bn(e, t, n, r, a) {
        if (
          ((n.flags |= 32768),
          typeof r == `object` && r && typeof r.then == `function`)
        ) {
          if (
            ((t = n.alternate),
            t !== null && mr(t, n, a, !0),
            (n = sl.current),
            n !== null)
          ) {
            switch (n.tag) {
              case 13:
                return (
                  cl === null
                    ? Hi()
                    : n.alternate === null && $ === 0 && ($ = 3),
                  (n.flags &= -257),
                  (n.flags |= 65536),
                  (n.lanes = a),
                  r === $c
                    ? (n.flags |= 16384)
                    : ((t = n.updateQueue),
                      t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                      ra(e, r, a)),
                  !1
                );
              case 22:
                return (
                  (n.flags |= 65536),
                  r === $c
                    ? (n.flags |= 16384)
                    : ((t = n.updateQueue),
                      t === null
                        ? ((t = {
                            transitions: null,
                            markerInstances: null,
                            retryQueue: new Set([r]),
                          }),
                          (n.updateQueue = t))
                        : ((n = t.retryQueue),
                          n === null
                            ? (t.retryQueue = new Set([r]))
                            : n.add(r)),
                      ra(e, r, a)),
                  !1
                );
            }
            throw Error(i(435, n.tag));
          }
          return (ra(e, r, a), Hi(), !1);
        }
        if (R)
          return (
            (t = sl.current),
            t === null
              ? (r !== Pc && ((t = Error(i(423), { cause: r })), Oe(b(t, n))),
                (e = e.current.alternate),
                (e.flags |= 65536),
                (a &= -a),
                (e.lanes |= a),
                (r = b(r, n)),
                (a = Ln(e.stateNode, r, a)),
                Ze(e, a),
                $ !== 4 && ($ = 2))
              : (!(t.flags & 65536) && (t.flags |= 256),
                (t.flags |= 65536),
                (t.lanes = a),
                r !== Pc && ((e = Error(i(422), { cause: r })), Oe(b(e, n)))),
            !1
          );
        var o = Error(i(520), { cause: r });
        if (
          ((o = b(o, n)),
          au === null ? (au = [o]) : au.push(o),
          $ !== 4 && ($ = 2),
          t === null)
        )
          return !0;
        ((r = b(r, n)), (n = t));
        do {
          switch (n.tag) {
            case 3:
              return (
                (n.flags |= 65536),
                (e = a & -a),
                (n.lanes |= e),
                (e = Ln(n.stateNode, r, e)),
                Ze(n, e),
                !1
              );
            case 1:
              if (
                ((t = n.type),
                (o = n.stateNode),
                !(n.flags & 128) &&
                  (typeof t.getDerivedStateFromError == `function` ||
                    (o !== null &&
                      typeof o.componentDidCatch == `function` &&
                      (du === null || !du.has(o)))))
              )
                return (
                  (n.flags |= 65536),
                  (a &= -a),
                  (n.lanes |= a),
                  (a = Rn(a)),
                  zn(a, e, n, r),
                  Ze(n, a),
                  !1
                );
          }
          n = n.return;
        } while (n !== null);
        return !1;
      }
      function w(e, t, n, r) {
        t.child = e === null ? il(t, null, n, r) : rl(t, e.child, n, r);
      }
      function Vn(e, t, n, r, i) {
        n = n.render;
        var a = t.ref;
        if (`ref` in r) {
          var o = {};
          for (var s in r) s !== `ref` && (o[s] = r[s]);
        } else o = r;
        return (
          gr(t),
          (r = St(e, t, n, o, a, i)),
          (s = Et()),
          e !== null && !U
            ? (Dt(e, t, i), or(e, t, i))
            : (R && s && _e(t), (t.flags |= 1), w(e, t, r, i), t.child)
        );
      }
      function Hn(e, t, n, r, i) {
        if (e === null) {
          var a = n.type;
          return typeof a == `function` &&
            !ua(a) &&
            a.defaultProps === void 0 &&
            n.compare === null
            ? ((t.tag = 15), (t.type = a), Un(e, t, a, r, i))
            : ((e = pa(n.type, null, r, t, t.mode, i)),
              (e.ref = t.ref),
              (e.return = t),
              (t.child = e));
        }
        if (((a = e.child), !sr(e, i))) {
          var o = a.memoizedProps;
          if (
            ((n = n.compare),
            (n = n === null ? nt : n),
            n(o, r) && e.ref === t.ref)
          )
            return or(e, t, i);
        }
        return (
          (t.flags |= 1),
          (e = da(a, r)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e)
        );
      }
      function Un(e, t, n, r, i) {
        if (e !== null) {
          var a = e.memoizedProps;
          if (nt(a, r) && e.ref === t.ref) {
            if (((U = !1), (t.pendingProps = r = a), sr(e, i)))
              e.flags & 131072 && (U = !0);
            else return ((t.lanes = e.lanes), or(e, t, i));
          }
        }
        return qn(e, t, n, r, i);
      }
      function Wn(e, t, n) {
        var r = t.pendingProps,
          i = r.children,
          a = !!(t.stateNode._pendingVisibility & 2),
          o = e === null ? null : e.memoizedState;
        if ((Kn(e, t), r.mode === `hidden` || a)) {
          if (t.flags & 128) {
            if (((r = o === null ? n : o.baseLanes | n), e !== null)) {
              for (i = t.child = e.child, a = 0; i !== null; )
                ((a = a | i.lanes | i.childLanes), (i = i.sibling));
              t.childLanes = a & ~r;
            } else ((t.childLanes = 0), (t.child = null));
            return Gn(e, t, r, n);
          }
          if (n & 536870912)
            ((t.memoizedState = { baseLanes: 0, cachePool: null }),
              e !== null && Sr(t, o === null ? null : o.cachePool),
              o === null ? mt() : pt(t, o),
              _t(t));
          else
            return (
              (t.lanes = t.childLanes = 536870912),
              Gn(e, t, o === null ? n : o.baseLanes | n, n)
            );
        } else
          o === null
            ? (e !== null && Sr(t, null), mt(), vt(t))
            : (Sr(t, o.cachePool), pt(t, o), vt(t), (t.memoizedState = null));
        return (w(e, t, i, n), t.child);
      }
      function Gn(e, t, n, r) {
        var i = xr();
        return (
          (i =
            i === null
              ? null
              : { parent: po ? W._currentValue : W._currentValue2, pool: i }),
          (t.memoizedState = { baseLanes: n, cachePool: i }),
          e !== null && Sr(t, null),
          mt(),
          _t(t),
          e !== null && mr(e, t, r, !0),
          null
        );
      }
      function Kn(e, t) {
        var n = t.ref;
        if (n === null) e !== null && e.ref !== null && (t.flags |= 2097664);
        else {
          if (typeof n != `function` && typeof n != `object`)
            throw Error(i(284));
          (e === null || e.ref !== n) && (t.flags |= 2097664);
        }
      }
      function qn(e, t, n, r, i) {
        return (
          gr(t),
          (n = St(e, t, n, r, void 0, i)),
          (r = Et()),
          e !== null && !U
            ? (Dt(e, t, i), or(e, t, i))
            : (R && r && _e(t), (t.flags |= 1), w(e, t, n, i), t.child)
        );
      }
      function Jn(e, t, n, r, i, a) {
        return (
          gr(t),
          (t.updateQueue = null),
          (n = wt(t, r, n, i)),
          Ct(e),
          (r = Et()),
          e !== null && !U
            ? (Dt(e, t, a), or(e, t, a))
            : (R && r && _e(t), (t.flags |= 1), w(e, t, n, a), t.child)
        );
      }
      function Yn(e, t, n, r, i) {
        if ((gr(t), t.stateNode === null)) {
          var a = $s,
            o = n.contextType;
          (typeof o == `object` && o && (a = T(o)),
            (a = new n(r, a)),
            (t.memoizedState =
              a.state !== null && a.state !== void 0 ? a.state : null),
            (a.updater = Sl),
            (t.stateNode = a),
            (a._reactInternals = t),
            (a = t.stateNode),
            (a.props = r),
            (a.state = t.memoizedState),
            (a.refs = {}),
            Ke(t),
            (o = n.contextType),
            (a.context = typeof o == `object` && o ? T(o) : $s),
            (a.state = t.memoizedState),
            (o = n.getDerivedStateFromProps),
            typeof o == `function` &&
              (jn(t, n, o, r), (a.state = t.memoizedState)),
            typeof n.getDerivedStateFromProps == `function` ||
              typeof a.getSnapshotBeforeUpdate == `function` ||
              (typeof a.UNSAFE_componentWillMount != `function` &&
                typeof a.componentWillMount != `function`) ||
              ((o = a.state),
              typeof a.componentWillMount == `function` &&
                a.componentWillMount(),
              typeof a.UNSAFE_componentWillMount == `function` &&
                a.UNSAFE_componentWillMount(),
              o !== a.state && Sl.enqueueReplaceState(a, a.state, null),
              $e(t, r, a, i),
              Qe(),
              (a.state = t.memoizedState)),
            typeof a.componentDidMount == `function` && (t.flags |= 4194308),
            (r = !0));
        } else if (e === null) {
          a = t.stateNode;
          var s = t.memoizedProps,
            c = Pn(n, s);
          a.props = c;
          var l = a.context,
            u = n.contextType;
          ((o = $s), typeof u == `object` && u && (o = T(u)));
          var d = n.getDerivedStateFromProps;
          ((u =
            typeof d == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`),
            (s = t.pendingProps !== s),
            u ||
              (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
                typeof a.componentWillReceiveProps != `function`) ||
              ((s || l !== o) && Nn(t, a, r, o)),
            (Jc = !1));
          var f = t.memoizedState;
          ((a.state = f),
            $e(t, r, a, i),
            Qe(),
            (l = t.memoizedState),
            s || f !== l || Jc
              ? (typeof d == `function` &&
                  (jn(t, n, d, r), (l = t.memoizedState)),
                (c = Jc || Mn(t, n, c, r, f, l, o))
                  ? (u ||
                      (typeof a.UNSAFE_componentWillMount != `function` &&
                        typeof a.componentWillMount != `function`) ||
                      (typeof a.componentWillMount == `function` &&
                        a.componentWillMount(),
                      typeof a.UNSAFE_componentWillMount == `function` &&
                        a.UNSAFE_componentWillMount()),
                    typeof a.componentDidMount == `function` &&
                      (t.flags |= 4194308))
                  : (typeof a.componentDidMount == `function` &&
                      (t.flags |= 4194308),
                    (t.memoizedProps = r),
                    (t.memoizedState = l)),
                (a.props = r),
                (a.state = l),
                (a.context = o),
                (r = c))
              : (typeof a.componentDidMount == `function` &&
                  (t.flags |= 4194308),
                (r = !1)));
        } else {
          ((a = t.stateNode),
            qe(e, t),
            (o = t.memoizedProps),
            (u = Pn(n, o)),
            (a.props = u),
            (d = t.pendingProps),
            (f = a.context),
            (l = n.contextType),
            (c = $s),
            typeof l == `object` && l && (c = T(l)),
            (s = n.getDerivedStateFromProps),
            (l =
              typeof s == `function` ||
              typeof a.getSnapshotBeforeUpdate == `function`) ||
              (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
                typeof a.componentWillReceiveProps != `function`) ||
              ((o !== d || f !== c) && Nn(t, a, r, c)),
            (Jc = !1),
            (f = t.memoizedState),
            (a.state = f),
            $e(t, r, a, i),
            Qe());
          var p = t.memoizedState;
          o !== d ||
          f !== p ||
          Jc ||
          (e !== null && e.dependencies !== null && hr(e.dependencies))
            ? (typeof s == `function` &&
                (jn(t, n, s, r), (p = t.memoizedState)),
              (u =
                Jc ||
                Mn(t, n, u, r, f, p, c) ||
                (e !== null && e.dependencies !== null && hr(e.dependencies)))
                ? (l ||
                    (typeof a.UNSAFE_componentWillUpdate != `function` &&
                      typeof a.componentWillUpdate != `function`) ||
                    (typeof a.componentWillUpdate == `function` &&
                      a.componentWillUpdate(r, p, c),
                    typeof a.UNSAFE_componentWillUpdate == `function` &&
                      a.UNSAFE_componentWillUpdate(r, p, c)),
                  typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                  typeof a.getSnapshotBeforeUpdate == `function` &&
                    (t.flags |= 1024))
                : (typeof a.componentDidUpdate != `function` ||
                    (o === e.memoizedProps && f === e.memoizedState) ||
                    (t.flags |= 4),
                  typeof a.getSnapshotBeforeUpdate != `function` ||
                    (o === e.memoizedProps && f === e.memoizedState) ||
                    (t.flags |= 1024),
                  (t.memoizedProps = r),
                  (t.memoizedState = p)),
              (a.props = r),
              (a.state = p),
              (a.context = c),
              (r = u))
            : (typeof a.componentDidUpdate != `function` ||
                (o === e.memoizedProps && f === e.memoizedState) ||
                (t.flags |= 4),
              typeof a.getSnapshotBeforeUpdate != `function` ||
                (o === e.memoizedProps && f === e.memoizedState) ||
                (t.flags |= 1024),
              (r = !1));
        }
        return (
          (a = r),
          Kn(e, t),
          (r = !!(t.flags & 128)),
          a || r
            ? ((a = t.stateNode),
              (n =
                r && typeof n.getDerivedStateFromError != `function`
                  ? null
                  : a.render()),
              (t.flags |= 1),
              e !== null && r
                ? ((t.child = rl(t, e.child, null, i)),
                  (t.child = rl(t, null, n, i)))
                : w(e, t, n, i),
              (t.memoizedState = a.state),
              (e = t.child))
            : (e = or(e, t, i)),
          e
        );
      }
      function Xn(e, t, n, r) {
        return (De(), (t.flags |= 256), w(e, t, n, r), t.child);
      }
      function Zn(e) {
        return { baseLanes: e, cachePool: Cr() };
      }
      function Qn(e, t, n) {
        return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= ru), e);
      }
      function $n(e, n, r) {
        var a = n.pendingProps,
          o = !1,
          s = !!(n.flags & 128),
          c;
        if (
          ((c = s) ||
            (c =
              e !== null && e.memoizedState === null ? !1 : !!(z.current & 2)),
          c && ((o = !0), (n.flags &= -129)),
          (c = !!(n.flags & 32)),
          (n.flags &= -33),
          e === null)
        ) {
          if (R) {
            if ((o ? gt(n) : vt(n), R)) {
              var l = L,
                u;
              ((u = l) &&
                ((l = bs(l, Nc)),
                l === null
                  ? (u = !1)
                  : ((n.memoizedState = {
                      dehydrated: l,
                      treeContext:
                        Ec === null ? null : { id: Dc, overflow: Oc },
                      retryLane: 536870912,
                    }),
                    (u = t(18, null, null, 0)),
                    (u.stateNode = l),
                    (u.return = n),
                    (n.child = u),
                    (I = n),
                    (L = null),
                    (u = !0))),
                u || Ce(n));
            }
            if (
              ((l = n.memoizedState),
              l !== null && ((l = l.dehydrated), l !== null))
            )
              return (ls(l) ? (n.lanes = 16) : (n.lanes = 536870912), null);
            yt(n);
          }
          return (
            (l = a.children),
            (a = a.fallback),
            o
              ? (vt(n),
                (o = n.mode),
                (l = tr({ mode: `hidden`, children: l }, o)),
                (a = ma(a, o, r, null)),
                (l.return = n),
                (a.return = n),
                (l.sibling = a),
                (n.child = l),
                (o = n.child),
                (o.memoizedState = Zn(r)),
                (o.childLanes = Qn(e, c, r)),
                (n.memoizedState = Tl),
                a)
              : (gt(n), er(n, l))
          );
        }
        if (
          ((u = e.memoizedState),
          u !== null && ((l = u.dehydrated), l !== null))
        ) {
          if (s)
            n.flags & 256
              ? (gt(n), (n.flags &= -257), (n = nr(e, n, r)))
              : n.memoizedState === null
                ? (vt(n),
                  (o = a.fallback),
                  (l = n.mode),
                  (a = tr({ mode: `visible`, children: a.children }, l)),
                  (o = ma(o, l, r, null)),
                  (o.flags |= 2),
                  (a.return = n),
                  (o.return = n),
                  (a.sibling = o),
                  (n.child = a),
                  rl(n, e.child, null, r),
                  (a = n.child),
                  (a.memoizedState = Zn(r)),
                  (a.childLanes = Qn(e, c, r)),
                  (n.memoizedState = Tl),
                  (n = o))
                : (vt(n), (n.child = e.child), (n.flags |= 128), (n = null));
          else if ((gt(n), ls(l)))
            ((c = us(l).digest),
              (a = Error(i(419))),
              (a.stack = ``),
              (a.digest = c),
              Oe({ value: a, source: null, stack: null }),
              (n = nr(e, n, r)));
          else if (
            (U || mr(e, n, r, !1), (c = (r & e.childLanes) !== 0), U || c)
          ) {
            if (((c = Y), c !== null)) {
              if (((a = r & -r), a & 42)) a = 1;
              else
                switch (a) {
                  case 2:
                    a = 1;
                    break;
                  case 8:
                    a = 4;
                    break;
                  case 32:
                    a = 16;
                    break;
                  case 128:
                  case 256:
                  case 512:
                  case 1024:
                  case 2048:
                  case 4096:
                  case 8192:
                  case 16384:
                  case 32768:
                  case 65536:
                  case 131072:
                  case 262144:
                  case 524288:
                  case 1048576:
                  case 2097152:
                  case 4194304:
                  case 8388608:
                  case 16777216:
                  case 33554432:
                    a = 64;
                    break;
                  case 268435456:
                    a = 134217728;
                    break;
                  default:
                    a = 0;
                }
              if (
                ((a = (a & (c.suspendedLanes | r)) === 0 ? a : 0),
                a !== 0 && a !== u.retryLane)
              )
                throw ((u.retryLane = a), Me(e, a), O(c, e, a), wl);
            }
            (cs(l) || Hi(), (n = nr(e, n, r)));
          } else
            cs(l)
              ? ((n.flags |= 128),
                (n.child = e.child),
                (n = oa.bind(null, e)),
                ds(l, n),
                (n = null))
              : ((e = u.treeContext),
                ho &&
                  ((L = _s(l)),
                  (I = n),
                  (R = !0),
                  (Mc = null),
                  (Nc = !1),
                  e !== null &&
                    ((wc[Tc++] = Dc),
                    (wc[Tc++] = Oc),
                    (wc[Tc++] = Ec),
                    (Dc = e.id),
                    (Oc = e.overflow),
                    (Ec = n))),
                (n = er(n, a.children)),
                (n.flags |= 4096));
          return n;
        }
        return o
          ? (vt(n),
            (o = a.fallback),
            (l = n.mode),
            (u = e.child),
            (s = u.sibling),
            (a = da(u, { mode: `hidden`, children: a.children })),
            (a.subtreeFlags = u.subtreeFlags & 31457280),
            s === null
              ? ((o = ma(o, l, r, null)), (o.flags |= 2))
              : (o = da(s, o)),
            (o.return = n),
            (a.return = n),
            (a.sibling = o),
            (n.child = a),
            (a = o),
            (o = n.child),
            (l = e.child.memoizedState),
            l === null
              ? (l = Zn(r))
              : ((u = l.cachePool),
                u === null
                  ? (u = Cr())
                  : ((s = po ? W._currentValue : W._currentValue2),
                    (u = u.parent === s ? u : { parent: s, pool: s })),
                (l = { baseLanes: l.baseLanes | r, cachePool: u })),
            (o.memoizedState = l),
            (o.childLanes = Qn(e, c, r)),
            (n.memoizedState = Tl),
            a)
          : (gt(n),
            (r = e.child),
            (e = r.sibling),
            (r = da(r, { mode: `visible`, children: a.children })),
            (r.return = n),
            (r.sibling = null),
            e !== null &&
              ((c = n.deletions),
              c === null ? ((n.deletions = [e]), (n.flags |= 16)) : c.push(e)),
            (n.child = r),
            (n.memoizedState = null),
            r);
      }
      function er(e, t) {
        return (
          (t = tr({ mode: `visible`, children: t }, e.mode)),
          (t.return = e),
          (e.child = t)
        );
      }
      function tr(e, t) {
        return ha(e, t, 0, null);
      }
      function nr(e, t, n) {
        return (
          rl(t, e.child, null, n),
          (e = er(t, t.pendingProps.children)),
          (e.flags |= 2),
          (t.memoizedState = null),
          e
        );
      }
      function rr(e, t, n) {
        e.lanes |= t;
        var r = e.alternate;
        (r !== null && (r.lanes |= t), fr(e.return, t, n));
      }
      function ir(e, t, n, r, i) {
        var a = e.memoizedState;
        a === null
          ? (e.memoizedState = {
              isBackwards: t,
              rendering: null,
              renderingStartTime: 0,
              last: r,
              tail: n,
              tailMode: i,
            })
          : ((a.isBackwards = t),
            (a.rendering = null),
            (a.renderingStartTime = 0),
            (a.last = r),
            (a.tail = n),
            (a.tailMode = i));
      }
      function ar(e, t, n) {
        var r = t.pendingProps,
          i = r.revealOrder,
          a = r.tail;
        if ((w(e, t, r.children, n), (r = z.current), r & 2))
          ((r = (r & 1) | 2), (t.flags |= 128));
        else {
          if (e !== null && e.flags & 128)
            a: for (e = t.child; e !== null; ) {
              if (e.tag === 13) e.memoizedState !== null && rr(e, n, t);
              else if (e.tag === 19) rr(e, n, t);
              else if (e.child !== null) {
                ((e.child.return = e), (e = e.child));
                continue;
              }
              if (e === t) break a;
              for (; e.sibling === null; ) {
                if (e.return === null || e.return === t) break a;
                e = e.return;
              }
              ((e.sibling.return = e.return), (e = e.sibling));
            }
          r &= 1;
        }
        switch ((v(z, r), i)) {
          case `forwards`:
            for (n = t.child, i = null; n !== null; )
              ((e = n.alternate),
                e !== null && bt(e) === null && (i = n),
                (n = n.sibling));
            ((n = i),
              n === null
                ? ((i = t.child), (t.child = null))
                : ((i = n.sibling), (n.sibling = null)),
              ir(t, !1, i, n, a));
            break;
          case `backwards`:
            for (n = null, i = t.child, t.child = null; i !== null; ) {
              if (((e = i.alternate), e !== null && bt(e) === null)) {
                t.child = i;
                break;
              }
              ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
            }
            ir(t, !0, n, null, a);
            break;
          case `together`:
            ir(t, !1, null, null, void 0);
            break;
          default:
            t.memoizedState = null;
        }
        return t.child;
      }
      function or(e, t, n) {
        if (
          (e !== null && (t.dependencies = e.dependencies),
          (eu |= t.lanes),
          (n & t.childLanes) === 0)
        ) {
          if (e !== null) {
            if ((mr(e, t, n, !1), (n & t.childLanes) === 0)) return null;
          } else return null;
        }
        if (e !== null && t.child !== e.child) throw Error(i(153));
        if (t.child !== null) {
          for (
            e = t.child, n = da(e, e.pendingProps), t.child = n, n.return = t;
            e.sibling !== null;

          )
            ((e = e.sibling),
              (n = n.sibling = da(e, e.pendingProps)),
              (n.return = t));
          n.sibling = null;
        }
        return t.child;
      }
      function sr(e, t) {
        return (
          (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && hr(e)))
        );
      }
      function cr(e, t, n) {
        switch (t.tag) {
          case 3:
            (ye(t, t.stateNode.containerInfo),
              ur(t, W, e.memoizedState.cache),
              De());
            break;
          case 27:
          case 5:
            xe(t);
            break;
          case 4:
            ye(t, t.stateNode.containerInfo);
            break;
          case 10:
            ur(t, t.type, t.memoizedProps.value);
            break;
          case 13:
            var r = t.memoizedState;
            if (r !== null)
              return r.dehydrated === null
                ? (n & t.child.childLanes) === 0
                  ? (gt(t), (e = or(e, t, n)), e === null ? null : e.sibling)
                  : $n(e, t, n)
                : (gt(t), (t.flags |= 128), null);
            gt(t);
            break;
          case 19:
            var i = !!(e.flags & 128);
            if (
              ((r = (n & t.childLanes) !== 0),
              (r ||= (mr(e, t, n, !1), (n & t.childLanes) !== 0)),
              i)
            ) {
              if (r) return ar(e, t, n);
              t.flags |= 128;
            }
            if (
              ((i = t.memoizedState),
              i !== null &&
                ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
              v(z, z.current),
              r)
            )
              break;
            return null;
          case 22:
          case 23:
            return ((t.lanes = 0), Wn(e, t, n));
          case 24:
            ur(t, W, e.memoizedState.cache);
        }
        return or(e, t, n);
      }
      function lr(e, t, n) {
        if (e !== null) {
          if (e.memoizedProps !== t.pendingProps) U = !0;
          else {
            if (!sr(e, n) && !(t.flags & 128)) return ((U = !1), cr(e, t, n));
            U = !!(e.flags & 131072);
          }
        } else ((U = !1), R && t.flags & 1048576 && ge(t, Cc, t.index));
        switch (((t.lanes = 0), t.tag)) {
          case 16:
            a: {
              e = t.pendingProps;
              var r = t.elementType,
                a = r._init;
              if (((r = a(r._payload)), (t.type = r), typeof r == `function`))
                ua(r)
                  ? ((e = Pn(r, e)), (t.tag = 1), (t = Yn(null, t, r, e, n)))
                  : ((t.tag = 0), (t = qn(null, t, r, e, n)));
              else {
                if (r != null) {
                  if (((a = r.$$typeof), a === La)) {
                    ((t.tag = 11), (t = Vn(null, t, r, e, n)));
                    break a;
                  }
                  if (a === Ba) {
                    ((t.tag = 14), (t = Hn(null, t, r, e, n)));
                    break a;
                  }
                }
                throw ((t = o(r) || r), Error(i(306, t, ``)));
              }
            }
            return t;
          case 0:
            return qn(e, t, t.type, t.pendingProps, n);
          case 1:
            return (
              (r = t.type),
              (a = Pn(r, t.pendingProps)),
              Yn(e, t, r, a, n)
            );
          case 3:
            a: {
              if ((ye(t, t.stateNode.containerInfo), e === null))
                throw Error(i(387));
              var s = t.pendingProps;
              ((a = t.memoizedState),
                (r = a.element),
                qe(e, t),
                $e(t, s, null, n));
              var c = t.memoizedState;
              if (
                ((s = c.cache),
                ur(t, W, s),
                s !== a.cache && pr(t, [W], n, !0),
                Qe(),
                (s = c.element),
                ho && a.isDehydrated)
              ) {
                if (
                  ((a = { element: s, isDehydrated: !1, cache: c.cache }),
                  (t.updateQueue.baseState = a),
                  (t.memoizedState = a),
                  t.flags & 256)
                ) {
                  t = Xn(e, t, s, n);
                  break a;
                }
                if (s !== r) {
                  ((r = b(Error(i(424)), t)), Oe(r), (t = Xn(e, t, s, n)));
                  break a;
                }
                for (
                  ho &&
                    ((L = gs(t.stateNode.containerInfo)),
                    (I = t),
                    (R = !0),
                    (Mc = null),
                    (Nc = !0)),
                    n = il(t, null, s, n),
                    t.child = n;
                  n;

                )
                  ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
              } else {
                if ((De(), s === r)) {
                  t = or(e, t, n);
                  break a;
                }
                w(e, t, s, n);
              }
              t = t.child;
            }
            return t;
          case 26:
            if (Ms)
              return (
                Kn(e, t),
                e === null
                  ? (n = Fs(t.type, null, t.pendingProps, null))
                    ? (t.memoizedState = n)
                    : R ||
                      (t.stateNode = Vs(t.type, t.pendingProps, Ac.current, t))
                  : (t.memoizedState = Fs(
                      t.type,
                      e.memoizedProps,
                      t.pendingProps,
                      e.memoizedState,
                    )),
                null
              );
          case 27:
            if (P)
              return (
                xe(t),
                e === null &&
                  P &&
                  R &&
                  ((r = t.stateNode =
                    Ks(t.type, t.pendingProps, Ac.current, F.current, !1)),
                  (I = t),
                  (Nc = !0),
                  (L = hs(r))),
                (r = t.pendingProps.children),
                e !== null || R ? w(e, t, r, n) : (t.child = rl(t, null, r, n)),
                Kn(e, t),
                t.child
              );
          case 5:
            return (
              e === null &&
                R &&
                (As(t.type, t.pendingProps, F.current),
                (a = r = L) &&
                  ((r = vs(r, t.type, t.pendingProps, Nc)),
                  r === null
                    ? (a = !1)
                    : ((t.stateNode = r),
                      (I = t),
                      (L = hs(r)),
                      (Nc = !1),
                      (a = !0))),
                a || Ce(t)),
              xe(t),
              (a = t.type),
              (s = t.pendingProps),
              (c = e === null ? null : e.memoizedProps),
              (r = s.children),
              so(a, s) ? (r = null) : c !== null && so(a, c) && (t.flags |= 32),
              t.memoizedState !== null &&
                ((a = St(e, t, Tt, null, null, n)),
                po ? (Oo._currentValue = a) : (Oo._currentValue2 = a)),
              Kn(e, t),
              w(e, t, r, n),
              t.child
            );
          case 6:
            return (
              e === null &&
                R &&
                (js(t.pendingProps, F.current),
                (e = n = L) &&
                  ((n = ys(n, t.pendingProps, Nc)),
                  n === null
                    ? (e = !1)
                    : ((t.stateNode = n), (I = t), (L = null), (e = !0))),
                e || Ce(t)),
              null
            );
          case 13:
            return $n(e, t, n);
          case 4:
            return (
              ye(t, t.stateNode.containerInfo),
              (r = t.pendingProps),
              e === null ? (t.child = rl(t, null, r, n)) : w(e, t, r, n),
              t.child
            );
          case 11:
            return Vn(e, t, t.type, t.pendingProps, n);
          case 7:
            return (w(e, t, t.pendingProps, n), t.child);
          case 8:
            return (w(e, t, t.pendingProps.children, n), t.child);
          case 12:
            return (w(e, t, t.pendingProps.children, n), t.child);
          case 10:
            return (
              (r = t.pendingProps),
              ur(t, t.type, r.value),
              w(e, t, r.children, n),
              t.child
            );
          case 9:
            return (
              (a = t.type._context),
              (r = t.pendingProps.children),
              gr(t),
              (a = T(a)),
              (r = r(a)),
              (t.flags |= 1),
              w(e, t, r, n),
              t.child
            );
          case 14:
            return Hn(e, t, t.type, t.pendingProps, n);
          case 15:
            return Un(e, t, t.type, t.pendingProps, n);
          case 19:
            return ar(e, t, n);
          case 22:
            return Wn(e, t, n);
          case 24:
            return (
              gr(t),
              (r = T(W)),
              e === null
                ? ((a = xr()),
                  a === null &&
                    ((a = Y),
                    (s = yr()),
                    (a.pooledCache = s),
                    s.refCount++,
                    s !== null && (a.pooledCacheLanes |= n),
                    (a = s)),
                  (t.memoizedState = { parent: r, cache: a }),
                  Ke(t),
                  ur(t, W, a))
                : ((e.lanes & n) !== 0 &&
                    (qe(e, t), $e(t, null, null, n), Qe()),
                  (a = e.memoizedState),
                  (s = t.memoizedState),
                  a.parent === r
                    ? ((r = s.cache),
                      ur(t, W, r),
                      r !== a.cache && pr(t, [W], n, !0))
                    : ((a = { parent: r, cache: r }),
                      (t.memoizedState = a),
                      t.lanes === 0 &&
                        (t.memoizedState = t.updateQueue.baseState = a),
                      ur(t, W, r))),
              w(e, t, t.pendingProps.children, n),
              t.child
            );
          case 29:
            throw t.pendingProps;
        }
        throw Error(i(156, t.tag));
      }
      function ur(e, t, n) {
        po
          ? (v(El, t._currentValue), (t._currentValue = n))
          : (v(El, t._currentValue2), (t._currentValue2 = n));
      }
      function dr(e) {
        var t = El.current;
        (po ? (e._currentValue = t) : (e._currentValue2 = t), _(El));
      }
      function fr(e, t, n) {
        for (; e !== null; ) {
          var r = e.alternate;
          if (
            ((e.childLanes & t) === t
              ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
              : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
            e === n)
          )
            break;
          e = e.return;
        }
      }
      function pr(e, t, n, r) {
        var a = e.child;
        for (a !== null && (a.return = e); a !== null; ) {
          var o = a.dependencies;
          if (o !== null) {
            var s = a.child;
            o = o.firstContext;
            a: for (; o !== null; ) {
              var c = o;
              o = a;
              for (var l = 0; l < t.length; l++)
                if (c.context === t[l]) {
                  ((o.lanes |= n),
                    (c = o.alternate),
                    c !== null && (c.lanes |= n),
                    fr(o.return, n, e),
                    r || (s = null));
                  break a;
                }
              o = c.next;
            }
          } else if (a.tag === 18) {
            if (((s = a.return), s === null)) throw Error(i(341));
            ((s.lanes |= n),
              (o = s.alternate),
              o !== null && (o.lanes |= n),
              fr(s, n, e),
              (s = null));
          } else s = a.child;
          if (s !== null) s.return = a;
          else
            for (s = a; s !== null; ) {
              if (s === e) {
                s = null;
                break;
              }
              if (((a = s.sibling), a !== null)) {
                ((a.return = s.return), (s = a));
                break;
              }
              s = s.return;
            }
          a = s;
        }
      }
      function mr(e, t, n, r) {
        e = null;
        for (var a = t, o = !1; a !== null; ) {
          if (!o) {
            if (a.flags & 524288) o = !0;
            else if (a.flags & 262144) break;
          }
          if (a.tag === 10) {
            var s = a.alternate;
            if (s === null) throw Error(i(387));
            if (((s = s.memoizedProps), s !== null)) {
              var c = a.type;
              vc(a.pendingProps.value, s.value) ||
                (e === null ? (e = [c]) : e.push(c));
            }
          } else if (a === jc.current) {
            if (((s = a.alternate), s === null)) throw Error(i(387));
            s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
              (e === null ? (e = [Oo]) : e.push(Oo));
          }
          a = a.return;
        }
        (e !== null && pr(t, e, n, r), (t.flags |= 262144));
      }
      function hr(e) {
        for (e = e.firstContext; e !== null; ) {
          var t = e.context;
          if (!vc(po ? t._currentValue : t._currentValue2, e.memoizedValue))
            return !0;
          e = e.next;
        }
        return !1;
      }
      function gr(e) {
        ((Dl = e),
          (Ol = null),
          (e = e.dependencies),
          e !== null && (e.firstContext = null));
      }
      function T(e) {
        return vr(Dl, e);
      }
      function _r(e, t) {
        return (Dl === null && gr(e), vr(e, t));
      }
      function vr(e, t) {
        var n = po ? t._currentValue : t._currentValue2;
        if (((t = { context: t, memoizedValue: n, next: null }), Ol === null)) {
          if (e === null) throw Error(i(308));
          ((Ol = t),
            (e.dependencies = { lanes: 0, firstContext: t }),
            (e.flags |= 524288));
        } else Ol = Ol.next = t;
        return n;
      }
      function yr() {
        return { controller: new kl(), data: new Map(), refCount: 0 };
      }
      function br(e) {
        (e.refCount--,
          e.refCount === 0 &&
            Al(jl, function () {
              e.controller.abort();
            }));
      }
      function xr() {
        var e = Nl.current;
        return e === null ? Y.pooledCache : e;
      }
      function Sr(e, t) {
        t === null ? v(Nl, Nl.current) : v(Nl, t.pool);
      }
      function Cr() {
        var e = xr();
        return e === null
          ? null
          : { parent: po ? W._currentValue : W._currentValue2, pool: e };
      }
      function wr(e) {
        e.flags |= 4;
      }
      function Tr(e, t) {
        if (e !== null && e.child === t.child) return !1;
        if (t.flags & 16) return !0;
        for (e = t.child; e !== null; ) {
          if (e.flags & 13878 || e.subtreeFlags & 13878) return !0;
          e = e.sibling;
        }
        return !1;
      }
      function Er(e, t, n, r) {
        if (M)
          for (n = t.child; n !== null; ) {
            if (n.tag === 5 || n.tag === 6) ao(e, n.stateNode);
            else if (
              !(n.tag === 4 || (P && n.tag === 27)) &&
              n.child !== null
            ) {
              ((n.child.return = n), (n = n.child));
              continue;
            }
            if (n === t) break;
            for (; n.sibling === null; ) {
              if (n.return === null || n.return === t) return;
              n = n.return;
            }
            ((n.sibling.return = n.return), (n = n.sibling));
          }
        else if (mo)
          for (var i = t.child; i !== null; ) {
            if (i.tag === 5) {
              var a = i.stateNode;
              (n && r && (a = os(a, i.type, i.memoizedProps)), ao(e, a));
            } else if (i.tag === 6)
              ((a = i.stateNode),
                n && r && (a = ss(a, i.memoizedProps)),
                ao(e, a));
            else if (i.tag !== 4) {
              if (i.tag === 22 && i.memoizedState !== null)
                ((a = i.child), a !== null && (a.return = i), Er(e, i, !0, !0));
              else if (i.child !== null) {
                ((i.child.return = i), (i = i.child));
                continue;
              }
            }
            if (i === t) break;
            for (; i.sibling === null; ) {
              if (i.return === null || i.return === t) return;
              i = i.return;
            }
            ((i.sibling.return = i.return), (i = i.sibling));
          }
      }
      function Dr(e, t, n, r) {
        if (mo)
          for (var i = t.child; i !== null; ) {
            if (i.tag === 5) {
              var a = i.stateNode;
              (n && r && (a = os(a, i.type, i.memoizedProps)), rs(e, a));
            } else if (i.tag === 6)
              ((a = i.stateNode),
                n && r && (a = ss(a, i.memoizedProps)),
                rs(e, a));
            else if (i.tag !== 4) {
              if (i.tag === 22 && i.memoizedState !== null)
                ((a = i.child),
                  a !== null && (a.return = i),
                  Dr(
                    e,
                    i,
                    i.memoizedProps === null ||
                      i.memoizedProps.mode !== `manual`,
                    !0,
                  ));
              else if (i.child !== null) {
                ((i.child.return = i), (i = i.child));
                continue;
              }
            }
            if (i === t) break;
            for (; i.sibling === null; ) {
              if (i.return === null || i.return === t) return;
              i = i.return;
            }
            ((i.sibling.return = i.return), (i = i.sibling));
          }
      }
      function Or(e, t) {
        if (mo && Tr(e, t)) {
          e = t.stateNode;
          var n = e.containerInfo,
            r = ns();
          (Dr(r, t, !1, !1), (e.pendingChildren = r), wr(t), is(n, r));
        }
      }
      function kr(e, t, n, r) {
        if (M) e.memoizedProps !== r && wr(t);
        else if (mo) {
          var i = e.stateNode,
            a = e.memoizedProps;
          if ((e = Tr(e, t)) || a !== r) {
            var o = F.current;
            ((a = ts(i, n, a, r, !e, null)),
              a === i
                ? (t.stateNode = i)
                : (oo(a, n, r, o) && wr(t),
                  (t.stateNode = a),
                  e ? Er(a, t, !1, !1) : wr(t)));
          } else t.stateNode = i;
        }
      }
      function Ar(e, t, n) {
        if (So(t, n)) {
          if (((e.flags |= 16777216), !Co(t, n))) {
            if (zi()) e.flags |= 8192;
            else throw ((el = $c), Qc);
          }
        } else e.flags &= -16777217;
      }
      function jr(e, t) {
        if (Us(t)) {
          if (((e.flags |= 16777216), !Ws(t))) {
            if (zi()) e.flags |= 8192;
            else throw ((el = $c), Qc);
          }
        } else e.flags &= -16777217;
      }
      function Mr(e, t) {
        (t !== null && (e.flags |= 4),
          e.flags & 16384 &&
            ((t = e.tag === 22 ? 536870912 : ae()), (e.lanes |= t), (iu |= t)));
      }
      function Nr(e, t) {
        if (!R)
          switch (e.tailMode) {
            case `hidden`:
              t = e.tail;
              for (var n = null; t !== null; )
                (t.alternate !== null && (n = t), (t = t.sibling));
              n === null ? (e.tail = null) : (n.sibling = null);
              break;
            case `collapsed`:
              n = e.tail;
              for (var r = null; n !== null; )
                (n.alternate !== null && (r = n), (n = n.sibling));
              r === null
                ? t || e.tail === null
                  ? (e.tail = null)
                  : (e.tail.sibling = null)
                : (r.sibling = null);
          }
      }
      function E(e) {
        var t = e.alternate !== null && e.alternate.child === e.child,
          n = 0,
          r = 0;
        if (t)
          for (var i = e.child; i !== null; )
            ((n |= i.lanes | i.childLanes),
              (r |= i.subtreeFlags & 31457280),
              (r |= i.flags & 31457280),
              (i.return = e),
              (i = i.sibling));
        else
          for (i = e.child; i !== null; )
            ((n |= i.lanes | i.childLanes),
              (r |= i.subtreeFlags),
              (r |= i.flags),
              (i.return = e),
              (i = i.sibling));
        return ((e.subtreeFlags |= r), (e.childLanes = n), t);
      }
      function Pr(e, t, n) {
        var r = t.pendingProps;
        switch ((ve(t), t.tag)) {
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return (E(t), null);
          case 1:
            return (E(t), null);
          case 3:
            return (
              (n = t.stateNode),
              (r = null),
              e !== null && (r = e.memoizedState.cache),
              t.memoizedState.cache !== r && (t.flags |= 2048),
              dr(W),
              be(),
              n.pendingContext &&
                ((n.context = n.pendingContext), (n.pendingContext = null)),
              (e === null || e.child === null) &&
                (Ee(t)
                  ? wr(t)
                  : e === null ||
                    (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                    ((t.flags |= 1024), Mc !== null && (ji(Mc), (Mc = null)))),
              Or(e, t),
              E(t),
              null
            );
          case 26:
            if (Ms) {
              n = t.type;
              var a = t.memoizedState;
              return (
                e === null
                  ? (wr(t), a === null ? (E(t), Ar(t, n, r)) : (E(t), jr(t, a)))
                  : a
                    ? a === e.memoizedState
                      ? (E(t), (t.flags &= -16777217))
                      : (wr(t), E(t), jr(t, a))
                    : (M ? e.memoizedProps !== r && wr(t) : kr(e, t, n, r),
                      E(t),
                      Ar(t, n, r)),
                null
              );
            }
          case 27:
            if (P) {
              if (
                (Se(t),
                (n = Ac.current),
                (a = t.type),
                e !== null && t.stateNode != null)
              )
                M ? e.memoizedProps !== r && wr(t) : kr(e, t, a, r);
              else {
                if (!r) {
                  if (t.stateNode === null) throw Error(i(166));
                  return (E(t), null);
                }
                ((e = F.current),
                  Ee(t)
                    ? we(t, e)
                    : ((e = Ks(a, r, n, e, !0)), (t.stateNode = e), wr(t)));
              }
              return (E(t), null);
            }
          case 5:
            if ((Se(t), (n = t.type), e !== null && t.stateNode != null))
              kr(e, t, n, r);
            else {
              if (!r) {
                if (t.stateNode === null) throw Error(i(166));
                return (E(t), null);
              }
              ((e = F.current),
                Ee(t)
                  ? we(t, e)
                  : ((a = io(n, r, Ac.current, e, t)),
                    Er(a, t, !1, !1),
                    (t.stateNode = a),
                    oo(a, n, r, e) && wr(t)));
            }
            return (E(t), Ar(t, t.type, t.pendingProps), null);
          case 6:
            if (e && t.stateNode != null)
              ((n = e.memoizedProps),
                M
                  ? n !== r && wr(t)
                  : mo &&
                    (n === r
                      ? (t.stateNode = e.stateNode)
                      : ((t.stateNode = co(r, Ac.current, F.current, t)),
                        wr(t))));
            else {
              if (typeof r != `string` && t.stateNode === null)
                throw Error(i(166));
              if (((e = Ac.current), (n = F.current), Ee(t))) {
                if (!ho) throw Error(i(176));
                if (
                  ((e = t.stateNode),
                  (n = t.memoizedProps),
                  (r = null),
                  (a = I),
                  a !== null)
                )
                  switch (a.tag) {
                    case 27:
                    case 5:
                      r = a.memoizedProps;
                  }
                Ss(e, n, t, r) || Ce(t);
              } else t.stateNode = co(r, e, n, t);
            }
            return (E(t), null);
          case 13:
            if (
              ((r = t.memoizedState),
              e === null ||
                (e.memoizedState !== null &&
                  e.memoizedState.dehydrated !== null))
            ) {
              if (((a = Ee(t)), r !== null && r.dehydrated !== null)) {
                if (e === null) {
                  if (!a) throw Error(i(318));
                  if (!ho) throw Error(i(344));
                  if (
                    ((a = t.memoizedState),
                    (a = a === null ? null : a.dehydrated),
                    !a)
                  )
                    throw Error(i(317));
                  Cs(a, t);
                } else
                  (De(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    (t.flags |= 4));
                (E(t), (a = !1));
              } else (Mc !== null && (ji(Mc), (Mc = null)), (a = !0));
              if (!a) return t.flags & 256 ? (yt(t), t) : (yt(t), null);
            }
            if ((yt(t), t.flags & 128)) return ((t.lanes = n), t);
            if (
              ((n = r !== null),
              (e = e !== null && e.memoizedState !== null),
              n)
            ) {
              ((r = t.child),
                (a = null),
                r.alternate !== null &&
                  r.alternate.memoizedState !== null &&
                  r.alternate.memoizedState.cachePool !== null &&
                  (a = r.alternate.memoizedState.cachePool.pool));
              var o = null;
              (r.memoizedState !== null &&
                r.memoizedState.cachePool !== null &&
                (o = r.memoizedState.cachePool.pool),
                o !== a && (r.flags |= 2048));
            }
            return (
              n !== e && n && (t.child.flags |= 8192),
              Mr(t, t.updateQueue),
              E(t),
              null
            );
          case 4:
            return (
              be(),
              Or(e, t),
              e === null && _o(t.stateNode.containerInfo),
              E(t),
              null
            );
          case 10:
            return (dr(t.type), E(t), null);
          case 19:
            if ((_(z), (a = t.memoizedState), a === null)) return (E(t), null);
            if (((r = !!(t.flags & 128)), (o = a.rendering), o === null)) {
              if (r) Nr(a, !1);
              else {
                if ($ !== 0 || (e !== null && e.flags & 128))
                  for (e = t.child; e !== null; ) {
                    if (((o = bt(e)), o !== null)) {
                      for (
                        t.flags |= 128,
                          Nr(a, !1),
                          e = o.updateQueue,
                          t.updateQueue = e,
                          Mr(t, e),
                          t.subtreeFlags = 0,
                          e = n,
                          n = t.child;
                        n !== null;

                      )
                        (fa(n, e), (n = n.sibling));
                      return (v(z, (z.current & 1) | 2), t.child);
                    }
                    e = e.sibling;
                  }
                a.tail !== null &&
                  lc() > lu &&
                  ((t.flags |= 128), (r = !0), Nr(a, !1), (t.lanes = 4194304));
              }
            } else {
              if (!r) {
                if (((e = bt(o)), e !== null)) {
                  if (
                    ((t.flags |= 128),
                    (r = !0),
                    (e = e.updateQueue),
                    (t.updateQueue = e),
                    Mr(t, e),
                    Nr(a, !0),
                    a.tail === null &&
                      a.tailMode === `hidden` &&
                      !o.alternate &&
                      !R)
                  )
                    return (E(t), null);
                } else
                  2 * lc() - a.renderingStartTime > lu &&
                    n !== 536870912 &&
                    ((t.flags |= 128),
                    (r = !0),
                    Nr(a, !1),
                    (t.lanes = 4194304));
              }
              a.isBackwards
                ? ((o.sibling = t.child), (t.child = o))
                : ((e = a.last),
                  e === null ? (t.child = o) : (e.sibling = o),
                  (a.last = o));
            }
            return a.tail === null
              ? (E(t), null)
              : ((t = a.tail),
                (a.rendering = t),
                (a.tail = t.sibling),
                (a.renderingStartTime = lc()),
                (t.sibling = null),
                (e = z.current),
                v(z, r ? (e & 1) | 2 : e & 1),
                t);
          case 22:
          case 23:
            return (
              yt(t),
              ht(),
              (r = t.memoizedState !== null),
              e === null
                ? r && (t.flags |= 8192)
                : (e.memoizedState !== null) !== r && (t.flags |= 8192),
              r
                ? n & 536870912 &&
                  !(t.flags & 128) &&
                  (E(t), t.subtreeFlags & 6 && (t.flags |= 8192))
                : E(t),
              (n = t.updateQueue),
              n !== null && Mr(t, n.retryQueue),
              (n = null),
              e !== null &&
                e.memoizedState !== null &&
                e.memoizedState.cachePool !== null &&
                (n = e.memoizedState.cachePool.pool),
              (r = null),
              t.memoizedState !== null &&
                t.memoizedState.cachePool !== null &&
                (r = t.memoizedState.cachePool.pool),
              r !== n && (t.flags |= 2048),
              e !== null && _(Nl),
              null
            );
          case 24:
            return (
              (n = null),
              e !== null && (n = e.memoizedState.cache),
              t.memoizedState.cache !== n && (t.flags |= 2048),
              dr(W),
              E(t),
              null
            );
          case 25:
            return null;
        }
        throw Error(i(156, t.tag));
      }
      function Fr(e, t) {
        switch ((ve(t), t.tag)) {
          case 1:
            return (
              (e = t.flags),
              e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
            );
          case 3:
            return (
              dr(W),
              be(),
              (e = t.flags),
              e & 65536 && !(e & 128)
                ? ((t.flags = (e & -65537) | 128), t)
                : null
            );
          case 26:
          case 27:
          case 5:
            return (Se(t), null);
          case 13:
            if (
              (yt(t),
              (e = t.memoizedState),
              e !== null && e.dehydrated !== null)
            ) {
              if (t.alternate === null) throw Error(i(340));
              De();
            }
            return (
              (e = t.flags),
              e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
            );
          case 19:
            return (_(z), null);
          case 4:
            return (be(), null);
          case 10:
            return (dr(t.type), null);
          case 22:
          case 23:
            return (
              yt(t),
              ht(),
              e !== null && _(Nl),
              (e = t.flags),
              e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
            );
          case 24:
            return (dr(W), null);
          case 25:
            return null;
          default:
            return null;
        }
      }
      function Ir(e, t) {
        switch ((ve(t), t.tag)) {
          case 3:
            (dr(W), be());
            break;
          case 26:
          case 27:
          case 5:
            Se(t);
            break;
          case 4:
            be();
            break;
          case 13:
            yt(t);
            break;
          case 19:
            _(z);
            break;
          case 10:
            dr(t.type);
            break;
          case 22:
          case 23:
            (yt(t), ht(), e !== null && _(Nl));
            break;
          case 24:
            dr(W);
        }
      }
      function Lr(e, t) {
        try {
          var n = t.updateQueue,
            r = n === null ? null : n.lastEffect;
          if (r !== null) {
            var i = r.next;
            n = i;
            do {
              if ((n.tag & e) === e) {
                r = void 0;
                var a = n.create,
                  o = n.inst;
                ((r = a()), (o.destroy = r));
              }
              n = n.next;
            } while (n !== i);
          }
        } catch (e) {
          k(t, t.return, e);
        }
      }
      function Rr(e, t, n) {
        try {
          var r = t.updateQueue,
            i = r === null ? null : r.lastEffect;
          if (i !== null) {
            var a = i.next;
            r = a;
            do {
              if ((r.tag & e) === e) {
                var o = r.inst,
                  s = o.destroy;
                if (s !== void 0) {
                  ((o.destroy = void 0), (i = t));
                  var c = n;
                  try {
                    s();
                  } catch (e) {
                    k(i, c, e);
                  }
                }
              }
              r = r.next;
            } while (r !== a);
          }
        } catch (e) {
          k(t, t.return, e);
        }
      }
      function zr(e) {
        var t = e.updateQueue;
        if (t !== null) {
          var n = e.stateNode;
          try {
            tt(t, n);
          } catch (t) {
            k(e, e.return, t);
          }
        }
      }
      function Br(e, t, n) {
        ((n.props = Pn(e.type, e.memoizedProps)), (n.state = e.memoizedState));
        try {
          n.componentWillUnmount();
        } catch (n) {
          k(e, t, n);
        }
      }
      function Vr(e, t) {
        try {
          var n = e.ref;
          if (n !== null) {
            var r = e.stateNode;
            switch (e.tag) {
              case 26:
              case 27:
              case 5:
                var i = $a(r);
                break;
              default:
                i = r;
            }
            typeof n == `function` ? (e.refCleanup = n(i)) : (n.current = i);
          }
        } catch (n) {
          k(e, t, n);
        }
      }
      function Hr(e, t) {
        var n = e.ref,
          r = e.refCleanup;
        if (n !== null) {
          if (typeof r == `function`)
            try {
              r();
            } catch (n) {
              k(e, t, n);
            } finally {
              ((e.refCleanup = null),
                (e = e.alternate),
                e != null && (e.refCleanup = null));
            }
          else if (typeof n == `function`)
            try {
              n(null);
            } catch (n) {
              k(e, t, n);
            }
          else n.current = null;
        }
      }
      function Ur(e) {
        var t = e.type,
          n = e.memoizedProps,
          r = e.stateNode;
        try {
          Uo(r, t, n, e);
        } catch (t) {
          k(e, e.return, t);
        }
      }
      function Wr(e, t, n) {
        try {
          Wo(e.stateNode, e.type, n, t, e);
        } catch (t) {
          k(e, e.return, t);
        }
      }
      function Gr(e) {
        return (
          e.tag === 5 ||
          e.tag === 3 ||
          (Ms ? e.tag === 26 : !1) ||
          (P ? e.tag === 27 : !1) ||
          e.tag === 4
        );
      }
      function Kr(e) {
        a: for (;;) {
          for (; e.sibling === null; ) {
            if (e.return === null || Gr(e.return)) return null;
            e = e.return;
          }
          for (
            e.sibling.return = e.return, e = e.sibling;
            e.tag !== 5 && e.tag !== 6 && (!P || e.tag !== 27) && e.tag !== 18;

          ) {
            if (e.flags & 2 || e.child === null || e.tag === 4) continue a;
            ((e.child.return = e), (e = e.child));
          }
          if (!(e.flags & 2)) return e.stateNode;
        }
      }
      function qr(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6) ((e = e.stateNode), t ? Ko(n, e, t) : Vo(n, e));
        else if (!(r === 4 || (P && r === 27)) && ((e = e.child), e !== null))
          for (qr(e, t, n), e = e.sibling; e !== null; )
            (qr(e, t, n), (e = e.sibling));
      }
      function Jr(e, t, n) {
        var r = e.tag;
        if (r === 5 || r === 6) ((e = e.stateNode), t ? Go(n, e, t) : Bo(n, e));
        else if (!(r === 4 || (P && r === 27)) && ((e = e.child), e !== null))
          for (Jr(e, t, n), e = e.sibling; e !== null; )
            (Jr(e, t, n), (e = e.sibling));
      }
      function Yr(e, t, n) {
        e = e.containerInfo;
        try {
          as(e, n);
        } catch (e) {
          k(t, t.return, e);
        }
      }
      function Xr(e, t) {
        for (no(e.containerInfo), K = t; K !== null; )
          if (((e = K), (t = e.child), e.subtreeFlags & 1028 && t !== null))
            ((t.return = e), (K = t));
          else
            for (; K !== null; ) {
              e = K;
              var n = e.alternate;
              switch (((t = e.flags), e.tag)) {
                case 0:
                  break;
                case 11:
                case 15:
                  break;
                case 1:
                  if (t & 1024 && n !== null) {
                    t = void 0;
                    var r = e,
                      a = n.memoizedProps;
                    n = n.memoizedState;
                    var o = r.stateNode;
                    try {
                      var s = Pn(r.type, a, r.elementType === r.type);
                      ((t = o.getSnapshotBeforeUpdate(s, n)),
                        (o.__reactInternalSnapshotBeforeUpdate = t));
                    } catch (e) {
                      k(r, r.return, e);
                    }
                  }
                  break;
                case 3:
                  t & 1024 && M && es(e.stateNode.containerInfo);
                  break;
                case 5:
                case 26:
                case 27:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  if (t & 1024) throw Error(i(163));
              }
              if (((t = e.sibling), t !== null)) {
                ((t.return = e.return), (K = t));
                break;
              }
              K = e.return;
            }
        return ((s = Ll), (Ll = !1), s);
      }
      function Zr(e, t, n) {
        var r = n.flags;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            (si(e, n), r & 4 && Lr(5, n));
            break;
          case 1:
            if ((si(e, n), r & 4)) {
              if (((e = n.stateNode), t === null))
                try {
                  e.componentDidMount();
                } catch (e) {
                  k(n, n.return, e);
                }
              else {
                var i = Pn(n.type, t.memoizedProps);
                t = t.memoizedState;
                try {
                  e.componentDidUpdate(
                    i,
                    t,
                    e.__reactInternalSnapshotBeforeUpdate,
                  );
                } catch (e) {
                  k(n, n.return, e);
                }
              }
            }
            (r & 64 && zr(n), r & 512 && Vr(n, n.return));
            break;
          case 3:
            if ((si(e, n), r & 64 && ((r = n.updateQueue), r !== null))) {
              if (((e = null), n.child !== null))
                switch (n.child.tag) {
                  case 27:
                  case 5:
                    e = $a(n.child.stateNode);
                    break;
                  case 1:
                    e = n.child.stateNode;
                }
              try {
                tt(r, e);
              } catch (e) {
                k(n, n.return, e);
              }
            }
            break;
          case 26:
            if (Ms) {
              (si(e, n), r & 512 && Vr(n, n.return));
              break;
            }
          case 27:
          case 5:
            (si(e, n),
              t === null && r & 4 && Ur(n),
              r & 512 && Vr(n, n.return));
            break;
          case 12:
            si(e, n);
            break;
          case 13:
            (si(e, n), r & 4 && ti(e, n));
            break;
          case 22:
            if (((i = n.memoizedState !== null || Pl), !i)) {
              t = (t !== null && t.memoizedState !== null) || G;
              var a = Pl,
                o = G;
              ((Pl = i),
                (G = t) && !o ? li(e, n, !!(n.subtreeFlags & 8772)) : si(e, n),
                (Pl = a),
                (G = o));
            }
            r & 512 &&
              (n.memoizedProps.mode === `manual`
                ? Vr(n, n.return)
                : Hr(n, n.return));
            break;
          default:
            si(e, n);
        }
      }
      function Qr(e) {
        var t = e.alternate;
        (t !== null && ((e.alternate = null), Qr(t)),
          (e.child = null),
          (e.deletions = null),
          (e.sibling = null),
          e.tag === 5 && ((t = e.stateNode), t !== null && xo(t)),
          (e.stateNode = null),
          (e.return = null),
          (e.dependencies = null),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.pendingProps = null),
          (e.stateNode = null),
          (e.updateQueue = null));
      }
      function $r(e, t, n) {
        for (n = n.child; n !== null; ) (ei(e, t, n), (n = n.sibling));
      }
      function ei(e, t, n) {
        if (_c && typeof _c.onCommitFiberUnmount == `function`)
          try {
            _c.onCommitFiberUnmount(gc, n);
          } catch {}
        switch (n.tag) {
          case 26:
            if (Ms) {
              (G || Hr(n, t),
                $r(e, t, n),
                n.memoizedState
                  ? Ls(n.memoizedState)
                  : n.stateNode && Bs(n.stateNode));
              break;
            }
          case 27:
            if (P) {
              G || Hr(n, t);
              var r = q,
                i = Rl;
              ((q = n.stateNode),
                $r(e, t, n),
                Ys(n.stateNode),
                (q = r),
                (Rl = i));
              break;
            }
          case 5:
            G || Hr(n, t);
          case 6:
            if (M) {
              if (
                ((r = q),
                (i = Rl),
                (q = null),
                $r(e, t, n),
                (q = r),
                (Rl = i),
                q !== null)
              ) {
                if (Rl)
                  try {
                    Jo(q, n.stateNode);
                  } catch (e) {
                    k(n, t, e);
                  }
                else
                  try {
                    qo(q, n.stateNode);
                  } catch (e) {
                    k(n, t, e);
                  }
              }
            } else $r(e, t, n);
            break;
          case 18:
            M && q !== null && (Rl ? Os(q, n.stateNode) : Ds(q, n.stateNode));
            break;
          case 4:
            M
              ? ((r = q),
                (i = Rl),
                (q = n.stateNode.containerInfo),
                (Rl = !0),
                $r(e, t, n),
                (q = r),
                (Rl = i))
              : (mo && Yr(n.stateNode, n, ns()), $r(e, t, n));
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            (G || Rr(2, n, t), G || Rr(4, n, t), $r(e, t, n));
            break;
          case 1:
            (G ||
              (Hr(n, t),
              (r = n.stateNode),
              typeof r.componentWillUnmount == `function` && Br(n, t, r)),
              $r(e, t, n));
            break;
          case 21:
            $r(e, t, n);
            break;
          case 22:
            (G || Hr(n, t),
              (G = (r = G) || n.memoizedState !== null),
              $r(e, t, n),
              (G = r));
            break;
          default:
            $r(e, t, n);
        }
      }
      function ti(e, t) {
        if (
          ho &&
          t.memoizedState === null &&
          ((e = t.alternate),
          e !== null &&
            ((e = e.memoizedState),
            e !== null && ((e = e.dehydrated), e !== null)))
        )
          try {
            Es(e);
          } catch (e) {
            k(t, t.return, e);
          }
      }
      function ni(e) {
        switch (e.tag) {
          case 13:
          case 19:
            var t = e.stateNode;
            return (t === null && (t = e.stateNode = new Il()), t);
          case 22:
            return (
              (e = e.stateNode),
              (t = e._retryCache),
              t === null && (t = e._retryCache = new Il()),
              t
            );
          default:
            throw Error(i(435, e.tag));
        }
      }
      function ri(e, t) {
        var n = ni(e);
        t.forEach(function (t) {
          var r = sa.bind(null, e, t);
          n.has(t) || (n.add(t), t.then(r, r));
        });
      }
      function D(e, t) {
        var n = t.deletions;
        if (n !== null)
          for (var r = 0; r < n.length; r++) {
            var a = n[r],
              o = e,
              s = t;
            if (M) {
              var c = s;
              a: for (; c !== null; ) {
                switch (c.tag) {
                  case 27:
                  case 5:
                    ((q = c.stateNode), (Rl = !1));
                    break a;
                  case 3:
                    ((q = c.stateNode.containerInfo), (Rl = !0));
                    break a;
                  case 4:
                    ((q = c.stateNode.containerInfo), (Rl = !0));
                    break a;
                }
                c = c.return;
              }
              if (q === null) throw Error(i(160));
              (ei(o, s, a), (q = null), (Rl = !1));
            } else ei(o, s, a);
            ((o = a.alternate),
              o !== null && (o.return = null),
              (a.return = null));
          }
        if (t.subtreeFlags & 13878)
          for (t = t.child; t !== null; ) (ii(t, e), (t = t.sibling));
      }
      function ii(e, t) {
        var n = e.alternate,
          r = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (D(t, e),
              ai(e),
              r & 4 && (Rr(3, e, e.return), Lr(3, e), Rr(5, e, e.return)));
            break;
          case 1:
            (D(t, e),
              ai(e),
              r & 512 && (G || n === null || Hr(n, n.return)),
              r & 64 &&
                Pl &&
                ((e = e.updateQueue),
                e !== null &&
                  ((r = e.callbacks),
                  r !== null &&
                    ((n = e.shared.hiddenCallbacks),
                    (e.shared.hiddenCallbacks =
                      n === null ? r : n.concat(r))))));
            break;
          case 26:
            if (Ms) {
              var a = zl;
              (D(t, e),
                ai(e),
                r & 512 && (G || n === null || Hr(n, n.return)),
                r & 4 &&
                  ((r = n === null ? null : n.memoizedState),
                  (t = e.memoizedState),
                  n === null
                    ? t === null
                      ? e.stateNode === null
                        ? (e.stateNode = Rs(a, e.type, e.memoizedProps, e))
                        : zs(a, e.type, e.stateNode)
                      : (e.stateNode = Is(a, t, e.memoizedProps))
                    : r === t
                      ? t === null &&
                        e.stateNode !== null &&
                        Wr(e, e.memoizedProps, n.memoizedProps)
                      : (r === null
                          ? n.stateNode !== null && Bs(n.stateNode)
                          : Ls(r),
                        t === null
                          ? zs(a, e.type, e.stateNode)
                          : Is(a, t, e.memoizedProps))));
              break;
            }
          case 27:
            if (P && r & 4 && e.alternate === null) {
              a = e.stateNode;
              var o = e.memoizedProps;
              try {
                (qs(a), Js(e.type, o, a, e));
              } catch (t) {
                k(e, e.return, t);
              }
            }
          case 5:
            if (
              (D(t, e),
              ai(e),
              r & 512 && (G || n === null || Hr(n, n.return)),
              M)
            ) {
              if (e.flags & 32) {
                t = e.stateNode;
                try {
                  Yo(t);
                } catch (t) {
                  k(e, e.return, t);
                }
              }
              (r & 4 &&
                e.stateNode != null &&
                ((t = e.memoizedProps),
                Wr(e, t, n === null ? t : n.memoizedProps)),
                r & 1024 && (Fl = !0));
            }
            break;
          case 6:
            if ((D(t, e), ai(e), r & 4 && M)) {
              if (e.stateNode === null) throw Error(i(162));
              ((r = e.memoizedProps),
                (n = n === null ? r : n.memoizedProps),
                (t = e.stateNode));
              try {
                Ho(t, n, r);
              } catch (t) {
                k(e, e.return, t);
              }
            }
            break;
          case 3:
            if (
              (Ms
                ? (Hs(),
                  (a = zl),
                  (zl = Ps(t.containerInfo)),
                  D(t, e),
                  (zl = a))
                : D(t, e),
              ai(e),
              r & 4)
            ) {
              if (M && ho && n !== null && n.memoizedState.isDehydrated)
                try {
                  Ts(t.containerInfo);
                } catch (t) {
                  k(e, e.return, t);
                }
              if (mo) {
                ((r = t.containerInfo), (n = t.pendingChildren));
                try {
                  as(r, n);
                } catch (t) {
                  k(e, e.return, t);
                }
              }
            }
            Fl && ((Fl = !1), oi(e));
            break;
          case 4:
            (Ms
              ? ((n = zl),
                (zl = Ps(e.stateNode.containerInfo)),
                D(t, e),
                ai(e),
                (zl = n))
              : (D(t, e), ai(e)),
              r & 4 && mo && Yr(e.stateNode, e, e.stateNode.pendingChildren));
            break;
          case 12:
            (D(t, e), ai(e));
            break;
          case 13:
            (D(t, e),
              ai(e),
              e.child.flags & 8192 &&
                (e.memoizedState !== null) !=
                  (n !== null && n.memoizedState !== null) &&
                (cu = lc()),
              r & 4 &&
                ((r = e.updateQueue),
                r !== null && ((e.updateQueue = null), ri(e, r))));
            break;
          case 22:
            (r & 512 && (G || n === null || Hr(n, n.return)),
              (a = e.memoizedState !== null));
            var s = n !== null && n.memoizedState !== null,
              c = Pl,
              l = G;
            if (
              ((Pl = c || a),
              (G = l || s),
              D(t, e),
              (G = l),
              (Pl = c),
              ai(e),
              (t = e.stateNode),
              (t._current = e),
              (t._visibility &= -3),
              (t._visibility |= t._pendingVisibility & 2),
              r & 8192 &&
                ((t._visibility = a ? t._visibility & -2 : t._visibility | 1),
                a && ((t = Pl || G), n === null || s || t || ci(e)),
                M &&
                  (e.memoizedProps === null ||
                    e.memoizedProps.mode !== `manual`)))
            ) {
              a: if (((n = null), M))
                for (t = e; ; ) {
                  if (
                    t.tag === 5 ||
                    (Ms && t.tag === 26) ||
                    (P && t.tag === 27)
                  ) {
                    if (n === null) {
                      s = n = t;
                      try {
                        ((o = s.stateNode),
                          a ? Xo(o) : Qo(s.stateNode, s.memoizedProps));
                      } catch (e) {
                        k(s, s.return, e);
                      }
                    }
                  } else if (t.tag === 6) {
                    if (n === null) {
                      s = t;
                      try {
                        var u = s.stateNode;
                        a ? Zo(u) : $o(u, s.memoizedProps);
                      } catch (e) {
                        k(s, s.return, e);
                      }
                    }
                  } else if (
                    ((t.tag !== 22 && t.tag !== 23) ||
                      t.memoizedState === null ||
                      t === e) &&
                    t.child !== null
                  ) {
                    ((t.child.return = t), (t = t.child));
                    continue;
                  }
                  if (t === e) break a;
                  for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e) break a;
                    (n === t && (n = null), (t = t.return));
                  }
                  (n === t && (n = null),
                    (t.sibling.return = t.return),
                    (t = t.sibling));
                }
            }
            r & 4 &&
              ((r = e.updateQueue),
              r !== null &&
                ((n = r.retryQueue),
                n !== null && ((r.retryQueue = null), ri(e, n))));
            break;
          case 19:
            (D(t, e),
              ai(e),
              r & 4 &&
                ((r = e.updateQueue),
                r !== null && ((e.updateQueue = null), ri(e, r))));
            break;
          case 21:
            break;
          default:
            (D(t, e), ai(e));
        }
      }
      function ai(e) {
        var t = e.flags;
        if (t & 2) {
          try {
            if (M && (!P || e.tag !== 27)) {
              a: {
                for (var n = e.return; n !== null; ) {
                  if (Gr(n)) {
                    var r = n;
                    break a;
                  }
                  n = n.return;
                }
                throw Error(i(160));
              }
              switch (r.tag) {
                case 27:
                  if (P) {
                    var a = r.stateNode;
                    Jr(e, Kr(e), a);
                    break;
                  }
                case 5:
                  var o = r.stateNode;
                  (r.flags & 32 && (Yo(o), (r.flags &= -33)), Jr(e, Kr(e), o));
                  break;
                case 3:
                case 4:
                  var s = r.stateNode.containerInfo;
                  qr(e, Kr(e), s);
                  break;
                default:
                  throw Error(i(161));
              }
            }
          } catch (t) {
            k(e, e.return, t);
          }
          e.flags &= -3;
        }
        t & 4096 && (e.flags &= -4097);
      }
      function oi(e) {
        if (e.subtreeFlags & 1024)
          for (e = e.child; e !== null; ) {
            var t = e;
            (oi(t),
              t.tag === 5 && t.flags & 1024 && ko(t.stateNode),
              (e = e.sibling));
          }
      }
      function si(e, t) {
        if (t.subtreeFlags & 8772)
          for (t = t.child; t !== null; )
            (Zr(e, t.alternate, t), (t = t.sibling));
      }
      function ci(e) {
        for (e = e.child; e !== null; ) {
          var t = e;
          switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
              (Rr(4, t, t.return), ci(t));
              break;
            case 1:
              Hr(t, t.return);
              var n = t.stateNode;
              (typeof n.componentWillUnmount == `function` &&
                Br(t, t.return, n),
                ci(t));
              break;
            case 26:
            case 27:
            case 5:
              (Hr(t, t.return), ci(t));
              break;
            case 22:
              (Hr(t, t.return), t.memoizedState === null && ci(t));
              break;
            default:
              ci(t);
          }
          e = e.sibling;
        }
      }
      function li(e, t, n) {
        for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null; ) {
          var r = t.alternate,
            i = e,
            a = t,
            o = a.flags;
          switch (a.tag) {
            case 0:
            case 11:
            case 15:
              (li(i, a, n), Lr(4, a));
              break;
            case 1:
              if (
                (li(i, a, n),
                (r = a),
                (i = r.stateNode),
                typeof i.componentDidMount == `function`)
              )
                try {
                  i.componentDidMount();
                } catch (e) {
                  k(r, r.return, e);
                }
              if (((r = a), (i = r.updateQueue), i !== null)) {
                var s = r.stateNode;
                try {
                  var c = i.shared.hiddenCallbacks;
                  if (c !== null)
                    for (
                      i.shared.hiddenCallbacks = null, i = 0;
                      i < c.length;
                      i++
                    )
                      et(c[i], s);
                } catch (e) {
                  k(r, r.return, e);
                }
              }
              (n && o & 64 && zr(a), Vr(a, a.return));
              break;
            case 26:
            case 27:
            case 5:
              (li(i, a, n), n && r === null && o & 4 && Ur(a), Vr(a, a.return));
              break;
            case 12:
              li(i, a, n);
              break;
            case 13:
              (li(i, a, n), n && o & 4 && ti(i, a));
              break;
            case 22:
              (a.memoizedState === null && li(i, a, n), Vr(a, a.return));
              break;
            default:
              li(i, a, n);
          }
          t = t.sibling;
        }
      }
      function ui(e, t) {
        var n = null;
        (e !== null &&
          e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (n = e.memoizedState.cachePool.pool),
          (e = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (e = t.memoizedState.cachePool.pool),
          e !== n && (e != null && e.refCount++, n != null && br(n)));
      }
      function di(e, t) {
        ((e = null),
          t.alternate !== null && (e = t.alternate.memoizedState.cache),
          (t = t.memoizedState.cache),
          t !== e && (t.refCount++, e != null && br(e)));
      }
      function fi(e, t, n, r) {
        if (t.subtreeFlags & 10256)
          for (t = t.child; t !== null; ) (pi(e, t, n, r), (t = t.sibling));
      }
      function pi(e, t, n, r) {
        var i = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            (fi(e, t, n, r), i & 2048 && Lr(9, t));
            break;
          case 3:
            (fi(e, t, n, r),
              i & 2048 &&
                ((e = null),
                t.alternate !== null && (e = t.alternate.memoizedState.cache),
                (t = t.memoizedState.cache),
                t !== e && (t.refCount++, e != null && br(e))));
            break;
          case 12:
            if (i & 2048) {
              (fi(e, t, n, r), (e = t.stateNode));
              try {
                var a = t.memoizedProps,
                  o = a.id,
                  s = a.onPostCommit;
                typeof s == `function` &&
                  s(
                    o,
                    t.alternate === null ? `mount` : `update`,
                    e.passiveEffectDuration,
                    -0,
                  );
              } catch (e) {
                k(t, t.return, e);
              }
            } else fi(e, t, n, r);
            break;
          case 23:
            break;
          case 22:
            ((a = t.stateNode),
              t.memoizedState === null
                ? a._visibility & 4
                  ? fi(e, t, n, r)
                  : ((a._visibility |= 4),
                    mi(e, t, n, r, !!(t.subtreeFlags & 10256)))
                : a._visibility & 4
                  ? fi(e, t, n, r)
                  : hi(e, t),
              i & 2048 && ui(t.alternate, t));
            break;
          case 24:
            (fi(e, t, n, r), i & 2048 && di(t.alternate, t));
            break;
          default:
            fi(e, t, n, r);
        }
      }
      function mi(e, t, n, r, i) {
        for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null; ) {
          var a = e,
            o = t,
            s = n,
            c = r,
            l = o.flags;
          switch (o.tag) {
            case 0:
            case 11:
            case 15:
              (mi(a, o, s, c, i), Lr(8, o));
              break;
            case 23:
              break;
            case 22:
              var u = o.stateNode;
              (o.memoizedState === null
                ? ((u._visibility |= 4), mi(a, o, s, c, i))
                : u._visibility & 4
                  ? mi(a, o, s, c, i)
                  : hi(a, o),
                i && l & 2048 && ui(o.alternate, o));
              break;
            case 24:
              (mi(a, o, s, c, i), i && l & 2048 && di(o.alternate, o));
              break;
            default:
              mi(a, o, s, c, i);
          }
          t = t.sibling;
        }
      }
      function hi(e, t) {
        if (t.subtreeFlags & 10256)
          for (t = t.child; t !== null; ) {
            var n = e,
              r = t,
              i = r.flags;
            switch (r.tag) {
              case 22:
                (hi(n, r), i & 2048 && ui(r.alternate, r));
                break;
              case 24:
                (hi(n, r), i & 2048 && di(r.alternate, r));
                break;
              default:
                hi(n, r);
            }
            t = t.sibling;
          }
      }
      function gi(e) {
        if (e.subtreeFlags & Bl)
          for (e = e.child; e !== null; ) (_i(e), (e = e.sibling));
      }
      function _i(e) {
        switch (e.tag) {
          case 26:
            (gi(e),
              e.flags & Bl &&
                (e.memoizedState === null
                  ? To(e.type, e.memoizedProps)
                  : Gs(zl, e.memoizedState, e.memoizedProps)));
            break;
          case 5:
            (gi(e), e.flags & Bl && To(e.type, e.memoizedProps));
            break;
          case 3:
          case 4:
            if (Ms) {
              var t = zl;
              ((zl = Ps(e.stateNode.containerInfo)), gi(e), (zl = t));
            } else gi(e);
            break;
          case 22:
            e.memoizedState === null &&
              ((t = e.alternate),
              t !== null && t.memoizedState !== null
                ? ((t = Bl), (Bl = 16777216), gi(e), (Bl = t))
                : gi(e));
            break;
          default:
            gi(e);
        }
      }
      function vi(e) {
        var t = e.alternate;
        if (t !== null && ((e = t.child), e !== null)) {
          t.child = null;
          do ((t = e.sibling), (e.sibling = null), (e = t));
          while (e !== null);
        }
      }
      function yi(e) {
        var t = e.deletions;
        if (e.flags & 16) {
          if (t !== null)
            for (var n = 0; n < t.length; n++) {
              var r = t[n];
              ((K = r), Si(r, e));
            }
          vi(e);
        }
        if (e.subtreeFlags & 10256)
          for (e = e.child; e !== null; ) (bi(e), (e = e.sibling));
      }
      function bi(e) {
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            (yi(e), e.flags & 2048 && Rr(9, e, e.return));
            break;
          case 3:
            yi(e);
            break;
          case 12:
            yi(e);
            break;
          case 22:
            var t = e.stateNode;
            e.memoizedState !== null &&
            t._visibility & 4 &&
            (e.return === null || e.return.tag !== 13)
              ? ((t._visibility &= -5), xi(e))
              : yi(e);
            break;
          default:
            yi(e);
        }
      }
      function xi(e) {
        var t = e.deletions;
        if (e.flags & 16) {
          if (t !== null)
            for (var n = 0; n < t.length; n++) {
              var r = t[n];
              ((K = r), Si(r, e));
            }
          vi(e);
        }
        for (e = e.child; e !== null; ) {
          switch (((t = e), t.tag)) {
            case 0:
            case 11:
            case 15:
              (Rr(8, t, t.return), xi(t));
              break;
            case 22:
              ((n = t.stateNode),
                n._visibility & 4 && ((n._visibility &= -5), xi(t)));
              break;
            default:
              xi(t);
          }
          e = e.sibling;
        }
      }
      function Si(e, t) {
        for (; K !== null; ) {
          var n = K;
          switch (n.tag) {
            case 0:
            case 11:
            case 15:
              Rr(8, n, t);
              break;
            case 23:
            case 22:
              if (
                n.memoizedState !== null &&
                n.memoizedState.cachePool !== null
              ) {
                var r = n.memoizedState.cachePool.pool;
                r != null && r.refCount++;
              }
              break;
            case 24:
              br(n.memoizedState.cache);
          }
          if (((r = n.child), r !== null)) ((r.return = n), (K = r));
          else
            a: for (n = e; K !== null; ) {
              r = K;
              var i = r.sibling,
                a = r.return;
              if ((Qr(r), r === n)) {
                K = null;
                break a;
              }
              if (i !== null) {
                ((i.return = a), (K = i));
                break a;
              }
              K = a;
            }
        }
      }
      function Ci(e) {
        var t = go(e);
        if (t != null) {
          if (typeof t.memoizedProps[`data-testname`] != `string`)
            throw Error(i(364));
          return t;
        }
        if (((e = No(e)), e === null)) throw Error(i(362));
        return e.stateNode.current;
      }
      function wi(e, t) {
        var n = e.tag;
        switch (t.$$typeof) {
          case Hl:
            if (e.type === t.value) return !0;
            break;
          case Ul:
            a: {
              for (t = t.value, e = [e, 0], n = 0; n < e.length; ) {
                var r = e[n++],
                  a = r.tag,
                  o = e[n++],
                  s = t[o];
                if ((a !== 5 && a !== 26 && a !== 27) || !Io(r)) {
                  for (; s != null && wi(r, s); ) (o++, (s = t[o]));
                  if (o === t.length) {
                    t = !0;
                    break a;
                  }
                  for (r = r.child; r !== null; )
                    (e.push(r, o), (r = r.sibling));
                }
              }
              t = !1;
            }
            return t;
          case Wl:
            if ((n === 5 || n === 26 || n === 27) && Lo(e.stateNode, t.value))
              return !0;
            break;
          case Kl:
            if (
              (n === 5 || n === 6 || n === 26 || n === 27) &&
              ((e = Fo(e)), e !== null && 0 <= e.indexOf(t.value))
            )
              return !0;
            break;
          case Gl:
            if (
              (n === 5 || n === 26 || n === 27) &&
              ((e = e.memoizedProps[`data-testname`]),
              typeof e == `string` && e.toLowerCase() === t.value.toLowerCase())
            )
              return !0;
            break;
          default:
            throw Error(i(365));
        }
        return !1;
      }
      function Ti(e) {
        switch (e.$$typeof) {
          case Hl:
            return `<` + (o(e.value) || `Unknown`) + `>`;
          case Ul:
            return `:has(` + (Ti(e) || ``) + `)`;
          case Wl:
            return `[role="` + e.value + `"]`;
          case Kl:
            return `"` + e.value + `"`;
          case Gl:
            return `[data-testname="` + e.value + `"]`;
          default:
            throw Error(i(365));
        }
      }
      function Ei(e, t) {
        var n = [];
        e = [e, 0];
        for (var r = 0; r < e.length; ) {
          var i = e[r++],
            a = i.tag,
            o = e[r++],
            s = t[o];
          if ((a !== 5 && a !== 26 && a !== 27) || !Io(i)) {
            for (; s != null && wi(i, s); ) (o++, (s = t[o]));
            if (o === t.length) n.push(i);
            else
              for (i = i.child; i !== null; ) (e.push(i, o), (i = i.sibling));
          }
        }
        return n;
      }
      function Di(e, t) {
        if (!Mo) throw Error(i(363));
        ((e = Ci(e)), (e = Ei(e, t)), (t = []), (e = Array.from(e)));
        for (var n = 0; n < e.length; ) {
          var r = e[n++],
            a = r.tag;
          if (a === 5 || a === 26 || a === 27) Io(r) || t.push(r.stateNode);
          else for (r = r.child; r !== null; ) (e.push(r), (r = r.sibling));
        }
        return t;
      }
      function Oi() {
        if (J & 2 && Z !== 0) return Z & -Z;
        if (j.T !== null) {
          var e = Kc;
          return e === 0 ? He() : e;
        }
        return yo();
      }
      function ki() {
        ru === 0 && (ru = !(Z & 536870912) || R ? ie() : 536870912);
        var e = sl.current;
        return (e !== null && (e.flags |= 32), ru);
      }
      function O(e, t, n) {
        (((e === Y && Q === 2) || e.cancelPendingCommit !== null) &&
          (Li(e, 0), Pi(e, Z, ru, !1)),
          se(e, n),
          (!(J & 2) || e !== Y) &&
            (e === Y && (!(J & 2) && (tu |= n), $ === 4 && Pi(e, Z, ru, !1)),
            Fe(e)));
      }
      function Ai(e, t, n) {
        if (J & 6) throw Error(i(327));
        var r = (!n && !(t & 60) && (t & e.expiredLanes) === 0) || ne(e, t),
          a = r ? Gi(e, t) : Ui(e, t, !0),
          o = r;
        do {
          if (a === 0) {
            Zl && !r && Pi(e, t, 0, !1);
            break;
          }
          if (a === 6) Pi(e, t, 0, !Xl);
          else {
            if (((n = e.current.alternate), o && !Ni(n))) {
              ((a = Ui(e, t, !1)), (o = !1));
              continue;
            }
            if (a === 2) {
              if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
              else
                ((s = e.pendingLanes & -536870913),
                  (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
              if (s !== 0) {
                t = s;
                a: {
                  var c = e;
                  a = au;
                  var l = ho && c.current.memoizedState.isDehydrated;
                  if (
                    (l && (Li(c, s).flags |= 256), (s = Ui(c, s, !1)), s !== 2)
                  ) {
                    if (Ql && !l) {
                      ((c.errorRecoveryDisabledLanes |= o), (tu |= o), (a = 4));
                      break a;
                    }
                    ((o = ou), (ou = a), o !== null && ji(o));
                  }
                  a = s;
                }
                if (((o = !1), a !== 2)) continue;
              }
            }
            if (a === 1) {
              (Li(e, 0), Pi(e, t, 0, !0));
              break;
            }
            a: {
              switch (((r = e), a)) {
                case 0:
                case 1:
                  throw Error(i(345));
                case 4:
                  if ((t & 4194176) === t) {
                    Pi(r, t, ru, !Xl);
                    break a;
                  }
                  break;
                case 2:
                  ou = null;
                  break;
                case 3:
                case 5:
                  break;
                default:
                  throw Error(i(329));
              }
              if (
                ((r.finishedWork = n),
                (r.finishedLanes = t),
                (t & 62914560) === t && ((o = cu + 300 - lc()), 10 < o))
              ) {
                if ((Pi(r, t, ru, !Xl), te(r, 0) !== 0)) break a;
                r.timeoutHandle = lo(
                  Mi.bind(null, r, n, ou, uu, su, t, ru, tu, iu, Xl, 2, -0, 0),
                  o,
                );
                break a;
              }
              Mi(r, n, ou, uu, su, t, ru, tu, iu, Xl, 0, -0, 0);
            }
          }
          break;
        } while (1);
        Fe(e);
      }
      function ji(e) {
        ou === null ? (ou = e) : ou.push.apply(ou, e);
      }
      function Mi(e, t, n, r, i, a, o, s, c, l, u, d, f) {
        var p = t.subtreeFlags;
        if (
          (p & 8192 || (p & 16785408) == 16785408) &&
          (wo(), _i(t), (t = Eo()), t !== null)
        ) {
          ((e.cancelPendingCommit = t(
            Qi.bind(null, e, n, r, i, o, s, c, 1, d, f),
          )),
            Pi(e, a, o, !l));
          return;
        }
        Qi(e, n, r, i, o, s, c, u, d, f);
      }
      function Ni(e) {
        for (var t = e; ; ) {
          var n = t.tag;
          if (
            (n === 0 || n === 11 || n === 15) &&
            t.flags & 16384 &&
            ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
          )
            for (var r = 0; r < n.length; r++) {
              var i = n[r],
                a = i.getSnapshot;
              i = i.value;
              try {
                if (!vc(a(), i)) return !1;
              } catch {
                return !1;
              }
            }
          if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
            ((n.return = t), (t = n));
          else {
            if (t === e) break;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) return !0;
              t = t.return;
            }
            ((t.sibling.return = t.return), (t = t.sibling));
          }
        }
        return !0;
      }
      function Pi(e, t, n, r) {
        ((t &= ~nu),
          (t &= ~tu),
          (e.suspendedLanes |= t),
          (e.pingedLanes &= ~t),
          r && (e.warmLanes |= t),
          (r = e.expirationTimes));
        for (var i = t; 0 < i; ) {
          var a = 31 - ec(i),
            o = 1 << a;
          ((r[a] = -1), (i &= ~o));
        }
        n !== 0 && le(e, n, t);
      }
      function Fi() {
        return J & 6 ? !0 : (Ie(0, !1), !1);
      }
      function Ii() {
        if (X !== null) {
          if (Q === 0) var e = X.return;
          else
            ((e = X), (Ol = Dl = null), Ot(e), (tl = null), (nl = 0), (e = X));
          for (; e !== null; ) (Ir(e.alternate, e), (e = e.return));
          X = null;
        }
      }
      function Li(e, t) {
        ((e.finishedWork = null), (e.finishedLanes = 0));
        var n = e.timeoutHandle;
        (n !== fo && ((e.timeoutHandle = fo), uo(n)),
          (n = e.cancelPendingCommit),
          n !== null && ((e.cancelPendingCommit = null), n()),
          Ii(),
          (Y = e),
          (X = n = da(e.current, null)),
          (Z = t),
          (Q = 0),
          (Yl = null),
          (Xl = !1),
          (Zl = ne(e, t)),
          (Ql = !1),
          (iu = ru = nu = tu = eu = $ = 0),
          (ou = au = null),
          (su = !1),
          t & 8 && (t |= t & 32));
        var r = e.entangledLanes;
        if (r !== 0)
          for (e = e.entanglements, r &= t; 0 < r; ) {
            var i = 31 - ec(r),
              a = 1 << i;
            ((t |= e[i]), (r &= ~a));
          }
        return (($l = t), ke(), n);
      }
      function Ri(e, t) {
        ((B = null),
          (j.H = vl),
          t === Zc
            ? ((t = ot()), (Q = 3))
            : t === Qc
              ? ((t = ot()), (Q = 4))
              : (Q =
                  t === wl
                    ? 8
                    : typeof t == `object` && t && typeof t.then == `function`
                      ? 6
                      : 1),
          (Yl = t),
          X === null && (($ = 1), Fn(e, b(t, e.current))));
      }
      function zi() {
        var e = sl.current;
        return e === null
          ? !0
          : (Z & 4194176) === Z
            ? cl === null
            : (Z & 62914560) === Z || Z & 536870912
              ? e === cl
              : !1;
      }
      function Bi() {
        var e = j.H;
        return ((j.H = vl), e === null ? vl : e);
      }
      function Vi() {
        var e = j.A;
        return ((j.A = Vl), e);
      }
      function Hi() {
        (($ = 4),
          Xl || ((Z & 4194176) !== Z && sl.current !== null) || (Zl = !0),
          (!(eu & 134217727) && !(tu & 134217727)) ||
            Y === null ||
            Pi(Y, Z, ru, !1));
      }
      function Ui(e, t, n) {
        var r = J;
        J |= 2;
        var i = Bi(),
          a = Vi();
        ((Y !== e || Z !== t) && ((uu = null), Li(e, t)), (t = !1));
        var o = $;
        a: do
          try {
            if (Q !== 0 && X !== null) {
              var s = X,
                c = Yl;
              switch (Q) {
                case 8:
                  (Ii(), (o = 6));
                  break a;
                case 3:
                case 2:
                case 6:
                  sl.current === null && (t = !0);
                  var l = Q;
                  if (((Q = 0), (Yl = null), Yi(e, s, c, l), n && Zl)) {
                    o = 0;
                    break a;
                  }
                  break;
                default:
                  ((l = Q), (Q = 0), (Yl = null), Yi(e, s, c, l));
              }
            }
            (Wi(), (o = $));
            break;
          } catch (t) {
            Ri(e, t);
          }
        while (1);
        return (
          t && e.shellSuspendCounter++,
          (Ol = Dl = null),
          (J = r),
          (j.H = i),
          (j.A = a),
          X === null && ((Y = null), (Z = 0), ke()),
          o
        );
      }
      function Wi() {
        for (; X !== null; ) qi(X);
      }
      function Gi(e, t) {
        var n = J;
        J |= 2;
        var r = Bi(),
          a = Vi();
        Y !== e || Z !== t
          ? ((uu = null), (lu = lc() + 500), Li(e, t))
          : (Zl = ne(e, t));
        a: do
          try {
            if (Q !== 0 && X !== null) {
              t = X;
              var o = Yl;
              b: switch (Q) {
                case 1:
                  ((Q = 0), (Yl = null), Yi(e, t, o, 1));
                  break;
                case 2:
                  if (rt(o)) {
                    ((Q = 0), (Yl = null), Ji(t));
                    break;
                  }
                  ((t = function () {
                    (Q === 2 && Y === e && (Q = 7), Fe(e));
                  }),
                    o.then(t, t));
                  break a;
                case 3:
                  Q = 7;
                  break a;
                case 4:
                  Q = 5;
                  break a;
                case 7:
                  rt(o)
                    ? ((Q = 0), (Yl = null), Ji(t))
                    : ((Q = 0), (Yl = null), Yi(e, t, o, 7));
                  break;
                case 5:
                  var s = null;
                  switch (X.tag) {
                    case 26:
                      s = X.memoizedState;
                    case 5:
                    case 27:
                      var c = X,
                        l = c.type,
                        u = c.pendingProps;
                      if (s ? Ws(s) : Co(l, u)) {
                        ((Q = 0), (Yl = null));
                        var d = c.sibling;
                        if (d !== null) X = d;
                        else {
                          var f = c.return;
                          f === null ? (X = null) : ((X = f), Xi(f));
                        }
                        break b;
                      }
                  }
                  ((Q = 0), (Yl = null), Yi(e, t, o, 5));
                  break;
                case 6:
                  ((Q = 0), (Yl = null), Yi(e, t, o, 6));
                  break;
                case 8:
                  (Ii(), ($ = 6));
                  break a;
                default:
                  throw Error(i(462));
              }
            }
            Ki();
            break;
          } catch (t) {
            Ri(e, t);
          }
        while (1);
        return (
          (Ol = Dl = null),
          (j.H = r),
          (j.A = a),
          (J = n),
          X === null ? ((Y = null), (Z = 0), ke(), $) : 0
        );
      }
      function Ki() {
        for (; X !== null && !sc(); ) qi(X);
      }
      function qi(e) {
        var t = lr(e.alternate, e, $l);
        ((e.memoizedProps = e.pendingProps), t === null ? Xi(e) : (X = t));
      }
      function Ji(e) {
        var t = e,
          n = t.alternate;
        switch (t.tag) {
          case 15:
          case 0:
            t = Jn(n, t, t.pendingProps, t.type, void 0, Z);
            break;
          case 11:
            t = Jn(n, t, t.pendingProps, t.type.render, t.ref, Z);
            break;
          case 5:
            Ot(t);
          default:
            (Ir(n, t), (t = X = fa(t, $l)), (t = lr(n, t, $l)));
        }
        ((e.memoizedProps = e.pendingProps), t === null ? Xi(e) : (X = t));
      }
      function Yi(e, t, n, r) {
        ((Ol = Dl = null), Ot(t), (tl = null), (nl = 0));
        var i = t.return;
        try {
          if (Bn(e, i, t, n, Z)) {
            (($ = 1), Fn(e, b(n, e.current)), (X = null));
            return;
          }
        } catch (t) {
          if (i !== null) throw ((X = i), t);
          (($ = 1), Fn(e, b(n, e.current)), (X = null));
          return;
        }
        t.flags & 32768
          ? (R || r === 1
              ? (e = !0)
              : Zl || Z & 536870912
                ? (e = !1)
                : ((Xl = e = !0),
                  (r === 2 || r === 3 || r === 6) &&
                    ((r = sl.current),
                    r !== null && r.tag === 13 && (r.flags |= 16384))),
            Zi(t, e))
          : Xi(t);
      }
      function Xi(e) {
        var t = e;
        do {
          if (t.flags & 32768) {
            Zi(t, Xl);
            return;
          }
          e = t.return;
          var n = Pr(t.alternate, t, $l);
          if (n !== null) {
            X = n;
            return;
          }
          if (((t = t.sibling), t !== null)) {
            X = t;
            return;
          }
          X = t = e;
        } while (t !== null);
        $ === 0 && ($ = 5);
      }
      function Zi(e, t) {
        do {
          var n = Fr(e.alternate, e);
          if (n !== null) {
            ((n.flags &= 32767), (X = n));
            return;
          }
          if (
            ((n = e.return),
            n !== null &&
              ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
            !t && ((e = e.sibling), e !== null))
          ) {
            X = e;
            return;
          }
          X = e = n;
        } while (e !== null);
        (($ = 6), (X = null));
      }
      function Qi(e, t, n, r, i, a, o, s, c, l) {
        var u = j.T,
          d = vo();
        try {
          (N(2), (j.T = null), $i(e, t, n, r, d, i, a, o, s, c, l));
        } finally {
          ((j.T = u), N(d));
        }
      }
      function $i(e, t, n, r, a, o, s, c) {
        do ta();
        while (pu !== null);
        if (J & 6) throw Error(i(327));
        var l = e.finishedWork;
        if (((r = e.finishedLanes), l === null)) return null;
        if (((e.finishedWork = null), (e.finishedLanes = 0), l === e.current))
          throw Error(i(177));
        ((e.callbackNode = null),
          (e.callbackPriority = 0),
          (e.cancelPendingCommit = null));
        var u = l.lanes | l.childLanes;
        if (
          ((u |= Lc),
          ce(e, r, u, o, s, c),
          e === Y && ((X = Y = null), (Z = 0)),
          (!(l.subtreeFlags & 10256) && !(l.flags & 10256)) ||
            fu ||
            ((fu = !0),
            (hu = u),
            (gu = n),
            ca(fc, function () {
              return (ta(!0), null);
            })),
          (n = !!(l.flags & 15990)),
          l.subtreeFlags & 15990 || n
            ? ((n = j.T),
              (j.T = null),
              (o = vo()),
              N(2),
              (s = J),
              (J |= 4),
              Xr(e, l),
              ii(l, e),
              ro(e.containerInfo),
              (e.current = l),
              Zr(e, l.alternate, l),
              cc(),
              (J = s),
              N(o),
              (j.T = n))
            : (e.current = l),
          fu ? ((fu = !1), (pu = e), (mu = r)) : ea(e, u),
          (u = e.pendingLanes),
          u === 0 && (du = null),
          fe(l.stateNode, a),
          Fe(e),
          t !== null)
        )
          for (a = e.onRecoverableError, l = 0; l < t.length; l++)
            ((u = t[l]), a(u.value, { componentStack: u.stack }));
        return (
          mu & 3 && ta(),
          (u = e.pendingLanes),
          r & 4194218 && u & 42
            ? e === vu
              ? _u++
              : ((_u = 0), (vu = e))
            : (_u = 0),
          Ie(0, !1),
          null
        );
      }
      function ea(e, t) {
        (e.pooledCacheLanes &= t) === 0 &&
          ((t = e.pooledCache), t != null && ((e.pooledCache = null), br(t)));
      }
      function ta() {
        if (pu !== null) {
          var e = pu,
            t = hu;
          hu = 0;
          var n = de(mu),
            r = 32 > n ? 32 : n;
          n = j.T;
          var a = vo();
          try {
            if ((N(r), (j.T = null), pu === null)) var o = !1;
            else {
              ((r = gu), (gu = null));
              var s = pu,
                c = mu;
              if (((pu = null), (mu = 0), J & 6)) throw Error(i(331));
              var l = J;
              if (
                ((J |= 4),
                bi(s.current),
                pi(s, s.current, c, r),
                (J = l),
                Ie(0, !1),
                _c && typeof _c.onPostCommitFiberRoot == `function`)
              )
                try {
                  _c.onPostCommitFiberRoot(gc, s);
                } catch {}
              o = !0;
            }
            return o;
          } finally {
            (N(a), (j.T = n), ea(e, t));
          }
        }
        return !1;
      }
      function na(e, t, n) {
        ((t = b(n, t)),
          (t = Ln(e.stateNode, t, 2)),
          (e = Ye(e, t, 2)),
          e !== null && (se(e, 2), Fe(e)));
      }
      function k(e, t, n) {
        if (e.tag === 3) na(e, e, n);
        else
          for (; t !== null; ) {
            if (t.tag === 3) {
              na(t, e, n);
              break;
            }
            if (t.tag === 1) {
              var r = t.stateNode;
              if (
                typeof t.type.getDerivedStateFromError == `function` ||
                (typeof r.componentDidCatch == `function` &&
                  (du === null || !du.has(r)))
              ) {
                ((e = b(n, e)),
                  (n = Rn(2)),
                  (r = Ye(t, n, 2)),
                  r !== null && (zn(n, r, t, e), se(r, 2), Fe(r)));
                break;
              }
            }
            t = t.return;
          }
      }
      function ra(e, t, n) {
        var r = e.pingCache;
        if (r === null) {
          r = e.pingCache = new Jl();
          var i = new Set();
          r.set(t, i);
        } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
        i.has(n) ||
          ((Ql = !0), i.add(n), (e = ia.bind(null, e, t, n)), t.then(e, e));
      }
      function ia(e, t, n) {
        var r = e.pingCache;
        (r !== null && r.delete(t),
          (e.pingedLanes |= e.suspendedLanes & n),
          (e.warmLanes &= ~n),
          Y === e &&
            (Z & n) === n &&
            ($ === 4 || ($ === 3 && (Z & 62914560) === Z && 300 > lc() - cu)
              ? !(J & 2) && Li(e, 0)
              : (nu |= n),
            iu === Z && (iu = 0)),
          Fe(e));
      }
      function aa(e, t) {
        (t === 0 && (t = ae()),
          (e = Me(e, t)),
          e !== null && (se(e, t), Fe(e)));
      }
      function oa(e) {
        var t = e.memoizedState,
          n = 0;
        (t !== null && (n = t.retryLane), aa(e, n));
      }
      function sa(e, t) {
        var n = 0;
        switch (e.tag) {
          case 13:
            var r = e.stateNode,
              a = e.memoizedState;
            a !== null && (n = a.retryLane);
            break;
          case 19:
            r = e.stateNode;
            break;
          case 22:
            r = e.stateNode._retryCache;
            break;
          default:
            throw Error(i(314));
        }
        (r !== null && r.delete(t), aa(e, n));
      }
      function ca(e, t) {
        return ac(e, t);
      }
      function la(e, t, n, r) {
        ((this.tag = e),
          (this.key = n),
          (this.sibling =
            this.child =
            this.return =
            this.stateNode =
            this.type =
            this.elementType =
              null),
          (this.index = 0),
          (this.refCleanup = this.ref = null),
          (this.pendingProps = t),
          (this.dependencies =
            this.memoizedState =
            this.updateQueue =
            this.memoizedProps =
              null),
          (this.mode = r),
          (this.subtreeFlags = this.flags = 0),
          (this.deletions = null),
          (this.childLanes = this.lanes = 0),
          (this.alternate = null));
      }
      function ua(e) {
        return ((e = e.prototype), !(!e || !e.isReactComponent));
      }
      function da(e, n) {
        var r = e.alternate;
        return (
          r === null
            ? ((r = t(e.tag, n, e.key, e.mode)),
              (r.elementType = e.elementType),
              (r.type = e.type),
              (r.stateNode = e.stateNode),
              (r.alternate = e),
              (e.alternate = r))
            : ((r.pendingProps = n),
              (r.type = e.type),
              (r.flags = 0),
              (r.subtreeFlags = 0),
              (r.deletions = null)),
          (r.flags = e.flags & 31457280),
          (r.childLanes = e.childLanes),
          (r.lanes = e.lanes),
          (r.child = e.child),
          (r.memoizedProps = e.memoizedProps),
          (r.memoizedState = e.memoizedState),
          (r.updateQueue = e.updateQueue),
          (n = e.dependencies),
          (r.dependencies =
            n === null
              ? null
              : { lanes: n.lanes, firstContext: n.firstContext }),
          (r.sibling = e.sibling),
          (r.index = e.index),
          (r.ref = e.ref),
          (r.refCleanup = e.refCleanup),
          r
        );
      }
      function fa(e, t) {
        e.flags &= 31457282;
        var n = e.alternate;
        return (
          n === null
            ? ((e.childLanes = 0),
              (e.lanes = t),
              (e.child = null),
              (e.subtreeFlags = 0),
              (e.memoizedProps = null),
              (e.memoizedState = null),
              (e.updateQueue = null),
              (e.dependencies = null),
              (e.stateNode = null))
            : ((e.childLanes = n.childLanes),
              (e.lanes = n.lanes),
              (e.child = n.child),
              (e.subtreeFlags = 0),
              (e.deletions = null),
              (e.memoizedProps = n.memoizedProps),
              (e.memoizedState = n.memoizedState),
              (e.updateQueue = n.updateQueue),
              (e.type = n.type),
              (t = n.dependencies),
              (e.dependencies =
                t === null
                  ? null
                  : { lanes: t.lanes, firstContext: t.firstContext })),
          e
        );
      }
      function pa(e, n, r, a, o, s) {
        var c = 0;
        if (((a = e), typeof e == `function`)) ua(e) && (c = 1);
        else if (typeof e == `string`)
          c =
            Ms && P
              ? Ns(e, r, F.current)
                ? 26
                : Xs(e)
                  ? 27
                  : 5
              : Ms
                ? Ns(e, r, F.current)
                  ? 26
                  : 5
                : P && Xs(e)
                  ? 27
                  : 5;
        else
          a: switch (e) {
            case ja:
              return ma(r.children, o, s, n);
            case Ma:
              ((c = 8), (o |= 24));
              break;
            case Na:
              return (
                (e = t(12, r, n, o | 2)),
                (e.elementType = Na),
                (e.lanes = s),
                e
              );
            case Ra:
              return (
                (e = t(13, r, n, o)),
                (e.elementType = Ra),
                (e.lanes = s),
                e
              );
            case za:
              return (
                (e = t(19, r, n, o)),
                (e.elementType = za),
                (e.lanes = s),
                e
              );
            case Ha:
              return ha(r, o, s, n);
            default:
              if (typeof e == `object` && e)
                switch (e.$$typeof) {
                  case Pa:
                  case Ia:
                    c = 10;
                    break a;
                  case Fa:
                    c = 9;
                    break a;
                  case La:
                    c = 11;
                    break a;
                  case Ba:
                    c = 14;
                    break a;
                  case Va:
                    ((c = 16), (a = null));
                    break a;
                }
              ((c = 29),
                (r = Error(i(130, e === null ? `null` : typeof e, ``))),
                (a = null));
          }
        return (
          (n = t(c, r, n, o)),
          (n.elementType = e),
          (n.type = a),
          (n.lanes = s),
          n
        );
      }
      function ma(e, n, r, i) {
        return ((e = t(7, e, i, n)), (e.lanes = r), e);
      }
      function ha(e, n, r, a) {
        ((e = t(22, e, a, n)), (e.elementType = Ha), (e.lanes = r));
        var o = {
          _visibility: 1,
          _pendingVisibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
          _current: null,
          detach: function () {
            var e = o._current;
            if (e === null) throw Error(i(456));
            if (!(o._pendingVisibility & 2)) {
              var t = Me(e, 2);
              t !== null && ((o._pendingVisibility |= 2), O(t, e, 2));
            }
          },
          attach: function () {
            var e = o._current;
            if (e === null) throw Error(i(456));
            if (o._pendingVisibility & 2) {
              var t = Me(e, 2);
              t !== null && ((o._pendingVisibility &= -3), O(t, e, 2));
            }
          },
        };
        return ((e.stateNode = o), e);
      }
      function ga(e, n, r) {
        return ((e = t(6, e, null, n)), (e.lanes = r), e);
      }
      function _a(e, n, r) {
        return (
          (n = t(4, e.children === null ? [] : e.children, e.key, n)),
          (n.lanes = r),
          (n.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation,
          }),
          n
        );
      }
      function va(e, t, n, r, i, a, o, s) {
        ((this.tag = 1),
          (this.containerInfo = e),
          (this.finishedWork =
            this.pingCache =
            this.current =
            this.pendingChildren =
              null),
          (this.timeoutHandle = fo),
          (this.callbackNode =
            this.next =
            this.pendingContext =
            this.context =
            this.cancelPendingCommit =
              null),
          (this.callbackPriority = 0),
          (this.expirationTimes = oe(-1)),
          (this.entangledLanes =
            this.shellSuspendCounter =
            this.errorRecoveryDisabledLanes =
            this.finishedLanes =
            this.expiredLanes =
            this.warmLanes =
            this.pingedLanes =
            this.suspendedLanes =
            this.pendingLanes =
              0),
          (this.entanglements = oe(0)),
          (this.hiddenUpdates = oe(null)),
          (this.identifierPrefix = r),
          (this.onUncaughtError = i),
          (this.onCaughtError = a),
          (this.onRecoverableError = o),
          (this.pooledCache = null),
          (this.pooledCacheLanes = 0),
          (this.formState = s),
          (this.incompleteTransitions = new Map()));
      }
      function ya(e, n, r, i, a, o, s, c, l, u, d, f) {
        return (
          (e = new va(e, n, r, s, c, l, u, f)),
          (n = 1),
          !0 === o && (n |= 24),
          (o = t(3, null, null, n)),
          (e.current = o),
          (o.stateNode = e),
          (n = yr()),
          n.refCount++,
          (e.pooledCache = n),
          n.refCount++,
          (o.memoizedState = { element: i, isDehydrated: r, cache: n }),
          Ke(o),
          e
        );
      }
      function ba(e) {
        return e ? ((e = $s), e) : $s;
      }
      function xa(e) {
        var t = e._reactInternals;
        if (t === void 0)
          throw typeof e.render == `function`
            ? Error(i(188))
            : ((e = Object.keys(e).join(`,`)), Error(i(268, e)));
        return (
          (e = p(t)),
          (e = e === null ? null : m(e)),
          e === null ? null : $a(e.stateNode)
        );
      }
      function Sa(e, t, n, r, i, a) {
        ((i = ba(i)),
          r.context === null ? (r.context = i) : (r.pendingContext = i),
          (r = Je(t)),
          (r.payload = { element: n }),
          (a = a === void 0 ? null : a),
          a !== null && (r.callback = a),
          (n = Ye(e, r, t)),
          n !== null && (O(n, e, t), Xe(n, e, t)));
      }
      function Ca(e, t) {
        if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
          var n = e.retryLane;
          e.retryLane = n !== 0 && n < t ? n : t;
        }
      }
      function wa(e, t) {
        (Ca(e, t), (e = e.alternate) && Ca(e, t));
      }
      var A = {},
        Ta = r(),
        Ea = st(),
        Da = Object.assign,
        Oa = Symbol.for(`react.element`),
        ka = Symbol.for(`react.transitional.element`),
        Aa = Symbol.for(`react.portal`),
        ja = Symbol.for(`react.fragment`),
        Ma = Symbol.for(`react.strict_mode`),
        Na = Symbol.for(`react.profiler`),
        Pa = Symbol.for(`react.provider`),
        Fa = Symbol.for(`react.consumer`),
        Ia = Symbol.for(`react.context`),
        La = Symbol.for(`react.forward_ref`),
        Ra = Symbol.for(`react.suspense`),
        za = Symbol.for(`react.suspense_list`),
        Ba = Symbol.for(`react.memo`),
        Va = Symbol.for(`react.lazy`),
        Ha = Symbol.for(`react.offscreen`),
        Ua = Symbol.for(`react.memo_cache_sentinel`),
        Wa = Symbol.iterator,
        Ga = Symbol.for(`react.client.reference`),
        j = Ta.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        Ka,
        qa,
        Ja = !1,
        Ya = Array.isArray,
        Xa = e.rendererVersion,
        Za = e.rendererPackageName,
        Qa = e.extraDevToolsConfig,
        $a = e.getPublicInstance,
        eo = e.getRootHostContext,
        to = e.getChildHostContext,
        no = e.prepareForCommit,
        ro = e.resetAfterCommit,
        io = e.createInstance,
        ao = e.appendInitialChild,
        oo = e.finalizeInitialChildren,
        so = e.shouldSetTextContent,
        co = e.createTextInstance,
        lo = e.scheduleTimeout,
        uo = e.cancelTimeout,
        fo = e.noTimeout,
        po = e.isPrimaryRenderer;
      e.warnsIfNotActing;
      var M = e.supportsMutation,
        mo = e.supportsPersistence,
        ho = e.supportsHydration,
        go = e.getInstanceFromNode;
      (e.beforeActiveInstanceBlur, e.afterActiveInstanceBlur);
      var _o = e.preparePortalMount;
      (e.prepareScopeUpdate, e.getInstanceFromScope);
      var N = e.setCurrentUpdatePriority,
        vo = e.getCurrentUpdatePriority,
        yo = e.resolveUpdatePriority;
      (e.resolveEventType, e.resolveEventTimeStamp);
      var bo = e.shouldAttemptEagerTransition,
        xo = e.detachDeletedInstance;
      e.requestPostPaintCallback;
      var So = e.maySuspendCommit,
        Co = e.preloadInstance,
        wo = e.startSuspendingCommit,
        To = e.suspendInstance,
        Eo = e.waitForCommitToBeReady,
        Do = e.NotPendingTransition,
        Oo = e.HostTransitionContext,
        ko = e.resetFormInstance;
      e.bindToConsole;
      var Ao = e.supportsMicrotasks,
        jo = e.scheduleMicrotask,
        Mo = e.supportsTestSelectors,
        No = e.findFiberRoot,
        Po = e.getBoundingRect,
        Fo = e.getTextContent,
        Io = e.isHiddenSubtree,
        Lo = e.matchAccessibilityRole,
        Ro = e.setFocusIfFocusable,
        zo = e.setupIntersectionObserver,
        Bo = e.appendChild,
        Vo = e.appendChildToContainer,
        Ho = e.commitTextUpdate,
        Uo = e.commitMount,
        Wo = e.commitUpdate,
        Go = e.insertBefore,
        Ko = e.insertInContainerBefore,
        qo = e.removeChild,
        Jo = e.removeChildFromContainer,
        Yo = e.resetTextContent,
        Xo = e.hideInstance,
        Zo = e.hideTextInstance,
        Qo = e.unhideInstance,
        $o = e.unhideTextInstance,
        es = e.clearContainer,
        ts = e.cloneInstance,
        ns = e.createContainerChildSet,
        rs = e.appendChildToContainerChildSet,
        is = e.finalizeContainerChildren,
        as = e.replaceContainerChildren,
        os = e.cloneHiddenInstance,
        ss = e.cloneHiddenTextInstance,
        cs = e.isSuspenseInstancePending,
        ls = e.isSuspenseInstanceFallback,
        us = e.getSuspenseInstanceFallbackErrorDetails,
        ds = e.registerSuspenseInstanceRetry,
        fs = e.canHydrateFormStateMarker,
        ps = e.isFormStateMarkerMatching,
        ms = e.getNextHydratableSibling,
        hs = e.getFirstHydratableChild,
        gs = e.getFirstHydratableChildWithinContainer,
        _s = e.getFirstHydratableChildWithinSuspenseInstance,
        vs = e.canHydrateInstance,
        ys = e.canHydrateTextInstance,
        bs = e.canHydrateSuspenseInstance,
        xs = e.hydrateInstance,
        Ss = e.hydrateTextInstance,
        Cs = e.hydrateSuspenseInstance,
        ws = e.getNextHydratableInstanceAfterSuspenseInstance,
        Ts = e.commitHydratedContainer,
        Es = e.commitHydratedSuspenseInstance,
        Ds = e.clearSuspenseBoundary,
        Os = e.clearSuspenseBoundaryFromContainer,
        ks = e.shouldDeleteUnhydratedTailInstances;
      (e.diffHydratedPropsForDevWarnings,
        e.diffHydratedTextForDevWarnings,
        e.describeHydratableInstanceForDevWarnings);
      var As = e.validateHydratableInstance,
        js = e.validateHydratableTextInstance,
        Ms = e.supportsResources,
        Ns = e.isHostHoistableType,
        Ps = e.getHoistableRoot,
        Fs = e.getResource,
        Is = e.acquireResource,
        Ls = e.releaseResource,
        Rs = e.hydrateHoistable,
        zs = e.mountHoistable,
        Bs = e.unmountHoistable,
        Vs = e.createHoistableInstance,
        Hs = e.prepareToCommitHoistables,
        Us = e.mayResourceSuspendCommit,
        Ws = e.preloadResource,
        Gs = e.suspendResource,
        P = e.supportsSingletons,
        Ks = e.resolveSingletonInstance,
        qs = e.clearSingleton,
        Js = e.acquireSingletonInstance,
        Ys = e.releaseSingletonInstance,
        Xs = e.isHostSingletonType,
        Zs = [],
        Qs = -1,
        $s = {},
        ec = Math.clz32 ? Math.clz32 : y,
        tc = Math.log,
        nc = Math.LN2,
        rc = 128,
        ic = 4194304,
        ac = Ea.unstable_scheduleCallback,
        oc = Ea.unstable_cancelCallback,
        sc = Ea.unstable_shouldYield,
        cc = Ea.unstable_requestPaint,
        lc = Ea.unstable_now,
        uc = Ea.unstable_ImmediatePriority,
        dc = Ea.unstable_UserBlockingPriority,
        fc = Ea.unstable_NormalPriority,
        pc = Ea.unstable_IdlePriority,
        mc = Ea.log,
        hc = Ea.unstable_setDisableYieldValue,
        gc = null,
        _c = null,
        vc = typeof Object.is == `function` ? Object.is : me,
        yc = new WeakMap(),
        bc = [],
        xc = 0,
        Sc = null,
        Cc = 0,
        wc = [],
        Tc = 0,
        Ec = null,
        Dc = 1,
        Oc = ``,
        F = g(null),
        kc = g(null),
        Ac = g(null),
        jc = g(null),
        I = null,
        L = null,
        R = !1,
        Mc = null,
        Nc = !1,
        Pc = Error(i(519)),
        Fc = [],
        Ic = 0,
        Lc = 0,
        Rc = null,
        zc = null,
        Bc = !1,
        Vc = !1,
        Hc = !1,
        Uc = 0,
        Wc = null,
        Gc = 0,
        Kc = 0,
        qc = null,
        Jc = !1,
        Yc = !1,
        Xc = Object.prototype.hasOwnProperty,
        Zc = Error(i(460)),
        Qc = Error(i(474)),
        $c = { then: function () {} },
        el = null,
        tl = null,
        nl = 0,
        rl = ft(!0),
        il = ft(!1),
        al = g(null),
        ol = g(0),
        sl = g(null),
        cl = null,
        z = g(0),
        ll = 0,
        B = null,
        V = null,
        H = null,
        ul = !1,
        dl = !1,
        fl = !1,
        pl = 0,
        ml = 0,
        hl = null,
        gl = 0,
        _l = function () {
          return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null,
          };
        },
        vl = {
          readContext: T,
          use: At,
          useCallback: x,
          useContext: x,
          useEffect: x,
          useImperativeHandle: x,
          useLayoutEffect: x,
          useInsertionEffect: x,
          useMemo: x,
          useReducer: x,
          useRef: x,
          useState: x,
          useDebugValue: x,
          useDeferredValue: x,
          useTransition: x,
          useSyncExternalStore: x,
          useId: x,
        };
      ((vl.useCacheRefresh = x),
        (vl.useMemoCache = x),
        (vl.useHostTransitionStatus = x),
        (vl.useFormState = x),
        (vl.useActionState = x),
        (vl.useOptimistic = x));
      var yl = {
        readContext: T,
        use: At,
        useCallback: function (e, t) {
          return ((S().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: T,
        useEffect: sn,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])),
            an(4194308, 4, dn.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return an(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          an(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = S();
          t = t === void 0 ? null : t;
          var r = e();
          if (fl) {
            pe(!0);
            try {
              e();
            } finally {
              pe(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = S();
          if (n !== void 0) {
            var i = n(t);
            if (fl) {
              pe(!0);
              try {
                n(t);
              } finally {
                pe(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = wn.bind(null, B, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = S();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = Ht(e);
          var t = e.queue,
            n = Tn.bind(null, B, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: pn,
        useDeferredValue: function (e, t) {
          return gn(S(), e, t);
        },
        useTransition: function () {
          var e = Ht(!1);
          return (
            (e = vn.bind(null, B, e.queue, !0, !1)),
            (S().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = B,
            a = S();
          if (R) {
            if (n === void 0) throw Error(i(407));
            n = n();
          } else {
            if (((n = t()), Y === null)) throw Error(i(349));
            Z & 60 || Lt(r, t, n);
          }
          a.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (a.queue = o),
            sn(zt.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            nn(9, Rt.bind(null, r, o, n, t), { destroy: void 0 }, null),
            n
          );
        },
        useId: function () {
          var e = S(),
            t = Y.identifierPrefix;
          if (R) {
            var n = Oc,
              r = Dc;
            ((n = (r & ~(1 << (32 - ec(r) - 1))).toString(32) + n),
              (t = `:` + t + `R` + n),
              (n = pl++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `:`));
          } else ((n = gl++), (t = `:` + t + `r` + n.toString(32) + `:`));
          return (e.memoizedState = t);
        },
        useCacheRefresh: function () {
          return (S().memoizedState = Cn.bind(null, B));
        },
      };
      ((yl.useMemoCache = jt),
        (yl.useHostTransitionStatus = bn),
        (yl.useFormState = Zt),
        (yl.useActionState = Zt),
        (yl.useOptimistic = function (e) {
          var t = S();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = Dn.bind(null, B, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        }));
      var bl = {
        readContext: T,
        use: At,
        useCallback: mn,
        useContext: T,
        useEffect: cn,
        useImperativeHandle: fn,
        useInsertionEffect: ln,
        useLayoutEffect: un,
        useMemo: hn,
        useReducer: Nt,
        useRef: rn,
        useState: function () {
          return Nt(Mt);
        },
        useDebugValue: pn,
        useDeferredValue: function (e, t) {
          return _n(C(), V.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Nt(Mt)[0],
            t = C().memoizedState;
          return [typeof e == `boolean` ? e : kt(e), t];
        },
        useSyncExternalStore: It,
        useId: xn,
      };
      ((bl.useCacheRefresh = Sn),
        (bl.useMemoCache = jt),
        (bl.useHostTransitionStatus = bn),
        (bl.useFormState = Qt),
        (bl.useActionState = Qt),
        (bl.useOptimistic = function (e, t) {
          return Ut(C(), V, e, t);
        }));
      var xl = {
        readContext: T,
        use: At,
        useCallback: mn,
        useContext: T,
        useEffect: cn,
        useImperativeHandle: fn,
        useInsertionEffect: ln,
        useLayoutEffect: un,
        useMemo: hn,
        useReducer: Ft,
        useRef: rn,
        useState: function () {
          return Ft(Mt);
        },
        useDebugValue: pn,
        useDeferredValue: function (e, t) {
          var n = C();
          return V === null ? gn(n, e, t) : _n(n, V.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Ft(Mt)[0],
            t = C().memoizedState;
          return [typeof e == `boolean` ? e : kt(e), t];
        },
        useSyncExternalStore: It,
        useId: xn,
      };
      ((xl.useCacheRefresh = Sn),
        (xl.useMemoCache = jt),
        (xl.useHostTransitionStatus = bn),
        (xl.useFormState = tn),
        (xl.useActionState = tn),
        (xl.useOptimistic = function (e, t) {
          var n = C();
          return V === null
            ? ((n.baseState = e), [e, n.queue.dispatch])
            : Ut(n, V, e, t);
        }));
      var Sl = {
          isMounted: function (e) {
            return (e = e._reactInternals) ? d(e) === e : !1;
          },
          enqueueSetState: function (e, t, n) {
            e = e._reactInternals;
            var r = Oi(),
              i = Je(r);
            ((i.payload = t),
              n != null && (i.callback = n),
              (t = Ye(e, i, r)),
              t !== null && (O(t, e, r), Xe(t, e, r)));
          },
          enqueueReplaceState: function (e, t, n) {
            e = e._reactInternals;
            var r = Oi(),
              i = Je(r);
            ((i.tag = 1),
              (i.payload = t),
              n != null && (i.callback = n),
              (t = Ye(e, i, r)),
              t !== null && (O(t, e, r), Xe(t, e, r)));
          },
          enqueueForceUpdate: function (e, t) {
            e = e._reactInternals;
            var n = Oi(),
              r = Je(n);
            ((r.tag = 2),
              t != null && (r.callback = t),
              (t = Ye(e, r, n)),
              t !== null && (O(t, e, n), Xe(t, e, n)));
          },
        },
        Cl =
          typeof reportError == `function`
            ? reportError
            : function (e) {
                if (
                  typeof window == `object` &&
                  typeof window.ErrorEvent == `function`
                ) {
                  var t = new window.ErrorEvent(`error`, {
                    bubbles: !0,
                    cancelable: !0,
                    message:
                      typeof e == `object` && e && typeof e.message == `string`
                        ? String(e.message)
                        : String(e),
                    error: e,
                  });
                  if (!window.dispatchEvent(t)) return;
                } else if (
                  typeof process == `object` &&
                  typeof process.emit == `function`
                ) {
                  process.emit(`uncaughtException`, e);
                  return;
                }
                console.error(e);
              },
        wl = Error(i(461)),
        U = !1,
        Tl = { dehydrated: null, treeContext: null, retryLane: 0 },
        El = g(null),
        Dl = null,
        Ol = null,
        kl =
          typeof AbortController < `u`
            ? AbortController
            : function () {
                var e = [],
                  t = (this.signal = {
                    aborted: !1,
                    addEventListener: function (t, n) {
                      e.push(n);
                    },
                  });
                this.abort = function () {
                  ((t.aborted = !0),
                    e.forEach(function (e) {
                      return e();
                    }));
                };
              },
        Al = Ea.unstable_scheduleCallback,
        jl = Ea.unstable_NormalPriority,
        W = {
          $$typeof: Ia,
          Consumer: null,
          Provider: null,
          _currentValue: null,
          _currentValue2: null,
          _threadCount: 0,
        },
        Ml = j.S;
      j.S = function (e, t) {
        (typeof t == `object` && t && typeof t.then == `function` && Ue(e, t),
          Ml !== null && Ml(e, t));
      };
      var Nl = g(null),
        Pl = !1,
        G = !1,
        Fl = !1,
        Il = typeof WeakSet == `function` ? WeakSet : Set,
        K = null,
        Ll = !1,
        q = null,
        Rl = !1,
        zl = null,
        Bl = 8192,
        Vl = {
          getCacheForType: function (e) {
            var t = T(W),
              n = t.data.get(e);
            return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
          },
        },
        Hl = 0,
        Ul = 1,
        Wl = 2,
        Gl = 3,
        Kl = 4;
      if (typeof Symbol == `function` && Symbol.for) {
        var ql = Symbol.for;
        ((Hl = ql(`selector.component`)),
          (Ul = ql(`selector.has_pseudo_class`)),
          (Wl = ql(`selector.role`)),
          (Gl = ql(`selector.test_id`)),
          (Kl = ql(`selector.text`)));
      }
      var Jl = typeof WeakMap == `function` ? WeakMap : Map,
        J = 0,
        Y = null,
        X = null,
        Z = 0,
        Q = 0,
        Yl = null,
        Xl = !1,
        Zl = !1,
        Ql = !1,
        $l = 0,
        $ = 0,
        eu = 0,
        tu = 0,
        nu = 0,
        ru = 0,
        iu = 0,
        au = null,
        ou = null,
        su = !1,
        cu = 0,
        lu = 1 / 0,
        uu = null,
        du = null,
        fu = !1,
        pu = null,
        mu = 0,
        hu = 0,
        gu = null,
        _u = 0,
        vu = null;
      return (
        (A.attemptContinuousHydration = function (e) {
          if (e.tag === 13) {
            var t = Me(e, 67108864);
            (t !== null && O(t, e, 67108864), wa(e, 67108864));
          }
        }),
        (A.attemptHydrationAtCurrentPriority = function (e) {
          if (e.tag === 13) {
            var t = Oi(),
              n = Me(e, t);
            (n !== null && O(n, e, t), wa(e, t));
          }
        }),
        (A.attemptSynchronousHydration = function (e) {
          switch (e.tag) {
            case 3:
              if (((e = e.stateNode), e.current.memoizedState.isDehydrated)) {
                var t = ee(e.pendingLanes);
                if (t !== 0) {
                  for (e.pendingLanes |= 2, e.entangledLanes |= 2; t; ) {
                    var n = 1 << (31 - ec(t));
                    ((e.entanglements[1] |= n), (t &= ~n));
                  }
                  (Fe(e), !(J & 6) && ((lu = lc() + 500), Ie(0, !1)));
                }
              }
              break;
            case 13:
              ((t = Me(e, 2)), t !== null && O(t, e, 2), Fi(), wa(e, 2));
          }
        }),
        (A.batchedUpdates = function (e, t) {
          return e(t);
        }),
        (A.createComponentSelector = function (e) {
          return { $$typeof: Hl, value: e };
        }),
        (A.createContainer = function (e, t, n, r, i, a, o, s, c, l) {
          return ya(e, t, !1, null, n, r, a, o, s, c, l, null);
        }),
        (A.createHasPseudoClassSelector = function (e) {
          return { $$typeof: Ul, value: e };
        }),
        (A.createHydrationContainer = function (
          e,
          t,
          n,
          r,
          i,
          a,
          o,
          s,
          c,
          l,
          u,
          d,
          f,
        ) {
          return (
            (e = ya(n, r, !0, e, i, a, s, c, l, u, d, f)),
            (e.context = ba(null)),
            (n = e.current),
            (r = Oi()),
            (i = Je(r)),
            (i.callback = t ?? null),
            Ye(n, i, r),
            (e.current.lanes = r),
            se(e, r),
            Fe(e),
            e
          );
        }),
        (A.createPortal = function (e, t, n) {
          var r =
            3 < arguments.length && arguments[3] !== void 0
              ? arguments[3]
              : null;
          return {
            $$typeof: Aa,
            key: r == null ? null : `` + r,
            children: e,
            containerInfo: t,
            implementation: n,
          };
        }),
        (A.createRoleSelector = function (e) {
          return { $$typeof: Wl, value: e };
        }),
        (A.createTestNameSelector = function (e) {
          return { $$typeof: Gl, value: e };
        }),
        (A.createTextSelector = function (e) {
          return { $$typeof: Kl, value: e };
        }),
        (A.defaultOnCaughtError = function (e) {
          console.error(e);
        }),
        (A.defaultOnRecoverableError = function (e) {
          Cl(e);
        }),
        (A.defaultOnUncaughtError = function (e) {
          Cl(e);
        }),
        (A.deferredUpdates = function (e) {
          var t = j.T,
            n = vo();
          try {
            return (N(32), (j.T = null), e());
          } finally {
            (N(n), (j.T = t));
          }
        }),
        (A.discreteUpdates = function (e, t, n, r, i) {
          var a = j.T,
            o = vo();
          try {
            return (N(2), (j.T = null), e(t, n, r, i));
          } finally {
            (N(o), (j.T = a), J === 0 && (lu = lc() + 500));
          }
        }),
        (A.findAllNodes = Di),
        (A.findBoundingRects = function (e, t) {
          if (!Mo) throw Error(i(363));
          ((t = Di(e, t)), (e = []));
          for (var n = 0; n < t.length; n++) e.push(Po(t[n]));
          for (t = e.length - 1; 0 < t; t--) {
            n = e[t];
            for (
              var r = n.x,
                a = r + n.width,
                o = n.y,
                s = o + n.height,
                c = t - 1;
              0 <= c;
              c--
            )
              if (t !== c) {
                var l = e[c],
                  u = l.x,
                  d = u + l.width,
                  f = l.y,
                  p = f + l.height;
                if (r >= u && o >= f && a <= d && s <= p) {
                  e.splice(t, 1);
                  break;
                }
                if (!(r !== u || n.width !== l.width || p < o || f > s)) {
                  (f > o && ((l.height += f - o), (l.y = o)),
                    p < s && (l.height = s - f),
                    e.splice(t, 1));
                  break;
                }
                if (!(o !== f || n.height !== l.height || d < r || u > a)) {
                  (u > r && ((l.width += u - r), (l.x = r)),
                    d < a && (l.width = a - u),
                    e.splice(t, 1));
                  break;
                }
              }
          }
          return e;
        }),
        (A.findHostInstance = xa),
        (A.findHostInstanceWithNoPortals = function (e) {
          return (
            (e = p(e)),
            (e = e === null ? null : h(e)),
            e === null ? null : $a(e.stateNode)
          );
        }),
        (A.findHostInstanceWithWarning = function (e) {
          return xa(e);
        }),
        (A.flushPassiveEffects = ta),
        (A.flushSyncFromReconciler = function (e) {
          var t = J;
          J |= 1;
          var n = j.T,
            r = vo();
          try {
            if ((N(2), (j.T = null), e)) return e();
          } finally {
            (N(r), (j.T = n), (J = t), !(J & 6) && Ie(0, !1));
          }
        }),
        (A.flushSyncWork = Fi),
        (A.focusWithin = function (e, t) {
          if (!Mo) throw Error(i(363));
          for (
            e = Ci(e), t = Ei(e, t), t = Array.from(t), e = 0;
            e < t.length;

          ) {
            var n = t[e++],
              r = n.tag;
            if (!Io(n)) {
              if ((r === 5 || r === 26 || r === 27) && Ro(n.stateNode))
                return !0;
              for (n = n.child; n !== null; ) (t.push(n), (n = n.sibling));
            }
          }
          return !1;
        }),
        (A.getFindAllNodesFailureDescription = function (e, t) {
          if (!Mo) throw Error(i(363));
          var n = 0,
            r = [];
          e = [Ci(e), 0];
          for (var a = 0; a < e.length; ) {
            var o = e[a++],
              s = o.tag,
              c = e[a++],
              l = t[c];
            if (
              ((s !== 5 && s !== 26 && s !== 27) || !Io(o)) &&
              (wi(o, l) && (r.push(Ti(l)), c++, c > n && (n = c)), c < t.length)
            )
              for (o = o.child; o !== null; ) (e.push(o, c), (o = o.sibling));
          }
          if (n < t.length) {
            for (e = []; n < t.length; n++) e.push(Ti(t[n]));
            return (
              `findAllNodes was able to match part of the selector:
  ` +
              (r.join(` > `) +
                `

No matching component was found for:
  `) +
              e.join(` > `)
            );
          }
          return null;
        }),
        (A.getPublicRootInstance = function (e) {
          if (((e = e.current), !e.child)) return null;
          switch (e.child.tag) {
            case 27:
            case 5:
              return $a(e.child.stateNode);
            default:
              return e.child.stateNode;
          }
        }),
        (A.injectIntoDevTools = function () {
          var e = {
            bundleType: 0,
            version: Xa,
            rendererPackageName: Za,
            currentDispatcherRef: j,
            findFiberByHostInstance: go,
            reconcilerVersion: `19.0.0`,
          };
          if (
            (Qa !== null && (e.rendererConfig = Qa),
            typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u`)
          )
            e = !1;
          else {
            var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
            if (t.isDisabled || !t.supportsFiber) e = !0;
            else {
              try {
                ((gc = t.inject(e)), (_c = t));
              } catch {}
              e = !!t.checkDCE;
            }
          }
          return e;
        }),
        (A.isAlreadyRendering = function () {
          return !1;
        }),
        (A.observeVisibleRects = function (e, t, n, r) {
          if (!Mo) throw Error(i(363));
          e = Di(e, t);
          var a = zo(e, n, r).disconnect;
          return {
            disconnect: function () {
              a();
            },
          };
        }),
        (A.shouldError = function () {
          return null;
        }),
        (A.shouldSuspend = function () {
          return !1;
        }),
        (A.startHostTransition = function (e, t, r, a) {
          if (e.tag !== 5) throw Error(i(476));
          var o = yn(e).queue;
          vn(
            e,
            o,
            t,
            Do,
            r === null
              ? n
              : function () {
                  var t = yn(e).next.queue;
                  return (En(e, t, {}, Oi()), r(a));
                },
          );
        }),
        (A.updateContainer = function (e, t, n, r) {
          var i = t.current,
            a = Oi();
          return (Sa(i, a, e, t, n, r), a);
        }),
        (A.updateContainerSync = function (e, t, n, r) {
          return (t.tag === 0 && ta(), Sa(t.current, 2, e, t, n, r), 2);
        }),
        A
      );
    }),
      (t.exports.default = t.exports),
      Object.defineProperty(t.exports, "__esModule", { value: !0 }));
  }),
  lt = n((e, t) => {
    t.exports = ct();
  });
function ut(e, t) {
  let n = t[mt];
  return e === dt && t[pt] === ft && typeof n == `string` ? n : null;
}
var dt, ft, pt, mt;
function ht() {
  return (ht = e(() => {
    (r(),
      (dt = `__dil_internal_unsafe_element_prop_slot__`),
      (ft = {}),
      (pt = `__dilInternalUnsafeElementPropSlot`),
      (mt = `__dilInternalElementPropName`));
  }))();
}
function gt(e, t) {
  return Qe(e, t) ?? ut(e, t);
}
function _t() {
  return typeof performance > `u` ? Date.now() : performance.now();
}
var vt, yt, bt, x, xt;
function St() {
  return (St = e(() => {
    ((vt = t(r(), 1)),
      (yt = t(lt(), 1)),
      Xe(),
      it(),
      ht(),
      (bt = 16),
      (x = {}),
      (xt = bt),
      (0, yt.default)({
        supportsMutation: !0,
        supportsPersistence: !1,
        supportsHydration: !1,
        isPrimaryRenderer: !1,
        supportsMicrotasks: !0,
        scheduleMicrotask:
          typeof queueMicrotask == `function`
            ? queueMicrotask
            : (e) => {
                Promise.resolve().then(e);
              },
        scheduleTimeout: setTimeout,
        cancelTimeout: clearTimeout,
        noTimeout: -1,
        createInstance(e, t, n) {
          let r = gt(e, t);
          return {
            children: [],
            elementPropName: r,
            hidden: !1,
            key: Ze(t),
            props: r == null ? He(t, n.registerCallback) : {},
            registerCallback: n.registerCallback,
            type: e,
          };
        },
        createTextInstance(e) {
          return { hidden: !1, text: e };
        },
        appendInitialChild(e, t) {
          Ue(e.children, t);
        },
        finalizeInitialChildren() {
          return !1;
        },
        shouldSetTextContent() {
          return !1;
        },
        getRootHostContext() {
          return x;
        },
        getChildHostContext() {
          return x;
        },
        getPublicInstance(e) {
          return e;
        },
        prepareForCommit() {
          return null;
        },
        resetAfterCommit(e) {
          e.onCommit();
        },
        preparePortalMount() {},
        appendChild(e, t) {
          Ue(e.children, t);
        },
        appendChildToContainer(e, t) {
          Ue(e.children, t);
        },
        insertBefore(e, t, n) {
          We(e.children, t, n);
        },
        insertInContainerBefore(e, t, n) {
          We(e.children, t, n);
        },
        removeChild(e, t) {
          Ge(e.children, t);
        },
        removeChildFromContainer(e, t) {
          Ge(e.children, t);
        },
        clearContainer(e) {
          e.children = [];
        },
        resetTextContent(e) {
          e.children = [];
        },
        commitTextUpdate(e, t, n) {
          e.text = n;
        },
        commitUpdate(e, t, n, r) {
          let i = gt(t, r);
          ((e.type = t),
            (e.elementPropName = i),
            (e.key = Ze(r)),
            (e.props = i == null ? He(r, e.registerCallback) : {}));
        },
        hideInstance(e) {
          e.hidden = !0;
        },
        hideTextInstance(e) {
          e.hidden = !0;
        },
        unhideInstance(e) {
          e.hidden = !1;
        },
        unhideTextInstance(e, t) {
          ((e.hidden = !1), (e.text = t));
        },
        beforeActiveInstanceBlur() {},
        afterActiveInstanceBlur() {},
        getInstanceFromNode() {
          return null;
        },
        prepareScopeUpdate() {},
        getInstanceFromScope() {
          return null;
        },
        detachDeletedInstance() {},
        NotPendingTransition: null,
        HostTransitionContext: vt.createContext(null),
        setCurrentUpdatePriority(e) {
          xt = e;
        },
        getCurrentUpdatePriority() {
          return xt;
        },
        resolveUpdatePriority() {
          return xt || bt;
        },
        resetFormInstance() {},
        requestPostPaintCallback(e) {
          setTimeout(() => e(_t()), 0);
        },
        shouldAttemptEagerTransition() {
          return !1;
        },
        trackSchedulerEvent() {},
        resolveEventType() {
          return null;
        },
        resolveEventTimeStamp() {
          return _t();
        },
        maySuspendCommit() {
          return !1;
        },
        preloadInstance() {
          return !0;
        },
        startSuspendingCommit() {},
        suspendInstance() {},
        waitForCommitToBeReady() {
          return null;
        },
      }));
  }))();
}
function Ct() {
  return (Ct = e(() => {
    (r(), ue(), Se(), je(), Be(), it(), at(), St(), Xe(), Le());
  }))();
}
var wt = n((e, t) => {
    ((t.path = `dil_renderer/src/DILElement`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.createDilElement =
        e.isDILRuntimeElement =
        e.readRuntimeElementKey =
        e.propsWithChildren =
        e.createDilJsxRuntime =
        e.getDilComponentResolver =
        e.getDilComponentScope =
        e.createDilComponentPlaceholder =
        e.getDilElementInteractionScope =
        e.setDilElementInteractionScope =
        e.DIL_RENDERED_PROP_NAME =
        e.DIL_RENDERED_PROP_ELEMENT_TYPE =
        e.TEXT_ELEMENT_TYPE =
        e.DIL_FRAGMENT =
          void 0));
    var n = Symbol(`openai.valdi.dil.runtimeElement`);
    ((e.DIL_FRAGMENT = Symbol(`oai.dil.fragment`)),
      (e.TEXT_ELEMENT_TYPE = `text`),
      (e.DIL_RENDERED_PROP_ELEMENT_TYPE = `__dil-rendered-prop`),
      (e.DIL_RENDERED_PROP_NAME = `__dilRenderedPropName`));
    var r = new WeakMap(),
      i = new WeakMap(),
      a = new WeakMap();
    function o(e, t) {
      a.set(e, { scope: t });
    }
    e.setDilElementInteractionScope = o;
    function s(e) {
      return a.get(e);
    }
    e.getDilElementInteractionScope = s;
    function c(e, t, n) {
      let a = () => {
        throw Error(
          `DIL component placeholder '${e}' must be used as a JSX element.`,
        );
      };
      return (
        Object.defineProperty(a, "name", { value: e }),
        r.set(a, t),
        n !== void 0 && i.set(a, n),
        a
      );
    }
    e.createDilComponentPlaceholder = c;
    function l(e) {
      return i.get(e);
    }
    e.getDilComponentScope = l;
    function u(e) {
      return r.get(e);
    }
    e.getDilComponentResolver = u;
    function d(t) {
      return {
        Fragment: e.DIL_FRAGMENT,
        jsx: (e, n, ...r) => {
          let i = h(e, n, r);
          return (t?.(i), i);
        },
      };
    }
    e.createDilJsxRuntime = d;
    function f(e, t) {
      let n = {};
      if (e) for (let t in e) t !== `key` && (n[t] = e[t]);
      return (
        t.length === 1 ? (n.children = t[0]) : t.length > 1 && (n.children = t),
        n
      );
    }
    e.propsWithChildren = f;
    function p(e) {
      let t = e.props?.key;
      if (typeof t == `string` || typeof t == `number`) return t;
    }
    e.readRuntimeElementKey = p;
    function m(e) {
      return typeof e == `object` && !!e && e[n] === !0;
    }
    e.isDILRuntimeElement = m;
    function h(e, t, r) {
      return { [n]: !0, type: e, props: t ?? void 0, children: r };
    }
    e.createDilElement = h;
  }),
  Tt = n((e, t) => {
    ((t.path = `dil_renderer/src/DILHtmlViewMessenger`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getDILHtmlViewMessengerHost =
        e.createDILHtmlViewMessengerApiFacade =
        e.createDILHtmlViewMessengerHost =
        e.DILHtmlViewMessengerApiImpl =
          void 0));
    var n = Te(),
      r = Symbol(`DILHtmlViewMessengerHost`);
    e.DILHtmlViewMessengerApiImpl = class {
      constructor(e, t) {
        ((this.renderer = e),
          (this.eventHandlers = new Map()),
          (this.options = t),
          (this.channelId = e.nextHtmlViewMessengerChannelId()),
          (this.host = i(this.channelId, {
            command: (e, t) => this.receiveCommand(e, t),
            event: (e, t) => this.receiveEvent(e, t),
            registerTransport: (e) =>
              this.renderer.registerHtmlViewMessengerTransport(
                this.channelId,
                e,
              ),
          })),
          (this.unregisterReceiver = e.registerHtmlViewMessengerReceiver(
            this.channelId,
            {
              command: (e, t) => this.receiveCommand(e, t),
              event: (e, t) => this.receiveEvent(e, t),
            },
          )));
      }
      updateOptions(e) {
        this.options = e;
      }
      receiveCommand(e, t) {
        let n = this.options?.commands?.[e];
        if (n === void 0)
          throw Error(`Unknown DIL html-view messenger command "${e}"`);
        return n(t);
      }
      receiveEvent(e, t) {
        let n = this.eventHandlers.get(e);
        if (n !== void 0) for (let e of n) e(t);
      }
      emit(e, t) {
        this.renderer.emitHtmlViewMessengerEvent(this.channelId, e, t);
      }
      sendCommand(e, t) {
        return this.renderer.sendHtmlViewMessengerCommand(this.channelId, e, t);
      }
      on(e, t) {
        let n = this.eventHandlers.get(e);
        return (
          n === void 0 && ((n = new Set()), this.eventHandlers.set(e, n)),
          n.add(t),
          () => {
            n?.delete(t);
          }
        );
      }
      getHost() {
        return this.host;
      }
      dispose() {
        (this.unregisterReceiver(), this.eventHandlers.clear());
      }
    };
    function i(e, t) {
      let n = {
        channelId: e,
        command: t.command,
        event: t.event,
        registerTransport: t.registerTransport,
      };
      return Object.freeze(s(n, n));
    }
    e.createDILHtmlViewMessengerHost = i;
    function a(e) {
      let t = new Map(),
        r = s(
          {
            commands: new Proxy(Object.create(null), {
              get: (n, r) => {
                if (typeof r != `string` || r === `then`) return;
                let i = t.get(r);
                return (
                  i === void 0 &&
                    ((i = Object.freeze((t) => e.sendCommand(r, t))),
                    t.set(r, i)),
                  i
                );
              },
            }),
            emit: (t, n) => {
              e.emit(t, n);
            },
            on: (t, n) => {
              let r = e.on(t, n);
              return Object.freeze(() => {
                r();
              });
            },
          },
          e.getHost(),
        );
      return (0, n.hardenApiFacade)(r);
    }
    e.createDILHtmlViewMessengerApiFacade = a;
    function o(e) {
      if ((typeof e == `object` && e) || typeof e == `function`) return e[r];
    }
    e.getDILHtmlViewMessengerHost = o;
    function s(e, t) {
      return new Proxy(e, {
        get: (e, n, i) => (n === r ? t : Reflect.get(e, n, i)),
      });
    }
  }),
  Et = n((e, t) => {
    ((t.path = `dil_sandbox/src/WeakRef`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.WeakRef = void 0));
    var n = class {
      constructor(e) {
        this.value = e;
      }
      deref() {
        return this.value;
      }
    };
    e.WeakRef = globalThis.WeakRef ?? n;
  }),
  Dt = n((e, t) => {
    ((t.path = `dil_sandbox/src/DILRenderOperations`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.applyDILRenderOperations = e.DILRenderBufferDelegate = void 0));
    var n = wt(),
      r = Tt(),
      i = _(),
      a = Et();
    e.DILRenderBufferDelegate = class {
      constructor(e) {
        ((this.elementsMetadata = e),
          (this.attachedStringIndexes = new Map()),
          (this.attachedValues = []),
          (this.buffer = new i.Buffer(512)),
          (this.functionsById = new Map()),
          (this.functionIds = new WeakMap()),
          (this.nextFunctionId = 1),
          (this.interactionScopes = []));
      }
      beginBatch() {
        (this.buffer.rewind(),
          (this.attachedValues = []),
          this.attachedStringIndexes.clear(),
          (this.interactionScopes = []));
      }
      finishBatch() {
        let e = {
          descriptor: this.buffer.inner(),
          descriptorSize: this.buffer.size(),
          attachedValues: this.attachedValues,
          interactionScopes: this.interactionScopes,
        };
        return (
          this.buffer.rewind(),
          (this.attachedValues = []),
          this.attachedStringIndexes.clear(),
          (this.interactionScopes = []),
          e
        );
      }
      discardBatch() {
        (this.buffer.rewind(),
          (this.attachedValues = []),
          this.attachedStringIndexes.clear(),
          (this.interactionScopes = []));
      }
      invokeFunction(e, t) {
        let n = this.functionsById.get(e)?.deref();
        if (n === void 0) throw Error(`Unknown DIL sandbox function ${e}.`);
        return n(...t);
      }
      dispose() {
        (this.discardBatch(), this.functionsById.clear());
      }
      onElementNodeCreated(e, t) {
        (this.writeOperation(1), this.buffer.putUint32_2(e, t));
      }
      onNodeInteractionScopeChanged(e, t) {
        this.interactionScopes.push({ nodeId: e, scope: t });
      }
      onTextNodeCreated(e, t) {
        (this.writeOperation(2), this.buffer.putUint32_2(e, this.attach(t)));
      }
      onNodeDestroyed(e) {
        (this.writeOperation(3), this.buffer.putUint32(e));
      }
      onNodeMoved(e, t, n) {
        (this.writeOperation(4), this.buffer.putUint32_3(e, t, n));
      }
      onNodePropChanged(e, t, n) {
        (this.writeOperation(5),
          this.buffer.putUint32_2(e, this.attach(t)),
          this.writeValue(n));
      }
      onNodeOpaqueChildrenChanged(e, t) {
        (this.writeOperation(7), this.buffer.putUint32(e), this.writeValue(t));
      }
      onTextNodeChanged(e, t) {
        (this.writeOperation(6), this.buffer.putUint32_2(e, this.attach(t)));
      }
      writeOperation(e) {
        this.buffer.putUint32(e);
      }
      attach(e) {
        if (typeof e == `string`) {
          let t = this.attachedStringIndexes.get(e);
          if (t !== void 0) return t;
          let n = this.attachedValues.length;
          return (
            this.attachedValues.push(e),
            this.attachedStringIndexes.set(e, n),
            n
          );
        }
        let t = this.attachedValues.length;
        return (this.attachedValues.push(e), t);
      }
      writeValue(e) {
        if (e === void 0) {
          this.buffer.putUint32(0);
          return;
        }
        if (e === null) {
          this.buffer.putUint32(1);
          return;
        }
        if (e === !1) {
          this.buffer.putUint32(2);
          return;
        }
        if (e === !0) {
          this.buffer.putUint32(3);
          return;
        }
        if (typeof e == `number`) {
          (this.buffer.putUint32(4), this.buffer.putFloat64(e));
          return;
        }
        if (typeof e == `string`) {
          this.buffer.putUint32_2(5, this.attach(e));
          return;
        }
        if (typeof e == `function`) {
          this.buffer.putUint32_2(8, this.getFunctionId(e));
          return;
        }
        if (Array.isArray(e)) {
          this.buffer.putUint32_2(6, e.length);
          for (let t of e) this.writeValue(t);
          return;
        }
        if ((0, n.isDILRuntimeElement)(e)) {
          this.writeRuntimeElement(e);
          return;
        }
        if (c(e)) {
          let t = (0, r.getDILHtmlViewMessengerHost)(e);
          if (t !== void 0) {
            this.buffer.putUint32_2(12, this.attach(t.channelId));
            return;
          }
          let n = Object.keys(e);
          this.buffer.putUint32_2(7, n.length);
          for (let t of n)
            (this.buffer.putUint32(this.attach(t)), this.writeValue(e[t]));
          return;
        }
        this.buffer.putUint32_2(11, this.attach(e));
      }
      writeRuntimeElement(e) {
        let t = e.type;
        if (t === n.DIL_FRAGMENT || typeof t == `function`) {
          (this.buffer.putUint32(10), this.writeValue(e.children));
          return;
        }
        let r = this.elementsMetadata[t];
        if (r === void 0) throw Error(`Unknown DIL element type "${t}".`);
        (this.buffer.putUint32_2(9, r.typeId),
          this.writeValue(e.props),
          this.writeValue(e.children));
      }
      getFunctionId(e) {
        let t = this.functionIds.get(e);
        return (
          t === void 0 &&
            ((t = this.nextFunctionId++), this.functionIds.set(e, t)),
          this.functionsById.set(t, new a.WeakRef(e)),
          t
        );
      }
    };
    function o(e, t, n) {
      var r;
      new s(e, t, n).apply();
      for (let n of e.interactionScopes ?? [])
        (r = t.onNodeInteractionScopeChanged) == null ||
          r.call(t, n.nodeId, n.scope);
    }
    e.applyDILRenderOperations = o;
    var s = class {
      constructor(e, t, n) {
        ((this.encoded = e),
          (this.consumer = t),
          (this.valueResolver = n),
          (this.offset = 0));
        let r = e.descriptorSize;
        if (
          !Number.isInteger(r) ||
          r < 0 ||
          r > e.descriptor.byteLength ||
          r % 4 != 0
        )
          throw Error(`Invalid DIL render operations descriptor size.`);
        this.view = new DataView(e.descriptor, 0, r);
      }
      apply() {
        for (; this.offset < this.view.byteLength; ) {
          let e = this.readUint32();
          switch (e) {
            case 1: {
              let e = this.readUint32(),
                t = this.readUint32();
              this.consumer.onElementNodeCreated(e, t);
              break;
            }
            case 2: {
              let e = this.readUint32(),
                t = this.readString();
              this.consumer.onTextNodeCreated(e, t);
              break;
            }
            case 3:
              this.consumer.onNodeDestroyed(this.readUint32());
              break;
            case 4:
              this.consumer.onNodeMoved(
                this.readUint32(),
                this.readUint32(),
                this.readUint32(),
              );
              break;
            case 5:
              this.consumer.onNodePropChanged(
                this.readUint32(),
                this.readString(),
                this.readValue(),
              );
              break;
            case 6: {
              let e = this.readUint32(),
                t = this.readString();
              this.consumer.onTextNodeChanged(e, t);
              break;
            }
            case 7: {
              let e = this.readUint32(),
                t = this.readValue();
              if (!l(t))
                throw Error(`Invalid DIL render operation opaque children.`);
              this.consumer.onNodeOpaqueChildrenChanged(e, t);
              break;
            }
            default:
              throw Error(`Unknown DIL render operation kind ${e}.`);
          }
        }
      }
      readValue() {
        let e = this.readUint32();
        switch (e) {
          case 0:
            return;
          case 1:
            return null;
          case 2:
            return !1;
          case 3:
            return !0;
          case 4:
            return this.readFloat64();
          case 5:
            return this.readString();
          case 6: {
            let e = this.readUint32(),
              t = [];
            for (let n = 0; n < e; n++) t.push(this.readValue());
            return t;
          }
          case 7: {
            let e = this.readUint32(),
              t = {};
            for (let n = 0; n < e; n++) t[this.readString()] = this.readValue();
            return t;
          }
          case 8:
            return this.valueResolver.resolveFunction(this.readUint32());
          case 9: {
            let e = this.valueResolver.resolveType(this.readUint32()),
              t = this.readValue();
            if (t !== void 0 && !c(t))
              throw Error(`Invalid DIL render operation element props.`);
            let r = this.readValue();
            if (!Array.isArray(r))
              throw Error(`Invalid DIL render operation element children.`);
            return (0, n.createDilElement)(e, t, r);
          }
          case 10: {
            let e = this.readValue();
            if (!Array.isArray(e))
              throw Error(`Invalid DIL render operation fragment children.`);
            return (0, n.createDilElement)(n.DIL_FRAGMENT, void 0, e);
          }
          case 11:
            return this.readAttached();
          case 12:
            return this.valueResolver.resolveHtmlViewMessenger(
              this.readString(),
            );
          default:
            throw Error(`Unknown DIL render value kind ${e}.`);
        }
      }
      readString() {
        let e = this.readAttached();
        if (typeof e != `string`)
          throw Error(`Invalid DIL render operation string value.`);
        return e;
      }
      readAttached() {
        let e = this.readUint32();
        if (e >= this.encoded.attachedValues.length)
          throw Error(`Invalid DIL render operation attached value index.`);
        return this.encoded.attachedValues[e];
      }
      readUint32() {
        if (this.offset + 4 > this.view.byteLength)
          throw Error(`Truncated DIL render operations descriptor.`);
        let e = this.view.getUint32(this.offset, !0);
        return ((this.offset += 4), e);
      }
      readFloat64() {
        if (this.offset + 8 > this.view.byteLength)
          throw Error(`Truncated DIL render operations descriptor.`);
        let e = this.view.getFloat64(this.offset, !0);
        return ((this.offset += 8), e);
      }
    };
    function c(e) {
      if (typeof e != `object` || !e || (0, n.isDILRuntimeElement)(e))
        return !1;
      let t = Object.getPrototypeOf(e);
      return t === null || t === Object.prototype;
    }
    function l(e) {
      if (!Array.isArray(e)) return !1;
      for (let t of e)
        if (typeof t != `string` && typeof t != `number` && !u(t)) return !1;
      return !0;
    }
    function u(e) {
      return c(e)
        ? typeof e.type == `string` && c(e.props) && l(e.children)
        : !1;
    }
  }),
  Ot,
  S,
  C,
  kt;
function At() {
  return (At = e(() => {
    ((Ot = wt()),
      (S = Dt()),
      Xe(),
      (C = `__oaiDilWebElementProps`),
      (kt = class {
        children = [];
        callbackIds = new WeakMap();
        callbacks = new Map();
        nodes = new Map();
        parents = new Map();
        propValues = new WeakMap();
        types = [];
        apply(e) {
          return (
            (this.types = e.types),
            (0, S.applyDILRenderOperations)(e, this, {
              resolveFunction: (e) => {
                let t = this.callbacks.get(e);
                return (
                  t ||
                    ((t = () => void 0),
                    this.callbacks.set(e, t),
                    this.callbackIds.set(t, `callback_${e}`)),
                  t
                );
              },
              resolveHtmlViewMessenger: (e) => ({
                __dilMessenger: `html-view`,
                channelId: e,
                commands: {},
                onEvent: null,
              }),
              resolveType: (e) => {
                let t = this.types[e - 1];
                if (!t) throw Error(`Unknown DIL element type ${e}`);
                return t;
              },
            }),
            Ke(this.children)
          );
        }
        reset() {
          ((this.children.length = 0),
            this.callbacks.clear(),
            this.nodes.clear(),
            this.parents.clear());
        }
        onElementNodeCreated(e, t) {
          let n = this.types[t - 1];
          if (!n) throw Error(`Unknown DIL element type ${t}`);
          this.nodes.set(e, {
            children: [],
            elementPropName: null,
            hidden: !1,
            key: e,
            props: {},
            registerCallback: this.registerCallback,
            type: n,
          });
        }
        onTextNodeCreated(e, t) {
          this.nodes.set(e, { hidden: !1, text: t });
        }
        onNodeDestroyed(e) {
          let t = this.nodes.get(e);
          if (!t) return;
          let n = this.childrenFor(this.parents.get(e) ?? 0),
            r = n?.indexOf(t) ?? -1;
          (r !== -1 && n?.splice(r, 1),
            this.nodes.delete(e),
            this.parents.delete(e));
        }
        onNodeMoved(e, t, n) {
          let r = this.nodes.get(e),
            i = this.childrenFor(t);
          if (!r || !i)
            throw Error(`Cannot move DIL node ${e} into parent ${t}`);
          let a = this.parents.get(e);
          if (a !== void 0) {
            let e = this.childrenFor(a),
              t = e?.indexOf(r) ?? -1;
            t !== -1 && e?.splice(t, 1);
          }
          (i.splice(n, 0, r), this.parents.set(e, t));
        }
        onNodePropChanged(e, t, n) {
          let r = this.nodes.get(e);
          if (!r || `text` in r) return;
          let i = this.propValues.get(r) ?? r.props;
          if ((this.propValues.set(r, i), t === C && Array.isArray(n))) {
            r.props = Object.fromEntries(
              Object.entries(i).filter(([e]) => n.includes(e)),
            );
            return;
          }
          if (
            r.type === Ot.DIL_RENDERED_PROP_ELEMENT_TYPE &&
            t === Ot.DIL_RENDERED_PROP_NAME
          ) {
            r.elementPropName = typeof n == `string` ? n : null;
            return;
          }
          let a = He({ [t]: n }, this.registerCallback)[t];
          ((i[t] = a), (r.props[t] = a));
        }
        onNodeOpaqueChildrenChanged() {}
        onTextNodeChanged(e, t) {
          let n = this.nodes.get(e);
          n && `text` in n && (n.text = t);
        }
        childrenFor(e) {
          if (e === 0) return this.children;
          let t = this.nodes.get(e);
          return t && !(`text` in t) ? t.children : void 0;
        }
        registerCallback = (e) => {
          let t = this.callbackIds.get(e);
          if (!t) throw Error(`Unknown DIL sandbox callback`);
          return t;
        };
      }));
  }))();
}
function jt(e, t, n = !1, r = !1) {
  let i = Lt.get(e.href);
  if (i) return i.acquire(t, r);
  let a = new Kt(e, n);
  return (Lt.set(e.href, a), a.acquire(t, r));
}
function Mt(e) {
  let t = new URL(e, window.location.href);
  if (t.origin === window.location.origin)
    throw Error(`The DIL runner frame must use a different origin`);
  return t;
}
function Nt(e, t = {}) {
  let n = jt(Mt(e), `prewarm`, t.diagnostics),
    r = !1;
  return {
    ready: n.ready,
    get isReusable() {
      return !r && n.isReusable;
    },
    release() {
      r || ((r = !0), n.release());
    },
  };
}
function Pt(e) {
  return e instanceof Error ? e : Error(String(e));
}
function Ft(e) {
  return e instanceof Gt ? e.stage : null;
}
function It(e, t, n, r = `frame_timer`, i, a, o) {
  let s = null,
    c = null,
    l = null,
    u = 0,
    d = 0,
    f = !1,
    p = !1,
    m = () => {
      (s != null && window.clearTimeout(s),
        c != null && window.clearTimeout(c),
        l != null && window.clearTimeout(l),
        n?.record(r, `cancelled`, { runnerId: a }),
        document.removeEventListener(`visibilitychange`, h));
    },
    h = () => {
      if (
        (s != null && window.clearTimeout(s),
        c != null && window.clearTimeout(c),
        l != null && window.clearTimeout(l),
        (s = null),
        document.hidden)
      ) {
        n?.record(r, `paused`, { runnerId: a, hidden: !0, budgetMs: t });
        return;
      }
      ((u = n?.now() ?? 0),
        n?.record(r, d++ === 0 ? `armed` : `rearmed`, {
          runnerId: a,
          budgetMs: t,
          deadlineMs: u + t,
          hidden: !1,
        }),
        n &&
          i &&
          !f &&
          (c = window.setTimeout(() => {
            ((f = !0),
              n.record(`event_loop`, `fired`, {
                runnerId: a,
                budgetMs: t / 2,
                elapsedMs: n.now() - u,
                hidden: document.hidden,
              }),
              i());
          }, t / 2)),
        n &&
          o &&
          !p &&
          (l = window.setTimeout(() => {
            ((p = !0), !(document.hidden || n.now() >= u + t) && o());
          }, t * 0.9)),
        (s = window.setTimeout(() => {
          (n?.record(r, `fired`, {
            runnerId: a,
            budgetMs: t,
            deadlineMs: u + t,
            elapsedMs: n.now() - u,
          }),
            m(),
            e());
        }, t)));
    };
  return (document.addEventListener(`visibilitychange`, h), h(), m);
}
var Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt;
function Jt() {
  return (Jt = e(() => {
    (ne(),
      ae(),
      le(),
      At(),
      a(),
      i(),
      Se(),
      f(),
      (Lt = new Map()),
      (Rt = 0),
      (zt = 0),
      (Bt = 1e4),
      (Vt = 1e3),
      (Ht = 1e4),
      (Ut = 0.1),
      (Wt = 2 * (ce + 500) + 1e3),
      (Gt = class extends Error {
        stage;
        constructor(e, t) {
          (super(t), (this.name = `FrameLifecycleError`), (this.stage = e));
        }
      }),
      (Kt = class {
        diagnostics;
        frameId = `frame_${++zt}`;
        documentBootId;
        diagnosticGraceTimeoutId = null;
        diagnosticGraceWindowMs;
        diagnosticGraceCallbacks = [];
        frameProbeId = 0;
        frameProbes = new Map();
        disposed = !1;
        retired = !1;
        hasRenderConsumer = !1;
        renderConsumerCount = 0;
        recoverPreReadyFrame = !1;
        retriedPreReadyFrame = !1;
        preReadyFrameRecovery;
        moduleError;
        recoveryListeners = new Set();
        readyResolved = !1;
        frameUrl;
        iframe;
        frameNavigationStartedAtMs = 0;
        cancelReadyTimeout = null;
        referenceCount = 0;
        rejectReady = null;
        ready;
        resolveReady = null;
        get isReady() {
          return this.readyResolved;
        }
        get isReusable() {
          return !this.disposed && !this.retired;
        }
        constructor(e, t) {
          ((this.frameUrl = e.href),
            t && (this.diagnostics = new u({ realm: `host` })),
            (this.ready = new Promise((e, t) => {
              ((this.resolveReady = e), (this.rejectReady = t));
            })),
            this.ready.catch(() => void 0),
            (this.iframe = this.createFrame()),
            this.mountFrame());
        }
        createFrame() {
          this.diagnostics?.record(`iframe_create`, `begin`);
          let e = document.createElement(`iframe`);
          ((e.hidden = !0),
            (e.referrerPolicy = `no-referrer`),
            e.sandbox.add(`allow-scripts`));
          let t = new URL(this.frameUrl);
          if (this.diagnostics) {
            let e = new URLSearchParams(t.hash.slice(1));
            (e.set(`dil-diagnostics`, `1`), (t.hash = e.toString()));
          }
          return (
            (e.src = t.href),
            (e.tabIndex = -1),
            (e.title = `DIL execution sandbox`),
            e
          );
        }
        mountFrame() {
          let e = this.iframe;
          (window.addEventListener(`message`, this.handleWindowMessage),
            e.addEventListener(`error`, this.handleFrameError),
            this.diagnostics &&
              (e.addEventListener(`load`, this.handleFrameLoad),
              document.addEventListener(
                `visibilitychange`,
                this.handleVisibility,
              ),
              window.addEventListener(`pagehide`, this.handlePageHide),
              window.addEventListener(`pageshow`, this.handlePageShow),
              document.addEventListener(`freeze`, this.handleFreeze),
              document.addEventListener(`resume`, this.handleResume)),
            (this.frameNavigationStartedAtMs = performance.now()),
            document.body.append(e),
            this.diagnostics?.record(`iframe_create`, `returned`),
            this.resetReadyTimeout());
        }
        resetReadyTimeout() {
          (this.cancelReadyTimeout?.(),
            (this.cancelReadyTimeout = It(
              () => {
                this.fail(
                  new Gt(
                    `frame_timeout`,
                    `Timed out waiting for the DIL runner frame`,
                  ),
                );
              },
              Bt,
              this.diagnostics,
              `frame_timer`,
              () => this.probe(),
              void 0,
              () => {
                this.renderConsumerCount > 0 && this.probe();
              },
            )));
        }
        getDiagnostics(e) {
          if (this.diagnostics)
            return Object.freeze({
              ...this.diagnostics.snapshot({ runnerId: e }),
              ...(this.diagnosticGraceWindowMs === void 0
                ? {}
                : {
                    postTimeoutWindowMs: this.diagnosticGraceWindowMs,
                    postTimeoutSampleRate:
                      this.diagnosticGraceWindowMs === Ht ? Ut : 0.9,
                  }),
              frameId: this.frameId,
              documentBootId: this.documentBootId,
            });
        }
        getRecoveryDiagnostics() {
          let e = this.preReadyFrameRecovery;
          if (e)
            return Object.freeze({
              frameId: this.frameId,
              reason: e.reason,
              elapsedMs: Math.max(0, performance.now() - e.startedAtMs),
              originalDocumentBootId: e.originalDocumentBootId,
              replacementDocumentBootId:
                this.documentBootId === e.originalDocumentBootId
                  ? void 0
                  : this.documentBootId,
              replacementState: e.replacementState,
            });
        }
        prepareDiagnosticGrace() {
          this.diagnostics &&
            this.diagnosticGraceWindowMs === void 0 &&
            (this.diagnosticGraceWindowMs = Math.random() < Ut ? Ht : Vt);
        }
        retireForDiagnostics(e, t) {
          if (this.disposed || !this.diagnostics) {
            t(void 0, `frame_disposed`);
            return;
          }
          (this.diagnosticGraceCallbacks.push({
            runnerId: e,
            startedAtMs: this.diagnostics.now(),
            shortened: this.diagnosticGraceTimeoutId !== null,
            callback: t,
          }),
            this.probe(e),
            this.diagnosticGraceTimeoutId === null &&
              ((this.referenceCount += 1),
              (this.diagnosticGraceTimeoutId = window.setTimeout(
                () => this.finishDiagnosticGrace(`observed`),
                this.diagnosticGraceWindowMs ?? Vt,
              ))));
        }
        finishDiagnosticGrace(e) {
          if (this.diagnosticGraceTimeoutId !== null) {
            (window.clearTimeout(this.diagnosticGraceTimeoutId),
              (this.diagnosticGraceTimeoutId = null));
            for (let {
              runnerId: t,
              startedAtMs: n,
              shortened: r,
              callback: i,
            } of this.diagnosticGraceCallbacks.splice(0)) {
              let a = this.getDiagnostics(t);
              try {
                i(
                  a &&
                    Object.freeze({
                      ...a,
                      postTimeoutElapsedMs: this.diagnostics.now() - n,
                    }),
                  e === `observed` && r ? `window_shortened` : e,
                );
              } catch {}
            }
            this.release();
          }
        }
        probe(e) {
          if (!this.diagnostics || this.disposed) return;
          if (this.frameProbes.size >= 4) {
            this.diagnostics.record(`frame_probe`, `ignored`, {
              runnerId: e,
              reason: `probe_budget_exhausted`,
            });
            return;
          }
          let t = `frame_probe_${++this.frameProbeId}`;
          (this.frameProbes.set(t, {
            startedAtMs: this.diagnostics.now(),
            runnerId: e,
            timeoutId: window.setTimeout(() => this.frameProbes.delete(t), Ht),
          }),
            this.diagnostics.record(`frame_probe`, `sent`, {
              requestId: t,
              runnerId: e,
            }));
          try {
            this.iframe.contentWindow?.postMessage(
              {
                __oaiDilFrame: !0,
                kind: `diagnosticProbe`,
                protocolVersion: 13,
                requestId: t,
                runnerId: e,
              },
              `*`,
            );
          } catch (e) {
            this.diagnostics.fault(`frame_probe`, e, { requestId: t });
          }
        }
        handleFrameLoad = (e) => {
          e.target !== this.iframe ||
            this.disposed ||
            this.diagnostics?.record(`iframe_load`, `received`);
        };
        handleVisibility = () => {
          (this.diagnostics?.record(`visibility`, `received`, {
            hidden: document.hidden,
          }),
            document.hidden &&
              this.finishDiagnosticGrace(`observation_interrupted`));
        };
        handlePageHide = (e) => {
          (this.diagnostics?.record(`pagehide`, `received`, {
            persisted: e.persisted,
          }),
            this.finishDiagnosticGrace(`observation_interrupted`));
        };
        handlePageShow = (e) => {
          this.diagnostics?.record(`pageshow`, `received`, {
            persisted: e.persisted,
          });
        };
        handleFreeze = () => {
          (this.diagnostics?.record(`freeze`, `received`),
            this.finishDiagnosticGrace(`observation_interrupted`));
        };
        handleResume = () => {
          this.diagnostics?.record(`resume`, `received`);
        };
        acquire(e, t = !1) {
          return (
            e === `render` && (this.renderConsumerCount += 1),
            e === `render` &&
              !this.hasRenderConsumer &&
              ((this.hasRenderConsumer = !0),
              (this.recoverPreReadyFrame = t),
              this.cancelReadyTimeout != null && this.resetReadyTimeout()),
            e === `render` &&
              this.moduleError &&
              queueMicrotask(() => this.handleModuleError()),
            (this.referenceCount += 1),
            this
          );
        }
        subscribeRecovery(e) {
          return (
            this.recoveryListeners.add(e),
            () => this.recoveryListeners.delete(e)
          );
        }
        createRunner(e, t) {
          let n = this.iframe.contentWindow;
          if (this.disposed || !n)
            throw Error(`DIL runner frame is unavailable`);
          (n.postMessage(e, `*`, [t]),
            this.diagnostics?.record(`runner_create`, `sent`, {
              runnerId: e.runnerId,
            }));
        }
        disposeRunner(e) {
          let t = this.iframe.contentWindow;
          if (this.disposed || !t) return;
          let n = {
            __oaiDilFrame: !0,
            kind: `disposeRunner`,
            protocolVersion: 13,
            runnerId: e,
          };
          t.postMessage(n, `*`);
        }
        retire() {
          ((this.retired = !0),
            Lt.get(this.frameUrl) === this && Lt.delete(this.frameUrl));
        }
        release(e) {
          if (
            (e === `render` && --this.renderConsumerCount,
            --this.referenceCount,
            this.retriedPreReadyFrame &&
              !this.readyResolved &&
              this.renderConsumerCount === 0)
          ) {
            this.dispose();
            return;
          }
          if (
            this.retired &&
            this.renderConsumerCount === 0 &&
            this.diagnosticGraceTimeoutId === null
          ) {
            this.dispose();
            return;
          }
          this.referenceCount === 0 && this.dispose();
        }
        handleWindowMessage = (e) => {
          if (!(this.disposed || e.source !== this.iframe.contentWindow)) {
            if (!this.readyResolved && se(e.data)) {
              ((this.moduleError = e.data), this.handleModuleError());
              return;
            }
            if (
              this.diagnostics &&
              e.data != null &&
              typeof e.data == `object`
            ) {
              let t = e.data;
              if (
                t.__oaiDilFrame === !0 &&
                t.kind === `diagnosticSnapshot` &&
                t.protocolVersion === 13 &&
                typeof t.requestId == `string` &&
                this.frameProbes.has(t.requestId) &&
                typeof t.documentBootId == `string` &&
                t.documentBootId.length <= 128 &&
                (!this.documentBootId ||
                  this.documentBootId === t.documentBootId)
              ) {
                this.documentBootId = t.documentBootId;
                let e = this.frameProbes.get(t.requestId);
                if (
                  (window.clearTimeout(e.timeoutId),
                  this.frameProbes.delete(t.requestId),
                  !this.diagnostics.mergeSnapshot(t.diagnostics, !1, {
                    documentBootId: t.documentBootId,
                  }))
                )
                  return;
                this.diagnostics.record(`frame_probe`, `resolved`, {
                  runnerId: e.runnerId,
                  requestId: t.requestId,
                  elapsedMs: this.diagnostics.now() - e.startedAtMs,
                });
                return;
              }
              if (
                t.__oaiDilFrame === !0 &&
                t.kind === `diagnostic` &&
                t.protocolVersion === 13
              ) {
                let e = d(t.record);
                if (!e || e.realm === `host` || !e.documentBootId) return;
                if (
                  this.documentBootId &&
                  this.documentBootId !== e.documentBootId
                ) {
                  this.diagnostics.record(`coverage`, `ignored`, {
                    reason: `stale_document`,
                  });
                  return;
                }
                if (
                  ((this.documentBootId = e.documentBootId),
                  this.diagnostics.ingest(e),
                  e.operation === `frame_probe` &&
                    e.phase === `received` &&
                    e.requestId)
                ) {
                  let t = this.frameProbes.get(e.requestId);
                  t &&
                    this.diagnostics.record(`frame_probe`, `acknowledged`, {
                      requestId: e.requestId,
                      runnerId: t.runnerId,
                      elapsedMs: this.diagnostics.now() - t.startedAtMs,
                    });
                }
                return;
              }
            }
            if (!this.readyResolved && oe(e.data)) {
              if (e.data.protocolVersion !== 13) {
                this.fail(
                  new Gt(
                    `protocol_mismatch`,
                    `DIL runner protocol version mismatch: host 13, frame ${e.data.protocolVersion}`,
                  ),
                );
                return;
              }
              (this.cancelReadyTimeout?.(),
                (this.cancelReadyTimeout = null),
                this.iframe.removeEventListener(`error`, this.handleFrameError),
                this.diagnostics || this.removeListeners(),
                this.diagnostics?.record(`frame_ready`, `received`),
                (this.readyResolved = !0),
                this.preReadyFrameRecovery &&
                  (this.preReadyFrameRecovery.replacementState = `ready`),
                this.resolveReady?.(),
                (this.resolveReady = null),
                (this.rejectReady = null));
            }
          }
        };
        handleFrameError = (e) => {
          e.target !== this.iframe ||
            this.disposed ||
            this.fail(
              new Gt(`frame_load_error`, `Failed to load the DIL runner frame`),
            );
        };
        handleModuleError() {
          this.moduleError &&
            !this.readyResolved &&
            this.recoverPreReadyFrame &&
            this.renderConsumerCount !== 0 &&
            this.fail(
              new Gt(
                `frame_load_error`,
                `Failed to load the DIL runner module`,
              ),
              this.moduleError.policyDenied !== !0,
            );
        }
        fail(e, t = !0) {
          if (this.disposed) return;
          this.diagnostics?.fault(`frame_ready`, e);
          let n = e instanceof Gt ? this.recordFrameResource() : void 0;
          if (
            e instanceof Gt &&
            (e.stage === `frame_load_error` || e.stage === `frame_timeout`) &&
            !this.readyResolved &&
            this.recoverPreReadyFrame &&
            !this.retriedPreReadyFrame &&
            this.renderConsumerCount > 0 &&
            t &&
            n !== 403
          ) {
            ((this.retriedPreReadyFrame = !0),
              this.diagnostics &&
                (this.preReadyFrameRecovery = {
                  startedAtMs: performance.now(),
                  reason: e.stage,
                  originalDocumentBootId: this.documentBootId,
                  replacementState: `pending`,
                }),
              this.diagnostics?.record(`recovery`, `decision`, {
                reason: `pre_ready_frame`,
              }),
              this.retireFrame());
            for (let t of [...this.recoveryListeners])
              try {
                t(e);
              } catch {}
            if (this.disposed) return;
            ((this.documentBootId = void 0),
              (this.moduleError = void 0),
              this.diagnostics?.resetDocumentProgress());
            try {
              ((this.iframe = this.createFrame()), this.mountFrame());
            } catch (e) {
              this.fail(Pt(e));
            }
            return;
          }
          (this.preReadyFrameRecovery &&
            (this.preReadyFrameRecovery.replacementState = `failed`),
            this.rejectReady?.(e),
            (this.resolveReady = null),
            (this.rejectReady = null),
            this.dispose());
        }
        recordFrameResource() {
          if (this.diagnostics || this.recoverPreReadyFrame)
            try {
              let e = new URL(this.iframe.src);
              e.hash = ``;
              let t = [...new Set([this.iframe.src, e.href])]
                  .flatMap((e) => performance.getEntriesByName(e, `resource`))
                  .filter(
                    (e) =>
                      e.startTime >= this.frameNavigationStartedAtMs &&
                      e.startTime <= performance.now(),
                  ),
                n = t.length === 1 ? t[0] : void 0,
                r =
                  n && n.responseStatus >= 100 && n.responseStatus <= 599
                    ? n.responseStatus
                    : void 0;
              return (
                this.diagnostics?.record(`iframe_resource`, `received`, {
                  resourceStartMs: n?.startTime,
                  resourceEndMs: n?.responseEnd,
                  ...(n && n.responseStatus >= 100 && n.responseStatus <= 599
                    ? { httpStatus: n.responseStatus }
                    : {
                        reason: n
                          ? `status_unavailable`
                          : t.length > 1
                            ? `timing_ambiguous`
                            : `timing_missing`,
                      }),
                }),
                r
              );
            } catch {
              this.diagnostics?.record(`iframe_resource`, `ignored`, {
                reason: `timing_unavailable`,
              });
            }
        }
        dispose() {
          if (!this.disposed) {
            ((this.disposed = !0),
              this.preReadyFrameRecovery?.replacementState === `pending` &&
                (this.preReadyFrameRecovery.replacementState = `disposed`),
              this.recoveryListeners.clear(),
              this.diagnosticGraceTimeoutId !== null &&
                (window.clearTimeout(this.diagnosticGraceTimeoutId),
                (this.diagnosticGraceTimeoutId = null)));
            for (let { callback: e } of this.diagnosticGraceCallbacks.splice(0))
              try {
                e(void 0, `frame_disposed`);
              } catch {}
            (this.diagnostics?.record(`frame_dispose`, `begin`),
              this.retireFrame(),
              Lt.get(this.frameUrl) === this && Lt.delete(this.frameUrl),
              this.rejectReady?.(
                Error(`DIL runner frame was disposed before it was ready`),
              ),
              (this.resolveReady = null),
              (this.rejectReady = null));
          }
        }
        retireFrame() {
          for (let e of this.frameProbes.values())
            window.clearTimeout(e.timeoutId);
          (this.frameProbes.clear(),
            this.removeListeners(),
            this.iframe.remove());
        }
        removeListeners() {
          (window.removeEventListener(`message`, this.handleWindowMessage),
            this.iframe.removeEventListener(`error`, this.handleFrameError),
            this.iframe.removeEventListener(`load`, this.handleFrameLoad),
            document.removeEventListener(
              `visibilitychange`,
              this.handleVisibility,
            ),
            window.removeEventListener(`pagehide`, this.handlePageHide),
            window.removeEventListener(`pageshow`, this.handlePageShow),
            document.removeEventListener(`freeze`, this.handleFreeze),
            document.removeEventListener(`resume`, this.handleResume),
            this.cancelReadyTimeout?.(),
            (this.cancelReadyTimeout = null));
        }
      }),
      (qt = class {
        extensions;
        compiledDil;
        data;
        disposed = !1;
        dilComponents;
        encodedGlobals;
        encodedPersistState;
        frame;
        unsubscribeFrameRecovery;
        invokeGlobal;
        lifecycleListeners = new Set();
        listeners = new Set();
        interactionCapabilities = new Map();
        messenger = null;
        messengerTransports = new Map();
        ready;
        renderTree = new kt();
        runnerId;
        serializedStateSnapshot;
        stateSnapshot;
        widgetStateSnapshots = {};
        snapshot = { error: null, tree: null, version: 0 };
        lifecycleSnapshot = {
          failureStage: null,
          firstSnapshotSucceeded: !1,
          frameReady: !1,
          frameRecovering: !1,
          workerReady: !1,
        };
        sawFirstSnapshot = !1;
        unsubscribeLifecycle = null;
        cancelWorkerReadyTimeout = null;
        onDiagnostics;
        recoverSafeStartupPeers;
        failureId;
        failureSequence = 0;
        retainedDiagnostics;
        retainedRecoveryDiagnostics;
        recoveryFailureId;
        observesFrameRecovery = !1;
        releaseDiagnosticRunner;
        observingTimeout = !1;
        unsubscribeMessengerEvent = null;
        unsubscribeSnapshot = null;
        constructor(e, t) {
          this.extensions = p(t, (e, t) => {
            let n = e === void 0 ? void 0 : this.interactionCapabilities.get(e);
            if (n)
              try {
                o(n.capability, t, n.source);
              } finally {
                e && s(n.capability) && this.releaseInteractionCapability(e);
              }
          });
          let n = Mt(t.frameUrl);
          ((this.runnerId = `runner_${Rt++}`),
            (this.onDiagnostics = t.onDiagnostics),
            (this.recoverSafeStartupPeers = t.recoverSafeStartupPeers === !0));
          let r =
            Lt.get(n.href)?.diagnostics !== void 0 ||
            (!Lt.has(n.href) && t.diagnostics === !0)
              ? new u({ realm: `host`, context: { runnerId: this.runnerId } })
              : void 0;
          (r?.record(`host_setup`, `begin`),
            r?.record(`encode_globals`, `begin`));
          let i = t.persistState,
            a;
          try {
            a = re({
              globals: t.globals ?? {},
              ...(i === void 0
                ? {}
                : {
                    persistState: (e, t) => {
                      if (t !== void 0 && (typeof t != `string` || !t)) return;
                      let n = fe(e, t);
                      if (n) {
                        t === void 0
                          ? ((this.serializedStateSnapshot = n.serialized),
                            (this.stateSnapshot = n.state))
                          : (this.widgetStateSnapshots = {
                              ...this.widgetStateSnapshots,
                              [t]: n.state,
                            });
                        try {
                          i.setItem(t === void 0 ? _e : ye(t), n.serialized);
                        } catch {}
                      }
                    },
                  }),
            });
          } catch (e) {
            if ((r?.fault(`encode_globals`, e), r))
              try {
                t.onDiagnostics?.(
                  Object.freeze({
                    ...r.snapshot(),
                    runnerId: this.runnerId,
                    failureId: `${this.runnerId}_setup_failure`,
                  }),
                );
              } catch {}
            throw e;
          }
          if (
            (r?.record(`encode_globals`, `returned`),
            (this.compiledDil = e),
            (this.data = t.data),
            (this.dilComponents = t.dilComponents ?? {}),
            i)
          ) {
            (r?.record(`read_persistence`, `begin`),
              (this.widgetStateSnapshots = de(i)));
            try {
              let e = i.getItem(_e),
                t = e === null ? void 0 : fe(JSON.parse(e));
              ((this.serializedStateSnapshot = t?.serialized),
                (this.stateSnapshot = t?.state));
            } catch (e) {
              r?.fault(`read_persistence`, e);
            }
            r?.record(`read_persistence`, `returned`);
          }
          ((this.encodedGlobals = a.globals.globals),
            (this.encodedPersistState = a.globals.persistState),
            (this.invokeGlobal = a.invoke),
            t.onLifecycleEvent &&
              this.lifecycleListeners.add(t.onLifecycleEvent),
            r?.record(`acquire_frame`, `begin`),
            (this.frame = jt(
              n,
              `render`,
              t.diagnostics,
              t.recoverPreReadyFrame,
            )),
            (this.observesFrameRecovery =
              this.frame.getRecoveryDiagnostics()?.replacementState ===
              `pending`),
            (this.unsubscribeFrameRecovery = this.frame.subscribeRecovery(
              (e) => {
                ((this.observesFrameRecovery = !0),
                  this.setError(e, e.stage, !0));
              },
            )),
            (this.releaseDiagnosticRunner =
              this.frame.diagnostics?.retainRunner(this.runnerId)));
          for (let e of r?.snapshot().records ?? [])
            this.frame.diagnostics?.ingest(e);
          (this.recordDiagnostic(`acquire_frame`, `returned`),
            this.recordDiagnostic(`host_setup`, `returned`),
            (this.ready = this.initialize()),
            this.ready.catch(this.setError));
        }
        dispose = () => {
          if (!this.disposed) {
            ((this.disposed = !0),
              this.recordDiagnostic(`runner_dispose`, `begin`),
              this.extensions.reset(),
              this.unsubscribeMessengerEvent?.(),
              this.unsubscribeSnapshot?.(),
              this.unsubscribeLifecycle?.(),
              (this.unsubscribeMessengerEvent = null),
              (this.unsubscribeSnapshot = null),
              (this.unsubscribeLifecycle = null),
              this.cancelWorkerReadyTimeout?.(),
              (this.cancelWorkerReadyTimeout = null),
              (this.messenger &&=
                (this.frame.disposeRunner(this.runnerId),
                this.messenger.dispose(),
                null)),
              this.unsubscribeFrameRecovery(),
              this.frame.release(`render`),
              this.listeners.clear(),
              this.lifecycleListeners.clear(),
              this.messengerTransports.clear(),
              this.renderTree.reset());
            for (let e of this.interactionCapabilities.keys())
              this.releaseInteractionCapability(e);
            (this.recordDiagnostic(`runner_dispose`, `returned`),
              (this.retainedRecoveryDiagnostics =
                this.readRecoveryDiagnostics()),
              (this.retainedDiagnostics = this.getDiagnostics()),
              this.observingTimeout || this.releaseDiagnosticRunner?.());
          }
        };
        getSnapshot = () => this.snapshot;
        get diagnosticsEnabled() {
          return this.frame.diagnostics !== void 0;
        }
        getDiagnostics = () => {
          if (this.disposed && this.retainedDiagnostics)
            return this.retainedDiagnostics;
          let e = this.frame.getDiagnostics(this.runnerId);
          if (e)
            return Object.freeze({
              ...e,
              runnerId: this.runnerId,
              failureId: this.failureId,
              preReadyFrameRecovery: this.getRecoveryDiagnostics(),
            });
        };
        readRecoveryDiagnostics() {
          if (!this.observesFrameRecovery) return;
          let e = this.frame.getRecoveryDiagnostics();
          if (e)
            return Object.freeze({
              ...e,
              runnerId: this.runnerId,
              failureId: this.recoveryFailureId,
              ...(this.disposed ? { runnerDisposed: !0 } : {}),
            });
        }
        getRecoveryDiagnostics = () =>
          this.disposed
            ? this.retainedRecoveryDiagnostics
            : this.readRecoveryDiagnostics();
        recordDiagnostic = (e, t, n) => {
          this.frame.diagnostics?.record(e, t, {
            ...n,
            runnerId: this.runnerId,
          });
        };
        publishDiagnostics = () => {
          let e = this.getDiagnostics();
          if (e)
            try {
              this.onDiagnostics?.(e, this.getRecoveryDiagnostics);
            } catch {}
        };
        getLifecycleSnapshot = () => this.lifecycleSnapshot;
        subscribeLifecycle = (e) => (
          this.lifecycleListeners.add(e),
          () => {
            this.lifecycleListeners.delete(e);
          }
        );
        registerDilMessengerTransport = (e, t) => (
          this.messengerTransports.set(e, t),
          this.runWhenReady((t) =>
            t.commands.registerMessengerTransport({ channelId: e }),
          ),
          () => {
            this.messengerTransports.get(e) === t &&
              (this.messengerTransports.delete(e),
              this.runWhenReady((t) =>
                t.commands.unregisterMessengerTransport({ channelId: e }),
              ));
          }
        );
        setCompiledDil = (e, t) => {
          ((this.compiledDil = e),
            t && (this.data = t),
            this.messenger &&
              this.runCommand(
                this.messenger.commands.setCompiledDil({
                  compiledDil: e,
                  data: t,
                }),
              ));
        };
        update = this.setCompiledDil;
        setData = (e) => {
          ((this.data = e),
            this.messenger &&
              this.runCommand(this.messenger.commands.setData({ data: e })));
        };
        setStateSnapshot = (e, t) => {
          if (!this.encodedPersistState) return;
          let n = e === void 0 ? null : fe(e, t);
          if (e !== void 0 && !n) return;
          let r =
            t === void 0
              ? this.serializedStateSnapshot
              : JSON.stringify(this.widgetStateSnapshots[t]);
          n?.serialized !== r &&
            (t === void 0
              ? ((this.serializedStateSnapshot = n?.serialized),
                (this.stateSnapshot = n?.state))
              : n
                ? (this.widgetStateSnapshots = {
                    ...this.widgetStateSnapshots,
                    [t]: n.state,
                  })
                : delete this.widgetStateSnapshots[t],
            this.messenger &&
              this.runCommand(
                this.messenger.commands.setStateSnapshot({
                  snapshot: n?.state,
                  widgetId: t,
                }),
              ));
        };
        subscribe = (e) => (
          this.listeners.add(e),
          () => {
            this.listeners.delete(e);
          }
        );
        trigger = (e, ...t) => this.triggerCallback(e, t, !1);
        triggerWithInteraction = (e, t, n, ...r) => {
          let i = globalThis.crypto.randomUUID();
          return (
            this.interactionCapabilities.set(i, t),
            this.triggerCallback(e, r, n, i).finally(() =>
              this.releaseInteractionCapability(i),
            )
          );
        };
        triggerWithError = (e, ...t) => this.triggerCallback(e, t, !0);
        async initialize() {
          let e = this.frame.isReady;
          if (
            (await this.frame.ready,
            this.emitLifecycle({ kind: `frame_ready`, wasReady: e }),
            this.disposed)
          )
            throw Error(`DIL frame runner was disposed before it was ready`);
          let t = new MessageChannel(),
            n = new te({
              diagnostics: this.frame.diagnostics,
              diagnosticContext: { runnerId: this.runnerId },
              handlers: {
                ...this.extensions.handlers((e, t) => n.emit(e, t)),
                invokeGlobal: async ({
                  args: e,
                  id: t,
                  interactionCapability: n,
                }) => {
                  try {
                    let r =
                        n == null
                          ? void 0
                          : this.interactionCapabilities.get(n),
                      i =
                        r == null
                          ? this.invokeGlobal(t, e)
                          : o(
                              r.capability,
                              () => this.invokeGlobal(t, e),
                              r.source,
                            );
                    return (
                      n != null &&
                        r != null &&
                        s(r.capability) &&
                        this.releaseInteractionCapability(n),
                      await i
                    );
                  } catch (e) {
                    throw (this.recordFailure(`host_error`), e);
                  }
                },
                invokeMessengerCommand: async ({
                  channelId: e,
                  data: t,
                  type: n,
                }) => {
                  let r = this.messengerTransports.get(e);
                  if (!r)
                    throw (
                      this.recordFailure(`messenger_error`),
                      Error(`Unknown DIL messenger transport "${e}"`)
                    );
                  try {
                    return await r.command(n, t);
                  } catch (e) {
                    throw (this.recordFailure(`messenger_error`), e);
                  }
                },
              },
              port: t.port1,
            });
          ((this.messenger = n),
            (this.unsubscribeSnapshot = n.on(`snapshot`, this.receiveSnapshot)),
            (this.unsubscribeLifecycle = n.on(
              `lifecycle`,
              this.receiveLifecycle,
            )),
            (this.unsubscribeMessengerEvent = n.on(
              `messengerEvent`,
              this.receiveMessengerEvent,
            )));
          let r = {
            __oaiDilFrame: !0,
            compiledDil: this.compiledDil,
            data: this.data,
            dilComponents: this.dilComponents,
            ...(this.encodedPersistState
              ? {
                  statePersistence: {
                    persistState: this.encodedPersistState,
                    widgetSnapshots: this.widgetStateSnapshots,
                    ...(this.stateSnapshot === void 0
                      ? {}
                      : { snapshot: this.stateSnapshot }),
                  },
                }
              : {}),
            globals: this.encodedGlobals,
            ...this.extensions.initialization,
            kind: `createRunner`,
            protocolVersion: 13,
            runnerId: this.runnerId,
            ...(this.recoverSafeStartupPeers
              ? { recoverSafeStartupPeers: !0 }
              : {}),
          };
          try {
            return (
              (this.cancelWorkerReadyTimeout = It(
                () => {
                  if (
                    ((this.cancelWorkerReadyTimeout = null),
                    this.frame.retire(),
                    this.frame.prepareDiagnosticGrace(),
                    this.prepareFailure(),
                    this.frame.diagnostics)
                  ) {
                    let e = this.frame.getDiagnostics(this.runnerId);
                    ((this.observingTimeout = !0),
                      this.frame.retireForDiagnostics(this.runnerId, (t, n) => {
                        try {
                          (t ?? e) &&
                            this.onDiagnostics?.(
                              Object.freeze({
                                ...(t ?? e),
                                runnerId: this.runnerId,
                                failureId: this.failureId,
                                postTimeout: !0,
                                postTimeoutCoverage: n,
                              }),
                              this.getRecoveryDiagnostics,
                            );
                        } catch {
                        } finally {
                          ((this.observingTimeout = !1),
                            this.disposed && this.releaseDiagnosticRunner?.());
                        }
                      }));
                  }
                  (this.extensions.reset(),
                    this.frame.disposeRunner(this.runnerId),
                    n.dispose(`Timed out waiting for the DIL runner worker`),
                    (this.messenger = null),
                    this.setError(
                      Error(`Timed out waiting for the DIL runner worker`),
                      `worker_timeout`,
                    ));
                },
                Wt,
                this.frame.diagnostics,
                `worker_timer`,
                () => this.frame.probe(this.runnerId),
                this.runnerId,
              )),
              this.frame.createRunner(r, t.port2),
              n
            );
          } catch (e) {
            throw (
              this.recordDiagnostic(`runner_create`, `threw`, { error: e }),
              this.frame.retire(),
              this.cancelWorkerReadyTimeout?.(),
              (this.cancelWorkerReadyTimeout = null),
              this.unsubscribeMessengerEvent?.(),
              this.unsubscribeSnapshot?.(),
              this.unsubscribeLifecycle?.(),
              (this.unsubscribeMessengerEvent = null),
              (this.unsubscribeSnapshot = null),
              (this.unsubscribeLifecycle = null),
              n.dispose(),
              (this.messenger = null),
              new Gt(`worker_start_error`, Pt(e).message)
            );
          }
        }
        triggerCallback(e, t, n, r) {
          return this.disposed
            ? Promise.reject(Error(`DIL frame runner is disposed`))
            : this.ready
                .then((i) =>
                  i.commands.trigger({
                    args: t,
                    id: e,
                    ...(r == null ? {} : { interactionCapability: r }),
                    propagateErrors: n,
                  }),
                )
                .catch((e) => {
                  if (n)
                    throw (
                      this.messenger && this.recordFailure(`callback_error`),
                      e
                    );
                  this.messenger && this.setError(e, `callback_error`);
                });
        }
        releaseInteractionCapability(e) {
          let t = this.interactionCapabilities.get(e);
          t &&
            (this.interactionCapabilities.delete(e),
            s(t.capability) && l(t.capability));
        }
        receiveLifecycle = (e) => {
          if (
            (e.kind === `worker_ready` &&
              this.recordDiagnostic(`worker_ready`, `received`),
            e.kind === `failure`)
          ) {
            ((e.stage === `worker_timeout` ||
              e.stage === `worker_start_error`) &&
              this.extensions.reset(),
              this.cancelWorkerReadyTimeout?.(),
              (this.cancelWorkerReadyTimeout = null),
              this.recordFailure(e.stage));
            return;
          }
          (e.kind === `worker_ready` &&
            (this.extensions.reset(),
            this.cancelWorkerReadyTimeout?.(),
            (this.cancelWorkerReadyTimeout = null)),
            e.kind === `worker_ready` &&
              this.lifecycleSnapshot.workerReady &&
              this.renderTree.reset(),
            this.emitLifecycle(e));
        };
        receiveSnapshot = (e) => {
          (e.diagnostics &&
            this.frame.diagnostics?.mergeSnapshot(e.diagnostics),
            this.recordDiagnostic(`snapshot_receive`, `received`, {
              snapshotVersion: e.version,
              hasError: e.error !== null,
            }),
            !e.error && this.snapshot.error && (this.failureId = void 0),
            this.cancelWorkerReadyTimeout?.(),
            (this.cancelWorkerReadyTimeout = null),
            this.lifecycleSnapshot.workerReady ||
              this.emitLifecycle({ kind: `worker_ready` }),
            this.sawFirstSnapshot
              ? e.error && this.recordFailure(`runtime_error`)
              : ((this.sawFirstSnapshot = !0),
                e.error
                  ? this.recordFailure(`runtime_error`)
                  : this.emitLifecycle({ kind: `first_snapshot_success` })),
            this.recordDiagnostic(`apply_tree`, `begin`, {
              snapshotVersion: e.version,
            }));
          let t = e.error ? y(e.error) : null,
            n;
          try {
            n = e.operations
              ? this.renderTree.apply(e.operations)
              : Object.hasOwn(e, `tree`)
                ? (e.tree ?? null)
                : this.snapshot.tree;
          } catch (t) {
            throw (
              this.recordDiagnostic(`apply_tree`, `threw`, {
                error: t,
                snapshotVersion: e.version,
              }),
              this.prepareFailure(),
              t
            );
          }
          ((this.snapshot = { error: t, tree: n, version: e.version }),
            this.recordDiagnostic(`apply_tree`, `returned`, {
              snapshotVersion: e.version,
              treePresent: this.snapshot.tree !== null,
            }),
            this.publishDiagnostics(),
            this.emit());
        };
        receiveMessengerEvent = ({ channelId: e, data: t, type: n }) => {
          try {
            this.messengerTransports.get(e)?.event(n, t);
          } catch (e) {
            this.setError(e, `messenger_error`);
          }
        };
        runWhenReady(e) {
          this.disposed || this.runCommand(this.ready.then(e));
        }
        runCommand(e, t = `runtime_error`) {
          e.catch((e) => {
            this.messenger && this.setError(e, t);
          });
        }
        setError = (e, t = Ft(e) ?? `host_error`, n = !1) => {
          this.disposed ||
            (this.recordDiagnostic(`host_error`, `threw`, {
              error: e,
              reason: t,
            }),
            this.recordFailure(t, n),
            (this.snapshot = {
              error: Pt(e),
              tree: null,
              version: this.snapshot.version + +!n,
            }),
            this.emit());
        };
        recordFailure(e, t = !1) {
          (this.prepareFailure(t),
            this.emitLifecycle({
              kind: `failure`,
              stage: e,
              ...(t ? { recovering: !0 } : {}),
            }));
        }
        prepareFailure(e = !1) {
          ((this.failureId ??= `${this.frame.frameId}_${this.runnerId}_failure_${++this.failureSequence}`),
            e && (this.recoveryFailureId = this.failureId),
            this.publishDiagnostics());
        }
        emitLifecycle(e) {
          if (this.disposed) return;
          switch (e.kind) {
            case `frame_ready`:
              if (this.lifecycleSnapshot.frameReady) return;
              this.lifecycleSnapshot = {
                ...this.lifecycleSnapshot,
                frameReady: !0,
                frameRecovering: !1,
              };
              break;
            case `worker_ready`:
              if (this.lifecycleSnapshot.workerReady) return;
              this.lifecycleSnapshot = {
                ...this.lifecycleSnapshot,
                workerReady: !0,
              };
              break;
            case `first_snapshot_success`:
              if (this.lifecycleSnapshot.firstSnapshotSucceeded) return;
              this.lifecycleSnapshot = {
                ...this.lifecycleSnapshot,
                firstSnapshotSucceeded: !0,
              };
              break;
            case `failure`:
              if (
                this.lifecycleSnapshot.failureStage === e.stage &&
                this.lifecycleSnapshot.frameRecovering === (e.recovering === !0)
              )
                return;
              this.lifecycleSnapshot = {
                ...this.lifecycleSnapshot,
                failureStage: e.stage,
                frameRecovering: e.recovering === !0,
              };
          }
          let t = !1;
          for (let n of this.lifecycleListeners)
            try {
              n(e);
            } catch {
              (this.lifecycleListeners.delete(n), (t = !0));
            }
          t && e.kind !== `failure` && this.recordFailure(`host_error`);
        }
        emit() {
          this.recordDiagnostic(`notify`, `begin`, {
            snapshotVersion: this.snapshot.version,
          });
          for (let e of this.listeners) e();
          this.recordDiagnostic(`notify`, `returned`, {
            snapshotVersion: this.snapshot.version,
          });
        }
      }));
  }))();
}
function Yt() {
  return (Yt = e(() => {
    (Ct(), h(), Se(), Jt(), i(), f());
  }))();
}
var Xt;
function Zt() {
  return (Zt = e(() => {
    (m(),
      Yt(),
      (Xt = `https://cdn.platform.openai.com/deployments/dil/v13/runner.html`));
  }))();
}
export {
  le as _,
  Nt as a,
  Ve as c,
  _e as d,
  ve as f,
  ye as g,
  fe as h,
  qt as i,
  Le as l,
  de as m,
  Xt as n,
  Jt as o,
  be as p,
  Yt as r,
  Xe as s,
  Zt as t,
  Pe as u,
};
//# sourceMappingURL=runtime-d6103eb57f8b.js.map
