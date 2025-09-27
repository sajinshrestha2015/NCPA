import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { pin } from "../assets";
import { isNumber, isEmpty } from "lodash";

import styles from "./HospitalResultCardStyles";
import { fontSizes } from "@metlife-one/assets";

/**
 * @function HospitalResultCard design used to cards for the result of hospitals details.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const HospitalResultCard = ({
  customContainerStyle = {},
  hospitalName = "Tribhuvan University Teaching Hospital (TUTH)",
  location = "Maharajgunj Rd, Kathmandu 44600, Nepal",
  distance = 10,
  onPress,
  selected = false,
  onViewMapPress,
  price = false,
  deliveryCharge = false,
  mapEnabled = true,
  ...props
}) => {
  const [onpressCard, setOnpressCard] = useState(selected);

  useEffect(() => {
    setOnpressCard(selected);
  }, [selected]);

  return (
    <TouchableOpacity
      // onPressIn={() => setOnpressCard(true)}
      activeOpacity={0.6}
      onPress={onPress}
      style={[
        styles.cardView,

        {
          borderWidth: onpressCard ? 1.8 : 0,
          backgroundColor: onpressCard ? "#F4FBFF" : "#FFFFFF",
        },

        customContainerStyle,
      ]}
      {...props}
    >
      <View style={styles.cardView1}>
        <View style={styles.hospitalNameView}>
          <Text style={styles.hospitalNameTxt}>{hospitalName}</Text>
        </View>

        {isNumber(distance) && (
          <View style={styles.distanceView}>
            <Image resizeMode="contain" source={pin} style={styles.pinIcon} />
            <Text style={styles.distanceTxt}>{distance}km</Text>
          </View>
        )}
      </View>

      <Text style={styles.locationTxt}>{location}</Text>

      {mapEnabled && (
        <View style={styles.viewMapContainer}>
          <TouchableOpacity
            testID="hospitalResultCard-viewmap-btn"
            accessibilityLabel="hospitalResultCard-viewmap-btn"
            style={styles.mapView}
            onPress={onViewMapPress}
          >
            <Text style={styles.mapTxt}>View map</Text>
          </TouchableOpacity>
        </View>
      )}
      {!isEmpty(price) && (
        <View style={styles.viewMapContainer}>
          {!isEmpty(price) && (
            <Text style={styles.priceTxt}>
              <Text
                style={[
                  styles.priceTxt,
                  { fontWeight: "500", fontSize: fontSizes.labels },
                ]}
              >
                Rs.{" "}
              </Text>
              {parseFloat(price).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          )}
          {!isEmpty(deliveryCharge) && (
            <Text style={styles.deliveryChargeTxt}>
              (+ Rs. {parseFloat(deliveryCharge).toLocaleString()} Collection
              fee)
            </Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

HospitalResultCard.propTypes = {
  customContainerStyle: PropTypes.object,
  hospitalName: PropTypes.string,
  distance: PropTypes.any,
  location: PropTypes.string,
  onPress: PropTypes.func,
  selected: PropTypes.bool,
  onViewMapPress: PropTypes.func,
};

export default HospitalResultCard;
