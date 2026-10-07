const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-entity-side-panel-tab-acdbf4c648e3.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./chatgpt-entity-side-panel-content-2affe43078bb.js",
      "./optimistic-metadata-b67f99d7f73f.js",
      "./chatgpt_engagement-c4bdc2e975a1.js",
      "./engagement-54cf2eb47ec4.js",
      "./image-group-carousel-b1afad6f6d96.js",
      "./generated-image-placeholder-6f1e50ba9d0c.js",
      "./generated-image-placeholder-696fd55735f4.css",
      "./generated-image-source-3981c1fd9c6a.js",
      "./metadata-5e12b335a2d7.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./parsePhoneNumber-4ef2d042ec5d.js",
      "./withMetadataArgument-52cb9379cde9.js",
      "./parsePhoneNumber-d60824298d64.js",
      "./open-status-c9d5e9a64f37.js",
      "./preferences-ed0326185e61.js",
      "./chatgpt-entity-turn-actions-6b526850b25e.js",
      "./sidebar-actions-798ae82f5479.js",
      "./chatgpt-memory-source-feedback-3f73d84e955d.js",
      "./chatgpt-memory-citation-analytics-87a7b9f5258e.js",
      "./library-view-original-chat-menu-item-7bd3483a83fa.js",
      "./entity-sheet-header-24163a1f2132.js",
      "./entity-actions-a60a31674655.js",
      "./link-copied-toast-6adfe4dfed19.js",
      "./entity-share-button-84a6728e26fb.js",
      "./saved-entity-folder-menu-action-78e6683b3d8d.js",
      "./favorite-folder-menu-fa34ac8b7c74.js",
      "./favorite-folders-e097d21259fe.js",
      "./data-3fdd62775ce0.js",
      "./detail-panel-a85deea48bc1.js",
    ]),
) => i.map((i) => d[i]);
import { a as e, n as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as r,
  Bdn as i,
  Bvt as a,
  D$ as o,
  Gvt as s,
  HMt as c,
  Hdn as l,
  Hpt as u,
  Oin as d,
  P$ as f,
  Qun as p,
  Rin as m,
  _7t as h,
  cE as g,
  cfn as _,
  eln as v,
  f7t as y,
  jdn as b,
  lE as x,
  m7t as S,
  pbt as C,
  qMt as w,
  sbt as ee,
  sfn as te,
  udn as T,
  zpt as ne,
} from "./app-shared-122c56612a72.js";
import { e1t as re, n1t as ie, t1t as ae } from "./app-initial-69cd8dbddec5.js";
import {
  D as E,
  O as D,
  W as O,
  f as k,
  n as A,
  t as j,
} from "./CompilerIntrinsics-6c455d02932c.js";
import {
  n as M,
  r as N,
} from "./chatgpt-entity-side-panel-tab-registry-7861cacc37dd.js";
import { n as P, t as oe } from "./category-actions-d1dd8d5155d8.js";
import {
  n as se,
  t as ce,
} from "./open-chatgpt-entity-side-panel-21a2942d0fff.js";
import { n as le, t as F } from "./preferences-ed0326185e61.js";
import {
  C as I,
  D as L,
  E as R,
  O as ue,
  S as z,
  T as de,
  _ as fe,
  b as pe,
  c as me,
  g as B,
  h as V,
  i as he,
  k as ge,
  m as _e,
  n as ve,
  p as ye,
  t as be,
  u as xe,
  v as Se,
  w as Ce,
} from "./src-6fce1607dcba.js";
import {
  i as we,
  n as Te,
  r as Ee,
  t as De,
} from "./experiment-service-ac280e4df6ad.js";
import { t as Oe } from "./DateUtils-5d6508de5c82.js";
var ke = n((e, t) => {
    ((t.path = `oai_ui/src/components/SearchField`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.SearchField = e.SearchFieldVariant = void 0));
    var n = R().jsx,
      r = n.makeNodePrototype(`view`, void 0, `w3ri-vvXdkhc812a`),
      i = n.makeNodePrototype(`view`, void 0, `4t3nY7WeBhwZNsXF`),
      a = n.makeNodePrototype(`label`, void 0, `nfei5C5Vio8KJQEg`),
      o = n.makeNodePrototype(
        `view`,
        [`accessibilityNavigation`, `ignored`],
        `1NVvk45sax-FCBQU`,
      ),
      s = n.makeComponentPrototype([`size`, 16], `-jGIaMh2TNn4evAk`),
      c = n.makeNodePrototype(
        `textfield`,
        [`accessibilityCategory`, `input`],
        `wVDt7vUamNumCCR7`,
      ),
      l = n.makeComponentPrototype(void 0, `99NBtg9URqpFsJoT`),
      u = n.makeNodePrototype(`label`, [`value`, `×`], `K_HbL0VhC8mzsOh0`),
      d = n.makeComponentPrototype(void 0, `V0n0aGcMPwDMGK3R`),
      f = n.makeNodePrototype(`label`, void 0, `HGA5nhpqjQLOT0d7`),
      p = Se(),
      m = I(),
      h = de(),
      g = L(),
      _ = Ce(),
      v = ye(),
      y = B(),
      b;
    ((function (e) {
      ((e[(e.Default = 0)] = `Default`), (e[(e.PageTable = 1)] = `PageTable`));
    })(b || (e.SearchFieldVariant = b = {})),
      (e.SearchField = class extends h.StatefulComponent {
        constructor() {
          (super(...arguments),
            (this.state = { value: this.viewModel.defaultValue }),
            (this.handleChange = (e) => {
              var t, n;
              (this.updateValue(e.text),
                (n = (t = this.viewModel).onChange) == null ||
                  n.call(t, e.text));
            }),
            (this.handleSubmit = (e) => {
              var t, n;
              (this.updateValue(e.text),
                (n = (t = this.viewModel).onSubmit) == null ||
                  n.call(t, e.text));
            }),
            (this.clear = () => {
              var e, t;
              (this.updateValue(``),
                (t = (e = this.viewModel).onChange) == null || t.call(e, ``));
            }));
        }
        onRender() {
          let e = this.viewModel.disabled === !0,
            t = this.viewModel.size ?? m.OAIControlSize.Md,
            h = (this.viewModel.variant ?? b.Default) === b.PageTable,
            g = h ? this.viewModel.clearIconSrc : void 0,
            _ = x(h ? m.OAIControlSize.Sm : t);
          (n.beginRender(r, void 0),
            n.setAttributeStyle(`style`, S.root),
            n.beginRender(i, void 0),
            n.setAttributeStyle(`style`, S.control),
            n.setAttributeString(
              `backgroundColor`,
              h ? m.OAIColor.BgPrimary : m.OAIColor.BgTertiary,
            ),
            n.setAttributeNumber(
              `height`,
              h
                ? m.OAISpacing.FourPointFive
                : (0, m.resolveOAIControlHeight)(t),
            ),
            n.setAttributeNumber(`opacity`, e ? 0.55 : void 0),
            this.viewModel.iconSrc === void 0
              ? (n.beginRender(a, void 0),
                n.setAttributeStyle(`style`, S.searchIcon),
                n.setAttributeString(`value`, this.viewModel.iconSymbol ?? `⌕`),
                n.endRender())
              : (n.beginRender(o, void 0),
                n.setAttributeStyle(`style`, S.searchIconAsset),
                n.beginComponent(v.Icon, s, void 0, void 0),
                n.setViewModelProperty(`color`, m.OAIColor.IconTertiary),
                n.setViewModelProperty(`src`, this.viewModel.iconSrc),
                n.endComponent(),
                n.endRender()),
            n.beginRender(c, void 0),
            n.setAttributeStyle(`style`, S.input),
            n.setAttributeString(
              `accessibilityId`,
              this.viewModel.accessibilityId,
            ),
            n.setAttributeString(
              `accessibilityLabel`,
              this.viewModel.accessibilityLabel ??
                this.viewModel.placeholder ??
                `Search`,
            ),
            n.setAttribute(`accessibilityStateDisabled`, e),
            n.setAttributeString(
              `autocapitalization`,
              this.viewModel.autocapitalization ?? `none`,
            ),
            n.setAttributeString(
              `autocorrection`,
              this.viewModel.autocorrection ?? `none`,
            ),
            n.setAttributeNumber(`characterLimit`, this.viewModel.maxLength),
            n.setAttribute(`enabled`, !e),
            n.setAttributeString(`font`, _.font),
            n.setAttributeFunction(`onChange`, this.handleChange),
            n.setAttributeFunction(`onReturn`, this.handleSubmit),
            n.setAttributeString(
              `placeholder`,
              this.viewModel.placeholder ?? `Search`,
            ),
            n.setAttributeString(
              `returnKeyText`,
              this.viewModel.returnKeyText ?? `search`,
            ),
            n.setAttributeString(`value`, this.value),
            n.endRender(),
            this.showsClearButton &&
              (n.beginComponent(y.Pressable, l, void 0, void 0),
              n.setViewModelProperty(
                `accessibilityLabel`,
                this.viewModel.clearAccessibilityLabel ?? `Clear search`,
              ),
              n.setViewModelProperty(`align`, p.OAIAlign.Center),
              n.setViewModelProperty(
                `background`,
                g === void 0
                  ? m.OAIColor.InteractiveBgControlDefault
                  : m.OAIColor.Transparent,
              ),
              n.setViewModelProperty(`disabled`, e),
              n.setViewModelProperty(
                `height`,
                g === void 0 ? m.OAISpacing.TwoPointFive : m.OAISpacing.Four,
              ),
              n.setViewModelProperty(`justify`, p.OAIJustify.Center),
              n.setViewModelProperty(
                `margin`,
                g === void 0
                  ? void 0
                  : { right: -m.OAISpacing.OnePointTwentyFive },
              ),
              n.setViewModelProperty(`onPress`, this.clear),
              n.setViewModelProperty(`radius`, m.OAIRadius.Pill),
              n.setViewModelProperty(
                `width`,
                g === void 0 ? m.OAISpacing.TwoPointFive : m.OAISpacing.Four,
              ),
              n.setUnnamedSlot(() => {
                g === void 0
                  ? (n.beginRender(u, void 0),
                    n.setAttributeStyle(`style`, S.clearIcon),
                    n.endRender())
                  : (n.beginComponent(v.Icon, d, void 0, void 0),
                    n.setViewModelProperty(`color`, m.OAIColor.IconTertiary),
                    n.setViewModelProperty(
                      `size`,
                      m.OAISpacing.Two + m.OAISpacing.Quarter,
                    ),
                    n.setViewModelProperty(`src`, g),
                    n.endComponent());
              }),
              n.endComponent()),
            n.endRender(),
            this.viewModel.shortcutHint !== void 0 &&
              (n.beginRender(f, void 0),
              n.setAttributeStyle(`style`, S.shortcutLabel),
              n.setAttributeString(`value`, this.viewModel.shortcutHint),
              n.endRender()),
            n.endRender());
        }
        get value() {
          return this.viewModel.value ?? this.state.value;
        }
        get showsClearButton() {
          return (
            this.viewModel.clearable !== !1 && (this.value?.length ?? 0) > 0
          );
        }
        updateValue(e) {
          this.viewModel.value === void 0 && this.setState({ value: e });
        }
      }));
    function x(e) {
      return (0, m.resolveOAITextStyle)(
        e === m.OAIControlSize.Sm
          ? m.OAITextSize.BodyMedium
          : m.OAITextSize.BodyLarge,
      );
    }
    var S = {
      root: new g.Style({
        alignItems: `center`,
        flexDirection: `row`,
        gap: m.OAISpacing.OneAndHalf,
        width: `100%`,
      }),
      control: new g.Style({
        alignItems: `center`,
        borderColor: m.OAIColor.BorderDefault,
        borderRadius: m.OAIRadius.Pill,
        borderWidth: 1,
        flexDirection: `row`,
        flexGrow: 1,
        minWidth: 0,
        paddingLeft: m.OAISpacing.OneAndHalf,
        paddingRight: m.OAISpacing.OneAndHalf,
      }),
      searchIcon: new g.Style({
        color: m.OAIColor.IconSecondary,
        flexShrink: 0,
        font: (0, _.systemFont)(22),
        marginRight: m.OAISpacing.One,
      }),
      searchIconAsset: new g.Style({
        flexShrink: 0,
        marginRight: m.OAISpacing.One,
      }),
      input: new g.Style({
        color: m.OAIColor.TextPrimary,
        flexGrow: 1,
        flexShrink: 1,
        height: `100%`,
        minWidth: 0,
        placeholderColor: m.OAIColor.TextTertiary,
      }),
      shortcutLabel: new g.Style({
        color: m.OAIColor.TextTertiary,
        flexShrink: 0,
        font: (0, _.systemBoldFont)(10),
        textAlign: `center`,
      }),
      clearIcon: new g.Style({
        color: m.OAIColor.InteractiveLabelSecondaryDefault,
        font: (0, _.systemBoldFont)(15),
        textAlign: `center`,
        width: `100%`,
      }),
    };
  }),
  Ae = n(() => {
    var t = (globalThis.__valdiPreloadedStrings =
      globalThis.__valdiPreloadedStrings || {});
    ((t.chatgpt_finance_transactions = t.chatgpt_finance_transactions || {}),
      (t.chatgpt_finance_transactions[`strings/strings-en.json`] = function () {
        return (E(), e(D).default);
      }));
  }),
  je = n((e, t) => {
    ((t.path = `chatgpt_finance_transactions/src/Strings.js`),
      (e.default = ue().buildInlineModule(
        `chatgpt_finance_transactions`,
        `finance_transactions_account_disambiguation.finance_transactions_account_fallback_label.finance_transactions_account_filter_label.finance_transactions_account_filter_with_last_four.finance_transactions_account_subtitle_with_last_four.finance_transactions_account_with_institution.finance_transactions_account_with_institution_and_last_four.finance_transactions_account_with_last_four.finance_transactions_all_accounts.finance_transactions_all_categories.finance_transactions_amount_hidden.finance_transactions_category_bills_utilities.finance_transactions_category_dining_drinks.finance_transactions_category_education.finance_transactions_category_entertainment.finance_transactions_category_family_kids.finance_transactions_category_filter_label.finance_transactions_category_financial.finance_transactions_category_gifts_donations.finance_transactions_category_groceries.finance_transactions_category_health_wellness.finance_transactions_category_housing.finance_transactions_category_income.finance_transactions_category_other.finance_transactions_category_pets.finance_transactions_category_services.finance_transactions_category_shopping.finance_transactions_category_transfers.finance_transactions_category_transportation.finance_transactions_category_travel.finance_transactions_clear_filters.finance_transactions_clear_search_accessibility_label.finance_transactions_close_filters_accessibility_label.finance_transactions_date_filter_label.finance_transactions_date_range_all.finance_transactions_date_range_last_month.finance_transactions_date_range_last_year.finance_transactions_date_range_this_month.finance_transactions_date_range_this_year.finance_transactions_detail_query.finance_transactions_empty.finance_transactions_filter_option_accessibility_label.finance_transactions_filters_accessibility_label.finance_transactions_load_error.finance_transactions_loading_accessibility_label.finance_transactions_loading_more_accessibility_label.finance_transactions_open_filters_accessibility_label.finance_transactions_open_filters_multiple_active_accessibility_label.finance_transactions_open_filters_one_active_accessibility_label.finance_transactions_pending.finance_transactions_pending_transaction_accessibility_label.finance_transactions_pending_transaction_with_account_accessibility_label.finance_transactions_private_account_label.finance_transactions_retry.finance_transactions_search_accessibility_label.finance_transactions_search_placeholder.finance_transactions_transaction_accessibility_label.finance_transactions_transaction_metadata.finance_transactions_transaction_with_account_accessibility_label`.split(
          `.`,
        ),
        [
          [0, 1],
          void 0,
          void 0,
          [0, 0],
          [0, 0],
          [0, 0],
          [0, 0, 0],
          [0, 0],
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          [0],
          void 0,
          [0, 0],
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          [1],
          [1],
          void 0,
          [0, 0, 0],
          [0, 0, 0, 0],
          [1],
          void 0,
          void 0,
          void 0,
          [0, 0, 0],
          [0, 0],
          [0, 0, 0, 0],
        ],
        `am.ar.bg.bn.bs.ca.cs.da.de.el.en.es.es-ES.et.fi.fr.fr-CA.gu.hi.hr.hu.hy.id-ID.is.it.ja.ka.kk.kn.ko.lt.lv.mk.ml.mn.mr.ms.my.nb.nl.pa.pl.pt.pt-PT.ro.ru.sk.sl.so.sq.sr.sv.sw.ta.te.th.tl.tr.uk.ur.vi.zh-HK.zh-Hans.zh-Hant`.split(
          `.`,
        ),
        `strings/strings-am.json,strings/strings-ar.json,strings/strings-bg.json,strings/strings-bn.json,strings/strings-bs.json,strings/strings-ca.json,strings/strings-cs.json,strings/strings-da.json,strings/strings-de.json,strings/strings-el.json,strings/strings-en.json,strings/strings-es.json,strings/strings-es-ES.json,strings/strings-et.json,strings/strings-fi.json,strings/strings-fr.json,strings/strings-fr-CA.json,strings/strings-gu.json,strings/strings-hi.json,strings/strings-hr.json,strings/strings-hu.json,strings/strings-hy.json,strings/strings-id-ID.json,strings/strings-is.json,strings/strings-it.json,strings/strings-ja.json,strings/strings-ka.json,strings/strings-kk.json,strings/strings-kn.json,strings/strings-ko.json,strings/strings-lt.json,strings/strings-lv.json,strings/strings-mk.json,strings/strings-ml.json,strings/strings-mn.json,strings/strings-mr.json,strings/strings-ms.json,strings/strings-my.json,strings/strings-nb.json,strings/strings-nl.json,strings/strings-pa.json,strings/strings-pl.json,strings/strings-pt.json,strings/strings-pt-PT.json,strings/strings-ro.json,strings/strings-ru.json,strings/strings-sk.json,strings/strings-sl.json,strings/strings-so.json,strings/strings-sq.json,strings/strings-sr.json,strings/strings-sv.json,strings/strings-sw.json,strings/strings-ta.json,strings/strings-te.json,strings/strings-th.json,strings/strings-tl.json,strings/strings-tr.json,strings/strings-uk.json,strings/strings-ur.json,strings/strings-vi.json,strings/strings-zh-HK.json,strings/strings-zh-Hans.json,strings/strings-zh-Hant.json`.split(
          `,`,
        ),
      )),
      Ae());
  }),
  Me = n((e, t) => {
    ((t.path = `chatgpt_finance_transactions/src/FinanceTransactionsUtils`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getFinanceTransactionCategoryPresentation =
        e.getFinanceTransactionCurrencyCode =
        e.formatFinanceTransactionListAmount =
        e.formatFinanceTransactionAmount =
        e.formatFinanceTransactionDetailDate =
        e.formatFinanceTransactionGroupDate =
        e.getFinanceTransactionDate =
        e.groupFinanceTransactionsByDate =
        e.isCompleteFinanceTransaction =
        e.getFinanceTransactionAccountSubtitle =
        e.buildFinanceAccountOptions =
        e.getFinanceCategoryIcon =
        e.buildFinanceCategoryOptions =
        e.buildFinanceTransactionFilters =
        e.parseFinanceProfileJson =
        e.parseFinanceTransactionsPageJson =
        e.EMPTY_FINANCE_TRANSACTION_FILTER_STATE =
        e.FinanceTransactionDateRange =
          void 0));
    var n = Oe(),
      r = ge(),
      i = je(),
      a = `••••`,
      o = { cd: `CD`, hsa: `HSA`, ira: `IRA` },
      s = [
        {
          id: `financial`,
          label: () => i.default.financeTransactionsCategoryFinancial(),
        },
        {
          id: `entertainment`,
          label: () => i.default.financeTransactionsCategoryEntertainment(),
        },
        {
          id: `dining_drinks`,
          label: () => i.default.financeTransactionsCategoryDiningDrinks(),
        },
        {
          id: `groceries`,
          label: () => i.default.financeTransactionsCategoryGroceries(),
        },
        {
          id: `shopping`,
          label: () => i.default.financeTransactionsCategoryShopping(),
        },
        {
          id: `gifts_donations`,
          label: () => i.default.financeTransactionsCategoryGiftsDonations(),
        },
        {
          id: `pets`,
          label: () => i.default.financeTransactionsCategoryPets(),
        },
        {
          id: `transportation`,
          label: () => i.default.financeTransactionsCategoryTransportation(),
        },
        {
          id: `family_kids`,
          label: () => i.default.financeTransactionsCategoryFamilyKids(),
        },
        {
          id: `services`,
          label: () => i.default.financeTransactionsCategoryServices(),
        },
        {
          id: `education`,
          label: () => i.default.financeTransactionsCategoryEducation(),
        },
        {
          id: `housing`,
          label: () => i.default.financeTransactionsCategoryHousing(),
        },
        {
          id: `income`,
          label: () => i.default.financeTransactionsCategoryIncome(),
        },
        {
          id: `transfers`,
          label: () => i.default.financeTransactionsCategoryTransfers(),
        },
        {
          id: `health_wellness`,
          label: () => i.default.financeTransactionsCategoryHealthWellness(),
        },
        {
          id: `other`,
          label: () => i.default.financeTransactionsCategoryOther(),
        },
        {
          id: `bills_utilities`,
          label: () => i.default.financeTransactionsCategoryBillsUtilities(),
        },
        {
          id: `travel`,
          label: () => i.default.financeTransactionsCategoryTravel(),
        },
      ],
      c = new Set(s.map((e) => e.id)),
      l = {
        bank_fees: `bank`,
        bills_utilities: `receipt-badge-bolt`,
        dining_drinks: `wine-and-cloche`,
        education: `book`,
        entertainment: `popcorn`,
        family_kids: `child-and-person`,
        financial: `bank`,
        food_and_drink: `wine-and-cloche`,
        general_merchandise: `shopping-bag`,
        general_services: `wrench`,
        gifts_donations: `gift`,
        groceries: `basket`,
        health_wellness: `lotus`,
        housing: `house`,
        income: `banknote`,
        loan_payments: `bank`,
        medical: `lotus`,
        other: `text-square`,
        pets: `paw`,
        rent_and_utilities: `receipt-badge-bolt`,
        services: `wrench`,
        shopping: `shopping-bag`,
        transfers: `transfer-arrow-right-arrow-left`,
        transfer_in: `transfer-arrow-right-arrow-left`,
        transfer_out: `transfer-arrow-right-arrow-left`,
        transportation: `car`,
        travel: `plane-forward`,
      },
      u;
    ((function (e) {
      ((e.All = `all`),
        (e.ThisMonth = `this_month`),
        (e.LastMonth = `last_month`),
        (e.ThisYear = `this_year`),
        (e.LastYear = `last_year`));
    })(u || (e.FinanceTransactionDateRange = u = {})),
      (e.EMPTY_FINANCE_TRANSACTION_FILTER_STATE = {
        accountId: ``,
        categoryId: ``,
        dateRange: u.All,
        search: ``,
      }));
    function d(e) {
      let t = E(e, `transaction list`);
      if (!Array.isArray(t.transactions))
        throw Error(`Invalid transaction list response`);
      let n = [];
      for (let e of t.transactions) {
        let t = ae(e);
        t !== void 0 && n.push(t);
      }
      return { transactions: n, nextCursor: j(t.next_cursor) };
    }
    e.parseFinanceTransactionsPageJson = d;
    function f(e) {
      let t = E(e, `Finance profile`);
      if (t.institutions === null || t.institutions === void 0) return [];
      if (!Array.isArray(t.institutions))
        throw Error(`Invalid Finance profile institutions`);
      let n = [];
      for (let e of t.institutions) {
        if (!A(e) || !Array.isArray(e.accounts)) continue;
        let t = A(e.institution) ? j(e.institution.name) : void 0;
        for (let r of e.accounts) {
          if (!A(r)) continue;
          let e = j(r.account_id)?.trim();
          e !== void 0 &&
            e.length !== 0 &&
            n.push({
              id: e,
              displayAccountType: j(r.display_account_type),
              institutionName: t,
              mask: j(r.mask),
              name: j(r.name),
              officialName: j(r.official_name),
              subtype: j(r.subtype),
              type: j(r.type),
            });
        }
      }
      return n;
    }
    e.parseFinanceProfileJson = f;
    function p(e, t) {
      let n = [],
        r = e.search.trim();
      r.length > 0 &&
        n.push({ field: `search`, operator: `contains`, value: r });
      let i = re(e.dateRange, t);
      return (
        i !== void 0 &&
          n.push({ field: `date`, operator: `between`, value: i }),
        e.categoryId.length > 0 &&
          n.push({
            field: `category_primary`,
            operator: `in`,
            value: [e.categoryId],
          }),
        e.accountId.length > 0 &&
          n.push({ field: `account_id`, operator: `in`, value: [e.accountId] }),
        n
      );
    }
    e.buildFinanceTransactionFilters = p;
    function m() {
      return s.map((e) => ({ id: e.id, label: e.label() }));
    }
    e.buildFinanceCategoryOptions = m;
    function h(e) {
      return l[e] ?? `compass`;
    }
    e.getFinanceCategoryIcon = h;
    function g(e, t) {
      let n = new Set(),
        r = [];
      for (let a of e) {
        if (n.has(a.id)) continue;
        if ((n.add(a.id), t)) {
          r.push({
            id: a.id,
            label: i.default.financeTransactionsPrivateAccountLabel(
              r.length + 1,
            ),
          });
          continue;
        }
        let e =
            a.name?.trim() ||
            a.officialName?.trim() ||
            i.default.financeTransactionsAccountFallbackLabel(),
          o = a.institutionName?.trim(),
          s = a.mask?.replace(/[^0-9A-Za-z]/g, ``).slice(-4) || void 0,
          c = o === e ? void 0 : o,
          l =
            c !== void 0 && s !== void 0
              ? i.default.financeTransactionsAccountWithInstitutionAndLastFour(
                  e,
                  c,
                  s,
                )
              : c === void 0
                ? s === void 0
                  ? e
                  : i.default.financeTransactionsAccountWithLastFour(e, s)
                : i.default.financeTransactionsAccountWithInstitution(e, c);
        r.push({ id: a.id, label: l });
      }
      return ie(r);
    }
    e.buildFinanceAccountOptions = g;
    function _(e) {
      let t =
          e.displayAccountType?.trim() ||
          e.subtype?.trim() ||
          e.type?.trim() ||
          e.name?.trim() ||
          e.officialName?.trim() ||
          i.default.financeTransactionsAccountFallbackLabel(),
        n =
          o[t.toLowerCase()] ??
          t
            .split(/[_\s-]+/)
            .filter((e) => e.length > 0)
            .map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase())
            .join(` `),
        r = e.mask?.replace(/[^0-9A-Za-z]/g, ``).slice(-4) ?? ``;
      return r.length === 0
        ? n
        : i.default.financeTransactionsAccountSubtitleWithLastFour(n, r);
    }
    e.getFinanceTransactionAccountSubtitle = _;
    function v(e) {
      return (
        e.transactionId.trim().length > 0 &&
        e.displayName.trim().length > 0 &&
        e.amountValue !== void 0 &&
        Number.isFinite(e.amountValue) &&
        b(e) !== void 0
      );
    }
    e.isCompleteFinanceTransaction = v;
    function y(e) {
      let t = [];
      for (let n of e) {
        let e = b(n);
        if (e === void 0) continue;
        let r = t[t.length - 1];
        r?.date === e
          ? r.transactions.push(n)
          : t.push({ date: e, transactions: [n] });
      }
      return t;
    }
    e.groupFinanceTransactionsByDate = y;
    function b(e) {
      let t = e.date?.trim();
      if (t !== void 0 && k(t) !== void 0) return t;
      let n = e.datetime?.trim().slice(0, 10);
      return n !== void 0 && k(n) !== void 0 ? n : void 0;
    }
    e.getFinanceTransactionDate = b;
    function x(e, t) {
      return C(e, `MEDIUM`, t);
    }
    e.formatFinanceTransactionGroupDate = x;
    function S(e, t) {
      return C(e, `MEDIUM_NO_YEAR`, t);
    }
    e.formatFinanceTransactionDetailDate = S;
    function C(e, t, r) {
      let i = k(e);
      if (i === void 0) return e;
      let a = new Date(i.year, i.month - 1, i.day, 12);
      return (0, n.formatDate)(a, t, { localeIdentifier: r });
    }
    function w(e, t, n) {
      if (n) return a;
      let i = e.amountValue;
      if (i === void 0) return e.amountLabel?.trim() || `—`;
      let o = e.isoCurrencyCode?.trim();
      if (o !== void 0 && o.length > 0) {
        let e = (0, r.formatNumberWithCurrency)(Math.abs(i), o, {
          localeIdentifier: t,
        });
        return i > 0 ? `+${e}` : e;
      }
      let s = (0, r.formatNumber)(Math.abs(i), 2, t),
        c = i > 0 ? `+${s}` : s,
        l = e.unofficialCurrencyCode?.trim();
      return l === void 0 || l.length === 0 ? c : `${c} ${l}`;
    }
    e.formatFinanceTransactionAmount = w;
    function ee(e, t, n) {
      if (!n) return w(e, t, !1);
      let i = e.isoCurrencyCode?.trim();
      if (i !== void 0 && i.length > 0) {
        let e = {
          localeIdentifier: t,
          maximumFractionDigits: 0,
          minimumFractionDigits: 0,
        };
        return te(
          (0, r.formatNumberWithCurrency)(0, i, e),
          (0, r.formatNumberWithCurrency)(1.111111111111, i, e),
        );
      }
      let o = e.unofficialCurrencyCode?.trim();
      return o === void 0 || o.length === 0 ? a : `${a} ${o}`;
    }
    e.formatFinanceTransactionListAmount = ee;
    function te(e, t) {
      let n = 0;
      for (; n < e.length && n < t.length && e[n] === t[n]; ) n += 1;
      if (n === e.length || n === t.length) return a;
      let r = 0;
      for (
        ;
        r < e.length - n &&
        r < t.length - n &&
        e[e.length - 1 - r] === t[t.length - 1 - r];

      )
        r += 1;
      return `${e.slice(0, n)}${a}${e.slice(e.length - r)}`;
    }
    function T(e) {
      return (
        e.isoCurrencyCode?.trim() || e.unofficialCurrencyCode?.trim() || `USD`
      );
    }
    e.getFinanceTransactionCurrencyCode = T;
    function ne(e) {
      let t = e.categoryPrimary?.trim(),
        n = t?.toLowerCase(),
        r = n !== void 0 && c.has(n) ? n : (t?.toUpperCase() ?? `OTHER`),
        a = `other`;
      if (n !== void 0 && c.has(n)) a = n;
      else {
        let t = e.categoryDetailed?.trim().toLowerCase();
        if (t !== void 0) {
          for (let e of c)
            if (t.startsWith(`${e}_`)) {
              a = e;
              break;
            }
        }
      }
      return {
        label:
          e.categoryLabel?.trim() ||
          D(t) ||
          i.default.financeTransactionsCategoryOther(),
        primaryCategoryId: a,
        primaryCategoryKey: r,
        sidebarIcon: n === void 0 ? `compass` : h(n),
      };
    }
    e.getFinanceTransactionCategoryPresentation = ne;
    function re(e, t) {
      let n = t.getFullYear(),
        r = t.getMonth();
      switch (e) {
        case u.ThisMonth:
          return { start: O(new Date(n, r, 1)), end: O(new Date(n, r + 1, 0)) };
        case u.LastMonth:
          return { start: O(new Date(n, r - 1, 1)), end: O(new Date(n, r, 0)) };
        case u.ThisYear:
          return { start: `${n}-01-01`, end: `${n}-12-31` };
        case u.LastYear:
          return { start: `${n - 1}-01-01`, end: `${n - 1}-12-31` };
        case u.All:
          return;
      }
    }
    function ie(e) {
      let t = new Map();
      for (let n of e) t.set(n.label, (t.get(n.label) ?? 0) + 1);
      let n = new Map();
      return e.map((e) => {
        if ((t.get(e.label) ?? 0) < 2) return e;
        let r = (n.get(e.label) ?? 0) + 1;
        return (
          n.set(e.label, r),
          {
            id: e.id,
            label: i.default.financeTransactionsAccountDisambiguation(
              e.label,
              r,
            ),
          }
        );
      });
    }
    function ae(e) {
      if (!A(e)) return;
      let t = j(e.transaction_id),
        n = j(e.display_name);
      if (t !== void 0 && n !== void 0)
        return {
          transactionId: t,
          date: j(e.date),
          datetime: j(e.datetime),
          displayName: n,
          merchantName: j(e.merchant_name),
          amountValue: M(e.amount_value),
          amountLabel: j(e.amount_label),
          isoCurrencyCode: j(e.iso_currency_code),
          unofficialCurrencyCode: j(e.unofficial_currency_code),
          pending: e.pending === !0,
          accountId: j(e.account_id),
          accountName: j(e.account_name),
          categoryPrimary: j(e.category_primary),
          categoryDetailed: j(e.category_detailed),
          categoryLabel: j(e.category_label),
          logoUrl: j(e.logo_url),
        };
    }
    function E(e, t) {
      let n;
      try {
        n = JSON.parse(e);
      } catch {
        throw Error(`Invalid ${t} JSON`);
      }
      if (!A(n)) throw Error(`Invalid ${t} response`);
      return n;
    }
    function D(e) {
      if (e !== void 0 && e.length !== 0)
        return e
          .split(`_`)
          .map((e) =>
            e.length === 0
              ? e
              : `${e[0].toUpperCase()}${e.slice(1).toLowerCase()}`,
          )
          .join(` `);
    }
    function O(e) {
      return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`;
    }
    function k(e) {
      let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
      if (t === null) return;
      let n = Number(t[1]),
        r = Number(t[2]),
        i = Number(t[3]),
        a = new Date(0);
      return (
        a.setUTCHours(0, 0, 0, 0),
        a.setUTCFullYear(n, r - 1, i),
        a.getUTCFullYear() === n &&
        a.getUTCMonth() === r - 1 &&
        a.getUTCDate() === i
          ? { day: i, month: r, year: n }
          : void 0
      );
    }
    function A(e) {
      return typeof e == `object` && !!e && !Array.isArray(e);
    }
    function j(e) {
      return typeof e == `string` ? e : void 0;
    }
    function M(e) {
      return typeof e == `number` && Number.isFinite(e) ? e : void 0;
    }
  }),
  Ne = n((e, t) => {
    ((t.path = `chatgpt_finance_transactions/src/generated/FinanceTransactionsApiClient`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceTransactionsApiClient =
        e.decodeGetUserProfileResponse =
        e.decodeFinanceInstitution =
        e.decodeFinanceInstitutionMetadata =
        e.decodeFinanceProfileAccount =
        e.decodeListTransactionsResponse =
        e.decodeFinanceTransaction =
        e.decodeListTransactionsRequest =
        e.decodeFinanceTransactionFilter =
        e.decodeFinanceDateInterval =
        e.decodeEmptyToolRequest =
        e.ClientApiDecodeError =
          void 0));
    var n = O(),
      r = class extends Error {
        constructor(e, t) {
          (super(e + `: ` + t), (this.path = e), (this.message = e + `: ` + t));
        }
      };
    e.ClientApiDecodeError = r;
    function i(e, t) {
      return e + `.` + t;
    }
    function a(e, t) {
      if (typeof e != `object` || !e || Array.isArray(e))
        throw new r(t, `expected object`);
      return e;
    }
    function o(e, t) {
      if (typeof e != `string`) throw new r(t, `expected string`);
      return e;
    }
    function s(e, t) {
      if (typeof e != `number` || !Number.isFinite(e))
        throw new r(t, `expected finite number`);
      return e;
    }
    function c(e, t) {
      let n = s(e, t);
      if (!Number.isInteger(n)) throw new r(t, `expected integer`);
      return n;
    }
    function l(e, t) {
      if (typeof e != `boolean`) throw new r(t, `expected boolean`);
      return e;
    }
    function u(e, t) {
      if (e !== null) throw new r(t, `expected null`);
      return null;
    }
    function d(e, t, n) {
      if (!Array.isArray(e)) throw new r(t, `expected array`);
      return e.map((e, r) => n(e, t + `[` + String(r) + `]`));
    }
    function f(e, t, n) {
      for (let i of n)
        try {
          return i(e, t);
        } catch (e) {
          if (!(e instanceof r)) throw e;
        }
      throw new r(t, `did not match any supported schema`);
    }
    function p(e, t) {
      let n;
      try {
        n = JSON.parse(e);
      } catch {
        throw new r(t, `returned invalid JSON`);
      }
      let i = a(n, t),
        o = m(i);
      if (i.isError === !0 || o !== void 0)
        throw Error(o ?? t + ` returned an error response`);
      let s = i.structuredContent ?? i.structured_content;
      if (s === void 0)
        throw new r(t, `response is missing structured content`);
      return s;
    }
    function m(e) {
      if (typeof e.error == `string` && e.error.trim().length > 0)
        return e.error.trim();
      if (Array.isArray(e.content))
        for (let t of e.content) {
          if (typeof t != `object` || !t || Array.isArray(t)) continue;
          let e = t;
          if (
            e.type === `text` &&
            typeof e.text == `string` &&
            e.text.trim().length > 0
          )
            return e.text.trim();
        }
    }
    function h(e, t = `EmptyToolRequest`) {
      return (a(e, t), {});
    }
    e.decodeEmptyToolRequest = h;
    function g(e, t = `FinanceDateInterval`) {
      let n = a(e, t);
      return { start: o(n.start, i(t, `start`)), end: o(n.end, i(t, `end`)) };
    }
    e.decodeFinanceDateInterval = g;
    function _(e, t = `FinanceTransactionFilter`) {
      let n = a(e, t);
      return {
        field: o(n.field, i(t, `field`)),
        operator: o(n.operator, i(t, `operator`)),
        value: f(n.value, i(t, `value`), [
          (e, t) => o(e, t),
          (e, t) => d(e, t, (e, t) => o(e, t)),
          (e, t) => g(e, t),
        ]),
      };
    }
    e.decodeFinanceTransactionFilter = _;
    function v(e, t = `ListTransactionsRequest`) {
      let n = a(e, t);
      return {
        cursor: f(n.cursor, i(t, `cursor`), [
          (e, t) => o(e, t),
          (e, t) => u(e, t),
        ]),
        filters: d(n.filters, i(t, `filters`), (e, t) => _(e, t)),
        limit: c(n.limit, i(t, `limit`)),
      };
    }
    e.decodeListTransactionsRequest = v;
    function y(e, t = `FinanceTransaction`) {
      let n = a(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    Object.assign(
                      Object.assign(
                        Object.assign(
                          Object.assign(
                            Object.assign(
                              Object.assign(
                                Object.assign(
                                  {
                                    transaction_id: o(
                                      n.transaction_id,
                                      i(t, `transaction_id`),
                                    ),
                                    display_name: o(
                                      n.display_name,
                                      i(t, `display_name`),
                                    ),
                                  },
                                  n.date === void 0
                                    ? {}
                                    : {
                                        date: f(n.date, i(t, `date`), [
                                          (e, t) => o(e, t),
                                          (e, t) => u(e, t),
                                        ]),
                                      },
                                ),
                                n.datetime === void 0
                                  ? {}
                                  : {
                                      datetime: f(
                                        n.datetime,
                                        i(t, `datetime`),
                                        [(e, t) => o(e, t), (e, t) => u(e, t)],
                                      ),
                                    },
                              ),
                              n.merchant_name === void 0
                                ? {}
                                : {
                                    merchant_name: f(
                                      n.merchant_name,
                                      i(t, `merchant_name`),
                                      [(e, t) => o(e, t), (e, t) => u(e, t)],
                                    ),
                                  },
                            ),
                            n.amount_value === void 0
                              ? {}
                              : {
                                  amount_value: f(
                                    n.amount_value,
                                    i(t, `amount_value`),
                                    [(e, t) => s(e, t), (e, t) => u(e, t)],
                                  ),
                                },
                          ),
                          n.amount_label === void 0
                            ? {}
                            : {
                                amount_label: f(
                                  n.amount_label,
                                  i(t, `amount_label`),
                                  [(e, t) => o(e, t), (e, t) => u(e, t)],
                                ),
                              },
                        ),
                        n.iso_currency_code === void 0
                          ? {}
                          : {
                              iso_currency_code: f(
                                n.iso_currency_code,
                                i(t, `iso_currency_code`),
                                [(e, t) => o(e, t), (e, t) => u(e, t)],
                              ),
                            },
                      ),
                      n.unofficial_currency_code === void 0
                        ? {}
                        : {
                            unofficial_currency_code: f(
                              n.unofficial_currency_code,
                              i(t, `unofficial_currency_code`),
                              [(e, t) => o(e, t), (e, t) => u(e, t)],
                            ),
                          },
                    ),
                    { pending: l(n.pending, i(t, `pending`)) },
                  ),
                  n.account_id === void 0
                    ? {}
                    : {
                        account_id: f(n.account_id, i(t, `account_id`), [
                          (e, t) => o(e, t),
                          (e, t) => u(e, t),
                        ]),
                      },
                ),
                n.account_name === void 0
                  ? {}
                  : {
                      account_name: f(n.account_name, i(t, `account_name`), [
                        (e, t) => o(e, t),
                        (e, t) => u(e, t),
                      ]),
                    },
              ),
              n.category_primary === void 0
                ? {}
                : {
                    category_primary: f(
                      n.category_primary,
                      i(t, `category_primary`),
                      [(e, t) => o(e, t), (e, t) => u(e, t)],
                    ),
                  },
            ),
            n.category_detailed === void 0
              ? {}
              : {
                  category_detailed: f(
                    n.category_detailed,
                    i(t, `category_detailed`),
                    [(e, t) => o(e, t), (e, t) => u(e, t)],
                  ),
                },
          ),
          n.category_label === void 0
            ? {}
            : {
                category_label: f(n.category_label, i(t, `category_label`), [
                  (e, t) => o(e, t),
                  (e, t) => u(e, t),
                ]),
              },
        ),
        n.logo_url === void 0
          ? {}
          : {
              logo_url: f(n.logo_url, i(t, `logo_url`), [
                (e, t) => o(e, t),
                (e, t) => u(e, t),
              ]),
            },
      );
    }
    e.decodeFinanceTransaction = y;
    function b(e, t = `ListTransactionsResponse`) {
      let n = a(e, t);
      return Object.assign(
        {
          transactions: d(n.transactions, i(t, `transactions`), (e, t) =>
            y(e, t),
          ),
        },
        n.next_cursor === void 0
          ? {}
          : {
              next_cursor: f(n.next_cursor, i(t, `next_cursor`), [
                (e, t) => o(e, t),
                (e, t) => u(e, t),
              ]),
            },
      );
    }
    e.decodeListTransactionsResponse = b;
    function x(e, t = `FinanceProfileAccount`) {
      let n = a(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  { account_id: o(n.account_id, i(t, `account_id`)) },
                  n.display_account_type === void 0
                    ? {}
                    : {
                        display_account_type: f(
                          n.display_account_type,
                          i(t, `display_account_type`),
                          [(e, t) => o(e, t), (e, t) => u(e, t)],
                        ),
                      },
                ),
                n.mask === void 0
                  ? {}
                  : {
                      mask: f(n.mask, i(t, `mask`), [
                        (e, t) => o(e, t),
                        (e, t) => u(e, t),
                      ]),
                    },
              ),
              n.name === void 0
                ? {}
                : {
                    name: f(n.name, i(t, `name`), [
                      (e, t) => o(e, t),
                      (e, t) => u(e, t),
                    ]),
                  },
            ),
            n.official_name === void 0
              ? {}
              : {
                  official_name: f(n.official_name, i(t, `official_name`), [
                    (e, t) => o(e, t),
                    (e, t) => u(e, t),
                  ]),
                },
          ),
          n.subtype === void 0
            ? {}
            : {
                subtype: f(n.subtype, i(t, `subtype`), [
                  (e, t) => o(e, t),
                  (e, t) => u(e, t),
                ]),
              },
        ),
        n.type === void 0
          ? {}
          : {
              type: f(n.type, i(t, `type`), [
                (e, t) => o(e, t),
                (e, t) => u(e, t),
              ]),
            },
      );
    }
    e.decodeFinanceProfileAccount = x;
    function S(e, t = `FinanceInstitutionMetadata`) {
      let n = a(e, t);
      return Object.assign(
        {},
        n.name === void 0
          ? {}
          : {
              name: f(n.name, i(t, `name`), [
                (e, t) => o(e, t),
                (e, t) => u(e, t),
              ]),
            },
      );
    }
    e.decodeFinanceInstitutionMetadata = S;
    function C(e, t = `FinanceInstitution`) {
      let n = a(e, t);
      return Object.assign(
        Object.assign(
          {},
          n.institution === void 0
            ? {}
            : {
                institution: f(n.institution, i(t, `institution`), [
                  (e, t) => S(e, t),
                  (e, t) => u(e, t),
                ]),
              },
        ),
        {
          accounts: f(n.accounts, i(t, `accounts`), [
            (e, t) => d(e, t, (e, t) => x(e, t)),
            (e, t) => u(e, t),
          ]),
        },
      );
    }
    e.decodeFinanceInstitution = C;
    function w(e, t = `GetUserProfileResponse`) {
      let n = a(e, t);
      return Object.assign(
        {},
        n.institutions === void 0
          ? {}
          : {
              institutions: f(n.institutions, i(t, `institutions`), [
                (e, t) => d(e, t, (e, t) => C(e, t)),
                (e, t) => u(e, t),
              ]),
            },
      );
    }
    ((e.decodeGetUserProfileResponse = w),
      (e.FinanceTransactionsApiClient = class {
        constructor(e) {
          this.transport = e;
        }
        getUserProfile(e) {
          return n.__awaiter(this, void 0, void 0, function* () {
            let t = h(e, `getUserProfile.request`);
            return w(
              p(
                yield this.transport.callTool(
                  `get_user_profile`,
                  JSON.stringify(t),
                ),
                `get_user_profile`,
              ),
              `getUserProfile.response`,
            );
          });
        }
        listTransactions(e) {
          return n.__awaiter(this, void 0, void 0, function* () {
            let t = v(e, `listTransactions.request`);
            return b(
              p(
                yield this.transport.callTool(
                  `list_transactions`,
                  JSON.stringify(t),
                ),
                `list_transactions`,
              ),
              `listTransactions.response`,
            );
          });
        }
      }));
  }),
  Pe = n((e, t) => {
    ((t.path = `chatgpt_finance_transactions/src/FinanceTransactionsComponent`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceTransactionsComponent = void 0));
    var n = A().getValdiRuntime(),
      r = R().jsx,
      i = r.makeComponentPrototype(void 0, `2N6KH649XfCvy7an`),
      a = r.makeNodePrototype(`view`, void 0, `FPYD28G0JEtMBOjw`),
      o = r.makeNodePrototype(
        `scroll`,
        [`accessibilityId`, `finance-transactions-scroll`],
        `VqvsQIWgSj84Qnfj`,
      ),
      s = r.makeNodePrototype(`view`, void 0, `gIFw9C_9FTgp0Fzd`),
      c = r.makeNodePrototype(`view`, void 0, `hb6LcAZRKWNtCbs4`),
      l = r.makeNodePrototype(`view`, void 0, `AO8CrwqDpmz1LD5B`),
      u = r.makeNodePrototype(`view`, void 0, `GJu_L8NxV7_qZ8OW`),
      d = r.makeComponentPrototype(
        [`accessibilityId`, `finance-transactions-search`],
        `9Ky-qKPtEilg6nFw`,
      ),
      f = r.makeNodePrototype(`view`, void 0, `5eP6M1P6wSbHR90V`),
      p = r.makeComponentPrototype(
        [`accessibilityId`, `finance-transactions-filter-toggle`],
        `UW2Ub8yGd74SilBa`,
      ),
      m = r.makeNodePrototype(`view`, void 0, `AHYWFRqVvMDEgnaE`),
      h = r.makeNodePrototype(`label`, void 0, `vcviBoT-rsTjMS5J`),
      g = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-transactions-filters`],
        `pKW9ETWWeCMVhv_9`,
      ),
      _ = r.makeNodePrototype(`view`, void 0, `7Wxlb3fs0UbmfvQ1`),
      v = r.makeNodePrototype(`label`, void 0, `YgjyNppB3a5MZX8k`),
      y = r.makeComponentPrototype(
        [`accessibilityId`, `finance-transactions-clear-filters`],
        `sTHu_miDM_rNzXyd`,
      ),
      b = r.makeNodePrototype(`label`, void 0, `m1guy2HzmVJcGMnw`),
      x = r.makeNodePrototype(`view`, void 0, `tBpT96i2tlbshUMQ`),
      S = r.makeNodePrototype(`view`, void 0, `lIjvJAnjJ9SKpaQI`),
      C = r.makeNodePrototype(`label`, void 0, `nsBnG413JVp7Q1N4`),
      w = r.makeNodePrototype(`view`, void 0, `IC6pMfpOIC0szGw6`),
      ee = r.makeNodePrototype(`view`, void 0, `v3QryQmaf5N2_OK5`),
      te = r.makeNodePrototype(`label`, void 0, `TGgLs2eg35Pez1pf`),
      T = r.makeComponentPrototype(void 0, `laqkgDlVO_Hv3-pk`),
      ne = r.makeComponentPrototype(void 0, `4zZyXm-VCeuYM4Jb`),
      re = r.makeNodePrototype(`label`, void 0, `SgM7ETQgMLthHt-W`),
      ie = r.makeComponentPrototype(void 0, `WO6PGDKHWJqBOAxU`),
      ae = r.makeNodePrototype(
        `scroll`,
        [`accessibilityId`, `finance-transactions-category-filter`],
        `C8wzBkcSC__mJQSl`,
      ),
      E = r.makeNodePrototype(`view`, void 0, `Jhxm3CGhN7ickYRR`),
      D = r.makeComponentPrototype(
        [`accessibilityCategory`, `radio`],
        `gZP4vfeKG78DEu0B`,
      ),
      O = r.makeNodePrototype(`label`, void 0, `2vDZEKCMG5H5JXhU`),
      M = r.makeNodePrototype(`view`, void 0, `MfWPf5nKAO-Cc4vm`),
      N = r.makeComponentPrototype(void 0, `fBUD1wF8XFMpmOKS`),
      P = r.makeNodePrototype(`view`, void 0, `fLHNT1omoT8QCME3`),
      oe = r.makeComponentPrototype(void 0, `-lZwoBnNhY7Ej4Rg`),
      se = r.makeNodePrototype(`view`, void 0, `ExHwxwwmxNHgu2Qj`),
      ce = r.makeNodePrototype(`view`, void 0, `Hiiw5ha_PhLiOrXb`),
      le = r.makeNodePrototype(`view`, void 0, `qm0z2kqBRz8JN1ng`),
      F = r.makeNodePrototype(`view`, void 0, `DIg8XEvUmlsUcHyw`),
      ue = r.makeNodePrototype(`view`, void 0, `4l2952eZkl9fz0Jw`),
      ve = r.makeNodePrototype(`label`, void 0, `Br6CPGazID0-10Nk`),
      be = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-transactions-loading`],
        `WU15kVw3LYnNA8Lb`,
      ),
      Se = r.makeComponentPrototype(void 0, `8h6ITWmV2eZKsQqF`),
      Te = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-transactions-error`],
        `lTjrlvKuYyPpvfvE`,
      ),
      De = r.makeComponentPrototype(
        [`align`, `center`, `lines`, 0],
        `8Nuw8JMGBGMY4DEB`,
      ),
      Oe = r.makeComponentPrototype(
        [`accessibilityId`, `finance-transactions-retry`],
        `mvBfE8Iu6v4O9_Nj`,
      ),
      Ae = r.makeNodePrototype(`view`, void 0, `7iWofQ8R__iSoOPV`),
      Pe = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-transactions-empty`],
        `dgsPtkmYbDWI6v7g`,
      ),
      Fe = r.makeComponentPrototype(void 0, `1ZigsoGEkK9cXTqs`),
      Ie = r.makeNodePrototype(`label`, void 0, `az1wzwaom2CES6G8`),
      Le = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-transactions-loading-more`],
        `HJeUX9YJO_KzWHqt`,
      ),
      Re = r.makeComponentPrototype(void 0, `QWBBqH9PwPreNwe2`),
      ze = r.makeNodePrototype(`view`, void 0, `z2c74x8VGIJiTVn3`),
      Be = r.makeComponentPrototype(void 0, `hkOx3CgsP4pNCyO5`),
      Ve = r.makeComponentPrototype(void 0, `k-9eLHhH8lWPX-hG`),
      H = r.makeNodePrototype(`view`, void 0, `92zaIqd6Ovqgl4i-`),
      He = r.makeNodePrototype(`label`, void 0, `Vs0qbX7XSfjGcJaW`),
      Ue = r.makeNodePrototype(`label`, void 0, `WynVocEsV4u-STew`),
      We = r.makeNodePrototype(`view`, void 0, `uSiPoSBV0vOMP2TV`),
      Ge = r.makeNodePrototype(`label`, void 0, `YqWhabyQrE6545ae`),
      Ke = r.makeNodePrototype(`label`, void 0, `evZqpcLsltypINZ6`),
      qe = r.makeNodePrototype(`view`, void 0, `V8z-l03UAdCeRegC`),
      Je = r.makeNodePrototype(`view`, void 0, `Ki4T75pFEKDpFpyW`),
      Ye = r.makeNodePrototype(`image`, void 0, `z8jwoODsSdItPD1N`),
      Xe = r.makeComponentPrototype([`size`, 20], `d4uxuq1p7tP-edGs`),
      Ze = we(),
      U = pe(),
      Qe = xe(),
      $e = z(),
      W = I(),
      et = fe(),
      tt = _e(),
      G = ye(),
      nt = he(),
      rt = B(),
      it = ke(),
      at = V(),
      ot = Ee(),
      st = de(),
      K = j(),
      ct = me(),
      lt = k(),
      q = L(),
      ut = Ce(),
      dt = ge(),
      J = Me(),
      Y = je(),
      ft = Ne(),
      pt = 50,
      mt = 250,
      ht = 240,
      gt = `get_user_profile`,
      _t = `list_transactions`,
      X;
    (function (e) {
      ((e[(e.Loading = 0)] = `Loading`),
        (e[(e.Loaded = 1)] = `Loaded`),
        (e[(e.Failed = 2)] = `Failed`));
    })((X ||= {}));
    var Z;
    ((function (e) {
      ((e[(e.Date = 0)] = `Date`),
        (e[(e.Account = 1)] = `Account`),
        (e[(e.Category = 2)] = `Category`));
    })((Z ||= {})),
      (e.FinanceTransactionsComponent = class extends st.StatefulComponent {
        constructor() {
          (super(...arguments),
            (this.state = Object.assign(
              Object.assign({}, J.EMPTY_FINANCE_TRANSACTION_FILTER_STATE),
              {
                debouncedSearch: ``,
                isFilterMenuOpen: !1,
                isLoadingMore: !1,
                profileAccounts: [],
                status: X.Loading,
                transactions: [],
              },
            )),
            (this.requestGeneration = 0),
            (this.profileGeneration = 0),
            (this.scrollContentHeight = 0),
            (this.scrollOffset = 0),
            (this.scrollRef = new ct.ElementRef()),
            (this.handleSearchChange = (e) => {
              (this.setState({ search: e }),
                this.cancelSearchTimer(),
                (this.searchTimer = (0, lt.setTimeoutInterruptible)(() => {
                  ((this.searchTimer = void 0),
                    this.setState({ debouncedSearch: e }),
                    this.loadTransactions(
                      void 0,
                      !1,
                      Object.assign(Object.assign({}, this.currentFilters()), {
                        search: e,
                      }),
                    ));
                }, mt)));
            }),
            (this.toggleFilterMenu = () => {
              this.setState({
                isFilterMenuOpen: !this.state.isFilterMenuOpen,
                openFilter: void 0,
              });
            }),
            (this.closeFilterMenu = () => {
              (this.state.isFilterMenuOpen ||
                this.state.openFilter !== void 0) &&
                this.setState({ isFilterMenuOpen: !1, openFilter: void 0 });
            }),
            (this.handleFilterMenuLayout = (e) => {
              this.usesHostScroll &&
                this.state.isFilterMenuOpen &&
                e.height !== this.state.filterMenuHeight &&
                this.setState({ filterMenuHeight: e.height });
            }),
            (this.toggleDateFilter = () => {
              this.setState({
                openFilter: this.state.openFilter === Z.Date ? void 0 : Z.Date,
              });
            }),
            (this.toggleAccountFilter = () => {
              this.setState({
                openFilter:
                  this.state.openFilter === Z.Account ? void 0 : Z.Account,
              });
            }),
            (this.toggleCategoryFilter = () => {
              this.setState({
                openFilter:
                  this.state.openFilter === Z.Category ? void 0 : Z.Category,
              });
            }),
            (this.handleFilterChange = (e, t) => {
              if (this.state.openFilter === Z.Date) {
                let t = Tt(e);
                if (t === void 0) return;
                let n = Object.assign(
                  Object.assign({}, this.currentFilters()),
                  { dateRange: t },
                );
                (this.setState({ dateRange: t, openFilter: void 0 }),
                  this.loadTransactions(void 0, !1, n));
                return;
              }
              if (this.state.openFilter === Z.Account) {
                let t = Object.assign(
                  Object.assign({}, this.currentFilters()),
                  { accountId: e },
                );
                (this.setState({ accountId: e, openFilter: void 0 }),
                  this.loadTransactions(void 0, !1, t));
                return;
              }
              if (this.state.openFilter === Z.Category) {
                let t = Object.assign(
                  Object.assign({}, this.currentFilters()),
                  { categoryId: e },
                );
                (this.setState({ categoryId: e, openFilter: void 0 }),
                  this.loadTransactions(void 0, !1, t));
              }
            }),
            (this.clearFilters = () => {
              let e = Object.assign(Object.assign({}, this.currentFilters()), {
                accountId: ``,
                categoryId: ``,
                dateRange: J.FinanceTransactionDateRange.All,
              });
              (this.setState({
                accountId: ``,
                categoryId: ``,
                dateRange: J.FinanceTransactionDateRange.All,
                openFilter: void 0,
              }),
                this.loadTransactions(void 0, !1, e));
            }),
            (this.handleContentSizeChange = (e) => {
              ((this.scrollContentHeight = e.height),
                this.loadMoreIfNearBottom());
            }),
            (this.handleScroll = (e) => {
              let t = Math.max(0, e.y),
                n = t !== this.scrollOffset;
              ((this.scrollOffset = t),
                n && this.state.isFilterMenuOpen && this.closeFilterMenu(),
                this.loadMoreIfNearBottom());
            }),
            (this.handleScrollLayoutComplete = () => {
              this.loadMoreIfNearBottom();
            }),
            (this.loadMore = () => {
              this.canLoadMore &&
                this.loadTransactions(
                  this.state.nextCursor,
                  !0,
                  this.currentFilters(),
                );
            }),
            (this.retry = () => {
              let e = this.state.failedRequest;
              if (e === void 0) {
                this.loadTransactions(void 0, !1, this.currentFilters());
                return;
              }
              this.loadTransactions(e.cursor, e.append, e.filters);
            }));
        }
        onCreate() {
          if ((0, K.isVersionAtLeast)(59)) {
            let e = this.context?.platformServices;
            e?.apiService !== void 0 &&
              this.context?.requestContextProvider !== void 0 &&
              (this.financeApi = new Ze.AuthenticatedFinanceApi(e));
          }
          ((this.observedDismissFiltersKey = this.dismissFiltersKey),
            (this.observedRefreshKey = this.viewModel.refreshKey),
            (this.observedLoadMoreKey = this.loadMoreKey),
            this.loadProfile(),
            this.loadTransactions(void 0, !1, this.currentFilters()));
        }
        onViewModelUpdate() {
          let e = this.dismissFiltersKey,
            t = e !== void 0 && e !== this.observedDismissFiltersKey;
          ((this.observedDismissFiltersKey = e), t && this.closeFilterMenu());
          let n = this.loadMoreKey,
            r = n !== void 0 && n !== this.observedLoadMoreKey;
          ((this.observedLoadMoreKey = n),
            this.viewModel.refreshKey === this.observedRefreshKey
              ? this.usesHostScroll && r && this.loadMore()
              : ((this.observedRefreshKey = this.viewModel.refreshKey),
                this.loadProfile(),
                this.loadTransactions(void 0, !1, this.currentFilters())),
            this.reportPaginationState());
        }
        onDestroy() {
          var e, t;
          ((this.requestGeneration += 1),
            (this.profileGeneration += 1),
            (e = this.activeProfileTask) == null || e.cancel(),
            (this.activeProfileTask = void 0),
            (t = this.activeTransactionsTask) == null || t.cancel(),
            (this.activeTransactionsTask = void 0),
            this.cancelSearchTimer());
        }
        onRender() {
          let e = this.usesHostScroll,
            t = (0, J.buildFinanceAccountOptions)(
              this.state.profileAccounts,
              !1,
            ),
            n = new Map(this.state.profileAccounts.map((e) => [e.id, e])),
            c =
              e &&
              this.state.isFilterMenuOpen &&
              this.state.filterMenuHeight !== void 0
                ? this.filterMenuTop + this.state.filterMenuHeight
                : void 0;
          (r.beginComponent($e.OAITheme, i, void 0, void 0),
            r.setViewModelProperty(`fill`, !e),
            r.setViewModelProperty(`mode`, this.themeMode),
            r.setUnnamedSlot(() => {
              (r.beginRender(a, void 0),
                r.setAttributeStyle(`style`, $.root),
                r.setAttributeString(`height`, e ? void 0 : `100%`),
                r.setAttributeNumber(`minHeight`, c),
                e
                  ? this.renderBody(n)
                  : (r.beginRender(o, void 0),
                    r.setAttributeRef(this.scrollRef),
                    r.setAttributeFunction(
                      `onContentSizeChange`,
                      this.handleContentSizeChange,
                    ),
                    r.setAttributeFunction(
                      `onLayoutComplete`,
                      this.handleScrollLayoutComplete,
                    ),
                    r.setAttributeFunction(`onScroll`, this.handleScroll),
                    r.setAttributeStyle(`style`, $.scroll),
                    this.renderBody(n),
                    r.endRender()),
                this.state.isFilterMenuOpen &&
                  (r.beginRender(s, void 0),
                  r.setAttributeString(
                    `accessibilityLabel`,
                    Y.default.financeTransactionsCloseFiltersAccessibilityLabel(),
                  ),
                  r.setAttributeFunction(`onTap`, this.closeFilterMenu),
                  r.setAttributeStyle(`style`, $.filterBackdrop),
                  r.endRender()),
                this.state.isFilterMenuOpen &&
                  this.renderFilterMenu(t, this.activeFilterCount),
                r.endRender());
            }),
            r.endComponent());
        }
        get dismissFiltersKey() {
          if ((0, K.isVersionAtLeast)(51))
            return this.viewModel.dismissFiltersKey;
        }
        get usesHostScroll() {
          return (0, K.isVersionAtLeast)(51)
            ? this.viewModel.hostScroll === !0
            : !1;
        }
        get loadMoreKey() {
          if ((0, K.isVersionAtLeast)(51)) return this.viewModel.loadMoreKey;
        }
        get activeFilterCount() {
          return (
            (this.state.dateRange === J.FinanceTransactionDateRange.All
              ? 0
              : 1) +
            (this.state.accountId.length === 0 ? 0 : 1) +
            (this.state.categoryId.length === 0 ? 0 : 1)
          );
        }
        get filterMenuTop() {
          return (
            W.OAISpacing.TwoPointFive +
            W.OAISpacing.Five -
            (this.usesHostScroll ? 0 : this.scrollOffset)
          );
        }
        get canLoadMore() {
          return (
            this.state.status === X.Loaded &&
            this.state.nextCursor !== void 0 &&
            !this.state.isLoadingMore &&
            this.state.failedRequest?.append !== !0
          );
        }
        reportPaginationState() {
          if ((0, K.isVersionAtLeast)(51)) {
            let e = this.viewModel.onPaginationStateChange;
            if (!this.usesHostScroll || e === void 0) {
              ((this.reportedPaginationState = void 0),
                (this.reportedPaginationCallback = void 0));
              return;
            }
            let t = {
              canLoadMore: this.canLoadMore,
              isLoadingMore: this.state.isLoadingMore,
            };
            if (
              e === this.reportedPaginationCallback &&
              t.canLoadMore === this.reportedPaginationState?.canLoadMore &&
              t.isLoadingMore === this.reportedPaginationState?.isLoadingMore
            )
              return;
            ((this.reportedPaginationCallback = e),
              (this.reportedPaginationState = t),
              e(t));
          }
        }
        get themeMode() {
          return this.viewModel.isDarkMode === void 0
            ? $e.OAIThemeMode.System
            : this.viewModel.isDarkMode
              ? $e.OAIThemeMode.Dark
              : $e.OAIThemeMode.Light;
        }
        renderBody(e) {
          (r.beginRender(c, void 0),
            r.setAttributeStyle(`style`, $.content),
            this.renderControls(),
            this.renderContent(e),
            r.endRender());
        }
        renderControls() {
          let e = this.activeFilterCount;
          (r.beginRender(l, void 0),
            r.setAttributeStyle(`style`, $.controls),
            r.beginRender(u, void 0),
            r.setAttributeStyle(`style`, $.searchContainer),
            r.beginComponent(it.SearchField, d, void 0, void 0),
            r.setViewModelProperty(
              `accessibilityLabel`,
              Y.default.financeTransactionsSearchAccessibilityLabel(),
            ),
            r.setViewModelProperty(
              `clearAccessibilityLabel`,
              Y.default.financeTransactionsClearSearchAccessibilityLabel(),
            ),
            r.setViewModelProperty(`clearIconSrc`, U.default.xCircleFilled),
            r.setViewModelProperty(`iconSrc`, U.default.search),
            r.setViewModelProperty(`onChange`, this.handleSearchChange),
            r.setViewModelProperty(
              `placeholder`,
              Y.default.financeTransactionsSearchPlaceholder(),
            ),
            r.setViewModelProperty(`variant`, it.SearchFieldVariant.PageTable),
            r.setViewModelProperty(`value`, this.state.search),
            r.endComponent(),
            r.endRender(),
            r.beginRender(f, void 0),
            r.setAttributeStyle(`style`, $.filterButtonContainer),
            r.beginComponent(nt.IconButton, p, void 0, void 0),
            r.setViewModelProperty(
              `accessibilityLabel`,
              e === 0
                ? Y.default.financeTransactionsOpenFiltersAccessibilityLabel()
                : e === 1
                  ? Y.default.financeTransactionsOpenFiltersOneActiveAccessibilityLabel(
                      e,
                    )
                  : Y.default.financeTransactionsOpenFiltersMultipleActiveAccessibilityLabel(
                      e,
                    ),
            ),
            r.setViewModelProperty(
              `iconColor`,
              this.state.isFilterMenuOpen || e > 0
                ? W.OAIColor.IconPrimary
                : W.OAIColor.IconTertiary,
            ),
            r.setViewModelProperty(`onPress`, this.toggleFilterMenu),
            r.setViewModelProperty(
              `selected`,
              this.state.isFilterMenuOpen || e > 0,
            ),
            r.setViewModelProperty(`selectedStyle`, $.filterButtonSelected),
            r.setViewModelProperty(`src`, U.default.filterLines),
            r.setViewModelProperty(`style`, $.filterButton),
            r.setViewModelProperty(`variant`, nt.IconButtonVariant.Ghost),
            r.endComponent(),
            e > 0 &&
              (r.beginRender(m, void 0),
              r.setAttributeStyle(`style`, $.filterCount),
              r.beginRender(h, void 0),
              r.setAttributeStyle(`style`, $.filterCountLabel),
              r.setAttributeString(
                `value`,
                (0, dt.formatNumber)(e, 0, this.viewModel.locale),
              ),
              r.endRender(),
              r.endRender()),
            r.endRender(),
            r.endRender());
        }
        renderFilterMenu(e, t) {
          let n = this.getDateRangeOptions(),
            i = (0, J.buildFinanceCategoryOptions)(),
            a =
              n.find((e) => e.value === this.state.dateRange)?.label ??
              Y.default.financeTransactionsDateRangeAll(),
            o = e.find((e) => e.id === this.state.accountId),
            s = o === void 0 ? void 0 : this.makeAccountFilterOption(o),
            c = o?.label ?? Y.default.financeTransactionsAllAccounts(),
            l =
              i.find((e) => e.id === this.state.categoryId)?.label ??
              Y.default.financeTransactionsAllCategories(),
            u = Y.default.financeTransactionsDateFilterLabel(),
            d = Y.default.financeTransactionsAccountFilterLabel(),
            f = Y.default.financeTransactionsCategoryFilterLabel();
          (r.beginRender(g, void 0),
            r.setAttributeStyle(`style`, $.filterPopover),
            r.setAttributeString(
              `accessibilityLabel`,
              Y.default.financeTransactionsFiltersAccessibilityLabel(),
            ),
            r.setAttributeFunction(`onLayout`, this.handleFilterMenuLayout),
            r.setAttributeNumber(`top`, this.filterMenuTop),
            r.beginRender(_, void 0),
            r.setAttributeStyle(`style`, $.filterHeader),
            r.beginRender(v, void 0),
            r.setAttributeStyle(`style`, $.filterTitle),
            r.setAttributeString(`value`, u),
            r.endRender(),
            t > 0 &&
              (r.beginComponent(rt.Pressable, y, void 0, void 0),
              r.setViewModelProperty(`onPress`, this.clearFilters),
              r.setViewModelProperty(`style`, $.filterClearButton),
              r.setUnnamedSlot(() => {
                (r.beginRender(b, void 0),
                  r.setAttributeStyle(`style`, $.filterClearLabel),
                  r.setAttributeString(
                    `value`,
                    Y.default.financeTransactionsClearFilters(),
                  ),
                  r.endRender());
              }),
              r.endComponent()),
            r.endRender(),
            this.renderFilterOption(Z.Date, u, a, void 0),
            this.state.openFilter === Z.Date && this.renderOpenFilter(e, i, n),
            r.beginRender(x, void 0),
            r.setAttributeStyle(`style`, $.filterDivider),
            r.endRender(),
            r.beginRender(S, void 0),
            r.setAttributeStyle(`style`, $.filterHeader),
            r.beginRender(C, void 0),
            r.setAttributeStyle(`style`, $.filterTitle),
            r.setAttributeString(`value`, d),
            r.endRender(),
            r.endRender(),
            this.renderFilterOption(Z.Account, d, c, s),
            this.state.openFilter === Z.Account &&
              this.renderOpenFilter(e, i, n),
            r.beginRender(w, void 0),
            r.setAttributeStyle(`style`, $.filterDivider),
            r.endRender(),
            r.beginRender(ee, void 0),
            r.setAttributeStyle(`style`, $.filterHeader),
            r.beginRender(te, void 0),
            r.setAttributeStyle(`style`, $.filterTitle),
            r.setAttributeString(`value`, f),
            r.endRender(),
            r.endRender(),
            this.renderFilterOption(Z.Category, f, l, void 0),
            this.state.openFilter === Z.Category &&
              this.renderOpenFilter(e, i, n),
            r.endRender());
        }
        getDateRangeOptions() {
          return [
            {
              label: Y.default.financeTransactionsDateRangeAll(),
              value: J.FinanceTransactionDateRange.All,
            },
            {
              label: Y.default.financeTransactionsDateRangeThisMonth(),
              value: J.FinanceTransactionDateRange.ThisMonth,
            },
            {
              label: Y.default.financeTransactionsDateRangeLastMonth(),
              value: J.FinanceTransactionDateRange.LastMonth,
            },
            {
              label: Y.default.financeTransactionsDateRangeThisYear(),
              value: J.FinanceTransactionDateRange.ThisYear,
            },
            {
              label: Y.default.financeTransactionsDateRangeLastYear(),
              value: J.FinanceTransactionDateRange.LastYear,
            },
          ];
        }
        renderFilterOption(e, t, n, i) {
          let a = e === Z.Date,
            o = e === Z.Category;
          (r.beginComponent(rt.Pressable, T, void 0, void 0),
            r.setViewModelProperty(
              `accessibilityId`,
              a
                ? `finance-transactions-date-filter-toggle`
                : o
                  ? `finance-transactions-category-filter-toggle`
                  : `finance-transactions-account-filter-toggle`,
            ),
            r.setViewModelProperty(
              `accessibilityLabel`,
              Y.default.financeTransactionsFilterOptionAccessibilityLabel(t, n),
            ),
            r.setViewModelProperty(
              `onPress`,
              a
                ? this.toggleDateFilter
                : o
                  ? this.toggleCategoryFilter
                  : this.toggleAccountFilter,
            ),
            r.setViewModelProperty(`style`, $.filterOption),
            r.setUnnamedSlot(() => {
              (o
                ? this.renderCategoryFilterIcon(
                    this.state.categoryId,
                    `finance-transactions-category-filter-toggle-icon`,
                  )
                : (r.beginComponent(G.Icon, ne, void 0, void 0),
                  r.setViewModelProperty(
                    `src`,
                    a ? U.default.calendar : U.default.wallet,
                  ),
                  r.setViewModelProperty(`color`, W.OAIColor.IconPrimary),
                  r.setViewModelProperty(`size`, W.OAISpacing.TwoPointFive),
                  r.endComponent()),
                r.beginRender(re, void 0),
                r.setAttributeStyle(`style`, $.filterOptionValue),
                r.setAttributeString(`value`, i?.label ?? n),
                r.endRender(),
                r.beginComponent(G.Icon, ie, void 0, void 0),
                r.setViewModelProperty(
                  `src`,
                  this.state.openFilter === e
                    ? U.default.chevronDown
                    : U.default.chevronRight,
                ),
                r.setViewModelProperty(`color`, W.OAIColor.IconTertiary),
                r.setViewModelProperty(`size`, W.OAISpacing.Two),
                r.endComponent());
            }),
            r.endComponent());
        }
        renderOpenFilter(e, t, n) {
          let i = this.state.openFilter;
          if (i === void 0) return;
          let a = i === Z.Date,
            o = i === Z.Category,
            s = a
              ? n
              : o
                ? [
                    {
                      label: Y.default.financeTransactionsAllCategories(),
                      value: ``,
                    },
                    ...t.map((e) => ({ label: e.label, value: e.id })),
                  ]
                : [
                    {
                      label: Y.default.financeTransactionsAllAccounts(),
                      value: ``,
                    },
                    ...e.map((e) => this.makeAccountFilterOption(e)),
                  ];
          if (o) {
            (r.beginRender(ae, void 0),
              r.setAttributeStyle(`style`, $.categoryFilterChoices),
              s.map((e) => this.renderFilterChoice(e, i)),
              r.endRender());
            return;
          }
          (r.beginRender(E, void 0),
            r.setAttributeString(
              `accessibilityId`,
              a
                ? `finance-transactions-date-filter`
                : `finance-transactions-account-filter`,
            ),
            r.setAttributeStyle(`style`, $.filterChoices),
            s.map((e) => this.renderFilterChoice(e, i)),
            r.endRender());
        }
        renderFilterChoice(e, t) {
          let n = t === Z.Date,
            i = t === Z.Category,
            a =
              e.value ===
              (n
                ? this.state.dateRange
                : i
                  ? this.state.categoryId
                  : this.state.accountId),
            o = n
              ? `finance-transactions-date-filter`
              : i
                ? `finance-transactions-category-filter`
                : `finance-transactions-account-filter`,
            s = i && e.value.length === 0 ? `all` : e.value;
          (r.beginComponent(rt.Pressable, D, e.value, void 0),
            r.setViewModelProperty(`accessibilityId`, `${o}.${s}`),
            r.setViewModelProperty(
              `accessibilityLabel`,
              e.accessibilityLabel ?? e.label,
            ),
            r.setViewModelProperty(`accessibilityStateSelected`, a),
            r.setViewModelProperty(`onPress`, () =>
              this.handleFilterChange(e.value, e),
            ),
            r.setViewModelProperty(`style`, $.filterChoice),
            r.setUnnamedSlot(() => {
              (i &&
                this.renderCategoryFilterIcon(
                  e.value,
                  `finance-transactions-category-filter-icon.${s}`,
                ),
                r.beginRender(O, void 0),
                r.setAttributeStyle(`style`, $.filterChoiceLabel),
                r.setAttributeString(`value`, e.label),
                r.endRender(),
                r.beginRender(M, void 0),
                r.setAttributeStyle(`style`, $.filterCheckmark),
                a &&
                  (r.beginComponent(G.Icon, N, void 0, void 0),
                  r.setViewModelProperty(`src`, U.default.check),
                  r.setViewModelProperty(`color`, W.OAIColor.IconPrimary),
                  r.setViewModelProperty(`size`, W.OAISpacing.TwoPointFive),
                  r.endComponent()),
                r.endRender());
            }),
            r.endComponent());
        }
        renderCategoryFilterIcon(e, t) {
          let n =
            e.length === 0
              ? U.default.category
              : ((0, Qe.getIconAsset)((0, J.getFinanceCategoryIcon)(e)) ??
                U.default.circleDollarSign);
          (r.beginRender(P, void 0),
            r.setAttributeString(`accessibilityId`, t),
            r.setAttributeStyle(`style`, $.categoryFilterIcon),
            r.beginComponent(G.Icon, oe, void 0, void 0),
            r.setViewModelProperty(`src`, n),
            r.setViewModelProperty(`color`, W.OAIColor.IconPrimary),
            r.setViewModelProperty(`size`, W.OAISpacing.TwoPointFive),
            r.endComponent(),
            r.endRender());
        }
        makeAccountFilterOption(e) {
          let t = this.state.profileAccounts.find((t) => t.id === e.id),
            n =
              t?.name?.trim() ||
              t?.officialName?.trim() ||
              Y.default.financeTransactionsAccountFallbackLabel(),
            r = t?.mask?.replace(/[^0-9A-Za-z]/g, ``).slice(-4) || void 0;
          return {
            accessibilityLabel: e.label,
            label:
              r === void 0
                ? n
                : Y.default.financeTransactionsAccountFilterWithLastFour(n, r),
            value: e.id,
          };
        }
        renderContent(e) {
          if (this.state.status === X.Loading) {
            this.renderLoadingState();
            return;
          }
          if (
            this.state.status === X.Failed &&
            this.state.transactions.length === 0
          ) {
            this.renderErrorState();
            return;
          }
          let t = this.state.transactions.filter(
              J.isCompleteFinanceTransaction,
            ),
            n = this.state.failedRequest?.append === !0;
          if (t.length === 0) {
            (r.beginRender(se, void 0),
              r.setAttributeStyle(`style`, $.results),
              this.renderEmptyState(),
              n && this.renderErrorState(),
              this.state.isLoadingMore && this.renderLoadingMore(),
              r.endRender());
            return;
          }
          let i = (0, J.groupFinanceTransactionsByDate)(t);
          (r.beginRender(ce, void 0),
            r.setAttributeStyle(`style`, $.results),
            r.beginRender(le, void 0),
            r.setAttributeStyle(`style`, $.list),
            i.map((t) => {
              (r.beginRender(F, t.date),
                r.setAttributeStyle(`style`, $.group),
                r.setAttributeString(
                  `accessibilityId`,
                  `finance-transactions-group-${t.date}`,
                ),
                r.beginRender(ue, void 0),
                r.setAttributeStyle(`style`, $.groupTitleContainer),
                r.beginRender(ve, void 0),
                r.setAttributeStyle(`style`, $.groupTitle),
                r.setAttributeString(
                  `value`,
                  (0, J.formatFinanceTransactionGroupDate)(
                    t.date,
                    this.viewModel.locale,
                  ),
                ),
                r.endRender(),
                r.endRender(),
                t.transactions.map((t) => this.renderTransaction(t, e)),
                r.endRender());
            }),
            r.endRender(),
            n && this.renderErrorState(),
            this.state.isLoadingMore && this.renderLoadingMore(),
            r.endRender());
        }
        renderLoadingState() {
          (r.beginRender(be, void 0),
            r.setAttributeStyle(`style`, $.messageContainer),
            r.beginComponent(et.ActivityIndicator, Se, void 0, void 0),
            r.setViewModelProperty(
              `accessibilityLabel`,
              Y.default.financeTransactionsLoadingAccessibilityLabel(),
            ),
            r.setViewModelProperty(`size`, et.ActivityIndicatorSize.Small),
            r.endComponent(),
            r.endRender());
        }
        renderErrorState() {
          (r.beginRender(Te, void 0),
            r.setAttributeStyle(`style`, $.messageContainer),
            r.beginComponent(at.Text, De, void 0, void 0),
            r.setViewModelProperty(`size`, W.OAITextSize.BodyMedium),
            r.setViewModelProperty(`tone`, at.TextTone.Secondary),
            r.setViewModelProperty(
              `value`,
              Y.default.financeTransactionsLoadError(),
            ),
            r.endComponent(),
            r.beginComponent(tt.Button, Oe, void 0, void 0),
            r.setViewModelProperty(
              `label`,
              Y.default.financeTransactionsRetry(),
            ),
            r.setViewModelProperty(`labelStyle`, $.retryButtonLabel),
            r.setViewModelProperty(`onPress`, this.retry),
            r.setViewModelProperty(`size`, W.OAIControlSize.Md),
            r.setViewModelProperty(`style`, $.retryButton),
            r.setViewModelProperty(`variant`, tt.ButtonVariant.Secondary),
            r.endComponent(),
            r.endRender());
        }
        renderEmptyState() {
          (r.beginRender(Ae, void 0),
            r.setAttributeStyle(`style`, $.emptyContainer),
            r.beginRender(Pe, void 0),
            r.setAttributeStyle(`style`, $.emptyCard),
            r.beginComponent(G.Icon, Fe, void 0, void 0),
            r.setViewModelProperty(`color`, W.OAIColor.IconPrimary),
            r.setViewModelProperty(`size`, W.OAISpacing.Four),
            r.setViewModelProperty(`src`, U.default.search),
            r.endComponent(),
            r.beginRender(Ie, void 0),
            r.setAttributeStyle(`style`, $.emptyTitle),
            r.setAttributeString(`value`, Y.default.financeTransactionsEmpty()),
            r.endRender(),
            r.endRender(),
            r.endRender());
        }
        renderLoadingMore() {
          (r.beginRender(Le, void 0),
            r.setAttributeStyle(`style`, $.loadMoreContainer),
            r.beginComponent(et.ActivityIndicator, Re, void 0, void 0),
            r.setViewModelProperty(
              `accessibilityLabel`,
              Y.default.financeTransactionsLoadingMoreAccessibilityLabel(),
            ),
            r.setViewModelProperty(`size`, et.ActivityIndicatorSize.Small),
            r.endComponent(),
            r.endRender());
        }
        renderTransaction(e, t) {
          let n = this.viewModel.sensitiveValuesHidden === !0,
            i = e.accountId === void 0 ? void 0 : t.get(e.accountId),
            a =
              i?.name?.trim() ||
              i?.officialName?.trim() ||
              e.accountName?.trim(),
            o = (0, J.getFinanceTransactionCategoryPresentation)(e),
            s =
              (0, Qe.getIconAsset)(o.sidebarIcon) ?? U.default.circleDollarSign,
            c =
              i === void 0 ? a : (0, J.getFinanceTransactionAccountSubtitle)(i),
            l =
              c === void 0 || c.length === 0
                ? o.label
                : Y.default.financeTransactionsTransactionMetadata(o.label, c),
            u = (0, J.formatFinanceTransactionListAmount)(
              e,
              this.viewModel.locale,
              n,
            ),
            d = this.context?.host !== void 0,
            f = n ? Y.default.financeTransactionsAmountHidden() : u,
            p =
              a === void 0
                ? e.pending
                  ? Y.default.financeTransactionsPendingTransactionAccessibilityLabel(
                      e.displayName,
                      o.label,
                      f,
                    )
                  : Y.default.financeTransactionsTransactionAccessibilityLabel(
                      e.displayName,
                      o.label,
                      f,
                    )
                : e.pending
                  ? Y.default.financeTransactionsPendingTransactionWithAccountAccessibilityLabel(
                      e.displayName,
                      a,
                      o.label,
                      f,
                    )
                  : Y.default.financeTransactionsTransactionWithAccountAccessibilityLabel(
                      e.displayName,
                      a,
                      o.label,
                      f,
                    );
          (r.beginRender(ze, e.transactionId),
            r.setAttributeStyle(`style`, $.transactionRowContainer),
            r.beginComponent(rt.Pressable, Be, void 0, void 0),
            r.setViewModelProperty(`style`, $.transactionRow),
            r.setViewModelProperty(`hoveredStyle`, $.rowHovered),
            r.setViewModelProperty(`pressedStyle`, $.rowPressed),
            r.setViewModelProperty(
              `accessibilityId`,
              `finance-transaction-${e.transactionId}`,
            ),
            r.setViewModelProperty(`accessibilityLabel`, p),
            r.setViewModelProperty(`disabled`, !d),
            r.setViewModelProperty(
              `onPress`,
              d ? () => this.openTransactionDetail(e, a) : void 0,
            ),
            r.setUnnamedSlot(() => {
              (r.beginComponent(vt, Ve, void 0, void 0),
                r.setViewModelProperty(`fallbackIcon`, s),
                r.setViewModelProperty(`logoUrl`, e.logoUrl),
                r.endComponent(),
                r.beginRender(H, void 0),
                r.setAttributeStyle(`style`, $.transactionCopy),
                r.beginRender(He, void 0),
                r.setAttributeStyle(`style`, $.transactionTitle),
                r.setAttributeString(`value`, e.displayName),
                r.endRender(),
                r.beginRender(Ue, void 0),
                r.setAttributeStyle(`style`, $.metadataLabel),
                r.setAttributeString(`value`, l),
                r.endRender(),
                r.endRender(),
                r.beginRender(We, void 0),
                r.setAttributeStyle(`style`, $.amountColumn),
                r.beginRender(Ge, void 0),
                r.setAttributeStyle(`style`, $.amount),
                r.setAttributeString(`accessibilityLabel`, f),
                r.setAttributeString(
                  `color`,
                  !n && (e.amountValue ?? 0) > 0
                    ? W.OAIColor.ThemeGreenText
                    : W.OAIColor.TextPrimary,
                ),
                r.setAttributeString(`value`, u),
                r.endRender(),
                e.pending &&
                  (r.beginRender(Ke, void 0),
                  r.setAttributeStyle(`style`, $.pendingLabel),
                  r.setAttributeString(
                    `value`,
                    Y.default.financeTransactionsPending(),
                  ),
                  r.endRender()),
                r.endRender());
            }),
            r.endComponent(),
            r.beginRender(qe, void 0),
            r.setAttributeStyle(`style`, $.transactionDivider),
            r.endRender(),
            r.endRender());
        }
        loadMoreIfNearBottom() {
          let e = this.scrollRef.single()?.frame.height ?? 0;
          this.usesHostScroll ||
            e <= 0 ||
            this.scrollContentHeight <= 0 ||
            this.scrollOffset + e < this.scrollContentHeight - ht ||
            this.loadMore();
        }
        openTransactionDetail(e, t) {
          let n = this.context?.host,
            r = (0, J.getFinanceTransactionDate)(e);
          if (!(0, K.isVersionAtLeast)(35) || n === void 0 || r === void 0)
            return;
          let i = this.viewModel.sensitiveValuesHidden === !0,
            a = e.displayName.trim(),
            o = (0, J.getFinanceTransactionCategoryPresentation)(e),
            s = e.logoUrl?.trim();
          n.openTransactionDetail({
            transactionId: e.transactionId.trim(),
            displayTitle: a,
            merchantName: e.merchantName?.trim() || a,
            transactionDate: r,
            dateLabel: (0, J.formatFinanceTransactionDetailDate)(
              r,
              this.viewModel.locale,
            ),
            amountLabel: (0, J.formatFinanceTransactionAmount)(
              e,
              this.viewModel.locale,
              i,
            ),
            currencyCode: (0, J.getFinanceTransactionCurrencyCode)(e),
            accountName: i ? void 0 : t,
            primaryCategory: o.label,
            primaryCategoryKey: o.primaryCategoryKey,
            primaryCategoryId: o.primaryCategoryId,
            categoryIcon: o.sidebarIcon,
            pending: e.pending,
            monthStart: `${r.slice(0, 7)}-01`,
            logoUrl: s === void 0 || s.length === 0 ? void 0 : s,
            query: Y.default.financeTransactionsDetailQuery(a),
            sensitiveValuesHidden: i,
          });
        }
        loadProfile() {
          let e = this.context?.host,
            t = ++this.profileGeneration;
          !(0, K.isVersionAtLeast)(35) ||
            (e === void 0 && this.financeApi === void 0) ||
            this.requestTool(e, gt, void 0).then(
              (e) => {
                if (t === this.profileGeneration)
                  try {
                    let t = (0, J.parseFinanceProfileJson)(JSON.stringify(e));
                    if (
                      this.state.accountId.length > 0 &&
                      !t.some((e) => e.id === this.state.accountId)
                    ) {
                      let e = Object.assign(
                        Object.assign({}, this.currentFilters()),
                        { accountId: `` },
                      );
                      (this.setState({ accountId: ``, profileAccounts: t }),
                        this.loadTransactions(void 0, !1, e));
                    } else this.setState({ profileAccounts: t });
                  } catch {
                    n.isLoggingEnabled &&
                      console.warn(
                        `Unable to decode the Finance profile for transaction filters.`,
                      );
                  }
              },
              () => {
                t === this.profileGeneration &&
                  n.isLoggingEnabled &&
                  console.warn(
                    `Unable to load the Finance profile for transaction filters.`,
                  );
              },
            );
        }
        loadTransactions(e, t, n) {
          let r = this.context?.host,
            i = ++this.requestGeneration,
            a = { append: t, cursor: e, filters: n };
          if (
            !(0, K.isVersionAtLeast)(35) ||
            (r === void 0 && this.financeApi === void 0)
          ) {
            (this.setState({
              failedRequest: a,
              isLoadingMore: !1,
              status: X.Failed,
            }),
              this.reportPaginationState());
            return;
          }
          (t
            ? this.setState({ failedRequest: void 0, isLoadingMore: !0 })
            : this.setState({
                failedRequest: void 0,
                isLoadingMore: !1,
                nextCursor: void 0,
                status: X.Loading,
                transactions: [],
              }),
            this.reportPaginationState());
          let o = {
            cursor: e ?? null,
            filters: (0, J.buildFinanceTransactionFilters)(n, new Date()),
            limit: pt,
          };
          this.requestTool(r, _t, o).then(
            (e) => {
              if (i === this.requestGeneration) {
                try {
                  let n = (0, J.parseFinanceTransactionsPageJson)(
                    JSON.stringify(e),
                  );
                  this.setState({
                    failedRequest: void 0,
                    isLoadingMore: !1,
                    nextCursor: n.nextCursor,
                    status: X.Loaded,
                    transactions: t
                      ? [...this.state.transactions, ...n.transactions]
                      : n.transactions,
                  });
                } catch {
                  this.handleTransactionLoadFailure(a, i);
                  return;
                }
                this.reportPaginationState();
              }
            },
            () => this.handleTransactionLoadFailure(a, i),
          );
        }
        handleTransactionLoadFailure(e, t) {
          t === this.requestGeneration &&
            (n.isLoggingEnabled &&
              console.warn(`Unable to load Finance transactions.`),
            this.setState({
              failedRequest: e,
              isLoadingMore: !1,
              status: this.state.transactions.length > 0 ? X.Loaded : X.Failed,
            }),
            this.reportPaginationState());
        }
        requestTool(e, t, n) {
          var r, i;
          let a = this.financeApi;
          if (a === void 0) {
            if (e === void 0)
              return Promise.reject(
                Error(
                  `Finance transactions have no authenticated request transport.`,
                ),
              );
            let r = new ft.FinanceTransactionsApiClient(e);
            return t === gt
              ? r.getUserProfile({})
              : n === void 0
                ? Promise.reject(
                    Error(
                      `Finance transactions require typed pagination arguments.`,
                    ),
                  )
                : r.listTransactions(n);
          }
          if ((0, K.isVersionAtLeast)(59))
            try {
              let e = this.context?.requestContextProvider?.getRequestContext();
              if (e === void 0)
                throw Error(
                  `Finance transaction request context is unavailable.`,
                );
              let o;
              if (t === gt)
                ((r = this.activeProfileTask) == null || r.cancel(),
                  (o = a.getUserProfile(e)),
                  (this.activeProfileTask = o));
              else {
                if (n === void 0)
                  throw Error(
                    `Finance transactions require typed pagination arguments.`,
                  );
                ((i = this.activeTransactionsTask) == null || i.cancel(),
                  (o = a.listTransactions(n, e)),
                  (this.activeTransactionsTask = o));
              }
              return o.result.then((e) => St(yt(e, t)));
            } catch (e) {
              return Promise.reject(e);
            }
          return Promise.reject(
            Error(
              `Authenticated Finance requests are unavailable on this host.`,
            ),
          );
        }
        currentFilters() {
          return {
            accountId: this.state.accountId,
            categoryId: this.state.categoryId,
            dateRange: this.state.dateRange,
            search: this.state.debouncedSearch,
          };
        }
        cancelSearchTimer() {
          this.searchTimer !== void 0 &&
            (clearTimeout(this.searchTimer), (this.searchTimer = void 0));
        }
      }));
    var vt = class extends st.StatefulComponent {
      constructor() {
        (super(...arguments),
          (this.state = {}),
          (this.handleAssetLoad = (e) => {
            let t = this.viewModel.logoUrl?.trim();
            !e &&
              t !== void 0 &&
              t !== this.state.failedLogoUrl &&
              (n.isLoggingEnabled &&
                console.warn(`Unable to load Finance transaction logo.`),
              this.setState({ failedLogoUrl: t }));
          }));
      }
      onRender() {
        let e = this.viewModel.logoUrl?.trim(),
          t = e !== void 0 && e.length > 0 && e !== this.state.failedLogoUrl;
        (r.beginRender(Je, void 0),
          r.setAttributeString(
            `borderColor`,
            t ? W.OAIColor.BorderDefault : void 0,
          ),
          r.setAttributeNumber(`borderWidth`, t ? 0.5 : void 0),
          r.setAttributeStyle(`style`, $.logoBackground),
          t
            ? (r.beginRender(Ye, void 0),
              r.setAttributeStyle(`style`, $.logoImage),
              r.setAttributeFunction(`onAssetLoad`, this.handleAssetLoad),
              r.setAttribute(`src`, (0, ot.makeAssetFromUrl)(e)),
              r.endRender())
            : (r.beginComponent(G.Icon, Xe, void 0, void 0),
              r.setViewModelProperty(`src`, this.viewModel.fallbackIcon),
              r.setViewModelProperty(`color`, W.OAIColor.IconSecondary),
              r.endComponent()),
          r.endRender());
      }
    };
    function yt(e, t) {
      let n = Ct(e);
      return (bt(n, t), n);
    }
    function bt(e, t) {
      let n = xt(e);
      if (e.isError === !0 || n !== void 0)
        throw Error(n ?? `${t} returned an error response`);
    }
    function xt(e) {
      let t = e.error;
      if (typeof t == `string` && t.trim().length > 0) return t.trim();
      let n = e.content;
      if (Array.isArray(n)) {
        for (let e of n)
          if (
            wt(e) &&
            e.type === `text` &&
            typeof e.text == `string` &&
            e.text.trim().length > 0
          )
            return e.text.trim();
      }
    }
    function St(e) {
      let t = e.structuredContent;
      if (wt(t)) return t;
      let n = e.structured_content;
      if (wt(n)) return n;
      let r = e.result;
      return wt(r) ? r : {};
    }
    function Ct(e) {
      let t = JSON.parse(e);
      if (!wt(t)) throw Error(`Host tool response was not a JSON object.`);
      return t;
    }
    function wt(e) {
      return typeof e == `object` && !!e && !Array.isArray(e);
    }
    function Tt(e) {
      switch (e) {
        case J.FinanceTransactionDateRange.All:
          return J.FinanceTransactionDateRange.All;
        case J.FinanceTransactionDateRange.ThisMonth:
          return J.FinanceTransactionDateRange.ThisMonth;
        case J.FinanceTransactionDateRange.LastMonth:
          return J.FinanceTransactionDateRange.LastMonth;
        case J.FinanceTransactionDateRange.ThisYear:
          return J.FinanceTransactionDateRange.ThisYear;
        case J.FinanceTransactionDateRange.LastYear:
          return J.FinanceTransactionDateRange.LastYear;
        default:
          return;
      }
    }
    var Et = (0, W.resolveOAITextStyle)(W.OAITextSize.BodyLarge),
      Q = (0, W.resolveOAITextStyle)(W.OAITextSize.BodyMedium),
      Dt = (0, W.resolveOAITextStyle)(W.OAITextSize.TitleSmall),
      $ = {
        root: new q.Style({
          accessibilityId: `finance-transactions`,
          backgroundColor: W.OAIColor.Transparent,
          width: `100%`,
        }),
        scroll: new q.Style({
          flexGrow: 1,
          flexShrink: 1,
          height: 1,
          width: `100%`,
        }),
        content: new q.Style({
          flexDirection: `column`,
          gap: W.OAISpacing.TwoPointFive,
          paddingBottom: W.OAISpacing.Three,
          paddingTop: W.OAISpacing.TwoPointFive,
          width: `100%`,
        }),
        controls: new q.Style({
          alignItems: `center`,
          flexDirection: `row`,
          gap: W.OAISpacing.OneAndHalf,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          width: `100%`,
          zIndex: 1,
        }),
        searchContainer: new q.Style({
          flexGrow: 1,
          flexShrink: 1,
          minWidth: 0,
        }),
        filterButtonContainer: new q.Style({ flexShrink: 0 }),
        filterButton: new q.Style({
          height: W.OAISpacing.FourPointFive,
          width: W.OAISpacing.FourPointFive,
        }),
        filterButtonSelected: new q.Style({
          backgroundColor: W.OAIColor.BgTertiary,
        }),
        filterCount: new q.Style({
          alignItems: `center`,
          backgroundColor: W.OAIColor.TextPrimary,
          borderRadius: W.OAIRadius.Pill,
          height: W.OAISpacing.Two,
          justifyContent: `center`,
          minWidth: W.OAISpacing.Three,
          paddingLeft: W.OAISpacing.Quarter,
          paddingRight: W.OAISpacing.Quarter,
          position: `absolute`,
          right: -W.OAISpacing.Half,
          top: -W.OAISpacing.Half,
        }),
        filterCountLabel: new q.Style({
          color: W.OAIColor.TextInverse,
          font: (0, ut.systemMediumFont)(12),
          textAlign: `center`,
          width: `100%`,
        }),
        filterBackdrop: new q.Style({
          accessibilityCategory: `button`,
          accessibilityId: `finance-transactions-filters-backdrop`,
          accessibilityNavigation: `leaf`,
          backgroundColor: W.OAIColor.Transparent,
          bottom: 0,
          left: 0,
          position: `absolute`,
          right: 0,
          top: 0,
          zIndex: 0,
        }),
        filterPopover: new q.Style({
          backgroundColor: W.OAIColor.BgElevatedPrimary,
          borderColor: W.OAIColor.BorderLight,
          borderRadius: W.OAISpacing.TwoPointFive,
          borderWidth: W.OAISpacing.Px,
          boxShadow: `0 2 8 rgba(0, 0, 0, 0.08)`,
          flexDirection: `column`,
          ignoreParentViewport: !0,
          limitToViewport: !1,
          maxWidth: `90%`,
          paddingBottom: W.OAISpacing.OnePointTwentyFive,
          paddingLeft: W.OAISpacing.OnePointTwentyFive,
          paddingRight: W.OAISpacing.OnePointTwentyFive,
          paddingTop: W.OAISpacing.OnePointTwentyFive,
          position: `absolute`,
          right: W.OAISpacing.Three,
          width: 240,
          zIndex: 2,
        }),
        filterHeader: new q.Style({
          alignItems: `center`,
          flexDirection: `row`,
          justifyContent: `space-between`,
          minHeight: W.OAISpacing.Four,
          paddingBottom: W.OAISpacing.Half,
          paddingLeft: W.OAISpacing.One,
          paddingRight: W.OAISpacing.One,
          paddingTop: W.OAISpacing.One,
          width: `100%`,
        }),
        filterTitle: new q.Style({
          color: W.OAIColor.TextTertiary,
          font: Q.font,
          lineHeight: Q.lineHeight,
          numberOfLines: 1,
        }),
        filterClearButton: new q.Style({
          alignItems: `center`,
          justifyContent: `center`,
          minHeight: W.OAISpacing.Three,
        }),
        filterClearLabel: new q.Style({
          color: W.OAIColor.TextPrimary,
          font: Q.font,
          lineHeight: Q.lineHeight,
          numberOfLines: 1,
        }),
        filterDivider: new q.Style({
          backgroundColor: W.OAIColor.BorderDefault,
          height: W.OAISpacing.Px,
          marginBottom: W.OAISpacing.One,
          marginLeft: W.OAISpacing.ThreeQuarters,
          marginRight: W.OAISpacing.ThreeQuarters,
          marginTop: W.OAISpacing.One,
        }),
        filterOption: new q.Style({
          alignItems: `center`,
          borderRadius: W.OAIRadius.Lg,
          flexDirection: `row`,
          gap: W.OAISpacing.One,
          minHeight: W.OAISpacing.Five,
          paddingLeft: W.OAISpacing.One,
          paddingRight: W.OAISpacing.OnePointTwentyFive,
          width: `100%`,
        }),
        filterOptionValue: new q.Style({
          color: W.OAIColor.TextPrimary,
          flexGrow: 1,
          flexShrink: 1,
          font: Q.font,
          lineHeight: Q.lineHeight,
          minWidth: 0,
          numberOfLines: 1,
          textOverflow: `ellipsis`,
        }),
        filterChoices: new q.Style({ flexDirection: `column`, width: `100%` }),
        categoryFilterChoices: new q.Style({
          height: W.OAISpacing.Five * 6,
          width: `100%`,
        }),
        categoryFilterIcon: new q.Style({
          accessibilityNavigation: `ignored`,
          alignItems: `center`,
          flexShrink: 0,
          height: W.OAISpacing.TwoPointFive,
          justifyContent: `center`,
          touchEnabled: !1,
          width: W.OAISpacing.TwoPointFive,
        }),
        filterChoice: new q.Style({
          alignItems: `center`,
          borderRadius: W.OAIRadius.Lg,
          flexDirection: `row`,
          gap: W.OAISpacing.One,
          minHeight: W.OAISpacing.Five,
          paddingLeft: W.OAISpacing.One,
          paddingRight: W.OAISpacing.OnePointTwentyFive,
          width: `100%`,
        }),
        filterChoiceLabel: new q.Style({
          color: W.OAIColor.TextPrimary,
          flexGrow: 1,
          flexShrink: 1,
          font: Q.font,
          lineHeight: Q.lineHeight,
          minWidth: 0,
          numberOfLines: 1,
          textOverflow: `ellipsis`,
        }),
        filterCheckmark: new q.Style({
          alignItems: `center`,
          flexShrink: 0,
          height: W.OAISpacing.TwoPointFive,
          justifyContent: `center`,
          width: W.OAISpacing.TwoPointFive,
        }),
        results: new q.Style({
          flexDirection: `column`,
          gap: W.OAISpacing.Two,
          width: `100%`,
        }),
        list: new q.Style({ flexDirection: `column`, width: `100%` }),
        group: new q.Style({ flexDirection: `column`, width: `100%` }),
        groupTitleContainer: new q.Style({
          height: W.OAISpacing.Four + W.OAISpacing.Quarter,
          justifyContent: `center`,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          paddingTop: W.OAISpacing.One,
          width: `100%`,
        }),
        groupTitle: new q.Style({
          color: W.OAIColor.TextSecondary,
          font: Q.font,
          lineHeight: Q.lineHeight,
          width: `100%`,
        }),
        transactionRowContainer: new q.Style({
          flexDirection: `column`,
          width: `100%`,
        }),
        transactionRow: new q.Style({
          alignItems: `center`,
          alignSelf: `stretch`,
          backgroundColor: W.OAIColor.Transparent,
          borderRadius: W.OAIRadius.Md,
          flexDirection: `row`,
          gap: W.OAISpacing.OneAndHalf,
          marginLeft: W.OAISpacing.Two,
          marginRight: W.OAISpacing.Two,
          minHeight: W.OAISpacing.Ten + W.OAISpacing.Quarter,
          paddingBottom: W.OAISpacing.OneAndHalf,
          paddingLeft: W.OAISpacing.One,
          paddingRight: W.OAISpacing.One,
          paddingTop: W.OAISpacing.OneAndHalf,
        }),
        rowHovered: new q.Style({
          backgroundColor: W.OAIColor.InteractiveBgRowHover,
        }),
        rowPressed: new q.Style({
          backgroundColor: W.OAIColor.InteractiveBgRowPress,
        }),
        transactionDivider: new q.Style({
          backgroundColor: W.OAIColor.BorderDefault,
          height: W.OAISpacing.Px,
          marginLeft: W.OAISpacing.Three,
          marginRight: W.OAISpacing.Three,
        }),
        logoBackground: new q.Style({
          alignItems: `center`,
          backgroundColor: W.OAIColor.BgTertiary,
          borderRadius: W.OAIRadius.Pill,
          flexShrink: 0,
          height: W.OAISpacing.FourPointFive,
          justifyContent: `center`,
          slowClipping: !0,
          width: W.OAISpacing.FourPointFive,
        }),
        logoImage: new q.Style({
          accessibilityNavigation: `ignored`,
          borderRadius: W.OAIRadius.Pill,
          height: W.OAISpacing.FourPointFive - W.OAISpacing.Px,
          objectFit: `cover`,
          width: W.OAISpacing.FourPointFive - W.OAISpacing.Px,
        }),
        transactionCopy: new q.Style({
          flexDirection: `column`,
          flexGrow: 1,
          flexShrink: 1,
          gap: W.OAISpacing.Half,
          minWidth: 0,
        }),
        transactionTitle: new q.Style({
          color: W.OAIColor.TextPrimary,
          font: Et.font,
          letterSpacing: -0.32,
          lineHeight: 26,
          numberOfLines: 1,
        }),
        metadataLabel: new q.Style({
          color: W.OAIColor.TextTertiary,
          flexShrink: 1,
          font: Q.font,
          lineHeight: Q.lineHeight,
          numberOfLines: 1,
        }),
        amountColumn: new q.Style({
          alignItems: `flex-end`,
          flexDirection: `column`,
          flexShrink: 0,
          gap: W.OAISpacing.Half,
        }),
        amount: new q.Style({
          flexShrink: 0,
          font: Dt.font,
          lineHeight: Dt.lineHeight,
          numberOfLines: 1,
          textAlign: `right`,
        }),
        pendingLabel: new q.Style({
          color: W.OAIColor.TextTertiary,
          font: Q.font,
          lineHeight: Q.lineHeight,
          numberOfLines: 1,
          textAlign: `right`,
        }),
        emptyContainer: new q.Style({
          marginTop: W.OAISpacing.Half,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          width: `100%`,
        }),
        emptyCard: new q.Style({
          alignItems: `center`,
          backgroundColor: W.OAIColor.BgPrimary,
          borderColor: W.OAIColor.BorderHeavy,
          borderRadius: W.OAISpacing.Three + W.OAISpacing.Half,
          borderStyle: `dashed`,
          borderWidth: W.OAISpacing.Px,
          flexDirection: `column`,
          gap: W.OAISpacing.Two,
          justifyContent: `center`,
          minHeight: 321,
          paddingBottom: W.OAISpacing.Three,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          paddingTop: W.OAISpacing.Three,
          width: `100%`,
        }),
        emptyTitle: new q.Style({
          color: W.OAIColor.TextPrimary,
          font: (0, ut.systemMediumFont)(16),
          lineHeight: W.OAISpacing.Three,
          numberOfLines: 0,
          textAlign: `center`,
        }),
        messageContainer: new q.Style({
          alignItems: `center`,
          flexDirection: `column`,
          gap: W.OAISpacing.One,
          justifyContent: `center`,
          paddingBottom: W.OAISpacing.Six,
          paddingLeft: W.OAISpacing.Three,
          paddingRight: W.OAISpacing.Three,
          paddingTop: W.OAISpacing.Six,
          width: `100%`,
        }),
        retryButton: new q.Style({
          backgroundColor: W.OAIColor.Transparent,
          borderColor: W.OAIColor.BorderDefault,
          height: W.OAISpacing.Five + W.OAISpacing.Quarter,
          paddingLeft: W.OAISpacing.Two,
          paddingRight: W.OAISpacing.Two,
        }),
        retryButtonLabel: new q.Style({
          font: (0, ut.systemMediumFont)(14),
          letterSpacing: -0.15,
          lineHeight: Q.lineHeight,
        }),
        loadMoreContainer: new q.Style({ alignItems: `center`, width: `100%` }),
      };
  });
