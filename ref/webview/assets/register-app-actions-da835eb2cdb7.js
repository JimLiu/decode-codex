const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = ["./cannon-83a86e614bd8.js", "./rolldown-runtime-2d059c5e81f4.js"]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Bqt as n,
  C$ as r,
  CEt as i,
  COt as a,
  E$ as o,
  EOt as s,
  F$ as c,
  GI as ee,
  Gqt as l,
  HE as u,
  Hdn as d,
  Hqt as f,
  Iqt as te,
  Jqt as p,
  KI as m,
  KNt as ne,
  Kqt as h,
  Ldn as re,
  Lqt as g,
  MOt as ie,
  NEt as ae,
  NOt as oe,
  Ndn as _,
  O5t as se,
  Odn as ce,
  P$ as le,
  Qqt as v,
  Qun as ue,
  Rdn as y,
  Rqt as b,
  T$ as x,
  Tdn as S,
  U6t as de,
  Uqt as fe,
  VE as pe,
  Vqt as C,
  Wqt as w,
  XA as me,
  Xqt as he,
  Yqt as T,
  ZA as ge,
  Zqt as _e,
  _dn as E,
  dDt as ve,
  nJt as ye,
  ndn as D,
  nfn as be,
  pDt as xe,
  qI as Se,
  qqt as Ce,
  tJt as O,
  tdn as k,
  udn as A,
  vYt as j,
  wEt as M,
  y$ as we,
  yZt as N,
  zqt as P,
} from "./app-shared-122c56612a72.js";
import {
  ALn as Te,
  Cut as F,
  Dft as Ee,
  Dhn as De,
  EFn as Oe,
  Eft as ke,
  Ehn as Ae,
  GPn as je,
  Gin as Me,
  Gut as Ne,
  HPn as Pe,
  Hft as Fe,
  Hin as Ie,
  Jft as I,
  KPn as Le,
  Lft as Re,
  Put as ze,
  Uft as Be,
  XPn as Ve,
  Zft as He,
  _Ln as L,
  _Ut as Ue,
  apt as R,
  ban as z,
  blt as We,
  but as Ge,
  clt as Ke,
  eFn as qe,
  gUt as B,
  gan as Je,
  glt as Ye,
  iFn as Xe,
  ipt as Ze,
  jut as Qe,
  kut as $e,
  non as et,
  pan as tt,
  qft as nt,
  qut as V,
  ron as rt,
  sLn as H,
  slt as it,
  tpt as at,
  vLn as U,
  wFn as ot,
  wft as W,
  xut as st,
  zft as ct,
} from "./app-initial-69cd8dbddec5.js";
import { ag as lt, ig as ut } from "./app-primary-1a9a7a89414a.js";
var G, dt;
function ft() {
  return (ft = e(() => {
    (j(),
      A(),
      i(),
      (G = y({ type: _(`app.appearance.get`) })),
      (dt = R({
        schema: G,
        run: async () => {
          let [e, t, n, r, i] = await Promise.all([
            M(N.theme),
            M(N.lightCodeThemeId),
            M(N.darkCodeThemeId),
            M(N.lightChromeTheme),
            M(N.darkChromeTheme),
          ]);
          return {
            schemaVersion: 1,
            mode: e,
            themes: {
              light: { codeThemeId: t, chromeTheme: r },
              dark: { codeThemeId: n, chromeTheme: i },
            },
          };
        },
      })));
  }))();
}
var pt, mt;
function ht() {
  return (ht = e(() => {
    (A(),
      I(),
      (pt = y({ type: _(`app.appearance.get_available_themes`) })),
      (mt = R({
        schema: pt,
        run: () => ({
          schemaVersion: 1,
          themes: He().map((e) => ({
            id: e.id,
            label: e.label,
            supportsDark: e.registrationByVariant.dark != null,
            supportsLight: e.registrationByVariant.light != null,
          })),
        }),
      })));
  }))();
}
async function K(e, t, n, r) {
  let i = a(`get-settings`),
    o = e.queryClient?.getQueryData(i),
    s = r?.optimistic ?? !0;
  s &&
    e.queryClient?.setQueryData(i, {
      ...o,
      values: { ...o?.values, [t.key]: n },
    });
  try {
    (await ae(t, n),
      s ||
        e.queryClient?.setQueryData(i, {
          ...o,
          values: { ...o?.values, [t.key]: n },
        }));
  } catch (t) {
    throw (o != null && e.queryClient?.setQueryData(i, o), t);
  } finally {
    (await e.queryClient?.invalidateQueries({ queryKey: i }), ie(i));
  }
}
function q() {
  return (q = e(() => {
    (oe(), i(), s());
  }))();
}
var gt, _t;
function vt() {
  return (vt = e(() => {
    (j(),
      A(),
      q(),
      (gt = y({
        type: _(`app.appearance.set_mode`),
        mode: E([`light`, `dark`, `system`]),
      })),
      (_t = R({
        schema: gt,
        run: async ({ mode: e }, t) => (
          await K(t, N.theme, e, { optimistic: !1 }),
          { schemaVersion: 1, mode: e }
        ),
      })));
  }))();
}
async function yt(e, t, n) {
  let { chromeThemeSetting: r, codeThemeSetting: i } = xt(t),
    a = Fe(await M(r), t);
  if (n.kind === `custom`) {
    let t = bt(a, n.patch);
    return (await K(e, r, t), t);
  }
  let o = await nt(n.themeId, t),
    s = {
      ...a,
      ...o,
      fonts: { ...a.fonts, ...o.fonts },
      semanticColors: { ...a.semanticColors, ...o.semanticColors },
    };
  return (await Promise.all([K(e, i, n.themeId), K(e, r, s)]), s);
}
function bt(e, t) {
  return {
    ...e,
    ...t,
    accentSource:
      t.accentSource ?? (t.accent == null ? e.accentSource : `custom`),
    fonts:
      t.fonts == null
        ? e.fonts
        : {
            ...e.fonts,
            ...t.fonts,
            contentFace:
              t.fonts.content === void 0 ? e.fonts.contentFace : void 0,
          },
    semanticColors:
      t.semanticColors == null
        ? e.semanticColors
        : { ...e.semanticColors, ...t.semanticColors },
  };
}
function xt(e) {
  return e === `light`
    ? {
        chromeThemeSetting: N.lightChromeTheme,
        codeThemeSetting: N.lightCodeThemeId,
      }
    : {
        chromeThemeSetting: N.darkChromeTheme,
        codeThemeSetting: N.darkCodeThemeId,
      };
}
var J, St, Ct, wt, Tt, Et;
function Dt() {
  return (Dt = e(() => {
    (j(),
      A(),
      i(),
      Be(),
      I(),
      q(),
      (J = d().regex(/^#[0-9a-fA-F]{6}$/)),
      (St = y({
        code: d().nullable().optional(),
        content: d().nullable().optional(),
        ui: d().nullable().optional(),
      })),
      (Ct = y({ diffAdded: J, diffRemoved: J, skill: J })),
      (wt = y({
        accent: J.optional(),
        accentSource: E([`chatgpt`, `custom`]).optional(),
        contrast: re().int().min(0).max(100).optional(),
        fonts: St.optional(),
        ink: J.optional(),
        opaqueWindows: S().optional(),
        semanticColors: Ct.partial().optional(),
        surface: J.optional(),
      })),
      (Tt = y({
        type: _(`app.appearance.set_theme`),
        theme: ce(`kind`, [
          y({
            kind: _(`preset`),
            themeId: d().refine(at, `Invalid code theme id`),
          }),
          y({ kind: _(`custom`), patch: wt }),
        ]),
        variant: E([`light`, `dark`, `both`]).default(`both`),
      })),
      (Et = R({
        schema: Tt,
        run: async ({ theme: e, variant: t }, n) => {
          let r = [],
            i = { schemaVersion: 1, theme: e, updated: r };
          if (t === `light` || t === `both`) {
            let t = await yt(n, `light`, e);
            (r.push(`light`), (i.appearanceLightChromeTheme = t));
          }
          if (t === `dark` || t === `both`) {
            let t = await yt(n, `dark`, e);
            (r.push(`dark`), (i.appearanceDarkChromeTheme = t));
          }
          return ((i.updated = r), i);
        },
      })));
  }))();
}
function Y(e) {
  if (e.scope == null) throw Error(`App action requires a route scope`);
  return e.scope;
}
function Ot(e) {
  switch (e.routeKind) {
    case `local-thread`:
    case `remote-thread`:
    case `chatgpt-thread`:
    case `client-local-thread`:
      return !0;
    case `home`:
    case `new-thread-panel`:
    case `other`:
      return !1;
  }
}
function kt(e) {
  switch (e.value.routeKind) {
    case `local-thread`:
      return {
        id: e.value.conversationId,
        kind: `local`,
        hostId: e.get(me, e.value.conversationId) ?? `local`,
        title: e.get(De, e.value.conversationId),
      };
    case `remote-thread`:
      return { id: e.value.taskId, kind: `remote`, title: null };
    case `chatgpt-thread`:
      return { id: e.value.conversationId, kind: `chatgpt`, title: null };
    case `client-local-thread`:
    case `home`:
    case `new-thread-panel`:
    case `other`:
      return null;
  }
}
function At(e) {
  switch (e.routeKind) {
    case `home`:
    case `new-thread-panel`:
    case `other`:
      return {
        kind: e.routeKind,
        pathname: e.pathname,
        routeTemplate: e.routeTemplate,
      };
    case `local-thread`:
      return {
        kind: e.routeKind,
        pathname: e.pathname,
        routeTemplate: e.routeTemplate,
        threadId: e.conversationId,
      };
    case `client-local-thread`:
      return {
        kind: e.routeKind,
        pathname: e.pathname,
        routeTemplate: e.routeTemplate,
        threadId: e.clientThreadId,
      };
    case `remote-thread`:
      return {
        kind: e.routeKind,
        pathname: e.pathname,
        routeTemplate: e.routeTemplate,
        taskId: e.taskId,
      };
    case `chatgpt-thread`:
      return {
        kind: e.routeKind,
        pathname: e.pathname,
        routeTemplate: e.routeTemplate,
        threadId: e.conversationId,
      };
  }
}
function jt(e, t, n, r, i) {
  let a = t == null ? [] : Re(e),
    o = t == null ? null : ut(e.get(H), { bottom: n, right: r }),
    s = o == null ? null : (a.find((e) => e.browserTabId === o) ?? null),
    c = t == null || o == null ? null : B.getSnapshot(t, o);
  return {
    canGoBack: c?.canGoBack ?? !1,
    canGoForward: c?.canGoForward ?? !1,
    fullscreen: s?.target === `right` && i,
    isLoading: c?.isLoading ?? !1,
    open: s != null,
    tabs: Mt(
      t,
      a.map((e) => e.browserTabId),
      o,
    ),
    title: c?.title ?? null,
    url: c?.url ?? null,
  };
}
function Mt(e, t, n) {
  if (e == null) return [];
  let r = B.getBrowserUseBrowserTabIds(e),
    i = [...t, ...r],
    a = new Set(r),
    o = new Set();
  return i.flatMap((t) => {
    if (o.has(t)) return [];
    o.add(t);
    let r = B.getSnapshot(e, t);
    return [
      {
        active: t === n,
        browserTabId: t,
        isBrowserUseActive: B.isBrowserUseActive(e, t),
        isBrowserUseManaged: a.has(t),
        isLoading: r?.isLoading ?? !1,
        title: r?.title ?? null,
        url: r?.url ?? null,
      },
    ];
  });
}
function X(e) {
  return e == null
    ? { present: !1 }
    : {
        present: !0,
        scrollTop: Math.round(e.scrollTop),
        scrollHeight: Math.round(e.scrollHeight),
        clientHeight: Math.round(e.clientHeight),
      };
}
function Nt() {
  return Array.from(document.querySelectorAll(ye)).map((e, t) => Pt(e, t));
}
function Pt(e, t) {
  let n = Rt(e);
  return e.matches(O.sidebarSection)
    ? {
        type: `section`,
        index: t,
        heading: e.dataset.appActionSidebarSectionHeading ?? ``,
        collapsed: e.dataset.appActionSidebarSectionCollapsed === `true`,
        visibility: n,
      }
    : e.matches(O.sidebarProjectRow)
      ? {
          type: `project`,
          index: t,
          projectId: e.dataset.appActionSidebarProjectId ?? ``,
          label: e.dataset.appActionSidebarProjectLabel ?? ``,
          collapsed: e.dataset.appActionSidebarProjectCollapsed === `true`,
          visibility: n,
        }
      : {
          type: `thread`,
          index: t,
          active: e.dataset.appActionSidebarThreadActive === `true`,
          hostId: e.dataset.appActionSidebarThreadHostId || null,
          id: e.dataset.appActionSidebarThreadId ?? ``,
          kind: e.dataset.appActionSidebarThreadKind ?? ``,
          pinned: e.dataset.appActionSidebarThreadPinned === `true`,
          title: e.dataset.appActionSidebarThreadTitle ?? ``,
          visibility: n,
        };
}
function Ft(e) {
  let t = Lt(),
    n = new Set(e.get(V).map((e) => e.path));
  return [
    ...e.get(V).map((e) => ({
      path: e.path,
      additions: e.summary?.additions ?? e.diff?.additions ?? 0,
      deletions: e.summary?.deletions ?? e.diff?.deletions ?? 0,
      ...It(t.get(e.path)),
    })),
    ...Array.from(t.entries()).flatMap(([e, t]) =>
      n.has(e) ? [] : [{ path: e, additions: null, deletions: null, ...It(t) }],
    ),
  ].map((e, t) => ({ index: t, ...e }));
}
function It(e) {
  let t = e?.querySelector(O.reviewFileToggle);
  return {
    expanded:
      t == null ? null : t.dataset.appActionReviewFileExpanded === `true`,
    visibility: e == null ? `not_mounted` : Rt(e),
  };
}
function Lt() {
  let e = b(O.reviewFile);
  return new Map(
    e.flatMap((e) => {
      let t = e.dataset.reviewPath;
      return t == null ? [] : [[t, e]];
    }),
  );
}
function Rt(e) {
  let t = e.getBoundingClientRect();
  return t.bottom <= 0 ||
    t.right <= 0 ||
    t.top >= window.innerHeight ||
    t.left >= window.innerWidth
    ? `offscreen`
    : `visible`;
}
var zt, Bt;
function Vt() {
  return (Vt = e(() => {
    (A(),
      ge(),
      L(),
      Je(),
      Xe(),
      Ue(),
      ct(),
      r(),
      lt(),
      Ae(),
      W(),
      Ne(),
      le(),
      ne(),
      F(),
      Me(),
      rt(),
      o(),
      l(),
      (zt = y({ type: _(`app.get_summary`) })),
      (Bt = R({
        schema: zt,
        run: (e, t) => {
          let n = Y(t),
            r = n.get(c),
            i = n.get(Ve),
            a = !r && n.get(je),
            o = n.get(Le),
            s = a && o ? n.get(z.activeTab$) : null,
            ee = r ? [] : n.get(z.tabs$),
            l = !r && n.get(Pe) ? n.get(tt.activeTab$) : null,
            u = s?.tabId ?? null,
            d = null;
          u === x.DIFF ? (d = `right`) : l?.tabId === x.DIFF && (d = `bottom`);
          let f = d != null,
            p = !r && n.get(U),
            m = r
              ? null
              : Ie(n.get(H), { bottom: n.get($e), right: n.get(Qe) });
          return {
            schemaVersion: 1,
            window: {
              windowId: te,
              route: At(n.value),
              thread: kt(n),
              panels: {
                browser: jt(n, !r && Ot(n.value) ? we(n) : null, l, s, p),
                sidebar: { open: i },
                review: {
                  open: f,
                  placement: d,
                  fullscreen: d === `right` && p,
                  fileTreeOpen: f && n.get(qe),
                  view: n.get(ke),
                },
                terminal: { open: m != null, placement: m },
                rightPanel: {
                  fullscreen: p,
                  kind: u,
                  open: a,
                  tabs: ee.map((e) => ({
                    focused: e.tabId === s?.tabId,
                    type: et(e),
                  })),
                },
              },
              ...(i
                ? {
                    sidebar: {
                      viewport: X(document.querySelector(O.sidebarScroll)),
                      rows: Nt(),
                    },
                  }
                : {}),
              ...(f
                ? {
                    review: {
                      viewport: X(b(O.reviewScroll)[0] ?? null),
                      files: Ft(n),
                    },
                  }
                : {}),
              ...(Ot(n.value) ? { timeline: X(w()) } : {}),
            },
          };
        },
      })));
  }))();
}
function Ht(e) {
  return R({ schema: Wt, run: ({ action: t }) => Ut(e(), t) });
}
function Ut(e, t, n = Gt) {
  return {
    schemaVersion: 1,
    prompt: n,
    actions: e
      .filter((e) => t == null || e.type === t)
      .map((e) => ({
        type: e.type,
        jsonSchema: JSON.stringify(be(e.schema), null, 2),
      })),
  };
}
var Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    (A(),
      (Wt = y({ type: _(`app.help`), action: d().optional() })),
      (Gt = `You can inspect or operate the Codex desktop app itself by calling this dynamic tool with exactly one JSON action payload.

Use this dynamic tool only for Codex Desktop UI state and actions, such as windows, sidebars, review panels, appearance, and Codex settings. It can show workspace files, browser tabs, terminals, and reviews inside Codex with windows.tabs.open. Use the relevant browser, shell, or file tool to inspect or interact with their contents.

Use {"type":"app.get_summary"} before acting on anything that depends on the visible UI, such as "my first pinned thread", "the second project", "the visible review file", or current panel state. The summary returns stable references such as thread ids, project ids, file paths, panel open state, and scroll positions. Use those references exactly in follow-up actions.

Use {"type":"app.help","action":"windows.show_thread"} to inspect one action, or {"type":"app.help"} to inspect every registered action schema.

The current implementation targets the active primary app window. Use "current" for windowId.

Common workflow examples:
- Read the current appearance mode, preset ids, and custom chrome colors with app.appearance.get.
- Switch app appearance mode with app.appearance.set_mode and {"mode":"light"}, {"mode":"dark"}, or {"mode":"system"}.
- Pick a code theme preset with app.appearance.set_theme and {"variant":"light","theme":{"kind":"preset","themeId":"monokai"}}.
- Adjust custom chrome theme colors with app.appearance.set_theme and {"variant":"dark","theme":{"kind":"custom","patch":{"accent":"#ff8800"}}}.
- Get available theme ids with app.appearance.get_available_themes.
- Open a review file: call app.get_summary while the review panel is open, choose a file path from window.review.files, then call windows.review.scroll_to_file or windows.review.file_set_expanded.
- Scroll Codex UI surfaces: use the relevant windows.sidebar.scroll, windows.review.scroll, or windows.timeline.scroll action with a pixels, pages, or edge scroll object. Use the dedicated browser-use tool for browser navigation and page scrolling.

- Go to the first pinned thread: call app.get_summary, find the first row in window.sidebar.rows with type "thread" and pinned true, then call windows.show_thread with that row's id as threadId.
- Go home: call windows.show_home.
- Toggle panels: call windows.sidebar.toggle, windows.terminal.toggle, or windows.review.toggle.
- Show a workspace file, browser tab, terminal, or review in a Codex panel with windows.tabs.open.

Prefer the smallest action that directly satisfies the user request.`));
  }))();
}
var qt;
function Jt() {
  return (Jt = e(() => {
    (st(),
      A(),
      u(),
      l(),
      t(),
      (qt = R({
        schema: Ge.extend({ type: _(`windows.fire_confetti`), windowId: g }),
        run: async ({ emojis: e }, t) => {
          let n = Y(t);
          if (!n.get(pe, { name: `toys.confetti` }).isCapable)
            return { fired: !1, reason: `disabled` };
          let { fireConfettiCannon: r } = await ue(
            async () => {
              let { fireConfettiCannon: e } = await import(
                `./cannon-83a86e614bd8.js`
              );
              return { fireConfettiCannon: e };
            },
            __vite__mapDeps([0, 1]),
            import.meta.url,
          );
          return n.get(pe, { name: `toys.confetti` }).isCapable
            ? r({ emojis: e })
            : { fired: !1, reason: `disabled` };
        },
      })));
  }))();
}
var Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    (A(),
      k(),
      l(),
      (Yt = y({ type: _(`windows.nav.back`), windowId: g })),
      (Xt = R({
        schema: Yt,
        run: () => {
          D.dispatchHostMessage({ type: `navigate-back` });
        },
      })));
  }))();
}
var Qt, $t;
function en() {
  return (en = e(() => {
    (A(),
      k(),
      l(),
      (Qt = y({ type: _(`windows.nav.forward`), windowId: g })),
      ($t = R({
        schema: Qt,
        run: () => {
          D.dispatchHostMessage({ type: `navigate-forward` });
        },
      })));
  }))();
}
var tn, nn;
function rn() {
  return (rn = e(() => {
    (A(),
      l(),
      (tn = y({ type: _(`windows.review.collapse_all`), windowId: g })),
      (nn = R({
        schema: tn,
        run: () => {
          window.dispatchEvent(
            new CustomEvent(`wham-toggle-all-diffs`, {
              detail: { open: !1, scope: `review` },
            }),
          );
        },
      })));
  }))();
}
var an, on;
function sn() {
  return (sn = e(() => {
    (A(),
      l(),
      (an = y({ type: _(`windows.review.expand_all`), windowId: g })),
      (on = R({
        schema: an,
        run: () => {
          window.dispatchEvent(
            new CustomEvent(`wham-toggle-all-diffs`, {
              detail: { open: !0, scope: `review` },
            }),
          );
        },
      })));
  }))();
}
var cn, ln;
function un() {
  return (un = e(() => {
    (A(),
      l(),
      (cn = y({
        type: _(`windows.review.file_set_expanded`),
        windowId: g,
        path: d(),
        expanded: S(),
      })),
      (ln = R({
        schema: cn,
        run: ({ path: e, expanded: t }) => {
          let r = n(e).querySelector(O.reviewFileToggle);
          if (r == null) throw Error(`Missing review file toggle: ${e}`);
          r.dataset.appActionReviewFileExpanded !== String(t) && r.click();
        },
      })));
  }))();
}
var dn, fn;
function pn() {
  return (pn = e(() => {
    (A(),
      l(),
      (dn = y({ type: _(`windows.review.scroll`), windowId: g, scroll: v })),
      (fn = R({
        schema: dn,
        run: ({ scroll: e }) => {
          h(P(O.reviewScroll), e);
        },
      })));
  }))();
}
function mn(e) {
  switch (e) {
    case `top`:
      return `start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `end`;
  }
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    (A(),
      Ye(),
      l(),
      (hn = y({
        type: _(`windows.review.scroll_to_file`),
        windowId: g,
        path: d(),
        align: E([`top`, `center`, `bottom`]).optional(),
      })),
      (gn = R({
        schema: hn,
        run: ({ path: e, align: t }, r) => {
          let i = n(e);
          (We(Y(r), i.dataset.reviewPath ?? e),
            i.scrollIntoView({ block: mn(t ?? `top`), behavior: `auto` }));
        },
      })));
  }))();
}
var vn, yn;
function bn() {
  return (bn = e(() => {
    (A(),
      L(),
      ot(),
      l(),
      (vn = y({
        type: _(`windows.review.set_fullscreen`),
        windowId: g,
        fullscreen: S(),
      })),
      (yn = R({
        schema: vn,
        run: ({ fullscreen: e }, t) => {
          let n = Y(t);
          n.get(Oe) && (n.set(Te, e ? `full` : `split`), n.set(U, e));
        },
      })));
  }))();
}
var xn, Sn;
function Cn() {
  return (Cn = e(() => {
    (A(),
      W(),
      l(),
      (xn = y({
        type: _(`windows.review.set_view`),
        windowId: g,
        view: E([`turn`, `branch`, `unstaged`, `staged`]),
      })),
      (Sn = R({
        schema: xn,
        run: ({ view: e }, t) => {
          Ee(Y(t), e === `turn` ? `last-turn` : e);
        },
      })));
  }))();
}
var wn, Tn;
function En() {
  return (En = e(() => {
    (A(),
      k(),
      l(),
      (wn = y({ type: _(`windows.review.toggle`), windowId: g })),
      (Tn = R({
        schema: wn,
        run: () => {
          D.dispatchHostMessage({ type: `toggle-diff-panel` });
        },
      })));
  }))();
}
var Dn, On;
function kn() {
  return (kn = e(() => {
    (A(),
      k(),
      l(),
      (Dn = y({ type: _(`windows.show_home`), windowId: g })),
      (On = R({
        schema: Dn,
        run: () => {
          D.dispatchHostMessage({ type: `new-chat` });
        },
      })));
  }))();
}
function An(e) {
  let t = Se(e);
  return t == null ? de(se(e)) : ee(t.key);
}
var jn, Mn;
function Nn() {
  return (Nn = e(() => {
    (j(),
      A(),
      xe(),
      k(),
      m(),
      l(),
      (jn = y({
        type: _(`windows.show_thread`),
        windowId: g,
        threadId: d(),
        kind: E([`chatgpt`, `codex`]).optional(),
      })),
      (Mn = R({
        schema: jn,
        run: ({ kind: e, threadId: t }) => {
          D.dispatchHostMessage({
            type: `navigate-to-route`,
            path: e === `chatgpt` ? ve(t) : An(t),
          });
        },
      })));
  }))();
}
var Pn, Fn;
function In() {
  return (In = e(() => {
    (A(),
      l(),
      (Pn = y({
        type: _(`windows.sidebar.project_set_collapsed`),
        windowId: g,
        project: T,
        collapsed: S(),
      })),
      (Fn = R({
        schema: Pn,
        run: ({ project: e, collapsed: t }) => {
          let n = C(e);
          n.dataset.appActionSidebarProjectCollapsed !== String(t) && n.click();
        },
      })));
  }))();
}
var Ln, Rn;
function zn() {
  return (zn = e(() => {
    (A(),
      l(),
      (Ln = y({
        type: _(`windows.sidebar.project_set_show_all`),
        windowId: g,
        project: T,
        showAll: S(),
      })),
      (Rn = R({
        schema: Ln,
        run: ({ project: e, showAll: t }) => {
          let n = C(e);
          if (n.dataset.appActionSidebarProjectCollapsed === `true` && !t)
            return;
          let r = n.dataset.appActionSidebarProjectId;
          if (r == null) throw Error(`Missing sidebar project id`);
          let i = P(f(r));
          if (i.dataset.appActionSidebarProjectShowAll === String(t)) return;
          let a = i.querySelector(O.sidebarProjectShowAllToggle);
          if (a == null)
            throw Error(`Missing sidebar project show more toggle: ${r}`);
          a.click();
        },
      })));
  }))();
}
var Bn, Vn;
function Hn() {
  return (Hn = e(() => {
    (A(),
      l(),
      (Bn = y({ type: _(`windows.sidebar.scroll`), windowId: g, scroll: v })),
      (Vn = R({
        schema: Bn,
        run: ({ scroll: e }) => {
          h(P(O.sidebarScroll), e);
        },
      })));
  }))();
}
var Un, Wn;
function Gn() {
  return (Gn = e(() => {
    (A(),
      l(),
      (Un = y({
        type: _(`windows.sidebar.section_set_collapsed`),
        windowId: g,
        section: he,
        collapsed: S(),
      })),
      (Wn = R({
        schema: Un,
        run: ({ section: e, collapsed: t }) => {
          let n = fe(e);
          if (n.dataset.appActionSidebarSectionCollapsed === String(t)) return;
          let r = n.querySelector(O.sidebarSectionToggle);
          if (r == null)
            throw Error(`Sidebar section does not have a collapse toggle`);
          r.click();
        },
      })));
  }))();
}
var Kn, qn;
function Jn() {
  return (Jn = e(() => {
    (A(),
      l(),
      (Kn = y({
        type: _(`windows.sidebar.select_project`),
        windowId: g,
        project: T,
      })),
      (qn = R({
        schema: Kn,
        run: ({ project: e }) => {
          let t = C(e).querySelector(O.sidebarProjectSelect);
          if (t == null) throw Error(`Missing sidebar project select action`);
          t.click();
        },
      })));
  }))();
}
var Yn, Z;
function Xn() {
  return (Xn = e(() => {
    (A(),
      k(),
      l(),
      (Yn = y({ type: _(`windows.sidebar.toggle`), windowId: g })),
      (Z = R({
        schema: Yn,
        run: () => {
          D.dispatchHostMessage({ type: `toggle-sidebar` });
        },
      })));
  }))();
}
var Zn, Qn;
function $n() {
  return ($n = e(() => {
    (A(),
      F(),
      l(),
      (Zn = y({ type: _(`windows.terminal.toggle`), windowId: g })),
      (Qn = R({
        schema: Zn,
        run: (e, t) => {
          let n = Y(t);
          ze(n);
        },
      })));
  }))();
}
var er, tr;
function nr() {
  return (nr = e(() => {
    (A(),
      l(),
      (er = y({ type: _(`windows.timeline.scroll`), windowId: g, scroll: v })),
      (tr = R({
        schema: er,
        run: ({ scroll: e }) => {
          let t = w();
          if (t == null)
            throw Error(`Missing app action target: ${O.timelineScroll}`);
          Ce(t, e);
        },
      })));
  }))();
}
var rr, ir;
function ar() {
  return (ar = e(() => {
    (A(),
      l(),
      (rr = y({
        type: _(`windows.timeline.scroll_to_turn`),
        windowId: g,
        direction: _e,
      })),
      (ir = R({
        schema: rr,
        run: ({ direction: e }) => {
          let t = w();
          if (t == null)
            throw Error(`Missing app action target: ${O.timelineScroll}`);
          p(t, e);
        },
      })));
  }))();
}
function or() {
  return Q;
}
var sr, Q, cr;
function $() {
  return ($ = e(() => {
    (ft(),
      ht(),
      vt(),
      Dt(),
      Vt(),
      Kt(),
      Jt(),
      Zt(),
      en(),
      rn(),
      sn(),
      un(),
      pn(),
      _n(),
      bn(),
      Cn(),
      En(),
      kn(),
      Nn(),
      In(),
      zn(),
      Hn(),
      Gn(),
      Jn(),
      Xn(),
      it(),
      $n(),
      nr(),
      ar(),
      (sr = [
        Bt,
        dt,
        mt,
        _t,
        Et,
        qt,
        Xt,
        $t,
        nn,
        on,
        ln,
        fn,
        gn,
        yn,
        Sn,
        Tn,
        On,
        Mn,
        Fn,
        Rn,
        Vn,
        Wn,
        qn,
        Z,
        Qn,
        Ke,
        tr,
        ir,
      ]),
      (Q = [Ht(or), ...sr]),
      (cr = Ze(Q)));
  }))();
}
$();
export { cr as appActionRegistry };
//# sourceMappingURL=register-app-actions-da835eb2cdb7.js.map
