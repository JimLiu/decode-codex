import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BT as n,
  DCt as r,
  Din as i,
  GJt as a,
  G_t as o,
  Hcn as s,
  Igt as c,
  KJt as l,
  K_t as u,
  ME as d,
  Nin as f,
  OCt as p,
  Oin as m,
  P4 as h,
  PE as g,
  Qun as _,
  Rin as v,
  UT as y,
  Ucn as b,
  WT as x,
  _7t as ee,
  bE as S,
  cfn as C,
  dYt as w,
  eln as T,
  f7t as E,
  m7t as D,
  q_t as O,
  sfn as k,
  uYt as A,
  vtt as te,
  xE as j,
  y7t as ne,
  zT as re,
  zgt as M,
} from "./app-shared-122c56612a72.js";
import {
  H2 as ie,
  Jf as N,
  Jmt as ae,
  U2 as P,
  Uz as oe,
  V2 as se,
  V4 as ce,
  Wz as F,
  Xmt as le,
  Yf as I,
  a4 as L,
  fE as R,
  mE as ue,
  o4 as z,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as de,
  c as fe,
  i as B,
  l as V,
  n as H,
  o as pe,
  r as me,
  s as U,
  t as W,
} from "./editor-placeholder-b954a25ec981.js";
import { n as he, t as ge } from "./appearance-picker-button-47dcb5f57f2c.js";
import {
  i as _e,
  n as G,
  r as K,
  t as ve,
} from "./chooser-state-8d3432e18f7e.js";
import {
  a as ye,
  i as be,
  n as xe,
  o as Se,
  r as Ce,
  s as we,
} from "./save-character-ef7f1a34fea5.js";
var Te;
function Ee() {
  return (Ee = e(() => {
    (r(),
      O(),
      (Te = p(`orbit-custom-character`, null, {
        coerceStoredValue: (e) => o.safeParse(e).data ?? null,
      })));
  }))();
}
var De;
function Oe() {
  return (Oe = e(() => {
    De = class {
      client;
      snapshot;
      pendingRequests = 0;
      disposed = !1;
      listeners = new Set();
      unsubscribe;
      constructor(e, t) {
        ((this.client = e),
          (this.snapshot = {
            ...t,
            busy: t.preparation.pending,
            error: t.preparation.failed,
            unavailable: !1,
          }),
          (this.unsubscribe = e.subscribe((e) => this.update(e))));
      }
      getSnapshot = () => this.snapshot;
      subscribe = (e) => (
        this.listeners.add(e),
        () => {
          this.listeners.delete(e);
        }
      );
      edit(e) {
        this.disposed ||
          (this.pendingRequests++,
          this.publish({ ...this.snapshot, busy: !0, error: !1 }),
          this.client
            .request(e)
            .then(
              (e) => {
                if ((this.pendingRequests--, !e.preview))
                  throw Error(`Character update unavailable`);
                this.update(e.preview, e.rejected);
              },
              () => {
                throw (
                  this.pendingRequests--,
                  Error(`Character update unavailable`)
                );
              },
            )
            .catch(() => {
              this.disposed ||
                this.publish({
                  ...this.snapshot,
                  busy: this.pendingRequests > 0,
                  error: !0,
                  unavailable: !0,
                });
            }));
      }
      dispose() {
        ((this.disposed = !0), this.unsubscribe(), this.listeners.clear());
      }
      update(e, t = !1) {
        this.disposed ||
          this.publish({
            ...e,
            busy: this.pendingRequests > 0 || e.preparation.pending,
            error: t || e.preparation.failed,
            unavailable: !1,
          });
      }
      publish(e) {
        this.snapshot = e;
        for (let e of this.listeners) e();
      }
    };
  }))();
}
function ke(e) {
  let t = (0, Ae.c)(11),
    { color: n, label: r, selected: i, disabled: a, onClick: o } = e,
    c = i ? `border-text` : `border-transparent`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = s(
        `flex size-10 shrink-0 cursor-interaction items-center justify-center rounded-full border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50`,
        c,
      )),
      (t[0] = c),
      (t[1] = l));
  let u;
  t[2] === n
    ? (u = t[3])
    : ((u = (0, q.jsx)(`span`, {
        className: `size-full rounded-full`,
        style: { backgroundColor: n },
      })),
      (t[2] = n),
      (t[3] = u));
  let d;
  return (
    t[4] !== a ||
    t[5] !== r ||
    t[6] !== o ||
    t[7] !== i ||
    t[8] !== l ||
    t[9] !== u
      ? ((d = (0, q.jsx)(`button`, {
          className: l,
          type: `button`,
          "aria-label": r,
          "aria-pressed": i,
          disabled: a,
          onClick: o,
          children: u,
        })),
        (t[4] = a),
        (t[5] = r),
        (t[6] = o),
        (t[7] = i),
        (t[8] = l),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
var Ae, q;
function je() {
  return (je = e(() => {
    ((Ae = k()), b(), (q = T()));
  }))();
}
function Me(e) {
  let t = (0, Ne.c)(25),
    { thumbnails: r, shape: i, category: a, option: o, title: s } = e,
    c = (0, Pe.useId)(),
    l = j() === !0,
    u = n(),
    d;
  t[0] !== a || t[1] !== l || t[2] !== c || t[3] !== o || t[4] !== i
    ? ((d = [`character-picker-thumbnail`, c, i, a, o, l]),
      (t[0] = a),
      (t[1] = l),
      (t[2] = c),
      (t[3] = o),
      (t[4] = i),
      (t[5] = d))
    : (d = t[5]);
  let f;
  t[6] !== a || t[7] !== l || t[8] !== o || t[9] !== i || t[10] !== r
    ? ((f = (e) => {
        let { signal: t } = e;
        return (
          r?.load({
            shape: i ?? ``,
            category: a,
            option: o || `none`,
            dark: l,
            signal: t,
          }) ?? null
        );
      }),
      (t[6] = a),
      (t[7] = l),
      (t[8] = o),
      (t[9] = i),
      (t[10] = r),
      (t[11] = f))
    : (f = t[11]);
  let p = r != null && i != null,
    m;
  t[12] !== d || t[13] !== f || t[14] !== p
    ? ((m = {
        queryKey: d,
        queryFn: f,
        enabled: p,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
      }),
      (t[12] = d),
      (t[13] = f),
      (t[14] = p),
      (t[15] = m))
    : (m = t[15]);
  let { data: h, isLoading: g, isError: _ } = w(m),
    v;
  if (g) {
    let e = !u,
      n;
    (t[16] === e
      ? (n = t[17])
      : ((n = (0, J.jsx)(N, {
          className: `size-16 rounded-full`,
          variant: `prominent`,
          animate: e,
          "aria-hidden": `true`,
        })),
        (t[16] = e),
        (t[17] = n)),
      (v = n));
  } else if (h != null && !_) {
    let e;
    (t[18] === h
      ? (e = t[19])
      : ((e = (0, J.jsx)(`canvas`, {
          ref: (e) => {
            e != null &&
              ((e.width = e.height = Math.round(94 * window.devicePixelRatio)),
              h.draw(e));
          },
          className: `pointer-events-none size-full translate-y-1/10 scale-125`,
          "aria-hidden": `true`,
        })),
        (t[18] = h),
        (t[19] = e)),
      (v = e));
  } else {
    let e;
    (t[20] === s
      ? (e = t[21])
      : ((e = (0, J.jsx)(`span`, {
          className: `text-xs text-secondary`,
          children: s,
        })),
        (t[20] = s),
        (t[21] = e)),
      (v = e));
  }
  let y;
  return (
    t[22] !== v || t[23] !== g
      ? ((y = (0, J.jsx)(`span`, {
          className: `relative flex size-full items-center justify-center`,
          "aria-busy": g,
          children: v,
        })),
        (t[22] = v),
        (t[23] = g),
        (t[24] = y))
      : (y = t[24]),
    y
  );
}
var Ne, Pe, J;
function Fe() {
  return (Fe = e(() => {
    ((Ne = k()), A(), (Pe = C()), I(), re(), S(), (J = T()));
  }))();
}
function Ie() {
  let e = P();
  if (e == null) return null;
  let t = new URL(
      `../runtime/picker-thumbnails.mjs`,
      new URL(e, document.baseURI),
    ).href,
    n;
  return {
    async load(e) {
      return (
        (n ??= _(
          () => import(t).then((e) => new e.OrbitPickerThumbnails()),
          [],
          import.meta.url,
        )),
        (await n).load(e)
      );
    },
    clearCache() {
      n?.then(
        (e) => e.clearCache(),
        () => {},
      );
    },
  };
}
function Le() {
  return (Le = e(() => {
    t();
  }))();
}
function Re(e) {
  let t = (0, We.c)(90),
    {
      preview: n,
      disabled: r,
      onEdit: i,
      pet: a,
      onSelectPet: o,
      petDisabled: s,
      onBack: c,
      backDisabled: l,
    } = e,
    u = s === void 0 ? r : s,
    p = l === void 0 ? r : l,
    m = v(),
    [g] = (0, Y.useState)(Ie),
    _,
    y;
  (t[0] === g
    ? ((_ = t[1]), (y = t[2]))
    : ((_ = () => () => g?.clearCache()),
      (y = [g]),
      (t[0] = g),
      (t[1] = _),
      (t[2] = y)),
    (0, Y.useEffect)(_, y));
  let b = (0, Y.useId)(),
    [x, ee] = (0, Y.useState)(a == null ? `0` : `pet`),
    S = Number(x),
    C = Ge[S],
    w = n?.catalog,
    T = w?.[S],
    E;
  t[3] === T
    ? (E = t[4])
    : ((E = T?.find(Ue)?.id ?? ``), (t[3] = T), (t[4] = E));
  let D = E,
    O;
  t[5] === w
    ? (O = t[6])
    : ((O = w?.[L.Color]?.find(He)?.color), (t[5] = w), (t[6] = O));
  let k = O,
    A;
  t[7] === w
    ? (A = t[8])
    : ((A = w?.[L.Shape]?.find(Ve)?.id), (t[7] = w), (t[8] = A));
  let te = A,
    j;
  t[9] !== S || t[10] !== m || t[11] !== D
    ? ((j =
        S === L.Accessory
          ? [
              {
                id: ``,
                title: m.formatMessage(Z.none),
                thumbnail: void 0,
                selected: D === ``,
                available: !0,
              },
            ]
          : []),
      (t[9] = S),
      (t[10] = m),
      (t[11] = D),
      (t[12] = j))
    : (j = t[12]);
  let ne;
  t[13] !== S || t[14] !== T || t[15] !== j
    ? ((ne = [
        ...j,
        ...(T?.filter(
          (e) => e.available || (S === L.Accessory && e.selected),
        ) ?? []),
      ]),
      (t[13] = S),
      (t[14] = T),
      (t[15] = j),
      (t[16] = ne))
    : (ne = t[16]);
  let re = ne,
    M;
  t[17] !== S || t[18] !== i || t[19] !== D
    ? ((M = function (e) {
        let t = Object.values(L).find((e) => e === S);
        if (t == null) return;
        let n = S === L.Accessory && e === `` ? D : e;
        n !== `` && i?.({ action: `select`, category: t, value: n });
      }),
      (t[17] = S),
      (t[18] = i),
      (t[19] = D),
      (t[20] = M))
    : (M = t[20]);
  let ie = M,
    N;
  t[21] !== p || t[22] !== m || t[23] !== c
    ? ((N =
        c &&
        (0, X.jsx)(d, {
          type: `button`,
          color: `ghost`,
          size: `iconCircle`,
          disabled: p,
          "aria-label": m.formatMessage({
            id: `restricted.avatarChooser.back`,
            defaultMessage: `Back to avatars`,
            description: `Return from the custom character editor to the avatar chooser`,
          }),
          onClick: c,
          children: (0, X.jsx)(h, {}),
        })),
      (t[21] = p),
      (t[22] = m),
      (t[23] = c),
      (t[24] = N))
    : (N = t[24]);
  let ae;
  t[25] === m
    ? (ae = t[26])
    : ((ae = m.formatMessage(Z.categories)), (t[25] = m), (t[26] = ae));
  let P;
  t[27] !== b || t[28] !== o
    ? ((P = o
        ? [
            {
              key: `pet`,
              name: (0, X.jsx)(f, { ...Z.pet }),
              panelId: `${b}-pet`,
            },
          ]
        : []),
      (t[27] = b),
      (t[28] = o),
      (t[29] = P))
    : (P = t[29]);
  let se;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = (0, X.jsx)(f, { ...Z.shape })), (t[30] = se))
    : (se = t[30]);
  let ce = `${b}-0`,
    F;
  t[31] === ce
    ? (F = t[32])
    : ((F = { key: `0`, name: se, panelId: ce }), (t[31] = ce), (t[32] = F));
  let le;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = (0, X.jsx)(f, { ...Z.eyes })), (t[33] = le))
    : (le = t[33]);
  let I = `${b}-2`,
    R;
  t[34] === I
    ? (R = t[35])
    : ((R = { key: `2`, name: le, panelId: I }), (t[34] = I), (t[35] = R));
  let ue;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, X.jsx)(f, { ...Z.eyewear })), (t[36] = ue))
    : (ue = t[36]);
  let z = `${b}-3`,
    fe;
  t[37] === z
    ? (fe = t[38])
    : ((fe = { key: `3`, name: ue, panelId: z }), (t[37] = z), (t[38] = fe));
  let B;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, X.jsx)(f, { ...Z.accessory })), (t[39] = B))
    : (B = t[39]);
  let V = `${b}-4`,
    H;
  t[40] === V
    ? (H = t[41])
    : ((H = { key: `4`, name: B, panelId: V }), (t[40] = V), (t[41] = H));
  let pe;
  t[42] !== P || t[43] !== F || t[44] !== R || t[45] !== fe || t[46] !== H
    ? ((pe = [...P, F, R, fe, H]),
      (t[42] = P),
      (t[43] = F),
      (t[44] = R),
      (t[45] = fe),
      (t[46] = H),
      (t[47] = pe))
    : (pe = t[47]);
  let me;
  t[48] !== ae || t[49] !== pe || t[50] !== x
    ? ((me = (0, X.jsx)(oe, {
        ariaLabel: ae,
        variant: `text`,
        scrollable: !0,
        tabs: pe,
        selectedKey: x,
        onSelect: ee,
      })),
      (t[48] = ae),
      (t[49] = pe),
      (t[50] = x),
      (t[51] = me))
    : (me = t[51]);
  let U;
  t[52] !== N || t[53] !== me
    ? ((U = (0, X.jsxs)(`div`, {
        className: `flex h-16 shrink-0 items-center gap-3 px-4`,
        children: [N, me],
      })),
      (t[52] = N),
      (t[53] = me),
      (t[54] = U))
    : (U = t[54]);
  let W = `${b}-${x}`,
    he = `${b}-${x}-tab`,
    _e;
  t[55] !== re ||
  t[56] !== k ||
  t[57] !== r ||
  t[58] !== o ||
  t[59] !== a ||
  t[60] !== u ||
  t[61] !== C ||
  t[62] !== ie ||
  t[63] !== D ||
  t[64] !== te ||
  t[65] !== x ||
  t[66] !== g
    ? ((_e =
        x === `pet`
          ? (0, X.jsx)(de, { selectedPet: a, disabled: u, onSelect: o })
          : (0, X.jsx)(ge, {
              variant: `artwork`,
              fillArtwork: C != null,
              disabled: r,
              options: re.map((e) => ({
                id: e.id,
                label: e.title,
                icon: C
                  ? (0, X.jsx)(Me, {
                      thumbnails: g,
                      shape: te,
                      category: C,
                      option: e.id,
                      title: e.title,
                    })
                  : (0, X.jsxs)(`span`, {
                      className: `relative block size-full`,
                      children: [
                        e.thumbnail &&
                          (0, X.jsx)(`span`, {
                            className: `absolute inset-0 bg-text mask-contain mask-center mask-no-repeat`,
                            style: {
                              maskImage: `url("${e.thumbnail}")`,
                              backgroundColor: k,
                            },
                          }),
                        !e.thumbnail &&
                          (0, X.jsx)(`span`, {
                            className: `relative flex size-full items-center justify-center text-xs text-secondary`,
                            children: e.title,
                          }),
                      ],
                    }),
              })),
              selectedId: D,
              onChange: ie,
            })),
      (t[55] = re),
      (t[56] = k),
      (t[57] = r),
      (t[58] = o),
      (t[59] = a),
      (t[60] = u),
      (t[61] = C),
      (t[62] = ie),
      (t[63] = D),
      (t[64] = te),
      (t[65] = x),
      (t[66] = g),
      (t[67] = _e))
    : (_e = t[67]);
  let G;
  t[68] !== W || t[69] !== he || t[70] !== _e || t[71] !== x
    ? ((G = (0, X.jsx)(
        `div`,
        {
          id: W,
          className: `min-h-0 flex-1 overflow-y-auto px-6 pb-4`,
          role: `tabpanel`,
          "aria-labelledby": he,
          tabIndex: 0,
          children: _e,
        },
        x,
      )),
      (t[68] = W),
      (t[69] = he),
      (t[70] = _e),
      (t[71] = x),
      (t[72] = G))
    : (G = t[72]);
  let K;
  t[73] !== w || t[74] !== S || t[75] !== r || t[76] !== m || t[77] !== i
    ? ((K =
        S === L.Shape &&
        w != null &&
        (0, X.jsx)(`div`, {
          className: `shrink-0 px-5 pb-5`,
          children: (0, X.jsx)(`div`, {
            className: `flex items-center justify-between overflow-x-auto rounded-full border border-default bg-surface p-2 shadow-sm`,
            role: `group`,
            "aria-label": m.formatMessage(Z.color),
            children: w[L.Color]?.filter(Be).map(
              (e) =>
                e.color &&
                (0, X.jsx)(
                  ke,
                  {
                    color: e.color,
                    label: e.title,
                    selected: e.selected,
                    disabled: r,
                    onClick: () =>
                      i?.({
                        action: `select`,
                        category: L.Color,
                        value: e.id,
                      }),
                  },
                  e.id,
                ),
            ),
          }),
        })),
      (t[73] = w),
      (t[74] = S),
      (t[75] = r),
      (t[76] = m),
      (t[77] = i),
      (t[78] = K))
    : (K = t[78]);
  let ve;
  t[79] !== S || t[80] !== r || t[81] !== m || t[82] !== i || t[83] !== T
    ? ((ve =
        S === L.Accessory &&
        T?.filter(ze).map((e) =>
          (0, X.jsx)(
            `div`,
            {
              className: `shrink-0 px-5 pb-5`,
              children: (0, X.jsx)(`div`, {
                className: `flex items-center justify-between overflow-x-auto rounded-full border border-default bg-surface p-2 shadow-sm`,
                role: `group`,
                "aria-label": m.formatMessage(Z.accessoryColor),
                children: e.colors?.map((t) =>
                  (0, X.jsx)(
                    ke,
                    {
                      color: t.color,
                      label: t.title,
                      selected: t.id === e.colorOverride,
                      disabled: r,
                      onClick: () =>
                        i?.({ action: `color`, accessory: e.id, value: t.id }),
                    },
                    t.id,
                  ),
                ),
              }),
            },
            e.id,
          ),
        )),
      (t[79] = S),
      (t[80] = r),
      (t[81] = m),
      (t[82] = i),
      (t[83] = T),
      (t[84] = ve))
    : (ve = t[84]);
  let ye;
  return (
    t[85] !== U || t[86] !== G || t[87] !== K || t[88] !== ve
      ? ((ye = (0, X.jsxs)(`div`, {
          className: `flex h-120 min-h-0 flex-col overflow-hidden select-none sm:h-full`,
          children: [U, G, K, ve],
        })),
        (t[85] = U),
        (t[86] = G),
        (t[87] = K),
        (t[88] = ve),
        (t[89] = ye))
      : (ye = t[89]),
    ye
  );
}
function ze(e) {
  return e.selected && e.colors?.length;
}
function Be(e) {
  return e.available;
}
function Ve(e) {
  return e.selected;
}
function He(e) {
  return e.selected;
}
function Ue(e) {
  return e.selected;
}
var We, Y, X, Ge, Z;
function Ke() {
  return (Ke = e(() => {
    ((We = k()),
      (Y = C()),
      m(),
      g(),
      je(),
      te(),
      F(),
      he(),
      z(),
      U(),
      Fe(),
      Le(),
      (X = T()),
      (Ge = {
        [L.Eyes]: `eyes`,
        [L.Eyewear]: `eyewear`,
        [L.Accessory]: `accessory`,
      }),
      (Z = i({
        pet: {
          id: `restricted.characterEditor.pet`,
          defaultMessage: `Pet`,
          description: `Tab for choosing one of your pets as the assistant's appearance`,
        },
        accessoryColor: {
          id: `restricted.characterEditor.accessoryColor`,
          defaultMessage: `Accessory color`,
          description: `Accessible label for color choices for the selected character accessory`,
        },
        categories: {
          id: `restricted.characterEditor.categories`,
          defaultMessage: `Character features`,
          description: `Accessible label for tabs choosing which part of the assistant character to customize`,
        },
        none: {
          id: `restricted.characterEditor.noAccessory`,
          defaultMessage: `None`,
          description: `Choice that removes all accessories from the assistant character`,
        },
        shape: {
          id: `restricted.characterEditor.shape`,
          defaultMessage: `Shape`,
          description: `Label for the assistant character's body shape selector`,
        },
        color: {
          id: `restricted.characterEditor.color`,
          defaultMessage: `Color`,
          description: `Label for the assistant character's body color selector`,
        },
        eyes: {
          id: `restricted.characterEditor.eyes`,
          defaultMessage: `Eyes`,
          description: `Label for the assistant character's eye style selector`,
        },
        eyewear: {
          id: `restricted.characterEditor.eyewear`,
          defaultMessage: `Glasses`,
          description: `Label for the assistant character's eyewear selector`,
        },
        accessory: {
          id: `restricted.characterEditor.accessory`,
          defaultMessage: `Accessories`,
          description: `Label for the assistant character's accessory selector`,
        },
      })));
  }))();
}
function qe(e) {
  let t = (0, Qe.c)(12),
    {
      conversationId: n,
      ref: r,
      onReady: i,
      disabled: a,
      title: o,
      footer: s,
      pet: l,
      onSelectPet: u,
      onCreatePet: d,
    } = e,
    { data: f, isError: p } = ee(c, n),
    m;
  return (
    t[0] !== n ||
    t[1] !== a ||
    t[2] !== s ||
    t[3] !== p ||
    t[4] !== d ||
    t[5] !== i ||
    t[6] !== u ||
    t[7] !== l ||
    t[8] !== f ||
    t[9] !== r ||
    t[10] !== o
      ? ((m = f
          ? (0, $.jsx)(
              Je,
              {
                ref: r,
                profile: f,
                conversationId: n,
                onReady: i,
                disabled: a,
                title: o,
                footer: s,
                pet: l,
                onSelectPet: u,
                onCreatePet: d,
              },
              f.id,
            )
          : (0, $.jsx)(W, {
              title: o,
              footer: s,
              error: p || (f == null && f !== void 0),
              onCreatePet: d,
            })),
        (t[0] = n),
        (t[1] = a),
        (t[2] = s),
        (t[3] = p),
        (t[4] = d),
        (t[5] = i),
        (t[6] = u),
        (t[7] = l),
        (t[8] = f),
        (t[9] = r),
        (t[10] = o),
        (t[11] = m))
      : (m = t[11]),
    m
  );
}
function Je(e) {
  let t = (0, Qe.c)(107),
    {
      profile: n,
      conversationId: r,
      ref: i,
      onReady: o,
      disabled: c,
      title: l,
      footer: d,
      pet: p,
      onSelectPet: m,
      onCreatePet: h,
    } = e,
    g = D(a),
    _ = ne(x),
    [v] = (0, Q.useState)(n),
    y;
  t[0] !== v.avatar_manifest || t[1] !== v.avatar_type
    ? ((y = () =>
        v.avatar_type === `rendered-interactive`
          ? u(v.avatar_manifest)
          : G(`gray`)),
      (t[0] = v.avatar_manifest),
      (t[1] = v.avatar_type),
      (t[2] = y))
    : (y = t[2]);
  let [b] = (0, Q.useState)(y),
    ee;
  t[3] === b
    ? (ee = t[4])
    : ((ee = () => b ?? G(`gray`)), (t[3] = b), (t[4] = ee));
  let [S, C] = (0, Q.useState)(ee),
    [w, T] = (0, Q.useState)(0),
    E = (0, Q.useRef)(null),
    O = (0, Q.useRef)(null),
    k;
  t[5] !== S || t[6] !== g
    ? ((k = () => {
        let e = we(S);
        if ((e.shape !== `circle` || e.eyes !== `none`) && !e.hereCharacter)
          return S;
        let t = g.get(Te);
        return t && u({ schema_version: 1, appearance: t });
      }),
      (t[5] = S),
      (t[6] = g),
      (t[7] = k))
    : (k = t[7]);
  let [A, te] = (0, Q.useState)(k),
    [j, re] = (0, Q.useState)(`chooser`),
    [M, ie] = (0, Q.useState)(null),
    [N, ae] = (0, Q.useState)(!1),
    P = (0, Q.useRef)(b == null),
    oe = (b == null || w > 0) && M == null,
    ce;
  t[8] !== o || t[9] !== w || t[10] !== M
    ? ((ce = () => {
        if (E.current != null && E.current >= w) return;
        E.current = w;
        let e = O.current;
        ((O.current = null),
          M?.dispose(),
          e?.dispose(),
          ie(null),
          te(null),
          re(`chooser`),
          (P.current = !0),
          o(!1),
          w === 0 ? (C(G(`gray`)), T(1)) : ae(!0));
      }),
      (t[8] = o),
      (t[9] = w),
      (t[10] = M),
      (t[11] = ce))
    : (ce = t[11]);
  let F = ce,
    I;
  t[12] !== N || t[13] !== o || t[14] !== F || t[15] !== M
    ? ((I = (e) =>
        M?.subscribe(() => {
          let t = M.getSnapshot();
          if (t.unavailable) {
            F();
            return;
          }
          (o(!t.busy && !N), e());
        }) ?? Xe),
      (t[12] = N),
      (t[13] = o),
      (t[14] = F),
      (t[15] = M),
      (t[16] = I))
    : (I = t[16]);
  let L = I,
    R;
  t[17] === M
    ? (R = t[18])
    : ((R = () => M?.getSnapshot() ?? null), (t[17] = M), (t[18] = R));
  let z = (0, Q.useSyncExternalStore)(L, R, Ze),
    de = z?.busy ?? !1,
    B;
  t[19] === z
    ? (B = t[20])
    : ((B = z && we(z.state)), (t[19] = z), (t[20] = B));
  let V = B,
    H = V?.shape === `circle` && V.eyes === `none`,
    U = V != null && !H && !V.hereCharacter,
    W = oe ? `gray` : null;
  if (H) {
    let e;
    (t[21] === V.color
      ? (e = t[22])
      : ((e =
          ve.safeParse(V.color === `authored` ? `gray` : V.color).data ?? null),
        (t[21] = V.color),
        (t[22] = e)),
      (W = e));
  }
  let he;
  t[23] === g.queryClient
    ? (he = t[24])
    : ((he = () => new be(g.queryClient)),
      (t[23] = g.queryClient),
      (t[24] = he));
  let [ge] = (0, Q.useState)(he),
    { setSelectedAvatarId: K } = ue(),
    ye = (0, Q.useRef)(null),
    xe,
    Se;
  (t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = () => () => {
        ((O.current = null), ye.current?.abort());
      }),
      (xe = []),
      (t[25] = xe),
      (t[26] = Se))
    : ((xe = t[25]), (Se = t[26])),
    (0, Q.useEffect)(Se, xe));
  let Ee, Oe;
  (t[27] === M
    ? ((Ee = t[28]), (Oe = t[29]))
    : ((Ee = () => () => M?.dispose()),
      (Oe = [M]),
      (t[27] = M),
      (t[28] = Ee),
      (t[29] = Oe)),
    (0, Q.useEffect)(Ee, Oe));
  let ke;
  (t[30] !== de ||
  t[31] !== r ||
  t[32] !== A ||
  t[33] !== z ||
  t[34] !== N ||
  t[35] !== U ||
  t[36] !== p ||
  t[37] !== v ||
  t[38] !== ge ||
  t[39] !== g ||
  t[40] !== M ||
  t[41] !== K
    ? ((ke = () => ({
        saveCustom() {
          let e = U && z && !de ? z.state : A;
          e && g.set(Te, we(e));
        },
        save(e) {
          let t = M?.getSnapshot();
          if (p == null && (!M || !t || t.busy || t.unavailable || N))
            return Promise.reject(Error(`Character is not ready`));
          if (!P.current && p == null && e == null) return Promise.resolve();
          let n = new AbortController();
          return (
            (ye.current = n),
            Ce(g, {
              conversationId: r,
              profile: v,
              saver: ge,
              controller: n,
              name: e == null ? void 0 : le(e),
              pet: p,
              client: p == null && P.current ? M?.client : void 0,
              setSelectedAvatarId: K,
            })
              .then(() => {
                let e = U ? t?.state : A;
                e && g.set(Te, we(e));
              })
              .finally(() => {
                ye.current = null;
              })
          );
        },
      })),
      (t[30] = de),
      (t[31] = r),
      (t[32] = A),
      (t[33] = z),
      (t[34] = N),
      (t[35] = U),
      (t[36] = p),
      (t[37] = v),
      (t[38] = ge),
      (t[39] = g),
      (t[40] = M),
      (t[41] = K),
      (t[42] = ke))
    : (ke = t[42]),
    (0, Q.useImperativeHandle)(i, ke));
  let Ae;
  t[43] !== c || t[44] !== N || t[45] !== m || t[46] !== M
    ? ((Ae = function (e) {
        !M ||
          c ||
          N ||
          (e.action !== `quality` && e.action !== `constrained` && m?.(null),
          (P.current = !0),
          M.edit(e));
      }),
      (t[43] = c),
      (t[44] = N),
      (t[45] = m),
      (t[46] = M),
      (t[47] = Ae))
    : (Ae = t[47]);
  let q = Ae,
    je;
  t[48] !== z || t[49] !== U || t[50] !== M?.client
    ? ((je = function () {
        U &&
          z &&
          (te(z.state),
          M?.client
            .request({ action: `custom-thumbnail`, state: z.state })
            .catch(Ye));
      }),
      (t[48] = z),
      (t[49] = U),
      (t[50] = M?.client),
      (t[51] = je))
    : (je = t[51]);
  let Me = je,
    Ne;
  if (de && !N) {
    let e;
    (t[52] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(f, {
          id: `restricted.characterEditor.updating`,
          defaultMessage: `Updating character…`,
          description: `Status while the renderer prepares and applies a selected character appearance`,
        })),
        (t[52] = e))
      : (e = t[52]),
      (Ne = e));
  } else if (M == null && !N && !v.avatar_url && !oe) {
    let e;
    (t[53] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(f, {
          id: `restricted.characterEditor.loading`,
          defaultMessage: `Loading character…`,
          description: `Status while the assistant's character renderer loads`,
        })),
        (t[53] = e))
      : (e = t[53]),
      (Ne = e));
  }
  let Pe = p == null ? Ne : void 0,
    J;
  t[54] === p
    ? (J = t[55])
    : ((J =
        p != null &&
        (0, $.jsx)(`div`, {
          className: `absolute inset-0`,
          children: (0, $.jsx)(pe, { pet: p }),
        })),
      (t[54] = p),
      (t[55] = J));
  let Fe = (p != null || oe) && `opacity-0`,
    Ie;
  t[56] === Fe
    ? (Ie = t[57])
    : ((Ie = s(`absolute top-1/2 left-1/2 size-60 -translate-1/2`, Fe)),
      (t[56] = Fe),
      (t[57] = Ie));
  let Le = p != null,
    ze;
  t[58] !== A ||
  t[59] !== N ||
  t[60] !== S ||
  t[61] !== o ||
  t[62] !== v.avatar_url ||
  t[63] !== F ||
  t[64] !== _ ||
  t[65] !== w
    ? ((ze =
        !N &&
        (0, $.jsx)(
          se,
          {
            state: S,
            reducedMotion: _,
            framing: `activity`,
            renderOffscreen: !0,
            allowDrag: !0,
            fallback: v.avatar_url
              ? (0, $.jsx)(`img`, {
                  className: `block size-full scale-50 object-contain`,
                  src: v.avatar_url,
                  alt: ``,
                })
              : null,
            onFailure: F,
            onReady: (e) => {
              if (E.current != null && E.current >= w) return;
              O.current = e;
              let t = we(S);
              e.request({
                action: `catalog`,
                customState: A ?? void 0,
                savedSelections: [
                  [t.shape],
                  [t.color],
                  [t.eyes],
                  [t.eyewear],
                  t.accessories,
                ],
              })
                .then((t) => {
                  if (O.current === e) {
                    if (!t.preview || t.preview.preparation.failed)
                      throw Error(`Character catalog unavailable`);
                    (ie(new De(e, t.preview)),
                      o(!t.preview.preparation.pending));
                  }
                })
                .catch(() => {
                  O.current === e && F();
                });
            },
          },
          w,
        )),
      (t[58] = A),
      (t[59] = N),
      (t[60] = S),
      (t[61] = o),
      (t[62] = v.avatar_url),
      (t[63] = F),
      (t[64] = _),
      (t[65] = w),
      (t[66] = ze))
    : (ze = t[66]);
  let Be;
  t[67] !== Ie || t[68] !== Le || t[69] !== ze
    ? ((Be = (0, $.jsx)(`div`, { className: Ie, inert: Le, children: ze })),
      (t[67] = Ie),
      (t[68] = Le),
      (t[69] = ze),
      (t[70] = Be))
    : (Be = t[70]);
  let Ve;
  t[71] !== p || t[72] !== oe
    ? ((Ve =
        p == null &&
        oe &&
        (0, $.jsx)(`img`, {
          className: `block size-full object-contain`,
          src: `data:image/svg+xml,%3csvg%20width='1024'%20height='1024'%20viewBox='102%20102%20820%20820'%20fill='%23BAC1D3'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M512%20102C738.437%20102%20922%20285.563%20922%20512C922%20738.437%20738.437%20922%20512%20922C285.563%20922%20102%20738.437%20102%20512C102%20285.563%20285.563%20102%20512%20102ZM512%20349.796C422.417%20349.796%20349.796%20422.417%20349.796%20512C349.796%20601.583%20422.417%20674.204%20512%20674.204C601.583%20674.204%20674.204%20601.583%20674.204%20512C674.204%20422.417%20601.583%20349.796%20512%20349.796Z'/%3e%3c/svg%3e`,
          alt: ``,
        })),
      (t[71] = p),
      (t[72] = oe),
      (t[73] = Ve))
    : (Ve = t[73]);
  let He;
  t[74] !== J || t[75] !== Be || t[76] !== Ve
    ? ((He = (0, $.jsxs)(`div`, {
        className: `relative aspect-square h-30 max-h-full max-w-full`,
        children: [J, Be, Ve],
      })),
      (t[74] = J),
      (t[75] = Be),
      (t[76] = Ve),
      (t[77] = He))
    : (He = t[77]);
  let Ue;
  t[78] !== A ||
  t[79] !== c ||
  t[80] !== z ||
  t[81] !== q ||
  t[82] !== N ||
  t[83] !== U ||
  t[84] !== h ||
  t[85] !== m ||
  t[86] !== p ||
  t[87] !== _ ||
  t[88] !== Me ||
  t[89] !== V?.hereCharacter?.id ||
  t[90] !== W ||
  t[91] !== M ||
  t[92] !== j
    ? ((Ue =
        j === `chooser`
          ? (0, $.jsx)(me, {
              preview: z,
              client: M?.client,
              reducedMotion: _,
              disabled: c || M == null || N,
              selectedTint: p == null ? W : null,
              selectedPreset: p == null ? (V?.hereCharacter?.id ?? null) : null,
              customSelected: p == null && U,
              hasCustomCharacter: A != null,
              onTint: (e) => {
                (Me(), q({ action: `restore`, state: G(e) }));
              },
              onPreset: (e) => {
                (Me(), q({ action: `preset`, value: e }));
              },
              onSelectCustom: () => {
                A != null && q({ action: `restore`, state: A });
              },
              onCustomize: () => {
                (q({ action: `restore`, state: A ?? _e() }), re(`custom`));
              },
              pet: p,
              onSelectPet: (e) => {
                (Me(), m?.(e));
              },
              onCreatePet: h,
              petDisabled: c,
            })
          : (0, $.jsx)(Re, {
              preview: z,
              backDisabled: c,
              disabled: c || M == null || N,
              onEdit: q,
              onBack: () => {
                (Me(), re(`chooser`));
              },
            })),
      (t[78] = A),
      (t[79] = c),
      (t[80] = z),
      (t[81] = q),
      (t[82] = N),
      (t[83] = U),
      (t[84] = h),
      (t[85] = m),
      (t[86] = p),
      (t[87] = _),
      (t[88] = Me),
      (t[89] = V?.hereCharacter?.id),
      (t[90] = W),
      (t[91] = M),
      (t[92] = j),
      (t[93] = Ue))
    : (Ue = t[93]);
  let We;
  t[94] !== z || t[95] !== N || t[96] !== p
    ? ((We =
        p == null &&
        z?.error &&
        !z.unavailable &&
        !N &&
        (0, $.jsx)(`p`, {
          role: `alert`,
          className: `px-6 pb-4 text-sm text-danger`,
          children: (0, $.jsx)(f, {
            id: `restricted.characterEditor.changeRejected`,
            defaultMessage: `That change couldn’t be applied. Your previous appearance is still selected`,
            description: `Error when a character edit is rejected and the native engine preserves or restores the previous appearance`,
          }),
        })),
      (t[94] = z),
      (t[95] = N),
      (t[96] = p),
      (t[97] = We))
    : (We = t[97]);
  let Y;
  t[98] !== Ue || t[99] !== We
    ? ((Y = (0, $.jsxs)(`div`, {
        className: `flex min-h-0 flex-1 flex-col`,
        children: [Ue, We],
      })),
      (t[98] = Ue),
      (t[99] = We),
      (t[100] = Y))
    : (Y = t[100]);
  let X;
  return (
    t[101] !== d ||
    t[102] !== Pe ||
    t[103] !== He ||
    t[104] !== Y ||
    t[105] !== l
      ? ((X = (0, $.jsx)(fe, {
          title: l,
          footer: d,
          loadingLabel: Pe,
          preview: He,
          controls: Y,
        })),
        (t[101] = d),
        (t[102] = Pe),
        (t[103] = He),
        (t[104] = Y),
        (t[105] = l),
        (t[106] = X))
      : (X = t[106]),
    X
  );
}
function Ye() {}
function Xe() {}
function Ze() {
  return null;
}
var Qe, Q, $;
function $e() {
  return ($e = e(() => {
    ((Qe = k()),
      b(),
      E(),
      (Q = C()),
      m(),
      ce(),
      R(),
      V(),
      l(),
      y(),
      ae(),
      M(),
      O(),
      Se(),
      ie(),
      B(),
      K(),
      Ee(),
      H(),
      Oe(),
      Ke(),
      U(),
      ye(),
      xe(),
      ($ = T()));
  }))();
}
$e();
export { qe as CharacterEditor };
//# sourceMappingURL=editor-98a9a024e6f2.js.map
