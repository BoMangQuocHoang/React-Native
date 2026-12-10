# BÀI TẬP 1 (BÀI 2): THIẾT KẾ GIAO DIỆN ỨNG DỤNG REACT NATIVE — `MyApp_V2`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `MyApp_V2`
- **Link ứng dụng Expo (`MyApp_V2`):** https://snack.expo.dev/@quochoang/myapp_v2
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt01`

---

## 1. Tổng quan nâng cấp giao diện (`MyApp_V1` → `MyApp_V2`)

Ở **Bài 1 (`MyApp_V1`)**, ứng dụng nghe truyện audio **Donghua Novel** mới dừng ở giao diện nền tối cố định với danh sách thẻ 1 cột đơn giản.  
Sang **Bài 2 (`MyApp_V2`)**, giao diện được nâng cấp toàn diện dựa trên các kỹ thuật xây dựng giao diện trong React Native:

1. **Tổ chức Style tập trung (`styles/theme.js`):** Tách bảng màu (`THEME_PRESETS`) và đổ bóng (`SHADOWS`) ra module riêng, hỗ trợ chuyển đổi trực tiếp **3 bảng màu Theme** (*San Hô Đêm*, *Hoàng Kim Tu Tiên*, *Ngọc Lam AI*).
2. **Bổ sung Component mới `FeaturedBanner.js`:** Banner đề xuất truyện nổi bật dùng **Flexbox 2 cột**, **Drop Shadow** (`SHADOWS.card`) và phép biến đổi **`transform` (`rotate: '-7deg'`)**.
3. **Nâng cấp Component `Header.js`:** Thêm Avatar chữ cái **`QH`**, nhãn **`MyApp_V2`** đổi màu theo Theme và nút đổi bảng màu nhanh **`🎨`**.
4. **Nâng cấp Component `StoryCard.js` & `FlatList` (`App.js`):** Bổ sung nút chuyển đổi bố cục **`☰ Danh sách` ↔ `⊞ Lưới 2 cột`**, badge điểm sao `★ 4.9` và nhãn `YT` đặt nổi bằng `position: 'absolute'`.
5. **Ứng dụng `Animated` API (`EqualizerBars.js` & `AudioPlayerModal.js`):** Tạo hiệu ứng 3 cột sóng âm thanh nhấp nhô khi phát và nhịp thở (`scale: 1 → 1.07`) cho nút Play.
6. **Nâng cấp `MiniPlayer.js` & `FooterNav.js`:** Chuyển thanh phát thu gọn và thanh điều hướng 4 tab sang dạng thẻ nổi (**Floating Dock**) kèm badge đếm số truyện yêu thích.

![So sánh tổng quan giao diện MyApp_V1 và MyApp_V2](./images/01_tong_quan_v1_v2.png)

---

## 2. Chi tiết các dòng code và hình ảnh thay đổi giao diện

### 2.1. Tổ chức Styles tập trung & Hệ thống 3 bảng màu (`styles/theme.js`)

Thay vì viết cứng mã màu trong từng file như `MyApp_V1`, `MyApp_V2` gom toàn bộ màu sắc và hiệu ứng bóng đổ vào [styles/theme.js](./styles/theme.js):

```js
// styles/theme.js
export const THEME_PRESETS = {
  coral: {
    id: 'coral',
    name: 'San Hô Đêm',
    bg: '#0b111e',
    surface: '#131c2e',
    surfaceAlt: '#1a253b',
    border: '#23324d',
    accent: '#fb7185',
    accentSoft: 'rgba(251, 113, 133, 0.16)',
    accentBorder: '#fda4af',
    gold: '#fbbf24',
    text: '#ffffff',
    textMuted: '#94a3b8',
    textSubtle: '#cbd5e1',
  },
  gold: {
    id: 'gold',
    name: 'Hoàng Kim Tu Tiên',
    bg: '#0c0b16',
    surface: '#161429',
    accent: '#fbbf24',
    // ...
  },
  cyan: {
    id: 'cyan',
    name: 'Ngọc Lam AI',
    bg: '#07131c',
    surface: '#0f2130',
    accent: '#38bdf8',
    // ...
  },
};

