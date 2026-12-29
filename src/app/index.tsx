import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import PlantCard from '@/components/PlantCard';
import { usePlants } from '@/context/PlantsContext';
import { needsWater } from '@/types';

export default function MyPlantsScreen() {
  const { plants, status } = usePlants();

  if (status !== 'ready') {
    return (
      <View style={styles.screen}>
        <Text style={styles.message}>
          {status === 'loading'
            ? 'Loading your plants...'
            : 'Your plants could not be loaded. Please restart the app.'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Link href="/add" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>+ Add a plant</Text>
        </Pressable>
      </Link>

      <FlatList
        data={plants}
        keyExtractor={(plant) => plant.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Link
            href={{ pathname: '/plant/[id]', params: { id: item.id } }}
            asChild
          >
            <Pressable>
              <PlantCard
                name={item.name}
                place={item.place}
                thirsty={needsWater(item)}
                photoUri={item.photoUri}
              />
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={
          <Text style={styles.message}>
            You have no plants yet. Add your first one!
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    gap: 16,
    backgroundColor: '#f3f7f2',
  },
  button: {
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
  list: {
    gap: 12,
  },
  message: {
    marginTop: 32,
    textAlign: 'center',
    fontSize: 16,
    color: '#5f6b5d',
  },
});
