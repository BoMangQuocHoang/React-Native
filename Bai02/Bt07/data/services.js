export const STUDIO_INFO = {
  appName: 'BookingApp',
  brandName: 'Aura Wellness & Spa',
  tagline: 'Chăm sóc & Thư giãn chuẩn 5★',
  address: '128 Nguyễn Huệ, Quận 1, TP.HCM',
  openHours: '08:30 – 21:00 hằng ngày',
  studentName: 'Bo Mang Quốc Hoàng',
  studentId: 'CD-CNTT18B13',
  className: 'CĐ-CNTT18B',
  initials: 'QH',
  bannerImage: require('../assets/banner_spa_studio.jpg'),
};

export const SERVICE_CATEGORIES = [
  'Tất cả',
  'Trị liệu',
  'Chăm sóc da',
  'Tóc & Thư giãn',
];

export const SERVICES = [
  {
    id: 'sv-01',
    name: 'Massage Đá Nóng & Tinh Dầu',
    category: 'Trị liệu',
    duration: '90 phút',
    price: 580000,
    priceLabel: '580.000đ',
    rating: 4.9,
    reviews: 184,
    specialist: 'Chuyên viên Minh Thư',
    badge: 'Phổ biến nhất',
    image: require('../assets/service_massage.jpg'),
    summary:
      'Giải tỏa căng cơ sâu bằng đá bazan ấm và tinh dầu oải hương hữu cơ.',
    description:
      'Liệu trình kết hợp kỹ thuật ấn huyệt Thụy Điển và đá bazan núi lửa giữ nhiệt, giúp lưu thông khí huyết, giảm đau mỏi vai gáy và đưa cơ thể vào trạng thái thư giãn sâu.',
    includes: [
      'Đá bazan giữ nhiệt tự nhiên',
      'Tinh dầu oải hương & cam ngọt',
      'Trà gừng thảo mộc sau buổi trị liệu',
    ],
    steps: [
      'Ngâm chân thảo dược ấm 10 phút',
      'Massage thư giãn tinh dầu toàn thân 50 phút',
      'Chườm và đi đá nóng vùng lưng – vai – cổ 25 phút',
      'Thưởng thức trà ấm & nghỉ ngơi 5 phút',
    ],
  },
  {
    id: 'sv-02',
    name: 'Chăm Sóc Da Chuyên Sâu Glow+',
    category: 'Chăm sóc da',
    duration: '60 phút',
    price: 490000,
    priceLabel: '490.000đ',
    rating: 4.9,
    reviews: 142,
    specialist: 'Chuyên viên Ngọc Ánh',
    badge: 'Yêu thích',
    image: require('../assets/service_facial.jpg'),
    summary:
      'Làm sạch sâu đa tầng, đẩy tinh chất HA và nâng cơ nhẹ bằng đá ngọc bích.',
    description:
      'Quy trình phục hồi da mệt mỏi với sữa rửa mặt dịu nhẹ, xông hơi mở lỗ chân lông, mặt nạ sinh học cấp ẩm sâu và massage nâng cơ bằng thanh lăn thạch anh hồng.',
    includes: [
      'Soi da & tư vấn phác đồ cá nhân',
      'Serum Hyaluronic Acid nguyên chất',
      'Massage đá ngọc bích Gua Sha',
    ],
    steps: [
      'Tẩy trang, làm sạch kép & tẩy tế bào chết dịu nhẹ',
      'Xông hơi thảo mộc và hút bã nhờn nhẹ nhàng',
      'Đắp mặt nạ cấp ẩm & massage nâng cơ Gua Sha',
      'Khóa ẩm tinh chất và chống nắng bảo vệ',
    ],
  },
  {
    id: 'sv-03',
    name: 'Gội Đầu Dưỡng Sinh Thảo Dược',
    category: 'Tóc & Thư giãn',
    duration: '60 phút',
    price: 350000,
    priceLabel: '350.000đ',
    rating: 4.8,
    reviews: 219,
    specialist: 'Chuyên viên Thanh Tâm',
    badge: 'Best Value',
    image: require('../assets/service_hair_spa.jpg'),
    summary:
      'Nước gội bồ kết, sả chanh nấu mới kết hợp bấm huyệt đầu – cổ – vai.',
    description:
      'Trải nghiệm gội đầu dưỡng sinh kiểu Nhật với nước thảo dược tươi nấu trong ngày, giúp làm sạch da đầu dịu nhẹ, giảm rụng tóc và xua tan căng thẳng đầu óc.',
    includes: [
      'Nước thảo mộc sả, bồ kết, hương nhu',
      'Bấm huyệt vùng đầu và cổ vai gáy',
      'Ủ tóc tinh dầu bưởi & sấy tạo kiểu',
    ],
    steps: [
      'Khai thông kinh lạc & bấm huyệt thư giãn vùng đầu',
      'Gội sạch 2 lần với nước thảo dược ấm',
      'Massage cổ – vai – gáy và ủ dưỡng tóc 15 phút',
      'Xả sạch, sấy tạo kiểu nhẹ và xịt dưỡng tinh dầu',
    ],
  },
  {
    id: 'sv-04',
    name: 'Xông Hơi Thảo Mộc & Đá Muối',
    category: 'Trị liệu',
    duration: '45 phút',
    price: 290000,
    priceLabel: '290.000đ',
    rating: 4.8,
    reviews: 96,
    specialist: 'Chuyên viên Gia Huy',
    badge: 'Thanh lọc',
    image: require('../assets/service_sauna.jpg'),
    summary:
      'Phòng xông gỗ tuyết tùng Bắc Âu kết hợp hương khuynh diệp và muối hồng.',
    description:
      'Không gian phòng xông hơi khô gỗ tuyết tùng kết hợp hơi ẩm lá khuynh diệp giúp đào thải độc tố qua tuyến mồ hôi, thông thoáng đường hô hấp và cải thiện giấc ngủ.',
    includes: [
      'Phòng xông gỗ tuyết tùng riêng tư',
      'Tinh chất khuynh diệp & bạc hà tươi',
      'Nước điện giải chanh sả mật ong',
    ],
    steps: [
      'Tắm tráng nước ấm làm quen nhiệt độ',
      'Xông hơi thảo mộc 2 đợt (mỗi đợt 15 phút)',
      'Thư giãn hạ nhiệt & bù khoáng với trà chanh sả',
    ],
  },
  {
    id: 'sv-05',
    name: 'Chăm Sóc Tay Chân & Dưỡng Ẩm',
    category: 'Chăm sóc da',
    duration: '50 phút',
    price: 320000,
    priceLabel: '320.000đ',
    rating: 4.7,
    reviews: 115,
    specialist: 'Chuyên viên Bảo Châu',
    badge: 'Nhẹ nhàng',
    image: require('../assets/service_nail_care.jpg'),
    summary:
      'Ngâm hoa tươi, làm sạch da tay chân, ủ kem bơ hạt mỡ và đánh bóng tự nhiên.',
    description:
      'Chăm sóc tỉ mỉ bàn tay và bàn chân với nước ấm ngâm cánh hoa, tẩy da chết đường nâu, tạo dáng móng gọn gàng và dưỡng ẩm sâu bằng kem bơ hạt mỡ.',
    includes: [
      'Bộ dụng cụ tiệt trùng riêng biệt',
      'Tẩy da chết đường nâu & mật ong',
      'Kem dưỡng ẩm bơ hạt mỡ hữu cơ',
    ],
    steps: [
      'Ngâm tay chân nước ấm hoa cúc 10 phút',
      'Làm sạch biểu bì & tạo dáng móng tự nhiên',
      'Tẩy tế bào chết, massage thư giãn & ủ dưỡng ẩm',
    ],
  },
];

