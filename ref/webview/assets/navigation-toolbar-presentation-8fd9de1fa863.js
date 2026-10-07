import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $at as n,
  $x as r,
  Dat as i,
  Dct as a,
  Din as o,
  Eat as s,
  Ect as c,
  Ev as l,
  FE as u,
  Fct as d,
  Hcn as f,
  Hy as p,
  IE as m,
  Iat as h,
  Jit as g,
  Kit as _,
  LE as v,
  Lat as y,
  ME as b,
  Nin as x,
  Oat as S,
  Oct as C,
  Oin as w,
  PE as T,
  Pct as E,
  Q2t as D,
  QT as O,
  Qat as k,
  RE as A,
  Rin as j,
  Sf as M,
  Ucn as N,
  Uy as P,
  XT as ee,
  Xat as F,
  Yit as I,
  Zat as L,
  aS as R,
  aat as z,
  aot as B,
  au as V,
  ax as te,
  bot as H,
  cfn as U,
  cu as ne,
  du as re,
  eln as W,
  ert as ie,
  frt as ae,
  fst as G,
  fu as oe,
  gtt as se,
  hrt as ce,
  iS as le,
  iat as ue,
  iot as de,
  kat as fe,
  kct as pe,
  lan as K,
  lu as me,
  ly as he,
  mrt as ge,
  mu as _e,
  ndn as ve,
  not as ye,
  oS as be,
  ou as xe,
  ox as Se,
  prt as Ce,
  pst as we,
  pu as Te,
  qit as Ee,
  rS as De,
  rot as Oe,
  sfn as ke,
  su as Ae,
  tS as je,
  tdn as Me,
  trt as Ne,
  tx as Pe,
  uan as Fe,
  uu as Ie,
  uy as Le,
  vYt as Re,
  vot as ze,
  vtt as Be,
  xf as Ve,
  xot as He,
  yot as Ue,
} from "./app-shared-122c56612a72.js";
import {
  n as We,
  t as Ge,
} from "./back-forward-navigation-buttons-6ab07ab47367.js";
import { n as Ke, t as qe } from "./toolbar-row-3ff377c7256f.js";
var Je, Ye, Xe, Ze, Qe, $e;
function et() {
  return (et = e(() => {
    ((Je = `_RadioGroup_iwfeq_2`),
      (Ye = `_RadioLabel_iwfeq_2`),
      (Xe = `_RadioIndicatorWrapper_iwfeq_2`),
      (Ze = `_RadioItem_iwfeq_2`),
      (Qe = `_RadioIndicator_iwfeq_2`),
      ($e = {
        RadioGroup: Je,
        RadioLabel: Ye,
        RadioIndicatorWrapper: Xe,
        RadioItem: Ze,
        RadioIndicator: Qe,
        "fade-in": `_fade-in_iwfeq_2`,
        "scale-in": `_scale-in_iwfeq_2`,
      }));
  }))();
}
var tt, nt, rt, it, at, ot;
function st() {
  return (st = e(() => {
    (N(),
      Fe(),
      (tt = t(U(), 1)),
      et(),
      (nt = W()),
      (rt = (0, tt.createContext)(null)),
      (it = () => {
        let e = (0, tt.use)(rt);
        if (!e)
          throw Error(
            `RadioGroup components must be wrapped in <RadioGroup />`,
          );
        return e;
      }),
      (at = ({
        onChange: e,
        children: t,
        className: n,
        direction: r = `row`,
        disabled: i = !1,
        __isWidget: a,
        ...o
      }) => {
        let s = (0, tt.useMemo)(() => ({ disabled: i, direction: r }), [i, r]);
        return (0, nt.jsx)(rt, {
          value: s,
          children: (0, nt.jsx)(K.Root, {
            className: f($e.RadioGroup, n),
            "data-direction": r,
            "data-w-component": a ? `radio-group` : void 0,
            onValueChange: e,
            disabled: i,
            ...o,
            children: t,
          }),
        });
      }),
      (ot = ({
        value: e,
        disabled: t = !1,
        id: n,
        required: r,
        children: i,
        className: a,
        block: o = !1,
        ...s
      }) => {
        let { disabled: c } = it(),
          l = c || t,
          u = (0, tt.useId)(),
          d = n ?? `${e}-${u}`;
        return (0, nt.jsx)(`div`, {
          className: `flex`,
          ...s,
          children: (0, nt.jsxs)(`label`, {
            htmlFor: d,
            className: f($e.RadioLabel, a),
            "data-disabled": l ? `` : void 0,
            "data-block": o ? `` : void 0,
            onMouseDown: (e) => {
              !e.defaultPrevented && e.detail > 1 && e.preventDefault();
            },
            children: [
              (0, nt.jsx)(`div`, {
                className: $e.RadioIndicatorWrapper,
                children: (0, nt.jsx)(K.Item, {
                  id: d,
                  value: e,
                  disabled: l,
                  required: r,
                  className: $e.RadioItem,
                  children: (0, nt.jsx)(K.Indicator, {
                    className: $e.RadioIndicator,
                  }),
                }),
              }),
              i,
            ],
          }),
        });
      }),
      (at.Item = ot));
  }))();
}
function ct() {
  return (ct = e(() => {
    st();
  }))();
}
function lt(e) {
  let t = (0, ut.c)(12),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ floating: i, className: n, securityWarning: a, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = i !== void 0 && i,
    s = a !== void 0 && a,
    c = o ? `rounded-full` : `rounded-l-[10px]`,
    l = s
      ? `w-[104px] gap-1.5 px-2 text-xs font-medium whitespace-nowrap text-danger`
      : `w-7 text-default`,
    u;
  t[5] !== n || t[6] !== c || t[7] !== l
    ? ((u = f(
        `h-7 shrink-0 justify-center overflow-hidden transition-[background-color] hover:bg-text/5 focus-visible:bg-text/5 aria-expanded:bg-text/5`,
        c,
        l,
        n,
      )),
      (t[5] = n),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u))
    : (u = t[8]);
  let d;
  return (
    t[9] !== r || t[10] !== u
      ? ((d = (0, dt.jsx)(b, {
          ...r,
          className: u,
          unstyled: !0,
          focusRing: `inset`,
        })),
        (t[9] = r),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var ut, dt;
function ft() {
  return (ft = e(() => {
    ((ut = ke()), N(), T(), (dt = W()));
  }))();
}
var pt;
function mt() {
  return (mt = e(() => {
    (pe(),
      a(),
      we(),
      _e(),
      He(),
      Ue(),
      B(),
      Oe(),
      n(),
      L(),
      re(),
      h(),
      S(),
      s(),
      me(),
      Ve(),
      p(),
      ue(),
      g(),
      _(),
      Ae(),
      V(),
      (pt = {
        geolocation: { 16: Ie, 20: M },
        "geolocation-approximate": { 16: Ie, 20: M },
        camera: { 16: ne, 20: xe },
        microphone: { 16: P, 20: z },
        notifications: { 16: C, 20: c },
        midi: { 16: I, 20: Ee },
        "clipboard-read": { 16: G, 20: Te },
        "clipboard-write": { 16: G, 20: Te },
        "persistent-storage": { 16: H, 20: ze },
        "storage-access": { 16: H, 20: ze },
        "top-level-storage-access": { 16: H, 20: ze },
        "file-system-access": { 16: H, 20: ze },
        "hand-tracking": { 16: k, 20: F },
        "keyboard-lock": { 16: oe, 20: y },
        "local-network-access": { 16: de, 20: ye },
        "local-network": { 16: de, 20: ye },
        "loopback-network": { 16: fe, 20: i },
        "window-management": { 16: fe, 20: i },
      }));
  }))();
}
function ht(e) {
  let t = (0, _t.c)(4),
    { permissions: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = n.map(gt)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, q.jsx)(`ul`, {
          className: `flex flex-col gap-1 text-sm`,
          children: r,
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function gt(e, t) {
  let n = vt[e.name];
  return (
    e.name === `camera` && e.panTiltZoom
      ? (n = vt[`camera-pan-tilt-zoom`])
      : e.name === `midi` && e.sysex && (n = vt[`midi-sysex`]),
    (0, q.jsxs)(
      `li`,
      {
        className: `flex items-start gap-2`,
        children: [
          (0, q.jsx)(v, {
            className: `shrink-0`,
            asset: pt[e.name]?.[20] ?? Ce,
            "aria-hidden": `true`,
          }),
          (0, q.jsxs)(`div`, {
            children: [
              n == null
                ? (0, q.jsx)(x, {
                    id: `browser.permission.capability.unknown`,
                    defaultMessage: `Use {permission}`,
                    description: `Requested action for a permission with no recognized display label; permission is the native capability name`,
                    values: {
                      permission: (0, q.jsx)(`bdi`, { children: e.name }),
                    },
                  })
                : (0, q.jsx)(x, { ...n }),
              e.allowWithoutUserGesture
                ? (0, q.jsx)(`p`, {
                    children: (0, q.jsx)(x, {
                      id: `browser.permission.noGesture`,
                      defaultMessage: `Includes fullscreen without a user action`,
                      description: `Explains that the site requests permission to enter fullscreen without a user gesture`,
                    }),
                  })
                : null,
              e.willBeSanitized === !1
                ? (0, q.jsx)(`p`, {
                    children: (0, q.jsx)(x, {
                      id: `browser.permission.unsanitized`,
                      defaultMessage: `Includes unfiltered clipboard content`,
                      description: `Explains that clipboard data will not be sanitized`,
                    }),
                  })
                : null,
              e.hasUserGesture === !1
                ? (0, q.jsx)(`p`, {
                    children: (0, q.jsx)(x, {
                      id: `browser.permission.clipboardNoGesture`,
                      defaultMessage: `Clipboard access without a user action`,
                      description: `Explains a clipboard request without user activation`,
                    }),
                  })
                : null,
              e.requestedOrigin == null
                ? null
                : (0, q.jsx)(`p`, {
                    children: (0, q.jsx)(x, {
                      id: `browser.permission.storageOrigin`,
                      defaultMessage: `Storage for: {origin}`,
                      description: `Identifies the additional origin named by a top-level storage access request`,
                      values: {
                        origin: (0, q.jsx)(`bdi`, {
                          className: `break-all select-text`,
                          children: e.requestedOrigin,
                        }),
                      },
                    }),
                  }),
            ],
          }),
        ],
      },
      t,
    )
  );
}
var _t, q, vt;
function yt() {
  return (yt = e(() => {
    ((_t = ke()),
      ae(),
      w(),
      A(),
      mt(),
      (q = W()),
      (vt = o({
        "camera-pan-tilt-zoom": {
          id: `browser.permission.capability.cameraPanTiltZoom`,
          defaultMessage: `Use & move your camera`,
          description: `Requested website action including camera access and pan, tilt, and zoom control`,
        },
        "midi-sysex": {
          id: `browser.permission.capability.midiSysex`,
          defaultMessage: `Control and reprogram your MIDI devices`,
          description: `Requested website action including MIDI system-exclusive access`,
        },
        geolocation: {
          id: `browser.permission.capability.geolocation`,
          defaultMessage: `Know your location`,
          description: `Requested website action shown as a standalone list item: Know your location`,
        },
        "geolocation-approximate": {
          id: `browser.permission.capability.geolocation-approximate`,
          defaultMessage: `Know your approximate location`,
          description: `Requested website action shown as a standalone list item: Know your approximate location`,
        },
        camera: {
          id: `browser.permission.capability.camera`,
          defaultMessage: `Use your cameras`,
          description: `Requested website action shown as a standalone list item: Use your cameras`,
        },
        microphone: {
          id: `browser.permission.capability.microphone`,
          defaultMessage: `Use your microphones`,
          description: `Requested website action shown as a standalone list item: Use your microphones`,
        },
        notifications: {
          id: `browser.permission.capability.notifications`,
          defaultMessage: `Show notifications`,
          description: `Requested website action shown as a standalone list item: Show notifications`,
        },
        midi: {
          id: `browser.permission.capability.midi`,
          defaultMessage: `Use your MIDI devices`,
          description: `Requested website action shown as a standalone list item: Use your MIDI devices`,
        },
        "clipboard-read": {
          id: `browser.permission.capability.clipboard-read`,
          defaultMessage: `See text and images copied to the clipboard`,
          description: `Requested website action shown as a standalone list item: See text and images copied to the clipboard`,
        },
        "clipboard-write": {
          id: `browser.permission.capability.clipboard-write`,
          defaultMessage: `Copy text and images to the clipboard`,
          description: `Requested website action shown as a standalone list item: Copy text and images to the clipboard`,
        },
        "persistent-storage": {
          id: `browser.permission.capability.persistent-storage`,
          defaultMessage: `Store files on this device`,
          description: `Requested website action shown as a standalone list item: Store files on this device`,
        },
        "storage-access": {
          id: `browser.permission.capability.storage-access`,
          defaultMessage: `Access cookies and site data`,
          description: `Requested website action shown as a standalone list item: Access cookies and site data`,
        },
        "top-level-storage-access": {
          id: `browser.permission.capability.top-level-storage-access`,
          defaultMessage: `Access cookies and site data for another site`,
          description: `Requested website action shown as a standalone list item: Access cookies and site data for another site`,
        },
        ar: {
          id: `browser.permission.capability.ar`,
          defaultMessage: `Create a 3D map of your surroundings and track camera position`,
          description: `Requested website action shown as a standalone list item: Create a 3D map of your surroundings and track camera position`,
        },
        vr: {
          id: `browser.permission.capability.vr`,
          defaultMessage: `Use virtual reality devices and data`,
          description: `Requested website action shown as a standalone list item: Use virtual reality devices and data`,
        },
        "captured-surface-control": {
          id: `browser.permission.capability.captured-surface-control`,
          defaultMessage: `Scroll and zoom the contents of your shared tab`,
          description: `Requested website action shown as a standalone list item: Scroll and zoom the contents of your shared tab`,
        },
        "disk-quota": {
          id: `browser.permission.capability.disk-quota`,
          defaultMessage: `Store files on this device`,
          description: `Requested website action shown as a standalone list item: Store files on this device`,
        },
        "file-system-access": {
          id: `browser.permission.capability.file-system-access`,
          defaultMessage: `Edit files on this device`,
          description: `Requested website action shown as a standalone list item: Edit files on this device`,
        },
        "hand-tracking": {
          id: `browser.permission.capability.hand-tracking`,
          defaultMessage: `Track your hands`,
          description: `Requested website action shown as a standalone list item: Track your hands`,
        },
        "identity-provider": {
          id: `browser.permission.capability.identity-provider`,
          defaultMessage: `Use your accounts to log in to websites`,
          description: `Requested website action shown as a standalone list item: Use your accounts to log in to websites`,
        },
        "idle-detection": {
          id: `browser.permission.capability.idle-detection`,
          defaultMessage: `Know when you’re actively using this device`,
          description: `Requested website action shown as a standalone list item: Know when you’re actively using this device`,
        },
        "keyboard-lock": {
          id: `browser.permission.capability.keyboard-lock`,
          defaultMessage: `Override some keys on your keyboard, like Esc`,
          description: `Requested website action shown as a standalone list item: Override some keys on your keyboard, like Esc`,
        },
        "local-fonts": {
          id: `browser.permission.capability.local-fonts`,
          defaultMessage: `Use the fonts on your computer so you can create high-fidelity content`,
          description: `Requested website action shown as a standalone list item: Use the fonts on your computer so you can create high-fidelity content`,
        },
        "local-network-access": {
          id: `browser.permission.capability.local-network-access`,
          defaultMessage: `Access other devices on your local network`,
          description: `Requested website action shown as a standalone list item: Access other devices on your local network`,
        },
        "local-network": {
          id: `browser.permission.capability.local-network`,
          defaultMessage: `Access other devices on your local network`,
          description: `Requested website action shown as a standalone list item: Access other devices on your local network`,
        },
        "loopback-network": {
          id: `browser.permission.capability.loopback-network`,
          defaultMessage: `Access other apps and services on this device`,
          description: `Requested website action shown as a standalone list item: Access other apps and services on this device`,
        },
        "multiple-downloads": {
          id: `browser.permission.capability.multiple-downloads`,
          defaultMessage: `Download multiple files`,
          description: `Requested website action shown as a standalone list item: Download multiple files`,
        },
        "pointer-lock": {
          id: `browser.permission.capability.pointer-lock`,
          defaultMessage: `Lock and use your mouse`,
          description: `Requested website action shown as a standalone list item: Lock and use your mouse`,
        },
        "protected-media-identifier": {
          id: `browser.permission.capability.protected-media-identifier`,
          defaultMessage: `Know your unique device identifier`,
          description: `Requested website action shown as a standalone list item: Know your unique device identifier`,
        },
        "register-protocol-handler": {
          id: `browser.permission.capability.register-protocol-handler`,
          defaultMessage: `Open links for a protocol`,
          description: `Requested website action shown as a standalone list item: Open links for a protocol`,
        },
        sensors: {
          id: `browser.permission.capability.sensors`,
          defaultMessage: `Use your motion sensors`,
          description: `Requested website action shown as a standalone list item: Use your motion sensors`,
        },
        "web-app-installation": {
          id: `browser.permission.capability.web-app-installation`,
          defaultMessage: `Be able to install web apps`,
          description: `Requested website action shown as a standalone list item: Be able to install web apps`,
        },
        "window-management": {
          id: `browser.permission.capability.window-management`,
          defaultMessage: `Manage windows on all your displays`,
          description: `Requested website action shown as a standalone list item: Manage windows on all your displays`,
        },
        fullscreen: {
          id: `browser.permission.capability.fullscreen`,
          defaultMessage: `Enter fullscreen`,
          description: `Requested website action shown as a standalone list item: Enter fullscreen`,
        },
        "speaker-selection": {
          id: `browser.permission.capability.speaker-selection`,
          defaultMessage: `Select audio output devices`,
          description: `Requested website action shown as a standalone list item: Select audio output devices`,
        },
        accelerometer: {
          id: `browser.permission.capability.accelerometer`,
          defaultMessage: `Use your accelerometer`,
          description: `Requested website action shown as a standalone list item: Use your accelerometer`,
        },
        gyroscope: {
          id: `browser.permission.capability.gyroscope`,
          defaultMessage: `Use your gyroscope`,
          description: `Requested website action shown as a standalone list item: Use your gyroscope`,
        },
        magnetometer: {
          id: `browser.permission.capability.magnetometer`,
          defaultMessage: `Use your magnetometer`,
          description: `Requested website action shown as a standalone list item: Use your magnetometer`,
        },
        "ambient-light-sensor": {
          id: `browser.permission.capability.ambient-light-sensor`,
          defaultMessage: `Use your ambient light sensor`,
          description: `Requested website action shown as a standalone list item: Use your ambient light sensor`,
        },
        "payment-handler": {
          id: `browser.permission.capability.payment-handler`,
          defaultMessage: `Handle payments`,
          description: `Requested website action shown as a standalone list item: Handle payments`,
        },
        nfc: {
          id: `browser.permission.capability.nfc`,
          defaultMessage: `Use your NFC devices`,
          description: `Requested website action shown as a standalone list item: Use your NFC devices`,
        },
        "display-capture": {
          id: `browser.permission.capability.display-capture`,
          defaultMessage: `Capture your screen`,
          description: `Requested website action shown as a standalone list item: Capture your screen`,
        },
        "background-sync": {
          id: `browser.permission.capability.background-sync`,
          defaultMessage: `Sync data in the background`,
          description: `Requested website action shown as a standalone list item: Sync data in the background`,
        },
        "periodic-background-sync": {
          id: `browser.permission.capability.periodic-background-sync`,
          defaultMessage: `Periodically sync data in the background`,
          description: `Requested website action shown as a standalone list item: Periodically sync data in the background`,
        },
        push: {
          id: `browser.permission.capability.push`,
          defaultMessage: `Receive push messages`,
          description: `Requested website action shown as a standalone list item: Receive push messages`,
        },
        "screen-wake-lock": {
          id: `browser.permission.capability.screen-wake-lock`,
          defaultMessage: `Keep the screen awake`,
          description: `Capability requested by a website in its native consent prompt: Keep the screen awake`,
        },
      })));
  }))();
}
function bt(e) {
  let t = (0, At.c)(100),
    { prompt: n, browserHost: r, inAddressBar: i } = e,
    a = i !== void 0 && i,
    o = j(),
    s = (0, J.useId)(),
    c = (0, J.useId)(),
    l = (0, J.useRef)(1 / 0),
    [d, f] = (0, J.useState)(n.presentation === `normal`),
    [p, m] = (0, J.useState)(n.geolocation?.initialAccuracy),
    [h, g] = (0, J.useState)(null),
    _ = h != null,
    [y, S] = (0, J.useState)(!1),
    C = a ? lt : b,
    w;
  t[0] !== o || t[1] !== n.requestingOrigin
    ? ((w = o.formatMessage(
        {
          id: `browser.permission.openForSite`,
          defaultMessage: `Website permission request from {site}`,
          description: `Accessible label for the address bar indicator, identifying the site requesting website permission`,
        },
        { site: n.requestingOrigin },
      )),
      (t[0] = o),
      (t[1] = n.requestingOrigin),
      (t[2] = w))
    : (w = t[2]);
  let T = w,
    E =
      n.variant === `previously-granted` ||
      n.variant === `previously-denied` ||
      n.variant === `administrator-granted` ||
      n.variant === `administrator-denied`
        ? [`dismiss`, `allow`, `allow-this-time`, `deny`]
        : [`allow`, `allow-this-time`, `deny`],
    D;
  t[3] !== n.browserTabId ||
  t[4] !== n.conversationId ||
  t[5] !== n.id ||
  t[6] !== n.mountGeneration
    ? ((D = {
        id: n.id,
        browserTabId: n.browserTabId,
        conversationId: n.conversationId,
        mountGeneration: n.mountGeneration,
      }),
      (t[3] = n.browserTabId),
      (t[4] = n.conversationId),
      (t[5] = n.id),
      (t[6] = n.mountGeneration),
      (t[7] = D))
    : (D = t[7]);
  let O = D,
    k;
  t[8] !== r || t[9] !== _ || t[10] !== O
    ? ((k = async (e) => {
        if (!_) {
          if (e === `settings` || e.action !== `dismiss`) {
            let e = performance.now(),
              t = e < l.current;
            if (((l.current = e + jt), t)) return;
          }
          (g(e === `settings` ? e : e.action), S(!1));
          try {
            S(
              e === `settings`
                ? !(await r.openPermissionSystemSettings(O))
                : !(await r.respondToPermissionPrompt(O, e)),
            );
          } catch {
            S(!0);
          }
          g(null);
        }
      }),
      (t[8] = r),
      (t[9] = _),
      (t[10] = O),
      (t[11] = k))
    : (k = t[11]);
  let A = k,
    M;
  t[12] !== n.availableActions || t[13] !== A
    ? ((M = () => {
        n.availableActions.includes(`dismiss`) && A({ action: `dismiss` });
      }),
      (t[12] = n.availableActions),
      (t[13] = A),
      (t[14] = M))
    : (M = t[14]);
  let N = M,
    P,
    F;
  (t[15] === d
    ? ((P = t[16]), (F = t[17]))
    : ((P = () => {
        if (d)
          return ve.subscribe(`electron-window-focus-changed`, (e) => {
            let { isFocused: t } = e;
            l.current = t ? performance.now() + jt : 1 / 0;
          });
      }),
      (F = [d]),
      (t[15] = d),
      (t[16] = P),
      (t[17] = F)),
    (0, J.useEffect)(P, F));
  let I = je,
    L;
  t[18] === N
    ? (L = t[19])
    : ((L = (e) => {
        e ? f(!0) : N();
      }),
      (t[18] = N),
      (t[19] = L));
  let z =
      n.permissions.length === 1 ? (pt[n.permissions[0].name]?.[16] ?? ce) : ce,
    B;
  t[20] === z
    ? (B = t[21])
    : ((B = (0, Y.jsx)(v, { className: `shrink-0`, asset: z })),
      (t[20] = z),
      (t[21] = B));
  let V;
  t[22] !== C || t[23] !== B || t[24] !== T
    ? ((V = (0, Y.jsx)(C, {
        "aria-label": T,
        color: `ghostSecondary`,
        size: `compact`,
        "data-browser-sidebar-skip-address-commit": `true`,
        onPointerDown: Ot,
        onClick: Dt,
        children: B,
      })),
      (t[22] = C),
      (t[23] = B),
      (t[24] = T),
      (t[25] = V))
    : (V = t[25]);
  let te;
  t[26] !== d || t[27] !== V || t[28] !== T
    ? ((te = (0, Y.jsx)(R, {
        asChild: !0,
        children: (0, Y.jsx)(ee, {
          tooltipContent: T,
          side: `bottom`,
          cloneCustomTrigger: !0,
          triggerPopupOpen: d,
          children: V,
        }),
      })),
      (t[26] = d),
      (t[27] = V),
      (t[28] = T),
      (t[29] = te))
    : (te = t[29]);
  let H = De,
    U = Et,
    ne = Tt,
    re;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (e) => {
        (e.preventDefault(), (l.current = performance.now() + jt));
      }),
      (t[30] = re))
    : (re = t[30]);
  let W = wt,
    ie = Ct,
    ae = X[n.variant],
    G;
  if (t[31] !== n.requestingOrigin) {
    let e;
    (t[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = /^https:\/\//), (t[33] = e))
      : (e = t[33]),
      (G = n.requestingOrigin.replace(e, ``)),
      (t[31] = n.requestingOrigin),
      (t[32] = G));
  } else G = t[32];
  let oe;
  t[34] === G
    ? (oe = t[35])
    : ((oe = {
        site: (0, Y.jsx)(`bdi`, {
          className: `break-all select-text`,
          children: G,
        }),
      }),
      (t[34] = G),
      (t[35] = oe));
  let ue;
  t[36] !== ae || t[37] !== oe
    ? ((ue = (0, Y.jsx)(x, { ...ae, values: oe })),
      (t[36] = ae),
      (t[37] = oe),
      (t[38] = ue))
    : (ue = t[38]);
  let de;
  t[39] !== ue || t[40] !== s
    ? ((de = (0, Y.jsx)(le, { id: s, children: ue })),
      (t[39] = ue),
      (t[40] = s),
      (t[41] = de))
    : (de = t[41]);
  let fe;
  t[42] !== N || t[43] !== o || t[44] !== _ || t[45] !== n.availableActions
    ? ((fe = n.availableActions.includes(`dismiss`)
        ? (0, Y.jsx)(b, {
            "aria-label": o.formatMessage({
              id: `browser.permission.close`,
              defaultMessage: `Close permission request`,
              description: `Closes website consent without saving a denial`,
            }),
            color: `ghostSecondary`,
            size: `compact`,
            disabled: _,
            onClick: N,
            children: (0, Y.jsx)(se, {}),
          })
        : null),
      (t[42] = N),
      (t[43] = o),
      (t[44] = _),
      (t[45] = n.availableActions),
      (t[46] = fe))
    : (fe = t[46]);
  let pe;
  t[47] !== de || t[48] !== fe
    ? ((pe = (0, Y.jsxs)(`div`, {
        className: `flex items-start justify-between gap-2`,
        children: [de, fe],
      })),
      (t[47] = de),
      (t[48] = fe),
      (t[49] = pe))
    : (pe = t[49]);
  let K;
  t[50] !== n.embeddingOrigin || t[51] !== n.requestingOrigin
    ? ((K =
        n.embeddingOrigin === n.requestingOrigin
          ? null
          : (0, Y.jsx)(x, {
              id: `browser.permission.embeddedIn`,
              defaultMessage: `Embedded in {origin}`,
              description: `Identifies the top-level site embedding the website requesting permission`,
              values: {
                origin: (0, Y.jsx)(`bdi`, {
                  className: `break-all select-text`,
                  children: n.embeddingOrigin.replace(/^https:\/\//, ``),
                }),
              },
            })),
      (t[50] = n.embeddingOrigin),
      (t[51] = n.requestingOrigin),
      (t[52] = K))
    : (K = t[52]);
  let me;
  t[53] === n.permissions
    ? (me = t[54])
    : ((me = (0, Y.jsx)(ht, { permissions: n.permissions })),
      (t[53] = n.permissions),
      (t[54] = me));
  let he;
  t[55] !== c || t[56] !== me
    ? ((he = (0, Y.jsx)(`div`, { id: c, children: me })),
      (t[55] = c),
      (t[56] = me),
      (t[57] = he))
    : (he = t[57]);
  let ge;
  t[58] === n.variant
    ? (ge = t[59])
    : ((ge = n.variant === `os-prompt` ? (0, Y.jsx)(u, {}) : null),
      (t[58] = n.variant),
      (t[59] = ge));
  let _e;
  t[60] !== p ||
  t[61] !== o ||
  t[62] !== _ ||
  t[63] !== n.availableActions ||
  t[64] !== n.geolocation
    ? ((_e =
        n.geolocation != null && n.availableActions.some(St)
          ? (0, Y.jsx)(at, {
              value: p,
              onChange: m,
              disabled: _,
              "aria-label": o.formatMessage({
                id: `browser.permission.accuracy`,
                defaultMessage: `Location accuracy`,
                description: `Accessible name for the offered geolocation accuracy choices`,
              }),
              children: n.geolocation.availableAccuracies.map(xt),
            })
          : null),
      (t[60] = p),
      (t[61] = o),
      (t[62] = _),
      (t[63] = n.availableActions),
      (t[64] = n.geolocation),
      (t[65] = _e))
    : (_e = t[65]);
  let ye;
  t[66] === y
    ? (ye = t[67])
    : ((ye = y
        ? (0, Y.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-danger`,
            children: (0, Y.jsx)(x, {
              id: `browser.permission.error`,
              defaultMessage: `Couldn’t send your choice. Try again`,
              description: `Error after a website consent response fails to reach the host`,
            }),
          })
        : null),
      (t[66] = y),
      (t[67] = ye));
  let be = E.filter((e) => n.availableActions.includes(e)).map((e) =>
      (0, Y.jsx)(
        b,
        {
          color: `secondary`,
          size: `dialog`,
          disabled: _,
          loading: h === e,
          onClick: () =>
            void A(
              e === `allow` || e === `allow-this-time`
                ? { action: e, geolocationAccuracy: p }
                : { action: e },
            ),
          children: (0, Y.jsx)(x, { ...kt(n, e) }),
        },
        e,
      ),
    ),
    xe;
  t[68] !== _ || t[69] !== h || t[70] !== n.variant || t[71] !== A
    ? ((xe =
        n.variant === `os-system-settings`
          ? (0, Y.jsx)(b, {
              color: `secondary`,
              size: `dialog`,
              disabled: _,
              loading: h === `settings`,
              onClick: () => void A(`settings`),
              children: (0, Y.jsx)(x, {
                id: `browser.permission.settings`,
                defaultMessage: `Open system settings`,
                description: `Action to open the operating system permission settings through the native browser helper`,
              }),
            })
          : null),
      (t[68] = _),
      (t[69] = h),
      (t[70] = n.variant),
      (t[71] = A),
      (t[72] = xe))
    : (xe = t[72]);
  let Se;
  t[73] !== be || t[74] !== xe
    ? ((Se = (0, Y.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [be, xe],
      })),
      (t[73] = be),
      (t[74] = xe),
      (t[75] = Se))
    : (Se = t[75]);
  let Ce;
  t[76] !== pe ||
  t[77] !== K ||
  t[78] !== he ||
  t[79] !== ge ||
  t[80] !== _e ||
  t[81] !== ye ||
  t[82] !== Se
    ? ((Ce = (0, Y.jsxs)(`div`, {
        className: `flex flex-col gap-3 p-3`,
        children: [pe, K, he, ge, _e, ye, Se],
      })),
      (t[76] = pe),
      (t[77] = K),
      (t[78] = he),
      (t[79] = ge),
      (t[80] = _e),
      (t[81] = ye),
      (t[82] = Se),
      (t[83] = Ce))
    : (Ce = t[83]);
  let we;
  t[84] !== H ||
  t[85] !== c ||
  t[86] !== U ||
  t[87] !== ne ||
  t[88] !== re ||
  t[89] !== W ||
  t[90] !== ie ||
  t[91] !== Ce ||
  t[92] !== s
    ? ((we = (0, Y.jsx)(H, {
        "aria-labelledby": s,
        "aria-describedby": c,
        className: `select-none no-drag`,
        opaque: !0,
        onClick: U,
        onCloseAutoFocus: ne,
        onOpenAutoFocus: re,
        onInteractOutside: W,
        onKeyDown: ie,
        children: Ce,
      })),
      (t[84] = H),
      (t[85] = c),
      (t[86] = U),
      (t[87] = ne),
      (t[88] = re),
      (t[89] = W),
      (t[90] = ie),
      (t[91] = Ce),
      (t[92] = s),
      (t[93] = we))
    : (we = t[93]);
  let Te;
  return (
    t[94] !== I || t[95] !== d || t[96] !== te || t[97] !== we || t[98] !== L
      ? ((Te = (0, Y.jsxs)(I, {
          open: d,
          onOpenChange: L,
          children: [te, we],
        })),
        (t[94] = I),
        (t[95] = d),
        (t[96] = te),
        (t[97] = we),
        (t[98] = L),
        (t[99] = Te))
      : (Te = t[99]),
    Te
  );
}
function xt(e) {
  return (0, Y.jsx)(
    at.Item,
    { value: e, children: (0, Y.jsx)(x, { ...X[e] }) },
    e,
  );
}
function St(e) {
  return e === `allow` || e === `allow-this-time`;
}
function Ct(e) {
  e.repeat && (e.key === `Enter` || e.key === ` `) && e.preventDefault();
}
function wt(e) {
  return e.preventDefault();
}
function Tt(e) {
  return e.preventDefault();
}
function Et(e) {
  return e.stopPropagation();
}
function Dt(e) {
  return e.stopPropagation();
}
function Ot(e) {
  return e.stopPropagation();
}
function kt(e, t) {
  if (t === `dismiss`)
    return e.variant === `previously-granted`
      ? X.continueAllowing
      : e.variant === `previously-denied`
        ? X.continueNotAllowing
        : X.ok;
  if (t === `deny` && e.variant === `previously-granted`) return X.stopAllowing;
  if (e.availableActions.includes(`allow-this-time`)) {
    if (t === `allow`) return X.allowWhileVisiting;
    if (t === `deny`) return X.neverAllow;
  }
  return t === `deny` && e.variant === `ask` ? X.block : X[t];
}
var At, J, Y, jt, X;
function Mt() {
  return (Mt = e(() => {
    ((At = ke()),
      ct(),
      ge(),
      (J = U()),
      w(),
      T(),
      A(),
      Be(),
      be(),
      m(),
      O(),
      Me(),
      ft(),
      yt(),
      mt(),
      (Y = W()),
      (jt = 500),
      (X = o({
        ask: {
          id: `browser.permission.askSite`,
          defaultMessage: `{site} wants to`,
          description: `Permission prompt heading naming the requesting site before the list of capabilities`,
        },
        "previously-granted": {
          id: `browser.permission.previouslyGrantedSite`,
          defaultMessage: `You previously allowed {site} to`,
          description: `Explains the native previously granted permission variant`,
        },
        "previously-denied": {
          id: `browser.permission.previouslyDeniedSite`,
          defaultMessage: `You previously blocked these permissions for {site}`,
          description: `Explains the native previously denied permission variant`,
        },
        "administrator-granted": {
          id: `browser.permission.administratorGrantedSite`,
          defaultMessage: `Your administrator allows {site} to`,
          description: `Explains a website permission granted by administrator policy`,
        },
        "administrator-denied": {
          id: `browser.permission.administratorDeniedSite`,
          defaultMessage: `Your administrator blocks these permissions for {site}`,
          description: `Explains a website permission denied by administrator policy`,
        },
        "os-prompt": {
          id: `browser.permission.osPromptSite`,
          defaultMessage: `Continue in the system permission dialog to let {site}`,
          description: `Explains that the native browser has started an operating system permission dialog`,
        },
        "os-system-settings": {
          id: `browser.permission.osSettingsSite`,
          defaultMessage: `Your system settings block these permissions for {site}`,
          description: `Explains the operating system permission restriction`,
        },
        allow: {
          id: `browser.permission.allow`,
          defaultMessage: `Allow`,
          description: `Saves a website permission grant`,
        },
        "allow-this-time": {
          id: `browser.permission.allowThisTime`,
          defaultMessage: `Allow this time`,
          description: `Grants temporary website permission using the browser's lifetime rules`,
        },
        deny: {
          id: `browser.permission.deny`,
          defaultMessage: `Don’t allow`,
          description: `Saves a website permission denial`,
        },
        block: {
          id: `browser.permission.block`,
          defaultMessage: `Block`,
          description: `Saves a website permission denial in a two-choice permission prompt`,
        },
        allowWhileVisiting: {
          id: `browser.permission.allowWhileVisiting`,
          defaultMessage: `Allow while visiting the site`,
          description: `Saves a website permission grant rather than granting it only this time`,
        },
        neverAllow: {
          id: `browser.permission.neverAllow`,
          defaultMessage: `Never allow`,
          description: `Saves a website permission denial when temporary grants are also offered`,
        },
        continueAllowing: {
          id: `browser.permission.continueAllowing`,
          defaultMessage: `Continue allowing`,
          description: `Acknowledges an existing website permission grant without changing it`,
        },
        stopAllowing: {
          id: `browser.permission.stopAllowing`,
          defaultMessage: `Stop allowing`,
          description: `Revokes an existing website permission grant`,
        },
        continueNotAllowing: {
          id: `browser.permission.continueNotAllowing`,
          defaultMessage: `Continue not allowing`,
          description: `Acknowledges an existing website permission denial without changing it`,
        },
        ok: {
          id: `browser.permission.acknowledge`,
          defaultMessage: `OK`,
          description: `Acknowledges a website permission controlled by administrator policy`,
        },
        approximate: {
          id: `browser.permission.approximate`,
          defaultMessage: `Approximate location`,
          description: `Choice to share approximate location with the requesting website`,
        },
        precise: {
          id: `browser.permission.precise`,
          defaultMessage: `Precise location`,
          description: `Choice to share precise location with the requesting website`,
        },
      })));
  }))();
}
function Nt(e) {
  let t = (0, Ft.c)(27),
    {
      floating: n,
      browserTabId: r,
      conversationId: i,
      currentUrl: a,
      isAddressEditing: o,
      isOpen: s,
      onOpenChange: c,
      openSiteInfo: l,
      renderPermissionPrompt: u,
      securityState: d,
      shouldAnimateAddressExpansion: p,
    } = e,
    m = n !== void 0 && n,
    h = j(),
    g;
  t[0] === h
    ? (g = t[1])
    : ((g = h.formatMessage({
        id: `thread.browser.viewSiteInformation`,
        defaultMessage: `View site information`,
        description: `Accessible label for the browser address bar button that opens current-site permissions and settings`,
      })),
      (t[0] = h),
      (t[1] = g));
  let _ = g,
    y;
  t[2] === h
    ? (y = t[3])
    : ((y = h.formatMessage({
        id: `thread.browser.notSecureSiteInformation`,
        defaultMessage: `Not secure, view site information`,
        description: `Accessible label for the browser address bar button when the current HTTPS page has a certificate error.`,
      })),
      (t[2] = h),
      (t[3] = y));
  let b = y,
    S = d === `certificate-error`,
    C;
  t[4] === a ? (C = t[5]) : ((C = D(a)), (t[4] = a), (t[5] = C));
  let w = C != null,
    T = w && S,
    E = S ? b : _,
    O = `w-7`;
  o || (m && !w) ? (O = `w-0`) : T && (O = `w-[104px]`);
  let k = p
      ? `transition-[width] duration-basic motion-reduce:transition-none`
      : `transition-none`,
    A;
  t[6] !== O || t[7] !== k
    ? ((A = f(`flex h-7 shrink-0 items-center overflow-hidden`, k, O)),
      (t[6] = O),
      (t[7] = k),
      (t[8] = A))
    : (A = t[8]);
  let M = A,
    N = Pt,
    P;
  t[9] !== r ||
  t[10] !== i ||
  t[11] !== a ||
  t[12] !== m ||
  t[13] !== s ||
  t[14] !== E ||
  t[15] !== c ||
  t[16] !== l ||
  t[17] !== w ||
  t[18] !== T
    ? ((P = w
        ? (0, Z.jsx)(ee, {
            tooltipContent: E,
            side: `bottom`,
            children: (0, Z.jsx)(lt, {
              floating: m,
              type: `button`,
              "data-browser-sidebar-skip-address-commit": `true`,
              "aria-label": E,
              "aria-expanded": s,
              "aria-haspopup": `dialog`,
              onPointerDown: N,
              onMouseDown: N,
              onClick: (e) => {
                if ((e.stopPropagation(), l == null)) return;
                let t = e.currentTarget.getBoundingClientRect();
                (c(!0),
                  l({
                    anchorBounds: {
                      height: t.height,
                      width: t.width,
                      x: t.x,
                      y: t.y,
                    },
                    browserTabId: r,
                    conversationId: i,
                    siteUrl: a,
                  }).then(
                    (e) => {
                      e || c(!1);
                    },
                    () => c(!1),
                  ));
              },
              securityWarning: T,
              children: T
                ? (0, Z.jsxs)(Z.Fragment, {
                    children: [
                      (0, Z.jsx)(v, {
                        className: `shrink-0`,
                        "aria-hidden": !1,
                        asset: Le,
                      }),
                      (0, Z.jsx)(`span`, {
                        className: `min-w-0 truncate`,
                        children: (0, Z.jsx)(x, {
                          id: `thread.browser.notSecure`,
                          defaultMessage: `Not secure`,
                          description: `Security status text shown in the browser address bar when the current HTTPS page has a certificate error.`,
                        }),
                      }),
                    ],
                  })
                : (0, Z.jsx)(v, {
                    className: f(
                      s
                        ? `opacity-100`
                        : `delay-0 opacity-0 transition-opacity duration-0 group-hover/address-bar:opacity-100 group-focus-within/address-bar:delay-0 group-focus-within/address-bar:opacity-100 motion-reduce:transition-none`,
                    ),
                    "aria-hidden": !1,
                    asset: Ne,
                  }),
            }),
          })
        : null),
      (t[9] = r),
      (t[10] = i),
      (t[11] = a),
      (t[12] = m),
      (t[13] = s),
      (t[14] = E),
      (t[15] = c),
      (t[16] = l),
      (t[17] = w),
      (t[18] = T),
      (t[19] = P))
    : (P = t[19]);
  let F = P,
    I;
  t[20] !== u || t[21] !== F
    ? ((I = u == null ? F : u(F)), (t[20] = u), (t[21] = F), (t[22] = I))
    : (I = t[22]);
  let L;
  return (
    t[23] !== o || t[24] !== M || t[25] !== I
      ? ((L = (0, Z.jsx)(`div`, { className: M, inert: o, children: I })),
        (t[23] = o),
        (t[24] = M),
        (t[25] = I),
        (t[26] = L))
      : (L = t[26]),
    L
  );
}
function Pt(e) {
  (e.preventDefault(), e.stopPropagation());
}
var Ft, Z;
function It() {
  return (It = e(() => {
    ((Ft = ke()), ie(), he(), N(), Re(), w(), A(), O(), ft(), (Z = W()));
  }))();
}
function Lt(e) {
  let t = (0, zt.c)(37),
    {
      address: n,
      backLabel: r,
      canGoBack: i,
      canGoForward: a,
      forwardLabel: o,
      isLoading: s,
      onBack: c,
      onForward: l,
      onReload: u,
      onToolbarPointerDown: d,
      reloadDisabled: p,
      reloadLabel: m,
      toolbarAriaHidden: h,
      toolbarClassName: g,
      toolbarRef: _,
      trailing: y,
    } = e,
    x;
  t[0] !== r ||
  t[1] !== i ||
  t[2] !== a ||
  t[3] !== o ||
  t[4] !== c ||
  t[5] !== l
    ? ((x = (0, Q.jsx)(Q.Fragment, {
        children: (0, Q.jsx)(Ge, {
          backLabel: r,
          canGoBack: i,
          canGoForward: a,
          color: `ghostActive`,
          forwardLabel: o,
          onBack: c,
          onForward: l,
        }),
      })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o),
      (t[4] = c),
      (t[5] = l),
      (t[6] = x))
    : (x = t[6]);
  let S = p ? `ghost` : `ghostActive`,
    C;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, Q.jsx)(v, { "aria-hidden": !1, asset: E })), (t[7] = C))
    : (C = t[7]);
  let w;
  t[8] !== u || t[9] !== p || t[10] !== m || t[11] !== S
    ? ((w = (0, Q.jsx)(b, {
        "aria-label": m,
        color: S,
        disabled: p,
        onClick: u,
        size: `toolbar`,
        uniform: !0,
        children: C,
      })),
      (t[8] = u),
      (t[9] = p),
      (t[10] = m),
      (t[11] = S),
      (t[12] = w))
    : (w = t[12]);
  let T;
  t[13] !== m || t[14] !== w
    ? ((T = (0, Q.jsx)(ee, { tooltipContent: m, side: `bottom`, children: w })),
      (t[13] = m),
      (t[14] = w),
      (t[15] = T))
    : (T = t[15]);
  let D;
  t[16] !== x || t[17] !== T
    ? ((D = (0, Q.jsxs)(`div`, {
        className: `flex items-center gap-px`,
        children: [x, T],
      })),
      (t[16] = x),
      (t[17] = T),
      (t[18] = D))
    : (D = t[18]);
  let O;
  t[19] === y
    ? (O = t[20])
    : ((O = (0, Q.jsx)(`div`, {
        className: `flex items-center justify-end gap-1.5`,
        children: y,
      })),
      (t[19] = y),
      (t[20] = O));
  let k;
  t[21] !== n ||
  t[22] !== d ||
  t[23] !== D ||
  t[24] !== O ||
  t[25] !== h ||
  t[26] !== g ||
  t[27] !== _
    ? ((k = (0, Q.jsxs)(qe, {
        ref: _,
        "aria-hidden": h,
        className: g,
        "data-browser-sidebar-toolbar": `true`,
        onPointerDown: d,
        children: [D, n, O],
      })),
      (t[21] = n),
      (t[22] = d),
      (t[23] = D),
      (t[24] = O),
      (t[25] = h),
      (t[26] = g),
      (t[27] = _),
      (t[28] = k))
    : (k = t[28]);
  let A = s ? `opacity-100` : `opacity-0`,
    j;
  t[29] === A
    ? (j = t[30])
    : ((j = f(
        `pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden transition-opacity`,
        A,
      )),
      (t[29] = A),
      (t[30] = j));
  let M;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Q.jsx)(`div`, {
        className: `h-full w-full animate-pulse bg-info-soft`,
      })),
      (t[31] = M))
    : (M = t[31]);
  let N;
  t[32] === j
    ? (N = t[33])
    : ((N = (0, Q.jsx)(`div`, {
        "aria-hidden": !0,
        className: j,
        children: M,
      })),
      (t[32] = j),
      (t[33] = N));
  let P;
  return (
    t[34] !== N || t[35] !== k
      ? ((P = (0, Q.jsxs)(Q.Fragment, { children: [k, N] })),
        (t[34] = N),
        (t[35] = k),
        (t[36] = P))
      : (P = t[36]),
    P
  );
}
function Rt(e) {
  let t = (0, zt.c)(37),
    {
      addressBarRef: n,
      addressContainerRef: r,
      addressContentsRef: i,
      browserTabId: a,
      certificateErrorAddressParts: o,
      conversationId: s,
      currentUrl: c,
      externalOpen: l,
      hasAddress: u,
      input: d,
      isAddressEditing: p,
      isSiteInfoOpen: m,
      onAddressBlurCapture: h,
      onAddressClick: g,
      onAddressContextMenu: _,
      onAddressFocusCapture: v,
      onSiteInfoOpenChange: y,
      openSiteInfo: b,
      renderPermissionPrompt: x,
      securityState: S,
      shouldAnimateAddressExpansion: C,
      siteTools: w,
    } = e,
    T;
  t[0] !== p || t[1] !== m
    ? ((T = f(
        `group/address-bar flex h-[28px] min-w-0 w-full items-center overflow-hidden rounded-[10px] transition-[background-color,box-shadow] duration-basic ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-colors`,
        p
          ? `bg-primary-ghost-hover ring-1 ring-inset ring-border`
          : f(
              `cursor-text focus-within:bg-primary-ghost-hover focus-within:ring-1 focus-within:ring-inset focus-within:ring-border`,
              m
                ? `bg-primary-ghost-hover`
                : `bg-transparent hover:bg-primary-ghost-hover`,
            ),
      )),
      (t[0] = p),
      (t[1] = m),
      (t[2] = T))
    : (T = t[2]);
  let E;
  t[3] !== a ||
  t[4] !== s ||
  t[5] !== c ||
  t[6] !== p ||
  t[7] !== m ||
  t[8] !== y ||
  t[9] !== b ||
  t[10] !== x ||
  t[11] !== S ||
  t[12] !== C
    ? ((E = (0, Q.jsx)(Nt, {
        browserTabId: a,
        conversationId: s,
        currentUrl: c,
        isAddressEditing: p,
        isOpen: m,
        onOpenChange: y,
        openSiteInfo: b,
        renderPermissionPrompt: x,
        securityState: S,
        shouldAnimateAddressExpansion: C,
      })),
      (t[3] = a),
      (t[4] = s),
      (t[5] = c),
      (t[6] = p),
      (t[7] = m),
      (t[8] = y),
      (t[9] = b),
      (t[10] = x),
      (t[11] = S),
      (t[12] = C),
      (t[13] = E))
    : (E = t[13]);
  let D;
  t[14] !== o || t[15] !== u
    ? ((D =
        o == null
          ? null
          : (0, Q.jsx)(`div`, {
              "aria-hidden": `true`,
              className: f(
                `pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden px-2 text-sm leading-[18px] whitespace-nowrap`,
                u && Bt,
              ),
              children: (0, Q.jsxs)(`span`, {
                className: `max-w-full min-w-0 truncate text-center text-default`,
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `text-danger line-through`,
                    children: o.scheme,
                  }),
                  (0, Q.jsx)(`span`, { children: o.rest }),
                ],
              }),
            })),
      (t[14] = o),
      (t[15] = u),
      (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] !== d || t[18] !== w || t[19] !== D
    ? ((O = (0, Q.jsxs)(`div`, {
        className: `relative h-full min-w-0 flex-1`,
        children: [D, w, d],
      })),
      (t[17] = d),
      (t[18] = w),
      (t[19] = D),
      (t[20] = O))
    : (O = t[20]);
  let k;
  t[21] !== i ||
  t[22] !== l ||
  t[23] !== g ||
  t[24] !== _ ||
  t[25] !== T ||
  t[26] !== E ||
  t[27] !== O
    ? ((k = (0, Q.jsxs)(`div`, {
        ref: i,
        className: T,
        role: `presentation`,
        onClick: g,
        onContextMenu: _,
        children: [E, O, l],
      })),
      (t[21] = i),
      (t[22] = l),
      (t[23] = g),
      (t[24] = _),
      (t[25] = T),
      (t[26] = E),
      (t[27] = O),
      (t[28] = k))
    : (k = t[28]);
  let A;
  t[29] !== n || t[30] !== k
    ? ((A = (0, Q.jsx)(`div`, {
        ref: n,
        className: `relative w-full max-w-[770px]`,
        children: k,
      })),
      (t[29] = n),
      (t[30] = k),
      (t[31] = A))
    : (A = t[31]);
  let j;
  return (
    t[32] !== r || t[33] !== h || t[34] !== v || t[35] !== A
      ? ((j = (0, Q.jsx)(`div`, {
          ref: r,
          className: `flex min-w-0 flex-1 items-center justify-center px-1 no-drag`,
          onFocusCapture: v,
          onBlurCapture: h,
          children: A,
        })),
        (t[32] = r),
        (t[33] = h),
        (t[34] = v),
        (t[35] = A),
        (t[36] = j))
      : (j = t[36]),
    j
  );
}
var zt, Q, Bt;
function Vt() {
  return (Vt = e(() => {
    ((zt = ke()),
      d(),
      N(),
      We(),
      T(),
      A(),
      Ke(),
      O(),
      It(),
      (Q = W()),
      (Bt = `[-webkit-mask-image:linear-gradient(to_right,black_calc(100%_-_16px),transparent)] [mask-image:linear-gradient(to_right,black_calc(100%_-_16px),transparent)]`));
  }))();
}
var Ht, Ut, Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    ((Ht = `_leading_q37cr_2`),
      (Ut = `_address_q37cr_2`),
      (Wt = `_addressText_q37cr_2`),
      (Gt = { leading: Ht, address: Ut, addressText: Wt }));
  }))();
}
function qt(e) {
  let t = (0, nn.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ floating: r, ...n } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = r !== void 0 && r,
    a;
  return (
    t[3] !== i || t[4] !== n
      ? ((a = i ? (0, $.jsx)(Yt, { ...n }) : (0, $.jsx)(Lt, { ...n })),
        (t[3] = i),
        (t[4] = n),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
function Jt(e) {
  let t = (0, nn.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ floating: r, ...n } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = r !== void 0 && r,
    a;
  return (
    t[3] !== i || t[4] !== n
      ? ((a = i ? (0, $.jsx)(Qt, { ...n }) : (0, $.jsx)(Rt, { ...n })),
        (t[3] = i),
        (t[4] = n),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
function Yt(e) {
  let t = (0, nn.c)(51),
    {
      address: n,
      annotationButton: r,
      backLabel: i,
      canGoBack: a,
      canGoForward: o,
      forwardLabel: s,
      isLoading: c,
      onBack: l,
      onForward: u,
      onReload: d,
      onToolbarPointerDown: p,
      reloadDisabled: m,
      reloadLabel: h,
      toolbarAriaHidden: g,
      toolbarClassName: _,
      toolbarRef: y,
      trailing: x,
    } = e,
    S = j(),
    C;
  t[0] === _
    ? (C = t[1])
    : ((C = f(
        `@container/browser-toolbar flex h-12 min-w-0 items-center gap-1.5 px-2 py-2 text-default select-none`,
        _,
      )),
      (t[0] = _),
      (t[1] = C));
  let w;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = f(
        Gt.leading,
        `flex w-max shrink-0 items-center gap-1.5 @3xl/browser-toolbar:grid @3xl/browser-toolbar:min-w-min @3xl/browser-toolbar:auto-cols-[minmax(auto,max-content)] @3xl/browser-toolbar:grid-flow-col`,
      )),
      (t[2] = w))
    : (w = t[2]);
  let T;
  t[3] === S
    ? (T = t[4])
    : ((T = S.formatMessage({
        id: `browserToolbar.navigation`,
        defaultMessage: `Navigation`,
        description: `Accessible label for browser back, forward, and reload controls`,
      })),
      (t[3] = S),
      (t[4] = T));
  let D;
  t[5] !== i ||
  t[6] !== a ||
  t[7] !== o ||
  t[8] !== s ||
  t[9] !== l ||
  t[10] !== u
    ? ((D = (0, $.jsx)(Ge, {
        backLabel: i,
        canGoBack: a,
        canGoForward: o,
        color: `ghostActive`,
        forwardLabel: s,
        onBack: l,
        onForward: u,
        radius: `full`,
      })),
      (t[5] = i),
      (t[6] = a),
      (t[7] = o),
      (t[8] = s),
      (t[9] = l),
      (t[10] = u),
      (t[11] = D))
    : (D = t[11]);
  let O;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, $.jsx)(te, {})), (t[12] = O))
    : (O = t[12]);
  let k;
  t[13] === D
    ? (k = t[14])
    : ((k = (0, $.jsxs)($.Fragment, { children: [D, O] })),
      (t[13] = D),
      (t[14] = k));
  let A = m ? `ghost` : `ghostActive`,
    M;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, $.jsx)(v, { "aria-hidden": !1, asset: E })), (t[15] = M))
    : (M = t[15]);
  let N;
  t[16] !== d || t[17] !== m || t[18] !== h || t[19] !== A
    ? ((N = (0, $.jsx)(b, {
        "aria-label": h,
        color: A,
        disabled: m,
        onClick: d,
        radius: `full`,
        size: `toolbar`,
        uniform: !0,
        children: M,
      })),
      (t[16] = d),
      (t[17] = m),
      (t[18] = h),
      (t[19] = A),
      (t[20] = N))
    : (N = t[20]);
  let P;
  t[21] !== h || t[22] !== N
    ? ((P = (0, $.jsx)(ee, { tooltipContent: h, side: `bottom`, children: N })),
      (t[21] = h),
      (t[22] = N),
      (t[23] = P))
    : (P = t[23]);
  let F;
  t[24] !== P || t[25] !== T || t[26] !== k
    ? ((F = (0, $.jsxs)(Se, { label: T, variant: `joined`, children: [k, P] })),
      (t[24] = P),
      (t[25] = T),
      (t[26] = k),
      (t[27] = F))
    : (F = t[27]);
  let I;
  t[28] === r
    ? (I = t[29])
    : ((I = (0, $.jsx)(`div`, {
        className: `flex min-w-8 empty:hidden has-[>[aria-hidden=true]]:hidden @max-md/browser-toolbar:hidden`,
        children: r,
      })),
      (t[28] = r),
      (t[29] = I));
  let L;
  t[30] !== F || t[31] !== I
    ? ((L = (0, $.jsxs)(`div`, { ref: Zt, className: w, children: [F, I] })),
      (t[30] = F),
      (t[31] = I),
      (t[32] = L))
    : (L = t[32]);
  let R;
  t[33] === x
    ? (R = t[34])
    : ((R = (0, $.jsx)(`div`, {
        ref: Xt,
        className: `flex w-max shrink-0 items-center gap-1.5 justify-self-end`,
        children: x,
      })),
      (t[33] = x),
      (t[34] = R));
  let z;
  t[35] !== n ||
  t[36] !== p ||
  t[37] !== C ||
  t[38] !== L ||
  t[39] !== R ||
  t[40] !== g ||
  t[41] !== y
    ? ((z = (0, $.jsxs)(`div`, {
        ref: y,
        "aria-hidden": g,
        className: C,
        "data-viewer-density": `compact`,
        "data-browser-sidebar-toolbar": `true`,
        onPointerDown: p,
        children: [L, n, R],
      })),
      (t[35] = n),
      (t[36] = p),
      (t[37] = C),
      (t[38] = L),
      (t[39] = R),
      (t[40] = g),
      (t[41] = y),
      (t[42] = z))
    : (z = t[42]);
  let B = c ? `opacity-100` : `opacity-0`,
    V;
  t[43] === B
    ? (V = t[44])
    : ((V = f(
        `pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden transition-opacity`,
        B,
      )),
      (t[43] = B),
      (t[44] = V));
  let H;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, $.jsx)(`div`, {
        className: `h-full w-full animate-pulse bg-info-soft`,
      })),
      (t[45] = H))
    : (H = t[45]);
  let U;
  t[46] === V
    ? (U = t[47])
    : ((U = (0, $.jsx)(`div`, {
        "aria-hidden": !0,
        className: V,
        children: H,
      })),
      (t[46] = V),
      (t[47] = U));
  let ne;
  return (
    t[48] !== z || t[49] !== U
      ? ((ne = (0, $.jsxs)($.Fragment, { children: [z, U] })),
        (t[48] = z),
        (t[49] = U),
        (t[50] = ne))
      : (ne = t[50]),
    ne
  );
}
function Xt(e) {
  return tn(e, `--browser-trailing-width`);
}
function Zt(e) {
  return tn(e, `--browser-leading-width`);
}
function Qt(e) {
  let t = (0, nn.c)(45),
    {
      addressBarRef: n,
      addressContainerRef: r,
      addressContentsRef: i,
      browserTabId: a,
      certificateErrorAddressParts: o,
      conversationId: s,
      currentUrl: c,
      externalOpen: l,
      hasAddress: u,
      input: d,
      isAddressEditing: p,
      isSiteInfoOpen: m,
      onAddressBlurCapture: h,
      onAddressClick: g,
      onAddressContextMenu: _,
      onAddressFocusCapture: v,
      onSiteInfoOpenChange: y,
      openSiteInfo: b,
      renderPermissionPrompt: x,
      securityState: S,
      shouldAnimateAddressExpansion: C,
      siteTools: w,
    } = e,
    T;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = f(
        Gt.address,
        `flex min-w-0 flex-1 items-center justify-center px-1 no-drag @max-sm/browser-toolbar:px-0`,
      )),
      (t[0] = T))
    : (T = t[0]);
  let E = (p || m) && `ring-1 ring-inset ring-border`,
    D;
  t[1] === E
    ? (D = t[2])
    : ((D = f(
        `@container/address group/address-bar flex min-w-0 w-full items-center overflow-hidden`,
        `cursor-text focus-within:ring-1 focus-within:ring-inset focus-within:ring-border`,
        E,
      )),
      (t[1] = E),
      (t[2] = D));
  let O = p || m ? `active` : void 0,
    k;
  t[3] !== a ||
  t[4] !== s ||
  t[5] !== c ||
  t[6] !== p ||
  t[7] !== m ||
  t[8] !== y ||
  t[9] !== b ||
  t[10] !== x ||
  t[11] !== S ||
  t[12] !== C
    ? ((k = (0, $.jsx)(`div`, {
        ref: en,
        className: `flex shrink-0`,
        children: (0, $.jsx)(Nt, {
          floating: !0,
          browserTabId: a,
          conversationId: s,
          currentUrl: c,
          isAddressEditing: p,
          isOpen: m,
          onOpenChange: y,
          openSiteInfo: b,
          renderPermissionPrompt: x,
          securityState: S,
          shouldAnimateAddressExpansion: C,
        }),
      })),
      (t[3] = a),
      (t[4] = s),
      (t[5] = c),
      (t[6] = p),
      (t[7] = m),
      (t[8] = y),
      (t[9] = b),
      (t[10] = x),
      (t[11] = S),
      (t[12] = C),
      (t[13] = k))
    : (k = t[13]);
  let A = !p && Gt.addressText,
    j;
  t[14] === A
    ? (j = t[15])
    : ((j = f(`flex h-full min-w-0 flex-1`, A)), (t[14] = A), (t[15] = j));
  let M;
  t[16] !== o || t[17] !== u
    ? ((M =
        o == null
          ? null
          : (0, $.jsx)(`div`, {
              "aria-hidden": `true`,
              className: f(
                `pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden px-2 text-sm leading-[18px] whitespace-nowrap`,
                u && rn,
              ),
              children: (0, $.jsxs)(`span`, {
                className: `max-w-full min-w-0 truncate text-center text-default`,
                children: [
                  (0, $.jsx)(`span`, {
                    className: `text-danger line-through`,
                    children: o.scheme,
                  }),
                  (0, $.jsx)(`span`, { children: o.rest }),
                ],
              }),
            })),
      (t[16] = o),
      (t[17] = u),
      (t[18] = M))
    : (M = t[18]);
  let N;
  t[19] !== d || t[20] !== w || t[21] !== M
    ? ((N = (0, $.jsxs)(`div`, {
        className: `relative h-full min-w-0 flex-1`,
        children: [M, w, d],
      })),
      (t[19] = d),
      (t[20] = w),
      (t[21] = M),
      (t[22] = N))
    : (N = t[22]);
  let P;
  t[23] !== j || t[24] !== N
    ? ((P = (0, $.jsx)(`div`, { className: j, children: N })),
      (t[23] = j),
      (t[24] = N),
      (t[25] = P))
    : (P = t[25]);
  let ee = u ? l : null,
    F;
  t[26] === ee
    ? (F = t[27])
    : ((F = (0, $.jsx)(`div`, {
        ref: $t,
        className: `flex w-max shrink-0 items-center justify-self-end @max-lg/browser-toolbar:hidden`,
        children: ee,
      })),
      (t[26] = ee),
      (t[27] = F));
  let I;
  t[28] !== i ||
  t[29] !== g ||
  t[30] !== _ ||
  t[31] !== P ||
  t[32] !== F ||
  t[33] !== D ||
  t[34] !== O ||
  t[35] !== k
    ? ((I = (0, $.jsxs)(Pe, {
        ref: i,
        className: D,
        "data-state": O,
        role: `presentation`,
        variant: `input`,
        onClick: g,
        onContextMenu: _,
        children: [k, P, F],
      })),
      (t[28] = i),
      (t[29] = g),
      (t[30] = _),
      (t[31] = P),
      (t[32] = F),
      (t[33] = D),
      (t[34] = O),
      (t[35] = k),
      (t[36] = I))
    : (I = t[36]);
  let L;
  t[37] !== n || t[38] !== I
    ? ((L = (0, $.jsx)(`div`, {
        ref: n,
        className: `relative w-full max-w-[770px] min-w-0`,
        children: I,
      })),
      (t[37] = n),
      (t[38] = I),
      (t[39] = L))
    : (L = t[39]);
  let R;
  return (
    t[40] !== r || t[41] !== h || t[42] !== v || t[43] !== L
      ? ((R = (0, $.jsx)(`div`, {
          ref: r,
          className: T,
          onFocusCapture: v,
          onBlurCapture: h,
          children: L,
        })),
        (t[40] = r),
        (t[41] = h),
        (t[42] = v),
        (t[43] = L),
        (t[44] = R))
      : (R = t[44]),
    R
  );
}
function $t(e) {
  return tn(e, `--browser-trailing-width`);
}
function en(e) {
  return tn(e, `--browser-leading-width`);
}
function tn(e, t) {
  let n = e?.parentElement;
  if (e == null || n == null) return;
  let i = (e) => {
      let r = `${Math.round(e)}px`;
      n.style.getPropertyValue(t) !== r && n.style.setProperty(t, r);
    },
    a = new ResizeObserver((e) => {
      for (let t of e) i(r(t).width);
    });
  return (
    a.observe(e, { box: `border-box` }),
    i(e.offsetWidth),
    () => a.disconnect()
  );
}
var nn, $, rn;
function an() {
  return (an = e(() => {
    ((nn = ke()),
      d(),
      N(),
      w(),
      We(),
      T(),
      A(),
      O(),
      l(),
      Vt(),
      It(),
      Kt(),
      ($ = W()),
      (rn = `[-webkit-mask-image:linear-gradient(to_right,black_calc(100%_-_16px),transparent)] [mask-image:linear-gradient(to_right,black_calc(100%_-_16px),transparent)]`));
  }))();
}
export { Mt as a, bt as i, qt as n, an as r, Jt as t };
//# sourceMappingURL=navigation-toolbar-presentation-8fd9de1fa863.js.map
