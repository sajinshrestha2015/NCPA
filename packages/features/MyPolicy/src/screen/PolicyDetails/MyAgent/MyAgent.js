import React, { useState, useEffect, useContext } from "react";
import { Text, View, Image, Linking, TouchableHighlight } from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import styles from "./MyAgent.style";
import { COLORS } from "@metlife-one/colors/src";

const MyAgent = ({ navigation, myAgentData }) => {
  const supportHandler = () => {
    const contact = myAgentData?.contact;
    return Linking.openURL(`tel:${contact.replace(/[^0-9+]/g, "")}`);
  };

  const emailHandler = () => {
    const email = myAgentData.email.toLowerCase();
    return Linking.openURL(`mailto:${email}`);
  };

  return (
    <View style={[styles.container]}>
      <Text style={[styles.title]}>{myAgentData?.name}</Text>
      <Text style={[styles.desc]}>{myAgentData?.location}</Text>
      {myAgentData?.address1 === "" || myAgentData?.address1 === null ? null : (
        <View style={[styles.flexRow, { paddingRight: 16 }]}>
          <Image
            source={require("../../../../assets/icon/location.png")}
            style={[styles.icon]}
          ></Image>
          <Text style={[styles.address]}>{myAgentData?.address1}</Text>
        </View>
      )}

      <View style={[styles.dataRow]}>
        <Text style={[styles.label]}>Contact{"\n"}Number</Text>
        <TouchableHighlight
          underlayColor={COLORS.white}
          style={[styles.link]}
          onPress={supportHandler}
        >
          <Text style={[styles.link]}>{myAgentData.contact}</Text>
        </TouchableHighlight>
      </View>
      <View style={[styles.dataRow]}>
        <Text style={[styles.label]}>Email</Text>
        {myAgentData?.email === null || myAgentData?.email === "" ? (
          <Text style={[styles.value2]}>-</Text>
        ) : (
          <TouchableHighlight
            underlayColor={COLORS.white}
            style={[styles.link]}
            onPress={emailHandler}
          >
            <Text style={[styles.link]}>
              {myAgentData?.email.toLowerCase()}
            </Text>
          </TouchableHighlight>
        )}
      </View>
      <View style={[styles.dataRow]}>
        <Text style={[styles.label]}>Agent Status</Text>
        <Text style={[styles.value2]}>{myAgentData?.status}</Text>
      </View>
      {myAgentData?.contact === null || myAgentData?.contact === "" ? (
        <MetLifeButton
          style={{ marginTop: 20 }}
          isFullWidth
          variant="secondary"
          text="Call My Agent"
          onPress={supportHandler}
          primary={true}
          disabled={true}
        />
      ) : (
        <MetLifeButton
          style={{ marginTop: 20 }}
          isFullWidth
          variant="secondary"
          text="Call My Agent"
          onPress={supportHandler}
          primary={false}
          disabled={false}
        />
      )}
    </View>
  );
};

export { MyAgent };
