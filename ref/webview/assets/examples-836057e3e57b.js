import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        content: `f(t,s)=\\left[t\\cos s,\\,t\\sin s,\\,s\\right]`,
        name: `Minimum supported values`,
        initialValues: { t: -2, s: -6.283185307179586 },
      },
      {
        content: `f(t,s)=\\left[t\\cos s,\\,t\\sin s,\\,s\\right]`,
        name: `Maximum supported values`,
        initialValues: { t: 2, s: 6.283185307179586 },
      },
      {
        content: `f(t,s)=\\left[t\\cos s,\\,t\\sin s,\\,s\\right]`,
        name: `Positive quarter turn`,
        initialValues: { t: 1.5, s: 1.5707963267948966 },
      },
      {
        content: `f(s,t)=\\left[t\\cos s,\\,t\\sin s,\\,s\\right]`,
        name: `Negative half turn`,
        initialValues: { t: -1.5, s: -3.141592653589793 },
      },
      {
        content: `g(u,v)=\\left[u,\\,v,\\,u^2+v^2\\right]`,
        name: `Paraboloid`,
      },
      {
        content: `g(v,u)=\\left[u,\\,v,\\,u^2+v^2\\right]`,
        name: `Paraboloid with reversed variables`,
      },
      {
        content: `h(a,b)=\\left[a,\\,b,\\,a^2-b^2\\right]`,
        name: `Saddle with a and b`,
      },
      {
        content: `r(x,y)=\\left[x,\\,y,\\,x*y\\right]`,
        name: `Cartesian-variable saddle`,
      },
      {
        content: `P(p,q)=\\left[p+q,\\,p-q,\\,2*p+q\\right]`,
        name: `Tilted plane`,
      },
      {
        content: `F(u_1,v_2)=\\left[u_1,\\,v_2,\\,u_1*v_2\\right]`,
        name: `Indexed surface parameters`,
      },
      {
        content: `G(\\alpha,\\beta)=\\left[\\alpha,\\,\\beta,\\,\\alpha^2+\\beta^2\\right]`,
        name: `Greek-variable paraboloid`,
      },
      {
        content: `C(r,\\theta)=\\left[r\\cos\\theta,\\,r\\sin\\theta,\\,\\theta\\right]`,
        name: `Cylindrical helicoid`,
      },
      {
        content: `T(\\theta,\\phi)=\\left[(2+\\cos\\theta)\\cos\\phi,\\,(2+\\cos\\theta)\\sin\\phi,\\,\\sin\\theta\\right]`,
        name: `Torus with two angular variables`,
      },
      {
        content: `S(\\theta,\\phi)=\\left[\\sin(\\theta)*\\cos(\\phi),\\,\\sin(\\theta)*\\sin(\\phi),\\,\\cos(\\theta)\\right]`,
        name: `Sphere with angular variables`,
      },
      {
        content: `H(\\rho,\\theta)=\\left[\\rho*\\cos(\\theta),\\,\\rho*\\sin(\\theta),\\,\\theta\\right]`,
        name: `Polar-variable helicoid`,
      },
      {
        content: `W(m,n)=\\left[m,\\,n,\\,\\sin(m)\\cos(n)\\right]`,
        name: `Rippled graph`,
      },
      {
        content: `R(p,q)=\\left[(2+p*\\cos(q/2))*\\cos(q),\\,(2+p*\\cos(q/2))*\\sin(q),\\,p*\\sin(q/2)\\right]`,
        name: `Twisted ribbon`,
      },
      {
        content: `K(a,b)=\\left[\\cosh(a)\\cos(b),\\,\\cosh(a)\\sin(b),\\,\\sinh(a)\\right]`,
        name: `Hyperboloid`,
      },
      {
        content: `M(p,q)=\\left[p,\\,q,\\,p^3-3*p*q^2\\right]`,
        name: `Monkey saddle`,
      },
      {
        content: `E(x,y)=\\left[x,\\,y,\\,\\exp(-(x^2+y^2))\\right]`,
        name: `Gaussian hill`,
      },
      {
        content: `B(u,v)=\\begin{bmatrix}u\\\\v\\\\u*v\\end{bmatrix}`,
        name: `Matrix-valued surface notation`,
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-836057e3e57b.js.map
