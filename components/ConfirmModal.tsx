import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';

export interface SummaryRow {
  label: string;
  value: string;
}

interface ConfirmModalProps {
  visible: boolean;
  title: string;
  rows: SummaryRow[];
  cancelLabel?: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// Custom confirm dialog: dimmed backdrop + centered summary card
export default function ConfirmModal({
  visible,
  title,
  rows,
  cancelLabel = 'Huỷ',
  confirmLabel = 'Đồng ý',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={onCancel}>
        {/* Inner Pressable swallows taps so tapping the box does not dismiss it */}
        <Pressable style={styles.box} onPress={() => {}}>
          <Text style={styles.title}>{title}</Text>

          <View style={styles.summary}>
            {rows.map((row) => (
              <View key={row.label} style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{row.label}</Text>
                <Text style={styles.summaryValue}>{row.value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.actions}>
            <Pressable style={[styles.btn, styles.cancel]} onPress={onCancel}>
              <Text style={styles.cancelText}>{cancelLabel}</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.confirm]} onPress={onConfirm}>
              <Text style={styles.confirmText}>{confirmLabel}</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.lg,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  box: {
    width: '100%',
    maxWidth: 420,
    padding: space.lg,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: space.md,
  },
  title: { fontSize: 20, fontWeight: '700', color: colors.ink },
  summary: {
    gap: space.sm,
    padding: space.md,
    borderRadius: radius.square,
    backgroundColor: colors.bg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.md,
  },
  summaryLabel: { color: colors.mute, fontSize: 15 },
  summaryValue: { color: colors.ink, fontSize: 15, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  actions: { flexDirection: 'row', gap: space.sm, marginTop: 4 },
  btn: { flex: 1, paddingVertical: 14, borderRadius: radius.card, alignItems: 'center' },
  cancel: { backgroundColor: colors.chipBg },
  confirm: { backgroundColor: colors.brand },
  cancelText: { fontSize: 15, fontWeight: '600', color: colors.ink },
  confirmText: { fontSize: 15, fontWeight: '600', color: '#fff' },
});
