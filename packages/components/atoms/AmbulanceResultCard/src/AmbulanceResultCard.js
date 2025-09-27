import React from "react";
import PropTypes from "prop-types";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  Linking,
} from "react-native";
import { isEmpty, isNumber } from "lodash";
import { Location, Group35439 } from "../assets";

import styles from "./AmbulanceResultCard.styles";

/**
 * @function AmbulanceResultCard design used to cards for the result of ambulance service.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const AmbulanceResultCard = ({
  customContainerStyle = {},
  hospitalName = "Jhapa Ambulance Association",
  distance = undefined,
  location = "Nepal",
  helplineList = ["9856446754", "9856446754"],
  ...props
}) => {
  return (
    <View {...props} style={[styles.detailCard, customContainerStyle]}>
      <View style={styles.detailCard1}>
        <View style={styles.detailCard2}>
          <Text style={styles.nameH}>{hospitalName}</Text>
        </View>
        {!isEmpty(distance) && (
          <View style={styles.distanceCard}>
            <Image
              resizeMode="contain"
              source={Group35439}
              style={styles.pinIcon}
            />
            <Text style={styles.distanceTxt}>
              {parseFloat(distance).toFixed(1)} km
            </Text>
          </View>
        )}
      </View>

      <View style={styles.locationCard}>
        <Image resizeMode="contain" source={Location} style={styles.pinIcon1} />
        <Text style={styles.locationTxt}>{location}</Text>
      </View>
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        data={helplineList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => {
              Linking.openURL("tel: " + item);
            }}
            style={styles.ambView}
          >
            <Text style={styles.ambTxt}>Ambulance Helpline ({index + 1})</Text>
            <Text style={styles.numberTxt}>{item}</Text>
          </TouchableOpacity>
        )}
      />
      <View style={styles.borderBottomLine} />
    </View>
  );
};

AmbulanceResultCard.propTypes = {
  customContainerStyle: PropTypes.object,
  hospitalName: PropTypes.string,
  distance: PropTypes.any,
  location: PropTypes.string,
  helplineList: PropTypes.array,
};

export default AmbulanceResultCard;
