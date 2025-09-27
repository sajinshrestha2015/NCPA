import React, { createContext, useState, useContext, useEffect } from "react";
import RNSecureKeyStore, { ACCESSIBLE } from "react-native-secure-key-store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Config from "react-native-config";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";

const AuthContext = createContext({
  profile: {
    userName: null,
    name: null,
    email: null,
    mobileNumber: null,
    dateOfBirth: null,
    registeredDeviceDetails: null,
    userType: null,
    status: null,
    healthSubscriptionLevel: null,
    authenticationProfile: null,
    vasHealthSubscriberId: null,
    contactUs: null,
    userAddress: null,
    policyHolder: null,
    hasLifeCard: null,
  },
  isLoading: false,
  isLoggedIn: false,
  login: async (userName, password) => {},
  logout: async () => {},
  verifyOtp: async (userName, otp) => {},
  verifyOtpRegistration: async (
    transactionId,
    otp,
    isCustomer,
    name,
    mobileNumber,
    policyNumber
  ) => {},
});

const AuthProvider = ({ children }) => {
  const [profile, setProfile] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [transactionId, setTransactionId] = useState(null);
  const dispatch = useDispatch();
  useEffect(() => {
    init();
  }, [token]);

  const init = async () => {
    try {
      const tokenSerialized = await RNSecureKeyStore.get("@Token");
      const refreshTokenSerialized = await RNSecureKeyStore.get(
        "@RefreshToken"
      );
      const authDataSerialized = await AsyncStorage.getItem("@AuthData");
      if (tokenSerialized) {
        setProfile(JSON.parse(authDataSerialized));
        setToken(tokenSerialized);
        setRefreshToken(refreshTokenSerialized);
        setIsLoggedIn(true);
      } else {
        setProfile(null);
        setToken(null);
        setRefreshToken(null);
        setIsLoggedIn(false);
      }
    } catch (error) {
      // __DEV__ && console.log(error);
    }
  };
  const store = useSelector((state) => {
    return { dataVersion: state.dataVersion };
  });
  const verifyOtp = async (userName, otp) => {
    try {
      setIsLoading(true);
      const verify = await axios.post(`${Config.API_URL}/security/verify-otp`, {
        transactionId: transactionId,
        otp: otp,
      });
      if (verify.status === 200) {
        await RNSecureKeyStore.set("@Token", verify.data.data.Token, {
          accessible: ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
        });
        await RNSecureKeyStore.set(
          "@RefreshToken",
          verify.data.data.refresh_token,
          { accessible: ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY }
        );
        setToken(verify.data.data.Token);
        setRefreshToken(verify.data.data.refresh_token);
        const res = await axios.get(
          `${Config.API_URL}/security/authenticated/profile`,
          {
            headers: {
              Authorization: `Bearer ${verify.data.data.Token}`,
            },
          }
        );
        if (res.status === 200) {
          const profileD = {
            ...res?.data?.data?.user,
            hraDetails: {
              ...res?.data?.data?.user?.hraDetails,
              licenseStatus: "A",
            },
          };
          const isOfferActive =
            store?.dataVersion?.response?.data?.offer?.binah?.offerActive;
          // __DEV__ && console.log("isOfferActive", isOfferActive);
          await AsyncStorage.setItem(
            "@AuthData",
            JSON.stringify(isOfferActive ? profileD : res?.data?.data?.user)
          );

          setProfile(isOfferActive ? profileD : res?.data?.data?.user);
          // __DEV__ && console.log("isResponse", res);

          setIsLoggedIn(true);
          setIsLoading(false);
          return res;
        } else {
          setIsLoading(false);
          return res;
        }
      } else {
        setIsLoading(false);
        return verify;
      }
    } catch (error) {
      setIsLoading(false);
      throw error;
    }
  };

  const verifyOtpRegistration = async (
    transactionId,
    otp,
    isCustomer,
    name,
    mobileNumber,
    policyNumber
  ) => {
    try {
      setIsLoading(true);
      const verify = await axios.post(
        `${Config.API_URL}/registration/v1/verify-otp`,
        {
          transactionId,
          userEnteredOTP: otp,
          isCustomer,
          name,
          mobileNumber,
          policyNumber,
        }
      );
      if (verify.status === 200) {
        setIsLoading(false);
        return verify;
      } else {
        setIsLoading(false);
        return verify;
      }
    } catch (error) {
      setIsLoading(false);
      throw error;
    }
  };

  const login = async (userName, password) => {
    try {
      setIsLoading(true);
      const auth = await axios.post(`${Config.API_URL}/security/authenticate`, {
        userName: userName,
        password: password,
      });
      // __DEV__ && console.log(auth, "___response");
      if (auth.status === 200) {
        setTransactionId(auth.data.data.transactionId);
        dispatch({ type: "IS_LOGGEDIN_USER", payload: true });
        setIsLoading(false);
        return auth;
      } else {
        setIsLoading(false);
        return auth;
      }
    } catch (error) {
      // __DEV__ && console.log(error.response, "___error.response");
      setIsLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      const res = await axios.post(
        `${Config.API_URL}/security/smlogout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${refreshToken}`,
          },
        }
      );
      if (res.status === 200) {
        await AsyncStorage.removeItem("@AuthData");
        await RNSecureKeyStore.remove("@Token");
        await RNSecureKeyStore.remove("@RefreshToken");
        await AsyncStorage.removeItem("@mylifecard");
        await AsyncStorage.removeItem("@LastActive");
        setProfile(null);
        setTransactionId(null);
        setIsLoggedIn(false);
        setToken(null);
        setRefreshToken(null);
        setIsLoading(false);
      }
    } catch (error) {
      await AsyncStorage.removeItem("@AuthData");
      await RNSecureKeyStore.remove("@Token");
      await RNSecureKeyStore.remove("@RefreshToken");
      await AsyncStorage.removeItem("@mylifecard");
      await AsyncStorage.removeItem("@LastActive");
      setProfile(null);
      setTransactionId(null);
      setIsLoggedIn(false);
      setToken(null);
      setRefreshToken(null);
      setIsLoading(false);
      console.error(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        profile,
        isLoading,
        isLoggedIn,
        login,
        logout,
        verifyOtp,
        verifyOtpRegistration,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export { AuthProvider, useAuth };
