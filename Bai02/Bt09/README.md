# BÀI TẬP 9: ỨNG DỤNG FLASHCARD HỌC TỪ VỰNG — `FlashCardApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `FlashCardApp`
- **Link ứng dụng Expo (`FlashCardApp`):** https://snack.expo.dev/@quochoang/flashcardapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt09`

---

## 1. Tổng quan ứng dụng học từ vựng `FlashCardApp` (`LexiCraft Studio`)

**`FlashCardApp` (`LexiCraft Studio`)** là ứng dụng học từ vựng tiếng Anh qua thẻ ghi nhớ tương tác, vận dụng **React Native Animated API** (`Animated.Value`, `Animated.spring`, `Animated.timing`, `Animated.parallel`, `Animated.loop`, `interpolate`) kết hợp phong cách thiết kế **Editorial Academic Luxury** (nền giấy ngà `#F6F4EE`, thẻ trắng `#FFFFFF` đối lập với mặt sau xanh đêm `#131B2E`, màu nhấn xanh chàm `#3730A3`, ngọc lục bảo `#059669` cho **Đã nhớ**, đỏ hồng `#E11D48` cho **Cần ôn tập**, và bộ **7 ảnh chụp thực tế sắc nét**).

Ứng dụng đáp ứng đầy đủ **toàn bộ yêu cầu bài thực hành**:
- **Màn hình chọn bộ từ vựng ([DeckSelectionScreen.js](./screens/DeckSelectionScreen.js)):** Hiển thị Hero Banner mục tiêu học tập hằng ngày, thanh tìm kiếm (`TextInput`), bộ lọc **6 danh mục** (`Tất cả`, `Học thuật`, `Công sở`, `Công nghệ`, `Du lịch`, `Đời sống`) và **5 bộ từ vựng** (mỗi bộ **10 thẻ** với hình ảnh thực tế, trình độ `B1`–`C1` và thanh tiến độ đồng bộ trực tiếp).
- **Màn hình học thẻ ([StudyScreen.js](./screens/StudyScreen.js)):**
  - Hiển thị **`Flashcard`** gồm **từ tiếng Anh, phiên âm IPA, từ loại, ví dụ ngữ cảnh** ở mặt trước và **nghĩa tiếng Việt, câu ví dụ song ngữ, từ đồng nghĩa & mẹo ghi nhớ** ở mặt sau.
  - Nhấn trực tiếp vào thẻ để **lật 3D (`rotateY: 0deg ↔ 180deg`)** bằng **`Animated.spring`** mượt mà.
  - Tích hợp đầy đủ nút **"Tiếp theo"**, **"Quay lại"**, **"Đã nhớ"**, **"Cần ôn tập"** và nút trộn thứ tự thẻ (`Shuffle`).
  - Hiển thị **`ProgressBar`** cập nhật tiến độ trực quan (ví dụ **`3/10 thẻ`** · **`30%`**) cùng thống kê tức thì số thẻ `Đã nhớ`, `Cần ôn tập`, `Chưa đánh giá`.
  - Hiển thị **`ResultSummary`** với **hiệu ứng hoàn thành** (cúp vàng bật nảy `Animated.spring` + **8 mảnh pháo giấy confetti** bung tỏa + thanh tỷ lệ ghi nhớ + danh sách từ cần ôn tập lại).
- **Đầy đủ 5 component bắt buộc ([components/](./components)):** `DeckCard`, `Flashcard`, `ProgressBar`, `StudyControls`, `ResultSummary`.

![Tổng quan giao diện DeckSelectionScreen và StudyScreen trong FlashCardApp](./images/01_tong_quan_flashcardapp.png)

---

## 2. Chi tiết các dòng code & Hình ảnh thay đổi giao diện từng Component

### 2.1. Kiến trúc dữ liệu, bảng màu & điều phối trạng thái ([App.js](./App.js), [styles/theme.js](./styles/theme.js), [data/flashcardsData.js](./data/flashcardsData.js))

Trong [App.js](./App.js), ứng dụng quản lý trạng thái bộ từ đang chọn (`selectedDeckId`) và tiến độ học tập theo từng bộ từ (`deckProgress`) để mọi thao tác đánh dấu **"Đã nhớ"** hoặc **"Cần ôn tập"** trên `StudyScreen` được đồng bộ ngay lập tức về màn hình chọn bộ từ `DeckSelectionScreen`, đồng thời chuyển cảnh mượt bằng `Animated.spring`:

