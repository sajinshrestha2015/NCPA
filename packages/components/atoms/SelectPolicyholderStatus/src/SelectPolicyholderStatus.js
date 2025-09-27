import { Text, View, Image, Dimensions, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";

import styles from "./SelectPolicyholderStatusStyle";

/**
 * @function SelectPolicyholderStatus design used  to select multiply policy holder status.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const SelectPolicyholderStatus = ({
  number = "1",
  description = "I have has a change in the place of residence/nature of business/financial status/occupation/hobbies in the last Xmonths.",
  RadioInfo = [],
  selected,
  onPressRadioButton = () => {},
  //   isSelected = false,
  //   updateSelectedValue,
}) => {
  // const [isSelected, setIsSelected] = useState(false);

  return (
    <>
      <View style={styles.container}>
        <View style={styles.wrap}>
          <View style={styles.row}>
            <Text style={styles.styleTxtNum}>{number}.</Text>
            <View style={styles.flex}>
              <Text style={styles.styleTxt}>{description}</Text>
            </View>
          </View>

          {/* <View
            style={{
              flexDirection: "row",
              marginLeft: wp(5),
              marginTop: hp(2),
            }}
          >
            {RadioInfo.map((val) => (
              <View style={styles.viewStyle}>
                <TouchableOpacity
                  onPress={() => updateSelectedValue(val)}
                  style={styles.circle}
                >
                  {isSelected === val && <View style={styles.innerCircle} />}
                </TouchableOpacity>

                <Text style={styles.contText} numberOfLines={1}>
                  {val}
                </Text>
              </View>
            ))}
          </View> */}

          <View style={styles.radioRow}>
            {["Yes", "No"].map((val) => (
              <View style={styles.viewStyle}>
                <TouchableOpacity
                  onPress={() => {
                    onPressRadioButton(val);
                  }}
                  style={styles.circle}
                >
                  {selected == val && <View style={styles.innerCircle} />}
                </TouchableOpacity>

                <Text style={styles.contText} numberOfLines={1}>
                  {val}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </>
  );
};

export default SelectPolicyholderStatus;
