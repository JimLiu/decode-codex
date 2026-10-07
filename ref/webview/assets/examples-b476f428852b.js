import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Sloped Cartesian bounds`,
        content: `\\int_{0}^{2}\\int_{0}^{1}\\int_{0}^{x+y} f\\,dz\\,dy\\,dx`,
      },
      {
        name: `Signed region crossing the coordinate planes`,
        content: `\\int_{-1}^{1}\\int_{-1}^{1}\\int_{0}^{x+y} f\\,dz\\,dy\\,dx`,
      },
      {
        name: `Tetrahedral region`,
        content: `\\int_0^1\\int_0^{1-x}\\int_0^{1-x-y} g(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Curved paraboloid cap`,
        content: `\\int_{-1}^{1}\\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}}\\int_0^{1-x^2-y^2} h(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Parabolic side wall`,
        content: `\\int_0^1\\int_{x^2}^{x}\\int_0^{1-y} f\\,dz\\,dy\\,dx`,
      },
      {
        name: `Rectangular box`,
        content: `\\int_{-1}^{2}\\int_{-1}^{2}\\int_{0}^{3} f\\,dz\\,dy\\,dx`,
      },
      {
        name: `Unit cube`,
        content: `\\int_0^1\\int_0^1\\int_0^1 (x+y+z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Reordered variable bounds`,
        content: `\\int_{0}^{2}\\int_{0}^{y}\\int_{0}^{z} g(x,y,z)\\,dx\\,dz\\,dy`,
      },
      {
        name: `Pi and fractional bounds`,
        content: `\\int_0^{\\pi}\\int_{-1}^{1}\\int_{0}^{\\frac{3}{2}} (x^2+y^2+z^2)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Collapsed zero-volume region`,
        content: `\\int_{0}^{2}\\int_{1}^{1}\\int_{0}^{3} f\\,dz\\,dy\\,dx`,
      },
      {
        name: `Unicode integral symbols`,
        content: `∫_{-2}^{2}∫_0^2∫_0^1 h(x,y,z) dz dy dx`,
      },
      {
        name: `Sixteen-unit symmetric Cartesian cube`,
        content: `\\int_{-16}^{16}\\int_{-16}^{16}\\int_{-16}^{16}\\rho(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Far-offset rectangular octant`,
        content: `\\int_{12}^{16}\\int_{-16}^{-12}\\int_{9}^{15}\\frac{1}{1+x^2+y^2+z^2}\\,dz\\,dy\\,dx`,
      },
      {
        name: `All three reversed integration intervals`,
        content: `\\int_4^{-3}\\int_3^{-2}\\int_2^{-1}e^{-(x^2+y^2+z^2)}\\,dz\\,dy\\,dx`,
      },
      {
        name: `Reordered dy dz dx parabolic wedge`,
        content: `\\int_{-2}^{2}\\int_0^{1+x^2}\\int_{-z}^{z}(x^2+y^2+z^2)\\,dy\\,dz\\,dx`,
      },
      {
        name: `Reordered dz dx dy crossing saddle`,
        content: `\\int_{-2}^{2}\\int_0^{2-y^2}\\int_{x-y}^{x+y}\\operatorname{density}(x,y,z)\\,dz\\,dx\\,dy`,
      },
      {
        name: `Reordered dx dz dy nested wedge`,
        content: `\\int_{-2}^{2}\\int_0^{1+y^2}\\int_{y-z}^{y+z}\\cos(xyz)\\,dx\\,dz\\,dy`,
      },
      {
        name: `Reordered dy dx dz slanted tube`,
        content: `\\int_{-2}^{2}\\int_{-1}^{1}\\int_{z-x}^{z+x}\\sqrt{1+x^2+y^2+z^2}\\,dy\\,dx\\,dz`,
      },
      {
        name: `Reordered dx dy dz paraboloid slices`,
        content: `\\int_{-2}^{2}\\int_{-1}^{1}\\int_{y^2}^{2-y^2}\\ln(1+x^2+y^2+z^2)\\,dx\\,dy\\,dz`,
      },
      {
        name: `Radical-sided symmetric ellipsoid`,
        content: `\\int_{-2}^{2}\\int_{-\\sqrt{4-x^2}}^{\\sqrt{4-x^2}}\\int_{-\\sqrt{5-x^2-y^2}}^{\\sqrt{5-x^2-y^2}}f\\,dz\\,dy\\,dx`,
      },
      {
        name: `Wide paraboloid dome`,
        content: `\\int_{-2}^{2}\\int_{-\\sqrt{4-x^2}}^{\\sqrt{4-x^2}}\\int_0^{8-x^2-y^2}\\rho(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Sinusoidal ceiling and oscillating walls`,
        content: `\\int_{-\\pi}^{\\pi}\\int_{-1-\\cos x}^{1+\\cos x}\\int_{-1-\\sin y}^{1+\\sin x}e^{-(x^2+y^2+z^2)}\\,dz\\,dy\\,dx`,
      },
      {
        name: `Logarithmic tunnel with exponential ceiling`,
        content: `\\int_0^4\\int_{-\\ln(x+1)}^{\\ln(x+1)}\\int_0^{e^{-y^2}}\\frac{1}{1+x^2+y^2+z^2}\\,dz\\,dy\\,dx`,
      },
      {
        name: `Arctangent walls and hyperbolic slices`,
        content: `\\int_{-2}^{2}\\int_{-\\arctan x}^{\\arctan x}\\int_{-\\tanh y}^{\\tanh y}F(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Inverse-sine flared channel`,
        content: `\\int_{-0.8}^{0.8}\\int_{-\\arcsin x}^{\\arcsin x}\\int_{-\\sqrt{1+y^2}}^{\\sqrt{1+y^2}}\\rho(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Hyperbolic-cosine suspended canopy`,
        content: `\\int_{-2}^{2}\\int_{-1}^{1}\\int_{-\\cosh(y)}^{\\cosh(x/2)}h(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Rationally narrowing symmetric passage`,
        content: `\\int_{-4}^{4}\\int_{-1/(1+x^2)}^{1/(1+x^2)}\\int_{-1/(1+y^2)}^{1/(1+y^2)}f\\,dz\\,dy\\,dx`,
      },
      {
        name: `Fractional offset skew prism`,
        content: `\\int_{-3.5}^{2.75}\\int_{x/3-1.5}^{x/3+1.5}\\int_{y/2-x/4}^{y/2+x/4}\\operatorname{density}(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Opaque spherical-looking density in Cartesian coordinates`,
        content: `\\int_{-2}^{2}\\int_{-2}^{2}\\int_{-2}^{2}F(\\rho,\\theta,\\phi)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Named mass with nested quadratic bounds`,
        content: `M=\\int_{-2}^{2}\\int_0^{4-x^2}\\int_{-y/2}^{y/2}\\rho(x,y,z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Negative-height slices across all quadrants`,
        content: `\\int_{-3}^{3}\\int_{-2}^{2}\\int_{-4}^{x-y}\\sin(x+y+z)\\,dz\\,dy\\,dx`,
      },
      {
        name: `Offset nested cylinders in Cartesian slices`,
        content: `\\int_{-3}^{3}\\int_{-\\sqrt{10-x^2}}^{\\sqrt{10-x^2}}\\int_{-\\sqrt{12-x^2-y^2}}^{\\sqrt{12-x^2-y^2}}1\\,dz\\,dy\\,dx`,
      },
      {
        name: `Thin exponential ribbon`,
        content: `\\int_{-4}^{4}\\int_{-e^{-x^2}}^{e^{-x^2}}\\int_{-e^{-y^2}}^{e^{-y^2}}\\frac{1}{1+z^2}\\,dz\\,dy\\,dx`,
      },
      {
        name: `Reversed outer z with doubly dependent x faces`,
        content: `\\int_3^{-2}\\int_{z-1}^{z+1}\\int_{y-z}^{y+z}\\rho(x,y,z)\\,dx\\,dy\\,dz`,
      },
      {
        name: `Unicode reordered fractional wedge`,
        content: `∫_{-1.5}^{1.5}∫_{-z/2}^{z/2}∫_{y-z}^{y+z} (x^2+y^2+z^2) dx dy dz`,
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-b476f428852b.js.map
