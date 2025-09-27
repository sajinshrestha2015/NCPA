import React, { useState } from 'react';
import { Text, View } from 'react-native';
import styles from './ProgressBar.style';
import LinearGradient from 'react-native-linear-gradient';

const ProgressBar = ({ percentage, title }) => {
  
  return (
    <View>
      {
        title && 
          <View style={ styles(percentage).title }>
            <Text>{title}</Text>
          </View>
      }
      <View>
        <LinearGradient
          colors={['#4CA9A0','#A4CE4E']}
          style={ styles(percentage).progressbar }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
      </View>
    </View>
  );
};

export default ProgressBar;