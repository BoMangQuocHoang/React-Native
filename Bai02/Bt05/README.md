# BÀI TẬP 5: THIẾT KẾ GIAO DIỆN CÓ HIỆU ỨNG ĐỘNG — `AnimateApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `AnimateApp`
- **Link ứng dụng Expo (`AnimateApp`):** https://snack.expo.dev/@quochoang/animateapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt05`

---

## 1. Tổng quan ứng dụng theo dõi mục tiêu `AnimateApp` (PulseGoal)

**PulseGoal (`AnimateApp`)** là ứng dụng theo dõi mục tiêu **học tập và rèn luyện hằng ngày**, được xây dựng theo phong cách **Nordic Vitality Daylight** (nền sáng `#F4F6FA`, thẻ trắng bo góc đổ bóng mềm `SHADOWS`, kết hợp ảnh chụp thực tế sắc nét cho từng mục tiêu) và tích hợp đầy đủ hệ thống hiệu ứng chuyển động mượt mà bằng **`Animated` API** của React Native.

Ứng dụng tách biệt rõ ràng **3 component chuyên biệt** theo đúng yêu cầu:
1. **`ProgressCard` ([components/ProgressCard.js](./components/ProgressCard.js)):** Thẻ tiến độ mục tiêu với ảnh bìa chân thực, thanh tiến độ chạy mượt (`Animated.timing`), nhịp phóng to thẻ (`Animated.spring`), hiệu ứng bật nhãn `%` và danh sách 4 chặng hoàn thành.
2. **`ActionButton` ([components/ActionButton.js](./components/ActionButton.js)):** Nút bắt đầu & cập nhật tiến độ có vòng sáng lan tỏa (`Animated.loop`), co nảy khi nhấn (`pressScale: 1 → 0.95`), dịch chuyển mũi tên (`translateX: 0 → 5`) và hàng nút phụ hỗ trợ trải nghiệm nhanh (`Hoàn thành ngay 100%`, `Đặt lại 0%`).
3. **`AnimatedMessage` ([components/AnimatedMessage.js](./components/AnimatedMessage.js)):** Thông báo trạng thái & chúc mừng hoàn thành kết hợp **xuất hiện (`opacity`) + di chuyển trượt lên (`translateY`) + phóng to bật nảy (`scale`) + xoay nhẹ biểu tượng (`rotate`)** khi nhấn nút.

![Tổng quan giao diện ứng dụng AnimateApp trước và sau khi hoàn thành](./images/01_tong_quan_animateapp.png)

---

## 2. Chi tiết các dòng code & Hình ảnh sự thay đổi giao diện

### 2.1. Hệ thống màu sắc tập trung & Dữ liệu ảnh thực tế ([styles/theme.js](./styles/theme.js), [data/goals.js](./data/goals.js))

Toàn bộ màu sắc trạng thái (`idle` xám slate, `running` cam/indigo, `completed` xanh ngọc `#059669`) và hệ thống bóng đổ `SHADOWS` được gom vào [styles/theme.js](./styles/theme.js):

```js
// styles/theme.js
export const COLORS = {
  canvas: '#F4F6FA',
  surface: '#FFFFFF',
  surfaceMuted: '#EAEEF5',
  border: '#DCE3EE',
  navy: '#0F172A',
  indigo: '#4F46E5',
  indigoSoft: '#EEF2FF',
  emerald: '#059669',
  emeraldDark: '#065F46',
  emeraldSoft: '#D1FAE5',
  amber: '#EA580C',
  amberSoft: '#FFEDD5',
  gold: '#D97706',
  ink: '#0F172A',
  inkSecondary: '#475569',
  inkMuted: '#64748B',
};
```

Trong [data/goals.js](./data/goals.js), ứng dụng định nghĩa **3 mục tiêu học tập & rèn luyện** kèm ảnh chụp thực tế tại thư mục `assets/`:
- `goal_study.jpg`: **Thực hành React Native Animated** (*Học tập · 45 phút · +150 XP*)
- `goal_running.jpg`: **Chạy bộ buổi sáng 5 km** (*Rèn luyện · 35 phút · +180 XP*)
- `goal_reading.jpg`: **Đọc sách & Ôn thuật toán** (*Học tập · 30 phút · +120 XP*)

---

### 2.2. Component `ProgressCard` — Thẻ tiến độ có hiệu ứng động ([components/ProgressCard.js](./components/ProgressCard.js))

