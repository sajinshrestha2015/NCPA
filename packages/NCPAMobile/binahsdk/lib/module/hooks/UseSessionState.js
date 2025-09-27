import { useEffect, useState } from "react";
import { SessionEventsRegistry } from "binah-react-native-sdk";
export const useSessionState = () => {
  const [sessionState, setSessionState] = useState();
  useEffect(() => {
    const listener = SessionEventsRegistry.registerSessionState(state => setSessionState(state));
    return () => {
      listener.remove();
    };
  }, []);
  return sessionState;
};
//# sourceMappingURL=UseSessionState.js.map