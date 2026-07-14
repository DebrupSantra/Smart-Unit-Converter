export function convertTemperature(value, from, to) {
  if (value === "" || isNaN(value)) return "";

  value = Number(value);

  let celsius;

  switch (from) {
    case "Celsius":
      celsius = value;
      break;

    case "Fahrenheit":
      celsius = (value - 32) * 5 / 9;
      break;

    case "Kelvin":
      celsius = value - 273.15;
      break;

    default:
      celsius = value;
  }

  switch (to) {
    case "Celsius":
      return celsius;

    case "Fahrenheit":
      return celsius * 9 / 5 + 32;

    case "Kelvin":
      return celsius + 273.15;

    default:
      return celsius;
  }
}