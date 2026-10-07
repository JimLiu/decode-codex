import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `JOINT_MARGINAL_CONDITIONAL_TABLE`),
      (n = `joint-marginal-conditional-table-v1`),
      (r = {
        probabilityQuestion: {
          kind: `enum`,
          defaultValue: `passed_and_studied`,
          allowedValues: [
            `passed_and_studied`,
            `passed_and_did_not_study`,
            `did_not_pass_and_studied`,
            `did_not_pass_and_did_not_study`,
            `passed`,
            `did_not_pass`,
            `studied`,
            `did_not_study`,
            `studied_given_passed`,
            `did_not_study_given_passed`,
            `studied_given_did_not_pass`,
            `did_not_study_given_did_not_pass`,
            `passed_given_studied`,
            `did_not_pass_given_studied`,
            `passed_given_did_not_study`,
            `did_not_pass_given_did_not_study`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (a(),
      (o = [`joint`, `marginal`, `conditional`]),
      (s = {
        passed_and_studied: {
          mode: `joint`,
          selectedRow: 0,
          selectedColumn: 0,
          conditioningAxis: `column`,
        },
        passed_and_did_not_study: {
          mode: `joint`,
          selectedRow: 0,
          selectedColumn: 1,
          conditioningAxis: `column`,
        },
        did_not_pass_and_studied: {
          mode: `joint`,
          selectedRow: 1,
          selectedColumn: 0,
          conditioningAxis: `column`,
        },
        did_not_pass_and_did_not_study: {
          mode: `joint`,
          selectedRow: 1,
          selectedColumn: 1,
          conditioningAxis: `column`,
        },
        passed: {
          mode: `marginal`,
          selectedRow: 0,
          selectedColumn: 0,
          conditioningAxis: `row`,
        },
        did_not_pass: {
          mode: `marginal`,
          selectedRow: 1,
          selectedColumn: 0,
          conditioningAxis: `row`,
        },
        studied: {
          mode: `marginal`,
          selectedRow: 0,
          selectedColumn: 0,
          conditioningAxis: `column`,
        },
        did_not_study: {
          mode: `marginal`,
          selectedRow: 0,
          selectedColumn: 1,
          conditioningAxis: `column`,
        },
        studied_given_passed: {
          mode: `conditional`,
          selectedRow: 0,
          selectedColumn: 0,
          conditioningAxis: `row`,
        },
        did_not_study_given_passed: {
          mode: `conditional`,
          selectedRow: 0,
          selectedColumn: 1,
          conditioningAxis: `row`,
        },
        studied_given_did_not_pass: {
          mode: `conditional`,
          selectedRow: 1,
          selectedColumn: 0,
          conditioningAxis: `row`,
        },
        did_not_study_given_did_not_pass: {
          mode: `conditional`,
          selectedRow: 1,
          selectedColumn: 1,
          conditioningAxis: `row`,
        },
        passed_given_studied: {
          mode: `conditional`,
          selectedRow: 0,
          selectedColumn: 0,
          conditioningAxis: `column`,
        },
        did_not_pass_given_studied: {
          mode: `conditional`,
          selectedRow: 1,
          selectedColumn: 0,
          conditioningAxis: `column`,
        },
        passed_given_did_not_study: {
          mode: `conditional`,
          selectedRow: 0,
          selectedColumn: 1,
          conditioningAxis: `column`,
        },
        did_not_pass_given_did_not_study: {
          mode: `conditional`,
          selectedRow: 1,
          selectedColumn: 1,
          conditioningAxis: `column`,
        },
      }),
      (c = i.parameters.probabilityQuestion.allowedValues),
      (l = {
        probabilityQuestion: i.parameters.probabilityQuestion.defaultValue,
      }),
      (u = [`Passed`, `Did not pass`]),
      (d = [`Studied`, `Did not study`]),
      (f = [
        [36, 14],
        [9, 21],
      ]),
      (p = (e) => ({
        probabilityQuestion: c.includes(e.probabilityQuestion)
          ? e.probabilityQuestion
          : l.probabilityQuestion,
      })),
      (m = (e) => s[e]),
      (h = (e, t) =>
        e.mode === t.mode
          ? e.mode === `joint`
            ? e.selectedRow === t.selectedRow &&
              e.selectedColumn === t.selectedColumn
            : e.mode === `marginal`
              ? e.conditioningAxis === t.conditioningAxis &&
                (e.conditioningAxis === `row`
                  ? e.selectedRow === t.selectedRow
                  : e.selectedColumn === t.selectedColumn)
              : e.selectedRow === t.selectedRow &&
                e.selectedColumn === t.selectedColumn &&
                e.conditioningAxis === t.conditioningAxis
          : !1),
      (g = (e) => c.find((t) => h(s[t], e)) ?? l.probabilityQuestion),
      (_ = () => f.map((e) => e.reduce((e, t) => e + t, 0))),
      (v = () => d.map((e, t) => f.reduce((e, n) => e + n[t], 0))),
      (y = () => _().reduce((e, t) => e + t, 0)),
      (b = (e) => {
        let t = p(e),
          n = m(t.probabilityQuestion),
          r = _(),
          i = v(),
          a = y(),
          o = f[n.selectedRow][n.selectedColumn],
          s = r[n.selectedRow],
          c = i[n.selectedColumn],
          l = u[n.selectedRow],
          h = d[n.selectedColumn],
          g,
          b,
          x;
        if (n.mode === `joint`) ((g = o), (b = a), (x = `${l} and ${h}`));
        else if (n.mode === `marginal`) {
          let e = n.conditioningAxis === `row`;
          ((g = e ? s : c), (b = a), (x = e ? l : h));
        } else
          ((g = o),
            (b = n.conditioningAxis === `row` ? s : c),
            (x =
              n.conditioningAxis === `row`
                ? `${h} within the ${l} row`
                : `${l} within the ${h} column`));
        return {
          ...t,
          ...n,
          rowTotals: r,
          columnTotals: i,
          grandTotal: a,
          cellCount: o,
          rowTotal: s,
          columnTotal: c,
          rowLabel: l,
          columnLabel: h,
          numerator: g,
          denominator: b,
          eventLabel: x,
          probability: g / b,
        };
      }));
  }))();
}
export { x as a, i as c, g as i, f as n, p as o, b as r, a as s, o as t };
//# sourceMappingURL=model-fd7375308d68.js.map
