import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { doctorF, doctorM } from "../assets";
import * as assets from "@metlife-one/assets";
import { isEmpty } from "lodash";
import styles from "./DoctorInfoCardStyle";
/**
 * @function DoctorInfoCard design used  to show doctor info in short.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const DoctorInfoCard = ({
  customContainerStyle = {},
  // cardStatus = "Last consulted",
  // statusBgColor = assets.secondaryPurplishColor,
  doctorName = "Dr Ng Chung Kei",
  specialities = "Internal Medicine",
  nmcNumber = false,
  hospital = false,
  fee = "3,000",
  onPress,
  onPressViewProfile,
  showStatusTxt = true,
  lastConsulted = true,
  previouslyConsulted = false,
  cardSelected = false,
  doctorImage = null,
  doctorGender = "male",
  withCampaign = false,
  discountedFee = "0",
  ...props
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      // onPressIn={() => setOnpressCard(!onpressCard)}
      onPress={onPress}
      style={[
        styles.cardView,
        {
          borderWidth: cardSelected ? 1.8 : 0,
          backgroundColor: cardSelected ? "#F4FBFF" : "#FAFAFA",
        },
        customContainerStyle,
      ]}
      {...props}
    >
      <View style={styles.styleRow}>
        <View>
          {showStatusTxt && (
            <View style={styles.styleRow1}>
              <View
                style={[
                  styles.statusView,
                  {
                    backgroundColor: lastConsulted
                      ? assets.secondaryPurplishColor
                      : assets.secondaryTealishColor,
                  },
                ]}
              >
                <Text style={styles.statusTxt}>
                  {lastConsulted ? "Last consulted" : "Previously consulted"}
                </Text>
              </View>
            </View>
          )}
          <View style={styles.styleView}>
            <Text style={styles.docName}>{doctorName}</Text>
            <Text style={styles.docSpec}>{specialities}</Text>
            {!isEmpty(nmcNumber) && (
              <Text style={styles.nmcTxt}>Nmc No : {nmcNumber}</Text>
            )}
            {!isEmpty(hospital) && (
              <Text style={styles.nmcTxt}>{hospital}</Text>
            )}

            <View>
              <Text style={styles.feeTxt}>
                Rs.
                <Text style={styles.fee}>
                  {""} {withCampaign && `${discountedFee} `}
                  <Text style={withCampaign && styles.withCampaignFeeTxt}>
                    {withCampaign && "Rs. "}
                    {fee}
                  </Text>
                </Text>
              </Text>

              <Text style={styles.nmcTxt}>(Per consultation)</Text>
            </View>
          </View>
        </View>
        <View style={styles.styleRow2}>
          {doctorImage !== null ? (
            <Image source={{ uri: doctorImage }} style={styles.circleImg} />
          ) : (
            <Image
              source={doctorGender === "female" ? doctorF : doctorM}
              style={styles.circleImg}
            />
          )}

          <TouchableOpacity
            testID="doctor-card-view-profile"
            onPress={onPressViewProfile}
          >
            <Text style={styles.styleTxt}>View profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

DoctorInfoCard.propTypes = {
  customContainerStyle: PropTypes.object,
  // cardStatus: PropTypes.string,
  // statusBgColor: PropTypes.string,
  doctorName: PropTypes.string,
  specialities: PropTypes.string,
  nmcNumber: PropTypes.any,
  fee: PropTypes.any,
  onPress: PropTypes.func,
  lastConsulted: PropTypes.bool,
  previouslyConsulted: PropTypes.bool,
  doctorImage: PropTypes.any,
  doctorGender: PropTypes.string,
  onPressViewProfile: PropTypes.func,
  showStatusTxt: PropTypes.bool,
  cardSelected: PropTypes.bool,
  withCampaign: PropTypes.bool,
  discountedFee: PropTypes.any,
};

export default DoctorInfoCard;
