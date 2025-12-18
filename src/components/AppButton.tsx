import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import colors from '../constants/colors';
import { Colors } from 'react-native/Libraries/NewAppScreen';

interface AppButtonProps {
  btnText: string;
  onPress: () => void;
  style?: object;
  btnTextStyles?: object;
}

const AppButton = ({ btnText, onPress, style, btnTextStyles }: AppButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
      <Text style={[styles.btnText, btnTextStyles]}>{btnText}</Text>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.background.primaryGreen,
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 20,
    width: '100%',
  },
  btnText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text.textWhite,
  },
});




