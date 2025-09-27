import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { Accordian } from "@metlife-one/accordian";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";
import { HeaderInnerPage } from "@metlife-one/header";
import { EntryCard } from "@metlife-one/entrycard";
import { AccordianContent } from "./AccordianContent";
import { cards } from "../data/card-data";

export const FAQPageTemplate = ({
  navigation,
  data = {
    faqTitle: "",
    content: [
      {
        title: "",
        description: "",
        contactPerson: "",
        phone: "",
        ext: "",
        email: "",
      },
    ],
  },
}) => {
  return (
    <>
      <HeaderInnerPage
        title="Frequently Asked Questions"
        showBackButton={true}
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      <ScrollView>
        <Text style={styles.faqTitle}>{data.faqTitle}</Text>
        <ScrollView>
          {data.content.length > 0 &&
            data.content.map((d) => (
              <Accordian key={d.title} title={d.title}>
                <AccordianContent
                  description={d.description}
                  contacts={d.contacts}
                />
              </Accordian>
            ))}
        </ScrollView>
        {cards
          .filter((card) => card.title === "Need help?")
          .map((card) => (
            <EntryCard
              key={card.title}
              cardTitle={card.title}
              description={card.description}
              footerText={card.footer}
              icon={card.icon}
              customContainerStyle={{
                marginVertical: 15,
                marginHorizontal: 16,
              }}
              onCustomEntryCardPress={() => navigation.navigate("WriteToUs")}
            />
          ))}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  faqTitle: {
    backgroundColor: "#fff",
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 25,
    color: COLORS.darkestgray,
    lineHeight: 28,
    paddingVertical: 20,
    paddingLeft: 16,
    paddingRight: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray,
  },
});
