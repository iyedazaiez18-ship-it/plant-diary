import { StyleSheet, Text } from 'react-native';
import { useColors } from '@/hooks/useColors';

export default function WaterBadge() {
  const colors = useColors();
  return (
    <Text
      style={[
        styles.badge,
        { color: colors.water, backgroundColor: colors.waterBackground },
      ]}
    >
      💧 Needs water
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    overflow: 'hidden',
    fontWeight: '600',
  },
});
