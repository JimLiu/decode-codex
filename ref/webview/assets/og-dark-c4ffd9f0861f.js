import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = `#343541`),
      (n = {
        "activityBar.background": `#202123`,
        "activityBarBadge.background": `#10a37f`,
        "button.background": `#10a37f`,
        "editor.background": `#343541`,
        "editor.foreground": `#d1d5db`,
        "editorCursor.foreground": `#ececf1`,
        "editorGroupHeader.tabsBackground": `#444654`,
        focusBorder: `#10a37f`,
        foreground: `#d1d5db`,
        "panel.background": `#444654`,
        "sideBar.background": `#202123`,
        "sideBar.foreground": `#ececf1`,
        "textLink.foreground": `#10a37f`,
      }),
      (r = {
        fonts: {
          code: null,
          content: `Arial, sans-serif`,
          ui: `Arial, sans-serif`,
        },
        opaqueWindows: !0,
        semanticColors: {
          diffAdded: `#65c99a`,
          diffRemoved: `#f28b82`,
          skill: `#b4a1e5`,
        },
      }),
      (i = `#d1d5db`),
      (a = `OG Dark`),
      (o = [
        {
          scope: [`comment`, `punctuation.definition.comment`],
          settings: { foreground: `#acacbe` },
        },
        {
          scope: [`string`, `string.quoted`, `constant.other.symbol`],
          settings: { foreground: `#65c99a` },
        },
        {
          scope: [
            `constant.numeric`,
            `constant.language`,
            `constant.character.escape`,
          ],
          settings: { foreground: `#f8b86f` },
        },
        {
          scope: [`keyword`, `storage`, `storage.type`, `storage.modifier`],
          settings: { foreground: `#b4a1e5` },
        },
        {
          scope: [
            `entity.name.type`,
            `entity.other.inherited-class`,
            `support.class`,
            `support.type`,
          ],
          settings: { foreground: `#8bd5ca` },
        },
        {
          scope: [
            `entity.name.function`,
            `support.function`,
            `variable.function`,
          ],
          settings: { foreground: `#8dc8f4` },
        },
        {
          scope: [`variable`, `punctuation`, `keyword.operator`],
          settings: { foreground: `#d1d5db` },
        },
        {
          scope: [`invalid`, `invalid.deprecated`],
          settings: { foreground: `#f28b82` },
        },
      ]),
      (s = `dark`),
      (c = {
        bg: t,
        colors: n,
        chromeTheme: r,
        fg: i,
        name: a,
        settings: o,
        type: s,
      }));
  }))();
}
l();
export {
  t as bg,
  r as chromeTheme,
  n as colors,
  c as default,
  i as fg,
  a as name,
  o as settings,
  s as type,
};
//# sourceMappingURL=og-dark-c4ffd9f0861f.js.map