`ProgressCard` sử dụng **4 giá trị `Animated.Value`** để tạo biến đổi trực quan khi tiến độ thay đổi từ `0%` → `25%` → `50%` → `75%` → `100%`:
- `progressAnim`: Nội suy `width` thanh tiến độ từ `'0%'` đến `'100%'` bằng `Animated.timing` với `Easing.out(Easing.cubic)` (`520ms`).
- `cardScaleAnim`: Phóng to nảy nhẹ toàn bộ thẻ (`1 → 1.024 → 1`) mỗi khi có chặng mới hoàn thành.
- `badgeScaleAnim`: Phóng to nhãn phần trăm (`1 → 1.16 → 1`) giúp người dùng nhận diện ngay mức `%` vừa tăng.
- `photoScaleAnim`: Zoom nhẹ ảnh bìa (`1.0 → 1.06`) khi phiên chuyển từ `idle` sang `running` hoặc `completed`.

```jsx
// components/ProgressCard.js
const progressAnim = useRef(new Animated.Value(percent)).current;
const cardScaleAnim = useRef(new Animated.Value(1)).current;
const badgeScaleAnim = useRef(new Animated.Value(1)).current;
const photoScaleAnim = useRef(new Animated.Value(1)).current;

useEffect(() => {
  Animated.timing(progressAnim, {
    toValue: percent,
    duration: 520,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: false,
  }).start();

  if (completedSteps > 0 || status === 'running') {
    Animated.sequence([
      Animated.spring(cardScaleAnim, {
        toValue: 1.024,
        friction: 5,
        tension: 120,
        useNativeDriver: true,
      }),
      Animated.spring(cardScaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 90,
        useNativeDriver: true,
      }),
    ]).start();
  }
}, [percent, completedSteps, status, progressAnim, cardScaleAnim]);
```

Phần thanh tiến độ và ảnh bìa gắn trực tiếp các giá trị `Animated` vào `style`:

```jsx
// components/ProgressCard.js
<Animated.View
  style={[
    styles.card,
    SHADOWS.card,
    isCompleted && styles.cardCompleted,
    { transform: [{ scale: cardScaleAnim }] },
  ]}
>
  <View style={styles.heroWrap}>
    <Animated.Image
      source={goal.image}
      style={[styles.heroImg, { transform: [{ scale: photoScaleAnim }] }]}
      resizeMode="cover"
    />
    {/* Thanh trạng thái & thời lượng */}
  </View>

  <View style={styles.track}>
    <Animated.View
      style={[
        styles.fill,
        {
          backgroundColor: barColor,
          width: progressAnim.interpolate({
            inputRange: [0, 100],
            outputRange: ['0%', '100%'],
          }),
        },
      ]}
    />
  </View>
</Animated.View>
```

![Sự thay đổi giao diện trong component ProgressCard qua 3 giai đoạn](./images/02_progresscard_animation.png)

---

### 2.3. Component `ActionButton` — Nút bắt đầu & Phản hồi chạm ([components/ActionButton.js](./components/ActionButton.js))

`ActionButton` quản lý 3 trạng thái giao diện (`idle` → `running` → `completed`) kết hợp 3 hiệu ứng:
- **Vòng sáng thu hút (`pulseAnim`):** Dùng `Animated.loop` mở rộng viền ngoài (`scale: 1 → 1.045`) kèm mờ dần (`opacity: 0.35 → 0`) khi chưa hoàn thành.
- **Co nảy xúc giác (`pressScale`):** Khi nhấn xuống (`onPressIn`), nút thu nhỏ về `0.95` và khi nhả tay (`onPressOut`), bật nảy lại `1.0` bằng `Animated.spring`.
- **Dịch chuyển mũi tên (`iconShift`):** Biểu tượng `→` ở cạnh phải trượt sang phải `+5px` tạo cảm giác tiến bước.

```jsx
// components/ActionButton.js
const handlePressIn = () => {
  Animated.parallel([
    Animated.spring(pressScale, {
      toValue: 0.95,
      friction: 5,
      tension: 140,
      useNativeDriver: true,
    }),
    Animated.timing(iconShift, {
      toValue: 5,
      duration: 120,
      useNativeDriver: true,
    }),
  ]).start();
};

const handlePressOut = () => {
  Animated.parallel([
    Animated.spring(pressScale, {
      toValue: 1,
      friction: 4,
      tension: 120,
      useNativeDriver: true,
    }),
    Animated.spring(iconShift, {
      toValue: 0,
      friction: 5,
      useNativeDriver: true,
    }),
  ]).start();
};
```

