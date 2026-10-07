import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Hdn as n,
  Ndn as r,
  Rdn as i,
  udn as a,
  vdn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let t = c(e, new WeakMap());
  try {
    return structuredClone(t);
  } catch {}
  return t;
}
function c(e, t) {
  if (
    e === null ||
    typeof e == `string` ||
    typeof e == `number` ||
    typeof e == `boolean` ||
    typeof e == `bigint`
  )
    return e;
  if (typeof e == `symbol` || typeof e == `function` || e === void 0)
    return String(e);
  if (t.has(e)) return t.get(e);
  try {
    return structuredClone(e);
  } catch {}
  let n = Object.prototype.toString.call(e);
  if (n === `[object Date]`) return new Date(e.getTime());
  if (n === `[object RegExp]`) return u(e);
  if (n === `[object ArrayBuffer]`) return e.slice(0);
  if (n === `[object DataView]`) {
    let n = e,
      r = c(n.buffer, t);
    try {
      return new DataView(r, n.byteOffset, n.byteLength);
    } catch {
      return String(e);
    }
  }
  if (ArrayBuffer.isView(e) && !(e instanceof DataView))
    try {
      let t = e.constructor;
      if (typeof e.slice == `function`) return e.slice();
      let n = new t(e.length);
      return (n.set(e), n);
    } catch {
      return String(e);
    }
  if (n === `[object Map]`) {
    let n = new Map();
    t.set(e, n);
    for (let [r, i] of e) n.set(l(r, t), l(i, t));
    return n;
  }
  if (n === `[object Set]`) {
    let n = new Set();
    t.set(e, n);
    for (let r of e) n.add(l(r, t));
    return n;
  }
  if (typeof Blob < `u` && e instanceof Blob)
    try {
      return typeof File < `u` && e instanceof File
        ? new File([e], e.name, { type: e.type, lastModified: e.lastModified })
        : new Blob([e], { type: e.type });
    } catch {
      return String(e);
    }
  if (typeof URL < `u` && e instanceof URL)
    try {
      return new URL(e.toString());
    } catch {
      return String(e);
    }
  if (typeof URLSearchParams < `u` && e instanceof URLSearchParams)
    try {
      return new URLSearchParams(e.toString());
    } catch {
      return String(e);
    }
  if (e instanceof Error) {
    let n = e,
      r;
    try {
      let e = n.constructor;
      r = typeof e == `function` ? new e(n.message) : Error(n.message);
    } catch {
      r = Error(n.message);
    }
    if (
      ((r.name = n.name),
      typeof n.stack == `string` && (r.stack = n.stack),
      `cause` in n)
    )
      try {
        r.cause = l(n.cause, t);
      } catch {
        r.cause = String(n.cause);
      }
    for (let e of Object.keys(n))
      try {
        r[e] = l(n[e], t);
      } catch {
        r[e] = String(n[e]);
      }
    return r;
  }
  if (
    (typeof SharedArrayBuffer < `u` && e instanceof SharedArrayBuffer) ||
    (typeof WeakMap < `u` && e instanceof WeakMap) ||
    (typeof WeakSet < `u` && e instanceof WeakSet)
  )
    return String(e);
  if (Array.isArray(e)) {
    let n = Array(e.length);
    t.set(e, n);
    for (let r = 0; r < e.length; r++) r in e && (n[r] = l(e[r], t));
    return n;
  }
  let r = {};
  t.set(e, r);
  for (let n of Object.keys(e)) {
    let i;
    try {
      i = e[n];
    } catch (e) {
      i = String(e);
    }
    r[n] = l(i, t);
  }
  return r;
}
function l(e, t) {
  try {
    return structuredClone(e);
  } catch {}
  return c(e, t);
}
function u(e) {
  let t = new RegExp(e.source, e.flags);
  return ((t.lastIndex = e.lastIndex), t);
}
function d(e, t) {
  (e.addEventListener(`message`, (e) => {
    let n = e.data;
    if (Array.isArray(n) && n[0] === p) {
      e.stopImmediatePropagation();
      let [r] = e.ports;
      if (!r) throw Error(`RPCCallMessage must contains a port.`);
      t
        ? (async function () {
            let e = new AbortController();
            try {
              ((r.onmessage = ({ data: t }) =>
                Array.isArray(t) && t[0] === f && e.abort()),
                r.postMessage([
                  h,
                  await t.call({ signal: e.signal }, ...n.slice(1)),
                ]));
            } catch (i) {
              if (i instanceof Error && i.name === `DataCloneError`)
                try {
                  r.postMessage([
                    h,
                    await t.call({ signal: e.signal }, ...s(n.slice(1))),
                  ]);
                  return;
                } catch {}
              r.postMessage([m, i]);
            } finally {
              r.close();
            }
          })()
        : (r.postMessage([
            m,
            Error(
              `No function was registered on this RPC. This is probably calling a client which do not implement the function.`,
            ),
          ]),
          r.close());
    }
  }),
    e.start());
  let n =
      (t) =>
      (...n) =>
        new Promise((r, i) => {
          let { port1: a, port2: o } = new MessageChannel();
          ((a.onmessage = (e) => {
            let t = e.data;
            (t[0] === h ? r(t[1]) : i(t[1]), a.close());
          }),
            t?.signal?.addEventListener(`abort`, () => {
              (a.postMessage([f]), a.close(), i(Error(`Aborted.`)));
            }),
            e.postMessage([p, ...n], [o, ...(t.transfer || [])]));
        }),
    r = n({});
  return ((r.withOptions = n), r);
}
var f, p, m, h;
function g() {
  return (g = e(() => {
    ((f = `ABORT`), (p = `CALL`), (m = `REJECT`), (h = `RESOLVE`));
  }))();
}
function _(e, t) {
  (e.addEventListener(`message`, (e) => {
    let n = e.data;
    if (Array.isArray(n) && n[0] === v) {
      if ((e.stopImmediatePropagation(), !t))
        throw Error(
          `No function was registered on this RPC. This is probably calling a client which do not implement the function.`,
        );
      let [r, i, ...a] = n,
        o = t(...a);
      (d(i.next, o.next.bind(o)),
        d(i.return, (e) => o.return?.(e) || { done: !0 }),
        d(i.throw, (e) => o.throw?.(e) || Promise.reject(e)),
        d(i.asyncDispose, async () => {
          let e = Symbol.asyncDispose || Symbol.for(`Symbol.asyncDispose`),
            t = Symbol.dispose || Symbol.for(`Symbol.dispose`);
          e in o ? await o[e]?.() : t in o && o[t]?.();
        }));
    }
  }),
    e.start());
  let n = (t) => {
      let n;
      return (...r) => {
        let { port1: i, port2: a } = new MessageChannel(),
          { port1: o, port2: s } = new MessageChannel(),
          { port1: c, port2: l } = new MessageChannel(),
          { port1: u, port2: f } = new MessageChannel(),
          p = { signal: t.signal },
          m = () => {
            (i.close(),
              a.close(),
              o.close(),
              s.close(),
              c.close(),
              l.close(),
              u.close(),
              f.close());
          },
          h = d(i).withOptions(p),
          g = d(o).withOptions(p),
          _ = d(c).withOptions(p),
          y = d(u).withOptions(p),
          b = !1,
          x = async (e) => {
            if ((n?.(), b)) return { done: !0 };
            let t = await e();
            return (t.done && ((b = !0), m()), t);
          },
          S = async (e) => {
            (n?.(),
              await e(),
              (b = !0),
              m(),
              (n = () => {
                throw Error(`This generator has been disposed.`);
              }));
          },
          C = {
            next: (e) => x(() => g(e)),
            return: (e) => x(() => _(e)),
            throw: (e) => x(() => y(e)),
            [Symbol.asyncDispose || Symbol.for(`Symbol.asyncDispose`)]: () =>
              S(() => h()),
            [Symbol.asyncIterator]: () => C,
          };
        return (
          e.postMessage(
            [v, { asyncDispose: a, next: s, return: l, throw: f }, ...r],
            [...(t.transfer || []), a, s, l, f],
          ),
          t.signal?.addEventListener(
            `abort`,
            () => {
              ((n = () => {
                throw Error(`This generator has been aborted.`);
              }),
                m());
            },
            { once: !0 },
          ),
          C
        );
      };
    },
    r = n({});
  return ((r.withOptions = n), r);
}
var v;
function y() {
  return (y = e(() => {
    (g(), (v = `GENERATOR_GENERATE`));
  }))();
}
async function b(e) {
  let { host: t, signal: n } = e,
    { ports: r, replyPort: i } = `iframe` in e ? await C(e) : e,
    a = new Set([...Object.values(r), i]),
    o = new AbortController(),
    s = () => {
      (n?.removeEventListener(`abort`, s), o.abort());
      for (let e of a) e.close();
      a.clear();
    };
  try {
    n?.throwIfAborted();
    let c = {};
    for (let [e, n] of Object.entries(t)) {
      if (n == null) continue;
      let r = new MessageChannel();
      (a.add(r.port1), a.add(r.port2));
      let i = x(t, e, n);
      (S(i) ? _(r.port1, i) : d(r.port1, i), (c[e] = r.port2));
    }
    (i.postMessage(c, Object.values(c)), i.start());
    let l = new Set(e.generatorKeys ?? [`runUserCode`]),
      u = Object.fromEntries(
        Object.entries(r).map(([e, t]) => {
          let r = l.has(e) ? _(t) : d(t);
          if (n == null) return [e, r];
          let i = (e) => {
            let t =
                e.signal == null
                  ? o.signal
                  : AbortSignal.any([o.signal, e.signal]),
              n = r.withOptions({ ...e, signal: t });
            return (...e) => (t.throwIfAborted(), n(...e));
          };
          return [e, Object.assign(i({}), { withOptions: i })];
        }),
      );
    return (
      n?.addEventListener(`abort`, s, { once: !0 }),
      n?.throwIfAborted(),
      { api: u, dispose: s }
    );
  } catch (e) {
    throw (s(), e);
  }
}
function x(e, t, n) {
  function r(...n) {
    let r = e[t];
    if (r == null) throw Error(`Sandbox host method "${t}" is unavailable`);
    return r.apply(this, n);
  }
  return S(n)
    ? async function* (...e) {
        return yield* r.apply(this, e);
      }
    : r;
}
function S(e) {
  return e.constructor.name === `AsyncGeneratorFunction`;
}
function C({ iframe: e, origin: a, signal: s }) {
  let c = e.ownerDocument.defaultView;
  if (c == null || s?.aborted)
    return Promise.reject(
      new DOMException(`Sandbox connection cancelled.`, `AbortError`),
    );
  let l = i({
    type: r(`init`),
    ports: t(n(), o(MessagePort)),
    replyPort: o(MessagePort),
  });
  return new Promise((t, n) => {
    let r = () => {
        (c.removeEventListener(`message`, d),
          e.removeEventListener(`error`, u),
          s?.removeEventListener(`abort`, o));
      },
      i = (e) => {
        (r(), n(e));
      },
      o = () => {
        i(new DOMException(`Sandbox connection cancelled.`, `AbortError`));
      },
      u = () => {
        i(Error(`Unable to load the code execution sandbox.`));
      },
      d = (n) => {
        if (n.source !== e.contentWindow || n.origin !== a) return;
        let i = l.safeParse(n.data);
        i.success && (r(), t(i.data));
      };
    (c.addEventListener(`message`, d),
      s != null && e.addEventListener(`error`, u, { once: !0 }),
      s?.addEventListener(`abort`, o, { once: !0 }));
  });
}
function w() {
  return (w = e(() => {
    (y(), g(), a());
  }))();
}
export { w as n, b as t };
//# sourceMappingURL=connect-code-execution-sandbox-7eb559c3a23c.js.map
