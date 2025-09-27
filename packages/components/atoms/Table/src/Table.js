import React, { useState } from "react";
import {
  Text,
  TextInput,
  View,
} from "react-native";
import styles from "./Table.styles";

const Table = ({ value, tableMode }) => {

  return (
    <View style={[styles.container]}>
      {value.map((item, index) => {
        return (
          <View key={index} style={[tableMode == "stacking" ?  styles.stackContainer : (tableMode == "sideAlign" ? styles.rowContainerSideAlign : styles.rowContainer)]}>
            <Text style={[tableMode == "stacking" ? styles.title : styles.titleLeft]}>{item.title}</Text>
            <Text style={[tableMode == "stacking" ? styles.value : (tableMode == "sideAlign" ? styles.valueRight : styles.valueLeft)]}>{item.value}</Text>
          </View>)
      })}
    </View>
  );
};

Table.defaultProps = {
  tableMode: "na",
  value: [{}],
};

export default Table;
