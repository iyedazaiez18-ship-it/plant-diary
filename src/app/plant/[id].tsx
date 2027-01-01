import { File } from 'expo-file-system';
import { Link, router, Stack, useLocalSearchParams } from 'expo-router';
import {
  Alert,
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppButton from '@/components/AppButton';
import WaterBadge from '@/components/WaterBadge';
import { usePlants } from '@/context/PlantsContext';
import { useColors } from '@/hooks/useColors';
import { useNow } from '@/hooks/useNow';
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
  const colors = useColors();
  const now = useNow();
  const nameStyle = [styles.name, { color: colors.text }];
  const detailStyle = [styles.detail, { color: colors.text }];

  if (status === 'loading') {
    return (
      <View style={styles.screen}>
        <Text style={detailStyle}>Loading...</Text>
      </View>
    );
  }

  if (!plant) {
    return (
      <View style={styles.screen}>
        <Text style={nameStyle}>This plant does not exist.</Text>
        <Link
          href="/"
          dismissTo
          style={[styles.link, { color: colors.primary }]}
        >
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
    <ScrollView contentContainerStyle={styles.screen}>
      <Stack.Screen options={{ title: plant.name }} />

      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View
          style={[
            styles.photo,
            styles.noPhoto,
            { backgroundColor: colors.leaf },
          ]}
        >
          <Text style={styles.emoji}>🌱</Text>
        </View>
      )}

      <Text style={nameStyle}>{plant.name}</Text>
      {needsWater(plant, now) && <WaterBadge />}
      <Text style={detailStyle}>Place: {plant.place}</Text>
      <Text style={detailStyle}>Water every {plant.everyDays} day(s)</Text>
      <Text style={detailStyle}>
        Last watered: {formatDate(plant.lastWatered)}
      </Text>

      <AppButton title="Watered today" onPress={water} />
      <AppButton title="Share" kind="outline" onPress={share} />
      <AppButton title="Remove" kind="danger" onPress={confirmRemove} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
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
  },
  emoji: {
    fontSize: 80,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
  },
  detail: {
    fontSize: 16,
  },
  link: {
    fontSize: 16,
  },
});
