import React, { useState, createContext } from "react";

const ModalContext = createContext({});

export const ModalProvider = ({ children }) => {
  const [alert, setAlert] = useState();

  return (
    <>
      <ModalContext.Provider value={{ alert, setAlert }}>
        {children}
      </ModalContext.Provider>
    </>
  );
};

export const useModal = () => {
  const context = React.useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within an ModalProvider");
  }
  return context;
};