Giao diện nút thay đổi màu nền, icon (`▶` / `⚡` / `↺`) và tiêu đề theo `status`:

```jsx
// components/ActionButton.js
<View style={styles.pulseContainer}>
  {status !== 'completed' && (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.pulseRing,
        {
          borderColor: cfg.bg,
          opacity: ringOpacity,
          transform: [{ scale: ringScale }],
        },
      ]}
    />
  )}

  <Animated.View style={{ transform: [{ scale: pressScale }] }}>
    <Pressable
      onPress={onPrimaryPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.primaryBtn, SHADOWS.button, { backgroundColor: cfg.bg }]}
    >
      {/* Icon box, Title, Subtitle & Animated Arrow */}
    </Pressable>
  </Animated.View>
</View>
```

![Biến đổi giao diện và phản hồi chạm trong component ActionButton](./images/03_actionbutton_states.png)

---

### 2.4. Component `AnimatedMessage` — Thông báo xuất hiện, phóng to & di chuyển ([components/AnimatedMessage.js](./components/AnimatedMessage.js))

Khi người dùng nhấn nút **Bắt đầu**, **Cập nhật chặng**, hoặc **Hoàn thành 100%**, `AnimatedMessage` kích hoạt đồng thời **4 chuyển động kết hợp** qua `Animated.parallel` và `Animated.sequence`:
1. **Xuất hiện (`opacityAnim`):** Tăng dần từ `0 → 1` trong `280ms`.
2. **Di chuyển (`translateYAnim`):** Trượt mượt từ vị trí dưới `+28px → 0px` bằng `Animated.spring`.
3. **Phóng to bật nảy (`scaleAnim`):** Phóng từ `0.74 → 1.045` (overshoot nhẹ) rồi ổn định về `1.0`.
4. **Xoay nhẹ biểu tượng (`iconRotateAnim`):** Nghiêng biểu tượng cúp/tên lửa `-14deg → 0deg` bằng `Easing.back(2)`.

```jsx
// components/AnimatedMessage.js
Animated.parallel([
  Animated.timing(opacityAnim, {
    toValue: 1,
    duration: 280,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  }),
  Animated.spring(translateYAnim, {
    toValue: 0,
    friction: 7,
    tension: 65,
    useNativeDriver: true,
  }),
  Animated.sequence([
    Animated.spring(scaleAnim, {
      toValue: 1.045,
      friction: 5,
      tension: 110,
      useNativeDriver: true,
    }),
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 6,
      tension: 90,
      useNativeDriver: true,
    }),
  ]),
  Animated.sequence([
    Animated.timing(iconRotateAnim, {
      toValue: 1,
      duration: 240,
      easing: Easing.out(Easing.back(2)),
      useNativeDriver: true,
    }),
    Animated.spring(iconRotateAnim, {
      toValue: 0,
      friction: 4,
      useNativeDriver: true,
    }),
  ]),
]).start();
```

Khi đóng thông báo (`visible = false`), component tự chạy hiệu ứng ẩn dần (`opacity → 0`, `translateY → 18`, `scale → 0.9`) trước khi gỡ khỏi cây hiển thị (`setShouldRender(false)`).

![Hiệu ứng xuất hiện, phóng to và di chuyển trong component AnimatedMessage](./images/04_animatedmessage_effects.png)

---

### 2.5. Điều phối trạng thái & Kết nối 3 Component trong [App.js](./App.js)

Trong [App.js](./App.js), state được quản lý độc lập cho từng mục tiêu (`progressByGoal`, `statusByGoal`) cùng state `toast` (kèm `triggerKey` để tái kích hoạt animation mỗi lần nhấn nút):

