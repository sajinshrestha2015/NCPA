import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Linking,
} from "react-native";
import { HeaderInnerPageGradient } from "@metlife-one/header";
import { ExitModal } from "@metlife-one/exitmodal";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";

//webview modal
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { useModal } from "@metlife-apac/react-hooks";

export const ContactDetails = ({ title = "", email = "", tel = "" }) => {
  const handleClickContact = () => {
    if (email) {
      Linking.openURL(`mailto:${email}`);
    } else if (tel) {
      Linking.openURL(`tel:${tel}`);
    }
  };
  return (
    <View style={styles.contactItem}>
      <Text style={styles.contactItemTitle}>{title}</Text>
      <Text style={styles.contactItemLink} onPress={handleClickContact}>
        {email || tel}
      </Text>
    </View>
  );
};

export const AboutMetLifeDetails = ({ navigation, route }) => {
  const { data } = route.params;
  const [showExitModal, setShowExitModal] = useState(false);

  //managing webview popup
  const { toggle, isShowing } = useModal();
  const [url, setUrl] = useState("");

  return (
    <>
      <HeaderInnerPageGradient
        title={data.title}
        onPressBack={() => navigation.goBack()}
        onPressClose={() => setShowExitModal(true)}
      />
      <ScrollView style={styles.container}>
        <Image source={data.image} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{data.title}</Text>
          <Text style={styles.description}>
            {data.description}
            <Text
              style={styles.descriptionLink}
              onPress={() => {
                toggle();
                setUrl("https://www.metlife.com");
              }}
            >
              {data.title === "MetLife Global" && "www.metlife.com"}
            </Text>
          </Text>
        </View>
        {data.title === "MetLife Nepal" && (
          <View style={styles.contactContainer}>
            <Text style={styles.contactUs}>Contact Us</Text>
            <View>
              <ContactDetails title="Phone No." tel="+97715970166" />
              <ContactDetails title="Toll Free No." tel="16600155555" />
              <ContactDetails
                title="Email"
                email="service-nepal@metlife.com.np"
              />
            </View>
          </View>
        )}
      </ScrollView>
      {url && <ModalWithWebview
        isVisible={isShowing}
        title={null}
        hyperlink={url}
        onPressClose={toggle}
        onPressBackdrop={toggle}
      />}
      <ExitModal
        descriptionText="You will be redirected to Home page."
        isVisible={showExitModal}
        onPressClose={() => setShowExitModal(false)}
        onPressBackdrop={() => setShowExitModal(false)}
        onPressPrimaryButton={() => navigation.navigate("Home")}
        onPressSecondaryButton={() => setShowExitModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  image: {
    height: 350,
    width: Dimensions.get("screen").width,
  },
  textContainer: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 16,
  },
  title: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    lineHeight: 28,
    color: COLORS.darkestgray,
    paddingBottom: 10,
  },
  description: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.darkestgray,
    textAlign: "justify",
  },
  descriptionLink: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.blue2,
  },
  contactContainer: {
    marginHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 50,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray,
  },
  contactUs: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.darkestgray,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 15,
  },
  contactItemTitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.darkgray,
    width: 90,
  },
  contactItemLink: {
    fontFamily: fontFamily.NotoSans.SemiBold,
    fontSize: 16,
    lineHeight: 23,
    color: COLORS.blue2,
  },
});
