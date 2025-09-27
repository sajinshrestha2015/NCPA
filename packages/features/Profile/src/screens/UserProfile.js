import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";
import { useAuth, useBiometrics } from "@metlife-apac/react-hooks";
import { LogoutModal } from "@metlife-one/logoutmodal";
import { BiometricsResetModal } from "@metlife-one/biometricsresetmodal";
import { MetLifeButton } from "@metlife-one/button";
import { COLORS } from "@metlife-one/colors";
import { styles } from "./Profile.styles";
import CustomSwitch from "@metlife-one/customswitch";
import RowComponent from "../components/RowComponent";
import ActionButtonComponent from "../components/ActionButtonComponent";
import supportIcon from "../../assets/customersupport/Group30790.png";
import { Loader } from "@metlife-one/loader/src";
import { version } from "@metlife-one/login";

const ProfileLogin = ({ navigation, onTermsConditons, onPrivacy }) => {
  const { profile, logout } = useAuth();
  const {
    isBiometricsEnabled,
    getBiometricsCredentials,
    getCredentials,
    enableBiometrics,
    disableBiometrics,
    promptBiometrics,
    isBiometricsLoading,
  } = useBiometrics();
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showBiometricsReset, setShowBiometricsReset] = useState(false);

  const getValue = (name) => {
    if (!name) return "";
    const value = name?.trim()?.replace(/^,|,$/g, "");
    return `${value}, `;
  };

  const address = useMemo(() => {
    if (
      profile &&
      profile?.userAddress &&
      Object.keys(profile?.userAddress).length > 0
    ) {
      const { addressLine1, addressLine2, city, postalCode, state } =
        profile?.userAddress;
      return `${getValue(addressLine1)}${getValue(addressLine2)}${getValue(
        city
      )}${getValue(postalCode)}${state}`;
    }
    return " - ";
  }, [profile]);

  useEffect(() => {
    const init = async () => {
      const currentBiometric = await getBiometricsCredentials();
      if (profile?.userName === currentBiometric) {
        setBiometricEnabled(true);
      } else {
        setBiometricEnabled(false);
      }
    };
    init();
  }, [biometricEnabled, isBiometricsEnabled]);

  const onLogout = async () => {
    try {
      await logout();

      navigation.navigate("Home");
    } catch (error) {
      console.error(error);
    }
  };

  const onToggle = async () => {
    if (!biometricEnabled) {
      const credential = await getBiometricsCredentials();
      // const { username } = await getCredentials();
      const { userName: username } = profile;
      if (credential !== null && credential !== username) {
        setShowBiometricsReset(true);
      } else {
        try {
          const prompt = await promptBiometrics();
          if (prompt.success) {
            await enableBiometrics(username);
          }
        } catch (error) {
          console.error(error);
        }
      }
    } else {
      try {
        await disableBiometrics();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const onPressContinue = async () => {
    try {
      setShowBiometricsReset(false);
      const prompt = await promptBiometrics();
      const { username } = await getCredentials();
      if (prompt.success) {
        await enableBiometrics(username);
        setBiometricEnabled(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const ProfileList = [
    {
      title: "Username",
      value: profile?.userName,
      valueStyle: styles.profileTextStyle,
      component: "",
    },
    {
      title: `Membership${"\n"}Tier`,
      value:
        profile?.healthSubscriptionLevel?.toUpperCase() == "DIAMOND" ||
        profile?.healthSubscriptionLevel?.toUpperCase() == "PREMIUM_PLUS"
          ? "Premium Plus"
          : profile?.healthSubscriptionLevel,
      valueStyle: [
        styles.profileTextStyle,
        { color: COLORS.blue2, lineHeight: 20 },
      ],
      component: "Health360Details",
    },
    {
      title: `Membership${"\n"}Status`,
      value: profile?.status,
      valueStyle: [styles.profileTextStyle, { lineHeight: 20 }],
      component: "",
    },
  ];
  const ContactDetailList = [
    {
      title: `Contact${"\n"}Number`,
      value: profile?.userName,
    },
    {
      title: `Contact${"\n"}Email`,
      value: profile?.email,
    },
    {
      title: "Address",
      value: address,
    },
  ];

  return (
    <>
      <ScrollView style={styles.containerStyle}>
        <Text style={styles.headerStyle}>
          {profile?.name ? profile?.name : profile?.userName}
        </Text>
        {ProfileList.map((item) => {
          return (
            <RowComponent
              key={item.title}
              title={item.title}
              value={item.value}
              valueStyle={item.valueStyle}
              navigateName={item.component}
              navigation={navigation}
            />
          );
        })}
        <Text style={styles.headerStyle}>Contact Details</Text>
        <View style={styles.dividerStyle} />
        {ContactDetailList.map((item) => {
          return (
            <RowComponent
              key={item.title}
              title={item.title}
              value={item.value}
              valueStyle={item.valueStyle}
            />
          );
        })}
        <View style={styles.supportCardStyle}>
          <Image source={supportIcon} style={{ marginEnd: 10 }} />
          <Text
            style={[styles.buttonContainer, { marginBottom: 0, color: "#000" }]}
          >
            You may contact our customer support team to update your contact
            details.
            <Text
              style={[styles.linkTextStyle]}
              onPress={() => Linking.openURL("tel:+977 1 5970166")}
            >{`\nCall Customer Support`}</Text>
          </Text>
        </View>
        <Text style={styles.headerStyle}>Security & Privacy</Text>
        <ActionButtonComponent
          title={"Biometric ID"}
          rightComponent={
            <CustomSwitch
              offColor="#757575"
              isOn={biometricEnabled}
              onToggle={onToggle}
            />
          }
          divider
        />
        <ActionButtonComponent
          title={"Password"}
          rightComponent={
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate("ChangePassword")}
            >
              <Text style={[styles.linkTextStyle]}>Edit</Text>
            </TouchableOpacity>
          }
          divider
        />
        <ActionButtonComponent
          title={"Delete My Account"}
          rightComponent={
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                Linking.openURL("https://epay.metlife.com.np/delete-account")
              }
            >
              <Text style={[styles.linkTextStyle]}>Click Here</Text>
            </TouchableOpacity>
          }
        />

        <Text style={styles.headerStyle}>Disclaimer Notice</Text>
        <ActionButtonComponent
          onPress={onTermsConditons}
          title={"Terms & Condition"}
          divider
        />
        <ActionButtonComponent
          onPress={onPrivacy}
          title={"Privacy Statement"}
        />
        <View style={{ marginTop: 30, marginBottom: 35 }}>
          <MetLifeButton
            style={styles.logoutButtonStyle}
            variant="secondary"
            text="Log Out"
            onPress={() => setShowLogoutModal(true)}
          />
          <Text style={styles.versionTextStyle}>{version}</Text>
        </View>
      </ScrollView>
      <LogoutModal
        isVisible={showLogoutModal}
        onPressClose={() => setShowLogoutModal(false)}
        onPressBackdrop={() => setShowLogoutModal(false)}
        onPressCancel={() => setShowLogoutModal(false)}
        onPressLogout={onLogout}
      />
      <BiometricsResetModal
        isVisible={showBiometricsReset}
        onPressClose={() => setShowBiometricsReset(false)}
        onPressBackdrop={() => setShowBiometricsReset(false)}
        onPressCancel={() => setShowBiometricsReset(false)}
        onPressContinue={onPressContinue}
      />
    </>
  );
};

export default ProfileLogin;
