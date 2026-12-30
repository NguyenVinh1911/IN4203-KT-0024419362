import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import ConfirmModal from '../components/ConfirmModal';
import { useBookings } from '../context/BookingsContext';
import { useToast } from '../context/ToastContext';
import { getDiscountAmount, getPromotionByHomestayId } from '../data/promotions';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { formatPrice } from '../utils/format';
import { validateBooking } from '../utils/validate';

type BookingProps = NativeStackScreenProps<RootStackParamList, 'Booking'>;

interface FieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

// Label + input + validation message right under the input
function Field({ label, error, children }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

export default function BookingScreen({ route, navigation }: BookingProps) {
  const { homestay } = route.params;
  const { add } = useBookings();
  const toast = useToast();

  const promotion = getPromotionByHomestayId(homestay.id);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [hasBreakfast, setHasBreakfast] = useState(false);
  const [applyPromo, setApplyPromo] = useState(Boolean(promotion));
  const [submitted, setSubmitted] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const activePromo = applyPromo ? promotion : undefined;
  const discountAmount = getDiscountAmount(homestay.price, activePromo);
  const finalPrice = homestay.price - discountAmount;

  const errors = validateBooking({ name, phone });
  const shown = submitted ? errors : {};

  function onSubmit() {
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    setConfirming(true);
  }

  function onConfirm() {
    setConfirming(false);
    const created = add({
      homestay,
      name: name.trim(),
      phone: phone.trim(),
      hasBreakfast,
      promoCode: activePromo?.code,
      discountAmount,
      finalPrice,
    });
    toast.show(`Đặt phòng thành công! Mã đơn: ${created.id}`);
    navigation.popToTop();
  }

  const summaryRows = [
    { label: 'Homestay', value: homestay.name },
    { label: 'Họ tên', value: name.trim() },
    { label: 'Số điện thoại', value: phone.trim() },
    { label: 'Có ăn sáng', value: hasBreakfast ? 'Có' : 'Không' },
    ...(activePromo
      ? [
          {
            label: `Ưu đãi (${activePromo.code})`,
            value: `-${formatPrice(discountAmount)}`,
          },
        ]
      : []),
    { label: 'Tạm tính / đêm', value: formatPrice(finalPrice) },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <View style={styles.summaryHeader}>
          <Text style={styles.title}>{homestay.name}</Text>
          <Text style={styles.subtitle}>
            {homestay.area} · {formatPrice(homestay.price)} / đêm
          </Text>
        </View>

        <Field label="Họ tên" error={shown.name}>
          <TextInput
            style={[styles.input, shown.name && styles.inputError]}
            value={name}
            onChangeText={setName}
            placeholder="Nguyễn Văn A"
            placeholderTextColor={colors.mute}
          />
        </Field>

        <Field label="Số điện thoại" error={shown.phone}>
          <TextInput
            style={[styles.input, shown.phone && styles.inputError]}
            value={phone}
            onChangeText={setPhone}
            placeholder="09xxxxxxxx"
            placeholderTextColor={colors.mute}
            keyboardType="phone-pad"
            maxLength={10}
          />
        </Field>

        <View style={styles.switchCard}>
          <Text style={styles.label}>Có ăn sáng</Text>
          <Switch value={hasBreakfast} onValueChange={setHasBreakfast} />
        </View>

        {promotion && (
          <View style={styles.promoBox}>
            <View style={styles.promoRow}>
              <View style={styles.promoInfo}>
                <Text style={styles.label}>
                  Áp dụng ưu đãi ({promotion.code} -{promotion.percent}%)
                </Text>
                <Text style={styles.promoSub}>{promotion.title}</Text>
              </View>
              <Switch value={applyPromo} onValueChange={setApplyPromo} />
            </View>
            <View style={styles.priceLine}>
              <Text style={styles.promoSub}>Tạm tính 1 đêm</Text>
              <Text style={styles.finalPrice}>{formatPrice(finalPrice)}</Text>
            </View>
          </View>
        )}

        <Pressable
          style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
          onPress={onSubmit}
        >
          <Text style={styles.btnText}>Đặt phòng</Text>
        </Pressable>
      </ScrollView>

      <ConfirmModal
        visible={confirming}
        title="Xác nhận đặt phòng"
        rows={summaryRows}
        cancelLabel="Huỷ"
        confirmLabel="Đồng ý"
        onCancel={() => setConfirming(false)}
        onConfirm={onConfirm}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  form: { padding: space.lg, gap: space.md },
  summaryHeader: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: 4,
  },
  title: { fontSize: 22, fontWeight: '700', color: colors.ink },
  subtitle: { fontSize: 15, color: colors.mute },
  field: { gap: 6 },
  label: { fontSize: 15, fontWeight: '600', color: colors.ink },
  input: {
    paddingHorizontal: space.md,
    paddingVertical: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: 'transparent',
    fontSize: 16,
    color: colors.ink,
  },
  inputError: { borderColor: colors.accent },
  error: { fontSize: 13, color: colors.accent },
  switchCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: space.md,
    paddingVertical: 12,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  promoBox: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.warningSoft,
    gap: space.sm,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
  },
  promoInfo: { flex: 1, gap: 2 },
  promoSub: { fontSize: 13, color: colors.ink },
  priceLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: space.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(180, 83, 9, 0.2)',
  },
  finalPrice: { fontSize: 17, fontWeight: '700', color: colors.warning },
  btn: {
    marginTop: space.sm,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.78 },
});
