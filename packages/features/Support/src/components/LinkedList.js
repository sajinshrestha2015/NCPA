import React,{useState} from "react";
import PropTypes from "prop-types";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { COLORS } from "@metlife-one/colors";
import { fontFamily } from "@metlife-one/assets";
import { chevronright } from "../../assets";
import { ModalWithWebview } from "@metlife-one/modalwithwebview";
const link = "https://epay.metlife.com.np/";

export const LinkedList = ({
  navigation,
  data,
  listTitle,
  icon = chevronright,
  truncate,
}) => {
  const newData = truncate ? data.slice(0, 3) : data;
  const [isModelVisible, setShowModalVisible] = useState(false);
  return (
    <View style={[listTitle ? styles.container : styles.noContainer]}>
      {listTitle && <Text style={styles.title}>{listTitle}</Text>}
      {newData.map((d) => (
        <View
          key={d.faqTitle}
          style={[listTitle ? styles.list : styles.noTitleList]}
        >
          <TouchableOpacity
            style={styles.button}
            onPress={() =>{
              if(d.titleId=='premium online'){
               return setShowModalVisible(true)
              }
              navigation.navigate("FAQPage", {
                data: d,
              })}
            }
          >
            <Text style={styles.text}>{d.faqTitle ?? "Insert text"}</Text>
            <Image style={styles.icon} source={icon} />
          </TouchableOpacity>
        </View>
      ))}
       <ModalWithWebview
        isVisible={isModelVisible}
        title={null}
        hyperlink={link}
        onPressClose={() => {
          setShowModalVisible(false);
        }}
        onPressBackdrop={() => {
          setShowModalVisible(false);
        }}
      />
    </View>
  );
};

LinkedList.propTypes = {
  navigation: PropTypes.any,
  data: PropTypes.array,
  listTitle: PropTypes.string,
  icon: PropTypes.any,
  truncate: PropTypes.bool,
};

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray,
  },
  noContainer: {
    marginTop: 0,
    borderBottomWidth: 0,
  },
  title: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 19,
    color: COLORS.darkestgray,
    lineHeight: 24,
    marginBottom: 10,
  },
  text: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    color: COLORS.blue2,
    lineHeight: 22,
    width: wp(75),
  },
  list: {
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray,
  },
  noTitleList: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray,
    paddingHorizontal: wp(4),
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  icon: {
    resizeMode: "contain",
    width: 16,
    height: 16,
  },
});
