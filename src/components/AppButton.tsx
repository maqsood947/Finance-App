import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import colors from '../constants/colors';

interface AppButtonProps {
  btnText: string;
  onPress: () => void;
  style?: object;
}

const AppButton = ({btnText, onPress, style}: AppButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
      <Text style={styles.btnText}>{btnText}</Text>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.background.primaryGreen,
    padding: 10,
    borderRadius: 25,
    width: 200,
  },
  btnText:{
    color: colors.text.textPrimary,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  }
});




