import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  Modal,
  StyleSheet,
} from 'react-native';
import type { ForceUpdateProps } from './types';
import { defaultStyles } from './styles';

export const ForceUpdate: React.FC<ForceUpdateProps> = ({
  mode = 'FORCED_UPDATE',
  updateUrl,
  onUpdate,
  onNotNow,
  backgroundImage,
  logoComponent,
  emoji = '🚀',
  title = 'Update Required',
  description = 'A new version of the app is available. Please update to continue.',
  updateButtonText = 'Update',
  notNowButtonText = 'Not Now',
  styles,
  visible = true,
}) => {
  const isSoftUpdate = mode === 'SOFT_UPDATE';

  // Merge custom styles with default styles
  const mergedStyles = {
    container: StyleSheet.flatten([defaultStyles.container, styles?.container]),
    backgroundImage: StyleSheet.flatten([
      defaultStyles.backgroundImage,
      styles?.backgroundImage,
    ]),
    foregroundImage: StyleSheet.flatten([
      defaultStyles.foregroundImage,
      styles?.foregroundImage,
    ]),
    contentContainer: StyleSheet.flatten([
      defaultStyles.contentContainer,
      styles?.contentContainer,
    ]),
    logoContainer: StyleSheet.flatten([
      defaultStyles.logoContainer,
      styles?.logoContainer,
    ]),
    textContainer: StyleSheet.flatten([
      defaultStyles.textContainer,
      styles?.textContainer,
    ]),
    titleRow: StyleSheet.flatten([defaultStyles.titleRow, styles?.titleRow]),
    emoji: StyleSheet.flatten([defaultStyles.emoji, styles?.emoji]),
    title: StyleSheet.flatten([defaultStyles.title, styles?.title]),
    description: StyleSheet.flatten([
      defaultStyles.description,
      styles?.description,
    ]),
    buttonContainer: StyleSheet.flatten([
      defaultStyles.buttonContainer,
      styles?.buttonContainer,
    ]),
    updateButton: StyleSheet.flatten([
      defaultStyles.updateButton,
      styles?.updateButton,
    ]),
    updateButtonText: StyleSheet.flatten([
      defaultStyles.updateButtonText,
      styles?.updateButtonText,
    ]),
    notNowButton: StyleSheet.flatten([
      defaultStyles.notNowButton,
      styles?.notNowButton,
    ]),
    notNowButtonText: StyleSheet.flatten([
      defaultStyles.notNowButtonText,
      styles?.notNowButtonText,
    ]),
  };

  const handleUpdate = () => {
    if (onUpdate) {
      onUpdate();
    } else if (updateUrl) {
      Linking.openURL(updateUrl);
    }
  };

  const handleNotNow = () => {
    if (onNotNow) {
      onNotNow();
    }
  };

  const renderDescription = () => {
    if (Array.isArray(description)) {
      return description.map((text, index) => (
        <Text key={index} style={mergedStyles.description}>
          {text}
        </Text>
      ));
    }
    return <Text style={mergedStyles.description}>{description}</Text>;
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      statusBarTranslucent
      presentationStyle="fullScreen"
    >
      <View style={mergedStyles.container}>
        {backgroundImage && (
          <View style={mergedStyles.backgroundImage}>
            <Image
              style={mergedStyles.foregroundImage}
              source={backgroundImage}
            />
          </View>
        )}
        <View style={mergedStyles.contentContainer}>
          {logoComponent && (
            <View style={mergedStyles.logoContainer}>{logoComponent}</View>
          )}
          <View style={mergedStyles.textContainer}>
            <View style={mergedStyles.titleRow}>
              {emoji && <Text style={mergedStyles.emoji}>{emoji}</Text>}
              <Text style={mergedStyles.title}>{title}</Text>
            </View>
            {renderDescription()}
          </View>
          <View style={mergedStyles.buttonContainer}>
            <TouchableOpacity
              style={mergedStyles.updateButton}
              onPress={handleUpdate}
              activeOpacity={0.8}
            >
              <Text style={mergedStyles.updateButtonText}>
                {updateButtonText}
              </Text>
            </TouchableOpacity>
            {isSoftUpdate && (
              <TouchableOpacity
                style={mergedStyles.notNowButton}
                onPress={handleNotNow}
                activeOpacity={0.8}
              >
                <Text style={mergedStyles.notNowButtonText}>
                  {notNowButtonText}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};
