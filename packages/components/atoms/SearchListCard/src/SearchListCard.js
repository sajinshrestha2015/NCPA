import { Text, View, FlatList, TouchableOpacity } from "react-native";
import React from "react";
import styles from "./SearchListCardStyles";

/**
 * @function SearchListCard design used  to show search items.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const SearchListCard = ({
  ambulanceName = "",
  title = "listTitle",
  onPress,
  ...props
}) => {
  const line = title;
  const search = ambulanceName;

  const lowerLine = line.toLowerCase();
  const lowerSearch = search.toLowerCase();
  const index = lowerLine.indexOf(lowerSearch);

  if (index !== -1) {
    return (
      <View style={styles.listView}>
        <TouchableOpacity style={styles.listTxt} onPress={onPress} {...props}>
          <Text style={styles.listInnerTxt}>
            {line.substring(0, index)}
            <Text style={{ fontWeight: "bold" }}>
              {line.substring(index, index + search.length)}
            </Text>
            {line.substring(index + search.length)}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  return <View style={styles.listView}></View>;
};

export default SearchListCard;
