import React from "react";
import { Context, Provider } from "./faq";
const Providers = ({ children }) => {
  return <Provider>{children}</Provider>;
};

export { Providers, Context };
