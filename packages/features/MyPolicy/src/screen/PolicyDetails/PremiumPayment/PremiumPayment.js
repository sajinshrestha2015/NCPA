import React, { useState, useEffect, useContext } from "react";
import { Text, View } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import styles from "./PremiumPayment.style";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { useModal } from "@metlife-apac/react-hooks";

const link = "https://epay.metlife.com.np/";

const PremiumPayment = ({
  navigation,
  paymentData,
  userID,
  policyNum,
  isPaymentAllow,
}) => {
  const [isModelVisible, setShowModalVisible] = useState(false);
  const { toggle } = useModal();
  const payPremiumHandler = () => {
    setShowModalVisible(!isModelVisible);
  };
  return (
    <View style={[styles.container]}>
      {/* <View style={[styles.paynowBox]}>
                <Image source={require("../../../../assets/icon/symbol.png")} style={[styles.icon]} />
                <View style={[styles.text]}>
                    <Text style={[styles.normalText]}>Your Next premium payment (Rs. <Text style={[styles.boldText]}>2,000</Text>) due on <Text style={[styles.boldText]}>10 Oct 2022</Text></Text>
                    <Text style={[styles.link]}>Pay Now</Text>
                </View>
            </View> */}
      <Text style={[styles.title]}>Next Premium Payment</Text>
      <View style={[styles.bodyContainer]}>
        <View style={[styles.dataRow, styles.topLine]}>
          <Text style={[styles.label]}>Amount</Text>
          <Text style={[styles.value2]}>
            {paymentData?.nextPayment?.dueAmt?.currency}{" "}
            {paymentData?.nextPayment?.dueAmt?.amount}
          </Text>
        </View>
        <View style={[styles.dataRow]}>
          <Text style={[styles.label]}>Due Date</Text>
          <Text style={[styles.value2]}>
            {paymentData?.nextPayment?.dueDate}
          </Text>
        </View>
      </View>
      <Text style={[styles.title]}>Total Premium Paid to Date</Text>
      <View style={[styles.bodyContainer]}>
        <View style={[styles.dataRow, styles.topLine]}>
          <Text style={[styles.label]}>Amount</Text>
          <Text style={[styles.value2]}>
            {paymentData?.premiumToDate?.amount?.currency}{" "}
            {paymentData?.premiumToDate?.amount?.amount}
          </Text>
        </View>
        <View style={[styles.dataRow]}>
          <Text style={[styles.label]}>Installments</Text>
          <Text style={[styles.value2]}>
            {paymentData?.premiumToDate?.installment}
          </Text>
        </View>
        <View style={[styles.dataRow]}>
          <Text style={[styles.label]}>Policy Status</Text>
          <Text style={[styles.value2]}>
            {paymentData?.premiumToDate?.status}
          </Text>
        </View>
        <View style={[styles.dataRow]}>
          <Text style={[styles.label]}>{`Last \nPayment`}</Text>
          <Text style={[styles.value2]}>
            {paymentData?.premiumToDate?.lastPaymentDate}
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <MetLifeButton
          variant="secondary"
          isFullWidth
          text="Pay Premium"
          onPress={payPremiumHandler}
          isDisabled={!isPaymentAllow}
        />
        <MetLifeButton
          style={{ marginTop: 15 }}
          variant="secondary"
          isFullWidth
          text="View Payment History"
          onPress={() => {
            navigation.navigate("PaymentHistory", { policyNum, userID });
          }}
        />
      </View>
      <ModalWithWebview
        isVisible={isModelVisible}
        title={null}
        hyperlink={link}
        onPressClose={payPremiumHandler}
        onPressBackdrop={payPremiumHandler}
      />
    </View>
  );
};

export { PremiumPayment };
