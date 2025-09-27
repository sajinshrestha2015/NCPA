import React, { useState, useEffect, useContext } from "react";
import { View, StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { BarChart } from "react-native-gifted-charts";

import * as assets from "@metlife-one/assets";
import { ShowGraphBoxData } from "@metlife-one/showgraphboxdata";
import { ShowLastUpdatedIntake } from "@metlife-one/showlastupdatedintake";

const TodayHistory = ({
  barData = [],
  from,
  to = false,
  lastupdatedTime,
  averageIntake,
  waterIntakeValue,
  totalWaterIntakeValue = 2000,
  dateArray = [],
  referenceLine1Position = 250,
}) => {
  const barWidth = wp(3); //max 7 min according to the data brackets
  const barGap = wp(0.5);
  const initialSpace = wp(1.5);
  const barheight = hp(25);
  const maxValue = barData.reduce((maxVal, v) => {
    return Math.max(maxVal, v.value);
  }, 0);

  return (
    <View>
      <ShowLastUpdatedIntake
        from={from}
        to={to}
        lastupdatedTime={lastupdatedTime}
        averageIntake={averageIntake}
        achievedGoal={averageIntake >= totalWaterIntakeValue}
      />
      <View style={styles.barWrap}>
        <BarChart
          data={barData} // data
          maxValue={maxValue} //y axis maximum value
          noOfSections={2}
          frontColor={assets.primaryColor} //barcolor
          backgroundColor={assets.textLightColor}
          barWidth={barWidth} //bar width
          height={barheight}
          spacing={barGap} //space between two bars
          initialSpacing={initialSpace} //space between y axis and first bar
          lineBehindBars={true}
          width={wp(90)}
          xAxisLength={wp(90)}
          showReferenceLine1={true}
          referenceLine1Config={{
            color: assets.secondaryTealishColor,
            dashWidth: 3,
            dashGap: 15,
            width: wp(87.5),
            thickness: 2,
            labelTextStyle: {
              fontSize: wp(2.5),
              right: wp(0),
              color: assets.secondaryTealishColor,
              // marginTop: hp(-1.5),
              fontFamily: assets.fontFamily.NotoSans.SemiBold,
            },
            labelText: "250",
          }}
          referenceLine1Position={referenceLine1Position}
          rulesType="solid"
          barStyle={styles.chartContainer}
          // barBorderRadius={wp(8)}
          // roundedBottom={true}
          yAxisLabelWidth={wp(10)}
          xAxisColor={assets.neutralDarkColor}
          labelWidth={wp(3.7)}
          yAxisTextStyle={styles.styleTxtY}
          xAxisLabelTextStyle={styles.styleTxtX}
          yAxisThickness={0} //to show sline of y-axis
          disableScroll={true}
          autoShiftLabels={true}
          sideColor={"red"}
          sideWidth={wp(5)}

          // barWidth={barWidth} //bar width
          // noOfSections={2}
          // height={barheight}
          // spacing={barGap} //space between two bars
          // initialSpacing={initialSpace} //space between y axis and first bar
          // lineBehindBars={true}
          // width={wp(81)}
          // xAxisLength={wp(81)}
          // yAxisThickness={0} //y axis ko line dekahunay
          // showReferenceLine1={true}
          // referenceLine1Config={{
          //   color: assets.secondaryTealishColor,
          //   dashWidth: 3,
          //   dashGap: 15,
          //   width: wp(82),
          //   thickness: 2,
          // }}
          // referenceLine1Position={referenceLine1Position}
          // rulesType="solid"
          // barStyle={styles.chartContainer}
          // yAxisLabelWidth={wp(10)}
          // xAxisColor={assets.neutralDarkColor}
          // yAxisTextStyle={styles.styleTxtY}
          // disableScroll={true}
          // autoShiftLabels={true}
          // labelTextStyle={styles.styleTxtX}
        />

        <View style={[styles.boxView, { backgroundColor: "white" }]}>
          <ShowGraphBoxData
            showCloseIcon={false}
            waterIntakeValue={averageIntake}
            consumedGoal={parseInt(averageIntake)}
            totalGoal={totalWaterIntakeValue}
            totalWaterIntakeValue={parseInt(averageIntake)}
            dateArray={Object.values(
              dateArray.reduce((result, obj) => {
                const { time, ml } = obj;
                if (result[time]) {
                  result[time].ml += Number(ml);
                } else {
                  result[time] = { time, ml: Number(ml) };
                }
                return result;
              }, {})
            )}
            gap="Daily"
          />
        </View>
      </View>
    </View>
  );
};

export default TodayHistory;

const styles = StyleSheet.create({
  styleTxtY: {
    color: assets.textDarkColor,
    fontSize: wp(2.5),
  },
  styleTxtX: { color: assets.textDarkColor, fontSize: wp(2.5) },
  barWrap: {
    backgroundColor: assets.textLightColor,
    //paddingLeft: wp(2),
    paddingBottom: hp(5),
  },
  boxView: {
    backgroundColor: assets.neutralColor,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    marginTop: hp(8),
    height: "100%",
  },
  chartContainer: {
    borderTopRightRadius: 13,
    borderTopLeftRadius: 13, // Border radius for the chart container
    overflow: "hidden",
  },
});
