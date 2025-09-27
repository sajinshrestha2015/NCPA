import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { EntryCard } from "@metlife-one/entrycard";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";
import { Title } from "../components/Title";
import { Container } from "../components/Container";
import { LinkedList } from "../components/LinkedList";
import { cards } from "../data/card-data";
import faqs from "../data/faq-data.json";

export const Support = ({ navigation, route }) => {
  return (
    <>
      <HeaderInnerPage
        showLoginButton={true}
        title="Help & Support"
        showBackButton={false}
        showCloseButton={false}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <Container>
          <Title />
          <LinkedList
            listTitle="Frequently Asked Questions"
            data={faqs}
            navigation={navigation}
            truncate
          />
          <View style={styles.viewAllContainer}>
            <Text
              style={styles.viewAllBtn}
              onPress={() => navigation.navigate("SupportFAQ")}
            >
              View All
            </Text>
          </View>
        </Container>
        <View>
          {cards.map((card) => (
            <EntryCard
              key={card.title}
              cardTitle={card.title}
              description={card.description}
              footerText={card.footer}
              icon={card.icon}
              customContainerStyle={{ marginVertical: 5 }}
              onCustomEntryCardPress={() => {
                navigation.navigate(card.navigateTo);
              }}
            />
          ))}
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  viewAllContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
  },
  viewAllBtn: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 14,
    color: COLORS.blue2,
  },
});
