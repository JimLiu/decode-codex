import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ndn as n,
  Rdn as r,
  Sdn as i,
  Vht as a,
  _dn as o,
  udn as s,
} from "./app-shared-122c56612a72.js";
function c(e) {
  return Object.entries(e).flatMap(([e, t], n) => {
    if (e === `setup_work`) {
      let n = b.safeParse(t);
      if (n.success)
        return [
          {
            kind: `native_action`,
            id: e,
            taskKey: e,
            category: `apps`,
            source: `server`,
            label: n.data.messages.label.defaultMessage,
            description: n.data.messages.description?.defaultMessage,
          },
        ];
    }
    let r = y.safeParse(t);
    return r.success
      ? [
          {
            ...p(
              {
                category: r.data.category,
                short_prompt: r.data.messages.label.defaultMessage,
                long_prompt: r.data.prompt,
                description: r.data.messages.description?.defaultMessage,
              },
              n,
            ),
            id: e,
            taskId: e,
          },
        ]
      : [];
  });
}
function l(e) {
  let t = e.raw_json;
  if (typeof t == `string`)
    try {
      t = JSON.parse(t);
    } catch {
      t = void 0;
    }
  let n = _.safeParse(t);
  if (n.success && n.data.ambitious_tasks != null)
    return n.data.ambitious_tasks.tasks.map((e, t) =>
      p(
        {
          category: e.type,
          short_prompt: e.headline,
          long_prompt: e.prompt,
          description: e.description,
        },
        t,
      ),
    );
  let r = i(g).safeParse(
    n.success ? (n.data.suggestions ?? e.suggestions) : e.suggestions,
  );
  return r.success ? r.data.map(p) : [];
}
function u(e, t) {
  return typeof t == `string` ? t : e.formatMessage(t);
}
function d(e, t) {
  return t.kind === `native_action` ? `native:${t.id}` : a(u(e, t.prompt));
}
function f(e, t, n) {
  let r = e.filter((e) => e.kind === `prompt` && (!t || e.category !== `apps`));
  if (n === `enterprise-work-task-tiles`) return r;
  let i = [
    ...r.filter((e) => e.category !== `artifact`),
    ...r.filter((e) => e.category === `artifact`),
  ];
  return (
    e.forEach((e, t) => {
      e.kind === `native_action` && i.splice(t, 0, e);
    }),
    i
  );
}
function p(e, t) {
  let n = e.category;
  return {
    kind: `prompt`,
    id: `server-${t}-${n}`,
    category: n,
    source: `server`,
    label: e.short_prompt,
    description: e.description,
    prompt: e.long_prompt,
    instructionProfile: x[n],
    thinkingEffort: n === `artifact` || n === `website` ? `xhigh` : `min`,
  };
}
var m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (s(),
      (m = o([
        `artifact`,
        `apps`,
        `browser`,
        `website`,
        `email`,
        `messaging`,
        `automation`,
        `skill`,
        `other`,
      ])),
      (h = t().trim().min(1)),
      (g = r({
        category: m,
        short_prompt: h,
        long_prompt: h,
        description: t().optional(),
      })),
      (_ = r({
        suggestions: i(g).optional(),
        ambitious_tasks: r({
          tasks: i(
            r({ type: m, headline: h, prompt: h, description: t().optional() }),
          ),
        }).optional(),
      })),
      (v = r({
        label: r({ defaultMessage: h }),
        description: r({ defaultMessage: t() }).optional(),
      })),
      (y = r({
        kind: n(`prompt`).optional(),
        category: m,
        prompt: h,
        messages: v,
      })),
      (b = r({ kind: n(`native_action`), messages: v })),
      (x = {
        apps: `app_connection`,
        automation: `app_connection`,
        email: `email_messaging`,
        messaging: `email_messaging`,
        other: `base`,
        artifact: `artifact`,
        browser: `browser`,
        skill: `skill`,
        website: `website`,
      }));
  }))();
}
export { c as a, l as i, u as n, S as o, d as r, f as t };
//# sourceMappingURL=cards-459201b8271a.js.map
