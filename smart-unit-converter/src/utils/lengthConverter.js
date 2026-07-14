const factors = {
  Meter: 1,
  Kilometer: 1000,
  Centimeter: 0.01,
  Millimeter: 0.001,
  Mile: 1609.344,
  Yard: 0.9144,
  Foot: 0.3048,
  Inch: 0.0254,
};

export function convertLength(value, from, to) {
  if (value === "" || isNaN(value)) return "";

  const meters = Number(value) * factors[from];
  const result = meters / factors[to];

  return result;
}