```jsx
// App.js
{/* Component 1: Thẻ tiến độ có hiệu ứng động */}
<ProgressCard
  goal={activeGoal}
  completedSteps={completedSteps}
  status={activeStatus}
  onSelectStep={handleJumpToStep}
/>

{/* Component 2: Nút bắt đầu & điều khiển phiên tập có hiệu ứng động */}
<ActionButton
  status={activeStatus}
  completedSteps={completedSteps}
  totalSteps={activeGoal.totalSteps}
  accentColor={activeGoal.accentColor}
  onPrimaryPress={handlePrimaryAction}
  onCompleteNow={handleCompleteNow}
  onReset={handleReset}
/>

{/* Component 3: Thông báo hoàn thành xuất hiện, phóng to & di chuyển */}
<AnimatedMessage
  visible={toast.visible}
  type={toast.type}
  title={toast.title}
  subtitle={toast.subtitle}
  xpEarned={activeGoal.xpReward}
  streak={activeGoal.streak + 1}
  triggerKey={toast.triggerKey}
  onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
/>
```

---

## 3. Tổng hợp các kỹ thuật `Animated` API đã áp dụng

| Component | Giá trị `Animated` | Phương thức & Hiệu ứng | Mục đích trên giao diện |
| :--- | :--- | :--- | :--- |
| `ProgressCard` | `progressAnim` | `Animated.timing` + `interpolate` (`0% → 100%`) | Thanh tiến độ chạy mượt khi tăng chặng |
| `ProgressCard` | `cardScaleAnim`, `badgeScaleAnim` | `Animated.sequence` + `Animated.spring` | Nhịp nảy phóng to thẻ & badge `%` |
| `ProgressCard` | `photoScaleAnim` | `Animated.timing` (`1 → 1.06`) | Zoom nhẹ ảnh bìa khi mục tiêu đang chạy |
| `ActionButton` | `pulseAnim` | `Animated.loop` (`scale` + `opacity`) | Vòng sáng lan tỏa mời nhấn Bắt đầu |
| `ActionButton` | `pressScale`, `iconShift` | `Animated.parallel` + `Animated.spring` | Co nút `0.95` & trượt mũi tên `+5px` khi chạm |
| `AnimatedMessage` | `opacityAnim`, `translateYAnim`, `scaleAnim`, `iconRotateAnim` | `Animated.parallel` + `Animated.sequence` | Xuất hiện + di chuyển trượt lên + phóng to + xoay icon |

---

## 4. Cấu trúc thư mục `Bt05`

```text
React-Native/
└── Bai02/
    └── Bt05/
        ├── App.js                            # Điều phối 3 component & chọn mục tiêu
        ├── README.md                         # Tài liệu mô tả AnimateApp & hiệu ứng động
        ├── assets/                           # 3 ảnh chụp thực tế theo từng mục tiêu
        │   ├── goal_reading.jpg
        │   ├── goal_running.jpg
        │   └── goal_study.jpg
        ├── data/
        │   └── goals.js                      # Dữ liệu 3 mục tiêu học tập, rèn luyện & SV
        ├── styles/
        │   └── theme.js                      # Bảng màu Nordic Vitality Daylight & SHADOWS
        ├── components/
        │   ├── ProgressCard.js               # Thẻ tiến độ + Animated bar, scale & photo zoom
        │   ├── ActionButton.js               # Nút bắt đầu + pulse loop & press spring
        │   └── AnimatedMessage.js            # Thông báo xuất hiện, phóng to & di chuyển
        └── images/                           # Hình ảnh minh họa thay đổi giao diện
            ├── 01_tong_quan_animateapp.png
            ├── 02_progresscard_animation.png
            ├── 03_actionbutton_states.png
            └── 04_animatedmessage_effects.png
```

---

## 5. Hướng dẫn chạy `AnimateApp`

1. Truy cập liên kết Expo Snack: https://snack.expo.dev/@quochoang/animateapp
2. Nhấn **Bắt đầu mục tiêu** để quan sát đồng thời:
   - Nút `ActionButton` phản hồi co nảy và chuyển sang trạng thái chặng tiếp theo.
   - Thẻ `ProgressCard` phóng to nhẹ ảnh bìa, chạy mượt thanh tiến độ lên `25%` và đánh dấu chặng 1.
   - Thẻ `AnimatedMessage` xuất hiện từ dưới lên (`translateY: 28 → 0`), phóng to bật nảy (`scale: 0.74 → 1.045 → 1`).
3. Nhấn tiếp để tiến lên `50% → 75% → 100%` (hoặc nhấn **✨ Hoàn thành ngay (100%)**) để xem thông báo chúc mừng hoàn thành kèm huy hiệu `+XP` và chuỗi ngày.
