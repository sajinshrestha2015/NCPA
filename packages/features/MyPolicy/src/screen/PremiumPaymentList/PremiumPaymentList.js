import React, { useState, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  SafeAreaView,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { MetLifeButton } from "@metlife-one/button";
import { COLORS } from "@metlife-one/colors";
import { fontSizes, fontFamily } from "@metlife-one/assets";
import { Loader } from "@metlife-one/loader";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useModal } from "@metlife-apac/react-hooks";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "@metlife-apac/react-hooks";
import Config from "react-native-config";
import axios from "axios";
import PolicyCard from "../../component/PolicyCard";
import { copy } from "../../../assets";
import { useClipboard } from "@react-native-clipboard/clipboard";
import Toast from "react-native-toast-message";
import { axiosPrivate } from "@metlife-one/apiclient";

export const PremiumPaymentList = () => {
  const navigation = useNavigation();
  const { toggle, isShowing } = useModal();
  const [showErrorModal, setShowErrorModal] = useState(false);
  const { profile } = useAuth();
  const link = "https://epay.metlife.com.np/";
  const fetcher = async (mobileNumber) => {
    try {
      const res = await axiosPrivate.get(
        `${Config.API_URL}/mypolicy/v1/policies`,
        {
          headers: {
            requester: mobileNumber,
          },
        }
      );
      if (res.status === 200) {
        return res.data;
      }
    } catch (error) {
      console.error(error.response.data.error_description);
      setShowErrorModal(true);
    }
  };
  const { data, isLoading } = useQuery({
    queryKey: ["mypolicy", profile?.mobileNumber],
    queryFn: () => fetcher(profile?.mobileNumber),
  });

  const [data2, setString] = useClipboard();

  const copyToClipboard = (item) => {
    setString(item?.policyNum);
    Toast.show({
      type: "success",
      text1: `Policy Number ${item?.policyNum} Copied to clipboard`,
      visibilityTime: 3000,
    });
  };

  //policy card icons & content render - copying from mypolicylist (will need to further refactor in the future)
  const getPolicyCardIcon = (productType) => {
    if (productType.includes("Life Care")) {
      return require("../../../assets/icon/heartconnect.png");
    } else if (productType.includes("DPS")) {
      return require("../../../assets/icon/houseloan.png");
    } else if (productType.includes("Life Shield")) {
      return require("../../../assets/icon/lifeshield.png");
    } else if (productType.includes("Subhabishya Beam")) {
      return require("../../../assets/icon/sbaa.png");
    } else if (productType.includes("Education")) {
      return require("../../../assets/icon/education.png");
    } else if (productType.includes("Endowment")) {
      return require("../../../assets/icon/endowment.png");
    } else if (productType.includes("Three Payment Plan")) {
      return require("../../../assets/icon/threepayment.png");
    }
  };

  const renderPolicyInfo = (item, index) => {
    return (
      <TouchableOpacity
        onPress={() => {
          copyToClipboard(item);
        }}
        key={index}
        style={[styles.infoContainer]}
      >
        <View style={[styles.titleRow]}>
          <Text style={[styles.title]}>{item.productType}</Text>
          <Image
            source={getPolicyCardIcon(item.productType)}
            style={[styles.titleIcon]}
          />
        </View>
        <Text style={[styles.label]}>Policy Number</Text>
        <View style={styles.infoCopy}>
          <Text style={[styles.value]}>{item.policyNum}</Text>
          <Image source={copy} style={styles.titleIcon} />
        </View>
        <Text style={[styles.label]}>Insured</Text>
        <Text style={[styles.value]}>{item.insured}</Text>
        <View style={[styles.bottomRow]}>
          {item?.status === "ACTIVE" ? (
            <>
              <Text style={[styles.nextPremium]}>
                {`Next premium payment\n`} (
                {item?.premium?.nextPayment?.dueAmt?.currency}{" "}
                <Text style={[styles.boldText]}>
                  {item?.premium.nextPayment?.dueAmt?.amount}
                </Text>
                ) due on{" "}
                <Text style={[styles.boldText]}>
                  {item?.premium.nextPayment?.dueDate}
                </Text>
              </Text>
            </>
          ) : (
            <Text style={[styles.inactiveText]}>{item?.status}</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <>
      {isLoading && <Loader />}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "space-between",
          flexDirection: "column",
        }}
      >
        <HeaderInnerPage
          title="Premium Payment"
          onPressBack={() => navigation.goBack()}
          showCloseButton={false}
        />
        <View style={styles.container}>
          <View style={styles.messageContainer}>
            <Text style={styles.titleScreen}>
              Select policy to copy premium
            </Text>
            <Text style={styles.description}>
              Tap the copy icon next to the policy number to copy the policy
              number and click next.
            </Text>
          </View>
          <View style={styles.policyContainer}>
            {data?.policies?.map((item, index) => (
              <PolicyCard
                key={index}
                leftColor={
                  item?.status == "ACTIVE"
                    ? [COLORS.dot3, COLORS.blue1]
                    : [COLORS.mediumgray, COLORS.mediumgray]
                }
                child={renderPolicyInfo(item, index)}
              >
                {" "}
              </PolicyCard>
            ))}
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <MetLifeButton isFullWidth text="Next" onPress={toggle} />
        </View>
      </ScrollView>
      <ModalWithWebview
        isVisible={isShowing}
        title={null}
        hyperlink={link}
        onPressClose={toggle}
        onPressBackdrop={toggle}
      />
      <ServerErrorModal
        isVisible={showErrorModal}
        onPressClose={() => {
          setShowErrorModal(false);
          navigation.navigate("Home");
        }}
        onPressBackdrop={() => {
          showErrorModal(false);
          navigation.navigate("Home");
        }}
        onPressPrimaryButton={() => {
          setShowErrorModal(false);
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  messageContainer: {},
  copyIcon: {
    width: 20,
    height: 20,
  },
  titleScreen: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: fontSizes.h2,
    color: COLORS.black,
  },
  buttonContainer: {
    backgroundColor: COLORS.white,
    paddingTop: 20,
    paddingBottom: 35,
    paddingHorizontal: 16,
  },
  bodyContainer: {
    padding: 10,
    height: "100%",
  },
  mainContainer: {
    flex: 1,
  },
  policyListContainer: {
    flex: 0.7,
  },
  cardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    shadowColor: "#0000001A",
    shadowOpacity: 2,
    margin: 5,
    padding: 15,
  },
  iconRow: {
    display: "flex",
    flexDirection: "row",
  },
  numOfPolicies: {
    paddingTop: 10,
    fontSize: 19,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    color: COLORS.darkestgray,
  },
  infoContainer: {
    padding: 10,
  },
  titleRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: fontSizes.h3,
    fontFamily: fontFamily.MetLifeCircular.Bold,
    color: COLORS.darkestgray,
  },
  titleIcon: {
    width: 32,
    height: 32,
  },
  label: {
    fontSize: fontSizes.labels,
    color: COLORS.darkgray2,
    fontFamily: fontFamily.NotoSans.Regular,
  },
  value: {
    fontSize: fontSizes.secondary,
    color: COLORS.darkestgray,
    fontFamily: fontFamily.NotoSans.SemiBold,
  },
  bottomRow: {
    paddingTop: 5,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  seeDetails: {
    color: COLORS.blue2,
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 13,
    flex: 1,
    marginTop: 15,
  },
  nextPremium: {
    flex: 2,
    textAlign: "right",
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.labels,
  },
  boldText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.labels,
  },
  inactiveText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.labels,
    marginTop: 5,
  },
  policyContainer: {},
  infoCopy: {
    flexDirection: "row",
    alignItems: "center",
  },
  description: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    color: COLORS.darkestgray,
    paddingVertical: 10,
  },
});
