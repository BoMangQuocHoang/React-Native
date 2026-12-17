import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, SHADOWS } from '../styles/theme';

const ScheduleCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.86}
      onPress={() => onPress && onPress(item)}
      style={[
        styles.card,
        SHADOWS.card,
        { borderColor: item.borderColor || COLORS.border },
      ]}
    >
      {/* Thanh màu nhận diện môn học */}
      <View style={[styles.colorBar, { backgroundColor: item.color }]} />

      {/* Cột giờ học bên trái */}
      <View style={styles.timeCol}>
        <Text style={[styles.timeStart, { color: item.color }]}>
          {item.timeStart}
        </Text>
        <View style={styles.timeLine} />
        <Text style={styles.timeEnd}>{item.timeEnd}</Text>
        <View style={[styles.periodPill, { backgroundColor: item.softBg }]}>
          <Text style={[styles.periodText, { color: item.color }]}>
            {item.period}
          </Text>
        </View>
      </View>

      {/* Nội dung môn học bên phải */}
      <View style={styles.body}>
        <View style={styles.topMetaRow}>
          <View style={[styles.codeBadge, { backgroundColor: item.softBg }]}>
            <Text style={[styles.codeText, { color: item.color }]}>
              {item.code}
            </Text>
          </View>

          <View style={styles.typePill}>
            <Text style={styles.typeText}>{item.type}</Text>
          </View>
        </View>

        <Text style={styles.subjectName}>{item.subject}</Text>

        <View style={styles.infoList}>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>🏫</Text>
            <Text style={styles.infoText} numberOfLines={1}>
              {item.room} · {item.building}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>🕒</Text>
            <Text style={styles.infoText}>
              Giờ học: {item.timeStart} – {item.timeEnd} ({item.credits} TC)
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>👨‍🏫</Text>
            <Text style={styles.infoText} numberOfLines={1}>
              {item.lecturer}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ScheduleCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  colorBar: {
    width: 6,
  },
  timeCol: {
    width: 82,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFBFD',
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  timeStart: {
    fontSize: 15,
    fontWeight: '900',
  },
  timeLine: {
    width: 2,
    height: 12,
    backgroundColor: COLORS.border,
    marginVertical: 4,
    borderRadius: 1,
  },
  timeEnd: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  periodPill: {
    marginTop: 7,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 8,
  },
  periodText: {
    fontSize: 9.5,
    fontWeight: '800',
  },
  body: {
    flex: 1,
    padding: 13,
  },
  topMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  codeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  codeText: {
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  typePill: {
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  typeText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  subjectName: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.ink,
    lineHeight: 21,
  },
  infoList: {
    marginTop: 8,
    gap: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoIcon: {
    fontSize: 12.5,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
  },
});
