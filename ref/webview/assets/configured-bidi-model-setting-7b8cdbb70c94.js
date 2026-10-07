import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fy as t,
  GJt as n,
  KJt as r,
  Nin as i,
  Ny as a,
  Oin as o,
  Q3 as s,
  R7t as c,
  cC as l,
  cft as u,
  eln as d,
  f7t as f,
  m7t as p,
  oC as m,
  oft as h,
  pC as g,
  sfn as _,
  vtt as v,
  y7t as y,
} from "./app-shared-122c56612a72.js";
import { GD as b, HD as x } from "./app-initial-69cd8dbddec5.js";
import { r as S, t as C } from "./voice-configuration-manager-79167dc4b378.js";
function w() {
  let e = (0, T.c)(14),
    t = p(n),
    r = y(D),
    { data: o } = y(h);
  if (r == null) return null;
  let c;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, E.jsx)(i, {
        id: `settings.chatGpt.voice.model`,
        defaultMessage: `Model`,
        description: `Label for ChatGPT voice model selection`,
      })),
      (e[0] = c))
    : (c = e[0]);
  let u = o == null,
    d;
  e[1] !== r.label || e[2] !== u
    ? ((d = (0, E.jsx)(x, { disabled: u, children: r.label })),
      (e[1] = r.label),
      (e[2] = u),
      (e[3] = d))
    : (d = e[3]);
  let f;
  if (e[4] !== t || e[5] !== r.modelSlug || e[6] !== r.options) {
    let n;
    (e[8] !== t || e[9] !== r.modelSlug
      ? ((n = (e) => {
          let { slug: n, label: i } = e;
          return (0, E.jsx)(
            l.Item,
            {
              RightIcon: r.modelSlug === n ? s : void 0,
              onSelect: () => {
                S.setLocalModelSlug(t, n);
              },
              children: i,
            },
            n,
          );
        }),
        (e[8] = t),
        (e[9] = r.modelSlug),
        (e[10] = n))
      : (n = e[10]),
      (f = r.options.map(n)),
      (e[4] = t),
      (e[5] = r.modelSlug),
      (e[6] = r.options),
      (e[7] = f));
  } else f = e[7];
  let g;
  return (
    e[11] !== d || e[12] !== f
      ? ((g = (0, E.jsx)(a, {
          label: c,
          control: (0, E.jsx)(m, {
            align: `end`,
            triggerButton: d,
            children: f,
          }),
        })),
        (e[11] = d),
        (e[12] = f),
        (e[13] = g))
      : (g = e[13]),
    g
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = _()),
      f(),
      o(),
      u(),
      g(),
      v(),
      r(),
      t(),
      b(),
      C(),
      (E = d()),
      (D = c(n, ({ scope: e }) => {
        let t = S.getVoiceExtraOptions(e);
        if (t.length === 0) return null;
        let { modelSlug: n } = S.resolveVoiceOption$(e, `wingman`);
        return {
          modelSlug: n,
          label: S.wingmanDisplayName(e, n),
          options: [``, ...t.map((e) => e.modelSlug)].map((t) => ({
            slug: t,
            label: S.wingmanDisplayName(e, t),
          })),
        };
      })));
  }))();
}
O();
export { w as ConfiguredBidiModelSetting };
//# sourceMappingURL=configured-bidi-model-setting-7b8cdbb70c94.js.map
