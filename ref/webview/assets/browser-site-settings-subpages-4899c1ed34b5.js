import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  q2t as r,
  vYt as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let t = e;
  return (
    e === `geolocation`
      ? (t = `location`)
      : e === `embeddedContent` && (t = `federatedIdentityApi`),
    Object.entries(s).find(([e]) => e === t)?.[1] ?? null
  );
}
function o(e) {
  let t = Object.entries(s).find(([, t]) => t.id === e)?.[0];
  return t == null ? void 0 : `${r}/${t}`;
}
var s;
function c() {
  return (c = e(() => {
    (i(),
      n(),
      (s = t({
        ads: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.ads`,
          defaultMessage: `Intrusive ads`,
          description: `Intrusive ads breadcrumb label for embedded browser site permission settings`,
        },
        automaticDownloads: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.automaticDownloads`,
          defaultMessage: `Automatic downloads`,
          description: `Automatic downloads breadcrumb label for embedded browser site permission settings`,
        },
        backgroundSync: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.backgroundSync`,
          defaultMessage: `Background sync`,
          description: `Background sync breadcrumb label for embedded browser site permission settings`,
        },
        camera: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.camera`,
          defaultMessage: `Camera`,
          description: `Camera breadcrumb label for embedded browser site permission settings`,
        },
        clipboard: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.clipboard`,
          defaultMessage: `Clipboard`,
          description: `Clipboard breadcrumb label for embedded browser site permission settings`,
        },
        cookies: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.cookies`,
          defaultMessage: `Third-party cookies`,
          description: `Third-party cookies breadcrumb label for embedded browser site permission settings`,
        },
        federatedIdentityApi: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.embeddedContent`,
          defaultMessage: `Embedded content`,
          description: `Embedded content breadcrumb label for embedded browser site permission settings`,
        },
        location: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.location`,
          defaultMessage: `Location`,
          description: `Location breadcrumb label for embedded browser site permission settings`,
        },
        images: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.images`,
          defaultMessage: `Images`,
          description: `Images breadcrumb label for embedded browser site permission settings`,
        },
        javascript: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.javascript`,
          defaultMessage: `JavaScript`,
          description: `JavaScript breadcrumb label for embedded browser site permission settings`,
        },
        microphone: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.microphone`,
          defaultMessage: `Microphone`,
          description: `Microphone breadcrumb label for embedded browser site permission settings`,
        },
        notifications: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.notifications`,
          defaultMessage: `Notifications`,
          description: `Notifications breadcrumb label for embedded browser site permission settings`,
        },
        popups: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.popups`,
          defaultMessage: `Pop-ups and redirects`,
          description: `Pop-ups and redirects breadcrumb label for embedded browser site permission settings`,
        },
        handlers: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.handlers`,
          defaultMessage: `Protocol handlers`,
          description: `Protocol handlers breadcrumb label for embedded browser site permission settings`,
        },
        protectedContent: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.protectedContent`,
          defaultMessage: `Protected content IDs`,
          description: `Protected content IDs breadcrumb label for embedded browser site permission settings`,
        },
        sound: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.sound`,
          defaultMessage: `Sound`,
          description: `Sound breadcrumb label for embedded browser site permission settings`,
        },
        usbDevices: {
          id: `settings.browserUse.browserSettings.breadcrumb.siteSettings.usbDevices`,
          defaultMessage: `USB devices`,
          description: `USB devices breadcrumb label for embedded browser site permission settings`,
        },
      })));
  }))();
}
export { a as n, c as r, o as t };
//# sourceMappingURL=browser-site-settings-subpages-4899c1ed34b5.js.map
