import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $k as n,
  CEt as r,
  DG as i,
  Din as a,
  Dzt as o,
  EEt as s,
  Ey as c,
  Fy as l,
  GJt as u,
  HMt as d,
  KJt as f,
  MKt as p,
  Mst as m,
  NC as h,
  Nin as g,
  Nst as _,
  Ny as v,
  OG as ee,
  Oin as y,
  PC as b,
  QJt as x,
  Rin as S,
  Ty as C,
  WMt as w,
  XMt as T,
  ZJt as E,
  ZRt as D,
  cC as O,
  cfn as k,
  eA as A,
  eln as j,
  f7t as M,
  gC as N,
  gZt as P,
  jEt as F,
  jOt as I,
  kOt as L,
  m7t as R,
  mC as z,
  oC as te,
  pC as B,
  sfn as V,
  vYt as H,
  y7t as U,
} from "./app-shared-122c56612a72.js";
import {
  GD as W,
  HD as ne,
  Hgt as G,
  Jgt as K,
  Kgt as re,
  Ugt as ie,
  Vgt as ae,
  WD as oe,
  Wgt as se,
  XS as ce,
  ZS as le,
  aO as ue,
  qgt as de,
  sO as fe,
} from "./app-initial-69cd8dbddec5.js";
import { My as pe, Ny as me } from "./app-primary-1a9a7a89414a.js";
var he;
function ge() {
  return (ge = e(() => {
    he = `` + new URL(`appshot-demo-dc57d9bd1938.mp4`, import.meta.url).href;
  }))();
}
function _e() {
  let e = (0, q.c)(46),
    n = R(u),
    r = S(),
    i = U(se),
    { platform: a } = ee(),
    s = I(),
    [c, l] = (0, be.useState)(null),
    { data: d } = U(de),
    f;
  e[0] !== s || e[1] !== n
    ? ((f = {
        mutationFn: ve,
        onSuccess: (e) => {
          (n.query.setData(de, e.state), s(re));
        },
      }),
      (e[0] = s),
      (e[1] = n),
      (e[2] = f))
    : (f = e[2]);
  let p = x(f);
  if (!i || d?.supported === !1) return null;
  let _;
  e[3] !== n || e[4] !== p
    ? ((_ = async function (e, r) {
        l(null);
        try {
          let i = await p.mutateAsync({ hotkey: e });
          if (!i.success) {
            l(i.error);
            return;
          }
          t(n, o, { hotkey: e ?? void 0, enabled: e != null, source: r });
        } catch (e) {
          let t = e;
          l(t instanceof Error ? t.message : String(t));
        }
      }),
      (e[3] = n),
      (e[4] = p),
      (e[5] = _))
    : (_ = e[5]);
  let y = _,
    b = d?.configuredHotkey ?? null,
    C,
    w,
    T,
    E,
    D,
    k,
    A,
    j,
    M,
    N;
  if (
    e[6] !== y ||
    e[7] !== b ||
    e[8] !== c ||
    e[9] !== r ||
    e[10] !== a ||
    e[11] !== p.isPending
  ) {
    let t =
        a === `windows`
          ? [
              { hotkey: `DoubleAlt`, label: r.formatMessage(Y.doubleAlt) },
              { hotkey: `DoubleShift`, label: r.formatMessage(Y.doubleShift) },
            ]
          : xe,
      n = t.find((e) => e.hotkey === b) ?? null,
      i = n?.label ?? (b == null ? null : h(b)),
      o = n?.hotkey ?? null,
      s =
        o == null && c == null
          ? void 0
          : (0, J.jsxs)(`div`, {
              className: `flex flex-col gap-1`,
              children: [
                o == null
                  ? null
                  : (0, J.jsx)(ye, { hotkey: o, isWindows: a === `windows` }),
                c
                  ? (0, J.jsx)(`span`, {
                      className: `text-danger`,
                      children: c,
                    })
                  : null,
              ],
            });
    ((T = v),
      e[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, J.jsx)(g, {
            id: `settings.appshotHotkey.label`,
            defaultMessage: `Hotkey`,
            description: `Label for appshot hotkey setting`,
          })),
          (e[22] = M))
        : (M = e[22]),
      (N = s),
      (w = te),
      (D = `end`),
      (k = `icon`),
      (A = p.isPending),
      (j = (0, J.jsx)(ne, {
        className: `w-max`,
        contentClassName: `flex-none`,
        disabled: p.isPending,
        children:
          i ??
          (0, J.jsx)(g, {
            id: `settings.appshotHotkey.none`,
            defaultMessage: `None`,
            description: `Label for disabling the appshot hotkey`,
          }),
      })),
      (C = O.Section),
      (E = t.map((e) =>
        (0, J.jsx)(
          O.Item,
          {
            rightIconAsset: e.hotkey === n?.hotkey ? m : void 0,
            onSelect: () => {
              (l(null), e.hotkey !== b && y(e.hotkey, `capture`));
            },
            children: e.label,
          },
          e.hotkey,
        ),
      )),
      (e[6] = y),
      (e[7] = b),
      (e[8] = c),
      (e[9] = r),
      (e[10] = a),
      (e[11] = p.isPending),
      (e[12] = C),
      (e[13] = w),
      (e[14] = T),
      (e[15] = E),
      (e[16] = D),
      (e[17] = k),
      (e[18] = A),
      (e[19] = j),
      (e[20] = M),
      (e[21] = N));
  } else
    ((C = e[12]),
      (w = e[13]),
      (T = e[14]),
      (E = e[15]),
      (D = e[16]),
      (k = e[17]),
      (A = e[18]),
      (j = e[19]),
      (M = e[20]),
      (N = e[21]));
  let P = b == null ? m : void 0,
    F;
  e[23] !== y || e[24] !== b
    ? ((F = () => {
        (l(null), b != null && y(null, `disable`));
      }),
      (e[23] = y),
      (e[24] = b),
      (e[25] = F))
    : (F = e[25]);
  let L;
  e[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, J.jsx)(g, {
        id: `settings.appshotHotkey.none`,
        defaultMessage: `None`,
        description: `Label for disabling the appshot hotkey`,
      })),
      (e[26] = L))
    : (L = e[26]);
  let z;
  e[27] !== F || e[28] !== P
    ? ((z = (0, J.jsx)(O.Item, {
        rightIconAsset: P,
        onSelect: F,
        children: L,
      })),
      (e[27] = F),
      (e[28] = P),
      (e[29] = z))
    : (z = e[29]);
  let B;
  e[30] !== C || e[31] !== z || e[32] !== E
    ? ((B = (0, J.jsxs)(C, { children: [E, z] })),
      (e[30] = C),
      (e[31] = z),
      (e[32] = E),
      (e[33] = B))
    : (B = e[33]);
  let V;
  e[34] !== w ||
  e[35] !== B ||
  e[36] !== D ||
  e[37] !== k ||
  e[38] !== A ||
  e[39] !== j
    ? ((V = (0, J.jsx)(w, {
        align: D,
        contentWidth: k,
        disabled: A,
        triggerButton: j,
        children: B,
      })),
      (e[34] = w),
      (e[35] = B),
      (e[36] = D),
      (e[37] = k),
      (e[38] = A),
      (e[39] = j),
      (e[40] = V))
    : (V = e[40]);
  let H;
  return (
    e[41] !== T || e[42] !== V || e[43] !== M || e[44] !== N
      ? ((H = (0, J.jsx)(T, { label: M, description: N, control: V })),
        (e[41] = T),
        (e[42] = V),
        (e[43] = M),
        (e[44] = N),
        (e[45] = H))
      : (H = e[45]),
    H
  );
}
async function ve(e) {
  let { hotkey: t } = e,
    r = n.appshot;
  if (r == null) throw Error(`Appshot hotkeys are unavailable`);
  return r.setHotkey(t);
}
function ye(e) {
  let t = (0, q.c)(5),
    { hotkey: n, isWindows: r } = e;
  switch (n) {
    case `DoubleCommand`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(g, {
              id: `settings.appshotHotkey.description.command`,
              defaultMessage: `Press both ⌘ keys simultaneously`,
              description: `Description shown when the appshot hotkey is both Command keys`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `DoubleOption`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(g, {
              id: `settings.appshotHotkey.description.option`,
              defaultMessage: `Press both ⌥ keys simultaneously`,
              description: `Description shown when the appshot hotkey is both Option keys`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `DoubleShift`: {
      let e;
      return (
        t[2] === r
          ? (e = t[3])
          : ((e = r
              ? (0, J.jsx)(g, {
                  id: `settings.appshotHotkey.description.windowsShift`,
                  defaultMessage: `Press both Shift keys simultaneously`,
                  description: `Description shown when the Windows appshot hotkey is both Shift keys`,
                })
              : (0, J.jsx)(g, {
                  id: `settings.appshotHotkey.description.shift`,
                  defaultMessage: `Press both ⇧ keys simultaneously`,
                  description: `Description shown when the appshot hotkey is both Shift keys`,
                })),
            (t[2] = r),
            (t[3] = e)),
        e
      );
    }
    case `DoubleAlt`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(g, {
              id: `settings.appshotHotkey.description.windowsAlt`,
              defaultMessage: `Press both Alt keys simultaneously`,
              description: `Description shown when the Windows appshot hotkey is both Alt keys`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
  }
}
var q, be, J, xe, Y;
function X() {
  return (X = e(() => {
    ((q = V()),
      p(),
      _(),
      E(),
      M(),
      (be = k()),
      y(),
      ie(),
      K(),
      B(),
      i(),
      b(),
      D(),
      L(),
      A(),
      f(),
      l(),
      W(),
      (J = j()),
      (xe = [
        { hotkey: `DoubleCommand`, label: `⌘ + ⌘` },
        { hotkey: `DoubleOption`, label: `⌥ + ⌥` },
        { hotkey: `DoubleShift`, label: `⇧ + ⇧` },
      ]),
      (Y = a({
        doubleAlt: {
          id: `settings.appshotHotkey.option.windowsAlt`,
          defaultMessage: `Alt + Alt`,
          description: `Label for the Windows appshot shortcut using both Alt keys`,
        },
        doubleShift: {
          id: `settings.appshotHotkey.option.windowsShift`,
          defaultMessage: `Shift + Shift`,
          description: `Label for the Windows appshot shortcut using both Shift keys`,
        },
      })));
  }))();
}
var Z;
function Se() {
  return (Se = e(() => {
    (y(),
      (Z = a({
        capture: {
          id: `settings.appshots.hero.title`,
          defaultMessage: `Take an appshot to show ChatGPT your frontmost window`,
          description: `Explainer heading for Appshots, a Codex feature that captures the frontmost app window and sends its content to a chat`,
        },
        soundEffect: {
          id: `settings.appshots.soundEffect.label`,
          defaultMessage: `Play sound effect`,
          description: `Label for the Appshots sound effect setting row`,
        },
      })));
  }))();
}
function Ce() {
  let e = (0, Q.c)(41),
    t = R(u),
    n = S(),
    r = F(P.destination),
    i = F(P.alwaysSendToMini),
    a = U(se),
    o = T(),
    c = w(`1532120159`),
    { isLoading: l, platform: d } = ee(),
    f;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(g, {
        id: `settings.appshots.destination.automatic`,
        defaultMessage: `Automatic`,
        description: `Option label for choosing the chat that receives an Appshot automatically based on recent chat activity`,
      })),
      (e[0] = f))
    : (f = e[0]);
  let p;
  e[1] === c
    ? (p = e[2])
    : ((p = {
        id: `automatic`,
        label: f,
        description: c
          ? (0, $.jsx)(g, {
              id: `settings.appshots.destination.automatic.description.mini`,
              defaultMessage: `Uses the current chat if used recently, otherwise starts a new chat. In Mini, always starts a new chat`,
              description: `Explains automatic Appshot routing: outside Mini, the floating compact panel, reuse a recently active chat or create a new chat; in Mini, always create a new chat`,
            })
          : (0, $.jsx)(g, {
              id: `settings.appshots.destination.automatic.description`,
              defaultMessage: `Uses the current chat if used recently, otherwise starts a new chat`,
              description: `Explains automatic Appshot routing: reuse a recently active chat or create a new chat`,
            }),
      }),
      (e[1] = c),
      (e[2] = p));
  let h;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = {
        id: `last-chat`,
        label: (0, $.jsx)(g, {
          id: `settings.appshots.destination.lastChat`,
          defaultMessage: `Current chat`,
          description: `Option label for always sending an Appshot to the current chat`,
        }),
        description: (0, $.jsx)(g, {
          id: `settings.appshots.destination.lastChat.description`,
          defaultMessage: `Always use the current chat`,
          description: `Explains that captured Appshot content is always sent to the current chat`,
        }),
      }),
      (e[3] = h))
    : (h = e[3]);
  let _;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = {
        id: `new-chat`,
        label: (0, $.jsx)(g, {
          id: `settings.appshots.destination.newChat`,
          defaultMessage: `New chat`,
          description: `Option label for always creating a new chat to receive an Appshot`,
        }),
        description: (0, $.jsx)(g, {
          id: `settings.appshots.destination.newChat.description`,
          defaultMessage: `Always start a new chat`,
          description: `Explains that capturing an Appshot always creates a new chat for its content`,
        }),
      }),
      (e[4] = _))
    : (_ = e[4]);
  let y;
  e[5] === p ? (y = e[6]) : ((y = [p, h, _]), (e[5] = p), (e[6] = y));
  let b = y,
    x;
  e[7] !== r || e[8] !== b
    ? ((x = b.find((e) => e.id === r) ?? b[0]),
      (e[7] = r),
      (e[8] = b),
      (e[9] = x))
    : (x = e[9]);
  let E = x;
  if (o || l || !a) return null;
  let D;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, $.jsx)(oe, { slug: `appshots` })), (e[10] = D))
    : (D = e[10]);
  let k;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(pe, {
        description: (0, $.jsx)(g, {
          id: `settings.appshots.hero.description`,
          defaultMessage: `Appshots include visual and text content, including text scrolled offscreen`,
          description: `Description for the Appshots settings explainer`,
        }),
        leadingVisual: (0, $.jsx)(ae, { className: `size-8 object-contain` }),
        title: (0, $.jsx)(g, { ...Z.capture }),
      })),
      (e[11] = k))
    : (k = e[11]);
  let A;
  e[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, $.jsx)(_e, {})), (e[12] = A))
    : (A = e[12]);
  let j, M;
  e[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, $.jsx)(g, {
        id: `settings.appshots.destination.label`,
        defaultMessage: `Appshot destination`,
        description: `Label for choosing which Codex chat receives the window content captured by an Appshot`,
      })),
      (j = (0, $.jsx)(g, {
        id: `settings.appshots.destination.description`,
        defaultMessage: `Choose where appshots go when you use the hotkey`,
        description: `Explains that the global Appshot shortcut can send captured window content to the current chat or a new chat`,
      })),
      (e[13] = j),
      (e[14] = M))
    : ((j = e[13]), (M = e[14]));
  let N;
  e[15] === E.label
    ? (N = e[16])
    : ((N = (0, $.jsx)(ne, {
        contentClassName: `truncate`,
        children: E.label,
      })),
      (e[15] = E.label),
      (e[16] = N));
  let I;
  e[17] !== r || e[18] !== b || e[19] !== t
    ? ((I = b.map((e) =>
        (0, $.jsx)(
          O.Item,
          {
            rightIconAsset: e.id === r ? m : void 0,
            subTextAllowWrap: !0,
            onSelect: () => {
              s(t, P.destination, e.id);
            },
            SubText: (0, $.jsx)(`div`, {
              className: `pt-1 text-sm text-secondary`,
              children: e.description,
            }),
            children: (0, $.jsx)(`span`, {
              className: `text-sm`,
              children: e.label,
            }),
          },
          e.id,
        ),
      )),
      (e[17] = r),
      (e[18] = b),
      (e[19] = t),
      (e[20] = I))
    : (I = e[20]);
  let L;
  e[21] !== N || e[22] !== I
    ? ((L = (0, $.jsx)(v, {
        label: M,
        description: j,
        control: (0, $.jsx)(te, {
          align: `end`,
          contentWidth: `panelWide`,
          triggerButton: N,
          children: I,
        }),
      })),
      (e[21] = N),
      (e[22] = I),
      (e[23] = L))
    : (L = e[23]);
  let B;
  e[24] !== i || e[25] !== r || e[26] !== c || e[27] !== d || e[28] !== t
    ? ((B =
        c && d === `macOS`
          ? (0, $.jsx)(v, {
              label: (0, $.jsx)(g, {
                id: `settings.appshots.alwaysSendToMini.label`,
                defaultMessage: `Use Mini when visible`,
                description: `Label for a toggle that sends automatic Appshots to Mini, the floating compact panel, whenever it is visible`,
              }),
              description: (0, $.jsx)(g, {
                id: `settings.appshots.alwaysSendToMini.description`,
                defaultMessage: `When Mini isn’t visible, Appshots follow Automatic routing`,
                description: `Explains that Appshots use Automatic routing when Mini, the floating compact panel, is not visible`,
              }),
              control: (e) =>
                (0, $.jsx)(z, {
                  ...e,
                  checked: i,
                  disabled: r !== `automatic`,
                  onChange: (e) => {
                    s(t, P.alwaysSendToMini, e);
                  },
                }),
            })
          : null),
      (e[24] = i),
      (e[25] = r),
      (e[26] = c),
      (e[27] = d),
      (e[28] = t),
      (e[29] = B))
    : (B = e[29]);
  let V;
  e[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, $.jsx)(we, {})), (e[30] = V))
    : (V = e[30]);
  let H;
  e[31] !== L || e[32] !== B
    ? ((H = (0, $.jsx)(ce, {
        className: `self-start`,
        children: (0, $.jsx)(ce.Content, {
          children: (0, $.jsxs)(C, { children: [A, L, B, V] }),
        }),
      })),
      (e[31] = L),
      (e[32] = B),
      (e[33] = H))
    : (H = e[33]);
  let W;
  e[34] === n
    ? (W = e[35])
    : ((W = n.formatMessage({
        id: `settings.appshots.demoVideo.label`,
        defaultMessage: `Appshots walkthrough video`,
        description: `Accessible label for the Appshots settings walkthrough video`,
      })),
      (e[34] = n),
      (e[35] = W));
  let G;
  e[36] === W
    ? (G = e[37])
    : ((G = (0, $.jsx)(C, {
        className: `w-1/2 justify-self-center lg:w-auto lg:justify-self-stretch`,
        children: (0, $.jsx)(`video`, {
          "aria-label": W,
          autoPlay: !0,
          className: `aspect-[901/1095] w-full bg-surface-secondary/92 object-cover`,
          loop: !0,
          muted: !0,
          playsInline: !0,
          preload: `auto`,
          src: he,
        }),
      })),
      (e[36] = W),
      (e[37] = G));
  let K;
  return (
    e[38] !== H || e[39] !== G
      ? ((K = (0, $.jsx)(ue, {
          title: D,
          children: (0, $.jsxs)(`div`, {
            className: `flex flex-col gap-[var(--padding-panel)]`,
            children: [
              k,
              (0, $.jsxs)(`div`, {
                className: `grid gap-[var(--padding-panel)] lg:grid-cols-2`,
                children: [H, G],
              }),
            ],
          }),
        })),
        (e[38] = H),
        (e[39] = G),
        (e[40] = K))
      : (K = e[40]),
    K
  );
}
function we() {
  let e = (0, Q.c)(9),
    t = R(u),
    n = S(),
    r = F(P.soundEnabled),
    i;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(g, { ...Z.soundEffect })), (e[0] = i))
    : (i = e[0]);
  let a;
  e[1] === n
    ? (a = e[2])
    : ((a = n.formatMessage({
        id: `settings.appshots.soundEffect.ariaLabel`,
        defaultMessage: `Play appshot sound effect`,
        description: `Accessible label for the Appshots sound effect toggle`,
      })),
      (e[1] = n),
      (e[2] = a));
  let o;
  e[3] === t
    ? (o = e[4])
    : ((o = (e) => {
        s(t, P.soundEnabled, e);
      }),
      (e[3] = t),
      (e[4] = o));
  let c;
  return (
    e[5] !== r || e[6] !== a || e[7] !== o
      ? ((c = (0, $.jsx)(v, {
          label: i,
          control: (0, $.jsx)(z, { ariaLabel: a, checked: r, onChange: o }),
        })),
        (e[5] = r),
        (e[6] = a),
        (e[7] = o),
        (e[8] = c))
      : (c = e[8]),
    c
  );
}
var Q, $;
function Te() {
  return (Te = e(() => {
    ((Q = V()),
      _(),
      M(),
      H(),
      y(),
      ie(),
      G(),
      ge(),
      B(),
      me(),
      N(),
      i(),
      f(),
      r(),
      fe(),
      le(),
      l(),
      W(),
      c(),
      d(),
      X(),
      Se(),
      ($ = j()));
  }))();
}
Te();
export { Ce as AppshotsSettings };
//# sourceMappingURL=appshots-settings-7390bd808d3a.js.map
