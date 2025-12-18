const Colors = {
  // Backgrounds
  background: {
    primaryGreen: '#00D09E',
    secondaryGreen: '#DFF7E2',
    primaryWhite: '#F1FFF3',
  },

  // Text
  text: {
    textPrimary: '#052224',
    textSecondary: '#0068FF',
    textTernary: '#0E3E3E',
    textWhite: '#F1FFF3',
    textBlue:'#0068FF'
  },

  blueButtons: {
    primary: '#6DB6FE',
    secondary: '#3299FF',
    ternary: '#0068FF',
  },

  darkTheme: {
    darkModeBackground: '#031314',
    darkModeText: '#052224',
    darkModeGreenBar: '#052224',
  },
  // Status
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FFC107',
  info: '#2196F3',

  // Borders / Dividers
  border: '#E0E0E0',
  disabled: '#BDBDBD',

  // Cards / Shadows
  card: '#FFFFFF',
  shadow: '#000000',
};

export default Colors;


import { DefaultTheme as themeDefault } from '@react-navigation/native';
const DefaultTheme = {
  ...themeDefault,
  colors: {
    ...themeDefault.colors,
    background: '#FFFFFF',
    primary: '#0030B9',
  },
};
// PRIMARY COLORS
const PRIMARY_ONE = '#F5F5F5';
const PRIMARY_TWO = '#F4F4F5';
const PRIMARY_THREE = '#031600';
// TEXT COLORS
const TEXT_1 = '#797E8B';
const TEXT_2 = '#DCDDE0';
const TEXT_6 = '#888';
const TEXT_8 = '#0030B9';
const TEXT_9 = '#333';
const TEXT_10 = '#666';
const TEXT_11 = '#eee';
const TEXT_12 = '#000 ';
const TEXT_13 = '#444';
// BACKGROUND COLORS
const BACKGROUND_ONE = '#FFFFFF';
const BACKGROUND_TWO = '#EEF1F3';
const BACKGROUND_THREE = '#EDF0F7';
const BACKGROUND_FOUR = '#F7F8F9';
const BACKGROUND_FIVE = '#00000080';
// BORDER COLORS
const BORDER_ONE = '#A8A8A8';
const BORDER_TWO = 'rgba(128,128,128,0.5)';
const BORDER_THREE = '#6200EE';
const BORDER_FOUR = '#ddd';
// STATUS COLORS
const INFO = '#6200EE';
const SUCCESS = '#37AC50';
const WARNING = '#FFC800';
const DANGER = '#FF3200';
const INFO_LIGHT = '#E4EFFF';
const SUCCESS_LIGHT = '#F2FBF7';
const WARNING_LIGHT = '#FBF9F2';
const DANGER_LIGHT = '#FFECE8';
const PENDING = '#D13A15';
const PENDING_LIGHT = 'rgba(251, 242, 242, 1)';
const theme = {
  primary: {
    primaryOne: PRIMARY_ONE,
    primaryTwo: PRIMARY_TWO,
    primaryThree: PRIMARY_THREE,
  },
  text: {
    textPrimary: TEXT_1,
    textSecondary: TEXT_2,
    textSix: TEXT_6,
    textEight: TEXT_8,
    textNine: TEXT_9,
    textTen: TEXT_10,
    textEleven: TEXT_11,
    textTwelve: TEXT_12,
    textThirteen: TEXT_13,
  },
  background: {
    backgroundPrimary: BACKGROUND_ONE,
    backgroundSecondary: BACKGROUND_TWO,
    backgroundTernary: BACKGROUND_THREE,
    backgroundLight: BACKGROUND_FOUR,
    backgroundFive: BACKGROUND_FIVE,
  },
  border: {
    borderPrimary: BORDER_ONE,
    borderSecondary: BORDER_TWO,
    borderTernary: BORDER_THREE,
    borderFour: BORDER_FOUR,
  },
  status: {
    info: INFO,
    infoLight: INFO_LIGHT,
    success: SUCCESS,
    successLight: SUCCESS_LIGHT,
    warning: WARNING,
    warningLight: WARNING_LIGHT,
    danger: DANGER,
    dangerLight: DANGER_LIGHT,
    pending: PENDING,
    pendingLight: PENDING_LIGHT,
  },
};
export { theme, DefaultTheme };
