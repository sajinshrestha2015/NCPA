import React, { useState, useEffect, useContext } from "react";
import { Text, View } from "react-native";
import styles from "./BeneficiaryDetails.style";

const BeneficiaryDetails = ({ navigation, beneficiaryData }) => {
  return beneficiaryData != null && beneficiaryData.length > 0 ? (
    <View style={[styles.container]}>
      {beneficiaryData?.map((item, index) => {
        return (
          <View key={index}>
            <View style={[styles.dataRow]}>
              <View style={styles.topviewstyle}>
                <Text style={[styles.label]}>Beneficiary{"\n"}Name</Text>
                <Text style={[styles.value2]}>
                  {item?.name == "" ? "-" : item?.name}
                </Text>
              </View>
            </View>
            <View style={[styles.dataRow]}>
              <Text style={[styles.label]}>Relationship</Text>
              <Text style={[styles.value2]}>
                {item?.relation == "" ? "-" : item?.relation}
              </Text>
            </View>
            <View style={[styles.dataRow]}>
              <Text style={[styles.label]}>Allocation (%)</Text>
              <Text style={[styles.value2]}>
                {item?.allocation == "" ? "-" : item?.allocation}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  ) : (
    <View style={[styles.container]}>
      <View>
        <View style={[styles.dataRow]}>
          <View style={styles.topviewstyle}>
            <Text style={[styles.label]}>Beneficiary{"\n"}Name</Text>
            <Text style={[styles.value2]}>-</Text>
          </View>
        </View>
        <View style={[styles.dataRow]}>
          <Text style={[styles.label]}>Relationship</Text>
          <Text style={[styles.value2]}>-</Text>
        </View>
        <View style={[styles.dataRow]}>
          <Text style={[styles.label]}>Allocation (%)</Text>
          <Text style={[styles.value2]}>-</Text>
        </View>
      </View>
    </View>
  );
};

export { BeneficiaryDetails };
