import axios from "axios";
import { API_ENDPOINT } from "./data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import RNSecureKeyStore, { ACCESSIBLE } from "react-native-secure-key-store";

export const changePasswordReqApi = async (data, config) => {
  try {
    const res = await axios.post(API_ENDPOINT, data, config);
    if (res.status === 200) {
      return res.data;
    } else {
      throw new Error("Error contacting API server. Please try again later");
    }
  } catch (error) {
    console.error(error);
  }
};

export const clearAppData = async function () {
  try {
    await AsyncStorage.clear()
    await RNSecureKeyStore.remove("userName")
  }
  catch (error) { console.error('Error clearing app data.'); }
}