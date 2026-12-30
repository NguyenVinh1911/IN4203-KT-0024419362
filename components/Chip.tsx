import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../theme';

interface ChipProps {
  label: string;
  active?: boolean;
  onPress: () => void;
}

// Small toggle button used for area filters and sorting
export default function Chip({ label, active, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.chip, active && styles.active, pressed && styles.pressed]}
    >
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.chipBg,
  },
  active: { backgroundColor: colors.brand },
  pressed: { opacity: 0.75 },
  text: { color: colors.ink, fontWeight: '600', fontSize: 13 },
  textActive: { color: '#fff' },
});
