import React, { useState, useEffect, useContext } from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { Loader } from "@metlife-one/loader";
import { useNotifications, useUpdateNotifications } from "../useNotfications";
import { getFormattedDate } from "../util";
import styles from "./NotificationCenter.style";

export const NotificationCenter = ({ navigation }) => {
  const { data, isLoading, isError } = useNotifications();
  const { mutate } = useUpdateNotifications();

  const onClickedMessage = (item) => {
    if (item.read === false) {
      mutate(item.notificationId);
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

        {data?.policyNotifications?.length === 0 ||
        data?.policyNotifications?.length === undefined ? (
          <View stlye={[styles.emptyBody]}>
            <Image
              style={[styles.icon]}
              source={require("../../assets/notification.png")}
            />
            <Text style={[styles.emptyTitle]}>No notification found</Text>
            <Text style={[styles.emptyDesc]}>
              You have no notification at the moment
            </Text>
          </View>
        ) : (
          <View>
            {data?.policyNotifications?.map((item, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.messageContainer]}
                  onPress={() => {
                    onClickedMessage(item);
                  }}
                >
                  <View style={[styles.row]}>
                    {!item.read && <View style={[styles.redDot]} />}
                    {item.read && <View style={[styles.padding18]} />}
                    <View>
                      <Text style={[styles.messageTitleText]}>
                        {item.title.replace(/\s{2,}/g, " ")}
                      </Text>

                      <Text style={[styles.descText]}>
                        {item.summary.replace(/\s{2,}/g, " ")}
                      </Text>
                      <Text style={[styles.dateText]}>
                        {getFormattedDate(item.ntfcnIssueDate)}
                      </Text>
                    </View>
                  </View>
                  <View style={[styles.divider]} />
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>
    </>
  );
};
