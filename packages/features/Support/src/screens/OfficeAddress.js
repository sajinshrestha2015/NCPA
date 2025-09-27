import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
  Platform,
} from "react-native";
import { HeaderInnerPage } from "@metlife-one/header";
import { COLORS } from "@metlife-one/colors/src";
import { fontFamily, fontSizes } from "@metlife-one/assets";
import { location } from "../../assets";
import Config from "react-native-config";
import axios from "axios";

export const OfficeAddress = ({ navigation }) => {
  const API_ENDPOINT = Config.API_URL + `/support/v1/contact/offices`;
  const [officeList, setOfficeList] = useState([]);

  useEffect(() => {
    const getOfficeAddressList = async () => {
      try {
        const res = await axios.get(API_ENDPOINT);
        if (res.data && res.data.data && res.data.data.Offices) {
          setOfficeList(res.data.data.Offices);
        }
      } catch (error) {
        // __DEV__ && console.log(error)
      }
    };

    getOfficeAddressList();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <HeaderInnerPage
        title="Find Us"
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
        data={officeList}
        renderItem={({ item }) => <AddressComponet item={item} />}
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={() => (
          <>
            <Text style={styles.titleTextStyle}>
              Result ({officeList.length})
            </Text>
            <View style={styles.divider} />
          </>
        )}
        ListFooterComponent={() => <View style={{ height: 50 }} />}
      />
    </View>
  );
};

const AddressComponet = ({ item }) => {
  const address = useMemo(() => {
    let value = item.name + ", " + item.addressLine1;
    if (
      item.addressLine2.length &&
      !item.addressLine2.toLowerCase().includes("po box:")
    ) {
      value += ", " + item.addressLine2;
    }
    return value;
  }, [item]);

  const pobNo = useMemo(() => {
    let pob = "";
    if (
      item.addressLine2.length &&
      item.addressLine2.toLowerCase().includes("po box:")
    ) {
      pob = item.addressLine2.toLowerCase().split("po box:")[1];
    }
    return pob;
  }, [item]);

  const supportHandler = (number) => {
    let contactNo = `tel:${number}`;
    if (Platform.OS === "ios") {
      contactNo = `telprompt:${number}`;
    }
    Linking.openURL(contactNo);
  };

  return (
    <>
      <Text style={styles.titleTextStyle}>{item.name}</Text>
      <View style={styles.addressContainerStyle}>
        <Image resizeMode="contain" source={location} />
        <Text style={styles.addressTextStyle}>{address}</Text>
      </View>
      {item?.contactNumber && (
        <InnerComponent
          title={"Phone No."}
          value={item.contactNumber}
          textColor={COLORS.blue2}
          onPress={supportHandler}
        />
      )}
      {item?.tollFree && (
        <InnerComponent
          title={"Toll Free No."}
          value={item.tollFree}
          textColor={COLORS.blue2}
          onPress={supportHandler}
        />
      )}
      {item?.callCenterNumber && (
        <InnerComponent
          title={"Call Center No."}
          value={item.callCenterNumber}
          textColor={COLORS.blue2}
          onPress={supportHandler}
        />
      )}
      {item?.email && (
        <InnerComponent
          title={"Email"}
          value={item.email}
          textColor={COLORS.blue2}
          onPress={() => Linking.openURL("mailto:" + item.email)}
        />
      )}

      {pobNo && <InnerComponent title={"POB No."} value={pobNo} />}

      {item?.fax && <InnerComponent title={"Fax No."} value={item.fax} />}

      <View style={styles.divider} />
    </>
  );
};
const InnerComponent = ({ title, value, textColor, onPress }) => {
  return (
    <View style={styles.InnerComponentStyle}>
      <Text style={styles.innerTextTilteStyle}>{title}</Text>
      <View style={{ flex: 1 }}>
        {value?.split(",").map((el, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            onPress={() => {
              if (onPress) onPress(el);
            }}
          >
            <Text style={[styles.innerTextStyle, { color: textColor }]}>
              {el ? el : "-"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  titleTextStyle: {
    color: COLORS.darkestgray,
    fontSize: fontSizes.h3,
    fontFamily: fontFamily.MetLifeCircular.Bold,
  },
  addressTextStyle: {
    color: COLORS.blue2,
    fontSize: fontSizes.secondary,
    fontFamily: fontFamily.NotoSans.Bold,
    marginStart: 5,
    flexWrap: "wrap",
    maxWidth: "95%",
  },
  innerTextTilteStyle: {
    color: COLORS.darkestgray,
    fontSize: fontSizes.labels,
    fontFamily: fontFamily.NotoSans.Regular,
    width: "30%",
    marginTop: 2,
  },
  innerTextStyle: {
    color: COLORS.darkestgray,
    fontSize: fontSizes.secondary,
    fontFamily: fontFamily.NotoSans.Regular,
    fontWeight: "bold",
    width: "70%",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray,
    marginVertical: 10,
  },
  addressContainerStyle: {
    flexDirection: "row",
    marginTop: 12,
    alignItems: "center",
  },
  InnerComponentStyle: {
    flex: 1,
    flexDirection: "row",
    marginTop: 10,
  },
});
