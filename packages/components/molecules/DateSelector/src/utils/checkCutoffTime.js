import moment from "moment";

const splitDateString = (date) => {
  const dateParts = date.split(" ");
  const dateComponents = dateParts[0].split("-");
  const timeComponents = dateParts[1].split(":");
  const year = parseInt(dateComponents[0]);
  const month = parseInt(dateComponents[1]) - 1; // month is zero-indexed
  const day = parseInt(dateComponents[2]);
  const hour = parseInt(timeComponents[0]);
  const minute = parseInt(timeComponents[1]);
  const second = parseInt(timeComponents[2]);

  return { year, month, day, hour, minute, second };
};

const getDatesBetween = (startDate, endDate) => {
  let dates = [];

  for (
    let currentDate = startDate;
    currentDate <= endDate;
    currentDate.setDate(currentDate.getDate() + 1)
  ) {
    let newDateOnSpecificTime = new Date(currentDate);

    dates.push({
      [moment(newDateOnSpecificTime).format("YYYY-MM-DD")]: {
        disabled: true,
      },
    });
  }

  return dates.reduce((result, item) => {
    const key = Object.keys(item)[0];
    result[key] = item[key];
    return result;
  }, {});
};

const checkCutoffTime = (currentDate, timeGap) => {
  const cutOffTime = 16;

  if (currentDate && timeGap) {
    const parsedGap = JSON.parse(timeGap);

    const { year, month, day, hour, minute, second } =
      splitDateString(currentDate);
    const serverDate = new Date(year, month, day, hour, minute, second);
    
    const dayOfWeek = moment(serverDate).format("dddd");

    let addedGapServerDate = new Date(serverDate);

    if (dayOfWeek === "Friday") {
      addedGapServerDate = new Date(
        addedGapServerDate.setHours(
          addedGapServerDate.getHours() + parsedGap + 24
        )
      );
    } else {
      addedGapServerDate = new Date(
        addedGapServerDate.setHours(addedGapServerDate.getHours() + parsedGap)
      );
    }

    let addedCutoffTime = new Date(addedGapServerDate);

    addedCutoffTime.setHours(cutOffTime);
    addedCutoffTime.setMinutes(0);
    addedCutoffTime.setSeconds(0);
    addedCutoffTime.setMilliseconds(0);

    const dates = getDatesBetween(serverDate, addedGapServerDate);

    if (addedCutoffTime - addedGapServerDate > 0) {
      return dates;
    } else {
      return {
        ...dates,
        [moment(addedGapServerDate).format("YYYY-MM-DD")]: { disabled: true },
      };
    }
  } else {
    return {};
  }
};

export { checkCutoffTime, splitDateString };
