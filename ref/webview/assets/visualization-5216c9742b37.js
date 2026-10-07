import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./type-103197d7f37d.js";
var g, _, v;
function y() {
  return (y = e(() => {
    (h(),
      (g = (e, t, n) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, Math.round(e))) : t),
      (_ = (e) => e.toString(2).padStart(8, `0`)),
      (v = (e) => {
        let t = [
            g(
              e.address_octet_1,
              m.parameters.address_octet_1.min,
              m.parameters.address_octet_1.max,
            ),
            g(
              e.address_octet_2,
              m.parameters.address_octet_2.min,
              m.parameters.address_octet_2.max,
            ),
            g(
              e.address_octet_3,
              m.parameters.address_octet_3.min,
              m.parameters.address_octet_3.max,
            ),
            g(
              e.address_octet_4,
              m.parameters.address_octet_4.min,
              m.parameters.address_octet_4.max,
            ),
          ],
          n = g(
            e.prefix_length,
            m.parameters.prefix_length.min,
            m.parameters.prefix_length.max,
          ),
          r = n - 24,
          i = 32 - n,
          a = 2 ** r,
          o = 2 ** i,
          s = Math.floor(t[3] / o),
          c =
            e.selected_subnet < 0 || !Number.isFinite(e.selected_subnet)
              ? s
              : g(e.selected_subnet, 0, a - 1),
          l = c * o,
          u = l + o - 1,
          d = l + (t[3] % o),
          f = `${t[0]}.${t[1]}.${t[2]}`,
          p = 256 - o;
        return {
          address: `${f}.${d}`,
          addressBits: [...t.slice(0, 3), d].map(_),
          borrowedBits: r,
          broadcast: `${f}.${u}`,
          firstUsable: `${f}.${l + 1}`,
          hostBits: i,
          lastUsable: `${f}.${u - 1}`,
          mask: `255.255.255.${p}`,
          maskBits: [`11111111`, `11111111`, `11111111`, _(p)],
          network: `${f}.${l}`,
          parent: `${f}.0`,
          prefix: n,
          selectedSubnet: c,
          subnetCount: a,
          subnetSize: o,
          usableHosts: o - 2,
        };
      }));
  }))();
}
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      y(),
      (b = r()),
      (x = d([
        { label: `.0`, value: 0 },
        { label: `.128`, value: 1 },
      ])),
      (S = ({ bits: e, borrowedBits: t, mask: n = !1 }) =>
        (0, b.jsx)(`div`, {
          className: `grid min-w-0 grid-cols-4 gap-x-2 text-center text-xs font-semibold sm:gap-x-3`,
          children: e.map((e, r) =>
            (0, b.jsx)(
              `div`,
              {
                className: `min-w-0 whitespace-nowrap`,
                children: e.split(``).map((e, n) => {
                  let i = r * 8 + n,
                    a = i >= 24 && i < 24 + t,
                    o = i >= 24 + t;
                  return (0, b.jsx)(
                    `span`,
                    {
                      style: {
                        backgroundColor: a
                          ? `var(--learning-block-accent-surface)`
                          : void 0,
                        borderBottom: a
                          ? `2px solid var(--learning-block-accent)`
                          : void 0,
                        color: a
                          ? `var(--learning-block-accent)`
                          : o
                            ? `var(--text-tertiary)`
                            : `var(--learning-block-color-primary)`,
                      },
                      children: e,
                    },
                    `${r}-${n}`,
                  );
                }),
              },
              `${n ? `mask` : `address`}-${r}`,
            ),
          ),
        })),
      (C = ({ presentationMode: e, values: t }) => {
        let r = n(),
          i = v(t),
          a = e === `thumbnail`,
          o = r.formatMessage({
            id: `learningBlock.ipv4SubnettingCidr.mask`,
            defaultMessage: `Mask`,
          }),
          s = r.formatMessage({
            id: `learningBlock.ipv4SubnettingCidr.address`,
            defaultMessage: `Address`,
          }),
          c = r.formatMessage({
            id: `learningBlock.ipv4SubnettingCidr.network`,
            defaultMessage: `Network`,
          }),
          l = r.formatMessage({
            id: `learningBlock.ipv4SubnettingCidr.usable`,
            defaultMessage: `Usable hosts`,
          }),
          u = r.formatMessage({
            id: `learningBlock.ipv4SubnettingCidr.broadcast`,
            defaultMessage: `Broadcast`,
          }),
          d = r.formatMessage(
            {
              id: `learningBlock.ipv4SubnettingCidr.visualAria`,
              defaultMessage: `IPv4 address {address} with prefix slash {prefix}. The mask is {mask}. The slash 24 parent is divided into {subnetCount} equal subnets of {subnetSize} addresses. Selected subnet {selected} is {network} slash {prefix}, with usable hosts {first} through {last} and broadcast {broadcast}.`,
            },
            {
              address: i.address,
              broadcast: i.broadcast,
              first: i.firstUsable,
              last: i.lastUsable,
              mask: i.mask,
              network: i.network,
              prefix: i.prefix,
              selected: i.selectedSubnet + 1,
              subnetCount: i.subnetCount,
              subnetSize: i.subnetSize,
            },
          );
        if (a)
          return (0, b.jsxs)(`div`, {
            "aria-label": d,
            className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-1.5 p-2`,
            role: `img`,
            children: [
              (0, b.jsx)(`div`, {
                className: `grid grid-cols-8 gap-px`,
                children: i.addressBits[3].split(``).map((e, t) =>
                  (0, b.jsx)(
                    `span`,
                    {
                      className: `h-1.5 rounded-sm`,
                      style: {
                        backgroundColor:
                          t < i.borrowedBits
                            ? `var(--learning-block-accent)`
                            : e === `1`
                              ? `var(--learning-block-color-primary)`
                              : `var(--learning-block-accent-surface)`,
                      },
                    },
                    `address-${t}`,
                  ),
                ),
              }),
              (0, b.jsx)(`div`, {
                className: `grid grid-cols-8 gap-px`,
                children: i.maskBits[3].split(``).map((e, t) =>
                  (0, b.jsx)(
                    `span`,
                    {
                      className: `h-1.5 rounded-sm`,
                      style: {
                        backgroundColor:
                          e === `1`
                            ? `var(--learning-block-accent)`
                            : `var(--learning-block-accent-surface)`,
                      },
                    },
                    `mask-${t}`,
                  ),
                ),
              }),
              (0, b.jsx)(`div`, {
                className: `flex h-3 w-full overflow-hidden rounded-sm`,
                children: Array.from({ length: i.subnetCount }, (e, t) =>
                  (0, b.jsx)(
                    `span`,
                    {
                      className: `min-w-0 flex-1`,
                      style: {
                        backgroundColor:
                          t === i.selectedSubnet
                            ? `var(--learning-block-accent)`
                            : `var(--learning-block-accent-surface)`,
                        borderInlineEnd:
                          t === i.subnetCount - 1
                            ? void 0
                            : `1px solid var(--learning-block-visualization-surface, var(--bg-primary))`,
                      },
                    },
                    t,
                  ),
                ),
              }),
            ],
          });
        let f = i.borrowedBits
            ? i.selectedSubnet.toString(2).padStart(i.borrowedBits, `0`)
            : `–`,
          p = r.formatMessage(
            {
              id: `learningBlock.ipv4SubnettingCidr.borrowedBits`,
              defaultMessage: `+{count} · {pattern}`,
            },
            { count: i.borrowedBits, pattern: f },
          ),
          m = r.formatMessage(
            {
              id: `learningBlock.ipv4SubnettingCidr.hostBits`,
              defaultMessage: `{count} {count, plural, one {host bit} other {host bits}}`,
            },
            { count: i.hostBits },
          ),
          h = r.formatMessage(
            {
              id: `learningBlock.ipv4SubnettingCidr.addressesPerSubnet`,
              defaultMessage: `{count} {count, plural, one {address/subnet} other {addresses/subnet}}`,
            },
            { count: i.subnetSize },
          ),
          g = `0`.repeat(i.hostBits),
          _ = `1`.repeat(i.hostBits),
          y = i.borrowedBits ? `${f} ` : ``;
        return (0, b.jsxs)(`div`, {
          "aria-label": d,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-2.5 px-6 pb-6 sm:gap-3`,
          role: `img`,
          children: [
            (0, b.jsxs)(`div`, {
              className: `flex min-w-0 items-baseline justify-between gap-3`,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `min-w-0 truncate text-lg font-semibold`,
                  children: [i.address, `/`, i.prefix],
                }),
                (0, b.jsxs)(`div`, {
                  className: `text-token-text-secondary shrink-0 text-xs`,
                  children: [i.subnetCount, ` × `, i.subnetSize],
                }),
              ],
            }),
            (0, b.jsxs)(`div`, {
              className: `grid min-w-0 gap-y-1`,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `text-token-text-secondary flex items-center justify-between gap-3 text-xs`,
                  children: [
                    (0, b.jsx)(`span`, { children: s }),
                    (0, b.jsx)(`span`, { children: i.address }),
                  ],
                }),
                (0, b.jsx)(S, {
                  bits: i.addressBits,
                  borrowedBits: i.borrowedBits,
                }),
                (0, b.jsxs)(`div`, {
                  className: `text-token-text-secondary flex items-center justify-between gap-3 text-xs`,
                  children: [
                    (0, b.jsx)(`span`, { children: o }),
                    (0, b.jsx)(`span`, { children: i.mask }),
                  ],
                }),
                (0, b.jsx)(S, {
                  bits: i.maskBits,
                  borrowedBits: i.borrowedBits,
                  mask: !0,
                }),
                (0, b.jsxs)(`div`, {
                  className: `flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs`,
                  children: [
                    (0, b.jsx)(`span`, {
                      style: { color: `var(--learning-block-color-primary)` },
                      children: `/24`,
                    }),
                    (0, b.jsx)(`span`, {
                      style: { color: `var(--learning-block-accent)` },
                      children: p,
                    }),
                    (0, b.jsx)(`span`, {
                      className: `text-token-text-tertiary`,
                      children: m,
                    }),
                  ],
                }),
              ],
            }),
            (0, b.jsxs)(`div`, {
              className: `min-w-0`,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `text-token-text-secondary mb-1 flex justify-between gap-2 text-xs`,
                  children: [
                    (0, b.jsxs)(`span`, {
                      className: `truncate`,
                      children: [i.parent, `/24`],
                    }),
                    (0, b.jsx)(`span`, { className: `shrink-0`, children: h }),
                  ],
                }),
                (0, b.jsxs)(`div`, {
                  className: `relative pt-2`,
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `absolute top-0 z-10 size-2.5 rounded-full border-2`,
                      style: {
                        backgroundColor: `var(--learning-block-accent)`,
                        borderColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        left: `${((i.selectedSubnet + 0.5) / i.subnetCount) * 100}%`,
                        transform: `translateX(-50%)`,
                      },
                    }),
                    (0, b.jsx)(`div`, {
                      className: `flex h-8 w-full overflow-hidden rounded-sm`,
                      children: Array.from(
                        { length: i.subnetCount },
                        (e, t) => {
                          let n = t * i.subnetSize,
                            r = t === i.selectedSubnet;
                          return (0, b.jsx)(
                            `span`,
                            {
                              className: `flex min-w-0 flex-1 items-center justify-center overflow-hidden text-xs font-semibold`,
                              style: {
                                backgroundColor: r
                                  ? `var(--learning-block-accent)`
                                  : `var(--learning-block-accent-surface)`,
                                borderInlineEnd:
                                  t === i.subnetCount - 1
                                    ? void 0
                                    : `1px solid var(--learning-block-visualization-surface, var(--bg-primary))`,
                                color: r
                                  ? `var(--learning-block-tooltip-text, var(--text-inverted-static))`
                                  : `var(--text-secondary)`,
                              },
                              children: i.subnetCount <= 8 ? `.${n}` : null,
                            },
                            t,
                          );
                        },
                      ),
                    }),
                  ],
                }),
                (0, b.jsxs)(`div`, {
                  className: `text-token-text-tertiary mt-1 flex justify-between text-xs`,
                  children: [
                    i.subnetCount > 8
                      ? Array.from({ length: 4 }, (e, t) =>
                          (0, b.jsxs)(`span`, { children: [`.`, t * 64] }, t),
                        )
                      : null,
                    i.subnetCount <= 8
                      ? (0, b.jsx)(`span`, { children: `.0` })
                      : null,
                    (0, b.jsx)(`span`, { children: `.255` }),
                  ],
                }),
              ],
            }),
            (0, b.jsxs)(`div`, {
              className: `grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 text-xs`,
              children: [
                (0, b.jsx)(`span`, {
                  style: { color: `var(--learning-block-color-primary)` },
                  children: c,
                }),
                (0, b.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-between gap-2 whitespace-nowrap`,
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `font-semibold`,
                      children: i.network,
                    }),
                    (0, b.jsxs)(`span`, {
                      className: `text-token-text-tertiary`,
                      children: [y, g],
                    }),
                  ],
                }),
                (0, b.jsx)(`span`, {
                  className: `text-token-text-secondary`,
                  children: l,
                }),
                (0, b.jsxs)(`span`, {
                  className: `font-semibold whitespace-nowrap`,
                  children: [
                    `.`,
                    i.firstUsable.split(`.`)[3],
                    `–.`,
                    i.lastUsable.split(`.`)[3],
                  ],
                }),
                (0, b.jsx)(`span`, {
                  style: { color: `var(--learning-block-accent)` },
                  children: u,
                }),
                (0, b.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-between gap-2 whitespace-nowrap`,
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `font-semibold`,
                      children: i.broadcast,
                    }),
                    (0, b.jsxs)(`span`, {
                      className: `text-token-text-tertiary`,
                      children: [y, _],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (w = ({ setValues: e, values: t }) => {
        let r = n(),
          a = v(t),
          o = r.formatMessage({
            id: `learningBlock.ipv4SubnettingCidr.prefixControl`,
            defaultMessage: `Prefix`,
          }),
          s = r.formatMessage({
            id: `learningBlock.ipv4SubnettingCidr.subnetControl`,
            defaultMessage: `Subnet`,
          }),
          l = r.formatMessage(
            {
              id: `learningBlock.ipv4SubnettingCidr.prefixAria`,
              defaultMessage: `CIDR prefix slash {prefix}`,
            },
            { prefix: a.prefix },
          ),
          u = r.formatMessage(
            {
              id: `learningBlock.ipv4SubnettingCidr.subnetAria`,
              defaultMessage: `Selected subnet {selected} of {total}`,
            },
            { selected: a.selectedSubnet + 1, total: a.subnetCount },
          );
        return (0, b.jsx)(c, {
          children: (0, b.jsx)(p, {
            inputs: [
              {
                ariaLabel: l,
                ariaValueText: `/${a.prefix}`,
                max: 30,
                min: 24,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, prefix_length: t, selected_subnet: -1 }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                sliderStyle: `stepped`,
                step: 1,
                value: a.prefix,
                variable: o,
              },
              ...(a.subnetCount === 1
                ? []
                : [
                    {
                      ariaLabel: u,
                      ariaValueText: `${a.network}/${a.prefix}`,
                      displayValue: a.selectedSubnet + 1,
                      max: a.subnetCount - 1,
                      min: 0,
                      onChange: (t) =>
                        e(
                          (e) => ({ ...e, selected_subnet: t }),
                          i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        ),
                      ...(a.subnetCount === 2 ? { options: x } : {}),
                      step: 1,
                      value: a.selectedSubnet,
                      variable: s,
                    },
                  ]),
            ],
          }),
        });
      }),
      (T = ({ values: e }) => {
        let t = n(),
          r = v(e);
        return (0, b.jsx)(l, {
          children: (0, b.jsx)(s, {
            content: t.formatMessage(
              {
                id: `learningBlock.ipv4SubnettingCidr.relationshipCaption`,
                defaultMessage: `{borrowedBits} borrowed → {subnetCount, plural, one {# subnet} other {# subnets}}; {hostBits} host bits → {usableHosts} usable hosts`,
              },
              {
                borrowedBits: r.borrowedBits,
                hostBits: r.hostBits,
                subnetCount: r.subnetCount,
                usableHosts: r.usableHosts,
              },
            ),
          }),
        });
      }));
  }))();
}
E();
export { T as Caption, w as Controls, C as Visualization };
//# sourceMappingURL=visualization-5216c9742b37.js.map
