import React from "react";
import PropTypes from "prop-types";
import * as StoreReview from "react-native-store-review";
import OpinatView from "@metlife-one/opinat-view";
import { Modal } from "@metlife-one/modal";

const OpinatWebview = ({
  visible = false,
  onPressClose = () => {},
  title,
  internal_code = "110",
}) => {
  return (
    <Modal isVisible={false} onPressClose={onPressClose} title={"App Review"}>
      <OpinatView
        opinatURL={
          "https://bo-emea.opinat.com/index.php/survey/noapiqr?user=interface_mtlnepal&pass=dd7cdae3f63540c1b4b91a51552b4e2207c62176c186df0ede339bb88b529975&nif=MTL09&centro=9655&campanya=4774&oleada=113685&idm=en&codi_intern=" +
          internal_code
        }
        onOpinatSubmit={(rating) => {
          if (rating == 5) {
            // openReviewInStore();
            StoreReview.requestReview();
          }
          onPressClose();
        }}
      ></OpinatView>
    </Modal>
  );
};

OpinatWebview.propTypes = {
  visible: PropTypes.bool,
  onPressClose: PropTypes.func,
  title: PropTypes.string,
};

export default OpinatWebview;
