import React, { useState } from "react";
import PropTypes from "prop-types";
import { Text, View, Image, TouchableOpacity } from "react-native";

import styles from "./MedicineTrackerCardStyle";
import { Add, Alarm, Close, Tick } from "../assets";

import { MedineTakeModal } from "@metlife-one/medinetakemodal";

/**
 * @function MedicineTrackerCard design to show medicine dose and reminder to track.
 * @param {Object} props
 * @returns {JSX.Element}
 */
const MedicineTrackerCard = ({
  medicineName = "Paracetamol",
  totalDose = "1",
  reminderStatus = "On",
  scheduledTime = "08:00 AM, Today",
  strength = "250",
  units = "mg",
  instruction = "Take before a meal",
  onActionClick = () => {},
  medReminderStatus = "",
  isReminderDisabled = false,
  showAdd = true,
}) => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <View style={styles.card}>
        <View style={styles.space}>
          <View>
            <Text style={styles.medicineTxt}>{medicineName}</Text>
            <Text style={styles.doseTxt}>Take {totalDose} Dose</Text>

            <View style={styles.row}>
              <Image
                resizeMode="contain"
                source={Alarm}
                style={styles.alarmIcon}
              />
              <Text style={styles.reminderTxt}>Reminder: {reminderStatus}</Text>
            </View>
          </View>
          {showAdd && (
            <View>
              {medReminderStatus === "" ? (
                <TouchableOpacity
                  disabled={isReminderDisabled}
                  onPress={() => setOpenModal(true)}
                  style={isReminderDisabled && { opacity: 0.5 }}
                >
                  <Image
                    resizeMode="contain"
                    source={Add}
                    style={styles.addIcon}
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => setOpenModal(true)}>
                  <Image
                    resizeMode="contain"
                    source={medReminderStatus === "take" ? Tick : Close}
                    style={styles.addIcon}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </View>

      {openModal && (
        <MedineTakeModal
          isVisible={openModal}
          rightTxt={medReminderStatus === "take" ? "Un-Take" : "Take"}
          leftTxt={medReminderStatus === "skip" ? "Un-Skip" : "Skip"}
          onPressBackdrop={() => setOpenModal(false)}
          onPressClose={() => setOpenModal(false)}
          onPressTake={() => {
            setOpenModal(false);
            onActionClick("take");
          }}
          onPressSkip={() => {
            setOpenModal(false);
            onActionClick("skip");
          }}
          medicineName={medicineName}
          scheduledTime={scheduledTime}
          strength={strength}
          units={units}
          dose={totalDose}
          instruction={instruction}
        />
      )}
    </>
  );
};

MedicineTrackerCard.propTypes = {
  medicineName: PropTypes.string,
  totalDose: PropTypes.number,
  reminderStatus: PropTypes.string,
  scheduledTime: PropTypes.string,
  strength: PropTypes.string,
  units: PropTypes.string,
  instruction: PropTypes.string,
  isReminderDisabled: PropTypes.bool,
};

export default MedicineTrackerCard;
