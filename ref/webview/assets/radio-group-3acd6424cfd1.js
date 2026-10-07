import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as n,
  Ucn as r,
  cfn as i,
  eln as a,
  lan as o,
  uan as s,
} from "./app-shared-122c56612a72.js";
var c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((c = `_RadioGroup_15x9e_2`),
      (l = `_RadioLabel_15x9e_2`),
      (u = `_RadioIndicatorWrapper_15x9e_2`),
      (d = `_RadioItem_15x9e_2`),
      (f = `_RadioIndicator_15x9e_2`),
      (p = {
        RadioGroup: c,
        RadioLabel: l,
        RadioIndicatorWrapper: u,
        RadioItem: d,
        RadioIndicator: f,
        "fade-in": `_fade-in_15x9e_2`,
        "scale-in": `_scale-in_15x9e_2`,
      }));
  }))();
}
var h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (r(),
      s(),
      (h = t(i(), 1)),
      m(),
      (g = a()),
      (_ = (0, h.createContext)(null)),
      (v = () => {
        let e = (0, h.use)(_);
        if (!e)
          throw Error(
            `RadioGroup components must be wrapped in <RadioGroup />`,
          );
        return e;
      }),
      (y = ({
        onChange: e,
        children: t,
        className: r,
        direction: i = `row`,
        disabled: a = !1,
        __isWidget: s,
        ...c
      }) => {
        let l = (0, h.useMemo)(() => ({ disabled: a, direction: i }), [a, i]);
        return (0, g.jsx)(_, {
          value: l,
          children: (0, g.jsx)(o.Root, {
            className: n(p.RadioGroup, r),
            "data-direction": i,
            "data-w-component": s ? `radio-group` : void 0,
            onValueChange: e,
            disabled: a,
            ...c,
            children: t,
          }),
        });
      }),
      (b = ({
        value: e,
        disabled: t = !1,
        id: r,
        required: i,
        children: a,
        className: s,
        block: c = !1,
        ...l
      }) => {
        let { disabled: u } = v(),
          d = u || t,
          f = (0, h.useId)(),
          m = r ?? `${e}-${f}`;
        return (0, g.jsx)(`div`, {
          className: `flex`,
          ...l,
          children: (0, g.jsxs)(`label`, {
            htmlFor: m,
            className: n(p.RadioLabel, s),
            "data-disabled": d ? `` : void 0,
            "data-block": c ? `` : void 0,
            onMouseDown: (e) => {
              !e.defaultPrevented && e.detail > 1 && e.preventDefault();
            },
            children: [
              (0, g.jsx)(`div`, {
                className: p.RadioIndicatorWrapper,
                children: (0, g.jsx)(o.Item, {
                  id: m,
                  value: e,
                  disabled: d,
                  required: i,
                  className: p.RadioItem,
                  children: (0, g.jsx)(o.Indicator, {
                    className: p.RadioIndicator,
                  }),
                }),
              }),
              a,
            ],
          }),
        });
      }),
      (y.Item = b));
  }))();
}
function S() {
  return (S = e(() => {
    x();
  }))();
}
export { y as n, x as r, S as t };
//# sourceMappingURL=radio-group-3acd6424cfd1.js.map
