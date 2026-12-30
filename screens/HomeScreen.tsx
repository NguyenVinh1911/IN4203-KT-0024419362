import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Chip from '../components/Chip';
import HomestayCard from '../components/HomestayCard';
import { useBookings } from '../context/BookingsContext';
import { useFavorites } from '../context/FavoritesContext';
import { getPromotionByHomestayId } from '../data/promotions';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: HomeProps) {
  const { isFavorite, toggle } = useFavorites();
  const { bookings } = useBookings();

  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [onlyPromo, setOnlyPromo] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      const data = await fetchHomestays();
      setHomestays(data);
    } catch {
      setError('Không tải được danh sách homestay.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setError(null);
        const data = await fetchHomestays();
        if (active) setHomestays(data);
      } catch {
        if (active) setError('Không tải được danh sách homestay.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const areas = useMemo(
    () => Array.from(new Set(homestays.map((item) => item.area))),
    [homestays]
  );

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    let list = homestays.filter((item) => item.name.toLowerCase().includes(keyword));

    if (selectedArea) {
      list = list.filter((item) => item.area === selectedArea);
    }

    if (onlyPromo) {
      list = list.filter((item) => Boolean(getPromotionByHomestayId(item.id)));
    }

    return list;
  }, [homestays, query, selectedArea, onlyPromo]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.brand} />
        <Text style={styles.loadingText}>Đang tải danh sách homestay...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryBtn} onPress={() => load()}>
          <Text style={styles.retryText}>Thử lại</Text>
        </Pressable>
      </View>
    );
  }

  const header = (
    <View style={styles.header}>
      <TextInput
        style={styles.search}
        placeholder="Tìm theo tên homestay..."
        placeholderTextColor={colors.mute}
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing"
      />

      <Pressable
        style={({ pressed }) => [styles.statusBtn, pressed && styles.pressed]}
        onPress={() => navigation.navigate('BookingStatus')}
      >
        <View style={styles.statusBtnTextBox}>
          <Text style={styles.statusBtnTitle}>Kiểm tra tình trạng đặt phòng</Text>
          <Text style={styles.statusBtnSub}>
            Tra cứu theo số điện thoại hoặc mã đơn ({bookings.length} đơn)
          </Text>
        </View>
        <Text style={styles.statusBtnArrow}>›</Text>
      </Pressable>

      <View style={styles.filterGroup}>
        <Text style={styles.filterLabel}>Khu vực & ưu đãi</Text>
        <View style={styles.chipRow}>
          <Chip
            label="Tất cả"
            active={selectedArea === null && !onlyPromo}
            onPress={() => {
              setSelectedArea(null);
              setOnlyPromo(false);
            }}
          />
          <Chip
            label="Có ưu đãi"
            active={onlyPromo}
            onPress={() => setOnlyPromo((prev) => !prev)}
          />
          {areas.map((area) => (
            <Chip
              key={area}
              label={area}
              active={selectedArea === area}
              onPress={() => setSelectedArea(selectedArea === area ? null : area)}
            />
          ))}
        </View>
      </View>

      <Text style={styles.hint}>Nhấn giữ một thẻ để đánh dấu hoặc bỏ yêu thích.</Text>
    </View>
  );

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.list}
      data={visible}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <HomestayCard
          homestay={item}
          promotion={getPromotionByHomestayId(item.id)}
          liked={isFavorite(item.id)}
          onPress={() => navigation.navigate('Detail', { homestay: item })}
          onLongPress={() => toggle(item.id)}
        />
      )}
      ListHeaderComponent={header}
      ListEmptyComponent={
        <View style={styles.emptyBox}>
          <Text style={styles.empty}>Không tìm thấy</Text>
        </View>
      }
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} />}
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  list: { padding: space.md, gap: space.sm, flexGrow: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    backgroundColor: colors.bg,
    padding: space.lg,
  },
  loadingText: { fontSize: 15, color: colors.mute },
  errorText: { fontSize: 16, color: colors.mute, textAlign: 'center' },
  retryBtn: {
    marginTop: space.sm,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.brand,
  },
  retryText: { color: '#fff', fontWeight: '600' },
  header: { gap: space.md, marginBottom: space.sm },
  search: {
    paddingHorizontal: space.md,
    paddingVertical: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    fontSize: 16,
    color: colors.ink,
  },
  statusBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brandSoft,
  },
  statusBtnTextBox: { flex: 1, gap: 2 },
  statusBtnTitle: { fontSize: 15, fontWeight: '700', color: colors.brand },
  statusBtnSub: { fontSize: 13, color: colors.ink },
  statusBtnArrow: { fontSize: 24, fontWeight: '600', color: colors.brand },
  pressed: { opacity: 0.78 },
  filterGroup: { gap: 6 },
  filterLabel: { fontSize: 13, fontWeight: '600', color: colors.mute },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  hint: { fontSize: 12, color: colors.mute },
  emptyBox: { paddingVertical: 48, alignItems: 'center' },
  empty: { fontSize: 16, color: colors.mute },
});
