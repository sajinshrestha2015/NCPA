import React from "react";
import { ImageTextIconCard } from "@metlife-one/cards";
import { ContentWrapper } from "../components/ContentWrapper";

const HealthPlans = ({ data, setUrl, toggle }) => {
  return (
    <ContentWrapper>
      {data.map((item) => (
        <ImageTextIconCard
          key={item.id}
          icon={item.icon}
          cardTitle={item.name}
          description={item.description}
          footerText="View More"
          image={item.cardimage}
          ContainerStyle={{ marginTop: 15, width: "100%" }}
          onPress={() => {
            toggle();
            setUrl(item.link);
          }}
          ctaPress={() => {
            toggle();
            setUrl(item.link);
          }}
        ></ImageTextIconCard>
      ))}
    </ContentWrapper>
  );
};

export { HealthPlans };
