import { tableEnum, createTableEnum } from "./constant";
import { database as db } from "./database";

const createTables = (tbl_name = tableEnum.exerciseReminder) => {
  db.transaction(function (tx) {
    tx.executeSql(
      `SELECT name FROM sqlite_master WHERE type='table' AND name='${tbl_name}'`,
      [],
      function (txx, res) {
        let len = res?.rows?.length || 0;
        if (len === 0) {
          txx.executeSql(
            `CREATE TABLE IF NOT EXISTS ${tbl_name} ${createTableEnum[tbl_name]}`,
            [],
            () => {},
            (e) => {}
          );
        }
      },
      function (error) {}
    );
  });
};

export default createTables;
