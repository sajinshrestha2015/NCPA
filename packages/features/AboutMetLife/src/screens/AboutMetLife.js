import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { COLORS } from "@metlife-one/colors";
import { Card } from "../components/Card";
import { metlifeGlobal, metlifeNepal } from "../assets";

const data = [
  {
    title: "MetLife Global",
    description: `MetLife, Inc. (NYSE: MET), through its subsidiaries and affiliates (“MetLife”), is one of the world’s leading financial services companies, providing insurance, annuities, employee benefits and asset management to help its individual and institutional customers navigate their changing world.\n\nFounded in 1868, MetLife has operations in more than 40 markets globally and holds leading positions in the United States, Japan, Latin America, Asia, Europe and Middle East. For more information, visit `,
    image: metlifeGlobal,
  },
  {
    title: "MetLife Nepal",
    description: `MetLife Nepal is a branch of MetLife, Inc. operating in Nepal since 5 December 2001. As the first foreign company to be granted an insurance license in Nepal, MetLife is one of the leading Life Insurance, Accident & Health Insurance and Employee Benefits insurers in the country, providing attractive insurance protection and benefits at a competitive price.\n\nOur business centres around the heart of local communities, understanding their needs and providing them with help through our network of medical providers, managed-care facilities and banking partners. We have over 8,000 agents in Nepal who work hard to ensure each and every one of our customers find a plan perfectly suited to them.`,
    image: metlifeNepal,
  },
];

export const AboutMetLife = ({ navigation }) => {
  return (
    <>
      <HeaderInnerPage
        title="About MetLife"
        showBackButton={false}
        showCloseButton={true}
        onPressClose={() => navigation.goBack()}
      />
      <View style={styles.container}>
        {data.map((d) => (
          <Card
            key={d.title}
            title={d.title}
            description={d.description}
            image={d.image}
            onPress={() =>
              navigation.navigate("AboutMetLifeDetails", {
                data: d,
              })
            }
          />
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
});
