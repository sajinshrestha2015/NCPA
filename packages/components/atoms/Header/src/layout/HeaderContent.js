import { Text, View, TouchableOpacity, Image } from "react-native";
import React from "react";
import style from "./HeaderContent.styles";
import { Theme } from "../Header";
import close from "../../assets/icons/close/CloseBlack.png";
import closeWhite from "../../assets/icons/close/CloseWhite.png";
import back from "../../assets/icons/back/BackBlack.png";
import backWhite from "../../assets/icons/back/BackWhite.png";

const HeaderContent = ({
  title,
  theme,
  testID,
  showBack = false,
  onBack,
  showClose = false,
  onClose,
  showExpanded = false,
  expandedTitle,
  expandedStepText,
  children,
}) => {
  const getBackImg = () => {
    if (showBack) {
      if (theme === Theme.light) {
        return backWhite;
      } else if (theme === Theme.dark) {
        return back;
      }
    }

    return "";
  };

  const getCloseImg = () => {
    if (showClose) {
      if (theme === Theme.light) {
        return closeWhite;
      } else if (theme === Theme.dark) {
        return close;
      }
    }

    return "";
  };

  return (
    <>
      <View style={{ ...style.container }}>
        <View style={{ ...style.firstRow }}>
          <View style={style.contentLeft}>
            {showBack && (
              <TouchableOpacity
                testID={testID}
                accessibilityLabel={testID}
                onPress={onBack}
              >
                <Image source={getBackImg()} style={style.icon} />
              </TouchableOpacity>
            )}
          </View>
          <View style={style.contentMiddle}>
            <Text style={style.title}>{title}</Text>
          </View>
          <View style={style.contentRight}>
            {showClose && (
              <TouchableOpacity
                testID={testID}
                accessibilityLabel={testID}
                onPress={onClose}
              >
                <Image source={getCloseImg()} style={style.iconClose} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {showExpanded ? (
          <View style={style.secondRow}>
            <View style={style.stepContainer}>
              <Text style={style.stepText}>{expandedStepText}</Text>
            </View>
            <View style={style.expandedTitleContainer}>
              <Text style={style.expandedTitle}>{expandedTitle}</Text>
            </View>
          </View>
        ) : null}
        {children}
      </View>
    </>
  );
};

export { HeaderContent };