```jsx
// App.js
const [selectedDeckId, setSelectedDeckId] = useState(null);
const [deckProgress, setDeckProgress] = useState({
  'ielts-academic': {
    'ielts-1': 'mastered',
    'ielts-2': 'mastered',
    'ielts-3': 'review',
  },
});

const transitionAnim = useRef(new Animated.Value(1)).current;

const animateScreenSwitch = (nextDeckId) => {
  transitionAnim.setValue(0.92);
  setSelectedDeckId(nextDeckId);
  Animated.spring(transitionAnim, {
    toValue: 1,
    friction: 8,
    tension: 85,
    useNativeDriver: true,
  }).start();
};

const handleUpdateStatus = (deckId, cardId, status) => {
  setDeckProgress((prev) => ({
    ...prev,
    [deckId]: {
      ...(prev[deckId] || {}),
      [cardId]: status,
    },
  }));
};
```

Trong [data/flashcardsData.js](./data/flashcardsData.js), ứng dụng cung cấp **5 bộ từ vựng (50 thẻ)** với 7 ảnh chụp thực tế đặt tại [assets/](./assets):
1. `IELTS Academic Band 7.5+` (`C1` · 10 thẻ · `deck_ielts.jpg`)
2. `Tiếng Anh Công Sở Chuyên Nghiệp` (`B2` · 10 thẻ · `deck_business.jpg`)
3. `Công Nghệ & Kỹ Thuật Phần Mềm` (`B2–C1` · 10 thẻ · `deck_tech.jpg`)
4. `Du Lịch & Khám Phá Thế Giới` (`B1` · 10 thẻ · `deck_travel.jpg`)
5. `Giao Tiếp Đời Sống Tự Nhiên` (`B1–B2` · 10 thẻ · `deck_daily.jpg`)

---

### 2.2. Component `DeckCard` ([components/DeckCard.js](./components/DeckCard.js))

**`DeckCard`** hiển thị mỗi bộ từ vựng trên `DeckSelectionScreen` với ảnh bìa thực tế, huy hiệu danh mục (`categoryLabel`), trình độ (`level`), số lượng thẻ (`10 thẻ`), thời lượng ước tính, thanh tiến độ ghi nhớ và nút hành động tự động chuyển đổi giữa **"Học ngay"** (khi chưa học) và **"Ôn tập"** (khi đã có tiến độ).

- **Thay đổi giao diện động trong component:**
  - Khi mount danh sách, mỗi thẻ xuất hiện so le mượt mà bằng `mountAnim` (`opacity` 0 → 1 và `translateY` 18 → 0).
  - Khi người dùng chạm giữ (`onPressIn` / `onPressOut`), thẻ thu nhỏ nhẹ về `scale: 0.975` rồi bật nảy trở lại `1` bằng `Animated.spring`.
  - Khi tỷ lệ ghi nhớ đạt `100%`, thanh tiến độ chuyển từ màu chủ đạo của bộ từ sang xanh ngọc `COLORS.mastered` (`#059669`).

```jsx
// components/DeckCard.js
useEffect(() => {
  Animated.timing(mountAnim, {
    toValue: 1,
    duration: 420,
    delay: Math.min(index * 70, 350),
    useNativeDriver: true,
  }).start();
}, [index, mountAnim]);

const handlePressIn = () => {
  Animated.spring(scaleAnim, {
    toValue: 0.975,
    friction: 7,
    tension: 120,
    useNativeDriver: true,
  }).start();
};

const handlePressOut = () => {
  Animated.spring(scaleAnim, {
    toValue: 1,
    friction: 7,
    tension: 120,
    useNativeDriver: true,
  }).start();
};
```

---

### 2.3. Component `Flashcard` — Hiệu ứng lật thẻ 3D bằng `Animated` API ([components/Flashcard.js](./components/Flashcard.js))

**`Flashcard`** là trung tâm tương tác của ứng dụng, sử dụng đồng thời **4 giá trị `Animated.Value`**:
1. `flipAnim` (`0 → 180`): Tạo hiệu ứng lật thẻ 3D quanh trục Y (`rotateY`) với `perspective: 1200` và `backfaceVisibility: 'hidden'`, đồng thời nội suy `frontOpacity` / `backOpacity` tại ngưỡng `89–90` để triệt tiêu hiện tượng chồng hình trên mọi thiết bị iOS, Android và Web.
2. `enterAnim`: Tạo hiệu ứng trượt & phóng nhẹ (`scale: 0.95 → 1`, `translateY: 12 → 0`) mỗi khi chuyển sang thẻ mới (`card.id` thay đổi).
3. `pulseAnim`: Nhịp thở tuần hoàn (`Animated.loop`) cho thanh gợi ý *"Nhấn thẻ để lật xem nghĩa tiếng Việt"*.
4. `speakAnim`: Phản hồi phóng nhẹ khi người dùng nhấn vào nút phát âm IPA (`🔊 /rɪˈzɪl.jənt/`).

