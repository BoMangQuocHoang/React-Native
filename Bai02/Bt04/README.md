# BÀI TẬP 4: XÂY DỰNG ỨNG DỤNG NHIỀU MÀN HÌNH — `MultiScreenApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `MultiScreenApp`
- **Link ứng dụng Expo (`MultiScreenApp`):** https://snack.expo.dev/@quochoang/multiscreenapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt04`

---

## 1. Tổng quan ứng dụng `MultiScreenApp` (WanderVN)

**WanderVN (`MultiScreenApp`)** là ứng dụng khám phá các điểm đến du lịch nổi tiếng tại Việt Nam sử dụng **bộ 5 bức ảnh phong cảnh chân thực sắc nét** (*Vịnh Hạ Long*, *Phố Cổ Hội An*, *Đà Lạt Sương Mù*, *Ruộng Bậc Thang Sa Pa*, *Bãi Biển Ngọc Phú Quốc*), kết hợp cả **Stack Navigation** và **Bottom Tab Navigation**:

- **3 màn hình chính theo yêu cầu:** `HomeScreen`, `ListScreen`, `DetailScreen` (chọn một mục trong danh sách để mở màn hình chi tiết và có nút quay lại).
- **Bổ sung Tab Navigation (`@react-navigation/bottom-tabs`):** Chuyển đổi nhanh giữa 3 tab **Trang chủ**, **Danh sách** và **Cá nhân** (`ProfileScreen`), kèm huy hiệu đếm số địa điểm đã lưu (`tabBarBadge`).

![Màn hình HomeScreen và ListScreen](./images/01_home_list_screens.png)

---

## 2. Chi tiết các dòng code & Hình ảnh kiến trúc từng màn hình

### 2.1. Kết hợp Stack Navigation & Tab Navigation ([App.js](./App.js))

Sử dụng `createNativeStackNavigator` (`@react-navigation/native-stack`) bọc bên ngoài `MainTabs` (`createBottomTabNavigator` từ `@react-navigation/bottom-tabs`) để vừa chuyển tab mượt mà, vừa điều hướng Stack sang `DetailScreen` kèm tham số `place`:

```jsx
// App.js
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ savedIds, onToggleSave }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.sunset,
        tabBarInactiveTintColor: COLORS.inkMuted,
        // ...
      })}
    >
      <Tab.Screen name="Trang chủ">
        {(props) => <HomeScreen {...props} savedIds={savedIds} />}
      </Tab.Screen>
      <Tab.Screen name="Danh sách">
        {(props) => (
          <ListScreen {...props} savedIds={savedIds} onToggleSave={onToggleSave} />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Cá nhân"
        options={{ tabBarBadge: savedIds.length > 0 ? savedIds.length : undefined }}
      >
        {(props) => <ProfileScreen {...props} savedIds={savedIds} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs">
          {(props) => <MainTabs {...props} savedIds={savedIds} onToggleSave={handleToggleSave} />}
        </Stack.Screen>
        <Stack.Screen name="Detail">
          {(props) => <DetailScreen {...props} savedIds={savedIds} onToggleSave={handleToggleSave} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

---

### 2.2. Màn hình `HomeScreen` & `ListScreen` ([screens/HomeScreen.js](./screens/HomeScreen.js), [screens/ListScreen.js](./screens/ListScreen.js))

- **Trong [screens/HomeScreen.js](./screens/HomeScreen.js):** Hiển thị ảnh Hero điểm đến nổi bật (`Vịnh Hạ Long`), nút chuyển sang tab `Danh sách` và hàng cuộn ngang ảnh các điểm đến để chạm mở `DetailScreen`.
- **Trong [screens/ListScreen.js](./screens/ListScreen.js):** Tích hợp tìm kiếm theo tên/tỉnh, lọc 3 miền (*Tất cả*, *Miền Bắc*, *Miền Trung*, *Miền Nam*) và `FlatList` kết xuất [PlaceCard.js](./components/PlaceCard.js) gọi `navigation.navigate('Detail', { place })`:

```jsx
// screens/ListScreen.js
<FlatList
  data={filteredPlaces}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <PlaceCard
      place={item}
      isSaved={savedIds.includes(item.id)}
      onPress={(place) => navigation.navigate('Detail', { place })}
      onToggleSave={onToggleSave}
    />
  )}
