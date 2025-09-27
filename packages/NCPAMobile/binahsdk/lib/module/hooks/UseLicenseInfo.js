import { useEffect, useState } from "react";
import { SessionEventsRegistry } from "binah-react-native-sdk";
export const useLicenseInfo = () => {
  const [licenseInfo, setLiceseInfo] = useState();
  useEffect(() => {
    const listener = SessionEventsRegistry.registerLicenseInfo(licenseInfo => setLiceseInfo(licenseInfo));
    return () => {
      listener.remove();
    };
  }, []);
  return licenseInfo;
};
//# sourceMappingURL=UseLicenseInfo.js.map