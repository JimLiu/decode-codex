import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { $cn as n, cfn as r, eln as i } from "./app-shared-122c56612a72.js";
import { t as a } from "./extends-df342f7c2e8b.js";
import {
  Cr as o,
  Di as s,
  Gn as c,
  H as l,
  Ha as u,
  Hi as d,
  Ln as f,
  Lr as p,
  Oi as m,
  Sr as h,
  V as g,
  Va as _,
  Vi as v,
  W as y,
  bn as b,
  br as ee,
  ga as x,
  ta as te,
  zi as ne,
} from "./three.core-cb39b1271a0d.js";
import { i as re, n as ie, r as ae } from "./three.module-b65ff644899d.js";
import { t as S } from "./with-selector-f51d80b6561f.js";
var oe, C;
function se() {
  return (se = e(() => {
    ((oe = (e) => {
      let t,
        n = new Set(),
        r = (e, r) => {
          let i = typeof e == `function` ? e(t) : e;
          if (!Object.is(i, t)) {
            let e = t;
            ((t =
              (r ?? (typeof i != `object` || !i))
                ? i
                : Object.assign({}, t, i)),
              n.forEach((n) => n(t, e)));
          }
        },
        i = () => t,
        a = {
          setState: r,
          getState: i,
          getInitialState: () => o,
          subscribe: (e) => (n.add(e), () => n.delete(e)),
        },
        o = (t = e(r, i, a));
      return a;
    }),
      (C = (e) => (e ? oe(e) : oe)));
  }))();
}
function w(e, t = le, n) {
  let r = ce(e.subscribe, e.getState, e.getInitialState, t, n);
  return (T.useDebugValue(r), r);
}
var T, E, ce, le, ue, de;
function fe() {
  return (fe = e(() => {
    ((T = t(r(), 1)),
      (E = t(S(), 1)),
      se(),
      ({ useSyncExternalStoreWithSelector: ce } = E.default),
      (le = (e) => e),
      (ue = (e, t) => {
        let n = C(e),
          r = (e, r = t) => w(n, e, r);
        return (Object.assign(r, n), r);
      }),
      (de = (e, t) => (e ? ue(e, t) : ue)));
  }))();
}
function pe(e, t, n = (e, t) => e === t) {
  if (e === t) return !0;
  if (!e || !t) return !1;
  let r = e.length;
  if (t.length !== r) return !1;
  for (let i = 0; i < r; i++) if (!n(e[i], t[i])) return !1;
  return !0;
}
function me(e, t = null, n = !1, r = {}) {
  t === null && (t = [e]);
  for (let e of ge)
    if (pe(t, e.keys, e.equal)) {
      if (n) return;
      if (Object.prototype.hasOwnProperty.call(e, `error`)) throw e.error;
      if (Object.prototype.hasOwnProperty.call(e, `response`))
        return (
          r.lifespan &&
            r.lifespan > 0 &&
            (e.timeout && clearTimeout(e.timeout),
            (e.timeout = setTimeout(e.remove, r.lifespan))),
          e.response
        );
      if (!n) throw e.promise;
    }
  let i = {
    keys: t,
    equal: r.equal,
    remove: () => {
      let e = ge.indexOf(i);
      e !== -1 && ge.splice(e, 1);
    },
    promise: (he(e) ? e : e(...t))
      .then((e) => {
        ((i.response = e),
          r.lifespan &&
            r.lifespan > 0 &&
            (i.timeout = setTimeout(i.remove, r.lifespan)));
      })
      .catch((e) => (i.error = e)),
  };
  if ((ge.push(i), !n)) throw i.promise;
}
var he, ge, _e, ve, ye;
function be() {
  return (be = e(() => {
    ((he = (e) => typeof e == `object` && typeof e.then == `function`),
      (ge = []),
      (_e = (e, t, n) => me(e, t, !1, n)),
      (ve = (e, t, n) => void me(e, t, !0, n)),
      (ye = (e) => {
        if (e === void 0 || e.length === 0) ge.splice(0, ge.length);
        else {
          let t = ge.find((t) => pe(e, t.keys, t.equal));
          t && t.remove();
        }
      }));
  }))();
}
function xe(e, t, n) {
  if (!e) return;
  if (n(e) === !0) return e;
  let r = t ? e.return : e.child;
  for (; r; ) {
    let e = xe(r, t, n);
    if (e) return e;
    r = t ? null : r.sibling;
  }
}
function Se(e) {
  try {
    return Object.defineProperties(e, {
      _currentRenderer: {
        get() {
          return null;
        },
        set() {},
      },
      _currentRenderer2: {
        get() {
          return null;
        },
        set() {},
      },
    });
  } catch {
    return e;
  }
}
function Ce() {
  let e = Ee.useContext(De);
  if (e === null)
    throw Error(
      `its-fine: useFiber must be called within a <FiberProvider />!`,
    );
  let t = Ee.useId();
  return Ee.useMemo(() => {
    for (let n of [e, e?.alternate]) {
      if (!n) continue;
      let e = xe(n, !1, (e) => {
        let n = e.memoizedState;
        for (; n; ) {
          if (n.memoizedState === t) return !0;
          n = n.next;
        }
      });
      if (e) return e;
    }
  }, [e, t]);
}
function we() {
  let e = Ce(),
    [t] = Ee.useState(() => new Map());
  t.clear();
  let n = e;
  for (; n; ) {
    let e = n.type;
    (Ae(e) && e !== De && !t.has(e) && t.set(e, Ee.use(Se(e))), (n = n.return));
  }
  return t;
}
function Te() {
  let e = we();
  return Ee.useMemo(
    () =>
      Array.from(e.keys()).reduce(
        (t, n) => (r) =>
          Ee.createElement(
            t,
            null,
            Ee.createElement(n.Provider, { ...r, value: e.get(n) }),
          ),
        (e) => Ee.createElement(Oe, { ...e }),
      ),
    [e],
  );
}
var Ee, De, Oe, ke, Ae;
function D() {
  return (D = e(() => {
    ((Ee = t(r(), 1)),
      typeof window < `u` &&
      (window.document?.createElement ||
        window.navigator?.product === `ReactNative`)
        ? Ee.useLayoutEffect
        : Ee.useEffect,
      (De = Se(Ee.createContext(null))),
      (Oe = class extends Ee.Component {
        render() {
          return Ee.createElement(
            De.Provider,
            { value: this._reactInternals },
            this.props.children,
          );
        }
      }),
      (ke = Symbol.for(`react.context`)),
      (Ae = (e) =>
        typeof e == `object` && !!e && `$$typeof` in e && e.$$typeof === ke));
  }))();
}
function je(e) {
  let t = e.root;
  for (; t.getState().previousRoot; ) t = t.getState().previousRoot;
  return t;
}
function Me(e) {
  let t = O.useRef(e);
  return (Rt(() => void (t.current = e), [e]), t);
}
function Ne() {
  let e = Ce(),
    t = Te();
  return O.useMemo(
    () =>
      ({ children: n }) => {
        let r = xe(e, !0, (e) => e.type === O.StrictMode)
          ? O.StrictMode
          : O.Fragment;
        return (0, Pt.jsx)(r, { children: (0, Pt.jsx)(t, { children: n }) });
      },
    [e, t],
  );
}
function Pe({ set: e }) {
  return (Rt(() => (e(new Promise(() => null)), () => e(!1)), [e]), null);
}
function Fe(e) {
  let t = typeof window < `u` ? (window.devicePixelRatio ?? 2) : 1;
  return Array.isArray(e) ? Math.min(Math.max(e[0], t), e[1]) : e;
}
function Ie(e) {
  return e.__r3f?.root.getState();
}
function Le(e) {
  let t = { nodes: {}, materials: {}, meshes: {} };
  return (
    e &&
      e.traverse((e) => {
        (e.name && (t.nodes[e.name] = e),
          e.material &&
            !t.materials[e.material.name] &&
            (t.materials[e.material.name] = e.material),
          e.isMesh && !t.meshes[e.name] && (t.meshes[e.name] = e));
      }),
    t
  );
}
function Re(e) {
  e.type !== `Scene` && (e.dispose == null || e.dispose());
  for (let t in e) {
    let n = e[t];
    n?.type !== `Scene` && (n == null || n.dispose == null || n.dispose());
  }
}
function ze(e) {
  let t = {};
  for (let n in e) Bt.includes(n) || (t[n] = e[n]);
  return t;
}
function Be(e, t, n, r) {
  let i = e,
    a = i?.__r3f;
  return (
    a ||
      ((a = {
        root: t,
        type: n,
        parent: null,
        children: [],
        props: ze(r),
        object: i,
        eventCount: 0,
        handlers: {},
        isHidden: !1,
      }),
      i && (i.__r3f = a)),
    a
  );
}
function Ve(e, t) {
  if (!t.includes(`-`) || t in e) return { root: e, key: t, target: e[t] };
  let n = e,
    r = t.split(`-`);
  for (let i of r) {
    if (typeof n != `object` || !n) {
      if (n !== void 0) {
        let e = r.slice(r.indexOf(i)).join(`-`);
        return { root: n, key: e, target: void 0 };
      }
      return { root: e, key: t, target: void 0 };
    }
    ((t = i), (e = n), (n = n[t]));
  }
  return { root: e, key: t, target: n };
}
function He(e, t) {
  if (k.str(t.props.attach)) {
    if (Vt.test(t.props.attach)) {
      let n = t.props.attach.replace(Vt, ``),
        { root: r, key: i } = Ve(e.object, n);
      Array.isArray(r[i]) || (r[i] = []);
    }
    let { root: n, key: r } = Ve(e.object, t.props.attach);
    ((t.previousAttach = n[r]), (n[r] = t.object));
  } else
    k.fun(t.props.attach) &&
      (t.previousAttach = t.props.attach(e.object, t.object));
}
function Ue(e, t) {
  if (k.str(t.props.attach)) {
    let { root: n, key: r } = Ve(e.object, t.props.attach),
      i = t.previousAttach;
    i === void 0 ? delete n[r] : (n[r] = i);
  } else t.previousAttach == null || t.previousAttach(e.object, t.object);
  delete t.previousAttach;
}
function We(e) {
  let t = Ht.get(e.constructor);
  try {
    t || ((t = new e.constructor()), Ht.set(e.constructor, t));
  } catch {}
  return t;
}
function Ge(e, t) {
  let n = {};
  for (let r in t)
    if (!A.includes(r) && !k.equ(t[r], e.props[r])) {
      n[r] = t[r];
      for (let e in t) e.startsWith(`${r}-`) && (n[e] = t[e]);
    }
  for (let r in e.props) {
    if (A.includes(r) || t.hasOwnProperty(r)) continue;
    let { root: i, key: a } = Ve(e.object, r);
    if (i.constructor && i.constructor.length === 0) {
      let e = We(i);
      k.und(e) || (n[a] = e[a]);
    } else n[a] = 0;
  }
  return n;
}
function Ke(e, t) {
  var n;
  let r = e.__r3f,
    i = r && je(r).getState(),
    a = r?.eventCount;
  for (let n in t) {
    let a = t[n];
    if (A.includes(n)) continue;
    if (r && Wt.test(n)) {
      (typeof a == `function` ? (r.handlers[n] = a) : delete r.handlers[n],
        (r.eventCount = Object.keys(r.handlers).length));
      continue;
    }
    if (a === void 0) continue;
    let { root: s, key: c, target: u } = Ve(e, n);
    if (u === void 0 && (typeof s != `object` || !s))
      throw Error(
        `R3F: Cannot set "${n}". Ensure it is an object before setting "${c}".`,
      );
    if (u instanceof b && a instanceof b) u.mask = a.mask;
    else if (u instanceof l && Lt(a)) u.set(a);
    else if (
      typeof u == `object` &&
      u &&
      typeof u.set == `function` &&
      typeof u.copy == `function` &&
      a != null &&
      a.constructor &&
      u.constructor === a.constructor
    )
      u.copy(a);
    else if (
      typeof u == `object` &&
      u &&
      typeof u.set == `function` &&
      Array.isArray(a)
    )
      typeof u.fromArray == `function` ? u.fromArray(a) : u.set(...a);
    else if (
      typeof u == `object` &&
      u &&
      typeof u.set == `function` &&
      typeof a == `number`
    )
      typeof u.setScalar == `function` ? u.setScalar(a) : u.set(a);
    else if (s instanceof d && c === `uniforms` && k.obj(a)) {
      k.obj(s.uniforms) || (s.uniforms = {});
      let e = s.uniforms,
        t = a;
      for (let n in t) {
        let r = t[n],
          i = e[n];
        i ? Object.assign(i, r) : (e[n] = { ...r });
      }
    } else {
      var o;
      ((s[c] = a),
        i &&
          !i.linear &&
          Ut.includes(c) &&
          (o = s[c]) != null &&
          o.isTexture &&
          s[c].format === 1023 &&
          s[c].type === 1009 &&
          (s[c].colorSpace = ne));
    }
  }
  if (
    r != null &&
    r.parent &&
    i != null &&
    i.internal &&
    (n = r.object) != null &&
    n.isObject3D &&
    a !== r.eventCount
  ) {
    let e = r.object,
      t = i.internal.interaction.indexOf(e);
    (t > -1 && i.internal.interaction.splice(t, 1),
      r.eventCount && e.raycast !== null && i.internal.interaction.push(e));
  }
  return (
    r &&
      r.props.attach === void 0 &&
      (r.object.isBufferGeometry
        ? (r.props.attach = `geometry`)
        : r.object.isMaterial && (r.props.attach = `material`)),
    r && qe(r),
    e
  );
}
function qe(e) {
  var t;
  if (!e.parent) return;
  e.props.onUpdate == null || e.props.onUpdate(e.object);
  let n = (t = e.root) == null || t.getState == null ? void 0 : t.getState();
  n && n.internal.frames === 0 && n.invalidate();
}
function Je(e, t) {
  e.manual ||
    (Ft(e)
      ? ((e.left = t.width / -2),
        (e.right = t.width / 2),
        (e.top = t.height / 2),
        (e.bottom = t.height / -2))
      : (e.aspect = t.width / t.height),
    e.updateProjectionMatrix());
}
function Ye(e) {
  return (e.eventObject || e.object).uuid + `/` + e.index + e.instanceId;
}
function Xe(e, t, n, r) {
  let i = n.get(t);
  i &&
    (n.delete(t),
    n.size === 0 && (e.delete(r), i.target.releasePointerCapture(r)));
}
function Ze(e, t, n) {
  let { internal: r } = e.getState();
  for (let e = 0; e < r.interaction.length; e++)
    r.interaction[e] === t && (r.interaction[e] = n);
  for (let e = 0; e < r.initialHits.length; e++)
    r.initialHits[e] === t && (r.initialHits[e] = n);
  (r.hovered.forEach((e, i) => {
    if (e.eventObject === t || e.object === t) {
      r.hovered.delete(i);
      let a = {
        ...e,
        eventObject: e.eventObject === t ? n : e.eventObject,
        object: e.object === t ? n : e.object,
      };
      r.hovered.set(Ye(a), a);
    }
  }),
    r.capturedMap.forEach((e) => {
      let r = e.get(t);
      r && (e.delete(t), e.set(n, r));
    }));
}
function Qe(e, t) {
  let { internal: n } = e.getState();
  ((n.interaction = n.interaction.filter((e) => e !== t)),
    (n.initialHits = n.initialHits.filter((e) => e !== t)),
    n.hovered.forEach((e, r) => {
      (e.eventObject === t || e.object === t) && n.hovered.delete(r);
    }),
    n.capturedMap.forEach((e, r) => {
      Xe(n.capturedMap, t, e, r);
    }));
}
function $e(e) {
  function t(t) {
    let { internal: n } = e.getState(),
      r = t.offsetX - n.initialClick[0],
      i = t.offsetY - n.initialClick[1];
    return Math.round(Math.sqrt(r * r + i * i));
  }
  function n(e) {
    return e.filter((e) =>
      [`Move`, `Over`, `Enter`, `Out`, `Leave`].some(
        (t) => e.__r3f?.handlers[`onPointer` + t],
      ),
    );
  }
  function r(t, n) {
    let r = e.getState(),
      i = new Set(),
      a = [],
      o = n ? n(r.internal.interaction) : r.internal.interaction;
    for (let e = 0; e < o.length; e++) {
      let t = Ie(o[e]);
      t && (t.raycaster.camera = void 0);
    }
    r.previousRoot || r.events.compute == null || r.events.compute(t, r);
    function s(e) {
      let n = Ie(e);
      return !n || !n.events.enabled || n.raycaster.camera === null
        ? []
        : (n.raycaster.camera === void 0 &&
            (n.events.compute == null ||
              n.events.compute(t, n, n.previousRoot?.getState()),
            n.raycaster.camera === void 0 && (n.raycaster.camera = null)),
          n.raycaster.camera ? n.raycaster.intersectObject(e, !0) : []);
    }
    let c = o
      .flatMap(s)
      .sort((e, t) => {
        let n = Ie(e.object),
          r = Ie(t.object);
        return !n || !r
          ? e.distance - t.distance
          : r.events.priority - n.events.priority || e.distance - t.distance;
      })
      .filter((e) => {
        let t = Ye(e);
        return !i.has(t) && (i.add(t), !0);
      });
    r.events.filter && (c = r.events.filter(c, r));
    for (let e of c) {
      let t = e.object;
      for (; t; ) {
        var l;
        ((l = t.__r3f) != null &&
          l.eventCount &&
          a.push({ ...e, eventObject: t }),
          (t = t.parent));
      }
    }
    if (`pointerId` in t && r.internal.capturedMap.has(t.pointerId))
      for (let e of r.internal.capturedMap.get(t.pointerId).values())
        i.has(Ye(e.intersection)) || a.push(e.intersection);
    return a;
  }
  function i(e, t, n, r) {
    if (e.length) {
      let i = { stopped: !1 };
      for (let o of e) {
        let s = Ie(o.object);
        if (
          (s ||
            o.object.traverseAncestors((e) => {
              let t = Ie(e);
              if (t) return ((s = t), !1);
            }),
          s)
        ) {
          let { raycaster: c, pointer: l, camera: d, internal: f } = s,
            p = new u(l.x, l.y, 0).unproject(d),
            m = (e) => f.capturedMap.get(e)?.has(o.eventObject) ?? !1,
            h = (e) => {
              let n = { intersection: o, target: t.target };
              (f.capturedMap.has(e)
                ? f.capturedMap.get(e).set(o.eventObject, n)
                : f.capturedMap.set(e, new Map([[o.eventObject, n]])),
                t.target.setPointerCapture(e));
            },
            g = (e) => {
              let t = f.capturedMap.get(e);
              t && Xe(f.capturedMap, o.eventObject, t, e);
            },
            _ = {};
          for (let e in t) {
            let n = t[e];
            typeof n != `function` && (_[e] = n);
          }
          let v = {
            ...o,
            ..._,
            pointer: l,
            intersections: e,
            stopped: i.stopped,
            delta: n,
            unprojectedPoint: p,
            ray: c.ray,
            camera: d,
            stopPropagation() {
              let n = `pointerId` in t && f.capturedMap.get(t.pointerId);
              (!n || n.has(o.eventObject)) &&
                ((v.stopped = i.stopped = !0),
                f.hovered.size &&
                  Array.from(f.hovered.values()).find(
                    (e) => e.eventObject === o.eventObject,
                  ) &&
                  a([...e.slice(0, e.indexOf(o)), o]));
            },
            target: {
              hasPointerCapture: m,
              setPointerCapture: h,
              releasePointerCapture: g,
            },
            currentTarget: {
              hasPointerCapture: m,
              setPointerCapture: h,
              releasePointerCapture: g,
            },
            nativeEvent: t,
          };
          if ((r(v), i.stopped === !0)) break;
        }
      }
    }
    return e;
  }
  function a(t) {
    let { internal: n } = e.getState();
    for (let e of n.hovered.values())
      if (
        !t.length ||
        !t.find(
          (t) =>
            t.object === e.object &&
            t.index === e.index &&
            t.instanceId === e.instanceId,
        )
      ) {
        let r = e.eventObject.__r3f;
        if ((n.hovered.delete(Ye(e)), r != null && r.eventCount)) {
          let n = r.handlers,
            i = { ...e, intersections: t };
          (n.onPointerOut == null || n.onPointerOut(i),
            n.onPointerLeave == null || n.onPointerLeave(i));
        }
      }
  }
  function o(e, t) {
    for (let n = 0; n < t.length; n++) {
      let r = t[n].__r3f;
      r == null ||
        r.handlers.onPointerMissed == null ||
        r.handlers.onPointerMissed(e);
    }
  }
  function s(s) {
    switch (s) {
      case `onPointerLeave`:
      case `onPointerCancel`:
        return () => a([]);
      case `onLostPointerCapture`:
        return (t) => {
          let { internal: n } = e.getState();
          `pointerId` in t &&
            n.capturedMap.has(t.pointerId) &&
            requestAnimationFrame(() => {
              n.capturedMap.has(t.pointerId) &&
                (n.capturedMap.delete(t.pointerId), a([]));
            });
        };
    }
    return function (c) {
      let { onPointerMissed: l, internal: u } = e.getState();
      u.lastEvent.current = c;
      let d = s === `onPointerMove`,
        f = s === `onClick` || s === `onContextMenu` || s === `onDoubleClick`,
        p = r(c, d ? n : void 0),
        m = f ? t(c) : 0;
      (s === `onPointerDown` &&
        ((u.initialClick = [c.offsetX, c.offsetY]),
        (u.initialHits = p.map((e) => e.eventObject))),
        f && !p.length && m <= 2 && (o(c, u.interaction), l && l(c)),
        d && a(p));
      function h(e) {
        let t = e.eventObject,
          n = t.__r3f;
        if (!(n != null && n.eventCount)) return;
        let r = n.handlers;
        if (d) {
          if (
            r.onPointerOver ||
            r.onPointerEnter ||
            r.onPointerOut ||
            r.onPointerLeave
          ) {
            let t = Ye(e),
              n = u.hovered.get(t);
            n
              ? n.stopped && e.stopPropagation()
              : (u.hovered.set(t, e),
                r.onPointerOver == null || r.onPointerOver(e),
                r.onPointerEnter == null || r.onPointerEnter(e));
          }
          r.onPointerMove == null || r.onPointerMove(e);
        } else {
          let n = r[s];
          n
            ? (!f || u.initialHits.includes(t)) &&
              (o(
                c,
                u.interaction.filter((e) => !u.initialHits.includes(e)),
              ),
              n(e))
            : f &&
              u.initialHits.includes(t) &&
              o(
                c,
                u.interaction.filter((e) => !u.initialHits.includes(e)),
              );
        }
      }
      i(p, c, m, h);
    };
  }
  return { handlePointer: s };
}
function et() {
  let e = O.useContext(qt);
  if (!e)
    throw Error(`R3F: Hooks can only be used within the Canvas component!`);
  return e;
}
function tt(e = (e) => e, t) {
  return et()(e, t);
}
function nt(e, t = 0) {
  let n = et(),
    r = n.getState().internal.subscribe,
    i = Me(e);
  return (Rt(() => r(i, t, n), [t, r, n]), null);
}
function rt(e, t) {
  return function (n, ...r) {
    let i;
    return (
      Xt(n) ? ((i = Yt.get(n)), i || ((i = new n()), Yt.set(n, i))) : (i = n),
      e && e(i),
      Promise.all(
        r.map(
          (e) =>
            new Promise((n, r) =>
              i.load(
                e,
                (e) => {
                  (Gt(e?.scene) && Object.assign(e, Le(e.scene)), n(e));
                },
                t,
                (t) => r(Error(`Could not load ${e}: ${t?.message}`)),
              ),
            ),
        ),
      )
    );
  };
}
function it(e, t, n, r) {
  let i = Array.isArray(t) ? t : [t],
    a = _e(rt(n, r), [e, ...i], { equal: k.equ });
  return Array.isArray(t) ? a : a[0];
}
function at(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, `default`)
    ? e.default
    : e;
}
function ot() {
  return (
    an ||
      ((an = 1),
      (function (e) {
        ((e.exports = function (e) {
          function t(e, t, n, r) {
            return new xa(e, t, n, r);
          }
          function n() {}
          function r(e) {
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
          function i(e) {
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
          function a(e) {
            if (i(e) !== e) throw Error(r(188));
          }
          function o(e) {
            var t = e.alternate;
            if (!t) {
              if (((t = i(e)), t === null)) throw Error(r(188));
              return t === e ? e : null;
            }
            for (var n = e, o = t; ; ) {
              var s = n.return;
              if (s === null) break;
              var c = s.alternate;
              if (c === null) {
                if (((o = s.return), o !== null)) {
                  n = o;
                  continue;
                }
                break;
              }
              if (s.child === c.child) {
                for (c = s.child; c; ) {
                  if (c === n) return (a(s), e);
                  if (c === o) return (a(s), t);
                  c = c.sibling;
                }
                throw Error(r(188));
              }
              if (n.return !== o.return) ((n = s), (o = c));
              else {
                for (var l = !1, u = s.child; u; ) {
                  if (u === n) {
                    ((l = !0), (n = s), (o = c));
                    break;
                  }
                  if (u === o) {
                    ((l = !0), (o = s), (n = c));
                    break;
                  }
                  u = u.sibling;
                }
                if (!l) {
                  for (u = c.child; u; ) {
                    if (u === n) {
                      ((l = !0), (n = c), (o = s));
                      break;
                    }
                    if (u === o) {
                      ((l = !0), (o = c), (n = s));
                      break;
                    }
                    u = u.sibling;
                  }
                  if (!l) throw Error(r(189));
                }
              }
              if (n.alternate !== o) throw Error(r(190));
            }
            if (n.tag !== 3) throw Error(r(188));
            return n.stateNode.current === n ? e : t;
          }
          function s(e) {
            var t = e.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return e;
            for (e = e.child; e !== null; ) {
              if (((t = s(e)), t !== null)) return t;
              e = e.sibling;
            }
            return null;
          }
          function c(e) {
            var t = e.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return e;
            for (e = e.child; e !== null; ) {
              if (e.tag !== 4 && ((t = c(e)), t !== null)) return t;
              e = e.sibling;
            }
            return null;
          }
          function l(e) {
            return typeof e != `object` || !e
              ? null
              : ((e = (to && e[to]) || e[`@@iterator`]),
                typeof e == `function` ? e : null);
          }
          function u(e) {
            if (e == null) return null;
            if (typeof e == `function`)
              return e.$$typeof === no ? null : e.displayName || e.name || null;
            if (typeof e == `string`) return e;
            switch (e) {
              case Ua:
                return `Fragment`;
              case Ga:
                return `Profiler`;
              case Wa:
                return `StrictMode`;
              case Ya:
                return `Suspense`;
              case Xa:
                return `SuspenseList`;
              case $a:
                return `Activity`;
            }
            if (typeof e == `object`)
              switch (e.$$typeof) {
                case Ha:
                  return `Portal`;
                case qa:
                  return e.displayName || `Context`;
                case Ka:
                  return (e._context.displayName || `Context`) + `.Consumer`;
                case Ja:
                  var t = e.render;
                  return (
                    (e = e.displayName),
                    (e ||=
                      ((e = t.displayName || t.name || ``),
                      e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
                    e
                  );
                case Za:
                  return (
                    (t = e.displayName || null),
                    t === null ? u(e.type) || `Memo` : t
                  );
                case Qa:
                  ((t = e._payload), (e = e._init));
                  try {
                    return u(e(t));
                  } catch {}
              }
            return null;
          }
          function d(e) {
            return { current: e };
          }
          function f(e) {
            0 > Cc || ((e.current = Sc[Cc]), (Sc[Cc] = null), Cc--);
          }
          function p(e, t) {
            (Cc++, (Sc[Cc] = e.current), (e.current = t));
          }
          function m(e) {
            return ((e >>>= 0), e === 0 ? 32 : (31 - ((Ec(e) / Dc) | 0)) | 0);
          }
          function h(e) {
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
                return 128;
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
                return e & 261888;
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
                return e & 3932160;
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
          function g(e, t, n) {
            var r = e.pendingLanes;
            if (r === 0) return 0;
            var i = 0,
              a = e.suspendedLanes,
              o = e.pingedLanes;
            e = e.warmLanes;
            var s = r & 134217727;
            return (
              s === 0
                ? ((s = r & ~a),
                  s === 0
                    ? o === 0
                      ? n || ((n = r & ~e), n !== 0 && (i = h(n)))
                      : (i = h(o))
                    : (i = h(s)))
                : ((r = s & ~a),
                  r === 0
                    ? ((o &= s),
                      o === 0
                        ? n || ((n = s & ~e), n !== 0 && (i = h(n)))
                        : (i = h(o)))
                    : (i = h(r))),
              i === 0
                ? 0
                : t !== 0 &&
                    t !== i &&
                    (t & a) === 0 &&
                    ((a = i & -i),
                    (n = t & -t),
                    a >= n || (a === 32 && n & 4194048))
                  ? t
                  : i
            );
          }
          function _(e, t) {
            return (
              (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
            );
          }
          function v(e, t) {
            switch (e) {
              case 1:
              case 2:
              case 4:
              case 8:
              case 64:
                return t + 250;
              case 16:
              case 32:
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
          function y() {
            var e = Ac;
            return ((Ac <<= 1), !(Ac & 62914560) && (Ac = 4194304), e);
          }
          function b(e) {
            for (var t = [], n = 0; 31 > n; n++) t.push(e);
            return t;
          }
          function ee(e, t) {
            ((e.pendingLanes |= t),
              t !== 268435456 &&
                ((e.suspendedLanes = 0),
                (e.pingedLanes = 0),
                (e.warmLanes = 0)));
          }
          function x(e, t, n, r, i, a) {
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
              var u = 31 - Tc(n),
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
            (r !== 0 && te(e, r, 0),
              a !== 0 &&
                i === 0 &&
                e.tag !== 0 &&
                (e.suspendedLanes |= a & ~(o & ~t)));
          }
          function te(e, t, n) {
            ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
            var r = 31 - Tc(t);
            ((e.entangledLanes |= t),
              (e.entanglements[r] =
                e.entanglements[r] | 1073741824 | (n & 261930)));
          }
          function ne(e, t) {
            var n = (e.entangledLanes |= t);
            for (e = e.entanglements; n; ) {
              var r = 31 - Tc(n),
                i = 1 << r;
              ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
            }
          }
          function re(e, t) {
            var n = t & -t;
            return (
              (n = n & 42 ? 1 : ie(n)),
              (n & (e.suspendedLanes | t)) === 0 ? n : 0
            );
          }
          function ie(e) {
            switch (e) {
              case 2:
                e = 1;
                break;
              case 8:
                e = 4;
                break;
              case 32:
                e = 16;
                break;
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
                e = 128;
                break;
              case 268435456:
                e = 134217728;
                break;
              default:
                e = 0;
            }
            return e;
          }
          function ae(e) {
            return (
              (e &= -e),
              2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
            );
          }
          function S(e) {
            if (
              (typeof Bc == `function` && Vc(e),
              Uc && typeof Uc.setStrictMode == `function`)
            )
              try {
                Uc.setStrictMode(Hc, e);
              } catch {}
          }
          function oe(e, t) {
            return (
              (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t)
            );
          }
          function C(e) {
            if (qc === void 0)
              try {
                throw Error();
              } catch (e) {
                var t = e.stack.trim().match(/\n( *(at )?)/);
                ((qc = (t && t[1]) || ``),
                  (Jc =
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
              qc +
              e +
              Jc
            );
          }
          function se(e, t) {
            if (!e || Yc) return ``;
            Yc = !0;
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
                s = a[1];
              if (o && s) {
                var c = o.split(`
`),
                  l = s.split(`
`);
                for (
                  i = r = 0;
                  r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);

                )
                  r++;
                for (
                  ;
                  i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);

                )
                  i++;
                if (r === c.length || i === l.length)
                  for (
                    r = c.length - 1, i = l.length - 1;
                    1 <= r && 0 <= i && c[r] !== l[i];

                  )
                    i--;
                for (; 1 <= r && 0 <= i; r--, i--)
                  if (c[r] !== l[i]) {
                    if (r !== 1 || i !== 1)
                      do
                        if ((r--, i--, 0 > i || c[r] !== l[i])) {
                          var u =
                            `
` + c[r].replace(` at new `, ` at `);
                          return (
                            e.displayName &&
                              u.includes(`<anonymous>`) &&
                              (u = u.replace(`<anonymous>`, e.displayName)),
                            u
                          );
                        }
                      while (1 <= r && 0 <= i);
                    break;
                  }
              }
            } finally {
              ((Yc = !1), (Error.prepareStackTrace = n));
            }
            return (n = e ? e.displayName || e.name : ``) ? C(n) : ``;
          }
          function w(e, t) {
            switch (e.tag) {
              case 26:
              case 27:
              case 5:
                return C(e.type);
              case 16:
                return C(`Lazy`);
              case 13:
                return e.child !== t && t !== null
                  ? C(`Suspense Fallback`)
                  : C(`Suspense`);
              case 19:
                return C(`SuspenseList`);
              case 0:
              case 15:
                return se(e.type, !1);
              case 11:
                return se(e.type.render, !1);
              case 1:
                return se(e.type, !0);
              case 31:
                return C(`Activity`);
              default:
                return ``;
            }
          }
          function T(e) {
            try {
              var t = ``,
                n = null;
              do ((t += w(e, n)), (n = e), (e = e.return));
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
          function E(e, t) {
            if (typeof e == `object` && e) {
              var n = Xc.get(e);
              return n === void 0
                ? ((t = { value: e, source: t, stack: T(t) }), Xc.set(e, t), t)
                : n;
            }
            return { value: e, source: t, stack: T(t) };
          }
          function ce(e, t) {
            ((Zc[Qc++] = el), (Zc[Qc++] = $c), ($c = e), (el = t));
          }
          function le(e, t, n) {
            ((tl[nl++] = il), (tl[nl++] = al), (tl[nl++] = rl), (rl = e));
            var r = il;
            e = al;
            var i = 32 - Tc(r) - 1;
            ((r &= ~(1 << i)), (n += 1));
            var a = 32 - Tc(t) + i;
            if (30 < a) {
              var o = i - (i % 5);
              ((a = (r & ((1 << o) - 1)).toString(32)),
                (r >>= o),
                (i -= o),
                (il = (1 << (32 - Tc(t) + i)) | (n << i) | r),
                (al = a + e));
            } else ((il = (1 << a) | (n << i) | r), (al = e));
          }
          function ue(e) {
            e.return !== null && (ce(e, 1), le(e, 1, 0));
          }
          function de(e) {
            for (; e === $c; )
              (($c = Zc[--Qc]),
                (Zc[Qc] = null),
                (el = Zc[--Qc]),
                (Zc[Qc] = null));
            for (; e === rl; )
              ((rl = tl[--nl]),
                (tl[nl] = null),
                (al = tl[--nl]),
                (tl[nl] = null),
                (il = tl[--nl]),
                (tl[nl] = null));
          }
          function fe(e, t) {
            ((tl[nl++] = il),
              (tl[nl++] = al),
              (tl[nl++] = rl),
              (il = t.id),
              (al = t.overflow),
              (rl = e));
          }
          function pe(e, t) {
            (p(cl, t), p(sl, e), p(ol, null), (e = co(t)), f(ol), p(ol, e));
          }
          function me() {
            (f(ol), f(sl), f(cl));
          }
          function he(e) {
            e.memoizedState !== null && p(ll, e);
            var t = ol.current,
              n = lo(t, e.type);
            t !== n && (p(sl, e), p(ol, n));
          }
          function ge(e) {
            (sl.current === e && (f(ol), f(sl)),
              ll.current === e &&
                (f(ll),
                xo ? (Bo._currentValue = zo) : (Bo._currentValue2 = zo)));
          }
          function _e(e) {
            throw (
              Ce(
                E(
                  Error(
                    r(
                      418,
                      1 < arguments.length &&
                        arguments[1] !== void 0 &&
                        arguments[1]
                        ? `text`
                        : `HTML`,
                      ``,
                    ),
                  ),
                  e,
                ),
              ),
              pl
            );
          }
          function ve(e, t) {
            if (!wo) throw Error(r(175));
            Ls(e.stateNode, e.type, e.memoizedProps, t, e) || _e(e, !0);
          }
          function ye(e) {
            for (ul = e.return; ul; )
              switch (ul.tag) {
                case 5:
                case 31:
                case 13:
                  fl = !1;
                  return;
                case 27:
                case 3:
                  fl = !0;
                  return;
                default:
                  ul = ul.return;
              }
          }
          function be(e) {
            if (!wo || e !== ul) return !1;
            if (!R) return (ye(e), (R = !0), !1);
            var t = e.tag;
            if (
              (gc
                ? t !== 3 &&
                  t !== 27 &&
                  (t !== 5 || ($s(e.type) && !go(e.type, e.memoizedProps))) &&
                  L &&
                  _e(e)
                : t !== 3 &&
                  (t !== 5 || ($s(e.type) && !go(e.type, e.memoizedProps))) &&
                  L &&
                  _e(e),
              ye(e),
              t === 13)
            ) {
              if (!wo) throw Error(r(316));
              if (
                ((e = e.memoizedState),
                (e = e === null ? null : e.dehydrated),
                !e)
              )
                throw Error(r(317));
              L = Hs(e);
            } else if (t === 31) {
              if (
                ((e = e.memoizedState),
                (e = e === null ? null : e.dehydrated),
                !e)
              )
                throw Error(r(317));
              L = Vs(e);
            } else
              L = gc && t === 27 ? Ds(e.type, L) : ul ? Es(e.stateNode) : null;
            return !0;
          }
          function xe() {
            wo && ((L = ul = null), (R = !1));
          }
          function Se() {
            var e = dl;
            return (
              e !== null &&
                (Lu === null ? (Lu = e) : Lu.push.apply(Lu, e), (dl = null)),
              e
            );
          }
          function Ce(e) {
            dl === null ? (dl = [e]) : dl.push(e);
          }
          function we(e, t, n) {
            xo
              ? (p(ml, t._currentValue), (t._currentValue = n))
              : (p(ml, t._currentValue2), (t._currentValue2 = n));
          }
          function Te(e) {
            var t = ml.current;
            (xo ? (e._currentValue = t) : (e._currentValue2 = t), f(ml));
          }
          function Ee(e, t, n) {
            for (; e !== null; ) {
              var r = e.alternate;
              if (
                ((e.childLanes & t) === t
                  ? r !== null &&
                    (r.childLanes & t) !== t &&
                    (r.childLanes |= t)
                  : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
                e === n)
              )
                break;
              e = e.return;
            }
          }
          function De(e, t, n, i) {
            var a = e.child;
            for (a !== null && (a.return = e); a !== null; ) {
              var o = a.dependencies;
              if (o !== null) {
                var s = a.child;
                o = o.firstContext;
                e: for (; o !== null; ) {
                  var c = o;
                  o = a;
                  for (var l = 0; l < t.length; l++)
                    if (c.context === t[l]) {
                      ((o.lanes |= n),
                        (c = o.alternate),
                        c !== null && (c.lanes |= n),
                        Ee(o.return, n, e),
                        i || (s = null));
                      break e;
                    }
                  o = c.next;
                }
              } else if (a.tag === 18) {
                if (((s = a.return), s === null)) throw Error(r(341));
                ((s.lanes |= n),
                  (o = s.alternate),
                  o !== null && (o.lanes |= n),
                  Ee(s, n, e),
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
          function Oe(e, t, n, i) {
            e = null;
            for (var a = t, o = !1; a !== null; ) {
              if (!o) {
                if (a.flags & 524288) o = !0;
                else if (a.flags & 262144) break;
              }
              if (a.tag === 10) {
                var s = a.alternate;
                if (s === null) throw Error(r(387));
                if (((s = s.memoizedProps), s !== null)) {
                  var c = a.type;
                  Wc(a.pendingProps.value, s.value) ||
                    (e === null ? (e = [c]) : e.push(c));
                }
              } else if (a === ll.current) {
                if (((s = a.alternate), s === null)) throw Error(r(387));
                s.memoizedState.memoizedState !==
                  a.memoizedState.memoizedState &&
                  (e === null ? (e = [Bo]) : e.push(Bo));
              }
              a = a.return;
            }
            (e !== null && De(t, e, n, i), (t.flags |= 262144));
          }
          function ke(e) {
            for (e = e.firstContext; e !== null; ) {
              var t = e.context;
              if (!Wc(xo ? t._currentValue : t._currentValue2, e.memoizedValue))
                return !0;
              e = e.next;
            }
            return !1;
          }
          function Ae(e) {
            ((hl = e),
              (gl = null),
              (e = e.dependencies),
              e !== null && (e.firstContext = null));
          }
          function D(e) {
            return Me(hl, e);
          }
          function je(e, t) {
            return (hl === null && Ae(e), Me(e, t));
          }
          function Me(e, t) {
            var n = xo ? t._currentValue : t._currentValue2;
            if (
              ((t = { context: t, memoizedValue: n, next: null }), gl === null)
            ) {
              if (e === null) throw Error(r(308));
              ((gl = t),
                (e.dependencies = { lanes: 0, firstContext: t }),
                (e.flags |= 524288));
            } else gl = gl.next = t;
            return n;
          }
          function Ne() {
            return { controller: new _l(), data: new Map(), refCount: 0 };
          }
          function Pe(e) {
            (e.refCount--,
              e.refCount === 0 &&
                vl(yl, function () {
                  e.controller.abort();
                }));
          }
          function Fe() {}
          function Ie(e) {
            (e !== xl &&
              e.next === null &&
              (xl === null ? (bl = xl = e) : (xl = xl.next = e)),
              (Cl = !0),
              Sl || ((Sl = !0), Ue()));
          }
          function Le(e, t) {
            if (!wl && Cl) {
              wl = !0;
              do
                for (var n = !1, r = bl; r !== null; ) {
                  if (!t) {
                    if (e !== 0) {
                      var i = r.pendingLanes;
                      if (i === 0) var a = 0;
                      else {
                        var o = r.suspendedLanes,
                          s = r.pingedLanes;
                        ((a = (1 << (31 - Tc(42 | e) + 1)) - 1),
                          (a &= i & ~(o & ~s)),
                          (a =
                            a & 201326741
                              ? (a & 201326741) | 1
                              : a
                                ? a | 2
                                : 0));
                      }
                      a !== 0 && ((n = !0), He(r, a));
                    } else
                      ((a = X),
                        (a = g(
                          r,
                          r === J ? a : 0,
                          r.cancelPendingCommit !== null ||
                            r.timeoutHandle !== bo,
                        )),
                        !(a & 3) || _(r, a) || ((n = !0), He(r, a)));
                  }
                  r = r.next;
                }
              while (n);
              wl = !1;
            }
          }
          function Re() {
            ze();
          }
          function ze() {
            Cl = Sl = !1;
            var e = 0;
            Tl !== 0 && Ao() && (e = Tl);
            for (var t = Fc(), n = null, r = bl; r !== null; ) {
              var i = r.next,
                a = Be(r, t);
              (a === 0
                ? ((r.next = null),
                  n === null ? (bl = i) : (n.next = i),
                  i === null && (xl = n))
                : ((n = r), (e !== 0 || a & 3) && (Cl = !0)),
                (r = i));
            }
            (($ !== 0 && $ !== 5) || Le(e, !1), Tl !== 0 && (Tl = 0));
          }
          function Be(e, t) {
            for (
              var n = e.suspendedLanes,
                r = e.pingedLanes,
                i = e.expirationTimes,
                a = e.pendingLanes & -62914561;
              0 < a;

            ) {
              var o = 31 - Tc(a),
                s = 1 << o,
                c = i[o];
              (c === -1
                ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = v(s, t))
                : c <= t && (e.expiredLanes |= s),
                (a &= ~s));
            }
            if (
              ((t = J),
              (n = X),
              (n = g(
                e,
                e === t ? n : 0,
                e.cancelPendingCommit !== null || e.timeoutHandle !== bo,
              )),
              (r = e.callbackNode),
              n === 0 ||
                (e === t && (Z === 2 || Z === 9)) ||
                e.cancelPendingCommit !== null)
            )
              return (
                r !== null && r !== null && Mc(r),
                (e.callbackNode = null),
                (e.callbackPriority = 0)
              );
            if (!(n & 3) || _(e, n)) {
              if (((t = n & -n), t === e.callbackPriority)) return t;
              switch ((r !== null && Mc(r), ae(n))) {
                case 2:
                case 8:
                  n = Lc;
                  break;
                case 32:
                  n = Rc;
                  break;
                case 268435456:
                  n = zc;
                  break;
                default:
                  n = Rc;
              }
              return (
                (r = Ve.bind(null, e)),
                (n = jc(n, r)),
                (e.callbackPriority = t),
                (e.callbackNode = n),
                t
              );
            }
            return (
              r !== null && r !== null && Mc(r),
              (e.callbackPriority = 2),
              (e.callbackNode = null),
              2
            );
          }
          function Ve(e, t) {
            if ($ !== 0 && $ !== 5)
              return ((e.callbackNode = null), (e.callbackPriority = 0), null);
            var n = e.callbackNode;
            if (fa() && e.callbackNode !== n) return null;
            var r = X;
            return (
              (r = g(
                e,
                e === J ? r : 0,
                e.cancelPendingCommit !== null || e.timeoutHandle !== bo,
              )),
              r === 0
                ? null
                : (Bi(e, r, t),
                  Be(e, Fc()),
                  e.callbackNode != null && e.callbackNode === n
                    ? Ve.bind(null, e)
                    : null)
            );
          }
          function He(e, t) {
            if (fa()) return null;
            Bi(e, t, !0);
          }
          function Ue() {
            Ho
              ? Uo(function () {
                  q & 6 ? jc(Ic, Re) : ze();
                })
              : jc(Ic, Re);
          }
          function We() {
            if (Tl === 0) {
              var e = Ol;
              (e === 0 && ((e = Oc), (Oc <<= 1), !(Oc & 261888) && (Oc = 256)),
                (Tl = e));
            }
            return Tl;
          }
          function Ge(e, t) {
            if (El === null) {
              var n = (El = []);
              ((Dl = 0),
                (Ol = We()),
                (kl = {
                  status: `pending`,
                  value: void 0,
                  then: function (e) {
                    n.push(e);
                  },
                }));
            }
            return (Dl++, t.then(Ke, Ke), t);
          }
          function Ke() {
            if (--Dl === 0 && El !== null) {
              kl !== null && (kl.status = `fulfilled`);
              var e = El;
              ((El = null), (Ol = 0), (kl = null));
              for (var t = 0; t < e.length; t++) (0, e[t])();
            }
          }
          function qe(e, t) {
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
          function Je() {
            var e = jl.current;
            return e === null ? J.pooledCache : e;
          }
          function Ye(e, t) {
            t === null ? p(jl, jl.current) : p(jl, t.pool);
          }
          function Xe() {
            var e = Je();
            return e === null
              ? null
              : { parent: xo ? z._currentValue : z._currentValue2, pool: e };
          }
          function Ze(e, t) {
            if (Wc(e, t)) return !0;
            if (typeof e != `object` || !e || typeof t != `object` || !t)
              return !1;
            var n = Object.keys(e),
              r = Object.keys(t);
            if (n.length !== r.length) return !1;
            for (r = 0; r < n.length; r++) {
              var i = n[r];
              if (!Kc.call(t, i) || !Wc(e[i], t[i])) return !1;
            }
            return !0;
          }
          function Qe(e) {
            return ((e = e.status), e === `fulfilled` || e === `rejected`);
          }
          function $e(e, t, n) {
            switch (
              ((n = e[n]),
              n === void 0 ? e.push(t) : n !== t && (t.then(Fe, Fe), (t = n)),
              t.status)
            ) {
              case `fulfilled`:
                return t.value;
              case `rejected`:
                throw ((e = t.reason), nt(e), e);
              default:
                if (typeof t.status == `string`) t.then(Fe, Fe);
                else {
                  if (((e = J), e !== null && 100 < e.shellSuspendCounter))
                    throw Error(r(482));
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
                    throw ((e = t.reason), nt(e), e);
                }
                throw ((Il = t), Ml);
            }
          }
          function et(e) {
            try {
              var t = e._init;
              return t(e._payload);
            } catch (e) {
              throw typeof e == `object` && e && typeof e.then == `function`
                ? ((Il = e), Ml)
                : e;
            }
          }
          function tt() {
            if (Il === null) throw Error(r(459));
            var e = Il;
            return ((Il = null), e);
          }
          function nt(e) {
            if (e === Ml || e === Pl) throw Error(r(483));
          }
          function rt(e) {
            var t = Rl;
            return ((Rl += 1), Ll === null && (Ll = []), $e(Ll, e, t));
          }
          function it(e, t) {
            ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
          }
          function at(e, t) {
            throw t.$$typeof === Ba
              ? Error(r(525))
              : ((e = Object.prototype.toString.call(t)),
                Error(
                  r(
                    31,
                    e === `[object Object]`
                      ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                      : e,
                  ),
                ));
          }
          function ot(e) {
            function n(t, n) {
              if (e) {
                var r = t.deletions;
                r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
              }
            }
            function i(t, r) {
              if (!e) return null;
              for (; r !== null; ) (n(t, r), (r = r.sibling));
              return null;
            }
            function a(e) {
              for (var t = new Map(); e !== null; )
                (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
                  (e = e.sibling));
              return t;
            }
            function o(e, t) {
              return ((e = Ca(e, t)), (e.index = 0), (e.sibling = null), e);
            }
            function s(t, n, r) {
              return (
                (t.index = r),
                e
                  ? ((r = t.alternate),
                    r === null
                      ? ((t.flags |= 67108866), n)
                      : ((r = r.index), r < n ? ((t.flags |= 67108866), n) : r))
                  : ((t.flags |= 1048576), n)
              );
            }
            function c(t) {
              return (e && t.alternate === null && (t.flags |= 67108866), t);
            }
            function u(e, t, n, r) {
              return t === null || t.tag !== 6
                ? ((t = Da(n, e.mode, r)), (t.return = e), t)
                : ((t = o(t, n)), (t.return = e), t);
            }
            function d(e, t, n, r) {
              var i = n.type;
              return i === Ua
                ? p(e, t, n.props.children, r, n.key)
                : t !== null &&
                    (t.elementType === i ||
                      (typeof i == `object` &&
                        i &&
                        i.$$typeof === Qa &&
                        et(i) === t.type))
                  ? ((t = o(t, n.props)), it(t, n), (t.return = e), t)
                  : ((t = Ta(n.type, n.key, n.props, null, e.mode, r)),
                    it(t, n),
                    (t.return = e),
                    t);
            }
            function f(e, t, n, r) {
              return t === null ||
                t.tag !== 4 ||
                t.stateNode.containerInfo !== n.containerInfo ||
                t.stateNode.implementation !== n.implementation
                ? ((t = ka(n, e.mode, r)), (t.return = e), t)
                : ((t = o(t, n.children || [])), (t.return = e), t);
            }
            function p(e, t, n, r, i) {
              return t === null || t.tag !== 7
                ? ((t = Ea(n, e.mode, r, i)), (t.return = e), t)
                : ((t = o(t, n)), (t.return = e), t);
            }
            function m(e, t, n) {
              if (
                (typeof t == `string` && t !== ``) ||
                typeof t == `number` ||
                typeof t == `bigint`
              )
                return ((t = Da(`` + t, e.mode, n)), (t.return = e), t);
              if (typeof t == `object` && t) {
                switch (t.$$typeof) {
                  case Va:
                    return (
                      (n = Ta(t.type, t.key, t.props, null, e.mode, n)),
                      it(n, t),
                      (n.return = e),
                      n
                    );
                  case Ha:
                    return ((t = ka(t, e.mode, n)), (t.return = e), t);
                  case Qa:
                    return ((t = et(t)), m(e, t, n));
                }
                if (ro(t) || l(t))
                  return ((t = Ea(t, e.mode, n, null)), (t.return = e), t);
                if (typeof t.then == `function`) return m(e, rt(t), n);
                if (t.$$typeof === qa) return m(e, je(e, t), n);
                at(e, t);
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
                  case Va:
                    return n.key === i ? d(e, t, n, r) : null;
                  case Ha:
                    return n.key === i ? f(e, t, n, r) : null;
                  case Qa:
                    return ((n = et(n)), h(e, t, n, r));
                }
                if (ro(n) || l(n))
                  return i === null ? p(e, t, n, r, null) : null;
                if (typeof n.then == `function`) return h(e, t, rt(n), r);
                if (n.$$typeof === qa) return h(e, t, je(e, n), r);
                at(e, n);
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
                  case Va:
                    return (
                      (e = e.get(r.key === null ? n : r.key) || null),
                      d(t, e, r, i)
                    );
                  case Ha:
                    return (
                      (e = e.get(r.key === null ? n : r.key) || null),
                      f(t, e, r, i)
                    );
                  case Qa:
                    return ((r = et(r)), g(e, t, n, r, i));
                }
                if (ro(r) || l(r))
                  return ((e = e.get(n) || null), p(t, e, r, i, null));
                if (typeof r.then == `function`) return g(e, t, n, rt(r), i);
                if (r.$$typeof === qa) return g(e, t, n, je(t, r), i);
                at(t, r);
              }
              return null;
            }
            function _(t, r, o, c) {
              for (
                var l = null, u = null, d = r, f = (r = 0), p = null;
                d !== null && f < o.length;
                f++
              ) {
                d.index > f ? ((p = d), (d = null)) : (p = d.sibling);
                var _ = h(t, d, o[f], c);
                if (_ === null) {
                  d === null && (d = p);
                  break;
                }
                (e && d && _.alternate === null && n(t, d),
                  (r = s(_, r, f)),
                  u === null ? (l = _) : (u.sibling = _),
                  (u = _),
                  (d = p));
              }
              if (f === o.length) return (i(t, d), R && ce(t, f), l);
              if (d === null) {
                for (; f < o.length; f++)
                  ((d = m(t, o[f], c)),
                    d !== null &&
                      ((r = s(d, r, f)),
                      u === null ? (l = d) : (u.sibling = d),
                      (u = d)));
                return (R && ce(t, f), l);
              }
              for (d = a(d); f < o.length; f++)
                ((p = g(d, t, f, o[f], c)),
                  p !== null &&
                    (e &&
                      p.alternate !== null &&
                      d.delete(p.key === null ? f : p.key),
                    (r = s(p, r, f)),
                    u === null ? (l = p) : (u.sibling = p),
                    (u = p)));
              return (
                e &&
                  d.forEach(function (e) {
                    return n(t, e);
                  }),
                R && ce(t, f),
                l
              );
            }
            function v(t, o, c, l) {
              if (c == null) throw Error(r(151));
              for (
                var u = null,
                  d = null,
                  f = o,
                  p = (o = 0),
                  _ = null,
                  v = c.next();
                f !== null && !v.done;
                p++, v = c.next()
              ) {
                f.index > p ? ((_ = f), (f = null)) : (_ = f.sibling);
                var y = h(t, f, v.value, l);
                if (y === null) {
                  f === null && (f = _);
                  break;
                }
                (e && f && y.alternate === null && n(t, f),
                  (o = s(y, o, p)),
                  d === null ? (u = y) : (d.sibling = y),
                  (d = y),
                  (f = _));
              }
              if (v.done) return (i(t, f), R && ce(t, p), u);
              if (f === null) {
                for (; !v.done; p++, v = c.next())
                  ((v = m(t, v.value, l)),
                    v !== null &&
                      ((o = s(v, o, p)),
                      d === null ? (u = v) : (d.sibling = v),
                      (d = v)));
                return (R && ce(t, p), u);
              }
              for (f = a(f); !v.done; p++, v = c.next())
                ((v = g(f, t, p, v.value, l)),
                  v !== null &&
                    (e &&
                      v.alternate !== null &&
                      f.delete(v.key === null ? p : v.key),
                    (o = s(v, o, p)),
                    d === null ? (u = v) : (d.sibling = v),
                    (d = v)));
              return (
                e &&
                  f.forEach(function (e) {
                    return n(t, e);
                  }),
                R && ce(t, p),
                u
              );
            }
            function y(e, t, a, s) {
              if (
                (typeof a == `object` &&
                  a &&
                  a.type === Ua &&
                  a.key === null &&
                  (a = a.props.children),
                typeof a == `object` && a)
              ) {
                switch (a.$$typeof) {
                  case Va:
                    e: {
                      for (var u = a.key; t !== null; ) {
                        if (t.key === u) {
                          if (((u = a.type), u === Ua)) {
                            if (t.tag === 7) {
                              (i(e, t.sibling),
                                (s = o(t, a.props.children)),
                                (s.return = e),
                                (e = s));
                              break e;
                            }
                          } else if (
                            t.elementType === u ||
                            (typeof u == `object` &&
                              u &&
                              u.$$typeof === Qa &&
                              et(u) === t.type)
                          ) {
                            (i(e, t.sibling),
                              (s = o(t, a.props)),
                              it(s, a),
                              (s.return = e),
                              (e = s));
                            break e;
                          }
                          i(e, t);
                          break;
                        }
                        (n(e, t), (t = t.sibling));
                      }
                      a.type === Ua
                        ? ((s = Ea(a.props.children, e.mode, s, a.key)),
                          (s.return = e),
                          (e = s))
                        : ((s = Ta(a.type, a.key, a.props, null, e.mode, s)),
                          it(s, a),
                          (s.return = e),
                          (e = s));
                    }
                    return c(e);
                  case Ha:
                    e: {
                      for (u = a.key; t !== null; ) {
                        if (t.key === u) {
                          if (
                            t.tag === 4 &&
                            t.stateNode.containerInfo === a.containerInfo &&
                            t.stateNode.implementation === a.implementation
                          ) {
                            (i(e, t.sibling),
                              (s = o(t, a.children || [])),
                              (s.return = e),
                              (e = s));
                            break e;
                          }
                          i(e, t);
                          break;
                        }
                        (n(e, t), (t = t.sibling));
                      }
                      ((s = ka(a, e.mode, s)), (s.return = e), (e = s));
                    }
                    return c(e);
                  case Qa:
                    return ((a = et(a)), y(e, t, a, s));
                }
                if (ro(a)) return _(e, t, a, s);
                if (l(a)) {
                  if (((u = l(a)), typeof u != `function`)) throw Error(r(150));
                  return ((a = u.call(a)), v(e, t, a, s));
                }
                if (typeof a.then == `function`) return y(e, t, rt(a), s);
                if (a.$$typeof === qa) return y(e, t, je(e, a), s);
                at(e, a);
              }
              return (typeof a == `string` && a !== ``) ||
                typeof a == `number` ||
                typeof a == `bigint`
                ? ((a = `` + a),
                  t !== null && t.tag === 6
                    ? (i(e, t.sibling), (s = o(t, a)), (s.return = e), (e = s))
                    : (i(e, t),
                      (s = Da(a, e.mode, s)),
                      (s.return = e),
                      (e = s)),
                  c(e))
                : i(e, t);
            }
            return function (e, n, r, i) {
              try {
                Rl = 0;
                var a = y(e, n, r, i);
                return ((Ll = null), a);
              } catch (n) {
                if (n === Ml || n === Pl) throw n;
                var o = t(29, n, null, e.mode);
                return ((o.lanes = i), (o.return = e), o);
              }
            };
          }
          function st() {
            for (var e = Hl, t = (Ul = Hl = 0); t < e; ) {
              var n = Vl[t];
              Vl[t++] = null;
              var r = Vl[t];
              Vl[t++] = null;
              var i = Vl[t];
              Vl[t++] = null;
              var a = Vl[t];
              if (((Vl[t++] = null), r !== null && i !== null)) {
                var o = r.pending;
                (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
                  (r.pending = i));
              }
              a !== 0 && dt(n, i, a);
            }
          }
          function ct(e, t, n, r) {
            ((Vl[Hl++] = e),
              (Vl[Hl++] = t),
              (Vl[Hl++] = n),
              (Vl[Hl++] = r),
              (Ul |= r),
              (e.lanes |= r),
              (e = e.alternate),
              e !== null && (e.lanes |= r));
          }
          function lt(e, t, n, r) {
            return (ct(e, t, n, r), ft(e));
          }
          function ut(e, t) {
            return (ct(e, null, null, t), ft(e));
          }
          function dt(e, t, n) {
            e.lanes |= n;
            var r = e.alternate;
            r !== null && (r.lanes |= n);
            for (var i = !1, a = e.return; a !== null; )
              ((a.childLanes |= n),
                (r = a.alternate),
                r !== null && (r.childLanes |= n),
                a.tag === 22 &&
                  ((e = a.stateNode),
                  e === null || e._visibility & 1 || (i = !0)),
                (e = a),
                (a = a.return));
            return e.tag === 3
              ? ((a = e.stateNode),
                i &&
                  t !== null &&
                  ((i = 31 - Tc(n)),
                  (e = a.hiddenUpdates),
                  (r = e[i]),
                  r === null ? (e[i] = [t]) : r.push(t),
                  (t.lane = n | 536870912)),
                a)
              : null;
          }
          function ft(e) {
            if (50 < Xu) throw ((Xu = 0), (Zu = null), Error(r(185)));
            for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
            return e.tag === 3 ? e.stateNode : null;
          }
          function pt(e) {
            e.updateQueue = {
              baseState: e.memoizedState,
              firstBaseUpdate: null,
              lastBaseUpdate: null,
              shared: { pending: null, lanes: 0, hiddenCallbacks: null },
              callbacks: null,
            };
          }
          function mt(e, t) {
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
          function ht(e) {
            return {
              lane: e,
              tag: 0,
              payload: null,
              callback: null,
              next: null,
            };
          }
          function gt(e, t, n) {
            var r = e.updateQueue;
            if (r === null) return null;
            if (((r = r.shared), q & 2)) {
              var i = r.pending;
              return (
                i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
                (r.pending = t),
                (t = ft(e)),
                dt(e, null, n),
                t
              );
            }
            return (ct(e, r, t, n), ft(e));
          }
          function _t(e, t, n) {
            if (
              ((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))
            ) {
              var r = t.lanes;
              ((r &= e.pendingLanes), (n |= r), (t.lanes = n), ne(e, n));
            }
          }
          function vt(e, t) {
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
          function yt() {
            if (Gl) {
              var e = kl;
              if (e !== null) throw e;
            }
          }
          function bt(e, t, n, r) {
            Gl = !1;
            var i = e.updateQueue;
            Wl = !1;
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
                if (p ? (X & f) === f : (r & f) === f) {
                  (f !== 0 && f === Ol && (Gl = !0),
                    u !== null &&
                      (u = u.next =
                        {
                          lane: 0,
                          tag: s.tag,
                          payload: s.payload,
                          callback: null,
                          next: null,
                        }));
                  e: {
                    var m = e,
                      h = s;
                    f = t;
                    var g = n;
                    switch (h.tag) {
                      case 1:
                        if (((m = h.payload), typeof m == `function`)) {
                          d = m.call(g, d, f);
                          break e;
                        }
                        d = m;
                        break e;
                      case 3:
                        m.flags = (m.flags & -65537) | 128;
                      case 0:
                        if (
                          ((m = h.payload),
                          (f = typeof m == `function` ? m.call(g, d, f) : m),
                          f == null)
                        )
                          break e;
                        d = za({}, d, f);
                        break e;
                      case 2:
                        Wl = !0;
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
                (ju |= o),
                (e.lanes = o),
                (e.memoizedState = d));
            }
          }
          function xt(e, t) {
            if (typeof e != `function`) throw Error(r(191, e));
            e.call(t);
          }
          function St(e, t) {
            var n = e.callbacks;
            if (n !== null)
              for (e.callbacks = null, e = 0; e < n.length; e++) xt(n[e], t);
          }
          function Ct(e, t) {
            ((e = Au), p(ql, e), p(Kl, t), (Au = e | t.baseLanes));
          }
          function wt() {
            (p(ql, Au), p(Kl, Kl.current));
          }
          function Tt() {
            ((Au = ql.current), f(Kl), f(ql));
          }
          function Et(e) {
            var t = e.alternate;
            (p(B, B.current & 1),
              p(Jl, e),
              Yl === null &&
                (t === null ||
                  Kl.current !== null ||
                  t.memoizedState !== null) &&
                (Yl = e));
          }
          function Dt(e) {
            (p(B, B.current), p(Jl, e), Yl === null && (Yl = e));
          }
          function Ot(e) {
            e.tag === 22
              ? (p(B, B.current), p(Jl, e), Yl === null && (Yl = e))
              : kt();
          }
          function kt() {
            (p(B, B.current), p(Jl, Jl.current));
          }
          function At(e) {
            (f(Jl), Yl === e && (Yl = null), f(B));
          }
          function jt(e) {
            for (var t = e; t !== null; ) {
              if (t.tag === 13) {
                var n = t.memoizedState;
                if (
                  n !== null &&
                  ((n = n.dehydrated), n === null || bs(n) || xs(n))
                )
                  return t;
              } else if (
                t.tag === 19 &&
                (t.memoizedProps.revealOrder === `forwards` ||
                  t.memoizedProps.revealOrder === `backwards` ||
                  t.memoizedProps.revealOrder === `unstable_legacy-backwards` ||
                  t.memoizedProps.revealOrder === `together`)
              ) {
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
          function O() {
            throw Error(r(321));
          }
          function Pt(e, t) {
            if (t === null) return !1;
            for (var n = 0; n < t.length && n < e.length; n++)
              if (!Wc(e[n], t[n])) return !1;
            return !0;
          }
          function Ft(e, t, n, r, i, a) {
            return (
              (Xl = a),
              (V = t),
              (t.memoizedState = null),
              (t.updateQueue = null),
              (t.lanes = 0),
              (I.H = e === null || e.memoizedState === null ? au : ou),
              ($l = !1),
              (a = n(r, i)),
              ($l = !1),
              Ql && (a = Lt(t, n, r, i)),
              It(e),
              a
            );
          }
          function It(e) {
            I.H = iu;
            var t = H !== null && H.next !== null;
            if (
              ((Xl = 0),
              (U = H = V = null),
              (Zl = !1),
              (tu = 0),
              (nu = null),
              t)
            )
              throw Error(r(300));
            e === null ||
              W ||
              ((e = e.dependencies), e !== null && ke(e) && (W = !0));
          }
          function Lt(e, t, n, i) {
            V = e;
            var a = 0;
            do {
              if ((Ql && (nu = null), (tu = 0), (Ql = !1), 25 <= a))
                throw Error(r(301));
              if (((a += 1), (U = H = null), e.updateQueue != null)) {
                var o = e.updateQueue;
                ((o.lastEffect = null),
                  (o.events = null),
                  (o.stores = null),
                  o.memoCache != null && (o.memoCache.index = 0));
              }
              ((I.H = su), (o = t(n, i)));
            } while (Ql);
            return o;
          }
          function Rt() {
            var e = I.H,
              t = e.useState()[0];
            return (
              (t = typeof t.then == `function` ? Ut(t) : t),
              (e = e.useState()[0]),
              (H === null ? null : H.memoizedState) !== e && (V.flags |= 1024),
              t
            );
          }
          function zt() {
            var e = eu !== 0;
            return ((eu = 0), e);
          }
          function k(e, t, n) {
            ((t.updateQueue = e.updateQueue),
              (t.flags &= -2053),
              (e.lanes &= ~n));
          }
          function Bt(e) {
            if (Zl) {
              for (e = e.memoizedState; e !== null; ) {
                var t = e.queue;
                (t !== null && (t.pending = null), (e = e.next));
              }
              Zl = !1;
            }
            ((Xl = 0),
              (U = H = V = null),
              (Ql = !1),
              (tu = eu = 0),
              (nu = null));
          }
          function Vt() {
            var e = {
              memoizedState: null,
              baseState: null,
              baseQueue: null,
              queue: null,
              next: null,
            };
            return (
              U === null ? (V.memoizedState = U = e) : (U = U.next = e),
              U
            );
          }
          function A() {
            if (H === null) {
              var e = V.alternate;
              e = e === null ? null : e.memoizedState;
            } else e = H.next;
            var t = U === null ? V.memoizedState : U.next;
            if (t !== null) ((U = t), (H = e));
            else {
              if (e === null)
                throw V.alternate === null ? Error(r(467)) : Error(r(310));
              ((H = e),
                (e = {
                  memoizedState: H.memoizedState,
                  baseState: H.baseState,
                  baseQueue: H.baseQueue,
                  queue: H.queue,
                  next: null,
                }),
                U === null ? (V.memoizedState = U = e) : (U = U.next = e));
            }
            return U;
          }
          function Ht() {
            return {
              lastEffect: null,
              events: null,
              stores: null,
              memoCache: null,
            };
          }
          function Ut(e) {
            var t = tu;
            return (
              (tu += 1),
              nu === null && (nu = []),
              (e = $e(nu, e, t)),
              (t = V),
              (U === null ? t.memoizedState : U.next) === null &&
                ((t = t.alternate),
                (I.H = t === null || t.memoizedState === null ? au : ou)),
              e
            );
          }
          function Wt(e) {
            if (typeof e == `object` && e) {
              if (typeof e.then == `function`) return Ut(e);
              if (e.$$typeof === qa) return D(e);
            }
            throw Error(r(438, String(e)));
          }
          function Gt(e) {
            var t = null,
              n = V.updateQueue;
            if ((n !== null && (t = n.memoCache), t == null)) {
              var r = V.alternate;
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
              n === null && ((n = Ht()), (V.updateQueue = n)),
              (n.memoCache = t),
              (n = t.data[t.index]),
              n === void 0)
            )
              for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = eo;
            return (t.index++, n);
          }
          function Kt(e, t) {
            return typeof t == `function` ? t(e) : t;
          }
          function qt(e) {
            return Jt(A(), H, e);
          }
          function Jt(e, t, n) {
            var i = e.queue;
            if (i === null) throw Error(r(311));
            i.lastRenderedReducer = n;
            var a = e.baseQueue,
              o = i.pending;
            if (o !== null) {
              if (a !== null) {
                var s = a.next;
                ((a.next = o.next), (o.next = s));
              }
              ((t.baseQueue = a = o), (i.pending = null));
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
                if (f === u.lane ? (Xl & f) === f : (X & f) === f) {
                  var p = u.revertLane;
                  if (p === 0)
                    (l !== null &&
                      (l = l.next =
                        {
                          lane: 0,
                          revertLane: 0,
                          gesture: null,
                          action: u.action,
                          hasEagerState: u.hasEagerState,
                          eagerState: u.eagerState,
                          next: null,
                        }),
                      f === Ol && (d = !0));
                  else if ((Xl & p) === p) {
                    ((u = u.next), p === Ol && (d = !0));
                    continue;
                  } else
                    ((f = {
                      lane: 0,
                      revertLane: u.revertLane,
                      gesture: null,
                      action: u.action,
                      hasEagerState: u.hasEagerState,
                      eagerState: u.eagerState,
                      next: null,
                    }),
                      l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                      (V.lanes |= p),
                      (ju |= p));
                  ((f = u.action),
                    $l && n(o, f),
                    (o = u.hasEagerState ? u.eagerState : n(o, f)));
                } else
                  ((p = {
                    lane: f,
                    revertLane: u.revertLane,
                    gesture: u.gesture,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                    l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
                    (V.lanes |= f),
                    (ju |= f));
                u = u.next;
              } while (u !== null && u !== t);
              if (
                (l === null ? (s = o) : (l.next = c),
                !Wc(o, e.memoizedState) &&
                  ((W = !0), d && ((n = kl), n !== null)))
              )
                throw n;
              ((e.memoizedState = o),
                (e.baseState = s),
                (e.baseQueue = l),
                (i.lastRenderedState = o));
            }
            return (a === null && (i.lanes = 0), [e.memoizedState, i.dispatch]);
          }
          function Yt(e) {
            var t = A(),
              n = t.queue;
            if (n === null) throw Error(r(311));
            n.lastRenderedReducer = e;
            var i = n.dispatch,
              a = n.pending,
              o = t.memoizedState;
            if (a !== null) {
              n.pending = null;
              var s = (a = a.next);
              do ((o = e(o, s.action)), (s = s.next));
              while (s !== a);
              (Wc(o, t.memoizedState) || (W = !0),
                (t.memoizedState = o),
                t.baseQueue === null && (t.baseState = o),
                (n.lastRenderedState = o));
            }
            return [o, i];
          }
          function Xt(e, t, n) {
            var i = V,
              a = A(),
              o = R;
            if (o) {
              if (n === void 0) throw Error(r(407));
              n = n();
            } else n = t();
            var s = !Wc((H || a).memoizedState, n);
            if (
              (s && ((a.memoizedState = n), (W = !0)),
              (a = a.queue),
              Sn($t.bind(null, i, a, e), [e]),
              a.getSnapshot !== t ||
                s ||
                (U !== null && U.memoizedState.tag & 1))
            ) {
              if (
                ((i.flags |= 2048),
                _n(9, { destroy: void 0 }, Qt.bind(null, i, a, n, t), null),
                J === null)
              )
                throw Error(r(349));
              o || Xl & 127 || Zt(i, t, n);
            }
            return n;
          }
          function Zt(e, t, n) {
            ((e.flags |= 16384),
              (e = { getSnapshot: t, value: n }),
              (t = V.updateQueue),
              t === null
                ? ((t = Ht()), (V.updateQueue = t), (t.stores = [e]))
                : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
          }
          function Qt(e, t, n, r) {
            ((t.value = n), (t.getSnapshot = r), en(t) && tn(e));
          }
          function $t(e, t, n) {
            return n(function () {
              en(t) && tn(e);
            });
          }
          function en(e) {
            var t = e.getSnapshot;
            e = e.value;
            try {
              var n = t();
              return !Wc(e, n);
            } catch {
              return !0;
            }
          }
          function tn(e) {
            var t = ut(e, 2);
            t !== null && zi(t, e, 2);
          }
          function nn(e) {
            var t = Vt();
            if (typeof e == `function`) {
              var n = e;
              if (((e = n()), $l)) {
                S(!0);
                try {
                  n();
                } finally {
                  S(!1);
                }
              }
            }
            return (
              (t.memoizedState = t.baseState = e),
              (t.queue = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Kt,
                lastRenderedState: e,
              }),
              t
            );
          }
          function rn(e, t, n, r) {
            return (
              (e.baseState = n),
              Jt(e, H, typeof r == `function` ? r : Kt)
            );
          }
          function an(e, t, n, i, a) {
            if (Wn(e)) throw Error(r(485));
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
              (I.T === null ? (o.isTransition = !1) : n(!0),
                i(o),
                (n = t.pending),
                n === null
                  ? ((o.next = t.pending = o), on(t, o))
                  : ((o.next = n.next), (t.pending = n.next = o)));
            }
          }
          function on(e, t) {
            var n = t.action,
              r = t.payload,
              i = e.state;
            if (t.isTransition) {
              var a = I.T,
                o = {};
              I.T = o;
              try {
                var s = n(i, r),
                  c = I.S;
                (c !== null && c(o, s), sn(e, t, s));
              } catch (n) {
                ln(e, t, n);
              } finally {
                (a !== null && o.types !== null && (a.types = o.types),
                  (I.T = a));
              }
            } else
              try {
                ((a = n(i, r)), sn(e, t, a));
              } catch (n) {
                ln(e, t, n);
              }
          }
          function sn(e, t, n) {
            typeof n == `object` && n && typeof n.then == `function`
              ? n.then(
                  function (n) {
                    cn(e, t, n);
                  },
                  function (n) {
                    return ln(e, t, n);
                  },
                )
              : cn(e, t, n);
          }
          function cn(e, t, n) {
            ((t.status = `fulfilled`),
              (t.value = n),
              un(t),
              (e.state = n),
              (t = e.pending),
              t !== null &&
                ((n = t.next),
                n === t
                  ? (e.pending = null)
                  : ((n = n.next), (t.next = n), on(e, n))));
          }
          function ln(e, t, n) {
            var r = e.pending;
            if (((e.pending = null), r !== null)) {
              r = r.next;
              do ((t.status = `rejected`), (t.reason = n), un(t), (t = t.next));
              while (t !== r);
            }
            e.action = null;
          }
          function un(e) {
            e = e.listeners;
            for (var t = 0; t < e.length; t++) (0, e[t])();
          }
          function dn(e, t) {
            return t;
          }
          function fn(e, t) {
            if (R) {
              var n = J.formState;
              if (n !== null) {
                e: {
                  var r = V;
                  if (R) {
                    if (L) {
                      var i = ws(L, fl);
                      if (i) {
                        ((L = Es(i)), (r = Ts(i)));
                        break e;
                      }
                    }
                    _e(r);
                  }
                  r = !1;
                }
                r && (t = n[0]);
              }
            }
            ((n = Vt()),
              (n.memoizedState = n.baseState = t),
              (r = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: dn,
                lastRenderedState: t,
              }),
              (n.queue = r),
              (n = Vn.bind(null, V, r)),
              (r.dispatch = n),
              (r = nn(!1)));
            var a = Un.bind(null, V, !1, r.queue);
            return (
              (r = Vt()),
              (i = { state: t, dispatch: null, action: e, pending: null }),
              (r.queue = i),
              (n = an.bind(null, V, i, a, n)),
              (i.dispatch = n),
              (r.memoizedState = e),
              [t, n, !1]
            );
          }
          function pn(e) {
            return mn(A(), H, e);
          }
          function mn(e, t, n) {
            if (
              ((t = Jt(e, t, dn)[0]),
              (e = qt(Kt)[0]),
              typeof t == `object` && t && typeof t.then == `function`)
            )
              try {
                var r = Ut(t);
              } catch (e) {
                throw e === Ml ? Pl : e;
              }
            else r = t;
            t = A();
            var i = t.queue,
              a = i.dispatch;
            return (
              n !== t.memoizedState &&
                ((V.flags |= 2048),
                _n(9, { destroy: void 0 }, hn.bind(null, i, n), null)),
              [r, a, e]
            );
          }
          function hn(e, t) {
            e.action = t;
          }
          function gn(e) {
            var t = A(),
              n = H;
            if (n !== null) return mn(t, n, e);
            (A(), (t = t.memoizedState), (n = A()));
            var r = n.queue.dispatch;
            return ((n.memoizedState = e), [t, r, !1]);
          }
          function _n(e, t, n, r) {
            return (
              (e = { tag: e, create: n, deps: r, inst: t, next: null }),
              (t = V.updateQueue),
              t === null && ((t = Ht()), (V.updateQueue = t)),
              (n = t.lastEffect),
              n === null
                ? (t.lastEffect = e.next = e)
                : ((r = n.next),
                  (n.next = e),
                  (e.next = r),
                  (t.lastEffect = e)),
              e
            );
          }
          function vn() {
            return A().memoizedState;
          }
          function yn(e, t, n, r) {
            var i = Vt();
            ((V.flags |= e),
              (i.memoizedState = _n(
                1 | t,
                { destroy: void 0 },
                n,
                r === void 0 ? null : r,
              )));
          }
          function bn(e, t, n, r) {
            var i = A();
            r = r === void 0 ? null : r;
            var a = i.memoizedState.inst;
            H !== null && r !== null && Pt(r, H.memoizedState.deps)
              ? (i.memoizedState = _n(t, a, n, r))
              : ((V.flags |= e), (i.memoizedState = _n(1 | t, a, n, r)));
          }
          function xn(e, t) {
            yn(8390656, 8, e, t);
          }
          function Sn(e, t) {
            bn(2048, 8, e, t);
          }
          function Cn(e) {
            V.flags |= 4;
            var t = V.updateQueue;
            if (t === null) ((t = Ht()), (V.updateQueue = t), (t.events = [e]));
            else {
              var n = t.events;
              n === null ? (t.events = [e]) : n.push(e);
            }
          }
          function wn(e) {
            var t = A().memoizedState;
            return (
              Cn({ ref: t, nextImpl: e }),
              function () {
                if (q & 2) throw Error(r(440));
                return t.impl.apply(void 0, arguments);
              }
            );
          }
          function Tn(e, t) {
            return bn(4, 2, e, t);
          }
          function En(e, t) {
            return bn(4, 4, e, t);
          }
          function Dn(e, t) {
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
          function On(e, t, n) {
            ((n = n == null ? null : n.concat([e])),
              bn(4, 4, Dn.bind(null, t, e), n));
          }
          function kn() {}
          function An(e, t) {
            var n = A();
            t = t === void 0 ? null : t;
            var r = n.memoizedState;
            return t !== null && Pt(t, r[1])
              ? r[0]
              : ((n.memoizedState = [e, t]), e);
          }
          function jn(e, t) {
            var n = A();
            t = t === void 0 ? null : t;
            var r = n.memoizedState;
            if (t !== null && Pt(t, r[1])) return r[0];
            if (((r = e()), $l)) {
              S(!0);
              try {
                e();
              } finally {
                S(!1);
              }
            }
            return ((n.memoizedState = [r, t]), r);
          }
          function Mn(e, t, n) {
            return n === void 0 || (Xl & 1073741824 && !(X & 261930))
              ? (e.memoizedState = t)
              : ((e.memoizedState = n),
                (e = Ri()),
                (V.lanes |= e),
                (ju |= e),
                n);
          }
          function Nn(e, t, n, r) {
            return Wc(n, t)
              ? n
              : Kl.current === null
                ? !(Xl & 42) || (Xl & 1073741824 && !(X & 261930))
                  ? ((W = !0), (e.memoizedState = n))
                  : ((e = Ri()), (V.lanes |= e), (ju |= e), t)
                : ((e = Mn(e, n, r)), Wc(e, t) || (W = !0), e);
          }
          function Pn(e, t, n, r, i) {
            var a = Oo();
            Do(a !== 0 && 8 > a ? a : 8);
            var o = I.T,
              s = {};
            ((I.T = s), Un(e, !1, t, n));
            try {
              var c = i(),
                l = I.S;
              (l !== null && l(s, c),
                typeof c == `object` && c && typeof c.then == `function`
                  ? Hn(e, t, qe(c, r), Li(e))
                  : Hn(e, t, r, Li(e)));
            } catch (n) {
              Hn(
                e,
                t,
                { then: function () {}, status: `rejected`, reason: n },
                Li(),
              );
            } finally {
              (Do(a),
                o !== null && s.types !== null && (o.types = s.types),
                (I.T = o));
            }
          }
          function Fn(e) {
            var t = e.memoizedState;
            if (t !== null) return t;
            t = {
              memoizedState: zo,
              baseState: zo,
              baseQueue: null,
              queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Kt,
                lastRenderedState: zo,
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
                  lastRenderedReducer: Kt,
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
          function In() {
            return D(Bo);
          }
          function Ln() {
            return A().memoizedState;
          }
          function Rn() {
            return A().memoizedState;
          }
          function zn(e) {
            for (var t = e.return; t !== null; ) {
              switch (t.tag) {
                case 24:
                case 3:
                  var n = Li();
                  e = ht(n);
                  var r = gt(t, e, n);
                  (r !== null && (zi(r, t, n), _t(r, t, n)),
                    (t = { cache: Ne() }),
                    (e.payload = t));
                  return;
              }
              t = t.return;
            }
          }
          function Bn(e, t, n) {
            var r = Li();
            ((n = {
              lane: r,
              revertLane: 0,
              gesture: null,
              action: n,
              hasEagerState: !1,
              eagerState: null,
              next: null,
            }),
              Wn(e)
                ? Gn(t, n)
                : ((n = lt(e, t, n, r)),
                  n !== null && (zi(n, e, r), Kn(n, t, r))));
          }
          function Vn(e, t, n) {
            Hn(e, t, n, Li());
          }
          function Hn(e, t, n, r) {
            var i = {
              lane: r,
              revertLane: 0,
              gesture: null,
              action: n,
              hasEagerState: !1,
              eagerState: null,
              next: null,
            };
            if (Wn(e)) Gn(t, i);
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
                  if (((i.hasEagerState = !0), (i.eagerState = s), Wc(s, o)))
                    return (ct(e, t, i, 0), J === null && st(), !1);
                } catch {}
              if (((n = lt(e, t, i, r)), n !== null))
                return (zi(n, e, r), Kn(n, t, r), !0);
            }
            return !1;
          }
          function Un(e, t, n, i) {
            if (
              ((i = {
                lane: 2,
                revertLane: We(),
                gesture: null,
                action: i,
                hasEagerState: !1,
                eagerState: null,
                next: null,
              }),
              Wn(e))
            ) {
              if (t) throw Error(r(479));
            } else ((t = lt(e, n, i, 2)), t !== null && zi(t, e, 2));
          }
          function Wn(e) {
            var t = e.alternate;
            return e === V || (t !== null && t === V);
          }
          function Gn(e, t) {
            Ql = Zl = !0;
            var n = e.pending;
            (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
              (e.pending = t));
          }
          function Kn(e, t, n) {
            if (n & 4194048) {
              var r = t.lanes;
              ((r &= e.pendingLanes), (n |= r), (t.lanes = n), ne(e, n));
            }
          }
          function qn(e, t, n, r) {
            ((t = e.memoizedState),
              (n = n(r, t)),
              (n = n == null ? t : za({}, t, n)),
              (e.memoizedState = n),
              e.lanes === 0 && (e.updateQueue.baseState = n));
          }
          function Jn(e, t, n, r, i, a, o) {
            return (
              (e = e.stateNode),
              typeof e.shouldComponentUpdate == `function`
                ? e.shouldComponentUpdate(r, a, o)
                : t.prototype && t.prototype.isPureReactComponent
                  ? !Ze(n, r) || !Ze(i, a)
                  : !0
            );
          }
          function Yn(e, t, n, r) {
            ((e = t.state),
              typeof t.componentWillReceiveProps == `function` &&
                t.componentWillReceiveProps(n, r),
              typeof t.UNSAFE_componentWillReceiveProps == `function` &&
                t.UNSAFE_componentWillReceiveProps(n, r),
              t.state !== e && cu.enqueueReplaceState(t, t.state, null));
          }
          function Xn(e, t) {
            var n = t;
            if (`ref` in t)
              for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
            if ((e = e.defaultProps))
              for (var i in (n === t && (n = za({}, n)), e))
                n[i] === void 0 && (n[i] = e[i]);
            return n;
          }
          function Zn(e, t) {
            try {
              var n = e.onUncaughtError;
              n(t.value, { componentStack: t.stack });
            } catch (e) {
              setTimeout(function () {
                throw e;
              });
            }
          }
          function Qn(e, t, n) {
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
          function $n(e, t, n) {
            return (
              (n = ht(n)),
              (n.tag = 3),
              (n.payload = { element: null }),
              (n.callback = function () {
                Zn(e, t);
              }),
              n
            );
          }
          function er(e) {
            return ((e = ht(e)), (e.tag = 3), e);
          }
          function tr(e, t, n, r) {
            var i = n.type.getDerivedStateFromError;
            if (typeof i == `function`) {
              var a = r.value;
              ((e.payload = function () {
                return i(a);
              }),
                (e.callback = function () {
                  Qn(t, n, r);
                }));
            }
            var o = n.stateNode;
            o !== null &&
              typeof o.componentDidCatch == `function` &&
              (e.callback = function () {
                (Qn(t, n, r),
                  typeof i != `function` &&
                    (Uu === null ? (Uu = new Set([this])) : Uu.add(this)));
                var e = r.stack;
                this.componentDidCatch(r.value, {
                  componentStack: e === null ? `` : e,
                });
              });
          }
          function j(e, t, n, i, a) {
            if (
              ((n.flags |= 32768),
              typeof i == `object` && i && typeof i.then == `function`)
            ) {
              if (
                ((t = n.alternate),
                t !== null && Oe(t, n, a, !0),
                (n = Jl.current),
                n !== null)
              ) {
                switch (n.tag) {
                  case 31:
                  case 13:
                    return (
                      Yl === null
                        ? Zi()
                        : n.alternate === null && Q === 0 && (Q = 3),
                      (n.flags &= -257),
                      (n.flags |= 65536),
                      (n.lanes = a),
                      i === Fl
                        ? (n.flags |= 16384)
                        : ((t = n.updateQueue),
                          t === null
                            ? (n.updateQueue = new Set([i]))
                            : t.add(i),
                          ha(e, i, a)),
                      !1
                    );
                  case 22:
                    return (
                      (n.flags |= 65536),
                      i === Fl
                        ? (n.flags |= 16384)
                        : ((t = n.updateQueue),
                          t === null
                            ? ((t = {
                                transitions: null,
                                markerInstances: null,
                                retryQueue: new Set([i]),
                              }),
                              (n.updateQueue = t))
                            : ((n = t.retryQueue),
                              n === null
                                ? (t.retryQueue = new Set([i]))
                                : n.add(i)),
                          ha(e, i, a)),
                      !1
                    );
                }
                throw Error(r(435, n.tag));
              }
              return (ha(e, i, a), Zi(), !1);
            }
            if (R)
              return (
                (t = Jl.current),
                t === null
                  ? (i !== pl &&
                      ((t = Error(r(423), { cause: i })), Ce(E(t, n))),
                    (e = e.current.alternate),
                    (e.flags |= 65536),
                    (a &= -a),
                    (e.lanes |= a),
                    (i = E(i, n)),
                    (a = $n(e.stateNode, i, a)),
                    vt(e, a),
                    Q !== 4 && (Q = 2))
                  : (!(t.flags & 65536) && (t.flags |= 256),
                    (t.flags |= 65536),
                    (t.lanes = a),
                    i !== pl &&
                      ((e = Error(r(422), { cause: i })), Ce(E(e, n)))),
                !1
              );
            var o = Error(r(520), { cause: i });
            if (
              ((o = E(o, n)),
              Iu === null ? (Iu = [o]) : Iu.push(o),
              Q !== 4 && (Q = 2),
              t === null)
            )
              return !0;
            ((i = E(i, n)), (n = t));
            do {
              switch (n.tag) {
                case 3:
                  return (
                    (n.flags |= 65536),
                    (e = a & -a),
                    (n.lanes |= e),
                    (e = $n(n.stateNode, i, e)),
                    vt(n, e),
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
                          (Uu === null || !Uu.has(o)))))
                  )
                    return (
                      (n.flags |= 65536),
                      (a &= -a),
                      (n.lanes |= a),
                      (a = er(a)),
                      tr(a, e, n, i),
                      vt(n, a),
                      !1
                    );
              }
              n = n.return;
            } while (n !== null);
            return !1;
          }
          function M(e, t, n, r) {
            t.child = e === null ? Bl(t, null, n, r) : zl(t, e.child, n, r);
          }
          function nr(e, t, n, r, i) {
            n = n.render;
            var a = t.ref;
            if (`ref` in r) {
              var o = {};
              for (var s in r) s !== `ref` && (o[s] = r[s]);
            } else o = r;
            return (
              Ae(t),
              (r = Ft(e, t, n, o, a, i)),
              (s = zt()),
              e !== null && !W
                ? (k(e, t, i), Tr(e, t, i))
                : (R && s && ue(t), (t.flags |= 1), M(e, t, r, i), t.child)
            );
          }
          function rr(e, t, n, r, i) {
            if (e === null) {
              var a = n.type;
              return typeof a == `function` &&
                !Sa(a) &&
                a.defaultProps === void 0 &&
                n.compare === null
                ? ((t.tag = 15), (t.type = a), ir(e, t, a, r, i))
                : ((e = Ta(n.type, null, r, t, t.mode, i)),
                  (e.ref = t.ref),
                  (e.return = t),
                  (t.child = e));
            }
            if (((a = e.child), !Er(e, i))) {
              var o = a.memoizedProps;
              if (
                ((n = n.compare),
                (n = n === null ? Ze : n),
                n(o, r) && e.ref === t.ref)
              )
                return Tr(e, t, i);
            }
            return (
              (t.flags |= 1),
              (e = Ca(a, r)),
              (e.ref = t.ref),
              (e.return = t),
              (t.child = e)
            );
          }
          function ir(e, t, n, r, i) {
            if (e !== null) {
              var a = e.memoizedProps;
              if (Ze(a, r) && e.ref === t.ref) {
                if (((W = !1), (t.pendingProps = r = a), Er(e, i)))
                  e.flags & 131072 && (W = !0);
                else return ((t.lanes = e.lanes), Tr(e, t, i));
              }
            }
            return fr(e, t, n, r, i);
          }
          function ar(e, t, n, r) {
            var i = r.children,
              a = e === null ? null : e.memoizedState;
            if (
              (e === null &&
                t.stateNode === null &&
                (t.stateNode = {
                  _visibility: 1,
                  _pendingMarkers: null,
                  _retryCache: null,
                  _transitions: null,
                }),
              r.mode === `hidden`)
            ) {
              if (t.flags & 128) {
                if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
                  for (r = t.child = e.child, i = 0; r !== null; )
                    ((i = i | r.lanes | r.childLanes), (r = r.sibling));
                  r = i & ~a;
                } else ((r = 0), (t.child = null));
                return sr(e, t, a, n, r);
              }
              if (n & 536870912)
                ((t.memoizedState = { baseLanes: 0, cachePool: null }),
                  e !== null && Ye(t, a === null ? null : a.cachePool),
                  a === null ? wt() : Ct(t, a),
                  Ot(t));
              else
                return (
                  (r = t.lanes = 536870912),
                  sr(e, t, a === null ? n : a.baseLanes | n, n, r)
                );
            } else
              a === null
                ? (e !== null && Ye(t, null), wt(), kt())
                : (Ye(t, a.cachePool),
                  Ct(t, a),
                  kt(),
                  (t.memoizedState = null));
            return (M(e, t, i, n), t.child);
          }
          function or(e, t) {
            return (
              (e !== null && e.tag === 22) ||
                t.stateNode !== null ||
                (t.stateNode = {
                  _visibility: 1,
                  _pendingMarkers: null,
                  _retryCache: null,
                  _transitions: null,
                }),
              t.sibling
            );
          }
          function sr(e, t, n, r, i) {
            var a = Je();
            return (
              (a =
                a === null
                  ? null
                  : {
                      parent: xo ? z._currentValue : z._currentValue2,
                      pool: a,
                    }),
              (t.memoizedState = { baseLanes: n, cachePool: a }),
              e !== null && Ye(t, null),
              wt(),
              Ot(t),
              e !== null && Oe(e, t, r, !0),
              (t.childLanes = i),
              null
            );
          }
          function cr(e, t) {
            return (
              (t = br({ mode: t.mode, children: t.children }, e.mode)),
              (t.ref = e.ref),
              (e.child = t),
              (t.return = e),
              t
            );
          }
          function lr(e, t, n) {
            return (
              zl(t, e.child, null, n),
              (e = cr(t, t.pendingProps)),
              (e.flags |= 2),
              At(t),
              (t.memoizedState = null),
              e
            );
          }
          function ur(e, t, n) {
            var i = t.pendingProps,
              a = !!(t.flags & 128);
            if (((t.flags &= -129), e === null)) {
              if (R) {
                if (i.mode === `hidden`)
                  return ((e = cr(t, i)), (t.lanes = 536870912), or(null, e));
                if (
                  (Dt(t),
                  (e = L)
                    ? ((e = Fs(e, fl)),
                      e !== null &&
                        ((t.memoizedState = {
                          dehydrated: e,
                          treeContext:
                            rl === null ? null : { id: il, overflow: al },
                          retryLane: 536870912,
                          hydrationErrors: null,
                        }),
                        (n = Oa(e)),
                        (n.return = t),
                        (t.child = n),
                        (ul = t),
                        (L = null)))
                    : (e = null),
                  e === null)
                )
                  throw _e(t);
                return ((t.lanes = 536870912), null);
              }
              return cr(t, i);
            }
            var o = e.memoizedState;
            if (o !== null) {
              var s = o.dehydrated;
              if ((Dt(t), a)) {
                if (t.flags & 256) ((t.flags &= -257), (t = lr(e, t, n)));
                else if (t.memoizedState !== null)
                  ((t.child = e.child), (t.flags |= 128), (t = null));
                else throw Error(r(558));
              } else if (
                (W || Oe(e, t, n, !1), (a = (n & e.childLanes) !== 0), W || a)
              ) {
                if (
                  ((i = J),
                  i !== null && ((s = re(i, n)), s !== 0 && s !== o.retryLane))
                )
                  throw ((o.retryLane = s), ut(e, s), zi(i, e, s), lu);
                (Zi(), (t = lr(e, t, n)));
              } else
                ((e = o.treeContext),
                  wo &&
                    ((L = As(s)),
                    (ul = t),
                    (R = !0),
                    (dl = null),
                    (fl = !1),
                    e !== null && fe(t, e)),
                  (t = cr(t, i)),
                  (t.flags |= 4096));
              return t;
            }
            return (
              (e = Ca(e.child, { mode: i.mode, children: i.children })),
              (e.ref = t.ref),
              (t.child = e),
              (e.return = t),
              e
            );
          }
          function dr(e, t) {
            var n = t.ref;
            if (n === null)
              e !== null && e.ref !== null && (t.flags |= 4194816);
            else {
              if (typeof n != `function` && typeof n != `object`)
                throw Error(r(284));
              (e === null || e.ref !== n) && (t.flags |= 4194816);
            }
          }
          function fr(e, t, n, r, i) {
            return (
              Ae(t),
              (n = Ft(e, t, n, r, void 0, i)),
              (r = zt()),
              e !== null && !W
                ? (k(e, t, i), Tr(e, t, i))
                : (R && r && ue(t), (t.flags |= 1), M(e, t, n, i), t.child)
            );
          }
          function pr(e, t, n, r, i, a) {
            return (
              Ae(t),
              (t.updateQueue = null),
              (n = Lt(t, r, n, i)),
              It(e),
              (r = zt()),
              e !== null && !W
                ? (k(e, t, a), Tr(e, t, a))
                : (R && r && ue(t), (t.flags |= 1), M(e, t, n, a), t.child)
            );
          }
          function mr(e, t, n, r, i) {
            if ((Ae(t), t.stateNode === null)) {
              var a = wc,
                o = n.contextType;
              (typeof o == `object` && o && (a = D(o)),
                (a = new n(r, a)),
                (t.memoizedState =
                  a.state !== null && a.state !== void 0 ? a.state : null),
                (a.updater = cu),
                (t.stateNode = a),
                (a._reactInternals = t),
                (a = t.stateNode),
                (a.props = r),
                (a.state = t.memoizedState),
                (a.refs = {}),
                pt(t),
                (o = n.contextType),
                (a.context = typeof o == `object` && o ? D(o) : wc),
                (a.state = t.memoizedState),
                (o = n.getDerivedStateFromProps),
                typeof o == `function` &&
                  (qn(t, n, o, r), (a.state = t.memoizedState)),
                typeof n.getDerivedStateFromProps == `function` ||
                  typeof a.getSnapshotBeforeUpdate == `function` ||
                  (typeof a.UNSAFE_componentWillMount != `function` &&
                    typeof a.componentWillMount != `function`) ||
                  ((o = a.state),
                  typeof a.componentWillMount == `function` &&
                    a.componentWillMount(),
                  typeof a.UNSAFE_componentWillMount == `function` &&
                    a.UNSAFE_componentWillMount(),
                  o !== a.state && cu.enqueueReplaceState(a, a.state, null),
                  bt(t, r, a, i),
                  yt(),
                  (a.state = t.memoizedState)),
                typeof a.componentDidMount == `function` &&
                  (t.flags |= 4194308),
                (r = !0));
            } else if (e === null) {
              a = t.stateNode;
              var s = t.memoizedProps,
                c = Xn(n, s);
              a.props = c;
              var l = a.context,
                u = n.contextType;
              ((o = wc), typeof u == `object` && u && (o = D(u)));
              var d = n.getDerivedStateFromProps;
              ((u =
                typeof d == `function` ||
                typeof a.getSnapshotBeforeUpdate == `function`),
                (s = t.pendingProps !== s),
                u ||
                  (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
                    typeof a.componentWillReceiveProps != `function`) ||
                  ((s || l !== o) && Yn(t, a, r, o)),
                (Wl = !1));
              var f = t.memoizedState;
              ((a.state = f),
                bt(t, r, a, i),
                yt(),
                (l = t.memoizedState),
                s || f !== l || Wl
                  ? (typeof d == `function` &&
                      (qn(t, n, d, r), (l = t.memoizedState)),
                    (c = Wl || Jn(t, n, c, r, f, l, o))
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
                mt(e, t),
                (o = t.memoizedProps),
                (u = Xn(n, o)),
                (a.props = u),
                (d = t.pendingProps),
                (f = a.context),
                (l = n.contextType),
                (c = wc),
                typeof l == `object` && l && (c = D(l)),
                (s = n.getDerivedStateFromProps),
                (l =
                  typeof s == `function` ||
                  typeof a.getSnapshotBeforeUpdate == `function`) ||
                  (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
                    typeof a.componentWillReceiveProps != `function`) ||
                  ((o !== d || f !== c) && Yn(t, a, r, c)),
                (Wl = !1),
                (f = t.memoizedState),
                (a.state = f),
                bt(t, r, a, i),
                yt());
              var p = t.memoizedState;
              o !== d ||
              f !== p ||
              Wl ||
              (e !== null && e.dependencies !== null && ke(e.dependencies))
                ? (typeof s == `function` &&
                    (qn(t, n, s, r), (p = t.memoizedState)),
                  (u =
                    Wl ||
                    Jn(t, n, u, r, f, p, c) ||
                    (e !== null &&
                      e.dependencies !== null &&
                      ke(e.dependencies)))
                    ? (l ||
                        (typeof a.UNSAFE_componentWillUpdate != `function` &&
                          typeof a.componentWillUpdate != `function`) ||
                        (typeof a.componentWillUpdate == `function` &&
                          a.componentWillUpdate(r, p, c),
                        typeof a.UNSAFE_componentWillUpdate == `function` &&
                          a.UNSAFE_componentWillUpdate(r, p, c)),
                      typeof a.componentDidUpdate == `function` &&
                        (t.flags |= 4),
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
              dr(e, t),
              (r = !!(t.flags & 128)),
              a || r
                ? ((a = t.stateNode),
                  (n =
                    r && typeof n.getDerivedStateFromError != `function`
                      ? null
                      : a.render()),
                  (t.flags |= 1),
                  e !== null && r
                    ? ((t.child = zl(t, e.child, null, i)),
                      (t.child = zl(t, null, n, i)))
                    : M(e, t, n, i),
                  (t.memoizedState = a.state),
                  (e = t.child))
                : (e = Tr(e, t, i)),
              e
            );
          }
          function hr(e, t, n, r) {
            return (xe(), (t.flags |= 256), M(e, t, n, r), t.child);
          }
          function gr(e) {
            return { baseLanes: e, cachePool: Xe() };
          }
          function _r(e, t, n) {
            return (
              (e = e === null ? 0 : e.childLanes & ~n),
              t && (e |= Pu),
              e
            );
          }
          function vr(e, t, n) {
            var i = t.pendingProps,
              a = !1,
              o = !!(t.flags & 128),
              s;
            if (
              ((s = o) ||
                (s =
                  e !== null && e.memoizedState === null
                    ? !1
                    : !!(B.current & 2)),
              s && ((a = !0), (t.flags &= -129)),
              (s = !!(t.flags & 32)),
              (t.flags &= -33),
              e === null)
            ) {
              if (R) {
                if (
                  (a ? Et(t) : kt(),
                  (e = L)
                    ? ((e = Is(e, fl)),
                      e !== null &&
                        ((t.memoizedState = {
                          dehydrated: e,
                          treeContext:
                            rl === null ? null : { id: il, overflow: al },
                          retryLane: 536870912,
                          hydrationErrors: null,
                        }),
                        (n = Oa(e)),
                        (n.return = t),
                        (t.child = n),
                        (ul = t),
                        (L = null)))
                    : (e = null),
                  e === null)
                )
                  throw _e(t);
                return (xs(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
              }
              var c = i.children;
              return (
                (i = i.fallback),
                a
                  ? (kt(),
                    (a = t.mode),
                    (c = br({ mode: `hidden`, children: c }, a)),
                    (i = Ea(i, a, n, null)),
                    (c.return = t),
                    (i.return = t),
                    (c.sibling = i),
                    (t.child = c),
                    (i = t.child),
                    (i.memoizedState = gr(n)),
                    (i.childLanes = _r(e, s, n)),
                    (t.memoizedState = uu),
                    or(null, i))
                  : (Et(t), yr(t, c))
              );
            }
            var l = e.memoizedState;
            if (l !== null && ((c = l.dehydrated), c !== null)) {
              if (o)
                t.flags & 256
                  ? (Et(t), (t.flags &= -257), (t = xr(e, t, n)))
                  : t.memoizedState === null
                    ? (kt(),
                      (c = i.fallback),
                      (a = t.mode),
                      (i = br({ mode: `visible`, children: i.children }, a)),
                      (c = Ea(c, a, n, null)),
                      (c.flags |= 2),
                      (i.return = t),
                      (c.return = t),
                      (i.sibling = c),
                      (t.child = i),
                      zl(t, e.child, null, n),
                      (i = t.child),
                      (i.memoizedState = gr(n)),
                      (i.childLanes = _r(e, s, n)),
                      (t.memoizedState = uu),
                      (t = or(null, i)))
                    : (kt(), (t.child = e.child), (t.flags |= 128), (t = null));
              else if ((Et(t), xs(c)))
                ((s = Ss(c).digest),
                  (i = Error(r(419))),
                  (i.stack = ``),
                  (i.digest = s),
                  Ce({ value: i, source: null, stack: null }),
                  (t = xr(e, t, n)));
              else if (
                (W || Oe(e, t, n, !1), (s = (n & e.childLanes) !== 0), W || s)
              ) {
                if (
                  ((s = J),
                  s !== null && ((i = re(s, n)), i !== 0 && i !== l.retryLane))
                )
                  throw ((l.retryLane = i), ut(e, i), zi(s, e, i), lu);
                (bs(c) || Zi(), (t = xr(e, t, n)));
              } else
                bs(c)
                  ? ((t.flags |= 192), (t.child = e.child), (t = null))
                  : ((e = l.treeContext),
                    wo &&
                      ((L = js(c)),
                      (ul = t),
                      (R = !0),
                      (dl = null),
                      (fl = !1),
                      e !== null && fe(t, e)),
                    (t = yr(t, i.children)),
                    (t.flags |= 4096));
              return t;
            }
            return a
              ? (kt(),
                (c = i.fallback),
                (a = t.mode),
                (l = e.child),
                (o = l.sibling),
                (i = Ca(l, { mode: `hidden`, children: i.children })),
                (i.subtreeFlags = l.subtreeFlags & 65011712),
                o === null
                  ? ((c = Ea(c, a, n, null)), (c.flags |= 2))
                  : (c = Ca(o, c)),
                (c.return = t),
                (i.return = t),
                (i.sibling = c),
                (t.child = i),
                or(null, i),
                (i = t.child),
                (c = e.child.memoizedState),
                c === null
                  ? (c = gr(n))
                  : ((a = c.cachePool),
                    a === null
                      ? (a = Xe())
                      : ((l = xo ? z._currentValue : z._currentValue2),
                        (a = a.parent === l ? a : { parent: l, pool: l })),
                    (c = { baseLanes: c.baseLanes | n, cachePool: a })),
                (i.memoizedState = c),
                (i.childLanes = _r(e, s, n)),
                (t.memoizedState = uu),
                or(e.child, i))
              : (Et(t),
                (n = e.child),
                (e = n.sibling),
                (n = Ca(n, { mode: `visible`, children: i.children })),
                (n.return = t),
                (n.sibling = null),
                e !== null &&
                  ((s = t.deletions),
                  s === null
                    ? ((t.deletions = [e]), (t.flags |= 16))
                    : s.push(e)),
                (t.child = n),
                (t.memoizedState = null),
                n);
          }
          function yr(e, t) {
            return (
              (t = br({ mode: `visible`, children: t }, e.mode)),
              (t.return = e),
              (e.child = t)
            );
          }
          function br(e, n) {
            return ((e = t(22, e, null, n)), (e.lanes = 0), e);
          }
          function xr(e, t, n) {
            return (
              zl(t, e.child, null, n),
              (e = yr(t, t.pendingProps.children)),
              (e.flags |= 2),
              (t.memoizedState = null),
              e
            );
          }
          function Sr(e, t, n) {
            e.lanes |= t;
            var r = e.alternate;
            (r !== null && (r.lanes |= t), Ee(e.return, t, n));
          }
          function Cr(e, t, n, r, i, a) {
            var o = e.memoizedState;
            o === null
              ? (e.memoizedState = {
                  isBackwards: t,
                  rendering: null,
                  renderingStartTime: 0,
                  last: r,
                  tail: n,
                  tailMode: i,
                  treeForkCount: a,
                })
              : ((o.isBackwards = t),
                (o.rendering = null),
                (o.renderingStartTime = 0),
                (o.last = r),
                (o.tail = n),
                (o.tailMode = i),
                (o.treeForkCount = a));
          }
          function wr(e, t, n) {
            var r = t.pendingProps,
              i = r.revealOrder,
              a = r.tail;
            r = r.children;
            var o = B.current,
              s = !!(o & 2);
            if (
              (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
              p(B, o),
              M(e, t, r, n),
              (r = R ? el : 0),
              !s && e !== null && e.flags & 128)
            )
              e: for (e = t.child; e !== null; ) {
                if (e.tag === 13) e.memoizedState !== null && Sr(e, n, t);
                else if (e.tag === 19) Sr(e, n, t);
                else if (e.child !== null) {
                  ((e.child.return = e), (e = e.child));
                  continue;
                }
                if (e === t) break e;
                for (; e.sibling === null; ) {
                  if (e.return === null || e.return === t) break e;
                  e = e.return;
                }
                ((e.sibling.return = e.return), (e = e.sibling));
              }
            switch (i) {
              case `forwards`:
                for (n = t.child, i = null; n !== null; )
                  ((e = n.alternate),
                    e !== null && jt(e) === null && (i = n),
                    (n = n.sibling));
                ((n = i),
                  n === null
                    ? ((i = t.child), (t.child = null))
                    : ((i = n.sibling), (n.sibling = null)),
                  Cr(t, !1, i, n, a, r));
                break;
              case `backwards`:
              case `unstable_legacy-backwards`:
                for (n = null, i = t.child, t.child = null; i !== null; ) {
                  if (((e = i.alternate), e !== null && jt(e) === null)) {
                    t.child = i;
                    break;
                  }
                  ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
                }
                Cr(t, !0, n, null, a, r);
                break;
              case `together`:
                Cr(t, !1, null, null, void 0, r);
                break;
              default:
                t.memoizedState = null;
            }
            return t.child;
          }
          function Tr(e, t, n) {
            if (
              (e !== null && (t.dependencies = e.dependencies),
              (ju |= t.lanes),
              (n & t.childLanes) === 0)
            ) {
              if (e !== null) {
                if ((Oe(e, t, n, !1), (n & t.childLanes) === 0)) return null;
              } else return null;
            }
            if (e !== null && t.child !== e.child) throw Error(r(153));
            if (t.child !== null) {
              for (
                e = t.child,
                  n = Ca(e, e.pendingProps),
                  t.child = n,
                  n.return = t;
                e.sibling !== null;

              )
                ((e = e.sibling),
                  (n = n.sibling = Ca(e, e.pendingProps)),
                  (n.return = t));
              n.sibling = null;
            }
            return t.child;
          }
          function Er(e, t) {
            return (
              (e.lanes & t) !== 0 ||
              ((e = e.dependencies), !!(e !== null && ke(e)))
            );
          }
          function Dr(e, t, n) {
            switch (t.tag) {
              case 3:
                (pe(t, t.stateNode.containerInfo),
                  we(t, z, e.memoizedState.cache),
                  xe());
                break;
              case 27:
              case 5:
                he(t);
                break;
              case 4:
                pe(t, t.stateNode.containerInfo);
                break;
              case 10:
                we(t, t.type, t.memoizedProps.value);
                break;
              case 31:
                if (t.memoizedState !== null)
                  return ((t.flags |= 128), Dt(t), null);
                break;
              case 13:
                var r = t.memoizedState;
                if (r !== null)
                  return r.dehydrated === null
                    ? (n & t.child.childLanes) === 0
                      ? (Et(t),
                        (e = Tr(e, t, n)),
                        e === null ? null : e.sibling)
                      : vr(e, t, n)
                    : (Et(t), (t.flags |= 128), null);
                Et(t);
                break;
              case 19:
                var i = !!(e.flags & 128);
                if (
                  ((r = (n & t.childLanes) !== 0),
                  (r ||= (Oe(e, t, n, !1), (n & t.childLanes) !== 0)),
                  i)
                ) {
                  if (r) return wr(e, t, n);
                  t.flags |= 128;
                }
                if (
                  ((i = t.memoizedState),
                  i !== null &&
                    ((i.rendering = null),
                    (i.tail = null),
                    (i.lastEffect = null)),
                  p(B, B.current),
                  r)
                )
                  break;
                return null;
              case 22:
                return ((t.lanes = 0), ar(e, t, n, t.pendingProps));
              case 24:
                we(t, z, e.memoizedState.cache);
            }
            return Tr(e, t, n);
          }
          function Or(e, t, n) {
            if (e !== null) {
              if (e.memoizedProps !== t.pendingProps) W = !0;
              else {
                if (!Er(e, n) && !(t.flags & 128))
                  return ((W = !1), Dr(e, t, n));
                W = !!(e.flags & 131072);
              }
            } else ((W = !1), R && t.flags & 1048576 && le(t, el, t.index));
            switch (((t.lanes = 0), t.tag)) {
              case 16:
                e: {
                  var i = t.pendingProps;
                  if (
                    ((e = et(t.elementType)),
                    (t.type = e),
                    typeof e == `function`)
                  )
                    Sa(e)
                      ? ((i = Xn(e, i)),
                        (t.tag = 1),
                        (t = mr(null, t, e, i, n)))
                      : ((t.tag = 0), (t = fr(null, t, e, i, n)));
                  else {
                    if (e != null) {
                      var a = e.$$typeof;
                      if (a === Ja) {
                        ((t.tag = 11), (t = nr(null, t, e, i, n)));
                        break e;
                      }
                      if (a === Za) {
                        ((t.tag = 14), (t = rr(null, t, e, i, n)));
                        break e;
                      }
                    }
                    throw ((t = u(e) || e), Error(r(306, t, ``)));
                  }
                }
                return t;
              case 0:
                return fr(e, t, t.type, t.pendingProps, n);
              case 1:
                return (
                  (i = t.type),
                  (a = Xn(i, t.pendingProps)),
                  mr(e, t, i, a, n)
                );
              case 3:
                e: {
                  if ((pe(t, t.stateNode.containerInfo), e === null))
                    throw Error(r(387));
                  var o = t.pendingProps;
                  ((a = t.memoizedState),
                    (i = a.element),
                    mt(e, t),
                    bt(t, o, null, n));
                  var s = t.memoizedState;
                  if (
                    ((o = s.cache),
                    we(t, z, o),
                    o !== a.cache && De(t, [z], n, !0),
                    yt(),
                    (o = s.element),
                    wo && a.isDehydrated)
                  ) {
                    if (
                      ((a = { element: o, isDehydrated: !1, cache: s.cache }),
                      (t.updateQueue.baseState = a),
                      (t.memoizedState = a),
                      t.flags & 256)
                    ) {
                      t = hr(e, t, o, n);
                      break e;
                    }
                    if (o !== i) {
                      ((i = E(Error(r(424)), t)), Ce(i), (t = hr(e, t, o, n)));
                      break e;
                    }
                    for (
                      wo &&
                        ((L = ks(t.stateNode.containerInfo)),
                        (ul = t),
                        (R = !0),
                        (dl = null),
                        (fl = !0)),
                        n = Bl(t, null, o, n),
                        t.child = n;
                      n;

                    )
                      ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
                  } else {
                    if ((xe(), o === i)) {
                      t = Tr(e, t, n);
                      break e;
                    }
                    M(e, t, o, n);
                  }
                  t = t.child;
                }
                return t;
              case 26:
                if (nc)
                  return (
                    dr(e, t),
                    e === null
                      ? (n = ac(t.type, null, t.pendingProps, null))
                        ? (t.memoizedState = n)
                        : R ||
                          (t.stateNode = dc(
                            t.type,
                            t.pendingProps,
                            cl.current,
                            t,
                          ))
                      : (t.memoizedState = ac(
                          t.type,
                          e.memoizedProps,
                          t.pendingProps,
                          e.memoizedState,
                        )),
                    null
                  );
              case 27:
                if (gc)
                  return (
                    he(t),
                    e === null &&
                      gc &&
                      R &&
                      ((i = t.stateNode =
                        _c(t.type, t.pendingProps, cl.current, ol.current, !1)),
                      (ul = t),
                      (fl = !0),
                      (L = Ms(t.type, i, L))),
                    M(e, t, t.pendingProps.children, n),
                    dr(e, t),
                    e === null && (t.flags |= 4194304),
                    t.child
                  );
              case 5:
                return (
                  e === null &&
                    R &&
                    (ec(t.type, t.pendingProps, ol.current),
                    (a = i = L) &&
                      ((i = Ns(i, t.type, t.pendingProps, fl)),
                      i === null
                        ? (a = !1)
                        : ((t.stateNode = i),
                          (ul = t),
                          (L = Os(i)),
                          (fl = !1),
                          (a = !0))),
                    a || _e(t)),
                  he(t),
                  (a = t.type),
                  (o = t.pendingProps),
                  (s = e === null ? null : e.memoizedProps),
                  (i = o.children),
                  go(a, o)
                    ? (i = null)
                    : s !== null && go(a, s) && (t.flags |= 32),
                  t.memoizedState !== null &&
                    ((a = Ft(e, t, Rt, null, null, n)),
                    xo ? (Bo._currentValue = a) : (Bo._currentValue2 = a)),
                  dr(e, t),
                  M(e, t, i, n),
                  t.child
                );
              case 6:
                return (
                  e === null &&
                    R &&
                    (tc(t.pendingProps, ol.current),
                    (e = n = L) &&
                      ((n = Ps(n, t.pendingProps, fl)),
                      n === null
                        ? (e = !1)
                        : ((t.stateNode = n), (ul = t), (L = null), (e = !0))),
                    e || _e(t)),
                  null
                );
              case 13:
                return vr(e, t, n);
              case 4:
                return (
                  pe(t, t.stateNode.containerInfo),
                  (i = t.pendingProps),
                  e === null ? (t.child = zl(t, null, i, n)) : M(e, t, i, n),
                  t.child
                );
              case 11:
                return nr(e, t, t.type, t.pendingProps, n);
              case 7:
                return (M(e, t, t.pendingProps, n), t.child);
              case 8:
                return (M(e, t, t.pendingProps.children, n), t.child);
              case 12:
                return (M(e, t, t.pendingProps.children, n), t.child);
              case 10:
                return (
                  (i = t.pendingProps),
                  we(t, t.type, i.value),
                  M(e, t, i.children, n),
                  t.child
                );
              case 9:
                return (
                  (a = t.type._context),
                  (i = t.pendingProps.children),
                  Ae(t),
                  (a = D(a)),
                  (i = i(a)),
                  (t.flags |= 1),
                  M(e, t, i, n),
                  t.child
                );
              case 14:
                return rr(e, t, t.type, t.pendingProps, n);
              case 15:
                return ir(e, t, t.type, t.pendingProps, n);
              case 19:
                return wr(e, t, n);
              case 31:
                return ur(e, t, n);
              case 22:
                return ar(e, t, n, t.pendingProps);
              case 24:
                return (
                  Ae(t),
                  (i = D(z)),
                  e === null
                    ? ((a = Je()),
                      a === null &&
                        ((a = J),
                        (o = Ne()),
                        (a.pooledCache = o),
                        o.refCount++,
                        o !== null && (a.pooledCacheLanes |= n),
                        (a = o)),
                      (t.memoizedState = { parent: i, cache: a }),
                      pt(t),
                      we(t, z, a))
                    : ((e.lanes & n) !== 0 &&
                        (mt(e, t), bt(t, null, null, n), yt()),
                      (a = e.memoizedState),
                      (o = t.memoizedState),
                      a.parent === i
                        ? ((i = o.cache),
                          we(t, z, i),
                          i !== a.cache && De(t, [z], n, !0))
                        : ((a = { parent: i, cache: i }),
                          (t.memoizedState = a),
                          t.lanes === 0 &&
                            (t.memoizedState = t.updateQueue.baseState = a),
                          we(t, z, i))),
                  M(e, t, t.pendingProps.children, n),
                  t.child
                );
              case 29:
                throw t.pendingProps;
            }
            throw Error(r(156, t.tag));
          }
          function kr(e) {
            e.flags |= 4;
          }
          function Ar(e) {
            Co && (e.flags |= 8);
          }
          function jr(e, t) {
            if (e !== null && e.child === t.child) return !1;
            if (t.flags & 16) return !0;
            for (e = t.child; e !== null; ) {
              if (e.flags & 8218 || e.subtreeFlags & 8218) return !0;
              e = e.sibling;
            }
            return !1;
          }
          function Mr(e, t, n, r) {
            if (So)
              for (n = t.child; n !== null; ) {
                if (n.tag === 5 || n.tag === 6) mo(e, n.stateNode);
                else if (
                  !(n.tag === 4 || (gc && n.tag === 27)) &&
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
            else if (Co)
              for (var i = t.child; i !== null; ) {
                if (i.tag === 5) {
                  var a = i.stateNode;
                  (n && r && (a = vs(a, i.type, i.memoizedProps)), mo(e, a));
                } else if (i.tag === 6)
                  ((a = i.stateNode),
                    n && r && (a = ys(a, i.memoizedProps)),
                    mo(e, a));
                else if (i.tag !== 4) {
                  if (i.tag === 22 && i.memoizedState !== null)
                    ((a = i.child),
                      a !== null && (a.return = i),
                      Mr(e, i, !0, !0));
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
          function Nr(e, t, n, r) {
            var i = !1;
            if (Co)
              for (var a = t.child; a !== null; ) {
                if (a.tag === 5) {
                  var o = a.stateNode;
                  (n && r && (o = vs(o, a.type, a.memoizedProps)), hs(e, o));
                } else if (a.tag === 6)
                  ((o = a.stateNode),
                    n && r && (o = ys(o, a.memoizedProps)),
                    hs(e, o));
                else if (a.tag !== 4) {
                  if (a.tag === 22 && a.memoizedState !== null)
                    ((i = a.child),
                      i !== null && (i.return = a),
                      Nr(e, a, !0, !0),
                      (i = !0));
                  else if (a.child !== null) {
                    ((a.child.return = a), (a = a.child));
                    continue;
                  }
                }
                if (a === t) break;
                for (; a.sibling === null; ) {
                  if (a.return === null || a.return === t) return i;
                  a = a.return;
                }
                ((a.sibling.return = a.return), (a = a.sibling));
              }
            return i;
          }
          function Pr(e, t) {
            if (Co && jr(e, t)) {
              e = t.stateNode;
              var n = e.containerInfo,
                r = ms();
              (Nr(r, t, !1, !1), (e.pendingChildren = r), kr(t), gs(n, r));
            }
          }
          function Fr(e, t, n, r) {
            if (So) e.memoizedProps !== r && kr(t);
            else if (Co) {
              var i = e.stateNode,
                a = e.memoizedProps;
              if ((e = jr(e, t)) || a !== r) {
                var o = ol.current;
                ((a = ps(i, n, a, r, !e, null)),
                  a === i
                    ? (t.stateNode = i)
                    : (Ar(t),
                      ho(a, n, r, o) && kr(t),
                      (t.stateNode = a),
                      e && Mr(a, t, !1, !1)));
              } else t.stateNode = i;
            }
          }
          function Ir(e, t, n, r, i) {
            if (e.mode & 32 && (n === null ? Mo(t, r) : No(t, n, r))) {
              if (((e.flags |= 16777216), (i & 335544128) === i || Po(t, r))) {
                if (Fo(e.stateNode, t, r)) e.flags |= 8192;
                else if (Ji()) e.flags |= 8192;
                else throw ((Il = Fl), Nl);
              }
            } else e.flags &= -16777217;
          }
          function Lr(e, t) {
            if (pc(t)) {
              if (((e.flags |= 16777216), !mc(t))) {
                if (Ji()) e.flags |= 8192;
                else throw ((Il = Fl), Nl);
              }
            } else e.flags &= -16777217;
          }
          function Rr(e, t) {
            (t !== null && (e.flags |= 4),
              e.flags & 16384 &&
                ((t = e.tag === 22 ? 536870912 : y()),
                (e.lanes |= t),
                (Fu |= t)));
          }
          function zr(e, t) {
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
          function N(e) {
            var t = e.alternate !== null && e.alternate.child === e.child,
              n = 0,
              r = 0;
            if (t)
              for (var i = e.child; i !== null; )
                ((n |= i.lanes | i.childLanes),
                  (r |= i.subtreeFlags & 65011712),
                  (r |= i.flags & 65011712),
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
          function Br(e, t, n) {
            var i = t.pendingProps;
            switch ((de(t), t.tag)) {
              case 16:
              case 15:
              case 0:
              case 11:
              case 7:
              case 8:
              case 12:
              case 9:
              case 14:
                return (N(t), null);
              case 1:
                return (N(t), null);
              case 3:
                return (
                  (n = t.stateNode),
                  (i = null),
                  e !== null && (i = e.memoizedState.cache),
                  t.memoizedState.cache !== i && (t.flags |= 2048),
                  Te(z),
                  me(),
                  n.pendingContext &&
                    ((n.context = n.pendingContext), (n.pendingContext = null)),
                  (e === null || e.child === null) &&
                    (be(t)
                      ? kr(t)
                      : e === null ||
                        (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                        ((t.flags |= 1024), Se())),
                  Pr(e, t),
                  N(t),
                  null
                );
              case 26:
                if (nc) {
                  var a = t.type,
                    o = t.memoizedState;
                  return (
                    e === null
                      ? (kr(t),
                        o === null
                          ? (N(t), Ir(t, a, null, i, n))
                          : (N(t), Lr(t, o)))
                      : o
                        ? o === e.memoizedState
                          ? (N(t), (t.flags &= -16777217))
                          : (kr(t), N(t), Lr(t, o))
                        : ((o = e.memoizedProps),
                          So ? o !== i && kr(t) : Fr(e, t, a, i),
                          N(t),
                          Ir(t, a, o, i, n)),
                    null
                  );
                }
              case 27:
                if (gc) {
                  if (
                    (ge(t),
                    (n = cl.current),
                    (a = t.type),
                    e !== null && t.stateNode != null)
                  )
                    So ? e.memoizedProps !== i && kr(t) : Fr(e, t, a, i);
                  else {
                    if (!i) {
                      if (t.stateNode === null) throw Error(r(166));
                      return (N(t), null);
                    }
                    ((e = ol.current),
                      be(t)
                        ? ve(t, e)
                        : ((e = _c(a, i, n, e, !0)), (t.stateNode = e), kr(t)));
                  }
                  return (N(t), null);
                }
              case 5:
                if ((ge(t), (a = t.type), e !== null && t.stateNode != null))
                  Fr(e, t, a, i);
                else {
                  if (!i) {
                    if (t.stateNode === null) throw Error(r(166));
                    return (N(t), null);
                  }
                  if (((o = ol.current), be(t)))
                    (ve(t, o), qs(t.stateNode, a, i, o) && (t.flags |= 64));
                  else {
                    var s = po(a, i, cl.current, o, t);
                    (Ar(t),
                      Mr(s, t, !1, !1),
                      (t.stateNode = s),
                      ho(s, a, i, o) && kr(t));
                  }
                }
                return (
                  N(t),
                  Ir(
                    t,
                    t.type,
                    e === null ? null : e.memoizedProps,
                    t.pendingProps,
                    n,
                  ),
                  null
                );
              case 6:
                if (e && t.stateNode != null)
                  ((n = e.memoizedProps),
                    So
                      ? n !== i && kr(t)
                      : Co &&
                        (n === i
                          ? (t.stateNode = e.stateNode)
                          : ((e = cl.current),
                            (n = ol.current),
                            Ar(t),
                            (t.stateNode = _o(i, e, n, t)))));
                else {
                  if (typeof i != `string` && t.stateNode === null)
                    throw Error(r(166));
                  if (((e = cl.current), (n = ol.current), be(t))) {
                    if (!wo) throw Error(r(176));
                    if (
                      ((e = t.stateNode),
                      (n = t.memoizedProps),
                      (i = null),
                      (a = ul),
                      a !== null)
                    )
                      switch (a.tag) {
                        case 27:
                        case 5:
                          i = a.memoizedProps;
                      }
                    Rs(e, n, t, i) || _e(t, !0);
                  } else (Ar(t), (t.stateNode = _o(i, e, n, t)));
                }
                return (N(t), null);
              case 31:
                if (
                  ((n = t.memoizedState),
                  e === null || e.memoizedState !== null)
                ) {
                  if (((i = be(t)), n !== null)) {
                    if (e === null) {
                      if (!i) throw Error(r(318));
                      if (!wo) throw Error(r(556));
                      if (
                        ((e = t.memoizedState),
                        (e = e === null ? null : e.dehydrated),
                        !e)
                      )
                        throw Error(r(557));
                      zs(e, t);
                    } else
                      (xe(),
                        !(t.flags & 128) && (t.memoizedState = null),
                        (t.flags |= 4));
                    (N(t), (e = !1));
                  } else
                    ((n = Se()),
                      e !== null &&
                        e.memoizedState !== null &&
                        (e.memoizedState.hydrationErrors = n),
                      (e = !0));
                  if (!e) return t.flags & 256 ? (At(t), t) : (At(t), null);
                  if (t.flags & 128) throw Error(r(558));
                }
                return (N(t), null);
              case 13:
                if (
                  ((i = t.memoizedState),
                  e === null ||
                    (e.memoizedState !== null &&
                      e.memoizedState.dehydrated !== null))
                ) {
                  if (((a = be(t)), i !== null && i.dehydrated !== null)) {
                    if (e === null) {
                      if (!a) throw Error(r(318));
                      if (!wo) throw Error(r(344));
                      if (
                        ((a = t.memoizedState),
                        (a = a === null ? null : a.dehydrated),
                        !a)
                      )
                        throw Error(r(317));
                      Bs(a, t);
                    } else
                      (xe(),
                        !(t.flags & 128) && (t.memoizedState = null),
                        (t.flags |= 4));
                    (N(t), (a = !1));
                  } else
                    ((a = Se()),
                      e !== null &&
                        e.memoizedState !== null &&
                        (e.memoizedState.hydrationErrors = a),
                      (a = !0));
                  if (!a) return t.flags & 256 ? (At(t), t) : (At(t), null);
                }
                return (
                  At(t),
                  t.flags & 128
                    ? ((t.lanes = n), t)
                    : ((n = i !== null),
                      (e = e !== null && e.memoizedState !== null),
                      n &&
                        ((i = t.child),
                        (a = null),
                        i.alternate !== null &&
                          i.alternate.memoizedState !== null &&
                          i.alternate.memoizedState.cachePool !== null &&
                          (a = i.alternate.memoizedState.cachePool.pool),
                        (o = null),
                        i.memoizedState !== null &&
                          i.memoizedState.cachePool !== null &&
                          (o = i.memoizedState.cachePool.pool),
                        o !== a && (i.flags |= 2048)),
                      n !== e && n && (t.child.flags |= 8192),
                      Rr(t, t.updateQueue),
                      N(t),
                      null)
                );
              case 4:
                return (
                  me(),
                  Pr(e, t),
                  e === null && Eo(t.stateNode.containerInfo),
                  N(t),
                  null
                );
              case 10:
                return (Te(t.type), N(t), null);
              case 19:
                if ((f(B), (i = t.memoizedState), i === null))
                  return (N(t), null);
                if (((a = !!(t.flags & 128)), (o = i.rendering), o === null)) {
                  if (a) zr(i, !1);
                  else {
                    if (Q !== 0 || (e !== null && e.flags & 128))
                      for (e = t.child; e !== null; ) {
                        if (((o = jt(e)), o !== null)) {
                          for (
                            t.flags |= 128,
                              zr(i, !1),
                              e = o.updateQueue,
                              t.updateQueue = e,
                              Rr(t, e),
                              t.subtreeFlags = 0,
                              e = n,
                              n = t.child;
                            n !== null;

                          )
                            (wa(n, e), (n = n.sibling));
                          return (
                            p(B, (B.current & 1) | 2),
                            R && ce(t, i.treeForkCount),
                            t.child
                          );
                        }
                        e = e.sibling;
                      }
                    i.tail !== null &&
                      Fc() > Vu &&
                      ((t.flags |= 128),
                      (a = !0),
                      zr(i, !1),
                      (t.lanes = 4194304));
                  }
                } else {
                  if (!a) {
                    if (((e = jt(o)), e !== null)) {
                      if (
                        ((t.flags |= 128),
                        (a = !0),
                        (e = e.updateQueue),
                        (t.updateQueue = e),
                        Rr(t, e),
                        zr(i, !0),
                        i.tail === null &&
                          i.tailMode === `hidden` &&
                          !o.alternate &&
                          !R)
                      )
                        return (N(t), null);
                    } else
                      2 * Fc() - i.renderingStartTime > Vu &&
                        n !== 536870912 &&
                        ((t.flags |= 128),
                        (a = !0),
                        zr(i, !1),
                        (t.lanes = 4194304));
                  }
                  i.isBackwards
                    ? ((o.sibling = t.child), (t.child = o))
                    : ((e = i.last),
                      e === null ? (t.child = o) : (e.sibling = o),
                      (i.last = o));
                }
                return i.tail === null
                  ? (N(t), null)
                  : ((e = i.tail),
                    (i.rendering = e),
                    (i.tail = e.sibling),
                    (i.renderingStartTime = Fc()),
                    (e.sibling = null),
                    (n = B.current),
                    p(B, a ? (n & 1) | 2 : n & 1),
                    R && ce(t, i.treeForkCount),
                    e);
              case 22:
              case 23:
                return (
                  At(t),
                  Tt(),
                  (i = t.memoizedState !== null),
                  e === null
                    ? i && (t.flags |= 8192)
                    : (e.memoizedState !== null) !== i && (t.flags |= 8192),
                  i
                    ? n & 536870912 &&
                      !(t.flags & 128) &&
                      (N(t), t.subtreeFlags & 6 && (t.flags |= 8192))
                    : N(t),
                  (n = t.updateQueue),
                  n !== null && Rr(t, n.retryQueue),
                  (n = null),
                  e !== null &&
                    e.memoizedState !== null &&
                    e.memoizedState.cachePool !== null &&
                    (n = e.memoizedState.cachePool.pool),
                  (i = null),
                  t.memoizedState !== null &&
                    t.memoizedState.cachePool !== null &&
                    (i = t.memoizedState.cachePool.pool),
                  i !== n && (t.flags |= 2048),
                  e !== null && f(jl),
                  null
                );
              case 24:
                return (
                  (n = null),
                  e !== null && (n = e.memoizedState.cache),
                  t.memoizedState.cache !== n && (t.flags |= 2048),
                  Te(z),
                  N(t),
                  null
                );
              case 25:
                return null;
              case 30:
                return null;
            }
            throw Error(r(156, t.tag));
          }
          function Vr(e, t) {
            switch ((de(t), t.tag)) {
              case 1:
                return (
                  (e = t.flags),
                  e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
                );
              case 3:
                return (
                  Te(z),
                  me(),
                  (e = t.flags),
                  e & 65536 && !(e & 128)
                    ? ((t.flags = (e & -65537) | 128), t)
                    : null
                );
              case 26:
              case 27:
              case 5:
                return (ge(t), null);
              case 31:
                if (t.memoizedState !== null) {
                  if ((At(t), t.alternate === null)) throw Error(r(340));
                  xe();
                }
                return (
                  (e = t.flags),
                  e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
                );
              case 13:
                if (
                  (At(t),
                  (e = t.memoizedState),
                  e !== null && e.dehydrated !== null)
                ) {
                  if (t.alternate === null) throw Error(r(340));
                  xe();
                }
                return (
                  (e = t.flags),
                  e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
                );
              case 19:
                return (f(B), null);
              case 4:
                return (me(), null);
              case 10:
                return (Te(t.type), null);
              case 22:
              case 23:
                return (
                  At(t),
                  Tt(),
                  e !== null && f(jl),
                  (e = t.flags),
                  e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
                );
              case 24:
                return (Te(z), null);
              case 25:
                return null;
              default:
                return null;
            }
          }
          function Hr(e, t) {
            switch ((de(t), t.tag)) {
              case 3:
                (Te(z), me());
                break;
              case 26:
              case 27:
              case 5:
                ge(t);
                break;
              case 4:
                me();
                break;
              case 31:
                t.memoizedState !== null && At(t);
                break;
              case 13:
                At(t);
                break;
              case 19:
                f(B);
                break;
              case 10:
                Te(t.type);
                break;
              case 22:
              case 23:
                (At(t), Tt(), e !== null && f(jl));
                break;
              case 24:
                Te(z);
            }
          }
          function Ur(e, t) {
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
              P(t, t.return, e);
            }
          }
          function Wr(e, t, n) {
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
                      var c = n,
                        l = s;
                      try {
                        l();
                      } catch (e) {
                        P(i, c, e);
                      }
                    }
                  }
                  r = r.next;
                } while (r !== a);
              }
            } catch (e) {
              P(t, t.return, e);
            }
          }
          function Gr(e) {
            var t = e.updateQueue;
            if (t !== null) {
              var n = e.stateNode;
              try {
                St(t, n);
              } catch (t) {
                P(e, e.return, t);
              }
            }
          }
          function Kr(e, t, n) {
            ((n.props = Xn(e.type, e.memoizedProps)),
              (n.state = e.memoizedState));
            try {
              n.componentWillUnmount();
            } catch (n) {
              P(e, t, n);
            }
          }
          function qr(e, t) {
            try {
              var n = e.ref;
              if (n !== null) {
                switch (e.tag) {
                  case 26:
                  case 27:
                  case 5:
                    var r = so(e.stateNode);
                    break;
                  case 30:
                    r = e.stateNode;
                    break;
                  default:
                    r = e.stateNode;
                }
                typeof n == `function`
                  ? (e.refCleanup = n(r))
                  : (n.current = r);
              }
            } catch (n) {
              P(e, t, n);
            }
          }
          function Jr(e, t) {
            var n = e.ref,
              r = e.refCleanup;
            if (n !== null) {
              if (typeof r == `function`)
                try {
                  r();
                } catch (n) {
                  P(e, t, n);
                } finally {
                  ((e.refCleanup = null),
                    (e = e.alternate),
                    e != null && (e.refCleanup = null));
                }
              else if (typeof n == `function`)
                try {
                  n(null);
                } catch (n) {
                  P(e, t, n);
                }
              else n.current = null;
            }
          }
          function Yr(e) {
            var t = e.type,
              n = e.memoizedProps,
              r = e.stateNode;
            try {
              ts(r, t, n, e);
            } catch (t) {
              P(e, e.return, t);
            }
          }
          function Xr(e, t, n) {
            try {
              ns(e.stateNode, e.type, n, t, e);
            } catch (t) {
              P(e, e.return, t);
            }
          }
          function Zr(e) {
            return (
              e.tag === 5 ||
              e.tag === 3 ||
              (nc ? e.tag === 26 : !1) ||
              (gc ? e.tag === 27 && xc(e.type) : !1) ||
              e.tag === 4
            );
          }
          function Qr(e) {
            e: for (;;) {
              for (; e.sibling === null; ) {
                if (e.return === null || Zr(e.return)) return null;
                e = e.return;
              }
              for (
                e.sibling.return = e.return, e = e.sibling;
                e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

              ) {
                if (
                  (gc && e.tag === 27 && xc(e.type)) ||
                  e.flags & 2 ||
                  e.child === null ||
                  e.tag === 4
                )
                  continue e;
                ((e.child.return = e), (e = e.child));
              }
              if (!(e.flags & 2)) return e.stateNode;
            }
          }
          function $r(e, t, n) {
            var r = e.tag;
            if (r === 5 || r === 6)
              ((e = e.stateNode), t ? is(n, e, t) : $o(n, e));
            else if (
              r !== 4 &&
              (gc && r === 27 && xc(e.type) && ((n = e.stateNode), (t = null)),
              (e = e.child),
              e !== null)
            )
              for ($r(e, t, n), e = e.sibling; e !== null; )
                ($r(e, t, n), (e = e.sibling));
          }
          function ei(e, t, n) {
            var r = e.tag;
            if (r === 5 || r === 6)
              ((e = e.stateNode), t ? rs(n, e, t) : Qo(n, e));
            else if (
              r !== 4 &&
              (gc && r === 27 && xc(e.type) && (n = e.stateNode),
              (e = e.child),
              e !== null)
            )
              for (ei(e, t, n), e = e.sibling; e !== null; )
                (ei(e, t, n), (e = e.sibling));
          }
          function ti(e, t, n) {
            e = e.containerInfo;
            try {
              _s(e, n);
            } catch (e) {
              P(t, t.return, e);
            }
          }
          function ni(e) {
            var t = e.stateNode,
              n = e.memoizedProps;
            try {
              vc(e.type, n, t, e);
            } catch (t) {
              P(e, e.return, t);
            }
          }
          function ri(e, t) {
            for (uo(e.containerInfo), mu = t; mu !== null; )
              if (
                ((e = mu), (t = e.child), e.subtreeFlags & 1028 && t !== null)
              )
                ((t.return = e), (mu = t));
              else
                for (; mu !== null; ) {
                  e = mu;
                  var n = e.alternate;
                  switch (((t = e.flags), e.tag)) {
                    case 0:
                      if (
                        t & 4 &&
                        ((t = e.updateQueue),
                        (t = t === null ? null : t.events),
                        t !== null)
                      )
                        for (var i = 0; i < t.length; i++) {
                          var a = t[i];
                          a.ref.impl = a.nextImpl;
                        }
                      break;
                    case 11:
                    case 15:
                      break;
                    case 1:
                      if (t & 1024 && n !== null) {
                        ((t = void 0),
                          (i = e),
                          (a = n.memoizedProps),
                          (n = n.memoizedState));
                        var o = i.stateNode;
                        try {
                          var s = Xn(i.type, a);
                          ((t = o.getSnapshotBeforeUpdate(s, n)),
                            (o.__reactInternalSnapshotBeforeUpdate = t));
                        } catch (e) {
                          P(i, i.return, e);
                        }
                      }
                      break;
                    case 3:
                      t & 1024 && So && fs(e.stateNode.containerInfo);
                      break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                      break;
                    default:
                      if (t & 1024) throw Error(r(163));
                  }
                  if (((t = e.sibling), t !== null)) {
                    ((t.return = e.return), (mu = t));
                    break;
                  }
                  mu = e.return;
                }
          }
          function ii(e, t, n) {
            var r = n.flags;
            switch (n.tag) {
              case 0:
              case 11:
              case 15:
                (gi(e, n), r & 4 && Ur(5, n));
                break;
              case 1:
                if ((gi(e, n), r & 4)) {
                  if (((e = n.stateNode), t === null))
                    try {
                      e.componentDidMount();
                    } catch (e) {
                      P(n, n.return, e);
                    }
                  else {
                    var i = Xn(n.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                      e.componentDidUpdate(
                        i,
                        t,
                        e.__reactInternalSnapshotBeforeUpdate,
                      );
                    } catch (e) {
                      P(n, n.return, e);
                    }
                  }
                }
                (r & 64 && Gr(n), r & 512 && qr(n, n.return));
                break;
              case 3:
                if ((gi(e, n), r & 64 && ((r = n.updateQueue), r !== null))) {
                  if (((e = null), n.child !== null))
                    switch (n.child.tag) {
                      case 27:
                      case 5:
                        e = so(n.child.stateNode);
                        break;
                      case 1:
                        e = n.child.stateNode;
                    }
                  try {
                    St(r, e);
                  } catch (e) {
                    P(n, n.return, e);
                  }
                }
                break;
              case 27:
                gc && t === null && r & 4 && ni(n);
              case 26:
              case 5:
                if ((gi(e, n), t === null)) {
                  if (r & 4) Yr(n);
                  else if (r & 64) {
                    ((e = n.type), (t = n.memoizedProps), (i = n.stateNode));
                    try {
                      Us(i, e, t, n);
                    } catch (e) {
                      P(n, n.return, e);
                    }
                  }
                }
                r & 512 && qr(n, n.return);
                break;
              case 12:
                gi(e, n);
                break;
              case 31:
                (gi(e, n), r & 4 && ci(e, n));
                break;
              case 13:
                (gi(e, n),
                  r & 4 && li(e, n),
                  r & 64 &&
                    ((r = n.memoizedState),
                    r !== null &&
                      ((r = r.dehydrated),
                      r !== null && ((n = va.bind(null, n)), Cs(r, n)))));
                break;
              case 22:
                if (((r = n.memoizedState !== null || du), !r)) {
                  ((t = (t !== null && t.memoizedState !== null) || G),
                    (i = du));
                  var a = G;
                  ((du = r),
                    (G = t) && !a
                      ? vi(e, n, !!(n.subtreeFlags & 8772))
                      : gi(e, n),
                    (du = i),
                    (G = a));
                }
                break;
              case 30:
                break;
              default:
                gi(e, n);
            }
          }
          function ai(e) {
            var t = e.alternate;
            (t !== null && ((e.alternate = null), ai(t)),
              (e.child = null),
              (e.deletions = null),
              (e.sibling = null),
              e.tag === 5 && ((t = e.stateNode), t !== null && jo(t)),
              (e.stateNode = null),
              (e.return = null),
              (e.dependencies = null),
              (e.memoizedProps = null),
              (e.memoizedState = null),
              (e.pendingProps = null),
              (e.stateNode = null),
              (e.updateQueue = null));
          }
          function oi(e, t, n) {
            for (n = n.child; n !== null; ) (si(e, t, n), (n = n.sibling));
          }
          function si(e, t, n) {
            if (Uc && typeof Uc.onCommitFiberUnmount == `function`)
              try {
                Uc.onCommitFiberUnmount(Hc, n);
              } catch {}
            switch (n.tag) {
              case 26:
                if (nc) {
                  (G || Jr(n, t),
                    oi(e, t, n),
                    n.memoizedState
                      ? sc(n.memoizedState)
                      : n.stateNode && uc(n.stateNode));
                  break;
                }
              case 27:
                if (gc) {
                  G || Jr(n, t);
                  var r = K,
                    i = hu;
                  (xc(n.type) && ((K = n.stateNode), (hu = !1)),
                    oi(e, t, n),
                    yc(n.stateNode),
                    (K = r),
                    (hu = i));
                  break;
                }
              case 5:
                G || Jr(n, t);
              case 6:
                if (So) {
                  if (
                    ((r = K),
                    (i = hu),
                    (K = null),
                    oi(e, t, n),
                    (K = r),
                    (hu = i),
                    K !== null)
                  ) {
                    if (hu)
                      try {
                        os(K, n.stateNode);
                      } catch (e) {
                        P(n, t, e);
                      }
                    else
                      try {
                        as(K, n.stateNode);
                      } catch (e) {
                        P(n, t, e);
                      }
                  }
                } else oi(e, t, n);
                break;
              case 18:
                So &&
                  K !== null &&
                  (hu ? Xs(K, n.stateNode) : Ys(K, n.stateNode));
                break;
              case 4:
                So
                  ? ((r = K),
                    (i = hu),
                    (K = n.stateNode.containerInfo),
                    (hu = !0),
                    oi(e, t, n),
                    (K = r),
                    (hu = i))
                  : (Co && ti(n.stateNode, n, ms()), oi(e, t, n));
                break;
              case 0:
              case 11:
              case 14:
              case 15:
                (Wr(2, n, t), G || Wr(4, n, t), oi(e, t, n));
                break;
              case 1:
                (G ||
                  (Jr(n, t),
                  (r = n.stateNode),
                  typeof r.componentWillUnmount == `function` && Kr(n, t, r)),
                  oi(e, t, n));
                break;
              case 21:
                oi(e, t, n);
                break;
              case 22:
                ((G = (r = G) || n.memoizedState !== null),
                  oi(e, t, n),
                  (G = r));
                break;
              default:
                oi(e, t, n);
            }
          }
          function ci(e, t) {
            if (
              wo &&
              t.memoizedState === null &&
              ((e = t.alternate),
              e !== null && ((e = e.memoizedState), e !== null))
            ) {
              e = e.dehydrated;
              try {
                Gs(e);
              } catch (e) {
                P(t, t.return, e);
              }
            }
          }
          function li(e, t) {
            if (
              wo &&
              t.memoizedState === null &&
              ((e = t.alternate),
              e !== null &&
                ((e = e.memoizedState),
                e !== null && ((e = e.dehydrated), e !== null)))
            )
              try {
                Ks(e);
              } catch (e) {
                P(t, t.return, e);
              }
          }
          function ui(e) {
            switch (e.tag) {
              case 31:
              case 13:
              case 19:
                var t = e.stateNode;
                return (t === null && (t = e.stateNode = new pu()), t);
              case 22:
                return (
                  (e = e.stateNode),
                  (t = e._retryCache),
                  t === null && (t = e._retryCache = new pu()),
                  t
                );
              default:
                throw Error(r(435, e.tag));
            }
          }
          function di(e, t) {
            var n = ui(e);
            t.forEach(function (t) {
              if (!n.has(t)) {
                n.add(t);
                var r = ya.bind(null, e, t);
                t.then(r, r);
              }
            });
          }
          function fi(e, t) {
            var n = t.deletions;
            if (n !== null)
              for (var i = 0; i < n.length; i++) {
                var a = n[i],
                  o = e,
                  s = t;
                if (So) {
                  var c = s;
                  e: for (; c !== null; ) {
                    switch (c.tag) {
                      case 27:
                        if (gc) {
                          if (xc(c.type)) {
                            ((K = c.stateNode), (hu = !1));
                            break e;
                          }
                          break;
                        }
                      case 5:
                        ((K = c.stateNode), (hu = !1));
                        break e;
                      case 3:
                      case 4:
                        ((K = c.stateNode.containerInfo), (hu = !0));
                        break e;
                    }
                    c = c.return;
                  }
                  if (K === null) throw Error(r(160));
                  (si(o, s, a), (K = null), (hu = !1));
                } else si(o, s, a);
                ((o = a.alternate),
                  o !== null && (o.return = null),
                  (a.return = null));
              }
            if (t.subtreeFlags & 13886)
              for (t = t.child; t !== null; ) (pi(t, e), (t = t.sibling));
          }
          function pi(e, t) {
            var n = e.alternate,
              i = e.flags;
            switch (e.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                (fi(t, e),
                  mi(e),
                  i & 4 && (Wr(3, e, e.return), Ur(3, e), Wr(5, e, e.return)));
                break;
              case 1:
                (fi(t, e),
                  mi(e),
                  i & 512 && (G || n === null || Jr(n, n.return)),
                  i & 64 &&
                    du &&
                    ((e = e.updateQueue),
                    e !== null &&
                      ((i = e.callbacks),
                      i !== null &&
                        ((n = e.shared.hiddenCallbacks),
                        (e.shared.hiddenCallbacks =
                          n === null ? i : n.concat(i))))));
                break;
              case 26:
                if (nc) {
                  var a = gu;
                  if (
                    (fi(t, e),
                    mi(e),
                    i & 512 && (G || n === null || Jr(n, n.return)),
                    i & 4)
                  ) {
                    i = n === null ? null : n.memoizedState;
                    var o = e.memoizedState;
                    n === null
                      ? o === null
                        ? e.stateNode === null
                          ? (e.stateNode = cc(a, e.type, e.memoizedProps, e))
                          : lc(a, e.type, e.stateNode)
                        : (e.stateNode = oc(a, o, e.memoizedProps))
                      : i === o
                        ? o === null &&
                          e.stateNode !== null &&
                          Xr(e, e.memoizedProps, n.memoizedProps)
                        : (i === null
                            ? n.stateNode !== null && uc(n.stateNode)
                            : sc(i),
                          o === null
                            ? lc(a, e.type, e.stateNode)
                            : oc(a, o, e.memoizedProps));
                  }
                  break;
                }
              case 27:
                if (gc) {
                  (fi(t, e),
                    mi(e),
                    i & 512 && (G || n === null || Jr(n, n.return)),
                    n !== null &&
                      i & 4 &&
                      Xr(e, e.memoizedProps, n.memoizedProps));
                  break;
                }
              case 5:
                if (
                  (fi(t, e),
                  mi(e),
                  i & 512 && (G || n === null || Jr(n, n.return)),
                  So)
                ) {
                  if (e.flags & 32) {
                    a = e.stateNode;
                    try {
                      ss(a);
                    } catch (t) {
                      P(e, e.return, t);
                    }
                  }
                  (i & 4 &&
                    e.stateNode != null &&
                    ((a = e.memoizedProps),
                    Xr(e, a, n === null ? a : n.memoizedProps)),
                    i & 1024 && (fu = !0));
                } else
                  Co &&
                    e.alternate !== null &&
                    (e.alternate.stateNode = e.stateNode);
                break;
              case 6:
                if ((fi(t, e), mi(e), i & 4 && So)) {
                  if (e.stateNode === null) throw Error(r(162));
                  ((i = e.memoizedProps),
                    (n = n === null ? i : n.memoizedProps),
                    (a = e.stateNode));
                  try {
                    es(a, n, i);
                  } catch (t) {
                    P(e, e.return, t);
                  }
                }
                break;
              case 3:
                if (
                  (nc
                    ? (fc(),
                      (a = gu),
                      (gu = ic(t.containerInfo)),
                      fi(t, e),
                      (gu = a))
                    : fi(t, e),
                  mi(e),
                  i & 4)
                ) {
                  if (So && wo && n !== null && n.memoizedState.isDehydrated)
                    try {
                      Ws(t.containerInfo);
                    } catch (t) {
                      P(e, e.return, t);
                    }
                  if (Co) {
                    ((i = t.containerInfo), (n = t.pendingChildren));
                    try {
                      _s(i, n);
                    } catch (t) {
                      P(e, e.return, t);
                    }
                  }
                }
                fu && ((fu = !1), hi(e));
                break;
              case 4:
                (nc
                  ? ((n = gu),
                    (gu = ic(e.stateNode.containerInfo)),
                    fi(t, e),
                    mi(e),
                    (gu = n))
                  : (fi(t, e), mi(e)),
                  i & 4 &&
                    Co &&
                    ti(e.stateNode, e, e.stateNode.pendingChildren));
                break;
              case 12:
                (fi(t, e), mi(e));
                break;
              case 31:
                (fi(t, e),
                  mi(e),
                  i & 4 &&
                    ((i = e.updateQueue),
                    i !== null && ((e.updateQueue = null), di(e, i))));
                break;
              case 13:
                (fi(t, e),
                  mi(e),
                  e.child.flags & 8192 &&
                    (e.memoizedState !== null) !=
                      (n !== null && n.memoizedState !== null) &&
                    (zu = Fc()),
                  i & 4 &&
                    ((i = e.updateQueue),
                    i !== null && ((e.updateQueue = null), di(e, i))));
                break;
              case 22:
                a = e.memoizedState !== null;
                var s = n !== null && n.memoizedState !== null,
                  c = du,
                  l = G;
                if (
                  ((du = c || a),
                  (G = l || s),
                  fi(t, e),
                  (G = l),
                  (du = c),
                  mi(e),
                  i & 8192 &&
                    ((t = e.stateNode),
                    (t._visibility = a
                      ? t._visibility & -2
                      : t._visibility | 1),
                    a && (n === null || s || du || G || _i(e)),
                    So))
                ) {
                  e: if (((n = null), So))
                    for (t = e; ; ) {
                      if (t.tag === 5 || (nc && t.tag === 26)) {
                        if (n === null) {
                          s = n = t;
                          try {
                            ((o = s.stateNode),
                              a ? cs(o) : us(s.stateNode, s.memoizedProps));
                          } catch (e) {
                            P(s, s.return, e);
                          }
                        }
                      } else if (t.tag === 6) {
                        if (n === null) {
                          s = t;
                          try {
                            var u = s.stateNode;
                            a ? ls(u) : ds(u, s.memoizedProps);
                          } catch (e) {
                            P(s, s.return, e);
                          }
                        }
                      } else if (t.tag === 18) {
                        if (n === null) {
                          s = t;
                          try {
                            var d = s.stateNode;
                            a ? Zs(d) : Qs(s.stateNode);
                          } catch (e) {
                            P(s, s.return, e);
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
                      if (t === e) break e;
                      for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e) break e;
                        (n === t && (n = null), (t = t.return));
                      }
                      (n === t && (n = null),
                        (t.sibling.return = t.return),
                        (t = t.sibling));
                    }
                }
                i & 4 &&
                  ((i = e.updateQueue),
                  i !== null &&
                    ((n = i.retryQueue),
                    n !== null && ((i.retryQueue = null), di(e, n))));
                break;
              case 19:
                (fi(t, e),
                  mi(e),
                  i & 4 &&
                    ((i = e.updateQueue),
                    i !== null && ((e.updateQueue = null), di(e, i))));
                break;
              case 30:
                break;
              case 21:
                break;
              default:
                (fi(t, e), mi(e));
            }
          }
          function mi(e) {
            var t = e.flags;
            if (t & 2) {
              try {
                for (var n, i = e.return; i !== null; ) {
                  if (Zr(i)) {
                    n = i;
                    break;
                  }
                  i = i.return;
                }
                if (So) {
                  if (n == null) throw Error(r(160));
                  switch (n.tag) {
                    case 27:
                      if (gc) {
                        var a = n.stateNode;
                        ei(e, Qr(e), a);
                        break;
                      }
                    case 5:
                      var o = n.stateNode;
                      (n.flags & 32 && (ss(o), (n.flags &= -33)),
                        ei(e, Qr(e), o));
                      break;
                    case 3:
                    case 4:
                      var s = n.stateNode.containerInfo;
                      $r(e, Qr(e), s);
                      break;
                    default:
                      throw Error(r(161));
                  }
                }
              } catch (t) {
                P(e, e.return, t);
              }
              e.flags &= -3;
            }
            t & 4096 && (e.flags &= -4097);
          }
          function hi(e) {
            if (e.subtreeFlags & 1024)
              for (e = e.child; e !== null; ) {
                var t = e;
                (hi(t),
                  t.tag === 5 && t.flags & 1024 && Vo(t.stateNode),
                  (e = e.sibling));
              }
          }
          function gi(e, t) {
            if (t.subtreeFlags & 8772)
              for (t = t.child; t !== null; )
                (ii(e, t.alternate, t), (t = t.sibling));
          }
          function _i(e) {
            for (e = e.child; e !== null; ) {
              var t = e;
              switch (t.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  (Wr(4, t, t.return), _i(t));
                  break;
                case 1:
                  Jr(t, t.return);
                  var n = t.stateNode;
                  (typeof n.componentWillUnmount == `function` &&
                    Kr(t, t.return, n),
                    _i(t));
                  break;
                case 27:
                  gc && yc(t.stateNode);
                case 26:
                case 5:
                  (Jr(t, t.return), _i(t));
                  break;
                case 22:
                  t.memoizedState === null && _i(t);
                  break;
                case 30:
                  _i(t);
                  break;
                default:
                  _i(t);
              }
              e = e.sibling;
            }
          }
          function vi(e, t, n) {
            for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null; ) {
              var r = t.alternate,
                i = e,
                a = t,
                o = a.flags;
              switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  (vi(i, a, n), Ur(4, a));
                  break;
                case 1:
                  if (
                    (vi(i, a, n),
                    (r = a),
                    (i = r.stateNode),
                    typeof i.componentDidMount == `function`)
                  )
                    try {
                      i.componentDidMount();
                    } catch (e) {
                      P(r, r.return, e);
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
                          xt(c[i], s);
                    } catch (e) {
                      P(r, r.return, e);
                    }
                  }
                  (n && o & 64 && Gr(a), qr(a, a.return));
                  break;
                case 27:
                  gc && ni(a);
                case 26:
                case 5:
                  (vi(i, a, n),
                    n && r === null && o & 4 && Yr(a),
                    qr(a, a.return));
                  break;
                case 12:
                  vi(i, a, n);
                  break;
                case 31:
                  (vi(i, a, n), n && o & 4 && ci(i, a));
                  break;
                case 13:
                  (vi(i, a, n), n && o & 4 && li(i, a));
                  break;
                case 22:
                  (a.memoizedState === null && vi(i, a, n), qr(a, a.return));
                  break;
                case 30:
                  break;
                default:
                  vi(i, a, n);
              }
              t = t.sibling;
            }
          }
          function yi(e, t) {
            var n = null;
            (e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
              (e = null),
              t.memoizedState !== null &&
                t.memoizedState.cachePool !== null &&
                (e = t.memoizedState.cachePool.pool),
              e !== n && (e != null && e.refCount++, n != null && Pe(n)));
          }
          function bi(e, t) {
            ((e = null),
              t.alternate !== null && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== e && (t.refCount++, e != null && Pe(e)));
          }
          function xi(e, t, n, r) {
            if (t.subtreeFlags & 10256)
              for (t = t.child; t !== null; ) (Si(e, t, n, r), (t = t.sibling));
          }
          function Si(e, t, n, r) {
            var i = t.flags;
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                (xi(e, t, n, r), i & 2048 && Ur(9, t));
                break;
              case 1:
                xi(e, t, n, r);
                break;
              case 3:
                (xi(e, t, n, r),
                  i & 2048 &&
                    ((e = null),
                    t.alternate !== null &&
                      (e = t.alternate.memoizedState.cache),
                    (t = t.memoizedState.cache),
                    t !== e && (t.refCount++, e != null && Pe(e))));
                break;
              case 12:
                if (i & 2048) {
                  (xi(e, t, n, r), (e = t.stateNode));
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
                    P(t, t.return, e);
                  }
                } else xi(e, t, n, r);
                break;
              case 31:
                xi(e, t, n, r);
                break;
              case 13:
                xi(e, t, n, r);
                break;
              case 23:
                break;
              case 22:
                ((a = t.stateNode),
                  (o = t.alternate),
                  t.memoizedState === null
                    ? a._visibility & 2
                      ? xi(e, t, n, r)
                      : ((a._visibility |= 2),
                        Ci(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))
                    : a._visibility & 2
                      ? xi(e, t, n, r)
                      : wi(e, t),
                  i & 2048 && yi(o, t));
                break;
              case 24:
                (xi(e, t, n, r), i & 2048 && bi(t.alternate, t));
                break;
              default:
                xi(e, t, n, r);
            }
          }
          function Ci(e, t, n, r, i) {
            for (
              i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child;
              t !== null;

            ) {
              var a = e,
                o = t,
                s = n,
                c = r,
                l = o.flags;
              switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  (Ci(a, o, s, c, i), Ur(8, o));
                  break;
                case 23:
                  break;
                case 22:
                  var u = o.stateNode;
                  (o.memoizedState === null
                    ? ((u._visibility |= 2), Ci(a, o, s, c, i))
                    : u._visibility & 2
                      ? Ci(a, o, s, c, i)
                      : wi(a, o),
                    i && l & 2048 && yi(o.alternate, o));
                  break;
                case 24:
                  (Ci(a, o, s, c, i), i && l & 2048 && bi(o.alternate, o));
                  break;
                default:
                  Ci(a, o, s, c, i);
              }
              t = t.sibling;
            }
          }
          function wi(e, t) {
            if (t.subtreeFlags & 10256)
              for (t = t.child; t !== null; ) {
                var n = e,
                  r = t,
                  i = r.flags;
                switch (r.tag) {
                  case 22:
                    (wi(n, r), i & 2048 && yi(r.alternate, r));
                    break;
                  case 24:
                    (wi(n, r), i & 2048 && bi(r.alternate, r));
                    break;
                  default:
                    wi(n, r);
                }
                t = t.sibling;
              }
          }
          function Ti(e, t, n) {
            if (e.subtreeFlags & _u)
              for (e = e.child; e !== null; ) (Ei(e, t, n), (e = e.sibling));
          }
          function Ei(e, t, n) {
            switch (e.tag) {
              case 26:
                if ((Ti(e, t, n), e.flags & _u)) {
                  if (e.memoizedState !== null)
                    hc(n, gu, e.memoizedState, e.memoizedProps);
                  else {
                    var r = e.stateNode,
                      i = e.type;
                    ((e = e.memoizedProps),
                      ((t & 335544128) === t || Po(i, e)) && Lo(n, r, i, e));
                  }
                }
                break;
              case 5:
                (Ti(e, t, n),
                  e.flags & _u &&
                    ((r = e.stateNode),
                    (i = e.type),
                    (e = e.memoizedProps),
                    ((t & 335544128) === t || Po(i, e)) && Lo(n, r, i, e)));
                break;
              case 3:
              case 4:
                nc
                  ? ((r = gu),
                    (gu = ic(e.stateNode.containerInfo)),
                    Ti(e, t, n),
                    (gu = r))
                  : Ti(e, t, n);
                break;
              case 22:
                e.memoizedState === null &&
                  ((r = e.alternate),
                  r !== null && r.memoizedState !== null
                    ? ((r = _u), (_u = 16777216), Ti(e, t, n), (_u = r))
                    : Ti(e, t, n));
                break;
              default:
                Ti(e, t, n);
            }
          }
          function Di(e) {
            var t = e.alternate;
            if (t !== null && ((e = t.child), e !== null)) {
              t.child = null;
              do ((t = e.sibling), (e.sibling = null), (e = t));
              while (e !== null);
            }
          }
          function Oi(e) {
            var t = e.deletions;
            if (e.flags & 16) {
              if (t !== null)
                for (var n = 0; n < t.length; n++) {
                  var r = t[n];
                  ((mu = r), ji(r, e));
                }
              Di(e);
            }
            if (e.subtreeFlags & 10256)
              for (e = e.child; e !== null; ) (ki(e), (e = e.sibling));
          }
          function ki(e) {
            switch (e.tag) {
              case 0:
              case 11:
              case 15:
                (Oi(e), e.flags & 2048 && Wr(9, e, e.return));
                break;
              case 3:
                Oi(e);
                break;
              case 12:
                Oi(e);
                break;
              case 22:
                var t = e.stateNode;
                e.memoizedState !== null &&
                t._visibility & 2 &&
                (e.return === null || e.return.tag !== 13)
                  ? ((t._visibility &= -3), Ai(e))
                  : Oi(e);
                break;
              default:
                Oi(e);
            }
          }
          function Ai(e) {
            var t = e.deletions;
            if (e.flags & 16) {
              if (t !== null)
                for (var n = 0; n < t.length; n++) {
                  var r = t[n];
                  ((mu = r), ji(r, e));
                }
              Di(e);
            }
            for (e = e.child; e !== null; ) {
              switch (((t = e), t.tag)) {
                case 0:
                case 11:
                case 15:
                  (Wr(8, t, t.return), Ai(t));
                  break;
                case 22:
                  ((n = t.stateNode),
                    n._visibility & 2 && ((n._visibility &= -3), Ai(t)));
                  break;
                default:
                  Ai(t);
              }
              e = e.sibling;
            }
          }
          function ji(e, t) {
            for (; mu !== null; ) {
              var n = mu;
              switch (n.tag) {
                case 0:
                case 11:
                case 15:
                  Wr(8, n, t);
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
                  Pe(n.memoizedState.cache);
              }
              if (((r = n.child), r !== null)) ((r.return = n), (mu = r));
              else
                e: for (n = e; mu !== null; ) {
                  r = mu;
                  var i = r.sibling,
                    a = r.return;
                  if ((ai(r), r === n)) {
                    mu = null;
                    break e;
                  }
                  if (i !== null) {
                    ((i.return = a), (mu = i));
                    break e;
                  }
                  mu = a;
                }
            }
          }
          function Mi(e) {
            var t = To(e);
            if (t != null) {
              if (typeof t.memoizedProps[`data-testname`] != `string`)
                throw Error(r(364));
              return t;
            }
            if (((e = Go(e)), e === null)) throw Error(r(362));
            return e.stateNode.current;
          }
          function Ni(e, t) {
            var n = e.tag;
            switch (t.$$typeof) {
              case yu:
                if (e.type === t.value) return !0;
                break;
              case bu:
                e: {
                  for (t = t.value, e = [e, 0], n = 0; n < e.length; ) {
                    var i = e[n++],
                      a = i.tag,
                      o = e[n++],
                      s = t[o];
                    if ((a !== 5 && a !== 26 && a !== 27) || !Jo(i)) {
                      for (; s != null && Ni(i, s); ) (o++, (s = t[o]));
                      if (o === t.length) {
                        t = !0;
                        break e;
                      }
                      for (i = i.child; i !== null; )
                        (e.push(i, o), (i = i.sibling));
                    }
                  }
                  t = !1;
                }
                return t;
              case xu:
                if (
                  (n === 5 || n === 26 || n === 27) &&
                  Yo(e.stateNode, t.value)
                )
                  return !0;
                break;
              case Cu:
                if (
                  (n === 5 || n === 6 || n === 26 || n === 27) &&
                  ((e = qo(e)), e !== null && 0 <= e.indexOf(t.value))
                )
                  return !0;
                break;
              case Su:
                if (
                  (n === 5 || n === 26 || n === 27) &&
                  ((e = e.memoizedProps[`data-testname`]),
                  typeof e == `string` &&
                    e.toLowerCase() === t.value.toLowerCase())
                )
                  return !0;
                break;
              default:
                throw Error(r(365));
            }
            return !1;
          }
          function Pi(e) {
            switch (e.$$typeof) {
              case yu:
                return `<` + (u(e.value) || `Unknown`) + `>`;
              case bu:
                return `:has(` + (Pi(e) || ``) + `)`;
              case xu:
                return `[role="` + e.value + `"]`;
              case Cu:
                return `"` + e.value + `"`;
              case Su:
                return `[data-testname="` + e.value + `"]`;
              default:
                throw Error(r(365));
            }
          }
          function Fi(e, t) {
            var n = [];
            e = [e, 0];
            for (var r = 0; r < e.length; ) {
              var i = e[r++],
                a = i.tag,
                o = e[r++],
                s = t[o];
              if ((a !== 5 && a !== 26 && a !== 27) || !Jo(i)) {
                for (; s != null && Ni(i, s); ) (o++, (s = t[o]));
                if (o === t.length) n.push(i);
                else
                  for (i = i.child; i !== null; )
                    (e.push(i, o), (i = i.sibling));
              }
            }
            return n;
          }
          function Ii(e, t) {
            if (!Wo) throw Error(r(363));
            ((e = Mi(e)), (e = Fi(e, t)), (t = []), (e = Array.from(e)));
            for (var n = 0; n < e.length; ) {
              var i = e[n++],
                a = i.tag;
              if (a === 5 || a === 26 || a === 27) Jo(i) || t.push(i.stateNode);
              else for (i = i.child; i !== null; ) (e.push(i), (i = i.sibling));
            }
            return t;
          }
          function Li() {
            return q & 2 && X !== 0 ? X & -X : I.T === null ? ko() : We();
          }
          function Ri() {
            if (Pu === 0) {
              if (!(X & 536870912) || R) {
                var e = kc;
                ((kc <<= 1), !(kc & 3932160) && (kc = 262144), (Pu = e));
              } else Pu = 536870912;
            }
            return ((e = Jl.current), e !== null && (e.flags |= 32), Pu);
          }
          function zi(e, t, n) {
            (((e === J && (Z === 2 || Z === 9)) ||
              e.cancelPendingCommit !== null) &&
              (Ki(e, 0), Ui(e, X, Pu, !1)),
              ee(e, n),
              (!(q & 2) || e !== J) &&
                (e === J &&
                  (!(q & 2) && (Mu |= n), Q === 4 && Ui(e, X, Pu, !1)),
                Ie(e)));
          }
          function Bi(e, t, n) {
            if (q & 6) throw Error(r(327));
            var i = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || _(e, t),
              a = i ? ea(e, t) : Qi(e, t, !0),
              o = i;
            do {
              if (a === 0) {
                Ou && !i && Ui(e, t, 0, !1);
                break;
              }
              if (((n = e.current.alternate), o && !Hi(n))) {
                ((a = Qi(e, t, !1)), (o = !1));
                continue;
              }
              if (a === 2) {
                if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
                else
                  ((s = e.pendingLanes & -536870913),
                    (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
                if (s !== 0) {
                  t = s;
                  e: {
                    var c = e;
                    a = Iu;
                    var l = wo && c.current.memoizedState.isDehydrated;
                    if (
                      (l && (Ki(c, s).flags |= 256),
                      (s = Qi(c, s, !1)),
                      s !== 2)
                    ) {
                      if (ku && !l) {
                        ((c.errorRecoveryDisabledLanes |= o),
                          (Mu |= o),
                          (a = 4));
                        break e;
                      }
                      ((o = Lu),
                        (Lu = a),
                        o !== null &&
                          (Lu === null ? (Lu = o) : Lu.push.apply(Lu, o)));
                    }
                    a = s;
                  }
                  if (((o = !1), a !== 2)) continue;
                }
              }
              if (a === 1) {
                (Ki(e, 0), Ui(e, t, 0, !0));
                break;
              }
              e: {
                switch (((i = e), (o = a), o)) {
                  case 0:
                  case 1:
                    throw Error(r(345));
                  case 4:
                    if ((t & 4194048) !== t) break;
                  case 6:
                    Ui(i, t, Pu, !Du);
                    break e;
                  case 2:
                    Lu = null;
                    break;
                  case 3:
                  case 5:
                    break;
                  default:
                    throw Error(r(329));
                }
                if ((t & 62914560) === t && ((a = zu + 300 - Fc()), 10 < a)) {
                  if ((Ui(i, t, Pu, !Du), g(i, 0, !0) !== 0)) break e;
                  ((Ku = t),
                    (i.timeoutHandle = vo(
                      Vi.bind(
                        null,
                        i,
                        n,
                        Lu,
                        Hu,
                        Ru,
                        t,
                        Pu,
                        Mu,
                        Fu,
                        Du,
                        o,
                        `Throttled`,
                        -0,
                        0,
                      ),
                      a,
                    )));
                  break e;
                }
                Vi(i, n, Lu, Hu, Ru, t, Pu, Mu, Fu, Du, o, null, -0, 0);
              }
              break;
            } while (1);
            Ie(e);
          }
          function Vi(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
            if (
              ((e.timeoutHandle = bo),
              (d = t.subtreeFlags),
              d & 8192 || (d & 16785408) == 16785408)
            ) {
              ((d = Io()), Ei(t, a, d));
              var m =
                (a & 62914560) === a
                  ? zu - Fc()
                  : (a & 4194048) === a
                    ? Bu - Fc()
                    : 0;
              if (((m = Ro(d, m)), m !== null)) {
                ((Ku = a),
                  (e.cancelPendingCommit = m(
                    sa.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p),
                  )),
                  Ui(e, a, o, !l));
                return;
              }
            }
            sa(e, t, a, n, r, i, o, s, c);
          }
          function Hi(e) {
            for (var t = e; ; ) {
              var n = t.tag;
              if (
                (n === 0 || n === 11 || n === 15) &&
                t.flags & 16384 &&
                ((n = t.updateQueue),
                n !== null && ((n = n.stores), n !== null))
              )
                for (var r = 0; r < n.length; r++) {
                  var i = n[r],
                    a = i.getSnapshot;
                  i = i.value;
                  try {
                    if (!Wc(a(), i)) return !1;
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
          function Ui(e, t, n, r) {
            ((t &= ~Nu),
              (t &= ~Mu),
              (e.suspendedLanes |= t),
              (e.pingedLanes &= ~t),
              r && (e.warmLanes |= t),
              (r = e.expirationTimes));
            for (var i = t; 0 < i; ) {
              var a = 31 - Tc(i),
                o = 1 << a;
              ((r[a] = -1), (i &= ~o));
            }
            n !== 0 && te(e, n, t);
          }
          function Wi() {
            return q & 6 ? !0 : (Le(0, !1), !1);
          }
          function Gi() {
            if (Y !== null) {
              if (Z === 0) var e = Y.return;
              else
                ((e = Y),
                  (gl = hl = null),
                  Bt(e),
                  (Ll = null),
                  (Rl = 0),
                  (e = Y));
              for (; e !== null; ) (Hr(e.alternate, e), (e = e.return));
              Y = null;
            }
          }
          function Ki(e, t) {
            var n = e.timeoutHandle;
            (n !== bo && ((e.timeoutHandle = bo), yo(n)),
              (n = e.cancelPendingCommit),
              n !== null && ((e.cancelPendingCommit = null), n()),
              (Ku = 0),
              Gi(),
              (J = e),
              (Y = n = Ca(e.current, null)),
              (X = t),
              (Z = 0),
              (Eu = null),
              (Du = !1),
              (Ou = _(e, t)),
              (ku = !1),
              (Fu = Pu = Nu = Mu = ju = Q = 0),
              (Lu = Iu = null),
              (Ru = !1),
              t & 8 && (t |= t & 32));
            var r = e.entangledLanes;
            if (r !== 0)
              for (e = e.entanglements, r &= t; 0 < r; ) {
                var i = 31 - Tc(r),
                  a = 1 << i;
                ((t |= e[i]), (r &= ~a));
              }
            return ((Au = t), st(), n);
          }
          function qi(e, t) {
            ((V = null),
              (I.H = iu),
              t === Ml || t === Pl
                ? ((t = tt()), (Z = 3))
                : t === Nl
                  ? ((t = tt()), (Z = 4))
                  : (Z =
                      t === lu
                        ? 8
                        : typeof t == `object` &&
                            t &&
                            typeof t.then == `function`
                          ? 6
                          : 1),
              (Eu = t),
              Y === null && ((Q = 1), Zn(e, E(t, e.current))));
          }
          function Ji() {
            var e = Jl.current;
            return e === null
              ? !0
              : (X & 4194048) === X
                ? Yl === null
                : (X & 62914560) === X || X & 536870912
                  ? e === Yl
                  : !1;
          }
          function Yi() {
            var e = I.H;
            return ((I.H = iu), e === null ? iu : e);
          }
          function Xi() {
            var e = I.A;
            return ((I.A = vu), e);
          }
          function Zi() {
            ((Q = 4),
              Du || ((X & 4194048) !== X && Jl.current !== null) || (Ou = !0),
              (!(ju & 134217727) && !(Mu & 134217727)) ||
                J === null ||
                Ui(J, X, Pu, !1));
          }
          function Qi(e, t, n) {
            var r = q;
            q |= 2;
            var i = Yi(),
              a = Xi();
            ((J !== e || X !== t) && ((Hu = null), Ki(e, t)), (t = !1));
            var o = Q;
            e: do
              try {
                if (Z !== 0 && Y !== null) {
                  var s = Y,
                    c = Eu;
                  switch (Z) {
                    case 8:
                      (Gi(), (o = 6));
                      break e;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                      Jl.current === null && (t = !0);
                      var l = Z;
                      if (((Z = 0), (Eu = null), ia(e, s, c, l), n && Ou)) {
                        o = 0;
                        break e;
                      }
                      break;
                    default:
                      ((l = Z), (Z = 0), (Eu = null), ia(e, s, c, l));
                  }
                }
                ($i(), (o = Q));
                break;
              } catch (t) {
                qi(e, t);
              }
            while (1);
            return (
              t && e.shellSuspendCounter++,
              (gl = hl = null),
              (q = r),
              (I.H = i),
              (I.A = a),
              Y === null && ((J = null), (X = 0), st()),
              o
            );
          }
          function $i() {
            for (; Y !== null; ) na(Y);
          }
          function ea(e, t) {
            var n = q;
            q |= 2;
            var i = Yi(),
              a = Xi();
            J !== e || X !== t
              ? ((Hu = null), (Vu = Fc() + 500), Ki(e, t))
              : (Ou = _(e, t));
            e: do
              try {
                if (Z !== 0 && Y !== null) {
                  t = Y;
                  var o = Eu;
                  n: switch (Z) {
                    case 1:
                      ((Z = 0), (Eu = null), ia(e, t, o, 1));
                      break;
                    case 2:
                    case 9:
                      if (Qe(o)) {
                        ((Z = 0), (Eu = null), ra(t));
                        break;
                      }
                      ((t = function () {
                        ((Z !== 2 && Z !== 9) || J !== e || (Z = 7), Ie(e));
                      }),
                        o.then(t, t));
                      break e;
                    case 3:
                      Z = 7;
                      break e;
                    case 4:
                      Z = 5;
                      break e;
                    case 7:
                      Qe(o)
                        ? ((Z = 0), (Eu = null), ra(t))
                        : ((Z = 0), (Eu = null), ia(e, t, o, 7));
                      break;
                    case 5:
                      var s = null;
                      switch (Y.tag) {
                        case 26:
                          s = Y.memoizedState;
                        case 5:
                        case 27:
                          var c = Y,
                            l = c.type,
                            u = c.pendingProps;
                          if (s ? mc(s) : Fo(c.stateNode, l, u)) {
                            ((Z = 0), (Eu = null));
                            var d = c.sibling;
                            if (d !== null) Y = d;
                            else {
                              var f = c.return;
                              f === null ? (Y = null) : ((Y = f), aa(f));
                            }
                            break n;
                          }
                      }
                      ((Z = 0), (Eu = null), ia(e, t, o, 5));
                      break;
                    case 6:
                      ((Z = 0), (Eu = null), ia(e, t, o, 6));
                      break;
                    case 8:
                      (Gi(), (Q = 6));
                      break e;
                    default:
                      throw Error(r(462));
                  }
                }
                ta();
                break;
              } catch (t) {
                qi(e, t);
              }
            while (1);
            return (
              (gl = hl = null),
              (I.H = i),
              (I.A = a),
              (q = n),
              Y === null ? ((J = null), (X = 0), st(), Q) : 0
            );
          }
          function ta() {
            for (; Y !== null && !Nc(); ) na(Y);
          }
          function na(e) {
            var t = Or(e.alternate, e, Au);
            ((e.memoizedProps = e.pendingProps), t === null ? aa(e) : (Y = t));
          }
          function ra(e) {
            var t = e,
              n = t.alternate;
            switch (t.tag) {
              case 15:
              case 0:
                t = pr(n, t, t.pendingProps, t.type, void 0, X);
                break;
              case 11:
                t = pr(n, t, t.pendingProps, t.type.render, t.ref, X);
                break;
              case 5:
                Bt(t);
              default:
                (Hr(n, t), (t = Y = wa(t, Au)), (t = Or(n, t, Au)));
            }
            ((e.memoizedProps = e.pendingProps), t === null ? aa(e) : (Y = t));
          }
          function ia(e, t, n, r) {
            ((gl = hl = null), Bt(t), (Ll = null), (Rl = 0));
            var i = t.return;
            try {
              if (j(e, i, t, n, X)) {
                ((Q = 1), Zn(e, E(n, e.current)), (Y = null));
                return;
              }
            } catch (t) {
              if (i !== null) throw ((Y = i), t);
              ((Q = 1), Zn(e, E(n, e.current)), (Y = null));
              return;
            }
            t.flags & 32768
              ? (R || r === 1
                  ? (e = !0)
                  : Ou || X & 536870912
                    ? (e = !1)
                    : ((Du = e = !0),
                      (r === 2 || r === 9 || r === 3 || r === 6) &&
                        ((r = Jl.current),
                        r !== null && r.tag === 13 && (r.flags |= 16384))),
                oa(t, e))
              : aa(t);
          }
          function aa(e) {
            var t = e;
            do {
              if (t.flags & 32768) {
                oa(t, Du);
                return;
              }
              e = t.return;
              var n = Br(t.alternate, t, Au);
              if (n !== null) {
                Y = n;
                return;
              }
              if (((t = t.sibling), t !== null)) {
                Y = t;
                return;
              }
              Y = t = e;
            } while (t !== null);
            Q === 0 && (Q = 5);
          }
          function oa(e, t) {
            do {
              var n = Vr(e.alternate, e);
              if (n !== null) {
                ((n.flags &= 32767), (Y = n));
                return;
              }
              if (
                ((n = e.return),
                n !== null &&
                  ((n.flags |= 32768),
                  (n.subtreeFlags = 0),
                  (n.deletions = null)),
                !t && ((e = e.sibling), e !== null))
              ) {
                Y = e;
                return;
              }
              Y = e = n;
            } while (e !== null);
            ((Q = 6), (Y = null));
          }
          function sa(e, t, n, i, a, o, s, c, l) {
            e.cancelPendingCommit = null;
            do fa();
            while ($ !== 0);
            if (q & 6) throw Error(r(327));
            if (t !== null) {
              if (t === e.current) throw Error(r(177));
              if (
                ((o = t.lanes | t.childLanes),
                (o |= Ul),
                x(e, n, o, s, c, l),
                e === J && ((Y = J = null), (X = 0)),
                (Gu = t),
                (Wu = e),
                (Ku = n),
                (qu = o),
                (Ju = a),
                (Yu = i),
                t.subtreeFlags & 10256 || t.flags & 10256
                  ? ((e.callbackNode = null),
                    (e.callbackPriority = 0),
                    ba(Rc, function () {
                      return (pa(), null);
                    }))
                  : ((e.callbackNode = null), (e.callbackPriority = 0)),
                (i = !!(t.flags & 13878)),
                t.subtreeFlags & 13878 || i)
              ) {
                ((i = I.T), (I.T = null), (a = Oo()), Do(2), (s = q), (q |= 4));
                try {
                  ri(e, t, n);
                } finally {
                  ((q = s), Do(a), (I.T = i));
                }
              }
              (($ = 1), ca(), la(), ua());
            }
          }
          function ca() {
            if ($ === 1) {
              $ = 0;
              var e = Wu,
                t = Gu,
                n = !!(t.flags & 13878);
              if (t.subtreeFlags & 13878 || n) {
                ((n = I.T), (I.T = null));
                var r = Oo();
                Do(2);
                var i = q;
                q |= 4;
                try {
                  (pi(t, e), fo(e.containerInfo));
                } finally {
                  ((q = i), Do(r), (I.T = n));
                }
              }
              ((e.current = t), ($ = 2));
            }
          }
          function la() {
            if ($ === 2) {
              $ = 0;
              var e = Wu,
                t = Gu,
                n = !!(t.flags & 8772);
              if (t.subtreeFlags & 8772 || n) {
                ((n = I.T), (I.T = null));
                var r = Oo();
                Do(2);
                var i = q;
                q |= 4;
                try {
                  ii(e, t.alternate, t);
                } finally {
                  ((q = i), Do(r), (I.T = n));
                }
              }
              $ = 3;
            }
          }
          function ua() {
            if ($ === 4 || $ === 3) {
              (($ = 0), Pc());
              var e = Wu,
                t = Gu,
                n = Ku,
                r = Yu;
              t.subtreeFlags & 10256 || t.flags & 10256
                ? ($ = 5)
                : (($ = 0), (Gu = Wu = null), da(e, e.pendingLanes));
              var i = e.pendingLanes;
              if (
                (i === 0 && (Uu = null),
                ae(n),
                (t = t.stateNode),
                Uc && typeof Uc.onCommitFiberRoot == `function`)
              )
                try {
                  Uc.onCommitFiberRoot(
                    Hc,
                    t,
                    void 0,
                    (t.current.flags & 128) == 128,
                  );
                } catch {}
              if (r !== null) {
                ((t = I.T), (i = Oo()), Do(2), (I.T = null));
                try {
                  for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
                    var s = r[o];
                    a(s.value, { componentStack: s.stack });
                  }
                } finally {
                  ((I.T = t), Do(i));
                }
              }
              (Ku & 3 && fa(),
                Ie(e),
                (i = e.pendingLanes),
                n & 261930 && i & 42
                  ? e === Zu
                    ? Xu++
                    : ((Xu = 0), (Zu = e))
                  : (Xu = 0),
                wo && Js(),
                Le(0, !1));
            }
          }
          function da(e, t) {
            (e.pooledCacheLanes &= t) === 0 &&
              ((t = e.pooledCache),
              t != null && ((e.pooledCache = null), Pe(t)));
          }
          function fa() {
            return (ca(), la(), ua(), pa());
          }
          function pa() {
            if ($ !== 5) return !1;
            var e = Wu,
              t = qu;
            qu = 0;
            var n = ae(Ku),
              i = 32 > n ? 32 : n;
            n = I.T;
            var a = Oo();
            try {
              (Do(i), (I.T = null), (i = Ju), (Ju = null));
              var o = Wu,
                s = Ku;
              if ((($ = 0), (Gu = Wu = null), (Ku = 0), q & 6))
                throw Error(r(331));
              var c = q;
              if (
                ((q |= 4),
                ki(o.current),
                Si(o, o.current, s, i),
                (q = c),
                Le(0, !1),
                Uc && typeof Uc.onPostCommitFiberRoot == `function`)
              )
                try {
                  Uc.onPostCommitFiberRoot(Hc, o);
                } catch {}
              return !0;
            } finally {
              (Do(a), (I.T = n), da(e, t));
            }
          }
          function ma(e, t, n) {
            ((t = E(n, t)),
              (t = $n(e.stateNode, t, 2)),
              (e = gt(e, t, 2)),
              e !== null && (ee(e, 2), Ie(e)));
          }
          function P(e, t, n) {
            if (e.tag === 3) ma(e, e, n);
            else
              for (; t !== null; ) {
                if (t.tag === 3) {
                  ma(t, e, n);
                  break;
                }
                if (t.tag === 1) {
                  var r = t.stateNode;
                  if (
                    typeof t.type.getDerivedStateFromError == `function` ||
                    (typeof r.componentDidCatch == `function` &&
                      (Uu === null || !Uu.has(r)))
                  ) {
                    ((e = E(n, e)),
                      (n = er(2)),
                      (r = gt(t, n, 2)),
                      r !== null && (tr(n, r, t, e), ee(r, 2), Ie(r)));
                    break;
                  }
                }
                t = t.return;
              }
          }
          function ha(e, t, n) {
            var r = e.pingCache;
            if (r === null) {
              r = e.pingCache = new Tu();
              var i = new Set();
              r.set(t, i);
            } else
              ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
            i.has(n) ||
              ((ku = !0), i.add(n), (e = ga.bind(null, e, t, n)), t.then(e, e));
          }
          function ga(e, t, n) {
            var r = e.pingCache;
            (r !== null && r.delete(t),
              (e.pingedLanes |= e.suspendedLanes & n),
              (e.warmLanes &= ~n),
              J === e &&
                (X & n) === n &&
                (Q === 4 || (Q === 3 && (X & 62914560) === X && 300 > Fc() - zu)
                  ? !(q & 2) && Ki(e, 0)
                  : (Nu |= n),
                Fu === X && (Fu = 0)),
              Ie(e));
          }
          function _a(e, t) {
            (t === 0 && (t = y()),
              (e = ut(e, t)),
              e !== null && (ee(e, t), Ie(e)));
          }
          function va(e) {
            var t = e.memoizedState,
              n = 0;
            (t !== null && (n = t.retryLane), _a(e, n));
          }
          function ya(e, t) {
            var n = 0;
            switch (e.tag) {
              case 31:
              case 13:
                var i = e.stateNode,
                  a = e.memoizedState;
                a !== null && (n = a.retryLane);
                break;
              case 19:
                i = e.stateNode;
                break;
              case 22:
                i = e.stateNode._retryCache;
                break;
              default:
                throw Error(r(314));
            }
            (i !== null && i.delete(t), _a(e, n));
          }
          function ba(e, t) {
            return jc(e, t);
          }
          function xa(e, t, n, r) {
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
          function Sa(e) {
            return ((e = e.prototype), !(!e || !e.isReactComponent));
          }
          function Ca(e, n) {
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
              (r.flags = e.flags & 65011712),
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
          function wa(e, t) {
            e.flags &= 65011714;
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
          function Ta(e, n, i, a, o, s) {
            var c = 0;
            if (((a = e), typeof e == `function`)) Sa(e) && (c = 1);
            else if (typeof e == `string`)
              c =
                nc && gc
                  ? rc(e, i, ol.current)
                    ? 26
                    : bc(e)
                      ? 27
                      : 5
                  : nc
                    ? rc(e, i, ol.current)
                      ? 26
                      : 5
                    : gc && bc(e)
                      ? 27
                      : 5;
            else
              e: switch (e) {
                case $a:
                  return (
                    (e = t(31, i, n, o)),
                    (e.elementType = $a),
                    (e.lanes = s),
                    e
                  );
                case Ua:
                  return Ea(i.children, o, s, n);
                case Wa:
                  ((c = 8), (o |= 24));
                  break;
                case Ga:
                  return (
                    (e = t(12, i, n, o | 2)),
                    (e.elementType = Ga),
                    (e.lanes = s),
                    e
                  );
                case Ya:
                  return (
                    (e = t(13, i, n, o)),
                    (e.elementType = Ya),
                    (e.lanes = s),
                    e
                  );
                case Xa:
                  return (
                    (e = t(19, i, n, o)),
                    (e.elementType = Xa),
                    (e.lanes = s),
                    e
                  );
                default:
                  if (typeof e == `object` && e)
                    switch (e.$$typeof) {
                      case qa:
                        c = 10;
                        break e;
                      case Ka:
                        c = 9;
                        break e;
                      case Ja:
                        c = 11;
                        break e;
                      case Za:
                        c = 14;
                        break e;
                      case Qa:
                        ((c = 16), (a = null));
                        break e;
                    }
                  ((c = 29),
                    (i = Error(r(130, e === null ? `null` : typeof e, ``))),
                    (a = null));
              }
            return (
              (n = t(c, i, n, o)),
              (n.elementType = e),
              (n.type = a),
              (n.lanes = s),
              n
            );
          }
          function Ea(e, n, r, i) {
            return ((e = t(7, e, i, n)), (e.lanes = r), e);
          }
          function Da(e, n, r) {
            return ((e = t(6, e, null, n)), (e.lanes = r), e);
          }
          function Oa(e) {
            var n = t(18, null, null, 0);
            return ((n.stateNode = e), n);
          }
          function ka(e, n, r) {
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
          function Aa(e, t, n, r, i, a, o, s, c) {
            ((this.tag = 1),
              (this.containerInfo = e),
              (this.pingCache = this.current = this.pendingChildren = null),
              (this.timeoutHandle = bo),
              (this.callbackNode =
                this.next =
                this.pendingContext =
                this.context =
                this.cancelPendingCommit =
                  null),
              (this.callbackPriority = 0),
              (this.expirationTimes = b(-1)),
              (this.entangledLanes =
                this.shellSuspendCounter =
                this.errorRecoveryDisabledLanes =
                this.expiredLanes =
                this.warmLanes =
                this.pingedLanes =
                this.suspendedLanes =
                this.pendingLanes =
                  0),
              (this.entanglements = b(0)),
              (this.hiddenUpdates = b(null)),
              (this.identifierPrefix = r),
              (this.onUncaughtError = i),
              (this.onCaughtError = a),
              (this.onRecoverableError = o),
              (this.pooledCache = null),
              (this.pooledCacheLanes = 0),
              (this.formState = c),
              (this.incompleteTransitions = new Map()));
          }
          function ja(e, n, r, i, a, o, s, c, l, u, d, f) {
            return (
              (e = new Aa(e, n, r, s, l, u, d, f, c)),
              (n = 1),
              o === !0 && (n |= 24),
              (o = t(3, null, null, n)),
              (e.current = o),
              (o.stateNode = e),
              (n = Ne()),
              n.refCount++,
              (e.pooledCache = n),
              n.refCount++,
              (o.memoizedState = { element: i, isDehydrated: r, cache: n }),
              pt(o),
              e
            );
          }
          function Ma(e) {
            return e ? ((e = wc), e) : wc;
          }
          function Na(e) {
            var t = e._reactInternals;
            if (t === void 0)
              throw typeof e.render == `function`
                ? Error(r(188))
                : ((e = Object.keys(e).join(`,`)), Error(r(268, e)));
            return (
              (e = o(t)),
              (e = e === null ? null : s(e)),
              e === null ? null : so(e.stateNode)
            );
          }
          function Pa(e, t, n, r, i, a) {
            ((i = Ma(i)),
              r.context === null ? (r.context = i) : (r.pendingContext = i),
              (r = ht(t)),
              (r.payload = { element: n }),
              (a = a === void 0 ? null : a),
              a !== null && (r.callback = a),
              (n = gt(e, r, t)),
              n !== null && (zi(n, e, t), _t(n, e, t)));
          }
          function Fa(e, t) {
            if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
              var n = e.retryLane;
              e.retryLane = n !== 0 && n < t ? n : t;
            }
          }
          function Ia(e, t) {
            (Fa(e, t), (e = e.alternate) && Fa(e, t));
          }
          var F = {},
            La = Mt.default,
            Ra = Nt.default,
            za = Object.assign,
            Ba = Symbol.for(`react.element`),
            Va = Symbol.for(`react.transitional.element`),
            Ha = Symbol.for(`react.portal`),
            Ua = Symbol.for(`react.fragment`),
            Wa = Symbol.for(`react.strict_mode`),
            Ga = Symbol.for(`react.profiler`),
            Ka = Symbol.for(`react.consumer`),
            qa = Symbol.for(`react.context`),
            Ja = Symbol.for(`react.forward_ref`),
            Ya = Symbol.for(`react.suspense`),
            Xa = Symbol.for(`react.suspense_list`),
            Za = Symbol.for(`react.memo`),
            Qa = Symbol.for(`react.lazy`),
            $a = Symbol.for(`react.activity`),
            eo = Symbol.for(`react.memo_cache_sentinel`),
            to = Symbol.iterator,
            no = Symbol.for(`react.client.reference`),
            ro = Array.isArray,
            I =
              La.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
            io = e.rendererVersion,
            ao = e.rendererPackageName,
            oo = e.extraDevToolsConfig,
            so = e.getPublicInstance,
            co = e.getRootHostContext,
            lo = e.getChildHostContext,
            uo = e.prepareForCommit,
            fo = e.resetAfterCommit,
            po = e.createInstance;
          e.cloneMutableInstance;
          var mo = e.appendInitialChild,
            ho = e.finalizeInitialChildren,
            go = e.shouldSetTextContent,
            _o = e.createTextInstance;
          e.cloneMutableTextInstance;
          var vo = e.scheduleTimeout,
            yo = e.cancelTimeout,
            bo = e.noTimeout,
            xo = e.isPrimaryRenderer;
          e.warnsIfNotActing;
          var So = e.supportsMutation,
            Co = e.supportsPersistence,
            wo = e.supportsHydration,
            To = e.getInstanceFromNode;
          e.beforeActiveInstanceBlur;
          var Eo = e.preparePortalMount;
          (e.prepareScopeUpdate, e.getInstanceFromScope);
          var Do = e.setCurrentUpdatePriority,
            Oo = e.getCurrentUpdatePriority,
            ko = e.resolveUpdatePriority;
          (e.trackSchedulerEvent, e.resolveEventType, e.resolveEventTimeStamp);
          var Ao = e.shouldAttemptEagerTransition,
            jo = e.detachDeletedInstance;
          e.requestPostPaintCallback;
          var Mo = e.maySuspendCommit,
            No = e.maySuspendCommitOnUpdate,
            Po = e.maySuspendCommitInSyncRender,
            Fo = e.preloadInstance,
            Io = e.startSuspendingCommit,
            Lo = e.suspendInstance;
          e.suspendOnActiveViewTransition;
          var Ro = e.waitForCommitToBeReady;
          e.getSuspendedCommitReason;
          var zo = e.NotPendingTransition,
            Bo = e.HostTransitionContext,
            Vo = e.resetFormInstance;
          e.bindToConsole;
          var Ho = e.supportsMicrotasks,
            Uo = e.scheduleMicrotask,
            Wo = e.supportsTestSelectors,
            Go = e.findFiberRoot,
            Ko = e.getBoundingRect,
            qo = e.getTextContent,
            Jo = e.isHiddenSubtree,
            Yo = e.matchAccessibilityRole,
            Xo = e.setFocusIfFocusable,
            Zo = e.setupIntersectionObserver,
            Qo = e.appendChild,
            $o = e.appendChildToContainer,
            es = e.commitTextUpdate,
            ts = e.commitMount,
            ns = e.commitUpdate,
            rs = e.insertBefore,
            is = e.insertInContainerBefore,
            as = e.removeChild,
            os = e.removeChildFromContainer,
            ss = e.resetTextContent,
            cs = e.hideInstance,
            ls = e.hideTextInstance,
            us = e.unhideInstance,
            ds = e.unhideTextInstance;
          (e.cancelViewTransitionName,
            e.cancelRootViewTransitionName,
            e.restoreRootViewTransitionName,
            e.cloneRootViewTransitionContainer,
            e.removeRootViewTransitionClone,
            e.measureClonedInstance,
            e.hasInstanceChanged,
            e.hasInstanceAffectedParent,
            e.startViewTransition,
            e.startGestureTransition,
            e.stopViewTransition,
            e.getCurrentGestureOffset,
            e.createViewTransitionInstance);
          var fs = e.clearContainer;
          (e.createFragmentInstance,
            e.updateFragmentInstanceFiber,
            e.commitNewChildToFragmentInstance,
            e.deleteChildFromFragmentInstance);
          var ps = e.cloneInstance,
            ms = e.createContainerChildSet,
            hs = e.appendChildToContainerChildSet,
            gs = e.finalizeContainerChildren,
            _s = e.replaceContainerChildren,
            vs = e.cloneHiddenInstance,
            ys = e.cloneHiddenTextInstance,
            bs = e.isSuspenseInstancePending,
            xs = e.isSuspenseInstanceFallback,
            Ss = e.getSuspenseInstanceFallbackErrorDetails,
            Cs = e.registerSuspenseInstanceRetry,
            ws = e.canHydrateFormStateMarker,
            Ts = e.isFormStateMarkerMatching,
            Es = e.getNextHydratableSibling,
            Ds = e.getNextHydratableSiblingAfterSingleton,
            Os = e.getFirstHydratableChild,
            ks = e.getFirstHydratableChildWithinContainer,
            As = e.getFirstHydratableChildWithinActivityInstance,
            js = e.getFirstHydratableChildWithinSuspenseInstance,
            Ms = e.getFirstHydratableChildWithinSingleton,
            Ns = e.canHydrateInstance,
            Ps = e.canHydrateTextInstance,
            Fs = e.canHydrateActivityInstance,
            Is = e.canHydrateSuspenseInstance,
            Ls = e.hydrateInstance,
            Rs = e.hydrateTextInstance,
            zs = e.hydrateActivityInstance,
            Bs = e.hydrateSuspenseInstance,
            Vs = e.getNextHydratableInstanceAfterActivityInstance,
            Hs = e.getNextHydratableInstanceAfterSuspenseInstance,
            Us = e.commitHydratedInstance,
            Ws = e.commitHydratedContainer,
            Gs = e.commitHydratedActivityInstance,
            Ks = e.commitHydratedSuspenseInstance,
            qs = e.finalizeHydratedChildren,
            Js = e.flushHydrationEvents;
          e.clearActivityBoundary;
          var Ys = e.clearSuspenseBoundary;
          e.clearActivityBoundaryFromContainer;
          var Xs = e.clearSuspenseBoundaryFromContainer,
            Zs = e.hideDehydratedBoundary,
            Qs = e.unhideDehydratedBoundary,
            $s = e.shouldDeleteUnhydratedTailInstances;
          (e.diffHydratedPropsForDevWarnings,
            e.diffHydratedTextForDevWarnings,
            e.describeHydratableInstanceForDevWarnings);
          var ec = e.validateHydratableInstance,
            tc = e.validateHydratableTextInstance,
            nc = e.supportsResources,
            rc = e.isHostHoistableType,
            ic = e.getHoistableRoot,
            ac = e.getResource,
            oc = e.acquireResource,
            sc = e.releaseResource,
            cc = e.hydrateHoistable,
            lc = e.mountHoistable,
            uc = e.unmountHoistable,
            dc = e.createHoistableInstance,
            fc = e.prepareToCommitHoistables,
            pc = e.mayResourceSuspendCommit,
            mc = e.preloadResource,
            hc = e.suspendResource,
            gc = e.supportsSingletons,
            _c = e.resolveSingletonInstance,
            vc = e.acquireSingletonInstance,
            yc = e.releaseSingletonInstance,
            bc = e.isHostSingletonType,
            xc = e.isSingletonScope,
            Sc = [],
            Cc = -1,
            wc = {},
            Tc = Math.clz32 ? Math.clz32 : m,
            Ec = Math.log,
            Dc = Math.LN2,
            Oc = 256,
            kc = 262144,
            Ac = 4194304,
            jc = Ra.unstable_scheduleCallback,
            Mc = Ra.unstable_cancelCallback,
            Nc = Ra.unstable_shouldYield,
            Pc = Ra.unstable_requestPaint,
            Fc = Ra.unstable_now,
            Ic = Ra.unstable_ImmediatePriority,
            Lc = Ra.unstable_UserBlockingPriority,
            Rc = Ra.unstable_NormalPriority,
            zc = Ra.unstable_IdlePriority,
            Bc = Ra.log,
            Vc = Ra.unstable_setDisableYieldValue,
            Hc = null,
            Uc = null,
            Wc = typeof Object.is == `function` ? Object.is : oe,
            Gc =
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
                          typeof e == `object` &&
                          e &&
                          typeof e.message == `string`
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
            Kc = Object.prototype.hasOwnProperty,
            qc,
            Jc,
            Yc = !1,
            Xc = new WeakMap(),
            Zc = [],
            Qc = 0,
            $c = null,
            el = 0,
            tl = [],
            nl = 0,
            rl = null,
            il = 1,
            al = ``,
            ol = d(null),
            sl = d(null),
            cl = d(null),
            ll = d(null),
            ul = null,
            L = null,
            R = !1,
            dl = null,
            fl = !1,
            pl = Error(r(519)),
            ml = d(null),
            hl = null,
            gl = null,
            _l =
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
            vl = Ra.unstable_scheduleCallback,
            yl = Ra.unstable_NormalPriority,
            z = {
              $$typeof: qa,
              Consumer: null,
              Provider: null,
              _currentValue: null,
              _currentValue2: null,
              _threadCount: 0,
            },
            bl = null,
            xl = null,
            Sl = !1,
            Cl = !1,
            wl = !1,
            Tl = 0,
            El = null,
            Dl = 0,
            Ol = 0,
            kl = null,
            Al = I.S;
          I.S = function (e, t) {
            ((Bu = Fc()),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                Ge(e, t),
              Al !== null && Al(e, t));
          };
          var jl = d(null),
            Ml = Error(r(460)),
            Nl = Error(r(474)),
            Pl = Error(r(542)),
            Fl = { then: function () {} },
            Il = null,
            Ll = null,
            Rl = 0,
            zl = ot(!0),
            Bl = ot(!1),
            Vl = [],
            Hl = 0,
            Ul = 0,
            Wl = !1,
            Gl = !1,
            Kl = d(null),
            ql = d(0),
            Jl = d(null),
            Yl = null,
            B = d(0),
            Xl = 0,
            V = null,
            H = null,
            U = null,
            Zl = !1,
            Ql = !1,
            $l = !1,
            eu = 0,
            tu = 0,
            nu = null,
            ru = 0,
            iu = {
              readContext: D,
              use: Wt,
              useCallback: O,
              useContext: O,
              useEffect: O,
              useImperativeHandle: O,
              useLayoutEffect: O,
              useInsertionEffect: O,
              useMemo: O,
              useReducer: O,
              useRef: O,
              useState: O,
              useDebugValue: O,
              useDeferredValue: O,
              useTransition: O,
              useSyncExternalStore: O,
              useId: O,
              useHostTransitionStatus: O,
              useFormState: O,
              useActionState: O,
              useOptimistic: O,
              useMemoCache: O,
              useCacheRefresh: O,
            };
          iu.useEffectEvent = O;
          var au = {
              readContext: D,
              use: Wt,
              useCallback: function (e, t) {
                return ((Vt().memoizedState = [e, t === void 0 ? null : t]), e);
              },
              useContext: D,
              useEffect: xn,
              useImperativeHandle: function (e, t, n) {
                ((n = n == null ? null : n.concat([e])),
                  yn(4194308, 4, Dn.bind(null, t, e), n));
              },
              useLayoutEffect: function (e, t) {
                return yn(4194308, 4, e, t);
              },
              useInsertionEffect: function (e, t) {
                yn(4, 2, e, t);
              },
              useMemo: function (e, t) {
                var n = Vt();
                t = t === void 0 ? null : t;
                var r = e();
                if ($l) {
                  S(!0);
                  try {
                    e();
                  } finally {
                    S(!1);
                  }
                }
                return ((n.memoizedState = [r, t]), r);
              },
              useReducer: function (e, t, n) {
                var r = Vt();
                if (n !== void 0) {
                  var i = n(t);
                  if ($l) {
                    S(!0);
                    try {
                      n(t);
                    } finally {
                      S(!1);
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
                  (e = e.dispatch = Bn.bind(null, V, e)),
                  [r.memoizedState, e]
                );
              },
              useRef: function (e) {
                var t = Vt();
                return ((e = { current: e }), (t.memoizedState = e));
              },
              useState: function (e) {
                e = nn(e);
                var t = e.queue,
                  n = Vn.bind(null, V, t);
                return ((t.dispatch = n), [e.memoizedState, n]);
              },
              useDebugValue: kn,
              useDeferredValue: function (e, t) {
                return Mn(Vt(), e, t);
              },
              useTransition: function () {
                var e = nn(!1);
                return (
                  (e = Pn.bind(null, V, e.queue, !0, !1)),
                  (Vt().memoizedState = e),
                  [!1, e]
                );
              },
              useSyncExternalStore: function (e, t, n) {
                var i = V,
                  a = Vt();
                if (R) {
                  if (n === void 0) throw Error(r(407));
                  n = n();
                } else {
                  if (((n = t()), J === null)) throw Error(r(349));
                  X & 127 || Zt(i, t, n);
                }
                a.memoizedState = n;
                var o = { value: n, getSnapshot: t };
                return (
                  (a.queue = o),
                  xn($t.bind(null, i, o, e), [e]),
                  (i.flags |= 2048),
                  _n(9, { destroy: void 0 }, Qt.bind(null, i, o, n, t), null),
                  n
                );
              },
              useId: function () {
                var e = Vt(),
                  t = J.identifierPrefix;
                if (R) {
                  var n = al,
                    r = il;
                  ((n = (r & ~(1 << (32 - Tc(r) - 1))).toString(32) + n),
                    (t = `_` + t + `R_` + n),
                    (n = eu++),
                    0 < n && (t += `H` + n.toString(32)),
                    (t += `_`));
                } else
                  ((n = ru++), (t = `_` + t + `r_` + n.toString(32) + `_`));
                return (e.memoizedState = t);
              },
              useHostTransitionStatus: In,
              useFormState: fn,
              useActionState: fn,
              useOptimistic: function (e) {
                var t = Vt();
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
                  (t = Un.bind(null, V, !0, n)),
                  (n.dispatch = t),
                  [e, t]
                );
              },
              useMemoCache: Gt,
              useCacheRefresh: function () {
                return (Vt().memoizedState = zn.bind(null, V));
              },
              useEffectEvent: function (e) {
                var t = Vt(),
                  n = { impl: e };
                return (
                  (t.memoizedState = n),
                  function () {
                    if (q & 2) throw Error(r(440));
                    return n.impl.apply(void 0, arguments);
                  }
                );
              },
            },
            ou = {
              readContext: D,
              use: Wt,
              useCallback: An,
              useContext: D,
              useEffect: Sn,
              useImperativeHandle: On,
              useInsertionEffect: Tn,
              useLayoutEffect: En,
              useMemo: jn,
              useReducer: qt,
              useRef: vn,
              useState: function () {
                return qt(Kt);
              },
              useDebugValue: kn,
              useDeferredValue: function (e, t) {
                return Nn(A(), H.memoizedState, e, t);
              },
              useTransition: function () {
                var e = qt(Kt)[0],
                  t = A().memoizedState;
                return [typeof e == `boolean` ? e : Ut(e), t];
              },
              useSyncExternalStore: Xt,
              useId: Ln,
              useHostTransitionStatus: In,
              useFormState: pn,
              useActionState: pn,
              useOptimistic: function (e, t) {
                return rn(A(), H, e, t);
              },
              useMemoCache: Gt,
              useCacheRefresh: Rn,
            };
          ou.useEffectEvent = wn;
          var su = {
            readContext: D,
            use: Wt,
            useCallback: An,
            useContext: D,
            useEffect: Sn,
            useImperativeHandle: On,
            useInsertionEffect: Tn,
            useLayoutEffect: En,
            useMemo: jn,
            useReducer: Yt,
            useRef: vn,
            useState: function () {
              return Yt(Kt);
            },
            useDebugValue: kn,
            useDeferredValue: function (e, t) {
              var n = A();
              return H === null ? Mn(n, e, t) : Nn(n, H.memoizedState, e, t);
            },
            useTransition: function () {
              var e = Yt(Kt)[0],
                t = A().memoizedState;
              return [typeof e == `boolean` ? e : Ut(e), t];
            },
            useSyncExternalStore: Xt,
            useId: Ln,
            useHostTransitionStatus: In,
            useFormState: gn,
            useActionState: gn,
            useOptimistic: function (e, t) {
              var n = A();
              return H === null
                ? ((n.baseState = e), [e, n.queue.dispatch])
                : rn(n, H, e, t);
            },
            useMemoCache: Gt,
            useCacheRefresh: Rn,
          };
          su.useEffectEvent = wn;
          var cu = {
              enqueueSetState: function (e, t, n) {
                e = e._reactInternals;
                var r = Li(),
                  i = ht(r);
                ((i.payload = t),
                  n != null && (i.callback = n),
                  (t = gt(e, i, r)),
                  t !== null && (zi(t, e, r), _t(t, e, r)));
              },
              enqueueReplaceState: function (e, t, n) {
                e = e._reactInternals;
                var r = Li(),
                  i = ht(r);
                ((i.tag = 1),
                  (i.payload = t),
                  n != null && (i.callback = n),
                  (t = gt(e, i, r)),
                  t !== null && (zi(t, e, r), _t(t, e, r)));
              },
              enqueueForceUpdate: function (e, t) {
                e = e._reactInternals;
                var n = Li(),
                  r = ht(n);
                ((r.tag = 2),
                  t != null && (r.callback = t),
                  (t = gt(e, r, n)),
                  t !== null && (zi(t, e, n), _t(t, e, n)));
              },
            },
            lu = Error(r(461)),
            W = !1,
            uu = {
              dehydrated: null,
              treeContext: null,
              retryLane: 0,
              hydrationErrors: null,
            },
            du = !1,
            G = !1,
            fu = !1,
            pu = typeof WeakSet == `function` ? WeakSet : Set,
            mu = null,
            K = null,
            hu = !1,
            gu = null,
            _u = 8192,
            vu = {
              getCacheForType: function (e) {
                var t = D(z),
                  n = t.data.get(e);
                return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
              },
              cacheSignal: function () {
                return D(z).controller.signal;
              },
            },
            yu = 0,
            bu = 1,
            xu = 2,
            Su = 3,
            Cu = 4;
          if (typeof Symbol == `function` && Symbol.for) {
            var wu = Symbol.for;
            ((yu = wu(`selector.component`)),
              (bu = wu(`selector.has_pseudo_class`)),
              (xu = wu(`selector.role`)),
              (Su = wu(`selector.test_id`)),
              (Cu = wu(`selector.text`)));
          }
          var Tu = typeof WeakMap == `function` ? WeakMap : Map,
            q = 0,
            J = null,
            Y = null,
            X = 0,
            Z = 0,
            Eu = null,
            Du = !1,
            Ou = !1,
            ku = !1,
            Au = 0,
            Q = 0,
            ju = 0,
            Mu = 0,
            Nu = 0,
            Pu = 0,
            Fu = 0,
            Iu = null,
            Lu = null,
            Ru = !1,
            zu = 0,
            Bu = 0,
            Vu = 1 / 0,
            Hu = null,
            Uu = null,
            $ = 0,
            Wu = null,
            Gu = null,
            Ku = 0,
            qu = 0,
            Ju = null,
            Yu = null,
            Xu = 0,
            Zu = null;
          return (
            (F.attemptContinuousHydration = function (e) {
              if (e.tag === 13 || e.tag === 31) {
                var t = ut(e, 67108864);
                (t !== null && zi(t, e, 67108864), Ia(e, 67108864));
              }
            }),
            (F.attemptHydrationAtCurrentPriority = function (e) {
              if (e.tag === 13 || e.tag === 31) {
                var t = Li();
                t = ie(t);
                var n = ut(e, t);
                (n !== null && zi(n, e, t), Ia(e, t));
              }
            }),
            (F.attemptSynchronousHydration = function (e) {
              switch (e.tag) {
                case 3:
                  if (
                    ((e = e.stateNode), e.current.memoizedState.isDehydrated)
                  ) {
                    var t = h(e.pendingLanes);
                    if (t !== 0) {
                      for (e.pendingLanes |= 2, e.entangledLanes |= 2; t; ) {
                        var n = 1 << (31 - Tc(t));
                        ((e.entanglements[1] |= n), (t &= ~n));
                      }
                      (Ie(e), !(q & 6) && ((Vu = Fc() + 500), Le(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((t = ut(e, 2)), t !== null && zi(t, e, 2), Wi(), Ia(e, 2));
              }
            }),
            (F.batchedUpdates = function (e, t) {
              return e(t);
            }),
            (F.createComponentSelector = function (e) {
              return { $$typeof: yu, value: e };
            }),
            (F.createContainer = function (e, t, n, r, i, a, o, s, c, l) {
              return ja(e, t, !1, null, n, r, a, null, o, s, c, l);
            }),
            (F.createHasPseudoClassSelector = function (e) {
              return { $$typeof: bu, value: e };
            }),
            (F.createHydrationContainer = function (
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
              p,
            ) {
              return (
                (e = ja(n, r, !0, e, i, a, s, p, c, l, u, d)),
                (e.context = Ma(null)),
                (n = e.current),
                (r = Li()),
                (r = ie(r)),
                (i = ht(r)),
                (i.callback = t ?? null),
                gt(n, i, r),
                (t = r),
                (e.current.lanes = t),
                ee(e, t),
                Ie(e),
                e
              );
            }),
            (F.createPortal = function (e, t, n) {
              var r =
                3 < arguments.length && arguments[3] !== void 0
                  ? arguments[3]
                  : null;
              return {
                $$typeof: Ha,
                key: r == null ? null : `` + r,
                children: e,
                containerInfo: t,
                implementation: n,
              };
            }),
            (F.createRoleSelector = function (e) {
              return { $$typeof: xu, value: e };
            }),
            (F.createTestNameSelector = function (e) {
              return { $$typeof: Su, value: e };
            }),
            (F.createTextSelector = function (e) {
              return { $$typeof: Cu, value: e };
            }),
            (F.defaultOnCaughtError = function (e) {
              console.error(e);
            }),
            (F.defaultOnRecoverableError = function (e) {
              Gc(e);
            }),
            (F.defaultOnUncaughtError = function (e) {
              Gc(e);
            }),
            (F.deferredUpdates = function (e) {
              var t = I.T,
                n = Oo();
              try {
                return (Do(32), (I.T = null), e());
              } finally {
                (Do(n), (I.T = t));
              }
            }),
            (F.discreteUpdates = function (e, t, n, r, i) {
              var a = I.T,
                o = Oo();
              try {
                return (Do(2), (I.T = null), e(t, n, r, i));
              } finally {
                (Do(o), (I.T = a), q === 0 && (Vu = Fc() + 500));
              }
            }),
            (F.findAllNodes = Ii),
            (F.findBoundingRects = function (e, t) {
              if (!Wo) throw Error(r(363));
              ((t = Ii(e, t)), (e = []));
              for (var n = 0; n < t.length; n++) e.push(Ko(t[n]));
              for (t = e.length - 1; 0 < t; t--) {
                n = e[t];
                for (
                  var i = n.x,
                    a = i + n.width,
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
                    if (i >= u && o >= f && a <= d && s <= p) {
                      e.splice(t, 1);
                      break;
                    }
                    if (i !== u || n.width !== l.width || p < o || f > s) {
                      if (
                        !(o !== f || n.height !== l.height || d < i || u > a)
                      ) {
                        (u > i && ((l.width += u - i), (l.x = i)),
                          d < a && (l.width = a - u),
                          e.splice(t, 1));
                        break;
                      }
                    } else {
                      (f > o && ((l.height += f - o), (l.y = o)),
                        p < s && (l.height = s - f),
                        e.splice(t, 1));
                      break;
                    }
                  }
              }
              return e;
            }),
            (F.findHostInstance = Na),
            (F.findHostInstanceWithNoPortals = function (e) {
              return (
                (e = o(e)),
                (e = e === null ? null : c(e)),
                e === null ? null : so(e.stateNode)
              );
            }),
            (F.findHostInstanceWithWarning = function (e) {
              return Na(e);
            }),
            (F.flushPassiveEffects = fa),
            (F.flushSyncFromReconciler = function (e) {
              var t = q;
              q |= 1;
              var n = I.T,
                r = Oo();
              try {
                if ((Do(2), (I.T = null), e)) return e();
              } finally {
                (Do(r), (I.T = n), (q = t), !(q & 6) && Le(0, !1));
              }
            }),
            (F.flushSyncWork = Wi),
            (F.focusWithin = function (e, t) {
              if (!Wo) throw Error(r(363));
              for (
                e = Mi(e), t = Fi(e, t), t = Array.from(t), e = 0;
                e < t.length;

              ) {
                var n = t[e++],
                  i = n.tag;
                if (!Jo(n)) {
                  if ((i === 5 || i === 26 || i === 27) && Xo(n.stateNode))
                    return !0;
                  for (n = n.child; n !== null; ) (t.push(n), (n = n.sibling));
                }
              }
              return !1;
            }),
            (F.getFindAllNodesFailureDescription = function (e, t) {
              if (!Wo) throw Error(r(363));
              var n = 0,
                i = [];
              e = [Mi(e), 0];
              for (var a = 0; a < e.length; ) {
                var o = e[a++],
                  s = o.tag,
                  c = e[a++],
                  l = t[c];
                if (
                  ((s !== 5 && s !== 26 && s !== 27) || !Jo(o)) &&
                  (Ni(o, l) && (i.push(Pi(l)), c++, c > n && (n = c)),
                  c < t.length)
                )
                  for (o = o.child; o !== null; )
                    (e.push(o, c), (o = o.sibling));
              }
              if (n < t.length) {
                for (e = []; n < t.length; n++) e.push(Pi(t[n]));
                return (
                  `findAllNodes was able to match part of the selector:
  ` +
                  (i.join(` > `) +
                    `

No matching component was found for:
  `) +
                  e.join(` > `)
                );
              }
              return null;
            }),
            (F.getPublicRootInstance = function (e) {
              if (((e = e.current), !e.child)) return null;
              switch (e.child.tag) {
                case 27:
                case 5:
                  return so(e.child.stateNode);
                default:
                  return e.child.stateNode;
              }
            }),
            (F.injectIntoDevTools = function () {
              var e = {
                bundleType: 0,
                version: io,
                rendererPackageName: ao,
                currentDispatcherRef: I,
                reconcilerVersion: `19.2.0`,
              };
              if (
                (oo !== null && (e.rendererConfig = oo),
                typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u`)
              )
                e = !1;
              else {
                var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
                if (t.isDisabled || !t.supportsFiber) e = !0;
                else {
                  try {
                    ((Hc = t.inject(e)), (Uc = t));
                  } catch {}
                  e = !!t.checkDCE;
                }
              }
              return e;
            }),
            (F.isAlreadyRendering = function () {
              return !!(q & 6);
            }),
            (F.observeVisibleRects = function (e, t, n, i) {
              if (!Wo) throw Error(r(363));
              e = Ii(e, t);
              var a = Zo(e, n, i).disconnect;
              return {
                disconnect: function () {
                  a();
                },
              };
            }),
            (F.shouldError = function () {
              return null;
            }),
            (F.shouldSuspend = function () {
              return !1;
            }),
            (F.startHostTransition = function (e, t, i, a) {
              if (e.tag !== 5) throw Error(r(476));
              var o = Fn(e).queue;
              Pn(
                e,
                o,
                t,
                zo,
                i === null
                  ? n
                  : function () {
                      var t = Fn(e);
                      return (
                        t.next === null && (t = e.alternate.memoizedState),
                        Hn(e, t.next.queue, {}, Li()),
                        i(a)
                      );
                    },
              );
            }),
            (F.updateContainer = function (e, t, n, r) {
              var i = t.current,
                a = Li();
              return (Pa(i, a, e, t, n, r), a);
            }),
            (F.updateContainerSync = function (e, t, n, r) {
              return (Pa(t.current, 2, e, t, n, r), 2);
            }),
            F
          );
        }),
          (e.exports.default = e.exports),
          Object.defineProperty(e.exports, "__esModule", { value: !0 }));
      })(rn)),
    rn.exports
  );
}
function st() {
  return (on || ((on = 1), (nn.exports = ot())), nn.exports);
}
function ct(e) {
  let t = sn(e);
  return (t.injectIntoDevTools(), t);
}
function lt(e) {
  if (pn(e)) {
    let t = `${fn++}`;
    return ((ln[t] = e), t);
  }
  Object.assign(ln, e);
}
function ut(e, t) {
  let n = dn(e),
    r = ln[n];
  if (e !== `primitive` && !r)
    throw Error(
      `R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`,
    );
  if (e === `primitive` && !t.object)
    throw Error(`R3F: Primitives without 'object' are invalid!`);
  if (t.args !== void 0 && !Array.isArray(t.args))
    throw Error(`R3F: The args prop must be an array!`);
}
function dt(e, t, n) {
  var r;
  return (
    (e = dn(e) in ln ? e : e.replace(un, ``)),
    ut(e, t),
    e === `primitive` &&
      (r = t.object) != null &&
      r.__r3f &&
      delete t.object.__r3f,
    Be(t.object, n, e, t)
  );
}
function ft(e) {
  if (!e.isHidden) {
    var t;
    (e.props.attach && (t = e.parent) != null && t.object
      ? Ue(e.parent, e)
      : Gt(e.object) && (e.object.visible = !1),
      (e.isHidden = !0),
      qe(e));
  }
}
function pt(e) {
  if (e.isHidden) {
    var t;
    (e.props.attach && (t = e.parent) != null && t.object
      ? He(e.parent, e)
      : Gt(e.object) && e.props.visible !== !1 && (e.object.visible = !0),
      (e.isHidden = !1),
      qe(e));
  }
}
function mt(e, t, n) {
  let r = t.root.getState();
  if (e.parent || e.object === r.scene) {
    if (!t.object) {
      let e = ln[dn(t.type)];
      ((t.object = t.props.object ?? new e(...(t.props.args ?? []))),
        (t.object.__r3f = t));
    }
    if ((Ke(t.object, t.props), t.props.attach)) He(e, t);
    else if (Gt(t.object) && Gt(e.object)) {
      let r = e.object.children.indexOf(n?.object);
      if (n && r !== -1) {
        let n = e.object.children.indexOf(t.object);
        if (n !== -1) {
          e.object.children.splice(n, 1);
          let i = n < r ? r - 1 : r;
          e.object.children.splice(i, 0, t.object);
        } else
          ((t.object.parent = e.object),
            e.object.children.splice(r, 0, t.object),
            t.object.dispatchEvent({ type: `added` }),
            e.object.dispatchEvent({ type: `childadded`, child: t.object }));
      } else e.object.add(t.object);
    }
    for (let e of t.children) mt(t, e);
    qe(t);
  }
}
function ht(e, t) {
  t && ((t.parent = e), e.children.push(t), mt(e, t));
}
function gt(e, t, n) {
  if (!t || !n) return;
  t.parent = e;
  let r = e.children.indexOf(n);
  (r === -1 ? e.children.push(t) : e.children.splice(r, 0, t), mt(e, t, n));
}
function _t(e) {
  if (typeof e.dispose == `function`) {
    let t = () => {
      try {
        e.dispose();
      } catch {}
    };
    typeof IS_REACT_ACT_ENVIRONMENT < `u`
      ? t()
      : (0, Nt.unstable_scheduleCallback)(Nt.unstable_IdlePriority, t);
  }
}
function vt(e, t, n) {
  if (!t) return;
  t.parent = null;
  let r = e.children.indexOf(t);
  (r !== -1 && e.children.splice(r, 1),
    t.props.attach
      ? Ue(e, t)
      : Gt(t.object) &&
        Gt(e.object) &&
        (e.object.remove(t.object), Qe(je(t), t.object)));
  let i = t.props.dispose !== null && n !== !1;
  for (let e = t.children.length - 1; e >= 0; e--) {
    let n = t.children[e];
    vt(t, n, i);
  }
  ((t.children.length = 0),
    delete t.object.__r3f,
    i && t.type !== `primitive` && t.object.type !== `Scene` && _t(t.object),
    n === void 0 && qe(t));
}
function yt(e, t) {
  for (let n of [e, e.alternate])
    if (n !== null) {
      if (typeof n.ref == `function`) {
        n.refCleanup == null || n.refCleanup();
        let e = n.ref(t);
        typeof e == `function` && (n.refCleanup = e);
      } else n.ref && (n.ref.current = t);
    }
}
function bt() {
  for (let [e] of mn) {
    let t = e.parent;
    if (t) {
      e.props.attach
        ? Ue(t, e)
        : Gt(e.object) && Gt(t.object) && t.object.remove(e.object);
      for (let t of e.children)
        t.props.attach
          ? Ue(e, t)
          : Gt(t.object) && Gt(e.object) && e.object.remove(t.object);
    }
    (e.isHidden && pt(e),
      e.object.__r3f && delete e.object.__r3f,
      e.type !== `primitive` && _t(e.object));
  }
  for (let [e, t, n] of mn) {
    e.props = t;
    let r = e.parent;
    if (r) {
      let t = ln[dn(e.type)],
        i = e.object;
      ((e.object = e.props.object ?? new t(...(e.props.args ?? []))),
        (e.object.__r3f = e),
        yt(n, e.object),
        Ze(je(e), i, e.object),
        Ke(e.object, e.props),
        e.props.attach
          ? He(r, e)
          : Gt(e.object) && Gt(r.object) && r.object.add(e.object));
      for (let t of e.children)
        t.props.attach
          ? He(e, t)
          : Gt(t.object) && Gt(e.object) && e.object.add(t.object);
      qe(e);
    }
  }
  mn.length = 0;
}
function xt(e, t) {
  if (
    !t &&
    typeof HTMLCanvasElement < `u` &&
    e instanceof HTMLCanvasElement &&
    e.parentElement
  ) {
    let {
      width: t,
      height: n,
      top: r,
      left: i,
    } = e.parentElement.getBoundingClientRect();
    return { width: t, height: n, top: r, left: i };
  }
  return !t && typeof OffscreenCanvas < `u` && e instanceof OffscreenCanvas
    ? { width: e.width, height: e.height, top: 0, left: 0 }
    : { width: 0, height: 0, top: 0, left: 0, ...t };
}
function St(e) {
  let t = xn.get(e),
    n = t?.fiber,
    r = t?.store;
  t && console.warn(`R3F.createRoot should only be called once!`);
  let i = typeof reportError == `function` ? reportError : console.error,
    a = r || Jt(kt, At),
    o = n || bn.createContainer(a, Zt, null, !1, null, ``, i, i, i, null);
  t || xn.set(e, { fiber: o, store: a });
  let s,
    c,
    l = !1,
    u = null;
  return {
    async configure(t = {}) {
      let n;
      u = new Promise((e) => (n = e));
      let {
          gl: r,
          size: i,
          scene: o,
          events: d,
          onCreated: p,
          shadows: g = !1,
          linear: _ = !1,
          flat: b = !1,
          legacy: x = !1,
          orthographic: te = !1,
          frameloop: re = `always`,
          dpr: ae = [1, 2],
          performance: S,
          raycaster: oe,
          camera: C,
          onPointerMissed: se,
        } = t,
        w = a.getState(),
        T = w.gl;
      if (!w.gl) {
        let t = {
            canvas: e,
            powerPreference: `high-performance`,
            antialias: !0,
            alpha: !0,
          },
          n = typeof r == `function` ? await r(t) : r;
        ((T = Kt(n) ? n : new ie({ ...t, ...r })), w.set({ gl: T }));
      }
      let E = w.raycaster;
      E || w.set({ raycaster: (E = new m()) });
      let { params: ce, ...le } = oe || {};
      if (
        (k.equ(le, E, Sn) || Ke(E, { ...le }),
        k.equ(ce, E.params, Sn) || Ke(E, { params: { ...E.params, ...ce } }),
        !w.camera || (w.camera === c && !k.equ(c, C, Sn)))
      ) {
        c = C;
        let e = C?.isCamera,
          t = e
            ? C
            : te
              ? new ee(0, 0, 0, 0, 0.1, 1e3)
              : new h(75, 0, 0.1, 1e3);
        (e ||
          ((t.position.z = 5),
          C &&
            (Ke(t, C),
            t.manual ||
              ((`aspect` in C ||
                `left` in C ||
                `right` in C ||
                `bottom` in C ||
                `top` in C) &&
                ((t.manual = !0), t.updateProjectionMatrix()))),
          !w.camera && !(C != null && C.rotation) && t.lookAt(0, 0, 0)),
          w.set({ camera: t }),
          (E.camera = t));
      }
      if (!w.scene) {
        let e;
        (o != null && o.isScene
          ? ((e = o), Be(e, a, ``, {}))
          : ((e = new v()), Be(e, a, ``, {}), o && Ke(e, o)),
          w.set({ scene: e }));
      }
      d && !w.events.handlers && w.set({ events: d(a) });
      let ue = xt(e, i);
      if (
        (k.equ(ue, w.size, Sn) ||
          w.setSize(ue.width, ue.height, ue.top, ue.left),
        ae && w.viewport.dpr !== Fe(ae) && w.setDpr(ae),
        w.frameloop !== re && w.setFrameloop(re),
        w.onPointerMissed || w.set({ onPointerMissed: se }),
        S &&
          !k.equ(S, w.performance, Sn) &&
          w.set((e) => ({ performance: { ...e.performance, ...S } })),
        !w.xr)
      ) {
        let e = (e, t) => {
            let n = a.getState();
            n.frameloop !== `never` && At(e, !0, n, t);
          },
          t = () => {
            let t = a.getState();
            ((t.gl.xr.enabled = t.gl.xr.isPresenting),
              t.gl.xr.setAnimationLoop(t.gl.xr.isPresenting ? e : null),
              t.gl.xr.isPresenting || kt(t));
          },
          n = {
            connect() {
              let e = a.getState().gl;
              (e.xr.addEventListener(`sessionstart`, t),
                e.xr.addEventListener(`sessionend`, t));
            },
            disconnect() {
              let e = a.getState().gl;
              (e.xr.removeEventListener(`sessionstart`, t),
                e.xr.removeEventListener(`sessionend`, t));
            },
          };
        (typeof T.xr?.addEventListener == `function` && n.connect(),
          w.set({ xr: n }));
      }
      if (T.shadowMap) {
        let e = T.shadowMap.enabled,
          t = T.shadowMap.type;
        if (((T.shadowMap.enabled = !!g), k.boo(g))) T.shadowMap.type = 2;
        else if (k.str(g)) {
          let e = { basic: 0, percentage: 1, soft: 2, variance: 3 };
          T.shadowMap.type = e[g] ?? 2;
        } else k.obj(g) && Object.assign(T.shadowMap, g);
        (e !== T.shadowMap.enabled || t !== T.shadowMap.type) &&
          (T.shadowMap.needsUpdate = !0);
      }
      return (
        (y.enabled = !x),
        l || ((T.outputColorSpace = _ ? f : ne), (T.toneMapping = b ? 0 : 4)),
        w.legacy !== x && w.set(() => ({ legacy: x })),
        w.linear !== _ && w.set(() => ({ linear: _ })),
        w.flat !== b && w.set(() => ({ flat: b })),
        r && !k.fun(r) && !Kt(r) && !k.equ(r, T, Sn) && Ke(T, r),
        (s = p),
        (l = !0),
        n(),
        this
      );
    },
    render(t) {
      return (
        !l && !u && this.configure(),
        u.then(() => {
          bn.updateContainer(
            (0, Pt.jsx)(Ct, {
              store: a,
              children: t,
              onCreated: s,
              rootElement: e,
            }),
            o,
            null,
            () => void 0,
          );
        }),
        a
      );
    },
    unmount() {
      wt(e);
    },
  };
}
function Ct({ store: e, children: t, onCreated: n, rootElement: r }) {
  return (
    Rt(() => {
      let t = e.getState();
      (t.set((e) => ({ internal: { ...e.internal, active: !0 } })),
        n && n(t),
        e.getState().events.connected ||
          t.events.connect == null ||
          t.events.connect(r));
    }, []),
    (0, Pt.jsx)(qt.Provider, { value: e, children: t })
  );
}
function wt(e, t) {
  let n = xn.get(e),
    r = n?.fiber;
  if (r) {
    let i = n?.store.getState();
    (i && (i.internal.active = !1),
      bn.updateContainer(null, r, null, () => {
        i &&
          setTimeout(() => {
            try {
              var n, r, a, o;
              (i.events.disconnect == null || i.events.disconnect(),
                (n = i.gl) == null ||
                  (r = n.renderLists) == null ||
                  r.dispose == null ||
                  r.dispose(),
                (a = i.gl) == null ||
                  a.forceContextLoss == null ||
                  a.forceContextLoss(),
                (o = i.gl) != null && o.xr && i.xr.disconnect(),
                Re(i.scene),
                xn.delete(e),
                t && t(e));
            } catch {}
          }, 500);
      }));
  }
}
function Tt(e, t) {
  if (e.size) for (let { callback: n } of e.values()) n(t);
}
function Et(e, t) {
  switch (e) {
    case `before`:
      return Tt(Cn, t);
    case `after`:
      return Tt(wn, t);
    case `tail`:
      return Tt(Tn, t);
  }
}
function Dt(e, t, n) {
  let r = t.clock.getDelta();
  (t.frameloop === `never` &&
    typeof e == `number` &&
    ((r = e - t.clock.elapsedTime),
    (t.clock.oldTime = t.clock.elapsedTime),
    (t.clock.elapsedTime = e)),
    (En = t.internal.subscribers));
  for (let e = 0; e < En.length; e++)
    ((Dn = En[e]), Dn.ref.current(Dn.store.getState(), r, n));
  return (
    !t.internal.priority && t.gl.render && t.gl.render(t.scene, t.camera),
    (t.internal.frames = Math.max(0, t.internal.frames - 1)),
    t.frameloop === `always` ? 1 : t.internal.frames
  );
}
function Ot(e) {
  ((jn = requestAnimationFrame(Ot)),
    (On = !0),
    (An = 0),
    Et(`before`, e),
    (kn = !0));
  for (let n of xn.values()) {
    var t;
    ((Mn = n.store.getState()),
      Mn.internal.active &&
        (Mn.frameloop === `always` || Mn.internal.frames > 0) &&
        !((t = Mn.gl.xr) != null && t.isPresenting) &&
        (An += Dt(e, Mn)));
  }
  if (((kn = !1), Et(`after`, e), An === 0))
    return (Et(`tail`, e), (On = !1), cancelAnimationFrame(jn));
}
function kt(e, t = 1) {
  var n;
  if (!e) return xn.forEach((e) => kt(e.store.getState(), t));
  ((n = e.gl.xr) != null && n.isPresenting) ||
    !e.internal.active ||
    e.frameloop === `never` ||
    (t > 1
      ? (e.internal.frames = Math.min(60, e.internal.frames + t))
      : kn
        ? (e.internal.frames = 2)
        : (e.internal.frames = 1),
    On || ((On = !0), requestAnimationFrame(Ot)));
}
function At(e, t = !0, n, r) {
  if ((t && Et(`before`, e), n)) Dt(e, n, r);
  else for (let t of xn.values()) Dt(e, t.store.getState());
  t && Et(`after`, e);
}
function jt(e) {
  let { handlePointer: t } = $e(e);
  return {
    priority: 1,
    enabled: !0,
    compute(e, t, n) {
      (t.pointer.set(
        (e.offsetX / t.size.width) * 2 - 1,
        -(e.offsetY / t.size.height) * 2 + 1,
      ),
        t.raycaster.setFromCamera(t.pointer, t.camera));
    },
    connected: void 0,
    handlers: Object.keys(Nn).reduce((e, n) => ({ ...e, [n]: t(n) }), {}),
    update: () => {
      var t;
      let { events: n, internal: r } = e.getState();
      (t = r.lastEvent) != null &&
        t.current &&
        n.handlers &&
        n.handlers.onPointerMove(r.lastEvent.current);
    },
    connect: (t) => {
      let { set: n, events: r } = e.getState();
      if (
        (r.disconnect == null || r.disconnect(),
        n((e) => ({ events: { ...e.events, connected: t } })),
        r.handlers)
      )
        for (let e in r.handlers) {
          let n = r.handlers[e],
            [i, a] = Nn[e];
          t.addEventListener(i, n, { passive: a });
        }
    },
    disconnect: () => {
      let { set: t, events: n } = e.getState();
      if (n.connected) {
        if (n.handlers)
          for (let e in n.handlers) {
            let t = n.handlers[e],
              [r] = Nn[e];
            n.connected.removeEventListener(r, t);
          }
        t((e) => ({ events: { ...e.events, connected: void 0 } }));
      }
    },
  };
}
var O,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  k,
  Bt,
  Vt,
  A,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn;
function Pn() {
  return (Pn = e(() => {
    ((O = t(r())),
      (Mt = t(r())),
      ae(),
      fe(),
      be(),
      (Nt = t(n())),
      (Pt = i()),
      D(),
      (Ft = (e) => e && e.isOrthographicCamera),
      (It = (e) => e && e.hasOwnProperty(`current`)),
      (Lt = (e) =>
        e != null &&
        (typeof e == `string` || typeof e == `number` || e.isColor)),
      (Rt = ((e, t) =>
        typeof window < `u` &&
        ((e = window.document)?.createElement ||
          (t = window.navigator)?.product === `ReactNative`))()
        ? O.useLayoutEffect
        : O.useEffect),
      (zt = ((e) => (
        (e = class extends O.Component {
          constructor(...e) {
            (super(...e), (this.state = { error: !1 }));
          }
          componentDidCatch(e) {
            this.props.set(e);
          }
          render() {
            return this.state.error ? null : this.props.children;
          }
        }),
        (e.getDerivedStateFromError = () => ({ error: !0 })),
        e
      ))()),
      (k = {
        obj: (e) => e === Object(e) && !k.arr(e) && typeof e != `function`,
        fun: (e) => typeof e == `function`,
        str: (e) => typeof e == `string`,
        num: (e) => typeof e == `number`,
        boo: (e) => typeof e == `boolean`,
        und: (e) => e === void 0,
        nul: (e) => e === null,
        arr: (e) => Array.isArray(e),
        equ(
          e,
          t,
          {
            arrays: n = `shallow`,
            objects: r = `reference`,
            strict: i = !0,
          } = {},
        ) {
          if (typeof e != typeof t || !!e != !!t) return !1;
          if (k.str(e) || k.num(e) || k.boo(e)) return e === t;
          let a = k.obj(e);
          if (a && r === `reference`) return e === t;
          let o = k.arr(e);
          if (o && n === `reference`) return e === t;
          if ((o || a) && e === t) return !0;
          let s;
          for (s in e) if (!(s in t)) return !1;
          if (a && n === `shallow` && r === `shallow`) {
            for (s in i ? t : e)
              if (!k.equ(e[s], t[s], { strict: i, objects: `reference` }))
                return !1;
          } else for (s in i ? t : e) if (e[s] !== t[s]) return !1;
          if (k.und(s)) {
            if (
              (o && e.length === 0 && t.length === 0) ||
              (a && Object.keys(e).length === 0 && Object.keys(t).length === 0)
            )
              return !0;
            if (e !== t) return !1;
          }
          return !0;
        },
      }),
      (Bt = [`children`, `key`, `ref`]),
      (Vt = /-\d+$/),
      (A = [
        ...Bt,
        `args`,
        `dispose`,
        `attach`,
        `object`,
        `onUpdate`,
        `dispose`,
      ]),
      (Ht = new Map()),
      (Ut = [
        `map`,
        `emissiveMap`,
        `sheenColorMap`,
        `specularColorMap`,
        `envMap`,
      ]),
      (Wt = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/),
      (Gt = (e) => e?.isObject3D),
      (Kt = (e) => !!(e != null && e.render)),
      (qt = O.createContext(null)),
      (Jt = (e, t) => {
        let n = de((n, r) => {
            let i = new u(),
              a = new u(),
              o = new u();
            function s(e = r().camera, t = a, n = r().size) {
              let { width: s, height: c, top: l, left: u } = n,
                d = s / c;
              t.isVector3 ? o.copy(t) : o.set(...t);
              let f = e.getWorldPosition(i).distanceTo(o);
              if (Ft(e))
                return {
                  width: s / e.zoom,
                  height: c / e.zoom,
                  top: l,
                  left: u,
                  factor: 1,
                  distance: f,
                  aspect: d,
                };
              {
                let t = (e.fov * Math.PI) / 180,
                  n = 2 * Math.tan(t / 2) * f,
                  r = (s / c) * n;
                return {
                  width: r,
                  height: n,
                  top: l,
                  left: u,
                  factor: s / r,
                  distance: f,
                  aspect: d,
                };
              }
            }
            let c,
              l = (e) =>
                n((t) => ({ performance: { ...t.performance, current: e } })),
              d = new _();
            return {
              set: n,
              get: r,
              gl: null,
              camera: null,
              raycaster: null,
              events: { priority: 1, enabled: !0, connected: !1 },
              scene: null,
              xr: null,
              invalidate: (t = 1) => e(r(), t),
              advance: (e, n) => t(e, n, r()),
              legacy: !1,
              linear: !1,
              flat: !1,
              controls: null,
              clock: new g(),
              pointer: d,
              mouse: d,
              frameloop: `always`,
              onPointerMissed: void 0,
              performance: {
                current: 1,
                min: 0.5,
                max: 1,
                debounce: 200,
                regress: () => {
                  let e = r();
                  (c && clearTimeout(c),
                    e.performance.current !== e.performance.min &&
                      l(e.performance.min),
                    (c = setTimeout(
                      () => l(r().performance.max),
                      e.performance.debounce,
                    )));
                },
              },
              size: { width: 0, height: 0, top: 0, left: 0 },
              viewport: {
                initialDpr: 0,
                dpr: 0,
                width: 0,
                height: 0,
                top: 0,
                left: 0,
                aspect: 0,
                distance: 0,
                factor: 0,
                getCurrentViewport: s,
              },
              setEvents: (e) =>
                n((t) => ({ ...t, events: { ...t.events, ...e } })),
              setSize: (e, t, i = 0, o = 0) => {
                let c = r().camera,
                  l = { width: e, height: t, top: i, left: o };
                n((e) => ({
                  size: l,
                  viewport: { ...e.viewport, ...s(c, a, l) },
                }));
              },
              setDpr: (e) =>
                n((t) => {
                  let n = Fe(e);
                  return {
                    viewport: {
                      ...t.viewport,
                      dpr: n,
                      initialDpr: t.viewport.initialDpr || n,
                    },
                  };
                }),
              setFrameloop: (e = `always`) => {
                let t = r().clock;
                (t.stop(),
                  (t.elapsedTime = 0),
                  e !== `never` && (t.start(), (t.elapsedTime = 0)),
                  n(() => ({ frameloop: e })));
              },
              previousRoot: void 0,
              internal: {
                interaction: [],
                hovered: new Map(),
                subscribers: [],
                initialClick: [0, 0],
                initialHits: [],
                capturedMap: new Map(),
                lastEvent: O.createRef(),
                active: !1,
                frames: 0,
                priority: 0,
                subscribe: (e, t, n) => {
                  let i = r().internal;
                  return (
                    (i.priority += +(t > 0)),
                    i.subscribers.push({ ref: e, priority: t, store: n }),
                    (i.subscribers = i.subscribers.sort(
                      (e, t) => e.priority - t.priority,
                    )),
                    () => {
                      let n = r().internal;
                      n != null &&
                        n.subscribers &&
                        ((n.priority -= +(t > 0)),
                        (n.subscribers = n.subscribers.filter(
                          (t) => t.ref !== e,
                        )));
                    }
                  );
                },
              },
            };
          }),
          r = n.getState(),
          i = r.size,
          a = r.viewport.dpr,
          o = r.camera;
        return (
          n.subscribe(() => {
            let {
              camera: e,
              size: t,
              viewport: r,
              gl: s,
              set: c,
            } = n.getState();
            if (t.width !== i.width || t.height !== i.height || r.dpr !== a) {
              ((i = t),
                (a = r.dpr),
                Je(e, t),
                r.dpr > 0 && s.setPixelRatio(r.dpr));
              let n =
                typeof HTMLCanvasElement < `u` &&
                s.domElement instanceof HTMLCanvasElement;
              s.setSize(t.width, t.height, n);
            }
            e !== o &&
              ((o = e),
              c((t) => ({
                viewport: {
                  ...t.viewport,
                  ...t.viewport.getCurrentViewport(e),
                },
              })));
          }),
          n.subscribe((t) => e(t)),
          n
        );
      }),
      (Yt = new WeakMap()),
      (Xt = (e) => typeof e == `function` && e?.prototype?.constructor === e),
      (it.preload = function (e, t, n) {
        let r = Array.isArray(t) ? t : [t];
        return ve(rt(n), [e, ...r]);
      }),
      (it.clear = function (e, t) {
        return ye([e, ...(Array.isArray(t) ? t : [t])]);
      }),
      (Zt = 1),
      (Qt = 8),
      ($t = 32),
      (en = 2),
      (tn = {
        name: `@react-three/fiber`,
        version: `9.6.1`,
        description: `A React renderer for Threejs`,
        keywords: [`react`, `renderer`, `fiber`, `three`, `threejs`],
        author: `Paul Henschel (https://github.com/drcmda)`,
        license: `MIT`,
        maintainers: [
          `Josh Ellis (https://github.com/joshuaellis)`,
          `Cody Bennett (https://github.com/codyjasonbennett)`,
          `Kris Baumgarter (https://github.com/krispya)`,
        ],
        bugs: { url: `https://github.com/pmndrs/react-three-fiber/issues` },
        homepage: `https://github.com/pmndrs/react-three-fiber#readme`,
        repository: {
          type: `git`,
          url: `git+https://github.com/pmndrs/react-three-fiber.git`,
        },
        collective: {
          type: `opencollective`,
          url: `https://opencollective.com/react-three-fiber`,
        },
        main: `dist/react-three-fiber.cjs.js`,
        module: `dist/react-three-fiber.esm.js`,
        types: `dist/react-three-fiber.cjs.d.ts`,
        "react-native": `native/dist/react-three-fiber-native.cjs.js`,
        sideEffects: !1,
        preconstruct: { entrypoints: [`index.tsx`, `native.tsx`] },
        scripts: { prebuild: `cp ../../readme.md readme.md` },
        devDependencies: {
          "@types/react-reconciler": `^0.32.3`,
          "react-reconciler": `^0.33.0`,
        },
        dependencies: {
          "@babel/runtime": `^7.17.8`,
          "@types/webxr": `*`,
          "base64-js": `^1.5.1`,
          buffer: `^6.0.3`,
          "its-fine": `^2.0.0`,
          "react-use-measure": `^2.1.7`,
          scheduler: `^0.27.0`,
          "suspend-react": `^0.1.3`,
          "use-sync-external-store": `^1.4.0`,
          zustand: `^5.0.3`,
        },
        peerDependencies: {
          expo: `>=43.0`,
          "expo-asset": `>=8.4`,
          "expo-file-system": `>=11.0`,
          "expo-gl": `>=11.0`,
          react: `>=19 <19.3`,
          "react-dom": `>=19 <19.3`,
          "react-native": `>=0.78`,
          three: `>=0.156`,
        },
        peerDependenciesMeta: {
          "react-dom": { optional: !0 },
          "react-native": { optional: !0 },
          expo: { optional: !0 },
          "expo-asset": { optional: !0 },
          "expo-file-system": { optional: !0 },
          "expo-gl": { optional: !0 },
        },
      }),
      (nn = { exports: {} }),
      (rn = { exports: {} }),
      rn.exports,
      { exports: {} }.exports,
      (sn = at(st())),
      (cn = 0),
      (ln = {}),
      (un = /^three(?=[A-Z])/),
      (dn = (e) => `${e[0].toUpperCase()}${e.slice(1)}`),
      (fn = 0),
      (pn = (e) => typeof e == `function`),
      (mn = []),
      (hn = () => {}),
      (gn = {}),
      (_n = cn),
      (vn = 0),
      (yn = 4),
      (bn = ct({
        isPrimaryRenderer: !1,
        warnsIfNotActing: !1,
        supportsMutation: !0,
        supportsPersistence: !1,
        supportsHydration: !1,
        createInstance: dt,
        removeChild: vt,
        appendChild: ht,
        appendInitialChild: ht,
        insertBefore: gt,
        appendChildToContainer(e, t) {
          let n = e.getState().scene.__r3f;
          t && n && ht(n, t);
        },
        removeChildFromContainer(e, t) {
          let n = e.getState().scene.__r3f;
          t && n && vt(n, t);
        },
        insertInContainerBefore(e, t, n) {
          let r = e.getState().scene.__r3f;
          t && n && r && gt(r, t, n);
        },
        getRootHostContext: () => gn,
        getChildHostContext: () => gn,
        commitUpdate(e, t, n, r, i) {
          var a;
          ut(t, r);
          let o = !1;
          if (
            (e.type === `primitive` && n.object !== r.object
              ? (o = !0)
              : r.args?.length === n.args?.length
                ? (a = r.args) != null &&
                  a.some((e, t) => e !== n.args?.[t]) &&
                  (o = !0)
                : (o = !0),
            o)
          )
            mn.push([e, { ...r }, i]);
          else {
            let t = Ge(e, r);
            Object.keys(t).length &&
              (Object.assign(e.props, t), Ke(e.object, t));
          }
          (i.sibling === null || (i.flags & yn) === vn) && bt();
        },
        finalizeInitialChildren: () => !1,
        commitMount() {},
        getPublicInstance: (e) => e?.object,
        prepareForCommit: () => null,
        preparePortalMount: (e) => Be(e.getState().scene, e, ``, {}),
        resetAfterCommit: () => {},
        shouldSetTextContent: () => !1,
        clearContainer: () => !1,
        hideInstance: ft,
        unhideInstance: pt,
        createTextInstance: hn,
        hideTextInstance: hn,
        unhideTextInstance: hn,
        scheduleTimeout: typeof setTimeout == `function` ? setTimeout : void 0,
        cancelTimeout:
          typeof clearTimeout == `function` ? clearTimeout : void 0,
        noTimeout: -1,
        getInstanceFromNode: () => null,
        beforeActiveInstanceBlur() {},
        afterActiveInstanceBlur() {},
        detachDeletedInstance() {},
        prepareScopeUpdate() {},
        getInstanceFromScope: () => null,
        shouldAttemptEagerTransition: () => !1,
        trackSchedulerEvent: () => {},
        resolveEventType: () => null,
        resolveEventTimeStamp: () => -1.1,
        requestPostPaintCallback() {},
        maySuspendCommit: () => !1,
        preloadInstance: () => !0,
        suspendInstance() {},
        waitForCommitToBeReady: () => null,
        NotPendingTransition: null,
        HostTransitionContext: O.createContext(null),
        setCurrentUpdatePriority(e) {
          _n = e;
        },
        getCurrentUpdatePriority() {
          return _n;
        },
        resolveUpdatePriority() {
          if (_n !== cn) return _n;
          switch (typeof window < `u` && window.event?.type) {
            case `click`:
            case `contextmenu`:
            case `dblclick`:
            case `pointercancel`:
            case `pointerdown`:
            case `pointerup`:
              return en;
            case `pointermove`:
            case `pointerout`:
            case `pointerover`:
            case `pointerenter`:
            case `pointerleave`:
            case `wheel`:
              return Qt;
            default:
              return $t;
          }
        },
        resetFormInstance() {},
        rendererPackageName: `@react-three/fiber`,
        rendererVersion: tn.version,
        applyViewTransitionName(e, t, n) {},
        restoreViewTransitionName(e, t) {},
        cancelViewTransitionName(e, t, n) {},
        cancelRootViewTransitionName(e) {},
        restoreRootViewTransitionName(e) {},
        InstanceMeasurement: null,
        measureInstance: (e) => null,
        wasInstanceInViewport: (e) => !0,
        hasInstanceChanged: (e, t) => !1,
        hasInstanceAffectedParent: (e, t) => !1,
        suspendOnActiveViewTransition(e, t) {},
        startGestureTransition: () => null,
        startViewTransition: () => null,
        stopViewTransition(e) {},
        createViewTransitionInstance: (e) => null,
        getCurrentGestureOffset(e) {
          throw Error(
            `startGestureTransition is not yet supported in react-three-fiber.`,
          );
        },
        cloneMutableInstance(e, t) {
          return e;
        },
        cloneMutableTextInstance(e) {
          return e;
        },
        cloneRootViewTransitionContainer(e) {
          throw Error(`Not implemented.`);
        },
        removeRootViewTransitionClone(e, t) {
          throw Error(`Not implemented.`);
        },
        createFragmentInstance: (e) => null,
        updateFragmentInstanceFiber(e, t) {},
        commitNewChildToFragmentInstance(e, t) {},
        deleteChildFromFragmentInstance(e, t) {},
        measureClonedInstance: (e) => null,
        maySuspendCommitOnUpdate: (e, t, n) => !1,
        maySuspendCommitInSyncRender: (e, t) => !1,
        startSuspendingCommit: () => null,
        getSuspendedCommitReason: (e, t) => null,
      })),
      (xn = new Map()),
      (Sn = { objects: `shallow`, strict: !1 }),
      (Cn = new Set()),
      (wn = new Set()),
      (Tn = new Set()),
      (On = !1),
      (kn = !1),
      (Nn = {
        onClick: [`click`, !1],
        onContextMenu: [`contextmenu`, !1],
        onDoubleClick: [`dblclick`, !1],
        onWheel: [`wheel`, !0],
        onPointerDown: [`pointerdown`, !0],
        onPointerUp: [`pointerup`, !0],
        onPointerLeave: [`pointerleave`, !0],
        onPointerMove: [`pointermove`, !0],
        onPointerCancel: [`pointercancel`, !0],
        onLostPointerCapture: [`lostpointercapture`, !0],
      }));
  }))();
}
function Fn(e, t) {
  let n;
  return (...r) => {
    (window.clearTimeout(n), (n = window.setTimeout(() => e(...r), t)));
  };
}
function In(
  { debounce: e, scroll: t, polyfill: n, offsetSize: r } = {
    debounce: 0,
    scroll: !1,
    offsetSize: !1,
  },
) {
  let i = n || (typeof window > `u` ? class {} : window.ResizeObserver);
  if (!i)
    throw Error(
      `This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills`,
    );
  let [a, o] = (0, Bn.useState)({
      left: 0,
      top: 0,
      width: 0,
      height: 0,
      bottom: 0,
      right: 0,
      x: 0,
      y: 0,
    }),
    s = (0, Bn.useRef)({
      element: null,
      scrollContainers: null,
      resizeObserver: null,
      lastBounds: a,
      orientationHandler: null,
    }),
    c = e ? (typeof e == `number` ? e : e.scroll) : null,
    l = e ? (typeof e == `number` ? e : e.resize) : null,
    u = (0, Bn.useRef)(!1);
  (0, Bn.useEffect)(() => ((u.current = !0), () => void (u.current = !1)));
  let [d, f, p] = (0, Bn.useMemo)(() => {
    let e = () => {
      if (!s.current.element) return;
      let {
          left: e,
          top: t,
          width: n,
          height: i,
          bottom: a,
          right: c,
          x: l,
          y: d,
        } = s.current.element.getBoundingClientRect(),
        f = {
          left: e,
          top: t,
          width: n,
          height: i,
          bottom: a,
          right: c,
          x: l,
          y: d,
        };
      (s.current.element instanceof HTMLElement &&
        r &&
        ((f.height = s.current.element.offsetHeight),
        (f.width = s.current.element.offsetWidth)),
        Object.freeze(f),
        u.current &&
          !Hn(s.current.lastBounds, f) &&
          o((s.current.lastBounds = f)));
    };
    return [e, l ? Fn(e, l) : e, c ? Fn(e, c) : e];
  }, [o, r, c, l]);
  function m() {
    (s.current.scrollContainers &&
      (s.current.scrollContainers.forEach((e) =>
        e.removeEventListener(`scroll`, p, !0),
      ),
      (s.current.scrollContainers = null)),
      s.current.resizeObserver &&
        (s.current.resizeObserver.disconnect(),
        (s.current.resizeObserver = null)),
      s.current.orientationHandler &&
        (`orientation` in screen && `removeEventListener` in screen.orientation
          ? screen.orientation.removeEventListener(
              `change`,
              s.current.orientationHandler,
            )
          : `onorientationchange` in window &&
            window.removeEventListener(
              `orientationchange`,
              s.current.orientationHandler,
            )));
  }
  function h() {
    s.current.element &&
      ((s.current.resizeObserver = new i(p)),
      s.current.resizeObserver.observe(s.current.element),
      t &&
        s.current.scrollContainers &&
        s.current.scrollContainers.forEach((e) =>
          e.addEventListener(`scroll`, p, { capture: !0, passive: !0 }),
        ),
      (s.current.orientationHandler = () => {
        p();
      }),
      `orientation` in screen && `addEventListener` in screen.orientation
        ? screen.orientation.addEventListener(
            `change`,
            s.current.orientationHandler,
          )
        : `onorientationchange` in window &&
          window.addEventListener(
            `orientationchange`,
            s.current.orientationHandler,
          ));
  }
  return (
    Rn(p, !!t),
    Ln(f),
    (0, Bn.useEffect)(() => {
      (m(), h());
    }, [t, p, f]),
    (0, Bn.useEffect)(() => m, []),
    [
      (e) => {
        !e ||
          e === s.current.element ||
          (m(),
          (s.current.element = e),
          (s.current.scrollContainers = zn(e)),
          h());
      },
      a,
      d,
    ]
  );
}
function Ln(e) {
  (0, Bn.useEffect)(() => {
    let t = e;
    return (
      window.addEventListener(`resize`, t),
      () => void window.removeEventListener(`resize`, t)
    );
  }, [e]);
}
function Rn(e, t) {
  (0, Bn.useEffect)(() => {
    if (t) {
      let t = e;
      return (
        window.addEventListener(`scroll`, t, { capture: !0, passive: !0 }),
        () => void window.removeEventListener(`scroll`, t, !0)
      );
    }
  }, [e, t]);
}
function zn(e) {
  let t = [];
  if (!e || e === document.body) return t;
  let { overflow: n, overflowX: r, overflowY: i } = window.getComputedStyle(e);
  return (
    [n, r, i].some((e) => e === `auto` || e === `scroll`) && t.push(e),
    [...t, ...zn(e.parentElement)]
  );
}
var Bn, Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((Bn = r()),
      (Vn = [`x`, `y`, `top`, `bottom`, `left`, `right`, `width`, `height`]),
      (Hn = (e, t) => Vn.every((n) => e[n] === t[n])));
  }))();
}
function Wn({
  ref: e,
  children: t,
  fallback: n,
  resize: r,
  style: i,
  gl: a,
  events: o = jt,
  eventSource: s,
  eventPrefix: c,
  shadows: l,
  linear: u,
  flat: d,
  legacy: f,
  orthographic: p,
  frameloop: m,
  dpr: h,
  performance: g,
  raycaster: _,
  camera: v,
  scene: y,
  onPointerMissed: b,
  onCreated: ee,
  ...x
}) {
  Kn.useMemo(() => lt(re), []);
  let te = Ne(),
    [ne, ie] = In({ scroll: !0, debounce: { scroll: 50, resize: 0 }, ...r }),
    ae = Kn.useRef(null),
    S = Kn.useRef(null);
  Kn.useImperativeHandle(e, () => ae.current);
  let oe = Me(b),
    [C, se] = Kn.useState(!1),
    [w, T] = Kn.useState(!1);
  if (C) throw C;
  if (w) throw w;
  let E = Kn.useRef(null);
  return (
    Rt(() => {
      let e = ae.current;
      if (ie.width > 0 && ie.height > 0 && e) {
        E.current ||= St(e);
        async function n() {
          (await E.current.configure({
            gl: a,
            scene: y,
            events: o,
            shadows: l,
            linear: u,
            flat: d,
            legacy: f,
            orthographic: p,
            frameloop: m,
            dpr: h,
            performance: g,
            raycaster: _,
            camera: v,
            size: ie,
            onPointerMissed: (...e) =>
              oe.current == null ? void 0 : oe.current(...e),
            onCreated: (e) => {
              (e.events.connect == null ||
                e.events.connect(s ? (It(s) ? s.current : s) : S.current),
                c &&
                  e.setEvents({
                    compute: (e, t) => {
                      let n = e[c + `X`],
                        r = e[c + `Y`];
                      (t.pointer.set(
                        (n / t.size.width) * 2 - 1,
                        -(r / t.size.height) * 2 + 1,
                      ),
                        t.raycaster.setFromCamera(t.pointer, t.camera));
                    },
                  }),
                ee?.(e));
            },
          }),
            E.current.render(
              (0, qn.jsx)(te, {
                children: (0, qn.jsx)(zt, {
                  set: T,
                  children: (0, qn.jsx)(Kn.Suspense, {
                    fallback: (0, qn.jsx)(Pe, { set: se }),
                    children: t ?? null,
                  }),
                }),
              }),
            ));
        }
        n();
      }
    }),
    Kn.useEffect(() => {
      let e = ae.current;
      if (e) return () => wt(e);
    }, []),
    (0, qn.jsx)(`div`, {
      ref: S,
      style: {
        position: `relative`,
        width: `100%`,
        height: `100%`,
        overflow: `hidden`,
        pointerEvents: s ? `none` : `auto`,
        ...i,
      },
      ...x,
      children: (0, qn.jsx)(`div`, {
        ref: ne,
        style: { width: `100%`, height: `100%` },
        children: (0, qn.jsx)(`canvas`, {
          ref: ae,
          style: { display: `block` },
          children: n,
        }),
      }),
    })
  );
}
function Gn(e) {
  return (0, qn.jsx)(Oe, { children: (0, qn.jsx)(Wn, { ...e }) });
}
var Kn, qn;
function Jn() {
  return (Jn = e(() => {
    (Pn(), (Kn = t(r())), ae(), Un(), D(), (qn = i()), n());
  }))();
}
var Yn, Xn, Zn, Qn;
function $n() {
  return ($n = e(() => {
    ((Yn = Object.defineProperty),
      (Xn = (e, t, n) =>
        t in e
          ? Yn(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: n,
            })
          : (e[t] = n)),
      (Zn = (e, t, n) => (Xn(e, typeof t == `symbol` ? t : t + ``, n), n)),
      (Qn = class {
        constructor() {
          Zn(this, `_listeners`);
        }
        addEventListener(e, t) {
          this._listeners === void 0 && (this._listeners = {});
          let n = this._listeners;
          (n[e] === void 0 && (n[e] = []),
            n[e].indexOf(t) === -1 && n[e].push(t));
        }
        hasEventListener(e, t) {
          if (this._listeners === void 0) return !1;
          let n = this._listeners;
          return n[e] !== void 0 && n[e].indexOf(t) !== -1;
        }
        removeEventListener(e, t) {
          if (this._listeners === void 0) return;
          let n = this._listeners[e];
          if (n !== void 0) {
            let e = n.indexOf(t);
            e !== -1 && n.splice(e, 1);
          }
        }
        dispatchEvent(e) {
          if (this._listeners === void 0) return;
          let t = this._listeners[e.type];
          if (t !== void 0) {
            e.target = this;
            let n = t.slice(0);
            for (let t = 0, r = n.length; t < r; t++) n[t].call(this, e);
            e.target = null;
          }
        }
      }));
  }))();
}
var er, tr, j, M, nr, rr, ir, ar;
function or() {
  return (or = e(() => {
    (ae(),
      $n(),
      (er = Object.defineProperty),
      (tr = (e, t, n) =>
        t in e
          ? er(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: n,
            })
          : (e[t] = n)),
      (j = (e, t, n) => (tr(e, typeof t == `symbol` ? t : t + ``, n), n)),
      (M = new s()),
      (nr = new o()),
      (rr = Math.cos((Math.PI / 180) * 70)),
      (ir = (e, t) => ((e % t) + t) % t),
      (ar = class extends Qn {
        constructor(e, t) {
          (super(),
            j(this, `object`),
            j(this, `domElement`),
            j(this, `enabled`, !0),
            j(this, `target`, new u()),
            j(this, `minDistance`, 0),
            j(this, `maxDistance`, 1 / 0),
            j(this, `minZoom`, 0),
            j(this, `maxZoom`, 1 / 0),
            j(this, `minPolarAngle`, 0),
            j(this, `maxPolarAngle`, Math.PI),
            j(this, `minAzimuthAngle`, -1 / 0),
            j(this, `maxAzimuthAngle`, 1 / 0),
            j(this, `enableDamping`, !1),
            j(this, `dampingFactor`, 0.05),
            j(this, `enableZoom`, !0),
            j(this, `zoomSpeed`, 1),
            j(this, `enableRotate`, !0),
            j(this, `rotateSpeed`, 1),
            j(this, `enablePan`, !0),
            j(this, `panSpeed`, 1),
            j(this, `screenSpacePanning`, !0),
            j(this, `keyPanSpeed`, 7),
            j(this, `zoomToCursor`, !1),
            j(this, `autoRotate`, !1),
            j(this, `autoRotateSpeed`, 2),
            j(this, `reverseOrbit`, !1),
            j(this, `reverseHorizontalOrbit`, !1),
            j(this, `reverseVerticalOrbit`, !1),
            j(this, `keys`, {
              LEFT: `ArrowLeft`,
              UP: `ArrowUp`,
              RIGHT: `ArrowRight`,
              BOTTOM: `ArrowDown`,
            }),
            j(this, `mouseButtons`, {
              LEFT: c.ROTATE,
              MIDDLE: c.DOLLY,
              RIGHT: c.PAN,
            }),
            j(this, `touches`, { ONE: x.ROTATE, TWO: x.DOLLY_PAN }),
            j(this, `target0`),
            j(this, `position0`),
            j(this, `zoom0`),
            j(this, `_domElementKeyEvents`, null),
            j(this, `getPolarAngle`),
            j(this, `getAzimuthalAngle`),
            j(this, `setPolarAngle`),
            j(this, `setAzimuthalAngle`),
            j(this, `getDistance`),
            j(this, `getZoomScale`),
            j(this, `listenToKeyEvents`),
            j(this, `stopListenToKeyEvents`),
            j(this, `saveState`),
            j(this, `reset`),
            j(this, `update`),
            j(this, `connect`),
            j(this, `dispose`),
            j(this, `dollyIn`),
            j(this, `dollyOut`),
            j(this, `getScale`),
            j(this, `setScale`),
            (this.object = e),
            (this.domElement = t),
            (this.target0 = this.target.clone()),
            (this.position0 = this.object.position.clone()),
            (this.zoom0 = this.object.zoom),
            (this.getPolarAngle = () => d.phi),
            (this.getAzimuthalAngle = () => d.theta),
            (this.setPolarAngle = (e) => {
              let t = ir(e, 2 * Math.PI),
                r = d.phi;
              (r < 0 && (r += 2 * Math.PI), t < 0 && (t += 2 * Math.PI));
              let i = Math.abs(t - r);
              (2 * Math.PI - i < i &&
                (t < r ? (t += 2 * Math.PI) : (r += 2 * Math.PI)),
                (f.phi = t - r),
                n.update());
            }),
            (this.setAzimuthalAngle = (e) => {
              let t = ir(e, 2 * Math.PI),
                r = d.theta;
              (r < 0 && (r += 2 * Math.PI), t < 0 && (t += 2 * Math.PI));
              let i = Math.abs(t - r);
              (2 * Math.PI - i < i &&
                (t < r ? (t += 2 * Math.PI) : (r += 2 * Math.PI)),
                (f.theta = t - r),
                n.update());
            }),
            (this.getDistance = () => n.object.position.distanceTo(n.target)),
            (this.listenToKeyEvents = (e) => {
              (e.addEventListener(`keydown`, Ue),
                (this._domElementKeyEvents = e));
            }),
            (this.stopListenToKeyEvents = () => {
              (this._domElementKeyEvents.removeEventListener(`keydown`, Ue),
                (this._domElementKeyEvents = null));
            }),
            (this.saveState = () => {
              (n.target0.copy(n.target),
                n.position0.copy(n.object.position),
                (n.zoom0 = n.object.zoom));
            }),
            (this.reset = () => {
              (n.target.copy(n.target0),
                n.object.position.copy(n.position0),
                (n.object.zoom = n.zoom0),
                n.object.updateProjectionMatrix(),
                n.dispatchEvent(r),
                n.update(),
                (s = o.NONE));
            }),
            (this.update = (() => {
              let t = new u(),
                i = new u(0, 1, 0),
                a = new p().setFromUnitVectors(e.up, i),
                c = a.clone().invert(),
                _ = new u(),
                v = new p(),
                y = 2 * Math.PI;
              return function () {
                let p = n.object.position;
                (a.setFromUnitVectors(e.up, i),
                  c.copy(a).invert(),
                  t.copy(p).sub(n.target),
                  t.applyQuaternion(a),
                  d.setFromVector3(t),
                  n.autoRotate && s === o.NONE && ue(ce()),
                  n.enableDamping
                    ? ((d.theta += f.theta * n.dampingFactor),
                      (d.phi += f.phi * n.dampingFactor))
                    : ((d.theta += f.theta), (d.phi += f.phi)));
                let b = n.minAzimuthAngle,
                  x = n.maxAzimuthAngle;
                (isFinite(b) &&
                  isFinite(x) &&
                  (b < -Math.PI ? (b += y) : b > Math.PI && (b -= y),
                  x < -Math.PI ? (x += y) : x > Math.PI && (x -= y),
                  b <= x
                    ? (d.theta = Math.max(b, Math.min(x, d.theta)))
                    : (d.theta =
                        d.theta > (b + x) / 2
                          ? Math.max(b, d.theta)
                          : Math.min(x, d.theta))),
                  (d.phi = Math.max(
                    n.minPolarAngle,
                    Math.min(n.maxPolarAngle, d.phi),
                  )),
                  d.makeSafe(),
                  n.enableDamping === !0
                    ? n.target.addScaledVector(g, n.dampingFactor)
                    : n.target.add(g),
                  (n.zoomToCursor && w) || n.object.isOrthographicCamera
                    ? (d.radius = ye(d.radius))
                    : (d.radius = ye(d.radius * m)),
                  t.setFromSpherical(d),
                  t.applyQuaternion(c),
                  p.copy(n.target).add(t),
                  n.object.matrixAutoUpdate || n.object.updateMatrix(),
                  n.object.lookAt(n.target),
                  n.enableDamping === !0
                    ? ((f.theta *= 1 - n.dampingFactor),
                      (f.phi *= 1 - n.dampingFactor),
                      g.multiplyScalar(1 - n.dampingFactor))
                    : (f.set(0, 0, 0), g.set(0, 0, 0)));
                let te = !1;
                if (n.zoomToCursor && w) {
                  let r = null;
                  if (n.object instanceof h && n.object.isPerspectiveCamera) {
                    let e = t.length();
                    r = ye(e * m);
                    let i = e - r;
                    (n.object.position.addScaledVector(C, i),
                      n.object.updateMatrixWorld());
                  } else if (n.object.isOrthographicCamera) {
                    let e = new u(se.x, se.y, 0);
                    (e.unproject(n.object),
                      (n.object.zoom = Math.max(
                        n.minZoom,
                        Math.min(n.maxZoom, n.object.zoom / m),
                      )),
                      n.object.updateProjectionMatrix(),
                      (te = !0));
                    let i = new u(se.x, se.y, 0);
                    (i.unproject(n.object),
                      n.object.position.sub(i).add(e),
                      n.object.updateMatrixWorld(),
                      (r = t.length()));
                  } else
                    (console.warn(
                      `WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`,
                    ),
                      (n.zoomToCursor = !1));
                  r !== null &&
                    (n.screenSpacePanning
                      ? n.target
                          .set(0, 0, -1)
                          .transformDirection(n.object.matrix)
                          .multiplyScalar(r)
                          .add(n.object.position)
                      : (M.origin.copy(n.object.position),
                        M.direction
                          .set(0, 0, -1)
                          .transformDirection(n.object.matrix),
                        Math.abs(n.object.up.dot(M.direction)) < rr
                          ? e.lookAt(n.target)
                          : (nr.setFromNormalAndCoplanarPoint(
                              n.object.up,
                              n.target,
                            ),
                            M.intersectPlane(nr, n.target))));
                } else
                  n.object instanceof ee &&
                    n.object.isOrthographicCamera &&
                    ((te = m !== 1),
                    te &&
                      ((n.object.zoom = Math.max(
                        n.minZoom,
                        Math.min(n.maxZoom, n.object.zoom / m),
                      )),
                      n.object.updateProjectionMatrix()));
                return (
                  (m = 1),
                  (w = !1),
                  te ||
                  _.distanceToSquared(n.object.position) > l ||
                  8 * (1 - v.dot(n.object.quaternion)) > l
                    ? (n.dispatchEvent(r),
                      _.copy(n.object.position),
                      v.copy(n.object.quaternion),
                      (te = !1),
                      !0)
                    : !1
                );
              };
            })()),
            (this.connect = (e) => {
              ((n.domElement = e),
                (n.domElement.style.touchAction = `none`),
                n.domElement.addEventListener(`contextmenu`, Ke),
                n.domElement.addEventListener(`pointerdown`, Le),
                n.domElement.addEventListener(`pointercancel`, ze),
                n.domElement.addEventListener(`wheel`, He));
            }),
            (this.dispose = () => {
              var e, t, r, i, a, o;
              (n.domElement && (n.domElement.style.touchAction = `auto`),
                (e = n.domElement) == null ||
                  e.removeEventListener(`contextmenu`, Ke),
                (t = n.domElement) == null ||
                  t.removeEventListener(`pointerdown`, Le),
                (r = n.domElement) == null ||
                  r.removeEventListener(`pointercancel`, ze),
                (i = n.domElement) == null ||
                  i.removeEventListener(`wheel`, He),
                (a = n.domElement) == null ||
                  a.ownerDocument.removeEventListener(`pointermove`, Re),
                (o = n.domElement) == null ||
                  o.ownerDocument.removeEventListener(`pointerup`, ze),
                n._domElementKeyEvents !== null &&
                  n._domElementKeyEvents.removeEventListener(`keydown`, Ue));
            }));
          let n = this,
            r = { type: `change` },
            i = { type: `start` },
            a = { type: `end` },
            o = {
              NONE: -1,
              ROTATE: 0,
              DOLLY: 1,
              PAN: 2,
              TOUCH_ROTATE: 3,
              TOUCH_PAN: 4,
              TOUCH_DOLLY_PAN: 5,
              TOUCH_DOLLY_ROTATE: 6,
            },
            s = o.NONE,
            l = 1e-6,
            d = new te(),
            f = new te(),
            m = 1,
            g = new u(),
            v = new _(),
            y = new _(),
            b = new _(),
            ne = new _(),
            re = new _(),
            ie = new _(),
            ae = new _(),
            S = new _(),
            oe = new _(),
            C = new u(),
            se = new _(),
            w = !1,
            T = [],
            E = {};
          function ce() {
            return ((2 * Math.PI) / 60 / 60) * n.autoRotateSpeed;
          }
          function le() {
            return 0.95 ** n.zoomSpeed;
          }
          function ue(e) {
            n.reverseOrbit || n.reverseHorizontalOrbit
              ? (f.theta += e)
              : (f.theta -= e);
          }
          function de(e) {
            n.reverseOrbit || n.reverseVerticalOrbit
              ? (f.phi += e)
              : (f.phi -= e);
          }
          let fe = (() => {
              let e = new u();
              return function (t, n) {
                (e.setFromMatrixColumn(n, 0), e.multiplyScalar(-t), g.add(e));
              };
            })(),
            pe = (() => {
              let e = new u();
              return function (t, r) {
                (n.screenSpacePanning === !0
                  ? e.setFromMatrixColumn(r, 1)
                  : (e.setFromMatrixColumn(r, 0),
                    e.crossVectors(n.object.up, e)),
                  e.multiplyScalar(t),
                  g.add(e));
              };
            })(),
            me = (() => {
              let e = new u();
              return function (t, r) {
                let i = n.domElement;
                if (
                  i &&
                  n.object instanceof h &&
                  n.object.isPerspectiveCamera
                ) {
                  let a = n.object.position;
                  e.copy(a).sub(n.target);
                  let o = e.length();
                  ((o *= Math.tan(((n.object.fov / 2) * Math.PI) / 180)),
                    fe((2 * t * o) / i.clientHeight, n.object.matrix),
                    pe((2 * r * o) / i.clientHeight, n.object.matrix));
                } else
                  i && n.object instanceof ee && n.object.isOrthographicCamera
                    ? (fe(
                        (t * (n.object.right - n.object.left)) /
                          n.object.zoom /
                          i.clientWidth,
                        n.object.matrix,
                      ),
                      pe(
                        (r * (n.object.top - n.object.bottom)) /
                          n.object.zoom /
                          i.clientHeight,
                        n.object.matrix,
                      ))
                    : (console.warn(
                        `WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`,
                      ),
                      (n.enablePan = !1));
              };
            })();
          function he(e) {
            (n.object instanceof h && n.object.isPerspectiveCamera) ||
            (n.object instanceof ee && n.object.isOrthographicCamera)
              ? (m = e)
              : (console.warn(
                  `WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`,
                ),
                (n.enableZoom = !1));
          }
          function ge(e) {
            he(m / e);
          }
          function _e(e) {
            he(m * e);
          }
          function ve(e) {
            if (!n.zoomToCursor || !n.domElement) return;
            w = !0;
            let t = n.domElement.getBoundingClientRect(),
              r = e.clientX - t.left,
              i = e.clientY - t.top,
              a = t.width,
              o = t.height;
            ((se.x = (r / a) * 2 - 1),
              (se.y = -(i / o) * 2 + 1),
              C.set(se.x, se.y, 1)
                .unproject(n.object)
                .sub(n.object.position)
                .normalize());
          }
          function ye(e) {
            return Math.max(n.minDistance, Math.min(n.maxDistance, e));
          }
          function be(e) {
            v.set(e.clientX, e.clientY);
          }
          function xe(e) {
            (ve(e), ae.set(e.clientX, e.clientY));
          }
          function Se(e) {
            ne.set(e.clientX, e.clientY);
          }
          function Ce(e) {
            (y.set(e.clientX, e.clientY),
              b.subVectors(y, v).multiplyScalar(n.rotateSpeed));
            let t = n.domElement;
            (t &&
              (ue((2 * Math.PI * b.x) / t.clientHeight),
              de((2 * Math.PI * b.y) / t.clientHeight)),
              v.copy(y),
              n.update());
          }
          function we(e) {
            (S.set(e.clientX, e.clientY),
              oe.subVectors(S, ae),
              oe.y > 0 ? ge(le()) : oe.y < 0 && _e(le()),
              ae.copy(S),
              n.update());
          }
          function Te(e) {
            (re.set(e.clientX, e.clientY),
              ie.subVectors(re, ne).multiplyScalar(n.panSpeed),
              me(ie.x, ie.y),
              ne.copy(re),
              n.update());
          }
          function Ee(e) {
            (ve(e),
              e.deltaY < 0 ? _e(le()) : e.deltaY > 0 && ge(le()),
              n.update());
          }
          function De(e) {
            let t = !1;
            switch (e.code) {
              case n.keys.UP:
                (me(0, n.keyPanSpeed), (t = !0));
                break;
              case n.keys.BOTTOM:
                (me(0, -n.keyPanSpeed), (t = !0));
                break;
              case n.keys.LEFT:
                (me(n.keyPanSpeed, 0), (t = !0));
                break;
              case n.keys.RIGHT:
                (me(-n.keyPanSpeed, 0), (t = !0));
            }
            t && (e.preventDefault(), n.update());
          }
          function Oe() {
            if (T.length == 1) v.set(T[0].pageX, T[0].pageY);
            else {
              let e = 0.5 * (T[0].pageX + T[1].pageX),
                t = 0.5 * (T[0].pageY + T[1].pageY);
              v.set(e, t);
            }
          }
          function ke() {
            if (T.length == 1) ne.set(T[0].pageX, T[0].pageY);
            else {
              let e = 0.5 * (T[0].pageX + T[1].pageX),
                t = 0.5 * (T[0].pageY + T[1].pageY);
              ne.set(e, t);
            }
          }
          function Ae() {
            let e = T[0].pageX - T[1].pageX,
              t = T[0].pageY - T[1].pageY,
              n = Math.sqrt(e * e + t * t);
            ae.set(0, n);
          }
          function D() {
            (n.enableZoom && Ae(), n.enablePan && ke());
          }
          function je() {
            (n.enableZoom && Ae(), n.enableRotate && Oe());
          }
          function Me(e) {
            if (T.length == 1) y.set(e.pageX, e.pageY);
            else {
              let t = Xe(e),
                n = 0.5 * (e.pageX + t.x),
                r = 0.5 * (e.pageY + t.y);
              y.set(n, r);
            }
            b.subVectors(y, v).multiplyScalar(n.rotateSpeed);
            let t = n.domElement;
            (t &&
              (ue((2 * Math.PI * b.x) / t.clientHeight),
              de((2 * Math.PI * b.y) / t.clientHeight)),
              v.copy(y));
          }
          function Ne(e) {
            if (T.length == 1) re.set(e.pageX, e.pageY);
            else {
              let t = Xe(e),
                n = 0.5 * (e.pageX + t.x),
                r = 0.5 * (e.pageY + t.y);
              re.set(n, r);
            }
            (ie.subVectors(re, ne).multiplyScalar(n.panSpeed),
              me(ie.x, ie.y),
              ne.copy(re));
          }
          function Pe(e) {
            let t = Xe(e),
              r = e.pageX - t.x,
              i = e.pageY - t.y,
              a = Math.sqrt(r * r + i * i);
            (S.set(0, a),
              oe.set(0, (S.y / ae.y) ** +n.zoomSpeed),
              ge(oe.y),
              ae.copy(S));
          }
          function Fe(e) {
            (n.enableZoom && Pe(e), n.enablePan && Ne(e));
          }
          function Ie(e) {
            (n.enableZoom && Pe(e), n.enableRotate && Me(e));
          }
          function Le(e) {
            var t, r;
            n.enabled !== !1 &&
              (T.length === 0 &&
                ((t = n.domElement) == null ||
                  t.ownerDocument.addEventListener(`pointermove`, Re),
                (r = n.domElement) == null ||
                  r.ownerDocument.addEventListener(`pointerup`, ze)),
              qe(e),
              e.pointerType === `touch` ? We(e) : Be(e));
          }
          function Re(e) {
            n.enabled !== !1 && (e.pointerType === `touch` ? Ge(e) : Ve(e));
          }
          function ze(e) {
            var t, r, i;
            (Je(e),
              T.length === 0 &&
                ((t = n.domElement) == null ||
                  t.releasePointerCapture(e.pointerId),
                (r = n.domElement) == null ||
                  r.ownerDocument.removeEventListener(`pointermove`, Re),
                (i = n.domElement) == null ||
                  i.ownerDocument.removeEventListener(`pointerup`, ze)),
              n.dispatchEvent(a),
              (s = o.NONE));
          }
          function Be(e) {
            let t;
            switch (e.button) {
              case 0:
                t = n.mouseButtons.LEFT;
                break;
              case 1:
                t = n.mouseButtons.MIDDLE;
                break;
              case 2:
                t = n.mouseButtons.RIGHT;
                break;
              default:
                t = -1;
            }
            switch (t) {
              case c.DOLLY:
                if (n.enableZoom === !1) return;
                (xe(e), (s = o.DOLLY));
                break;
              case c.ROTATE:
                if (e.ctrlKey || e.metaKey || e.shiftKey) {
                  if (n.enablePan === !1) return;
                  (Se(e), (s = o.PAN));
                } else {
                  if (n.enableRotate === !1) return;
                  (be(e), (s = o.ROTATE));
                }
                break;
              case c.PAN:
                if (e.ctrlKey || e.metaKey || e.shiftKey) {
                  if (n.enableRotate === !1) return;
                  (be(e), (s = o.ROTATE));
                } else {
                  if (n.enablePan === !1) return;
                  (Se(e), (s = o.PAN));
                }
                break;
              default:
                s = o.NONE;
            }
            s !== o.NONE && n.dispatchEvent(i);
          }
          function Ve(e) {
            if (n.enabled !== !1)
              switch (s) {
                case o.ROTATE:
                  if (n.enableRotate === !1) return;
                  Ce(e);
                  break;
                case o.DOLLY:
                  if (n.enableZoom === !1) return;
                  we(e);
                  break;
                case o.PAN:
                  if (n.enablePan === !1) return;
                  Te(e);
              }
          }
          function He(e) {
            n.enabled === !1 ||
              n.enableZoom === !1 ||
              (s !== o.NONE && s !== o.ROTATE) ||
              (e.preventDefault(),
              n.dispatchEvent(i),
              Ee(e),
              n.dispatchEvent(a));
          }
          function Ue(e) {
            n.enabled !== !1 && n.enablePan !== !1 && De(e);
          }
          function We(e) {
            switch ((Ye(e), T.length)) {
              case 1:
                switch (n.touches.ONE) {
                  case x.ROTATE:
                    if (n.enableRotate === !1) return;
                    (Oe(), (s = o.TOUCH_ROTATE));
                    break;
                  case x.PAN:
                    if (n.enablePan === !1) return;
                    (ke(), (s = o.TOUCH_PAN));
                    break;
                  default:
                    s = o.NONE;
                }
                break;
              case 2:
                switch (n.touches.TWO) {
                  case x.DOLLY_PAN:
                    if (n.enableZoom === !1 && n.enablePan === !1) return;
                    (D(), (s = o.TOUCH_DOLLY_PAN));
                    break;
                  case x.DOLLY_ROTATE:
                    if (n.enableZoom === !1 && n.enableRotate === !1) return;
                    (je(), (s = o.TOUCH_DOLLY_ROTATE));
                    break;
                  default:
                    s = o.NONE;
                }
                break;
              default:
                s = o.NONE;
            }
            s !== o.NONE && n.dispatchEvent(i);
          }
          function Ge(e) {
            switch ((Ye(e), s)) {
              case o.TOUCH_ROTATE:
                if (n.enableRotate === !1) return;
                (Me(e), n.update());
                break;
              case o.TOUCH_PAN:
                if (n.enablePan === !1) return;
                (Ne(e), n.update());
                break;
              case o.TOUCH_DOLLY_PAN:
                if (n.enableZoom === !1 && n.enablePan === !1) return;
                (Fe(e), n.update());
                break;
              case o.TOUCH_DOLLY_ROTATE:
                if (n.enableZoom === !1 && n.enableRotate === !1) return;
                (Ie(e), n.update());
                break;
              default:
                s = o.NONE;
            }
          }
          function Ke(e) {
            n.enabled !== !1 && e.preventDefault();
          }
          function qe(e) {
            T.push(e);
          }
          function Je(e) {
            delete E[e.pointerId];
            for (let t = 0; t < T.length; t++)
              if (T[t].pointerId == e.pointerId) {
                T.splice(t, 1);
                return;
              }
          }
          function Ye(e) {
            let t = E[e.pointerId];
            (t === void 0 && ((t = new _()), (E[e.pointerId] = t)),
              t.set(e.pageX, e.pageY));
          }
          function Xe(e) {
            let t = e.pointerId === T[0].pointerId ? T[1] : T[0];
            return E[t.pointerId];
          }
          ((this.dollyIn = (e = le()) => {
            (_e(e), n.update());
          }),
            (this.dollyOut = (e = le()) => {
              (ge(e), n.update());
            }),
            (this.getScale = () => m),
            (this.setScale = (e) => {
              (he(e), n.update());
            }),
            (this.getZoomScale = () => le()),
            t !== void 0 && this.connect(t),
            this.update());
        }
      }));
  }))();
}
var sr, cr;
function lr() {
  return (lr = e(() => {
    (Jn(),
      (sr = t(r())),
      or(),
      (cr = sr.forwardRef(
        (
          {
            makeDefault: e,
            camera: t,
            regress: n,
            domElement: r,
            enableDamping: i = !0,
            keyEvents: o = !1,
            onChange: s,
            onStart: c,
            onEnd: l,
            ...u
          },
          d,
        ) => {
          let f = tt((e) => e.invalidate),
            p = tt((e) => e.camera),
            m = tt((e) => e.gl),
            h = tt((e) => e.events),
            g = tt((e) => e.setEvents),
            _ = tt((e) => e.set),
            v = tt((e) => e.get),
            y = tt((e) => e.performance),
            b = t || p,
            ee = r || h.connected || m.domElement,
            x = sr.useMemo(() => new ar(b), [b]);
          return (
            nt(() => {
              x.enabled && x.update();
            }, -1),
            sr.useEffect(
              () => (
                o && x.connect(o === !0 ? ee : o),
                x.connect(ee),
                () => void x.dispose()
              ),
              [o, ee, n, x, f],
            ),
            sr.useEffect(() => {
              let e = (e) => {
                  (f(), n && y.regress(), s && s(e));
                },
                t = (e) => {
                  c && c(e);
                },
                r = (e) => {
                  l && l(e);
                };
              return (
                x.addEventListener(`change`, e),
                x.addEventListener(`start`, t),
                x.addEventListener(`end`, r),
                () => {
                  (x.removeEventListener(`start`, t),
                    x.removeEventListener(`end`, r),
                    x.removeEventListener(`change`, e));
                }
              );
            }, [s, c, l, x, f, g]),
            sr.useEffect(() => {
              if (e) {
                let e = v().controls;
                return (_({ controls: x }), () => _({ controls: e }));
              }
            }, [e, x]),
            sr.createElement(
              `primitive`,
              a({ ref: d, object: x, enableDamping: i }, u),
            )
          );
        },
      )));
  }))();
}
export {
  Ke as a,
  nt as c,
  Jn as i,
  it as l,
  lr as n,
  lt as o,
  Gn as r,
  Pn as s,
  cr as t,
  tt as u,
};
//# sourceMappingURL=OrbitControls-164a04c813c2.js.map
