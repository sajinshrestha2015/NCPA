import React, { useState, useEffect, useContext } from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import * as assets from "@metlife-one/assets";

import { NotificationMsgCard } from "@metlife-one/notificationmsgcard";
import { HeaderInnerPage } from "@metlife-one/header";
import { Loader } from "@metlife-one/loader";

import styles from "./NotificationCenter.style";
import { useNotifications, useUpdateNotifications } from "../useNotfications";
import { getFormattedDate } from "../util";

export const NotificationCenter = ({ navigation }) => {
  const { data, isLoading, isError } = useNotifications();
  const { mutate } = useUpdateNotifications();

  const [selectTab, setSelectTab] = useState(0);

  const onClickedMessage = (item) => {
    if (item?.read === false) {
      mutate(item?.notificationId);
    }
    navigation.navigate("NotificationDetails", {
      title: item.title,
      desc: item.desc,
      category: item.category,
      type: item.type,
      details: item.policydetails,
      data: item,
    });
  };

  return (
    <>
      {isLoading && <Loader />}
      <HeaderInnerPage
        title="Notification Center"
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      <ScrollView style={styles.container}>
        {data?.policyNotifications !== undefined && (
          <Text style={[styles.titleText]}>
            Message (
            {data?.policyNotifications?.filter((x) => x.read === false).length})
          </Text>
        )}

        <View style={styles.styleTab}>
          {["All", "Insurance", "360Health", "Support"].map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                setSelectTab(index);
              }}
              style={{
                borderBottomWidth: selectTab === index ? 3 : 0,
                borderColor: assets.activePrimaryDarkColor,
                width: index === 0 ? wp(16) : wp(26),
                alignItems: "center",
                paddingBottom: wp(1),
              }}
            >
              <Text
                style={{
                  fontFamily:
                    selectTab === index
                      ? assets.fontFamily.NotoSans.Bold
                      : assets.fontFamily.NotoSans.Regular,
                  color: assets.textDarkColor,
                  fontSize: 16,
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* 
        <View>
          {[1, 2, 3].map((item, index) => {
            return (
              <NotificationMsgCard
                onPress={() => {
                  onClickedMessage(item);
                }}
                item={item}
                title={item}
                description={item}
                date={getFormattedDate(item.ntfcnIssueDate)}
              />
            );
          })}
        </View> */}
        <NotificationMsgCard />

        {/* {data?.policyNotifications?.length === 0 ||
        data?.policyNotifications?.length === undefined ? (
          <View stlye={[styles.emptyBody]}>
            <Image
              style={[styles.icon]}
              source={require("../../assets/notification.png")}
            />
            <Text
              // onPress={() => {
              //   navigation.navigate("NotificationDetails");
              // }}
              onPress={() => {
                onClickedMessage(item);
              }}
              style={[styles.emptyTitle]}
            >
              No notification found
            </Text>
            <Text style={[styles.emptyDesc]}>
              You have no notification at the moment
            </Text>
          </View>
        ) : (
          <View>
            {data?.policyNotifications?.map((item, index) => {
              return (
                <NotificationMsgCard
                  onPress={() => {
                    onClickedMessage(item);
                  }}
                  item={item}
                  title={item.title.replace(/\s{2,}/g, " ")}
                  description={item.summary.replace(/\s{2,}/g, " ")}
                  date={getFormattedDate(item.ntfcnIssueDate)}
                />
              );
            })}
          </View>
        )} */}
      </ScrollView>
    </>
  );
};
