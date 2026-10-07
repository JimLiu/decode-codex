import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  BPt as n,
  GS as r,
  IKt as i,
  KS as a,
  LKt as o,
  Nin as s,
  Oin as c,
  PKt as l,
  RKt as u,
  US as d,
  V0t as f,
  YS as p,
  ZS as m,
  cfn as h,
  eC as g,
  eln as _,
  sfn as v,
  tC as y,
  vYt as b,
  zPt as x,
} from "./app-shared-122c56612a72.js";
import { NNn as S, PNn as C } from "./app-initial-69cd8dbddec5.js";
import { n as w, t as T } from "./cloud-environment-editor-89dc8b212a88.js";
function E(e) {
  let n = (0, D.c)(15),
    {
      environment: i,
      initialRepository: o,
      requestContext: c,
      onClose: l,
      onSaved: u,
    } = e,
    f = (0, O.useRef)(null),
    p;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (e) => !e && f.current?.requestClose()), (n[0] = p))
    : (p = n[0]);
  let h;
  n[1] === i
    ? (h = n[2])
    : ((h = (0, k.jsx)(g, {
        children:
          i == null
            ? (0, k.jsx)(s, {
                id: `defenseFactory.environment.createTitle`,
                defaultMessage: `Create environment`,
                description: `Title of the dialog for creating an environment for repository security scans`,
              })
            : (0, k.jsx)(s, {
                id: `defenseFactory.environment.editTitle`,
                defaultMessage: `Edit environment`,
                description: `Title of the dialog for editing an environment used by repository security scans`,
              }),
      })),
      (n[1] = i),
      (n[2] = h));
  let _;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, k.jsx)(t, {
        className: `contents`,
        children: (0, k.jsx)(s, {
          id: `defenseFactory.environment.description`,
          defaultMessage: `Customize the setup used to scan this repository`,
          description: `Description of the environment editor for repository security scans`,
        }),
      })),
      (n[3] = _))
    : (_ = n[3]);
  let v;
  n[4] === h
    ? (v = n[5])
    : ((v = (0, k.jsx)(r, { title: h, subtitle: _ })), (n[4] = h), (n[5] = v));
  let y;
  n[6] !== i || n[7] !== o || n[8] !== l || n[9] !== u || n[10] !== c
    ? ((y = (0, k.jsx)(a, {
        spacing: `large`,
        children: (0, k.jsx)(T, {
          ref: f,
          environment: i,
          inDialog: !0,
          initialRepository: o,
          requestContext: c,
          onCancel: l,
          onSaved: u,
        }),
      })),
      (n[6] = i),
      (n[7] = o),
      (n[8] = l),
      (n[9] = u),
      (n[10] = c),
      (n[11] = y))
    : (y = n[11]);
  let b;
  return (
    n[12] !== v || n[13] !== y
      ? ((b = (0, k.jsx)(m, {
          open: !0,
          size: `xwide`,
          onOpenChange: p,
          children: (0, k.jsxs)(d, { size: `viewport`, children: [v, y] }),
        })),
        (n[12] = v),
        (n[13] = y),
        (n[14] = b))
      : (b = n[14]),
    b
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = v()), (O = h()), c(), y(), p(), w(), (k = _()));
  }))();
}
async function j(e, { environmentId: t, repository: r }, i) {
  let { signal: a } = i,
    s = t == null ? null : await S(t, i);
  if ((a.throwIfAborted(), s != null && s.permissions?.can_write !== !0))
    throw Error(
      e.get(n).formatMessage({
        id: `defenseFactory.environmentReadOnly`,
        defaultMessage: `This environment cannot be edited`,
        description: `Error when the hosted app requests editing an environment without write permission`,
      }),
    );
  if (o(e, E)) return { environmentId: null };
  let { promise: c, resolve: d } = f(),
    p = () => d({ environmentId: null });
  (u(e, E, {
    environment: s,
    initialRepository: s == null ? r : void 0,
    requestContext: i,
    onSaved: (e) => d({ environmentId: e }),
    onClose: p,
  }),
    a.addEventListener(`abort`, p, { once: !0 }));
  let m = e.watch((e) => {
    o(e, E) || p();
  });
  try {
    return await c;
  } finally {
    (m(), a.removeEventListener(`abort`, p), l(e, E));
  }
}
function M() {
  return (M = e(() => {
    (b(), i(), x(), C(), A());
  }))();
}
M();
export { j as openDefenseFactoryEnvironmentDialog };
//# sourceMappingURL=open-environment-7c3b4a942a17.js.map
