import { Pressable, StyleSheet, Text } from 'react-native';
import { useColors } from '@/hooks/useColors';

type Props = {
  title: string;
  onPress: () => void;
  kind?: 'full' | 'outline' | 'danger';
  disabled?: boolean;
};

export default function AppButton({
  title,
  onPress,
  kind = 'full',
  disabled = false,
}: Props) {
  const colors = useColors();
  const main = kind === 'danger' ? colors.danger : colors.primary;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { borderColor: main },
        kind === 'full' && { backgroundColor: main },
        (pressed || disabled) && styles.faded,
      ]}
    >
      <Text
        style={[
          styles.title,
          { color: kind === 'full' ? colors.onPrimary : main },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 14,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  faded: {
    opacity: 0.6,
  },
});
