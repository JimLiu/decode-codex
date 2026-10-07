import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t = 300) {
  let n = (e - 736) / 2,
    r = t - 300;
  return n < 180 + r / 2 ? `overlay` : n < 400 + r ? `shift` : `gutter`;
}
function n({ displayMode: e, isPinned: t, isPopoverOpen: n }) {
  let r = t && e !== `overlay`,
    i = null;
  return (
    r ? (i = `inline`) : e === `overlay` && n && (i = `popover`),
    {
      displayMode: e,
      shouldHideInlineImmediately: e === `overlay` && n,
      shouldShow: r,
      visibleSurface: i,
    }
  );
}
function r({ displayMode: e, isPinned: t, panelWidth: n = 300 }) {
  return t && e === `shift` ? -(308 + n - 300) / 2 : 0;
}
function i() {
  return (i = e(() => {}))();
}
export { i, r as n, t as r, n as t };
//# sourceMappingURL=thread-summary-panel-layout-488b931a4b80.js.map
