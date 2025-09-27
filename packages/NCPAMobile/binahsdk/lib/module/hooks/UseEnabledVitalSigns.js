import { useEffect, useState } from "react";
import { SessionEventsRegistry } from "binah-react-native-sdk";
export const useEnabledVitalSigns = () => {
  const [enableVitalSigns, setEnabledVitalSigns] = useState();
  useEffect(() => {
    const listener = SessionEventsRegistry.registerEnabledVitalSigns(enableVitalSigns => setEnabledVitalSigns(enableVitalSigns));
    return () => {
      listener.remove();
    };
  }, []);
  return enableVitalSigns;
};
//# sourceMappingURL=UseEnabledVitalSigns.js.map