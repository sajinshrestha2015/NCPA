import { tableEnum } from "./constant";
import { database as db } from "./database";
import { isObject } from "lodash";
export const updateReminderNotificationIDTable = (
  reminders = [],
  username = {},
  cb = false
) => {
  let result = [];
  return new Promise((resolve, reject) => {
    db.transaction(function (tx) {
      reminders.map((reminder) => {
        tx.executeSql(
          "UPDATE reminder_notification set notification_id=? WHERE user_id=? and id=?",
          [reminder?.randomNotifyId, username, reminder?.id],
          (_, results) => {
            if (results?.rowsAffected > 0) {
              result.push("updated");
            }
            if (result?.length === reminders?.length) {
              resolve({
                status: "success",
                result: "Notification id updated successfully",
              });
            }
            if (cb) {
              cb();
            }
          },
          (error) => {
            result.push("error");
            if (result?.length === reminders?.length) {
              resolve({
                status: "error",
                result: error,
              });
            }
          }
        );
      });
    });
  });
};

{
  /*a funciton to update the notification id when user disables the reminder

required parameter {
  username
  reminder type
}
*/
}
export const setNotificationIdEmptyWhenDisabled = (data = {}) => {
  const { username, reminderType } = data;

  return new Promise((resolve, reject) => {
    db.transaction(function (tx) {
      tx.executeSql(
        "UPDATE reminder_notification set notification_id=? WHERE user_id=? and reminder_type=?",
        ["", username, reminderType],
        (_, results) => {
          if (results?.rowsAffected > 0) {
            resolve({
              status: "success",
              result: "Notification id updated successfully",
            });
          }
        },
        (error) => {
          reject({
            status: "error",
            result: error,
          });
        }
      );
    });
  });
};

{
  /* 
  Update exercise reminder table
*/
}
const updateTables = (
  data = {
    key: "value",
  },
  whereData = {
    user_id: "2",
    id: "1",
  },
  tbl_name = tableEnum.exerciseReminder
) => {
  const keys = Object.keys(data);
  const values = Object.values(data);
  const whereDatakeys = isObject(whereData) ? Object.keys(whereData) : [];
  const whereDatavalues = isObject(whereData) ? Object.values(whereData) : [];

  return new Promise((resolve, reject) => {
    db.transaction(function (tx) {
      const sql = `UPDATE ${tbl_name} set ${keys.join("=?, ")}=? ${
        whereData ? `WHERE ${whereDatakeys.join("=? AND ")}=?` : " "
      } `;

      tx.executeSql(
        sql,
        [...values, ...whereDatavalues],
        (_, results) => {
          if (results?.rowsAffected > 0 || true) {
            //incase of weekends and weekday and custom something date that is not present might be selected so affected row might be null
            resolve({
              status: "success",
              result: "Data updated successfully",
            });
          }
        },
        (error) => {
          reject({ status: "error", result: error });
        }
      );
    });
  });
};

export default updateTables;
