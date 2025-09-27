import { PermissionsAndroid, Platform } from "react-native";
import Geolocation from "react-native-geolocation-service";
import AsyncStorage from "@react-native-async-storage/async-storage";

// import Geolocation from "@react-native-community/geolocation";
/**
 * @function getLocationCoords an extended version of getCurrentPostion of Geolocation from Metlife
 * @param {Function} cb callback that will return information about the location
 * @param {Function} errorCb callback that will return information about the error occurred
 * @returns {object}
 */
export const getCurrentPosition = async (
  cb = (info) => {
    // __DEV__ && console.log("Geolocation Info");
  },
  errorCb = (errorInfo) => {}
) => {
  if (Platform.OS === "android") {
    try {
      /**TODO keinwah coverage android permission coverage 19-31 and catch block */
      const checkStatus = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      if (checkStatus == false) {
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
      }
    } catch (err) {
      // __DEV__ && console.log("android location error", err);
    }
  } else if (Platform.OS === "ios") {
    try {
      await Geolocation.requestAuthorization("whenInUse");
    } catch (e) {
      // __DEV__ && console.log("ios location error", e);
    }
  }
  Geolocation.getCurrentPosition((d) => {
    cb(d);
  }, errorCb);
};
