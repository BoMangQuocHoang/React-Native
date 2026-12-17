# BÀI TẬP 8: ỨNG DỤNG KHÁM PHÁ ĐỊA ĐIỂM DU LỊCH — `TravellingApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `TravellingApp`
- **Link ứng dụng Expo (`TravellingApp`):** https://snack.expo.dev/@quochoang/travellingapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt08`

---

## 1. Tổng quan ứng dụng du lịch `TravellingApp` (`WanderViet Luxury`)

**`TravellingApp` (`WanderViet Luxury`)** là ứng dụng khám phá địa điểm du lịch Việt Nam nhiều màn hình, được thiết kế theo phong cách **Editorial Luxury Travel** (nền cát ấm `#F5F3EE`, thẻ trắng bo góc đổ bóng `SHADOWS`, màu nhấn xanh ngọc Andaman `#0B6E68` kết hợp cam hoàng hôn `#D97724`, sắc đỏ hoa hồng `#E11D48` cho trạng thái Yêu thích và bộ **10 ảnh chụp thực tế sắc nét**).

Ứng dụng đáp ứng đầy đủ **toàn bộ yêu cầu bài thực hành**:
- **3 màn hình chính ([screens/](./screens)):** `HomeScreen` (Trang chủ), `FavoritesScreen` (Yêu thích) và `ProfileScreen` (Cá nhân) được kết nối bằng **Bottom Tab Navigation** (`@react-navigation/bottom-tabs`) với huy hiệu đếm số địa điểm yêu thích theo thời gian thực (`tabBarBadge`).
- **4 màn hình phụ ([screens/](./screens)):**
  - `DestinationDetailScreen`: Mở bằng **Stack Navigation** (`@react-navigation/native-stack`) khi nhấn vào bất kỳ địa điểm nào trên Trang chủ hoặc Yêu thích.
  - `AboutScreen` (**Giới thiệu**), `SettingsScreen` (**Cài đặt**) và `ContactScreen` (**Liên hệ**): Kết nối qua **Drawer Navigation** (`@react-navigation/drawer`) với `CustomDrawerContent` trượt ngang mượt mà.
- **5 component bắt buộc ([components/](./components)):** `TravelHeader`, `DestinationCard`, `CategoryList`, `FavoriteCard`, `ProfileInfo` tách module rõ ràng, tái sử dụng qua `props` và phản hồi chạm bằng `Pressable`.
- **Trang chủ có Banner nổi bật & ≥ 6 địa điểm du lịch:** Hiển thị Hero Banner (`banner_vietnam_hero.jpg`), thanh tìm kiếm (`TextInput`), bộ lọc danh mục (`CategoryList`) và danh sách **8 địa điểm du lịch thực tế 3 miền** (`Vịnh Hạ Long`, `Phố cổ Hội An`, `Đà Lạt Sương Mù`, `Đảo Ngọc Phú Quốc`, `Sa Pa – Đỉnh Fansipan`, `Tràng An – Ninh Bình`, `Đà Nẵng – Cầu Vàng`, `Vịnh Nha Trang`) bằng `FlatList` + `Flexbox`.

![Tổng quan giao diện HomeScreen và DestinationDetailScreen trong TravellingApp](./images/01_tong_quan_travellingapp.png)

---

## 2. Chi tiết các dòng code & Hình ảnh thay đổi giao diện từng Component

### 2.1. Hệ thống điều hướng đa tầng (`Drawer` + `Stack` + `Tab`) & Đồng bộ trạng thái ([App.js](./App.js), [context/TravelContext.js](./context/TravelContext.js), [styles/theme.js](./styles/theme.js))

Trong [App.js](./App.js), ứng dụng tổ chức cấu trúc điều hướng nhất quán gồm **Drawer Navigator** ở tầng gốc (`MainApp`, `About`, `Settings`, `Contact`), **Native Stack Navigator** cho luồng `MainTabs` → `DestinationDetail` và **Bottom Tab Navigator** cho 3 màn hình chính (`HomeTab`, `FavoritesTab`, `ProfileTab`):

