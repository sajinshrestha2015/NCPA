import React, { useState, forwardRef } from "react";
import {
  FlatList,
  Image,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import PropTypes from "prop-types";
import { Modal } from "@metlife-one/modal";
import { COLORS } from "@metlife-one/colors/src";
import { dropdown } from "../../assets";
import { styles } from "./InputDropdownModal.styles";

/**
 * @type React.ForwardRefRenderFunction<React.FunctionComponent, InputDropdownModalPropTypes>
 */

const inputdropdownmodal = (
  {
    height,
    value = {
      label: null,
      value: null,
    },
    style = {},
    type = "",
    icon,
    data = [{ label: "Option 1", value: "option1" }],
    customContent,
    label = "Label",
    description = "",
    errorMessage = "",
    isError = false,
    isDisabled = false,
    onChangeOption = (option = { label: "", value: "" }) => {},
    onChange = (value) => {},
    ...props
  },
  ref
) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <View style={style}>
        <View
          style={[
            styles.container,
            isError && styles.containerError,
            isDisabled && styles.containerDisabled,
          ]}
        >
          <Text
            style={[styles.labelDefault, value.value && styles.labelScaled]}
          >
            {label}
          </Text>
          <Pressable
            style={styles.wrapper}
            disabled={isDisabled}
            onPress={() => setIsModalOpen(true)}
          >
            <TextInput
              {...props}
              ref={ref}
              value={value.label}
              style={styles.input}
              cursorColor={COLORS.darkestgray}
              editable={false}
              pointerEvents="none"
            />
            <Image
              style={[
                styles.icon,
                { transform: [{ rotate: isModalOpen ? "180deg" : "0deg" }] },
                isDisabled && styles.iconDisabled,
              ]}
              source={icon ? icon : dropdown}
            />
          </Pressable>
        </View>
        <View>
          {isError && errorMessage && (
            <Text style={styles.errorText}>{errorMessage}</Text>
          )}
          {description && (
            <Text style={styles.descriptionText}>{description}</Text>
          )}
        </View>
      </View>

      {/* Modal */}
      <Modal
        isVisible={isModalOpen}
        height={height}
        title={label}
        showCloseButton={true}
        onPressClose={() => setIsModalOpen(false)}
        onPressBackdrop={() => setIsModalOpen(false)}
      >
        {customContent && <View>{customContent}</View>}
        {data?.length > 0 && (
          <FlatList
            style={{
              paddingHorizontal: 16,
              marginBottom: Platform.OS === "android" ? 35 : 55,
            }}
            showsVerticalScrollIndicator={false}
            bounces={false}
            ItemSeparatorComponent={() => <View style={styles.divider} />}
            ListHeaderComponent={() => <View style={{ marginTop: 20 }} />}
            ListFooterComponent={() => <View style={styles.divider} />}
            keyExtractor={(item) => item.value}
            data={data}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  onChangeOption(item);
                  onChange(item.value);
                  setIsModalOpen(false);
                }}
              >
                <Text
                  style={[
                    styles.optionText,
                    value.value === item.value && styles.optionTextSelected,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
      </Modal>
    </>
  );
};

export const InputDropdownModal = forwardRef(inputdropdownmodal);

const InputDropdownModalPropTypes = {
  height: PropTypes.any,
  value: PropTypes.object,
  style: PropTypes.object,
  type: PropTypes.string,
  icon: PropTypes.any,
  data: PropTypes.arrayOf(PropTypes.object),
  customContent: PropTypes.node,
  label: PropTypes.string,
  description: PropTypes.string,
  errorMessage: PropTypes.string,
  isError: PropTypes.bool,
  isDisabled: PropTypes.bool,
  onChangeOption: PropTypes.func,
  onChange: PropTypes.func,
};

InputDropdownModal.propTypes = InputDropdownModalPropTypes;
