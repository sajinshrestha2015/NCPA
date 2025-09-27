import React, { useRef, useState } from "react";
import { StyleSheet, Button, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView, WebViewMessageEvent } from "react-native-webview";
import { Linking, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const { height } = Dimensions.get("screen");
interface OpinatViewProps {
  opinatURL: string;
  onOpinatSubmit: (rating: number) => void;
}

const OpinatView: React.FC<OpinatViewProps> = ({
  opinatURL,
  onOpinatSubmit,
}) => {
  const webViewRef = useRef(null);
  const [rating, setRating] = useState(0);

  //   const injectedJavaScript = `
  //     function handleImageClick(event) {
  //     if (event.target.tagName === 'IMG') {
  //       const altText = event.target.alt;
  //       const message = {
  //         type: 'image',
  //         value: altText
  //       };
  //       window.ReactNativeWebView.postMessage(JSON.stringify(message));
  //     }
  //   }

  //   function handleButtonClick(event) {
  //     if (event.target.tagName === 'BUTTON' && event.target.classList.contains('cta-metlife')) {
  //         const message = {
  //         type: 'button'
  //       };
  //       window.ReactNativeWebView.postMessage(JSON.stringify(message));
  //     }
  //   }

  //   document.addEventListener('click', function(event) {
  //     handleImageClick(event);
  //     handleButtonClick(event);
  //   });

  //   true; // note: this is required, or you'll sometimes get silent failures
  // `;
  const injectedJavaScript = `
  setTimeout(function () {
  
    // Get all elements with the class 'logo-html.metlife'
    var elements = document.querySelectorAll('.logo-html.metlife');
    
    // Iterate through the elements and remove the class
    elements.forEach(function(element) {
      element.style.display = 'none';
    });
    document.querySelector(".cta").addEventListener('click', ()=>  window.ReactNativeWebView.postMessage("submit"))
    document.querySelector("#questions").addEventListener('click', ()=>  window.ReactNativeWebView.postMessage("interact"))
    document.querySelector('img[alt="1"]').addEventListener('click', ()=>  window.ReactNativeWebView.postMessage(1))
    document.querySelector('img[alt="2"]').addEventListener('click', ()=>  window.ReactNativeWebView.postMessage(2))
    document.querySelector('img[alt="3"]').addEventListener('click', ()=>  window.ReactNativeWebView.postMessage(3))
    document.querySelector('img[alt="4"]').addEventListener('click', ()=>  window.ReactNativeWebView.postMessage(4))
    document.querySelector('img[alt="5"]').addEventListener('click', ()=>  window.ReactNativeWebView.postMessage(5))
 }, 2500)
 true; 
 `;
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const onMessageEvents = (event) => {
    if (event.nativeEvent.data === "submit") {
      console.log("submit");
      setHasInteracted(false);
      setHasSubmitted(true);
      onOpinatSubmit(rating);
    }

    if (event.nativeEvent.data === "1") {
      console.log("RATING 1 clicked");
      setRating(1);
      setHasInteracted(true);
    }
    if (event.nativeEvent.data === "2") {
      console.log("RATING 2 clicked");
      setRating(2);
      setHasInteracted(true);
    }
    if (event.nativeEvent.data === "3") {
      console.log("RATING 3 clicked");
      setRating(3);
      setHasInteracted(true);
    }
    if (event.nativeEvent.data === "4") {
      console.log("RATING 4 clicked");
      setRating(4);
      setHasInteracted(true);
    }
    if (event.nativeEvent.data === "5") {
      console.log("RATING 5 clicked");
      setHasInteracted(true);
      setRating(5);
    }
  };

  const refreshWebView = () => {
    if (webViewRef.current) {
      webViewRef.current?.reload();
    }
  };

  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={[styles.container, { marginBottom: insets.bottom }]}>
      <WebView
        ref={webViewRef}
        source={{ uri: opinatURL }}
        style={[styles.webview, rating > 0 && { height: 710 }]}
        injectedJavaScript={injectedJavaScript}
        onMessage={onMessageEvents}
        onShouldStartLoadWithRequest={(request) => {
          // Allow all requests
          return true;
        }}
      />
      <Button title="Refresh WebView" onPress={refreshWebView} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    height: 50, // Fixed height for the button
  },
  webview: {
    flex: 1, // Take up the remaining space
    height: 510,
  },
});

export default OpinatView;
