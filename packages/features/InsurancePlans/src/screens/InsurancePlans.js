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
import { HeaderInnerPage } from "@metlife-one/header";
import { TabView, TabBar } from "react-native-tab-view";
import axios from "axios";

//webview modal
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { useModal } from "@metlife-apac/react-hooks";

//Mock data
import { insuranceData } from "../data/insurance-data";

//Pages & Routes
import {
  HealthPlans,
  EducationPlans,
  SavingsAndInvestmentsPlans,
  RetirementPlans,
} from "../categories";

//icons from asset
import { education, heartconnect, homeloan, pay } from "../../assets/index";

const InsurancePlans = ({ navigation, route }) => {
  //managing webview popup
  const { toggle, isShowing } = useModal();
  const [url, setUrl] = useState("");

  const [data, setData] = useState(insuranceData);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const url = ""; //url passthrough

    if (url === "") {
      return setData(insuranceData);
    } else {
      await axios(url)
        .then((response) => {
          setData(response);
        })
        .catch((error) => console.error(error.data));
    }
  };

  //filter data category
  let healthData = data.product.filter((item) => item.category === "health");
  let educationData = data.product.filter(
    (item) => item.category === "education"
  );
  let savingsData = data.product.filter((item) => item.category === "savings");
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
          <HealthPlans data={healthData} toggle={toggle} setUrl={setUrl} />
        );
      case "second":
        return (
          <EducationPlans
            data={educationData}
            toggle={toggle}
            setUrl={setUrl}
          />
        );
      case "third":
        return (
          <SavingsAndInvestmentsPlans
            data={savingsData}
            toggle={toggle}
            setUrl={setUrl}
          />
        );
      case "fourth":
        return (
          <RetirementPlans
            data={retirementData}
            toggle={toggle}
            setUrl={setUrl}
          />
        );
      default:
        return null;
    }
  };

  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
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
      <HeaderInnerPage
        title="Insurance Plans"
        showBackButton={true}
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        renderTabBar={renderTabBar}
        sceneContainerStyle={{
          paddingHorizontal: 16,
        }}
      />
      <ModalWithWebview
        isVisible={isShowing}
        hyperlink={url}
        onPressClose={toggle}
        onPressBackdrop={toggle}
        title={selectedCard[0]?.name}
      />
    </>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "white",
  },
  label: {
    fontSize: fontSizes.labels,
    lineHeight: 15,
    letterSpacing: 0,
    textAlign: "center",
    fontFamily: fontFamily.NotoSans.Regular,
  },
});

export { InsurancePlans };
