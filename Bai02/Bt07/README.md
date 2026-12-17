# BÀI TẬP 7: ỨNG DỤNG ĐẶT LỊCH DỊCH VỤ — `BookingApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `BookingApp`
- **Link ứng dụng Expo (`BookingApp`):** https://snack.expo.dev/@quochoang/bookingapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt07`

---

## 1. Tổng quan ứng dụng đặt lịch dịch vụ `BookingApp` (`Aura Wellness & Spa`)

**`BookingApp` (`Aura Wellness & Spa`)** là ứng dụng đặt lịch dịch vụ chăm sóc sức khỏe & thư giãn nhiều màn hình, được thiết kế theo phong cách **Warm Editorial Luxury Wellness** (nền alabaster `#F6F5F1`, thẻ trắng bo góc đổ bóng `SHADOWS`, màu nhấn ngọc bích `#0F766E` kết hợp vàng champagne `#C58F36` và bộ ảnh chụp thực tế sắc nét).

Ứng dụng đáp ứng đầy đủ **toàn bộ yêu cầu bài thực hành**:
- **4 màn hình bắt buộc ([App.js](./App.js)):** `HomeScreen`, `ServiceDetailScreen`, `BookingScreen`, `ConfirmationScreen` kết nối bằng **Stack Navigation** (`@react-navigation/native-stack`).
- **4 component bắt buộc ([components/](./components)):** `ServiceCard`, `DateSelector`, `TimeSlot`, `BookingSummary` tách file rõ ràng, nhận `props` và phản hồi chạm bằng `Pressable`.
- **Trang chủ có Banner & Danh sách dịch vụ ([screens/HomeScreen.js](./screens/HomeScreen.js)):** Hiển thị ảnh studio thực tế (`banner_spa_studio.jpg`), ô tìm kiếm (`TextInput`), bộ lọc danh mục (`useState`) và danh sách dịch vụ gồm **tên, hình ảnh, thời lượng, giá**.
- **Quy trình đặt lịch hoàn chỉnh & Thay đổi lịch hẹn linh hoạt:** Nhấn một dịch vụ để mở `ServiceDetailScreen` → chuyển sang `BookingScreen` để chọn ngày (`DateSelector`), chọn giờ (`TimeSlot`), nhập tên khách hàng (`TextInput`), kiểm tra tóm tắt xem trước và nhấn **"Xác nhận đặt lịch ✓"** để mở `ConfirmationScreen` hiển thị phiếu xác nhận (`BookingSummary`), đồng thời hỗ trợ **quay lại và thay đổi lịch hẹn** ở mọi bước.

![Tổng quan giao diện HomeScreen và ServiceDetailScreen trong BookingApp](./images/01_tong_quan_bookingapp.png)

---

## 2. Chi tiết các dòng code & Hình ảnh thay đổi giao diện từng thành phần

### 2.1. Cấu hình Stack Navigation & Truyền tham số giữa 4 màn hình ([App.js](./App.js), [styles/theme.js](./styles/theme.js))

Trong [App.js](./App.js), ứng dụng dùng `createNativeStackNavigator()` bọc trong `SafeAreaProvider` và `NavigationContainer` để điều hướng 4 màn hình `Home` → `ServiceDetail` → `Booking` → `Confirmation` kèm truyền tham số qua `route.params`:

```jsx
// App.js
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
          <Stack.Screen name="Booking" component={BookingScreen} />
          <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
```

Bảng màu tập trung tại [styles/theme.js](./styles/theme.js) giúp đồng bộ sắc độ trên toàn bộ 4 màn hình:

```js
// styles/theme.js
export const COLORS = {
  canvas: '#F6F5F1',
  surface: '#FFFFFF',
  surfaceMuted: '#ECEAE3',
  border: '#E2DFD6',
  primary: '#0F766E',
  primaryDark: '#0B4F4A',
  primarySoft: '#E6F4F1',
  gold: '#C58F36',
  goldSoft: '#FBF3E4',
  ink: '#14221E',
  inkSecondary: '#475953',
  inkMuted: '#72827C',
};
```

---

### 2.2. Component `ServiceCard` & Màn hình `HomeScreen`, `ServiceDetailScreen`

