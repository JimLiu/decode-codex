import { a as e } from "./rolldown-runtime-7467d20d835c.js";
//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.
const t = async () =>
    WebAssembly.validate(
      new Uint8Array([
        0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 8, 1, 6,
        0, 6, 64, 25, 11, 11,
      ]),
    ),
  n = async () =>
    WebAssembly.validate(
      new Uint8Array([
        0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10,
        1, 8, 0, 65, 0, 253, 15, 253, 98, 11,
      ]),
    ),
  r = Symbol.for(`wasm promise_control`);
function i(e, t) {
  let n = null,
    i = new Promise(function (r, i) {
      n = {
        isDone: !1,
        promise: null,
        resolve: (t) => {
          n.isDone || ((n.isDone = !0), r(t), e && e());
        },
        reject: (e) => {
          n.isDone || ((n.isDone = !0), i(e), t && t());
        },
      };
    });
  n.promise = i;
  let a = i;
  return ((a[r] = n), { promise: a, promise_control: n });
}
function a(e) {
  return e[r];
}
function o(e) {
  (e &&
    (function (e) {
      return e[r] !== void 0;
    })(e)) ||
    q(!1, `Promise is not controllable`);
}
const s = [`debug`, `log`, `trace`, `warn`, `info`, `error`],
  c = `MONO_WASM: `;
let l, u, d, f;
function ee(e) {
  f = e;
}
function p(e) {
  if (V.diagnosticTracing) {
    let t = typeof e == `function` ? e() : e;
    console.debug(c + t);
  }
}
function te(e, ...t) {
  console.info(c + e, ...t);
}
function ne(e, ...t) {
  console.info(e, ...t);
}
function m(e, ...t) {
  console.warn(c + e, ...t);
}
function h(e, ...t) {
  if (t && t.length > 0 && t[0] && typeof t[0] == `object`) {
    if (t[0].silent) return;
    if (t[0].toString) return void console.error(c + e, t[0].toString());
  }
  console.error(c + e, ...t);
}
function re(e, t, n) {
  return function (...r) {
    try {
      let i = r[0];
      if (i === void 0) i = `undefined`;
      else if (i === null) i = `null`;
      else if (typeof i == `function`) i = i.toString();
      else if (typeof i != `string`)
        try {
          i = JSON.stringify(i);
        } catch {
          i = i.toString();
        }
      t(
        n
          ? JSON.stringify({ method: e, payload: i, arguments: r.slice(1) })
          : [e + i, ...r.slice(1)],
      );
    } catch (e) {
      d.error(`proxyConsole failed: ${e}`);
    }
  };
}
function ie(e, t, n) {
  ((u = t), (f = e), (d = { ...t }));
  let r = `${n}/console`
    .replace(`https://`, `wss://`)
    .replace(`http://`, `ws://`);
  ((l = new WebSocket(r)),
    l.addEventListener(`error`, se),
    l.addEventListener(`close`, ce),
    (function () {
      for (let e of s) u[e] = re(`console.${e}`, oe, !0);
    })());
}
function ae(e) {
  let t = 30,
    n = () => {
      l
        ? l.bufferedAmount == 0 || t == 0
          ? (e && ne(e),
            (function () {
              for (let e of s) u[e] = re(`console.${e}`, d.log, !1);
            })(),
            l.removeEventListener(`error`, se),
            l.removeEventListener(`close`, ce),
            l.close(1e3, e),
            (l = void 0))
          : (t--, globalThis.setTimeout(n, 100))
        : e && d && d.log(e);
    };
  n();
}
function oe(e) {
  l && l.readyState === WebSocket.OPEN ? l.send(e) : d.log(e);
}
function se(e) {
  d.error(`[${f}] proxy console websocket error: ${e}`, e);
}
function ce(e) {
  d.debug(`[${f}] proxy console websocket closed: ${e}`, e);
}
new Date().valueOf();
const le = {},
  ue = {},
  de = {};
let g, fe, pe;
function me() {
  let e = Object.values(de),
    t = Object.values(ue),
    n = ve(e),
    r = ve(t),
    i = n + r;
  if (i === 0) return;
  let a = R ? `%c` : ``,
    o = R
      ? [
          `background: purple; color: white; padding: 1px 3px; border-radius: 3px;`,
          `font-weight: bold;`,
          `font-weight: normal;`,
        ]
      : [],
    s = V.config.linkerEnabled
      ? ``
      : `
This application was built with linking (tree shaking) disabled. 
Published applications will be significantly smaller if you install wasm-tools workload. 
See also https://aka.ms/dotnet-wasm-features`;
  (console.groupCollapsed(
    `${a}dotnet${a} Loaded ${_(i)} resources${a}${s}`,
    ...o,
  ),
    e.length &&
      (console.groupCollapsed(`Loaded ${_(n)} resources from cache`),
      console.table(de),
      console.groupEnd()),
    t.length &&
      (console.groupCollapsed(`Loaded ${_(r)} resources from network`),
      console.table(ue),
      console.groupEnd()),
    console.groupEnd());
}
async function he() {
  let e = g;
  if (e) {
    let t = (await e.keys()).map(async (t) => {
      t.url in le || (await e.delete(t));
    });
    await Promise.all(t);
  }
}
function ge(e) {
  return `${e.resolvedUrl}.${e.hash}`;
}
async function _e() {
  g = await (async function (e) {
    if (
      !V.config.cacheBootResources ||
      globalThis.caches === void 0 ||
      globalThis.document === void 0 ||
      !1 === globalThis.isSecureContext
    )
      return null;
    let t = `dotnet-resources-${globalThis.document.baseURI.substring(globalThis.document.location.origin.length)}`;
    try {
      return (await caches.open(t)) || null;
    } catch {
      return null;
    }
  })();
}
function ve(e) {
  return e.reduce((e, t) => e + (t.responseBytes || 0), 0);
}
function _(e) {
  return `${(e / 1048576).toFixed(2)} MB`;
}
function ye() {
  V.preferredIcuAsset = be(V.config);
  let e = V.config.globalizationMode == `invariant`;
  if (!e) {
    if (V.preferredIcuAsset)
      V.diagnosticTracing &&
        p(`ICU data archive(s) available, disabling invariant mode`);
    else {
      if (
        V.config.globalizationMode === `custom` ||
        V.config.globalizationMode === `all` ||
        V.config.globalizationMode === `sharded`
      ) {
        let e = `invariant globalization mode is inactive and no ICU data archives are available`;
        throw (h(`ERROR: ${e}`), Error(e));
      }
      (V.diagnosticTracing &&
        p(
          `ICU data archive(s) not available, using invariant globalization mode`,
        ),
        (e = !0),
        (V.preferredIcuAsset = null));
    }
  }
  let t = `DOTNET_SYSTEM_GLOBALIZATION_INVARIANT`,
    n = `DOTNET_SYSTEM_GLOBALIZATION_HYBRID`,
    r = V.config.environmentVariables;
  if (
    (r[n] === void 0 && V.config.globalizationMode === `hybrid`
      ? (r[n] = `1`)
      : r[t] === void 0 && e && (r[t] = `1`),
    r.TZ === void 0)
  )
    try {
      let e = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
      e && (r.TZ = e);
    } catch {
      te(`failed to detect timezone, will fallback to UTC`);
    }
}
function be(e) {
  if (e.resources?.icu && e.globalizationMode != `invariant`) {
    let t =
        e.applicationCulture ||
        (R
          ? globalThis.navigator &&
            globalThis.navigator.languages &&
            globalThis.navigator.languages[0]
          : Intl.DateTimeFormat().resolvedOptions().locale),
      n = Object.keys(e.resources.icu),
      r = {};
    for (let t = 0; t < n.length; t++) {
      let i = n[t];
      e.resources.fingerprinting ? (r[Fe(i)] = i) : (r[i] = i);
    }
    let i = null;
    if (e.globalizationMode === `custom`) {
      if (n.length >= 1) return n[0];
    } else
      e.globalizationMode === `hybrid`
        ? (i = `icudt_hybrid.dat`)
        : t && e.globalizationMode !== `all`
          ? e.globalizationMode === `sharded` &&
            (i = (function (e) {
              let t = e.split(`-`)[0];
              return t === `en` ||
                [
                  `fr`,
                  `fr-FR`,
                  `it`,
                  `it-IT`,
                  `de`,
                  `de-DE`,
                  `es`,
                  `es-ES`,
                ].includes(e)
                ? `icudt_EFIGS.dat`
                : [`zh`, `ko`, `ja`].includes(t)
                  ? `icudt_CJK.dat`
                  : `icudt_no_CJK.dat`;
            })(t))
          : (i = `icudt.dat`);
    if (i && r[i]) return r[i];
  }
  return ((e.globalizationMode = `invariant`), null);
}
const xe = class {
  constructor(e) {
    this.url = e;
  }
  toString() {
    return this.url;
  }
};
async function Se(e, t) {
  try {
    let n = typeof globalThis.fetch == `function`;
    if (I) {
      let r = e.startsWith(`file://`);
      if (!r && n)
        return globalThis.fetch(e, t || { credentials: `same-origin` });
      ((fe ||= ((pe = U.require(`url`)), U.require(`fs`))),
        r && (e = pe.fileURLToPath(e)));
      let i = await fe.promises.readFile(e);
      return {
        ok: !0,
        headers: { length: 0, get: () => null },
        url: e,
        arrayBuffer: () => i,
        json: () => JSON.parse(i),
        text: () => {
          throw Error(`NotImplementedException`);
        },
      };
    }
    if (n) return globalThis.fetch(e, t || { credentials: `same-origin` });
    if (typeof read == `function`)
      return {
        ok: !0,
        url: e,
        headers: { length: 0, get: () => null },
        arrayBuffer: () => new Uint8Array(read(e, `binary`)),
        json: () => JSON.parse(read(e, `utf8`)),
        text: () => read(e, `utf8`),
      };
  } catch (t) {
    return {
      ok: !1,
      url: e,
      status: 500,
      headers: { length: 0, get: () => null },
      statusText: `ERR28: ` + t,
      arrayBuffer: () => {
        throw t;
      },
      json: () => {
        throw t;
      },
      text: () => {
        throw t;
      },
    };
  }
  throw Error(`No fetch implementation available`);
}
function Ce(e) {
  return (
    typeof e != `string` && q(!1, `url must be a string`),
    !Ee(e) &&
      e.indexOf(`./`) !== 0 &&
      e.indexOf(`../`) !== 0 &&
      globalThis.URL &&
      globalThis.document &&
      globalThis.document.baseURI &&
      (e = new URL(e, globalThis.document.baseURI).toString()),
    e
  );
}
const we = /^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,
  Te = /[a-zA-Z]:[\\/]/;
