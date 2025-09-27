import React, { useState, useEffect } from "react";
import { Platform, NativeModules } from "react-native";
// import { ACPCore } from "@adobe/react-native-acpcore";
import moment from "moment";

const getDeviceLocale = () => {
  if (Platform.OS === "ios") {
    let locale = NativeModules?.SettingsManager?.settings?.AppleLocale; // "fr_FR"
    if (locale === undefined) {
      // iOS 13 workaround, take first of AppleLanguages array  ["en", "en-NZ"]
      locale = NativeModules.SettingsManager.settings.AppleLanguages[0];
      if (locale) {
        return locale;
      }
    }
  }

  if (Platform.OS === "android") {
    return NativeModules.I18nManager.localeIdentifier;
  }

  return "ne";
};

//Core context , baseline
const defaultStateContext = {
  "metlife.language": getDeviceLocale(),
  "metlife.libraryversion": `React Native: ${Platform?.constants?.reactNativeVersion?.major}.${Platform?.constants?.reactNativeVersion?.minor}`,
  "metlife.platform": Platform.OS,
  "metlife.category": "marketing",
  "metlife.audience": "consumers",
  "metlife.region": "Asia",
  "metlife.country": "Nepal",
  "metlife.user.id": "",
  "metlife.user.status": "unauthenticated", //Only 2 possible values : authenticated, unauthenticated
  "metlife.pagename": "",
  "metlife.content.previouspage": "",
};
//Core example for action
const defaultActionContext = {
  "metlife.content.ctadetail": "",
  "metlife.event.buttonclick": "1",
};

//name prop should have sementic meaning for data collection criteria

const trackState = ({ name = "", contextData = {} }) => {
  let contextValue = { ...defaultStateContext, ...contextData };

  // return ACPCore.trackState(name, contextValue);
};

const trackAction = ({ name = "", contextData = {} }) => {
  let contextValue = {
    ...defaultStateContext,
    ...defaultActionContext,
    ...contextData,
  };

  // return ACPCore.trackAction(name, contextValue);
};

class Storage {
  constructor() {
    this.data = new Map();
  }

  key(n) {
    return [...this.data.keys()][n];
  }
  getItem(key) {
    return this.data.get(key);
  }
  get length() {
    return this.data.size;
  }

  setItem(key, value) {
    this.data.set(key, value);
  }
  removeItem(key) {
    this.data.delete(key);
  }
  clear() {
    this.data = new Map();
  }
}

let sessionStorage = (globalThis.sessionStorage =
  globalThis.sessionStorage ?? new Storage());

const startTime = () =>
  sessionStorage.setItem("JourneyStart", new Date().toISOString());

const endTime = () => {
  const endTime = new Date().toISOString();
  const startTime = sessionStorage.getItem("JourneyStart");

  const totalJouneyTime = moment(endTime).diff(startTime, "seconds");
  return { totalJouneyTime };
};

export { trackAction, trackState, sessionStorage, startTime, endTime };