```jsx
// components/Flashcard.js
useEffect(() => {
  Animated.spring(flipAnim, {
    toValue: isFlipped ? 180 : 0,
    friction: 8,
    tension: 58,
    useNativeDriver: true,
  }).start();
}, [isFlipped, flipAnim]);

const frontRotateY = flipAnim.interpolate({
  inputRange: [0, 180],
  outputRange: ['0deg', '180deg'],
});

const backRotateY = flipAnim.interpolate({
  inputRange: [0, 180],
  outputRange: ['180deg', '360deg'],
});

const frontOpacity = flipAnim.interpolate({
  inputRange: [0, 89, 90, 180],
  outputRange: [1, 1, 0, 0],
});

const backOpacity = flipAnim.interpolate({
  inputRange: [0, 89, 90, 180],
  outputRange: [0, 0, 1, 1],
});
```

- **Sự thay đổi giao diện giữa 2 mặt thẻ:**
  - **Mặt trước (`0deg`):** Nền trắng `#FFFFFF`, hiển thị từ loại, từ tiếng Anh cỡ lớn, nút IPA tương tác, câu ví dụ tiếng Anh và nhãn trạng thái (`ENGLISH` hoặc huy hiệu `Đã nhớ` / `Cần ôn tập`).
  - **Mặt sau (`180deg`):** Nền xanh đêm `#131B2E` tương phản cao, làm nổi bật nghĩa ngắn màu vàng hổ phách `#F59E0B`, nghĩa chi tiết tiếng Việt, hộp ví dụ song ngữ Anh–Việt, các thẻ từ đồng nghĩa (`synonyms`) và khung **"Mẹo ghi nhớ"**.

![Hiệu ứng lật thẻ 3D giữa mặt trước tiếng Anh và mặt sau tiếng Việt trong Flashcard](./images/02_hieu_ung_lat_the_flashcard.png)

---

### 2.4. Component `ProgressBar` & `StudyControls` ([components/ProgressBar.js](./components/ProgressBar.js), [components/StudyControls.js](./components/StudyControls.js))

- **Trong [components/ProgressBar.js](./components/ProgressBar.js):** Hiển thị bộ đếm **`3/10 thẻ`** (tự động cập nhật từ `1/10` đến `10/10 thẻ`), tỷ lệ phần trăm và thanh tiến trình chuyển động mượt mà bằng `Animated.timing` với hàm đường cong `Easing.out(Easing.cubic)`. Phía dưới là 3 chỉ báo theo thời gian thực: **Đã nhớ**, **Cần ôn tập**, **Chưa đánh giá**.

```jsx
// components/ProgressBar.js
const currentStep = Math.min(currentIndex + 1, safeTotal);
const targetRatio = currentStep / safeTotal;

useEffect(() => {
  Animated.timing(widthAnim, {
    toValue: targetRatio,
    duration: 360,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: false,
  }).start();
}, [targetRatio, widthAnim]);

const barWidth = widthAnim.interpolate({
  inputRange: [0, 1],
  outputRange: ['0%', '100%'],
});
```

- **Trong [components/StudyControls.js](./components/StudyControls.js):** Thiết kế 2 hàng nút với thành phần dùng chung `ActionButton` tích hợp hiệu ứng nhấn co giãn `Animated.spring`:
  - **Hàng đánh giá:** Nút **"Cần ôn tập"** (`#E11D48`) và nút **"Đã nhớ"** (`#059669`). Khi được chọn cho thẻ hiện tại, nút chuyển từ nền pastel viền mảnh sang **nền đặc đậm, chữ trắng** và đồng bộ gắn huy hiệu lên góc phải của `Flashcard`.
  - **Hàng điều hướng:** Nút **"Quay lại"** (tự động làm mờ `opacity: 0.45` và vô hiệu hóa ở thẻ đầu tiên `#01`) và nút **"Tiếp theo"** (tự động đổi nhãn thành **"Hoàn thành"** kèm biểu tượng cúp màu xanh ngọc khi đến thẻ cuối `10/10`).

