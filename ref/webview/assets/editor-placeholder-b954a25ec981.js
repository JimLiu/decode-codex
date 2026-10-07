import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  D7 as n,
  FE as r,
  GJt as i,
  HMt as a,
  Hcn as o,
  IE as s,
  KJt as c,
  LE as l,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  RE as m,
  Rin as h,
  Ucn as g,
  WMt as _,
  cfn as v,
  dYt as y,
  dg as b,
  eln as x,
  f7t as S,
  fg as C,
  lg as w,
  m7t as T,
  sfn as E,
  uYt as D,
  ug as O,
  vtt as k,
  y7t as A,
  zT as j,
} from "./app-shared-122c56612a72.js";
import {
  $4 as M,
  A4 as N,
  F4 as P,
  H4 as F,
  J4 as I,
  Jf as ee,
  Q4 as L,
  R4 as R,
  V4 as z,
  Yf as B,
  a4 as te,
  e3 as V,
  eJt as H,
  k4 as U,
  o4 as W,
  q4 as G,
  r3 as K,
  tJt as q,
} from "./app-initial-69cd8dbddec5.js";
import { n as J, t as ne } from "./appearance-picker-button-47dcb5f57f2c.js";
import { r as re, t as ie } from "./chooser-state-8d3432e18f7e.js";
import { n as ae, t as oe } from "./use-avatar-options-9bafc55f700c.js";
function se(e) {
  let t = (0, ce.c)(16),
    { controls: n, title: i, preview: a, footer: s, loadingLabel: c } = e,
    l;
  t[0] === n
    ? (l = t[1])
    : ((l = (0, Y.jsx)(`div`, {
        className: `order-2 flex min-h-0 min-w-0 flex-col sm:order-1 sm:col-span-3`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = l));
  let u;
  t[2] === c
    ? (u = t[3])
    : ((u =
        c != null &&
        (0, Y.jsxs)(`div`, {
          className: o(
            `pointer-events-none absolute inset-0 flex items-center justify-center bg-surface-secondary/70 dark:bg-surface-tertiary/70`,
            q.delayedIndicator,
          ),
          role: `status`,
          children: [
            (0, Y.jsx)(r, {}),
            (0, Y.jsx)(`span`, { className: `sr-only`, children: c }),
          ],
        })),
      (t[2] = c),
      (t[3] = u));
  let d;
  t[4] !== a || t[5] !== u
    ? ((d = (0, Y.jsxs)(`div`, {
        className: `relative -mx-8 flex h-56 min-h-0 items-center justify-center overflow-hidden sm:h-auto sm:flex-1`,
        children: [a, u],
      })),
      (t[4] = a),
      (t[5] = u),
      (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] === s
    ? (f = t[8])
    : ((f = (0, Y.jsx)(`div`, {
        className: `flex flex-col gap-3`,
        children: s,
      })),
      (t[7] = s),
      (t[8] = f));
  let p;
  t[9] !== d || t[10] !== f || t[11] !== i
    ? ((p = (0, Y.jsxs)(`div`, {
        className: `order-1 flex min-h-0 min-w-0 flex-col gap-4 border-b border-subtle bg-surface-secondary px-8 pt-14 pb-8 sm:order-2 sm:col-span-2 sm:border-s sm:border-b-0 dark:bg-surface-tertiary`,
        children: [i, d, f],
      })),
      (t[9] = d),
      (t[10] = f),
      (t[11] = i),
      (t[12] = p))
    : (p = t[12]);
  let m;
  return (
    t[13] !== l || t[14] !== p
      ? ((m = (0, Y.jsxs)(`div`, {
          className: `grid grid-cols-1 sm:h-120 sm:min-h-0 sm:grid-cols-5 sm:grid-rows-1`,
          children: [l, p],
        })),
        (t[13] = l),
        (t[14] = p),
        (t[15] = m))
      : (m = t[15]),
    m
  );
}
var ce, Y;
function le() {
  return (le = e(() => {
    ((ce = E()), g(), s(), H(), (Y = x()));
  }))();
}
function ue(e) {
  let t = (0, de.c)(11),
    { disabled: n, onCreate: r } = e,
    i = n !== void 0 && n,
    a = h(),
    o;
  t[0] === r ? (o = t[1]) : ((o = () => r?.()), (t[0] = r), (t[1] = o));
  let s;
  t[2] === a
    ? (s = t[3])
    : ((s = a.formatMessage({
        id: `restricted.avatarChooser.createPet`,
        defaultMessage: `Create a pet`,
        description: `Open the pet creation experience from the avatar chooser`,
      })),
      (t[2] = a),
      (t[3] = s));
  let c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, fe.jsx)(`span`, {
        className: `flex size-full items-center justify-center rounded-full bg-text/10`,
        children: (0, fe.jsx)(l, { asset: O }),
      })),
      (t[4] = c))
    : (c = t[4]);
  let u;
  t[5] === s
    ? (u = t[6])
    : ((u = [{ id: `create-pet`, label: s, icon: c }]), (t[5] = s), (t[6] = u));
  let d;
  return (
    t[7] !== i || t[8] !== o || t[9] !== u
      ? ((d = (0, fe.jsx)(ne, {
          variant: `artwork-row`,
          selectedId: null,
          disabled: i,
          onChange: o,
          options: u,
        })),
        (t[7] = i),
        (t[8] = o),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
var de, fe;
function pe() {
  return (pe = e(() => {
    ((de = E()), w(), f(), m(), J(), (fe = x()));
  }))();
}
function me(e) {
  let n = (0, _e.c)(35),
    {
      selectedPet: r,
      disabled: a,
      onSelect: o,
      layout: s,
      heading: c,
      onCreatePet: l,
    } = e,
    f = s === void 0 ? `grid` : s,
    p = T(i),
    { avatarOptions: m, isLoading: h, isError: g } = ae(),
    { isError: _ } = A(P),
    v = t(),
    y = f === `row` ? `artwork-row` : `artwork`,
    b = f === `row`,
    x;
  n[0] !== a || n[1] !== l
    ? ((x = l ? (0, X.jsx)(ue, { disabled: a, onCreate: l }) : void 0),
      (n[0] = a),
      (n[1] = l),
      (n[2] = x))
    : (x = n[2]);
  let S;
  n[3] !== h || n[4] !== v
    ? ((S = h
        ? {
            count: 5,
            icon: (0, X.jsx)(ee, {
              className: `size-full rounded-full`,
              variant: `prominent`,
              animate: !v,
            }),
          }
        : void 0),
      (n[3] = h),
      (n[4] = v),
      (n[5] = S))
    : (S = n[5]);
  let C;
  n[6] !== m || n[7] !== h
    ? ((C = h ? [] : m), (n[6] = m), (n[7] = h), (n[8] = C))
    : (C = n[8]);
  let w;
  n[9] === C ? (w = n[10]) : ((w = C.map(he)), (n[9] = C), (n[10] = w));
  let E = r?.id ?? null,
    D;
  n[11] !== m || n[12] !== o
    ? ((D = (e) => {
        let t = m.find((t) => t.id === e);
        t != null && o?.(t);
      }),
      (n[11] = m),
      (n[12] = o),
      (n[13] = D))
    : (D = n[13]);
  let O;
  n[14] !== a ||
  n[15] !== c ||
  n[16] !== y ||
  n[17] !== b ||
  n[18] !== x ||
  n[19] !== S ||
  n[20] !== w ||
  n[21] !== E ||
  n[22] !== D
    ? ((O = (0, X.jsx)(ne, {
        heading: c,
        variant: y,
        fullBleed: b,
        disabled: a,
        leading: x,
        loadingItems: S,
        options: w,
        selectedId: E,
        onChange: D,
      })),
      (n[14] = a),
      (n[15] = c),
      (n[16] = y),
      (n[17] = b),
      (n[18] = x),
      (n[19] = S),
      (n[20] = w),
      (n[21] = E),
      (n[22] = D),
      (n[23] = O))
    : (O = n[23]);
  let k;
  n[24] === h
    ? (k = n[25])
    : ((k =
        h &&
        (0, X.jsx)(`p`, {
          className: `pt-3 text-sm text-secondary`,
          role: `status`,
          children: (0, X.jsx)(d, {
            id: `restricted.characterEditor.petsLoading`,
            defaultMessage: `Loading your pets…`,
            description: `Status while fetching saved pets for the dot appearance picker`,
          }),
        })),
      (n[24] = h),
      (n[25] = k));
  let j;
  n[26] !== _ || n[27] !== a || n[28] !== g || n[29] !== p
    ? ((j =
        (g || _) &&
        (0, X.jsxs)(`div`, {
          className: `flex items-center gap-3 pt-3`,
          children: [
            (0, X.jsx)(`p`, {
              className: `text-sm text-danger`,
              role: `alert`,
              children: (0, X.jsx)(d, {
                id: `restricted.characterEditor.petsLoadError`,
                defaultMessage: `Some pets couldn’t be loaded`,
                description: `Error when the dot appearance picker could not load all saved pets`,
              }),
            }),
            (0, X.jsx)(u, {
              type: `button`,
              color: `ghost`,
              disabled: a,
              onClick: () => {
                (p.query.invalidate(U), p.query.invalidate(P));
              },
              children: (0, X.jsx)(d, {
                id: `restricted.characterEditor.petsRetry`,
                defaultMessage: `Try again`,
                description: `Button to reload saved pets in the dot appearance picker`,
              }),
            }),
          ],
        })),
      (n[26] = _),
      (n[27] = a),
      (n[28] = g),
      (n[29] = p),
      (n[30] = j))
    : (j = n[30]);
  let M;
  return (
    n[31] !== O || n[32] !== k || n[33] !== j
      ? ((M = (0, X.jsxs)(X.Fragment, { children: [O, k, j] })),
        (n[31] = O),
        (n[32] = k),
        (n[33] = j),
        (n[34] = M))
      : (M = n[34]),
    M
  );
}
function he(e) {
  return { id: e.id, label: e.displayName, icon: (0, X.jsx)(ge, { pet: e }) };
}
function ge(e) {
  let n = (0, _e.c)(21),
    { pet: r } = e,
    i = t(),
    a;
  n[0] === r ? (a = n[1]) : ((a = G(r)), (n[0] = r), (n[1] = a));
  let s = a,
    c = s.spritesheetUrl ?? L[s.assetRef],
    l;
  n[2] === c
    ? (l = n[3])
    : ((l = [`character-editor-pet-artwork`, c]), (n[2] = c), (n[3] = l));
  let u;
  n[4] === c
    ? (u = n[5])
    : ((u = async () => {
        let e = new Image();
        return ((e.src = c), await e.decode(), c);
      }),
      (n[4] = c),
      (n[5] = u));
  let d;
  n[6] !== l || n[7] !== u
    ? ((d = {
        queryKey: l,
        networkMode: `always`,
        queryFn: u,
        retry: !1,
        staleTime: 1 / 0,
      }),
      (n[6] = l),
      (n[7] = u),
      (n[8] = d))
    : (d = n[8]);
  let { data: f, isPending: p, isError: m } = y(d),
    h;
  n[9] !== p || n[10] !== i
    ? ((h =
        p &&
        (0, X.jsx)(`span`, {
          className: `absolute inset-0 flex items-center justify-center`,
          "aria-hidden": `true`,
          children: (0, X.jsx)(ee, {
            className: `size-full rounded-full`,
            variant: `prominent`,
            animate: !i,
          }),
        })),
      (n[9] = p),
      (n[10] = i),
      (n[11] = h))
    : (h = n[11]);
  let g = !m && f !== c && `opacity-0`,
    _;
  n[12] === g
    ? (_ = n[13])
    : ((_ = o(
        `transition-opacity duration-basic ease-in-out motion-reduce:transition-none starting:opacity-0`,
        g,
      )),
      (n[12] = g),
      (n[13] = _));
  let v;
  n[14] !== s || n[15] !== c || n[16] !== _
    ? ((v = (0, X.jsx)(
        K,
        { className: _, size: `container`, assetMap: L, source: s },
        c,
      )),
      (n[14] = s),
      (n[15] = c),
      (n[16] = _),
      (n[17] = v))
    : (v = n[17]);
  let b;
  return (
    n[18] !== h || n[19] !== v
      ? ((b = (0, X.jsxs)(`span`, {
          className: `relative flex size-full items-center justify-center`,
          children: [h, v],
        })),
        (n[18] = h),
        (n[19] = v),
        (n[20] = b))
      : (b = n[20]),
    b
  );
}
var _e, X;
function ve() {
  return (ve = e(() => {
    ((_e = E()),
      V(),
      D(),
      g(),
      S(),
      f(),
      M(),
      I(),
      R(),
      N(),
      oe(),
      p(),
      B(),
      j(),
      J(),
      c(),
      pe(),
      (X = x()));
  }))();
}
function ye(e) {
  let t = (0, Ce.c)(43),
    {
      preset: r,
      client: i,
      active: a,
      reducedMotion: s,
      onFrame: c,
      onError: l,
    } = e,
    u = (0, Z.useRef)(null),
    d = (0, Z.useRef)(null),
    [f, p] = (0, Z.useState)(!1),
    [m, h] = (0, Z.useState)(),
    [g, _] = (0, Z.useState)(),
    { id: v, thumbnail: y } = r,
    b = y !== void 0 && (y == null || g === y),
    x = !b && y != null && m === y,
    S = a && !s && f,
    C;
  t[0] === c ? (C = t[1]) : ((C = () => c?.()), (t[0] = c), (t[1] = C));
  let w = (0, Z.useEffectEvent)(C),
    T;
  t[2] === l ? (T = t[3]) : ((T = () => l?.()), (t[2] = l), (t[3] = T));
  let E = (0, Z.useEffectEvent)(T),
    D,
    O;
  (t[4] !== i || t[5] !== v
    ? ((D = () => {
        let e = u.current;
        if (!e || !i) return;
        let t = !1,
          n = new IntersectionObserver((e) => {
            let n = e.at(-1)?.isIntersecting ?? !1;
            t !== n &&
              ((t = n),
              i
                .request({ action: `preset-thumbnail`, value: v, visible: t })
                .catch(Se));
          });
        return (
          n.observe(e),
          () => {
            (n.disconnect(),
              t &&
                i
                  .request({
                    action: `preset-thumbnail`,
                    value: v,
                    visible: !1,
                  })
                  .catch(xe));
          }
        );
      }),
      (O = [i, v]),
      (t[4] = i),
      (t[5] = v),
      (t[6] = D),
      (t[7] = O))
    : ((D = t[6]), (O = t[7])),
    (0, Z.useEffect)(D, O));
  let k;
  t[8] !== a ||
  t[9] !== i ||
  t[10] !== w ||
  t[11] !== v ||
  t[12] !== E ||
  t[13] !== s
    ? ((k = () => {
        let e = d.current;
        if (!e || !i || !a || s || typeof MessageChannel > `u`) return;
        let t,
          n,
          r = null,
          o = !1,
          c = () => {
            t &&
              (r?.transferFromImageBitmap(null),
              (r = null),
              (t.width = t.height = 0),
              (t = void 0),
              n?.port1.close(),
              n?.port2.close(),
              (n = void 0),
              p(!1),
              i.request({ action: `preset-preview-stop`, value: v }).catch(be));
          },
          l = () => {
            ((o = !0), c(), E());
          },
          u = new IntersectionObserver((a) => {
            let s = a.at(-1);
            if (s) {
              if (!s.isIntersecting) {
                c();
                return;
              }
              if (!(t || o)) {
                ((e.width = e.height = 384), (t = e));
                try {
                  let t = e.getContext(`bitmaprenderer`);
                  if (((r = t), !t)) {
                    l();
                    return;
                  }
                  let a = new MessageChannel();
                  n = a;
                  let o = !1;
                  ((a.port1.onmessage = (e) => {
                    let { data: r } = e;
                    if (r == null) {
                      n === a && l();
                      return;
                    }
                    if (r instanceof ImageBitmap) {
                      if (n !== a) {
                        r.close();
                        return;
                      }
                      try {
                        (t.transferFromImageBitmap(r),
                          a.port1.postMessage(null),
                          o || ((o = !0), p(!0)),
                          w());
                      } catch {
                        (r.close(), l());
                      }
                    }
                  }),
                    i
                      .request({
                        action: `preset-preview`,
                        value: v,
                        port: a.port2,
                      })
                      .catch(() => {
                        n === a && l();
                      }));
                } catch {
                  l();
                }
              }
            }
          });
        return (
          u.observe(e),
          () => {
            (u.disconnect(), c());
          }
        );
      }),
      (t[8] = a),
      (t[9] = i),
      (t[10] = w),
      (t[11] = v),
      (t[12] = E),
      (t[13] = s),
      (t[14] = k))
    : (k = t[14]);
  let A;
  (t[15] !== a || t[16] !== i || t[17] !== v || t[18] !== s
    ? ((A = [a, i, v, s]),
      (t[15] = a),
      (t[16] = i),
      (t[17] = v),
      (t[18] = s),
      (t[19] = A))
    : (A = t[19]),
    (0, Z.useEffect)(k, A));
  let j = !S && !x && !b,
    M = S && `invisible`,
    N;
  t[20] === M
    ? (N = t[21])
    : ((N = o(`block size-full`, M)), (t[20] = M), (t[21] = N));
  let P;
  t[22] !== s || t[23] !== b || t[24] !== x
    ? ((P =
        !x &&
        (0, Q.jsx)(`span`, {
          className: `absolute inset-0 flex items-center justify-center`,
          "aria-hidden": `true`,
          children: b
            ? (0, Q.jsx)(n, { className: `text-tertiary` })
            : (0, Q.jsx)(ee, {
                className: `size-full rounded-full`,
                variant: `prominent`,
                animate: !s,
              }),
        })),
      (t[22] = s),
      (t[23] = b),
      (t[24] = x),
      (t[25] = P))
    : (P = t[25]);
  let F;
  t[26] !== s || t[27] !== y || t[28] !== b || t[29] !== x
    ? ((F =
        y &&
        !b &&
        (0, Q.jsx)(
          `img`,
          {
            className: o(
              `size-full object-contain`,
              !s &&
                `transition-opacity duration-basic ease-in-out motion-reduce:transition-none starting:opacity-0`,
              !x && `opacity-0`,
            ),
            src: y,
            loading: `lazy`,
            alt: ``,
            onLoad: () => h(y),
            onError: () => _(y),
          },
          y,
        )),
      (t[26] = s),
      (t[27] = y),
      (t[28] = b),
      (t[29] = x),
      (t[30] = F))
    : (F = t[30]);
  let I;
  t[31] !== P || t[32] !== F || t[33] !== N
    ? ((I = (0, Q.jsxs)(`span`, { className: N, children: [P, F] })),
      (t[31] = P),
      (t[32] = F),
      (t[33] = N),
      (t[34] = I))
    : (I = t[34]);
  let L = !S && `invisible`,
    R;
  t[35] === L
    ? (R = t[36])
    : ((R = o(`pointer-events-none absolute -inset-4 block size-24`, L)),
      (t[35] = L),
      (t[36] = R));
  let z;
  t[37] === R
    ? (z = t[38])
    : ((z = (0, Q.jsx)(`canvas`, {
        ref: d,
        className: R,
        width: 0,
        height: 0,
        tabIndex: -1,
        "aria-hidden": `true`,
      })),
      (t[37] = R),
      (t[38] = z));
  let B;
  return (
    t[39] !== I || t[40] !== z || t[41] !== j
      ? ((B = (0, Q.jsxs)(`span`, {
          ref: u,
          className: `relative block size-full`,
          "aria-busy": j,
          children: [I, z],
        })),
        (t[39] = I),
        (t[40] = z),
        (t[41] = j),
        (t[42] = B))
      : (B = t[42]),
    B
  );
}
function be() {}
function xe() {}
function Se() {}
var Ce, Z, Q;
function we() {
  return (we = e(() => {
    ((Ce = E()), g(), (Z = v()), k(), B(), (Q = x()));
  }))();
}
function Te(e) {
  let t = (0, Ee.c)(72),
    {
      preview: r,
      client: i,
      reducedMotion: a,
      disabled: s,
      selectedTint: c,
      selectedPreset: u,
      customSelected: f,
      hasCustomCharacter: p,
      onTint: m,
      onPreset: g,
      onCustomize: v,
      onSelectCustom: y,
      pet: x,
      onSelectPet: S,
      petDisabled: C,
      onCreatePet: w,
    } = e,
    T = a !== void 0 && a,
    E = h(),
    D = _(`2631431308`),
    O = r?.catalog[te.Color],
    [k, A] = (0, De.useState)(null),
    j = (0, De.useRef)(void 0),
    M,
    N;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = () => () => window.clearTimeout(j.current)),
      (N = []),
      (t[0] = M),
      (t[1] = N))
    : ((M = t[0]), (N = t[1])),
    (0, De.useEffect)(M, N));
  let P, I, L, R, z, B, V, H, U, W, G;
  if (
    t[2] !== k ||
    t[3] !== i ||
    t[4] !== O ||
    t[5] !== f ||
    t[6] !== s ||
    t[7] !== p ||
    t[8] !== E ||
    t[9] !== v ||
    t[10] !== g ||
    t[11] !== y ||
    t[12] !== m ||
    t[13] !== r ||
    t[14] !== T ||
    t[15] !== u ||
    t[16] !== c
  ) {
    let e = function () {
      (window.clearTimeout(j.current), (j.current = void 0), A(null));
    };
    ((L = `flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-6 py-4 select-none`),
      t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, $.jsx)(`h2`, {
            className: `text-heading-lg leading-7 font-semibold`,
            children: (0, $.jsx)(d, {
              id: `restricted.avatarChooser.title`,
              defaultMessage: `Customize your dot`,
              description: `Heading of the assistant avatar chooser`,
            }),
          })),
          (t[28] = R))
        : (R = t[28]));
    let a;
    t[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, $.jsx)(d, {
          id: `restricted.avatarChooser.colors`,
          defaultMessage: `Colors`,
          description: `Heading above colored ring avatars`,
        })),
        (t[29] = a))
      : (a = t[29]);
    let h;
    t[30] === m ? (h = t[31]) : ((h = (e) => m?.(e)), (t[30] = m), (t[31] = h));
    let _;
    (t[32] !== O || t[33] !== E || t[34] !== T
      ? ((_ = ie.options.map((e) => {
          let t = O?.find((t) => t.id === e);
          return {
            id: e,
            label:
              e === `gray`
                ? E.formatMessage({
                    id: `restricted.avatarChooser.gray`,
                    defaultMessage: `Gray`,
                    description: `Accessible name of the default gray ring avatar`,
                  })
                : (t?.title ?? e),
            icon:
              O == null
                ? (0, $.jsx)(ee, {
                    className: `size-full rounded-full`,
                    variant: `prominent`,
                    animate: !T,
                    "aria-hidden": `true`,
                  })
                : (0, $.jsx)(`span`, {
                    className: o(
                      `block size-full`,
                      !T &&
                        `transition-opacity duration-basic ease-in-out motion-reduce:transition-none starting:opacity-0`,
                    ),
                    children:
                      e === `gray`
                        ? (0, $.jsx)(`img`, {
                            className: `size-full object-contain`,
                            src: F,
                            alt: ``,
                          })
                        : (0, $.jsx)(`span`, {
                            className: `block size-full mask-contain mask-center mask-no-repeat`,
                            style: {
                              maskImage: `url("${F}")`,
                              backgroundColor: t?.color,
                            },
                          }),
                  }),
            disabled: e !== `gray` && t == null,
          };
        })),
        (t[32] = O),
        (t[33] = E),
        (t[34] = T),
        (t[35] = _))
      : (_ = t[35]),
      t[36] !== s || t[37] !== c || t[38] !== h || t[39] !== _
        ? ((z = (0, $.jsx)(ne, {
            heading: a,
            variant: `artwork-row`,
            fullBleed: !0,
            disabled: s,
            selectedId: c,
            onChange: h,
            options: _,
          })),
          (t[36] = s),
          (t[37] = c),
          (t[38] = h),
          (t[39] = _),
          (t[40] = z))
        : (z = t[40]),
      (P = ne),
      t[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((B = (0, $.jsx)(d, {
            id: `restricted.avatarChooser.characters`,
            defaultMessage: `Characters`,
            description: `Heading above preset characters and the custom character editor button`,
          })),
          (t[41] = B))
        : (B = t[41]),
      (V = `artwork-row`),
      (H = !0),
      (U = s),
      (W = f ? `custom` : u),
      (G = (t) => {
        if ((e(), t === `customize`)) {
          v?.();
          return;
        }
        if (t === `custom`) {
          y?.();
          return;
        }
        (T || A(t), g?.(t));
      }));
    let x;
    t[42] === E
      ? (x = t[43])
      : ((x = E.formatMessage({
          id: `restricted.avatarChooser.customize`,
          defaultMessage: `Customize`,
          description: `Button that opens the editor to create or edit the saved custom character`,
        })),
        (t[42] = E),
        (t[43] = x));
    let S;
    t[44] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((S = (0, $.jsx)(`span`, {
          className: `flex size-full items-center justify-center rounded-full bg-text/10`,
          children: (0, $.jsx)(l, { asset: b }),
        })),
        (t[44] = S))
      : (S = t[44]);
    let C;
    t[45] === x
      ? (C = t[46])
      : ((C = { id: `customize`, action: !0, label: x, icon: S }),
        (t[45] = x),
        (t[46] = C));
    let w;
    (t[47] !== p || t[48] !== E || t[49] !== r
      ? ((w = p
          ? [
              {
                id: `custom`,
                label: E.formatMessage({
                  id: `restricted.avatarChooser.custom`,
                  defaultMessage: `Custom avatar`,
                  description: `Button that selects the saved custom character without opening the editor`,
                }),
                icon: r?.customThumbnail
                  ? (0, $.jsx)(`img`, {
                      className: `size-full object-contain`,
                      src: r.customThumbnail,
                      alt: ``,
                    })
                  : (0, $.jsx)(`span`, {
                      className: `flex size-full items-center justify-center`,
                      children: (0, $.jsx)(n, { className: `text-tertiary` }),
                    }),
              },
            ]
          : []),
        (t[47] = p),
        (t[48] = E),
        (t[49] = r),
        (t[50] = w))
      : (w = t[50]),
      (I = [
        C,
        ...w,
        ...(r?.presets.map((t) => ({
          id: t.id,
          label: t.title,
          icon: (0, $.jsx)(ye, {
            preset: t,
            client: i,
            active: !s && k === t.id,
            reducedMotion: T,
            onFrame:
              k === t.id
                ? () => {
                    j.current ??= window.setTimeout(e, 4e3);
                  }
                : void 0,
            onError: () => {
              k === t.id && e();
            },
          }),
        })) ?? []),
      ]),
      (t[2] = k),
      (t[3] = i),
      (t[4] = O),
      (t[5] = f),
      (t[6] = s),
      (t[7] = p),
      (t[8] = E),
      (t[9] = v),
      (t[10] = g),
      (t[11] = y),
      (t[12] = m),
      (t[13] = r),
      (t[14] = T),
      (t[15] = u),
      (t[16] = c),
      (t[17] = P),
      (t[18] = I),
      (t[19] = L),
      (t[20] = R),
      (t[21] = z),
      (t[22] = B),
      (t[23] = V),
      (t[24] = H),
      (t[25] = U),
      (t[26] = W),
      (t[27] = G));
  } else
    ((P = t[17]),
      (I = t[18]),
      (L = t[19]),
      (R = t[20]),
      (z = t[21]),
      (B = t[22]),
      (V = t[23]),
      (H = t[24]),
      (U = t[25]),
      (W = t[26]),
      (G = t[27]));
  let K;
  t[51] !== P ||
  t[52] !== I ||
  t[53] !== B ||
  t[54] !== V ||
  t[55] !== H ||
  t[56] !== U ||
  t[57] !== W ||
  t[58] !== G
    ? ((K = (0, $.jsx)(P, {
        heading: B,
        variant: V,
        fullBleed: H,
        disabled: U,
        selectedId: W,
        onChange: G,
        options: I,
      })),
      (t[51] = P),
      (t[52] = I),
      (t[53] = B),
      (t[54] = V),
      (t[55] = H),
      (t[56] = U),
      (t[57] = W),
      (t[58] = G),
      (t[59] = K))
    : (K = t[59]);
  let q;
  t[60] !== w || t[61] !== S || t[62] !== x || t[63] !== D || t[64] !== C
    ? ((q =
        D &&
        (0, $.jsx)(`div`, {
          className: `flex min-w-0 shrink-0 flex-col gap-2`,
          children: (0, $.jsx)(me, {
            heading: (0, $.jsx)(d, {
              id: `restricted.avatarChooser.pets`,
              defaultMessage: `Pets`,
              description: `Heading above available pet avatars`,
            }),
            selectedPet: x,
            disabled: C,
            onSelect: S,
            layout: `row`,
            onCreatePet: w,
          }),
        })),
      (t[60] = w),
      (t[61] = S),
      (t[62] = x),
      (t[63] = D),
      (t[64] = C),
      (t[65] = q))
    : (q = t[65]);
  let J;
  return (
    t[66] !== L || t[67] !== R || t[68] !== z || t[69] !== K || t[70] !== q
      ? ((J = (0, $.jsxs)(`div`, { className: L, children: [R, z, K, q] })),
        (t[66] = L),
        (t[67] = R),
        (t[68] = z),
        (t[69] = K),
        (t[70] = q),
        (t[71] = J))
      : (J = t[71]),
    J
  );
}
var Ee, De, $;
function Oe() {
  return (Oe = e(() => {
    ((Ee = E()),
      C(),
      g(),
      (De = v()),
      f(),
      m(),
      k(),
      B(),
      J(),
      a(),
      z(),
      re(),
      W(),
      ve(),
      we(),
      ($ = x()));
  }))();
}
function ke(e) {
  let t = (0, Ae.c)(12),
    { error: n, title: r, footer: i, onCreatePet: a } = e,
    o = n !== void 0 && n,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = o
        ? void 0
        : (0, je.jsx)(d, {
            id: `restricted.characterEditor.loading`,
            defaultMessage: `Loading character…`,
            description: `Status while the assistant's character renderer loads`,
          })),
      (t[0] = o),
      (t[1] = s));
  let c;
  t[2] === o
    ? (c = t[3])
    : ((c = o
        ? (0, je.jsx)(`p`, {
            className: `text-sm text-secondary`,
            role: `alert`,
            children: (0, je.jsx)(d, {
              id: `restricted.characterEditor.loadError`,
              defaultMessage: `Couldn’t load this character. Close the editor and try again`,
              description: `Error when loading the saved assistant profile for appearance editing`,
            }),
          })
        : null),
      (t[2] = o),
      (t[3] = c));
  let l;
  t[4] === a
    ? (l = t[5])
    : ((l = (0, je.jsx)(Te, {
        preview: null,
        disabled: !0,
        selectedTint: null,
        selectedPreset: null,
        customSelected: !1,
        hasCustomCharacter: !1,
        petDisabled: !0,
        onCreatePet: a,
      })),
      (t[4] = a),
      (t[5] = l));
  let u;
  return (
    t[6] !== i || t[7] !== s || t[8] !== c || t[9] !== l || t[10] !== r
      ? ((u = (0, je.jsx)(se, {
          title: r,
          footer: i,
          loadingLabel: s,
          preview: c,
          controls: l,
        })),
        (t[6] = i),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l),
        (t[10] = r),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
var Ae, je;
function Me() {
  return (Me = e(() => {
    ((Ae = E()), f(), le(), Oe(), (je = x()));
  }))();
}
export {
  me as a,
  se as c,
  Oe as i,
  le as l,
  Me as n,
  ge as o,
  Te as r,
  ve as s,
  ke as t,
};
//# sourceMappingURL=editor-placeholder-b954a25ec981.js.map
