import React from "react";
import { FAQPageTemplate } from "../components/FAQPageTemplate";

export const FAQPage = ({ navigation, route }) => {
  const { data } = route.params;
  return <FAQPageTemplate navigation={navigation} data={data} />;
};
