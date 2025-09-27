import { View, FlatList } from "react-native";
import React, { useState, useEffect } from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
// import { CustomModal } from "@metlife-one/custommodal/src";
import { SearchListCard } from "@metlife-one/searchlistcard";
import { SearchByInput } from "@metlife-one/searchbyinput";
import { NoData } from "@metlife-one/nodata";
import { Modal } from "@metlife-one/modal";
import { isEmpty } from "lodash";
/**
 * @function PopupModal design used  to show items inside Modal.
 * @param {Object} props
 * @returns {JSX.Element}
 */

const SearchListModal = ({
  showModal = true,
  clickHandler = () => {},
  showBackArrow = true,
  backHandler = () => {},
  placeholder = "",
  modalTitle = "modalTitle",
  data = [],
  onPressModalSearchListCard = () => {
    __DEV__ && console.log("onPressModalSearchListCard");
  },
}) => {
  const [ambulanceName, setAmbulanceName] = useState("");
  const [data1, setData1] = useState([]);
  const [word, setWord] = useState("");

  useEffect(() => {
    // setData1(data);
  }, [data]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      //Cannot cover unit tests
      // Only filter when user stops typing for 500ms
      setData1(
        data.filter((v) => {
          if (
            v?.name
              .replace(/[.*+?^${}()|[\]\\]/g, "")
              .toLowerCase()
              ?.search(
                ambulanceName.replace(/[.*+?^${}()|[\]\\]/g, "").toLowerCase()
              ) < 0
          ) {
            return false;
          } else {
            return true;
          }
        })
      );
      setWord(ambulanceName);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [ambulanceName]);

  const handleCloseModal = () => {
    clickHandler();
    setAmbulanceName("");
  };

  const handleBackPress = () => {
    backHandler();
    setAmbulanceName("");
  };

  return (
    <View>
      <Modal
        isVisible={showModal}
        onPressClose={handleCloseModal}
        onPressBackdrop={handleCloseModal}
        showBackButton={showBackArrow}
        onPressBack={handleBackPress}
        customContainerStyle={{
          height: "100%",
          paddingBottom: wp(6),
        }}
        title={modalTitle}
      >
        <View>
          <View style={{}}>
            <SearchByInput
              autoFocus={true}
              testID="searchListModal-search-input"
              accessibilityLabel="searchListModal-search-input"
              placeholder={placeholder}
              // onTextChange={(a) => {
              //   setAmbulanceName(a);
              // }}
              onChangeTextForSearch={(t) => {
                setAmbulanceName(t);

                //Handled in use effect
              }}
              value={ambulanceName}
            />
          </View>
          <FlatList
            initialNumToRender={20}
            ListEmptyComponent={() => {
              return (
                <View style={{ height: hp(70) }}>
                  <NoData></NoData>
                </View>
              );
            }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: wp(50) }}
            data={isEmpty(ambulanceName) ? data : data1}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => {
              return (
                <SearchListCard
                  testID="searchListModal-search-card"
                  accessibilityLabel="searchListModal-search-card"
                  onPress={() => {
                    onPressModalSearchListCard(item);
                    setAmbulanceName("");
                  }}
                  ambulanceName={word}
                  title={item.name}
                />
              );
            }}
          />
        </View>
      </Modal>
    </View>
  );
};

export default SearchListModal;
