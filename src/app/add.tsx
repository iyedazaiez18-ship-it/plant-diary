import { File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { usePlants } from '@/context/PlantsContext';

// The camera puts the photo in a temporary folder that the phone can empty.
// We copy it to the folder of the app, where it stays.
async function keepPhoto(uri: string) {
  const photo = new File(uri);
  const copy = new File(Paths.document, `plant-${Date.now()}${photo.extension}`);
  await photo.copy(copy);
  return copy.uri;
}

export default function AddPlantScreen() {
  const { addPlant } = usePlants();
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [everyDays, setEveryDays] = useState('7'); // a TextInput always gives text
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function takePhoto() {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          'Camera not allowed',
          'Allow the camera in the phone settings, or choose a photo from the gallery.',
        );
        return;
      }
      const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('The camera could not be opened.');
    }
  }

  async function choosePhoto() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.5,
      });
      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('The gallery could not be opened.');
    }
  }

  async function save() {
    const days = Number(everyDays);

    // trim removes the spaces, so a name made only of spaces is refused too
    if (name.trim() === '') {
      setError('Please enter the name of the plant.');
      return;
    }
    if (place.trim() === '') {
      setError('Please enter the place of the plant.');
      return;
    }
    if (!Number.isInteger(days) || days < 1) {
      setError('The number of days must be a whole number, 1 or more.');
      return;
    }

    setSaving(true); // the button is off, so a double tap cannot add two plants
    try {
      addPlant({
        name: name.trim(),
        place: place.trim(),
        everyDays: days,
        photoUri: photoUri ? await keepPhoto(photoUri) : undefined,
      });
      router.back();
    } catch {
      setSaving(false);
      setError('The photo could not be saved. Please try again.');
    }
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Basil"
        placeholderTextColor="#8a9688"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Place</Text>
      <TextInput
        style={styles.input}
        placeholder="Bedroom window"
        placeholderTextColor="#8a9688"
        value={place}
        onChangeText={setPlace}
      />

      <Text style={styles.label}>Water every (days)</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        maxLength={3}
        value={everyDays}
        onChangeText={setEveryDays}
      />

      <Text style={styles.label}>Photo</Text>
      {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}
      <View style={styles.row}>
        <Pressable style={styles.photoButton} onPress={takePhoto}>
          <Text style={styles.photoButtonText}>Take a photo</Text>
        </Pressable>
        <Pressable style={styles.photoButton} onPress={choosePhoto}>
          <Text style={styles.photoButtonText}>Choose a photo</Text>
        </Pressable>
      </View>

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={save} disabled={saving}>
        <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Save'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f3f7f2',
  },
  content: {
    padding: 16,
    gap: 8,
  },
  label: {
    marginTop: 8,
    fontWeight: '600',
  },
  input: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#c5d3c2',
    borderRadius: 8,
    fontSize: 16,
    color: '#1b1f1a',
    backgroundColor: '#ffffff',
  },
  photo: {
    width: '100%',
    height: 220,
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  photoButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2e7d32',
    borderRadius: 8,
    alignItems: 'center',
  },
  photoButtonText: {
    color: '#2e7d32',
    fontWeight: '600',
  },
  error: {
    marginTop: 8,
    color: '#c62828',
  },
  button: {
    marginTop: 16,
    backgroundColor: '#2e7d32',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
