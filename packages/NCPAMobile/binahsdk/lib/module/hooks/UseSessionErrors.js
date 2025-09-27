import { useEffect, useState } from "react";
import { SessionEventsRegistry } from "binah-react-native-sdk";
export const useSessionErrors = () => {
  const [error, setError] = useState();
  useEffect(() => {
    const listener = SessionEventsRegistry.registerErrors(error => setError(error));
    return () => {
      listener.remove();
    };
  }, []);
  return error;
};
//# sourceMappingURL=UseSessionErrors.js.map