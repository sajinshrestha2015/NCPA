import React from "react";
import { Image, TouchableOpacity, View, Text } from "react-native";

import { pdf, trash } from "../assets";
import { styles } from "./UploadDocument.styles";
import { LazyLoading } from "@metlife-one/lazyloader/src/LazyLoader";

const FileOverView = ({
  loading = false,
  file = null,
  filename = "File",
  onFilePress = () => {},
  onDeletePress = () => {},
  fileType = "image",
}) => {
  return (
    <>
      <View style={styles.fileListContainer}>
        <TouchableOpacity style={styles.listItemStyle} onPress={onFilePress}>
          {fileType === "image" ? (
            <Image style={styles.imgStyle} source={{ uri: file }} />
          ) : (
            <Image style={styles.imgStyle} source={pdf} />
          )}

          <Text style={[styles.textStyle, { flex: 1 }]}>{filename}</Text>
        </TouchableOpacity>
        {loading ? (
          <View>
            <LazyLoading size={1.5}></LazyLoading>
          </View>
        ) : (
          <TouchableOpacity onPress={onDeletePress}>
            <Image source={trash} style={styles.trashIcon} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.lineStyle} />
    </>
  );
};

export default FileOverView;
