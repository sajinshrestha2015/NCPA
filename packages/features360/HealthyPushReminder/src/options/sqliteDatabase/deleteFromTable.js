import { tableEnum } from "./constant";
import { database as db } from "./database";

export const deleteFromTables = (
  tbl_name = tableEnum.exerciseReminder,
  // where = {key: 'value'}
  where = false,
  customWhereQuery = false
) => {
  const whereDatakeys = where ? Object.keys(where) : [];
  const whereDatavalues = where ? Object.values(where) : [];
  return new Promise((resolve, reject) => {
    db.transaction(function (tx) {
      tx.executeSql(
        `DELETE FROM ${tbl_name} ${
          where ? `WHERE ${whereDatakeys.join("=? AND ")}=?` : ""
        }${
          customWhereQuery
            ? where
              ? `AND ${customWhereQuery}`
              : `WHERE ${customWhereQuery}`
            : ""
        }`,
        [...whereDatavalues],
        function (txx, results) {
          if (results.rowsAffected > 0) {
            resolve("Successfully deleted.");
          } else {
            resolve("No data to delete.");
          }
        },
        function (error) {
          reject(error);
        }
      );
    });
  });
};

export const deleteTable = (tbl_name = tableEnum.exerciseReminder) => {
  return new Promise((resolve, reject) => {
    db.transaction(function (tx) {
      tx.executeSql(
        `DROP TABLE ${tbl_name}`,
        [],
        function (txx, results) {
          resolve("Successfully deleted.");
        },
        function (error) {
          reject(error);
        }
      );
    });
  });
};