- **Trong [components/ServiceCard.js](./components/ServiceCard.js):** Sử dụng `Pressable` với hiệu ứng co nhẹ (`scale: 0.985`) khi chạm, hiển thị ảnh thực tế dịch vụ, đánh giá sao, danh mục, **tên dịch vụ**, mô tả ngắn, **thời lượng** (`⏱ 90 phút`) và **giá** (`580.000đ`):

```jsx
// components/ServiceCard.js
const ServiceCard = ({ service, onPress }) => {
  return (
    <Pressable
      onPress={() => onPress && onPress(service)}
      style={({ pressed }) => [
        styles.card,
        SHADOWS.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.thumbWrap}>
        <Image source={service.image} style={styles.thumb} resizeMode="cover" />
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>★ {service.rating}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>{service.name}</Text>
        <Text style={styles.summary} numberOfLines={2}>{service.summary}</Text>

        <View style={styles.footerRow}>
          <View style={styles.durationPriceWrap}>
            <View style={styles.durationPill}>
              <Text style={styles.durationText}>⏱ {service.duration}</Text>
            </View>
            <Text style={styles.priceText}>{service.priceLabel}</Text>
          </View>
          <View style={styles.ctaPill}>
            <Text style={styles.ctaText}>Chi tiết →</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};
```

- **Trong [screens/HomeScreen.js](./screens/HomeScreen.js) & [screens/ServiceDetailScreen.js](./screens/ServiceDetailScreen.js):** Chạm vào `ServiceCard` sẽ gọi `navigation.navigate('ServiceDetail', { service })`; tại `ServiceDetailScreen`, người dùng xem chi tiết liệu trình, quy trình thực hiện, có nút `← Quay lại` (`navigation.goBack()`) và nút `Đặt lịch ngay →` truyền tiếp `{ service }` sang `BookingScreen`:

```jsx
// screens/HomeScreen.js
const handleOpenService = (service) => {
  navigation.navigate('ServiceDetail', { service });
};

// screens/ServiceDetailScreen.js
const service = route?.params?.service || SERVICES[0];
// ...
<Pressable
  onPress={() => navigation.navigate('Booking', { service })}
  style={({ pressed }) => [styles.bookBtn, pressed && styles.bookBtnPressed]}
>
  <Text style={styles.bookBtnText}>Đặt lịch ngay →</Text>
</Pressable>
```

![Chi tiết các thẻ ServiceCard với ảnh thực tế và thông số thời lượng giá](./images/02_servicecard_and_detail.png)

---

### 2.3. Component `DateSelector`, `TimeSlot` & Nhập thông tin khách hàng (`BookingScreen`)

- **Trong [components/DateSelector.js](./components/DateSelector.js):** Hiển thị dải ngày hẹn cuộn ngang; ngày được chọn (`item.id === selectedDateId`) đổi nền sang `COLORS.primary` (`#0F766E`), nâng nhẹ `translateY: -2` và đổi màu chữ sang trắng/mint:

```jsx
// components/DateSelector.js
{dates.map((item) => {
  const isActive = item.id === selectedDateId;
  return (
    <Pressable
      key={item.id}
      onPress={() => onSelectDate && onSelectDate(item.id)}
      style={({ pressed }) => [
        styles.chip,
        SHADOWS.card,
        isActive && styles.chipActive,
        pressed && styles.chipPressed,
      ]}
    >
      <Text style={[styles.weekday, isActive && styles.textActiveMuted]}>{item.weekday}</Text>
      <Text style={[styles.dayNum, isActive && styles.textActiveWhite]}>{item.dayNum}</Text>
      <Text style={[styles.monthLabel, isActive && styles.textActiveMuted]}>{item.monthLabel}</Text>
    </Pressable>
  );
})}
```

- **Trong [components/TimeSlot.js](./components/TimeSlot.js):** Phân biệt rõ **3 trạng thái trực quan** cho khung giờ: *Còn trống* (nền trắng), *Đang chọn* (`✓ 16:00`, nền xanh ngọc), và *Đã kín* (`disabled`, viền nét đứt, chữ gạch ngang):

