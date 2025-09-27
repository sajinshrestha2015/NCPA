// IMPORTANT: This checkbox component is the legacy version.
// The updated implementation is in "@metlife-one/metlife-one-checkbox"

import React, { Component } from "react";
import {
  Image,
  ProgressViewIOSComponent,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import styles from "./checkbox.styles";

const CheckBox = ({
  onPress,
  text,
  type = "",
  bgColor,
  fgColor,
  name,
  checked = false,
  required = false,
  disabled = false,
  onClick = () => {},
  children,
  embedStyle = { alignItems: "center" },
  ...rest
}) => {
  // class SelectedCheckboxes {
  //   constructor() {
  //     selectedCheckboxes = [];
  //   }
  //   addItem(option) {
  //     selectedCheckboxes.push(option);
  //   }
  //   fetchArray() {
  //     return selectedCheckboxes;
  //   }
  // }
  // class Checkbox extends Component {
  //   constructor() {
  //     super();
  //     this.state = {
  //       checked: true,
  //       disabled: false,
  //       required: false,
  //     };
  //   }

  // stateSwitcher(key, label, value) {
  //   this.setState({ checked: !this.state.checked }, () => {
  //     if (this.state.checked) {
  //       this.props.checkedObjArr.addItem({
  //         key: key,
  //         value: value,
  //         label: label,
  //       });
  //     } else {
  //       this.props.checkedObjArr.fetchArray().splice(
  //         this.props.checkedObjArr
  //           .fetchArray()
  //           .findIndex((y) => y.key == key),
  //         1
  //       );
  //     }
  //   });
  // }
  // render() {
  return (
    <View>
      <TouchableOpacity
        activeOpacity={0.5}
        testID={"myCheckbox"}
        accessibilityLabel={"myCheckbox"}
        disabled={disabled}
        onPress={onClick}
        underlayColor="transparent"
        style={[styles.MainTouchable]}
        {...rest}
        //onPress={() => {props.setRememberMe(!props.rememberMe)}}
      >
        <View
          style={[
            {
              flexDirection: "row",
            },

            embedStyle,
          ]}
        >
          <View>
            {disabled ? (
              <View style={styles.mainUIdisabled}>
                <View style={styles.disabled} />
              </View>
            ) : checked ? (
              <View style={styles.mainUI}>
                <View style={styles.selectedUI}>
                  <View style={styles.selectedUIInner}>
                    <Image
                      source={require("../assets/tick.png")}
                      style={styles.checkboxTickImg}
                    />
                  </View>
                </View>
              </View>
            ) : required ? (
              <View style={styles.mainView}>
                <View style={styles.mainUI}>
                  <View style={styles.uncheckedCheckbox} />
                </View>
              </View>
            ) : (
              <View style={styles.mainUI}>
                <View style={styles.uncheckedCheckbox} />
              </View>
            )}
          </View>
          <View style={[styles.checkboxLabelGap]}></View>
          {text ? (
            <Text style={[styles.checkboxLabel]}>{text}</Text>
          ) : (
            <View style={{ flex: 1, paddingLeft: wp(2) }}>
              {children}
              {/** added flex:1 required in 360Health @Rahul */}
            </View>
          )}
        </View>
      </TouchableOpacity>
      {required ? (
        <View>
          <View style={styles.checkboxReqLabelGap}></View>
          <Text
            testID="txtChkboxRequired"
            accessibilityLabel="txtChkboxRequired"
            style={styles.checkboxLabel}
          >
            A selection is required
          </Text>
        </View>
      ) : null}
    </View>
  );
  //   }
  // }
};

export default CheckBox;
