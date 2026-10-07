import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./dialog-shell-a08fd04a0163.js";
function l(e) {
  let r = (0, u.c)(17),
    { fileName: i, onClose: a, onConfirm: o } = e,
    s;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, d.jsx)(n, {
        id: `chatgptProjectUpload.duplicate.title`,
        defaultMessage: `File already exists`,
        description: `Title of the confirmation shown to project editors before uploading a file with the same name as an existing project source`,
      })),
      (r[0] = s))
    : (s = r[0]);
  let l;
  r[1] === i
    ? (l = r[2])
    : ((l = (0, d.jsx)(`span`, {
        className: `wrap-anywhere`,
        children: (0, d.jsx)(n, {
          id: `chatgptProjectUpload.duplicate.description`,
          defaultMessage: `A file with the name {fileName} already exists`,
          description: `Explains a project source upload name conflict; fileName is the exact selected filename, including its extension. The editor can add another file or skip it.`,
          values: { fileName: i },
        }),
      })),
      (r[1] = i),
      (r[2] = l));
  let f;
  r[3] !== a || r[4] !== o
    ? ((f = () => {
        (o(), a());
      }),
      (r[3] = a),
      (r[4] = o),
      (r[5] = f))
    : (f = r[5]);
  let p;
  r[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, d.jsx)(n, {
        id: `chatgptProjectUpload.duplicate.skip`,
        defaultMessage: `Skip`,
        description: `Skips only the current conflicting file in a project upload batch and continues with the other selected files`,
      })),
      (r[6] = p))
    : (p = r[6]);
  let m;
  r[7] === a
    ? (m = r[8])
    : ((m = (0, d.jsx)(t, {
        color: `secondary`,
        size: `dialogAction`,
        type: `button`,
        onClick: a,
        children: p,
      })),
      (r[7] = a),
      (r[8] = m));
  let h;
  r[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, d.jsx)(t, {
        color: `primary`,
        size: `dialogAction`,
        type: `submit`,
        children: (0, d.jsx)(n, {
          id: `chatgptProjectUpload.duplicate.upload`,
          defaultMessage: `Upload anyway`,
          description: `Confirms uploading another project source with the same filename; this does not replace the existing file`,
        }),
      })),
      (r[9] = h))
    : (h = r[9]);
  let g;
  r[10] === m
    ? (g = r[11])
    : ((g = (0, d.jsxs)(d.Fragment, { children: [m, h] })),
      (r[10] = m),
      (r[11] = g));
  let _;
  return (
    r[12] !== a || r[13] !== l || r[14] !== f || r[15] !== g
      ? ((_ = (0, d.jsx)(c, {
          size: `compact`,
          title: s,
          subtitle: l,
          onClose: a,
          onSubmit: f,
          footer: g,
          children: null,
        })),
        (r[12] = a),
        (r[13] = l),
        (r[14] = f),
        (r[15] = g),
        (r[16] = _))
      : (_ = r[16]),
    _
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = o()), r(), i(), s(), (d = a()));
  }))();
}
f();
export { l as ProjectFileAlreadyExistsDialog };
//# sourceMappingURL=file-already-exists-dialog-e876fb037e21.js.map
