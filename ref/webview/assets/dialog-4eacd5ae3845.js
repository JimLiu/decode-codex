import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  BS as n,
  Ey as r,
  Fa as i,
  Fy as a,
  GS as o,
  Ia as s,
  KS as c,
  LE as l,
  Lg as u,
  ME as d,
  Ma as f,
  Nin as p,
  Ny as m,
  Oin as h,
  PE as g,
  RE as _,
  Rg as v,
  Rin as ee,
  Ty as y,
  US as te,
  VS as b,
  WS as ne,
  YS as x,
  ZS as re,
  cfn as S,
  eC as ie,
  eln as C,
  gC as w,
  ja as T,
  jy as E,
  lo as ae,
  mC as oe,
  sfn as D,
  tC as se,
  uo as O,
} from "./app-shared-122c56612a72.js";
import {
  Jln as ce,
  Ju as le,
  Yln as k,
  hK as ue,
  mK as de,
  qln as fe,
  qu as pe,
} from "./app-initial-69cd8dbddec5.js";
import { n as A, t as me } from "./error-a09977a73175.js";
function he(e) {
  let t = (0, M.c)(37),
    { connection: n } = e,
    r;
  t[0] === n.provider_kind
    ? (r = t[1])
    : ((r =
        n.provider_kind === `azure`
          ? (0, P.jsx)(p, {
              id: `restricted.environmentSetup.oic.azureTrustHelp`,
              defaultMessage: `Add a federated credential to your Entra app registration with this issuer, audience, and subject`,
              description: `Azure-specific federation setup after saving a connection`,
            })
          : null),
      (t[0] = n.provider_kind),
      (t[1] = r));
  let i;
  t[2] === n.provider_kind
    ? (i = t[3])
    : ((i =
        n.provider_kind === `aws`
          ? (0, P.jsx)(p, {
              id: `restricted.environmentSetup.oic.awsTrustHelp`,
              defaultMessage: `Add this OIDC provider in IAM, then restrict the role’s trust policy to this audience and subject`,
              description: `AWS-specific federation setup after saving a connection`,
            })
          : null),
      (t[2] = n.provider_kind),
      (t[3] = i));
  let a;
  t[4] === n.provider_kind
    ? (a = t[5])
    : ((a =
        n.provider_kind === `gcp`
          ? (0, P.jsx)(p, {
              id: `restricted.environmentSetup.oic.gcpTrustHelp`,
              defaultMessage: `Set these values on your workload identity provider and grant the matching identity access to the service account`,
              description: `Google Cloud federation setup after saving a connection`,
            })
          : null),
      (t[4] = n.provider_kind),
      (t[5] = a));
  let o;
  t[6] !== r || t[7] !== i || t[8] !== a
    ? ((o = (0, P.jsxs)(`p`, {
        className: `text-sm text-secondary select-none`,
        children: [r, i, a],
      })),
      (t[6] = r),
      (t[7] = i),
      (t[8] = a),
      (t[9] = o))
    : (o = t[9]);
  let s;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, P.jsx)(p, {
        id: `restricted.environmentSetup.oic.connectionId`,
        defaultMessage: `Connection ID`,
        description: `Saved OpenAI outbound identity connection identifier`,
      })),
      (t[10] = s))
    : (s = t[10]);
  let c;
  t[11] === n.connection_id
    ? (c = t[12])
    : ((c = (0, P.jsx)(j, { label: s, value: n.connection_id })),
      (t[11] = n.connection_id),
      (t[12] = c));
  let l;
  t[13] === n.issuer
    ? (l = t[14])
    : ((l =
        n.issuer == null
          ? null
          : (0, P.jsx)(j, {
              label: (0, P.jsx)(p, {
                id: `restricted.environmentSetup.oic.issuer`,
                defaultMessage: `Issuer`,
                description: `OpenAI OIDC issuer to trust in the cloud provider`,
              }),
              value: n.issuer,
            })),
      (t[13] = n.issuer),
      (t[14] = l));
  let u;
  t[15] === n.audience
    ? (u = t[16])
    : ((u =
        n.audience == null
          ? null
          : (0, P.jsx)(j, {
              label: (0, P.jsx)(p, {
                id: `restricted.environmentSetup.oic.audience`,
                defaultMessage: `Audience`,
                description: `Server-provided audience for this provider’s federated identity`,
              }),
              value: n.audience,
            })),
      (t[15] = n.audience),
      (t[16] = u));
  let d;
  t[17] === n.subject
    ? (d = t[18])
    : ((d =
        n.subject == null
          ? null
          : (0, P.jsx)(j, {
              label: (0, P.jsx)(p, {
                id: `restricted.environmentSetup.oic.subject`,
                defaultMessage: `Subject`,
                description: `Actual saved subject to match in the provider trust policy`,
              }),
              value: n.subject,
            })),
      (t[17] = n.subject),
      (t[18] = d));
  let f;
  t[19] !== c || t[20] !== l || t[21] !== u || t[22] !== d
    ? ((f = (0, P.jsxs)(y, { children: [c, l, u, d] })),
      (t[19] = c),
      (t[20] = l),
      (t[21] = u),
      (t[22] = d),
      (t[23] = f))
    : (f = t[23]);
  let m;
  t[24] !== n.audience || t[25] !== n.issuer
    ? ((m =
        n.issuer == null || n.audience == null
          ? (0, P.jsx)(`p`, {
              role: `status`,
              className: `text-sm text-secondary select-none`,
              children: (0, P.jsx)(p, {
                id: `restricted.environmentSetup.oic.trustUnavailable`,
                defaultMessage: `The connection is saved, but its issuer or audience is not available yet. Reopen it later to load the federation details`,
                description: `Confirms a successful save when the backend omits trust metadata, without inventing values or asking the user to create again`,
              }),
            })
          : null),
      (t[24] = n.audience),
      (t[25] = n.issuer),
      (t[26] = m))
    : (m = t[26]);
  let h;
  t[27] === n.subject
    ? (h = t[28])
    : ((h =
        n.subject == null
          ? (0, P.jsx)(`p`, {
              className: `text-sm text-secondary select-none`,
              children: (0, P.jsx)(p, {
                id: `restricted.environmentSetup.oic.runtimeSubject`,
                defaultMessage: `This subject depends on the user or environment at runtime. Configure your provider for the resolved subject; this template has no fixed subject to copy`,
                description: `Avoids inventing a subject for a template requiring verified runtime context`,
              }),
            })
          : null),
      (t[27] = n.subject),
      (t[28] = h));
  let g;
  t[29] === n.provider_kind
    ? (g = t[30])
    : ((g = (0, P.jsx)(`p`, {
        className: `text-xs text-secondary select-none`,
        children:
          n.provider_kind === `azure`
            ? (0, P.jsx)(p, {
                id: `restricted.environmentSetup.oic.savedAttachmentHelp`,
                defaultMessage: `Environment access starts after its attachment is saved and approved`,
                description: `Connection creation alone does not grant environment access`,
              })
            : (0, P.jsx)(p, {
                id: `restricted.environmentSetup.oic.savedConfigurationOnly`,
                defaultMessage: `The configuration is saved. Environment access will be available when this provider’s runtime support launches`,
                description: `Do not claim a saved AWS or GCP configuration is runnable or attached`,
              }),
      })),
      (t[29] = n.provider_kind),
      (t[30] = g));
  let _;
  return (
    t[31] !== f || t[32] !== m || t[33] !== h || t[34] !== g || t[35] !== o
      ? ((_ = (0, P.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-3`,
          children: [o, f, m, h, g],
        })),
        (t[31] = f),
        (t[32] = m),
        (t[33] = h),
        (t[34] = g),
        (t[35] = o),
        (t[36] = _))
      : (_ = t[36]),
    _
  );
}
function j(e) {
  let t = (0, M.c)(20),
    { label: r, value: i } = e,
    a = (0, N.useId)(),
    o = ee(),
    s;
  t[0] !== r || t[1] !== a
    ? ((s = (0, P.jsx)(`span`, { id: a, children: r })),
      (t[0] = r),
      (t[1] = a),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === i
    ? (c = t[4])
    : ((c = (0, P.jsx)(`code`, {
        className: `min-w-0 flex-1 text-xs break-all whitespace-pre-wrap`,
        children: i,
      })),
      (t[3] = i),
      (t[4] = c));
  let l;
  t[5] !== o || t[6] !== i
    ? ((l = o.formatMessage(
        {
          id: `restricted.environmentSetup.oic.copyValue`,
          defaultMessage: `Copy {value}`,
          description: `Copy a non-secret connection identifier or trust value`,
        },
        { value: i },
      )),
      (t[5] = o),
      (t[6] = i),
      (t[7] = l))
    : (l = t[7]);
  let d;
  t[8] === i ? (d = t[9]) : ((d = (e) => n(i, e)), (t[8] = i), (t[9] = d));
  let f;
  t[10] !== l || t[11] !== d
    ? ((f = (0, P.jsx)(u, {
        variant: `codeBlock`,
        iconOnly: !0,
        ariaLabel: l,
        onCopy: d,
      })),
      (t[10] = l),
      (t[11] = d),
      (t[12] = f))
    : (f = t[12]);
  let p;
  t[13] !== a || t[14] !== c || t[15] !== f
    ? ((p = (0, P.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        role: `group`,
        "aria-labelledby": a,
        children: [c, f],
      })),
      (t[13] = a),
      (t[14] = c),
      (t[15] = f),
      (t[16] = p))
    : (p = t[16]);
  let m;
  return (
    t[17] !== s || t[18] !== p
      ? ((m = (0, P.jsx)(E, { label: s, children: p })),
        (t[17] = s),
        (t[18] = p),
        (t[19] = m))
      : (m = t[19]),
    m
  );
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = D()), (N = S()), h(), v(), a(), r(), b(), (P = C()));
  }))();
}
function ge(e) {
  let t = (0, z.c)(45),
    { target: n, onChange: r, readOnly: i } = e,
    a,
    o,
    s;
  if (t[0] !== r || t[1] !== i || t[2] !== n) {
    let e;
    bb0: switch (n.provider_kind) {
      case `azure`: {
        let i;
        (t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((i = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.azureHelp`,
              defaultMessage: `Use IDs from your Entra app registration, not a client secret. Access comes from the app’s service principal`,
              description: `Explains Azure configuration and application-level permissions`,
            })),
            (t[6] = i))
          : (i = t[6]),
          (a = i));
        let o;
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((o = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.tenantId`,
              defaultMessage: `Directory (tenant) ID`,
              description: `Azure directory tenant identifier`,
            })),
            (t[7] = o))
          : (o = t[7]);
        let s;
        t[8] !== r || t[9] !== n
          ? ((s = (e) => r({ ...n, tenant_id: e })),
            (t[8] = r),
            (t[9] = n),
            (t[10] = s))
          : (s = t[10]);
        let c;
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((c = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.clientId`,
              defaultMessage: `Application (client) ID`,
              description: `Azure application client identifier, not an object ID or secret`,
            })),
            (t[11] = c))
          : (c = t[11]);
        let l;
        (t[12] !== r || t[13] !== n
          ? ((l = (e) => r({ ...n, client_id: e })),
            (t[12] = r),
            (t[13] = n),
            (t[14] = l))
          : (l = t[14]),
          (e = [
            {
              label: o,
              value: n.tenant_id,
              placeholder: `11111111-1111-4111-8111-111111111111`,
              onChange: s,
            },
            {
              label: c,
              value: n.client_id,
              placeholder: `22222222-2222-4222-8222-222222222222`,
              onChange: l,
            },
          ]));
        break bb0;
      }
      case `aws`: {
        let i;
        (t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((i = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.awsHelp`,
              defaultMessage: `Use the role’s ARN, not an access key. Its IAM policies determine access`,
              description: `Explains secretless AWS role-based access`,
            })),
            (t[15] = i))
          : (i = t[15]),
          (a = i));
        let o;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((o = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.awsRoleArn`,
              defaultMessage: `IAM role ARN`,
              description: `Amazon Resource Name of the AWS IAM role the connection will assume`,
            })),
            (t[16] = o))
          : (o = t[16]);
        let s;
        t[17] !== r || t[18] !== n
          ? ((s = (e) => r({ ...n, role_arn: e })),
            (t[17] = r),
            (t[18] = n),
            (t[19] = s))
          : (s = t[19]);
        let c;
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((c = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.awsRegion`,
              defaultMessage: `AWS region`,
              description: `AWS region used by the identity connection`,
            })),
            (t[20] = c))
          : (c = t[20]);
        let l;
        (t[21] !== r || t[22] !== n
          ? ((l = (e) => r({ ...n, region: e })),
            (t[21] = r),
            (t[22] = n),
            (t[23] = l))
          : (l = t[23]),
          (e = [
            {
              label: o,
              value: n.role_arn,
              placeholder: `arn:aws:iam::123456789012:role/codex-readers`,
              onChange: s,
            },
            {
              label: c,
              value: n.region,
              placeholder: `us-east-1`,
              onChange: l,
            },
          ]));
        break bb0;
      }
      case `gcp`: {
        let i;
        (t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((i = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.gcpHelp`,
              defaultMessage: `Use a workload identity pool provider and service account, not a JSON key`,
              description: `Explains secretless Google Cloud configuration`,
            })),
            (t[24] = i))
          : (i = t[24]),
          (a = i));
        let o;
        t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((o = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.gcpProvider`,
              defaultMessage: `Workload identity provider`,
              description: `Full Google Cloud workload identity pool provider resource path`,
            })),
            (t[25] = o))
          : (o = t[25]);
        let s;
        t[26] !== r || t[27] !== n
          ? ((s = (e) => r({ ...n, workload_identity_provider: e })),
            (t[26] = r),
            (t[27] = n),
            (t[28] = s))
          : (s = t[28]);
        let c;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((c = (0, B.jsx)(p, {
              id: `restricted.environmentSetup.oic.gcpServiceAccount`,
              defaultMessage: `Service account email`,
              description: `Google Cloud service account identity the connection will use, not the employee’s email`,
            })),
            (t[29] = c))
          : (c = t[29]);
        let l;
        (t[30] !== r || t[31] !== n
          ? ((l = (e) => r({ ...n, service_account_email: e })),
            (t[30] = r),
            (t[31] = n),
            (t[32] = l))
          : (l = t[32]),
          (e = [
            {
              label: o,
              value: n.workload_identity_provider,
              placeholder: `projects/123456789/locations/global/workloadIdentityPools/codex/providers/openai`,
              onChange: s,
            },
            {
              label: c,
              value: n.service_account_email,
              placeholder: `codex-readers@my-project.iam.gserviceaccount.com`,
              onChange: l,
            },
          ]));
      }
    }
    ((o = `flex min-w-0 flex-col gap-3`),
      (s = i ? (0, B.jsx)(y, { children: e.map(L) }) : e.map(I)),
      (t[0] = r),
      (t[1] = i),
      (t[2] = n),
      (t[3] = o),
      (t[4] = s),
      (t[5] = a));
  } else ((o = t[3]), (s = t[4]), (a = t[5]));
  let c;
  t[33] !== a || t[34] !== i
    ? ((c = i
        ? (0, B.jsx)(p, {
            id: `restricted.environmentSetup.oic.immutableTarget`,
            defaultMessage: `The provider and target are fixed for this connection`,
            description: `Explains why an existing cloud identity target is displayed read-only`,
          })
        : a),
      (t[33] = a),
      (t[34] = i),
      (t[35] = c))
    : (c = t[35]);
  let l;
  t[36] === c
    ? (l = t[37])
    : ((l = (0, B.jsx)(`p`, {
        className: `text-xs text-secondary select-none`,
        children: c,
      })),
      (t[36] = c),
      (t[37] = l));
  let u;
  t[38] === n.provider_kind
    ? (u = t[39])
    : ((u =
        n.provider_kind === `azure`
          ? null
          : (0, B.jsx)(`p`, {
              className: `text-xs text-secondary select-none`,
              children: (0, B.jsx)(p, {
                id: `restricted.environmentSetup.oic.configurationOnly`,
                defaultMessage: `Configuration only for now — this provider cannot be attached to cloud environments yet`,
                description: `AWS and GCP management is supported but their environment runtimes are not yet available`,
              }),
            })),
      (t[38] = n.provider_kind),
      (t[39] = u));
  let d;
  return (
    t[40] !== o || t[41] !== s || t[42] !== l || t[43] !== u
      ? ((d = (0, B.jsxs)(`div`, { className: o, children: [s, l, u] })),
        (t[40] = o),
        (t[41] = s),
        (t[42] = l),
        (t[43] = u),
        (t[44] = d))
      : (d = t[44]),
    d
  );
}
function I(e) {
  return (0, B.jsx)(
    R,
    {
      label: e.label,
      children: (0, B.jsx)(fe, {
        autoComplete: `off`,
        required: !0,
        value: e.value,
        placeholder: e.placeholder,
        onChange: (t) => e.onChange(t.target.value),
      }),
    },
    e.placeholder,
  );
}
function L(e) {
  return (0, B.jsx)(j, { label: e.label, value: e.value }, e.placeholder);
}
function R(e) {
  let t = (0, z.c)(5),
    { label: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, B.jsx)(`span`, { className: `select-none`, children: n })),
      (t[0] = n),
      (t[1] = i));
  let a;
  return (
    t[2] !== r || t[3] !== i
      ? ((a = (0, B.jsxs)(`label`, {
          className: `flex min-w-0 flex-col gap-2 text-sm text-secondary`,
          children: [i, r],
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = D()), h(), k(), r(), F(), (B = C()));
  }))();
}
function H(e) {
  let n = (0, _e.c)(71),
    { isOpen: r, connection: a, onClose: s, onSubmit: u } = e,
    h = ee(),
    g = a?.display_name ?? ``,
    _ = a?.subject_template ?? `oai:v1:oic:{connection_id}`,
    v = a?.include_actor_email ?? !1,
    b;
  n[0] !== g || n[1] !== _ || n[2] !== v
    ? ((b = { display_name: g, subject_template: _, include_actor_email: v }),
      (n[0] = g),
      (n[1] = _),
      (n[2] = v),
      (n[3] = b))
    : (b = n[3]);
  let [x, S] = (0, U.useState)(b),
    C;
  n[4] === a
    ? (C = n[5])
    : ((C = a?.target ?? {
        provider_kind: `azure`,
        tenant_id: a?.provider_kind === `azure` ? a.azure_tenant_id : ``,
        client_id: a?.provider_kind === `azure` ? a.azure_client_id : ``,
      }),
      (n[4] = a),
      (n[5] = C));
  let [w, T] = (0, U.useState)(C),
    E;
  n[6] === a?.additional_claims
    ? (E = n[7])
    : ((E = JSON.stringify(a?.additional_claims ?? {}, null, 2)),
      (n[6] = a?.additional_claims),
      (n[7] = E));
  let [D, se] = (0, U.useState)(E),
    [O, le] = (0, U.useState)(!1),
    [k, ue] = (0, U.useState)(null),
    [A, j] = (0, U.useState)(null),
    M,
    N;
  if (k != null) {
    let e;
    (n[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(p, {
          id: `restricted.environmentSetup.oic.savedTitle`,
          defaultMessage: `Connection saved`,
          description: `Heading after an outbound identity connection has been saved`,
        })),
        (n[8] = e))
      : (e = n[8]),
      (M = e));
    let t;
    (n[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, W.jsx)(p, {
          id: `restricted.environmentSetup.oic.savedSubtitle`,
          defaultMessage: `Finish setup in your cloud provider using these trust settings`,
          description: `The connection is persisted but cloud-side federation still needs configuration`,
        })),
        (n[9] = t))
      : (t = n[9]),
      (N = t));
  } else if (a == null) {
    let e;
    (n[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(p, {
          id: `restricted.environmentSetup.oic.newTitle`,
          defaultMessage: `New identity connection`,
          description: `Title when creating an outbound identity connection`,
        })),
        (n[10] = e))
      : (e = n[10]),
      (M = e));
    let t;
    (n[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, W.jsx)(p, {
          id: `restricted.environmentSetup.oic.newSubtitle`,
          defaultMessage: `Let this environment access your cloud resources without storing secrets`,
          description: `Short explanation of outbound workload identity`,
        })),
        (n[11] = t))
      : (t = n[11]),
      (N = t));
  } else {
    let e;
    (n[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(p, {
          id: `restricted.environmentSetup.oic.editTitle`,
          defaultMessage: `Edit identity connection`,
          description: `Title when editing an existing outbound identity connection`,
        })),
        (n[12] = e))
      : (e = n[12]),
      (M = e));
    let t;
    (n[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, W.jsx)(p, {
          id: `restricted.environmentSetup.oic.editSubtitle`,
          defaultMessage: `Changes apply to every environment using this connection`,
          description: `Warns that editing the shared connection affects its other attachments`,
        })),
        (n[13] = t))
      : (t = n[13]),
      (N = t));
  }
  let P;
  n[14] === a
    ? (P = n[15])
    : ((P =
        a == null
          ? (0, W.jsx)(p, {
              id: `restricted.environmentSetup.oic.create`,
              defaultMessage: `Create connection`,
              description: `Persists a real outbound identity connection`,
            })
          : (0, W.jsx)(p, {
              id: `restricted.environmentSetup.oic.save`,
              defaultMessage: `Save connection`,
              description: `Saves edits to a real shared outbound identity connection`,
            })),
      (n[14] = a),
      (n[15] = P));
  let F = P,
    I =
      a == null &&
      A != null &&
      (A.error === `unavailable` ||
        A.error === `invalid-response` ||
        A.error === `authentication` ||
        (A.error === `http` &&
          (A.status == null || A.status === 408 || A.status >= 500))),
    L;
  n[16] !== D ||
  n[17] !== I ||
  n[18] !== x ||
  n[19] !== r ||
  n[20] !== u ||
  n[21] !== k ||
  n[22] !== O ||
  n[23] !== w
    ? ((L = async () => {
        if (!r || O || k != null || I) return;
        let e;
        try {
          e = de.parse({
            ...x,
            additional_claims: JSON.parse(D),
            ...(w.provider_kind === `azure`
              ? { azure_tenant_id: w.tenant_id, azure_client_id: w.client_id }
              : { target: w }),
          });
        } catch {
          j({ ok: !1, error: `invalid-request` });
          return;
        }
        (j(null), le(!0));
        try {
          let t = await u(e);
          t.ok
            ? t.data.provider_kind === w.provider_kind
              ? ue(t.data)
              : j({ ok: !1, error: `invalid-response` })
            : j(t);
        } catch {
          j({ ok: !1, error: `unavailable` });
        }
        le(!1);
      }),
      (n[16] = D),
      (n[17] = I),
      (n[18] = x),
      (n[19] = r),
      (n[20] = u),
      (n[21] = k),
      (n[22] = O),
      (n[23] = w),
      (n[24] = L))
    : (L = n[24]);
  let z = L,
    B;
  n[25] !== s || n[26] !== O
    ? ((B = (e) => {
        !e && !O && s();
      }),
      (n[25] = s),
      (n[26] = O),
      (n[27] = B))
    : (B = n[27]);
  let V;
  n[28] === z
    ? (V = n[29])
    : ((V = (e) => {
        (e.preventDefault(), e.stopPropagation(), z());
      }),
      (n[28] = z),
      (n[29] = V));
  let H;
  n[30] === M
    ? (H = n[31])
    : ((H = (0, W.jsx)(ie, { className: `sr-only`, children: M })),
      (n[30] = M),
      (n[31] = H));
  let G;
  n[32] === N
    ? (G = n[33])
    : ((G = (0, W.jsx)(t, { children: N })), (n[32] = N), (n[33] = G));
  let K;
  n[34] !== G || n[35] !== M
    ? ((K = (0, W.jsx)(c, {
        children: (0, W.jsx)(o, { title: M, subtitleSize: `sm`, subtitle: G }),
      })),
      (n[34] = G),
      (n[35] = M),
      (n[36] = K))
    : (K = n[36]);
  let q;
  n[37] !== D ||
  n[38] !== a ||
  n[39] !== I ||
  n[40] !== x ||
  n[41] !== h ||
  n[42] !== k ||
  n[43] !== O ||
  n[44] !== w
    ? ((q =
        k == null
          ? (0, W.jsxs)(W.Fragment, {
              children: [
                (0, W.jsxs)(`fieldset`, {
                  disabled: O || I,
                  className: `flex min-w-0 flex-col gap-4`,
                  children: [
                    a == null
                      ? (0, W.jsx)(pe, {
                          fullWidth: !0,
                          size: `dialog`,
                          ariaLabel: h.formatMessage({
                            id: `restricted.environmentSetup.oic.provider`,
                            defaultMessage: `Cloud provider`,
                            description: `Select the cloud provider preset for a connection`,
                          }),
                          selectedId: w.provider_kind,
                          options: [
                            {
                              id: `azure`,
                              label: (0, W.jsxs)(W.Fragment, {
                                children: [
                                  (0, W.jsx)(l, { asset: f }),
                                  (0, W.jsx)(p, {
                                    id: `restricted.environmentSetup.oic.azurePreset`,
                                    defaultMessage: `Azure`,
                                    description: `Microsoft Azure cloud provider preset`,
                                  }),
                                ],
                              }),
                            },
                            {
                              id: `aws`,
                              label: (0, W.jsxs)(W.Fragment, {
                                children: [
                                  (0, W.jsx)(l, { asset: ae }),
                                  (0, W.jsx)(p, {
                                    id: `restricted.environmentSetup.oic.awsPreset`,
                                    defaultMessage: `AWS`,
                                    description: `Amazon Web Services cloud provider preset`,
                                  }),
                                ],
                              }),
                            },
                            {
                              id: `gcp`,
                              label: (0, W.jsxs)(W.Fragment, {
                                children: [
                                  (0, W.jsx)(l, { asset: i }),
                                  (0, W.jsx)(p, {
                                    id: `restricted.environmentSetup.oic.gcpPreset`,
                                    defaultMessage: `Google Cloud`,
                                    description: `Google Cloud provider preset`,
                                  }),
                                ],
                              }),
                            },
                          ],
                          onSelect: (e) => {
                            if (e !== w.provider_kind) {
                              j(null);
                              bb203: switch (e) {
                                case `azure`:
                                  T({
                                    provider_kind: `azure`,
                                    tenant_id: ``,
                                    client_id: ``,
                                  });
                                  break bb203;
                                case `aws`:
                                  T({
                                    provider_kind: `aws`,
                                    role_arn: ``,
                                    region: `us-east-1`,
                                  });
                                  break bb203;
                                case `gcp`:
                                  T({
                                    provider_kind: `gcp`,
                                    workload_identity_provider: ``,
                                    service_account_email: ``,
                                  });
                              }
                            }
                          },
                        })
                      : null,
                    (0, W.jsx)(R, {
                      label: (0, W.jsx)(p, {
                        id: `restricted.environmentSetup.oic.name`,
                        defaultMessage: `Connection name`,
                        description: `Human-readable name for an outbound identity connection`,
                      }),
                      children: (0, W.jsx)(fe, {
                        autoFocus: !0,
                        autoComplete: `off`,
                        required: !0,
                        maxLength: 200,
                        value: x.display_name,
                        placeholder: h.formatMessage({
                          id: `restricted.environmentSetup.oic.namePlaceholder`,
                          defaultMessage: `e.g. Analytics read-only`,
                          description: `Example name for a shared outbound identity connection`,
                        }),
                        onChange: (e) =>
                          S({ ...x, display_name: e.target.value }),
                      }),
                    }),
                    (0, W.jsx)(ge, {
                      target: w,
                      onChange: T,
                      readOnly: a != null,
                    }),
                    (0, W.jsxs)(`details`, {
                      children: [
                        (0, W.jsx)(`summary`, {
                          className: `cursor-interaction text-sm text-secondary select-none`,
                          children: (0, W.jsx)(p, {
                            id: `restricted.environmentSetup.oic.subjectAndClaims`,
                            defaultMessage: `Subject and token claims`,
                            description: `Disclosure for customizing the signed OIDC subject and additional claims`,
                          }),
                        }),
                        (0, W.jsxs)(`div`, {
                          className: `flex min-w-0 flex-col gap-3`,
                          children: [
                            (0, W.jsx)(R, {
                              label: (0, W.jsx)(p, {
                                id: `restricted.environmentSetup.oic.subjectTemplate`,
                                defaultMessage: `Subject template`,
                                description: `Template for the outgoing OIDC token subject`,
                              }),
                              children: (0, W.jsx)(fe, {
                                autoComplete: `off`,
                                required: !0,
                                value: x.subject_template,
                                onChange: (e) =>
                                  S({ ...x, subject_template: e.target.value }),
                              }),
                            }),
                            (0, W.jsx)(`p`, {
                              className: `text-sm text-secondary select-none`,
                              children: (0, W.jsx)(p, {
                                id: `restricted.environmentSetup.oic.templateHelp`,
                                defaultMessage: `Keep {prefix} at the start. You can append fields such as {actor}, {environment}, and {workspace}; AuthAPI fills them from verified runtime context`,
                                description: `Explains the required OIC namespace and example supported template placeholders`,
                                values: {
                                  prefix: `oai:v1:oic:{connection_id}`,
                                  actor: `{actor_id}`,
                                  environment: `{environment_id}`,
                                  workspace: `{workspace_id}`,
                                },
                              }),
                            }),
                            (0, W.jsx)(R, {
                              label: (0, W.jsx)(p, {
                                id: `restricted.environmentSetup.oic.additionalClaims`,
                                defaultMessage: `Additional claims (JSON)`,
                                description: `Editor for extra signed claims whose values are strings or templates`,
                              }),
                              children: (0, W.jsx)(ce, {
                                autoComplete: `off`,
                                rows: 4,
                                value: D,
                                onChange: (e) => se(e.target.value),
                              }),
                            }),
                            (0, W.jsx)(y, {
                              children: (0, W.jsx)(m, {
                                size: `compact`,
                                label: (0, W.jsx)(p, {
                                  id: `restricted.environmentSetup.oic.includeEmail`,
                                  defaultMessage: `Include the triggering user's verified email`,
                                  description: `Opt-in to disclose the human actor email in outbound OIDC assertions`,
                                }),
                                control: (e) =>
                                  (0, W.jsx)(oe, {
                                    ...e,
                                    checked: x.include_actor_email,
                                    onChange: (e) =>
                                      S({ ...x, include_actor_email: e }),
                                  }),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                a == null
                  ? null
                  : (0, W.jsxs)(`details`, {
                      children: [
                        (0, W.jsx)(`summary`, {
                          className: `cursor-interaction text-sm text-secondary select-none`,
                          children: (0, W.jsx)(p, {
                            id: `restricted.environmentSetup.oic.savedTrustDisclosure`,
                            defaultMessage: `Saved federation settings`,
                            description: `Expands the saved trust settings separately from unsaved connection edits`,
                          }),
                        }),
                        (0, W.jsx)(c, {
                          children: (0, W.jsx)(he, { connection: a }),
                        }),
                      ],
                    }),
              ],
            })
          : (0, W.jsx)(he, { connection: k })),
      (n[37] = D),
      (n[38] = a),
      (n[39] = I),
      (n[40] = x),
      (n[41] = h),
      (n[42] = k),
      (n[43] = O),
      (n[44] = w),
      (n[45] = q))
    : (q = n[45]);
  let J;
  n[46] === I
    ? (J = n[47])
    : ((J = I
        ? (0, W.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-danger select-none`,
            children: (0, W.jsx)(p, {
              id: `restricted.environmentSetup.oic.createUnconfirmed`,
              defaultMessage: `Couldn't confirm whether this connection was created. Close this dialog and check the available connections before creating another`,
              description: `Recovery after an unconfirmed create; the connection may have been saved, so the user must inspect the refreshed catalog before creating again`,
            }),
          })
        : null),
      (n[46] = I),
      (n[47] = J));
  let Y;
  n[48] !== I || n[49] !== A
    ? ((Y = !I && A != null ? (0, W.jsx)(me, { error: A }) : null),
      (n[48] = I),
      (n[49] = A),
      (n[50] = Y))
    : (Y = n[50]);
  let X;
  n[51] !== q || n[52] !== J || n[53] !== Y
    ? ((X = (0, W.jsx)(c, {
        spacing: `large`,
        children: (0, W.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-4`,
          children: [q, J, Y],
        }),
      })),
      (n[51] = q),
      (n[52] = J),
      (n[53] = Y),
      (n[54] = X))
    : (X = n[54]);
  let Z;
  n[55] !== I || n[56] !== s || n[57] !== k || n[58] !== O || n[59] !== F
    ? ((Z = (0, W.jsx)(c, {
        spacing: `large`,
        children: (0, W.jsx)(ne, {
          expandSingleButton: !1,
          children:
            k == null
              ? (0, W.jsxs)(W.Fragment, {
                  children: [
                    (0, W.jsx)(d, {
                      type: `button`,
                      color: `secondary`,
                      size: `dialog`,
                      disabled: O,
                      onClick: s,
                      children: I
                        ? (0, W.jsx)(p, {
                            id: `restricted.environmentSetup.oic.closeUnconfirmed`,
                            defaultMessage: `Close`,
                            description: `Closes the editor without claiming that an unconfirmed connection creation was canceled`,
                          })
                        : (0, W.jsx)(p, {
                            id: `restricted.environmentSetup.oic.cancel`,
                            defaultMessage: `Cancel`,
                            description: `Cancels unsaved connection form edits`,
                          }),
                    }),
                    (0, W.jsx)(d, {
                      type: `submit`,
                      size: `dialog`,
                      disabled: O || I,
                      children: O
                        ? (0, W.jsx)(p, {
                            id: `restricted.environmentSetup.oic.saving`,
                            defaultMessage: `Saving…`,
                            description: `Connection save in progress`,
                          })
                        : F,
                    }),
                  ],
                })
              : (0, W.jsx)(d, {
                  type: `button`,
                  size: `dialog`,
                  onClick: s,
                  children: (0, W.jsx)(p, {
                    id: `restricted.environmentSetup.oic.done`,
                    defaultMessage: `Done`,
                    description: `Closes the saved connection settings`,
                  }),
                }),
        }),
      })),
      (n[55] = I),
      (n[56] = s),
      (n[57] = k),
      (n[58] = O),
      (n[59] = F),
      (n[60] = Z))
    : (Z = n[60]);
  let Q;
  n[61] !== V || n[62] !== H || n[63] !== K || n[64] !== X || n[65] !== Z
    ? ((Q = (0, W.jsxs)(te, {
        as: `form`,
        size: `viewport`,
        onSubmit: V,
        children: [H, K, X, Z],
      })),
      (n[61] = V),
      (n[62] = H),
      (n[63] = K),
      (n[64] = X),
      (n[65] = Z),
      (n[66] = Q))
    : (Q = n[66]);
  let $;
  return (
    n[67] !== r || n[68] !== Q || n[69] !== B
      ? (($ = (0, W.jsx)(re, { open: r, onOpenChange: B, children: Q })),
        (n[67] = r),
        (n[68] = Q),
        (n[69] = B),
        (n[70] = $))
      : ($ = n[70]),
    $
  );
}
var _e, U, W;
function G() {
  return (G = e(() => {
    ((_e = D()),
      O(),
      s(),
      T(),
      ue(),
      (U = S()),
      h(),
      g(),
      se(),
      x(),
      _(),
      le(),
      k(),
      w(),
      a(),
      r(),
      A(),
      F(),
      V(),
      (W = C()));
  }))();
}
G();
export { H as OutboundIdentityConnectionDialog };
//# sourceMappingURL=dialog-4eacd5ae3845.js.map
