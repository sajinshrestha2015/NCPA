import config from "./config";

export const formatCurrency = (
  number,
  showCurrency = false,
  numSeperator = 3,
  decimalPlaces
) => {
  if (isNaN(number)) return;

  if (number.length === 1) return number;

  let result = "",
    resultNumber = "",
    decimal = "",
    numberToBeFormat = "";
  if (number.toString().includes(".")) {
    const numWithDecimal = number.split(".");
    numberToBeFormat = numWithDecimal[0];
    decimal = numWithDecimal[1];
  } else {
    numberToBeFormat = number.toString();
  }

  for (let i = 0; i < numberToBeFormat.length; i++) {
    const index = numberToBeFormat.length - i - 1;
    if ((i + 1) % numSeperator === 0 && index !== 0) {
      resultNumber = `,${numberToBeFormat[index]}` + resultNumber;
    } else {
      resultNumber = numberToBeFormat[index] + resultNumber;
    }
  }

  result = resultNumber;

  if (decimal) {
    if (decimalPlaces) {
      decimal = decimal.toString().substring(0, decimalPlaces);
      result += `.${decimal}`;
    } else {
      result += `.${decimal}`;
    }
  }

  if (showCurrency) {
    result = `${resultNumber} ${config.CURRENCY}`;
  }

  return result;
};
