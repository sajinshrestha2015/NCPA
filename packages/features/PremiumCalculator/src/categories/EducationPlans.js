import React from "react";
import { ImageTextIconCard } from "@metlife-one/cards";
import { ScrollView } from "react-native";
import { PremiumCalculatorCTAPhase1 } from "../component/PremiumCalculatorCTAPhase1";

//adobe analytics
import { leadGenAnalytics } from "@metlife-one/adobeanalytics";
import { useAuth } from "@metlife-apac/react-hooks";
import Toast from "react-native-toast-message";
import { xdmEdgeSendEvent } from "../../../../commons/helper";
const EducationPlans = ({ data, navigation, toggle, setUrl }) => {
  const { profile } = useAuth();
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        justifyContent: "flex-start",
        alignItems: "center",
      }}
    >
      {data.map((item, index) => (
        <ImageTextIconCard
          key={item.id}
          icon={item.icon}
          cardTitle={item.name}
          description={item.description}
          footerText={
            <PremiumCalculatorCTAPhase1
              premiumPress={() => {
                Toast.show({
                  text1: "Calculator not available yet.",
                  type: "error",
                });
                // navigation.navigate(item.route, { item: item });
                // leadGenAnalytics(
                //   "premiumCalculatorSelectPlan",
                //   profile,
                //   null,
                //   item.name
                // );
                xdmEdgeSendEvent({
                  eventType: "interactions", //views
                  cta: item?.name + ":Calculate Premium",
                  type: "other",
                  currentPage: "select a plan/premium calc/np one",
                  previousPage: "home/np one",
                  profile: profile,
                });
              }}
              viewPress={() => {
                toggle();
                setUrl(item.link);
                // leadGenAnalytics(
                //   "premiumCalculatorSelectDetail",
                //   profile,
                //   null,
                //   item.name
                // );
                xdmEdgeSendEvent({
                  eventType: "interactions", //views
                  cta: item?.name + ":View More",
                  type: "other",
                  currentPage: "select a plan/premium calc/np one",
                  previousPage: "home/np one",
                  profile: profile,
                });
              }}
            />
          }
          image={item.cardimage}
          ContainerStyle={{
            marginTop: 15,
            width: "100%",
            marginBottom: index === data.length - 1 ? 15 : 0,
          }}
          onPress={() => {
            Toast.show({
              text1: "Calculator not available yet.",
              type: "error",
            });
            // navigation.navigate(item.route, { item: item });
            // leadGenAnalytics(
            //   "premiumCalculatorSelectPlan",
            //   profile,
            //   null,
            //   item.name
            // );
            xdmEdgeSendEvent({
              eventType: "interactions", //views
              cta: item?.name + ":Calculate Premium",
              type: "other",
              currentPage: "select a plan/premium calc/np one",
              previousPage: "home/np one",
              profile: profile,
            });
          }}
        ></ImageTextIconCard>
      ))}
    </ScrollView>
  );
};

export { EducationPlans };