```jsx
// App.js
function MainTabs() {
  const { favoriteIds } = useTravel();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inkMuted,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'compass-outline';
          if (route.name === 'HomeTab') {
            iconName = focused ? 'compass' : 'compass-outline';
          } else if (route.name === 'FavoritesTab') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'ProfileTab') {
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ tabBarLabel: 'Trang chủ' }} />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'Yêu thích',
          tabBarBadge: favoriteIds.length > 0 ? favoriteIds.length : undefined,
        }}
      />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarLabel: 'Cá nhân' }} />
    </Tab.Navigator>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="DestinationDetail" component={DestinationDetailScreen} />
    </Stack.Navigator>
  );
}

function RootDrawer() {
  return (
    <Drawer.Navigator
      initialRouteName="MainApp"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ headerShown: false, drawerType: 'front' }}
    >
      <Drawer.Screen name="MainApp" component={HomeStack} options={{ title: 'Khám phá' }} />
      <Drawer.Screen name="About" component={AboutScreen} options={{ title: 'Giới thiệu' }} />
      <Drawer.Screen name="Settings" component={SettingsScreen} options={{ title: 'Cài đặt' }} />
      <Drawer.Screen name="Contact" component={ContactScreen} options={{ title: 'Liên hệ' }} />
    </Drawer.Navigator>
  );
}
```

Đồng thời, [context/TravelContext.js](./context/TravelContext.js) quản lý tập trung danh sách yêu thích (`favoriteIds`), địa điểm đã ghé thăm (`visitedIds`) và đơn vị tiền tệ (`VNĐ` / `USD`) để mọi thay đổi trạng thái (bấm tim, xóa yêu thích, đổi cài đặt) phản hồi đồng bộ trên cả 3 Tab, Stack Detail và Drawer:

```jsx
// context/TravelContext.js
const toggleFavorite = (destinationId) => {
  setFavoriteIds((prev) =>
    prev.includes(destinationId)
      ? prev.filter((id) => id !== destinationId)
      : [destinationId, ...prev]
  );
};

const formatPrice = (priceVND) => {
  if (settings.currencyUSD) {
    const usd = Math.round(priceVND / 25000);
    return `$${usd} USD`;
  }
  return `${priceVND.toLocaleString('vi-VN')}đ`;
};
```

---

### 2.2. Component `TravelHeader` & `CategoryList` ([components/TravelHeader.js](./components/TravelHeader.js), [components/CategoryList.js](./components/CategoryList.js))

- **`TravelHeader`:** Tạo thanh tiêu đề thống nhất cho tất cả các màn hình, bố trí bằng `Flexbox` (`flexDirection: 'row'`, `justifyContent: 'space-between'`), gồm nút mở Drawer (`menu-outline`), tiêu đề phụ/chính, huy hiệu đếm số lượng Yêu thích (`rightBadgeCount`) và ảnh đại diện thành viên có chấm trạng thái online:

```jsx
// components/TravelHeader.js
<View style={styles.container}>
  <View style={styles.leftGroup}>
    <Pressable onPress={onOpenDrawer} style={[styles.iconBtn, SHADOWS.card]}>
      <Ionicons name="menu-outline" size={22} color={COLORS.ink} />
    </Pressable>

    <View style={styles.titleWrap}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  </View>

  <View style={styles.rightGroup}>
    {typeof rightBadgeCount === 'number' ? (
      <Pressable onPress={onPressRight} style={[styles.favPill, SHADOWS.card]}>
        <Ionicons name="heart" size={15} color={COLORS.heart} />
        <Text style={styles.favPillText}>{rightBadgeCount}</Text>
      </Pressable>
    ) : null}
    {showAvatar ? (
      <Pressable onPress={onPressRight} style={[styles.avatarWrap, SHADOWS.card]}>
        <Image source={TRAVELER_PROFILE.avatar} style={styles.avatar} />
        <View style={styles.onlineDot} />
      </Pressable>
    ) : null}
  </View>
</View>
```

