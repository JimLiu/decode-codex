import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as t,
  EEt as n,
  Ey as r,
  Fy as i,
  GJt as a,
  KJt as o,
  Nin as s,
  Ny as c,
  Oin as l,
  Rin as u,
  S4t as d,
  Ty as f,
  cfn as p,
  eln as m,
  f7t as h,
  gC as g,
  jEt as _,
  m7t as v,
  mC as y,
  mZt as b,
  sfn as x,
  vYt as S,
  wE as C,
  y7t as w,
} from "./app-shared-122c56612a72.js";
import {
  GD as T,
  WD as E,
  XS as D,
  ZS as O,
  aO as k,
  c_ as A,
  l_ as j,
  sO as M,
  u_ as N,
} from "./app-initial-69cd8dbddec5.js";
function P() {
  let e = (0, L.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = d.allowDebugMenu(`prod`)), (e[0] = t))
    : (t = e[0]);
  let n = t,
    r;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, R.jsxs)(k, {
          title: (0, R.jsx)(E, { slug: `debug` }),
          children: [n && (0, R.jsx)(F, {}), null, null, (0, R.jsx)(I, {})],
        })),
        (e[1] = r))
      : (r = e[1]),
    r
  );
}
function F() {
  let e = (0, L.c)(14),
    t = v(a),
    r = u(),
    i = _(b.debugChromePagesEnabled),
    o;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, R.jsx)(D.Header, {
        title: (0, R.jsx)(s, {
          id: `settings.debug.chromePages.title`,
          defaultMessage: `Chrome debug pages`,
          description: `Heading for the debug-only Chrome pages setting`,
        }),
        subtitle: (0, R.jsx)(s, {
          id: `settings.debug.chromePages.subtitle`,
          defaultMessage: `Allow Browser Use to open trusted chrome:// diagnostics such as version and histograms. chrome-untrusted:// stays blocked.`,
          description: `Description of the debug-only Chrome pages setting`,
        }),
      })),
      (e[0] = o))
    : (o = e[0]);
  let l;
  e[1] === r
    ? (l = e[2])
    : ((l = r.formatMessage({
        id: `settings.debug.chromePages.label`,
        defaultMessage: `Enable Chrome debug pages`,
        description: `Label for the debug-only Chrome pages toggle`,
      })),
      (e[1] = r),
      (e[2] = l));
  let d;
  e[3] === t
    ? (d = e[4])
    : ((d = (e) => {
        n(t, b.debugChromePagesEnabled, e);
      }),
      (e[3] = t),
      (e[4] = d));
  let p;
  e[5] === r
    ? (p = e[6])
    : ((p = r.formatMessage({
        id: `settings.debug.chromePages.toggle`,
        defaultMessage: `Toggle Chrome debug pages`,
        description: `Aria label for the Chrome debug pages toggle`,
      })),
      (e[5] = r),
      (e[6] = p));
  let m;
  e[7] !== i || e[8] !== d || e[9] !== p
    ? ((m = (0, R.jsx)(y, { checked: i, onChange: d, ariaLabel: p })),
      (e[7] = i),
      (e[8] = d),
      (e[9] = p),
      (e[10] = m))
    : (m = e[10]);
  let h;
  return (
    e[11] !== l || e[12] !== m
      ? ((h = (0, R.jsxs)(D, {
          children: [
            o,
            (0, R.jsx)(D.Content, {
              children: (0, R.jsx)(f, {
                children: (0, R.jsx)(c, { label: l, control: m }),
              }),
            }),
          ],
        })),
        (e[11] = l),
        (e[12] = m),
        (e[13] = h))
      : (h = e[13]),
    h
  );
}
function I() {
  let e = (0, L.c)(19),
    t = v(a),
    n = u(),
    r = w(A),
    i,
    o,
    l,
    d,
    p;
  if (e[0] !== n || e[1] !== t || e[2] !== r) {
    let a = [
      {
        settingKey: `disableScrollFadeMask`,
        label: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableScrollFadeMask.label`,
          defaultMessage: `Disable scroll fade mask`,
          description: `Label for GPU tearing debug setting that disables scroll fade masks`,
        }),
        description: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableScrollFadeMask.description`,
          defaultMessage: `Removes scroll-edge fade masks entirely to isolate mask compositing as a tearing trigger`,
          description: `Description for GPU tearing debug setting that disables scroll fade masks`,
        }),
      },
      {
        settingKey: `disableScrollFadeMaskAnimation`,
        label: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableScrollFadeMaskAnimation.label`,
          defaultMessage: `Disable scroll fade animation`,
          description: `Label for GPU tearing debug setting that disables scroll fade mask animation`,
        }),
        description: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableScrollFadeMaskAnimation.description`,
          defaultMessage: `Keeps static fade masks but removes the scroll-linked animation timeline`,
          description: `Description for GPU tearing debug setting that disables scroll fade mask animation`,
        }),
      },
      {
        settingKey: `disableBackdropBlur`,
        label: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableBackdropBlur.label`,
          defaultMessage: `Disable backdrop blur`,
          description: `Label for GPU tearing debug setting that disables backdrop blur`,
        }),
        description: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableBackdropBlur.description`,
          defaultMessage: `Forces backdrop filters off across the web UI to reduce layered blur composition`,
          description: `Description for GPU tearing debug setting that disables backdrop blur`,
        }),
      },
      {
        settingKey: `disableCssMotion`,
        label: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableCssMotion.label`,
          defaultMessage: `Disable CSS motion`,
          description: `Label for GPU tearing debug setting that disables CSS animations and transitions`,
        }),
        description: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableCssMotion.description`,
          defaultMessage: `Turns off CSS animations and transitions to isolate compositor animation work`,
          description: `Description for GPU tearing debug setting that disables CSS animations and transitions`,
        }),
      },
      {
        settingKey: `disableSquircles`,
        label: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableSquircles.label`,
          defaultMessage: `Disable squircles`,
          description: `Label for a GPU debug switch that replaces CSS superellipse (squircle) corners with ordinary rounded corners`,
        }),
        description: n.formatMessage({
          id: `settings.general.gpuTearingDebug.disableSquircles.description`,
          defaultMessage: `Uses standard round corners instead of CSS superellipses to isolate squircle rendering cost`,
          description: `Explains a GPU debug switch; squircle refers to the interface's CSS superellipse corner shape`,
        }),
      },
      {
        settingKey: `forceOpaqueRendererBackground`,
        label: n.formatMessage({
          id: `settings.general.gpuTearingDebug.forceOpaqueRendererBackground.label`,
          defaultMessage: `Force opaque web background`,
          description: `Label for GPU tearing debug setting that forces an opaque web background`,
        }),
        description: n.formatMessage({
          id: `settings.general.gpuTearingDebug.forceOpaqueRendererBackground.description`,
          defaultMessage: `Paints the renderer root and body with opaque backgrounds to isolate transparent-window composition`,
          description: `Description for GPU tearing debug setting that forces an opaque web background`,
        }),
      },
    ];
    ((l = D),
      e[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, R.jsx)(D.Header, {
            title: (0, R.jsx)(s, {
              id: `settings.general.gpuTearingDebug`,
              defaultMessage: `GPU Tearing Debug`,
              description: `Heading for GPU tearing debug settings group`,
            }),
            subtitle: (0, R.jsx)(s, {
              id: `settings.general.gpuTearingDebug.subtitle`,
              defaultMessage: `Temporary compositor isolation toggles. Changes apply immediately and are only active while the debug gate is enabled.`,
              description: `Subtitle for GPU tearing debug settings group`,
            }),
          })),
          (e[8] = p))
        : (p = e[8]),
      (o = D.Content),
      (i = f),
      (d = a.map((e) =>
        (0, R.jsx)(
          c,
          {
            label: e.label,
            description: e.description,
            control: (0, R.jsx)(y, {
              checked: r[e.settingKey],
              onChange: (n) => {
                N(t, e.settingKey, n);
              },
              ariaLabel: n.formatMessage(
                {
                  id: `settings.general.gpuTearingDebug.toggle`,
                  defaultMessage: `Toggle {settingName}`,
                  description: `Aria label for toggling a GPU tearing debug setting`,
                },
                { settingName: e.label },
              ),
            }),
          },
          e.settingKey,
        ),
      )),
      (e[0] = n),
      (e[1] = t),
      (e[2] = r),
      (e[3] = i),
      (e[4] = o),
      (e[5] = l),
      (e[6] = d),
      (e[7] = p));
  } else ((i = e[3]), (o = e[4]), (l = e[5]), (d = e[6]), (p = e[7]));
  let m;
  e[9] !== i || e[10] !== d
    ? ((m = (0, R.jsx)(i, { children: d })),
      (e[9] = i),
      (e[10] = d),
      (e[11] = m))
    : (m = e[11]);
  let h;
  e[12] !== o || e[13] !== m
    ? ((h = (0, R.jsx)(o, { children: m })),
      (e[12] = o),
      (e[13] = m),
      (e[14] = h))
    : (h = e[14]);
  let g;
  return (
    e[15] !== l || e[16] !== p || e[17] !== h
      ? ((g = (0, R.jsxs)(l, { children: [p, h] })),
        (e[15] = l),
        (e[16] = p),
        (e[17] = h),
        (e[18] = g))
      : (g = e[18]),
    g
  );
}
var L, R;
function z() {
  return (z = e(() => {
    ((L = x()),
      h(),
      S(),
      p(),
      l(),
      C(),
      g(),
      o(),
      j(),
      t(),
      M(),
      O(),
      i(),
      T(),
      r(),
      (R = m()));
  }))();
}
z();
export { P as DebugSettings };
//# sourceMappingURL=debug-settings-2fba8b3763a1.js.map
