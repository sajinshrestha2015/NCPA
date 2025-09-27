import React, { createContext, useState, useEffect, useContext } from "react";
import ReactNativeBiometrics from "react-native-biometrics";
import * as Keychain from "react-native-keychain";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BiometricsContext = createContext({
  isBiometricsAvailable: false,
  isBiometricsEnabled: false,
  isBiometricsLoading: true,
  biometricsType: null,
  enableBiometrics: async (mobileNumber) => undefined,
  disableBiometrics: async () => undefined,
  promptBiometrics: async () => {},
  saveCredentials: async (username, password) => {},
  getCredentials: async () => {},
  getBiometricsCredentials: async () => {},
  removeCredentials: async () => {},
});

export const BiometricsProvider = ({ children }) => {
  const rnBiometrics = new ReactNativeBiometrics();
  const [isBiometricsAvailable, setBiometricsAvailable] = useState(false);
  const [biometricsType, setBiometricsType] = useState(null);
  const [isBiometricsEnabled, setBiometricsEnabled] = useState(false);
  const [isBiometricsLoading, setBiometricsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();
      const hasBiometricsEnabled = await AsyncStorage.getItem("@Biometrics");

      if (!available) {
        setBiometricsLoading(false);
        return;
      } else {
        setBiometricsAvailable(true);
        setBiometricsType(biometryType);

        if (hasBiometricsEnabled) {
          setBiometricsEnabled(true);
        } else {
          setBiometricsEnabled(false);
        }
        setBiometricsLoading(false);
      }
    };
    init();
  }, [isBiometricsEnabled]);

  const promptBiometrics = async () => {
    setBiometricsLoading(true);
    try {
      const prompt = await rnBiometrics.simplePrompt({
        promptMessage: "Biometric Authentication",
      });
      if (prompt.success) {
        setBiometricsLoading(false);
        return prompt;
      } else {
        setBiometricsLoading(false);
        return prompt;
      }
    } catch (error) {
      setBiometricsLoading(false);
      throw error;
    }
  };

  const enableBiometrics = async (mobileNumber) => {
    setBiometricsLoading(true);
    try {
      await AsyncStorage.setItem("@Biometrics", mobileNumber);
      setBiometricsEnabled(true);
      setBiometricsLoading(false);
      __DEV__ && console.log("Biometric authentication is now enabled.");
    } catch (error) {
      setBiometricsLoading(false);
      throw error;
    }
  };

  const disableBiometrics = async () => {
    setBiometricsLoading(true);
    try {
      await AsyncStorage.removeItem("@Biometrics");
      setBiometricsEnabled(false);
      setBiometricsLoading(false);
      __DEV__ && console.log("Biometric authentication is now disabled.");
    } catch (error) {
      setBiometricsLoading(false);
      throw error;
    }
  };

  const getBiometricsCredentials = async () => {
    const credentials = await AsyncStorage.getItem("@Biometrics");
    if (credentials !== null) {
      return credentials;
    } else {
      return null;
    }
  };

  const saveCredentials = async (username, password) => {
    setBiometricsLoading(true);
    try {
      try {
        const creds = await getCredentials();
        if (creds?.username != username) {
          await disableBiometrics();
        }
      } catch (e) {
        // __DEV__ && console.log(e);
      }
      await Keychain.setGenericPassword(username, password);
      __DEV__ && console.log("Credentials saved!");
      setBiometricsEnabled(false);
      setBiometricsLoading(false);
    } catch (error) {
      setBiometricsLoading(false);
      throw error;
    }
  };

  const getCredentials = async () => {
    setBiometricsLoading(true);
    try {
      const retrieve = await Keychain.getGenericPassword();
      if (retrieve) {
        setBiometricsLoading(false);
        return retrieve;
      } else {
        return null;
      }
    } catch (error) {
      setBiometricsLoading(false);
      throw error;
    }
  };

  const removeCredentials = async () => {
    setBiometricsLoading(true);
    try {
      await Keychain.resetGenericPassword();
      setBiometricsEnabled(false);
      setBiometricsLoading(false);
      __DEV__ && console.log("Credentials removed!");
    } catch (error) {
      setBiometricsLoading(false);
      throw error;
    }
  };

  return (
    <BiometricsContext.Provider
      value={{
        isBiometricsAvailable,
        isBiometricsEnabled,
        isBiometricsLoading,
        biometricsType,
        enableBiometrics,
        disableBiometrics,
        promptBiometrics,
        saveCredentials,
        getCredentials,
        getBiometricsCredentials,
        removeCredentials,
      }}
    >
      {children}
    </BiometricsContext.Provider>
  );
};

export const useBiometrics = () => {
  return useContext(BiometricsContext);
};