- **`CategoryList`:** Sử dụng `FlatList` cuộn ngang (`horizontal`) hiển thị 6 nhóm chủ đề du lịch (`Tất cả`, `Biển đảo`, `Di sản`, `Núi rừng`, `Thành phố`, `Nghỉ dưỡng`). Khi người dùng chọn một danh mục, chip chuyển sang nền `#0B6E68`, icon và chữ chuyển sang trắng `#FFFFFF` kèm hiệu ứng nâng bóng:

```jsx
// components/CategoryList.js
<FlatList
  data={categories}
  horizontal
  keyExtractor={(item) => item.id}
  showsHorizontalScrollIndicator={false}
  renderItem={({ item }) => {
    const filterKey = item.id === 'all' ? 'Tất cả' : item.id;
    const isActive = selectedCategory === filterKey;

    return (
      <Pressable
        onPress={() => onSelectCategory && onSelectCategory(filterKey)}
        style={({ pressed }) => [
          styles.chip,
          !isActive && SHADOWS.card,
          isActive && styles.chipActive,
          pressed && styles.chipPressed,
        ]}
      >
        <Ionicons
          name={item.icon}
          size={15}
          color={isActive ? '#FFFFFF' : COLORS.primary}
          style={styles.icon}
        />
        <Text style={[styles.label, isActive && styles.labelActive]}>
          {item.label}
        </Text>
      </Pressable>
    );
  }}
/>
```

---

### 2.3. Component `DestinationCard` & Hiển thị 8 địa điểm thực tế ([components/DestinationCard.js](./components/DestinationCard.js), [screens/HomeScreen.js](./screens/HomeScreen.js))

- **Trong [components/DestinationCard.js](./components/DestinationCard.js):** Mỗi thẻ địa điểm hiển thị ảnh chụp thực tế tỷ lệ rộng, lớp phủ trên gồm **nhãn nổi bật** (`Di sản UNESCO`, `Săn mây đẹp`, `Nghỉ dưỡng 5★`...) và **nút trái tim đổi trạng thái tức thì** (`isFavorite ? 'heart' : 'heart-outline'`), lớp phủ dưới gồm **đánh giá sao** và **thời tiết thực tế**, phần thân gồm **danh mục, địa điểm, tên, mô tả, thời lượng, chi phí và nút "Khám phá →"**:

```jsx
// components/DestinationCard.js
<Pressable
  onPress={() => onPress && onPress(destination)}
  style={({ pressed }) => [styles.card, SHADOWS.card, pressed && styles.cardPressed]}
>
  <View style={styles.imageContainer}>
    <Image source={destination.image} style={styles.image} resizeMode="cover" />

    <View style={styles.topOverlay}>
      <View style={styles.badgePill}>
        <Ionicons name="sparkles" size={11} color="#FDE68A" />
        <Text style={styles.badgeText}>{destination.badge}</Text>
      </View>

      <Pressable
        onPress={() => onToggleFavorite && onToggleFavorite(destination.id)}
        style={[styles.heartBtn, isFavorite && styles.heartBtnActive]}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={18}
          color={isFavorite ? COLORS.heart : '#FFFFFF'}
        />
      </Pressable>
    </View>

    <View style={styles.bottomOverlay}>
      <View style={styles.ratingPill}>
        <Ionicons name="star" size={12} color="#FBBF24" />
        <Text style={styles.ratingText}>
          {destination.rating} ({destination.reviews})
        </Text>
      </View>
      <View style={styles.weatherPill}>
        <Ionicons name="partly-sunny-outline" size={12} color="#FFFFFF" />
        <Text style={styles.weatherText}>{destination.weather}</Text>
      </View>
    </View>
  </View>
  {/* ... phần thân thẻ Flexbox ... */}
</Pressable>
```

