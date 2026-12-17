import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BookingSummary from '../components/BookingSummary';
import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';
import { BOOKING_DATES, SERVICES, TIME_SLOTS } from '../data/services';
import { COLORS, SHADOWS } from '../styles/theme';

const BookingScreen = ({ route, navigation }) => {
  const service = route?.params?.service || SERVICES[0];

  const [selectedDateId, setSelectedDateId] = useState(BOOKING_DATES[0].id);
  const [selectedTimeId, setSelectedTimeId] = useState(TIME_SLOTS[1].id);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const selectedDate =
    BOOKING_DATES.find((d) => d.id === selectedDateId) || BOOKING_DATES[0];
  const selectedTime =
    TIME_SLOTS.find((t) => t.id === selectedTimeId) || TIME_SLOTS[1];

  const handleConfirm = () => {
    if (!customerName.trim()) {
      setErrorMsg('Vui lòng nhập họ tên khách hàng trước khi xác nhận lịch hẹn.');
      return;
    }

    setErrorMsg('');
    const randomNum = Math.floor(100 + Math.random() * 900);
    const bookingCode = `BK-1712-${randomNum}`;

    navigation.navigate('Confirmation', {
      service,
      selectedDate,
      selectedTime,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      note: note.trim(),
      bookingCode,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Thanh điều hướng phía trên */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.backChip,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.backChipText}>← Quay lại</Text>
        </Pressable>

        <Text style={styles.topTitle}>Đặt lịch dịch vụ</Text>

        <View style={styles.stepPill}>
          <Text style={styles.stepText}>Bước 2/3</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.screen}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Thẻ dịch vụ đang chọn kèm nút đổi dịch vụ */}
          <View style={[styles.selectedServiceCard, SHADOWS.card]}>
            <Image
              source={service.image}
              style={styles.serviceThumb}
              resizeMode="cover"
            />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceTag}>{service.category}</Text>
              <Text style={styles.serviceName} numberOfLines={1}>
                {service.name}
              </Text>
              <Text style={styles.serviceMeta}>
                ⏱ {service.duration} · {service.priceLabel}
              </Text>
            </View>
            <Pressable
              onPress={() => navigation.popToTop()}
              style={({ pressed }) => [
                styles.changeBtn,
                pressed && styles.btnPressed,
              ]}
            >
              <Text style={styles.changeBtnText}>Đổi gói</Text>
            </Pressable>
          </View>

          {/* 1. Chọn ngày hẹn */}
          <View style={styles.sectionBlock}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>1. Chọn ngày hẹn</Text>
              <Text style={styles.sectionHint}>{selectedDate.fullDate}</Text>
            </View>
            <DateSelector
              dates={BOOKING_DATES}
              selectedDateId={selectedDateId}
              onSelectDate={setSelectedDateId}
            />
          </View>

          {/* 2. Chọn khung giờ */}
          <View style={styles.sectionBlock}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>2. Chọn khung giờ</Text>
              <Text style={styles.sectionHint}>
                Đã chọn: {selectedTime.time} ({selectedTime.period})
              </Text>
            </View>
            <TimeSlot
              slots={TIME_SLOTS}
              selectedTimeId={selectedTimeId}
              onSelectTime={setSelectedTimeId}
            />
          </View>

          {/* 3. Nhập thông tin khách hàng */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>3. Thông tin khách hàng</Text>

            <View style={[styles.formCard, SHADOWS.card]}>
              <Text style={styles.inputLabel}>
                Tên khách hàng <Text style={styles.requiredMark}>*</Text>
              </Text>
              <TextInput
                value={customerName}
                onChangeText={(text) => {
                  setCustomerName(text);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                placeholderTextColor={COLORS.inkMuted}
                style={[
                  styles.input,
                  errorMsg && !customerName.trim() && styles.inputError,
                ]}
              />

              {errorMsg ? (
                <View style={styles.errorBanner}>
                  <Text style={styles.errorText}>⚠ {errorMsg}</Text>
                </View>
              ) : null}

              <Text style={[styles.inputLabel, styles.inputGap]}>
                Số điện thoại liên hệ (tùy chọn)
              </Text>
              <TextInput
                value={customerPhone}
                onChangeText={setCustomerPhone}
                placeholder="Ví dụ: 0909 123 456"
                placeholderTextColor={COLORS.inkMuted}
                keyboardType="phone-pad"
                style={styles.input}
              />

              <Text style={[styles.inputLabel, styles.inputGap]}>
                Ghi chú cho chuyên viên (tùy chọn)
              </Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Ví dụ: Ưu tiên phòng yên tĩnh, tinh dầu sả chanh..."
                placeholderTextColor={COLORS.inkMuted}
                multiline
                numberOfLines={2}
                style={[styles.input, styles.noteInput]}
              />
            </View>
          </View>

          {/* 4. Xem trước tóm tắt lịch hẹn trước khi xác nhận */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>
              4. Kiểm tra lại trước khi xác nhận
            </Text>
            <BookingSummary
              service={service}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              customerName={customerName}
              customerPhone={customerPhone}
              note={note}
              status="preview"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Thanh nút quay lại & xác nhận */}
      <View style={[styles.bottomBar, SHADOWS.elevated]}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.secondaryBtn,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.secondaryBtnText}>← Quay lại</Text>
        </Pressable>

        <Pressable
          onPress={handleConfirm}
          style={({ pressed }) => [
            styles.confirmBtn,
            pressed && styles.confirmBtnPressed,
          ]}
        >
          <Text style={styles.confirmBtnText}>Xác nhận đặt lịch ✓</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default BookingScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  flexOne: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 11,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  backChipText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.ink,
  },
  topTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.ink,
  },
  stepPill: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  stepText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
    gap: 18,
  },
  selectedServiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  serviceThumb: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceMuted,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTag: {
    fontSize: 10.5,
    fontWeight: '800',
    color: COLORS.primary,
    textTransform: 'uppercase',
  },
  serviceName: {
    fontSize: 14.5,
    fontWeight: '900',
    color: COLORS.ink,
    marginTop: 2,
  },
  serviceMeta: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkMuted,
    marginTop: 3,
  },
  changeBtn: {
    backgroundColor: COLORS.goldSoft,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
  },
  changeBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#92400E',
  },
  sectionBlock: {
    gap: 10,
  },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '900',
    color: COLORS.ink,
  },
  sectionHint: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputLabel: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.ink,
    marginBottom: 6,
  },
  requiredMark: {
    color: COLORS.danger,
  },
  inputGap: {
    marginTop: 12,
  },
  input: {
    backgroundColor: COLORS.canvas,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.ink,
  },
  inputError: {
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerSoft,
  },
  noteInput: {
    minHeight: 62,
    textAlignVertical: 'top',
  },
  errorBanner: {
    marginTop: 8,
    backgroundColor: COLORS.dangerSoft,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.danger,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  secondaryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 14,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.ink,
  },
  confirmBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
  },
  confirmBtnPressed: {
    backgroundColor: COLORS.primaryDark,
    transform: [{ scale: 0.985 }],
  },
  confirmBtnText: {
    fontSize: 14.5,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  btnPressed: {
    opacity: 0.85,
  },
});