```jsx
// components/TimeSlot.js
{slots.map((slot) => {
  const isSelected = slot.id === selectedTimeId;
  const isDisabled = !slot.available;
  return (
    <Pressable
      key={slot.id}
      disabled={isDisabled}
      onPress={() => onSelectTime && onSelectTime(slot.id)}
      style={({ pressed }) => [
        styles.slotBtn,
        !isDisabled && SHADOWS.card,
        isSelected && styles.slotSelected,
        isDisabled && styles.slotDisabled,
        pressed && !isDisabled && styles.slotPressed,
      ]}
    >
      <Text style={[styles.timeText, isSelected && styles.timeTextSelected, isDisabled && styles.timeTextDisabled]}>
        {isSelected ? `✓ ${slot.time}` : slot.time}
      </Text>
      <Text style={[styles.periodText, isSelected && styles.periodTextSelected, isDisabled && styles.periodTextDisabled]}>
        {isDisabled ? 'Đã kín' : slot.period}
      </Text>
    </Pressable>
  );
})}
```

- **Trong [screens/BookingScreen.js](./screens/BookingScreen.js):** Quản lý state ngày/giờ/tên khách hàng/SĐT/ghi chú bằng `useState`, kiểm tra hợp lệ tên khách hàng (`TextInput`) trước khi điều hướng sang `ConfirmationScreen`, đồng thời tích hợp `<BookingSummary status="preview" />` và nút quay lại đổi gói hoặc sửa thông tin trước khi xác nhận:

```jsx
// screens/BookingScreen.js
const [selectedDateId, setSelectedDateId] = useState(BOOKING_DATES[0].id);
const [selectedTimeId, setSelectedTimeId] = useState(TIME_SLOTS[1].id);
const [customerName, setCustomerName] = useState('');
const [customerPhone, setCustomerPhone] = useState('');
const [note, setNote] = useState('');
const [errorMsg, setErrorMsg] = useState('');

const handleConfirm = () => {
  if (!customerName.trim()) {
    setErrorMsg('Vui lòng nhập họ tên khách hàng trước khi xác nhận lịch hẹn.');
    return;
  }
  setErrorMsg('');
  const bookingCode = `BK-1712-${Math.floor(100 + Math.random() * 900)}`;

  navigation.navigate('Confirmation', {
    service,
    selectedDate,
    selectedTime,
    customerName: customerName.trim(),
    customerPhone: customerPhone.trim(),
    note: note.trim(),
    bookingCode,
  });
};
```

![Giao diện chọn ngày DateSelector, chọn giờ TimeSlot và TextInput trên BookingScreen](./images/03_booking_dateselector_timeslot.png)

---

### 2.4. Component `BookingSummary` & Màn hình `ConfirmationScreen` — Xác nhận và Thay đổi lịch hẹn

- **Trong [components/BookingSummary.js](./components/BookingSummary.js):** Component dùng chung cho cả 2 chế độ:
  - `status="preview"` trên `BookingScreen`: Hiển thị thẻ xem trước màu vàng kem (`📋 XEM TRƯỚC THÔNG TIN ĐẶT LỊCH`) cập nhật theo thời gian thực khi người dùng đổi ngày/giờ/tên.
  - `status="confirmed"` trên `ConfirmationScreen`: Hiển thị phiếu xác nhận chính thức màu xanh ngọc (`✓ PHIẾU XÁC NHẬN ĐẶT LỊCH`) kèm mã đặt lịch (`#BK-1712-842`), ảnh dịch vụ, ngày, giờ, khách hàng và chi phí.

- **Trong [screens/ConfirmationScreen.js](./screens/ConfirmationScreen.js):** Cung cấp nút **"← Thay đổi lịch hẹn"** (`navigation.goBack()`) quay về ngay `BookingScreen` (giữ nguyên toàn bộ lựa chọn đã nhập để chỉnh sửa lại ngày, giờ hoặc tên) và nút **"Về trang chủ"** (`navigation.popToTop()`):

```jsx
// screens/ConfirmationScreen.js
<BookingSummary
  service={service}
  selectedDate={selectedDate}
  selectedTime={selectedTime}
  customerName={customerName}
  customerPhone={customerPhone}
  note={note}
  bookingCode={bookingCode}
  status="confirmed"
/>

<View style={[styles.bottomBar, SHADOWS.elevated]}>
  <Pressable onPress={() => navigation.goBack()} style={styles.editBtn}>
    <Text style={styles.editBtnText}>← Thay đổi lịch hẹn</Text>
  </Pressable>

  <Pressable onPress={() => navigation.popToTop()} style={styles.homeBtn}>
    <Text style={styles.homeBtnText}>Về trang chủ</Text>
  </Pressable>
</View>
```

