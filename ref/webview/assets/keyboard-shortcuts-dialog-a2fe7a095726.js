const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-keyboard-shortcuts-dialog-2fb309684f58.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./keyboard-shortcuts-settings-43cf2d8e4f9b.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./gate-c0654fbd7860.js",
      "./command-messages-bf5f2f8006f5.js",
      "./keyboard-shortcuts-search-input-506461fdb127.js",
      "./keyboard-shortcut-command-order-61fd44460f71.js",
      "./settings-row-disclosure-e498c3db5b64.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  ADt as n,
  CE as r,
  DG as i,
  Fy as a,
  GS as o,
  HE as s,
  HMt as c,
  IF as l,
  JS as u,
  KS as d,
  Nin as f,
  OG as p,
  Oin as m,
  PF as h,
  Qun as g,
  RDt as _,
  Rin as v,
  SE as y,
  TDt as ee,
  TE as b,
  US as x,
  VE as S,
  WMt as C,
  YS as w,
  ZS as te,
  _7t as T,
  cfn as E,
  eC as D,
  eln as O,
  f7t as k,
  jy as A,
  sfn as j,
  tC as M,
  wE as N,
  y7t as P,
} from "./app-shared-122c56612a72.js";
import {
  BMt as F,
  FKt as I,
  H2t as ne,
  JAn as L,
  LKt as R,
  UKt as z,
  V2t as re,
  VMt as ie,
  WKt as ae,
  XS as B,
  YAn as oe,
  ZS as se,
  _on as ce,
  aqt as le,
  ejn as V,
  iFn as H,
  ijn as U,
  jKt as W,
  nR as ue,
  njn as de,
  qPn as fe,
  tR as pe,
  tjn as me,
  uqt as he,
  von as ge,
} from "./app-initial-69cd8dbddec5.js";
import { n as _e, t as ve } from "./gate-c0654fbd7860.js";
import { r as ye, t as be } from "./command-messages-bf5f2f8006f5.js";
import {
  n as xe,
  t as Se,
} from "./keyboard-shortcuts-search-input-506461fdb127.js";
import {
  i as Ce,
  n as we,
  r as Te,
  t as Ee,
} from "./keyboard-shortcut-command-order-61fd44460f71.js";
function De({
  keymapState: e,
  registeredCommands: t,
  hasBaseCommandHandler: n,
  isCommandAvailable: r,
  platform: i,
}) {
  return he.filter(le).flatMap((a) => {
    if (!r(a.id)) return [];
    let o = I(a.id, e, i);
    return o.length === 0 ||
      (a.kind === `webview` && !n(a.id) && (t[a.id]?.length ?? 0) === 0)
      ? []
      : [{ command: a, shortcutEntries: o }];
  });
}
function G() {
  return (G = e(() => {
    (z(), R());
  }))();
}
function Oe(e, t) {
  let n = t.trim(),
    r = e.filter(
      (e) =>
        e.id !== `personalitySettings` &&
        (n.length === 0 ||
          [e.id, e.title, e.description].some((e) => ue(e, n) > 0)),
    );
  return K.flatMap((e) => {
    let t = r.filter((t) => t.sectionKey === e);
    return t.length === 0 ? [] : [{ key: e, items: t }];
  });
}
function ke(e) {
  return e.kind === `webview` && e.commandMenuGroupKey != null
    ? e.commandMenuGroupKey
    : `general`;
}
var K;
function q() {
  return (q = e(() => {
    (z(), pe(), (K = [...ae, `general`]));
  }))();
}
function Ae(e) {
  let t = (0, Y.c)(3),
    { onOpenChange: n } = e,
    r = P(ge) === `work`,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = r
          ? (0, Z.jsx)(Q, { onOpenChange: n })
          : (0, Z.jsx)(je, { onOpenChange: n })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function je(e) {
  let t = (0, Y.c)(28),
    { onOpenChange: n } = e,
    r = v(),
    { platform: i } = p(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { name: `browser.in-app` }), (t[0] = a))
    : (a = t[0]);
  let o = T(S, a).isCapable,
    s = P(ee),
    c = P(U),
    u = C(ve),
    d;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { name: `dictation.global` }), (t[1] = d))
    : (d = t[1]);
  let { isCapable: f } = T(S, d),
    m;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { name: `automations.local` }), (t[2] = m))
    : (m = t[2]);
  let h = T(S, m).isCapable,
    g;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = { name: `automations.cloud` }), (t[3] = g))
    : (g = t[3]);
  let y = T(S, g).isCapable,
    b = C(`1372061905`),
    x = P(l),
    w = P(fe),
    E = C(`1532120159`),
    D = ie(),
    O = V(c, `toggleDebugModal`) > 0,
    k = ne(),
    A = P(_),
    j = P(W),
    M;
  t[4] !== O ||
  t[5] !== o ||
  t[6] !== s ||
  t[7] !== u ||
  t[8] !== r ||
  t[9] !== y ||
  t[10] !== f ||
  t[11] !== b ||
  t[12] !== h ||
  t[13] !== E ||
  t[14] !== D ||
  t[15] !== w ||
  t[16] !== x ||
  t[17] !== j ||
  t[18] !== i ||
  t[19] !== k ||
  t[20] !== c ||
  t[21] !== A
    ? ((M =
        j == null
          ? null
          : De({
              keymapState: j,
              registeredCommands: c,
              hasBaseCommandHandler: L,
              isCommandAvailable: (e) =>
                Ce(e, {
                  allowDebugMenu: O,
                  browserEnabled: o,
                  commandAccess: { codexLocal: s, workLocal: A },
                  fileLanguageFeaturesEnabled: u,
                  isAutomationsEnabled: h || y,
                  isGlobalDictationEnabled: f,
                  isHotkeyWindowEnabled: b,
                  isUnifiedTabStripEnabled: x,
                  isSidebarCollapsible: w,
                  isPriorityFilterEnabled: k,
                  isRealtimeVoiceCommandEnabled: D,
                  modeSwitchAvailable: V(c, e) > 0,
                  platform: i,
                }),
              platform: i,
            })
              .sort(Ne)
              .map((e) => {
                let { command: t, shortcutEntries: n } = e,
                  i = be(t, r, me(c, t.id), E, x);
                return {
                  id: t.id,
                  ...i,
                  shortcutLabels: n.map(Me),
                  sectionKey: ke(t),
                };
              })),
      (t[4] = O),
      (t[5] = o),
      (t[6] = s),
      (t[7] = u),
      (t[8] = r),
      (t[9] = y),
      (t[10] = f),
      (t[11] = b),
      (t[12] = h),
      (t[13] = E),
      (t[14] = D),
      (t[15] = w),
      (t[16] = x),
      (t[17] = j),
      (t[18] = i),
      (t[19] = k),
      (t[20] = c),
      (t[21] = A),
      (t[22] = M))
    : (M = t[22]);
  let N = M,
    F;
  t[23] === N
    ? (F = t[24])
    : ((F = (0, Z.jsx)(Pe, { items: N })), (t[23] = N), (t[24] = F));
  let I;
  return (
    t[25] !== n || t[26] !== F
      ? ((I = (0, Z.jsx)(te, {
          open: !0,
          onOpenChange: n,
          size: `wide`,
          children: F,
        })),
        (t[25] = n),
        (t[26] = F),
        (t[27] = I))
      : (I = t[27]),
    I
  );
}
function Me(e) {
  let { label: t } = e;
  return t;
}
function Ne(e, t) {
  return Ee(e.command, t.command);
}
function Pe(e) {
  let t = (0, Y.c)(26),
    { items: n } = e,
    [r, i] = (0, X.useState)(``),
    a,
    s,
    c,
    l,
    u,
    p,
    m,
    h,
    g;
  if (t[0] !== n || t[1] !== r) {
    let e = n == null ? null : Oe(n, r);
    ((s = x),
      (m = `tall`),
      t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, Z.jsx)(o, {
            title: (0, Z.jsx)(D, {
              children: (0, Z.jsx)(f, {
                id: `keyboardShortcutsDialog.title`,
                defaultMessage: `Keyboard shortcuts`,
                description: `Title for the active keyboard shortcuts dialog`,
              }),
            }),
          })),
          (t[11] = h))
        : (h = t[11]),
      (g =
        n == null
          ? null
          : (0, Z.jsx)(d, {
              className: `pb-3`,
              children: (0, Z.jsx)(Se, {
                autoFocus: !0,
                value: r,
                onValueChange: i,
              }),
            })),
      (a = d),
      (c = `min-h-0 flex-1 overflow-y-auto pe-3 pt-0!`),
      t[12] === n
        ? (l = t[13])
        : ((l =
            n == null
              ? (0, Z.jsx)(`div`, {
                  className: `py-1 text-sm text-secondary`,
                  children: (0, Z.jsx)(f, {
                    id: `keyboardShortcutsDialog.loading`,
                    defaultMessage: `Loading shortcuts…`,
                    description: `Loading label while active keyboard shortcuts are being fetched`,
                  }),
                })
              : null),
          (t[12] = n),
          (t[13] = l)),
      (u =
        e?.length === 0
          ? (0, Z.jsx)(`div`, {
              className: `py-1 text-sm text-secondary`,
              children:
                r.trim().length === 0
                  ? (0, Z.jsx)(f, {
                      id: `keyboardShortcutsDialog.empty`,
                      defaultMessage: `No active shortcuts`,
                      description: `Empty state shown when no active shortcuts are available`,
                    })
                  : (0, Z.jsx)(f, {
                      id: `keyboardShortcutsDialog.noMatches`,
                      defaultMessage: `No matching shortcuts`,
                      description: `Empty state shown when active shortcut search has no matches`,
                    }),
            })
          : null),
      (p = e?.map(Fe)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l),
      (t[6] = u),
      (t[7] = p),
      (t[8] = m),
      (t[9] = h),
      (t[10] = g));
  } else
    ((a = t[2]),
      (s = t[3]),
      (c = t[4]),
      (l = t[5]),
      (u = t[6]),
      (p = t[7]),
      (m = t[8]),
      (h = t[9]),
      (g = t[10]));
  let _;
  t[14] !== a || t[15] !== c || t[16] !== l || t[17] !== u || t[18] !== p
    ? ((_ = (0, Z.jsxs)(a, { className: c, children: [l, u, p] })),
      (t[14] = a),
      (t[15] = c),
      (t[16] = l),
      (t[17] = u),
      (t[18] = p),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  return (
    t[20] !== s || t[21] !== m || t[22] !== h || t[23] !== g || t[24] !== _
      ? ((v = (0, Z.jsxs)(s, { size: m, children: [h, g, _] })),
        (t[20] = s),
        (t[21] = m),
        (t[22] = h),
        (t[23] = g),
        (t[24] = _),
        (t[25] = v))
      : (v = t[25]),
    v
  );
}
function Fe(e) {
  return (0, Z.jsxs)(
    B,
    {
      children: [
        (0, Z.jsx)(B.Header, { title: (0, Z.jsx)(Le, { sectionKey: e.key }) }),
        (0, Z.jsx)(B.Content, { children: e.items.map(J) }),
      ],
    },
    e.key,
  );
}
function J(e) {
  return (0, Z.jsx)(
    A,
    {
      compactLabelInset: !1,
      label: e.title,
      variant: `compact`,
      children: (0, Z.jsx)(u, { children: e.shortcutLabels.map(Ie) }),
    },
    e.id,
  );
}
function Ie(e) {
  return (0, Z.jsx)(y, { keysLabel: e }, e);
}
function Le(e) {
  let t = (0, Y.c)(8),
    { sectionKey: n } = e;
  switch (n) {
    case `thread`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(f, {
              id: `keyboardShortcutsDialog.section.thread`,
              defaultMessage: `Chat`,
              description: `Section title for active task keyboard shortcuts`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `navigation`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(f, {
              id: `keyboardShortcutsDialog.section.navigation`,
              defaultMessage: `Navigation`,
              description: `Section title for active navigation keyboard shortcuts`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `panels`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(f, {
              id: `keyboardShortcutsDialog.section.panels`,
              defaultMessage: `Panels`,
              description: `Section title for active panel keyboard shortcuts`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `workspace`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(f, {
              id: `keyboardShortcutsDialog.section.workspace`,
              defaultMessage: `Project`,
              description: `Section title for active project keyboard shortcuts`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `skills`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(f, {
              id: `keyboardShortcutsDialog.section.skills`,
              defaultMessage: `Skills`,
              description: `Section title for active skill keyboard shortcuts`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `configure`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(f, {
              id: `keyboardShortcutsDialog.section.configure`,
              defaultMessage: `Configure`,
              description: `Section title for active configuration keyboard shortcuts`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `app`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(f, {
              id: `keyboardShortcutsDialog.section.app`,
              defaultMessage: `App`,
              description: `Section title for active app keyboard shortcuts`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `general`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(f, {
              id: `keyboardShortcutsDialog.section.general`,
              defaultMessage: `General`,
              description: `Section title for general active keyboard shortcuts`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
  }
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = j()),
      k(),
      (X = E()),
      m(),
      s(),
      H(),
      n(),
      G(),
      R(),
      de(),
      ye(),
      oe(),
      M(),
      w(),
      r(),
      N(),
      i(),
      Te(),
      we(),
      F(),
      _e(),
      se(),
      a(),
      re(),
      ce(),
      c(),
      h(),
      q(),
      xe(),
      (Z = O()),
      t(),
      (Q = b(
        async () =>
          (
            await g(
              async () => {
                let { ChatGptKeyboardShortcutsDialog: e } = await import(
                  `./chatgpt-keyboard-shortcuts-dialog-2fb309684f58.js`
                );
                return { ChatGptKeyboardShortcutsDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
              import.meta.url,
            )
          ).ChatGptKeyboardShortcutsDialog,
      )));
  }))();
}
$();
export { Ae as KeyboardShortcutsDialog };
//# sourceMappingURL=keyboard-shortcuts-dialog-a2fe7a095726.js.map