- **Trong [screens/HomeScreen.js](./screens/HomeScreen.js):** Chạm vào bất kỳ `DestinationCard` hoặc Hero Banner đều gọi `navigation.navigate('DestinationDetail', { destination })` để mở màn hình chi tiết [screens/DestinationDetailScreen.js](./screens/DestinationDetailScreen.js) với ảnh lớn, thông tin 3 cột (*Thời lượng · Mùa đẹp nhất · Thời tiết*), trải nghiệm nổi bật, lịch trình gợi ý và nút **"Lên kế hoạch đi →"**.

![Showcase CategoryList và các thẻ DestinationCard với 8 địa điểm Việt Nam thực tế](./images/02_components_destination_category.png)

---

### 2.4. Component `FavoriteCard` & `ProfileInfo` trên Tab Navigation ([components/FavoriteCard.js](./components/FavoriteCard.js), [components/ProfileInfo.js](./components/ProfileInfo.js))

- **Trong [components/FavoriteCard.js](./components/FavoriteCard.js) & [screens/FavoritesScreen.js](./screens/FavoritesScreen.js):** Dùng `FlatList` hiển thị danh sách địa điểm yêu thích dạng thẻ ngang thanh lịch gồm ảnh đại diện bo góc, điểm sao, danh mục, nút **"♥ Bỏ thích"** (`onRemove`), giá tiền và nút mở chi tiết (`Stack Navigation`). Phía trên là thẻ tổng hợp chi phí dự kiến của toàn bộ sưu tập và nút **"Xóa hết"**. Khi danh sách trống, màn hình tự động hiển thị trạng thái Empty State kèm nút chuyển về Tab Trang chủ:

```jsx
// components/FavoriteCard.js
<Pressable onPress={() => onPress && onPress(destination)} style={[styles.card, SHADOWS.card]}>
  <View style={styles.thumbWrap}>
    <Image source={destination.image} style={styles.thumb} resizeMode="cover" />
    <View style={styles.ratingTag}>
      <Ionicons name="star" size={10} color="#FBBF24" />
      <Text style={styles.ratingText}>{destination.rating}</Text>
    </View>
  </View>

  <View style={styles.content}>
    <View style={styles.topRow}>
      <View style={styles.categoryPill}>
        <Text style={styles.categoryText}>{destination.category}</Text>
      </View>
      <Pressable onPress={() => onRemove && onRemove(destination.id)} style={styles.removeBtn}>
        <Ionicons name="heart" size={16} color={COLORS.heart} />
        <Text style={styles.removeText}>Bỏ thích</Text>
      </Pressable>
    </View>
    <Text style={styles.title}>{destination.name}</Text>
    <Text style={styles.locationText}>{destination.location} · {destination.duration}</Text>
    <View style={styles.bottomRow}>
      <Text style={styles.price}>{priceText || destination.priceLabel}</Text>
      <View style={styles.openPill}>
        <Text style={styles.openText}>Chi tiết</Text>
        <Ionicons name="chevron-forward" size={13} color={COLORS.primary} />
      </View>
    </View>
  </View>
</Pressable>
```

- **Trong [components/ProfileInfo.js](./components/ProfileInfo.js) & [screens/ProfileScreen.js](./screens/ProfileScreen.js):** Hiển thị hồ sơ thành viên Bo Mang Quốc Hoàng (`CD-CNTT18B13` · Lớp `CĐ-CNTT18B`) với ảnh chân dung thực tế, huy hiệu hạng Vàng, 3 chỉ số thống kê đồng bộ trực tiếp (`Yêu thích`, `Đã ghé thăm`, `Đánh giá`), bộ huy hiệu thành tích, thẻ chuyến đi sắp tới (`Vịnh Hạ Long · 24/12/2026`) và các lối tắt mở nhanh Drawer:

