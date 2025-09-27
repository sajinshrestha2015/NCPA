import React, { useState, useEffect } from "react";
import { Text, View, ScrollView, Image, TouchableOpacity } from "react-native";
import PolicyCard from "../../component/PolicyCard";
import { COLORS } from "@metlife-one/colors";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import styles from "./MyPolicyList.style";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@metlife-apac/react-hooks";
import { axiosPrivate } from "@metlife-one/apiclient";
import Config from "react-native-config";

const MyPolicyList = ({ navigation, setIsLoading }) => {
  const [showErrorModal, setShowErrorModal] = useState(false);
  const { profile } = useAuth();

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

  useEffect(() => {
    setIsLoading(isLoading);
  }, [isLoading]);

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
          navigation.navigate("PolicyDetails", {
            item: item,
            userID: profile?.mobileNumber,
          });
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
        <Text style={[styles.value]}>{item.policyNum}</Text>
        <Text style={[styles.label]}>Insured</Text>
        <Text style={[styles.value]}>{item.insured}</Text>
        <View style={[styles.bottomRow]}>
          <Text style={[styles.seeDetails]}>See details</Text>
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
      <ScrollView>
        <View style={[styles.bodyContainer]}>
          <View style={[styles.policyListContainer]}>
            <Text style={[styles.numOfPolicies]}>
              My Policies ({data?.metadata?.itemCount})
            </Text>
          </View>
          {data?.policies?.map((item, index) => {
            return (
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
            );
          })}
        </View>
        <ServerErrorModal
          isVisible={showErrorModal}
          onPressClose={() => {
            setShowErrorModal(false);
            navigation.navigate("Home");
          }}
          onPressBackdrop={() => {
            setShowErrorModal(false);
            navigation.navigate("Home");
          }}
          onPressPrimaryButton={() => {
            setShowErrorModal(false);
          }}
        />
      </ScrollView>
    </>
  );
};

export { MyPolicyList };
