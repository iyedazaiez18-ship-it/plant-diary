import { Image, StyleSheet, Text, View } from 'react-native';

type Props = {
  name: string;
  place: string;
  thirsty: boolean;
  photoUri?: string;
};

export default function PlantCard({ name, place, thirsty, photoUri }: Props) {
  return (
    <View style={styles.card}>
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Text style={styles.emoji}>🌱</Text>
        </View>
      )}
      <View style={styles.details}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.place}>{place}</Text>
        {thirsty && <Text style={styles.thirsty}>💧 Needs water</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },
  photo: {
    width: 72,
    height: 72,
    borderRadius: 8,
  },
  noPhoto: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dcebd9',
  },
  emoji: {
    fontSize: 32,
  },
  details: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  place: {
    color: '#5f6b5d',
  },
  thirsty: {
    color: '#1565c0',
    fontWeight: '600',
  },
});
