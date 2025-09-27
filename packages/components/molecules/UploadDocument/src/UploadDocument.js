import React, { useState } from "react";
import {
  Text,
  TouchableOpacity,
  View,
  Image,
  ActionSheetIOS,
  Platform,
  PermissionsAndroid,
} from "react-native";
import DocumentPicker from "react-native-document-picker";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import RNModal from "react-native-modal";
import Toast from "react-native-toast-message";
import Pdf from "react-native-pdf";

import { MetLifeButton } from "@metlife-one/button";
import { upload, close } from "../assets";
import { Modal } from "@metlife-one/modal";
import { sumOfArray } from "@metlife-one/helper";

import FileOverView from "./FileOverview";
import { styles } from "./UploadDocument.styles";

const buttontype = ["Take Photo", "Photo Library", "Files", "Cancel"];

const standardImageSize = 5 * 1000000;
const standardPdfSize = 5 * 1000000;
const fileCountLimit = 5;
const totalFileLimit = 25 * 1000000;

const UploadDocument = ({
  loading = false,
  multiple = true,
  onUploadDocumentPress = () => {},
  files = [],
  onButtonPress = () => {},
  onDeleteFilePress = (index) => {},
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isFileVisible, setIsFileVisible] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const requestExternalStoragePermission = async () => {
    if (Platform.OS === "android") {
      try {
        const checkStatus = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
        );

        const checkStatus1 = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );

        if (checkStatus == false || checkStatus1 == false) {
          await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          ]);
        }
      } catch (err) {}
    }
  };

  const handleFilePickerPress = async () => {
    try {
      await requestExternalStoragePermission();

      const selectedFiles = await DocumentPicker.pick({
        allowMultiSelection: false,
        presentationStyle: "fullScreen",
        type: [DocumentPicker.types.images, DocumentPicker.types.pdf],
        copyTo: "documentDirectory",
      });

      setIsModalVisible(false);
      const sizeLimit = selectedFiles[0].type.includes("image")
        ? standardPdfSize
        : standardPdfSize;

      if (selectedFiles[0].size > sizeLimit) {
        setTimeout(() => {
          Toast.show({
            type: "error",
            text1: "Failed to upload file. The file size should not exceed 5MB",
          });
        }, 450);
      } else {
        const split = selectedFiles[0].fileCopyUri.split("/");
        const name = split.pop();
        const inbox = split.pop();
        const joinedUri = split.join("/");

        const newPathUri = `${joinedUri}/${inbox}/${decodeURI(name)}`;

        const newSelectedFiles = selectedFiles.map((v) => ({
          ...v,
          fileSize: v.size,
          newPathUri,
        }));

        onUploadDocumentPress(newSelectedFiles);
      }
    } catch (err) {
      setIsModalVisible(false);
    }
  };

  const handleTakePhotoPress = async () => {
    const options = {
      mediaType: "photo",
      includeBase64: true,
    };

    try {
      if (Platform.OS === "android") {
        const checkStatus = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.CAMERA
        );

        if (checkStatus == false) {
          await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA
          );
        }
      }

      const result = await launchCamera({
        includeBase64: true,
        saveToPhotos: true,
        quality: 0.8,
      });

      const { assets } = result;

      if (assets[0].fileSize > standardImageSize) {
        setTimeout(() => {
          Toast.show({
            type: "error",
            text1: "Failed to upload file. The file size should not exceed 5MB",
          });
        }, 450);
      } else {
        setIsModalVisible(false);
        onUploadDocumentPress(assets);
      }
    } catch (err) {
      setIsModalVisible(false);
    }
  };

  const handlePhotoLibraryPress = async () => {
    const options = {
      mediaType: "photo",
      presentationStyle: "fullScreen",
      includeBase64: true,
    };
    try {
      await requestExternalStoragePermission();

      const result = await launchImageLibrary({
        ...options,
        selectionLimit: 1,
      });
      const { assets } = result;

      if (assets[0].fileSize > standardImageSize) {
        setTimeout(() => {
          Toast.show({
            type: "error",
            text1: "Failed to upload file. The file size should not exceed 5MB",
          });
        }, 450);
      } else {
        const pathSplit = assets[0]?.uri.split("/");
        const filename = pathSplit.pop();
        setIsModalVisible(false);
        onUploadDocumentPress([
          {
            ...assets[0],
            fileCopyUri: assets[0]?.uri,
            fileSize: assets[0]?.fileSize,
            name: filename,
            newPathUri: assets[0]?.uri,
            size: assets[0]?.fileSize,
            type: assets[0]?.type,
            uri: assets[0]?.uri,
          },
        ]);
      }
    } catch (err) {
      setIsModalVisible(false);
    }
  };

  const toggleUploadButton = () =>
    setIsModalVisible((prevIsModalVisible) => !prevIsModalVisible);

  const onOpenFilePicker = (index) => {
    switch (index) {
      case 0:
        return handleTakePhotoPress();
      case 1:
        return handlePhotoLibraryPress();
      case 2:
        return handleFilePickerPress();
      case 3:
        return setIsModalVisible(false);
      default:
        return null;
    }
  };

  const toggleFile = (file) => {
    setSelectedFile(file);
    setIsFileVisible((prevIsModalVisible) => !prevIsModalVisible);
  };

  const handleUploadDocumentClick = () => {
    onButtonPress();
    const selectedFileTotal = sumOfArray(files, "fileSize");

    if (selectedFileTotal < totalFileLimit) {
      if (Array.isArray(files) && files.length < fileCountLimit) {
        if (Platform.OS === "ios") {
          ActionSheetIOS.showActionSheetWithOptions(
            {
              options: buttontype,
              cancelButtonIndex: 3,
            },
            (buttonIndex) => {
              onOpenFilePicker(buttonIndex);
            }
          );
        } else {
          toggleUploadButton();
        }
      } else {
        Toast.show({
          type: "error",
          text1: "Cannot upload more than 5 files.",
        });
      }
    } else {
      Toast.show({
        type: "error",
        text1: "Cannot upload files more than 25 MB..",
      });
    }
  };

  return (
    <>
      {(multiple || files.length <= 0) && (
        <>
          <MetLifeButton
            loading={loading === true}
            size="medium"
            variant="secondary"
            text="Upload Document"
            icon={upload}
            onPress={handleUploadDocumentClick}
            isDisabled={loading === true}
          />
          <View style={styles.marginTop5}>
            <Text style={styles.uploadDescription}>
              Accepted File Format: PNG, JPEG, PDF (Max Size: 5 MB)
            </Text>
          </View>
        </>
      )}
      <View style={styles.marginTop10}>
        {Array.isArray(files) &&
          files.map((file, index) => {
            return (
              <FileOverView
                loading={loading === index}
                key={index}
                file={file?.uri}
                filename={file?.fileName || file?.name}
                onDeletePress={() => {
                  if (loading === false) {
                    onDeleteFilePress(index);
                  } else {
                    //i.e. delete is in progresss
                    Toast.show({
                      text1: "Action is in progress.",
                      type: "error",
                    });
                    return;
                  }
                }}
                onFilePress={() => toggleFile(file)}
                fileType={file?.type?.includes("image") ? "image" : "pdf"}
              />
            );
          })}
      </View>

      <Modal
        isVisible={isModalVisible}
        onPressClose={toggleUploadButton}
        onPressBackdrop={toggleUploadButton}
      >
        <View style={styles.paddingBottom}>
          {buttontype.map((btn, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => onOpenFilePicker(index)}
            >
              <View style={styles.textContainer}>
                <Text style={styles.textStyle}>{btn}</Text>
              </View>

              {index < buttontype.length - 1 && (
                <View style={styles.lineStyle} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </Modal>

      <RNModal
        isVisible={isFileVisible}
        statusBarTranslucent={true}
        animationIn={"fadeIn"}
        animationOut={"fadeOut"}
        backdropTransitionOutTiming={0}
        style={styles.previewModal}
      >
        <View style={styles.crossTouch}>
          <TouchableOpacity
            hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
            onPress={() => toggleFile(null)}
          >
            <Image
              source={close}
              style={[styles.trashIcon, { tintColor: "#FFFFFF" }]}
            />
          </TouchableOpacity>
        </View>

        <View style={{ flex: 0.9 }}>
          {selectedFile?.type?.includes("image") ? (
            <Image
              source={{ uri: selectedFile?.uri }}
              style={styles.fileStyle}
            />
          ) : (
            <Pdf
              source={{ uri: selectedFile?.newPathUri }}
              style={{ height: "100%", width: "100%" }}
            />
          )}
        </View>
      </RNModal>
    </>
  );
};

export default UploadDocument;
