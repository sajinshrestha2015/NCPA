import React, { useCallback } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { fontFamily } from "@metlife-one/assets";
import { COLORS } from "@metlife-one/colors/src";
import { trash, pdf } from "../../assets";

export const UploadedFile = ({
  image = "",
  filename = "",
  size = 1,
  onDelete = () => {},
}) => {
  const getSize = useCallback((size = 1) => {
    const kilobyte = `${Number((size / 1000).toFixed(1)).toLocaleString()} KB`;
    const megabyte = `${Number(
      (size / 1000000).toFixed(1)
    ).toLocaleString()} MB`;
    return size > 1000000 ? megabyte : kilobyte;
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.fileContainer}>
        <Image
          style={[
            !filename.endsWith(".pdf") && styles.fileImage,
            filename.endsWith(".pdf") && styles.pdfIcon,
          ]}
          source={filename.endsWith(".pdf") ? pdf : { uri: image }}
        />
      </View>
      <Text style={styles.text}>
        {filename} <Text style={styles.textSize}>({getSize(size)})</Text>
      </Text>
      <TouchableOpacity style={styles.iconContainer} onPress={onDelete}>
        <Image style={styles.icon} source={trash} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 56,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray,
  },
  fileContainer: {
    width: "10%",
    marginRight: 20,
  },
  fileImage: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
  iconContainer: {
    width: "10%",
    alignItems: "flex-end",
  },
  icon: {
    width: 24,
    height: 24,
  },
  pdfIcon: {
    width: 32,
    height: 32,
    tintColor: COLORS.red,
  },
  text: {
    width: "80%",
    flex: 1,
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 16,
    lineHeight: 24,
    color: COLORS.darkestgray,
  },
  textSize: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: 12,
    color: COLORS.darkestgray,
  },
});
