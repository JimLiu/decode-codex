import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Cardioid radial boundary`,
        content: `\\int_{-\\pi}^{\\pi}\\int_{0}^{1+\\cos\\theta}f(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Minimum supported values`,
        content: `\\int_{0}^{2\\pi}\\int_{0}^{2}f(r,\\theta)r\\,dr\\,d\\theta`,
        initialValues: {
          rLower: 0,
          rUpper: 0,
          thetaLower: -20,
          thetaUpper: -20,
        },
      },
      {
        name: `Maximum supported values`,
        content: `\\int_{0}^{\\frac{\\pi}{2}}\\int_{0}^{3}g(r,\\theta)r\\,dr\\,d\\theta`,
        initialValues: {
          rLower: 20,
          rUpper: 20,
          thetaLower: 20,
          thetaUpper: 20,
        },
      },
      {
        name: `Annular sector`,
        content: `\\int_{\\frac{\\pi}{4}}^{\\frac{5\\pi}{4}}\\int_{1}^{3}f(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Reordered radius-first region`,
        content: `\\int_{0}^{3}\\int_{0}^{\\frac{\\pi}{2}}f(r,\\theta)r\\,d\\theta\\,dr`,
      },
      {
        name: `Limacon annular boundary`,
        content: `\\int_{0}^{2\\pi}\\int_{0.5}^{2+\\cos\\theta}\\rho(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Spiral sector`,
        content: `\\int_{0}^{2\\pi}\\int_{0}^{\\theta/2}f(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Wavy outer radius`,
        content: `\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\int_{0}^{2+\\sin(3\\theta)}e^{-r^2}r\\,dr\\,d\\theta`,
      },
      {
        name: `Variable angular ceiling`,
        content: `\\int_{0}^{3}\\int_{0}^{r}f(r,\\theta)r\\,d\\theta\\,dr`,
      },
      {
        name: `Symmetric logarithmic angle bounds`,
        content: `\\int_{0}^{4}\\int_{-\\ln(r+1)}^{\\ln(r+1)}\\rho(r,\\theta)r\\,d\\theta\\,dr`,
      },
      {
        name: `Curved inverse-trigonometric angles`,
        content: `\\int_{0}^{2}\\int_{-\\arctan r}^{\\arctan r}g(r,\\theta)r\\,d\\theta\\,dr`,
      },
      {
        name: `Shifted narrow annular sector`,
        content: `\\int_{-\\frac{3\\pi}{4}}^{-\\frac{\\pi}{4}}\\int_{2.25}^{3.5}f(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Reversed angular orientation`,
        content: `\\int_{\\pi}^{0}\\int_{1}^{3}f(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Reversed radial orientation`,
        content: `\\int_{0}^{\\pi}\\int_{3}^{1}f(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Opaque model-authored integrand`,
        content: `\\int_{0}^{2\\pi}\\int_{0}^{2}\\operatorname{density}(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Named polar mass`,
        content: `M=\\int_{-\\pi}^{\\pi}\\int_{0}^{2+\\cos\\theta}\\rho(r,\\theta)r\\,dr\\,d\\theta`,
      },
      {
        name: `Unicode polar differentials`,
        content: `∫_{0}^{π}∫_{0}^{2}f(r,θ)r dr dθ`,
      },
      {
        name: `Radial square-root boundary`,
        content: `\\int_{-1}^{1}\\int_{0}^{\\sqrt{4-\\theta^2}}f(r,\\theta)r\\,dr\\,d\\theta`,
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-3fcda88d3de5.js.map
