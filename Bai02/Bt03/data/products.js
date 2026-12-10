export const CATEGORIES = [
  'Tất cả',
  'Cà phê lạnh',
  'Cà phê nóng',
  'Trà Nhật',
  'Trà trái cây',
  'Đặc biệt',
];

export const formatPrice = (amount = 0) => {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}đ`;
};

export const PRODUCTS = [
  {
    id: 'p1',
    name: 'Espresso Tonic Cam Thảo',
    category: 'Cà phê lạnh',
    price: 59000,
    originalPrice: 69000,
    rating: '4.9',
    badge: 'Best Seller',
    description:
      'Chiết xuất Arabica Cầu Đất pha cùng tonic thảo mộc thanh mát và lát cam vàng.',
    image: require('../assets/drink_tonic.png'),
    calories: '95 kcal',
    prepTime: '3 phút',
  },
  {
    id: 'p2',
    name: 'Matcha Uji Kem Muối',
    category: 'Trà Nhật',
    price: 65000,
    originalPrice: 75000,
    rating: '4.9',
    badge: 'Yêu thích',
    description:
      'Bột matcha nghiền cối đá Uji Kyoto kết hợp lớp milk foam kem muối béo mịn.',
    image: require('../assets/drink_matcha.png'),
    calories: '180 kcal',
    prepTime: '4 phút',
  },
  {
    id: 'p3',
    name: 'Cold Brew Ủ Lạnh 18 Giờ',
    category: 'Cà phê lạnh',
    price: 55000,
    originalPrice: null,
    rating: '4.8',
    badge: 'Ít đường',
    description:
      'Hạt cà phê rang vừa ủ lạnh suốt 18 giờ cho hậu vị ngọt thanh và hương hoa quả.',
    image: require('../assets/drink_coldbrew.png'),
    calories: '25 kcal',
    prepTime: '2 phút',
  },
  {
    id: 'p4',
    name: 'Caramel Macchiato Nướng',
    category: 'Cà phê nóng',
    price: 62000,
    originalPrice: 70000,
    rating: '4.8',
    badge: 'Ấm áp',
    description:
      'Sữa tươi đánh bọt mịn hòa quyện sốt caramel nấu thủ công và espresso đậm đà.',
    image: require('../assets/drink_caramel.png'),
    calories: '210 kcal',
    prepTime: '4 phút',
  },
  {
    id: 'p5',
    name: 'Trà Ô Long Đào Hạnh Nhân',
    category: 'Trà trái cây',
    price: 58000,
    originalPrice: null,
    rating: '4.7',
    badge: 'Giải nhiệt',
    description:
      'Trà Ô Long Bảo Lộc ủ thơm cùng đào vàng giòn ngọt và lát hạnh nhân rang bùi.',
    image: require('../assets/drink_peach.png'),
    calories: '120 kcal',
    prepTime: '3 phút',
  },
  {
    id: 'p6',
    name: 'Bạc Xỉu Hạt Dẻ Cười',
    category: 'Đặc biệt',
    price: 60000,
    originalPrice: 68000,
    rating: '4.9',
    badge: 'Mới',
    description:
      'Cà phê phin truyền thống kết hợp sữa tươi và lớp kem hạt dẻ cười béo thơm.',
    image: require('../assets/drink_pistachio.png'),
    calories: '230 kcal',
    prepTime: '4 phút',
  },
  {
    id: 'p7',
    name: 'Cacao Bỉ Nóng Socola 70%',
    category: 'Đặc biệt',
    price: 64000,
    originalPrice: null,
    rating: '4.8',
    badge: 'Signature',
    description:
      'Bột cacao nguyên chất Bỉ đánh cùng socola đen 70% và lớp bọt sữa dịu nhẹ.',
    image: require('../assets/drink_cacao.png'),
    calories: '245 kcal',
    prepTime: '4 phút',
  },
];
