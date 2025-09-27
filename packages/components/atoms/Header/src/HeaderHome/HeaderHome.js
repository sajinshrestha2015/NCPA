import React from "react";
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from "react-native";
import PropTypes from "prop-types";
import { MetLifeButton } from "@metlife-one/button";
import {
  bg,
  user,
  notification,
  notificationUnread,
  userIcon,
} from "../../assets";
import { styles } from "./HeaderHome.styles";
import { Edge, ExperienceEvent } from "@adobe/react-native-aepedge";

export const HeaderHome = ({
  userName,
  userAvatar,
  isLoggedIn = false,
  isNotificationUnread = false,
  onPressNotification = () => {},
  onPressLogin = () => {},
  onPressRegister = () => {},
  children,
  onPressProfile,
}) => {
  return (
    <>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <ImageBackground
        style={[styles.container, isLoggedIn && styles.isLoggedInContainer]}
        source={bg}
      >
        <View style={styles.headerContainer}>
          <View style={styles.headerContentContainer}>
            <View style={styles.userContainer}>
              <TouchableOpacity activeOpacity={0.8} onPress={onPressProfile}>
                <Image style={styles.userAvatar} source={userIcon} />
              </TouchableOpacity>
              <Text style={styles.userName}>
                Welcome {isLoggedIn && userName}
              </Text>
            </View>
            {isLoggedIn && (
              <TouchableOpacity
                onPress={() => {
                  onPressNotification();
                }}
              >
                <Image
                  style={styles.userNotification}
                  source={
                    isNotificationUnread ? notificationUnread : notification
                  }
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
        {!isLoggedIn && (
          <View style={styles.footerContainer}>
            <View
              style={[styles.buttonContainer, { justifyContent: "center" }]}
            >
              {/* <MetLifeButton
                style={{ width: "80%" }}
                variant="secondary-reverse"
                size="medium"
                text="Register/Login"
                onPress={() => {
                  onPressRegister();
                }}
              /> */}
              <MetLifeButton
                style={{ width: "98%" }}
                variant="primary-reverse"
                size="medium"
                text="Log In / Register"
                onPress={onPressLogin}
              />
            </View>
          </View>
        )}
      </ImageBackground>
    </>
  );
};

HeaderHome.propTypes = {
  userName: PropTypes.string,
  userAvatar: PropTypes.any,
  isLoggedIn: PropTypes.bool,
  isNotificationUnread: PropTypes.bool,
  onPressNotification: PropTypes.func,
  onPressLogin: PropTypes.func,
  onPressRegister: PropTypes.func,
};