/>
```

---

### 2.3. Màn hình `DetailScreen` & Nút Quay lại ([screens/DetailScreen.js](./screens/DetailScreen.js))

Nhận dữ liệu từ `route.params.place`, hiển thị ảnh phong cảnh cỡ lớn (`height: 270`), 3 thẻ thông số nhanh (*Chi phí*, *Thời điểm đẹp*, *Thời lượng*), danh sách trải nghiệm nổi bật và **2 nút quay lại** (`navigation.goBack()`) ở cả thanh nổi phía trên và cuối trang:

```jsx
// screens/DetailScreen.js
const DetailScreen = ({ route, navigation, savedIds, onToggleSave }) => {
  const place = route?.params?.place || PLACES[0];
  const isSaved = savedIds.includes(place.id);

  return (
    <View style={styles.screen}>
      <ScrollView>
        <View style={styles.heroWrap}>
          <Image source={place.image} style={styles.heroImg} resizeMode="cover" />
          <View style={styles.overlayBar}>
            <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
              <Text style={styles.backIcon}>← Quay lại</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.circleBtn} onPress={() => onToggleSave(place.id)}>
              <Text style={styles.heartText}>{isSaved ? '♥ Đã lưu' : '♡ Lưu'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* Chi tiết điểm đến & nút Quay lại danh sách ở cuối trang */}
      </ScrollView>
    </View>
  );
};
```

![Chi tiết màn hình DetailScreen và Luồng Stack Navigation](./images/02_detail_stack_nav.png)

---

### 2.4. Màn hình `ProfileScreen` & Bộ 5 ảnh thực tế ([screens/ProfileScreen.js](./screens/ProfileScreen.js), [data/places.js](./data/places.js))

Tab **Cá nhân** hiển thị thông tin sinh viên **Bo Mang Quốc Hoàng** (`CD-CNTT18B13` · `CĐ-CNTT18B`) và danh sách các địa điểm đã bấm lưu `♥` để mở nhanh lại `DetailScreen`.

![Màn hình ProfileScreen và 5 ảnh điểm đến chân thực](./images/03_profile_real_gallery.png)

---

## 3. Cấu trúc thư mục `Bt04`

```text
React-Native/
└── Bai02/
    └── Bt04/
        ├── App.js                            # Cấu hình Stack + Bottom Tab Navigation
        ├── package.json                      # Khai báo thư viện @react-navigation/*
        ├── Readme.md                         # Tài liệu mô tả MultiScreenApp
        ├── assets/                           # 5 ảnh phong cảnh chân thực (JPG)
        │   ├── place_dalat.jpg
        │   ├── place_halong.jpg
        │   ├── place_hoian.jpg
        │   ├── place_phuquoc.jpg
        │   └── place_sapa.jpg
        ├── data/
        │   └── places.js                     # Dữ liệu 5 điểm đến & thông tin tài khoản
        ├── styles/
        │   └── theme.js                      # Bảng màu Alpine Travel & SHADOWS
        ├── components/
        │   └── PlaceCard.js                  # Thẻ điểm đến có ảnh, đánh giá & nút lưu
        ├── screens/
        │   ├── HomeScreen.js                 # Màn hình Trang chủ
        │   ├── ListScreen.js                 # Màn hình Danh sách tìm kiếm & lọc vùng miền
        │   ├── DetailScreen.js               # Màn hình Chi tiết kèm nút Quay lại
        │   └── ProfileScreen.js              # Màn hình Cá nhân & địa điểm đã lưu
        └── images/                           # Hình ảnh minh họa giao diện các màn hình
            ├── 01_home_list_screens.png
            ├── 02_detail_stack_nav.png
            └── 03_profile_real_gallery.png
```

---

## 4. Hướng dẫn chạy `MultiScreenApp` trên Expo Snack

1. Mở https://snack.expo.dev/ (tài khoản `@quochoang`), tạo Snack mới đặt tên **`MultiScreenApp`**, chọn SDK **`v58.0.0`**.
2. Đưa các thư mục `assets/`, `styles/`, `data/`, `components/`, `screens/` cùng file `App.js` và `package.json` từ `Bai02/Bt04/` vào cột `Project` của Snack *(nếu Snack hiện gợi ý cài thư viện `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, bấm **Add dependency**)*.
3. Bấm **Save** và quét mã QR bằng **Expo Go** để kiểm tra chuyển tab và điều hướng Stack giữa `HomeScreen`, `ListScreen`, `DetailScreen`, `ProfileScreen`.
