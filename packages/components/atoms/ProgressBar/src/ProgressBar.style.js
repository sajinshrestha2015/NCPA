import { StyleSheet } from 'react-native';
import { COLORS } from "@metlife-one/colors";

export default styles = (percentage) => 
  StyleSheet.create({
    progressbar: {
      backgroundColor: '#4CA9A0',
      height: 10,
      width: percentage ? percentage : '100%',
    },
    title: {
      color: COLORS.darkestgray,
      fontSize: 16,
      fontWeight: 'normal',
      paddingBottom: 16,
    }
});
