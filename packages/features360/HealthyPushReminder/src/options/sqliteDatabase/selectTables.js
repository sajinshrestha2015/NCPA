import { database as db } from "./database";
import { tableEnum } from "./constant";
import { reminderEnum } from "../../helper";

// const getJoinData = (join, tbl_name) => {
//   if (Array.isArray(join) && join.length) {
//     const tableNames = join.map((jn) => jn?.table);
//     return `${tbl_name}.*, ${tableNames.join(".*, ")}`;
//   } else {
//     return `${tbl_name}.*, ${join?.table}.*`;
//   }
// };

const selectTables = (
  tbl_name = tableEnum.exerciseReminder,
  // join = { table: tableEnum.exerciseFrequency, on: "reminder_id" },
  join = false,
  // where = {key: 'value'}
  where = false,
  limit = false,
  selectForGroup = "",
  groupBy = ""
) => {
  const whereDatakeys = where ? Object.keys(where) : [];
  const whereDatavalues = where ? Object.values(where) : [];
  return new Promise((resolve, reject) => {
    const sql = `SELECT ${
      join
        ? `${tbl_name}.*, ${join?.table}.id as join_id, ${join?.table}.*`
        : `*`
    } ${selectForGroup} FROM ${tbl_name} ${
      join
        ? `JOIN ${join?.table} ON ${join?.table}.${join?.on} = ${tbl_name}.id`
        : ""
    } ${
      where
        ? join
          ? `WHERE ${whereDatakeys
              .map((wh) => `${tbl_name}.${wh}`)
              .join("=? AND ")}=?`
          : `WHERE ${whereDatakeys.join("=? AND ")}=?`
        : ""
    } ${groupBy} ${limit ? `LIMIT ${limit}` : ""}`;
    db.transaction((tx) => {
      tx.executeSql(
        sql,
        [...whereDatavalues],
        (_, results) => {
          var data = [];
          for (let i = 0; i < results.rows.length; ++i) {
            data.push(results.rows.item(i));
          }
          resolve(data);
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};
const reminderTableUpdateEveryDayAndWeekDayWithNoEndDate = () => {};

{
  /*
  Yet to be scheduled

  required parameter {
  username
  limit
}
*/
}
export const selectReminderNotificationToBeScheduled = async (data = {}) => {
  /**
   * Possibility of normal notification overlaps the notification set by user in past for everyday (no end scenario) while sorting by upcomming date time with limit
   * so to overcome the problem the function below will change the date of all the reminder with have repeat type not of single to today date or according week date
   */
  await reminderTableUpdateEveryDayAndWeekDayWithNoEndDate();
  const { username, limit } = data;

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      /**
       * @author Rahul Shakya
       */
      // tx.executeSql(
      //   // `SELECT * FROM reminder_notification WHERE user_id=? and length(notification_id) = 0 ORDER BY date_time ASC LIMIT ${limit}`,
      //   `UPDATE reminder_notification
      //     SET date_time = DATETIME(CURRENT_DATE, '+' || CAST(STRFTIME('%H:%M', date_time) AS TEXT))
      //                , date_time = DATETIME(date_time, '+' || CAST((CASE WHEN CAST(STRFTIME('%w', CURRENT_DATE) AS INTEGER) <= CAST(STRFTIME('%w', date_time) AS INTEGER)
      //                       THEN CAST(STRFTIME('%w', date_time) AS INTEGER) - CAST(STRFTIME('%w', CURRENT_DATE) AS INTEGER)
      //                       ELSE CAST(STRFTIME('%w', date_time) AS INTEGER) - CAST(STRFTIME('%w', CURRENT_DATE) AS INTEGER) + 7 END) AS TEXT) || ' days')
      //   WHERE  user_id=? AND date_time < DATETIME('now') AND reminder_repeat = 'week';`,
      //   [username],
      //   (_, results) => {

      //   },
      //   (error) => {

      //   }
      // );
      // tx.executeSql(
      //   // `SELECT * FROM reminder_notification WHERE user_id=? and length(notification_id) = 0 ORDER BY date_time ASC LIMIT ${limit}`,
      //   `UPDATE reminder_notification
      //     SET date_time = datetime(
      //       strftime('%Y-%m-%d', 'now'),
      //       strftime('%H:%M:%S', date_time)
      //     )
      //   WHERE  user_id=? AND date_time < DATETIME('now') AND reminder_repeat = 'day';`,
      //   [username],
      //   (_, results) => {},
      //   (error) => {

      //   }
      // );

      tx.executeSql(
        // `SELECT * FROM reminder_notification WHERE user_id=? and length(notification_id) = 0 ORDER BY date_time ASC LIMIT ${limit}`,
        `SELECT *
        FROM reminder_notification 
        WHERE 
        user_id = ? 
        AND is_enabled = 1
        AND LENGTH(notification_id) = 0 
        AND strftime('%s', date_time) > strftime('%s',  datetime('now'), 'localtime')
        ORDER BY date_time ASC 
        
        LIMIT ${limit}`,
        [username],
        (_, results) => {
          var data = [];
          for (let i = 0; i < results.rows.length; ++i) {
            data.push(results.rows.item(i));
          }

          selectTables(tableEnum.reminderQuotes, false).then(
            (getQuotesFromTable) => {
              function shuffleQuotes(quotes = []) {
                for (let i = quotes.length - 1; i > 0; i--) {
                  const j = Math.floor(Math.random() * (i + 1));
                  [quotes[i], quotes[j]] = [quotes[j], quotes[i]]; // Swap elements
                }
              }

              function getRandomQuotes(
                quotes = [],
                quoteIndex,
                repetitions,
                numQuotes
              ) {
                shuffleQuotes(); // Initial shuffle
                const randomQuotes = [];
                function getNextQuote() {
                  const quote = quotes[quoteIndex];
                  quoteIndex = (quoteIndex + 1) % quotes.length;
                  if (quoteIndex === 0) {
                    repetitions++;
                    shuffleQuotes(quotes); // Shuffle again after completing a cycle
                  }
                  return quote;
                }
                for (let i = 0; i < numQuotes; i++) {
                  randomQuotes.push(
                    getNextQuote(quotes, quoteIndex, repetitions)
                  );
                }
                return randomQuotes;
              }
              // Exercise Quotes setup
              let randomExerciseQuotes = [
                "Ready to move? Your workout session awaits. Let's do this!",
                "Hello, fitness enthusiast! It's workout time. Let's sweat it out!",
                "Exercise is the best medicine. Let's work those muscles!",
                "No excuses today! Let's get moving now.",
                "Time for self-care! Your workout session awaits. Get active!",
              ];
              const numExerciseQuotes =
                data?.filter((v) => v.reminder_type == reminderEnum.exercise)
                  ?.length || 0; // Change this to the number of quotes you want
              if (numExerciseQuotes > 0) {
                const quotesExerciseArry = getQuotesFromTable
                  ?.filter(
                    (v) => v.quote_type == reminderEnum.exercise + "-reminder"
                  )
                  .map((v) => v?.quote_desc || "");
                const quotesExercise =
                  quotesExerciseArry || randomExerciseQuotes;
                let quoteExerciseIndex = 0;
                let repetitionsExercise = 0;
                randomExerciseQuotes = getRandomQuotes(
                  quotesExercise,
                  quoteExerciseIndex,
                  repetitionsExercise,
                  numExerciseQuotes
                );
              }

              // DrinkWater Quotes setup
              let randomDrinkWaterQuotes = [
                "Time to stand! Take a break, stretch your legs, and walk around.",
                "Sitting too long? Stand up, walk around, and refresh your day!",
                "Give your legs a stretch! Stand up, walk, and rejuvenate.",
                "Boost your energy! Stand up and take a short walk right now.",
                "Feeling stagnant? Stand up, walk around, and invigorate yourself.",
              ];
              const numDrinkWaterQuotes =
                data?.filter((v) => v.reminder_type == reminderEnum.drinkwater)
                  ?.length || 0; // Change this to the number of quotes you want
              if (numDrinkWaterQuotes > 0) {
                const quotesDrinkWaterArry = getQuotesFromTable
                  ?.filter(
                    (v) => v.quote_type == reminderEnum.drinkwater + "-reminder"
                  )
                  .map((v) => v?.quote_desc || "");
                const quotesDrinkWater =
                  quotesDrinkWaterArry || randomDrinkWaterQuotes;
                let quoteDrinkWaterIndex = 0;
                let repetitionsDrinkWater = 0;
                randomDrinkWaterQuotes = getRandomQuotes(
                  quotesDrinkWater,
                  quoteDrinkWaterIndex,
                  repetitionsDrinkWater,
                  numDrinkWaterQuotes
                );
              }

              // MedicineIntake Quotes setup
              let randomMedicineIntakeQuotes = [
                "Hydration time! Grab a glass of water and quench your thirst.",
                "Stay refreshed! It's time to sip some water and stay hydrated.",
                "Water is essential! Take a break and hydrate yourself.",
                "Hydrate your way to wellness! Drink water and feel revitalized.",
                "Water break alert! Replenish yourself with a glass of water.",
              ];
              const numMedicineIntakeQuotes =
                data?.filter(
                  (v) => v.reminder_type == reminderEnum.medicineIntake
                )?.length || 0; // Change this to the number of quotes you want
              if (numMedicineIntakeQuotes > 0) {
                const quotesMedicineIntakeArry = getQuotesFromTable
                  ?.filter(
                    (v) =>
                      v.quote_type == reminderEnum.medicineIntake + "-reminder"
                  )
                  .map((v) => v?.quote_desc || "");
                const quotesMedicineIntake =
                  quotesMedicineIntakeArry || randomMedicineIntakeQuotes;
                let quoteMedicineIntakeIndex = 0;
                let repetitionsMedicineIntake = 0;
                randomMedicineIntakeQuotes = getRandomQuotes(
                  quotesMedicineIntake,
                  quoteMedicineIntakeIndex,
                  repetitionsMedicineIntake,
                  numMedicineIntakeQuotes
                );
              }

              // StandupWalk Quotes setup
              let randomStandupWalkQuotes = [
                "Health first! It's time to take your medication. Stay on track.",
                "Prioritize your well-being! Remember to take your medication.",
                "Stay consistent! Take your medication right now.",
                "Daily dose reminder: It's time to take your medicine.",
                "Don't miss a dose! Take your medication and stay well.",
              ];
              const numStandupWalkQuotes =
                data?.filter(
                  (v) => v.reminder_type == reminderEnum.standupandwalk
                )?.length || 0; // Change this to the number of quotes you want
              if (numStandupWalkQuotes > 0) {
                const quotesStandupWalkArry = getQuotesFromTable
                  ?.filter(
                    (v) =>
                      v.quote_type == reminderEnum.standupandwalk + "-reminder"
                  )
                  .map((v) => v?.quote_desc || "");
                const quotesStandupWalk =
                  quotesStandupWalkArry || randomStandupWalkQuotes;
                let quoteStandupWalkIndex = 0;
                let repetitionsStandupWalk = 0;
                randomStandupWalkQuotes = getRandomQuotes(
                  quotesStandupWalk,
                  quoteStandupWalkIndex,
                  repetitionsStandupWalk,
                  numStandupWalkQuotes
                );
              }

              const theDataWithQuotes = data.map((v, i) => {
                if (v.reminder_type == reminderEnum.exercise) {
                  v.randomQuotes = randomExerciseQuotes[i];
                } else if (v.reminder_type == reminderEnum.drinkwater) {
                  v.randomQuotes = randomDrinkWaterQuotes[i];
                } else if (v.reminder_type == reminderEnum.medicineIntake) {
                  v.randomQuotes = randomMedicineIntakeQuotes[i];
                } else if (v.reminder_type == reminderEnum.standupandwalk) {
                  v.randomQuotes = randomStandupWalkQuotes[i];
                } else {
                  v.randomQuotes = "Believe you can and you're halfway there.";
                }
                return v;
              });
              resolve(theDataWithQuotes);
            }
          );
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};

{
  /*
  Already scheduled

  required parameter {
  username
  limit
}
*/
}
export const selectReminderNotificationAlreadyScheduled = (username = {}) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        "SELECT * FROM reminder_notification WHERE user_id=? and length(notification_id) > 0 ORDER BY date_time ASC",
        [username],
        (_, results) => {
          var data = [];
          for (let i = 0; i < results.rows.length; ++i) {
            data.push(results.rows.item(i));
          }
          resolve(data);
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};

{
  /*
  Already scheduled
  
  required parameter {
  username
  reminder type
}
*/
}
export const selectReminderNotificationByUserIdNType = (data = {}) => {
  const { username, reminderType, reminderId } = data;

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT * FROM reminder_notification WHERE user_id=? and reminder_type=? ${
          reminderId ? `and reminder_id=${reminderId}` : ""
        } and length(notification_id) > 0`,
        [username, reminderType],
        (_, results) => {
          var data = [];
          for (let i = 0; i < results.rows.length; ++i) {
            data.push(results.rows.item(i));
          }
          resolve(data);
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};

{
  /*
  All already scheduled

  required parameter {
  username
}
*/
}
export const selectAllReminderNotificationAlreadyScheduled = (
  username = false
) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        // "SELECT * FROM reminder_notification WHERE user_id=? and length(notification_id) > 0 ORDER BY date_time ASC",
        `SELECT * FROM reminder_notification WHERE ${
          username ? `user_id=? and ` : " "
        }  length(notification_id) > 0 ORDER BY date_time ASC`,
        username ? [username] : [],
        (_, results) => {
          var data = [];
          for (let i = 0; i < results.rows.length; ++i) {
            data.push(results.rows.item(i));
          }
          resolve(data);
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};

export const selectFromExerciseReminderJoinFrequency = (username = {}) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        "SELECT exercise_reminder.*, exercise_frequency.* FROM exercise_reminder INNER JOIN exercise_frequency ON exercise_reminder.id = exercise_frequency.exercise_reminder_id WHERE exercise_reminder.user_id=?",
        [username],
        (_, results) => {
          var data = [];
          for (let i = 0; i < results.rows.length; ++i) {
            data.push(results.rows.item(i));
          }
          resolve(data);
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};

export const selectFromMedicineIntakeReminderJoinFrequency = (
  username = {}
) => {
  //Todo
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT medicine_intake.id as med_id, medicine_intake.*, medicine_intake_frequency.id as freq_id, medicine_intake_frequency.*, reminder_notification.id as rem_notifi_id, reminder_notification.* FROM medicine_intake
        JOIN medicine_intake_frequency ON medicine_intake.id = medicine_intake_frequency.medicine_reminder_id
        JOIN reminder_notification ON medicine_intake_frequency.medicine_reminder_id = reminder_notification.reminder_id
        WHERE medicine_intake.user_id=?
        AND reminder_notification.reminder_type=?
        AND DATE(reminder_notification.date_time) >= DATE('now', '-7 day')
        AND DATE(reminder_notification.date_time) <= DATE('now', '+7 day')
        ORDER BY reminder_notification.date_time ASC`,
        [username, reminderEnum.medicineIntake],
        (_, results) => {
          var data = [];
          for (let i = 0; i < results.rows.length; ++i) {
            data.push(results.rows.item(i));
          }

          resolve(data);
        },
        (error) => {
          reject(error);
        }
      );
    });
  });
};

export default selectTables;