function Fe(e) {
  let t = (0, Be.c)(42),
    { accountId: n, isActive: r } = e,
    s = S(o),
    c = w(),
    u = m(),
    d = ae(),
    f = ie(d),
    p = h(le, n),
    g = h(oe, n),
    [_] = (0, H.useState)(ne),
    [v] = (0, H.useState)(ze),
    y;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = { canLoadMore: !1, isLoadingMore: !1 }), (t[0] = y))
    : (y = t[0]);
  let [C, te] = (0, H.useState)(y),
    [T, re] = (0, H.useState)(0),
    E = (0, H.useRef)(!1),
    [D, O] = (0, H.useState)(0),
    k = (0, H.useRef)(null),
    A;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (e) => {
        ((e.isLoadingMore || !e.canLoadMore) && (E.current = !1), te({ ...e }));
      }),
      (t[1] = A))
    : (A = t[1]);
  let j = x(A),
    M,
    N;
  (t[2] === r
    ? ((M = t[3]), (N = t[4]))
    : ((M = () => {
        if (!r) return;
        let e = (e) => {
          e.target instanceof Node && !k.current?.contains(e.target) && O(Re);
        };
        return (
          document.addEventListener(`pointerdown`, e),
          () => document.removeEventListener(`pointerdown`, e)
        );
      }),
      (N = [r]),
      (t[2] = r),
      (t[3] = M),
      (t[4] = N)),
    (0, H.useEffect)(M, N));
  let P;
  t[5] !== n || t[6] !== u.locale || t[7] !== v || t[8] !== s || t[9] !== _
    ? ((P = (e) => {
        let t = s.get(le, n) || e.sensitiveValuesHidden;
        se(s, {
          sourceConversationId: _,
          messageId: v,
          locale: u.locale,
          query: e.query,
          category: `ledger_detail_sidebar`,
          shouldBlockExternalEgress: !1,
          extraParams: {
            detail_type: `transaction`,
            displayTitle: e.displayTitle,
            alwaysShowFollowUpButton: !0,
            disableFooterActions: !0,
            transaction_id: e.transactionId,
            logo_url: e.logoUrl ?? ``,
            category_icon: e.categoryIcon,
            merchant_name: e.merchantName,
            transaction_date: e.transactionDate,
            date_label: e.dateLabel,
            amount_label: t ? `••••` : e.amountLabel,
            currency_code: e.currencyCode,
            account_name: t ? `••••` : (e.accountName ?? ``),
            primary_category: e.primaryCategory,
            primary_category_key: e.primaryCategoryKey,
            primary_category_id: e.primaryCategoryId,
            pending: e.pending,
            month_start: e.monthStart,
            sensitive_values_hidden: t,
          },
        });
      }),
      (t[5] = n),
      (t[6] = u.locale),
      (t[7] = v),
      (t[8] = s),
      (t[9] = _),
      (t[10] = P))
    : (P = t[10]);
  let ce = x(P),
    F;
  t[11] === c ? (F = t[12]) : ((F = De(c)), (t[11] = c), (t[12] = F));
  let I;
  t[13] === F
    ? (I = t[14])
    : ((I = { experimentService: F }), (t[13] = F), (t[14] = I));
  let L;
  t[15] !== v || t[16] !== ce
    ? ((L = {
        async callTool(e, t) {
          if (e !== `get_user_profile` && e !== `list_transactions`)
            throw Error(`Unsupported Finance transaction tool: ${e}`);
          let n = i(l(), b()).parse(JSON.parse(t));
          return JSON.stringify(
            await a.safePost(`/ecosystem/call_mcp`, {
              requestBody: {
                app_uri: `connectors://${ee}`,
                launcher_host: `chatgpt`,
                message_id: v,
                method: `tools/call`,
                params: {
                  name: e,
                  arguments: n,
                  _meta: { "openai/connector_id": ee, "openai/action_name": e },
                },
              },
            }),
          );
        },
        openTransactionDetail: ce,
      }),
      (t[15] = v),
      (t[16] = ce),
      (t[17] = L))
    : (L = t[17]);
  let R;
  t[18] !== I || t[19] !== L
    ? ((R = { platformServices: I, host: L }),
      (t[18] = I),
      (t[19] = L),
      (t[20] = R))
    : (R = t[20]);
  let ue = R,
    z;
  t[21] !== r || t[22] !== C
    ? ((z = (e) => {
        if (e == null || !r || !C.canLoadMore || C.isLoadingMore) return;
        let t = e.parentElement;
        for (
          ;
          t != null && !/(auto|scroll)/.test(getComputedStyle(t).overflowY);

        )
          t = t.parentElement;
        let n = !0,
          i = new IntersectionObserver(
            (e) => {
              n &&
                !E.current &&
                e.some(Le) &&
                ((n = !1), (E.current = !0), i.disconnect(), re(Ie));
            },
            { root: t, rootMargin: `0px 0px 240px 0px` },
          );
        return (
          i.observe(e),
          () => {
            ((n = !1), i.disconnect());
          }
        );
      }),
      (t[21] = r),
      (t[22] = C),
      (t[23] = z))
    : (z = t[23]);
  let de = z,
    fe = f === `dark`,
    pe;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = { className: `w-full min-w-0 flex-none` }), (t[24] = pe))
    : (pe = t[24]);
  let me = f === `dark`,
    B;
  t[25] !== ue ||
  t[26] !== D ||
  t[27] !== u.locale ||
  t[28] !== T ||
  t[29] !== j ||
  t[30] !== g ||
  t[31] !== p ||
  t[32] !== fe ||
  t[33] !== me
    ? ((B = (0, He.jsx)(Ue, {
        context: ue,
        darkModeOverride: fe,
        dismissFiltersKey: D,
        hostProps: pe,
        hostScroll: !0,
        isDarkMode: me,
        loadMoreKey: T,
        locale: u.locale,
        onPaginationStateChange: j,
        refreshKey: g,
        sensitiveValuesHidden: p,
      })),
      (t[25] = ue),
      (t[26] = D),
      (t[27] = u.locale),
      (t[28] = T),
      (t[29] = j),
      (t[30] = g),
      (t[31] = p),
      (t[32] = fe),
      (t[33] = me),
      (t[34] = B))
    : (B = t[34]);
  let V;
  t[35] !== r || t[36] !== de || t[37] !== C
    ? ((V =
        r && C.canLoadMore && !C.isLoadingMore
          ? (0, He.jsx)(`div`, {
              ref: de,
              "aria-hidden": !0,
              className: `pointer-events-none h-px w-full shrink-0`,
            })
          : null),
      (t[35] = r),
      (t[36] = de),
      (t[37] = C),
      (t[38] = V))
    : (V = t[38]);
  let he;
  return (
    t[39] !== B || t[40] !== V
      ? ((he = (0, He.jsxs)(`div`, {
          ref: k,
          className: `-mx-6`,
          children: [B, V],
        })),
        (t[39] = B),
        (t[40] = V),
        (t[41] = he))
      : (he = t[41]),
    he
  );
}
function Ie(e) {
  return e + 1;
}
function Le(e) {
  return e.isIntersecting;
}
function Re(e) {
  return e + 1;
}
function ze() {
  return `finance-transactions-${crypto.randomUUID()}`;
}
var Be, Ve, H, He, Ue;
function We() {
  return (We = t(() => {
    ((Be = te()),
      (Ve = Pe()),
      be(),
      y(),
      (H = _()),
      d(),
      T(),
      M(),
      s(),
      u(),
      ce(),
      f(),
      c(),
      re(),
      g(),
      Te(),
      P(),
      C(),
      F(),
      (He = v()),
      r(),
      N(async () => {
        let { ChatGptEntitySidePanelTab: e } = await p(
          async () => {
            let { ChatGptEntitySidePanelTab: e } = await import(
              `./chatgpt-entity-side-panel-tab-acdbf4c648e3.js`
            );
            return { ChatGptEntitySidePanelTab: e };
          },
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
            19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35,
          ]),
          import.meta.url,
        );
        return e;
      }),
      (Ue = ve(Ve.FinanceTransactionsComponent)));
  }))();
}
We();
export { Fe as PersonalFinanceTransactions };
//# sourceMappingURL=transactions-2bc922ca115a.js.map
