import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function MyPlantsScreen() {
  return (
    <View style={styles.screen}>
      <Link href="/add" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>+ Add a plant</Text>
        </Pressable>
      </Link>

      {/* Temporary link: the real list of plants replaces it in the next step */}
      <Link
        href={{ pathname: '/plant/[id]', params: { id: '1' } }}
        style={styles.link}
      >
        Open plant 1
      </Link>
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
  link: {
    color: '#2e7d32',
    fontSize: 16,
  },
});
