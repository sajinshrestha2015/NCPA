import React from "react";
import { Text, View, TouchableOpacity, Image } from "react-native";
import PropTypes from "prop-types";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { visa, ips, ebanking, mobilebanking, sct } from "../assets";
import styles from "./SelectPaymentMethodStyle";
import * as assets from "@metlife-one/assets";

/**
 * @function SelectPaymentMethod design used  to select preffered payment methods.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const SelectPaymentMethod = ({
  customContainerStyle = {},
  PayMethod = "Payment Method",
  icon = visa,
  onSelectRadio,
  selected = false,
  styleIcon = {},
  subTitle = "",
  slug = "",
}) => {
  const paymentgateways = [
    {
      name: "Khalti Wallet",
      image: icon,
    },
    {
      name: "E-Banking",
      image: ebanking,
    },
    {
      name: "Mobile Banking",
      image: mobilebanking,
    },
    {
      name: "SCT",
      image: sct,
    },
    {
      name: "Connect IPS",
      image: ips,
    },
  ];

  return (
    <View>
      {slug != "khalti" ? (
        <TouchableOpacity
          testID="accordianSubList-radio-btn"
          accessibilityLabel="accordianSubList-radio-btn"
          onPress={() => {
            onSelectRadio(!selected);
          }}
          style={[
            {
              borderBottomWidth: 1,
              borderColor: "#00000029",
            },
            styles.container,
            { customContainerStyle },
          ]}
        >
          <View style={styles.row}>
            <View style={styles.radioButton}>
              {selected && <View style={styles.radioButton1} />}
            </View>
            <View style={{ flexDirection: "column" }}>
              <Text style={styles.titleTxt}>{PayMethod}</Text>
            </View>
          </View>

          <Image
            resizeMode="contain"
            source={icon}
            style={[styles.styleIcon, { ...styleIcon }]}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          testID="accordianSubList-radio-btn"
          accessibilityLabel="accordianSubList-radio-btn"
          onPress={() => {
            onSelectRadio(!selected);
          }}
        >
          <View
            style={[
              {
                borderBottomWidth: 1,
                borderColor: "#00000029",
              },
              { customContainerStyle },
            ]}
          >
            <View style={[styles.container, styles.row]}>
              <View style={styles.radioButton}>
                {selected && <View style={styles.radioButton1} />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.titleTxt}>{PayMethod}</Text>
              </View>
            </View>
            <View style={{ paddingLeft: wp(4), paddingBottom: wp(4) }}>
              {paymentgateways.map((v, index) => {
                return (
                  <View
                    key={index}
                    style={{
                      marginLeft: wp(3.3),
                      padding: wp(2),
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: assets.fontFamily.NotoSans.Regular,
                        fontSize: assets.fontSizes.h4,
                        color: assets.textDarkColor,
                      }}
                    >
                      {v.name}
                    </Text>

                    <Image
                      resizeMode="contain"
                      source={v.image}
                      style={[styles.styleIcon, { ...styleIcon }]}
                    />
                  </View>
                );
              })}
            </View>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};
SelectPaymentMethod.propTypes = {
  customContainerStyle: PropTypes.object,
  PayMethod: PropTypes.string,
  icon: PropTypes.any,
  onSelectRadio: PropTypes.any,
  styleIcon: PropTypes.object,
};

export default SelectPaymentMethod;
