import { openDatabase } from "react-native-sqlite-storage";

export var database = openDatabase(
  { name: "360HealthDB.db", location: "default" },
  () => {},
  function (error) {}
);
