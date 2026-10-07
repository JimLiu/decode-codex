import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      { name: `Default inner-loop limaçon`, content: `r=1+2\\cos(\\theta)` },
      { name: `Sine cardioid`, content: `r=1+\\sin(\\theta)` },
      { name: `Inner-loop limaçon`, content: `r=0.5+1.5\\cos(\\theta)` },
      { name: `Dimpled limaçon`, content: `r=1.5+0.75\\cos(\\theta)` },
      { name: `Symbolic sine curve`, content: `r=a+b\\sin(\\theta)` },
      { name: `Constant-radius circle`, content: `r=1.5` },
      { name: `Four-petal cosine rose`, content: `r=\\cos(2\\theta)` },
      { name: `Three-petal sine rose`, content: `r=2\\sin(3\\theta)` },
      {
        name: `Minimum supported values`,
        content: `r=a+b\\cos(\\theta)`,
        initialValues: { offset: 0, amplitude: 0 },
      },
      {
        name: `Maximum supported values`,
        content: `r=a+b\\cos(\\theta)`,
        initialValues: { offset: 2, amplitude: 2 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-8ad85070a1b0.js.map
