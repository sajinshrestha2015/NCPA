import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import DrinkWaterReminder from "../DrinkWaterReminder";
import { useReducerContext } from "@metlife-apac/react-reducers";
import { Provider } from "react-redux";
import { combineReducers, createStore } from "redux";
const { Context, Provider: LoginProvider } = useReducerContext({
  reducer: {},
  actions: { login: () => {} },
  initialState: {
    profile: {
      userName: "9866429659",
    },
  },
  displayName: "LOGIN",
});
const store = createStore(
  combineReducers({
    dashboard: (
      state = {
        response: {
          metadata: {
            last_updated: "2022",
          },
        },
        isFirstTimeAccess: false,
      }
    ) => {
      return state;
    },
    ambulanceServices: (
      state = {
        response: {
          metadata: {
            last_updated: "2022",
          },
        },
      }
    ) => {
      return state;
    },

    dataVersion: (
      state = {
        response: {
          data: {
            features: {
              "360Health": {
                region: {
                  version: "2023",
                },
                ambulance: {
                  version: "2023",
                },
              },
            },
          },
        },
      }
    ) => {
      return state;
    },
  })
);
// Component Initialized
const Component = ({ myStore = store }) => (
  <Provider store={myStore}>
    <LoginProvider>
      <DrinkWaterReminder
        navigation={{
          navigate: jest.fn(),
          goBack: jest.fn(),
        }}
        // route={{
        //   params: {
        //   },
        // }}
      />
    </LoginProvider>
  </Provider>
);
describe("DrinkWaterReminder test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component></Component>);
    expect(screen).toMatchSnapshot();
  });
  test("should press set goal", () => {
    const screen = render(<Component></Component>);
    expect(screen).toMatchSnapshot();
    const setGoal = screen.getByTestId("button-set-goal");
    fireEvent.press(setGoal);
    screen.rerender(<Component></Component>);
    const minusbtn = screen.getByTestId("button-set-goal");
    fireEvent.press(minusbtn);

    const plusbtn = screen.getByTestId("button-set-goal");
    fireEvent.press(plusbtn);
    const saveBtn = screen.getByTestId("button-customize-goal-save");
    fireEvent.press(saveBtn);
  });
  test("should press edit-btn-drinkwater", () => {
    const screen = render(<Component></Component>);
    expect(screen).toMatchSnapshot();
    // const editDrinkWaterswtichBtn = screen.getByTestId(
    //   "drinkwater-reminder-swtich"
    // );
    // fireEvent.press(editDrinkWaterswtichBtn);
  });

  test("should work BACK BTN ", () => {
    const screen = render(<Component></Component>);
    const backBtn = screen.getByTestId("back-btn");

    fireEvent.press(backBtn);
  });
});
