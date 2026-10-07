import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          pointAX: -1e4,
          pointAY: -1e4,
          segmentLength: 1,
          segmentAngleDeg: -180,
          m: 1,
          n: 1,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          pointAX: 1e4,
          pointAY: 1e4,
          segmentLength: 1e4,
          segmentAngleDeg: 180,
          m: 12,
          n: 12,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-3c9672933c67.js.map
