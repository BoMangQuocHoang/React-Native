import React, { useMemo, useState } from 'react';
import {
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from './Header';
import StatCard from './StatCard';
import CourseCard from './CourseCard';
import BottomMenu from './BottomMenu';
import CourseDetailModal from './CourseDetailModal';
import {
  COURSES,
  STUDENT_INFO,
  TODAY_TASKS,
  getCourseProgress,
} from '../data/courses';
import { COLORS, SHADOWS } from '../styles/theme';

const STATUS_FILTERS = ['Tất cả', 'Đang học', 'Sắp thi', 'Hoàn thành'];

const Home = () => {
  const [courses, setCourses] = useState(COURSES);
  const [activeTab, setActiveTab] = useState('home');
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [notifVisible, setNotifVisible] = useState(false);

  // Tính thống kê tự động từ danh sách môn học
  const summary = useMemo(() => {
    let totalLessons = 0;
    let doneLessons = 0;
    let totalCredits = 0;
    let activeCount = 0;
    let examCount = 0;

    courses.forEach((c) => {
      const p = getCourseProgress(c);
      totalLessons += p.total;
      doneLessons += p.done;
      totalCredits += c.credits;
      if (c.status === 'Đang học') activeCount += 1;
      if (c.status === 'Sắp thi') examCount += 1;
    });

    const overallPercent =
      totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

    return {
      totalLessons,
      doneLessons,
      overallPercent,
      totalCredits,
      activeCount,
      examCount,
    };
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const kw = searchText.trim().toLowerCase();
    return courses.filter((c) => {
      const matchStatus =
        statusFilter === 'Tất cả' || c.status === statusFilter;
      const matchKw =
        !kw ||
        c.title.toLowerCase().includes(kw) ||
        c.code.toLowerCase().includes(kw) ||
        c.instructor.toLowerCase().includes(kw);
      return matchStatus && matchKw;
    });
  }, [courses, searchText, statusFilter]);

  const selectedCourse = useMemo(
    () => courses.find((c) => c.id === selectedCourseId) || null,
    [courses, selectedCourseId]
  );

  const handleToggleLesson = (courseId, lessonId) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        const nextLessons = course.lessons.map((l) =>
          l.id === lessonId ? { ...l, done: !l.done } : l
        );
        const allDone = nextLessons.every((l) => l.done);
        return {
          ...course,
          lessons: nextLessons,
          status: allDone
            ? 'Hoàn thành'
            : course.status === 'Hoàn thành'
              ? 'Đang học'
              : course.status,
        };
      })
    );
  };

  const renderCourseListSection = () => (
    <View style={styles.sectionBlock}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Danh sách môn học</Text>
        <Text style={styles.sectionCount}>
          {filteredCourses.length} môn · {summary.totalCredits} tín chỉ
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {STATUS_FILTERS.map((item) => {
          const active = statusFilter === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.filterChip, active && styles.filterChipActive]}
              onPress={() => setStatusFilter(item)}
            >
              <Text
                style={[styles.filterText, active && styles.filterTextActive]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {filteredCourses.length === 0 ? (
        <View style={[styles.emptyCard, SHADOWS.card]}>
          <Text style={styles.emptyText}>
            Không tìm thấy môn học phù hợp với từ khóa "{searchText}".
          </Text>
        </View>
      ) : (
        filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onPress={(c) => setSelectedCourseId(c.id)}
          />
        ))
      )}
    </View>
  );

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />

      {activeTab === 'home' && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Header
            student={STUDENT_INFO}
            searchText={searchText}
            onChangeSearch={setSearchText}
            notificationCount={TODAY_TASKS.length}
            onPressNotification={() => setNotifVisible(true)}
          />

          {/* Bento Grid Thống kê khóa học (StatCard) */}
          <View style={styles.sectionBlock}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Thống kê học tập</Text>
              <Text style={styles.sectionSub}>Cập nhật trực tiếp</Text>
            </View>

            <View style={styles.statRow}>
              <StatCard
                featured
                icon="🎯"
                label="Tiến độ học kỳ"
                value={`${summary.overallPercent}%`}
                subtext={`${summary.doneLessons}/${summary.totalLessons} bài hoàn thành`}
                badgeText="Mục tiêu"
                progress={summary.overallPercent}
              />
              <StatCard
                icon="🔥"
                label="Chuỗi học tập"
                value={`${STUDENT_INFO.streakDays} ngày`}
                subtext="Duy trì đều mỗi ngày"
                badgeText="Kỷ lục"
                accentColor={COLORS.amber}
                softBg={COLORS.amberSoft}
                progress={82}
              />
            </View>

            <View style={[styles.statRow, { marginTop: 10 }]}>
              <StatCard
                icon="📚"
                label="Môn đang học"
                value={`${summary.activeCount} môn`}
                subtext={`Tổng ${courses.length} môn (${summary.totalCredits} TC)`}
                accentColor={COLORS.indigo}
                softBg={COLORS.indigoSoft}
              />
              <StatCard
                icon="📝"
                label="Lịch kiểm tra"
                value={`${summary.examCount} môn`}
                subtext="Ôn tập cuối kỳ"
                badgeText="Sắp tới"
                accentColor={COLORS.rose}
                softBg={COLORS.roseSoft}
              />
            </View>
          </View>

          {/* Nhắc việc học hôm nay */}
          <View style={styles.sectionBlock}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Lịch nhắc hôm nay</Text>
              <TouchableOpacity onPress={() => setActiveTab('schedule')}>
                <Text style={styles.linkText}>Xem cả tuần ›</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.taskRow}
            >
              {TODAY_TASKS.map((task) => (
                <View
                  key={task.id}
                  style={[
                    styles.taskCard,
                    SHADOWS.card,
                    task.urgent && styles.taskCardUrgent,
                  ]}
                >
                  <View style={styles.taskTop}>
                    <Text style={styles.taskTime}>⏰ {task.time}</Text>
                    <Text style={styles.taskRoom}>{task.room}</Text>
                  </View>
                  <Text style={styles.taskCourse}>{task.course}</Text>
                  <Text style={styles.taskTopic} numberOfLines={2}>
                    {task.topic}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {renderCourseListSection()}
        </ScrollView>
      )}

      {activeTab === 'courses' && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, { paddingTop: 46 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.tabBanner}>
            <Text style={styles.tabBannerTag}>KHO MÔN HỌC</Text>
            <Text style={styles.tabBannerTitle}>
              Tất cả khóa học học kỳ 2
            </Text>
            <Text style={styles.tabBannerSub}>
              Chạm vào từng môn để đánh dấu hoàn thành bài học.
            </Text>
          </View>
          {renderCourseListSection()}
        </ScrollView>
      )}

      {activeTab === 'schedule' && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, { paddingTop: 46 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.tabBanner}>
            <Text style={styles.tabBannerTag}>THỜI KHÓA BIỂU</Text>
            <Text style={styles.tabBannerTitle}>Lịch học trong tuần</Text>
            <Text style={styles.tabBannerSub}>
              Lớp {STUDENT_INFO.className} · {STUDENT_INFO.semester}
            </Text>
          </View>
          <View style={styles.sectionBlock}>
            {courses.map((c) => (
              <View key={c.id} style={[styles.scheduleRow, SHADOWS.card]}>
                <View
                  style={[
                    styles.scheduleIcon,
                    { backgroundColor: c.softBg },
                  ]}
                >
                  <Text style={{ fontSize: 18 }}>{c.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.scheduleCourse}>{c.title}</Text>
                  <Text style={styles.scheduleTime}>{c.schedule}</Text>
                  <Text style={styles.scheduleRoom}>
                    {c.room} · {c.instructor}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      )}

      {activeTab === 'profile' && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, { paddingTop: 46 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.sectionBlock}>
            <View style={[styles.idCard, SHADOWS.hero]}>
              <Text style={styles.idBadge}>THẺ SINH VIÊN ĐIỆN TỬ</Text>
              <View style={styles.idTop}>
                <View style={styles.idAvatar}>
                  <Text style={styles.idAvatarText}>
                    {STUDENT_INFO.initials}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.idName}>{STUDENT_INFO.fullName}</Text>
                  <Text style={styles.idSub}>
                    MSSV: {STUDENT_INFO.studentId}
                  </Text>
                  <Text style={styles.idSub}>
                    Lớp: {STUDENT_INFO.className}
                  </Text>
                </View>
              </View>

              <View style={styles.idGrid}>
                <View style={styles.idCell}>
                  <Text style={styles.idCellLabel}>Chuyên ngành</Text>
                  <Text style={styles.idCellVal}>{STUDENT_INFO.major}</Text>
                </View>
                <View style={styles.idCell}>
                  <Text style={styles.idCellLabel}>GPA hiện tại</Text>
                  <Text style={styles.idCellVal}>{STUDENT_INFO.gpa} / 4.0</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      )}

      {/* Thanh menu giả lập cố định ở cuối màn hình */}
      <BottomMenu
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        courseCount={courses.length}
      />

      <CourseDetailModal
        visible={Boolean(selectedCourse)}
        course={selectedCourse}
        onClose={() => setSelectedCourseId(null)}
        onToggleLesson={handleToggleLesson}
      />

      <Modal
        visible={notifVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setNotifVisible(false)}
      >
        <View style={styles.notifOverlay}>
          <View style={[styles.notifCard, SHADOWS.floatingBar]}>
            <Text style={styles.notifTitle}>🔔 Thông báo học tập</Text>
            {TODAY_TASKS.map((t) => (
              <View key={t.id} style={styles.notifItem}>
                <Text style={styles.notifCourse}>
                  {t.time} · {t.course}
                </Text>
                <Text style={styles.notifTopic}>{t.topic}</Text>
              </View>
            ))}
            <TouchableOpacity
              style={styles.notifCloseBtn}
              onPress={() => setNotifVisible(false)}
            >
              <Text style={styles.notifCloseText}>Đã hiểu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  sectionBlock: {
    paddingHorizontal: 16,
    marginTop: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    color: COLORS.ink,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: -0.2,
  },
  sectionSub: {
    color: COLORS.inkMuted,
    fontSize: 11.5,
    fontWeight: '700',
  },
  sectionCount: {
    color: COLORS.emeraldDark,
    fontSize: 12,
    fontWeight: '800',
  },
  linkText: {
    color: COLORS.emeraldDark,
    fontSize: 12.5,
    fontWeight: '800',
  },
  statRow: {
    flexDirection: 'row',
    gap: 10,
  },
  taskRow: {
    gap: 10,
    paddingBottom: 4,
  },
  taskCard: {
    width: 248,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  taskCardUrgent: {
    borderColor: COLORS.emeraldDark,
    backgroundColor: '#F1F8F5',
  },
  taskTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  taskTime: {
    color: COLORS.emeraldDark,
    fontSize: 11.5,
    fontWeight: '800',
  },
  taskRoom: {
    color: COLORS.inkMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  taskCourse: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: '900',
  },
  taskTopic: {
    color: COLORS.inkSecondary,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3,
  },
  filterRow: {
    gap: 8,
    marginBottom: 12,
  },
  filterChip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  filterChipActive: {
    backgroundColor: COLORS.emeraldDark,
    borderColor: COLORS.emeraldDark,
  },
  filterText: {
    color: COLORS.inkSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  filterTextActive: {
    color: COLORS.limeAccent,
    fontWeight: '800',
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.inkMuted,
    fontSize: 13.5,
    textAlign: 'center',
  },
  tabBanner: {
    paddingHorizontal: 16,
  },
  tabBannerTag: {
    color: COLORS.emeraldDark,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  tabBannerTitle: {
    color: COLORS.ink,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 4,
  },
  tabBannerSub: {
    color: COLORS.inkSecondary,
    fontSize: 13,
    marginTop: 3,
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  scheduleIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scheduleCourse: {
    color: COLORS.ink,
    fontSize: 14.5,
    fontWeight: '900',
  },
  scheduleTime: {
    color: COLORS.emeraldDark,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 2,
  },
  scheduleRoom: {
    color: COLORS.inkMuted,
    fontSize: 11.5,
    marginTop: 2,
  },
  idCard: {
    backgroundColor: COLORS.emeraldDark,
    borderRadius: 24,
    padding: 20,
  },
  idBadge: {
    color: COLORS.limeAccent,
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 14,
  },
  idTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  idAvatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: COLORS.emeraldMid,
    borderWidth: 2,
    borderColor: COLORS.limeAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  idAvatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  idName: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },
  idSub: {
    color: '#CBE3D9',
    fontSize: 12.5,
    fontWeight: '600',
    marginTop: 3,
  },
  idGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  idCell: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 14,
    padding: 12,
  },
  idCellLabel: {
    color: '#A7C7BA',
    fontSize: 10.5,
    fontWeight: '700',
  },
  idCellVal: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
    marginTop: 3,
  },
  notifOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 30, 26, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  notifCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  notifTitle: {
    color: COLORS.ink,
    fontSize: 16.5,
    fontWeight: '900',
    marginBottom: 12,
  },
  notifItem: {
    backgroundColor: COLORS.canvas,
    borderRadius: 12,
    padding: 11,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  notifCourse: {
    color: COLORS.emeraldDark,
    fontSize: 12,
    fontWeight: '800',
  },
  notifTopic: {
    color: COLORS.inkSecondary,
    fontSize: 12.5,
    marginTop: 2,
  },
  notifCloseBtn: {
    marginTop: 6,
    backgroundColor: COLORS.emeraldDark,
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },
  notifCloseText: {
    color: COLORS.limeAccent,
    fontSize: 13.5,
    fontWeight: '900',
  },
});
