import { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { ForceUpdate } from 'react-native-update-prompts';
import type { UpdateMode } from 'react-native-update-prompts';

const APP_STORE_URL = 'https://apps.apple.com/us/app/example/id1234567890';
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.example.app';

export default function App() {
  const [showUpdate, setShowUpdate] = useState(false);
  const [updateMode, setUpdateMode] = useState<UpdateMode>('FORCED_UPDATE');

  // const handleUpdate = () => {
  //   const url = Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL;
  //   Linking.openURL(url);
  // };

  const handleNotNow = () => {
    setShowUpdate(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Force Update Example</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setUpdateMode('FORCED_UPDATE');
          setShowUpdate(true);
        }}
      >
        <Text style={styles.buttonText}>Show Forced Update</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setUpdateMode('SOFT_UPDATE');
          setShowUpdate(true);
        }}
      >
        <Text style={styles.buttonText}>Show Soft Update</Text>
      </TouchableOpacity>

      {/* Example 1: Simple usage with URL */}
      <ForceUpdate
        visible={showUpdate}
        mode={updateMode}
        updateUrl={Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL}
        onNotNow={handleNotNow}
        emoji="🚀"
        title="Time to Update!"
        description={[
          "We've made some important updates to improve your experience.",
          'To keep using the app, please update to the latest version.',
        ]}
      />

      {/* Example 2: With custom handler (commented out)
      <ForceUpdate
        visible={showUpdate}
        mode={updateMode}
        onUpdate={handleUpdate}
        onNotNow={handleNotNow}
        emoji="🏃"
        title="Time to Step Up!"
        description="A new version is available!"
        updateButtonText="Update Now"
        notNowButtonText="Maybe Later"
        styles={{
          container: { backgroundColor: '#FF6B6B' },
          updateButton: { backgroundColor: '#FFD93D' },
          updateButtonText: { color: '#FF6B6B' },
        }}
      />
      */}

      {/* Example 3: With background image (commented out)
      <ForceUpdate
        visible={showUpdate}
        mode={updateMode}
        backgroundImage={require('../assets/splash-icon.png')}
        updateUrl={Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL}
        onNotNow={handleNotNow}
        logoComponent={
          <Text style={{ fontSize: 48, color: '#FFFFFF' }}>🎮</Text>
        }
        title="Update Required"
        description="Please update to continue playing!"
      />
      */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginBottom: 16,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
