import { Text, View, Image, Dimensions, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";

import styles from "./NotificationMsgCardStyle";

/**
 * @function NotificationMsgCard design used  to show notifications details.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const NotificationMsgCard = ({
  title = "Your application has been received",
  description = "Your application to reinstate policy has been received.",
  date = "10 Oct 2022",
  onPress = {},
  item = {},
}) => {
  return (
    <>
      <TouchableOpacity style={[styles.messageContainer]} onPress={onPress}>
        <View style={[styles.row]}>
          {/* <View style={[styles.redDot]} /> */}

          {!item.read && <View style={[styles.redDot]} />}
          {item.read && <View style={[styles.padding]} />}
          <View style={styles.txtView}>
            <Text style={[styles.messageTitleText]}>{title}</Text>

            <Text style={[styles.descText]}>{description}</Text>
            <Text style={[styles.dateText]}>{date}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};

export default NotificationMsgCard;
