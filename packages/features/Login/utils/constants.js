import DeviceInfo from "react-native-device-info";

export const version =
  DeviceInfo.getVersion() + "##" + DeviceInfo.getBuildNumber() + "##";
