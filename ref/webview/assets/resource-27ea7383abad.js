import { i as e, n as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ln as n,
  Adn as r,
  Bdn as i,
  Bln as a,
  Gdn as o,
  Hdn as s,
  Idn as c,
  Iln as l,
  Ldn as u,
  Lln as d,
  Ndn as f,
  Rdn as p,
  Sdn as m,
  Tdn as h,
  Uln as g,
  Wdn as _,
  a1t as ee,
  aun as v,
  bdn as y,
  cdn as te,
  ifn as ne,
  iun as b,
  ldn as x,
  tun as S,
  udn as C,
  vYt as w,
  xdn as T,
} from "./app-shared-122c56612a72.js";
function E() {
  return (E = t(() => {
    v();
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = t(() => {
    (v(),
      E(),
      r(),
      ((t) =>
        typeof e < `u`
          ? e
          : typeof Proxy < `u`
            ? new Proxy(t, { get: (t, n) => (typeof e < `u` ? e : t)[n] })
            : t)(function (t) {
        if (typeof e < `u`) return e.apply(this, arguments);
        throw Error(`Dynamic require of "` + t + `" is not supported`);
      }),
      (D = _([f(`light`), f(`dark`)]).describe(
        `Color theme preference for the host environment.`,
      )),
      (O = _([f(`inline`), f(`fullscreen`), f(`pip`)]).describe(
        `Display mode for UI presentation.`,
      )),
      (k = _([
        f(`--color-background-primary`),
        f(`--color-background-secondary`),
        f(`--color-background-tertiary`),
        f(`--color-background-inverse`),
        f(`--color-background-ghost`),
        f(`--color-background-info`),
        f(`--color-background-danger`),
        f(`--color-background-success`),
        f(`--color-background-warning`),
        f(`--color-background-disabled`),
        f(`--color-text-primary`),
        f(`--color-text-secondary`),
        f(`--color-text-tertiary`),
        f(`--color-text-inverse`),
        f(`--color-text-ghost`),
        f(`--color-text-info`),
        f(`--color-text-danger`),
        f(`--color-text-success`),
        f(`--color-text-warning`),
        f(`--color-text-disabled`),
        f(`--color-border-primary`),
        f(`--color-border-secondary`),
        f(`--color-border-tertiary`),
        f(`--color-border-inverse`),
        f(`--color-border-ghost`),
        f(`--color-border-info`),
        f(`--color-border-danger`),
        f(`--color-border-success`),
        f(`--color-border-warning`),
        f(`--color-border-disabled`),
        f(`--color-ring-primary`),
        f(`--color-ring-secondary`),
        f(`--color-ring-inverse`),
        f(`--color-ring-info`),
        f(`--color-ring-danger`),
        f(`--color-ring-success`),
        f(`--color-ring-warning`),
        f(`--font-sans`),
        f(`--font-mono`),
        f(`--font-weight-normal`),
        f(`--font-weight-medium`),
        f(`--font-weight-semibold`),
        f(`--font-weight-bold`),
        f(`--font-text-xs-size`),
        f(`--font-text-sm-size`),
        f(`--font-text-md-size`),
        f(`--font-text-lg-size`),
        f(`--font-heading-xs-size`),
        f(`--font-heading-sm-size`),
        f(`--font-heading-md-size`),
        f(`--font-heading-lg-size`),
        f(`--font-heading-xl-size`),
        f(`--font-heading-2xl-size`),
        f(`--font-heading-3xl-size`),
        f(`--font-text-xs-line-height`),
        f(`--font-text-sm-line-height`),
        f(`--font-text-md-line-height`),
        f(`--font-text-lg-line-height`),
        f(`--font-heading-xs-line-height`),
        f(`--font-heading-sm-line-height`),
        f(`--font-heading-md-line-height`),
        f(`--font-heading-lg-line-height`),
        f(`--font-heading-xl-line-height`),
        f(`--font-heading-2xl-line-height`),
        f(`--font-heading-3xl-line-height`),
        f(`--border-radius-xs`),
        f(`--border-radius-sm`),
        f(`--border-radius-md`),
        f(`--border-radius-lg`),
        f(`--border-radius-xl`),
        f(`--border-radius-full`),
        f(`--border-width-regular`),
        f(`--shadow-hairline`),
        f(`--shadow-sm`),
        f(`--shadow-md`),
        f(`--shadow-lg`),
      ]).describe(`CSS variable keys available to MCP apps for theming.`)),
      (A = i(
        k.describe(`Style variables for theming MCP apps.

Individual style keys are optional - hosts may provide any subset of these values.
Values are strings containing CSS values (colors, sizes, font stacks, etc.).

Note: This type uses \`Record<K, string | undefined>\` rather than \`Partial<Record<K, string>>\`
for compatibility with Zod schema generation. Both are functionally equivalent for validation.`),
        _([s(), y()]).describe(`Style variables for theming MCP apps.

Individual style keys are optional - hosts may provide any subset of these values.
Values are strings containing CSS values (colors, sizes, font stacks, etc.).

Note: This type uses \`Record<K, string | undefined>\` rather than \`Partial<Record<K, string>>\`
for compatibility with Zod schema generation. Both are functionally equivalent for validation.`),
      ).describe(`Style variables for theming MCP apps.

Individual style keys are optional - hosts may provide any subset of these values.
Values are strings containing CSS values (colors, sizes, font stacks, etc.).

Note: This type uses \`Record<K, string | undefined>\` rather than \`Partial<Record<K, string>>\`
for compatibility with Zod schema generation. Both are functionally equivalent for validation.`)),
      p({
        method: f(`ui/open-link`),
        params: p({ url: s().describe(`URL to open in the host's browser`) }),
      }),
      p({
        isError: h()
          .optional()
          .describe(
            `True if the host failed to open the URL (e.g., due to security policy).`,
          ),
      }).passthrough(),
      p({
        isError: h()
          .optional()
          .describe(
            `True if the download failed (e.g., user cancelled or host denied).`,
          ),
      }).passthrough(),
      p({
        isError: h()
          .optional()
          .describe(
            `True if the host rejected or failed to deliver the message.`,
          ),
      }).passthrough(),
      p({ method: f(`ui/notifications/sandbox-proxy-ready`), params: p({}) }),
      (j = p({
        connectDomains: m(s()).optional()
          .describe(`Origins for network requests (fetch/XHR/WebSocket).

- Maps to CSP \`connect-src\` directive
- Empty or omitted → no network connections (secure default)`),
        resourceDomains: m(s())
          .optional()
          .describe(
            "Origins for static resources (images, scripts, stylesheets, fonts, media).\n\n- Maps to CSP `img-src`, `script-src`, `style-src`, `font-src`, `media-src` directives\n- Wildcard subdomains supported: `https://*.example.com`\n- Empty or omitted → no network resources (secure default)",
          ),
        frameDomains: m(s())
          .optional()
          .describe(
            "Origins for nested iframes.\n\n- Maps to CSP `frame-src` directive\n- Empty or omitted → no nested iframes allowed (`frame-src 'none'`)",
          ),
        baseUriDomains: m(s())
          .optional()
          .describe(
            "Allowed base URIs for the document.\n\n- Maps to CSP `base-uri` directive\n- Empty or omitted → only same origin allowed (`base-uri 'self'`)",
          ),
      })),
      (M = p({
        camera: p({}).optional().describe(`Request camera access.

Maps to Permission Policy \`camera\` feature.`),
        microphone: p({}).optional().describe(`Request microphone access.

Maps to Permission Policy \`microphone\` feature.`),
        geolocation: p({}).optional().describe(`Request geolocation access.

Maps to Permission Policy \`geolocation\` feature.`),
        clipboardWrite: p({}).optional()
          .describe(`Request clipboard write access.

Maps to Permission Policy \`clipboard-write\` feature.`),
      })),
      p({
        method: f(`ui/notifications/size-changed`),
        params: p({
          width: u().optional().describe(`New width in pixels.`),
          height: u().optional().describe(`New height in pixels.`),
        }),
      }),
      p({
        method: f(`ui/notifications/tool-input`),
        params: p({
          arguments: i(
            s(),
            o().describe(`Complete tool call arguments as key-value pairs.`),
          )
            .optional()
            .describe(`Complete tool call arguments as key-value pairs.`),
        }),
      }),
      p({
        method: f(`ui/notifications/tool-input-partial`),
        params: p({
          arguments: i(
            s(),
            o().describe(
              `Partial tool call arguments (incomplete, may change).`,
            ),
          )
            .optional()
            .describe(`Partial tool call arguments (incomplete, may change).`),
        }),
      }),
      p({
        method: f(`ui/notifications/tool-cancelled`),
        params: p({
          reason: s()
            .optional()
            .describe(
              `Optional reason for the cancellation (e.g., "user action", "timeout").`,
            ),
        }),
      }),
      (N = p({ fonts: s().optional() })),
      (P = p({
        variables: A.optional().describe(`CSS variables for theming the app.`),
        css: N.optional().describe(`CSS blocks that apps can inject.`),
      })),
      p({ method: f(`ui/resource-teardown`), params: p({}) }),
      i(s(), o()),
      (F = p({
        text: p({}).optional().describe(`Host supports text content blocks.`),
        image: p({}).optional().describe(`Host supports image content blocks.`),
        audio: p({}).optional().describe(`Host supports audio content blocks.`),
        resource: p({})
          .optional()
          .describe(`Host supports resource content blocks.`),
        resourceLink: p({})
          .optional()
          .describe(`Host supports resource link content blocks.`),
        structuredContent: p({})
          .optional()
          .describe(`Host supports structured content.`),
      })),
      p({
        method: f(`ui/notifications/request-teardown`),
        params: p({}).optional(),
      }),
      (I = p({
        experimental: i(
          s(),
          i(s(), T()).describe(`Experimental features keyed by identifier.`),
        )
          .optional()
          .describe(`Experimental features keyed by identifier.`),
        openLinks: p({})
          .optional()
          .describe(`Host supports opening external URLs.`),
        downloadFile: p({})
          .optional()
          .describe(`Host supports file downloads via ui/download-file.`),
        serverTools: p({
          listChanged: h()
            .optional()
            .describe(`Host supports tools/list_changed notifications.`),
        })
          .optional()
          .describe(`Host can proxy tool calls to the MCP server.`),
        serverResources: p({
          listChanged: h()
            .optional()
            .describe(`Host supports resources/list_changed notifications.`),
        })
          .optional()
          .describe(`Host can proxy resource reads to the MCP server.`),
        logging: p({}).optional().describe(`Host accepts log messages.`),
        sandbox: p({
          permissions: M.optional().describe(
            `Permissions granted by the host (camera, microphone, geolocation).`,
          ),
          csp: j.optional().describe(`CSP domains approved by the host.`),
        })
          .optional()
          .describe(`Sandbox configuration applied by the host.`),
        updateModelContext: F.optional().describe(
          `Host accepts context updates (ui/update-model-context) to be included in the model's context for future turns.`,
        ),
        message: F.optional().describe(
          `Host supports receiving content messages (ui/message) from the view.`,
        ),
        sampling: p({
          tools: p({})
            .optional()
            .describe(
              "Host supports tool use via `tools` and `toolChoice` parameters.",
            ),
        })
          .optional()
          .describe(
            "Host supports LLM sampling (sampling/createMessage) from the view.\nMirrors the MCP `ClientCapabilities.sampling` shape so hosts can pass it through.",
          ),
      })),
      (L = p({
        experimental: i(
          s(),
          i(s(), T()).describe(`Experimental features keyed by identifier.`),
        )
          .optional()
          .describe(`Experimental features keyed by identifier.`),
        tools: p({
          listChanged: h()
            .optional()
            .describe(`App supports tools/list_changed notifications.`),
        })
          .optional()
          .describe(`App exposes MCP-style tools that the host can call.`),
        availableDisplayModes: m(O)
          .optional()
          .describe(`Display modes the app supports.`),
      })),
      p({
        method: f(`ui/notifications/initialized`),
        params: p({}).optional(),
      }),
      p({
        csp: j
          .optional()
          .describe(`Content Security Policy configuration for UI resources.`),
        permissions: M.optional().describe(
          `Sandbox permissions requested by the UI resource.`,
        ),
        domain: s().optional().describe(`Dedicated origin for view sandbox.

Useful when views need stable, dedicated origins for OAuth callbacks, CORS policies, or API key allowlists.

**Host-dependent:** The format and validation rules for this field are determined by each host. Servers MUST consult host-specific documentation for the expected domain format. Common patterns include:
- Hash-based subdomains (e.g., \`{hash}.claudemcpcontent.com\`)
- URL-derived subdomains (e.g., \`www-example-com.oaiusercontent.com\`)

If omitted, host uses default sandbox origin (typically per-conversation).`),
        prefersBorder: h().optional()
          .describe(`Visual boundary preference - true if view prefers a visible border.

Boolean requesting whether a visible border and background is provided by the host. Specifying an explicit value for this is recommended because hosts' defaults may vary.

- \`true\`: request visible border + background
- \`false\`: request no visible border + background
- omitted: host decides border`),
      }),
      p({
        method: f(`ui/request-display-mode`),
        params: p({ mode: O.describe(`The display mode being requested.`) }),
      }),
      p({
        mode: O.describe(
          `The display mode that was actually set. May differ from requested if not supported.`,
        ),
      }).passthrough(),
      (R = _([f(`model`), f(`app`)]).describe(
        `Tool visibility scope - who can access the tool.`,
      )),
      p({
        resourceUri: s().optional(),
        visibility: m(R).optional()
          .describe(`Who can access this tool. Default: ["model", "app"]
- "model": Tool visible to and callable by the agent
- "app": Tool callable by the app from this server only`),
        csp: c().optional(),
        permissions: c().optional(),
      }),
      p({
        mimeTypes: m(s())
          .optional()
          .describe(
            'Array of supported MIME types for UI resources.\nMust include `"text/html;profile=mcp-app"` for MCP Apps support.',
          ),
      }),
      p({
        method: f(`ui/download-file`),
        params: p({
          contents: m(_([a, S])).describe(
            `Resource contents to download — embedded (inline data) or linked (host fetches). Uses standard MCP resource types.`,
          ),
        }),
      }),
      p({
        method: f(`ui/message`),
        params: p({
          role: f(`user`).describe(
            `Message role, currently only "user" is supported.`,
          ),
          content: m(d).describe(`Message content blocks (text, image, etc.).`),
        }),
      }),
      p({
        method: f(`ui/notifications/sandbox-resource-ready`),
        params: p({
          html: s().describe(`HTML content to load into the inner iframe.`),
          sandbox: s()
            .optional()
            .describe(
              `Optional override for the inner iframe's sandbox attribute.`,
            ),
          csp: j
            .optional()
            .describe(`CSP configuration from resource metadata.`),
          permissions: M.optional().describe(
            `Sandbox permissions from resource metadata.`,
          ),
        }),
      }),
      p({
        method: f(`ui/notifications/tool-result`),
        params: l.describe(`Standard MCP tool execution result.`),
      }),
      (z = p({
        toolInfo: p({
          id: n.optional().describe(`JSON-RPC id of the tools/call request.`),
          tool: b.describe(`Tool definition including name, inputSchema, etc.`),
        })
          .optional()
          .describe(`Metadata of the tool call that instantiated this App.`),
        theme: D.optional().describe(`Current color theme preference.`),
        styles: P.optional().describe(
          `Style configuration for theming the app.`,
        ),
        displayMode: O.optional().describe(
          `How the UI is currently displayed.`,
        ),
        availableDisplayModes: m(O)
          .optional()
          .describe(`Display modes the host supports.`),
        containerDimensions: _([
          p({ height: u().describe(`Fixed container height in pixels.`) }),
          p({
            maxHeight: _([u(), y()])
              .optional()
              .describe(`Maximum container height in pixels.`),
          }),
        ])
          .and(
            _([
              p({ width: u().describe(`Fixed container width in pixels.`) }),
              p({
                maxWidth: _([u(), y()])
                  .optional()
                  .describe(`Maximum container width in pixels.`),
              }),
            ]),
          )
          .optional()
          .describe(`Container dimensions. Represents the dimensions of the iframe or other
container holding the app. Specify either width or maxWidth, and either height or maxHeight.`),
        locale: s()
          .optional()
          .describe(`User's language and region preference in BCP 47 format.`),
        timeZone: s().optional().describe(`User's timezone in IANA format.`),
        userAgent: s().optional().describe(`Host application identifier.`),
        platform: _([f(`web`), f(`desktop`), f(`mobile`)])
          .optional()
          .describe(`Platform type for responsive design decisions.`),
        deviceCapabilities: p({
          touch: h()
            .optional()
            .describe(`Whether the device supports touch input.`),
          hover: h()
            .optional()
            .describe(`Whether the device supports hover interactions.`),
        })
          .optional()
          .describe(`Device input capabilities.`),
        safeAreaInsets: p({
          top: u().describe(`Top safe area inset in pixels.`),
          right: u().describe(`Right safe area inset in pixels.`),
          bottom: u().describe(`Bottom safe area inset in pixels.`),
          left: u().describe(`Left safe area inset in pixels.`),
        })
          .optional()
          .describe(`Mobile safe area boundaries in pixels.`),
      }).passthrough()),
      p({
        method: f(`ui/notifications/host-context-changed`),
        params: z.describe(
          `Partial context update containing only changed fields.`,
        ),
      }),
      (B = p({
        method: f(`ui/update-model-context`),
        params: p({
          content: m(d)
            .optional()
            .describe(`Context content blocks (text, image, etc.).`),
          structuredContent: i(
            s(),
            o().describe(
              `Structured content for machine-readable context data.`,
            ),
          )
            .optional()
            .describe(`Structured content for machine-readable context data.`),
        }),
      })),
      p({
        method: f(`ui/initialize`),
        params: p({
          appInfo: g.describe(`App identification (name and version).`),
          appCapabilities: L.describe(
            `Features and capabilities this app provides.`,
          ),
          protocolVersion: s().describe(`Protocol version this app supports.`),
        }),
      }),
      p({
        protocolVersion: s().describe(
          `Negotiated protocol version string (e.g., "2025-11-21").`,
        ),
        hostInfo: g.describe(`Host application identification and version.`),
        hostCapabilities: I.describe(
          `Features and capabilities provided by the host.`,
        ),
        hostContext: z.describe(`Rich context about the host environment.`),
      }).passthrough());
  }))();
}
function H(e) {
  let t = null;
  for (let n of e?.contents ?? []) {
    let e = Q.safeParse(n);
    if (!e.success) continue;
    if (e.data.mimeType === `text/x-dil;profile=mcp-app`) {
      t ??= { htmlFallback: null, kind: `dil`, source: e.data.text ?? null };
      continue;
    }
    if (e.data.mimeType == null || !K.has(e.data.mimeType)) continue;
    let r = e.data._meta?.[`openai/widgetHeightHint`],
      i = e.data._meta?.[`openai/widgetMinFrameHeight`],
      a = e.data._meta?.[`openai/ui`],
      o = {
        availableDisplayModes: a?.availableDisplayModes,
        preferredDisplayMode: a?.preferredDisplayMode,
        csp: re(e.data._meta),
        heightHint: r,
        hideAttribution: e.data._meta?.[`openai/widgetHideAttribution`],
        html: e.data.text ?? null,
        htmlByteLength: new Blob([e.data.text ?? ``]).size,
        kind: `html`,
        minFrameHeight: i,
        prefersBorder:
          e.data._meta?.[`openai/widgetPrefersBorder`] ??
          e.data._meta?.ui?.prefersBorder ??
          !1,
        isCollapsible: !(
          e.data._meta?.[`openai/widgetShowCodexWidgetInline`] ?? !1
        ),
        widgetDomain:
          e.data._meta?.ui?.domain ??
          e.data._meta?.[`openai/widgetDomain`] ??
          null,
      };
    return t == null ? o : { ...t, htmlFallback: o };
  }
  return t;
}
function U(e, t) {
  let n = H(e);
  if (
    n != null &&
    (n.kind === `html`
      ? n.html != null
      : n.source != null || n.htmlFallback?.html != null)
  )
    return;
  let r = e.contents.map((e) => {
    let t = Q.safeParse(e),
      n = `missing_text`;
    return (
      t.success
        ? t.data.mimeType == null ||
          (!K.has(t.data.mimeType) &&
            t.data.mimeType !== `text/x-dil;profile=mcp-app`)
          ? (n = `unsupported_mime_type`)
          : t.data.text != null && (n = `not_selected_for_rendering`)
        : (n = `invalid_resource_metadata`),
      {
        uri: e.uri,
        mimeType: e.mimeType,
        reason: n,
        validationErrors: t.error == null ? void 0 : ne(t.error),
      }
    );
  });
  x.warning(`mcp_app_ui_resource_not_renderable`, {
    safe: {
      description: `Cannot display the plugin view: the selected UI resource has no usable HTML or DIL document.`,
      contentCount: r.length,
      reasons: [...new Set(r.map(({ reason: e }) => e))],
    },
    sensitive: { ...t, contents: r },
  });
}
function W({
  hasResourceError: e = !1,
  isDilEnabled: t,
  isResourceLoading: n = !1,
  renderData: r,
  resourceUri: i,
  shouldRenderMcpApp: a,
}) {
  if (!a) return { kind: `fallback` };
  if (r == null || (r.kind === `html` && r.html == null))
    return n || e ? { kind: `html`, renderData: null } : { kind: `fallback` };
  if (r.kind !== `dil`) return { kind: `html`, renderData: r };
  if (!t || i == null || r.source == null) {
    let t = r.htmlFallback;
    return t?.html == null
      ? e
        ? { kind: `html`, renderData: null }
        : { kind: `fallback` }
      : { kind: `html`, renderData: t };
  }
  return e
    ? { kind: `html`, renderData: null }
    : { kind: `dil`, source: r.source };
}
function re(e) {
  let t = e?.ui?.csp,
    n = e?.[`openai/widgetCSP`],
    r = t?.resourceDomains ?? n?.resourceDomains ?? n?.resource_domains ?? [],
    i = t?.frameDomains ?? n?.frameDomains ?? n?.frame_domains ?? [];
  return {
    baseUriDomains:
      t?.baseUriDomains ?? n?.baseUriDomains ?? n?.base_uri_domains ?? [],
    connectDomains: [
      ...new Set([
        ...(t?.connectDomains ?? n?.connectDomains ?? n?.connect_domains ?? []),
        ...r,
      ]),
    ],
    frameDomains: i,
    includeDefaultDomains: !1,
    isTrusted: t != null || n != null,
    resourceDomains: r,
  };
}
function G(e, t, n) {
  return [
    ...new Set(
      e.flatMap((e) => {
        let r = se(e, t, n);
        return r == null ? [] : [r];
      }),
    ),
  ];
}
function ie(e) {
  return (
    e.endsWith(`.internal.api.openai.org`) || e.endsWith(`.extapps.openai.org`)
  );
}
function ae(e) {
  return !1;
}
function oe() {
  return !1;
}
function se(e, t, n) {
  let r = e.trim();
  if (r.length === 0 || J.test(r)) return null;
  if (r === `blob:` || r === `data:`) return r;
  let i = r.replace(q, `$1*`),
    a = /^[a-z][a-z0-9+.-]*:\/\//i.test(i) ? i : `https://${i}`,
    o;
  try {
    o = new URL(a);
  } catch {
    return null;
  }
  let s =
    n &&
    oe() &&
    o.hostname === `localhost` &&
    (o.protocol === `http:` || (t && o.protocol === `ws:`));
  if (
    !(o.protocol === `https:` || (t && o.protocol === `wss:`) || s) ||
    o.hostname === `*` ||
    o.username.length > 0 ||
    o.password.length > 0
  )
    return null;
  let c = o.hostname.replace(/^%2a(?=\.)/i, `*`);
  return c.includes(`*`) && !c.startsWith(`*.`)
    ? null
    : `${o.protocol}//${c}${o.port.length > 0 ? `:${o.port}` : ``}`;
}
var K, q, J, Y, X, Z, Q;
function $() {
  return ($ = t(() => {
    (V(),
      w(),
      C(),
      te(),
      (K = new Set([`text/html`, ...ee])),
      (q = /^([a-z][a-z0-9+.-]*:\/\/)?%2a(?=\.)/i),
      (J = /[\s;,"']/),
      (Y = m(s()).transform((e) => G(e, !1, !1))),
      (X = m(s()).transform((e) => G(e, !1, !0))),
      (Z = m(s()).transform((e) => G(e, !0, !0))),
      (Q = p({
        _meta: p({
          "openai/widgetCSP": p({
            baseUriDomains: Y.optional(),
            base_uri_domains: Y.optional(),
            connectDomains: Z.optional(),
            connect_domains: Z.optional(),
            frameDomains: Y.optional(),
            frame_domains: Y.optional(),
            resourceDomains: X.optional(),
            resource_domains: X.optional(),
          })
            .strip()
            .optional(),
          "openai/widgetDomain": s().optional(),
          "openai/widgetHeightHint": u()
            .positive()
            .optional()
            .catch(void 0),
          "openai/widgetShowCodexWidgetInline": h().optional(),
          "openai/widgetHideAttribution": h()
            .optional()
            .catch(void 0),
          "openai/widgetMinFrameHeight": u()
            .nonnegative()
            .optional()
            .catch(void 0),
          "openai/widgetPrefersBorder": h().optional(),
          "openai/ui": p({
            availableDisplayModes: m(O).optional(),
            preferredDisplayMode: O.optional(),
          }).optional(),
          ui: p({
            csp: p({
              baseUriDomains: Y.optional(),
              connectDomains: Z.optional(),
              frameDomains: Y.optional(),
              resourceDomains: X.optional(),
            })
              .strip()
              .optional(),
            domain: s().optional(),
            prefersBorder: h().optional(),
          })
            .strip()
            .optional(),
        })
          .strip()
          .optional(),
        mimeType: s()
          .optional()
          .catch(void 0),
        text: s()
          .optional()
          .catch(void 0),
      }).strip()));
  }))();
}
export {
  U as a,
  B as c,
  ie as i,
  V as l,
  H as n,
  ae as o,
  $ as r,
  L as s,
  W as t,
};
//# sourceMappingURL=resource-27ea7383abad.js.map
