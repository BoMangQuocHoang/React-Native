# BÀI TẬP 6: ỨNG DỤNG QUẢN LÝ THỜI KHÓA BIỂU CÁ NHÂN — `ScheduleApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `ScheduleApp`
- **Link ứng dụng Expo (`ScheduleApp`):** https://snack.expo.dev/@quochoang/scheduleapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt06`

---

## 1. Tổng quan ứng dụng `ScheduleApp`

**`ScheduleApp`** là ứng dụng quản lý thời khóa biểu cá nhân theo tuần dành cho sinh viên, được thiết kế theo phong cách **Editorial Daylight Campus** (nền sáng `#F5F7FB`, thẻ trắng bo góc đổ bóng `SHADOWS`, kết hợp ảnh chụp khuôn viên, phòng Lab và góc nghỉ cuối tuần chân thực).

Ứng dụng đáp ứng đầy đủ **toàn bộ yêu cầu thực hành**:
- **Header thông tin ứng dụng & sinh viên ([components/Header.js](./components/Header.js)):** Hiển thị tên ứng dụng `SCHEDULEAPP`, tên sinh viên **Bo Mang Quốc Hoàng**, mã sinh viên `CD-CNTT18B13`, lớp `CĐ-CNTT18B` trên nền ảnh khuôn viên đại học chân thực.
- **Thanh 7 ngày trong tuần theo hàng ngang ([components/WeekDayBar.js](./components/WeekDayBar.js)):** Hiển thị trọn vẹn `T2` → `CN` trên 1 hàng ngang kèm ngày tháng và huy hiệu đếm số buổi học từng ngày.
- **Hiển thị đầy đủ 5 lịch học mặc định vào Thứ 2 & 15 buổi học cả tuần ([data/schedule.js](./data/schedule.js), [components/ScheduleCard.js](./components/ScheduleCard.js)):** Mỗi lịch học có đủ **tên môn, phòng học, giờ học, giảng viên** và sử dụng **6 tông màu riêng biệt** (`Indigo`, `Teal`, `Amber`, `Rose`, `Emerald`, `Violet`) để phân biệt trực quan từng môn.
- **Cập nhật lịch học tương ứng khi nhấn chọn ngày & Bộ lọc hình thức ([App.js](./App.js)):** Chạm vào từng ngày sẽ cập nhật ngay danh sách môn học và thông số tổng quan trên Header; hỗ trợ lọc nhanh *Tất cả / Lý thuyết / Thực hành* và chạm thẻ để xem chi tiết ([components/ScheduleDetailModal.js](./components/ScheduleDetailModal.js)).
- **Thông báo khi ngày được chọn không có lịch học ([components/EmptySchedule.js](./components/EmptySchedule.js)):** Khi chọn **Thứ 7** hoặc **Chủ nhật**, hiển thị thẻ thông báo có hiệu ứng `Animated` trượt lên mượt mà kèm ảnh thư giãn cuối tuần và nút quay lại lịch Thứ 2.

![Tổng quan giao diện ScheduleApp và thay đổi lịch học theo ngày](./images/01_tong_quan_scheduleapp.png)

---

## 2. Chi tiết các dòng code & Hình ảnh thay đổi giao diện từng Component

### 2.1. Hệ thống màu sắc phân biệt môn học & Dữ liệu lịch tuần ([styles/theme.js](./styles/theme.js), [data/schedule.js](./data/schedule.js))

Bảng màu phân biệt từng môn học được tổ chức tập trung tại `COLORS.subjects` trong [styles/theme.js](./styles/theme.js), mỗi môn gồm 3 sắc độ đồng bộ (`accent`, `softBg`, `border`):

```js
// styles/theme.js
export const COLORS = {
  canvas: '#F5F7FB',
  surface: '#FFFFFF',
  surfaceMuted: '#EBEEF5',
  border: '#DDE3EE',
  navy: '#0F172A',
  ink: '#0F172A',
  inkSecondary: '#475569',
  inkMuted: '#64748B',
  subjects: {
    indigo: { accent: '#4F46E5', softBg: '#EEF2FF', border: '#C7D2FE' },
    teal: { accent: '#0D9488', softBg: '#CCFBF1', border: '#99F6E4' },
    amber: { accent: '#D97706', softBg: '#FEF3C7', border: '#FDE68A' },
    rose: { accent: '#E11D48', softBg: '#FFE4E6', border: '#FECDD3' },
    emerald: { accent: '#059669', softBg: '#D1FAE5', border: '#A7F3D0' },
    violet: { accent: '#7C3AED', softBg: '#EDE9FE', border: '#DDD6FE' },
  },
};
```

