import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Jon as t, tsn as n } from "./app-shared-122c56612a72.js";
import { n as r } from "./is-plan-event-enabled-edb7e7f2c465.js";
function i(e, t) {
  if (!e || !Object.keys(e)) return {};
  var n = e.integrations
      ? Object.keys(e.integrations).filter(function (t) {
          return e.integrations[t] === !1;
        })
      : [],
    r = [];
  return (
    (t.remotePlugins ?? []).forEach(function (e) {
      n.forEach(function (t) {
        e.creationName == t && r.push(e.name);
      });
    }),
    (t.remotePlugins ?? []).reduce(function (e, t) {
      return (
        t.settings.subscriptions &&
          r.includes(t.name) &&
          t.settings.subscriptions.forEach(function (n) {
            return (e[`${t.name} ${n.partnerAction}`] = !1);
          }),
        e
      );
    }, {})
  );
}
function a(e, n) {
  function a(a) {
    var o = e,
      s = a.event.event;
    if (o && s) {
      var c = o[s];
      if (r(o, c)) {
        var l = i(c, n);
        a.updateEvent(
          `integrations`,
          t(t(t({}, a.event.integrations), c?.integrations), l),
        );
      } else
        return (
          a.updateEvent(
            `integrations`,
            t(t({}, a.event.integrations), { All: !1, "Segment.io": !0 }),
          ),
          a
        );
    }
    return a;
  }
  return {
    name: `Schema Filter`,
    version: `0.1.0`,
    isLoaded: function () {
      return !0;
    },
    load: function () {
      return Promise.resolve();
    },
    type: `before`,
    page: a,
    alias: a,
    track: a,
    identify: a,
    group: a,
  };
}
function o() {
  return (o = e(() => {
    n();
  }))();
}
o();
export { a as schemaFilter };
//# sourceMappingURL=schema-filter-d75277954a4e.js.map
