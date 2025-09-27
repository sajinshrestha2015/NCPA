import React from "react";
import { act, render, screen, fireEvent } from "@testing-library/react-native";
import ToastPopup from "../src/ToastPopup";
import Toast from "react-native-toast-message";
import { Text, TouchableOpacity, View } from "react-native";
describe("ToastPopup test cases", () => {
  test("should render without props ", () => {
    render(<ToastPopup />);
  });
  // test("should implementation", () => {
  //   render(
  //     <View>
  //       <TouchableOpacity
  //         testID="toastshow"
  //         onPress={() => {
  //           Toast.show({
  //             type: "error",
  //             visibilityTime: 8000,
  //             text1: "Please the select medical test(s).",
  //           });
  //         }}
  //       >
  //         <Text>123</Text>
  //       </TouchableOpacity>
  //       <ToastPopup autoHide={false} />
  //     </View>
  //   );
  //   const toastBtn = screen.getByTestId("toastshow");
  //   fireEvent.press(toastBtn);
  // });
});
