import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import imagesPath from "../constants/imagesPath";
import { CustomModal } from "@metlife-one/custommodal";
import styles from "./CustomDropdown.style";

const CustomDropdown = ({
  label = "",
  modalTitle = label,
  data = [],
  type,
  errMsg = "",
  onSelect = value => {},
  ...props
}) => {
  const [showOption, setShowOption] = useState(false);
  const [value, setValue] = useState("");
  const [isSelected, setIsSelected] = useState(null);

  const onSelectedItem = val => {
    setShowOption(false);
    setValue(val);
    setIsSelected(val);
    onSelect(val);
  };

  const clickHandler = () => {
    setShowOption(!showOption);
  };

  const renderDropdownList = options => {
    return (
      <CustomModal
        showModal={showOption}
        clickHandler={clickHandler}
        showBackArrow={false}
        modalTitle={modalTitle}
        type={type}
      >
        <ScrollView style={{ marginTop: -5 }}>
          {options?.map(item => {
            return (
              <View key={item} style={styles.rowItemContainer}>
                <TouchableOpacity
                  onPress={() => onSelectedItem(item)}
                  style={[styles.rowItem]}
                >
                  <Text
                    style={[
                      styles.itemText,
                      isSelected === item && styles.itemTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>
      </CustomModal>
    );
  };

  return (
    <>
      <View
        style={[
          styles.BorderLine,
          errMsg && value.length <= 0 && styles.BorderLineError,
        ]}
      >
        <TouchableOpacity
          testID={"myDropdown"}
          accessibilityLabel={"myDropdown"}
          style={styles.DropdownStyle}
          activeOpacity={0.8}
          onPress={() => setShowOption(!showOption)}
        >
          <Text style={styles.placeHolder}>{isSelected ? value : label}</Text>
          <Image
            style={{ transform: [{ rotate: showOption ? "180deg" : "0deg" }] }}
            source={imagesPath.icDropDown}
          />
        </TouchableOpacity>
        {showOption && renderDropdownList(data)}
      </View>
      {errMsg && <Text style={styles.errorMessage}>{errMsg}</Text>}
    </>
  );
};
export default CustomDropdown;
