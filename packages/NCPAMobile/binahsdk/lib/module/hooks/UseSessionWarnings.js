import { useEffect, useState } from "react";
import { SessionEventsRegistry } from "binah-react-native-sdk";
export const useSessionWarnings = () => {
  const [warning, setWarning] = useState();
  useEffect(() => {
    const listener = SessionEventsRegistry.registerWarnings(warning => setWarning(warning));
    return () => {
      listener.remove();
    };
  }, []);
  return warning;
};
//# sourceMappingURL=UseSessionWarnings.js.map