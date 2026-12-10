export const REGIONS = ['Tất cả', 'Miền Bắc', 'Miền Trung', 'Miền Nam'];

export const TRAVELER_PROFILE = {
  fullName: 'Bo Mang Quốc Hoàng',
  initials: 'QH',
  studentId: 'CD-CNTT18B13',
  className: 'CĐ-CNTT18B',
};

export const PLACES = [
  {
    id: 'v1',
    name: 'Vịnh Hạ Long',
    province: 'Quảng Ninh',
    region: 'Miền Bắc',
    rating: '4.9',
    reviews: '2.4K',
    budget: '2.500.000đ',
    bestTime: 'Tháng 3 – 5 & 9 – 11',
    duration: '2 ngày 1 đêm',
    image: require('../assets/place_halong.jpg'),
    summary:
      'Kỳ quan thiên nhiên thế giới với hàng nghìn đảo đá vôi kỳ vĩ trên làn nước xanh ngọc bích.',
    description:
      'Vịnh Hạ Long nổi bật với hệ thống đảo đá vôi trùng điệp, hang động thạch nhũ tuyệt đẹp và trải nghiệm ngủ đêm trên du thuyền gỗ truyền thống giữa ánh hoàng hôn vàng rực.',
    highlights: [
      'Du thuyền ngắm hoàng hôn trên vịnh',
      'Chèo kayak tại Hang Luồn',
      'Khám phá Hang Sửng Sốt',
      'Thưởng thức hải sản tươi sống',
    ],
  },
  {
    id: 'v2',
    name: 'Phố Cổ Hội An',
    province: 'Quảng Nam',
    region: 'Miền Trung',
    rating: '4.9',
    reviews: '3.1K',
    budget: '1.800.000đ',
    bestTime: 'Tháng 2 – 4',
    duration: '2 ngày 1 đêm',
    image: require('../assets/place_hoian.jpg'),
    summary:
      'Đô thị cổ di sản rực rỡ ánh đèn lồng lụa nhiều màu soi bóng xuống dòng sông Hoài.',
    description:
      'Những ngôi nhà tường vàng mái ngói rêu phong hàng trăm năm tuổi kết hợp cùng lễ hội hoa đăng buổi tối tạo nên vẻ đẹp hoài niệm, bình yên bậc nhất miền Trung.',
    highlights: [
      'Thả đèn hoa đăng sông Hoài',
      'Tham quan Chùa Cầu Nhật Bản',
      'Thưởng thức Cao Lầu & Mì Quảng',
      'May áo dài lấy ngay tại phố cổ',
    ],
  },
  {
    id: 'v3',
    name: 'Thung Lũng Thông Đà Lạt',
    province: 'Lâm Đồng',
    region: 'Miền Trung',
    rating: '4.8',
    reviews: '2.8K',
    budget: '1.600.000đ',
    bestTime: 'Tháng 11 – 3',
    duration: '3 ngày 2 đêm',
    image: require('../assets/place_dalat.jpg'),
    summary:
      'Rừng thông ngàn năm chìm trong sương sớm bảng lảng và những căn homestay gỗ ấm áp.',
    description:
      'Thành phố ngàn hoa với khí hậu se lạnh quanh năm, lý tưởng để săn mây bình minh trên đồi thông, nhâm nhi cà phê rang xay nóng và tận hưởng không khí trong lành.',
    highlights: [
      'Săn mây bình minh đồi Đa Phú',
      'Nghỉ dưỡng homestay gỗ giữa rừng thông',
      'Check-in Hồ Tuyền Lâm',
      'Ẩm thực chợ đêm Đà Lạt',
    ],
  },
  {
    id: 'v4',
    name: 'Ruộng Bậc Thang Sa Pa',
    province: 'Lào Cai',
    region: 'Miền Bắc',
    rating: '4.9',
    reviews: '1.9K',
    budget: '2.200.000đ',
    bestTime: 'Tháng 9 – 10',
    duration: '3 ngày 2 đêm',
    image: require('../assets/place_sapa.jpg'),
    summary:
      'Những thửa ruộng bậc thang vàng óng uốn lượn quanh triền núi Tây Bắc giữa biển mây.',
    description:
      'Mùa lúa chín ở Sa Pa và Mù Cang Chải mang đến bức tranh thiên nhiên hùng vĩ hiếm có với từng tầng ruộng nối tiếp nhau tới tận chân trời và bản làng yên bình.',
    highlights: [
      'Chinh phục đỉnh Fansipan 3.143m',
      'Trekking bản Tả Van – Lao Chải',
      'Ngắm mùa vàng thung lũng Mường Hoa',
      'Thưởng thức thắng cố & cá hồi suối',
    ],
  },
  {
    id: 'v5',
    name: 'Bãi Biển Ngọc Phú Quốc',
    province: 'Kiên Giang',
    region: 'Miền Nam',
    rating: '4.8',
    reviews: '2.6K',
    budget: '3.200.000đ',
    bestTime: 'Tháng 11 – 4',
    duration: '3 ngày 2 đêm',
    image: require('../assets/place_phuquoc.jpg'),
    summary:
      'Làn nước biển xanh ngọc trong vắt, cầu gỗ vươn ra biển và hoàng hôn tím hồng rực rỡ.',
    description:
      'Đảo ngọc Phú Quốc nổi tiếng với những bãi cát trắng mịn, hàng dừa nghiêng bóng và khoảnh khắc mặt trời lặn nhuộm vàng cả mặt biển Tây Nam.',
    highlights: [
      'Ngắm hoàng hôn tại Bãi Trường',
      'Lặn ngắm san hô quần đảo An Thới',
      'Trải nghiệm cáp treo Hòn Thơm',
      'Chợ đêm Dinh Cậu',
    ],
  },
];
