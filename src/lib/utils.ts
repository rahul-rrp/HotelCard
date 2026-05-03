export function formatCurrency(amount: number) {
  if (amount >= 10000000) {
    return `Rs ${(amount / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  } else if (amount >= 100000) {
    return `Rs ${(amount / 100000).toFixed(2).replace(/\.00$/, "")} L`;
  } else if (amount >= 1000) {
    return `Rs ${(amount / 1000).toFixed(2).replace(/\.00$/, "")} K`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number) {
  return new Intl.NumberFormat("en-IN").format(num);
}
