import { File } from 'expo-file-system';
import { Link, router, Stack, useLocalSearchParams } from 'expo-router';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { usePlants } from '@/context/PlantsContext';
import { needsWater } from '@/types';

// Example: 1 January 2027
function formatDate(time: number) {
  return new Date(time).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function PlantScreen() {
  // The id comes from the address: /plant/1 gives id = "1"
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plants, status, waterPlant, removePlant } = usePlants();
  const plant = plants.find((candidate) => candidate.id === id);

  if (status === 'loading') {
    return (
      <View style={styles.screen}>
        <Text style={styles.detail}>Loading...</Text>
      </View>
    );
  }

  if (!plant) {
    return (
      <View style={styles.screen}>
        <Text style={styles.name}>This plant does not exist.</Text>
        <Link href="/" dismissTo style={styles.link}>
          Back to my plants
        </Link>
      </View>
    );
  }

  const water = () => {
    waterPlant(plant.id);
    Alert.alert('Saved', `${plant.name} was watered today.`);
  };

  const share = async () => {
    try {
      await Share.share({
        message: `My plant ${plant.name} (${plant.place}): water it every ${plant.everyDays} day(s). Last watered on ${formatDate(plant.lastWatered)}.`,
      });
    } catch {
      Alert.alert('The plant could not be shared.');
    }
  };

  const remove = () => {
    router.dismissTo('/');
    removePlant(plant.id);
    if (plant.photoUri) {
      try {
        new File(plant.photoUri).delete(); // the photo is not needed anymore
      } catch {
        // The photo is already gone: nothing to do
      }
    }
  };

  const confirmRemove = () => {
    Alert.alert('Remove this plant?', `${plant.name} will be deleted.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: remove },
    ]);
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: plant.name }} />

      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Text style={styles.emoji}>🌱</Text>
        </View>
      )}

      <Text style={styles.name}>{plant.name}</Text>
      {needsWater(plant) && <Text style={styles.thirsty}>💧 Needs water</Text>}
      <Text style={styles.detail}>Place: {plant.place}</Text>
      <Text style={styles.detail}>Water every {plant.everyDays} day(s)</Text>
      <Text style={styles.detail}>
        Last watered: {formatDate(plant.lastWatered)}
      </Text>

      <Pressable style={styles.waterButton} onPress={water}>
        <Text style={styles.waterText}>Watered today</Text>
      </Pressable>
      <Pressable style={styles.shareButton} onPress={share}>
        <Text style={styles.shareText}>Share</Text>
      </Pressable>
      <Pressable style={styles.removeButton} onPress={confirmRemove}>
        <Text style={styles.removeText}>Remove</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    gap: 12,
    backgroundColor: '#f3f7f2',
  },
  scroll: {
    flex: 1,
    backgroundColor: '#f3f7f2',
  },
  content: {
    padding: 16,
    gap: 12,
  },
  photo: {
    width: '100%',
    height: 260,
    borderRadius: 12,
  },
  noPhoto: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dcebd9',
  },
  emoji: {
    fontSize: 80,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
  },
  thirsty: {
    color: '#1565c0',
    fontSize: 16,
    fontWeight: '600',
  },
  detail: {
    fontSize: 16,
  },
  link: {
    color: '#2e7d32',
    fontSize: 16,
  },
  waterButton: {
    marginTop: 12,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#2e7d32',
  },
  waterText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  shareButton: {
    padding: 14,
    borderWidth: 1,
    borderColor: '#2e7d32',
    borderRadius: 8,
    alignItems: 'center',
  },
  shareText: {
    color: '#2e7d32',
    fontSize: 16,
    fontWeight: '600',
  },
  removeButton: {
    padding: 14,
    borderWidth: 1,
    borderColor: '#c62828',
    borderRadius: 8,
    alignItems: 'center',
  },
  removeText: {
    color: '#c62828',
    fontSize: 16,
    fontWeight: '600',
  },
});
