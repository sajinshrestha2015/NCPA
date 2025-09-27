import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  useWindowDimensions,
  Image,
  View,
  Text,
} from "react-native";
import { COLORS } from "@metlife-one/colors";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { TabView, TabBar } from "react-native-tab-view";
import { HeaderWithSteps } from "@metlife-one/header";

//Mock data
import { insuranceData } from "@metlife-one/insuranceplans";

//webview modal
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { useAuth, useModal } from "@metlife-apac/react-hooks";

//Pages & Routes
import {
  HealthPlans,
  EducationPlans,
  SavingsAndInvestmentsPlans,
  RetirementPlans,
} from "../../categories";

//icons from asset
import { education, heartconnect, homeloan, pay } from "../../../assets/index";

//Adobe Analytics
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { xdmEdgeSendEvent } from "../../../../../commons/helper";

const PremiumCalculatorLanding = ({ navigation, route }) => {
  //managing webview popup
  const { toggle, isShowing } = useModal();
  const [url, setUrl] = useState("");

  //In case in the future, the user's premium calculator will morph based on profile
  const [data, setData] = useState(insuranceData);
  const { profile } = useAuth();
  useEffect(() => {
    // leadGenAnalytics("premiumCalculatorHome");
    xdmEdgeSendEvent({
      eventType: "views", //views
      // cta: "Facial Scan",
      // type: "other",
      currentPage: "select a plan/premium calc/np one",
      previousPage: "home/np one",
      profile: profile,
    });
  }, []);

  //filter data category
  let healthData = data.product.filter((item) => item.category === "health");
  let educationData = data.product.filter(
    (item) => item.category === "education"
  );
  let savingsData = data.product.filter(
    (item) =>
      item.category === "savings" &&
      // item.name !== "Endowment Plan" &&
      item.name !== "Midterm Growth Plan"
  );
  let retirementData = data.product.filter(
    (item) => item.category === "retirement"
  );

  let selectedCard = data?.product.filter((item) => {
    let filteredObject = item.link === url;

    return filteredObject;
  });

  //Using A Switchcase instead of Scenemap for prop passing.
  const renderScene = ({ route }) => {
    switch (route.key) {
      case "first":
        return (
          <HealthPlans
            data={healthData}
            navigation={navigation}
            toggle={toggle}
            setUrl={setUrl}
          />
        );
      case "second":
        return (
          <EducationPlans
            data={educationData}
            navigation={navigation}
            toggle={toggle}
            setUrl={setUrl}
          />
        );
      case "third":
        return (
          <SavingsAndInvestmentsPlans
            data={savingsData}
            navigation={navigation}
            toggle={toggle}
            setUrl={setUrl}
          />
        );
      case "fourth":
        return (
          <RetirementPlans
            data={retirementData}
            navigation={navigation}
            toggle={toggle}
            setUrl={setUrl}
          />
        );
      default:
        return null;
    }
  };

  const layout = useWindowDimensions();

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: "first", title: "Health", icon: heartconnect },
    { key: "second", title: "Education", icon: education },
    { key: "third", title: "Savings and Investment", icon: homeloan },
    { key: "fourth", title: "Retirement", icon: pay },
  ]);

  const getTabBarIcon = ({ route }) => {
    return (
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <Image source={route.icon} style={{ height: 20, width: 20 }} />
      </View>
    );
  };

  const renderTabBar = (props) => (
    <TabBar
      {...props}
      style={styles.tabBar}
      indicatorStyle={{
        backgroundColor: COLORS.blue2,
        height: 4,
        width: 42,
        left: "7%", //aligns the bar to the middle somehow
      }}
      labelStyle={[styles.label, {}]}
      activeColor={COLORS.blue2}
      renderIcon={(props) => getTabBarIcon(props)}
      renderLabel={({ route, focused }) => (
        <Text
          style={[
            styles.label,
            {
              flex: 1,
              color: focused ? COLORS.blue2 : COLORS.darkestgray,
            },
          ]}
        >
          {route.title}
        </Text>
      )}
    />
  );
  return (
    <>
      <HeaderWithSteps
        title="Select a plan"
        currentStep={1}
        finalStep={2}
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{
          width: layout.width,
          height: 100,
        }}
        renderTabBar={renderTabBar}
        sceneContainerStyle={{ paddingHorizontal: 16 }}
      />
      <ModalWithWebview
        isVisible={isShowing}
        title={selectedCard[0]?.name}
        hyperlink={url}
        onPressClose={toggle}
        onPressBackdrop={toggle}
      />
    </>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "white",
  },
  label: {
    color: "black",
    fontSize: fontSizes.labels,
    lineHeight: 15,
    letterSpacing: 0,
    textTransform: "none",
    fontFamily: fontFamily.NotoSans.Regular,
  },
});

export { PremiumCalculatorLanding };
