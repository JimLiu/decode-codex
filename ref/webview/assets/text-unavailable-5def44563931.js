import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  LE as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  RE as o,
  bl as s,
  eln as c,
  sfn as l,
  yl as u,
} from "./app-shared-122c56612a72.js";
import { Fhn as d } from "./app-initial-69cd8dbddec5.js";
import { i as f, s as p } from "./text-message-instructions-8432c08d3ac5.js";
function m(e) {
  let i = (0, h.c)(11),
    { atCapacity: a, titleAs: o } = e,
    s = a !== void 0 && a,
    c = o === void 0 ? `h3` : o,
    l;
  i[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, g.jsx)(t, { asset: u, className: `text-info` })), (i[0] = l))
    : (l = i[0]);
  let d, p;
  i[1] === s
    ? ((d = i[2]), (p = i[3]))
    : ((d = s
        ? (0, g.jsx)(r, {
            id: `restricted.aeon.messaging.setup.capacityTitle`,
            defaultMessage: `We’re out of phone lines for now`,
            description: `Heading shown when dot texting enrollment is full and cannot assign a new phone line`,
          })
        : (0, g.jsx)(r, {
            id: `restricted.aeon.messaging.setup.unavailableTitle`,
            defaultMessage: `Texting isn’t available right now`,
            description: `Heading shown when dot texting setup is unavailable for the current account`,
          })),
      (p = s
        ? (0, g.jsx)(r, {
            id: `restricted.aeon.messaging.setup.capacityDescription.productName`,
            defaultMessage: `Please check back later to set up texting. You can keep using your {dot} in the meantime.`,
            description: `Explains that texting has no spare phone lines; there is no waitlist or notification promise. {dot} is the untranslated term for the user’s agent.`,
            values: { dot: `dot` },
          })
        : (0, g.jsx)(r, {
            id: `restricted.aeon.messaging.setup.unavailableDescription.productName`,
            defaultMessage: `You can keep using your {dot} in the meantime`,
            description: `Reassures users they can continue using their agent when texting setup is unavailable. {dot} is the untranslated term for the user's agent.`,
            values: { dot: `dot` },
          })),
      (i[1] = s),
      (i[2] = d),
      (i[3] = p));
  let m;
  i[4] !== d || i[5] !== p || i[6] !== c
    ? ((m = (0, g.jsx)(f, { icon: l, titleAs: c, title: d, description: p })),
      (i[4] = d),
      (i[5] = p),
      (i[6] = c),
      (i[7] = m))
    : (m = i[7]);
  let _;
  i[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, g.jsx)(n, {
        color: `primary`,
        size: `detailAction`,
        disabled: !0,
        children: (0, g.jsx)(r, {
          id: `orbit.messaging.openMessages`,
          defaultMessage: `Open Messages`,
          description: `Opens the device messaging app addressed to the provider-owned dot phone number returned by activation`,
        }),
      })),
      (i[8] = _))
    : (_ = i[8]);
  let v;
  return (
    i[9] === m
      ? (v = i[10])
      : ((v = (0, g.jsxs)(`div`, {
          className: `flex flex-1 flex-col gap-6`,
          role: `status`,
          children: [m, _],
        })),
        (i[9] = m),
        (i[10] = v)),
    v
  );
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = l()), s(), i(), a(), o(), d(), p(), (g = c()));
  }))();
}
export { _ as n, m as t };
//# sourceMappingURL=text-unavailable-5def44563931.js.map
