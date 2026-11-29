export const toMinor = (price) => Math.round(Number(price) * 100);

// Валюта не задана API. Для интерфейса используем рубли.
const moneyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 2,
});

export const formatMoney = (minor) => moneyFormatter.format(minor / 100);
