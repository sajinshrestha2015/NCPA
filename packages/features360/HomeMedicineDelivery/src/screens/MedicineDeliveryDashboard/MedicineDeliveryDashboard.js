import React, { useState, useEffect, useRef } from "react";
import {
  View,
  ActivityIndicator,
  Text,
  BackHandler,
  Platform,
} from "react-native";
import { WebView } from "react-native-webview";
import { HeaderInnerPage } from "@metlife-one/header/src";
import { AllActions } from "@metlife-apac/react-context-actions";
import { useDispatch } from "react-redux";
import { useAuth } from "@metlife-apac/react-hooks";
import { createRequestTypes } from "@metlife-apac/react-api";
import { Loader } from "@metlife-one/loader";
import Config from "react-native-config";
const MedicineDeliveryDashboard = ({ navigation, route }) => {
  const HMD_URL = Config.HMD_URL;
  const [isReady, setIsReady] = useState(false);
  const [encryptedData, setEncryptedData] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const actions = useDispatch();
  const { profile } = useAuth();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sourceUrl, setSourceUrl] = useState(HMD_URL + "/wp-json/mp/v1/login");
  const webViewRef = React.useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);

  const handleBackButtonPress = () => {
    if (canGoBack) {
      webViewRef.current.goBack();
    } else {
      navigation.navigate("360Health");
    }

    return true;
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackButtonPress
    );

    return () => {
      backHandler.remove();
    };
  }, [canGoBack]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackButtonPress
    );

    return () => {
      backHandler.remove();
    };
  }, []);

  const handleLoadStart = () => {
    setLoading(true);
  };

  const handleLoadEnd = () => {
    setLoading(false);
    if (sourceUrl === HMD_URL + "/mp-logout") {
      navigation.navigate("360Health");
    }
  };

  const handleExitPress = () => {
    if (Platform.OS == "android") {
      webViewRef.current.clearCache();
      webViewRef.current.clearHistory();
      webViewRef.current.clearFormData();
    }
    setSourceUrl(HMD_URL + "/mp-logout");
    //navigation.navigate("360Health");
  };

  // const refreshToken = async () => {
  //   try {
  //     const refreshAccess = await getTokenFromSecureKeyStore("@RefreshToken");
  //     __DEV__ && console.log("refreshAccess:", refreshAccess);
  //     AllActions(actions, {
  //       payload: {},
  //       options: {
  //         // baseUrl: "https://aggregator.peacenepal.com/",
  //         // method: "get",
  //         // endPoint: "ambulance-service/public/api/services/ambulance/v1/version",
  //         baseUrl: Config.API_URL,
  //         method: "get",
  //         endPoint: "security/refreshtoken?refresh_token=" + refreshAccess,
  //         types: createRequestTypes("GET_REFRESH_TOKEN"),
  //         bearerToken: null,
  //         onSuccess: async (res) => {
  //           __DEV__ && console.log("res,.", res);
  //           if (res.status === 200) {
  //             await RNSecureKeyStore.set("@Token", res.data.Token, {
  //               accessible: ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
  //             });
  //             await RNSecureKeyStore.set(
  //               "@RefreshToken",
  //               res.data.refresh_token,
  //               {
  //                 accessible: ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
  //               }
  //             );
  //           }
  //         },
  //         onFailure: async (err) => {
  //           __DEV__ && console.log("err insides:", err);
  //         },
  //       },
  //     });
  //   } catch (error) {
  //     // Handle any errors that occur during refresh token API call
  //     console.error(error);
  //     throw error;
  //   }
  // };

  const getEncryptedData = (cb = (ec) => {}) => {
    AllActions(actions, {
      options: {
        baseUrl: Config.API_URL,
        method: "get",
        endPoint: "/medicine-delivery/partners/peacenepal",
        types: createRequestTypes("GET_ENCRYPTED_DATA"),
        onSuccess: (d) => {
          // __DEV__ && console.log("string:", JSON.stringify(d?.data.data));
          setEncryptedData(JSON.stringify(d?.data.data));
          setIsReady(true);
          cb(d?.data?.data);
        },

        onFailure: async (err) => {
          if (err.response?.status === 401) {
            // const newToken = await refreshToken();
            // setVisible(true);
            navigation.navigate("TimeoutModal");

            // __DEV__ && console.log(newToken);
          }

          // __DEV__ && console.log("err tog", err);
          setErrorMessage(err.message);
        },
      },
    });
  };

  useEffect(() => {
    getEncryptedData();
  }, []);

  // if (!isReady) {
  //   return (
  //     <View style={{ flex: 1 }}>
  //       <HeaderInnerPage
  //         title="Home Medicine Delivery"
  //         showBackButton={false}
  //         exitHandler={handleExitPress}
  //       />

  //       {errorMessage && <Text>{errorMessage + ".Please retry it later"}</Text>}
  //       <ActivityIndicator />
  //     </View>
  //   );
  // }

  // Render the WebView after the API call is complete
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View style={{ flex: 1 }}>
      <HeaderInnerPage
        title="Home Medicine Delivery"
        showBackButton={false}
        onPressClose={() => {
          setIsOpen(true);
        }}
        open={isOpen}
        continueHandler={() => setIsOpen(false)}
        exitHandler={() => {
          setIsOpen(false);
          handleExitPress();
        }}
      />
      {isReady ? (
        <View style={{ flex: 1 }}>
          {loading && <Loader />}
          <WebView
            setBuiltInZoomControls={false}
            allowsBackForwardNavigationGestures={true}
            incognito={true}
            ref={webViewRef}
            testID="webview"
            accessibilityLabel="webview"
            onLoadStart={handleLoadStart}
            onLoadEnd={handleLoadEnd}
            onNavigationStateChange={(navState) => {
              // __DEV__ && console.log(navState.url);

              setCanGoBack(navState.canGoBack);
            }}
            source={{
              uri: sourceUrl,
              headers: {
                Authorization: `Bearer ${encryptedData}`,
              },
            }}
          />
        </View>
      ) : (
        <View>
          {errorMessage && (
            <Text>{errorMessage + ".Please retry it later"}</Text>
          )}
          <ActivityIndicator />
        </View>
      )}

      {/* <TimeoutModal isVisible={visible}></TimeoutModal> */}
    </View>
  );
};

export default MedicineDeliveryDashboard;
