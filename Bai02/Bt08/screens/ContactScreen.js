import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import TravelHeader from '../components/TravelHeader';
import { TRAVELER_PROFILE } from '../data/destinations';
import { COLORS, SHADOWS } from '../styles/theme';

const CONTACT_CHANNELS = [
  {
    icon: 'call-outline',
    label: 'Hotline Tư vấn Tour 24/7',
    value: '1900 6868 26',
  },
  {
    icon: 'mail-outline',
    label: 'Email Hỗ trợ',
    value: 'concierge@travellingapp.vn',
  },
  {
    icon: 'location-outline',
    label: 'Văn phòng đại diện',
    value: '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
  },
];

const ContactScreen = ({ navigation }) => {
  const [name, setName] = useState(TRAVELER_PROFILE.fullName);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (!message.trim()) return;
    setSent(true);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TravelHeader
          eyebrow="DRAWER · LIÊN HỆ"
          title="Liên hệ & Hỗ trợ"
          subtitle="Kết nối trực tiếp với đội ngũ WanderViet"
          onOpenDrawer={() => navigation.openDrawer()}
          showAvatar={false}
        />

        <View style={styles.body}>
          <View style={[styles.card, SHADOWS.card]}>
            {CONTACT_CHANNELS.map((item, idx) => (
              <View
                key={item.label}
                style={[
                  styles.channelRow,
                  idx < CONTACT_CHANNELS.length - 1 && styles.divider,
                ]}
              >
                <View style={styles.iconBox}>
                  <Ionicons name={item.icon} size={18} color={COLORS.primary} />
                </View>
                <View style={styles.channelText}>
                  <Text style={styles.channelLabel}>{item.label}</Text>
                  <Text style={styles.channelValue}>{item.value}</Text>
                </View>
              </View>
            ))}
          </View>

          <Text style={styles.sectionLabel}>GỬI YÊU CẦU TƯ VẤN LỊCH TRÌNH</Text>

          <View style={[styles.formCard, SHADOWS.card]}>
            <Text style={styles.inputLabel}>Họ và tên</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              style={styles.input}
              placeholder="Nhập họ và tên của bạn"
              placeholderTextColor={COLORS.inkMuted}
            />

            <Text style={styles.inputLabel}>Nội dung cần hỗ trợ</Text>
            <TextInput
              value={message}
              onChangeText={(txt) => {
                setMessage(txt);
                if (sent) setSent(false);
              }}
              style={[styles.input, styles.textArea]}
              multiline
              numberOfLines={4}
              placeholder="Ví dụ: Tư vấn lịch trình Vịnh Hạ Long 3N2Đ dịp cuối năm..."
              placeholderTextColor={COLORS.inkMuted}
            />

            {sent ? (
              <View style={styles.sentBanner}>
                <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                <Text style={styles.sentText}>
                  Đã gửi yêu cầu thành công! Chuyên viên sẽ phản hồi trong 15 phút.
                </Text>
              </View>
            ) : null}

            <Pressable
              onPress={handleSubmit}
              style={({ pressed }) => [styles.submitBtn, pressed && styles.pressed]}
            >
              <Ionicons name="paper-plane-outline" size={16} color="#FFFFFF" />
              <Text style={styles.submitText}>Gửi tin nhắn hỗ trợ</Text>
            </Pressable>
          </View>

          <View style={styles.studentCard}>
            <Text style={styles.studentTitle}>
              Sinh viên thực hiện: {TRAVELER_PROFILE.fullName}
            </Text>
            <Text style={styles.studentSub}>
              MSSV: {TRAVELER_PROFILE.studentId} · Lớp: {TRAVELER_PROFILE.className}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  body: {
    paddingHorizontal: 18,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 20,
    overflow: 'hidden',
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  channelText: {
    flex: 1,
  },
  channelLabel: {
    fontSize: 11,
    color: COLORS.inkMuted,
    fontWeight: '700',
  },
  channelValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 2,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: COLORS.inkMuted,
    marginBottom: 10,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.ink,
    marginBottom: 14,
  },
  textArea: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  sentBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successSoft,
    borderRadius: 12,
    padding: 11,
    marginBottom: 12,
  },
  sentText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.success,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.9,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 8,
  },
  studentCard: {
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  studentTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  studentSub: {
    fontSize: 12,
    color: COLORS.primary,
    marginTop: 2,
    fontWeight: '600',
  },
});

export default ContactScreen;
