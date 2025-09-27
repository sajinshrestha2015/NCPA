import { View, Text, Image, ScrollView, Platform } from "react-native";
import React, { useState, useContext, useEffect } from "react";
import { MetLifeButton } from "@metlife-one/button";
import { CustomInput } from "@metlife-one/custominput";
import { CustomModal } from "@metlife-one/custommodal";
import style from "./CreatePwd.styles";
import checkmark from "../../assets/icons/checkmark/checkmark.png";
import redCross from "../../assets/icons/utility-2_close_16p/utility-2_close_16p.png";
import {
  validatePwdSpecialChar,
  validatePwdSame,
  validatePwdLength,
  validatePwdUppercase,
  validatePwdLowercase,
  validatePwdNumber,
  validatePwdNumberOrSpecialChar,
} from "./function";

const CreatePwd = ({ clickHandler }) => {
  const [password, setPassword] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdSame, setPwdSame] = useState("");
  const [pwdLength, setPwdLength] = useState("");
  const [pwdUppercase, setPwdUppercase] = useState("");
  const [pwdLowercase, setPwdLowercase] = useState("");
  const [pwdNumberOrSC, setPwdNumberOrSC] = useState("");
  const [pwdErrMsg, setPwdErrMsg] = useState("");
  const [confirmPwdErrMsg, setConfirmPwdErrMsg] = useState("");
  const [pwdTypeBefore, setPwdTypeBefore] = useState(false);
  const [showCreatePwd, setShowCreatePwd] = useState(true);

  const OK = "ok";
  const NOT_OK = "notOk";

  useEffect(() => {
    if (password.length > 0 || (pwdTypeBefore && password.length == 0)) {
      setPwdTypeBefore(true);
      passwordValidation();
    }
  }, [password, confirmPwd]);

  const setPasswordErrMsgOK = () => {
    setPwdErrMsg("");
    setConfirmPwdErrMsg("");
  };

  const setPasswordErrMsgNotOK = () => {
    setConfirmPwdErrMsg("Password did not match");
    setPwdErrMsg(" ");
  };

  const validationPwdSame = () => {
    var b = validatePwdSame(password, confirmPwd);
    if (b) {
      setPasswordErrMsgOK();
      setPwdSame(OK);
    } else {
      setPasswordErrMsgNotOK();
      setPwdSame(NOT_OK);
    }

    return b;
  };

  const validationPwdLength = () => {
    var b = validatePwdLength(password);
    if (b) {
      setPwdLength(OK);
    } else {
      setPwdLength(NOT_OK);
    }

    return b;
  };

  const validationPwdUppercase = () => {
    var b = validatePwdUppercase(password);
    if (b) {
      setPwdUppercase(OK);
    } else {
      setPwdUppercase(NOT_OK);
    }
    return b;
  };

  const validationPwdLowercase = () => {
    var b = validatePwdLowercase(password);
    if (b) {
      setPwdLowercase(OK);
    } else {
      setPwdLowercase(NOT_OK);
    }
    return b;
  };

  const validationPwdNumberOrSpecialChar = () => {
    var b = validatePwdNumberOrSpecialChar(password);

    if (b) {
      setPwdNumberOrSC(OK);
    } else {
      setPwdNumberOrSC(NOT_OK);
    }
    return b;
  };

  const passwordValidation = () => {
    var bPwdSame = validationPwdSame();
    var bPwdLen = validationPwdLength();
    var bPwdUpperC = validationPwdUppercase();
    var bPwdLowerC = validationPwdLowercase();
    var bPwdNumOrSC = validationPwdNumberOrSpecialChar();

    if (!(bPwdSame && bPwdLen && bPwdUpperC && bPwdLowerC && bPwdNumOrSC)) {
      setPwdErrMsg(" ");
    } else {
      if (!bPwdSame) {
        setPwdErrMsg("");
      }
      setConfirmPwdErrMsg("");
    }
  };

  const getBulletImg = (status) => {
    if (status === OK) {
      return checkmark;
    } else {
      return redCross;
    }
  };

  const createpwdHandler = () => {
    setShowCreatePwd(false);
  };
  const backHandler = () => {
    setShowCreatePwd(false);
  };
  const [showPasswordValidation, setShowPasswordValidation] = useState(false);

  return (
    <CustomModal
      showModal={showCreatePwd}
      title="Account Registration"
      clickHandler={clickHandler}
      showBackArrow={false}
      backHandler={backHandler}
    >
      <View style={{ flex: 1 }}>
        <ScrollView>
          <Text style={style.yourAccLbl}>Create your password</Text>
          <View style={style.inputContainer}>
            <View style={[style.inputHolder, style.pwdInput]}>
              <CustomInput
                testId="password"
                accessibilityLabel="password"
                placeHolder={"Password"}
                inputTextStyle={
                  errors?.password
                    ? { color: COLORS.red }
                    : { color: COLORS.black }
                }
                value={password}
                setValue={setPassword}
                secureTextEntry={true}
                disabled={false}
                keyboardType={"default"}
                errMsg={pwdErrMsg}
                onFocus={() => {
                  setShowPasswordValidation(true);
                }}
                onBlur={() => {
                  setShowPasswordValidation(false);
                }}
              />
            </View>
            {showPasswordValidation && (
              <View style={style.pwdCriteriaContainer}>
                <Text style={style.passwordShould}>
                  Your new password should:
                </Text>

                <View style={style.createpwdCriteriaDtl}>
                  <View style={style.pwdCriteriaIdvdContainer}>
                    {pwdLength != "" ? (
                      <Image
                        style={style.bullet}
                        source={getBulletImg(pwdLength)}
                      />
                    ) : (
                      <Text
                        style={style.createpwdCriteriaDtlTxt}
                      >{`\u2022`}</Text>
                    )}

                    <Text
                      style={[
                        style.createpwdCriteriaDtlTxt,
                        style[`pwdValidation_${pwdLength}`],
                      ]}
                    >
                      At least 8 characters
                    </Text>
                  </View>
                  <View style={style.pwdCriteriaIdvdContainer}>
                    {pwdUppercase != "" ? (
                      <Image
                        style={style.bullet}
                        source={getBulletImg(pwdUppercase)}
                      />
                    ) : (
                      <Text
                        style={style.createpwdCriteriaDtlTxt}
                      >{`\u2022`}</Text>
                    )}

                    <Text
                      style={[
                        style.createpwdCriteriaDtlTxt,
                        style[`pwdValidation_${pwdUppercase}`],
                      ]}
                    >
                      At least 1 upper case alphabet
                    </Text>
                  </View>
                  <View style={style.pwdCriteriaIdvdContainer}>
                    {pwdLowercase != "" ? (
                      <Image
                        style={style.bullet}
                        source={getBulletImg(pwdLowercase)}
                      />
                    ) : (
                      <Text
                        style={style.createpwdCriteriaDtlTxt}
                      >{`\u2022`}</Text>
                    )}

                    <Text
                      style={[
                        style.createpwdCriteriaDtlTxt,
                        style[`pwdValidation_${pwdLowercase}`],
                      ]}
                    >
                      At least 1 lower case alphabet
                    </Text>
                  </View>
                  <View style={style.pwdCriteriaIdvdContainer}>
                    {pwdNumberOrSC != "" ? (
                      <Image
                        style={style.bullet}
                        source={getBulletImg(pwdNumberOrSC)}
                      />
                    ) : (
                      <Text
                        style={style.createpwdCriteriaDtlTxt}
                      >{`\u2022`}</Text>
                    )}

                    <Text
                      style={[
                        style.createpwdCriteriaDtlTxt,
                        style[`pwdValidation_${pwdNumberOrSC}`],
                      ]}
                    >
                      At least 1 number or 1 special character.
                    </Text>
                  </View>
                </View>
              </View>
            )}
            <View style={[style.inputHolder, style.pwdInput]}>
              <CustomInput
                testId="confirmPwd"
                accessibilityLabel="confirmPwd"
                placeHolder={"Confirm Password"}
                inputTextStyle={
                  errors?.confirmPassword
                    ? { color: COLORS.red }
                    : { color: COLORS.teal }
                }
                value={confirmPwd}
                setValue={setConfirmPwd}
                secureTextEntry={true}
                disabled={false}
                keyboardType={"default"}
                errMsg={confirmPwdErrMsg}
              />
            </View>
          </View>

          <View style={style.signInBtn}>
            <MetLifeButton
              testId="subumitBtn"
              accessibilityLabel="subumitBtn"
              text="Create Password"
              onPress={createpwdHandler}
              primary={true}
              whiteReversed={false}
            />
          </View>
        </ScrollView>
      </View>
    </CustomModal>
  );
};

export { CreatePwd };