function Ee(e) {
  return I || z
    ? e.startsWith(`/`) ||
        e.startsWith(`\\`) ||
        e.indexOf(`///`) !== -1 ||
        Te.test(e)
    : we.test(e);
}
let v,
  y = 0;
const b = [],
  x = [],
  De = new Map(),
  S = {
    "js-module-threads": !0,
    "js-module-globalization": !0,
    "js-module-runtime": !0,
    "js-module-dotnet": !0,
    "js-module-native": !0,
  },
  C = { ...S, "js-module-library-initializer": !0 },
  Oe = { ...S, dotnetwasm: !0, heap: !0, manifest: !0 },
  ke = { ...C, manifest: !0 },
  Ae = { ...C, dotnetwasm: !0 },
  w = { dotnetwasm: !0, symbols: !0, "segmentation-rules": !0 },
  T = { ...C, dotnetwasm: !0, symbols: !0, "segmentation-rules": !0 },
  je = { symbols: !0, "segmentation-rules": !0 };
function E(e) {
  return e.behavior != `icu` || e.name == V.preferredIcuAsset;
}
function D(e, t, n) {
  let r = Object.keys(t || {});
  q(r.length == 1, `Expect to have one ${n} asset in resources`);
  let i = r[0],
    a = { name: i, hash: t[i], behavior: n };
  return (O(a), e.push(a), a);
}
function O(e) {
  Oe[e.behavior] && De.set(e.behavior, e);
}
function k(e) {
  let t = (function (e) {
    q(Oe[e], `Unknown single asset behavior ${e}`);
    let t = De.get(e);
    return (q(t, `Single asset for ${e} not found`), t);
  })(e);
  if (!t.resolvedUrl) {
    if (((t.resolvedUrl = V.locateFile(t.name)), S[t.behavior])) {
      let e = We(t);
      e
        ? (typeof e != `string` &&
            q(
              !1,
              `loadBootResource response for 'dotnetjs' type should be a URL string`,
            ),
          (t.resolvedUrl = e))
        : (t.resolvedUrl = j(t.resolvedUrl, t.behavior));
    } else if (t.behavior !== `dotnetwasm`)
      throw Error(`Unknown single asset behavior ${e}`);
  }
  return t;
}
let Me = !1;
async function A() {
  if (!Me) {
    ((Me = !0), V.diagnosticTracing && p(`mono_download_assets`));
    try {
      let e = [],
        t = [],
        n = (e, t) => {
          (!T[e.behavior] && E(e) && V.expected_instantiated_assets_count++,
            !Ae[e.behavior] &&
              E(e) &&
              (V.expected_downloaded_assets_count++, t.push(Le(e))));
        };
      for (let t of b) n(t, e);
      for (let e of x) n(e, t);
      (V.allDownloadsQueued.promise_control.resolve(),
        Promise.all([...e, ...t])
          .then(() => {
            V.allDownloadsFinished.promise_control.resolve();
          })
          .catch((e) => {
            throw (V.err(`Error in mono_download_assets: ` + e), Z(1, e), e);
          }),
        await V.runtimeModuleLoaded.promise);
      let r = async (e) => {
          let t = await e;
          if (t.buffer) {
            if (!T[t.behavior]) {
              ((t.buffer && typeof t.buffer == `object`) ||
                q(
                  !1,
                  `asset buffer must be array-like or buffer-like or promise of these`,
                ),
                typeof t.resolvedUrl != `string` &&
                  q(!1, `resolvedUrl must be string`));
              let e = t.resolvedUrl,
                n = await t.buffer,
                r = new Uint8Array(n);
              (Ge(t),
                await B.beforeOnRuntimeInitialized.promise,
                B.instantiate_asset(t, e, r));
            }
          } else
            w[t.behavior]
              ? (t.behavior === `symbols`
                  ? (await B.instantiate_symbols_asset(t), Ge(t))
                  : t.behavior === `segmentation-rules` &&
                    (await B.instantiate_segmentation_rules_asset(t), Ge(t)),
                w[t.behavior] && ++V.actual_downloaded_assets_count)
              : (t.isOptional ||
                  q(!1, `Expected asset to have the downloaded buffer`),
                !Ae[t.behavior] && E(t) && V.expected_downloaded_assets_count--,
                !T[t.behavior] &&
                  E(t) &&
                  V.expected_instantiated_assets_count--);
        },
        i = [],
        a = [];
      for (let t of e) i.push(r(t));
      for (let e of t) a.push(r(e));
      (Promise.all(i)
        .then(() => {
          L || B.coreAssetsInMemory.promise_control.resolve();
        })
        .catch((e) => {
          throw (V.err(`Error in mono_download_assets: ` + e), Z(1, e), e);
        }),
        Promise.all(a)
          .then(async () => {
            L ||
              (await B.coreAssetsInMemory.promise,
              B.allAssetsInMemory.promise_control.resolve());
          })
          .catch((e) => {
            throw (V.err(`Error in mono_download_assets: ` + e), Z(1, e), e);
          }));
    } catch (e) {
      throw (V.err(`Error in mono_download_assets: ` + e), e);
    }
  }
}
let Ne = !1;
function Pe() {
  if (Ne) return;
  Ne = !0;
  let e = V.config,
    t = [];
  if (e.assets)
    for (let t of e.assets)
      (typeof t != `object` &&
        q(!1, `asset must be object, it was ${typeof t} : ${t}`),
        typeof t.behavior != `string` &&
          q(!1, `asset behavior must be known string`),
        typeof t.name != `string` && q(!1, `asset name must be string`),
        t.resolvedUrl &&
          typeof t.resolvedUrl != `string` &&
          q(!1, `asset resolvedUrl could be string`),
        t.hash &&
          typeof t.hash != `string` &&
          q(!1, `asset resolvedUrl could be string`),
        t.pendingDownload &&
          typeof t.pendingDownload != `object` &&
          q(!1, `asset pendingDownload could be object`),
        t.isCore ? b.push(t) : x.push(t),
        O(t));
  else if (e.resources) {
    let n = e.resources;
    (n.wasmNative || q(!1, `resources.wasmNative must be defined`),
      n.jsModuleNative || q(!1, `resources.jsModuleNative must be defined`),
      n.jsModuleRuntime || q(!1, `resources.jsModuleRuntime must be defined`),
      D(x, n.wasmNative, `dotnetwasm`),
      D(t, n.jsModuleNative, `js-module-native`),
      D(t, n.jsModuleRuntime, `js-module-runtime`),
      e.globalizationMode == `hybrid` &&
        D(t, n.jsModuleGlobalization, `js-module-globalization`));
    let r = (e, t) => {
      (!n.fingerprinting ||
        (e.behavior != `assembly` &&
          e.behavior != `pdb` &&
          e.behavior != `resource`) ||
        (e.virtualPath = Fe(e.name)),
        t ? ((e.isCore = !0), b.push(e)) : x.push(e));
    };
    if (n.coreAssembly)
      for (let e in n.coreAssembly)
        r({ name: e, hash: n.coreAssembly[e], behavior: `assembly` }, !0);
    if (n.assembly)
      for (let e in n.assembly)
        r(
          { name: e, hash: n.assembly[e], behavior: `assembly` },
          !n.coreAssembly,
        );
    if (e.debugLevel != 0) {
      if (n.corePdb)
        for (let e in n.corePdb)
          r({ name: e, hash: n.corePdb[e], behavior: `pdb` }, !0);
      if (n.pdb)
        for (let e in n.pdb)
          r({ name: e, hash: n.pdb[e], behavior: `pdb` }, !n.corePdb);
    }
    if (e.loadAllSatelliteResources && n.satelliteResources)
      for (let e in n.satelliteResources)
        for (let t in n.satelliteResources[e])
          r(
            {
              name: t,
              hash: n.satelliteResources[e][t],
              behavior: `resource`,
              culture: e,
            },
            !n.coreAssembly,
          );
    if (n.coreVfs)
      for (let e in n.coreVfs)
        for (let t in n.coreVfs[e])
          r(
            { name: t, hash: n.coreVfs[e][t], behavior: `vfs`, virtualPath: e },
            !0,
          );
    if (n.vfs)
      for (let e in n.vfs)
        for (let t in n.vfs[e])
          r(
            { name: t, hash: n.vfs[e][t], behavior: `vfs`, virtualPath: e },
            !n.coreVfs,
          );
    let i = be(e);
    if (i && n.icu)
      for (let e in n.icu)
        e === i
          ? x.push({ name: e, hash: n.icu[e], behavior: `icu`, loadRemote: !0 })
          : e.startsWith(`segmentation-rules`) &&
            e.endsWith(`.json`) &&
            x.push({ name: e, hash: n.icu[e], behavior: `segmentation-rules` });
    if (n.wasmSymbols)
      for (let e in n.wasmSymbols)
        b.push({ name: e, hash: n.wasmSymbols[e], behavior: `symbols` });
  }
  if (e.appsettings)
    for (let t = 0; t < e.appsettings.length; t++) {
      let n = e.appsettings[t],
        r = Ke(n);
      (r !== `appsettings.json` &&
        r !== `appsettings.${e.applicationEnvironment}.json`) ||
        x.push({ name: n, behavior: `vfs`, noCache: !0, useCredentials: !0 });
    }
  e.assets = [...b, ...x, ...t];
}
function Fe(e) {
  let t = V.config.resources?.fingerprinting;
  return t && t[e] ? t[e] : e;
}
async function Ie(e) {
  let t = await Le(e);
  return (await t.pendingDownloadInternal.response, t.buffer);
}
async function Le(e) {
  try {
    return await Re(e);
  } catch (t) {
    if (
      !V.enableDownloadRetry ||
      z ||
      I ||
      (e.pendingDownload && e.pendingDownloadInternal == e.pendingDownload) ||
      (e.resolvedUrl && e.resolvedUrl.indexOf(`file://`) != -1) ||
      (t && t.status == 404)
    )
      throw t;
    ((e.pendingDownloadInternal = void 0), await V.allDownloadsQueued.promise);
    try {
      return (
        V.diagnosticTracing && p(`Retrying download '${e.name}'`),
        await Re(e)
      );
    } catch {
      return (
        (e.pendingDownloadInternal = void 0),
        await new Promise((e) => globalThis.setTimeout(e, 100)),
        V.diagnosticTracing &&
          p(`Retrying download (2) '${e.name}' after delay`),
        await Re(e)
      );
    }
  }
}
async function Re(e) {
  for (; v; ) await v.promise;
  try {
    (++y,
      y == V.maxParallelDownloads &&
        (V.diagnosticTracing && p(`Throttling further parallel downloads`),
        (v = i())));
    let t = await (async function (e) {
      if (
        (e.pendingDownload && (e.pendingDownloadInternal = e.pendingDownload),
        e.pendingDownloadInternal && e.pendingDownloadInternal.response)
      )
        return e.pendingDownloadInternal.response;
      if (e.buffer) {
        let t = await e.buffer;
        return (
          (e.resolvedUrl ||= `undefined://` + e.name),
          (e.pendingDownloadInternal = {
            url: e.resolvedUrl,
            name: e.name,
            response: Promise.resolve({
              ok: !0,
              arrayBuffer: () => t,
              json: () => JSON.parse(new TextDecoder(`utf-8`).decode(t)),
              text: () => {
                throw Error(`NotImplementedException`);
              },
              headers: { get: () => {} },
            }),
          }),
          e.pendingDownloadInternal.response
        );
      }
      let t =
          e.loadRemote && V.config.remoteSources
            ? V.config.remoteSources
            : [``],
        n;
      for (let r of t) {
        ((r = r.trim()), r === `./` && (r = ``));
        let t = ze(e, r);
        e.name === t
          ? V.diagnosticTracing && p(`Attempting to download '${t}'`)
          : V.diagnosticTracing &&
            p(`Attempting to download '${t}' for ${e.name}`);
        try {
          e.resolvedUrl = t;
          let r = He(e);
          if (
            ((e.pendingDownloadInternal = r),
            (n = await r.response),
            !n || !n.ok)
          )
            continue;
          return n;
        } catch (e) {
          n ||= { ok: !1, url: t, status: 0, statusText: `` + e };
          continue;
        }
      }
      let r =
        e.isOptional ||
        (e.name.match(/\.pdb$/) && V.config.ignorePdbLoadErrors);
      if ((n || q(!1, `Response undefined ${e.name}`), !r)) {
        let t = Error(
          `download '${n.url}' for ${e.name} failed ${n.status} ${n.statusText}`,
        );
        throw ((t.status = n.status), t);
      }
      te(
        `optional download '${n.url}' for ${e.name} failed ${n.status} ${n.statusText}`,
      );
    })(e);
    return (
      t &&
        (w[e.behavior] ||
          ((e.buffer = await t.arrayBuffer()),
          ++V.actual_downloaded_assets_count)),
      e
    );
  } finally {
    if ((--y, v && y == V.maxParallelDownloads - 1)) {
      V.diagnosticTracing && p(`Resuming more parallel downloads`);
      let e = v;
      ((v = void 0), e.promise_control.resolve());
    }
  }
}
function ze(e, t) {
  let n;
  return (
    t ?? q(!1, `sourcePrefix must be provided for ${e.name}`),
    e.resolvedUrl
      ? (n = e.resolvedUrl)
      : ((n =
          t === ``
            ? e.behavior === `assembly` || e.behavior === `pdb`
              ? e.name
              : e.behavior === `resource` && e.culture && e.culture !== ``
                ? `${e.culture}/${e.name}`
                : e.name
            : t + e.name),
        (n = j(V.locateFile(n), e.behavior))),
    (n && typeof n == `string`) ||
      q(!1, `attemptUrl need to be path or url string`),
    n
  );
}
function j(e, t) {
  return (V.modulesUniqueQuery && ke[t] && (e += V.modulesUniqueQuery), e);
}
let Be = 0;
const Ve = new Set();
function He(e) {
  try {
    e.resolvedUrl || q(!1, `Request's resolvedUrl must be set`);
    let t = (async function (e) {
        let t = await (async function (e) {
          let t = g;
          if (!t || e.noCache || !e.hash || e.hash.length === 0) return;
          let n = ge(e),
            r;
          le[n] = !0;
          try {
            r = await t.match(n);
          } catch {}
          if (!r) return;
          let i = parseInt(r.headers.get(`content-length`) || `0`);
          return ((de[e.name] = { responseBytes: i }), r);
        })(e);
        return (
          t ||
            ((t = await (function (e) {
              let t = e.resolvedUrl;
              if (V.loadBootResource) {
                let n = We(e);
                if (n instanceof Promise) return n;
                typeof n == `string` && (t = n);
              }
              let n = {};
              return (
                V.config.disableNoCacheFetch || (n.cache = `no-cache`),
                e.useCredentials
                  ? (n.credentials = `include`)
                  : !V.config.disableIntegrityCheck &&
                    e.hash &&
                    (n.integrity = e.hash),
                V.fetch_like(t, n)
              );
            })(e)),
            (function (e, t) {
              let n = g;
              if (!n || e.noCache || !e.hash || e.hash.length === 0) return;
              let r = t.clone();
              setTimeout(() => {
                let t = ge(e);
                (async function (e, t, n, r) {
                  let i = await r.arrayBuffer(),
                    a = (function (e) {
                      if (typeof performance < `u`)
                        return performance.getEntriesByName(e)[0];
                    })(r.url),
                    o = (a && a.encodedBodySize) || void 0;
                  ue[t] = { responseBytes: o };
                  let s = new Response(i, {
                    headers: {
                      "content-type": r.headers.get(`content-type`) || ``,
                      "content-length": (
                        o ||
                        r.headers.get(`content-length`) ||
                        ``
                      ).toString(),
                    },
                  });
                  try {
                    await e.put(n, s);
                  } catch {}
                })(n, e.name, t, r);
              }, 0);
            })(e, t)),
          t
        );
      })(e),
      n = { name: e.name, url: e.resolvedUrl, response: t };
    return (
      Ve.add(e.name),
      n.response.then(() => {
        (e.behavior == `assembly` && V.loadedAssemblies.push(e.name),
          Be++,
          V.onDownloadResourceProgress &&
            V.onDownloadResourceProgress(Be, Ve.size));
      }),
      n
    );
  } catch (t) {
    let n = {
      ok: !1,
      url: e.resolvedUrl,
      status: 500,
      statusText: `ERR29: ` + t,
      arrayBuffer: () => {
        throw t;
      },
      json: () => {
        throw t;
      },
    };
    return { name: e.name, url: e.resolvedUrl, response: Promise.resolve(n) };
  }
}
const Ue = {
  resource: `assembly`,
  assembly: `assembly`,
  pdb: `pdb`,
  icu: `globalization`,
  vfs: `configuration`,
  manifest: `manifest`,
  dotnetwasm: `dotnetwasm`,
  "js-module-dotnet": `dotnetjs`,
  "js-module-native": `dotnetjs`,
  "js-module-runtime": `dotnetjs`,
  "js-module-threads": `dotnetjs`,
};
function We(e) {
  if (V.loadBootResource) {
    let t = e.hash ?? ``,
      n = e.resolvedUrl,
      r = Ue[e.behavior];
    if (r) {
      let i = V.loadBootResource(r, e.name, n, t, e.behavior);
      return typeof i == `string` ? Ce(i) : i;
    }
  }
}
function Ge(e) {
  ((e.pendingDownloadInternal = null),
    (e.pendingDownload = null),
    (e.buffer = null),
    (e.moduleExports = null));
}
function Ke(e) {
  let t = e.lastIndexOf(`/`);
  return (t >= 0 && t++, e.substring(t));
}
async function qe(e) {
  if (!e) return;
  let t = Object.keys(e);
  await Promise.all(
    t.map((e) =>
      (async function (e) {
        try {
          let t = j(V.locateFile(e), `js-module-library-initializer`);
          V.diagnosticTracing && p(`Attempting to import '${t}' for ${e}`);
          let n = await import(
            /*! webpackIgnore: true */
            t
          );
          V.libraryInitializers.push({ scriptName: e, exports: n });
        } catch (t) {
          m(`Failed to import library initializer '${e}': ${t}`);
        }
      })(e),
    ),
  );
}
async function M(e, t) {
  if (!V.libraryInitializers) return;
  let n = [];
  for (let r = 0; r < V.libraryInitializers.length; r++) {
    let i = V.libraryInitializers[r];
    i.exports[e] && n.push(Je(i.scriptName, e, () => i.exports[e](...t)));
  }
  await Promise.all(n);
}
async function Je(e, t, n) {
  try {
    await n();
  } catch (n) {
    throw (
      m(`Failed to invoke '${t}' on library initializer '${e}': ${n}`),
      Z(1, n),
      n
    );
  }
}
var Ye = `Release`;
function N(e, t) {
  if (e === t) return e;
  let n = { ...t };
  return (
    n.assets !== void 0 &&
      n.assets !== e.assets &&
      (n.assets = [...(e.assets || []), ...(n.assets || [])]),
    n.resources !== void 0 &&
      (n.resources = Xe(
        e.resources || {
          assembly: {},
          jsModuleNative: {},
          jsModuleRuntime: {},
          wasmNative: {},
        },
        n.resources,
      )),
    n.environmentVariables !== void 0 &&
      (n.environmentVariables = {
        ...(e.environmentVariables || {}),
        ...(n.environmentVariables || {}),
      }),
    n.runtimeOptions !== void 0 &&
      n.runtimeOptions !== e.runtimeOptions &&
      (n.runtimeOptions = [
        ...(e.runtimeOptions || []),
        ...(n.runtimeOptions || []),
      ]),
    Object.assign(e, n)
  );
}
function P(e, t) {
  if (e === t) return e;
  let n = { ...t };
  return (
    (n.config &&= ((e.config ||= {}), N(e.config, n.config))),
    Object.assign(e, n)
  );
}
function Xe(e, t) {
  if (e === t) return e;
  let n = { ...t };
  return (
    n.assembly !== void 0 &&
      (n.assembly = { ...(e.assembly || {}), ...(n.assembly || {}) }),
    n.lazyAssembly !== void 0 &&
      (n.lazyAssembly = {
        ...(e.lazyAssembly || {}),
        ...(n.lazyAssembly || {}),
      }),
    n.pdb !== void 0 && (n.pdb = { ...(e.pdb || {}), ...(n.pdb || {}) }),
    n.jsModuleWorker !== void 0 &&
      (n.jsModuleWorker = {
        ...(e.jsModuleWorker || {}),
        ...(n.jsModuleWorker || {}),
      }),
    n.jsModuleNative !== void 0 &&
      (n.jsModuleNative = {
        ...(e.jsModuleNative || {}),
        ...(n.jsModuleNative || {}),
      }),
    n.jsModuleGlobalization !== void 0 &&
      (n.jsModuleGlobalization = {
        ...(e.jsModuleGlobalization || {}),
        ...(n.jsModuleGlobalization || {}),
      }),
    n.jsModuleRuntime !== void 0 &&
      (n.jsModuleRuntime = {
        ...(e.jsModuleRuntime || {}),
        ...(n.jsModuleRuntime || {}),
      }),
    n.wasmSymbols !== void 0 &&
      (n.wasmSymbols = { ...(e.wasmSymbols || {}), ...(n.wasmSymbols || {}) }),
    n.wasmNative !== void 0 &&
      (n.wasmNative = { ...(e.wasmNative || {}), ...(n.wasmNative || {}) }),
    n.icu !== void 0 && (n.icu = { ...(e.icu || {}), ...(n.icu || {}) }),
    n.satelliteResources !== void 0 &&
      (n.satelliteResources = Ze(
        e.satelliteResources || {},
        n.satelliteResources || {},
      )),
    n.modulesAfterConfigLoaded !== void 0 &&
      (n.modulesAfterConfigLoaded = {
        ...(e.modulesAfterConfigLoaded || {}),
        ...(n.modulesAfterConfigLoaded || {}),
      }),
    n.modulesAfterRuntimeReady !== void 0 &&
      (n.modulesAfterRuntimeReady = {
        ...(e.modulesAfterRuntimeReady || {}),
        ...(n.modulesAfterRuntimeReady || {}),
      }),
    n.extensions !== void 0 &&
      (n.extensions = { ...(e.extensions || {}), ...(n.extensions || {}) }),
    n.vfs !== void 0 && (n.vfs = Ze(e.vfs || {}, n.vfs || {})),
    Object.assign(e, n)
  );
}
function Ze(e, t) {
  if (e === t) return e;
  for (let n in t) e[n] = { ...e[n], ...t[n] };
  return e;
}
function F() {
  let e = V.config;
  if (
    ((e.environmentVariables = e.environmentVariables || {}),
    (e.runtimeOptions = e.runtimeOptions || []),
    (e.resources = e.resources || {
      assembly: {},
      jsModuleNative: {},
      jsModuleGlobalization: {},
      jsModuleWorker: {},
      jsModuleRuntime: {},
      wasmNative: {},
      vfs: {},
      satelliteResources: {},
    }),
    e.assets)
  ) {
    V.diagnosticTracing &&
      p(`config.assets is deprecated, use config.resources instead`);
    for (let t of e.assets) {
      let n = {};
      n[t.name] = t.hash || ``;
      let r = {};
      switch (t.behavior) {
        case `assembly`:
          r.assembly = n;
          break;
        case `pdb`:
          r.pdb = n;
          break;
        case `resource`:
          ((r.satelliteResources = {}), (r.satelliteResources[t.culture] = n));
          break;
        case `icu`:
          r.icu = n;
          break;
        case `symbols`:
          r.wasmSymbols = n;
          break;
        case `vfs`:
          ((r.vfs = {}), (r.vfs[t.virtualPath] = n));
          break;
        case `dotnetwasm`:
          r.wasmNative = n;
          break;
        case `js-module-threads`:
          r.jsModuleWorker = n;
          break;
        case `js-module-globalization`:
          r.jsModuleGlobalization = n;
          break;
        case `js-module-runtime`:
          r.jsModuleRuntime = n;
          break;
        case `js-module-native`:
          r.jsModuleNative = n;
          break;
        case `js-module-dotnet`:
          break;
        default:
          throw Error(`Unexpected behavior ${t.behavior} of asset ${t.name}`);
      }
      Xe(e.resources, r);
    }
  }
  (e.debugLevel === void 0 && Ye === `Debug` && (e.debugLevel = -1),
    e.cachedResourcesPurgeDelay === void 0 &&
      (e.cachedResourcesPurgeDelay = 1e4),
    e.applicationCulture &&
      (e.environmentVariables.LANG = `${e.applicationCulture}.UTF-8`),
    (B.diagnosticTracing = V.diagnosticTracing = !!e.diagnosticTracing),
    (B.waitForDebugger = e.waitForDebugger),
    (B.enablePerfMeasure =
      !!e.browserProfilerOptions &&
      globalThis.performance &&
      typeof globalThis.performance.measure == `function`),
    (V.maxParallelDownloads = e.maxParallelDownloads || V.maxParallelDownloads),
    (V.enableDownloadRetry =
      e.enableDownloadRetry === void 0
        ? V.enableDownloadRetry
        : e.enableDownloadRetry));
}
let Qe = !1;
async function $e(e) {
  if (Qe) return void (await V.afterConfigLoaded.promise);
  let t;
  try {
    if (
      (e.configSrc ||
        (V.config &&
          Object.keys(V.config).length !== 0 &&
          (V.config.assets || V.config.resources)) ||
        (e.configSrc = `./blazor.boot.json`),
      (t = e.configSrc),
      (Qe = !0),
      t &&
        (V.diagnosticTracing && p(`mono_wasm_load_config`),
        await (async function (e) {
          let t = V.locateFile(e.configSrc),
            n =
              V.loadBootResource === void 0
                ? a(t)
                : V.loadBootResource(
                    `manifest`,
                    `blazor.boot.json`,
                    t,
                    ``,
                    `manifest`,
                  ),
            r;
          r = n
            ? typeof n == `string`
              ? await a(Ce(n))
              : await n
            : await a(j(t, `manifest`));
          let i = await (async function (e) {
            let t = V.config,
              n = await e.json();
            (t.applicationEnvironment ||
              (n.applicationEnvironment =
                e.headers.get(`Blazor-Environment`) ||
                e.headers.get(`DotNet-Environment`) ||
                `Production`),
              (n.environmentVariables ||= {}));
            let r = e.headers.get(`DOTNET-MODIFIABLE-ASSEMBLIES`);
            r && (n.environmentVariables.DOTNET_MODIFIABLE_ASSEMBLIES = r);
            let i = e.headers.get(`ASPNETCORE-BROWSER-TOOLS`);
            return (
              i && (n.environmentVariables.__ASPNETCORE_BROWSER_TOOLS = i),
              n
            );
          })(r);
          function a(e) {
            return V.fetch_like(e, {
              method: `GET`,
              credentials: `include`,
              cache: `no-cache`,
            });
          }
          N(V.config, i);
        })(e)),
      F(),
      await qe(V.config.resources?.modulesAfterConfigLoaded),
      await M(`onRuntimeConfigLoaded`, [V.config]),
      e.onConfigLoaded)
    )
      try {
        (await e.onConfigLoaded(V.config, H), F());
      } catch (e) {
        throw (h(`onConfigLoaded() failed`, e), e);
      }
    (F(), V.afterConfigLoaded.promise_control.resolve(V.config));
  } catch (n) {
    let r = `Failed to load config file ${t} ${n} ${n?.stack}`;
    throw (
      (V.config = e.config =
        Object.assign(V.config, { message: r, error: n, isError: !0 })),
      Z(1, Error(r)),
      n
    );
  }
}
typeof importScripts != `function` ||
  globalThis.onmessage ||
  (globalThis.dotnetSidecar = !0);
