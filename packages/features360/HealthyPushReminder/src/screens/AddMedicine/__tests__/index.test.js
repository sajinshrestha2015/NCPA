import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import AddMedicine from "../AddMedicine";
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
      <AddMedicine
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
describe("AddMedicine test cases", () => {
  test("should render correctly and match snapshot", () => {
    const screen = render(<Component></Component>);
    expect(screen).toMatchSnapshot();
  });
});
