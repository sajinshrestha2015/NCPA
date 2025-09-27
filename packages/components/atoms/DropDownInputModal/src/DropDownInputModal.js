import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, FlatList } from "react-native";
import PropTypes from "prop-types";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";

import * as assets from "@metlife-one/assets";
import { RegionPopUp } from "@metlife-one/regionpopup";
import { Modal } from "@metlife-one/modal";

import { DropDown } from "../assets/icons";
import { styles } from "./DropDownInputModal.styles";

const DropdownInputModal = ({
  type = "region",
  label = "Text",
  data = [],
  value = "",
  onSelect,
  errMsg = "",
  disabled = false,
}) => {
  const [showOption, setShowOption] = useState(false);

  const onSelectedItem = (val) => {
    setShowOption(false);
    onSelect(val);
  };

  const clickHandler = () => {
    setShowOption(!showOption);
  };

  const getBorderBottomColor = () => {
    if (disabled) {
      return assets.darkgray;
    }

    if (errMsg) {
      return assets.secondaryBerrishColor;
    } else {
      return assets.activePrimaryDarkColor;
    }
  };

  const renderCustomDropDownModal = () => {
    return (
      <Modal
        isVisible={showOption}
        onPressClose={clickHandler}
        onPressBackdrop={clickHandler}
        customContainerStyle={{
          height: "auto",
          paddingBottom: wp(6),
        }}
        title={label}
      >
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: wp(4) }}
          data={data}
          keyExtractor={(index) => index.toString()}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              testID={`${label}-${index}`}
              accessibilityLabel={`${label}-${index}`}
              onPress={() => onSelectedItem(item)}
              style={styles.listView}
            >
              <Text
                style={value === item ? styles.listViewTitle : styles.listTxt}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </Modal>
    );
  };

  return (
    <>
      <View style={styles.container}>
        <View
          style={[
            styles.BorderLine,
            {
              borderBottomColor: getBorderBottomColor(),
            },
          ]}
        >
          <View style={{ paddingHorizontal: 5 }}>
            {value && <Text style={styles.focusedStyle}>{label}</Text>}

            <TouchableOpacity
              testID={"myDropdown"}
              accessibilityLabel={"myDropdown"}
              style={[styles.DropdownStyle]}
              activeOpacity={0.8}
              onPress={() => setShowOption(!showOption)}
              disabled={disabled}
            >
              <View style={styles.input}>
                {value ? (
                  <Text
                    style={[
                      styles.textStyle,
                      {
                        color: disabled
                          ? assets.neutralDarkestColor
                          : assets.textDarkColor,
                      },
                    ]}
                  >
                    {value?.split("-").join(" ") || value || ""}
                  </Text>
                ) : (
                  <Text style={styles.placeHolder}>{label}</Text>
                )}
              </View>

              <Image
                style={{
                  transform: [{ rotate: showOption ? "180deg" : "0deg" }],
                  height: 26,
                  width: 26,
                  tintColor: disabled
                    ? assets.neutralDarkestColor
                    : assets.textDarkColor,
                }}
                source={DropDown}
              />
            </TouchableOpacity>
          </View>
        </View>

        {errMsg && <Text style={styles.error}>{errMsg}</Text>}
      </View>

      {type === "region" ? (
        <RegionPopUp
          modalTitle="City"
          showModal={showOption}
          location={false}
          allRegion={false}
          data={data}
          clickHandler={clickHandler}
          onChangeRegion={(region) => {
            onSelectedItem(region);
          }}
          selected={value === "Current Location" ? true : { name: value }}
        />
      ) : (
        renderCustomDropDownModal()
      )}
    </>
  );
};

DropdownInputModal.propTypes = {
  label: PropTypes.string,
  data: PropTypes.array,
  value: PropTypes.string,
  onSelect: PropTypes.func,
  disabled: PropTypes.bool,
  errMsg: PropTypes.string,
  type: PropTypes.string,
};

export default DropdownInputModal;
