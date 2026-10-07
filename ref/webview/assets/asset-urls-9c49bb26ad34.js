import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t =
      `` +
      new URL(`animal-cell-v1@3x-b33522b4e3a7.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var r;
function i() {
  return (i = e(() => {
    r =
      `` +
      new URL(`bacterium-v1@3x-94302a0e60af.webp?as=url`, import.meta.url).href;
  }))();
}
var a;
function o() {
  return (o = e(() => {
    a =
      `` +
      new URL(
        `compound-microscope-v1@3x-e464da0c0a91.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var s;
function c() {
  return (c = e(() => {
    s =
      `` +
      new URL(`plant-cell-v1@3x-80f6f8ab8bca.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var l, u;
function d() {
  return (d = e(() => {
    (n(),
      i(),
      o(),
      c(),
      (l = t.slice(0, t.lastIndexOf(`/`) + 1)),
      (u = {
        "animal-cell-v1@3x.webp": t,
        "bacterium-v1@3x.webp": r,
        "compound-microscope-v1@3x.webp": a,
        "plant-cell-v1@3x.webp": s,
      }));
  }))();
}
export { d as n, u as r, l as t };
//# sourceMappingURL=asset-urls-9c49bb26ad34.js.map
