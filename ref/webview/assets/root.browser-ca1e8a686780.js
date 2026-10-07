import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Zcn as t, eln as n } from "./app-shared-122c56612a72.js";
import { Cgt as r, vxn as i, wgt as a } from "./app-initial-69cd8dbddec5.js";
function o(e) {
  let t = document.createElement(`div`);
  t.className = `size-full`;
  let n = (0, s.createRoot)(t),
    i,
    a = !1,
    o = !1,
    l = !1,
    u = 0,
    d = (e) => {
      ((u = e),
        (i ??= document.createElement(`div`)),
        (i.className = `pointer-events-none invisible fixed start-0 top-0 size-28`),
        i.append(t),
        document.body.append(i),
        n.render(
          (0, c.jsx)(r, {
            glowEnabled: !1,
            paletteIndex: u,
            placement: `center`,
            phase: `inactive`,
            voiceActivity: `idle`,
            onDraw: () => {
              o = !a;
            },
            onRenderError: () => {
              o = !1;
            },
            onStateSample: void 0,
          }),
        ));
    };
  return {
    get ready() {
      return o && !a;
    },
    prerender: d,
    mount(e) {
      (e.append(t), i?.remove(), (i = void 0));
    },
    park(e) {
      !a && t.parentElement === e && d(u);
    },
    render(e) {
      ((u = e.paletteIndex ?? 0),
        n.render(
          (0, c.jsx)(r, {
            ...e,
            onStateSample: void 0,
            onDraw: (t) => {
              if (a) return;
              let n = !l;
              ((l = !0), e.onDraw?.({ ...t, isFirstDraw: n }));
            },
          }),
        ));
    },
    dispose() {
      a ||
        ((a = !0), t.remove(), i?.remove(), queueMicrotask(() => n.unmount()));
    },
  };
}
var s, c;
function l() {
  return (l = e(() => {
    ((s = t()), i(), a(), (c = n()));
  }))();
}
export { l as n, o as t };
//# sourceMappingURL=root.browser-ca1e8a686780.js.map
