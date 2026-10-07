import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  cfn as t,
  eln as n,
  nS as r,
  oS as i,
  rS as a,
  sfn as o,
  tS as ee,
} from "./app-shared-122c56612a72.js";
function s() {
  return (0, c.use)(te);
}
var c, te;
function l() {
  return (l = e(() => {
    ((c = t()), (te = (0, c.createContext)(null)));
  }))();
}
function ne(e) {
  return (
    document.elementFromPoint?.(e.clientX, e.clientY) ??
    (e.target instanceof Element ? e.target : null)
  );
}
function re(e) {
  return e.closest(`table, ul, ol`) ?? e.parentElement ?? e;
}
function u(e) {
  let t = (0, ie.c)(50),
    { children: n } = e,
    i = (0, d.useId)(),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = new Map()), (t[0] = o))
    : (o = t[0]);
  let s = (0, d.useRef)(o),
    c;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = new Map()), (t[1] = c))
    : (c = t[1]);
  let l = (0, d.useRef)(c),
    u = (0, d.useRef)(null),
    m;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = new Set()), (t[2] = m))
    : (m = t[2]);
  let h = (0, d.useRef)(m),
    se = (0, d.useRef)(null),
    g = (0, d.useRef)(null),
    _ = (0, d.useRef)(null),
    [v, ce] = (0, d.useState)(null),
    y;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = () => {
        _.current != null &&
          (window.clearTimeout(_.current), (_.current = null));
      }),
      (t[3] = y))
    : (y = t[3]);
  let b = y,
    x;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (e) => {
        let t = u.current?.popoverId ?? null,
          n = e?.popoverId ?? null;
        if (((u.current = e), ce(e), t !== n)) {
          if (t != null) for (let e of l.current.get(t) ?? []) e();
          if (n != null) for (let e of l.current.get(n) ?? []) e();
        }
      }),
      (t[4] = x))
    : (x = t[4]);
  let le = x,
    S;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (e) => {
        b();
        let t = u.current;
        t != null &&
          (h.current.delete(t.popoverId),
          (g.current =
            e !== `other_popover_opened` &&
            t.openAction === `focus` &&
            t.anchor.isConnected
              ? t.anchor
              : null),
          t.onClose(e),
          le(null));
      }),
      (t[5] = S))
    : (S = t[5]);
  let C = S,
    w;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = () => {
        if (_.current != null) return;
        let e = u.current?.popoverId;
        e == null ||
          h.current.has(e) ||
          (_.current = window.setTimeout(() => {
            C(`pointer_exit`);
          }, ae));
      }),
      (t[6] = w))
    : (w = t[6]);
  let T = w,
    E;
  t[7] === i
    ? (E = t[8])
    : ((E = (e, t, n) => {
        let r = s.current.get(e);
        if (r == null) return;
        b();
        let a = u.current;
        if (a?.popoverId === e && a.anchor === t) return;
        a != null && (C(`other_popover_opened`), (g.current = null));
        let o = { ...r, anchor: t, hoverContainer: re(t), openAction: n };
        (le(o),
          r.onOpen(n),
          window.dispatchEvent(
            new CustomEvent(p, { detail: { providerId: i } }),
          ));
      }),
      (t[7] = i),
      (t[8] = E));
  let D = E,
    O;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (e) => {
        s.current.set(e.popoverId, e);
        let t = u.current;
        return (
          t?.popoverId === e.popoverId && le({ ...t, ...e }),
          () => {
            if (s.current.get(e.popoverId) !== e) return;
            let t = u.current;
            (t?.popoverId === e.popoverId && t.anchor.isConnected) ||
              (s.current.delete(e.popoverId),
              h.current.delete(e.popoverId),
              t?.popoverId === e.popoverId && C(`unmounted`));
          }
        );
      }),
      (t[9] = O))
    : (O = t[9]);
  let ue = O,
    k;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (e, t) => {
        t ? (h.current.add(e), b()) : h.current.delete(e);
      }),
      (t[10] = k))
    : (k = t[10]);
  let de = k,
    A;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (e) => u.current?.popoverId === e), (t[11] = A))
    : (A = t[11]);
  let fe = A,
    j;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (e, t) => {
        let n = l.current.get(e) ?? new Set();
        return (
          n.add(t),
          l.current.set(e, n),
          () => {
            (n.delete(t), n.size === 0 && l.current.delete(e));
          }
        );
      }),
      (t[12] = j))
    : (j = t[12]);
  let pe = j,
    M,
    N;
  (t[13] === i
    ? ((M = t[14]), (N = t[15]))
    : ((M = () => {
        let e = (e) => {
          e.detail.providerId !== i && C(`other_popover_opened`);
        };
        return (
          window.addEventListener(p, e),
          () => {
            window.removeEventListener(p, e);
          }
        );
      }),
      (N = [C, i]),
      (t[13] = i),
      (t[14] = M),
      (t[15] = N)),
    (0, d.useEffect)(M, N));
  let P, F;
  (t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = () => {
        let e = () => {
          document.visibilityState === `hidden` && C(`page_hidden`);
        };
        return (
          document.addEventListener(`visibilitychange`, e),
          () => {
            document.removeEventListener(`visibilitychange`, e);
          }
        );
      }),
      (F = [C]),
      (t[16] = P),
      (t[17] = F))
    : ((P = t[16]), (F = t[17])),
    (0, d.useEffect)(P, F));
  let I, L;
  (t[18] !== D || t[19] !== v
    ? ((I = () => {
        if (v == null) return;
        let e = (e) => {
            if (e.pointerType === `touch`) return;
            let t = ne(e),
              n = t?.closest(oe),
              r = n?.getAttribute(`data-inline-pronunciation-trigger`);
            if (n != null && r != null && s.current.has(r)) {
              D(r, n, `hover`);
              return;
            }
            let i = u.current;
            if (i != null) {
              if (t == null) {
                T();
                return;
              }
              i.hoverContainer.contains(t) || se.current?.contains(t) === !0
                ? b()
                : T();
            }
          },
          t = (e) => {
            e.pointerType !== `touch` && e.relatedTarget == null && T();
          };
        return (
          window.addEventListener(`pointermove`, e, !0),
          window.addEventListener(`pointerover`, e, !0),
          window.addEventListener(`pointerout`, t, !0),
          () => {
            (window.removeEventListener(`pointermove`, e, !0),
              window.removeEventListener(`pointerover`, e, !0),
              window.removeEventListener(`pointerout`, t, !0));
          }
        );
      }),
      (L = [D, v, b, T]),
      (t[18] = D),
      (t[19] = v),
      (t[20] = I),
      (t[21] = L))
    : ((I = t[20]), (L = t[21])),
    (0, d.useEffect)(I, L));
  let R, z;
  (t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => () => {
        (b(), C(`unmounted`));
      }),
      (z = [b, C]),
      (t[22] = R),
      (t[23] = z))
    : ((R = t[22]), (z = t[23])),
    (0, d.useEffect)(R, z));
  let B;
  t[24] === D
    ? (B = t[25])
    : ((B = {
        activatePopover: D,
        closePopover: C,
        isPopoverOpen: fe,
        registerPopover: ue,
        setPopoverHeldOpen: de,
        subscribeToPopoverOpenState: pe,
      }),
      (t[24] = D),
      (t[25] = B));
  let V = B,
    H = v != null,
    U;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (e) => {
        e || C(`outside_press`);
      }),
      (t[26] = U))
    : (U = t[26]);
  let W;
  t[27] === v
    ? (W = t[28])
    : ((W =
        v == null
          ? null
          : (0, f.jsx)(r, { virtualRef: { current: v.anchor } })),
      (t[27] = v),
      (t[28] = W));
  let me = v?.ariaLabel,
    G,
    K;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (e) => {
        e.preventDefault();
        let t = g.current;
        ((g.current = null), t?.focus());
      }),
      (K = () => {
        C(`escape`);
      }),
      (t[29] = G),
      (t[30] = K))
    : ((G = t[29]), (K = t[30]));
  let q;
  t[31] === v?.openAction
    ? (q = t[32])
    : ((q = (e) => {
        v?.openAction !== `focus` && e.preventDefault();
      }),
      (t[31] = v?.openAction),
      (t[32] = q));
  let J;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (e) => {
        e.target instanceof Element && e.target.closest(oe) != null
          ? e.preventDefault()
          : C(`outside_press`);
      }),
      (t[33] = J))
    : (J = t[33]);
  let he = v?.popoverId,
    Y;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (e) => {
        e.pointerType !== `touch` && T();
      }),
      (t[34] = Y))
    : (Y = t[34]);
  let ge = v?.content,
    X;
  t[35] !== he || t[36] !== ge
    ? ((X = (0, f.jsx)(
        `div`,
        { ref: se, onPointerEnter: b, onPointerLeave: Y, children: ge },
        he,
      )),
      (t[35] = he),
      (t[36] = ge),
      (t[37] = X))
    : (X = t[37]);
  let Z;
  t[38] !== me || t[39] !== q || t[40] !== X
    ? ((Z = (0, f.jsx)(a, {
        "aria-label": me,
        align: `start`,
        className: `p-0`,
        disablePadding: !0,
        side: `right`,
        sideOffset: 6,
        size: `menuWide`,
        updatePositionStrategy: `always`,
        variant: `menu`,
        onCloseAutoFocus: G,
        onEscapeKeyDown: K,
        onOpenAutoFocus: q,
        onPointerDownOutside: J,
        children: X,
      })),
      (t[38] = me),
      (t[39] = q),
      (t[40] = X),
      (t[41] = Z))
    : (Z = t[41]);
  let Q;
  t[42] !== H || t[43] !== W || t[44] !== Z
    ? ((Q = (0, f.jsxs)(ee, { open: H, onOpenChange: U, children: [W, Z] })),
      (t[42] = H),
      (t[43] = W),
      (t[44] = Z),
      (t[45] = Q))
    : (Q = t[45]);
  let $;
  return (
    t[46] !== n || t[47] !== V || t[48] !== Q
      ? (($ = (0, f.jsxs)(te, { value: V, children: [n, Q] })),
        (t[46] = n),
        (t[47] = V),
        (t[48] = Q),
        (t[49] = $))
      : ($ = t[49]),
    $
  );
}
var ie, d, f, p, ae, oe;
function m() {
  return (m = e(() => {
    ((ie = o()),
      (d = t()),
      i(),
      l(),
      (f = n()),
      (p = `codex-inline-pronunciation-popover-opened`),
      (ae = 120),
      (oe = `[data-inline-pronunciation-trigger]`));
  }))();
}
export { s as i, m as n, l as r, u as t };
//# sourceMappingURL=inline-popover-provider-b4356dead3b5.js.map
