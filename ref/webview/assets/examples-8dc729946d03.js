import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Unit circle`,
        content: `f(t)=\\left[\\cos t,\\,\\sin t\\right]`,
      },
      { name: `Ellipse`, content: `r(t)=\\left[3\\cos t,\\,2\\sin t\\right]` },
      {
        name: `Shifted circle`,
        content: `c(t)=\\left[2+\\cos t,\\,-1+\\sin t\\right]`,
      },
      {
        name: `Lissajous figure`,
        content: `L(t)=\\left[\\sin(3t),\\,\\cos(2t)\\right]`,
      },
      {
        name: `Cycloid`,
        content: `c(t)=\\left[t-\\sin t,\\,1-\\cos t\\right]`,
      },
      {
        name: `Cardioid`,
        content: `r(t)=\\left[(1+\\cos t)\\cos t,\\,(1+\\cos t)\\sin t\\right]`,
      },
      {
        name: `Archimedean spiral`,
        content: `s(t)=\\left[t\\cos t,\\,t\\sin t\\right]`,
      },
      {
        name: `Rose curve`,
        content: `p(t)=\\left[\\cos(3t)\\cos t,\\,\\cos(3t)\\sin t\\right]`,
      },
      { name: `Straight line`, content: `g(t)=\\left[1+3t,\\,2t\\right]` },
      {
        name: `Point-direction line`,
        content: `r(t)=\\left(1,2\\right)+t\\left(3,4\\right)`,
      },
      { name: `Parabola`, content: `p(t)=\\left[t,\\,t^2\\right]` },
      { name: `Cubic curve`, content: `q(t)=\\left[t^3-3t,\\,t^2-1\\right]` },
      {
        name: `Rational curve`,
        content: `h(t)=\\left[\\frac{t}{1+t^2},\\,\\frac{1}{1+t^2}\\right]`,
      },
      {
        name: `Greek parameter`,
        content: `r(\\theta)=\\left[2\\cos\\theta,\\,\\sin\\theta\\right]`,
        initialValues: { t: 1.5707963267948966 },
      },
      {
        name: `Indexed parameter`,
        content: `r(u_1)=\\left[1+3u_1,\\,2u_1\\right]`,
      },
      {
        name: `Column-vector form`,
        content: `h(s)=\\begin{pmatrix}s\\\\s^2\\end{pmatrix}`,
      },
      {
        name: `Minimum supported values`,
        content: `f(t)=\\left[\\cos t,\\,\\sin t\\right]`,
        initialValues: { t: -12.566370614359172 },
      },
      {
        name: `Maximum supported values`,
        content: `f(t)=\\left[\\cos t,\\,\\sin t\\right]`,
        initialValues: { t: 12.566370614359172 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-8dc729946d03.js.map
