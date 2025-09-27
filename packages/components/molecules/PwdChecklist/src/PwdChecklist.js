import React, { memo } from "react";
import { View, Text, Image } from "react-native";
import style from "./PwdChecklist.styles";

const PwdChecklist = ({ pwdchecks }) => {
  const ListTag = () =>
    pwdchecks?.map((item) => (
      <View key={item.idx} style={style.container}>
        <Image style={style.icon} source={item.icon} />
        <Text style={[style.title, { color: item.fontColor }]}>
          {item.title}
        </Text>
      </View>
    ));

  return <ListTag />;
};

// export default PwdCriteria;
export default memo(PwdChecklist);
