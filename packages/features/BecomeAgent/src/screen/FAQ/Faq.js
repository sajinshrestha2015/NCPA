import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  SafeAreaView,
  Linking,
} from "react-native";
import { MetLifeButton } from "@metlife-one/button";
import { Accordian } from "../../../../../components/atoms/Accordian/src";
import RenderHTML from "react-native-render-html";
import { Context, Provider } from "../../../Stores/faq/index";
import { useNavigation } from "@react-navigation/native";
import { useWindowDimensions } from "react-native";
import Config from "react-native-config";
import { COLORS } from "@metlife-one/colors";

const FaqScreen = ({ modelClick }) => {
  const [accordian, setAccordian] = useState({ one: false, two: false });
  const [faqData, setFaqData] = useState([]);
  const [isloading, setloading] = useState(false);
  const { width: contentWidth } = useWindowDimensions();
  var parsed_data = [];
  var final_response = [];
  var html = ``;

  const { fetchDATA } = useContext(Context);
  const navigation = useNavigation();

  useEffect(() => {
    getFAQList();
  }, []);
  const axiosConfig = {
    baseURL: Config.API_URL + "/become-agent/v1/content/faqs",
    timeout: 100000,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,PUT,POST,DELETE,PATCH,OPTIONS",
      "Access-Control-Allow-Headers":
        "Origin, Content-Type, Access-Control-Allow-Headers, Authorization, X-Auth-Token",
      "Content-Type": "application/json",
    },
  };

  const getFAQList = async () => {
    const result = await fetchDATA(axiosConfig);
    const myJSON = JSON.stringify(result.data.request._response);
    let obj = JSON.parse(myJSON);
    parsed_data = JSON.parse(JSON.parse(myJSON));
    final_response = parsed_data.faq;
    setFaqData(final_response);
    setloading(true);
  };

  return (
    <>
      <View style={{ flex: 1 }}>
        <View style={{ flex: 0.8, marginBottom: 20 }}>
          <ScrollView>
            {isloading ? (
              faqData.map((item, index) => {
                html = item.answer;
                return (
                  <Accordian key={item.id} title={item.question}>
                    <View style={{ padding: 12 }}>
                      <RenderHTML
                        tagsStyles={{
                          body: { color: COLORS.darkgray },
                        }}
                        contentWidth={contentWidth}
                        source={{ html }}
                      />
                    </View>
                  </Accordian>
                );
              })
            ) : (
              <View></View>
            )}
          </ScrollView>
        </View>
        <View style={{ flex: 0.2, paddingHorizontal: 16 }}>
          <MetLifeButton
            isFullWidth
            text="Join Us"
            onPress={() => {
              modelClick();
            }}
          />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
    backgroundColor: "gray",
    justifyContent: "center",
  },
  buttonContainer: {
    marginTop: 12,
    marginLeft: 8,
    marginRight: 8,
    flexDirection: "row",
    display: "flex",
  },
});

const Faq = ({ modelClick }) => {
  return (
    <Provider>
      <FaqScreen modelClick={modelClick} />
    </Provider>
  );
};
export default Faq;
