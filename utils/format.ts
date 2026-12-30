// Format VND price with dot separators across all JS engines, e.g. 350000 -> "350.000 đ"
export function formatPrice(price: number): string {
  const rounded = Math.round(price);
  return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;
}
