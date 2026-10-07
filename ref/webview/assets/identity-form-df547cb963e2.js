import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  Rin as a,
  cfn as o,
  eln as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { Yln as l, qln as u } from "./app-initial-69cd8dbddec5.js";
import { c as d, s as f } from "./query-5a12c60d5267.js";
function p(e) {
  let r = (0, m.c)(21),
    {
      disabled: i,
      entityName: o,
      entityType: s,
      saveFailed: c,
      onEntityNameChange: l,
      onEntityTypeChange: f,
    } = e,
    p = c !== void 0 && c,
    _ = a(),
    v = (0, h.useId)(),
    y;
  r[0] === _
    ? (y = r[1])
    : ((y = _.formatMessage(d.entityType)), (r[0] = _), (r[1] = y));
  let b;
  r[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = [
        { id: `self`, message: d.entitySelf },
        { id: `pet`, message: d.entityPet },
        { id: `person`, message: d.entityPerson },
        { id: `place`, message: d.entityPlace },
        { id: `asset`, message: d.entityAsset },
      ]),
      (r[2] = b))
    : (b = r[2]);
  let x;
  r[3] !== i || r[4] !== s || r[5] !== f
    ? ((x = b.map((e) => {
        let { id: r, message: a } = e;
        return (0, g.jsx)(
          t,
          {
            "aria-pressed": s === r,
            color: s === r ? `secondary` : `outlineSurface`,
            disabled: i,
            size: `dialog`,
            type: `button`,
            onClick: () => f(r),
            children: (0, g.jsx)(n, { ...a }),
          },
          r,
        );
      })),
      (r[3] = i),
      (r[4] = s),
      (r[5] = f),
      (r[6] = x))
    : (x = r[6]);
  let S;
  r[7] !== y || r[8] !== x
    ? ((S = (0, g.jsx)(`div`, {
        className: `flex w-67 max-w-full flex-wrap justify-center gap-2 self-center`,
        "aria-label": y,
        role: `group`,
        children: x,
      })),
      (r[7] = y),
      (r[8] = x),
      (r[9] = S))
    : (S = r[9]);
  let C;
  r[10] !== i ||
  r[11] !== o ||
  r[12] !== s ||
  r[13] !== v ||
  r[14] !== _ ||
  r[15] !== l ||
  r[16] !== p
    ? ((C =
        s == null || s === `self`
          ? null
          : (0, g.jsxs)(`label`, {
              className: `flex flex-col gap-2 text-sm font-medium`,
              htmlFor: v,
              children: [
                (0, g.jsx)(n, { ...d.entityName }),
                (0, g.jsx)(u, {
                  required: !0,
                  autoFocus: !0,
                  autoComplete: `off`,
                  id: v,
                  "aria-invalid": p || void 0,
                  disabled: i,
                  maxLength: 256,
                  name: `reference-image-entity-name`,
                  placeholder: _.formatMessage(d.entityName),
                  value: o,
                  onChange: (e) => l(e.currentTarget.value),
                }),
              ],
            })),
      (r[10] = i),
      (r[11] = o),
      (r[12] = s),
      (r[13] = v),
      (r[14] = _),
      (r[15] = l),
      (r[16] = p),
      (r[17] = C))
    : (C = r[17]);
  let w;
  return (
    r[18] !== S || r[19] !== C
      ? ((w = (0, g.jsxs)(`div`, {
          className: `flex w-full flex-col gap-6`,
          children: [S, C],
        })),
        (r[18] = S),
        (r[19] = C),
        (r[20] = w))
      : (w = r[20]),
    w
  );
}
var m, h, g;
function _() {
  return (_ = e(() => {
    ((m = c()), (h = o()), r(), i(), l(), f(), (g = s()));
  }))();
}
export { _ as n, p as t };
//# sourceMappingURL=identity-form-df547cb963e2.js.map
