const factors = {
  Kilogram: 1,
  Gram: 0.001,
  Milligram: 0.000001,
  Pound: 0.45359237,
  Ounce: 0.028349523125,
  Ton: 1000,
};

export function convertWeight(value, from, to) {
  if (value === "" || isNaN(value)) return "";

  const kilograms = Number(value) * factors[from];
  return kilograms / factors[to];
}