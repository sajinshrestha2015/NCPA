import { COLORS } from "@metlife-one/colors/src";
import { Dimensions, StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'

export const styles = StyleSheet.create({
  container: {
    height: 90,
    width: Dimensions.get("screen").width,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.white,
    borderBottomColor: '#00000029',
    borderWidth: 0.5
  },
  title: {
    width: wp(30),
    height: 60,
    resizeMode: 'contain',
    alignSelf: 'center',
  }
});
