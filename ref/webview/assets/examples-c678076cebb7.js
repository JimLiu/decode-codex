import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `lightIntensity: medium`,
        initialValues: { lightIntensity: `medium` },
      },
      {
        name: `lightIntensity: high`,
        initialValues: { lightIntensity: `high` },
      },
      {
        name: `carbonDioxide: medium`,
        initialValues: { carbonDioxide: `medium` },
      },
      { name: `carbonDioxide: high`, initialValues: { carbonDioxide: `high` } },
      { name: `water: medium`, initialValues: { water: `medium` } },
      { name: `water: high`, initialValues: { water: `high` } },
      {
        name: `water limiting`,
        initialValues: {
          lightIntensity: `high`,
          carbonDioxide: `high`,
          water: `low`,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-c678076cebb7.js.map
