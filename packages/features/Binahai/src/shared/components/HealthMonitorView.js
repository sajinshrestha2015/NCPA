// import {
//   CameraPreviewView,
//   useImages,
//   ImageValidity,
// } from "binah-react-native-sdk";
import React, { useState, useEffect } from "react";

import {
  Text,
  Image,
  LayoutChangeEvent,
  LayoutRectangle,
  PixelRatio,
  StyleSheet,
  View,
  Platform,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

const styles = StyleSheet.create({
  container: {
    aspectRatio: 0.75,
    height: hp(80),
  },
  preview: {
    flex: 1,
  },
});

const SessionMessage = ({ children }) => {
  if (!children) {
    return null;
  }

  return (
    <View style={styles.message}>
      <Text style={styles.textMessage}>{children}</Text>
    </View>
  );
};

const CameraPreview = ({ message }) => {
  //const { sessionState } = useBinah();
  // const [previewSize, setPreviewSize] = useState({x: 0, y: 0, width: 0, height: 0} as LayoutRectangle)
  // const onLayout = (event: LayoutChangeEvent) => {
  //     setPreviewSize(event.nativeEvent.layout);
  // };

  const [forceRender, setForceRender] = useState(false);
  const [previewSize, setPreviewSize] = useState({
    x: 0,
    y: 0,
    width: 480,
    height: 640,
  });
  const onLayout = (event) => {
    setPreviewSize(event.nativeEvent.layout);
  };

  useEffect(() => {
    setForceRender(true);
  }, []);

  return (
    <>
      <View style={styles.container} onLayout={onLayout}>
        {forceRender && <CameraPreviewView style={styles.preview} />}
      </View>
    </>
  );
};

export default CameraPreview;
