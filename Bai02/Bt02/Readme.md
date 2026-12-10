# BÀI TẬP 2: THIẾT KẾ TRANG CHỦ ỨNG DỤNG HỌC TẬP — `LearningApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `LearningApp`
- **Link ứng dụng Expo (`LearningApp`):** https://snack.expo.dev/@quochoang/learningapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt02`

---

## 1. Ý tưởng thiết kế & Tổng quan giao diện `LearningApp`

Khác biệt hoàn toàn với các ứng dụng nền tối trước đây, **`LearningApp`** được thiết kế theo phong cách **Luxury Editorial Daylight** (nền giấy ngà `#F6F4EE`, xanh ngọc đậm `#0D3B2E`, điểm nhấn xanh chanh `#C8F169` và thẻ trắng đổ bóng `SHADOWS.card`), giúp đọc nội dung học tập rõ nét, sang trọng và dễ tập trung.

Trang **`Home`** kết hợp đầy đủ **4 thành phần bắt buộc** (`Header`, `StatCard`, `CourseCard`, `BottomMenu`) cùng các tiện ích tương tác trực tiếp:
- Lời chào tự động theo giờ (`Chào buổi sáng / chiều / tối`) và thông tin sinh viên đầy đủ (`MSSV`, `Lớp`, `GPA`, `Xếp loại`).
- **Bento Grid Thống kê khóa học (`StatCard`)** với thanh tiến độ `Animated` tự động cập nhật theo bài học đã hoàn thành.
- **Danh sách môn học (`CourseCard`)** hỗ trợ tìm kiếm, lọc theo trạng thái (`Đang học`, `Sắp thi`, `Hoàn thành`) và chạm vào từng môn để mở `CourseDetailModal` đánh dấu hoàn thành bài học.
- **Thanh menu giả lập (`BottomMenu`)** dạng **Floating Capsule Dock** chuyển đổi qua 4 màn hình: *Trang chủ*, *Môn học*, *Lịch học*, *Hồ sơ (Thẻ sinh viên điện tử)*.

![Tổng quan giao diện Trang chủ LearningApp](./images/01_tong_quan_learningapp.png)

---

## 2. Các dòng code & Hình ảnh thay đổi giao diện từng Component

### 2.1. Hệ thống màu sắc & Đổ bóng tập trung ([styles/theme.js](./styles/theme.js))

Thay vì viết rời rạc trong từng file, toàn bộ bảng màu và bóng đổ (`Drop Shadow` + `elevation`) được tổ chức tại [styles/theme.js](./styles/theme.js):

```js
// styles/theme.js
export const COLORS = {
  canvas: '#F6F4EE',
  surface: '#FFFFFF',
  surfaceMuted: '#EFECE3',
  border: '#E5E0D5',
  emeraldDark: '#0D3B2E',
  emeraldMid: '#145341',
  emeraldSoft: '#E3F1EB',
  limeAccent: '#C8F169',
  ink: '#0F1E1A',
  inkSecondary: '#475952',
  inkMuted: '#7B8B84',
};

export const SHADOWS = {
  card: {
    shadowColor: '#122620',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  hero: {
    shadowColor: '#0D3B2E',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 20,
    elevation: 8,
  },
};
```

---

### 2.2. Component `Header` & `StatCard` ([Header.js](./components/Header.js), [StatCard.js](./components/StatCard.js))

- **Nâng cấp trong [components/Header.js](./components/Header.js):**
  - Bổ sung thanh thương hiệu + nút thông báo có badge đếm (`bellBadge`), thẻ Hero màu `#0D3B2E` kèm vòng tròn trang trí (`decorRingLarge`, `decorRingSmall`), avatar `QH` có chấm xanh `onlineDot`, lời chào động theo giờ `getGreetingByHour()`, thanh chỉ số `MSSV / GPA / Xếp loại` và ô tìm kiếm môn học:

```jsx
// components/Header.js
<View style={[styles.heroCard, SHADOWS.hero]}>
  <View style={styles.decorRingLarge} />
  <View style={styles.decorRingSmall} />

  <View style={styles.heroTop}>
    <View style={styles.avatarWrap}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{student.initials}</Text>
      </View>
      <View style={styles.onlineDot} />
    </View>

    <View style={styles.studentTextCol}>
      <View style={styles.greetingPill}>
        <Text style={styles.greetingText}>👋 {greeting}</Text>
      </View>
      <Text style={styles.studentName}>{student.fullName}</Text>
      <Text style={styles.studentSub}>
        {student.major} · Lớp {student.className}
      </Text>
    </View>
  </View>
</View>
```

- **Nâng cấp trong [components/StatCard.js](./components/StatCard.js):**
  - Hỗ trợ chế độ thẻ nổi bật (`featured` nền `#0D3B2E`, chữ trắng) và thẻ thường nền `#FFFFFF`, tích hợp thanh tiến độ mượt bằng **`Animated.timing`**:

```jsx
// components/StatCard.js
useEffect(() => {
  if (typeof progress !== 'number') return;
  Animated.timing(animWidth, {
    toValue: Math.max(0, Math.min(100, progress)),
    duration: 550,
    useNativeDriver: false,
  }).start();
}, [progress, animWidth]);

<Animated.View
  style={[
    styles.fill,
    {
      backgroundColor: featured ? COLORS.limeAccent : accentColor,
      width: animWidth.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
      }),
    },
  ]}
/>
```

![Nâng cấp Component Header và Bento StatCard](./images/02_header_statcard.png)

---

### 2.3. Component `CourseCard` & Tương tác tiến độ ([CourseCard.js](./components/CourseCard.js), [CourseDetailModal.js](./components/CourseDetailModal.js))

