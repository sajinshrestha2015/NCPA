import React from "react";
import renderer from "react-test-renderer";
import { CreatePwd } from "../src/screens/CreatePwd";
import {
  validatePwdSpecialChar,
  validatePwdSame,
  validatePwdLength,
  validatePwdUppercase,
  validatePwdLowercase,
  validatePwdNumber,
  validatePwdNumberOrSpecialChar,
} from "../src/screens/function";

describe("CreatePwd", () => {
  test("renders correctly", () => {
    const createpwd = renderer.create(<CreatePwd />).toJSON();
    expect(createpwd).toMatchSnapshot();
  });

  test("CreatePwd Modal, Title, Input - Elements Testing", () => {
    const clickHandler = jest.fn();

    const screen = renderer
      .create(<CreatePwd clickHandler={clickHandler} />)
      .toJSON();

    const isModal = screen.children[0].type;
    expect(isModal).not.toBeNull();
    expect(screen.children[0].props.visible).toBe(true);
    expect(screen.children[0].props.transparent).toBe(true);
    expect(screen.children[0].props.animationType).toBe("slide");
    const isScrollView =
      screen.children[0].children[0].children[0].children[2].children[0].type;
    expect(isScrollView).not.toBeNull();
    expect(isScrollView).toBe("RCTScrollView");

    const container = screen.children[0].children[0].children[0].children[2];
    expect(container).not.toBeNull();
    expect(container.type).toBe("View");
    expect(container.props.style).toEqual({
      flex: 1,
      // justifyContent: "center",
    });

    const mainTitle =
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[0];
    expect(mainTitle.type).toBe("Text");
    expect(mainTitle.props.style).toEqual({
      color: "#333333",
      fontSize: 25,
      margin: 15,
      lineHeight: 28,
      fontWeight: "bold",
      alignSelf: "center",
      marginTop: 106.72,
    });
    expect(mainTitle.children[0]).toBe("Create your password");

    const isInputHolder =
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[1].children[0];
    expect(isInputHolder.type).toBe("View");

    const isInput1 =
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[1].children[0].children[0].children[0];

    expect(isInput1.children[0].type).toBe("TextInput");
    expect(isInput1.children[0].props.style).toEqual([
      {
        color: "#000000",
        flex: 1,
        fontFamily: "NotoSans",
        fontSize: 16,
        height: 40,
        margin: 0,
        padding: 0,
        width: "100%",
      },
      { color: "#000000" },
    ]);
    const isInput2 =
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[1].children[1].children[0].children[0];
    expect(isInput2.children[0].type).toBe("TextInput");
    expect(isInput2.children[0].props.placeholder).toBe("Confirm Password");
    expect(isInput2.children[0].props.style).toEqual([
      {
        padding: 0,
        height: 40,
        fontFamily: "NotoSans",
        width: "100%",
        margin: 0,
        fontSize: 16,
        color: "#000000",
        flex: 1,
      },
      { color: "#000000" },
    ]);
    expect(isInput2.children[0].props.secureTextEntry).toBe(true);
  });

  test("CreatePwd Modal, Password Criteria", () => {
    const clickHandler = jest.fn();

    const screen = renderer
      .create(<CreatePwd clickHandler={clickHandler} />)
      .toJSON();

    const pwdCriteria =
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[2];
    expect(pwdCriteria.type).toBe("View");
    expect(pwdCriteria.children[0].type).toBe("Text");
    expect(pwdCriteria.children[0].children[0]).toBe(
      "Your new password should:"
    );
    expect(pwdCriteria.children[1].type).toBe("View");
    expect(pwdCriteria.children[1].children[0].children[0].type).toBe("Text");
    expect(pwdCriteria.children[1].children[0].children[0].props.style).toEqual(
      {
        color: "#000000",
        fontSize: 16,
        padding: 2,
        color: "#333333",
        fontFamily: "Noto Sans",
        fontSize: 14,
      }
    );
    expect(pwdCriteria.children[1].children[0].children[0].children[0]).toBe(
      "•"
    );
    expect(pwdCriteria.children[1].children[0].children[1].type).toBe("Text");
    expect(pwdCriteria.children[1].children[0].children[1].children[0]).toBe(
      "At least 8 characters"
    );

    expect(pwdCriteria.children[1].type).toBe("View");
    expect(pwdCriteria.children[1].children[1].children[0].type).toBe("Text");
    expect(pwdCriteria.children[1].children[1].children[0].children[0]).toBe(
      "•"
    );
    expect(pwdCriteria.children[1].children[1].children[1].type).toBe("Text");
    expect(pwdCriteria.children[1].children[1].children[1].children[0]).toBe(
      "At least 1 upper case alphabet"
    );
    expect(pwdCriteria.children[1].children[2].children[1].type).toBe("Text");
    expect(pwdCriteria.children[1].children[2].children[1].children[0]).toBe(
      "At least 1 lower case alphabet"
    );
    expect(pwdCriteria.children[1].children[3].children[1].type).toBe("Text");
    expect(pwdCriteria.children[1].children[3].children[1].children[0]).toBe(
      "At least 1 number or 1 special character."
    );
  });

  test("CreatePwd CreatePwdBtn-Elements Testing", () => {
    const clickHandler = jest.fn();
    const screen = renderer
      .create(<CreatePwd clickHandler={clickHandler} />)
      .toJSON();
    const btnContainer =
      screen.children[0].children[0].children[0].children[2].children[0]
        .children[0].children[3];
    expect(btnContainer.type).toBe("View");
    expect(btnContainer.props.style).toEqual({
      marginHorizontal: 16,
      marginVertical: 11,
    });
    expect(btnContainer.children[0].type).toBe("View");
    //expect(btnContainer.children[0].children[0]).toBe("Create Password");
  });

  test("CreatePwd functions", () => {
    const validationFail = validatePwdSpecialChar("abc123");
    expect(validationFail).toEqual(false);
    const validationSucc = validatePwdSpecialChar("Aabc#12392876");
    expect(validationSucc).toEqual(true);

    const validatePwdSameFail = validatePwdSame("abc123", "abc122");
    expect(validatePwdSameFail).toEqual(false);
    const validatePwdSameSucc = validatePwdSame("abc123", "abc123");
    expect(validatePwdSameSucc).toEqual(true);

    const validatePwdLengthSucc = validatePwdLength("123456789");
    expect(validatePwdLengthSucc).toEqual(true);
    const validatePwdLengthFail = validatePwdLength("123123");
    expect(validatePwdLengthFail).toEqual(false);

    const validatePwdUppercaseSucc = validatePwdUppercase("Aa");
    expect(validatePwdUppercaseSucc).toEqual(true);
    const validatePwdUppercaseFail = validatePwdUppercase("aa");
    expect(validatePwdUppercaseFail).toEqual(false);

    const validatePwdLowercaseSucc = validatePwdLowercase("Aa");
    expect(validatePwdLowercaseSucc).toEqual(true);
    const validatePwdLowercaseFail = validatePwdLowercase("AA");
    expect(validatePwdLowercaseFail).toEqual(false);

    const validatePwdNumberSucc = validatePwdNumber("123");
    expect(validatePwdNumberSucc).toEqual(true);
    const validatePwdNumberFail = validatePwdNumber("AA");
    expect(validatePwdNumberFail).toEqual(false);

    const validatePwdNumberOrSpecialCharSucc =
      validatePwdNumberOrSpecialChar("1234567#");
    expect(validatePwdNumberOrSpecialCharSucc).toEqual(true);
    const validatePwdNumberOrSpecialCharFail =
      validatePwdNumberOrSpecialChar("asd");
    expect(validatePwdNumberOrSpecialCharFail).toEqual(false);
  });
});
