import React from "react";
import { ImageTextIconCard } from "@metlife-one/cards";
import { ContentWrapper } from "../components/ContentWrapper";

const SavingsAndInvestmentsPlans = ({ data, setUrl, toggle }) => {
  const length = data?.length;
  return (
    <ContentWrapper>
      {data.map((item, index) => (
        <ImageTextIconCard
          key={item.id}
          icon={item.icon}
          cardTitle={item.name}
          description={item.description}
          footerText="View More"
          image={item.cardimage}
          ContainerStyle={{
            marginTop: 15,
            width: "100%",
            marginBottom: index === length - 1 ? 20 : 0,
          }}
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

export { SavingsAndInvestmentsPlans };
