import React, { useState } from "react";
import { Text, View, ScrollView } from "react-native";
import { useAuth } from "@metlife-apac/react-hooks";
import styles from "./PaymentHistory.style";
import { HeaderInnerPage } from "@metlife-one/header";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import Config from "react-native-config";
import { Loader } from "@metlife-one/loader/src";
import { axiosPrivate } from "@metlife-one/apiclient";

const PaymentHistory = ({ navigation, route }) => {
  const { policyNum } = route.params;
  const { profile } = useAuth();
  const [showErrorModal, setShowErrorModal] = useState(false);

  const fetcher = async (policyNum, mobileNumber) => {
    try {
      const res = await axiosPrivate.get(
        `${Config.API_URL}/mypolicy/v1/policies/${policyNum}/payments/history`,
        {
          headers: {
            requester: mobileNumber,
          },
        }
      );
      return await res.data;
    } catch (error) {
      console.error(error);
      //  setShowErrorModal(true);
    }
  };
  const { data, isLoading } = useQuery({
    queryKey: ["paymenthistory", policyNum, profile?.mobileNumber],
    queryFn: () => fetcher(policyNum, profile?.mobileNumber),
  });

  const getPaymentStatusStyle = (status) => {
    if (status == "Paid") {
      return styles.statusP;
    } else if (status == "Failed") {
      return styles.statusF;
    } else {
      return styles.statusPU;
    }
  };

  const getPaymentStatusTextStyle = (status) => {
    if (status == "Pending Update") return styles.tealText;
    else return styles.whiteText;
  };

  const HistoryCard = (data) => {
    return (
      <View style={[styles.cardContainer]}>
        <View style={[styles.dateContainer, styles.row]}>
          <Text style={[styles.dateText]}>{data?.data?.date}</Text>
          {data?.data?.status === null ? null : (
            <View style={[getPaymentStatusStyle(data?.data?.status)]}>
              <Text style={[getPaymentStatusTextStyle(data?.data?.status)]}>
                {data?.data?.status}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.paid_Amount_Row}>
          <View style={styles.viewSectionOne}>
            <Text style={[styles.label]}>Amount</Text>
          </View>
          <View style={styles.viewSectionTwo}>
            <Text style={[styles.value]}>
              {data?.data?.paidAmount?.currency}{" "}
              {data?.data?.paidAmount?.amount}
            </Text>
          </View>
        </View>
        <View style={styles.payment_type_Row}>
          <View style={styles.viewSectionOne}>
            <Text style={[styles.label]}>Description</Text>
          </View>
          <View style={styles.viewSectionTwo}>
            <Text style={[styles.value]}>{data?.data?.paymentType}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <>
      {isLoading && <Loader />}
      <ScrollView>
        <HeaderInnerPage
          title="Payment History"
          onPressBack={() => navigation.goBack()}
          showCloseButton={false}
        ></HeaderInnerPage>
        <View style={[styles.bodyContainer]}>
          {data?.items?.map((item, index) => {
            return (
              <View style={[styles.container]} key={index}>
                {index > 0 && <View style={[styles.divider]} />}
                <HistoryCard key={index} data={item} index={index} />
              </View>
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
            showErrorModal(false);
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

export { PaymentHistory };
