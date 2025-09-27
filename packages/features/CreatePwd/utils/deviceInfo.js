import DeviceInfo from 'react-native-device-info';
import i18n from 'i18next';
import { Platform } from 'react-native';

export const DEVICE_LOCALE = i18n.language;

export const DEVICE_MODEL = DeviceInfo.getModel();

export const DEVICE_OS_VERSION = DeviceInfo.getSystemVersion();

export const APPLICATION_NAME = DeviceInfo.getApplicationName();

export const APPLICATION_VERSION = DeviceInfo.getVersion();

export const DEVICE_FONT_SCALE = DeviceInfo.getFontScale();

export const DEVICE_BUILD_NUMBER = DeviceInfo.getBuildNumber();

export const DEVICE_BUILD_ID = DeviceInfo.getBundleId();

export const DEVICE_SYSTEM_VERSION = DeviceInfo.getSystemVersion();

export const DEVICE_UNIQUE_ID = DeviceInfo.getUniqueId();

export const DEVICE_OS = Platform.OS;