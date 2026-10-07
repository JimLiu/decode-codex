const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./register-fZftuDnC-5a0ae762af93.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./register-fZftuDnC-972173a2025e.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Qcn as n,
  Qun as r,
  cfn as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s() {
  let e = h(() => ({ widgets: new Map() }));
  return {
    store: e,
    renderHostWidget: (t) => (0, u.jsx)(c, { store: e, widget: t }),
  };
}
function c(e) {
  let t = (0, d.c)(16),
    { store: n, widget: r } = e,
    i = (0, f.useId)(),
    a = (0, f.useRef)(null),
    [o, s] = (0, f.useState)(null),
    [c, l] = (0, f.useState)(null),
    m,
    h;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = () => {
        let e = a.current.getRootNode();
        s(e.host);
      }),
      (h = []),
      (t[0] = m),
      (t[1] = h))
    : ((m = t[0]), (h = t[1])),
    (0, f.useLayoutEffect)(m, h));
  let g, _;
  (t[2] !== c || t[3] !== i || t[4] !== n || t[5] !== r
    ? ((g = () => {
        if (c)
          return (
            n.setState((e) => {
              let { widgets: t } = e;
              return {
                widgets: new Map(t).set(i, { widget: r, container: c }),
              };
            }),
            () => {
              n.setState((e) => {
                let { widgets: t } = e,
                  n = new Map(t);
                return (n.delete(i), { widgets: n });
              });
            }
          );
      }),
      (_ = [c, i, n, r]),
      (t[2] = c),
      (t[3] = i),
      (t[4] = n),
      (t[5] = r),
      (t[6] = g),
      (t[7] = _))
    : ((g = t[6]), (_ = t[7])),
    (0, f.useLayoutEffect)(g, _));
  let v;
  t[8] === i
    ? (v = t[9])
    : ((v = (0, u.jsx)(`slot`, { ref: a, name: i })), (t[8] = i), (t[9] = v));
  let y;
  t[10] !== o || t[11] !== i
    ? ((y =
        o &&
        (0, p.createPortal)(
          (0, u.jsx)(`div`, {
            slot: i,
            ref: l,
            style: { display: `contents` },
          }),
          o,
        )),
      (t[10] = o),
      (t[11] = i),
      (t[12] = y))
    : (y = t[12]);
  let b;
  return (
    t[13] !== v || t[14] !== y
      ? ((b = (0, u.jsxs)(u.Fragment, { children: [v, y] })),
        (t[13] = v),
        (t[14] = y),
        (t[15] = b))
      : (b = t[15]),
    b
  );
}
function l(e) {
  let t = (0, d.c)(37),
    {
      widget: n,
      initialState: r,
      supportedClientActions: i,
      theme: a,
      dir: o,
      mapboxAccessToken: c,
      streaming: l,
      createSpeechSynthesizer: m,
      className: h,
      customCss: g,
      onAction: v,
      onError: y,
      onLoad: b,
      onStateMutation: x,
      onInteraction: S,
      onSoftFailure: C,
      onInitialRenderCommit: w,
      errorMode: T,
      renderHostWidget: E,
    } = e,
    D = (0, f.useRef)(null),
    [O] = (0, f.useState)(s),
    { widgets: k } = (0, f.useSyncExternalStore)(
      O.store.subscribe,
      O.store.getState,
      O.store.getInitialState,
    ),
    A = E ? O.renderHostWidget : void 0,
    j,
    M;
  (t[0] === b
    ? ((j = t[1]), (M = t[2]))
    : ((j = () => {
        if (!D.current) return;
        let e = new AbortController();
        return (
          D.current.addEventListener(
            `dil.load`,
            (e) => {
              let { detail: t } = e;
              b?.(
                t.imperativeApi,
                (e) => D.current?.getRenderedNode(e) ?? null,
              );
            },
            { signal: e.signal },
          ),
          () => {
            e.abort();
          }
        );
      }),
      (M = [b]),
      (t[0] = b),
      (t[1] = j),
      (t[2] = M)),
    (0, f.useEffect)(j, M));
  let N, P;
  (t[3] === v
    ? ((N = t[4]), (P = t[5]))
    : ((N = () => {
        if (!D.current || !v) return;
        let e = new AbortController();
        return (
          D.current.addEventListener(
            `dil.action`,
            (e) => {
              let { detail: t } = e,
                { action: n, handler: r, resolve: i, reject: a } = t;
              v(n, r).then(i, a);
            },
            { signal: e.signal },
          ),
          () => {
            e.abort();
          }
        );
      }),
      (P = [v]),
      (t[3] = v),
      (t[4] = N),
      (t[5] = P)),
    (0, f.useEffect)(N, P));
  let F, I;
  (t[6] === y
    ? ((F = t[7]), (I = t[8]))
    : ((F = () => {
        if (!D.current || !y) return;
        let e = new AbortController();
        return (
          D.current.addEventListener(
            `dil.error`,
            (e) => {
              let { error: t } = e;
              y(t);
            },
            { signal: e.signal },
          ),
          () => {
            e.abort();
          }
        );
      }),
      (I = [y]),
      (t[6] = y),
      (t[7] = F),
      (t[8] = I)),
    (0, f.useEffect)(F, I));
  let L, R;
  (t[9] !== m ||
  t[10] !== g ||
  t[11] !== o ||
  t[12] !== T ||
  t[13] !== A ||
  t[14] !== r ||
  t[15] !== c ||
  t[16] !== y ||
  t[17] !== w ||
  t[18] !== S ||
  t[19] !== C ||
  t[20] !== x ||
  t[21] !== l ||
  t[22] !== i ||
  t[23] !== a ||
  t[24] !== n
    ? ((L = () => {
        if (!D.current) return;
        let e = D.current,
          t = !0;
        return (
          _()
            .then(() => {
              t &&
                D.current === e &&
                e.setState({
                  widget: n,
                  initialState: r,
                  supportedClientActions: i,
                  onStateMutation: x,
                  onInteraction: S,
                  onSoftFailure: C,
                  onInitialRenderCommit: w,
                  errorMode: T,
                  theme: a,
                  streaming: l,
                  createSpeechSynthesizer: m,
                  mapboxAccessToken: c,
                  dir: o,
                  customCss: g,
                  renderHostWidget: A,
                });
            })
            .catch((e) => {
              t && y?.(e);
            }),
          () => {
            t = !1;
          }
        );
      }),
      (R = [n, r, i, a, l, m, c, o, g, A, y, x, S, C, w, T]),
      (t[9] = m),
      (t[10] = g),
      (t[11] = o),
      (t[12] = T),
      (t[13] = A),
      (t[14] = r),
      (t[15] = c),
      (t[16] = y),
      (t[17] = w),
      (t[18] = S),
      (t[19] = C),
      (t[20] = x),
      (t[21] = l),
      (t[22] = i),
      (t[23] = a),
      (t[24] = n),
      (t[25] = L),
      (t[26] = R))
    : ((L = t[25]), (R = t[26])),
    (0, f.useEffect)(L, R));
  let z;
  t[27] === h
    ? (z = t[28])
    : ((z = (0, u.jsx)(`dil-renderer`, { ref: D, className: h })),
      (t[27] = h),
      (t[28] = z));
  let B;
  if (t[29] !== k || t[30] !== E) {
    let e;
    (t[32] === E
      ? (e = t[33])
      : ((e = (e) => {
          let [t, n] = e,
            { widget: r, container: i } = n;
          return (0, p.createPortal)(E?.(r), i, t);
        }),
        (t[32] = E),
        (t[33] = e)),
      (B = Array.from(k, e)),
      (t[29] = k),
      (t[30] = E),
      (t[31] = B));
  } else B = t[31];
  let V;
  return (
    t[34] !== B || t[35] !== z
      ? ((V = (0, u.jsxs)(u.Fragment, { children: [z, B] })),
        (t[34] = B),
        (t[35] = z),
        (t[36] = V))
      : (V = t[36]),
    V
  );
}
var u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((u = a()),
      (d = o()),
      (f = i()),
      (p = n()),
      t(),
      (m = (e) => {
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
      (h = (e) => (e ? m(e) : m)),
      (g = null),
      (_ = () => (
        (g ??= r(
          () => import(`./register-fZftuDnC-5a0ae762af93.js`).then((e) => e.r),
          __vite__mapDeps([0, 1, 2, 3, 4]),
          import.meta.url,
        )
          .then((e) => {
            e.registerTag();
          })
          .catch((e) => {
            throw ((g = null), e);
          })),
        g
      )));
  }))();
}
export { h as n, l as r, v as t };
//# sourceMappingURL=index-DLeZi4d7-813a79aef71a.js.map
