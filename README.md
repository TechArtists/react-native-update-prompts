# react-native-update-prompts

A customizable React Native component for displaying forced and soft update modals. Perfect for prompting users to update your app based on remote config values (e.g., Firebase Remote Config).

## Installation

```sh
npm install react-native-update-prompts
```

or

```sh
yarn add react-native-update-prompts
```

## Features

- 🚀 **Two Update Modes**: `FORCED_UPDATE` (no dismiss option) and `SOFT_UPDATE` (dismissible)
- 🎨 **Fully Customizable**: Customize colors, text, buttons, background images, and more
- 📱 **Cross-Platform**: Works on iOS and Android
- 🎯 **TypeScript Support**: Full type definitions included
- 🔗 **Flexible Actions**: Use URLs or custom callbacks for update button
- 🖼️ **Background Images**: Optional background image support
- 🧩 **Custom Logo**: Add your own logo/header component

## Usage

### Basic Example

```tsx
import React, { useState } from 'react';
import { Platform, Linking } from 'react-native';
import { ForceUpdate } from 'react-native-update-prompts';

const APP_STORE_URL = 'https://apps.apple.com/us/app/myapp/id1234567890';
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.myapp';

export default function App() {
  const [showUpdate, setShowUpdate] = useState(true);

  return (
    <ForceUpdate
      visible={showUpdate}
      mode="FORCED_UPDATE"
      updateUrl={Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL}
      title="Update Required"
      description="Please update to the latest version to continue."
    />
  );
}
```

### Soft Update Example

```tsx
<ForceUpdate
  visible={showUpdate}
  mode="SOFT_UPDATE"
  updateUrl={Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL}
  onNotNow={() => setShowUpdate(false)}
  emoji="🚀"
  title="New Version Available!"
  description={[
    "We've made some exciting improvements!",
    'Update now to get the latest features.',
  ]}
/>
```

### With Custom Handler

```tsx
<ForceUpdate
  visible={showUpdate}
  mode="SOFT_UPDATE"
  onUpdate={() => {
    // Custom update logic
    const url = Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL;
    Linking.openURL(url);
  }}
  onNotNow={() => setShowUpdate(false)}
  title="Time to Update!"
  description="A new version is available!"
/>
```

### With Background Image and Custom Styles

```tsx
<ForceUpdate
  visible={showUpdate}
  mode="FORCED_UPDATE"
  backgroundImage={require('./assets/update-background.png')}
  updateUrl={Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL}
  logoComponent={<YourLogoComponent />}
  emoji="🎮"
  title="Update Required"
  description="Please update to continue playing!"
  updateButtonText="Update Now"
  styles={{
    container: { backgroundColor: '#FF6B6B' },
    title: { fontSize: 36, color: '#FFFFFF' },
    updateButton: { backgroundColor: '#FFD93D' },
    updateButtonText: { color: '#FF6B6B', fontWeight: 'bold' },
  }}
/>
```

### With Firebase Remote Config

```tsx
import React, { useState, useEffect } from 'react';
import { Platform } from 'react-native';
import { ForceUpdate } from 'react-native-update-prompts';
import remoteConfig from '@react-native-firebase/remote-config';

const APP_STORE_URL = 'https://apps.apple.com/us/app/myapp/id1234567890';
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.myapp';

export default function App() {
  const [updateMode, setUpdateMode] = useState<
    'FORCED_UPDATE' | 'SOFT_UPDATE' | null
  >(null);

  useEffect(() => {
    const checkUpdateStatus = async () => {
      await remoteConfig().fetchAndActivate();

      const forcedUpdate = remoteConfig().getValue('FORCED_UPDATE').asBoolean();
      const softUpdate = remoteConfig().getValue('SOFT_UPDATE').asBoolean();

      if (forcedUpdate) {
        setUpdateMode('FORCED_UPDATE');
      } else if (softUpdate) {
        setUpdateMode('SOFT_UPDATE');
      }
    };

    checkUpdateStatus();
  }, []);

  if (!updateMode) return <YourApp />;

  return (
    <ForceUpdate
      visible={true}
      mode={updateMode}
      updateUrl={Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL}
      onNotNow={() => setUpdateMode(null)}
      title="Update Available"
      description="We've made improvements to enhance your experience."
    />
  );
}
```

