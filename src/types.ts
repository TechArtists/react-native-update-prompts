import type {
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
  TextStyle,
  ImageStyle,
} from 'react-native';

export type UpdateMode = 'FORCED_UPDATE' | 'SOFT_UPDATE';

export interface ForceUpdateStyles {
  container?: StyleProp<ViewStyle>;
  backgroundImage?: StyleProp<ViewStyle>;
  foregroundImage?: StyleProp<ImageStyle>;
  contentContainer?: StyleProp<ViewStyle>;
  logoContainer?: StyleProp<ViewStyle>;
  textContainer?: StyleProp<ViewStyle>;
  titleRow?: StyleProp<ViewStyle>;
  emoji?: StyleProp<TextStyle>;
  title?: StyleProp<TextStyle>;
  description?: StyleProp<TextStyle>;
  buttonContainer?: StyleProp<ViewStyle>;
  updateButton?: StyleProp<ViewStyle>;
  updateButtonText?: StyleProp<TextStyle>;
  notNowButton?: StyleProp<ViewStyle>;
  notNowButtonText?: StyleProp<TextStyle>;
}

export interface ForceUpdateProps {
  /**
   * Update mode: 'FORCED_UPDATE' or 'SOFT_UPDATE'
   * If 'SOFT_UPDATE', the "Not Now" button will be displayed
   */
  mode?: UpdateMode;

  /**
   * URL to open when the update button is pressed
   * If not provided, you must provide onUpdate callback
   */
  updateUrl?: string;

  /**
   * Custom callback when the update button is pressed
   * If both updateUrl and onUpdate are provided, onUpdate takes precedence
   */
  onUpdate?: () => void;

  /**
   * Callback when "Not Now" button is pressed (only for SOFT_UPDATE mode)
   * Default behavior is to hide the modal
   */
  onNotNow?: () => void;

  /**
   * Background image source
   */
  backgroundImage?: ImageSourcePropType;

  /**
   * Custom logo/header component to display at the top
   */
  logoComponent?: React.ReactNode;

  /**
   * Emoji to display before the title (optional)
   */
  emoji?: string;

  /**
   * Title text
   */
  title?: string;

  /**
   * Description/subtitle text (can be string or array of strings)
   */
  description?: string | string[];

  /**
   * Update button text
   */
  updateButtonText?: string;

  /**
   * "Not Now" button text (for soft updates)
   */
  notNowButtonText?: string;

  /**
   * Custom styles for the component
   */
  styles?: ForceUpdateStyles;

  /**
   * Whether the component is visible
   */
  visible?: boolean;
}
