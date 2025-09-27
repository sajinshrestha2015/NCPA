import React, { useState, useEffect, useCallback } from "react";
import { View, ScrollView } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useIsFocused } from "@react-navigation/native";
import Toast from "react-native-toast-message";

import { HeaderInnerPage } from "@metlife-one/header";
import CustomSwitch from "@metlife-one/customswitch/CustomSwitch";
import { useAuth } from "@metlife-apac/react-hooks";
import { EditReminderToogle } from "@metlife-one/editremindertoogle";

import {
  deleteFromTables,
  selectReminderNotificationByUserIdNType,
  selectTables,
  tableEnum,
  updateTables,
} from "../../options/sqliteDatabase";
import {
  reminderEnum,
  triggerCancelLocalReminder,
  checkPermission,
  removePrevAndSetNewReminders,
  deviceReminderLimit,
} from "../../helper";
import styles from "./EditMedicineReminderStyle";

const EditMedicineReminder = ({ navigation }) => {
  const isFocused = useIsFocused();
  const { profile } = useAuth();

  const [sendReminderToogle, setSendReminderToogle] = useState(true);
  const [medicineData, setMedicineData] = useState([]);

  const getMedicineData = async () => {
    const medicine = await selectTables(tableEnum.medicineIntake, {
      table: tableEnum.medicineIntakeFrequency,
      on: "medicine_reminder_id",
    });

    const isDisabled =
      Array.isArray(medicine) && medicine.every((obj) => obj.is_enabled === 0);

    setSendReminderToogle(!isDisabled);

    setMedicineData(medicine);

    /**
     * go back to previous screen if there are no reminders scheduled after removing it manually from edit scree.
     */
    medicine.length === 0 && navigation.pop();
  };

  useEffect(() => {
    getMedicineData();
  }, [isFocused]);

  const onToogleSwitch = async () => {
    // turn off all the reminders
    if (sendReminderToogle) {
      /**
       * function to update is_enabled to 0 for all medicine reminders in medicine intake
       */
      await updateTables(
        {
          is_enabled: 0,
        },
        {
          user_id: profile?.userName || "",
        },
        tableEnum.medicineIntake
      );

      /**
       * function to cancel all the medicine reminders is available
       */
      const response = await selectReminderNotificationByUserIdNType({
        username: profile?.userName || "",
        reminderType: reminderEnum.medicineIntake,
      });

      if (Array.isArray(response) && response.length > 0) {
        triggerCancelLocalReminder(
          response.map((localNoti) => localNoti?.notification_id)
        );
      }

      /**
       * function to update is_enabled to 0 for all medicine reminder of that user in reminder_notification table
       */
      await updateTables(
        { notification_id: "", is_enabled: 0 },
        {
          user_id: profile?.userName || "",
          reminder_type: reminderEnum.medicineIntake,
        },
        tableEnum.reminderNotification
      );

      Toast.show({
        type: "success",
        text1: "Reminder turned off successfully",
      });
    }
    // turn on all the reminders
    else {
      /**
       * function to update is_enabled to 1 for all medicine reminders in medicine intake
       */
      await updateTables(
        {
          is_enabled: 1,
        },
        {
          user_id: profile?.userName || "",
        },
        tableEnum.medicineIntake
      );

      /**
       * function to update is_enabled to 1 for all medicine reminder of that user in reminder_notification table
       */
      await updateTables(
        { is_enabled: 1 },
        {
          user_id: profile?.userName || "",
          reminder_type: reminderEnum.medicineIntake,
        },
        tableEnum.reminderNotification
      );

      await removePrevAndSetNewReminders(
        profile?.userName,
        deviceReminderLimit
      );

      Toast.show({
        type: "success",
        text1: "Reminder turned on successfully",
      });
    }

    setSendReminderToogle(!sendReminderToogle);

    getMedicineData();
  };

  /**
   * a function to toggle on or off the medicine reminder
   * @param {object} val medicine reminder object
   * @param {number} idx Eg: 1
   */
  const handleToggleReminder = async (val) => {
    setMedicineData((prevMedicine) => {
      return prevMedicine.map((prev) => {
        return val?.medicine_reminder_id === prev?.medicine_reminder_id
          ? { ...prev, is_enabled: prev?.is_enabled === 1 ? 0 : 1 }
          : prev;
      });
    });

    try {
      checkPermission();
      await updateTables(
        {
          is_enabled: val?.is_enabled === 1 ? 0 : 1,
        },
        {
          user_id: profile?.userName || "",
          id: val?.medicine_reminder_id,
        },
        tableEnum.medicineIntake
      );

      // turn off
      if (val?.is_enabled === 1) {
        const response = await selectReminderNotificationByUserIdNType({
          username: profile?.userName || "",
          reminderType: reminderEnum.medicineIntake,
          reminderId: val?.medicine_reminder_id,
        });

        if (Array.isArray(response) && response.length > 0) {
          triggerCancelLocalReminder(
            response.map((localNoti) => localNoti?.notification_id)
          );
        }
        await updateTables(
          { notification_id: "", is_enabled: 0 },
          {
            user_id: profile?.userName || "",
            reminder_type: reminderEnum.medicineIntake,
            reminder_id: val?.medicine_reminder_id,
          },
          tableEnum.reminderNotification
        );

        Toast.show({
          type: "success",
          text1: "Reminder turned off successfully",
        });
      }
      //turn on
      else {
        await updateTables(
          { is_enabled: 1 },
          {
            user_id: profile?.userName || "",
            reminder_type: reminderEnum.medicineIntake,
            reminder_id: val?.medicine_reminder_id,
          },
          tableEnum.reminderNotification
        );

        await removePrevAndSetNewReminders(
          profile?.userName,
          deviceReminderLimit
        );

        Toast.show({
          type: "success",
          text1: "Reminder turned on successfully",
        });
      }
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Failed to disable reminder",
      });
    }
  };

  const getDescription = (med) => {
    let des = "";

    const parsedTime = med?.time ? JSON.parse(med?.time) : [];
    const parsedDays =
      med?.custom_days !== "" ? JSON.parse(med?.custom_days) : [];

    const timeFormat = `${parsedTime?.map((t) => t?.time || "").join(", ")}`;

    if (med?.name === "Everyday") {
      des = `${med?.name}: ${timeFormat}`;
    } else {
      des = `${parsedDays.map((d) => `${d}: ${timeFormat}`).join(", ")}`;
    }

    return des;
  };

  return (
    <View style={styles.main}>
      <HeaderInnerPage
        title="Edit Reminders"
        showCloseButton={false}
        onPressBack={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp(3) }}
      >
        <CustomSwitch
          labelStyle={styles.switchLabel}
          CustomContainerStyle={styles.switchStyle1}
          label="Send me all medicine reminders"
          onToggle={onToogleSwitch}
          isOn={sendReminderToogle}
          labelView={styles.labelView}
        />

        {sendReminderToogle &&
          Array.isArray(medicineData) &&
          medicineData?.map((med, index) => {
            return (
              <EditReminderToogle
                key={index}
                title={med?.medication_name}
                onToggle={() => handleToggleReminder(med)}
                isOn={med?.is_enabled === 1}
                onPressEdit={() =>
                  navigation.navigate("AddMedicine", { medicine: med })
                }
                description={getDescription(med)}
              />
            );
          })}
      </ScrollView>
    </View>
  );
};

export default EditMedicineReminder;