```jsx
// components/StudyControls.js
<View style={styles.row}>
  <ActionButton
    label="Cần ôn tập"
    icon="refresh-circle"
    onPress={onMarkReview}
    iconColor={isReviewActive ? COLORS.white : COLORS.review}
    containerStyle={[
      styles.evalBtn,
      SHADOWS.card,
      isReviewActive ? styles.reviewActive : styles.reviewDefault,
    ]}
    textStyle={{ color: isReviewActive ? COLORS.white : COLORS.review }}
  />
  <ActionButton
    label="Đã nhớ"
    icon="checkmark-circle"
    onPress={onMarkMastered}
    iconColor={isMasteredActive ? COLORS.white : COLORS.mastered}
    containerStyle={[
      styles.evalBtn,
      SHADOWS.card,
      isMasteredActive ? styles.masteredActive : styles.masteredDefault,
    ]}
    textStyle={{ color: isMasteredActive ? COLORS.white : COLORS.mastered }}
  />
</View>

<View style={styles.row}>
  <ActionButton
    label="Quay lại"
    icon="arrow-back"
    disabled={!canGoBack}
    onPress={onPrev}
    iconColor={canGoBack ? COLORS.ink : COLORS.inkMuted}
    containerStyle={[styles.navBtn, styles.prevBtn, SHADOWS.card]}
    textStyle={{ color: canGoBack ? COLORS.ink : COLORS.inkMuted }}
  />
  <ActionButton
    label={isLastCard ? 'Hoàn thành' : 'Tiếp theo'}
    icon={isLastCard ? 'trophy' : 'arrow-forward'}
    iconPosition="right"
    onPress={onNext}
    iconColor={COLORS.white}
    containerStyle={[
      styles.navBtn,
      isLastCard ? styles.finishBtn : styles.nextBtn,
      SHADOWS.elevated,
    ]}
    textStyle={{ color: COLORS.white }}
  />
</View>
```

![Thay đổi giao diện ProgressBar và StudyControls khi đánh dấu Đã nhớ, Cần ôn tập và ở thẻ cuối](./images/03_tien_do_va_dieu_khien_studycontrols.png)

---

### 2.5. Component `ResultSummary` — Hiệu ứng hoàn thành khi học hết bộ từ ([components/ResultSummary.js](./components/ResultSummary.js))

Khi người dùng học xong thẻ cuối cùng (`10/10`) và nhấn **"Hoàn thành"**, **`ResultSummary`** xuất hiện cùng tổ hợp hiệu ứng chúc mừng bằng **`Animated.parallel`** + **`Animated.loop`**:
- Biểu tượng cúp/huy chương bật nảy phóng to từ `0.35 → 1` (`Animated.spring`) kết hợp chuyển động bay lơ lửng lên xuống (`floatAnim`).
- **8 mảnh pháo giấy confetti** bung tỏa theo tọa độ X/Y, xoay vòng (`rotate`) và tan dần (`opacity`).
- Thanh **Tỷ lệ ghi nhớ** chạy mượt từ `0%` tới mức đạt được (ví dụ `80%`), đi kèm 3 thẻ chỉ số (`Tổng số thẻ`, `Đã nhớ`, `Cần ôn tập`), danh sách các từ vừa đánh dấu **"Cần ôn tập"** và nút **"Ôn lại các từ cần ôn tập"** giúp học lại đúng các từ chưa thuộc.

```jsx
// components/ResultSummary.js
useEffect(() => {
  Animated.parallel([
    Animated.timing(cardFadeAnim, {
      toValue: 1,
      duration: 420,
      useNativeDriver: true,
    }),
    Animated.spring(trophyScaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 70,
      useNativeDriver: true,
    }),
    Animated.timing(confettiAnim, {
      toValue: 1,
      duration: 1150,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }),
    Animated.timing(progressBarAnim, {
      toValue: accuracy / 100,
      duration: 750,
      delay: 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }),
  ]).start();
}, [accuracy]);
```

![Giao diện ResultSummary với hiệu ứng hoàn thành và đồng bộ tiến độ trên DeckCard](./images/04_hieu_ung_hoan_thanh_resultsummary.png)

---

## 3. Cấu trúc thư mục `Bt09`

