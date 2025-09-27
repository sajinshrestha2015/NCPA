import ReactNativeBiometrics, { BiometryTypes } from "react-native-biometrics";
import * as Keychain from "react-native-keychain";

export const isSensorAvailable = async () => {
  const rnBiometrics = new ReactNativeBiometrics();

  //Check if biometrics are supported and configured on this device
  const { available, biometryType } = await rnBiometrics.isSensorAvailable();

  if (available && biometryType === BiometryTypes.TouchID) {
    __DEV__ && console.log("TouchID is supported");
    return available;
  } else if (available && biometryType === BiometryTypes.FaceID) {
    __DEV__ && console.log("FaceID is supported");
    return available;
  } else if (available && biometryType === BiometryTypes.Biometrics) {
    __DEV__ && console.log("Biometrics is supported");
    return available;
  }
};

export const simplePrompt = async () => {
  const rnBiometrics = new ReactNativeBiometrics();
  // Prompt user to scan biometrics
  return await rnBiometrics.simplePrompt({
    promptMessage: "Confirm ID",
    fallbackPromptMessage:
      "Biometric authentication has failed. Please ensure you have setup fingerprint/face authentication on your device",
  });
};

export const createKeys = async () => {
  // If scan is successful, generate a keypair, then save the public key to the server
  const rnBiometrics = new ReactNativeBiometrics();
  return await rnBiometrics.createKeys("Confirm biometrics");
  //post('/save_biometric_key', { key: publicKey, device_id: 'xyz' })
};

// export function saveCredentials(username, token) {
//   async () => {
//     await Keychain.setGenericPassword(username, token);
//   }
// }

export const saveCredentials = async (user, token) => {
  await Keychain.setGenericPassword(user, token);
};

export const getCredentials = async () => {
  return await Keychain.getGenericPassword();
};

export const delCredentials = async () => {
  return await Keychain.resetGenericPassword();
};
