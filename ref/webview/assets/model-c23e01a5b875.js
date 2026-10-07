import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BLOCKCHAIN_HASH_CHAIN`),
      (n = `blockchain-hash-chain-v1`),
      (r = {
        chainState: {
          kind: `enum`,
          defaultValue: `original`,
          allowedValues: [
            `original`,
            `tamper_block_1`,
            `tamper_block_2`,
            `tamper_block_3`,
          ],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (a(),
      (o = i.parameters.chainState.defaultValue),
      (s = i.parameters.chainState.allowedValues),
      (c = `00000000`),
      (l = [`GENESIS`, `ALICE>BOB:4`, `BOB>CHEN:2`, `CHEN>DANA:1`]),
      (u = [`GENESIS`, `ALICE>BOB:8`, `BOB>CHEN:9`, `CHEN>DANA:6`]),
      (d = {
        original: -1,
        tamper_block_1: 1,
        tamper_block_2: 2,
        tamper_block_3: 3,
      }),
      (f = (e) => ({
        chainState: s.includes(e.chainState) ? e.chainState : o,
      })),
      (p = (e) => d[e]),
      (m = (e) => s.find((t) => p(t) === e) ?? o),
      (h = (e) => {
        let t = 2166136261;
        for (let n = 0; n < e.length; n += 1)
          ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)));
        return (t >>> 0).toString(16).padStart(8, `0`);
      }),
      (g = (e, t, n) => h(`${e}|${t}|${n}`)),
      (_ = () => {
        let e = c;
        return l.map((t, n) => {
          let r = g(n, t, e),
            i = { index: n, payload: t, previousHash: e, hash: r };
          return ((e = r), i);
        });
      }),
      (v = _()),
      (y = (e) => {
        let { chainState: t } = f(e),
          n = p(t),
          r = c;
        return v.map((e) => {
          let t = e.index === n,
            i = t ? u[e.index] : e.payload,
            a = g(e.index, i, r),
            o = e.previousHash === r,
            s = e.hash === a,
            c = {
              index: e.index,
              originalPayload: e.payload,
              payload: i,
              storedPreviousHash: e.previousHash,
              originalHash: e.hash,
              calculatedPreviousHash: r,
              calculatedHash: a,
              isTampered: t,
              previousHashMatches: o,
              blockHashMatches: s,
              isValid: o && s,
            };
          return ((r = a), c);
        });
      }),
      (b = (e) => e.find((e) => !e.isValid)?.index ?? -1));
  }))();
}
export {
  b as a,
  f as c,
  m as i,
  a as l,
  o as n,
  p as o,
  y as r,
  x as s,
  s as t,
  i as u,
};
//# sourceMappingURL=model-c23e01a5b875.js.map
