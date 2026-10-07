import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CPU_FETCH_DECODE_EXECUTE`),
      (n = `cpu-fetch-decode-execute-v1`),
      (r = {
        instructionExample: {
          kind: `enum`,
          defaultValue: `load`,
          allowedValues: [`load`, `add`, `branch`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.instructionExample),
      (s = o.allowedValues),
      (c = {
        min: 0,
        max: s.length - 1,
        step: 1,
        defaultValue: o.defaultValue,
      }),
      (l = { min: 0, max: 8, step: 1 }),
      (u = (e) => Math.max(0, s.indexOf(e))),
      (d = (e) =>
        s[Math.min(Math.max(Math.round(e), 0), s.length - 1)] ??
        c.defaultValue),
      (f = (e) => ({
        instructionExample: s.includes(e.instructionExample ?? ``)
          ? e.instructionExample
          : c.defaultValue,
        step: Number.isFinite(e.step)
          ? Math.min(Math.max(Math.round(e.step ?? 0), 0), l.max)
          : 0,
      })),
      (p = (e) => {
        let t = f(e),
          n = t.instructionExample === `branch`,
          r = t.instructionExample === `add`,
          i = n ? `JUMP 24` : r ? `ADD 42` : `LOAD 42`,
          a = n ? 24 : 21,
          o = n ? `LOAD 42` : `STORE 43`,
          s = r || n ? 5 : 2,
          c = r ? s + 7 : n ? s : 7,
          l =
            t.step <= 4
              ? `fetch`
              : t.step === 5
                ? `decode`
                : t.step <= 7
                  ? `execute`
                  : `next-fetch`,
          u =
            t.step === 0
              ? `ready`
              : t.step === 1
                ? `pc-mar`
                : t.step === 2
                  ? `address`
                  : t.step === 3
                    ? `data`
                    : t.step === 4
                      ? `mdr-cir`
                      : t.step === 5
                        ? `decode`
                        : t.step === 6
                          ? n
                            ? `branch`
                            : `operand`
                          : t.step === 7
                            ? n
                              ? `branch`
                              : r
                                ? `alu`
                                : `load`
                            : `pc-mar`,
          d =
            t.step === 0 || t.step === 2 || (n && t.step === 7)
              ? `PC`
              : t.step === 1 || t.step === 8
                ? `MAR`
                : t.step === 3 || (!n && t.step === 6)
                  ? `MDR`
                  : t.step === 4
                    ? `CIR`
                    : t.step === 5 || (n && t.step === 6)
                      ? `CU`
                      : `ACC`;
        return {
          accumulator: t.step >= 7 ? c : s,
          activePath: u,
          activeRegister: d,
          cir: t.step >= 4 ? i : `—`,
          dataAddress: 42,
          dataValue: 7,
          instruction: i,
          instructionAddress: 20,
          mar:
            t.step >= 8
              ? String(a)
              : !n && t.step >= 6
                ? `42`
                : t.step >= 1
                  ? `20`
                  : `—`,
          mdr: !n && t.step >= 6 ? `7` : t.step >= 3 ? i : `—`,
          nextAddress: a,
          nextInstruction: o,
          pc: t.step >= 7 && n ? a : t.step >= 2 ? 21 : 20,
          phase: l,
          step: t.step,
        };
      }));
  }))();
}
export {
  u as a,
  a as c,
  d as i,
  i as l,
  c as n,
  m as o,
  p as r,
  f as s,
  l as t,
};
//# sourceMappingURL=model-21889c1e147f.js.map
