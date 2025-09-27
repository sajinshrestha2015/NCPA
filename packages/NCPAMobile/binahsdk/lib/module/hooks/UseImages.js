import { useEffect, useState } from "react";
import { SessionEventsRegistry } from "binah-react-native-sdk";
export const useImages = () => {
  const [imageData, setImageData] = useState();
  useEffect(() => {
    const listener = SessionEventsRegistry.registerImages(imageData => setImageData(imageData));
    return () => {
      listener.remove();
    };
  }, []);
  return imageData;
};
//# sourceMappingURL=UseImages.js.map