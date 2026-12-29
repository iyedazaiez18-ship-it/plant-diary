import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { usePlants } from '@/context/PlantsContext';

export default function PlantScreen() {
  // The id comes from the address: /plant/1 gives id = "1"
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plants, status } = usePlants();
  const plant = plants.find((candidate) => candidate.id === id);

  if (status === 'loading') {
    return (
      <View style={styles.screen}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {plant ? (
        <>
          <Text style={styles.title}>{plant.name}</Text>
          <Text>{plant.place}</Text>
        </>
      ) : (
        <Text style={styles.title}>This plant does not exist.</Text>
      )}
      <Link href="/" dismissTo style={styles.link}>
        Back to my plants
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    gap: 12,
    backgroundColor: '#f3f7f2',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  link: {
    color: '#2e7d32',
    fontSize: 16,
  },
});
