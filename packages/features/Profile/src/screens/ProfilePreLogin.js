import React from "react";
import { View, Text } from "react-native";
import { styles } from "./Profile.styles";
import { COLORS } from "@metlife-one/colors";
import { MetLifeButton } from "@metlife-one/button";
import ActionButtonComponent from "../components/ActionButtonComponent";
import { version } from "@metlife-one/login";

const ProfilePreLogin = ({
  onTermsConditons,
  onPrivacy,
  onPressLogin,
  onPressRegister,
}) => {
  return (
    <>
      <View
        style={{
          flex: 1,
          justifyContent: "space-between",
        }}
      >
        <View>
          <Text style={styles.headerStyle}>Disclaimer Notice</Text>
          <View style={{ backgroundColor: COLORS.white }}>
            <ActionButtonComponent
              textStyle={styles.textStyle}
              onPress={onTermsConditons}
              title={"Terms & Condition"}
              divider
            />
            <ActionButtonComponent
              textStyle={styles.textStyle}
              onPress={onPrivacy}
              title={"Privacy Statment"}
            />
          </View>
        </View>

        <View style={{ marginBottom: 35 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 16,
            }}
          >
            {/* <MetLifeButton
              style={{ width: "48%" }}
              variant="secondary"
              text="Register"
              onPress={onPressRegister}
            /> */}
            <MetLifeButton
              style={{ width: "100%" }}
              variant="primary"
              text="Login / Register"
              onPress={onPressLogin}
            />
          </View>
          <Text style={styles.versionTextStyle}>{version}</Text>
        </View>
      </View>
    </>
  );
};

export default ProfilePreLogin;
