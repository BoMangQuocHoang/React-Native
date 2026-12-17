import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SCHEDULE_BY_DAY, STUDENT_INFO, WEEK_DAYS } from './data/schedule';
import { COLORS } from './styles/theme';
import Header from './components/Header';
import WeekDayBar from './components/WeekDayBar';
import ScheduleCard from './components/ScheduleCard';
import EmptySchedule from './components/EmptySchedule';
import ScheduleDetailModal from './components/ScheduleDetailModal';

const TYPE_FILTERS = ['Tất cả', 'Lý thuyết', 'Thực hành'];

export default function App() {
  const [selectedDayKey, setSelectedDayKey] = useState('mon');
  const [typeFilter, setTypeFilter] = useState('Tất cả');
  const [selectedClass, setSelectedClass] = useState(null);

  const selectedDay =
    WEEK_DAYS.find((d) => d.key === selectedDayKey) || WEEK_DAYS[0];

  const dayClasses = SCHEDULE_BY_DAY[selectedDayKey] || [];

  const filteredClasses = useMemo(() => {
    if (typeFilter === 'Tất cả') return dayClasses;
    return dayClasses.filter((item) => item.type === typeFilter);
  }, [dayClasses, typeFilter]);

  const totalWeekClasses = useMemo(
    () =>
      Object.values(SCHEDULE_BY_DAY).reduce(
        (sum, list) => sum + list.length,
        0
      ),
    []
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Header chứa tên ứng dụng, tên sinh viên & tổng quan */}
        <Header
          student={STUDENT_INFO}
          selectedDay={selectedDay}
          classCount={dayClasses.length}
          totalWeekClasses={totalWeekClasses}
        />

        {/* 2. Thanh 7 ngày trong tuần theo hàng ngang */}
        <WeekDayBar
          days={WEEK_DAYS}
          selectedDayKey={selectedDayKey}
          scheduleByDay={SCHEDULE_BY_DAY}
          onSelectDay={(key) => {
            setSelectedDayKey(key);
            setTypeFilter('Tất cả');
          }}
        />

        {/* Thanh tiêu đề danh sách & bộ lọc Lý thuyết / Thực hành */}
        <View style={styles.listHeaderRow}>
          <View>
            <Text style={styles.listTitle}>
              Lịch học {selectedDay.fullName}
            </Text>
            <Text style={styles.listSub}>
              {dayClasses.length > 0
                ? `${filteredClasses.length} môn học · Chạm vào thẻ để xem chi tiết`
                : `Ngày ${selectedDay.dateFull} · Không có tiết học`}
            </Text>
          </View>
        </View>

        {dayClasses.length > 0 && (
          <View style={styles.filterRow}>
            {TYPE_FILTERS.map((filter) => {
              const active = typeFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  activeOpacity={0.8}
                  onPress={() => setTypeFilter(filter)}
                  style={[styles.filterPill, active && styles.filterPillActive]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* 3. Danh sách lịch học theo ngày hoặc Thông báo không có lịch */}
        {dayClasses.length === 0 ? (
          <EmptySchedule
            day={selectedDay}
            onJumpToMonday={() => setSelectedDayKey('mon')}
          />
        ) : (
          <View style={styles.cardsList}>
            {filteredClasses.map((item) => (
              <ScheduleCard
                key={item.id}
                item={item}
                onPress={(course) => setSelectedClass(course)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Modal chi tiết lịch học */}
      <ScheduleDetailModal
        item={selectedClass}
        day={selectedDay}
        visible={Boolean(selectedClass)}
        onClose={() => setSelectedClass(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
    gap: 14,
  },
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.ink,
  },
  listSub: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterPillActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  cardsList: {
    gap: 11,
  },
});
