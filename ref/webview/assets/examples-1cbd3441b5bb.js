import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          p: 0,
          phi: 0,
          theta: 0,
          radialInnerFraction: 0,
          polarLowerFraction: 0,
          azimuthalLowerFraction: 0,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          p: 5,
          phi: 3.141592653589793,
          theta: 6.283185307179586,
          radialInnerFraction: 1,
          polarLowerFraction: 1,
          azimuthalLowerFraction: 1,
        },
      },
      {
        name: `Upper hemisphere`,
        initialValues: {
          p: 3,
          phi: 1.5707963267948966,
          theta: 6.283185307179586,
        },
      },
      {
        name: `Quarter-turn spherical sector`,
        initialValues: {
          p: 4,
          phi: 2.356194490192345,
          theta: 1.5707963267948966,
        },
      },
      { name: `shape: cone`, initialValues: { shape: `cone` } },
      { name: `shape: donut`, initialValues: { shape: `donut` } },
      {
        name: `Donut with offset angular bounds`,
        initialValues: {
          p: 4,
          phi: 2.356194490192345,
          theta: 4.71238898038469,
          radialInnerFraction: 0.5,
          polarLowerFraction: 0.3333333333333333,
          azimuthalLowerFraction: 0.3333333333333333,
          shape: `donut`,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-1cbd3441b5bb.js.map
