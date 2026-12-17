import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const BookingSummary = ({
  service,
  selectedDate,
  selectedTime,
  customerName,
  customerPhone,
  note,
  bookingCode,
  status = 'preview',
  onEditPress,
}) => {
  const isConfirmed = status === 'confirmed';
  const cleanName = customerName ? customerName.trim() : '';

  return (
    <View
      style={[
        styles.card,
        SHADOWS.elevated,
        isConfirmed && styles.cardConfirmed,
      ]}
    >
      {/* Thanh trạng thái trên cùng */}
      <View
        style={[
          styles.headerBar,
          isConfirmed ? styles.headerConfirmed : styles.headerPreview,
        ]}
      >
        <View style={styles.statusRow}>
          <Text
            style={[
              styles.statusText,
              isConfirmed ? styles.statusTextConfirmed : styles.statusTextPreview,
            ]}
          >
            {isConfirmed
              ? '✓ PHIẾU XÁC NHẬN ĐẶT LỊCH'
              : '📋 XEM TRƯỚC THÔNG TIN ĐẶT LỊCH'}
          </Text>
        </View>

        {bookingCode ? (
          <View style={styles.codePill}>
            <Text style={styles.codeText}>{bookingCode}</Text>
          </View>
        ) : onEditPress ? (
          <Pressable onPress={onEditPress} style={styles.editLink}>
            <Text style={styles.editLinkText}>Thay đổi</Text>
          </Pressable>
        ) : null}
      </View>

      {/* Thông tin dịch vụ kèm ảnh thực tế */}
      {service ? (
        <View style={styles.serviceRow}>
          <Image
            source={service.image}
            style={styles.serviceThumb}
            resizeMode="cover"
          />
          <View style={styles.serviceMeta}>
            <Text style={styles.serviceCategory}>{service.category}</Text>
            <Text style={styles.serviceName} numberOfLines={2}>
              {service.name}
            </Text>
            <Text style={styles.serviceSub}>
              ⏱ {service.duration} · {service.specialist}
            </Text>
          </View>
        </View>
      ) : null}

      <View style={styles.divider} />

      {/* Chi tiết lịch hẹn */}
      <View style={styles.rows}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Ngày hẹn</Text>
          <Text style={styles.detailValue}>
            {selectedDate ? selectedDate.fullDate : 'Chưa chọn ngày'}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Khung giờ</Text>
          <Text style={styles.detailValue}>
            {selectedTime
              ? `${selectedTime.time} (${selectedTime.period})`
              : 'Chưa chọn giờ'}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Khách hàng</Text>
          <Text
            style={[
              styles.detailValue,
              !cleanName && styles.detailPlaceholder,
            ]}
          >
            {cleanName || 'Đang chờ nhập tên...'}
          </Text>
        </View>

        {customerPhone && customerPhone.trim() ? (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Số điện thoại</Text>
            <Text style={styles.detailValue}>{customerPhone.trim()}</Text>
          </View>
        ) : null}

        {note && note.trim() ? (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Ghi chú</Text>
            <Text style={[styles.detailValue, styles.noteValue]}>
              {note.trim()}
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <View>
          <Text style={styles.totalLabel}>Tổng chi phí dự kiến</Text>
          <Text style={styles.totalHint}>Thanh toán trực tiếp tại Studio</Text>
        </View>
        <Text style={styles.totalPrice}>
          {service ? service.priceLabel : '0đ'}
        </Text>
      </View>
    </View>
  );
};

export default BookingSummary;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  cardConfirmed: {
    borderColor: COLORS.primaryBorder,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  headerPreview: {
    backgroundColor: COLORS.goldSoft,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.goldBorder,
  },
  headerConfirmed: {
    backgroundColor: COLORS.primarySoft,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primaryBorder,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  statusTextPreview: {
    color: '#92400E',
  },
  statusTextConfirmed: {
    color: COLORS.primaryDark,
  },
  codePill: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  codeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  editLink: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  editLinkText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  serviceThumb: {
    width: 68,
    height: 68,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceMuted,
  },
  serviceMeta: {
    flex: 1,
  },
  serviceCategory: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
    textTransform: 'uppercase',
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.ink,
    marginTop: 2,
  },
  serviceSub: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkMuted,
    marginTop: 3,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceMuted,
    marginHorizontal: 14,
  },
  rows: {
    padding: 14,
    gap: 9,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.inkMuted,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.ink,
    textAlign: 'right',
    flex: 1,
  },
  detailPlaceholder: {
    color: COLORS.gold,
    fontStyle: 'italic',
  },
  noteValue: {
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#FAF9F6',
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.ink,
  },
  totalHint: {
    fontSize: 11,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primary,
  },
});
