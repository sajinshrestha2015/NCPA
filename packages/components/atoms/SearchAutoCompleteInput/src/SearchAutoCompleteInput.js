import React, { useState } from "react";
import { View, TouchableOpacity, Image } from "react-native";
import { InputComponent } from "@metlife-one/inputcomponent";
import { SearchListModal } from "@metlife-one/searchlistmodal/src";
import style from "./SearchAutoCompleteInputStyles";
import { isEmpty } from "lodash";
const SearchAutoCompleteInput = ({
  data = [],
  title = "Search by Medical Institutions",
  modalTitle = "",
  setSearch,
  search = "",
  placeHolder = "Search by Medical Institution",
  onPressFilter,
  onPressModalSearchListCard = () => {
    __DEV__ && console.log("onPressModalSearchListCard");
  },
  focused = false,
  setFocused = () => __DEV__ && console.log("setFocused"),
  setSModal = () => {},
  ...props
}) => {
  const [searchModal, setSearchModal] = useState(false);

  return (
    <>
      <View style={style.searchContainer}>
        <View style={style.searchBox}>
          <InputComponent
            focused={focused}
            setFocused={setFocused}
            testID="searchAutoCompleteInput-search-input"
            accessibilityLabel="searchAutoCompleteInput-search-input"
            placeHolder={placeHolder}
            value={search}
            setValue={setSearch}
            secureTextEntry={false}
            disabled={false}
            onPressIn={true}
            keyboardType={"default"}
            search={true}
            onSearchIconPress={() => {
              setSearchModal(true);
              setSModal(true);
            }} //TODO coverage
            {...props}
          />
        </View>

        <View style={style.filterbox}>
          <TouchableOpacity
            testID="searchAutoCompleteInput-filter-btn"
            accessibilityLabel="searchAutoCompleteInput-filter-btn"
            onPress={() => {
              onPressFilter();
            }}
          >
            <Image
              source={require("../assets/icons/filter/filter.png")}
              style={style.iconStyle}
            />
          </TouchableOpacity>
        </View>
      </View>

      <SearchListModal
        showModal={searchModal}
        modalTitle={modalTitle}
        showBackArrow={false}
        clickHandler={() => setSearchModal(false)}
        placeholder={title}
        data={data}
        onPressModalSearchListCard={(item) => {
          setSearchModal(false);

          setTimeout(() => {
            onPressModalSearchListCard(item);
          }, 500);
        }}
      />
    </>
  );
};
export default SearchAutoCompleteInput;
