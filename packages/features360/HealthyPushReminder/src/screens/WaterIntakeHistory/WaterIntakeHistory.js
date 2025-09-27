import React, { useState, useEffect, useContext } from "react";
import {
  View,
  ScrollView,
  SafeAreaView,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

import moment from "moment";
import { isEmpty } from "lodash";

import * as assets from "@metlife-one/assets";
import { HeaderInnerPage } from "@metlife-one/header/src";
import { useAuth } from "@metlife-apac/react-hooks";

import { getTheDates } from "../../helper/dateHelper";
import TodayHistory from "./TodayHistory";
import WeekHistory from "./WeekHistory";
import MonthHistory from "./MonthHistory";
import YearHistory from "./YearHistory";
import selectTables from "../../options/sqliteDatabase/selectTables";
import { tableEnum } from "../../options/sqliteDatabase/constant";
import styles from "./WaterIntakeHistoryStyle";

const tabDatas = ["Today", "Week", "Month", "Year"];
const WaterIntakeHistory = ({ navigation }) => {
  const [selectTab, setSelectTab] = useState("Today");
  const [goal, setGoal] = useState(8);

  const [todayData, settodayData] = useState([]);
  const [todayDataArray, settodayDataArray] = useState([]);

  const [weeklyData, setweeklyData] = useState([]);
  const auth = useAuth();
  const [monthData, setmonthData] = useState([]);
  const [firstDrinkRecord, setFirstDrinkRecord] = useState(false);
  const [yearData, setyearData] = useState([]);
  const [lastupdatedTime, setLastUpdatedDate] = useState(
    moment().format("YYYY-MM-DD HH:mm:ss")
  );

  const selectGoalData = async () => {
    const goal = await selectTables(
      tableEnum.waterIntake,
      false,
      {
        user_id: auth?.profile?.userName,
      },
      1
    );

    if (isEmpty(goal)) {
    } else {
      setGoal(goal[0]?.goal);
    }
  };
  const selectTodayDrinkWaterData = async () => {
    const data = await selectTables(
      tableEnum.reminderNotification,
      false,
      {
        user_id: auth?.profile?.userName,
        "DATE(date_time)": moment().format("YYYY-MM-DD"),
        reminder_status: "taken",
      },
      false,
      ", strftime('%H', date_time) AS Hour, COUNT(reminder_status) AS Count",
      "GROUP BY Hour"
    );
    settodayData(
      [
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20, 21, 22, 23, 24,
      ].map((v, i) => {
        let k = data.filter((l) => l.Hour == v);
        const availData = isEmpty(k) ? { Count: 0 } : k[0];
        if (availData?.date_time) {
          setLastUpdatedDate(availData?.date_time);
        }
        return {
          value: (availData?.Count * 250).toString(),
          label: [0, 6, 12, 18, 24].includes(v) ? v?.toString() : "",
          color:
            availData?.Count * 250 > 250
              ? assets.secondaryTealishColor
              : assets.secondaryBerrishColor,
          ml: (availData?.Count * 250).toString(),
        };
      })
    );
    const dataArray = await selectTables(
      tableEnum.reminderNotification,
      false,
      {
        user_id: auth?.profile?.userName,
        "DATE(date_time)": moment().format("YYYY-MM-DD"),
        reminder_status: "taken",
      },
      false
    );
    settodayDataArray(
      dataArray
        .sort((a, b) => {
          const data =
            moment(b.date_time, "YYYY-MM-DD HH:mm:ss").toDate() -
            moment(a.date_time, "YYYY-MM-DD HH:mm:ss").toDate();

          return data;
        })
        .map((v) => {
          return {
            value: "250",
            ml: "250",
            time: moment(v?.date_time, "YYYY-MM-DD HH:mm:ss").format("hh:mm A"),
          };
        })
    );

    return data;
  };
  const selectWeekDrinkWaterData = async () => {
    const data = await selectTables(
      tableEnum.reminderNotification,
      false,
      {
        user_id: auth?.profile?.userName,
        "strftime('%W', date_time)": moment().week().toString(),
        reminder_status: "taken",
      },
      false,
      ", strftime('%w', date_time) AS Day, strftime('%W', date_time) AS Week, COUNT(reminder_status) AS Count",
      "GROUP BY Day"
    );

    setweeklyData(
      await Promise.all(
        ["0", "1", "2", "3", "4", "5", "6"].map(async (v, i) => {
          let k = data.filter((l) => l.Day == v);
          const availData = isEmpty(k) ? { Count: 0 } : k[0];
          const dataByTimeUnit = await selectTables(
            tableEnum.reminderNotification,
            false,
            {
              user_id: auth?.profile?.userName,
              "strftime('%w', date_time)": v,
              reminder_status: "taken",
            },
            false,
            ", strftime('%w', date_time) AS Day,strftime('%H:%M', date_time) AS time, strftime('%W', date_time) AS Week, COUNT(reminder_status) AS Count",
            "GROUP BY time"
          );

          return {
            value: availData?.Count * 250,
            label: moment().day(v).format("ddd"),
            color:
              availData?.Count * 250 >= goal * 250
                ? assets.secondaryTealishColor
                : assets.secondaryBerrishColor,
            dataByTimeUnit: dataByTimeUnit
              .sort((a, b) => {
                const data =
                  moment(b.date_time, "YYYY-MM-DD HH:mm:ss").toDate() -
                  moment(a.date_time, "YYYY-MM-DD HH:mm:ss").toDate();

                return data;
              })
              .map((k) => {
                return {
                  ml: k?.Count * 250,
                  time: moment(k?.date_time, "YYYY-MM-DD HH:mm:ss").format(
                    "hh:mm A"
                  ),
                };
              }),
          };
        })
      )
    );

    return data;
  };
  const daysInAMonth = moment(
    `${moment().year()}-${moment().month()}`,
    "YYYY-M"
  ).daysInMonth();
  const selectMonthDrinkWaterData = async () => {
    const data = await selectTables(
      tableEnum.reminderNotification,
      false,
      {
        user_id: auth?.profile?.userName,
        "strftime('%Y', date_time)": moment().year().toString(),
        "strftime('%m', date_time)": moment()
          .year(moment().year())
          .month(moment().month())
          .startOf()
          .format("MM")
          .toString(),
        reminder_status: "taken",
      },
      false,
      ", strftime('%W', date_time) AS Week, strftime('%m', date_time) AS Month, COUNT(reminder_status) AS Count, strftime('%Y', date_time) AS Year, ((CAST(strftime('%d', date_time) AS INTEGER) - 1) / 7) + 1 AS Week_range",
      " GROUP BY strftime('%Y', date_time),strftime('%m', date_time), Week_range ORDER BY strftime('%Y', date_time),strftime('%m', date_time), Week_range"
    );

    const numberOfWeekInCurrentMonthArray = Array.from(
      {
        length: Math.ceil(daysInAMonth / 7),
      },
      (_, index) => index + 1
    );
    setmonthData(
      await Promise.all(
        numberOfWeekInCurrentMonthArray.map(async (v, i) => {
          let k = data.filter((l) => Math.floor(l.Week_range) == v);
          const availData = isEmpty(k) ? { Count: 0 } : k[0];
          const dataByTimeUnit = await selectTables(
            tableEnum.reminderNotification,
            false,
            {
              user_id: auth?.profile?.userName,
              "strftime('%Y', date_time)": moment().year().toString(),
              Week_range: v?.toString(),
              "strftime('%m', date_time)": moment()
                .year(moment().year())
                .month(moment().month())
                .startOf()
                .format("MM")
                .toString(),

              reminder_status: "taken",
            },
            false,
            ", strftime('%d', date_time) AS Day, strftime('%W', date_time) AS Week, strftime('%m', date_time) AS Month, COUNT(reminder_status) AS Count, strftime('%Y', date_time) AS Year, CAST(((CAST(strftime('%d', date_time) AS INTEGER) - 1) / 7) + 1 AS VARCHAR) AS Week_range",
            " GROUP BY Day ORDER BY strftime('%Y', date_time),strftime('%m', date_time), DAY"
          );
          // const dataByTimeUnit = [];

          return {
            value: (availData?.Count * 250) / 7,
            label: "Week " + v,
            color:
              availData?.Count * 250 >= goal * 250 * 7
                ? assets.secondaryTealishColor
                : assets.secondaryBerrishColor,
            dataByDateUnit: dataByTimeUnit
              .sort((a, b) => {
                const data =
                  moment(b.date_time, "YYYY-MM-DD HH:mm:ss").toDate() -
                  moment(a.date_time, "YYYY-MM-DD HH:mm:ss").toDate();

                return data;
              })
              .map((k) => {
                return {
                  ml: k?.Count * 250,
                  date: moment(k?.date_time, "YYYY-MM-DD HH:mm:ss").format(
                    "DD MMM, YYYY"
                  ),
                };
              }),
          };
        })
      )
    );

    return data;
  };
  const selectYearDrinkWaterData = async () => {
    const data = await selectTables(
      tableEnum.reminderNotification,
      false,
      {
        user_id: auth?.profile?.userName,
        "strftime('%Y', date_time)": moment().year().toString(),
        reminder_status: "taken",
      },
      false,
      ", strftime('%W', date_time) AS Week, strftime('%m', date_time) AS Month, COUNT(reminder_status) AS Count, strftime('%Y', date_time) AS Year, ((CAST(strftime('%d', date_time) AS INTEGER) - 1) / 7) + 1 AS Week_range",
      " GROUP BY strftime('%Y', date_time),strftime('%m', date_time) ORDER BY strftime('%Y', date_time),strftime('%m', date_time)"
    );

    const numberOfMonthsInAYear = Array.from(
      {
        length: 12,
      },
      (_, index) => index + 1
    );

    setyearData(
      await Promise.all(
        numberOfMonthsInAYear.map(async (v, i) => {
          let k = data.filter((l) => Math.floor(l.Month) == v);
          const availData = isEmpty(k) ? { Count: 0 } : k[0];

          const dataByTimeUnit = await selectTables(
            tableEnum.reminderNotification,
            false,
            {
              user_id: auth?.profile?.userName,
              "strftime('%Y', date_time)": moment(
                moment().year() + " " + v,
                "YYYY M"
              )
                .year()
                .toString(),
              "strftime('%m', date_time)": moment(
                "2023 " + v,
                "YYYY MM"
              ).format("MM"),
              reminder_status: "taken",
            },
            false,
            ", strftime('%W', date_time) AS Week, strftime('%m', date_time) AS Month, COUNT(reminder_status) AS Count, strftime('%Y', date_time) AS Year, ((CAST(strftime('%d', date_time) AS INTEGER) - 1) / 7) + 1 AS Week_range",
            " GROUP BY strftime('%Y', date_time),strftime('%m', date_time),Week_range ORDER BY strftime('%Y', date_time),strftime('%m', date_time),Week_range"
          );
          return {
            value: (availData?.Count * 250) / 30,
            label: moment.months(v - 1).charAt(0),
            color:
              availData?.Count * 250 >= goal * 250 * 365
                ? assets.secondaryTealishColor
                : assets.secondaryBerrishColor,
            dataByTimeUnit: dataByTimeUnit
              .sort((a, b) => {
                const data =
                  moment(b.date_time, "YYYY-MM-DD HH:mm:ss").toDate() -
                  moment(a.date_time, "YYYY-MM-DD HH:mm:ss").toDate();

                return data;
              })
              .map((k) => {
                return {
                  ml: k?.Count * 250,
                  fromDate: getTheDates(
                    k?.Year,
                    k?.Month,
                    k?.Week_range
                  )?.start?.format("DD MMM, YYYY"),
                  toDate: getTheDates(
                    k?.Year,
                    k?.Month,
                    k?.Week_range
                  )?.end?.format("DD MMM, YYYY"),
                };
              }),
          };
        })
      )
    );

    return data;
  };
  const getTheFristDrankWater = () => {
    selectTables(
      tableEnum.reminderNotification,
      false,
      {
        user_id: auth?.profile?.userName,
        reminder_status: "taken",
        reminder_type: "drink-water",
      },
      false,
      "",
      "ORDER BY date_time ASC"
    ).then((data) => {
      setFirstDrinkRecord(isEmpty(data) ? false : data[0]);
    });
  };
  useEffect(() => {
    selectTodayDrinkWaterData();
    selectGoalData();
    selectWeekDrinkWaterData();
    selectMonthDrinkWaterData();
    selectYearDrinkWaterData();
    getTheFristDrankWater();
  }, []);
  const difference = moment().diff(
    moment(firstDrinkRecord?.date_time, "YYYY-MM-DD HH:mm:ss"),
    "day"
  );
  const weeklyCount =
    firstDrinkRecord == false
      ? moment().day() + 1
      : difference >= moment().day() + 1
      ? moment().day() + 1
      : difference + 1;
  const monthCount =
    firstDrinkRecord == false
      ? moment().date()
      : difference >= daysInAMonth
      ? daysInAMonth
      : difference + 1;
  const yearCount =
    firstDrinkRecord == false
      ? moment().date()
      : difference >= 365
      ? 365
      : difference + 1;
  return (
    <View style={styles.main}>
      <HeaderInnerPage
        title="Water Intake History"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />

      <View style={styles.tabView}>
        {tabDatas.map((item, index) => (
          <TouchableOpacity
            testID={"time-selection-btn-" + index}
            accessibilityLabel={"time-selection-btn-" + index}
            onPress={() => setSelectTab(item)}
            style={[
              styles.tabWrap,
              {
                borderWidth: selectTab === item ? 0 : 1.5,
                borderColor: assets.neutralDarkColor,
                backgroundColor:
                  selectTab === item
                    ? assets.activePrimaryDarkColor
                    : assets.textLightColor,
              },
            ]}
          >
            <Text
              style={[
                styles.tabTxt,
                {
                  color:
                    selectTab === item
                      ? assets.textLightColor
                      : assets.textDarkColor,
                },
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp(3) }}
      >
        {selectTab === "Today" && (
          <TodayHistory
            averageIntake={todayData.reduce((total, v) => {
              return total + parseFloat(v?.value);
            }, 0)}
            barData={todayData}
            totalWaterIntakeValue={goal * 250}
            dateArray={todayDataArray.filter((x) => x.time !== undefined)}
            lastupdatedTime={moment(lastupdatedTime, "YYYY-MM-DD").format(
              "YYYY-MM-DD"
            )}
            from={moment().format("D MMM YYYY")}
            // to={moment().format("D MMM YYYY")}
            referenceLine1Position={250}
          />
        )}
        {selectTab === "Week" && (
          <WeekHistory
            barData={weeklyData}
            averageIntake={(
              weeklyData.reduce((sum, v) => {
                return sum + parseFloat(v?.value);
              }, 0) / weeklyCount
            ).toFixed()}
            totalWaterIntakeValue={goal * 250 * 7} //how many days in that week
            lastupdatedTime={moment(lastupdatedTime, "YYYY-MM-DD").format(
              "YYYY-MM-DD"
            )}
            from={moment()
              .year(moment().year())
              .week(moment().week())
              .startOf("week")
              .format("D MMM YYYY")}
            to={moment()
              .year(moment().year())
              .week(moment().week())
              .endOf("week")
              .format("D MMM YYYY")}
            referenceLine1Position={goal * 250}
          />
        )}
        {selectTab === "Month" && (
          <MonthHistory
            barData={monthData}
            averageIntake={(
              (monthData.reduce((sum, v) => {
                return sum + parseFloat(v?.value);
              }, 0) *
                7) /
              monthCount
            ).toFixed()}
            totalWaterIntakeValue={goal * 250 * daysInAMonth} ///how many days in month
            lastupdatedTime={moment(lastupdatedTime, "YYYY-MM-DD").format(
              "YYYY-MM-DD"
            )}
            from={moment()
              .year(moment().year())
              .month(moment().month())
              .startOf("month")
              .format("D MMM YYYY")}
            to={moment()
              .year(moment().year())
              .month(moment().month())
              .endOf("month")
              .format("D MMM YYYY")}
            referenceLine1Position={goal * 250}
          />
        )}
        {selectTab === "Year" && (
          <YearHistory
            barData={yearData}
            averageIntake={(
              (yearData.reduce((sum, v) => {
                return sum + parseFloat(v?.value);
              }, 0) *
                30) /
              yearCount
            ).toFixed()}
            totalWaterIntakeValue={goal * 250 * 365} ///how many days in month
            lastupdatedTime={moment(lastupdatedTime, "YYYY-MM-DD").format(
              "YYYY-MM-DD"
            )}
            from={moment()
              .year(moment().year())
              .startOf("year")
              .format("D MMM YYYY")}
            to={moment()
              .year(moment().year())
              .endOf("year")
              .format("D MMM YYYY")}
            referenceLine1Position={goal * 250}
          />
        )}
      </ScrollView>
    </View>
  );
};

export default WaterIntakeHistory;
