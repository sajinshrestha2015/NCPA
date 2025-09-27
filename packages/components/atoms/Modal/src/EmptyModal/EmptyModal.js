import React from "react";
import { View } from "react-native";
import RNModal from "react-native-modal";

export const EmptyModal = ({
  children,
  isVisible,
  onPressBackdrop = () => {},
  ...props
}) => {
  return (
    <>
      <RNModal
        {...props}
        style={{ margin: 0 }}
        isVisible={isVisible}
        statusBarTranslucent={true}
        backdropTransitionOutTiming={0}
        swipeDirection="down"
        onBackdropPress={onPressBackdrop}
        onBackButtonPress={onPressBackdrop}
        onSwipeComplete={onPressBackdrop}
      >
        <View>{children}</View>
      </RNModal>
    </>
  );
};
