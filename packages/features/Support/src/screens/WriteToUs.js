import React, { useState, useCallback, useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Config from "react-native-config";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { useAuth } from "@metlife-apac/react-hooks";
import { HeaderInnerPage } from "@metlife-one/header";
import { Input, InputDropdownModal } from "@metlife-one/input";
import { DialogBox } from "@metlife-one/dialogbox";
import { MetLifeButton } from "@metlife-one/button";
import { TermsAndCondition } from "@metlife-one/termsandcondition";
import { Modal } from "@metlife-one/modal";
import { ServerErrorModal } from "@metlife-one/servererrormodal";
import { Loader } from "@metlife-one/loader";
import { UploadDocument } from "@metlife-one/uploaddocument";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { isEmpty } from "lodash";
import Toast from "react-native-toast-message";
const API_ENDPOINT_V2 = Config.API_URL + `/support/contact-us`;

export const WriteToUs = ({ navigation }) => {
  const { profile } = useAuth();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [fileUri, setFileUri] = useState([]);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState({
    title: null,
    subtitle: null,
  });
  const [isServerError, setIsServerError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const sumReducer = useCallback(
    (acc, curr) => {
      return acc + curr.fileSize;
    },
    [selectedFiles]
  );

  const filterUri = useCallback(() => {
    return selectedFiles.map((s) => s.uri);
  }, [selectedFiles]);

  useEffect(() => {
    setFileUri(filterUri);
  }, [selectedFiles]);

  const onUploadDocument = (files) => {
    const total = files.reduce(sumReducer, 0);
    if (selectedFiles.length > 2 || total > 5000000) {
      setIsError(true);
      setErrorMessage({
        title: "File Upload Error",
        subtitle:
          "You can only upload up to 2 documents and the total file size should not exceed 5MB",
      });
      return;
    }
    setSelectedFiles([...selectedFiles, ...(files || [])]);
  };

  const onDeleteDocument = (index) => {
    const prevSelectedFiles = [...selectedFiles];
    prevSelectedFiles.splice(index, 1);
    setSelectedFiles(prevSelectedFiles);
  };

  const onSubmit = async (data) => {
    const { name, mobileNumber, emailId, categoryType, comments } = data;
    const formdata = new FormData();

    // v2 API
    selectedFiles.forEach((file) => {
      const pathSplit = !isEmpty(file?.newPathUri)
        ? file?.newPathUri.split("/")
        : file?.uri.split("/");
      const filename = pathSplit.pop();
      if (file.type.includes("image")) {
        const media = {
          name: file.fileName,
          uri: file.uri,
          type: file.type,
        };
        formdata.append("files", media);
      } else {
        const media = {
          name: file.name,
          uri: file.newPathUri,
          type: file.type,
        };
        formdata.append("files", media);
      }
    });
    formdata.append("name", name);
    formdata.append("mobileNumber", mobileNumber);
    formdata.append("emailId", emailId);
    formdata.append("categoryType", categoryType.value);
    formdata.append("comments", comments);
    try {
      setIsLoading(true);
      const res = await axios({
        method: "POST",
        url: API_ENDPOINT_V2,
        data: formdata,
        headers: {
          "Content-Type": "multipart/form-data",
        },
        transformRequest: (data, error) => {
          return formdata;
        },
      });
      if (res.status === 200) {
        setIsLoading(false);
        navigation.navigate("WriteToUsSuccess");
      }
    } catch (error) {
      console.error(error);
      if (!isEmpty(error?.response?.data?.errDesc)) {
        Toast.show({
          type: "error",
          visibilityTime: 8000,
          text1: error?.response?.data?.errDesc,
        });
      }
      setIsLoading(false);
      setIsServerError(true);
    }
  };

  //email default checks, might want to get backend to not return - for empty fields, but return null
  const emailDefaultCheck =
    profile?.email === " - " || profile?.email === undefined
      ? null
      : profile?.email;

  return (
    <>
      {isLoading && <Loader />}
      <HeaderInnerPage
        title="Write To Us"
        showBackButton={true}
        onPressBack={() => navigation.goBack()}
        showCloseButton={false}
      />
      <KeyboardAwareScrollView>
        <View style={styles.pageContainer}>
          <Container sectionTitle="Your Contact Details">
            <Controller
              name="name"
              control={control}
              defaultValue={profile?.name ? profile.name : null}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
              }}
              render={({ field: { onChange, value, ref } }) => (
                <Input
                  keyboardType="default"
                  ref={ref}
                  value={value}
                  label="Full Name"
                  onChangeText={onChange}
                  isError={errors.name ? true : false}
                  errorMessage={errors.name?.message}
                />
              )}
            />

            <Controller
              name="mobileNumber"
              control={control}
              defaultValue={profile?.mobileNumber ? profile.mobileNumber : null}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Please enter a valid mobile number",
                },
                minLength: {
                  value: 10,
                  message: "Please enter a valid mobile number",
                },
                maxLength: {
                  value: 10,
                  message: "Please enter a valid mobile number",
                },
              }}
              render={({ field: { onChange, value, ref } }) => (
                <Input
                  style={{ marginTop: 15 }}
                  keyboardType="phone-pad"
                  maxLength={10}
                  ref={ref}
                  value={value}
                  label="Contact No."
                  onChangeText={onChange}
                  isError={errors.mobileNumber ? true : false}
                  errorMessage={errors.mobileNumber?.message}
                />
              )}
            />

            <Controller
              name="emailId"
              control={control}
              defaultValue={emailDefaultCheck}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                  message: "Please enter a valid email address",
                },
              }}
              render={({ field: { onChange, value, ref } }) => (
                <Input
                  style={{ marginTop: 15 }}
                  keyboardType="email-address"
                  ref={ref}
                  value={value}
                  label="Contact Email"
                  onChangeText={onChange}
                  isError={errors.emailId ? true : false}
                  errorMessage={errors.emailId?.message}
                />
              )}
            />
          </Container>
          <Container sectionTitle="How May We Help You?">
            <Text style={styles.sectionSubtitle}>
              Select your reason of contacting us and tell us more about your
              message.
            </Text>
            <Controller
              name="categoryType"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
              }}
              render={({ field: { ref, value, onChange } }) => (
                <InputDropdownModal
                  ref={ref}
                  value={value}
                  label="Select an item"
                  data={[
                    { label: "Feedback", value: "Feedback" },
                    { label: "Query", value: "Query" },
                    { label: "Complaint", value: "Complaint" },
                    { label: "Agent's Report", value: "Agent's Report" },
                  ]}
                  onChangeOption={onChange}
                  isError={errors.categoryType ? true : false}
                  errorMessage={errors.categoryType?.message}
                />
              )}
            />
            <Controller
              name="comments"
              control={control}
              rules={{
                required: {
                  value: true,
                  message: "This field is required",
                },
                maxLength: 1000,
              }}
              render={({ field: { onChange } }) => (
                <DialogBox
                  label="Write a comment or question"
                  style={styles.dialogBox}
                  isError={errors.comments ? true : false}
                  errorMessage={errors.comments?.message}
                  onChangeText={(value) => onChange(value)}
                />
              )}
            />

            {/* Upload Button */}
            <View>
              <UploadDocument
                multiple={false}
                files={selectedFiles}
                onUploadDocumentPress={onUploadDocument}
                onDeleteFilePress={onDeleteDocument}
              />
            </View>

            {/* TnC */}
            <View style={{ marginTop: 30 }}>
              <Controller
                name="agreeTnc"
                control={control}
                rules={{
                  required: {
                    value: true,
                    message:
                      "You must agree Terms and Conditions and Privacy Statement of Metlife Services to Proceed",
                  },
                }}
                render={({ field: { ref, value, onChange } }) => (
                  <TermsAndCondition
                    ref={ref}
                    isChecked={value}
                    onCheck={onChange}
                    isError={errors.agreeTnc ? true : false}
                    errorMessage={errors.agreeTnc?.message}
                  />
                )}
              />
            </View>
            <MetLifeButton
              isFullWidth
              style={{ marginTop: 30 }}
              text="Send"
              onPress={handleSubmit(onSubmit)}
            />
          </Container>
        </View>
      </KeyboardAwareScrollView>
      {/* File Upload Error Modal */}
      <Modal
        isVisible={isError}
        onPressClose={() => setIsError(false)}
        onPressBackdrop={() => setIsError(false)}
      >
        <View style={styles.modalContentContainer}>
          <Text style={styles.modalTitle}>{errorMessage.title}</Text>
          <Text style={styles.modalSubtitle}>{errorMessage.subtitle}</Text>
          <MetLifeButton
            isFullWidth
            text="Continue"
            onPress={() => setIsError(false)}
          />
        </View>
      </Modal>

      {/* Server Error Modal */}
      <ServerErrorModal
        isVisible={isServerError}
        onPressClose={() => setIsServerError(false)}
        onPressBackdrop={() => setIsServerError(false)}
      />
    </>
  );
};

const Container = ({ children, sectionTitle }) => {
  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>{sectionTitle}</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  errorText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.red,
    marginTop: 8,
  },
  pageContainer: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionContainer: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 15,
  },
  sectionSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 15,
  },
  dialogBox: {
    marginVertical: 20,
  },
  uploadDocumentsTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginVertical: 20,
  },
  uploadDescription: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    letterSpacing: 0.24,
    color: COLORS.darkgray,
  },
  termsText: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
  termsLinkText: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.blue2,
  },
  modalContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 35,
  },
  modalTitle: {
    fontFamily: fontFamily.MetLifeCircular.Bold,
    fontSize: 19,
    lineHeight: 24,
    color: COLORS.darkestgray,
    marginBottom: 20,
  },
  modalSubtitle: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 23,
    letterSpacing: -0.16,
    color: COLORS.darkestgray,
    marginBottom: 30,
  },
  modalSubtitleBold: {
    fontFamily: fontFamily.NotoSans.Bold,
  },
});
