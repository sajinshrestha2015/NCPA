import { ViewStyle } from 'react-native';
import {requireNativeComponent} from 'react-native';

type CameraPreviewViewProps = {
  style?: ViewStyle;
}

const CameraPreviewView = requireNativeComponent<CameraPreviewViewProps>('BinahCameraPreview')
export default CameraPreviewView;