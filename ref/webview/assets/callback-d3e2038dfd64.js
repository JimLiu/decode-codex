import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  return new Promise(function (n, r) {
    var i = setTimeout(function () {
      r(Error(`Promise timed out`));
    }, t);
    e.then(function (e) {
      return (clearTimeout(i), n(e));
    }).catch(r);
  });
}
function n(e) {
  return new Promise(function (t) {
    return setTimeout(t, e);
  });
}
function r(e, r, i) {
  var a = function () {
    try {
      return Promise.resolve(r(e));
    } catch (e) {
      return Promise.reject(e);
    }
  };
  return n(i)
    .then(function () {
      return t(a(), 1e3);
    })
    .catch(function (t) {
      (e?.log(`warn`, `Callback Error`, { error: t }),
        e?.stats.increment(`callback_error`));
    })
    .then(function () {
      return e;
    });
}
function i() {
  return (i = e(() => {}))();
}
export { r as n, t as r, i as t };
//# sourceMappingURL=callback-d3e2038dfd64.js.map
