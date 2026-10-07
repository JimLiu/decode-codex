import { t as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { r as t } from "./LocaleResolver-18772a29cc05.js";
var n = e((e, n) => {
  ((n.path = `valdi_core/src/utils/DateUtils`),
    Object.defineProperty(e, "__esModule", { value: !0 }),
    (e.formatDate = void 0));
  var r = t();
  function i(e, t, n) {
    let i = n?.localeIdentifier
      ? n.localeIdentifier.split(`@`)[0].replace(/_/g, `-`)
      : void 0;
    if (r.Device.isAndroid() && !r.Device.isWeb())
      return globalThis.moduleLoader
        .load(`DateFormatting`)
        .formatDate(e.getTime(), t, n?.timeZone, i);
    let a = Object.assign(
      Object.assign(
        { month: `short`, day: `numeric` },
        t === `MEDIUM` ? { year: `numeric` } : {},
      ),
      n?.timeZone === void 0 ? {} : { timeZone: n.timeZone },
    );
    return new Intl.DateTimeFormat(i, a).format(e);
  }
  e.formatDate = i;
});
export { n as t };
//# sourceMappingURL=DateUtils-5d6508de5c82.js.map