## API Reference

### Props

| Prop               | Type                               | Default              | Description                                                           |
| ------------------ | ---------------------------------- | -------------------- | --------------------------------------------------------------------- |
| `mode`             | `'FORCED_UPDATE' \| 'SOFT_UPDATE'` | `'FORCED_UPDATE'`    | Update mode. `SOFT_UPDATE` shows a dismissible "Not Now" button.      |
| `visible`          | `boolean`                          | `true`               | Whether the modal is visible.                                         |
| `updateUrl`        | `string`                           | `undefined`          | URL to open when update button is pressed.                            |
| `onUpdate`         | `() => void`                       | `undefined`          | Custom callback for update button. Takes precedence over `updateUrl`. |
| `onNotNow`         | `() => void`                       | `undefined`          | Callback for "Not Now" button (only for `SOFT_UPDATE`).               |
| `backgroundImage`  | `ImageSourcePropType`              | `undefined`          | Background image for the modal.                                       |
| `logoComponent`    | `React.ReactNode`                  | `undefined`          | Custom logo/header component.                                         |
| `emoji`            | `string`                           | `'🚀'`               | Emoji to display before the title.                                    |
| `title`            | `string`                           | `'Update Required'`  | Title text.                                                           |
| `description`      | `string \| string[]`               | `'A new version...'` | Description text. Can be a string or array of strings.                |
| `updateButtonText` | `string`                           | `'Update'`           | Text for the update button.                                           |
| `notNowButtonText` | `string`                           | `'Not Now'`          | Text for the "Not Now" button.                                        |
| `styles`           | `ForceUpdateStyles`                | `{}`                 | Custom styles (see below).                                            |

### Custom Styles

You can customize the following styles:

```typescript
interface ForceUpdateStyles {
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
```

### Default Styles Export

You can import and extend the default styles:

```tsx
import { defaultStyles } from 'react-native-update-prompts';

// Use or modify default styles
const customStyles = {
  ...defaultStyles,
  container: {
    ...defaultStyles.container,
    backgroundColor: '#FF6B6B',
  },
};
```

## Example Use Cases

### 1. Based on App Version

```tsx
import DeviceInfo from 'react-native-device-info';

const currentVersion = DeviceInfo.getVersion();
const minRequiredVersion = '2.0.0';

const needsUpdate = compareVersions(currentVersion, minRequiredVersion) < 0;
```

### 2. With Custom Branding

```tsx
import { Logo } from './components/Logo';

<ForceUpdate
  mode="FORCED_UPDATE"
  updateUrl={storeUrl}
  logoComponent={<Logo width={200} height={60} color="#FFFFFF" />}
  emoji="🏃"
  title="Time to Update!"
  description={[
    "We've made some important updates to improve your AppName experience.",
    'To keep playing, please update to the latest version of the app.',
  ]}
  styles={{
    container: { backgroundColor: '#4CAF50' },
    updateButton: { backgroundColor: '#FFFFFF' },
    updateButtonText: { color: '#4CAF50' },
  }}
/>;
```

### 3. Platform-Specific Store URLs

```tsx
const getStoreUrl = () => {
  if (Platform.OS === 'ios') {
    return 'https://apps.apple.com/us/app/myapp/id1234567890';
  }
  return 'https://play.google.com/store/apps/details?id=com.myapp';
};

<ForceUpdate
  visible={showUpdate}
  mode="SOFT_UPDATE"
  updateUrl={getStoreUrl()}
  onNotNow={() => setShowUpdate(false)}
/>;
```

## Contributing

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