```jsx
// components/ProfileInfo.js
<View style={styles.statsContainer}>
  <View style={styles.statBox}>
    <Text style={styles.statNumber}>{favoritesCount}</Text>
    <Text style={styles.statLabel}>Yêu thích</Text>
  </View>
  <View style={styles.statDivider} />
  <View style={styles.statBox}>
    <Text style={styles.statNumber}>{visitedCount}</Text>
    <Text style={styles.statLabel}>Đã ghé thăm</Text>
  </View>
  <View style={styles.statDivider} />
  <View style={styles.statBox}>
    <Text style={styles.statNumber}>{profile.reviewsCount}</Text>
    <Text style={styles.statLabel}>Đánh giá</Text>
  </View>
</View>
```

![Giao diện Tab Yêu thích (FavoriteCard) và Tab Cá nhân (ProfileInfo)](./images/03_tab_favorites_and_profile.png)

---

### 2.5. Drawer Navigation: `CustomDrawerContent` & 3 màn hình Giới thiệu, Cài đặt, Liên hệ ([components/CustomDrawerContent.js](./components/CustomDrawerContent.js), [screens/AboutScreen.js](./screens/AboutScreen.js), [screens/SettingsScreen.js](./screens/SettingsScreen.js), [screens/ContactScreen.js](./screens/ContactScreen.js))

- **Trong [components/CustomDrawerContent.js](./components/CustomDrawerContent.js):** Thiết kế ngăn kéo trượt ngang với phần đầu hiển thị thương hiệu `TravellingApp` + thông tin tài khoản, bên dưới là 4 mục điều hướng nổi bật trạng thái đang chọn (`Khám phá & Trang chủ`, `Giới thiệu`, `Cài đặt`, `Liên hệ`).
- **`AboutScreen`:** Trình bày thông tin phiên bản, mục tiêu và kiến trúc kỹ thuật của ứng dụng.
- **`SettingsScreen`:** Cho phép bật/tắt `Switch` quy đổi tiền tệ **VNĐ ↔ USD ($)**, thông báo ưu đãi, bản đồ ngoại tuyến và xóa nhanh danh sách yêu thích.
- **`ContactScreen`:** Hiển thị kênh liên hệ (Hotline, Email, Văn phòng), form gửi tin nhắn tư vấn lịch trình với phản hồi xác nhận tức thì và thẻ thông tin sinh viên.

![Giao diện Drawer Navigation cùng các màn hình Giới thiệu, Cài đặt và Liên hệ](./images/04_drawer_navigation_screens.png)

---

## 3. Cấu trúc thư mục `Bt08`

