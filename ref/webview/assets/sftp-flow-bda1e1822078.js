import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  Bvt as n,
  Din as r,
  Ey as i,
  Fy as a,
  Gvt as o,
  Lg as s,
  ME as c,
  My as ee,
  Nin as l,
  Oin as te,
  PE as ne,
  QJt as re,
  Rg as u,
  Rin as ie,
  Ty as ae,
  VS as d,
  YS as f,
  ZJt as p,
  aS as oe,
  cfn as m,
  eln as h,
  jjt as g,
  kjt as se,
  oS as _,
  qS as ce,
  rS as le,
  sfn as ue,
  tS as de,
} from "./app-shared-122c56612a72.js";
import { Jln as fe, Yln as v } from "./app-initial-69cd8dbddec5.js";
import {
  a as pe,
  i as me,
  n as y,
  o as he,
  s as b,
  t as ge,
} from "./setup-layout-8dc29eda19cd.js";
function x(e) {
  let r = (0, _e.c)(113),
    {
      accountId: i,
      manager: a,
      feedId: o,
      configuration: te,
      onBack: ne,
      onClose: u,
    } = e,
    d = ie(),
    f = a.profile.business_profile_id,
    [p, m] = (0, S.useState)(`choose`),
    [h, g] = (0, S.useState)(te),
    [_, ue] = (0, S.useState)(`password`),
    [v, pe] = (0, S.useState)(``),
    [y, b] = (0, S.useState)(null),
    [x, T] = (0, S.useState)(!1),
    [ve, ye] = (0, S.useState)(!te.configured),
    [be, xe] = (0, S.useState)(null),
    Se;
  r[0] === u
    ? (Se = r[1])
    : ((Se = (e) => {
        e instanceof se && [401, 403, 404].includes(e.status) && (b(null), u());
      }),
      (r[0] = u),
      (r[1] = Se));
  let E = Se,
    D;
  r[2] !== i ||
  r[3] !== _ ||
  r[4] !== o ||
  r[5] !== f ||
  r[6] !== h ||
  r[7] !== v
    ? ((D = async () => {
        if (!h.configured) {
          let e = await n.safePost(
            `/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp`,
            {
              additionalHeaders: { "ChatGPT-Account-ID": i },
              parameters: { path: { business_profile_id: f, feed_id: o } },
              requestBody: {
                authentication_method: _,
                ssh_public_key: _ === `ssh_key` ? v.trim() : void 0,
              },
              expectedErrorStatuses: [400, 401, 403, 404, 409, 422],
            },
          );
          if (_ === `password`) return e;
        }
        return _ === `ssh_key`
          ? n.safePost(
              `/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp/ssh-key`,
              {
                additionalHeaders: { "ChatGPT-Account-ID": i },
                parameters: { path: { business_profile_id: f, feed_id: o } },
                requestBody: { ssh_public_key: v.trim() },
                expectedErrorStatuses: [400, 401, 403, 404, 409, 422],
              },
            )
          : n.safePost(
              `/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp/password-reset`,
              {
                additionalHeaders: { "ChatGPT-Account-ID": i },
                parameters: { path: { business_profile_id: f, feed_id: o } },
                expectedErrorStatuses: [400, 401, 403, 404, 409],
              },
            );
      }),
      (r[2] = i),
      (r[3] = _),
      (r[4] = o),
      (r[5] = f),
      (r[6] = h),
      (r[7] = v),
      (r[8] = D))
    : (D = r[8]);
  let Ce;
  r[9] !== E || r[10] !== D
    ? ((Ce = { mutationFn: D, retry: !1, gcTime: 0, onError: E }),
      (r[9] = E),
      (r[10] = D),
      (r[11] = Ce))
    : (Ce = r[11]);
  let { mutate: we, isPending: Te, error: Ee, reset: De } = re(Ce),
    O;
  r[12] !== i || r[13] !== o || r[14] !== f
    ? ((O = (e) =>
        n.safePatch(
          `/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp`,
          {
            additionalHeaders: { "ChatGPT-Account-ID": i },
            parameters: { path: { business_profile_id: f, feed_id: o } },
            requestBody: { enabled: e },
            expectedErrorStatuses: [400, 401, 403, 404, 409],
          },
        )),
      (r[12] = i),
      (r[13] = o),
      (r[14] = f),
      (r[15] = O))
    : (O = r[15]);
  let Oe;
  r[16] !== E || r[17] !== O
    ? ((Oe = { mutationFn: O, retry: !1, gcTime: 0, onError: E }),
      (r[16] = E),
      (r[17] = O),
      (r[18] = Oe))
    : (Oe = r[18]);
  let { mutate: k, isPending: ke, error: A, reset: j } = re(Oe),
    M = Te || ke,
    N = _ === `password` && ve,
    P;
  r[19] === k
    ? (P = r[20])
    : ((P = function () {
        k(!0, {
          onSuccess: (e) => {
            (g({ ...e, password: null }), xe(!0), b(null), m(`connected`));
          },
        });
      }),
      (r[19] = k),
      (r[20] = P));
  let F = P,
    Ae;
  r[21] !== _ || r[22] !== F || r[23] !== j || r[24] !== we
    ? ((Ae = function (e) {
        we(void 0, {
          onSuccess: (t) => {
            (g({ ...t, password: null }),
              b(t.password ?? null),
              t.password != null && ye(!1),
              T(_ === `ssh_key` || t.password != null),
              xe(null),
              j(),
              m(`configure`),
              e && F());
          },
        });
      }),
      (r[21] = _),
      (r[22] = F),
      (r[23] = j),
      (r[24] = we),
      (r[25] = Ae))
    : (Ae = r[25]);
  let I = Ae;
  if (p === `connected`) {
    let e;
    r[26] === a
      ? (e = r[27])
      : ((e = (0, C.jsx)(he, { manager: a })), (r[26] = a), (r[27] = e));
    let t;
    r[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, C.jsx)(`h1`, {
          className: `text-heading-lg leading-tight font-normal md:text-heading-app`,
          children: (0, C.jsx)(l, {
            id: `businessProfiles.feeds.sftp.connectedTitle`,
            defaultMessage: `Your SFTP feed is connected`,
            description: `SFTP intake was enabled; this does not claim that a product file has arrived or begun processing`,
          }),
        })),
        (r[28] = t))
      : (t = r[28]);
    let n;
    r[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, C.jsxs)(`div`, {
          role: `status`,
          className: `flex flex-col gap-2`,
          children: [
            t,
            (0, C.jsx)(`p`, {
              className: `text-base text-secondary`,
              children: (0, C.jsx)(l, {
                id: `businessProfiles.feeds.sftp.connectedDescription`,
                defaultMessage: `We’ll import completed files you upload. Check upload history for processing results`,
                description: `Explains when an enabled SFTP feed will import files and where to follow their status`,
              }),
            }),
          ],
        })),
        (r[29] = n))
      : (n = r[29]);
    let i;
    r[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, C.jsx)(l, {
          id: `businessProfiles.feeds.sftp.backToBusiness`,
          defaultMessage: `Back to business page`,
          description: `Return from completed SFTP setup to the business product feed`,
        })),
        (r[30] = i))
      : (i = r[30]);
    let o;
    r[31] === u
      ? (o = r[32])
      : ((o = (0, C.jsxs)(`div`, {
          className: `m-auto flex w-full max-w-xl flex-col items-start gap-6 px-8 py-20 select-none`,
          children: [
            n,
            (0, C.jsx)(c, {
              color: `primary`,
              size: `beaconAction`,
              onClick: u,
              children: i,
            }),
          ],
        })),
        (r[31] = u),
        (r[32] = o));
    let s;
    return (
      r[33] !== u || r[34] !== o || r[35] !== e
        ? ((s = (0, C.jsx)(ge, {
            onExit: u,
            completed: !0,
            preview: e,
            children: o,
          })),
          (r[33] = u),
          (r[34] = o),
          (r[35] = e),
          (r[36] = s))
        : (s = r[36]),
      s
    );
  }
  let L;
  r[37] === a
    ? (L = r[38])
    : ((L = (0, C.jsx)(he, { manager: a })), (r[37] = a), (r[38] = L));
  let R;
  r[39] !== _ ||
  r[40] !== x ||
  r[41] !== F ||
  r[42] !== N ||
  r[43] !== M ||
  r[44] !== I ||
  r[45] !== h ||
  r[46] !== p
    ? ((R = (e) => {
        (e.preventDefault(),
          !M &&
            (p === `choose`
              ? _ === `password` && !h.configured
                ? I(!1)
                : m(`configure`)
              : _ === `ssh_key` && !x
                ? I(!0)
                : h.configured && !N && F()));
      }),
      (r[39] = _),
      (r[40] = x),
      (r[41] = F),
      (r[42] = N),
      (r[43] = M),
      (r[44] = I),
      (r[45] = h),
      (r[46] = p),
      (r[47] = R))
    : (R = r[47]);
  let z, B;
  r[48] === p
    ? ((z = r[49]), (B = r[50]))
    : ((z = (0, C.jsx)(`h1`, {
        className: `text-heading-lg leading-tight font-normal md:text-heading-app`,
        children:
          p === `choose`
            ? (0, C.jsx)(l, {
                id: `businessProfiles.feeds.sftp.connectTitle`,
                defaultMessage: `Connect with SFTP`,
                description: `Heading for selecting how to authenticate to the business profile's SFTP feed`,
              })
            : (0, C.jsx)(l, {
                id: `businessProfiles.feeds.sftp.configureTitle`,
                defaultMessage: `Configure SFTP`,
                description: `Heading for configuring an SFTP client with the feed's credentials`,
              }),
      })),
      (B =
        p === `configure`
          ? (0, C.jsx)(`p`, {
              className: `text-base text-secondary`,
              children: (0, C.jsx)(l, {
                id: `businessProfiles.feeds.sftp.configureDescription`,
                defaultMessage: `Use these details to configure SFTP. We’ll import completed product files after you connect`,
                description: `Configure an SFTP client, then enable the server to watch for completed uploads; connecting does not immediately validate products`,
              }),
            })
          : null),
      (r[48] = p),
      (r[49] = z),
      (r[50] = B));
  let V;
  r[51] !== z || r[52] !== B
    ? ((V = (0, C.jsxs)(`div`, {
        className: `flex flex-col gap-1 select-none`,
        children: [z, B],
      })),
      (r[51] = z),
      (r[52] = B),
      (r[53] = V))
    : (V = r[53]);
  let H;
  r[54] !== _ ||
  r[55] !== x ||
  r[56] !== o ||
  r[57] !== d ||
  r[58] !== y ||
  r[59] !== M ||
  r[60] !== De ||
  r[61] !== j ||
  r[62] !== I ||
  r[63] !== Te ||
  r[64] !== h ||
  r[65] !== v ||
  r[66] !== p
    ? ((H =
        p === `choose`
          ? (0, C.jsx)(`fieldset`, {
              disabled: M,
              children: (0, C.jsx)(ae, {
                variant: `form`,
                children: [`password`, `ssh_key`].map((e) =>
                  (0, C.jsx)(
                    ee,
                    {
                      id: `feed-sftp-${e}`,
                      ariaLabel: d.formatMessage(w[e]),
                      label: (0, C.jsx)(l, { ...w[e] }),
                      description:
                        e === `password`
                          ? (0, C.jsx)(l, {
                              id: `businessProfiles.feeds.sftp.passwordOption`,
                              defaultMessage: `Generate a password and save it in your SFTP client`,
                              description: `Explanation of password authentication for an SFTP product feed`,
                            })
                          : (0, C.jsx)(l, {
                              id: `businessProfiles.feeds.sftp.sshOption`,
                              defaultMessage: `Paste a public key. SFTP client will use the matching private key`,
                              description: `Explanation of public key authentication for an SFTP product feed; the private key stays in the client`,
                            }),
                      name: `feed-sftp-authentication`,
                      value: e,
                      checked: _ === e,
                      onChange: () => {
                        e !== _ &&
                          (ue(e), T(!1), b(null), pe(``), De(), j(), xe(null));
                      },
                      variant: `form`,
                    },
                    e,
                  ),
                ),
              }),
            })
          : (0, C.jsxs)(C.Fragment, {
              children: [
                (0, C.jsxs)(ce, {
                  children: [
                    _ === `ssh_key`
                      ? (0, C.jsxs)(C.Fragment, {
                          children: [
                            (0, C.jsx)(`label`, {
                              htmlFor: `feed-sftp-public-key`,
                              className: `text-sm font-medium select-none`,
                              children: (0, C.jsx)(l, { ...w.publicKey }),
                            }),
                            (0, C.jsx)(fe, {
                              id: `feed-sftp-public-key`,
                              variant: `settings`,
                              rows: 3,
                              required: !0,
                              maxLength: 8192,
                              disabled: M || x,
                              value: v,
                              onChange: (e) => pe(e.target.value),
                              placeholder: d.formatMessage({
                                id: `businessProfiles.feeds.sftp.keyPlaceholder`,
                                defaultMessage: `Enter your configured SSH public key`,
                                description: `Placeholder requesting the public SSH key used by the SFTP client, never a private key`,
                              }),
                            }),
                          ],
                        })
                      : (0, C.jsxs)(C.Fragment, {
                          children: [
                            (0, C.jsx)(`label`, {
                              htmlFor: `feed-sftp-password`,
                              className: `text-sm font-medium select-none`,
                              children: (0, C.jsx)(l, { ...w.password }),
                            }),
                            y == null
                              ? (0, C.jsx)(c, {
                                  color: `outlineSurface`,
                                  size: `beaconAction`,
                                  loading: Te,
                                  disabled: M,
                                  onClick: () => I(!1),
                                  children: (0, C.jsx)(l, {
                                    id: `businessProfiles.feeds.sftp.generatePassword`,
                                    defaultMessage: `Generate new password`,
                                    description: `Explicitly replace the SFTP password; the returned password is only shown once`,
                                  }),
                                })
                              : (0, C.jsxs)(`div`, {
                                  className: `flex items-center gap-3 rounded-xl border border-default px-6 py-4`,
                                  children: [
                                    (0, C.jsx)(`output`, {
                                      id: `feed-sftp-password`,
                                      className: `min-w-0 flex-1 text-sm break-all select-text`,
                                      "aria-label": d.formatMessage({
                                        id: `businessProfiles.feeds.sftp.oneTimePassword`,
                                        defaultMessage: `Generated password`,
                                        description: `One-time display of a newly generated SFTP password`,
                                      }),
                                      children: y,
                                    }),
                                    (0, C.jsx)(s, {
                                      iconOnly: !0,
                                      variant: `codeBlock`,
                                      ariaLabel: d.formatMessage({
                                        id: `businessProfiles.feeds.sftp.copyCredential`,
                                        defaultMessage: `Copy password`,
                                        description: `Copy the one-time SFTP password to the clipboard`,
                                      }),
                                      onCopy: (e) => t(y, e),
                                    }),
                                  ],
                                }),
                          ],
                        }),
                    (0, C.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-x-1`,
                      children: [
                        _ === `password`
                          ? (0, C.jsx)(`p`, {
                              className: `text-xs text-tertiary`,
                              children:
                                y == null
                                  ? (0, C.jsx)(l, {
                                      id: `businessProfiles.feeds.sftp.passwordResetHelp`,
                                      defaultMessage: `Generating a new password replaces the previous one`,
                                      description: `Warns that generating a password for an existing SFTP connection rotates its current credential`,
                                    })
                                  : (0, C.jsx)(l, {
                                      id: `businessProfiles.feeds.sftp.passwordHelp`,
                                      defaultMessage: `Passwords are only shown once. Save yours before continuing`,
                                      description: `Save the newly generated password now because it cannot be retrieved later`,
                                    }),
                            })
                          : null,
                        (0, C.jsxs)(de, {
                          children: [
                            (0, C.jsx)(oe, {
                              asChild: !0,
                              children: (0, C.jsx)(c, {
                                color: `ghostTertiary`,
                                size: `compact`,
                                children: (0, C.jsx)(l, {
                                  id: `businessProfiles.feeds.sftp.viewDocs`,
                                  defaultMessage: `View docs`,
                                  description: `Open instructions for uploading complete product files using SFTP`,
                                }),
                              }),
                            }),
                            (0, C.jsx)(le, {
                              size: `large`,
                              children: (0, C.jsx)(`div`, {
                                className: `p-3`,
                                children: (0, C.jsxs)(`ol`, {
                                  className: `flex list-decimal flex-col gap-2 ps-5 text-sm text-secondary select-text`,
                                  children: [
                                    (0, C.jsx)(`li`, {
                                      children: (0, C.jsx)(l, {
                                        id: `businessProfiles.feeds.sftp.uploadPartInstruction`,
                                        defaultMessage: `Upload catalog.csv.part in the root directory and finish the transfer before renaming it to catalog.csv`,
                                        description: `Required SFTP protocol: upload to a temporary .part filename, close the transfer, then rename to a completed filename`,
                                      }),
                                    }),
                                    (0, C.jsx)(`li`, {
                                      children: (0, C.jsx)(l, {
                                        id: `businessProfiles.feeds.sftp.refreshPartInstruction`,
                                        defaultMessage: `To refresh, upload the new .part file, remove the old final file, then rename the new file. Keep the .part file present until the rename`,
                                        description: `Azure SFTP cannot rename over an existing final file; the temporary file blocks ingestion during replacement`,
                                      }),
                                    }),
                                    (0, C.jsx)(`li`, {
                                      children: (0, C.jsx)(l, {
                                        id: `businessProfiles.feeds.sftp.waitForCompleteInstruction`,
                                        defaultMessage: `Do not upload directly to the final filename. Processing waits while any .part file remains; an upload appears in history only after completion is detected`,
                                        description: `Incomplete SFTP transfers are not accepted processing runs and must not be reported as uploaded or processed`,
                                      }),
                                    }),
                                  ],
                                }),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, C.jsxs)(ce, {
                  children: [
                    (0, C.jsx)(`h2`, {
                      className: `text-sm font-medium select-none`,
                      children: (0, C.jsx)(l, {
                        id: `businessProfiles.feeds.sftp.connectionInfo`,
                        defaultMessage: `Connection info`,
                        description: `Details to enter into an SFTP client for the selected product feed`,
                      }),
                    }),
                    (0, C.jsxs)(`dl`, {
                      className: `flex flex-col gap-3 rounded-xl border border-default p-6 text-sm select-text`,
                      children: [
                        (0, C.jsxs)(`div`, {
                          className: `flex min-w-0 flex-wrap justify-between gap-2`,
                          children: [
                            (0, C.jsx)(`dt`, {
                              className: `text-secondary`,
                              children: (0, C.jsx)(l, {
                                id: `businessProfiles.feeds.sftp.productFeed`,
                                defaultMessage: `Product feed`,
                                description: `Identifier of the product feed receiving SFTP files`,
                              }),
                            }),
                            (0, C.jsx)(`dd`, {
                              className: `min-w-0 break-all`,
                              children: o,
                            }),
                          ],
                        }),
                        h.configured
                          ? [`host`, `username`, `root_path`, `port`].map((e) =>
                              (0, C.jsxs)(
                                `div`,
                                {
                                  className: `flex min-w-0 flex-wrap justify-between gap-2 border-t border-default pt-3`,
                                  children: [
                                    (0, C.jsx)(`dt`, {
                                      className: `text-secondary`,
                                      children: (0, C.jsx)(l, { ...w[e] }),
                                    }),
                                    (0, C.jsx)(`dd`, {
                                      className: `min-w-0 break-all`,
                                      children: h[e],
                                    }),
                                  ],
                                },
                                e,
                              ),
                            )
                          : null,
                      ],
                    }),
                    h.configured
                      ? null
                      : (0, C.jsx)(`p`, {
                          className: `text-sm text-secondary`,
                          children: (0, C.jsx)(l, {
                            id: `businessProfiles.feeds.sftp.pendingConnection`,
                            defaultMessage: `Your connection details will appear after you save your SSH key and connect`,
                            description: `An unprovisioned SSH feed cannot show a host or username until the public key has been saved`,
                          }),
                        }),
                  ],
                }),
              ],
            })),
      (r[54] = _),
      (r[55] = x),
      (r[56] = o),
      (r[57] = d),
      (r[58] = y),
      (r[59] = M),
      (r[60] = De),
      (r[61] = j),
      (r[62] = I),
      (r[63] = Te),
      (r[64] = h),
      (r[65] = v),
      (r[66] = p),
      (r[67] = H))
    : (H = r[67]);
  let U;
  r[68] === Ee
    ? (U = r[69])
    : ((U = Ee == null ? null : (0, C.jsx)(me, { error: Ee })),
      (r[68] = Ee),
      (r[69] = U));
  let W;
  r[70] === A
    ? (W = r[71])
    : ((W =
        A == null
          ? null
          : (0, C.jsxs)(C.Fragment, {
              children: [
                (0, C.jsx)(me, { error: A }),
                (0, C.jsx)(`p`, {
                  className: `text-sm text-secondary`,
                  children: (0, C.jsx)(l, {
                    id: `businessProfiles.feeds.sftp.intakeFailed`,
                    defaultMessage: `The intake change was not confirmed. Retry the same action; you do not need to generate credentials again`,
                    description: `A failed or ambiguous intake update does not invalidate the successful credential response`,
                  }),
                }),
              ],
            })),
      (r[70] = A),
      (r[71] = W));
  let G;
  r[72] !== be || r[73] !== A
    ? ((G =
        be === !1 && A == null
          ? (0, C.jsx)(`p`, {
              role: `status`,
              className: `text-sm text-secondary`,
              children: (0, C.jsx)(l, {
                id: `businessProfiles.feeds.sftp.intakeDisabled`,
                defaultMessage: `SFTP access and intake disabled. Already-dispatched products may still finish processing`,
                description: `Reports that intake was disabled without claiming already-dispatched processing was cancelled`,
              }),
            })
          : null),
      (r[72] = be),
      (r[73] = A),
      (r[74] = G))
    : (G = r[74]);
  let K;
  r[75] !== ne || r[76] !== p
    ? ((K = () => {
        p === `choose` ? ne() : m(`choose`);
      }),
      (r[75] = ne),
      (r[76] = p),
      (r[77] = K))
    : (K = r[77]);
  let je;
  r[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, C.jsx)(l, {
        id: `businessProfiles.feeds.sftp.back`,
        defaultMessage: `Back`,
        description: `Return to the previous step of SFTP setup`,
      })),
      (r[78] = je))
    : (je = r[78]);
  let q;
  r[79] !== M || r[80] !== K
    ? ((q = (0, C.jsx)(c, {
        color: `outlineSurface`,
        size: `beaconAction`,
        disabled: M,
        onClick: K,
        children: je,
      })),
      (r[79] = M),
      (r[80] = K),
      (r[81] = q))
    : (q = r[81]);
  let Me = M || (p === `configure` && _ === `password` && (!h.configured || N)),
    J;
  r[82] === p
    ? (J = r[83])
    : ((J =
        p === `choose` &&
        (0, C.jsx)(l, {
          id: `businessProfiles.feeds.sftp.continue`,
          defaultMessage: `Continue`,
          description: `Continue from SFTP authentication selection to configuration`,
        })),
      (r[82] = p),
      (r[83] = J));
  let Y;
  r[84] === p
    ? (Y = r[85])
    : ((Y =
        p === `configure` &&
        (0, C.jsx)(l, {
          id: `businessProfiles.feeds.sftp.connectImport`,
          defaultMessage: `Connect and import`,
          description: `Save SSH credentials if needed and enable the SFTP worker to import completed uploads`,
        })),
      (r[84] = p),
      (r[85] = Y));
  let X;
  r[86] !== M || r[87] !== Me || r[88] !== J || r[89] !== Y
    ? ((X = (0, C.jsxs)(c, {
        color: `primary`,
        size: `beaconAction`,
        type: `submit`,
        loading: M,
        disabled: Me,
        children: [J, Y],
      })),
      (r[86] = M),
      (r[87] = Me),
      (r[88] = J),
      (r[89] = Y),
      (r[90] = X))
    : (X = r[90]);
  let Z;
  r[91] !== M || r[92] !== k || r[93] !== h || r[94] !== p
    ? ((Z =
        p === `configure` && h.configured && h.enabled
          ? (0, C.jsx)(c, {
              color: `ghost`,
              disabled: M,
              onClick: () =>
                k(!1, {
                  onSuccess: (e) => {
                    (g({ ...e, password: null }), xe(!1), b(null), T(!1));
                  },
                }),
              children: (0, C.jsx)(l, {
                id: `businessProfiles.feeds.sftp.disable`,
                defaultMessage: `Disable SFTP access and ingestion`,
                description: `Remove storage login access and stop polling for future SFTP uploads`,
              }),
            })
          : null),
      (r[91] = M),
      (r[92] = k),
      (r[93] = h),
      (r[94] = p),
      (r[95] = Z))
    : (Z = r[95]);
  let Q;
  r[96] !== q || r[97] !== X || r[98] !== Z
    ? ((Q = (0, C.jsxs)(`div`, {
        className: `flex flex-wrap gap-2 select-none`,
        children: [q, X, Z],
      })),
      (r[96] = q),
      (r[97] = X),
      (r[98] = Z),
      (r[99] = Q))
    : (Q = r[99]);
  let $;
  r[100] !== V ||
  r[101] !== H ||
  r[102] !== U ||
  r[103] !== W ||
  r[104] !== G ||
  r[105] !== Q ||
  r[106] !== R
    ? (($ = (0, C.jsxs)(`form`, {
        className: `m-auto flex w-full max-w-xl flex-col gap-6 px-8 py-20`,
        onSubmit: R,
        children: [V, H, U, W, G, Q],
      })),
      (r[100] = V),
      (r[101] = H),
      (r[102] = U),
      (r[103] = W),
      (r[104] = G),
      (r[105] = Q),
      (r[106] = R),
      (r[107] = $))
    : ($ = r[107]);
  let Ne;
  return (
    r[108] !== u || r[109] !== M || r[110] !== $ || r[111] !== L
      ? ((Ne = (0, C.jsx)(ge, { onExit: u, busy: M, preview: L, children: $ })),
        (r[108] = u),
        (r[109] = M),
        (r[110] = $),
        (r[111] = L),
        (r[112] = Ne))
      : (Ne = r[112]),
    Ne
  );
}
var _e, S, C, w;
function T() {
  return (T = e(() => {
    ((_e = ue()),
      p(),
      (S = m()),
      te(),
      o(),
      ne(),
      u(),
      f(),
      _(),
      v(),
      a(),
      i(),
      d(),
      g(),
      b(),
      pe(),
      y(),
      (C = h()),
      (w = r({
        password: {
          id: `businessProfiles.feeds.sftp.password`,
          defaultMessage: `Password`,
          description: `Use a generated password to authenticate to inbound SFTP storage`,
        },
        ssh_key: {
          id: `businessProfiles.feeds.sftp.sshKey`,
          defaultMessage: `SSH key`,
          description: `Use an SSH public key to authenticate to inbound SFTP storage`,
        },
        publicKey: {
          id: `businessProfiles.feeds.sftp.publicKey`,
          defaultMessage: `SSH public key`,
          description: `Public key to provision for this feed; never a private key`,
        },
        host: {
          id: `businessProfiles.feeds.sftp.host`,
          defaultMessage: `Host`,
          description: `SFTP storage hostname`,
        },
        port: {
          id: `businessProfiles.feeds.sftp.port`,
          defaultMessage: `Port`,
          description: `SFTP storage port`,
        },
        username: {
          id: `businessProfiles.feeds.sftp.username`,
          defaultMessage: `Username`,
          description: `Provisioned SFTP storage username`,
        },
        root_path: {
          id: `businessProfiles.feeds.sftp.uploadPath`,
          defaultMessage: `Upload path`,
          description: `Root directory where this feed's files must be uploaded`,
        },
      })));
  }))();
}
T();
export { x as FeedSftpFlow };
//# sourceMappingURL=sftp-flow-bda1e1822078.js.map
