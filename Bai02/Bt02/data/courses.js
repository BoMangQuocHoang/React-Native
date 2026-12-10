export const STUDENT_INFO = {
  fullName: 'Bo Mang Quốc Hoàng',
  initials: 'QH',
  studentId: 'CD-CNTT18B13',
  className: 'CĐ-CNTT18B',
  major: 'Công nghệ thông tin',
  semester: 'Năm học · 2026-2027',
  gpa: '3.0',
  streakDays: 15,
  rankLabel: 'Sinh viên ',
};

export const COURSES = [
  {
    id: 'c1',
    code: 'MOB-202',
    title: 'Lập trình React Native',
    instructor: 'ThS. Trần Ngọc Minh',
    credits: 3,
    schedule: 'Thứ 5 · 07:30 – 10:45 · 13:30 – 16:45',
    room: 'Phòng Lab B302',
    status: 'Đang học',
    accentColor: '#0D3B2E',
    softBg: '#E3F1EB',
    icon: '📱',
    lessons: [
      { id: 'l1', title: 'Bài 1: Làm quen Expo & JSX', done: true },
      { id: 'l2', title: 'Bài 2: StyleSheet, Flexbox & Animated', done: true },
      { id: 'l3', title: 'Bài 3: Navigation & State nâng cao', done: false },
      { id: 'l4', title: 'Bài 4: Kết nối API & Đồ án cuối kỳ', done: false },
    ],
  },
  {
    id: 'c2',
    code: 'WEB-205',
    title: 'NodeJS & RESTful API',
    instructor: 'ThS. Trần Ngọc Minh',
    credits: 3,
    schedule: 'Thứ 7 · 07:30 – 10:45 · 13:30 – 16:45',
    room: 'Phòng Lab A204',
    status: 'Đang học',
    accentColor: '#4338CA',
    softBg: '#E0E7FF',
    icon: '⚡',
    lessons: [
      { id: 'l1', title: 'Bài 1: Event Loop & Modules', done: true },
      { id: 'l2', title: 'Bài 2: HTTP Server & Routing', done: true },
      { id: 'l3', title: 'Bài 3: ExpressJS & Middleware', done: true },
      { id: 'l4', title: 'Bài 4: Kết nối MongoDB & JWT', done: false },
    ],
  },
  {
    id: 'c3',
    code: 'DES-108',
    title: 'Thiết kế Giao diện UI/UX',
    instructor: 'Cô Lê Bảo Ngọc',
    credits: 2,
    schedule: 'Thứ 6 · 09:00 – 11:30',
    room: 'Studio Sáng tạo S1',
    status: 'Hoàn thành',
    accentColor: '#0F766E',
    softBg: '#CCFBF1',
    icon: '🎨',
    lessons: [
      { id: 'l1', title: 'Bài 1: Hệ thống màu & Typography', done: true },
      { id: 'l2', title: 'Bài 2: Wireframe & Design System', done: true },
      { id: 'l3', title: 'Bài 3: Prototype tương tác trên Figma', done: true },
    ],
  },
  {
    id: 'c4',
    code: 'DBS-201',
    title: 'Hệ quản trị Cơ sở dữ liệu',
    instructor: 'Thầy Phạm Quốc Dũng',
    credits: 3,
    schedule: 'Thứ 2 · 13:30 – 16:45',
    room: 'Phòng Máy C105',
    status: 'Sắp thi',
    accentColor: '#D97706',
    softBg: '#FEF3C7',
    icon: '🗄️',
    lessons: [
      { id: 'l1', title: 'Bài 1: Mô hình ERD & Chuẩn hóa', done: true },
      { id: 'l2', title: 'Bài 2: Truy vấn SQL nâng cao & Join', done: true },
      { id: 'l3', title: 'Bài 3: Stored Procedure & Trigger', done: true },
      { id: 'l4', title: 'Bài 4: Ôn tập kiểm tra cuối kỳ', done: false },
    ],
  },
  {
    id: 'c5',
    code: 'ENG-112',
    title: 'Tiếng Anh Chuyên ngành CNTT',
    instructor: 'Cô Sarah Nguyễn',
    credits: 2,
    schedule: 'Thứ 7 · 08:00 – 10:30',
    room: 'Phòng E401',
    status: 'Đang học',
    accentColor: '#BE123C',
    softBg: '#FFE4E6',
    icon: '🌐',
    lessons: [
      { id: 'l1', title: 'Unit 1: Software Architecture Terms', done: true },
      { id: 'l2', title: 'Unit 2: Reading Technical Docs', done: false },
      { id: 'l3', title: 'Unit 3: Agile Standup Presentation', done: false },
    ],
  },
];

export const TODAY_TASKS = [
  {
    id: 't1',
    time: '13:30',
    course: 'Lập trình React Native',
    topic: 'Hoàn thiện Bài tập 2: Thiết kế Home LearningApp',
    room: 'Lab B302',
    urgent: true,
  },
  {
    id: 't2',
    time: '19:30',
    course: 'Hệ quản trị CSDL',
    topic: 'Ôn tập truy vấn JOIN & Subquery trước kỳ thi',
    room: 'Tự học online',
    urgent: false,
  },
];

export const getGreetingByHour = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Chào buổi sáng';
  if (hour < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
};

export const getCourseProgress = (course) => {
  const total = course.lessons?.length || 0;
  if (total === 0) return { done: 0, total: 0, percent: 0 };
  const done = course.lessons.filter((l) => l.done).length;
  return {
    done,
    total,
    percent: Math.round((done / total) * 100),
  };
};
