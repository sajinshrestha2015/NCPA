import { useEffect, useState } from "react";
import { SessionEventsRegistry } from "binah-react-native-sdk";
export const useFinalResults = () => {
  const [finalResults, setFinalResults] = useState();
  useEffect(() => {
    const listener = SessionEventsRegistry.registerFinalResults(finalResults => setFinalResults(finalResults));
    return () => {
      listener.remove();
    };
  }, []);
  return finalResults;
};
//# sourceMappingURL=UseFinalResults.js.map