const I =
    typeof process == `object` &&
    typeof process.versions == `object` &&
    typeof process.versions.node == `string`,
  et = typeof importScripts == `function`,
  L = et && !(et && typeof dotnetSidecar < `u`),
  R = typeof window == `object` || (et && !I),
  z = !R && !I;
let B = {},
  tt = {},
  V = {},
  H = {},
  U = {},
  nt = !1;
const W = {},
  G = { config: W },
  K = {
    mono: {},
    binding: {},
    internal: U,
    module: G,
    loaderHelpers: V,
    runtimeHelpers: B,
    globalizationHelpers: tt,
    api: H,
  };
function q(e, t) {
  if (e) return;
  let n = `Assert failed: ` + (typeof t == `function` ? t() : t),
    r = Error(n);
  (h(n, r), B.nativeAbort(r));
}
function J() {
  return V.exitCode !== void 0;
}
function rt() {
  return B.runtimeReady && !J();
}
function it() {
  (J() &&
    q(
      !1,
      `.NET runtime already exited with ${V.exitCode} ${V.exitReason}. You can use runtime.runMain() which doesn't exit the runtime.`,
    ),
    B.runtimeReady ||
      q(
        !1,
        `.NET runtime didn't start yet. Please call dotnet.create() first.`,
      ));
}
function at() {
  R &&
    (globalThis.addEventListener(`unhandledrejection`, lt),
    globalThis.addEventListener(`error`, ut));
}
let Y, X;
function ot(e) {
  (X && X(e), Z(e, V.exitReason));
}
function st(e) {
  (Y && Y(e || V.exitReason), Z(1, e || V.exitReason));
}
function Z(t, n) {
  var r;
  let i = n && typeof n == `object`;
  t = i && typeof n.status == `number` ? n.status : t === void 0 ? -1 : t;
  let a = i && typeof n.message == `string` ? n.message : `` + n;
  (((n = i
    ? n
    : B.ExitStatus
      ? (function (e, t) {
          let n = new B.ExitStatus(e);
          return ((n.message = t), (n.toString = () => t), n);
        })(t, a)
      : Error(`Exit with code ` + t + ` ` + a)).status = t),
    n.message || (n.message = a));
  let o = `` + (n.stack || Error().stack);
  try {
    Object.defineProperty(n, "stack", { get: () => o });
  } catch {}
  let s = !!n.silent;
  if (((n.silent = !0), J()))
    V.diagnosticTracing && p(`mono_exit called after exit`);
  else {
    try {
      (G.onAbort == st && (G.onAbort = Y),
        G.onExit == ot && (G.onExit = X),
        R &&
          (globalThis.removeEventListener(`unhandledrejection`, lt),
          globalThis.removeEventListener(`error`, ut)),
        B.runtimeReady
          ? (B.jiterpreter_dump_stats && B.jiterpreter_dump_stats(!1),
            t === 0 &&
              (r = V.config) != null &&
              r.interopCleanupOnExit &&
              B.forceDisposeProxies(!0, !0))
          : (V.diagnosticTracing && p(`abort_startup, reason: ${n}`),
            (function (e) {
              (V.allDownloadsQueued.promise_control.reject(e),
                V.allDownloadsFinished.promise_control.reject(e),
                V.afterConfigLoaded.promise_control.reject(e),
                V.wasmCompilePromise.promise_control.reject(e),
                V.runtimeModuleLoaded.promise_control.reject(e),
                B.dotnetReady &&
                  (B.dotnetReady.promise_control.reject(e),
                  B.afterInstantiateWasm.promise_control.reject(e),
                  B.beforePreInit.promise_control.reject(e),
                  B.afterPreInit.promise_control.reject(e),
                  B.afterPreRun.promise_control.reject(e),
                  B.beforeOnRuntimeInitialized.promise_control.reject(e),
                  B.afterOnRuntimeInitialized.promise_control.reject(e),
                  B.afterPostRun.promise_control.reject(e)));
            })(n)));
    } catch (e) {
      m(`mono_exit A failed`, e);
    }
    try {
      s ||
        ((function (e, t) {
          if (e !== 0 && t) {
            let e = B.ExitStatus && t instanceof B.ExitStatus ? p : h;
            typeof t == `string`
              ? e(t)
              : (t.stack === void 0 && (t.stack = Error().stack + ``),
                t.message
                  ? e(
                      B.stringify_as_error_with_stack
                        ? B.stringify_as_error_with_stack(
                            t.message +
                              `
` +
                              t.stack,
                          )
                        : t.message +
                            `
` +
                            t.stack,
                    )
                  : e(JSON.stringify(t)));
          }
          !L &&
            V.config &&
            (V.config.logExitCode
              ? V.config.forwardConsoleLogsToWS
                ? ae(`WASM EXIT ` + e)
                : ne(`WASM EXIT ` + e)
              : V.config.forwardConsoleLogsToWS && ae());
        })(t, n),
        (function (e) {
          if (R && !L && V.config && V.config.appendElementOnExit && document) {
            let t = document.createElement(`label`);
            ((t.id = `tests_done`),
              e !== 0 && (t.style.background = `red`),
              (t.innerHTML = `` + e),
              document.body.appendChild(t));
          }
        })(t));
    } catch (e) {
      m(`mono_exit B failed`, e);
    }
    ((V.exitCode = t),
      V.exitReason || (V.exitReason = n),
      !L && B.runtimeReady && G.runtimeKeepalivePop());
  }
  if (V.config && V.config.asyncFlushOnExit && t === 0)
    throw (
      (async () => {
        try {
          await (async function () {
            try {
              let t = await import(
                  /*! webpackIgnore: true */
                  `./__vite-browser-external-8d84b8b2b7ff.js`
                ).then((t) => e(t.default)),
                n = (e) =>
                  new Promise((t, n) => {
                    (e.on(`error`, n), e.end(``, `utf8`, t));
                  }),
                r = n(t.stderr),
                i = n(t.stdout),
                a,
                o = new Promise((e) => {
                  a = setTimeout(() => e(`timeout`), 1e3);
                });
              (await Promise.race([Promise.all([i, r]), o]), clearTimeout(a));
            } catch (e) {
              h(`flushing std* streams failed: ${e}`);
            }
          })();
        } finally {
          ct(t, n);
        }
      })(),
      n
    );
  ct(t, n);
}
function ct(e, t) {
  if (B.runtimeReady && B.nativeExit)
    try {
      B.nativeExit(e);
    } catch (e) {
      !B.ExitStatus ||
        e instanceof B.ExitStatus ||
        m(`set_exit_code_and_quit_now failed: ` + e.toString());
    }
  if (e !== 0 || !R)
    throw (I && U.process ? U.process.exit(e) : B.quit && B.quit(e, t), t);
}
function lt(e) {
  dt(e, e.reason, `rejection`);
}
function ut(e) {
  dt(e, e.error, `error`);
}
function dt(e, t, n) {
  e.preventDefault();
  try {
    ((t ||= Error(`Unhandled ` + n)),
      t.stack === void 0 && (t.stack = Error().stack),
      (t.stack += ``),
      t.silent || (h(`Unhandled error:`, t), Z(1, t)));
  } catch {}
}
(function (e) {
  if (nt) throw Error(`Loader module already loaded`);
  ((nt = !0),
    (B = e.runtimeHelpers),
    (tt = e.globalizationHelpers),
    (V = e.loaderHelpers),
    (H = e.api),
    (U = e.internal),
    Object.assign(H, { INTERNAL: U, invokeLibraryInitializers: M }),
    Object.assign(e.module, { config: N(W, { environmentVariables: {} }) }));
  let r = {
      mono_wasm_bindings_is_ready: !1,
      config: e.module.config,
      diagnosticTracing: !1,
      nativeAbort: (e) => {
        throw e || Error(`abort`);
      },
      nativeExit: (e) => {
        throw Error(`exit:` + e);
      },
    },
    s = {
      gitHash: `3879076d9a06ce098d37c3882fb1845a6627335b`,
      config: e.module.config,
      diagnosticTracing: !1,
      maxParallelDownloads: 16,
      enableDownloadRetry: !0,
      _loaded_files: [],
      loadedFiles: [],
      loadedAssemblies: [],
      libraryInitializers: [],
      workerNextNumber: 1,
      actual_downloaded_assets_count: 0,
      actual_instantiated_assets_count: 0,
      expected_downloaded_assets_count: 0,
      expected_instantiated_assets_count: 0,
      afterConfigLoaded: i(),
      allDownloadsQueued: i(),
      allDownloadsFinished: i(),
      wasmCompilePromise: i(),
      runtimeModuleLoaded: i(),
      loadingWorkers: i(),
      is_exited: J,
      is_runtime_running: rt,
      assert_runtime_running: it,
      mono_exit: Z,
      createPromiseController: i,
      getPromiseController: a,
      assertIsControllablePromise: o,
      mono_download_assets: A,
      resolve_single_asset_path: k,
      setup_proxy_console: ie,
      set_thread_prefix: ee,
      logDownloadStatsToConsole: me,
      purgeUnusedCacheEntriesAsync: he,
      installUnhandledErrorHandler: at,
      retrieve_asset_download: Ie,
      invokeLibraryInitializers: M,
      exceptions: t,
      simd: n,
    };
  (Object.assign(B, r), Object.assign(V, s));
})(K);
let Q,
  $,
  ft = !1,
  pt = !1;
