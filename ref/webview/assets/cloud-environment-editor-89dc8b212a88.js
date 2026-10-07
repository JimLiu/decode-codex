const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./repository-picker-9199802f8c16.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./repository-picker-47b96b9a556b.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./github-connection-empty-state-e999b2d3e4b3.js",
      "./plugin-settings-url-89f796802bc8.js",
      "./cloud-environment-packages-dialog-b51b1d722847.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  ADt as r,
  Din as i,
  Ein as a,
  Ey as o,
  FG as s,
  Fy as c,
  GJt as l,
  HMt as u,
  KJt as d,
  ME as f,
  Nin as p,
  Ny as m,
  Oin as h,
  PE as g,
  PG as _,
  Qun as v,
  Rin as ee,
  TE as y,
  Ty as te,
  UPt as b,
  US as x,
  WMt as S,
  WS as C,
  YPt as w,
  YS as T,
  ZS as E,
  _7t as ne,
  cC as D,
  cfn as O,
  eC as k,
  eln as A,
  f7t as re,
  fOt as ie,
  gC as ae,
  iOt as oe,
  jjt as se,
  kDt as ce,
  kjt as le,
  l$t as ue,
  lOt as de,
  m7t as fe,
  mC as j,
  oC as pe,
  pC as M,
  sfn as N,
  tC as me,
  wE as he,
  y7t as ge,
} from "./app-shared-122c56612a72.js";
import {
  $d as _e,
  ANn as ve,
  B0t as ye,
  BNn as be,
  ENn as xe,
  FNn as Se,
  GD as P,
  GNn as Ce,
  HD as we,
  HNn as F,
  INn as Te,
  J0t as Ee,
  Jln as De,
  Ju as I,
  LNn as Oe,
  Ntt as ke,
  ONn as Ae,
  RNn as je,
  UNn as Me,
  Uln as L,
  VNn as Ne,
  Vln as R,
  WNn as z,
  XS as B,
  Yln as V,
  ZS as H,
  ef as U,
  ktt as Pe,
  nZt as Fe,
  qln as W,
  qu as G,
  tZt as Ie,
  xNn as Le,
} from "./app-initial-69cd8dbddec5.js";
import { i as Re, n as ze, r as Be, t as Ve } from "./useForm-d80c6fb11719.js";
import { a as He, r as Ue } from "./cloud-preferences-4c392290418b.js";
import {
  n as We,
  t as Ge,
} from "./settings-unsaved-changes-dialog-6a03698cf1a3.js";
function Ke(e) {
  let t = (0, Je.c)(9),
    { form: n, isPending: r } = e,
    i = ee(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, K.jsx)(p, {
        id: `settings.cloudEnvironments.sharing.onlyMe`,
        defaultMessage: `Only me`,
        description: `Label for an environment visible only to its owner`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o = a,
    s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, K.jsx)(p, {
        id: `settings.cloudEnvironments.editor.sharing.workspace`,
        defaultMessage: `Shared with workspace`,
        description: `Label for an environment visible to people in the current workspace`,
      })),
      (t[1] = s))
    : (s = t[1]);
  let c = s,
    l;
  t[2] !== n || t[3] !== i || t[4] !== r
    ? ((l = (e) =>
        (0, K.jsxs)(B, {
          children: [
            (0, K.jsx)(B.Header, {
              title: (0, K.jsx)(p, {
                id: `settings.cloudEnvironments.editor.sharing`,
                defaultMessage: `Sharing`,
                description: `Heading for cloud environment sharing settings`,
              }),
            }),
            (0, K.jsx)(B.Content, {
              children: (0, K.jsxs)(te, {
                children: [
                  (0, K.jsx)(m, {
                    label: (0, K.jsx)(p, {
                      id: `settings.cloudEnvironments.editor.sharing.visibility`,
                      defaultMessage: `Visibility`,
                      description: `Label for cloud environment visibility`,
                    }),
                    description:
                      e.shareSettings === `workspace`
                        ? (0, K.jsx)(p, {
                            id: `settings.cloudEnvironments.sharing.permissions`,
                            defaultMessage: `Workspace members can launch tasks with this environment. Only you, ChatGPT Workspace Admins, and any additional editors can make changes.`,
                            description: `Explains who can use and edit a workspace-shared cloud environment`,
                          })
                        : void 0,
                    control: (0, K.jsx)(pe, {
                      triggerButton: (0, K.jsx)(we, {
                        "aria-label": i.formatMessage({
                          id: `settings.cloudEnvironments.editor.sharing.visibility.aria`,
                          defaultMessage: `Environment visibility`,
                          description: `Accessible label for cloud environment visibility`,
                        }),
                        disabled: r,
                        children: e.shareSettings === `private` ? o : c,
                      }),
                      children: (0, K.jsxs)(D.RadioGroup, {
                        value: e.shareSettings,
                        children: [
                          (0, K.jsx)(D.RadioItem, {
                            disabled: r,
                            value: `private`,
                            onSelect: () =>
                              n.setFieldValue(`shareSettings`, `private`),
                            SubText: (0, K.jsx)(p, {
                              id: `settings.cloudEnvironments.sharing.private.description`,
                              defaultMessage: `Visible only to you`,
                              description: `Explains the Only me environment visibility option`,
                            }),
                            children: o,
                          }),
                          (0, K.jsx)(D.RadioItem, {
                            disabled: r,
                            value: `workspace`,
                            onSelect: () =>
                              n.setFieldValue(`shareSettings`, `workspace`),
                            SubText: (0, K.jsx)(p, {
                              id: `settings.cloudEnvironments.sharing.workspace.description`,
                              defaultMessage: `Visible to people in your workspace`,
                              description: `Explains the Workspace environment visibility option`,
                            }),
                            children: c,
                          }),
                        ],
                      }),
                    }),
                  }),
                  (0, K.jsx)(m, {
                    variant: `stacked`,
                    label: (0, K.jsx)(p, {
                      id: `settings.cloudEnvironments.editor.sharing.editors`,
                      defaultMessage: `Add additional editors`,
                      description: `Label for additional cloud environment editors`,
                    }),
                    description:
                      e.shareSettings === `workspace`
                        ? (0, K.jsx)(p, {
                            id: `settings.cloudEnvironments.sharing.editors.description`,
                            defaultMessage: `Add one email per line. Users will be able to edit or delete this environment, or add and remove editors. The environment creator, and ChatGPT Workspace Admins, always have edit access.`,
                            description: `Explains the permissions granted to additional editors of a shared cloud environment`,
                          })
                        : (0, K.jsx)(p, {
                            id: `settings.cloudEnvironments.sharing.editors.private`,
                            defaultMessage: `Share this environment with your workspace to add editors`,
                            description: `Explains why adding editors is disabled for a private cloud environment and how to enable it`,
                          }),
                    control: (0, K.jsx)(De, {
                      "aria-invalid": !!Me(e).shareTargets,
                      "aria-label": i.formatMessage({
                        id: `settings.cloudEnvironments.editor.sharing.editors.aria`,
                        defaultMessage: `Additional editors`,
                        description: `Accessible label for the list of additional cloud environment editors, entered one email address per line`,
                      }),
                      autoResize: !0,
                      disabled: r || e.shareSettings === `private`,
                      placeholder: i.formatMessage({
                        id: `settings.cloudEnvironments.editor.sharing.editors.placeholder`,
                        defaultMessage: `user@example.com`,
                        description: `Example email address in the additional cloud environment editors field`,
                      }),
                      rows: 3,
                      value: e.shareTargets.join(`
`),
                      variant: `compact`,
                      onChange: (e) =>
                        n.setFieldValue(
                          `shareTargets`,
                          e.target.value === ``
                            ? []
                            : e.target.value.split(`
`),
                        ),
                    }),
                  }),
                ],
              }),
            }),
            Me(e).shareTargets
              ? (0, K.jsx)(B.Footer, {
                  children: (0, K.jsx)(`span`, {
                    role: `alert`,
                    className: `text-danger`,
                    children: (0, K.jsx)(p, {
                      id: `settings.cloudEnvironments.sharing.invalidEmail`,
                      defaultMessage: `Enter a valid email address for each editor`,
                      description: `Validation message for invalid additional-editor email addresses in a cloud environment`,
                    }),
                  }),
                })
              : null,
          ],
        })),
      (t[2] = n),
      (t[3] = i),
      (t[4] = r),
      (t[5] = l))
    : (l = t[5]);
  let u;
  return (
    t[6] !== n.Subscribe || t[7] !== l
      ? ((u = (0, K.jsx)(n.Subscribe, { selector: qe, children: l })),
        (t[6] = n.Subscribe),
        (t[7] = l),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
function qe(e) {
  return e.values;
}
var Je, K;
function Ye() {
  return (Ye = e(() => {
    ((Je = N()), h(), M(), V(), H(), c(), P(), o(), F(), (K = A()));
  }))();
}
function q(e) {
  let t = (0, Xe.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Ze.jsx)(`div`, {
          className: `w-72 max-w-full`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var Xe, Ze;
function Qe() {
  return (Qe = e(() => {
    ((Xe = N()), (Ze = A()));
  }))();
}
function $e(e) {
  let t = [];
  for (let n of e.split(/\r?\n/)) {
    let e = n.trim();
    if (!e || e.startsWith(`#`) || e.startsWith(`;`)) continue;
    let r = /^(?:export\s+)?([\w.-]+)\s*=\s*(.*)$/.exec(e);
    if (r == null) return [];
    let i = r[2];
    if (i.startsWith(`"`) || i.startsWith(`'`)) {
      let e = /^(["'])(.*)\1\s*(?:#.*)?$/.exec(i);
      if (e == null) return [];
      i = e[2];
    } else i = i.replace(/(?<!\\)#.*$/, ``).trim();
    t.push({ key: r[1], value: i });
  }
  return t;
}
function et(e) {
  let t = (0, at.c)(8),
    { form: n, isPending: r, showDomainScopedSecrets: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, J.jsx)(B.Header, {
        title: (0, J.jsx)(p, {
          id: `settings.cloudEnvironments.editor.variables`,
          defaultMessage: `Variables and secrets`,
          description: `Heading for cloud environment variables and secrets`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== n || t[2] !== r || t[3] !== i
    ? ((o = (e) => {
        let t = Me(e);
        return (0, J.jsxs)(J.Fragment, {
          children: [
            (0, J.jsx)(nt, {
              entries: e.environmentVariables,
              hideLanguageVersions: e.machineId === Se,
              error: t.environmentVariables
                ? (0, J.jsx)(p, {
                    id: `settings.cloudEnvironments.editor.variables.invalid`,
                    defaultMessage: `Variable names and values are required, and names must be unique`,
                    description: `Validation message for invalid cloud environment variables`,
                  })
                : void 0,
              isPending: r,
              label: (0, J.jsx)(p, {
                id: `settings.cloudEnvironments.editor.environmentVariables`,
                defaultMessage: `Environment variables`,
                description: `Label for cloud environment variables`,
              }),
              onChange: (e) => n.setFieldValue(`environmentVariables`, e),
            }),
            (0, J.jsx)(rt, {
              entries: e.secrets,
              domainScoped: e.enableAuthtranslator,
              showDomainScopedSecrets: i,
              onDomainScopedChange: (e) =>
                n.setFieldValue(`enableAuthtranslator`, e),
              error: t.secrets
                ? (0, J.jsx)(p, {
                    id: `settings.cloudEnvironments.editor.secrets.invalid`,
                    defaultMessage: `Secret keys and values are required, and key and domain combinations must be unique. Renaming a global secret requires a new value`,
                    description: `Validation message for invalid cloud environment secrets`,
                  })
                : void 0,
              isPending: r,
              onChange: (e) => n.setFieldValue(`secrets`, e),
            }),
          ],
        });
      }),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== n.Subscribe || t[6] !== o
      ? ((s = (0, J.jsxs)(B, {
          children: [
            a,
            (0, J.jsx)(B.Content, {
              children: (0, J.jsx)(n.Subscribe, { selector: tt, children: o }),
            }),
          ],
        })),
        (t[5] = n.Subscribe),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function tt(e) {
  return e.values;
}
function nt(e) {
  let t = (0, at.c)(22),
    {
      entries: n,
      hideLanguageVersions: r,
      error: i,
      isPending: a,
      label: o,
      onChange: s,
    } = e,
    c = ee(),
    l;
  t[0] === i
    ? (l = t[1])
    : ((l =
        i ??
        (0, J.jsx)(p, {
          id: `settings.cloudEnvironments.variables.paste`,
          defaultMessage: `Paste .env content into a variable name to add multiple values`,
          description: `Explains how to paste multiple environment-variable assignments into the cloud environment form`,
        })),
      (t[0] = i),
      (t[1] = l));
  let u;
  t[2] !== n || t[3] !== s
    ? ((u = () => s([...n, { key: ``, value: `` }])),
      (t[2] = n),
      (t[3] = s),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, J.jsx)(p, {
        id: `settings.cloudEnvironments.editor.addVariable`,
        defaultMessage: `Add variable`,
        description: `Button label for adding a cloud environment variable`,
      })),
      (t[5] = d))
    : (d = t[5]);
  let h;
  t[6] !== a || t[7] !== u
    ? ((h = (0, J.jsx)(f, {
        color: `secondary`,
        disabled: a,
        onClick: u,
        size: `toolbar`,
        type: `button`,
        children: d,
      })),
      (t[6] = a),
      (t[7] = u),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] !== o || t[10] !== l || t[11] !== h
    ? ((g = (0, J.jsx)(m, { description: l, label: o, control: h })),
      (t[9] = o),
      (t[10] = l),
      (t[11] = h),
      (t[12] = g))
    : (g = t[12]);
  let _;
  t[13] !== n || t[14] !== r || t[15] !== c || t[16] !== a || t[17] !== s
    ? ((_ = n.map((e, t) =>
        r &&
        e.value.trim() !== `` &&
        !n.some((n, r) => r !== t && n.key.trim() === e.key.trim()) &&
        z.some((t) => {
          let { variable: n } = t;
          return n === e.key.trim();
        })
          ? null
          : (0, J.jsx)(
              m,
              {
                label: null,
                variant: `nested`,
                control: (0, J.jsxs)(`div`, {
                  className: `grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2`,
                  children: [
                    (0, J.jsx)(q, {
                      children: (0, J.jsx)(W, {
                        "aria-label": c.formatMessage({
                          id: `settings.cloudEnvironments.editor.variable.name`,
                          defaultMessage: `Variable name`,
                          description: `Accessible label for a cloud environment variable name`,
                        }),
                        disabled: a,
                        value: e.key,
                        onPaste: (e) => it(e, t, n, s),
                        onChange: (e) =>
                          s(
                            n.map((n, r) =>
                              r === t ? { ...n, key: e.target.value } : n,
                            ),
                          ),
                      }),
                    }),
                    (0, J.jsx)(q, {
                      children: (0, J.jsx)(W, {
                        "aria-label": c.formatMessage({
                          id: `settings.cloudEnvironments.editor.variable.value`,
                          defaultMessage: `Variable value`,
                          description: `Accessible label for a cloud environment variable value`,
                        }),
                        disabled: a,
                        value: e.value,
                        onChange: (e) =>
                          s(
                            n.map((n, r) =>
                              r === t ? { ...n, value: e.target.value } : n,
                            ),
                          ),
                      }),
                    }),
                    (0, J.jsx)(f, {
                      color: `secondary`,
                      disabled: a,
                      onClick: () => s(n.filter((e, n) => n !== t)),
                      size: `toolbar`,
                      type: `button`,
                      children: (0, J.jsx)(p, {
                        id: `settings.cloudEnvironments.editor.removeVariable`,
                        defaultMessage: `Remove`,
                        description: `Button label for removing a cloud environment variable`,
                      }),
                    }),
                  ],
                }),
              },
              t,
            ),
      )),
      (t[13] = n),
      (t[14] = r),
      (t[15] = c),
      (t[16] = a),
      (t[17] = s),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  return (
    t[19] !== g || t[20] !== _
      ? ((v = (0, J.jsxs)(te, { children: [g, _] })),
        (t[19] = g),
        (t[20] = _),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
function rt(e) {
  let t = (0, at.c)(29),
    {
      entries: n,
      error: r,
      isPending: i,
      domainScoped: a,
      showDomainScopedSecrets: o,
      onDomainScopedChange: s,
      onChange: c,
    } = e,
    l = ee(),
    u;
  t[0] === r
    ? (u = t[1])
    : ((u =
        r ??
        (0, J.jsx)(p, {
          id: `settings.cloudEnvironments.secrets.paste`,
          defaultMessage: `Paste .env content into a secret key to add multiple secrets`,
          description: `Explains how to paste multiple secrets into the cloud environment form without exposing secret values`,
        })),
      (t[0] = r),
      (t[1] = u));
  let d;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, J.jsx)(p, {
        id: `settings.cloudEnvironments.editor.secrets`,
        defaultMessage: `Secrets`,
        description: `Label for cloud environment secrets`,
      })),
      (t[2] = d))
    : (d = t[2]);
  let h;
  t[3] !== n || t[4] !== c
    ? ((h = () => c([...n, { key: ``, value: `` }])),
      (t[3] = n),
      (t[4] = c),
      (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, J.jsx)(p, {
        id: `settings.cloudEnvironments.editor.addSecret`,
        defaultMessage: `Add secret`,
        description: `Button label for adding a cloud environment secret`,
      })),
      (t[6] = g))
    : (g = t[6]);
  let _;
  t[7] !== i || t[8] !== h
    ? ((_ = (0, J.jsx)(f, {
        color: `secondary`,
        disabled: i,
        onClick: h,
        size: `toolbar`,
        type: `button`,
        children: g,
      })),
      (t[7] = i),
      (t[8] = h),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] !== u || t[11] !== _
    ? ((v = (0, J.jsx)(m, { description: u, label: d, control: _ })),
      (t[10] = u),
      (t[11] = _),
      (t[12] = v))
    : (v = t[12]);
  let y;
  t[13] !== a || t[14] !== l || t[15] !== i || t[16] !== s || t[17] !== o
    ? ((y = o
        ? (0, J.jsx)(m, {
            label: (0, J.jsx)(p, {
              id: `settings.cloudEnvironments.secrets.domainScoped`,
              defaultMessage: `Domain-scoped secrets`,
              description: `Label for limiting cloud environment secrets to requests to their configured domains`,
            }),
            description: a
              ? (0, J.jsx)(p, {
                  id: `settings.cloudEnvironments.secrets.domainScoped.enabled`,
                  defaultMessage: `During tasks, secrets are sent only to their configured domain. Secrets without a domain are available only to setup scripts.`,
                  description: `Explains that domain-scoped cloud secrets without a domain are not injected during tasks, while setup scripts still receive real secret values`,
                })
              : (0, J.jsx)(p, {
                  id: `settings.cloudEnvironments.secrets.domainScoped.description`,
                  defaultMessage: `Limit each secret to requests to a specific domain`,
                  description: `Explains the optional domain-scoped secret mode in cloud environment settings`,
                }),
            control: (0, J.jsx)(j, {
              ariaLabel: l.formatMessage({
                id: `settings.cloudEnvironments.secrets.domainScoped.aria`,
                defaultMessage: `Domain-scoped secrets`,
                description: `Accessible label for enabling domain-scoped secrets in a cloud environment`,
              }),
              checked: a,
              disabled: i,
              onChange: s,
            }),
          })
        : null),
      (t[13] = a),
      (t[14] = l),
      (t[15] = i),
      (t[16] = s),
      (t[17] = o),
      (t[18] = y))
    : (y = t[18]);
  let b;
  t[19] !== a || t[20] !== n || t[21] !== l || t[22] !== i || t[23] !== c
    ? ((b = n.map((e, t) =>
        (0, J.jsx)(
          m,
          {
            label: null,
            variant: `nested`,
            control: (0, J.jsxs)(`div`, {
              className: `grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2`,
              children: [
                (0, J.jsx)(q, {
                  children: (0, J.jsx)(W, {
                    "aria-label": l.formatMessage({
                      id: `settings.cloudEnvironments.editor.secret.name`,
                      defaultMessage: `Secret key`,
                      description: `Accessible label for a cloud environment secret key`,
                    }),
                    disabled: i,
                    value: e.key,
                    onPaste: (e) => it(e, t, n, c),
                    onChange: (e) =>
                      c(
                        n.map((n, r) =>
                          r === t ? { ...n, key: e.target.value } : n,
                        ),
                      ),
                  }),
                }),
                (0, J.jsx)(q, {
                  children: (0, J.jsx)(W, {
                    "aria-label": l.formatMessage({
                      id: `settings.cloudEnvironments.editor.secret.value`,
                      defaultMessage: `Secret value`,
                      description: `Accessible label for a cloud environment secret value`,
                    }),
                    disabled: i,
                    placeholder: e.previousKey
                      ? l.formatMessage({
                          id: `settings.cloudEnvironments.editor.secret.keepPlaceholder`,
                          defaultMessage: `Leave unchanged to keep`,
                          description: `Placeholder for an existing cloud environment secret value`,
                        })
                      : void 0,
                    type: `password`,
                    value: e.value,
                    onChange: (e) =>
                      c(
                        n.map((n, r) =>
                          r === t ? { ...n, value: e.target.value } : n,
                        ),
                      ),
                  }),
                }),
                (0, J.jsx)(f, {
                  color: `secondary`,
                  disabled: i,
                  onClick: () => c(n.filter((e, n) => n !== t)),
                  size: `toolbar`,
                  type: `button`,
                  children: (0, J.jsx)(p, {
                    id: `settings.cloudEnvironments.editor.removeSecret`,
                    defaultMessage: `Remove`,
                    description: `Button label for removing a cloud environment secret`,
                  }),
                }),
                a
                  ? (0, J.jsx)(`div`, {
                      className: `col-span-2`,
                      children: (0, J.jsx)(q, {
                        children: (0, J.jsx)(W, {
                          "aria-label": l.formatMessage({
                            id: `settings.cloudEnvironments.editor.secret.domain`,
                            defaultMessage: `Secret domain`,
                            description: `Accessible label for a cloud environment secret domain`,
                          }),
                          disabled: i,
                          placeholder: l.formatMessage({
                            id: `settings.cloudEnvironments.editor.secret.domainPlaceholder`,
                            defaultMessage: `Optional domain`,
                            description: `Placeholder for an optional cloud environment secret domain`,
                          }),
                          value: e.domain ?? ``,
                          onChange: (e) =>
                            c(
                              n.map((n, r) =>
                                r === t ? { ...n, domain: e.target.value } : n,
                              ),
                            ),
                        }),
                      }),
                    })
                  : null,
              ],
            }),
          },
          `${e.previousKey ?? `new`}-${t}`,
        ),
      )),
      (t[19] = a),
      (t[20] = n),
      (t[21] = l),
      (t[22] = i),
      (t[23] = c),
      (t[24] = b))
    : (b = t[24]);
  let x;
  return (
    t[25] !== v || t[26] !== y || t[27] !== b
      ? ((x = (0, J.jsxs)(te, { children: [v, y, b] })),
        (t[25] = v),
        (t[26] = y),
        (t[27] = b),
        (t[28] = x))
      : (x = t[28]),
    x
  );
}
function it(e, t, n, r) {
  let i = $e(e.clipboardData.getData(`text/plain`));
  i.length !== 0 &&
    (e.preventDefault(),
    r([
      ...n.slice(0, t),
      { ...n[t], ...i[0] },
      ...i.slice(1),
      ...n.slice(t + 1),
    ]));
}
var at, J;
function ot() {
  return (ot = e(() => {
    ((at = N()),
      h(),
      g(),
      V(),
      ae(),
      H(),
      c(),
      o(),
      Qe(),
      F(),
      Ce(),
      (J = A()));
  }))();
}
function st(e) {
  let t = (0, lt.c)(18),
    { form: n, isPending: r, inDialog: i } = e,
    a = i !== void 0 && i,
    o = ee(),
    c = (0, ut.useId)(),
    { accountId: l, planAtLogin: u } = s(),
    d;
  t[0] === u ? (d = t[1]) : ((d = de(u) || ie(u)), (t[0] = u), (t[1] = d));
  let h = d,
    g = h && l != null,
    _;
  t[2] === g ? (_ = t[3]) : ((_ = { enabled: g }), (t[2] = g), (t[3] = _));
  let { data: v, isPending: y, isError: b, refetch: x } = ne(ce, l ?? ``, _),
    S = h && (l == null || y),
    C = h && b,
    w = h && v != null && !v.beta_settings.codex_agent_network_access,
    T = r || S || C || w,
    E;
  t[4] !== w ||
  t[5] !== T ||
  t[6] !== c ||
  t[7] !== C ||
  t[8] !== n ||
  t[9] !== a ||
  t[10] !== o ||
  t[11] !== r ||
  t[12] !== S ||
  t[13] !== x
    ? ((E = (e) => {
        let t = e ?? { mode: `off` },
          i = Me(n.state.values).agentNetworkAccess != null,
          s =
            dt.find((e) => e.value === (t.preset_allowlist ?? `none`)) ?? dt[0],
          l;
        return (
          (l = S
            ? (0, Y.jsx)(p, {
                id: `settings.cloudEnvironments.network.policy.loading`,
                defaultMessage: `Checking workspace network policy…`,
                description: `Shown while workspace policy is being loaded before enabling cloud environment network controls`,
              })
            : C
              ? (0, Y.jsx)(p, {
                  id: `settings.cloudEnvironments.network.policy.error`,
                  defaultMessage: `Couldn’t check your workspace network policy`,
                  description: `Error explaining why cloud environment network controls are temporarily unavailable`,
                })
              : w
                ? (0, Y.jsx)(p, {
                    id: `settings.cloudEnvironments.network.policy.blocked`,
                    defaultMessage: `Your workspace doesn’t allow internet access after setup`,
                    description: `Explains that workspace policy disables internet access for cloud tasks after setup`,
                  })
                : t.mode === `off`
                  ? (0, Y.jsx)(p, {
                      id: `settings.cloudEnvironments.network.off.description`,
                      defaultMessage: `Internet access will be disabled after setup. Codex will only be able to use dependencies installed by the setup script.`,
                      description: `Explains that cloud task network access is disabled after setup and dependencies must be installed beforehand`,
                    })
                  : (0, Y.jsx)(p, {
                      id: `settings.cloudEnvironments.editor.network.mode.description`,
                      defaultMessage: `Controls internet access after setup completes`,
                      description: `Explanation for cloud environment network access`,
                    })),
          (0, Y.jsxs)(B, {
            children: [
              (0, Y.jsx)(B.Header, {
                title: (0, Y.jsx)(p, {
                  id: `settings.cloudEnvironments.editor.network`,
                  defaultMessage: `Agent internet access`,
                  description: `Heading for cloud environment network access`,
                }),
              }),
              (0, Y.jsxs)(B.Content, {
                children: [
                  (0, Y.jsxs)(te, {
                    children: [
                      (0, Y.jsx)(m, {
                        label: (0, Y.jsx)(p, {
                          id: `settings.cloudEnvironments.editor.network.mode`,
                          defaultMessage: `Access`,
                          description: `Label for the cloud environment network access mode`,
                        }),
                        description: l,
                        control: (0, Y.jsx)(G, {
                          ariaLabel: o.formatMessage({
                            id: `settings.cloudEnvironments.editor.network.aria`,
                            defaultMessage: `Agent internet access`,
                            description: `Accessible label for cloud environment network access`,
                          }),
                          options: [
                            {
                              id: `off`,
                              label: (0, Y.jsx)(p, {
                                id: `settings.cloudEnvironments.network.off`,
                                defaultMessage: `Off`,
                                description: `Label for disabled cloud environment network access`,
                              }),
                              disabled: r,
                            },
                            {
                              id: `on`,
                              label: (0, Y.jsx)(p, {
                                id: `settings.cloudEnvironments.network.on`,
                                defaultMessage: `On`,
                                description: `Label for enabled cloud environment network access`,
                              }),
                              disabled: T,
                            },
                          ],
                          selectedId: t.mode === `off` ? `off` : `on`,
                          onSelect: (e) =>
                            n.setFieldValue(`agentNetworkAccess`, {
                              ...t,
                              mode: e,
                              preset_allowlist: t.preset_allowlist ?? `codex`,
                            }),
                        }),
                      }),
                      C
                        ? (0, Y.jsx)(m, {
                            label: null,
                            control: (0, Y.jsx)(f, {
                              color: `secondary`,
                              size: `toolbar`,
                              type: `button`,
                              onClick: () => void x(),
                              children: (0, Y.jsx)(p, {
                                id: `settings.cloudEnvironments.network.policy.retry`,
                                defaultMessage: `Retry`,
                                description: `Retries loading the workspace network policy for cloud environments`,
                              }),
                            }),
                          })
                        : null,
                      t.mode === `off`
                        ? null
                        : (0, Y.jsxs)(Y.Fragment, {
                            children: [
                              (0, Y.jsx)(m, {
                                label: (0, Y.jsx)(p, {
                                  id: `settings.cloudEnvironments.network.preset`,
                                  defaultMessage: `Domain access`,
                                  description: `Label for the allowed-domain preset in cloud environment network settings`,
                                }),
                                controlSizing: `grow`,
                                control: (0, Y.jsxs)(`span`, {
                                  className: `flex flex-wrap items-center justify-end gap-2`,
                                  children: [
                                    (0, Y.jsx)(pe, {
                                      triggerButton: (0, Y.jsx)(we, {
                                        disabled: T,
                                        "aria-label": o.formatMessage({
                                          id: `settings.cloudEnvironments.network.preset.aria`,
                                          defaultMessage: `Domain access`,
                                          description: `Accessible label for the cloud environment allowed-domain preset`,
                                        }),
                                        children: (0, Y.jsx)(p, { ...s.label }),
                                      }),
                                      children: (0, Y.jsx)(D.RadioGroup, {
                                        value: t.preset_allowlist ?? `none`,
                                        children: dt.map((e) =>
                                          (0, Y.jsx)(
                                            D.RadioItem,
                                            {
                                              value: e.value,
                                              onSelect: () =>
                                                n.setFieldValue(
                                                  `agentNetworkAccess`,
                                                  {
                                                    ...t,
                                                    preset_allowlist: e.value,
                                                  },
                                                ),
                                              children: (0, Y.jsx)(p, {
                                                ...e.label,
                                              }),
                                            },
                                            e.value,
                                          ),
                                        ),
                                      }),
                                    }),
                                    (0, Y.jsx)(R, {
                                      appearance: `secondary`,
                                      href: `https://developers.openai.com/codex/cloud/internet-access#preset-domain-lists`,
                                      initiator: `external_link`,
                                      openTarget: a
                                        ? `external-browser`
                                        : void 0,
                                      children: (0, Y.jsx)(p, {
                                        id: `settings.cloudEnvironments.network.domainDetails`,
                                        defaultMessage: `Domain details`,
                                        description: `Link beside the domain allowlist selector in legacy cloud environment settings that opens documentation listing the domains included in each preset`,
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                              t.preset_allowlist === `all`
                                ? null
                                : (0, Y.jsx)(m, {
                                    label: (0, Y.jsx)(p, {
                                      id: `settings.cloudEnvironments.editor.network.allowedDomains`,
                                      defaultMessage: `Allowed domains`,
                                      description: `Label for allowed cloud environment network domains`,
                                    }),
                                    description: i
                                      ? (0, Y.jsx)(`span`, {
                                          id: c,
                                          role: `alert`,
                                          className: `text-danger`,
                                          children: (0, Y.jsx)(p, {
                                            id: `settings.cloudEnvironments.network.domains.required`,
                                            defaultMessage: `Enter at least one allowed domain, or choose a different domain preset`,
                                            description: `Validation message when custom cloud network access has no allowed domains`,
                                          }),
                                        })
                                      : (0, Y.jsx)(p, {
                                          id: `settings.cloudEnvironments.network.domains.help`,
                                          defaultMessage: `Separate domains with commas`,
                                          description: `Instructions for entering allowed domains in cloud environment network settings`,
                                        }),
                                    control: (0, Y.jsx)(q, {
                                      children: (0, Y.jsx)(W, {
                                        "aria-label": o.formatMessage({
                                          id: `settings.cloudEnvironments.editor.network.allowedDomains.aria`,
                                          defaultMessage: `Allowed domains`,
                                          description: `Accessible label for allowed cloud environment network domains`,
                                        }),
                                        disabled: T,
                                        "aria-invalid": i,
                                        "aria-describedby": i ? c : void 0,
                                        value: t.allowlist_domains ?? ``,
                                        onChange: (e) =>
                                          n.setFieldValue(
                                            `agentNetworkAccess`,
                                            {
                                              ...t,
                                              allowlist_domains: e.target.value,
                                            },
                                          ),
                                      }),
                                    }),
                                  }),
                              (0, Y.jsx)(m, {
                                label: (0, Y.jsx)(p, {
                                  id: `settings.cloudEnvironments.network.methods`,
                                  defaultMessage: `Read-only HTTP methods`,
                                  description: `Label for restricting a cloud environment's allowed HTTP methods`,
                                }),
                                description: (0, Y.jsx)(p, {
                                  id: `settings.cloudEnvironments.network.methods.description`,
                                  defaultMessage: `Allow only GET, HEAD, and OPTIONS`,
                                  description: `Explains which HTTP methods remain available when the cloud environment method restriction is enabled`,
                                }),
                                control: (0, Y.jsx)(j, {
                                  ariaLabel: o.formatMessage({
                                    id: `settings.cloudEnvironments.network.methods.aria`,
                                    defaultMessage: `Read-only HTTP methods`,
                                    description: `Accessible label for restricting HTTP methods in a cloud environment`,
                                  }),
                                  checked: t.safe_methods_only ?? !1,
                                  disabled: T,
                                  onChange: (e) =>
                                    n.setFieldValue(`agentNetworkAccess`, {
                                      ...t,
                                      safe_methods_only: e,
                                    }),
                                }),
                              }),
                            ],
                          }),
                    ],
                  }),
                  null,
                  t.mode !== `off` && !S && !C && !w
                    ? (0, Y.jsx)(Ie, {
                        variant: `settings`,
                        layout: `vertical`,
                        type: `caution`,
                        ariaLive: `polite`,
                        title: (0, Y.jsx)(p, {
                          id: `settings.cloudEnvironments.network.risks.title`,
                          defaultMessage: `Enabling internet access exposes your environment to security risks`,
                          description: `Warning title shown when agent internet access is enabled for a legacy cloud environment`,
                        }),
                        content: (0, Y.jsx)(p, {
                          id: `settings.cloudEnvironments.network.risks.description`,
                          defaultMessage: `These include prompt injection, exfiltration of code or secrets, inclusion of malware or vulnerabilities, or use of content with license restrictions. <docs>See the docs</docs> for an example exfiltration attack.{br}{br}To mitigate risks, only allow necessary domains and methods, and always review Codex's outputs and work log.`,
                          description: `Warning body shown when agent internet access is enabled for a legacy cloud environment. The docs link opens the security risks documentation; br separates the risk explanation from advice for reducing those risks.`,
                          values: {
                            br: (0, Y.jsx)(`br`, {}),
                            docs: (e) =>
                              (0, Y.jsx)(R, {
                                appearance: `inherit`,
                                underline: `always`,
                                href: `https://developers.openai.com/codex/cloud/internet-access#risks-of-agent-internet-access`,
                                initiator: `external_link`,
                                openTarget: a ? `external-browser` : void 0,
                                children: e,
                              }),
                          },
                        }),
                      })
                    : null,
                ],
              }),
            ],
          })
        );
      }),
      (t[4] = w),
      (t[5] = T),
      (t[6] = c),
      (t[7] = C),
      (t[8] = n),
      (t[9] = a),
      (t[10] = o),
      (t[11] = r),
      (t[12] = S),
      (t[13] = x),
      (t[14] = E))
    : (E = t[14]);
  let O;
  return (
    t[15] !== n.Subscribe || t[16] !== E
      ? ((O = (0, Y.jsx)(n.Subscribe, { selector: ct, children: E })),
        (t[15] = n.Subscribe),
        (t[16] = E),
        (t[17] = O))
      : (O = t[17]),
    O
  );
}
function ct(e) {
  return e.values.agentNetworkAccess;
}
var lt, ut, Y, dt;
function ft() {
  return (ft = e(() => {
    ((lt = N()),
      re(),
      (ut = O()),
      h(),
      r(),
      _(),
      Fe(),
      g(),
      M(),
      L(),
      I(),
      V(),
      ae(),
      H(),
      c(),
      P(),
      o(),
      oe(),
      Qe(),
      F(),
      (Y = A()),
      (dt = [
        {
          value: `none`,
          label: a({
            id: `settings.cloudEnvironments.network.preset.none`,
            defaultMessage: `Custom domains`,
            description: `Allow only the domains entered below in the cloud environment network settings`,
          }),
        },
        {
          value: `codex`,
          label: a({
            id: `settings.cloudEnvironments.network.preset.dependencies`,
            defaultMessage: `Common dependencies`,
            description: `Allow the standard coding dependency domains in the cloud environment network settings`,
          }),
        },
        {
          value: `all`,
          label: a({
            id: `settings.cloudEnvironments.network.preset.all`,
            defaultMessage: `All domains`,
            description: `Allow all domains in the cloud environment network settings`,
          }),
        },
      ]));
  }))();
}
function pt(e) {
  let t = (0, gt.c)(8),
    { form: n, isPending: r, preferredConnectorId: i } = e,
    [a, o] = (0, _t.useState)(!1),
    s;
  t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i
    ? ((s = (e) => {
        let { githubConnectorId: t, repositoryName: s } = e;
        return (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(we, {
              disabled: r,
              onClick: () => o(!0),
              children:
                s ||
                (0, X.jsx)(p, {
                  id: `settings.cloudEnvironments.editor.repository.select`,
                  defaultMessage: `Select a repository`,
                  description: `Placeholder for the cloud environment repository selector`,
                }),
            }),
            a
              ? (0, X.jsx)(ht, {
                  isPending: r,
                  preferredConnectorId: t ?? i,
                  onClose: () => o(!1),
                  onSelect: (e) => {
                    let { connectorId: t, repository: r } = e;
                    (n.setFieldValue(
                      `label`,
                      Oe(r.repository_full_name, n.getFieldValue(`label`), s),
                    ),
                      n.setFieldValue(`githubConnectorId`, t),
                      n.setFieldValue(`repositoryId`, r.id),
                      n.setFieldValue(`repositoryName`, r.repository_full_name),
                      o(!1));
                  },
                })
              : null,
          ],
        });
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] !== n.Subscribe || t[6] !== s
      ? ((c = (0, X.jsx)(n.Subscribe, { selector: mt, children: s })),
        (t[5] = n.Subscribe),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function mt(e) {
  return {
    githubConnectorId: e.values.githubConnectorId,
    repositoryName: e.values.repositoryName,
  };
}
function ht(e) {
  let t = (0, gt.c)(19),
    { isPending: n, preferredConnectorId: r, onClose: i, onSelect: a } = e,
    o;
  t[0] === i
    ? (o = t[1])
    : ((o = (e) => {
        e || i();
      }),
      (t[0] = i),
      (t[1] = o));
  let s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = []), (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsx)(k, {
        className: `heading-lg font-semibold`,
        children: (0, X.jsx)(p, {
          id: `settings.cloudEnvironments.editor.repository.dialogTitle`,
          defaultMessage: `Choose a repository`,
          description: `Title of the repository selection dialog for a legacy cloud environment`,
        }),
      })),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] === a
    ? (l = t[5])
    : ((l = (e) => {
        let t = e[0];
        t != null && a(t);
      }),
      (t[4] = a),
      (t[5] = l));
  let u;
  t[6] !== n || t[7] !== r || t[8] !== l
    ? ((u = (0, X.jsx)(vt, {
        disabled: n,
        preferredConnectorId: r,
        selectionMode: `single`,
        selectedRepositories: s,
        header: c,
        onChange: l,
      })),
      (t[6] = n),
      (t[7] = r),
      (t[8] = l),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, X.jsx)(p, {
        id: `settings.cloudEnvironments.editor.repository.cancel`,
        defaultMessage: `Cancel`,
        description: `Closes the repository dialog without changing the cloud environment`,
      })),
      (t[10] = d))
    : (d = t[10]);
  let m;
  t[11] === i
    ? (m = t[12])
    : ((m = (0, X.jsx)(C, {
        expandSingleButton: !1,
        children: (0, X.jsx)(f, {
          color: `secondary`,
          onClick: i,
          size: `dialog`,
          type: `button`,
          children: d,
        }),
      })),
      (t[11] = i),
      (t[12] = m));
  let h;
  t[13] !== u || t[14] !== m
    ? ((h = (0, X.jsxs)(x, { size: `viewport`, children: [u, m] })),
      (t[13] = u),
      (t[14] = m),
      (t[15] = h))
    : (h = t[15]);
  let g;
  return (
    t[16] !== o || t[17] !== h
      ? ((g = (0, X.jsx)(E, {
          open: !0,
          size: `beacon`,
          onOpenChange: o,
          children: h,
        })),
        (t[16] = o),
        (t[17] = h),
        (t[18] = g))
      : (g = t[18]),
    g
  );
}
var gt, _t, X, vt;
function yt() {
  return (yt = e(() => {
    ((gt = N()),
      (_t = O()),
      h(),
      g(),
      me(),
      T(),
      U(),
      he(),
      P(),
      F(),
      (X = A()),
      n(),
      (vt = y(
        async () =>
          (
            await v(
              async () => {
                let { CloudEnvironmentRepositoryPicker: e } = await import(
                  `./repository-picker-9199802f8c16.js`
                );
                return { CloudEnvironmentRepositoryPicker: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
              import.meta.url,
            )
          ).CloudEnvironmentRepositoryPicker,
        {
          fallback: (0, X.jsx)(_e, {
            layout: `settings-row`,
            children: (0, X.jsx)(k, {
              children: (0, X.jsx)(p, {
                id: `settings.cloudEnvironments.editor.repository.loading`,
                defaultMessage: `Loading repositories…`,
                description: `Shown while the cloud environment repository picker loads`,
              }),
            }),
          }),
          errorFallback: (0, X.jsx)(_e, {
            layout: `settings-row`,
            children: (0, X.jsx)(k, {
              children: (0, X.jsx)(p, {
                id: `settings.cloudEnvironments.editor.repository.loadFailed`,
                defaultMessage: `Couldn’t open the repository picker. Reload the app and try again`,
                description: `Recovery instructions when the repository picker code could not be downloaded after retrying`,
              }),
            }),
          }),
        },
      )));
  }))();
}
function bt(e) {
  let t = (0, St.c)(7),
    { form: n, isPending: r } = e,
    i = ee(),
    a;
  t[0] !== n || t[1] !== i || t[2] !== r
    ? ((a = (e) => {
        let t = e.autoSetupSettings?.use_auto_setup ?? e.setupCommands === ``,
          a = e.cacheSettings?.post_setup_cache_enabled ?? !1;
        return (0, Z.jsxs)(B, {
          children: [
            (0, Z.jsx)(B.Header, {
              title: (0, Z.jsx)(p, {
                id: `settings.cloudEnvironments.editor.setup.title`,
                defaultMessage: `Code execution`,
                description: `Heading for dependency installation and container caching when configuring a cloud environment`,
              }),
            }),
            (0, Z.jsx)(B.Content, {
              children: (0, Z.jsxs)(te, {
                children: [
                  (0, Z.jsx)(m, {
                    label: (0, Z.jsx)(p, {
                      id: `settings.cloudEnvironments.editor.runtime.cache`,
                      defaultMessage: `Container Caching`,
                      description: `Label for cloud environment post-setup caching`,
                    }),
                    description: (0, Z.jsx)(p, {
                      id: `settings.cloudEnvironments.editor.setup.cache.description`,
                      defaultMessage: `Speed up container start by caching state after running the setup script. Maintenance scripts are run before every task.`,
                      description: `Explains why cloud environment setup can be cached`,
                    }),
                    control: (0, Z.jsx)(j, {
                      ariaLabel: i.formatMessage({
                        id: `settings.cloudEnvironments.editor.runtime.cache.aria`,
                        defaultMessage: `Container Caching`,
                        description: `Accessible label for cloud environment post-setup caching`,
                      }),
                      checked: a,
                      disabled: r,
                      onChange: (e) =>
                        n.setFieldValue(`cacheSettings`, {
                          post_setup_cache_enabled: e,
                        }),
                    }),
                  }),
                  (0, Z.jsx)(m, {
                    label: (0, Z.jsx)(p, {
                      id: `settings.cloudEnvironments.editor.setup.mode`,
                      defaultMessage: `Setup script`,
                      description: `Label for choosing automatic or manual dependency installation in a cloud environment`,
                    }),
                    description: t
                      ? (0, Z.jsx)(p, {
                          id: `settings.cloudEnvironments.editor.setup.automatic.description`,
                          defaultMessage: `Runs the install commands like npm install for common package managers`,
                          description: `Explains automatic dependency installation in a cloud environment`,
                        })
                      : (0, Z.jsx)(p, {
                          id: `settings.cloudEnvironments.editor.setup.manual.description`,
                          defaultMessage: `Run your own setup script after the repository is cloned`,
                          description: `Explains manual dependency installation in a cloud environment`,
                        }),
                    control: (0, Z.jsx)(G, {
                      ariaLabel: i.formatMessage({
                        id: `settings.cloudEnvironments.editor.setup.mode.aria`,
                        defaultMessage: `Setup script mode`,
                        description: `Accessible label for automatic or manual cloud environment setup`,
                      }),
                      selectedId: t ? `automatic` : `manual`,
                      options: [
                        {
                          id: `automatic`,
                          disabled: r,
                          label: (0, Z.jsx)(p, {
                            id: `settings.cloudEnvironments.editor.setup.automatic`,
                            defaultMessage: `Automatic`,
                            description: `Choose automatic dependency installation for a cloud environment`,
                          }),
                        },
                        {
                          id: `manual`,
                          disabled: r,
                          label: (0, Z.jsx)(p, {
                            id: `settings.cloudEnvironments.editor.setup.manual`,
                            defaultMessage: `Manual`,
                            description: `Choose a custom setup script for a cloud environment`,
                          }),
                        },
                      ],
                      onSelect: (e) =>
                        n.setFieldValue(`autoSetupSettings`, {
                          use_auto_setup: e === `automatic`,
                        }),
                    }),
                  }),
                  t
                    ? null
                    : (0, Z.jsx)(m, {
                        variant: `stacked`,
                        label: null,
                        description: (0, Z.jsx)(p, {
                          id: `settings.cloudEnvironments.editor.setup.network`,
                          defaultMessage: `Network access is available during setup, even when agent internet access is off`,
                          description: `Explains that the cloud environment setup script can download dependencies regardless of the agent network setting`,
                        }),
                        control: (0, Z.jsx)(De, {
                          "aria-label": i.formatMessage({
                            id: `settings.cloudEnvironments.editor.setup.aria`,
                            defaultMessage: `Setup script`,
                            description: `Accessible label for a cloud environment setup script`,
                          }),
                          autoResize: !0,
                          disabled: r,
                          rows: 3,
                          value: e.setupCommands,
                          variant: `compact`,
                          onChange: (e) =>
                            n.setFieldValue(`setupCommands`, e.target.value),
                        }),
                      }),
                  a && !t
                    ? (0, Z.jsx)(m, {
                        variant: `stacked`,
                        label: (0, Z.jsx)(p, {
                          id: `settings.cloudEnvironments.editor.maintenance`,
                          defaultMessage: `Maintenance script`,
                          description: `Label for a cloud environment maintenance script`,
                        }),
                        description: (0, Z.jsx)(p, {
                          id: `settings.cloudEnvironments.editor.maintenance.description`,
                          defaultMessage: `Runs before every task when using a cached container`,
                          description: `Explanation for the cloud environment maintenance script`,
                        }),
                        control: (0, Z.jsx)(De, {
                          "aria-label": i.formatMessage({
                            id: `settings.cloudEnvironments.editor.maintenance.aria`,
                            defaultMessage: `Maintenance script`,
                            description: `Accessible label for a cloud environment maintenance script`,
                          }),
                          autoResize: !0,
                          disabled: r,
                          rows: 3,
                          value: e.maintenanceSetupCommands,
                          variant: `compact`,
                          onChange: (e) =>
                            n.setFieldValue(
                              `maintenanceSetupCommands`,
                              e.target.value,
                            ),
                        }),
                      })
                    : null,
                ],
              }),
            }),
          ],
        });
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = r),
      (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] !== n.Subscribe || t[5] !== a
      ? ((o = (0, Z.jsx)(n.Subscribe, { selector: xt, children: a })),
        (t[4] = n.Subscribe),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function xt(e) {
  return e.values;
}
var St, Z;
function Ct() {
  return (Ct = e(() => {
    ((St = N()), h(), I(), V(), ae(), H(), c(), o(), (Z = A()));
  }))();
}
function wt(e) {
  let t = (0, kt.c)(14),
    {
      ref: n,
      environment: r,
      initialRepository: i,
      inDialog: a,
      requestContext: o,
      onCancel: s,
      onSaved: c,
    } = e,
    l = a !== void 0 && a;
  if (r == null) {
    let e;
    return (
      t[0] !== l ||
      t[1] !== i ||
      t[2] !== s ||
      t[3] !== c ||
      t[4] !== n ||
      t[5] !== o
        ? ((e = (0, $.jsx)(Tt, {
            ref: n,
            initialRepository: i,
            inDialog: l,
            requestContext: o,
            onCancel: s,
            onSaved: c,
          })),
          (t[0] = l),
          (t[1] = i),
          (t[2] = s),
          (t[3] = c),
          (t[4] = n),
          (t[5] = o),
          (t[6] = e))
        : (e = t[6]),
      e
    );
  }
  let u;
  return (
    t[7] !== r ||
    t[8] !== l ||
    t[9] !== s ||
    t[10] !== c ||
    t[11] !== n ||
    t[12] !== o
      ? ((u = (0, $.jsx)(Et, {
          ref: n,
          environment: r,
          inDialog: l,
          requestContext: o,
          onCancel: s,
          onSaved: c,
          preferredConnectorId: null,
        })),
        (t[7] = r),
        (t[8] = l),
        (t[9] = s),
        (t[10] = c),
        (t[11] = n),
        (t[12] = o),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
function Tt(e) {
  let t = (0, kt.c)(8),
    {
      ref: n,
      initialRepository: r,
      inDialog: i,
      requestContext: a,
      onCancel: o,
      onSaved: s,
    } = e,
    c = i !== void 0 && i,
    l = He(),
    u = r?.githubConnectorId ?? l.data?.preferred_github_connector_id ?? null,
    d;
  return (
    t[0] !== c ||
    t[1] !== r ||
    t[2] !== o ||
    t[3] !== s ||
    t[4] !== n ||
    t[5] !== a ||
    t[6] !== u
      ? ((d = (0, $.jsx)(Et, {
          ref: n,
          environment: null,
          initialRepository: r,
          inDialog: c,
          requestContext: a,
          onCancel: o,
          onSaved: s,
          preferredConnectorId: u,
        })),
        (t[0] = c),
        (t[1] = r),
        (t[2] = o),
        (t[3] = s),
        (t[4] = n),
        (t[5] = a),
        (t[6] = u),
        (t[7] = d))
      : (d = t[7]),
    d
  );
}
function Et(e) {
  let t = (0, kt.c)(49),
    {
      ref: n,
      environment: r,
      initialRepository: i,
      inDialog: a,
      requestContext: o,
      onCancel: c,
      onSaved: u,
      preferredConnectorId: d,
    } = e,
    h = a !== void 0 && a,
    g = fe(l),
    _ = ee(),
    v = (0, Q.useId)(),
    y = (0, Q.useId)(),
    b = (0, Q.useId)(),
    x = (0, Q.useId)(),
    [C, T] = (0, Q.useState)(!1),
    { data: E, error: ne, isError: O, refetch: k } = Ee(),
    A = E != null || (ne instanceof le && ne.status === 404),
    [re, ae] = (0, Q.useState)(!1),
    [oe, se] = (0, Q.useState)(!1),
    ce;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, $.jsx)(p, {
        id: `settings.cloudEnvironments.editor.machine.universal`,
        defaultMessage: `Universal`,
        description: `Name of the built-in general-purpose machine preset for cloud environments`,
      })),
      (t[0] = ce))
    : (ce = t[0]);
  let ue = ce,
    { planAtLogin: j } = s(),
    M = ge(Le),
    N = ge(xe),
    me = ge(ve),
    he = S(`479474474`),
    _e;
  t[1] === j ? (_e = t[2]) : ((_e = de(j) || ie(j)), (t[1] = j), (t[2] = _e));
  let ye = _e,
    Se = r ?? void 0,
    P = ye ? `workspace` : `private`,
    Ce;
  t[3] !== i || t[4] !== d || t[5] !== Se || t[6] !== P
    ? ((Ce = be(Se, d, i, P)),
      (t[3] = i),
      (t[4] = d),
      (t[5] = Se),
      (t[6] = P),
      (t[7] = Ce))
    : (Ce = t[7]);
  let F = ze({
      defaultValues: Ce,
      onSubmit: (e) => {
        let { value: t } = e;
        if (
          Te(
            t,
            M.data?.some((e) => e.id === t.machineId) === !0,
            r?.machine_id,
            E,
            r?.id,
          ) &&
          (A || t.label.trim() === r?.label)
        ) {
          if (r == null) {
            N.mutate(
              { requestBody: je(t), requestContext: o },
              {
                onSuccess: (e) => {
                  o?.signal.aborted ||
                    (g.get(w).success(
                      _.formatMessage({
                        id: `settings.cloudEnvironments.create.success`,
                        defaultMessage: `Created cloud environment`,
                        description: `Toast shown after creating a cloud environment`,
                      }),
                    ),
                    F.reset(t),
                    u(e.id));
                },
                onError: () => {
                  o?.signal.aborted ||
                    g.get(w).danger(
                      _.formatMessage({
                        id: `settings.cloudEnvironments.create.error`,
                        defaultMessage: `Unable to create cloud environment`,
                        description: `Toast shown when creating a cloud environment fails`,
                      }),
                      {
                        errorAnalytics: {
                          toastId: `wham_mutations_failed_to_create_environment`,
                        },
                      },
                    );
                },
              },
            );
            return;
          }
          me.mutate(
            { environmentId: r.id, requestBody: Ne(t, r), requestContext: o },
            {
              onSuccess: () => {
                o?.signal.aborted ||
                  (g.get(w).success(
                    _.formatMessage({
                      id: `settings.cloudEnvironments.update.success`,
                      defaultMessage: `Updated cloud environment`,
                      description: `Toast shown after updating a cloud environment`,
                    }),
                  ),
                  F.reset(t),
                  u(r.id));
              },
              onError: () => {
                o?.signal.aborted ||
                  g.get(w).danger(
                    _.formatMessage({
                      id: `settings.cloudEnvironments.update.error`,
                      defaultMessage: `Unable to update cloud environment. Reload and try again`,
                      description: `Toast shown when updating a cloud environment fails`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `wham_edit_environment_failed_to_update_environment`,
                      },
                    },
                  );
              },
            },
          );
        }
      },
    }),
    I = N.isPending || me.isPending,
    Oe = Re(F.store, Ot);
  ke(v, Oe || I);
  let Ae;
  t[8] !== Oe || t[9] !== I || t[10] !== c
    ? ((Ae = () => {
        I || (Oe ? T(!0) : c());
      }),
      (t[8] = Oe),
      (t[9] = I),
      (t[10] = c),
      (t[11] = Ae))
    : (Ae = t[11]);
  let L = Ae,
    R;
  (t[12] === L
    ? (R = t[13])
    : ((R = () => ({ requestClose: L })), (t[12] = L), (t[13] = R)),
    (0, Q.useImperativeHandle)(n, R));
  let z;
  t[14] === F
    ? (z = t[15])
    : ((z = (e) => {
        (e.preventDefault(), F.handleSubmit());
      }),
      (t[14] = F),
      (t[15] = z));
  let V;
  t[16] !== b ||
  t[17] !== x ||
  t[18] !== r ||
  t[19] !== E ||
  t[20] !== O ||
  t[21] !== F ||
  t[22] !== h ||
  t[23] !== i ||
  t[24] !== _ ||
  t[25] !== I ||
  t[26] !== M ||
  t[27] !== y ||
  t[28] !== A ||
  t[29] !== re ||
  t[30] !== d ||
  t[31] !== k ||
  t[32] !== L ||
  t[33] !== he ||
  t[34] !== ye ||
  t[35] !== oe
    ? ((V = (e) => {
        let t = Me(e, E, r?.id),
          n = oe || t.workspaceDirectory != null,
          a = M.data?.find((t) => t.id === e.machineId),
          o = r?.machine_id === e.machineId ? r.machine : void 0;
        return (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(B, {
              children: (0, $.jsx)(B.Content, {
                children: (0, $.jsxs)(te, {
                  children: [
                    (0, $.jsx)(m, {
                      label: (0, $.jsx)(p, {
                        id: `settings.cloudEnvironments.editor.repository`,
                        defaultMessage: `Repository`,
                        description: `Label for a cloud environment repository`,
                      }),
                      control:
                        r == null && i == null
                          ? (0, $.jsx)(pt, {
                              form: F,
                              isPending: I,
                              preferredConnectorId: d,
                            })
                          : (0, $.jsx)(q, {
                              children: (0, $.jsx)(W, {
                                "aria-label": _.formatMessage({
                                  id: `settings.cloudEnvironments.editor.repository.aria`,
                                  defaultMessage: `Repository`,
                                  description: `Accessible label for a cloud environment repository input`,
                                }),
                                disabled: !0,
                                value: e.repositoryName,
                              }),
                            }),
                    }),
                    (0, $.jsx)(F.Field, {
                      name: `label`,
                      children: (e) => {
                        let n =
                            t.label != null &&
                            (e.state.meta.isTouched || t.label === `duplicate`),
                          r;
                        return (
                          n && t.label != null
                            ? (r = (0, $.jsx)(`span`, {
                                id: y,
                                role: `alert`,
                                className: `text-danger`,
                                children: (0, $.jsx)(p, { ...Mt[t.label] }),
                              }))
                            : !A && O
                              ? (r = (0, $.jsx)(f, {
                                  color: `ghostSecondary`,
                                  size: `inline`,
                                  type: `button`,
                                  onClick: () => void k(),
                                  children: (0, $.jsx)(p, {
                                    id: `settings.cloudEnvironments.name.retry`,
                                    defaultMessage: `Couldn’t check existing names. Retry`,
                                    description: `Retries loading cloud environments after checking for duplicate names fails`,
                                  }),
                                }))
                              : A ||
                                (r = (0, $.jsx)(p, {
                                  id: `settings.cloudEnvironments.name.checking`,
                                  defaultMessage: `Checking existing environment names…`,
                                  description: `Shown while loading cloud environments to check for duplicate names before saving`,
                                })),
                          (0, $.jsx)(m, {
                            label: (0, $.jsx)(p, {
                              id: `settings.cloudEnvironments.editor.name`,
                              defaultMessage: `Name`,
                              description: `Label for a cloud environment name`,
                            }),
                            description: r,
                            control: (0, $.jsx)(q, {
                              children: (0, $.jsx)(W, {
                                "aria-invalid": n,
                                "aria-describedby": n ? y : void 0,
                                onBlur: e.handleBlur,
                                "aria-label": _.formatMessage({
                                  id: `settings.cloudEnvironments.editor.name.aria`,
                                  defaultMessage: `Environment name`,
                                  description: `Accessible label for a cloud environment name input`,
                                }),
                                disabled: I,
                                maxLength: 64,
                                value: e.state.value,
                                onChange: (t) => e.handleChange(t.target.value),
                              }),
                            }),
                          })
                        );
                      },
                    }),
                    (0, $.jsx)(F.Field, {
                      name: `description`,
                      children: (e) =>
                        (0, $.jsx)(m, {
                          label: (0, $.jsx)(p, {
                            id: `settings.cloudEnvironments.editor.description`,
                            defaultMessage: `Description`,
                            description: `Label for a cloud environment description`,
                          }),
                          description: (0, $.jsx)(p, {
                            id: `settings.cloudEnvironments.editor.description.help`,
                            defaultMessage: `Explain to members of your organization what this environment is for`,
                            description: `Help text for the description of a legacy cloud environment`,
                          }),
                          control: (0, $.jsx)(q, {
                            children: (0, $.jsx)(De, {
                              "aria-label": _.formatMessage({
                                id: `settings.cloudEnvironments.editor.description.aria`,
                                defaultMessage: `Environment description`,
                                description: `Accessible label for a cloud environment description input`,
                              }),
                              disabled: I,
                              maxLength: 512,
                              placeholder: _.formatMessage({
                                id: `settings.cloudEnvironments.editor.description.placeholder`,
                                defaultMessage: `1-2 sentence description`,
                                description: `Placeholder for a short description of a legacy cloud environment`,
                              }),
                              rows: 2,
                              value: e.state.value,
                              variant: `compact`,
                              onChange: (t) => e.handleChange(t.target.value),
                            }),
                          }),
                        }),
                    }),
                    (0, $.jsx)(F.Field, {
                      name: `machineId`,
                      children: (t) =>
                        (0, $.jsx)(m, {
                          label: (0, $.jsx)(p, {
                            id: `settings.cloudEnvironments.editor.machine`,
                            defaultMessage: `Container image`,
                            description: `Label for the container image used by a cloud environment`,
                          }),
                          description: (0, $.jsxs)($.Fragment, {
                            children: [
                              M.isError
                                ? (0, $.jsx)(`div`, {
                                    children: (0, $.jsx)(p, {
                                      id: `settings.cloudEnvironments.editor.machine.error`,
                                      defaultMessage: `Unable to load container images`,
                                      description: `Error shown when cloud environment machines cannot be loaded`,
                                    }),
                                  })
                                : null,
                              (0, $.jsx)(p, {
                                id: `settings.cloudEnvironments.editor.workspaceDirectory.summary`,
                                defaultMessage: `The repository will be cloned to {directory}. <edit>Edit workspace directory</edit>.`,
                                description: `Helper text beneath Container image in the cloud environment form. The directory is the full path where the selected repository will be cloned. The edit link reveals the workspace directory input.`,
                                values: {
                                  directory: At.default.posix.join(
                                    e.workspaceDirectory.trim(),
                                    At.default.posix.basename(e.repositoryName),
                                  ),
                                  edit: (e) =>
                                    (0, $.jsx)(f, {
                                      className: `inline-flex max-w-full underline underline-offset-2`,
                                      "aria-controls": x,
                                      "aria-expanded": n,
                                      color: `ghostMuted`,
                                      disabled: I,
                                      size: `inline`,
                                      type: `button`,
                                      onClick: () => se(!n),
                                      children: (0, $.jsx)(`span`, {
                                        className: `min-w-0 text-start break-words whitespace-normal`,
                                        children: e,
                                      }),
                                    }),
                                },
                              }),
                            ],
                          }),
                          control: M.isError
                            ? (0, $.jsxs)(`div`, {
                                className: `flex items-center gap-2`,
                                children: [
                                  o == null
                                    ? null
                                    : (0, $.jsx)(we, {
                                        disabled: !0,
                                        children:
                                          o.id === `wham-public/wham-universal`
                                            ? ue
                                            : o.label,
                                      }),
                                  (0, $.jsx)(f, {
                                    color: `secondary`,
                                    onClick: () => void M.refetch(),
                                    size: `toolbar`,
                                    type: `button`,
                                    children: (0, $.jsx)(p, {
                                      id: `settings.cloudEnvironments.editor.machine.retry`,
                                      defaultMessage: `Retry`,
                                      description: `Button label for retrying cloud environment machine loading`,
                                    }),
                                  }),
                                ],
                              })
                            : (0, $.jsxs)($.Fragment, {
                                children: [
                                  (0, $.jsx)(pe, {
                                    triggerButton: (0, $.jsx)(we, {
                                      disabled: M.isPending || I,
                                      children:
                                        e.machineId ===
                                        `wham-public/wham-universal`
                                          ? ue
                                          : (a?.label ??
                                            o?.label ??
                                            (0, $.jsx)(p, {
                                              id: `settings.cloudEnvironments.editor.machine.select`,
                                              defaultMessage: `Select a container image`,
                                              description: `Placeholder for a cloud environment machine selector`,
                                            })),
                                    }),
                                    children: (0, $.jsx)(D.RadioGroup, {
                                      value: e.machineId,
                                      children: M.data?.map((e) =>
                                        (0, $.jsx)(
                                          D.RadioItem,
                                          {
                                            value: e.id,
                                            onSelect: () =>
                                              t.handleChange(e.id),
                                            children:
                                              e.id ===
                                              `wham-public/wham-universal`
                                                ? ue
                                                : e.label,
                                          },
                                          e.id,
                                        ),
                                      ),
                                    }),
                                  }),
                                  e.machineId === `wham-public/wham-universal`
                                    ? (0, $.jsx)(f, {
                                        color: `secondary`,
                                        size: `toolbar`,
                                        type: `button`,
                                        disabled: I,
                                        onClick: () => ae(!0),
                                        children: (0, $.jsx)(p, {
                                          id: `settings.cloudEnvironments.editor.packages`,
                                          defaultMessage: `Preinstalled packages`,
                                          description: `Button opening the installed language and runtime versions for the Universal cloud container image`,
                                        }),
                                      })
                                    : null,
                                ],
                              }),
                        }),
                    }),
                    n
                      ? (0, $.jsx)(F.Field, {
                          name: `workspaceDirectory`,
                          children: (e) =>
                            (0, $.jsx)(m, {
                              variant: `nested`,
                              label: (0, $.jsx)(p, {
                                id: `settings.cloudEnvironments.editor.workspaceDirectory`,
                                defaultMessage: `Workspace directory`,
                                description: `Label for a cloud environment workspace directory`,
                              }),
                              description: t.workspaceDirectory
                                ? (0, $.jsx)(`span`, {
                                    id: b,
                                    role: `alert`,
                                    className: `text-danger`,
                                    children: (0, $.jsx)(p, {
                                      id: `settings.cloudEnvironments.workspaceDirectory.invalid`,
                                      defaultMessage: `Enter an absolute directory such as /workspace, not the root directory`,
                                      description: `Validation message for an empty, relative, or root cloud environment workspace directory`,
                                    }),
                                  })
                                : (0, $.jsx)(p, {
                                    id: `settings.cloudEnvironments.editor.workspaceDirectory.description`,
                                    defaultMessage: `Directory where the repository is cloned; change this only when setup requires an absolute path`,
                                    description: `Explanation for the cloud environment workspace directory`,
                                  }),
                              control: (0, $.jsx)(q, {
                                children: (0, $.jsx)(W, {
                                  id: x,
                                  autoFocus: !0,
                                  "aria-label": _.formatMessage({
                                    id: `settings.cloudEnvironments.editor.workspaceDirectory.aria`,
                                    defaultMessage: `Workspace directory`,
                                    description: `Accessible label for the cloud environment workspace directory input`,
                                  }),
                                  disabled: I,
                                  "aria-invalid": t.workspaceDirectory != null,
                                  "aria-describedby": t.workspaceDirectory
                                    ? b
                                    : void 0,
                                  value: e.state.value,
                                  onChange: (t) =>
                                    e.handleChange(t.target.value),
                                }),
                              }),
                            }),
                        })
                      : null,
                  ],
                }),
              }),
            }),
            ye ? (0, $.jsx)(Ke, { form: F, isPending: I }) : null,
            (0, $.jsx)(bt, { form: F, isPending: I }),
            (0, $.jsx)(et, {
              form: F,
              isPending: I,
              showDomainScopedSecrets: he,
            }),
            (0, $.jsx)(st, { form: F, isPending: I, inDialog: h }),
            re
              ? (0, $.jsx)(jt, { form: F, isPending: I, onClose: () => ae(!1) })
              : null,
            (0, $.jsxs)(`div`, {
              className: `flex items-center justify-end gap-2`,
              children: [
                (0, $.jsx)(f, {
                  color: `secondary`,
                  size: `dialogAction`,
                  disabled: I,
                  onClick: L,
                  type: `button`,
                  children: (0, $.jsx)(p, {
                    id: `settings.cloudEnvironments.editor.cancel`,
                    defaultMessage: `Cancel`,
                    description: `Button label for cancelling cloud environment editing`,
                  }),
                }),
                (0, $.jsx)(f, {
                  color: `primary`,
                  size: `dialogAction`,
                  disabled:
                    !Te(e, a != null, r?.machine_id, E, r?.id) ||
                    (!A && e.label.trim() !== r?.label),
                  loading: I,
                  type: `submit`,
                  children:
                    r == null
                      ? (0, $.jsx)(p, {
                          id: `settings.cloudEnvironments.editor.create`,
                          defaultMessage: `Create environment`,
                          description: `Button label for creating a cloud environment`,
                        })
                      : (0, $.jsx)(p, {
                          id: `settings.cloudEnvironments.editor.save`,
                          defaultMessage: `Save changes`,
                          description: `Button label for saving a cloud environment`,
                        }),
                }),
              ],
            }),
          ],
        });
      }),
      (t[16] = b),
      (t[17] = x),
      (t[18] = r),
      (t[19] = E),
      (t[20] = O),
      (t[21] = F),
      (t[22] = h),
      (t[23] = i),
      (t[24] = _),
      (t[25] = I),
      (t[26] = M),
      (t[27] = y),
      (t[28] = A),
      (t[29] = re),
      (t[30] = d),
      (t[31] = k),
      (t[32] = L),
      (t[33] = he),
      (t[34] = ye),
      (t[35] = oe),
      (t[36] = V))
    : (V = t[36]);
  let H;
  t[37] !== F.Subscribe || t[38] !== V
    ? ((H = (0, $.jsx)(F.Subscribe, { selector: Dt, children: V })),
      (t[37] = F.Subscribe),
      (t[38] = V),
      (t[39] = H))
    : (H = t[39]);
  let U;
  t[40] !== z || t[41] !== H
    ? ((U = (0, $.jsx)(`form`, {
        className: `flex flex-col gap-[var(--padding-panel)]`,
        onSubmit: z,
        children: H,
      })),
      (t[40] = z),
      (t[41] = H),
      (t[42] = U))
    : (U = t[42]);
  let Pe = C ? c : null,
    Fe;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = () => T(!1)), (t[43] = Fe))
    : (Fe = t[43]);
  let G;
  t[44] === Pe
    ? (G = t[45])
    : ((G = (0, $.jsx)(Ge, {
        pendingNavigation: Pe,
        onClearPendingNavigation: Fe,
      })),
      (t[44] = Pe),
      (t[45] = G));
  let Ie;
  return (
    t[46] !== U || t[47] !== G
      ? ((Ie = (0, $.jsxs)($.Fragment, { children: [U, G] })),
        (t[46] = U),
        (t[47] = G),
        (t[48] = Ie))
      : (Ie = t[48]),
    Ie
  );
}
function Dt(e) {
  return e.values;
}
function Ot(e) {
  return !e.isDefaultValue;
}
var kt, At, Q, $, jt, Mt;
function Nt() {
  return (Nt = e(() => {
    ((kt = N()),
      Ve(),
      Be(),
      re(),
      (At = t(ue(), 1)),
      (Q = O()),
      h(),
      _(),
      ye(),
      g(),
      M(),
      he(),
      V(),
      b(),
      d(),
      H(),
      c(),
      P(),
      o(),
      We(),
      Pe(),
      u(),
      oe(),
      se(),
      Ue(),
      Ye(),
      ot(),
      Qe(),
      F(),
      ft(),
      Ae(),
      yt(),
      Ct(),
      ($ = A()),
      n(),
      (jt = y(
        async () =>
          (
            await v(
              async () => {
                let { CloudEnvironmentPackagesDialog: e } = await import(
                  `./cloud-environment-packages-dialog-b51b1d722847.js`
                );
                return { CloudEnvironmentPackagesDialog: e };
              },
              __vite__mapDeps([9, 2, 1, 3, 5, 6]),
              import.meta.url,
            )
          ).CloudEnvironmentPackagesDialog,
      )),
      (Mt = i({
        required: {
          id: `settings.cloudEnvironments.name.required`,
          defaultMessage: `Enter an environment name`,
          description: `Validation error for an empty cloud environment name`,
        },
        "too-long": {
          id: `settings.cloudEnvironments.name.tooLong`,
          defaultMessage: `Use 64 characters or fewer`,
          description: `Validation error for a cloud environment name exceeding the maximum length`,
        },
        duplicate: {
          id: `settings.cloudEnvironments.name.duplicate`,
          defaultMessage: `An environment with this name already exists`,
          description: `Validation error asking the user to choose a different name for a cloud environment`,
        },
      })));
  }))();
}
export { Nt as n, wt as t };
//# sourceMappingURL=cloud-environment-editor-89dc8b212a88.js.map
