import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { i as t, n } from "./student-checkout-recovery-65be3cb43c82.js";
function r(e, t, r) {
  return e?.tag === `custom_checkout_session` &&
    e.plan_name === `chatgptsciplan`
    ? a
    : (n({
        checkoutSessionId: t,
        accountId: r.accountId,
        accountUserId: r.userId,
        allowPreview: !1,
      })?.returnPath ??
        (e?.tag === `custom_checkout_session` &&
        e.entry_point === `students_2026`
          ? i
          : void 0));
}
var i, a;
function o() {
  return (o = e(() => {
    (t(),
      (i = `/students/claim?campaign=students_2026`),
      (a = `/sophia/verification`));
  }))();
}
export { r as n, o as r, a as t };
//# sourceMappingURL=education-return-7a5de250c921.js.map
