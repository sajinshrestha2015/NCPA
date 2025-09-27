import React, { memo, useState, useContext } from "react";
import {
  View,
  Text,
  Image,
  Modal,
  ImageBackground,
  TouchableHighlight,
} from "react-native";
import { Button } from "@metlife-one/button";
import { COLORS } from "@metlife-one/colors";
import { CustomInput } from "@metlife-one/custominput";
import { CustomModal } from "@metlife-one/custommodal";
import { CheckBox } from "@metlife-one/checkbox";
import appBackground from "../assets/background/AppBackground.png";
import style from "./UpdateMobileNo.styles";

const UpdateMobileNo = ({
  showModal,
  clickHandler,
  backHandler,
  modalTitle,
  showTNC = false,
}) => {
  const [newMobileNo, setNewMobileNo] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [showCheckboxRequired, setShowCheckboxRequired] = useState(false);
  const [showAckModal, setShowAckModal] = useState(false);

  const checkboxHandler = () => {
    setIsChecked(!isChecked);
  };
  const buttonClickHandler = () => {
    var bShowAckModal = false;
    if (showTNC) {
      if (!isChecked) {
        setShowCheckboxRequired(true);
      } else {
        setShowCheckboxRequired(false);
        bShowAckModal = true;
      }
    } else {
      bShowAckModal = true;
    }

    if (bShowAckModal) {
      setShowAckModal(true);
    }
  };
  const ackModalClickHandler = () => {
    setShowAckModal(false);
  };

  const closeTNCAlertContainer = () => {
    setShowCheckboxRequired(false);
  };
  return (
    <>
      <CustomModal
        showModal={showModal}
        modalTitle={modalTitle}
        clickHandler={clickHandler}
        backHandler={backHandler}
      >
        {showCheckboxRequired ? (
          <View style={[style.tncAlertContainer]}>
            <Image
              source={require("../assets/exclaimation/exclaimRedBg.png")}
            />
            <Text style={[style.tncAlertText]}>
              <Text>
                You must agree to the Terms and Conditions and Privacy Statement
                of MetLife services to proceed.
              </Text>
            </Text>
            <TouchableHighlight onPress={closeTNCAlertContainer}>
              <Image source={require("../assets/close/CloseBlack.png")} />
            </TouchableHighlight>
          </View>
        ) : (
          <View></View>
        )}
        <Text style={style.title}>Update Mobile Number</Text>
        <View style={[style.supportContainer]}>
          <Image source={require("../assets/exclaimation/exclaimBlueBg.png")} />
          <Text style={[style.supportText]}>
            <Text>We will contact you within </Text>
            <Text style={{ fontWeight: "bold" }}>1 business day</Text>
            <Text> upon receiving your request.</Text>
          </Text>
        </View>
        <View style={style.container}>
          <CustomInput
            testId="newMobileNoId"
            accessibilityLabel="newMobileNoId"
            placeHolder={"New Mobile Number"}
            value={newMobileNo}
            setValue={setNewMobileNo}
            disabled={false}
            isQuestion={false}
          />
          <View style={style.bottomComponentContainer}>
            {showTNC ? (
              <View style={[style.checkboxContainer]}>
                <CheckBox
                  disabled={false}
                  checked={isChecked}
                  required={showCheckboxRequired}
                  onClick={checkboxHandler}
                >
                  <Text style={[style.normalText]}>
                    <Text>I have read and agreed to the </Text>
                    <Text style={[style.hypertext]} onPress={() => {}}>
                      Terms and Conditions
                    </Text>
                    <Text> and </Text>
                    <Text style={[style.hypertext]} onPress={() => {}}>
                      Privacy Statement
                    </Text>
                    <Text> of MetLife services.</Text>
                  </Text>
                </CheckBox>
              </View>
            ) : (
              <View></View>
            )}
            <View>
              <Button
                testId="VerificationBtnID"
                accessibilityLabel="VerificationBtnID"
                text="Submit"
                onPress={buttonClickHandler}
                primary={true}
                whiteReversed={false}
              />
            </View>
          </View>
        </View>
      </CustomModal>
      <Modal
        visible={showAckModal}
        transparent
        onRequestClose={ackModalClickHandler}
        animationType="slide"
        hardwareAccelerated
      >
        <View style={style.centered_view}>
          <ImageBackground
            source={appBackground}
            resizeMode="cover"
            style={style.bgImage}
          >
            <View style={style.ackContainer}>
              <Image
                source={require("../assets/updateMobileNoAck/updateMobileNoAck.png")}
              />
              <View style={style.ackMsgContainer}>
                <Text style={style.ackMsgBold}>We will call you within</Text>
                <Text style={style.ackMsgBold}>1 business day.</Text>
                <Text style={style.ackMsgNormal}>
                  Thank you for you request.
                </Text>
              </View>
            </View>
            <View style={style.ackButtonContainer}>
              <Button
                testId="VerificationBtnID"
                accessibilityLabel="VerificationBtnID"
                text="Done"
                onPress={ackModalClickHandler}
                bgColor={COLORS.white}
                fgColor={COLORS.blue2}
                primary={true}
                whiteReversed={false}
              />
            </View>
          </ImageBackground>
        </View>
      </Modal>
    </>
  );
};

export default memo(UpdateMobileNo);
