import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((r = 0.5),
      (i = { x: 80, y: 0 }),
      (a = 170),
      (o = 20),
      (s = {
        viewBoxSize: 160,
        frontFace: { leftX: 0, rightX: 120, bottomY: 160 },
      }),
      (c = {
        viewBoxWidth: 160,
        assetViewBox: { width: 161, height: 191 },
        strokeInset: r,
        apex: i,
        defaultBodyHeight: a - i.y,
        base: { radiusY: 20 },
      }),
      (l = {
        viewBoxWidth: 161,
        strokeInset: r,
        centerX: 80.5,
        radiusX: 80,
        capRadiusY: 20,
        topCenterY: o,
        defaultBodyHeight: 160,
      }),
      (u = (e) => {
        let t = c.apex.y + e;
        return { baseCenterY: t, viewBoxHeight: t + c.base.radiusY };
      }),
      (d = (e) => {
        let t = l.topCenterY + e;
        return {
          bottomCenterY: t,
          topFaceBottomY: l.topCenterY + l.capRadiusY,
          viewBoxHeight: t + l.capRadiusY + l.strokeInset * 2,
        };
      }),
      (f = (e) => Math.max(0, e - l.capRadiusY * 2 - l.strokeInset * 2)),
      (p = (e) => {
        let t = l.centerX - l.radiusX,
          n = l.centerX + l.radiusX,
          r = l.topCenterY + e,
          i = r + l.capRadiusY;
        return `M ${t} ${l.topCenterY}V${r}C${t} ${r + 11.046} 36.3172 ${i} ${l.centerX} ${i}C124.683 ${i} ${n} ${r + 11.046} ${n} ${r}V${l.topCenterY}Z`;
      }));
  }))();
}
var h;
function g() {
  return (g = e(() => {
    h = `<svg width="161" height="191" viewBox="0 0 161 191" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M76.8853 7.62785C78.3304 4.57841 82.6696 4.57841 84.1147 7.62785L159.944 167.647C160.314 168.428 160.5 169.214 160.5 170C160.5 181.046 124.683 190 80.5 190C36.3172 190 0.5 181.046 0.5 170C0.5 169.214 0.685509 168.428 1.05556 167.647L76.8853 7.62785Z" fill="url(#paint0_linear_2_2)"/>
<path d="M160.5 170C160.5 181.046 124.683 190 80.5 190C36.3172 190 0.5 181.046 0.5 170C0.5 158.954 36.3172 150 80.5 150C124.683 150 160.5 158.954 160.5 170Z" fill="var(--geometry-shape-cap-fill)"/>
<path d="M1.05469 167.647C5.82435 157.582 39.957 150 80.4991 150C121.041 150 155.174 157.582 159.944 167.647" stroke="var(--geometry-shape-stroke)" stroke-width="1" stroke-linecap="round" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>
<path d="M159.944 167.647L84.1147 7.62785C82.6696 4.57841 78.3304 4.57841 76.8853 7.62785L1.05556 167.647C0.685509 168.428 0.5 169.214 0.5 170C0.5 181.046 36.3172 190 80.5 190C124.683 190 160.5 181.046 160.5 170C160.5 169.214 160.314 168.428 159.944 167.647Z" stroke="var(--geometry-shape-stroke)" stroke-width="1" vector-effect="non-scaling-stroke"/>
<defs>
<linearGradient id="paint0_linear_2_2" x1="160.5" y1="95" x2="0.5" y2="95" gradientUnits="userSpaceOnUse">
<stop stop-color="var(--geometry-shape-fill-shade)"/>
<stop offset="0.168269" stop-color="var(--geometry-shape-fill-highlight)"/>
<stop offset="0.360577" stop-color="var(--geometry-shape-fill-shade)"/>
<stop offset="0.625" stop-color="var(--geometry-shape-fill-highlight)"/>
<stop offset="1" stop-color="var(--geometry-shape-fill-shade)"/>
</linearGradient>
</defs>
</svg>
`;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ = `<svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M160 0V120L120 160H0V40L40 0H160Z" fill="url(#paint0_radial_1_2)"/>
<path d="M160 0V120L120 160H0V40L40 0H160Z" fill="none" stroke="var(--geometry-shape-stroke)" stroke-width="2" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="4" vector-effect="non-scaling-stroke" clip-path="url(#cube_inside_stroke_clip)"/>
<path d="M0 40H120V160M120 40L160 0" fill="none" stroke="var(--geometry-shape-stroke)" stroke-width="1" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="4" vector-effect="non-scaling-stroke"/>
<defs>
<clipPath id="cube_inside_stroke_clip" clipPathUnits="userSpaceOnUse">
<path d="M160 0V120L120 160H0V40L40 0H160Z"/>
</clipPath>
<radialGradient id="paint0_radial_1_2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(57 59) rotate(53.221) scale(126.1 137.737)">
<stop stop-color="var(--geometry-shape-fill-highlight)"/>
<stop offset="0.985577" stop-color="var(--geometry-shape-fill-shade)"/>
</radialGradient>
</defs>
</svg>
`;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y = `<svg width="161" height="201" viewBox="0 0 161 201" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="1" y="20.5" width="159" height="159" fill="url(#paint0_linear_1675_2232)" stroke="var(--geometry-shape-stroke)" stroke-width="1" vector-effect="non-scaling-stroke"/>
<ellipse cx="80.5" cy="180" rx="80" ry="20" fill="var(--geometry-shape-cap-fill)"/>
<path d="M0.5 180C0.5 168.954 36.3172 160 80.5 160C124.683 160 160.5 168.954 160.5 180" stroke="var(--geometry-shape-stroke)" stroke-width="1" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>
<path d="M0.5 180C0.5 191.046 36.3172 200 80.5 200C124.683 200 160.5 191.046 160.5 180" stroke="var(--geometry-shape-stroke)" stroke-width="1" vector-effect="non-scaling-stroke"/>
<path d="M80.5 0.5C102.563 0.5 122.52 2.736 136.947 6.34277C144.165 8.14712 149.97 10.2878 153.959 12.6455C157.981 15.023 160 17.5245 160 20C160 22.4755 157.981 24.977 153.959 27.3545C149.97 29.7122 144.165 31.8529 136.947 33.6572C122.52 37.264 102.563 39.5 80.5 39.5C58.4372 39.5 38.4798 37.264 24.0527 33.6572C16.8353 31.8529 11.0299 29.7122 7.04102 27.3545C3.01877 24.977 1 22.4755 1 20C1 17.5245 3.01877 15.023 7.04102 12.6455C11.0299 10.2878 16.8353 8.14712 24.0527 6.34277C38.4798 2.73601 58.4372 0.5 80.5 0.5Z" fill="var(--geometry-shape-top-fill)" stroke="var(--geometry-shape-stroke)" stroke-width="1" vector-effect="non-scaling-stroke"/>
<defs>
<linearGradient id="paint0_linear_1675_2232" x1="160.5" y1="100" x2="0.5" y2="100" gradientUnits="userSpaceOnUse">
<stop stop-color="var(--geometry-shape-fill-shade)"/>
<stop offset="0.168269" stop-color="var(--geometry-shape-fill-highlight)"/>
<stop offset="0.360577" stop-color="var(--geometry-shape-fill-shade)"/>
<stop offset="0.625" stop-color="var(--geometry-shape-fill-highlight)"/>
<stop offset="1" stop-color="var(--geometry-shape-fill-shade)"/>
</linearGradient>
</defs>
</svg>
`;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x = `<svg width="176" height="176" viewBox="0 0 176 176" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="88" cy="88" r="87.5" fill="url(#paint0_radial_1631_2245)" stroke="var(--geometry-shape-stroke)" stroke-width="1" vector-effect="non-scaling-stroke"/>
<defs>
<radialGradient id="paint0_radial_1631_2245" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(62.7 64.9) rotate(53.221) scale(138.71 151.511)">
<stop stop-color="var(--geometry-shape-fill-highlight)"/>
<stop offset="0.495192" stop-color="var(--geometry-shape-fill-shade)"/>
</radialGradient>
</defs>
</svg>
`;
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((C = t()),
      g(),
      v(),
      b(),
      S(),
      m(),
      (w = n()),
      (T = `var(--geometry-shape-fill-highlight)`),
      (E = `var(--geometry-shape-fill-shade)`),
      (D = `var(--geometry-shape-cap-fill)`),
      (O = `var(--geometry-shape-top-fill)`),
      (k = `var(--geometry-shape-stroke)`),
      (A = {
        "--geometry-shape-fill-highlight": `var(--bg-primary, #ffffff)`,
        "--geometry-shape-fill-shade": `color-mix(in srgb, var(--bg-primary, #ffffff) 90.5%, var(--text-primary, #0d0d0d))`,
        "--geometry-shape-cap-fill": `color-mix(in srgb, var(--bg-primary, #ffffff) 89.25%, var(--text-primary, #0d0d0d))`,
        "--geometry-shape-top-fill": `color-mix(in srgb, var(--bg-primary, #ffffff) 97.5%, var(--text-primary, #0d0d0d))`,
        "--geometry-shape-stroke": `color-mix(in srgb, var(--bg-primary, #ffffff) 66.95%, var(--text-primary, #0d0d0d))`,
      }),
      (j = /^<svg[^>]*>\s*/),
      (M = /\s*<\/svg>\s*$/),
      (N = (e, t) => `${e.replace(/:/g, ``)}-${t}`),
      (P = ({
        bottomCenterY: e,
        gradientId: t,
        shellFillOpacity: n,
        viewBoxHeight: r,
      }) => {
        let i = Math.max(0, e - l.topCenterY - 1),
          a = e - l.capRadiusY,
          o = e + l.capRadiusY;
        return `
    <rect x="1" y="${l.topCenterY + l.strokeInset}" width="${l.radiusX * 2 - 1}" height="${i}" fill="url(#${t})" fill-opacity="${n}"/>
    <path d="M1 ${l.topCenterY + l.strokeInset}V${e - l.strokeInset}M160 ${l.topCenterY + l.strokeInset}V${e - l.strokeInset}" stroke="${k}" stroke-width="1" vector-effect="non-scaling-stroke"/>
    <ellipse cx="${l.centerX}" cy="${e}" rx="${l.radiusX}" ry="${l.capRadiusY}" fill="${D}" fill-opacity="${n}"/>
    <path d="M0.5 ${e}C0.5 ${e - 11.046} 36.3172 ${a} 80.5 ${a}C124.683 ${a} 160.5 ${e - 11.046} 160.5 ${e}" stroke="${k}" stroke-width="1" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>
    <path d="M0.5 ${e}C0.5 ${e + 11.046} 36.3172 ${o} 80.5 ${o}C124.683 ${o} 160.5 ${e + 11.046} 160.5 ${e}" stroke="${k}" stroke-width="1" vector-effect="non-scaling-stroke"/>
    <path d="M80.5 0.5C102.563 0.5 122.52 2.736 136.947 6.34277C144.165 8.14712 149.97 10.2878 153.959 12.6455C157.981 15.023 160 17.5245 160 20C160 22.4755 157.981 24.977 153.959 27.3545C149.97 29.7122 144.165 31.8529 136.947 33.6572C122.52 37.264 102.563 39.5 80.5 39.5C58.4372 39.5 38.4798 37.264 24.0527 33.6572C16.8353 31.8529 11.0299 29.7122 7.04102 27.3545C3.01877 24.977 1 22.4755 1 20C1 17.5245 3.01877 15.023 7.04102 12.6455C11.0299 10.2878 16.8353 8.14712 24.0527 6.34277C38.4798 2.73601 58.4372 0.5 80.5 0.5Z" fill="${O}" fill-opacity="${n}" stroke="${k}" stroke-width="1" vector-effect="non-scaling-stroke"/>
    <defs>
      <linearGradient id="${t}" x1="160.5" y1="${r / 2}" x2="0.5" y2="${r / 2}" gradientUnits="userSpaceOnUse">
        <stop stop-color="${E}"/>
        <stop offset="0.168269" stop-color="${T}"/>
        <stop offset="0.360577" stop-color="${E}"/>
        <stop offset="0.625" stop-color="${T}"/>
        <stop offset="1" stop-color="${E}"/>
      </linearGradient>
    </defs>
  `;
      }),
      (F = ({ baseCenterY: e, gradientId: t, viewBoxHeight: n }) => {
        let r = e - 2.353,
          i = e - c.base.radiusY;
        return `
    <path d="M80 0L159.444 ${r}C159.814 ${r + 0.781} 160 ${r + 1.567} 160 ${e}C160 ${e + 11.046} 124.183 ${n} 80 ${n}C35.8172 ${n} 0 ${e + 11.046} 0 ${e}C0 ${r + 1.567} 0.185509 ${r + 0.781} 0.555562 ${r}L80 0Z" fill="url(#${t})"/>
    <ellipse cx="80" cy="${e}" rx="80" ry="${c.base.radiusY}" fill="${D}"/>
    <path d="M0.554688 ${r}C5.32435 ${e - 12.418} 39.457 ${i} 79.9991 ${i}C120.541 ${i} 154.674 ${e - 12.418} 159.444 ${r}" stroke="${k}" stroke-width="1" stroke-linecap="round" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>
    <path d="M159.444 ${r}L80 0L0.555562 ${r}C0.185509 ${r + 0.781} 0 ${r + 1.567} 0 ${e}C0 ${e + 11.046} 35.8172 ${n} 80 ${n}C124.183 ${n} 160 ${e + 11.046} 160 ${e}C160 ${r + 1.567} 159.814 ${r + 0.781} 159.444 ${r}Z" stroke="${k}" stroke-width="1" vector-effect="non-scaling-stroke"/>
    <defs>
      <linearGradient id="${t}" x1="${c.viewBoxWidth}" y1="${n / 2}" x2="0" y2="${n / 2}" gradientUnits="userSpaceOnUse">
        <stop stop-color="${E}"/>
        <stop offset="0.168269" stop-color="${T}"/>
        <stop offset="0.360577" stop-color="${E}"/>
        <stop offset="0.625" stop-color="${T}"/>
        <stop offset="1" stop-color="${E}"/>
      </linearGradient>
    </defs>
  `;
      }),
      (I = (e) =>
        e
          .replaceAll(`&`, `&amp;`)
          .replaceAll(`<`, `&lt;`)
          .replaceAll(`>`, `&gt;`)
          .replaceAll(`"`, `&quot;`)
          .replaceAll(`'`, `&apos;`)),
      (L = (e, t) =>
        Object.entries(t).reduce(
          (e, [t, n]) => e.replaceAll(t, n),
          e.replace(j, ``).replace(M, ``),
        )),
      (R = (e, t) =>
        t === 1
          ? e
          : e.replaceAll(
              /<(circle|ellipse|path|rect) /g,
              `<$1 fill-opacity="${t}" `,
            )),
      (z = ({
        preserveAspectRatio: e = `xMidYMid meet`,
        style: t,
        svgMarkup: n,
        title: r,
        viewBox: i,
        ...a
      }) => {
        "use forget";
        let o = a[`aria-label`],
          s = r == null && o == null,
          c = `${r == null ? `` : `<title>${I(r)}</title>`}${n}`;
        return (0, w.jsx)(`svg`, {
          ...a,
          viewBox: i,
          fill: `none`,
          preserveAspectRatio: e,
          style: { ...A, ...t },
          role: s ? void 0 : `img`,
          "aria-hidden": s ? !0 : void 0,
          children: (0, w.jsx)(`g`, { dangerouslySetInnerHTML: { __html: c } }),
        });
      }),
      (B = (e) => {
        "use forget";
        let t = (0, C.useId)(),
          n = N(t, `cube-gradient`),
          r = N(t, `cube-inside-stroke-clip`);
        return (0, w.jsx)(z, {
          ...e,
          viewBox: `0 0 ${s.viewBoxSize} ${s.viewBoxSize}`,
          svgMarkup: L(_, { cube_inside_stroke_clip: r, paint0_radial_1_2: n }),
        });
      }),
      (V = ({ coneBodyHeight: e, ...t }) => {
        "use forget";
        let n = N((0, C.useId)(), `cone-gradient`),
          r = e == null,
          i = r || !Number.isFinite(e) ? c.defaultBodyHeight : Math.max(0, e),
          { baseCenterY: a, viewBoxHeight: o } = u(i),
          s = r ? c.assetViewBox.width : c.viewBoxWidth,
          l = r ? c.assetViewBox.height : o,
          d = r
            ? L(h, { paint0_linear_2_2: n, paint0_linear_1662_5878: n })
            : F({ baseCenterY: a, gradientId: n, viewBoxHeight: l });
        return (0, w.jsx)(z, { ...t, viewBox: `0 0 ${s} ${l}`, svgMarkup: d });
      }),
      (H = ({ cylinderBodyHeight: e, shellFillOpacity: t = 1, ...n }) => {
        "use forget";
        let r = N((0, C.useId)(), `cylinder-gradient`),
          i =
            e == null || !Number.isFinite(e)
              ? l.defaultBodyHeight
              : Math.max(0, e),
          { bottomCenterY: a, viewBoxHeight: o } = d(i),
          s =
            e == null
              ? R(L(y, { paint0_linear_1675_2232: r }), t)
              : P({
                  bottomCenterY: a,
                  gradientId: r,
                  shellFillOpacity: t,
                  viewBoxHeight: o,
                });
        return (0, w.jsx)(z, {
          ...n,
          viewBox: `0 0 ${l.viewBoxWidth} ${o}`,
          svgMarkup: s,
        });
      }),
      (U = (e) => {
        "use forget";
        let t = N((0, C.useId)(), `sphere-gradient`);
        return (0, w.jsx)(z, {
          ...e,
          viewBox: `0 0 176 176`,
          svgMarkup: L(x, { paint0_radial_1631_2245: t }),
        });
      }));
  }))();
}
export {
  W as a,
  l as c,
  d,
  p as f,
  U as i,
  u as l,
  B as n,
  c as o,
  m as p,
  H as r,
  s,
  V as t,
  f as u,
};
//# sourceMappingURL=geometry-shapes-e8be07501c19.js.map
