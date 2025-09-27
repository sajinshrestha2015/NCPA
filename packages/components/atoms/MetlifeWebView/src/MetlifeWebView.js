import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  Dimensions,
  Platform,
} from "react-native";
import React, { useState, useEffect } from "react";
import { WebView } from "react-native-webview";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

/**
 * @function MetlifeWebView design used  to web datas.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const MetlifeWebView = ({ source = { html: "Text" }, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(true);
  const [webViewHeight, setWebViewHeight] = useState(100);
  const height = Dimensions.get("screen").height;
  const width = Dimensions.get("screen").width;
  const onWebViewMessage = (event) => {
    setWebViewHeight(Number(event.nativeEvent.data));
  };

  return (
    <>
      <WebView
        testID="webview"
        accessibilityLabel="webview"
        showsVerticalScrollIndicator={false}
        containerStyle={{ paddingHorizontal: wp(4), paddingTop: hp(2) }}
        onLoadStart={() => setIsLoaded(true)}
        onLoadEnd={() => setIsLoaded(false)}
        minimumFontSize={72}
        setBuiltInZoomControls={false}
        textZoom={50}
        source={{
          ...source,
          html:
            typeof source?.html == "undefined"
              ? undefined
              : `<!DOCTYPE html>
              <html>
                  <head>
                  <style>
                  @font-face {
                    font-family: 'Noto Sans';
                    font-style: normal;
                    font-weight: 400;
                    src: url(https://fonts.gstatic.com/s/notosans/v27/o-0IIpQlx3QUlC5A4PNr5TRASf6M7Q.woff2) format('woff2');
                    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
                  }
                      h1{
                        font-family: "Noto Sans", sans-serif;
                        font-weight: bold;
                        font-size: ${
                          Platform.OS == "android" ? "110pt" : "48pt"
                        };
                      }
                      *{
                        font-family: "Noto Sans", sans-serif;
                        font-size:  ${
                          Platform.OS == "android" ? "70pt" : "38pt"
                        }
                      }
                    </style>
                  </head>
                  <body>
                    <div>
                      ${source?.html}
                    <div>
                  </body>
                </html>`,
        }}
        {...props}
        originWhitelist={["*"]}
        onMessage={onWebViewMessage}
        injectedJavaScript="window.ReactNativeWebView.postMessage(document.body.scrollHeight)"
        scalesPageToFit={true}
        style={{
          backgroundColor: "white",
          flex: 1,
          height: webViewHeight,
        }}
      />

      {isLoaded && (
        <ActivityIndicator
          size="large"
          color={assets.activePrimaryDarkColor}
          style={{ position: "absolute", top: height / 2, left: width / 2.1 }}
        />
      )}
    </>
  );
};

export default MetlifeWebView;

const styles = StyleSheet.create({});
