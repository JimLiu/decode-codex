import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  Dqt as n,
  IKt as r,
  PKt as i,
  RKt as a,
  UPt as o,
  YPt as s,
  ZA as c,
  cdn as l,
  eln as u,
  kqt as d,
  ldn as f,
  vA as p,
  vYt as m,
  zPt as h,
} from "./app-shared-122c56612a72.js";
import { aD as g, oD as _ } from "./app-initial-69cd8dbddec5.js";
function v() {
  return function (e) {
    return (0, y.jsx)(g, { ...e });
  };
}
var y;
function b() {
  return (b = e(() => {
    (_(), (y = u()));
  }))();
}
async function x({
  initialCorrelationId: e,
  onStatusChange: t,
  onUploadDismissed: n,
  onBackgroundUploadSettled: r,
  onUploadError: i,
  submit: a,
}) {
  let o = !0,
    s = e,
    c = `uploading`,
    l = () => {
      ((o = !1), n(u, c));
    };
  function u() {
    ((o = !0),
      t({
        correlationId: s,
        onDismiss: l,
        onRetry:
          c === `failed`
            ? () => {
                c === `failed` && d();
              }
            : void 0,
        status: c,
      }));
  }
  async function d() {
    ((c = `uploading`), u());
    try {
      ((s = await a()), (c = `uploaded`));
    } catch (e) {
      let t = e instanceof Error ? e.message : String(e);
      ((c = t.includes(
        `feedback report was accepted, but some attachments failed to upload`,
      )
        ? `incomplete`
        : t.includes(`sending feedback is disabled by configuration`)
          ? `disabled`
          : t.includes(`feedback uploads are already in progress`)
            ? `failed`
            : `unconfirmed`),
        i(e));
    }
    o ? u() : r(u, c);
  }
  await d();
}
function S({
  scope: e,
  hostId: r,
  initialCorrelationId: o,
  internalSlackMessage: c,
  submit: l,
}) {
  let u = v(),
    d = e.get(t),
    m = !0,
    h,
    g = e
      .get(p, r === `durable` ? n : r)
      ?.addNotificationCallback(
        [`account/updated`, `account/login/completed`],
        _,
      );
  function _() {
    m && ((m = !1), g?.(), h?.close(), i(e, u));
  }
  function y(t, n) {
    if (!m) return;
    let r = h;
    ((h = void 0), r?.close());
    let i = `warning`;
    n === `uploading` ? (i = `info`) : n === `uploaded` && (i = `success`);
    let a = e
      .get(s)
      [
        i
      ](d.formatMessage({ id: `feedback.reports.uploadToastStatus`, defaultMessage: `{status, select, uploading {Uploading feedback} uploaded {Feedback submitted} incomplete {Feedback sent without all diagnostics} unconfirmed {Feedback upload not confirmed} disabled {Feedback is disabled} other {Feedback upload failed}}`, description: `Persistent notification for a feedback upload after its dialog is closed. Incomplete means the report arrived but some diagnostic files did not; unconfirmed means receipt is unknown` }, { status: n }), {
        duration: 0,
        onRemove: () => {
          h === a && ((h = void 0), _());
        },
        primaryAction: {
          label: d.formatMessage({
            id: `feedback.reports.viewUpload`,
            defaultMessage: `View upload`,
            description: `Button to reopen details for a feedback upload`,
          }),
          onClick: () => {
            m && ((h = void 0), a.close(), t());
          },
        },
      });
    h = a;
  }
  x({
    initialCorrelationId: o,
    onStatusChange: ({
      correlationId: t,
      onDismiss: n,
      onRetry: r,
      status: i,
    }) => {
      m &&
        a(e, u, {
          correlationId: t,
          internalSlackMessage: c,
          onClose: n,
          onRetry: r,
          uploadStatus: i,
        });
    },
    onUploadDismissed: (e, t) => {
      if (t === `uploaded` || t === `incomplete` || t === `disabled`) {
        _();
        return;
      }
      y(e, t);
    },
    onBackgroundUploadSettled: y,
    onUploadError: (e) => {
      f.error(`Failed to submit feedback`, {
        safe: {},
        sensitive: { error: e },
      });
    },
    submit: l,
  }).catch((e) => {
    (_(),
      f.error(`Unexpected feedback upload workflow failure`, {
        safe: {},
        sensitive: { error: e },
      }));
  });
}
function C() {
  return (C = e(() => {
    (m(), c(), r(), o(), h(), d(), l(), b());
  }))();
}
export { S as n, C as t };
//# sourceMappingURL=feedback-upload-3d54ebd81c83.js.map