export const SHADOWS = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 6,
  },
  floating: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.36,
    shadowRadius: 16,
    elevation: 10,
  },
};
```

---

### 2.2. Thay đổi thành phần trong `Header.js` & Bổ sung Component mới `FeaturedBanner.js`

- **Trong [components/Header.js](./components/Header.js):** Bổ sung `avatar` hình tròn (`QH`), nhãn `MyApp_V2` nhận màu động từ `theme` và nút `🎨` gọi `onCycleTheme`.

```jsx
// components/Header.js (V2)
<View style={styles.leftCol}>
  <View style={[styles.avatar, { borderColor: theme.accent }]}>
    <Text style={styles.avatarText}>QH</Text>
  </View>
  <View style={{ flex: 1 }}>
    <View style={styles.brandRow}>
      <Text style={[styles.brand, { color: theme.text }]}>Donghua</Text>
      <Text style={[styles.brandAccent, { color: theme.accent }]}> Novel</Text>
      <View style={[styles.v2Badge, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
        <Text style={[styles.v2Text, { color: theme.accent }]}>MyApp_V2</Text>
      </View>
    </View>
    <Text style={[styles.subTag, { color: theme.textMuted }]}>
      {theme.name.toUpperCase()} · AUDIO AI
    </Text>
  </View>
</View>
```

- **Component mới [components/FeaturedBanner.js](./components/FeaturedBanner.js):** Sử dụng `SHADOWS.card` kết hợp thẻ nền nghiêng bằng `transform: [{ rotate: '-7deg' }, { translateX: -5 }]`:

```jsx
// components/FeaturedBanner.js
<View style={styles.coverStage}>
  <View
    style={[
      styles.backCard,
      { backgroundColor: theme.surfaceAlt, borderColor: theme.accentBorder },
    ]}
  />
  <Image source={coverSource} style={styles.cover} resizeMode="cover" />
</View>

// Style sử dụng phép biến đổi transform
backCard: {
  position: 'absolute',
  width: 74,
  height: 104,
  borderRadius: 12,
  borderWidth: 1,
  opacity: 0.45,
  transform: [{ rotate: '-7deg' }, { translateX: -5 }],
},
```

![Nâng cấp Header và bổ sung Component FeaturedBanner](./images/02_header_banner_v1_v2.png)

---

### 2.3. Nâng cấp `StoryCard.js` & Bố cục Danh sách ↔ Lưới 2 cột (`App.js`)

- **Trong [App.js](./App.js):** Thêm state `viewMode` (`'list' | 'grid'`) và thanh chuyển đổi bố cục cho `FlatList`:

```jsx
// App.js
<FlatList
  key={viewMode}
  data={filteredStories}
  numColumns={viewMode === 'grid' ? 2 : 1}
  columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
  renderItem={({ item }) => (
    <StoryCard
      story={item}
      theme={theme}
      layout={viewMode}
      // ...
    />
  )}
/>
```

- **Trong [components/StoryCard.js](./components/StoryCard.js):** Thay đổi cấu trúc thẻ theo prop `layout` (`flexDirection: 'row'` cho danh sách; `flex: 1` với ảnh rộng `100%` cho lưới 2 cột) và đặt badge điểm sao `★ 4.9` cùng nhãn `YT` đè lên góc ảnh bìa:

```jsx
// components/StoryCard.js
<View style={isGrid ? styles.gridCoverWrap : styles.coverWrap}>
  <Image
    source={coverSource}
    style={isGrid ? styles.gridCoverImg : styles.coverImg}
    resizeMode="cover"
  />
  <View style={styles.ratingOverlay}>
    <Text style={styles.ratingOverlayText}>★ {story.rating}</Text>
  </View>
  {isYouTube && (
    <View style={styles.ytCorner}>
      <Text style={styles.ytCornerText}>YT</Text>
    </View>
  )}
</View>
```

![Nâng cấp StoryCard với chế độ Danh sách và Lưới 2 cột](./images/03_story_card_v1_v2.png)

---

### 2.4. Hiệu ứng động `Animated` API (`EqualizerBars.js`, `AudioPlayerModal.js`) & `FooterNav.js`

- **Component mới [components/EqualizerBars.js](./components/EqualizerBars.js):** Sử dụng `Animated.loop`, `Animated.sequence` và `Animated.timing` tạo 3 cột sóng âm thanh chuyển động khi `isPlaying === true`:

```jsx
// components/EqualizerBars.js
const loops = bars.map((bar, idx) =>
  Animated.loop(
    Animated.sequence([
      Animated.timing(bar, {
        toValue: 1,
        duration: 280 + idx * 110,
        useNativeDriver: false,
      }),
      Animated.timing(bar, {
        toValue: 0.25,
        duration: 260 + idx * 90,
        useNativeDriver: false,
      }),
    ])
  )
);
```

- **Trong [components/AudioPlayerModal.js](./components/AudioPlayerModal.js):** Nút Play có hiệu ứng phóng to/thu nhỏ nhịp nhàng (`scale: 1 → 1.07`) với `useNativeDriver: true`:

```jsx
// components/AudioPlayerModal.js
<Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
  <TouchableOpacity
    style={[styles.playBtn, SHADOWS.card, { backgroundColor: theme.accent }]}
    onPress={onTogglePlay}
  >
    <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
  </TouchableOpacity>
</Animated.View>
```

- **Trong [components/FooterNav.js](./components/FooterNav.js):** Nâng cấp thành thanh Floating Dock nổi (`SHADOWS.floating`, `borderRadius: 24`) và gắn badge đếm số truyện yêu thích ở tab **Thư viện**.

![Hiệu ứng Animated API và Hệ thống 3 bảng màu Theme](./images/04_player_theme_v1_v2.png)

---

## 3. Cấu trúc thư mục `Bt01`

```text
React-Native/
└── Bai02/
    └── Bt01/
        ├── App.js                        # Component gốc quản lý Theme, ViewMode, Audio & CRUD
        ├── Readme.md                     # Tài liệu mô tả nâng cấp giao diện MyApp_V2
        ├── assets/                       # Bộ ảnh minh họa AI
        │   ├── ai_hero_headphones.jpg
        │   ├── cover_kiemhiep.jpg
        │   └── cover_tutien.jpg
        ├── data/
        │   └── stories.js                # Dữ liệu mẫu & helper tách YouTube thumbnail
        ├── styles/
        │   └── theme.js                  # Hệ thống 3 bảng màu Theme & Drop Shadow
        ├── components/
        │   ├── EqualizerBars.js          # (Mới V2) Hiệu ứng sóng âm thanh Animated API
        │   ├── FeaturedBanner.js         # (Mới V2) Banner đề xuất dùng transform & SHADOWS
        │   ├── Header.js                 # (Nâng cấp V2) Avatar QH, nút đổi Theme & + Thêm
        │   ├── CategoryFilterBar.js      # (Nâng cấp V2) Khối dán link, tìm kiếm & lọc thể loại
        │   ├── StoryCard.js              # (Nâng cấp V2) Hỗ trợ Danh sách & Lưới 2 cột
        │   ├── MiniPlayer.js             # (Nâng cấp V2) Floating MiniPlayer + EqualizerBars
        │   ├── AudioPlayerModal.js       # (Nâng cấp V2) Animated Play Pulse + Sửa/Xóa/YouTube
        │   ├── FooterNav.js              # (Nâng cấp V2) Floating Dock 4 tab + Badge đếm
        │   ├── LibraryTab.js             # Thư viện truyện yêu thích & nghe gần đây
        │   ├── StoryCreatorTab.js        # Giao diện sáng tác cốt truyện AI
        │   ├── QuickStartModal.js        # Cửa sổ bắt đầu nhanh kèm ảnh AI
        │   └── AddStoryModal.js          # Thêm / Sửa truyện từ YouTube & link ảnh
        └── images/                       # Hình ảnh so sánh thay đổi giao diện V1 → V2
            ├── 01_tong_quan_v1_v2.png
            ├── 02_header_banner_v1_v2.png
            ├── 03_story_card_v1_v2.png
            └── 04_player_theme_v1_v2.png
```

---

## 4. Hướng dẫn chạy `MyApp_V2` trên Expo Snack

1. Mở https://snack.expo.dev/ (tài khoản `@quochoang`), tạo Snack mới đặt tên **`MyApp_V2`**, chọn SDK **`v58.0.0`**.
2. Đưa toàn bộ thư mục `assets/`, `styles/`, `data/`, `components/` và file `App.js` từ `Bt01/` vào cột `Project` của Snack.
3. Bấm **Save** để lưu và quét mã QR bằng **Expo Go** trên điện thoại cá nhân để kiểm tra các hiệu ứng chuyển Theme (`🎨`), chuyển bố cục (`☰ Danh sách` / `⊞ Lưới`) và sóng âm thanh `Animated`.
