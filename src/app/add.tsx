import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import { usePlants } from '@/context/PlantsContext';

export default function AddPlantScreen() {
  const { addPlant } = usePlants();
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [everyDays, setEveryDays] = useState('7'); // a TextInput always gives text
  const [error, setError] = useState('');

  function save() {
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

    addPlant({ name: name.trim(), place: place.trim(), everyDays: days });
    router.back();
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

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save</Text>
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
