import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function PlantScreen() {
  // The id comes from the address: /plant/1 gives id = "1"
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Plant number {id}</Text>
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
