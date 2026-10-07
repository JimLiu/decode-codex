import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  Bo as a,
  D5t as o,
  Ko as s,
  Ro as c,
  U5t as l,
  Uo as u,
  qo as d,
  zo as f,
} from "./app-initial-69cd8dbddec5.js";
function p(e) {
  let n = (0, g.c)(16),
    {
      pageId: r,
      documentType: i,
      title: a,
      initialCrdtState: o,
      onOpen: d,
    } = e,
    p = t(l, r),
    v;
  n[0] !== o || n[1] !== a
    ? ((v = {
        className: `h-full min-h-0`,
        initialCrdtState: o,
        title: a,
        isEditing: !1,
        headerTitleContent: !1,
      }),
      (n[0] = o),
      (n[1] = a),
      (n[2] = v))
    : (v = n[2]);
  let y = v,
    b;
  bb0: switch (i) {
    case `granola_workbook`: {
      let e;
      (n[3] === y
        ? (e = n[4])
        : ((e = (0, _.jsx)(f, { ...y, renderArtifactHeader: h })),
          (n[3] = y),
          (n[4] = e)),
        (b = e));
      break bb0;
    }
    case `granola_presentation`: {
      let e;
      (n[5] === y
        ? (e = n[6])
        : ((e = (0, _.jsx)(c, {
            ...y,
            realtime: null,
            hideSpeakerNotes: !0,
            renderArtifactHeader: m,
          })),
          (n[5] = y),
          (n[6] = e)),
        (b = e));
      break bb0;
    }
    case `granola_whiteboard`: {
      let e;
      (n[7] !== p || n[8] !== r || n[9] !== y
        ? ((e = (0, _.jsx)(s, {})),
          (n[7] = p),
          (n[8] = r),
          (n[9] = y),
          (n[10] = e))
        : (e = n[10]),
        (b = e));
    }
  }
  let x;
  return (
    n[11] !== b || n[12] !== d || n[13] !== r || n[14] !== a
      ? ((x = (0, _.jsx)(u, { pageId: r, title: a, onOpen: d, children: b })),
        (n[11] = b),
        (n[12] = d),
        (n[13] = r),
        (n[14] = a),
        (n[15] = x))
      : (x = n[15]),
    x
  );
}
function m() {
  return (0, _.jsx)(_.Fragment, {});
}
function h() {
  return (0, _.jsx)(_.Fragment, {});
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = i()), r(), o(), a(), d(), (_ = n()));
  }))();
}
v();
export { p as PageHoverPreviewNative };
//# sourceMappingURL=native-a56b3def313f.js.map
