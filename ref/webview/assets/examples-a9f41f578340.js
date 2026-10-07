import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      { name: `Helix`, content: `f(t)=\\left[\\cos t,\\,\\sin t,\\,t\\right]` },
      { name: `Straight line`, content: `g(t)=\\left(1+3t,\\,2t,\\,4\\right)` },
      {
        name: `Point-direction line`,
        content: `r(t)=\\left(1,2,3\\right)+t\\left(4,5,6\\right)`,
      },
      {
        name: `Parabolic space curve`,
        content: `p(t)=\\left[t,\\,t^2,\\,t/2\\right]`,
      },
      {
        name: `Different parameter`,
        content: `trajectory(u)=\\left[2\\cos u,\\,\\sin u,\\,u\\right]`,
        initialValues: { t: 1.5707963267948966 },
      },
      {
        name: `Indexed curve parameter`,
        content: `r(u_1)=\\left[1+3u_1,\\,2u_1,\\,4\\right]`,
      },
      {
        name: `Alternative Latin parameter`,
        content: `h(w)=\\left[w,\\,w^2,\\,w/2\\right]`,
      },
      {
        name: `Greek-parameter helix`,
        content: `r(\\theta)=\\left[\\cos\\theta,\\,\\sin\\theta,\\,\\theta\\right]`,
      },
      {
        name: `Minimum supported values`,
        content: `f(t)=\\left[\\cos t,\\,\\sin t,\\,t\\right]`,
        initialValues: { t: -12.566370614359172 },
      },
      {
        name: `Maximum supported values`,
        content: `f(t)=\\left[\\cos t,\\,\\sin t,\\,t\\right]`,
        initialValues: { t: 12.566370614359172 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-a9f41f578340.js.map
