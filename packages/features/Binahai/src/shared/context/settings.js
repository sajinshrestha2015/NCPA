import React, { useState, createContext, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

//const SettingsContext = createContext(undefined);

const SettingsContext = createContext({
  settings: {
    maxTime: 120,
    licenseKey: "830A7B-C6D1F9-4B879B-5D4F83-37C315-C4F1E3",
  },
  updateSettings: () => {},
  settingsLoaded: false,
});

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState();
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  useEffect(() => {
    const init = async () => {
      const storedSettings = await AsyncStorage.getItem("settings");
      if (storedSettings) {
        const parsed = JSON.parse(storedSettings);
        setSettings((prevValue) => ({ ...prevValue, ...parsed }));
      }
      setSettingsLoaded(true);
    };
    init();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  const updateSettings = useCallback((value) => {
    setSettings((prevValue) => ({ ...prevValue, ...value }));
  }, []);

  return (
    <SettingsContext.Provider
      value={{ settings, updateSettings, settingsLoaded }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = React.useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within an SettingsProvider");
  }
  return context;
};
