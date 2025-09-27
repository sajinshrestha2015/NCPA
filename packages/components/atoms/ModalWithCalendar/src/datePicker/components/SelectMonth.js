import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Animated,
  TouchableOpacity,
  Pressable,
  Easing,
  Image,
  TextInput,
  I18nManager,
} from "react-native";

import { useCalendar } from "../DatePicker";
import { chevronRight } from "../../assets";

const SelectMonth = () => {
  const {
    options,
    state,
    utils,
    isGregorian,
    selectorStartingYear,
    selectorEndingYear,
    mode,
    minimumDate,
    maximumDate,
    onMonthYearChange,
  } = useCalendar();
  const [mainState, setMainState] = state;
  const [show, setShow] = useState(false);
  const [showYear, setShowYear] = useState(false);
  const style = styles(options);
  const [year, setYear] = useState(
    utils.getMonthYearText(mainState.activeDate).split(" ")[1]
  );
  const openAnimation = useRef(new Animated.Value(0)).current;
  const currentMonth = Number(mainState.activeDate.split("/")[0]);
  const currentYear = new Date().getFullYear().toString();
  const prevDisable =
    maximumDate && utils.checkYearDisabled(Number(utils.toEnglish(year)), true);
  const nextDisable =
    minimumDate &&
    utils.checkYearDisabled(Number(utils.toEnglish(year)), false);

  useEffect(() => {
    // _DEV_ && console.log(selectorStartingYear);
    // _DEV_ && console.log(selectorEndingYear);
    // _DEV_ && console.log(year);

    mainState.monthOpen && setShow(true);
    Animated.timing(openAnimation, {
      toValue: mainState.monthOpen ? 1 : 0,
      duration: 350,
      useNativeDriver: true,
      easing: Easing.bezier(0.17, 0.67, 0.46, 1),
    }).start(() => {
      !mainState.monthOpen && setShow(false);
    });
  }, [mainState.monthOpen, openAnimation]);

  // useEffect(() => {
  //   show && setYear(utils.getMonthYearText(selectorStartingYear).split(" ")[1]);
  // }, [mainState.activeDate, utils, show]);

  const onSelectYear2 = (year) => {
    //__DEV__ && console.log('select year 2 ' + year);
    setYear(utils.toPersianNumber(year));
    setShowYear(false);
  };

  const onSelectMonth = (month) => {
    if (show) {
      let y = Number(utils.toEnglish(year));
      const date = utils.getDate(utils.validYear(mainState.activeDate, y));
      const activeDate =
        month !== null
          ? isGregorian
            ? date.month(month)
            : date.jMonth(month)
          : date;
      setMainState({
        type: "set",
        activeDate: utils.getFormated(activeDate),
      });
      month !== null &&
        onMonthYearChange(utils.getFormated(activeDate, "monthYearFormat"));
      month !== null &&
        mode !== "monthYear" &&
        setMainState({
          type: "toggleMonth",
        });
    }
  };

  useEffect(() => {
    onSelectMonth(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prevDisable, nextDisable]);

  // useEffect(() => {
  //   _DEV_ && console.log('year is ' + year);
  //   selectorStartingYr = year;
  // },[year]);

  const onChangeYear = (text) => {
    //__DEV__ && console.log("year changed");
    if (Number(utils.toEnglish(text))) {
      setYear(utils.toPersianNumber(text));
    }
  };

  const onSelectYear = (number) => {
    let y = Number(utils.toEnglish(year)) + number;
    // if (y > selectorEndingYear) {
    //   y = selectorEndingYear;
    // } else if (y < selectorStartingYear) {
    //   y = selectorStartingYear;
    // }
    setYear(utils.toPersianNumber(y));
  };

  const containerStyle = [
    style.container,
    {
      opacity: openAnimation,
      transform: [
        {
          scale: openAnimation.interpolate({
            inputRange: [0, 1],
            outputRange: [1.1, 1],
          }),
        },
      ],
    },
  ];

  const getYears = (year) => {
    const currentYear = new Date().getFullYear();
    const years = [];

    const fiveYearsBefore = year - 11;
    const sixYearsAfter = year + 0;

    years.push(fiveYearsBefore);

    years.push(sixYearsAfter);

    return years;
  };

  return show ? (
    <Animated.View style={containerStyle}>
      {showYear ? (
        <View style={[style.header, I18nManager.isRTL && style.reverseHeader]}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={style.arrowWrapper}
            onPress={() => !nextDisable && onSelectYear(-10)}
          >
            <Image
              source={chevronRight}
              style={[
                style.arrow,
                style.leftArrow,
                nextDisable && style.disableArrow,
              ]}
            />
          </TouchableOpacity>
          <Pressable onPress={() => setShowYear(true)}>
            <View pointerEvents="none">
              <TextInput
                style={style.yearInput}
                keyboardType="numeric"
                maxLength={12}
                value={getYears(parseInt(year)).join("-")}
                editable={false}
                onBlur={() => onSelectYear(0)}
                underlineColorAndroid={"rgba(0,0,0,0)"}
                returnKeyType="done"
                autoCorrect={false}
                blurOnSubmit
                selectionColor={options.mainColor}
                onChangeText={onChangeYear}
              />
            </View>
          </Pressable>
          <TouchableOpacity
            activeOpacity={0.7}
            style={style.arrowWrapper}
            onPress={() => !prevDisable && onSelectYear(+10)}
          >
            <Image
              source={chevronRight}
              style={[style.arrow, prevDisable && style.disableArrow]}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={[style.header, I18nManager.isRTL && style.reverseHeader]}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={style.arrowWrapper}
            onPress={() => !nextDisable && onSelectYear(-1)}
          >
            <Image
              source={chevronRight}
              style={[
                style.arrow,
                style.leftArrow,
                nextDisable && style.disableArrow,
              ]}
            />
          </TouchableOpacity>
          <Pressable onPress={() => setShowYear(true)}>
            <View pointerEvents="none">
              <TextInput
                style={style.yearInput}
                keyboardType="numeric"
                maxLength={12}
                value={year}
                editable={false}
                onBlur={() => onSelectYear(0)}
                underlineColorAndroid={"rgba(0,0,0,0)"}
                returnKeyType="done"
                autoCorrect={false}
                blurOnSubmit
                selectionColor={options.mainColor}
                onChangeText={onChangeYear}
              />
            </View>
          </Pressable>
          <TouchableOpacity
            activeOpacity={0.7}
            style={style.arrowWrapper}
            onPress={() => !prevDisable && onSelectYear(+1)}
          >
            <Image
              source={chevronRight}
              style={[style.arrow, prevDisable && style.disableArrow]}
            />
          </TouchableOpacity>
        </View>
      )}

      <View style={[style.monthList, utils.flexDirection]}>
        {showYear &&
          utils.getYearsInterval(year).map((item) => {
            const disabled = utils.checkSelectMonthDisabled(
              mainState.activeDate,
              item
            );
            return (
              <TouchableOpacity
                key={item}
                activeOpacity={0.8}
                style={[style.item, item === year && style.selectedItem]}
                onPress={() => !disabled && onSelectYear2(item)}
              >
                <Text
                  style={[
                    style.itemText,
                    item === year && style.selectedItemText,
                    disabled && style.disabledItemText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        {!showYear &&
          [...Array(12).keys()].map((item) => {
            const disabled = utils.checkSelectMonthDisabled(
              mainState.activeDate,
              item
            );
            return (
              <TouchableOpacity
                key={item}
                activeOpacity={0.8}
                style={[
                  style.item,
                  currentMonth === item + 1 && style.selectedItem,
                ]}
                onPress={() => !disabled && onSelectMonth(item)}
              >
                <Text
                  style={[
                    style.itemText,
                    currentMonth === item + 1 && style.selectedItemText,
                    disabled && style.disabledItemText,
                  ]}
                >
                  {utils.getMonthName(item).substring(0, 3)}
                </Text>
              </TouchableOpacity>
            );
          })}
      </View>
    </Animated.View>
  ) : null;
};

const styles = (theme) =>
  StyleSheet.create({
    container: {
      position: "absolute",
      width: "100%",
      height: "100%",
      top: 0,
      right: 0,
      backgroundColor: theme.backgroundColor,
      borderRadius: 10,
      flexDirection: "column",
      zIndex: 999,
      justifyContent: "center",
      alignItems: "center",
    },
    header: {
      alignItems: "center",
      paddingHorizontal: 30,
      justifyContent: "space-evenly",
      width: "80%",
      flexDirection: "row",
    },
    reverseHeader: {
      flexDirection: "row-reverse",
    },
    monthList: {
      flexWrap: "wrap",
      margin: 25,
    },
    item: {
      width: "30%",
      marginHorizontal: "1.5%",
      paddingVertical: 8,
      marginVertical: 7,
      alignItems: "center",
    },
    selectedItem: {
      backgroundColor: theme.mainColor,
      borderRadius: 50,
    },
    itemText: {
      fontFamily: theme.defaultFont,
      fontSize: theme.textFontSize,
      color: theme.textDefaultColor,
    },
    selectedItemText: {
      color: theme.selectedTextColor,
    },
    disabledItemText: {
      opacity: 0.2,
    },
    arrowWrapper: {
      margin: 13,
      position: "relative",
      zIndex: 1,
      opacity: 1,
      padding: 16,
    },
    disableArrow: {
      opacity: 0,
    },
    arrow: {
      width: 24,
      height: 24,
      padding: 2,
    },
    leftArrow: {
      transform: [
        {
          rotate: "180deg",
        },
      ],
    },
    arrowDisable: {
      opacity: 0,
    },
    yearInput: {
      fontSize: theme.textHeaderFontSize,
      paddingVertical: 2,
      paddingHorizontal: 4,
      color: theme.textHeaderColor,
      fontFamily: theme.headerFont,
      textAlignVertical: "center",
      minWidth: 100,
      textAlign: "center",
    },
  });

export { SelectMonth };