async function mt(t) {
  if (!pt) {
    if (
      ((pt = !0),
      R &&
        V.config.forwardConsoleLogsToWS &&
        globalThis.WebSocket !== void 0 &&
        ie(`main`, globalThis.console, globalThis.location.origin),
      G || q(!1, `Null moduleConfig`),
      V.config || q(!1, `Null moduleConfig.config`),
      typeof t == `function`)
    ) {
      let e = t(K.api);
      if (e.ready) throw Error(`Module.ready couldn't be redefined.`);
      (Object.assign(G, e), P(G, e));
    } else {
      if (typeof t != `object`)
        throw Error(
          `Can't use moduleFactory callback of createDotnetRuntime function.`,
        );
      P(G, t);
    }
    await (async function (t) {
      if (I) {
        let t = await import(
          /*! webpackIgnore: true */
          `./__vite-browser-external-8d84b8b2b7ff.js`
        ).then((t) => e(t.default));
        if (t.versions.node.split(`.`)[0] < 14)
          throw Error(
            `NodeJS at '${t.execPath}' has too low version '${t.versions.node}', please use at least 14. See also https://aka.ms/dotnet-wasm-features`,
          );
      }
      let n = import.meta.url,
        r = n.indexOf(`?`);
      /*! webpackIgnore: true */
      var i;
      if (
        (r > 0 && (V.modulesUniqueQuery = n.substring(r)),
        (V.scriptUrl = n.replace(/\\/g, `/`).replace(/[?#].*/, ``)),
        (V.scriptDirectory =
          (i = V.scriptUrl).slice(0, i.lastIndexOf(`/`)) + `/`),
        (V.locateFile = (e) =>
          `URL` in globalThis && globalThis.URL !== xe
            ? new URL(e, V.scriptDirectory).toString()
            : Ee(e)
              ? e
              : V.scriptDirectory + e),
        (V.fetch_like = Se),
        (V.out = console.log),
        (V.err = console.error),
        (V.onDownloadResourceProgress = t.onDownloadResourceProgress),
        R && globalThis.navigator)
      ) {
        let e = globalThis.navigator,
          t = e.userAgentData && e.userAgentData.brands;
        t && t.length > 0
          ? (V.isChromium = t.some(
              (e) =>
                e.brand === `Google Chrome` ||
                e.brand === `Microsoft Edge` ||
                e.brand === `Chromium`,
            ))
          : e.userAgent &&
            ((V.isChromium = e.userAgent.includes(`Chrome`)),
            (V.isFirefox = e.userAgent.includes(`Firefox`)));
      }
      ((U.require = I
        ? await import(
            /*! webpackIgnore: true */
            `./__vite-browser-external-8d84b8b2b7ff.js`
          )
            .then((t) => e(t.default))
            .then((e) =>
              e.createRequire(
                /*! webpackIgnore: true */
                import.meta.url,
              ),
            )
        : Promise.resolve(() => {
            throw Error(`require not supported`);
          })),
        globalThis.URL === void 0 && (globalThis.URL = xe));
    })(G);
  }
}
async function ht(e) {
  return (
    await mt(e),
    (Y = G.onAbort),
    (X = G.onExit),
    (G.onAbort = st),
    (G.onExit = ot),
    G.ENVIRONMENT_IS_PTHREAD
      ? (async function () {
          ((function () {
            let e = new MessageChannel(),
              t = e.port1,
              n = e.port2;
            (t.addEventListener(
              `message`,
              (e) => {
                var r = JSON.parse(e.data.config),
                  i = JSON.parse(e.data.monoThreadInfo);
                (ft
                  ? V.diagnosticTracing && p(`mono config already received`)
                  : (N(V.config, r),
                    (B.monoThreadInfo = i),
                    F(),
                    V.diagnosticTracing && p(`mono config received`),
                    (ft = !0),
                    V.afterConfigLoaded.promise_control.resolve(V.config),
                    R &&
                      r.forwardConsoleLogsToWS &&
                      globalThis.WebSocket !== void 0 &&
                      V.setup_proxy_console(
                        `worker-idle`,
                        console,
                        globalThis.location.origin,
                      )),
                  t.close(),
                  n.close());
              },
              { once: !0 },
            ),
              t.start(),
              self.postMessage(
                { __mono_message__: { monoCmd: `preload`, port: n } },
                [n],
              ));
          })(),
            await V.afterConfigLoaded.promise,
            (function () {
              let e = V.config;
              e.assets || q(!1, `config.assets must be defined`);
              for (let t of e.assets) (O(t), je[t.behavior] && x.push(t));
            })(),
            setTimeout(async () => {
              try {
                await A();
              } catch (e) {
                Z(1, e);
              }
            }, 0));
          let e = gt();
          return (await _t(await Promise.all(e)), G);
        })()
      : (async function () {
          (await $e(G), Pe());
          let e = gt();
          return (
            await _e(),
            (async function () {
              try {
                let e = k(`dotnetwasm`);
                (await Le(e),
                  (e &&
                    e.pendingDownloadInternal &&
                    e.pendingDownloadInternal.response) ||
                    q(!1, `Can't load dotnet.native.wasm`));
                let t = await e.pendingDownloadInternal.response,
                  n =
                    t.headers && t.headers.get
                      ? t.headers.get(`Content-Type`)
                      : void 0,
                  r;
                if (
                  typeof WebAssembly.compileStreaming == `function` &&
                  n === `application/wasm`
                )
                  r = await WebAssembly.compileStreaming(t);
                else {
                  R &&
                    n !== `application/wasm` &&
                    m(
                      `WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.`,
                    );
                  let e = await t.arrayBuffer();
                  (V.diagnosticTracing && p(`instantiate_wasm_module buffered`),
                    (r = z
                      ? await Promise.resolve(new WebAssembly.Module(e))
                      : await WebAssembly.compile(e)));
                }
                ((e.pendingDownloadInternal = null),
                  (e.pendingDownload = null),
                  (e.buffer = null),
                  (e.moduleExports = null),
                  V.wasmCompilePromise.promise_control.resolve(r));
              } catch (e) {
                V.wasmCompilePromise.promise_control.reject(e);
              }
            })(),
            setTimeout(async () => {
              try {
                (ye(), await A());
              } catch (e) {
                Z(1, e);
              }
            }, 0),
            await _t(await Promise.all(e)),
            await B.dotnetReady.promise,
            await qe(V.config.resources?.modulesAfterRuntimeReady),
            await M(`onRuntimeReady`, [K.api]),
            H
          );
        })()
  );
}
function gt() {
  let e = k(`js-module-runtime`),
    t = k(`js-module-native`);
  return (
    (Q && $) ||
      (typeof e.moduleExports == `object`
        ? (Q = e.moduleExports)
        : (V.diagnosticTracing &&
            p(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),
          (Q = import(
            /*! webpackIgnore: true */
            e.resolvedUrl
          ))),
      typeof t.moduleExports == `object`
        ? ($ = t.moduleExports)
        : (V.diagnosticTracing &&
            p(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),
          ($ = import(
            /*! webpackIgnore: true */
            t.resolvedUrl
          )))),
    [Q, $]
  );
}
async function _t(e) {
  let {
      initializeExports: t,
      initializeReplacements: n,
      configureRuntimeStartup: r,
      configureEmscriptenStartup: i,
      configureWorkerStartup: a,
      setRuntimeGlobals: o,
      passEmscriptenInternals: s,
    } = e[0],
    { default: c } = e[1];
  if ((o(K), t(K), V.config.globalizationMode === `hybrid`)) {
    let { initHybrid: e } = await (async function () {
      let e,
        t = k(`js-module-globalization`);
      return (
        typeof t.moduleExports == `object`
          ? (e = t.moduleExports)
          : (p(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),
            (e = import(
              /*! webpackIgnore: true */
              t.resolvedUrl
            ))),
        await e
      );
    })();
    e(tt, B);
  }
  (await r(G),
    V.runtimeModuleLoaded.promise_control.resolve(),
    c(
      (e) => (
        Object.assign(G, {
          ready: e.ready,
          __dotnet_runtime: {
            initializeReplacements: n,
            configureEmscriptenStartup: i,
            configureWorkerStartup: a,
            passEmscriptenInternals: s,
          },
        }),
        G
      ),
    ).catch((e) => {
      throw e.message && e.message.toLowerCase().includes(`out of memory`)
        ? Error(
            `.NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize. See also https://aka.ms/dotnet-wasm-features`,
          )
        : e;
    }));
}
const vt = new (class {
  withModuleConfig(e) {
    try {
      return (P(G, e), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withOnConfigLoaded(e) {
    try {
      return (P(G, { onConfigLoaded: e }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withConsoleForwarding() {
    try {
      return (N(W, { forwardConsoleLogsToWS: !0 }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withExitOnUnhandledError() {
    try {
      return (N(W, { exitOnUnhandledError: !0 }), at(), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withAsyncFlushOnExit() {
    try {
      return (N(W, { asyncFlushOnExit: !0 }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withExitCodeLogging() {
    try {
      return (N(W, { logExitCode: !0 }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withElementOnExit() {
    try {
      return (N(W, { appendElementOnExit: !0 }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withInteropCleanupOnExit() {
    try {
      return (N(W, { interopCleanupOnExit: !0 }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withDumpThreadsOnNonZeroExit() {
    try {
      return (N(W, { dumpThreadsOnNonZeroExit: !0 }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withWaitingForDebugger(e) {
    try {
      return (N(W, { waitForDebugger: e }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withInterpreterPgo(e, t) {
    try {
      return (
        N(W, { interpreterPgo: e, interpreterPgoSaveDelay: t }),
        W.runtimeOptions
          ? W.runtimeOptions.push(`--interp-pgo-recording`)
          : (W.runtimeOptions = [`--interp-pgo-recording`]),
        this
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withConfig(e) {
    try {
      return (N(W, e), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withConfigSrc(e) {
    try {
      return (
        (e && typeof e == `string`) || q(!1, `must be file path or URL`),
        P(G, { configSrc: e }),
        this
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withVirtualWorkingDirectory(e) {
    try {
      return (
        (e && typeof e == `string`) || q(!1, `must be directory path`),
        N(W, { virtualWorkingDirectory: e }),
        this
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withEnvironmentVariable(e, t) {
    try {
      let n = {};
      return ((n[e] = t), N(W, { environmentVariables: n }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withEnvironmentVariables(e) {
    try {
      return (
        (e && typeof e == `object`) || q(!1, `must be dictionary object`),
        N(W, { environmentVariables: e }),
        this
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withDiagnosticTracing(e) {
    try {
      return (
        typeof e != `boolean` && q(!1, `must be boolean`),
        N(W, { diagnosticTracing: e }),
        this
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withDebugging(e) {
    try {
      return (
        (e != null && typeof e == `number`) || q(!1, `must be number`),
        N(W, { debugLevel: e }),
        this
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withApplicationArguments(...e) {
    try {
      return (
        (e && Array.isArray(e)) || q(!1, `must be array of strings`),
        N(W, { applicationArguments: e }),
        this
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withRuntimeOptions(e) {
    try {
      return (
        (e && Array.isArray(e)) || q(!1, `must be array of strings`),
        W.runtimeOptions ? W.runtimeOptions.push(...e) : (W.runtimeOptions = e),
        this
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withMainAssembly(e) {
    try {
      return (N(W, { mainAssemblyName: e }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withApplicationArgumentsFromQuery() {
    try {
      if (!globalThis.window)
        throw Error(`Missing window to the query parameters from`);
      if (globalThis.URLSearchParams === void 0)
        throw Error(`URLSearchParams is supported`);
      let e = new URLSearchParams(globalThis.window.location.search).getAll(
        `arg`,
      );
      return this.withApplicationArguments(...e);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withApplicationEnvironment(e) {
    try {
      return (N(W, { applicationEnvironment: e }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withApplicationCulture(e) {
    try {
      return (N(W, { applicationCulture: e }), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  withResourceLoader(e) {
    try {
      return ((V.loadBootResource = e), this);
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  async download() {
    try {
      await (async function () {
        (mt(G),
          await $e(G),
          Pe(),
          await _e(),
          ye(),
          A(),
          await V.allDownloadsFinished.promise);
      })();
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  async create() {
    try {
      return (
        (this.instance ||= await (async function () {
          return (await ht(G), K.api);
        })()),
        this.instance
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
  async run() {
    try {
      return (
        G.config || q(!1, `Null moduleConfig.config`),
        this.instance || (await this.create()),
        this.instance.runMainAndExit()
      );
    } catch (e) {
      throw (Z(1, e), e);
    }
  }
})();
(z ||
  typeof globalThis.URL == `function` ||
  q(
    !1,
    `This browser/engine doesn't support URL API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features`,
  ),
  typeof globalThis.BigInt64Array != `function` &&
    q(
      !1,
      `This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features`,
    ));
export { vt as dotnet };
//# sourceMappingURL=dotnet-8b6430468111.js.map
