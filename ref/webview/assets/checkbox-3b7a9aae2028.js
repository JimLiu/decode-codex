import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fon as t,
  Hcn as n,
  Pon as r,
  Ucn as i,
  cfn as a,
  eln as o,
  uan as s,
} from "./app-shared-122c56612a72.js";
var c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((c = `_Container_1mw3n_2`),
      (l = `_Checkbox_1mw3n_2`),
      (u = `_CheckMark_1mw3n_2`),
      (d = `_Label_1mw3n_2`),
      (f = { Container: c, Checkbox: l, CheckMark: u, Label: d }));
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (i(),
      s(),
      (m = a()),
      p(),
      (h = o()),
      (g = ({
        className: e,
        label: i,
        id: a,
        disabled: o,
        labelClassName: s,
        orientation: c = `left`,
        ...l
      }) => {
        let u = (0, m.useId)(),
          d = a ?? u;
        return (0, h.jsxs)(`div`, {
          "data-disabled": o ? `` : void 0,
          "data-has-label": i ? `` : void 0,
          "data-orientation": c,
          className: n(e, f.Container),
          children: [
            (0, h.jsx)(r, {
              className: f.Checkbox,
              id: d,
              disabled: o,
              ...l,
              children: (0, h.jsx)(t, { className: f.CheckMark }),
            }),
            i &&
              (0, h.jsx)(`label`, {
                htmlFor: d,
                className: n(f.Label, s),
                onMouseDown: (e) => {
                  !e.defaultPrevented && e.detail > 1 && e.preventDefault();
                },
                children: i,
              }),
          ],
        });
      }));
  }))();
}
function v() {
  return (v = e(() => {
    _();
  }))();
}
export { g as n, _ as r, v as t };
//# sourceMappingURL=checkbox-3b7a9aae2028.js.map
