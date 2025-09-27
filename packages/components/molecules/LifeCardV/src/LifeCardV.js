import { View, Modal, Image } from "react-native";
import React from "react";
import style from "./LifeCardV.styles";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const LifeCardV = ({
  showModal = false,
  clickHandler,
  imageURL = "",
  animationType = "slide",
}) => {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={showModal}
      transparent
      animationType={animationType}
      hardwareAccelerated
      onRequestClose={clickHandler}
      statusBarTranslucent={true}
    >
      <View
        testID="lifeCardV-container"
        accessibilityLabel="lifeCardV-container"
        style={[
          style.centered_view,
          { paddingBottom: insets?.bottom || wp(4) },
        ]}
      >
        <Image
          style={style.lifeCardStyle}
          source={{
            height: wp(120),
            width: wp(120),
            uri: imageURL,
          }}
        />
      </View>
    </Modal>
  );
};

export default LifeCardV;
