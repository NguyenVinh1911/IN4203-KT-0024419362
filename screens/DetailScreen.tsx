import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFavorites } from '../context/FavoritesContext';
import { getDiscountAmount, getPromotionByHomestayId } from '../data/promotions';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatPrice } from '../utils/format';

type DetailProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: DetailProps) {
  const { homestay } = route.params;
  const { isFavorite, toggle } = useFavorites();
  const liked = isFavorite(homestay.id);

  const km = distanceKm(SCHOOL, { lat: homestay.lat, lng: homestay.lng });
  const promotion = getPromotionByHomestayId(homestay.id);
  const discountedPrice = homestay.price - getDiscountAmount(homestay.price, promotion);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{homestay.name[0]}</Text>
        </View>
        <View style={styles.heroBody}>
          <Text style={styles.name}>{homestay.name}</Text>
          <Text style={styles.area}>{homestay.area}</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Giá phòng</Text>
          <Text style={styles.price}>{formatPrice(homestay.price)} / đêm</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Khoảng cách tới Trường</Text>
          <Text style={styles.distance}>{km.toFixed(1)} km</Text>
        </View>
      </View>

      {promotion && (
        <View style={styles.promoCard}>
          <View style={styles.promoHeader}>
            <Text style={styles.promoBadgeText}>ƯU ĐÃI -{promotion.percent}%</Text>
            <Text style={styles.promoCode}>Mã: {promotion.code}</Text>
          </View>
          <Text style={styles.promoTitle}>{promotion.title}</Text>
          <Text style={styles.promoPrice}>
            Giá sau ưu đãi: {formatPrice(discountedPrice)} / đêm
          </Text>
        </View>
      )}

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Mô tả</Text>
        <Text style={styles.desc}>{homestay.desc}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
        onPress={() => navigation.navigate('Booking', { homestay })}
      >
        <Text style={styles.primaryBtnText}>Đặt phòng</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [
          styles.secondaryBtn,
          liked && styles.secondaryBtnLiked,
          pressed && styles.pressed,
        ]}
        onPress={() => toggle(homestay.id)}
      >
        <Text style={[styles.secondaryBtnText, liked && styles.secondaryBtnTextLiked]}>
          {liked ? '♥ Đã yêu thích (chạm để bỏ)' : '♡ Thêm vào yêu thích'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  container: { padding: space.lg, gap: space.md },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: radius.square,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
  },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '700' },
  heroBody: { flex: 1, gap: 4 },
  name: { fontSize: 26, fontWeight: '700', color: colors.ink },
  area: { fontSize: 16, color: colors.mute },
  infoCard: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: space.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: space.sm,
  },
  infoLabel: { fontSize: 15, color: colors.mute },
  price: { fontSize: 17, fontWeight: '700', color: colors.brand },
  distance: { fontSize: 17, fontWeight: '700', color: colors.ink },
  divider: { height: 1, backgroundColor: colors.border },
  promoCard: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.warningSoft,
    gap: 6,
  },
  promoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  promoBadgeText: { fontSize: 12, fontWeight: '700', color: colors.warning },
  promoCode: { fontSize: 13, fontWeight: '700', color: colors.ink },
  promoTitle: { fontSize: 15, color: colors.ink, lineHeight: 22 },
  promoPrice: { fontSize: 15, fontWeight: '700', color: colors.warning },
  sectionCard: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: space.sm,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.ink },
  desc: { fontSize: 16, lineHeight: 24, color: colors.ink },
  primaryBtn: {
    marginTop: space.sm,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondaryBtn: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
  },
  secondaryBtnLiked: { backgroundColor: colors.accentSoft },
  secondaryBtnText: { color: colors.brand, fontSize: 15, fontWeight: '600' },
  secondaryBtnTextLiked: { color: colors.accent },
  pressed: { opacity: 0.78 },
});
