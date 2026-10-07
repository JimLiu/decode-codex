import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `VECTOR_FIELD_CURL_DIVERGENCE`),
      (n = `vector-field-curl-divergence-v1`),
      (r = `\\begin{aligned}\\operatorname{div}\\mathbf F&=\\nabla\\cdot\\mathbf F\\\\\\operatorname{curl}\\mathbf F&=\\nabla\\times\\mathbf F\\end{aligned}`),
      (i = {
        field: {
          kind: `enum`,
          defaultValue: `rotation`,
          allowedValues: [`source`, `sink`, `rotation`, `saddle`],
        },
        strength: { kind: `number`, defaultValue: 0.85, min: 0.35, max: 1.45 },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-2a06847ff944.js.map
