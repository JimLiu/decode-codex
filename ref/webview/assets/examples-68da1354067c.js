import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        content: `\\frac{dy}{dx}=\\frac{y}{x}; y=Cx`,
        name: `Minimum supported values`,
        initialValues: { initialX: -3, initialY: -3 },
      },
      {
        content: `\\frac{dy}{dx}=\\frac{y}{x}; y=Cx`,
        name: `Maximum supported values`,
        initialValues: { initialX: 3, initialY: 3 },
      },
      {
        content: `\\frac{dy}{dx}=\\frac{y}{x}; y=Cx`,
        name: `Positive initial value`,
        initialValues: { initialY: 1 },
      },
      {
        content: `\\frac{dy}{dx}=\\frac{y}{x}; y=Cx`,
        name: `Zero initial value`,
        initialValues: { initialY: 0 },
      },
      {
        content: `\\frac{dy}{dx}=\\frac{y}{x}; y=Cx`,
        name: `Negative initial value`,
        initialValues: { initialY: -1.5 },
      },
      { content: `\\frac{dy}{dx} = -\\frac{x}{y}` },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-68da1354067c.js.map
