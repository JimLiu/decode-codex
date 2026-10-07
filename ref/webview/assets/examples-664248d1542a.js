import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Sloped surface over a triangular region`,
        content: `\\int_1^3\\int_0^x y\\,dy\\,dx`,
      },
      {
        name: `Requested slanted strip in the xz plane`,
        content: `\\int_1^4\\int_{x-1}^{x}z\\,dz\\,dx`,
      },
      {
        name: `Parabolic dome over an xz disk`,
        content: `\\int_{-2}^2\\int_{-\\sqrt{4-x^2}}^{\\sqrt{4-x^2}}(4-x^2-z^2)\\,dz\\,dx`,
      },
      {
        name: `Expanding trapezoid in the yz plane`,
        content: `\\int_0^2\\int_y^{2y+1}(y+z)\\,dz\\,dy`,
      },
      {
        name: `Reordered parabola-bounded yz slices`,
        content: `\\int_{-1}^1\\int_{z^2}^{2-z^2}(y-z)\\,dy\\,dz`,
      },
      {
        name: `Curved paraboloid cap`,
        content: `\\int_{-1}^1\\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}}(1-x^2-y^2)\\,dy\\,dx`,
      },
      {
        name: `Tilted plane over a rectangle`,
        content: `\\int_0^2\\int_0^1(x+y)\\,dy\\,dx`,
      },
      {
        name: `Signed surface crossing the coordinate plane`,
        content: `\\int_{-1}^1\\int_{-1}^1 y\\,dy\\,dx`,
      },
      {
        name: `Oriented triangular slices across negative coordinates`,
        content: `\\int_{-1}^1\\int_0^x y\\,dy\\,dx`,
      },
      {
        name: `Reordered integration bounds`,
        content: `\\int_0^2\\int_y^2(x+y)\\,dx\\,dy`,
      },
      {
        name: `Curved exponential surface`,
        content: `\\int_0^2\\int_0^1 e^{-(x+y)}\\,dy\\,dx`,
      },
      {
        name: `Gaussian bell above the yz plane`,
        content: `\\int_{-2}^2\\int_{-2}^2e^{-(y^2+z^2)}\\,dz\\,dy`,
      },
      {
        name: `Oscillating xz strip with trigonometric boundaries`,
        content: `\\int_{-\\pi}^{\\pi}\\int_{-\\cos(x/2)}^{\\cos(x/2)}(\\sin(x)+\\cos(z))\\,dz\\,dx`,
      },
      {
        name: `Rational peak above a symmetric xz rectangle`,
        content: `\\int_{-2}^2\\int_{-1}^1\\frac{1}{1+x^2+z^2}\\,dz\\,dx`,
      },
      {
        name: `Logarithmic valley over curved yz limits`,
        content: `\\int_{-1}^1\\int_{-\\sqrt{1-y^2}}^{\\sqrt{1-y^2}}\\ln(1+y^2+z^2)\\,dz\\,dy`,
      },
      {
        name: `Signed saddle above opposite xz quadrants`,
        content: `\\int_{-2}^2\\int_{-2}^2xz\\,dz\\,dx`,
      },
      {
        name: `Reversed outer z integration in the zx plane`,
        content: `\\int_2^{-1}\\int_{z-2}^{z+1}(x-z)\\,dx\\,dz`,
      },
      {
        name: `Reversed inner y slices depending on z`,
        content: `\\int_{-1}^1\\int_{z+1}^{z-1}(y+z)\\,dy\\,dz`,
      },
      {
        name: `Fractional curved xz ribbon`,
        content: `\\int_{-1.5}^{1.5}\\int_{x^2/3-1}^{1-x^2/3}(z^2-x/2)\\,dz\\,dx`,
      },
      {
        name: `Square-root cap above the yz unit disk`,
        content: `\\int_{-1}^1\\int_{-\\sqrt{1-y^2}}^{\\sqrt{1-y^2}}\\sqrt{4-y^2-z^2}\\,dz\\,dy`,
      },
      {
        name: `Hyperbolic tangent across the zx plane`,
        content: `\\int_{-2}^2\\int_{-1}^1\\tanh(x-z)\\,dx\\,dz`,
      },
      {
        name: `Sine-wave ceiling above y-dependent z bounds`,
        content: `\\int_0^{\\pi}\\int_0^{1+\\sin(y)}z\\cos(y)\\,dz\\,dy`,
      },
      {
        name: `Exponential strip with logarithmic boundary`,
        content: `\\int_0^2\\int_0^{\\ln(x+1)}e^{-z}\\,dz\\,dx`,
      },
      {
        name: `Absolute-value ridge over a yz diamond`,
        content: `\\int_{-1}^1\\int_{-(1-\\sqrt{y^2})}^{1-\\sqrt{y^2}}\\sqrt{(y-z)^2}\\,dz\\,dy`,
      },
      {
        name: `Named accumulated integral on reordered xz axes`,
        content: `V=\\int_{-1}^1\\int_{z^2}^{z^2+1}(x+z^2)\\,dx\\,dz`,
      },
      {
        name: `Constant-height solid`,
        content: `\\int_{-1}^1\\int_0^2 3\\,dy\\,dx`,
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-664248d1542a.js.map
