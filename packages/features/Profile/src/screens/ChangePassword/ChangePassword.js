import React, { useContext, useState } from "react";
import { View, Text, Linking } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { CustomInput } from "@metlife-one/custominput";
import { Link } from "@metlife-one/link";
import { MetLifeButton } from "@metlife-one/button";
import { styles } from "./ChangePasswordStyle";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useForm, Controller } from "react-hook-form";
import { API_VERIFY_USER } from "../../data";
import { useAuth } from "@metlife-apac/react-hooks";
import { Loader } from "@metlife-one/loader/src";
import { Login, ForgotPassword } from "@metlife-one/login";
import { axiosPrivate } from "@metlife-one/apiclient";

const ChangePassword = ({ navigation }) => {
  const { profile, token } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [showServerErrorModal, setShowServerErrorModal] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const formSchema = Yup.object().shape({
    password: Yup.string().required("Please Enter the password"),
  });
  const {
    handleSubmit,
    formState: { errors, isDirty },
    control,
  } = useForm({
    resolver: yupResolver(formSchema, { abortEarly: false }),
    criteriaMode: "all",
    mode: "onSubmit",
  });

  const checkPassword = async (data) => {
    const { password } = data;
    const formattedData = {
      mobileNumber: profile?.userName,
      oldPassword: password,
    };
    try {
      setIsLoading(true);
      const res = await axiosPrivate.post(API_VERIFY_USER, formattedData);

      if (res.status === 200) {
        setIsLoading(false);
        navigation.navigate("EnterNewPassword", { oldPassword: password });
      }
    } catch (error) {
      if (error.status === 400) {
        setIsLoading(false);
      } else {
        setIsLoading(false);
        setShowServerErrorModal(true);
      }
    }
  };

  return (
    <>
      <View style={styles.mainContainerStyle}>
        {isLoading && <Loader />}
        <HeaderInnerPage
          title="Change Password"
          onPressBack={() => navigation.goBack()}
          showCloseButton={false}
        />
        <View style={styles.containerStyle}>
          <Text style={styles.headingStyle}>Enter Your Old Password</Text>
          <View style={styles.pwdInput}>
            <Controller
              name="password"
              control={control}
              render={({ field: { onChange, value } }) => (
                <CustomInput
                  testId="password"
                  accessibilityLabel="password"
                  placeHolder={"Current Password"}
                  value={value}
                  secureTextEntry={true}
                  keyboardType={"default"}
                  errMsg={errors.password?.message || ""}
                  onChangeText={onChange}
                />
              )}
            />
          </View>
          <Link
            text={"Forgot password"}
            type="LINK"
            textStyle={styles.forgetPasswordTextStyle}
            onPress={() => setShowForgotPassword(true)}
          />
        </View>
        <MetLifeButton
          style={styles.signInBtn}
          testId="subumitBtn"
          accessibilityLabel="subumitBtn"
          text="Next"
          onPress={handleSubmit(checkPassword)}
        />
      </View>
      {/* Server Error Modal */}
      <ServerErrorModal
        isVisible={showServerErrorModal}
        onPressClose={() => setShowServerErrorModal(false)}
        onPressBackdrop={() => setShowServerErrorModal()}
        onPressPrimaryButton={() => {
          setShowServerErrorModal(false);
          handleSubmit(checkPassword);
        }}
        onPressSecondaryButton={() => Linking.openURL("tel:+97715970166")}
      />
      <ForgotPassword
        isVisible={showForgotPassword}
        onPressClose={() => setShowForgotPassword(false)}
        onPressBackdrop={() => setShowForgotPassword(false)}
        onChildClose={() => setShowForgotPassword(false)}
        onPressBack={() => setShowForgotPassword(false)}
      />
    </>
  );
};
export { ChangePassword };
