import { Image, StyleSheet, Text, View } from 'react-native';
import WaterBadge from '@/components/WaterBadge';
import { useColors } from '@/hooks/useColors';

type Props = {
  name: string;
  place: string;
  thirsty: boolean;
  photoUri?: string;
};

export default function PlantCard({ name, place, thirsty, photoUri }: Props) {
  const colors = useColors();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.photo} />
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
      <View style={styles.details}>
        <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
        <Text style={{ color: colors.softText }}>{place}</Text>
        {thirsty && <WaterBadge />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
    borderWidth: 1,
    borderRadius: 16,
  },
  photo: {
    width: 84,
    height: 84,
    borderRadius: 12,
  },
  noPhoto: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 36,
  },
  details: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
});