![Màn hình ConfirmationScreen và luồng quay lại thay đổi lịch hẹn](./images/04_confirmation_and_edit_flow.png)

---

## 3. Cấu trúc thư mục `Bt07`

```text
React-Native/
└── Bai02/
    └── Bt07/
        ├── App.js                            # Cấu hình Stack Navigation giữa 4 màn hình
        ├── package.json                      # Khai báo thư viện React Navigation & SafeArea
        ├── README.md                         # Tài liệu mô tả thiết kế & luồng BookingApp
        ├── assets/                           # 6 ảnh chụp thực tế sắc nét (JPG)
        │   ├── banner_spa_studio.jpg         # Ảnh banner không gian Aura Wellness & Spa
        │   ├── service_massage.jpg           # Ảnh liệu trình Massage đá nóng & tinh dầu
        │   ├── service_facial.jpg            # Ảnh liệu trình Chăm sóc da chuyên sâu
        │   ├── service_hair_spa.jpg          # Ảnh liệu trình Gội đầu dưỡng sinh thảo dược
        │   ├── service_sauna.jpg             # Ảnh phòng Xông hơi gỗ tuyết tùng & đá muối
        │   └── service_nail_care.jpg         # Ảnh dịch vụ Chăm sóc tay chân & dưỡng ẩm
        ├── data/
        │   └── services.js                   # Dữ liệu 5 dịch vụ, 6 ngày hẹn & 8 khung giờ
        ├── styles/
        │   └── theme.js                      # Bảng màu tập trung & hệ thống SHADOWS
        ├── components/
        │   ├── ServiceCard.js                # Thẻ dịch vụ (tên, ảnh, thời lượng, giá)
        │   ├── DateSelector.js               # Thanh chọn ngày hẹn cuộn ngang
        │   ├── TimeSlot.js                   # Lưới khung giờ (trống / đang chọn / đã kín)
        │   └── BookingSummary.js             # Thẻ tóm tắt lịch hẹn (preview & confirmed)
        ├── screens/
        │   ├── HomeScreen.js                 # Trang chủ: Banner, tìm kiếm, lọc & danh sách
        │   ├── ServiceDetailScreen.js        # Màn hình chi tiết dịch vụ & quy trình
        │   ├── BookingScreen.js              # Màn hình chọn ngày, giờ & nhập tên khách
        │   └── ConfirmationScreen.js         # Màn hình xác nhận & quay lại thay đổi lịch
        └── images/                           # 4 ảnh minh họa chi tiết giao diện & trạng thái
            ├── 01_tong_quan_bookingapp.png
            ├── 02_servicecard_and_detail.png
            ├── 03_booking_dateselector_timeslot.png
            └── 04_confirmation_and_edit_flow.png
```

---

## 4. Hướng dẫn sử dụng `BookingApp`

1. Truy cập liên kết Expo Snack: https://snack.expo.dev/@quochoang/bookingapp (hoặc mở thư mục `Bai02/Bt07`).
2. Tại **`HomeScreen`**, xem banner giới thiệu studio, lọc theo danh mục hoặc tìm kiếm dịch vụ, sau đó chạm vào một **`ServiceCard`** để mở **`ServiceDetailScreen`**.
3. Tại **`ServiceDetailScreen`**, xem mô tả, quy trình các bước và nhấn **"Đặt lịch ngay →"** để chuyển sang **`BookingScreen`** (hoặc nhấn **"← Quay lại"** để chọn dịch vụ khác).
4. Tại **`BookingScreen`**, chọn ngày trong **`DateSelector`**, chọn giờ còn trống trong **`TimeSlot`**, nhập tên khách hàng vào **`TextInput`**, kiểm tra **`BookingSummary`** xem trước rồi nhấn **"Xác nhận đặt lịch ✓"**.
5. Tại **`ConfirmationScreen`**, xem phiếu xác nhận đặt lịch đầy đủ; nhấn **"← Thay đổi lịch hẹn"** để quay lại **`BookingScreen`** chỉnh sửa thông tin đã chọn hoặc nhấn **"Về trang chủ"** để hoàn tất.
