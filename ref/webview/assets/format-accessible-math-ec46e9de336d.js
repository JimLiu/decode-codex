import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
import { n as r, r as i } from "./tokenize-math-block-92dba400da42.js";
var a, o, s;
function c() {
  return (c = e(() => {
    (n(),
      r(),
      (a = t({
        plus: {
          id: `learningBlock.accessibleMath.plus`,
          defaultMessage: `{left} plus {right}`,
        },
        minus: {
          id: `learningBlock.accessibleMath.minus`,
          defaultMessage: `{left} minus {right}`,
        },
        times: {
          id: `learningBlock.accessibleMath.times`,
          defaultMessage: `{left} times {right}`,
        },
        over: {
          id: `learningBlock.accessibleMath.over`,
          defaultMessage: `{left} over {right}`,
        },
        power: {
          id: `learningBlock.accessibleMath.power`,
          defaultMessage: `{base} to the power of {exponent}`,
        },
        squared: {
          id: `learningBlock.accessibleMath.squared`,
          defaultMessage: `{value} squared`,
        },
        cubed: {
          id: `learningBlock.accessibleMath.cubed`,
          defaultMessage: `{value} cubed`,
        },
        negative: {
          id: `learningBlock.accessibleMath.negative`,
          defaultMessage: `negative {value}`,
        },
        squareRoot: {
          id: `learningBlock.accessibleMath.squareRoot`,
          defaultMessage: `square root of {value}`,
        },
        function: {
          id: `learningBlock.accessibleMath.function`,
          defaultMessage: `{functionName} of {value}`,
        },
      })),
      (o = /^(?:[a-z][a-z0-9]*|-?\d+(?:\.\d+)?)$/i),
      (s = (e, t) => {
        let n = t.replaceAll(`\\left`, ``).replaceAll(`\\right`, ``).trim();
        if (o.test(n)) {
          let t = Number(n);
          return Number.isFinite(t)
            ? e.formatNumber(t, { maximumSignificantDigits: 6 })
            : n;
        }
        let r = i(`z=${n}`);
        if (!r) return n.replace(/[{}\\]/g, ``);
        let s = [];
        for (let t of r) {
          if (t.type === `number`) {
            s.push({
              text: e.formatNumber(t.value, {
                maximumSignificantDigits: 6,
                useGrouping: !1,
              }),
              numericValue: t.value,
            });
            continue;
          }
          if (t.type === `identifier`) {
            s.push({ text: t.value });
            continue;
          }
          if (t.type === `function`) {
            let r = s.pop();
            if (!r) return n.replace(/[{}\\]/g, ``);
            let i =
              t.value === `sqrt`
                ? a.squareRoot
                : t.value === `neg`
                  ? a.negative
                  : a.function;
            s.push({
              text: e.formatMessage(i, {
                functionName: t.value,
                value: r.text,
              }),
            });
            continue;
          }
          if (t.type !== `operator`) continue;
          let r = s.pop(),
            i = s.pop();
          if (!i || !r) return n.replace(/[{}\\]/g, ``);
          if (t.value === `^` && r.numericValue === 2) {
            s.push({ text: e.formatMessage(a.squared, { value: i.text }) });
            continue;
          }
          if (t.value === `^` && r.numericValue === 3) {
            s.push({ text: e.formatMessage(a.cubed, { value: i.text }) });
            continue;
          }
          let o =
            t.value === `+`
              ? a.plus
              : t.value === `-`
                ? a.minus
                : t.value === `*`
                  ? a.times
                  : t.value === `/`
                    ? a.over
                    : a.power;
          s.push({
            text: e.formatMessage(o, {
              left: i.text,
              right: r.text,
              base: i.text,
              exponent: r.text,
            }),
          });
        }
        return s.length === 1 ? s[0].text : n.replace(/[{}\\]/g, ``);
      }));
  }))();
}
export { c as n, s as t };
//# sourceMappingURL=format-accessible-math-ec46e9de336d.js.map
