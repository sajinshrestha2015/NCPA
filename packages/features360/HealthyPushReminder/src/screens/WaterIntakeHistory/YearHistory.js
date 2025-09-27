import React, { useState, useEffect, useContext } from "react";
import { View, StyleSheet, Text } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { BarChart } from "react-native-gifted-charts";

import * as assets from "@metlife-one/assets";
import { ShowGraphBoxData } from "@metlife-one/showgraphboxdata";
import { ShowLastUpdatedIntake } from "@metlife-one/showlastupdatedintake";
import { ShowPointer } from "@metlife-one/showpointer";

const YearHistory = ({
  barData,
  from,
  to,
  lastupdatedTime,
  averageIntake,
  totalWaterIntakeValue = 250 * 365 * 8,
  referenceLine1Position = 60000,
}) => {
  const barWidth = wp(2);
  const barGap = wp(5);
  const initialSpace = wp(3);
  const barheight = hp(25);
  const [selectedBarIndex, setSelectedBarIndex] = useState([]);
  const [showIndicator, setShowIndicator] = useState(false);
  const [pointerPosition, setPointerPosition] = useState();
  const [xAxisLabelFontWeight, setXAxisLabelFontWeight] = useState(
    assets.fontFamily.NotoSans.Regular
  );

  const [barPosition, setBarPosition] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const maxValue = barData.reduce((maxVal, v) => {
    return Math.max(maxVal, v.value);
  }, 0);

  const handleBarPress = (index, event) => {
    setShowIndicator(true);

    setSelectedBarIndex(index);

    const pointerPosition = {
      left:
        // initialSpace / 2 +
        (index == 0 ? 0 : index * barWidth) +
        (index == 0 ? 0 : index * barGap) -
        10, // Adjust the position of the pointer
    };
    setPointerPosition(pointerPosition);
    setData(
      barData.map((v, i) => {
        if (i == index) {
          v.frontColor = v?.color;
          v.labelTextStyle = styles.styleTxtX1;
        } else {
          v.frontColor = assets.primaryColor;
          v.labelTextStyle = styles.styleTxtX;
        }
        return v;
      })
    );

    setXAxisLabelFontWeight(assets.fontFamily.NotoSans.Bold);
  };

  const showData = () => {
    if (selectedBarIndex !== null) {
      const selectedData = barData[selectedBarIndex];

      return (
        <ShowGraphBoxData
          dateInterval={true}
          closeHandler={() => {
            setData(
              barData.map((v, i) => {
                v.frontColor = assets.primaryColor;
                v.labelTextStyle = styles.styleTxtX;
                return v;
              })
            );
            setShowIndicator(false);
          }}
          waterIntakeValue={selectedData?.value}
          totalWaterIntakeValue={selectedData?.value * 30}
          dateArray={selectedData?.dataByTimeUnit}
          consumedGoal={parseInt(averageIntake)}
          totalGoal={totalWaterIntakeValue / 365}
          gap="Monthly"
        />
      );
    }
  };

  const [data, setData] = useState(barData);
  useEffect(() => {
    setData(
      barData.map((v) => {
        v.frontColor = assets.primaryColor;
        v.labelTextStyle = styles.styleTxtX;

        return v;
      })
    );
  }, []);

  return (
    <View>
      <ShowLastUpdatedIntake
        from={from}
        to={to}
        lastupdatedTime={lastupdatedTime}
        averageIntake={averageIntake}
        subtitle={"AVG. Intake / Day"}
        achievedGoal={averageIntake >= referenceLine1Position}
      />
      <View style={styles.barWrap}>
        <BarChart
          data={data} // data
          maxValue={
            maxValue > referenceLine1Position
              ? maxValue
              : referenceLine1Position
          } //y axis maximum value
          onPress={(event, index) => handleBarPress(index, event)}
          frontColor={assets.primaryColor} //barcolor
          backgroundColor={assets.textLightColor}
          barWidth={barWidth} //bar width
          noOfSections={2}
          height={barheight}
          spacing={barGap} //space between two bars
          initialSpacing={initialSpace} //space between y axis and first bar
          lineBehindBars={true}
          horizontalRulesStyle={{ color: "red" }}
          width={wp(90)}
          xAxisLength={wp(90)}
          yAxisThickness={0} //y axis ko line dekahunay
          showReferenceLine1={true}
          referenceLine1Config={{
            color: assets.secondaryTealishColor,
            dashWidth: 3,
            dashGap: 15,
            width: wp(85.5),
            thickness: 2,
            labelTextStyle: {
              fontSize: wp(2.5),
              right: wp(0),
              color: assets.secondaryTealishColor,
              // marginTop: hp(-1.5),
              fontFamily: assets.fontFamily.NotoSans.SemiBold,
            },
            labelText: referenceLine1Position,
          }}
          referenceLine1Position={referenceLine1Position}
          rulesType="solid"
          barStyle={styles.chartContainer}
          yAxisLabelWidth={wp(10)}
          xAxisColor={assets.neutralDarkColor}
          labelWidth={wp(2.6)}
          yAxisTextStyle={styles.styleTxtY}
          //xAxisLabelTextStyle={styles.styleTxtX}
          xAxisLabelTextStyle={{
            color: assets.red,
            fontSize: wp(2.5),
            marginLeft: wp(1.3),
            fontFamily: assets.fontFamily.NotoSans.Regular,
          }}
          disableScroll={true}
          autoShiftLabels={true}
          labelTextStyle={styles.styleTxtX}
        />

        {showIndicator && (
          <View style={styles.boxView}>
            <ShowPointer pointerPosition={pointerPosition} />
            {showData()}
          </View>
        )}
      </View>
    </View>
  );
};

export default YearHistory;

const styles = StyleSheet.create({
  styleTxtY: {
    color: assets.textDarkColor,
    fontSize: wp(2.5),
    marginRight: wp(1),
  },
  styleTxtX: {
    color: assets.textDarkColor,
    fontSize: wp(2.5),
    marginLeft: wp(1.3),
    fontFamily: assets.fontFamily.NotoSans.Regular,
  },
  styleTxtX1: {
    color: assets.textDarkColor,
    fontSize: wp(2.5),
    marginLeft: wp(1.5),
    fontFamily: assets.fontFamily.NotoSans.Bold,
  },
  barWrap: {
    backgroundColor: assets.textLightColor,
    paddingLeft: wp(2),
    paddingBottom: hp(8),
  },
  boxView: {
    backgroundColor: assets.textLightColor,
    paddingHorizontal: wp(4),
    borderWidth: 2,
    borderRadius: wp(2),
    borderColor: assets.activePrimaryDarkColor,
    paddingVertical: hp(2),
    marginHorizontal: wp(4),

    marginTop: hp(6),
  },
  chartContainer: {
    borderTopRightRadius: 13,
    borderTopLeftRadius: 13, // Border radius for the chart container
    overflow: "hidden",
  },
});
