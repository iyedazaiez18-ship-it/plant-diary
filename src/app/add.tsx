import { File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AppButton from '@/components/AppButton';
import { usePlants } from '@/context/PlantsContext';
import { useColors } from '@/hooks/useColors';

// The camera puts the photo in a temporary folder that the phone can empty.
// We copy it to the folder of the app, where it stays.
async function keepPhoto(uri: string) {
  const photo = new File(uri);
  const copy = new File(
    Paths.document,
    `plant-${Date.now()}${photo.extension}`,
  );
  await photo.copy(copy);
  return copy.uri;
}

export default function AddPlantScreen() {
  const { addPlant } = usePlants();
  const colors = useColors();
  const labelStyle = [styles.label, { color: colors.text }];
  const inputStyle = [
    styles.input,
    {
      color: colors.text,
      backgroundColor: colors.card,
      borderColor: colors.border,
    },
  ];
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
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={labelStyle}>Name</Text>
      <TextInput
        style={inputStyle}
        placeholder="Basil"
        placeholderTextColor={colors.softText}
        value={name}
        onChangeText={setName}
      />

      <Text style={labelStyle}>Place</Text>
      <TextInput
        style={inputStyle}
        placeholder="Bedroom window"
        placeholderTextColor={colors.softText}
        value={place}
        onChangeText={setPlace}
      />

      <Text style={labelStyle}>Water every (days)</Text>
      <TextInput
        style={inputStyle}
        keyboardType="number-pad"
        maxLength={3}
        value={everyDays}
        onChangeText={setEveryDays}
      />

      <Text style={labelStyle}>Photo</Text>
      {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}
      <View style={styles.row}>
        <View style={styles.half}>
          <AppButton title="Take a photo" kind="outline" onPress={takePhoto} />
        </View>
        <View style={styles.half}>
          <AppButton
            title="Choose a photo"
            kind="outline"
            onPress={choosePhoto}
          />
        </View>
      </View>

      {error !== '' && (
        <Text style={[styles.error, { color: colors.danger }]}>{error}</Text>
      )}

      <View style={styles.save}>
        <AppButton
          title={saving ? 'Saving...' : 'Save'}
          onPress={save}
          disabled={saving}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
    borderRadius: 12,
    fontSize: 16,
  },
  photo: {
    width: '100%',
    height: 220,
    borderRadius: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  half: {
    flex: 1,
  },
  save: {
    marginTop: 16,
  },
  error: {
    marginTop: 8,
  },
});
