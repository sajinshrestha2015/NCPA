/**
 * @format
 */

import {AppRegistry, Platform} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  checkNotifications,
  requestNotifications,
} from 'react-native-permissions';
import App, {
  isNavigationReady,
  navigationRef,
  scheduleRemainingReminders,
} from '@metlife-one-nepal/app';
import {name as appName} from './app.json';

import {
  removePrevAndSetNewReminders,
  deviceReminderLimit,
  reminderEnum,
  insertIntoTables,
  tableEnum,
  drinkWaterTakenReminderFunction,
  updateTables,
} from '@metlife-one/healthypushreminder';
import moment from 'moment';
import Toast from 'react-native-toast-message';
import notifee, {EventType} from '@notifee/react-native';
import {isEmpty} from 'lodash';

const isPlatformIOS = Platform.OS === 'ios';

const handleDrinkWaterActions = async notifi => {
  await isNavigationReady();
  switch (notifi?.action) {
    case 'taken':
      drinkWaterTakenReminderFunction(notifi, () => {});
      break;
    case 'view':
      if (isEmpty(notifi?.AuthDataData)) {
      } else {
        setTimeout(() => {
          navigationRef.current.navigate('HealthyPushReminder', {
            screen: 'HealthyPushReminderList',
          });
        }, 1000);
      }

      break;
    case 'dismiss':
      break;
    default:
      break;
  }
};

const handleMedicineIntakeActions = async notifi => {
  switch (notifi?.action) {
    case 'taken':
      await updateTables(
        {
          reminder_status: 'take',
        },
        {id: notifi?.data?.reminder_notifi_id},
        tableEnum.reminderNotification,
      );
      break;
    case 'skipped':
      await updateTables(
        {
          reminder_status: 'skip',
        },
        {id: notifi?.data?.reminder_notifi_id},
        tableEnum.reminderNotification,
      );
      break;
    case 'view':
      if (isEmpty(notifi?.AuthDataData)) {
      } else {
        setTimeout(() => {
          navigationRef.current.navigate('HealthyPushReminder', {
            screen: 'HealthyPushReminderList',
          });
        }, 1000);
      }

      break;
    default:
      break;
  }
};

const handleNotificationActions = notification => {
  if (notification?.data?.reminder === reminderEnum.drinkwater) {
    handleDrinkWaterActions(notification);
  } else if (notification?.data?.reminder === reminderEnum.medicineIntake) {
    handleMedicineIntakeActions(notification);
  }
};

const eventFunction = async ({type, detail, ...data}) => {
  const AuthDataData = await AsyncStorage.getItem('@AuthData');

  // const LastActiveData = await AsyncStorage.getItem('@LastActive');
  // __DEV__ && console.log('LastActive - jaksdakjsgdjasd', LastActiveData);

  if (type === EventType.PRESS || type === EventType.ACTION_PRESS) {
    const reminderType = detail?.notification?.data?.reminder;
    if (isEmpty(AuthDataData)) {
      // __DEV__ && console.log('data ---------- 3', type);
      /// Not logged in
      if (isEmpty(reminderType)) {
      } else {
        switch (reminderType) {
          case reminderEnum.drinkwater:
            // __DEV__ && console.log('data ---------- 4', type);
            await AsyncStorage.setItem(
              '@Navigation',
              'HealthyPushReminderList',
            );
            break;

          case reminderEnum.exercise:
            await AsyncStorage.setItem(
              '@Navigation',
              'HealthyPushReminderList',
            );
            break;

          case reminderEnum.medicineIntake:
            await AsyncStorage.setItem(
              '@Navigation',
              'HealthyPushReminderList',
            );
            break;

          case reminderEnum.standupandwalk:
            await AsyncStorage.setItem(
              '@Navigation',
              'HealthyPushReminderList',
            );
            break;

          // default:
          //   await AsyncStorage.removeItem('@Navigation');
        }
      }
    } else {
      // __DEV__ && console.log('data ---------- 1', type);
      //logged in
      if (type === EventType.PRESS) {
        // scheduleRemainingReminders({
        //   userName: detail?.notification?.data?.user_id,
        // });
        if (isEmpty(reminderType)) {
        } else {
          switch (reminderType) {
            case reminderEnum.drinkwater:
              // __DEV__ && console.log('data ---------- 2', reminderType);
              setTimeout(() => {
                navigationRef.current.navigate('HealthyPushReminder', {
                  screen: 'HealthyPushReminderList',
                });
              }, 1000);

              break;

            case reminderEnum.exercise:
              setTimeout(() => {
                navigationRef.current.navigate('HealthyPushReminder', {
                  screen: 'HealthyPushReminderList',
                });
              }, 1000);

              break;

            case reminderEnum.medicineIntake:
              setTimeout(() => {
                navigationRef.current.navigate('HealthyPushReminder', {
                  screen: 'HealthyPushReminderList',
                });
              }, 1000);

              break;

            case reminderEnum.standupandwalk:
              setTimeout(() => {
                navigationRef.current.navigate('HealthyPushReminder', {
                  screen: 'HealthyPushReminderList',
                });
              }, 1000);

              break;

            // default:
            //   await AsyncStorage.removeItem('@Navigation');
          }
        }
      }
    }

    if (type === EventType.ACTION_PRESS) {
      handleNotificationActions({
        ...detail.notification,
        action: detail?.pressAction?.id,
        AuthDataData,
      });
    }
  }
};
notifee.onBackgroundEvent(eventFunction);
notifee.onForegroundEvent(eventFunction);
notifee.getInitialNotification().then(async d => {
  // const aa = {
  //   notification: {
  //     android: {
  //       asForegroundService: false,
  //       autoCancel: true,
  //       badgeIconType: 2,
  //       category: 'reminder',
  //       channelId: 'exercise-reminder-id',
  //       chronometerDirection: 'up',
  //       circularLargeIcon: false,
  //       colorized: false,
  //       defaults: [Array],
  //       groupAlertBehavior: 0,
  //       groupSummary: false,
  //       importance: 3,
  //       lightUpScreen: false,
  //       localOnly: false,
  //       loopSound: false,
  //       ongoing: false,
  //       onlyAlertOnce: false,
  //       pressAction: [Object],
  //       showChronometer: false,
  //       showTimestamp: false,
  //       smallIcon: 'ic_launcher',
  //       visibility: 0,
  //     },
  //     body: "Ready to move? Your workout session awaits. Let's do this!",
  //     data: {
  //       allowWhileIdle: 'true',
  //       channelId: 'exercise-reminder-id',
  //       date: 'Fri Oct 13 2023 15:07:00 GMT+0545 (+0545)',
  //       id: '1',
  //       message: "Ready to move? Your workout session awaits. Let's do this!",
  //       notification_id: '323696951',
  //       reminder: 'exercise',
  //       reminder_id: '1',
  //       reminder_notifi_id: 1834,
  //       repeatTime: '1',
  //       userInfo: [Object],
  //       user_id: '9869576947',
  //     },
  //     id: 'sRaaZ6CPpEldegLUySub',
  //     title: 'MetLife - Exercise reminder',
  //   },
  //   pressAction: {id: 'default-1', launchActivity: 'default'},
  // };
  if (d != null) {
    await eventFunction({detail: d, type: EventType.PRESS});
  }
});

AppRegistry.registerComponent(appName, () => App);