export const BOOKING_DATES = [
  {
    id: 'd1',
    weekday: 'Hôm nay',
    dayNum: '17',
    monthLabel: 'Th12',
    fullDate: 'Thứ 5, 17/12/2026',
    availableSlots: 7,
  },
  {
    id: 'd2',
    weekday: 'Ngày mai',
    dayNum: '18',
    monthLabel: 'Th12',
    fullDate: 'Thứ 6, 18/12/2026',
    availableSlots: 8,
  },
  {
    id: 'd3',
    weekday: 'Thứ 7',
    dayNum: '19',
    monthLabel: 'Th12',
    fullDate: 'Thứ 7, 19/12/2026',
    availableSlots: 6,
  },
  {
    id: 'd4',
    weekday: 'Chủ nhật',
    dayNum: '20',
    monthLabel: 'Th12',
    fullDate: 'Chủ nhật, 20/12/2026',
    availableSlots: 5,
  },
  {
    id: 'd5',
    weekday: 'Thứ 2',
    dayNum: '21',
    monthLabel: 'Th12',
    fullDate: 'Thứ 2, 21/12/2026',
    availableSlots: 8,
  },
  {
    id: 'd6',
    weekday: 'Thứ 3',
    dayNum: '22',
    monthLabel: 'Th12',
    fullDate: 'Thứ 3, 22/12/2026',
    availableSlots: 7,
  },
];

export const TIME_SLOTS = [
  { id: 't1', time: '09:00', period: 'Sáng', available: true },
  { id: 't2', time: '10:30', period: 'Sáng', available: true },
  { id: 't3', time: '13:00', period: 'Chiều', available: false },
  { id: 't4', time: '14:30', period: 'Chiều', available: true },
  { id: 't5', time: '16:00', period: 'Chiều', available: true },
  { id: 't6', time: '17:30', period: 'Chiều', available: true },
  { id: 't7', time: '19:00', period: 'Tối', available: true },
  { id: 't8', time: '20:00', period: 'Tối', available: false },
];
