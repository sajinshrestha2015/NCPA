import React, { useState } from "react";
import {
  Dimensions,
  Linking,
  StyleSheet,
  Text,
  Image,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Input } from "@metlife-one/input";
import { TermsAndCondition } from "@metlife-one/termsandcondition";
import { MetLifeButton } from "@metlife-one/button";
import { Modal } from "@metlife-one/modal";
import { alert, questionMark } from "../../../../assets/icons";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";

const { width, height } = Dimensions.get("window");

export const UpdateMobileNumber = ({ onChildClose }) => {
  const navigation = useNavigation();
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [isError, setIsError] = useState(false);
  return (
    <>
      <View style={styles.container}>
        {/* Title Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Update Mobile Number</Text>
        </View>

        {/* Notification */}
        <View style={styles.notificationContainer}>
          <View style={{ flexDirection: "row" }}>
            <Image style={styles.notificationIcon} source={alert} />
            <Text style={styles.notificationText}>
              We will contact you within{" "}
              <Text style={styles.notificationTextLink}>1 business day</Text>{" "}
              upon receiving your request.
            </Text>
          </View>
        </View>

        {/* Input Section */}
        <View style={{ marginTop: 20 }}>
          <Input
            keyboardType="number-pad"
            label="Policy Number"
            icon={questionMark}
            onPressIcon={() => setShowInfoModal(true)}
          />
          <Input
            style={{ marginTop: 15 }}
            keyboardType="phone-pad"
            label="New Mobile Number"
          />
        </View>

        {/* Footer Section */}
        <View style={styles.footerContainer}>
          <TermsAndCondition />
          <MetLifeButton
            style={{ marginTop: 30 }}
            isFullWidth
            text="Submit"
            onPress={() => {
              onChildClose();
              navigation.navigate("UpdateMobileNumberSuccess");
            }}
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
        isVisible={isError}
        onPressClose={() => setIsError(false)}
        onPressBackdrop={() => setIsError(false)}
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
  notificationContainer: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    backgroundColor: COLORS.lightgray,
  },
  notificationIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.blue2,
    marginRight: 10,
    marginTop: 2,
  },
  notificationText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.darkestgray,
    flex: 1,
  },
  notificationTextLink: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.darkestgray,
  },
});
