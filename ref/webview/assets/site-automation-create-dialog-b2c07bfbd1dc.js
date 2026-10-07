import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  f as a,
  n as o,
  o as s,
  p as c,
  s as l,
  t as u,
} from "./configuration-schedule-d30cfac74968.js";
function d(e) {
  let n = (0, f.c)(20),
    {
      siteTitle: r,
      draft: i,
      setDraft: o,
      canSave: c,
      isSaving: l,
      disabled: d,
      error: m,
      confirmation: h,
      onClose: g,
      onSubmit: _,
    } = e,
    v;
  n[0] === r
    ? (v = n[1])
    : ((v = (0, p.jsx)(t, {
        id: `siteAutomation.createDialog.title`,
        defaultMessage: `Schedule a task for {siteTitle}`,
        description: `Title of the manual scheduled task dialog for a Site, with the Site's title`,
        values: { siteTitle: r },
      })),
      (n[0] = r),
      (n[1] = v));
  let y;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, p.jsx)(t, {
        id: `siteAutomation.createDialog.frequency`,
        defaultMessage: `Frequency`,
        description: `Label for how often a scheduled task for a Site repeats`,
      })),
      (n[2] = y))
    : (y = n[2]);
  let b, x;
  n[3] !== i || n[4] !== o
    ? ((b = (0, p.jsx)(u, {
        draft: i,
        onChange: o,
        executionLocation: `cloud`,
        personal: !0,
        frequencyLabel: y,
      })),
      (x = (0, p.jsx)(a, {
        draft: i,
        setDraft: o,
        executionLocation: `cloud`,
      })),
      (n[3] = i),
      (n[4] = o),
      (n[5] = b),
      (n[6] = x))
    : ((b = n[5]), (x = n[6]));
  let S;
  return (
    n[7] !== c ||
    n[8] !== h ||
    n[9] !== d ||
    n[10] !== i ||
    n[11] !== m ||
    n[12] !== l ||
    n[13] !== g ||
    n[14] !== _ ||
    n[15] !== o ||
    n[16] !== v ||
    n[17] !== b ||
    n[18] !== x
      ? ((S = (0, p.jsx)(s, {
          executionLocation: `cloud`,
          title: v,
          draft: i,
          onChange: o,
          onSubmit: _,
          onClose: g,
          canSave: c,
          isSaving: l,
          disabled: d,
          error: m,
          emptyState: h,
          schedule: b,
          advanced: x,
        })),
        (n[7] = c),
        (n[8] = h),
        (n[9] = d),
        (n[10] = i),
        (n[11] = m),
        (n[12] = l),
        (n[13] = g),
        (n[14] = _),
        (n[15] = o),
        (n[16] = v),
        (n[17] = b),
        (n[18] = x),
        (n[19] = S))
      : (S = n[19]),
    S
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = i()), n(), c(), l(), o(), (p = r()));
  }))();
}
m();
export { d as SiteAutomationCreateDialog };
//# sourceMappingURL=site-automation-create-dialog-b2c07bfbd1dc.js.map
