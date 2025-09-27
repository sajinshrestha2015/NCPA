import React from 'react';
import renderer from 'react-test-renderer';
import { Otp } from '../src/screens/Otp';

describe('Otp', () => {
  test('renders correctly', () => {
    const tree = renderer.create(<Otp />).toJSON();
    expect(tree).toMatchSnapshot();
  });


  test("OTP Modal, Title - Elements Testing", () => {
    const screen = renderer.create(<Otp />).toJSON();
    const isView = screen.children[0].type;
    expect(isView).not.toBeNull();

    const mainText = screen.children[0].children[0];
    const descText = screen.children[0].children[1];
    const countdownText = screen.children[2];
    expect(mainText.type).toBe("Text");
    expect(mainText.props.style).toEqual([{
      color: "#333333",
      fontSize: 25,
      fontWeight: "bold",
      fontFamily: "MetLife Circular",
      marginBottom: 10
    }]);
    expect(mainText.children[0]).toBe('Verify Your Account');
    expect(descText.type).toBe("Text");
    expect(descText.props.style).toEqual([{
      color: "#333333",
      textAlign: 'center',
      fontSize: 16,
      fontFamily: "Noto Sans",
      lineHeight: 23,
      paddingBottom: 21
    }]);
    expect(descText.children[0]).toBe('Your verification code has been sent to your registered mobile ending 3456');

    expect(countdownText.type).toBe("Text");
    expect(countdownText.props.style).toEqual([{
      color: "#333333",
      paddingLeft: 20,
      paddingTop: 15,
      fontSize: 16
    }]);
    expect(countdownText.children[0]).toBe("Automatically resend in");

  })

  test("Login SignInBtn-Elements Testing", () => {
    const screen = renderer.create(<Otp />).toJSON();
    const confirmBtnContainer = screen.children[6];
    expect(confirmBtnContainer).not.toBeNull();
    expect(confirmBtnContainer.type).toBe("View");
    expect(confirmBtnContainer.props.style).toEqual({
      position: 'relative',
      flex: 1,
      justifyContent: 'flex-end',
      paddingBottom: 53
    });
    expect(confirmBtnContainer.children[0]).not.toBeNull();
    expect(confirmBtnContainer.children[0].type).toBe("Button");
    expect(confirmBtnContainer.children[0].children[0]).toBe("Continue");
  });

  test("OTP Mock API Testing", () => {
    const screen = renderer.create(<Otp />).toJSON();

    global.post = jest.fn().mockImplementation(() => {
      return Promise.resolve(
        new Response(JSON.stringify({ status: "success" }))
      );
    });
  });

})