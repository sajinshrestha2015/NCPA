import React from "react";
import { View, Text, FlatList, Image } from "react-native";

import LinearGradient from "react-native-linear-gradient";

import style from "./ProductCard.styles";

const dummyImage = require("../assets/dummy.png");
const lifeCareImage = require("../assets/HeartConnect.png");

const Data = [
  {
    image: dummyImage,
    title: "LifeCare",
    description:
      "Provides coverage against 9 female-specific dreaded diseases.",
  },

  {
    image: dummyImage,
    title: "LifeCare",
    description:
      "Provides coverage against 9 female-specific dreaded diseases.",
  },
];

const ProductCard = ({
  item = Data,
  productDetail = "Product details",
  containerStyle = {},
  ...props
}) => {
  const renderProduct = ({ item }) => {
    return (
      <View style={{ ...style.productContainer, ...containerStyle }}>
        <Image
          resizeMode="cover"
          style={style.productImage}
          source={item?.image}
        />
        <View style={{ backgroundColor: "red" }}>
          <LinearGradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            colors={["#0090DA", "#0090DA", "#A4CE4E"]}
            style={{ height: 10 }}
          />
        </View>
        <View style={style.subContainer}>
          <View style={{ flex: 1 }}>
            <Text style={style.productTitle}>{item?.title}</Text>
            <Text style={style.prodDescription}>{item?.description}</Text>
            <Text style={style.prodDetailText}>{productDetail}</Text>
          </View>
          <Image
            resizeMode="contain"
            style={style.heartImage}
            source={lifeCareImage}
          />
        </View>
      </View>
    );
  };
  return (
    <FlatList
      horizontal
      contentContainerStyle={{ paddingHorizontal: 10 }}
      showsHorizontalScrollIndicator={false}
      data={item}
      renderItem={renderProduct}
    />
  );
};

export default ProductCard;
