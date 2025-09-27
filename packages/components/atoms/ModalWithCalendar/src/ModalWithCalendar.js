import React, { useState, useEffect } from "react";
import { DatePicker } from "./datePicker/DatePicker";
import { Modal } from "@metlife-one/modal";

const ModalWithCalendar = ({
  height,
  isVisible,
  title,
  selected,
  current,
  selectorStartingYear,
  onDateChange,
  onPressClose,
  onPressBackdrop,
}) => {
  const [clicked, setClicked] = useState(false);
  const [calmode, setCalmode] = useState("monthYear");

  const onMonthYearChangePress = () => {
    setClicked(true);
    setCalmode("calendar");
  };

  useEffect(() => {
    setCalmode("calendar");
  }, []);

  return (
    <Modal
      height={height}
      isVisible={isVisible}
      title={title}
      showCloseButton={true}
      onPressClose={onPressClose}
      onPressBackdrop={onPressBackdrop}
    >
      <DatePicker
        mode={calmode}
        onMonthYearChange={onMonthYearChangePress}
        selectorStartingYear={selectorStartingYear}
        onDateChange={onDateChange}
        selected={selected}
        current={current}
      />
    </Modal>
  );
};
export default ModalWithCalendar;
