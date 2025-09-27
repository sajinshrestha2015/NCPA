import { Dimensions, Image, Platform, Text, View } from "react-native";
import styles from "./BinahCamera.style";
import { hearticon, o2icon, error } from "../assets";
import { RNHoleView } from "react-native-hole-view";
export const Tabk = ({ heartRate, oxygenSaturation }) => {
  return (
    <View style={[styles.vitalCards]}>
      <View style={true ? styles.vitalCard : styles.vitalCardIos}>
        <Image source={hearticon} />
        <Text style={styles.textOverlay4}>Heart Rates</Text>
        <Text style={styles.textOverlay5}>{heartRate}</Text>
      </View>
      <View style={styles.separator} />
      {true && (
        <View style={styles.vitalCard}>
          <Image source={o2icon} />
          <Text style={styles.textOverlay4}>Oxygen Saturation</Text>
          <Text style={styles.textOverlay5}>{oxygenSaturation}</Text>
        </View>
      )}
    </View>
  );
};
export const InstructionPortion = ({
  screenInstructionTitle,
  screenInstruction,
  count,
  errIconVisibility,
}) => (
  <View style={[styles.containerOverlay, { alignSelf: "center" }]}>
    <Text style={styles.textOverlay2b}>{screenInstructionTitle}</Text>
    {!errIconVisibility && (
      <View style={styles.textOverlayView}>
        <Text style={styles.textOverlay2}>{Math.round(count)}</Text>
        <Text style={styles.textOverlay2b}>%</Text>
      </View>
    )}
    <Text style={styles.textOverlay3}>{screenInstruction}</Text>
  </View>
);
export const BinahHoleView = ({ screenWidth, screenHeight, strokeWidth }) => (
  <RNHoleView
    style={{
      position: "absolute",
      aspectRatio: 0.75,
      width: Dimensions.get("screen").width * 1,
      height: "100%",
      alignSelf: "center",
      backgroundColor: "black",
      opacity: 0.5,
    }}
    holes={[
      {
        x: screenWidth / 2 - screenWidth / 3.5,
        y:
          screenHeight / 3.5 -
          strokeWidth +
          strokeWidth / 3 -
          screenWidth / 3.5,
        width: screenWidth / 1.75,
        height: screenWidth / 1.75,
        borderRadius: screenWidth / 3.5,
      },
    ]}
  ></RNHoleView>
);
export const WarningCodes = ({
  sessionState,
  warningCode,
  errorCode,
  exception,
}) => (
  <View
    style={{
      position: "absolute",
      alignSelf: "center",
      marginTop: 16,
      width: "90%",
      borderWidth: 2,
      display: "none",
    }}
  >
    <Text style={{ fontFamily: "courier", fontSize: 24, color: "white" }}>
      State: {sessionState}
    </Text>
    <Text style={{ fontFamily: "courier", fontSize: 24, color: "yellow" }}>
      Warning code: {warningCode}
    </Text>
    <Text style={{ fontFamily: "courier", fontSize: 24, color: "red" }}>
      Error code: {errorCode}
    </Text>
    <Text style={{ fontFamily: "courier", fontSize: 16, color: "green" }}>
      Exception: {exception}
    </Text>
  </View>
);
