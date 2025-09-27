import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react-native";
import { Reducer, AmbulanceStack } from "../src";
import { Provider } from "react-redux";
import { ToastPopup } from "@metlife-one/toastpopup";
import { createStore, combineReducers } from "redux";
import moxios from "moxios";
import { NavigationContainer } from "@react-navigation/native";
import MockAdapter from "axios-mock-adapter";
import axios from "axios";

import { NetInfo } from "react-native";
const rootReducer1 = combineReducers({
  ambulanceServices: (
    state = {
      response: {
        data: [],
        metadata: {
          itemCount: 4,
          last_updated: Infinity,
        },
      },
    }
  ) => {
    return state;
  },
  dashboard: (
    state = {
      response: {
        data: [
          { name: "Balkhu Chowk", slug: "balkhu chowk" },
          { name: "Bargachhi", slug: "bargachhi" },
        ],
        metadata: { itemCount: 62, last_updated: Infinity },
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
              ambulance: { version: 20, isAvailable: "true" },
              "home-testing": { version: 20, isAvailable: "true" },
              region: { version: 20, isAvailable: "true" },
            },
          },
        },
      },
    }
  ) => {
    return state;
  },
});
const rootReducer = combineReducers({
  ambulanceServices: (
    state = {
      response: {
        data: [],
        metadata: {
          itemCount: 4,
          last_updated: 14,
        },
      },
    }
  ) => {
    return state;
  },
  dashboard: (
    state = {
      response: {
        data: [
          { name: "Balkhu Chowk", slug: "balkhu chowk" },
          { name: "Bargachhi", slug: "bargachhi" },
        ],
        metadata: { itemCount: 62, last_updated: 14 },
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
              ambulance: { version: 20, isAvailable: "true" },
              "home-testing": { version: 20, isAvailable: "true" },
              region: { version: 20, isAvailable: "true" },
            },
          },
        },
      },
    }
  ) => {
    return state;
  },
});
describe("AmbulanceStack test cases", () => {
  beforeEach(() => {
    moxios.install();
  });
  afterEach(() => {
    moxios.uninstall();
  });

  test("no Internet case", async () => {
    mockAxios = new MockAdapter(axios);
    mockAxios.onGet(/^(http|https):\/\//).networkError();
    //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
    const store = createStore(rootReducer);
    let screen = await waitFor(() => {
      return render(
        <Provider store={store}>
          <NavigationContainer>
            <AmbulanceStack />
          </NavigationContainer>
          <ToastPopup />
        </Provider>
      );
    });
    // const close = screen.getByTestId("customModal-close-btn");

    // fireEvent.press(close);
    // screen.rerender(
    //   <Provider store={store}>
    //     <NavigationContainer>
    //       <AmbulanceStack />
    //     </NavigationContainer>
    //     <ToastPopup />
    //   </Provider>
    // );
  });

  test("no Internet case1", async () => {
    mockAxios = new MockAdapter(axios);
    mockAxios.onGet(/^(http|https):\/\//).networkError();
    //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
    const store = createStore(rootReducer);
    let screen = await waitFor(() => {
      return render(
        <Provider store={store}>
          <NavigationContainer>
            <AmbulanceStack />
          </NavigationContainer>
          <ToastPopup />
        </Provider>
      );
    });
    // const close = screen.getByTestId("customModal-close-btn");

    // fireEvent.press(close);
    // screen.rerender(
    //   <Provider store={store}>
    //     <NavigationContainer>
    //       <AmbulanceStack />
    //     </NavigationContainer>
    //     <ToastPopup />
    //   </Provider>
    // );
  });
  describe("simulations", () => {
    let mockAxios;
    beforeEach(() => {
      mockAxios = new MockAdapter(axios);
      moxios.install();
    });
    afterEach(() => {
      mockAxios.reset();
      moxios.uninstall();
    });
    test("should work back button", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(
        combineReducers({
          ...rootReducer,
          ambulanceServices: (
            state = {
              response: {
                data: [
                  {
                    name: "Nepal Ambulance Service",
                    city: "",
                    contact: ["01-4427833", "01-4427102"],
                    distance: 5,
                    address: "Ghattekulo Marg",
                    province: "Kathmandu",
                  },
                ],
                metadata: {
                  itemCount: 4,
                  last_updated: 14,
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
                      ambulance: {
                        version: 13,
                        isAvailable: "true",
                      },
                      "home-testing": {
                        version: 13,
                        isAvailable: "true",
                      },
                      region: { version: 13, isAvailable: "true" },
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

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });

      const backBtn = screen.getByTestId("back-btn");
      expect(backBtn).toBeDefined();
      fireEvent.press(backBtn);
      // expect(functionMockOne.mock.calls.length).toBe(1);
    });
    test("should work filterPopUp and region function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer1);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });

      const regionSelect = screen.getByText("Balkhu Chowk");
      expect(regionSelect).toBeDefined();
      fireEvent.press(regionSelect);

      screen.rerender(
        <Provider store={store}>
          <NavigationContainer>
            <AmbulanceStack />
          </NavigationContainer>
          <ToastPopup />
        </Provider>
      );
      // Todo

      // const tagBoxClose = screen.getByTestId("tagBox1");
      // expect(tagBoxClose).toBeDefined();

      // fireEvent.press(tagBoxClose);
    });
    test("should work filterPopUp and all region function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });

      const allRegion = screen.getByText("All Regions");
      expect(allRegion).toBeDefined();
      fireEvent.press(allRegion);
    });
    test("should work filterPopUp and close button", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      // const closeBtn = screen.getByTestId("customModal-close-btn");
      // expect(closeBtn).toBeDefined();
      // fireEvent.press(closeBtn);
    });
    test("should work filterPopUp and current location function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const currentLocationSelect = screen.getAllByText("Current Location");
      expect(currentLocationSelect[0]).toBeDefined();
      fireEvent.press(currentLocationSelect[0]);
      // expect(functionMockOne.mock.calls.length).toBe(1);
    });
    test("should work filterPopUp and Balkhu Chowk location function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const LocationSelect = screen.getByText("Balkhu Chowk");
      expect(LocationSelect).toBeDefined();
      fireEvent.press(LocationSelect);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      // expect(functionMockOne.mock.calls.length).toBe(1);
    });
    test("should work scroll to refresh function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
      const store = createStore(rootReducer);
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const flatlistView = screen.getByTestId(
        "ambulanceServices-flatlist-view"
      );
      expect(flatlistView).toBeDefined();
      const eventData = {
        nativeEvent: {
          contentOffset: {
            y: -500,
          },
          contentSize: {
            // Dimensions of the scrollable content
            height: 500,
            width: 100,
          },
          layoutMeasurement: {
            // Dimensions of the device
            height: 100,
            width: 100,
          },
        },
      };
      fireEvent.scroll(flatlistView, eventData);
    });
    test("should work search function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
      const store = createStore(rootReducer);
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      // const searchInput = screen.getByTestId("inputComponent-search-btn");
      // expect(searchInput).toBeDefined();
      // fireEvent.press(searchInput);
    });
    test("should work search function and select searchlist", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
      const store = createStore(
        combineReducers({
          ...rootReducer,
          ambulanceServices: (
            state = {
              response: {
                data: [
                  {
                    name: "Nepal Ambulance Service",
                    city: "",
                    contact: ["01-4427833", "01-4427102"],
                    distance: 5,
                    address: "Ghattekulo Marg",
                    province: "Kathmandu",
                  },
                ],
                metadata: {
                  itemCount: 4,
                  last_updated: 14,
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
                      ambulance: {
                        version: 13,
                        isAvailable: "true",
                      },
                      "home-testing": {
                        version: 13,
                        isAvailable: "true",
                      },
                      region: { version: 13, isAvailable: "true" },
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
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      // const searchInput = screen.getByTestId("inputComponent-search-btn");
      // expect(searchInput).toBeDefined();
      // fireEvent.press(searchInput);

      // await waitFor(() => {
      //   return screen.rerender(
      //     <Provider store={store}>
      //       <NavigationContainer>
      //         <AmbulanceStack />
      //       </NavigationContainer>
      //       <ToastPopup />
      //     </Provider>
      //   );
      // });
      // const searchList = screen.getAllByText(/Nepal Ambulance Service/);
      // expect(searchList[0]).toBeDefined();
      // fireEvent.press(searchList[0]);
    });

    test("On typing search by medical institutions", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const searchInput = screen.getByTestId(
        "searchAutoCompleteInput-search-input"
      );
      fireEvent(searchInput, "onChangeText", "Hello");

      screen.rerender(
        <Provider store={store}>
          <NavigationContainer>
            <AmbulanceStack />
          </NavigationContainer>
          <ToastPopup />
        </Provider>
      );
    });

    test("no Internet case and retry", async () => {
      mockAxios = new MockAdapter(axios);
      mockAxios.onGet(/^(http|https):\/\//).networkError();
      //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
      const store = createStore(rootReducer);
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });

      // const primary = screen.getByTestId("validationModal-primary-btn");
      // fireEvent.press(primary);

      // screen.rerender(
      //   <Provider store={store}>
      //     <NavigationContainer>
      //       <AmbulanceStack />
      //     </NavigationContainer>
      //     <ToastPopup />
      //   </Provider>
      // );
    });
  });

  describe("simulations API FAILED CASE", () => {
    beforeEach(() => {
      moxios.install();
    });
    afterEach(() => {
      moxios.uninstall();
    });
    test("should work back button", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 200,
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(
        combineReducers({
          ...rootReducer,
          ambulanceServices: (
            state = {
              response: {
                data: [
                  {
                    name: "Nepal Ambulance Service",
                    city: "",
                    contact: ["01-4427833", "01-4427102"],
                    distance: 5,
                    address: "Ghattekulo Marg",
                    province: "Kathmandu",
                  },
                ],
                metadata: {
                  itemCount: 4,
                  last_updated: 14,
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
                      ambulance: {
                        version: 13,
                        isAvailable: "true",
                      },
                      "home-testing": {
                        version: 13,
                        isAvailable: "true",
                      },
                      region: { version: 13, isAvailable: "true" },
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

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });

      const backBtn = screen.getByTestId("back-btn");
      expect(backBtn).toBeDefined();
      fireEvent.press(backBtn);
      // expect(functionMockOne.mock.calls.length).toBe(1);
    });
    test("should work filterPopUp and region function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });

      const regionSelect = screen.getByText("Balkhu Chowk");
      expect(regionSelect).toBeDefined();
      fireEvent.press(regionSelect);

      screen.rerender(
        <Provider store={store}>
          <NavigationContainer>
            <AmbulanceStack />
          </NavigationContainer>
          <ToastPopup />
        </Provider>
      );
      // Todo

      // const tagBoxClose = screen.getByTestId("tagBox1");
      // expect(tagBoxClose).toBeDefined();

      // fireEvent.press(tagBoxClose);
    });
    test("should work filterPopUp and all region function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });

      const allRegion = screen.getByText("All Regions");
      expect(allRegion).toBeDefined();
      fireEvent.press(allRegion);
    });
    test("should work filterPopUp and close button", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      // const closeBtn = screen.getByTestId("customModal-close-btn");
      // expect(closeBtn).toBeDefined();
      // fireEvent.press(closeBtn);
    });
    test("should work filterPopUp and current location function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const currentLocationSelect = screen.getAllByText("Current Location");
      expect(currentLocationSelect[0]).toBeDefined();
      fireEvent.press(currentLocationSelect[0]);
      // expect(functionMockOne.mock.calls.length).toBe(1);
    });
    test("should work filterPopUp and Balkhu Chowk location function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      const functionMockOne = jest.fn();
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const filterBtn = screen.getByTestId(
        "searchAutoCompleteInput-filter-btn"
      );
      expect(filterBtn).toBeDefined();
      fireEvent.press(filterBtn);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const LocationSelect = screen.getByText("Balkhu Chowk");
      expect(LocationSelect).toBeDefined();
      fireEvent.press(LocationSelect);
      await waitFor(() => {
        return screen.rerender(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      // expect(functionMockOne.mock.calls.length).toBe(1);
    });
    test("should work scroll to refresh function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
      const store = createStore(rootReducer);
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const flatlistView = screen.getByTestId(
        "ambulanceServices-flatlist-view"
      );
      expect(flatlistView).toBeDefined();
      const eventData = {
        nativeEvent: {
          contentOffset: {
            y: -500,
          },
          contentSize: {
            // Dimensions of the scrollable content
            height: 500,
            width: 100,
          },
          layoutMeasurement: {
            // Dimensions of the device
            height: 100,
            width: 100,
          },
        },
      };
      fireEvent.scroll(flatlistView, eventData);
    });
    test("should work search function", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
      const store = createStore(rootReducer);
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      // const searchInput = screen.getByTestId("inputComponent-search-btn");
      // expect(searchInput).toBeDefined();
      // fireEvent.press(searchInput);
    });
    test("should work search function and select searchlist", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      //TODO not working scroll down to test refreshcontrol on refresh in Ambulance service line 181
      const store = createStore(
        combineReducers({
          ...rootReducer,
          ambulanceServices: (
            state = {
              response: {
                data: [
                  {
                    name: "Nepal Ambulance Service",
                    city: "",
                    contact: ["01-4427833", "01-4427102"],
                    distance: 5,
                    address: "Ghattekulo Marg",
                    province: "Kathmandu",
                  },
                ],
                metadata: {
                  itemCount: 4,
                  last_updated: 14,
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
                      ambulance: {
                        version: 13,
                        isAvailable: "true",
                      },
                      "home-testing": {
                        version: 13,
                        isAvailable: "true",
                      },
                      region: { version: 13, isAvailable: "true" },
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
      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      // const searchInput = screen.getByTestId("inputComponent-search-btn");
      // expect(searchInput).toBeDefined();
      // fireEvent.press(searchInput);

      // await waitFor(() => {
      //   return screen.rerender(
      //     <Provider store={store}>
      //       <NavigationContainer>
      //         <AmbulanceStack />
      //       </NavigationContainer>
      //       <ToastPopup />
      //     </Provider>
      //   );
      // });
      // const searchList = screen.getAllByText(/Nepal Ambulance Service/);
      // expect(searchList[0]).toBeDefined();
      // fireEvent.press(searchList[0]);
    });

    test("On typing search by medical institutions", async () => {
      moxios.stubRequest(/^(http|https):\/\//, {
        status: 401,
        message: "Network Error",
        response: {
          data: [
            {
              name: "24x7 Ambulance Service",
              city: "",
              contact: ["9840186344"],
              distance: "",
              distance_unit: "km",
              address: "Basundhara",
              province: "Kathmandu",
            },
          ],
        },
      });
      const store = createStore(rootReducer);

      let screen = await waitFor(() => {
        return render(
          <Provider store={store}>
            <NavigationContainer>
              <AmbulanceStack />
            </NavigationContainer>
            <ToastPopup />
          </Provider>
        );
      });
      const searchInput = screen.getByTestId(
        "searchAutoCompleteInput-search-input"
      );
      fireEvent(searchInput, "onChangeText", "Hello");

      screen.rerender(
        <Provider store={store}>
          <NavigationContainer>
            <AmbulanceStack />
          </NavigationContainer>
          <ToastPopup />
        </Provider>
      );
    });
  });
});
