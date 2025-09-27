import React, { useState, useEffect } from "react";
import {
  Dimensions,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import axios from "axios";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@metlife-one/input";
import { MetLifeButton } from "@metlife-one/button";
import { Modal } from "@metlife-one/modal";
import { CustomLoader } from "../../../components/CustomLoader";
import { questionMark } from "../../../../assets/icons";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { API_URL_FORGOTPASSWORD_VERIFY } from "../../../utils";
import { ServerErrorModal } from "@metlife-one/servererrormodal";

const { width, height } = Dimensions.get("window");

export const EnterPolicyNumber = ({
  onVerifyPolicySuccess = ({
    isCustomer = true,
    mobileNumber = "",
    policyNumber = "",
    transtactionID = "",
  }) => {},
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    shouldFocusError: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showServerErrorModal, setShowServerErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [errorCount, setErrorCount] = useState(0);

  const onVerify = async (data) => {
    const { policyNumber } = data;
    if (errorCount <= 3) {
      setIsLoading(true);
      try {
        const res = await axios.post(API_URL_FORGOTPASSWORD_VERIFY, {
          isCustomer: true,
          policyNumber,
        });
        if (res.status === 200) {
          setIsLoading(false);
          setErrorCount(0);
          setErrorMessage(null);
          onVerifyPolicySuccess({ ...res.data.data, policyNumber });
        }
      } catch (error) {
        if (error.status === 400) {
          setIsLoading(false);
          setErrorMessage(
            "The mobile number you entered is invalid. Please try again."
          );
          setErrorCount(() => errorCount + 1);
        } else {
          setIsLoading(false);
          setShowServerErrorModal(true);
        }
      }
    } else {
      setShowErrorModal(true);
    }
  };

  useEffect(() => {
    if (errorCount > 3) {
      setShowErrorModal(true);
    }
  }, [errorCount]);

  return (
    <>
      <View style={styles.container}>
        {isLoading && <CustomLoader />}
        {/* Title Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Enter Your Policy Number</Text>
          <Text style={styles.subtitle}>
            We’ll send a verification code to the registered mobile number
            linked to the policy number entered.
          </Text>
        </View>

        {/* Input Section */}
        <View>
          <Controller
            name="policyNumber"
            control={control}
            rules={{
              required: {
                value: true,
                message: "This field is required",
              },
            }}
            render={({ field: { ref, value, onChange } }) => (
              <Input
                ref={ref}
                value={value}
                keyboardType="default"
                label="Policy Number"
                icon={questionMark}
                isError={errors.policyNumber || errorMessage ? true : false}
                errorMessage={errors.policyNumber?.message || errorMessage}
                onPressIcon={() => setShowInfoModal(true)}
                onChangeText={onChange}
              />
            )}
          />
          {/* Moved to MVP2 */}
          {/* <TouchableOpacity style={styles.updateButton}>
            <Text style={styles.updateButtonText}>Update Mobile Number</Text>
          </TouchableOpacity> */}
        </View>

        {/* Footer Section */}
        <View style={styles.footerContainer}>
          <MetLifeButton
            style={{ marginTop: 30 }}
            isFullWidth
            text="Request Verification Code"
            onPress={handleSubmit(onVerify)}
          />
        </View>
      </View>

      {/* Where Can I Find My Policy Modal */}
      <Modal
        height={"100%"}
        isVisible={showInfoModal}
        onPressClose={() => setShowInfoModal(false)}
        onPressBackdrop={() => setShowInfoModal(false)}
      >
        <View style={styles.modalInfoContainer}>
          <View>
            <Text style={styles.modalTitle}>
              Where can I find my Policy Number?
            </Text>
            <Text style={styles.modalSubtitle}>
              {`You may find your policy number in the official policy document provided by MetLife in hard copy or electronic form.\n\nAlternatively, you may call our Customer Support to inquire about your policy number.`}
            </Text>
          </View>
          <View>
            <MetLifeButton
              isFullWidth
              variant="primary"
              text="Call Customer Support"
              onPress={() => Linking.openURL("tel:+97715970166")}
            />
            <MetLifeButton
              style={{ marginTop: 10 }}
              isFullWidth
              variant="secondary"
              text="Close"
              onPress={() => setShowInfoModal(false)}
            />
          </View>
        </View>
      </Modal>
      {/* Error Modal */}
      <Modal
        isVisible={showErrorModal}
        onPressClose={() => setShowErrorModal(false)}
        onPressBackdrop={() => setShowErrorModal(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>
            You have entered the incorrect policy number several times.
          </Text>
          <Text style={styles.modalSubtitle}>
            Please contact Customer Support to confirm your policy number.
          </Text>
          <MetLifeButton
            isFullWidth
            text="Call Customer Support"
            onPress={() => Linking.openURL("tel:+97715970166")}
          />
        </View>
      </Modal>
      {/* Server Error Modal */}
      <ServerErrorModal
        isVisible={showServerErrorModal}
        onPressClose={() => setShowServerErrorModal(false)}
        onPressBackdrop={() => setShowServerErrorModal()}
        onPressPrimaryButton={() => {
          setShowServerErrorModal(false);
          handleSubmit(onVerify);
        }}
        onPressSecondaryButton={() => Linking.openURL("tel:+97715970166")}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    height: height - 120,
    paddingHorizontal: 16,
  },
  textContainer: {
    marginTop: 100,
    marginBottom: 20,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    letterSpacing: -0.25,
    color: COLORS.darkestgray,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    textAlign: "center",
    marginTop: 10,
  },
  updateButton: {
    marginTop: 20,
  },
  updateButtonText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.blue2,
  },
  footerContainer: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: 35,
  },
  modalContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 35,
  },
  modalTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 20,
  },
  modalSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginBottom: 30,
  },
  modalInfoContainer: {
    height: height - 120,
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 35,
  },
});
