import React, { useState } from "react";
import { View, Text } from "react-native";
import PropTypes from "prop-types";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import { TierService } from "@metlife-one/tierservice";
import { ServiceTitleText } from "@metlife-one/servicetitletext";
import { Modal } from "@metlife-one/modal";

import * as assets from "@metlife-one/assets";

import styles from "./PathwayInformation.styles";

const PathwayInformation = ({
  title = "title",
  description = "description",
  basicData = [],
  standardData = [],
  premiumData = [],
  diamondData = [],
  // styleBox,
  titleBoxColor = [assets.primaryDarkColor],
  titleTxtColor = assets.textDarkColor,
  tier = "",
}) => {
  const [basicModal, setBasicModal] = useState(false);
  const [standardModal, setStandardModal] = useState(false);
  const [premiumModal, setPremiumModal] = useState(false);
  const [diamondModal, setDiamondModal] = useState(false);

  const PopupModal = ({ isVisible, onClickHandler, title, description }) => {
    return (
      <Modal
        isVisible={isVisible}
        onPressClose={onClickHandler}
        onPressBackdrop={onClickHandler}
        customContainerStyle={{
          height: "auto",
          paddingBottom: wp(16),
        }}
      >
        <View style={[styles.padding, { paddingTop: hp(2) }]}>
          <Text style={styles.titleTxt}>{title}</Text>
          <Text style={styles.info}>{description}</Text>
        </View>
      </Modal>
    );
  };

  return (
    <View>
      <ServiceTitleText
        backgroundColor={titleBoxColor}
        text={title}
        titleTxtColor={titleTxtColor}
      />

      <Text style={styles.description}>{description}</Text>

      <View>
        <View style={styles.serviceView}>
          <Text style={styles.serviceTxt}>Tier / Available Services</Text>
        </View>

        <TierService
          showCurrentBox={tier === "BASIC"}
          onPress={() => setBasicModal(true)}
          title="Basic"
          servicesData={basicData}
        />

        <TierService
          showCurrentBox={tier === "STANDARD"}
          onPress={() => setStandardModal(true)}
          title="Standard"
          servicesData={standardData}
        />

        <TierService
          showCurrentBox={tier === "PREMIUM"}
          onPress={() => setPremiumModal(true)}
          title="Premium"
          servicesData={premiumData}
        />

        <TierService
          showCurrentBox={tier === "DIAMOND" || tier === "PREMIUM_PLUS"}
          onPress={() => setDiamondModal(true)}
          title="Premium Plus"
          showBorder={false}
          servicesData={diamondData}
        />
      </View>

      <PopupModal
        isVisible={basicModal}
        title={"Basic"}
        description={"Available to all 360Health users."}
        onClickHandler={() => setBasicModal(false)}
      />

      <PopupModal
        isVisible={standardModal}
        title={"Standard"}
        description={`Exclusive access to policyholders* and their immediate family** with select discounts.${"\n"}${"\n"}* Policyholders with total life sum assured of Rs. 7 lakhs and Rs. 3,000 Protection Premium.${"\n"}** Immediate family members include spouse, children, parents and parents-in-law.`}
        onClickHandler={() => setStandardModal(false)}
      />

      <PopupModal
        isVisible={premiumModal}
        title={"Premium"}
        description={`Exclusive access to policyholders* and their immediate family** with select discounts.${"\n"}${"\n"}* Policyholders with total life sum assured of Rs. 10 lakhs and Rs. 5,000 Protection Premium.${"\n"}** Immediate family members include spouse, children, parents and parents-in-law.`}
        onClickHandler={() => setPremiumModal(false)}
      />

      <PopupModal
        isVisible={diamondModal}
        title={"Premium Plus"}
        description={`Exclusive access to policyholders* and their immediate family with select discounts.${"\n"}${"\n"}* Policyholders with total life sum assured of Rs. 20 Lakhs.`}
        onClickHandler={() => setDiamondModal(false)}
      />
    </View>
  );
};
TierService.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  basicData: PropTypes.array,
  standardData: PropTypes.array,
  premiumData: PropTypes.array,
  titleBoxColor: PropTypes.array,
  tier: PropTypes.string,
};

export default PathwayInformation;
