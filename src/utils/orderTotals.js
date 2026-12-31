export const roundMoney = (value) => Math.round(Number(value || 0) * 100) / 100;
export const calculateOrderTotal = (subtotal, shipping, discount) =>
  (Math.round(Number(subtotal || 0) * 100) +
    Math.round(Number(shipping || 0) * 100) -
    Math.round(Number(discount || 0) * 100)) / 100;
