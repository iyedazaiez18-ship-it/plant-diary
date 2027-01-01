import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Alert,
  Appearance,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
} from 'react-native';
import { useColors } from '@/hooks/useColors';

// The name under which the chosen mode is saved on the phone
const STORAGE_KEY = 'theme';

// Called once when the app starts, to use the mode chosen last time
export async function loadTheme() {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      Appearance.setColorScheme(saved);
    }
  } catch {
    // Nothing to do: the app follows the phone settings
  }
}

export default function ThemeButton() {
  const colors = useColors();
  const isDark = useColorScheme() === 'dark';

  function change() {
    const newTheme = isDark ? 'light' : 'dark';
    Appearance.setColorScheme(newTheme); // useColorScheme updates every screen
    AsyncStorage.setItem(STORAGE_KEY, newTheme).catch(() =>
      Alert.alert('Your choice could not be saved.'),
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={change}
      style={[
        styles.button,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        {isDark ? '☀️ Light' : '🌙 Dark'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  title: {
    fontWeight: '600',
  },
});
