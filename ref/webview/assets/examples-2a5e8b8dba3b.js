import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      { content: `\\int_0^3 x^2 \\, dx = 9` },
      { content: `\\int_0^3 x^2 \\, dx` },
      { content: `\\int_0^10 x^3 \\, dx` },
      { content: `\\int_{-10}^{10} x^3 \\, dx` },
      { content: `\\int_{0}^{1} t^2 \\, dt = \\frac{1}{3}` },
      { content: `\\int_1^4 2x \\, dx = 15` },
      { content: `\\int^{\\pi}_0 \\sin x \\, dx = 2` },
      { content: `\\int_0^{2\\pi} \\sin\\theta \\, d\\theta = 0` },
      { content: `F(x)=\\int_0^x t^2\\,dt` },
      { content: `F(x)=\\int_{-1}^{x} \\frac{3}{2} t^2 \\, dt` },
      { content: `F(x)=\\int_x^1 t^2\\,dt` },
      { content: `\\int_{-5}^{5} x^2 \\, dx` },
      { content: `\\int_{-5}^{5} x^3 \\, dx = 0` },
      { content: `\\int_0^4 (x+1) \\, dx` },
      { content: `\\int_2^5 x^2 \\, dx` },
      { content: `\\int_{1}^{3} (3x-1) \\, dx` },
      { content: `\\int_0^2 (x^3+x) \\, dx` },
      { content: `\\int_{-2}^{2} (x^2+1) \\, dx` },
      { content: `\\int_0^1 \\cos x \\, dx` },
      {
        name: `Differential inside fraction numerator`,
        content: `\\int_0^{\\pi/4}\\frac{dx}{1+\\sin x}`,
      },
      {
        name: `Inline differential divided by the integrand denominator`,
        content: `\\int_0^1 dx/(1+x^2)`,
      },
      {
        name: `Single-variable definite integral in y`,
        content: `\\int_0^2 y^2dy`,
      },
      { name: `Unicode definite integral symbol`, content: `∫_0^1 x^2dx` },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-2a5e8b8dba3b.js.map
