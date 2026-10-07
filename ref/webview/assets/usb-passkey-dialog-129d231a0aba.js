import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Din as n,
  GS as r,
  KS as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  US as l,
  WS as u,
  YS as d,
  ZS as f,
  cfn as p,
  d6 as m,
  eC as h,
  eln as g,
  sfn as _,
  tC as v,
  vtt as y,
  x7 as b,
} from "./app-shared-122c56612a72.js";
import {
  Q7 as x,
  Yln as S,
  qln as C,
  t9 as w,
} from "./app-initial-69cd8dbddec5.js";
function T(e) {
  let t = (0, D.c)(8),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = (t) => {
        t || e.onCancel();
      }),
      (t[0] = e),
      (t[1] = n));
  let r = e.prompt?.id,
    i;
  t[2] !== e || t[3] !== r
    ? ((i = (0, k.jsx)(E, { ...e }, r)), (t[2] = e), (t[3] = r), (t[4] = i))
    : (i = t[4]);
  let a;
  return (
    t[5] !== n || t[6] !== i
      ? ((a = (0, k.jsx)(f, {
          open: !0,
          size: `compact`,
          onOpenChange: n,
          children: i,
        })),
        (t[5] = n),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function E(e) {
  let n = (0, D.c)(65),
    { details: s, prompt: c, onRespond: d, onCancel: f } = e,
    [p, g] = (0, O.useState)(``),
    [_, v] = (0, O.useState)(!1),
    y = !_ && c?.type === `enter-pin` && p !== ``,
    S;
  n[0] === d
    ? (S = n[1])
    : ((S = (e) => {
        (v(!0), g(``), d(e));
      }),
      (n[0] = d),
      (n[1] = S));
  let w = S,
    T;
  n[2] !== y || n[3] !== p || n[4] !== c || n[5] !== w
    ? ((T = (e) => {
        (e.preventDefault(),
          y &&
            c?.type === `enter-pin` &&
            w({ promptId: c.id, type: c.type, pin: p }));
      }),
      (n[2] = y),
      (n[3] = p),
      (n[4] = c),
      (n[5] = w),
      (n[6] = T))
    : (T = n[6]);
  let E;
  n[7] === s
    ? (E = n[8])
    : ((E =
        s == null &&
        (0, k.jsx)(o, {
          id: `restricted.aeon.passkey.request`,
          defaultMessage: `Passkey request`,
          description: `Title shown while the local host validates a remote website's USB passkey request before showing its relying party or account`,
        })),
      (n[7] = s),
      (n[8] = E));
  let j;
  n[9] === s?.operation
    ? (j = n[10])
    : ((j =
        s?.operation === `registration` &&
        (0, k.jsx)(o, {
          id: `restricted.aeon.passkey.create`,
          defaultMessage: `Create a passkey`,
          description: `Title for creating a passkey on a local USB security key for a website in the remote computer`,
        })),
      (n[9] = s?.operation),
      (n[10] = j));
  let M;
  n[11] === s?.operation
    ? (M = n[12])
    : ((M =
        s?.operation === `authentication` &&
        (0, k.jsx)(o, {
          id: `restricted.aeon.passkey.authenticate`,
          defaultMessage: `Use a passkey`,
          description: `Title for signing in to a website in the remote computer with a local USB security key`,
        })),
      (n[11] = s?.operation),
      (n[12] = M));
  let N;
  n[13] !== E || n[14] !== j || n[15] !== M
    ? ((N = (0, k.jsxs)(h, { className: `contents`, children: [E, j, M] })),
      (n[13] = E),
      (n[14] = j),
      (n[15] = M),
      (n[16] = N))
    : (N = n[16]);
  let P;
  n[17] === s
    ? (P = n[18])
    : ((P =
        s == null
          ? void 0
          : (0, k.jsx)(t, {
              className: `break-all select-text`,
              children: s.relyingPartyId,
            })),
      (n[17] = s),
      (n[18] = P));
  let F;
  n[19] !== N || n[20] !== P
    ? ((F = (0, k.jsx)(i, {
        children: (0, k.jsx)(r, { title: N, subtitle: P }),
      })),
      (n[19] = N),
      (n[20] = P),
      (n[21] = F))
    : (F = n[21]);
  let I;
  n[22] === s
    ? (I = n[23])
    : ((I =
        s?.operation === `registration` &&
        s.userName != null &&
        s.userName.trim() !== `` &&
        (0, k.jsx)(i, {
          children: (0, k.jsxs)(`p`, {
            className: `flex items-center gap-2`,
            children: [
              (0, k.jsx)(b, {}),
              (0, k.jsx)(`span`, {
                className: `break-all select-text`,
                children: s.userName,
              }),
            ],
          }),
        })),
      (n[22] = s),
      (n[23] = I));
  let L;
  n[24] === c?.type
    ? (L = n[25])
    : ((L =
        c?.type === `connect-key` &&
        (0, k.jsx)(`p`, {
          role: `status`,
          children: (0, k.jsx)(o, {
            id: `restricted.aeon.passkey.connect`,
            defaultMessage: `Insert your USB security key`,
            description: `Instruction to connect a USB security key while the app automatically waits for one`,
          }),
        })),
      (n[24] = c?.type),
      (n[25] = L));
  let R;
  n[26] !== c || n[27] !== w || n[28] !== _
    ? ((R =
        c?.type === `select-account` &&
        (0, k.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [
            (0, k.jsx)(`p`, {
              children: (0, k.jsx)(o, {
                id: `restricted.aeon.passkey.chooseAccount`,
                defaultMessage: `Choose an account`,
                description: `Instruction to choose which account on the USB security key to use for this website`,
              }),
            }),
            c.accounts.map((e, t) =>
              (0, k.jsx)(
                x,
                {
                  density: `compact`,
                  icon: (0, k.jsx)(b, {}),
                  isDisabled: _,
                  isSelected: !1,
                  rightText: (0, k.jsx)(m, {}),
                  title:
                    e.userName ??
                    e.displayName ??
                    (0, k.jsx)(o, {
                      id: `restricted.aeon.passkey.unnamedAccount`,
                      defaultMessage: `Account {number}`,
                      description: `Fallback label for a passkey account whose security key provides no user name or display name`,
                      values: { number: t + 1 },
                    }),
                  onSelect: () =>
                    w({ promptId: c.id, type: c.type, accountId: e.id }),
                },
                e.id,
              ),
            ),
          ],
        })),
      (n[26] = c),
      (n[27] = w),
      (n[28] = _),
      (n[29] = R))
    : (R = n[29]);
  let z;
  n[30] !== p || n[31] !== c || n[32] !== _
    ? ((z =
        c?.type === `enter-pin` &&
        (0, k.jsxs)(`label`, {
          className: `flex flex-col gap-2 text-sm`,
          children: [
            (0, k.jsx)(o, {
              id: `restricted.aeon.passkey.pin`,
              defaultMessage: `Security key PIN`,
              description: `Label for the local USB security key's PIN, not the computer login password`,
            }),
            (0, k.jsx)(C, {
              autoFocus: !0,
              type: `password`,
              autoComplete: `off`,
              value: p,
              disabled: _,
              "aria-invalid": c.incorrect,
              onChange: (e) => g(e.target.value),
            }),
          ],
        })),
      (n[30] = p),
      (n[31] = c),
      (n[32] = _),
      (n[33] = z))
    : (z = n[33]);
  let B;
  n[34] === c
    ? (B = n[35])
    : ((B =
        c?.type === `enter-pin` &&
        c.incorrect &&
        (0, k.jsx)(`p`, {
          role: `alert`,
          children:
            c.retries == null
              ? (0, k.jsx)(o, {
                  id: `restricted.aeon.passkey.incorrectPin`,
                  defaultMessage: `Incorrect PIN`,
                  description: `Error when the USB security key rejects the entered PIN and does not report a remaining attempt count`,
                })
              : (0, k.jsx)(o, {
                  id: `restricted.aeon.passkey.incorrectPinRetries`,
                  defaultMessage: `Incorrect PIN. {retries, plural, one {# attempt remaining} other {# attempts remaining}}`,
                  description: `Error with the number of PIN attempts remaining before the USB security key is blocked`,
                  values: { retries: c.retries },
                }),
        })),
      (n[34] = c),
      (n[35] = B));
  let V;
  n[36] === c
    ? (V = n[37])
    : ((V =
        c?.type === `error` &&
        (0, k.jsx)(`p`, {
          role: `alert`,
          children: (0, k.jsx)(o, { ...A[c.code] }),
        })),
      (n[36] = c),
      (n[37] = V));
  let H;
  n[38] === c?.type
    ? (H = n[39])
    : ((H =
        c?.type === `touch-key` &&
        (0, k.jsx)(`p`, {
          role: `status`,
          children: (0, k.jsx)(o, {
            id: `restricted.aeon.passkey.touch`,
            defaultMessage: `Touch your USB security key to continue`,
            description: `Instruction to confirm a passkey request using the physical touch sensor on the selected USB security key`,
          }),
        })),
      (n[38] = c?.type),
      (n[39] = H));
  let U;
  n[40] === c
    ? (U = n[41])
    : ((U =
        c == null &&
        (0, k.jsx)(`p`, {
          role: `status`,
          children: (0, k.jsx)(o, {
            id: `restricted.aeon.passkey.preparing`,
            defaultMessage: `Looking for USB security keys…`,
            description: `Status while preparing a local USB security key passkey request`,
          }),
        })),
      (n[40] = c),
      (n[41] = U));
  let W;
  n[42] !== L ||
  n[43] !== R ||
  n[44] !== z ||
  n[45] !== B ||
  n[46] !== V ||
  n[47] !== H ||
  n[48] !== U
    ? ((W = (0, k.jsxs)(i, { children: [L, R, z, B, V, H, U] })),
      (n[42] = L),
      (n[43] = R),
      (n[44] = z),
      (n[45] = B),
      (n[46] = V),
      (n[47] = H),
      (n[48] = U),
      (n[49] = W))
    : (W = n[49]);
  let G;
  n[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, k.jsx)(o, {
        id: `restricted.aeon.passkey.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that cancels the local USB security key passkey request`,
      })),
      (n[50] = G))
    : (G = n[50]);
  let K;
  n[51] === f
    ? (K = n[52])
    : ((K = (0, k.jsx)(a, {
        color: `secondary`,
        type: `button`,
        onClick: f,
        children: G,
      })),
      (n[51] = f),
      (n[52] = K));
  let q;
  n[53] !== y || n[54] !== c?.type
    ? ((q =
        c?.type === `enter-pin` &&
        (0, k.jsx)(a, {
          type: `submit`,
          disabled: !y,
          children: (0, k.jsx)(o, {
            id: `restricted.aeon.passkey.continue`,
            defaultMessage: `Continue`,
            description: `Button that submits the entered security key PIN`,
          }),
        })),
      (n[53] = y),
      (n[54] = c?.type),
      (n[55] = q))
    : (q = n[55]);
  let J;
  n[56] !== K || n[57] !== q
    ? ((J = (0, k.jsx)(i, { children: (0, k.jsxs)(u, { children: [K, q] }) })),
      (n[56] = K),
      (n[57] = q),
      (n[58] = J))
    : (J = n[58]);
  let Y;
  return (
    n[59] !== W || n[60] !== T || n[61] !== J || n[62] !== F || n[63] !== I
      ? ((Y = (0, k.jsxs)(l, {
          as: `form`,
          className: `select-none`,
          onSubmit: T,
          children: [F, I, W, J],
        })),
        (n[59] = W),
        (n[60] = T),
        (n[61] = J),
        (n[62] = F),
        (n[63] = I),
        (n[64] = Y))
      : (Y = n[64]),
    Y
  );
}
var D, O, k, A;
function j() {
  return (j = e(() => {
    ((D = _()),
      (O = p()),
      s(),
      c(),
      v(),
      d(),
      y(),
      w(),
      S(),
      (k = g()),
      (A = n({
        "device-unavailable": {
          id: `restricted.aeon.passkey.deviceUnavailable`,
          defaultMessage: `The security key is unavailable. Reconnect it and try again.`,
          description: `Error when the selected USB security key cannot be opened or was disconnected`,
        },
        "pin-blocked": {
          id: `restricted.aeon.passkey.pinBlocked`,
          defaultMessage: `The security key PIN is blocked. Follow your key's instructions to unlock it.`,
          description: `Error when the USB security key blocks PIN verification`,
        },
        "pin-not-set": {
          id: `restricted.aeon.passkey.pinNotSet`,
          defaultMessage: `Set a PIN using your security key's app, then try again`,
          description: `Error when a USB passkey request requires a PIN but the key has none configured`,
        },
        "no-credentials": {
          id: `restricted.aeon.passkey.noCredentials`,
          defaultMessage: `This security key has no passkey for this account`,
          description: `Error when the selected USB security key cannot find a matching passkey`,
        },
        unsupported: {
          id: `restricted.aeon.passkey.unsupported`,
          defaultMessage: `This passkey request isn't supported by this security key`,
          description: `Error when the requested passkey operation cannot be performed with this USB security key`,
        },
        timeout: {
          id: `restricted.aeon.passkey.timeout`,
          defaultMessage: `The passkey request timed out. Try again from the website.`,
          description: `Error when the USB security key passkey request reaches its deadline`,
        },
        error: {
          id: `restricted.aeon.passkey.error`,
          defaultMessage: `The passkey request failed. Try again from the website.`,
          description: `Error when a USB passkey request fails without a more specific reason`,
        },
      })));
  }))();
}
j();
export { T as UsbPasskeyDialog };
//# sourceMappingURL=usb-passkey-dialog-129d231a0aba.js.map
