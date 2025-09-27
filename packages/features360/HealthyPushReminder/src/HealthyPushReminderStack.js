import React from "react";
import { Provider } from "./options/context";
import * as Login from "@metlife-one/login";
import HealthyPushReminderStacks from "./HealthyPushReminderStacks";
const HealthyPushReminderStack = () => {
  return (
    <Provider>
      <Login.Provider>
        <HealthyPushReminderStacks />
      </Login.Provider>
    </Provider>
  );
};

export default HealthyPushReminderStack;