Trong [data/schedule.js](./data/schedule.js), `WEEK_DAYS` chứa đủ 7 ngày trong tuần (`mon` → `sun`) và `SCHEDULE_BY_DAY` lưu lịch học từng ngày (riêng **Thứ 2** có **5 buổi học** sáng – chiều – tối, **Thứ 7** và **Chủ nhật** là mảng rỗng `[]` để hiển thị trạng thái nghỉ).

---

### 2.2. Component `Header` & Thanh 7 ngày `WeekDayBar` ([Header.js](./components/Header.js), [WeekDayBar.js](./components/WeekDayBar.js))

- **Trong [components/Header.js](./components/Header.js):** Sử dụng ảnh nền khuôn viên [campus_header.jpg](./assets/campus_header.jpg) phủ lớp scrim tối `rgba(15, 23, 42, 0.78)`, hiển thị tên ứng dụng `SCHEDULEAPP`, tên sinh viên `Bo Mang Quốc Hoàng`, `MSSV: CD-CNTT18B13` và thanh tóm tắt tự động cập nhật theo ngày được chọn:

```jsx
// components/Header.js
<View style={[styles.heroCard, SHADOWS.hero]}>
  <Image source={CAMPUS_PHOTO} style={styles.bgPhoto} resizeMode="cover" />
  <View style={styles.scrim} />

  <View style={styles.topRow}>
    <View style={styles.appBadge}>
      <Text style={styles.appBadgeText}>📅 {student.appName.toUpperCase()}</Text>
    </View>
    <View style={styles.classBadge}>
      <Text style={styles.classBadgeText}>{student.className}</Text>
    </View>
  </View>

  <View style={styles.mainRow}>
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>{student.initials}</Text>
    </View>
    <View style={styles.infoCol}>
      <Text style={styles.appSub}>{student.appSubtitle}</Text>
      <Text style={styles.studentName}>{student.fullName}</Text>
      <Text style={styles.studentMeta}>
        MSSV: {student.studentId} · {student.major}
      </Text>
    </View>
  </View>
</View>
```

- **Trong [components/WeekDayBar.js](./components/WeekDayBar.js):** Bố cục Flexbox hàng ngang (`flexDirection: 'row'`) chia đều 7 ngày `T2` → `CN`; ngày đang chọn được tô nền `COLORS.navy` (`#0F172A`), nâng nhẹ `translateY: -2` và đổi màu badge đếm số buổi học:

```jsx
// components/WeekDayBar.js
<View style={styles.daysRow}>
  {days.map((day) => {
    const isActive = day.key === selectedDayKey;
    const count = (scheduleByDay[day.key] || []).length;
    const isOff = count === 0;

    return (
      <TouchableOpacity
        key={day.key}
        onPress={() => onSelectDay(day.key)}
        style={[
          styles.dayChip,
          SHADOWS.card,
          isActive && styles.dayChipActive,
          isOff && !isActive && styles.dayChipOff,
        ]}
      >
        <Text style={[styles.shortLabel, isActive && styles.textActiveMuted]}>
          {day.shortLabel}
        </Text>
        <Text style={[styles.dateNum, isActive && styles.textActiveWhite]}>
          {day.dateNum}
        </Text>
        <View style={[styles.countPill, isActive ? styles.countPillActive : isOff ? styles.countPillOff : styles.countPillHas]}>
          <Text style={styles.countText}>{count > 0 ? `${count}` : 'Nghỉ'}</Text>
        </View>
      </TouchableOpacity>
    );
  })}
</View>
```

![Chi tiết Header và thanh 7 ngày WeekDayBar qua các trạng thái chọn ngày](./images/02_header_weekdaybar.png)

---

### 2.3. Component `ScheduleCard` & `ScheduleDetailModal` ([ScheduleCard.js](./components/ScheduleCard.js), [ScheduleDetailModal.js](./components/ScheduleDetailModal.js))

- **Trong [components/ScheduleCard.js](./components/ScheduleCard.js):** Thiết kế thẻ ngang gồm 3 phần rõ nét: dải màu nhận diện môn học (`width: 6`), cột thời gian bên trái (`timeStart` – `timeEnd` + nhãn *Buổi sáng / chiều / tối*), và cột nội dung hiển thị đầy đủ **tên môn, mã môn, hình thức, phòng học, giờ học và giảng viên**:

```jsx
// components/ScheduleCard.js
<TouchableOpacity
  activeOpacity={0.86}
  onPress={() => onPress && onPress(item)}
  style={[styles.card, SHADOWS.card, { borderColor: item.borderColor || COLORS.border }]}
>
  <View style={[styles.colorBar, { backgroundColor: item.color }]} />

  <View style={styles.timeCol}>
    <Text style={[styles.timeStart, { color: item.color }]}>{item.timeStart}</Text>
    <View style={styles.timeLine} />
    <Text style={styles.timeEnd}>{item.timeEnd}</Text>
    <View style={[styles.periodPill, { backgroundColor: item.softBg }]}>
      <Text style={[styles.periodText, { color: item.color }]}>{item.period}</Text>
    </View>
  </View>

  <View style={styles.body}>
    <Text style={styles.subjectName}>{item.subject}</Text>
    <View style={styles.infoList}>
      <Text style={styles.infoText}>🏫 {item.room} · {item.building}</Text>
      <Text style={styles.infoText}>🕒 Giờ học: {item.timeStart} – {item.timeEnd} ({item.credits} TC)</Text>
      <Text style={styles.infoText}>👨‍🏫 {item.lecturer}</Text>
    </View>
  </View>
</TouchableOpacity>
```

