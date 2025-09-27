import React, { useState, useEffect, useContext } from "react";
import { Text, View } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import styles from "./CoverageBenefitsDetails.style";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { useModal } from "@metlife-apac/react-hooks";
import { myPolicyInsuranceData } from "../../../../utils/myPolicyInsuranceData";

const CoverageBenefitsDetails = ({ navigation, coverageData, productType }) => {
  const insurancePlansResult = myPolicyInsuranceData.find((item) =>
    productType.includes(item.name)
  );

  var url = insurancePlansResult ? insurancePlansResult.link : "";

  const [isModelVisible, setShowModalVisible] = useState(false);
  const benefitScheduleHandler = () => {
    setShowModalVisible(!isModelVisible);
  };
  const coverageDetails = coverageData?.sort(function (a, b) {
    return a.id - b.id;
  });
  return (
    <View style={[styles.container]}>
      {coverageDetails?.map((coverage, index) => {
        if (coverage?.coverageAmountAltText) {
          return (
            <View key={index}>
              <Text style={[styles.title]}>
                {coverage?.name}
              </Text>
              <View style={[styles.dataRow, styles.topLine]}>
                <Text style={[styles.value2]}>
                  { coverage?.coverageAmountAltText }
                </Text>
              </View>
            </View>
          );
        }
        else {
          return (
            <View key={index}>
              <Text style={[styles.title]}>
                {coverage?.name}
              </Text>
              <View style={[styles.dataRow, styles.topLine]}>
                <Text style={[styles.label]}>Amount</Text>
                <Text style={[styles.value2]}>
                  { 
                    coverage?.coverageAmount?.currency + " " +
                    coverage?.coverageAmount?.amount
                  }
                </Text>
              </View>
            </View>
          );
        }
      })}
      <View style={{ paddingTop: 15 }}>
        <MetLifeButton
          variant="secondary"
          isFullWidth
          text="View Benefits Schedule"
          onPress={benefitScheduleHandler}
        />
      </View>
      <ModalWithWebview
        isVisible={isModelVisible}
        title={null}
        hyperlink={url}
        onPressClose={benefitScheduleHandler}
        onPressBackdrop={benefitScheduleHandler}
      />
    </View>
  );
};
export { CoverageBenefitsDetails };
