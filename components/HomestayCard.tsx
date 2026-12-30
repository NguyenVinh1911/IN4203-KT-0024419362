import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Homestay, Promotion } from '../types';
import { formatPrice } from '../utils/format';

interface HomestayCardProps {
  homestay: Homestay;
  promotion?: Promotion;
  liked?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
}

// Row layout: square initial | name, area & promo badge | price (+ heart when favorited)
export default function HomestayCard({
  homestay,
  promotion,
  liked = false,
  onPress,
  onLongPress,
}: HomestayCardProps) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{homestay.name[0]}</Text>
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {homestay.name}
          </Text>
          {liked && (
            <Text style={styles.heart} accessibilityLabel="Đã yêu thích">
              ♥
            </Text>
          )}
        </View>
        <Text style={styles.area} numberOfLines={1}>
          {homestay.area}
        </Text>
        {promotion && (
          <View style={styles.promoBadge}>
            <Text style={styles.promoText}>Ưu đãi -{promotion.percent}%</Text>
          </View>
        )}
      </View>

      <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  pressed: { opacity: 0.72, transform: [{ scale: 0.985 }] },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: radius.square,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
  },
  avatarText: { color: '#fff', fontSize: 22, fontWeight: '700' },
  info: { flex: 1, gap: 3 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontSize: 17, fontWeight: '600', color: colors.ink, flexShrink: 1 },
  heart: { fontSize: 16, color: colors.accent },
  area: { fontSize: 14, color: colors.mute },
  promoBadge: {
    alignSelf: 'flex-start',
    marginTop: 2,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.warningSoft,
  },
  promoText: { fontSize: 11, fontWeight: '700', color: colors.warning },
  price: { fontSize: 15, fontWeight: '700', color: colors.brand },
});
