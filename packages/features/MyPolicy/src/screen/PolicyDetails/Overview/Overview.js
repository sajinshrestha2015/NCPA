import React from "react";
import { Text, View } from "react-native";
import styles from "./Overview.style";

const Overview = ({ navigation, overviewData, productType }) => {
  let hideInsured = (productType) => {
    if (
      productType.includes("Subhabishya Beema Aajeevan Aaya") ||
      productType.includes("Life Shield") ||
      productType.includes("Life Care")
    ) {
      return true;
    }
  };

  let hidePolicyHolder = (productType) => {
    if (productType.includes("DPS")) {
      return true;
    }
  };
  return (
    <View style={[styles.container]}>
      <Text style={[styles.title]}>Policy Details</Text>
      <View style={[styles.bodyContainer]}>
        <View style={[styles.dataRow, styles.bottomLine, styles.topLine]}>
          <Text style={[styles.label]}>{`Coverage \nAmount`}</Text>
          <Text style={[styles.value]}>
            {overviewData?.coverageAmount?.currency}{" "}
            {overviewData?.coverageAmount?.amount}
          </Text>
        </View>
        <View style={[styles.dataRow, styles.bottomLine]}>
          <Text style={[styles.label]}>Policy Term</Text>
          <Text style={[styles.value]}>{overviewData?.term + ` years`}</Text>
        </View>
        <View style={[styles.dataRow]}>
          <Text style={[styles.label]}>{`Mode  of \nPremium \nPayment`}</Text>
          <Text style={[styles.value]}>{overviewData?.premiumPaymentMode}</Text>
        </View>
        <View style={[styles.dataRow]}>
          <Text style={[styles.label]}>{"Payment\n Method"}</Text>
          <Text style={[styles.value]}>{overviewData?.paymentMethod}</Text>
        </View>
      </View>
      {hidePolicyHolder(productType) === true || (
        overviewData?.policyHolderDetails?.name === overviewData?.insuredDetails?.name
        && 
        overviewData?.policyHolderDetails?.dob === overviewData?.insuredDetails?.dob) ? null:(
        <View>
          <Text style={[styles.title]}>Policyholder’s Details</Text>
          <View style={[styles.bodyContainer]}>
            <View style={[styles.dataRow, styles.bottomLine, styles.topLine]}>
              <Text style={[styles.label]}>{`Policyholder’s \nName`}</Text>
              <Text style={[styles.value]}>
                {overviewData?.policyHolderDetails?.name}
              </Text>
            </View>
            <View style={[styles.dataRow]}>
              <Text
                style={[styles.label]}
              >{`Policyholder’s \nDate of Birth`}</Text>
              <Text style={[styles.value]}>
                {overviewData?.policyHolderDetails?.dob}
              </Text>
            </View>
          </View>
        </View>
      )}

      {hideInsured(productType) === true ? null : (
        <View>
          <Text style={[styles.title]}>Insured’s Details</Text>
          <View style={[styles.bodyContainer]}>
            <View style={[styles.dataRow, styles.bottomLine, styles.topLine]}>
              <Text style={[styles.label]}>{`Insured’s\nName`}</Text>
              <Text style={[styles.value]}>
                {overviewData?.insuredDetails?.name}
              </Text>
            </View>
            <View style={[styles.dataRow]}>
              <Text style={[styles.label]}>{`Insured’s \nDate of Birth`}</Text>
              <Text style={[styles.value]}>
                {overviewData?.insuredDetails?.dob}
              </Text>
            </View>
          </View>
        </View>
      )}
      <View>
        <Text style={[styles.title]}>Maturity</Text>
        <View style={[styles.bodyContainer]}>
          <View style={[styles.dataRow, styles.topLine]}>
            <Text style={[styles.label]}>{`Maturity \nDate`}</Text>
            <Text style={[styles.value]}>{overviewData?.maturityDate}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export { Overview };
