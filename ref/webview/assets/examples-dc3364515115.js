import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Scalar arc-length integral on a space curve`,
        content: `\\int_0^{2\\pi}(2+\\sin t)\\left\\lVert f'(t)\\right\\rVert\\,dt,\\quad f(t)=(\\cos t,\\sin t,2+\\sin t)`,
      },
      {
        name: `Non-unit-speed planar arc length`,
        content: `\\int_0^1 1\\,ds,\\quad r(t)=(t,t^2)`,
      },
      {
        name: `Scalar field composed with a curve`,
        content: `\\int_0^1h(r(t))\\,ds,\\quad r(t)=(2t,0),\\quad h(x,y)=x+y`,
      },
      {
        name: `Planar rotational vector-field work`,
        content: `\\int_0^{2\\pi}\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r'(t)\\,dt,\\quad \\mathbf r(t)=(\\cos t,\\sin t),\\quad \\mathbf F(x,y)=(-y,x)`,
      },
      {
        name: `Spatial vector-field work`,
        content: `\\int_0^1F(r(t))\\cdot r'(t)\\,dt,\\quad F(x,y,z)=(y,-x,z),\\quad r(t)=(\\cos t,\\sin t,t)`,
      },
      {
        name: `Negative vector-field work`,
        content: `\\int_0^{2\\pi}F(r(t))\\cdot r'(t)\\,dt,\\quad r(t)=(\\cos t,\\sin t),\\quad F(x,y)=(y,-x)`,
      },
      {
        name: `Evaluated integrand above a helix`,
        content: `\\int_0^{2\\pi}(2+\\sin t)\\,dt,\\quad f(t)=(\\cos t,\\sin t,t)`,
      },
      {
        name: `Circular curve dotted with its derivative`,
        content: `\\int_0^{2\\pi}f(t)\\cdot f'(t)\\,dt,\\quad f(t)=(\\cos t,\\sin t,2+\\sin t)`,
      },
      {
        name: `Explicit curve derivative`,
        content: `\\int_0^{2\\pi}f(t)\\cdot f'(t)\\,dt,\\quad f(t)=(\\cos t,\\sin t,2+\\sin t),\\quad f'(t)=(-\\sin t,\\cos t,\\cos t)`,
      },
      {
        name: `Polynomial curve dot product`,
        content: `\\int_0^2g(t)\\cdot g'(t)\\,dt,\\quad g(t)=(t,t^2,t^3)`,
      },
      {
        name: `Independent scalar integrand`,
        content: `\\int_0^3(1+t)\\,dt,\\quad f(t)=(t,t^2,4)`,
      },
      {
        name: `Curved parabolic path`,
        content: `\\int_{-2}^2(4-t^2)\\,dt,\\quad h(t)=(t,t^2/4,1+t)`,
      },
      {
        name: `Different parameter`,
        content: `\\int_0^{\\pi}(1+\\sin u)\\,du,\\quad trajectory(u)=(\\cos u,\\sin u,u)`,
      },
      {
        name: `Reverse-oriented dot product`,
        content: `\\int_2^{-1}p(s)\\cdot p'(s)\\,ds,\\quad p(s)=(s,s^2,1+s)`,
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-dc3364515115.js.map
