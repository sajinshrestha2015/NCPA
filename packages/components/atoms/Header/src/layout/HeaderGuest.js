import { Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import style from "./HeaderGuest.styles";
import singlePerson from "../../assets/user/SinglePerson.png";
import singlePersonBlue from "../../assets/user/SinglePersonBlue.png";
import notifcationWhite from "../../assets/notification/notificationWhite.png";
import notifcationBlue from "../../assets/notification/NotificationBlue.png";
import notificationWhiteUnread from "../../assets/notification/NotificationWhiteUnread.png";
import notificationBlueUnread from "../../assets/notification/NotificationBlueUnread.png";
import { Theme, NotificationIcon } from "../Header"

const HeaderGuest = ({ title, theme, showNotification, hasUnreadNotification, onClickNotification, children }) => {
  const getUserImg = () => {
    if (theme === Theme.light) {
      return singlePerson;
    } else if (theme === Theme.dark) {
      return singlePersonBlue;
    }
  };

  const getNotificationImg = () => {
    if (showNotification) {
      if (hasUnreadNotification === NotificationIcon.unread) {
        if (theme === Theme.light) {
          return notificationWhiteUnread;
        } else if (theme === Theme.dark) {
          return notificationBlueUnread;
        }
      } else {
        if (theme === Theme.light) {
          return notifcationWhite;
        } else if (theme === Theme.dark) {
          return notifcationBlue;
        }
      }
    }
    return "";
  };

  return (
    <>
      <View
        style={[
          style.container,
        //   style.backgroundColor_transparent,
          style.border,
        ]}
      >
        {/* <View
          style={[
            style.container,
          //   style.backgroundColor_transparent,
            style.border,
          ]}
        > */}
        {title && (
            <View style={[style.contentLeft, style.border]}>
              <Image
                source={getUserImg()}
                style={[style.iconUser, style.border]}
              />
              <Text style={[style.title, style.border]}>{title}</Text>
            </View>
        )}

        {showNotification && (
          <View style={[style.contentRight, style.border]}>
            <TouchableOpacity
              onPress={
                showNotification ? onClickNotification : () => {}
              }
            >
              <Image
                source={getNotificationImg()}
                style={style.iconNotification}
              />
            </TouchableOpacity>
          </View>
        )}
        {/* </View> */}
        
      </View>
      {
        children && (<View style={[style.container, style.border]}>{children}</View>)
      }
    </>
  );
};

export { HeaderGuest };
