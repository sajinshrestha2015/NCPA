import moment from "moment";

export const getFormattedDate = (date) => {
  return moment(date).format("DD MMM YYYY");
};

export const getFormattedDate1 = (date) => {
  return moment(date).format("DD MMMM, YYYY");
};

export const getCurrencyFormat = (value) => {
  const currency = Number(value.replace(/\D/g, "")).toLocaleString();
  return currency;
};
