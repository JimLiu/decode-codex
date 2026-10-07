import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  return t.aborted ||
    e.size === 0 ||
    e.size > i ||
    s.length >= a ||
    typeof Worker > `u` ||
    typeof OffscreenCanvas > `u` ||
    typeof OffscreenCanvas.prototype.convertToBlob != `function`
    ? Promise.resolve(null)
    : new Promise((r) => {
        let i = {
          file: e,
          signal: t,
          resolve: r,
          cancel: () => {
            let e = s.indexOf(i);
            e !== -1 &&
              (s.splice(e, 1),
              t.removeEventListener(`abort`, i.cancel),
              r(null));
          },
        };
        (t.addEventListener(`abort`, i.cancel, { once: !0 }), s.push(i), n());
      });
}
function n() {
  if (c) return;
  let e = s.shift();
  e != null &&
    ((c = !0),
    e.signal.removeEventListener(`abort`, e.cancel),
    r(e).then((t) => {
      (e.resolve(t), (c = !1), n());
    }));
}
function r(e) {
  return new Promise((t) => {
    let n,
      r = !1,
      i = (i) => {
        r ||
          ((r = !0),
          clearTimeout(s),
          e.signal.removeEventListener(`abort`, a),
          n?.terminate(),
          t(i));
      },
      a = () => i(null),
      s = setTimeout(a, o);
    if (
      (e.signal.addEventListener(`abort`, a, { once: !0 }), e.signal.aborted)
    ) {
      a();
      return;
    }
    try {
      ((n = new Worker(
        new URL(
          `` +
            new URL(`heic-decoder.worker-9aadb9d165ba.js`, import.meta.url)
              .href,
          `` + import.meta.url,
        ),
        { type: `module`, name: `heic-upload-decoder` },
      )),
        (n.onmessage = ({ data: e }) => i(e)),
        (n.onerror = (e) => {
          (e.preventDefault(), a());
        }),
        (n.onmessageerror = a),
        n.postMessage(e.file));
    } catch {
      a();
    }
  });
}
var i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((i = 20971520), (a = 20), (o = 3e4), (s = []), (c = !1));
  }))();
}
l();
export { t as convertHeicToJpeg };
//# sourceMappingURL=heic-decoder-9c5932646a26.js.map