- **Trong [components/CourseCard.js](./components/CourseCard.js):** Nâng cấp thẻ phẳng thành thẻ có dải màu nhận diện bên trái (`accentStrip`), badge mã môn (`MOB-202`), số tín chỉ (`3 TC`), huy hiệu trạng thái (`Đang học`, `Sắp thi`, `Hoàn thành`) và thanh tiến độ bài học:

```jsx
// components/CourseCard.js
<TouchableOpacity
  style={[styles.card, SHADOWS.card]}
  activeOpacity={0.86}
  onPress={() => onPress(course)}
>
  <View style={[styles.accentStrip, { backgroundColor: course.accentColor }]} />
  <View style={styles.content}>
    <View style={styles.topRow}>
      <View style={styles.leftMeta}>
        <View style={[styles.iconBox, { backgroundColor: course.softBg }]}>
          <Text style={styles.icon}>{course.icon}</Text>
        </View>
        <View style={styles.codePill}>
          <Text style={[styles.codeText, { color: course.accentColor }]}>
            {course.code}
          </Text>
        </View>
        <Text style={styles.creditText}>{course.credits} TC</Text>
      </View>
      <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
        <Text style={[styles.statusText, { color: statusStyle.text }]}>
          {course.status}
        </Text>
      </View>
    </View>
    {/* Tên môn, giảng viên & thanh % tiến độ */}
  </View>
</TouchableOpacity>
```

- **Trong [components/CourseDetailModal.js](./components/CourseDetailModal.js):** Chạm vào từng bài học sẽ gọi `onToggleLesson(course.id, lesson.id)` để tính lại phần trăm hoàn thành môn học và cập nhật ngay lên thẻ `StatCard` ở trang `Home`.

![Nâng cấp Component CourseCard và Modal đánh dấu bài học](./images/03_coursecard_detail.png)

---

### 2.4. Component `BottomMenu` & Kết hợp trong `Home` ([BottomMenu.js](./components/BottomMenu.js), [Home.js](./components/Home.js))

- **Trong [components/BottomMenu.js](./components/BottomMenu.js):** Thiết kế thanh menu giả lập dạng **Floating Capsule Dock** bo tròn (`borderRadius: 26`), nền `#0D3B2E`, nút đang chọn nổi bật bằng `#C8F169` cùng huy hiệu đếm số môn học (`countDot`):

```jsx
// components/BottomMenu.js
<View style={styles.outer}>
  <View style={[styles.dock, SHADOWS.floatingBar]}>
    {MENU_ITEMS.map((item) => {
      const active = activeTab === item.id;
      return (
        <TouchableOpacity
          key={item.id}
          style={[styles.tabBtn, active && styles.tabBtnActive]}
          onPress={() => onSelectTab(item.id)}
        >
          <View style={styles.iconRow}>
            <Text style={styles.icon}>{item.icon}</Text>
            {item.id === 'courses' && courseCount > 0 && !active && (
              <View style={styles.countDot}>
                <Text style={styles.countText}>{courseCount}</Text>
              </View>
            )}
          </View>
          <Text style={[styles.label, active && styles.labelActive]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      );
    })}
  </View>
</View>
```

- **Trong [components/Home.js](./components/Home.js):** Kết hợp hoàn chỉnh `Header`, 4 thẻ `StatCard` bố cục Bento 2×2, thanh nhắc việc `TODAY_TASKS`, danh sách `CourseCard` có bộ lọc trạng thái và `BottomMenu` cố định cuối màn hình.

![Chi tiết Component BottomMenu và các màn hình chuyển tab](./images/04_bottommenu_tabs.png)

---

## 3. Cấu trúc thư mục `Bt02`

```text
React-Native/
└── Bai02/
    └── Bt02/
        ├── App.js                        # Kết xuất component Home
        ├── Readme.md                     # Tài liệu mô tả thiết kế LearningApp
        ├── styles/
        │   └── theme.js                  # Hệ thống màu Luxury Editorial & SHADOWS
        ├── data/
        │   └── courses.js                # Thông tin SV, môn học, bài học & lịch nhắc
        ├── components/
        │   ├── Header.js                 # Lời chào theo giờ, thẻ SV, tìm kiếm & thông báo
        │   ├── StatCard.js               # Thẻ thống kê Bento + thanh tiến độ Animated
        │   ├── CourseCard.js             # Thẻ môn học có dải màu, tín chỉ & tiến độ
        │   ├── BottomMenu.js             # Thanh menu giả lập dạng Floating Capsule Dock
        │   ├── CourseDetailModal.js      # Modal xem & đánh dấu hoàn thành bài học
        │   └── Home.js                   # Trang chủ kết hợp toàn bộ component & 4 tab
        └── images/                       # Hình ảnh so sánh và chi tiết các component
            ├── 01_tong_quan_learningapp.png
            ├── 02_header_statcard.png
            ├── 03_coursecard_detail.png
            └── 04_bottommenu_tabs.png
```

---

## 4. Hướng dẫn chạy `LearningApp` trên Expo Snack

1. Mở https://snack.expo.dev/ (tài khoản `@quochoang`), tạo Snack mới đặt tên **`LearningApp`**, chọn SDK **`v58.0.0`**.
2. Đưa các thư mục `styles/`, `data/`, `components/` và file `App.js` từ `Bai02/Bt02/` vào cột `Project` của Snack.
3. Bấm **Save** và quét mã QR bằng **Expo Go** để trải nghiệm giao diện trang chủ, đánh dấu bài học trực tiếp và chuyển tab qua `BottomMenu`.
