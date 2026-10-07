const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./use-start-new-conversation-834b9ac89d45.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  $un as n,
  ADt as r,
  CDt as i,
  Dqt as a,
  HE as o,
  KNt as s,
  MKt as c,
  Qft as l,
  Qun as u,
  Rk as d,
  VE as f,
  cft as p,
  iFt as m,
  ikt as h,
  mkt as g,
  nUt as _,
  oft as v,
  pbt as y,
  rFt as b,
  zDt as x,
  zk as S,
} from "./app-shared-122c56612a72.js";
import {
  Ebt as C,
  Fdn as w,
  Hfn as T,
  IPn as E,
  Idn as D,
  LPn as O,
  Ldn as k,
  Ubn as A,
  Wfn as j,
  jbt as M,
  kCn as N,
  n8 as P,
  r8 as F,
  zbt as I,
} from "./app-initial-69cd8dbddec5.js";
async function L(e, t, n) {
  if (!n()) return !1;
  switch (t.feature_id) {
    case `file_uploads`:
      return !1;
    case `projects`:
      return m(e, `/projects`);
    case `tasks`: {
      let t = e.get(P),
        n = e.get(f, { name: `automations.local` });
      return (
        (t.isCapable || t.isLoading || n.isCapable || n.isLoading) && m(e, E())
      );
    }
    case `personalization`: {
      let t = e.query.getData(d, a)?.find((e) => e.name === `plugins`);
      return l(e) == null && (!e.get(i) || t?.enabled === !1)
        ? !1
        : m(e, `/plugins`, {
            state: {
              pluginDirectoryEntrypoint:
                _.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_OTHER,
            },
          });
    }
    case `work`: {
      if (e.get(x).status !== `allowed`) return !1;
      let { startNewConversation: r } = await u(
          async () => {
            let { startNewConversation: e } = await import(
              `./use-start-new-conversation-834b9ac89d45.js`
            );
            return { startNewConversation: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5]),
          import.meta.url,
        ),
        i =
          t.effort == null
            ? void 0
            : await Promise.all([e.query.fetch(N), e.query.fetch(v)])
                .then(([e]) => e)
                .catch(() => void 0);
      if (!n() || e.get(x).status !== `allowed`) return !1;
      let a = e.get(k),
        o = !1;
      return (
        r(e, {
          codexAppMode: `work`,
          prefillPrompt: t.prompt,
          onNavigate: () => {
            o = !0;
            let n = t.effort;
            n != null &&
              i?.modelConfigBySlug?.[a.slug]?.thinkingEfforts?.some(
                (e) => e.thinking_effort === n,
              ) &&
              (i.sliderSettings?.some(
                (e) => e.modelSlug === a.slug && e.thinkingEffort === n,
              ) || j(e, `model`),
              D(e, { ...a, thinkingEffort: n }));
          },
        }),
        o
      );
    }
    case `finance`: {
      if (!e.get(f, { name: `chatgpt` }).isCapable) return !1;
      let t = e.get(h);
      if (t == null) return !1;
      let r = await e.query.fetch(I, t).catch(() => null);
      return (
        n() &&
        e.get(h) === t &&
        r?.finances === !0 &&
        !e.get(M, t) &&
        m(e, `/finances`)
      );
    }
  }
}
function R() {
  return (R = e(() => {
    (c(),
      o(),
      b(),
      t(),
      g(),
      r(),
      O(),
      F(),
      T(),
      y(),
      C(),
      S(),
      s(),
      A(),
      p(),
      w(),
      n());
  }))();
}
R();
export { L as navigateChatGptDilFeature };
//# sourceMappingURL=feature-navigation-238ab3642269.js.map
