import React from "react";
import { View, Text, Modal, TouchableOpacity, Image } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import style from "./CustomModal.styles";
import close from "../assets/icons/close/close.png";
import back from "../assets/icons/back/back.png";

const CustomModal = ({
  showModal,
  clickHandler,
  showBackArrow,
  backHandler,
  children,
  modalTitle,
  type = "",
  onShow = () => {},
  customLineStyle = {},
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View>
      <Modal
        visible={showModal}
        transparent
        onRequestClose={clickHandler}
        animationType="slide"
        hardwareAccelerated
        statusBarTranslucent={true}
        onShow={onShow}
      >
        <View
          style={[
            style.centered_view,
            style[`centered_view_${type}`],
            { paddingBottom: insets?.bottom || wp(4) },
          ]}
        >
          <View style={[style.modal_wraper, style[`modal_wraper_${type}`]]}>
            <View style={style.titleContainer}>
              {showBackArrow ? (
                <TouchableOpacity
                  testID="customModal-back-btn"
                  accessibilityLabel="customModal-back-btn"
                  onPress={backHandler}
                >
                  <Image source={back} style={style.closeIcon} />
                </TouchableOpacity>
              ) : (
                <View style={style.dView}></View>
              )}

              <Text style={style.mTitle}>{modalTitle}</Text>
              <TouchableOpacity
                testID="customModal-close-btn"
                accessibilityLabel="customModal-close-btn"
                onPress={clickHandler}
              >
                <Image source={close} style={style.closeIcon} />
              </TouchableOpacity>
            </View>
            <View style={[style.lineStyle, customLineStyle]} />
            {children}
          </View>
        </View>
      </Modal>
    </View>
  );
};
export default CustomModal;
