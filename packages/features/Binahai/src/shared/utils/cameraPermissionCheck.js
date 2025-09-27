import { Platform } from "react-native";
import { check, request, PERMISSIONS } from "react-native-permissions";
import DeviceInfo from "react-native-device-info";

const cameraPermissionCheck = async () => {
  let status = false;
  const isEmulator = await DeviceInfo.isEmulator();
  if (isEmulator) {
    __DEV__ && console.log("cameraPermissionCheck -  this is emulator");
    return status;
  }
  try {
    const permission =
      Platform.OS === "android"
        ? PERMISSIONS.ANDROID.CAMERA
        : PERMISSIONS.IOS.CAMERA;

    const isCameraApproved = await check(permission);
    // __DEV__ && console.log("cameraPermissionCheck " + isCameraApproved);

    const result = await request(permission);
    // __DEV__ && console.log("cameraPermissionCheck result " + result);

    if (result != "granted") {
      __DEV__ && console.log("cam check returns false");
      return false;
    } else {
      return true;
    }

    // if (result === "granted") {
    //   __DEV__ && console.log("cam check returns true");
    //   status = true;
    // }
  } catch (e) {
    // __DEV__ && console.log("Failed to request permission", e);
  }
};

export default cameraPermissionCheck;
