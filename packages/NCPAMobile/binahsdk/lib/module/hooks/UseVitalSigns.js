import { useEffect, useState } from "react";
import { SessionEventsRegistry } from "binah-react-native-sdk";
export const useVitalSigns = () => {
  const [vitalSign, setVitalSign] = useState();
  useEffect(() => {
    const listener = SessionEventsRegistry.registerVitalSigns(vitalSign => setVitalSign(vitalSign));
    return () => {
      listener.remove();
    };
  }, []);
  return vitalSign;
};
//# sourceMappingURL=UseVitalSigns.js.map