import React from "react";
import { Text, View, Image, ScrollView } from "react-native";
import PropTypes from "prop-types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import RenderHtml from "react-native-render-html";

import { Button } from "@metlife-one/button";
import { StickyCard } from "@metlife-one/stickycard";
import { thousandsSeparatorDigit } from "@metlife-one/helper";
import { Modal } from "@metlife-one/modal";

import styles from "./DoctorProfileStyle";
import { male, female } from "../assets";
import { isEmpty } from "lodash";

const DoctorProfile = ({
  showModal,
  clickHandler,
  image = null,
  docName = "Dr Ng Chung Kei",
  nmcNumber = false,
  hospital = false,
  qualificationList = "",
  docSpeciality = ["Internal Medicine", "test"],
  fee = "3000",
  onSelectPress = () => {},
  selected = false,
  docGender = "male",
  experienceList = "",
  trainingList = "",
}) => {
  const getSource = (data) => {
    return {
      html: data !== "" ? data : undefined,
    };
  };

  const renderDetails = (data) => {
    if (typeof data === "string" && data !== "") {
      return true;
    } else {
      return false;
    }
  };

  return (
    <Modal
      isVisible={showModal}
      onPressClose={clickHandler}
      onPressBackdrop={clickHandler}
      customContainerStyle={{
        height: hp(100),
      }}
      title={"Doctor's Profile"}
    >
      <View style={{ height: hp(66) }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            {image !== null ? (
              <Image source={{ uri: image }} style={styles.imgIcon} />
            ) : (
              <Image
                source={docGender === "female" ? female : male}
                style={styles.imgIcon}
              />
            )}

            <View style={styles.container1}>
              <Text style={styles.docName}>{docName}</Text>

              <View style={styles.specWrapper}>
                {docSpeciality?.map((item, index) => (
                  <View style={styles.specStyle} key={index}>
                    {/* {index !== docSpeciality?.length - 1 && ( */}
                    <View style={styles.styleDot} />
                    {/* )} */}
                    <Text style={styles.specTxt}>
                      {item?.title || item || ""}
                    </Text>
                  </View>
                ))}
              </View>

              {!isEmpty(nmcNumber) && (
                <Text style={styles.nmcTxt}>NMC No : {nmcNumber}</Text>
              )}
              {!isEmpty(hospital) && (
                <Text style={styles.nmcTxt}>{hospital}</Text>
              )}
            </View>
          </View>

          {renderDetails(qualificationList) && (
            <View style={styles.qualificationView}>
              <View style={styles.qualificationView1}>
                <Text style={styles.qualificationTxt}>Qualifications</Text>
              </View>

              <RenderHtml
                originWhitelist={["*"]}
                source={getSource(qualificationList)}
                baseStyle={styles.webTextStyle}
                contentWidth={wp(100)}
              />
            </View>
          )}

          {renderDetails(experienceList) && (
            <View style={styles.qualificationView}>
              <View style={styles.qualificationView1}>
                <Text style={styles.qualificationTxt}>Experience</Text>
              </View>

              <RenderHtml
                originWhitelist={["*"]}
                source={getSource(experienceList)}
                baseStyle={styles.webTextStyle}
                contentWidth={wp(100)}
              />
            </View>
          )}

          {renderDetails(trainingList) && (
            <View style={styles.qualificationView}>
              <View style={styles.qualificationView1}>
                <Text style={styles.qualificationTxt}>Training</Text>
              </View>

              <RenderHtml
                originWhitelist={["*"]}
                source={getSource(trainingList)}
                baseStyle={styles.webTextStyle}
                contentWidth={wp(100)}
              />
            </View>
          )}
        </ScrollView>
      </View>
      {/* <View style={styles.BottomView}>
        <View style={styles.BottomViewBox}>
          <StickyCard
            text="Per consultation"
            value={`Rs. ${thousandsSeparatorDigit(fee)}`}
            // subText="(covered by MetLife till 14th Oct 2023)"
            // strikeThroughValue={`Rs. ${thousandsSeparatorDigit(fee)}`}
          />

          <View style={{ paddingHorizontal: wp(4) }}>
            <Button
              text={selected ? "Unselect" : "Select"}
              primary={!selected}
              onPress={onSelectPress}
            />
          </View>
        </View>
      </View> */}

      <View style={styles.BottomViewBox}>
        <StickyCard
          text="Per consultation"
          value={`Rs. ${thousandsSeparatorDigit(fee)}`}
          // subText="(covered by MetLife till 14th Oct 2023)"
          // strikeThroughValue={`Rs. ${thousandsSeparatorDigit(fee)}`}
        />

        <View style={{ paddingHorizontal: wp(4) }}>
          <Button
            text={selected ? "Unselect" : "Select"}
            primary={!selected}
            onPress={() => onSelectPress(selected)}
          />
        </View>
      </View>
    </Modal>
  );
};

DoctorProfile.propTypes = {
  customContainerStyle: PropTypes.object,
  image: PropTypes.any,
  docName: PropTypes.string,
  nmcNumber: PropTypes.any,
  qualificationList: PropTypes.any,
  fee: PropTypes.any,
  docSpeciality: PropTypes.array,
  onSelectPress: PropTypes.func,
  selected: PropTypes.bool,
  docGender: PropTypes.string,
  experienceList: PropTypes.string,
  trainingList: PropTypes.string,
};

export default DoctorProfile;
