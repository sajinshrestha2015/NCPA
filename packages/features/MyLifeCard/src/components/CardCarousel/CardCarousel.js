import React, { useState } from "react";
import { FlatList } from "react-native";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
import { Card } from "../Card/Card";

export const CardCarousel = ({ data }) => {
  const [showModal, setShowModal] = useState(false);
  const [url, setUrl] = useState(null);
  const [title, setTitle] = useState(null);
  return (
    <>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToAlignment="center"
        contentContainerStyle={{
          paddingVertical: 20,
          paddingHorizontal: 8,
        }}
        data={data}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <Card
            title={item.title}
            description={item.description}
            image={item.image}
            icon={item.icon}
            buttonText="View More"
            onPressButtonText={() => {
              setShowModal(true);
              setUrl(item.url);
              setTitle(item.title);
            }}
          />
        )}
      />
      <ModalWithWebview
        isVisible={showModal}
        hyperlink={url}
        title={title}
        onPressClose={() => {
          setShowModal(false);
          setUrl(null);
          setTitle(null);
        }}
        onPressBackdrop={() => {
          setShowModal(false);
          setUrl(null);
          setTitle(null);
        }}
      />
    </>
  );
};