```text
React-Native/
└── Bai02/
    └── Bt08/
        ├── App.js                              # Kết hợp Drawer + Stack + Bottom Tab Navigation
        ├── package.json                        # Thư viện React Navigation, Gesture Handler, Reanimated & Icons
        ├── README.md                           # Tài liệu mô tả thiết kế, code và hình ảnh TravellingApp
        ├── assets/                             # 10 ảnh chụp thực tế sắc nét (JPG)
        │   ├── banner_vietnam_hero.jpg         # Ảnh banner hoàng hôn Vịnh Hạ Long
        │   ├── avatar_traveler.jpg             # Ảnh chân dung thành viên ngoài trời
        │   ├── dest_halong.jpg                 # Ảnh Vịnh Hạ Long (Quảng Ninh)
        │   ├── dest_hoian.jpg                  # Ảnh Phố cổ Hội An đêm đèn lồng (Quảng Nam)
        │   ├── dest_dalat.jpg                  # Ảnh Đà Lạt rừng thông sương sớm (Lâm Đồng)
        │   ├── dest_phuquoc.jpg                # Ảnh Bãi Sao Đảo Ngọc Phú Quốc (Kiên Giang)
        │   ├── dest_sapa.jpg                   # Ảnh ruộng bậc thang Sa Pa (Lào Cai)
        │   ├── dest_ninhbinh.jpg               # Ảnh Tràng An – Ninh Bình
        │   ├── dest_danang.jpg                 # Ảnh Cầu Vàng Bà Nà Hills (Đà Nẵng)
        │   └── dest_nhatrang.jpg               # Ảnh Vịnh biển Nha Trang (Khánh Hòa)
        ├── context/
        │   └── TravelContext.js                # State toàn cục: Yêu thích, Đã đi & Cài đặt tiền tệ
        ├── data/
        │   └── destinations.js                 # Dữ liệu 8 địa điểm, 6 danh mục & hồ sơ cá nhân
        ├── styles/
        │   └── theme.js                        # Bảng màu Editorial Luxury Travel & SHADOWS
        ├── components/                         # 5 component bắt buộc + CustomDrawerContent
        │   ├── TravelHeader.js                 # Header đồng bộ: nút Drawer, badge Yêu thích & Avatar
        │   ├── CategoryList.js                 # Danh sách lọc danh mục cuộn ngang (FlatList)
        │   ├── DestinationCard.js              # Thẻ địa điểm đầy đủ ảnh, thời tiết, đánh giá & nút tim
        │   ├── FavoriteCard.js                 # Thẻ địa điểm đã lưu kèm nút Bỏ thích & Chi tiết
        │   ├── ProfileInfo.js                  # Thẻ thông tin cá nhân, chỉ số & huy hiệu
        │   └── CustomDrawerContent.js          # Giao diện ngăn kéo Drawer Navigation tùy biến
        ├── screens/                            # 3 màn hình chính + 4 màn hình phụ
        │   ├── HomeScreen.js                   # Tab 1: Banner, tìm kiếm, CategoryList & FlatList 8 điểm đến
        │   ├── FavoritesScreen.js              # Tab 2: Danh sách yêu thích & tổng hợp chi phí
        │   ├── ProfileScreen.js                # Tab 3: ProfileInfo, chuyến đi sắp tới & lối tắt Drawer
        │   ├── DestinationDetailScreen.js      # Stack Screen: Chi tiết điểm đến, lịch trình & lên kế hoạch
        │   ├── AboutScreen.js                  # Drawer Screen: Giới thiệu ứng dụng
        │   ├── SettingsScreen.js               # Drawer Screen: Cài đặt Switch VNĐ/USD & bản đồ
        │   └── ContactScreen.js                # Drawer Screen: Liên hệ & form gửi tư vấn
        └── images/                             # 4 ảnh minh họa chi tiết giao diện & luồng điều hướng
            ├── 01_tong_quan_travellingapp.png
            ├── 02_components_destination_category.png
            ├── 03_tab_favorites_and_profile.png
            └── 04_drawer_navigation_screens.png
```

---

## 4. Hướng dẫn sử dụng `TravellingApp`

1. Truy cập liên kết Expo Snack: https://snack.expo.dev/@quochoang/travellingapp (hoặc mở thư mục `Bai02/Bt08`).
2. Tại **`HomeScreen`** (Tab **Trang chủ**), khám phá Hero Banner nổi bật, tìm kiếm theo từ khóa hoặc chọn danh mục trên **`CategoryList`** để lọc trong **8 địa điểm du lịch**. Nhấn biểu tượng **trái tim** trên **`DestinationCard`** để lưu/bỏ lưu yêu thích ngay lập tức.
3. Nhấn vào một **`DestinationCard`** (hoặc Hero Banner) để mở **`DestinationDetailScreen`** bằng **Stack Navigation**, xem thông tin thời tiết, mùa đẹp nhất, lịch trình chi tiết và nhấn **"Lên kế hoạch đi →"** hoặc **"← Quay lại"**.
4. Chuyển qua lại giữa **Trang chủ**, **Yêu thích** (`FavoritesScreen` với **`FavoriteCard`**) và **Cá nhân** (`ProfileScreen` với **`ProfileInfo`**) bằng thanh **Tab Navigation** ở cạnh dưới.
5. Nhấn nút **Menu (`☰`)** trên **`TravelHeader`** (hoặc vuốt từ cạnh trái) để mở **Drawer Navigation** và truy cập nhanh các mục **Giới thiệu**, **Cài đặt** (thử bật công tắc **Hiển thị chi phí theo USD ($)** để thấy toàn bộ giá tour tự động quy đổi!) và **Liên hệ**.