```text
React-Native/
└── Bai02/
    └── Bt09/
        ├── App.js                                      # Điều phối màn hình, trạng thái tiến độ & Animated transition
        ├── package.json                                # Cấu hình Expo Snack (@expo/vector-icons, safe-area-context)
        ├── README.md                                   # Tài liệu mô tả thiết kế, code và hình ảnh FlashCardApp
        ├── assets/                                     # 7 ảnh chụp thực tế sắc nét (JPG)
        │   ├── avatar_learner.jpg                      # Ảnh chân dung sinh viên Bo Mang Quốc Hoàng
        │   ├── hero_study_desk.jpg                     # Ảnh bàn học hiện đại cho Hero Banner
        │   ├── deck_ielts.jpg                          # Ảnh thư viện đại học (Bộ IELTS Academic)
        │   ├── deck_business.jpg                       # Ảnh phòng họp hiện đại (Bộ Tiếng Anh Công Sở)
        │   ├── deck_tech.jpg                           # Ảnh bàn làm việc lập trình viên (Bộ Công Nghệ & AI)
        │   ├── deck_travel.jpg                         # Ảnh quán cà phê phố cổ châu Âu (Bộ Du Lịch)
        │   └── deck_daily.jpg                          # Ảnh sách & cà phê buổi sáng (Bộ Giao Tiếp Đời Sống)
        ├── data/
        │   └── flashcardsData.js                       # 5 bộ từ vựng (50 thẻ Anh–Việt kèm IPA, ví dụ, mẹo nhớ)
        ├── styles/
        │   └── theme.js                                # Bảng màu Editorial Academic Luxury & hệ thống SHADOWS
        ├── components/                                 # 5 component bắt buộc
        │   ├── DeckCard.js                             # Thẻ chọn bộ từ vựng kèm thanh tiến độ & Animated press
        │   ├── Flashcard.js                            # Thẻ học từ vựng lật 3D (Animated.spring rotateY)
        │   ├── ProgressBar.js                          # Thanh tiến độ học (3/10 thẻ) & thống kê trực tiếp
        │   ├── StudyControls.js                        # Cụm nút Cần ôn tập, Đã nhớ, Quay lại, Tiếp theo/Hoàn thành
        │   └── ResultSummary.js                        # Màn tổng kết với hiệu ứng hoàn thành Trophy + Confetti
        ├── screens/
        │   ├── DeckSelectionScreen.js                  # Màn hình chọn bộ từ vựng, tìm kiếm & lọc danh mục
        │   └── StudyScreen.js                          # Màn hình học Flashcard & chuyển sang ResultSummary
        └── images/                                     # 4 ảnh minh họa chi tiết giao diện & trạng thái component
            ├── 01_tong_quan_flashcardapp.png
            ├── 02_hieu_ung_lat_the_flashcard.png
            ├── 03_tien_do_va_dieu_khien_studycontrols.png
            └── 04_hieu_ung_hoan_thanh_resultsummary.png
```

---

## 4. Hướng dẫn sử dụng `FlashCardApp`

1. Truy cập liên kết Expo Snack: https://snack.expo.dev/@quochoang/flashcardapp (hoặc mở thư mục `Bai02/Bt09`).
2. Tại **`DeckSelectionScreen`**, tìm kiếm hoặc lọc theo danh mục (`Học thuật`, `Công sở`, `Công nghệ`, `Du lịch`, `Đời sống`), sau đó chạm vào một **`DeckCard`** bất kỳ (hoặc Hero Banner) để bắt đầu phiên học.
3. Tại **`StudyScreen`**, quan sát mặt trước tiếng Anh và nhấn trực tiếp vào **`Flashcard`** để kích hoạt hiệu ứng lật 3D xem nghĩa tiếng Việt, ví dụ song ngữ, từ đồng nghĩa và mẹo ghi nhớ.
4. Nhấn nút **"Đã nhớ"** hoặc **"Cần ôn tập"** trong **`StudyControls`** để ghi nhận trạng thái thẻ, quan sát thanh **`ProgressBar`** (`3/10 thẻ`) cập nhật mượt mà, và dùng **"Quay lại"** / **"Tiếp theo"** để di chuyển giữa các thẻ.
5. Khi hoàn tất thẻ cuối `10/10`, nhấn **"Hoàn thành"** để xem hiệu ứng chúc mừng trên **`ResultSummary`**, ôn lại riêng các từ vừa đánh dấu **"Cần ôn tập"** hoặc quay về màn hình chính để xem tiến độ đã được đồng bộ lên **`DeckCard`**.
