import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `IEEE_754_FLOATING_POINT`),
      (n = `ieee-754-floating-point-v1`),
      (r = `x=(-1)^s(1.f)_2\\,2^{E-\\mathrm{bias}}`),
      (i = {
        precision: {
          kind: `enum`,
          defaultValue: `single`,
          allowedValues: [`single`, `double`],
        },
      }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (o(),
      (s = [
        `negative-normal`,
        `negative-small-normal`,
        `negative-subnormal`,
        `negative-zero`,
        `subnormal`,
        `small-normal`,
        `positive-normal`,
        `positive-infinity`,
        `nan`,
      ]),
      (c = s.indexOf(`negative-normal`)),
      (l = {
        precision: `single`,
        totalBits: 32,
        exponentBits: 8,
        fractionBits: 23,
        significandBits: 24,
        bias: 127,
      }),
      (u = {
        precision: `double`,
        totalBits: 64,
        exponentBits: 11,
        fractionBits: 52,
        significandBits: 53,
        bias: 1023,
      }),
      (d = (e) => ({
        precision:
          e.precision === `single` || e.precision === `double`
            ? e.precision
            : a.parameters.precision.defaultValue,
        example:
          typeof e.example == `number` && Number.isFinite(e.example)
            ? Math.min(s.length - 1, Math.max(0, Math.round(e.example)))
            : c,
      })),
      (f = (e, t) => {
        switch (e) {
          case `negative-normal`:
            return -13.25;
          case `negative-small-normal`:
            return -0.15625;
          case `negative-subnormal`:
            return t.precision === `single` ? -(2 ** -149) : -Number.MIN_VALUE;
          case `negative-zero`:
            return -0;
          case `subnormal`:
            return t.precision === `single` ? 2 ** -149 : Number.MIN_VALUE;
          case `small-normal`:
            return 0.15625;
          case `positive-normal`:
            return 13.25;
          case `positive-infinity`:
            return 1 / 0;
          case `nan`:
            return NaN;
        }
      }),
      (p = (e, t) => {
        let n = new DataView(new ArrayBuffer(t === `single` ? 4 : 8));
        return t === `single`
          ? (n.setFloat32(0, e, !1),
            n.getUint32(0, !1).toString(2).padStart(32, `0`))
          : (n.setFloat64(0, e, !1),
            n.getUint32(0, !1).toString(2).padStart(32, `0`) +
              n.getUint32(4, !1).toString(2).padStart(32, `0`));
      }),
      (m = (e) => {
        let t = d(e),
          n = t.precision === `single` ? l : u,
          r = s[t.example],
          i = f(r, n),
          a = p(i, n.precision),
          o = a[0],
          c = a.slice(1, n.exponentBits + 1),
          m = a.slice(n.exponentBits + 1),
          h = Number.parseInt(c, 2),
          g = h === 2 ** n.exponentBits - 1,
          _ = !m.includes(`1`),
          v =
            h === 0
              ? _
                ? `zero`
                : `subnormal`
              : g
                ? _
                  ? `infinity`
                  : `nan`
                : `normal`;
        return {
          values: t,
          format: n,
          example: r,
          value: i,
          signBit: o,
          exponentBits: c,
          fractionBits: m,
          storedExponent: h,
          unbiasedExponent:
            v === `normal` ? h - n.bias : v === `subnormal` ? 1 - n.bias : null,
          hiddenBit: v === `normal` ? 1 : v === `subnormal` ? 0 : null,
          classification: v,
          binaryMagnitude:
            r === `positive-normal` || r === `negative-normal`
              ? `1101.01`
              : r === `small-normal` || r === `negative-small-normal`
                ? `0.00101`
                : null,
          normalizedFraction:
            v === `normal` ? m.replace(/0+$/, ``) || `0` : null,
        };
      }));
  }))();
}
export { d as a, h as i, s as n, o, m as r, a as s, c as t };
//# sourceMappingURL=model-cdb21fd8d79e.js.map
