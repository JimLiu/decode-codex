import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let t = e.type,
    r = null;
  t === `card` && e.card != null
    ? ((t = e.card.brand),
      (r = (0, o.jsx)(n, {
        ...c.maskedNumber,
        values: { last4: e.card.last4 },
      })))
    : t === `link`
      ? e.link == null
        ? (t = void 0)
        : (r = e.link.email)
      : t === `custom` &&
          e.custom?.provider === `adyen` &&
          (e.custom.payment_method_type === `gcash` ||
            e.custom.payment_method_type === `momo_wallet`)
        ? (t = e.custom.payment_method_type)
        : t === `paypal`
          ? (r = e.paypal?.payer_email)
          : t === `cashapp`
            ? (r = e.cashapp?.cashtag)
            : t === `upi`
              ? (r = e.upi?.vpa)
              : t === `sepa_debit` && e.sepa_debit?.last4
                ? (r = (0, o.jsx)(n, {
                    ...c.maskedNumber,
                    values: { last4: e.sepa_debit.last4 },
                  }))
                : t === `kr_card` && e.kr_card?.last4
                  ? (r = (0, o.jsx)(n, {
                      ...c.maskedNumber,
                      values: { last4: e.kr_card.last4 },
                    }))
                  : t === `naver_pay`
                    ? (r = e.naver_pay?.buyer_id)
                    : t === `ideal` && (r = e.ideal?.bank);
  let i = t == null ? void 0 : l.get(t),
    a = e.type === `kr_card` ? e.kr_card?.brand?.trim() : null;
  return {
    imageUrl: t == null ? void 0 : d.get(t),
    label: a
      ? (s[a.toLowerCase()] ?? a)
      : (0, o.jsx)(n, { ...(i ?? c.unsupported) }),
    description: (0, o.jsx)(`span`, {
      className: `select-text`,
      children: i == null ? (0, o.jsx)(n, { ...c.detailsUnavailable }) : r,
    }),
  };
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (r(),
      (o = i()),
      (s = {
        bc: `BC`,
        citi: `Citi`,
        hana: `Hana`,
        hyundai: `Hyundai`,
        jeju: `Jeju`,
        jeonbuk: `Jeonbuk`,
        kakaobank: `Kakao Bank`,
        kbank: `KBank`,
        kdbbank: `KDB Bank`,
        kookmin: `Kookmin`,
        kwangju: `Kwangju`,
        lotte: `Lotte`,
        mg: `MG`,
        nh: `NH`,
        post: `Post`,
        samsung: `Samsung`,
        savingsbank: `Savings Bank`,
        shinhan: `Shinhan`,
        shinhyup: `Shinhyup`,
        suhyup: `Suhyup`,
        tossbank: `Toss Bank`,
        woori: `Woori`,
      }),
      (c = t({
        maskedNumber: {
          id: `settings.consumerBilling.maskedPaymentNumber`,
          defaultMessage: `•••• {last4}`,
          description: `Masked saved card or bank-account number; last4 is only the final four digits, never a complete account number`,
        },
        unsupported: {
          id: `settings.consumerBilling.unsupportedPaymentMethod`,
          defaultMessage: `Payment method`,
          description: `Fallback name for an unsupported saved payment method in consumer Billing`,
        },
        detailsUnavailable: {
          id: `settings.consumerBilling.paymentDetailsUnavailable`,
          defaultMessage: `Details unavailable`,
          description: `Fallback details for an unsupported saved payment method in consumer Billing`,
        },
        amex: {
          id: `settings.consumerBilling.paymentName.amex`,
          defaultMessage: `American Express`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        cartes_bancaires: {
          id: `settings.consumerBilling.paymentName.cartes_bancaires`,
          defaultMessage: `Cartes Bancaires`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        diners: {
          id: `settings.consumerBilling.paymentName.diners`,
          defaultMessage: `Diners Club`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        discover: {
          id: `settings.consumerBilling.paymentName.discover`,
          defaultMessage: `Discover`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        eftpos_au: {
          id: `settings.consumerBilling.paymentName.eftpos_au`,
          defaultMessage: `EFTPOS Australia`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        jcb: {
          id: `settings.consumerBilling.paymentName.jcb`,
          defaultMessage: `JCB`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        link: {
          id: `settings.consumerBilling.paymentName.link`,
          defaultMessage: `Link`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        mastercard: {
          id: `settings.consumerBilling.paymentName.mastercard`,
          defaultMessage: `Mastercard`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        unionpay: {
          id: `settings.consumerBilling.paymentName.unionpay`,
          defaultMessage: `UnionPay`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        visa: {
          id: `settings.consumerBilling.paymentName.visa`,
          defaultMessage: `Visa`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        unknown: {
          id: `settings.consumerBilling.paymentName.unknown`,
          defaultMessage: `Other`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        paypal: {
          id: `settings.consumerBilling.paymentName.paypal`,
          defaultMessage: `PayPal`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        klarna: {
          id: `settings.consumerBilling.paymentName.klarna`,
          defaultMessage: `Klarna`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        cashapp: {
          id: `settings.consumerBilling.paymentName.cashapp`,
          defaultMessage: `Cash App`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        pix: {
          id: `settings.consumerBilling.paymentName.pix`,
          defaultMessage: `Pix`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        upi: {
          id: `settings.consumerBilling.paymentName.upi`,
          defaultMessage: `UPI`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        gcash: {
          id: `settings.consumerBilling.paymentName.gcash`,
          defaultMessage: `GCash`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        momo_wallet: {
          id: `settings.consumerBilling.paymentName.momo_wallet`,
          defaultMessage: `MoMo`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        sepa_debit: {
          id: `settings.consumerBilling.paymentName.sepa_debit`,
          defaultMessage: `SEPA Direct Debit`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        go_pay: {
          id: `settings.consumerBilling.paymentName.go_pay`,
          defaultMessage: `GoPay`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        blik: {
          id: `settings.consumerBilling.paymentName.blik`,
          defaultMessage: `BLIK`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        bizum: {
          id: `settings.consumerBilling.paymentName.bizum`,
          defaultMessage: `Bizum`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        kr_card: {
          id: `settings.consumerBilling.paymentName.kr_card`,
          defaultMessage: `Korean Card`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        kakao_pay: {
          id: `settings.consumerBilling.paymentName.kakao_pay`,
          defaultMessage: `Kakao Pay`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        naver_pay: {
          id: `settings.consumerBilling.paymentName.naver_pay`,
          defaultMessage: `Naver Pay`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        ideal: {
          id: `settings.consumerBilling.paymentName.ideal`,
          defaultMessage: `iDEAL`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        satispay: {
          id: `settings.consumerBilling.paymentName.satispay`,
          defaultMessage: `Satispay`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
        twint: {
          id: `settings.consumerBilling.paymentName.twint`,
          defaultMessage: `TWINT`,
          description: `Name of a saved payment network or provider shown in consumer Billing`,
        },
      })),
      (l = new Map(Object.entries(c))),
      (u = `https://openaiassets.blob.core.windows.net/$web/chatgpt/clients/fineng/ConsumerBillingPage/paymen_method_icons_svg`),
      (d = new Map([
        [`amex`, `${u}/Logo=Amex.svg`],
        [`visa`, `${u}/Logo=Visa.svg`],
        [`mastercard`, `${u}/Logo=Mastercard.svg`],
        [`unionpay`, `${u}/Logo=Union Pay.svg`],
        [`cashapp`, `${u}/Logo=Cash App.svg`],
        [`gcash`, `${u}/Logo=GCash.svg`],
        [`go_pay`, `${u}/Logo=GoPay.svg`],
        [`blik`, `${u}/Logo=Blik.svg`],
        [`kakao_pay`, `${u}/Logo=Kakao Pay.svg`],
        [`klarna`, `${u}/Logo=Klarna.svg`],
        [`momo_wallet`, `${u}/Logo=MoMo.svg`],
        [`naver_pay`, `${u}/Logo=Naver Pay.svg`],
        [`paypal`, `${u}/PayPal.svg`],
        [`pix`, `${u}/Logo=Pix.svg`],
        [`sepa_debit`, `${u}/Logo=SEPA.svg`],
        [`upi`, `${u}/Logo=UPI.svg`],
        [
          `link`,
          `https://openaiassets.blob.core.windows.net/$web/chatgpt/clients/fineng/ConsumerBillingPage/payment_method_assets/link/link-by-stripe-seeklogo.svg`,
        ],
      ])));
  }))();
}
export { f as n, a as t };
//# sourceMappingURL=display-114d83666abf.js.map
