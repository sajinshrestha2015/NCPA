import _ from "lodash";

import { tableEnum } from "./constant";
import { database as db } from "./database";

const insertIntoTables = (
  data = {
    key: "value",
  },
  tbl_name = tableEnum.exerciseReminder
) => {
  const keys = Object.keys(data);
  const values = Object.values(data);
  return new Promise((resolve, reject) => {
    db.transaction(function (tx) {
      tx.executeSql(
        `INSERT INTO ${tbl_name} (${keys.join(", ")}) VALUES (${keys
          .map(() => "?")
          .join(", ")})`,
        values,
        (tx, results) => {
          resolve(results?.insertId || 1);
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};

export const bulkInsert = (
  data = [
    {
      key: "value",
    },
    {
      key: "value",
    },
  ],
  tbl_name = tableEnum.exerciseReminder
) => {
  return new Promise((resolve, reject) => {
    var parameters = [];
    var bigqery = "";
    let objectKeys =
      Array.isArray(data) && data.length > 0 ? Object.keys(data[0]) : [];

    db.transaction(function (tx) {
      data.map((item) => {
        bigqery += `(${objectKeys.map((_) => "?").join(",")})`;

        let objectValues = Object.values(item);

        objectValues.map((val) => {
          parameters.push(val);
        });

        let paramsLength = objectKeys.length * 100;

        if (parameters.length == paramsLength) {
          const theSQL =
            `INSERT INTO ${tbl_name} (${objectKeys.join(",")}) VALUES ` +
            bigqery +
            ";";

          tx.executeSql(theSQL, parameters),
            function () {},
            function (e) {
              reject({
                status: "error",
                error: { message: "offline insert error" },
              });
            };
          // reset the varriables
          parameters = [];
          bigqery = "";
        } else {
          bigqery += ",";
        }
      });

      if (bigqery !== "") {
        const theSQL =
          `INSERT INTO ${tbl_name} (${objectKeys.join(",")}) VALUES ` +
          bigqery.slice(0, -1) +
          ";";

        tx.executeSql(
          theSQL,
          parameters,
          function () {
            resolve({ status: "success", result: "Inserted successfully" });
          },
          function (e) {
            reject({
              status: "error",
              error: { message: "offline insert error" },
            });
          }
        );
      } else {
        resolve({ status: "success", result: "Inserted successfully" });
      }
    });
  });
};

export default insertIntoTables;
