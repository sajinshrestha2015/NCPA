import React, { forwardRef } from "react";
import axios from "axios";
import moment from "moment";
import "intl";
import { ENUMS } from "./data/enums";
import { Dimensions } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export const getAge = (date, format = "years") => {
  const now = moment();
  const inputDate = moment(date);
  const age = now.diff(inputDate, format);

  return age;
};

export const upperAgeLimit = (date, agelimit) => {
  let limit = moment()
    .subtract(agelimit, "years")
    .subtract(5, "months")
    .subtract(28, "days");

  if (moment(date).diff(limit, "days") < 0) {
    return false;
  } else {
    return true;
  }
};

export const getStringAge = (date) => {
  const now = moment();
  const inputDate = moment(date);
  const age = now.diff(inputDate, "years");

  if (age < 1) {
    const months = now.diff(inputDate, "months");
    return months === 1 ? `${months} month` : `${months} months`;
  } else {
    return age;
  }
};

export const calculateAge = (birthDate, otherDate) => {
  birthDate = new Date(birthDate);
  otherDate = new Date(otherDate);

  var years = otherDate.getFullYear() - birthDate.getFullYear();

  if (
    otherDate.getMonth() < birthDate.getMonth() ||
    (otherDate.getMonth() == birthDate.getMonth() &&
      otherDate.getDate() < birthDate.getDate())
  ) {
    years--;
  }

  return years;
};

export const getFormattedDate = (date) => {
  return moment(date).format("YYYY-MM-DD");
};

export const getCurrencyFormat = (value) => {
  const currency = Number(value.replace(/\D/g, "")).toLocaleString();
  return currency;
};

export const postPremiumCalculator = async (data, config) => {
  try {
    const res = await axios.post(ENUMS.API.PREMIUM_CALCULATOR, data, config);
    if (res.status === 200) {
      return res.data.data;
    } else {
      throw new Error("Error contacting API server. Please try again later");
    }
  } catch (error) {
    console.error(error);
  }
};

export const RiderLimitCheck = (value, limit) => {
  if (Number(value) > Number(limit)) return limit;
  return value;
};
const ExtraScrollHeight = Dimensions.get("screen").height;

const keyboardAwareScroll = ({ children, ...props }, ref) => (
  <KeyboardAwareScrollView
    ref={ref}
    enableOnAndroid
    extraScrollHeight={ExtraScrollHeight * 0.125}
    {...props}
  >
    {children}
  </KeyboardAwareScrollView>
);

export const KeyboardAwareScroll = forwardRef(keyboardAwareScroll);
