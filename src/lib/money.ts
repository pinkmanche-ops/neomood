import { SITE } from "@/config/site";

const fmt = new Intl.NumberFormat(SITE.locale, {
  style: "currency",
  currency: SITE.currency.toUpperCase(),
});

export const formatMoney = (cents: number) => fmt.format(cents / 100);
