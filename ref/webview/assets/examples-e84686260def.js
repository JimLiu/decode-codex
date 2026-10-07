import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          client_initial_sequence: 0,
          server_initial_sequence: 0,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          client_initial_sequence: 9998,
          server_initial_sequence: 9998,
        },
      },
      {
        name: `Distinct sequence spaces`,
        initialValues: {
          client_initial_sequence: 731,
          server_initial_sequence: 2048,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-e84686260def.js.map
