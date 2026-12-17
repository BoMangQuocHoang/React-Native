import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const ScheduleDetailModal = ({ item, day, visible, onClose }) => {
  if (!item) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={[styles.sheet, SHADOWS.hero]}>
          <View style={styles.photoWrap}>
            <Image source={item.image} style={styles.photo} resizeMode="cover" />
            <View style={styles.photoOverlay} />
            <View style={[styles.codeBadge, { backgroundColor: item.color }]}>
              <Text style={styles.codeText}>{item.code}</Text>
            </View>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.body}>
            <Text style={styles.dayText}>
              {day?.fullName} ({day?.dateFull}) · {item.period}
            </Text>
            <Text style={styles.title}>{item.subject}</Text>

            <View style={styles.grid}>
              <View style={styles.infoBox}>
                <Text style={styles.infoLbl}>PHÒNG HỌC</Text>
                <Text style={styles.infoVal}>{item.room}</Text>
                <Text style={styles.infoSub}>{item.building}</Text>
              </View>

              <View style={styles.infoBox}>
                <Text style={styles.infoLbl}>THỜI GIAN</Text>
                <Text style={[styles.infoVal, { color: item.color }]}>
                  {item.timeStart} – {item.timeEnd}
                </Text>
                <Text style={styles.infoSub}>
                  {item.type} · {item.credits} tín chỉ
                </Text>
              </View>
            </View>

            <View style={styles.lecturerRow}>
              <Text style={styles.lecturerIcon}>👨‍🏫</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoLbl}>GIẢNG VIÊN PHỤ TRÁCH</Text>
                <Text style={styles.lecturerName}>{item.lecturer}</Text>
              </View>
            </View>

            <View style={[styles.noteBox, { backgroundColor: item.softBg }]}>
              <Text style={[styles.noteTitle, { color: item.color }]}>
                📝 Nội dung chuẩn bị buổi học
              </Text>
              <Text style={styles.noteText}>{item.note}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={onClose}
              style={[styles.doneBtn, { backgroundColor: item.color }]}
            >
              <Text style={styles.doneBtnText}>Đóng chi tiết</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ScheduleDetailModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
    justifyContent: 'center',
    padding: 18,
  },
  sheet: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    overflow: 'hidden',
  },
  photoWrap: {
    height: 156,
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.25)',
  },
  codeBadge: {
    position: 'absolute',
    bottom: 12,
    left: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  codeText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '900',
  },
  closeBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  body: {
    padding: 18,
    gap: 12,
  },
  dayText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkMuted,
  },
  title: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.ink,
    marginTop: -6,
  },
  grid: {
    flexDirection: 'row',
    gap: 10,
  },
  infoBox: {
    flex: 1,
    backgroundColor: COLORS.canvas,
    borderRadius: 14,
    padding: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoLbl: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.inkMuted,
    letterSpacing: 0.4,
  },
  infoVal: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 3,
  },
  infoSub: {
    fontSize: 11.5,
    color: COLORS.inkSecondary,
    marginTop: 2,
    fontWeight: '600',
  },
  lecturerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.canvas,
    borderRadius: 14,
    padding: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  lecturerIcon: {
    fontSize: 22,
  },
  lecturerName: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 2,
  },
  noteBox: {
    borderRadius: 14,
    padding: 12,
  },
  noteTitle: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 4,
  },
  noteText: {
    fontSize: 12.5,
    color: COLORS.ink,
    lineHeight: 18,
  },
  doneBtn: {
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  doneBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
