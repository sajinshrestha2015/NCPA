import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import Dashboard from "../src/screens/Dashboard/Dashboard";
import { Provider as DashboardProvider } from "../src/options/context";
import { combineReducers, createStore } from "redux";
import { Provider } from "react-redux";
import { Dashboard360H } from "../src";
import * as AmbulanceServices from "@metlife-one/ambulanceservices/src";
import { useReducerContext } from "@metlife-apac/react-reducers";
import { NavigationContainer } from "@react-navigation/native";

// Navigation Mocks
const navigateMock = jest.fn();
const goBackMock = jest.fn();
// Route Mocks
// const selectedItem = {
//   name: 'Prothrombin Time',
//   slug: 'Prothrombin-Time',
//   selected: true,
//   description:
//     '<h1>What is a Prothrombin Time ?</h1><p>The prothrombin time, sometimes referred to as PT or pro time, test is a test to evaluate blood clotting. Prothrombin is a protein produced by your liver.</p>',
// };
// const unselectedItem = {
//   name: 'Prothrombin Time',
//   slug: 'Prothrombin-Time',
//   selected: false,
//   description:
//     '<h1>What is a Prothrombin Time ?</h1><p>The prothrombin time, sometimes referred to as PT or pro time, test is a test to evaluate blood clotting. Prothrombin is a protein produced by your liver.</p>',
// };
// const handleSelectCheckbox = jest.fn();
// Store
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

const store1 = createStore(
  combineReducers({
    dashboard: (
      state = {
        isFirstTimeAccess: true,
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
      <AmbulanceServices.Provider>
        <NavigationContainer>
          <DashboardProvider>
            <Dashboard360H
              navigation={{
                navigate: navigateMock,
                addListener: jest.fn(),
                goBack: goBackMock,
              }}
              // route={{
              //   params: {
              //   },
              // }}
            />
          </DashboardProvider>
        </NavigationContainer>
      </AmbulanceServices.Provider>
    </LoginProvider>
  </Provider>
);
describe("Dashboard test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();

    const testText = screen.getByText("Home Medicine Delivery");
    expect(testText).toBeDefined();
    fireEvent.press(testText);

    const closeBtn = screen.getByTestId("customModal-close-btn");

    fireEvent.press(closeBtn);
  });

  test.each([
    ["Specialist Clinic Online", 1],
    ["Health Risk Assessment", 1],
    ["Healthy Push Reminder", 1],
    ["At-home Medical Test", 1], //TODO how to use waitfor async storage await problem should be expectation 0
    ["Ambulance Service", 1],
    ["Visit A Doctor", 1],
    ["General Doctor Tele-Consultation", 1],
    ["Learn More", 1],
    ["Home Medicine Delivery", 0],
    ["Doctors Across Borders", 1],
    ["My Life Card", 1],
  ])("should render %s should navigate %i", async (test, shouldBePressable) => {
    const screen = render(<Component selected={true}></Component>);
    if (shouldBePressable > 0) {
      const testText = screen.getByText(test);
      expect(testText).toBeDefined();
      fireEvent.press(testText);
      return expect(navigateMock).toHaveBeenCalled();
    } else {
    }
  });

  test("should render correctly and match snapshot", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();
  });

  test("should render 360 details", () => {
    const screen = render(<Component selected={true}></Component>);
    const testText = screen.getByText("Learn More");
    fireEvent.press(testText);

    screen.rerender(<Component selected={true}></Component>);
  });

  test.each([
    ["Specialist Clinic Online", 0],
    ["Health Risk Assessment", 0],
    ["Healthy Push Reminder", 0],
    ["At-home Medical Test", 0], //TODO how to use waitfor async storage await problem should be expectation 1
    ["Ambulance Service", 0],
    ["Visit A Doctor", 0],
    ["General Doctor Tele-Consultation", 0],
    ["Learn More", 0],
    ["Home Medicine Delivery", 0],
    ["Doctors Across Borders", 0],
    ["My Life Card", 0],
  ])("should render %s should navigate %i", async (test, shouldBePressable) => {
    const screen = render(
      <Component selected={true} myStore={store1}></Component>
    );
    await waitFor(() => {
      if (shouldBePressable > 0) {
        const testText = screen.getByText(test);
        expect(testText).toBeDefined();
        fireEvent.press(testText);
        return expect(navigateMock).toHaveBeenCalled();
      } else {
      }
    });
  });

  test("should render correctly and match snapshot and simualte login", () => {
    const screen = render(<Component selected={true}></Component>);
    expect(screen).toMatchSnapshot();

    const testText = screen.getByText("Home Medicine Delivery");
    expect(testText).toBeDefined();
    fireEvent.press(testText);

    // const userNameField = screen.getByTestId("userName");

    // fireEvent(userNameField, "onChangeText", "Asdf");
  });
});
