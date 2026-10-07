import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  R7t as r,
  f7t as i,
} from "./app-shared-122c56612a72.js";
import { BHt as a, zHt as o } from "./app-initial-69cd8dbddec5.js";
function s() {
  let e = getComputedStyle(document.documentElement),
    t = document.createElement(`div`);
  ((t.style.display = `none`),
    t.setAttribute(`aria-hidden`, `true`),
    document.body.appendChild(t));
  let n = (n, r) => c(e, t, n, r),
    r = (t) => {
      let n = e.getPropertyValue(t).trim();
      return n.length > 0 ? n : void 0;
    },
    i = (e) => n(e, `color`),
    a = (e) => {
      let t = i(e),
        n = i(`--color-surface-tertiary`);
      if (t != null && n != null) return `color-mix(in srgb, ${t} 12%, ${n})`;
    };
  try {
    return {
      "--color-background-primary":
        i(`--app-color-background-surface`) ?? i(`--color-surface-tertiary`),
      "--color-background-secondary": i(`--color-surface-elevated`),
      "--color-background-tertiary": i(`--color-surface-secondary`),
      "--color-background-inverse": i(`--color-text`),
      "--color-background-ghost": `transparent`,
      "--color-background-info":
        i(`--app-color-background-accent`) ?? i(`--color-background-info-soft`),
      "--color-background-danger": i(`--color-background-danger-surface`),
      "--color-background-success": a(`--color-codex-git-added`),
      "--color-background-warning": a(`--color-text-warning`),
      "--color-background-disabled": i(
        `--color-background-primary-soft-active`,
      ),
      "--color-text-primary": i(`--color-text`),
      "--color-text-secondary": i(`--color-codex-description`),
      "--color-text-tertiary": i(`--color-codex-description`),
      "--color-text-inverse":
        i(`--color-text-inverse`) ?? i(`--color-surface-tertiary`),
      "--color-text-ghost": i(`--color-codex-description`),
      "--color-text-info": i(`--color-text-info`),
      "--color-text-danger": i(`--color-text-danger`),
      "--color-text-success": i(`--color-codex-git-added`),
      "--color-text-warning": i(`--color-text-warning`),
      "--color-text-disabled": i(`--color-codex-description`),
      "--color-border-primary": i(`--color-border-primary-outline`),
      "--color-border-secondary": i(`--color-border`),
      "--color-border-tertiary": i(`--color-border`),
      "--color-border-inverse": i(`--color-text`),
      "--color-border-ghost": `transparent`,
      "--color-border-info": i(`--color-ring`),
      "--color-border-danger": i(`--color-text-danger`),
      "--color-border-success": i(`--color-codex-git-added`),
      "--color-border-warning": i(`--color-text-warning`),
      "--color-border-disabled": i(`--color-border-primary-outline`),
      "--color-ring-primary": i(`--color-ring`),
      "--color-ring-secondary": i(`--color-ring`),
      "--color-ring-inverse": i(`--color-ring`),
      "--color-ring-info": i(`--color-ring`),
      "--color-ring-danger": i(`--color-text-danger`),
      "--color-ring-success": i(`--color-codex-git-added`),
      "--color-ring-warning": i(`--color-text-warning`),
      "--font-sans": n(`--font-sans`, `fontFamily`),
      "--font-mono": n(`--font-mono`, `fontFamily`),
      "--font-weight-normal": n(`--font-ui-weight`, `fontWeight`),
      "--font-weight-medium": n(`--font-weight-medium`, `fontWeight`),
      "--font-weight-semibold": n(`--font-weight-semibold`, `fontWeight`),
      "--font-weight-bold": n(`--font-weight-bold`, `fontWeight`),
      "--font-text-xs-size": n(`--text-xs`, `fontSize`),
      "--font-text-sm-size": n(`--text-sm`, `fontSize`),
      "--font-text-md-size": n(`--text-base`, `fontSize`),
      "--font-text-lg-size": n(`--text-lg`, `fontSize`),
      "--font-heading-xs-size": n(`--text-heading-sm`, `fontSize`),
      "--font-heading-sm-size": n(`--text-heading-md`, `fontSize`),
      "--font-heading-md-size": n(`--text-heading-lg`, `fontSize`),
      "--font-heading-lg-size": n(`--text-xl`, `fontSize`),
      "--font-heading-xl-size": n(`--text-2xl`, `fontSize`),
      "--font-heading-2xl-size": n(`--text-3xl`, `fontSize`),
      "--font-heading-3xl-size": n(`--text-4xl`, `fontSize`),
      "--font-text-xs-line-height": r(`--text-xs--line-height`),
      "--font-text-sm-line-height": r(`--text-sm--line-height`),
      "--font-text-md-line-height": r(`--text-base--line-height`),
      "--font-text-lg-line-height": r(`--text-lg--line-height`),
      "--font-heading-xs-line-height": `1.33`,
      "--font-heading-sm-line-height": `1.33`,
      "--font-heading-md-line-height": `1.2`,
      "--font-heading-lg-line-height": `1.2`,
      "--font-heading-xl-line-height": `1`,
      "--font-heading-2xl-line-height": `1`,
      "--font-heading-3xl-line-height": `1`,
      "--border-radius-xs": n(`--radius-xs`, `borderRadius`),
      "--border-radius-sm": n(`--radius-sm`, `borderRadius`),
      "--border-radius-md": n(`--radius-md`, `borderRadius`),
      "--border-radius-lg": n(`--radius-lg`, `borderRadius`),
      "--border-radius-xl": n(`--radius-xl`, `borderRadius`),
      "--border-radius-full": n(`--radius-full`, `borderRadius`),
      "--border-width-regular": `1px`,
      "--shadow-hairline": n(`--shadow-hairline`, `boxShadow`),
      "--shadow-sm": n(`--shadow-sm`, `boxShadow`),
      "--shadow-md": n(`--shadow-md`, `boxShadow`),
      "--shadow-lg": n(`--shadow-lg`, `boxShadow`),
    };
  } finally {
    t.remove();
  }
}
function c(e, t, n, r) {
  let i = e.getPropertyValue(n).trim();
  if (i.length === 0) return;
  t.style[r] = `var(${n})`;
  let a = getComputedStyle(t)[r].trim();
  return a.length === 0 || a === `var(${n})` ? i : a;
}
var l;
function u() {
  return (u = e(() => {
    (i(), a(), n(), (l = r(t, ({ get: e }) => (e(o), s()))));
  }))();
}
export { l as n, u as t };
//# sourceMappingURL=mcp-app-host-styles-c4dc136c9e91.js.map