- **Trong [components/ScheduleDetailModal.js](./components/ScheduleDetailModal.js):** Khi chạm vào bất kỳ thẻ môn học nào sẽ mở Modal chi tiết hiển thị ảnh phòng Lab/giảng đường thực tế ([lab_coding.jpg](./assets/lab_coding.jpg) / [campus_header.jpg](./assets/campus_header.jpg)), thông tin phòng học, thời gian, giảng viên và nội dung cần chuẩn bị.

![Phân biệt màu sắc môn học trong ScheduleCard và Modal chi tiết buổi học](./images/03_schedulecard_colors_modal.png)

---

### 2.4. Component `EmptySchedule` — Thông báo khi ngày không có lịch học ([components/EmptySchedule.js](./components/EmptySchedule.js))

Khi người dùng chọn **Thứ 7 (`sat`)** hoặc **Chủ nhật (`sun`)**, `dayClasses.length === 0`, ứng dụng render `EmptySchedule` với hiệu ứng **`Animated.parallel`** (`opacity: 0 → 1` và trượt lên `translateY: 18 → 0`), kèm ảnh thư giãn cuối tuần [weekend_empty.jpg](./assets/weekend_empty.jpg) và nút điều hướng quay lại lịch Thứ 2:

```jsx
// components/EmptySchedule.js
useEffect(() => {
  fadeAnim.setValue(0);
  slideAnim.setValue(18);
  Animated.parallel([
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 320,
      useNativeDriver: true,
    }),
    Animated.spring(slideAnim, {
      toValue: 0,
      friction: 7,
      useNativeDriver: true,
    }),
  ]).start();
}, [day.key, fadeAnim, slideAnim]);

// App.js — Điều kiện hiển thị danh sách hoặc thông báo trống lịch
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
```

![Giao diện thông báo EmptySchedule khi chọn Thứ 7 và Chủ nhật](./images/04_empty_schedule_notice.png)

---

## 3. Cấu trúc thư mục `Bt06`

```text
React-Native/
└── Bai02/
    └── Bt06/
        ├── App.js                            # Điều phối đổi ngày, lọc môn & hiển thị lịch
        ├── README.md                         # Tài liệu mô tả thiết kế ScheduleApp
        ├── assets/                           # 3 ảnh chụp thực tế sắc nét (JPG)
        │   ├── campus_header.jpg             # Ảnh nền khuôn viên thư viện đại học
        │   ├── lab_coding.jpg                # Ảnh bàn thực hành lập trình React Native
        │   └── weekend_empty.jpg             # Ảnh thư giãn cuối tuần khi trống lịch
        ├── data/
        │   └── schedule.js                   # Thông tin SV, 7 ngày & 15 lịch học trong tuần
        ├── styles/
        │   └── theme.js                      # Bảng màu phân biệt 6 môn học & SHADOWS
        ├── components/
        │   ├── Header.js                     # Header tên ứng dụng, tên SV & thống kê ngày
        │   ├── WeekDayBar.js                 # Thanh 7 ngày trong tuần theo hàng ngang
        │   ├── ScheduleCard.js               # Thẻ môn học (tên, phòng, giờ, GV & màu sắc)
        │   ├── EmptySchedule.js              # Thông báo Animated khi ngày không có lịch học
        │   └── ScheduleDetailModal.js        # Modal chi tiết buổi học kèm ảnh thực tế
        └── images/                           # 4 ảnh minh họa chi tiết từng component
            ├── 01_tong_quan_scheduleapp.png
            ├── 02_header_weekdaybar.png
            ├── 03_schedulecard_colors_modal.png
            └── 04_empty_schedule_notice.png
```

---

## 4. Hướng dẫn chạy `ScheduleApp`

1. Truy cập liên kết Expo Snack: https://snack.expo.dev/@quochoang/scheduleapp
2. Màn hình mặc định ở **Thứ 2** hiển thị ngay **5 lịch học** với 5 màu sắc riêng biệt.
3. Chạm vào các ngày **T3, T4, T5, T6** trên thanh 7 ngày để xem danh sách môn học cập nhật tương ứng; chạm **T7** hoặc **CN** để kiểm tra thông báo *Không có lịch học*; chạm vào bất kỳ thẻ môn học nào để mở modal chi tiết.
