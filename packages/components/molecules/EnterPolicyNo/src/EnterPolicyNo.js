import React, { memo, useState, useContext } from "react";
import { View, Text } from "react-native";
import { Button } from "@metlife-one/button";
import { CustomInput } from "@metlife-one/custominput";
import { CustomModal } from "@metlife-one/custommodal";
import Help from "./screens/Help";
import style from "./EnterPolicyNo.styles";

const EnterPolicyNo = ({ showModal, clickHandler, backHandler }) => {
  const [policyNo, setPolicyNo] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  const QHandler = () => {
    setShowHelp(true);
  };
  const helpHandler = () => {
    setShowHelp(false);
  };
  return (
    <>
      <CustomModal
        showModal={showModal}
        clickHandler={clickHandler}
        backHandler={backHandler}
      >
        {!showHelp ? (
          <View style={style.container}>
            <CustomInput
              testId="policyNoId"
              accessibilityLabel="policyNoId"
              placeHolder={"Policy Number"}
              value={policyNo}
              setValue={setPolicyNo}
              QHandler={QHandler}
              disabled={false}
              isQuestion={true}
            />
            <View style={style.btnHolder}>
              <Button
                testId="VerificationBtnID"
                accessibilityLabel="VerificationBtnID"
                text="Request Verification Code"
                // onPress={verifcHandler}
                primary={true}
                whiteReversed={false}
              />
            </View>
          </View>
        ) : (
          <Help
            showModal={showHelp}
            clickHandler={helpHandler}
            backHandler={helpHandler}
          />
        )}
      </CustomModal>
    </>
  );
};

export default memo(EnterPolicyNo);
