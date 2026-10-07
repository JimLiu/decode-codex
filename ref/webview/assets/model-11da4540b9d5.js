import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `TCP_THREE_WAY_HANDSHAKE`),
      (n = `tcp-three-way-handshake-v1`),
      (r = {
        client_initial_sequence: {
          kind: `integer`,
          defaultValue: 100,
          min: 0,
          max: 9998,
        },
        server_initial_sequence: {
          kind: `integer`,
          defaultValue: 400,
          min: 0,
          max: 9998,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    (a(),
      (o = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (s = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(r, Math.max(n, Math.round(e ?? t))) : t),
      (c = (e) => ({
        client_initial_sequence: s(
          e.client_initial_sequence,
          i.parameters.client_initial_sequence.defaultValue,
          i.parameters.client_initial_sequence.min,
          i.parameters.client_initial_sequence.max,
        ),
        server_initial_sequence: s(
          e.server_initial_sequence,
          i.parameters.server_initial_sequence.defaultValue,
          i.parameters.server_initial_sequence.min,
          i.parameters.server_initial_sequence.max,
        ),
        stageIndex: s(e.stageIndex, o.defaultValue, o.min, o.max),
      })),
      (l = (e) => {
        let t = c(e),
          n = t.client_initial_sequence + 1,
          r = t.server_initial_sequence + 1;
        return {
          ...t,
          clientNext: n,
          serverNext: r,
          clientState:
            t.stageIndex === 0
              ? `CLOSED`
              : t.stageIndex === 1
                ? `SYN-SENT`
                : `ESTABLISHED`,
          serverState:
            t.stageIndex === 0
              ? `LISTEN`
              : t.stageIndex < 3
                ? `SYN-RECEIVED`
                : `ESTABLISHED`,
        };
      }));
  }))();
}
export { i as a, a as i, l as n, u as r, o as t };
//# sourceMappingURL=model-11da4540b9d5.js.map
