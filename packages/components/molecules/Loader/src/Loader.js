import React from "react";
import PropTypes from "prop-types";

import { PreLoader } from "@metlife-one/preloader";
import { LazyLoader } from "@metlife-one/lazyloader";

const Loader = ({ type = "Preloader" }) => {
  return (
    <>
      {type === "Preloader" && <PreLoader />}
      {type === "Lazyloader" && <LazyLoader />}
    </>
  );
};

Loader.propTypes = {
  type: PropTypes.string,
};

export default Loader;
