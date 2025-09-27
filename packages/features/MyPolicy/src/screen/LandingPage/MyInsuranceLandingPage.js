import React, { useEffect, useState } from "react";
import { View, ScrollView } from "react-native";
import { useAuth } from "@metlife-apac/react-hooks";
import { HeaderInnerPage } from "@metlife-one/header";
import { ShortcutCarousel } from "@metlife-one/shortcutcarousel";
import {
  IconsDataLogin,
  IconsDataPreLogin,
} from "../../data/my-insurance-data";
import { useIsFocused } from "@react-navigation/native";
import { InsuranceList } from "@metlife-one/insuranceplans";
import { Loader } from "@metlife-one/loader";
import { MyPolicyList } from "../MyPolicyList/MyPolicyList";
import { HelpfulResourceContainer } from "@metlife-one/resourcecontainer";
import {
  HelpfulResourceData,
  HelpfulResourceN0N1,
} from "../../data/my-insurance-data";
import { xdmEdgeSendEvent } from "@metlife-one/helper";

const MyInsuranceLandingPage = ({ navigation }) => {
  const { profile } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    xdmEdgeSendEvent({
      eventType: "views", //views
      currentPage: "home/my insurance/np one",
      previousPage: "home/np one",
      profile: profile,
    });
  }, [isFocused]);
  return (
    <>
      {isLoading && <Loader />}
      <HeaderInnerPage
        showLoginButton={true}
        showBackButton={false}
        showCloseButton={false}
        title="My Insurance"
      >
        <ScrollView>
          <ShortcutCarousel
            navigation={navigation}
            data={
              profile && Object.keys(profile).length > 0
                ? IconsDataLogin
                : IconsDataPreLogin
            }
            showIndicator={false}
            style={{ marginVertical: 20 }}
          />

          {profile?.policyHolder === true ? (
            <>
              <MyPolicyList
                navigation={navigation}
                mobileNumber={profile?.userName}
                setIsLoading={setIsLoading}
              />
              <View style={{ marginBottom: 20, marginTop: 20 }}>
                <HelpfulResourceContainer
                  navigation={navigation}
                  resourceTitle="Helpful Resource"
                  resourceCTA={null}
                  data={HelpfulResourceData}
                ></HelpfulResourceContainer>
              </View>
            </>
          ) : (
            <>
              <InsuranceList />
              <View style={{ marginBottom: 20, marginTop: 20 }}>
                <HelpfulResourceContainer
                  navigation={navigation}
                  resourceTitle="Helpful Resource"
                  resourceCTA={null}
                  data={HelpfulResourceN0N1}
                ></HelpfulResourceContainer>
              </View>
            </>
          )}
        </ScrollView>
      </HeaderInnerPage>
    </>
  );
};

export { MyInsuranceLandingPage };
