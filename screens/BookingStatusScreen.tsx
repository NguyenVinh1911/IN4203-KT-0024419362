import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Chip from '../components/Chip';
import ConfirmModal from '../components/ConfirmModal';
import { useBookings } from '../context/BookingsContext';
import { useToast } from '../context/ToastContext';
import { colors, radius, space } from '../theme';
import type { Booking, BookingStatus } from '../types';
import { formatPrice } from '../utils/format';

type StatusFilter = 'all' | BookingStatus;

const STATUS_META: Record<BookingStatus, { label: string; bg: string; color: string }> = {
  pending: { label: 'Chờ xác nhận', bg: colors.warningSoft, color: colors.warning },
  confirmed: { label: 'Đã xác nhận', bg: colors.successSoft, color: colors.success },
  cancelled: { label: 'Đã huỷ', bg: colors.accentSoft, color: colors.accent },
};

export default function BookingStatusScreen() {
  const { bookings, updateStatus } = useBookings();
  const toast = useToast();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);

  const visible = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return bookings.filter((item) => {
      if (filter !== 'all' && item.status !== filter) return false;
      if (!keyword) return true;
      return (
        item.id.toLowerCase().includes(keyword) ||
        item.phone.includes(keyword) ||
        item.homestay.name.toLowerCase().includes(keyword)
      );
    });
  }, [bookings, query, filter]);

  function onConfirmCancel() {
    if (!cancelTarget) return;
    updateStatus(cancelTarget.id, 'cancelled');
    toast.show(`Đã huỷ đơn ${cancelTarget.id}`);
    setCancelTarget(null);
  }

  function onDemoConfirm(item: Booking) {
    updateStatus(item.id, 'confirmed');
    toast.show(`Đơn ${item.id} đã được xác nhận`);
  }

  const header = (
    <View style={styles.header}>
      <TextInput
        style={styles.search}
        placeholder="Nhập mã đơn (HS1001) hoặc số điện thoại..."
        placeholderTextColor={colors.mute}
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing"
      />
      <View style={styles.chipRow}>
        <Chip label="Tất cả" active={filter === 'all'} onPress={() => setFilter('all')} />
        <Chip
          label="Chờ xác nhận"
          active={filter === 'pending'}
          onPress={() => setFilter('pending')}
        />
        <Chip
          label="Đã xác nhận"
          active={filter === 'confirmed'}
          onPress={() => setFilter('confirmed')}
        />
        <Chip
          label="Đã huỷ"
          active={filter === 'cancelled'}
          onPress={() => setFilter('cancelled')}
        />
      </View>
    </View>
  );

  function renderItem({ item }: { item: Booking }) {
    const meta = STATUS_META[item.status];
    return (
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.titleBox}>
            <Text style={styles.code}>{item.id}</Text>
            <Text style={styles.homestay}>{item.homestay.name}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: meta.bg }]}>
            <Text style={[styles.badgeText, { color: meta.color }]}>{meta.label}</Text>
          </View>
        </View>

        <View style={styles.details}>
          <Text style={styles.detailText}>Khách hàng: {item.name}</Text>
          <Text style={styles.detailText}>SĐT: {item.phone}</Text>
          <Text style={styles.detailText}>Ăn sáng: {item.hasBreakfast ? 'Có' : 'Không'}</Text>
          {item.promoCode && (
            <Text style={styles.promoText}>
              Ưu đãi {item.promoCode}: -{formatPrice(item.discountAmount)}
            </Text>
          )}
          <Text style={styles.total}>Tạm tính: {formatPrice(item.finalPrice)} / đêm</Text>
        </View>

        {item.status !== 'cancelled' && (
          <View style={styles.actions}>
            {item.status === 'pending' && (
              <Pressable
                style={({ pressed }) => [styles.confirmBtn, pressed && styles.pressed]}
                onPress={() => onDemoConfirm(item)}
              >
                <Text style={styles.confirmBtnText}>Xác nhận đơn</Text>
              </Pressable>
            )}
            <Pressable
              style={({ pressed }) => [styles.cancelBtn, pressed && styles.pressed]}
              onPress={() => setCancelTarget(item)}
            >
              <Text style={styles.cancelBtnText}>Huỷ đặt phòng</Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        contentContainerStyle={styles.list}
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.empty}>Không tìm thấy đơn đặt phòng</Text>
          </View>
        }
        keyboardShouldPersistTaps="handled"
      />

      <ConfirmModal
        visible={cancelTarget !== null}
        title="Huỷ đơn đặt phòng?"
        rows={
          cancelTarget
            ? [
                { label: 'Mã đơn', value: cancelTarget.id },
                { label: 'Homestay', value: cancelTarget.homestay.name },
                { label: 'Khách hàng', value: cancelTarget.name },
              ]
            : []
        }
        cancelLabel="Giữ lại"
        confirmLabel="Huỷ đơn"
        onCancel={() => setCancelTarget(null)}
        onConfirm={onConfirmCancel}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  list: { padding: space.md, gap: space.sm, flexGrow: 1 },
  header: { gap: space.sm, marginBottom: space.sm },
  search: {
    paddingHorizontal: space.md,
    paddingVertical: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    fontSize: 15,
    color: colors.ink,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  card: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: space.sm,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: space.sm,
  },
  titleBox: { flex: 1, gap: 2 },
  code: { fontSize: 13, fontWeight: '700', color: colors.brand },
  homestay: { fontSize: 18, fontWeight: '700', color: colors.ink },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  badgeText: { fontSize: 12, fontWeight: '700' },
  details: {
    gap: 3,
    paddingTop: space.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailText: { fontSize: 14, color: colors.ink },
  promoText: { fontSize: 14, fontWeight: '600', color: colors.warning },
  total: { fontSize: 15, fontWeight: '700', color: colors.brand, marginTop: 2 },
  actions: { flexDirection: 'row', gap: space.sm, marginTop: 4 },
  confirmBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.square,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
  },
  confirmBtnText: { fontSize: 14, fontWeight: '600', color: colors.brand },
  cancelBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.square,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
  },
  cancelBtnText: { fontSize: 14, fontWeight: '600', color: colors.accent },
  pressed: { opacity: 0.76 },
  emptyBox: { paddingVertical: 48, alignItems: 'center' },
  empty: { fontSize: 16, color: colors.mute },
});
