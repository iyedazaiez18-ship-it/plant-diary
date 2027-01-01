import { Link, router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import AppButton from '@/components/AppButton';
import PlantCard from '@/components/PlantCard';
import ThemeButton from '@/components/ThemeButton';
import { usePlants } from '@/context/PlantsContext';
import { useColors } from '@/hooks/useColors';
import { useNow } from '@/hooks/useNow';
import { needsWater } from '@/types';

export default function MyPlantsScreen() {
  const { plants, status } = usePlants();
  const colors = useColors();
  const now = useNow();

  if (status !== 'ready') {
    return (
      <View style={styles.screen}>
        <Text style={[styles.message, { color: colors.softText }]}>
          {status === 'loading'
            ? 'Loading your plants...'
            : 'Your plants could not be loaded. Please restart the app.'}
        </Text>
      </View>
    );
  }

  // The plants that need water come first
  const thirsty = plants.filter((plant) => needsWater(plant, now));
  const others = plants.filter((plant) => !needsWater(plant, now));
  const sortedPlants = [...thirsty, ...others];

  return (
    <View style={styles.screen}>
      {plants.length > 0 && (
        <Text style={[styles.summary, { color: colors.softText }]}>
          {thirsty.length === 0
            ? 'All your plants are happy today 🌿'
            : `To water today: ${thirsty.length} of ${plants.length}`}
        </Text>
      )}

      <FlatList
        data={sortedPlants}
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
                thirsty={needsWater(item, now)}
                photoUri={item.photoUri}
              />
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🪴</Text>
            <Text style={[styles.message, { color: colors.softText }]}>
              You have no plants yet. Add your first one!
            </Text>
          </View>
        }
      />

      <View style={styles.bottom}>
        <View style={styles.add}>
          <AppButton
            title="+ Add a plant"
            onPress={() => router.navigate('/add')}
          />
        </View>
        <ThemeButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 32,
    gap: 12,
  },
  bottom: {
    flexDirection: 'row',
    gap: 12,
  },
  add: {
    flex: 1,
  },
  summary: {
    fontSize: 16,
  },
  list: {
    gap: 12,
    paddingBottom: 12,
  },
  empty: {
    marginTop: 80,
    gap: 12,
  },
  emptyEmoji: {
    textAlign: 'center',
    fontSize: 72,
  },
  message: {
    textAlign: 'center',
    fontSize: 16,
  },
});
